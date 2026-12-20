// Македонска верзија на сајтот (mk.brainura.app). 20.12.2026: сет страници како is (23),
// без тест за брзина на читање и статија за просечната брзина (за македонски нема норма IReST),
// без „Читање во огледало“ (игрите за читање во mk се скриени). Состојба — docs/growth/seo/l10n/STATUS_mk.md.
import type { LocaleContent } from "./index";
import { MK_TESTS } from "./mk-tests";
import { MK_GAMES } from "./mk-games";
import { MK_GAMES_2 } from "./mk-games-2";
import { MK_ARTICLES } from "./mk-articles";
import { MK_ARTICLES_2 } from "./mk-articles-2";

export const MK: LocaleContent = { tests: MK_TESTS, games: [...MK_GAMES, ...MK_GAMES_2], articles: [...MK_ARTICLES, ...MK_ARTICLES_2] };
