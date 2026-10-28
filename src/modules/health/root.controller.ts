import { Controller, Get } from '@nestjs/common';

@Controller()
export class RootController {
  @Get()
  index() {
    return {
      service: 'dashboard-backend',
      status: 'ok',
      endpoints: {
        health: 'GET /api/health',
        login: 'POST /api/auth/login',
        draft: 'GET|PUT /api/content/draft',
        published: 'GET /api/content/published',
        publishedDeposits: 'GET /api/content/published/deposits',
        publishedDepositById: 'GET /api/content/published/deposits/:id',
        publishedCards: 'GET /api/content/published/cards',
        publishedCardById: 'GET /api/content/published/cards/:id',
        publishedOffices: 'GET /api/content/published/offices',
        publishedCredits: 'GET /api/content/published/credits',
        publishedCreditById: 'GET /api/content/published/credits/:id',
        publishedCards: 'GET /api/content/published/cards',
        publishedCardById: 'GET /api/content/published/cards/:id',
        publish: 'POST /api/content/publish',
        mediaUpload: 'POST /api/media/upload',
        mediaFile: 'GET /api/media/:id',
      },
    };
  }
}
