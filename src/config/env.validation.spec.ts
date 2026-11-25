import { Logger } from '@nestjs/common';
import { validateEnv } from './env.validation';

const STRONG = 'a'.repeat(40);
const prod = (extra: Record<string, unknown> = {}) => ({
  NODE_ENV: 'production',
  JWT_SECRET: STRONG,
  MONGODB_URI: 'mongodb://db:27017/app',
  PUBLIC_API_URL: 'https://api.example.com',
  ...extra,
});

describe('validateEnv', () => {
  beforeAll(() => Logger.overrideLogger(false));

  it('accepts a minimal development environment', () => {
    expect(() => validateEnv({})).not.toThrow();
  });

  it('accepts a complete production environment', () => {
    expect(() => validateEnv(prod())).not.toThrow();
  });

  describe('production', () => {
    it.each([
      [{ JWT_SECRET: undefined }, /JWT_SECRET is required/],
      [{ JWT_SECRET: 'short' }, /at least 32/],
      // the placeholders shipped in .env.example / docs
      [{ JWT_SECRET: 'change-me-in-production' }, /at least 32/],
      [{ JWT_SECRET: 'dev-jwt-secret-change-me' }, /at least 32/],
      [{ MONGODB_URI: undefined }, /MONGODB_URI is required/],
      [{ PUBLIC_API_URL: undefined }, /PUBLIC_API_URL is required/],
    ])('rejects %j', (override, message) => {
      expect(() => validateEnv(prod(override))).toThrow(message);
    });
  });

  it('allows a missing JWT_SECRET outside production', () => {
    expect(() => validateEnv({ NODE_ENV: 'development' })).not.toThrow();
    expect(() => validateEnv({ NODE_ENV: 'test' })).not.toThrow();
  });

  it.each([
    [{ NODE_ENV: 'staging' }, /NODE_ENV/],
    [{ PORT: '0' }, /PORT/],
    [{ PORT: 'abc' }, /PORT/],
    [{ BCRYPT_ROUNDS: '3' }, /BCRYPT_ROUNDS/],
    [{ MAX_FAILED_LOGIN_ATTEMPTS: '0' }, /MAX_FAILED_LOGIN_ATTEMPTS/],
    [{ JWT_EXPIRES_IN: 'soon' }, /JWT_EXPIRES_IN/],
    [{ MONGODB_URI: 'http://nope' }, /MONGODB_URI/],
    [{ PUBLIC_API_URL: 'api.example.com' }, /PUBLIC_API_URL/],
    // body-parser silently disables the limit when it cannot parse the value
    [{ BODY_LIMIT: '25 megabytes' }, /BODY_LIMIT/],
  ])('rejects invalid value %j', (env, message) => {
    expect(() => validateEnv(env)).toThrow(message);
  });

  it.each(['900', '15m', '12h', '7d'])('accepts JWT_EXPIRES_IN=%s', (value) => {
    expect(() => validateEnv({ JWT_EXPIRES_IN: value })).not.toThrow();
  });

  it('reports every problem at once', () => {
    expect(() => validateEnv({ NODE_ENV: 'production', PORT: 'x' })).toThrow(
      /PORT[\s\S]*JWT_SECRET|JWT_SECRET[\s\S]*PORT/,
    );
  });
});
