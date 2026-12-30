/**
 * @file English (en)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  MMM: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  dddd: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ddd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  dd: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  A: ['AM', 'PM'],
  AA: ['A.M.', 'P.M.'],
  a: ['am', 'pm'],
  aa: ['a.m.', 'p.m.']
};

export default createLocale({
  getLocale: () => 'en',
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
