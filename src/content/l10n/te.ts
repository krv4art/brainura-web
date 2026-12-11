import type { LocaleContent } from "./index";
import { TE_TESTS } from "./te-tests";
import { TE_GAMES } from "./te-games";
import { TE_GAMES_2 } from "./te-games-2";
import { TE_ARTICLES } from "./te-articles";
import { TE_ARTICLES_2 } from "./te-articles-2";

export const TE: LocaleContent = {
  tests: TE_TESTS,
  games: [...TE_GAMES, ...TE_GAMES_2],
  articles: [...TE_ARTICLES, ...TE_ARTICLES_2],
};
