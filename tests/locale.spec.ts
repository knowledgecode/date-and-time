import { describe, expect, test } from 'vitest';
import { format, parse } from '@/index.ts';
import de from '@/locales/de.ts';
import type { FormatterPluginObject, Locale } from '@/plugin.ts';

// Monday
const date = new Date(Date.UTC(2024, 0, 1, 9));

describe('locale with a replaced list', () => {
  const names = Array.from({ length: 12 }, (_, i) => `name${String(i + 1)}`);
  const lists = [
    ['MMMM', 'getLongMonthList', 'name1'],
    ['MMM', 'getShortMonthList', 'name1'],
    ['dddd', 'getLongDayOfWeekList', 'name2'],
    ['ddd', 'getShortDayOfWeekList', 'name2'],
    ['dd', 'getNarrowDayOfWeekList', 'name2'],
    ['AA', 'getLongUppercaseMeridiemList', 'name1'],
    ['aa', 'getLongLowercaseMeridiemList', 'name1'],
    ['A', 'getShortUppercaseMeridiemList', 'name1'],
    ['a', 'getShortLowercaseMeridiemList', 'name1']
  ] as const;

  test.each(lists)('%s alone uses %s()', (token, method, name) => {
    const locale: Locale = { ...de, [method]: () => names };

    for (const [other] of lists) {
      const expected = other === token ? name : format(date, other, { locale: de, timeZone: 'UTC' });
      expect(format(date, other, { locale, timeZone: 'UTC' })).toBe(expected);
    }
  });

  test('parse() reads the names of the list', () => {
    expect(parse('name12', 'MMM', { locale: { ...de, getShortMonthList: () => names } })).toEqual(new Date(1970, 11, 1));
  });

  test('a locale that borrows only the shared methods gets the original lists', () => {
    const { getLocale, getMonthList, getDayOfWeekList, getMeridiemList } = de;
    const locale: Locale = { getLocale, getMonthList, getDayOfWeekList, getMeridiemList };

    for (const [token] of lists) {
      expect(format(date, token, { locale, timeZone: 'UTC' })).toBe(format(date, token, { locale: de, timeZone: 'UTC' }));
    }
    expect(parse('Januar', 'MMMM', { locale })).toEqual(new Date(1970, 0, 1));
  });

  test('getMonthList() gives the list to a custom plugin', () => {
    const plugin: FormatterPluginObject = {
      NNN: (d, options, compiledObj) => options.locale.getMonthList({ style: 'short', compiledObj })[d.getMonth()]
    };

    expect(format(date, 'NNN', { locale: { ...de, getShortMonthList: () => names }, plugins: [plugin], timeZone: 'UTC' })).toBe('name1');
  });
});
