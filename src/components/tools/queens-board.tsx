"use client";

// Ферзи: расставить n ферзей, чтобы ни один не бил другого. Битые клетки подсвечены, конфликт — красным.

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Choice, Panel } from "./mini-ui";

const hits = (a: number, b: number, n: number) => {
  const [r, c, y, x] = [Math.floor(a / n), a % n, Math.floor(b / n), b % n];
  return a !== b && (r === y || c === x || Math.abs(r - y) === Math.abs(c - x));
};

export function QueensBoard() {
  const [n, setN] = useState(8);
  const [q, setQ] = useState<number[]>([]);
  const won = q.length === n && q.every((a) => q.every((b) => !hits(a, b, n)));
  return (
    <Panel>
      <Choice items={[4, 5, 6, 7, 8]} value={n} onPick={(v) => { setN(v); setQ([]); }} label={(v) => `${v} × ${v}`} />
      <div className={`mx-auto mt-4 grid max-w-sm overflow-hidden rounded-xl border-4 ${won ? "border-emerald-500" : "border-slate-700"}`} style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} dir="ltr">
        {Array.from({ length: n * n }, (_, i) => {
          const queen = q.includes(i), bad = queen && q.some((b) => hits(i, b, n)), beaten = !queen && q.some((b) => hits(i, b, n));
          const dark = (Math.floor(i / n) + (i % n)) % 2 === 1;
          return (
            <button key={i} type="button" aria-label={`${"abcdefgh"[i % n]}${n - Math.floor(i / n)}${queen ? " ♛" : ""}`}
              onClick={() => setQ(queen ? q.filter((x) => x !== i) : q.length < n ? [...q, i] : q)}
              className={`relative flex aspect-square items-center justify-center text-2xl sm:text-3xl ${dark ? "bg-slate-400" : "bg-slate-100"}`}>
              {beaten && <span className="absolute h-2 w-2 rounded-full bg-red-400/70" aria-hidden="true" />}
              {queen && <span className={bad ? "text-red-600" : "text-slate-900"} aria-hidden="true">♛</span>}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" onClick={() => setQ([])} aria-label="↻" className="rounded-full border border-[var(--color-border)] bg-white p-3"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
        <span className={`text-3xl font-black tabular-nums ${won ? "text-emerald-600" : "text-[var(--color-text)]"}`} dir="ltr" aria-live="polite">{won ? "✓ " : ""}♛ {q.length} / {n}</span>
      </div>
    </Panel>
  );
}
