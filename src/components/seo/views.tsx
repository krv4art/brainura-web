// Общие представления SEO-страниц: одна вёрстка для английских маршрутов (src/app/(en)/…)
// и языковых (src/app/[lang]/…). Маршрут только находит контент и вызывает view.

import type { Metadata } from "next";
import Link from "@/components/link";
import { ArrowRight } from "lucide-react";
import { ArticlePage, GamePage, ToolPage } from "./templates";
import { BlockSections, Inline } from "./blocks";
import { WidgetFor } from "@/components/tools/widget-for";
import { homeCards } from "./home-blog";
import { PrintLink } from "./print-link";
import { Breadcrumbs, DownloadBlock, JsonLd } from "./parts";
import { breadcrumbLd } from "@/lib/schema";
import { absoluteUrl, alternatesFor, sectionPath, type Locale } from "@/lib/i18n";
import { UI } from "@/lib/ui";
import type { Article } from "@/content/articles";
import type { Game, GamePageContent } from "@/content/games";
import type { TestPageContent } from "@/content/l10n";
import { SECTIONS, hubVersions, pagesOf, versionsOf, type SectionKey } from "@/content/registry";
import { ToolFor } from "@/components/tools/tool-for";
import { GameFor, PLAYABLE_GAMES } from "@/components/tools/game-for";
import { EXTENSION_GAMES, EXTENSION_TESTS } from "@/content/extension";
import { topicArticles, topicOf, topicVersions, topicsOf, type TopicKey, type TopicText } from "@/content/topics";

// ─────────────── разделы статей (хабы /learn/<раздел>, PORTAL_PLAN B2) ───────────────

export function topicMetadata(key: TopicKey, t: TopicText, lang: Locale): Metadata {
  const path = `${sectionPath(lang, "learn")}/${t.slug}`;
  const versions = topicVersions(key).map((v) => ({ lang: v.lang, path: `${sectionPath(v.lang, "learn")}/${v.slug}` }));
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: alternatesFor(lang, path, versions),
    openGraph: { title: t.title, description: t.description, url: absoluteUrl(lang, path), type: "website" },
  };
}

