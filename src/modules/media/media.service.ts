import {
  BadRequestException,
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
import { GridFSBucket, ObjectId } from 'mongodb';
import { Connection, Model, Types } from 'mongoose';
import { Readable } from 'stream';
import { AuditActorInput, AuditService } from '../audit/audit.service';
import { detectMedia, svgHasActiveContent } from './file-signature';
import { ByteRange } from './http-range';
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

export interface FileStorageResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
}

export type UploadedMedia = {
  id: string;
  url: string;
  mimeType: string;
  size: number;
};

/** A stored file that can be streamed from GridFS. */
export type StoredFile = {
  gridFsId: ObjectId;
  filename: string;
  mimeType: string;
  size: number;
};

export type ResolvedMedia =
  { kind: 'file'; file: StoredFile } | { kind: 'redirect'; url: string };

/** Ids/filenames we ever generate: 32 hex chars + optional extension. */
const MEDIA_KEY = /^[A-Za-z0-9_-]{1,64}(?:\.[A-Za-z0-9]{1,8})?$/;
const MEDIA_ID_HEX = /^[a-f0-9]{32}$/i;
/** Ids of the optional external storage service. */
const REMOTE_FILE_ID = /^[A-Za-z0-9_-]{1,64}$/;
const REMOTE_TIMEOUT_MS = 8_000;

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
    this.fileStorageUrl = (
      this.config.get<string>('FILE_STORAGE_URL') ?? ''
    ).replace(/\/$/, '');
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

  /**
   * The external storage is only contacted when it is fully configured.
   * Otherwise every unknown public id would trigger an outbound request.
   */
  private get remoteConfigured(): boolean {
    return Boolean(this.fileStorageUrl && this.apiKeyId && this.apiKeySecret);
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

  // ----------------------------------------------------------------- upload

  async upload(
    file: Express.Multer.File,
    category: string = 'website',
    isPublic: boolean = true,
    actor?: AuditActorInput | null,
  ): Promise<UploadedMedia> {
    // The client-supplied Content-Type is only a claim — decide from the bytes.
    const detected = detectMedia(file.buffer);
    if (!detected) {
      throw new BadRequestException(
        'Разрешены только изображения (jpeg, png, webp, gif, svg), видео (mp4, webm) и документы (pdf, docx, xlsx)',
      );
    }
    if (detected.mime === 'image/svg+xml' && svgHasActiveContent(file.buffer)) {
      throw new BadRequestException(
        'SVG содержит скрипты или активное содержимое и не может быть загружен',
      );
    }
    const verified = { ...file, mimetype: detected.mime };

    // Default: store binary in MongoDB (GridFS). Optional remote only if explicitly preferred.
    let result: UploadedMedia;
    if (this.preferRemote && this.remoteConfigured) {
      try {
        result = await this.uploadRemote(verified, category, isPublic);
      } catch (error) {
        this.logger.warn(
          `Remote file storage failed (${error instanceof Error ? error.message : error}); falling back to MongoDB GridFS`,
        );
        result = await this.uploadToMongo(verified, detected.ext, actor);
      }
    } else {
      result = await this.uploadToMongo(verified, detected.ext, actor);
    }

    await this.auditService.log({
      action: 'media.uploaded',
      resource: 'media',
      summary: `Загружен файл: ${file.originalname}`,
      meta: {
        filename: file.originalname,
        mimeType: detected.mime,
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
  ): Promise<UploadedMedia> {
    const formData = new FormData();
    const blob = new Blob([new Uint8Array(file.buffer)], {
      type: file.mimetype,
    });
    formData.append('file', blob, file.originalname);
    formData.append('category', category);
    formData.append('isPublic', String(isPublic));
    formData.append('expiry', '0');

    const { signature } = this.generateSignature();
    const response = await fetch(
      `${this.fileStorageUrl}/api/v1/storage/upload`,
      {
        method: 'POST',
        headers: { 'x-api-key-id': this.apiKeyId, 'x-signature': signature },
        body: formData,
        signal: AbortSignal.timeout(REMOTE_TIMEOUT_MS * 3),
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
        `${this.fileStorageUrl}/api/v1/storage/${encodeURIComponent(result.data.fileId)}`,
      mimeType: result.data.mimeType,
      size: result.data.size,
    };
  }

  /** Persist binary in MongoDB GridFS + a metadata document. */
  private async uploadToMongo(
    file: Express.Multer.File,
    extension: string,
    actor?: AuditActorInput | null,
  ): Promise<UploadedMedia> {
    const id = crypto.randomUUID().replace(/-/g, '');
    const filename = `${id}${extension}`;
    const bucket = this.ensureBucket();

    const uploadStream = bucket.openUploadStream(filename, {
      metadata: {
        mediaId: id,
        originalName: file.originalname,
        contentType: file.mimetype,
      },
    });
    const gridFsId = uploadStream.id as ObjectId;

    try {
      await new Promise<void>((resolve, reject) => {
        uploadStream.on('error', reject);
        uploadStream.on('finish', () => resolve());
        Readable.from(file.buffer).pipe(uploadStream);
      });

      const url = `${this.publicBaseUrl()}/api/media/${id}`;
      await this.mediaModel.create({
        filename,
        mimeType: file.mimetype,
        url,
        size: file.size,
        gridFsId: new Types.ObjectId(gridFsId.toString()),
        uploadedBy: actor?.email ?? undefined,
      });

      return { id, url, mimeType: file.mimetype, size: file.size };
    } catch (error) {
      // Do not leave an orphaned GridFS file behind when the metadata (or the
      // stream itself) failed — nothing would ever reference or delete it.
      await bucket.delete(gridFsId).catch(() => undefined);
      throw error;
    }
  }

  // ------------------------------------------------------------------- read

  /** Finds the GridFS file behind a public id (`<hex>`) or filename (`<hex>.png`). */
  private async findStoredFile(key: string): Promise<StoredFile | null> {
    if (!MEDIA_KEY.test(key)) return null;

    const doc =
      (await this.mediaModel.findOne({ filename: key }).lean().exec()) ??
      // Public URLs use the id without extension; filenames are `<id><ext>`.
      // MEDIA_ID_HEX contains only hex digits, so the pattern needs no escaping.
      (MEDIA_ID_HEX.test(key)
        ? await this.mediaModel
            .findOne({ filename: { $regex: `^${key}\\.` } })
            .lean()
            .exec()
        : null);
    if (!doc) return null;

    const bucket = this.ensureBucket();
    // Legacy metadata has no gridFsId — fall back to the GridFS filename.
    const gridFile = doc.gridFsId
      ? await bucket
          .find({ _id: new ObjectId(doc.gridFsId.toString()) })
          .limit(1)
          .next()
      : await bucket
          .find({ filename: doc.filename })
          .sort({ uploadDate: -1 })
          .limit(1)
          .next();
    if (!gridFile) return null;

    return {
      gridFsId: gridFile._id,
      filename: doc.filename,
      mimeType: doc.mimeType || 'application/octet-stream',
      size: gridFile.length,
    };
  }

  /** Streams (a range of) a stored file straight from GridFS — no buffering. */
  openStream(file: StoredFile, range?: ByteRange): Readable {
    const bucket = this.ensureBucket();
    return bucket.openDownloadStream(
      file.gridFsId,
      range ? { start: range.start, end: range.end + 1 } : undefined,
    );
  }

  /** Resolve media for `GET /api/media/:id` — local GridFS first, remote as a fallback. */
  async getById(id: string): Promise<ResolvedMedia> {
    const file = await this.findStoredFile(id);
    if (file) return { kind: 'file', file };

    // Unknown locally: only ask the external storage when it is configured and
    // the id has the shape of one of its ids.
    if (this.remoteConfigured && REMOTE_FILE_ID.test(id)) {
      const url = await this.getFileUrl(id);
      if (url) return { kind: 'redirect', url };
    }
    throw new NotFoundException('Media not found');
  }

  /** Legacy `GET /api/media/file/:filename` — local files only. */
  async getByFilename(filename: string): Promise<StoredFile> {
    const file = await this.findStoredFile(filename);
    if (!file) throw new NotFoundException('Media not found');
    return file;
  }

  async getFileUrl(fileId: string, expiresIn: number = 86400): Promise<string> {
    if (!this.remoteConfigured) return '';
    if (!REMOTE_FILE_ID.test(fileId)) {
      throw new BadRequestException('Некорректный идентификатор файла');
    }
    try {
      const response = await fetch(
        `${this.fileStorageUrl}/api/v1/storage/${encodeURIComponent(fileId)}/url?expiresIn=${Number(expiresIn)}`,
        {
          method: 'GET',
          headers: {
            'x-api-key-id': this.apiKeyId,
            'x-signature': this.generateSignature().signature,
          },
          signal: AbortSignal.timeout(REMOTE_TIMEOUT_MS),
        },
      );

      if (response.status === 404) return '';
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
      this.logger.error(
        `Failed to get file URL: ${fileId}`,
        error instanceof Error ? error.stack : String(error),
      );
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to connect to file storage service',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}
