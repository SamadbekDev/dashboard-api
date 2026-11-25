import { IsOptional, IsString, MaxLength } from 'class-validator';
import { StrongPassword } from '../../../common/validation/strong-password.decorator';

export class ChangePasswordDto {
  /**
   * Required for a regular password change. Optional only while the account
   * still has a temporary password (the user has just typed it to log in).
   */
  @IsOptional()
  @IsString()
  @MaxLength(128)
  currentPassword?: string;

  @StrongPassword()
  newPassword: string;
}
