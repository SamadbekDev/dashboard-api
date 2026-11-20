const t = (ru: string, uz = '', en = '') => ({ ru, uz, en });

export const DEFAULT_DEPOSITS_HEADER = {
  logo: '/logo.svg',
  logoText: 'TRASTBANK',
  navItems: [
    { id: 'nav-1', label: 'Физическим лицам', href: '/' },
    { id: 'nav-2', label: 'Корпоративным клиентам', href: '#' },
    { id: 'nav-3', label: 'Акционерам и инвесторам', href: '#' },
    { id: 'nav-4', label: 'Еще', href: '#' },
  ],
  becomeClientText: 'Стать клиентом',
  becomeClientHref: '#',
  loginButtonText: 'Войти',
  loginHref: '#',
};

export const DEFAULT_CARDS_HEADER = DEFAULT_DEPOSITS_HEADER;

/** Single CMS logo source for every page header. */
export function resolveSiteHeader(content: Record<string, unknown>) {
  const raw =
    content.header && typeof content.header === 'object'
      ? (content.header as Record<string, unknown>)
      : {};
  const logo =
    typeof raw.logo === 'string' && raw.logo.trim()
      ? raw.logo.trim()
      : DEFAULT_DEPOSITS_HEADER.logo;
  const logoText =
    typeof raw.logoText === 'string' && raw.logoText.trim()
      ? raw.logoText.trim()
      : DEFAULT_DEPOSITS_HEADER.logoText;

  return {
    ...DEFAULT_DEPOSITS_HEADER,
    ...raw,
    logo,
    logoText,
  };
}

function withSiteLogo(
  content: Record<string, unknown>,
  header: unknown,
): Record<string, unknown> {
  const site = resolveSiteHeader(content);
  const base =
    header && typeof header === 'object'
      ? (header as Record<string, unknown>)
      : {};
  return {
    ...site,
    ...base,
    logo: site.logo,
    logoText: site.logoText,
  };
}

const TASHKENT = t('Ташкент', 'Toshkent', 'Tashkent');

