import {
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AllowWhenPasswordChangeRequired } from '../decorators/allow-password-change.decorator';
import { AuthUser } from '../decorators/current-user.decorator';
import { Roles } from '../decorators/roles.decorator';
import { UserRole } from '../enums/user-role.enum';
import { JwtAuthGuard, PASSWORD_CHANGE_REQUIRED_CODE } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';

class Controller {
  normal() {}

  @AllowWhenPasswordChangeRequired()
  changePassword() {}

  @Roles(UserRole.SUPER_ADMIN)
  superOnly() {}

  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  anyAdmin() {}
}

const ctx = (handler: () => void, user?: Partial<AuthUser>) =>
  ({
    getHandler: () => handler,
    getClass: () => Controller,
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  }) as unknown as ExecutionContext;

const user = (overrides: Partial<AuthUser> = {}): AuthUser => ({
  userId: '1',
  email: 'a@b.c',
  role: UserRole.ADMIN,
  mustChangePassword: false,
  ...overrides,
});

describe('JwtAuthGuard.handleRequest', () => {
  const guard = new JwtAuthGuard(new Reflector());
  const proto = Controller.prototype;

  it('lets an up-to-date user through', () => {
    const u = user();
    expect(guard.handleRequest(null, u, null, ctx(proto.normal))).toBe(u);
  });

  it('rejects when passport found no user', () => {
    expect(() =>
      guard.handleRequest(null, false, null, ctx(proto.normal)),
    ).toThrow(UnauthorizedException);
  });

  it('rethrows the strategy error', () => {
    const boom = new Error('boom');
    expect(() =>
      guard.handleRequest(boom, null, null, ctx(proto.normal)),
    ).toThrow(boom);
  });

  it('blocks a user with a temporary password everywhere else...', () => {
    const run = () =>
      guard.handleRequest(
        null,
        user({ mustChangePassword: true }),
        null,
        ctx(proto.normal),
      );
    expect(run).toThrow(ForbiddenException);
    try {
      run();
    } catch (error) {
      expect((error as ForbiddenException).getResponse()).toMatchObject({
        code: PASSWORD_CHANGE_REQUIRED_CODE,
      });
    }
  });

  it('...but allows the change-password handler', () => {
    const u = user({ mustChangePassword: true });
    expect(guard.handleRequest(null, u, null, ctx(proto.changePassword))).toBe(
      u,
    );
  });
});

describe('RolesGuard', () => {
  const guard = new RolesGuard(new Reflector());
  const proto = Controller.prototype;

  it('allows handlers without @Roles', () => {
    expect(guard.canActivate(ctx(proto.normal, user()))).toBe(true);
  });

  it('allows a listed role', () => {
    expect(
      guard.canActivate(
        ctx(proto.superOnly, user({ role: UserRole.SUPER_ADMIN })),
      ),
    ).toBe(true);
    expect(guard.canActivate(ctx(proto.anyAdmin, user()))).toBe(true);
  });

  it('forbids a role that is not listed', () => {
    expect(() => guard.canActivate(ctx(proto.superOnly, user()))).toThrow(
      ForbiddenException,
    );
  });

  it('forbids when there is no user at all', () => {
    expect(() => guard.canActivate(ctx(proto.superOnly))).toThrow(
      ForbiddenException,
    );
  });
});
