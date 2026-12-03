/**
 * «Вакансии» (/vakansii and «О банке → Вакансии»). Seeded from the texts that
 * used to be hard-coded in the landing; editors manage it in the CMS.
 */

type L = { ru: string; uz: string; en: string };
const t = (ru: string, uz: string, en: string): L => ({ ru, uz, en });

export type Vacancy = {
  id: string;
  title: L;
  department: L;
  location: L;
  /** «Полная занятость», «Стажировка», … */
  employment: L;
  description: L;
  /** One requirement per line. */
  requirements: L;
  /** Hidden from the site when false (keeps the text for later). */
  active: boolean;
};

export type VacanciesContent = {
  intro: L;
  criteria: L[];
  items: Vacancy[];
  /** The bank's application form (uploaded DOCX/PDF or a link). */
  formFile: string;
  formFileLabel: L;
};

export const DEFAULT_VACANCIES: VacanciesContent = {
  intro: t(
    'Кадровая политика банка направлена на формирование стабильной, высококвалифицированной профессиональной команды.',
    'Bankning kadrlar siyosati barqaror, yuqori malakali professional jamoani shakllantirishga qaratilgan.',
    "The bank's HR policy aims to build a stable, highly qualified professional team.",
  ),
  criteria: [
    t(
      'Высокие требования к образованию и профессиональным знаниям',
      'Ma’lumot va kasbiy bilimga yuqori talablar',
      'High standards of education and professional knowledge',
    ),
    t(
      'Деловая этика, культура общения и доброжелательность к клиентам и коллегам',
      'Ish etikasi, muomala madaniyati va mijozlar hamda hamkasblarga xayrixohlik',
      'Business ethics, good communication and friendliness to clients and colleagues',
    ),
    t(
      'Стремление к профессиональному росту и личностному развитию',
      'Kasbiy o‘sish va shaxsiy rivojlanishga intilish',
      'Drive for professional and personal growth',
    ),
    t(
      'Открытость к цифровым банковским технологиям',
      'Raqamli bank texnologiyalariga ochiqlik',
      'Openness to digital banking technology',
    ),
  ],
  items: [],
  formFile: 'https://trustbank.uz/upload/medialibrary/536/Rezyume.docx',
  formFileLabel: t(
    'Скачать анкету банка (DOCX · 25.6 KB)',
    'Bank anketasini yuklab olish (DOCX · 25.6 KB)',
    'Download the application form (DOCX · 25.6 KB)',
  ),
};
