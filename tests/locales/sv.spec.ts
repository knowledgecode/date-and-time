import { testLocale } from './helper.ts';
import lo from '@/locales/sv.ts';

const locale = {
  MMMM: ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'],
  MMM: ['jan.', 'feb.', 'mars', 'apr.', 'maj', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'],
  dddd: ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'],
  ddd: ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'],
  dd: ['sö', 'må', 'ti', 'on', 'to', 'fr', 'lö'],
  A: ['fm', 'em'],
  AA: ['fm', 'em'],
  a: ['fm', 'em'],
  aa: ['fm', 'em']
};

testLocale(lo, locale);
