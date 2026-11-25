import { JwtService } from '@nestjs/jwt';
import { NestExpressApplication } from '@nestjs/platform-express';
import {
  bearer,
  closeApp,
  createApp,
  createAdmin,
  db,
  http,
  login,
  NEW_PASSWORD,
  SEED_EMAIL,
  SEED_PASSWORD,
} from './helpers';

describe('App & auth (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await createApp();
  });
  afterAll(() => closeApp(app));

  describe('basics', () => {
    it('GET /api/health reports the database', async () => {
      const res = await http(app).get('/api/health').expect(200);
      expect(res.body).toEqual({
        status: 'ok',
        service: 'dashboard-backend',
        db: 'up',
      });
    });

    it('sets security headers and hides the framework', async () => {
      const res = await http(app).get('/api/health');
      expect(res.headers['x-powered-by']).toBeUndefined();
      expect(res.headers['x-content-type-options']).toBe('nosniff');
      // the landing (another origin) embeds /api/media/* — must stay allowed
      expect(res.headers['cross-origin-resource-policy']).toBe('cross-origin');
    });

    it('only allows the configured CORS origins', async () => {
      const allowed = await http(app)
        .get('/api/health')
        .set('Origin', 'http://allowed.test');
      expect(allowed.headers['access-control-allow-origin']).toBe(
        'http://allowed.test',
      );
      const other = await http(app)
        .get('/api/health')
        .set('Origin', 'http://evil.test');
      expect(other.headers['access-control-allow-origin']).toBeUndefined();
    });

    it('GET / lists the endpoints documented in the API contract', async () => {
      const res = await http(app).get('/').expect(200);
      expect(res.body).toMatchObject({
        service: 'dashboard-backend',
        status: 'ok',
      });
      expect(res.body.endpoints.health).toBe('GET /api/health');
    });

    it('rejects oversized bodies on ordinary routes', async () => {
      // the large limit is scoped to PUT /api/content/draft only
      const res = await http(app)
        .post('/api/auth/login')
        .send({ email: 'a@b.co', password: 'x'.repeat(400_000) })
        .expect(413);
      expect(res.body).toMatchObject({
        statusCode: 413,
        error: 'Payload Too Large',
      });
    });

    it('answers malformed JSON with a clean 400', async () => {
      const res = await http(app)
        .post('/api/auth/login')
        .set('Content-Type', 'application/json')
        .send('{"email": ')
        .expect(400);
      expect(res.body).toMatchObject({ statusCode: 400, error: 'Bad Request' });
      expect(JSON.stringify(res.body)).not.toMatch(/at .*node_modules/);
    });
  });

  describe('login', () => {
    it('validates the body', async () => {
      await login(app, 'not-an-email', 'whatever1').expect(400);
      await http(app).post('/api/auth/login').send({}).expect(400);
      await http(app)
        .post('/api/auth/login')
        .send({ email: 'a@b.co', password: 'x'.repeat(200) })
        .expect(400);
    });

    it('answers identically for an unknown email and a wrong password', async () => {
      const unknown = await login(app, 'nobody@e2e.test', 'Whatever-1').expect(
        401,
      );
      const wrong = await login(app, SEED_EMAIL, 'Wrong-Password-1').expect(
        401,
      );
      expect(unknown.body.message).toBe(wrong.body.message);
    });

    it('seeds a super admin that must change the seed password', async () => {
      const res = await login(app, SEED_EMAIL, SEED_PASSWORD).expect(201);
      expect(res.body.accessToken).toEqual(expect.any(String));
      expect(res.body.user).toMatchObject({
        email: SEED_EMAIL,
        role: 'super_admin',
        mustChangePassword: true,
      });
      expect(JSON.stringify(res.body)).not.toMatch(/passwordHash|\$2[aby]\$/);
    });
  });

  describe('forced password change', () => {
    let token: string;

    beforeAll(async () => {
      token = (await login(app, SEED_EMAIL, SEED_PASSWORD)).body.accessToken;
    });

    it('blocks every other endpoint until the password is changed', async () => {
      const res = await http(app)
        .get('/api/content/draft')
        .set(bearer(token))
        .expect(403);
      expect(res.body).toMatchObject({ code: 'PASSWORD_CHANGE_REQUIRED' });
      await http(app).get('/api/users').set(bearer(token)).expect(403);
      await http(app)
        .post('/api/content/publish')
        .set(bearer(token))
        .expect(403);
    });

    it('still lets public endpoints work', async () => {
      await http(app).get('/api/content/published').expect(200);
    });

    it('rejects a weak, identical or oversized new password', async () => {
      const change = (newPassword: string) =>
        http(app)
          .post('/api/auth/change-password')
          .set(bearer(token))
          .send({ newPassword });
      await change('short1').expect(400);
      await change('nodigitshere').expect(400);
      await change('a1'.repeat(40)).expect(400);
      const same = await change(SEED_PASSWORD).expect(400);
      expect(same.body.message).toMatch(/отличаться/);
    });

    it('accepts the change without the old password (temporary-password flow)', async () => {
      const res = await http(app)
        .post('/api/auth/change-password')
        .set(bearer(token))
        .send({ newPassword: NEW_PASSWORD })
        .expect(201);
      expect(res.body).toMatchObject({ mustChangePassword: false });
    });

    it('unblocks the same token afterwards (the CMS keeps using it)', async () => {
      await http(app).get('/api/content/draft').set(bearer(token)).expect(200);
    });

    it('logs in with the new password only', async () => {
      await login(app, SEED_EMAIL, SEED_PASSWORD).expect(401);
      const res = await login(app, SEED_EMAIL, NEW_PASSWORD).expect(201);
      expect(res.body.user.mustChangePassword).toBe(false);
    });

    it('requires the current password for a regular change', async () => {
      const change = (body: object) =>
        http(app)
          .post('/api/auth/change-password')
          .set(bearer(token))
          .send(body);

      const missing = await change({ newPassword: 'Another-Pass-9' }).expect(
        400,
      );
      expect(missing.body.message).toMatch(/текущий пароль/i);
      await change({
        newPassword: 'Another-Pass-9',
        currentPassword: 'Wrong-Current-1',
      }).expect(400);
      await change({
        newPassword: NEW_PASSWORD,
        currentPassword: NEW_PASSWORD,
      }).expect(400);
      await change({
        newPassword: 'Another-Pass-9',
        currentPassword: NEW_PASSWORD,
      }).expect(201);
    });
  });

  describe('brute-force protection', () => {
    let superToken: string;
    const email = 'victim@e2e.test';

    beforeAll(async () => {
      superToken = (await login(app, SEED_EMAIL, 'Another-Pass-9')).body
        .accessToken;
      await createAdmin(
        app,
        superToken,
        email,
        'Temp-Pass-123',
        'Victim-Pass-1',
      );
    });

    it('locks the account even under parallel guessing (atomic counter)', async () => {
      const results = await Promise.all(
        Array.from({ length: 5 }, (_, i) =>
          login(app, email, `Wrong-Guess-${i}`),
        ),
      );
      expect(results.map((r) => r.status)).toEqual([401, 401, 401, 401, 401]);

      const user = await db(app).collection('users').findOne({ email });
      expect(user?.lockedUntil).toBeInstanceOf(Date);
      expect(user?.lockedUntil.getTime()).toBeGreaterThan(Date.now());
    });

    it('answers 403 with the remaining time for a locked account', async () => {
      await db(app)
        .collection('users')
        .updateOne(
          { email: SEED_EMAIL },
          { $set: { lockedUntil: new Date(Date.now() + 5 * 60_000) } },
        );
      const res = await login(app, SEED_EMAIL, 'Another-Pass-9').expect(403);
      expect(res.body.message).toMatch(/заблокирована.*\d+ мин/);
      // even the right password must not get in while locked
      await db(app)
        .collection('users')
        .updateOne({ email: SEED_EMAIL }, { $set: { lockedUntil: null } });
    });

    it('resets the counter after a successful login', async () => {
      await db(app)
        .collection('users')
        .updateOne({ email: SEED_EMAIL }, { $set: { failedLoginAttempts: 3 } });
      await login(app, SEED_EMAIL, 'Another-Pass-9').expect(201);
      const user = await db(app)
        .collection('users')
        .findOne({ email: SEED_EMAIL });
      expect(user?.failedLoginAttempts).toBe(0);
    });
  });

  describe('token handling', () => {
    it('rejects missing, garbage and foreign-signed tokens', async () => {
      await http(app).get('/api/content/draft').expect(401);
      await http(app)
        .get('/api/content/draft')
        .set(bearer('garbage'))
        .expect(401);

      const forged = new JwtService({ secret: 'not-the-real-secret' }).sign({
        sub: '507f1f77bcf86cd799439011',
        email: 'x@y.z',
        role: 'super_admin',
      });
      await http(app).get('/api/users').set(bearer(forged)).expect(401);
    });

    it('re-reads the user on every request: a deleted user loses access at once', async () => {
      const token = (await login(app, SEED_EMAIL, 'Another-Pass-9')).body
        .accessToken;
      const created = await http(app)
        .post('/api/users')
        .set(bearer(token))
        .send({ email: 'temp@e2e.test', password: 'Temp-Pass-123' })
        .expect(201);
      const tempToken = (await login(app, 'temp@e2e.test', 'Temp-Pass-123'))
        .body.accessToken;
      await http(app)
        .post('/api/auth/change-password')
        .set(bearer(tempToken))
        .send({ newPassword: 'Temp-Final-1' })
        .expect(201);
      await http(app)
        .get('/api/content/draft')
        .set(bearer(tempToken))
        .expect(200);

      await http(app)
        .delete(`/api/users/${created.body.id}`)
        .set(bearer(token))
        .expect(200);
      await http(app)
        .get('/api/content/draft')
        .set(bearer(tempToken))
        .expect(401);
    });
  });
});
