import { BadRequestException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ChangePasswordDto } from '../../modules/auth/dto/change-password.dto';
import { CreateUserDto } from '../../modules/users/dto/create-user.dto';
import { ParseObjectIdPipe } from '../pipes/parse-object-id.pipe';
import { SlugPipe } from '../pipes/slug.pipe';
import { perEmailTracker } from '../throttling/per-email-throttle';
import { clientIp } from '../../modules/audit/audit-actor.util';

const errors = async <T extends object>(cls: new () => T, plain: object) =>
  (await validate(plainToInstance(cls, plain))).map((e) => e.property);

describe('password rules', () => {
  it.each(['Passw0rdOK', 'абвгдеж1', 'a1234567'])('accepts %s', async (pw) => {
    expect(await errors(ChangePasswordDto, { newPassword: pw })).toEqual([]);
  });

  it.each([
    ['too short', 'a1'],
    ['no digit', 'onlyletters'],
    ['no letter', '12345678'],
    // bcrypt ignores everything after 72 bytes
    ['over 72 bytes', 'a1'.repeat(37)],
    // 25 × (2 + 1) = 75 bytes although only 50 characters
    ['multibyte over 72 bytes', 'я1'.repeat(25)],
  ])('rejects %s', async (_name, pw) => {
    expect(await errors(ChangePasswordDto, { newPassword: pw })).toEqual([
      'newPassword',
    ]);
  });

  it('keeps currentPassword optional', async () => {
    expect(
      await errors(ChangePasswordDto, { newPassword: 'Passw0rdOK' }),
    ).toEqual([]);
    expect(
      await errors(ChangePasswordDto, {
        newPassword: 'Passw0rdOK',
        currentPassword: 'x'.repeat(200),
      }),
    ).toEqual(['currentPassword']);
  });

  it('applies the same rules when creating an admin', async () => {
    expect(
      await errors(CreateUserDto, { email: 'a@b.co', password: 'weak' }),
    ).toEqual(['password']);
    expect(
      await errors(CreateUserDto, { email: 'nope', password: 'Passw0rdOK' }),
    ).toEqual(['email']);
  });
});

describe('ParseObjectIdPipe', () => {
  const pipe = new ParseObjectIdPipe();

  it('passes a real ObjectId', () => {
    expect(pipe.transform('507f1f77bcf86cd799439011')).toBe(
      '507f1f77bcf86cd799439011',
    );
  });

  // `Types.ObjectId.isValid` says true for any 12-char string
  it.each(['123456789012', 'nope', '', '507f1f77bcf86cd79943901', '../etc'])(
    'rejects %p',
    (value) => {
      expect(() => pipe.transform(value)).toThrow(BadRequestException);
    },
  );
});

describe('SlugPipe', () => {
  const pipe = new SlugPipe();

  it.each(['savings', 'visa-gold', 'card_1', 'a.b'])('passes %s', (v) => {
    expect(pipe.transform(v)).toBe(v);
  });

  it.each(['', 'a b', '../x', 'x'.repeat(101), 'a/b', '<script>'])(
    'rejects %p',
    (v) => {
      expect(() => pipe.transform(v)).toThrow(BadRequestException);
    },
  );
});

describe('perEmailTracker', () => {
  it('is case/space-insensitive and independent of the IP', () => {
    expect(perEmailTracker({ body: { email: ' Admin@Example.COM ' } })).toBe(
      'email:admin@example.com',
    );
  });

  it('does not throw on a malformed body', () => {
    expect(perEmailTracker({})).toBe('email:');
    expect(perEmailTracker({ body: { email: { $ne: 1 } } })).toBe('email:');
  });
});

describe('clientIp', () => {
  const req = (over: object) => over as Parameters<typeof clientIp>[0];

  it('ignores a client-supplied X-Forwarded-For', () => {
    expect(
      clientIp(
        req({
          headers: { 'x-forwarded-for': '6.6.6.6' },
          ip: '10.0.0.5',
        }),
      ),
    ).toBe('10.0.0.5');
  });

  it('strips the IPv4-mapped IPv6 prefix and tolerates a missing ip', () => {
    expect(clientIp(req({ ip: '::ffff:192.168.1.1' }))).toBe('192.168.1.1');
    expect(clientIp(req({ socket: {} }))).toBeNull();
  });
});
