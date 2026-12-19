/* eslint-disable @typescript-eslint/no-deprecated -- these tests exercise the deprecated TimeZone objects */
import { expect, test, describe, beforeAll } from 'vitest';
import { addYears } from '@/index.ts';
import Los_Angeles from '@/timezones/America/Los_Angeles.ts';

describe('Local Time', () => {
  beforeAll(() => (process.env.TZ = 'America/Los_Angeles'));

  test('One year after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2025, 0, 31, 10));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('Two years after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2026, 0, 31, 10));

    expect(addYears(date1, 2)).toEqual(date2);
  });

  test('Three years after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2027, 0, 31, 10));

    expect(addYears(date1, 3)).toEqual(date2);
  });

  test('One year after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2025, 1, 10, 9));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2025, 1, 10, 10));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2025, 1, 10, 11));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2023, 11, 3, 8));

    expect(addYears(date1, -1)).toEqual(date2);
  });

  test('One year before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2023, 11, 3, 9));

    expect(addYears(date1, -1)).toEqual(date2);
  });

  test('One year before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2023, 11, 3, 10));

    expect(addYears(date1, -1)).toEqual(date2);
  });

  test('One year after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2025, 10, 3, 9));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2025, 10, 3, 9));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2025, 10, 3, 10));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2025, 9, 3, 8));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2025, 9, 3, 9));

    expect(addYears(date1, 1)).toEqual(date2);
  });

  test('One year after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2025, 9, 3, 10));

    expect(addYears(date1, 1)).toEqual(date2);
  });
});

describe('UTC Time', () => {
  beforeAll(() => (process.env.TZ = 'America/Los_Angeles'));

  test('UTC timezone object when clamping a leap day', () => {
    const date1 = new Date(Date.UTC(2024, 1, 29, 0, 30));
    const date2 = new Date(Date.UTC(2025, 1, 28, 0, 30));

    expect(addYears(date1, 1, { zone_name: 'UTC', gmt_offset: [0] })).toEqual(date2);
  });

  test('One year after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2025, 0, 31, 10));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('Two years after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2026, 0, 31, 10));

    expect(addYears(date1, 2, 'UTC')).toEqual(date2);
  });

  test('Three years after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2027, 0, 31, 10));

    expect(addYears(date1, 3, 'UTC')).toEqual(date2);
  });

  test('One year after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2025, 1, 10, 9));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2025, 1, 10, 10));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2025, 1, 10, 11));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2023, 11, 3, 8));

    expect(addYears(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One year before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2023, 11, 3, 9));

    expect(addYears(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One year before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2023, 11, 3, 10));

    expect(addYears(date1, -1, 'UTC')).toEqual(date2);
  });

  test('One year after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2025, 10, 3, 8));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2025, 10, 3, 9));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2025, 10, 3, 10));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2025, 9, 3, 8));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2025, 9, 3, 9));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });

  test('One year after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2025, 9, 3, 10));

    expect(addYears(date1, 1, 'UTC')).toEqual(date2);
  });
});

describe('America/Los_Angeles', () => {
  beforeAll(() => (process.env.TZ = 'Australia/Sydney'));

  test('One year after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2025, 0, 31, 10));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('Two years after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2026, 0, 31, 10));

    expect(addYears(date1, 2, Los_Angeles)).toEqual(date2);
  });

  test('Three years after 2:00 AM on January 31, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 0, 31, 10));
    const date2 = new Date(Date.UTC(2027, 0, 31, 10));

    expect(addYears(date1, 3, Los_Angeles)).toEqual(date2);
  });

  test('One year after 1:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 9));
    const date2 = new Date(Date.UTC(2025, 1, 10, 9));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 2:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 10));
    const date2 = new Date(Date.UTC(2025, 1, 10, 10));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 3:00 AM on February 10, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 1, 10, 11));
    const date2 = new Date(Date.UTC(2025, 1, 10, 11));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year before 1:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 8));
    const date2 = new Date(Date.UTC(2023, 11, 3, 8));

    expect(addYears(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One year before 2:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 9));
    const date2 = new Date(Date.UTC(2023, 11, 3, 9));

    expect(addYears(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One year before 3:00 AM on December 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 11, 3, 10));
    const date2 = new Date(Date.UTC(2023, 11, 3, 10));

    expect(addYears(date1, -1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 1:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 8));
    const date2 = new Date(Date.UTC(2025, 10, 3, 9));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 1:00 AM PST on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 9));
    const date2 = new Date(Date.UTC(2025, 10, 3, 9));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 2:00 AM on November 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 10, 3, 10));
    const date2 = new Date(Date.UTC(2025, 10, 3, 10));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 1:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 8));
    const date2 = new Date(Date.UTC(2025, 9, 3, 8));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 2:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 9));
    const date2 = new Date(Date.UTC(2025, 9, 3, 9));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });

  test('One year after 3:00 AM on October 3, 2024', () => {
    const date1 = new Date(Date.UTC(2024, 9, 3, 10));
    const date2 = new Date(Date.UTC(2025, 9, 3, 10));

    expect(addYears(date1, 1, Los_Angeles)).toEqual(date2);
  });
});

describe('Edge cases', () => {
  test('Reaches year 0 with a time zone', () => {
    expect(addYears(new Date('0003-06-01T00:00:00Z'), -3, 'Asia/Tokyo')).toEqual(new Date('0000-06-01T00:00:00Z'));
  });
});

describe('Zero years', () => {
  beforeAll(() => (process.env.TZ = 'America/New_York'));

  test('Keeps the second occurrence of a repeated hour', () => {
    // 1:30 AM EST on November 2, 2025, an hour after 1:30 AM EDT
    const date = new Date('2025-11-02T06:30:00Z');

    expect(addYears(date, 0)).toEqual(date);
    expect(addYears(date, 0, 'America/New_York')).toEqual(date);
  });
});

describe('Invalid input', () => {
  test('Invalid Date with a time zone', () => {
    expect(addYears(new Date(NaN), 1, 'America/Los_Angeles').getTime()).toBeNaN();
    expect(addYears(new Date(NaN), 1, Los_Angeles).getTime()).toBeNaN();
  });

  test('Unknown time zone', () => {
    expect(addYears(new Date(0), 1, 'Invalid/Zone').getTime()).toBeNaN();
  });
});
