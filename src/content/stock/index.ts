// Собрано `node scripts/stock.mjs sync` — руками не править.
import type { Locale } from "@/lib/i18n";
import type { StockSpec, StockText } from "./types";
import { SPEC as b3_spec } from "./b3/spec";
import b3_en from "./b3/en";

export const SPECS: StockSpec[] = [...b3_spec];

export const TEXTS: Partial<Record<Locale, Partial<Record<string, StockText>>>> = {
  en: b3_en,
};
