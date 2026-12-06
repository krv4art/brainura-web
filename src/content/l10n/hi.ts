// हिन्दी (hi.brainura.app, 05.12.2026): 4 टेस्ट, 13 गेम, 5 लेख। STATUS_hi.md (ऐप की रिपॉज़िटरी, docs/growth/seo/l10n/)।
import type { LocaleContent } from "./index";
import { HI_TESTS } from "./hi-tests";
import { HI_GAMES } from "./hi-games";
import { HI_GAMES_2 } from "./hi-games-2";
import { HI_ARTICLES } from "./hi-articles";
import { HI_ARTICLES_2 } from "./hi-articles-2";

export const HI: LocaleContent = { tests: HI_TESTS, games: [...HI_GAMES, ...HI_GAMES_2], articles: [...HI_ARTICLES, ...HI_ARTICLES_2] };
