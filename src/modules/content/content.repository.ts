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
  migrations?: string[];
};

const CONTENT_KINDS: ContentKind[] = ['draft', 'published'];

@Injectable()
export class ContentRepository {
  constructor(
    @InjectModel(SiteContentEntity.name)
    private readonly contentModel: Model<SiteContentEntity>,
  ) {}

  /**
   * Idempotent and race-free: `$setOnInsert` creates a missing document and
   * leaves an existing one untouched, so concurrent instances starting at the
   * same time (or a half-seeded database) cannot cause duplicates or errors.
   */
  async seed(): Promise<void> {
    const now = new Date();
    for (const kind of CONTENT_KINDS) {
      await this.contentModel.updateOne(
        { kind },
        {
          $setOnInsert: {
            kind,
            updatedAt: now,
            updatedBy: 'system',
            content: MOCK_CONTENT,
          },
        },
        { upsert: true },
      );
    }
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

  /**
   * Sets a single top-level section without rewriting the whole document, so a
   * startup migration cannot overwrite an editor's concurrent save.
   */
  async setSection(
    kind: ContentKind,
    key: string,
    value: unknown,
  ): Promise<void> {
    await this.contentModel.updateOne(
      { kind },
      { $set: { [`content.${key}`]: value } },
    );
  }

  /** Removes one top-level section of a document. */
  async unsetSection(kind: ContentKind, key: string): Promise<void> {
    await this.contentModel.updateOne(
      { kind },
      { $unset: { [`content.${key}`]: '' } },
    );
  }

  /** Records one-time migrations as applied (idempotent). */
  async addMigrations(kind: ContentKind, ids: string[]): Promise<void> {
    if (!ids.length) return;
    await this.contentModel.updateOne(
      { kind },
      { $addToSet: { migrations: { $each: ids } } },
    );
  }

  /**
   * Removes a dotted path (e.g. `content.header.default`) from every document
   * that still has it. Idempotent; used to clean up data written by old bugs.
   */
  async unsetPath(path: string): Promise<number> {
    const result = await this.contentModel.updateMany(
      { [path]: { $exists: true } },
      { $unset: { [path]: '' } },
    );
    return result.modifiedCount;
  }
}
