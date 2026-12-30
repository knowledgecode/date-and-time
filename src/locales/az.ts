/**
 * @file Azerbaijani (az)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const list = {
  MMMM: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
  MMM: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'],
  dddd: ['bazar', 'bazar ertəsi', 'çərşənbə axşamı', 'çərşənbə', 'cümə axşamı', 'cümə', 'şənbə'],
  ddd: [
    ['B.', 'B.E.', 'Ç.A.', 'Ç.', 'C.A.', 'C.', 'Ş.'],
    ['B.', 'B.e.', 'Ç.a.', 'Ç.', 'C.a.', 'C.', 'Ş.']
  ],
  dd: ['7', '1', '2', '3', '4', '5', '6'],
  A: ['AM', 'PM'],
  AA: ['A.M.', 'P.M.'],
  a: ['am', 'pm'],
  aa: ['a.m.', 'p.m.']
};

// Intl uses the form within a date for a pattern with a day, or with a time and no other field. A time is an hour
// from `h`, or one from `H` with minutes, and milliseconds or a time zone count as other fields.
const isWithinDate = (tokens: CompiledObject) => {
  const has = (pattern: RegExp) => tokens.some(token => pattern.test(token));
  return has(/^D+$/) || !has(/^[YMSZz]+$/) && (has(/^h+$/) || has(/^H+$/) && has(/^m+$/));
};

export default createLocale({
  getLocale: () => 'az',
  getLongMonthList: () => list.MMMM,
  getShortMonthList: () => list.MMM,
  getLongDayOfWeekList: () => list.dddd,
  getShortDayOfWeekList: options => list.ddd[+isWithinDate(options.compiledObj)],
  getNarrowDayOfWeekList: () => list.dd,
  getLongUppercaseMeridiemList: () => list.AA,
  getLongLowercaseMeridiemList: () => list.aa,
  getShortUppercaseMeridiemList: () => list.A,
  getShortLowercaseMeridiemList: () => list.a
});
