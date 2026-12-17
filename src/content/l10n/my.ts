import type { LocaleContent } from "./index";
import { MY_TESTS } from "./my-tests";
import { MY_GAMES } from "./my-games";
import { MY_GAMES_2 } from "./my-games-2";
import { MY_ARTICLES } from "./my-articles";
import { MY_ARTICLES_2 } from "./my-articles-2";

export const MY: LocaleContent = {
  tests: MY_TESTS,
  games: [...MY_GAMES, ...MY_GAMES_2],
  articles: [...MY_ARTICLES, ...MY_ARTICLES_2],
};
