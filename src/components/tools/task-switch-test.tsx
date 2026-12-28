"use client";

// Тест переключения задач (cued task switching): знак сверху велит смотреть на цвет или на форму,
// ответ — одна из двух кнопок. Цена переключения = среднее время после смены правила − среднее
// время, когда правило то же (Rogers & Monsell, 1995; Monsell, 2003). Первый ответ, ошибки и ответ
// сразу после ошибки в средние не входят. Кнопки: левая — синий/круг, правая — оранжевый/квадрат.

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { SwitchText } from "@/content/batch2/types";

const TRIALS = 33;
const BLUE = "#2563EB";
const ORANGE = "#F97316";

interface Trial {
  rule: "color" | "shape";
  blue: boolean;
  circle: boolean;
  isSwitch: boolean;
}
interface Answer {
  ms: number;
  ok: boolean;
  isSwitch: boolean;
}

/** 16 смен и 16 повторов в случайном порядке: поровну, чтобы средние были сравнимы. */
function makeTrials(): Trial[] {
  const flags = Array.from({ length: TRIALS - 1 }, (_, i) => i % 2 === 0);
  for (let i = flags.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flags[i], flags[j]] = [flags[j], flags[i]];
  }
  let rule: Trial["rule"] = Math.random() < 0.5 ? "color" : "shape";
  const coin = () => Math.random() < 0.5;
  const out: Trial[] = [{ rule, blue: coin(), circle: coin(), isSwitch: false }];
  for (const isSwitch of flags) {
    if (isSwitch) rule = rule === "color" ? "shape" : "color";
    out.push({ rule, blue: coin(), circle: coin(), isSwitch });
  }
  return out;
}

const mean = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);

function Shape({ circle, color, size }: { circle: boolean; color: string; size: number }) {
  return <span className="inline-block" style={{ width: size, height: size, background: color, borderRadius: circle ? "50%" : size / 8 }} />;
}

export function TaskSwitchTest({ text: t, ms }: { text: SwitchText; ms: string }) {
  const [phase, setPhase] = useState<"idle" | "play" | "done">("idle");
  const [trials, setTrials] = useState<Trial[]>([{ rule: "color", blue: true, circle: false, isSwitch: false }]);
  const [n, setN] = useState(0);
  const [gap, setGap] = useState(false);
  const [wrong, setWrong] = useState(false);
  const answers = useRef<Answer[]>([]);
  const shownAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // Отсчёт — с кадра, на котором фигура появилась.
  useEffect(() => {
    if (phase !== "play" || gap) return;
    const id = requestAnimationFrame(() => { shownAt.current = performance.now(); });
    return () => cancelAnimationFrame(id);
  }, [phase, gap, n]);

  const start = () => {
    answers.current = [];
    setTrials(makeTrials());
    setN(0);
    setWrong(false);
    setGap(true);
    setPhase("play");
    timer.current = setTimeout(() => setGap(false), 700);
  };

  const answer = useCallback((left: boolean) => {
    if (phase !== "play" || gap) return;
    const x = trials[n];
    const ok = (x.rule === "color" ? x.blue : x.circle) === left;
    answers.current.push({ ms: performance.now() - shownAt.current, ok, isSwitch: x.isSwitch });
    setWrong(!ok);
    setGap(true);
    timer.current = setTimeout(() => {
      setWrong(false);
      setGap(false);
      if (n + 1 < trials.length) setN(n + 1);
      else setPhase("done");
    }, ok ? 350 : 700);
  }, [phase, gap, trials, n]);

  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault();
      answer(e.key === "ArrowLeft");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, answer]);

  const x = trials[n];
  const good = answers.current.filter((a, i, all) => i > 0 && a.ok && all[i - 1].ok && a.ms < 5000);
  const repeat = mean(good.filter((a) => !a.isSwitch).map((a) => a.ms));
  const switched = mean(good.filter((a) => a.isSwitch).map((a) => a.ms));
  const errors = answers.current.filter((a) => !a.ok).length;
  const fmt = (v: number) => ms.replace("{n}", String(v));

  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-5 shadow-inner sm:p-7">
      {phase !== "done" && <p className="text-center text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">{t.intro}</p>}
      {phase === "done" ? (
        <div className="text-center">
          <p className="text-sm font-semibold text-[var(--color-text-secondary)]">{t.cost}</p>
          <p className="text-gradient mt-1 py-1 text-5xl leading-normal font-black tabular-nums">{fmt(switched - repeat)}</p>
          <dl className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-2">
            {([[t.repeat, fmt(repeat)], [t.switch, fmt(switched)], [t.errors, String(errors)]] as const).map(([k, v]) => (
              <div key={k} className="flex flex-col-reverse justify-end rounded-2xl bg-white p-3 shadow-sm">
                <dt className="mt-1 text-xs text-[var(--color-text-secondary)]">{k}</dt>
                <dd className="text-lg font-extrabold tabular-nums text-[var(--color-text)]">{v}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={start} className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-3 font-bold text-[var(--color-text)]">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.again}
          </button>
        </div>
      ) : (
        <div className="relative mt-4" dir="ltr">
          <div className={phase === "idle" ? "select-none blur-[4px]" : ""} inert={phase === "idle"}>
            <div className="mx-auto h-1.5 max-w-xs overflow-hidden rounded-full bg-white">
              <div className="h-full bg-[var(--color-primary)] transition-all" style={{ width: `${(n / TRIALS) * 100}%` }} />
            </div>
            <div className={`mx-auto mt-4 flex h-48 max-w-xs flex-col items-center justify-center gap-5 rounded-2xl border-2 bg-white ${wrong ? "border-[#D64545]" : "border-transparent"}`}>
              {!gap && (
                <>
                  <span className="text-3xl leading-none" aria-hidden="true">{x.rule === "color" ? "🎨" : "●■"}</span>
                  <Shape circle={x.circle} color={x.blue ? BLUE : ORANGE} size={84} />
                </>
              )}
              {gap && wrong && <span className="text-4xl font-black text-[#D64545]" aria-hidden="true">✗</span>}
            </div>
            <div className="mx-auto mt-4 grid max-w-xs grid-cols-2 gap-3">
              {[true, false].map((left) => (
                <button
                  key={String(left)}
                  type="button"
                  aria-label={left ? "←" : "→"}
                  onPointerDown={() => answer(left)}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); answer(left); } }}
                  className="flex h-20 touch-manipulation items-center justify-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white shadow-sm active:scale-95"
                >
                  <span className="h-7 w-7 rounded-full" style={{ background: `linear-gradient(135deg, ${left ? BLUE : ORANGE}, ${left ? "#60A5FA" : "#FDBA74"})`, borderRadius: 4, clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }} />
                  <Shape circle={left} color="#6B7280" size={26} />
                </button>
              ))}
            </div>
          </div>
          {phase === "idle" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button type="button" onClick={start} className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]">
                {t.start}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
