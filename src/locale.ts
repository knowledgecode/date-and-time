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

type GetList = (options: LocaleOptions) => string[];

/**
 * One method for each list of names. A copy of a bundled locale can replace any of them.
 */
export interface NameLists {
  getLongMonthList: GetList;
  getShortMonthList: GetList;
  getLongDayOfWeekList: GetList;
  getShortDayOfWeekList: GetList;
  getNarrowDayOfWeekList: GetList;
  getLongUppercaseMeridiemList: GetList;
  getLongLowercaseMeridiemList: GetList;
  getShortUppercaseMeridiemList: GetList;
  getShortLowercaseMeridiemList: GetList;
}

/**
 * `format()`, `parse()`, and the plugins call the methods declared here. Those of a bundled locale
 * take their result from the methods of `NameLists`, which a locale written from scratch can leave out.
 */
export interface Locale extends Partial<NameLists> {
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

/**
 * Creates a bundled locale from its lists of names. The methods added here take a list from the locale
 * they are called on, so a copy of the locale can replace it. A locale that borrows only these methods
 * has no such list, and gets the original one.
 */
export const createLocale = (lists: NameLists & Pick<Locale, 'getLocale'>): Required<Locale> => {
  const getList = (locale: Partial<NameLists> | undefined, name: keyof NameLists, options: LocaleOptions) => {
    return locale?.[name]?.(options) ?? lists[name](options);
  };

  return {
    ...lists,

    getMonthList (this: Partial<NameLists> | undefined, options) {
      return getList(this, options.style === 'long' ? 'getLongMonthList' : 'getShortMonthList', options);
    },

    getDayOfWeekList (this: Partial<NameLists> | undefined, options) {
      return getList(this, options.style === 'long'
        ? 'getLongDayOfWeekList'
        : options.style === 'short'
          ? 'getShortDayOfWeekList'
          : 'getNarrowDayOfWeekList', options);
    },

    getMeridiemList (this: Partial<NameLists> | undefined, options) {
      return getList(this, options.style === 'long'
        ? options.case === 'lowercase'
          ? 'getLongLowercaseMeridiemList'
          : 'getLongUppercaseMeridiemList'
        : options.case === 'lowercase'
          ? 'getShortLowercaseMeridiemList'
          : 'getShortUppercaseMeridiemList', options);
    }
  };
};
