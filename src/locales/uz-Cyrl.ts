/**
 * @file Uzbek (uz-Cyrl)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'uz-Cyrl',
  getLongMonthList: () => ['январ', 'феврал', 'март', 'апрел', 'май', 'июн', 'июл', 'август', 'сентябр', 'октябр', 'ноябр', 'декабр'],
  getShortMonthList: () => ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  getLongDayOfWeekList: () => ['якшанба', 'душанба', 'сешанба', 'чоршанба', 'пайшанба', 'жума', 'шанба'],
  getShortDayOfWeekList: () => ['якш', 'душ', 'сеш', 'чор', 'пай', 'жум', 'шан'],
  getNarrowDayOfWeekList: () => ['Як', 'Ду', 'Се', 'Чо', 'Па', 'Жу', 'Ша'],
  getLongUppercaseMeridiemList: () => ['ТО', 'ТК'],
  getLongLowercaseMeridiemList: () => ['ТО', 'ТК'],
  getShortUppercaseMeridiemList: () => ['ТО', 'ТК'],
  getShortLowercaseMeridiemList: () => ['ТО', 'ТК']
});
