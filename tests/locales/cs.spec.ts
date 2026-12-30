import { testLocale } from './helper.ts';
import lo from '@/locales/cs.ts';

const abbreviatedMonths = ['led', 'úno', 'bře', 'dub', 'kvě', 'čvn', 'čvc', 'srp', 'zář', 'říj', 'lis', 'pro'];

const locale = {
  MMMM: [
    ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'],
    ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince']
  ],
  // Listed twice so that the names are checked both without and with a day of the month.
  MMM: [abbreviatedMonths, abbreviatedMonths],
  dddd: ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'],
  ddd: ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'],
  dd: ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'],
  A: ['dop.', 'odp.'],
  AA: ['dop.', 'odp.'],
  a: ['dop.', 'odp.'],
  aa: ['dop.', 'odp.']
};

testLocale(lo, locale);
