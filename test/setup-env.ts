/**
 * Runs before each e2e spec file, before any application module is imported
 * (ConfigModule reads process.env while the module metadata is evaluated).
 *
 * The e2e tests need a real MongoDB. Point E2E_MONGODB_URL at one (default:
 * localhost) — every spec file gets its own throw-away database that is
 * dropped afterwards, so the dev database is never touched.
 */
const base = (
  process.env.E2E_MONGODB_URL ?? 'mongodb://127.0.0.1:27017'
).replace(/\/$/, '');

Object.assign(process.env, {
  NODE_ENV: 'test',
  MONGODB_URI: `${base}/trastbank-e2e-${process.pid}-${Date.now()}?serverSelectionTimeoutMS=4000`,
  JWT_SECRET: 'e2e-jwt-secret-e2e-jwt-secret-0123456789',
  BCRYPT_ROUNDS: '4',
  SEED_SUPER_ADMIN_EMAIL: 'root@e2e.test',
  SEED_SUPER_ADMIN_PASSWORD: 'Seed-Pass-123',
  PUBLIC_API_URL: 'http://api.e2e.test',
  CORS_ORIGINS: 'http://allowed.test',
  // every test shares 127.0.0.1; the dedicated throttle spec sets its own
  THROTTLE_LIMIT: '100000',
  LOGIN_RATE_LIMIT_IP: '100000',
  LOGIN_RATE_LIMIT_EMAIL: '100000',
  CHANGE_PASSWORD_RATE_LIMIT: '100000',
  PUBLISHED_CACHE_TTL_MS: '60000',
});
