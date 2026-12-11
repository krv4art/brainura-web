import type { LocaleContent } from "./index";
import { KN_TESTS } from "./kn-tests";
import { KN_GAMES } from "./kn-games";
import { KN_GAMES_2 } from "./kn-games-2";
import { KN_ARTICLES } from "./kn-articles";
import { KN_ARTICLES_2 } from "./kn-articles-2";

export const KN: LocaleContent = {
  tests: KN_TESTS,
  games: [...KN_GAMES, ...KN_GAMES_2],
  articles: [...KN_ARTICLES, ...KN_ARTICLES_2],
};
