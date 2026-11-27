import { Request } from 'express';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { AuditActorInput } from './audit.service';

/**
 * Client IP as resolved by Express. X-Forwarded-For is honoured only from
 * proxies allowed by the `trust proxy` setting (see TRUST_PROXY in main.ts),
 * so a client cannot spoof its address by sending the header itself.
 */
export function clientIp(req: Request): string | null {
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
