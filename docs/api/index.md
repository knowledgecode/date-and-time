---
title: API Reference
---

Welcome to the comprehensive API reference for date-and-time v4.x. This section provides detailed documentation for all available functions, types, and options.

## Core Functions

### Formatting and Parsing

| Function                     | Description                                   |
|------------------------------|-----------------------------------------------|
| [`format()`](/date-and-time/api/format)       | Convert Date objects to formatted strings     |
| [`parse()`](/date-and-time/api/parse)         | Parse date strings into Date objects          |
| [`compile()`](/date-and-time/api/compile)     | Precompile format patterns for performance    |
| [`preparse()`](/date-and-time/api/preparse)   | Parse and return intermediate parsing results |
| [`isValid()`](/date-and-time/api/isvalid)     | Validate date string formats                  |
| [`transform()`](/date-and-time/api/transform) | Transform date strings between formats        |

### Date Arithmetic

| Function                                               | Description                                      |
|--------------------------------------------------------|--------------------------------------------------|
| [`addYears()`](/date-and-time/api/addyears)                             | Add/subtract years from dates                    |
| [`addMonths()`](/date-and-time/api/addmonths)                           | Add/subtract months from dates                   |
| [`addDays()`](/date-and-time/api/adddays)                               | Add/subtract days from dates                     |
| [`addHours()`](/date-and-time/api/addhours)                             | Add/subtract hours from dates                    |
| [`addMinutes()`](/date-and-time/api/addminutes)                         | Add/subtract minutes from dates                  |
| [`addSeconds()`](/date-and-time/api/addseconds)                         | Add/subtract seconds from dates                  |
| [`addMilliseconds()`](/date-and-time/api/addmilliseconds)               | Add/subtract milliseconds from dates             |
| [`subtract()`](/date-and-time/api/subtract)                             | Calculate time differences with Duration objects |

### Utility Functions

| Function                                     | Description                            |
|----------------------------------------------|----------------------------------------|
| [`isLeapYear()`](/date-and-time/api/utils/isleapyear)         | Check if a year is a leap year         |
| [`isSameDay()`](/date-and-time/api/utils/issameday)           | Check if two dates are on the same day |
| [`getDaysInMonth()`](/date-and-time/api/utils/getdaysinmonth) | Get the number of days in a month      |
| [`getISOWeekYear()`](/date-and-time/api/utils/getisoweekyear) | Get the ISO week year for a date       |
| [`getISOWeek()`](/date-and-time/api/utils/getisoweek)         | Get the ISO week number for a date     |

## Quick Examples

### Basic Usage

```typescript
import { format, parse, isValid } from 'date-and-time'

// Formatting
const date = new Date()
format(date, 'YYYY-MM-DD HH:mm:ss');
// => 2025-08-23 14:30:45

// Parsing
const parsed = parse('2025-08-23 14:30:45', 'YYYY-MM-DD HH:mm:ss');
// => Date object

// Validation
isValid('2025-02-29', 'YYYY-MM-DD'); // => false (not a leap year)
```

### With Options

```typescript
import { format } from 'date-and-time';
import ja from 'date-and-time/locales/ja';

format(new Date(), 'YYYY年M月D日(ddd) HH:mm', {
  locale: ja,
  timeZone: 'Asia/Tokyo'
});
// => 2025年8月23日(土) 23:30
```

## Supported Locales

date-and-time supports 40+ locales. Import only the ones you need:

```typescript
// Examples
import ar from 'date-and-time/locales/ar';          // Arabic
import ja from 'date-and-time/locales/ja';          // Japanese
import es from 'date-and-time/locales/es';          // Spanish
import fr from 'date-and-time/locales/fr';          // French
import de from 'date-and-time/locales/de';          // German
import ru from 'date-and-time/locales/ru';          // Russian
import zhHans from 'date-and-time/locales/zh-Hans'; // Simplified Chinese
```

For a complete list of all supported locales with import examples, see [Supported Locales](/date-and-time/locales).

## Supported Timezones

Complete IANA timezone database support. Pass an IANA timezone name string directly to any function:

```typescript
format(new Date(), 'YYYY-MM-DD HH:mm:ss', { timeZone: 'Asia/Tokyo' });
format(new Date(), 'YYYY-MM-DD HH:mm:ss', { timeZone: 'America/New_York' });
```

For a complete list of all supported timezones, see [Supported Timezones](/date-and-time/timezones).

## Numeral Systems

Support for different numeral systems:

```typescript
import arab from 'date-and-time/numerals/arab';   // Arabic-Indic
import beng from 'date-and-time/numerals/beng';   // Bengali
import mymr from 'date-and-time/numerals/mymr';   // Myanmar
import latn from 'date-and-time/numerals/latn';   // Latin (default)

format(new Date(), 'DD/MM/YYYY', { numeral: arab });
// => ٠٨/٠٧/٢٠٢٥
```

## Error Handling

### Parse Failures

```typescript
import { parse, isValid } from 'date-and-time';

// Always check validity first
if (!isValid('invalid-date', 'YYYY-MM-DD')) {
  throw new Error('Invalid date format');
}

// Or check parse results
const result = parse('invalid-date', 'YYYY-MM-DD');
if (isNaN(result.getTime())) {
  throw new Error('Parse failed');
}
```

### Type Safety

```typescript
import { format } from 'date-and-time';

type FormatterOptions = NonNullable<Parameters<typeof format>[2]>;

// TypeScript will catch type errors
const options: FormatterOptions = {
  locale: 'invalid',  // ❌ TypeScript error
  timeZone: 123       // ❌ TypeScript error
};
```

## Performance Tips

1. **Use `compile()`** for repeated operations:

   ```typescript
   const pattern = compile('YYYY-MM-DD HH:mm:ss');
   // Reuse pattern for better performance
   ```

2. **Import only what you need**:

   ```typescript
   import { format } from 'date-and-time';  // ✅ Tree-shakable
   import * as date from 'date-and-time';  // ❌ Imports everything
   ```

## Migration from v3.x

If you're migrating from version 3.x, see the [Migration Guide](/date-and-time/migration) for detailed upgrade instructions and breaking changes.
