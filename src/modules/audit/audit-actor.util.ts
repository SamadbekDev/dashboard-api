import { Request } from 'express';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { AuditActorInput } from './audit.service';

/**
 * Client IP as resolved by Express. X-Forwarded-For is deliberately NOT read
 * here: any client can send it. Set TRUST_PROXY so Express only honours it
 * when the request really came through your reverse proxy.
 */
export function clientIp(req: Request): string | null {
  const ip = req.ip ?? req.socket?.remoteAddress ?? null;
  return ip ? ip.replace(/^::ffff:/, '') : null;
}

export function actorFromUser(
  user: Pick<AuthUser, 'userId' | 'email' | 'role'> | null | undefined,
  req?: Request,
): AuditActorInput {
  return {
    userId: user?.userId ?? null,
    email: user?.email ?? null,
    role: user?.role ?? null,
    ip: req ? clientIp(req) : null,
  };
}
