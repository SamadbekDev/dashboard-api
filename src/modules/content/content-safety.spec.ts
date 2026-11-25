import { BadRequestException } from '@nestjs/common';
import { assertSafeContent, MAX_CONTENT_BYTES } from './content-safety';

describe('assertSafeContent', () => {
  it('accepts ordinary content', () => {
    expect(() =>
      assertSafeContent({
        hero: {
          title: { ru: 'Привет', uz: 'Salom', en: 'Hello' },
          buttonHref: 'https://trustbank.uz/credits',
          image: '/api/media/abc123',
        },
        links: ['tel:+998712000000', 'mailto:info@trustbank.uz', '#top', '/x'],
        text: 'You can write javascript: in prose, only a leading scheme counts',
      }),
    ).not.toThrow();
  });

  it.each([
    'javascript:alert(1)',
    'JaVaScRiPt:alert(1)',
    '  javascript:alert(1)',
    'java\tscript:alert(1)',
    'java\nscript:alert(1)',
    '\u0001javascript:alert(1)',
    'vbscript:msgbox(1)',
    'data:text/html;base64,PHNjcmlwdD4=',
  ])('rejects the dangerous link %j', (href) => {
    expect(() => assertSafeContent({ hero: { buttonHref: href } })).toThrow(
      BadRequestException,
    );
  });

  it('reports where the bad value is', () => {
    expect(() =>
      assertSafeContent({ a: { list: [{ href: 'javascript:1' }] } }),
    ).toThrow(/a\.list\[0\]\.href/);
  });

  it('allows image data URIs', () => {
    expect(() =>
      assertSafeContent({ image: 'data:image/png;base64,iVBORw0KGgo=' }),
    ).not.toThrow();
  });

  it.each([
    [{ $where: 'sleep(1000)' }],
    [{ nested: { $set: 1 } }],
    [JSON.parse('{"__proto__": {"admin": true}}')],
    [JSON.parse('{"a": {"constructor": 1}}')],
  ])('rejects dangerous keys in %j', (content) => {
    expect(() => assertSafeContent(content)).toThrow(BadRequestException);
  });

  it('rejects absurd nesting', () => {
    let deep: Record<string, unknown> = {};
    const root = deep;
    for (let i = 0; i < 60; i++) {
      const next: Record<string, unknown> = {};
      deep.child = next;
      deep = next;
    }
    expect(() => assertSafeContent(root)).toThrow(/вложен/);
  });

  it('rejects content larger than the MongoDB document limit allows', () => {
    const big = 'x'.repeat(MAX_CONTENT_BYTES + 1);
    expect(() => assertSafeContent({ big })).toThrow(/слишком большой/);
  });
});
