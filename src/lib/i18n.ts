// Языки сайта (SEO_PLAN §2, шаг 0.3; механизм — docs/growth/seo/SUBDOMAINS.md в репо приложения).
//
// 🔒 Схема URL — ПОДДОМЕНЫ (решение владельца 11.11.2026): английский на brainura.app
// (он же x-default), каждый другой язык — на своём поддомене: `de.brainura.app/tests/…`.
// Адреса brainura.app не переезжают.
//
// Как устроено:
//   • src/proxy.ts: запрос на `<код>.brainura.app/путь` внутри переписывается в
//     `/<код>/путь` → маршруты `src/app/[lang]/…`. Английские маршруты — в `src/app/(en)/`.
//     Прямой заход на `brainura.app/<код>/…` уводится 308 на поддомен (без дублей).
//   • Слаг страницы на языке свой (под ключи языка); языковые версии одной страницы
//     связывает `key` (= английский слаг) → hreflang (src/content/registry.ts).
//   • Строки интерфейса — `Record<Locale, …>` (src/lib/ui.ts и словари инструментов):
//     добавил язык в `Locale` — компилятор перечислит всё, что не переведено.
//
// Добавить язык (подробно — SUBDOMAINS.md):
//   1. код в `Locale` и строка в LOCALES;
//   2. перевести всё, на что ругнётся `npx tsc --noEmit` (UI, словари инструментов);
//   3. контент страниц — src/content/l10n/<код>.ts (по ядру страницы, не построчным переводом);
//   4. `python scripts/seo/add_site_locale.py <код>` в репо приложения: домен в Vercel + DNS.
//
// `qa` — псевдо-язык для проверки механизма: собирается только при SITE_QA_LOCALE=1,
// открывается на `qa.localhost:<порт>`; в проде его нет.

export type Locale = "en" | "am" | "ru" | "uk" | "de" | "es" | "pt" | "it" | "fr" | "pl" | "nl" | "ja" | "tr" | "cs" | "sv" | "ro" | "hu" | "el" | "id" | "vi" | "da" | "nb" | "fi" | "sk" | "hr" | "bg" | "sr" | "sl" | "lt" | "lv" | "et" | "ms" | "ar" | "fil" | "ca" | "he" | "fa" | "ur" | "hi" | "mr" | "ne" | "bn" | "ta" | "te" | "gu" | "kn" | "ml" | "th" | "ko" | "pa" | "km" | "ky" | "my" | "az" | "be" | "uz" | "kk" | "tg" | "is" | "qa" | "zh" | "zhs" | "hy" | "ka" | "sw" | "sq" | "af" | "rm" | "mk" | "mn" | "eu" | "gl" | "si" | "zu" | "lo";

