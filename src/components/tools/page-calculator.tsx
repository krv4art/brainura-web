"use client";

// «Сколько читать N страниц»: страницы × время на страницу. Время можно замерить секундомером
// по своей книге. Единицы («ч», «мин», «с») приходят с сервера готовыми шаблонами (src/lib/units.ts).

import { useEffect, useRef, useState } from "react";
import { Square, Timer } from "lucide-react";
import type { CalcText } from "@/content/batch2/types";

export interface UnitTemplates {
  /** Форма для одного часа. */
  h1: string;
  h: string;
  m: string;
  s: string;
}

const MIN = 20;
const MAX = 360;

export function PageCalculator({ text: t, units }: { text: CalcText; units: UnitTemplates }) {
  const [pages, setPages] = useState(100);
  const [pace, setPace] = useState(75);
  const [running, setRunning] = useState(false);
  const [shown, setShown] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setShown(Math.round((performance.now() - from.current) / 1000)), 250);
    return () => clearInterval(id);
  }, [running]);

  const put = (tpl: string, n: number) => tpl.replace("{n}", String(n));
  const short = (sec: number) =>
    [Math.floor(sec / 60) ? put(units.m, Math.floor(sec / 60)) : "", sec % 60 ? put(units.s, sec % 60) : ""].filter(Boolean).join(" ") || put(units.s, 0);
  const minutes = Math.round((pages * pace) / 60);
  const hours = Math.floor(minutes / 60);
  const total = [hours ? put(hours === 1 ? units.h1 : units.h, hours) : "", minutes % 60 || minutes === 0 ? put(units.m, minutes % 60) : ""]
    .filter(Boolean)
    .join(" ");

  const toggle = () => {
    if (running) {
      setPace(Math.min(MAX, Math.max(MIN, Math.round((performance.now() - from.current) / 1000))));
      setRunning(false);
    } else {
      from.current = performance.now();
      setShown(0);
      setRunning(true);
    }
  };

  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-5 shadow-inner sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold text-[var(--color-text)]">{t.pages}</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={5000}
            value={pages || ""}
            onChange={(e) => setPages(Math.min(5000, Math.max(0, Math.floor(Number(e.target.value) || 0))))}
            className="mt-2 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-2xl font-bold tabular-nums text-[var(--color-text)]"
          />
        </label>
        <label className="block">
          <span className="flex justify-between gap-2 text-sm font-semibold text-[var(--color-text)]">
            {t.perPage}
            <span className="tabular-nums text-[var(--color-primary)]">{short(running ? shown : pace)}</span>
          </span>
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={5}
            value={pace}
            disabled={running}
            onChange={(e) => setPace(Number(e.target.value))}
            className="mt-6 w-full accent-[var(--color-primary)]"
          />
        </label>
      </div>
      <button
        type="button"
        onClick={toggle}
        className={`mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold ${
          running ? "bg-[#D64545] text-white" : "border border-[var(--color-border)] bg-white text-[var(--color-text)]"
        }`}
      >
        {running ? <Square className="h-4 w-4" aria-hidden="true" /> : <Timer className="h-4 w-4" aria-hidden="true" />}
        {running ? t.stop : t.measure}
      </button>
      <div className="mt-5 rounded-2xl bg-white p-5 text-center shadow-sm" aria-live="polite">
        <p className="text-sm font-semibold text-[var(--color-text-secondary)]">{t.total}</p>
        <p className="text-gradient mt-1 py-1 text-4xl leading-normal font-black tabular-nums sm:text-5xl sm:leading-normal">{total}</p>
      </div>
    </div>
  );
}
