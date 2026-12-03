import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuditModule } from '../audit/audit.module';
import { ContentModule } from '../content/content.module';
import { ApplicationsController } from './applications.controller';
import { ApplicationsService } from './applications.service';
import {
  JobApplicationEntity,
  JobApplicationSchema,
} from './schemas/job-application.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: JobApplicationEntity.name, schema: JobApplicationSchema },
    ]),
    AuditModule,
    ContentModule,
  ],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
})
export class ApplicationsModule {}
