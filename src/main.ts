import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';

async function bootstrap() {
  // Body parsers are registered in configureApp() to scope the large limit.
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
  });
  configureApp(app);

  const port = Number(app.get(ConfigService).get<string>('PORT') ?? 4000);
  await app.listen(port);
  new Logger('Bootstrap').log(
    `dashboard-backend listening on http://localhost:${port}`,
  );
}

bootstrap();
