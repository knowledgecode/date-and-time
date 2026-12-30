/**
 * @file German (de)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const list = {
  MMMM: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  MMM: [
    ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.']
  ],
  dddd: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  ddd: [
    ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.']
  ],
  dd: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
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
  getLocale: () => 'de',
  getLongMonthList: () => list.MMMM,
  getShortMonthList: options => list.MMM[+options.compiledObj.some(token => /^[YD]+$/.test(token))],
  getLongDayOfWeekList: () => list.dddd,
  getShortDayOfWeekList: options => list.ddd[+isWithinDate(options.compiledObj)],
  getNarrowDayOfWeekList: () => list.dd,
  getLongUppercaseMeridiemList: () => list.AA,
  getLongLowercaseMeridiemList: () => list.aa,
  getShortUppercaseMeridiemList: () => list.A,
  getShortLowercaseMeridiemList: () => list.a
});
