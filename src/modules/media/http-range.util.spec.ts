import { parseByteRange } from './http-range.util';

describe('parseByteRange', () => {
  const size = 1000;

  it('returns null without a Range header (serve whole file)', () => {
    expect(parseByteRange(undefined, size)).toBeNull();
    expect(parseByteRange('', size)).toBeNull();
    expect(parseByteRange('bytes=-', size)).toBeNull();
    expect(parseByteRange('items=0-10', size)).toBeNull();
  });

  it('parses an explicit range', () => {
    expect(parseByteRange('bytes=0-99', size)).toEqual({ start: 0, end: 99 });
  });

  it('parses an open-ended range up to the last byte', () => {
    expect(parseByteRange('bytes=900-', size)).toEqual({
      start: 900,
      end: 999,
    });
  });

  it('clamps an end past the file size', () => {
    expect(parseByteRange('bytes=500-5000', size)).toEqual({
      start: 500,
      end: 999,
    });
  });

  it('parses a suffix range (last N bytes)', () => {
    expect(parseByteRange('bytes=-100', size)).toEqual({
      start: 900,
      end: 999,
    });
    expect(parseByteRange('bytes=-5000', size)).toEqual({
      start: 0,
      end: 999,
    });
  });

  it('flags ranges outside the file as unsatisfiable', () => {
    expect(parseByteRange('bytes=1000-', size)).toBe('unsatisfiable');
    expect(parseByteRange('bytes=50-10', size)).toBe('unsatisfiable');
    expect(parseByteRange('bytes=-0', size)).toBe('unsatisfiable');
    expect(parseByteRange('bytes=0-', 0)).toBe('unsatisfiable');
  });
});
