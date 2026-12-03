import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { isProduction } from './config/app-config';

export const SWAGGER_PATH = 'api/docs';

/**
 * Swagger UI at /api/docs, OpenAPI JSON at /api/docs-json.
 * On by default outside production; SWAGGER_ENABLED=true|false overrides it.
 */
export function setupSwagger(app: INestApplication, config: ConfigService) {
  const enabled = (
    config.get<string>('SWAGGER_ENABLED') ??
    String(!isProduction(config))
  )
    .trim()
    .toLowerCase();
  if (['false', '0', 'no', 'off'].includes(enabled)) return false;

  const publicUrl = config.get<string>('PUBLIC_API_URL')?.replace(/\/$/, '');

  const builder = new DocumentBuilder()
    .setTitle('Trastbank CMS API')
    .setDescription(
      'Backend лендинга и CMS-дашборда.\n\n' +
        'Защищённые эндпоинты: получите токен через `POST /api/auth/login`, ' +
        'затем нажмите **Authorize** и вставьте `accessToken`.',
    )
    .setVersion('1.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' });
  if (publicUrl) builder.addServer(publicUrl);

  const document = SwaggerModule.createDocument(app, builder.build());
  SwaggerModule.setup(SWAGGER_PATH, app, document, {
    jsonDocumentUrl: `${SWAGGER_PATH}-json`,
    swaggerOptions: { persistAuthorization: true },
  });
  return true;
}
