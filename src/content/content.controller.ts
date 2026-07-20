import { Body, Controller, Get, Headers, Post, Put } from '@nestjs/common';
import { ContentService } from './content.service';

@Controller('api/content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('draft')
  getDraft() {
    return this.contentService.getDraftWithStatus();
  }

  @Put('draft')
  saveDraft(
    @Body() body: Record<string, unknown>,
    @Headers('x-user-email') email?: string,
  ) {
    return this.contentService.saveDraft(body, email ?? 'content_maker');
  }

  @Get('published')
  getPublished() {
    return this.contentService.getByKind('published');
  }

  @Post('publish')
  publish(
    @Headers('x-user-role') role?: string,
    @Headers('x-user-email') email?: string,
  ) {
    return this.contentService.publish(role, email ?? 'publisher');
  }
}
