const t = (ru: string, uz = '', en = '') => ({ ru, uz, en });

type I18n = { ru: string; uz: string; en: string };

const TASHKENT = t('Ташкент', 'Toshkent', 'Tashkent');

// ------------------------------------------------------------------ offices

export type OfficeType = 'office' | 'atm';

/** One office / ATM of the central «Офисы и банкоматы» list (CMS `officesPage.locations`). */
export type OfficeLocation = {
  id: string;
  type: OfficeType;
  name: unknown;
  address: unknown;
  city: unknown;
  hours: unknown;
  /** Without coordinates the location is listed in the directory but not put on the map. */
  lat?: number;
  lng?: number;
  phone?: string;
  helpline?: string;
  inn?: string;
};

const WEEKDAYS = t(
  'пн–пт: 09:00–17:00; сб, вс: выходной',
  'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
  'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
);

/** Used only when the CMS has no offices list at all (fresh database). */
export const DEFAULT_OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'o1',
    type: 'office',
    name: t('ОБУ Чупон ота', 'Chupon ota OBBsi', 'Chupon ota branch'),
    address: t(
      'город Ташкент, Чиланзарский район, МСГ Катортол, улица Чопон Ота, 9-й массив, дом 26',
      'Toshkent shahri, Chilonzor tumani, Qatortol MFY, Chupon ota ko‘chasi, 9-mavze, 26-uy',
      'Tashkent, Chilanzar district, Katortol, Chupon Ota street, 9th block, 26',
    ),
    city: TASHKENT,
    hours: WEEKDAYS,
    lat: 41.2755,
    lng: 69.2038,
  },
  {
    id: 'o2',
    type: 'office',
    name: t(
      'Алмазарский универсальный ОБУ',
      'Olmazor universal OBBsi',
      'Almazar universal branch',
    ),
    address: t(
      'город Ташкент, Алмазарский район, улица Олтинсой, дом 27а',
      'Toshkent shahri, Olmazor tumani, Oltinsoy ko‘chasi, 27a-uy',
      'Tashkent, Almazar district, Oltinsoy street, 27a',
    ),
    city: TASHKENT,
    hours: t(
      'пн–пт: 09:00–17:00; сб: 09:00–13:00; вс: выходной',
      'du–ju: 09:00–17:00; shanba: 09:00–13:00; yakshanba: dam olish',
      'Mon–Fri: 09:00–17:00; Sat: 09:00–13:00; Sun: closed',
    ),
    lat: 41.362,
    lng: 69.218,
  },
  {
    id: 'o3',
    type: 'office',
    name: t('ОБУ Камолот', 'Kamolot OBBsi', 'Kamolot branch'),
    address: t(
      'город Ташкент, Юнусабадский район, МСГ Минор, 6-й центр, дом 88',
      'Toshkent shahri, Yunusobod tumani, Minor MFY, 6-markaz, 88-uy',
      'Tashkent, Yunusabad district, Minor, 6th center, 88',
    ),
    city: TASHKENT,
    hours: WEEKDAYS,
    lat: 41.3455,
    lng: 69.2855,
  },
  {
    id: 'o4',
    type: 'office',
    name: t(
      'Универсальный ОБУ Чиланзар',
      'Chilonzor universal OBBsi',
      'Chilanzar universal branch',
    ),
    address: t(
      'город Ташкент, Чиланзарский район, массив Чиланзар 20А, дом 4а',
      'Toshkent shahri, Chilonzor tumani, Chilonzor 20A mavzesi, 4a-uy',
      'Tashkent, Chilanzar district, Chilanzar 20A, 4a',
    ),
    city: TASHKENT,
    hours: WEEKDAYS,
    lat: 41.285,
    lng: 69.215,
  },
  {
    id: 'a1',
    type: 'atm',
    name: t('Банкомат Чиланзар', 'Chilonzor bankomati', 'Chilanzar ATM'),
    address: t(
      'город Ташкент, Чиланзарский район, проспект Bunyodkor, 1',
      'Toshkent shahri, Chilonzor tumani, Bunyodkor shoh ko‘chasi, 1',
      'Tashkent, Chilanzar district, Bunyodkor avenue, 1',
    ),
    city: TASHKENT,
    hours: t('Круглосуточно', '24 soat', '24/7'),
    lat: 41.291,
    lng: 69.212,
  },
  {
    id: 'a2',
    type: 'atm',
    name: t('Банкомат Юнусабад', 'Yunusobod bankomati', 'Yunusabad ATM'),
    address: t(
      'город Ташкент, Юнусабадский район, улица Амир Темур, 88',
      'Toshkent shahri, Yunusobod tumani, Amir Temur ko‘chasi, 88',
      'Tashkent, Yunusabad district, Amir Temur street, 88',
    ),
    city: TASHKENT,
    hours: t('Круглосуточно', '24 soat', '24/7'),
    lat: 41.327,
    lng: 69.281,
  },
];

