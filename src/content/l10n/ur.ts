// اردو (ur.brainura.app، 05.12.2026): 4 ٹیسٹ، 13 گیمز، 5 مضامین۔ STATUS_ur.md (ایپ کی ریپو، docs/growth/seo/l10n/)۔
import type { LocaleContent } from "./index";
import { UR_TESTS } from "./ur-tests";
import { UR_GAMES } from "./ur-games";
import { UR_GAMES_2 } from "./ur-games-2";
import { UR_ARTICLES } from "./ur-articles";
import { UR_ARTICLES_2 } from "./ur-articles-2";

export const UR: LocaleContent = { tests: UR_TESTS, games: [...UR_GAMES, ...UR_GAMES_2], articles: [...UR_ARTICLES, ...UR_ARTICLES_2] };
