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
  secondary: t(
    'Посмотреть все предложения',
    'Barcha takliflarni ko‘rish',
    'View all offers',
  ),
  secondaryHref: '/',
  image:
    'https://api-cs.trastpay.uz/api/v1/storage/a2e97f1feec5ff1026f224fa5d7c22c9e0119fa53718c89c49eea44439d66c01',
};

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
