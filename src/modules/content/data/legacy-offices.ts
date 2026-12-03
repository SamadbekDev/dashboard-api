/**
 * Offices of the old site (former homepage/data/legacy/offices*.json). Imported
 * once into `officesPage.locations` by the "offices-directory-v1" migration.
 * They have no coordinates, so they are listed in the directory but not pinned.
 */
const WEEKDAYS = {
  ru: 'пн–пт: 09:00–17:00; сб, вс: выходной',
  uz: 'du–ju: 09:00–17:00; shanba, yakshanba: dam olish',
  en: 'Mon–Fri: 09:00–17:00; Sat, Sun: closed',
};

export const LEGACY_OFFICES = [
  {
    "id": "legacy-operatsionnoe-upravlenie",
    "type": "office",
    "name": {
      "ru": "Операционное Управление",
      "uz": "Amaliyot boshqarmasi",
      "en": "Operational Banking services office"
    },
    "address": {
      "ru": "100011, г.Ташкент, Шайхантохурский район, ул.Навои, д.7",
      "uz": "100011, Toshkent shahri Shayxontohur tumani \"Navoiy\" ko‘chasi 7-uy",
      "en": "7, Navoi Street, Shaykhontokhur District, Tashkent City, 100011, Uzbekistan"
    },
    "city": {
      "ru": "Ташкент",
      "uz": "Toshkent",
      "en": "Tashkent"
    },
    "hours": WEEKDAYS,
    "phone": "(+99871) 207-62-52",
    "helpline": "(+998 71) 244-76-22",
    "inn": "201055090"
  },
  {
    "id": "legacy-filial-tashkent",
    "type": "office",
    "name": {
      "ru": "Офис банковских услуг «Ташкент»",
      "uz": "\"Toshkent\" bank xizmatlari ofisi",
      "en": "\"Tashkent\" banking services office"
    },
    "address": {
      "ru": "100043, г.Ташкент, Чиланзарский район, проспект Бунёдкор, кв. «Е» д.11а",
      "uz": "100043, Toshkent shahri Chilonzor tumani \"Bunyodkor\" ko‘chasi, “E”mavze 11-A uy.",
      "en": "11A, Bunyodkor Street, Block E, Chilanzar District, Tashkent City, 100043, Uzbekistan"
    },
    "city": {
      "ru": "Ташкент",
      "uz": "Toshkent",
      "en": "Tashkent"
    },
    "hours": WEEKDAYS,
    "phone": "(+99855) 510-01-88",
    "helpline": "(+998 71) 230-40-88",
    "inn": "202302376"
  },
  {
    "id": "legacy-yakkasarayckiy-filial",
    "type": "office",
    "name": {
      "ru": "Офис банковских услуг Яккасарай",
      "uz": "\"Yakkasaroy\" bank xizmatlari ofisi",
      "en": "Yakkasaray banking services office"
    },
    "address": {
      "ru": "100100, г.Ташкент, Яккасарайский район, ул.Урикзор, 3 проезд, д. 1Б",
      "uz": "100100, Toshkent shahri Yakkasaroy tumani \"O‘rikzor\" 3-tor ko‘chasi, 1-B uy",
      "en": "1B, Urikzar Street, 3-passage, Tashkent City, 100100, Uzbekistan"
    },
    "city": {
      "ru": "Ташкент",
      "uz": "Toshkent",
      "en": "Tashkent"
    },
    "hours": WEEKDAYS,
    "phone": "(+99871) 203-23-10",
    "helpline": "(+998 71) 281-53-10",
    "inn": "207159130"
  },
  {
    "id": "legacy-filial-darkhan",
    "type": "office",
    "name": {
      "ru": "Офис банковских услуг «Дархан»",
      "uz": "\"Darxon\" bank xizmatlari ofisi",
      "en": "\"Darkhan\" banking services office"
    },
    "address": {
      "ru": "100000, г.Ташкент, Мирзо Улугбекский район, площадь Хамида Алимджана, д. 5 Б (западная сторона)",
      "uz": "100000, Toshkent shahri Mirzo Ulug‘bek tumani Hamid Olimjon maydonining G‘arb tomoni 5 \"B\"-uy.",
      "en": "5B, West Side, Khamid Alimjan Square, Mirzo Ulugbek District, Tashkent City, 100000, Uzbekistan"
    },
    "city": {
      "ru": "Ташкент",
      "uz": "Toshkent",
      "en": "Tashkent"
    },
    "hours": WEEKDAYS,
    "phone": "(+99871) 237-13-84",
    "helpline": "(+998 71) 237-28-49",
    "inn": "203088136"
  },
  {
    "id": "legacy-namanganskiy-filial",
    "type": "office",
    "name": {
      "ru": "Наманганский офис банковских услуг",
      "uz": "\"Namangan\" bank xizmatlari ofisi",
      "en": "Namangan banking services office"
    },
    "address": {
      "ru": "160130, Наманганская область, г. Наманган, ул.Нодира, д.8",
      "uz": "160104, Namangan shahri \"Baynalminal\" MFY \"Nodira\" ko‘chasi, 8-uy.",
      "en": "8, Nodira Street, Namangan City, Namangan Region, 160130, Uzbekistan"
    },
    "city": {
      "ru": "Наманган",
      "uz": "Namangan",
      "en": "Namangan"
    },
    "hours": WEEKDAYS,
    "phone": "(+99869) 210-20-20",
    "helpline": "(0369) 227-10-27",
    "inn": "207038123"
  },
  {
    "id": "legacy-termezskiy-filial",
    "type": "office",
    "name": {
      "ru": "Термезский офис банковских услуг",
      "uz": "\"Termiz\" bank xizmatlari ofisi",
      "en": "Termez banking services office"
    },
    "address": {
      "ru": "190112, Сурхандарьинская область, г.Термез ,ул. Навбахор, д.13Г",
      "uz": "190112, Surxondaryo viloyati Termiz shahri \"Navbahor\" ko‘chasi, 13-G uy",
      "en": "13G, Navbakhor Street, Termez City, Surkhandarya Region, 190112, Uzbekistan"
    },
    "city": {
      "ru": "Термез",
      "uz": "Termiz",
      "en": "Termez"
    },
    "hours": WEEKDAYS,
    "phone": "(+99876) 228-35-00",
    "helpline": "(0376) 228-35-03",
    "inn": "207041374"
  },
  {
    "id": "legacy-andizhanskiy-filial",
    "type": "office",
    "name": {
      "ru": "Андижанский офис банковских услуг",
      "uz": "",
      "en": "Andijan banking services office"
    },
    "address": {
      "ru": "170100, Андижанская область, г. Андижан, ул. Лермонтова, д.45",
      "uz": "",
      "en": "45, Lermontova Street, Andijan City, Andijan Region, 170100, Uzbekistan"
    },
    "city": {
      "ru": "Андижан",
      "uz": "Andijon",
      "en": "Andijan"
    },
    "hours": WEEKDAYS,
    "phone": "+998 74 224-00-55",
    "helpline": "+998 74 224-71-15",
    "inn": "207103984"
  },
  {
    "id": "legacy-samarkandskiy-filial",
    "type": "office",
    "name": {
      "ru": "Самаркандский офис банковских услуг",
      "uz": "\"Samarqand\" bank xizmatlari ofisi",
      "en": "Samarkand banking services office"
    },
    "address": {
      "ru": "140103, Самаркандская область, г.Самарканд, ул.Мирзо Улугбек, д.47 \"А\"",
      "uz": "140103, Samarqand viloyati Samarqand shahri \"Mirzo Ulug’bek\" ko‘chasi, 47-“A” uy.",
      "en": "47-A, Mirzo Ulugbek Street, Samarkand City, Samarkand Region, 140103, Uzbekistan"
    },
    "city": {
      "ru": "Самарканд",
      "uz": "Samarqand",
      "en": "Samarkand"
    },
    "hours": WEEKDAYS,
    "phone": "(+99855) 701-08-01",
    "helpline": "(0355) 701-69-62",
    "inn": "207154984"
  },
  {
    "id": "legacy-karshinskiy-filial",
    "type": "office",
    "name": {
      "ru": "Каршинский офис банковских услуг",
      "uz": "\"Qarshi\" bank xizmatlari ofisi",
      "en": "Karshi banking services office"
    },
    "address": {
      "ru": "180106, Кашкадарьинская область, г.Карши, ул. Ислама Каримова, д. 1а",
      "uz": "180106, Qashqadaryo viloyati Qarshi shahri \"Islom Karimov\" ko‘chasi 1-a uy.",
      "en": "1A, Islam Karimov Street, Karshi City, Kashkadarya Region, 180106, Uzbekistan"
    },
    "city": {
      "ru": "Карши",
      "uz": "Qarshi",
      "en": "Karshi"
    },
    "hours": WEEKDAYS,
    "phone": "(+99855) 401-25-25",
    "helpline": "(0355) 403-99-56",
    "inn": "207193684"
  },
  {
    "id": "legacy-ferganskiy-filial",
    "type": "office",
    "name": {
      "ru": "Ферганский офис банковских услуг",
      "uz": "\"Farg‘ona\" bank xizmatlari ofisi",
      "en": "Ferghana banking services office"
    },
    "address": {
      "ru": "150117, Ферганская область, г.Фергана, ул.Маърифат, дом 8",
      "uz": "150117, Farg‘ona viloyati",
      "en": "8, Marifat Street, Fergana City, Fergana Region, 150117, Uzbekistan"
    },
    "city": {
      "ru": "Фергана",
      "uz": "Farg‘ona",
      "en": "Fergana"
    },
    "hours": WEEKDAYS,
    "phone": "(+99873) 244-31-31",
    "helpline": "(0373) 244-40-60",
    "inn": "207212517"
  },
  {
    "id": "legacy-dzhizakskiy-filial",
    "type": "office",
    "name": {
      "ru": "Джизакский офис банковских услуг",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "130100, г.Джизак, ул.Ш.Рашидова, дом 114",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Джизак",
      "uz": "Jizzax",
      "en": "Jizzakh"
    },
    "hours": WEEKDAYS,
    "phone": "(+99872) 226-20-10",
    "helpline": "(0372) 226-03-60",
    "inn": "207277547"
  },
  {
    "id": "legacy-bukharskiy-filial",
    "type": "office",
    "name": {
      "ru": "Бухарский офис банковских услуг",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "200104, Бухарская область, город Бухара, улица Богишамол, 2/1",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Бухара",
      "uz": "Buxoro",
      "en": "Bukhara"
    },
    "hours": WEEKDAYS,
    "phone": "(+99865) 505-08-08",
    "helpline": "(0365) 505-01-61"
  },
  {
    "id": "legacy-bektemirskiy-filial",
    "type": "office",
    "name": {
      "ru": "Бектемирский офис банковских услуг",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "111500, Ташкентская область, Бектемирский район, улица Мехнатабад, 82",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Ташкентская обл.",
      "uz": "Toshkent viloyati",
      "en": "Tashkent region"
    },
    "hours": WEEKDAYS,
    "phone": "+99855-901-10-10",
    "helpline": "(0365) 505-01-61"
  },
  {
    "id": "legacy-tsentr-bankovskikh-uslug-guliston",
    "type": "office",
    "name": {
      "ru": "Центр банковских услуг \"Гулистон\"",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "Сырдарьинская область, город Гулистан, МСГ Тараккиёт, улица Ахмад Яссавий, 16",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Гулистан",
      "uz": "Guliston",
      "en": "Gulistan"
    },
    "hours": WEEKDAYS,
    "phone": "+99867-236-73-90"
  },
  {
    "id": "legacy-tsentr-bankovskikh-uslug-navoiy",
    "type": "office",
    "name": {
      "ru": "Центр банковских услуг \"Навоий\"",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "Навоийская область, город Навои, улица Фаровон, дом 122/19",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Навои",
      "uz": "Navoiy",
      "en": "Navoi"
    },
    "hours": WEEKDAYS,
    "phone": "+998 79 222-06-22"
  },
  {
    "id": "legacy-tsentr-bankovskikh-uslug-nukus",
    "type": "office",
    "name": {
      "ru": "Центр банковских услуг \"Нукус\"",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "Республика Каракалпакстан, г. Нукус, улица академика С.Камолова, дом 27/3",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Нукус",
      "uz": "Nukus",
      "en": "Nukus"
    },
    "hours": WEEKDAYS,
    "phone": "(+99855) 101-37-18"
  },
  {
    "id": "legacy-tsentr-bankovskikh-uslug-turtkul",
    "type": "office",
    "name": {
      "ru": "Центр банковских услуг \"Турткул\"",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "Республики Каракалпакистан, район Турткул, МСГ Беруний, улица Нукус",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Турткуль",
      "uz": "To‘rtko‘l",
      "en": "Turtkul"
    },
    "hours": WEEKDAYS,
    "phone": "+99855-107-18-18"
  },
  {
    "id": "legacy-tsentr-bankovskikh-uslug-khiva",
    "type": "office",
    "name": {
      "ru": "Центр банковских услуг \"Хива\"",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "Хорезмская область, город Хива, МСГ «Янги хаёт», улица Феруз 83",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Хива",
      "uz": "Xiva",
      "en": "Khiva"
    },
    "hours": WEEKDAYS,
    "phone": "+998 55-602-30-05"
  },
  {
    "id": "legacy-tsentr-bankovskikh-uslug-khorazm",
    "type": "office",
    "name": {
      "ru": "Центр банковских услуг \"Хоразм\"",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "Хорезмская область, город Ургенч, улица Ал-Хоразмий, 73",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Ургенч",
      "uz": "Urganch",
      "en": "Urgench"
    },
    "hours": WEEKDAYS,
    "phone": "62-226-04-43"
  },
  {
    "id": "legacy-tsifrovoy-filial",
    "type": "office",
    "name": {
      "ru": "Цифровой офис банковских услуг",
      "uz": "",
      "en": ""
    },
    "address": {
      "ru": "Город Ташкент, Яккасарайский район, улица Махмуда Таробия, дом 44",
      "uz": "",
      "en": ""
    },
    "city": {
      "ru": "Ташкент",
      "uz": "Toshkent",
      "en": "Tashkent"
    },
    "hours": WEEKDAYS,
    "phone": "(+99855) 506-07-55",
    "helpline": "(0355) 506-07-78"
  }
];
