// Hrvatska verzija weba (hr.brainura.app). 04.12.2026: skup stranica kao sk,
// bez testa brzine čitanja i članka o prosječnoj brzini (za hrvatski nema norme IReST).
// Stanje — docs/growth/seo/l10n/STATUS_hr.md.

import type { LocaleContent } from "./index";
import { HR_TESTS } from "./hr-tests";
import { HR_GAMES } from "./hr-games";
import { HR_GAMES_2 } from "./hr-games-2";
import { HR_ARTICLES } from "./hr-articles";
import { HR_ARTICLES_2 } from "./hr-articles-2";

export const HR: LocaleContent = {
  tests: HR_TESTS,
  games: [...HR_GAMES, ...HR_GAMES_2],
  articles: [...HR_ARTICLES, ...HR_ARTICLES_2],
};
