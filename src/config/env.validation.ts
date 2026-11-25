import { Logger } from '@nestjs/common';

/** Secrets that appear in this repo / docs and must never be used in production. */
const KNOWN_WEAK_JWT_SECRETS = new Set([
  'change-me-in-production',
  'dev-jwt-secret-change-me',
  'changeme',
  'secret',
]);

/** Used only outside production when JWT_SECRET is not provided. */
export const DEV_JWT_SECRET =
  'dev-only-jwt-secret--never-use-in-production--0123456789';

const MIN_JWT_SECRET_LENGTH = 32;

type Env = Record<string, unknown>;

function str(env: Env, key: string): string | undefined {
  const value = env[key];
  if (value === undefined || value === null) return undefined;
  const trimmed = String(value).trim();
  return trimmed === '' ? undefined : trimmed;
}

function assertInt(
  env: Env,
  key: string,
  { min, max }: { min: number; max: number },
  errors: string[],
) {
  const raw = str(env, key);
  if (raw === undefined) return;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < min || value > max) {
    errors.push(`${key} must be an integer between ${min} and ${max}`);
  }
}

/**
 * Validates environment variables once at startup so that misconfiguration
 * fails loudly instead of silently falling back to insecure defaults.
 */
export function validateEnv(env: Env): Env {
  const errors: string[] = [];
  const logger = new Logger('Config');
  const nodeEnv = str(env, 'NODE_ENV') ?? 'development';
  const isProduction = nodeEnv === 'production';

  if (!['development', 'production', 'test'].includes(nodeEnv)) {
    errors.push('NODE_ENV must be one of: development, production, test');
  }

  assertInt(env, 'PORT', { min: 1, max: 65535 }, errors);
  assertInt(env, 'BCRYPT_ROUNDS', { min: 4, max: 15 }, errors);
  assertInt(env, 'MAX_FAILED_LOGIN_ATTEMPTS', { min: 1, max: 100 }, errors);
  assertInt(env, 'LOGIN_LOCKOUT_MINUTES', { min: 1, max: 1440 }, errors);
  assertInt(env, 'THROTTLE_TTL_MS', { min: 1000, max: 3_600_000 }, errors);
  assertInt(env, 'THROTTLE_LIMIT', { min: 1, max: 100_000 }, errors);
  assertInt(env, 'LOGIN_RATE_LIMIT_IP', { min: 1, max: 100_000 }, errors);
  assertInt(env, 'LOGIN_RATE_LIMIT_EMAIL', { min: 1, max: 100_000 }, errors);
  assertInt(
    env,
    'CHANGE_PASSWORD_RATE_LIMIT',
    { min: 1, max: 100_000 },
    errors,
  );
  assertInt(env, 'PUBLISHED_CACHE_TTL_MS', { min: 0, max: 3_600_000 }, errors);

  const jwtSecret = str(env, 'JWT_SECRET');
  if (jwtSecret === undefined) {
    if (isProduction) {
      errors.push('JWT_SECRET is required in production');
    } else {
      logger.warn(
        'JWT_SECRET is not set — using an insecure development secret.',
      );
    }
  } else if (isProduction) {
    if (jwtSecret.length < MIN_JWT_SECRET_LENGTH) {
      errors.push(
        `JWT_SECRET must be at least ${MIN_JWT_SECRET_LENGTH} characters in production`,
      );
    }
    if (KNOWN_WEAK_JWT_SECRETS.has(jwtSecret.toLowerCase())) {
      errors.push('JWT_SECRET uses a well-known placeholder value');
    }
  }

  const expiresIn = str(env, 'JWT_EXPIRES_IN');
  if (expiresIn !== undefined && !/^\d+(s|m|h|d)?$/.test(expiresIn)) {
    errors.push('JWT_EXPIRES_IN must look like 900, 15m, 12h or 7d');
  }

  const mongoUri = str(env, 'MONGODB_URI');
  if (mongoUri === undefined) {
    if (isProduction) errors.push('MONGODB_URI is required in production');
  } else if (!/^mongodb(\+srv)?:\/\//.test(mongoUri)) {
    errors.push('MONGODB_URI must start with mongodb:// or mongodb+srv://');
  }

  const publicApiUrl = str(env, 'PUBLIC_API_URL');
  if (publicApiUrl === undefined) {
    if (isProduction) errors.push('PUBLIC_API_URL is required in production');
  } else if (!/^https?:\/\//.test(publicApiUrl)) {
    errors.push('PUBLIC_API_URL must start with http:// or https://');
  }

  // body-parser silently disables size enforcement on an unparsable limit.
  const bodyLimit = str(env, 'BODY_LIMIT');
  if (bodyLimit !== undefined && !/^\d+(kb|mb)$/i.test(bodyLimit)) {
    errors.push('BODY_LIMIT must look like 512kb or 15mb');
  }

  if (isProduction && str(env, 'CORS_ORIGINS') === undefined) {
    logger.warn(
      'CORS_ORIGINS is not set — browsers from other origins will be blocked.',
    );
  }

  if (errors.length > 0) {
    throw new Error(
      `Invalid environment configuration:\n - ${errors.join('\n - ')}`,
    );
  }

  return env;
}
