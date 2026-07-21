import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MediaEntity } from './schemas/media.schema';

@Injectable()
export class MediaService {
  constructor(
    @InjectModel(MediaEntity.name)
    private readonly mediaModel: Model<MediaEntity>,
    private readonly config: ConfigService,
  ) {}

  private publicBaseUrl(): string {
    return (
      this.config.get<string>('PUBLIC_API_URL') ?? 'http://localhost:4000'
    ).replace(/\/$/, '');
  }

  async upload(
    file: Express.Multer.File,
    uploadedBy?: string,
  ): Promise<{ id: string; url: string; mimeType: string; size: number }> {
    const doc = await this.mediaModel.create({
      filename: file.originalname,
      mimeType: file.mimetype,
      data: file.buffer,
      size: file.size,
      uploadedBy,
    });

    const id = doc._id.toString();
    return {
      id,
      url: `${this.publicBaseUrl()}/api/media/${id}`,
      mimeType: doc.mimeType,
      size: doc.size,
    };
  }

  async getById(id: string) {
    const doc = await this.mediaModel.findById(id).exec();
    if (!doc) {
      throw new NotFoundException('Media not found');
    }
    return doc;
  }
}