export const DEFAULT_OFFICES_MAP = {
  officesTitle: t(
    'Офисы банка и банкоматы',
    'Bank ofislari va bankomatlar',
    'Bank offices and ATMs',
  ),
  city: t('Город Ташкент', 'Toshkent shahri', 'Tashkent city'),
  defaultCity: t('Город Ташкент', 'Toshkent shahri', 'Tashkent city'),
  offices: [
    {
      id: 'o1',
      name: t('ОБУ Чупон ота', 'Chupon ota OBBsi', 'Chupon ota branch'),
      address: t(
        'город Ташкент, Чиланзарский район, МСГ Катортол, улица Чопон Ота, 9-й массив, дом 26',
        'Toshkent shahri, Chilonzor tumani, Qatortol MFY, Chupon ota ko‘chasi, 9-mavze, 26-uy',
        'Tashkent, Chilanzar district, Katortol, Chupon Ota street, 9th block, 26',
      ),
      city: TASHKENT,
      hours: t(
        'пн–пт: 09:00–17:00; сб, вс: выходной',
        'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
        'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
      ),
      lat: 41.2755,
      lng: 69.2038,
    },
    {
      id: 'o2',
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
      name: t('ОБУ Камолот', 'Kamolot OBBsi', 'Kamolot branch'),
      address: t(
        'город Ташкент, Юнусабадский район, МСГ Минор, 6-й центр, дом 88',
        'Toshkent shahri, Yunusobod tumani, Minor MFY, 6-markaz, 88-uy',
        'Tashkent, Yunusabad district, Minor, 6th center, 88',
      ),
      city: TASHKENT,
      hours: t(
        'пн–пт: 09:00–17:00; сб, вс: выходной',
        'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
        'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
      ),
      lat: 41.3455,
      lng: 69.2855,
    },
    {
      id: 'o4',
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
      hours: t(
        'пн–пт: 09:00–17:00; сб, вс: выходной',
        'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
        'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
      ),
      lat: 41.285,
      lng: 69.215,
    },
  ],
  atms: [
    {
      id: 'a1',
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
  ],
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=69.15%2C41.25%2C69.40%2C41.38&layer=mapnik',
};

type I18n = { ru: string; uz: string; en: string };

type DepositProduct = {
  id: string;
  category: string;
  title: I18n;
  description: I18n;
  rate: I18n;
  rateLabel: I18n;
  amount: I18n;
  amountLabel: I18n;
  term: I18n;
  termLabel: I18n;
  primaryCta: I18n;
  primaryHref?: string;
  secondaryCta: I18n;
  secondaryHref?: string;
  image: string;
  details?: Record<string, unknown>;
};

function parseRate(product: DepositProduct): number {
  const raw =
    typeof product.rate === 'string'
      ? product.rate
      : product.rate?.ru || product.rate?.uz || product.rate?.en || '';
  const match = String(raw)
    .replace(',', '.')
    .match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 18;
}

function parseMonths(product: DepositProduct): number {
  const raw =
    typeof product.term === 'string'
      ? product.term
      : product.term?.ru || product.term?.uz || product.term?.en || '';
  const match = String(raw).match(/(\d+)/);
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

const DEFAULT_DEPOSIT_CALC_CHANNELS = [
  {
    id: 'online',
    label: t('Онлайн вклад', 'Onlayn omonat', 'Online deposit'),
  },
  {
    id: 'office',
    label: t('В отделении офиса', 'Ofisda', 'At a branch'),
  },
];

const DEFAULT_DEPOSIT_INFO = {
  infoTitle: t('Полезная информация', 'Foydali ma’lumot', 'Useful information'),
  infoImage: '',
  infoTabs: [
    { id: 'terms', label: t('Условия', 'Shartlar', 'Terms') },
    { id: 'rates', label: t('Ставки', 'Stavkalar', 'Rates') },
    { id: 'docs', label: t('Документы', 'Hujjatlar', 'Documents') },
    {
      id: 'max',
      label: t(
        'Услуга «Максимум выгоды»',
        '«Maksimum foyda» xizmati',
        'Maximum benefit service',
      ),
    },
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
          'Документ, удостоверяющий личность',
          'Shaxsni tasdiqlovchi hujjat',
          'Identity document',
        ),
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
    {
      id: 'max',
      title: t(
        'Услуга «Максимум выгоды»',
        '«Maksimum foyda» xizmati',
        'Maximum benefit service',
      ),
      items: [
        t(
          'Дополнительная надбавка к ставке при выполнении условий акции',
          'Aksiya shartlari bajarilganda stavkaga qo‘shimcha ustama',
          'Extra rate boost when promo conditions are met',
        ),
      ],
    },
  ],
};

const DEFAULT_DEPOSIT_DOCUMENTS = {
  title: t(
    'Документы и образцы',
    'Hujjatlar va namunalar',
    'Documents and samples',
  ),
  items: [
    {
      id: 'd1',
      title: t(
        'Образец договора вклада',
        'Omonat shartnomasi namunasi',
        'Sample deposit agreement',
      ),
      date: t('PDF · скачать', 'PDF · yuklab olish', 'PDF · download'),
      href: '#',
    },
    {
      id: 'd2',
      title: t(
        'Информационный лист об основных условиях вклада',
        'Omonatning asosiy shartlari haqida axborot varaqasi',
        'Key deposit terms information sheet',
      ),
      date: t('PDF · скачать', 'PDF · yuklab olish', 'PDF · download'),
      href: '#',
    },
    {
      id: 'd3',
      title: t(
        'Чек-лист до оформления договора вклада',
        'Omonat shartnomasini rasmiylashtirishdan oldingi chek-list',
        'Checklist before signing a deposit agreement',
      ),
      date: t('PDF · скачать', 'PDF · yuklab olish', 'PDF · download'),
      href: '#',
    },
  ],
};

export function buildDepositsPage(content: Record<string, unknown>) {
  const resolveProductImage = (p: DepositProduct) => {
    const detailsImage =
      p.details &&
      typeof p.details === 'object' &&
      typeof (p.details as { heroImage?: unknown }).heroImage === 'string'
        ? (p.details as { heroImage: string }).heroImage.trim()
        : '';
    const productImage = typeof p.image === 'string' ? p.image.trim() : '';
    // Catalog edit (`product.image`) must win over a stale details.heroImage
    return {
      ...p,
      image: productImage || detailsImage,
      primaryHref: p.primaryHref || `/vklady/${p.id}`,
    };
  };

  if (content.depositsPage && typeof content.depositsPage === 'object') {
    const page = content.depositsPage as {
      products?: DepositProduct[];
      header?: unknown;
      [key: string]: unknown;
    };
    return {
      ...page,
      header: withSiteLogo(content, page.header),
      products: Array.isArray(page.products)
        ? page.products.map(resolveProductImage)
        : [],
    };
  }

  const deposits = content.deposits as
    | {
        title: I18n;
        tabs: unknown[];
        groups: unknown[];
        products: DepositProduct[];
      }
    | undefined;

  if (!deposits?.products?.length) {
    return null;
  }

  return {
    header: withSiteLogo(content, DEFAULT_DEPOSITS_HEADER),
    title: deposits.title,
    tabs: deposits.tabs,
    groups: deposits.groups,
    products: deposits.products.map(resolveProductImage),
    footer: content.footer,
  };
}

type CardProduct = {
  id: string;
  category: string;
  groupId: string;
  title?: I18n;
  image: string;
  primaryHref?: string;
  [key: string]: unknown;
};

export function buildCardsPage(content: Record<string, unknown>) {
  const resolveCardImage = (p: CardProduct) => ({
    ...p,
    primaryHref: p.primaryHref || `/karty/${p.id}`,
  });

  if (content.cardsPage && typeof content.cardsPage === 'object') {
    const page = content.cardsPage as {
      products?: CardProduct[];
      header?: unknown;
      [key: string]: unknown;
    };
    if (Array.isArray(page.products) && page.products.length > 0) {
      return {
        ...page,
        header: withSiteLogo(content, page.header),
        products: page.products.map(resolveCardImage),
        footer: page.footer || content.footer,
      };
    }
  }

  const cards = content.cards as
    | {
        title: I18n;
        tabs: unknown[];
        groups: unknown[];
        products: CardProduct[];
      }
    | undefined;

  if (!cards?.products?.length) {
    return null;
  }

  return {
    header: withSiteLogo(content, DEFAULT_CARDS_HEADER),
    title: cards.title,
    tabs: cards.tabs,
    groups: cards.groups,
    products: cards.products.map(resolveCardImage),
    footer: content.footer,
  };
}

function categoryBreadcrumb(category: string) {
  if (category === 'fx') {
    return t('Валютные карты', 'Valyuta kartalari', 'FX cards');
  }
  if (category === 'credit') {
    return t('Кредитные карты', 'Kredit kartalar', 'Credit cards');
  }
  return t('Дебетовые карты', 'Debet kartalar', 'Debit cards');
}

export function buildCardDetail(content: Record<string, unknown>, id: string) {
  const cardsPage = buildCardsPage(content) as {
    header?: unknown;
    products: CardProduct[];
    footer?: unknown;
  } | null;

  if (!cardsPage?.products?.length) return null;

  const product = cardsPage.products.find((p) => p.id === id);
  if (!product) return null;

  const officesPage = buildOfficesPage(content) as Record<string, unknown>;
  const suggested = cardsPage.products
    .filter((p) => p.id !== id)
    .slice(0, 5)
    .map((p) => ({
      ...p,
      primaryCta: t('Подробнее', 'Batafsil', 'Details'),
      primaryHref: `/karty/${p.id}`,
      secondaryCta: t(
        'Заказать карту',
        'Kartani buyurtma qilish',
        'Order card',
      ),
      secondaryHref: '#',
    }));

  const title = product.title as I18n | undefined;
  const isFx = product.category === 'fx';
  const titleRu = title?.ru || '';

  return {
    header: withSiteLogo(content, cardsPage.header || DEFAULT_CARDS_HEADER),
    product,
    breadcrumbs: [
      { label: t('Карты', 'Kartalar', 'Cards'), href: '/karty' },
      { label: categoryBreadcrumb(product.category), href: '/karty' },
      { label: product.title },
    ],
    heroTitle: isFx
      ? t(
          `Валютные карты ${titleRu}`,
          `Valyuta kartalari ${title?.uz || titleRu}`,
          `${title?.en || titleRu} FX cards`,
        )
      : t(
          titleRu.includes('VISA') || titleRu === 'Visa'
            ? 'Валютные карты VISA'
            : titleRu,
          title?.uz || titleRu,
          title?.en || titleRu,
        ),
    heroSubtitle: t(
      'Выбирайте карту с кешбэком, бесплатным обслуживанием и процентами на остаток. Оформление онлайн за 5 минут.',
      'Keshbek, bepul xizmat va qoldiq foizi bilan kartani tanlang. Onlayn rasmiylashtirish 5 daqiqada.',
      'Choose a card with cashback, free service and interest on balance. Apply online in 5 minutes.',
    ),
    heroBullets: [
      t(
        'Повышенная ставка для клиентов, получающих зарплату или пенсию в Трастбанке',
        'Trastbankda maosh yoki pensiya oluvchilar uchun oshirilgan stavka',
        'Higher rate for Trastbank salary and pension clients',
      ),
      t(
        'Специальные предложения по надбавкам',
        'Qo‘shimcha ustamalar bo‘yicha maxsus takliflar',
        'Special bonus offers',
      ),
    ],
    heroPrimaryCta: t(
      'Оформить карту',
      'Kartani rasmiylashtirish',
      'Order card',
    ),
    heroPrimaryHref: '#',
    heroImage: product.image,
    highlights: [
      {
        id: 'service',
        icon: 'amount',
        value: t('Бесплатно', 'Bepul', 'Free'),
        label: t('Обслуживание', 'Xizmat', 'Service'),
      },
      {
        id: 'cashback',
        icon: 'rate',
        value: t('до 3%', '3% gacha', 'up to 3%'),
        label: t('Кэшбек', 'Keshbek', 'Cashback'),
      },
      {
        id: 'term',
        icon: 'term',
        value: t('1 день', '1 kun', '1 day'),
        label: t(
          'Срок выпуск карты',
          'Karta chiqarish muddati',
          'Card issuance time',
        ),
      },
      {
        id: 'fee',
        icon: 'safe',
        value: t('Без комисси', 'Komissiyasiz', 'No fee'),
        label: t(
          'Оплата по всему Узбекистану',
          'Butun O‘zbekiston bo‘ylab to‘lov',
          'Payments across Uzbekistan',
        ),
      },
    ],
    stepsTitle: t(
      'Как открыть карту',
      'Kartani qanday ochish mumkin',
      'How to open a card',
    ),
    steps: [
      {
        id: 's1',
        number: '1',
        title: t('Оставьте заявку', 'Ariza qoldiring', 'Leave a request'),
        description: t(
          'Оставьте заявку. Заполните данные для оформления карты',
          'Ariza qoldiring. Kartani rasmiylashtirish uchun ma’lumotlarni to‘ldiring',
          'Submit a request and fill in the details to issue the card',
        ),
        linkText: t('Выбрать отделение', 'Bo‘limni tanlash', 'Select branch'),
        href: '#offices',
      },
      {
        id: 's2',
        number: '2',
        title: t(
          'Получите SMS о готовности',
          'Tayyorligi haqida SMS oling',
          'Get an SMS when ready',
        ),
        description: t(
          'Пришлем сообщение, как только ваша карта будет готова',
          'Kartangiz tayyor bo‘lishi bilanoq xabar yuboramiz',
          'We’ll message you as soon as your card is ready',
        ),
        linkText: t('Выбрать вклад', 'Omonatni tanlash', 'Select deposit'),
        href: '/vklady',
      },
      {
        id: 's3',
        number: '3',
        title: t('Получите карту', 'Kartani oling', 'Receive the card'),
        description: t(
          'Заберите готовую карту с отделения',
          'Tayyor kartani bo‘limdan olib keting',
          'Pick up the ready card at a branch',
        ),
        linkText: t(
          'Скачать приложение',
          'Ilovani yuklab olish',
          'Download the app',
        ),
        href: '#',
      },
    ],
    ...officesPage,
    suggestedTitle: t(
      'Вам также подойдет',
      'Sizga ham mos keladi',
      'You might also like',
    ),
    suggested,
    virtualOnline: {
      title: t(
        'Вы можете оформить\nВиртуальную карту онлайн',
        'Virtual kartani\nonlayn rasmiylashtirishingiz mumkin',
        'You can get a\nVirtual card online',
      ),
      subtitle: t(
        'Для открытия карты нужно скачать приложение',
        'Kartani ochish uchun ilovani yuklab olish kerak',
        'To open a card, download the mobile app',
      ),
      image: '/images/cards/virtual-card.png',
      stepsTitle: t(
        'Как открыть карту',
        'Kartani qanday ochish mumkin',
        'How to open a card',
      ),
      steps: [
        {
          id: 'v1',
          number: '1',
          title: t(
            'Скачать приложение',
            'Ilovani yuklab olish',
            'Download the app',
          ),
          description: t(
            'Вам необходимо скачать мобильное приложение банка',
            'Bank mobil ilovasini yuklab olishingiz kerak',
            'You need to download the bank’s mobile app',
          ),
          linkText: t('Узнать больше', 'Batafsil', 'Learn more'),
          href: '#',
        },
        {
          id: 'v2',
          number: '2',
          title: t(
            'Пройти идентификацию',
            'Identifikatsiyadan o‘tish',
            'Complete identification',
          ),
          description: t(
            'Дальше вам необходимо пройти идентификацию в мобильном приложении.',
            'Keyin mobil ilovada identifikatsiyadan o‘tishingiz kerak.',
            'Next, complete identification in the mobile app.',
          ),
          linkText: t('Подробнее', 'Batafsil', 'Details'),
          href: '#',
        },
        {
          id: 'v3',
          number: '3',
          title: t('Получите карту', 'Kartani oling', 'Get the card'),
          description: t(
            'Переводите деньги близким и оплачивайте покупки в приложении банка',
            'Yaqinlaringizga pul o‘tkazing va bank ilovasida xaridlar uchun to‘lang',
            'Transfer money to loved ones and pay for purchases in the bank app',
          ),
          linkText: t(
            'Скачать приложение',
            'Ilovani yuklab olish',
            'Download the app',
          ),
          href: '#',
        },
      ],
      ctaText: t('Открыть карту', 'Kartani ochish', 'Open card'),
      ctaHref: '#',
    },
    faqTitle: t(
      'Частые вопросы',
      'Tez-tez so‘raladigan savollar',
      'Frequently asked questions',
    ),
    faq: [
      {
        id: 'q1',
        question: t(
          'Как можно открыть карту?',
          'Kartani qanday ochish mumkin?',
          'How can I open a card?',
        ),
        answer: t(
          'Оформите заявку онлайн или обратитесь в любое отделение банка с паспортом.',
          'Onlayn ariza qoldiring yoki pasport bilan istalgan bank bo‘limiga boring.',
          'Apply online or visit any bank branch with your passport.',
        ),
      },
      {
        id: 'q2',
        question: t(
          'Сколько стоит обслуживание карты?',
          'Karta xizmati qancha turadi?',
          'How much does card maintenance cost?',
        ),
        answer: t(
          'Для выбранных продуктов обслуживание бесплатное. Актуальные условия смотрите в тарифах.',
          'Tanlangan mahsulotlar uchun xizmat bepul. Joriy shartlar tariflarda.',
          'Selected products include free maintenance. See tariffs for current terms.',
        ),
      },
      {
        id: 'q3',
        question: t('Есть ли кэшбэк?', 'Keshbek bormi?', 'Is there cashback?'),
        answer: t(
          'Да, по карте доступен кэшбэк до 3% в зависимости от категории покупок.',
          'Ha, xarid toifasiga qarab 3% gacha keshbek mavjud.',
          'Yes, cashback up to 3% is available depending on purchase category.',
        ),
      },
    ],
    faqMoreText: t('Еще 15 вопросов', 'Yana 15 ta savol', '15 more questions'),
    footer: cardsPage.footer,
  };
}

type OfficePin = {
  id: string;
  name: unknown;
  address: unknown;
  hours: unknown;
  city?: unknown;
  lat?: number;
  lng?: number;
  type?: 'office' | 'atm';
};

/** CMS preview labels like "DYNAMIC: Город по умолчанию" must not leak to the site. */
function isUsableLabel(value: string): boolean {
  const s = value.trim();
  if (!s) return false;
  if (/^DYNAMIC:\s*/i.test(s)) return false;
  return true;
}

function asI18nCity(value: unknown, fallback: I18n): I18n {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const o = value as Record<string, unknown>;
    const ru = typeof o.ru === 'string' ? o.ru.trim() : '';
    const uz = typeof o.uz === 'string' ? o.uz.trim() : '';
    const en = typeof o.en === 'string' ? o.en.trim() : '';
    if (!isUsableLabel(ru) && !isUsableLabel(uz) && !isUsableLabel(en)) {
      return fallback;
    }
    return {
      ru: isUsableLabel(ru) ? ru : fallback.ru,
      uz: isUsableLabel(uz) ? uz : fallback.uz,
      en: isUsableLabel(en) ? en : fallback.en,
    };
  }
  if (typeof value === 'string' && isUsableLabel(value)) {
    const s = value.trim();
    return { ru: s, uz: s, en: s };
  }
  return fallback;
}

