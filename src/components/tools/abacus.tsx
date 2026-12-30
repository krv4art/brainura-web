"use client";

// Счёты трёх видов: соробан (1 + 4), суаньпань (2 + 5) и русские (10 на спице). Нажатие на косточку двигает её
// вместе с соседними. «🎯» задаёт число, которое нужно набрать. Без слов.

import { useState } from "react";
import { RotateCcw, Target } from "lucide-react";
import { Choice, Panel } from "./mini-ui";

type Kind = "1 : 4" | "2 : 5" | "10";
const KINDS: Kind[] = ["1 : 4", "2 : 5", "10"];
const COLS = 5;
/** Состояние разряда: сколько верхних и нижних косточек у планки (у русских счётов — только нижние). */
type Col = [top: number, low: number];
const zero = (): Col[] => Array.from({ length: COLS }, () => [0, 0]);

export function Abacus() {
  const [kind, setKind] = useState<Kind>("1 : 4");
  const [cols, setCols] = useState(zero);
  const [goal, setGoal] = useState<number | null>(null);
  const [wins, setWins] = useState(0);
  const value = cols.reduce((s, [a, b], i) => s + (a * 5 + b) * 10 ** (COLS - 1 - i), 0);
  const ok = goal !== null && value === goal;
  const pick = (k: Kind) => { setKind(k); setCols(zero()); };
  const set = (i: number, c: Col) => setCols(cols.map((x, k) => (k === i ? c : x)));
  const target = () => {
    if (ok) setWins(wins + 1);
    const digits = Math.min(4, 2 + Math.floor((ok ? wins + 1 : wins) / 2));
    setGoal(Math.floor(10 ** (digits - 1) + Math.random() * 9 * 10 ** (digits - 1)));
    setCols(zero());
  };
  const [T, L] = kind === "1 : 4" ? [1, 4] : kind === "2 : 5" ? [2, 5] : [0, 10];
  const bead = (key: string, on: boolean, style: React.CSSProperties, act: () => void, label: string, dark = false) => (
    <button key={key} type="button" onClick={act} aria-label={label} aria-pressed={on} className="absolute transition-all duration-150" style={{ ...style, background: dark ? "#334155" : on ? "#F59E0B" : "#C08457", borderRadius: 999, boxShadow: "inset 0 -3px 5px rgba(0,0,0,.25)" }} />
  );
  const frame = "relative mx-auto mt-4 max-w-sm rounded-xl border-[10px] border-[#7C4A1E] bg-[#FFF8ED]";

  return (
    <Panel>
      <Choice items={KINDS} value={kind} onPick={pick} />
      <p className="mt-4 text-center text-4xl font-black tabular-nums" dir="ltr" aria-live="polite">
        <span className={ok ? "text-emerald-600" : ""}>{value}</span>{goal !== null && <span className="text-[var(--color-text-secondary)]"> {ok ? "✓" : "→"} 🎯 {goal}</span>}
      </p>
      {kind === "10" ? (
        <div className={frame} style={{ height: 270 }} dir="ltr">
          {cols.map(([, n], i) => (
            <div key={i} className="absolute inset-x-0" style={{ top: `${(i / COLS) * 100}%`, height: `${100 / COLS}%` }}>
              <i className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-slate-400" />
              {Array.from({ length: 10 }, (_, k) => {
                const on = k < n;
                return bead(`${k}`, on, { left: `${on ? k * 7.4 : 26 + k * 7.4}%`, width: "6.8%", top: "14%", height: "72%" }, () => set(i, [0, on ? k : k + 1]), `10^${COLS - 1 - i} · ${k + 1}`, k === 4 || k === 5);
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className={frame} style={{ height: 300 }} dir="ltr">
          <i className="absolute inset-x-0 z-10 h-2.5 bg-[#7C4A1E]" style={{ top: `${((T + 1) / (T + L + 2.4)) * 100}%` }} />
          {cols.map(([a, b], i) => {
            const u = 100 / (T + L + 2.4), bar = (T + 1) * u, w = 100 / COLS;
            const pos = (top: number): React.CSSProperties => ({ left: `${i * w + w * 0.09}%`, width: `${w * 0.82}%`, top: `${top}%`, height: `${u * 0.92}%` });
            return (
              <div key={i}>
                <i className="absolute inset-y-0 w-1 -translate-x-1/2 bg-slate-400" style={{ left: `${(i + 0.5) * w}%` }} />
                {Array.from({ length: T }, (_, k) => {
                  // k = 0 — ближняя к планке.
                  const on = k < a;
                  return bead(`t${k}`, on, pos(on ? bar - (k + 1) * u : (T - 1 - k) * u), () => set(i, [on ? k : k + 1, b]), `5 · 10^${COLS - 1 - i}`);
                })}
                {Array.from({ length: L }, (_, k) => {
                  const on = k < b;
                  return bead(`l${k}`, on, pos(on ? bar + 0.4 * u + k * u : 100 - (L - k) * u), () => set(i, [a, on ? k : k + 1]), `${k + 1} · 10^${COLS - 1 - i}`);
                })}
              </div>
            );
          })}
        </div>
      )}
      <div className="mx-auto mt-1 grid max-w-sm grid-cols-5 px-[10px] text-center text-sm font-bold tabular-nums text-[var(--color-text-secondary)]" dir="ltr">{kind !== "10" && cols.map(([a, b], i) => <span key={i}>{a * 5 + b}</span>)}</div>
      <div className="mt-3 flex justify-center gap-4" dir="ltr">
        <button type="button" onClick={() => setCols(zero())} aria-label="0" className="rounded-full border border-[var(--color-border)] bg-white p-3"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={target} aria-label="🎯" className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold ${ok || goal === null ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white"}`}><Target className="h-5 w-5" aria-hidden="true" />{ok ? "→" : "?"}</button>
      </div>
    </Panel>
  );
}
