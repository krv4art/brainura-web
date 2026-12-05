// Versió del web en català (ca.brainura.app), 05.12.2026: 24 pàgines, sense test de velocitat lectora (no hi ha norma IReST per al català).
// Estat — docs/growth/seo/l10n/STATUS_ca.md.
import type { LocaleContent } from "./index";
import { CA_TESTS } from "./ca-tests";
import { CA_GAMES } from "./ca-games";
import { CA_GAMES_2 } from "./ca-games-2";
import { CA_ARTICLES } from "./ca-articles";
import { CA_ARTICLES_2 } from "./ca-articles-2";

export const CA: LocaleContent = {
  tests: CA_TESTS,
  games: [...CA_GAMES, ...CA_GAMES_2],
  articles: [...CA_ARTICLES, ...CA_ARTICLES_2],
};
