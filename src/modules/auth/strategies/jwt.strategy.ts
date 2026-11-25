import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthUser } from '../../../common/decorators/current-user.decorator';
import { getJwtSecret } from '../../../config/app-config';
import { AuthService, JwtPayload } from '../auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly authService: AuthService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: getJwtSecret(config),
      algorithms: ['HS256'],
    });
  }

  /**
   * The role and flags are re-read from the database on every request, so a
   * deleted user or a changed role takes effect immediately, not at token expiry.
   */
  async validate(payload: JwtPayload): Promise<AuthUser | null> {
    return this.authService.validateUserById(payload.sub);
  }
}
