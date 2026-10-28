import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type MediaDocument = HydratedDocument<MediaEntity>;

@Schema({ collection: 'media', timestamps: true })
export class MediaEntity {
  @Prop({ required: true, unique: true, index: true })
  filename: string;

  @Prop({ required: true })
  mimeType: string;

  @Prop({ required: true })
  url: string;

  @Prop({ required: true })
  size: number;

  /** GridFS file id — binary lives in MongoDB, not on disk */
  @Prop({ type: Types.ObjectId })
  gridFsId?: Types.ObjectId;

  @Prop()
  uploadedBy?: string;
}

export const MediaSchema = SchemaFactory.createForClass(MediaEntity);
