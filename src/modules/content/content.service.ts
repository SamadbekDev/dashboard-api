import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuditActorInput, AuditService } from '../audit/audit.service';
import { assertSafeContent } from './content-safety';
import { ContentRepository, SiteContentLean } from './content.repository';
import {
  buildAppBanner,
  DEFAULT_APP_BANNER,
  missingAppBannerKeys,
} from './data/default-app-banner';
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
import { buildTariffsPage, DEFAULT_TARIFFS } from './data/default-tariffs';
import {
  buildTransfersPage,
  DEFAULT_TRANSFERS,
} from './data/default-transfers';
import { DEFAULT_DOCUMENTS } from './data/default-documents';
import {
  DEFAULT_ABOUT,
  DEFAULT_APPEALS,
  DEFAULT_BLANKS,
  DEFAULT_BUSINESS,
  DEFAULT_INVESTORS,
} from './data/default-pages';
import { INVESTORS_TEXT_PARTS } from './data/default-investors-texts';
import { DEFAULT_VACANCIES } from './data/default-vacancies';
import { buildSiteImages, syncSiteImages } from './data/default-site-images';
import { withPressNews } from './data/press-news';
import {
  ContentMetaDto,
  ContentResponseDto,
  DraftContentResponseDto,
} from './dto/content-response.dto';
import { SaveDraftDto } from './dto/save-draft.dto';
import {
  buildDepositDetail,
  buildDepositsPage,
  buildHomePageContent,
  buildOfficesPage,
  buildPageSection,
  isPageSection,
} from './page-content.helper';
import { migrateContent } from './migrate-content';
import { ContentKind } from './schemas/site-content.schema';

type Section = {
  key: string;
  defaultValue: unknown;
  /** True when the stored value is already usable and must not be replaced. */
  isPresent: (value: unknown) => boolean;
};

const isFilled = (value: unknown) =>
  Boolean(value) &&
  typeof value === 'object' &&
  Object.keys(value as object).length > 0;

const hasProducts = (value: unknown) =>
  Boolean((value as { products?: unknown[] } | undefined)?.products?.length);

/** Sections added after the first release; attached to older documents once. */
const SECTIONS: Section[] = [
  { key: 'credits', defaultValue: DEFAULT_CREDITS, isPresent: hasProducts },
  { key: 'cards', defaultValue: DEFAULT_CARDS, isPresent: hasProducts },
  {
    key: 'tariffs',
    defaultValue: DEFAULT_TARIFFS,
    isPresent: (v) => Boolean((v as { individual?: unknown })?.individual),
  },
  {
    key: 'transfers',
    defaultValue: DEFAULT_TRANSFERS,
    isPresent: (v) => Boolean((v as { hero?: unknown })?.hero),
  },
  {
    key: 'appBanner',
    defaultValue: DEFAULT_APP_BANNER,
    isPresent: (v) => Boolean((v as { title?: unknown })?.title),
  },
  {
    key: 'vacancies',
    defaultValue: DEFAULT_VACANCIES,
    isPresent: (v) => Array.isArray((v as { items?: unknown })?.items),
  },
  {
    key: 'documents',
    defaultValue: DEFAULT_DOCUMENTS,
    isPresent: (v) =>
      Array.isArray((v as { categories?: unknown })?.categories),
  },
  // corporate / informational pages, moved from the landing's static data
  { key: 'business', defaultValue: DEFAULT_BUSINESS, isPresent: isFilled },
  { key: 'about', defaultValue: DEFAULT_ABOUT, isPresent: isFilled },
  { key: 'investors', defaultValue: DEFAULT_INVESTORS, isPresent: isFilled },
  { key: 'appeals', defaultValue: DEFAULT_APPEALS, isPresent: isFilled },
];

/**
 * The published document plus the pages already built from it. Building a page
 * is CPU work and the landing renders with `no-store`, so without this every
 * page view would hit MongoDB and rebuild the same JSON.
 */
type PublishedCache = {
  doc: SiteContentLean;
  expiresAt: number;
  pages: Map<string, ContentResponseDto>;
};

