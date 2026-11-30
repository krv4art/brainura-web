// Versão em português do site (pt.brainura.app). 30.11.2026: o mesmo conjunto de páginas de en/ru/uk/de/es,
// variante brasileira como no app. Estado — docs/growth/seo/l10n/STATUS_pt.md (repo do app).
// Ordem nos arrays = ordem dos cartões nos hubs (maior demanda primeiro).

import type { LocaleContent } from "./index";
import { PT_TESTS } from "./pt-tests";
import { PT_GAMES } from "./pt-games";
import { PT_GAMES_2 } from "./pt-games-2";
import { PT_ARTICLES } from "./pt-articles";
import { PT_ARTICLES_2 } from "./pt-articles-2";

export const PT: LocaleContent = {
  tests: PT_TESTS,
  games: [...PT_GAMES, ...PT_GAMES_2],
  articles: [...PT_ARTICLES, ...PT_ARTICLES_2],
};
