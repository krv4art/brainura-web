"use client";

// Монета без памяти: что выпадает сразу после трёх одинаковых подряд. Бросок по одному или по сотне. Без слов.

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Panel } from "./mini-ui";

const Coin = ({ side, small }: { side: number; small?: boolean }) => (
  <span className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 font-black ${small ? "h-7 w-7 text-xs" : "h-20 w-20 text-4xl"} ${side ? "border-amber-500 bg-amber-300 text-amber-800" : "border-slate-400 bg-slate-200 text-slate-600"}`} aria-hidden="true">{side ? "★" : "1"}</span>
);

interface State { last: number[]; total: number; heads: number; same: number; other: number; run: number }
const EMPTY: State = { last: [], total: 0, heads: 0, same: 0, other: 0, run: 0 };
function toss(s: State, n: number): State {
  const o = { ...s, last: [...s.last] };
  for (let i = 0; i < n; i++) {
    const c = Math.random() < 0.5 ? 1 : 0, prev = o.last[o.last.length - 1];
    if (o.run >= 3) { if (c === prev) o.same++; else o.other++; }
    o.run = c === prev ? o.run + 1 : 1;
    o.total++;
    o.heads += c;
    o.last.push(c);
    if (o.last.length > 36) o.last.shift();
  }
  return o;
}

export function CoinStreaks() {
  const [s, setS] = useState(EMPTY);
  const cur = s.last[s.last.length - 1];
  const sum = s.same + s.other;
  const pct = (x: number) => (sum ? Math.round((x / sum) * 100) : 0);
  const row = (next: "same" | "other") => (
    <div className="flex items-center gap-2 sm:gap-3">
      <span className="flex gap-0.5"><Coin side={1} small /><Coin side={1} small /><Coin side={1} small /></span>
      <span className="font-black" aria-hidden="true">→</span>
      <Coin side={next === "same" ? 1 : 0} small />
      <span className="h-5 flex-1 overflow-hidden rounded-full bg-[var(--color-border)]"><span className="block h-full rounded-full bg-[var(--color-primary)] transition-all" style={{ width: `${pct(s[next])}%` }} /></span>
      <span className="w-12 text-end font-bold tabular-nums sm:w-24">{sum ? `${pct(s[next])}%` : "—"} <small className="hidden font-semibold text-[var(--color-text-secondary)] sm:inline">{s[next]}</small></span>
    </div>
  );
  return (
    <Panel>
      <div className="flex items-center justify-center gap-5" dir="ltr">
        <Coin side={cur ?? 1} />
        <span className="text-3xl font-black tabular-nums" aria-live="polite">{s.run ? `× ${s.run}` : "?"}</span>
      </div>
      <div className="mt-4 flex min-h-[4.25rem] flex-wrap content-start justify-center gap-1" dir="ltr">{s.last.map((c, i) => <Coin key={s.total - s.last.length + i} side={c} small />)}</div>
      <div className="mt-4 flex justify-center gap-3" dir="ltr">
        {[1, 100, 10000].map((n) => <button key={n} type="button" onClick={() => setS(toss(s, n))} className={`whitespace-nowrap rounded-full px-4 py-3 text-base font-bold tabular-nums sm:px-5 sm:text-lg ${n === 1 ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white"}`}>🪙 ×{n}</button>)}
      </div>
      <div className="mx-auto mt-5 max-w-lg space-y-3 rounded-2xl bg-white p-4" dir="ltr">{row("same")}{row("other")}</div>
      <div className="mt-3 flex items-center justify-center gap-4 text-sm font-semibold tabular-nums text-[var(--color-text-secondary)]" dir="ltr">
        <span>Σ {s.total}</span><span className="flex items-center gap-1"><Coin side={1} small /> {s.total ? Math.round((s.heads / s.total) * 100) : 0}%</span>
        <button type="button" onClick={() => setS(EMPTY)} aria-label="↺" className="rounded-full border border-[var(--color-border)] bg-white p-2"><RotateCcw className="h-4 w-4" aria-hidden="true" /></button>
      </div>
    </Panel>
  );
}
