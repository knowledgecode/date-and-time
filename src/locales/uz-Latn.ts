/**
 * @file Uzbek (uz-Latn)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

export default createLocale({
  getLocale: () => 'uz-Latn',
  getLongMonthList: options => hasToken(options.compiledObj, /^[YD]+$/)
    ? ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
    : ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'],
  getShortMonthList: options => hasToken(options.compiledObj, /^[YD]+$/)
    ? ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek']
    : ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'],
  getLongDayOfWeekList: () => ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'],
  getShortDayOfWeekList: () => ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'],
  getNarrowDayOfWeekList: () => ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'],
  getLongUppercaseMeridiemList: () => ['TO', 'TK'],
  getLongLowercaseMeridiemList: () => ['TO', 'TK'],
  getShortUppercaseMeridiemList: () => ['TO', 'TK'],
  getShortLowercaseMeridiemList: () => ['TO', 'TK']
});
