// Набор — 21 страница: игры, которым не нужен амхарский контент внутри приложения (в приложении `am` ещё нет). Без анаграмм,
// «Ассоциаций» и «Чтения в зеркале»; без теста скорости чтения и статьи о средней скорости (нормы IReST нет). STATUS_am.md.
import type { LocaleContent } from "./index";
import { AM_TESTS } from "./am-tests";
import { AM_GAMES } from "./am-games";
import { AM_GAMES_2 } from "./am-games-2";
import { AM_ARTICLES } from "./am-articles";
import { AM_ARTICLES_2 } from "./am-articles-2";

export const AM: LocaleContent = {
  tests: AM_TESTS,
  games: [...AM_GAMES, ...AM_GAMES_2],
  articles: [...AM_ARTICLES, ...AM_ARTICLES_2],
};
