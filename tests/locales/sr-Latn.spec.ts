import { testLocale } from './helper.ts';
import lo from '@/locales/sr-Latn.ts';

const locale = {
  MMMM: ['januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'],
  MMM: ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'avg', 'sep', 'okt', 'nov', 'dec'],
  dddd: ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'],
  ddd: ['ned', 'pon', 'uto', 'sre', 'čet', 'pet', 'sub'],
  dd: ['ne', 'po', 'ut', 'sr', 'če', 'pe', 'su'],
  A: ['AM', 'PM'],
  AA: ['A.M.', 'P.M.'],
  a: ['am', 'pm'],
  aa: ['a.m.', 'p.m.']
};

testLocale(lo, locale);
