/**
 * @file Finnish (fi)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

export default createLocale({
  getLocale: () => 'fi',
  getLongMonthList: options => hasToken(options.compiledObj, /^D+$/)
    ? ['tammikuuta', 'helmikuuta', 'maaliskuuta', 'huhtikuuta', 'toukokuuta', 'kesäkuuta', 'heinäkuuta', 'elokuuta', 'syyskuuta', 'lokakuuta', 'marraskuuta', 'joulukuuta']
    : ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'],
  getShortMonthList: () => ['tammi', 'helmi', 'maalis', 'huhti', 'touko', 'kesä', 'heinä', 'elo', 'syys', 'loka', 'marras', 'joulu'],
  getLongDayOfWeekList: () => ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'],
  getShortDayOfWeekList: () => ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'],
  getNarrowDayOfWeekList: () => ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'],
  getLongUppercaseMeridiemList: () => ['ap.', 'ip.'],
  getLongLowercaseMeridiemList: () => ['ap.', 'ip.'],
  getShortUppercaseMeridiemList: () => ['ap.', 'ip.'],
  getShortLowercaseMeridiemList: () => ['ap.', 'ip.']
});
