// Кыргызча версия (ky.brainura.app). 17.12.2026: барактардын топтому bg сыяктуу,
// окуу ылдамдыгынын тести жана орточо окуу ылдамдыгы тууралуу макала жок (кыргыз тили үчүн IReST нормасы жок).
// Абалы — docs/growth/seo/l10n/STATUS_ky.md.
import type { LocaleContent } from "./index";
import { KY_TESTS } from "./ky-tests";
import { KY_GAMES } from "./ky-games";
import { KY_GAMES_2 } from "./ky-games-2";
import { KY_ARTICLES } from "./ky-articles";
import { KY_ARTICLES_2 } from "./ky-articles-2";

export const KY: LocaleContent = { tests: KY_TESTS, games: [...KY_GAMES, ...KY_GAMES_2], articles: [...KY_ARTICLES, ...KY_ARTICLES_2] };
