import type { CompiledObject } from './compile.ts';
import type { Locale } from './locale.ts';
import type { Numeral } from './numeral.ts';
import type { TimeZone } from './zone.ts';

type ParserToken = 'Y' | 'M' | 'D' | 'H' | 'A' | 'h' | 'm' | 's' | 'S' | 'Z';

export interface ParsedComponents {
  /**
   * Year component
   */
  Y?: number;

  /**
   * Month component (1-12)
   */
  M?: number;

  /**
   * Day component
   */
  D?: number;

  /**
   * Hour in 24-hour format
   */
  H?: number;

  /**
   * Meridiem indicator (0:AM / 1:PM)
   */
  A?: number;

  /**
   * Hour in 12-hour format
   */
  h?: number;

  /**
   * Minute component
   */
  m?: number;

  /**
   * Second component
   */
  s?: number;

  /**
   * Millisecond component
   */
  S?: number;

  /**
   * Timezone offset in minutes
   */
  Z?: number;
}

export interface ParserPluginOptions {
  /**
   * The hour format to use for parsing.
   * This is used when the hour is in 12-hour format.
   * It can be 'h11' for 11-hour format or 'h12' for 12-hour format.
   */
  hour12: 'h11' | 'h12';

  /**
   * The hour format to use for parsing.
   * This is used when the hour is in 24-hour format.
   * It can be 'h23' for 23-hour format or 'h24' for 24-hour format.
   */
  hour24: 'h23' | 'h24';

  /**
   * The numeral system to use for parsing numbers.
   * This is an object that provides methods to encode and decode numbers in the specified numeral system.
   */
  numeral: Numeral;

  /**
   * The calendar system to use for parsing dates.
   * This can be 'buddhist' for Buddhist calendar or 'gregory' for Gregorian calendar.
   */
  calendar: 'buddhist' | 'gregory';

  /**
   * Whether to ignore case when matching strings.
   * This is useful for matching month names, day names, and meridiems in a case-insensitive manner.
   * If true, the parser converts both the input string and the strings in the locale with the locale's case rules,
   * upper-casing and then lower-casing them, before matching. In a language whose capitals drop accents, such as Greek,
   * a name therefore matches with or without its accents.
   */
  ignoreCase: boolean;

  /**
   * The time zone to use for parsing dates and times.
   * This can be a specific time zone object, an IANA time zone name, or 'UTC' to use Coordinated Universal Time.
   * If not specified, it defaults to undefined, which means the local time zone will be used.
   */
  timeZone: TimeZone | string | undefined;

  /**
   * The locale to use for parsing dates and times.
   * This is an object that provides methods to get localized month names, day names, and meridiems.
   */
  locale: Locale;

  /**
   * Default date components to use when certain components are missing from the input string.
   * This allows the parser to fill in missing components with default values, which can be useful for parsing partial date strings.
   * For example, if the input string only contains a month and day, the parser can use the default year from this object.
   */
  defaultDate: ParsedComponents;
}

export interface ParseResult {
  value: number;
  length: number;
  token?: ParserToken | undefined;
}

type ParserFunction = (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) => ParseResult;

/**
 * Base class for authoring parser plugins by extending it with token methods.
 * @deprecated Prefer a plain object literal typed as `ParserPluginObject`, which statically
 * rejects keys that collide with built-in tokens. This class is kept only to avoid a breaking
 * change for existing class-based plugins and will be removed in the next major version.
 */
export abstract class ParserPlugin {
  [key: string]: ParserFunction | undefined;
}

export interface ParserOptions extends Partial<ParserPluginOptions> {
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  plugins?: (ParserPluginObject | ParserPlugin)[];
}

/**
 * Executes a regular expression against a string and returns parsed result.
 * @param re - The regular expression to execute
 * @param str - The string to execute the regex against
 * @param [token] - Optional parser token to associate with the result
 * @returns ParseResult containing the numeric value, length, and token
 */
export const exec = (re: RegExp, str: string, token?: ParserToken) => {
  const result = re.exec(str)?.[0] ?? '';
  return { value: +result, length: result.length, token };
};

/**
 * Finds the best matching string from an array based on length and string position.
 * @param array - Array of strings to search through
 * @param str - The string to match against
 * @param options - Parser plugin options
 * @param [token] - Optional parser token to associate with the result
 * @returns ParseResult with the index of the longest matching string at the start position
 */
export const find = (array: string[], str: string, options: ParserPluginOptions, token?: ParserToken): ParseResult => {
  const { ignoreCase } = options;
  const locale = ignoreCase ? options.locale.getLocale() : undefined;
  // Upper-casing first applies the locale's own case rules, such as Greek capitals dropping the tonos,
  // so a name matches however the input is capitalized. Normalizing joins a letter and a separate accent.
  const fold = (s: string) => ignoreCase ? s.toLocaleUpperCase(locale).toLocaleLowerCase(locale).normalize() : s;

  const names = array.map(fold);
  // An input with separate accents is longer than the name it spells, so up to four times the longest name is searched.
  const limit = names.reduce((max, name) => Math.max(max, name.length), 0) * 4;

  // Each leading part of the input is folded alone, since the letters that follow can change the result,
  // as with a final sigma. Folding can also change the length, so the length returned is the unfolded one.
  for (let part = str.slice(0, limit); part; part = part.slice(0, -1)) {
    const value = names.indexOf(fold(part));

    if (value >= 0) {
      return { value, length: part.length, token };
    }
  }
  return { value: -1, length: 0, token };
};

