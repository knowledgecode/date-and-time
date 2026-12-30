/**
 * @file Hungarian (hu)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'hu',
  getLongMonthList: () => ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
  getShortMonthList: () => ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'],
  getLongDayOfWeekList: () => ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'],
  getShortDayOfWeekList: () => ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'],
  getNarrowDayOfWeekList: () => ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'],
  getLongUppercaseMeridiemList: () => ['DE.', 'DU.'],
  getLongLowercaseMeridiemList: () => ['de.', 'du.'],
  getShortUppercaseMeridiemList: () => ['DE', 'DU'],
  getShortLowercaseMeridiemList: () => ['de', 'du']
});
