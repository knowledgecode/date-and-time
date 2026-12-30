/**
 * @file Serbian (sr-Cyrl)
 */

import { createLocale } from '@/locale.ts';

export default createLocale({
  getLocale: () => 'sr-Cyrl',
  getLongMonthList: () => ['јануар', 'фебруар', 'март', 'април', 'мај', 'јун', 'јул', 'август', 'септембар', 'октобар', 'новембар', 'децембар'],
  getShortMonthList: () => ['јан', 'феб', 'мар', 'апр', 'мај', 'јун', 'јул', 'авг', 'сеп', 'окт', 'нов', 'дец'],
  getLongDayOfWeekList: () => ['недеља', 'понедељак', 'уторак', 'среда', 'четвртак', 'петак', 'субота'],
  getShortDayOfWeekList: () => ['нед', 'пон', 'уто', 'сре', 'чет', 'пет', 'суб'],
  getNarrowDayOfWeekList: () => ['нед', 'пон', 'уто', 'сре', 'чет', 'пет', 'суб'],
  getLongUppercaseMeridiemList: () => ['A.M.', 'P.M.'],
  getLongLowercaseMeridiemList: () => ['a.m.', 'p.m.'],
  getShortUppercaseMeridiemList: () => ['AM', 'PM'],
  getShortLowercaseMeridiemList: () => ['am', 'pm']
});
