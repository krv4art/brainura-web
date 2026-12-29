// Собрано `node scripts/stock.mjs sync` — руками не править.
import type { Locale } from "@/lib/i18n";
import type { StockSpec, StockText } from "./types";
import { SPEC as b3_spec } from "./b3/spec";
import b3_de from "./b3/de";
import b3_en from "./b3/en";
import b3_ru from "./b3/ru";
import b3_uk from "./b3/uk";

export const SPECS: StockSpec[] = [...b3_spec];

export const TEXTS: Partial<Record<Locale, Partial<Record<string, StockText>>>> = {
  en: b3_en,
  ru: b3_ru,
  uk: b3_uk,
  de: b3_de,
};
