// Интерактив внутри статьи по id (блок `{ t: "widget" }` и поле `tool` статьи).
// Строки старых виджетов — в их словарях `Record<Locale, …>`; у статей пачки 2 строки лежат рядом
// с текстом статьи (src/content/batch2/<код>.ts) и передаются отсюда — в браузер уходит один язык.

import type { Locale } from "@/lib/i18n";
import { unitTemplate } from "@/lib/units";
import { BATCH2 } from "@/content/batch2";
import { AllCubeNets, CubeNets } from "./cube-nets";
import { MemoryTest } from "./memory-test";
import { MentalMath } from "./mental-math";
import { MergeNumbersGame } from "./merge-numbers-game";
import { PageCalculator } from "./page-calculator";
import { PiTrainer } from "./pi-trainer";
import { PomodoroTimer } from "./pomodoro-timer";
import { ReactionTimeTest } from "./reaction-time-test";
import { SelfEstimateQuiz } from "./self-estimate-quiz";
import { ShikakuMini } from "./shikaku-mini";
import { TaskSwitchTest } from "./task-switch-test";

export type WidgetId = "pomodoro-timer" | "self-estimate-quiz" | "page-calculator" | "reaction-time" | "digit-span" | "task-switching"
  // Инструменты запаса статей (src/content/stock): без своих слов, «Начать / Ещё раз / Ошибки» — из batch2.
  | "memory-grid" | "merge-numbers" | "cube-nets" | "all-cube-nets" | "mental-math" | "pi-trainer" | "shikaku-mini";

export function WidgetFor({ id, lang }: { id: WidgetId; lang: Locale }) {
  switch (id) {
    case "pomodoro-timer":
      return <PomodoroTimer lang={lang} />;
    case "self-estimate-quiz":
      return <SelfEstimateQuiz lang={lang} />;
    case "reaction-time":
      return <ReactionTimeTest lang={lang} />;
    case "digit-span":
      return <MemoryTest lang={lang} />;
    case "memory-grid":
      return <MemoryTest lang={lang} initial="grid" />;
    case "merge-numbers":
      return <MergeNumbersGame lang={lang} />;
    case "cube-nets":
      return <CubeNets start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "all-cube-nets":
      return <AllCubeNets />;
    case "mental-math": {
      const t = BATCH2[lang]!.swap.tool;
      return <MentalMath start={t.start} again={t.again} errors={t.errors} sec={unitTemplate(lang, "second")} />;
    }
    case "pi-trainer":
      return <PiTrainer again={BATCH2[lang]!.swap.tool.again} />;
    case "shikaku-mini":
      return <ShikakuMini />;
    case "page-calculator":
      return (
        <PageCalculator
          text={BATCH2[lang]!.read.calc}
          units={{ h1: unitTemplate(lang, "hour", true), h: unitTemplate(lang, "hour"), m: unitTemplate(lang, "minute"), s: unitTemplate(lang, "second") }}
        />
      );
    case "task-switching":
      return <TaskSwitchTest text={BATCH2[lang]!.swap.tool} ms={unitTemplate(lang, "millisecond")} />;
  }
}
