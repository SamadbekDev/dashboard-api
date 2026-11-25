import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AuthUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/enums/user-role.enum';
import { PASSWORD_PATTERN } from '../../common/validation/strong-password.decorator';
import { isProduction } from '../../config/app-config';
import { AuditActorInput, AuditService } from '../audit/audit.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { LoginDto } from './dto/login.dto';
import { PasswordService } from './password.service';
import { UserDocument, UserEntity } from './schemas/user.schema';
import { mustChangePassword } from './user-flags';

export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
};

const INVALID_CREDENTIALS = 'Неверный email или пароль';
/** Only ever used outside production, and the account must change it on first login. */
const DEV_SEED_PASSWORD = 'ChangeMe123!';

@Injectable()
export class AuthService implements OnModuleInit {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectModel(UserEntity.name)
    private readonly userModel: Model<UserEntity>,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly auditService: AuditService,
    private readonly passwords: PasswordService,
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
    if (await migrations.findOne({ _id: migrationId })) return;

    const result = await this.userModel.updateMany(
      { role: UserRole.ADMIN },
      { $set: { mustChangePassword: true } },
    );

    await migrations.insertOne({
      _id: migrationId,
      at: new Date(),
      modifiedCount: result.modifiedCount,
    });

    this.logger.log(
      `Migration ${migrationId}: mustChangePassword=true for ${result.modifiedCount} admin(s)`,
    );
  }

  /**
   * Creates the first super admin on an empty system. It is keyed on "no super
   * admin exists" rather than on the email, so deleting the default account
   * never resurrects it with a well-known password on the next restart.
   */
  private async ensureSeedUsers() {
    if (await this.userModel.exists({ role: UserRole.SUPER_ADMIN })) return;

    const email = (
      this.config.get<string>('SEED_SUPER_ADMIN_EMAIL')?.trim() ||
      'superadmin@trastbank.local'
    ).toLowerCase();
    let password = this.config.get<string>('SEED_SUPER_ADMIN_PASSWORD')?.trim();

    if (!password) {
      if (isProduction(this.config)) {
        throw new Error(
          'SEED_SUPER_ADMIN_PASSWORD is required to create the first super admin in production',
        );
      }
      this.logger.warn(
        `SEED_SUPER_ADMIN_PASSWORD is not set — creating ${email} with the development password.`,
      );
      password = DEV_SEED_PASSWORD;
    } else if (isProduction(this.config) && !PASSWORD_PATTERN.test(password)) {
      throw new Error(
        'SEED_SUPER_ADMIN_PASSWORD must be at least 8 characters with a letter and a digit',
      );
    }

    await this.userModel.create({
      email,
      passwordHash: await this.passwords.hash(password),
      role: UserRole.SUPER_ADMIN,
      // The seed password lives in env files / docs — it must not stay in use.
      mustChangePassword: true,
    });
    this.logger.log(`Created initial super admin ${email}`);
  }

  private maxFailedAttempts(): number {
    return Number(this.config.get<string>('MAX_FAILED_LOGIN_ATTEMPTS') ?? 5);
  }

  private lockoutMinutes(): number {
    return Number(this.config.get<string>('LOGIN_LOCKOUT_MINUTES') ?? 15);
  }

  /**
   * Atomic: a read-modify-write on the document would let parallel guesses
   * overwrite each other's counter and never reach the lockout threshold.
   */
  private async registerFailedAttempt(userId: Types.ObjectId): Promise<void> {
    const updated = await this.userModel
      .findOneAndUpdate(
        { _id: userId },
        { $inc: { failedLoginAttempts: 1 } },
        { returnDocument: 'after' },
      )
      .exec();

    const max = this.maxFailedAttempts();
    if (updated && updated.failedLoginAttempts >= max) {
      await this.userModel
        .updateOne(
          { _id: userId, failedLoginAttempts: { $gte: max } },
          {
            $set: {
              lockedUntil: new Date(
                Date.now() + this.lockoutMinutes() * 60_000,
              ),
              failedLoginAttempts: 0,
            },
          },
        )
        .exec();
    }
  }

  private auditActor(
    user: Pick<UserDocument, 'email' | 'role'> & { _id: Types.ObjectId },
    actor?: AuditActorInput | null,
  ): AuditActorInput {
    return {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      ip: actor?.ip,
    };
  }

  private auditLoginFailure(
    email: string,
    reason: 'unknown_user' | 'locked' | 'bad_password',
    actor: AuditActorInput | null | undefined,
    user?: UserDocument,
  ) {
    const summary =
      reason === 'locked'
        ? `Вход заблокирован: ${email}`
        : `Неудачный вход: ${email}`;
    return this.auditService.log({
      action: 'auth.login_failed',
      resource: 'auth',
      summary,
      meta: { email, reason },
      actor: user ? this.auditActor(user, actor) : { ...actor, email },
    });
  }

  async login(dto: LoginDto, actor?: AuditActorInput | null) {
    const email = dto.email.trim().toLowerCase();
    const user = await this.userModel.findOne({ email }).exec();

    if (!user) {
      await this.passwords.compareAgainstDummy(dto.password);
      await this.auditLoginFailure(email, 'unknown_user', actor);
      throw new UnauthorizedException(INVALID_CREDENTIALS);
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      const minutesLeft = Math.ceil(
        (user.lockedUntil.getTime() - Date.now()) / 60_000,
      );
      await this.auditLoginFailure(user.email, 'locked', actor, user);
      throw new ForbiddenException(
        `Учётная запись временно заблокирована из-за неверных попыток входа. Повторите через ${minutesLeft} мин.`,
      );
    }

    const ok = await this.passwords.compare(dto.password, user.passwordHash);
    if (!ok) {
      await this.registerFailedAttempt(user._id);
      await this.auditLoginFailure(user.email, 'bad_password', actor, user);
      throw new UnauthorizedException(INVALID_CREDENTIALS);
    }

    const set: Record<string, unknown> = {};
    if (user.failedLoginAttempts > 0 || user.lockedUntil) {
      set.failedLoginAttempts = 0;
      set.lockedUntil = null;
    }
    // Old hashes were made with a lower cost factor — upgrade them while we
    // have the plaintext.
    if (this.passwords.needsRehash(user.passwordHash)) {
      set.passwordHash = await this.passwords.hash(dto.password);
    }
    if (Object.keys(set).length > 0) {
      await this.userModel.updateOne({ _id: user._id }, { $set: set }).exec();
    }

    await this.auditService.log({
      action: 'auth.login_success',
      resource: 'auth',
      summary: `Вход: ${user.email}`,
      meta: { email: user.email },
      actor: this.auditActor(user, actor),
    });

    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    return {
      accessToken: await this.jwtService.signAsync(payload),
      user: {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        mustChangePassword: mustChangePassword(user),
      },
    };
  }

  async changePassword(
    userId: string,
    dto: Pick<ChangePasswordDto, 'newPassword' | 'currentPassword'>,
    actor?: AuditActorInput | null,
  ) {
    const user = Types.ObjectId.isValid(userId)
      ? await this.userModel.findById(userId).exec()
      : null;
    if (!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }

    // A stolen token must not be enough to take over the account, so the old
    // password is required — except for the forced first change, where the
    // user has just authenticated with the temporary password.
    if (dto.currentPassword === undefined) {
      if (!mustChangePassword(user)) {
        throw new BadRequestException('Укажите текущий пароль');
      }
    } else if (
      !(await this.passwords.compare(dto.currentPassword, user.passwordHash))
    ) {
      // Counts towards the lockout, otherwise a stolen token could be used to
      // brute-force the current password.
      await this.registerFailedAttempt(user._id);
      throw new BadRequestException('Текущий пароль указан неверно');
    }

    if (await this.passwords.compare(dto.newPassword, user.passwordHash)) {
      throw new BadRequestException(
        'Новый пароль должен отличаться от текущего',
      );
    }

    await this.userModel
      .updateOne(
        { _id: user._id },
        {
          $set: {
            passwordHash: await this.passwords.hash(dto.newPassword),
            mustChangePassword: false,
            failedLoginAttempts: 0,
            lockedUntil: null,
          },
        },
      )
      .exec();

    await this.auditService.log({
      action: 'auth.password_changed',
      resource: 'auth',
      summary: `Пароль изменён: ${user.email}`,
      actor: actor ?? this.auditActor(user),
    });

    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      mustChangePassword: false,
    };
  }

  async validateUserById(userId: string): Promise<AuthUser | null> {
    if (!Types.ObjectId.isValid(userId)) return null;
    const user = await this.userModel
      .findById(userId)
      .select('email role mustChangePassword')
      .lean()
      .exec();
    if (!user) return null;
    return {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      mustChangePassword: mustChangePassword(user),
    };
  }
}
