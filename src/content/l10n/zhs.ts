import type { LocaleContent } from "./index";
import { ZHS_TESTS } from "./zhs-tests";
import { ZHS_GAMES } from "./zhs-games";
import { ZHS_GAMES_2 } from "./zhs-games-2";
import { ZHS_ARTICLES } from "./zhs-articles";
import { ZHS_ARTICLES_2 } from "./zhs-articles-2";

export const ZHS: LocaleContent = {
  tests: ZHS_TESTS,
  games: [...ZHS_GAMES, ...ZHS_GAMES_2],
  articles: [...ZHS_ARTICLES, ...ZHS_ARTICLES_2],
};
