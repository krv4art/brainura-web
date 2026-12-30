import type { MetadataRoute } from "next";
import { SECTIONS, homeVersions, hubVersions, supportVersions, pagesOf, versionsOf, type SectionKey } from "@/content/registry";
import { absoluteUrl, LOCALES, sectionPath, type LangVersion } from "@/lib/i18n";
import { topicSitemap } from "@/content/topics";

// sitemap.xml основного домена (SEO_PLAN §2, шаг 0.2): только английские страницы.
// У поддоменов языков — свой /sitemap.xml (src/app/[lang]/sitemap.xml). Без /extension/*
// (noindex), без ссылок Арены и API. hreflang — через `alternates` по ключу страницы.

// Статьи появляются по дням без пересборки, поэтому карта считается при запросе.
export const dynamic = "force-dynamic";

function alternates(versions: LangVersion[]) {
  const languages: Record<string, string> = {};
  for (const v of versions) languages[LOCALES[v.lang].hreflang] = absoluteUrl(v.lang, v.path);
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [
    { url: absoluteUrl("en", "/"), changeFrequency: "weekly", priority: 1, alternates: alternates(homeVersions()) },
    { url: absoluteUrl("en", "/support"), changeFrequency: "monthly", priority: 0.4, alternates: alternates(supportVersions()) },
    { url: absoluteUrl("en", "/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("en", "/terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("en", "/delete-account"), changeFrequency: "yearly", priority: 0.2 },
  ];

  for (const section of Object.keys(SECTIONS) as SectionKey[]) {
    const pages = pagesOf(section, "en");
    if (!pages.length) continue;
    const path = SECTIONS[section].path;
    out.push({
      url: absoluteUrl("en", path),
      lastModified: pages.map((p) => p.updated).sort().at(-1),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: alternates(hubVersions(section)),
    });
    for (const p of pages) {
      out.push({
        url: absoluteUrl("en", `${path}/${p.slug}`),
        lastModified: p.updated,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: alternates(versionsOf(section, p.key)),
      });
    }
  }
  // Хабы разделов статей (/learn/<раздел>, src/content/topics.ts)
  for (const t of topicSitemap("en", (l) => sectionPath(l, "learn"))) {
    out.push({ url: absoluteUrl("en", t.path), lastModified: t.lastmod, changeFrequency: "weekly", priority: 0.75, alternates: alternates(t.versions) });
  }
  return out;
}
