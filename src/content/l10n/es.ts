// Versión en español del sitio (es.brainura.app). 30.11.2026: el mismo conjunto de páginas que en/ru/uk/de.
// Estado — docs/growth/seo/l10n/STATUS_es.md (repo de la app).
// Orden en los arrays = orden de las tarjetas en los hubs (más demanda primero).

import type { LocaleContent } from "./index";
import { ES_TESTS } from "./es-tests";
import { ES_GAMES } from "./es-games";
import { ES_GAMES_2 } from "./es-games-2";
import { ES_ARTICLES } from "./es-articles";
import { ES_ARTICLES_2 } from "./es-articles-2";

export const ES: LocaleContent = {
  tests: ES_TESTS,
  games: [...ES_GAMES, ...ES_GAMES_2],
  articles: [...ES_ARTICLES, ...ES_ARTICLES_2],
};
