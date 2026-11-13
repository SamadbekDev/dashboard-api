import { Request } from 'express';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { AuditActorInput } from './audit.service';

export function clientIp(req: Request): string | null {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0]?.trim() || null;
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].split(',')[0]?.trim() || null;
  }
  return req.ip ?? req.socket?.remoteAddress ?? null;
}

export function actorFromUser(
  user: AuthUser | null | undefined,
  req?: Request,
): AuditActorInput {
  return {
    userId: user?.userId ?? null,
    email: user?.email ?? null,
    role: user?.role ?? null,
    ip: req ? clientIp(req) : null,
  };
}
