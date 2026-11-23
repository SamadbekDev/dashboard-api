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

export class NavItemDto {
  @IsString()
  id: string;

  @PlainLabelField()
  label: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class HeaderChipDto {
  @IsString()
  id: string;

  @PlainLabelField()
  label: string;
}

export class HeaderDto {
  @IsOptional()
  @IsString()
  logo?: string;

  @IsOptional()
  @PlainLabelField()
  logoText?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  navItems: NavItemDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  utilityLinks: NavItemDto[];

  @IsOptional()
  @PlainLabelField()
  loginButtonText?: string;

  @IsOptional()
  @PlainLabelField()
  menuButtonText?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HeaderChipDto)
  chips: HeaderChipDto[];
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
  buttonText?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  buttonHref?: string;

  @IsOptional()
  @LocalizedField()
  badge?: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  linkText?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  linkHref?: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsString()
  backgroundColor?: string;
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

  @IsOptional()
  @IsString()
  image?: string;

  /** Looping background video of the main banner (shown instead of `image`) */
  @IsOptional()
  @IsString()
  video?: string;

  @IsOptional()
  @IsString()
  backgroundColor?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HeroSideCardDto)
  sideCards: HeroSideCardDto[];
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

  @IsOptional()
  @IsBoolean()
  featured?: boolean;
}

export class ProductsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductItemDto)
  items: ProductItemDto[];
}

export class DepositTabDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @IsString()
  filter: string;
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

  @IsOptional()
  @IsString()
  variant?: string;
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

export class DepositConditionDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @LocalizedField()
  value: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  hint?: LocalizedStringDto;
}

export class DepositCalculatorChannelDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;
}

export class CalculatorSuggestedCardDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  rate: LocalizedStringDto;

  @LocalizedField()
  amount: LocalizedStringDto;

  @LocalizedField()
  term: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  badge?: LocalizedStringDto;

  @IsOptional()
  @IsString()
  badgeColor?: string;

  @IsString()
  href: string;

  @IsOptional()
  @IsString()
  image?: string;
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

export class DepositDocumentLinkDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @IsString()
  href: string;
}

export class DepositOfficeDto {
  @IsString()
  id: string;

  @LocalizedField()
  name: LocalizedStringDto;

  @LocalizedField()
  address: LocalizedStringDto;

  @LocalizedField()
  hours: LocalizedStringDto;

  @IsOptional()
  @LocalizedField()
  city?: LocalizedStringDto;

  @IsOptional()
  @IsNumber()
  lat?: number;

  @IsOptional()
  @IsNumber()
  lng?: number;
}

/** Shared office/ATM pin for /filialy and product office blocks. */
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

  @IsNumber()
  lat: number;

  @IsNumber()
  lng: number;
}

export class OfficesPageDto {
  @LocalizedField()
  officesTitle: LocalizedStringDto;

  @LocalizedField()
  defaultCity: LocalizedStringDto;

  @IsOptional()
  @IsString()
  mapEmbedUrl?: string;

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

export class DepositDetailsDto {
  @LocalizedField()
  heroTitle: LocalizedStringDto;

  @LocalizedField()
  heroSubtitle: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LocalizedStringDto)
  heroBullets: LocalizedStringDto[];

  @LocalizedField()
  heroPrimaryCta: LocalizedStringDto;

  @IsOptional()
  @IsString()
  heroPrimaryHref?: string;

  @LocalizedField()
  heroSecondaryCta: LocalizedStringDto;

  @IsOptional()
  @IsString()
  heroSecondaryHref?: string;

  @IsString()
  heroImage: string;