const DEFAULT_PIN_COORDS = new Map(
  [...DEFAULT_OFFICES_MAP.offices, ...DEFAULT_OFFICES_MAP.atms].map((p) => [
    p.id,
    { lat: p.lat, lng: p.lng },
  ]),
);

function coordsForPin(
  id: string,
  latRaw: unknown,
  lngRaw: unknown,
  index: number,
): { lat: number; lng: number } {
  const lat = Number(latRaw);
  const lng = Number(lngRaw);
  if (Number.isFinite(lat) && Number.isFinite(lng)) return { lat, lng };
  const known = DEFAULT_PIN_COORDS.get(id);
  if (known) return known;
  // Scatter unknown pins around Tashkent so every location still has a marker.
  const angle = (index * 137.5 * Math.PI) / 180;
  const radius = 0.025 + (index % 5) * 0.008;
  return {
    lat: 41.3111 + Math.cos(angle) * radius,
    lng: 69.2797 + Math.sin(angle) * radius,
  };
}

function normalizeOfficePin(
  raw: Record<string, unknown>,
  fallbackType: 'office' | 'atm',
  index = 0,
): OfficePin | null {
  if (typeof raw.id !== 'string' || !raw.id) return null;
  const { lat, lng } = coordsForPin(raw.id, raw.lat, raw.lng, index);
  return {
    id: raw.id,
    name: raw.name,
    address: raw.address,
    hours: raw.hours,
    city: raw.city ?? TASHKENT,
    lat,
    lng,
    type: raw.type === 'atm' || raw.type === 'office' ? raw.type : fallbackType,
  };
}

