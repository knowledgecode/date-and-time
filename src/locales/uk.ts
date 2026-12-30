/**
 * @file Ukrainian (uk)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

export default createLocale({
  getLocale: () => 'uk',
  getLongMonthList: options => hasToken(options.compiledObj, /^D+$/)
    ? ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня']
    : ['січень', 'лютий', 'березень', 'квітень', 'травень', 'червень', 'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'],
  getShortMonthList: () => ['січ.', 'лют.', 'бер.', 'квіт.', 'трав.', 'черв.', 'лип.', 'серп.', 'вер.', 'жовт.', 'лист.', 'груд.'],
  getLongDayOfWeekList: () => ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота'],
  getShortDayOfWeekList: () => ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  getNarrowDayOfWeekList: () => ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  getLongUppercaseMeridiemList: () => ['дп', 'пп'],
  getLongLowercaseMeridiemList: () => ['дп', 'пп'],
  getShortUppercaseMeridiemList: () => ['дп', 'пп'],
  getShortLowercaseMeridiemList: () => ['дп', 'пп']
});
