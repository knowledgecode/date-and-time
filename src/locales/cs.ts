/**
 * @file Czech (cs)
 */

import { createLocale } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

export default createLocale({
  getLocale: () => 'cs',
  getLongMonthList: options => hasToken(options.compiledObj, /^D+$/)
    ? ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince']
    : ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'],
  getShortMonthList: () => ['led', 'úno', 'bře', 'dub', 'kvě', 'čvn', 'čvc', 'srp', 'zář', 'říj', 'lis', 'pro'],
  getLongDayOfWeekList: () => ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'],
  getShortDayOfWeekList: () => ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'],
  getNarrowDayOfWeekList: () => ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'],
  getLongUppercaseMeridiemList: () => ['dop.', 'odp.'],
  getLongLowercaseMeridiemList: () => ['dop.', 'odp.'],
  getShortUppercaseMeridiemList: () => ['dop.', 'odp.'],
  getShortLowercaseMeridiemList: () => ['dop.', 'odp.']
});
