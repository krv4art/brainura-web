// Запас статей: очередь, проверка, выкладка. Устройство — docs/growth/ARTICLE_STOCK.md (репо приложения).
//
//   node scripts/stock.mjs sync             — пересобрать src/content/stock/index.ts (после нового файла языка)
//   node scripts/stock.mjs check [код …]    — проверить тексты; код выхода 1, если есть ошибки
//   node scripts/stock.mjs status           — что вышло, что ждёт, на сколько недель хватит
//   node scripts/stock.mjs release          — назначить следующие статьи на будни (делает GitHub Actions по понедельникам)
//   node scripts/stock.mjs should-build     — для Vercel: 0 = сборка не нужна, 1 = нужна
//
// Статья выходит, только если написана на ВСЕХ языках и прошла проверку. Нужен Node 24 (читает .ts).

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIR = path.join(ROOT, "src/content/stock");
const QUEUE = path.join(DIR, "queue.json");
const read = (f) => fs.readFileSync(f, "utf8");
const load = (f) => import(pathToFileURL(f).href);
const batches = () => fs.readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const langsOf = (b) => fs.readdirSync(path.join(DIR, b)).filter((f) => f.endsWith(".ts") && f !== "spec.ts").map((f) => f.slice(0, -3)).sort();
/** Все языки сайта — из i18n.ts; `qa` — служебный. */
const LOCALES = [...read(path.join(ROOT, "src/lib/i18n.ts")).matchAll(/^  ([a-z]+): \{ hreflang:/gm)].map((m) => m[1]).filter((l) => l !== "qa");

function sync() {
  const bs = batches();
  const out = ["// Собрано `node scripts/stock.mjs sync` — руками не править.", 'import type { Locale } from "@/lib/i18n";', 'import type { StockSpec, StockText } from "./types";'];
  for (const b of bs) out.push(`import { SPEC as ${b}_spec } from "./${b}/spec";`, ...langsOf(b).map((l) => `import ${b}_${l} from "./${b}/${l}";`));
  out.push("", `export const SPECS: StockSpec[] = [${bs.map((b) => `...${b}_spec`).join(", ")}];`, "", "export const TEXTS: Partial<Record<Locale, Partial<Record<string, StockText>>>> = {");
  for (const l of LOCALES) {
    const has = bs.filter((b) => langsOf(b).includes(l));
    if (has.length) out.push(`  ${l}: ${has.length === 1 ? `${has[0]}_${l}` : `{ ${has.map((b) => `...${b}_${l}`).join(", ")} }`},`);
  }
  out.push("};", "");
  fs.writeFileSync(path.join(DIR, "index.ts"), out.join("\n"));
  console.log(`index.ts: пачек ${bs.length}, файлов языков ${bs.reduce((s, b) => s + langsOf(b).length, 0)}`);
}

// ─────────── проверка ───────────

const SCRIPT = {
  ru: "Cyrillic", uk: "Cyrillic", be: "Cyrillic", bg: "Cyrillic", sr: "Cyrillic", mk: "Cyrillic", kk: "Cyrillic", ky: "Cyrillic", tg: "Cyrillic", mn: "Cyrillic",
  el: "Greek", he: "Hebrew", ar: "Arabic", fa: "Arabic", ur: "Arabic", hy: "Armenian", ka: "Georgian", am: "Ethiopic", hi: "Devanagari", mr: "Devanagari", ne: "Devanagari",
  bn: "Bengali", pa: "Gurmukhi", gu: "Gujarati", ta: "Tamil", te: "Telugu", kn: "Kannada", ml: "Malayalam", si: "Sinhala", th: "Thai", lo: "Lao", km: "Khmer", my: "Myanmar",
};
/** Буквы, которых в языке нет: чаще всего — утечка соседнего языка. */
const FOREIGN = {
  ru: /[іїєґў]/i, uk: /[ыэёъ]/i, be: /[иъщ]/i, bg: /[ыэё]/i, sr: /[йщъыьэюяё]/i, mk: /[йщъыьэюяёђћ]/i, tg: /[цщыь]/i, kk: /[ѓќў]/i, ky: /[іқғәұ]/i,
  fa: /[يك]/, ur: /[يك]/, de: /[ãõñ]/i, es: /[ãõçäöüß]/i, pt: /[ñäöß]/i, it: /[ñãõäöüß]/i, pl: /[äöüßčšž]/i, cs: /[äöüßłąę]/i, sk: /[öüßłąęřě]/i, da: /[äößç]/i, nb: /[äößç]/i, sv: /[æøß]/i,
  fi: /[æøåüß]/i, et: /[æøåß]/i, tr: /[äßñəx]/i, az: /[äßñ]/i, ro: /[şţäöüß]/, hr: /[äöüßłěř]/i, sl: /[äöüßłđć]/i, af: /ij(?=[a-z])|sch/i, zu: /[äöüß]/i, eu: /[çãõáéíóú]/i, rm: /[ßñ]/i,
};
const strings = (x) => (typeof x === "string" ? [x] : Array.isArray(x) ? x.flatMap(strings) : x && typeof x === "object" ? Object.values(x).flatMap(strings) : []);
/** Разряды убираем («70,000», «70 000», «70.000» → 70000), чтобы сверять числа на любом языке. */
const digits = (s) => s.replace(/(\d)[\s.,’'\u00a0\u202f](?=\d{3}(?!\d))/g, "$1");
/** Иероглифам и вязи хватает меньшего числа знаков. */
const SHORT = new Set(["zh", "zhs", "ja", "ko"]);

function checkText(spec, x, lang, en) {
  const bad = [];
  const say = (m) => bad.push(m);
  const pairs = (v, n, where) => { if (!Array.isArray(v) || v.length !== n || v.some((p) => !Array.isArray(p) || p.length !== 2 || p.some((s) => typeof s !== "string" || !s))) say(`${where}: нужно ${n} пар`); };
  const list = (v, n, where) => { if (!Array.isArray(v) || v.length !== n || v.some((s) => typeof s !== "string" || !s)) say(`${where}: нужно строк: ${n}`); };
  for (const k of ["slug", "name", "blurb", "title", "description", "h1", "lead"]) if (typeof x[k] !== "string" || !x[k].trim()) say(`пусто: ${k}`);
  if (bad.length) return bad;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.slug) || x.slug.length > 64) say(`слаг: ${x.slug}`);
  const len = (s) => [...s].filter((c) => !/\p{M}/u.test(c)).length;
  if (len(x.title) > 62) say(`title ${len(x.title)} > 62`);
  const [lo, hi] = SHORT.has(lang) ? [35, 120] : [70, 172];
  if (len(x.description) < lo || len(x.description) > hi) say(`description ${len(x.description)}, нужно ${lo}–${hi}`);
  list(x.take, spec.take, "take");
  pairs(x.faq, spec.faq, "faq");
  if (x.s?.length !== spec.sections.length) return [...bad, `разделов ${x.s?.length}, нужно ${spec.sections.length}`];
  spec.sections.forEach((sec, i) => {
    const [h2, ...texts] = x.s[i];
    const need = sec.blocks.filter((b) => typeof b === "string" || !("cta" in b || "widget" in b));
    if (typeof h2 !== "string" || !h2) say(`${sec.id}: нет заголовка`);
    if (texts.length !== need.length) return say(`${sec.id}: блоков ${texts.length}, нужно ${need.length}`);
    need.forEach((b, j) => {
      const v = texts[j], at = `${sec.id}[${j}]`;
      if (typeof b === "string") { if (typeof v !== "string" || !v) say(`${at}: нужна строка`); }
      else if ("ul" in b) list(v, b.ul, at);
      else if ("steps" in b) pairs(v, b.steps, at);
      else if ("myth" in b) pairs(v, b.myth, at);
      else {
        list(v?.head, b.table[0].length + (b.text ?? 0), `${at}.head`);
        if (b.text && (v.rows?.length !== b.table.length || v.rows.some((r) => r.length !== b.text || r.some((c) => !c)))) say(`${at}.rows: нужно ${b.table.length} × ${b.text}`);
      }
    });
  });
  const all = strings(x), body = all.join("\n"), flat = digits(body);
  for (const s of all) {
    const p = s.split("**");
    if (p.length % 2 === 0 || p.slice(1).some((t, i) => i % 2 === 0 && (!t || t !== t.trim()))) say(`разметка **: ${s.slice(0, 50)}`);
    if (/\s{2,}|\s$|^\s|TODO|\{n\}/.test(s)) say(`пробелы или заглушка: ${s.slice(0, 50)}`);
  }
  for (const n of spec.must) if (!new RegExp(`(?<!\\d)${n}(?!\\d)`).test(flat)) say(`нет числа ${n}`);
  if (/[٠-٩۰-۹०-९০-৯੦-੯૦-૯௦-௯౦-౯೦-೯൦-൯๐-๙໐-໙០-៩၀-၉]/.test(body)) say("незападные цифры");
  const letters = body.replace(/\*\*/g, "").match(/\p{L}/gu) ?? [];
  if (SCRIPT[lang]) {
    const own = letters.filter((c) => new RegExp(`\\p{Script=${SCRIPT[lang]}}`, "u").test(c)).length;
    if (own / letters.length < 0.85) say(`своего письма ${Math.round((own / letters.length) * 100)} %`);
  } else if (!SHORT.has(lang) && letters.some((c) => !/\p{Script=Latin}|[ʻʼµπ]/u.test(c))) say(`чужое письмо: ${letters.filter((c) => !/\p{Script=Latin}|[ʻʼµπ]/u.test(c)).slice(0, 5).join("")}`);
  const leak = FOREIGN[lang] && body.replace(/(?:Dürer|Édouard|Melencolia)\p{L}*|\d+x\d+/gu, "").replace(/\b(?:[A-Z][\w-]+|[XYZ]|xy?-wing)\b/g, "").match(FOREIGN[lang]);
  if (leak) say(`чужая буква «${leak[0]}»: …${body.slice(Math.max(0, body.indexOf(leak[0]) - 15), body.indexOf(leak[0]) + 15).replace(/\n/g, " ")}…`);
  if (en && lang !== "en") {
    const same = all.filter((s) => s.length > 25 && strings(en).includes(s));
    if (same.length) say(`осталось по-английски: ${same[0].slice(0, 40)}`);
  }
  return bad;
}

/** Слаги, уже занятые статьями и разделами языка, — ищем по файлам сайта. */
function takenSlugs(lang) {
  const files = [`src/content/l10n/${lang}.ts`, ...fs.readdirSync(path.join(ROOT, "src/content/l10n")).filter((f) => f.startsWith(`${lang}-articles`)).map((f) => `src/content/l10n/${f}`), `src/content/batch2/${lang}.ts`];
  if (lang === "en") files.push("src/content/articles.ts", "src/content/articles-portal-1.ts");
  return new Set(files.filter((f) => fs.existsSync(path.join(ROOT, f))).flatMap((f) => [...read(path.join(ROOT, f)).matchAll(/\bslug: "([^"]+)"/g)].map((m) => m[1])));
}

async function state(only) {
  const queue = JSON.parse(read(QUEUE));
  const arts = new Map();
  const problems = [];
  const slugs = {};
  for (const b of batches()) {
    const { SPEC } = await load(path.join(DIR, b, "spec.ts"));
    const have = langsOf(b);
    const texts = Object.fromEntries(await Promise.all(have.map(async (l) => [l, (await load(path.join(DIR, b, `${l}.ts`))).default])));
    for (const spec of SPEC) {
      const a = { key: spec.key, batch: b, ok: [], missing: [] };
      for (const l of LOCALES) {
        const x = texts[l]?.[spec.key];
        if (!x) { a.missing.push(l); continue; }
        const bad = checkText(spec, x, l, texts.en?.[spec.key]);
        slugs[l] ??= takenSlugs(l);
        if (slugs[l].has(x.slug)) bad.push(`слаг занят: ${x.slug}`);
        slugs[l].add(x.slug);
        if (bad.length) { if (!only || only.includes(l)) problems.push(...bad.map((m) => `${l} ${spec.key}: ${m}`)); } else a.ok.push(l);
      }
      a.ready = a.ok.length === LOCALES.length;
      arts.set(spec.key, a);
    }
  }
  for (const k of arts.keys()) if (!queue.queue.some((q) => q.key === k)) problems.push(`${k}: нет в queue.json`);
  for (const q of queue.queue) if (!arts.has(q.key)) problems.push(`${q.key}: в очереди есть, а каркаса нет`);
  return { queue, arts, problems };
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === "sync") return sync();
  if (cmd === "check") {
    const { arts, problems } = await state(args.length ? args : null);
    if (problems.length) console.log(problems.join("\n"));
    const done = LOCALES.filter((l) => [...arts.values()].every((a) => a.ok.includes(l)));
    console.log(`${problems.length ? "❌" : "✅"} ошибок ${problems.length}; языков готово ${done.length} из ${LOCALES.length}${done.length < LOCALES.length ? `; осталось: ${LOCALES.filter((l) => !done.includes(l)).join(" ")}` : ""}`);
    process.exit(problems.length ? 1 : 0);
  }
  if (cmd === "status") {
    const { queue, arts } = await state();
    const wait = queue.queue.filter((q) => !q.published);
    const ready = wait.filter((q) => arts.get(q.key)?.ready);
    const day = (shift = 0) => new Date(Date.now() + shift * 864e5).toISOString().slice(0, 10);
    const live = queue.queue.filter((q) => q.published && q.published <= day());
    // lastKeys — вышли за последние 7 дней, scheduled — собраны и ждут своего дня.
    const out = { published: live.length, last: live.map((q) => q.published).sort().at(-1) ?? null, lastKeys: live.filter((q) => q.published > day(-7)).map((q) => q.key), scheduled: queue.queue.filter((q) => q.published > day()).length, waiting: wait.length, ready: ready.length, next: ready.slice(0, queue.perRelease).map((q) => q.key), weeks: Math.ceil(ready.length / queue.perRelease) };
    return console.log(JSON.stringify(out, null, args.includes("--json") ? 0 : 2));
  }
  if (cmd === "release") {
    const { queue, arts } = await state();
    // По одной статье на будний день, начиная с сегодня или со дня после последней назначенной.
    const last = queue.queue.map((q) => q.published).filter(Boolean).sort().at(-1) ?? "";
    const d = new Date(new Date().toISOString().slice(0, 10));
    const iso = () => d.toISOString().slice(0, 10);
    const next = () => { d.setUTCDate(d.getUTCDate() + 1); };
    while (iso() <= last || [0, 6].includes(d.getUTCDay())) next();
    const pick = queue.queue.filter((q) => !q.published && arts.get(q.key)?.ready).slice(0, queue.perRelease);
    if (!pick.length) return console.log("released=");
    for (const q of pick) {
      while ([0, 6].includes(d.getUTCDay())) next();
      q.published = iso();
      next();
    }
    fs.writeFileSync(QUEUE, `{\n  "perRelease": ${queue.perRelease},\n  "queue": [\n${queue.queue.map((q) => `    { "key": "${q.key}", "published": ${JSON.stringify(q.published)} }`).join(",\n")}\n  ]\n}\n`);
    return console.log(`released=${pick.map((q) => q.key).join(",")}`);
  }
  if (cmd === "should-build") return shouldBuild();
  console.log("sync | check [код …] | status [--json] | release | should-build");
  process.exit(2);
}

/** Каждая выкладка сбрасывает кэш Vercel (лимит ISR Reads), поэтому правки, которых на сайте не видно, не собираем. */
function shouldBuild() {
  const build = (why) => { console.log(`сборка нужна: ${why}`); process.exit(1); };
  if (process.env.VERCEL_ENV !== "production") build("не прод");
  const prev = process.env.VERCEL_GIT_PREVIOUS_SHA;
  if (!prev) build("нет прошлой выкладки");
  const git = (c) => execSync(`git ${c}`, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  // Метка в сообщении коммита: код вливаем сейчас, а на сайт он попадёт с ближайшей выкладкой.
  try { if (git("log -1 --format=%B").includes("[skip deploy]")) { console.log("[skip deploy] — ждём ближайшей выкладки"); process.exit(0); } } catch {}
  let files;
  try {
    try { git(`cat-file -e ${prev}`); } catch { git("fetch --quiet --depth=300 https://github.com/krv4art/brainura-web.git main"); }
    files = git(`diff --name-only ${prev} HEAD`).split("\n").filter(Boolean);
  } catch { build("не удалось сравнить с прошлой выкладкой"); }
  const live = new Set(JSON.parse(read(QUEUE)).queue.filter((q) => q.published).map((q) => q.key));
  const hidden = (b) => { const spec = path.join(DIR, b, "spec.ts"); return fs.existsSync(spec) && ![...read(spec).matchAll(/^    key: "([^"]+)"/gm)].some((m) => live.has(m[1])); };
  const published = (sha) => { try { return git(`show ${sha}:src/content/stock/queue.json`).match(/"published": "[^"]+"/g)?.join() ?? ""; } catch { return ""; } };
  for (const f of files) {
    if (/^(\.github|scripts)\/|\.md$|^\.gitignore$|^src\/content\/stock\/index\.ts$/.test(f)) continue;
    const m = f.match(/^src\/content\/stock\/([a-z0-9]+)\//);
    if (m && hidden(m[1])) continue;
    if (f === "src/content/stock/queue.json" && published(prev) === published("HEAD")) continue;
    build(f);
  }
  console.log("на сайте ничего не меняется — сборку пропускаем");
  process.exit(0);
}

await main();
