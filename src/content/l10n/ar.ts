// الموقع بالعربية (ar.brainura.app). 05.12.2026: أول نسخة من اليمين إلى اليسار. المجموعة نفسها كما في en/…/ms، مع اختبار
// سرعة القراءة (معيار IReST للعربية 138)، ودون «أحاجي الحروف» و«القراءة المعكوسة» (مخفيتان في التطبيق للكتابة المتصلة).
// الحالة — docs/growth/seo/l10n/STATUS_ar.md (مستودع التطبيق). ترتيب القوائم = ترتيب البطاقات في صفحة القسم.

import type { LocaleContent } from "./index";
import { AR_TESTS } from "./ar-tests";
import { AR_GAMES } from "./ar-games";
import { AR_GAMES_2 } from "./ar-games-2";
import { AR_ARTICLES } from "./ar-articles";
import { AR_ARTICLES_2 } from "./ar-articles-2";

export const AR: LocaleContent = {
  tests: AR_TESTS,
  games: [...AR_GAMES, ...AR_GAMES_2],
  articles: [...AR_ARTICLES, ...AR_ARTICLES_2],
};
