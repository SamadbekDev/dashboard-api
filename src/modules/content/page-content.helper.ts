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

export const DEFAULT_OFFICES_MAP = {
  officesTitle: t(
    'Офисы банка и банкоматы',
    'Bank ofislari va bankomatlar',
    'Bank offices and ATMs',
  ),
  city: t('Город Ташкент', 'Toshkent shahri', 'Tashkent city'),
  offices: [
    {
      id: 'o1',
      name: t('ОБУ Чупон ота', 'Chupon ota OBBsi', 'Chupon ota branch'),
      address: t(
        'город Ташкент, Чиланзарский район, МСГ Катортол, улица Чопон Ота, 9-й массив, дом 26',
        'Toshkent shahri, Chilonzor tumani, Qatortol MFY, Chupon ota ko‘chasi, 9-mavze, 26-uy',
        'Tashkent, Chilanzar district, Katortol, Chupon Ota street, 9th block, 26',
      ),
      hours: t(
        'пн–пт: 09:00–17:00; сб, вс: выходной',
        'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
        'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
      ),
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
      hours: t(
        'пн–пт: 09:00–17:00; сб: 09:00–13:00; вс: выходной',
        'du–ju: 09:00–17:00; shanba: 09:00–13:00; yakshanba: dam olish',
        'Mon–Fri: 09:00–17:00; Sat: 09:00–13:00; Sun: closed',
      ),
    },
    {
      id: 'o3',
      name: t('ОБУ Камолот', 'Kamolot OBBsi', 'Kamolot branch'),
      address: t(
        'город Ташкент, Юнусабадский район, МСГ Минор, 6-й центр, дом 88',
        'Toshkent shahri, Yunusobod tumani, Minor MFY, 6-markaz, 88-uy',
        'Tashkent, Yunusabad district, Minor, 6th center, 88',
      ),
      hours: t(
        'пн–пт: 09:00–17:00; сб, вс: выходной',
        'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
        'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
      ),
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
      hours: t(
        'пн–пт: 09:00–17:00; сб, вс: выходной',
        'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
        'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
      ),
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
      hours: t('Круглосуточно', '24 soat', '24/7'),
    },
    {
      id: 'a2',
      name: t('Банкомат Юнусабад', 'Yunusobod bankomati', 'Yunusabad ATM'),
      address: t(
        'город Ташкент, Юнусабадский район, улица Амир Темур, 88',
        'Toshkent shahri, Yunusobod tumani, Amir Temur ko‘chasi, 88',
        'Tashkent, Yunusabad district, Amir Temur street, 88',
      ),
      hours: t('Круглосуточно', '24 soat', '24/7'),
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
  const match = product.rate.ru.replace(',', '.').match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 18;
}

function parseMonths(product: DepositProduct): number {
  const match = product.term.ru.match(/(\d+)/);
  return match ? Number(match[1]) : 12;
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
        t('Паспорт или ID-карта', 'Pasport yoki ID-karta', 'Passport or ID card'),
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
      [key: string]: unknown;
    };
    return {
      ...page,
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
    header: DEFAULT_DEPOSITS_HEADER,
    title: deposits.title,
    tabs: deposits.tabs,
    groups: deposits.groups,
    products: deposits.products.map(resolveProductImage),
    footer: content.footer,
  };
}

export function buildOfficesPage(content: Record<string, unknown>) {
  if (content.officesPage && typeof content.officesPage === 'object') {
    return content.officesPage as Record<string, unknown>;
  }

  const depositsPage = buildDepositsPage(content) as
    | { header?: unknown; footer?: unknown }
    | null;

  return {
    header: depositsPage?.header || DEFAULT_DEPOSITS_HEADER,
    footer: depositsPage?.footer || content.footer,
    ...DEFAULT_OFFICES_MAP,
  };
}

export function buildDepositDetail(
  content: Record<string, unknown>,
  id: string,
) {
  const depositsPage = buildDepositsPage(content) as
    | {
        products: DepositProduct[];
        footer: unknown;
      }
    | null;

  if (!depositsPage?.products?.length) return null;

  const product = depositsPage.products.find((p) => p.id === id);
  if (!product) return null;

  const officesPage = buildOfficesPage(content) as Record<string, unknown>;
  const siblings = depositsPage.products.filter((p) => p.id !== id).slice(0, 2);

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

    return {
      ...details,
      product: resolvedProduct,
      heroImage: resolvedImage,
      heroTitle: details.heroTitle || product.title,
      heroSubtitle: details.heroSubtitle || product.description,
      heroBullets: Array.isArray(details.heroBullets) ? details.heroBullets : [],
      heroPrimaryCta: details.heroPrimaryCta || product.primaryCta,
      heroSecondaryCta: details.heroSecondaryCta || product.secondaryCta,
      heroPrimaryHref:
        details.heroPrimaryHref || product.primaryHref || '#calculator',
      heroSecondaryHref: details.heroSecondaryHref || product.secondaryHref || '#',
      highlights:
        Array.isArray(details.highlights) && details.highlights.length > 0
          ? details.highlights
          : defaultHighlights,
      breadcrumbs: [
        {
          label: t('Вклады и счета', 'Omonatlar va hisoblar', 'Deposits and accounts'),
          href: '/vklady',
        },
        { label: product.title },
      ],
      suggested: siblings.map((p, index) => ({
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
      })),
      calculatorChannels:
        Array.isArray(details.calculatorChannels) &&
        details.calculatorChannels.length > 0
          ? details.calculatorChannels
          : DEFAULT_DEPOSIT_CALC_CHANNELS,
      calculatorImage:
        (typeof details.calculatorImage === 'string' && details.calculatorImage) ||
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
      offers: (content as { offers?: unknown }).offers || {
        title: t('Предложения для вас', 'Siz uchun takliflar', 'Offers for you'),
        slides: [],
      },
      footer: depositsPage.footer,
      officesTitle:
        details.officesTitle || officesPage.officesTitle,
      city: details.city || officesPage.city,
      offices:
        Array.isArray(details.offices) && details.offices.length > 0
          ? details.offices
          : officesPage.offices,
      atms:
        Array.isArray(details.atms) && details.atms.length > 0
          ? details.atms
          : officesPage.atms,
      mapEmbedUrl:
        (typeof details.mapEmbedUrl === 'string' && details.mapEmbedUrl) ||
        officesPage.mapEmbedUrl,
    };
  }

  const rate = parseRate(product);
  const months = parseMonths(product);
  const isFx = product.category === 'fx';
  const currency = isFx ? 'USD' : 'UZS';
  const minAmount = isFx ? 500 : 500_000;
  const maxAmount = isFx ? 1_000_000 : 5_000_000_000;
  const defaultAmount = isFx ? 10_000 : 100_000_000;

  const terms = (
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

  return {
    product,
    breadcrumbs: [
      {
        label: t('Вклады и счета', 'Omonatlar va hisoblar', 'Deposits and accounts'),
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
        title: t('На выгодных условиях', 'Foydali shartlarda', 'On favorable terms'),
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
        extra: t('Государство гарантирует', 'Davlat kafolatlaydi', 'State guarantee'),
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
    stepsTitle: t('Открыть вклад легко', 'Omonat ochish oson', 'Opening a deposit is easy'),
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
    suggested: siblings.map((p, index) => ({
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
    })),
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
    deposits: _deposits,
    ...home
  } = content;
  return home;
}
