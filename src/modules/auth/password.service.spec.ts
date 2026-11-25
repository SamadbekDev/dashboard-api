import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PasswordService } from './password.service';
import { mustChangePassword } from './user-flags';
import { UserRole } from '../../common/enums/user-role.enum';

const service = async (rounds: number) => {
  const config = { get: () => String(rounds) } as unknown as ConfigService;
  const instance = new PasswordService(config);
  await instance.onModuleInit();
  return instance;
};

describe('PasswordService', () => {
  it('hashes with the configured cost and verifies', async () => {
    const passwords = await service(5);
    const hash = await passwords.hash('Secret-123');
    expect(bcrypt.getRounds(hash)).toBe(5);
    expect(await passwords.compare('Secret-123', hash)).toBe(true);
    expect(await passwords.compare('secret-123', hash)).toBe(false);
  });

  it('flags hashes weaker than the configured cost for an upgrade', async () => {
    const weak = await bcrypt.hash('x', 4);
    expect((await service(6)).needsRehash(weak)).toBe(true);
    expect((await service(4)).needsRehash(weak)).toBe(false);
    // a malformed hash must not crash a login
    expect((await service(6)).needsRehash('not-a-hash')).toBe(false);
  });

  it('burns comparable CPU for an unknown user as for a real one', async () => {
    const passwords = await service(8);
    const hash = await passwords.hash('Secret-123');
    // best of several runs, so a GC pause or a busy CI box cannot decide the outcome
    const fastest = async (run: () => Promise<unknown>) => {
      const times: number[] = [];
      for (let i = 0; i < 5; i++) {
        const start = process.hrtime.bigint();
        await run();
        times.push(Number(process.hrtime.bigint() - start) / 1e6);
      }
      return Math.min(...times);
    };
    const real = await fastest(() => passwords.compare('wrong-password', hash));
    const dummy = await fastest(() =>
      passwords.compareAgainstDummy('wrong-password'),
    );
    // same cost factor → same order of magnitude (a skipped bcrypt would be ~100x faster)
    expect(dummy).toBeGreaterThan(real / 3);
    expect(dummy).toBeLessThan(real * 3);
  });
});

describe('mustChangePassword', () => {
  it('treats an admin with the flag unset as needing a change', () => {
    expect(mustChangePassword({ role: UserRole.ADMIN })).toBe(true);
    expect(
      mustChangePassword({ role: UserRole.ADMIN, mustChangePassword: false }),
    ).toBe(false);
  });

  it('only flags a super admin when explicitly set', () => {
    expect(mustChangePassword({ role: UserRole.SUPER_ADMIN })).toBe(false);
    expect(
      mustChangePassword({
        role: UserRole.SUPER_ADMIN,
        mustChangePassword: true,
      }),
    ).toBe(true);
  });
});
