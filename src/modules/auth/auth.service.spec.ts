import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { UserRole } from '../../common/enums/user-role.enum';
import { AuditService } from '../audit/audit.service';
import { AuthService } from './auth.service';
import { UserEntity } from './schemas/user.schema';

function serviceWithUser(user: Record<string, unknown> | null) {
  const userModel = {
    findById: () => ({ exec: async () => user }),
  } as unknown as Model<UserEntity>;
  return new AuthService(
    userModel,
    {} as JwtService,
    {} as ConfigService,
    {} as AuditService,
  );
}

const baseUser = {
  _id: { toString: () => 'u1' },
  email: 'admin@example.com',
  role: UserRole.ADMIN,
  mustChangePassword: false,
};

describe('AuthService.validateUserById', () => {
  it('returns null for an unknown user', async () => {
    expect(await serviceWithUser(null).validateUserById('u1', 1)).toBeNull();
  });

  it('accepts any token when the password was never changed', async () => {
    const result = await serviceWithUser({
      ...baseUser,
      passwordChangedAt: null,
    }).validateUserById('u1', 1);
    expect(result).toEqual({
      userId: 'u1',
      email: 'admin@example.com',
      role: UserRole.ADMIN,
      mustChangePassword: false,
    });
  });

  it('rejects a token issued before the last password change', async () => {
    const changedAt = new Date('2026-01-01T00:00:10Z');
    const service = serviceWithUser({
      ...baseUser,
      passwordChangedAt: changedAt,
    });
    const changedAtSec = changedAt.getTime() / 1000;

    expect(await service.validateUserById('u1', changedAtSec - 1)).toBeNull();
    expect(await service.validateUserById('u1', undefined)).toBeNull();
    // The token returned by change-password is signed in the same second.
    expect(await service.validateUserById('u1', changedAtSec)).not.toBeNull();
    expect(
      await service.validateUserById('u1', changedAtSec + 60),
    ).not.toBeNull();
  });

  it('reports mustChangePassword for admins without the flag set', async () => {
    const result = await serviceWithUser({
      ...baseUser,
      mustChangePassword: undefined,
    }).validateUserById('u1', 1);
    expect(result?.mustChangePassword).toBe(true);
  });
});
