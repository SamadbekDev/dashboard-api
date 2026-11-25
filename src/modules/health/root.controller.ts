import { Controller, Get } from '@nestjs/common';

@Controller()
export class RootController {
  /** Documented in GET_API_CONTRACT.md — keep in sync with the controllers. */
  @Get()
  index() {
    return {
      service: 'dashboard-backend',
      status: 'ok',
      endpoints: {
        health: 'GET /api/health',
        login: 'POST /api/auth/login',
        changePassword: 'POST /api/auth/change-password',
        users: 'GET|POST /api/users, DELETE /api/users/:id',
        audit: 'GET /api/audit',
        draft: 'GET|PUT /api/content/draft',
        publish: 'POST /api/content/publish',
        reject: 'POST /api/content/reject',
        published: 'GET /api/content/published',
        publishedDeposits: 'GET /api/content/published/deposits',
        publishedDepositById: 'GET /api/content/published/deposits/:id',
        publishedCards: 'GET /api/content/published/cards',
        publishedCardById: 'GET /api/content/published/cards/:id',
        publishedCredits: 'GET /api/content/published/credits',
        publishedCreditById: 'GET /api/content/published/credits/:id',
        publishedOffices: 'GET /api/content/published/offices',
        publishedTariffs: 'GET /api/content/published/tariffs',
        publishedTransfers: 'GET /api/content/published/transfers',
        publishedAppBanner: 'GET /api/content/published/app-banner',
        mediaUpload: 'POST /api/media/upload',
        mediaFile: 'GET /api/media/:id',
      },
    };
  }
}
