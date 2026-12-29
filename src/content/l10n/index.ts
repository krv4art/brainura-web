// Контент страниц на языках поддоменов. Один файл на язык: src/content/l10n/<код>.ts.
//
// Правила (docs/growth/seo/SUBDOMAINS.md в репо приложения):
//   • страница языка пишется по ЯДРУ страницы (docs/growth/seo/pages/<раздел>/<slug>.<код>.md),
//     а не построчным переводом английской: свой главный ключ, свой title/H1/слаг;
//   • `key` = английский слаг — по нему строится hreflang между версиями;
//   • факты и источники — те же, что в английской версии; нормы, зависящие от языка
//     (скорость чтения, слова-цвета Струпа), — из источника по этому языку;
//   • вручную, по одному языку за сессию (CLAUDE.md, правила локализации).

import type { FaqItem, Source } from "@/components/seo/parts";
import type { BlockSection } from "@/components/seo/blocks";
import type { Locale } from "@/lib/i18n";
import type { Article } from "../articles";
import type { GamePageContent } from "../games";
import { BATCH2 } from "../batch2";
import { stockArticles } from "../stock/build";
import { buildBatch2 } from "../batch2/build";
import { QA } from "./qa";
import { RU } from "./ru";
import { UK } from "./uk";
import { DE } from "./de";
import { ES } from "./es";
import { PT } from "./pt";
import { IT } from "./it";
import { FR } from "./fr";
import { PL } from "./pl";
import { NL } from "./nl";
import { JA } from "./ja";
import { TR } from "./tr";
import { CS } from "./cs";
import { SV } from "./sv";
import { RO } from "./ro";
import { HU } from "./hu";
import { EL } from "./el";
import { ID } from "./id";
import { VI } from "./vi";
import { DA } from "./da";
import { NB } from "./nb";
import { FI } from "./fi";
import { SK } from "./sk";
import { HR } from "./hr";
import { BG } from "./bg";
import { SR } from "./sr";
import { SL } from "./sl";
import { LT } from "./lt";
import { LV } from "./lv";
import { ET } from "./et";
import { MS } from "./ms";
import { AR } from "./ar";
import { FIL } from "./fil";
import { CA } from "./ca";
import { HE } from "./he";
import { FA } from "./fa";
import { UR } from "./ur";
import { HI } from "./hi";
import { MR } from "./mr";
import { NE } from "./ne";
import { BN } from "./bn";
import { TA } from "./ta";
import { TE } from "./te";
import { GU } from "./gu";
import { KN } from "./kn";
import { ML } from "./ml";
import { TH } from "./th";
import { KO } from "./ko";
import { PA } from "./pa";
import { KM } from "./km";
import { KY } from "./ky";
import { MY } from "./my";
import { AZ } from "./az";
import { BE } from "./be";
import { UZ } from "./uz";
import { KK } from "./kk";
import { TG } from "./tg";
import { ZH } from "./zh";
import { ZHS } from "./zhs";
import { IS } from "./is";
import { HY } from "./hy";
import { KA } from "./ka";
import { SW } from "./sw";
import { SQ } from "./sq";
import { AF } from "./af";
import { EU } from "./eu";
import { GL } from "./gl";
import { RM } from "./rm";
import { MK } from "./mk";
import { MN } from "./mn";
import { SI } from "./si";
import { AM } from "./am";
import { ZU } from "./zu";
import { LO } from "./lo";

/** Инструменты в браузере — у каждого свой словарь строк по языкам. */
export type ToolKey = "memory-test" | "reading-speed-test" | "reaction-time-test" | "schulte-table" | "stroop-test";

export interface TestPageContent {
  key: ToolKey;
  slug: string;
  name: string;
  blurb: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: BlockSection[];
  faq: FaqItem[];
  sources: Source[];
  download: { title: string; body: string };
  updated: string;
}

export interface LocalizedGame {
  /** = слаг английской страницы игры. */
  key: string;
  slug: string;
  /** Имя игры — как в переводах приложения (exercise_names). */
  name: string;
  blurb: string;
  page: GamePageContent;
}

export interface LocaleContent {
  tests: TestPageContent[];
  games: LocalizedGame[];
  articles: Article[];
}

export const L10N: Partial<Record<Locale, LocaleContent>> = {
  ru: RU,
  uk: UK,
  de: DE,
  es: ES,
  pt: PT,
  it: IT,
  fr: FR,
  pl: PL,
  nl: NL,
  ja: JA,
  tr: TR,
  cs: CS,
  sv: SV,
  ro: RO,
  hu: HU,
  el: EL,
  id: ID,
  vi: VI,
  da: DA,
  nb: NB,
  fi: FI,
  sk: SK,
  hr: HR,
  bg: BG,
  sr: SR,
  sl: SL,
  lt: LT,
  lv: LV,
  et: ET,
  ms: MS,
  ar: AR,
  fil: FIL,
  ca: CA,
  he: HE,
  fa: FA,
  ur: UR,
  hi: HI,
  mr: MR,
  ne: NE,
  bn: BN,
  ta: TA,
  te: TE,
  gu: GU,
  kn: KN,
  ml: ML,
  th: TH,
  ko: KO,
  pa: PA,
  km: KM,
  ky: KY,
  my: MY,
  az: AZ,
  be: BE,
  uz: UZ,
  kk: KK,
  tg: TG,
  zh: ZH,
  zhs: ZHS,
  is: IS,
  hy: HY,
  ka: KA,
  sw: SW,
  sq: SQ,
  af: AF,
  eu: EU,
  gl: GL,
  rm: RM,
  mk: MK,
  mn: MN,
  si: SI,
  am: AM,
  zu: ZU,
  lo: LO,
  qa: QA,
};

// Статьи пачки 2 (src/content/batch2) — у языков, на которых они написаны.
for (const [lang, c] of Object.entries(L10N) as [Locale, LocaleContent][]) {
  const text = BATCH2[lang];
  const batch2 = text ? buildBatch2(text, lang, c.tests) : [];
  // Запас статей: сюда попадают только вышедшие по очереди (src/content/stock/queue.json).
  L10N[lang] = { ...c, articles: [...c.articles, ...batch2, ...stockArticles(lang, c.tests, c.games)] };
}
