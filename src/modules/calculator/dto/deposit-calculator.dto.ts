import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  Matches,
  Max,
  Min,
} from 'class-validator';

export const CURRENCIES = ['UZS', 'USD', 'EUR'] as const;
export type Currency = (typeof CURRENCIES)[number];

export const MAX_AMOUNT = 1_000_000_000_000;
export const MAX_DEPOSIT_TERM_MONTHS = 120;

export class DepositCalculateDto {
  @ApiProperty({
    description: 'Сумма вклада',
    example: 1_000_000,
    minimum: 1,
    maximum: MAX_AMOUNT,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(1)
  @Max(MAX_AMOUNT)
  amount: number;

  @ApiProperty({
    description: 'Срок вклада в месяцах',
    example: 13,
    minimum: 1,
    maximum: MAX_DEPOSIT_TERM_MONTHS,
  })
  @IsInt()
  @Min(1)
  @Max(MAX_DEPOSIT_TERM_MONTHS)
  termMonths: number;

  @ApiProperty({
    description: 'Годовая процентная ставка, % (20 = 20%)',
    example: 20,
    minimum: 0,
    maximum: 100,
  })
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Max(100)
  rate: number;

  @ApiPropertyOptional({
    description:
      'Капитализация: проценты ежемесячно прибавляются к остатку вклада',
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  capitalization?: boolean;

  @ApiPropertyOptional({
    description: 'Валюта — только подпись в ответе, на расчёт не влияет',
    enum: CURRENCIES,
    default: 'UZS',
  })
  @IsOptional()
  @IsIn(CURRENCIES)
  currency?: Currency;

  @ApiPropertyOptional({
    description:
      'Дата открытия вклада (YYYY-MM-DD). По умолчанию — сегодня (Asia/Tashkent). ' +
      'Проценты начисляются со следующего дня.',
    example: '2022-01-27',
  })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'openDate должна быть в формате YYYY-MM-DD',
  })
  openDate?: string;
}

export class DepositScheduleRowDto {
  @ApiProperty({ example: 1 })
  no: number;

  @ApiProperty({
    description: 'Дата, когда клиент может получить проценты за месяц',
    example: '2022-02-28',
  })
  date: string;

  @ApiProperty({
    description: 'Остаток вклада для начисления процентов',
    example: 1_000_000,
  })
  balance: number;

  @ApiProperty({
    description: 'Сумма причитающихся процентов за месяц',
    example: 16986.3,
  })
  interest: number;

  @ApiProperty({
    description: 'За сколько дней начислены проценты',
    example: 31,
  })
  days: number;
}

export class DepositCalculateResponseDto {
  @ApiProperty({ enum: CURRENCIES, example: 'UZS' })
  currency: Currency;

  @ApiProperty({ example: 1_000_000 })
  amount: number;

  @ApiProperty({ example: 20 })
  rate: number;

  @ApiProperty({ example: 13 })
  termMonths: number;

  @ApiProperty({ example: false })
  capitalization: boolean;

  @ApiProperty({ description: 'Дата открытия', example: '2022-01-27' })
  openDate: string;

  @ApiProperty({
    description: 'Первый день начисления процентов (день после открытия)',
    example: '2022-01-28',
  })
  startDate: string;

  @ApiProperty({ description: 'Дата окончания вклада', example: '2023-02-28' })
  endDate: string;

  @ApiProperty({ description: 'Количество дней', example: 396 })
  totalDays: number;

  @ApiProperty({ description: 'Доход по вкладу', example: 216986.3 })
  income: number;

  @ApiProperty({
    description: 'Итоговая сумма вклада с процентами',
    example: 1216986.3,
  })
  totalAmount: number;

  @ApiProperty({ type: [DepositScheduleRowDto] })
  schedule: DepositScheduleRowDto[];
}
