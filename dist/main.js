"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const express_1 = require("express");
const app_module_1 = require("./app.module");
const swagger_1 = require("./swagger");
function parseTrustProxy(raw) {
    const value = raw?.trim() || 'loopback,linklocal,uniquelocal';
    if (value === 'true')
        return true;
    if (value === 'false')
        return false;
    if (/^\d+$/.test(value))
        return Number(value);
    return value;
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        bodyParser: false,
    });
    const config = app.get(config_1.ConfigService);
    app.set('trust proxy', parseTrustProxy(config.get('TRUST_PROXY')));
    const bodyLimit = config.get('BODY_LIMIT')?.trim() || '25mb';
    app.use((0, express_1.json)({ limit: bodyLimit }));
    app.use((0, express_1.urlencoded)({ extended: true, limit: bodyLimit }));
    const corsOrigins = (config.get('CORS_ORIGINS') ??
        'http://localhost:3000,http://localhost:3001,http://localhost:3002,http://localhost:3003,https://cms-test.example.com,https://landing-test.example.com')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
    app.enableCors({
        origin: corsOrigins,
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    const swaggerEnabled = (0, swagger_1.setupSwagger)(app, config);
    const port = Number(config.get('PORT') ?? 4000);
    await app.listen(port);
    console.log(`dashboard-backend listening on http://localhost:${port}`);
    if (swaggerEnabled) {
        console.log(`Swagger UI: http://localhost:${port}/${swagger_1.SWAGGER_PATH}`);
    }
}
bootstrap();
//# sourceMappingURL=main.js.map