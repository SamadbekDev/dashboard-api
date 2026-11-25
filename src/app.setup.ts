import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { json, urlencoded } from 'express';
import helmet from 'helmet';
import { isProduction, parseCsv, parseTrustProxy } from './config/app-config';

/** Default CORS origins for local development only. */
const DEV_CORS_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'http://localhost:3003',
];

/** JSON limit for every route except the CMS draft save. */
const DEFAULT_BODY_LIMIT = '256kb';

/**
 * Shared bootstrap configuration. Used by `main.ts` and by the e2e tests so
 * that tests exercise exactly the same middleware and validation as production.
 *
 * The app must be created with `{ bodyParser: false }` — body parsers are
 * registered here so that the large limit applies only to the draft endpoint.
 */
export function configureApp(app: NestExpressApplication): void {
  const config = app.get(ConfigService);

  // Behind nginx / a load balancer `req.ip` is the proxy unless this is set,
  // which breaks rate limiting and audit IPs. Never trust X-Forwarded-For blindly.
  const trustProxy = parseTrustProxy(config.get<string>('TRUST_PROXY'));
  if (trustProxy !== undefined) {
    app.set('trust proxy', trustProxy);
  }

  app.use(
    helmet({
      // The landing page (another origin) embeds images/videos from /api/media/*.
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  // A CMS draft can be several MB; every other endpoint only needs a few KB, so
  // the large limit is scoped to the draft route (body-parser skips a body that
  // an earlier parser already consumed).
  const draftBodyLimit = config.get<string>('BODY_LIMIT')?.trim() || '15mb';
  app.use('/api/content/draft', json({ limit: draftBodyLimit }));
  app.use(json({ limit: DEFAULT_BODY_LIMIT }));
  app.use(urlencoded({ extended: true, limit: DEFAULT_BODY_LIMIT }));

  const configuredOrigins = parseCsv(config.get<string>('CORS_ORIGINS'));
  app.enableCors({
    origin:
      configuredOrigins.length > 0
        ? configuredOrigins
        : isProduction(config)
          ? []
          : DEV_CORS_ORIGINS,
    credentials: true,
    maxAge: 600,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.enableShutdownHooks();
}
