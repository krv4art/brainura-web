// Deutsche Version der Website (de.brainura.app). 29.11.2026, Entscheidung des Inhabers: derselbe Seitensatz wie
// en/ru/uk, „schlüsselfertig“. Status — docs/growth/seo/l10n/STATUS_de.md (App-Repo).
// Reihenfolge in den Arrays = Reihenfolge der Karten in den Hubs (größere Nachfrage zuerst).

import type { LocaleContent } from "./index";
import { DE_TESTS } from "./de-tests";
import { DE_GAMES } from "./de-games";
import { DE_GAMES_2 } from "./de-games-2";
import { DE_ARTICLES } from "./de-articles";
import { DE_ARTICLES_2 } from "./de-articles-2";

export const DE: LocaleContent = {
  tests: DE_TESTS,
  games: [...DE_GAMES, ...DE_GAMES_2],
  articles: [...DE_ARTICLES, ...DE_ARTICLES_2],
};
