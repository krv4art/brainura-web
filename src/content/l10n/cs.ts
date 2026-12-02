// Česká verze webu (cs.brainura.app). 02.12.2026, rozhodnutí vlastníka: sada stránek jako en/…/nl,
// bez testu rychlosti čtení a článku o průměrné rychlosti (pro češtinu chybí norma IReST).
// Stav — docs/growth/seo/l10n/STATUS_cs.md (repozitář aplikace). Pořadí v polích = pořadí karet v rozcestnících.

import type { LocaleContent } from "./index";
import { CS_TESTS } from "./cs-tests";
import { CS_GAMES } from "./cs-games";
import { CS_GAMES_2 } from "./cs-games-2";
import { CS_ARTICLES } from "./cs-articles";
import { CS_ARTICLES_2 } from "./cs-articles-2";

export const CS: LocaleContent = {
  tests: CS_TESTS,
  games: [...CS_GAMES, ...CS_GAMES_2],
  articles: [...CS_ARTICLES, ...CS_ARTICLES_2],
};
