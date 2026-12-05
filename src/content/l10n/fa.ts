// نسخه‌ی فارسی سایت (fa.brainura.app)، 05.12.2026: 22 صفحه؛ بدون تست سرعت مطالعه (برای فارسی معیار IReST نیست)،
// بدون «جابه‌جایی حروف» و «خواندن آینه‌ای» (برای خط پیوسته در اپلیکیشن پنهان‌اند). وضعیت — docs/growth/seo/l10n/STATUS_fa.md.
import type { LocaleContent } from "./index";
import { FA_TESTS } from "./fa-tests";
import { FA_GAMES } from "./fa-games";
import { FA_GAMES_2 } from "./fa-games-2";
import { FA_ARTICLES } from "./fa-articles";
import { FA_ARTICLES_2 } from "./fa-articles-2";

export const FA: LocaleContent = {
  tests: FA_TESTS,
  games: [...FA_GAMES, ...FA_GAMES_2],
  articles: [...FA_ARTICLES, ...FA_ARTICLES_2],
};
