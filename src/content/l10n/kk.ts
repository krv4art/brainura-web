// Қазақша нұсқа (kk.brainura.app). 18.12.2026: беттер жиынтығы bg-дегідей,
// оқу жылдамдығы тесті мен орташа жылдамдық туралы мақаласыз (қазақ тілі үшін IReST нормасы жоқ).
// Күйі — docs/growth/seo/l10n/STATUS_kk.md.
import type { LocaleContent } from "./index";
import { KK_TESTS } from "./kk-tests";
import { KK_TESTS_2 } from "./kk-tests-2";
import { KK_GAMES } from "./kk-games";
import { KK_GAMES_2 } from "./kk-games-2";
import { KK_GAMES_3 } from "./kk-games-3";
import { KK_GAMES_4 } from "./kk-games-4";
import { KK_ARTICLES } from "./kk-articles";
import { KK_ARTICLES_2 } from "./kk-articles-2";
import { KK_ARTICLES_3 } from "./kk-articles-3";

export const KK: LocaleContent = {
  tests: [...KK_TESTS, ...KK_TESTS_2],
  games: [...KK_GAMES, ...KK_GAMES_2, ...KK_GAMES_3, ...KK_GAMES_4],
  articles: [...KK_ARTICLES, ...KK_ARTICLES_2, ...KK_ARTICLES_3],
};
