// Svensk version av webbplatsen (sv.brainura.app). 02.12.2026, ägarens beslut: samma sidor som en/…/nl.
// Status — docs/growth/seo/l10n/STATUS_sv.md (appens repo). Ordningen i listorna = kortens ordning i navsidorna.

import type { LocaleContent } from "./index";
import { SV_TESTS } from "./sv-tests";
import { SV_GAMES } from "./sv-games";
import { SV_GAMES_2 } from "./sv-games-2";
import { SV_ARTICLES } from "./sv-articles";
import { SV_ARTICLES_2 } from "./sv-articles-2";

export const SV: LocaleContent = {
  tests: SV_TESTS,
  games: [...SV_GAMES, ...SV_GAMES_2],
  articles: [...SV_ARTICLES, ...SV_ARTICLES_2],
};
