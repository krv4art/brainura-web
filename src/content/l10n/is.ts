// Íslenskar síður (is.brainura.app). 17.12.2026, ákvörðun eiganda: sama sett og da, án lestrarhraðaprófs og greinarinnar
// um meðallestrarhraða (IReST-viðmið vantar) og án „Speglalesturs“ (lestrarleikir faldir á íslensku í appinu).
// Staða — docs/growth/seo/l10n/STATUS_is.md (repo appsins). Röð listanna = röð spjaldanna á efnissíðunni.

import type { LocaleContent } from "./index";
import { IS_TESTS } from "./is-tests";
import { IS_GAMES } from "./is-games";
import { IS_GAMES_2 } from "./is-games-2";
import { IS_ARTICLES } from "./is-articles";
import { IS_ARTICLES_2 } from "./is-articles-2";

export const IS: LocaleContent = {
  tests: IS_TESTS,
  games: [...IS_GAMES, ...IS_GAMES_2],
  articles: [...IS_ARTICLES, ...IS_ARTICLES_2],
};
