import { plainToInstance, Transform, Type } from 'class-transformer';

import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Min,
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

export class NavItemDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @IsOptional()
  @IsString()
  href?: string;
}

export class HeaderDto {
  @IsString()
  logo: string;

  @LocalizedField()
  logoText: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  navItems: NavItemDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  utilityLinks: NavItemDto[];

  @LocalizedField()
  loginButtonText: LocalizedStringDto;

  @IsString()
  language: string;

  @LocalizedField()
  menuButtonText: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  secondaryNav: NavItemDto[];
}

export class HeroDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  highlightText: LocalizedStringDto;

  @IsString()
  backgroundColor: string;

  @IsString()
  image: string;

  @LocalizedField()
  buttonText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  buttonHref?: string;
}

export class ProductCardDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  subtitle: LocalizedStringDto;

  @IsString()
  image: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class ProductTabDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductCardDto)
  cards: ProductCardDto[];
}

export class ProductTabsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductTabDto)
  tabs: ProductTabDto[];
}

export class PromoSlideDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  description: LocalizedStringDto;

  @IsString()
  image: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class PromoCarouselDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PromoSlideDto)
  slides: PromoSlideDto[];
}

export class CalculatorTabDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;
}

export class CalculatorTabsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CalculatorTabDto)
  tabs: CalculatorTabDto[];
}

export class DepositStepDto {
  @IsString()
  id: string;

  @IsInt()
  @Min(1)
  number: number;

  @LocalizedField()
  text: LocalizedStringDto;
}

export class DepositStepsDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositStepDto)
  steps: DepositStepDto[];
}

export class CurrencyOptionDto {
  @IsString()
  id: string;

  @LocalizedField()
  label: LocalizedStringDto;
}

export class DepositCalculatorDto {
  @LocalizedField()
  offerBannerText: LocalizedStringDto;

  @LocalizedField()
  offerBannerButtonText: LocalizedStringDto;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  currencyLabel: LocalizedStringDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CurrencyOptionDto)
  currencyOptions: CurrencyOptionDto[];

  @LocalizedField()
  termLabel: LocalizedStringDto;

  @LocalizedField()
  amountLabel: LocalizedStringDto;

  @LocalizedField()
  replenishableLabel: LocalizedStringDto;

  @IsString()
  rateBoxColor: string;

  @LocalizedField()
  rateLabel: LocalizedStringDto;

  @LocalizedField()
  yieldLabel: LocalizedStringDto;

  @LocalizedField()
  endAmountLabel: LocalizedStringDto;

  @LocalizedField()
  legalText: LocalizedStringDto;

  @LocalizedField()
  resultLabel: LocalizedStringDto;

  @LocalizedField()
  resultNote: LocalizedStringDto;

  @LocalizedField()
  ctaText: LocalizedStringDto;
}

export class CurrencyRateDto {
  @IsString()
  id: string;

  @IsString()
  code: string;

  @LocalizedField()
  name: LocalizedStringDto;

  @IsString()
  sell: string;

  @IsString()
  buy: string;

  @IsString()
  flag: string;
}

export class ServiceCardDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  description: LocalizedStringDto;

  @IsString()
  icon: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class ServicesDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  ratesTitle: LocalizedStringDto;

  @LocalizedField()
  ratesDropdownLabel: LocalizedStringDto;

  @LocalizedField()
  moreCurrenciesText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  moreCurrenciesHref?: string;

  @LocalizedField()
  ratesDisclaimer: LocalizedStringDto;

  @LocalizedField()
  ratesDisclaimerLinkText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  ratesDisclaimerLinkHref?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CurrencyRateDto)
  currencies: CurrencyRateDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ServiceCardDto)
  cards: ServiceCardDto[];
}

export class InstantCardFeatureDto {
  @IsString()
  id: string;

  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  description: LocalizedStringDto;
}

export class InstantCardDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  subtitle: LocalizedStringDto;

  @IsString()
  image: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InstantCardFeatureDto)
  features: InstantCardFeatureDto[];
}

export class MobileAppDto {
  @LocalizedField()
  title: LocalizedStringDto;

  @LocalizedField()
  promoText: LocalizedStringDto;

  @IsString()
  icon: string;

  @IsString()
  backgroundColor: string;

  @LocalizedField()
  androidButtonText: LocalizedStringDto;

  @LocalizedField()
  iosButtonText: LocalizedStringDto;

  @IsOptional()
  @IsString()
  androidHref?: string;

  @IsOptional()
  @IsString()
  iosHref?: string;

  @IsArray()
  @IsString({ each: true })
  mockups: string[];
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
  @Type(() => ProductTabsDto)
  productTabs: ProductTabsDto;

  @ValidateNested()
  @Type(() => PromoCarouselDto)
  promoCarousel: PromoCarouselDto;

  @ValidateNested()
  @Type(() => CalculatorTabsDto)
  calculatorTabs: CalculatorTabsDto;

  @ValidateNested()
  @Type(() => DepositStepsDto)
  depositSteps: DepositStepsDto;

  @ValidateNested()
  @Type(() => DepositCalculatorDto)
  depositCalculator: DepositCalculatorDto;

  @ValidateNested()
  @Type(() => ServicesDto)
  services: ServicesDto;

  @ValidateNested()
  @Type(() => InstantCardDto)
  instantCard: InstantCardDto;

  @ValidateNested()
  @Type(() => MobileAppDto)
  mobileApp: MobileAppDto;
}
