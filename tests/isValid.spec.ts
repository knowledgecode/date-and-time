import { describe, expect, test, beforeAll } from 'vitest';
import { isValid, compile, format } from '@/index.ts';
import { parser } from '@/plugins/day-of-week.ts';

beforeAll(() => (process.env.TZ = 'UTC'));

test('2014-12-31 12:34:56.789 is valid', () => {
  expect(isValid('20141231123456789', 'YYYYMMDDHHmmssSSS')).toBe(true);
  expect(isValid('20141231123456789', compile('YYYYMMDDHHmmssSSS'))).toBe(true);
});

test('2012-2-29 is valid', () => {
  expect(isValid('2012-2-29', 'YYYY-M-D')).toBe(true);
  expect(isValid('2012-2-29', compile('YYYY-M-D'))).toBe(true);
});

test('2100-2-29 is invalid', () => {
  expect(isValid('2100-2-29', 'YYYY-M-D')).toBe(false);
  expect(isValid('2100-2-29', compile('YYYY-M-D'))).toBe(false);
});

test('2000-2-29 is valid', () => {
  expect(isValid('2000-2-29', 'YYYY-M-D')).toBe(true);
  expect(isValid('2000-2-29', compile('YYYY-M-D'))).toBe(true);
});

test('2014-2-29 is invalid', () => {
  expect(isValid('2014-2-29', 'YYYY-M-D')).toBe(false);
  expect(isValid('2014-2-29', compile('YYYY-M-D'))).toBe(false);
});

test('2014-2-28 is valid', () => {
  expect(isValid('2014-2-28', 'YYYY-M-D')).toBe(true);
  expect(isValid('2014-2-28', compile('YYYY-M-D'))).toBe(true);
});

test('2014-4-31 is invalid', () => {
  expect(isValid('2014-4-31', 'YYYY-M-D')).toBe(false);
  expect(isValid('2014-4-31', compile('YYYY-M-D'))).toBe(false);
});

test('24:00 is invalid', () => {
  expect(isValid('2014-4-30 24:00', 'YYYY-M-D H:m')).toBe(false);
  expect(isValid('2014-4-30 24:00', compile('YYYY-M-D H:m'))).toBe(false);
});

test('13:00 PM is invalid', () => {
  expect(isValid('2014-4-30 13:00 PM', 'YYYY-M-D h:m A')).toBe(false);
  expect(isValid('2014-4-30 13:00 PM', compile('YYYY-M-D h:m A'))).toBe(false);
});

test('23:60 is invalid', () => {
  expect(isValid('2014-4-30 23:60', 'YYYY-M-D H:m')).toBe(false);
  expect(isValid('2014-4-30 23:60', compile('YYYY-M-D H:m'))).toBe(false);
});

test('23:59:60 is invalid', () => {
  expect(isValid('2014-4-30 23:59:60', 'YYYY-M-D H:m:s')).toBe(false);
  expect(isValid('2014-4-30 23:59:60', compile('YYYY-M-D H:m:s'))).toBe(false);
});

test('All zero is invalid', () => {
  expect(isValid('00000000000000000', 'YYYYMMDDHHmmssSSS')).toBe(false);
  expect(isValid('00000000000000000', compile('YYYYMMDDHHmmssSSS'))).toBe(false);
});

test('All nine is invalid', () => {
  expect(isValid('99999999999999999', 'YYYYMMDDHHmmssSSS')).toBe(false);
  expect(isValid('99999999999999999', compile('YYYYMMDDHHmmssSSS'))).toBe(false);
});

test('foo is invalid', () => {
  expect(isValid('20150101235959', 'foo')).toBe(false);
  expect(isValid('20150101235959', compile('foo'))).toBe(false);
});

test('bar is invalid', () => {
  expect(isValid('20150101235959', 'bar')).toBe(false);
  expect(isValid('20150101235959', compile('bar'))).toBe(false);
});

test('YYYYMMDD is invalid', () => {
  expect(isValid('20150101235959', 'YYYYMMDD')).toBe(false);
  expect(isValid('20150101235959', compile('YYYYMMDD'))).toBe(false);
});

test('20150101235959 is invalid', () => {
  expect(isValid('20150101235959', '20150101235959')).toBe(false);
  expect(isValid('20150101235959', compile('20150101235959'))).toBe(false);
});

