// Маршрутизация языковых поддоменов (Next 16: proxy = бывший middleware).
//
//   de.brainura.app/tests/x      → внутри /de/tests/x   (src/app/[lang]/…)
//   de.brainura.app/testy/x      → /de/tests/x          (локализованный раздел → внутренний, SECTION_SLUGS)
//   de.brainura.app/tests/x      → 308 на /testy/x       (внутреннее имя раздела снаружи не отдаём)
//   de.brainura.app/sitemap.xml  → /de/sitemap-xml       (свой sitemap у поддомена)
//   brainura.app/de/tests/x      → 308 на de.brainura.app/tests/x (без дублей)
//   brainura.app/…               → как есть (английский, src/app/(en)/…)
//
// Локально язык открывается на `<код>.localhost:<порт>` (Chrome и curl резолвят *.localhost).
// Статика, картинки, /_next, /api и служебные файлы мимо прокси.

import { NextResponse, type NextRequest } from "next/server";
import { absoluteUrl, isLocale, localeFromHost, sectionFromSegment, SECTION_SLUGS, SUPPORT_SLUGS, subdomainLocales, type SectionName } from "@/lib/i18n";

// Языки сверх лимита Vercel (50 доменов на проект, 21.12.2026) приходят через Cloudflare Worker
// `brainura-lang-edge`: он ходит в Vercel на brainura.app (сертификат есть только там), а исходный хост
// кладёт в `x-brainura-host`. Берём его, только если это поддомен brainura.app.
function forwardedHost(req: NextRequest): string | null {
  const h = (req.headers.get("x-brainura-host") ?? "").toLowerCase().split(":")[0];
  return /^[a-z0-9-]+\.brainura\.app$/.test(h) ? h : null;
}

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const fwd = forwardedHost(req);
  const lang = localeFromHost(fwd ?? req.headers.get("host"));
  // Переадресация внутри поддомена: при заходе через Worker — на исходный хост, а не на brainura.app.
  const sameHost = (to: URL) => {
    if (fwd) {
      to.protocol = "https:";
      to.host = fwd;
    }
    return to;
  };

  if (lang) {
    const url = req.nextUrl.clone();
    // Служебные файлы — во внутренние маршруты без точки в имени (см. [lang]/sitemap-xml).
    let inner = pathname === "/sitemap.xml" ? "/sitemap-xml" : pathname === "/robots.txt" ? "/robots-txt" : pathname;
    // Раздел: локализованный сегмент → внутренний (tests/games/learn).
    const [, seg = "", ...rest] = inner.split("/");
    const section = sectionFromSegment(lang, seg);
    if (seg && seg === SUPPORT_SLUGS[lang] && seg !== "support") {
      // Поддержка: локализованный адрес → внутренний [lang]/support.
      inner = "/" + ["support", ...rest].join("/");
    } else if (seg === "support" && SUPPORT_SLUGS[lang] !== "support") {
      const to = req.nextUrl.clone();
      to.pathname = "/" + [SUPPORT_SLUGS[lang], ...rest].join("/");
      return NextResponse.redirect(sameHost(to), 308);
    } else if (section) {
      inner = "/" + [section, ...rest].join("/");
    } else if ((["tests", "games", "learn", "compare"] as SectionName[]).includes(seg as SectionName) && SECTION_SLUGS[lang][seg as SectionName] !== seg) {
      // Внутреннее имя раздела на языке с другим адресом — на красивый (без дублей страниц).
      const to = req.nextUrl.clone();
      to.pathname = "/" + [SECTION_SLUGS[lang][seg as SectionName], ...rest].join("/");
      return NextResponse.redirect(sameHost(to), 308);
    }
    url.pathname = `/${lang}${inner === "/" ? "" : inner}`;
    return NextResponse.rewrite(url);
  }

  // Wildcard *.brainura.app (21.12.2026): поддомен без языка сайта (опечатка, старый, ещё не включённый) —
  // 308 на основной домен, чтобы не отдавать копию английского сайта под чужим хостом.
  const bareHost = fwd ?? (req.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (bareHost.endsWith(".brainura.app") && bareHost !== "www.brainura.app") {
    return NextResponse.redirect(`https://brainura.app${pathname}${search}`, 308);
  }

  // Основной домен: внутренний путь языка снаружи не отдаём — уводим на поддомен.
  const first = pathname.split("/")[1] ?? "";
  if (first && first !== "en" && isLocale(first) && subdomainLocales().includes(first)) {
    const rest = pathname.slice(first.length + 1) || "/";
    const host = req.headers.get("host") ?? "";
    // Локально — на <код>.localhost того же порта, в проде — на <код>.brainura.app.
    const target = host.includes("localhost")
      ? `${req.nextUrl.protocol}//${first}.${host}${rest}${search}`
      : `${absoluteUrl(first, rest)}${search}`;
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/|api/|\\.well-known/|icon|apple-icon|opengraph-image|.*\\.(?:png|jpe?g|webp|avif|gif|svg|ico|html|js|css|txt|xml|json|map|woff2?|mp4|webm|pdf)$).*)",
    "/sitemap.xml",
    "/robots.txt",
  ],
};
