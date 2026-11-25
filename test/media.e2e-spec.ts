import { NestExpressApplication } from '@nestjs/platform-express';
import {
  bearer,
  binary,
  closeApp,
  createApp,
  db,
  http,
  superAdminToken,
} from './helpers';

// 1x1 transparent PNG
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);
const CLEAN_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path d="M0 0h1v1H0z"/></svg>';

/** A fake but well-formed MP4: `ftyp` box followed by a recognisable pattern. */
function fakeMp4(size: number): Buffer {
  const buf = Buffer.alloc(size);
  buf.writeUInt32BE(24, 0);
  buf.write('ftypisom', 4, 'latin1');
  for (let i = 24; i < size; i++) buf[i] = i % 251;
  return buf;
}

describe('Media (e2e)', () => {
  let app: NestExpressApplication;
  let token: string;

  const upload = (
    data: Buffer | string,
    filename: string,
    contentType: string,
  ) =>
    http(app)
      .post('/api/media/upload')
      .set(bearer(token))
      .attach('file', Buffer.from(data), { filename, contentType });

  const download = (path: string) =>
    http(app).get(path).buffer(true).parse(binary);

  beforeAll(async () => {
    app = await createApp();
    token = await superAdminToken(app);
  });
  afterAll(() => closeApp(app));

  describe('upload', () => {
    it('requires a token', async () => {
      await http(app)
        .post('/api/media/upload')
        .attach('file', PNG, { filename: 'a.png', contentType: 'image/png' })
        .expect(401);
    });

    it('requires a file', async () => {
      await http(app)
        .post('/api/media/upload')
        .set(bearer(token))
        .field('x', 'y')
        .expect(400);
    });

    it('stores a png and returns a public url on PUBLIC_API_URL', async () => {
      const res = await upload(PNG, 'pixel.png', 'image/png').expect(201);
      expect(res.body).toEqual({
        id: expect.stringMatching(/^[a-f0-9]{32}$/),
        url: `http://api.e2e.test/api/media/${res.body.id}`,
        mimeType: 'image/png',
        size: PNG.length,
      });
    });

    it('records who uploaded it', async () => {
      const res = await upload(PNG, 'pixel.png', 'image/png').expect(201);
      const doc = await db(app)
        .collection('media')
        .findOne({ filename: { $regex: `^${res.body.id}` } });
      expect(doc).toMatchObject({ uploadedBy: 'root@e2e.test' });
    });

    it('decides the type from the bytes, not from the client', async () => {
      // an HTML payload dressed up as a PNG
      await upload(
        '<html><script>alert(1)</script></html>',
        'x.png',
        'image/png',
      ).expect(400);
      // a real PNG with a wrong claimed type is stored with the true type
      const res = await upload(PNG, 'x.bin', 'application/octet-stream').expect(
        201,
      );
      expect(res.body.mimeType).toBe('image/png');
    });

    it('does not trust the file extension for the stored name', async () => {
      const res = await upload(PNG, 'evil.php', 'image/png').expect(201);
      const doc = await db(app)
        .collection('media')
        .findOne({ filename: { $regex: `^${res.body.id}` } });
      expect(doc?.filename).toBe(`${res.body.id}.png`);
    });

    it('refuses svg with active content but accepts a clean one', async () => {
      await upload(
        '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
        'x.svg',
        'image/svg+xml',
      ).expect(400);
      await upload(
        '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>',
        'x.svg',
        'image/svg+xml',
      ).expect(400);
      await upload(CLEAN_SVG, 'ok.svg', 'image/svg+xml').expect(201);
    });

    it('rejects files over 20 MB', async () => {
      await upload(
        Buffer.concat([PNG, Buffer.alloc(20 * 1024 * 1024)]),
        'big.png',
        'image/png',
      ).expect(413);
    });
  });

  describe('serving', () => {
    let id: string;

    beforeAll(async () => {
      id = (await upload(PNG, 'pixel.png', 'image/png')).body.id;
    });

    it('serves the exact bytes with long-lived cache headers', async () => {
      const res = await download(`/api/media/${id}`).expect(200);
      expect(Buffer.compare(res.body, PNG)).toBe(0);
      expect(res.headers).toMatchObject({
        'content-type': 'image/png',
        'content-length': String(PNG.length),
        'cache-control': 'public, max-age=31536000, immutable',
        'accept-ranges': 'bytes',
        'content-disposition': `inline; filename="${id}.png"`,
        etag: `"${id}.png"`,
        'x-content-type-options': 'nosniff',
        'cross-origin-resource-policy': 'cross-origin',
      });
      expect(res.headers['content-security-policy']).toMatch(/sandbox/);
    });

    it('answers 304 to a matching If-None-Match without touching the data', async () => {
      await http(app)
        .get(`/api/media/${id}`)
        .set('If-None-Match', `"${id}.png"`)
        .expect(304);
      await http(app)
        .get(`/api/media/${id}`)
        .set('If-None-Match', `W/"${id}.png", "other"`)
        .expect(304);
      await http(app)
        .get(`/api/media/${id}`)
        .set('If-None-Match', '"different"')
        .expect(200);
    });

    it('answers HEAD without a body', async () => {
      const res = await http(app).head(`/api/media/${id}`).expect(200);
      expect(res.headers['content-length']).toBe(String(PNG.length));
      expect(res.text ?? '').toBe('');
    });

    it('is reachable through the legacy /file/<filename> path too', async () => {
      const res = await download(`/api/media/file/${id}.png`).expect(200);
      expect(Buffer.compare(res.body, PNG)).toBe(0);
    });

    it('serves svg inertly', async () => {
      const svgId = (await upload(CLEAN_SVG, 'ok.svg', 'image/svg+xml')).body
        .id;
      const res = await http(app).get(`/api/media/${svgId}`).expect(200);
      expect(res.headers['content-type']).toMatch(/^image\/svg\+xml/);
      expect(res.headers['content-security-policy']).toMatch(
        /default-src 'none'.*sandbox/,
      );
    });

    it('does not need authentication', async () => {
      await http(app).get(`/api/media/${id}`).expect(200);
    });
  });

  describe('range requests (video playback)', () => {
    const size = 3 * 1024 * 1024;
    const video = fakeMp4(size);
    let id: string;

    beforeAll(async () => {
      const res = await upload(video, 'clip.mp4', 'video/mp4').expect(201);
      id = res.body.id;
      expect(res.body.mimeType).toBe('video/mp4');
    });

    const range = (value: string) =>
      http(app)
        .get(`/api/media/${id}`)
        .set('Range', value)
        .buffer(true)
        .parse(binary);

    it('serves the whole file across GridFS chunk boundaries', async () => {
      const res = await download(`/api/media/${id}`).expect(200);
      expect(res.body.length).toBe(size);
      expect(Buffer.compare(res.body, video)).toBe(0);
    });

    it('answers a middle range with 206 and exactly those bytes', async () => {
      // crosses the 255 KiB GridFS chunk boundary
      const start = 255 * 1024 - 10;
      const end = 255 * 1024 + 99;
      const res = await range(`bytes=${start}-${end}`).expect(206);
      expect(res.headers['content-range']).toBe(
        `bytes ${start}-${end}/${size}`,
      );
      expect(res.headers['content-length']).toBe(String(end - start + 1));
      expect(Buffer.compare(res.body, video.subarray(start, end + 1))).toBe(0);
    });

    it('supports open-ended and suffix ranges', async () => {
      const open = await range(`bytes=${size - 5}-`).expect(206);
      expect(Buffer.compare(open.body, video.subarray(size - 5))).toBe(0);

      const suffix = await range('bytes=-16').expect(206);
      expect(suffix.headers['content-range']).toBe(
        `bytes ${size - 16}-${size - 1}/${size}`,
      );
      expect(Buffer.compare(suffix.body, video.subarray(size - 16))).toBe(0);

      // Safari's probe request
      const probe = await range('bytes=0-1').expect(206);
      expect(probe.body.length).toBe(2);
    });

    it('answers 416 for a range outside the file', async () => {
      const res = await range(`bytes=${size}-`).expect(416);
      expect(res.headers['content-range']).toBe(`bytes */${size}`);
    });

    it('ignores a malformed range and serves everything', async () => {
      const res = await range('bytes=abc').expect(200);
      expect(res.body.length).toBe(size);
    });
  });

  describe('unknown media', () => {
    it.each([
      '/api/media/ffffffffffffffffffffffffffffffff',
      '/api/media/does-not-exist',
      '/api/media/file/missing.png',
      // path-ish ids must never reach the filesystem or another service
      '/api/media/..%2F..%2Fetc%2Fpasswd',
      '/api/media/%2e%2e',
      '/api/media/a%00b',
    ])('answers 404 with a JSON body for %s', async (path) => {
      const res = await http(app).get(path);
      expect(res.status).toBe(404);
      expect(res.body).toMatchObject({ statusCode: 404 });
    });

    it('does not match a file by a short prefix of its id', async () => {
      const { body } = await upload(PNG, 'p.png', 'image/png');
      await http(app)
        .get(`/api/media/${body.id.slice(0, 8)}`)
        .expect(404);
      await http(app).get(`/api/media/${body.id}x`).expect(404);
    });

    it('never contacts an external storage that is not configured', async () => {
      const spy = jest.spyOn(globalThis, 'fetch');
      try {
        await http(app).get('/api/media/abcdefabcdefabcdefabcdefabcdef12');
        await http(app).get('/api/media/some-remote-looking-id');
        expect(spy).not.toHaveBeenCalled();
      } finally {
        spy.mockRestore();
      }
    });
  });

  it('does not leave an orphaned GridFS file when the metadata write fails', async () => {
    const files = db(app).collection('media.files');
    const before = await files.countDocuments();

    const mediaModel = db(app).models.MediaEntity;
    const spy = jest
      .spyOn(mediaModel, 'create')
      .mockRejectedValueOnce(new Error('metadata write failed') as never);
    try {
      await upload(PNG, 'p.png', 'image/png').expect(500);
    } finally {
      spy.mockRestore();
    }

    expect(await files.countDocuments()).toBe(before);
  });
});
