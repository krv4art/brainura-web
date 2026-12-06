// বাংলা (bn.brainura.app, 06.12.2026): 4টি টেস্ট, 13টি গেম, 5টি প্রবন্ধ। STATUS_bn.md (অ্যাপের রিপোজিটরি, docs/growth/seo/l10n/)।
import type { LocaleContent } from "./index";
import { BN_TESTS } from "./bn-tests";
import { BN_GAMES } from "./bn-games";
import { BN_GAMES_2 } from "./bn-games-2";
import { BN_ARTICLES } from "./bn-articles";
import { BN_ARTICLES_2 } from "./bn-articles-2";

export const BN: LocaleContent = { tests: BN_TESTS, games: [...BN_GAMES, ...BN_GAMES_2], articles: [...BN_ARTICLES, ...BN_ARTICLES_2] };
