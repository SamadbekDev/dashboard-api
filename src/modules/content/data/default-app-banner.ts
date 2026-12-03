const t = (ru: string, uz = '', en = '') => ({
  ru,
  uz: uz || ru,
  en: en || ru,
});

export const DEFAULT_APP_BANNER = {
  title: t(
    'Мобильное приложение на ваш смартфон',
    'Smartfoningiz uchun mobil ilova',
    'Mobile app for your smartphone',
  ),
  text: t(
    'Переводы, открытие счетов и вкладов, инвестиции и многое другое — в вашем смартфоне',
    'O‘tkazmalar, hisob va omonatlar ochish, investitsiyalar va boshqa ko‘plab imkoniyatlar — smartfoningizda',
    'Transfers, opening accounts and deposits, investments and much more — in your smartphone',
  ),
  primary: t('Скачать приложение', 'Ilovani yuklab olish', 'Download app'),
  primaryHref: '#',
  /** Small caption above the title («— TRASTPAY»). */
  eyebrow: t('Trastpay', 'Trastpay', 'Trastpay'),
  /** Store buttons next to the main button; `platform` picks the icon. */
  stores: [
    {
      id: 'android',
      platform: 'android',
      label: t('Для Android', 'Android uchun', 'For Android'),
      url: 'https://play.google.com/store/search?q=trastpay&c=apps&hl=ru',
    },
    {
      id: 'ios',
      platform: 'ios',
      label: t('Для iOS', 'iOS uchun', 'For iOS'),
      url: 'https://apps.apple.com/ru/app/trastpay/id6443658536',
    },
  ],
  /** Caption next to the QR code (the QR leads to `primaryHref`, else the first store). */
  qrText: t(
    'Наведите камеру телефона, чтобы скачать',
    'Yuklab olish uchun telefon kamerasini qarating',
    'Point your phone camera to download',
  ),
  /** The two Trastpay phones on the right of the banner. */
  phonesImage: '/images/offers/trastpay.webp',
};

/**
 * Keys of DEFAULT_APP_BANNER that a stored banner lacks (banners saved before
 * the store buttons / QR / phones were added). Used to backfill the database.
 */
export function missingAppBannerKeys(
  banner: unknown,
): (keyof typeof DEFAULT_APP_BANNER)[] {
  if (!banner || typeof banner !== 'object') return [];
  const stored = banner as Record<string, unknown>;
  return (
    Object.keys(DEFAULT_APP_BANNER) as (keyof typeof DEFAULT_APP_BANNER)[]
  ).filter((key) => stored[key] === undefined || stored[key] === null);
}

export function buildAppBanner(
  content: Record<string, unknown>,
): Record<string, unknown> {
  const banner = content.appBanner as Record<string, unknown> | undefined;
  if (!banner || typeof banner !== 'object') {
    return DEFAULT_APP_BANNER;
  }
  return {
    ...DEFAULT_APP_BANNER,
    ...banner,
  };
}
