/**
 * @file Greek (el)
 */

import { createLocale } from '@/locale.ts';
import type { LocaleOptions } from '@/locale.ts';

const list = {
  MMMM: [
    ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος', 'Μάιος', 'Ιούνιος', 'Ιούλιος', 'Αύγουστος', 'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος', 'Δεκέμβριος'],
    ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου']
  ],
  MMM: ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μαΐ', 'Ιουν', 'Ιουλ', 'Αυγ', 'Σεπ', 'Οκτ', 'Νοε', 'Δεκ'],
  dddd: ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'],
  ddd: ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'],
  dd: ['Κυ', 'Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα'],
  A: ['ΠΜ', 'ΜΜ'],
  AA: ['Π.Μ.', 'Μ.Μ.'],
  a: ['πμ', 'μμ'],
  aa: ['π.μ.', 'μ.μ.']
};

// Upper-casing writes May with a dialytika (ΜΑΪΟΣ), so ignoreCase also needs May spelled without it.
const addPlainMay = (months: string[], options: LocaleOptions) => options.ignoreCase
  ? [...months, ...months.map(name => name.replace(/^Μ(?:άι|αΐ)/, 'Μαι'))]
  : months;

export default createLocale({
  getLocale: () => 'el',
  getLongMonthList: options => addPlainMay(list.MMMM[+options.compiledObj.some(token => /^D+$/.test(token))], options),
  getShortMonthList: options => addPlainMay(list.MMM, options),
  getLongDayOfWeekList: () => list.dddd,
  getShortDayOfWeekList: () => list.ddd,
  getNarrowDayOfWeekList: () => list.dd,
  getLongUppercaseMeridiemList: () => list.AA,
  getLongLowercaseMeridiemList: () => list.aa,
  getShortUppercaseMeridiemList: () => list.A,
  getShortLowercaseMeridiemList: () => list.a
});
