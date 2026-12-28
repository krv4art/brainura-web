// Единицы времени на языке страницы из данных Unicode (CLDR): «2 ч», «2 h», «saa 2».
// Считается на сервере: в браузере данных по редким языкам может не быть. Цифры — западные везде.

import { LOCALES, type Locale } from "@/lib/i18n";

// Не склейкой: у ar, hi, bn и др. в dateLocale уже стоит `-u-nu-latn`, повтор роняет Intl.
export const numberLocale = (l: string) => new Intl.Locale(l, { numberingSystem: "latn" }).toString();

type Unit = "hour" | "minute" | "second" | "millisecond";

/** Где CLDR молчит или даёт английское (tg, my, zu), а у sr «сат/сата/сати» — сокращение без склонения. */
const OWN: Partial<Record<Locale, Partial<Record<Unit, string>>>> = {
  tg: { hour: "{n} соат", minute: "{n} дақ.", second: "{n} сон.", millisecond: "{n} мс" },
  my: { second: "{n} စက္ကန့်" },
  zu: { hour: "{n} h", second: "{n} s" },
  sr: { hour: "{n} ч" },
};

/** Шаблон с {n} на месте числа. `one` — форма для единицы: «1 oră», но «5 ore». */
export function unitTemplate(lang: Locale, unit: Unit, one = false): string {
  const own = OWN[lang]?.[unit];
  if (own) return own;
  const n = one ? 1 : 5;
  return new Intl.NumberFormat(numberLocale(LOCALES[lang].dateLocale), { style: "unit", unit, unitDisplay: "short" }).format(n).replace(String(n), "{n}");
}

export const fill = (template: string, n: number) => template.replace("{n}", String(n));

/** Секунды → «1 ч 40 мин»; `withSeconds` — для темпа: «1 мин 30 с». */
export function formatHm(lang: Locale, sec: number, withSeconds = false): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.round(sec % 60);
  const out: string[] = [];
  if (h) out.push(fill(unitTemplate(lang, "hour", h === 1), h));
  if (m) out.push(fill(unitTemplate(lang, "minute"), m));
  if (withSeconds && s) out.push(fill(unitTemplate(lang, "second"), s));
  return out.join(" ");
}
