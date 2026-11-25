"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const app_setup_1 = require("./app.setup");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        bodyParser: false,
    });
    (0, app_setup_1.configureApp)(app);
    const port = Number(app.get(config_1.ConfigService).get('PORT') ?? 4000);
    await app.listen(port);
    new common_1.Logger('Bootstrap').log(`dashboard-backend listening on http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map