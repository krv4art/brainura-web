"use client";

// Ханойская башня: 3–7 дисков, нажать стержень-откуда, затем стержень-куда. Счётчик ходов рядом с минимумом 2ⁿ − 1.
// Лампочка делает следующий лучший ход из любого положения, ▶ доигрывает сама. Без слов.

import { useEffect, useState } from "react";
import { Lightbulb, Pause, Play, RotateCcw } from "lucide-react";
import { Choice, Panel } from "./mini-ui";

const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#0ea5e9", "#6366f1", "#a855f7"];
/** pos[i] — стержень диска i (0 — самый маленький). Следующий ход кратчайшего пути «все на стержень goal». */
function best(pos: number[], goal: number): [number, number] | null {
  let move: [number, number] | null = null, to = goal;
  for (let i = pos.length - 1; i >= 0; i--) if (pos[i] !== to) { move = [i, to]; to = 3 - pos[i] - to; }
  return move;
}

export function HanoiTower() {
  const [n, setN] = useState(3);
  const [pos, setPos] = useState([0, 0, 0]);
  const [moves, setMoves] = useState(0);
  const [from, setFrom] = useState<number | null>(null);
  const [auto, setAuto] = useState(false);
  const min = 2 ** n - 1, done = pos.every((p) => p === 2);
  const reset = (k: number) => { setN(k); setPos(Array(k).fill(0)); setMoves(0); setFrom(null); setAuto(false); };
  const step = () => { const m = best(pos, 2); if (!m) return; const p = [...pos]; p[m[0]] = m[1]; setPos(p); setMoves(moves + 1); setFrom(null); };
  useEffect(() => {
    if (!auto) return;
    if (done) { setAuto(false); return; }
    const t = setTimeout(step, 450);
    return () => clearTimeout(t);
  });
  const top = (peg: number) => pos.indexOf(peg);
  const tap = (peg: number) => {
    if (done || auto) return;
    if (from === null) { if (top(peg) >= 0) setFrom(peg); return; }
    const d = top(from), t = top(peg);
    if (peg !== from && (t < 0 || t > d)) { const p = [...pos]; p[d] = peg; setPos(p); setMoves(moves + 1); setFrom(null); return; }
    setFrom(peg === from || t < 0 ? null : peg);
  };
  const Icon = auto ? Pause : Play;
  return (
    <Panel>
      <Choice items={[3, 4, 5, 6, 7]} value={n} onPick={reset} />
      <div className="mt-4 flex items-center justify-center gap-3" dir="ltr">
        <span aria-live="polite" className={`whitespace-nowrap rounded-full px-4 py-2 text-xl font-black tabular-nums ${done ? (moves === min ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800") : "bg-white"}`}>{moves} / {min}{done ? " ✓" : ""}</span>
        <button type="button" onClick={step} disabled={done || auto} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => setAuto(!auto)} disabled={done} aria-label={auto ? "⏸" : "▶"} className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Icon className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => reset(n)} aria-label="↺" className="rounded-full border border-[var(--color-border)] bg-white p-3"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      <div className="mx-auto mt-5 grid max-w-xl grid-cols-3 gap-1.5" dir="ltr">
        {[0, 1, 2].map((peg) => (
          <button key={peg} type="button" onClick={() => tap(peg)} aria-pressed={from === peg} aria-label={`${peg + 1}: ${pos.map((p, i) => (p === peg ? i + 1 : 0)).filter(Boolean).join(" ") || "—"}`}
            className={`relative flex h-52 flex-col items-center justify-end overflow-hidden rounded-2xl border-2 bg-white pb-2 ${from === peg ? "border-[var(--color-primary)]" : "border-transparent"}`}>
            <span className="absolute bottom-2 h-44 w-2 rounded-full bg-amber-200" aria-hidden="true" />
            <span className="absolute bottom-0 h-2 w-full bg-amber-300" aria-hidden="true" />
            {pos.map((p, i) => p === peg && <span key={i} className={`relative h-[1.35rem] shrink-0 rounded-full shadow-sm transition-transform ${from === peg && top(peg) === i ? "-translate-y-3" : ""}`} style={{ width: `${24 + (70 * (i + 1)) / n}%`, background: COLORS[i] }} aria-hidden="true" />)}
          </button>
        ))}
      </div>
    </Panel>
  );
}
