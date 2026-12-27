import type { CompiledObject } from './compile.ts';

export interface LocaleOptions {
  /**
   * The tokens of the pattern being formatted or parsed, without the pattern string that
   * `compile()` places at index 0.
   */
  compiledObj: CompiledObject;
  style: 'long' | 'short' | 'narrow';
  case?: 'uppercase' | 'lowercase';
  /**
   * The rest of the input string, given to `getMonthList` only while parsing with `ignoreCase`.
   * A locale can use it to return a name in the spelling of the input where a language allows more than one.
   */
  input?: string | undefined;
}

export interface Locale {
  getLocale: () => string;
  getMonthList: (options: LocaleOptions) => string[];
  getDayOfWeekList: (options: LocaleOptions) => string[];
  getMeridiemList: (options: LocaleOptions) => string[];
}
