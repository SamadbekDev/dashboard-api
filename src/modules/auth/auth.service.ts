import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/enums/user-role.enum';
import { AuditActorInput, AuditService } from '../audit/audit.service';
import { LoginDto } from './dto/login.dto';
import {
  resolveMustChangePassword,
  UserDocument,
  UserEntity,
} from './schemas/user.schema';

export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
};

/**
 * Compared against when the email is unknown, so a failed login takes the
 * same time whether or not the account exists (no user enumeration by timing).
 */
const DUMMY_PASSWORD_HASH = bcrypt.hashSync('timing-equaliser', 10);

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectModel(UserEntity.name)
    private readonly userModel: Model<UserEntity>,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly auditService: AuditService,
  ) {}

  async onModuleInit() {
    await this.ensureSeedUsers();
    await this.ensureAdminMustChangePasswordFlag();
  }

  /**
   * One-time: admins created while schema defaulted mustChangePassword to false
   * can still log in with the temporary password. Force change on next login.
   */
  private async ensureAdminMustChangePasswordFlag() {
    const migrations = this.userModel.db.collection<{
      _id: string;
      at: Date;
      modifiedCount: number;
    }>('app_migrations');
    const migrationId = 'force_admin_must_change_password_v1';
    const already = await migrations.findOne({ _id: migrationId });
    if (already) return;

    const result = await this.userModel.updateMany(
      { role: UserRole.ADMIN },
      { $set: { mustChangePassword: true } },
    );

    await migrations.insertOne({
      _id: migrationId,
      at: new Date(),
      modifiedCount: result.modifiedCount,
    });

    // eslint-disable-next-line no-console
    console.log(
      `[auth] Migration ${migrationId}: mustChangePassword=true for ${result.modifiedCount} admin(s)`,
    );
  }

  private async ensureSeedUsers() {
    const superAdminEmail = (
      this.config.get<string>('SEED_SUPER_ADMIN_EMAIL') ??
      'superadmin@trastbank.local'
    ).toLowerCase();

    const existing = await this.userModel.findOne({ email: superAdminEmail });
    if (existing) return;

    const superAdminPassword = this.config.get<string>(
      'SEED_SUPER_ADMIN_PASSWORD',
    );

    if (!superAdminPassword) {
      // eslint-disable-next-line no-console
      console.warn(
        'SEED_SUPER_ADMIN_PASSWORD не задан — используется пароль по умолчанию. Смените его после первого входа.',
      );
    }

    await this.userModel.create({
      email: superAdminEmail,
      passwordHash: await bcrypt.hash(
        superAdminPassword ?? 'SuperAdmin123!',
        10,
      ),
      role: UserRole.SUPER_ADMIN,
      // The built-in default password is public (it is in the source code),
      // so force a change on first login when it is used.
      mustChangePassword: !superAdminPassword,
    });
  }

  private maxFailedAttempts(): number {
    return Number(this.config.get<string>('MAX_FAILED_LOGIN_ATTEMPTS') ?? 5);
  }

  private lockoutMinutes(): number {
    return Number(this.config.get<string>('LOGIN_LOCKOUT_MINUTES') ?? 15);
  }

  private async registerFailedAttempt(user: UserDocument): Promise<void> {
    user.failedLoginAttempts = (user.failedLoginAttempts ?? 0) + 1;
    if (user.failedLoginAttempts >= this.maxFailedAttempts()) {
      user.lockedUntil = new Date(Date.now() + this.lockoutMinutes() * 60_000);
      user.failedLoginAttempts = 0;
    }
    await user.save();
  }

  async login(dto: LoginDto, actor?: AuditActorInput | null) {
    const email = dto.email.toLowerCase();
    const user = await this.userModel.findOne({ email }).exec();

    if (!user) {
      await bcrypt.compare(dto.password, DUMMY_PASSWORD_HASH);
      await this.auditService.log({
        action: 'auth.login_failed',
        resource: 'auth',
        summary: `Неудачный вход: ${email}`,
        meta: { email, reason: 'unknown_user' },
        actor: { ...actor, email },
      });
      throw new UnauthorizedException('Неверный email или пароль');
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      const minutesLeft = Math.ceil(
        (user.lockedUntil.getTime() - Date.now()) / 60_000,
      );
      await this.auditService.log({
        action: 'auth.login_failed',
        resource: 'auth',
        summary: `Вход заблокирован: ${user.email}`,
        meta: { email: user.email, reason: 'locked' },
        actor: {
          userId: user._id.toString(),
          email: user.email,
          role: user.role,
          ip: actor?.ip,
        },
      });
      throw new ForbiddenException(
        `Учётная запись временно заблокирована из-за неверных попыток входа. Повторите через ${minutesLeft} мин.`,
      );
    }

    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      await this.registerFailedAttempt(user);
      await this.auditService.log({
        action: 'auth.login_failed',
        resource: 'auth',
        summary: `Неудачный вход: ${user.email}`,
        meta: { email: user.email, reason: 'bad_password' },
        actor: {
          userId: user._id.toString(),
          email: user.email,
          role: user.role,
          ip: actor?.ip,
        },
      });
      throw new UnauthorizedException('Неверный email или пароль');
    }

    if (user.failedLoginAttempts > 0 || user.lockedUntil) {
      user.failedLoginAttempts = 0;
      user.lockedUntil = null;
      await user.save();
    }

    const mustChangePassword = resolveMustChangePassword(user);

    await this.auditService.log({
      action: 'auth.login_success',
      resource: 'auth',
      summary: `Вход: ${user.email}`,
      meta: { email: user.email },
      actor: {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
        ip: actor?.ip,
      },
    });

    return {
      accessToken: await this.signToken(user),
      user: {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        mustChangePassword,
      },
    };
  }

  private signToken(user: UserDocument): Promise<string> {
    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    };
    return this.jwtService.signAsync(payload);
  }

  async changePassword(
    userId: string,
    newPassword: string,
    actor?: AuditActorInput | null,
  ) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    user.mustChangePassword = false;
    // Invalidates every token issued before now (other sessions, stolen tokens).
    user.passwordChangedAt = new Date();
    await user.save();

    await this.auditService.log({
      action: 'auth.password_changed',
      resource: 'auth',
      summary: `Пароль изменён: ${user.email}`,
      actor: actor ?? {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
      },
    });

    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      mustChangePassword: false,
      // The caller's old token is now rejected — the client must switch to this one.
      accessToken: await this.signToken(user),
    };
  }

  /**
   * @param issuedAt JWT `iat` (seconds). Tokens issued before the last
   *                 password change are rejected.
   */
  async validateUserById(
    userId: string,
    issuedAt?: number,
  ): Promise<AuthUser | null> {
    const user = await this.userModel.findById(userId).exec();
    if (!user) return null;

    if (user.passwordChangedAt) {
      // iat has 1-second resolution; a token signed in the same second as
      // the change (i.e. the one returned by changePassword) stays valid.
      const changedAtSec = Math.floor(user.passwordChangedAt.getTime() / 1000);
      if (issuedAt === undefined || issuedAt < changedAtSec) return null;
    }

    return {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      mustChangePassword: resolveMustChangePassword(user),
    };
  }
}
