/**
 * @file Japanese (ja)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'ja',
  getLongMonthList: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  getShortMonthList: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  getLongDayOfWeekList: () => ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'],
  getShortDayOfWeekList: () => ['日', '月', '火', '水', '木', '金', '土'],
  getNarrowDayOfWeekList: () => ['日', '月', '火', '水', '木', '金', '土'],
  getLongUppercaseMeridiemList: () => ['午前', '午後'],
  getLongLowercaseMeridiemList: () => ['午前', '午後'],
  getShortUppercaseMeridiemList: () => ['午前', '午後'],
  getShortLowercaseMeridiemList: () => ['午前', '午後']
});
