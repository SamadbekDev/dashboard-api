import { ConfigService } from '@nestjs/config';
import { DEV_JWT_SECRET } from './env.validation';

/**
 * Typed accessors for configuration. `validateEnv` guarantees that required
 * values exist in production, so the fallbacks below only apply to dev/test.
 */

export function getJwtSecret(config: ConfigService): string {
  return config.get<string>('JWT_SECRET')?.trim() || DEV_JWT_SECRET;
}

export function getJwtExpiresIn(config: ConfigService): string {
  return config.get<string>('JWT_EXPIRES_IN')?.trim() || '7d';
}

export function getBcryptRounds(config: ConfigService): number {
  return Number(config.get<string>('BCRYPT_ROUNDS') ?? 12);
}

export function isProduction(config: ConfigService): boolean {
  return (config.get<string>('NODE_ENV') ?? 'development') === 'production';
}

export function parseCsv(value: string | undefined): string[] {
  return (value ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Express `trust proxy` setting. Accepts a hop count ("1"), a boolean
 * ("true"/"false") or a comma-separated list of subnets / keywords
 * ("loopback, 172.16.0.0/12"). Returns undefined when not configured.
 */
export function parseTrustProxy(
  value: string | undefined,
): boolean | number | string | undefined {
  const raw = value?.trim();
  if (!raw) return undefined;
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (/^\d+$/.test(raw)) return Number(raw);
  return raw;
}
