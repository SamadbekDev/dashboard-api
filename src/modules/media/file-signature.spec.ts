import { detectMedia, svgHasActiveContent } from './file-signature';

const bytes = (...values: number[]) => Buffer.from(values);
const pad = (head: Buffer, size = 32) =>
  Buffer.concat([head, Buffer.alloc(Math.max(size - head.length, 0))]);

describe('detectMedia', () => {
  it.each([
    ['jpeg', pad(bytes(0xff, 0xd8, 0xff, 0xe0)), 'image/jpeg', '.jpg'],
    [
      'png',
      pad(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)),
      'image/png',
      '.png',
    ],
    ['gif89a', pad(Buffer.from('GIF89a')), 'image/gif', '.gif'],
    ['gif87a', pad(Buffer.from('GIF87a')), 'image/gif', '.gif'],
    [
      'webp',
      Buffer.concat([
        Buffer.from('RIFF'),
        bytes(0, 0, 0, 0),
        Buffer.from('WEBPVP8 '),
      ]),
      'image/webp',
      '.webp',
    ],
    [
      'mp4',
      Buffer.concat([bytes(0, 0, 0, 0x20), Buffer.from('ftypisom')]),
      'video/mp4',
      '.mp4',
    ],
    ['webm', pad(bytes(0x1a, 0x45, 0xdf, 0xa3)), 'video/webm', '.webm'],
  ])('detects %s', (_name, buffer, mime, ext) => {
    expect(detectMedia(buffer)).toEqual({ mime, ext });
  });

  it.each([
    ['plain svg', '<svg xmlns="http://www.w3.org/2000/svg"></svg>'],
    ['xml prolog', '<?xml version="1.0"?>\n<svg width="1"></svg>'],
    ['doctype + comment', '<!-- c --><!DOCTYPE svg><svg viewBox="0 0 1 1"/>'],
    ['bom + whitespace', '﻿  \n<svg></svg>'],
  ])('detects svg: %s', (_name, source) => {
    expect(detectMedia(Buffer.from(source))).toEqual({
      mime: 'image/svg+xml',
      ext: '.svg',
    });
  });

  it.each([
    ['html labelled as an image', '<html><script>alert(1)</script></html>'],
    ['javascript', 'alert(document.cookie)'],
    ['svg word in text', 'this is not an <svgx> document'],
    ['empty', ''],
    ['php', '<?php system($_GET["c"]); ?>'],
  ])('rejects %s', (_name, source) => {
    expect(detectMedia(Buffer.from(source))).toBeNull();
  });

  it('detects pdf', () => {
    expect(detectMedia(Buffer.from('%PDF-1.7\n%âãÏÓ'))).toEqual({
      mime: 'application/pdf',
      ext: '.pdf',
    });
  });

  const zip = (...names: string[]) =>
    Buffer.concat([bytes(0x50, 0x4b, 0x03, 0x04), Buffer.from(names.join('\0'))]);

  it('detects docx and xlsx by their package parts', () => {
    expect(
      detectMedia(zip('[Content_Types].xml', 'word/document.xml'))?.ext,
    ).toBe('.docx');
    expect(detectMedia(zip('[Content_Types].xml', 'xl/workbook.xml'))?.ext).toBe(
      '.xlsx',
    );
  });

  it('rejects a plain zip archive', () => {
    expect(detectMedia(zip('index.html', 'evil.js'))).toBeNull();
  });

  it('rejects an executable with a png extension', () => {
    expect(detectMedia(pad(Buffer.from('MZ')))).toBeNull();
  });
});

describe('svgHasActiveContent', () => {
  it.each([
    '<svg><script>alert(1)</script></svg>',
    '<svg><SCRIPT src="x"></SCRIPT></svg>',
    '<svg onload="alert(1)"></svg>',
    '<svg><a href="javascript:alert(1)"><text>x</text></a></svg>',
    '<svg><foreignObject><iframe src="//evil"/></foreignObject></svg>',
  ])('flags %s', (source) => {
    expect(svgHasActiveContent(Buffer.from(source))).toBe(true);
  });

  it('allows an ordinary icon', () => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><a href="https://example.com"><circle cx="12" cy="12" r="3"/></a></svg>';
    expect(svgHasActiveContent(Buffer.from(svg))).toBe(false);
  });
});
