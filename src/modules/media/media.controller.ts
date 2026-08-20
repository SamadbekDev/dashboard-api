import {
  Controller,
  Get,
  Param,
  Post,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { memoryStorage } from 'multer';
import {
  AuthUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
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
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  upload(
    @UploadedFile() file: Express.Multer.File | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    if (!file) {
      throw new BadRequestException('Файл обязателен (поле file)');
    }
    if (!ALLOWED_MIME.has(file.mimetype)) {
      throw new BadRequestException(
        'Разрешены только изображения: jpeg, png, webp, gif, svg',
      );
    }
    return this.mediaService.upload(file, 'website', true);
  }

  @Get(':id')
  async getFile(@Param('id') id: string, @Res() res: Response) {
    try {
      const fileDetails = await this.mediaService.getById(id);
      if (!fileDetails) {
        throw new NotFoundException('Media not found');
      }
      res.redirect(fileDetails.url);
    } catch (error) {
      if (error instanceof NotFoundException) {
        res.status(404).send('Media not found');
      } else {
        res.status(500).send('Error retrieving file');
      }
    }
  }
}
