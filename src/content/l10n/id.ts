// Situs bahasa Indonesia (id.brainura.app). 03.12.2026, keputusan pemilik: halaman yang sama seperti en/…/el,
// tanpa tes kecepatan membaca dan tanpa artikel kecepatan membaca rata-rata (untuk bahasa Indonesia tidak ada norma IReST).
// Status — docs/growth/seo/l10n/STATUS_id.md (repositori aplikasi). Urutan daftar = urutan kartu di halaman hub.

import type { LocaleContent } from "./index";
import { ID_TESTS } from "./id-tests";
import { ID_GAMES } from "./id-games";
import { ID_GAMES_2 } from "./id-games-2";
import { ID_ARTICLES } from "./id-articles";
import { ID_ARTICLES_2 } from "./id-articles-2";

export const ID: LocaleContent = {
  tests: ID_TESTS,
  games: [...ID_GAMES, ...ID_GAMES_2],
  articles: [...ID_ARTICLES, ...ID_ARTICLES_2],
};
