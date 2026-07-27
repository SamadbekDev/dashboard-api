import { IsEmail, IsString, Matches, MinLength } from 'class-validator';

/** Min 8 chars, at least one letter and one digit. */
export const PASSWORD_PATTERN = /^(?=.*[A-Za-zÀ-ÿА-Яа-я])(?=.*\d).{8,}$/;

export const PASSWORD_MESSAGE =
  'Пароль: минимум 8 символов, хотя бы одна буква и одна цифра';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8, { message: PASSWORD_MESSAGE })
  @Matches(PASSWORD_PATTERN, { message: PASSWORD_MESSAGE })
  password: string;
}
