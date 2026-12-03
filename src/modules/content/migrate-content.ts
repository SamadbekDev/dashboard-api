import { CARD_DETAIL_KEYS } from './data/default-cards';
import {
  CALC_MODES,
  DEFAULT_CALCULATOR,
  DEFAULT_CURRENCY,
  DEFAULT_FOOTER,
  DEFAULT_HERO_RATING,
  DEFAULT_REQUISITES,
} from './data/default-home';
import { LEGACY_OFFICES } from './data/legacy-offices';
import {
  DEFAULT_OFFICE_LOCATIONS,
  DEPOSIT_DETAIL_KEYS,
} from './page-content.helper';

/**
 * Brings a stored content document to the current CMS shape: removes the
 * sections and fields that the site no longer reads, and converts the ones
 * whose shape changed. Pure and idempotent — running it on migrated content
 * changes nothing — so it runs on every start (draft and published) and on
 * every draft save.
 */

type Obj = Record<string, unknown>;

/** Top-level sections that are gone from the CMS. */
export const REMOVED_SECTIONS = [
  'header',
  'trastpay',
  'depositsPage',
  'cardsPage',
] as const;

/** One-time imports, recorded in the document's `migrations` list. */
export const OFFICES_DIRECTORY_MIGRATION = 'offices-directory-v1';

export type MigrationResult = {
  content: Obj;
  /** Top-level keys whose value changed (to be written). */
  changed: string[];
  /** Top-level keys that were deleted (to be unset). */
  removed: string[];
  /** One-time migrations applied in this run. */
  applied: string[];
};

const isObj = (v: unknown): v is Obj =>
  Boolean(v) && typeof v === 'object' && !Array.isArray(v);

const L = (v: unknown) => {
  if (typeof v === 'string') return { ru: v, uz: '', en: '' };
  if (isObj(v)) {
    const s = (k: string) => (typeof v[k] === 'string' ? (v[k] as string) : '');
    return { ru: s('ru'), uz: s('uz'), en: s('en') };
  }
  return { ru: '', uz: '', en: '' };
};

const num = (v: unknown, fallback: number) => {
  const n = typeof v === 'string' ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) ? n : fallback;
};

const omit = (o: Obj, keys: readonly string[]): Obj => {
  const out: Obj = {};
  for (const [k, v] of Object.entries(o)) if (!keys.includes(k)) out[k] = v;
  return out;
};

const pick = (o: Obj, keys: readonly string[]): Obj => {
  const out: Obj = {};
  for (const k of keys) if (o[k] !== undefined) out[k] = o[k];
  return out;
};

/** Removes the keys at every depth of a free-form section. */
function stripDeep(value: unknown, keys: ReadonlySet<string>): unknown {
  if (Array.isArray(value)) return value.map((v) => stripDeep(v, keys));
  if (!isObj(value)) return value;
  const out: Obj = {};
  for (const [k, v] of Object.entries(value)) {
    if (!keys.has(k)) out[k] = stripDeep(v, keys);
  }
  return out;
}

const mapArray = (v: unknown, fn: (item: Obj) => Obj) =>
  Array.isArray(v) ? v.map((item) => (isObj(item) ? fn(item) : item)) : v;

// ------------------------------------------------------------------ sections

function migrateHero(hero: Obj): Obj {
  const out = omit(hero, ['image', 'video', 'backgroundColor']);
  if (Array.isArray(hero.sideCards)) {
    out.sideCards = hero.sideCards
      .filter(isObj)
      .slice(0, 2)
      .map((c) => pick(c, ['id', 'title', 'subtitle', 'badge']));
  }
  if (typeof out.ratingValue !== 'string') {
    out.ratingValue = DEFAULT_HERO_RATING.ratingValue;
  }
  if (!isObj(out.ratingLabel)) out.ratingLabel = DEFAULT_HERO_RATING.ratingLabel;
  return out;
}

function migrateProducts(products: Obj): Obj {
  return {
    ...products,
    items: mapArray(products.items, (i) => omit(i, ['featured'])),
  };
}

