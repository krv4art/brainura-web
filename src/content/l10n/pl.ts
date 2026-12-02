// Polska wersja serwisu (pl.brainura.app). 02.12.2026, decyzja właściciela: ten sam zestaw stron co en/…/fr.
// Stan — docs/growth/seo/l10n/STATUS_pl.md (repozytorium aplikacji).
// Kolejność w tablicach = kolejność kart w hubach (najpierw największy popyt).

import type { LocaleContent } from "./index";
import { PL_TESTS } from "./pl-tests";
import { PL_GAMES } from "./pl-games";
import { PL_GAMES_2 } from "./pl-games-2";
import { PL_ARTICLES } from "./pl-articles";
import { PL_ARTICLES_2 } from "./pl-articles-2";

export const PL: LocaleContent = {
  tests: PL_TESTS,
  games: [...PL_GAMES, ...PL_GAMES_2],
  articles: [...PL_ARTICLES, ...PL_ARTICLES_2],
};