export interface LocaleInfo {
  /** BCP 47 для hreflang и <html lang>. */
  hreflang: string;
  /** Хост языка в проде. */
  host: string;
  /** Название языка на нём самом. */
  nativeName: string;
  /** Локаль для дат (toLocaleDateString). */
  dateLocale: string;
  /** Только для локальной проверки (не собирается в проде). */
  preview?: boolean;
  /** Направление письма: "rtl" для ar/he/fa/ur (05.12.2026). По умолчанию — слева направо. */
  dir?: "rtl";
}

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALES: Record<Locale, LocaleInfo> = {
  en: { hreflang: "en", host: "brainura.app", nativeName: "English", dateLocale: "en-US" },
  ru: { hreflang: "ru", host: "ru.brainura.app", nativeName: "Русский", dateLocale: "ru-RU" },
  // uk: в проде с 13.11.2026 — пока только лендинг (разделы без страниц отдают 404). Страницы — STATUS_uk.md.
  uk: { hreflang: "uk", host: "uk.brainura.app", nativeName: "Українська", dateLocale: "uk-UA" },
  // de: 29.11.2026 — весь набор uk (STATUS_de.md в репо приложения). Домен подключается add_site_locale.py de.
  de: { hreflang: "de", host: "de.brainura.app", nativeName: "Deutsch", dateLocale: "de-DE" },
  // es: 30.11.2026 — тот же набор, что de (STATUS_es.md в репо приложения). Домен подключается add_site_locale.py es.
  es: { hreflang: "es", host: "es.brainura.app", nativeName: "Español", dateLocale: "es-ES" },
  // pt: 30.11.2026 — тот же набор, что es; бразильский вариант (как в приложении), hreflang «pt» — для BR и PT
  // (STATUS_pt.md в репо приложения). Домен подключается add_site_locale.py pt.
  pt: { hreflang: "pt", host: "pt.brainura.app", nativeName: "Português", dateLocale: "pt-BR" },
  // it: 30.11.2026 — весь набор de (STATUS_it.md в репо приложения). Домен подключается add_site_locale.py it.
  it: { hreflang: "it", host: "it.brainura.app", nativeName: "Italiano", dateLocale: "it-IT" },
  // fr: 02.12.2026 — весь набор it (STATUS_fr.md в репо приложения); французский Франции, hreflang «fr» —
  // для FR/BE/CH/CA. Домен подключается add_site_locale.py fr.
  fr: { hreflang: "fr", host: "fr.brainura.app", nativeName: "Français", dateLocale: "fr-FR" },
  // pl: 02.12.2026 — весь набор fr (STATUS_pl.md в репо приложения). Домен подключается add_site_locale.py pl.
  pl: { hreflang: "pl", host: "pl.brainura.app", nativeName: "Polski", dateLocale: "pl-PL" },
  // nl: 02.12.2026 — весь набор pl (STATUS_nl.md в репо приложения); hreflang «nl» — для NL и BE. Домен — add_site_locale.py nl.
  nl: { hreflang: "nl", host: "nl.brainura.app", nativeName: "Nederlands", dateLocale: "nl-NL" },
  // ja: 02.12.2026 — набор без теста чтения и статьи о норме чтения (нормы IReST для японского нет, правило 12.10),
  // без анаграмм и «чтения в зеркале» (в приложении скрыты для CJK). STATUS_ja.md в репо приложения.
  ja: { hreflang: "ja", host: "ja.brainura.app", nativeName: "日本語", dateLocale: "ja-JP" },
  // tr: 02.12.2026 — весь набор (STATUS_tr.md в репо приложения). Домен — add_site_locale.py tr.
  tr: { hreflang: "tr", host: "tr.brainura.app", nativeName: "Türkçe", dateLocale: "tr-TR" },
  // cs: 02.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для чешского нет). STATUS_cs.md.
  cs: { hreflang: "cs", host: "cs.brainura.app", nativeName: "Čeština", dateLocale: "cs-CZ" },
  // sv: 02.12.2026 — весь набор, тест чтения по IReST sv 199 (STATUS_sv.md). Домен — add_site_locale.py sv.
  sv: { hreflang: "sv", host: "sv.brainura.app", nativeName: "Svenska", dateLocale: "sv-SE" },
  // ro: 02.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для румынского нет). STATUS_ro.md.
  ro: { hreflang: "ro", host: "ro.brainura.app", nativeName: "Română", dateLocale: "ro-RO" },
  // hu: 03.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для венгерского нет). STATUS_hu.md.
  hu: { hreflang: "hu", host: "hu.brainura.app", nativeName: "Magyar", dateLocale: "hu-HU" },
  // el: 03.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для греческого нет). STATUS_el.md.
  el: { hreflang: "el", host: "el.brainura.app", nativeName: "Ελληνικά", dateLocale: "el-GR" },
  // id: 03.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для индонезийского нет). STATUS_id.md.
  id: { hreflang: "id", host: "id.brainura.app", nativeName: "Bahasa Indonesia", dateLocale: "id-ID" },
  // vi: 03.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для вьетнамского нет). STATUS_vi.md.
  vi: { hreflang: "vi", host: "vi.brainura.app", nativeName: "Tiếng Việt", dateLocale: "vi-VN" },
  // da: 03.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для датского нет). STATUS_da.md.
  da: { hreflang: "da", host: "da.brainura.app", nativeName: "Dansk", dateLocale: "da-DK" },
  // nb: 03.12.2026 — bokmål; без теста чтения и статьи о средней скорости (нормы IReST для норвежского нет). STATUS_nb.md.
  nb: { hreflang: "nb", host: "nb.brainura.app", nativeName: "Norsk", dateLocale: "nb-NO" },
  // fi: 03.12.2026 — полный набор с тестом чтения (IReST fi 161). STATUS_fi.md.
  fi: { hreflang: "fi", host: "fi.brainura.app", nativeName: "Suomi", dateLocale: "fi-FI" },
  // sk: 03.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для словацкого нет). STATUS_sk.md.
  sk: { hreflang: "sk", host: "sk.brainura.app", nativeName: "Slovenčina", dateLocale: "sk-SK" },
  // hr: 04.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для хорватского нет). STATUS_hr.md.
  hr: { hreflang: "hr", host: "hr.brainura.app", nativeName: "Hrvatski", dateLocale: "hr-HR" },
  // bg: 04.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для болгарского нет). STATUS_bg.md.
  bg: { hreflang: "bg", host: "bg.brainura.app", nativeName: "Български", dateLocale: "bg-BG" },
  // sr: 04.12.2026 — ћирилица, екавица (как приложение); без теста чтения (нормы IReST для сербского нет). STATUS_sr.md.
  sr: { hreflang: "sr", host: "sr.brainura.app", nativeName: "Српски", dateLocale: "sr-RS" },
  // sl: 04.12.2026 — полный набор с тестом чтения (IReST sl 180). STATUS_sl.md.
  sl: { hreflang: "sl", host: "sl.brainura.app", nativeName: "Slovenščina", dateLocale: "sl-SI" },
  // lt: 04.12.2026 — без теста чтения (нормы IReST для литовского нет). STATUS_lt.md.
  lt: { hreflang: "lt", host: "lt.brainura.app", nativeName: "Lietuvių", dateLocale: "lt-LT" },
  // lv: 04.12.2026 — без теста чтения (нормы IReST для латышского нет). STATUS_lv.md.
  lv: { hreflang: "lv", host: "lv.brainura.app", nativeName: "Latviešu", dateLocale: "lv-LV" },
  // et: 04.12.2026 — без теста чтения (нормы IReST для эстонского нет). STATUS_et.md.
  et: { hreflang: "et", host: "et.brainura.app", nativeName: "Eesti", dateLocale: "et-EE" },
  // ms: 04.12.2026 — Malaysia; без теста чтения (нормы IReST для малайского нет). STATUS_ms.md.
  ms: { hreflang: "ms", host: "ms.brainura.app", nativeName: "Bahasa Melayu", dateLocale: "ms-MY" },
  // ar: 05.12.2026 — первая RTL-версия (<html dir="rtl">, шрифт Cairo, как в приложении). Без анаграмм и
  // «зеркального чтения» (в приложении скрыты для связного письма); тест чтения по IReST ar 138. STATUS_ar.md.
  ar: { hreflang: "ar", host: "ar.brainura.app", nativeName: "العربية", dateLocale: "ar-EG-u-nu-latn", dir: "rtl" },
  // fil: 05.12.2026 — Филиппины; без теста чтения (нормы IReST для филиппинского нет). Ищут по-английски
  // (reaction time test 14 800 против «bilis ng reaksyon» ~0) — главные ключи английские фразы внутри филиппинского текста. STATUS_fil.md.
  fil: { hreflang: "fil", host: "fil.brainura.app", nativeName: "Filipino", dateLocale: "fil-PH" },
  // ca: 05.12.2026 — без теста чтения (нормы IReST для каталанского нет; es 218 не переносим). STATUS_ca.md.
  ca: { hreflang: "ca", host: "ca.brainura.app", nativeName: "Català", dateLocale: "ca-ES" },
  // he: 05.12.2026 — вторая RTL-версия (общая вёрстка от ar), шрифт Noto Sans Hebrew. Анаграммы и зеркальное чтение есть
  // (буквы не соединяются), тест чтения по IReST he 187. В приложении 24 игры из 26 (маска и перемешивание скрыты). STATUS_he.md.
  he: { hreflang: "he", host: "he.brainura.app", nativeName: "עברית", dateLocale: "he-IL", dir: "rtl" },
  // fa: 05.12.2026 — третья RTL-версия (Cairo, как в приложении). Как ar: без анаграмм и «зеркального чтения» (связное
  // письмо), теста чтения нет (нормы IReST для фарси нет). Цифры западные, даты по григорианскому календарю. STATUS_fa.md.
  fa: { hreflang: "fa", host: "fa.brainura.app", nativeName: "فارسی", dateLocale: "fa-IR-u-nu-latn-ca-gregory", dir: "rtl" },
  // ur: 05.12.2026 — четвёртая RTL-версия (Cairo, как в приложении). Как ar/fa: без анаграмм и «зеркального чтения» (связное
  // письмо), теста чтения нет (нормы IReST для урду нет). Цифры западные (`-u-nu-latn`). STATUS_ur.md.
  ur: { hreflang: "ur", host: "ur.brainura.app", nativeName: "اردو", dateLocale: "ur-PK-u-nu-latn", dir: "rtl" },
  // hi: 05.12.2026 — первая абугида (шрифт Noto Sans Devanagari в layout). Как в приложении: без анаграмм, «зеркального
  // чтения», маски и перемешивания (гейт абугиды), теста чтения нет (нормы IReST для хинди нет). STATUS_hi.md.
  hi: { hreflang: "hi", host: "hi.brainura.app", nativeName: "हिन्दी", dateLocale: "hi-IN-u-nu-latn" },
  // mr: 05.12.2026 — деванагари, как hi (шрифт тот же). `intl` для mr даёт цифры ०१२ — в датах западные (`-u-nu-latn`), как в приложении. STATUS_mr.md.
  mr: { hreflang: "mr", host: "mr.brainura.app", nativeName: "मराठी", dateLocale: "mr-IN-u-nu-latn" },
  // ne: 06.12.2026 — деванагари, как hi/mr. `intl` для ne даёт цифры ०१२ — в датах западные (`-u-nu-latn`), как в приложении. STATUS_ne.md.
  ne: { hreflang: "ne", host: "ne.brainura.app", nativeName: "नेपाली", dateLocale: "ne-NP-u-nu-latn" },
  // bn: 06.12.2026 — бенгальское письмо (Noto Sans Bengali в layout). `intl` для bn даёт цифры ০১২ — в датах западные (`-u-nu-latn`), как в приложении. STATUS_bn.md.
  bn: { hreflang: "bn", host: "bn.brainura.app", nativeName: "বাংলা", dateLocale: "bn-BD-u-nu-latn" },
  // ta: 06.12.2026 — тамильское письмо (Noto Sans Tamil в layout). Цифры `intl` для ta западные сами. STATUS_ta.md.
  ta: { hreflang: "ta", host: "ta.brainura.app", nativeName: "தமிழ்", dateLocale: "ta-IN" },
  // te: 06.12.2026 — письмо телугу (Noto Sans Telugu в layout). Цифры `intl` для te западные сами. STATUS_te.md.
  te: { hreflang: "te", host: "te.brainura.app", nativeName: "తెలుగు", dateLocale: "te-IN" },
  // gu: 07.12.2026 — гуджарати (Noto Sans Gujarati в layout). Цифры `intl` для gu западные сами. STATUS_gu.md.
  gu: { hreflang: "gu", host: "gu.brainura.app", nativeName: "ગુજરાતી", dateLocale: "gu-IN" },
  // kn: 07.12.2026 — каннада (Noto Sans Kannada в layout). Цифры `intl` для kn западные. STATUS_kn.md.
  kn: { hreflang: "kn", host: "kn.brainura.app", nativeName: "ಕನ್ನಡ", dateLocale: "kn-IN" },
  // ml: 17.12.2026 — малаялам (Noto Sans Malayalam в layout). Цифры `intl` для ml западные. STATUS_ml.md.
  ml: { hreflang: "ml", host: "ml.brainura.app", nativeName: "മലയാളം", dateLocale: "ml-IN" },
  // th: 17.12.2026 — тайский (Noto Sans Thai в layout). `th-TH` в датах даёт буддийский год (2569) — так и читают в Таиланде. STATUS_th.md.
  th: { hreflang: "th", host: "th.brainura.app", nativeName: "ไทย", dateLocale: "th-TH" },
  // ko: 17.12.2026 — корейский, как ja: системный шрифт (хангыль есть на всех устройствах), без теста чтения. STATUS_ko.md.
  ko: { hreflang: "ko", host: "ko.brainura.app", nativeName: "한국어", dateLocale: "ko-KR" },
  // pa: 17.12.2026 — панджаби, гурмукхи (Noto Sans Gurmukhi в layout). Цифры `intl` для pa западные. STATUS_pa.md.
  pa: { hreflang: "pa", host: "pa.brainura.app", nativeName: "ਪੰਜਾਬੀ", dateLocale: "pa-IN" },
  // km: 17.12.2026 — кхмерское письмо (Noto Sans Khmer в layout), слова без пробелов — переносы по словарю ICU. Цифры `intl` для km западные. STATUS_km.md.
  km: { hreflang: "km", host: "km.brainura.app", nativeName: "ខ្មែរ", dateLocale: "km-KH" },
  // si: 27.12.2026 — сингальское письмо (Noto Sans Sinhala в layout), абугида: набор страниц как у km. Цифры западные.
  // 🔒 Сингальского в приложении ещё нет — на страницах не обещаем интерфейс на сингальском. STATUS_si.md.
  si: { hreflang: "si", host: "si.brainura.app", nativeName: "සිංහල", dateLocale: "si-LK-u-nu-latn" },
  // ky: 17.12.2026 — кириллица (как приложение); без теста чтения (нормы IReST для киргизского нет). STATUS_ky.md.
  ky: { hreflang: "ky", host: "ky.brainura.app", nativeName: "Кыргызча", dateLocale: "ky-KG" },
  // my: 17.12.2026 — бирманский, письмо мьянма (Noto Sans Myanmar в layout). `intl` для my даёт цифры ၁၂၃ → `nu-latn`. STATUS_my.md.
  my: { hreflang: "my", host: "my.brainura.app", nativeName: "မြန်မာ", dateLocale: "my-MM-u-nu-latn" },
  // az: 18.12.2026 — азербайджанский (латиница; шрифт Inter — в Manrope нет `Ə`, см. [lang]/layout.tsx). Теста чтения нет (нормы IReST для az нет). STATUS_az.md.
  az: { hreflang: "az", host: "az.brainura.app", nativeName: "Azərbaycan dili", dateLocale: "az-Latn-AZ" },
  // be: 18.12.2026 — беларуская (кірыліца, «ты», як у праграме); без тэсту чытання (нормы IReST для беларускай няма). STATUS_be.md.
  be: { hreflang: "be", host: "be.brainura.app", nativeName: "Беларуская", dateLocale: "be-BY" },
  // uz: 18.12.2026 — латиница; апострофы o‘/g‘ — U+2018, tutuq belgisi — U+2019 (в Manrope нет ʻ ʼ, как в приложении).
  // Без теста чтения и статьи о средней скорости (нормы IReST для узбекского нет). STATUS_uz.md.
  uz: { hreflang: "uz", host: "uz.brainura.app", nativeName: "O‘zbekcha", dateLocale: "uz-UZ" },
  // kk: 18.12.2026 — казахский (кириллица; Inter в layout, как в приложении: в Manrope нет казахских букв).
  // Набор как у bg: без теста чтения и статьи о средней скорости (нормы IReST для казахского нет). STATUS_kk.md.
  kk: { hreflang: "kk", host: "kk.brainura.app", nativeName: "Қазақша", dateLocale: "kk-KZ" },
  // tg: 18.12.2026 — таджикский (кириллица, Manrope). Без теста чтения и статьи о средней скорости (нормы IReST для
  // таджикского нет). В Таджикистане ищут в основном по-русски (KP TJ: «таблица шульте» 50, таджикские фразы — 0),
  // поэтому ключи — из выдачи на таджикском. Локаль приложения `tg` пока OFF (Material → ru). STATUS_tg.md.
  tg: { hreflang: "tg", host: "tg.brainura.app", nativeName: "Тоҷикӣ", dateLocale: "tg-TJ" },
  // zh: 17.12.2026 — традиционный китайский (Тайвань/Гонконг), как `zh` в приложении. Системный шрифт, как ja/ko. STATUS_zh.md.
  zh: { hreflang: "zh-Hant", host: "zh.brainura.app", nativeName: "繁體中文", dateLocale: "zh-TW" },
  // zhs: 17.12.2026 — упрощённый китайский, материковая лексика (не перекодировка zh). Код как в приложении. STATUS_zhs.md.
  zhs: { hreflang: "zh-Hans", host: "zhs.brainura.app", nativeName: "简体中文", dateLocale: "zh-CN" },
  // is: 17.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для исландского нет); семантика KP и выдача —
  // позже с ПК (решение владельца 17.12: сначала тексты). STATUS_is.md.
  is: { hreflang: "is", host: "is.brainura.app", nativeName: "Íslenska", dateLocale: "is-IS" },
  // hy: 19.12.2026 — армянский (восточноармянский, реформированная орфография; Noto Sans Armenian в layout). Без теста чтения
  // и статьи о средней скорости (нормы IReST для hy нет); игр чтения нет и в приложении (текстов нет) → 14 страниц игр. STATUS_hy.md.
  hy: { hreflang: "hy", host: "hy.brainura.app", nativeName: "Հայերեն", dateLocale: "hy-AM" },
  // ka: 19.12.2026 — грузинский (мхедрули; Noto Sans Georgian в layout; CSS-капс выключен — иначе мтаврули). Без теста чтения
  // (нормы IReST нет), игр чтения в приложении нет → 14 страниц игр. STATUS_ka.md.
  ka: { hreflang: "ka", host: "ka.brainura.app", nativeName: "ქართული", dateLocale: "ka-GE" },
  // sw: 19.12.2026 — суахили (латиница, Manrope). Флаг `swahiliLocale` в приложении OFF — про суахили в приложении не пишем.
  // Без теста чтения (нормы IReST нет). STATUS_sw.md.
  sw: { hreflang: "sw", host: "sw.brainura.app", nativeName: "Kiswahili", dateLocale: "sw-KE" },
  // sq: 20.12.2026 — албанский (латиница, Manrope покрывает ç ë). Теста чтения нет (нормы IReST для sq нет). STATUS_sq.md.
  sq: { hreflang: "sq", host: "sq.brainura.app", nativeName: "Shqip", dateLocale: "sq-AL" },
  // af: 20.12.2026 — без теста чтения и статьи о средней скорости (нормы IReST для африкаанс нет) и без «зеркального
  // чтения» (игры чтения в приложении для af скрыты); семантика KP и выдача — позже с ПК, как у `is`. STATUS_af.md.
  af: { hreflang: "af", host: "af.brainura.app", nativeName: "Afrikaans", dateLocale: "af-ZA" },
  // rm: 27.12.2026 — ретороманский, норма Rumantsch Grischun. Набор как у af: без теста чтения и статьи о средней скорости (нормы
  // IReST нет), без «чтения в зеркале». В приложении rm ещё нет — про интерфейс на ретороманском не пишем. STATUS_rm.md.
  rm: { hreflang: "rm", host: "rm.brainura.app", nativeName: "Rumantsch", dateLocale: "rm-CH" },
  // mk: 20.12.2026 — македонский (кириллица, Manrope покрывает Ѓ Ќ Ѕ Ј Љ Њ Џ). Набор как у is: без теста чтения и статьи
  // о средней скорости (нормы IReST для македонского нет), без «Читања во огледало» (игры чтения в mk скрыты). STATUS_mk.md.
  mk: { hreflang: "mk", host: "mk.brainura.app", nativeName: "Македонски", dateLocale: "mk-MK" },
  // mn: 20.12.2026 — монгольский (халха, кириллица + Ө Ү; Manrope их покрывает — проверено fontTools по cyrillic-ext).
  // Набор как у ky: без теста чтения и статьи о средней скорости (нормы IReST для монгольского нет). Частот KP нет
  // (семантика на ПК не собиралась) — ключи по монгольской выдаче и словарю приложения. STATUS_mn.md.
  mn: { hreflang: "mn", host: "mn.brainura.app", nativeName: "Монгол", dateLocale: "mn-MN" },
  // eu: 27.12.2026 — баскский (euskara batua, латиница; ñ есть в Manrope). Набор как у ca: 24 страницы, с «зеркальным чтением»
  // (игры чтения в приложении открыты с 1.4.17), без теста чтения и статьи о средней скорости (нормы IReST нет). STATUS_eu.md.
  eu: { hreflang: "eu", host: "eu.brainura.app", nativeName: "Euskara", dateLocale: "eu-ES" },
  // gl: 27.12.2026 — галисийский (норма RAG, Manrope). Набор как у ca: без теста чтения и статьи о средней скорости (нормы
  // IReST для галисийского нет; es 218 и pt 181 не переносим); «чтение в зеркале» есть — игры чтения в gl открыты. STATUS_gl.md.
  gl: { hreflang: "gl", host: "gl.brainura.app", nativeName: "Galego", dateLocale: "gl-ES" },
  // am: 27.12.2026 — амхарский (эфиопское письмо, Noto Sans Ethiopic в layout). 21 страница: без теста чтения и статьи о средней
  // скорости (нормы IReST нет), без анаграмм, «Ассоциаций» и «Чтения в зеркале» — в приложении `am` ещё нет. Даты am-ET — григорианские,
  // цифры западные (проверено Intl). STATUS_am.md.
  am: { hreflang: "am", host: "am.brainura.app", nativeName: "አማርኛ", dateLocale: "am-ET" },
  // zu: 27.12.2026 — зулу (латиница, Manrope). В приложении языка нет — на сайте не обещаем зулу в приложении. Без теста чтения и
  // статьи о средней скорости (нормы IReST для зулу нет) и без «зеркального чтения» (текстов на зулу нет). STATUS_zu.md.
  zu: { hreflang: "zu", host: "zu.brainura.app", nativeName: "isiZulu", dateLocale: "zu-ZA" },
  // lo: 27.12.2026 — лаосское письмо (Noto Sans Lao в layout), слова без пробелов — переносы по словарю ICU. Цифры `intl` для lo западные. STATUS_lo.md.
  lo: { hreflang: "lo", host: "lo.brainura.app", nativeName: "ລາວ", dateLocale: "lo-LA" },
  qa: { hreflang: "en-GB", host: "qa.brainura.app", nativeName: "QA", dateLocale: "en-GB", preview: true },
};

