import { Injectable, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { UserRole } from '../../common/enums/user-role.enum';
import { LoginDto } from './dto/login.dto';
import { UserEntity } from './schemas/user.schema';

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
    const count = await this.userModel.countDocuments();
    if (count > 0) return;

    const makerEmail =
      this.config.get<string>('SEED_CONTENT_MAKER_EMAIL') ??
      'content_maker@example.com';
    const makerPassword =
      this.config.get<string>('SEED_CONTENT_MAKER_PASSWORD') ??
      'ContentMaker123!';
    const publisherEmail =
      this.config.get<string>('SEED_PUBLISHER_EMAIL') ??
      'publisher@example.com';
    const publisherPassword =
      this.config.get<string>('SEED_PUBLISHER_PASSWORD') ?? 'Publisher123!';

    await this.userModel.insertMany([
      {
        email: makerEmail.toLowerCase(),
        passwordHash: await bcrypt.hash(makerPassword, 10),
        role: UserRole.CONTENT_MAKER,
      },
      {
        email: publisherEmail.toLowerCase(),
        passwordHash: await bcrypt.hash(publisherPassword, 10),
        role: UserRole.PUBLISHER,
      },
    ]);
  }

  async login(dto: LoginDto) {
    const user = await this.userModel
      .findOne({ email: dto.email.toLowerCase() })
      .exec();

    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Неверный email или пароль');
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
