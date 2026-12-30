/**
 * @file Persian (fa)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'fa',
  getLongMonthList: () => ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'],
  getShortMonthList: () => ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'],
  getLongDayOfWeekList: () => ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
  getShortDayOfWeekList: () => ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
  getNarrowDayOfWeekList: () => ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'],
  getLongUppercaseMeridiemList: () => ['قبل‌ازظهر', 'بعدازظهر'],
  getLongLowercaseMeridiemList: () => ['قبل‌ازظهر', 'بعدازظهر'],
  getShortUppercaseMeridiemList: () => ['قبل‌ازظهر', 'بعدازظهر'],
  getShortLowercaseMeridiemList: () => ['قبل‌ازظهر', 'بعدازظهر']
});
