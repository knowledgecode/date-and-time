import { testLocale } from './helper.ts';
import lo from '@/locales/fi.ts';

const abbreviatedMonths = ['tammi', 'helmi', 'maalis', 'huhti', 'touko', 'kesä', 'heinä', 'elo', 'syys', 'loka', 'marras', 'joulu'];

const locale = {
  MMMM: [
    ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'],
    ['tammikuuta', 'helmikuuta', 'maaliskuuta', 'huhtikuuta', 'toukokuuta', 'kesäkuuta', 'heinäkuuta', 'elokuuta', 'syyskuuta', 'lokakuuta', 'marraskuuta', 'joulukuuta']
  ],
  // Listed twice so that the names are checked both without and with a day of the month.
  MMM: [abbreviatedMonths, abbreviatedMonths],
  dddd: ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'],
  ddd: ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'],
  dd: ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'],
  A: ['ap.', 'ip.'],
  AA: ['ap.', 'ip.'],
  a: ['ap.', 'ip.'],
  aa: ['ap.', 'ip.']
};

testLocale(lo, locale);
