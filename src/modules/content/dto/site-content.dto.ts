import { plainToInstance, Transform, Type } from 'class-transformer';

import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

/** { ru, uz, en } — also accepts legacy plain string. */
export class LocalizedStringDto {
  @IsString()
  ru: string;

  @IsString()
  uz: string;

  @IsString()
  en: string;
}

function cleanPart(v: unknown): string {
  if (typeof v !== 'string') return '';
  if (v === '[object Object]') return '';
  return v;
}

/** Normalize legacy string / corrupted values into { ru, uz, en }. */
export function toLocalizedString({ value }: { value: unknown }): {
  ru: string;
  uz: string;
  en: string;
} {
  if (typeof value === 'string') {
    return { ru: cleanPart(value), uz: '', en: '' };
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const o = value as Record<string, unknown>;
    return {
      ru: cleanPart(o.ru),
      uz: cleanPart(o.uz),
      en: cleanPart(o.en),
    };
  }
  return { ru: '', uz: '', en: '' };
}

/** Plain label — accepts LocalizedString → RU. */
export function toPlainLabel({ value }: { value: unknown }): string {
  if (typeof value === 'string') return cleanPart(value);
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const o = value as Record<string, unknown>;
    return cleanPart(o.ru) || cleanPart(o.uz) || cleanPart(o.en);
  }
  return '';
}

/**
 * Must return a LocalizedStringDto *instance* — plain objects break
 * @ValidateNested() with "an unknown value was passed to the validate function".
 */
function LocalizedField(): PropertyDecorator {
  return (target, propertyKey) => {
    Transform(({ value }) =>
      plainToInstance(LocalizedStringDto, toLocalizedString({ value })),
    )(target, propertyKey);
    Type(() => LocalizedStringDto)(target, propertyKey);
    ValidateNested()(target, propertyKey);
  };
}

function PlainLabelField(): PropertyDecorator {
  return (target, propertyKey) => {
    Transform(({ value }) => toPlainLabel({ value }))(target, propertyKey);
    IsString()(target, propertyKey);
  };
}

export class HeroSideCardDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  subtitle?: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  badge?: LocalizedStringDto;
}

export class HeroDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  subtitle: LocalizedStringDto;

  @LocalizedField()
  buttonText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  buttonHref?: string;

  @IsArray()
  @ArrayMaxSize(2)
  @ValidateNested({ each: true })
  @Type(() => HeroSideCardDto)
  sideCards: HeroSideCardDto[];

  /** Rating in the trust facts of the hero (e.g. «B+/B»). */
  @IsOptional()
  @IsString()
  ratingValue?: string;

  @IsOptional()
  @LocalizedField()
  ratingLabel?: LocalizedStringDto;
}

export class ProductItemDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @IsString()
  icon: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class ProductsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductItemDto)
  items: ProductItemDto[];
}

export class DepositGroupDto {
  @IsString()
  id: string;

  @IsString()
  category: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  badge: LocalizedStringDto;
}

export class DepositHighlightDto {
  @IsString()
  id: string;

  @IsString()
  icon: string;

  @LocalizedField()
  value: LocalizedStringDto;

  @LocalizedField()
  label: LocalizedStringDto;
}

export class DepositBenefitDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  description: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  extra?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  extraHref?: string;

  @IsOptional()
  @IsString()
  image?: string;

  /** Icon on the site (an <Icon> name); empty = picked from the wording. */
  @IsOptional()
  @IsString()
  icon?: string;
}

export class DepositStepItemDto {
  @IsString()
  id: string;

  @IsString()
  number: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  description: LocalizedStringDto;

  @LocalizedField()
  linkText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  href?: string;
}

export class DepositCalculatorTermDto {
  @IsString()
  id: string;

  @Type(() => Number)
  @IsNumber()
  months: number;

  @Type(() => Number)
  @IsNumber()
  rate: number;
}

export class DepositInfoTabDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;
}

export class DepositInfoTabContentDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LocalizedStringDto)
  items: LocalizedStringDto[];
}

export class DepositDocumentDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  date: LocalizedStringDto;

  @IsOptional()
  @IsString()
  href?: string;
}