const VALID_TOKENS = new Set<ParserToken>(['Y', 'M', 'D', 'H', 'A', 'h', 'm', 's', 'S', 'Z']);

/**
 * Validates if a token is a recognized parser token.
 * @param token - The token string to validate
 * @returns True if the token is valid, false otherwise
 */
export const validateToken = (token: ParserToken) => VALID_TOKENS.has(token);

type ReservedParserToken =
  | 'YYYY' | 'Y' | 'MMMM' | 'MMM' | 'MM' | 'M' | 'DD' | 'D' | 'HH' | 'H'
  | 'AA' | 'A' | 'aa' | 'a' | 'hh' | 'h' | 'mm' | 'm' | 'ss' | 's' | 'SSS' | 'SS' | 'S'
  | 'Z' | 'ZZ';

// The `satisfies` clause below requires exactly the keys listed in `ReservedParserToken`.
const defaultParser = {
  YYYY (str: string) {
    return exec(/^\d{4}/, str, 'Y');
  },

  Y (str: string) {
    return exec(/^\d{1,4}/, str, 'Y');
  },

  MMMM (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getMonthList({ style: 'long', compiledObj, ignoreCase: options.ignoreCase });
    const result = find(array, str, options, 'M');

    result.value = result.value % 12 + 1;
    return result;
  },

  MMM (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getMonthList({ style: 'short', compiledObj, ignoreCase: options.ignoreCase });
    const result = find(array, str, options, 'M');

    result.value = result.value % 12 + 1;
    return result;
  },

  MM (str: string) {
    return exec(/^\d\d/, str, 'M');
  },

  M (str: string) {
    return exec(/^\d\d?/, str, 'M');
  },

  DD (str: string) {
    return exec(/^\d\d/, str, 'D');
  },

  D (str: string) {
    return exec(/^\d\d?/, str, 'D');
  },

  HH (str: string) {
    return exec(/^\d\d/, str, 'H');
  },

  H (str: string) {
    return exec(/^\d\d?/, str, 'H');
  },

  AA (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getMeridiemList({ style: 'long', compiledObj, case: 'uppercase', ignoreCase: options.ignoreCase });
    return find(array, str, options, 'A');
  },

  A (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getMeridiemList({ style: 'short', compiledObj, case: 'uppercase', ignoreCase: options.ignoreCase });
    return find(array, str, options, 'A');
  },

  aa (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getMeridiemList({ style: 'long', compiledObj, case: 'lowercase', ignoreCase: options.ignoreCase });
    return find(array, str, options, 'A');
  },

  a (str: string, options: ParserPluginOptions, compiledObj: CompiledObject) {
    const array = options.locale.getMeridiemList({ style: 'short', compiledObj, case: 'lowercase', ignoreCase: options.ignoreCase });
    return find(array, str, options, 'A');
  },

  hh (str: string) {
    return exec(/^\d\d/, str, 'h');
  },

  h (str: string) {
    return exec(/^\d\d?/, str, 'h');
  },

  mm (str: string) {
    return exec(/^\d\d/, str, 'm');
  },

  m (str: string) {
    return exec(/^\d\d?/, str, 'm');
  },

  ss (str: string) {
    return exec(/^\d\d/, str, 's');
  },

  s (str: string) {
    return exec(/^\d\d?/, str, 's');
  },

  SSS (str: string) {
    return exec(/^\d{1,3}/, str, 'S');
  },

  SS (str: string) {
    const result = exec(/^\d\d?/, str, 'S');
    result.value *= 10;
    return result;
  },

  S (str: string) {
    const result = exec(/^\d/, str, 'S');
    result.value *= 100;
    return result;
  },

  Z (str: string) {
    const result = exec(/^[+-][01]\d[0-5]\d/, str, 'Z');
    result.value = (result.value / 100 | 0) * -60 - result.value % 100;
    return result;
  },

  ZZ (str: string) {
    const results = /^([+-][01]\d):([0-5]\d)/.exec(str) ?? ['', '', ''];
    const value = +(results[1] + results[2]);
    return { value: (value / 100 | 0) * -60 - value % 100, length: results[0].length, token: 'Z' } satisfies ParseResult;
  }
} satisfies Record<ReservedParserToken, ParserFunction>;

/**
 * Type for authoring a parser plugin as a plain object literal. Keys matching a token already
 * implemented by the built-in parser are statically rejected, which prevents accidentally
 * shadowing a built-in token.
 */
export type ParserPluginObject =
  Partial<Record<ReservedParserToken, never>> &
  Record<string, ParserFunction | undefined>;

// Widened to a string-indexed record so a token can be looked up by an arbitrary string.
export const parser: Record<string, ParserFunction | undefined> = defaultParser;
