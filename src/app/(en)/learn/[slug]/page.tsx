import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, TopicHubView, articleMetadata, topicMetadata } from "@/components/seo/views";
import { ARTICLES_ALL, articleBySlug } from "@/content/articles";
import { topicBySlug, topicsOf } from "@/content/topics";

// Статья под info-кластер (SEO_PLAN §5, тип «Статья»). Контент — src/content/articles.ts,
// вёрстка — ArticleView (общая с языковыми версиями). Тот же маршрут отдаёт хаб раздела
// (`/learn/<слаг раздела>`, src/content/topics.ts) — сначала ищется раздел, потом статья.

export const dynamicParams = false;

export function generateStaticParams() {
  return [...ARTICLES_ALL.map((a) => ({ slug: a.slug })), ...topicsOf("en").map((t) => ({ slug: t.text.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = topicBySlug("en", slug);
  if (t) return topicMetadata(t.key, t.text, "en");
  const a = articleBySlug(slug);
  return a ? articleMetadata(a, "en") : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = topicBySlug("en", slug);
  if (t) return <TopicHubView topic={t.key} t={t.text} lang="en" />;
  const a = articleBySlug(slug);
  if (!a) notFound();
  return <ArticleView a={a} lang="en" />;
}
