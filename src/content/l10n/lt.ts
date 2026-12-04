// Lietuviška svetainės versija (lt.brainura.app), 04.12.2026: 24 puslapiai, be skaitymo greičio testo (IReST normos lietuvių kalbai nėra).
// Būsena — docs/growth/seo/l10n/STATUS_lt.md.
import type { LocaleContent } from "./index";
import { LT_TESTS } from "./lt-tests";
import { LT_GAMES } from "./lt-games";
import { LT_GAMES_2 } from "./lt-games-2";
import { LT_ARTICLES } from "./lt-articles";
import { LT_ARTICLES_2 } from "./lt-articles-2";

export const LT: LocaleContent = {
  tests: LT_TESTS,
  games: [...LT_GAMES, ...LT_GAMES_2],
  articles: [...LT_ARTICLES, ...LT_ARTICLES_2],
};
