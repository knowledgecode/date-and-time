/**
 * @file European Portuguese (pt-PT)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'pt-PT',
  getLongMonthList: () => ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  getShortMonthList: () => ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'],
  getLongDayOfWeekList: () => ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'],
  getShortDayOfWeekList: () => ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
  getNarrowDayOfWeekList: () => ['Do', '2ª', '3ª', '4ª', '5ª', '6ª', 'Sa'],
  getLongUppercaseMeridiemList: () => ['da manhã', 'da tarde'],
  getLongLowercaseMeridiemList: () => ['da manhã', 'da tarde'],
  getShortUppercaseMeridiemList: () => ['da manhã', 'da tarde'],
  getShortLowercaseMeridiemList: () => ['da manhã', 'da tarde']
});
