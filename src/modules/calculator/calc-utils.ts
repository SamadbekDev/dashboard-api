/** Shared helpers for the calculators: money rounding and date-only arithmetic. */

/**
 * Rounds to 2 decimals (tiyin / cents), half up. Uses exponent shifting
 * instead of `x * 100`, so values such as 1.005 round correctly.
 */
export function roundMoney(value: number): number {
  const shifted = Math.round(Number(`${value}e2`));
  return Number(`${shifted}e-2`);
}

const MS_PER_DAY = 86_400_000;

/** A calendar date with no time zone: always midnight UTC. */
export type CalendarDate = Date;

/** Parses `YYYY-MM-DD`; returns null when the string is not a real date. */
export function parseIsoDate(value: string): CalendarDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
    ? date
    : null;
}

export function formatIsoDate(date: CalendarDate): string {
  return date.toISOString().slice(0, 10);
}

/** Today's date in the bank's time zone (Asia/Tashkent). */
export function todayInTashkent(now: Date = new Date()): CalendarDate {
  // en-CA formats as YYYY-MM-DD.
  const iso = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tashkent',
  }).format(now);
  return parseIsoDate(iso) as CalendarDate;
}

export function addDays(date: CalendarDate, days: number): CalendarDate {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

/**
 * Adds whole months keeping the day of month of `date`; when the target
 * month is shorter (e.g. 31 → February) the last day of that month is used.
 */
export function addMonthsClamped(
  date: CalendarDate,
  months: number,
): CalendarDate {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay)));
}

export function daysBetween(from: CalendarDate, to: CalendarDate): number {
  return Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);
}
