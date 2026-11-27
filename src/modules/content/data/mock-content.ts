// Default import: with esModuleInterop, `import * as` yields a namespace that
// carries an extra `default` key, which leaked into saved drafts and made
// PUT /api/content/draft fail validation ("property default should not exist").
import staticHeader from './static-header.json';
import { DEFAULT_CARDS } from './default-cards';
import { DEFAULT_CREDITS } from './default-credits';
import { DEFAULT_TARIFFS } from './default-tariffs';

const t = (ru: string, uz = '', en = '') => ({ ru, uz, en });

const ph = (w: number, h: number, text: string, bg = 'e8eef5', fg = '0c3366') =>
  `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${encodeURIComponent(text)}`;

export const STATIC_HEADER = staticHeader;

/** Seed content aligned with homepage HomePageConfig. */
export const MOCK_CONTENT = {
  header: STATIC_HEADER,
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
    image: ph(520, 400, 'Safe', 'cfe0ff', '1a4fd6'),
    backgroundColor: '#C5DBF5',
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
        buttonText: t('Войти', 'Kirish', 'Log in'),
        buttonHref: '#',
        image: ph(160, 140, 'Wallet', 'cfe0ff', '1a4fd6'),
        backgroundColor: '#F0F5F9',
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
        image: ph(160, 140, 'Bonus', 'dcd6ff', '5b4db8'),
        backgroundColor: '#F0F5F9',
      },
    ],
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
        featured: true,
      },
    ],
  },
  deposits: {
    title: t(
      'Вклады и накопительные счета',
      'Omonatlar va jamg‘arma hisoblari',
      'Deposits and savings accounts',
    ),
    tabs: [
      {
        id: 'all',
        label: t('Все вклады', 'Barcha omonatlar', 'All deposits'),
        filter: 'all',
      },
      {
        id: 'sum',
        label: t('Вклады в суммах', 'So‘m omonatlari', 'UZS deposits'),
        filter: 'sum',
      },
      {
        id: 'fx',
        label: t('Валютные вклады', 'Valyuta omonatlari', 'FX deposits'),
        filter: 'fx',
      },
      {
        id: 'online',
        label: t('Онлайн вклады', 'Onlayn omonatlar', 'Online deposits'),
        filter: 'online',
      },
    ],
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('24 мес', '24 oy', '24 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/maksadli',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('24 мес', '24 oy', '24 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/standart',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('24 мес', '24 oy', '24 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/universal',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t('От 500 000 сум', '500 000 so‘mdan', 'From 500,000 UZS'),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('13 мес', '13 oy', '13 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/navruz',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t(
          'От 1 000 000 сум',
          '1 000 000 so‘mdan',
          'From 1,000,000 UZS',
        ),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('18 мес', '18 oy', '18 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/zamin',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t(
          'От 1 000 000 сум',
          '1 000 000 so‘mdan',
          'From 1,000,000 UZS',
        ),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('3 мес', '3 oy', '3 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/imkon-3',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t('От 500 $', '500 $ dan', 'From $500'),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('18 мес', '18 oy', '18 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/kulay-sarmoya',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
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
        rateLabel: t('Ставка, годовых', 'Yillik stavka', 'Annual rate'),
        amount: t('От 500 $', '500 $ dan', 'From $500'),
        amountLabel: t('Сумма вклада', 'Omonat summasi', 'Deposit amount'),
        term: t('13 мес', '13 oy', '13 mo.'),
        termLabel: t('Срок', 'Muddat', 'Term'),
        primaryCta: t('Подробнее', 'Batafsil', 'Details'),
        primaryHref: '/vklady/istiklol',
        secondaryCta: t('Стать клиентом', 'Mijoz bo‘lish', 'Become a client'),
        secondaryHref: '#',
        image: ph(260, 218, 'USD+', 'cfe0ff', '1a4fd6'),
      },
    ],
  },
  cards: DEFAULT_CARDS,
  tariffs: DEFAULT_TARIFFS,
  currency: {
    title: t('Курс валют', 'Valyuta kurslari', 'Exchange rates'),
    haveLabel: t('У меня есть', 'Menda bor', 'I have'),
    wantLabel: t('Хочу купить', 'Sotib olmoqchiman', 'I want to buy'),
    amountLabel: t('Сумма', 'Summa', 'Amount'),
    currencyLabel: t('Валюта', 'Valyuta', 'Currency'),
    seeAllText: t('Смотреть все', 'Hammasini ko‘rish', 'See all'),
    seeAllHref: '#',
    defaultFrom: 'USD',
    defaultTo: 'UZS',
    rates: [
      {
        id: 'usd',
        code: 'USD',
        name: t('ДОЛЛАР · USD', 'DOLLAR · USD', 'DOLLAR · USD'),
        rate: 11820.48,
        flag: ph(32, 32, 'US'),
      },
      {
        id: 'eur',
        code: 'EUR',
        name: t('ЕВРО · EUR', 'YEVRO · EUR', 'EURO · EUR'),
        rate: 13766.13,
        flag: ph(32, 32, 'EU'),
      },
      {
        id: 'rub',
        code: 'RUB',
        name: t('РУБЛЬ · RUB', 'RUBL · RUB', 'RUBLE · RUB'),
        rate: 137.51,
        flag: ph(32, 32, 'RU', 'd32f2f', 'ffffff'),
      },
    ],
  },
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
        backgroundColor: '#0A2540',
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
        backgroundColor: '#5B7C99',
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
  calculator: {
    tabs: [
      { id: 'loan', label: t('Вклады', 'Omonatlar', 'Deposits') },
      { id: 'credit', label: t('Кредиты', 'Kreditlar', 'Loans') },
      { id: 'auto', label: t('Автокредит', 'Avtokredit', 'Auto loan') },
      { id: 'mortgage', label: t('Ипотечный кредит', 'Ipoteka', 'Mortgage') },
    ],
    resultLabel: t('Ежемесячный платёж', 'Oylik to‘lov', 'Monthly payment'),
    resultNote: t(
      'Вам понадобится — Паспорт или ID карта',
      'Pasport yoki ID-karta kerak bo‘ladi',
      'You will need — Passport or ID card',
    ),
    amountLabel: t(
      'Какая сумма вас интересует?',
      'Qanday summa sizni qiziqtiradi?',
      'What amount are you interested in?',
    ),
    termLabel: t(
      'На какой срок хотите взять кредит?',
      'Qancha muddatga kredit olmoqchisiz?',
      'For what term do you want the loan?',
    ),
    amountMin: 1_000_000,
    amountMax: 50_000_000,
    amountDefault: 5_000_000,
    termMinMonths: 6,
    termMaxMonths: 60,
    termDefaultMonths: 60,
    toggles: [
      {
        id: 'salary',
        label: t(
          'Я получаю зарплату на карту TRASTBANK',
          'TRASTBANK kartasiga maosh olaman',
          'I receive salary on a TRASTBANK card',
        ),
        defaultOn: true,
      },
      {
        id: 'pensioner',
        label: t(
          'Я неработающий пенсионер',
          'Men ishlamaydigan pensionerman',
          'I am a non-working pensioner',
        ),
        defaultOn: false,
      },
    ],
    primaryCta: t('Оформить заявку', 'Ariza topshirish', 'Submit application'),
    secondaryCta: t('Подробнее', 'Batafsil', 'Details'),
    disclaimer: t(
      'Предварительный расчёт. Не является офертой.',
      'Dastlabki hisob-kitob. Oferta hisoblanmaydi.',
      'Preliminary calculation. Not an offer.',
    ),
    backgroundImage: ph(1400, 800, 'Coins', 'b8d4f0', 'ffffff'),
    suggested: [],
  },
  trastpay: {
    title: t('Trastpay', 'Trastpay', 'Trastpay'),
    paragraphs: [
      t(
        'Trastpay стал ещё удобнее: обновлённый интерфейс, моментальный доступ к картам и счетам, а также все ключевые платёжные сервисы прямо под рукой.',
        'Trastpay yanada qulayroq bo‘ldi.',
        'Trastpay is even more convenient.',
      ),
      t(
        'Пользуйтесь Trastpay там, где вам комфортно: в мобильном приложении для Android и iOS, а также через удобную веб-версию.',
        'Trastpaydan o‘zingizga qulay joyda foydalaning.',
        'Use Trastpay wherever you prefer.',
      ),
    ],
    ctaText: t('Подробнее', 'Batafsil', 'Details'),
    ctaHref: '#',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
  },
  footer: {
    phones: [
      {
        id: 'ph1',
        number: '8 800 333 03 03',
        note: 'Звонок по Узбекистану бесплатный',
      },
      { id: 'ph2', number: '+998 78 150 01 01', note: 'Телефон в Ташкенте' },
    ],
    socialLabel: 'Мы в социальных сетях:',
    social: [
      { id: 'fb', label: 'Facebook', href: '#' },
      { id: 'ig', label: 'Instagram', href: '#' },
      { id: 'tg', label: 'Telegram', href: '#' },
      { id: 'yt', label: 'YouTube', href: '#' },
    ],
    columns: [
      {
        id: 'col1',
        links: [
          { id: 'l1', label: 'О банке', href: '#' },
          { id: 'l2', label: 'Курсы валют и металлов', href: '#currency' },
          { id: 'l3', label: 'Работа у нас', href: '#' },
          { id: 'l4', label: 'Пресс-центр', href: '#' },
        ],
      },
      {
        id: 'col2',
        links: [
          { id: 'l5', label: 'Тарифы на обслуживание', href: '#' },
          { id: 'l6', label: 'Правила обслуживания', href: '#' },
          { id: 'l7', label: 'Соглашение с клиентом', href: '#' },
          { id: 'l8', label: 'Меры по безопасности', href: '#' },
        ],
      },
    ],
    mobileTitle: 'Мобильный банк',
    qr: [
      {
        id: 'qr1',
        label: 'Для iOS и Android',
        url: 'https://trastbank.uz/app',
      },
      {
        id: 'qr2',
        label: 'Для HarmonyOS',
        url: 'https://trastbank.uz/app/harmony',
      },
    ],
    copyright: '© 2026 АО «TRASTBANK»',
    license:
      'Лицензия на осуществление банковских операций Центрального банка Республики Узбекистан',
  },
  credits: DEFAULT_CREDITS,
};
