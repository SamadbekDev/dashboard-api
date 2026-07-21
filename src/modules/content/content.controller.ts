import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums/user-role.enum';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { ContentService } from './content.service';
import { SaveDraftDto } from './dto/save-draft.dto';

@Controller('api/content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('draft')
  @UseGuards(JwtAuthGuard)
  getDraft() {
    return this.contentService.getDraftWithStatus();
  }

  @Put('draft')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MAKER, UserRole.PUBLISHER)
  saveDraft(@Body() body: SaveDraftDto, @CurrentUser() user: AuthUser) {
    return this.contentService.saveDraft(body, user.email);
  }

  @Get('published')
  getPublished() {
    return this.contentService.getByKind('published');
  }

  @Post('publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.PUBLISHER)
  publish(@CurrentUser() user: AuthUser) {
    return this.contentService.publish(user.email);
  }
}