function splitLocations(locations: unknown[]): {
  offices: OfficePin[];
  atms: OfficePin[];
} {
  const offices: OfficePin[] = [];
  const atms: OfficePin[] = [];
  locations.forEach((item, index) => {
    if (!item || typeof item !== 'object') return;
    const pin = normalizeOfficePin(
      item as Record<string, unknown>,
      'office',
      index,
    );
    if (!pin) return;
    if (pin.type === 'atm') atms.push(pin);
    else offices.push(pin);
  });
  return { offices, atms };
}

function pinsFromLegacy(list: unknown, type: 'office' | 'atm'): OfficePin[] {
  if (!Array.isArray(list)) return [];
  return list
    .map((item, index) =>
      item && typeof item === 'object'
        ? normalizeOfficePin(item as Record<string, unknown>, type, index)
        : null,
    )
    .filter((p): p is OfficePin => Boolean(p));
}

export function buildOfficesPage(content: Record<string, unknown>) {
  const depositsPage = buildDepositsPage(content) as {
    header?: unknown;
    footer?: unknown;
  } | null;

  const header = withSiteLogo(
    content,
    depositsPage?.header || DEFAULT_DEPOSITS_HEADER,
  );
  const footer = depositsPage?.footer || content.footer;
  const raw =
    content.officesPage && typeof content.officesPage === 'object'
      ? (content.officesPage as Record<string, unknown>)
      : null;

  if (!raw) {
    return {
      header,
      footer,
      ...DEFAULT_OFFICES_MAP,
      locations: [
        ...DEFAULT_OFFICES_MAP.offices.map((o) => ({
          ...o,
          type: 'office' as const,
        })),
        ...DEFAULT_OFFICES_MAP.atms.map((a) => ({
          ...a,
          type: 'atm' as const,
        })),
      ],
    };
  }

  let offices: OfficePin[] = [];
  let atms: OfficePin[] = [];

  if (Array.isArray(raw.locations) && raw.locations.length > 0) {
    ({ offices, atms } = splitLocations(raw.locations));
  } else {
    offices = pinsFromLegacy(raw.offices, 'office');
    atms = pinsFromLegacy(raw.atms, 'atm');
  }

  if (!offices.length && !atms.length) {
    offices = DEFAULT_OFFICES_MAP.offices.map((o) => ({
      ...o,
      type: 'office' as const,
    }));
    atms = DEFAULT_OFFICES_MAP.atms.map((a) => ({
      ...a,
      type: 'atm' as const,
    }));
  }

  const defaultCity = asI18nCity(
    raw.defaultCity ?? raw.city,
    DEFAULT_OFFICES_MAP.defaultCity,
  );

  const locations = [
    ...offices.map((o) => ({ ...o, type: 'office' as const })),
    ...atms.map((a) => ({ ...a, type: 'atm' as const })),
  ];

  return {
    header,
    footer,
    officesTitle: raw.officesTitle || DEFAULT_OFFICES_MAP.officesTitle,
    city: defaultCity,
    defaultCity,
    offices,
    atms,
    locations,
    mapEmbedUrl:
      typeof raw.mapEmbedUrl === 'string' && raw.mapEmbedUrl
        ? raw.mapEmbedUrl
        : DEFAULT_OFFICES_MAP.mapEmbedUrl,
  };
}

