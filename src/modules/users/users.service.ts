import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserRole } from '../../common/enums/user-role.enum';
import { AuditActorInput, AuditService } from '../audit/audit.service';
import { PasswordService } from '../auth/password.service';
import { UserEntity } from '../auth/schemas/user.schema';
import { mustChangePassword } from '../auth/user-flags';
import { CreateUserDto } from './dto/create-user.dto';

const DUPLICATE_KEY_ERROR = 11000;
const EMAIL_EXISTS = 'Пользователь с таким email уже существует';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(UserEntity.name)
    private readonly userModel: Model<UserEntity>,
    private readonly auditService: AuditService,
    private readonly passwords: PasswordService,
  ) {}

  async createAdmin(dto: CreateUserDto, actor?: AuditActorInput | null) {
    const email = dto.email.trim().toLowerCase();
    if (await this.userModel.exists({ email })) {
      throw new ConflictException(EMAIL_EXISTS);
    }

    let user;
    try {
      user = await this.userModel.create({
        email,
        passwordHash: await this.passwords.hash(dto.password),
        role: UserRole.ADMIN,
        mustChangePassword: true,
      });
    } catch (error) {
      // Two simultaneous requests can both pass the check above; the unique
      // index is what actually guarantees there is a single account.
      if ((error as { code?: number }).code === DUPLICATE_KEY_ERROR) {
        throw new ConflictException(EMAIL_EXISTS);
      }
      throw error;
    }

    const safe = this.toSafeUser(user);
    await this.auditService.log({
      action: 'user.created',
      resource: 'user',
      summary: `Создан админ: ${safe.email}`,
      meta: { targetUserId: safe.id, targetEmail: safe.email },
      actor,
    });
    return safe;
  }

  async findAll() {
    const users = await this.userModel
      .find()
      .select('email role mustChangePassword')
      .sort({ createdAt: 1 })
      .lean()
      .exec();
    return users.map((user) => this.toSafeUser(user));
  }

  async deleteById(
    id: string,
    currentUserId: string,
    actor?: AuditActorInput | null,
  ) {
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

    const targetEmail = user.email;
    const targetRole = user.role;
    await this.userModel.deleteOne({ _id: id }).exec();

    await this.auditService.log({
      action: 'user.deleted',
      resource: 'user',
      summary: `Удалён пользователь: ${targetEmail}`,
      meta: {
        targetUserId: id,
        targetEmail,
        targetRole,
      },
      actor,
    });

    return { id };
  }

  private toSafeUser(user: {
    _id: { toString(): string };
    email: string;
    role: UserRole;
    mustChangePassword?: boolean | null;
  }) {
    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      mustChangePassword: mustChangePassword(user),
    };
  }
}
