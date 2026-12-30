"use client";

// Дни рождения: ползунок «сколько людей», вероятность совпадения и живая проверка — группа на 365 клетках года
// или сто групп подряд. Вторая строка — шанс совпасть именно с одним выбранным днём. Без слов.

import { useState } from "react";
import { Dices } from "lucide-react";
import { Panel } from "./mini-ui";

const DAYS = 365;
const any = (n: number) => 1 - Array.from({ length: n }, (_, i) => (DAYS - i) / DAYS).reduce((a, b) => a * b, 1);
const mine = (n: number) => 1 - (1 - 1 / DAYS) ** (n - 1);
const pct = (p: number) => `${p > 0.9995 ? "> 99.9" : (p * 100).toFixed(1)}%`;
const throwDays = (n: number) => {
  const c = new Array<number>(DAYS).fill(0);
  for (let i = 0; i < n; i++) c[Math.floor(Math.random() * DAYS)]++;
  return c;
};

export function BirthdayOdds() {
  const [n, setN] = useState(23);
  const [days, setDays] = useState<number[] | null>(null);
  const [runs, setRuns] = useState<boolean[]>([]);
  const change = (v: number) => { setN(v); setDays(null); setRuns([]); };
  const hit = days?.some((c) => c > 1);
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1" dir="ltr">
        <span className="text-4xl font-black tabular-nums">👥 {n}</span>
        <span className="text-gradient py-1 text-5xl font-black leading-normal tabular-nums" aria-live="polite">{pct(any(n))}</span>
      </div>
      <input type="range" min={2} max={80} value={n} onChange={(e) => change(Number(e.target.value))} aria-label="👥" dir="ltr" className="mx-auto mt-3 block w-full max-w-md accent-[var(--color-primary)]" />
      <div className="mt-3 grid grid-cols-2 gap-3 text-center font-bold tabular-nums" dir="ltr">
        <div className="rounded-2xl bg-white p-3"><span aria-hidden="true">👤 = 👤</span><br />{pct(any(n))}<br /><small className="font-semibold text-[var(--color-text-secondary)]">{n} × {n - 1} / 2 = {(n * (n - 1)) / 2}</small></div>
        <div className="rounded-2xl bg-white p-3"><span aria-hidden="true">🙋 = 👤</span><br />{pct(mine(n))}<br /><small className="font-semibold text-[var(--color-text-secondary)]">{n - 1}</small></div>
      </div>
      <div className="mt-4 grid gap-[2px] rounded-2xl bg-white p-3" style={{ gridTemplateColumns: "repeat(31, 1fr)" }} dir="ltr" aria-hidden="true">
        {Array.from({ length: DAYS }, (_, i) => <span key={i} className={`aspect-square rounded-[2px] ${!days?.[i] ? "bg-slate-200" : days[i] > 1 ? "scale-150 bg-red-500" : "bg-[var(--color-primary)]"}`} />)}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3" dir="ltr">
        <button type="button" onClick={() => setDays(throwDays(n))} className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-lg font-bold text-white shadow-lg"><Dices className="h-5 w-5" aria-hidden="true" />× 1</button>
        <span className="min-w-10 text-center text-2xl font-black" aria-live="polite">{days ? (hit ? "✓" : "✕") : ""}</span>
        <button type="button" onClick={() => setRuns(Array.from({ length: 100 }, () => throwDays(n).some((c) => c > 1)))} className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-3 text-lg font-bold"><Dices className="h-5 w-5" aria-hidden="true" />× 100</button>
      </div>
      <div className="mt-4 flex min-h-8 items-center gap-3" dir="ltr">
        {runs.length > 0 && <>
          <span className="flex h-6 flex-1 overflow-hidden rounded-full bg-slate-200"><span className="h-full bg-[var(--color-primary)] transition-all" style={{ width: `${runs.filter(Boolean).length}%` }} /></span>
          <span className="font-black tabular-nums" aria-live="polite">✓ {runs.filter(Boolean).length} / 100</span>
        </>}
      </div>
    </Panel>
  );
}
