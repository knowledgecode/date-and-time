/**
 * @file Serbian (sr-Latn)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'sr-Latn',
  getLongMonthList: () => ['januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'],
  getShortMonthList: () => ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec'],
  getLongDayOfWeekList: () => ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'],
  getShortDayOfWeekList: () => ['ned', 'pon', 'uto', 'sre', 'čet', 'pet', 'sub'],
  getNarrowDayOfWeekList: () => ['ne', 'po', 'ut', 'sr', 'če', 'pe', 'su'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