describe('incomplete input', () => {
  test.each([
    ['2025', 'YYYY-MM-DD'],
    ['2025-', 'YYYY-MM-DD'],
    ['2025-01', 'YYYY-MM-DD'],
    ['2025-01-', 'YYYY-MM-DD'],
    ['2025-01-01', 'YYYY-MM-DD HH:mm'],
    ['2025', 'YYYY[ required]'],
    ['2025', 'YYYY '],
    ['2025', 'YYYY ...'],
    ['2025', 'YYYY  ...'],
    ['2025 ', 'YYYY  ...']
  ])('%s does not complete %s', (dateString, formatString) => {
    expect(isValid(dateString, formatString)).toBe(false);
    expect(isValid(dateString, compile(formatString))).toBe(false);
  });

  test('a missing plugin token is invalid', () => {
    expect(isValid('2025-01-01 ', 'YYYY-MM-DD dddd', { plugins: [parser] })).toBe(false);
  });

  test.each([
    ['2025', 'YYYY'],
    ['2025-01', 'YYYY-MM'],
    ['2025-01-01', 'YYYY-MM-DD'],
    ['2025', 'YYYY...'],
    ['2025 additional text', 'YYYY...'],
    ['2025 ', 'YYYY '],
    ['2025 ', 'YYYY ...'],
    ['2025  ', 'YYYY  ...']
  ])('%s completes %s', (dateString, formatString) => {
    expect(isValid(dateString, formatString)).toBe(true);
    expect(isValid(dateString, compile(formatString))).toBe(true);
  });
});

describe('options', () => {
  test('hour12: h11', () => {
    expect(isValid('2000-01-01 00:00 AM', 'YYYY-MM-DD hh:mm A', { hour12: 'h11' })).toBe(true);
    expect(isValid('2000-01-01 11:00 AM', 'YYYY-MM-DD hh:mm A', { hour12: 'h11' })).toBe(true);
    expect(isValid('2000-01-01 00:00 PM', 'YYYY-MM-DD hh:mm A', { hour12: 'h11' })).toBe(true);
    expect(isValid('2000-01-01 11:00 PM', 'YYYY-MM-DD hh:mm A', { hour12: 'h11' })).toBe(true);

    expect(isValid('2000-01-01 12:00 AM', 'YYYY-MM-DD hh:mm A', { hour12: 'h11' })).toBe(false);
    expect(isValid('2000-01-01 12:00 PM', 'YYYY-MM-DD hh:mm A', { hour12: 'h11' })).toBe(false);
  });

  test('hour12: h12', () => {
    expect(isValid('2000-01-01 12:00 AM', 'YYYY-MM-DD hh:mm A', { hour12: 'h12' })).toBe(true);
    expect(isValid('2000-01-01 11:00 AM', 'YYYY-MM-DD hh:mm A', { hour12: 'h12' })).toBe(true);
    expect(isValid('2000-01-01 12:00 PM', 'YYYY-MM-DD hh:mm A', { hour12: 'h12' })).toBe(true);
    expect(isValid('2000-01-01 11:00 PM', 'YYYY-MM-DD hh:mm A', { hour12: 'h12' })).toBe(true);

    expect(isValid('2000-01-01 00:00 AM', 'YYYY-MM-DD hh:mm A', { hour12: 'h12' })).toBe(false);
    expect(isValid('2000-01-01 00:00 PM', 'YYYY-MM-DD hh:mm A', { hour12: 'h12' })).toBe(false);
  });

  test('hour24: h23', () => {
    expect(isValid('2000-01-01 00:00', 'YYYY-MM-DD HH:mm', { hour24: 'h23' })).toBe(true);
    expect(isValid('2000-01-01 01:00', 'YYYY-MM-DD HH:mm', { hour24: 'h23' })).toBe(true);
    expect(isValid('2000-01-01 23:00', 'YYYY-MM-DD HH:mm', { hour24: 'h23' })).toBe(true);

    expect(isValid('2000-01-01 24:00', 'YYYY-MM-DD HH:mm', { hour24: 'h23' })).toBe(false);
  });

  test('hour24: h24', () => {
    expect(isValid('2000-01-01 00:00', 'YYYY-MM-DD HH:mm', { hour24: 'h24' })).toBe(false);

    expect(isValid('2000-01-01 01:00', 'YYYY-MM-DD HH:mm', { hour24: 'h24' })).toBe(true);
    expect(isValid('2000-01-01 23:00', 'YYYY-MM-DD HH:mm', { hour24: 'h24' })).toBe(true);
    expect(isValid('2000-01-01 24:00', 'YYYY-MM-DD HH:mm', { hour24: 'h24' })).toBe(true);
  });

  test('ignoreCase: true', () => {
    expect(isValid('2025 May 4 Sunday 11 AM', 'YYYY MMMM D dddd h A', { ignoreCase: true, plugins: [parser] })).toBe(true);
    expect(isValid('2025 may 4 sunday 11 am', 'YYYY MMMM D dddd h A', { ignoreCase: true, plugins: [parser] })).toBe(true);
    expect(isValid('2025 MAY 4 SUNDAY 11 AM', 'YYYY MMMM D dddd h A', { ignoreCase: true, plugins: [parser] })).toBe(true);
  });

  test('calendar: buddhist', () => {
    expect(isValid('9999-01-01 12:00 AM', 'YYYY-MM-DD hh:mm A', { calendar: 'buddhist' })).toBe(true);
    expect(isValid('0544-01-01 12:00 AM', 'YYYY-MM-DD hh:mm A', { calendar: 'buddhist' })).toBe(true);
    expect(isValid('0543-01-01 12:00 AM', 'YYYY-MM-DD hh:mm A', { calendar: 'buddhist' })).toBe(false);
  });

  test('timeZone: min', () => {
    process.env.TZ = 'America/Metlakatla';
    const dateString = format(new Date(-3225223728000), 'YYYY-MM-DD[T]HH:mm:ss ZZ');
    expect(isValid(dateString, 'YYYY-MM-DD[T]HH:mm:ss ZZ')).toBe(true);
  });

  test('timeZone: max', () => {
    process.env.TZ = 'Asia/Manila';
    const dateString = format(new Date(-3944621033000), 'YYYY-MM-DD[T]HH:mm:ss ZZ');
    expect(isValid(dateString, 'YYYY-MM-DD[T]HH:mm:ss ZZ')).toBe(true);
  });

  test('defaultDate: year for leap day validation', () => {
    expect(isValid('02-29', 'MM-DD', { defaultDate: { Y: 2024 } })).toBe(true);
    expect(isValid('02-29', 'MM-DD', { defaultDate: { Y: 2023 } })).toBe(false);
    expect(isValid('02-29', 'MM-DD')).toBe(false); // defaults to 1970 (non-leap year)
  });

  test('defaultDate: month for day range validation', () => {
    expect(isValid('29', 'D', { defaultDate: { Y: 2024, M: 2 } })).toBe(true);
    expect(isValid('29', 'D', { defaultDate: { Y: 2023, M: 2 } })).toBe(false);
    expect(isValid('31', 'D', { defaultDate: { Y: 2024, M: 4 } })).toBe(false); // April has 30 days
  });

  test('defaultDate: timezone offset (Z) validation', () => {
    expect(isValid('12:00', 'HH:mm', { defaultDate: { Y: 2024, M: 1, D: 1, Z: 0 } })).toBe(true);
    expect(isValid('12:00', 'HH:mm', { defaultDate: { Y: 2024, M: 1, D: 1, Z: -999 } })).toBe(false);
  });

  test('defaultDate: H out of range', () => {
    expect(isValid('30', 'mm', { defaultDate: { Y: 2024, M: 1, D: 1, H: 25 } })).toBe(false);
    expect(isValid('30', 'mm', { defaultDate: { Y: 2024, M: 1, D: 1, H: 0 } })).toBe(true);
  });

  test('defaultDate: H not in format with hour24: h24 (regression)', () => {
    expect(isValid('30', 'mm', { defaultDate: { Y: 2024, M: 1, D: 1 }, hour24: 'h24' })).toBe(true);
  });
});

