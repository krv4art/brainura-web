// «Статьи» внизу главной (решение владельца 28.12.2026): главную роботы обходят чаще других страниц,
// поэтому ссылки отсюда ускоряют обход новых и ещё не проиндексированных страниц.
//
// Состав: NEWEST самых новых статей языка + страницы из BOOST, пока карточек не станет SIZE.
// BOOST правится руками по отчёту Search Console «Не проиндексировано»: ключ — английский слаг,
// один список на все языки. Страница попала в индекс — убрать из списка.

import Link from "@/components/link";
import { ArrowRight } from "lucide-react";
import { articlesOf } from "@/content/topics";
import { pagesOf, type PageEntry, type SectionKey } from "@/content/registry";
import { sectionPath, type Locale } from "@/lib/i18n";
import { UI } from "@/lib/ui";

const SIZE = 6;
const NEWEST = 4;

const BOOST: { section: SectionKey; key: string }[] = [
  { section: "learn", key: "working-memory" },
  { section: "learn", key: "do-brain-games-improve-memory" },
  { section: "learn", key: "pomodoro-technique" },
  { section: "learn", key: "average-reading-speed" },
  { section: "learn", key: "speed-reading" },
];

export interface HomeCard {
  section: SectionKey;
  page: PageEntry;
}

export function homeCards(lang: Locale): HomeCard[] {
  const published = new Map(articlesOf(lang).map((a) => [a.key ?? a.slug, a.published]));
  const newest = pagesOf("learn", lang)
    .toSorted((a, b) => (published.get(b.key) ?? "").localeCompare(published.get(a.key) ?? ""))
    .slice(0, NEWEST)
    .map((page): HomeCard => ({ section: "learn", page }));
  const out = [...newest];
  for (const b of BOOST) {
    if (out.length >= SIZE) break;
    const page = pagesOf(b.section, lang).find((p) => p.key === b.key);
    if (page && !out.some((c) => c.section === b.section && c.page.key === b.key)) out.push({ section: b.section, page });
  }
  return out;
}

export function HomeBlog({ lang }: { lang: Locale }) {
  const cards = homeCards(lang);
  if (!cards.length) return null;
  const hub = UI[lang].hub;
  return (
    <section className="mx-auto max-w-5xl px-4 pb-16 pt-4 sm:px-6" aria-labelledby="home-blog">
      <h2 id="home-blog" className="text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl">
        <Link href={sectionPath(lang, "learn")} className="hover:text-[var(--color-primary)]">
          {lang === "en" ? "From our blog" : hub.learnTitle}
        </Link>
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)]">{hub.learnLead}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ section, page }) => (
          <Link
            key={`${section}/${page.key}`}
            href={`${sectionPath(lang, section)}/${page.slug}`}
            className="group flex flex-col rounded-2xl border border-[var(--color-border)]/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="text-xl font-bold text-[var(--color-text)]">{page.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">{page.blurb}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)]">
              {hub.read}
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
