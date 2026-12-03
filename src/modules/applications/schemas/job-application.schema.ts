import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export const APPLICATION_STATUSES = ['new', 'viewed', 'archived'] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

/** CV attached by the candidate (PDF / DOCX, checked by magic bytes), kept inside the document. */
@Schema({ _id: false })
export class ApplicationFile {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  mime: string;

  @Prop({ required: true })
  size: number;

  @Prop({ type: Buffer, required: true })
  data: Buffer;
}

export const ApplicationFileSchema =
  SchemaFactory.createForClass(ApplicationFile);

export type JobApplicationDocument = HydratedDocument<JobApplicationEntity>;

/** A CV sent from the site's «Вакансии» form. */
@Schema({ collection: 'job_applications', timestamps: false })
export class JobApplicationEntity {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  message: string;

  /** CMS vacancy id the candidate responded to; empty — general CV. */
  @Prop({ type: String, default: null })
  vacancyId: string | null;

  /** Vacancy title at the time of sending (the vacancy may be removed later). */
  @Prop({ type: String, default: null })
  vacancyTitle: string | null;

  /** Never loaded in lists — only by the file download endpoint. */
  @Prop({ type: ApplicationFileSchema, default: null, select: false })
  file: ApplicationFile | null;

  /** File metadata for lists (without the bytes). */
  @Prop({ type: String, default: null })
  fileName: string | null;

  @Prop({ type: Number, default: null })
  fileSize: number | null;

  @Prop({
    required: true,
    enum: APPLICATION_STATUSES,
    default: 'new',
    index: true,
  })
  status: ApplicationStatus;

  @Prop({ type: String, default: null })
  ip: string | null;

  @Prop({ required: true, type: Date, index: true })
  createdAt: Date;
}

export const JobApplicationSchema =
  SchemaFactory.createForClass(JobApplicationEntity);

JobApplicationSchema.index({ status: 1, createdAt: -1 });
