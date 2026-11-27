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
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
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

@ApiTags('Content')
@Controller('api/content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('draft')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Черновик + статус публикации' })
  @UseGuards(JwtAuthGuard)
  getDraft() {
    return this.contentService.getDraftWithStatus();
  }

  @Put('draft')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Сохранить черновик (admin, super_admin)' })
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
  @ApiOperation({ summary: 'Главная страница лендинга' })
  getPublished() {
    return this.contentService.getByKind('published');
  }

  @Get('published/deposits')
  @ApiOperation({ summary: 'Страница вкладов' })
  getPublishedDeposits() {
    return this.contentService.getPublishedDepositsPage();
  }

  @Get('published/deposits/:id')
  @ApiOperation({ summary: 'Вклад по id' })
  getPublishedDepositById(@Param('id') id: string) {
    return this.contentService.getPublishedDepositById(id);
  }

  @Get('published/cards')
  @ApiOperation({ summary: 'Страница карт' })
  getPublishedCards() {
    return this.contentService.getPublishedCardsPage();
  }

  @Get('published/cards/:id')
  @ApiOperation({ summary: 'Карта по id' })
  getPublishedCardById(@Param('id') id: string) {
    return this.contentService.getPublishedCardById(id);
  }

  @Get('published/offices')
  @ApiOperation({ summary: 'Офисы и банкоматы' })
  getPublishedOffices() {
    return this.contentService.getPublishedOfficesPage();
  }

  @Get('published/credits')
  @ApiOperation({ summary: 'Каталог кредитов' })
  getPublishedCredits() {
    return this.contentService.getPublishedCreditsPage();
  }

  @Get('published/tariffs')
  @ApiOperation({ summary: 'Тарифы' })
  getPublishedTariffs() {
    return this.contentService.getPublishedTariffsPage();
  }

  @Get('published/transfers')
  @ApiOperation({ summary: 'Переводы' })
  getPublishedTransfers() {
    return this.contentService.getPublishedTransfersPage();
  }

  @Get('published/app-banner')
  @ApiOperation({ summary: 'Баннер мобильного приложения' })
  getPublishedAppBanner() {
    return this.contentService.getPublishedAppBanner();
  }

  @Get('published/credits/:id')
  @ApiOperation({ summary: 'Кредит по id (с настройками калькулятора)' })
  getPublishedCreditById(@Param('id') id: string) {
    return this.contentService.getPublishedCreditById(id);
  }

  @Post('publish')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Опубликовать черновик (super_admin)' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  publish(@CurrentUser() user: AuthUser, @Req() req: Request) {
    return this.contentService.publish(user.email, actorFromUser(user, req));
  }

  @Post('reject')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Сбросить черновик к опубликованной версии (super_admin)',
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  reject(@CurrentUser() user: AuthUser, @Req() req: Request) {
    return this.contentService.reject(user.email, actorFromUser(user, req));
  }
}
