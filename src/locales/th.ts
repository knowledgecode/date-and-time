/**
 * @file Thai (th)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'th',
  getLongMonthList: () => ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'],
  getShortMonthList: () => ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
  getLongDayOfWeekList: () => ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'],
  // format() writes the first 7 names. The day-of-week plugin also reads the next 7, other spellings in the same order.
  getShortDayOfWeekList: () => ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์', 'อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'],
  getNarrowDayOfWeekList: () => ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'],
  getLongUppercaseMeridiemList: () => ['ก่อนเที่ยง', 'หลังเที่ยง'],
  getLongLowercaseMeridiemList: () => ['ก่อนเที่ยง', 'หลังเที่ยง'],
  getShortUppercaseMeridiemList: () => ['ก่อนเที่ยง', 'หลังเที่ยง'],
  getShortLowercaseMeridiemList: () => ['ก่อนเที่ยง', 'หลังเที่ยง']
});
