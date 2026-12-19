// Site version: sw.brainura.app (19.12.2026, owner decision: same page set as other languages, без теста скорости чтения
// и статьи о средней скорости — в IReST нет нормы для этого языка). Состояние — docs/growth/seo/l10n/STATUS_sw.md (репо приложения).
// Порядок в массивах = порядок карточек в хабах (больше спроса — раньше).

import type { LocaleContent } from "./index";
import { SW_TESTS } from "./sw-tests";
import { SW_GAMES } from "./sw-games";
import { SW_GAMES_2 } from "./sw-games-2";
import { SW_ARTICLES } from "./sw-articles";
import { SW_ARTICLES_2 } from "./sw-articles-2";

export const SW: LocaleContent = {
  tests: SW_TESTS,
  games: [...SW_GAMES, ...SW_GAMES_2],
  articles: [...SW_ARTICLES, ...SW_ARTICLES_2],
};
