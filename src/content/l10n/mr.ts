// मराठी (mr.brainura.app, 05.12.2026): 4 चाचण्या, 13 गेम, 5 लेख. STATUS_mr.md (ॲपची रिपॉझिटरी, docs/growth/seo/l10n/).
import type { LocaleContent } from "./index";
import { MR_TESTS } from "./mr-tests";
import { MR_GAMES } from "./mr-games";
import { MR_GAMES_2 } from "./mr-games-2";
import { MR_ARTICLES } from "./mr-articles";
import { MR_ARTICLES_2 } from "./mr-articles-2";

export const MR: LocaleContent = { tests: MR_TESTS, games: [...MR_GAMES, ...MR_GAMES_2], articles: [...MR_ARTICLES, ...MR_ARTICLES_2] };
