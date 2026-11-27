import { Controller, Get } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller()
export class RootController {
  @Get()
  index() {
    return {
      service: 'dashboard-backend',
      status: 'ok',
      endpoints: {
        docs: 'GET /api/docs (Swagger UI), GET /api/docs-json (OpenAPI)',
        health: 'GET /api/health',
        depositCalculator: 'POST /api/calculator/deposit',
        login: 'POST /api/auth/login',
        changePassword: 'POST /api/auth/change-password',
        users: 'GET|POST /api/users',
        userDelete: 'DELETE /api/users/:id',
        audit: 'GET /api/audit',
        draft: 'GET|PUT /api/content/draft',
        published: 'GET /api/content/published',
        publishedDeposits: 'GET /api/content/published/deposits',
        publishedDepositById: 'GET /api/content/published/deposits/:id',
        publishedCards: 'GET /api/content/published/cards',
        publishedCardById: 'GET /api/content/published/cards/:id',
        publishedOffices: 'GET /api/content/published/offices',
        publishedCredits: 'GET /api/content/published/credits',
        publishedTariffs: 'GET /api/content/published/tariffs',
        publishedCreditById: 'GET /api/content/published/credits/:id',
        publishedTransfers: 'GET /api/content/published/transfers',
        publishedAppBanner: 'GET /api/content/published/app-banner',
        publish: 'POST /api/content/publish',
        reject: 'POST /api/content/reject',
        mediaUpload: 'POST /api/media/upload',
        mediaFile: 'GET /api/media/:id',
        mediaFileLegacy: 'GET /api/media/file/:filename',
      },
    };
  }
}
