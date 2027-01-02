import { createLocalOrUTC } from './from-anything';
import { DateInput } from '../testing/chain';
import { isDate } from '../utils/type-checks';

export function parseDate(input: DateInput, format?: string | string[],
                          localeKey?: string, strict?: boolean, isUTC?: boolean): Date {
  if (isDate(input)) {
    return input;
  }

  const config = createLocalOrUTC(input, format, localeKey, strict, isUTC);

  return config._d;
}

export function utcAsLocal(date) {
  if (!(date instanceof Date)) {
    return null;
  }

  const year = date.getUTCFullYear();
  const earlyYear = year >= 0 && year < 100;
  // Skip the constructor's 1900 offset using a full Gregorian leap-year cycle.
  const local = new Date(
    earlyYear ? year + 400 : year,
    date.getUTCMonth(),
    date.getUTCDate(),
    date.getUTCHours(),
    date.getUTCMinutes(),
    date.getUTCSeconds(),
    date.getUTCMilliseconds()
  );
  if (earlyYear) {
    local.setFullYear(year);
  }
  return local;
}
