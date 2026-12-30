/**
 * @file Finnish (fi)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: [
    ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'],
    ['tammikuuta', 'helmikuuta', 'maaliskuuta', 'huhtikuuta', 'toukokuuta', 'kesäkuuta', 'heinäkuuta', 'elokuuta', 'syyskuuta', 'lokakuuta', 'marraskuuta', 'joulukuuta']
  ],
  MMM: ['tammi', 'helmi', 'maalis', 'huhti', 'touko', 'kesä', 'heinä', 'elo', 'syys', 'loka', 'marras', 'joulu'],
  dddd: ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'],
  ddd: ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'],
  dd: ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'],
  A: ['ap.', 'ip.'],
  AA: ['ap.', 'ip.'],
  a: ['ap.', 'ip.'],
  aa: ['ap.', 'ip.']
};

export default createLocale({
  getLocale: () => 'fi',
  getLongMonthList: options => list.MMMM[+options.compiledObj.some(token => /^D+$/.test(token))],
  getShortMonthList: () => list.MMM,
  getLongDayOfWeekList: () => list.dddd,
  getShortDayOfWeekList: () => list.ddd,
  getNarrowDayOfWeekList: () => list.dd,
  getLongUppercaseMeridiemList: () => list.AA,
  getLongLowercaseMeridiemList: () => list.aa,
  getShortUppercaseMeridiemList: () => list.A,
  getShortLowercaseMeridiemList: () => list.a
});
