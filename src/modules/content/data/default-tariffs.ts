const t = (ru: string, uz = '', en = '') => ({
  ru,
  uz: uz || ru,
  en: en || ru,
});

/** Default tariffs page content (individual / corporate), RU / UZ / EN. */
export const DEFAULT_TARIFFS = {
  individual: {
    title: t(
      'Тарифы для частных клиентов',
      'Jismoniy shaxslar uchun tariflar',
      'Tariffs for private clients',
    ),
    cards: [
      {
        id: 'individuals',
        title: t(
          'Тарифы для физических лиц',
          'Jismoniy shaxslar tariflari',
          'Tariffs for individuals',
        ),
        href: '#',
      },
      {
        id: 'safe-deposit',
        title: t(
          'Тарифы депозитарные ячейки',
          'Depozitar katakchalar tariflari',
          'Safe-deposit box tariffs',
        ),
        href: '#',
      },
      {
        id: 'visa',
        title: t('Тарифы VISA', 'VISA tariflari', 'VISA tariffs'),
        href: '#',
      },
      {
        id: 'visa-electron-exchange',
        title: t(
          'Тарифы VISA Electron - Exchange',
          'VISA Electron - Exchange tariflari',
          'VISA Electron - Exchange tariffs',
        ),
        href: '#',
      },
      {
        id: 'visa-classic-exchange',
        title: t(
          'Тарифы Visa Classic - Exchange',
          'Visa Classic - Exchange tariflari',
          'Visa Classic - Exchange tariffs',
        ),
        href: '#',
      },
      {
        id: 'mc-gold',
        title: t(
          'Тарифы MasterCard Gold',
          'MasterCard Gold tariflari',
          'MasterCard Gold tariffs',
        ),
        href: '#',
      },
      {
        id: 'mc-standard-exchange',
        title: t(
          'Тарифы MasterCard Standard - Exchange',
          'MasterCard Standard - Exchange tariflari',
          'MasterCard Standard - Exchange tariffs',
        ),
        href: '#',
      },
      {
        id: 'mc-standard',
        title: t(
          'Тарифы MasterCard Standard',
          'MasterCard Standard tariflari',
          'MasterCard Standard tariffs',
        ),
        href: '#',
      },
      {
        id: 'visa-classic-virtual',
        title: t(
          'Тарифы Visa Classic Virtual',
          'Visa Classic Virtual tariflari',
          'Visa Classic Virtual tariffs',
        ),
        href: '#',
      },
    ],
  },
  corporate: {
    title: t(
      'Тарифы для корпоративных клиентов',
      'Korporativ mijozlar uchun tariflar',
      'Tariffs for corporate clients',
    ),
    cards: [
      {
        id: 'exclusive',
        title: t(
          'Тарифный план «Exclusive»',
          '«Exclusive» tarif rejasi',
          'Tariff plan “Exclusive”',
        ),
        href: '#',
      },
      {
        id: 'standart',
        title: t(
          'Тарифный план «Standart»',
          '«Standart» tarif rejasi',
          'Tariff plan “Standart”',
        ),
        href: '#',
      },
      {
        id: 'currency',
        title: t(
          'Тарифный план «Валютный»',
          '«Valyuta» tarif rejasi',
          'Tariff plan “Currency”',
        ),
        href: '#',
      },
      {
        id: 'uzex-fx',
        title: t(
          'Тарифный план «UzEX» валюта',
          '«UzEX» valyuta tarif rejasi',
          'Tariff plan “UzEX” FX',
        ),
        href: '#',
      },
      {
        id: 'uzex-uzs',
        title: t(
          'Тарифный план «UzEX» (сум)',
          '«UzEX» (so‘m) tarif rejasi',
          'Tariff plan “UzEX” (UZS)',
        ),
        href: '#',
      },
      {
        id: 'digital-branch',
        title: t(
          'Тарифы для филиала Цифровой',
          'Raqamli filial tariflari',
          'Digital branch tariffs',
        ),
        href: '#',
      },
      {
        id: 'bhm',
        title: t(
          'Тарифный план «БХМ»',
          '«BHM» tarif rejasi',
          'Tariff plan “BHM”',
        ),
        href: '#',
      },
    ],
  },
};

export function buildTariffsPage(
  content: Record<string, unknown>,
): Record<string, unknown> {
  const tariffs = content.tariffs;
  if (
    tariffs &&
    typeof tariffs === 'object' &&
    !Array.isArray(tariffs) &&
    (tariffs as { individual?: unknown }).individual
  ) {
    return tariffs as Record<string, unknown>;
  }
  return DEFAULT_TARIFFS as Record<string, unknown>;
}
