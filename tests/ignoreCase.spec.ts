import { describe, expect, test } from 'vitest';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { format, isValid, parse } from '@/index.ts';
import { parser } from '@/plugins/day-of-week.ts';
import type { Locale } from '@/locale.ts';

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
