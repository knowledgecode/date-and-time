/* eslint-disable @typescript-eslint/no-deprecated -- these tests exercise the deprecated TimeZone objects */
import { expect, test, describe, beforeAll } from 'vitest';
import { addMonths } from '@/index.ts';
import Los_Angeles from '@/timezones/America/Los_Angeles.ts';

describe('Local Time', () => {
  beforeAll(() => (process.env.TZ = 'America/Los_Angeles'));

  test('One month after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 29, 10));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('Two months after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 2, 31, 9));

    expect(addMonths(date1, 2)).toEqual(date2);
  });

  test('Three months after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 3, 30, 9));

    expect(addMonths(date1, 3)).toEqual(date2);
  });

  test('One month after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2024, 2, 10, 9));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 3, 7));

    expect(addMonths(date1, -1)).toEqual(date2);
  });

  test('One month before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 3, 8));

    expect(addMonths(date1, -1)).toEqual(date2);
  });

  test('One month before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 3, 10));

    expect(addMonths(date1, -1)).toEqual(date2);
  });

  test('One month after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2024, 11, 3, 9));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2024, 11, 3, 9));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2024, 11, 3, 10));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 3, 8));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 3, 10));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('One month after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 3, 11));

    expect(addMonths(date1, 1)).toEqual(date2);
  });
});

describe('UTC Time', () => {
  beforeAll(() => (process.env.TZ = 'America/Los_Angeles'));

  test('UTC timezone object at the end of January', () => {
    const date1 = new Date(Date.UTC(2025, 0, 31, 0, 30));
    const date2 = new Date(Date.UTC(2025, 1, 28, 0, 30));

    expect(addMonths(date1, 1, { zone_name: 'UTC', gmt_offset: [0] })).toEqual(date2);
  });

  test('One month after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 29, 10));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('Two months after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 2, 31, 10));

    expect(addMonths(date1, 2, 'UTC')).toEqual(date2);
  });

  test('Three months after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 3, 30, 10));

    expect(addMonths(date1, 3, 'UTC')).toEqual(date2);
  });

  test('One month after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2024, 2, 10, 9));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2024, 2, 10, 11));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 3, 8));

    expect(addMonths(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One month before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 3, 9));

    expect(addMonths(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One month before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 3, 10));

    expect(addMonths(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One month after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2024, 11, 3, 8));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2024, 11, 3, 9));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2024, 11, 3, 10));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 3, 8));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 3, 9));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One month after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 3, 10));

    expect(addMonths(date1, 1, 'UTC')).toEqual(date2);
  });
});

describe('America/Los_Angeles', () => {
  beforeAll(() => (process.env.TZ = 'Australia/Sydney'));

  test('One month after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 29, 10));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('Two months after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 2, 31, 9));

    expect(addMonths(date1, 2, Los_Angeles)).toEqual(date2);
  });

  test('Three months after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 3, 30, 9));

    expect(addMonths(date1, 3, Los_Angeles)).toEqual(date2);
  });

  test('One month after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2024, 2, 10, 9));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 3, 7));

    expect(addMonths(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One month before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 3, 8));

    expect(addMonths(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One month before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 3, 10));

    expect(addMonths(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2024, 11, 3, 9));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2024, 11, 3, 9));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2024, 11, 3, 10));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 3, 8));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 3, 10));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One month after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 3, 11));

    expect(addMonths(date1, 1, Los_Angeles)).toEqual(date2);
  });
});

