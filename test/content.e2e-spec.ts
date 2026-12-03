import { NestExpressApplication } from '@nestjs/platform-express';
import {
  bearer,
  closeApp,
  createAdmin,
  createApp,
  http,
  superAdminToken,
} from './helpers';

type Draft = {
  content: Record<string, any>;
  meta: Record<string, any>;
};

describe('Content (e2e)', () => {
  let app: NestExpressApplication;
  let superToken: string;
  let adminToken: string;

  const getDraft = async (): Promise<Draft> =>
    (await http(app).get('/api/content/draft').set(bearer(superToken))).body;
  const putDraft = (content: unknown, token = adminToken) =>
    http(app).put('/api/content/draft').set(bearer(token)).send({ content });
  const publishedHeroTitle = async () =>
    (await http(app).get('/api/content/published')).body.content.hero.title.ru;

  beforeAll(async () => {
    app = await createApp();
    superToken = await superAdminToken(app);
    adminToken = await createAdmin(app, superToken, 'editor@e2e.test');
  });
  afterAll(() => closeApp(app));

  describe('public pages', () => {
    it.each([
      '/api/content/published',
      '/api/content/published/deposits',
      '/api/content/published/cards',
      '/api/content/published/offices',
      '/api/content/published/credits',
      '/api/content/published/tariffs',
      '/api/content/published/transfers',
      '/api/content/published/app-banner',
    ])('GET %s is public and well-formed', async (path) => {
      const res = await http(app).get(path).expect(200);
      expect(res.body.content).toEqual(expect.any(Object));
      expect(res.body.meta).toEqual({
        updatedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
        updatedBy: expect.any(String),
      });
    });

    it('serves the cleaned-up CMS shape', async () => {
      const home = (await http(app).get('/api/content/published')).body.content;
      expect(home.header).toBeUndefined();
      expect(home.trastpay).toBeUndefined();
      expect(home.officeCount).toBeGreaterThan(0);
      expect(home.currency.rates[0]).toEqual(
        expect.objectContaining({
          buy: expect.any(Number),
          sell: expect.any(Number),
          cbu: expect.any(Number),
        }),
      );
      expect(home.calculator.deposit.baseRate).toEqual(expect.any(Number));
      expect(home.footer.requisites.swift).toBe('TRSAUZ22');

      const offices = (await http(app).get('/api/content/published/offices'))
        .body.content;
      expect(offices.locations.length).toBe(home.officeCount + 2);
      expect(
        offices.offices.every((o: { lat?: number }) => o.lat !== undefined),
      ).toBe(true);

      const deposits = (await http(app).get('/api/content/published/deposits'))
        .body.content;
      const deposit = (
        await http(app)
          .get(`/api/content/published/deposits/${deposits.products[0].id}`)
          .expect(200)
      ).body.content;
      expect(deposit.breadcrumbs).toHaveLength(2);
      expect(deposit.offices.length).toBeGreaterThan(0);
      expect(deposit.product.href).toBe(`/vklady/${deposits.products[0].id}`);
    });

    it('serves the corporate and informational pages as page sections', async () => {
      const home = (await http(app).get('/api/content/published')).body.content;
      for (const key of ['business', 'about', 'investors', 'appeals']) {
        expect(home[key]).toBeUndefined();
      }
      expect(home.documents.blanks.length).toBeGreaterThan(0);

      const investors = (
        await http(app)
          .get('/api/content/published/pages/investors')
          .expect(200)
      ).body.content;
      expect(investors.finReports[0].docs[0].title.ru).toEqual(
        expect.any(String),
      );
      const business = (
        await http(app).get('/api/content/published/pages/business').expect(200)
      ).body.content;
      expect(business.details.length).toBeGreaterThan(0);
      expect(business.credits.groups.length).toBeGreaterThan(0);
      const about = (
        await http(app).get('/api/content/published/pages/about').expect(200)
      ).body.content;
      expect(about.management.members.length).toBeGreaterThan(0);
      const appeals = (
        await http(app).get('/api/content/published/pages/appeals').expect(200)
      ).body.content;
      expect(appeals.reception.length).toBeGreaterThan(0);

      await http(app).get('/api/content/published/pages/hero').expect(404);
    });

    it('serves detail pages and answers 404 for unknown ids', async () => {
      const cards = (await http(app).get('/api/content/published/cards')).body
        .content.products;
      await http(app)
        .get(`/api/content/published/cards/${cards[0].id}`)
        .expect(200);
      await http(app).get('/api/content/published/cards/nope').expect(404);
      await http(app).get('/api/content/published/credits/nope').expect(404);
      await http(app).get('/api/content/published/deposits/nope').expect(404);
    });

    it('rejects ids that are not slugs instead of echoing them', async () => {
      await http(app)
        .get('/api/content/published/cards/%3Cscript%3E')
        .expect(400);
      await http(app)
        .get(`/api/content/published/credits/${'x'.repeat(200)}`)
        .expect(400);
    });

    it('is served from cache and keeps ETag support', async () => {
      const first = await http(app).get('/api/content/published').expect(200);
      const second = await http(app)
        .get('/api/content/published')
        .set('If-None-Match', first.headers.etag)
        .expect(304);
      expect(second.body).toEqual({});
    });
  });

  describe('draft', () => {
    it('requires a token', async () => {
      await http(app).get('/api/content/draft').expect(401);
      await http(app).put('/api/content/draft').send({}).expect(401);
    });

    it('returns the draft with publish status', async () => {
      const draft = await getDraft();
      expect(draft.meta).toMatchObject({
        hasUnpublishedChanges: false,
        draftUpdatedBy: 'system',
      });
      expect(draft.content.hero).toBeDefined();
    });

    it.each([
      ['an empty body', {}],
      ['a missing content', { content: undefined }],
      ['null content', { content: null }],
      ['non-object content', { content: 5 }],
      ['an array', { content: [] }],
    ])('answers 400 (not 500) for %s', async (_name, body) => {
      await http(app)
        .put('/api/content/draft')
        .set(bearer(adminToken))
        .send(body)
        .expect(400);
    });

    it('round-trips the stored draft through validation', async () => {
      const draft = await getDraft();
      const res = await putDraft(draft.content).expect(200);
      expect(res.body.meta.draftUpdatedBy).toBe('editor@e2e.test');
      expect(res.body.meta.hasUnpublishedChanges).toBe(true);
    });

    it('rejects links that would run script on the public site', async () => {
      const draft = await getDraft();
      draft.content.hero.buttonHref = 'java\tscript:alert(document.cookie)';
      const res = await putDraft(draft.content).expect(400);
      expect(res.body.message).toMatch(/hero\.buttonHref/);
    });

    it('rejects Mongo operator keys in the free-form sections', async () => {
      const draft = await getDraft();
      draft.content.cards = { ...draft.content.cards, $where: 'sleep(5000)' };
      await putDraft(draft.content).expect(400);
    });

    it('accepts a large draft but caps the stored size', async () => {
      const draft = await getDraft();
      draft.content.hero.title.en = 'x'.repeat(1_500_000);
      await putDraft(draft.content).expect(200);

      draft.content.hero.title.en = 'x'.repeat(16_000_000);
      // over BODY_LIMIT (15mb default) → body-parser stops it first
      await putDraft(draft.content).expect(413);
    });

    it('does not let a whitelisted-away field through', async () => {
      const draft = await getDraft();
      (draft.content as any).isAdmin = true;
      await putDraft(draft.content).expect(400);
    });
  });

  describe('publishing', () => {
    it('is restricted to super admins', async () => {
      await http(app)
        .post('/api/content/publish')
        .set(bearer(adminToken))
        .expect(403);
      await http(app)
        .post('/api/content/reject')
        .set(bearer(adminToken))
        .expect(403);
    });

    it('keeps the old version public until publish, then switches at once', async () => {
      const before = await publishedHeroTitle(); // also warms the cache
      const draft = await getDraft();
      draft.content.hero.title.ru = 'Заголовок из e2e';
      await putDraft(draft.content).expect(200);

      expect(await publishedHeroTitle()).toBe(before);

      const published = await http(app)
        .post('/api/content/publish')
        .set(bearer(superToken))
        .expect(201);
      expect(published.body.meta).toMatchObject({
        hasUnpublishedChanges: false,
        updatedBy: 'root@e2e.test',
        publishedUpdatedBy: 'root@e2e.test',
      });

      // the cached page must have been invalidated by publish
      expect(await publishedHeroTitle()).toBe('Заголовок из e2e');
      const status = await getDraft();
      expect(status.meta.hasUnpublishedChanges).toBe(false);
    });

    it('rejects a draft back to the published version', async () => {
      const draft = await getDraft();
      draft.content.hero.title.ru = 'Черновик, который отклонят';
      await putDraft(draft.content).expect(200);

      const res = await http(app)
        .post('/api/content/reject')
        .set(bearer(superToken))
        .expect(201);
      expect(res.body.content.hero.title.ru).toBe('Заголовок из e2e');
      expect(await publishedHeroTitle()).toBe('Заголовок из e2e');
    });
  });
});
