/**
 * @file Turkish (tr)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'tr',
  getLongMonthList: () => ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
  getShortMonthList: () => ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
  getLongDayOfWeekList: () => ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
  getShortDayOfWeekList: () => ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
  getNarrowDayOfWeekList: () => ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'],
  getLongUppercaseMeridiemList: () => ['ÖÖ', 'ÖS'],
  getLongLowercaseMeridiemList: () => ['ÖÖ', 'ÖS'],
  getShortUppercaseMeridiemList: () => ['ÖÖ', 'ÖS'],
  getShortLowercaseMeridiemList: () => ['ÖÖ', 'ÖS']
});
