// Интерактив внутри статьи по id (блок `{ t: "widget" }` и поле `tool` статьи).
// Строки каждого виджета — в его словаре `Record<Locale, …>`: новый язык без перевода не соберётся.

import type { Locale } from "@/lib/i18n";
import { PomodoroTimer } from "./pomodoro-timer";
import { SelfEstimateQuiz } from "./self-estimate-quiz";

export type WidgetId = "pomodoro-timer" | "self-estimate-quiz";

export function WidgetFor({ id, lang }: { id: WidgetId; lang: Locale }) {
  switch (id) {
    case "pomodoro-timer":
      return <PomodoroTimer lang={lang} />;
    case "self-estimate-quiz":
      return <SelfEstimateQuiz lang={lang} />;
  }
}
