const compare = (array1: string[], array2: string[]) => {
  if (array1.length !== array2.length) {
    return false;
  }
  for (let i = 0, len = array1.length; i < len; i++) {
    if (array1[i] !== array2[i]) {
      return false;
    }
  }
  return true;
};

const getMonthNames = (locale: string, options: Intl.DateTimeFormatOptions) => {
  const dtf = new Intl.DateTimeFormat(locale, options);
  const months = [];

  for (let i = 0; i < 12; i++) {
    months.push(dtf.formatToParts(new Date(2024, i, 1, 0)).find(p => p.type === 'month')?.value ?? '');
  }
  return months;
};

// With other fields in the format, Intl gives a number or the full name for a short month in some locales.
// The names from the month alone replace them, unless those names contain digits, as in zh-Hans.
const getShortMonthNames = (locale: string, options: Intl.DateTimeFormatOptions) => {
  const months = getMonthNames(locale, options);
  const shortNames = getMonthNames(locale, { month: 'short' });

  if (shortNames.some(name => /\p{Nd}/u.test(name))) {
    return months;
  }
  if (months.every(month => /^\p{Nd}+$/u.test(month))) {
    return shortNames;
  }
  if (compare(months, getMonthNames(locale, { ...options, month: 'long' }))) {
    const longNames = getMonthNames(locale, { month: 'long' });

    // A month with no abbreviation keeps its spelling, which can differ from the month alone, as in ps.
    return months.map((month, i) => shortNames[i] === longNames[i] ? month : shortNames[i]);
  }
  return months;
};

// Intl can change the form of a month name with a year or with a day, so each form is listed once.
const getMonths = (locale: string, style: 'long' | 'short' | 'narrow') => {
  const options: Intl.DateTimeFormatOptions = { hour12: true, weekday: 'long', month: style, hour: 'numeric' };
  const getNames = style === 'short' ? getShortMonthNames : getMonthNames;
  const lists = [
    getNames(locale, options),
    getNames(locale, { ...options, year: 'numeric' }),
    getNames(locale, { ...options, year: 'numeric', day: 'numeric' })
  ];
  const forms = lists.filter((list, i) => lists.findIndex(other => compare(list, other)) === i);

  return forms.length === 1 ? forms[0] : forms;
};

const getWeekdays = (locale: string, style: 'long' | 'short' | 'narrow') => {
  const options1: Intl.DateTimeFormatOptions = { hour12: true, weekday: style, year: 'numeric', month: 'long', hour: 'numeric' };
  const options2: Intl.DateTimeFormatOptions = { ...options1, day: 'numeric' };
  const dtf1 = new Intl.DateTimeFormat(locale, options1);
  const dtf2 = new Intl.DateTimeFormat(locale, options2);
  const weekdays1 = [];
  const weekdays2 = [];

  for (let i = 1; i <= 7; i++) {
    weekdays1.push(dtf1.formatToParts(new Date(2024, 11, i, 0)).find(p => p.type === 'weekday')?.value ?? '');
  }
  for (let i = 1; i <= 7; i++) {
    weekdays2.push(dtf2.formatToParts(new Date(2024, 11, i, 0)).find(p => p.type === 'weekday')?.value ?? '');
  }
  return compare(weekdays1, weekdays2) ? weekdays1 : [weekdays1, weekdays2];
};

const getDayPeriod = (locale: string) => {
  const options1: Intl.DateTimeFormatOptions = { hour12: true, hour: 'numeric' };
  const options2: Intl.DateTimeFormatOptions = { ...options1, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dtf1 = new Intl.DateTimeFormat(locale, options1);
  const dtf2 = new Intl.DateTimeFormat(locale, options2);
  const dayperiod1: string[] = [];
  const dayperiod2: string[] = [];

  for (let i = 0; i < 24; i++) {
    const value = dtf1.formatToParts(new Date(2024, 11, 1, i)).find(p => p.type === 'dayPeriod')?.value ?? '';
    if (!dayperiod1.includes(value)) {
      dayperiod1.push(value);
    }
  }
  for (let i = 0; i < 24; i++) {
    const value = dtf2.formatToParts(new Date(2024, 11, 1, i)).find(p => p.type === 'dayPeriod')?.value ?? '';
    if (!dayperiod2.includes(value)) {
      dayperiod2.push(value);
    }
  }
  return compare(dayperiod1, dayperiod2) ? dayperiod1 : [dayperiod1, dayperiod2];
};

const getParts = (locale: string) => {
  const options: Intl.DateTimeFormatOptions = {
    hour12: false,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    fractionalSecondDigits: 3,
    timeZone: 'UTC',
    timeZoneName: 'longOffset'
  };
  const parts = new Intl.DateTimeFormat(locale, options).formatToParts(new Date());

  return parts.filter(part => part.type !== 'literal');
};

const getDate = (locale: string) => {
  const options: Intl.DateTimeFormatOptions = {
    hour12: true,
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    fractionalSecondDigits: 3,
    timeZone: 'Europe/Paris',
    timeZoneName: 'longOffset'
  };
  return new Intl.DateTimeFormat(locale, options).format(new Date());
};

const code = process.argv[2];

if (!code) {
  console.error('Please provide a locale code');
  process.exit(1);
}

// Intl defaults to a non-Gregorian calendar for some locales, such as fa.
const locale = new Intl.Locale(code, { calendar: 'gregory' }).toString();

const list = {
  MMMM: getMonths(locale, 'long'),
  MMM: getMonths(locale, 'short'),
  dddd: getWeekdays(locale, 'long'),
  ddd: getWeekdays(locale, 'short'),
  dd: getWeekdays(locale, 'narrow'),
  A: getDayPeriod(locale)
};

console.log(JSON.stringify(list, undefined, 2));
console.log(JSON.stringify(getParts(locale), undefined, 2));
console.log(getDate(locale));
