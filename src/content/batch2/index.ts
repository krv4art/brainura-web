import type { Locale } from "@/lib/i18n";
import type { Batch2 } from "./types";
import { EN } from "./en";
import { RU } from "./ru";
import { UK } from "./uk";
import { DE } from "./de";
import { ES } from "./es";
import { PT } from "./pt";
import { FR } from "./fr";
import { IT } from "./it";
import { PL } from "./pl";
import { NL } from "./nl";
import { CS } from "./cs";
import { SK } from "./sk";
import { SV } from "./sv";
import { DA } from "./da";
import { NB } from "./nb";
import { TR } from "./tr";
import { RO } from "./ro";
import { HU } from "./hu";
import { FI } from "./fi";
import { EL } from "./el";
import { HR } from "./hr";
import { SL } from "./sl";
import { SR } from "./sr";
import { BG } from "./bg";
import { MK } from "./mk";
import { ET } from "./et";
import { LT } from "./lt";
import { LV } from "./lv";

/** Языки, на которых пачка написана. Нет языка — на нём нет этих четырёх статей. */
export const BATCH2: Partial<Record<Locale, Batch2>> = {
  en: EN,
  ru: RU,
  uk: UK,
  de: DE,
  es: ES,
  pt: PT,
  fr: FR,
  it: IT,
  pl: PL,
  nl: NL,
  cs: CS,
  sk: SK,
  sv: SV,
  da: DA,
  nb: NB,
  tr: TR,
  ro: RO,
  hu: HU,
  fi: FI,
  el: EL,
  hr: HR,
  sl: SL,
  sr: SR,
  bg: BG,
  mk: MK,
  et: ET,
  lt: LT,
  lv: LV,
};
