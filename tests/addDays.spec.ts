/* eslint-disable @typescript-eslint/no-deprecated -- these tests exercise the deprecated TimeZone objects */
import { expect, test, describe, beforeAll } from 'vitest';
import { addDays } from '@/index.ts';
import Los_Angeles from '@/timezones/America/Los_Angeles.ts';

describe('Local Time', () => {
  beforeAll(() => (process.env.TZ = 'America/Los_Angeles'));

  test('One day after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 1, 10));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('Two days after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 2, 10));

    expect(addDays(date1, 2)).toEqual(date2);
  });

  test('Three days after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 3, 10));

    expect(addDays(date1, 3)).toEqual(date2);
  });

  test('One day after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2024, 1, 11, 9));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2024, 1, 11, 10));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2024, 1, 11, 11));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2024, 11, 2, 8));

    expect(addDays(date1, -1)).toEqual(date2);
  });

  test('One day before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2024, 11, 2, 9));

    expect(addDays(date1, -1)).toEqual(date2);
  });

  test('One day before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2024, 11, 2, 10));

    expect(addDays(date1, -1)).toEqual(date2);
  });

  test('One day after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 4, 9));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 4, 9));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 4, 10));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2024, 9, 4, 8));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2024, 9, 4, 9));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2024, 9, 4, 10));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 1:00 AM on March 9, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 2, 9, 9));
    const date2 = new Date(Date.UTC(2024, 2, 10, 9));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  // 2:00 AM on March 10 is skipped, so the result is 3:00 AM PDT.
  test('One day after 2:00 AM on March 9, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 2, 9, 10));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addDays(date1, 1)).toEqual(date2);
  });

  test('One day after 3:00 AM on March 9, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 2, 9, 11));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addDays(date1, 1)).toEqual(date2);
  });
});

describe('UTC Time', () => {
  beforeAll(() => (process.env.TZ = 'America/Los_Angeles'));

  test('UTC timezone object across the daylight-saving transition', () => {
    const date1 = new Date(Date.UTC(2024, 2, 9, 12));
    const date2 = new Date(Date.UTC(2024, 2, 10, 12));

    expect(addDays(date1, 1, { zone_name: 'UTC', gmt_offset: [0] })).toEqual(date2);
  });

  test('One day after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 1, 10));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('Two days after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 2, 10));

    expect(addDays(date1, 2, 'UTC')).toEqual(date2);
  });

  test('Three days after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 3, 10));

    expect(addDays(date1, 3, 'UTC')).toEqual(date2);
  });

  test('One day after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2024, 1, 11, 9));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2024, 1, 11, 10));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2024, 1, 11, 11));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2024, 11, 2, 8));

    expect(addDays(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One day before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2024, 11, 2, 9));

    expect(addDays(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One day before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2024, 11, 2, 10));

    expect(addDays(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One day after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 4, 8));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 4, 9));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 4, 10));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2024, 9, 4, 8));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2024, 9, 4, 9));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One day after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2024, 9, 4, 10));

    expect(addDays(date1, 1, 'UTC')).toEqual(date2);
  });
});

describe('America/Los_Angeles', () => {
  beforeAll(() => (process.env.TZ = 'Australia/Sydney'));

  test('One day after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 1, 10));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('Two days after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 2, 10));

    expect(addDays(date1, 2, Los_Angeles)).toEqual(date2);
  });

  test('Three days after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2024, 1, 3, 10));

    expect(addDays(date1, 3, Los_Angeles)).toEqual(date2);
  });

  test('One day after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2024, 1, 11, 9));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2024, 1, 11, 10));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2024, 1, 11, 11));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2024, 11, 2, 8));

    expect(addDays(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One day before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2024, 11, 2, 9));

    expect(addDays(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One day before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2024, 11, 2, 10));

    expect(addDays(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2024, 10, 4, 9));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2024, 10, 4, 9));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2024, 10, 4, 10));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2024, 9, 4, 8));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2024, 9, 4, 9));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2024, 9, 4, 10));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 1:00 AM on March 9, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 2, 9, 9));
    const date2 = new Date(Date.UTC(2024, 2, 10, 9));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  // 2:00 AM on March 10 is skipped, so the result is 3:00 AM PDT.
  test('One day after 2:00 AM on March 9, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 2, 9, 10));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One day after 3:00 AM on March 9, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 2, 9, 11));
    const date2 = new Date(Date.UTC(2024, 2, 10, 10));

    expect(addDays(date1, 1, Los_Angeles)).toEqual(date2);
  });
});

describe('Edge cases', () => {
  test('Reaches the maximum date with a time zone', () => {
    expect(addDays(new Date(8640000000000000 - 86400000), 1, 'Asia/Tokyo')).toEqual(new Date(8.64e15));
  });

  test('Reaches the minimum date with a time zone', () => {
    expect(addDays(new Date(-8640000000000000 + 86400000), -1, 'America/New_York')).toEqual(new Date(-8.64e15));
  });

  test('Keeps the minimum date in a zone east of UTC', () => {
    expect(addDays(new Date(-8640000000000000), 0, 'Asia/Tokyo')).toEqual(new Date(-8.64e15));
  });

  test('Returns an invalid date past the maximum date with a time zone', () => {
    expect(addDays(new Date(8640000000000000), 1, 'Asia/Tokyo').getTime()).toBeNaN();
  });

  test('Returns an invalid date for an infinite number of days with a time zone', () => {
    expect(addDays(new Date(0), Infinity, 'Asia/Tokyo').getTime()).toBeNaN();
    expect(addDays(new Date(0), -Infinity, 'Asia/Tokyo').getTime()).toBeNaN();
  });
});

describe('Zero days', () => {
  beforeAll(() => (process.env.TZ = 'America/New_York'));

  test('Keeps the second occurrence of a repeated hour', () => {
    // 1:30 AM EST on November 2, 2025, an hour after 1:30 AM EDT
    const date = new Date('2025-11-02T06:30:00Z');

    expect(addDays(date, 0)).toEqual(date);
    expect(addDays(date, 0, 'America/New_York')).toEqual(date);
  });

  test('Returns a new Date object', () => {
    const date = new Date(0);

    expect(addDays(date, 0)).not.toBe(date);
    expect(addDays(date, 0, 'America/New_York')).not.toBe(date);
  });

  test('Returns an invalid date for an invalid date or an unknown time zone', () => {
    expect(addDays(new Date(NaN), 0).getTime()).toBeNaN();
    expect(addDays(new Date(NaN), 0, 'America/New_York').getTime()).toBeNaN();
    expect(addDays(new Date(0), 0, 'Invalid/Zone').getTime()).toBeNaN();
  });
});

describe('Invalid input', () => {
  test('Invalid Date with a time zone', () => {
    expect(addDays(new Date(NaN), 1, 'America/Los_Angeles').getTime()).toBeNaN();
    expect(addDays(new Date(NaN), 1, Los_Angeles).getTime()).toBeNaN();
  });

  test('Unknown time zone', () => {
    expect(addDays(new Date(0), 1, 'Invalid/Zone').getTime()).toBeNaN();
  });
});
