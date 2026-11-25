import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

const SLUG_PATTERN = /^[A-Za-z0-9_.-]{1,100}$/;

/** Product / page identifiers such as `savings` or `visa-gold`. */
@Injectable()
export class SlugPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (typeof value !== 'string' || !SLUG_PATTERN.test(value)) {
      throw new BadRequestException('Некорректный идентификатор');
    }
    return value;
  }
}
