// A webhely magyar változata (hu.brainura.app). 03.12.2026, a tulajdonos döntése: ugyanazok az oldalak, mint en/…/ro,
// olvasási sebesség teszt és az átlagos olvasási sebességről szóló cikk nélkül (a magyarra nincs IReST-norma).
// Állapot — docs/growth/seo/l10n/STATUS_hu.md (az alkalmazás repója). A listák sorrendje = a kártyák sorrendje a gyűjtőoldalakon.

import type { LocaleContent } from "./index";
import { HU_TESTS } from "./hu-tests";
import { HU_GAMES } from "./hu-games";
import { HU_GAMES_2 } from "./hu-games-2";
import { HU_ARTICLES } from "./hu-articles";
import { HU_ARTICLES_2 } from "./hu-articles-2";

export const HU: LocaleContent = {
  tests: HU_TESTS,
  games: [...HU_GAMES, ...HU_GAMES_2],
  articles: [...HU_ARTICLES, ...HU_ARTICLES_2],
};
