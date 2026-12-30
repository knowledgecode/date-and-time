/**
 * @file Hungarian (hu)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
  MMM: ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'],
  dddd: ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'],
  ddd: ['vas', 'hét', 'kedd', 'sze', 'csüt', 'pén', 'szo'],
  dd: ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'],
  A: ['DE', 'DU'],
  AA: ['DE.', 'DU.'],
  a: ['de', 'du'],
  aa: ['de.', 'du.']
};

export default createLocale({
  getLocale: () => 'hu',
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
