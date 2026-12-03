/**
 * «Нормативные документы и открытые данные» (/dokumenty). Seeded from the
 * lists that used to be hard-coded in the landing; editors attach the files.
 */

import { DEFAULT_BLANKS } from './default-pages';

type L = { ru: string; uz: string; en: string };
const t = (ru: string, uz: string, en: string): L => ({ ru, uz, en });

export type DocumentLink = {
  id: string;
  title: L;
  /** Uploaded PDF/DOCX/XLSX or an external link; empty → shown as plain text. */
  href: string;
};

export type DocumentCategory = { id: string; title: L; items: DocumentLink[] };

export type OpenDataSet = {
  id: string;
  title: L;
  /** «XML / CSV» */
  formats: string;
  href: string;
};

export type DocumentsContent = {
  categories: DocumentCategory[];
  openData: OpenDataSet[];
  /** Application and contract forms (/blanki), grouped like the categories. */
  blanks: DocumentCategory[];
};

const doc = (id: string, title: L): DocumentLink => ({ id, title, href: '' });

export const DEFAULT_DOCUMENTS: DocumentsContent = {
  categories: [
    {
      id: 'laws',
      title: t(
        'Конституция и Законы Республики Узбекистан',
        'O‘zbekiston Respublikasi Konstitutsiyasi va qonunlari',
        'Constitution and Laws of Uzbekistan',
      ),
      items: [
        doc(
          'constitution',
          t(
            'Конституция Республики Узбекистан',
            'O‘zbekiston Respublikasi Konstitutsiyasi',
            'Constitution of the Republic of Uzbekistan',
          ),
        ),
        doc(
          'law-cb',
          t(
            'Закон «О Центральном банке Республики Узбекистан»',
            '«O‘zbekiston Respublikasining Markaziy banki to‘g‘risida»gi Qonun',
            'Law «On the Central Bank of the Republic of Uzbekistan»',
          ),
        ),
        doc(
          'law-banks',
          t(
            'Закон «О банках и банковской деятельности»',
            '«Banklar va bank faoliyati to‘g‘risida»gi Qonun',
            'Law «On Banks and Banking»',
          ),
        ),
        doc(
          'law-appeals',
          t(
            'Закон «Об обращениях физических и юридических лиц»',
            '«Jismoniy va yuridik shaxslarning murojaatlari to‘g‘risida»gi Qonun',
            'Law «On Appeals of Individuals and Legal Entities»',
          ),
        ),
      ],
    },
    {
      id: 'decrees',
      title: t(
        'Указы и Постановления Президента и Кабмина',
        'Prezident va Vazirlar Mahkamasining farmon va qarorlari',
        'Presidential and Cabinet decrees and resolutions',
      ),
      items: [
        doc(
          'pp-3620',
          t(
            'ПП-3620 «О дополнительных мерах по повышению доступности банковских услуг»',
            'PQ-3620 «Bank xizmatlari ommabopligini oshirish bo‘yicha qo‘shimcha chora-tadbirlar to‘g‘risida»',
            'Resolution PP-3620 «On additional measures to improve access to banking services»',
          ),
        ),
        doc(
          'up-26',
          t(
            'УП-26 «О дополнительных мерах по дальнейшему развитию рынков жилья и ипотеки»',
            'PF-26 «Uy-joy va ipoteka bozorlarini yanada rivojlantirish bo‘yicha qo‘shimcha chora-tadbirlar to‘g‘risida»',
            'Decree UP-26 «On additional measures to further develop the housing and mortgage markets»',
          ),
        ),
        doc(
          'cabinet',
          t(
            'Постановления Кабинета Министров РУз в сфере банковского регулирования',
            'Bank sohasini tartibga solish bo‘yicha Vazirlar Mahkamasi qarorlari',
            'Cabinet of Ministers resolutions on banking regulation',
          ),
        ),
      ],
    },
    {
      id: 'regulations',
      title: t(
        'Нормативные акты, валютный контроль и этика',
        'Me’yoriy hujjatlar, valyuta nazorati va etika',
        'Regulations, currency control and ethics',
      ),
      items: [
        doc(
          'cb-acts',
          t(
            'Нормативные акты Центрального банка РУз',
            'O‘zbekiston Respublikasi Markaziy bankining me’yoriy hujjatlari',
            'Central Bank regulations',
          ),
        ),
        doc(
          'currency',
          t(
            'Валютное регулирование и валютный контроль',
            'Valyutani tartibga solish va valyuta nazorati',
            'Currency regulation and control',
          ),
        ),
        doc(
          'ethics',
          t(
            'Кодекс профессиональной этики банкира',
            'Bankirning kasbiy etika kodeksi',
            "Banker's code of professional ethics",
          ),
        ),
        {
          id: 'charter',
          title: t(
            'Правоустанавливающие документы и Устав ЧАБ «Трастбанк»',
            '«Trastbank» XABning huquq belgilovchi hujjatlari va Ustavi',
            "Trustbank's legal documents and Charter",
          ),
          href: '/o-banke/ustav',
        },
      ],
    },
  ],
  openData: [
    [
      'board',
      'Состав Правления Банка',
      'Bank Boshqaruvi tarkibi',
      'Management Board members',
    ],
    [
      'branches',
      'Филиалы и офисы банковских услуг',
      'Filiallar va bank xizmatlari ofislari',
      'Branches and service offices',
    ],
    [
      'mini-banks',
      'Мини-банки и сберегательные кассы',
      'Mini-banklar va jamg‘arma kassalari',
      'Mini-banks and savings desks',
    ],
    [
      'transfers',
      'Пункты международных денежных переводов',
      'Xalqaro pul o‘tkazmalari shoxobchalari',
      'International money transfer points',
    ],
    [
      'atms',
      'Валютные терминалы и банкоматы',
      'Valyuta terminallari va bankomatlar',
      'Currency terminals and ATMs',
    ],
  ].map(([id, ru, uz, en]) => ({
    id,
    title: t(ru, uz, en),
    formats: 'XML / CSV',
    href: '',
  })),
  blanks: DEFAULT_BLANKS as unknown as DocumentCategory[],
};
