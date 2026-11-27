import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { UserRole } from '../../../common/enums/user-role.enum';

export type UserDocument = HydratedDocument<UserEntity>;

@Schema({ collection: 'users', timestamps: true })
export class UserEntity {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ required: true, enum: UserRole })
  role: UserRole;

  /** When true, user must set a new password before using the CMS. */
  @Prop({ type: Boolean, required: false })
  mustChangePassword?: boolean;

  @Prop({ default: 0 })
  failedLoginAttempts: number;

  @Prop({ type: Date, default: null })
  lockedUntil: Date | null;

  /** Tokens issued before this moment are rejected (set on password change). */
  @Prop({ type: Date, default: null })
  passwordChangedAt?: Date | null;
}

export const UserSchema = SchemaFactory.createForClass(UserEntity);

/**
 * Admins created before the flag existed have it undefined — treat them as
 * "must change". Other roles only when explicitly set.
 */
export function resolveMustChangePassword(
  user: Pick<UserEntity, 'role' | 'mustChangePassword'>,
): boolean {
  return user.role === UserRole.ADMIN
    ? user.mustChangePassword !== false
    : user.mustChangePassword === true;
}
