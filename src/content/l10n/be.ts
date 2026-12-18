// Беларуская версія сайта (be.brainura.app). 18.12.2026: набор старонак як у sr/bg,
// без тэсту хуткасці чытання і артыкула пра сярэднюю хуткасць (для беларускай няма нормы IReST). Кірыліца, «ты», як у праграме.
// Стан — docs/growth/seo/l10n/STATUS_be.md.
import type { LocaleContent } from "./index";
import { BE_TESTS } from "./be-tests";
import { BE_GAMES } from "./be-games";
import { BE_GAMES_2 } from "./be-games-2";
import { BE_ARTICLES } from "./be-articles";
import { BE_ARTICLES_2 } from "./be-articles-2";

export const BE: LocaleContent = { tests: BE_TESTS, games: [...BE_GAMES, ...BE_GAMES_2], articles: [...BE_ARTICLES, ...BE_ARTICLES_2] };