  @IsOptional()
  @LocalizedField()
  highlightsTitle?: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositHighlightDto)
  highlights: DepositHighlightDto[];

  @IsArray()
  @ArrayMaxSize(5)
  @ValidateNested({ each: true })
  @Type(() => DepositBenefitDto)
  benefits: DepositBenefitDto[];

  @LocalizedField()
  stepsTitle: LocalizedStringDto;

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
  @IsString()
  stepsBannerImage?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositStepItemDto)
  steps: DepositStepItemDto[];

  @IsOptional()
  @LocalizedField()
  calculatorTitle?: LocalizedStringDto;

  @Type(() => Number)
  @IsNumber()
  calculatorRate: number;

  @IsOptional()
  @LocalizedField()
  calculatorRateCaption?: LocalizedStringDto;

  @IsString()
  calculatorImage: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositCalculatorChannelDto)
  calculatorChannels?: DepositCalculatorChannelDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositCalculatorTermDto)
  calculatorTerms: DepositCalculatorTermDto[];

  @Type(() => Number)
  @IsNumber()
  calculatorMin: number;

  @Type(() => Number)
  @IsNumber()
  calculatorMax: number;

  @Type(() => Number)
  @IsNumber()
  calculatorDefault: number;

  @IsString()
  calculatorCurrency: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CalculatorSuggestedCardDto)
  suggested?: CalculatorSuggestedCardDto[];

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
  conditionsTitle?: LocalizedStringDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositConditionDto)
  conditions?: DepositConditionDto[];

  @LocalizedField()
  documentsTitle: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositDocumentDto)
  documents: DepositDocumentDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositDocumentLinkDto)
  documentLinks?: DepositDocumentLinkDto[];

  @LocalizedField()
  officesTitle: LocalizedStringDto;

  @LocalizedField()
  city: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositOfficeDto)
  offices: DepositOfficeDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositOfficeDto)
  atms: DepositOfficeDto[];

  @IsString()
  mapEmbedUrl: string;

  @LocalizedField()
  faqTitle: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositFaqDto)
  faq: DepositFaqDto[];

  @LocalizedField()
  faqMoreText: LocalizedStringDto;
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
  rateLabel: LocalizedStringDto;

  @LocalizedField()
  amount: LocalizedStringDto;

  @LocalizedField()
  amountLabel: LocalizedStringDto;

  @LocalizedField()
  term: LocalizedStringDto;

  @LocalizedField()
  termLabel: LocalizedStringDto;

  @LocalizedField()
  primaryCta: LocalizedStringDto;

  @IsOptional()
  @IsString()
  primaryHref?: string;

  @LocalizedField()
  secondaryCta: LocalizedStringDto;

  @IsOptional()
  @IsString()
  secondaryHref?: string;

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
  @Type(() => DepositTabDto)
  tabs: DepositTabDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositGroupDto)
  groups: DepositGroupDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositProductDto)
  products: DepositProductDto[];
}

export class CardTabDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @IsString()
  filter: string;
}

export class CardGroupDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  badge: LocalizedStringDto;
}

export class CardProductDto {
  @IsString()
  id: string;

  @IsString()
  category: string;

  @IsString()
  groupId: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  description: LocalizedStringDto;

  @LocalizedField()
  rate: LocalizedStringDto;

  @LocalizedField()
  rateLabel: LocalizedStringDto;

  @LocalizedField()
  amount: LocalizedStringDto;

  @LocalizedField()
  amountLabel: LocalizedStringDto;

  @LocalizedField()
  term: LocalizedStringDto;

  @LocalizedField()
  termLabel: LocalizedStringDto;

  @LocalizedField()
  primaryCta: LocalizedStringDto;

  @IsOptional()
  @IsString()
  primaryHref?: string;

  @LocalizedField()
  secondaryCta: LocalizedStringDto;

  @IsOptional()
  @IsString()
  secondaryHref?: string;

  @IsString()
  image: string;
}

export class CardsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CardTabDto)
  tabs: CardTabDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CardGroupDto)
  groups: CardGroupDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CardProductDto)
  products: CardProductDto[];
}

export class CurrencyRateDto {
  @IsString()
  id: string;

  @IsString()
  code: string;

  @LocalizedField()
  name: LocalizedStringDto;

  @IsNumber()
  rate: number;

  @IsString()
  flag: string;
}

