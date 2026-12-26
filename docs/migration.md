---
title: Migration Guide
---

Version `4.x` has been completely rewritten in TypeScript and some features from `3.x` are no longer compatible. This section explains the changes to each feature and the migration methods.

## Installation

Version `4.x` adopts a modern development style and no longer supports older browsers. Module imports are only supported in ES Modules or CommonJS style. Additionally, since functions can now be imported directly, it is more likely to reduce the final module size through bundler tree shaking.

### ES Modules (Recommended)

```typescript
import { format } from 'date-and-time';

format(new Date(), 'ddd, MMM DD YYYY');
// => Wed, Jul 09 2025
```

### CommonJS

```typescript
const { format } = require('date-and-time');

format(new Date(), 'ddd, MMM DD YYYY');
// => Wed, Jul 09 2025
```

## CDN Usage

For browser-only projects, you can use date-and-time directly from a CDN:

### Via jsDelivr

```html
<script type="module">
  import { format } from 'https://cdn.jsdelivr.net/npm/date-and-time/dist/index.js';

  console.log(format(new Date(), 'YYYY/MM/DD'));
</script>
```

### Via unpkg

```html
<script type="module">
  import { format } from 'https://unpkg.com/date-and-time/dist/index.js';

  console.log(format(new Date(), 'YYYY/MM/DD'));
</script>
```

## API

### format

The third argument has been changed from `boolean` to `FormatterOptions`. With `FormatterOptions`, you can now specify timezone and locale settings. If you previously set the third argument to `true` to output in UTC timezone, you can achieve the same output as follows:

```typescript
import { format } from 'date-and-time';

format(new Date(), 'ddd, MMM DD YYYY hh:mm A [GMT]Z', { timeZone: 'UTC' });
// => Fri, Jan 02 2015 07:14 AM GMT+0000
```

Additionally, since the `timezone` plugin has been integrated into the main library, the `formatTZ` function is now obsolete. Pass an IANA timezone name string directly to the `timeZone` option:

```typescript
import { format } from 'date-and-time';

const now = new Date();

format(now, 'YYYY-MM-DD HH:mm:ss [EDT]', { timeZone: 'America/New_York' });
// => 2025-08-23 10:30:45 EDT
```

### parse

The third argument has been changed from `boolean` to `ParserOptions`. With `ParserOptions`, you can now specify timezone and locale settings. If you previously set the third argument to `true` to parse input in UTC timezone, you can achieve the same output as follows:

```typescript
import { parse } from 'date-and-time';

parse('11:14:05 PM', 'h:mm:ss A', { timeZone: 'UTC' });
// => Jan 01 1970 23:14:05 GMT+0000
```

Additionally, since the `timezone` plugin has been integrated into the main library, the `parseTZ` function is now obsolete. Pass an IANA timezone name string directly to the `timeZone` option:

```typescript
import { parse } from 'date-and-time';
import fr from 'date-and-time/locales/fr';

parse(
  '02 janv. 2015, 11:14:05 PM', 'DD MMM YYYY, h:mm:ss A',
  { timeZone: 'Europe/Paris', locale: fr }
);
// => Jan 02 2015 23:14:05 GMT+0100
```

The input must also match the whole format string. v3 accepted input that ended before the format string did and filled in the missing components with their default values, so `date.parse('2025-08', 'YYYY-MM-DD')` returned August 1, 2025. v4 returns `Invalid Date` for such input. Parse it with a format string that matches it instead:

```typescript
import { parse } from 'date-and-time';

parse('2025-08', 'YYYY-MM-DD');
// => Invalid Date

parse('2025-08', 'YYYY-MM');
// => Aug 01 2025 00:00:00 GMT-0700
```

### preparse

The third argument has been changed from `boolean` to `ParserOptions`. With `ParserOptions`, you can now specify locale and other parsing settings. The result does not depend on the timezone, because `preparse()` returns the values as read, so the `true` you previously passed for UTC input can simply be dropped:

```typescript
import { preparse } from 'date-and-time';

preparse('11:14:05 PM', 'h:mm:ss A');
// => {
//   A: 1,
//   h: 11,
//   m: 14,
//   s: 5,
//   _index: 11,
//   _length: 11,
//   _match: 4
// }
```

Additionally, the `PreparseResult` object returned by the `preparse` function has the following changes:

- Properties for tokens that were not read are not included. For example, in the code example above, since the string does not contain a date part, properties representing dates such as `Y`, `M`, and `D` are not included.
- Read values are returned as-is. For example, previously, time read in 12-hour format was converted to 24-hour format, but this is no longer done.
- When the input does not match the whole format string, the result has `_mismatch: true`. Properties read before the mismatch are still included.

### isValid

The following usage that takes `PreparseResult` as an argument is now obsolete.

```typescript
import { isValid, preparse } from 'date-and-time';

const pr = preparse('11:14:05 PM', 'h:mm:ss A');

// This usage is no longer supported
isValid(pr);
```

Other changes are the same as for the `parse` function.

### transform

The fourth argument has been changed from `boolean` to `FormatterOptions`. With `FormatterOptions`, you can now specify timezone and locale settings. Additionally, `ParserOptions` has been added as a parameter before `FormatterOptions`. Since the `timezone` plugin has been integrated into the main library, the `transformTZ` function is now obsolete.

