// नेपाली (ne.brainura.app, 06.12.2026): 4 परीक्षण, 13 गेम, 5 लेख। STATUS_ne.md (एपको रिपोजिटरी, docs/growth/seo/l10n/)।
import type { LocaleContent } from "./index";
import { NE_TESTS } from "./ne-tests";
import { NE_GAMES } from "./ne-games";
import { NE_GAMES_2 } from "./ne-games-2";
import { NE_ARTICLES } from "./ne-articles";
import { NE_ARTICLES_2 } from "./ne-articles-2";

export const NE: LocaleContent = { tests: NE_TESTS, games: [...NE_GAMES, ...NE_GAMES_2], articles: [...NE_ARTICLES, ...NE_ARTICLES_2] };
