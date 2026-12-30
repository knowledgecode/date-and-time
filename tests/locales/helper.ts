import { describe, expect, test } from 'vitest';
import { format, parse } from '@/index.ts';
import { parser } from '@/plugins/day-of-week.ts';
import type { Locale } from '@/locale.ts';

interface LocaleStrings {
  // Two nested lists hold the names used without and with a day of the month.
  MMMM: string[] | string[][];
  MMM: string[] | string[][];
  dddd: string[];
  ddd: string[] | string[][];
  dd: string[];
  A: string[];
  AA: string[];
  a: string[];
  aa: string[];
}

interface Case {
  pattern: string;
  // Test name, when it is not the pattern
  name?: string;
  texts: string[];
  toDate: (index: number) => Date;
  // Set when parse() cannot restore the formatted date
  parsed?: Date;
}

const isNested = (names: string[] | string[][]): names is string[][] => Array.isArray(names[0]);

const getMonthCases = (pattern: string, names: string[] | string[][]): Case[] => {
  const toDate = (index: number) => new Date(1970, index, 1);

  return isNested(names)
    ? [
      { pattern, texts: names[0], toDate },
      { pattern: `${pattern} D`, texts: names[1].map(name => `${name} 1`), toDate }
    ]
    : [{ pattern, texts: names, toDate }];
};

const getWeekdayCases = (pattern: string, names: string[] | string[][]): Case[] => {
  const toDate = (index: number) => new Date(1970, 0, index + 4);
  // A weekday name does not identify a date, so parse() returns the default date.
  const parsed = new Date(1970, 0, 1);

  return isNested(names)
    ? [
      { pattern, texts: names[0], toDate, parsed },
      { pattern: `${pattern} D`, texts: names[1].map((name, index) => `${name} ${String(index + 4)}`), toDate }
    ]
    : [{ pattern, texts: names, toDate, parsed }];
};

const getCases = (strings: LocaleStrings): Case[] => [
  ...getMonthCases('MMMM', strings.MMMM),
  ...getMonthCases('MMM', strings.MMM),
  ...getWeekdayCases('dddd', strings.dddd),
  ...getWeekdayCases('ddd', strings.ddd),
  ...getWeekdayCases('dd', strings.dd),
  ...(['A', 'AA', 'a', 'aa'] as const).map(pattern => ({
    pattern,
    texts: strings[pattern],
    toDate: (index: number) => new Date(1970, 0, 1, index * 12)
  }))
];

// `older` holds the names, listed from the first one, that parse() reads and format() does not write.
export const testLocale = (locale: Locale, strings: LocaleStrings, older: Partial<LocaleStrings> = {}) => {
  const cases = getCases(strings);
  const olderCases = getCases({ ...strings, ...older })
    .filter(({ pattern }) => pattern in older)
    .map(olderCase => ({ ...olderCase, name: `${olderCase.pattern} older names` }));

  describe('formatter', () => {
    for (const { pattern, texts, toDate } of cases) {
      test(pattern, () => {
        texts.forEach((text, index) => {
          expect(format(toDate(index), pattern, { locale })).toBe(text);
        });
      });
    }
  });

  describe('parser', () => {
    for (const { pattern, name = pattern, texts, toDate, parsed } of [...cases, ...olderCases]) {
      const plugins = [parser];

      test(name, () => {
        texts.forEach((text, index) => {
          expect(parse(text, pattern, { locale, plugins })).toEqual(parsed ?? toDate(index));
        });
      });

      test(`${name} ignoreCase`, () => {
        texts.forEach((text, index) => {
          expect(parse(text, pattern, { locale, plugins, ignoreCase: true })).toEqual(parsed ?? toDate(index));
        });
      });
    }
  });
};
