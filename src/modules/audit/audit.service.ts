import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserRole } from '../../common/enums/user-role.enum';
import { ListAuditQueryDto } from './dto/list-audit-query.dto';
import {
  AuditLogEntity,
  AuditResource,
} from './schemas/audit-log.schema';

export type AuditActorInput = {
  userId?: string | null;
  email?: string | null;
  role?: UserRole | null;
  ip?: string | null;
};

export type AuditLogInput = {
  action: string;
  resource: AuditResource;
  summary: string;
  meta?: Record<string, unknown>;
  actor?: AuditActorInput | null;
};

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(
    @InjectModel(AuditLogEntity.name)
    private readonly auditModel: Model<AuditLogEntity>,
  ) {}

  /** Never throws — audit must not break the primary operation. */
  async log(input: AuditLogInput): Promise<void> {
    try {
      await this.auditModel.create({
        action: input.action,
        resource: input.resource,
        actorUserId: input.actor?.userId ?? null,
        actorEmail: input.actor?.email?.toLowerCase() ?? null,
        actorRole: input.actor?.role ?? null,
        summary: input.summary,
        meta: input.meta ?? {},
        ip: input.actor?.ip ?? null,
        createdAt: new Date(),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Failed to write audit log: ${message}`);
    }
  }

  async list(query: ListAuditQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const filter: Record<string, unknown> = {};

    if (query.action?.trim()) {
      filter.action = query.action.trim();
    }
    if (query.actor?.trim()) {
      filter.actorEmail = {
        $regex: query.actor.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        $options: 'i',
      };
    }
    if (query.from || query.to) {
      const createdAt: Record<string, Date> = {};
      if (query.from) {
        createdAt.$gte = new Date(query.from);
      }
      if (query.to) {
        createdAt.$lte = new Date(query.to);
      }
      filter.createdAt = createdAt;
    }

    const [items, total] = await Promise.all([
      this.auditModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean()
        .exec(),
      this.auditModel.countDocuments(filter).exec(),
    ]);

    return {
      items: items.map((doc) => ({
        id: String(doc._id),
        action: doc.action,
        resource: doc.resource,
        actorUserId: doc.actorUserId,
        actorEmail: doc.actorEmail,
        actorRole: doc.actorRole,
        summary: doc.summary,
        meta: doc.meta ?? {},
        ip: doc.ip,
        createdAt: new Date(doc.createdAt).toISOString(),
      })),
      total,
      page,
      limit,
    };
  }
}
