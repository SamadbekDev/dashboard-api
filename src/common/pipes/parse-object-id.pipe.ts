import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i;

/**
 * Rejects malformed ids with 400. `Types.ObjectId.isValid` is not enough: it
 * accepts any 12-character string, and an invalid id otherwise surfaces as a
 * CastError → 500.
 */
@Injectable()
export class ParseObjectIdPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (typeof value !== 'string' || !OBJECT_ID_PATTERN.test(value)) {
      throw new BadRequestException('Некорректный идентификатор');
    }
    return value;
  }
}
