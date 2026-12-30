/**
 * @file Polish (pl)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

export default createLocale({
  getLocale: () => 'pl',
  getLongMonthList: options => hasToken(options.compiledObj, /^D+$/)
    ? ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia']
    : ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'],
  getShortMonthList: () => ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'],
  getLongDayOfWeekList: () => ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'],
  getShortDayOfWeekList: () => ['niedz.', 'pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.'],
  getNarrowDayOfWeekList: () => ['ndz.', 'pn.', 'wt.', 'śr.', 'cz.', 'pt.', 'so.'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
