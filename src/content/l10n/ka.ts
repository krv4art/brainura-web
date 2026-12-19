// Site version: ka.brainura.app (19.12.2026, owner decision: same page set as other languages, без теста скорости чтения
// и статьи о средней скорости — в IReST нет нормы для этого языка). Состояние — docs/growth/seo/l10n/STATUS_ka.md (репо приложения).
// Порядок в массивах = порядок карточек в хабах (больше спроса — раньше).

import type { LocaleContent } from "./index";
import { KA_TESTS } from "./ka-tests";
import { KA_GAMES } from "./ka-games";
import { KA_GAMES_2 } from "./ka-games-2";
import { KA_ARTICLES } from "./ka-articles";
import { KA_ARTICLES_2 } from "./ka-articles-2";

export const KA: LocaleContent = {
  tests: KA_TESTS,
  games: [...KA_GAMES, ...KA_GAMES_2],
  articles: [...KA_ARTICLES, ...KA_ARTICLES_2],
};