const finite = (value: unknown): number | undefined => {
  if (value === null || value === undefined || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
};

const text = (value: unknown): string | undefined =>
  typeof value === 'string' && value.trim() ? value.trim() : undefined;

function normalizeLocation(raw: unknown): OfficeLocation | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  if (typeof o.id !== 'string' || !o.id) return null;
  const lat = finite(o.lat);
  const lng = finite(o.lng);
  const hasCoords = lat !== undefined && lng !== undefined;
  return {
    id: o.id,
    type: o.type === 'atm' ? 'atm' : 'office',
    name: o.name,
    address: o.address,
    city: o.city ?? TASHKENT,
    hours: o.hours,
    ...(hasCoords ? { lat, lng } : {}),
    ...(text(o.phone) ? { phone: text(o.phone) } : {}),
    ...(text(o.helpline) ? { helpline: text(o.helpline) } : {}),
    ...(text(o.inn) ? { inn: text(o.inn) } : {}),
  };
}

export function resolveOfficeLocations(
  content: Record<string, unknown>,
): OfficeLocation[] {
  const page = content.officesPage as { locations?: unknown } | undefined;
  const list = Array.isArray(page?.locations) ? page.locations : null;
  if (!list) return DEFAULT_OFFICE_LOCATIONS;
  return list
    .map(normalizeLocation)
    .filter((l): l is OfficeLocation => Boolean(l));
}

const onMap = (l: OfficeLocation) => l.lat !== undefined && l.lng !== undefined;

/** /filialy, /kontakty: every location (map + directory). */
export function buildOfficesPage(content: Record<string, unknown>) {
  const locations = resolveOfficeLocations(content);
  return {
    locations,
    offices: locations.filter((l) => l.type === 'office' && onMap(l)),
    atms: locations.filter((l) => l.type === 'atm' && onMap(l)),
  };
}

/** The «Офисы и банкоматы» map of the product pages — from the same central list. */
export function officesForProductPage(content: Record<string, unknown>) {
  const { offices, atms } = buildOfficesPage(content);
  return { offices, atms };
}

/** Number of offices (shown in the trust facts of the home page). */
export function countOffices(content: Record<string, unknown>): number {
  return resolveOfficeLocations(content).filter((l) => l.type === 'office')
    .length;
}

// ----------------------------------------------------------------- deposits

type DepositProduct = {
  id: string;
  category: string;
  title: I18n;
  description: I18n;
  rate: I18n;
  amount: I18n;
  term: I18n;
  image: string;
  details?: Record<string, unknown>;
};

function firstText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>;
    for (const k of ['ru', 'uz', 'en']) {
      if (typeof o[k] === 'string' && o[k]) return o[k] as string;
    }
  }
  return '';
}

function parseRate(product: DepositProduct): number {
  const match = firstText(product.rate)
    .replace(',', '.')
    .match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 18;
}

