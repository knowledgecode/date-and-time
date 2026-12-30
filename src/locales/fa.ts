/**
 * @file Persian (fa)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'],
  MMM: ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'],
  dddd: ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
  ddd: ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
  dd: ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'],
  A: ['قبل‌ازظهر', 'بعدازظهر'],
  AA: ['قبل‌ازظهر', 'بعدازظهر'],
  a: ['قبل‌ازظهر', 'بعدازظهر'],
  aa: ['قبل‌ازظهر', 'بعدازظهر']
};

export default createLocale({
  getLocale: () => 'fa',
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
