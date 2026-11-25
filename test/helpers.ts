import { NestExpressApplication } from '@nestjs/platform-express';
import { getConnectionToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import { Connection } from 'mongoose';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/app.setup';

export const SEED_EMAIL = process.env.SEED_SUPER_ADMIN_EMAIL as string;
export const SEED_PASSWORD = process.env.SEED_SUPER_ADMIN_PASSWORD as string;
export const NEW_PASSWORD = 'Brand-New-Pass-1';

/** Boots the app exactly like main.ts does (same middleware, pipes, limits). */
export async function createApp(): Promise<NestExpressApplication> {
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();
  const app = moduleRef.createNestApplication<NestExpressApplication>({
    bodyParser: false,
  });
  configureApp(app);
  await app.init();
  return app;
}

export function db(app: NestExpressApplication): Connection {
  return app.get<Connection>(getConnectionToken());
}

export async function closeApp(app: NestExpressApplication) {
  await db(app).dropDatabase();
  await app.close();
}

export function http(app: NestExpressApplication) {
  return request(app.getHttpServer());
}

export function login(
  app: NestExpressApplication,
  email: string,
  password: string,
) {
  return http(app).post('/api/auth/login').send({ email, password });
}

/**
 * Logs in as the seeded super admin and completes the forced first password
 * change, the way the CMS login page does. Returns a fully usable token.
 */
export async function superAdminToken(
  app: NestExpressApplication,
): Promise<string> {
  const res = await login(app, SEED_EMAIL, SEED_PASSWORD).expect(201);
  const token = res.body.accessToken as string;
  await http(app)
    .post('/api/auth/change-password')
    .set('Authorization', `Bearer ${token}`)
    .send({ newPassword: NEW_PASSWORD })
    .expect(201);
  return token;
}

/** Creates an admin through the API and completes their forced first change. */
export async function createAdmin(
  app: NestExpressApplication,
  superToken: string,
  email: string,
  password = 'Temp-Pass-123',
  finalPassword = 'Admin-Final-1',
): Promise<string> {
  await http(app)
    .post('/api/users')
    .set('Authorization', `Bearer ${superToken}`)
    .send({ email, password })
    .expect(201);
  const res = await login(app, email, password).expect(201);
  await http(app)
    .post('/api/auth/change-password')
    .set('Authorization', `Bearer ${res.body.accessToken}`)
    .send({ newPassword: finalPassword })
    .expect(201);
  return res.body.accessToken as string;
}

export const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

/** Collects a binary response body into a Buffer. */
export function binary(res: any, cb: (err: Error | null, body: any) => void) {
  const chunks: Buffer[] = [];
  res.on('data', (chunk: Buffer) => chunks.push(chunk));
  res.on('end', () => cb(null, Buffer.concat(chunks)));
}
