"use client";

// Магический квадрат 4 × 4: менять местами два числа, пока все ряды, столбцы и диагонали не дадут 34.
// Старт — числа по порядку. Лампочка ставит на место одну пару из приёма «повернуть диагонали».

import { useState } from "react";
import { Lightbulb, RotateCcw, Shuffle } from "lucide-react";
import { Panel } from "./mini-ui";

const START = Array.from({ length: 16 }, (_, i) => i + 1);
const GOAL = START.map((v, i) => { const r = Math.floor(i / 4), c = i % 4; return r === c || r + c === 3 ? 17 - v : v; });
const LINES = [
  ...[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => r * 4 + c)),
  ...[0, 1, 2, 3].map((c) => [0, 1, 2, 3].map((r) => r * 4 + c)),
  [0, 5, 10, 15], [3, 6, 9, 12],
];
const shuffled = () => { const a = [...START]; for (let i = 15; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function MagicSquare() {
  const [cells, setCells] = useState(START);
  const [pick, setPick] = useState<number | null>(null);
  const sums = LINES.map((l) => l.reduce((s, i) => s + cells[i], 0));
  const good = sums.filter((s) => s === 34).length;
  const swap = (a: number, b: number) => { const n = [...cells]; [n[a], n[b]] = [n[b], n[a]]; setCells(n); setPick(null); };
  const tap = (i: number) => (pick === null ? setPick(i) : pick === i ? setPick(null) : swap(pick, i));
  const hint = () => { const i = cells.findIndex((v, k) => v !== GOAL[k]); if (i >= 0) swap(i, cells.indexOf(GOAL[i])); };
  const Sum = ({ v }: { v: number }) => <span className={`flex items-center justify-center rounded-lg text-sm font-bold tabular-nums sm:text-base ${v === 34 ? "bg-emerald-100 text-emerald-800" : "text-[var(--color-text-secondary)]"}`}>{v}</span>;
  return (
    <Panel>
      <div className="flex items-center justify-center gap-3" dir="ltr">
        <span className={`whitespace-nowrap rounded-full px-4 py-2 text-lg font-black tabular-nums sm:text-xl ${good === 10 ? "bg-emerald-100 text-emerald-800" : "bg-white"}`} aria-live="polite">Σ 34: {good}/10{good === 10 ? " ✓" : ""}</span>
        <button type="button" onClick={hint} disabled={good === 10} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => { setCells(shuffled()); setPick(null); }} aria-label="⇄" className="rounded-full border border-[var(--color-border)] bg-white p-3"><Shuffle className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => { setCells(START); setPick(null); }} aria-label="↺" className="rounded-full border border-[var(--color-border)] bg-white p-3"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      <div className="mx-auto mt-4 grid aspect-square w-full max-w-sm grid-cols-5 grid-rows-5 gap-1.5" dir="ltr">
        {[0, 1, 2, 3].flatMap((r) => [
          ...[0, 1, 2, 3].map((c) => {
            const i = r * 4 + c;
            return <button key={i} type="button" onClick={() => tap(i)} aria-pressed={pick === i} className={`rounded-xl border text-2xl font-black tabular-nums shadow-sm ${pick === i ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : r === c || r + c === 3 ? "border-violet-200 bg-violet-50" : "border-[var(--color-border)] bg-white"}`}>{cells[i]}</button>;
          }),
          <Sum key={`r${r}`} v={sums[r]} />,
        ])}
        {[4, 5, 6, 7].map((k) => <Sum key={k} v={sums[k]} />)}
        <span className="flex flex-col items-center justify-center gap-0.5"><Sum v={sums[8]} /><Sum v={sums[9]} /></span>
      </div>
    </Panel>
  );
}
