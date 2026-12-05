// Bersyon ng site sa Filipino (fil.brainura.app), 05.12.2026: 24 na page, walang reading speed test (walang IReST norm para sa Filipino).
// Status — docs/growth/seo/l10n/STATUS_fil.md.
import type { LocaleContent } from "./index";
import { FIL_TESTS } from "./fil-tests";
import { FIL_GAMES } from "./fil-games";
import { FIL_GAMES_2 } from "./fil-games-2";
import { FIL_ARTICLES } from "./fil-articles";
import { FIL_ARTICLES_2 } from "./fil-articles-2";

export const FIL: LocaleContent = {
  tests: FIL_TESTS,
  games: [...FIL_GAMES, ...FIL_GAMES_2],
  articles: [...FIL_ARTICLES, ...FIL_ARTICLES_2],
};
