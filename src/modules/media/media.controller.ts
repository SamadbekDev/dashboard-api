import {
  BadRequestException,
  Controller,
  Get,
  Logger,
  Param,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { SkipThrottle } from '@nestjs/throttler';
import { Request, Response } from 'express';
import { memoryStorage } from 'multer';
import { pipeline } from 'stream';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { actorFromUser } from '../audit/audit-actor.util';
import { isDocumentMime, PDF_MIME } from './file-signature';
import { parseRange } from './http-range';
import { MediaService, StoredFile } from './media.service';

/** Does `If-None-Match` contain this (strong) entity tag? */
function etagMatches(header: string | undefined, etag: string): boolean {
  if (!header) return false;
  return header
    .split(',')
    .map((tag) => tag.trim().replace(/^W\//, ''))
    .some((tag) => tag === '*' || tag === etag);
}

@Controller('api/media')
export class MediaController {
  private readonly logger = new Logger(MediaController.name);

  constructor(private readonly mediaService: MediaService) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      // Hero / 3D renders often exceed 5MB; keep under typical reverse-proxy caps
      limits: { fileSize: 20 * 1024 * 1024, files: 1, fields: 5 },
    }),
  )
  upload(
    @UploadedFile() file: Express.Multer.File | undefined,
    @CurrentUser() user: AuthUser,
    @Req() req: Request,
  ) {
    if (!file) {
      throw new BadRequestException('Файл обязателен (поле file)');
    }
    // The type is verified from the file's bytes inside the service.
    return this.mediaService.upload(
      file,
      'website',
      true,
      actorFromUser(user, req),
    );
  }

  /** Serve binary from MongoDB GridFS (legacy path kept for old URLs) */
  // Public immutable files: one page loads dozens of them (plus video byte ranges),
  // so the global 60/min limit would answer 429 to ordinary visitors.
  @SkipThrottle()
  @Get('file/:filename')
  async getLocalFile(
    @Param('filename') filename: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const file = await this.mediaService.getByFilename(filename);
    this.sendFile(req, res, file);
  }

  @SkipThrottle()
  @Get(':id')
  async getFile(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const result = await this.mediaService.getById(id);
    if (result.kind === 'redirect') {
      res.redirect(result.url);
      return;
    }
    this.sendFile(req, res, result.file);
  }

  /**
   * Streams a stored file, honouring HTTP Range requests: Safari/iOS only play a
   * <video> when the server answers byte ranges with 206 Partial Content.
   * Files are immutable (random id per upload), hence the strong ETag + 1y cache.
   */
  private sendFile(req: Request, res: Response, file: StoredFile) {
    const etag = `"${file.filename}"`;
    res.setHeader('Content-Type', file.mimeType);
    // Word / Excel are downloaded; PDFs open in the browser's viewer.
    const office = isDocumentMime(file.mimeType) && file.mimeType !== PDF_MIME;
    res.setHeader(
      'Content-Disposition',
      `${office ? 'attachment' : 'inline'}; filename="${file.filename}"`,
    );
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('ETag', etag);
    res.setHeader('Accept-Ranges', 'bytes');
    // Uploads are verified, but if a bad file ever got in (e.g. an old SVG),
    // this keeps it inert when opened directly instead of embedded in <img>.
    // `sandbox` is left out for PDFs only: browsers refuse to run their PDF
    // viewer in a sandboxed document.
    res.setHeader(
      'Content-Security-Policy',
      file.mimeType === PDF_MIME
        ? "default-src 'none'; img-src data:; style-src 'unsafe-inline'"
        : "default-src 'none'; img-src data:; media-src 'self'; style-src 'unsafe-inline'; sandbox",
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (etagMatches(req.headers['if-none-match'], etag)) {
      res.status(304).end();
      return;
    }

    const range = parseRange(req.headers.range, file.size);
    if (range === 'unsatisfiable') {
      res.status(416).setHeader('Content-Range', `bytes */${file.size}`);
      res.end();
      return;
    }

    if (range) {
      res.status(206);
      res.setHeader(
        'Content-Range',
        `bytes ${range.start}-${range.end}/${file.size}`,
      );
      res.setHeader('Content-Length', String(range.end - range.start + 1));
    } else {
      res.setHeader('Content-Length', String(file.size));
    }

    if (req.method === 'HEAD' || file.size === 0) {
      res.end();
      return;
    }

    pipeline(
      this.mediaService.openStream(file, range ?? undefined),
      res,
      (error) => {
        // Client disconnects (seeking in a video) are normal; anything else is not.
        if (
          error &&
          (error as NodeJS.ErrnoException).code !== 'ERR_STREAM_PREMATURE_CLOSE'
        ) {
          this.logger.warn(
            `Streaming ${file.filename} failed: ${error.message}`,
          );
        }
      },
    );
  }
}
