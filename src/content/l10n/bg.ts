// Българска версия на сайта (bg.brainura.app). 04.12.2026: наборът страници като hr,
// без тест за скорост на четене и статия за средната скорост (за български няма норма IReST).
// Състояние — docs/growth/seo/l10n/STATUS_bg.md.
import type { LocaleContent } from "./index";
import { BG_TESTS } from "./bg-tests";
import { BG_GAMES } from "./bg-games";
import { BG_GAMES_2 } from "./bg-games-2";
import { BG_ARTICLES } from "./bg-articles";
import { BG_ARTICLES_2 } from "./bg-articles-2";

export const BG: LocaleContent = { tests: BG_TESTS, games: [...BG_GAMES, ...BG_GAMES_2], articles: [...BG_ARTICLES, ...BG_ARTICLES_2] };
