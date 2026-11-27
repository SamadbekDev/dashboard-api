import {
  Controller,
  Get,
  Param,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  BadRequestException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiExcludeEndpoint,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { SkipThrottle } from '@nestjs/throttler';
import { Request, Response } from 'express';
import { memoryStorage } from 'multer';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { actorFromUser } from '../audit/audit-actor.util';
import { parseByteRange } from './http-range.util';
import { MediaService, StoredFile } from './media.service';

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
  // short looping banner videos (e.g. the home hero)
  'video/mp4',
  'video/webm',
]);

/**
 * Uploaded files are served from the API origin. An SVG opened directly
 * would run its embedded <script> there; a sandboxing CSP blocks that while
 * <img>/<video> embedding on the landing keeps working.
 */
const MEDIA_CSP = "default-src 'none'; style-src 'unsafe-inline'; sandbox";

@ApiTags('Media')
@Controller('api/media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  /**
   * Streams a stored file from GridFS, honouring HTTP Range requests:
   * Safari/iOS only play a <video> when the server answers byte ranges with
   * 206 Partial Content. Only the requested bytes are read from MongoDB.
   */
  private sendStoredFile(req: Request, res: Response, file: StoredFile) {
    res.setHeader('Content-Type', file.mimeType);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', MEDIA_CSP);

    const range = parseByteRange(req.headers.range, file.length);
    if (range === 'unsatisfiable') {
      res.status(416).setHeader('Content-Range', `bytes */${file.length}`);
      res.end();
      return;
    }

    if (range) {
      res.status(206);
      res.setHeader(
        'Content-Range',
        `bytes ${range.start}-${range.end}/${file.length}`,
      );
      res.setHeader('Content-Length', String(range.end - range.start + 1));
    } else {
      res.setHeader('Content-Length', String(file.length));
    }

    if (req.method === 'HEAD' || file.length === 0) {
      res.end();
      return;
    }

    const stream = this.mediaService.openStream(file, range ?? undefined);
    stream.on('error', (error) => {
      this.logger.error(`GridFS stream failed: ${error.message}`);
      // Headers are already out — the only honest signal left is to abort.
      res.destroy(error);
    });
    // Stop reading from MongoDB when the client goes away (seeking video).
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  }

  private readonly logger = new Logger(MediaController.name);

  @Post('upload')
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Загрузить файл (до 20 МБ: jpeg, png, webp, gif, svg, mp4, webm) → { id, url }',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      // Hero / 3D renders often exceed 5MB; keep under typical reverse-proxy caps
      limits: { fileSize: 20 * 1024 * 1024 },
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
    if (!ALLOWED_MIME.has(file.mimetype)) {
      throw new BadRequestException(
        'Разрешены только изображения (jpeg, png, webp, gif, svg) и видео (mp4, webm)',
      );
    }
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
  @ApiExcludeEndpoint()
  async getLocalFile(
    @Param('filename') filename: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const file = await this.mediaService.findStoredFile(filename);
    this.sendStoredFile(req, res, file);
  }

  @SkipThrottle()
  @Get(':id')
  @ApiOperation({ summary: 'Отдать файл (поддерживает HTTP Range для видео)' })
  async getFile(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    try {
      const result = await this.mediaService.getById(id);
      if (result.kind === 'file') {
        this.sendStoredFile(req, res, result.file);
        return;
      }
      res.redirect(result.url);
    } catch (error) {
      if (error instanceof NotFoundException) {
        res.status(404).send('Media not found');
      } else {
        this.logger.error(
          `Failed to resolve media ${id}`,
          error instanceof Error ? error.stack : String(error),
        );
        res.status(500).send('Error retrieving file');
      }
    }
  }
}
