"use client";

// Суммы killer sudoku и какуро: размер клетки-группы и сумма → все наборы разных цифр.
// Нажатие на цифру: есть в наборе → нет в наборе → не важно.

import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Choice, Panel } from "./mini-ui";

function combos(n: number, sum: number): number[][] {
  const out: number[][] = [];
  const go = (from: number, left: number, need: number, acc: number[]) => {
    if (!need) { if (!left) out.push(acc); return; }
    for (let d = from; d <= 9 && d <= left; d++) go(d + 1, left - d, need - 1, [...acc, d]);
  };
  go(1, sum, n, []);
  return out;
}

export function KillerCombos() {
  const [n, setN] = useState(3);
  const [sum, setSum] = useState(15);
  const [want, setWant] = useState<Record<number, 1 | -1 | undefined>>({});
  const lo = (n * (n + 1)) / 2, hi = (n * (19 - n)) / 2;
  const s = Math.min(hi, Math.max(lo, sum));
  const all = useMemo(() => combos(n, s), [n, s]);
  const list = all.filter((c) => Object.entries(want).every(([d, w]) => !w || c.includes(Number(d)) === (w === 1)));
  return (
    <Panel>
      <Choice items={[2, 3, 4, 5, 6, 7, 8]} value={n} onPick={setN} label={(v) => <span aria-label={String(v)}>{v} <span aria-hidden="true">▢</span></span>} />
      <div className="mt-4 flex items-center justify-center gap-4" dir="ltr">
        <button type="button" onClick={() => setSum(Math.max(lo, s - 1))} disabled={s <= lo} aria-label="−" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Minus className="h-5 w-5" aria-hidden="true" /></button>
        <span className="text-gradient w-28 py-1 text-center text-5xl font-black leading-normal tabular-nums">Σ{s}</span>
        <button type="button" onClick={() => setSum(Math.min(hi, s + 1))} disabled={s >= hi} aria-label="+" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Plus className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      <input type="range" min={lo} max={hi} value={s} onChange={(e) => setSum(Number(e.target.value))} aria-label="Σ" dir="ltr" className="mx-auto mt-2 block w-full max-w-md accent-[var(--color-primary)]" />
      <div className="mt-4 flex flex-wrap justify-center gap-1.5" dir="ltr">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <button key={d} type="button" onClick={() => setWant({ ...want, [d]: want[d] === 1 ? -1 : want[d] === -1 ? undefined : 1 })}
            aria-label={`${want[d] === 1 ? "✓ " : want[d] === -1 ? "✕ " : ""}${d}`}
            className={`h-10 w-10 rounded-lg border text-lg font-bold ${want[d] === 1 ? "border-emerald-500 bg-emerald-100 text-emerald-800" : want[d] === -1 ? "border-red-300 bg-red-50 text-red-400 line-through" : "border-[var(--color-border)] bg-white"}`}>{d}</button>
        ))}
      </div>
      <div className="mt-4 flex min-h-24 flex-wrap content-start justify-center gap-2" dir="ltr" aria-live="polite">
        {list.map((c) => <span key={c.join("")} className="rounded-xl bg-white px-3 py-2 font-bold tabular-nums shadow-sm">{c.join(" + ")}</span>)}
      </div>
      <p className="mt-2 text-center text-sm font-semibold tabular-nums text-[var(--color-text-secondary)]" dir="ltr">{list.length} / {all.length}</p>
    </Panel>
  );
}
