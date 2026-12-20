// Site version: hy.brainura.app (19.12.2026, owner decision: same page set as other languages, без теста скорости чтения
// и статьи о средней скорости — в IReST нет нормы для этого языка). Состояние — docs/growth/seo/l10n/STATUS_hy.md (репо приложения).
// Порядок в массивах = порядок карточек в хабах (больше спроса — раньше).

import type { LocaleContent } from "./index";
import { HY_TESTS } from "./hy-tests";
import { HY_GAMES } from "./hy-games";
import { HY_GAMES_2 } from "./hy-games-2";
import { HY_ARTICLES } from "./hy-articles";
import { HY_ARTICLES_2 } from "./hy-articles-2";

export const HY: LocaleContent = {
  tests: HY_TESTS,
  games: [...HY_GAMES, ...HY_GAMES_2],
  articles: [...HY_ARTICLES, ...HY_ARTICLES_2],
};
