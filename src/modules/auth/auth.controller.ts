import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Request } from 'express';
import { AllowWhenPasswordChangeRequired } from '../../common/decorators/allow-password-change.decorator';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { envLimit } from '../../common/throttling/env-limit';
import { PerEmailThrottle } from '../../common/throttling/per-email-throttle';
import { actorFromUser, clientIp } from '../audit/audit-actor.util';
import { AuthService } from './auth.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { LoginDto } from './dto/login.dto';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Two limits apply: 20/min per IP (spraying, bcrypt CPU; LOGIN_RATE_LIMIT_IP)
   * and 5/min per email (LOGIN_RATE_LIMIT_EMAIL)
   * (see PerEmailThrottle) so that one client cannot block everyone behind a
   * shared proxy/BFF address.
   */
  @Post('login')
  @Throttle({
    default: { limit: envLimit('LOGIN_RATE_LIMIT_IP', 20), ttl: 60_000 },
  })
  @PerEmailThrottle()
  login(@Body() dto: LoginDto, @Req() req: Request) {
    return this.authService.login(dto, { ip: clientIp(req) });
  }

  @Post('change-password')
  @UseGuards(JwtAuthGuard)
  @AllowWhenPasswordChangeRequired()
  @Throttle({
    default: { limit: envLimit('CHANGE_PASSWORD_RATE_LIMIT', 10), ttl: 60_000 },
  })
  changePassword(
    @Body() dto: ChangePasswordDto,
    @CurrentUser() user: AuthUser,
    @Req() req: Request,
  ) {
    return this.authService.changePassword(
      user.userId,
      dto,
      actorFromUser(user, req),
    );
  }
}
