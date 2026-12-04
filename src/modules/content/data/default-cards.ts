import { officesForProductPage } from '../page-content.helper';

const t = (ru: string, uz = '', en = '') => ({ ru, uz, en });

const ph = (w: number, h: number, text: string, bg = 'dbe7ff', fg = '1f3fbf') =>
  `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${encodeURIComponent(text)}`;


export const DEFAULT_CARDS = {
  title: t('Все типы карт', 'Barcha karta turlari', 'All card types'),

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
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      term: t('24 мес', '24 oy', '24 mo.'),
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
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      term: t('24 мес', '24 oy', '24 mo.'),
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
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      term: t('24 мес', '24 oy', '24 mo.'),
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
      amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
      term: t('24 мес', '24 oy', '24 mo.'),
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
      amount: t('От 1 000 000 сум', '1 000 000 so‘mdan', 'From 1,000,000 UZS'),
      term: t('36 мес', '36 oy', '36 mo.'),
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
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      term: t('18 мес', '18 oy', '18 mo.'),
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
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      term: t('18 мес', '18 oy', '18 mo.'),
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
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      term: t('18 мес', '18 oy', '18 mo.'),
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
      amount: t('От 500 $', '500 $ dan', 'From $500'),
      term: t('13 мес', '13 oy', '13 mo.'),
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
  amount: I18n;
  term: I18n;
  image: string;
  details?: Record<string, unknown>;
};

type CardsDoc = Omit<typeof DEFAULT_CARDS, 'products'> & {
  products: CardProductSeed[];
  /** Detail fields shared by every card (overridden by a card's own `details`). */
  detail?: Record<string, unknown>;
  /** «Виртуальная карта онлайн» block of every card page (edited in CMS «Карты»). */
  virtualOnline?: Record<string, unknown>;
};

const noLink = () => t('', '', '');

/** «Виртуальная карта онлайн» until it is edited in CMS (the picture is the site-images slot). */
const DEFAULT_VIRTUAL_ONLINE = {
  title: t(
    'Вы можете оформить виртуальную карту онлайн',
    'Virtual kartani onlayn rasmiylashtirishingiz mumkin',
    'You can get a virtual card online',
  ),
  subtitle: t(
    'Для открытия карты нужно скачать приложение',
    'Kartani ochish uchun ilovani yuklab olish kerak',
    'To open a card, download the mobile app',
  ),
  stepsTitle: t('Как открыть карту', 'Kartani qanday ochish mumkin', 'How to open a card'),
  steps: [
    {
      id: 'v1',
      number: '1',
      title: t('Скачать приложение', 'Ilovani yuklab olish', 'Download the app'),
      description: t(
        'Вам необходимо скачать мобильное приложение банка',
        'Bank mobil ilovasini yuklab olishingiz kerak',
        'You need to download the bank’s mobile app',
      ),
      linkText: noLink(),
      href: '',
    },
    {
      id: 'v2',
      number: '2',
      title: t('Пройти идентификацию', 'Identifikatsiyadan o‘tish', 'Complete identification'),
      description: t(
        'Дальше вам необходимо пройти идентификацию в мобильном приложении.',
        'Keyin mobil ilovada identifikatsiyadan o‘tishingiz kerak.',
        'Next, complete identification in the mobile app.',
      ),
      linkText: noLink(),
      href: '',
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
      linkText: noLink(),
      href: '',
    },
  ],
  ctaText: t('Открыть карту', 'Kartani ochish', 'Open card'),
  ctaHref: '/servisy#trastpay',
};

/** Edited fields over the defaults (an emptied steps list stays empty). */
function resolveVirtualOnline(stored: unknown) {
  if (!stored || typeof stored !== 'object') return DEFAULT_VIRTUAL_ONLINE;
  const out: Record<string, unknown> = { ...DEFAULT_VIRTUAL_ONLINE };
  for (const [key, value] of Object.entries(stored as Record<string, unknown>)) {
    if (value !== undefined && value !== null) out[key] = value;
  }
  return out;
}

