/**
 * «Изображения сайта»: pictures of the landing that are not part of another
 * CMS section (page heroes, illustrations, the link preview). The landing has
 * no bundled copies — every slot is served from the media store
 * (`/api/media/:id`), so an empty slot simply shows no picture.
 *
 * The slot list lives here; the stored section keeps `{ id, group, label, image }`
 * per slot, so the dashboard renders it without its own copy of the list.
 */

type L = { ru: string; uz: string; en: string };

export type SiteImageSlot = {
  id: string;
  group: string;
  label: L;
  image: string;
};

const l = (ru: string, uz: string, en: string): L => ({ ru, uz, en });

export const SITE_IMAGE_GROUPS: { id: string; label: L }[] = [
  { id: 'site', label: l('Весь сайт', 'Butun sayt', 'Whole site') },
  { id: 'about', label: l('О банке', 'Bank haqida', 'About the bank') },
  {
    id: 'investors',
    label: l(
      'Акционерам и инвесторам',
      'Aksiyadorlar va investorlarga',
      'Shareholders and investors',
    ),
  },
  {
    id: 'businessCredits',
    label: l('Кредиты для бизнеса', 'Biznes uchun kreditlar', 'Business loans'),
  },
  { id: 'products', label: l('Продукты', 'Mahsulotlar', 'Products') },
];

