import { expect, test } from 'vitest';
import { isValid, parse, preparse } from '@/index.ts';
import { parser } from '@/plugins/day-of-week.ts';

test('dddd, ddd, and dd read a weekday name', () => {
  expect(isValid('Saturday', 'dddd', { plugins: [parser] })).toBe(true);
  expect(isValid('Sat', 'ddd', { plugins: [parser] })).toBe(true);
  expect(isValid('Sa', 'dd', { plugins: [parser] })).toBe(true);
});

test('the weekday sets no date component', () => {
  const dt = { Y: 2025, M: 8, D: 23, _index: 19, _length: 19, _match: 4 };
  expect(preparse('Saturday 2025-08-23', 'dddd YYYY-MM-DD', { plugins: [parser] })).toEqual(dt);
});

test('a weekday that disagrees with the date is not checked', () => {
  expect(parse('Monday 2025-08-23', 'dddd YYYY-MM-DD', { plugins: [parser] })).toEqual(new Date(2025, 7, 23));
});

test('an unknown weekday name fails', () => {
  expect(isValid('Caturday', 'dddd', { plugins: [parser] })).toBe(false);
});

test('without the plugin, a weekday token does not parse', () => {
  expect(isValid('Saturday', 'dddd')).toBe(false);
});
