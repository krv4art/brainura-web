import type { Block, BlockSection } from "@/components/seo/blocks";
import type { Locale } from "@/lib/i18n";
import { LOCALES, sectionPath } from "@/lib/i18n";
import { UI } from "@/lib/ui";
import type { Article } from "../articles";
import { SPECS, TEXTS } from "./index";
import QUEUE from "./queue.json";
import type { BlockText, Pair, SpecBlock, StockSpec, StockText, TableText } from "./types";

/** На превью Vercel и с STOCK_ALL=1 видны и статьи, которые ещё ждут очереди: так проверяется весь запас. */
const SHOW_ALL = process.env.VERCEL_ENV === "preview" || process.env.STOCK_ALL === "1";
const PUBLISHED = new Map(QUEUE.queue.map((q) => [q.key, q.published as string | null]));

type Ref = { key: string; slug: string; name: string; blurb: string };

/** Статьи запаса с датой выхода — вышедшие и назначенные на ближайшие дни (списки отсекает isLive). */
export function stockArticles(lang: Locale, tests: Ref[], games: Ref[]): Article[] {
  return SPECS.flatMap((spec) => {
    const date = PUBLISHED.get(spec.key) ?? (SHOW_ALL ? new Date().toISOString().slice(0, 10) : null);
    const text = TEXTS[lang]?.[spec.key];
    return date && text ? [build(spec, text, date, lang, tests, games)] : [];
  });
}

/** В письме справа налево «47 + 38 = 85» без изоляции показывается задом наперёд. */
const FORMULA = /[(\d][\d.,()]*(?:\s?[+×−=/→·–:]\s?[\d.,()]*\d[\d()]*)+/g;
const ltr = (s: string) => s.replace(FORMULA, (m) => `\u2066${m}\u2069`);
function isolate<T>(v: T): T {
  if (typeof v === "string") return ltr(v) as T;
  if (Array.isArray(v)) return v.map(isolate) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, w]) => [k, k === "slug" ? w : isolate(w)])) as T;
  return v;
}

function build(spec: StockSpec, source: StockText, published: string, lang: Locale, tests: Ref[], games: Ref[]): Article {
  const rtl = LOCALES[lang].dir === "rtl";
  const x = rtl ? isolate(source) : source;
  const block = (b: SpecBlock, next: () => BlockText): Block[] => {
    if (b === "p") return [{ t: "p", text: next() as string }];
    if (b === "tip" || b === "note") return [{ t: "callout", kind: b, text: next() as string }];
    if ("ul" in b) return [{ t: "ul", items: next() as string[] }];
    if ("steps" in b) return [{ t: "steps", items: (next() as Pair[]).map(([title, text]) => ({ title, text })) }];
    if ("myth" in b) return [{ t: "mythFact", items: (next() as Pair[]).map(([myth, fact]) => ({ myth, fact })) }];
    if ("widget" in b) return [{ t: "widget", id: b.widget }];
    if ("table" in b) {
      const t = next() as TableText;
      const rows = b.table.map((r, i) => [...r.map((c) => (rtl ? `\u2066${c}\u2069` : String(c))), ...(t.rows?.[i] ?? [])].map((c, j) => (j ? c : `**${c}**`)));
      return [{ t: "table", head: t.head, rows, note: t.note }];
    }
    const [section, key] = b.cta.split("/") as ["tests" | "games", string];
    const ref = (section === "tests" ? tests : games).find((p) => p.key === key);
    if (!ref) return [];
    const button = section === "tests" ? UI[lang].hub.takeTest : ref.name;
    return [{ t: "cta", href: `${sectionPath(lang, section)}/${ref.slug}`, title: ref.name, text: ref.blurb, button }];
  };

  const sections: BlockSection[] = spec.sections.map((sec, i) => {
    const [h2, ...texts] = x.s[i];
    let k = 0;
    return { id: sec.id, h2, blocks: sec.blocks.flatMap((b) => block(b, () => texts[k++])) };
  });
  return {
    key: spec.key,
    slug: x.slug,
    name: x.name,
    blurb: x.blurb,
    title: x.title,
    description: x.description,
    h1: x.h1,
    cluster: x.name,
    lead: x.lead,
    takeaways: x.take,
    sections,
    faq: x.faq.map(([q, a]) => ({ q, a })),
    sources: spec.sources,
    related: [],
    tool: spec.tool,
    published,
  };
}