function parseMonths(product: DepositProduct): number {
  const match = firstText(product.term).match(/(\d+)/);
  return match ? Number(match[1]) : 12;
}

function buildDefaultCalculatorTerms(product: DepositProduct) {
  const rate = parseRate(product);
  const months = parseMonths(product);
  const isFx = product.category === 'fx';
  return (
    isFx
      ? [
          { id: '6', months: 6, rate: Math.max(rate - 1.5, 1) },
          { id: '12', months: 12, rate: Math.max(rate - 0.5, 1) },
          { id: '13', months: 13, rate: Math.max(rate - 0.3, 1) },
          { id: '18', months: 18, rate },
        ]
      : [
          { id: '3', months: 3, rate: Math.max(rate - 5, 14) },
          { id: '6', months: 6, rate: Math.max(rate - 5, 16) },
          { id: '13', months: 13, rate: Math.max(rate - 6, 17) },
          { id: '24', months: 24, rate },
        ]
  ).map((term) => (term.months === months ? { ...term, rate } : term));
}

const DEFAULT_DEPOSIT_INFO = {
  infoTitle: t('Полезная информация', 'Foydali ma’lumot', 'Useful information'),
  infoImage: '',
  infoTabs: [
    { id: 'terms', label: t('Условия', 'Shartlar', 'Terms') },
    { id: 'rates', label: t('Ставки', 'Stavkalar', 'Rates') },
    { id: 'docs', label: t('Документы', 'Hujjatlar', 'Documents') },
  ],
  infoTabContent: [
    {
      id: 'terms',
      title: t(
        'Условия получения вклада',
        'Omonat olish shartlari',
        'Deposit eligibility terms',
      ),
      items: [
        t(
          'Гражданство Республики Узбекистан',
          'O‘zbekiston Respublikasi fuqaroligi',
          'Citizenship of Uzbekistan',
        ),
        t('Возраст от 18 лет', 'Yoshi 18 dan yuqori', 'Age from 18 years'),
        t(
          'Открытие вклада онлайн или в отделении банка',
          'Omonatni onlayn yoki bank bo‘limida ochish',
          'Open a deposit online or at a branch',
        ),
      ],
    },
    {
      id: 'rates',
      title: t('Процентные ставки', 'Foiz stavkalari', 'Interest rates'),
      items: [
        t(
          'Ставка зависит от срока и программы вклада',
          'Stavka muddat va omonat dasturiga bog‘liq',
          'Rate depends on term and deposit program',
        ),
      ],
    },
    {
      id: 'docs',
      title: t(
        'Необходимые документы',
        'Kerakli hujjatlar',
        'Required documents',
      ),
      items: [
        t(
          'Паспорт или ID-карта',
          'Pasport yoki ID-karta',
          'Passport or ID card',
        ),
      ],
    },
  ],
};

/** Editable detail fields of a deposit page; everything else is derived. */
export const DEPOSIT_DETAIL_KEYS = [
  'heroTitle',
  'heroSubtitle',
  'heroBullets',
  'heroPrimaryCta',
  'heroPrimaryHref',
  'heroSecondaryCta',
  'heroSecondaryHref',
  'heroImage',
  'highlightsTitle',
  'highlights',
  'benefitsTitle',
  'benefits',
  'stepsTitle',
  'stepsSubtitle',
  'stepsCta',
  'stepsCtaHref',
  'steps',
  'calculatorTitle',
  'calculatorRate',
  'calculatorRateCaption',
  'calculatorTerms',
  'calculatorMin',
  'calculatorMax',
  'calculatorDefault',
  'calculatorCurrency',
  'infoTitle',
  'infoImage',
  'infoTabs',
  'infoTabContent',
  'documentsTitle',
  'documents',
  'faqTitle',
  'faq',
] as const;

const isBlankText = (value: unknown) =>
  typeof value === 'string'
    ? !value.trim()
    : Boolean(value) &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      ['ru', 'uz', 'en'].every((k) => {
        const v = (value as Record<string, unknown>)[k];
        return typeof v !== 'string' || !v.trim();
      });