export const QA_ENABLED = process.env.SITE_QA_LOCALE === "1";

// Разделы сайта и их адреса по языкам. 🔒 Решение владельца 12.11: названия разделов
// переводятся и несут поисковую фразу (`/testy-dlya-mozga`), внутри сайт по-прежнему
// знает их как tests / games / learn. Править адреса языка — только в SECTION_SLUGS;
// прокси (src/proxy.ts) сам переводит их во внутренние маршруты `[lang]/tests/…`.
export type SectionName = "tests" | "games" | "learn" | "compare";

const EN_SECTIONS: Record<SectionName, string> = { tests: "tests", games: "games", learn: "learn", compare: "compare" };

export const SECTION_SLUGS: Record<Locale, Record<SectionName, string>> = {
  en: EN_SECTIONS,
  // ru: адреса утверждены владельцем 12.11.2026 (тесты для мозга 58 · игры для мозга 503 — точная частота)
  ru: { tests: "testy-dlya-mozga", games: "igry-dlya-mozga", learn: "stati", compare: "sravneniya" },
  // uk: 14.11.2026 — по главным ключам хабов («тести для мозку», «ігри для мозку»), транслитерация КМУ 2010
  // (и → y, г → h, я → ia). До этого разделы uk были пустыми (404), так что переезда и редиректов нет.
  uk: { tests: "testy-dlia-mozku", games: "ihry-dlia-mozku", learn: "statti", compare: "porivniannia" },
  // de: 29.11.2026 — «Gehirnjogging» (так в Германии называют игры для мозга), «Gehirntests», «Ratgeber».
  de: { tests: "gehirntests", games: "gehirnjogging", learn: "ratgeber", compare: "vergleiche" },
  // es: 30.11.2026 — «juegos mentales» / «tests mentales» — как ищут в Испании и Латинской Америке, «artículos».
  es: { tests: "tests-mentales", games: "juegos-mentales", learn: "articulos", compare: "comparativas" },
  // pt: 30.11.2026 — по KP Бразилия + Португалия: «jogos de raciocínio» 4 400 (+ «… lógico» 6 600),
  // «teste cognitivo» 1 600; «artigos».
  pt: { tests: "testes-cognitivos", games: "jogos-de-raciocinio", learn: "artigos", compare: "comparativos" },
  // it: 30.11.2026 — по главным ключам хабов (KP Италия): «giochi per la mente» 2 900, «test cognitivi»; «articoli».
  it: { tests: "test-cognitivi", games: "giochi-per-la-mente", learn: "articoli", compare: "confronti" },
  // fr: 02.12.2026 — по KP Франция: «test cognitif» 1 600, «jeux cérébraux» 390 («jeux de mémoire» / «… de logique»
  // 4 400 уже нашего набора); «articles».
  fr: { tests: "tests-cognitifs", games: "jeux-cerebraux", learn: "articles", compare: "comparatifs" },
  // pl: 02.12.2026 — по KP Польша: «gry logiczne» 40 500 (так в Польше зовут игры для ума), «test kognitywny» 210; «artykuły».
  pl: { tests: "testy-kognitywne", games: "gry-logiczne", learn: "artykuly", compare: "porownania" },
  // nl: 02.12.2026 — по KP Нидерланды: «denkspelletjes» 1 300, «cognitieve test» 880; «artikelen».
  nl: { tests: "cognitieve-tests", games: "denkspelletjes", learn: "artikelen", compare: "vergelijkingen" },
  // ja: 02.12.2026 — по KP Япония: «脳トレ» 40 500 → noutore; «脳 テスト»; статьи — kiji; сравнения — hikaku.
  ja: { tests: "nou-test", games: "noutore", learn: "kiji", compare: "hikaku" },
  // tr: 02.12.2026 — по KP Турция: «zeka oyunları» 74 000; «beyin testleri»; «makaleler».
  tr: { tests: "beyin-testleri", games: "zeka-oyunlari", learn: "makaleler", compare: "karsilastirmalar" },
  // cs: 02.12.2026 — по KP Чехия: «logické hry» 1 900, «kognitivní test» 170, «články».
  cs: { tests: "kognitivni-testy", games: "logicke-hry", learn: "clanky", compare: "srovnani" },
  // sv: 02.12.2026 — по KP Швеция: «hjärngympa» 1 000, «kognitivt test» 170, «artiklar».
  sv: { tests: "kognitiva-tester", games: "hjarngympa", learn: "artiklar", compare: "jamforelser" },
  // ro: 02.12.2026 — по KP Румыния: «jocuri pentru minte» 590, «test de memorie» 70, «articole».
  ro: { tests: "teste-cognitive", games: "jocuri-pentru-minte", learn: "articole", compare: "comparatii" },
  // hu: 03.12.2026 — по KP Венгрия: «logikai játékok» 4 400 (так ищут игры для ума), «memória teszt» / «figyelem teszt» 170; «cikkek».
  hu: { tests: "kognitiv-tesztek", games: "logikai-jatekok", learn: "cikkek", compare: "osszehasonlitasok" },
  // el: 03.12.2026 — латиница по ELOT 743: «παιχνίδια λογικής» (подсказки хаба), «τεστ» (τεστ μνήμης 260), «άρθρα».
  el: { tests: "test", games: "paichnidia-logikis", learn: "arthra", compare: "sygkriseis" },
  // id: 03.12.2026 — «game asah otak» (1 900, хаб игр), «tes» (tes kognitif 1 000), «artikel».
  id: { tests: "tes", games: "game-asah-otak", learn: "artikel", compare: "perbandingan" },
  // vi: 03.12.2026 — «game trí tuệ» (1 900, хаб игр), «test» (test phản xạ 1 600, test trí nhớ), «bài viết».
  vi: { tests: "test", games: "game-tri-tue", learn: "bai-viet", compare: "so-sanh" },
  // da: 03.12.2026 — по KP Дания: «hjernetræning» 210, «kognitiv test» 880, «artikler».
  da: { tests: "kognitive-tests", games: "hjernetraening", learn: "artikler", compare: "sammenligninger" },
  // nb: 03.12.2026 — по KP Норвегия: «hjernetrim» 880, «kognitiv test» 590, «artikler».
  nb: { tests: "kognitive-tester", games: "hjernetrim", learn: "artikler", compare: "sammenligninger" },
  // fi: 03.12.2026 — по KP Финляндия: «aivojumppa» 1 300, «kognitiivinen testi» 390, «artikkelit».
  fi: { tests: "kognitiiviset-testit", games: "aivojumppa", learn: "artikkelit", compare: "vertailut" },
  // sk: 03.12.2026 — по KP Словакия: «logické hry» 3 600, «test pozornosti» 90, «články».
  sk: { tests: "kognitivne-testy", games: "logicke-hry", learn: "clanky", compare: "porovnania" },
  // hr: 04.12.2026 — по KP Хорватия: «logičke igre» 260, «test pažnje» 10, «članci».
  hr: { tests: "kognitivni-testovi", games: "logicke-igre", learn: "clanci", compare: "usporedbe" },
  // bg: 04.12.2026 — по KP Болгария: «логически игри» 8 100, «тест за памет» 20, «статии».
  bg: { tests: "kognitivni-testove", games: "logicheski-igri", learn: "statii", compare: "sravneniya" },
  // sr: 04.12.2026 — по KP Сербия: «igre za mozak» 260, «test pamćenja» 10, «članci».
  sr: { tests: "kognitivni-testovi", games: "igre-za-mozak", learn: "clanci", compare: "poredjenja" },
  // sl: 04.12.2026 — по KP Словения: «miselne igre» 1 900, «test spomina» 10, «članki».
  sl: { tests: "kognitivni-testi", games: "miselne-igre", learn: "clanki", compare: "primerjave" },
  // lt: 04.12.2026 — по KP Литва: «loginiai žaidimai» 9 900, «atminties testas» 40, «straipsniai».
  lt: { tests: "kognityviniai-testai", games: "loginiai-zaidimai", learn: "straipsniai", compare: "palyginimai" },
  // lv: 04.12.2026 — по KP Латвия: «prāta spēles» 720, «atmiņas tests» 10, «raksti».
  lv: { tests: "kognitivie-testi", games: "prata-speles", learn: "raksti", compare: "salidzinajumi" },
  // et: 04.12.2026 — по KP Эстония: «loogikamängud» 30 («mälumängud» = викторины), «mälutest» 10, «artiklid».
  et: { tests: "kognitiivsed-testid", games: "loogikamangud", learn: "artiklid", compare: "vordlused" },
  // ms: 04.12.2026 — по KP Малайзия: «permainan minda» 70, «ujian minda» 260 (школьные тесты с ответами → «ujian-kognitif»), «artikel».
  ms: { tests: "ujian-kognitif", games: "permainan-minda", learn: "artikel", compare: "perbandingan" },
  // ar: 05.12.2026 — латиницей (как el/ja): «العاب ذكاء» 6 600 (KP SA+EG+AE, хаб игр), «اختبارات» (اختبار الذاكرة/التركيز),
  // «مقالات». Арабские слаги в URL не берём: в ссылках и шаринге превращаются в %D8%… .
  ar: { tests: "ikhtibarat", games: "alaab-thakaa", learn: "maqalat", compare: "muqaranat" },
  // fil: 05.12.2026 — по KP Филиппины: «brain games» 1 600 («palaisipan» 6 600 = загадки с ответами, не тот интент),
  // «memory test» 720 → «mga-test», «mga-artikulo».
  fil: { tests: "mga-test", games: "brain-games", learn: "mga-artikulo", compare: "paghahambing" },
  // ca: 05.12.2026 — по KP Испания (каталанский): «jocs de lògica» 50 («jocs de memòria» 140 — только память),
  // «test de Stroop» 720 → «tests-cognitius», «articles».
  ca: { tests: "tests-cognitius", games: "jocs-de-logica", learn: "articles", compare: "comparatives" },
  // he: 05.12.2026 — латиницей (как ar): «משחקי חשיבה» 5 400 (KP Израиль, хаб игр), «מבחנים», «מאמרים».
  he: { tests: "mivchanim", games: "mischakei-chashiva", learn: "maamarim", compare: "hashvaot" },
  // fa: 05.12.2026 — латиницей (как ar/he): «بازی فکری» (хаб игр, частот KP нет — Ирана нет в Google Ads), «آزمون‌ها», «مقالات».
  fa: { tests: "azmoonha", games: "bazi-fekri", learn: "maghalat", compare: "moghayese" },
  // ur: 05.12.2026 — латиницей: «دماغی کھیل» (хаб игр), «ٹیسٹ», «مضامین». В Пакистане ищут в основном по-английски (KP),
  // урду-письмом спрос почти нулевой — страницы держат урду-ключ из выдачи + английский термин один раз.
  ur: { tests: "test", games: "dimaghi-khel", learn: "mazameen", compare: "muqabla" },
  // hi: 05.12.2026 — латиницей: «ब्रेन गेम» (KP 170, хаб игр), «टेस्ट», «लेख». В Индии ищут во многом по-английски.
  hi: { tests: "test", games: "brain-games", learn: "lekh", compare: "tulna" },
  // mr: 05.12.2026 — латиницей: «चाचणी», «मेंदूचे खेळ», «लेख».
  mr: { tests: "chachani", games: "mendu-khel", learn: "lekh", compare: "tulana" },
  // ne: 06.12.2026 — латиницей: «परीक्षण», «दिमागी खेल», «लेख».
  ne: { tests: "parikshan", games: "dimagi-khel", learn: "lekh", compare: "tulana" },
  // bn: 06.12.2026 — латиницей: «টেস্ট», «বুদ্ধির খেলা» (KP 90), «প্রবন্ধ».
  bn: { tests: "test", games: "buddhir-khela", learn: "probondho", compare: "tulona" },
  // ta: 06.12.2026 — латиницей: «சோதனைகள்», «மூளை விளையாட்டுகள்», «கட்டுரைகள்».
  ta: { tests: "sothanaigal", games: "moolai-vilayattugal", learn: "katturaigal", compare: "oppeedu" },
  // te: 06.12.2026 — латиницей: «పరీక్షలు», «మెదడు ఆటలు» (выдача «మెదడు ఆటలు»), «వ్యాసాలు».
  te: { tests: "pareekshalu", games: "medadu-aatalu", learn: "vyasalu", compare: "polika" },
  // gu: 07.12.2026 — латиницей: «ટેસ્ટ», «મગજની રમતો», «લેખ».
  gu: { tests: "test", games: "magajni-ramato", learn: "lekh", compare: "sarkhamani" },
  // kn: 07.12.2026 — латиницей: «ಪರೀಕ್ಷೆ», «ಮೆದುಳಿನ ಆಟಗಳು», «ಲೇಖನಗಳು».
  kn: { tests: "pareekshe", games: "medulina-aatagalu", learn: "lekhanagalu", compare: "holike" },
  // ml: 17.12.2026 — латиницей: «ടെസ്റ്റുകൾ», «ബുദ്ധി കളികൾ» (выдача), «ലേഖനങ്ങൾ».
  ml: { tests: "testukal", games: "buddhi-kalikal", learn: "lekhanangal", compare: "tharathamyam" },
  // th: 17.12.2026 — RTGS-латиницей: «แบบทดสอบ», «เกมฝึกสมอง» (KP TH 12 100), «บทความ».
  th: { tests: "baep-thotsop", games: "kem-fuek-samong", learn: "botkhwam", compare: "priapthiap" },
  // ko: 17.12.2026 — по KP Корея: «두뇌 테스트», «두뇌 게임» (4 400), статьи — «기사», сравнения — «비교».
  ko: { tests: "duneoe-teseuteu", games: "duneoe-geim", learn: "gisa", compare: "bigyo" },
  // pa: 17.12.2026 — латиницей: «ਟੈਸਟ», «ਦਿਮਾਗੀ ਖੇਡਾਂ» (выдача), «ਲੇਖ».
  pa: { tests: "test", games: "dimagi-khedan", learn: "lekh", compare: "tulna" },
  // km: 17.12.2026 — латиницей: «តេស្ត», «ហ្គេមខួរក្បាល» (выдача «ហ្គេមខួរក្បាល»), «អត្ថបទ».
  km: { tests: "test", games: "hkem-khuorkbal", learn: "attabat", compare: "prieb-thieb" },
  // si: 27.12.2026 — латиницей: «පරීක්ෂණ», «මොළයට ක්‍රීඩා» (выдача «මොළයට ව්‍යායාම»), «ලිපි», «සැසඳීම්».
  si: { tests: "parikshana", games: "molayata-kreeda", learn: "lipi", compare: "sesandeem" },
  ky: { tests: "testter", games: "logikalyk-oyundar", learn: "makalalar", compare: "salystyruular" },
  // my: 17.12.2026 — латиницей (MLC-транскрипция без тонов): «စစ်ဆေးမှု», «ဦးနှောက်ဂိမ်း», «ဆောင်းပါး».
  my: { tests: "sitsay-hmu", games: "oknauk-game", learn: "saungpa", compare: "hnaing-yhin" },
  // az: 18.12.2026 — по KP Азербайджан: «məntiq oyunları» 260 (хаб игр), «testlər», «məqalələr».
  az: { tests: "testler", games: "mentiq-oyunlari", learn: "meqaleler", compare: "muqayise" },
  // be: 18.12.2026 — «тэсты для мозгу», «гульні для мозгу», «артыкулы»; транслітарацыя без дыякрытыкі (ў → u, я → ya, ц → ts).
  be: { tests: "testy-dlya-mozgu", games: "gulni-dlya-mozgu", learn: "artykuly", compare: "paraunanni" },
  // uz: 18.12.2026 — по KP Узбекистан: «mantiqiy o‘yinlar» 1 300 («xotira o‘yinlari» 1 600 — только память),
  // «aqliy testlar» (выдача helibrain), «maqolalar». Апостроф в слагах опускается.
  uz: { tests: "aqliy-testlar", games: "mantiqiy-oyinlar", learn: "maqolalar", compare: "taqqoslashlar" },
  // kk: 18.12.2026 — по выдаче Казахстана: «логикалық ойындар» (подсказки и тайтлы), «когнитивтік тесттер», «мақалалар».
  kk: { tests: "kognitivtik-testter", games: "logikalyk-oiyndar", learn: "makalalar", compare: "salystyrular" },
  // tg: 18.12.2026 — латиницей: «бозиҳои мантиқӣ» (выдача хаба игр), «тестҳо» (тести хотира), «мақолаҳо».
  tg: { tests: "testho", games: "bozihoi-mantiqi", learn: "maqolaho", compare: "muqoisaho" },
  // zh: 17.12.2026 — пиньинь: «腦力測驗», «益智遊戲» (KP TW 6 600), «文章», «比較».
  zh: { tests: "naoli-ceyan", games: "yizhi-youxi", learn: "wenzhang", compare: "bijiao" },
  // zhs: 17.12.2026 — пиньинь: «脑力测试», «益智游戏», «文章», «比较».
  zhs: { tests: "naoli-ceshi", games: "yizhi-youxi", learn: "wenzhang", compare: "bijiao" },
  // hy: 19.12.2026 — латиницей (BGN/PCGN без апострофов): «թեստեր», «տրամաբանական խաղեր», «հոդվածներ».
  hy: { tests: "tester", games: "tramabanakan-khagher", learn: "hodvatsner", compare: "hamematutyun" },
  // ka: 19.12.2026 — латиницей (национальная система 2002 без апострофов): «ტესტები», «ლოგიკური თამაშები», «სტატიები».
  ka: { tests: "testebi", games: "logikuri-tamashebi", learn: "statiebi", compare: "shedareba" },
  // sw: 19.12.2026 — «majaribio», «michezo ya akili» (так ищут, хотя в выдаче мультфильм), «makala».
  sw: { tests: "majaribio", games: "michezo-ya-akili", learn: "makala", compare: "ulinganisho" },
  // sq: 20.12.2026 — «teste», «lojëra logjike» (хаб игр), «artikuj», «krahasime».
  sq: { tests: "teste", games: "lojera-logjike", learn: "artikuj", compare: "krahasime" },
  // mk: 20.12.2026 — без частот (семантика с ПК после текстов, как у is): «логички игри», «когнитивни тестови», «статии».
  // Латиница — ASCII по официальной романизации (ч → ch, ш → sh, ж → zh, ќ → kj, ѓ → gj, ц → c, ј → j).
  mk: { tests: "kognitivni-testovi", games: "logichki-igri", learn: "statii", compare: "sporeduvanja" },
  // mn: 20.12.2026 — «тархины тест», «оюуны тоглоом», «нийтлэл» (латиница: ү→u, ө→o, х→kh, ы→y, й→i).
  mn: { tests: "tarkhiny-testuud", games: "oyuny-togloomuud", learn: "niitleluud", compare: "kharitsuulalt" },
  // gl: 27.12.2026 — у «xogos mentais», «tests cognitivos» частоты KP 0 (галисийский в KP почти пуст); слова не совпадают с
  // es («juegos-mentales», «tests-mentales») и pt («jogos-de-raciocinio»), чтобы не спорить за те же запросы.
  gl: { tests: "tests-cognitivos", games: "xogos-mentais", learn: "artigos", compare: "comparativas" },
  // lo: 27.12.2026 — латиницей по звучанию: «ທົດສອບ», «ເກມຝຶກສະໝອງ» (выдача «ເກມຝຶກສະໝອງ»), «ບົດຄວາມ», «ປຽບທຽບ».
  lo: { tests: "thotsop", games: "kem-fuk-samong", learn: "botkhuam", compare: "piap-thiap" },
  // qa: другие слаги, чтобы проверить, что нигде не осталось жёстких «/tests»
  // is: 17.12.2026 — «próf» (heilapróf, minnispróf), «heilaleikir», «greinar»; частот KP ещё нет.
  is: { tests: "prof", games: "heilaleikir", learn: "greinar", compare: "samanburdur" },
  // af: 20.12.2026 — «breintoetse», «breinspeletjies», «artikels»; частот KP ещё нет (сверить до выкатки).
  af: { tests: "breintoetse", games: "breinspeletjies", learn: "artikels", compare: "vergelykings" },
  // eu: 27.12.2026 — «logika jokoak» (KP Испания 10, подсказка «logika jokoak euskaraz»); «test kognitiboak», «artikuluak» — без частот.
  eu: { tests: "test-kognitiboak", games: "logika-jokoak", learn: "artikuluak", compare: "konparaketak" },
  // am: 27.12.2026 — латиницей: «የአእምሮ ፈተና», «የአእምሮ ጨዋታ» (выдача: «Ye Aemiro Chewata»), «ጽሑፎች», «ንጽጽር».
  am: { tests: "ye-aemiro-fetena", games: "ye-aemiro-chewata", learn: "tsihufoch", compare: "nitsitsir" },
  // zu: 27.12.2026 — «izivivinyo» (общее слово для тестов), «imidlalo yobuchopho» (так ищут игры для ума), «izindatshana».
  zu: { tests: "izivivinyo", games: "imidlalo-yobuchopho", learn: "izindatshana", compare: "ukuqhathanisa" },
  // rm: 27.12.2026 — «gieus dal tscharvè» (хаб игр, затравка semantics_rm.md), «tests cognitivs», «artitgels»; спроса в KP нет.
  rm: { tests: "tests-cognitivs", games: "gieus-dal-tscharve", learn: "artitgels", compare: "cumparegliaziuns" },
  qa: { tests: "testy-qa", games: "igry-qa", learn: "stati-qa", compare: "compare-qa" },
};

