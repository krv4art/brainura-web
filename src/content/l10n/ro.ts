// Versiunea în română a site-ului (ro.brainura.app). 02.12.2026, decizia proprietarului: aceleași pagini ca en/…/sv,
// fără testul de viteză a citirii și articolul despre viteza medie de citire (nu există normă IReST pentru română).
// Status — docs/growth/seo/l10n/STATUS_ro.md (repo-ul aplicației). Ordinea din liste = ordinea cardurilor din hub-uri.

import type { LocaleContent } from "./index";
import { RO_TESTS } from "./ro-tests";
import { RO_GAMES } from "./ro-games";
import { RO_GAMES_2 } from "./ro-games-2";
import { RO_ARTICLES } from "./ro-articles";
import { RO_ARTICLES_2 } from "./ro-articles-2";

export const RO: LocaleContent = {
  tests: RO_TESTS,
  games: [...RO_GAMES, ...RO_GAMES_2],
  articles: [...RO_ARTICLES, ...RO_ARTICLES_2],
};
