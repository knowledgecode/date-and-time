/**
 * @file European Portuguese (pt-PT)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  MMM: ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'],
  dddd: ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'],
  ddd: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
  dd: ['Do', '2ª', '3ª', '4ª', '5ª', '6ª', 'Sa'],
  A: ['da manhã', 'da tarde'],
  AA: ['da manhã', 'da tarde'],
  a: ['da manhã', 'da tarde'],
  aa: ['da manhã', 'da tarde']
};

export default createLocale({
  getLocale: () => 'pt-PT',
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
