import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AppExceptionFilter } from './common/filters/app-exception.filter';
import {
  perEmailTracker,
  skipUnlessPerEmail,
} from './common/throttling/per-email-throttle';
import { validateEnv } from './config/env.validation';
import { ApplicationsModule } from './modules/applications/applications.module';
import { AuditModule } from './modules/audit/audit.module';
import { AuthModule } from './modules/auth/auth.module';
import { CalculatorModule } from './modules/calculator/calculator.module';
import { ContentModule } from './modules/content/content.module';
import { HealthModule } from './modules/health/health.module';
import { MediaModule } from './modules/media/media.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validate: validateEnv,
      // Tests must be hermetic: a developer's local .env must not leak into them.
      ignoreEnvFile: process.env.NODE_ENV === 'test',
    }),
    ThrottlerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        // Per source IP, applies to every route (override with @Throttle).
        {
          name: 'default',
          ttl: Number(config.get<string>('THROTTLE_TTL_MS') ?? 60_000),
          limit: Number(config.get<string>('THROTTLE_LIMIT') ?? 60),
        },
        // Per submitted email, only on handlers marked with @PerEmailThrottle().
        {
          name: 'perEmail',
          ttl: 60_000,
          limit: Number(config.get<string>('LOGIN_RATE_LIMIT_EMAIL') ?? 5),
          getTracker: perEmailTracker,
          skipIf: skipUnlessPerEmail,
        },
      ],
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri:
          config.get<string>('MONGODB_URI') ??
          'mongodb://127.0.0.1:27017/trastbank-cms',
      }),
    }),
    AuthModule,
    UsersModule,
    ContentModule,
    MediaModule,
    HealthModule,
    AuditModule,
    ApplicationsModule,
    CalculatorModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_FILTER, useClass: AppExceptionFilter },
  ],
})
export class AppModule {}
