/**
 * «Акционерам и инвесторам» (/aktsioneram): the texts that used to be hard-coded in the landing
 * (page heroes, the overview page, section captions, form labels) — now part of the `investors`
 * page section, so editors change them in the CMS and every one has ru / uz / en.
 *
 * Keys of fixed things (page slugs, group ids, filter tags) stay plain strings: the landing
 * matches on them, editors only change the texts.
 */

const L = (ru: string, uz: string, en: string) => ({ ru, uz, en });

/* ------------------------------------------------------------------ menu / heroes */

export const INVESTORS_NAV = {
  overviewTitle: L('Обзор для инвесторов', 'Investorlar uchun sharh', 'Investor overview'),
  groups: [
    { id: 'fin', title: L('Финансовые результаты', 'Moliyaviy natijalar', 'Financial results') },
    { id: 'cap', title: L('Акции и капитал', 'Aksiyalar va kapital', 'Shares and capital') },
    { id: 'gov', title: L('Корпоративное управление', 'Korporativ boshqaruv', 'Corporate governance') },
    { id: 'meet', title: L('Собрания акционеров', 'Aksiyadorlar yig‘ilishlari', 'Shareholder meetings') },
    { id: 'disc', title: L('Раскрытие информации', 'Axborotni oshkor qilish', 'Information disclosure') },
    { id: 'support', title: L('Поддержка инвесторов', 'Investorlarni qo‘llab-quvvatlash', 'Investor support') },
  ],
  pages: [
    {
      id: 'finansovaya-otchetnost',
      title: L('Финансовая отчётность и аудит', 'Moliyaviy hisobot va audit', 'Financial statements and audit'),
      subtitle: L(
        'Годовые отчёты независимых аудиторов и промежуточная отчётность банка с 2015 года.',
        'Mustaqil auditorlarning yillik hisobotlari va bankning 2015-yildan buyongi oraliq hisobotlari.',
        'Annual independent auditor reports and the bank’s interim statements since 2015.',
      ),
    },
    {
      id: 'otchety-emitenta',
      title: L('Отчёты эмитента', 'Emitent hisobotlari', 'Issuer reports'),
      subtitle: L(
        'Квартальные и годовые отчёты эмитента ценных бумаг.',
        'Qimmatli qog‘ozlar emitentining choraklik va yillik hisobotlari.',
        'Quarterly and annual reports of the securities issuer.',
      ),
    },
    {
      id: 'struktura-kapitala',
      title: L('Структура капитала', 'Kapital tuzilmasi', 'Capital structure'),
      subtitle: L(
        'Уставный капитал, структура владения и крупные акционеры банка.',
        'Ustav kapitali, egalik tuzilmasi va bankning yirik aksiyadorlari.',
        'Authorised capital, ownership structure and the bank’s major shareholders.',
      ),
    },
    {
      id: 'emissii-cennyh-bumag',
      title: L('Эмиссии ценных бумаг', 'Qimmatli qog‘ozlar emissiyalari', 'Securities issues'),
      subtitle: L(
        'Решения о выпуске и проспекты эмиссий акций, облигации и депозитные сертификаты.',
        'Aksiyalar chiqarish to‘g‘risidagi qarorlar va emissiya prospektlari, obligatsiyalar va depozit sertifikatlari.',
        'Share issue decisions and prospectuses, bonds and certificates of deposit.',
      ),
    },
    {
      id: 'dividendy',
      title: L('Дивиденды и распределение прибыли', 'Dividendlar va foydani taqsimlash', 'Dividends and profit distribution'),
      subtitle: L(
        'Доход по акциям, выплаченные дивиденды и решения о распределении прибыли.',
        'Aksiyalar bo‘yicha daromad, to‘langan dividendlar va foydani taqsimlash to‘g‘risidagi qarorlar.',
        'Income per share, dividends paid and profit distribution decisions.',
      ),
    },
    {
      id: 'vykup-akcij',
      title: L('Выкуп акций', 'Aksiyalarni qaytarib sotib olish', 'Share buyback'),
      subtitle: L(
        'Порядок приобретения банком собственных акций.',
        'Bank tomonidan o‘z aksiyalarini sotib olish tartibi.',
        'How the bank acquires its own shares.',
      ),
    },
    {
      id: 'nabljudatelnyj-sovet',
      title: L('Наблюдательный совет', 'Kuzatuv kengashi', 'Supervisory Board'),
      subtitle: L(
        'Состав Наблюдательного совета банка.',
        'Bank Kuzatuv kengashining tarkibi.',
        'Members of the bank’s Supervisory Board.',
      ),
    },
    {
      id: 'affilirovannye-lica',
      title: L('Аффилированные лица', 'Affillangan shaxslar', 'Affiliated persons'),
      subtitle: L(
        'Организации, в которых банку принадлежит доля, и связанные лица.',
        'Bankka ulush tegishli bo‘lgan tashkilotlar va bog‘liq shaxslar.',
        'Companies in which the bank holds a stake, and related parties.',
      ),
    },
    {
      id: 'korporativnye-dokumenty',
      title: L('Корпоративные документы', 'Korporativ hujjatlar', 'Corporate documents'),
      subtitle: L(
        'Положения об органах управления, внутренний контроль и Кодекс корпоративного управления.',
        'Boshqaruv organlari to‘g‘risidagi nizomlar, ichki nazorat va Korporativ boshqaruv kodeksi.',
        'Regulations on governing bodies, internal control and the Corporate Governance Code.',
      ),
    },
    {
      id: 'comply-or-explain',
      title: L('Оценка Comply or Explain', 'Comply or Explain baholashi', 'Comply or Explain assessment'),
      subtitle: L(
        'Результаты оценки системы корпоративного управления по годам.',
        'Korporativ boshqaruv tizimini baholash natijalari yillar bo‘yicha.',
        'Corporate governance assessment results by year.',
      ),
    },
    {
      id: 'obshchie-sobraniya',
      title: L('Общие собрания акционеров', 'Aksiyadorlarning umumiy yig‘ilishlari', 'General shareholder meetings'),
      subtitle: L(
        'Объявления, повестки и материалы годовых и внеочередных собраний.',
        'Yillik va navbatdan tashqari yig‘ilishlar e’lonlari, kun tartiblari va materiallari.',
        'Notices, agendas and materials of annual and extraordinary meetings.',
      ),
    },
    {
      id: 'sushchestvennye-fakty',
      title: L('Существенные факты', 'Muhim faktlar', 'Material facts'),
      subtitle: L(
        'Реестр существенных фактов в деятельности эмитента.',
        'Emitent faoliyatidagi muhim faktlar reyestri.',
        'Register of material facts in the issuer’s activity.',
      ),
    },
    {
      id: 'analiticheskie-obzory',
      title: L('Аналитические обзоры', 'Tahliliy sharhlar', 'Analytical reviews'),
      subtitle: L(
        'Аналитические материалы о результатах банка.',
        'Bank natijalari haqidagi tahliliy materiallar.',
        'Analytical materials on the bank’s results.',
      ),
    },
    {
      id: 'goryachaya-liniya',
      title: L('Горячая линия и контакты', 'Ishonch telefoni va kontaktlar', 'Hotline and contacts'),
      subtitle: L(
        'Контакты для акционеров и инвесторов, частые вопросы.',
        'Aksiyadorlar va investorlar uchun kontaktlar, ko‘p beriladigan savollar.',
        'Contacts for shareholders and investors, frequently asked questions.',
      ),
    },
  ],
};

