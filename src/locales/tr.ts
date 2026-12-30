/**
 * @file Turkish (tr)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
  MMM: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
  dddd: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
  ddd: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
  dd: ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'],
  A: ['ÖÖ', 'ÖS'],
  AA: ['ÖÖ', 'ÖS'],
  a: ['ÖÖ', 'ÖS'],
  aa: ['ÖÖ', 'ÖS']
};

export default createLocale({
  getLocale: () => 'tr',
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
