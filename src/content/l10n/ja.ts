// 日本語版サイト（ja.brainura.app）。2026-12-02、オーナーの決定：en/…/nl と同じページ群から、
// 日本語に基準値やアプリのゲームがないもの（読書速度テスト、平均読書速度の記事、アナグラム、鏡文字読み）を除いたもの。
// ステータス — docs/growth/seo/l10n/STATUS_ja.md（アプリのリポジトリ）。配列の順番＝ハブのカードの順番（需要の大きい順）。

import type { LocaleContent } from "./index";
import { JA_TESTS } from "./ja-tests";
import { JA_GAMES } from "./ja-games";
import { JA_GAMES_2 } from "./ja-games-2";
import { JA_ARTICLES } from "./ja-articles";
import { JA_ARTICLES_2 } from "./ja-articles-2";

export const JA: LocaleContent = {
  tests: JA_TESTS,
  games: [...JA_GAMES, ...JA_GAMES_2],
  articles: [...JA_ARTICLES, ...JA_ARTICLES_2],
};
