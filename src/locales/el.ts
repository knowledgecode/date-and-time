/**
 * @file Greek (el)
 */

import type { Locale, LocaleOptions } from '@/locale.ts';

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

export default new class implements Locale {
  getLocale () {
    return 'el';
  }

  getMonthList (options: LocaleOptions) {
    return addPlainMay(options.style === 'long'
      ? list.MMMM[+options.compiledObj.some(token => /^D+$/.test(token))]
      : list.MMM, options);
  }

  getDayOfWeekList (options: LocaleOptions) {
    return options.style === 'long'
      ? list.dddd
      : options.style === 'short'
        ? list.ddd
        : list.dd;
  }

  getMeridiemList (options: LocaleOptions) {
    return options.style === 'long'
      ? options.case === 'lowercase'
        ? list.aa
        : list.AA
      : options.case === 'lowercase'
        ? list.a
        : list.A;
  }
}();
