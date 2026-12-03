import { DEFAULT_CARDS } from './default-cards';
import { DEFAULT_CREDITS } from './default-credits';
import { DEFAULT_TARIFFS } from './default-tariffs';
import {
  DEFAULT_CALCULATOR,
  DEFAULT_CURRENCY,
  DEFAULT_FOOTER,
  DEFAULT_HERO_RATING,
} from './default-home';

const t = (ru: string, uz = '', en = '') => ({ ru, uz, en });

const ph = (w: number, h: number, text: string, bg = 'e8eef5', fg = '0c3366') =>
  `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${encodeURIComponent(text)}`;

/** Seed content aligned with homepage HomePageConfig. */
export const MOCK_CONTENT = {
  hero: {
    title: t(
      'Вклады и накопительные счета',
      'Omonatlar va jamg‘arma hisoblari',
      'Deposits and savings accounts',
    ),
    subtitle: t(
      'Копите на мечту, с Трастбанком — быстрее',
      'Orzuingiz uchun Trastbank bilan tezroq jamg‘aring',
      'Save for your dream faster with Trastbank',
    ),
    buttonText: t('Выбрать вклад', 'Omonat tanlash', 'Choose a deposit'),
    buttonHref: '#calculator',
    sideCards: [
      {
        id: 'side-login',
        title: t(
          'Откройте свой счет',
          'Hisobingizni oching',
          'Open your account',
        ),
        subtitle: t(
          'Чтобы получать персонализиваные предложения',
          'Shaxsiylashtirilgan takliflar olish uchun',
          'To get personalized offers',
        ),
      },
      {
        id: 'side-bonus',
        title: t('Бонус к ставке', 'Stavkaga bonus', 'Rate bonus'),
        subtitle: t(
          'за первый вклад в Trastbank',
          'Trastbankdagi birinchi omonat uchun',
          'for your first Trastbank deposit',
        ),
        badge: t('Бонус до +1,6%', 'Bonus +1,6% gacha', 'Bonus up to +1.6%'),
      },
    ],
    ...DEFAULT_HERO_RATING,
  },
  products: {
    title: t(
      'Продукты Trastbank',
      'Trastbank mahsulotlari',
      'Trastbank products',
    ),
    items: [
      {
        id: 'p1',
        label: t(
          'Вклады и счета',
          'Omonatlar va hisoblar',
          'Deposits & accounts',
        ),
        icon: ph(120, 120, 'Safe'),
        href: '/vklady',
      },
      {
        id: 'p2',
        label: t('Дебетовые карты', 'Debet kartalari', 'Debit cards'),
        icon: ph(120, 120, 'Card'),
        href: '#',
      },
      {
        id: 'p3',
        label: t('Валютные карты', 'Valyuta kartalari', 'Currency cards'),
        icon: ph(120, 120, 'FX Card', 'efe8ff', '7c5cff'),
        href: '#',
      },
      {
        id: 'p4',
        label: t('Кредиты', 'Kreditlar', 'Loans'),
        icon: ph(120, 120, 'Cash'),
        href: '#',
      },
      {
        id: 'p5',
        label: t('Автокредит', 'Avtokredit', 'Auto loan'),
        icon: ph(120, 120, 'Car'),
        href: '#',
      },
      {
        id: 'p6',
        label: t(
          'Международные переводы',
          'Xalqaro o‘tkazmalar',
          'International transfers',
        ),
        icon: ph(120, 120, 'Transfer', 'fff3e0', 'e67e22'),
        href: '#',
      },
      {
        id: 'p7',
        label: t('Ипотека', 'Ipoteka', 'Mortgage'),
        icon: ph(120, 120, 'Home'),
        href: '#',
      },
      {
        id: 'p8',
        label: t('Семейный банк', 'Oilaviy bank', 'Family bank'),
        icon: ph(120, 120, 'Family', 'ffe8f0', 'e91e8c'),
        href: '#',
      },
    ],
  },
  deposits: {
    title: t(
      'Вклады и накопительные счета',
      'Omonatlar va jamg‘arma hisoblari',
      'Deposits and savings accounts',
    ),
    groups: [
      {
        id: 'group-sum',
        category: 'sum',
        title: t('Сумовые вклады', 'So‘m omonatlari', 'UZS deposits'),
        badge: t('6 в сумах', '6 so‘mda', '6 in UZS'),
      },
      {
        id: 'group-fx',
        category: 'fx',
        title: t('Валютные вклады', 'Valyuta omonatlari', 'FX deposits'),
        badge: t('2 в долларах', '2 dollarda', '2 in USD'),
      },
    ],
    products: [
      {
        id: 'maksadli',
        category: 'sum',
        title: t('Максадли', 'Maqsadli', 'Maksadli'),
        description: t(
          'Классический срочный вклад в отделении, максимальная ставка',
          'Bo‘limdagi klassik muddatli omonat, maksimal stavka',
          'Classic term deposit in a branch, maximum rate',
        ),
        rate: t('До 23%', '23% gacha', 'Up to 23%'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        term: t('24 мес', '24 oy', '24 mo.'),
        image: ph(260, 218, 'Safe+', 'cfe0ff', '1a4fd6'),
      },
      {
        id: 'standart',
        category: 'sum',
        title: t('Стандарт', 'Standart', 'Standard'),
        description: t(
          'Надёжный срочный вклад с пополнением в первый год',
          'Birinchi yilda to‘ldirish mumkin bo‘lgan ishonchli muddatli omonat',
          'Reliable term deposit with top-ups in the first year',
        ),
        rate: t('До 21%', '21% gacha', 'Up to 21%'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        term: t('24 мес', '24 oy', '24 mo.'),
        image: ph(260, 218, '%', 'cfe0ff', '1a4fd6'),
      },
      {
        id: 'universal',
        category: 'sum',
        title: t('Универсал', 'Universal', 'Universal'),
        description: t(
          'Универсальные условия с возможностью пополнения',
          'To‘ldirish imkoniyati bilan universal shartlar',
          'Universal conditions with the possibility of replenishment',
        ),
        rate: t('До 20%', '20% gacha', 'Up to 20%'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        term: t('24 мес', '24 oy', '24 mo.'),
        image: ph(260, 218, 'Scarf', 'd4e8d4', '2d6a4f'),
      },
      {
        id: 'navruz',
        category: 'sum',
        title: t('Навруз', 'Navro‘z', 'Navruz'),
        description: t(
          'Сезонный вклад на 13 месяцев',
          '13 oylik mavsumiy omonat',
          'Seasonal deposit for 13 months',
        ),
        rate: t('До 19%', '19% gacha', 'Up to 19%'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        term: t('13 мес', '13 oy', '13 mo.'),
        image: ph(260, 218, 'Wallet', 'ffe0e8', 'c2185b'),
      },
      {
        id: 'zamin',
        category: 'sum',
        title: t('Замин', 'Zamin', 'Zamin'),
        description: t(
          'Надёжный доход с пополнением в течение года',
          'Yil davomida to‘ldirish bilan ishonchli daromad',
          'Reliable income with top-ups throughout the year',
        ),
        rate: t('До 16%', '16% gacha', 'Up to 16%'),
        amount: t(
          'От 1 000 000 сум',
          '1 000 000 so‘mdan',
          'From 1,000,000 UZS',
        ),
        term: t('18 мес', '18 oy', '18 mo.'),
        image: ph(260, 218, 'Hearts', 'e8d4ff', '6b3fa0'),
      },
      {
        id: 'imkon-3',
        category: 'sum',
        title: t('Имкон-3', 'Imkon-3', 'Imkon-3'),
        description: t(
          'Короткий срочный вклад всего на 3 месяца',
          'Atigi 3 oylik qisqa muddatli omonat',
          'Short term deposit for just 3 months',
        ),
        rate: t('До 14%', '14% gacha', 'Up to 14%'),
        amount: t(
          'От 1 000 000 сум',
          '1 000 000 so‘mdan',
          'From 1,000,000 UZS',
        ),
        term: t('3 мес', '3 oy', '3 mo.'),
        image: ph(260, 218, 'Bear', 'fff0d6', 'c47a00'),
      },
      {
        id: 'kulay-sarmoya',
        category: 'fx',
        title: t('Кулай сармоя', 'Qulay sarmoya', 'Kulay sarmoya'),
        description: t(
          'Валютный вклад в долларах США с пополнением',
          'AQSH dollaridagi to‘ldiriladigan valyuta omonati',
          'USD foreign currency deposit with top-ups',
        ),
        rate: t('До 7,5%', '7,5% gacha', 'Up to 7.5%'),
        amount: t('От 500 $', '500 $ dan', 'From $500'),
        term: t('18 мес', '18 oy', '18 mo.'),
        image: ph(260, 218, 'USD Safe', 'cfe8d4', '1b5e20'),
      },
      {
        id: 'istiklol',
        category: 'fx',
        title: t('Истиклол', 'Istiqlol', 'Istiklol'),
        description: t(
          'Валютный вклад в долларах с пополнением в первые 6 мес',
          'Dastlabki 6 oyda to‘ldirish mumkin bo‘lgan dollar omonati',
          'USD deposit with top-ups in the first 6 months',
        ),
        rate: t('До 6%', '6% gacha', 'Up to 6%'),
        amount: t('От 500 $', '500 $ dan', 'From $500'),
        term: t('13 мес', '13 oy', '13 mo.'),
        image: ph(260, 218, 'USD+', 'cfe0ff', '1a4fd6'),
      },
    ],
  },
  cards: DEFAULT_CARDS,
  tariffs: DEFAULT_TARIFFS,
  currency: DEFAULT_CURRENCY,
  offers: {
    title: t('Предложения для вас', 'Siz uchun takliflar', 'Offers for you'),
    slides: [
      {
        id: 'o1',
        tag: t('вклады и счета', 'omonatlar', 'deposits'),
        title: t(
          'Выгодные вклады от 18,99% годовых',
          'Yillik 18,99% dan foydali omonatlar',
          'Deposits from 18.99% per year',
        ),
        image: ph(360, 420, 'Deposit', '0c3366', 'ffffff'),
        ctaText: t('Подробнее', 'Batafsil', 'Details'),
        href: '#',
      },
      {
        id: 'o2',
        tag: t('банк рядом', 'bank yonida', 'bank nearby'),
        title: t(
          'Доставка банковских продуктов на дом',
          'Bank mahsulotlarini uyga yetkazib berish',
          'Home delivery of banking products',
        ),
        image: ph(360, 420, 'Delivery', '5b7c99', 'ffffff'),
        ctaText: t('Оставить заявку', 'Ariza qoldirish', 'Leave a request'),
        href: '#',
      },
    ],
  },
  news: {
    title: t('Предложения для вас', 'Siz uchun takliflar', 'Offers for you'),
    items: [
      {
        id: 'n1',
        title: t(
          'Завершение 28-го выпуска акций и возобновление торгов на бирже',
          '28-chi aksiyalar chiqarilishi yakunlandi',
          '28th share issue completed',
        ),
        category: t('Пресс-релизы', 'Press-relizlar', 'Press releases'),
        date: '03.09.2026',
        href: '#',
      },
      {
        id: 'n2',
        title: t(
          'Участие в международном форуме Silk Road Finance',
          'Silk Road Finance forumida ishtirok',
          'Silk Road Finance Forum participation',
        ),
        category: t('Пресс-релизы', 'Press-relizlar', 'Press releases'),
        date: '03.09.2026',
        href: '#',
      },
    ],
    promo: {
      title: t(
        'Все новости в телеграм',
        'Barcha yangiliklar Telegramda',
        'All news on Telegram',
      ),
      subtitle: t(
        'Будьте в курсе первыми',
        'Birinchi bo‘lib biling',
        'Be the first to know',
      ),
      ctaText: t('Подписаться', 'Obuna bo‘lish', 'Subscribe'),
      href: '#',
      image: ph(400, 280, 'Telegram', '0c3366', 'ffffff'),
    },
  },
  calculator: DEFAULT_CALCULATOR,
  footer: DEFAULT_FOOTER,
  credits: DEFAULT_CREDITS,
};
