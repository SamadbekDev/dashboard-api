import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import crypto from 'crypto';
import { Connection, Model, Types } from 'mongoose';
import { GridFSBucket, ObjectId } from 'mongodb';
import { Readable } from 'stream';
import { AuditActorInput, AuditService } from '../audit/audit.service';
import { MediaEntity } from './schemas/media.schema';

export interface FileUploadResult {
  fileId: string;
  extension: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  bucket: string;
  uploadedAt: string;
  category?: string;
  isPublic?: boolean;
  url?: string;
}

/** A file stored in MongoDB GridFS, ready to be streamed. */
export interface StoredFile {
  gridFsId: ObjectId;
  length: number;
  mimeType: string;
}

export interface FileStorageResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
}

@Injectable()
export class MediaService implements OnModuleInit {
  private readonly fileStorageUrl: string;
  private readonly apiKeyId: string;
  private readonly apiKeySecret: string;
  private readonly preferRemote: boolean;
  private readonly logger = new Logger(MediaService.name);
  private bucket: GridFSBucket | null = null;

  constructor(
    private readonly config: ConfigService,
    @InjectConnection() private readonly connection: Connection,
    @InjectModel(MediaEntity.name)
    private readonly mediaModel: Model<MediaEntity>,
    private readonly auditService: AuditService,
  ) {
    this.fileStorageUrl = this.config.get<string>(
      'FILE_STORAGE_URL',
      'http://localhost:9000',
    );
    this.apiKeyId = this.config.get<string>('FILE_STORAGE_API_KEY_ID', '');
    this.apiKeySecret = this.config.get<string>(
      'FILE_STORAGE_API_KEY_SECRET',
      '',
    );
    const prefer = (
      this.config.get<string>('FILE_STORAGE_PREFER_REMOTE') ?? 'false'
    )
      .trim()
      .toLowerCase();
    this.preferRemote = ['1', 'true', 'yes', 'on'].includes(prefer);
  }

  onModuleInit() {
    this.ensureBucket();
  }

