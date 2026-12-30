/**
 * @file Greek (el)
 */

import { createLocale } from '@/locale.ts';
import type { LocaleOptions } from '@/locale.ts';
import type { CompiledObject } from '@/compile.ts';

const hasToken = (tokens: CompiledObject, pattern: RegExp) => tokens.some(token => pattern.test(token));

// Upper-casing writes May with a dialytika (ΜΑΪΟΣ), so ignoreCase also needs May spelled without it.
const addPlainMay = (months: string[], options: LocaleOptions) => options.ignoreCase
  ? [...months, ...months.map(name => name.replace(/^Μ(?:άι|αΐ)/, 'Μαι'))]
  : months;

export default createLocale({
  getLocale: () => 'el',
  getLongMonthList: options => addPlainMay(hasToken(options.compiledObj, /^D+$/)
    ? ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου']
    : ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος', 'Μάιος', 'Ιούνιος', 'Ιούλιος', 'Αύγουστος', 'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος', 'Δεκέμβριος'], options),
  getShortMonthList: options => addPlainMay(['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μαΐ', 'Ιουν', 'Ιουλ', 'Αυγ', 'Σεπ', 'Οκτ', 'Νοε', 'Δεκ'], options),
  getLongDayOfWeekList: () => ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'],
  getShortDayOfWeekList: () => ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'],
  getNarrowDayOfWeekList: () => ['Κυ', 'Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα'],
  getLongUppercaseMeridiemList: () => ['Π.Μ.', 'Μ.Μ.'],
  getLongLowercaseMeridiemList: () => ['π.μ.', 'μ.μ.'],
  getShortUppercaseMeridiemList: () => ['ΠΜ', 'ΜΜ'],
  getShortLowercaseMeridiemList: () => ['πμ', 'μμ']
});
