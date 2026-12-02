// Nederlandse versie van de site (nl.brainura.app). 02.12.2026, besluit van de eigenaar: dezelfde set pagina's als
// en/…/pl. Status — docs/growth/seo/l10n/STATUS_nl.md (app-repository).
// Volgorde in de arrays = volgorde van de kaarten in de hubs (grootste vraag eerst).

import type { LocaleContent } from "./index";
import { NL_TESTS } from "./nl-tests";
import { NL_GAMES } from "./nl-games";
import { NL_GAMES_2 } from "./nl-games-2";
import { NL_ARTICLES } from "./nl-articles";
import { NL_ARTICLES_2 } from "./nl-articles-2";

export const NL: LocaleContent = {
  tests: NL_TESTS,
  games: [...NL_GAMES, ...NL_GAMES_2],
  articles: [...NL_ARTICLES, ...NL_ARTICLES_2],
};
