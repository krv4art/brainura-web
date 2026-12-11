import type { LocaleContent } from "./index";
import { GU_TESTS } from "./gu-tests";
import { GU_GAMES } from "./gu-games";
import { GU_GAMES_2 } from "./gu-games-2";
import { GU_ARTICLES } from "./gu-articles";
import { GU_ARTICLES_2 } from "./gu-articles-2";

export const GU: LocaleContent = {
  tests: GU_TESTS,
  games: [...GU_GAMES, ...GU_GAMES_2],
  articles: [...GU_ARTICLES, ...GU_ARTICLES_2],
};
