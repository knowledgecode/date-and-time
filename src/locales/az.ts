/**
 * @file Azerbaijani (az)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

// Intl uses the form within a date for a pattern with a day, or with a time and no other field. A time is an hour
// from `h`, or one from `H` with minutes, and milliseconds or a time zone count as other fields.
const isWithinDate = (tokens: CompiledObject) => hasToken(tokens, /^D+$/)
  || !hasToken(tokens, /^[YMSZz]+$/) && (hasToken(tokens, /^h+$/) || hasToken(tokens, /^H+$/) && hasToken(tokens, /^m+$/));

export default createLocale({
  getLocale: () => 'az',
  getLongMonthList: () => ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
  getShortMonthList: () => ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'],
  getLongDayOfWeekList: () => ['bazar', 'bazar ertəsi', 'çərşənbə axşamı', 'çərşənbə', 'cümə axşamı', 'cümə', 'şənbə'],
  getShortDayOfWeekList: options => isWithinDate(options.compiledObj)
    ? ['B.', 'B.e.', 'Ç.a.', 'Ç.', 'C.a.', 'C.', 'Ş.']
    : ['B.', 'B.E.', 'Ç.A.', 'Ç.', 'C.A.', 'C.', 'Ş.'],
  getNarrowDayOfWeekList: () => ['7', '1', '2', '3', '4', '5', '6'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