@Injectable()
export class ContentService implements OnModuleInit {
  private readonly logger = new Logger(ContentService.name);
  private readonly cacheTtlMs: number;
  private publishedCache: PublishedCache | null = null;

  constructor(
    private readonly contentRepository: ContentRepository,
    private readonly auditService: AuditService,
    config: ConfigService,
  ) {
    this.cacheTtlMs = Number(
      config.get<string>('PUBLISHED_CACHE_TTL_MS') ?? 30_000,
    );
  }

  async onModuleInit() {
    await this.contentRepository.seed();
    for (const kind of ['draft', 'published'] as const) {
      const doc = await this.contentRepository.findByKind(kind);
      if (!doc) continue;
      for (const section of SECTIONS) {
        if (!section.isPresent(doc.content[section.key])) {
          await this.contentRepository.setSection(
            kind,
            section.key,
            section.defaultValue,
          );
        }
      }
      // The app banner gained fields (eyebrow, store buttons, QR caption,
      // phones picture): write the missing ones into the stored banner, so
      // the database holds the whole block and the admin can edit it.
      const fresh = await this.contentRepository.findByKind(kind);
      for (const key of missingAppBannerKeys(fresh?.content.appBanner)) {
        await this.contentRepository.setSection(
          kind,
          `appBanner.${key}`,
          DEFAULT_APP_BANNER[key],
        );
        this.logger.log(`Backfilled appBanner.${key} (${kind})`);
      }

      // «Акционерам и инвесторам»: the page texts that were hard-coded in the
      // landing (heroes, overview, captions) joined the section — add the
      // missing parts once, so editors translate and change them here.
      const investors = fresh?.content.investors as
        Record<string, unknown> | undefined;
      if (investors && typeof investors === 'object') {
        for (const [key, value] of Object.entries(INVESTORS_TEXT_PARTS)) {
          if (investors[key] === undefined) {
            await this.contentRepository.setSection(
              kind,
              `investors.${key}`,
              value,
            );
            this.logger.log(`Backfilled investors.${key} (${kind})`);
          }
        }
      }

      // «Изображения сайта»: keep the stored slots in line with the slot list
      // (new slots added empty, labels updated, pictures kept).
      const siteImages = syncSiteImages(fresh?.content.siteImages);
      if (siteImages) {
        await this.contentRepository.setSection(kind, 'siteImages', siteImages);
        this.logger.log(`Synced siteImages slots (${kind})`);
      }

      // The blank forms (/blanki) became a group of «Документы».
      const documents = fresh?.content.documents as
        { blanks?: unknown } | undefined;
      if (documents && !Array.isArray(documents.blanks)) {
        await this.contentRepository.setSection(
          kind,
          'documents.blanks',
          DEFAULT_BLANKS,
        );
        this.logger.log(`Backfilled documents.blanks (${kind})`);
      }

      // The press-centre news were hard-coded in the landing; move them into
      // the CMS news list once so editors manage every news item here.
      const news = (fresh?.content.news ?? {}) as { items?: unknown };
      const upgraded = withPressNews(news.items);
      if (upgraded) {
        await this.contentRepository.setSection(kind, 'news.items', upgraded);
        this.logger.log(`Moved press-centre news into news.items (${kind})`);
      }

      // Bring the stored document to the current CMS shape: drop the removed
      // sections/fields (so an old draft passes validation when re-saved) and
      // convert the reshaped ones. Section by section, idempotent.
      const current = await this.contentRepository.findByKind(kind);
      if (!current) continue;
      const result = migrateContent(current.content, current.migrations ?? []);
      for (const key of result.removed) {
        await this.contentRepository.unsetSection(kind, key);
      }
      for (const key of result.changed) {
        await this.contentRepository.setSection(kind, key, result.content[key]);
      }
      await this.contentRepository.addMigrations(kind, result.applied);
      const touched = [...result.removed, ...result.changed, ...result.applied];
      if (touched.length) {
        this.logger.log(`Migrated content (${kind}): ${touched.join(', ')}`);
      }
    }
    this.invalidatePublishedCache();
  }

