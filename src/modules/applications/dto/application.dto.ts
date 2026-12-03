import { Transform, Type } from 'class-transformer';
import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
} from '../schemas/job-application.schema';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

/** Public multipart form of the site (text fields; the CV comes as `file`). */
export class CreateApplicationDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Укажите ФИО' })
  @MaxLength(120)
  name: string;

  @Transform(trim)
  @IsString()
  @Matches(/^\+?[\d\s()-]{7,20}$/, { message: 'Некорректный номер телефона' })
  phone: string;

  @Transform(trim)
  @IsEmail({}, { message: 'Некорректный e-mail' })
  @MaxLength(160)
  email: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Расскажите о желаемой позиции и опыте' })
  @MaxLength(3000)
  message: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(80)
  vacancyId?: string;

  /** Honeypot: hidden from people, bots fill it — such requests are dropped silently. */
  @IsOptional()
  @IsString()
  @MaxLength(200)
  website?: string;
}

export class ListApplicationsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @IsOptional()
  @IsIn(APPLICATION_STATUSES)
  status?: ApplicationStatus;
}

export class UpdateApplicationDto {
  @IsIn(APPLICATION_STATUSES)
  status: ApplicationStatus;
}
