/* eslint-disable */
/**
 * Seed of the corporate / informational pages (/biznes, /o-banke, /aktsioneram, /blanki, /obrashcheniya),
 * generated once from the landing's former static data by homepage/scripts/cms-stage3-seed.ts.
 * Text fields are { ru, uz, en }; ids, links, codes and numbers are plain.
 */
import { INVESTORS_TEXT_PARTS } from './default-investors-texts';

export const DEFAULT_BUSINESS: Record<string, unknown> = {
  "categories": [
    {
      "id": "financing",
      "label": {
        "ru": "Финансирование",
        "uz": "Moliyalashtirish",
        "en": "Financing"
      }
    },
    {
      "id": "payments",
      "label": {
        "ru": "Расчёты и платежи",
        "uz": "Hisob-kitob va to‘lovlar",
        "en": "Settlements & payments"
      }
    },
    {
      "id": "ved",
      "label": {
        "ru": "Международный бизнес",
        "uz": "Xalqaro biznes (TIF)",
        "en": "International business"
      }
    },
    {
      "id": "savings",
      "label": {
        "ru": "Сбережения и бумаги",
        "uz": "Jamg‘arma va qimmatli qog‘ozlar",
        "en": "Savings & securities"
      }
    },
    {
      "id": "services",
      "label": {
        "ru": "Онлайн-сервисы",
        "uz": "Onlayn xizmatlar",
        "en": "Online services"
      }
    }
  ],
  "products": [
    {
      "id": "corp-rko",
      "slug": "rko",
      "category": "payments",
      "badge": {
        "ru": "РКО",
        "uz": "HKK",
        "en": "Cash management"
      },
      "title": {
        "ru": "Расчётно-кассовое обслуживание",
        "uz": "Hisob-kassa xizmati",
        "en": "Cash and settlement services"
      },
      "description": {
        "ru": "Открытие и ведение счетов в национальной и иностранной валютах, инкассация, приём/выдача наличных и быстрые безналичные расчёты.",
        "uz": "Milliy va xorijiy valyutada hisobvaraqlar ochish va yuritish, inkassatsiya, naqd pul qabul qilish/berish va tezkor naqdsiz hisob-kitoblar.",
        "en": "Opening and maintaining accounts in national and foreign currencies, cash collection, cash deposits/withdrawals and fast cashless settlements."
      },
      "rateLabel": {
        "ru": "UZS / FX",
        "uz": "",
        "en": ""
      },
      "termLabel": {
        "ru": "7 тарифных планов",
        "uz": "7 ta tarif rejasi",
        "en": "7 tariff plans"
      },
      "href": "/biznes/rko"
    },
    {
      "id": "corp-capital-house",
      "slug": "capital-house",
      "category": "financing",
      "badge": {
        "ru": "Кредит",
        "uz": "Kredit",
        "en": "Loan"
      },
      "title": {
        "ru": "Кредит «Capital house»",
        "uz": "«Capital house» krediti",
        "en": "«Capital house» loan"
      },
      "description": {
        "ru": "Приобретение жилой и нежилой недвижимости для бизнеса. Льготный период по основному долгу до 12 месяцев.",
        "uz": "Biznes uchun turar va noturar ko‘chmas mulk xarid qilish. Asosiy qarz bo‘yicha imtiyozli davr 12 oygacha.",
        "en": "Purchase of residential and commercial real estate for business. Grace period on the principal of up to 12 months."
      },
      "rateLabel": {
        "ru": "21% – 24% годовых",
        "uz": "yillik 21% – 24%",
        "en": "21% – 24% per annum"
      },
      "termLabel": {
        "ru": "До 10 млрд сум · до 60 мес.",
        "uz": "10 mlrd so‘mgacha · 60 oygacha",
        "en": "Up to UZS 10 bn · up to 60 months"
      },
      "href": "/biznes/capital-house"
    },
    {
      "id": "corp-express",
      "slug": "express",
      "category": "financing",
      "badge": {
        "ru": "Кредит",
        "uz": "Kredit",
        "en": "Loan"
      },
      "title": {
        "ru": "Кредит «Экспресс»",
        "uz": "«Ekspress» krediti",
        "en": "«Express» loan"
      },
      "description": {
        "ru": "Пополнение оборотных средств (в т.ч. наличными до 5 млрд сум) и финансирование инвестиционных проектов для новых клиентов.",
        "uz": "Yangi mijozlar uchun aylanma mablag‘larni to‘ldirish (jumladan 5 mlrd so‘mgacha naqd pulda) va investitsiya loyihalarini moliyalashtirish.",
        "en": "Working capital (including up to UZS 5 bn in cash) and investment project financing for new clients."
      },
      "rateLabel": {
        "ru": "От 21% – 22% годовых",
        "uz": "yillik 21% – 22% dan",
        "en": "From 21% – 22% per annum"
      },
      "termLabel": {
        "ru": "До 10 млрд сум · до 60 мес.",
        "uz": "10 mlrd so‘mgacha · 60 oygacha",
        "en": "Up to UZS 10 bn · up to 60 months"
      },
      "href": "/biznes/express"
    },
    {
      "id": "corp-partner",
      "slug": "partnyer-biznesa",
      "category": "financing",
      "badge": {
        "ru": "Малый бизнес и ИП",
        "uz": "Kichik biznes va YaTT",
        "en": "Small business & sole traders"
      },
      "title": {
        "ru": "Кредит «ПАРТНЁР БИЗНЕСА»",
        "uz": "«BIZNES HAMKORI» krediti",
        "en": "«BUSINESS PARTNER» loan"
      },
      "description": {
        "ru": "Кредит на любые цели развития бизнеса (в т.ч. наличными). Доступен клиентам с первичным и вторичным счётом.",
        "uz": "Biznesni rivojlantirishning har qanday maqsadlari uchun kredit (jumladan naqd pulda). Asosiy va ikkilamchi hisobvaraqqa ega mijozlar uchun.",
        "en": "A loan for any business development purpose (cash available). For clients with a primary or secondary account."
      },
      "rateLabel": {
        "ru": "20% – 23% годовых",
        "uz": "yillik 20% – 23%",
        "en": "20% – 23% per annum"
      },
      "termLabel": {
        "ru": "До 3 млрд сум · до 36 мес.",
        "uz": "3 mlrd so‘mgacha · 36 oygacha",
        "en": "Up to UZS 3 bn · up to 36 months"
      },
      "href": "/biznes/partnyer-biznesa"
    },
    {
      "id": "corp-business-mortgage",
      "slug": "biznes-ipoteka",
      "category": "financing",
      "badge": {
        "ru": "Бизнес-ипотека",
        "uz": "Biznes ipoteka",
        "en": "Business mortgage"
      },
      "title": {
        "ru": "Кредит «БИЗНЕС ИПОТЕКА»",
        "uz": "«BIZNES IPOTEKA» krediti",
        "en": "«BUSINESS MORTGAGE» loan"
      },
      "description": {
        "ru": "Приобретение нежилых зданий и коммерческой недвижимости. Собственное участие клиента от 15%.",
        "uz": "Noturar binolar va tijorat ko‘chmas mulkini xarid qilish. Mijozning o‘z ulushi 15% dan.",
        "en": "Purchase of non-residential buildings and commercial real estate. Client contribution from 15%."
      },
      "rateLabel": {
        "ru": "20% – 24% годовых",
        "uz": "yillik 20% – 24%",
        "en": "20% – 24% per annum"
      },
      "termLabel": {
        "ru": "До 3 млрд сум · до 60 мес.",
        "uz": "3 mlrd so‘mgacha · 60 oygacha",
        "en": "Up to UZS 3 bn · up to 60 months"
      },
      "href": "/biznes/biznes-ipoteka"
    },
    {
      "id": "corp-refinance",
      "slug": "refinans",
      "category": "financing",
      "badge": {
        "ru": "Рефинансирование",
        "uz": "Qayta moliyalashtirish",
        "en": "Refinancing"
      },
      "title": {
        "ru": "Кредит «Рефинанс»",
        "uz": "«Refinans» krediti",
        "en": "«Refinance» loan"
      },
      "description": {
        "ru": "Приобретение остатка действующей кредитной задолженности с возможностью продления льготного периода до 12 месяцев.",
        "uz": "Amaldagi kredit qarzi qoldig‘ini sotib olish, imtiyozli davrni 12 oygacha uzaytirish imkoniyati bilan.",
        "en": "Buyout of the outstanding balance of an existing loan with an option to extend the grace period up to 12 months."
      },
      "rateLabel": {
        "ru": "От 20% – 22% годовых",
        "uz": "yillik 20% – 22% dan",
        "en": "From 20% – 22% per annum"
      },
      "termLabel": {
        "ru": "До 10 млрд сум",
        "uz": "10 mlrd so‘mgacha",
        "en": "Up to UZS 10 bn"
      },
      "href": "/biznes/refinans"
    },
    {
      "id": "corp-yangi-uzbekiston",
      "slug": "yangi-uzbekiston",
      "category": "financing",
      "badge": {
        "ru": "Строительство",
        "uz": "Qurilish",
        "en": "Construction"
      },
      "title": {
        "ru": "Кредит для массивов «Янги Узбекистон»",
        "uz": "«Yangi O‘zbekiston» massivlari uchun kredit",
        "en": "Loan for «Yangi Uzbekiston» housing estates"
      },
      "description": {
        "ru": "Финансирование подрядных организаций на строительство многоквартирных жилых домов. Льготный период до 12 мес.",
        "uz": "Ko‘p kvartirali uylar quruvchi pudratchi tashkilotlarni moliyalashtirish. Imtiyozli davr 12 oygacha.",
        "en": "Financing for contractors building apartment blocks. Grace period up to 12 months."
      },
      "rateLabel": {
        "ru": "Ставка ЦБ + 2%",
        "uz": "MB stavkasi + 2%",
        "en": "CBU rate + 2%"
      },
      "termLabel": {
        "ru": "До 24 мес. · доля от 25%",
        "uz": "24 oygacha · ulush 25% dan",
        "en": "Up to 24 months · contribution from 25%"
      },
      "href": "/zayavki?tab=business"
    },
    {
      "id": "corp-prestij-avto",
      "slug": "prestij-avto",
      "category": "financing",
      "badge": {
        "ru": "Авто для бизнеса",
        "uz": "Biznes uchun avto",
        "en": "Vehicles for business"
      },
      "title": {
        "ru": "PRESTIJ AVTO и AVTO START",
        "uz": "PRESTIJ AVTO va AVTO START",
        "en": "PRESTIJ AVTO and AVTO START"
      },
      "description": {
        "ru": "Приобретение легковых (M1), грузовых и пассажирских (M2, >8 мест) автомобилей не старше 1 года на первичном и вторичном рынке.",
        "uz": "Birlamchi va ikkilamchi bozorda 1 yildan oshmagan yengil (M1), yuk va yo‘lovchi (M2, 8 o‘rindan ortiq) avtomobillarini xarid qilish.",
        "en": "Purchase of passenger (M1), cargo and passenger (M2, >8 seats) vehicles up to 1 year old on the primary and secondary market."
      },
      "rateLabel": {
        "ru": "По условиям банка",
        "uz": "Bank shartlari bo‘yicha",
        "en": "On the bank's terms"
      },
      "termLabel": {
        "ru": "Первичный / вторичный рынок",
        "uz": "Birlamchi / ikkilamchi bozor",
        "en": "Primary / secondary market"
      },
      "href": "/zayavki?tab=business"
    },
    {
      "id": "corp-ipoteka-uslug",
      "slug": "ipoteka-uslug",
      "category": "financing",
      "badge": {
        "ru": "Сфера услуг",
        "uz": "Xizmat ko‘rsatish sohasi",
        "en": "Services sector"
      },
      "title": {
        "ru": "Кредит «Ипотека услуг»",
        "uz": "«Xizmatlar ipotekasi» krediti",
        "en": "«Services mortgage» loan"
      },
      "description": {
        "ru": "Приобретение зданий и оборудования для развития предприятий сферы услуг. Льготный период до 6 месяцев.",
        "uz": "Xizmat ko‘rsatish korxonalarini rivojlantirish uchun bino va uskunalar xarid qilish. Imtiyozli davr 6 oygacha.",
        "en": "Purchase of buildings and equipment for service-sector businesses. Grace period up to 6 months."
      },
      "rateLabel": {
        "ru": "От 26% годовых",
        "uz": "yillik 26% dan",
        "en": "From 26% per annum"
      },
      "termLabel": {
        "ru": "До 500 млн сум · до 36 мес.",
        "uz": "500 mln so‘mgacha · 36 oygacha",
        "en": "Up to UZS 500 m · up to 36 months"
      },
      "href": "/zayavki?tab=business"
    },
    {
      "id": "corp-green-finance",
      "slug": "zelenoe-finansirovanie",
      "category": "financing",
      "badge": {
        "ru": "Зелёное финансирование",
        "uz": "Yashil moliyalashtirish",
        "en": "Green financing"
      },
      "title": {
        "ru": "Продукт «Зелёное финансирование»",
        "uz": "«Yashil moliyalashtirish» mahsuloti",
        "en": "«Green financing» product"
      },
      "description": {
        "ru": "Финансирование покупки и установки сертифицированных солнечных панелей и оборудования возобновляемой энергии.",
        "uz": "Sertifikatlangan quyosh panellari va qayta tiklanuvchi energiya uskunalarini xarid qilish va o‘rnatishni moliyalashtirish.",
        "en": "Financing the purchase and installation of certified solar panels and renewable energy equipment."
      },
      "rateLabel": {
        "ru": "Базовая ставка ЦБ",
        "uz": "MB asosiy stavkasi",
        "en": "CBU base rate"
      },
      "termLabel": {
        "ru": "До 1 000 БРВ · до 60 мес.",
        "uz": "1 000 BHMgacha · 60 oygacha",
        "en": "Up to 1,000 BCA · up to 60 months"
      },
      "href": "/zayavki?tab=business"
    },
    {
      "id": "corp-foreign-lines",
      "slug": "inostrannye-linii",
      "category": "financing",
      "badge": {
        "ru": "Международные линии",
        "uz": "Xalqaro liniyalar",
        "en": "International lines"
      },
      "title": {
        "ru": "Иностранные кредитные линии",
        "uz": "Xorijiy kredit liniyalari",
        "en": "Foreign credit lines"
      },
      "description": {
        "ru": "Финансирование через линии зарубежных банков: ICD / ITFC (Саудовская Аравия) и Raiffeisen Bank (Австрия).",
        "uz": "Xorijiy banklar liniyalari orqali moliyalashtirish: ICD / ITFC (Saudiya Arabistoni) va Raiffeisen Bank (Avstriya).",
        "en": "Financing through foreign bank lines: ICD / ITFC (Saudi Arabia) and Raiffeisen Bank (Austria)."
      },
      "rateLabel": {
        "ru": "По условиям линии",
        "uz": "Liniya shartlari bo‘yicha",
        "en": "On the credit line's terms"
      },
      "termLabel": {
        "ru": "Инвестиции и оборот",
        "uz": "Investitsiya va aylanma",
        "en": "Investment & working capital"
      },
      "href": "/zayavki?tab=business"
    },
    {
      "id": "corp-textile-tourism",
      "slug": "otraslevye-kredity",
      "category": "financing",
      "badge": {
        "ru": "Отраслевые программы",
        "uz": "Tarmoq dasturlari",
        "en": "Industry programmes"
      },
      "title": {
        "ru": "Кредиты для текстиля, туризма и экспорта",
        "uz": "To‘qimachilik, turizm va eksport uchun kreditlar",
        "en": "Loans for textiles, tourism and exports"
      },
      "description": {
        "ru": "Револьверное кредитование текстильных предприятий (24%, до 24 мес.), проекты в сфере туризма (до 36 мес.) и поддержка экспортёров.",
        "uz": "To‘qimachilik korxonalarini revolver kreditlash (24%, 24 oygacha), turizm loyihalari (36 oygacha) va eksportchilarni qo‘llab-quvvatlash.",
        "en": "Revolving loans for textile companies (24%, up to 24 months), tourism projects (up to 36 months) and support for exporters."
      },
      "rateLabel": {
        "ru": "От 24% годовых",
        "uz": "yillik 24% dan",
        "en": "From 24% per annum"
      },
      "termLabel": {
        "ru": "До 24–36 мес.",
        "uz": "24–36 oygacha",
        "en": "Up to 24–36 months"
      },
      "href": "/zayavki?tab=business"
    },
    {
      "id": "corp-microcredit-jobs",
      "slug": "mikrokredit-rabochiye-mesta",
      "category": "financing",
      "badge": {
        "ru": "Микрокредитование",
        "uz": "Mikrokreditlash",
        "en": "Microcredit"
      },
      "title": {
        "ru": "Развитие бизнеса и новые рабочие места",
        "uz": "Biznesni rivojlantirish va yangi ish o‘rinlari",
        "en": "Business growth and new jobs"
      },
      "description": {
        "ru": "Льготный микрокредит до 100 млн сум (22% при создании ≥5 рабочих мест, 24% базово) и корпоративная линия до 1 млрд сум.",
        "uz": "100 mln so‘mgacha imtiyozli mikrokredit (≥5 ish o‘rni yaratilganda 22%, asosiy 24%) va 1 mlrd so‘mgacha korporativ liniya.",
        "en": "Preferential microloan up to UZS 100 m (22% when ≥5 jobs are created, 24% base) and a corporate line up to UZS 1 bn."
      },
      "rateLabel": {
        "ru": "От 22% – 24%",
        "uz": "22% – 24% dan",
        "en": "From 22% – 24%"
      },
      "termLabel": {
        "ru": "До 100 млн / 1 млрд сум",
        "uz": "100 mln / 1 mlrd so‘mgacha",
        "en": "Up to UZS 100 m / 1 bn"
      },
      "href": "/zayavki?tab=business"
    },
    {
      "id": "corp-leasing",
      "slug": "lizing",
      "category": "financing",
      "badge": {
        "ru": "Лизинг",
        "uz": "Lizing",
        "en": "Leasing"
      },
      "title": {
        "ru": "Финансовый лизинг",
        "uz": "Moliyaviy lizing",
        "en": "Financial leasing"
      },
      "description": {
        "ru": "Приобретение оборудования, спецтехники, автотранспорта и зданий для предпринимательской деятельности.",
        "uz": "Tadbirkorlik faoliyati uchun uskunalar, maxsus texnika, avtotransport va binolar xarid qilish.",
        "en": "Purchase of equipment, special machinery, vehicles and buildings for business activities."
      },
      "rateLabel": {
        "ru": "До 24% годовых",
        "uz": "yillik 24% gacha",
        "en": "Up to 24% per annum"
      },
      "termLabel": {
        "ru": "Свыше 12 мес. · аванс 30%",
        "uz": "12 oydan ortiq · avans 30%",
        "en": "Over 12 months · 30% advance"
      },
      "href": "/biznes/lizing"
    },
    {
      "id": "corp-factoring",
      "slug": "faktoring",
      "category": "financing",
      "badge": {
        "ru": "Факторинг",
        "uz": "Faktoring",
        "en": "Factoring"
      },
      "title": {
        "ru": "Факторинговые услуги",
        "uz": "Faktoring xizmatlari",
        "en": "Factoring services"
      },
      "description": {
        "ru": "Финансирование под уступку денежного требования в сумах и инвалюте без залога для клиентов банка.",
        "uz": "Bank mijozlari uchun pul talabini o‘tkazish evaziga so‘m va xorijiy valyutada garovsiz moliyalashtirish.",
        "en": "Collateral-free financing against assignment of receivables in UZS and foreign currency for bank clients."
      },
      "rateLabel": {
        "ru": "Дисконт 1,5% – 10%",
        "uz": "Diskont 1,5% – 10%",
        "en": "Discount 1.5% – 10%"
      },
      "termLabel": {
        "ru": "До 90 дней",
        "uz": "90 kungacha",
        "en": "Up to 90 days"
      },
      "href": "/biznes/faktoring"
    },
    {
      "id": "corp-guarantees",
      "slug": "garantii",
      "category": "financing",
      "badge": {
        "ru": "Гарантии",
        "uz": "Kafolatlar",
        "en": "Guarantees"
      },
      "title": {
        "ru": "Банковские гарантии и поручительства",
        "uz": "Bank kafolatlari va kafilliklar",
        "en": "Bank guarantees and sureties"
      },
      "description": {
        "ru": "Тендерные гарантии, гарантии исполнения контрактов и возврата аванса для надёжного партнёрства.",
        "uz": "Ishonchli hamkorlik uchun tender kafolatlari, shartnoma ijrosi va avansni qaytarish kafolatlari.",
        "en": "Tender, performance and advance payment guarantees for reliable partnerships."
      },
      "rateLabel": {
        "ru": "По тарифу банка",
        "uz": "Bank tarifi bo‘yicha",
        "en": "Per the bank's tariff"
      },
      "termLabel": {
        "ru": "До 2 лет",
        "uz": "2 yilgacha",
        "en": "Up to 2 years"
      },
      "href": "/biznes/garantii"
    },
    {
      "id": "corp-ved",
      "slug": "ved",
      "category": "ved",
      "badge": {
        "ru": "ВЭД",
        "uz": "TIF",
        "en": "Foreign trade"
      },
      "title": {
        "ru": "Экспортно-импортные операции",
        "uz": "Eksport-import operatsiyalari",
        "en": "Export and import operations"
      },
      "description": {
        "ru": "Обслуживание внешнеторговых контрактов, валютные расчёты, аккредитивы, SWIFT GPI и консультации по валютному контролю.",
        "uz": "Tashqi savdo shartnomalariga xizmat ko‘rsatish, valyuta hisob-kitoblari, akkreditivlar, SWIFT GPI va valyuta nazorati bo‘yicha maslahatlar.",
        "en": "Foreign trade contract servicing, currency settlements, letters of credit, SWIFT GPI and currency control advice."
      },
      "rateLabel": {
        "ru": "Полный цикл ВЭД",
        "uz": "TIFning to‘liq sikli",
        "en": "Full foreign-trade cycle"
      },
      "termLabel": {
        "ru": "Все филиалы банка",
        "uz": "Bankning barcha filiallari",
        "en": "All bank branches"
      },
      "href": "/biznes/ved"
    },
    {
      "id": "corp-terminals",
      "slug": "terminaly",
      "category": "payments",
      "badge": {
        "ru": "Эквайринг",
        "uz": "Ekvayring",
        "en": "Acquiring"
      },
      "title": {
        "ru": "Платежные (торговые) терминалы",
        "uz": "To‘lov (savdo) terminallari",
        "en": "Payment (POS) terminals"
      },
      "description": {
        "ru": "Приём безналичных платежей по картам Uzcard, Humo, Visa и MasterCard в торговых точках.",
        "uz": "Savdo nuqtalarida Uzcard, Humo, Visa va MasterCard kartalari orqali naqdsiz to‘lovlarni qabul qilish.",
        "en": "Accept cashless Uzcard, Humo, Visa and MasterCard payments at points of sale."
      },
      "rateLabel": {
        "ru": "Быстрое зачисление",
        "uz": "Tezkor kirim",
        "en": "Fast crediting"
      },
      "termLabel": {
        "ru": "Поддержка 24/7",
        "uz": "24/7 qo‘llab-quvvatlash",
        "en": "24/7 support"
      },
      "href": "/biznes/terminaly"
    },
    {
      "id": "corp-payroll",
      "slug": "zarplatnyj-proekt",
      "category": "payments",
      "badge": {
        "ru": "Зарплата",
        "uz": "Ish haqi",
        "en": "Payroll"
      },
      "title": {
        "ru": "Зарплатный проект",
        "uz": "Ish haqi loyihasi",
        "en": "Payroll project"
      },
      "description": {
        "ru": "Выплата зарплаты и отпускных на карты сотрудников, снижение кассовых издержек и овердрафт сотрудникам до 3х ЗП.",
        "uz": "Xodimlar kartalariga ish haqi va ta’til pullarini o‘tkazish, kassa xarajatlarini kamaytirish va xodimlarga 3 oylik ish haqigacha overdraft.",
        "en": "Salary and vacation pay to employees' cards, lower cash handling costs and employee overdraft up to 3 salaries."
      },
      "rateLabel": {
        "ru": "Овердрафт 24%",
        "uz": "Overdraft 24%",
        "en": "Overdraft 24%"
      },
      "termLabel": {
        "ru": "Реестровое зачисление",
        "uz": "Reyestr bo‘yicha kirim",
        "en": "Payroll register crediting"
      },
      "href": "/biznes/zarplatnyj-proekt"
    },
    {
      "id": "corp-deposits",
      "slug": "depozity",
      "category": "savings",
      "badge": {
        "ru": "Депозиты",
        "uz": "Depozitlar",
        "en": "Deposits"
      },
      "title": {
        "ru": "Депозитные операции юрлиц",
        "uz": "Yuridik shaxslar depozit operatsiyalari",
        "en": "Corporate deposit operations"
      },
      "description": {
        "ru": "Срочные и сберегательные депозиты для юридических лиц с доходом даже при досрочном востребовании. Тел. казначейства: (+998 71) 207-62-73.",
        "uz": "Yuridik shaxslar uchun muddatli va jamg‘arma depozitlari — muddatidan oldin talab qilinganda ham daromad bilan. G‘aznachilik tel.: (+998 71) 207-62-73.",
        "en": "Term and savings deposits for legal entities that earn interest even on early withdrawal. Treasury: (+998 71) 207-62-73."
      },
      "rateLabel": {
        "ru": "Гибкие ставки",
        "uz": "Moslashuvchan stavkalar",
        "en": "Flexible rates"
      },
      "termLabel": {
        "ru": "Индивидуальные сроки",
        "uz": "Individual muddatlar",
        "en": "Individual terms"
      },
      "href": "/vklady"
    },
    {
      "id": "corp-securities",
      "slug": "tsennye-bumagi",
      "category": "savings",
      "badge": {
        "ru": "РФБ «Тошкент» · TRSB",
        "uz": "«Toshkent» RFB · TRSB",
        "en": "Tashkent RSE · TRSB"
      },
      "title": {
        "ru": "Операции с ценными бумагами",
        "uz": "Qimmatli qog‘ozlar bilan operatsiyalar",
        "en": "Securities operations"
      },
      "description": {
        "ru": "Акции, корпоративные облигации, депозитные и сберегательные сертификаты. Листинг РФБ «Тошкент» категории «А».",
        "uz": "Aksiyalar, korporativ obligatsiyalar, depozit va jamg‘arma sertifikatlari. «Toshkent» RFB «A» toifali listingi.",
        "en": "Shares, corporate bonds, deposit and savings certificates. Category «A» listing on the Tashkent Stock Exchange."
      },
      "rateLabel": {
        "ru": "Ликвидные активы",
        "uz": "Likvid aktivlar",
        "en": "Liquid assets"
      },
      "termLabel": {
        "ru": "Эмиссия и инвестиции",
        "uz": "Emissiya va investitsiyalar",
        "en": "Issuance and investment"
      },
      "href": "/biznes/tsennye-bumagi"
    },
    {
      "id": "corp-dbo",
      "slug": "dbo",
      "category": "services",
      "badge": {
        "ru": "Trust Bank Business",
        "uz": "",
        "en": ""
      },
      "title": {
        "ru": "Trust Bank Business и Интернет-банк",
        "uz": "Trust Bank Business va Internet-bank",
        "en": "Trust Bank Business and Internet Bank"
      },
      "description": {
        "ru": "Платёжные поручения, выписки, платежи в бюджет, мониторинг курсов валют и шаблоны из интернет-банка 24/7.",
        "uz": "To‘lov topshiriqnomalari, ko‘chirmalar, byudjetga to‘lovlar, valyuta kurslari monitoringi va internet-bank shablonlari 24/7.",
        "en": "Payment orders, statements, budget payments, exchange-rate monitoring and internet-bank templates 24/7."
      },
      "rateLabel": {
        "ru": "Онлайн 24/7",
        "uz": "Onlayn 24/7",
        "en": "Online 24/7"
      },
      "termLabel": {
        "ru": "iOS / Android / Web",
        "uz": "",
        "en": ""
      },
      "href": "/servisy"
    }
  ],
  "cards": [
    {
      "id": "corp-card-uzcard",
      "badge": {
        "ru": "Национальная валюта",
        "uz": "Milliy valyuta",
        "en": "National currency"
      },
      "title": {
        "ru": "Корпоративная пластиковая карта",
        "uz": "Korporativ plastik karta",
        "en": "Corporate card"
      },
      "subtitle": {
        "ru": "С вами на каждом шагу. Оплачивайте корпоративной картой командировочные, хозяйственные и представительские нужды компании.",
        "uz": "Har qadamda siz bilan. Kompaniyaning xizmat safari, xo‘jalik va vakillik xarajatlarini korporativ karta bilan to‘lang.",
        "en": "With you every step of the way. Pay the company's travel, operating and hospitality expenses with a corporate card."
      },
      "orderHref": "/zayavki?tab=card",
      "detailHref": "/karty"
    },
    {
      "id": "corp-card-visa",
      "badge": {
        "ru": "Международная",
        "uz": "Xalqaro",
        "en": "International"
      },
      "title": {
        "ru": "Visa Business",
        "uz": "",
        "en": ""
      },
      "subtitle": {
        "ru": "Современный, надёжный и удобный способ оплаты товаров и услуг по всему миру в деловых поездках и онлайн.",
        "uz": "Xizmat safarlarida va onlayn tarzda butun dunyo bo‘ylab tovar va xizmatlar uchun zamonaviy, ishonchli va qulay to‘lov usuli.",
        "en": "A modern, reliable and convenient way to pay for goods and services worldwide on business trips and online."
      },
      "orderHref": "/zayavki?tab=card",
      "detailHref": "/karty"
    },
    {
      "id": "corp-card-payroll",
      "badge": {
        "ru": "Зарплатный проект",
        "uz": "Ish haqi loyihasi",
        "en": "Payroll project"
      },
      "title": {
        "ru": "Зарплатные пластиковые карты",
        "uz": "Ish haqi plastik kartalari",
        "en": "Payroll cards"
      },
      "subtitle": {
        "ru": "Быстрое зачисление заработной платы и отпускных сотрудникам вашей компании с доступом к Trastpay и овердрафту.",
        "uz": "Kompaniyangiz xodimlariga ish haqi va ta’til pullarini tezkor o‘tkazish, Trastpay va overdraftdan foydalanish imkoniyati bilan.",
        "en": "Fast salary and vacation pay for your employees with access to Trastpay and an overdraft."
      },
      "orderHref": "/zayavki?tab=business",
      "detailHref": "/biznes/zarplatnyj-proekt"
    }
  ],
  "onlineFeatures": [
    {
      "id": "feature-1",
      "text": {
        "ru": "Отправлять платёжные поручения онлайн",
        "uz": "To‘lov topshiriqnomalarini onlayn yuborish",
        "en": "Send payment orders online"
      }
    },
    {
      "id": "feature-2",
      "text": {
        "ru": "Формировать выписки по счетам в любой момент",
        "uz": "Istalgan vaqtda hisobvaraq ko‘chirmalarini shakllantirish",
        "en": "Generate account statements at any time"
      }
    },
    {
      "id": "feature-3",
      "text": {
        "ru": "Проводить платежи в бюджет без посещения офиса",
        "uz": "Ofisga bormasdan byudjetga to‘lovlarni amalga oshirish",
        "en": "Make budget payments without visiting an office"
      }
    },
    {
      "id": "feature-4",
      "text": {
        "ru": "Следить за актуальными изменениями курса валют",
        "uz": "Valyuta kursidagi o‘zgarishlarni kuzatib borish",
        "en": "Track exchange-rate changes"
      }
    },
    {
      "id": "feature-5",
      "text": {
        "ru": "Круглосуточный доступ к операциям по счетам",
        "uz": "Hisobvaraq operatsiyalariga kecha-kunduz kirish",
        "en": "Round-the-clock access to account operations"
      }
    },
    {
      "id": "feature-6",
      "text": {
        "ru": "Оплачивать по шаблонам, созданным в интернет-банке",
        "uz": "Internet-bankda yaratilgan shablonlar bo‘yicha to‘lash",
        "en": "Pay using templates created in the internet bank"
      }
    }
  ],
  "tariffPlans": [
    {
      "id": "standart",
      "name": {
        "ru": "Тарифный план «Standart»",
        "uz": "«Standart» tarif rejasi",
        "en": "«Standart» tariff plan"
      },
      "badge": {
        "ru": "Базовый",
        "uz": "Asosiy",
        "en": "Basic"
      },
      "description": {
        "ru": "Оптимальный набор услуг РКО для малого и среднего бизнеса.",
        "uz": "Kichik va o‘rta biznes uchun HKK xizmatlarining maqbul to‘plami.",
        "en": "The optimal set of cash management services for SMEs."
      },
      "highlights": [
        {
          "id": "standart-hl-1",
          "text": {
            "ru": "Открытие расчётного счёта в сумах",
            "uz": "So‘mda hisob-kitob hisobvarag‘ini ochish",
            "en": "Opening a UZS settlement account"
          }
        },
        {
          "id": "standart-hl-2",
          "text": {
            "ru": "Межбанковские платежи через Интернет-банк",
            "uz": "Internet-bank orqali banklararo to‘lovlar",
            "en": "Interbank payments via the Internet Bank"
          }
        },
        {
          "id": "standart-hl-3",
          "text": {
            "ru": "SMS-информирование по счёту",
            "uz": "Hisobvaraq bo‘yicha SMS-xabarnoma",
            "en": "SMS account notifications"
          }
        }
      ],
      "href": "/tarify"
    },
    {
      "id": "exclusive",
      "name": {
        "ru": "Тарифный план «Exclusive»",
        "uz": "«Exclusive» tarif rejasi",
        "en": "«Exclusive» tariff plan"
      },
      "badge": {
        "ru": "Премиум",
        "uz": "Premium",
        "en": "Premium"
      },
      "description": {
        "ru": "Расширенные лимиты и персональное сопровождение для крупных компаний.",
        "uz": "Yirik kompaniyalar uchun kengaytirilgan limitlar va shaxsiy hamrohlik.",
        "en": "Higher limits and personal support for large companies."
      },
      "highlights": [
        {
          "id": "exclusive-hl-1",
          "text": {
            "ru": "Сниженные комиссии по платежам",
            "uz": "To‘lovlar bo‘yicha pasaytirilgan komissiyalar",
            "en": "Reduced payment fees"
          }
        },
        {
          "id": "exclusive-hl-2",
          "text": {
            "ru": "Приоритетное обслуживание в офисах",
            "uz": "Ofislarda ustuvor xizmat ko‘rsatish",
            "en": "Priority service in offices"
          }
        },
        {
          "id": "exclusive-hl-3",
          "text": {
            "ru": "Персональный менеджер",
            "uz": "Shaxsiy menejer",
            "en": "Personal manager"
          }
        }
      ],
      "href": "/tarify"
    },
    {
      "id": "currency",
      "name": {
        "ru": "Тарифные планы «Валютный» и «UzEX»",
        "uz": "«Valyuta» va «UzEX» tarif rejalari",
        "en": "«Currency» and «UzEX» tariff plans"
      },
      "badge": {
        "ru": "ВЭД и биржа",
        "uz": "TIF va birja",
        "en": "Foreign trade & exchange"
      },
      "description": {
        "ru": "Специализированные тарифы для участников торгов UzEX (сум/валюта) и ВЭД.",
        "uz": "UzEX savdo ishtirokchilari (so‘m/valyuta) va TIF uchun maxsus tariflar.",
        "en": "Specialised tariffs for UzEX traders (UZS/currency) and foreign trade."
      },
      "highlights": [
        {
          "id": "currency-hl-1",
          "text": {
            "ru": "Расчёты по биржевым контрактам UzEX",
            "uz": "UzEX birja shartnomalari bo‘yicha hisob-kitoblar",
            "en": "Settlements under UzEX exchange contracts"
          }
        },
        {
          "id": "currency-hl-2",
          "text": {
            "ru": "Конвертация и валютный контроль",
            "uz": "Konvertatsiya va valyuta nazorati",
            "en": "Conversion and currency control"
          }
        },
        {
          "id": "currency-hl-3",
          "text": {
            "ru": "Отдельный тариф «БХМ»",
            "uz": "Alohida «BHM» tarifi",
            "en": "Separate «BCA» tariff"
          }
        }
      ],
      "href": "/tarify"
    },
    {
      "id": "digital",
      "name": {
        "ru": "Тарифы для филиала «Цифровой»",
        "uz": "«Raqamli» filial tariflari",
        "en": "«Digital» branch tariffs"
      },
      "badge": {
        "ru": "START — PREMIUM",
        "uz": "",
        "en": ""
      },
      "description": {
        "ru": "Линейка цифрового офиса: START, COMFORT, DEVELOP, PREMIUM, UNIVERSAL и «Премиум (валютный)».",
        "uz": "Raqamli ofis tariflari: START, COMFORT, DEVELOP, PREMIUM, UNIVERSAL va «Premium (valyuta)».",
        "en": "Digital office plans: START, COMFORT, DEVELOP, PREMIUM, UNIVERSAL and «Premium (currency)»."
      },
      "highlights": [
        {
          "id": "digital-hl-1",
          "text": {
            "ru": "Полностью дистанционное обслуживание",
            "uz": "To‘liq masofaviy xizmat",
            "en": "Fully remote service"
          }
        },
        {
          "id": "digital-hl-2",
          "text": {
            "ru": "Гибкие пакеты под оборот компании",
            "uz": "Kompaniya aylanmasiga mos moslashuvchan paketlar",
            "en": "Flexible packages for your turnover"
          }
        },
        {
          "id": "digital-hl-3",
          "text": {
            "ru": "Быстрое подключение через ДБО",
            "uz": "MBX orqali tezkor ulanish",
            "en": "Quick onboarding via remote banking"
          }
        }
      ],
      "href": "/tarify"
    }
  ],
  "details": [
    {
      "slug": "capital-house",
      "category": {
        "ru": "Кредитование бизнеса",
        "uz": "Biznesni kreditlash",
        "en": "Business lending"
      },
      "title": {
        "ru": "Кредит «Capital house»",
        "uz": "«Capital house» krediti",
        "en": "«Capital house» loan"
      },
      "subtitle": {
        "ru": "Приобретение жилой и/или нежилой недвижимости для хозяйствующих субъектов (кроме ИП) с льготным периодом до 12 месяцев.",
        "uz": "Xo‘jalik yurituvchi subyektlar (YaTTdan tashqari) uchun turar va/yoki noturar ko‘chmas mulk xaridi, imtiyozli davr 12 oygacha.",
        "en": "Purchase of residential and/or commercial property for businesses (except sole traders) with a grace period of up to 12 months."
      },
      "heroMetricLabel": {
        "ru": "Процентная ставка",
        "uz": "Foiz stavkasi",
        "en": "Interest rate"
      },
      "heroMetricValue": "21% – 24%",
      "heroMetricSub": {
        "ru": "годовых в сумах",
        "uz": "so‘mda yillik",
        "en": "per annum in UZS"
      },
      "heroFacts": [
        {
          "id": "capital-house-fact-1",
          "label": {
            "ru": "Сумма кредита",
            "uz": "Kredit summasi",
            "en": "Loan amount"
          },
          "value": {
            "ru": "до 10 млрд сум",
            "uz": "10 mlrd so‘mgacha",
            "en": "up to UZS 10 bn"
          }
        },
        {
          "id": "capital-house-fact-2",
          "label": {
            "ru": "Срок кредита",
            "uz": "Kredit muddati",
            "en": "Loan term"
          },
          "value": {
            "ru": "до 60 месяцев",
            "uz": "60 oygacha",
            "en": "up to 60 months"
          }
        },
        {
          "id": "capital-house-fact-3",
          "label": {
            "ru": "Собственная доля",
            "uz": "O‘z ulushi",
            "en": "Own contribution"
          },
          "value": {
            "ru": "от 20%",
            "uz": "20% dan",
            "en": "from 20%"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "capital-house-cond-1",
          "label": {
            "ru": "До 12 мес. (льг. 3 мес.)",
            "uz": "12 oygacha (imt. 3 oy)",
            "en": "Up to 12 months (3-month grace)"
          },
          "value": {
            "ru": "21% (осн.) / 22% (втор.)",
            "uz": "21% (asosiy) / 22% (ikkilamchi)",
            "en": "21% (primary) / 22% (secondary)"
          }
        },
        {
          "note": "",
          "id": "capital-house-cond-2",
          "label": {
            "ru": "13–36 мес. (льг. 6 мес.)",
            "uz": "13–36 oy (imt. 6 oy)",
            "en": "13–36 months (6-month grace)"
          },
          "value": {
            "ru": "22% (осн.) / 23% (втор.)",
            "uz": "22% (asosiy) / 23% (ikkilamchi)",
            "en": "22% (primary) / 23% (secondary)"
          }
        },
        {
          "note": "",
          "id": "capital-house-cond-3",
          "label": {
            "ru": "37–60 мес. (льг. 12 мес.)",
            "uz": "37–60 oy (imt. 12 oy)",
            "en": "37–60 months (12-month grace)"
          },
          "value": {
            "ru": "23% (осн.) / 24% (втор.)",
            "uz": "23% (asosiy) / 24% (ikkilamchi)",
            "en": "23% (primary) / 24% (secondary)"
          }
        },
        {
          "note": "",
          "id": "capital-house-cond-4",
          "label": {
            "ru": "Собственное участие",
            "uz": "O‘z ishtiroki",
            "en": "Own participation"
          },
          "value": {
            "ru": "Не менее 20% денежными средствами",
            "uz": "Kamida 20% pul mablag‘lari bilan",
            "en": "At least 20% in cash"
          }
        }
      ],
      "documents": [
        {
          "id": "capital-house-doc-1",
          "text": {
            "ru": "Заявка на получение кредита",
            "uz": "Kredit olish uchun ariza",
            "en": "Loan application"
          }
        },
        {
          "id": "capital-house-doc-2",
          "text": {
            "ru": "Финансовая отчётность (Форма №1 и Форма №2)",
            "uz": "Moliyaviy hisobot (1-shakl va 2-shakl)",
            "en": "Financial statements (Form No. 1 and Form No. 2)"
          }
        },
        {
          "id": "capital-house-doc-3",
          "text": {
            "ru": "Договор купли-продажи объекта недвижимости",
            "uz": "Ko‘chmas mulk obyektini oldi-sotdi shartnomasi",
            "en": "Real estate purchase agreement"
          }
        },
        {
          "id": "capital-house-doc-4",
          "text": {
            "ru": "Документы по залоговому обеспечению",
            "uz": "Garov ta’minoti bo‘yicha hujjatlar",
            "en": "Collateral documents"
          }
        }
      ],
      "benefits": [
        {
          "id": "capital-house-benefit-1",
          "text": {
            "ru": "Крупный лимит финансирования — до 10 млрд сумов",
            "uz": "Yirik moliyalashtirish limiti — 10 mlrd so‘mgacha",
            "en": "High financing limit — up to UZS 10 bn"
          }
        },
        {
          "id": "capital-house-benefit-2",
          "text": {
            "ru": "Льготный период по основному долгу до 12 месяцев",
            "uz": "Asosiy qarz bo‘yicha imtiyozli davr 12 oygacha",
            "en": "Grace period on principal up to 12 months"
          }
        },
        {
          "id": "capital-house-benefit-3",
          "text": {
            "ru": "Возможность покупки у юридических и физических лиц",
            "uz": "Yuridik va jismoniy shaxslardan xarid qilish imkoniyati",
            "en": "Purchase from legal entities and individuals"
          }
        }
      ],
      "faq": [
        {
          "id": "capital-house-faq-1",
          "q": {
            "ru": "Кто может получить кредит «Capital house»?",
            "uz": "«Capital house» kreditini kim olishi mumkin?",
            "en": "Who can get a «Capital house» loan?"
          },
          "a": {
            "ru": "Хозяйствующие субъекты любой сферы деятельности (за исключением индивидуальных предпринимателей) с основным или вторичным счётом в банке.",
            "uz": "Bankda asosiy yoki ikkilamchi hisobvarag‘i bo‘lgan har qanday sohadagi xo‘jalik yurituvchi subyektlar (yakka tartibdagi tadbirkorlardan tashqari).",
            "en": "Businesses in any sector (except sole traders) with a primary or secondary account at the bank."
          }
        }
      ],
      "id": "capital-house"
    },
    {
      "slug": "express",
      "category": {
        "ru": "Кредитование бизнеса",
        "uz": "Biznesni kreditlash",
        "en": "Business lending"
      },
      "title": {
        "ru": "Кредит «Экспресс»",
        "uz": "«Ekspress» krediti",
        "en": "«Express» loan"
      },
      "subtitle": {
        "ru": "Быстрое финансирование для вновь привлекаемых хозяйствующих субъектов: пополнение оборотных средств (в т.ч. наличными до 5 млрд) и инвестиционные проекты.",
        "uz": "Yangi jalb qilinayotgan xo‘jalik subyektlari uchun tezkor moliyalashtirish: aylanma mablag‘larni to‘ldirish (jumladan 5 mlrdgacha naqd pulda) va investitsiya loyihalari.",
        "en": "Fast financing for new business clients: working capital (including up to 5 bn in cash) and investment projects."
      },
      "heroMetricLabel": {
        "ru": "Ставка",
        "uz": "Stavka",
        "en": "Rate"
      },
      "heroMetricValue": {
        "ru": "от 21%",
        "uz": "21% dan",
        "en": "from 21%"
      },
      "heroMetricSub": {
        "ru": "годовых (наличными от 22%)",
        "uz": "yillik (naqd pulda 22% dan)",
        "en": "per annum (cash from 22%)"
      },
      "heroFacts": [
        {
          "id": "express-fact-1",
          "label": {
            "ru": "Сумма кредита",
            "uz": "Kredit summasi",
            "en": "Loan amount"
          },
          "value": {
            "ru": "до 10 млрд сум",
            "uz": "10 mlrd so‘mgacha",
            "en": "up to UZS 10 bn"
          }
        },
        {
          "id": "express-fact-2",
          "label": {
            "ru": "Оборотные средства",
            "uz": "Aylanma mablag‘lar",
            "en": "Working capital"
          },
          "value": {
            "ru": "до 36 мес. (льг. 6 мес.)",
            "uz": "36 oygacha (imt. 6 oy)",
            "en": "up to 36 months (6-month grace)"
          }
        },
        {
          "id": "express-fact-3",
          "label": {
            "ru": "Инвестпроекты",
            "uz": "Investitsiya loyihalari",
            "en": "Investment projects"
          },
          "value": {
            "ru": "до 60 мес. (льг. 12 мес.)",
            "uz": "60 oygacha (imt. 12 oy)",
            "en": "up to 60 months (12-month grace)"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "express-cond-1",
          "label": {
            "ru": "Макс. сумма",
            "uz": "Maks. summa",
            "en": "Max. amount"
          },
          "value": {
            "ru": "До 10 000 000 000 сум",
            "uz": "10 000 000 000 so‘mgacha",
            "en": "Up to UZS 10,000,000,000"
          }
        },
        {
          "note": "",
          "id": "express-cond-2",
          "label": {
            "ru": "Наличная форма",
            "uz": "Naqd shakl",
            "en": "Cash"
          },
          "value": {
            "ru": "До 5 млрд сум на оборотные средства",
            "uz": "Aylanma mablag‘lar uchun 5 mlrd so‘mgacha",
            "en": "Up to UZS 5 bn for working capital"
          }
        },
        {
          "note": "",
          "id": "express-cond-3",
          "label": {
            "ru": "Вид линии",
            "uz": "Liniya turi",
            "en": "Line type"
          },
          "value": {
            "ru": "Открытая (оборот) / Закрытая (инвест)",
            "uz": "Ochiq (aylanma) / Yopiq (investitsiya)",
            "en": "Open (working capital) / Closed (investment)"
          }
        },
        {
          "note": "",
          "id": "express-cond-4",
          "label": {
            "ru": "Ставка",
            "uz": "Stavka",
            "en": "Rate"
          },
          "value": {
            "ru": "От 21% (безнал) / от 22% (наличные)",
            "uz": "21% dan (naqdsiz) / 22% dan (naqd)",
            "en": "From 21% (cashless) / from 22% (cash)"
          }
        }
      ],
      "documents": [
        {
          "id": "express-doc-1",
          "text": {
            "ru": "Заявка на кредит «Экспресс»",
            "uz": "«Ekspress» krediti uchun ariza",
            "en": "«Express» loan application"
          }
        },
        {
          "id": "express-doc-2",
          "text": {
            "ru": "Выписки по оборотам за последние 12 месяцев",
            "uz": "Oxirgi 12 oylik aylanmalar bo‘yicha ko‘chirmalar",
            "en": "Turnover statements for the last 12 months"
          }
        },
        {
          "id": "express-doc-3",
          "text": {
            "ru": "Учредительные документы и финотчётность",
            "uz": "Ta’sis hujjatlari va moliyaviy hisobot",
            "en": "Founding documents and financial statements"
          }
        },
        {
          "id": "express-doc-4",
          "text": {
            "ru": "Документы по залогу (недвижимость, авто, спецтехника)",
            "uz": "Garov hujjatlari (ko‘chmas mulk, avto, maxsus texnika)",
            "en": "Collateral documents (real estate, vehicles, machinery)"
          }
        }
      ],
      "benefits": [
        {
          "id": "express-benefit-1",
          "text": {
            "ru": "Доступна выдача наличными до 5 млрд сум на оборотные нужды",
            "uz": "Aylanma ehtiyojlar uchun 5 mlrd so‘mgacha naqd pulda berish mumkin",
            "en": "Up to UZS 5 bn can be issued in cash for working capital"
          }
        },
        {
          "id": "express-benefit-2",
          "text": {
            "ru": "Специальная ставка от 21% при среднемесячных поступлениях от 3 млрд сум или экспорте от $500 тыс.",
            "uz": "O‘rtacha oylik tushumlar 3 mlrd so‘mdan yoki eksport 500 ming dollardan oshganda 21% dan maxsus stavka.",
            "en": "Special rate from 21% with average monthly inflows from UZS 3 bn or exports from $500k."
          }
        }
      ],
      "faq": [
        {
          "id": "express-faq-1",
          "q": {
            "ru": "Можно ли оформить инвестпроект в наличной форме?",
            "uz": "Investitsiya loyihasini naqd shaklda rasmiylashtirish mumkinmi?",
            "en": "Can an investment project be financed in cash?"
          },
          "a": {
            "ru": "Нет, инвестиционные проекты финансируются исключительно в безналичной форме сроком до 60 месяцев.",
            "uz": "Yo‘q, investitsiya loyihalari faqat naqdsiz shaklda 60 oygacha muddatga moliyalashtiriladi.",
            "en": "No, investment projects are financed only by bank transfer, for up to 60 months."
          }
        }
      ],
      "id": "express"
    },
    {
      "slug": "partnyer-biznesa",
      "category": {
        "ru": "Малый бизнес и ИП",
        "uz": "Kichik biznes va YaTT",
        "en": "Small business & sole traders"
      },
      "title": {
        "ru": "Кредит «ПАРТНЁР БИЗНЕСА»",
        "uz": "«BIZNES HAMKORI» krediti",
        "en": "«BUSINESS PARTNER» loan"
      },
      "subtitle": {
        "ru": "Универсальный кредит до 3 млрд сумов (безналично и/или наличными) на любые законные цели развития малого бизнеса и ИП.",
        "uz": "Kichik biznes va YaTTni rivojlantirishning har qanday qonuniy maqsadlari uchun 3 mlrd so‘mgacha universal kredit (naqdsiz va/yoki naqd).",
        "en": "A universal loan of up to UZS 3 bn (cashless and/or cash) for any lawful small-business or sole-trader purpose."
      },
      "heroMetricLabel": {
        "ru": "Ставка",
        "uz": "Stavka",
        "en": "Rate"
      },
      "heroMetricValue": "20% – 23%",
      "heroMetricSub": {
        "ru": "годовых в сумах",
        "uz": "so‘mda yillik",
        "en": "per annum in UZS"
      },
      "heroFacts": [
        {
          "id": "partnyer-biznesa-fact-1",
          "label": {
            "ru": "Сумма кредита",
            "uz": "Kredit summasi",
            "en": "Loan amount"
          },
          "value": {
            "ru": "до 3 млрд сум",
            "uz": "3 mlrd so‘mgacha",
            "en": "up to UZS 3 bn"
          }
        },
        {
          "id": "partnyer-biznesa-fact-2",
          "label": {
            "ru": "Срок кредита",
            "uz": "Kredit muddati",
            "en": "Loan term"
          },
          "value": {
            "ru": "12 / 24 / 36 мес.",
            "uz": "12 / 24 / 36 oy",
            "en": "12 / 24 / 36 months"
          }
        },
        {
          "id": "partnyer-biznesa-fact-3",
          "label": {
            "ru": "Обеспечение",
            "uz": "Ta’minot",
            "en": "Collateral"
          },
          "value": {
            "ru": "от 125% суммы кредита",
            "uz": "kredit summasining 125% dan",
            "en": "from 125% of the loan amount"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "partnyer-biznesa-cond-1",
          "label": {
            "ru": "12 мес. (льг. 1 мес.)",
            "uz": "12 oy (imt. 1 oy)",
            "en": "12 months (1-month grace)"
          },
          "value": {
            "ru": "20% (осн.) / 21% (втор.)",
            "uz": "20% (asosiy) / 21% (ikkilamchi)",
            "en": "20% (primary) / 21% (secondary)"
          }
        },
        {
          "note": "",
          "id": "partnyer-biznesa-cond-2",
          "label": {
            "ru": "24 мес. (льг. 1 мес.)",
            "uz": "24 oy (imt. 1 oy)",
            "en": "24 months (1-month grace)"
          },
          "value": {
            "ru": "21% (осн.) / 22% (втор.)",
            "uz": "21% (asosiy) / 22% (ikkilamchi)",
            "en": "21% (primary) / 22% (secondary)"
          }
        },
        {
          "note": "",
          "id": "partnyer-biznesa-cond-3",
          "label": {
            "ru": "36 мес. (льг. 2 мес.)",
            "uz": "36 oy (imt. 2 oy)",
            "en": "36 months (2-month grace)"
          },
          "value": {
            "ru": "22% (осн.) / 23% (втор.)",
            "uz": "22% (asosiy) / 23% (ikkilamchi)",
            "en": "22% (primary) / 23% (secondary)"
          }
        },
        {
          "note": "",
          "id": "partnyer-biznesa-cond-4",
          "label": {
            "ru": "Форма выдачи",
            "uz": "Berish shakli",
            "en": "Disbursement"
          },
          "value": {
            "ru": "Перечисление и/или наличные",
            "uz": "O‘tkazma va/yoki naqd",
            "en": "Transfer and/or cash"
          }
        }
      ],
      "documents": [
        {
          "id": "partnyer-biznesa-doc-1",
          "text": {
            "ru": "Заявка на кредит «Партнёр бизнеса»",
            "uz": "«Biznes hamkori» krediti uchun ariza",
            "en": "«Business Partner» loan application"
          }
        },
        {
          "id": "partnyer-biznesa-doc-2",
          "text": {
            "ru": "Документы заёмщика (ООО или ИП)",
            "uz": "Qarz oluvchi hujjatlari (MChJ yoki YaTT)",
            "en": "Borrower documents (LLC or sole trader)"
          }
        },
        {
          "id": "partnyer-biznesa-doc-3",
          "text": {
            "ru": "Документы на залоговую недвижимость или автотранспорт",
            "uz": "Garovdagi ko‘chmas mulk yoki avtotransport hujjatlari",
            "en": "Documents for pledged property or vehicles"
          }
        }
      ],
      "benefits": [
        {
          "id": "partnyer-biznesa-benefit-1",
          "text": {
            "ru": "Доступен как юридическим лицам, так и индивидуальным предпринимателям",
            "uz": "Yuridik shaxslar uchun ham, yakka tartibdagi tadbirkorlar uchun ham",
            "en": "Available to both legal entities and sole traders"
          }
        },
        {
          "id": "partnyer-biznesa-benefit-2",
          "text": {
            "ru": "Выдаётся при наличии основного или вторичного счёта в ОБУ банка",
            "uz": "Bank BXOda asosiy yoki ikkilamchi hisobvaraq bo‘lganda beriladi",
            "en": "Issued to holders of a primary or secondary account at a bank office"
          }
        }
      ],
      "faq": [
        {
          "id": "partnyer-biznesa-faq-1",
          "q": {
            "ru": "Какое обеспечение принимается?",
            "uz": "Qanday ta’minot qabul qilinadi?",
            "en": "What collateral is accepted?"
          },
          "a": {
            "ru": "Залог недвижимого имущества (жилого/нежилого) и автотранспорта стоимостью не менее 125% от суммы кредита.",
            "uz": "Qiymati kredit summasining kamida 125% ini tashkil etuvchi ko‘chmas mulk (turar/noturar) va avtotransport garovi.",
            "en": "Pledge of real estate (residential/commercial) and vehicles worth at least 125% of the loan amount."
          }
        }
      ],
      "id": "partnyer-biznesa"
    },
    {
      "slug": "biznes-ipoteka",
      "category": {
        "ru": "Бизнес-ипотека",
        "uz": "Biznes ipoteka",
        "en": "Business mortgage"
      },
      "title": {
        "ru": "Кредит «БИЗНЕС ИПОТЕКА»",
        "uz": "«BIZNES IPOTEKA» krediti",
        "en": "«BUSINESS MORTGAGE» loan"
      },
      "subtitle": {
        "ru": "Приобретение нежилых зданий и коммерческих помещений для субъектов малого бизнеса и частного предпринимательства.",
        "uz": "Kichik biznes va xususiy tadbirkorlik subyektlari uchun noturar binolar va tijorat binolarini xarid qilish.",
        "en": "Purchase of non-residential buildings and commercial premises for small businesses and entrepreneurs."
      },
      "heroMetricLabel": {
        "ru": "Ставка",
        "uz": "Stavka",
        "en": "Rate"
      },
      "heroMetricValue": "20% – 24%",
      "heroMetricSub": {
        "ru": "годовых в сумах",
        "uz": "so‘mda yillik",
        "en": "per annum in UZS"
      },
      "heroFacts": [
        {
          "id": "biznes-ipoteka-fact-1",
          "label": {
            "ru": "Сумма кредита",
            "uz": "Kredit summasi",
            "en": "Loan amount"
          },
          "value": {
            "ru": "до 3 млрд сум",
            "uz": "3 mlrd so‘mgacha",
            "en": "up to UZS 3 bn"
          }
        },
        {
          "id": "biznes-ipoteka-fact-2",
          "label": {
            "ru": "Срок кредита",
            "uz": "Kredit muddati",
            "en": "Loan term"
          },
          "value": {
            "ru": "до 60 месяцев",
            "uz": "60 oygacha",
            "en": "up to 60 months"
          }
        },
        {
          "id": "biznes-ipoteka-fact-3",
          "label": {
            "ru": "Собственное участие",
            "uz": "O‘z ishtiroki",
            "en": "Own participation"
          },
          "value": {
            "ru": "от 15%",
            "uz": "15% dan",
            "en": "from 15%"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "biznes-ipoteka-cond-1",
          "label": {
            "ru": "12–24 мес.",
            "uz": "12–24 oy",
            "en": "12–24 months"
          },
          "value": {
            "ru": "20%–22% (льг. 1–2 мес.)",
            "uz": "20%–22% (imt. 1–2 oy)",
            "en": "20%–22% (1–2-month grace)"
          }
        },
        {
          "note": "",
          "id": "biznes-ipoteka-cond-2",
          "label": {
            "ru": "36 мес. (льг. 3 мес.)",
            "uz": "36 oy (imt. 3 oy)",
            "en": "36 months (3-month grace)"
          },
          "value": {
            "ru": "22% (осн.) / 23% (втор.)",
            "uz": "22% (asosiy) / 23% (ikkilamchi)",
            "en": "22% (primary) / 23% (secondary)"
          }
        },
        {
          "note": "",
          "id": "biznes-ipoteka-cond-3",
          "label": {
            "ru": "48–60 мес. (льг. 6 мес.)",
            "uz": "48–60 oy (imt. 6 oy)",
            "en": "48–60 months (6-month grace)"
          },
          "value": {
            "ru": "23% (осн.) / 24% (втор.)",
            "uz": "23% (asosiy) / 24% (ikkilamchi)",
            "en": "23% (primary) / 24% (secondary)"
          }
        },
        {
          "note": "",
          "id": "biznes-ipoteka-cond-4",
          "label": {
            "ru": "Залог",
            "uz": "Garov",
            "en": "Collateral"
          },
          "value": {
            "ru": "Приобретаемый объект (до 70% стоимости) + доп. залог",
            "uz": "Xarid qilinayotgan obyekt (qiymatining 70% igacha) + qo‘shimcha garov",
            "en": "The purchased property (up to 70% of value) + extra collateral"
          }
        }
      ],
      "documents": [
        {
          "id": "biznes-ipoteka-doc-1",
          "text": {
            "ru": "Заявка на бизнес-ипотеку",
            "uz": "Biznes ipoteka uchun ariza",
            "en": "Business mortgage application"
          }
        },
        {
          "id": "biznes-ipoteka-doc-2",
          "text": {
            "ru": "Договор купли-продажи нежилого здания",
            "uz": "Noturar binoni oldi-sotdi shartnomasi",
            "en": "Non-residential building purchase agreement"
          }
        },
        {
          "id": "biznes-ipoteka-doc-3",
          "text": {
            "ru": "Финансовая отчётность и учредительные документы",
            "uz": "Moliyaviy hisobot va ta’sis hujjatlari",
            "en": "Financial statements and founding documents"
          }
        }
      ],
      "benefits": [
        {
          "id": "biznes-ipoteka-benefit-1",
          "text": {
            "ru": "Низкий первоначальный взнос — от 15% собственными средствами",
            "uz": "Past boshlang‘ich badal — o‘z mablag‘idan 15% dan",
            "en": "Low down payment — from 15% own funds"
          }
        },
        {
          "id": "biznes-ipoteka-benefit-2",
          "text": {
            "ru": "Длительный срок погашения — до 5 лет",
            "uz": "Uzoq to‘lov muddati — 5 yilgacha",
            "en": "Long repayment period — up to 5 years"
          }
        }
      ],
      "faq": [
        {
          "id": "biznes-ipoteka-faq-1",
          "q": {
            "ru": "Можно ли купить помещение у физического лица?",
            "uz": "Binoni jismoniy shaxsdan sotib olish mumkinmi?",
            "en": "Can premises be bought from an individual?"
          },
          "a": {
            "ru": "Да, предусмотрена оплата как перечислением юрлицу, так и на пластиковую карту продавца-физлица.",
            "uz": "Ha, to‘lov yuridik shaxsga o‘tkazma orqali ham, sotuvchi jismoniy shaxsning plastik kartasiga ham amalga oshirilishi mumkin.",
            "en": "Yes, payment can go by transfer to a company or to the individual seller's bank card."
          }
        }
      ],
      "id": "biznes-ipoteka"
    },
    {
      "slug": "refinans",
      "category": {
        "ru": "Рефинансирование",
        "uz": "Qayta moliyalashtirish",
        "en": "Refinancing"
      },
      "title": {
        "ru": "Кредит «Рефинанс»",
        "uz": "«Refinans» krediti",
        "en": "«Refinance» loan"
      },
      "subtitle": {
        "ru": "Выгодное рефинансирование остатка действующей кредитной задолженности с возможностью добавления льготного периода до 12 месяцев.",
        "uz": "Amaldagi kredit qarzi qoldig‘ini foydali qayta moliyalashtirish, 12 oygacha imtiyozli davr qo‘shish imkoniyati bilan.",
        "en": "Favourable refinancing of an existing loan balance with an optional grace period of up to 12 months."
      },
      "heroMetricLabel": {
        "ru": "Ставка",
        "uz": "Stavka",
        "en": "Rate"
      },
      "heroMetricValue": {
        "ru": "от 20%",
        "uz": "20% dan",
        "en": "from 20%"
      },
      "heroMetricSub": {
        "ru": "годовых (20% / 21% / 22%)",
        "uz": "yillik (20% / 21% / 22%)",
        "en": "per annum (20% / 21% / 22%)"
      },
      "heroFacts": [
        {
          "id": "refinans-fact-1",
          "label": {
            "ru": "Сумма кредита",
            "uz": "Kredit summasi",
            "en": "Loan amount"
          },
          "value": {
            "ru": "до 10 млрд сум",
            "uz": "10 mlrd so‘mgacha",
            "en": "up to UZS 10 bn"
          }
        },
        {
          "id": "refinans-fact-2",
          "label": {
            "ru": "Срок",
            "uz": "Muddat",
            "en": "Term"
          },
          "value": {
            "ru": "до срока действующего договора",
            "uz": "amaldagi shartnoma muddatigacha",
            "en": "up to the current agreement's term"
          }
        },
        {
          "id": "refinans-fact-3",
          "label": {
            "ru": "Льготный период",
            "uz": "Imtiyozli davr",
            "en": "Grace period"
          },
          "value": {
            "ru": "до 12 мес. суммарно",
            "uz": "jami 12 oygacha",
            "en": "up to 12 months in total"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "refinans-cond-1",
          "label": {
            "ru": "Оборот ≥30% от суммы",
            "uz": "Aylanma summaning ≥30%",
            "en": "Turnover ≥30% of the amount"
          },
          "value": {
            "ru": "От 20% годовых",
            "uz": "yillik 20% dan",
            "en": "From 20% per annum"
          }
        },
        {
          "note": "",
          "id": "refinans-cond-2",
          "label": {
            "ru": "Оборот ≥25% от суммы",
            "uz": "Aylanma summaning ≥25%",
            "en": "Turnover ≥25% of the amount"
          },
          "value": {
            "ru": "От 21% годовых",
            "uz": "yillik 21% dan",
            "en": "From 21% per annum"
          }
        },
        {
          "note": "",
          "id": "refinans-cond-3",
          "label": {
            "ru": "Оборот ≥20% от суммы",
            "uz": "Aylanma summaning ≥20%",
            "en": "Turnover ≥20% of the amount"
          },
          "value": {
            "ru": "От 22% годовых",
            "uz": "yillik 22% dan",
            "en": "From 22% per annum"
          }
        },
        {
          "note": "",
          "id": "refinans-cond-4",
          "label": {
            "ru": "Валюта",
            "uz": "Valyuta",
            "en": "Currency"
          },
          "value": {
            "ru": "Национальная валюта (UZS)",
            "uz": "Milliy valyuta (UZS)",
            "en": "National currency (UZS)"
          }
        }
      ],
      "documents": [
        {
          "id": "refinans-doc-1",
          "text": {
            "ru": "Заявка на рефинансирование",
            "uz": "Qayta moliyalashtirish uchun ariza",
            "en": "Refinancing application"
          }
        },
        {
          "id": "refinans-doc-2",
          "text": {
            "ru": "Копия действующего кредитного договора и справка об остатке долга",
            "uz": "Amaldagi kredit shartnomasi nusxasi va qarz qoldig‘i haqida ma’lumotnoma",
            "en": "Copy of the current loan agreement and outstanding balance statement"
          }
        },
        {
          "id": "refinans-doc-3",
          "text": {
            "ru": "Выписка по оборотам за 12 месяцев и документы по обеспечению",
            "uz": "12 oylik aylanma ko‘chirmasi va ta’minot hujjatlari",
            "en": "12-month turnover statement and collateral documents"
          }
        }
      ],
      "benefits": [
        {
          "id": "refinans-benefit-1",
          "text": {
            "ru": "Снижение процентной нагрузки на бизнес",
            "uz": "Biznesga foiz yukini kamaytirish",
            "en": "Lower interest burden for the business"
          }
        },
        {
          "id": "refinans-benefit-2",
          "text": {
            "ru": "Учёт экспортных поступлений при расчёте ставки",
            "uz": "Stavkani hisoblashda eksport tushumlarini hisobga olish",
            "en": "Export inflows count towards the rate"
          }
        }
      ],
      "faq": [
        {
          "id": "refinans-faq-1",
          "q": {
            "ru": "Как определяется итоговая процентная ставка?",
            "uz": "Yakuniy foiz stavkasi qanday belgilanadi?",
            "en": "How is the final interest rate set?"
          },
          "a": {
            "ru": "Офисом банковских услуг исходя из финансового состояния заёмщика, среднемесячных оборотов и предоставленного обеспечения.",
            "uz": "Bank xizmatlari ofisi tomonidan qarz oluvchining moliyaviy holati, o‘rtacha oylik aylanmalari va taqdim etilgan ta’minot asosida.",
            "en": "By the bank office, based on the borrower's financial position, average monthly turnover and collateral."
          }
        }
      ],
      "id": "refinans"
    },
    {
      "slug": "rko",
      "category": {
        "ru": "Расчёты и счета",
        "uz": "Hisob-kitoblar va hisobvaraqlar",
        "en": "Settlements & accounts"
      },
      "title": {
        "ru": "Расчётно-кассовое обслуживание (РКО)",
        "uz": "Hisob-kassa xizmati (HKK)",
        "en": "Cash and settlement services"
      },
      "subtitle": {
        "ru": "Открытие и ведение счетов в национальной и иностранной валюте, быстрые расчёты, инкассация и дистанционное управление через Интернет-банк.",
        "uz": "Milliy va xorijiy valyutada hisobvaraqlar ochish va yuritish, tezkor hisob-kitoblar, inkassatsiya va Internet-bank orqali masofaviy boshqaruv.",
        "en": "Accounts in national and foreign currency, fast settlements, cash collection and remote management via the Internet Bank."
      },
      "heroMetricLabel": {
        "ru": "Валюты счетов",
        "uz": "Hisobvaraq valyutalari",
        "en": "Account currencies"
      },
      "heroMetricValue": {
        "ru": "UZS / USD / EUR",
        "uz": "",
        "en": ""
      },
      "heroMetricSub": {
        "ru": "и другие валюты",
        "uz": "va boshqa valyutalar",
        "en": "and other currencies"
      },
      "heroFacts": [
        {
          "id": "rko-fact-1",
          "label": {
            "ru": "Открытие счёта",
            "uz": "Hisobvaraq ochish",
            "en": "Account opening"
          },
          "value": {
            "ru": "В 1 визит / онлайн",
            "uz": "1 tashrifda / onlayn",
            "en": "In one visit / online"
          }
        },
        {
          "id": "rko-fact-2",
          "label": {
            "ru": "ДБО",
            "uz": "MBX",
            "en": "Remote banking"
          },
          "value": {
            "ru": "Интернет-банк и SMS-Bank",
            "uz": "Internet-bank va SMS-Bank",
            "en": "Internet Bank and SMS-Bank"
          }
        },
        {
          "id": "rko-fact-3",
          "label": {
            "ru": "Тарифные пакеты",
            "uz": "Tarif paketlari",
            "en": "Tariff packages"
          },
          "value": {
            "ru": "Standart, Exclusive, START–PREMIUM",
            "uz": "",
            "en": ""
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "rko-cond-1",
          "label": {
            "ru": "Безналичные расчёты",
            "uz": "Naqdsiz hisob-kitoblar",
            "en": "Cashless settlements"
          },
          "value": {
            "ru": "Внутри РУз и за рубежом",
            "uz": "O‘zbekiston ichida va xorijda",
            "en": "In Uzbekistan and abroad"
          }
        },
        {
          "note": "",
          "id": "rko-cond-2",
          "label": {
            "ru": "Наличные операции",
            "uz": "Naqd operatsiyalar",
            "en": "Cash operations"
          },
          "value": {
            "ru": "Приём, выдача, инкассация",
            "uz": "Qabul qilish, berish, inkassatsiya",
            "en": "Deposits, withdrawals, collection"
          }
        },
        {
          "note": "",
          "id": "rko-cond-3",
          "label": {
            "ru": "Тарифы РКО",
            "uz": "HKK tariflari",
            "en": "Cash management tariffs"
          },
          "value": {
            "ru": "Standart, Exclusive, Валютный, UzEX, БХМ",
            "uz": "Standart, Exclusive, Valyuta, UzEX, BHM",
            "en": "Standart, Exclusive, Currency, UzEX, BCA"
          }
        },
        {
          "note": "",
          "id": "rko-cond-4",
          "label": {
            "ru": "Цифровой филиал",
            "uz": "Raqamli filial",
            "en": "Digital branch"
          },
          "value": {
            "ru": "START, COMFORT, DEVELOP, PREMIUM, UNIVERSAL",
            "uz": "",
            "en": ""
          }
        }
      ],
      "documents": [
        {
          "id": "rko-doc-1",
          "text": {
            "ru": "Заявление на открытие расчётного счёта",
            "uz": "Hisob-kitob hisobvarag‘ini ochish uchun ariza",
            "en": "Application to open a settlement account"
          }
        },
        {
          "id": "rko-doc-2",
          "text": {
            "ru": "Карточки с образцами подписей директора и главного бухгалтера в 2 экз.",
            "uz": "Direktor va bosh hisobchi imzo namunalari kartochkasi, 2 nusxada",
            "en": "Signature cards of the director and chief accountant, 2 copies"
          }
        },
        {
          "id": "rko-doc-3",
          "text": {
            "ru": "Документ, удостоверяющий личность лица с правом подписи",
            "uz": "Imzo huquqiga ega shaxsning shaxsini tasdiqlovchi hujjat",
            "en": "ID of the authorised signatory"
          }
        },
        {
          "id": "rko-doc-4",
          "text": {
            "ru": "Учредительные документы юридического лица",
            "uz": "Yuridik shaxsning ta’sis hujjatlari",
            "en": "Founding documents of the legal entity"
          }
        }
      ],
      "benefits": [
        {
          "id": "rko-benefit-1",
          "text": {
            "ru": "Пакеты обслуживания, адаптированные под специфику бизнеса",
            "uz": "Biznes xususiyatlariga moslashtirilgan xizmat paketlari",
            "en": "Service packages tailored to your business"
          }
        },
        {
          "id": "rko-benefit-2",
          "text": {
            "ru": "Круглосуточный доступ к счетам через «Интернет-Банк», «Мобил-Банкинг» и «СМС-Банк»",
            "uz": "«Internet-Bank», «Mobil-Banking» va «SMS-Bank» orqali hisobvaraqlarga kecha-kunduz kirish",
            "en": "24/7 account access via Internet Bank, Mobile Banking and SMS Bank"
          }
        },
        {
          "id": "rko-benefit-3",
          "text": {
            "ru": "Быстрое зачисление и проведение платежей в бюджет",
            "uz": "Tezkor kirim va byudjetga to‘lovlarni amalga oshirish",
            "en": "Fast crediting and budget payments"
          }
        }
      ],
      "faq": [
        {
          "id": "rko-faq-1",
          "q": {
            "ru": "Как выбрать подходящий тариф РКО?",
            "uz": "Mos HKK tarifini qanday tanlash kerak?",
            "en": "How do I choose a cash management tariff?"
          },
          "a": {
            "ru": "Для старта подойдёт «Standart» или пакеты Цифрового филиала (START / COMFORT), для активного ВЭД — «Валютный» или «UzEX», для крупных оборотов — «Exclusive».",
            "uz": "Boshlash uchun «Standart» yoki Raqamli filial paketlari (START / COMFORT), faol TIF uchun — «Valyuta» yoki «UzEX», yirik aylanmalar uchun — «Exclusive».",
            "en": "To start, choose «Standart» or the Digital branch packages (START / COMFORT); for active foreign trade — «Currency» or «UzEX»; for large turnover — «Exclusive»."
          }
        },
        {
          "id": "rko-faq-2",
          "q": {
            "ru": "Можно ли управлять счётом дистанционно?",
            "uz": "Hisobvaraqni masofadan boshqarish mumkinmi?",
            "en": "Can I manage the account remotely?"
          },
          "a": {
            "ru": "Да, через системы «Интернет-банк», «Trust Bank Business» и «SMS-Банк».",
            "uz": "Ha, «Internet-bank», «Trust Bank Business» va «SMS-Bank» tizimlari orqali.",
            "en": "Yes, via Internet Bank, Trust Bank Business and SMS Bank."
          }
        }
      ],
      "id": "rko"
    },
    {
      "slug": "lizing",
      "category": {
        "ru": "Финансирование бизнеса",
        "uz": "Biznesni moliyalashtirish",
        "en": "Business financing"
      },
      "title": {
        "ru": "Финансовый лизинг",
        "uz": "Moliyaviy lizing",
        "en": "Financial leasing"
      },
      "subtitle": {
        "ru": "Приобретение оборудования, спецтехники, автотранспорта и коммерческой недвижимости без единовременного отвлечения оборотных средств.",
        "uz": "Aylanma mablag‘larni bir martalik jalb qilmasdan uskunalar, maxsus texnika, avtotransport va tijorat ko‘chmas mulkini xarid qilish.",
        "en": "Acquire equipment, machinery, vehicles and commercial property without tying up working capital."
      },
      "heroMetricLabel": {
        "ru": "Ставка",
        "uz": "Stavka",
        "en": "Rate"
      },
      "heroMetricValue": {
        "ru": "до 24%",
        "uz": "24% gacha",
        "en": "up to 24%"
      },
      "heroMetricSub": {
        "ru": "годовых",
        "uz": "yillik",
        "en": "per annum"
      },
      "heroFacts": [
        {
          "id": "lizing-fact-1",
          "label": {
            "ru": "Срок лизинга",
            "uz": "Lizing muddati",
            "en": "Lease term"
          },
          "value": {
            "ru": "свыше 12 месяцев",
            "uz": "12 oydan ortiq",
            "en": "over 12 months"
          }
        },
        {
          "id": "lizing-fact-2",
          "label": {
            "ru": "Собственное участие",
            "uz": "O‘z ishtiroki",
            "en": "Own participation"
          },
          "value": {
            "ru": "30% стоимости объекта",
            "uz": "obyekt qiymatining 30%",
            "en": "30% of the asset value"
          }
        },
        {
          "id": "lizing-fact-3",
          "label": {
            "ru": "Объекты",
            "uz": "Obyektlar",
            "en": "Assets"
          },
          "value": {
            "ru": "Оборудование, авто, здания",
            "uz": "Uskunalar, avto, binolar",
            "en": "Equipment, vehicles, buildings"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "lizing-cond-1",
          "label": {
            "ru": "Процентная ставка",
            "uz": "Foiz stavkasi",
            "en": "Interest rate"
          },
          "value": {
            "ru": "До 24% годовых (по договору)",
            "uz": "yillik 24% gacha (shartnoma bo‘yicha)",
            "en": "Up to 24% per annum (per agreement)"
          }
        },
        {
          "note": "",
          "id": "lizing-cond-2",
          "label": {
            "ru": "Срок",
            "uz": "Muddat",
            "en": "Term"
          },
          "value": {
            "ru": "Свыше 12 месяцев",
            "uz": "12 oydan ortiq",
            "en": "Over 12 months"
          }
        },
        {
          "note": "",
          "id": "lizing-cond-3",
          "label": {
            "ru": "Авансовый платёж",
            "uz": "Avans to‘lovi",
            "en": "Advance payment"
          },
          "value": {
            "ru": "30% от стоимости объекта лизинга",
            "uz": "Lizing obyekti qiymatining 30%",
            "en": "30% of the leased asset value"
          }
        },
        {
          "note": "",
          "id": "lizing-cond-4",
          "label": {
            "ru": "Объекты лизинга",
            "uz": "Lizing obyektlari",
            "en": "Leased assets"
          },
          "value": {
            "ru": "Здания, сооружения, оборудование, транспорт",
            "uz": "Binolar, inshootlar, uskunalar, transport",
            "en": "Buildings, structures, equipment, vehicles"
          }
        }
      ],
      "documents": [
        {
          "id": "lizing-doc-1",
          "text": {
            "ru": "Заявка на предоставление финансового лизинга",
            "uz": "Moliyaviy lizing olish uchun ariza",
            "en": "Financial leasing application"
          }
        },
        {
          "id": "lizing-doc-2",
          "text": {
            "ru": "Финансовая отчётность (баланс и отчёт о финансовых результатах)",
            "uz": "Moliyaviy hisobot (balans va moliyaviy natijalar to‘g‘risidagi hisobot)",
            "en": "Financial statements (balance sheet and income statement)"
          }
        },
        {
          "id": "lizing-doc-3",
          "text": {
            "ru": "Договор купли-продажи / коммерческое предложение от поставщика",
            "uz": "Oldi-sotdi shartnomasi / yetkazib beruvchining tijorat taklifi",
            "en": "Purchase agreement / supplier's commercial offer"
          }
        },
        {
          "id": "lizing-doc-4",
          "text": {
            "ru": "Учредительные документы юридического лица",
            "uz": "Yuridik shaxsning ta’sis hujjatlari",
            "en": "Founding documents of the legal entity"
          }
        }
      ],
      "benefits": [
        {
          "id": "lizing-benefit-1",
          "text": {
            "ru": "Сохранение оборотного капитала компании",
            "uz": "Kompaniya aylanma kapitalini saqlash",
            "en": "Keep your working capital"
          }
        },
        {
          "id": "lizing-benefit-2",
          "text": {
            "ru": "Гибкий график лизинговых платежей",
            "uz": "Lizing to‘lovlarining moslashuvchan jadvali",
            "en": "Flexible lease payment schedule"
          }
        },
        {
          "id": "lizing-benefit-3",
          "text": {
            "ru": "Работа с отечественными и зарубежными поставщиками",
            "uz": "Mahalliy va xorijiy yetkazib beruvchilar bilan ishlash",
            "en": "Domestic and foreign suppliers"
          }
        }
      ],
      "faq": [
        {
          "id": "lizing-faq-1",
          "q": {
            "ru": "Какие объекты можно оформить в лизинг?",
            "uz": "Qanday obyektlarni lizingga olish mumkin?",
            "en": "What can be leased?"
          },
          "a": {
            "ru": "Любые неупотребляемые вещи для предпринимательской деятельности: предприятия, здания, сооружения, оборудование, транспортные средства (кроме земельных участков и объектов, изъятых из оборота).",
            "uz": "Tadbirkorlik faoliyati uchun har qanday iste’mol qilinmaydigan narsalar: korxonalar, binolar, inshootlar, uskunalar, transport vositalari (yer uchastkalari va muomaladan chiqarilgan obyektlardan tashqari).",
            "en": "Any non-consumable assets for business: enterprises, buildings, structures, equipment, vehicles (except land plots and assets withdrawn from circulation)."
          }
        }
      ],
      "id": "lizing"
    },
    {
      "slug": "garantii",
      "category": {
        "ru": "Обеспечение обязательств",
        "uz": "Majburiyatlarni ta’minlash",
        "en": "Securing obligations"
      },
      "title": {
        "ru": "Банковские гарантии и поручительства",
        "uz": "Bank kafolatlari va kafilliklar",
        "en": "Bank guarantees and sureties"
      },
      "subtitle": {
        "ru": "Письменное обязательство банка перед бенефициаром для участия в тендерах, обеспечения исполнения контрактов и возврата аванса.",
        "uz": "Tenderlarda ishtirok etish, shartnomalar ijrosini va avans qaytarilishini ta’minlash uchun bankning benefitsiar oldidagi yozma majburiyati.",
        "en": "The bank's written undertaking to a beneficiary for tenders, contract performance and advance repayment."
      },
      "heroMetricLabel": {
        "ru": "Срок гарантии",
        "uz": "Kafolat muddati",
        "en": "Guarantee term"
      },
      "heroMetricValue": {
        "ru": "до 2 лет",
        "uz": "2 yilgacha",
        "en": "up to 2 years"
      },
      "heroMetricSub": {
        "ru": "в зависимости от обязательств",
        "uz": "majburiyatlarga qarab",
        "en": "depending on the obligations"
      },
      "heroFacts": [
        {
          "id": "garantii-fact-1",
          "label": {
            "ru": "Виды",
            "uz": "Turlari",
            "en": "Types"
          },
          "value": {
            "ru": "Тендерные, исполнения, авансовые",
            "uz": "Tender, ijro, avans",
            "en": "Tender, performance, advance"
          }
        },
        {
          "id": "garantii-fact-2",
          "label": {
            "ru": "Аудит принципала",
            "uz": "Prinsipal auditi",
            "en": "Principal's audit"
          },
          "value": {
            "ru": "Без убытков и просрочек",
            "uz": "Zararsiz va muddati o‘tgan qarzlarsiz",
            "en": "No losses or arrears"
          }
        },
        {
          "id": "garantii-fact-3",
          "label": {
            "ru": "Кредитная история",
            "uz": "Kredit tarixi",
            "en": "Credit history"
          },
          "value": {
            "ru": "Положительная",
            "uz": "Ijobiy",
            "en": "Positive"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "garantii-cond-1",
          "label": {
            "ru": "Срок действия",
            "uz": "Amal qilish muddati",
            "en": "Validity"
          },
          "value": {
            "ru": "До 2 лет",
            "uz": "2 yilgacha",
            "en": "Up to 2 years"
          }
        },
        {
          "note": "",
          "id": "garantii-cond-2",
          "label": {
            "ru": "Требования к балансу",
            "uz": "Balansga talablar",
            "en": "Balance sheet requirements"
          },
          "value": {
            "ru": "Работа без убытков, ликвидный баланс",
            "uz": "Zararsiz faoliyat, likvid balans",
            "en": "Profitable operations, liquid balance sheet"
          }
        },
        {
          "note": "",
          "id": "garantii-cond-3",
          "label": {
            "ru": "Задолженность",
            "uz": "Qarzdorlik",
            "en": "Debt"
          },
          "value": {
            "ru": "Отсутствие просроченной кредиторской задолженности",
            "uz": "Muddati o‘tgan kreditorlik qarzining yo‘qligi",
            "en": "No overdue payables"
          }
        },
        {
          "note": "",
          "id": "garantii-cond-4",
          "label": {
            "ru": "Аудит",
            "uz": "Audit",
            "en": "Audit"
          },
          "value": {
            "ru": "Положительный аудиторский отчёт за последние 3 года",
            "uz": "Oxirgi 3 yil uchun ijobiy auditorlik hisoboti",
            "en": "Positive audit report for the last 3 years"
          }
        }
      ],
      "documents": [
        {
          "id": "garantii-doc-1",
          "text": {
            "ru": "Заявка на выдачу банковской гарантии",
            "uz": "Bank kafolatini berish uchun ariza",
            "en": "Bank guarantee application"
          }
        },
        {
          "id": "garantii-doc-2",
          "text": {
            "ru": "Бизнес-план с анализом денежных потоков на весь период гарантии",
            "uz": "Kafolatning butun davri uchun pul oqimlari tahlili bilan biznes-reja",
            "en": "Business plan with cash-flow analysis for the guarantee term"
          }
        },
        {
          "id": "garantii-doc-3",
          "text": {
            "ru": "Бухгалтерский баланс на дату последнего отчёта (Форма №1 и №2)",
            "uz": "Oxirgi hisobot sanasidagi buxgalteriya balansi (1 va 2-shakl)",
            "en": "Balance sheet as of the last reporting date (Forms 1 and 2)"
          }
        },
        {
          "id": "garantii-doc-4",
          "text": {
            "ru": "Контракт / тендерная документация",
            "uz": "Shartnoma / tender hujjatlari",
            "en": "Contract / tender documents"
          }
        }
      ],
      "benefits": [
        {
          "id": "garantii-benefit-1",
          "text": {
            "ru": "Повышение доверия со стороны заказчиков и партнёров",
            "uz": "Buyurtmachilar va hamkorlar ishonchini oshirish",
            "en": "Greater trust from customers and partners"
          }
        },
        {
          "id": "garantii-benefit-2",
          "text": {
            "ru": "Возможность участия в крупных государственных и коммерческих тендерах",
            "uz": "Yirik davlat va tijorat tenderlarida ishtirok etish imkoniyati",
            "en": "Access to large public and commercial tenders"
          }
        },
        {
          "id": "garantii-benefit-3",
          "text": {
            "ru": "Оформление без отвлечения живых денег из оборота",
            "uz": "Aylanmadan pul mablag‘larini chalg‘itmasdan rasmiylashtirish",
            "en": "No cash taken out of circulation"
          }
        }
      ],
      "faq": [
        {
          "id": "garantii-faq-1",
          "q": {
            "ru": "Кто может получить банковскую гарантию?",
            "uz": "Bank kafolatini kim olishi mumkin?",
            "en": "Who can get a bank guarantee?"
          },
          "a": {
            "ru": "Юридические лица с положительной кредитной историей, безубыточной деятельностью и положительным аудиторским заключением.",
            "uz": "Ijobiy kredit tarixi, zararsiz faoliyati va ijobiy auditorlik xulosasiga ega yuridik shaxslar.",
            "en": "Legal entities with a positive credit history, profitable operations and a clean audit opinion."
          }
        }
      ],
      "id": "garantii"
    },
    {
      "slug": "ved",
      "category": {
        "ru": "Международный бизнес",
        "uz": "Xalqaro biznes (TIF)",
        "en": "International business"
      },
      "title": {
        "ru": "Экспортно-импортные операции (ВЭД)",
        "uz": "Eksport-import operatsiyalari (TIF)",
        "en": "Export and import operations"
      },
      "subtitle": {
        "ru": "Полный комплекс услуг по внешнеторговым, кредитным и неторговым валютным операциям во всех филиалах ЧАБ «Трастбанк».",
        "uz": "«Trastbank» XAB barcha filiallarida tashqi savdo, kredit va savdodan tashqari valyuta operatsiyalari bo‘yicha to‘liq xizmatlar majmui.",
        "en": "A full range of foreign trade, credit and non-trade currency operations in all Trustbank branches."
      },
      "heroMetricLabel": {
        "ru": "Сопровождение",
        "uz": "Hamrohlik",
        "en": "Support"
      },
      "heroMetricValue": {
        "ru": "100% ВЭД",
        "uz": "100% TIF",
        "en": "100% of foreign trade"
      },
      "heroMetricSub": {
        "ru": "во всех филиалах банка",
        "uz": "bankning barcha filiallarida",
        "en": "in all bank branches"
      },
      "heroFacts": [
        {
          "id": "ved-fact-1",
          "label": {
            "ru": "Контракты",
            "uz": "Shartnomalar",
            "en": "Contracts"
          },
          "value": {
            "ru": "Экспорт и импорт",
            "uz": "Eksport va import",
            "en": "Export and import"
          }
        },
        {
          "id": "ved-fact-2",
          "label": {
            "ru": "Инструменты",
            "uz": "Vositalar",
            "en": "Instruments"
          },
          "value": {
            "ru": "SWIFT, аккредитивы, конверсия",
            "uz": "SWIFT, akkreditivlar, konversiya",
            "en": "SWIFT, letters of credit, conversion"
          }
        },
        {
          "id": "ved-fact-3",
          "label": {
            "ru": "Консультации",
            "uz": "Maslahatlar",
            "en": "Advice"
          },
          "value": {
            "ru": "На каждом этапе сделки",
            "uz": "Bitimning har bir bosqichida",
            "en": "At every stage of the deal"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "ved-cond-1",
          "label": {
            "ru": "Валютные расчёты",
            "uz": "Valyuta hisob-kitoblari",
            "en": "Currency settlements"
          },
          "value": {
            "ru": "Международные переводы через SWIFT / GPI",
            "uz": "SWIFT / GPI orqali xalqaro o‘tkazmalar",
            "en": "International transfers via SWIFT / GPI"
          }
        },
        {
          "note": "",
          "id": "ved-cond-2",
          "label": {
            "ru": "Валютный контроль",
            "uz": "Valyuta nazorati",
            "en": "Currency control"
          },
          "value": {
            "ru": "Экспертиза внешнеторговых контрактов",
            "uz": "Tashqi savdo shartnomalari ekspertizasi",
            "en": "Review of foreign trade contracts"
          }
        },
        {
          "note": "",
          "id": "ved-cond-3",
          "label": {
            "ru": "Документарные операции",
            "uz": "Hujjatli operatsiyalar",
            "en": "Documentary operations"
          },
          "value": {
            "ru": "Аккредитивы и гарантии",
            "uz": "Akkreditivlar va kafolatlar",
            "en": "Letters of credit and guarantees"
          }
        },
        {
          "note": "",
          "id": "ved-cond-4",
          "label": {
            "ru": "Конвертация",
            "uz": "Konvertatsiya",
            "en": "Conversion"
          },
          "value": {
            "ru": "Покупка и продажа иностранной валюты",
            "uz": "Xorijiy valyutani sotib olish va sotish",
            "en": "Buying and selling foreign currency"
          }
        }
      ],
      "documents": [
        {
          "id": "ved-doc-1",
          "text": {
            "ru": "Внешнеторговый контракт и спецификации",
            "uz": "Tashqi savdo shartnomasi va spetsifikatsiyalar",
            "en": "Foreign trade contract and specifications"
          }
        },
        {
          "id": "ved-doc-2",
          "text": {
            "ru": "Регистрация контракта в ЕЭИСВО",
            "uz": "Shartnomani YEEISVOda ro‘yxatdan o‘tkazish",
            "en": "Contract registration in the foreign trade information system"
          }
        },
        {
          "id": "ved-doc-3",
          "text": {
            "ru": "Заявление на перевод / покупку иностранной валюты",
            "uz": "Xorijiy valyutani o‘tkazish / sotib olish uchun ariza",
            "en": "Application for transfer / purchase of foreign currency"
          }
        }
      ],
      "benefits": [
        {
          "id": "ved-benefit-1",
          "text": {
            "ru": "Консультирование по нормам валютного регулирования РУз",
            "uz": "O‘zbekiston valyuta tartibga solish normalari bo‘yicha maslahat",
            "en": "Advice on Uzbekistan's currency regulations"
          }
        },
        {
          "id": "ved-benefit-2",
          "text": {
            "ru": "Отслеживание международных переводов в режиме реального времени (SWIFT GPI)",
            "uz": "Xalqaro o‘tkazmalarni real vaqtda kuzatish (SWIFT GPI)",
            "en": "Real-time tracking of international transfers (SWIFT GPI)"
          }
        },
        {
          "id": "ved-benefit-3",
          "text": {
            "ru": "Иностранные кредитные линии зарубежных банков",
            "uz": "Xorijiy banklarning kredit liniyalari",
            "en": "Credit lines of foreign banks"
          }
        }
      ],
      "faq": [
        {
          "id": "ved-faq-1",
          "q": {
            "ru": "В каких филиалах доступны операции ВЭД?",
            "uz": "TIF operatsiyalari qaysi filiallarda mavjud?",
            "en": "Which branches handle foreign trade?"
          },
          "a": {
            "ru": "Полный комплекс услуг по валютным операциям осуществляют все филиалы ЧАБ «Трастбанк».",
            "uz": "Valyuta operatsiyalari bo‘yicha to‘liq xizmatlarni «Trastbank» XABning barcha filiallari ko‘rsatadi.",
            "en": "All Trustbank branches provide the full range of currency operations."
          }
        }
      ],
      "id": "ved"
    },
    {
      "slug": "terminaly",
      "category": {
        "ru": "Эквайринг и платежи",
        "uz": "Ekvayring va to‘lovlar",
        "en": "Acquiring & payments"
      },
      "title": {
        "ru": "Платежные (торговые) терминалы",
        "uz": "To‘lov (savdo) terminallari",
        "en": "Payment (POS) terminals"
      },
      "subtitle": {
        "ru": "Подключение торгового эквайринга для приёма безналичных платежей в магазинах, ресторанах и сервисных точках.",
        "uz": "Do‘konlar, restoranlar va xizmat ko‘rsatish nuqtalarida naqdsiz to‘lovlarni qabul qilish uchun savdo ekvayringini ulash.",
        "en": "Merchant acquiring for cashless payments in shops, restaurants and service outlets."
      },
      "heroMetricLabel": {
        "ru": "Платёжные системы",
        "uz": "To‘lov tizimlari",
        "en": "Payment systems"
      },
      "heroMetricValue": {
        "ru": "Uzcard / Humo",
        "uz": "",
        "en": ""
      },
      "heroMetricSub": {
        "ru": "+ Visa / Mastercard",
        "uz": "",
        "en": ""
      },
      "heroFacts": [
        {
          "id": "terminaly-fact-1",
          "label": {
            "ru": "Зачисление",
            "uz": "Kirim",
            "en": "Crediting"
          },
          "value": {
            "ru": "На расчётный счёт",
            "uz": "Hisob-kitob hisobvarag‘iga",
            "en": "To the settlement account"
          }
        },
        {
          "id": "terminaly-fact-2",
          "label": {
            "ru": "Установка",
            "uz": "O‘rnatish",
            "en": "Installation"
          },
          "value": {
            "ru": "Во всех регионах",
            "uz": "Barcha hududlarda",
            "en": "In all regions"
          }
        },
        {
          "id": "terminaly-fact-3",
          "label": {
            "ru": "Поддержка",
            "uz": "Qo‘llab-quvvatlash",
            "en": "Support"
          },
          "value": {
            "ru": "1287 / сервис-центр",
            "uz": "1287 / servis markazi",
            "en": "1287 / service centre"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "terminaly-cond-1",
          "label": {
            "ru": "Приём карт",
            "uz": "Kartalarni qabul qilish",
            "en": "Cards accepted"
          },
          "value": {
            "ru": "Uzcard, Humo, Visa, MasterCard",
            "uz": "",
            "en": ""
          }
        },
        {
          "note": "",
          "id": "terminaly-cond-2",
          "label": {
            "ru": "Тарифы",
            "uz": "Tariflar",
            "en": "Tariffs"
          },
          "value": {
            "ru": "По утверждённому тарифу на терминалы",
            "uz": "Terminallar uchun tasdiqlangan tarif bo‘yicha",
            "en": "Per the approved terminal tariff"
          }
        },
        {
          "note": "",
          "id": "terminaly-cond-3",
          "label": {
            "ru": "Обслуживание",
            "uz": "Xizmat ko‘rsatish",
            "en": "Service"
          },
          "value": {
            "ru": "Аренда или подключение собственного терминала",
            "uz": "Ijaraga olish yoki o‘z terminalini ulash",
            "en": "Rent a terminal or connect your own"
          }
        }
      ],
      "documents": [
        {
          "id": "terminaly-doc-1",
          "text": {
            "ru": "Заявление на установку / аренду торгового терминала",
            "uz": "Savdo terminalini o‘rnatish / ijaraga olish uchun ariza",
            "en": "Application to install / rent a POS terminal"
          }
        },
        {
          "id": "terminaly-doc-2",
          "text": {
            "ru": "Реквизиты расчётного счёта в ЧАБ «Трастбанк»",
            "uz": "«Trastbank» XABdagi hisob-kitob hisobvarag‘i rekvizitlari",
            "en": "Trustbank settlement account details"
          }
        },
        {
          "id": "terminaly-doc-3",
          "text": {
            "ru": "Учредительные документы и договор аренды/собственности точки",
            "uz": "Ta’sis hujjatlari va savdo nuqtasi ijarasi/mulki shartnomasi",
            "en": "Founding documents and outlet lease/ownership agreement"
          }
        }
      ],
      "benefits": [
        {
          "id": "terminaly-benefit-1",
          "text": {
            "ru": "Рост среднего чека за счёт безналичной оплаты",
            "uz": "Naqdsiz to‘lov hisobiga o‘rtacha chekning oshishi",
            "en": "Higher average ticket with card payments"
          }
        },
        {
          "id": "terminaly-benefit-2",
          "text": {
            "ru": "Безопасность и сокращение объёма работы с наличностью",
            "uz": "Xavfsizlik va naqd pul bilan ishlash hajmining kamayishi",
            "en": "Safety and less cash handling"
          }
        },
        {
          "id": "terminaly-benefit-3",
          "text": {
            "ru": "Оперативное зачисление выручки на счёт компании",
            "uz": "Tushumni kompaniya hisobiga tezkor o‘tkazish",
            "en": "Prompt crediting of revenue to your account"
          }
        }
      ],
      "faq": [
        {
          "id": "terminaly-faq-1",
          "q": {
            "ru": "Как подключить терминал?",
            "uz": "Terminalni qanday ulash mumkin?",
            "en": "How do I connect a terminal?"
          },
          "a": {
            "ru": "Оставьте онлайн-заявку для бизнеса или обратитесь в обслуживающий филиал банка.",
            "uz": "Biznes uchun onlayn ariza qoldiring yoki xizmat ko‘rsatuvchi bank filialiga murojaat qiling.",
            "en": "Submit an online business application or contact your servicing branch."
          }
        }
      ],
      "id": "terminaly"
    },
    {
      "slug": "zarplatnyj-proekt",
      "category": {
        "ru": "Корпоративные сервисы",
        "uz": "Korporativ xizmatlar",
        "en": "Corporate services"
      },
      "title": {
        "ru": "Зарплатный проект",
        "uz": "Ish haqi loyihasi",
        "en": "Payroll project"
      },
      "subtitle": {
        "ru": "Современная банковская услуга для автоматизации выплаты заработной платы, премий и отпускных сотрудникам вашей компании.",
        "uz": "Kompaniyangiz xodimlariga ish haqi, mukofot va ta’til pullarini to‘lashni avtomatlashtirish uchun zamonaviy bank xizmati.",
        "en": "A modern service that automates salary, bonus and vacation payments to your employees."
      },
      "heroMetricLabel": {
        "ru": "Овердрафт",
        "uz": "Overdraft",
        "en": "Overdraft"
      },
      "heroMetricValue": {
        "ru": "до 3x ЗП",
        "uz": "3 oylik ish haqigacha",
        "en": "up to 3x salary"
      },
      "heroMetricSub": {
        "ru": "для сотрудников по проекту",
        "uz": "loyiha bo‘yicha xodimlar uchun",
        "en": "for employees in the project"
      },
      "heroFacts": [
        {
          "id": "zarplatnyj-proekt-fact-1",
          "label": {
            "ru": "Зачисление",
            "uz": "Kirim",
            "en": "Crediting"
          },
          "value": {
            "ru": "Моментально реестром",
            "uz": "Reyestr bo‘yicha darhol",
            "en": "Instantly by register"
          }
        },
        {
          "id": "zarplatnyj-proekt-fact-2",
          "label": {
            "ru": "Карты",
            "uz": "Kartalar",
            "en": "Cards"
          },
          "value": {
            "ru": "Uzcard / Humo",
            "uz": "",
            "en": ""
          }
        },
        {
          "id": "zarplatnyj-proekt-fact-3",
          "label": {
            "ru": "Издержки",
            "uz": "Xarajatlar",
            "en": "Costs"
          },
          "value": {
            "ru": "Минимум кассовых операций",
            "uz": "Minimal kassa operatsiyalari",
            "en": "Minimal cash handling"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "zarplatnyj-proekt-cond-1",
          "label": {
            "ru": "Выпуск карт",
            "uz": "Kartalar chiqarish",
            "en": "Card issuance"
          },
          "value": {
            "ru": "Для всех сотрудников предприятия",
            "uz": "Korxonaning barcha xodimlari uchun",
            "en": "For all employees"
          }
        },
        {
          "note": "",
          "id": "zarplatnyj-proekt-cond-2",
          "label": {
            "ru": "Овердрафт сотрудникам",
            "uz": "Xodimlarga overdraft",
            "en": "Employee overdraft"
          },
          "value": {
            "ru": "До 3 среднемесячных зарплат, 24% годовых",
            "uz": "3 oylik o‘rtacha ish haqigacha, yillik 24%",
            "en": "Up to 3 average monthly salaries, 24% per annum"
          }
        },
        {
          "note": "",
          "id": "zarplatnyj-proekt-cond-3",
          "label": {
            "ru": "Управление",
            "uz": "Boshqaruv",
            "en": "Management"
          },
          "value": {
            "ru": "Через Интернет-банк по единому реестру",
            "uz": "Internet-bank orqali yagona reyestr bo‘yicha",
            "en": "Via the Internet Bank with a single register"
          }
        }
      ],
      "documents": [
        {
          "id": "zarplatnyj-proekt-doc-1",
          "text": {
            "ru": "Договор на перевод зарплаты и эквивалентных платежей на карты",
            "uz": "Ish haqi va unga tenglashtirilgan to‘lovlarni kartalarga o‘tkazish shartnomasi",
            "en": "Agreement on transferring salaries and equivalent payments to cards"
          }
        },
        {
          "id": "zarplatnyj-proekt-doc-2",
          "text": {
            "ru": "Платёжная ведомость и реестр сотрудников",
            "uz": "To‘lov qaydnomasi va xodimlar reyestri",
            "en": "Payroll statement and employee register"
          }
        },
        {
          "id": "zarplatnyj-proekt-doc-3",
          "text": {
            "ru": "Заявление на выпуск зарплатных карт",
            "uz": "Ish haqi kartalarini chiqarish uchun ariza",
            "en": "Application to issue payroll cards"
          }
        }
      ],
      "benefits": [
        {
          "id": "zarplatnyj-proekt-benefit-1",
          "text": {
            "ru": "Сокращение времени и расходов на выплату зарплаты",
            "uz": "Ish haqini to‘lashga sarflanadigan vaqt va xarajatlarni qisqartirish",
            "en": "Less time and money spent on payroll"
          }
        },
        {
          "id": "zarplatnyj-proekt-benefit-2",
          "text": {
            "ru": "Исключение рисков перевозки и хранения наличных",
            "uz": "Naqd pulni tashish va saqlash xavflarini bartaraf etish",
            "en": "No risks of transporting and storing cash"
          }
        },
        {
          "id": "zarplatnyj-proekt-benefit-3",
          "text": {
            "ru": "Льготные условия по кредитам и овердрафту для сотрудников",
            "uz": "Xodimlar uchun kredit va overdraft bo‘yicha imtiyozli shartlar",
            "en": "Preferential loan and overdraft terms for employees"
          }
        }
      ],
      "faq": [
        {
          "id": "zarplatnyj-proekt-faq-1",
          "q": {
            "ru": "Какие преимущества получают сотрудники?",
            "uz": "Xodimlar qanday afzalliklarga ega bo‘ladi?",
            "en": "What do employees get?"
          },
          "a": {
            "ru": "Удобное получение зарплаты, доступ к приложению Trastpay и возможность оформления овердрафта до 3 зарплат.",
            "uz": "Ish haqini qulay olish, Trastpay ilovasidan foydalanish va 3 oylik ish haqigacha overdraft rasmiylashtirish imkoniyati.",
            "en": "Convenient salary payments, access to the Trastpay app and an overdraft of up to 3 salaries."
          }
        }
      ],
      "id": "zarplatnyj-proekt"
    },
    {
      "slug": "faktoring",
      "category": {
        "ru": "Финансирование бизнеса",
        "uz": "Biznesni moliyalashtirish",
        "en": "Business financing"
      },
      "title": {
        "ru": "Факторинговые услуги",
        "uz": "Faktoring xizmatlari",
        "en": "Factoring services"
      },
      "subtitle": {
        "ru": "Выкуп дебиторской задолженности и финансирование под уступку денежного требования для корпоративных клиентов банка.",
        "uz": "Bankning korporativ mijozlari uchun debitorlik qarzini sotib olish va pul talabini o‘tkazish evaziga moliyalashtirish.",
        "en": "Purchase of receivables and financing against assignment of claims for the bank's corporate clients."
      },
      "heroMetricLabel": {
        "ru": "Срок",
        "uz": "Muddat",
        "en": "Term"
      },
      "heroMetricValue": {
        "ru": "до 90 дней",
        "uz": "90 kungacha",
        "en": "up to 90 days"
      },
      "heroMetricSub": {
        "ru": "открытый и закрытый тип",
        "uz": "ochiq va yopiq turdagi",
        "en": "open and closed"
      },
      "heroFacts": [
        {
          "id": "faktoring-fact-1",
          "label": {
            "ru": "Дисконт (UZS)",
            "uz": "Diskont (UZS)",
            "en": "Discount (UZS)"
          },
          "value": "2% – 8%"
        },
        {
          "id": "faktoring-fact-2",
          "label": {
            "ru": "Дисконт (FX)",
            "uz": "Diskont (valyuta)",
            "en": "Discount (FX)"
          },
          "value": "1,5% – 10%"
        },
        {
          "id": "faktoring-fact-3",
          "label": {
            "ru": "Условие",
            "uz": "Shart",
            "en": "Condition"
          },
          "value": {
            "ru": "Основной счёт в Трастбанке",
            "uz": "Trastbankda asosiy hisobvaraq",
            "en": "Primary account at Trustbank"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "faktoring-cond-1",
          "label": {
            "ru": "Срок финансирования",
            "uz": "Moliyalashtirish muddati",
            "en": "Financing term"
          },
          "value": {
            "ru": "До 90 дней",
            "uz": "90 kungacha",
            "en": "Up to 90 days"
          }
        },
        {
          "note": "",
          "id": "faktoring-cond-2",
          "label": {
            "ru": "Дисконт (сум)",
            "uz": "Diskont (so‘m)",
            "en": "Discount (UZS)"
          },
          "value": {
            "ru": "От 2% до 8%",
            "uz": "2% dan 8% gacha",
            "en": "From 2% to 8%"
          }
        },
        {
          "note": "",
          "id": "faktoring-cond-3",
          "label": {
            "ru": "Дисконт (ин. валюта)",
            "uz": "Diskont (xorijiy valyuta)",
            "en": "Discount (foreign currency)"
          },
          "value": {
            "ru": "От 1,5% до 10%",
            "uz": "1,5% dan 10% gacha",
            "en": "From 1.5% to 10%"
          }
        },
        {
          "note": "",
          "id": "faktoring-cond-4",
          "label": {
            "ru": "Требования",
            "uz": "Talablar",
            "en": "Requirements"
          },
          "value": {
            "ru": "Отсутствие картотеки №2 и просрочек",
            "uz": "2-son kartoteka va muddati o‘tgan qarzlarning yo‘qligi",
            "en": "No card file No. 2 and no arrears"
          }
        }
      ],
      "documents": [
        {
          "id": "faktoring-doc-1",
          "text": {
            "ru": "Заявка на факторинговое обслуживание",
            "uz": "Faktoring xizmati uchun ariza",
            "en": "Factoring application"
          }
        },
        {
          "id": "faktoring-doc-2",
          "text": {
            "ru": "Контракт с дебитором и акты выполненных работ / отгрузки",
            "uz": "Debitor bilan shartnoma va bajarilgan ishlar / jo‘natish dalolatnomalari",
            "en": "Contract with the debtor and acceptance / shipping certificates"
          }
        },
        {
          "id": "faktoring-doc-3",
          "text": {
            "ru": "Финансовая отчётность за последний отчётный период",
            "uz": "Oxirgi hisobot davri uchun moliyaviy hisobot",
            "en": "Financial statements for the last reporting period"
          }
        }
      ],
      "benefits": [
        {
          "id": "faktoring-benefit-1",
          "text": {
            "ru": "Быстрое пополнение оборотных средств без залога",
            "uz": "Aylanma mablag‘larni garovsiz tezkor to‘ldirish",
            "en": "Fast working capital without collateral"
          }
        },
        {
          "id": "faktoring-benefit-2",
          "text": {
            "ru": "Защита от кассовых разрывов при отсрочке платежа",
            "uz": "To‘lov kechiktirilganda kassa uzilishlaridan himoya",
            "en": "Protection from cash gaps on deferred payments"
          }
        },
        {
          "id": "faktoring-benefit-3",
          "text": {
            "ru": "Оформление открытого и закрытого факторинга",
            "uz": "Ochiq va yopiq faktoringni rasmiylashtirish",
            "en": "Open and closed factoring"
          }
        }
      ],
      "faq": [
        {
          "id": "faktoring-faq-1",
          "q": {
            "ru": "Кто может воспользоваться факторингом?",
            "uz": "Faktoringdan kim foydalanishi mumkin?",
            "en": "Who can use factoring?"
          },
          "a": {
            "ru": "Юридические лица с основным счётом в ЧАБ «Трастбанк», не имеющие картотеки №2 и просроченной задолженности.",
            "uz": "«Trastbank» XABda asosiy hisobvarag‘i bo‘lgan, 2-son kartotekasi va muddati o‘tgan qarzi bo‘lmagan yuridik shaxslar.",
            "en": "Legal entities with a primary account at Trustbank, no card file No. 2 and no overdue debt."
          }
        }
      ],
      "id": "faktoring"
    },
    {
      "slug": "tsennye-bumagi",
      "category": {
        "ru": "Инвестиции и ценные бумаги",
        "uz": "Investitsiyalar va qimmatli qog‘ozlar",
        "en": "Investments & securities"
      },
      "title": {
        "ru": "Операции с ценными бумагами",
        "uz": "Qimmatli qog‘ozlar bilan operatsiyalar",
        "en": "Securities operations"
      },
      "subtitle": {
        "ru": "Эмиссионная и инвестиционная деятельность банка: акции, корпоративные облигации, депозитные и сберегательные сертификаты.",
        "uz": "Bankning emissiya va investitsiya faoliyati: aksiyalar, korporativ obligatsiyalar, depozit va jamg‘arma sertifikatlari.",
        "en": "The bank's issuance and investment activities: shares, corporate bonds, deposit and savings certificates."
      },
      "heroMetricLabel": {
        "ru": "Листинг РФБ «Тошкент»",
        "uz": "«Toshkent» RFB listingi",
        "en": "Tashkent Stock Exchange listing"
      },
      "heroMetricValue": {
        "ru": "Категория «А»",
        "uz": "«A» toifasi",
        "en": "Category «A»"
      },
      "heroMetricSub": {
        "ru": "Тикер TRSB",
        "uz": "TRSB tikeri",
        "en": "Ticker TRSB"
      },
      "heroFacts": [
        {
          "id": "tsennye-bumagi-fact-1",
          "label": {
            "ru": "Инструменты",
            "uz": "Vositalar",
            "en": "Instruments"
          },
          "value": {
            "ru": "Акции, облигации, сертификаты",
            "uz": "Aksiyalar, obligatsiyalar, sertifikatlar",
            "en": "Shares, bonds, certificates"
          }
        },
        {
          "id": "tsennye-bumagi-fact-2",
          "label": {
            "ru": "Деятельность",
            "uz": "Faoliyat",
            "en": "Activities"
          },
          "value": {
            "ru": "Эмиссионная и инвестиционная",
            "uz": "Emissiya va investitsiya",
            "en": "Issuance and investment"
          }
        },
        {
          "id": "tsennye-bumagi-fact-3",
          "label": {
            "ru": "Консультации",
            "uz": "Maslahatlar",
            "en": "Advice"
          },
          "value": {
            "ru": "Казначейство банка",
            "uz": "Bank g‘aznachiligi",
            "en": "Bank treasury"
          }
        }
      ],
      "conditions": [
        {
          "note": "",
          "id": "tsennye-bumagi-cond-1",
          "label": {
            "ru": "Эмиссия",
            "uz": "Emissiya",
            "en": "Issuance"
          },
          "value": {
            "ru": "Акции, корпоративные облигации, сертификаты",
            "uz": "Aksiyalar, korporativ obligatsiyalar, sertifikatlar",
            "en": "Shares, corporate bonds, certificates"
          }
        },
        {
          "note": "",
          "id": "tsennye-bumagi-cond-2",
          "label": {
            "ru": "Инвестиции",
            "uz": "Investitsiyalar",
            "en": "Investments"
          },
          "value": {
            "ru": "Покупка долговых ценных бумаг и долевое участие",
            "uz": "Qarz qimmatli qog‘ozlarini sotib olish va ulushli ishtirok",
            "en": "Debt securities and equity stakes"
          }
        },
        {
          "note": "",
          "id": "tsennye-bumagi-cond-3",
          "label": {
            "ru": "Биржа",
            "uz": "Birja",
            "en": "Exchange"
          },
          "value": {
            "ru": "Член РФБ «Тошкент», высшая категория «А»",
            "uz": "«Toshkent» RFB a’zosi, oliy «A» toifasi",
            "en": "Member of the Tashkent Stock Exchange, top category «A»"
          }
        }
      ],
      "documents": [
        {
          "id": "tsennye-bumagi-doc-1",
          "text": {
            "ru": "Заявление на проведение операций с ценными бумагами",
            "uz": "Qimmatli qog‘ozlar bilan operatsiyalar o‘tkazish uchun ariza",
            "en": "Application for securities operations"
          }
        },
        {
          "id": "tsennye-bumagi-doc-2",
          "text": {
            "ru": "Учредительные документы компании",
            "uz": "Kompaniyaning ta’sis hujjatlari",
            "en": "Company founding documents"
          }
        },
        {
          "id": "tsennye-bumagi-doc-3",
          "text": {
            "ru": "Договор на обслуживание",
            "uz": "Xizmat ko‘rsatish shartnomasi",
            "en": "Service agreement"
          }
        }
      ],
      "benefits": [
        {
          "id": "tsennye-bumagi-benefit-1",
          "text": {
            "ru": "Вложение временно свободных средств в надёжные и ликвидные активы",
            "uz": "Vaqtincha bo‘sh mablag‘larni ishonchli va likvid aktivlarga joylashtirish",
            "en": "Invest idle funds in reliable, liquid assets"
          }
        },
        {
          "id": "tsennye-bumagi-benefit-2",
          "text": {
            "ru": "Профессиональные консультации по вопросам инвестирования",
            "uz": "Investitsiya masalalari bo‘yicha professional maslahatlar",
            "en": "Professional investment advice"
          }
        }
      ],
      "faq": [
        {
          "id": "tsennye-bumagi-faq-1",
          "q": {
            "ru": "Где узнать подробнее об условиях?",
            "uz": "Shartlar haqida batafsil qayerdan bilish mumkin?",
            "en": "Where can I learn more about the terms?"
          },
          "a": {
            "ru": "Оставьте заявку через форму для бизнеса или свяжитесь с головным офисом по номеру +998 78 140-00-88.",
            "uz": "Biznes uchun shakl orqali ariza qoldiring yoki bosh ofis bilan +998 78 140-00-88 raqami orqali bog‘laning.",
            "en": "Submit a request via the business form or call the head office at +998 78 140-00-88."
          }
        }
      ],
      "id": "tsennye-bumagi"
    }
  ],
  "credits": {
    "hero": {
      "tag": {
        "ru": "Юридическим лицам и ИП",
        "uz": "",
        "en": ""
      },
      "title": {
        "ru": "Кредиты и\nфинансирование\nдля бизнеса",
        "uz": "Biznes uchun kreditlar va moliyalashtirish",
        "en": "Business loans and financing"
      },
      "text": {
        "ru": "15 программ: оборотные средства, инвестиции, транспорт, отраслевые программы и факторинг. Подберём решение под задачу бизнеса.",
        "uz": "",
        "en": ""
      },
      "primary": {
        "label": {
          "ru": "Подобрать кредит",
          "uz": "",
          "en": ""
        },
        "href": "#lead"
      },
      "secondary": {
        "label": {
          "ru": "Все программы",
          "uz": "",
          "en": ""
        },
        "href": "#programs"
      },
      "stats": [
        {
          "id": "hero-stat-1",
          "value": {
            "ru": "до 10 млрд сум",
            "uz": "10 mlrd so‘mgacha",
            "en": "up to UZS 10 bn"
          },
          "label": {
            "ru": "сумма кредита",
            "uz": "",
            "en": ""
          }
        },
        {
          "id": "hero-stat-2",
          "value": {
            "ru": "от 13%",
            "uz": "",
            "en": ""
          },
          "label": {
            "ru": "ставка в валюте",
            "uz": "",
            "en": ""
          }
        },
        {
          "id": "hero-stat-3",
          "value": {
            "ru": "до 60 мес.",
            "uz": "60 oygacha",
            "en": "up to 60 months"
          },
          "label": {
            "ru": "срок кредита",
            "uz": "",
            "en": ""
          }
        }
      ],
      "image": "/images/business-credits/hero-card-phone.jpg"
    },
    "tasks": [
      {
        "id": "working",
        "label": {
          "ru": "Пополнить оборот",
          "uz": "",
          "en": ""
        },
        "icon": "wallet",
        "group": "working"
      },
      {
        "id": "invest",
        "label": {
          "ru": "Инвестировать в развитие",
          "uz": "",
          "en": ""
        },
        "icon": "trending",
        "group": "invest"
      },
      {
        "id": "transport",
        "label": {
          "ru": "Купить транспорт",
          "uz": "",
          "en": ""
        },
        "icon": "truck",
        "group": "transport"
      },
      {
        "id": "factoring",
        "label": {
          "ru": "Получить оплату раньше",
          "uz": "",
          "en": ""
        },
        "icon": "invoice",
        "group": "transport"
      },
      {
        "id": "refinance",
        "label": {
          "ru": "Перекредитоваться",
          "uz": "",
          "en": ""
        },
        "icon": "refresh",
        "group": "transport"
      },
      {
        "id": "industry",
        "label": {
          "ru": "Отраслевые программы",
          "uz": "Tarmoq dasturlari",
          "en": "Industry programmes"
        },
        "icon": "factory",
        "group": "industry"
      }
    ],
    "popular": [
      {
        "id": "popular-1",
        "title": {
          "ru": "Андеррайтер",
          "uz": "",
          "en": ""
        },
        "text": {
          "ru": "Оборотный кредит до 10 млрд сум\nна срок до 36 мес. Возобновляемая линия",
          "uz": "",
          "en": ""
        },
        "href": "/biznes/kredity/underwriter",
        "image": "/images/business-credits/popular-underwriter.jpg"
      },
      {
        "id": "popular-2",
        "title": {
          "ru": "Автокредит для бизнеса",
          "uz": "",
          "en": ""
        },
        "text": {
          "ru": "Легковые, грузовые авто и автобусы\nот официальных дилеров. От 22% годовых",
          "uz": "",
          "en": ""
        },
        "href": "/biznes/kredity/avtokredit",
        "image": "/images/business-credits/popular-auto.jpg"
      },
      {
        "id": "popular-3",
        "title": {
          "ru": "Кредит «Express»",
          "uz": "",
          "en": ""
        },
        "text": {
          "ru": "До 10 млрд сум,\nв том числе наличными",
          "uz": "",
          "en": ""
        },
        "href": "/biznes/express",
        "image": "/images/business-credits/popular-express.jpg"
      },
      {
        "id": "popular-4",
        "title": {
          "ru": "Факторинг",
          "uz": "Faktoring",
          "en": "Factoring"
        },
        "text": {
          "ru": "Деньги за отгруженный товар сразу.\nДисконт от 2%",
          "uz": "",
          "en": ""
        },
        "href": "/biznes/kredity/faktoring",
        "image": "/images/business-credits/popular-factoring.jpg"
      },
      {
        "id": "popular-5",
        "title": {
          "ru": "Бизнес Валюта",
          "uz": "",
          "en": ""
        },
        "text": {
          "ru": "До 100 000 USD\nот 13% годовых",
          "uz": "",
          "en": ""
        },
        "href": "#programs",
        "image": "/images/business-credits/popular-currency.jpg"
      }
    ],
    "groups": [
      {
        "id": "working",
        "title": {
          "ru": "Оборотные средства",
          "uz": "Aylanma mablag‘lar",
          "en": "Working capital"
        },
        "icon": "wallet",
        "programs": [
          {
            "id": "working-1",
            "title": {
              "ru": "Андеррайтер",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "working-1-chip-1",
                "text": {
                  "ru": "до 10 млрд сум",
                  "uz": "10 mlrd so‘mgacha",
                  "en": "up to UZS 10 bn"
                }
              },
              {
                "id": "working-1-chip-2",
                "text": {
                  "ru": "от 22%",
                  "uz": "22% dan",
                  "en": "from 22%"
                }
              },
              {
                "id": "working-1-chip-3",
                "text": {
                  "ru": "до 36 мес.",
                  "uz": "36 oygacha",
                  "en": "up to 36 months"
                }
              }
            ],
            "href": "/biznes/kredity/underwriter"
          },
          {
            "id": "working-2",
            "title": {
              "ru": "Кредит «Express»",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "working-2-chip-1",
                "text": {
                  "ru": "до 10 млрд сум",
                  "uz": "10 mlrd so‘mgacha",
                  "en": "up to UZS 10 bn"
                }
              },
              {
                "id": "working-2-chip-2",
                "text": {
                  "ru": "от 21%",
                  "uz": "21% dan",
                  "en": "from 21%"
                }
              },
              {
                "id": "working-2-chip-3",
                "text": {
                  "ru": "до 60 мес.",
                  "uz": "60 oygacha",
                  "en": "up to 60 months"
                }
              }
            ],
            "href": "/biznes/express"
          },
          {
            "id": "working-3",
            "title": {
              "ru": "Партнёр бизнеса",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "working-3-chip-1",
                "text": {
                  "ru": "до 3 млрд сум",
                  "uz": "3 mlrd so‘mgacha",
                  "en": "up to UZS 3 bn"
                }
              },
              {
                "id": "working-3-chip-2",
                "text": "20–23%"
              },
              {
                "id": "working-3-chip-3",
                "text": {
                  "ru": "до 36 мес.",
                  "uz": "36 oygacha",
                  "en": "up to 36 months"
                }
              }
            ],
            "href": "/biznes/partnyer-biznesa"
          },
          {
            "id": "working-4",
            "title": {
              "ru": "Пополнение оборотного капитала",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "working-4-chip-1",
                "text": {
                  "ru": "от 24% в сумах",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "working-4-chip-2",
                "text": {
                  "ru": "от 12% в валюте",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "working-4-chip-3",
                "text": {
                  "ru": "до 24 мес.",
                  "uz": "",
                  "en": ""
                }
              }
            ],
            "href": "/biznes/oborotnyy-kapital"
          },
          {
            "id": "working-5",
            "title": {
              "ru": "Бизнес Валюта",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "working-5-chip-1",
                "text": {
                  "ru": "до 100 000 USD",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "working-5-chip-2",
                "text": {
                  "ru": "от 13%",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "working-5-chip-3",
                "text": {
                  "ru": "до 36 мес.",
                  "uz": "36 oygacha",
                  "en": "up to 36 months"
                }
              }
            ],
            "href": "#"
          },
          {
            "id": "working-6",
            "title": {
              "ru": "Кредит для участников биржи",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "working-6-chip-1",
                "text": {
                  "ru": "до 1 млрд сум",
                  "uz": "1 mlrd so‘mgacha",
                  "en": "up to 1 bn sum"
                }
              },
              {
                "id": "working-6-chip-2",
                "text": {
                  "ru": "от 22%",
                  "uz": "22% dan",
                  "en": "from 22%"
                }
              },
              {
                "id": "working-6-chip-3",
                "text": {
                  "ru": "до 12 мес.",
                  "uz": "12 oygacha",
                  "en": "up to 12 months"
                }
              }
            ],
            "href": "#"
          }
        ]
      },
      {
        "id": "invest",
        "title": {
          "ru": "Инвестиции и развитие",
          "uz": "",
          "en": ""
        },
        "icon": "trending",
        "programs": [
          {
            "id": "invest-1",
            "title": {
              "ru": "Инвестиционный кредит",
              "uz": "Investitsiya krediti",
              "en": "Investment loan"
            },
            "chips": [
              {
                "id": "invest-1-chip-1",
                "text": {
                  "ru": "до 70% проекта",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "invest-1-chip-2",
                "text": {
                  "ru": "от 24%",
                  "uz": "24% dan",
                  "en": "from 24%"
                }
              },
              {
                "id": "invest-1-chip-3",
                "text": {
                  "ru": "до 60 мес.",
                  "uz": "60 oygacha",
                  "en": "up to 60 months"
                }
              }
            ],
            "href": "/biznes/kredity/investicionnyj"
          },
          {
            "id": "invest-2",
            "title": {
              "ru": "Развитие бизнеса и новые рабочие места",
              "uz": "Biznesni rivojlantirish va yangi ish o‘rinlari",
              "en": "Business growth and new jobs"
            },
            "chips": [
              {
                "id": "invest-2-chip-1",
                "text": {
                  "ru": "условия программы",
                  "uz": "",
                  "en": ""
                }
              }
            ],
            "href": "/biznes/kredit-rabochiye-mesta"
          },
          {
            "id": "invest-3",
            "title": {
              "ru": "Capital house",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "invest-3-chip-1",
                "text": {
                  "ru": "условия программы",
                  "uz": "",
                  "en": ""
                }
              }
            ],
            "href": "/biznes/capital-house"
          },
          {
            "id": "invest-4",
            "title": {
              "ru": "Строительство «Янги Узбекистон»",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "invest-4-chip-1",
                "text": {
                  "ru": "ставка ЦБ + 2%",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "invest-4-chip-2",
                "text": {
                  "ru": "до 18 мес.",
                  "uz": "",
                  "en": ""
                }
              }
            ],
            "href": "/biznes/yangi-uzbekiston"
          },
          {
            "id": "invest-5",
            "title": {
              "ru": "Зелёное финансирование",
              "uz": "Yashil moliyalashtirish",
              "en": "Green financing"
            },
            "chips": [
              {
                "id": "invest-5-chip-1",
                "text": {
                  "ru": "условия программы",
                  "uz": "",
                  "en": ""
                }
              }
            ],
            "href": "/biznes/zelenoe-finansirovanie"
          }
        ]
      },
      {
        "id": "industry",
        "title": {
          "ru": "Отраслевые программы",
          "uz": "Tarmoq dasturlari",
          "en": "Industry programmes"
        },
        "icon": "factory",
        "programs": [
          {
            "id": "industry-1",
            "title": {
              "ru": "Кредит для туризма",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "industry-1-chip-1",
                "text": {
                  "ru": "до 60 мес.",
                  "uz": "60 oygacha",
                  "en": "up to 60 months"
                }
              },
              {
                "id": "industry-1-chip-2",
                "text": {
                  "ru": "компенсация «2+3»",
                  "uz": "",
                  "en": ""
                }
              }
            ],
            "href": "/biznes/kredity/turizm"
          },
          {
            "id": "industry-2",
            "title": {
              "ru": "Текстильные предприятия",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "industry-2-chip-1",
                "text": {
                  "ru": "от 16% в сумах",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "industry-2-chip-2",
                "text": {
                  "ru": "от 6% в валюте",
                  "uz": "",
                  "en": ""
                }
              }
            ],
            "href": "/biznes/tekstil-revolver"
          },
          {
            "id": "industry-3",
            "title": {
              "ru": "Кредит для экспортёров",
              "uz": "",
              "en": ""
            },
            "chips": [
              {
                "id": "industry-3-chip-1",
                "text": {
                  "ru": "маржа от 2%",
                  "uz": "",
                  "en": ""
                }
              },
              {
                "id": "industry-3-chip-2",
                "text": {
                  "ru": "до 36 мес.",
                  "uz": "36 oygacha",
                  "en": "up to 36 months"
                }
              }
            ],
            "href": "/biznes/eksport-oborotnye"
          }
        ]
      }
    ],
    "transport": {
      "title": {
        "ru": "Транспорт для бизнеса",
        "uz": "",
        "en": ""
      },
      "text": {
        "ru": "Prestij Avto и Avto Start — легковые, грузовые авто и автобусы у официальных дилеров",
        "uz": "",
        "en": ""
      },
      "stats": [
        {
          "id": "transport-stat-1",
          "value": "22–24%",
          "label": {
            "ru": "ставка",
            "uz": "",
            "en": ""
          }
        },
        {
          "id": "transport-stat-2",
          "value": {
            "ru": "до 60 мес.",
            "uz": "60 oygacha",
            "en": "up to 60 months"
          },
          "label": {
            "ru": "срок",
            "uz": "",
            "en": ""
          }
        },
        {
          "id": "transport-stat-3",
          "value": {
            "ru": "от 0%",
            "uz": "",
            "en": ""
          },
          "label": {
            "ru": "первый взнос",
            "uz": "",
            "en": ""
          }
        }
      ],
      "cta": {
        "label": {
          "ru": "Подобрать транспорт",
          "uz": "",
          "en": ""
        },
        "href": "/biznes/kredity/avtokredit"
      }
    },
    "sideCards": [
      {
        "id": "side-1",
        "icon": "invoice",
        "title": {
          "ru": "Факторинг",
          "uz": "Faktoring",
          "en": "Factoring"
        },
        "text": {
          "ru": "Банк выкупит дебиторскую задолженность — деньги за поставку сразу, без залога.",
          "uz": "",
          "en": ""
        },
        "chips": [
          {
            "id": "side-1-chip-1",
            "text": {
              "ru": "до 90 дней",
              "uz": "90 kungacha",
              "en": "up to 90 days"
            }
          },
          {
            "id": "side-1-chip-2",
            "text": {
              "ru": "дисконт от 2%",
              "uz": "",
              "en": ""
            }
          },
          {
            "id": "side-1-chip-3",
            "text": {
              "ru": "без залога",
              "uz": "garovsiz",
              "en": "no collateral"
            }
          }
        ],
        "href": "/biznes/kredity/faktoring"
      },
      {
        "id": "side-2",
        "icon": "refresh",
        "title": {
          "ru": "Рефинансирование",
          "uz": "Qayta moliyalashtirish",
          "en": "Refinancing"
        },
        "text": {
          "ru": "Перенесите кредит другого банка в Трастбанк и снизьте ставку.",
          "uz": "",
          "en": ""
        },
        "chips": [
          {
            "id": "side-2-chip-1",
            "text": {
              "ru": "до 10 млрд сум",
              "uz": "10 mlrd so‘mgacha",
              "en": "up to UZS 10 bn"
            }
          },
          {
            "id": "side-2-chip-2",
            "text": {
              "ru": "от 20%",
              "uz": "20% dan",
              "en": "from 20%"
            }
          },
          {
            "id": "side-2-chip-3",
            "text": {
              "ru": "льгота до 12 мес.",
              "uz": "",
              "en": ""
            }
          }
        ],
        "href": "/biznes/kredity/refinans"
      }
    ],
    "lead": {
      "title": {
        "ru": "Подберём кредит под задачу бизнеса",
        "uz": "",
        "en": ""
      },
      "text": {
        "ru": "Оставьте контакты — менеджер перезвонит, уточнит задачу и предложит подходящую программу.",
        "uz": "",
        "en": ""
      },
      "tabs": [
        {
          "id": "lead-tab-1",
          "text": {
            "ru": "Юридическое лицо",
            "uz": "",
            "en": ""
          }
        },
        {
          "id": "lead-tab-2",
          "text": {
            "ru": "ИП",
            "uz": "",
            "en": ""
          }
        }
      ],
      "companyPlaceholder": {
        "ru": "Название компании или ИНН",
        "uz": "",
        "en": ""
      },
      "phonePlaceholder": "+998 __ ___ __ __",
      "phoneLabel": {
        "ru": "Телефон",
        "uz": "Telefon",
        "en": "Phone"
      },
      "submit": {
        "ru": "Подобрать кредит",
        "uz": "",
        "en": ""
      },
      "consent": {
        "ru": "Нажимая кнопку, вы соглашаетесь на обработку персональных данных",
        "uz": "",
        "en": ""
      }
    },
    "faq": [
      {
        "id": "bc-faq-1",
        "text": {
          "ru": "Какой кредит выбрать для пополнения оборотных средств?",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bc-faq-2",
        "text": {
          "ru": "Чем возобновляемая линия отличается от обычного кредита?",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bc-faq-3",
        "text": {
          "ru": "Могут ли получить кредит ИП?",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bc-faq-4",
        "text": {
          "ru": "Что можно оставить в залог?",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bc-faq-5",
        "text": {
          "ru": "Можно ли получить кредит, если бизнесу меньше 12 месяцев?",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bc-faq-6",
        "text": {
          "ru": "Сколько рассматривается заявка?",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bc-faq-7",
        "text": {
          "ru": "Какие документы нужны для заявки?",
          "uz": "",
          "en": ""
        }
      }
    ],
    "appBanner": {
      "title": {
        "ru": "Trastbank Business",
        "uz": "",
        "en": ""
      },
      "text": {
        "ru": "Трастбанк Бизнес»: ваш финансовый директор в кармане",
        "uz": "",
        "en": ""
      },
      "primary": {
        "label": {
          "ru": "Скачать приложение",
          "uz": "Ilovani yuklab olish",
          "en": "Download the app"
        },
        "href": "#"
      },
      "secondary": {
        "label": {
          "ru": "Узнать больше",
          "uz": "Batafsil",
          "en": "Learn more"
        },
        "href": "/biznes"
      },
      "image": "/images/business-credits/app-banner-phone.jpg"
    }
  }
};

export const DEFAULT_ABOUT: Record<string, unknown> = {
  "management": {
    "bookingUrl": "https://qabulxona.trastbank.uz/ru/",
    "members": [
      {
        "id": "member-1",
        "name": {
          "ru": "Нормухамедов Сардор Рифатович",
          "uz": "Normuxamedov Sardor Rifatovich",
          "en": "Sardor Normukhamedov"
        },
        "position": {
          "ru": "Председатель Правления",
          "uz": "Boshqaruv Raisi",
          "en": "Chairman of the Management Board"
        },
        "duties": {
          "ru": "Общий надзор за деятельностью Правления. Департаменты: персонал, юридический, риски, стратегия, безопасность и IT, проблемные активы; Секретариат, Информационная служба, Управление делами, Исполнительный аппарат.",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "ТФИ (2002), БФА РУз (2007) — банковское дело",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 2002, в должности с 2017",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 08:00–11:00",
          "uz": "",
          "en": ""
        },
        "phone": "(+99871) 207-62-01"
      },
      {
        "id": "member-2",
        "name": {
          "ru": "Габбазов Камил Габбазович",
          "uz": "Gabbazov Kamil Gabbazovich",
          "en": "Kamil Gabbazov"
        },
        "position": {
          "ru": "Заместитель Председателя Правления",
          "uz": "Boshqaruv Raisining o‘rinbosari",
          "en": "Deputy Chairman of the Management Board"
        },
        "duties": {
          "ru": "Кредитный департамент, экономический анализ, бухучёт, иностранные кредитные линии, МСФО. Офисы «Ташкент», «Дархан», «Карши», «Джизак», «Бухара», ООО «Траст Лизинг». Председатель Кредитной комиссии.",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "ТашГУ (1999), ТФИ (2006) — менеджмент, бухучёт",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 1995, в должности с 2017",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 08:00–11:00",
          "uz": "",
          "en": ""
        },
        "phone": "(+99871) 207-62-05"
      },
      {
        "id": "member-3",
        "name": {
          "ru": "Курганов Зиёвуддин Мухиддинович",
          "uz": "Qo‘rg‘onov Ziyovuddin Muhiddinovich",
          "en": "Ziyovuddin Kurganov"
        },
        "position": {
          "ru": "Заместитель Председателя Правления",
          "uz": "Boshqaruv Raisining o‘rinbosari",
          "en": "Deputy Chairman of the Management Board"
        },
        "duties": {
          "ru": "Казначейство, ценные бумаги, защита прав потребителей, инвестиции, ВЭД и валютные операции. ОПЕРУ, офисы «Самарканд», «Бектемир», «Термез».",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "ТФИ (2003), БФА РУз (2008) — налоги, проектное финансирование",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 2003, в должности с 2017",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 08:00–11:00",
          "uz": "",
          "en": ""
        },
        "phone": "(+99871) 207-62-08"
      },
      {
        "id": "member-4",
        "name": {
          "ru": "Мадаминжонов Машхурбек Ёқубжон ўғли",
          "uz": "",
          "en": ""
        },
        "position": {
          "ru": "Заместитель Председателя Правления",
          "uz": "Boshqaruv Raisining o‘rinbosari",
          "en": "Deputy Chairman of the Management Board"
        },
        "duties": {
          "ru": "Розничный бизнес, кассовая работа, пластиковые карты, маркетинг. Офисы «Яккасарой», «Цифровой», «Наманган», «Андижан», «Фергана», ООО «Траст Муамалат».",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "АнДИЭИ (2008), магистратура БФА (2021)",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 2003, в должности с 2026",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 09:00–18:00",
          "uz": "",
          "en": ""
        },
        "phone": ""
      },
      {
        "id": "member-5",
        "name": {
          "ru": "Маматкулов Анвар Бойкузиевич",
          "uz": "",
          "en": ""
        },
        "position": {
          "ru": "Директор Департамента бухучёта и отчётности — главный бухгалтер",
          "uz": "",
          "en": ""
        },
        "duties": {
          "ru": "Департамент бухгалтерского учёта и отчётности.",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "ТГЭУ (2004) — экономика",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 2005, в должности с 2021",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 09:00–18:00",
          "uz": "",
          "en": ""
        },
        "phone": "(+99871) 207-62-09"
      },
      {
        "id": "member-6",
        "name": {
          "ru": "Урманова Сураё Саидахмедовна",
          "uz": "",
          "en": ""
        },
        "position": {
          "ru": "Директор Департамента стратегического развития",
          "uz": "",
          "en": ""
        },
        "duties": {
          "ru": "Департамент стратегического развития.",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "ТашПИ (1979), ТГЭУ (1999) — банковское дело",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 1993, в должности с 2004",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 09:00–18:00",
          "uz": "",
          "en": ""
        },
        "phone": "(+99871) 207-62-11"
      },
      {
        "id": "member-7",
        "name": {
          "ru": "Мухаммедярова Милэуша Фагимовна",
          "uz": "",
          "en": ""
        },
        "position": {
          "ru": "Директор Департамента экономического анализа и статистики",
          "uz": "",
          "en": ""
        },
        "duties": {
          "ru": "Департамент экономического анализа и статистики.",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "ТФИ (1997) — финансы и кредит",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 1991, в должности с 2009",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 09:00–18:00",
          "uz": "",
          "en": ""
        },
        "phone": "(+99871) 207-62-20"
      },
      {
        "id": "member-8",
        "name": {
          "ru": "Хужақулов Лазизжон Бахтиёрович",
          "uz": "",
          "en": ""
        },
        "position": {
          "ru": "Директор Юридического департамента",
          "uz": "",
          "en": ""
        },
        "duties": {
          "ru": "Юридический департамент.",
          "uz": "",
          "en": ""
        },
        "education": "—",
        "experience": "—",
        "hours": {
          "ru": "Пн–Пт 09:00–18:00",
          "uz": "",
          "en": ""
        },
        "phone": ""
      },
      {
        "id": "member-9",
        "name": {
          "ru": "Камбаров Бахром Шавкатович",
          "uz": "",
          "en": ""
        },
        "position": {
          "ru": "Директор Департамента комплаенс-контроля",
          "uz": "",
          "en": ""
        },
        "duties": {
          "ru": "Департамент комплаенс-контроля.",
          "uz": "",
          "en": ""
        },
        "education": {
          "ru": "ТашГУ (1999) — международные экономические отношения",
          "uz": "",
          "en": ""
        },
        "experience": {
          "ru": "в банк. системе с 2008, в должности с 2009",
          "uz": "",
          "en": ""
        },
        "hours": {
          "ru": "Пн–Пт 09:00–18:00",
          "uz": "",
          "en": ""
        },
        "phone": "(+99871) 244-76-51"
      },
      {
        "id": "member-10",
        "name": {
          "ru": "Расулов Джамшид Султанмурадович",
          "uz": "",
          "en": ""
        },
        "position": {
          "ru": "Член Правления (должность не указана)",
          "uz": "",
          "en": ""
        },
        "duties": "—",
        "education": "—",
        "experience": "—",
        "hours": {
          "ru": "Пн–Пт 08:00–11:00",
          "uz": "",
          "en": ""
        },
        "phone": ""
      }
    ]
  },
  "ratings": {
    "value": {
      "ru": "B+ / B",
      "uz": "",
      "en": ""
    },
    "source": {
      "ru": "Standard & Poor’s Global Ratings · 28 октября 2025",
      "uz": "",
      "en": ""
    },
    "title": {
      "ru": "Прогноз «Стабильный»",
      "uz": "",
      "en": ""
    },
    "text": {
      "ru": "S&P подтвердило долгосрочный и краткосрочный кредитные рейтинги на уровне «B+/B». Прибыльность выше средней по сектору: доходность средних активов — 6,6% в первой половине 2025 г. Прогноз отражает высокие запасы капитала и стабильную ликвидность.",
      "uz": "",
      "en": ""
    },
    "history": [
      {
        "id": "rating-1",
        "agency": {
          "ru": "Standard & Poor’s",
          "uz": "",
          "en": ""
        },
        "date": "28.10.2025",
        "rating": {
          "ru": "B+ / B",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Стабильный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-2",
        "agency": {
          "ru": "Ahbor-Reyting",
          "uz": "",
          "en": ""
        },
        "date": {
          "ru": "май 2023",
          "uz": "",
          "en": ""
        },
        "rating": {
          "ru": "uzA+",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Позитивный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-3",
        "agency": {
          "ru": "Fitch Ratings",
          "uz": "",
          "en": ""
        },
        "date": "25.11.2021",
        "rating": {
          "ru": "B",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Стабильный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-4",
        "agency": {
          "ru": "Ahbor-Reyting",
          "uz": "",
          "en": ""
        },
        "date": "18.06.2020",
        "rating": {
          "ru": "uzA+",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Позитивный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-5",
        "agency": {
          "ru": "Fitch Ratings",
          "uz": "",
          "en": ""
        },
        "date": {
          "ru": "январь 2018",
          "uz": "",
          "en": ""
        },
        "rating": {
          "ru": "B (устойчивость b)",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Стабильный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-6",
        "agency": {
          "ru": "Fitch Ratings",
          "uz": "",
          "en": ""
        },
        "date": "31.01.2017",
        "rating": {
          "ru": "B (устойчивость b)",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Стабильный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-7",
        "agency": {
          "ru": "Ahbor-Reyting",
          "uz": "",
          "en": ""
        },
        "date": {
          "ru": "январь 2017",
          "uz": "",
          "en": ""
        },
        "rating": {
          "ru": "uzA+",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Стабильный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-8",
        "agency": {
          "ru": "Ahbor-Reyting",
          "uz": "",
          "en": ""
        },
        "date": "2012",
        "rating": {
          "ru": "uzA",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Стабильный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-9",
        "agency": {
          "ru": "Fitch Ratings",
          "uz": "",
          "en": ""
        },
        "date": {
          "ru": "июнь 2011",
          "uz": "",
          "en": ""
        },
        "rating": {
          "ru": "B-",
          "uz": "",
          "en": ""
        },
        "outlook": {
          "ru": "Стабильный",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "rating-10",
        "agency": {
          "ru": "Ахбор-Рейтинг",
          "uz": "",
          "en": ""
        },
        "date": "2007",
        "rating": {
          "ru": "uzB++",
          "uz": "",
          "en": ""
        },
        "outlook": "—"
      }
    ],
    "docs": [
      {
        "id": "rating-doc-1",
        "title": {
          "ru": "Рейтинг 2019 года",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "322.99 KB",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/d06/Reyting-2019-goda.pdf"
      },
      {
        "id": "rating-doc-2",
        "title": {
          "ru": "Рейтинг 2019 года за II квартал",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "192.04 KB",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/86a/Reytingovoe-agentstvo-Akhbor_reyting-2019-god.pdf"
      },
      {
        "id": "rating-doc-3",
        "title": {
          "ru": "Рейтинг 2018 года",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "184.89 KB",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/32b/Ahbor_Reyting-_-2018-.pdf"
      }
    ]
  },
  "businessPlan": {
    "tasks": [
      {
        "id": "bp-task-1",
        "text": {
          "ru": "Повышение степени капитализации банка, укрепление финансово – экономических показателей по достаточности капитала, ликвидности и устойчивости коммерческих банков в рамках требований международных принципов банковского надзора",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-2",
        "text": {
          "ru": "Повышение эффективности деятельности Банка с учётом интересов клиентов, акционеров, партнёров и требований финансового рынка",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-3",
        "text": {
          "ru": "Совершенствование корпоративного управления на основе международных стандартов, принципов ESG, развития системы риск-менеджмента, контроля и комплаенса",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-4",
        "text": {
          "ru": "Укрепление и расширение сотрудничества с международными финансовыми институтами и организациями с целью внедрения инновационных технологий, привлечения инвестиций и расширения продуктовой линейки",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-5",
        "text": {
          "ru": "Повышение доступности банковских услуг путём развития сети офисов банковских услуг и цифровых каналов",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-6",
        "text": {
          "ru": "Обеспечение планового и устойчивого роста бизнеса в ключевых направлениях (корпоративный сектор, розничный сектор, предприниматели)",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-7",
        "text": {
          "ru": "Диверсификация источников привлечения ресурсов и оптимизация структуры активов и обязательств для повышения финансовой устойчивости",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-8",
        "text": {
          "ru": "Развитие клиентской базы, повышение качества обслуживания и уровня лояльности клиентов",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-9",
        "text": {
          "ru": "Внедрение современных банковских продуктов, автоматизация и цифровизация внутренних процессов, использование новых технологий",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-10",
        "text": {
          "ru": "Совершенствование системы управления персоналом, развитие корпоративной культуры, повышение компетенций сотрудников и внедрение эффективных механизмов мотивации",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-11",
        "text": {
          "ru": "Укрепление бренда Банка через эффективную маркетинговую стратегию, PR-активность и современные коммуникационные инструменты",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-12",
        "text": {
          "ru": "Реализация комплексной программы цифровой трансформации, применение технологий искусственного интеллекта, цифровой документооборот",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-13",
        "text": {
          "ru": "Усиление системы информационной безопасности и киберзащиты, широкое использование биометрических и поведенческих технологий в целях идентификации и защиты данных",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-14",
        "text": {
          "ru": "Интеграция ESG-принципов в деятельность Банка, реализация проектов в сфере «зелёного» финансирования и корпоративной социальной ответственности",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-15",
        "text": {
          "ru": "Активное развитие продуктов и сервисов для субъектов предпринимательства",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-16",
        "text": {
          "ru": "Развитие программ финансовой грамотности для клиентов, создание образовательных цифровых сервисов",
          "uz": "",
          "en": ""
        }
      },
      {
        "id": "bp-task-17",
        "text": {
          "ru": "Совершенствование кредитных процессов, оптимизация сроков принятия решений, внедрение скоринговых систем нового поколения",
          "uz": "",
          "en": ""
        }
      }
    ],
    "archive": [
      {
        "id": "bp-doc-1",
        "title": {
          "ru": "Бизнес план 2025",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "185.83 КБ",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/b51/ame0lmn2pr5vjkmp3pmjmnk0epz0c9xw/2025_yil_uchun_biznes_reja_RUS_.pdf"
      },
      {
        "id": "bp-doc-2",
        "title": {
          "ru": "Бизнес план 2024",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "226.08 КБ",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/d2e/z1n0snsvtf7jo0ls8visz9nxuyurbfvt/Biznes_plan_2024-rus_.pdf"
      },
      {
        "id": "bp-doc-3",
        "title": {
          "ru": "Бизнес план 2023",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "153.59 КБ",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/ae0/5cf58rbi8omn7rlb8lv0ofvcfo5jl26e/Biznes-plan-_-2023.pdf"
      },
      {
        "id": "bp-doc-4",
        "title": {
          "ru": "Бизнес план 2022",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "205.03 КБ",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/49f/r27cwd59fwr3bjd2mvr7uwg7ai6vt0bw/Biznes-plan-2022.pdf"
      },
      {
        "id": "bp-doc-5",
        "title": {
          "ru": "Бизнес план 2021",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "139.66 КБ",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/381/srulxy349xxl3htdnd09crb5wn629yth/Biznes-plan-2021.pdf"
      },
      {
        "id": "bp-doc-6",
        "title": {
          "ru": "Бизнес план 2020",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "125.44 КБ",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/6c6/biznes-plan_2020_rus.pdf"
      },
      {
        "id": "bp-doc-7",
        "title": {
          "ru": "Бизнес план 2019",
          "uz": "",
          "en": ""
        },
        "meta": {
          "ru": "5.19 КБ",
          "uz": "",
          "en": ""
        },
        "href": "/upload/medialibrary/8db/biznes-plan_2019_rus.pdf"
      }
    ]
  },
  "charterDocs": [
    {
      "id": "charter-1",
      "title": {
        "ru": "Изменения устава Банка",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "1.50 МБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/810/5wb0vpweoqgfwr0xc8q1chii1n61tod8/izm.-v-Ustav-19.06.2026.pdf"
    },
    {
      "id": "charter-2",
      "title": {
        "ru": "Изменения устава Банка",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "1.42 МБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/658/jdimgausj5wb7qxc3wrzn9my0i83xnn3/Izm.-v-Ustav-24.03.2025.pdf"
    },
    {
      "id": "charter-3",
      "title": {
        "ru": "Изменения устава Банка",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "5.22 МБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/566/mhiibvyocb1wgzyk53w46acxrix6k9j0/Izmeneniya-v-Ustav.pdf"
    },
    {
      "id": "charter-4",
      "title": {
        "ru": "Изменения устава банка",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "2.86 МБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/e22/ym2x89fouq5jbd4rjkojrrlitdcvck72/Izmenenie-Ustav-2023-19_05_.pdf"
    },
    {
      "id": "charter-5",
      "title": {
        "ru": "Изменения устава банка",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "3.91 МБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/f63/6snlzh9h3klefryigpa637o58zzakd92/Ustavga-kiritilgan-o_zgartirishlar.pdf"
    },
    {
      "id": "charter-6",
      "title": {
        "ru": "Изменения устава банка 09.06.2021",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "653.53 КБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/179/Bank-ustavi-_zgartirish-9.06.2021-y..pdf"
    },
    {
      "id": "charter-7",
      "title": {
        "ru": "Устав банка (в новой редакции)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "28.43 МБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/478/Trastbank-rus-_2_.pdf"
    }
  ],
  "legalDocs": [
    {
      "id": "legal-1",
      "title": {
        "ru": "Информация о юридическом лице",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "98.78 КБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/300/Information-about-the-legal-entity.pdf"
    },
    {
      "id": "legal-2",
      "title": {
        "ru": "Выписка из Государственного реестра банков ЦБ РУз (на 01.09.2021)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "3.14 МБ",
        "uz": "",
        "en": ""
      },
      "href": "/upload/medialibrary/b90/Vypiska-iz-Gosreestra-bankov-na-09.09.2021g..pdf"
    }
  ]
};

export const DEFAULT_INVESTORS: Record<string, unknown> = {
  // page texts (heroes, overview, captions) — see default-investors-texts.ts
  ...INVESTORS_TEXT_PARTS,
  "finReports": [
    {
      "id": "fin-2026",
      "year": "2026",
      "docs": [
        {
          "id": "fin-2026-1",
          "title": {
            "ru": "Финансовый отчёт за 6 месяцев 2026 года",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 4,15 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2025",
      "year": "2025",
      "docs": [
        {
          "id": "fin-2025-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2025 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 3,16 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "fin-2025-2",
          "title": {
            "ru": "Финансовый отчёт за 6 месяцев 2025 года",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 5,12 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2024",
      "year": "2024",
      "docs": [
        {
          "id": "fin-2024-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2024 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 2,25 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "fin-2024-2",
          "title": {
            "ru": "Финансовый отчёт за 6 месяцев 2024 года",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 4,39 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2023",
      "year": "2023",
      "docs": [
        {
          "id": "fin-2023-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2023 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 2,70 MB · есть EN",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual",
            "en"
          ]
        },
        {
          "id": "fin-2023-2",
          "title": {
            "ru": "Финансовый отчёт за 6 месяцев 2023 года",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 5,70 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2022",
      "year": "2022",
      "docs": [
        {
          "id": "fin-2022-1",
          "title": {
            "ru": "Результаты отчёта независимых аудиторов 2022 года",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 6,82 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "fin-2022-2",
          "title": {
            "ru": "Результаты аудиторов за I полугодие 2022",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 4,89 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2021",
      "year": "2021",
      "docs": [
        {
          "id": "fin-2021-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2021 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 6,66 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "fin-2021-2",
          "title": {
            "ru": "Результаты аудиторов за I полугодие 2021",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 34,09 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2020",
      "year": "2020",
      "docs": [
        {
          "id": "fin-2020-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2020 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 4,09 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        }
      ]
    },
    {
      "id": "fin-2019",
      "year": "2019",
      "docs": [
        {
          "id": "fin-2019-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2019 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 7,50 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "fin-2019-2",
          "title": {
            "ru": "Результаты аудиторов за 6 месяцев 2019",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 144,63 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2018",
      "year": "2018",
      "docs": [
        {
          "id": "fin-2018-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2018 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 8,08 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "fin-2018-2",
          "title": {
            "ru": "Отчёт аудиторов за 6 месяцев 2018",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Промежуточная · PDF, 2,08 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "interim"
          ]
        }
      ]
    },
    {
      "id": "fin-2017",
      "year": "2017",
      "docs": [
        {
          "id": "fin-2017-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2017 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 3,01 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        }
      ]
    },
    {
      "id": "fin-2016",
      "year": "2016",
      "docs": [
        {
          "id": "fin-2016-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2016 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF, 2,77 MB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        }
      ]
    },
    {
      "id": "fin-2015",
      "year": "2015",
      "docs": [
        {
          "id": "fin-2015-1",
          "title": {
            "ru": "Отчёт независимых аудиторов за 2015 год",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "Годовой аудит · PDF · размер уточняется",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        }
      ]
    }
  ],
  "issuerReports": [
    {
      "id": "issuer-2026",
      "year": "2026",
      "docs": [
        {
          "id": "issuer-2026-1",
          "title": {
            "ru": "Отчёт эмитента за 9 месяцев 2026",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 120,16 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "9m"
          ]
        },
        {
          "id": "issuer-2026-2",
          "title": {
            "ru": "Отчёт эмитента за полугодие 2026",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 120,59 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "half"
          ]
        },
        {
          "id": "issuer-2026-3",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2026",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 120,50 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        }
      ]
    },
    {
      "id": "issuer-2025",
      "year": "2025",
      "docs": [
        {
          "id": "issuer-2025-1",
          "title": {
            "ru": "Годовой отчёт эмитента за 2025",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 272,20 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "issuer-2025-2",
          "title": {
            "ru": "Отчёт эмитента за 9 месяцев 2025",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 120,46 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "9m"
          ]
        },
        {
          "id": "issuer-2025-3",
          "title": {
            "ru": "Отчёт эмитента за полугодие 2025",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 120,42 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "half"
          ]
        },
        {
          "id": "issuer-2025-4",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2025",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 120,64 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        }
      ]
    },
    {
      "id": "issuer-2024",
      "year": "2024",
      "docs": [
        {
          "id": "issuer-2024-1",
          "title": {
            "ru": "Отчёт эмитента за 9 месяцев 2024",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 111,67 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "9m"
          ]
        },
        {
          "id": "issuer-2024-2",
          "title": {
            "ru": "Отчёт эмитента за полугодие 2024",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 111,60 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "half"
          ]
        },
        {
          "id": "issuer-2024-3",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2024",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 291,62 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        },
        {
          "id": "issuer-2024-4",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2024 (вторая запись)",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 120,64 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        }
      ]
    },
    {
      "id": "issuer-2023",
      "year": "2023",
      "docs": [
        {
          "id": "issuer-2023-1",
          "title": {
            "ru": "Отчёт эмитента за 9 месяцев 2023",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "9m"
          ]
        },
        {
          "id": "issuer-2023-2",
          "title": {
            "ru": "Отчёт эмитента за полугодие 2023",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "half"
          ]
        },
        {
          "id": "issuer-2023-3",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2023",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        },
        {
          "id": "issuer-2023-4",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2023 (вторая запись)",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        }
      ]
    },
    {
      "id": "issuer-2022",
      "year": "2022",
      "docs": [
        {
          "id": "issuer-2022-1",
          "title": {
            "ru": "Годовой отчёт эмитента за 2022",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 262,17 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "issuer-2022-2",
          "title": {
            "ru": "Отчёт эмитента за 9 месяцев 2022",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "9m"
          ]
        },
        {
          "id": "issuer-2022-3",
          "title": {
            "ru": "Отчёт эмитента за полугодие 2022",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "half"
          ]
        },
        {
          "id": "issuer-2022-4",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2022",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        }
      ]
    },
    {
      "id": "issuer-2021",
      "year": "2021",
      "docs": [
        {
          "id": "issuer-2021-1",
          "title": {
            "ru": "Годовой отчёт эмитента за 2021",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 212,79 KB",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "annual"
          ]
        },
        {
          "id": "issuer-2021-2",
          "title": {
            "ru": "Отчёт эмитента за 9 месяцев 2021",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "9m"
          ]
        },
        {
          "id": "issuer-2021-3",
          "title": {
            "ru": "Отчёт эмитента за полугодие 2021",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "half"
          ]
        },
        {
          "id": "issuer-2021-4",
          "title": {
            "ru": "Отчёт эмитента за I квартал 2021",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF",
            "uz": "",
            "en": ""
          },
          "href": "",
          "tags": [
            "q1"
          ]
        }
      ]
    }
  ],
  "capitalStats": [
    {
      "id": "cap-stat-1",
      "value": {
        "ru": "1 000,25 млрд",
        "uz": "",
        "en": ""
      },
      "label": {
        "ru": "уставный капитал, сум",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "cap-stat-2",
      "value": "912+",
      "label": {
        "ru": "акционеров",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "cap-stat-3",
      "value": "38,31%",
      "label": {
        "ru": "доля юридических лиц",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "cap-stat-4",
      "value": "61,69%",
      "label": {
        "ru": "доля физических лиц",
        "uz": "",
        "en": ""
      }
    }
  ],
  "capitalSplit": [
    {
      "id": "cap-split-1",
      "label": {
        "ru": "Юридические лица",
        "uz": "",
        "en": ""
      },
      "pct": 38.31,
      "text": "38,31%",
      "color": "#2D6EE3"
    },
    {
      "id": "cap-split-2",
      "label": {
        "ru": "Физические лица",
        "uz": "",
        "en": ""
      },
      "pct": 61.69,
      "text": "61,69%",
      "color": "#C9A25B"
    }
  ],
  "over20": [
    {
      "id": "over20-1",
      "name": {
        "ru": "Парпиев Д. Б.",
        "uz": "",
        "en": ""
      },
      "share": "24,635%",
      "count": "246 408 591"
    },
    {
      "id": "over20-2",
      "name": {
        "ru": "Шарипов Т. М.",
        "uz": "",
        "en": ""
      },
      "share": "21,915%",
      "count": "219 201 787"
    }
  ],
  "over5": [
    {
      "id": "over5-1",
      "name": {
        "ru": "Парпиев Д. Б.",
        "uz": "",
        "en": ""
      },
      "share": "24,635%"
    },
    {
      "id": "over5-2",
      "name": {
        "ru": "Шарипов Т. М.",
        "uz": "",
        "en": ""
      },
      "share": "21,915%"
    },
    {
      "id": "over5-3",
      "name": {
        "ru": "PRESYSTEMUNIVERSAL",
        "uz": "",
        "en": ""
      },
      "share": "17,995%"
    },
    {
      "id": "over5-4",
      "name": {
        "ru": "DIMINURGROUP",
        "uz": "",
        "en": ""
      },
      "share": "12,115%"
    },
    {
      "id": "over5-5",
      "name": {
        "ru": "MADI GmbH",
        "uz": "",
        "en": ""
      },
      "share": "5,00%"
    }
  ],
  "shareIssues": [
    {
      "id": "issue-1",
      "title": {
        "ru": "26-я эмиссия (2021)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 11,34 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-2",
      "title": {
        "ru": "Решение о выпуске акций от 28.04.2022",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 5,07 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-3",
      "title": {
        "ru": "24-я эмиссия (2018)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 2,56 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-4",
      "title": {
        "ru": "Решение о выпуске от 13.09.2019",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 1,41 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-5",
      "title": {
        "ru": "23-я эмиссия (2018)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 4,18 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-6",
      "title": {
        "ru": "Решение о выпуске от 13.09.2018",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 1,45 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-7",
      "title": {
        "ru": "22-я эмиссия (2017)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 5,89 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-8",
      "title": {
        "ru": "Решение о выпуске от 07.10.2015",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 2,57 MB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-9",
      "title": {
        "ru": "20-я эмиссия (2014)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 190,13 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-10",
      "title": {
        "ru": "20-я эмиссия (2014), вторая запись",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 190,47 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "issue-11",
      "title": {
        "ru": "18-я эмиссия (2012)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 190,38 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    }
  ],
  "dividendRows": [
    {
      "id": "div-row-1",
      "label": {
        "ru": "Доход по обыкновенным акциям, % к номиналу",
        "uz": "",
        "en": ""
      },
      "values": [
        {
          "id": "div-row-1-v-1",
          "text": "120,5%"
        },
        {
          "id": "div-row-1-v-2",
          "text": "160,5%"
        },
        {
          "id": "div-row-1-v-3",
          "text": "13,3%"
        }
      ]
    },
    {
      "id": "div-row-2",
      "label": {
        "ru": "Начисленные и выплаченные дивиденды по обыкновенным акциям, млн сум",
        "uz": "",
        "en": ""
      },
      "values": [
        {
          "id": "div-row-2-v-1",
          "text": "458 673,54"
        },
        {
          "id": "div-row-2-v-2",
          "text": "899 164,33"
        },
        {
          "id": "div-row-2-v-3",
          "text": "133 012,88"
        }
      ]
    },
    {
      "id": "div-row-3",
      "label": {
        "ru": "Доход по привилегированным акциям, % к номиналу",
        "uz": "",
        "en": ""
      },
      "values": [
        {
          "id": "div-row-3-v-1",
          "text": "15%"
        },
        {
          "id": "div-row-3-v-2",
          "text": "15%"
        },
        {
          "id": "div-row-3-v-3",
          "text": "15%"
        }
      ]
    },
    {
      "id": "div-row-4",
      "label": {
        "ru": "Дивиденды по привилегированным акциям, млн сум",
        "uz": "",
        "en": ""
      },
      "values": [
        {
          "id": "div-row-4-v-1",
          "text": "3,45"
        },
        {
          "id": "div-row-4-v-2",
          "text": "3,45"
        },
        {
          "id": "div-row-4-v-3",
          "text": "3,45"
        }
      ]
    }
  ],
  "dividendBars": [
    {
      "id": "div-bar-1",
      "year": "2022",
      "value": 458674,
      "active": false
    },
    {
      "id": "div-bar-2",
      "year": "2023",
      "value": 899164,
      "active": true
    },
    {
      "id": "div-bar-3",
      "year": "2024",
      "value": 133013,
      "active": false
    }
  ],
  "profitDocs": [
    {
      "id": "profit-1",
      "title": {
        "ru": "Дивидендная политика на 2024 год (UZ)",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 506,96 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "profit-2",
      "title": {
        "ru": "Распределение прибыли за 2019 год",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 150,41 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "profit-3",
      "title": {
        "ru": "Распределение прибыли за 2018 год",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 201,71 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "profit-4",
      "title": {
        "ru": "Распределение нераспределённой прибыли прошлых лет",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 113,74 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "profit-5",
      "title": {
        "ru": "Распределение прибыли за 2016 год",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 212,04 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "profit-6",
      "title": {
        "ru": "Распределение прибыли за 2015 год",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 138,75 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    }
  ],
  "board": [
    {
      "id": "board-1",
      "name": {
        "ru": "Шарипов Тохир Мирахимович",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "Советник генерального директора ООО «АЛЮТЕКС»",
        "uz": "",
        "en": ""
      },
      "chair": true
    },
    {
      "id": "board-2",
      "name": {
        "ru": "Адилова Сурайё Муробитовна",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "Заместитель директора ООО «DIMINUR GROUP»",
        "uz": "",
        "en": ""
      },
      "chair": false
    },
    {
      "id": "board-3",
      "name": {
        "ru": "Файзуллаев Саидмухтор Амонович",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "На пенсии",
        "uz": "",
        "en": ""
      },
      "chair": false
    },
    {
      "id": "board-4",
      "name": {
        "ru": "Каримова Махира Шадибековна",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "На пенсии",
        "uz": "",
        "en": ""
      },
      "chair": false
    },
    {
      "id": "board-5",
      "name": {
        "ru": "Бузурханова Зухра Курбановна",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "На пенсии",
        "uz": "",
        "en": ""
      },
      "chair": false
    },
    {
      "id": "board-6",
      "name": {
        "ru": "Салимов Умиджан Закирджанович",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "Генеральный директор ООО «ALUTEX»",
        "uz": "",
        "en": ""
      },
      "chair": false
    },
    {
      "id": "board-7",
      "name": {
        "ru": "Худояров Бахтиёр Ишмуминович",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "На пенсии",
        "uz": "",
        "en": ""
      },
      "chair": false
    },
    {
      "id": "board-8",
      "name": {
        "ru": "Давыдкин Михаил Викторович",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "Юрист ООО «PROCAB»",
        "uz": "",
        "en": ""
      },
      "chair": false
    },
    {
      "id": "board-9",
      "name": {
        "ru": "Атаниязов Жасурбек Хамидович",
        "uz": "",
        "en": ""
      },
      "role": {
        "ru": "Заведующий кафедрой ТГЭУ",
        "uz": "",
        "en": ""
      },
      "chair": false
    }
  ],
  "affiliates": [
    {
      "id": "affiliate-1",
      "name": {
        "ru": "ООО «Trast Leasing»",
        "uz": "",
        "en": ""
      },
      "pct": 100,
      "text": "100%"
    },
    {
      "id": "affiliate-2",
      "name": {
        "ru": "ООО «Trast Muamalat»",
        "uz": "",
        "en": ""
      },
      "pct": 100,
      "text": "100%"
    },
    {
      "id": "affiliate-3",
      "name": {
        "ru": "Kuygan-yor agrotexservis",
        "uz": "",
        "en": ""
      },
      "pct": 33.15,
      "text": "33,15%"
    },
    {
      "id": "affiliate-4",
      "name": {
        "ru": "Oltinsoy Agrotexservis",
        "uz": "",
        "en": ""
      },
      "pct": 24.4,
      "text": "24,4%"
    }
  ],
  "affiliateKinds": [
    {
      "id": "affiliate-kind-1",
      "title": {
        "ru": "Члены органов управления",
        "uz": "",
        "en": ""
      },
      "text": {
        "ru": "Наблюдательный совет и Правление банка",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "affiliate-kind-2",
      "title": {
        "ru": "Крупный акционер",
        "uz": "",
        "en": ""
      },
      "text": {
        "ru": "Лица с существенной долей в капитале",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "affiliate-kind-3",
      "title": {
        "ru": "Дочерние и связанные организации",
        "uz": "",
        "en": ""
      },
      "text": {
        "ru": "Общества, в которых банку принадлежит доля",
        "uz": "",
        "en": ""
      }
    }
  ],
  "corporateDocs": [
    {
      "id": "corp-doc-1",
      "title": {
        "ru": "Положение об общем собрании акционеров",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 267,22 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-2",
      "title": {
        "ru": "Положение о Наблюдательном совете",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 346,52 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-3",
      "title": {
        "ru": "Положение о Правлении",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 468,26 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-4",
      "title": {
        "ru": "Порядок взаимодействия внутреннего контроля с советом и акционерами",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "UZ · PDF, 191,35 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-5",
      "title": {
        "ru": "Положение о внутреннем контроле",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "UZ · PDF, 222,80 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-6",
      "title": {
        "ru": "Положение о конфликте интересов",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "UZ · PDF, 243,83 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-7",
      "title": {
        "ru": "Положение об информационной политике",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "UZ · PDF, 230,99 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-8",
      "title": {
        "ru": "Положение об аудиторском комитете",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "UZ · PDF, 473,05 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-9",
      "title": {
        "ru": "Положение о комитете по управлению ликвидностью",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 447,42 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-10",
      "title": {
        "ru": "Дивидендная политика на 2024 год",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "UZ · PDF, 506,96 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "corp-doc-11",
      "title": {
        "ru": "Делегирование полномочий по благотворительной помощи",
        "uz": "",
        "en": ""
      },
      "meta": {
        "ru": "PDF, 119,38 KB",
        "uz": "",
        "en": ""
      },
      "href": ""
    }
  ],
  "comply": [
    {
      "id": "comply-2025",
      "year": "2025",
      "docs": [
        {
          "id": "comply-2025-1",
          "title": {
            "ru": "Результат Comply or Explain",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 104,81 KB",
            "uz": "",
            "en": ""
          },
          "href": ""
        },
        {
          "id": "comply-2025-2",
          "title": {
            "ru": "Заключение по оценке",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 1,83 MB",
            "uz": "",
            "en": ""
          },
          "href": ""
        }
      ]
    },
    {
      "id": "comply-2024",
      "year": "2024",
      "docs": [
        {
          "id": "comply-2024-1",
          "title": {
            "ru": "Результат Comply or Explain",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 123,68 KB",
            "uz": "",
            "en": ""
          },
          "href": ""
        },
        {
          "id": "comply-2024-2",
          "title": {
            "ru": "Заключение по оценке",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 297,90 KB",
            "uz": "",
            "en": ""
          },
          "href": ""
        }
      ]
    },
    {
      "id": "comply-2023",
      "year": "2023",
      "docs": [
        {
          "id": "comply-2023-1",
          "title": {
            "ru": "Результат Comply or Explain",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 122,87 KB",
            "uz": "",
            "en": ""
          },
          "href": ""
        },
        {
          "id": "comply-2023-2",
          "title": {
            "ru": "Заключение по оценке",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 1,70 MB",
            "uz": "",
            "en": ""
          },
          "href": ""
        }
      ]
    },
    {
      "id": "comply-2022",
      "year": "2022",
      "docs": [
        {
          "id": "comply-2022-1",
          "title": {
            "ru": "Результат Comply or Explain",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 119,02 KB",
            "uz": "",
            "en": ""
          },
          "href": ""
        },
        {
          "id": "comply-2022-2",
          "title": {
            "ru": "Заключение по оценке",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 1,81 MB",
            "uz": "",
            "en": ""
          },
          "href": ""
        }
      ]
    },
    {
      "id": "comply-2021",
      "year": "2021",
      "docs": [
        {
          "id": "comply-2021-1",
          "title": {
            "ru": "Результат Comply or Explain",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 99,69 KB",
            "uz": "",
            "en": ""
          },
          "href": ""
        },
        {
          "id": "comply-2021-2",
          "title": {
            "ru": "Заключение по оценке",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 1,22 MB",
            "uz": "",
            "en": ""
          },
          "href": ""
        }
      ]
    },
    {
      "id": "comply-2020",
      "year": "2020",
      "docs": [
        {
          "id": "comply-2020-1",
          "title": {
            "ru": "Результат Comply or Explain",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 207,19 KB",
            "uz": "",
            "en": ""
          },
          "href": ""
        },
        {
          "id": "comply-2020-2",
          "title": {
            "ru": "Заключение по оценке",
            "uz": "",
            "en": ""
          },
          "meta": {
            "ru": "PDF, 1,45 MB",
            "uz": "",
            "en": ""
          },
          "href": ""
        }
      ]
    }
  ],
  "meetings": [
    {
      "id": "meeting-1",
      "day": "01.05",
      "year": "2026",
      "kind": "Годовое",
      "title": {
        "ru": "О годовом общем собрании акционеров",
        "uz": "",
        "en": ""
      },
      "published": "01.05.2026",
      "href": ""
    },
    {
      "id": "meeting-2",
      "day": "29.04",
      "year": "2025",
      "kind": "Годовое",
      "title": {
        "ru": "О годовом общем собрании акционеров",
        "uz": "",
        "en": ""
      },
      "published": "29.04.2025",
      "href": ""
    },
    {
      "id": "meeting-3",
      "day": "30.01",
      "year": "2025",
      "kind": "Внеочередное",
      "title": {
        "ru": "О внеочередном общем собрании акционеров",
        "uz": "",
        "en": ""
      },
      "published": "30.01.2025",
      "href": ""
    },
    {
      "id": "meeting-4",
      "day": "23.05",
      "year": "2024",
      "kind": "Годовое",
      "title": {
        "ru": "Очередное годовое общее собрание акционеров",
        "uz": "",
        "en": ""
      },
      "published": "23.05.2024",
      "href": ""
    },
    {
      "id": "meeting-5",
      "day": "15.02",
      "year": "2024",
      "kind": "Внеочередное",
      "title": {
        "ru": "Внеочередное общее собрание акционеров",
        "uz": "",
        "en": ""
      },
      "published": "15.02.2024",
      "href": ""
    },
    {
      "id": "meeting-6",
      "day": "27.04",
      "year": "2023",
      "kind": "Годовое",
      "title": {
        "ru": "Объявление о проведении общего собрания",
        "uz": "",
        "en": ""
      },
      "published": "27.04.2023",
      "href": ""
    }
  ],
  "facts": [
    {
      "id": "fact-1",
      "code": "01",
      "title": {
        "ru": "Изменение наименования",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-2",
      "code": "06",
      "title": {
        "ru": "Решения высшего органа управления",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-3",
      "code": "08",
      "title": {
        "ru": "Изменения в составе наблюдательного совета, ревизионной комиссии или исполнительного органа",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-4",
      "code": "09",
      "title": {
        "ru": "Филиалы",
        "uz": "Filiallar",
        "en": "Branches"
      },
      "href": ""
    },
    {
      "id": "fact-5",
      "code": "12",
      "title": {
        "ru": "Зависимые общества",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-6",
      "code": "20",
      "title": {
        "ru": "Структура крупной сделки и другие информационные записи",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-7",
      "code": "21",
      "title": {
        "ru": "Сделки с аффилированными лицами",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-8",
      "code": "25",
      "title": {
        "ru": "Выпуск ценных бумаг",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-9",
      "code": "31",
      "title": {
        "ru": "Сроки выкупа / погашения",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-10",
      "code": "32",
      "title": {
        "ru": "Начисление дохода по ценным бумагам",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-11",
      "code": "34",
      "title": {
        "ru": "Изменения во владении акциями членов наблюдательного совета",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-12",
      "code": "35",
      "title": {
        "ru": "Изменения во владении акциями членов исполнительного органа",
        "uz": "",
        "en": ""
      },
      "href": ""
    },
    {
      "id": "fact-13",
      "code": "36",
      "title": {
        "ru": "Изменения в перечне аффилированных лиц",
        "uz": "",
        "en": ""
      },
      "href": ""
    }
  ],
  "faq": [
    {
      "id": "inv-faq-1",
      "text": {
        "ru": "Как получить дивиденды по акциям банка?",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "inv-faq-2",
      "text": {
        "ru": "Как принять участие в общем собрании акционеров?",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "inv-faq-3",
      "text": {
        "ru": "Где найти финансовую отчётность за нужный год?",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "inv-faq-4",
      "text": {
        "ru": "Как изменить реквизиты для выплаты дивидендов?",
        "uz": "",
        "en": ""
      }
    },
    {
      "id": "inv-faq-5",
      "text": {
        "ru": "Как связаться с управлением ценных бумаг?",
        "uz": "",
        "en": ""
      }
    }
  ]
};

export const DEFAULT_BLANKS: Record<string, unknown>[] = [
  {
    "id": "blanks-1",
    "title": {
      "ru": "Кредитование и лизинг (Бизнес)",
      "uz": "Kreditlash va lizing (Biznes)",
      "en": "Business Loans & Leasing"
    },
    "items": [
      {
        "id": "blanks-1-1",
        "title": {
          "ru": "Заявка на получение кредита (PDF · 95.5 KB)",
          "uz": "Kredit olish uchun ariza (PDF · 95.5 KB)",
          "en": "Loan Application Form (PDF · 95.5 KB)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/926/Zayavka-na-poluchenie-kredita.pdf"
      },
      {
        "id": "blanks-1-2",
        "title": {
          "ru": "Заявка на получение лизинга (PDF · 119 KB)",
          "uz": "Lizing olish uchun ariza (PDF · 119 KB)",
          "en": "Leasing Application Form (PDF · 119 KB)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/7cc/Zayavka-na-poluchenie-lizinga.pdf"
      },
      {
        "id": "blanks-1-3",
        "title": {
          "ru": "Типовой кредитный договор без открытия кредитной линии (PDF · 305.5 KB)",
          "uz": "Kredit liniyasi ochilmagan namunaviy kredit shartnomasi (PDF · 305.5 KB)",
          "en": "Standard Loan Agreement w/o Credit Line (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/d8b/Kredit-liniyasi-ochilmagan-_olda-kreditlash-t_risida.pdf"
      },
      {
        "id": "blanks-1-4",
        "title": {
          "ru": "Типовой кредитный договор с открытием кредитной линии (PDF · 305.8 KB)",
          "uz": "Kredit liniyasi ochilgan namunaviy kredit shartnomasi (PDF · 305.8 KB)",
          "en": "Standard Loan Agreement w/ Credit Line (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/a49/Kredit-liniyasi-ochilgan-_olda-kreditlash-t_risida.pdf"
      },
      {
        "id": "blanks-1-5",
        "title": {
          "ru": "Типовой договор лизинга (PDF · 227.3 KB)",
          "uz": "Namunaviy lizing shartnomasi (PDF · 227.3 KB)",
          "en": "Standard Leasing Agreement (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/058/Lizing-shartnomasi.pdf"
      }
    ]
  },
  {
    "id": "blanks-2",
    "title": {
      "ru": "Зарплатный проект, терминалы и корпоративные карты",
      "uz": "Ish haqi loyihasi, terminallar va korporativ kartalar",
      "en": "Payroll, Terminals & Corporate Cards"
    },
    "items": [
      {
        "id": "blanks-2-1",
        "title": {
          "ru": "Договор по переводу зарплаты на пластиковые карты (PDF · 214.9 KB)",
          "uz": "Ish haqini plastik kartalarga o‘tkazish shartnomasi (PDF · 214.9 KB)",
          "en": "Payroll Transfer Agreement (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/f65/Ish-_a_i-va-unga-tenglashtirilgan-t_lovlarni-plastik-kartaga-utkazish-khakida-shartnoma.pdf"
      },
      {
        "id": "blanks-2-2",
        "title": {
          "ru": "Платёжная ведомость по зарплатному проекту (PDF · 246.7 KB)",
          "uz": "Ish haqi loyihasi bo‘yicha to‘lov vedomosti (PDF · 246.7 KB)",
          "en": "Payroll Payment Statement Form (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/15c/Ish-_a_i-loyi_asi-b_yicha-t_lovni-zhismoniy-shakhslarning-plastik-karta-buyicha-makhsus-khisobvaragiga-utkazishga-oid-tulov-vedomost-shakli.pdf"
      },
      {
        "id": "blanks-2-3",
        "title": {
          "ru": "Договор на обслуживание собственного терминала клиента, UZCARD (PDF · 283.6 KB)",
          "uz": "Mijozning o‘z to‘lov terminaliga xizmat ko‘rsatish shartnomasi, UZCARD (PDF)",
          "en": "Client-Owned Terminal Service Agreement, UZCARD (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/7d4/Mizhozning-_z-mulki-b_lgan-t_lov-terminaliga-khizmat-kursatish-tugrisida-shartnoma-_UZCARD_-_terminal-mizhozning-uziniki-bulganda_.pdf"
      },
      {
        "id": "blanks-2-4",
        "title": {
          "ru": "Договор на аренду и обслуживание терминала, UZCARD (PDF · 290.8 KB)",
          "uz": "To‘lov terminali ijarasi va xizmat ko‘rsatish shartnomasi, UZCARD (PDF)",
          "en": "Terminal Rental & Service Agreement, UZCARD (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/289/T_lov-terminali-izharasi-va-unga-khizmat-k_rsatish-t_risida-shartnoma-_UZCARD_-_terminal-bank-tomonidan-berilganda_.pdf"
      },
      {
        "id": "blanks-2-5",
        "title": {
          "ru": "Договор на ввод в эксплуатацию и обслуживание терминала, HUMO (PDF · 291.8 KB)",
          "uz": "To‘lov terminalini foydalanishga topshirish va xizmat ko‘rsatish shartnomasi, HUMO (PDF)",
          "en": "Terminal Commissioning & Service Agreement, HUMO (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/94a/T_lov-terminalini-foydalanishga-topshirish-va-unga-khizmat-kursatish-tugrisida-shartnoma-_HUMO_.pdf"
      },
      {
        "id": "blanks-2-6",
        "title": {
          "ru": "Договор на обслуживание корпоративных карт для юридических лиц (PDF · 232.8 KB)",
          "uz": "Yuridik shaxs korporativ kartasiga xizmat ko‘rsatish shartnomasi (PDF)",
          "en": "Corporate Card Agreement for Legal Entities (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/894/YUridik-shakhs-korporativ-plastik-kartasiga-khizmat-k_rsatish-_a_ida-shartnoma.pdf"
      },
      {
        "id": "blanks-2-7",
        "title": {
          "ru": "Договор на обслуживание корпоративных карт для ИП (PDF · 232.2 KB)",
          "uz": "YaTT korporativ kartasiga xizmat ko‘rsatish shartnomasi (PDF)",
          "en": "Corporate Card Agreement for Sole Proprietors (PDF)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/090/YAkka-tartibdagi-tadbirkor-korporativ-plastik-kartasiga-khizmat-kursatish-khakida-shartnoma.pdf"
      }
    ]
  },
  {
    "id": "blanks-3",
    "title": {
      "ru": "Валютные операции",
      "uz": "Valyuta operatsiyalari",
      "en": "FX Operations"
    },
    "items": [
      {
        "id": "blanks-3-1",
        "title": {
          "ru": "Публичная оферта по покупке и продаже иностранной валюты (PDF · 22 MB)",
          "uz": "Xorijiy valyutani sotib olish va sotish bo‘yicha ommaviy oferta (PDF · 22 MB)",
          "en": "Public Offer for FX Buy/Sell Services (PDF · 22 MB)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/72b/Publichnaya_oferta_na_okazanie_uslug_po_pokupke_i_prodazhe_inostrannoy.pdf"
      },
      {
        "id": "blanks-3-2",
        "title": {
          "ru": "Заявление на покупку иностранной валюты (PDF · 2.7 MB)",
          "uz": "Xorijiy valyutani sotib olish uchun ariza (PDF · 2.7 MB)",
          "en": "FX Purchase Application (PDF · 2.7 MB)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/328/Zayavlenie_na_pokupku_inostrannoy_valyuty.pdf"
      },
      {
        "id": "blanks-3-3",
        "title": {
          "ru": "Заявление на продажу иностранной валюты (PDF · 2.3 MB)",
          "uz": "Xorijiy valyutani sotish uchun ariza (PDF · 2.3 MB)",
          "en": "FX Sale Application (PDF · 2.3 MB)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/d83/Zayavlenie_na_prodazhu_inostrannoy_valyuty.pdf"
      }
    ]
  },
  {
    "id": "blanks-4",
    "title": {
      "ru": "Договоры по кредитам физических лиц",
      "uz": "Jismoniy shaxslar kreditlari bo‘yicha shartnomalar",
      "en": "Retail Loan Agreements"
    },
    "items": [
      {
        "id": "blanks-4-1",
        "title": {
          "ru": "Образец договора для микрозайма (PDF · 190.6 KB, на государственном языке)",
          "uz": "Mikroqarz shartnomasi namunasi (PDF · 190.6 KB)",
          "en": "Microloan Agreement Sample (PDF · 190.6 KB, Uzbek)"
        },
        "href": "https://trustbank.uz/download.php?f=Mikroqarz.pdf&i=43931"
      },
      {
        "id": "blanks-4-2",
        "title": {
          "ru": "Образец договора потребительского кредита «Универсал» (PDF · 385.1 KB, на государственном языке)",
          "uz": "«Universal» iste’mol krediti shartnomasi namunasi (PDF · 385.1 KB)",
          "en": "«Universal» Consumer Loan Agreement Sample (PDF, Uzbek)"
        },
        "href": "https://trustbank.uz/download.php?f=Universal.pdf&i=43932"
      },
      {
        "id": "blanks-4-3",
        "title": {
          "ru": "Образец договора по автокредиту (PDF · 245.5 KB, на государственном языке)",
          "uz": "Avtokredit shartnomasi namunasi (PDF · 245.5 KB)",
          "en": "Car Loan Agreement Sample (PDF · 245.5 KB, Uzbek)"
        },
        "href": "https://trustbank.uz/download.php?f=Avtokredit.pdf&i=43933"
      },
      {
        "id": "blanks-4-4",
        "title": {
          "ru": "Заявление на открытие банковской карты (онлайн-заявка)",
          "uz": "Bank kartasini ochish uchun ariza (onlayn)",
          "en": "Bank Card Application (online)"
        },
        "href": "/zayavki?tab=card"
      },
      {
        "id": "blanks-4-5",
        "title": {
          "ru": "Анкета-резюме кандидата (DOCX · 25.6 KB)",
          "uz": "Bank so‘rovnomasi / rezyume (DOCX · 25.6 KB)",
          "en": "Candidate Application Form (DOCX · 25.6 KB)"
        },
        "href": "https://trustbank.uz/upload/medialibrary/536/Rezyume.docx"
      }
    ]
  }
];

export const DEFAULT_APPEALS: Record<string, unknown> = {
  "reception": [
    {
      "id": "reception-1",
      "name": {
        "ru": "Нормухамедов Сардор Рифатович",
        "uz": "Normuxamedov Sardor Rifatovich",
        "en": "Sardor Normukhamedov"
      },
      "role": {
        "ru": "Председатель Правления",
        "uz": "Boshqaruv Raisi",
        "en": "Chairman of the Management Board"
      },
      "days": {
        "ru": "Ежедневно (Пн–Пт)",
        "uz": "Har kuni (Du–Ju)",
        "en": "Daily (Mon–Fri)"
      },
      "hours": "09:00 – 11:00"
    },
    {
      "id": "reception-2",
      "name": {
        "ru": "Габбазов Камил Габбазович",
        "uz": "Gabbazov Kamil Gabbazovich",
        "en": "Kamil Gabbazov"
      },
      "role": {
        "ru": "Заместитель Председателя Правления",
        "uz": "Boshqaruv Raisining o‘rinbosari",
        "en": "Deputy Chairman of the Management Board"
      },
      "days": {
        "ru": "Ежедневно (Пн–Пт)",
        "uz": "Har kuni (Du–Ju)",
        "en": "Daily (Mon–Fri)"
      },
      "hours": "09:00 – 11:00"
    },
    {
      "id": "reception-3",
      "name": {
        "ru": "Курганов Зиёвуддин Мухиддинович",
        "uz": "Qo‘rg‘onov Ziyovuddin Muhiddinovich",
        "en": "Ziyovuddin Kurganov"
      },
      "role": {
        "ru": "Заместитель Председателя Правления",
        "uz": "Boshqaruv Raisining o‘rinbosari",
        "en": "Deputy Chairman of the Management Board"
      },
      "days": {
        "ru": "Ежедневно (Пн–Пт)",
        "uz": "Har kuni (Du–Ju)",
        "en": "Daily (Mon–Fri)"
      },
      "hours": "09:00 – 11:00"
    },
    {
      "id": "reception-4",
      "name": {
        "ru": "Акрамов Бахром Зиёвутдинович",
        "uz": "Akramov Bahrom Ziyovutdinovich",
        "en": "Bakhrom Akramov"
      },
      "role": {
        "ru": "Начальник Операционного управления (ОПЕРУ)",
        "uz": "Operatsion boshqarma boshlig‘i",
        "en": "Head of the Operations Department"
      },
      "days": {
        "ru": "Ежедневно (Пн–Пт)",
        "uz": "Har kuni (Du–Ju)",
        "en": "Daily (Mon–Fri)"
      },
      "hours": "09:00 – 11:00"
    }
  ],
  "stats": [
    {
      "id": "appeal-stat-1",
      "label": {
        "ru": "Обращения по телефону доверия",
        "uz": "Ishonch telefoni orqali murojaatlar",
        "en": "Helpline appeals"
      },
      "total": "42",
      "resolved": {
        "ru": "16 оказана помощь / 26 разъяснено",
        "uz": "16 tasiga yordam berildi / 26 tasiga tushuntirildi",
        "en": "16 resolved / 26 explained"
      }
    },
    {
      "id": "appeal-stat-2",
      "label": {
        "ru": "Письменные обращения",
        "uz": "Yozma murojaatlar",
        "en": "Written appeals"
      },
      "total": "155",
      "resolved": {
        "ru": "128 от физлиц / 24 от юрлиц",
        "uz": "jismoniy shaxslardan 128 / yuridik shaxslardan 24",
        "en": "128 from individuals / 24 from companies"
      }
    },
    {
      "id": "appeal-stat-3",
      "label": {
        "ru": "Телефон доверия ЦБ РУз",
        "uz": "MB ishonch telefoni",
        "en": "CBU helpline"
      },
      "total": "(+998 71) 200-00-44",
      "resolved": {
        "ru": "Закон «О банках и банковской деятельности», ст. 65",
        "uz": "«Banklar va bank faoliyati to‘g‘risida»gi Qonun, 65-modda",
        "en": "Law «On Banks and Banking», art. 65"
      }
    }
  ]
};