```typescript
import { transform } from 'date-and-time';

// Convert 24-hour format to 12-hour format
transform('13:05', 'HH:mm', 'hh:mm A', { timeZone: 'UTC' }, { timeZone: 'UTC' });
// => 01:05 PM

// Convert East Coast time to West Coast time
transform(
  '3/8/2020 1:05 PM', 'D/M/YYYY h:mm A', 'D/M/YYYY h:mm A',
  { timeZone: 'America/New_York' }, { timeZone: 'America/Los_Angeles' }
);
// => 3/8/2020 10:05 AM
```

### addYears

The third argument has been changed from `boolean` to `TimeZone | string`. If you previously set the third argument to `true` to calculate in UTC timezone, you can achieve the same output as follows:

```typescript
import { addYears } from 'date-and-time';

const now = new Date(Date.UTC(2024, 2, 11, 1));
// => Mar 11 2024 01:00:00 GMT+0000

addYears(now, 1, 'UTC');
// => Mar 11 2025 01:00:00 GMT+0000
```

Additionally, since the `timezone` plugin has been integrated into the main library, the `addYearsTZ` function is now obsolete. Pass an IANA timezone name string directly:

```typescript
import { addYears } from 'date-and-time';

const now = new Date(2024, 2, 11, 1);
// => Mar 11 2024 01:00:00 GMT-07:00

addYears(now, 1, 'America/Los_Angeles');
// => Mar 11 2025 01:00:00 GMT-07:00
```

### addMonths

The changes are the same as for the `addYears` function.

### addDays

The changes are the same as for the `addYears` function.

### subtract

The calculation order has been reversed. Previously, the second argument was subtracted from the first argument, but now the first argument is subtracted from the second argument.
Additionally, the return value object has been changed to `Duration`. You can achieve the same output as before as follows:

```typescript
import { subtract } from 'date-and-time';

const yesterday = new Date(2015, 0, 1);
const today = new Date(2015, 0, 2);

subtract(yesterday, today).toDays().value;         // => 1
subtract(yesterday, today).toHours().value;        // => 24
subtract(yesterday, today).toMinutes().value;      // => 1440
subtract(yesterday, today).toSeconds().value;      // => 86400
subtract(yesterday, today).toMilliseconds().value; // => 86400000
```

### timeSpan

The `timeSpan` plugin is now obsolete as it has been integrated into the main library's `subtract` function. Please note that the argument order of the `subtract` function has changed. You can achieve the same output as before as follows:

```typescript
import { subtract } from 'date-and-time';

const new_years_day = new Date(2020, 0, 1);
const now = new Date(2020, 2, 5, 1, 2, 3, 4);

subtract(new_years_day, now).toDays().format('D HH:mm:ss.SSS');
// => 64 01:02:03.004

subtract(new_years_day, now).toHours().format('H [hours] m [minutes] s [seconds]');
// => 1537 hours 2 minutes 3 seconds

subtract(new_years_day, now).toMinutes().format('mmmmmmmmmm [minutes]');
// => 0000092222 minutes
```

### isSameDay

Two Invalid Dates are no longer treated as the same day. In `3.x`, and in `4.x` up to 4.8.0, `isSameDay` compared the results of `toDateString()`, which are both `'Invalid Date'`, so it returned `true`. Later releases return `false` whenever either argument is an Invalid Date:

```typescript
import { isSameDay } from 'date-and-time';

isSameDay(new Date(NaN), new Date(NaN));
// => false (true in 4.8.0 and earlier)
```

### isLeapYear

The year of an Invalid Date is no longer treated as a leap year. In `3.x`, and in `4.x` up to 4.9.0, `isLeapYear` returned `true` for `NaN` and for infinite values. Later releases return `false`:

```typescript
import { isLeapYear } from 'date-and-time';

isLeapYear(new Date(NaN).getFullYear());
// => false (true in 4.9.0 and earlier)
```

## Locale

The method for switching locales has changed. Previously, the locale used throughout the library was switched, but now it is specified as a function argument. Below is a code example for the `format` function.

```typescript
import { format } from 'date-and-time';
import es from 'date-and-time/locales/es';

format(new Date(), 'dddd, D [de] MMMM [de] YYYY, h:mm aa [GMT]ZZ', { locale: es });
// => miércoles, 23 de julio de 2025, 12:38 a.m. GMT-07:00
```

## Plugins

The following plugins are now obsolete as they have been integrated into the main library:

- `meridiem`
- `timespan`
- `timezone`

The custom plugin feature (`date.extend(...)`) that existed up to 3.x has been replaced by the `plugins` option, which accepts a plain object literal instead of mutating a global singleton. Below is a `Formatter` example. A `Parser` plugin is passed the same way, but its tokens are more limited: they can only set the date components the built-in parser already provides. See the Plugins guide for details on writing your own plugin.

```typescript
// 3.x
date.extend({
  formatter: {
    Q: function (d) { return String(Math.floor(d.getMonth() / 3) + 1); }
  }
});
date.format(new Date(), 'YYYY [Q]Q');
```

```typescript
// 4.x
import { format } from 'date-and-time';
import type { DateLike, FormatterPluginObject } from 'date-and-time/plugin';

const quarter: FormatterPluginObject = {
  Q: (d: DateLike) => String((d.getMonth() / 3 | 0) + 1)
};

format(new Date(), 'YYYY [Q]Q', { plugins: [quarter] });
```

The 3.x `extend` silently ignored any key that collided with a built-in token, leaving the built-in behavior in place. With `FormatterPluginObject`/`ParserPluginObject`, the same collision (such as `YYYY` or `MM`) is rejected at compile time instead. Note that an untyped plain object is not checked against built-in tokens, and custom plugins are searched before the built-in tokens; this differs from 3.x and can silently override a built-in token if the same key is reused.
