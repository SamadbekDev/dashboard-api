import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiTooManyRequestsResponse,
} from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { parseIsoDate, todayInTashkent, formatIsoDate } from './calc-utils';
import { calculateDeposit } from './deposit-calculator';
import {
  DepositCalculateDto,
  DepositCalculateResponseDto,
} from './dto/deposit-calculator.dto';

/**
 * Public calculators for the landing. Sliders fire many requests, so the
 * limit is higher than the global 60/min (the frontend should still debounce).
 */
@ApiTags('Calculator')
@ApiBadRequestResponse({ description: 'Неверные входные данные' })
@ApiTooManyRequestsResponse({ description: 'Слишком много запросов' })
@Throttle({ default: { limit: 300, ttl: 60_000 } })
@Controller('api/calculator')
export class CalculatorController {
  @Post('deposit')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Калькулятор вклада',
    description:
      'Доход по вкладу и помесячный график начисления процентов, с капитализацией или без. ' +
      'Проценты: остаток × ставка / 100 / 365 × дни месяца. Начисление — со дня после открытия.',
  })
  @ApiOkResponse({ type: DepositCalculateResponseDto })
  deposit(@Body() dto: DepositCalculateDto): DepositCalculateResponseDto {
    const openDate = dto.openDate
      ? parseIsoDate(dto.openDate)
      : todayInTashkent();
    if (!openDate) {
      throw new BadRequestException('openDate — несуществующая дата');
    }

    const capitalization = dto.capitalization ?? false;
    const result = calculateDeposit({
      amount: dto.amount,
      ratePercent: dto.rate,
      termMonths: dto.termMonths,
      capitalization,
      openDate,
    });

    return {
      currency: dto.currency ?? 'UZS',
      amount: dto.amount,
      rate: dto.rate,
      termMonths: dto.termMonths,
      capitalization,
      openDate: formatIsoDate(openDate),
      ...result,
    };
  }
}
