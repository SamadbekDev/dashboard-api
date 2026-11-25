import { IsEmail, MaxLength } from 'class-validator';
import { StrongPassword } from '../../../common/validation/strong-password.decorator';

export class CreateUserDto {
  @IsEmail()
  @MaxLength(254)
  email: string;

  @StrongPassword()
  password: string;
}