export function buildDepositDetail(
  content: Record<string, unknown>,
  id: string,
) {
  const depositsPage = buildDepositsPage(content) as {
    products: DepositProduct[];
    footer: unknown;
  } | null;

  if (!depositsPage?.products?.length) return null;

  const product = depositsPage.products.find((p) => p.id === id);
  if (!product) return null;

  const officesPage = buildOfficesPage(content) as Record<string, unknown>;
  const siblings = depositsPage.products.filter((p) => p.id !== id);
  const siblingSuggested = siblings.map((p, index) => ({
    id: p.id,
    title: p.title,
    rate: p.rate,
    amount: p.amount,
    term: p.term,
    badge:
      index === 0
        ? t('Рекомендуем', 'Tavsiya etamiz', 'Recommended')
        : t('Новый продукт', 'Yangi mahsulot', 'New product'),
    badgeColor: index === 0 ? '#0EA5E9' : '#56BB27',
    href: `/vklady/${p.id}`,
    image: p.image,
  }));

  if (product.details && typeof product.details === 'object') {
    const details = product.details as Record<string, unknown>;
    const detailsHero =
      typeof details.heroImage === 'string' ? details.heroImage.trim() : '';
    const productImage =
      typeof product.image === 'string' ? product.image.trim() : '';
    // Prefer catalog image so CMS list upload updates the deposit page too
    const resolvedImage = productImage || detailsHero;
    const resolvedProduct = { ...product, image: resolvedImage };
    const defaultHighlights = [
      {
        id: 'rate',
        icon: 'rate',
        value: product.rate,
        label: product.rateLabel,
      },
      {
        id: 'amount',
        icon: 'amount',
        value: product.amount,
        label: product.amountLabel,
      },
      {
        id: 'term',
        icon: 'term',
        value: product.term,
        label: product.termLabel,
      },
    ];
    const isFx = product.category === 'fx';
    const defaultTerms = buildDefaultCalculatorTerms(product);
    const cmsTerms = Array.isArray(details.calculatorTerms)
      ? details.calculatorTerms
      : [];

    return {
      ...details,
      header: withSiteLogo(content, undefined),
      product: resolvedProduct,
      heroImage: resolvedImage,
      heroTitle: details.heroTitle || product.title,
      heroSubtitle: details.heroSubtitle || product.description,
      heroBullets: Array.isArray(details.heroBullets)
        ? details.heroBullets
        : [],
      heroPrimaryCta: details.heroPrimaryCta || product.primaryCta,
      heroSecondaryCta: details.heroSecondaryCta || product.secondaryCta,
      heroPrimaryHref:
        details.heroPrimaryHref || product.primaryHref || '#calculator',
      heroSecondaryHref:
        details.heroSecondaryHref || product.secondaryHref || '#',
      highlights:
        Array.isArray(details.highlights) && details.highlights.length > 0
          ? details.highlights
          : defaultHighlights,
      benefits: Array.isArray(details.benefits) ? details.benefits : [],
      steps: Array.isArray(details.steps) ? details.steps : [],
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
      // CMS editor for suggested cards is off for now — always from catalog siblings
      suggested: siblingSuggested,
      calculatorRate:
        typeof details.calculatorRate === 'number' &&
        Number.isFinite(details.calculatorRate)
          ? details.calculatorRate
          : parseRate(product),
      calculatorTerms: cmsTerms.length > 0 ? cmsTerms : defaultTerms,
      calculatorMin:
        typeof details.calculatorMin === 'number' &&
        Number.isFinite(details.calculatorMin)
          ? details.calculatorMin
          : isFx
            ? 500
            : 500_000,
      calculatorMax:
        typeof details.calculatorMax === 'number' &&
        Number.isFinite(details.calculatorMax)
          ? details.calculatorMax
          : isFx
            ? 1_000_000
            : 5_000_000_000,
      calculatorDefault:
        typeof details.calculatorDefault === 'number' &&
        Number.isFinite(details.calculatorDefault)
          ? details.calculatorDefault
          : isFx
            ? 10_000
            : 100_000_000,
      calculatorCurrency:
        details.calculatorCurrency === 'USD' ||
        details.calculatorCurrency === 'UZS'
          ? details.calculatorCurrency
          : isFx
            ? 'USD'
            : 'UZS',
      calculatorChannels:
        Array.isArray(details.calculatorChannels) &&
        details.calculatorChannels.length > 0
          ? details.calculatorChannels
          : DEFAULT_DEPOSIT_CALC_CHANNELS,
      calculatorImage:
        (typeof details.calculatorImage === 'string' &&
          details.calculatorImage) ||
        resolvedImage,
      infoTitle: details.infoTitle || DEFAULT_DEPOSIT_INFO.infoTitle,
      infoImage:
        (typeof details.infoImage === 'string' && details.infoImage) ||
        DEFAULT_DEPOSIT_INFO.infoImage,
      infoTabs:
        Array.isArray(details.infoTabs) && details.infoTabs.length > 0
          ? details.infoTabs
          : DEFAULT_DEPOSIT_INFO.infoTabs,
      infoTabContent:
        Array.isArray(details.infoTabContent) &&
        details.infoTabContent.length > 0
          ? details.infoTabContent
          : DEFAULT_DEPOSIT_INFO.infoTabContent,
      documentsTitle: details.documentsTitle || DEFAULT_DEPOSIT_DOCUMENTS.title,
      documents:
        Array.isArray(details.documents) && details.documents.length > 0
          ? details.documents
          : DEFAULT_DEPOSIT_DOCUMENTS.items,
      faq: Array.isArray(details.faq) ? details.faq : [],
      faqTitle:
        details.faqTitle ||
        t('Частые вопросы', 'Tez-tez so‘raladigan savollar', 'FAQ'),
      faqMoreText:
        details.faqMoreText ||
        t('Показать ещё', 'Yana ko‘rsatish', 'Show more'),
      offers: (content as { offers?: unknown }).offers || {
        title: t(
          'Предложения для вас',
          'Siz uchun takliflar',
          'Offers for you',
        ),
        slides: [],
      },
      footer: depositsPage.footer,
      officesTitle:
        details.officesTitle ||
        officesPage?.officesTitle ||
        DEFAULT_OFFICES_MAP.officesTitle,
      city: details.city || officesPage?.city || DEFAULT_OFFICES_MAP.city,
      offices:
        Array.isArray(details.offices) && details.offices.length > 0
          ? details.offices
          : Array.isArray(officesPage?.offices)
            ? officesPage.offices
            : DEFAULT_OFFICES_MAP.offices,
      atms:
        Array.isArray(details.atms) && details.atms.length > 0
          ? details.atms
          : Array.isArray(officesPage?.atms)
            ? officesPage.atms
            : DEFAULT_OFFICES_MAP.atms,
      mapEmbedUrl:
        (typeof details.mapEmbedUrl === 'string' && details.mapEmbedUrl) ||
        (typeof officesPage?.mapEmbedUrl === 'string'
          ? officesPage.mapEmbedUrl
          : DEFAULT_OFFICES_MAP.mapEmbedUrl),
    };
  }

  const rate = parseRate(product);
  const months = parseMonths(product);
  const isFx = product.category === 'fx';
  const currency = isFx ? 'USD' : 'UZS';
  const minAmount = isFx ? 500 : 500_000;
  const maxAmount = isFx ? 1_000_000 : 5_000_000_000;
  const defaultAmount = isFx ? 10_000 : 100_000_000;

  const terms = buildDefaultCalculatorTerms(product);

  return {
    header: withSiteLogo(content, undefined),
    product,
    breadcrumbs: [
      {
        label: t(
          'Вклады и счета',
          'Omonatlar va hisoblar',
          'Deposits and accounts',
        ),
        href: '/vklady',
      },
      {
        label: isFx
          ? t('Валютные вклады', 'Valyuta omonatlari', 'FX deposits')
          : t(
              'Онлайн Вклады в суммах',
              'Onlayn so‘m omonatlari',
              'Online UZS deposits',
            ),
      },
    ],
    heroTitle: isFx
      ? t(
          `Валютный вклад «${product.title.ru}» до ${String(rate).replace('.', ',')} годовых`,
          `Valyuta omonati «${product.title.uz}» ${String(rate).replace('.', ',')} gacha`,
          `FX deposit “${product.title.en}” up to ${rate}%`,
        )
      : t(
          `Вклад в суммах до ${String(rate).replace('.', ',')} годовых`,
          `So‘m omonati ${String(rate).replace('.', ',')} gacha yillik`,
          `UZS deposit up to ${rate}% per year`,
        ),
    heroSubtitle: t(
      'Откройте вклад на ваших условиях — пусть доход растет',
      'Omonatni o‘zingizning shartlaringizda oching — daromad o‘ssin',
      'Open a deposit on your terms and let your income grow',
    ),
    heroBullets: [
      t(
        'Повышенная ставка для клиентов, получающих зарплату или пенсию в Трастбанке',
        'Trastbankda maosh yoki pensiya oluvchilar uchun oshirilgan stavka',
        'Higher rate for Trastbank salary and pension clients',
      ),
      t(
        'Специальные предложения по надбавкам',
        'Qo‘shimcha ustamalar bo‘yicha maxsus takliflar',
        'Special bonus rate offers',
      ),
    ],
    heroPrimaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
    heroPrimaryHref: '#',
    heroSecondaryCta: t(
      'Открыть Онлайн вклад',
      'Onlayn omonat ochish',
      'Open online deposit',
    ),
    heroSecondaryHref: '#calculator',
    heroImage: product.image,
    highlights: [
      {
        id: 'rate',
        icon: 'rate',
        value: product.rate,
        label: product.rateLabel,
      },
      {
        id: 'amount',
        icon: 'amount',
        value: product.amount,
        label: product.amountLabel,
      },
      {
        id: 'term',
        icon: 'term',
        value: product.term,
        label: product.termLabel,
      },
      {
        id: 'safe',
        icon: 'safe',
        value: t('Надежно', 'Ishonchli', 'Secure'),
        label: t(
          'Деньги застрахованы ЦБ',
          'Pul MB tomonidan sug‘urtalangan',
          'Funds insured by the CB',
        ),
      },
    ],
    benefits: [
      {
        id: 'flex',
        variant: 'blue',
        title: t(
          'На выгодных условиях',
          'Foydali shartlarda',
          'On favorable terms',
        ),
        description: t(
          'Управляйте деньгами по-своему: снимайте или пополняйте — когда захотите',
          'Pulni o‘zingiz boshqaring: istalgan paytda yechib oling yoki to‘ldiring',
          'Manage money your way: withdraw or top up whenever you want',
        ),
        image: product.image,
      },
      {
        id: 'online',
        variant: 'white',
        title: t('Онлайн вклады', 'Onlayn omonatlar', 'Online deposits'),
        description: t(
          'Онлайн открытие вклада через мобильное приложение',
          'Mobil ilova orqali omonatni onlayn ochish',
          'Open a deposit online via the mobile app',
        ),
        image: product.image,
      },
      {
        id: 'paperless',
        variant: 'white',
        title: t('100% онлайн', '100% onlayn', '100% online'),
        description: t(
          'Никаких бумаг и очередей, всё в приложении',
          'Qog‘oz va navbatsiz — hammasi ilovada',
          'No paperwork or queues — everything is in the app',
        ),
      },
      {
        id: 'protected',
        variant: 'white',
        title: t('Деньги под защитой', 'Pul himoyalangan', 'Money protected'),
        extra: t(
          'Государство гарантирует',
          'Davlat kafolatlaydi',
          'State guarantee',
        ),
        extraHref: '#',
        description: t(
          'возврат до 200 млн сумов',
          '200 mln so‘mgacha qaytarish',
          'reimbursement up to 200 million UZS',
        ),
        image: product.image,
      },
      {
        id: 'term12',
        variant: 'white',
        title: t(
          `Со сроком на ${months} месяцев`,
          `${months} oylik muddat bilan`,
          `With a term of ${months} months`,
        ),
        description: t(
          `И доходностью до ${String(rate).replace('.', ',')} годовых`,
          `Va yillik ${String(rate).replace('.', ',')} gacha daromad`,
          `And a yield of up to ${rate}% per year`,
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
          'Заполните онлайн-заявку — посещать банк не нужно, или можно оформить в филиале банка',
          'Onlayn arizani to‘ldiring — bankka borish shart emas, yoki filialda rasmiylashtirish mumkin',
          'Fill in an online application — no branch visit needed, or apply at a branch',
        ),
        linkText: t('Выбрать отделение', 'Bo‘limni tanlash', 'Choose a branch'),
        href: '/filialy',
      },
      {
        id: 's2',
        number: '2',
        title: t(
          'Дождитесь одобрения банка',
          'Bank tasdiqlashini kuting',
          'Wait for bank approval',
        ),
        description: t(
          'Оформление за несколько минут, а пока можете выбрать удобный вам вклад банка',
          'Rasmiylashtirish bir necha daqiqada, shu orada qulay omonatni tanlashingiz mumkin',
          'Processed in minutes — meanwhile you can pick a convenient deposit',
        ),
        linkText: t('Выбрать вклад', 'Omonat tanlash', 'Choose a deposit'),
        href: '/vklady',
      },
      {
        id: 's3',
        number: '3',
        title: t('Откройте вклад', 'Omonatni oching', 'Open the deposit'),
        description: t(
          'Преумножайте свои вклады, и также можете мониторить свои вклады в приложении банка.',
          'Omonatlaringizni ko‘paytiring va bank ilovasida kuzatib boring.',
          'Grow your deposits and track them in the bank app.',
        ),
        linkText: t(
          'Скачать приложение',
          'Ilovani yuklab olish',
          'Download the app',
        ),
        href: '#',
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
    calculatorImage: product.image,
    calculatorChannels: DEFAULT_DEPOSIT_CALC_CHANNELS,
    calculatorTerms: terms,
    calculatorMin: minAmount,
    calculatorMax: maxAmount,
    calculatorDefault: defaultAmount,
    calculatorCurrency: currency,
    suggested: siblingSuggested,
    ...DEFAULT_DEPOSIT_INFO,
    conditionsTitle: t('Условия', 'Shartlar', 'Terms'),
    conditions: [],
    documentsTitle: DEFAULT_DEPOSIT_DOCUMENTS.title,
    documents: DEFAULT_DEPOSIT_DOCUMENTS.items,
    documentLinks: [],
    officesTitle: officesPage.officesTitle,
    city: officesPage.city,
    offices: officesPage.offices,
    atms: officesPage.atms,
    mapEmbedUrl: officesPage.mapEmbedUrl,
    offers: (content as { offers?: unknown }).offers || {
      title: t('Предложения для вас', 'Siz uchun takliflar', 'Offers for you'),
      slides: [],
    },
    faqTitle: t(
      'Частые вопросы',
      'Tez-tez so‘raladigan savollar',
      'Frequently asked questions',
    ),
    faq: [
      {
        id: 'q1',
        question: t(
          'Где можно открыть вклад?',
          'Omonatni qayerda ochish mumkin?',
          'Where can I open a deposit?',
        ),
        answer: t(
          'Вклад можно открыть онлайн в мобильном приложении или в любом отделении банка.',
          'Omonatni mobil ilovada onlayn yoki istalgan bank bo‘limida ochish mumkin.',
          'You can open a deposit online in the mobile app or at any bank branch.',
        ),
      },
    ],
    faqMoreText: t('Еще вопросы', 'Yana savollar', 'More questions'),
    footer: depositsPage.footer,
  };
}

/**
 * Homepage payload without page-specific heavy sections.
 */
export function buildHomePageContent(content: Record<string, unknown>) {
  const {
    depositsPage: _depositsPage,
    officesPage: _officesPage,
    cardsPage: _cardsPage,
    deposits: _deposits,
    cards: _cards,
    ...home
  } = content;
  return {
    ...home,
    header: withSiteLogo(content, (home as { header?: unknown }).header),
  };
}
