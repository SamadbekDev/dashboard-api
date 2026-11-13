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
]);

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
        'Разрешены только изображения: jpeg, png, webp, gif, svg',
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
  @Get('file/:filename')
  async getLocalFile(
    @Param('filename') filename: string,
    @Res() res: Response,
  ) {
    const file = await this.mediaService.readFromMongo(filename);
    res.setHeader('Content-Type', file.mimeType);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(file.buffer);
  }

  @Get(':id')
  async getFile(@Param('id') id: string, @Res() res: Response) {
    try {
      const result = await this.mediaService.getById(id);
      if (result.kind === 'buffer') {
        res.setHeader('Content-Type', result.mimeType);
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.send(result.buffer);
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
