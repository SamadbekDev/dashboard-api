import { NestExpressApplication } from '@nestjs/platform-express';
import { closeApp, createApp, http } from './helpers';

describe('Calculator (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await createApp();
  });
  afterAll(() => closeApp(app));

  it('POST /api/calculator/deposit is public and returns the schedule', async () => {
    const res = await http(app)
      .post('/api/calculator/deposit')
      .send({
        amount: 1_000_000,
        termMonths: 13,
        rate: 20,
        openDate: '2022-01-27',
      })
      .expect(200);

    expect(res.body).toMatchObject({
      currency: 'UZS',
      amount: 1_000_000,
      termMonths: 13,
      capitalization: false,
      openDate: '2022-01-27',
    });
    expect(res.body.schedule).toHaveLength(13);
    expect(res.body.income).toBeGreaterThan(0);
    expect(res.body.totalAmount).toBeCloseTo(
      res.body.amount + res.body.income,
      2,
    );
  });

  it('rejects invalid input', async () => {
    await http(app)
      .post('/api/calculator/deposit')
      .send({ amount: -1, termMonths: 0, rate: 20 })
      .expect(400);
    await http(app)
      .post('/api/calculator/deposit')
      .send({ amount: 1000, termMonths: 12, rate: 20, extra: 1 })
      .expect(400);
  });
});
