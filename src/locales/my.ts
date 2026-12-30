/**
 * @file Burmese (my)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'my',
  getLongMonthList: () => ['ဇန်နဝါရီ', 'ဖေဖော်ဝါရီ', 'မတ်', 'ဧပြီ', 'မေ', 'ဇွန်', 'ဇူလိုင်', 'ဩဂုတ်', 'စက်တင်ဘာ', 'အောက်တိုဘာ', 'နိုဝင်ဘာ', 'ဒီဇင်ဘာ'],
  getShortMonthList: () => ['ဇန်', 'ဖေ', 'မတ်', 'ဧ', 'မေ', 'ဇွန်', 'ဇူ', 'ဩ', 'စက်', 'အောက်', 'နို', 'ဒီ'],
  getLongDayOfWeekList: () => ['တနင်္ဂနွေ', 'တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓဟူး', 'ကြာသပတေး', 'သောကြာ', 'စနေ'],
  getShortDayOfWeekList: () => ['တနင်္ဂနွေ', 'တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓဟူး', 'ကြာသပတေး', 'သောကြာ', 'စနေ'],
  getNarrowDayOfWeekList: () => ['နွေ', 'လာ', 'ဂါ', 'ဟူး', 'တေး', 'ကြာ', 'နေ'],
  getLongUppercaseMeridiemList: () => ['နံနက်', 'ညနေ'],
  getLongLowercaseMeridiemList: () => ['နံနက်', 'ညနေ'],
  getShortUppercaseMeridiemList: () => ['နံနက်', 'ညနေ'],
  getShortLowercaseMeridiemList: () => ['နံနက်', 'ညနေ']
});
