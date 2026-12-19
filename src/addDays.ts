import { toParts, fromParts, isUTC } from './datetime.ts';
import { getDateTimeFormat } from './dtf.ts';
import { createTimezoneDate, toZoneName } from './zone.ts';
import type { TimeZone } from './zone.ts';

/**
 * Adds the specified number of days to a Date object.
 * @param dateObj - The Date object to modify
 * @param days - The number of days to add, as an integer
 * @param [timeZone] - Optional time zone object, an IANA timezone name or 'UTC' to use Coordinated Universal Time.
 * @returns A new Date object with the specified number of days added, or an invalid date if the date or the time zone is invalid
 */
export function addDays(dateObj: Date, days: number, timeZone?: TimeZone | string) {
  const zoneName = toZoneName(timeZone);

  // Adding zero must not move the second occurrence of a repeated hour to the first.
  if (days === 0 && (!zoneName || getDateTimeFormat(zoneName))) {
    return new Date(dateObj.getTime());
  }

  if (!zoneName || isUTC(zoneName)) {
    const d = new Date(dateObj.getTime());

    // Handle UTC calculation (a non-empty zone name reaching this branch is UTC)
    if (zoneName) {
      d.setUTCDate(d.getUTCDate() + days);
      return d;
    }
    // Handle local time calculation
    d.setDate(d.getDate() + days);
    return d;
  }
  // Handle timezone-specific calculation
  const parts = toParts(dateObj, zoneName);

  parts.day += days;
  parts.timezoneOffset = 0;

  return createTimezoneDate(fromParts(parts), zoneName);
}
