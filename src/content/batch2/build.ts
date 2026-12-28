import type { Block, BlockSection } from "@/components/seo/blocks";
import type { Source } from "@/components/seo/parts";
import type { Locale } from "@/lib/i18n";
import { LOCALES, sectionPath } from "@/lib/i18n";
import { UI } from "@/lib/ui";
import { fill, formatHm, numberLocale, unitTemplate } from "@/lib/units";
import type { Article } from "../articles";
import type { Batch2, Head } from "./types";

const PUBLISHED = "2026-12-28";

// ─────────── источники (сверены 28.12.2026: Europe PMC, Crossref) ───────────

const BRYSBAERT: Source = {
  text: "Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.",
  url: "https://doi.org/10.1016/j.jml.2019.104047",
};
const RAYNER: Source = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const WOODS: Source = {
  text: "Woods, D. L., Wyma, J. M., Yund, E. W., Herron, T. J., & Reed, B. (2015). Factors influencing the latency of simple reaction time. Frontiers in Human Neuroscience, 9, 131.",
  url: "https://doi.org/10.3389/fnhum.2015.00131",
};
const DER_DEARY: Source = {
  text: "Der, G., & Deary, I. J. (2006). Age and sex differences in reaction time in adulthood: Results from the United Kingdom Health and Lifestyle Survey. Psychology and Aging, 21(1), 62–73.",
  url: "https://doi.org/10.1037/0882-7974.21.1.62",
};
const ZIMMERMANN: Source = {
  text: "Zimmermann, N., Cardoso, C. de O., Trentini, C. M., Grassi-Oliveira, R., & Fonseca, R. P. (2015). Brazilian preliminary norms and investigation of age and education effects on the Modified Wisconsin Card Sorting Test, Stroop Color and Word test and Digit Span test in adults. Dementia & Neuropsychologia, 9(2), 120–127.",
  url: "https://doi.org/10.1590/1980-57642015DN92000006",
};
const MONACO: Source = {
  text: "Monaco, M., Costa, A., Caltagirone, C., & Carlesimo, G. A. (2013). Forward and backward span for verbal and visuo-spatial data: standardization and normative data from an Italian adult population. Neurological Sciences.",
  url: "https://doi.org/10.1007/s10072-012-1130-x",
};
const ERICSSON: Source = {
  text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science.",
  url: "https://doi.org/10.1126/science.7375930",
};
const ROGERS: Source = {
  text: "Rogers, R. D., & Monsell, S. (1995). Costs of a predictible switch between simple cognitive tasks. Journal of Experimental Psychology: General, 124(2), 207–231.",
  url: "https://doi.org/10.1037/0096-3445.124.2.207",
};
const MONSELL: Source = {
  text: "Monsell, S. (2003). Task switching. Trends in Cognitive Sciences.",
  url: "https://doi.org/10.1016/s1364-6613(03)00028-7",
};
const OPHIR: Source = {
  text: "Ophir, E., Nass, C., & Wagner, A. D. (2009). Cognitive control in media multitaskers. PNAS, 106(37), 15583–15587.",
  url: "https://doi.org/10.1073/pnas.0903620106",
};
const WIRADHANY: Source = {
  text: "Wiradhany, W., & Nieuwenstein, M. R. (2017). Cognitive control in media multitaskers: Two replication studies and a meta-analysis. Attention, Perception, & Psychophysics.",
  url: "https://doi.org/10.3758/s13414-017-1408-4",
};

// ─────────── числа ───────────

const PAGES = [10, 30, 50, 100, 200, 300, 500];
/** Секунд на страницу: быстро — спокойно — учёба. Три столбца: четвёртый не влезает в телефон. */
const PACE = [60, 120, 180];

/** Woods et al. 2015, табл. 2, эксперимент 1 (N = 1469): возраст → простая реакция, мс. */
const REACTION: [string, number][] = [
  ["18–24", 218], ["25–31", 221], ["32–38", 225], ["39–45", 228], ["46–51", 234], ["51–58", 236], ["59–65", 239],
];
/** Zimmermann et al. 2015, табл. 4, ≥ 9 лет образования (n = 84): самый длинный ряд вперёд / назад. */
const SPAN: [string, number, number][] = [["19–39", 5.7, 3.9], ["40–59", 5.4, 3.9], ["60–75", 5.3, 4.1]];

type TestRef = { key: string; slug: string; name: string; blurb: string };

const steps = (xs: [string, string][]): Block => ({ t: "steps", items: xs.map(([title, text]) => ({ title, text })) });

