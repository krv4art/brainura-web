// גרסת האתר בעברית (he.brainura.app), 05.12.2026: 26 דפים, כולל מבחן מהירות קריאה (IReST he 187), אנגרמות וכתב ראי.
// סטטוס — docs/growth/seo/l10n/STATUS_he.md.
import type { LocaleContent } from "./index";
import { HE_TESTS } from "./he-tests";
import { HE_GAMES } from "./he-games";
import { HE_GAMES_2 } from "./he-games-2";
import { HE_ARTICLES } from "./he-articles";
import { HE_ARTICLES_2 } from "./he-articles-2";

export const HE: LocaleContent = {
  tests: HE_TESTS,
  games: [...HE_GAMES, ...HE_GAMES_2],
  articles: [...HE_ARTICLES, ...HE_ARTICLES_2],
};
