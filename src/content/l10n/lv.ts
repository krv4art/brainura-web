// Latviešu vietnes versija (lv.brainura.app), 04.12.2026: 24 lapas, bez lasīšanas ātruma testa (IReST normas latviešu valodai nav).
// Statuss — docs/growth/seo/l10n/STATUS_lv.md.
import type { LocaleContent } from "./index";
import { LV_TESTS } from "./lv-tests";
import { LV_GAMES } from "./lv-games";
import { LV_GAMES_2 } from "./lv-games-2";
import { LV_ARTICLES } from "./lv-articles";
import { LV_ARTICLES_2 } from "./lv-articles-2";

export const LV: LocaleContent = {
  tests: LV_TESTS,
  games: [...LV_GAMES, ...LV_GAMES_2],
  articles: [...LV_ARTICLES, ...LV_ARTICLES_2],
};
