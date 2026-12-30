/**
 * @file Ukrainian (uk)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: [
    ['січень', 'лютий', 'березень', 'квітень', 'травень', 'червень', 'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'],
    ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня']
  ],
  MMM: ['січ.', 'лют.', 'бер.', 'квіт.', 'трав.', 'черв.', 'лип.', 'серп.', 'вер.', 'жовт.', 'лист.', 'груд.'],
  dddd: ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота'],
  ddd: ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  dd: ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  A: ['дп', 'пп'],
  AA: ['дп', 'пп'],
  a: ['дп', 'пп'],
  aa: ['дп', 'пп']
};

export default createLocale({
  getLocale: () => 'uk',
  getLongMonthList: options => list.MMMM[+options.compiledObj.some(token => /^D+$/.test(token))],
  getShortMonthList: () => list.MMM,
  getLongDayOfWeekList: () => list.dddd,
  getShortDayOfWeekList: () => list.ddd,
  getNarrowDayOfWeekList: () => list.dd,
  getLongUppercaseMeridiemList: () => list.AA,
  getLongLowercaseMeridiemList: () => list.aa,
  getShortUppercaseMeridiemList: () => list.A,
  getShortLowercaseMeridiemList: () => list.a
});
