// Türkçe site sürümü (tr.brainura.app). 02.12.2026, sahibin kararı: en/…/nl ile aynı sayfa seti.
// Durum — docs/growth/seo/l10n/STATUS_tr.md (uygulama deposu). Dizilerdeki sıra = hub'lardaki kartların sırası (en büyük talep önce).

import type { LocaleContent } from "./index";
import { TR_TESTS } from "./tr-tests";
import { TR_GAMES } from "./tr-games";
import { TR_GAMES_2 } from "./tr-games-2";
import { TR_ARTICLES } from "./tr-articles";
import { TR_ARTICLES_2 } from "./tr-articles-2";

export const TR: LocaleContent = {
  tests: TR_TESTS,
  games: [...TR_GAMES, ...TR_GAMES_2],
  articles: [...TR_ARTICLES, ...TR_ARTICLES_2],
};
