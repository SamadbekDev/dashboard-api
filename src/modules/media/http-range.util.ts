export type ByteRange = { start: number; end: number };

/**
 * Parses a single-range HTTP `Range` header against a resource of `size` bytes.
 *
 * @returns `null` when there is no usable range (serve the whole file),
 *          `'unsatisfiable'` when the range lies outside the file (answer 416),
 *          otherwise the inclusive byte range to send (answer 206).
 */
export function parseByteRange(
  header: string | undefined,
  size: number,
): ByteRange | 'unsatisfiable' | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec((header ?? '').trim());
  if (!match || (!match[1] && !match[2])) return null;

  let start: number;
  let end: number;
  if (match[1]) {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  } else {
    // Suffix range: the last N bytes.
    const suffix = Number(match[2]);
    if (suffix === 0) return 'unsatisfiable';
    start = Math.max(size - suffix, 0);
    end = size - 1;
  }

  if (start >= size || start > end) return 'unsatisfiable';
  return { start, end };
}
