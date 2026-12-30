/**
 * @file Swedish (sv)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'sv',
  getLongMonthList: () => ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'],
  getShortMonthList: () => ['jan.', 'feb.', 'mars', 'apr.', 'maj', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'],
  getLongDayOfWeekList: () => ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'],
  getShortDayOfWeekList: () => ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'],
  getNarrowDayOfWeekList: () => ['sö', 'må', 'ti', 'on', 'to', 'fr', 'lö'],
  getLongUppercaseMeridiemList: () => ['fm', 'em'],
  getLongLowercaseMeridiemList: () => ['fm', 'em'],
  getShortUppercaseMeridiemList: () => ['fm', 'em'],
  getShortLowercaseMeridiemList: () => ['fm', 'em']
});
