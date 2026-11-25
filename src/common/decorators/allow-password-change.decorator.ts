import { SetMetadata } from '@nestjs/common';

export const ALLOW_PASSWORD_CHANGE_KEY = 'allowWhenPasswordChangeRequired';

/**
 * By default JwtAuthGuard rejects users whose password must be changed. Mark
 * the handler(s) such a user is still allowed to call (i.e. change-password).
 */
export const AllowWhenPasswordChangeRequired = () =>
  SetMetadata(ALLOW_PASSWORD_CHANGE_KEY, true);
