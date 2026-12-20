// Монгол хувилбар (mn.brainura.app). 20.12.2026: хуудсын багц ky-тэй ижил,
// уншлагын хурдны тест болон дундаж уншлагын хурдны нийтлэл байхгүй (монгол хэлэнд IReST-ийн норм алга).
// Төлөв — docs/growth/seo/l10n/STATUS_mn.md.
import type { LocaleContent } from "./index";
import { MN_TESTS } from "./mn-tests";
import { MN_GAMES } from "./mn-games";
import { MN_GAMES_2 } from "./mn-games-2";
import { MN_ARTICLES } from "./mn-articles";
import { MN_ARTICLES_2 } from "./mn-articles-2";

export const MN: LocaleContent = { tests: MN_TESTS, games: [...MN_GAMES, ...MN_GAMES_2], articles: [...MN_ARTICLES, ...MN_ARTICLES_2] };