/** Editable detail fields of a card page (everything else is derived). */
export const CARD_DETAIL_KEYS = [
  'heroTitle',
  'heroSubtitle',
  'heroBullets',
  'heroPrimaryCta',
  'heroPrimaryHref',
  'heroImage',
  'highlights',
  'stepsTitle',
  'steps',
  'faqTitle',
  'faq',
] as const;

function pickDetail(source: unknown): Record<string, unknown> {
  if (!source || typeof source !== 'object') return {};
  const out: Record<string, unknown> = {};
  for (const key of CARD_DETAIL_KEYS) {
    const value = (source as Record<string, unknown>)[key];
    if (value === undefined || value === null) continue;
    if (Array.isArray(value) && value.length === 0) continue;
    out[key] = value;
  }
  return out;
}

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

const withoutDetails = (product: CardProductSeed) => {
  const { details: _details, ...rest } = product;
  return { ...rest, href: `/karty/${rest.id}` };
};

export function buildCardsPage(content: Record<string, unknown>) {
  const cards = resolveCards(content);
  return {
    title: cards.title,
    groups: cards.groups,
    products: cards.products.map(withoutDetails),
  };
}

/** Steps and FAQ shown when neither the shared detail nor the card has its own. */
const DEFAULT_CARD_DETAIL = {
  heroSubtitle: t(
    'Выбирайте карту с кешбэком, бесплатным обслуживанием и процентами на остаток. Оформление онлайн за 5 минут.',
    'Keshbek, bepul xizmat va qoldiq foizi bilan kartani tanlang. Onlayn rasmiylashtirish 5 daqiqada.',
    'Choose a card with cashback, free service and interest on balance. Apply online in 5 minutes.',
  ),
  heroBullets: [] as I18n[],
  heroPrimaryCta: t('Оформить карту', 'Kartani rasmiylashtirish', 'Order card'),
  heroPrimaryHref: '/zayavki',
  highlights: [] as unknown[],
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
        'Заполните данные для оформления карты',
        'Kartani rasmiylashtirish uchun ma’lumotlarni to‘ldiring',
        'Fill in the details to issue the card',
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
      linkText: t('', '', ''),
      href: '',
    },
    {
      id: 's3',
      number: '3',
      title: t('Получите карту', 'Kartani oling', 'Receive the card'),
      description: t(
        'Заберите готовую карту в отделении',
        'Tayyor kartani bo‘limdan olib keting',
        'Pick up the ready card at a branch',
      ),
      linkText: t('', '', ''),
      href: '',
    },
  ],
  faqTitle: t(
    'Частые вопросы',
    'Tez-tez so‘raladigan savollar',
    'Frequently asked questions',
  ),
  faq: [] as unknown[],
};

/**
 * One card page: the editable fields (defaults ← shared `cards.detail` ← the
 * card's own `details`) plus the derived parts — breadcrumbs, the other cards
 * as suggestions and the offices of the central «Офисы» list.
 */
export function buildCardDetail(content: Record<string, unknown>, id: string) {
  const cards = resolveCards(content);
  const product = cards.products.find((item) => item.id === id);
  if (!product) return null;

  return {
    ...DEFAULT_CARD_DETAIL,
    heroTitle: product.title,
    heroImage: product.image,
    ...pickDetail(cards.detail),
    ...pickDetail(product.details),
    product: withoutDetails(product),
    virtualOnline: resolveVirtualOnline(cards.virtualOnline),
    breadcrumbs: [
      { label: t('Карты', 'Kartalar', 'Cards'), href: '/karty' },
      { label: categoryBreadcrumb(product.category), href: '/karty' },
      { label: product.title },
    ],
    suggested: cards.products
      .filter((item) => item.id !== product.id)
      .slice(0, 5)
      .map(withoutDetails),
    ...officesForProductPage(content),
  };
}
