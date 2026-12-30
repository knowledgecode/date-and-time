/**
 * @file Chinese (zh-Hant)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'zh-Hant',
  getLongMonthList: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  getShortMonthList: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  getLongDayOfWeekList: () => ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
  getShortDayOfWeekList: () => ['週日', '週一', '週二', '週三', '週四', '週五', '週六'],
  getNarrowDayOfWeekList: () => ['日', '一', '二', '三', '四', '五', '六'],
  getLongUppercaseMeridiemList: () => ['上午', '下午'],
  getLongLowercaseMeridiemList: () => ['上午', '下午'],
  getShortUppercaseMeridiemList: () => ['上午', '下午'],
  getShortLowercaseMeridiemList: () => ['上午', '下午']
});
