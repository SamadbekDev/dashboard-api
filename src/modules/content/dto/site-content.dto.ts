import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

export class NavItemDto {
  @IsString()
  id: string;

  @IsString()
  label: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class HeaderDto {
  @IsString()
  logo: string;

  @IsString()
  logoText: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  navItems: NavItemDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  utilityLinks: NavItemDto[];

  @IsString()
  loginButtonText: string;

  @IsString()
  language: string;

  @IsString()
  menuButtonText: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NavItemDto)
  secondaryNav: NavItemDto[];
}

export class HeroDto {
  @IsString()
  title: string;

  @IsString()
  highlightText: string;

  @IsString()
  backgroundColor: string;

  @IsString()
  image: string;

  @IsString()
  buttonText: string;

  @IsString()
  buttonHref: string;
}

export class ProductCardDto {
  @IsString()
  id: string;

  @IsString()
  title: string;

  @IsString()
  subtitle: string;

  @IsString()
  image: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class ProductTabDto {
  @IsString()
  id: string;

  @IsString()
  label: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductCardDto)
  cards: ProductCardDto[];
}

export class ProductTabsDto {
  @IsString()
  title: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ProductTabDto)
  tabs: ProductTabDto[];
}

export class PromoSlideDto {
  @IsString()
  id: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  image: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class PromoCarouselDto {
  @IsString()
  title: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => PromoSlideDto)
  slides: PromoSlideDto[];
}

export class CalculatorTabDto {
  @IsString()
  id: string;

  @IsString()
  label: string;
}

export class CalculatorTabsDto {
  @IsString()
  title: string;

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

  @IsString()
  text: string;
}

export class DepositStepsDto {
  @IsString()
  title: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DepositStepDto)
  steps: DepositStepDto[];
}

export class CurrencyOptionDto {
  @IsString()
  id: string;

  @IsString()
  label: string;
}

export class DepositCalculatorDto {
  @IsString()
  offerBannerText: string;

  @IsString()
  offerBannerButtonText: string;

  @IsString()
  title: string;

  @IsString()
  currencyLabel: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CurrencyOptionDto)
  currencyOptions: CurrencyOptionDto[];

  @IsString()
  termLabel: string;

  @IsString()
  amountLabel: string;

  @IsString()
  replenishableLabel: string;

  @IsString()
  rateBoxColor: string;

  @IsString()
  rateLabel: string;

  @IsString()
  yieldLabel: string;

  @IsString()
  endAmountLabel: string;

  @IsString()
  legalText: string;

  @IsString()
  resultLabel: string;

  @IsString()
  resultNote: string;

  @IsString()
  ctaText: string;
}

export class CurrencyRateDto {
  @IsString()
  id: string;

  @IsString()
  code: string;

  @IsString()
  name: string;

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

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  icon: string;

  @IsOptional()
  @IsString()
  href?: string;
}

export class ServicesDto {
  @IsString()
  title: string;

  @IsString()
  ratesTitle: string;

  @IsString()
  ratesDropdownLabel: string;

  @IsString()
  moreCurrenciesText: string;

  @IsOptional()
  @IsString()
  moreCurrenciesHref?: string;

  @IsString()
  ratesDisclaimer: string;

  @IsOptional()
  @IsString()
  ratesDisclaimerLinkText?: string;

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

  @IsString()
  title: string;

  @IsString()
  description: string;
}

export class InstantCardDto {
  @IsString()
  title: string;

  @IsString()
  subtitle: string;

  @IsString()
  image: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InstantCardFeatureDto)
  features: InstantCardFeatureDto[];
}

export class MobileAppDto {
  @IsString()
  title: string;

  @IsString()
  promoText: string;

  @IsString()
  icon: string;

  @IsString()
  backgroundColor: string;

  @IsString()
  androidButtonText: string;

  @IsString()
  iosButtonText: string;

  @IsString()
  androidHref: string;

  @IsString()
  iosHref: string;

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
