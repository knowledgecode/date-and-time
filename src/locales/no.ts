/**
 * @file Norwegian (no)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

export default createLocale({
  getLocale: () => 'no',
  getLongMonthList: () => ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'],
  getShortMonthList: options => hasToken(options.compiledObj, /^[YD]+$/)
    ? ['jan.', 'feb.', 'mars', 'apr.', 'mai', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'des.']
    : ['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'des'],
  getLongDayOfWeekList: () => ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'],
  getShortDayOfWeekList: () => ['søn.', 'man.', 'tir.', 'ons.', 'tor.', 'fre.', 'lør.'],
  getNarrowDayOfWeekList: () => ['søn.', 'man.', 'tir.', 'ons.', 'tor.', 'fre.', 'lør.'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