export function TopicHubView({ topic, t, lang }: { topic: TopicKey; t: TopicText; lang: Locale }) {
  const ui = UI[lang];
  const learn = sectionPath(lang, "learn");
  const crumbs = [
    { name: ui.nav.home, path: "/" },
    { name: ui.nav.learn, path: learn },
    { name: t.name, path: `${learn}/${t.slug}` },
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={breadcrumbLd(crumbs, lang)} />
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-5xl">{t.h1}</h1>
      <p className="mt-4 text-lg leading-relaxed text-[var(--color-text-secondary)]">{t.description}</p>
      <div className="mt-10 space-y-4">
        {topicArticles(topic, lang).map((a) => (
          <Link
            key={a.slug}
            href={`${learn}/${a.slug}`}
            className="group block rounded-2xl border border-[var(--color-border)]/70 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <h2 className="text-xl font-bold text-[var(--color-text)]">{a.h1}</h2>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{a.blurb}</p>
            <ArrowRight className="mt-3 h-4 w-4 text-[var(--color-primary)] rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

/** «Читайте также» по умолчанию: до 3 статей того же раздела на этом языке (PORTAL_PLAN B2). */
function sameTopic(a: Article, lang: Locale) {
  const key = topicOf(a);
  return topicArticles(key, lang)
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3)
    .map((x) => ({ href: `${sectionPath(lang, "learn")}/${x.slug}`, title: x.name, body: x.blurb }));
}

/** Крошка раздела статьи — только если у раздела есть хаб на этом языке. */
function topicCrumb(a: Article, lang: Locale) {
  const key = topicOf(a);
  const t = topicsOf(lang).find((x) => x.key === key);
  return t ? [{ name: t.text.name, path: `${sectionPath(lang, "learn")}/${t.text.slug}` }] : [];
}

// ─────────────── статьи ───────────────

export function articleMetadata(a: Article, lang: Locale): Metadata {
  const path = `${sectionPath(lang, "learn")}/${a.slug}`;
  return {
    title: { absolute: a.title },
    description: a.description,
    alternates: alternatesFor(lang, path, versionsOf("learn", a.key ?? a.slug)),
    openGraph: {
      title: a.title,
      description: a.description,
      url: absoluteUrl(lang, path),
      type: "article",
      publishedTime: a.published,
      modifiedTime: a.updated ?? a.published,
    },
  };
}

export function ArticleView({ a, lang }: { a: Article; lang: Locale }) {
  const ui = UI[lang];
  const path = `${sectionPath(lang, "learn")}/${a.slug}`;
  return (
    <ArticlePage
      lang={lang}
      path={path}
      crumbs={[
        { name: ui.nav.home, path: "/" },
        { name: ui.nav.learn, path: sectionPath(lang, "learn") },
        ...topicCrumb(a, lang),
        { name: a.name, path },
      ]}
      h1={a.h1}
      description={a.description}
      lead={<p><Inline text={a.lead} /></p>}
      takeaways={a.takeaways}
      sections={a.sections}
      faq={a.faq}
      sources={a.sources}
      related={a.related.length ? a.related : sameTopic(a, lang)}
      campaign={`learn-${a.key ?? a.slug}`}
      published={a.published}
      modified={a.updated}
      download={ui.download}
      tool={a.tool ? <><WidgetFor id={a.tool} lang={lang} /><PrintLink id={a.key ?? a.slug} lang={lang} /></> : undefined}
    >
      <BlockSections sections={a.sections} pagePath={path} labels={ui.blocks} lang={lang} />
    </ArticlePage>
  );
}

// ─────────────── игры ───────────────

export function gameMetadata(slug: string, key: string, p: GamePageContent, lang: Locale): Metadata {
  const path = `${sectionPath(lang, "games")}/${slug}`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: alternatesFor(lang, path, versionsOf("games", key)),
    openGraph: { title: p.title, description: p.description, url: absoluteUrl(lang, path), type: "website" },
  };
}

export function GameView({
  game,
  slug,
  name,
  page: p,
  lang,
  related,
}: {
  game: Game;
  slug: string;
  name: string;
  page: GamePageContent;
  lang: Locale;
  related: { href: string; title: string; body: string }[];
}) {
  const ui = UI[lang];
  const path = `${sectionPath(lang, "games")}/${slug}`;
  return (
    <GamePage
      lang={lang}
      path={path}
      crumbs={[
        { name: ui.nav.home, path: "/" },
        { name: ui.nav.games, path: sectionPath(lang, "games") },
        { name, path },
      ]}
      h1={p.h1}
      description={p.description}
      lead={<p><Inline text={p.lead} /></p>}
      hero={
        <>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {game.skills.map((s) => (
              <span key={s} className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 font-semibold text-[var(--color-primary)]">
                {ui.skills[s]}
              </span>
            ))}
            <span className="rounded-full border border-[var(--color-border)] px-3 py-1 text-[var(--color-text-secondary)]">
              {game.premium ? ui.game.premium : ui.game.free}
            </span>
          </div>
          {/* game.slug — канонический (en); `slug` у языковых страниц локализован. */}
          {PLAYABLE_GAMES.has(game.slug) && (
            <section className="mt-6" aria-labelledby="play-here">
              <h2 id="play-here" className="mb-3 text-xl font-bold text-[var(--color-text)]">
                {ui.game.playHere(name)}
              </h2>
              <GameFor slug={game.slug} name={name} lang={lang} />
            </section>
          )}
          <PrintLink id={game.slug} lang={lang} />
        </>
      }
      faq={p.faq}
      sources={p.sources}
      related={related}
      campaign={`game-${game.slug}`}
      extension={EXTENSION_GAMES.has(game.slug)}
      download={{ title: ui.game.playIn(name), body: ui.game.playInBody }}
    >
      <BlockSections
        sections={[{ id: "how-to-play", h2: ui.game.howToPlay(name), blocks: [{ t: "steps", items: p.howToPlay }] }, ...p.sections]}
        pagePath={path}
        labels={ui.blocks}
        lang={lang}
      />
    </GamePage>
  );
}

// ─────────────── тесты (языковые версии; английские — свои файлы в (en)/tests) ───────────────

export function testMetadata(t: TestPageContent, lang: Locale): Metadata {
  const path = `${sectionPath(lang, "tests")}/${t.slug}`;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: alternatesFor(lang, path, versionsOf("tests", t.key)),
    openGraph: { title: t.title, description: t.description, url: absoluteUrl(lang, path), type: "website" },
  };
}

export function TestView({ t, lang }: { t: TestPageContent; lang: Locale }) {
  const ui = UI[lang];
  const path = `${sectionPath(lang, "tests")}/${t.slug}`;
  const related = pagesOf("tests", lang)
    .filter((p) => p.key !== t.key)
    .map((p) => ({ href: `${sectionPath(lang, "tests")}/${p.slug}`, title: p.name, body: p.blurb }));
  return (
    <ToolPage
      lang={lang}
      path={path}
      crumbs={[
        { name: ui.nav.home, path: "/" },
        { name: ui.nav.tests, path: sectionPath(lang, "tests") },
        { name: t.name, path },
      ]}
      h1={t.h1}
      toolName={t.name}
      description={t.description}
      lead={<p><Inline text={t.lead} /></p>}
      tool={<><ToolFor tool={t.key} lang={lang} /><PrintLink id={t.key} lang={lang} /></>}
      faq={t.faq}
      sources={t.sources}
      related={related}
      campaign={t.key}
      extension={EXTENSION_TESTS.has(t.key)}
      download={t.download}
    >
      <BlockSections sections={t.sections} pagePath={path} labels={ui.blocks} lang={lang} />
    </ToolPage>
  );
}

// ─────────────── хабы языка ───────────────

const HUB_TEXT = (lang: Locale) => {
  const h = UI[lang].hub;
  return {
    tests: { title: h.testsTitle, lead: h.testsLead, cta: h.takeTest },
    games: { title: h.gamesTitle, lead: h.gamesLead, cta: h.about },
    learn: { title: h.learnTitle, lead: h.learnLead, cta: h.read },
    compare: { title: h.learnTitle, lead: h.learnLead, cta: h.read },
  };
};

export function hubMetadata(section: SectionKey, lang: Locale): Metadata {
  const t = HUB_TEXT(lang)[section];
  return {
    title: { absolute: `${t.title} | Brainura` },
    description: t.lead,
    alternates: alternatesFor(lang, sectionPath(lang, section), hubVersions(section)),
  };
}

function Cards({ section, lang, skip }: { section: SectionKey; lang: Locale; skip?: Set<string> }) {
  const base = sectionPath(lang, section);
  const cta = HUB_TEXT(lang)[section].cta;
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {pagesOf(section, lang).filter((p) => !skip?.has(p.key)).map((p) => (
        <Link
          key={p.key}
          href={`${base}/${p.slug}`}
          className="group flex flex-col rounded-2xl border border-[var(--color-border)]/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <h3 className="text-xl font-bold text-[var(--color-text)]">{p.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">{p.blurb}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)]">
            {cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function HubView({ section, lang }: { section: SectionKey; lang: Locale }) {
  const ui = UI[lang];
  const t = HUB_TEXT(lang)[section];
  const crumbs = [
    { name: ui.nav.home, path: "/" },
    { name: t.title, path: sectionPath(lang, section) },
  ];
  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={breadcrumbLd(crumbs, lang)} />
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-5xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">{t.lead}</p>
      <Cards section={section} lang={lang} />
      <div className="max-w-3xl">
        <DownloadBlock campaign={`hub-${section}`} title={ui.download.title} body={ui.download.body} lang={lang} />
      </div>
    </div>
  );
}

/** Главная языка без лендинга: все разделы, в которых есть страницы. */
export function LangHomeView({ lang }: { lang: Locale }) {
  const ui = UI[lang];
  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6 sm:pt-16">
      <h1 className="text-balance text-4xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-6xl">{ui.hub.homeTitle}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">{ui.hub.homeLead}</p>
      <LangSections lang={lang} />
      <div className="max-w-3xl">
        <DownloadBlock campaign="home" title={ui.download.title} body={ui.download.body} lang={lang} />
      </div>
    </div>
  );
}

/** Каталог разделов языка (под лендингом или на главной без него). */
export function LangCatalog({ lang, title, lead }: { lang: Locale; title: string; lead: string }) {
  // Язык только с лендингом (страниц ещё нет) — каталог не показываем, а не пустой заголовок.
  if (!(["tests", "games", "learn"] as const).some((s) => pagesOf(s, lang).length > 0)) return null;
  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-4 sm:px-6">
      <h2 className="text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)]">{lead}</p>
      <LangSections lang={lang} skipHomeBlog />
    </div>
  );
}

/** `skipHomeBlog` — над каталогом уже стоит блок статей (home-blog.tsx): его карточки не повторяем. */
function LangSections({ lang, skipHomeBlog = false }: { lang: Locale; skipHomeBlog?: boolean }) {
  const shown = new Set(skipHomeBlog ? homeCards(lang).map((c) => `${c.section}/${c.page.key}`) : []);
  const skipOf = (s: SectionKey) => new Set(pagesOf(s, lang).filter((p) => shown.has(`${s}/${p.key}`)).map((p) => p.key));
  const sections = (["tests", "games", "learn"] as const).filter((s) => pagesOf(s, lang).length > skipOf(s).size);
  return (
    <>
      {sections.map((s) => (
        <section key={s} className="mt-14">
          <h2 className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
            <Link href={sectionPath(lang, s)} className="hover:text-[var(--color-primary)]">{HUB_TEXT(lang)[s].title}</Link>
          </h2>
          <Cards section={s} lang={lang} skip={skipOf(s)} />
        </section>
      ))}
    </>
  );
}
