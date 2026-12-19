import type { LocaleContent } from "./index";
import { ZH_TESTS } from "./zh-tests";
import { ZH_GAMES } from "./zh-games";
import { ZH_GAMES_2 } from "./zh-games-2";
import { ZH_ARTICLES } from "./zh-articles";
import { ZH_ARTICLES_2 } from "./zh-articles-2";

export const ZH: LocaleContent = {
  tests: ZH_TESTS,
  games: [...ZH_GAMES, ...ZH_GAMES_2],
  articles: [...ZH_ARTICLES, ...ZH_ARTICLES_2],
};
