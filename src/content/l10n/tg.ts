// Версияи тоҷикии сайт (tg.brainura.app). 18.12.2026: маҷмӯаи саҳифаҳо мисли bg,
// бе тести суръати хониш ва мақола дар бораи суръати миёна (барои тоҷикӣ меъёри IReST нест).
// Ҳолат — docs/growth/seo/l10n/STATUS_tg.md.
import type { LocaleContent } from "./index";
import { TG_TESTS } from "./tg-tests";
import { TG_GAMES } from "./tg-games";
import { TG_GAMES_2 } from "./tg-games-2";
import { TG_ARTICLES } from "./tg-articles";
import { TG_ARTICLES_2 } from "./tg-articles-2";

export const TG: LocaleContent = { tests: TG_TESTS, games: [...TG_GAMES, ...TG_GAMES_2], articles: [...TG_ARTICLES, ...TG_ARTICLES_2] };