/** One office / ATM of the central list (/filialy, /kontakty, product pages). */
export class OfficeLocationDto {
  @IsString()
  id: string;

  @IsIn(['office', 'atm'])
  type: 'office' | 'atm';

  @LocalizedField()
  name: LocalizedStringDto;

  @LocalizedField()
  address: LocalizedStringDto;

  @LocalizedField()
  city: LocalizedStringDto;

  @LocalizedField()
  hours: LocalizedStringDto;

  /** Without coordinates the office is listed but not put on the map. */
  @IsOptional()
  @IsNumber()
  lat?: number;

  @IsOptional()
  @IsNumber()
  lng?: number;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  helpline?: string;

  @IsOptional()
  @IsString()
  inn?: string;
}

export class OfficesPageDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OfficeLocationDto)
  locations: OfficeLocationDto[];
}

export class DepositFaqDto {
  @IsString()
  id: string;

  @LocalizedField()
  question: LocalizedStringDto;

  @LocalizedField()
  answer: LocalizedStringDto;
}

/**
 * Editable parts of a deposit page. Every field is optional: what is missing is
 * generated from the product; breadcrumbs, suggestions, offers and offices are
 * always derived.
 */
export class DepositDetailsDto {
  @IsOptional()
  @LocalizedField()
  heroTitle?: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  heroSubtitle?: LocalizedStringDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LocalizedStringDto)
  heroBullets?: LocalizedStringDto[];

  @IsOptional()
  @LocalizedField()
  heroPrimaryCta?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  heroPrimaryHref?: string;

  @IsOptional()
  @LocalizedField()
  heroSecondaryCta?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  heroSecondaryHref?: string;

  @IsOptional()
  @IsString()
  heroImage?: string;

  @IsOptional()
  @LocalizedField()
  highlightsTitle?: LocalizedStringDto;

  /** «Почему удобно» heading (empty → the site's default). */
  @IsOptional()
  @LocalizedField()
  benefitsTitle?: LocalizedStringDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositHighlightDto)
  highlights?: DepositHighlightDto[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(5)
  @ValidateNested({ each: true })
  @Type(() => DepositBenefitDto)
  benefits?: DepositBenefitDto[];

  @IsOptional()
  @LocalizedField()
  stepsTitle?: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  stepsSubtitle?: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  stepsCta?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  stepsCtaHref?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositStepItemDto)
  steps?: DepositStepItemDto[];

  @IsOptional()
  @LocalizedField()
  calculatorTitle?: LocalizedStringDto;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  calculatorRate?: number;

  @IsOptional()
  @LocalizedField()
  calculatorRateCaption?: LocalizedStringDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositCalculatorTermDto)
  calculatorTerms?: DepositCalculatorTermDto[];

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  calculatorMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  calculatorMax?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  calculatorDefault?: number;

  @IsOptional()
  @IsString()
  calculatorCurrency?: string;

  @IsOptional()
  @LocalizedField()
  infoTitle?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  infoImage?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositInfoTabDto)
  infoTabs?: DepositInfoTabDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositInfoTabContentDto)
  infoTabContent?: DepositInfoTabContentDto[];

  @IsOptional()
  @LocalizedField()
  documentsTitle?: LocalizedStringDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositDocumentDto)
  documents?: DepositDocumentDto[];

  @IsOptional()
  @LocalizedField()
  faqTitle?: LocalizedStringDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositFaqDto)
  faq?: DepositFaqDto[];
}

export class DepositProductDto {
  @IsString()
  id: string;

  @IsString()
  category: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  description: LocalizedStringDto;

  @LocalizedField()
  rate: LocalizedStringDto;

  @LocalizedField()
  amount: LocalizedStringDto;

  @LocalizedField()
  term: LocalizedStringDto;

  @IsString()
  image: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => DepositDetailsDto)
  details?: DepositDetailsDto;
}

export class DepositsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositGroupDto)
  groups: DepositGroupDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositProductDto)
  products: DepositProductDto[];
}

export class CurrencyRateDto {
  @IsString()
  id: string;

  @IsString()
  code: string;

  @LocalizedField()
  name: LocalizedStringDto;

