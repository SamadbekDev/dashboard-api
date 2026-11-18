import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import {
  AuditActorInput,
  AuditService,
} from '../audit/audit.service';
import { ContentRepository } from './content.repository';
import { STATIC_HEADER } from './data/mock-content';
import {
  buildCardDetail,
  buildCardsPage,
  DEFAULT_CARDS,
} from './data/default-cards';
import {
  buildCreditDetail,
  buildCreditsCatalog,
  DEFAULT_CREDITS,
} from './data/default-credits';
import {
  buildTariffsPage,
  DEFAULT_TARIFFS,
} from './data/default-tariffs';
import {
  buildTransfersPage,
  DEFAULT_TRANSFERS,
} from './data/default-transfers';
import {
  buildAppBanner,
  DEFAULT_APP_BANNER,
} from './data/default-app-banner';
import {
  buildDepositDetail,
  buildDepositsPage,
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
  private readonly logger = new Logger(ContentService.name);

  constructor(
    private readonly contentRepository: ContentRepository,
    private readonly auditService: AuditService,
  ) {}

  private diffChangedSections(
    before: Record<string, unknown> | null | undefined,
    after: Record<string, unknown>,
  ): string[] {
    const prev = before ?? {};
    const keys = new Set([...Object.keys(prev), ...Object.keys(after)]);
    const changed: string[] = [];
    for (const key of keys) {
      try {
        if (JSON.stringify(prev[key]) !== JSON.stringify(after[key])) {
          changed.push(key);
        }
      } catch {
        changed.push(key);
      }
    }
    return changed.sort();
  }

  private wrapBuild<T>(label: string, run: () => T): T {
    try {
      return run();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`Failed to build ${label}: ${message}`, err instanceof Error ? err.stack : undefined);
      throw new InternalServerErrorException(
        `Failed to build ${label}: ${message}`,
      );
    }
  }

  async onModuleInit() {
    await this.ensureSeeded();
    await this.ensureCredits();
    await this.ensureCards();
    await this.ensureTariffs();
    await this.ensureTransfers();
    await this.ensureAppBanner();
  }

  /** Existing drafts were saved before cards existed. Attach the section once. */
  private async ensureCards() {
    for (const kind of ['draft', 'published'] as const) {
      const doc = await this.contentRepository.findByKind(kind);
      if (!doc) continue;
      const cards = doc.content.cards as { products?: unknown[] } | undefined;
      if (cards?.products?.length) continue;
      await this.contentRepository.upsertByKind(kind, {
        content: { ...doc.content, cards: DEFAULT_CARDS },
        updatedAt: doc.updatedAt,
        updatedBy: doc.updatedBy,
      });
    }
  }

  /** Existing drafts were saved before credits existed. Attach the section once. */
  private async ensureCredits() {
    for (const kind of ['draft', 'published'] as const) {
      const doc = await this.contentRepository.findByKind(kind);
      if (!doc) continue;
      const credits = doc.content.credits as { products?: unknown[] } | undefined;
      if (credits?.products?.length) continue;
      await this.contentRepository.upsertByKind(kind, {
        content: { ...doc.content, credits: DEFAULT_CREDITS },
        updatedAt: doc.updatedAt,
        updatedBy: doc.updatedBy,
      });
    }
  }

  /** Existing drafts were saved before tariffs existed. Attach the section once. */
  private async ensureTariffs() {
    for (const kind of ['draft', 'published'] as const) {
      const doc = await this.contentRepository.findByKind(kind);
      if (!doc) continue;
      const tariffs = doc.content.tariffs as
        | { individual?: unknown }
        | undefined;
      if (tariffs?.individual) continue;
      await this.contentRepository.upsertByKind(kind, {
        content: { ...doc.content, tariffs: DEFAULT_TARIFFS },
        updatedAt: doc.updatedAt,
        updatedBy: doc.updatedBy,
      });
    }
  }

  /** Existing drafts were saved before transfers existed. Attach the section once. */
  private async ensureTransfers() {
    for (const kind of ['draft', 'published'] as const) {
      const doc = await this.contentRepository.findByKind(kind);
      if (!doc) continue;
      const transfers = doc.content.transfers as
        | { hero?: unknown }
        | undefined;
      if (transfers?.hero) continue;
      await this.contentRepository.upsertByKind(kind, {
        content: { ...doc.content, transfers: DEFAULT_TRANSFERS },
        updatedAt: doc.updatedAt,
        updatedBy: doc.updatedBy,
      });
    }
  }

  /** Existing drafts were saved before shared appBanner existed. Attach once. */
  private async ensureAppBanner() {
    for (const kind of ['draft', 'published'] as const) {
      const doc = await this.contentRepository.findByKind(kind);
      if (!doc) continue;
      const banner = doc.content.appBanner as
        | { title?: unknown }
        | undefined;
      if (banner?.title) continue;
      await this.contentRepository.upsertByKind(kind, {
        content: { ...doc.content, appBanner: DEFAULT_APP_BANNER },
        updatedAt: doc.updatedAt,
        updatedBy: doc.updatedBy,
      });
    }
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
        content: this.wrapBuild('homepage', () =>
          buildHomePageContent(doc.content),
        ),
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
    const page = this.wrapBuild('deposits', () =>
      buildDepositsPage(doc.content),
    );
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
    const detail = this.wrapBuild(`deposit:${id}`, () =>
      buildDepositDetail(doc.content, id),
    );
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

  async getPublishedCreditsPage(): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    return {
      content: buildCreditsCatalog(doc.content),
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedTariffsPage(): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    return {
      content: buildTariffsPage(doc.content),
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedTransfersPage(): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    return {
      content: buildTransfersPage(doc.content),
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedAppBanner(): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    return {
      content: buildAppBanner(doc.content),
      meta: {
        updatedAt: new Date(doc.updatedAt).toISOString(),
        updatedBy: doc.updatedBy,
      },
    };
  }

  async getPublishedCreditById(id: string): Promise<ContentResponseDto> {
    const doc = await this.getPublishedDoc();
    const detail = buildCreditDetail(doc.content, id);
    if (!detail) {
      throw new NotFoundException(`Credit "${id}" not found`);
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
    return {
      content: buildCardsPage(doc.content),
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
    const page = this.wrapBuild('offices', () => buildOfficesPage(doc.content));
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
    actor?: AuditActorInput | null,
  ): Promise<DraftContentResponseDto> {
    await this.ensureSeeded();

    const previous = await this.contentRepository.findByKind('draft');
    const incoming = body.content as unknown as Record<string, unknown>;
    const incomingHeader =
      incoming.header && typeof incoming.header === 'object'
        ? (incoming.header as Record<string, unknown>)
        : {};
    // Keep CMS header (logo etc.) — merge over static defaults for missing fields.
    const content: Record<string, unknown> = {
      ...incoming,
      header: {
        ...STATIC_HEADER,
        ...incomingHeader,
      },
    };

    const changedSections = this.diffChangedSections(
      previous?.content as Record<string, unknown> | undefined,
      content,
    );

    await this.contentRepository.upsertByKind('draft', {
      content,
      updatedAt: new Date(),
      updatedBy,
    });

    await this.auditService.log({
      action: 'content.draft_saved',
      resource: 'content',
      summary:
        changedSections.length > 0
          ? `Черновик сохранён: ${changedSections.join(', ')}`
          : 'Черновик сохранён (без изменений секций)',
      meta: { changedSections },
      actor: actor ?? { email: updatedBy },
    });

    return this.getDraftWithStatus();
  }

  async publish(
    updatedBy = 'super_admin',
    actor?: AuditActorInput | null,
  ): Promise<DraftContentResponseDto> {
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

    await this.auditService.log({
      action: 'content.published',
      resource: 'content',
      summary: 'Контент опубликован',
      actor: actor ?? { email: updatedBy },
    });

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

  async reject(
    updatedBy = 'super_admin',
    actor?: AuditActorInput | null,
  ): Promise<DraftContentResponseDto> {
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

    await this.auditService.log({
      action: 'content.rejected',
      resource: 'content',
      summary: 'Черновик сброшен к опубликованной версии',
      actor: actor ?? { email: updatedBy },
    });

    return this.getDraftWithStatus();
  }
}
