/**
 * @file Spanish (es)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'es',
  getLongMonthList: () => ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  getShortMonthList: () => ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'],
  getLongDayOfWeekList: () => ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  getShortDayOfWeekList: () => ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
  getNarrowDayOfWeekList: () => ['do', 'lu', 'ma', 'mi', 'ju', 'vi', 'sá'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
