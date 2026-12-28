// Ретороманский, норма Rumantsch Grischun (rm.brainura.app). 27.12.2026, набор как у af: без теста скорости чтения и статьи
// о средней скорости (нормы IReST для rm нет) и без «чтения в зеркале» (текстов для чтения на rm нет).
// Статус и решения — docs/growth/seo/l10n/STATUS_rm.md (репо приложения). Порядок списков = порядок карточек в разделах.

import type { LocaleContent } from "./index";
import { RM_TESTS } from "./rm-tests";
import { RM_GAMES } from "./rm-games";
import { RM_GAMES_2 } from "./rm-games-2";
import { RM_ARTICLES } from "./rm-articles";
import { RM_ARTICLES_2 } from "./rm-articles-2";

export const RM: LocaleContent = {
  tests: RM_TESTS,
  games: [...RM_GAMES, ...RM_GAMES_2],
  articles: [...RM_ARTICLES, ...RM_ARTICLES_2],
};