  /** Flag picture; empty → the site shows the currency code. */
  @IsOptional()
  @IsString()
  flag?: string;

  /** The bank buys (the client sells), UZS. */
  @Type(() => Number)
  @IsNumber()
  buy: number;

  /** The bank sells (the client buys), UZS. */
  @Type(() => Number)
  @IsNumber()
  sell: number;

  /** Central Bank rate, UZS. */
  @Type(() => Number)
  @IsNumber()
  cbu: number;
}

export class CurrencyDto {
  @LocalizedField()
  title: LocalizedStringDto;

  /** «19.11.2026 · 09:00» — shown next to the rates. */
  @IsString()
  updatedAt: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CurrencyRateDto)
  rates: CurrencyRateDto[];
}

export class OfferSlideDto {
  @IsString()
  id: string;

  @LocalizedField()
  tag: LocalizedStringDto;

  @LocalizedField()
  title: LocalizedStringDto;

  @IsString()
  image: string;

  @LocalizedField()
  ctaText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  href?: string;
}

export class OffersDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OfferSlideDto)
  slides: OfferSlideDto[];
}

export const NEWS_TYPES = ['news', 'announcement', 'property'] as const;
export type NewsType = (typeof NEWS_TYPES)[number];

export class NewsItemDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  category: LocalizedStringDto;

  @IsString()
  date: string;

  @IsOptional()
  @IsString()
  href?: string;

  /** Card picture on the site's «Новости банка» strip */
  @IsOptional()
  @IsString()
  image?: string;

  /** Press-centre filter: news, announcements (tenders) or property for sale. */
  @IsOptional()
  @IsIn(NEWS_TYPES)
  type?: NewsType;

  /** Short lead shown on the cards (home slider, /press-tsentr). */
  @IsOptional()
  @LocalizedField()
  summary?: LocalizedStringDto;

  /** Full text of the article page (/press-tsentr/novosti/:id); blank lines split paragraphs. */
  @IsOptional()
  @LocalizedField()
  body?: LocalizedStringDto;

  /** Also show the item in the news slider of the home page. */
  @IsOptional()
  @IsBoolean()
  showOnHome?: boolean;
}

export class NewsPromoDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  subtitle: LocalizedStringDto;

  @LocalizedField()
  ctaText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  href?: string;

  @IsOptional()
  @IsString()
  image?: string;
}

export class NewsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NewsItemDto)
  items: NewsItemDto[];

  @ValidateNested()
  @Type(() => NewsPromoDto)
  promo: NewsPromoDto;
}

/** One mode of the home calculator; rates and discounts are in % per year. */
export class CalculatorModeDto {
  @IsBoolean()
  enabled: boolean;

  @Type(() => Number)
  @IsNumber()
  baseRate: number;

  @Type(() => Number)
  @IsNumber()
  amountMin: number;

  @Type(() => Number)
  @IsNumber()
  amountMax: number;

  @Type(() => Number)
  @IsNumber()
  amountDefault: number;

  @Type(() => Number)
  @IsNumber()
  termMinMonths: number;

  @Type(() => Number)
  @IsNumber()
  termMaxMonths: number;

  @Type(() => Number)
  @IsNumber()
  termDefaultMonths: number;

  /** Deposit: bonus for the top-up option. */
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  topUpBonus?: number;

  /** Deposit: penalty for the partial-withdrawal option. */
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  partialPenalty?: number;

  /** Loans: discount for salary clients. */
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  salaryDiscount?: number;

  /** Loans: discount for non-working pensioners. */
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  pensionerDiscount?: number;
}

export class CalculatorDto {
  @LocalizedField()
  disclaimer: LocalizedStringDto;

  @ValidateNested()
  @Type(() => CalculatorModeDto)
  deposit: CalculatorModeDto;

  @ValidateNested()
  @Type(() => CalculatorModeDto)
  credit: CalculatorModeDto;

  @ValidateNested()
  @Type(() => CalculatorModeDto)
  auto: CalculatorModeDto;

  @ValidateNested()
  @Type(() => CalculatorModeDto)
  mortgage: CalculatorModeDto;
}

export class FooterPhoneDto {
  @IsString()
  id: string;

  @IsString()
  number: string;

