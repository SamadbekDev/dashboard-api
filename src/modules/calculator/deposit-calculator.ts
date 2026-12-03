import {
  addDays,
  addMonthsClamped,
  CalendarDate,
  daysBetween,
  formatIsoDate,
  roundMoney,
} from './calc-utils';

/** Interest is accrued on a fixed 365-day year, as in the bank's specification. */
export const DAYS_IN_YEAR = 365;

export interface DepositInput {
  amount: number;
  /** Annual rate in percent, e.g. 20 for 20%. */
  ratePercent: number;
  termMonths: number;
  capitalization: boolean;
  /** Day the deposit is opened. */
  openDate: CalendarDate;
}

export interface DepositScheduleRow {
  no: number;
  /** Day the client can collect this month's interest (YYYY-MM-DD). */
  date: string;
  /** Balance the interest is accrued on. */
  balance: number;
  /** Interest for the month that ends on `date`. */
  interest: number;
  /** Days the interest was accrued for. */
  days: number;
}

export interface DepositResult {
  /** First day interest accrues: the day after opening. */
  startDate: string;
  endDate: string;
  totalDays: number;
  /** Total interest earned over the term. */
  income: number;
  /** Deposit plus income. */
  totalAmount: number;
  schedule: DepositScheduleRow[];
}

/**
 * Deposit income calculator, following the bank's specification:
 *
 * - Interest starts accruing the day after opening. Each month's interest is
 *   paid on the same day of the following months (opened 27.01 → 28.02,
 *   28.03, …; opened on the last day of a month → the 1st of each month).
 * - Monthly interest = balance × rate / 100 / 365 × days in that month.
 * - Without capitalization the balance stays at the deposit amount, so
 *   income = amount × rate / 100 / 365 × total days.
 * - With capitalization each month's interest is added to the balance, and
 *   income is the sum of the monthly interest.
 *
 * Everything is carried at full precision and rounded to tiyin only for
 * output. This is what the bank's worked example does: its row 11 balance
 * (1 179 631,35) is the unrounded sum, while adding the displayed figures
 * would give 1 179 631,34. As a result the displayed rows may not add up to
 * the displayed income to the last tiyin.
 */
export function calculateDeposit(input: DepositInput): DepositResult {
  const { amount, ratePercent, termMonths, capitalization } = input;
  const dailyFactor = ratePercent / 100 / DAYS_IN_YEAR;

  const start = addDays(input.openDate, 1);
  const schedule: DepositScheduleRow[] = [];
  let balance = amount;
  let periodStart = start;
  let interestSum = 0;

  for (let no = 1; no <= termMonths; no++) {
    const periodEnd = addMonthsClamped(start, no);
    const days = daysBetween(periodStart, periodEnd);
    const interest = balance * dailyFactor * days;

    schedule.push({
      no,
      date: formatIsoDate(periodEnd),
      balance: roundMoney(balance),
      interest: roundMoney(interest),
      days,
    });

    interestSum += interest;
    if (capitalization) balance += interest;
    periodStart = periodEnd;
  }

  const totalDays = daysBetween(start, periodStart);
  const income = roundMoney(interestSum);

  return {
    startDate: formatIsoDate(start),
    endDate: formatIsoDate(periodStart),
    totalDays,
    income,
    totalAmount: roundMoney(amount + income),
    schedule,
  };
}
