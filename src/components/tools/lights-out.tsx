"use client";

// Lights Out 5×5: нажатие меняет клетку и соседей. Поле всегда решаемо — его «нажимают» из пустого.
// Лампочка показывает, какие клетки ещё нажать: порядок нажатий не важен, поэтому решение — просто набор клеток.

import { useState } from "react";
import { Lightbulb, Shuffle } from "lucide-react";
import { Panel } from "./mini-ui";

const N = 5;
const press = (on: boolean[], i: number) => {
  const r = Math.floor(i / N), c = i % N, out = [...on];
  for (const [y, x] of [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) if (y >= 0 && y < N && x >= 0 && x < N) out[y * N + x] = !out[y * N + x];
  return out;
};
const board = (sol: boolean[]) => sol.reduce((b, p, i) => (p ? press(b, i) : b), Array<boolean>(N * N).fill(false));
const FIRST = Array.from({ length: N * N }, (_, i) => i === 7 || i === 11 || i === 18);

export function LightsOut() {
  const [left, setLeft] = useState(FIRST);
  const [on, setOn] = useState(() => board(FIRST));
  const [moves, setMoves] = useState(0);
  const [hint, setHint] = useState(false);
  const won = !on.some(Boolean);
  const mix = () => {
    const sol = Array.from({ length: N * N }, () => false);
    for (let k = 4 + Math.floor(Math.random() * 6); k > 0; k--) sol[Math.floor(Math.random() * N * N)] = true;
    setLeft(sol); setOn(board(sol)); setMoves(0); setHint(false);
  };
  const tap = (i: number) => {
    if (won) return;
    setOn(press(on, i));
    setLeft(left.map((p, k) => (k === i ? !p : p)));
    setMoves(moves + 1);
  };
  return (
    <Panel>
      <div className="mx-auto grid max-w-xs grid-cols-5 gap-2 rounded-2xl bg-slate-800 p-3" dir="ltr">
        {on.map((lit, i) => (
          <button key={i} type="button" onClick={() => tap(i)} aria-label={`${Math.floor(i / N) + 1}:${(i % N) + 1}`} aria-pressed={lit}
            className={`relative aspect-square rounded-lg transition ${lit ? "bg-amber-300 shadow-[0_0_14px_#FCD34D]" : "bg-slate-600"}`}>
            {hint && left[i] && <span className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-[var(--color-primary)] ring-2 ring-white" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" onClick={mix} aria-label="↻" className="rounded-full border border-[var(--color-border)] bg-white p-3"><Shuffle className="h-5 w-5" aria-hidden="true" /></button>
        <span className={`min-w-16 text-center text-3xl font-black tabular-nums ${won ? "text-emerald-600" : "text-[var(--color-text)]"}`} aria-live="polite">{won ? `✓ ${moves}` : moves}</span>
        <button type="button" onClick={() => setHint(!hint)} aria-label="?" aria-pressed={hint} className={`rounded-full border p-3 ${hint ? "border-amber-400 bg-amber-100" : "border-[var(--color-border)] bg-white"}`}><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </Panel>
  );
}
