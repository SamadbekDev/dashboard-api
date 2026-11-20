import {
  buildOfficesPage,
  DEFAULT_DEPOSITS_HEADER,
} from '../page-content.helper';

const t = (ru: string, uz = '', en = '') => ({ ru, uz, en });

const ph = (w: number, h: number, text: string, bg = 'dbe7ff', fg = '1f3fbf') =>
  `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${encodeURIComponent(text)}`;

const rateLabel = t('Ставка, годовых', 'Yillik stavka', 'Annual rate');
const amountLabel = t('Сумма вклада', 'Omonat summasi', 'Deposit amount');
const termLabel = t('Срок', 'Muddat', 'Term');
const primaryCta = t('Подробнее', 'Batafsil', 'Details');
const secondaryCta = t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client');

export const DEFAULT_CARDS = {
  title: t('Все типы карт', 'Barcha karta turlari', 'All card types'),

  tabs: [
    {
      id: 'all',
      label: t('Все карты', 'Barcha kartalar', 'All cards'),
      filter: 'all',
    },
    {
      id: 'sum',
      label: t('Суммовые карты', 'So‘m kartalar', 'UZS cards'),
      filter: 'sum',
    },
    {
      id: 'fx',
      label: t('Валютные карты', 'Valyuta kartalari', 'FX cards'),
      filter: 'fx',
    },
    {
      id: 'credit',
      label: t('Кредитные карты', 'Kredit kartalari', 'Credit cards'),
      filter: 'credit',
    },
  ],

  groups: [
    {
      id: 'debit',
      title: t('Дебетовые карты', 'Debet kartalar', 'Debit cards'),
      badge: t('5 типов карт', '5 ta karta turi', '5 card types'),
    },
    {
      id: 'uzcard',
      title: t(
        'UzCard/Humo карты',
        'UzCard/Humo kartalar',
        'UzCard/Humo cards',
      ),
      badge: t('4 типа карт', '4 ta karta turi', '4 card types'),
    },
  ],

  products: [
    {
      id: 'visa-infinity',
      category: 'sum',
      groupId: 'debit',
      title: t('Visa Infinity', 'Visa Infinity', 'Visa Infinity'),
      description: t(
        'Классический срочный вклад в отделении, максимальная ставка',
        'Bo‘limdagi klassik muddatli omonat, maksimal stavka',
        'Classic term product in a branch, maximum rate',
      ),
      rate: t('До 23%', '23% gacha', 'Up to 23%'),
      rateLabel,
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      amountLabel,
      term: t('24 мес', '24 oy', '24 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Visa+Infinity', '1a1a2e', 'ffffff'),
    },
    {
      id: 'visa',
      category: 'sum',
      groupId: 'debit',
      title: t('Visa', 'Visa', 'Visa'),
      description: t(
        'Классический срочный вклад в отделении, максимальная ставка',
        'Bo‘limdagi klassik muddatli omonat, maksimal stavka',
        'Classic term product in a branch, maximum rate',
      ),
      rate: t('До 23%', '23% gacha', 'Up to 23%'),
      rateLabel,
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      amountLabel,
      term: t('24 мес', '24 oy', '24 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Visa', '2d6ee3', 'ffffff'),
    },
    {
      id: 'maksadli',
      category: 'sum',
      groupId: 'debit',
      title: t('Максадли', 'Maqsadli', 'Maksadli'),
      description: t(
        'Классический срочный вклад в отделении, максимальная ставка',
        'Bo‘limdagi klassik muddatli omonat, maksimal stavka',
        'Classic term product in a branch, maximum rate',
      ),
      rate: t('До 23%', '23% gacha', 'Up to 23%'),
      rateLabel,
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      amountLabel,
      term: t('24 мес', '24 oy', '24 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Maksadli', 'cfe0ff', '1a4fd6'),
    },
    {
      id: 'maksadli-2',
      category: 'sum',
      groupId: 'debit',
      title: t('Максадли', 'Maqsadli', 'Maksadli'),
      description: t(
        'Классический срочный вклад в отделении, максимальная ставка',
        'Bo‘limdagi klassik muddatli omonat, maksimal stavka',
        'Classic term product in a branch, maximum rate',
      ),
      rate: t('До 23%', '23% gacha', 'Up to 23%'),
      rateLabel,
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      amountLabel,
      term: t('24 мес', '24 oy', '24 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Card', 'e8f1ff', '2d6ee3'),
    },
    {
      id: 'debit-extra',
      category: 'credit',
      groupId: 'debit',
      title: t('Visa Credit', 'Visa Credit', 'Visa Credit'),
      description: t(
        'Кредитная карта с льготным периодом',
        'Imtiyozli davrli kredit karta',
        'Credit card with a grace period',
      ),
      rate: t('До 0%', '0% gacha', 'Up to 0%'),
      rateLabel,
      amount: t('От 1 000 000 сум', '1 000 000 so‘mdan', 'From 1,000,000 UZS'),
      amountLabel,
      term: t('36 мес', '36 oy', '36 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Credit', '110c30', 'ffffff'),
    },
    {
      id: 'kulay-1',
      category: 'fx',
      groupId: 'uzcard',
      title: t('Кулай сармоя', 'Kulay sarmoya', 'Kulay sarmoya'),
      description: t(
        'Валютный вклад в долларах США с пополнением',
        'AQSH dollarida to‘ldirish mumkin omonat',
        'USD deposit with top-up',
      ),
      rate: t('До 7,5%', '7,5% gacha', 'Up to 7.5%'),
      rateLabel,
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      amountLabel,
      term: t('18 мес', '18 oy', '18 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Gold', 'c9a227', 'ffffff'),
    },
    {
      id: 'kulay-2',
      category: 'fx',
      groupId: 'uzcard',
      title: t('Кулай сармоя', 'Kulay sarmoya', 'Kulay sarmoya'),
      description: t(
        'Валютный вклад в долларах США с пополнением',
        'AQSH dollarida to‘ldirish mumkin omonat',
        'USD deposit with top-up',
      ),
      rate: t('До 7,5%', '7,5% gacha', 'Up to 7.5%'),
      rateLabel,
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      amountLabel,
      term: t('18 мес', '18 oy', '18 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Blue', '2d6ee3', 'ffffff'),
    },
    {
      id: 'kulay-3',
      category: 'fx',
      groupId: 'uzcard',
      title: t('Кулай сармоя', 'Kulay sarmoya', 'Kulay sarmoya'),
      description: t(
        'Валютный вклад в долларах США с пополнением',
        'AQSH dollarida to‘ldirish mumkin omonat',
        'USD deposit with top-up',
      ),
      rate: t('До 7,5%', '7,5% gacha', 'Up to 7.5%'),
      rateLabel,
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      amountLabel,
      term: t('18 мес', '18 oy', '18 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'Navy', '0b1f3a', 'ffffff'),
    },
    {
      id: 'istiklol',
      category: 'fx',
      groupId: 'uzcard',
      title: t('Истиклол', 'Istiqlol', 'Istiklol'),
      description: t(
        'Валютный вклад в долларах с пополнением в первые 6 мес',
        'Birinchi 6 oyda to‘ldirish mumkin dollar omonati',
        'USD deposit with top-up in the first 6 months',
      ),
      rate: t('До 6%', '6% gacha', 'Up to 6%'),
      rateLabel,
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      amountLabel,
      term: t('13 мес', '13 oy', '13 mo.'),
      termLabel,
      primaryCta,
      secondaryCta,
      secondaryHref: '#',
      image: ph(348, 218, 'UnionPay', '0f3d2e', 'ffffff'),
    },
  ],
};

type I18n = { ru: string; uz?: string; en?: string };

type CardProductSeed = {
  id: string;
  category: 'sum' | 'fx' | 'credit';
  groupId: string;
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

type CardsDoc = Omit<typeof DEFAULT_CARDS, 'products'> & {
  products: CardProductSeed[];
  detail?: Record<string, unknown>;
};

function categoryBreadcrumb(category: CardProductSeed['category']) {
  if (category === 'fx') {
    return t('Валютные карты', 'Valyuta kartalari', 'FX cards');
  }
  if (category === 'credit') {
    return t('Кредитные карты', 'Kredit kartalar', 'Credit cards');
  }
  return t('Дебетовые карты', 'Debet kartalar', 'Debit cards');
}

export function resolveCards(content: Record<string, unknown>): CardsDoc {
  const cards = content.cards;
  if (
    cards &&
    typeof cards === 'object' &&
    Array.isArray((cards as CardsDoc).products) &&
    (cards as CardsDoc).products.length > 0
  ) {
    return cards as CardsDoc;
  }
  return DEFAULT_CARDS as CardsDoc;
}

export function buildCardsPage(content: Record<string, unknown>) {
  const cards = resolveCards(content);
  return {
    header: DEFAULT_DEPOSITS_HEADER,
    title: cards.title,
    tabs: cards.tabs,
    groups: cards.groups,
    products: cards.products.map((product) => {
      const { details: _details, ...rest } = product;
      return {
        ...rest,
        primaryHref: rest.primaryHref || `/karty/${rest.id}`,
      };
    }),
    footer: content.footer,
  };
}

export function buildCardDetail(content: Record<string, unknown>, id: string) {
  const cards = resolveCards(content);
  const product = cards.products.find((item) => item.id === id);
  if (!product) return null;

  const isFx = product.category === 'fx';
  const orderCta = t('Заказать карту', 'Kartani buyurtma qilish', 'Order card');
  const detailsCta = t('Подробнее', 'Batafsil', 'Details');

  const suggested = cards.products
    .filter((item) => item.id !== product.id)
    .slice(0, 5)
    .map((item) => ({
      ...item,
      primaryCta: detailsCta,
      primaryHref: `/karty/${item.id}`,
      secondaryCta: orderCta,
      secondaryHref: item.secondaryHref || '#',
      rateLabel:
        item.id === 'visa' || item.rate.ru.includes('дней')
          ? t('Обслуживание', 'Xizmat', 'Service')
          : item.rateLabel,
      amountLabel:
        item.amount.ru.includes('Бесплатно') || item.id === 'visa'
          ? t('Выпуск карты', 'Karta chiqarish', 'Card issuance')
          : item.amountLabel,
      termLabel:
        item.term.ru.includes('комисс') || item.id === 'visa'
          ? t('На все виды оплат', 'Barcha to‘lovlar', 'All payments')
          : item.termLabel,
    }));

  const visaLike = suggested.find((item) => item.id === 'visa');
  if (visaLike && (suggested[0]?.id === 'visa' || product.id !== 'visa')) {
    visaLike.rate = t('365 дней', '365 kun', '365 days');
    visaLike.rateLabel = t('Обслуживание', 'Xizmat', 'Service');
    visaLike.amount = t('Бесплатно', 'Bepul', 'Free');
    visaLike.amountLabel = t(
      'Выпуск карты',
      'Karta chiqarish',
      'Card issuance',
    );
    visaLike.term = t('Без комисси', 'Komissiyasiz', 'No fee');
    visaLike.termLabel = t(
      'На все виды оплат',
      'Barcha to‘lovlar',
      'All payments',
    );
  }

  const offices = buildOfficesPage(content) as {
    officesTitle?: unknown;
    city?: unknown;
    offices?: unknown;
    atms?: unknown;
    mapEmbedUrl?: unknown;
  };

  const { details: _storedDetails, ...productRest } = product;

  const page = {
    header: DEFAULT_DEPOSITS_HEADER,
    product: {
      ...productRest,
      primaryHref: product.primaryHref || `/karty/${product.id}`,
    },
    breadcrumbs: [
      { label: t('Карты', 'Kartalar', 'Cards'), href: '/karty' },
      { label: categoryBreadcrumb(product.category), href: '/karty' },
      { label: product.title },
    ],
    heroTitle: isFx
      ? t(
          `Валютные карты ${product.title.ru}`,
          `Valyuta kartalari ${product.title.uz || product.title.ru}`,
          `${product.title.en || product.title.ru} FX cards`,
        )
      : t(
          product.title.ru.includes('VISA') || product.title.ru === 'Visa'
            ? 'Валютные карты VISA'
            : product.title.ru,
          product.title.uz || product.title.ru,
          product.title.en || product.title.ru,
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
    officesTitle: offices.officesTitle,
    city: offices.city,
    offices: offices.offices,
    atms: offices.atms,
    mapEmbedUrl: offices.mapEmbedUrl,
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
          linkText: detailsCta,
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
    footer: content.footer,
  };

  const shared =
    cards.detail && typeof cards.detail === 'object' ? cards.detail : {};
  const own =
    product.details && typeof product.details === 'object'
      ? { ...product.details }
      : {};
  if (Array.isArray(own.offices) && own.offices.length === 0) {
    delete own.offices;
  }
  if (Array.isArray(own.atms) && own.atms.length === 0) {
    delete own.atms;
  }

  return {
    ...page,
    ...shared,
    ...own,
    product: page.product,
    header: page.header,
    footer: page.footer,
  };
}
