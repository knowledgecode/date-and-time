import type { CompiledObject } from './compile.ts';

export interface LocaleOptions {
  /**
   * The tokens of the pattern being formatted or parsed, without the pattern string that
   * `compile()` places at index 0.
   */
  compiledObj: CompiledObject;
  style: 'long' | 'short' | 'narrow';
  case?: 'uppercase' | 'lowercase';
}

export interface Locale {
  getLocale: () => string;
  getMonthList: (options: LocaleOptions) => string[];
  getDayOfWeekList: (options: LocaleOptions) => string[];
  getMeridiemList: (options: LocaleOptions) => string[];
}
