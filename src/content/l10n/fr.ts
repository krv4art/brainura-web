// Version française du site (fr.brainura.app). 02.12.2026, décision du propriétaire : même ensemble de pages que
// en/ru/uk/de/es/pt/it, « clés en main ». État — docs/growth/seo/l10n/STATUS_fr.md (dépôt de l'appli).
// Ordre dans les tableaux = ordre des cartes dans les hubs (demande la plus forte d'abord).

import type { LocaleContent } from "./index";
import { FR_TESTS } from "./fr-tests";
import { FR_GAMES } from "./fr-games";
import { FR_GAMES_2 } from "./fr-games-2";
import { FR_ARTICLES } from "./fr-articles";
import { FR_ARTICLES_2 } from "./fr-articles-2";

export const FR: LocaleContent = {
  tests: FR_TESTS,
  games: [...FR_GAMES, ...FR_GAMES_2],
  articles: [...FR_ARTICLES, ...FR_ARTICLES_2],
};
