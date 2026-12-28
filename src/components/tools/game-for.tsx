// Игра в браузере по слагу страницы игры (/games/<slug>) — для всех языков.
// Нет записи — у страницы только текст и кнопки «скачать».
// FULL — играть можно сколько угодно; TRIAL — проба с лимитом (trial-game.tsx).

import type { Locale } from "@/lib/i18n";
import { UI } from "@/lib/ui";
import { AnagramsGame } from "./anagrams-game";
import { CardMatchGame } from "./card-match-game";
import { MergeNumbersGame } from "./merge-numbers-game";
import { TrialGame } from "./trial-game";

export const PLAYABLE_GAMES = new Set([
  "card-match", "anagrams", "merge-numbers",
  "line-tracing", "bourdon-test", "mathmoji", "mirror-reading",
]);

export function GameFor({ slug, name, lang }: { slug: string; name: string; lang: Locale }) {
  switch (slug) {
    case "card-match":
      return <CardMatchGame lang={lang} />;
    case "anagrams":
      return <AnagramsGame lang={lang} />;
    case "merge-numbers":
      return <MergeNumbersGame lang={lang} />;
    case "line-tracing":
    case "bourdon-test":
    case "mathmoji":
    case "mirror-reading":
      return <TrialGame id={slug} lang={lang} appLabel={UI[lang].game.playIn(name)} />;
    default:
      return null;
  }
}
