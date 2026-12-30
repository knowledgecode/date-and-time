/**
 * @file Indonesian (id)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'id',
  getLongMonthList: () => ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
  getShortMonthList: () => ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  getLongDayOfWeekList: () => ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
  getShortDayOfWeekList: () => ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
  getNarrowDayOfWeekList: () => ['Mg', 'Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
