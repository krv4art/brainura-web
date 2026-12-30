// Даты и названия дней недели для тренажёра — на сервере: у Node есть все языки сайта, у браузера — нет.

import { numberLocale } from "@/lib/units";
import type { Locale } from "@/lib/i18n";
import type { WeekdayData } from "./weekday-trainer";

/** 48 дат 1900–2099, одни и те же при каждой сборке. */
const DATES = Array.from({ length: 48 }, (_, i) => {
  const days = (i * 7919 * 31 + 1117) % 73049; // дней от 01.01.1900 до 31.12.2099
  return new Date(Date.UTC(1900, 0, 1 + days));
});

export function weekdayData(lang: Locale, dateLocale: string): WeekdayData {
  const l = new Intl.Locale(numberLocale(dateLocale), { calendar: "gregory" }).toString();
  const weekday = new Intl.DateTimeFormat(l, { weekday: "long", timeZone: "UTC" });
  const long = new Intl.DateTimeFormat(l, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return {
    // Неделя с понедельника: 5 января 1970 — понедельник.
    days: Array.from({ length: 7 }, (_, i) => weekday.format(new Date(Date.UTC(1970, 0, 5 + i)))),
    dates: DATES.map((d) => ({ text: long.format(d), day: (d.getUTCDay() + 6) % 7 })),
  };
}