  // ---------------------------------------------------------------- helpers

  private toMeta(doc: Pick<SiteContentLean, 'updatedAt' | 'updatedBy'>) {
    return {
      updatedAt: new Date(doc.updatedAt).toISOString(),
      updatedBy: doc.updatedBy,
    } satisfies ContentMetaDto;
  }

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

  /** Loads a document, creating the defaults if the collection is empty. */
  private async requireDoc(kind: ContentKind): Promise<SiteContentLean> {
    let doc = await this.contentRepository.findByKind(kind);
    if (!doc) {
      await this.contentRepository.seed();
      doc = await this.contentRepository.findByKind(kind);
    }
    if (!doc) {
      throw new NotFoundException(`Content kind "${kind}" not found`);
    }
    return doc;
  }

  private invalidatePublishedCache() {
    this.publishedCache = null;
  }

  private async getPublishedCache(): Promise<PublishedCache> {
    const cached = this.publishedCache;
    if (cached && cached.expiresAt > Date.now()) return cached;

    const doc = await this.requireDoc('published');
    const entry: PublishedCache = {
      doc,
      expiresAt: Date.now() + this.cacheTtlMs,
      pages: new Map(),
    };
    if (this.cacheTtlMs > 0) this.publishedCache = entry;
    return entry;
  }

  /**
   * Builds (or serves from cache) one public page from the published document.
   * A builder returning null/undefined means "no such page/item" → 404.
   * Builder failures are logged in full but only a generic message is returned,
   * so internal details never reach the public.
   */
  private async publishedPage(
    cacheKey: string,
    build: (content: Record<string, unknown>) => object | null | undefined,
    notFoundMessage: string,
  ): Promise<ContentResponseDto> {
    const { doc, pages } = await this.getPublishedCache();

    const cached = pages.get(cacheKey);
    if (cached) return cached;

    let page: object | null | undefined;
    try {
      page = build(doc.content);
    } catch (err) {
      this.logger.error(
        `Failed to build ${cacheKey}: ${err instanceof Error ? err.message : String(err)}`,
        err instanceof Error ? err.stack : undefined,
      );
      throw new InternalServerErrorException(`Failed to build ${cacheKey}`);
    }
    if (!page) {
      throw new NotFoundException(notFoundMessage);
    }

    const response: ContentResponseDto = {
      content: page as Record<string, unknown>,
      meta: this.toMeta(doc),
    };
    pages.set(cacheKey, response);
    return response;
  }

  // ----------------------------------------------------------- public pages

  getPublishedHome() {
    return this.publishedPage(
      'homepage',
      (content) => buildHomePageContent(content),
      'Content kind "published" not found',
    );
  }

  /** A whole page section (business / about / investors / appeals). */
  getPublishedPageSection(key: string) {
    if (!isPageSection(key)) {
      throw new NotFoundException(`Page section "${key}" not found`);
    }
    return this.publishedPage(
      `page:${key}`,
      (content) => buildPageSection(content, key),
      `Page section "${key}" not found`,
    );
  }

  getPublishedDepositsPage() {
    return this.publishedPage(
      'deposits',
      (content) => buildDepositsPage(content),
      'Deposits page content not found',
    );
  }

  getPublishedDepositById(id: string) {
    return this.publishedPage(
      `deposit:${id}`,
      (content) => buildDepositDetail(content, id),
      `Deposit "${id}" not found`,
    );
  }

  getPublishedCreditsPage() {
    return this.publishedPage(
      'credits',
      (content) => buildCreditsCatalog(content),
      'Credits page content not found',
    );
  }

  getPublishedCreditById(id: string) {
    return this.publishedPage(
      `credit:${id}`,
      (content) => buildCreditDetail(content, id),
      `Credit "${id}" not found`,
    );
  }

  getPublishedTariffsPage() {
    return this.publishedPage(
      'tariffs',
      (content) => buildTariffsPage(content),
      'Tariffs page content not found',
    );
  }