  @LocalizedField()
  note: LocalizedStringDto;
}

export class FooterSocialDto {
  @IsString()
  id: string;

  @PlainLabelField()
  label: string;

  @IsString()
  href: string;

  @IsOptional()
  @IsString()
  icon?: string;
}

/** Bank requisites of /kontakty. */
export class RequisitesDto {
  /** Call-centre number(s); also shown in the site header. */
  @IsString()
  callCenter: string;

  @IsString()
  helpline: string;

  @IsString()
  fax: string;

  @IsString()
  email: string;

  @LocalizedField()
  address: LocalizedStringDto;

  @LocalizedField()
  workHours: LocalizedStringDto;

  @IsString()
  mfo: string;

  @IsString()
  inn: string;

  @IsString()
  oked: string;

  @IsString()
  swift: string;
}

/** «Контакты и реквизиты»: footer, header phone and /kontakty. */
export class FooterDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FooterPhoneDto)
  phones: FooterPhoneDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FooterSocialDto)
  social: FooterSocialDto[];

  @LocalizedField()
  copyright: LocalizedStringDto;

  @LocalizedField()
  license: LocalizedStringDto;

  @ValidateNested()
  @Type(() => RequisitesDto)
  requisites: RequisitesDto;
}

export class SiteContentDto {
  @ValidateNested()
  @Type(() => HeroDto)
  hero: HeroDto;

  @ValidateNested()
  @Type(() => ProductsDto)
  products: ProductsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => DepositsDto)
  deposits?: DepositsDto;

  /**
   * Cards catalog — stored as a free-form object so CMS product fields can
   * evolve without breaking draft save (deep whitelist is too strict here).
   */
  @IsOptional()
  @IsObject()
  cards?: Record<string, unknown>;

  /** Credits catalog + detail pages (same free-form reason as cards). */
  @IsOptional()
  @IsObject()
  credits?: Record<string, unknown>;

  /** Tariffs page (individual / corporate). */
  @IsOptional()
  @IsObject()
  tariffs?: Record<string, unknown>;

  /** International transfers page (/perevody). */
  @IsOptional()
  @IsObject()
  transfers?: Record<string, unknown>;

  /** Shared mobile app banner across product & transfer pages. */
  @IsOptional()
  @IsObject()
  appBanner?: Record<string, unknown>;

  /** Vacancies page (/vakansii, «О банке → Вакансии»). */
  @IsOptional()
  @IsObject()
  vacancies?: Record<string, unknown>;

  /** Regulatory documents, open data (/dokumenty) and blank forms (/blanki). */
  @IsOptional()
  @IsObject()
  documents?: Record<string, unknown>;

  /** Corporate clients: /biznes, /biznes/<product>, /biznes/kredity. */
  @IsOptional()
  @IsObject()
  business?: Record<string, unknown>;

  /** «О банке»: management, ratings, business plan, charter and legal documents. */
  @IsOptional()
  @IsObject()
  about?: Record<string, unknown>;

  /** «Акционерам и инвесторам»: reports, capital, dividends, board, meetings, facts. */
  @IsOptional()
  @IsObject()
  investors?: Record<string, unknown>;

  /** «Обращения граждан»: reception schedule and appeal statistics. */
  @IsOptional()
  @IsObject()
  appeals?: Record<string, unknown>;

  /** «Изображения сайта»: page pictures outside the other sections (slot id → media). */
  @IsOptional()
  @IsObject()
  siteImages?: Record<string, unknown>;

  @ValidateNested()
  @Type(() => CurrencyDto)
  currency: CurrencyDto;

  @ValidateNested()
  @Type(() => OffersDto)
  offers: OffersDto;

  @ValidateNested()
  @Type(() => NewsDto)
  news: NewsDto;

  @ValidateNested()
  @Type(() => CalculatorDto)
  calculator: CalculatorDto;

  /** Central list of offices and ATMs (/filialy, /kontakty, product pages). */
  @IsOptional()
  @ValidateNested()
  @Type(() => OfficesPageDto)
  officesPage?: OfficesPageDto;

  @ValidateNested()
  @Type(() => FooterDto)
  footer: FooterDto;
}
