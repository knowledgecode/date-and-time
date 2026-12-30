/**
 * @file Danish (da)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'da',
  getLongMonthList: () => ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'],
  getShortMonthList: () => ['jan.', 'feb.', 'mar.', 'apr.', 'maj', 'jun.', 'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'],
  getLongDayOfWeekList: () => ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'],
  getShortDayOfWeekList: () => ['søn.', 'man.', 'tirs.', 'ons.', 'tors.', 'fre.', 'lør.'],
  getNarrowDayOfWeekList: () => ['sø', 'ma', 'ti', 'on', 'to', 'fr', 'lø'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
