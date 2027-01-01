"use client";

// Старт по огням: пять красных зажигаются по одному в секунду, гаснут через случайные 0,2–3 с — нажать сразу.
// Нажатие до этого — фальстарт. Пять попыток, среднее. Без слов.

import { useEffect, useRef, useState } from "react";
import { AgainButton, Panel } from "./mini-ui";

type Phase = "idle" | "lights" | "go" | "done" | "early";
const TRIES = 5;

export function StartLights({ start, again, unitMs }: { start: string; again: string; unitMs: string }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [lit, setLit] = useState(0);
  const [times, setTimes] = useState<number[]>([]);
  const t0 = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  const run = () => {
    clear(); setLit(0); setPhase("lights");
    for (let i = 1; i <= 5; i++) timers.current.push(setTimeout(() => setLit(i), i * 1000));
    timers.current.push(setTimeout(() => { setLit(0); setPhase("go"); requestAnimationFrame(() => { t0.current = performance.now(); }); t0.current = performance.now(); }, 5000 + 200 + Math.random() * 2800));
  };
  const press = () => {
    if (phase === "lights") { clear(); setLit(0); setPhase("early"); return; }
    if (phase === "go") { setTimes([...times, Math.max(1, Math.round(performance.now() - t0.current))]); setPhase("done"); return; }
    if (times.length < TRIES) run();
  };
  const over = times.length >= TRIES && phase === "done";
  const last = times[times.length - 1];
  const mean = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
  const ms = (n: number) => unitMs.replace("{n}", String(n));
  return (
    <Panel>
      <div className="mx-auto flex max-w-md justify-between rounded-2xl bg-slate-900 p-4" dir="ltr" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => <span key={i} className={`h-11 w-11 rounded-full sm:h-16 sm:w-16 ${i <= lit ? "bg-red-500 shadow-[0_0_24px_4px_rgba(239,68,68,.7)]" : "bg-slate-700"}`} />)}
      </div>
      {over ? (
        <div className="mt-4 flex min-h-40 flex-col items-center justify-center gap-3">
          <p className="text-gradient py-1 text-5xl font-black leading-normal tabular-nums" dir="ltr">x̄ {ms(mean)}</p>
          <AgainButton onClick={() => { setTimes([]); setPhase("idle"); }}>{again}</AgainButton>
        </div>
      ) : (
        <button type="button" onPointerDown={(e) => { e.preventDefault(); press(); }} onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } }}
          className={`mt-4 flex min-h-40 w-full touch-manipulation select-none items-center justify-center rounded-2xl border-2 text-3xl font-black tabular-nums ${phase === "early" ? "border-red-300 bg-red-50 text-red-600" : phase === "done" ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-[var(--color-border)] bg-white"}`} aria-live="polite">
          {phase === "idle" ? start : phase === "early" ? "✕ ↺" : phase === "done" ? <span dir="ltr">{ms(last)} →</span> : <span className="text-6xl" aria-hidden="true">👆</span>}
        </button>
      )}
      <div className="mt-4 flex min-h-9 flex-wrap justify-center gap-2" dir="ltr">{times.map((t, i) => <span key={i} className="rounded-full bg-white px-3 py-1.5 text-sm font-bold tabular-nums shadow-sm">{t}</span>)}</div>
    </Panel>
  );
}