const SLOTS: Omit<SiteImageSlot, 'image'>[] = [
  {
    id: 'site.ogImage',
    group: 'site',
    label: l(
      'Превью ссылки в соцсетях (1200×630)',
      'Ijtimoiy tarmoqlarda havola rasmi (1200×630)',
      'Link preview in social networks (1200×630)',
    ),
  },

  // «О банке»
  {
    id: 'about.overviewMission',
    group: 'about',
    label: l(
      'Обзор: блок «Наша миссия»',
      'Sharh: «Missiyamiz» bloki',
      'Overview: «Our mission» block',
    ),
  },
  {
    id: 'about.mgmt.board',
    group: 'about',
    label: l(
      'Управление: Правление',
      'Boshqaruv: Boshqaruv',
      'Management: Board',
    ),
  },
  {
    id: 'about.mgmt.committees',
    group: 'about',
    label: l(
      'Управление: Комитеты и комиссии',
      'Boshqaruv: Qo‘mitalar',
      'Management: Committees',
    ),
  },
  {
    id: 'about.mgmt.structure',
    group: 'about',
    label: l(
      'Управление: Структурные подразделения',
      'Boshqaruv: Tarkibiy bo‘linmalar',
      'Management: Structure',
    ),
  },
  {
    id: 'about.mgmt.audit',
    group: 'about',
    label: l(
      'Управление: Внутренний аудит',
      'Boshqaruv: Ichki audit',
      'Management: Internal audit',
    ),
  },
  {
    id: 'about.mgmt.auditor',
    group: 'about',
    label: l(
      'Управление: Ревизор банка',
      'Boshqaruv: Bank taftishchisi',
      'Management: Auditor',
    ),
  },
  {
    id: 'about.mgmt.subsidiaries',
    group: 'about',
    label: l(
      'Управление: Дочерние предприятия',
      'Boshqaruv: Sho‘ba korxonalar',
      'Management: Subsidiaries',
    ),
  },
  {
    id: 'about.eco.1',
    group: 'about',
    label: l(
      'Экосистема: Trastpay Mobile App',
      'Ekotizim: Trastpay Mobile App',
      'Ecosystem: Trastpay Mobile App',
    ),
  },
  {
    id: 'about.eco.2',
    group: 'about',
    label: l(
      'Экосистема: Trastbank Business',
      'Ekotizim: Trastbank Business',
      'Ecosystem: Trastbank Business',
    ),
  },
  {
    id: 'about.eco.3',
    group: 'about',
    label: l(
      'Экосистема: Foodcity Market',
      'Ekotizim: Foodcity Market',
      'Ecosystem: Foodcity Market',
    ),
  },
  {
    id: 'about.eco.4',
    group: 'about',
    label: l('Экосистема: UzEX', 'Ekotizim: UzEX', 'Ecosystem: UzEX'),
  },
  {
    id: 'about.hero.ustav',
    group: 'about',
    label: l(
      'Шапка страницы «Устав»',
      '«Ustav» sahifasi sarlavhasi',
      '«Charter» page header',
    ),
  },
  {
    id: 'about.hero.pravoustanavlivayushchie-dokumenty',
    group: 'about',
    label: l(
      'Шапка «Правоустанавливающие документы»',
      '«Huquqiy hujjatlar» sarlavhasi',
      '«Legal documents» header',
    ),
  },
  {
    id: 'about.hero.vakansii',
    group: 'about',
    label: l(
      'Шапка страницы «Вакансии»',
      '«Vakansiyalar» sahifasi sarlavhasi',
      '«Vacancies» page header',
    ),
  },
  {
    id: 'about.hero.rekvizity',
    group: 'about',
    label: l(
      'Шапка страницы «Реквизиты»',
      '«Rekvizitlar» sahifasi sarlavhasi',
      '«Requisites» page header',
    ),
  },
  {
    id: 'about.hero.filialy',
    group: 'about',
    label: l(
      'Шапка страницы «Филиалы»',
      '«Filiallar» sahifasi sarlavhasi',
      '«Branches» page header',
    ),
  },
  {
    id: 'about.vacanciesMail',
    group: 'about',
    label: l(
      'Вакансии: иконка письма',
      'Vakansiyalar: xat belgisi',
      'Vacancies: mail icon',
    ),
  },

  // «Акционерам и инвесторам» — one hero picture per page (slug)
  ...(
    [
      [
        'finansovaya-otchetnost',
        'Финансовая отчётность',
        'Moliyaviy hisobotlar',
        'Financial statements',
      ],
      [
        'otchety-emitenta',
        'Отчёты эмитента',
        'Emitent hisobotlari',
        'Issuer reports',
      ],
      [
        'struktura-kapitala',
        'Структура капитала',
        'Kapital tuzilmasi',
        'Capital structure',
      ],
      [
        'emissii-cennyh-bumag',
        'Эмиссии ценных бумаг',
        'Qimmatli qog‘ozlar emissiyasi',
        'Securities issues',
      ],
      ['dividendy', 'Дивиденды', 'Dividendlar', 'Dividends'],
      [
        'vykup-akcij',
        'Выкуп акций',
        'Aksiyalarni qaytarib sotib olish',
        'Share buyback',
      ],
      [
        'nabljudatelnyj-sovet',
        'Наблюдательный совет',
        'Kuzatuv kengashi',
        'Supervisory board',
      ],
      [
        'affilirovannye-lica',
        'Аффилированные лица',
        'Affillangan shaxslar',
        'Affiliates',
      ],
      [
        'korporativnye-dokumenty',
        'Корпоративные документы',
        'Korporativ hujjatlar',
        'Corporate documents',
      ],
      [
        'comply-or-explain',
        'Comply or explain',
        'Comply or explain',
        'Comply or explain',
      ],
      [
        'obshchie-sobraniya',
        'Общие собрания',
        'Umumiy yig‘ilishlar',
        'General meetings',
      ],
      [
        'sushchestvennye-fakty',
        'Существенные факты',
        'Muhim faktlar',
        'Material facts',
      ],
      [
        'analiticheskie-obzory',
        'Аналитические обзоры',
        'Tahliliy sharhlar',
        'Analytical reviews',
      ],
      ['goryachaya-liniya', 'Горячая линия', 'Ishonch telefoni', 'Hotline'],
    ] as const
  ).map(([slug, ru, uz, en]) => ({
    id: `investors.${slug}`,
    group: 'investors',
    label: l(`Шапка: ${ru}`, `Sarlavha: ${uz}`, `Header: ${en}`),
  })),

  // Business loan pages (/biznes/kredity/…)
  {
    id: 'businessCredits.hero.auto',
    group: 'businessCredits',
    label: l('Шапка: Автокредит', 'Sarlavha: Avtokredit', 'Header: Car loan'),
  },
  {
    id: 'businessCredits.hero.factoring',
    group: 'businessCredits',
    label: l('Шапка: Факторинг', 'Sarlavha: Faktoring', 'Header: Factoring'),
  },
  {
    id: 'businessCredits.hero.investment',
    group: 'businessCredits',
    label: l(
      'Шапка: Инвестиционный кредит',
      'Sarlavha: Investitsion kredit',
      'Header: Investment loan',
    ),
  },
  {
    id: 'businessCredits.hero.refinance',
    group: 'businessCredits',
    label: l(
      'Шапка: Рефинансирование',
      'Sarlavha: Qayta moliyalash',
      'Header: Refinancing',
    ),
  },
  {
    id: 'businessCredits.hero.tourism',
    group: 'businessCredits',
    label: l('Шапка: Туризм', 'Sarlavha: Turizm', 'Header: Tourism'),
  },
  {
    id: 'businessCredits.hero.underwriter',
    group: 'businessCredits',
    label: l(
      'Шапка: Андеррайтинг',
      'Sarlavha: Anderrayting',
      'Header: Underwriting',
    ),
  },
  {
    id: 'businessCredits.howto',
    group: 'businessCredits',
    label: l(
      'Блок «Как получить»',
      '«Qanday olish mumkin» bloki',
      '«How to get» block',
    ),
  },
  {
    id: 'businessCredits.calculator',
    group: 'businessCredits',
    label: l('Фон калькулятора', 'Kalkulyator foni', 'Calculator background'),
  },

  // products
  {
    id: 'deposits.detailHero',
    group: 'products',
    label: l(
      'Вклад: картинка шапки, если у вклада нет своей',
      'Omonat: o‘z rasmi bo‘lmasa sarlavha rasmi',
      'Deposit: header picture when the deposit has none',
    ),
  },
  {
    id: 'cards.virtualOnline',
    group: 'products',
    label: l(
      'Карты: блок «Виртуальная карта онлайн»',
      'Kartalar: «Onlayn virtual karta» bloki',
      'Cards: «Virtual card online» block',
    ),
  },
];

