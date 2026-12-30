import { describe, expect, test } from 'vitest';
import { format, isValid, parse } from '@/index.ts';
import de from '@/locales/de.ts';
import type { FormatterPluginObject, Locale } from '@/plugin.ts';

// Monday
const date = new Date(Date.UTC(2024, 0, 1, 9));

describe('form of a German month name', () => {
  test.each([
    ['MMM', 'Jan'],
    ['MMM HH:mm', 'Jan 09:00'],
    ['MMM [YD]', 'Jan YD'],
    ['MMM YYYY', 'Jan. 2024'],
    ['MMM YY', 'Jan. 24'],
    ['D MMM', '1 Jan.']
  ])('format() with %s', (pattern, text) => {
    expect(format(date, pattern, { locale: de, timeZone: 'UTC' })).toBe(text);
  });

  test.each([
    ['Jan', 'MMM', true],
    ['Jan.', 'MMM', false],
    ['Jan.', 'MMM.', true],
    ['Jan. 2024', 'MMM YYYY', true],
    ['Jan 2024', 'MMM YYYY', false]
  ])('parse() accepts %s with %s: %s', (text, pattern, expected) => {
    expect(isValid(text, pattern, { locale: de })).toBe(expected);
  });

  test('a copy of the locale can choose the names by the tokens', () => {
    const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
    const locale: Locale = {
      ...de,
      getShortMonthList: options => options.compiledObj.includes('D') ? de.getShortMonthList(options) : months
    };

    expect(format(date, 'D MMM YYYY', { locale, timeZone: 'UTC' })).toBe('1 Jan. 2024');
    expect(format(date, 'MMM YYYY', { locale, timeZone: 'UTC' })).toBe('Jan 2024');
    expect(parse('Jan 2024', 'MMM YYYY', { locale })).toEqual(new Date(2024, 0, 1));
  });
});

test.each([
  ['ddd', 'Mo'],
  ['ddd D', 'Mo. 1'],
  ['ddd MMM YYYY', 'Mo Jan. 2024'],
  ['ddd HH', 'Mo 09'],
  ['ddd HH:mm', 'Mo. 09:00'],
  ['ddd h A', 'Mo. 9 AM'],
  ['ddd HH:mm:ss.SSS', 'Mo 09:00:00.000'],
  ['ddd HH:mm Z', 'Mo 09:00 +0000']
])('form of a German weekday name in format() with %s', (pattern, text) => {
  expect(format(date, pattern, { locale: de, timeZone: 'UTC' })).toBe(text);
});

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
