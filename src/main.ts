import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';
import { setupSwagger, SWAGGER_PATH } from './swagger';

async function bootstrap() {
  // Body parsers are registered in configureApp() to scope the large limit.
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
  });
  configureApp(app);

  const config = app.get(ConfigService);
  const swaggerEnabled = setupSwagger(app, config);

  const port = Number(config.get<string>('PORT') ?? 4000);
  await app.listen(port);
  const logger = new Logger('Bootstrap');
  logger.log(`dashboard-backend listening on http://localhost:${port}`);
  if (swaggerEnabled) {
    logger.log(`Swagger UI: http://localhost:${port}/${SWAGGER_PATH}`);
  }
}

bootstrap();
