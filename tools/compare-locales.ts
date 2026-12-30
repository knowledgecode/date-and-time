import { readdirSync } from 'node:fs';
import { format } from '@/index.ts';
import type { Locale } from '@/locale.ts';

type Field = [token: string, options: Intl.DateTimeFormatOptions];

const month: Field = ['M', { month: 'numeric' }];

// Each row holds the choices for one field of a pattern, which can also leave the field out.
const rows: Field[][] = [
  [month],
  [['YYYY', { year: 'numeric' }]],
  [['D', { day: 'numeric' }]],
  [['H', { hour: 'numeric', hourCycle: 'h23' }], ['h', { hour: 'numeric', hourCycle: 'h12' }]],
  [['m', { minute: 'numeric' }]],
  [['s', { second: 'numeric' }]],
  [['SSS', { fractionalSecondDigits: 3 }]],
  [['Z', { timeZoneName: 'longOffset' }]]
];
const combinations = rows.reduce<Field[][]>((list, row) => list.flatMap(fields => [fields, ...row.map(field => [...fields, field])]), [[]]);

const months = Array.from({ length: 12 }, (_, i) => new Date(Date.UTC(2024, i, 1, 9)));
const weekdays = Array.from({ length: 7 }, (_, i) => new Date(Date.UTC(2024, 8, i + 1, 9)));
const names = [
  { token: 'MMMM', type: 'month', style: 'long', dates: months },
  { token: 'MMM', type: 'month', style: 'short', dates: months },
  { token: 'dddd', type: 'weekday', style: 'long', dates: weekdays },
  { token: 'ddd', type: 'weekday', style: 'short', dates: weekdays }
] as const;

for (const file of readdirSync('src/locales').sort()) {
  const { default: locale } = await import(`../src/locales/${file}`) as { default: Locale };
  // Intl defaults to a non-Gregorian calendar or other digits for some locales, such as fa.
  const tag = new Intl.Locale(locale.getLocale(), { calendar: 'gregory', numberingSystem: 'latn' });

  for (const { token, type, style, dates } of names) {
    const patterns = combinations.filter(fields => type === 'weekday' || !fields.includes(month));
    const differences = patterns.flatMap(fields => {
      const pattern = [token, ...fields.map(([fieldToken]) => fieldToken)].join(' | ');
      const dtf = new Intl.DateTimeFormat(tag, Object.assign({ timeZone: 'UTC', [type]: style }, ...fields.map(([, options]) => options)) as Intl.DateTimeFormatOptions);
      const difference = dates
        .map(date => ({
          ours: format(date, pattern, { locale, timeZone: 'UTC' }).split(' | ')[0],
          theirs: dtf.formatToParts(date).find(part => part.type === type)?.value
        }))
        .find(({ ours, theirs }) => ours !== theirs);

      return difference ? [`${pattern}: ${difference.ours}, Intl: ${String(difference.theirs)}`] : [];
    });

    if (differences.length) {
      console.log(`${locale.getLocale()} ${token}: ${String(differences.length)} of ${String(patterns.length)} patterns, such as ${differences[0]}`);
    }
  }
}
