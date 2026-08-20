import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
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
  private readonly fileStorageUrl: string;
  private readonly apiKeyId: string;
  private readonly apiKeySecret: string;
  private readonly logger = new Logger(MediaService.name);

  constructor(private readonly config: ConfigService) {
    this.fileStorageUrl = this.config.get<string>(
      'FILE_STORAGE_URL',
      'http://localhost:9000',
    );
    this.apiKeyId = this.config.get<string>('FILE_STORAGE_API_KEY_ID', '');
    this.apiKeySecret = this.config.get<string>(
      'FILE_STORAGE_API_KEY_SECRET',
      '',
    );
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
  ): Promise<{ id: string; url: string; mimeType: string; size: number }> {
    try {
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

  async getById(id: string): Promise<{ url: string }> {
    const fileUrl = await this.getFileUrl(id);
    if (!fileUrl) {
      throw new NotFoundException('Media not found');
    }
    return { url: fileUrl };
  }
}
