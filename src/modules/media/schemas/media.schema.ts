import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MediaDocument = HydratedDocument<MediaEntity>;

@Schema({ collection: 'media', timestamps: true })
export class MediaEntity {
  @Prop({ required: true })
  filename: string;

  @Prop({ required: true })
  mimeType: string;

  @Prop({ required: true, type: Buffer })
  data: Buffer;

  @Prop({ required: true })
  size: number;

  @Prop()
  uploadedBy?: string;
}

export const MediaSchema = SchemaFactory.createForClass(MediaEntity);
