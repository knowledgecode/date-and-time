/**
 * @file German (de)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

// Intl uses the form within a date for a pattern with a day, or with a time and no other field. A time is an hour
// from `h`, or one from `H` with minutes, and milliseconds or a time zone count as other fields.
const isWithinDate = (tokens: CompiledObject) => hasToken(tokens, /^D+$/)
  || !hasToken(tokens, /^[YMSZz]+$/) && (hasToken(tokens, /^h+$/) || hasToken(tokens, /^H+$/) && hasToken(tokens, /^m+$/));

export default createLocale({
  getLocale: () => 'de',
  getLongMonthList: () => ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  getShortMonthList: options => hasToken(options.compiledObj, /^[YD]+$/)
    ? ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.']
    : ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  getLongDayOfWeekList: () => ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  getShortDayOfWeekList: options => isWithinDate(options.compiledObj)
    ? ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.']
    : ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
  getNarrowDayOfWeekList: () => ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
