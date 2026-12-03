import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ContentKind = 'draft' | 'published';

export type SiteContentDocument = HydratedDocument<SiteContentEntity>;

@Schema({ collection: 'site_content', timestamps: false })
export class SiteContentEntity {
  @Prop({ required: true, enum: ['draft', 'published'], unique: true })
  kind: ContentKind;

  @Prop({ required: true, type: Date })
  updatedAt: Date;

  @Prop({ required: true })
  updatedBy: string;

  @Prop({ required: true, type: Object })
  content: Record<string, unknown>;

  /** One-time data migrations already applied to this document. */
  @Prop({ type: [String], default: [] })
  migrations: string[];
}

export const SiteContentSchema =
  SchemaFactory.createForClass(SiteContentEntity);
