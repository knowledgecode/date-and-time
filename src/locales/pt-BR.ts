/**
 * @file Brazilian Portuguese (pt-BR)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'pt-BR',
  getLongMonthList: () => ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  getShortMonthList: () => ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'],
  getLongDayOfWeekList: () => ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'],
  getShortDayOfWeekList: () => ['dom.', 'seg.', 'ter.', 'qua.', 'qui.', 'sex.', 'sáb.'],
  getNarrowDayOfWeekList: () => ['1ª', '2ª', '3ª', '4ª', '5ª', '6ª', '7ª'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
