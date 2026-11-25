import type { NestExpressApplication } from '@nestjs/platform-express';

describe('Rate limiting (e2e)', () => {
  let app: NestExpressApplication;
  let helpers: typeof import('./helpers');
  const login = (email: string, password: string) =>
    helpers.login(app, email, password);
  const http = () => helpers.http(app);

  beforeAll(async () => {
    // Real limits for this file (setup-env.ts relaxes them for every other
    // spec). They must be in place before the application module is loaded,
    // because ConfigModule snapshots the environment when it is imported.
    Object.assign(process.env, {
      LOGIN_RATE_LIMIT_EMAIL: '5',
      LOGIN_RATE_LIMIT_IP: '12',
      THROTTLE_LIMIT: '8',
    });
    helpers = await import('./helpers');
    app = await helpers.createApp();
  });
  afterAll(() => helpers.closeApp(app));

  it('limits login attempts per email, not only per IP', async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      statuses.push((await login('target@e2e.test', `Guess-${i}-xx`)).status);
    }
    expect(statuses).toEqual([401, 401, 401, 401, 401, 429]);

    // Someone else behind the same IP (the CMS proxy!) can still log in.
    const other = await login('someone-else@e2e.test', 'Whatever-1');
    expect(other.status).toBe(401);
  });

  it('treats the email case-insensitively', async () => {
    const res = await login('TARGET@E2E.TEST', 'Guess-again-1');
    expect(res.status).toBe(429);
  });

  it('also caps login attempts per IP across different emails', async () => {
    // 7 requests so far (6 + 1 other + 1 case-insensitive = 8) → cap is 12
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      statuses.push(
        (await login(`spray-${i}@e2e.test`, 'Spray-Pass-1')).status,
      );
    }
    expect(statuses.slice(0, 4)).toEqual([401, 401, 401, 401]);
    expect(statuses).toContain(429);
  });

  it('applies the general per-IP limit to other routes', async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 12; i++) {
      statuses.push((await http().get('/api/content/draft')).status);
    }
    expect(statuses.slice(0, 8).every((s) => s === 401)).toBe(true);
    expect(statuses.slice(8).every((s) => s === 429)).toBe(true);
  });

  it('never throttles the public landing endpoints or the health check', async () => {
    for (let i = 0; i < 25; i++) {
      const res = await http().get('/api/content/published');
      expect(res.status).toBe(200);
    }
    for (let i = 0; i < 25; i++) {
      const res = await http().get('/api/health');
      expect(res.status).toBe(200);
    }
  });
});
