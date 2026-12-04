import { dtfToParts, fromParts } from './datetime.ts';
import { getDateTimeFormat } from './dtf.ts';

export interface TimeZone {
  zone_name: string;
  gmt_offset: number[];
}

const isTimeZone = (timeZone: unknown): timeZone is TimeZone => {
  return !!timeZone && typeof timeZone === 'object' && 'zone_name' in timeZone && 'gmt_offset' in timeZone;
};

/**
 * Normalizes a time zone option to its IANA time zone name.
 * @param timeZone - A time zone object, an IANA time zone name, or undefined
 * @returns The zone name, or undefined when no time zone is given
 */
export const toZoneName = (timeZone: TimeZone | string | undefined) => {
  return isTimeZone(timeZone) ? timeZone.zone_name : timeZone;
};

// Every IANA offset is under a day, so a local time a day or more past the Date range has no valid instant.
const LOCAL_LIMIT = 8640000000000000 + 86400000;

const getTimezoneOffset = (naiveUTC: number, zoneName: string): number => {
  const dtf = getDateTimeFormat(zoneName);
  const set = new Set<number>();

  // The range check also keeps NaN and Infinity, on which formatToParts throws, out of the search.
  if (dtf && Math.abs(naiveUTC) < LOCAL_LIMIT) {
    // Try to find the correct offset by checking the current and previous days.
    for (let d = 0; d < 2; d++) {
      const time = naiveUTC - d * 86400 * 1000;
      // Starting from the largest eastward IANA offset (Metlakatla LMT: UTC+15:13:42)
      // ensures DST is preferred over standard time for ambiguous fall-back timestamps.
      let offset = 54822 * 1000;

      do {
        const diff = fromParts(dtfToParts(dtf, time - offset)) - time;

        if (diff === 0) {
          return offset;
        }
        set.add(offset);
        offset += diff;
      } while (!set.has(offset));

      set.clear();
    }
  }
  return NaN;
};

export const createTimezoneDate = (naiveUTC: number, zoneName: string) => {
  return new Date(naiveUTC - getTimezoneOffset(naiveUTC, zoneName));
};
