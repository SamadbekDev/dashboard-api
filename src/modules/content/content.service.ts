import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { ContentRepository } from './content.repository';
import { STATIC_HEADER } from './data/mock-content';
import {
  buildDepositDetail,
  buildDepositsPage,
  buildCardDetail,
  buildCardsPage,
  buildHomePageContent,
  buildOfficesPage,
} from './page-content.helper';
import {
  ContentResponseDto,
  DraftContentResponseDto,
} from './dto/content-response.dto';
import { SaveDraftDto } from './dto/save-draft.dto';
import { ContentKind } from './schemas/site-content.schema';

@Injectable()
export class ContentService implements OnModuleInit {
  constructor(private readonly contentRepository: ContentRepository) {}

  async onModuleInit() {
    await this.ensureSeeded();
  }

  private async ensureSeeded() {
    const count = await this.contentRepository.count();
    if (count > 0) return;
    await this.contentRepository.seed();
  }

  private toResponse(doc: {
    content: Record<string, unknown>;
    updatedAt: Date | string;
    updatedBy: string;
  }): ContentResponseDto {
    return {
      content: doc.content,
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  private async getPublishedDoc() {
    await this.ensureSeeded();
    const doc = await this.contentRepository.findByKind('published');
    if (!doc) {
      throw new NotFoundException('Content kind "published" not found');
    }
    return doc;
  }

  async getByKind(kind: ContentKind): Promise<ContentResponseDto> {
    await this.ensureSeeded();
    const doc = await this.contentRepository.findByKind(kind);
    if (!doc) {
      throw new NotFoundException(`Content kind "${kind}" not found`);
    }
    if (kind === 'published') {
      return {
        content: buildHomePageContent(doc.content),
        meta: {
          updatedAt: new Date(doc.updatedAt).toISOString(),
          updatedBy: doc.updatedBy,
        },
      };
    }
    return this.toResponse(doc);
  }

  async getPublishedDepositsPage(): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    const page = buildDepositsPage(doc.content);
    if (!page) {
      throw new NotFoundException('Deposits page content not found');
    }
    return {
      content: page,
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedDepositById(id: string): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    const detail = buildDepositDetail(doc.content, id);
    if (!detail) {
      throw new NotFoundException(`Deposit "${id}" not found`);
    }
    return {
      content: detail,
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedCardsPage(): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    const page = buildCardsPage(doc.content);
    if (!page) {
      throw new NotFoundException('Cards page content not found');
    }
    return {
      content: page,
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedCardById(id: string): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    const detail = buildCardDetail(doc.content, id);
    if (!detail) {
      throw new NotFoundException(`Card "${id}" not found`);
    }
    return {
      content: detail,
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedOfficesPage(): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    const page = buildOfficesPage(doc.content);
    return {
      content: page,
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getDraftWithStatus(): Promise<DraftContentResponseDto> {
    await this.ensureSeeded();
    const draft = await this.contentRepository.findByKind('draft');
    const published = await this.contentRepository.findByKind('published');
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

  async saveDraft(
    body: SaveDraftDto,
    updatedBy = 'admin',
  ): Promise<DraftContentResponseDto> {
    await this.ensureSeeded();

    const content: Record<string, unknown> = {
      ...(body.content as unknown as Record<string, unknown>),
      header: STATIC_HEADER,
    };

    await this.contentRepository.upsertByKind('draft', {
      content,
      updatedAt: new Date(),
      updatedBy,
    });

    return this.getDraftWithStatus();
  }

  async publish(updatedBy = 'super_admin'): Promise<DraftContentResponseDto> {
    await this.ensureSeeded();
    const draft = await this.contentRepository.findByKind('draft');
    if (!draft) {
      throw new NotFoundException('Draft not found');
    }

    const now = new Date();
    await this.contentRepository.upsertByKind('published', {
      content: draft.content,
      updatedAt: now,
      updatedBy,
    });

    const published = await this.contentRepository.findByKind('published');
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

  async reject(updatedBy = 'super_admin'): Promise<DraftContentResponseDto> {
    await this.ensureSeeded();
    const published = await this.contentRepository.findByKind('published');
    if (!published) {
      throw new NotFoundException('Published not found');
    }

    await this.contentRepository.upsertByKind('draft', {
      content: published.content,
      updatedAt: new Date(),
      updatedBy,
    });

    return this.getDraftWithStatus();
  }
}
