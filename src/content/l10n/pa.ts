import type { LocaleContent } from "./index";
import { PA_TESTS } from "./pa-tests";
import { PA_GAMES } from "./pa-games";
import { PA_GAMES_2 } from "./pa-games-2";
import { PA_ARTICLES } from "./pa-articles";
import { PA_ARTICLES_2 } from "./pa-articles-2";

export const PA: LocaleContent = {
  tests: PA_TESTS,
  games: [...PA_GAMES, ...PA_GAMES_2],
  articles: [...PA_ARTICLES, ...PA_ARTICLES_2],
};
