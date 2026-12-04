// Српска верзија сајта (sr.brainura.app). 04.12.2026: скуп страница као bg,
// без теста брзине читања и чланка о просечној брзини (за српски нема норме IReST). Ћирилица, као у апликацији.
// Стање — docs/growth/seo/l10n/STATUS_sr.md.
import type { LocaleContent } from "./index";
import { SR_TESTS } from "./sr-tests";
import { SR_GAMES } from "./sr-games";
import { SR_GAMES_2 } from "./sr-games-2";
import { SR_ARTICLES } from "./sr-articles";
import { SR_ARTICLES_2 } from "./sr-articles-2";

export const SR: LocaleContent = { tests: SR_TESTS, games: [...SR_GAMES, ...SR_GAMES_2], articles: [...SR_ARTICLES, ...SR_ARTICLES_2] };
