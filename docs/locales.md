---
title: Locales
---

Locales customize the language-specific strings used in date formatting and parsing — month names, day-of-week names, and AM/PM indicators. By default, the library uses English (`en`). To use another language, import the corresponding locale module and pass it as the `locale` option.

```typescript
import { format, parse } from 'date-and-time';
import es from 'date-and-time/locales/es';

const date = new Date('2025-08-23T12:00:00');

format(date, 'MMMM D, YYYY', { locale: es });
// => agosto 23, 2025

format(date, 'ddd, D MMM', { locale: es });
// => sáb, 23 ago
```

## Context-Dependent Names

Some languages write a month or weekday name differently within a date. These locales switch to that form depending on the other tokens in the format string:

| Locales | Tokens | Use the form within a date when the format string has |
| --- | --- | --- |
| `cs`, `el`, `fi`, `pl`, `uk` | `MMMM` | a day |
| `ru` | `MMMM`, `MMM` | a day |
| `bn`, `de`, `no` | `MMM` | a year or a day |
| `uz-Latn`, `vi` | `MMMM`, `MMM` | a year or a day |
| `az`, `de` | `ddd` | a day, or a time (`h`, or `H` with `m`) without a year, month, fractional second, or time zone |

`parse()` and the `day-of-week` plugin follow the same rule, so they read only the form that `format()` writes with the same format string.

```typescript
import { format } from 'date-and-time';
import ru from 'date-and-time/locales/ru';

format(new Date(2025, 2, 8), 'D MMMM YYYY', { locale: ru });
// => 8 марта 2025

format(new Date(2025, 2, 8), 'MMMM YYYY', { locale: ru });
// => март 2025
```

### Changing the Names

A bundled locale has one method for each list of names. To use other names, pass a copy of the locale with your own method. The other lists stay as they are.

| Token | Method | Names in the list |
| --- | --- | --- |
| `MMMM` | `getLongMonthList` | 12, from January |
| `MMM` | `getShortMonthList` | 12, from January |
| `dddd` | `getLongDayOfWeekList` | 7, from Sunday |
| `ddd` | `getShortDayOfWeekList` | 7, from Sunday |
| `dd` | `getNarrowDayOfWeekList` | 7, from Sunday |
| `AA` | `getLongUppercaseMeridiemList` | 2, AM and PM |
| `aa` | `getLongLowercaseMeridiemList` | 2, AM and PM |
| `A` | `getShortUppercaseMeridiemList` | 2, AM and PM |
| `a` | `getShortLowercaseMeridiemList` | 2, AM and PM |

```typescript
import { format, parse } from 'date-and-time';
import de from 'date-and-time/locales/de';

const austrian = {
  ...de,
  getShortMonthList: () => ['Jän', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
};

format(new Date(2025, 0, 8), 'D MMM', { locale: austrian });
// => 8 Jän

parse('8 Jän 2025', 'D MMM YYYY', { locale: austrian });
// => Wed Jan 08 2025 00:00:00 GMT-0800
```

Pass the same copy to `format()` and `parse()`, so that `parse()` reads the names that `format()` writes. Leave `getLocale` as it is, since it identifies the language of the locale.

Each method receives the tokens of the format string in `compiledObj`, so it can choose the names by what stands beside them. The following locale leaves out the full stop unless the format string has a day:

```typescript
import { format } from 'date-and-time';
import de from 'date-and-time/locales/de';
import type { Locale } from 'date-and-time/plugin';

const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

const locale: Locale = {
  ...de,
  getShortMonthList: options => options.compiledObj.some(token => /^D+$/.test(token))
    ? de.getShortMonthList(options)
    : months
};

format(new Date(2025, 0, 8), 'D MMM YYYY', { locale });
// => 8 Jan. 2025

format(new Date(2025, 0, 8), 'MMM YYYY', { locale });
// => Jan 2025
```

In versions 4.0.0 through 4.9.2, `bn`, `de`, `no`, `uz-Latn`, and `vi` always used the form within a date, and `az` always used the name on its own. To keep writing and reading those names, replace the list with one that holds them, as `austrian` does above.

## Supported Locales

The following 41 locales are available:

### ar (Arabic)

```typescript
import ar from 'date-and-time/locales/ar';
```

### az (Azerbaijani)

```typescript
import az from 'date-and-time/locales/az';
```

### bn (Bengali)

```typescript
import bn from 'date-and-time/locales/bn';
```

`MMMM` gives `জানুয়ারি` for January and `ফেব্রুয়ারি` for February. In versions 4.0.0 through 4.9.2, it gave `জানুয়ারী` and `ফেব্রুয়ারী`. `parse()` still reads those names.

### cs (Czech)

```typescript
import cs from 'date-and-time/locales/cs';
```

`MMM` gives the abbreviated month name, such as `bře` for March. In versions 4.0.0 through 4.9.0, it gave the full name, such as `březen`, when the format string had no day token. `parse()` no longer reads those strings with `MMM`; use `MMMM` instead.

`dd` gives the two-letter weekday name, such as `po` for Monday. In versions 4.0.0 through 4.9.2, it gave a single letter, and some weekdays shared one, such as `P` for Monday and Friday. The `day-of-week` plugin no longer reads those letters.

### da (Danish)

```typescript
import da from 'date-and-time/locales/da';
```

### de (German)

```typescript
import de from 'date-and-time/locales/de';
```

### el (Greek)

```typescript
import el from 'date-and-time/locales/el';
```

### en (English)

```typescript
import en from 'date-and-time/locales/en';
```

### es (Spanish)

