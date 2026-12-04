import { describe, expect, test } from 'vitest';
import { Duration, format, parse } from '@/index.ts';
import numeral from '@/numerals/arab.ts';

describe('arab', () => {
  test('encode', () => {
    expect(numeral.encode('0 1 2 3 4 5 6 7 8 9')).toBe('٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩');
  });

  test('decode', () => {
    expect(numeral.decode('٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩')).toBe('0 1 2 3 4 5 6 7 8 9');
  });

  test('format', () => {
    expect(format(new Date(2025, 7, 23, 14, 5), 'DD/MM/YYYY HH:mm', { numeral })).toBe('٢٣/٠٨/٢٠٢٥ ١٤:٠٥');
  });

  test('parse', () => {
    expect(parse('٢٣/٠٨/٢٠٢٥ ١٤:٠٥', 'DD/MM/YYYY HH:mm', { numeral })).toEqual(new Date(2025, 7, 23, 14, 5));
  });

  test.each(['[٣] YYYY', '[٣٤] YYYY', '٣ YYYY'])('parse reads the literal digits that format writes: %s', (pattern) => {
    const date = new Date(2025, 0, 1);

    expect(parse(format(date, pattern, { numeral }), pattern, { numeral })).toEqual(date);
  });

  test('Duration format', () => {
    expect(new Duration(3723000).toHours().format('H:mm:ss', numeral)).toBe('١:٠٢:٠٣');
  });
});
