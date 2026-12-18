// O‘zbekcha sayt (uz.brainura.app), 18.12.2026: 24 sahifa, o‘qish tezligi testisiz (o‘zbek tili uchun IReST me’yori yo‘q).
// Holat — docs/growth/seo/l10n/STATUS_uz.md.
import type { LocaleContent } from "./index";
import { UZ_TESTS } from "./uz-tests";
import { UZ_GAMES } from "./uz-games";
import { UZ_GAMES_2 } from "./uz-games-2";
import { UZ_ARTICLES } from "./uz-articles";
import { UZ_ARTICLES_2 } from "./uz-articles-2";

export const UZ: LocaleContent = {
  tests: UZ_TESTS,
  games: [...UZ_GAMES, ...UZ_GAMES_2],
  articles: [...UZ_ARTICLES, ...UZ_ARTICLES_2],
};
