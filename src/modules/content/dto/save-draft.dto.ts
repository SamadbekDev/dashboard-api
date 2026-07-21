import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { SiteContentDto } from './site-content.dto';

export class SaveDraftDto {
  @ValidateNested()
  @Type(() => SiteContentDto)
  content: SiteContentDto;
}
