import { ConfigService } from '@nestjs/config';
import { getJwtSecret } from './jwt-secret';

function configWith(env: Record<string, string | undefined>): ConfigService {
  return { get: (key: string) => env[key] } as unknown as ConfigService;
}

describe('getJwtSecret', () => {
  it('refuses to start in production without a secret', () => {
    expect(() => getJwtSecret(configWith({ NODE_ENV: 'production' }))).toThrow(
      /JWT_SECRET is not set/,
    );
    expect(() =>
      getJwtSecret(configWith({ NODE_ENV: 'production', JWT_SECRET: '  ' })),
    ).toThrow(/JWT_SECRET is not set/);
  });

  it('falls back to a dev secret outside production', () => {
    expect(getJwtSecret(configWith({ NODE_ENV: 'development' }))).toBe(
      'dev-jwt-secret-change-me',
    );
  });

  it('returns the configured secret', () => {
    const secret = 'x'.repeat(48);
    expect(
      getJwtSecret(configWith({ NODE_ENV: 'production', JWT_SECRET: secret })),
    ).toBe(secret);
  });
});