// Адрес страницы поддержки на языке (13.11.2026). Снаружи — локализованный, внутри — `[lang]/support`
// (прокси переписывает, `/support` на поддомене с другим адресом уводит 308 на него).
export const SUPPORT_SLUGS: Record<Locale, string> = { en: "support", am: "irdata", ru: "podderzhka", uk: "pidtrymka", de: "hilfe", es: "ayuda", pt: "ajuda", qa: "support-qa", it: "assistenza", fr: "aide", pl: "pomoc", nl: "hulp", ja: "support", tr: "destek", cs: "podpora", sv: "hjalp", ro: "ajutor", hu: "segitseg", el: "voitheia", id: "bantuan", vi: "ho-tro", da: "hjaelp", nb: "hjelp", fi: "tuki", sk: "podpora", hr: "podrska", bg: "poddrazhka", sr: "podrska", sl: "podpora", lt: "pagalba", lv: "atbalsts", et: "tugi", ms: "sokongan", ar: "daam", fil: "tulong", ca: "ajuda", he: "tmicha", fa: "poshtibani", ur: "madad", hi: "sahayata", mr: "madat", ne: "sahayog", bn: "sohayota", ta: "udavi", te: "sahayam", gu: "madad", kn: "sahaya", ml: "sahayam", th: "chuai-luea", ko: "doummal", pa: "madad", km: "chomnuoy", ky: "jardam", my: "akuanyi", az: "destek", be: "dapamoga", uz: "yordam", kk: "komek", tg: "dastgiri", zh: "bangzhu", zhs: "bangzhu", is: "hjalp", hy: "ajaktsutyun", ka: "mkhardachera", sw: "msaada", sq: "ndihme", af: "hulp", rm: "agid", mk: "poddrshka", mn: "tuslamj", eu: "laguntza", gl: "axuda", si: "sahaya", zu: "usizo", lo: "suai-leua" };

