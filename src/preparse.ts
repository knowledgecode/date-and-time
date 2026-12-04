import { compile, COMMENT } from './compile.ts';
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
    timeZone: options?.timeZone,
    locale: options?.locale ?? en,
    defaultDate: options?.defaultDate ?? {}
  };
  // Positions in the result (_index, _length) count UTF-16 code units in the decoded string.
  const input = parserOptions.numeral.decode(dateString);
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
    const str = input.substring(pr._index);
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
    const text = COMMENT.exec(token)?.[1];

    // An empty pair of brackets captures an empty string, which matches as an empty literal.
    if (text !== undefined) {
      // A literal that does not match as written is retried after the input's decode,
      // so one written in the numeral's own digits still matches.
      const literal = str.startsWith(text) ? text : parserOptions.numeral.decode(text);

      if (str.startsWith(literal)) {
        pr._index += literal.length;
        return true;
      }
      return false;
    }
    if (parserOptions.numeral.decode(token) === str[0]) {
      pr._index++;
      return true;
    }
    return false;
  };

  // Tokens are matched up to the first ellipsis, which then matches the rest.
  const stop = pattern.find(token => token === ellipsis || !matchToken(token));

  if (stop === ellipsis) {
    pr._index = input.length;
  } else if (stop !== undefined) {
    pr._mismatch = true;
  }
  pr._length = input.length;
  // Breaking change: 12-hour to 24-hour conversion is no longer performed here; values are preserved as read.
  return pr;
}
