// Eestikeelne saidi versioon (et.brainura.app), 04.12.2026: 24 lehte, ilma lugemiskiiruse testita (IReST-i normi eesti keelele pole).
// Staatus — docs/growth/seo/l10n/STATUS_et.md.
import type { LocaleContent } from "./index";
import { ET_TESTS } from "./et-tests";
import { ET_GAMES } from "./et-games";
import { ET_GAMES_2 } from "./et-games-2";
import { ET_ARTICLES } from "./et-articles";
import { ET_ARTICLES_2 } from "./et-articles-2";

export const ET: LocaleContent = {
  tests: ET_TESTS,
  games: [...ET_GAMES, ...ET_GAMES_2],
  articles: [...ET_ARTICLES, ...ET_ARTICLES_2],
};
