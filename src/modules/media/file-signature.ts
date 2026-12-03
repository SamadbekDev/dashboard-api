export type DetectedMedia = {
  /** Canonical MIME type, decided from the file's bytes — never from the client. */
  mime: string;
  /** Extension (with dot) matching the detected type. */
  ext: string;
};

const startsWith = (buf: Buffer, bytes: number[], offset = 0) =>
  buf.length >= offset + bytes.length &&
  bytes.every((byte, i) => buf[offset + i] === byte);

const ascii = (buf: Buffer, start: number, end: number) =>
  buf.subarray(start, end).toString('latin1');

/** Prolog allowed before <svg>: BOM, whitespace, <?xml?>, comments, <!DOCTYPE>. */
const SVG_START =
  /^(?:\s|<\?xml[^>]*\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>)*<svg[\s>/]/i;

/** Active content that makes an SVG unsafe when opened directly in a browser. */
const SVG_ACTIVE_CONTENT =
  /<\s*(?:script|foreignObject|iframe|embed|object)\b|\son[a-z]+\s*=|(?:href|src)\s*=\s*["']?\s*(?:javascript|vbscript):/i;

export function isSvg(buffer: Buffer): boolean {
  const head = buffer
    .subarray(0, 4096)
    .toString('utf8')
    .replace(/^\uFEFF/, '');
  return SVG_START.test(head);
}

export function svgHasActiveContent(buffer: Buffer): boolean {
  return SVG_ACTIVE_CONTENT.test(buffer.toString('utf8'));
}

/**
 * Identifies the allowed upload types by their magic bytes. The multipart
 * `Content-Type` is chosen by the client, so on its own it would let anyone
 * store an HTML/JS payload labelled "image/png".
 */
export function detectMedia(buffer: Buffer): DetectedMedia | null {
  if (startsWith(buffer, [0xff, 0xd8, 0xff])) {
    return { mime: 'image/jpeg', ext: '.jpg' };
  }
  if (startsWith(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return { mime: 'image/png', ext: '.png' };
  }
  const gif = ascii(buffer, 0, 6);
  if (gif === 'GIF87a' || gif === 'GIF89a') {
    return { mime: 'image/gif', ext: '.gif' };
  }
  if (ascii(buffer, 0, 4) === 'RIFF' && ascii(buffer, 8, 12) === 'WEBP') {
    return { mime: 'image/webp', ext: '.webp' };
  }
  if (ascii(buffer, 4, 8) === 'ftyp') {
    return { mime: 'video/mp4', ext: '.mp4' };
  }
  if (startsWith(buffer, [0x1a, 0x45, 0xdf, 0xa3])) {
    return { mime: 'video/webm', ext: '.webm' };
  }
  if (isSvg(buffer)) {
    return { mime: 'image/svg+xml', ext: '.svg' };
  }
  return detectDocument(buffer);
}

export const PDF_MIME = 'application/pdf';
export const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
export const XLSX_MIME =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

/** Documents editors attach to the site (PDF, Word, Excel). */
export function isDocumentMime(mime: string): boolean {
  return mime === PDF_MIME || mime === DOCX_MIME || mime === XLSX_MIME;
}

/**
 * PDF by its header; DOCX / XLSX are ZIP packages, recognised by the part
 * names in the archive's directory (`[Content_Types].xml` + `word/` or `xl/`).
 */
function detectDocument(buffer: Buffer): DetectedMedia | null {
  if (ascii(buffer, 0, 5) === '%PDF-') {
    return { mime: PDF_MIME, ext: '.pdf' };
  }
  if (!startsWith(buffer, [0x50, 0x4b, 0x03, 0x04])) return null;
  const names = buffer.toString('latin1');
  if (!names.includes('[Content_Types].xml')) return null;
  if (names.includes('word/document.xml')) {
    return { mime: DOCX_MIME, ext: '.docx' };
  }
  if (names.includes('xl/workbook.xml')) {
    return { mime: XLSX_MIME, ext: '.xlsx' };
  }
  return null;
}
