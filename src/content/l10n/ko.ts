import type { LocaleContent } from "./index";
import { KO_TESTS } from "./ko-tests";
import { KO_GAMES } from "./ko-games";
import { KO_GAMES_2 } from "./ko-games-2";
import { KO_ARTICLES } from "./ko-articles";
import { KO_ARTICLES_2 } from "./ko-articles-2";

export const KO: LocaleContent = {
  tests: KO_TESTS,
  games: [...KO_GAMES, ...KO_GAMES_2],
  articles: [...KO_ARTICLES, ...KO_ARTICLES_2],
};
