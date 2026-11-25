import { parseRange } from './http-range';

describe('parseRange', () => {
  const size = 1000;

  it.each([
    [undefined],
    [''],
    ['items=0-5'],
    ['bytes=-'],
    ['bytes=abc'],
    // multi-range is ignored (full response), which RFC 9110 permits
    ['bytes=0-1,5-6'],
  ])('ignores %p', (header) => {
    expect(parseRange(header, size)).toBeNull();
  });

  it.each([
    ['bytes=0-499', { start: 0, end: 499 }],
    ['bytes=500-', { start: 500, end: 999 }],
    ['bytes=900-5000', { start: 900, end: 999 }],
    ['bytes=-100', { start: 900, end: 999 }],
    ['bytes=-5000', { start: 0, end: 999 }],
    ['bytes=0-0', { start: 0, end: 0 }],
  ])('parses %s', (header, expected) => {
    expect(parseRange(header, size)).toEqual(expected);
  });

  it.each([
    ['bytes=1000-'],
    ['bytes=2000-3000'],
    ['bytes=500-100'],
    ['bytes=-0'],
    ['bytes=99999999999999999999-'],
  ])('answers 416 for %s', (header) => {
    expect(parseRange(header, size)).toBe('unsatisfiable');
  });

  it('treats every range on an empty file as unsatisfiable', () => {
    expect(parseRange('bytes=0-', 0)).toBe('unsatisfiable');
  });
});
