import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums/user-role.enum';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { actorFromUser } from '../audit/audit-actor.util';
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
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  saveDraft(
    @Body() body: SaveDraftDto,
    @CurrentUser() user: AuthUser,
    @Req() req: Request,
  ) {
    return this.contentService.saveDraft(
      body,
      user.email,
      actorFromUser(user, req),
    );
  }

  @Get('published')
  getPublished() {
    return this.contentService.getByKind('published');
  }

  @Get('published/deposits')
  getPublishedDeposits() {
    return this.contentService.getPublishedDepositsPage();
  }

  @Get('published/deposits/:id')
  getPublishedDepositById(@Param('id') id: string) {
    return this.contentService.getPublishedDepositById(id);
  }

  @Get('published/cards')
  getPublishedCards() {
    return this.contentService.getPublishedCardsPage();
  }

  @Get('published/cards/:id')
  getPublishedCardById(@Param('id') id: string) {
    return this.contentService.getPublishedCardById(id);
  }

  @Get('published/offices')
  getPublishedOffices() {
    return this.contentService.getPublishedOfficesPage();
  }

  @Get('published/credits')
  getPublishedCredits() {
    return this.contentService.getPublishedCreditsPage();
  }

  @Get('published/tariffs')
  getPublishedTariffs() {
    return this.contentService.getPublishedTariffsPage();
  }

  @Get('published/transfers')
  getPublishedTransfers() {
    return this.contentService.getPublishedTransfersPage();
  }

  @Get('published/app-banner')
  getPublishedAppBanner() {
    return this.contentService.getPublishedAppBanner();
  }

  @Get('published/credits/:id')
  getPublishedCreditById(@Param('id') id: string) {
    return this.contentService.getPublishedCreditById(id);
  }

  @Post('publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  publish(@CurrentUser() user: AuthUser, @Req() req: Request) {
    return this.contentService.publish(user.email, actorFromUser(user, req));
  }

  @Post('reject')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  reject(@CurrentUser() user: AuthUser, @Req() req: Request) {
    return this.contentService.reject(user.email, actorFromUser(user, req));
  }
}
