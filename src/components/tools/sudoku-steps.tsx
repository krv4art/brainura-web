"use client";

// Сложное судоку: в каждой позиции уже ясна ровно одна клетка. Нажать её, потом цифру. Без выбранной клетки цифры внизу
// подсвечивают кандидата. Лампочка: сначала клетки приёма, потом сама клетка.

import { useState } from "react";
import { ChevronRight, Lightbulb } from "lucide-react";
import { Dots, Panel } from "./mini-ui";
import { STEPS } from "./sudoku-step-data";

const parse = (s: string) => (s.match(/\.[0-9a-z]{2}|\d/g) ?? []).map((t) => (t[0] === "." ? { v: 0, m: parseInt(t.slice(1), 36) } : { v: Number(t), m: 0 }));
const NINE = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function SudokuSteps() {
  const [k, setK] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [hl, setHl] = useState(0);
  const [hint, setHint] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [clean, setClean] = useState(true);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [board, cell, digit, group] = STEPS[k];
  const cells = parse(board), won = marks.length > k;
  const press = (d: number) => {
    if (won || sel === null) return setHl(hl === d ? 0 : d);
    if (sel === cell && d === digit) { setMarks([...marks, clean]); setHl(0); return; }
    setWrong(true);
    setClean(false);
    setTimeout(() => { setWrong(false); setSel(null); }, 700);
  };
  const go = () => { const n = (k + 1) % STEPS.length; if (!n) setMarks([]); setK(n); setSel(null); setHl(0); setHint(0); setClean(true); };
  const help = () => { setClean(false); setHint(hint || !group.length ? 2 : 1); };
  return (
    <Panel>
      <Dots n={STEPS.length} marks={marks} />
      <div className="mx-auto mt-4 grid max-w-md select-none border-2 border-slate-700 bg-white" style={{ gridTemplateColumns: "repeat(9, 1fr)" }} dir="ltr">
        {cells.map(({ v, m }, i) => {
          const r = Math.floor(i / 9), c = i % 9, right = won && i === cell;
          const lit = hl > 0 && (v === hl || (m >> (hl - 1)) & 1);
          const bg = right ? "bg-emerald-200" : sel === i && !won ? (wrong ? "bg-red-200" : "bg-blue-200") : hint > 1 && i === cell ? "bg-amber-300" : hint && group.includes(i) ? "bg-amber-100" : lit ? "bg-sky-100" : "";
          return (
            <button key={i} type="button" onClick={() => !v && !won && setSel(sel === i ? null : i)} tabIndex={v ? -1 : 0} aria-pressed={sel === i}
              aria-label={`${r + 1}:${c + 1} = ${v || NINE.filter((d) => (m >> (d - 1)) & 1).join(" ")}`}
              className={`relative aspect-square border-slate-300 ${c < 8 ? (c % 3 === 2 ? "border-r-2 border-r-slate-700" : "border-r") : ""} ${r < 8 ? (r % 3 === 2 ? "border-b-2 border-b-slate-700" : "border-b") : ""} ${bg}`}>
              {v || right ? <span className={`text-lg font-semibold sm:text-2xl ${right ? "text-emerald-700" : "text-slate-500"}`}>{v || digit}</span> : (
                <span className="absolute inset-0 grid grid-cols-3 grid-rows-3 p-px">
                  {NINE.map((d) => <span key={d} className={`flex items-center justify-center text-[10px] font-bold leading-none tabular-nums sm:text-sm ${d === hl ? "text-blue-700" : "text-slate-700"}`}>{(m >> (d - 1)) & 1 ? d : ""}</span>)}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mx-auto mt-3 grid max-w-md grid-cols-9 gap-1" dir="ltr">
        {NINE.map((d) => <button key={d} type="button" onClick={() => press(d)} aria-pressed={hl === d} className={`rounded-lg border py-2 text-lg font-bold tabular-nums ${hl === d ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : sel !== null && !won ? "border-[var(--color-primary)] bg-white" : "border-[var(--color-border)] bg-white"}`}>{d}</button>)}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4" dir="ltr">
        <button type="button" onClick={help} disabled={won} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
        <span className={`min-w-28 text-center text-xl font-black tabular-nums ${won ? "text-emerald-600" : ""}`} aria-live="polite">{won ? `✓ ${digit}` : `${k + 1} / ${STEPS.length}`}</span>
        <button type="button" onClick={go} disabled={!won} aria-label="→" className={`rounded-full p-3 ${won ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white opacity-40"}`}><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </Panel>
  );
}
