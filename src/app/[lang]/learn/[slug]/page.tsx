import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, TopicHubView, articleMetadata, topicMetadata } from "@/components/seo/views";
import { isLocale, subdomainLocales } from "@/lib/i18n";
import { L10N } from "@/content/l10n";
import { topicBySlug, topicsOf } from "@/content/topics";

// Статья на языке поддомена. Контент — src/content/l10n/<код>.ts (articles).

export const dynamicParams = false;

// 🔒 Параметры собираются по ВСЕМ языкам сразу, без params родителя: язык без страниц раздела
// (uk на 13.11.2026 — только лендинг) давал пустой список, и Next 16 при dynamicParams = false
// не генерировал страницы и у остальных языков — все ru-страницы ушли в 404 (13.11.2026).
export function generateStaticParams() {
  return subdomainLocales().flatMap((lang) =>
    isLocale(lang)
      ? [
          ...(L10N[lang]?.articles ?? []).map((a) => ({ lang, slug: a.slug })),
          ...topicsOf(lang).map((t) => ({ lang, slug: t.text.slug })),
        ]
      : [],
  );
}

function find(lang: string, slug: string) {
  return isLocale(lang) ? L10N[lang]?.articles.find((a) => a.slug === slug) : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const t = topicBySlug(lang, slug);
  if (t) return topicMetadata(t.key, t.text, lang);
  const a = find(lang, slug);
  return a ? articleMetadata(a, lang) : {};
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const t = topicBySlug(lang, slug);
  if (t) return <TopicHubView topic={t.key} t={t.text} lang={lang} />;
  const a = find(lang, slug);
  if (!a) notFound();
  return <ArticleView a={a} lang={lang} />;
}
