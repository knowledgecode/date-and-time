/**
 * @file Italian (it)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'it',
  getLongMonthList: () => ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  getShortMonthList: () => ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
  getLongDayOfWeekList: () => ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'],
  getShortDayOfWeekList: () => ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'],
  getNarrowDayOfWeekList: () => ['Do', 'Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