```typescript
import es from 'date-and-time/locales/es';
```

### fa (Persian)

```typescript
import fa from 'date-and-time/locales/fa';
```

`MMMM` and `MMM` give the Persian names of the Gregorian months, such as `مارس` for March. In versions 4.0.0 through 4.9.0, they gave month names of the Iranian calendar, such as `اسفند`, which do not fit a Gregorian date. `parse()` no longer reads strings written with those names.

### fi (Finnish)

```typescript
import fi from 'date-and-time/locales/fi';
```

`dddd` gives the basic form of the weekday name, such as `maanantai` for Monday. In 4.9.0 and earlier, every day except Sunday used the form meaning "on that weekday", such as `maanantaina` ("on Monday"). The `day-of-week` plugin no longer reads those names.

`MMM` gives the abbreviated month name, such as `maalis` for March. In versions 4.0.0 through 4.9.0, it gave the month number, such as `3`, when the format string had a day token. `parse()` no longer reads those strings with `MMM`; use `M` instead.

### fr (French)

```typescript
import fr from 'date-and-time/locales/fr';
```

### he (Hebrew)

```typescript
import he from 'date-and-time/locales/he';
```

### hi (Hindi)

```typescript
import hi from 'date-and-time/locales/hi';
```

For October, `MMMM` gives `अक्टूबर` and `MMM` gives `अक्टू॰`. In versions 4.0.0 through 4.9.2, they gave `अक्तूबर` and `अक्तू॰`. `parse()` still reads those names.

### hu (Hungarian)

```typescript
import hu from 'date-and-time/locales/hu';
```

`ddd` gives the short weekday name, such as `H` for Monday. In 4.9.2 and earlier, it gave a longer form, such as `hét`. The `day-of-week` plugin no longer reads those names, except `sze` and `szo` with the `ignoreCase` option.

### id (Indonesian)

```typescript
import id from 'date-and-time/locales/id';
```

### it (Italian)

```typescript
import it from 'date-and-time/locales/it';
```

### ja (Japanese)

```typescript
import ja from 'date-and-time/locales/ja';
```

### ko (Korean)

```typescript
import ko from 'date-and-time/locales/ko';
```

### ms (Malay)

```typescript
import ms from 'date-and-time/locales/ms';
```

### my (Burmese)

```typescript
import my from 'date-and-time/locales/my';
```

`dd` gives a different name for each weekday, such as `လာ` for Monday. In versions 4.0.0 through 4.9.2, it gave a single letter, and Sunday and Monday shared `တ`. The `day-of-week` plugin no longer reads those letters.

### nl (Dutch)

```typescript
import nl from 'date-and-time/locales/nl';
```

### no (Norwegian)

```typescript
import no from 'date-and-time/locales/no';
```

### pl (Polish)

```typescript
import pl from 'date-and-time/locales/pl';
```

### pt-BR (Brazilian Portuguese)

```typescript
import ptBR from 'date-and-time/locales/pt-BR';
```

### pt-PT (European Portuguese)

```typescript
import ptPT from 'date-and-time/locales/pt-PT';
```

`MMM` gives the abbreviated month name, such as `mar.` for March. In versions 4.0.0 through 4.9.0, it gave the two-digit month number, such as `03`. `parse()` no longer reads those strings with `MMM`; use `MM` instead.

### ro (Romanian)

```typescript
import ro from 'date-and-time/locales/ro';
```

### ru (Russian)

```typescript
import ru from 'date-and-time/locales/ru';
```

### rw (Kinyarwanda)

```typescript
import rw from 'date-and-time/locales/rw';
```

`MMM`, `ddd`, and `dd` give names that start with a capital letter, such as `Mut.` for January. In versions 4.0.0 through 4.9.2, those names were in lowercase, such as `mut.`. `parse()` and the `day-of-week` plugin read the lowercase names only with the `ignoreCase` option.

### sr-Cyrl (Serbian Cyrillic)

```typescript
import srCyrl from 'date-and-time/locales/sr-Cyrl';
```

### sr-Latn (Serbian Latin)

```typescript
import srLatn from 'date-and-time/locales/sr-Latn';
```

### sv (Swedish)

```typescript
import sv from 'date-and-time/locales/sv';
```

### ta (Tamil)

```typescript
import ta from 'date-and-time/locales/ta';
```

### th (Thai)

```typescript
import th from 'date-and-time/locales/th';
```

`ddd` gives the short weekday name, such as `จันทร์` for Monday. In versions 4.0.0 through 4.9.2, it gave the same form as `dd`, such as `จ.`. The `day-of-week` plugin still reads those names with `ddd`.

### tr (Turkish)

```typescript
import tr from 'date-and-time/locales/tr';
```

### uk (Ukrainian)

```typescript
import uk from 'date-and-time/locales/uk';
```

### uz-Cyrl (Uzbek Cyrillic)

```typescript
import uzCyrl from 'date-and-time/locales/uz-Cyrl';
```

### uz-Latn (Uzbek Latin)

```typescript
import uzLatn from 'date-and-time/locales/uz-Latn';
```

### vi (Vietnamese)

```typescript
import vi from 'date-and-time/locales/vi';
```

`ddd` gives the short weekday name, such as `Thứ 2` for Monday. In versions 4.0.0 through 4.9.2, it gave names such as `Th 2`. The `day-of-week` plugin no longer reads those names.

### zh-Hans (Simplified Chinese)

```typescript
import zhHans from 'date-and-time/locales/zh-Hans';
```

### zh-Hant (Traditional Chinese)

```typescript
import zhHant from 'date-and-time/locales/zh-Hant';
```
