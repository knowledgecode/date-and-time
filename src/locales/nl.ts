/**
 * @file Dutch (nl)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'nl',
  getLongMonthList: () => ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
  getShortMonthList: () => ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
  getLongDayOfWeekList: () => ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'],
  getShortDayOfWeekList: () => ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
  getNarrowDayOfWeekList: () => ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
