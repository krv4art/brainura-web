import { absoluteUrl, isLocale, LOCALES, sectionPath, subdomainLocales, supportPath, type Locale } from "@/lib/i18n";
import { supportFor } from "@/content/support";
import { topicSitemap } from "@/content/topics";
import { SECTIONS, homeVersions, hubVersions, supportVersions, pagesOf, versionsOf, type SectionKey } from "@/content/registry";

// sitemap.xml поддомена языка: <код>.brainura.app/sitemap.xml (src/proxy.ts переписывает
// в /<код>/sitemap-xml). Только страницы этого языка; у каждой — hreflang всех версий.
// Search Console «Домен» видит sitemap всех поддоменов.

// Папка без расширения в имени (`sitemap-xml`, не `sitemap.xml`): с точкой сборщик Vercel
// падал «failed to find source route … for prerender». Ответ динамический — дёшево и без
// пререндера пустого списка языков.
export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function urlTag(loc: string, lastmod: string | undefined, alts: { lang: Locale; path: string }[]) {
  const links = alts
    .map((a) => `    <xhtml:link rel="alternate" hreflang="${LOCALES[a.lang].hreflang}" href="${esc(absoluteUrl(a.lang, a.path))}"/>`)
    .join("\n");
  const xdef = alts.find((a) => a.lang === "en");
  const x = xdef ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(absoluteUrl("en", xdef.path))}"/>` : "";
  return `  <url>\n    <loc>${esc(loc)}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}\n${links}${x}\n  </url>`;
}

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang) || !subdomainLocales().includes(lang)) return new Response("Not found", { status: 404 });
  const urls: string[] = [urlTag(absoluteUrl(lang, "/"), undefined, homeVersions().some((v) => v.lang === lang) ? homeVersions() : [{ lang, path: "/" }])];
  if (supportFor(lang)) urls.push(urlTag(absoluteUrl(lang, supportPath(lang)), undefined, supportVersions()));
  for (const section of Object.keys(SECTIONS) as SectionKey[]) {
    const pages = pagesOf(section, lang);
    if (!pages.length) continue;
    const latest = pages.map((p) => p.updated).sort().at(-1);
    urls.push(urlTag(absoluteUrl(lang, sectionPath(lang, section)), latest, hubVersions(section)));
    for (const p of pages) {
      urls.push(urlTag(absoluteUrl(lang, `${sectionPath(lang, section)}/${p.slug}`), p.updated, versionsOf(section, p.key)));
    }
  }
  for (const t of topicSitemap(lang, (l) => sectionPath(l, "learn"))) urls.push(urlTag(absoluteUrl(lang, t.path), t.lastmod, t.versions));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
