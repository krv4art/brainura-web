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
import { AF } from "./af";
import { AM } from "./am";
import { AR } from "./ar";
import { AZ } from "./az";
import { BE } from "./be";
import { BN } from "./bn";
import { CA } from "./ca";
import { EU } from "./eu";
import { FA } from "./fa";
import { FIL } from "./fil";
import { GL } from "./gl";
import { GU } from "./gu";
import { HE } from "./he";
import { HI } from "./hi";
import { HY } from "./hy";
import { ID } from "./id";
import { IS } from "./is";
import { JA } from "./ja";
import { KA } from "./ka";
import { KK } from "./kk";
import { KM } from "./km";
import { KN } from "./kn";
import { KO } from "./ko";
import { KY } from "./ky";
import { LO } from "./lo";
import { ML } from "./ml";
import { MN } from "./mn";
import { MR } from "./mr";
import { MS } from "./ms";
import { MY } from "./my";
import { NE } from "./ne";
import { PA } from "./pa";
import { RM } from "./rm";
import { SI } from "./si";
import { SQ } from "./sq";
import { SW } from "./sw";
import { TA } from "./ta";
import { TE } from "./te";
import { TG } from "./tg";
import { TH } from "./th";
import { UR } from "./ur";
import { UZ } from "./uz";
import { VI } from "./vi";
import { ZH } from "./zh";
import { ZHS } from "./zhs";
import { ZU } from "./zu";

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
  af: AF,
  am: AM,
  ar: AR,
  az: AZ,
  be: BE,
  bn: BN,
  ca: CA,
  eu: EU,
  fa: FA,
  fil: FIL,
  gl: GL,
  gu: GU,
  he: HE,
  hi: HI,
  hy: HY,
  id: ID,
  is: IS,
  ja: JA,
  ka: KA,
  kk: KK,
  km: KM,
  kn: KN,
  ko: KO,
  ky: KY,
  lo: LO,
  ml: ML,
  mn: MN,
  mr: MR,
  ms: MS,
  my: MY,
  ne: NE,
  pa: PA,
  rm: RM,
  si: SI,
  sq: SQ,
  sw: SW,
  ta: TA,
  te: TE,
  tg: TG,
  th: TH,
  ur: UR,
  uz: UZ,
  vi: VI,
  zh: ZH,
  zhs: ZHS,
  zu: ZU,
};
