import type { LocaleContent } from "./index";
import { LO_TESTS } from "./lo-tests";
import { LO_GAMES } from "./lo-games";
import { LO_GAMES_2 } from "./lo-games-2";
import { LO_ARTICLES } from "./lo-articles";
import { LO_ARTICLES_2 } from "./lo-articles-2";

export const LO: LocaleContent = {
  tests: LO_TESTS,
  games: [...LO_GAMES, ...LO_GAMES_2],
  articles: [...LO_ARTICLES, ...LO_ARTICLES_2],
};
