import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MediaEntity } from './schemas/media.schema';
import {
  S3Client,
  HeadBucketCommand,
  CreateBucketCommand,
  HeadObjectCommand,
} from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import crypto from 'crypto';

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

@Injectable()
export class MediaService {
  constructor(
    @InjectModel(MediaEntity.name)
    private readonly mediaModel: Model<MediaEntity>,
    private readonly config: ConfigService,
    private readonly logger = new Logger(MediaService.name),
    private readonly fileStorageUrl: string,
    private readonly apiKeyId: string,
    private readonly apiKeySecret: string,
    private readonly minioEndpoint: string,
    private readonly minioAccessKey: string,
    private readonly minioSecretKey: string,
    private readonly minioBucket: string,
    private readonly minioPublicUrl: string,
    private s3Client: S3Client | null = null,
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
    // MinIO / S3 configuration (used when uploading directly to MinIO)
    this.minioEndpoint = this.config.get<string>(
      'MINIO_ENDPOINT',
      'http://localhost:9000',
    );
    this.minioAccessKey = this.config.get<string>(
      'MINIO_ACCESS_KEY',
      'minioadmin',
    );
    this.minioSecretKey = this.config.get<string>(
      'MINIO_SECRET_KEY',
      'minioadmin',
    );
    this.minioBucket = this.config.get<string>('FILE_STORAGE_BUCKET', 'api');
    this.minioPublicUrl = this.config.get<string>(
      'MINIO_PUBLIC_URL',
      this.minioEndpoint,
    );
    try {
      this.s3Client = new S3Client({
        endpoint: this.minioEndpoint,
        region: 'us-east-1',
        credentials: {
          accessKeyId: this.minioAccessKey,
          secretAccessKey: this.minioSecretKey,
        },
        forcePathStyle: true,
      });
    } catch (e) {
      this.s3Client = null;
      this.logger.warn('Failed to initialize S3 client for MinIO', e as any);
    }
  }

  private async ensureBucketExists(): Promise<void> {
    if (!this.s3Client) return;

    try {
      await this.s3Client.send(
        new HeadBucketCommand({ Bucket: this.minioBucket }),
      );
      return; // bucket exists
    } catch (err: any) {
      // If HeadBucket failed, try to create the bucket
      this.logger.log(
        `Bucket "${this.minioBucket}" does not exist or is inaccessible, creating...`,
      );
      try {
        await this.s3Client.send(
          new CreateBucketCommand({ Bucket: this.minioBucket }),
        );
        this.logger.log(`Bucket "${this.minioBucket}" created`);
      } catch (createErr: any) {
        this.logger.error(
          `Failed to create bucket "${this.minioBucket}"`,
          createErr,
        );
        throw createErr;
      }
    }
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

  async upload(
    file: Express.Multer.File,
    category: string = 'website',
    isPublic: boolean = true,
    uploadedBy?: string,
  ): Promise<{ id: string; url: string; mimeType: string; size: number }> {
    try {
      if (this.s3Client) {
        await this.ensureBucketExists();
        const key = `${category}/${Date.now()}-${file.originalname}`;
        const upload = new Upload({
          client: this.s3Client,
          params: {
            Bucket: this.minioBucket,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
          },
        });

        const result = await upload.done();

        const fileUrl = isPublic
          ? `${this.minioPublicUrl}/${this.minioBucket}/${encodeURIComponent(key)}`
          : `${this.minioPublicUrl}/${this.minioBucket}/${encodeURIComponent(key)}`;

        const doc = await this.mediaModel.create({
          filename: file.originalname,
          mimeType: file.mimetype,
          url: fileUrl,
          size: file.size,
          uploadedBy,
        });
        return {
          id: key,
          url: fileUrl,
          mimeType: file.mimetype,
          size: file.size,
        };
      }

      const formData = new FormData();
      const uint8Array = new Uint8Array(file.buffer);
      const blob = new Blob([uint8Array], { type: file.mimetype });
      formData.append('file', blob, file.originalname);
      formData.append('category', category);
      formData.append('isPublic', String(isPublic));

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

      const result: FileStorageResponse<FileUploadResult> =
        await response.json();

      if (!result.success || !result.data) {
        throw new HttpException(
          result.error || 'File upload failed',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      // Get the public URL for the file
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
    } catch (error) {
      this.logger.error('Failed to upload file to file storage', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to connect to file storage service',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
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

  // async getById(id: string) {
  //   const doc = await this.mediaModel.findById(id).exec();
  //   if (!doc) {
  //     throw new NotFoundException('Media not found');
  //   }
  //   return doc;
  // }
  async getById(id: string) {
    if (!this.s3Client) {
      throw new HttpException(
        'S3 client is not initialized',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    try {
      const objectKey = id;
      const command = new HeadObjectCommand({
        Bucket: this.minioBucket,
        Key: objectKey,
      });
      const response = await this.s3Client.send(command);
      const fileUrl = `${this.minioPublicUrl}/${this.minioBucket}/${encodeURIComponent(objectKey)}`;
      return {
        id: objectKey,
        url: fileUrl,
        mimeType: response.ContentType,
        size: response.ContentLength,
        lastModified: response.LastModified,
        metadata: response.Metadata,
      };
    } catch (error) {
      if (error.name === 'NotFound') {
        throw new NotFoundException('Media not found');
      }
      this.logger.error(`Failed to get file metadata for id: ${id}`, error);
      throw new HttpException(
        'Failed to retrieve file metadata',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