describe('Edge cases', () => {
  beforeAll(() => (process.env.TZ = 'Australia/Sydney'));

  // Clocks skip from 2:00 AM to 3:00 AM on October 1, 2023, the day after the result.
  test('One month after 2:30 AM on August 31, 2023 in local time', () => {
    const date1 = new Date(Date.UTC(2023, 7, 30, 16, 30));
    const date2 = new Date(Date.UTC(2023, 8, 29, 16, 30));

    expect(addMonths(date1, 1)).toEqual(date2);
  });

  test('Reaches the maximum date with a time zone', () => {
    expect(addMonths(new Date(8640000000000000), 0, 'Asia/Tokyo')).toEqual(new Date(8.64e15));
  });

  test('Reaches the minimum date with a time zone', () => {
    expect(addMonths(new Date(-8640000000000000), 0, 'America/New_York')).toEqual(new Date(-8.64e15));
  });

  test('Returns an invalid date past the minimum date with a time zone', () => {
    expect(addMonths(new Date(-8640000000000000), -1, 'America/New_York').getTime()).toBeNaN();
  });

  test('Returns an invalid date for a huge number of months with a time zone', () => {
    expect(addMonths(new Date(0), 1e300, 'Asia/Tokyo').getTime()).toBeNaN();
    expect(addMonths(new Date(0), -1e300, 'Asia/Tokyo').getTime()).toBeNaN();
  });

  // The month is truncated before the day is clamped, as in UTC, in every year including 0-99.
  test('1.5 months after January 31 of the year 50 with a time zone', () => {
    expect(addMonths(new Date('0050-01-31T00:00:00Z'), 1.5, 'Asia/Tokyo')).toEqual(new Date('0050-02-28T00:00:00Z'));
  });

  test('Reaches the maximum date in local time and UTC', () => {
    expect(addMonths(new Date(8640000000000000), 0)).toEqual(new Date(8.64e15));
    expect(addMonths(new Date(8640000000000000), 0, 'UTC')).toEqual(new Date(8.64e15));
  });

  test('Reaches the minimum date in local time and UTC', () => {
    expect(addMonths(new Date(-8640000000000000), 0)).toEqual(new Date(-8.64e15));
    expect(addMonths(new Date(-8640000000000000), 0, 'UTC')).toEqual(new Date(-8.64e15));
  });

  // The year -100 is not a leap year, so its February has 28 days.
  test('25 months after January 30 of the year -102 in UTC', () => {
    const date1 = new Date(Date.UTC(-102, 0, 30, 0, 30));
    const date2 = new Date(Date.UTC(-100, 1, 28, 0, 30));

    expect(addMonths(date1, 25, 'UTC')).toEqual(date2);
  });

  // January's zero-based month index is 0, so truncating 0 + (-1.5) gives -1 (December).
  test('-1.5 months after January 31, 1990 in UTC', () => {
    const date1 = new Date(Date.UTC(1990, 0, 31, 7));
    const date2 = new Date(Date.UTC(1989, 11, 31, 7));

    expect(addMonths(date1, -1.5, 'UTC')).toEqual(date2);
  });
});

describe('Zero months', () => {
  beforeAll(() => (process.env.TZ = 'America/New_York'));

  test('Keeps the second occurrence of a repeated hour', () => {
    // 1:30 AM EST on November 2, 2025, an hour after 1:30 AM EDT
    const date = new Date('2025-11-02T06:30:00Z');

    expect(addMonths(date, 0)).toEqual(date);
    expect(addMonths(date, 0, 'America/New_York')).toEqual(date);
  });

  test('Returns a new Date object', () => {
    const date = new Date(0);

    expect(addMonths(date, 0)).not.toBe(date);
    expect(addMonths(date, 0, 'America/New_York')).not.toBe(date);
  });

  test('Returns an invalid date for an invalid date or an unknown time zone', () => {
    expect(addMonths(new Date(NaN), 0).getTime()).toBeNaN();
    expect(addMonths(new Date(NaN), 0, 'America/New_York').getTime()).toBeNaN();
    expect(addMonths(new Date(0), 0, 'Invalid/Zone').getTime()).toBeNaN();
  });
});

describe('Invalid input', () => {
  test('Invalid Date with a time zone', () => {
    expect(addMonths(new Date(NaN), 1, 'America/Los_Angeles').getTime()).toBeNaN();
    expect(addMonths(new Date(NaN), 1, Los_Angeles).getTime()).toBeNaN();
  });

  test('Unknown time zone', () => {
    expect(addMonths(new Date(0), 1, 'Invalid/Zone').getTime()).toBeNaN();
  });
});
