import { toParts, fromParts, isUTC } from './datetime.ts';
import { getDateTimeFormat } from './dtf.ts';
import { getDaysInMonth } from './utils.ts';
import { createTimezoneDate, toZoneName } from './zone.ts';
import type { TimeZone } from './zone.ts';

// Returns the last day of a month given as a 0-based index that may fall outside 0-11.
// The Gregorian calendar repeats every 400 years (4800 months), so folding the month
// keeps getDaysInMonth() within the Date range however far the month is.
const getLastDay = (year: number, month: number) => getDaysInMonth(year, month % 4800 + 1);

/**
 * Adds the specified number of months to a Date object.
 * @param dateObj - The Date object to modify
 * @param months - The number of months to add, as an integer
 * @param [timeZone] - Optional time zone object, an IANA timezone name or 'UTC' to use Coordinated Universal Time.
 * @returns A new Date object with the specified number of months added, or an invalid date if the date or the time zone is invalid
 */
export function addMonths(dateObj: Date, months: number, timeZone?: TimeZone | string) {
  const zoneName = toZoneName(timeZone);

  // Adding zero must not move the second occurrence of a repeated hour to the first.
  if (months === 0 && (!zoneName || getDateTimeFormat(zoneName))) {
    return new Date(dateObj.getTime());
  }

  if (!zoneName || isUTC(zoneName)) {
    const d = new Date(dateObj.getTime());

    // Handle UTC calculation (a non-empty zone name reaching this branch is UTC)
    if (zoneName) {
      // setUTCMonth() truncates a fractional month, so the day is clamped against the truncated month
      const month = Math.trunc(d.getUTCMonth() + months);
      d.setUTCMonth(month, Math.min(d.getUTCDate(), getLastDay(d.getUTCFullYear(), month)));
      return d;
    }
    // Handle local time calculation
    // setMonth() truncates a fractional month, so the day is clamped against the truncated month
    const month = Math.trunc(d.getMonth() + months);
    // Resolve the local time only after clamping the day to the target month.
    d.setMonth(month, Math.min(d.getDate(), getLastDay(d.getFullYear(), month)));
    return d;
  }
  // Handle timezone-specific calculation
  const parts = toParts(dateObj, zoneName);
  // The day is clamped against the truncated month, as in the UTC and local time calculations.
  const month = Math.trunc(parts.month - 1 + months);

  parts.day = Math.min(parts.day, getLastDay(parts.year, month));
  parts.month = month + 1;
  parts.timezoneOffset = 0;

  return createTimezoneDate(fromParts(parts), zoneName);
}
