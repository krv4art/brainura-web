// Azərbaycanca sayt versiyası (az.brainura.app). 18.12.2026, sahibin qərarı: digər dillərlə eyni səhifə dəsti
// (oxu sürəti testi və «orta oxu sürəti» məqaləsi olmadan — IReST-də Azərbaycan dili üçün norma yoxdur).
// Vəziyyət — docs/growth/seo/l10n/STATUS_az.md (tətbiq deposu). Massivlərdəki sıra = hablardakı kartların sırası (ən çox tələb əvvəl).

import type { LocaleContent } from "./index";
import { AZ_TESTS } from "./az-tests";
import { AZ_GAMES } from "./az-games";
import { AZ_GAMES_2 } from "./az-games-2";
import { AZ_ARTICLES } from "./az-articles";
import { AZ_ARTICLES_2 } from "./az-articles-2";

export const AZ: LocaleContent = {
  tests: AZ_TESTS,
  games: [...AZ_GAMES, ...AZ_GAMES_2],
  articles: [...AZ_ARTICLES, ...AZ_ARTICLES_2],
};
