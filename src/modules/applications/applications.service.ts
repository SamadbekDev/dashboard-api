import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { AuditActorInput, AuditService } from '../audit/audit.service';
import { ContentService } from '../content/content.service';
import { detectMedia, DOCX_MIME, PDF_MIME } from '../media/file-signature';
import {
  CreateApplicationDto,
  ListApplicationsQueryDto,
} from './dto/application.dto';
import {
  ApplicationStatus,
  JobApplicationEntity,
} from './schemas/job-application.schema';

/** Upper bound of an attached CV. */
export const APPLICATION_FILE_LIMIT = 5 * 1024 * 1024;

const ALLOWED_CV_MIMES = new Set([PDF_MIME, DOCX_MIME]);

/** A file name safe for Content-Disposition and lists. */
function safeFileName(name: string | undefined, ext: string): string {
  // multer decodes the header as latin1; browsers send UTF-8.
  const decoded = Buffer.from(name ?? '', 'latin1').toString('utf8');
  const base = decoded
    .replace(/\.[^.]*$/, '')
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ')
    .trim()
    .slice(0, 100);
  return `${base || 'resume'}${ext}`;
}

type VacancyLike = { id?: unknown; title?: { ru?: unknown } };

@Injectable()
export class ApplicationsService {
  private readonly logger = new Logger(ApplicationsService.name);

  constructor(
    @InjectModel(JobApplicationEntity.name)
    private readonly model: Model<JobApplicationEntity>,
    private readonly contentService: ContentService,
    private readonly auditService: AuditService,
  ) {}

  /** Title of a published vacancy, or null when it is unknown. */
  private async vacancyTitle(id: string): Promise<string | null> {
    try {
      const { content } = await this.contentService.getPublishedHome();
      const items = (content as { vacancies?: { items?: VacancyLike[] } })
        .vacancies?.items;
      const found = Array.isArray(items)
        ? items.find((v) => v?.id === id)
        : undefined;
      const title = found?.title?.ru;
      return typeof title === 'string' && title.trim() ? title.trim() : null;
    } catch {
      return null;
    }
  }

  async create(
    dto: CreateApplicationDto,
    file: Express.Multer.File | undefined,
    ip: string | null,
  ): Promise<{ ok: true }> {
    // Bot filled the hidden field: answer like a success, store nothing.
    if (dto.website?.trim()) {
      this.logger.warn(`Honeypot application dropped (ip ${ip ?? '-'})`);
      return { ok: true };
    }

    let stored: JobApplicationEntity['file'] = null;
    if (file && file.size > 0) {
      const detected = detectMedia(file.buffer);
      if (!detected || !ALLOWED_CV_MIMES.has(detected.mime)) {
        throw new BadRequestException(
          'Резюме можно прикрепить только в PDF или DOCX',
        );
      }
      stored = {
        name: safeFileName(file.originalname, detected.ext),
        mime: detected.mime,
        size: file.size,
        data: file.buffer,
      };
    }

    const vacancyId = dto.vacancyId?.trim() || null;
    const vacancyTitle = vacancyId ? await this.vacancyTitle(vacancyId) : null;

    await this.model.create({
      name: dto.name,
      phone: dto.phone,
      email: dto.email.toLowerCase(),
      message: dto.message,
      vacancyId: vacancyTitle ? vacancyId : null,
      vacancyTitle,
      file: stored,
      fileName: stored?.name ?? null,
      fileSize: stored?.size ?? null,
      status: 'new',
      ip,
      createdAt: new Date(),
    });
    return { ok: true };
  }

  async list(query: ListApplicationsQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const filter: Record<string, unknown> = query.status
      ? { status: query.status }
      : {};

    const [items, total, unread] = await Promise.all([
      this.model
        .find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean()
        .exec(),
      this.model.countDocuments(filter).exec(),
      this.model.countDocuments({ status: 'new' }).exec(),
    ]);

    return {
      items: items.map((doc) => ({
        id: String(doc._id),
        name: doc.name,
        phone: doc.phone,
        email: doc.email,
        message: doc.message,
        vacancyId: doc.vacancyId,
        vacancyTitle: doc.vacancyTitle,
        fileName: doc.fileName,
        fileSize: doc.fileSize,
        status: doc.status,
        createdAt: new Date(doc.createdAt).toISOString(),
      })),
      total,
      unread,
      page,
      limit,
    };
  }

  async getFile(id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('Резюме не найдено');
    // Hydrated (not lean) so that `data` is a real Buffer, not a BSON Binary.
    const doc = await this.model.findById(id).select('+file').exec();
    const file = doc?.file;
    if (!file?.data?.length) throw new NotFoundException('Файл не найден');
    return {
      name: file.name,
      mime: file.mime,
      buffer: Buffer.from(file.data),
    };
  }

  async setStatus(
    id: string,
    status: ApplicationStatus,
    actor: AuditActorInput,
  ) {
    if (!isValidObjectId(id)) throw new NotFoundException('Резюме не найдено');
    const doc = await this.model
      .findByIdAndUpdate(id, { status }, { returnDocument: 'after' })
      .lean()
      .exec();
    if (!doc) throw new NotFoundException('Резюме не найдено');
    await this.auditService.log({
      action: 'application.status',
      resource: 'application',
      summary: `Резюме «${doc.name}» → ${status}`,
      meta: { id, status },
      actor,
    });
    return { ok: true };
  }

  async remove(id: string, actor: AuditActorInput) {
    if (!isValidObjectId(id)) throw new NotFoundException('Резюме не найдено');
    const doc = await this.model.findByIdAndDelete(id).lean().exec();
    if (!doc) throw new NotFoundException('Резюме не найдено');
    await this.auditService.log({
      action: 'application.delete',
      resource: 'application',
      summary: `Удалено резюме «${doc.name}»`,
      meta: { id, email: doc.email },
      actor,
    });
    return { ok: true };
  }
}
