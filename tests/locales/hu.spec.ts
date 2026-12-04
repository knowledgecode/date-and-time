import { testLocale } from './helper.ts';
import lo from '@/locales/hu.ts';

const locale = {
  MMMM: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
  MMM: ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'],
  dddd: ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'],
  ddd: ['vas', 'hét', 'kedd', 'sze', 'csüt', 'pén', 'szo'],
  dd: ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'],
  A: ['DE', 'DU'],
  AA: ['DE.', 'DU.'],
  a: ['de', 'du'],
  aa: ['de.', 'du.']
};

testLocale(lo, locale);