export function buildBatch2(x: Batch2, lang: Locale, tests: TestRef[]): Article[] {
  const num = new Intl.NumberFormat(numberLocale(LOCALES[lang].dateLocale), { minimumFractionDigits: 1 });
  const ms = unitTemplate(lang, "millisecond");

  /** Карточка-переход на тест сайта: имя и описание берутся со страницы теста этого языка. */
  const cta = (key: string): Block[] => {
    const t = tests.find((p) => p.key === key);
    return t
      ? [{ t: "cta", href: `${sectionPath(lang, "tests")}/${t.slug}`, title: t.name, text: t.blurb, button: UI[lang].hub.takeTest }]
      : [];
  };
  const make = (key: string, h: Head, tool: Article["tool"], sections: BlockSection[], sources: Source[]): Article => ({
    key,
    slug: h.slug,
    name: h.name,
    blurb: h.blurb,
    title: h.title,
    description: h.description,
    h1: h.h1,
    cluster: h.name,
    lead: h.lead,
    takeaways: h.takeaways,
    sections,
    faq: h.faq.map(([q, a]) => ({ q, a })),
    sources,
    related: [],
    tool,
    published: PUBLISHED,
  });

  const { read: r, react: c, digit: d, swap: s } = x;
  return [
    make("how-long-to-read-100-pages", r, "page-calculator", [
      { id: "table", h2: r.table.h2, blocks: [
        { t: "p", text: r.table.p },
        {
          t: "table",
          head: [r.table.pages, ...PACE.map((p) => formatHm(lang, p, true))],
          rows: PAGES.map((n) => [`**${n}**`, ...PACE.map((p) => formatHm(lang, n * p))]),
          caption: r.table.perPage,
          note: r.table.note,
        },
      ] },
      { id: "own-pace", h2: r.own.h2, blocks: [steps(r.own.steps), { t: "callout", kind: "tip", text: r.own.tip }, ...cta("reading-speed-test")] },
      { id: "slower", h2: r.slow.h2, blocks: [{ t: "ul", items: r.slow.items }] },
      { id: "in-a-day", h2: r.day.h2, blocks: [{ t: "p", text: r.day.p }, { t: "ul", items: r.day.items }] },
    ], [BRYSBAERT, RAYNER]),

    make("average-reaction-time-by-age", c, "reaction-time", [
      { id: "by-age", h2: c.table.h2, blocks: [
        { t: "p", text: c.table.p },
        { t: "table", head: [c.table.age, c.table.time], rows: REACTION.map(([a, v]) => [`**${a}**`, fill(ms, v)]), note: c.table.note },
      ] },
      { id: "online", h2: c.why.h2, blocks: [{ t: "p", text: c.why.p }, { t: "callout", kind: "note", text: c.why.tip }] },
      { id: "what-slows", h2: c.slows.h2, blocks: [{ t: "p", text: c.slows.p }, { t: "ul", items: c.slows.items }] },
      { id: "fair", h2: c.fair.h2, blocks: [steps(c.fair.steps), ...cta("reaction-time-test")] },
    ], [WOODS, DER_DEARY]),

    make("digit-span-test", d, "digit-span", [
      { id: "how", h2: d.how.h2, blocks: [steps(d.how.steps)] },
      { id: "norms", h2: d.norm.h2, blocks: [
        { t: "p", text: d.norm.p },
        {
          t: "table",
          head: [d.norm.age, d.norm.forward, d.norm.backward],
          rows: SPAN.map(([a, f, b]) => [`**${a}**`, num.format(f), num.format(b)]),
          note: d.norm.note,
        },
      ] },
      { id: "forward-backward", h2: d.diff.h2, blocks: [steps([d.diff.forward, d.diff.backward])] },
      { id: "longer", h2: d.longer.h2, blocks: [{ t: "ul", items: d.longer.items }, { t: "p", text: d.longer.p }, ...cta("memory-test")] },
    ], [ZIMMERMANN, MONACO, ERICSSON]),

    make("task-switching-test", s, "task-switching", [
      { id: "measures", h2: s.measures.h2, blocks: [{ t: "p", text: s.measures.p }, { t: "ul", items: s.measures.items }] },
      { id: "multitasking", h2: s.multi.h2, blocks: [{ t: "p", text: s.multi.p }, { t: "mythFact", items: [{ myth: s.multi.myth, fact: s.multi.fact }] }] },
      { id: "media", h2: s.media.h2, blocks: [{ t: "p", text: s.media.p }] },
      { id: "less", h2: s.less.h2, blocks: [steps(s.less.steps), ...cta("stroop-test")] },
    ], [ROGERS, MONSELL, OPHIR, WIRADHANY]),
  ];
}
