/* eslint-disable @typescript-eslint/no-deprecated -- these tests exercise the deprecated TimeZone objects */
import { describe, expect, test, beforeAll } from 'vitest';
import { format } from '@/index.ts';
import { formatter as zonename } from '@/plugins/zonename.ts';
import Los_Angeles from '@/timezones/America/Los_Angeles.ts';
import Tokyo from '@/timezones/Asia/Tokyo.ts';

beforeAll(() => (process.env.TZ = 'UTC'));

describe('plugins', () => {
  test('z', () => {
    const now = new Date(2025, 1 - 1, 1, 0);

    expect(format(now, 'z', { plugins: [zonename] })).toBe('UTC');
    expect(format(now, 'z', { plugins: [zonename], timeZone: 'UTC' })).toBe('UTC');
    expect(format(now, 'z', { plugins: [zonename], timeZone: Los_Angeles })).toBe('PST');
    expect(format(now, 'z', { plugins: [zonename], timeZone: Tokyo })).toBe('JST');
  });

  test('z in zones on Mountain Time under another name', () => {
    const winter = new Date(Date.UTC(2025, 1 - 1, 15, 19));
    const summer = new Date(Date.UTC(2015, 7 - 1, 15, 19));

    expect(format(winter, 'Z z', { plugins: [zonename], timeZone: 'America/Mazatlan' })).toBe('-0700 MST');
    expect(format(summer, 'Z z', { plugins: [zonename], timeZone: 'America/Mazatlan' })).toBe('-0600 MDT');
    expect(format(winter, 'Z z', { plugins: [zonename], timeZone: 'America/Hermosillo' })).toBe('-0700 MST');
    expect(format(winter, 'Z z', { plugins: [zonename], timeZone: 'America/Whitehorse' })).toBe('-0700 MST');
  });

  test('z and zz in a zone without a name', () => {
    const now = new Date(2025, 1 - 1, 1, 0);

    expect(format(now, 'z', { plugins: [zonename], timeZone: 'Etc/GMT+5' })).toBe('');
    expect(format(now, 'zz', { plugins: [zonename], timeZone: 'Etc/GMT+5' })).toBe('');
  });

  test('zz', () => {
    const now = new Date(2025, 1 - 1, 1, 0);

    expect(format(now, 'zz', { plugins: [zonename] })).toBe('Coordinated Universal Time');
    expect(format(now, 'zz', { plugins: [zonename], timeZone: 'UTC' })).toBe('Coordinated Universal Time');
    expect(format(now, 'zz', { plugins: [zonename], timeZone: Los_Angeles })).toBe('Pacific Standard Time');
    expect(format(now, 'zz', { plugins: [zonename], timeZone: Tokyo })).toBe('Japan Standard Time');
  });
});

describe('empty time zone', () => {
  beforeAll(() => (process.env.TZ = 'Asia/Tokyo'));

  test('falls back to the local time zone', () => {
    expect(format(new Date(0), 'z zz', { timeZone: '', plugins: [zonename] })).toBe('JST Japan Standard Time');
  });
});
