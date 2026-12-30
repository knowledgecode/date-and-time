/**
 * @file Swedish (sv)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'],
  MMM: ['jan.', 'feb.', 'mars', 'apr.', 'maj', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'],
  dddd: ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'],
  ddd: ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'],
  dd: ['sö', 'må', 'ti', 'on', 'to', 'fr', 'lö'],
  A: ['fm', 'em'],
  AA: ['fm', 'em'],
  a: ['fm', 'em'],
  aa: ['fm', 'em']
};

export default createLocale({
  getLocale: () => 'sv',
  getLongMonthList: () => list.MMMM,
  getShortMonthList: () => list.MMM,
  getLongDayOfWeekList: () => list.dddd,
  getShortDayOfWeekList: () => list.ddd,
  getNarrowDayOfWeekList: () => list.dd,
  getLongUppercaseMeridiemList: () => list.AA,
  getLongLowercaseMeridiemList: () => list.aa,
  getShortUppercaseMeridiemList: () => list.A,
  getShortLowercaseMeridiemList: () => list.a
});
