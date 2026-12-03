/**
 * Defaults of the home-page sections whose shape changed in the CMS cleanup
 * (currency table, calculator modes, contacts & requisites). Used by the seed
 * and by `migrateContent` to fill a stored document once.
 */
const t = (ru: string, uz = '', en = '') => ({ ru, uz, en });

const FLAG = (code: string) =>
  `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

export type CurrencyRate = {
  id: string;
  code: string;
  name: { ru: string; uz: string; en: string };
  flag: string;
  buy: number;
  sell: number;
  cbu: number;
};

/** The table of /valyuta that used to be hard-coded in the landing. */
export const DEFAULT_CURRENCY_RATES: CurrencyRate[] = [
  {
    id: 'usd',
    code: 'USD',
    name: t('Доллар США', 'AQSH dollari', 'US dollar'),
    flag: FLAG('us'),
    buy: 11940,
    sell: 12040,
    cbu: 11980.36,
  },
  {
    id: 'eur',
    code: 'EUR',
    name: t('Евро', 'Yevro', 'Euro'),
    flag: FLAG('eu'),
    buy: 12700,
    sell: 13250,
    cbu: 13134.07,
  },
  {
    id: 'gbp',
    code: 'GBP',
    name: t('Фунт стерлингов', 'Funt sterling', 'Pound sterling'),
    flag: FLAG('gb'),
    buy: 15450,
    sell: 16100,
    cbu: 15763.76,
  },
  {
    id: 'chf',
    code: 'CHF',
    name: t('Швейцарский франк', 'Shveytsariya franki', 'Swiss franc'),
    flag: FLAG('ch'),
    buy: 13900,
    sell: 14550,
    cbu: 14214.95,
  },
  {
    id: 'cny',
    code: 'CNY',
    name: t('Китайский юань', 'Xitoy yuani', 'Chinese yuan'),
    flag: FLAG('cn'),
    buy: 1645,
    sell: 1965,
    cbu: 1797.18,
  },
  {
    id: 'rub',
    code: 'RUB',
    name: t('Российский рубль', 'Rossiya rubli', 'Russian ruble'),
    flag: FLAG('ru'),
    buy: 90,
    sell: 151,
    cbu: 145.62,
  },
  {
    id: 'jpy',
    code: 'JPY',
    name: t('Японская иена', 'Yaponiya iyenasi', 'Japanese yen'),
    flag: FLAG('jp'),
    buy: 50,
    sell: 100,
    cbu: 75.16,
  },
];

export const DEFAULT_CURRENCY = {
  title: t('Курс валют', 'Valyuta kurslari', 'Exchange rates'),
  updatedAt: '19.11.2026 · 09:00',
  rates: DEFAULT_CURRENCY_RATES,
};

export type CalcMode = {
  enabled: boolean;
  /** Annual rate, %. */
  baseRate: number;
  amountMin: number;
  amountMax: number;
  amountDefault: number;
  termMinMonths: number;
  termMaxMonths: number;
  termDefaultMonths: number;
  /** Deposit: +% for the top-up option. */
  topUpBonus?: number;
  /** Deposit: −% for the partial-withdrawal option. */
  partialPenalty?: number;
  /** Loans: −% for salary clients. */
  salaryDiscount?: number;
  /** Loans: −% for non-working pensioners. */
  pensionerDiscount?: number;
};

export const CALC_MODES = ['deposit', 'credit', 'auto', 'mortgage'] as const;
export type CalcModeId = (typeof CALC_MODES)[number];

export const DEFAULT_CALCULATOR: {
  disclaimer: { ru: string; uz: string; en: string };
} & Record<CalcModeId, CalcMode> = {
  disclaimer: t(
    'Предварительный расчёт. Не является офертой.',
    'Dastlabki hisob-kitob. Oferta hisoblanmaydi.',
    'Preliminary calculation. Not an offer.',
  ),
  deposit: {
    enabled: true,
    baseRate: 18.8,
    amountMin: 1_000_000,
    amountMax: 5_000_000_000,
    amountDefault: 100_000_000,
    termMinMonths: 3,
    termMaxMonths: 24,
    termDefaultMonths: 3,
    topUpBonus: 0.2,
    partialPenalty: 0.3,
  },
  credit: {
    enabled: true,
    baseRate: 22,
    amountMin: 1_000_000,
    amountMax: 50_000_000,
    amountDefault: 5_000_000,
    termMinMonths: 6,
    termMaxMonths: 60,
    termDefaultMonths: 60,
    salaryDiscount: 2,
    pensionerDiscount: 1,
  },
  auto: {
    enabled: true,
    baseRate: 24,
    amountMin: 10_000_000,
    amountMax: 1_000_000_000,
    amountDefault: 150_000_000,
    termMinMonths: 12,
    termMaxMonths: 60,
    termDefaultMonths: 36,
    salaryDiscount: 2,
    pensionerDiscount: 1,
  },
  mortgage: {
    enabled: true,
    baseRate: 18,
    amountMin: 50_000_000,
    amountMax: 5_000_000_000,
    amountDefault: 300_000_000,
    termMinMonths: 12,
    termMaxMonths: 240,
    termDefaultMonths: 120,
    salaryDiscount: 2,
    pensionerDiscount: 1,
  },
};

/** Bank requisites of /kontakty; the call-centre number is also the header phone. */
export const DEFAULT_REQUISITES = {
  callCenter: '1287, +998 78 140-00-88',
  helpline: '+998 71 207-36-45',
  fax: '+998 71 244-76-61',
  email: 'info@trustbank.uz',
  address: t(
    '100011, Республика Узбекистан, г. Ташкент, Шайхантахурский район, ул. Навои, 7',
    '100011, O‘zbekiston Respublikasi, Toshkent sh., Shayxontohur tumani, Navoiy ko‘chasi, 7',
    '7 Navoi street, Shaykhantakhur district, Tashkent 100011, Republic of Uzbekistan',
  ),
  workHours: t(
    'Пн–Пт: 09:00 – 18:00 (без обеденного перерыва), Сб–Вс: выходной',
    'Du–Ju: 09:00 – 18:00 (tushlik tanaffusisiz), Sh–Ya: dam olish',
    'Mon–Fri: 09:00 – 18:00 (no lunch break), Sat–Sun: closed',
  ),
  mfo: '00491',
  inn: '201055090',
  oked: '64190',
  swift: 'TRSAUZ22',
};

export const DEFAULT_FOOTER = {
  phones: [
    {
      id: 'ph1',
      number: '1287',
      note: t(
        'Звонок по Узбекистану бесплатный',
        'O‘zbekiston bo‘ylab qo‘ng‘iroq bepul',
        'Free calls within Uzbekistan',
      ),
    },
    {
      id: 'ph2',
      number: '+998 78 140 00 88',
      note: t('Телефон в Ташкенте', 'Toshkentdagi telefon', 'Phone in Tashkent'),
    },
  ],
  social: [
    { id: 'fb', label: 'Facebook', href: '#', icon: 'facebook' },
    { id: 'ig', label: 'Instagram', href: '#', icon: 'instagram' },
    { id: 'tg', label: 'Telegram', href: '#', icon: 'telegram' },
    { id: 'yt', label: 'YouTube', href: '#', icon: 'youtube' },
  ],
  copyright: t(
    '© 2026 ЧАБ «Трастбанк»',
    '© 2026 «Trastbank» XAB',
    '© 2026 Trastbank PJSB',
  ),
  license: t(
    'Лицензия Центрального банка Республики Узбекистан № 44 от 21 октября 2017 года',
    'O‘zbekiston Respublikasi Markaziy bankining 2017-yil 21-oktabrdagi 44-son litsenziyasi',
    'Central Bank of the Republic of Uzbekistan licence No. 44 of 21 October 2017',
  ),
  requisites: DEFAULT_REQUISITES,
};

export const DEFAULT_HERO_RATING = {
  ratingValue: 'B+/B',
  ratingLabel: t(
    'рейтинг S&P, прогноз «Стабильный»',
    'S&P reytingi, «Barqaror» prognoz',
    'S&P rating, «Stable» outlook',
  ),
};
