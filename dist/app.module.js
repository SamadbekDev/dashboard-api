"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const mongoose_1 = require("@nestjs/mongoose");
const throttler_1 = require("@nestjs/throttler");
const app_exception_filter_1 = require("./common/filters/app-exception.filter");
const per_email_throttle_1 = require("./common/throttling/per-email-throttle");
const env_validation_1 = require("./config/env.validation");
const applications_module_1 = require("./modules/applications/applications.module");
const audit_module_1 = require("./modules/audit/audit.module");
const auth_module_1 = require("./modules/auth/auth.module");
const calculator_module_1 = require("./modules/calculator/calculator.module");
const content_module_1 = require("./modules/content/content.module");
const health_module_1 = require("./modules/health/health.module");
const media_module_1 = require("./modules/media/media.module");
const users_module_1 = require("./modules/users/users.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                cache: true,
                validate: env_validation_1.validateEnv,
                ignoreEnvFile: process.env.NODE_ENV === 'test',
            }),
            throttler_1.ThrottlerModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => [
                    {
                        name: 'default',
                        ttl: Number(config.get('THROTTLE_TTL_MS') ?? 60_000),
                        limit: Number(config.get('THROTTLE_LIMIT') ?? 60),
                    },
                    {
                        name: 'perEmail',
                        ttl: 60_000,
                        limit: Number(config.get('LOGIN_RATE_LIMIT_EMAIL') ?? 5),
                        getTracker: per_email_throttle_1.perEmailTracker,
                        skipIf: per_email_throttle_1.skipUnlessPerEmail,
                    },
                ],
            }),
            mongoose_1.MongooseModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    uri: config.get('MONGODB_URI') ??
                        'mongodb://127.0.0.1:27017/trastbank-cms',
                }),
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            content_module_1.ContentModule,
            media_module_1.MediaModule,
            health_module_1.HealthModule,
            audit_module_1.AuditModule,
            applications_module_1.ApplicationsModule,
            calculator_module_1.CalculatorModule,
        ],
        providers: [
            { provide: core_1.APP_GUARD, useClass: throttler_1.ThrottlerGuard },
            { provide: core_1.APP_FILTER, useClass: app_exception_filter_1.AppExceptionFilter },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map