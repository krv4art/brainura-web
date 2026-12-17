import type { LocaleContent } from "./index";
import { KM_TESTS } from "./km-tests";
import { KM_GAMES } from "./km-games";
import { KM_GAMES_2 } from "./km-games-2";
import { KM_ARTICLES } from "./km-articles";
import { KM_ARTICLES_2 } from "./km-articles-2";

export const KM: LocaleContent = {
  tests: KM_TESTS,
  games: [...KM_GAMES, ...KM_GAMES_2],
  articles: [...KM_ARTICLES, ...KM_ARTICLES_2],
};