describe('comments spanning line breaks', () => {
  test('[a\nb] YYYY', () => {
    expect(isValid('a\nb 2000', '[a\nb] YYYY')).toBe(true);
  });
});

describe('line breaks outside brackets', () => {
  test('a line break must match the input', () => {
    expect(isValid('2000\n01', 'YYYY\nMM')).toBe(true);
    expect(isValid('200001', 'YYYY\nMM')).toBe(false);
  });
});

describe('unknown time zone', () => {
  test('fails without an offset', () => {
    expect(isValid('2025-01-01', 'YYYY-MM-DD', { timeZone: 'Invalid/Zone' })).toBe(false);
    expect(isValid('2025-01-01', 'YYYY-MM-DD', { timeZone: { zone_name: 'Invalid/Zone', gmt_offset: [0] } })).toBe(false);
  });

  test('an offset makes the zone irrelevant', () => {
    expect(isValid('2025-01-01 +0900', 'YYYY-MM-DD Z', { timeZone: 'Invalid/Zone' })).toBe(true);
    expect(isValid('2025-01-01', 'YYYY-MM-DD', { timeZone: 'Invalid/Zone', defaultDate: { Z: 0 } })).toBe(true);
  });

  test('known zones are valid', () => {
    expect(isValid('2025-01-01', 'YYYY-MM-DD', { timeZone: 'Asia/Tokyo' })).toBe(true);
    expect(isValid('2025-01-01', 'YYYY-MM-DD', { timeZone: 'utc' })).toBe(true);
  });
});
