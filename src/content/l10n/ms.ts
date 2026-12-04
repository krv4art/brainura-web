// Versi laman dalam Bahasa Melayu (ms.brainura.app), 04.12.2026: 24 halaman, tanpa ujian kelajuan membaca (tiada norma IReST untuk bahasa Melayu).
// Status — docs/growth/seo/l10n/STATUS_ms.md.
import type { LocaleContent } from "./index";
import { MS_TESTS } from "./ms-tests";
import { MS_GAMES } from "./ms-games";
import { MS_GAMES_2 } from "./ms-games-2";
import { MS_ARTICLES } from "./ms-articles";
import { MS_ARTICLES_2 } from "./ms-articles-2";

export const MS: LocaleContent = {
  tests: MS_TESTS,
  games: [...MS_GAMES, ...MS_GAMES_2],
  articles: [...MS_ARTICLES, ...MS_ARTICLES_2],
};
