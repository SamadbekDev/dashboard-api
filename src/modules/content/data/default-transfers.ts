const t = (ru: string, uz = '', en = '') => ({
  ru,
  uz: uz || ru,
  en: en || ru,
});

export const DEFAULT_TRANSFERS_HERO_IMAGE =
  'http://localhost:4000/api/media/0349561d6ba54a0b80eb5a3492401fb1';

export const DEFAULT_TRANSFERS_HOW_TO_IMAGE =
  'http://localhost:4000/api/media/3615438750bd4789ac9d713108f3f0a2';

export const DEFAULT_TRANSFERS_SYSTEMS_BG_IMAGE =
  'http://localhost:4000/api/media/83b1199d443a43efb51d7a09fbb65a42';

/** Default international transfers page content (/perevody), RU / UZ / EN. */
export const DEFAULT_TRANSFERS = {
  hero: {
    title: t(
      'МЕЖДУНАРОДНЫЕ ПЕРЕВОДЫ',
      'XALQARO PUL O‘TKAZMALARI',
      'INTERNATIONAL TRANSFERS',
    ),
    subtitle: t(
      'Отправляйте деньги близким в Россию, страны СНГ и ещё 200+ стран мира. Зачисление за 1–2 минуты, в любом из 51 пункта переводов банка.',
      'Yaqinlaringizga Rossiya, MDH va dunyoning 200+ mamlakatiga pul yuboring. Bankning 51 ta o‘tkazma shoxobchasidan birida 1–2 daqiqada tushadi.',
      'Send money to loved ones in Russia, CIS and 200+ countries worldwide. Credited in 1–2 minutes at any of the bank’s 51 transfer points.',
    ),
    cta: t(
      'Найти пункт переводов',
      'O‘tkazma shoxobchasini topish',
      'Find a transfer point',
    ),
    ctaHref: '/filialy',
    visualImage: DEFAULT_TRANSFERS_HERO_IMAGE,
  },
  conditions: {
    title: t('Условия переводов', 'O‘tkazma shartlari', 'Transfer conditions'),
    facts: [
      {
        id: 'fact-systems',
        value: t('6 систем', '6 tizim', '6 systems'),
        label: t(
          'Western Union, MoneyGram и другие',
          'Western Union, MoneyGram va boshqalar',
          'Western Union, MoneyGram and others',
        ),
      },
      {
        id: 'fact-speed',
        value: t('1–2 минуты', '1–2 daqiqa', '1–2 minutes'),
        label: t(
          'Скорость зачисления перевода',
          'O‘tkazma tushish tezligi',
          'Transfer crediting speed',
        ),
      },
      {
        id: 'fact-geo',
        value: t('200+ стран', '200+ mamlakat', '200+ countries'),
        label: t(
          'География переводов',
          'O‘tkazmalar geografiyasi',
          'Transfer geography',
        ),
      },
      {
        id: 'fact-fee',
        value: t('от 0%', '0% dan', 'from 0%'),
        label: t(
          'Комиссия — зависит от системы и страны',
          'Komissiya — tizim va mamlakatga bog‘liq',
          'Fee — depends on system and country',
        ),
      },
    ],
  },
  benefits: {
    title: t('Преимущества', 'Afzalliklari', 'Benefits'),
    items: [
      {
        id: 'benefit-fast',
        title: t('Быстро', 'Tez', 'Fast'),
        text: t(
          'Деньги доступны получателю через 1–2 минуты',
          'Pul oluvchiga 1–2 daqiqada yetib boradi',
          'Money is available to the recipient in 1–2 minutes',
        ),
      },
      {
        id: 'benefit-anon',
        title: t(
          'Анонимные переводы',
          'Qulay o‘tkazmalar',
          'Convenient transfers',
        ),
        text: t(
          'Получатель сам выбирает пункт выплаты',
          'Oluvchi to‘lov shoxobchasini o‘zi tanlaydi',
          'The recipient chooses the payout location',
        ),
      },
      {
        id: 'benefit-track',
        title: t('Отслеживание онлайн', 'Onlayn kuzatuv', 'Online tracking'),
        text: t(
          'Статус перевода — на сайте системы или по SMS',
          'O‘tkazma holati — tizim saytida yoki SMS orqali',
          'Transfer status on the system website or via SMS',
        ),
      },
    ],
  },
  note: t(
    'Комиссию оплачивает отправитель. Выплата производится наличными и только указанному получателю.',
    'Komissiyani jo‘natuvchi to‘laydi. To‘lov naqd pulda va faqat ko‘rsatilgan oluvchiga amalga oshiriladi.',
    'The fee is paid by the sender. Payout is made in cash only to the designated recipient.',
  ),
  where: {
    title: t('Куда отправить', 'Qayerga yuborish', 'Where to send'),
    items: [
      t(
        'Россия и СНГ — Золотая Корона, Азия Экспресс, AstraSend',
        'Rossiya va MDH — Zolotaya Korona, Aziya Ekspress, AstraSend',
        'Russia & CIS — Zolotaya Korona, Asia Express, AstraSend',
      ),
      t(
        'Турция, Китай и 200+ стран — Western Union, MoneyGram, UPT',
        'Turkiya, Xitoy va 200+ mamlakat — Western Union, MoneyGram, UPT',
        'Turkey, China & 200+ countries — Western Union, MoneyGram, UPT',
      ),
    ],
  },
  choose: {
    title: t(
      'Как выбрать систему',
      'Tizimni qanday tanlash',
      'How to choose a system',
    ),
    items: [
      t(
        'Учитывайте страну получателя, сумму и цель перевода',
        'Oluvchi mamlakati, summa va o‘tkazma maqsadini hisobga oling',
        'Consider the recipient country, amount and purpose of transfer',
      ),
      t(
        'Сравните комиссии — от 0% до 26% в зависимости от системы',
        'Komissiyalarni solishtiring — tizimga qarab 0% dan 26% gacha',
        'Compare fees — from 0% to 26% depending on the system',
      ),
    ],
  },
  howToSend: {
    title: t(
      'Как отправить перевод',
      'O‘tkazmani qanday yuborish',
      'How to send a transfer',
    ),
    subtitle: t(
      'В любом из 51 пункта денежных переводов банка',
      'Bankning 51 ta pul o‘tkazmalari shoxobchasidan birida',
      'At any of the bank’s 51 money transfer points',
    ),
    cta: t(
      'Найти пункт переводов',
      'O‘tkazma shoxobchasini topish',
      'Find a transfer point',
    ),
    ctaHref: '/filialy',
    image: DEFAULT_TRANSFERS_HOW_TO_IMAGE,
    steps: [
      {
        id: 'step-1',
        number: '1',
        title: t('Выберите систему', 'Tizimni tanlang', 'Choose a system'),
        text: t(
          'Сравните скорость, валюту и комиссию',
          'Tezlik, valyuta va komissiyani solishtiring',
          'Compare speed, currency and fee',
        ),
        link: t(
          'Сравнить системы',
          'Tizimlarni solishtirish',
          'Compare systems',
        ),
        href: '#systems',
      },
      {
        id: 'step-2',
        number: '2',
        title: t('Приходите в отделение', 'Filialga keling', 'Visit a branch'),
        text: t(
          'С паспортом и данными получателя',
          'Pasport va oluvchi ma’lumotlari bilan',
          'With your passport and recipient details',
        ),
        link: t(
          'Пункты переводов',
          'O‘tkazma shoxobchalari',
          'Transfer points',
        ),
        href: '/filialy',
      },
      {
        id: 'step-3',
        number: '3',
        title: t(
          'Оплатите перевод',
          'O‘tkazmani to‘lang',
          'Pay for the transfer',
        ),
        text: t(
          'Сумма перевода и комиссия — за счёт отправителя',
          'O‘tkazma summasi va komissiya jo‘natuvchi hisobidan',
          'Transfer amount and fee are paid by the sender',
        ),
        link: t('Тарифы', 'Tariflar', 'Tariffs'),
        href: '#tariffs',
      },
      {
        id: 'step-4',
        number: '4',
        title: t(
          'Сообщите код получателю',
          'Kodni oluvchiga ayting',
          'Share the code with recipient',
        ),
        text: t(
          'Передайте контрольный номер перевода — по нему выдадут деньги',
          'O‘tkazmaning nazorat raqamini bering — pul shu raqam bo‘yicha beriladi',
          'Give the control number — the money will be paid out with it',
        ),
        link: t('Подробнее', 'Batafsil', 'Details'),
        href: '#faq',
      },
    ],
  },
  systemsBgImage: DEFAULT_TRANSFERS_SYSTEMS_BG_IMAGE,
  systemsTitle: t(
    'Системы переводов',
    'O‘tkazma tizimlari',
    'Transfer systems',
  ),
  systemsSubtitle: t(
    'Выберите систему по стране получателя, скорости и комиссии',
    'Oluvchi mamlakati, tezlik va komissiya bo‘yicha tizimni tanlang',
    'Choose a system by recipient country, speed and fee',
  ),
  systems: [
    {
      id: 'wu',
      name: 'Western Union',
      initials: 'WU',
      logoBg: '#FFDD00',
      logoColor: '#111111',
      tag: t('Весь мир', 'Butun dunyo', 'Worldwide'),
      tagTone: 'muted',
      filter: ['all', 'world'],
      speed: t('1–2 минуты', '1–2 daqiqa', '1–2 minutes'),
      currency: 'USD',
      geography: t('200+ стран', '200+ mamlakat', '200+ countries'),
      commission: t('от 1%', '1% dan', 'from 1%'),
      href: '#tariffs',
    },
    {
      id: 'mg',
      name: 'MoneyGram',
      initials: 'MG',
      logoBg: '#DA291C',
      logoColor: '#FFFFFF',
      tag: t('Весь мир', 'Butun dunyo', 'Worldwide'),
      tagTone: 'muted',
      filter: ['all', 'world'],
      speed: t('1–2 минуты', '1–2 daqiqa', '1–2 minutes'),
      currency: 'USD',
      geography: t('190+ стран', '190+ mamlakat', '190+ countries'),
      commission: t('от 1%', '1% dan', 'from 1%'),
      href: '#tariffs',
    },
    {
      id: 'zk',
      name: 'Золотая Корона',
      initials: 'ЗК',
      logoBg: '#E8A400',
      logoColor: '#FFFFFF',
      tag: t('СНГ', 'MDH', 'CIS'),
      tagTone: 'blue',
      filter: ['all', 'cis'],
      speed: t('Мгновенно', 'Bir zumda', 'Instant'),
      currency: 'USD, RUB и др.',
      geography: t(
        'Россия, СНГ, зарубежье',
        'Rossiya, MDH, xorij',
        'Russia, CIS, abroad',
      ),
      commission: t('от 0%', '0% dan', 'from 0%'),
      href: '#tariffs',
    },
    {
      id: 'ae',
      name: 'Азия Экспресс',
      initials: 'AE',
      logoBg: '#1F3F8F',
      logoColor: '#FFFFFF',
      tag: t('СНГ', 'MDH', 'CIS'),
      tagTone: 'blue',
      filter: ['all', 'cis'],
      speed: t('1–2 минуты', '1–2 daqiqa', '1–2 minutes'),
      currency: 'USD, EUR',
      geography: t('Россия и СНГ', 'Rossiya va MDH', 'Russia & CIS'),
      commission: '1,4%',
      href: '#tariffs',
    },
    {
      id: 'as',
      name: 'AstraSend',
      initials: 'AS',
      logoBg: '#5B2A86',
      logoColor: '#FFFFFF',
      tag: t('СНГ', 'MDH', 'CIS'),
      tagTone: 'blue',
      filter: ['all', 'cis'],
      speed: t('Уточняйте в банке', 'Bankdan aniqlang', 'Check with the bank'),
      currency: t(
        'Из всех офисов банка',
        'Bankning barcha ofislaridan',
        'From all bank offices',
      ),
      geography: 'RU, KG, KZ, TJ, UZ',
      commission: t('по тарифу', 'tarif bo‘yicha', 'by tariff'),
      href: '#tariffs',
    },
    {
      id: 'upt',
      name: 'UPT',
      initials: 'UPT',
      logoBg: '#E30A17',
      logoColor: '#FFFFFF',
      tag: t('Весь мир', 'Butun dunyo', 'Worldwide'),
      tagTone: 'muted',
      filter: ['all', 'world'],
      speed: t('1–2 минуты', '1–2 daqiqa', '1–2 minutes'),
      currency: 'USD',
      geography: t(
        '170+ стран, Турция',
        '170+ mamlakat, Turkiya',
        '170+ countries, Turkey',
      ),
      commission: '0,9–2%',
      href: '#tariffs',
    },
  ],
  info: {
    title: t('Полезная информация', 'Foydali ma’lumot', 'Useful information'),
    tabs: [
      { id: 'receive', label: t('Получение', 'Olish', 'Receiving') },
      { id: 'fees', label: t('Комиссии', 'Komissiyalar', 'Fees') },
      { id: 'status', label: t('Статус', 'Holat', 'Status') },
      { id: 'docs', label: t('Документы', 'Hujjatlar', 'Documents') },
    ],
    panels: {
      receive: {
        title: t(
          'Как получить перевод',
          'O‘tkazmani qanday olish',
          'How to receive a transfer',
        ),
        items: [
          t(
            'Получатель приходит в пункт выдачи с паспортом',
            'Oluvchi berish shoxobchasiga pasport bilan keladi',
            'The recipient visits a payout point with a passport',
          ),
          t(
            'Называет контрольный номер перевода, страну и сумму',
            'O‘tkazmaning nazorat raqami, mamlakat va summani aytadi',
            'Provides the control number, country and amount',
          ),
          t(
            'Деньги выплачиваются наличными только указанному получателю',
            'Pul naqd shaklda faqat ko‘rsatilgan oluvchiga beriladi',
            'Cash is paid out only to the designated recipient',
          ),
          t(
            'Статус перевода можно проверить на сайте системы',
            'O‘tkazma holatini tizim saytida tekshirish mumkin',
            'Transfer status can be checked on the system website',
          ),
          t(
            'Для «Золотой Короны» — SMS-уведомления о статусе',
            '«Zolotaya Korona» uchun — holat haqida SMS-xabarnomalar',
            'For Zolotaya Korona — SMS status notifications',
          ),
        ],
      },
      fees: {
        title: t('О комиссиях', 'Komissiyalar haqida', 'About fees'),
        items: [
          t(
            'Комиссию всегда оплачивает отправитель',
            'Komissiyani doimo jo‘natuvchi to‘laydi',
            'The fee is always paid by the sender',
          ),
          t(
            'Ставка зависит от системы, суммы и страны получателя',
            'Stavka tizim, summa va oluvchi mamlakatiga bog‘liq',
            'The rate depends on the system, amount and recipient country',
          ),
          t(
            'Окончательная комиссия рассчитывается в отделении банка',
            'Yakuniy komissiya bank filialida hisoblanadi',
            'The final fee is calculated at the bank branch',
          ),
          t(
            'Актуальные тарифы — в таблице ниже и в PDF-документе',
            'Dolzarb tariflar — quyidagi jadvalda va PDF-hujjatda',
            'Current tariffs are in the table below and in the PDF document',
          ),
        ],
      },
      status: {
        title: t(
          'Как узнать статус',
          'Holatni qanday bilish',
          'How to check status',
        ),
        items: [
          t(
            'Проверьте перевод на сайте системы по контрольному номеру',
            'Tizim saytida nazorat raqami bo‘yicha tekshiring',
            'Check the transfer on the system website by control number',
          ),
          t(
            'Western Union и MoneyGram — онлайн-трекинг на сайте системы',
            'Western Union va MoneyGram — tizim saytida onlayn kuzatuv',
            'Western Union and MoneyGram — online tracking on the system website',
          ),
          t(
            'Золотая Корона — SMS о статусе перевода',
            'Zolotaya Korona — o‘tkazma holati haqida SMS',
            'Zolotaya Korona — SMS about transfer status',
          ),
          t(
            'Также можно уточнить статус в отделении банка',
            'Shuningdek, bank filialida ham aniqlashtirish mumkin',
            'You can also check the status at a bank branch',
          ),
        ],
      },
      docs: {
        title: t(
          'Какие документы нужны',
          'Qanday hujjatlar kerak',
          'What documents are required',
        ),
        items: [
          t(
            'Паспорт отправителя обязателен',
            'Jo‘natuvchining pasporti majburiy',
            'Sender’s passport is required',
          ),
          t(
            'ФИО, страна и город получателя',
            'Oluvchining F.I.O., mamlakati va shahri',
            'Recipient’s full name, country and city',
          ),
          t(
            'Для получения — паспорт и контрольный номер',
            'Olish uchun — pasport va nazorat raqami',
            'To receive — passport and control number',
          ),
          t(
            'Сумма и валюта перевода',
            'O‘tkazma summasi va valyutasi',
            'Transfer amount and currency',
          ),
        ],
      },
    },
  },
  tariffs: {
    title: t(
      'Тарифы систем переводов',
      'O‘tkazma tizimlari tariflari',
      'Transfer system tariffs',
    ),
    subtitle: t(
      'Комиссия зависит от суммы и страны получателя и оплачивается отправителем. Актуальные тарифы уточняйте в банке.',
      'Komissiya summa va oluvchi mamlakatiga bog‘liq bo‘lib, jo‘natuvchi tomonidan to‘lanadi. Dolzarb tariflarni bankda aniqlashtiring.',
      'The fee depends on the amount and recipient country and is paid by the sender. Check current tariffs at the bank.',
    ),
    cardTitle: t('Комиссия за отправку', 'Yuborish komissiyasi', 'Sending fee'),
    cardSubtitle: t(
      'В процентах от суммы перевода · зависит от суммы',
      'O‘tkazma summasidan foizda · summaga bog‘liq',
      'As a percentage of transfer amount · depends on amount',
    ),
    columns: [
      t('Система', 'Tizim', 'System'),
      t('Россия и СНГ', 'Rossiya va MDH', 'Russia & CIS'),
      t('Другие страны', 'Boshqa mamlakatlar', 'Other countries'),
      t('Китай', 'Xitoy', 'China'),
    ],
    rows: [
      {
        id: 'row-wu',
        cells: ['Western Union', '1–1,7%', '2–26%', '1–15%'],
      },
      {
        id: 'row-mg',
        cells: ['MoneyGram', '2%', '3–10%', '1–3%'],
      },
      {
        id: 'row-zk',
        cells: ['Золотая Корона', 'от 0%', 'от 0%', '0,7%, не более 25 USD'],
      },
      {
        id: 'row-ae',
        cells: ['Азия Экспресс', '1,4%', '—', '—'],
      },
      {
        id: 'row-upt',
        cells: ['UPT', '—', '0,9–2%', '—'],
      },
      {
        id: 'row-as',
        cells: ['AstraSend', '—', '0,9–2%', '—'],
      },
    ],
    footnote: t(
      'AstraSend — Россия, Кыргызстан, Казахстан, Таджикистан, Узбекистан. Тарифы уточняйте в отделении банка.',
      'AstraSend — Rossiya, Qirg‘iziston, Qozog‘iston, Tojikiston, O‘zbekiston. Tariflarni bank filialida aniqlashtiring.',
      'AstraSend — Russia, Kyrgyzstan, Kazakhstan, Tajikistan, Uzbekistan. Check tariffs at a bank branch.',
    ),
    warning: t(
      'Окончательная комиссия рассчитывается при отправке перевода в отделении банка.',
      'Yakuniy komissiya bank filialida o‘tkazmani yuborishda hisoblanadi.',
      'The final fee is calculated when sending the transfer at a bank branch.',
    ),
    docTitle: t(
      'Тарифы на денежные переводы',
      'Pul o‘tkazmalari tariflari',
      'Money transfer tariffs',
    ),
    docMeta: t(
      'PDF · актуальная редакция',
      'PDF · dolzarb tahrir',
      'PDF · current edition',
    ),
    docHref: '#',
  },
  faq: {
    title: t('Частые вопросы', 'Ko‘p beriladigan savollar', 'FAQ'),
    more: t('Все вопросы', 'Barcha savollar', 'All questions'),
    items: [
      {
        id: '1',
        q: t(
          'Нужен ли счёт в банке, чтобы отправить перевод?',
          'O‘tkazma yuborish uchun bank hisobi kerakmi?',
          'Do I need a bank account to send a transfer?',
        ),
        a: t(
          'Нет. Международные переводы оформляются в пункте переводов банка при наличии паспорта — открывать счёт не обязательно.',
          'Yo‘q. Xalqaro o‘tkazmalar pasport mavjud bo‘lganda bankning o‘tkazma shoxobchasida rasmiylashtiriladi — hisob ochish shart emas.',
          'No. International transfers are processed at a bank transfer point with a passport — opening an account is not required.',
        ),
      },
      {
        id: '2',
        q: t(
          'Какие документы нужны для отправки и получения?',
          'Yuborish va olish uchun qanday hujjatlar kerak?',
          'What documents are required to send and receive?',
        ),
        a: t(
          'Для отправки — паспорт и данные получателя. Для получения — паспорт и контрольный номер перевода.',
          'Yuborish uchun — pasport va oluvchi ma’lumotlari. Olish uchun — pasport va o‘tkazmaning nazorat raqami.',
          'To send — passport and recipient details. To receive — passport and transfer control number.',
        ),
      },
      {
        id: '3',
        q: t(
          'Кто оплачивает комиссию за перевод?',
          'O‘tkazma komissiyasini kim to‘laydi?',
          'Who pays the transfer fee?',
        ),
        a: t(
          'Комиссию оплачивает отправитель. Получатель получает сумму перевода без удержаний со стороны банка-выплаты.',
          'Komissiyani jo‘natuvchi to‘laydi. Oluvchi o‘tkazma summasini to‘lovchi bank tomonidan ushlab qolishlarsiz oladi.',
          'The sender pays the fee. The recipient receives the full transfer amount without deductions.',
        ),
      },
      {
        id: '4',
        q: t(
          'Сколько времени идёт перевод?',
          'O‘tkazma qancha vaqt oladi?',
          'How long does a transfer take?',
        ),
        a: t(
          'В большинстве систем зачисление занимает 1–2 минуты. Точное время зависит от системы и страны получателя.',
          'Ko‘pchilik tizimlarda tushish 1–2 daqiqa davom etadi. Aniq vaqt tizim va oluvchi mamlakatiga bog‘liq.',
          'In most systems crediting takes 1–2 minutes. Exact time depends on the system and recipient country.',
        ),
      },
      {
        id: '5',
        q: t(
          'Как проверить статус перевода?',
          'O‘tkazma holatini qanday tekshirish mumkin?',
          'How to check transfer status?',
        ),
        a: t(
          'По контрольному номеру на сайте системы переводов или по SMS (для Золотой Короны). Также можно уточнить в отделении.',
          'O‘tkazma tizimi saytida nazorat raqami bo‘yicha yoki SMS orqali (Zolotaya Korona uchun). Filialda ham aniqlashtirish mumkin.',
          'By control number on the transfer system website or via SMS (for Zolotaya Korona). You can also check at a branch.',
        ),
      },
      {
        id: '6',
        q: t(
          'В какой валюте можно отправить перевод?',
          'O‘tkazmani qaysi valyutada yuborish mumkin?',
          'In what currency can I send a transfer?',
        ),
        a: t(
          'Доступны USD и другие валюты — в зависимости от выбранной системы. Подробности уточняйте в отделении.',
          'Tanlangan tizimga qarab USD va boshqa valyutalar mavjud. Tafsilotlarni filialda aniqlashtiring.',
          'USD and other currencies are available depending on the chosen system. Ask at a branch for details.',
        ),
      },
      {
        id: '7',
        q: t(
          'Какую систему выбрать для перевода в Россию или Китай?',
          'Rossiya yoki Xitoyga o‘tkazma uchun qaysi tizimni tanlash kerak?',
          'Which system should I choose for Russia or China?',
        ),
        a: t(
          'В Россию и СНГ удобны Золотая Корона, Азия Экспресс и AstraSend. В Китай — Western Union и MoneyGram.',
          'Rossiya va MDHga Zolotaya Korona, Aziya Ekspress va AstraSend qulay. Xitoyga — Western Union va MoneyGram.',
          'For Russia and CIS, Zolotaya Korona, Asia Express and AstraSend are convenient. For China — Western Union and MoneyGram.',
        ),
      },
    ],
  },
  appBanner: {
    title: t(
      'Мобильное приложение на ваш смартфон',
      'Smartfoningiz uchun mobil ilova',
      'Mobile app for your smartphone',
    ),
    text: t(
      'Переводы, открытие счетов и вкладов, инвестиции и много другое - в вашем смартфоне',
      'O‘tkazmalar, hisob va omonatlar ochish, investitsiyalar va boshqalar — smartfoningizda',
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
  },
};

export function buildTransfersPage(
  content: Record<string, unknown>,
): Record<string, unknown> {
  const transfers = content.transfers as Record<string, unknown> | undefined;
  if (!transfers || typeof transfers !== 'object') {
    return DEFAULT_TRANSFERS;
  }
  return {
    ...DEFAULT_TRANSFERS,
    ...transfers,
    hero: {
      ...DEFAULT_TRANSFERS.hero,
      ...((transfers.hero as Record<string, unknown>) || {}),
    },
    howToSend: {
      ...DEFAULT_TRANSFERS.howToSend,
      ...((transfers.howToSend as Record<string, unknown>) || {}),
    },
  };
}
