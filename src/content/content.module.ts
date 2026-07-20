import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ContentController } from './content.controller';
import { ContentService } from './content.service';
import {
  SiteContentEntity,
  SiteContentSchema,
} from './schemas/site-content.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SiteContentEntity.name, schema: SiteContentSchema },
    ]),
  ],
  controllers: [ContentController],
  providers: [ContentService],
})
export class ContentModule {}
