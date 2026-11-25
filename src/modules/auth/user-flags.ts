import { UserRole } from '../../common/enums/user-role.enum';

/**
 * Admins created before the flag existed have it unset and must be treated as
 * "needs a new password"; super admins only when explicitly flagged.
 */
export function mustChangePassword(user: {
  role: UserRole;
  mustChangePassword?: boolean | null;
}): boolean {
  return user.role === UserRole.ADMIN
    ? user.mustChangePassword !== false
    : user.mustChangePassword === true;
}
