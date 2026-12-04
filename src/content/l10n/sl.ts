// Slovenska različica spletnega mesta (sl.brainura.app). 04.12.2026: poln nabor s testom hitrosti branja
// in člankom o povprečni hitrosti branja (norma IReST sl 180 besed/min na glas). Tikanje, kot v aplikaciji.
// Stanje — docs/growth/seo/l10n/STATUS_sl.md.
import type { LocaleContent } from "./index";
import { SL_TESTS } from "./sl-tests";
import { SL_GAMES } from "./sl-games";
import { SL_GAMES_2 } from "./sl-games-2";
import { SL_ARTICLES } from "./sl-articles";
import { SL_ARTICLES_2 } from "./sl-articles-2";

export const SL: LocaleContent = { tests: SL_TESTS, games: [...SL_GAMES, ...SL_GAMES_2], articles: [...SL_ARTICLES, ...SL_ARTICLES_2] };
