import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { UserRole } from '../enums/user-role.enum';
import { JwtAuthGuard } from './jwt-auth.guard';

function contextFor(user: { mustChangePassword: boolean }): ExecutionContext {
  return {
    getHandler: () => undefined,
    getClass: () => undefined,
    switchToHttp: () => ({
      getRequest: () => ({
        user: { userId: 'u1', email: 'a@b.c', role: UserRole.ADMIN, ...user },
      }),
    }),
  } as unknown as ExecutionContext;
}

describe('JwtAuthGuard', () => {
  beforeEach(() => {
    // Skip the real passport JWT check; we only test the password-change gate.
    jest
      .spyOn(AuthGuard('jwt').prototype, 'canActivate')
      .mockResolvedValue(true);
  });

  afterEach(() => jest.restoreAllMocks());

  function guard(allowPending: boolean) {
    const reflector = {
      getAllAndOverride: () => allowPending,
    } as unknown as Reflector;
    return new JwtAuthGuard(reflector);
  }

  it('lets through a user who does not need to change password', async () => {
    await expect(
      guard(false).canActivate(contextFor({ mustChangePassword: false })),
    ).resolves.toBe(true);
  });

  it('blocks a user with a pending password change', async () => {
    await expect(
      guard(false).canActivate(contextFor({ mustChangePassword: true })),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('allows routes marked @AllowPendingPasswordChange', async () => {
    await expect(
      guard(true).canActivate(contextFor({ mustChangePassword: true })),
    ).resolves.toBe(true);
  });
});