  getPublishedTransfersPage() {
    return this.publishedPage(
      'transfers',
      (content) => buildTransfersPage(content),
      'Transfers page content not found',
    );
  }

  /** «Предложения для вас»: title + slides (empty list when none — the site then hides the block). */
  getPublishedOffers() {
    return this.publishedPage(
      'offers',
      (content) => {
        const offers = content.offers as { title?: unknown; slides?: unknown } | undefined;
        return {
          title: offers?.title ?? { ru: '', uz: '', en: '' },
          slides: Array.isArray(offers?.slides) ? offers.slides : [],
        };
      },
      'Offers content not found',
    );
  }

  getPublishedAppBanner() {
    return this.publishedPage(
      'appBanner',
      (content) => buildAppBanner(content),
      'App banner content not found',
    );
  }

  /** «Изображения сайта»: slot id → picture. */
  getPublishedSiteImages() {
    return this.publishedPage(
      'siteImages',
      (content) => buildSiteImages(content),
      'Site images not found',
    );
  }

  getPublishedCardsPage() {
    return this.publishedPage(
      'cards',
      (content) => buildCardsPage(content),
      'Cards page content not found',
    );
  }

  getPublishedCardById(id: string) {
    return this.publishedPage(
      `card:${id}`,
      (content) => buildCardDetail(content, id),
      `Card "${id}" not found`,
    );
  }

  getPublishedOfficesPage() {
    return this.publishedPage(
      'offices',
      (content) => buildOfficesPage(content),
      'Offices page content not found',
    );
  }

  // ------------------------------------------------------------ CMS (draft)

  async getDraftWithStatus(): Promise<DraftContentResponseDto> {
    const [draft, published] = await Promise.all([
      this.requireDoc('draft'),
      this.requireDoc('published'),
    ]);
    return this.toDraftResponse(draft.content, draft, published);
  }

  private toDraftResponse(
    content: Record<string, unknown>,
    draft: Pick<SiteContentLean, 'updatedAt' | 'updatedBy'>,
    published: Pick<SiteContentLean, 'updatedAt' | 'updatedBy'>,
    hasUnpublishedChanges = new Date(draft.updatedAt).getTime() >
      new Date(published.updatedAt).getTime(),
  ): DraftContentResponseDto {
    return {
      content,
      meta: {
        ...this.toMeta(draft),
        draftUpdatedAt: new Date(draft.updatedAt).toISOString(),
        draftUpdatedBy: draft.updatedBy,
        publishedUpdatedAt: new Date(published.updatedAt).toISOString(),
        publishedUpdatedBy: published.updatedBy,
        hasUnpublishedChanges,
      },
    };
  }

  async saveDraft(
    body: SaveDraftDto,
    updatedBy = 'admin',
    actor?: AuditActorInput | null,
  ): Promise<DraftContentResponseDto> {
    const previous = await this.requireDoc('draft');
    const incoming = body.content as unknown as Record<string, unknown>;
    // Same normalisation as on start (e.g. data saved by an older admin build).
    const { content } = migrateContent(incoming, previous.migrations ?? []);

    assertSafeContent(content);

    const changedSections = this.diffChangedSections(previous.content, content);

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
    const draft = await this.requireDoc('draft');

    const now = new Date();
    await this.contentRepository.upsertByKind('published', {
      content: draft.content,
      updatedAt: now,
      updatedBy,
    });
    this.invalidatePublishedCache();

    await this.auditService.log({
      action: 'content.published',
      resource: 'content',
      summary: 'Контент опубликован',
      actor: actor ?? { email: updatedBy },
    });

    const response = this.toDraftResponse(
      draft.content,
      draft,
      { updatedAt: now, updatedBy },
      false,
    );
    // After publishing, the top-level meta describes the published version.
    response.meta.updatedAt = now.toISOString();
    response.meta.updatedBy = updatedBy;
    return response;
  }

  async reject(
    updatedBy = 'super_admin',
    actor?: AuditActorInput | null,
  ): Promise<DraftContentResponseDto> {
    const published = await this.requireDoc('published');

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
