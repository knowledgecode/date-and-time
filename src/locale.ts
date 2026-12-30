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
   * Whether the names will be matched without regard to case. Absent while formatting.
   * A locale can use it to add spellings that are read only in that case.
   */
  ignoreCase?: boolean;
}

export interface Locale {
  /**
   * Returns the language tag of the locale.
   */
  getLocale: () => string;
  /**
   * Returns the 12 month names from January. Further rows of 12 in the same order hold other spellings
   * that `parse()` also reads and `format()` does not write.
   */
  getMonthList: (options: LocaleOptions) => string[];
  /**
   * Returns the 7 weekday names from Sunday. Further rows of 7 in the same order hold other spellings
   * that the `day-of-week` plugin also reads and `format()` does not write.
   */
  getDayOfWeekList: (options: LocaleOptions) => string[];
  getMeridiemList: (options: LocaleOptions) => string[];
}
