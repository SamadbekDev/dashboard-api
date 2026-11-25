import { BadRequestException, PayloadTooLargeException } from '@nestjs/common';

/** MongoDB rejects documents over 16 MB; stay clearly below it. */
export const MAX_CONTENT_BYTES = 15 * 1024 * 1024;

const MAX_DEPTH = 40;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
/** Schemes that execute code when used as a link/src on the public site. */
const DANGEROUS_URL = /^(?:javascript:|vbscript:|data:text\/html)/i;

function isDangerousUrl(value: string): boolean {
  // Browsers ignore whitespace/control characters inside the scheme
  // ("java\tscript:"), so strip them before matching.
  // Only the head matters, and it keeps this cheap for multi-MB base64 strings.
  const head = value.slice(0, 256);
  // eslint-disable-next-line no-control-regex
  const normalized = head.replace(/[\u0000- \u007f-\u009f]/g, '');
  return DANGEROUS_URL.test(normalized);
}

function walk(value: unknown, path: string, depth: number): void {
  if (depth > MAX_DEPTH) {
    throw new BadRequestException(`Контент слишком глубоко вложен: ${path}`);
  }
  if (typeof value === 'string') {
    if (isDangerousUrl(value)) {
      throw new BadRequestException(
        `Недопустимая ссылка (javascript:/data:) в поле ${path}`,
      );
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => walk(item, `${path}[${index}]`, depth + 1));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (key.startsWith('$') || FORBIDDEN_KEYS.has(key)) {
        throw new BadRequestException(
          `Недопустимое имя поля "${key}" в ${path || 'content'}`,
        );
      }
      walk(child, path ? `${path}.${key}` : key, depth + 1);
    }
  }
}

/**
 * Defence in depth for the CMS payload. The published JSON is rendered on the
 * public site, so a link like `javascript:...` saved by (or through a stolen
 * session of) an editor would become stored XSS for every visitor. The same
 * walk rejects Mongo operator keys / prototype-pollution keys inside the
 * free-form sections and caps the stored size.
 */
export function assertSafeContent(content: Record<string, unknown>): void {
  walk(content, '', 0);

  const bytes = Buffer.byteLength(JSON.stringify(content));
  if (bytes > MAX_CONTENT_BYTES) {
    throw new PayloadTooLargeException(
      `Контент слишком большой (${Math.ceil(bytes / 1024 / 1024)} МБ, максимум ${MAX_CONTENT_BYTES / 1024 / 1024} МБ)`,
    );
  }
}
