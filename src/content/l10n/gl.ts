// Galego (gl.brainura.app), 27.12.2026: 4 tests, 15 xogos, 5 artigos. Sen test de velocidade lectora nin artigo de
// velocidade media: non hai norma IReST para o galego (a castelá, 218, non se traslada). STATUS_gl.md no repo da app.
import type { LocaleContent } from "./index";
import { GL_TESTS } from "./gl-tests";
import { GL_GAMES } from "./gl-games";
import { GL_GAMES_2 } from "./gl-games-2";
import { GL_ARTICLES } from "./gl-articles";
import { GL_ARTICLES_2 } from "./gl-articles-2";

export const GL: LocaleContent = {
  tests: GL_TESTS,
  games: [...GL_GAMES, ...GL_GAMES_2],
  articles: [...GL_ARTICLES, ...GL_ARTICLES_2],
};
