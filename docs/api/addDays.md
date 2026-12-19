---
title: addDays()
---

Adds or subtracts days from a Date object. Handles month boundaries, leap years, and daylight saving time transitions properly.

## Syntax

```typescript
addDays(dateObj, days[, timeZone])
```

### Parameters

| Parameter  | Type                 | Required | Description                                                            |
|------------|----------------------|----------|------------------------------------------------------------------------|
| `dateObj`  | `Date`               | Yes      | The base Date object                                                   |
| `days`     | `number`             | Yes      | Number of days to add (positive) or subtract (negative), as an integer |
| `timeZone` | `TimeZone \| string` | No       | Timezone for the calculation                                           |

### Returns

`Date` - A new Date object with the specified number of days added or subtracted, or an Invalid Date if `dateObj` is an invalid Date or `timeZone` names a timezone the runtime does not recognize

## Basic Examples

### Adding and Subtracting Days

```typescript
import { addDays } from 'date-and-time';

const date = new Date(2024, 7, 15); // August 15, 2024

// Add days
const future = addDays(date, 10);
console.log(future); // August 25, 2024

// Subtract days
const past = addDays(date, -5);
console.log(past); // August 10, 2024
```

### Daylight Saving Time Aware Calculations

```typescript
import { addDays } from 'date-and-time';

// Working with specific timezones
const nyDate = new Date('2024-03-10T05:00:00Z'); // March 10, 2024 05:00 UTC (DST transition day)

// Add 30 days in New York timezone
const futureNY = addDays(nyDate, 30, 'America/New_York');
console.log(futureNY); // April 9, 2024 04:00 UTC (EDT, DST adjusted)

// UTC calculation for comparison
const futureUTC = addDays(nyDate, 30, 'UTC');
console.log(futureUTC); // April 9, 2024 05:00 UTC (same time, no DST adjustment)
```

## Use Cases

### Work Day Calculations

```typescript
function addBusinessDays(date: Date, businessDays: number): Date {
  let result = new Date(date);
  let daysToAdd = businessDays;
  
  while (daysToAdd > 0) {
    result = addDays(result, 1);
    const dayOfWeek = result.getDay();
    
    // Skip weekends (0 = Sunday, 6 = Saturday)
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      daysToAdd--;
    }
  }
  
  return result;
}

const friday = new Date(2024, 7, 23); // August 23, 2024 (Friday)
const nextBusinessDay = addBusinessDays(friday, 1);
console.log(nextBusinessDay); // August 26, 2024 (Monday)
```

### Date Range Generation

```typescript
function generateDateRange(startDate: Date, endDate: Date): Date[] {
  const dates: Date[] = [];
  let currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    dates.push(new Date(currentDate));
    currentDate = addDays(currentDate, 1);
  }
  
  return dates;
}

const start = new Date(2024, 7, 28); // August 28, 2024
const end = new Date(2024, 8, 3);   // September 3, 2024
const dateRange = generateDateRange(start, end);
console.log(dateRange);
// [Aug 28, Aug 29, Aug 30, Aug 31, Sep 1, Sep 2, Sep 3]
```

## Immutability

`addDays()` does not modify the original Date object:

```typescript
const originalDate = new Date(2024, 7, 15);
const modifiedDate = addDays(originalDate, 10);

console.log(originalDate); // August 15, 2024 (unchanged)
console.log(modifiedDate); // August 25, 2024 (new object)
```

## See Also

- [`addYears()`](/date-and-time/api/addyears) - Add/subtract years
- [`addMonths()`](/date-and-time/api/addmonths) - Add/subtract months  
- [`addHours()`](/date-and-time/api/addhours) - Add/subtract hours
- [`addMinutes()`](/date-and-time/api/addminutes) - Add/subtract minutes
- [`addSeconds()`](/date-and-time/api/addseconds) - Add/subtract seconds
- [`addMilliseconds()`](/date-and-time/api/addmilliseconds) - Add/subtract milliseconds
- [`subtract()`](/date-and-time/api/subtract) - Calculate differences with Duration objects