/** Путь поддержки на языке: supportPath("ru") → "/podderzhka". */
export function supportPath(lang: Locale): string {
  return `/${SUPPORT_SLUGS[lang]}`;
}

/** Путь раздела на языке: sectionPath("ru", "tests") → "/testy-dlya-mozga". */
export function sectionPath(lang: Locale, section: SectionName): string {
  return `/${SECTION_SLUGS[lang][section]}`;
}

/** Раздел по первому сегменту пути на хосте языка (локализованному), иначе null. */
export function sectionFromSegment(lang: Locale, seg: string): SectionName | null {
  for (const k of Object.keys(EN_SECTIONS) as SectionName[]) if (SECTION_SLUGS[lang][k] === seg) return k;
  return null;
}

export function isLocale(x: string): x is Locale {
  return Object.prototype.hasOwnProperty.call(LOCALES, x);
}

/**
 * Только для локальной проверки: SITE_ONLY_LOCALES=ru,de — собрать английский и эти языки (минуты вместо
 * получаса). На Vercel игнорируется: там собираются все языки.
 */
const ONLY = process.env.VERCEL ? null : process.env.SITE_ONLY_LOCALES?.split(",");

/** Языки на поддоменах, которые собираются в этой сборке. */
export function subdomainLocales(): Locale[] {
  return (Object.keys(LOCALES) as Locale[]).filter(
    (l) => l !== DEFAULT_LOCALE && (!LOCALES[l].preview || QA_ENABLED) && (!ONLY || ONLY.includes(l)),
  );
}

