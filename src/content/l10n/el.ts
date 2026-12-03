// Η ελληνική έκδοση του ιστότοπου (el.brainura.app). 03.12.2026, απόφαση του ιδιοκτήτη: οι ίδιες σελίδες με en/…/hu,
// χωρίς τεστ ταχύτητας ανάγνωσης και χωρίς το άρθρο για τη μέση ταχύτητα ανάγνωσης (για τα ελληνικά δεν υπάρχει νόρμα IReST).
// Κατάσταση — docs/growth/seo/l10n/STATUS_el.md (αποθετήριο της εφαρμογής). Η σειρά των λιστών = η σειρά των καρτών στις σελίδες-κόμβους.

import type { LocaleContent } from "./index";
import { EL_TESTS } from "./el-tests";
import { EL_GAMES } from "./el-games";
import { EL_GAMES_2 } from "./el-games-2";
import { EL_ARTICLES } from "./el-articles";
import { EL_ARTICLES_2 } from "./el-articles-2";

export const EL: LocaleContent = {
  tests: EL_TESTS,
  games: [...EL_GAMES, ...EL_GAMES_2],
  articles: [...EL_ARTICLES, ...EL_ARTICLES_2],
};
