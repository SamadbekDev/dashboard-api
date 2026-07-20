import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MOCK_CONTENT, STATIC_HEADER } from './data/mock-content';
import { ContentKind, SiteContentEntity } from './schemas/site-content.schema';

@Injectable()
export class ContentService implements OnModuleInit {
  constructor(
    @InjectModel(SiteContentEntity.name)
    private readonly contentModel: Model<SiteContentEntity>,
  ) {}

  async onModuleInit() {
    await this.ensureSeeded();
  }

  private async ensureSeeded() {
    const count = await this.contentModel.countDocuments();
    if (count > 0) return;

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

  private toResponse(doc: {
    content: Record<string, unknown>;
    updatedAt: Date | string;
    updatedBy: string;
  }) {
    return {
      content: doc.content,
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getByKind(kind: ContentKind) {
    await this.ensureSeeded();
    const doc = await this.contentModel.findOne({ kind }).lean().exec();
    if (!doc) {
      throw new NotFoundException(`Content kind "${kind}" not found`);
    }
    return this.toResponse(doc);
  }

  async getDraftWithStatus() {
    await this.ensureSeeded();
    const draft = await this.contentModel.findOne({ kind: 'draft' }).lean();
    const published = await this.contentModel
      .findOne({ kind: 'published' })
      .lean();
    if (!draft || !published) {
      throw new NotFoundException('Content not found');
    }

    const draftUpdatedAt = new Date(draft.updatedAt).getTime();
    const publishedUpdatedAt = new Date(published.updatedAt).getTime();

    return {
      content: draft.content,
      meta: {
        updatedAt: new Date(draft.updatedAt).toISOString(),
        updatedBy: draft.updatedBy,
        draftUpdatedAt: new Date(draft.updatedAt).toISOString(),
        draftUpdatedBy: draft.updatedBy,
        publishedUpdatedAt: new Date(published.updatedAt).toISOString(),
        publishedUpdatedBy: published.updatedBy,
        hasUnpublishedChanges: draftUpdatedAt > publishedUpdatedAt,
      },
    };
  }

  async saveDraft(body: Record<string, unknown>, updatedBy = 'content_maker') {
    await this.ensureSeeded();
    const incoming =
      (body.content as Record<string, unknown> | undefined) ?? body;

    const content = {
      ...incoming,
      header: STATIC_HEADER,
    };

    const now = new Date();
    await this.contentModel.updateOne(
      { kind: 'draft' },
      {
        $set: {
          content,
          updatedAt: now,
          updatedBy,
        },
      },
      { upsert: true },
    );

    return this.getDraftWithStatus();
  }

  async publish(role: string | undefined, updatedBy = 'publisher') {
    if (role !== 'publisher') {
      throw new ForbiddenException(
        'Только publisher может публиковать (заголовок x-user-role: publisher)',
      );
    }

    await this.ensureSeeded();
    const draft = await this.contentModel.findOne({ kind: 'draft' }).lean();
    if (!draft) {
      throw new NotFoundException('Draft not found');
    }

    const now = new Date();
    await this.contentModel.updateOne(
      { kind: 'published' },
      {
        $set: {
          content: draft.content,
          updatedAt: now,
          updatedBy,
        },
      },
      { upsert: true },
    );

    const published = await this.contentModel
      .findOne({ kind: 'published' })
      .lean();
    if (!published) {
      throw new NotFoundException('Published not found');
    }

    return {
      content: published.content,
      meta: {
        updatedAt: new Date(published.updatedAt).toISOString(),
        updatedBy: published.updatedBy,
        draftUpdatedAt: new Date(draft.updatedAt).toISOString(),
        draftUpdatedBy: draft.updatedBy,
        publishedUpdatedAt: new Date(published.updatedAt).toISOString(),
        publishedUpdatedBy: published.updatedBy,
        hasUnpublishedChanges: false,
      },
    };
  }
}
