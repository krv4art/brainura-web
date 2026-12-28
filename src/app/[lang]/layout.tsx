import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cairo, Inter, Manrope, Noto_Sans_Bengali, Noto_Sans_Devanagari, Noto_Sans_Hebrew, Noto_Sans_Tamil, Noto_Sans_Telugu, Noto_Sans_Gujarati, Noto_Sans_Kannada, Noto_Sans_Malayalam, Noto_Sans_Thai, Noto_Sans_Gurmukhi, Noto_Sans_Khmer, Noto_Sans_Lao, Noto_Sans_Myanmar, Noto_Sans_Armenian, Noto_Sans_Georgian, Noto_Sans_Sinhala, Noto_Sans_Ethiopic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteAnalytics } from "@/components/site-analytics";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { absoluteUrl, isLocale, LOCALES, subdomainLocales } from "@/lib/i18n";
import { sectionsAvailable } from "@/content/registry";
import "../globals.css";

// Корневой layout языковых поддоменов (<код>.brainura.app → /<код>/… через src/proxy.ts).
// Свой <html lang>; шапка и подвал — на языке, только с разделами, где есть страницы.
// Чат поддержки не подключён: он только на английском.

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext", "greek", "vietnamese"],
  variable: "--font-manrope",
  display: "swap",
});

// RTL-языки (ar; дальше fa, ur): Cairo — тот же шрифт, что в приложении (покрывает арабицу и латиницу).
// preload: false — файлы шрифта качаются только на страницах, где он реально задан.
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap", preload: false });

// Иврит (05.12.2026): в Cairo нет еврейских букв — Noto Sans Hebrew, как фолбэк в приложении.
const notoHebrew = Noto_Sans_Hebrew({ subsets: ["hebrew", "latin"], variable: "--font-hebrew", display: "swap", preload: false });

// Деванагари (hi, 05.12.2026; дальше mr, ne): в Manrope нет этих букв — Noto Sans Devanagari, как фолбэк в приложении.
const notoDevanagari = Noto_Sans_Devanagari({ subsets: ["devanagari", "latin"], variable: "--font-devanagari", display: "swap", preload: false });

// Бенгальское письмо (bn, 06.12.2026): Noto Sans Bengali, как фолбэк в приложении.
const notoBengali = Noto_Sans_Bengali({ subsets: ["bengali", "latin"], variable: "--font-bengali", display: "swap", preload: false });

// Тамильское письмо (ta, 06.12.2026): Noto Sans Tamil, как фолбэк в приложении.
const notoTamil = Noto_Sans_Tamil({ subsets: ["tamil", "latin"], variable: "--font-tamil", display: "swap", preload: false });

// Письмо телугу (te, 06.12.2026): Noto Sans Telugu, как фолбэк в приложении.
const notoTelugu = Noto_Sans_Telugu({ subsets: ["telugu", "latin"], variable: "--font-telugu", display: "swap", preload: false });

// Гуджарати (gu, 07.12.2026): Noto Sans Gujarati, как фолбэк в приложении.
const notoGujarati = Noto_Sans_Gujarati({ subsets: ["gujarati", "latin"], variable: "--font-gujarati", display: "swap", preload: false });
// Каннада (kn, 07.12.2026): Noto Sans Kannada, как фолбэк в приложении.
const notoKannada = Noto_Sans_Kannada({ subsets: ["kannada", "latin"], variable: "--font-kannada", display: "swap", preload: false });
// Малаялам (ml, 17.12.2026): Noto Sans Malayalam, как фолбэк в приложении.
const notoMalayalam = Noto_Sans_Malayalam({ subsets: ["malayalam", "latin"], variable: "--font-malayalam", display: "swap", preload: false });
// Тайский (th, 17.12.2026): Noto Sans Thai, как фолбэк в приложении.
const notoThai = Noto_Sans_Thai({ subsets: ["thai", "latin"], variable: "--font-thai", display: "swap", preload: false });
// Панджаби (pa, 17.12.2026): гурмукхи — Noto Sans Gurmukhi, как фолбэк в приложении.
const notoGurmukhi = Noto_Sans_Gurmukhi({ subsets: ["gurmukhi", "latin"], variable: "--font-gurmukhi", display: "swap", preload: false });
// Кхмерское письмо (km, 17.12.2026): Noto Sans Khmer, как фолбэк в приложении.
const notoKhmer = Noto_Sans_Khmer({ subsets: ["khmer", "latin"], variable: "--font-khmer", display: "swap", preload: false });
// Лаосское письмо (lo, 27.12.2026): Noto Sans Lao.
const notoLao = Noto_Sans_Lao({ subsets: ["lao", "latin"], variable: "--font-lao", display: "swap", preload: false });