/** Язык по заголовку Host: `de.brainura.app` или `de.localhost:3000` → "de"; иначе null. */
export function localeFromHost(host: string | null): Locale | null {
  if (!host) return null;
  const h = host.toLowerCase().split(":")[0];
  for (const l of subdomainLocales()) {
    if (h === LOCALES[l].host || h === `${l}.localhost`) return l;
  }
  return null;
}

export function absoluteUrl(lang: Locale, path: string): string {
  const clean = !path || path === "/" ? "" : path;
  return `https://${LOCALES[lang].host}${clean}`;
}

/** Версия страницы на языке: путь на его хосте. */
export interface LangVersion {
  lang: Locale;
  path: string;
}

/**
 * `alternates` для metadata: canonical + hreflang всех языковых версий + x-default
 * (английская, если есть). `versions` — из registry.versionsOf(...).
 */
export function alternatesFor(lang: Locale, path: string, versions: LangVersion[] = [{ lang, path }]) {
  const languages: Record<string, string> = {};
  for (const v of versions) languages[LOCALES[v.lang].hreflang] = absoluteUrl(v.lang, v.path);
  const en = versions.find((v) => v.lang === DEFAULT_LOCALE);
  if (en) languages["x-default"] = absoluteUrl(DEFAULT_LOCALE, en.path);
  return { canonical: absoluteUrl(lang, path), languages };
}

/** Совместимость: страница с одинаковым путём на всех языках из списка. */
export function pageAlternates(path: string, lang: Locale, available: Locale[] = ["en"]) {
  return alternatesFor(lang, path, available.map((l) => ({ lang: l, path })));
}
