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
import { UserRole } from '../../common/enums/user-role.enum';
import { LoginDto } from './dto/login.dto';
import { UserDocument, UserEntity } from './schemas/user.schema';

export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
};

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectModel(UserEntity.name)
    private readonly userModel: Model<UserEntity>,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async onModuleInit() {
    await this.ensureSeedUsers();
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

  async login(dto: LoginDto) {
    const user = await this.userModel
      .findOne({ email: dto.email.toLowerCase() })
      .exec();

    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      const minutesLeft = Math.ceil(
        (user.lockedUntil.getTime() - Date.now()) / 60_000,
      );
      throw new ForbiddenException(
        `Учётная запись временно заблокирована из-за неверных попыток входа. Повторите через ${minutesLeft} мин.`,
      );
    }

    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      await this.registerFailedAttempt(user);
      throw new UnauthorizedException('Неверный email или пароль');
    }

    if (user.failedLoginAttempts > 0 || user.lockedUntil) {
      user.failedLoginAttempts = 0;
      user.lockedUntil = null;
      await user.save();
    }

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
      },
    };
  }

  async validateUserById(userId: string) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) return null;
    return {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    };
  }
}