// Киргизский (ky, 17.12.2026): в Manrope нет `Ң ң` (U+04A2/04A3, проверено fontTools по cyrillic-ext) — весь
// текст на Inter, как в приложении (`appFontFamilyFor`): посимвольный фолбэк смешал бы гарнитуры внутри слова.
const inter = Inter({ subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext"], variable: "--font-inter", display: "swap", preload: false });
// Мьянма (my, 17.12.2026): Noto Sans Myanmar, как фолбэк в приложении.
const notoMyanmar = Noto_Sans_Myanmar({ subsets: ["myanmar", "latin"], variable: "--font-myanmar", display: "swap", preload: false });

// Азербайджанский (az, 18.12.2026): в Manrope нет `Ə ə` — тот же Inter (выше, с latin-ext), как в приложении.

// Казахский (kk, 18.12.2026): тот же Inter, как в приложении — в Manrope нет части казахских букв (Ң, Ұ, Ү, Һ).

// Таджикский (tg, 18.12.2026): в Manrope нет Ғ Ӣ Қ Ӯ Ҳ Ҷ — тот же Inter, как в приложении (`appFontFamilyFor`).

// Армянский (hy) и грузинский (ka), 19.12.2026: в Manrope нет этих букв — Noto Sans Armenian / Noto Sans Georgian,
// как фолбэк в приложении. Латиница и цифры остаются на Manrope (посимвольный фолбэк внутри слова не смешивает гарнитуры).
const notoArmenian = Noto_Sans_Armenian({ subsets: ["armenian", "latin"], variable: "--font-armenian", display: "swap", preload: false });
// Сингальский (si, 27.12.2026): своё письмо, в Manrope его нет — Noto Sans Sinhala.
const notoSinhala = Noto_Sans_Sinhala({ subsets: ["sinhala", "latin"], variable: "--font-sinhala", display: "swap", preload: false });
const notoGeorgian = Noto_Sans_Georgian({ subsets: ["georgian", "latin"], variable: "--font-georgian", display: "swap", preload: false });

// Эфиопское письмо (am, 27.12.2026): в Manrope нет этих букв и знаков «። ፣ ፦» — Noto Sans Ethiopic.
const notoEthiopic = Noto_Sans_Ethiopic({ subsets: ["ethiopic", "latin"], variable: "--font-ethiopic", display: "swap", preload: false });

// Монгольский (mn, 20.12.2026): Ө ө Ү ү в Manrope есть (fontTools по cyrillic-ext) — свой шрифт не нужен, как в приложении.

/** Шрифт письма языка поверх Manrope: класс next/font и имя CSS-переменной. Нет в таблице — только Manrope. */
const SCRIPT_FONT: Partial<Record<string, { className: string; cssVar: string }>> = {
  ar: { className: cairo.variable, cssVar: "--font-cairo" },
  fa: { className: cairo.variable, cssVar: "--font-cairo" },
  ur: { className: cairo.variable, cssVar: "--font-cairo" },
  he: { className: notoHebrew.variable, cssVar: "--font-hebrew" },
  hi: { className: notoDevanagari.variable, cssVar: "--font-devanagari" },
  mr: { className: notoDevanagari.variable, cssVar: "--font-devanagari" },
  ne: { className: notoDevanagari.variable, cssVar: "--font-devanagari" },
  bn: { className: notoBengali.variable, cssVar: "--font-bengali" },
  ta: { className: notoTamil.variable, cssVar: "--font-tamil" },
  te: { className: notoTelugu.variable, cssVar: "--font-telugu" },
  gu: { className: notoGujarati.variable, cssVar: "--font-gujarati" },
  kn: { className: notoKannada.variable, cssVar: "--font-kannada" },
  ml: { className: notoMalayalam.variable, cssVar: "--font-malayalam" },
  th: { className: notoThai.variable, cssVar: "--font-thai" },
  pa: { className: notoGurmukhi.variable, cssVar: "--font-gurmukhi" },
  km: { className: notoKhmer.variable, cssVar: "--font-khmer" },
  lo: { className: notoLao.variable, cssVar: "--font-lao" },
  ky: { className: inter.variable, cssVar: "--font-inter" },
  my: { className: notoMyanmar.variable, cssVar: "--font-myanmar" },
  az: { className: inter.variable, cssVar: "--font-inter" },
  kk: { className: inter.variable, cssVar: "--font-inter" },
  tg: { className: inter.variable, cssVar: "--font-inter" },
  hy: { className: notoArmenian.variable, cssVar: "--font-armenian" },
  ka: { className: notoGeorgian.variable, cssVar: "--font-georgian" },
  si: { className: notoSinhala.variable, cssVar: "--font-sinhala" },
  am: { className: notoEthiopic.variable, cssVar: "--font-ethiopic" },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return subdomainLocales().map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(absoluteUrl(lang, "/")),
    title: { default: "Brainura", template: "%s | Brainura" },
    applicationName: "Brainura",
    openGraph: { type: "website", siteName: "Brainura", locale: LOCALES[lang].hreflang },
    robots: { index: true, follow: true },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang) || !subdomainLocales().includes(lang)) notFound();
  const sections = sectionsAvailable(lang);
  const rtl = LOCALES[lang].dir === "rtl";
  const font = SCRIPT_FONT[lang];
  return (
    <html
      lang={LOCALES[lang].hreflang}
      dir={rtl ? "rtl" : undefined}
      className={`${manrope.variable} ${font ? font.className : ""} h-full antialiased`}
      style={font ? ({ "--font-sans": `var(${font.cssVar}), system-ui, sans-serif` } as React.CSSProperties) : undefined}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader lang={lang} sections={sections} />
        <main className="flex-1">{children}</main>
        <SiteFooter lang={lang} sections={sections} />
        <Analytics />
        <SiteAnalytics lang={lang} />
      </body>
    </html>
  );
}