function pickDepositDetail(source: unknown): Record<string, unknown> {
  if (!source || typeof source !== 'object') return {};
  const out: Record<string, unknown> = {};
  for (const key of DEPOSIT_DETAIL_KEYS) {
    const value = (source as Record<string, unknown>)[key];
    if (value === undefined || value === null) continue;
    if (Array.isArray(value) && value.length === 0) continue;
    if (isBlankText(value)) continue;
    if (typeof value === 'number' && !Number.isFinite(value)) continue;
    out[key] = value;
  }
  return out;
}

function defaultDepositDetail(product: DepositProduct) {
  const rate = parseRate(product);
  const months = parseMonths(product);
  const isFx = product.category === 'fx';
  const pct = String(rate).replace('.', ',');
  return {
    heroTitle: product.title,
    heroSubtitle: product.description,
    heroBullets: [
      t(
        'Повышенная ставка для клиентов, получающих зарплату или пенсию в Трастбанке',
        'Trastbankda maosh yoki pensiya oluvchilar uchun oshirilgan stavka',
        'Higher rate for Trastbank salary and pension clients',
      ),
    ],
    heroPrimaryCta: t('Открыть вклад', 'Omonat ochish', 'Open a deposit'),
    heroPrimaryHref: '#calculator',
    heroSecondaryCta: t('Подробнее', 'Batafsil', 'Details'),
    heroSecondaryHref: '#info',
    heroImage: product.image,
    highlights: [
      {
        id: 'rate',
        icon: 'rate',
        value: product.rate,
        label: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
      },
      {
        id: 'amount',
        icon: 'amount',
        value: product.amount,
        label: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
      },
      {
        id: 'term',
        icon: 'term',
        value: product.term,
        label: t('Срок', 'Muddat', 'Term'),
      },
    ],
    benefits: [
      {
        id: 'term',
        title: t(
          `Со сроком на ${months} месяцев`,
          `${months} oylik muddat bilan`,
          `With a term of ${months} months`,
        ),
        description: t(
          `И доходностью до ${pct}% годовых`,
          `Va yillik ${pct}% gacha daromad`,
          `And a yield of up to ${rate}% per year`,
        ),
      },
      {
        id: 'protected',
        title: t('Деньги под защитой', 'Pul himoyalangan', 'Money protected'),
        description: t(
          'Вклады гарантированы государством',
          'Omonatlar davlat tomonidan kafolatlangan',
          'Deposits are guaranteed by the state',
        ),
      },
    ],
    stepsTitle: t(
      'Открыть вклад легко',
      'Omonat ochish oson',
      'Opening a deposit is easy',
    ),
    steps: [
      {
        id: 's1',
        number: '1',
        title: t(
          'Подайте заявку на вклад',
          'Omonat uchun ariza yuboring',
          'Submit a deposit application',
        ),
        description: t(
          'Онлайн или в любом отделении банка',
          'Onlayn yoki istalgan bank bo‘limida',
          'Online or at any bank branch',
        ),
        linkText: t('Выбрать отделение', 'Bo‘limni tanlash', 'Choose a branch'),
        href: '/filialy',
      },
      {
        id: 's2',
        number: '2',
        title: t('Откройте вклад', 'Omonatni oching', 'Open the deposit'),
        description: t(
          'Следите за доходом в приложении банка',
          'Daromadni bank ilovasida kuzating',
          'Track your income in the bank app',
        ),
        linkText: t('', '', ''),
        href: '',
      },
    ],
    calculatorTitle: t(
      'Если вы откроете вклад',
      'Agar omonat ochsangiz',
      'If you open a deposit',
    ),
    calculatorRate: rate,
    calculatorRateCaption: t(
      'годовых, если оставлять проценты',
      'foizlarni qoldirsangiz, yillik',
      'per year if interest is left on the deposit',
    ),
    calculatorTerms: buildDefaultCalculatorTerms(product),
    calculatorMin: isFx ? 500 : 500_000,
    calculatorMax: isFx ? 1_000_000 : 5_000_000_000,
    calculatorDefault: isFx ? 10_000 : 100_000_000,
    calculatorCurrency: isFx ? 'USD' : 'UZS',
    ...DEFAULT_DEPOSIT_INFO,
    documentsTitle: t(
      'Документы и образцы',
      'Hujjatlar va namunalar',
      'Documents and samples',
    ),
    documents: [] as unknown[],
    faqTitle: t(
      'Частые вопросы',
      'Tez-tez so‘raladigan savollar',
      'Frequently asked questions',
    ),
    faq: [] as unknown[],
  };
}