export class CurrencyDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  haveLabel: LocalizedStringDto;

  @LocalizedField()
  wantLabel: LocalizedStringDto;

  @LocalizedField()
  amountLabel: LocalizedStringDto;

  @LocalizedField()
  currencyLabel: LocalizedStringDto;

  @LocalizedField()
  seeAllText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  seeAllHref?: string;

  @IsString()
  defaultFrom: string;

  @IsString()
  defaultTo: string;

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

  @IsOptional()
  @IsString()
  backgroundColor?: string;
}

export class OffersDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OfferSlideDto)
  slides: OfferSlideDto[];
}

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

export class CalculatorTabDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;
}

export class CalculatorToggleDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @IsOptional()
  @IsBoolean()
  defaultOn?: boolean;
}

export class CalculatorDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CalculatorTabDto)
  tabs: CalculatorTabDto[];

  @LocalizedField()
  resultLabel: LocalizedStringDto;

  @LocalizedField()
  resultNote: LocalizedStringDto;

  @LocalizedField()
  amountLabel: LocalizedStringDto;

  @LocalizedField()
  termLabel: LocalizedStringDto;

  @IsNumber()
  amountMin: number;

  @IsNumber()
  amountMax: number;

  @IsNumber()
  amountDefault: number;

  @IsNumber()
  termMinMonths: number;

  @IsNumber()
  termMaxMonths: number;

  @IsNumber()
  termDefaultMonths: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CalculatorToggleDto)
  toggles: CalculatorToggleDto[];

  @LocalizedField()
  primaryCta: LocalizedStringDto;

  @LocalizedField()
  secondaryCta: LocalizedStringDto;

  @LocalizedField()
  disclaimer: LocalizedStringDto;

  @IsOptional()
  @IsString()
  backgroundImage?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CalculatorSuggestedCardDto)
  suggested?: CalculatorSuggestedCardDto[];
}

export class TrastpayDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LocalizedStringDto)
  @Transform(({ value }) =>
    Array.isArray(value)
      ? value.map((item) =>
          plainToInstance(
            LocalizedStringDto,
            toLocalizedString({ value: item }),
          ),
        )
      : [],
  )
  paragraphs: LocalizedStringDto[];

  @LocalizedField()
  ctaText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  ctaHref?: string;

  @IsOptional()
  @IsString()
  image?: string;
}

export class FooterLinkDto {
  @IsString()
  id: string;

  @PlainLabelField()
  label: string;

  @IsString()
  href: string;
}

export class FooterColumnDto {
  @IsString()
  id: string;

  @IsOptional()
  @PlainLabelField()
  title?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FooterLinkDto)
  links: FooterLinkDto[];
}

export class FooterPhoneDto {
  @IsString()
  id: string;

  @IsString()
  number: string;

  @PlainLabelField()
  note: string;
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

export class FooterQrDto {
  @IsString()
  id: string;

  @PlainLabelField()
  label: string;

  /** App / store link used to render QR on the homepage. */
  @IsString()
  url: string;

  /** Legacy uploaded QR image — kept optional for old drafts. */
  @IsOptional()
  @IsString()
  image?: string;
}

export class FooterDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FooterPhoneDto)
  phones: FooterPhoneDto[];

  @PlainLabelField()
  socialLabel: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FooterSocialDto)
  social: FooterSocialDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FooterColumnDto)
  columns: FooterColumnDto[];

  @PlainLabelField()
  mobileTitle: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FooterQrDto)
  qr: FooterQrDto[];

  @PlainLabelField()
  copyright: string;

  @PlainLabelField()
  license: string;
}

export class SiteContentDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => HeaderDto)
  header?: HeaderDto;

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

  @ValidateNested()
  @Type(() => TrastpayDto)
  trastpay: TrastpayDto;

  /** Offices / ATMs map page (/filialy) — free-form-safe nested DTO. */
  @IsOptional()
  @ValidateNested()
  @Type(() => OfficesPageDto)
  officesPage?: OfficesPageDto;

  @ValidateNested()
  @Type(() => FooterDto)
  footer: FooterDto;
}
