import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { UserRole } from '../../../common/enums/user-role.enum';

export type AuditResource =
  'content' | 'media' | 'user' | 'auth' | 'application';

export type AuditLogDocument = HydratedDocument<AuditLogEntity>;

@Schema({ collection: 'audit_logs', timestamps: false })
export class AuditLogEntity {
  @Prop({ required: true, index: true })
  action: string;

  @Prop({
    required: true,
    enum: ['content', 'media', 'user', 'auth', 'application'],
  })
  resource: AuditResource;

  @Prop({ type: String, default: null })
  actorUserId: string | null;

  @Prop({ type: String, default: null, index: true })
  actorEmail: string | null;

  @Prop({ type: String, required: false, enum: Object.values(UserRole) })
  actorRole?: UserRole | null;

  @Prop({ required: true })
  summary: string;

  @Prop({ type: Object, default: {} })
  meta: Record<string, unknown>;

  @Prop({ type: String, default: null })
  ip: string | null;

  @Prop({ required: true, type: Date, index: true })
  createdAt: Date;
}

export const AuditLogSchema = SchemaFactory.createForClass(AuditLogEntity);

AuditLogSchema.index({ createdAt: -1 });
AuditLogSchema.index({ actorEmail: 1, createdAt: -1 });
AuditLogSchema.index({ action: 1, createdAt: -1 });
