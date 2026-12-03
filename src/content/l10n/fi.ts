// Suomenkieliset sivut (fi.brainura.app). 03.12.2026: sama sivusto kuin en/…/nb, lisäksi lukunopeustesti
// ja artikkeli keskimääräisestä lukunopeudesta (suomella on IReST-normi 161 sanaa/min).
// Tila — docs/growth/seo/l10n/STATUS_fi.md (sovellusrepo). Listojen järjestys = korttien järjestys aihesivulla.

import type { LocaleContent } from "./index";
import { FI_TESTS } from "./fi-tests";
import { FI_GAMES } from "./fi-games";
import { FI_GAMES_2 } from "./fi-games-2";
import { FI_ARTICLES } from "./fi-articles";
import { FI_ARTICLES_2 } from "./fi-articles-2";

export const FI: LocaleContent = {
  tests: FI_TESTS,
  games: [...FI_GAMES, ...FI_GAMES_2],
  articles: [...FI_ARTICLES, ...FI_ARTICLES_2],
};
