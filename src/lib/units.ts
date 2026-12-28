// Единицы времени на языке страницы из данных Unicode (CLDR): «2 ч», «2 h», «saa 2».
// Считается на сервере: в браузере данных по редким языкам может не быть. Цифры — западные везде.

import { LOCALES, type Locale } from "@/lib/i18n";

export const numberLocale = (l: string) => `${l}-u-nu-latn`;

/** Шаблон с {n} на месте числа. */
export function unitTemplate(lang: Locale, unit: "hour" | "minute" | "second" | "millisecond"): string {
  return new Intl.NumberFormat(numberLocale(LOCALES[lang].dateLocale), { style: "unit", unit, unitDisplay: "short" }).format(5).replace("5", "{n}");
}

export const fill = (template: string, n: number) => template.replace("{n}", String(n));

/** Секунды → «1 ч 40 мин»; `withSeconds` — для темпа: «1 мин 30 с». */
export function formatHm(lang: Locale, sec: number, withSeconds = false): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.round(sec % 60);
  const out: string[] = [];
  if (h) out.push(fill(unitTemplate(lang, "hour"), h));
  if (m) out.push(fill(unitTemplate(lang, "minute"), m));
  if (withSeconds && s) out.push(fill(unitTemplate(lang, "second"), s));
  return out.join(" ");
}
