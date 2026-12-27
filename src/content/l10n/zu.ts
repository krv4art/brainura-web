// Страницы на isiZulu (zu.brainura.app), 27.12.2026: 23 страницы, набор как у af. Нет теста скорости чтения и статьи о средней скорости
// (нормы IReST для зулу нет) и «зеркального чтения» (текстов на зулу нет). 🔒 В приложении языка zu нет — зулу в приложении не обещаем.
// Статус — docs/growth/seo/l10n/STATUS_zu.md (репо приложения). Порядок в списках = порядок карточек в хабах.

import type { LocaleContent } from "./index";
import { ZU_TESTS } from "./zu-tests";
import { ZU_GAMES } from "./zu-games";
import { ZU_GAMES_2 } from "./zu-games-2";
import { ZU_ARTICLES } from "./zu-articles";
import { ZU_ARTICLES_2 } from "./zu-articles-2";

export const ZU: LocaleContent = {
  tests: ZU_TESTS,
  games: [...ZU_GAMES, ...ZU_GAMES_2],
  articles: [...ZU_ARTICLES, ...ZU_ARTICLES_2],
};
