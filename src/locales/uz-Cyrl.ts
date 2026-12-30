/**
 * @file Uzbek (uz-Cyrl)
 */

import { createLocale } from '@/locale.ts';

const list = {
  MMMM: ['январ', 'феврал', 'март', 'апрел', 'май', 'июн', 'июл', 'август', 'сентябр', 'октябр', 'ноябр', 'декабр'],
  MMM: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  dddd: ['якшанба', 'душанба', 'сешанба', 'чоршанба', 'пайшанба', 'жума', 'шанба'],
  ddd: ['якш', 'душ', 'сеш', 'чор', 'пай', 'жум', 'шан'],
  dd: ['Як', 'Ду', 'Се', 'Чо', 'Па', 'Жу', 'Ша'],
  A: ['ТО', 'ТК'],
  AA: ['ТО', 'ТК'],
  a: ['ТО', 'ТК'],
  aa: ['ТО', 'ТК']
};

export default createLocale({
  getLocale: () => 'uz-Cyrl',
  getLongMonthList: () => list.MMMM,
  getShortMonthList: () => list.MMM,
  getLongDayOfWeekList: () => list.dddd,
  getShortDayOfWeekList: () => list.ddd,
  getNarrowDayOfWeekList: () => list.dd,
  getLongUppercaseMeridiemList: () => list.AA,
  getLongLowercaseMeridiemList: () => list.aa,
  getShortUppercaseMeridiemList: () => list.A,
  getShortLowercaseMeridiemList: () => list.a
});
