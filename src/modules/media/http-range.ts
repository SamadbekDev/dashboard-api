export type ByteRange = { start: number; end: number };

/**
 * Parses a single `Range: bytes=…` header for a resource of `size` bytes.
 *
 * Returns
 *  - `null` when there is no (usable) range → serve the whole file with 200;
 *    multi-range and malformed headers are ignored, which RFC 9110 allows,
 *  - `'unsatisfiable'` when the range lies outside the file → answer 416,
 *  - the inclusive byte range otherwise → answer 206.
 */
export function parseRange(
  header: string | undefined,
  size: number,
): ByteRange | 'unsatisfiable' | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? '');
  if (!match || (!match[1] && !match[2])) return null;

  let start: number;
  let end: number;
  if (match[1]) {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  } else {
    // suffix range: the last N bytes
    const suffix = Number(match[2]);
    if (suffix === 0) return 'unsatisfiable';
    start = Math.max(size - suffix, 0);
    end = size - 1;
  }

  if (!Number.isSafeInteger(start) || start >= size || start > end) {
    return 'unsatisfiable';
  }
  return { start, end };
}
