import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const DEV_FALLBACK_SECRET = 'dev-jwt-secret-change-me';
const KNOWN_PLACEHOLDERS = new Set([
  DEV_FALLBACK_SECRET,
  'change-me-in-production',
]);
const MIN_RECOMMENDED_LENGTH = 32;

const logger = new Logger('JwtSecret');

/**
 * Single source of truth for the JWT signing secret.
 *
 * In production a missing secret is fatal: a hard-coded fallback would let
 * anyone who has read this repository forge tokens for any user.
 */
export function getJwtSecret(config: ConfigService): string {
  const secret = config.get<string>('JWT_SECRET')?.trim();
  const isProduction = config.get<string>('NODE_ENV') === 'production';

  if (!secret) {
    if (isProduction) {
      throw new Error(
        'JWT_SECRET is not set. Refusing to start in production without it.',
      );
    }
    logger.warn(
      'JWT_SECRET is not set — using an insecure development secret.',
    );
    return DEV_FALLBACK_SECRET;
  }

  if (KNOWN_PLACEHOLDERS.has(secret)) {
    logger.warn(
      'JWT_SECRET is still a placeholder value from .env.example — replace it.',
    );
  } else if (secret.length < MIN_RECOMMENDED_LENGTH) {
    logger.warn(
      `JWT_SECRET is shorter than ${MIN_RECOMMENDED_LENGTH} characters — use a longer random value.`,
    );
  }

  return secret;
}
