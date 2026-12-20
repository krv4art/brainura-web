// Afrikaanse bladsye (af.brainura.app). 20.12.2026, besluit van die eienaar: dieselfde stel as is, sonder die leesspoedtoets
// en die artikel oor gemiddelde leesspoed (geen IReST-norm nie) en sonder “Spieëllees” (leesspeletjies in die app vir af versteek).
// Status — docs/growth/seo/l10n/STATUS_af.md (app-repo). Die lyste se volgorde = die kaarte se volgorde op die onderwerpbladsy.

import type { LocaleContent } from "./index";
import { AF_TESTS } from "./af-tests";
import { AF_GAMES } from "./af-games";
import { AF_GAMES_2 } from "./af-games-2";
import { AF_ARTICLES } from "./af-articles";
import { AF_ARTICLES_2 } from "./af-articles-2";

export const AF: LocaleContent = {
  tests: AF_TESTS,
  games: [...AF_GAMES, ...AF_GAMES_2],
  articles: [...AF_ARTICLES, ...AF_ARTICLES_2],
};
