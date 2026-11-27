import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { json, urlencoded } from 'express';
import { AppModule } from './app.module';
import { setupSwagger, SWAGGER_PATH } from './swagger';

/**
 * Which proxies may set X-Forwarded-For. Without this, behind nginx every
 * request has the proxy's IP, so the rate limiter treats all visitors as one
 * client. Default: only private-network proxies (Docker, LAN) are trusted.
 * Accepts anything Express accepts: "false", "true", a hop count, or a
 * comma-separated list of IPs / subnets / named ranges.
 */
function parseTrustProxy(raw: string | undefined): boolean | number | string {
  const value = raw?.trim() || 'loopback,linklocal,uniquelocal';
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (/^\d+$/.test(value)) return Number(value);
  return value;
}

async function bootstrap() {
  // Disable default body parser so we can raise the limit (default ~100kb
  // breaks draft save / media flows with large CMS payloads).
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
  });
  const config = app.get(ConfigService);

  app.set('trust proxy', parseTrustProxy(config.get<string>('TRUST_PROXY')));

  const bodyLimit = config.get<string>('BODY_LIMIT')?.trim() || '25mb';

  app.use(json({ limit: bodyLimit }));
  app.use(urlencoded({ extended: true, limit: bodyLimit }));

  const corsOrigins = (
    config.get<string>('CORS_ORIGINS') ??
    'http://localhost:3000,http://localhost:3001,http://localhost:3002,http://localhost:3003,https://cms-test.example.com,https://landing-test.example.com'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({
    origin: corsOrigins,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const swaggerEnabled = setupSwagger(app, config);

  const port = Number(config.get<string>('PORT') ?? 4000);
  await app.listen(port);
  console.log(`dashboard-backend listening on http://localhost:${port}`);
  if (swaggerEnabled) {
    console.log(`Swagger UI: http://localhost:${port}/${SWAGGER_PATH}`);
  }
}

bootstrap();