function migrateCurrency(currency: Obj): Obj {
  const rates = Array.isArray(currency.rates)
    ? currency.rates.filter(isObj)
    : [];
  // Old shape: one `rate` per currency, no buy/sell/CBU.
  const legacy = rates.some((r) => r.buy === undefined);
  const known = new Map(DEFAULT_CURRENCY.rates.map((r) => [r.code, r]));

  const next = rates.map((r) => {
    const code = typeof r.code === 'string' ? r.code.toUpperCase() : '';
    const base = known.get(code);
    const single = num(r.rate, 0);
    return {
      id: typeof r.id === 'string' ? r.id : code.toLowerCase(),
      code,
      name: L(r.name ?? base?.name),
      flag: typeof r.flag === 'string' ? r.flag : (base?.flag ?? ''),
      buy: num(r.buy, base?.buy ?? single),
      sell: num(r.sell, base?.sell ?? single),
      cbu: num(r.cbu, base?.cbu ?? single),
    };
  });
  if (legacy) {
    // The /valyuta table had more currencies than the home widget.
    const codes = new Set(next.map((r) => r.code));
    for (const r of DEFAULT_CURRENCY.rates) {
      if (!codes.has(r.code)) next.push({ ...r });
    }
  }
  return {
    title: isObj(currency.title) ? currency.title : DEFAULT_CURRENCY.title,
    updatedAt:
      typeof currency.updatedAt === 'string'
        ? currency.updatedAt
        : DEFAULT_CURRENCY.updatedAt,
    rates: next,
  };
}

function migrateOffers(offers: Obj): Obj {
  return {
    ...offers,
    slides: mapArray(offers.slides, (s) => omit(s, ['backgroundColor'])),
  };
}

const MODE_KEYS = [
  'enabled',
  'baseRate',
  'amountMin',
  'amountMax',
  'amountDefault',
  'termMinMonths',
  'termMaxMonths',
  'termDefaultMonths',
  'topUpBonus',
  'partialPenalty',
  'salaryDiscount',
  'pensionerDiscount',
] as const;

function migrateCalculator(calc: Obj): Obj {
  const out: Obj = {
    disclaimer: isObj(calc.disclaimer)
      ? calc.disclaimer
      : DEFAULT_CALCULATOR.disclaimer,
  };
  for (const mode of CALC_MODES) {
    const fallback: Obj = { ...DEFAULT_CALCULATOR[mode] };
    // The old single calculator had one amount/term range (used for loans).
    if (mode === 'credit' && !isObj(calc.credit)) {
      for (const k of [
        'amountMin',
        'amountMax',
        'amountDefault',
        'termMinMonths',
        'termMaxMonths',
        'termDefaultMonths',
      ]) {
        fallback[k] = num(calc[k], fallback[k] as number);
      }
    }
    const stored = isObj(calc[mode]) ? (calc[mode] as Obj) : {};
    const merged = pick({ ...fallback, ...stored }, MODE_KEYS);
    out[mode] = merged;
  }
  return out;
}

function migrateFooter(footer: Obj): Obj {
  const defaults = DEFAULT_FOOTER;
  const wasLegacy = !isObj(footer.requisites);
  const localized = (v: unknown, fallback: { ru: string }) => {
    if (isObj(v)) return L(v);
    if (typeof v === 'string' && v.trim()) return L(v);
    return fallback;
  };
  const requisites = isObj(footer.requisites)
    ? {
        ...DEFAULT_REQUISITES,
        ...footer.requisites,
        address: L(footer.requisites.address ?? DEFAULT_REQUISITES.address),
        workHours: L(
          footer.requisites.workHours ?? DEFAULT_REQUISITES.workHours,
        ),
      }
    : DEFAULT_REQUISITES;
  return {
    phones: Array.isArray(footer.phones)
      ? footer.phones.filter(isObj).map((p) => ({
          id: String(p.id ?? ''),
          number: String(p.number ?? ''),
          note: L(p.note),
        }))
      : defaults.phones,
    social: Array.isArray(footer.social)
      ? footer.social
          .filter(isObj)
          .map((s) => pick(s, ['id', 'label', 'href', 'icon']))
      : defaults.social,
    copyright: wasLegacy
      ? defaults.copyright
      : localized(footer.copyright, defaults.copyright),
    license: wasLegacy
      ? defaults.license
      : localized(footer.license, defaults.license),
    requisites: pick(requisites as Obj, Object.keys(DEFAULT_REQUISITES)),
  };
}

const LOCATION_KEYS = [
  'id',
  'type',
  'name',
  'address',
  'city',
  'hours',
  'lat',
  'lng',
  'phone',
  'helpline',
  'inn',
];

function migrateOffices(page: Obj | undefined, importLegacy: boolean): Obj {
  const stored = Array.isArray(page?.locations)
    ? page.locations.filter(isObj)
    : (DEFAULT_OFFICE_LOCATIONS as unknown as Obj[]);
  const locations = stored.map((l) => {
    const out = pick(l, LOCATION_KEYS);
    for (const k of ['lat', 'lng']) {
      if (out[k] === null || out[k] === '') delete out[k];
    }
    return out;
  });
  if (importLegacy) {
    const ids = new Set(locations.map((l) => l.id));
    for (const office of LEGACY_OFFICES) {
      if (!ids.has(office.id)) locations.push({ ...office });
    }
  }
  return { locations };
}

