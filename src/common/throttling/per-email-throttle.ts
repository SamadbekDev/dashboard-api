import { ExecutionContext, SetMetadata } from '@nestjs/common';

export const PER_EMAIL_THROTTLE_KEY = 'throttle:per-email';

/**
 * Marks a handler (login) whose request body carries an `email` that should get
 * its own rate-limit bucket in addition to the per-IP one. The CMS reaches this
 * API through a BFF, so many users can share one source IP — an IP-only limit
 * would let one noisy client lock everybody out of logging in.
 */
export const PerEmailThrottle = () => SetMetadata(PER_EMAIL_THROTTLE_KEY, true);

export function perEmailTracker(req: Record<string, any>): string {
  const email = req.body?.email;
  return `email:${typeof email === 'string' ? email.trim().toLowerCase() : ''}`;
}

export function skipUnlessPerEmail(context: ExecutionContext): boolean {
  return !Reflect.getMetadata(PER_EMAIL_THROTTLE_KEY, context.getHandler());
}
