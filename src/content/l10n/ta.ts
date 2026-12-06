// தமிழ் (ta.brainura.app, 06.12.2026): 4 சோதனைகள், 13 விளையாட்டுகள், 5 கட்டுரைகள். STATUS_ta.md (செயலியின் களஞ்சியம், docs/growth/seo/l10n/).
import type { LocaleContent } from "./index";
import { TA_TESTS } from "./ta-tests";
import { TA_GAMES } from "./ta-games";
import { TA_GAMES_2 } from "./ta-games-2";
import { TA_ARTICLES } from "./ta-articles";
import { TA_ARTICLES_2 } from "./ta-articles-2";

export const TA: LocaleContent = { tests: TA_TESTS, games: [...TA_GAMES, ...TA_GAMES_2], articles: [...TA_ARTICLES, ...TA_ARTICLES_2] };
