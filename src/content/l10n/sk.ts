// Slovenská verzia webu (sk.brainura.app). 03.12.2026: sada stránok ako cs,
// bez testu rýchlosti čítania a článku o priemernej rýchlosti (pre slovenčinu chýba norma IReST).
// Stav — docs/growth/seo/l10n/STATUS_sk.md.

import type { LocaleContent } from "./index";
import { SK_TESTS } from "./sk-tests";
import { SK_GAMES } from "./sk-games";
import { SK_GAMES_2 } from "./sk-games-2";
import { SK_ARTICLES } from "./sk-articles";
import { SK_ARTICLES_2 } from "./sk-articles-2";

export const SK: LocaleContent = {
  tests: SK_TESTS,
  games: [...SK_GAMES, ...SK_GAMES_2],
  articles: [...SK_ARTICLES, ...SK_ARTICLES_2],
};
