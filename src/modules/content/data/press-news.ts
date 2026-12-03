/**
 * The press-centre news that used to be hard-coded in the landing
 * (homepage/data/extraSections.ts → PRESS_NEWS). They are written into the CMS
 * news list once (see `withPressNews`), so editors manage all news in one place.
 */

type L = { ru: string; uz: string; en: string };
const t = (ru: string, uz: string, en: string): L => ({ ru, uz, en });

export type CmsNewsItem = {
  id: string;
  title: L;
  category: L;
  date: string;
  href?: string;
  image?: string;
  type?: 'news' | 'announcement' | 'property';
  summary?: L;
  body?: L;
  showOnHome?: boolean;
};

const NEWS = t('Новости', 'Yangiliklar', 'News');

export const PRESS_NEWS: CmsNewsItem[] = [
  {
    id: 'n-1',
    type: 'news',
    category: NEWS,
    date: '19.11.2026',
    title: t(
      'Пункты обмена валюты работают и в выходные дни',
      'Valyuta ayirboshlash shoxobchalari dam olish kunlari ham ishlaydi',
      'Currency exchange offices are open at weekends',
    ),
    summary: t(
      'Для удобства клиентов в выходные дни работают дежурные пункты обмена валюты и кассы розничных операций ЧАБ «Трастбанк».',
      'Mijozlar qulayligi uchun dam olish kunlari «Trastbank» XABning navbatchi valyuta ayirboshlash shoxobchalari va chakana operatsiyalar kassalari ishlaydi.',
      "For our clients' convenience, Trustbank's duty exchange offices and retail cash desks are open at weekends.",
    ),
    image: '/images/about-bank/hero-filialy.jpg',
    showOnHome: true,
  },
  {
    id: 'n-2',
    type: 'news',
    category: NEWS,
    date: '13.11.2026',
    title: t(
      'В Самарканде и Джизаке прошли открытые уроки в рамках «Всемирной недели денег»',
      'Samarqand va Jizzaxda «Butunjahon pul haftaligi» doirasida ochiq darslar o‘tkazildi',
      'Open lessons held in Samarkand and Jizzakh as part of Global Money Week',
    ),
    summary: t(
      'Специалисты банка провели просветительские занятия по финансовой грамотности, сбережениям и цифровой безопасности.',
      'Bank mutaxassislari moliyaviy savodxonlik, jamg‘arma va raqamli xavfsizlik bo‘yicha ma’rifiy mashg‘ulotlar o‘tkazdi.',
      'Bank specialists held educational sessions on financial literacy, savings and digital security.',
    ),
    image: '/images/figma/home/calculator-coins.webp',
    showOnHome: true,
  },
  {
    id: 'n-3',
    type: 'news',
    category: NEWS,
    date: '10.11.2026',
    title: t(
      'S&P Global Ratings подтвердило рейтинги ЧАБ «Трастбанк» на уровне «B+/B» с прогнозом «Стабильный»',
      'S&P Global Ratings «Trastbank» XAB reytinglarini «Barqaror» prognozi bilan «B+/B» darajasida tasdiqladi',
      "S&P Global Ratings affirmed Trustbank's «B+/B» ratings with a «Stable» outlook",
    ),
    summary: t(
      'Международное рейтинговое агентство отметило устойчивую капитализацию, качество активов и стабильную ликвидность банка.',
      'Xalqaro reyting agentligi bankning barqaror kapitallashuvi, aktivlar sifati va likvidligini qayd etdi.',
      "The international rating agency noted the bank's sound capitalisation, asset quality and stable liquidity.",
    ),
    image: '/images/investors/analytics.png',
    showOnHome: true,
  },
  {
    id: 'n-4',
    type: 'news',
    category: NEWS,
    date: '10.11.2026',
    title: t(
      'Проанализированы итоги проверки качества обслуживания методом «Тайный клиент»',
      '«Sirli mijoz» usulida xizmat sifatini tekshirish natijalari tahlil qilindi',
      'Results of the «mystery shopper» service quality check reviewed',
    ),
    summary: t(
      'По итогам мониторинга офисов банковских услуг определены шаги по дальнейшему ускорению и повышению качества сервиса.',
      'Bank xizmatlari ofislari monitoringi natijalariga ko‘ra xizmatni yanada tezlashtirish va sifatini oshirish choralari belgilandi.',
      'Following the monitoring of bank offices, steps were set to further speed up and improve service.',
    ),
    image: '/images/about-bank/hero-rekvizity.jpg',
    showOnHome: true,
  },
  {
    id: 'n-5',
    type: 'announcement',
    category: t('Объявления', 'E’lonlar', 'Announcements'),
    date: '11.11.2026',
    title: t(
      'Внимание, конкурс и открытые закупки!',
      'Diqqat, tanlov va ochiq xaridlar!',
      'Attention: tender and open procurement!',
    ),
    summary: t(
      'Информация о текущих конкурсных отборах, закупках оборудования и ИТ-решений для подразделений ЧАБ «Трастбанк».',
      '«Trastbank» XAB bo‘linmalari uchun joriy tanlovlar, uskunalar va IT-yechimlar xaridi haqida ma’lumot.',
      'Information on current tenders and procurement of equipment and IT solutions for Trustbank.',
    ),
    image: '/images/about-bank/overview-mission.jpg',
    showOnHome: false,
  },
  {
    id: 'n-6',
    type: 'property',
    category: t('Продажа имущества', 'Sotuvdagi mulklar', 'Property for sale'),
    date: '',
    title: t(
      'Реализация непрофильного и залогового имущества банка',
      'Bankning noasosiy va garovdagi mulkini sotish',
      "Sale of the bank's non-core and pledged property",
    ),
    summary: t(
      'Объекты недвижимости, коммерческие помещения и автотранспорт, выставленные на открытую продажу или аукцион E-AUKSION.',
      'Ochiq savdoga yoki E-AUKSION auksioniga qo‘yilgan ko‘chmas mulk, tijorat binolari va avtotransport.',
      'Real estate, commercial premises and vehicles offered for open sale or on the E-AUKSION auction.',
    ),
    showOnHome: false,
  },
];

