import { applyDecorators } from '@nestjs/common';
import { IsByteLength, IsString, Matches } from 'class-validator';

/** Min 8 chars, at least one letter and one digit. */
export const PASSWORD_PATTERN = /^(?=.*[A-Za-zÀ-ÿА-Яа-я])(?=.*\d).{8,}$/;

export const PASSWORD_MESSAGE =
  'Пароль: минимум 8 символов, хотя бы одна буква и одна цифра';

/** bcrypt silently ignores everything past 72 bytes, so longer input is rejected. */
export const PASSWORD_MAX_BYTES = 72;

/** Validation rules for a *new* password (creation / change). */
export const StrongPassword = () =>
  applyDecorators(
    IsString({ message: PASSWORD_MESSAGE }),
    IsByteLength(8, PASSWORD_MAX_BYTES, {
      message: `${PASSWORD_MESSAGE}; максимум ${PASSWORD_MAX_BYTES} байт`,
    }),
    Matches(PASSWORD_PATTERN, { message: PASSWORD_MESSAGE }),
  );
