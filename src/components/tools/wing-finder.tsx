"use client";

// Поиск XY-Wing (3 клетки) и X-Wing (4 угла) на настоящих позициях судоку с заметками. Без слов: цифры под полем
// подсвечивают кандидата, лампочка даёт подсказку, после верного ответа лишний кандидат зачёркнут.

import { useState } from "react";
import { ChevronRight, Lightbulb } from "lucide-react";
import { Dots, Panel } from "./mini-ui";
import { WINGS } from "./wing-data";

const parse = (s: string) => (s.match(/\.[0-9a-z]{2}|\d/g) ?? []).map((t) => (t[0] === "." ? { v: 0, m: parseInt(t.slice(1), 36) } : { v: Number(t), m: 0 }));

export function WingFinder({ kind }: { kind: "xy" | "x" }) {
  const set = WINGS[kind];
  const [k, setK] = useState(0);
  const [sel, setSel] = useState<number[]>([]);
  const [hl, setHl] = useState(0);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [hint, setHint] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [missed, setMissed] = useState(false);
  const [board, answer, digit, out] = set[k];
  const cells = parse(board);
  const won = marks.length > k;

  const tap = (i: number) => {
    if (won || wrong || cells[i].v) return;
    if (sel.includes(i)) return setSel(sel.filter((x) => x !== i));
    const next = [...sel, i];
    setSel(next);
    if (next.length < answer.length) return;
    if (answer.every((x) => next.includes(x))) {
      setMarks([...marks, !missed && !hint]);
      setHl(0);
    } else {
      setWrong(true);
      setMissed(true);
      setTimeout(() => { setWrong(false); setSel([]); }, 700);
    }
  };
  const go = () => {
    const n = (k + 1) % set.length;
    if (!n) setMarks([]);
    setK(n);
    setSel([]);
    setHl(0);
    setHint(0);
    setMissed(false);
  };
  const help = () => { if (kind === "x" && !hint) setHl(digit); setHint(hint + 1); };
  const hinted = (i: number) => !won && answer.slice(0, kind === "x" ? Math.max(0, hint - 1) : hint).includes(i);

  return (
    <Panel>
      <Dots n={set.length} marks={marks} />
      <div className="mx-auto mt-4 grid max-w-md select-none border-2 border-slate-700 bg-white" style={{ gridTemplateColumns: "repeat(9, 1fr)" }} dir="ltr">
        {cells.map(({ v, m }, i) => {
          const r = Math.floor(i / 9), c = i % 9;
          const right = won && answer.includes(i), gone = won && out.includes(i), on = sel.includes(i);
          const lit = hl > 0 && (v === hl || (m >> (hl - 1)) & 1);
          const bg = right ? (kind === "xy" && i === answer[0] ? "bg-amber-200" : "bg-emerald-200") : gone ? "bg-red-50" : on ? (wrong ? "bg-red-200" : "bg-blue-200") : hinted(i) ? "bg-amber-100" : lit ? "bg-sky-100" : "";
          return (
            <button key={i} type="button" onClick={() => tap(i)} tabIndex={v ? -1 : 0} aria-pressed={on}
              aria-label={`${r + 1}:${c + 1} = ${v || [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => (m >> (d - 1)) & 1).join(" ")}`}
              className={`relative aspect-square border-slate-300 ${c < 8 ? (c % 3 === 2 ? "border-r-2 border-r-slate-700" : "border-r") : ""} ${r < 8 ? (r % 3 === 2 ? "border-b-2 border-b-slate-700" : "border-b") : ""} ${bg}`}>
              {v ? <span className="text-lg font-semibold text-slate-500 sm:text-2xl">{v}</span> : (
                <span className="absolute inset-0 grid grid-cols-3 grid-rows-3 p-px">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                    <span key={d} className={`flex items-center justify-center text-[10px] font-bold leading-none tabular-nums sm:text-sm ${gone && d === digit ? "text-red-600 line-through decoration-2" : d === hl || (right && d === digit) ? "text-blue-700" : "text-slate-700"}`}>
                      {(m >> (d - 1)) & 1 ? d : ""}
                    </span>
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mx-auto mt-3 grid max-w-md grid-cols-9 gap-1" dir="ltr">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <button key={d} type="button" onClick={() => setHl(hl === d ? 0 : d)} aria-pressed={hl === d}
            className={`rounded-lg border py-2 text-lg font-bold tabular-nums ${hl === d ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-[var(--color-border)] bg-white"}`}>{d}</button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4" dir="ltr">
        <button type="button" onClick={help} disabled={won} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
        <span className={`min-w-28 text-center text-xl font-black tabular-nums ${won ? "text-emerald-600" : ""}`} aria-live="polite">
          {won ? <>{digit} <s className="text-red-500">✕{out.length}</s></> : `▢ ${sel.length} / ${answer.length}`}
        </span>
        <button type="button" onClick={go} disabled={!won} aria-label="→" className={`rounded-full p-3 ${won ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white opacity-40"}`}><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </Panel>
  );
}
