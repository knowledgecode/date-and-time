import { getDateTimeFormat } from './dtf.ts';

export interface DateTimeParts {
  weekday: number;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  fractionalSecond: number;
  timezoneOffset: number;
}

// The Gregorian calendar repeats every 400 years: 146097 days, a whole number of weeks.
const CYCLE_DAYS = 146097;
const DAY = 86400000;
const CYCLE = CYCLE_DAYS * DAY;

export const fromParts = (parts: DateTimeParts) => {
  // Date.UTC() reads years 0-99 as 1900-1999 and gives NaN past the Date range, so it gets only the month
  // within a 400-year cycle from January 2000; the whole cycles and the day are added as days.
  const months = parts.year * 12 + Math.trunc(parts.month - 1) - 2000 * 12;
  const rest = months % 4800;

  return Date.UTC(
    2000,
    rest,
    1,
    parts.hour,
    parts.minute,
    parts.second,
    parts.fractionalSecond + parts.timezoneOffset * 60000
  ) + ((months - rest) / 4800 * CYCLE_DAYS + Math.trunc(parts.day) - 1) * DAY;
};

// The first instants of 1600-01-01 and 2400-01-01 UTC.
const Y1600 = -11676096000000;
const Y2400 = 13569465600000;

export const dtfToParts = (dtf: Intl.DateTimeFormat, time: number): DateTimeParts => {
  // The en-US year carries no sign, and formatToParts throws past the Date range, so a time outside
  // 1600-2399 is moved by whole 400-year cycles, which keep the date, the weekday, and the zone rules:
  // an earlier time into 1200-1599, still local mean time in every zone, and a later one into 2400-2799,
  // where only the yearly daylight saving rules apply.
  const cycles = time < Y1600
    ? Math.ceil((Y1600 - CYCLE - time) / CYCLE)
    : time >= Y2400 ? Math.ceil((Y2400 - time) / CYCLE) : 0;
  const parts = dtf.formatToParts(time + cycles * CYCLE)
    .reduce((parts, { type, value }) => {
      switch (type) {
      case 'weekday':
        parts[type] = 'SunMonTueWedThuFriSat'.indexOf(value) / 3;
        break;
      case 'hour':
        parts[type] = +value % 24;
        break;
      case 'year':
      case 'month':
      case 'day':
      case 'minute':
      case 'second':
      case 'fractionalSecond':
        parts[type] = +value;
      }
      return parts;
    }, {
      weekday: 4,
      year: 1970,
      month: 1,
      day: 1,
      hour: 0,
      minute: 0,
      second: 0,
      fractionalSecond: 0,
      timezoneOffset: 0
    });

  parts.year -= cycles * 400;
  return parts;
};

export const isUTC = (timeZone: unknown): timeZone is 'UTC' => {
  return typeof timeZone === 'string' && timeZone.toUpperCase() === 'UTC';
};

export const toParts = (dateObj: Date, zoneName: string): DateTimeParts => {
  if (isUTC(zoneName)) {
    return {
      weekday: dateObj.getUTCDay(),
      year: dateObj.getUTCFullYear(),
      month: dateObj.getUTCMonth() + 1,
      day: dateObj.getUTCDate(),
      hour: dateObj.getUTCHours(),
      minute: dateObj.getUTCMinutes(),
      second: dateObj.getUTCSeconds(),
      fractionalSecond: dateObj.getUTCMilliseconds(),
      timezoneOffset: 0
    };
  }

  const time = dateObj.getTime();
  const dtf = getDateTimeFormat(zoneName);

  // An invalid Date, or a zone name Intl does not recognize, leaves every date field NaN.
  if (!dtf || Number.isNaN(time)) {
    return {
      weekday: NaN,
      year: NaN,
      month: NaN,
      day: NaN,
      hour: NaN,
      minute: NaN,
      second: NaN,
      fractionalSecond: NaN,
      timezoneOffset: NaN
    };
  }

  const parts = dtfToParts(dtf, time);

  parts.timezoneOffset = Math.trunc((time - fromParts(parts)) / 60000);
  return parts;
};

export interface DateLike {
  /**
   * Returns the year of the date.
   */
  getFullYear(): number;
  /**
   * Returns the month of the date (0-11).
   */
  getMonth(): number;
  /**
   * Returns the day of the month (1-31).
   */
  getDate(): number;
  /**
   * Returns the hours of the date (0-23).
   */
  getHours(): number;
  /**
   * Returns the minutes of the date (0-59).
   */
  getMinutes(): number;
  /**
   * Returns the seconds of the date (0-59).
   */
  getSeconds(): number;
  /**
   * Returns the milliseconds of the date (0-999).
   */
  getMilliseconds(): number;
  /**
   * Returns the day of the week (0-6, where 0 is Sunday).
   */
  getDay(): number;
  /**
   * Returns the time value in milliseconds since the Unix epoch (January 1, 1970).
   */
  getTime(): number;
  /**
   * Returns the timezone offset in minutes from UTC. With a time zone, an offset with seconds, such as
   * Local Mean Time, is truncated toward zero. In local time, it may have a fraction, depending on the runtime.
   */
  getTimezoneOffset(): number;
}

export class DateTime implements DateLike {
  private readonly parts: DateTimeParts;

  private readonly time: number;

  constructor (dateObj: Date, zoneName: string) {
    this.parts = toParts(dateObj, zoneName);
    this.time = this.parts.day && dateObj.getTime();
  }

  getFullYear () {
    return this.parts.year;
  }

  getMonth () {
    return this.parts.month - 1;
  }

  getDate () {
    return this.parts.day;
  }

  getHours () {
    return this.parts.hour;
  }

  getMinutes () {
    return this.parts.minute;
  }

  getSeconds () {
    return this.parts.second;
  }

  getMilliseconds () {
    return this.parts.fractionalSecond;
  }

  getDay () {
    return this.parts.weekday;
  }

  getTime () {
    return this.time;
  }

  getTimezoneOffset () {
    return this.parts.timezoneOffset;
  }
}
