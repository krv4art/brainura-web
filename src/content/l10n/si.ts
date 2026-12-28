import type { LocaleContent } from "./index";
import { SI_TESTS } from "./si-tests";
import { SI_GAMES } from "./si-games";
import { SI_GAMES_2 } from "./si-games-2";
import { SI_ARTICLES } from "./si-articles";
import { SI_ARTICLES_2 } from "./si-articles-2";

export const SI: LocaleContent = {
  tests: SI_TESTS,
  games: [...SI_GAMES, ...SI_GAMES_2],
  articles: [...SI_ARTICLES, ...SI_ARTICLES_2],
};
