import { Type } from 'class-transformer';
import { IsDefined, IsObject, ValidateNested } from 'class-validator';
import { SiteContentDto } from './site-content.dto';

export class SaveDraftDto {
  // `ValidateNested` silently accepts undefined/null, which used to let `{}`
  // through and crash in the service with a 500 instead of a clean 400.
  @IsDefined()
  @IsObject()
  @ValidateNested()
  @Type(() => SiteContentDto)
  content: SiteContentDto;
}
