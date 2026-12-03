import { NestExpressApplication } from '@nestjs/platform-express';
import {
  bearer,
  binary,
  closeApp,
  createAdmin,
  createApp,
  db,
  http,
  superAdminToken,
} from './helpers';

const PDF = Buffer.from('%PDF-1.4\n%test resume\n');

const FIELDS = {
  name: 'Каримов Азиз',
  phone: '+998 90 123-45-67',
  email: 'Aziz@Example.uz',
  message: 'Кассир, 2 года опыта',
};

describe('Applications (e2e)', () => {
  let app: NestExpressApplication;
  let superToken: string;
  let adminToken: string;

  const send = (fields: Record<string, string>) => {
    const req = http(app).post('/api/applications');
    for (const [key, value] of Object.entries(fields)) req.field(key, value);
    return req;
  };

  beforeAll(async () => {
    app = await createApp();
    superToken = await superAdminToken(app);
    adminToken = await createAdmin(app, superToken, 'hr@example.uz');
  });
  afterAll(() => closeApp(app));

  it('accepts a CV with a PDF and lists it for editors', async () => {
    await send(FIELDS)
      .attach('file', PDF, {
        filename: 'cv.pdf',
        contentType: 'application/pdf',
      })
      .expect(201, { ok: true });

    const list = await http(app)
      .get('/api/applications')
      .set(bearer(adminToken))
      .expect(200);
    expect(list.body.total).toBe(1);
    expect(list.body.unread).toBe(1);
    const [item] = list.body.items;
    expect(item).toMatchObject({
      name: FIELDS.name,
      email: 'aziz@example.uz',
      status: 'new',
      fileName: 'cv.pdf',
      vacancyTitle: null,
    });
    expect(item.file).toBeUndefined();

    const file = await http(app)
      .get(`/api/applications/${item.id}/file`)
      .set(bearer(adminToken))
      .buffer(true)
      .parse(binary)
      .expect(200);
    expect(file.headers['content-type']).toContain('application/pdf');
    expect(file.headers['content-disposition']).toContain('attachment');
    expect(Buffer.compare(file.body as Buffer, PDF)).toBe(0);
  });

  it('accepts a CV without a file', async () => {
    await send({ ...FIELDS, email: 'other@example.uz' }).expect(201);
  });

  it('rejects invalid fields and non-PDF/DOCX files', async () => {
    const bad = await send({ ...FIELDS, phone: '12', email: 'x' }).expect(400);
    expect(bad.body.message).toEqual(
      expect.arrayContaining([
        'Некорректный номер телефона',
        'Некорректный e-mail',
      ]),
    );
    await send(FIELDS)
      .attach('file', Buffer.from('<html></html>'), {
        filename: 'cv.pdf',
        contentType: 'application/pdf',
      })
      .expect(400);
    await send({ ...FIELDS, extra: 'x' }).expect(400);
  });

  it('drops honeypot submissions silently', async () => {
    const before = await db(app)
      .collection('job_applications')
      .countDocuments();
    await send({ ...FIELDS, website: 'http://spam' }).expect(201);
    expect(await db(app).collection('job_applications').countDocuments()).toBe(
      before,
    );
  });

  it('keeps the list, file, status and delete behind a token', async () => {
    await http(app).get('/api/applications').expect(401);
    const { body } = await http(app)
      .get('/api/applications?status=new')
      .set(bearer(adminToken))
      .expect(200);
    const id = body.items[0].id as string;
    await http(app).get(`/api/applications/${id}/file`).expect(401);
    await http(app)
      .patch(`/api/applications/${id}`)
      .send({ status: 'archived' })
      .expect(401);

    await http(app)
      .patch(`/api/applications/${id}`)
      .set(bearer(adminToken))
      .send({ status: 'archived' })
      .expect(200);
    const archived = await http(app)
      .get('/api/applications?status=archived')
      .set(bearer(adminToken))
      .expect(200);
    expect(archived.body.items.map((i: { id: string }) => i.id)).toContain(id);

    await http(app)
      .delete(`/api/applications/${id}`)
      .set(bearer(adminToken))
      .expect(200);
    await http(app)
      .delete(`/api/applications/${id}`)
      .set(bearer(adminToken))
      .expect(404);
  });
});
