// Webgunearen euskarazko bertsioa (eu.brainura.app), 27.12.2026: 24 orri, irakurketa-abiaduraren testik gabe (ez dago IReST araurik euskararako).
// Egoera — docs/growth/seo/l10n/STATUS_eu.md (aplikazioaren biltegia).
import type { LocaleContent } from "./index";
import { EU_TESTS } from "./eu-tests";
import { EU_GAMES } from "./eu-games";
import { EU_GAMES_2 } from "./eu-games-2";
import { EU_ARTICLES } from "./eu-articles";
import { EU_ARTICLES_2 } from "./eu-articles-2";

export const EU: LocaleContent = {
  tests: EU_TESTS,
  games: [...EU_GAMES, ...EU_GAMES_2],
  articles: [...EU_ARTICLES, ...EU_ARTICLES_2],
};
