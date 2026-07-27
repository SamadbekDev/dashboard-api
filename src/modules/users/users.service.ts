import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { UserRole } from '../../common/enums/user-role.enum';
import { UserDocument, UserEntity } from '../auth/schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(UserEntity.name)
    private readonly userModel: Model<UserEntity>,
  ) {}

  async createAdmin(dto: CreateUserDto) {
    const existing = await this.userModel
      .findOne({ email: dto.email.toLowerCase() })
      .exec();
    if (existing) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    const user = await this.userModel.create({
      email: dto.email.toLowerCase(),
      passwordHash: await bcrypt.hash(dto.password, 10),
      role: UserRole.ADMIN,
      mustChangePassword: true,
    });

    return this.toSafeUser(user);
  }

  async findAll() {
    const users = await this.userModel.find().exec();
    return users.map((user) => this.toSafeUser(user));
  }

  async deleteById(id: string, currentUserId: string) {
    if (id === currentUserId) {
      throw new BadRequestException(
        'Нельзя удалить свою собственную учётную запись',
      );
    }

    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    if (user.role === UserRole.SUPER_ADMIN) {
      const superAdminCount = await this.userModel.countDocuments({
        role: UserRole.SUPER_ADMIN,
      });
      if (superAdminCount <= 1) {
        throw new ForbiddenException('Нельзя удалить последнего super_admin');
      }
    }

    await this.userModel.deleteOne({ _id: id }).exec();
    return { id };
  }

  private toSafeUser(user: UserDocument) {
    const mustChangePassword =
      user.role === UserRole.ADMIN
        ? user.mustChangePassword !== false
        : user.mustChangePassword === true;

    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      mustChangePassword,
    };
  }
}
