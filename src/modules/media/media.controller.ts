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
  NotFoundException,
} from '@nestjs/common';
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
import { MediaService } from './media.service';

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
 * Sends a stored file, honouring HTTP Range requests: Safari/iOS only play a <video>
 * when the server answers byte ranges with 206 Partial Content.
 */
function sendBuffer(
  req: Request,
  res: Response,
  buffer: Buffer,
  mimeType: string,
) {
  res.setHeader('Content-Type', mimeType);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Accept-Ranges', 'bytes');
  const size = buffer.length;
  const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (!match || (!match[1] && !match[2])) {
    res.send(buffer);
    return;
  }
  let start: number;
  let end: number;
  if (match[1]) {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  } else {
    // suffix range: the last N bytes
    start = Math.max(size - Number(match[2]), 0);
    end = size - 1;
  }
  if (start >= size || start > end) {
    res.status(416).setHeader('Content-Range', `bytes */${size}`);
    res.end();
    return;
  }
  res.status(206);
  res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
  res.setHeader('Content-Length', String(end - start + 1));
  res.end(buffer.subarray(start, end + 1));
}

@Controller('api/media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('upload')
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
  async getLocalFile(
    @Param('filename') filename: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const file = await this.mediaService.readFromMongo(filename);
    sendBuffer(req, res, file.buffer, file.mimeType);
  }

  @SkipThrottle()
  @Get(':id')
  async getFile(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    try {
      const result = await this.mediaService.getById(id);
      if (result.kind === 'buffer') {
        sendBuffer(req, res, result.buffer, result.mimeType);
        return;
      }
      res.redirect(result.url);
    } catch (error) {
      if (error instanceof NotFoundException) {
        res.status(404).send('Media not found');
      } else {
        res.status(500).send('Error retrieving file');
      }
    }
  }
}
