import { describe, expect, test } from 'vitest';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { format, isValid, parse } from '@/index.ts';
import el from '@/locales/el.ts';
import fr from '@/locales/fr.ts';
import { parser } from '@/plugins/day-of-week.ts';
import type { Locale, LocaleOptions } from '@/locale.ts';

const importLocales = async () => {
  const names = (await readdir('src/locales')).filter(name => name.endsWith('.ts')).sort();
  const locales: Locale[] = [];

  for (const name of names) {
    locales.push((await import(join('../src/locales', name)) as { default: Locale }).default);
  }
  return locales;
};

describe('ignoreCase reads upper-cased names', async () => {
  const locales = await importLocales();

  for (const locale of locales) {
    const code = locale.getLocale();
    const upper = (str: string) => str.toLocaleUpperCase(code);

    test(code, () => {
      for (const token of ['MMMM', 'MMM']) {
        for (let month = 0; month < 12; month++) {
          const name = format(new Date(1970, month, 1), token, { locale });
          expect(parse(upper(name), token, { locale, ignoreCase: true }).getMonth()).toBe(month);
        }
      }
      for (const token of ['dddd', 'ddd', 'dd']) {
        for (let day = 0; day < 7; day++) {
          const name = format(new Date(1970, 0, 4 + day), token, { locale });
          expect(isValid(upper(name), token, { locale, ignoreCase: true, plugins: [parser] })).toBe(true);
        }
      }
      for (const token of ['A', 'AA', 'a', 'aa']) {
        for (const hour of [0, 12]) {
          const name = format(new Date(1970, 0, 1, hour), token, { locale });
          expect(parse(upper(name), token, { locale, ignoreCase: true }).getHours()).toBe(hour);
        }
      }
    });
  }
});

describe('ignoreCase in Greek', () => {
  test.each([
    ['ΜΑΙΟΣ', 'MMMM'],
    ['μαιος', 'MMMM'],
    ['Μάιος', 'MMMM'],
    ['Μαίος', 'MMMM'],
    ['1 ΜΑΙΟΥ', 'D MMMM'],
    ['ΜΑΙ', 'MMM']
  ])('reads May with or without accents: %s', (str, pattern) => {
    expect(parse(str, pattern, { locale: el, ignoreCase: true })).toEqual(new Date(1970, 4, 1));
  });

  test.each([
    ['Ιανουάριος.ΠΜ', 'MMMM.A'],
    ['Ιανουάριος:ΠΜ', 'MMMM:A'],
    ['ΙανουάριοςΠΜ', 'MMMMA'],
    ['ΙΑΝΟΥΑΡΙΟΣ.Δευτέρα', 'MMMM.dddd'],
    ['ΜΑΙΟΣ.ΠΜ', 'MMMM.A']
  ])('reads a month name that ends in a sigma before another name: %s', (str, pattern) => {
    expect(isValid(str, pattern, { locale: el, ignoreCase: true, plugins: [parser] })).toBe(true);
  });

  test.each([
    ['Ιανουα\u0301ριος', 'MMMM'],
    ['Ιανουα\u0301ριος trailing', 'MMMM...'],
    ['ΙΑΝΟΥΑΡΙ\u0301ΟΥ01', 'MMMMDD']
  ])('reads a month name written with a separate accent: %s', (str, pattern) => {
    expect(parse(str, pattern, { locale: el, ignoreCase: true })).toEqual(new Date(1970, 0, 1));
  });

  test('reads the longest month name written with a separate accent', () => {
    expect(parse('Σεπτε\u0301μβριος', 'MMMM', { locale: el, ignoreCase: true })).toEqual(new Date(1970, 8, 1));
  });

  test.each([
    ['Μάιος', 'MMMM'],
    ['ΜΑΪΟΣ', 'MMMM'],
    ['1 Μαΐου', 'D MMMM'],
    ['Μαΐ', 'MMM']
  ])('reads May written with separate accents: %s', (str, pattern) => {
    expect(parse(str.normalize('NFD'), pattern, { locale: el, ignoreCase: true })).toEqual(new Date(1970, 4, 1));
  });

  test('reads a weekday name that ends in a separate accent', () => {
    expect(isValid('Κυριακη\u0301', 'dddd', { locale: el, ignoreCase: true, plugins: [parser] })).toBe(true);
  });

  test.each([
    ['ΙΑΝΟΥΑΡΙ\u0301ΟΥ01', 'MMMM[Υ]DD'],
    ['ΜΑΙ\u0301ΟΥ01', 'MMMM[Υ]DD']
  ])('does not read the last letter of a month name twice: %s', (str, pattern) => {
    expect(isValid(str, pattern, { locale: el, ignoreCase: true })).toBe(false);
  });

  test('requires the accents without ignoreCase', () => {
    expect(isValid('Μάιος', 'MMMM', { locale: el })).toBe(true);
    expect(isValid('Μαιος', 'MMMM', { locale: el })).toBe(false);
  });
});

test('ignoreCase reads a name written with a ligature before an ellipsis', () => {
  expect(parse('Augu\uFB06 trailing', 'MMMM...', { ignoreCase: true })).toEqual(new Date(1970, 7, 1));
});

test('ignoreCase reads a separate accent that a language keeps in capitals', () => {
  expect(parse('FÉVRIER'.normalize('NFD'), 'MMMM', { locale: fr, ignoreCase: true })).toEqual(new Date(1970, 1, 1));
});

test('ignoreCase requires the accents that a language keeps in capitals', () => {
  expect(isValid('AOÛT', 'MMMM', { locale: fr, ignoreCase: true })).toBe(true);
  expect(isValid('AOUT', 'MMMM', { locale: fr, ignoreCase: true })).toBe(false);
});

test.each([true, false])('every name list of the locale receives ignoreCase: %s', ignoreCase => {
  const tokens = ['MMMM', 'MMM', 'dddd', 'ddd', 'dd', 'AA', 'A', 'aa', 'a'];
  const received: LocaleOptions['ignoreCase'][] = [];
  const getNames = (options: LocaleOptions) => {
    received.push(options.ignoreCase);
    return ['name'];
  };
  const locale: Locale = { getLocale: () => 'en', getMonthList: getNames, getDayOfWeekList: getNames, getMeridiemList: getNames };

  for (const token of tokens) {
    parse('name', token, { locale, ignoreCase, plugins: [parser] });
  }
  expect(received).toEqual(tokens.map(() => ignoreCase));
});
