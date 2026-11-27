import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MOCK_CONTENT } from './data/mock-content';
import { ContentKind, SiteContentEntity } from './schemas/site-content.schema';

export type SiteContentLean = {
  kind: ContentKind;
  content: Record<string, unknown>;
  updatedAt: Date;
  updatedBy: string;
};

@Injectable()
export class ContentRepository {
  constructor(
    @InjectModel(SiteContentEntity.name)
    private readonly contentModel: Model<SiteContentEntity>,
  ) {}

  async count(): Promise<number> {
    return this.contentModel.countDocuments();
  }

  async seed(): Promise<void> {
    const now = new Date();
    await this.contentModel.insertMany([
      {
        kind: 'draft',
        updatedAt: now,
        updatedBy: 'system',
        content: MOCK_CONTENT,
      },
      {
        kind: 'published',
        updatedAt: now,
        updatedBy: 'system',
        content: MOCK_CONTENT,
      },
    ]);
  }

  /**
   * Removes a field from the content of every document (draft and published)
   * without touching updatedAt / updatedBy.
   * @returns number of documents modified
   */
  async unsetContentField(path: string): Promise<number> {
    const result = await this.contentModel.updateMany(
      { [`content.${path}`]: { $exists: true } },
      { $unset: { [`content.${path}`]: '' } },
    );
    return result.modifiedCount;
  }

  async findByKind(kind: ContentKind): Promise<SiteContentLean | null> {
    return this.contentModel
      .findOne({ kind })
      .lean()
      .exec() as Promise<SiteContentLean | null>;
  }

  async upsertByKind(
    kind: ContentKind,
    data: {
      content: Record<string, unknown>;
      updatedAt: Date;
      updatedBy: string;
    },
  ): Promise<void> {
    await this.contentModel.updateOne(
      { kind },
      {
        $set: {
          content: data.content,
          updatedAt: data.updatedAt,
          updatedBy: data.updatedBy,
        },
      },
      { upsert: true },
    );
  }
}