  private ensureBucket(): GridFSBucket {
    if (this.bucket) return this.bucket;
    if (!this.connection.db) {
      throw new HttpException(
        'MongoDB is not ready for media storage',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    this.bucket = new GridFSBucket(this.connection.db, {
      bucketName: 'media',
    });
    return this.bucket;
  }

  private generateSignature(): { signature: string; timestamp: number } {
    const timestamp = Math.floor(Date.now() / 1000);
    const hmac = crypto.createHmac('sha256', this.apiKeySecret);
    hmac.update(`${this.apiKeyId}:${timestamp}`);
    const hmacSignature = hmac.digest('hex');
    return { signature: `${timestamp}.${hmacSignature}`, timestamp };
  }

  private publicBaseUrl(): string {
    return (
      this.config.get<string>('PUBLIC_API_URL') ?? 'http://localhost:4000'
    ).replace(/\/$/, '');
  }

  private extensionOf(file: Express.Multer.File): string {
    const fromName = (file.originalname || '').includes('.')
      ? `.${file.originalname.split('.').pop()?.toLowerCase()}`
      : '';
    if (fromName && fromName !== '.') return fromName;
    const map: Record<string, string> = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'image/gif': '.gif',
      'image/svg+xml': '.svg',
      'video/mp4': '.mp4',
      'video/webm': '.webm',
    };
    return map[file.mimetype] || '';
  }

  async upload(
    file: Express.Multer.File,
    category: string = 'website',
    isPublic: boolean = true,
    actor?: AuditActorInput | null,
  ): Promise<{ id: string; url: string; mimeType: string; size: number }> {
    // Default: store binary in MongoDB (GridFS). Optional remote only if explicitly preferred.
    let result: {
      id: string;
      url: string;
      mimeType: string;
      size: number;
    };
    if (this.preferRemote && this.remoteStorageConfigured()) {
      try {
        result = await this.uploadRemote(file, category, isPublic);
      } catch (error) {
        this.logger.warn(
          `Remote file storage failed; falling back to MongoDB GridFS`,
        );
        result = await this.uploadToMongo(file);
      }
    } else {
      result = await this.uploadToMongo(file);
    }

    await this.auditService.log({
      action: 'media.uploaded',
      resource: 'media',
      summary: `Загружен файл: ${file.originalname}`,
      meta: {
        filename: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        mediaId: result.id,
      },
      actor,
    });

    return result;
  }

  private async uploadRemote(
    file: Express.Multer.File,
    category: string,
    isPublic: boolean,
  ): Promise<{ id: string; url: string; mimeType: string; size: number }> {
    const formData = new FormData();
    const uint8Array = new Uint8Array(file.buffer);
    const blob = new Blob([uint8Array], { type: file.mimetype });
    formData.append('file', blob, file.originalname);
    formData.append('category', category);
    formData.append('isPublic', String(isPublic));
    formData.append('expiry', '0');

    const headers: Record<string, string> = {};
    if (this.apiKeyId && this.apiKeySecret) {
      const { signature } = this.generateSignature();
      headers['x-api-key-id'] = this.apiKeyId;
      headers['x-signature'] = signature;
    }

    const response = await fetch(
      `${this.fileStorageUrl}/api/v1/storage/upload`,
      {
        method: 'POST',
        headers,
        body: formData,
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      this.logger.error(
        `File upload failed: ${response.status} - ${errorText}`,
      );
      throw new HttpException(
        `Failed to upload file: ${response.statusText}`,
        response.status,
      );
    }

    const result: FileStorageResponse<FileUploadResult> = await response.json();

    if (!result.success || !result.data) {
      throw new HttpException(
        result.error || 'File upload failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    let fileUrl = result.data.url;
    if (!fileUrl && isPublic) {
      fileUrl = await this.getFileUrl(result.data.fileId);
    }
    return {
      id: result.data.fileId,
      url:
        fileUrl ||
        `${this.fileStorageUrl}/api/v1/storage/${result.data.fileId}`,
      mimeType: result.data.mimeType,
      size: result.data.size,
    };
  }

  /** Persist image binary in MongoDB GridFS + metadata document */
  private async uploadToMongo(
    file: Express.Multer.File,
  ): Promise<{ id: string; url: string; mimeType: string; size: number }> {
    const id = crypto.randomUUID().replace(/-/g, '');
    const filename = `${id}${this.extensionOf(file)}`;

    const bucket = this.ensureBucket();
    const gridFsId = await new Promise<ObjectId>((resolve, reject) => {
      const uploadStream = bucket.openUploadStream(filename, {
        metadata: {
          mediaId: id,
          originalName: file.originalname,
          contentType: file.mimetype,
        },
      });
      uploadStream.on('error', reject);
      uploadStream.on('finish', () => resolve(uploadStream.id as ObjectId));
      Readable.from(file.buffer).pipe(uploadStream);
    });

    const url = `${this.publicBaseUrl()}/api/media/${id}`;
    await this.mediaModel.create({
      filename,
      mimeType: file.mimetype,
      url,
      size: file.size,
      gridFsId: new Types.ObjectId(gridFsId.toString()),
    });

    return {
      id,
      url,
      mimeType: file.mimetype,
      size: file.size,
    };
  }

  /**
   * Looks up a stored file's metadata (not its bytes) by media id or filename.
   * Throws 404 when there is no metadata document or no GridFS binary.
   */
  async findStoredFile(idOrFilename: string): Promise<StoredFile> {
    const safe = idOrFilename.replace(/[/\\]/g, '');
    if (!safe || safe.includes('..')) {
      throw new NotFoundException('Media not found');
    }

    const doc =
      (await this.mediaModel.findOne({ filename: safe }).lean()) ||
      (await this.mediaModel
        .findOne({
          filename: {
            $regex: `^${safe.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`,
          },
        })
        .lean());

    if (!doc) {
      throw new NotFoundException('Media not found');
    }

    const bucket = this.ensureBucket();
    // Legacy documents have no gridFsId: fall back to the latest GridFS
    // revision with the same filename.
    const gridFile = doc.gridFsId
      ? await bucket
          .find({ _id: new ObjectId(String(doc.gridFsId)) })
          .limit(1)
          .next()
      : await bucket
          .find({ filename: doc.filename })
          .sort({ uploadDate: -1 })
          .limit(1)
          .next();

    if (!gridFile) {
      throw new NotFoundException('Media not found');
    }

    return {
      gridFsId: gridFile._id,
      length: gridFile.length,
      mimeType: doc.mimeType || 'application/octet-stream',
    };
  }

  /**
   * Streams a stored file (or the inclusive byte range [start, end]) straight
   * from GridFS, without loading the whole file into memory.
   */
  openStream(file: StoredFile, range?: { start: number; end: number }) {
    return this.ensureBucket().openDownloadStream(
      file.gridFsId,
      // GridFS `end` is exclusive; HTTP ranges are inclusive.
      range ? { start: range.start, end: range.end + 1 } : undefined,
    );
  }

  private remoteStorageConfigured(): boolean {
    return Boolean(this.apiKeyId && this.apiKeySecret);
  }

  async getFileUrl(fileId: string, expiresIn: number = 86400): Promise<string> {
    try {
      const response = await fetch(
        `${this.fileStorageUrl}/api/v1/storage/${fileId}/url?expiresIn=${expiresIn}`,
        {
          method: 'GET',
          headers: {
            'x-api-key-id': this.apiKeyId,
            'x-signature': this.generateSignature().signature,
          },
        },
      );

      if (!response.ok) {
        throw new HttpException(
          `Failed to get file URL: ${response.statusText}`,
          response.status,
        );
      }

      const result: FileStorageResponse<{ url: string }> =
        await response.json();
      return result.data?.url || '';
    } catch (error) {
      this.logger.error(`Failed to get file URL: ${fileId}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to connect to file storage service',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  /**
   * Resolve media for GET /api/media/:id — prefer streaming from MongoDB;
   * fall back to remote URL redirect when not in GridFS.
   */
  async getById(
    id: string,
  ): Promise<
    { kind: 'file'; file: StoredFile } | { kind: 'redirect'; url: string }
  > {
    try {
      return { kind: 'file', file: await this.findStoredFile(id) };
    } catch (error) {
      if (!(error instanceof NotFoundException)) throw error;
      // not in Mongo — try remote storage id
    }

    // Without credentials the remote lookup can only fail (503); the file
    // simply does not exist.
    if (!this.remoteStorageConfigured()) {
      throw new NotFoundException('Media not found');
    }

    const fileUrl = await this.getFileUrl(id);
    if (!fileUrl) {
      throw new NotFoundException('Media not found');
    }
    return { kind: 'redirect', url: fileUrl };
  }
}
