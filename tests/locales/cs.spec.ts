import { testLocale } from './helper.ts';
import lo from '@/locales/cs.ts';

const locale = {
  MMMM: [
    ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'],
    ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince']
  ],
  MMM: [
    ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'],
    ['led', 'úno', 'bře', 'dub', 'kvě', 'čvn', 'čvc', 'srp', 'zář', 'říj', 'lis', 'pro']
  ],
  dddd: ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'],
  ddd: ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'],
  dd: ['N', 'P', 'Ú', 'S', 'Č', 'P', 'S'],
  A: ['dop.', 'odp.'],
  AA: ['dop.', 'odp.'],
  a: ['dop.', 'odp.'],
  aa: ['dop.', 'odp.']
};

testLocale(lo, locale);