export const SITE_IMAGE_SLOT_IDS = SLOTS.map((s) => s.id);

export const DEFAULT_SITE_IMAGES = {
  groups: SITE_IMAGE_GROUPS,
  items: SLOTS.map((s) => ({ ...s, image: '' })) as SiteImageSlot[],
};

const isObj = (v: unknown): v is Record<string, unknown> =>
  Boolean(v) && typeof v === 'object' && !Array.isArray(v);

/**
 * The stored section brought to the current slot list: labels and groups come
 * from here, the pictures from the stored value; unknown slots are dropped.
 * Returns null when nothing changes.
 */
export function syncSiteImages(
  stored: unknown,
): typeof DEFAULT_SITE_IMAGES | null {
  const items =
    isObj(stored) && Array.isArray(stored.items) ? stored.items : [];
  const images = new Map<string, string>();
  for (const it of items) {
    if (
      isObj(it) &&
      typeof it.id === 'string' &&
      typeof it.image === 'string'
    ) {
      images.set(it.id, it.image);
    }
  }
  const next = {
    groups: SITE_IMAGE_GROUPS,
    items: SLOTS.map((s) => ({ ...s, image: images.get(s.id) ?? '' })),
  };
  return JSON.stringify(next) === JSON.stringify(stored) ? null : next;
}

/** Public payload: slot id → picture (empty slots are left out). */
export function buildSiteImages(content: Record<string, unknown>) {
  const section = content.siteImages;
  const out: Record<string, string> = {};
  const items =
    isObj(section) && Array.isArray(section.items) ? section.items : [];
  for (const it of items) {
    if (
      isObj(it) &&
      typeof it.id === 'string' &&
      typeof it.image === 'string' &&
      it.image.trim()
    ) {
      out[it.id] = it.image.trim();
    }
  }
  return out;
}
