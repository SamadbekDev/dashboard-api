"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const app_setup_1 = require("./app.setup");
const swagger_1 = require("./swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        bodyParser: false,
    });
    (0, app_setup_1.configureApp)(app);
    const config = app.get(config_1.ConfigService);
    const swaggerEnabled = (0, swagger_1.setupSwagger)(app, config);
    const port = Number(config.get('PORT') ?? 4000);
    await app.listen(port);
    const logger = new common_1.Logger('Bootstrap');
    logger.log(`dashboard-backend listening on http://localhost:${port}`);
    if (swaggerEnabled) {
        logger.log(`Swagger UI: http://localhost:${port}/${swagger_1.SWAGGER_PATH}`);
    }
}
bootstrap();
//# sourceMappingURL=main.js.map