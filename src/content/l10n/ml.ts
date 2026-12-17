import type { LocaleContent } from "./index";
import { ML_TESTS } from "./ml-tests";
import { ML_GAMES } from "./ml-games";
import { ML_GAMES_2 } from "./ml-games-2";
import { ML_ARTICLES } from "./ml-articles";
import { ML_ARTICLES_2 } from "./ml-articles-2";

export const ML: LocaleContent = {
  tests: ML_TESTS,
  games: [...ML_GAMES, ...ML_GAMES_2],
  articles: [...ML_ARTICLES, ...ML_ARTICLES_2],
};
