import type { LocaleContent } from "./index";
import { TH_TESTS } from "./th-tests";
import { TH_GAMES } from "./th-games";
import { TH_GAMES_2 } from "./th-games-2";
import { TH_ARTICLES } from "./th-articles";
import { TH_ARTICLES_2 } from "./th-articles-2";

export const TH: LocaleContent = {
  tests: TH_TESTS,
  games: [...TH_GAMES, ...TH_GAMES_2],
  articles: [...TH_ARTICLES, ...TH_ARTICLES_2],
};
