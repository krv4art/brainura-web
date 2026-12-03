// Danske sider (da.brainura.app). 03.12.2026, projektejerens beslutning: samme sæt sider som en/…/vi,
// uden læsehastighedstest og artiklen om gennemsnitlig læsehastighed (dansk har ingen IReST-norm).
// Status — docs/growth/seo/l10n/STATUS_da.md (app-repoet). Listernes rækkefølge = kortenes rækkefølge på emnesiden.

import type { LocaleContent } from "./index";
import { DA_TESTS } from "./da-tests";
import { DA_GAMES } from "./da-games";
import { DA_GAMES_2 } from "./da-games-2";
import { DA_ARTICLES } from "./da-articles";
import { DA_ARTICLES_2 } from "./da-articles-2";

export const DA: LocaleContent = {
  tests: DA_TESTS,
  games: [...DA_GAMES, ...DA_GAMES_2],
  articles: [...DA_ARTICLES, ...DA_ARTICLES_2],
};