/* ------------------------------------------------------------------ shared captions */

export const INVESTORS_UI = {
  home: L('Главная', 'Bosh sahifa', 'Home'),
  sectionTitle: L('Акционерам и инвесторам', 'Aksiyador va investorlarga', 'Shareholders & Investors'),
  prev: L('Предыдущий раздел', 'Oldingi bo‘lim', 'Previous section'),
  next: L('Следующий раздел', 'Keyingi bo‘lim', 'Next section'),
};

/* ------------------------------------------------------------------ /aktsioneram */

const card = (slug: string, icon: string, title: ReturnType<typeof L>, text: ReturnType<typeof L>) => ({
  id: `inv-card-${slug}`,
  slug,
  icon,
  title,
  text,
});

export const INVESTORS_OVERVIEW = {
  eyebrow: L('ЧАБ «Трастбанк» · для акционеров', '«Trastbank» XAB · aksiyadorlar uchun', 'Trustbank PJSB · for shareholders'),
  title: L('Акционерам и инвесторам', 'Aksiyador va investorlarga', 'Shareholders & Investors'),
  lead: L(
    'Отчётность, структура капитала, дивиденды, собрания и раскрытие информации — с указанием периода и даты публикации.',
    'Hisobotlar, kapital tuzilmasi, dividendlar, yig‘ilishlar va axborotni oshkor qilish — davr va e’lon qilingan sana ko‘rsatilgan holda.',
    'Reporting, capital structure, dividends, meetings and disclosures — with the period and publication date.',
  ),
  primaryCta: L('Финансовая отчётность', 'Moliyaviy hisobot', 'Financial statements'),
  secondaryCta: L('Все документы', 'Barcha hujjatlar', 'All documents'),
  kpi: [
    { id: 'inv-kpi-1', value: L('1 000,25 млрд', '1 000,25 mlrd', '1,000.25 bn'), label: L('уставный капитал, сум', 'ustav kapitali, so‘m', 'authorised capital, UZS') },
    { id: 'inv-kpi-2', value: L('912+', '912+', '912+'), label: L('акционеров', 'aksiyador', 'shareholders') },
    { id: 'inv-kpi-3', value: L('38,31 / 61,69%', '38,31 / 61,69%', '38.31 / 61.69%'), label: L('юрлица / физлица', 'yuridik / jismoniy shaxslar', 'legal entities / individuals') },
    { id: 'inv-kpi-4', value: L('B+ / B', 'B+ / B', 'B+ / B'), label: L('рейтинг S&P, «Стабильный»', 'S&P reytingi, «Barqaror»', 'S&P rating, “Stable”') },
    { id: 'inv-kpi-5', value: L('9', '9', '9'), label: L('членов Наблюдательного совета', 'Kuzatuv kengashi a’zolari', 'Supervisory Board members') },
    { id: 'inv-kpi-6', value: L('Пн–Пт 9–18', 'Du–Ju 9–18', 'Mon–Fri 9–18'), label: L('горячая линия для акционеров', 'aksiyadorlar uchun ishonch telefoni', 'shareholder hotline') },
  ],
  sectionsEyebrow: L('14 страниц в 6 группах', '6 guruhda 14 sahifa', '14 pages in 6 groups'),
  sectionsLead: L('Всё, что публикует банк для акционеров', 'Bank aksiyadorlar uchun e’lon qiladigan barcha ma’lumotlar', 'Everything the bank publishes for shareholders'),
  groupsEyebrow: L('Разделы для инвесторов', 'Investorlar uchun bo‘limlar', 'Investor sections'),
  groups: [
    {
      id: 'inv-group-fin',
      title: L('Финансовые результаты', 'Moliyaviy natijalar', 'Financial results'),
      cards: [
        card('finansovaya-otchetnost', 'doc',
          L('Финансовая отчётность и аудит', 'Moliyaviy hisobot va audit', 'Financial statements and audit'),
          L('Годовой аудит и промежуточная отчётность', 'Yillik audit va oraliq hisobotlar', 'Annual audit and interim statements')),
        card('otchety-emitenta', 'doc',
          L('Отчёты эмитента', 'Emitent hisobotlari', 'Issuer reports'),
          L('Годовые и квартальные отчёты', 'Yillik va choraklik hisobotlar', 'Annual and quarterly reports')),
      ],
    },
    {
      id: 'inv-group-cap',
      title: L('Акции и капитал', 'Aksiyalar va kapital', 'Shares and capital'),
      cards: [
        card('struktura-kapitala', 'chart',
          L('Структура капитала', 'Kapital tuzilmasi', 'Capital structure'),
          L('1 000,25 млрд сум, 912+ акционеров', '1 000,25 mlrd so‘m, 912+ aksiyador', 'UZS 1,000.25 bn, 912+ shareholders')),
        card('emissii-cennyh-bumag', 'doc',
          L('Эмиссии ценных бумаг', 'Qimmatli qog‘ozlar emissiyalari', 'Securities issues'),
          L('Акции, облигации, сертификаты', 'Aksiyalar, obligatsiyalar, sertifikatlar', 'Shares, bonds, certificates')),
        card('dividendy', 'percent',
          L('Дивиденды и распределение прибыли', 'Dividendlar va foydani taqsimlash', 'Dividends and profit distribution'),
          L('Дивиденды 2022–2024', '2022–2024-yillar dividendlari', 'Dividends 2022–2024')),
        card('vykup-akcij', 'wallet',
          L('Выкуп акций', 'Aksiyalarni qaytarib sotib olish', 'Share buyback'),
          L('Порядок приобретения акций', 'Aksiyalarni sotib olish tartibi', 'How shares are acquired')),
      ],
    },
    {
      id: 'inv-group-gov',
      title: L('Корпоративное управление', 'Korporativ boshqaruv', 'Corporate governance'),
      cards: [
        card('nabljudatelnyj-sovet', 'users',
          L('Наблюдательный совет', 'Kuzatuv kengashi', 'Supervisory Board'),
          L('9 членов совета', 'Kengashning 9 a’zosi', '9 board members')),
        card('affilirovannye-lica', 'bank',
          L('Аффилированные лица', 'Affillangan shaxslar', 'Affiliated persons'),
          L('Доли банка в обществах', 'Bankning jamiyatlardagi ulushlari', 'The bank’s stakes in companies')),
        card('korporativnye-dokumenty', 'doc',
          L('Корпоративные документы', 'Korporativ hujjatlar', 'Corporate documents'),
          L('11 внутренних положений', '11 ta ichki nizom', '11 internal regulations')),
        card('comply-or-explain', 'shield',
          L('Оценка Comply or Explain', 'Comply or Explain baholashi', 'Comply or Explain assessment'),
          L('Результаты оценки с 2020 года', '2020-yildan buyongi baholash natijalari', 'Assessment results since 2020')),
      ],
    },
    {
      id: 'inv-group-meet',
      title: L('Собрания и раскрытие информации', 'Yig‘ilishlar va axborotni oshkor qilish', 'Meetings and disclosure'),
      cards: [
        card('obshchie-sobraniya', 'calendar',
          L('Общие собрания акционеров', 'Aksiyadorlarning umumiy yig‘ilishlari', 'General shareholder meetings'),
          L('Годовые и внеочередные собрания', 'Yillik va navbatdan tashqari yig‘ilishlar', 'Annual and extraordinary meetings')),
        card('sushchestvennye-fakty', 'search',
          L('Существенные факты', 'Muhim faktlar', 'Material facts'),
          L('Реестр из 13 категорий', '13 toifadan iborat reyestr', 'A register of 13 categories')),
        card('analiticheskie-obzory', 'chart',
          L('Аналитические обзоры', 'Tahliliy sharhlar', 'Analytical reviews'),
          L('Материалы о результатах банка', 'Bank natijalari haqidagi materiallar', 'Materials on the bank’s results')),
        card('goryachaya-liniya', 'phone',
          L('Горячая линия и контакты', 'Ishonch telefoni va kontaktlar', 'Hotline and contacts'),
          L('+998 78 140-00-88', '+998 78 140-00-88', '+998 78 140-00-88')),
      ],
    },
  ],
  finEyebrow: L('Финансы', 'Moliya', 'Finance'),
  finTitle: L('Ключевые финансовые показатели', 'Asosiy moliyaviy ko‘rsatkichlar', 'Key financial indicators'),
  finLead: L(
    'Значения появятся после согласования с финансовым департаментом — с периодом и источником',
    'Qiymatlar moliya departamenti bilan kelishilgandan so‘ng — davr va manbasi bilan paydo bo‘ladi',
    'Values will appear once agreed with the finance department — with the period and source',
  ),
  finKpi: [
    { id: 'inv-fin-1', label: L('Активы', 'Aktivlar', 'Assets'), value: L('—', '—', '—') },
    { id: 'inv-fin-2', label: L('Капитал', 'Kapital', 'Capital'), value: L('—', '—', '—') },
    { id: 'inv-fin-3', label: L('Чистая прибыль', 'Sof foyda', 'Net profit'), value: L('—', '—', '—') },
    { id: 'inv-fin-4', label: L('Достаточность капитала', 'Kapital yetarliligi', 'Capital adequacy'), value: L('—', '—', '—') },
    { id: 'inv-fin-5', label: L('ROE / ROA', 'ROE / ROA', 'ROE / ROA'), value: L('—', '—', '—') },
  ],
  finSource: L('период · источник', 'davr · manba', 'period · source'),
  reportsEyebrow: L('PDF', 'PDF', 'PDF'),
  reportsTitle: L('Последняя отчётность', 'So‘nggi hisobotlar', 'Latest reports'),
  reportsAll: L('Все отчёты', 'Barcha hisobotlar', 'All reports'),
  reportsMore: L('Посмотреть PDF', 'PDF’ni ko‘rish', 'View PDF'),
  reports: [
    {
      id: 'inv-report-1',
      badge: L('6 месяцев 2026', '2026-yil 6 oyi', '6 months 2026'),
      title: L('Финансовый отчёт за 6 месяцев 2026 года', '2026-yil 6 oyi uchun moliyaviy hisobot', 'Financial report for 6 months of 2026'),
      meta: L('Промежуточная отчётность · RU · PDF, 4,15 MB', 'Oraliq hisobot · RU · PDF, 4,15 MB', 'Interim statements · RU · PDF, 4.15 MB'),
      href: '',
    },
    {
      id: 'inv-report-2',
      badge: L('9 месяцев 2026', '2026-yil 9 oyi', '9 months 2026'),
      title: L('Отчёт эмитента за 9 месяцев 2026', '2026-yil 9 oyi uchun emitent hisoboti', 'Issuer report for 9 months of 2026'),
      meta: L('Отчёт эмитента · RU · PDF, 120,16 KB', 'Emitent hisoboti · RU · PDF, 120,16 KB', 'Issuer report · RU · PDF, 120.16 KB'),
      href: '',
    },
    {
      id: 'inv-report-3',
      badge: L('2025 год', '2025-yil', '2025'),
      title: L('Отчёт независимых аудиторов за 2025 год', '2025-yil uchun mustaqil auditorlar hisoboti', 'Independent auditors’ report for 2025'),
      meta: L('Годовой аудит · RU · PDF, 3,16 MB', 'Yillik audit · RU · PDF, 3,16 MB', 'Annual audit · RU · PDF, 3.16 MB'),
      href: '',
    },
  ],
  capitalEyebrow: L('Акции и капитал', 'Aksiyalar va kapital', 'Shares and capital'),
  capitalTitle: L('Капитал и дивиденды', 'Kapital va dividendlar', 'Capital and dividends'),
  capitalPanel: L('Структура капитала', 'Kapital tuzilmasi', 'Capital structure'),
  capitalNote: L('Уставный капитал 1 000,25 млрд сум · 912+ акционеров', 'Ustav kapitali 1 000,25 mlrd so‘m · 912+ aksiyador', 'Authorised capital UZS 1,000.25 bn · 912+ shareholders'),
  capitalMore: L('Структура капитала', 'Kapital tuzilmasi', 'Capital structure'),
  dividendsPanel: L('Дивиденды по обыкновенным акциям', 'Oddiy aksiyalar bo‘yicha dividendlar', 'Dividends on ordinary shares'),
  dividendsLead: L('Начисленные и выплаченные, млн сум', 'Hisoblangan va to‘langan, mln so‘m', 'Accrued and paid, UZS mn'),
  dividendsMore: L('Дивиденды и распределение прибыли', 'Dividendlar va foydani taqsimlash', 'Dividends and profit distribution'),
  eventsEyebrow: L('Раскрытие информации', 'Axborotni oshkor qilish', 'Disclosure'),
  eventsTitle: L('События и раскрытие информации', 'Voqealar va axborotni oshkor qilish', 'Events and disclosure'),
  meetingsPanel: L('Собрания акционеров', 'Aksiyadorlar yig‘ilishlari', 'Shareholder meetings'),
  meetingsMore: L('Все собрания', 'Barcha yig‘ilishlar', 'All meetings'),
  disclosurePanel: L('Раскрытие информации', 'Axborotni oshkor qilish', 'Disclosure'),
  disclosureMore: L('Реестр существенных фактов', 'Muhim faktlar reyestri', 'Register of material facts'),
  hotlineEyebrow: L('Горячая линия для акционеров', 'Aksiyadorlar uchun ishonch telefoni', 'Shareholder hotline'),
  hotlineTitle: L('+998 78 140-00-88', '+998 78 140-00-88', '+998 78 140-00-88'),
  hotlineLead: L(
    'Пн–Пт, 09:00–18:00 · для акционеров и иностранных инвесторов. Управление ценных бумаг: +998 71 207-36-44 (внутр. 11473, 11475).',
    'Du–Ju, 09:00–18:00 · aksiyadorlar va xorijiy investorlar uchun. Qimmatli qog‘ozlar boshqarmasi: +998 71 207-36-44 (ichki 11473, 11475).',
    'Mon–Fri, 09:00–18:00 · for shareholders and foreign investors. Securities department: +998 71 207-36-44 (ext. 11473, 11475).',
  ),
  hotlineHref: 'tel:+998781400088',
  callCta: L('Позвонить', 'Qo‘ng‘iroq qilish', 'Call'),
  askCta: L('Задать вопрос', 'Savol berish', 'Ask a question'),
};

