import { compile, COMMENT } from './compile.ts';
import { isTimeZone } from './zone.ts';
import { parser as defaultParser, validateToken } from './parser.ts';
import en from './locales/en.ts';
import latn from './numerals/latn.ts';
import type { CompiledObject } from './compile.ts';
import type { ParsedComponents, ParserOptions } from './parser.ts';

export interface PreparseResult extends ParsedComponents {
  /**
   * Current parsing position
   */
  _index: number;

  /**
   * Total length of date string
   */
  _length: number;

  /**
   * Number of matched tokens
   */
  _match: number;

  /**
   * Set when the date string did not match the whole pattern
   */
  _mismatch?: true;
}

const wildcard = ' ';
const ellipsis = '...';

/**
 * Preparses a date string according to the specified pattern.
 * @param dateString - The date string to preparse
 * @param arg - The pattern string or compiled object to match against the date string
 * @param [options] - Optional parser options
 * @returns PreparseResult containing parsed date components and metadata
 */
export function preparse(dateString: string, arg: string | CompiledObject, options?: ParserOptions) {
  const pattern = (typeof arg === 'string' ? compile(arg) : arg).slice(1);
  const parserOptions = {
    hour12: options?.hour12 ?? 'h12',
    hour24: options?.hour24 ?? 'h23',
    numeral: options?.numeral ?? latn,
    calendar: options?.calendar ?? 'gregory',
    ignoreCase: options?.ignoreCase ?? false,
    timeZone: isTimeZone(options?.timeZone) || typeof options?.timeZone === 'string'
      ? options.timeZone || undefined
      : undefined,
    locale: options?.locale ?? en,
    defaultDate: options?.defaultDate ?? {}
  };
  const pr: PreparseResult = {
    _index: 0,
    _length: 0,
    _match: 0
  };
  const parsers = [...options?.plugins ?? [], defaultParser];
  const resolveToken = (token: string, str: string) => {
    for (const parser of parsers) {
      if (parser[token]) {
        return parser[token](str, parserOptions, pattern);
      }
    }
    return undefined;
  };

  // Consumes one token from the current position and returns whether it matched.
  const matchToken = (token: string) => {
    const str = dateString.substring(pr._index);
    const result = resolveToken(token, str);

    if (result) {
      if (!result.length) {
        return false;
      }
      if (result.token && validateToken(result.token)) {
        pr[result.token] = result.value + 0;
      }
      pr._index += result.length;
      pr._match++;
      return true;
    }
    if (token === str[0] || token === wildcard) {
      // A wildcard past the end still advances, so _index exceeds _length.
      pr._index++;
      return str.length > 0;
    }
    if (COMMENT.test(token) && !str.indexOf(token.replace(COMMENT, '$1'))) {
      pr._index += token.length - 2;
      return true;
    }
    return false;
  };

  dateString = parserOptions.numeral.decode(dateString);

  // Tokens are matched up to the first ellipsis, which then matches the rest.
  const stop = pattern.find(token => token === ellipsis || !matchToken(token));

  if (stop === ellipsis) {
    pr._index = dateString.length;
  } else if (stop !== undefined) {
    pr._mismatch = true;
  }
  pr._length = dateString.length;
  // Breaking change: 12-hour to 24-hour conversion is no longer performed here; values are preserved as read.
  return pr;
}
