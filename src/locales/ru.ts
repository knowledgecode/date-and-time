/**
 * @file Russian (ru)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

export default createLocale({
  getLocale: () => 'ru',
  getLongMonthList: options => hasToken(options.compiledObj, /^D+$/)
    ? ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
    : ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
  getShortMonthList: options => hasToken(options.compiledObj, /^D+$/)
    ? ['янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.']
    : ['янв.', 'февр.', 'март', 'апр.', 'май', 'июнь', 'июль', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
  getLongDayOfWeekList: () => ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
  getShortDayOfWeekList: () => ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
  getNarrowDayOfWeekList: () => ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
