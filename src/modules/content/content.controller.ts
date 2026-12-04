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
import { SkipThrottle } from '@nestjs/throttler';
import { Request } from 'express';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/enums/user-role.enum';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { SlugPipe } from '../../common/pipes/slug.pipe';
import { actorFromUser } from '../audit/audit-actor.util';
import { ContentService } from './content.service';
import { SaveDraftDto } from './dto/save-draft.dto';

/**
 * The `published/*` GETs are public, served from an in-memory cache and are
 * called server-side by the landing (one shared IP), so the per-IP limit that
 * protects the authenticated endpoints would only ever hurt real traffic.
 */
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

  @SkipThrottle()
  @Get('published')
  getPublished() {
    return this.contentService.getPublishedHome();
  }

  @SkipThrottle()
  @Get('published/pages/:key')
  getPublishedPageSection(@Param('key', SlugPipe) key: string) {
    return this.contentService.getPublishedPageSection(key);
  }

  @SkipThrottle()
  @Get('published/deposits')
  getPublishedDeposits() {
    return this.contentService.getPublishedDepositsPage();
  }

  @SkipThrottle()
  @Get('published/deposits/:id')
  getPublishedDepositById(@Param('id', SlugPipe) id: string) {
    return this.contentService.getPublishedDepositById(id);
  }

  @SkipThrottle()
  @Get('published/cards')
  getPublishedCards() {
    return this.contentService.getPublishedCardsPage();
  }

  @SkipThrottle()
  @Get('published/cards/:id')
  getPublishedCardById(@Param('id', SlugPipe) id: string) {
    return this.contentService.getPublishedCardById(id);
  }

  @SkipThrottle()
  @Get('published/offices')
  getPublishedOffices() {
    return this.contentService.getPublishedOfficesPage();
  }

  @SkipThrottle()
  @Get('published/credits')
  getPublishedCredits() {
    return this.contentService.getPublishedCreditsPage();
  }

  @SkipThrottle()
  @Get('published/credits/:id')
  getPublishedCreditById(@Param('id', SlugPipe) id: string) {
    return this.contentService.getPublishedCreditById(id);
  }

  @SkipThrottle()
  @Get('published/tariffs')
  getPublishedTariffs() {
    return this.contentService.getPublishedTariffsPage();
  }

  @SkipThrottle()
  @Get('published/transfers')
  getPublishedTransfers() {
    return this.contentService.getPublishedTransfersPage();
  }

  /** «Предложения для вас» (CMS offers): the same slider on the home page and on product pages. */
  @SkipThrottle()
  @Get('published/offers')
  getPublishedOffers() {
    return this.contentService.getPublishedOffers();
  }

  @SkipThrottle()
  @Get('published/app-banner')
  getPublishedAppBanner() {
    return this.contentService.getPublishedAppBanner();
  }

  @SkipThrottle()
  @Get('published/site-images')
  getPublishedSiteImages() {
    return this.contentService.getPublishedSiteImages();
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
