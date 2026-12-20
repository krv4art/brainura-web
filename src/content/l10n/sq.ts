// Versioni shqip i faqes (sq.brainura.app). 20.12.2026, vendim i pronarit: i njëjti grup faqesh si gjuhët e tjera
// (pa testin e shpejtësisë së leximit dhe pa artikullin «shpejtësia mesatare e leximit» — IReST nuk ka normë për shqipen;
// pa «Lexim në pasqyrë» — lojërat e leximit janë të fshehura në aplikacion për shqipen).
// Gjendja — docs/growth/seo/l10n/STATUS_sq.md (depoja e aplikacionit). Radha në vargje = radha e kartave në hube.

import type { LocaleContent } from "./index";
import { SQ_TESTS } from "./sq-tests";
import { SQ_GAMES } from "./sq-games";
import { SQ_GAMES_2 } from "./sq-games-2";
import { SQ_ARTICLES } from "./sq-articles";
import { SQ_ARTICLES_2 } from "./sq-articles-2";

export const SQ: LocaleContent = {
  tests: SQ_TESTS,
  games: [...SQ_GAMES, ...SQ_GAMES_2],
  articles: [...SQ_ARTICLES, ...SQ_ARTICLES_2],
};
