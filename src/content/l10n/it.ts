// Versione italiana del sito (it.brainura.app). 30.11.2026, decisione del titolare: stesso set di pagine di
// en/ru/uk/de, «chiavi in mano». Stato — docs/growth/seo/l10n/STATUS_it.md (repo dell'app).
// Ordine negli array = ordine delle schede negli hub (domanda maggiore prima).

import type { LocaleContent } from "./index";
import { IT_TESTS } from "./it-tests";
import { IT_GAMES } from "./it-games";
import { IT_GAMES_2 } from "./it-games-2";
import { IT_ARTICLES } from "./it-articles";
import { IT_ARTICLES_2 } from "./it-articles-2";

export const IT: LocaleContent = {
  tests: IT_TESTS,
  games: [...IT_GAMES, ...IT_GAMES_2],
  articles: [...IT_ARTICLES, ...IT_ARTICLES_2],
};
