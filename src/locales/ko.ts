/**
 * @file Korean (ko)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'ko',
  getLongMonthList: () => ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  getShortMonthList: () => ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  getLongDayOfWeekList: () => ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
  getShortDayOfWeekList: () => ['일', '월', '화', '수', '목', '금', '토'],
  getNarrowDayOfWeekList: () => ['일', '월', '화', '수', '목', '금', '토'],
  getLongUppercaseMeridiemList: () => ['오전', '오후'],
  getLongLowercaseMeridiemList: () => ['오전', '오후'],
  getShortUppercaseMeridiemList: () => ['오전', '오후'],
  getShortLowercaseMeridiemList: () => ['오전', '오후']
});