const DEPOSIT_PRODUCT_DROP = [
  'rateLabel',
  'amountLabel',
  'termLabel',
  'primaryCta',
  'primaryHref',
  'secondaryCta',
  'secondaryHref',
];

function migrateDeposits(deposits: Obj): Obj {
  const out = omit(deposits, ['tabs']);
  out.products = mapArray(deposits.products, (p) => {
    const product = omit(p, DEPOSIT_PRODUCT_DROP);
    if (isObj(p.details)) {
      const details = pick(p.details, DEPOSIT_DETAIL_KEYS);
      if (Array.isArray(details.benefits)) {
        details.benefits = mapArray(details.benefits, (b) =>
          omit(b, ['variant']),
        );
      }
      product.details = details;
    }
    return product;
  });
  return out;
}

function migrateCards(cards: Obj): Obj {
  const out = omit(cards, ['tabs']);
  out.products = mapArray(cards.products, (p) => {
    const product = omit(p, DEPOSIT_PRODUCT_DROP);
    if (isObj(p.details)) product.details = pick(p.details, CARD_DETAIL_KEYS);
    return product;
  });
  if (isObj(cards.detail)) out.detail = pick(cards.detail, CARD_DETAIL_KEYS);
  return out;
}

const CREDITS_DROP = new Set([
  'statLabels',
  'primaryCta',
  'secondaryCta',
  'highlights',
  'conditionsTitle',
  'conditions',
  'requirementsImage',
  'stepsBannerImage',
  'appTitle',
  'appText',
  'appPrimary',
  'appPrimaryHref',
  'appSecondary',
  'appSecondaryHref',
  'appImage',
  'breadcrumb',
  'faqMore',
  'resultLabel',
  'priceLabel',
  'downLabel',
  'termQuestion',
  'submitLabel',
]);

const TARIFFS_DROP = new Set([
  'detailLinkLabel',
  'quickLinksTitle',
  'quickLinks',
  'sectionTitle',
  'sectionHint',
  'description',
]);

const TRANSFERS_DROP = new Set([
  'systemsBgImage',
  'initials',
  'logoBg',
  'logoColor',
  'appBanner',
]);

function migrateTransfers(transfers: Obj): Obj {
  const out = stripDeep(transfers, TRANSFERS_DROP) as Obj;
  if (isObj(out.faq)) out.faq = omit(out.faq, ['more']);
  return out;
}

function migrateAppBanner(banner: Obj): Obj {
  return omit(banner, ['secondary', 'secondaryHref', 'image']);
}

// ---------------------------------------------------------------------- run

export function migrateContent(
  input: Obj,
  appliedMigrations: readonly string[] = [],
): MigrationResult {
  const content: Obj = { ...input };
  const removed: string[] = [];
  const applied: string[] = [];

  for (const key of REMOVED_SECTIONS) {
    if (key in content) {
      delete content[key];
      removed.push(key);
    }
  }

  const steps: [string, (v: Obj) => Obj][] = [
    ['hero', migrateHero],
    ['products', migrateProducts],
    ['currency', migrateCurrency],
    ['offers', migrateOffers],
    ['calculator', migrateCalculator],
    ['footer', migrateFooter],
    ['deposits', migrateDeposits],
    ['cards', migrateCards],
    ['credits', (v) => stripDeep(v, CREDITS_DROP) as Obj],
    ['tariffs', (v) => stripDeep(v, TARIFFS_DROP) as Obj],
    ['transfers', migrateTransfers],
    ['appBanner', migrateAppBanner],
  ];
  for (const [key, fn] of steps) {
    if (isObj(content[key])) content[key] = fn(content[key]);
  }

  const importLegacy = !appliedMigrations.includes(
    OFFICES_DIRECTORY_MIGRATION,
  );
  if (importLegacy || isObj(content.officesPage)) {
    content.officesPage = migrateOffices(
      isObj(content.officesPage) ? content.officesPage : undefined,
      importLegacy,
    );
    if (importLegacy) applied.push(OFFICES_DIRECTORY_MIGRATION);
  }

  const changed = Object.keys(content).filter(
    (k) => JSON.stringify(content[k]) !== JSON.stringify(input[k]),
  );
  return { content, changed, removed, applied };
}