/* ------------------------------------------------------------------ section pages */

const filter = (id: string, tag: string, label: ReturnType<typeof L>) => ({ id, filter: tag, label });

export const INVESTORS_PAGE_TEXTS = {
  finReports: {
    title: L('Финансовая отчётность и аудит', 'Moliyaviy hisobot va audit', 'Financial statements and audit'),
    lead: L(
      'Документы на русском языке. Отчётный период и тип документа указаны на каждой карточке.',
      'Hujjatlar rus tilida. Hisobot davri va hujjat turi har bir kartochkada ko‘rsatilgan.',
      'Documents are in Russian. The reporting period and document type are shown on each card.',
    ),
    note: L(
      'Годовой отчёт независимых аудиторов и промежуточная отчётность за 6 месяцев — разные типы документов: полугодовая отчётность не является годовым аудитом.',
      'Mustaqil auditorlarning yillik hisoboti va 6 oylik oraliq hisobot — turli hujjat turlari: yarim yillik hisobot yillik audit hisoblanmaydi.',
      'The annual independent auditors’ report and the 6-month interim statements are different documents: half-year statements are not an annual audit.',
    ),
    filters: [
      filter('fin-f-all', '', L('Все', 'Barchasi', 'All')),
      filter('fin-f-annual', 'annual', L('Годовой аудит', 'Yillik audit', 'Annual audit')),
      filter('fin-f-interim', 'interim', L('Промежуточная · 6 месяцев', 'Oraliq · 6 oy', 'Interim · 6 months')),
      filter('fin-f-ru', '', L('RU', 'RU', 'RU')),
      filter('fin-f-en', 'en', L('EN', 'EN', 'EN')),
    ],
  },
  issuerReports: {
    title: L('Отчёты эмитента', 'Emitent hisobotlari', 'Issuer reports'),
    lead: L('Годовые и квартальные отчёты эмитента ценных бумаг, PDF.', 'Qimmatli qog‘ozlar emitentining yillik va choraklik hisobotlari, PDF.', 'Annual and quarterly reports of the securities issuer, PDF.'),
    tail: L(
      'Архив за 2020 год и ранее — перенести после сверки CMS. Двойные записи за I квартал 2023–2024 нужно проверить на дубли.',
      '2020-yil va undan oldingi arxiv — CMS solishtirilgandan so‘ng ko‘chiriladi. 2023–2024-yillar I chorak uchun takroriy yozuvlarni tekshirish kerak.',
      'The archive for 2020 and earlier will be moved after the CMS check. Q1 2023–2024 entries need to be checked for duplicates.',
    ),
    filters: [
      filter('iss-f-all', '', L('Все периоды', 'Barcha davrlar', 'All periods')),
      filter('iss-f-annual', 'annual', L('Годовой', 'Yillik', 'Annual')),
      filter('iss-f-9m', '9m', L('9 месяцев', '9 oy', '9 months')),
      filter('iss-f-half', 'half', L('Полугодие', 'Yarim yillik', 'Half-year')),
      filter('iss-f-q1', 'q1', L('I квартал', 'I chorak', 'Q1')),
    ],
  },
  comply: {
    title: L('Результаты оценки по годам', 'Yillar bo‘yicha baholash natijalari', 'Assessment results by year'),
    lead: L(
      'Для каждого года — результат Comply or Explain и заключение по оценке системы корпоративного управления.',
      'Har bir yil uchun — Comply or Explain natijasi va korporativ boshqaruv tizimini baholash bo‘yicha xulosa.',
      'For each year — the Comply or Explain result and the corporate governance assessment conclusion.',
    ),
    tail: L(
      'Документы за 2019 год и ранее — в архиве страницы, перенос после сверки.',
      '2019-yil va undan oldingi hujjatlar — sahifa arxivida, solishtirilgandan so‘ng ko‘chiriladi.',
      'Documents for 2019 and earlier are in the page archive and will be moved after the check.',
    ),
  },
  capital: {
    title: L('Акционерный капитал', 'Aksiyadorlik kapitali', 'Share capital'),
    lead: L(
      'Данные публичных страниц сайта. Дата среза уточняется у владельца контента.',
      'Saytning ochiq sahifalaridagi ma’lumotlar. Holat sanasi kontent egasi bilan aniqlanmoqda.',
      'Data from the site’s public pages. The cut-off date is being confirmed with the content owner.',
    ),
    donutValue: L('912+', '912+', '912+'),
    donutLabel: L('акционеров', 'aksiyador', 'shareholders'),
    splitNote: L(
      'Распределение долей между юридическими и физическими лицами по данным страницы «Структура капитала».',
      '«Kapital tuzilmasi» sahifasi ma’lumotlariga ko‘ra yuridik va jismoniy shaxslar o‘rtasidagi ulushlar taqsimoti.',
      'Split between legal entities and individuals, according to the “Capital structure” page.',
    ),
    over20Title: L('Владельцы свыше 20%', '20% dan ortiq ulush egalari', 'Holders of more than 20%'),
    over5Title: L('Владельцы свыше 5%', '5% dan ortiq ulush egalari', 'Holders of more than 5%'),
    over5Note: L(
      'Формулировку «свыше 5%» нужно согласовать с владельцем контента: в списке есть доля ровно 5,00%.',
      '«5% dan ortiq» iborasini kontent egasi bilan kelishish kerak: ro‘yxatda aynan 5,00% ulush bor.',
      'The wording “more than 5%” needs to be agreed with the content owner: the list includes a stake of exactly 5.00%.',
    ),
    colHolder: L('Акционер', 'Aksiyador', 'Shareholder'),
    colShare: L('Доля', 'Ulush', 'Stake'),
    colCount: L('Количество акций, шт.', 'Aksiyalar soni, dona', 'Number of shares'),
  },
  securities: {
    sharesTitle: L('Акции', 'Aksiyalar', 'Shares'),
    sharesLead: L('Проспекты эмиссий и решения о выпуске акций.', 'Emissiya prospektlari va aksiyalar chiqarish to‘g‘risidagi qarorlar.', 'Issue prospectuses and share issue decisions.'),
    bondsTitle: L('Корпоративные облигации', 'Korporativ obligatsiyalar', 'Corporate bonds'),
    bondsEmpty: L(
      'На странице облигаций нет карточек документов. Статус выпусков уточняется — нужна проверка архива CMS.',
      'Obligatsiyalar sahifasida hujjat kartochkalari yo‘q. Chiqarilishlar holati aniqlanmoqda — CMS arxivini tekshirish kerak.',
      'There are no document cards on the bonds page. The status of the issues is being confirmed — the CMS archive needs checking.',
    ),
    certificatesTitle: L('Депозитные сертификаты', 'Depozit sertifikatlari', 'Certificates of deposit'),
    certificatesEmpty: L(
      'На странице депозитных сертификатов нет карточек документов. Статус уточняется — нужна проверка архива CMS.',
      'Depozit sertifikatlari sahifasida hujjat kartochkalari yo‘q. Holati aniqlanmoqda — CMS arxivini tekshirish kerak.',
      'There are no document cards on the certificates of deposit page. The status is being confirmed — the CMS archive needs checking.',
    ),
    emptyTitle: L('Документы пока не опубликованы', 'Hujjatlar hali e’lon qilinmagan', 'No documents published yet'),
  },
  dividends: {
    title: L('Дивиденды 2022–2024', '2022–2024-yillar dividendlari', 'Dividends 2022–2024'),
    lead: L('Данные за 2025 год в таблице на сайте пока не опубликованы.', '2025-yil ma’lumotlari saytdagi jadvalda hali e’lon qilinmagan.', 'Data for 2025 has not yet been published in the table on the site.'),
    colIndicator: L('Показатель', 'Ko‘rsatkich', 'Indicator'),
    chartTitle: L('Дивиденды по обыкновенным акциям, млн сум', 'Oddiy aksiyalar bo‘yicha dividendlar, mln so‘m', 'Dividends on ordinary shares, UZS mn'),
    profitTitle: L('Распределение прибыли и дивидендная политика', 'Foydani taqsimlash va dividend siyosati', 'Profit distribution and dividend policy'),
    profitNote: L(
      'Более новые решения о распределении прибыли публикуются в материалах общих собраний и существенных фактах.',
      'Foydani taqsimlash bo‘yicha yangiroq qarorlar umumiy yig‘ilishlar materiallari va muhim faktlarda e’lon qilinadi.',
      'More recent profit distribution decisions are published in general meeting materials and material facts.',
    ),
    contactsTitle: L('Управление ценных бумаг', 'Qimmatli qog‘ozlar boshqarmasi', 'Securities department'),
    phones: [
      { id: 'div-phone-1', value: L('+998 78 140-00-88', '+998 78 140-00-88', '+998 78 140-00-88'), label: L('основной телефон', 'asosiy telefon', 'main phone') },
      { id: 'div-phone-2', value: L('+998 71 207-36-44', '+998 71 207-36-44', '+998 71 207-36-44'), label: L('внутр. 11473, 11475', 'ichki 11473, 11475', 'ext. 11473, 11475') },
    ],
  },
  buyback: {
    title: L('Порядок приобретения банком собственных акций', 'Bank tomonidan o‘z aksiyalarini sotib olish tartibi', 'How the bank acquires its own shares'),
    text: L(
      'Приобретение банком собственных акций проводится после предварительного согласия Центрального банка Республики Узбекистан и в соответствии с профильным законодательством.',
      'Bank o‘z aksiyalarini O‘zbekiston Respublikasi Markaziy bankining oldindan roziligi olingandan so‘ng va tegishli qonunchilikka muvofiq sotib oladi.',
      'The bank acquires its own shares after prior consent of the Central Bank of the Republic of Uzbekistan and in accordance with the relevant legislation.',
    ),
    steps: [
      {
        id: 'buyback-step-1',
        title: L('Согласие ЦБ РУз', 'O‘zR MB roziligi', 'CBU consent'),
        text: L('Предварительное согласие регулятора на приобретение акций.', 'Regulyatorning aksiyalarni sotib olishga oldindan roziligi.', 'Prior consent of the regulator to acquire the shares.'),
      },
      {
        id: 'buyback-step-2',
        title: L('Соответствие законодательству', 'Qonunchilikka muvofiqlik', 'Compliance with the law'),
        text: L('Сделка проводится по нормам профильного законодательства.', 'Bitim tegishli qonunchilik normalariga muvofiq amalga oshiriladi.', 'The transaction follows the relevant legislation.'),
      },
    ],
    emptyTitle: L('История сделок не публикуется', 'Bitimlar tarixi e’lon qilinmaydi', 'Transaction history is not published'),
    emptyText: L(
      'На странице описан порядок выкупа. Сведения о конкретных сделках раскрываются через существенные факты.',
      'Sahifada qaytarib sotib olish tartibi tavsiflangan. Aniq bitimlar haqidagi ma’lumotlar muhim faktlar orqali oshkor qilinadi.',
      'This page describes the buyback procedure. Details of specific transactions are disclosed through material facts.',
    ),
  },
  board: {
    title: L('Состав Наблюдательного совета', 'Kuzatuv kengashi tarkibi', 'Supervisory Board members'),
    lead: L('Срез данных: 22.05.2026. Фотографии членов совета — по согласованию.', 'Ma’lumotlar holati: 22.05.2026. Kengash a’zolarining suratlari — kelishuv bo‘yicha.', 'Data as of 22.05.2026. Photos of board members — subject to approval.'),
    chair: L('Председатель', 'Rais', 'Chair'),
    member: L('Член совета', 'Kengash a’zosi', 'Board member'),
  },
  affiliates: {
    title: L('Доли банка в обществах', 'Bankning jamiyatlardagi ulushlari', 'The bank’s stakes in companies'),
    lead: L(
      'Срез: 22.05.2026. Указана доля банка в уставном капитале обществ, а не их доля в банке.',
      'Holat: 22.05.2026. Jamiyatlarning bankdagi ulushi emas, balki bankning jamiyatlar ustav kapitalidagi ulushi ko‘rsatilgan.',
      'As of 22.05.2026. The bank’s stake in the companies’ authorised capital is shown, not their stake in the bank.',
    ),
    kindsTitle: L('Кто публикуется в перечне', 'Ro‘yxatda kimlar e’lon qilinadi', 'Who is listed'),
  },
  corporateDocs: {
    title: L('Внутренние положения', 'Ichki nizomlar', 'Internal regulations'),
    lead: L(
      'Документы корпоративного управления. Язык указан, если документ опубликован только на узбекском.',
      'Korporativ boshqaruv hujjatlari. Hujjat faqat o‘zbek tilida e’lon qilingan bo‘lsa, til ko‘rsatiladi.',
      'Corporate governance documents. The language is shown if a document is published in Uzbek only.',
    ),
    codeTitle: L('Кодекс корпоративного управления', 'Korporativ boshqaruv kodeksi', 'Corporate Governance Code'),
    codeLinkTitle: L('Следование Кодексу корпоративного управления', 'Korporativ boshqaruv kodeksiga rioya qilish', 'Compliance with the Corporate Governance Code'),
    codeLinkText: L(
      'Как банк соблюдает рекомендации Кодекса — отдельная страница раздела.',
      'Bank Kodeks tavsiyalariga qanday rioya qilishi — bo‘limning alohida sahifasi.',
      'How the bank follows the Code’s recommendations — a separate page of the section.',
    ),
  },
  meetings: {
    title: L('Собрания акционеров', 'Aksiyadorlar yig‘ilishlari', 'Shareholder meetings'),
    lead: L(
      'Объявления о годовых и внеочередных собраниях. Материалы, протоколы и итоги прикрепляются к карточке собрания.',
      'Yillik va navbatdan tashqari yig‘ilishlar haqidagi e’lonlar. Materiallar, bayonnomalar va natijalar yig‘ilish kartochkasiga biriktiriladi.',
      'Notices of annual and extraordinary meetings. Materials, minutes and results are attached to the meeting card.',
    ),
    filterAll: L('Все', 'Barchasi', 'All'),
    filterAnnual: L('Годовые', 'Yillik', 'Annual'),
    filterExtra: L('Внеочередные', 'Navbatdan tashqari', 'Extraordinary'),
    filterArchive: L('Архив', 'Arxiv', 'Archive'),
    annual: L('Годовое', 'Yillik', 'Annual'),
    extra: L('Внеочередное', 'Navbatdan tashqari', 'Extraordinary'),
    past: L('Прошедшее', 'O‘tgan', 'Past'),
    publishedLabel: L('Дата публикации', 'E’lon qilingan sana', 'Published'),
    cardNote: L('материалы, протокол и итоги — в карточке', 'materiallar, bayonnoma va natijalar — kartochkada', 'materials, minutes and results are in the card'),
    archiveNote: L(
      'Архив событий 2021, 2019, 2017 и более ранних лет. Поля карточки: дата публикации, дата и время собрания, тип, формат и место, дата закрытия реестра, повестка, материалы, форма голосования, протокол, итоги, статус.',
      '2021, 2019, 2017 va undan oldingi yillar voqealari arxivi. Kartochka maydonlari: e’lon sanasi, yig‘ilish sanasi va vaqti, turi, shakli va joyi, reyestr yopilish sanasi, kun tartibi, materiallar, ovoz berish shakli, bayonnoma, natijalar, holat.',
      'Archive of events from 2021, 2019, 2017 and earlier. Card fields: publication date, meeting date and time, type, format and venue, record date, agenda, materials, voting form, minutes, results, status.',
    ),
  },
  facts: {
    title: L('Реестр существенных фактов', 'Muhim faktlar reyestri', 'Register of material facts'),
    lead: L('Единый реестр событий с кодом, датой, типом и файлом.', 'Kod, sana, tur va fayl ko‘rsatilgan yagona voqealar reyestri.', 'A single register of events with code, date, type and file.'),
    search: L('Поиск по названию или коду факта', 'Fakt nomi yoki kodi bo‘yicha qidirish', 'Search by fact name or code'),
    filters: [
      { id: 'facts-f-1', text: L('Все годы', 'Barcha yillar', 'All years') },
      { id: 'facts-f-2', text: L('2026', '2026', '2026') },
      { id: 'facts-f-3', text: L('2025', '2025', '2025') },
      { id: 'facts-f-4', text: L('2024', '2024', '2024') },
      { id: 'facts-f-5', text: L('Акции', 'Aksiyalar', 'Shares') },
      { id: 'facts-f-6', text: L('Облигации', 'Obligatsiyalar', 'Bonds') },
    ],
    records: L('Записи', 'Yozuvlar', 'Records'),
  },
  analytics: {
    title: L('Обзоры', 'Sharhlar', 'Reviews'),
    imageStub: L('Заглушка изображения', 'Rasm o‘rni', 'Image placeholder'),
    coverCaption: L('Обложка обзора: итоги 2021 года', 'Sharh muqovasi: 2021-yil yakunlari', 'Review cover: 2021 results'),
    badge: L('Архив', 'Arxiv', 'Archive'),
    year: '2021',
    reviewTitle: L('2021 год — плодотворный год для Трастбанка', '2021-yil — Trastbank uchun samarali yil', '2021 — a productive year for Trustbank'),
    reviewText: L('Аналитический материал об итогах работы банка за 2021 год.', 'Bankning 2021-yildagi faoliyati yakunlari haqidagi tahliliy material.', 'An analytical review of the bank’s results for 2021.'),
    reviewHref: '',
    read: L('Читать обзор', 'Sharhni o‘qish', 'Read the review'),
    emptyTitle: L('Новые обзоры готовятся', 'Yangi sharhlar tayyorlanmoqda', 'New reviews are being prepared'),
    emptyText: L('Раздел будет пополняться регулярными материалами о результатах банка.', 'Bo‘lim bank natijalari haqidagi muntazam materiallar bilan to‘ldirib boriladi.', 'This section will be regularly updated with materials on the bank’s results.'),
  },
  hotline: {
    contactsTitle: L('Контакты для акционеров и инвесторов', 'Aksiyadorlar va investorlar uchun kontaktlar', 'Contacts for shareholders and investors'),
    hotlineLabel: L('Горячая линия', 'Ishonch telefoni', 'Hotline'),
    hotlinePhone: L('+998 78 140-00-88', '+998 78 140-00-88', '+998 78 140-00-88'),
    hotlineHours: L('Пн–Пт, 09:00–18:00 · для акционеров и иностранных инвесторов', 'Du–Ju, 09:00–18:00 · aksiyadorlar va xorijiy investorlar uchun', 'Mon–Fri, 09:00–18:00 · for shareholders and foreign investors'),
    securitiesLabel: L('Управление ценных бумаг', 'Qimmatli qog‘ozlar boshqarmasi', 'Securities department'),
    securitiesPhone: L('+998 71 207-36-44', '+998 71 207-36-44', '+998 71 207-36-44'),
    securitiesExt: L('Внутренние номера 11473, 11475', 'Ichki raqamlar 11473, 11475', 'Extensions 11473, 11475'),
    askTitle: L('Задать вопрос', 'Savol berish', 'Ask a question'),
    askLead: L('Форма обращения в управление ценных бумаг.', 'Qimmatli qog‘ozlar boshqarmasiga murojaat shakli.', 'Contact form of the securities department.'),
    nameLabel: L('ФИО', 'F.I.Sh.', 'Full name'),
    namePlaceholder: L('Иванов Иван', 'Aliyev Ali', 'John Smith'),
    phoneLabel: L('Телефон', 'Telefon', 'Phone'),
    emailLabel: L('E-mail', 'E-mail', 'E-mail'),
    subjectLabel: L('Тема', 'Mavzu', 'Subject'),
    subjectPlaceholder: L('Дивиденды', 'Dividendlar', 'Dividends'),
    messageLabel: L('Сообщение', 'Xabar', 'Message'),
    messagePlaceholder: L('Опишите вопрос', 'Savolingizni yozing', 'Describe your question'),
    submit: L('Отправить обращение', 'Murojaatni yuborish', 'Send'),
    sent: L(
      'Обращение принято к оформлению. Форма пока не подключена к серверу.',
      'Murojaat qabul qilindi. Shakl hali serverga ulanmagan.',
      'Your request has been accepted. The form is not yet connected to the server.',
    ),
    faqTitle: L('Частые вопросы', 'Ko‘p beriladigan savollar', 'Frequently asked questions'),
    faqLead: L('Ответы будут добавлены после юридического согласования.', 'Javoblar yuridik kelishuvdan so‘ng qo‘shiladi.', 'Answers will be added after legal approval.'),
    faqAnswer: L('Ответ будет добавлен после юридического согласования.', 'Javob yuridik kelishuvdan so‘ng qo‘shiladi.', 'The answer will be added after legal approval.'),
  },
};

/** Top-level keys added to the `investors` section; backfilled into stored documents on start. */
export const INVESTORS_TEXT_PARTS: Record<string, unknown> = {
  overview: INVESTORS_OVERVIEW,
  nav: INVESTORS_NAV,
  ui: INVESTORS_UI,
  pageTexts: INVESTORS_PAGE_TEXTS,
};
