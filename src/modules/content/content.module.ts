import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuditModule } from '../audit/audit.module';
import { ContentController } from './content.controller';
import { ContentRepository } from './content.repository';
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
    AuditModule,
  ],
  controllers: [ContentController],
  providers: [ContentRepository, ContentService],
  exports: [ContentService],
})
export class ContentModule {}
