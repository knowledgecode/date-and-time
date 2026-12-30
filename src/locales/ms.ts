/**
 * @file Malay (ms)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'ms',
  getLongMonthList: () => ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'],
  getShortMonthList: () => ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'],
  getLongDayOfWeekList: () => ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'],
  getShortDayOfWeekList: () => ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'],
  getNarrowDayOfWeekList: () => ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'],
  getLongUppercaseMeridiemList: () => ['PG', 'PTG'],
  getLongLowercaseMeridiemList: () => ['PG', 'PTG'],
  getShortUppercaseMeridiemList: () => ['PG', 'PTG'],
  getShortLowercaseMeridiemList: () => ['PG', 'PTG']
});