function resolveDeposits(content: Record<string, unknown>) {
  const deposits = content.deposits as
    | { title?: I18n; groups?: unknown[]; products?: DepositProduct[] }
    | undefined;
  return deposits?.products?.length ? deposits : null;
}

const depositCard = (p: DepositProduct) => {
  const { details: _details, ...rest } = p;
  return { ...rest, href: `/vklady/${p.id}` };
};

export function buildDepositsPage(content: Record<string, unknown>) {
  const deposits = resolveDeposits(content);
  if (!deposits) return null;
  return {
    title: deposits.title,
    groups: deposits.groups ?? [],
    products: (deposits.products ?? []).map(depositCard),
  };
}

/**
 * One deposit page: generated defaults ← the product's own `details`, plus the
 * derived parts — breadcrumbs, the other deposits as suggestions, the offers of
 * the home page and the offices of the central «Офисы» list.
 */
export function buildDepositDetail(
  content: Record<string, unknown>,
  id: string,
) {
  const deposits = resolveDeposits(content);
  const products = deposits?.products ?? [];
  const product = products.find((p) => p.id === id);
  if (!product) return null;

  const details = pickDepositDetail(product.details);
  return {
    ...defaultDepositDetail(product),
    ...details,
    // the catalog picture wins over a stale details.heroImage
    heroImage: product.image || details.heroImage || '',
    product: depositCard(product),
    breadcrumbs: [
      {
        label: t(
          'Вклады и счета',
          'Omonatlar va hisoblar',
          'Deposits and accounts',
        ),
        href: '/vklady',
      },
      { label: product.title },
    ],
    suggested: products
      .filter((p) => p.id !== id)
      .map((p) => ({
        id: p.id,
        title: p.title,
        rate: p.rate,
        amount: p.amount,
        term: p.term,
        href: `/vklady/${p.id}`,
        image: p.image,
      })),
    offers: content.offers ?? { title: t(''), slides: [] },
    ...officesForProductPage(content),
  };
}

// --------------------------------------------------------------------- home

/**
 * Home payload: the whole published content without the heavy catalogs (they
 * have their own endpoints), plus the number of offices for the trust facts.
 */
/** Sections served as whole pages by GET /content/published/pages/:key. */
export const PAGE_SECTIONS = [
  'business',
  'about',
  'investors',
  'appeals',
] as const;
export type PageSectionKey = (typeof PAGE_SECTIONS)[number];

export function isPageSection(key: string): key is PageSectionKey {
  return (PAGE_SECTIONS as readonly string[]).includes(key);
}

export function buildPageSection(
  content: Record<string, unknown>,
  key: PageSectionKey,
) {
  const value = content[key];
  return value && typeof value === 'object' ? value : null;
}

export function buildHomePageContent(content: Record<string, unknown>) {
  const {
    deposits: _deposits,
    cards: _cards,
    credits: _credits,
    officesPage: _officesPage,
    business: _business,
    about: _about,
    investors: _investors,
    appeals: _appeals,
    siteImages: _siteImages,
    ...home
  } = content;
  return { ...home, officeCount: countOffices(content) };
}
