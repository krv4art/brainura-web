// Интерактив внутри статьи по id (блок `{ t: "widget" }` и поле `tool` статьи).
// Строки старых виджетов — в их словарях `Record<Locale, …>`; у статей пачки 2 строки лежат рядом
// с текстом статьи (src/content/batch2/<код>.ts) и передаются отсюда — в браузер уходит один язык.

import type { Locale } from "@/lib/i18n";
import { unitTemplate } from "@/lib/units";
import { BATCH2 } from "@/content/batch2";
import { LOCALES } from "@/lib/i18n";
import { Abacus } from "./abacus";
import { AimTest } from "./aim-test";
import { AreaMultiply } from "./area-multiply";
import { BallCount } from "./ball-count";
import { BirthdayOdds } from "./birthday-odds";
import { BlindSpot } from "./blind-spot";
import { CoinStreaks } from "./coin-streaks";
import { AllCubeNets, CubeNets } from "./cube-nets";
import { DualNBack } from "./dual-n-back";
import { KillerCombos } from "./killer-combos";
import { HanoiTower } from "./hanoi-tower";
import { KnightsTour } from "./knights-tour";
import { LightsOut } from "./lights-out";
import { MemoryTest } from "./memory-test";
import { MentalMath } from "./mental-math";
import { MinesMini } from "./mines-mini";
import { PentominoBoard, PentominoSet } from "./pentomino-board";
import { PlaneArmor } from "./plane-armor";
import { QueensBoard } from "./queens-board";
import { SolidNets } from "./solid-nets";
import { TimesTables } from "./times-tables";
import { WasonCards } from "./wason-cards";
import { WeekdayTrainer } from "./weekday-trainer";
import { weekdayData } from "./weekday-data";
import { WingFinder } from "./wing-finder";
import { DotFlash } from "./dot-flash";
import { FlickerScene } from "./flicker-scene";
import { KimsTray } from "./kims-tray";
import { Matchsticks } from "./matchsticks";
import { NeckerCube } from "./necker-cube";
import { PairsMoves } from "./pairs-moves";
import { RootLine } from "./root-line";
import { SudokuSteps } from "./sudoku-steps";
import { ThousandPeople } from "./thousand-people";
import { TicTacToe } from "./tic-tac-toe";
import { MagicSquare } from "./magic-square";
import { MatrixQuiz } from "./matrix-quiz";
import { NineDots } from "./nine-dots";
import { RulerDrop } from "./ruler-drop";
import { SevenCheck } from "./seven-check";
import { StartLights } from "./start-lights";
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
  | "memory-grid" | "merge-numbers" | "cube-nets" | "all-cube-nets" | "mental-math" | "pi-trainer" | "shikaku-mini"
  | "mines-mini" | "dual-n-back" | "blind-spot" | "killer-combos" | "weekday" | "lights-out" | "queens" | "wason" | "aim"
  | "xy-wing" | "x-wing" | "solid-nets" | "times-tables" | "coin-streaks" | "birthday" | "ball-count" | "pentomino" | "pentomino-set" | "abacus" | "plane-armor"
  | "flicker" | "thousand-people" | "root-line" | "necker-cube" | "matchsticks" | "tic-tac-toe" | "sudoku-steps" | "kims-tray" | "pairs-moves" | "dot-flash"
  | "area-multiply" | "knights-tour" | "hanoi" | "magic-square" | "matrix-quiz" | "nine-dots" | "ruler-drop" | "seven-check" | "start-lights";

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
    case "mines-mini":
      return <MinesMini start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "dual-n-back":
      return <DualNBack start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "blind-spot":
      return <BlindSpot />;
    case "killer-combos":
      return <KillerCombos />;
    case "weekday":
      return <WeekdayTrainer data={weekdayData(lang, LOCALES[lang].dateLocale)} start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "lights-out":
      return <LightsOut />;
    case "queens":
      return <QueensBoard />;
    case "wason":
      return <WasonCards again={BATCH2[lang]!.swap.tool.again} />;
    case "aim":
      return <AimTest start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} ms={unitTemplate(lang, "millisecond")} />;
    case "xy-wing":
      return <WingFinder kind="xy" />;
    case "x-wing":
      return <WingFinder kind="x" />;
    case "solid-nets":
      return <SolidNets start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "times-tables": {
      const t = BATCH2[lang]!.swap.tool;
      return <TimesTables start={t.start} again={t.again} errors={t.errors} sec={unitTemplate(lang, "second")} />;
    }
    case "coin-streaks":
      return <CoinStreaks />;
    case "birthday":
      return <BirthdayOdds />;
    case "ball-count":
      return <BallCount start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "pentomino":
      return <PentominoBoard />;
    case "pentomino-set":
      return <PentominoSet />;
    case "abacus":
      return <Abacus />;
    case "plane-armor":
      return <PlaneArmor />;
    case "flicker":
      return <FlickerScene start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} sec={unitTemplate(lang, "second")} />;
    case "thousand-people":
      return <ThousandPeople />;
    case "root-line":
      return <RootLine start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} locale={LOCALES[lang].dateLocale} />;
    case "necker-cube":
      return <NeckerCube start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "matchsticks":
      return <Matchsticks />;
    case "tic-tac-toe":
      return <TicTacToe />;
    case "sudoku-steps":
      return <SudokuSteps />;
    case "kims-tray":
      return <KimsTray start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "pairs-moves":
      return <PairsMoves start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "dot-flash":
      return <DotFlash start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "hanoi":
      return <HanoiTower />;
    case "knights-tour":
      return <KnightsTour />;
    case "area-multiply":
      return <AreaMultiply />;
    case "magic-square":
      return <MagicSquare />;
    case "matrix-quiz":
      return <MatrixQuiz start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} />;
    case "nine-dots":
      return <NineDots />;
    case "ruler-drop":
      return <RulerDrop unitMs={unitTemplate(lang, "millisecond")} />;
    case "seven-check":
      return <SevenCheck />;
    case "start-lights":
      return <StartLights start={BATCH2[lang]!.swap.tool.start} again={BATCH2[lang]!.swap.tool.again} unitMs={unitTemplate(lang, "millisecond")} />;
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
