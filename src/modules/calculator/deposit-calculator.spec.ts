import { parseIsoDate } from './calc-utils';
import { calculateDeposit } from './deposit-calculator';

/** The worked example from the bank's specification (krdit.pdf). */
const SPEC_INPUT = {
  amount: 1_000_000,
  ratePercent: 20,
  termMonths: 13,
  openDate: parseIsoDate('2022-01-27')!,
};

const SPEC_DATES = [
  '2022-02-28',
  '2022-03-28',
  '2022-04-28',
  '2022-05-28',
  '2022-06-28',
  '2022-07-28',
  '2022-08-28',
  '2022-09-28',
  '2022-10-28',
  '2022-11-28',
  '2022-12-28',
  '2023-01-28',
  '2023-02-28',
];
const SPEC_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31, 31];

describe('calculateDeposit — specification example (pages 1–2)', () => {
  const result = calculateDeposit({ ...SPEC_INPUT, capitalization: false });

  it('builds the payout dates and day counts', () => {
    expect(result.schedule.map((r) => r.date)).toEqual(SPEC_DATES);
    expect(result.schedule.map((r) => r.days)).toEqual(SPEC_DAYS);
    expect(result.startDate).toBe('2022-01-28');
    expect(result.endDate).toBe('2023-02-28');
    expect(result.totalDays).toBe(396);
  });

  it('accrues monthly interest on the unchanged deposit amount', () => {
    const byDays: Record<number, number> = {
      31: 16986.3,
      30: 16438.36,
      28: 15342.47,
    };
    for (const row of result.schedule) {
      expect(row.balance).toBe(1_000_000);
      expect(row.interest).toBe(byDays[row.days]);
    }
  });

  it('computes income over the whole term in one step', () => {
    expect(result.income).toBe(216986.3);
    // The spec's page 1 shows 1 216 986,30; the 1 213 698,63 on page 2 is a typo.
    expect(result.totalAmount).toBe(1216986.3);
  });
});

describe('calculateDeposit — with capitalization (pages 3–4)', () => {
  const result = calculateDeposit({ ...SPEC_INPUT, capitalization: true });

  it('adds each month’s interest to the balance', () => {
    expect(result.schedule.map((r) => [r.balance, r.interest])).toEqual([
      [1_000_000.0, 16986.3],
      [1_016_986.3, 15603.08],
      [1_032_589.38, 17539.87],
      [1_050_129.25, 17262.4],
      [1_067_391.65, 18131.04],
      [1_085_522.69, 17844.21],
      [1_103_366.9, 18742.12],
      [1_122_109.02, 19060.48],
      [1_141_169.5, 18758.95],
      [1_159_928.45, 19702.89],
      [1_179_631.35, 19391.2],
      [1_199_022.55, 20366.96],
      [1_219_389.5, 20712.92],
    ]);
    expect(result.schedule.map((r) => r.date)).toEqual(SPEC_DATES);
  });

  it('sums the monthly interest into the income', () => {
    expect(result.income).toBe(240102.42);
    expect(result.totalAmount).toBe(1240102.42);
    expect(result.totalDays).toBe(396);
  });
});

describe('calculateDeposit — payout date rules', () => {
  it('pays on the 1st when opened on the last day of a month', () => {
    const result = calculateDeposit({
      ...SPEC_INPUT,
      termMonths: 3,
      capitalization: false,
      openDate: parseIsoDate('2022-01-31')!,
    });
    expect(result.startDate).toBe('2022-02-01');
    expect(result.schedule.map((r) => r.date)).toEqual([
      '2022-03-01',
      '2022-04-01',
      '2022-05-01',
    ]);
    expect(result.schedule.map((r) => r.days)).toEqual([28, 31, 30]);
  });

  it('uses the last day of shorter months and returns to the anchor day', () => {
    // Opened 28.01 → accrual from 29.01; there is no 29 February in 2023.
    const result = calculateDeposit({
      ...SPEC_INPUT,
      termMonths: 2,
      capitalization: false,
      openDate: parseIsoDate('2023-01-28')!,
    });
    expect(result.schedule.map((r) => r.date)).toEqual([
      '2023-02-28',
      '2023-03-29',
    ]);
    expect(result.schedule.map((r) => r.days)).toEqual([30, 29]);
  });

  it('handles a zero rate', () => {
    const result = calculateDeposit({
      ...SPEC_INPUT,
      ratePercent: 0,
      capitalization: true,
    });
    expect(result.income).toBe(0);
    expect(result.totalAmount).toBe(1_000_000);
  });
});
