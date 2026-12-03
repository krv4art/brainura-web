// Norske sider (nb.brainura.app). 03.12.2026, prosjekteierens beslutning: samme sett sider som en/…/da,
// uten lesehastighetstest og artikkelen om gjennomsnittlig lesehastighet (norsk har ingen IReST-norm).
// Status — docs/growth/seo/l10n/STATUS_nb.md (app-repoet). Listenes rekkefølge = kortenes rekkefølge på emnesiden.

import type { LocaleContent } from "./index";
import { NB_TESTS } from "./nb-tests";
import { NB_GAMES } from "./nb-games";
import { NB_GAMES_2 } from "./nb-games-2";
import { NB_ARTICLES } from "./nb-articles";
import { NB_ARTICLES_2 } from "./nb-articles-2";

export const NB: LocaleContent = {
  tests: NB_TESTS,
  games: [...NB_GAMES, ...NB_GAMES_2],
  articles: [...NB_ARTICLES, ...NB_ARTICLES_2],
};
