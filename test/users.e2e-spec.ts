import { NestExpressApplication } from '@nestjs/platform-express';
import {
  bearer,
  closeApp,
  createAdmin,
  createApp,
  db,
  http,
  login,
  superAdminToken,
} from './helpers';

describe('Users (e2e)', () => {
  let app: NestExpressApplication;
  let superToken: string;
  let adminToken: string;

  beforeAll(async () => {
    app = await createApp();
    superToken = await superAdminToken(app);
    adminToken = await createAdmin(app, superToken, 'editor@e2e.test');
  });
  afterAll(() => closeApp(app));

  it('requires authentication', async () => {
    await http(app).get('/api/users').expect(401);
  });

  it('is restricted to super admins', async () => {
    await http(app).get('/api/users').set(bearer(adminToken)).expect(403);
    await http(app)
      .post('/api/users')
      .set(bearer(adminToken))
      .send({ email: 'x@e2e.test', password: 'Passw0rd-OK' })
      .expect(403);
  });

  it('lists users without ever exposing password hashes', async () => {
    const res = await http(app)
      .get('/api/users')
      .set(bearer(superToken))
      .expect(200);
    expect(res.body.map((u: { email: string }) => u.email)).toEqual([
      'root@e2e.test',
      'editor@e2e.test',
    ]);
    expect(JSON.stringify(res.body)).not.toMatch(/passwordHash|\$2[aby]\$/);
    expect(res.body[0]).toEqual({
      id: expect.any(String),
      email: 'root@e2e.test',
      role: 'super_admin',
      mustChangePassword: false,
    });
  });

  describe('creating admins', () => {
    const create = (body: object) =>
      http(app).post('/api/users').set(bearer(superToken)).send(body);

    it('rejects invalid input', async () => {
      await create({ email: 'nope', password: 'Passw0rd-OK' }).expect(400);
      await create({ email: 'ok@e2e.test', password: 'weak' }).expect(400);
      // role escalation through the body is not possible
      await create({
        email: 'ok@e2e.test',
        password: 'Passw0rd-OK',
        role: 'super_admin',
      }).expect(400);
    });

    it('creates an admin that must change the temporary password', async () => {
      const res = await create({
        email: 'New.Admin@E2E.test',
        password: 'Passw0rd-OK',
      }).expect(201);
      expect(res.body).toMatchObject({
        email: 'new.admin@e2e.test',
        role: 'admin',
        mustChangePassword: true,
      });
    });

    it('answers 409 for a duplicate, case-insensitively', async () => {
      await create({
        email: 'NEW.ADMIN@e2e.test',
        password: 'Passw0rd-OK',
      }).expect(409);
    });

    it('answers 409 (not 500) when two creates race', async () => {
      const results = await Promise.all(
        [1, 2, 3, 4].map(() =>
          create({ email: 'race@e2e.test', password: 'Passw0rd-OK' }),
        ),
      );
      const statuses = results.map((r) => r.status).sort();
      expect(statuses.filter((s) => s === 201)).toHaveLength(1);
      expect(statuses.filter((s) => s === 409)).toHaveLength(3);
      expect(
        await db(app)
          .collection('users')
          .countDocuments({ email: 'race@e2e.test' }),
      ).toBe(1);
    });
  });

  describe('deleting users', () => {
    const remove = (id: string) =>
      http(app).delete(`/api/users/${id}`).set(bearer(superToken));

    it('answers 400 for a malformed id instead of crashing', async () => {
      await remove('not-an-id').expect(400);
      await remove('123456789012').expect(400);
    });

    it('answers 404 for an unknown id', async () => {
      await remove('507f1f77bcf86cd799439011').expect(404);
    });

    it('refuses to delete yourself', async () => {
      const me = await db(app)
        .collection('users')
        .findOne({ email: 'root@e2e.test' });
      await remove(String(me?._id)).expect(400);
    });

    it('deletes another user, who can then no longer log in', async () => {
      const list = await http(app).get('/api/users').set(bearer(superToken));
      const target = list.body.find(
        (u: { email: string }) => u.email === 'new.admin@e2e.test',
      );
      await remove(target.id).expect(200);
      await login(app, 'new.admin@e2e.test', 'Passw0rd-OK').expect(401);
    });

    it('lets a super admin remove another super admin, but never themselves', async () => {
      const users = db(app).collection('users');
      const root = await users.findOne({ email: 'root@e2e.test' });
      const { insertedId } = await users.insertOne({
        email: 'second@e2e.test',
        passwordHash: root?.passwordHash,
        role: 'super_admin',
        mustChangePassword: false,
        failedLoginAttempts: 0,
        lockedUntil: null,
      });
      const secondToken = (
        await login(app, 'second@e2e.test', 'Brand-New-Pass-1').expect(201)
      ).body.accessToken;

      await http(app)
        .delete(`/api/users/${root?._id}`)
        .set(bearer(secondToken))
        .expect(200);

      await http(app)
        .delete(`/api/users/${insertedId}`)
        .set(bearer(secondToken))
        .expect(400);
    });
  });
});