/**
 * One-time upgrade of a stored news list to the press-centre format: items
 * written before it get `type: 'news'` and stay on the home page, and the
 * former hard-coded press news are appended.
 *
 * The hard-coded list was a hand-picked copy of the bank's real news, which
 * databases that imported the old site already hold (`legacy-*` items with
 * their own article pages). A press item is therefore skipped when the CMS
 * already has an item of the same day; if that is the only item of the day
 * and the press item was not plain news (a tender), the stored item takes
 * over its type and label.
 *
 * Returns null when the list was already upgraded (some item has a `type`) or
 * is empty, so editors who later delete items never get them back.
 */
export function withPressNews(items: unknown): CmsNewsItem[] | null {
  if (!Array.isArray(items) || items.length === 0) return null;
  const stored = items as CmsNewsItem[];
  if (stored.some((item) => item && typeof item === 'object' && item.type)) {
    return null;
  }

  const list: CmsNewsItem[] = stored.map((item) => ({
    ...item,
    type: 'news',
    showOnHome: true,
  }));
  const ids = new Set(list.map((item) => item.id));
  const added: CmsNewsItem[] = [];

  for (const press of PRESS_NEWS) {
    if (ids.has(press.id)) continue;
    const sameDay = press.date
      ? list.filter((item) => item.date?.trim() === press.date)
      : [];
    if (sameDay.length === 0) {
      added.push(press);
      continue;
    }
    if (sameDay.length === 1 && press.type !== 'news') {
      sameDay[0].type = press.type;
      sameDay[0].category = press.category;
    }
  }
  return [...list, ...added];
}
