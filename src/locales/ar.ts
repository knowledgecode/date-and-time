/**
 * @file Arabic (ar)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'ar',
  getLongMonthList: () => ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  getShortMonthList: () => ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  getLongDayOfWeekList: () => ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  getShortDayOfWeekList: () => ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  getNarrowDayOfWeekList: () => ['أح', 'اث', 'ثل', 'أر', 'خم', 'جم', 'سب'],
  getLongUppercaseMeridiemList: () => ['ص', 'م'],
  getLongLowercaseMeridiemList: () => ['ص', 'م'],
  getShortUppercaseMeridiemList: () => ['ص', 'م'],
  getShortLowercaseMeridiemList: () => ['ص', 'م']
});
