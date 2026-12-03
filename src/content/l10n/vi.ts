// Trang tiếng Việt (vi.brainura.app). 03.12.2026, quyết định của chủ dự án: cùng bộ trang với en/…/id,
// không có test tốc độ đọc và bài tốc độ đọc trung bình (tiếng Việt không có chuẩn IReST).
// Trạng thái — docs/growth/seo/l10n/STATUS_vi.md (kho mã ứng dụng). Thứ tự danh sách = thứ tự thẻ trên trang chủ đề.

import type { LocaleContent } from "./index";
import { VI_TESTS } from "./vi-tests";
import { VI_GAMES } from "./vi-games";
import { VI_GAMES_2 } from "./vi-games-2";
import { VI_ARTICLES } from "./vi-articles";
import { VI_ARTICLES_2 } from "./vi-articles-2";

export const VI: LocaleContent = {
  tests: VI_TESTS,
  games: [...VI_GAMES, ...VI_GAMES_2],
  articles: [...VI_ARTICLES, ...VI_ARTICLES_2],
};
