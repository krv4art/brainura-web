"use client";

// Матрицы «найди закономерность»: поле 3 × 3 без последней клетки, шесть ответов. Десять заданий, правила складываются
// из признаков (фигура, число, поворот, заливка), поэтому задания каждый раз новые. Без слов. Это не тест IQ.

import { useState } from "react";
import { AgainButton, Dots, Panel, StartButton } from "./mini-ui";

interface Cell { shape: number; n: number; rot: number; fill: number }
type Key = keyof Cell;
const SIZE: Record<Key, number> = { shape: 4, n: 3, rot: 4, fill: 3 };
const rnd = (n: number) => Math.floor(Math.random() * n);
const mix = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const key = (c: Cell) => `${c.shape}${c.n}${c.rot}${c.fill}`;

/** Правило признака: меняется по столбцам, по строкам или «каждое значение по разу в строке и столбце». */
function makeTask(level: number) {
  const active = mix<Key>(level < 3 ? ["shape", "n", "fill"] : ["shape", "n", "rot", "fill"]).slice(0, level < 3 ? 1 + (level > 0 ? 1 : 0) : level < 7 ? 2 : 3);
  const kinds = mix(["col", "row", "latin"]);
  const base: Cell = { shape: rnd(4), n: 0, rot: 0, fill: rnd(3) };
  if (active.includes("rot")) base.shape = 3;
  const keys = active.filter((k) => !(k === "shape" && active.includes("rot")));
  const vals = Object.fromEntries(keys.map((k) => [k, mix(Array.from({ length: SIZE[k] }, (_, i) => i)).slice(0, 3)])) as Record<Key, number[]>;
  if (vals.n) vals.n = Math.random() < 0.5 ? [0, 1, 2] : [2, 1, 0];
  if (vals.rot) vals.rot = Math.random() < 0.5 ? [0, 1, 2] : [3, 2, 1];
  const at = (r: number, c: number): Cell => {
    const o = { ...base };
    keys.forEach((k, i) => { const t = keys.length === 1 && level === 0 ? "col" : kinds[i]; o[k] = vals[k][t === "col" ? c : t === "row" ? r : (r + c) % 3]; });
    return o;
  };
  const cells = Array.from({ length: 9 }, (_, i) => at(Math.floor(i / 3), i % 3));
  const answer = cells[8];
  const seen = new Set([key(answer)]), wrong: Cell[] = [];
  for (let guard = 0; wrong.length < 5 && guard < 400; guard++) {
    const k = guard < 200 ? keys[guard % keys.length] : (["shape", "n", "fill"] as Key[])[guard % 3];
    const w = { ...(guard % 2 && wrong.length ? wrong[rnd(wrong.length)] : answer) };
    w[k] = vals[k] && guard < 200 ? vals[k][rnd(3)] : rnd(SIZE[k]);
    if (w.shape !== 3) w.rot = 0;
    if (!seen.has(key(w))) { seen.add(key(w)); wrong.push(w); }
  }
  return { cells, options: mix([answer, ...wrong]), answer: key(answer) };
}

function Fig({ c }: { c: Cell }) {
  const spots = [[[30, 30]], [[17, 30], [43, 30]], [[30, 17], [17, 42], [43, 42]]][c.n];
  const r = c.n === 0 ? 17 : 10.5;
  const fill = ["none", "#c4b5fd", "#4c1d95"][c.fill];
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
      {spots.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${c.rot * 90})`} fill={fill} stroke="#4c1d95" strokeWidth="2.5" strokeLinejoin="round">
          {c.shape === 0 && <circle r={r * 0.9} />}
          {c.shape === 1 && <rect x={-r * 0.85} y={-r * 0.85} width={r * 1.7} height={r * 1.7} />}
          {c.shape === 2 && <path d={`M0 ${-r}L${r} 0L0 ${r}L${-r} 0Z`} />}
          {c.shape === 3 && <path d={`M0 ${-r}L${r} 0H${r * 0.4}V${r}H${-r * 0.4}V0H${-r}Z`} />}
        </g>
      ))}
    </svg>
  );
}

const ROUNDS = 10;
export function MatrixQuiz({ start, again }: { start: string; again: string }) {
  const [round, setRound] = useState(-1);
  const [task, setTask] = useState<ReturnType<typeof makeTask> | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [pick, setPick] = useState<string | null>(null);
  const begin = () => { setMarks([]); setPick(null); setRound(0); setTask(makeTask(0)); };
  const choose = (k: string) => { if (pick || !task) return; setPick(k); setMarks([...marks, k === task.answer]); };
  const next = () => { setPick(null); setRound(round + 1); if (round + 1 < ROUNDS) setTask(makeTask(round + 1)); };
  if (round < 0 || !task) return <Panel><div className="flex min-h-64 items-center justify-center"><StartButton onClick={begin}>{start}</StartButton></div></Panel>;
  const right = marks.filter(Boolean).length;
  if (round >= ROUNDS) return (
    <Panel>
      <Dots n={ROUNDS} marks={marks} />
      <div className="flex min-h-56 flex-col items-center justify-center gap-4"><p className="text-gradient py-1 text-6xl font-black leading-normal tabular-nums" dir="ltr">{right} / {ROUNDS}</p><AgainButton onClick={begin}>{again}</AgainButton></div>
    </Panel>
  );
  return (
    <Panel>
      <Dots n={ROUNDS} marks={marks} />
      <div className="mx-auto mt-4 grid w-full max-w-[17rem] grid-cols-3 gap-1.5" dir="ltr">
        {task.cells.map((c, i) => <div key={i} className={`aspect-square rounded-xl bg-white p-1 ${i === 8 ? "border-2 border-dashed border-[var(--color-primary)]" : "border border-[var(--color-border)]"}`}>{i < 8 || pick ? <Fig c={c} /> : <span className="flex h-full items-center justify-center text-4xl font-black text-[var(--color-primary)]">?</span>}</div>)}
      </div>
      <div className="mx-auto mt-5 grid max-w-sm grid-cols-3 gap-2 sm:max-w-lg sm:grid-cols-6" dir="ltr">
        {task.options.map((c, i) => {
          const k = key(c);
          return <button key={k} type="button" onClick={() => choose(k)} disabled={!!pick} aria-label={String(i + 1)} className={`aspect-square rounded-xl border-2 bg-white p-1 ${pick && k === task.answer ? "border-emerald-500 bg-emerald-50" : pick === k ? "border-red-400 bg-red-50" : "border-[var(--color-border)] hover:border-[var(--color-primary)]"}`}><Fig c={c} /></button>;
        })}
      </div>
      <div className="mt-4 flex h-12 justify-center">{pick && <button type="button" onClick={next} aria-label="→" className="btn-gradient rounded-full px-10 text-2xl font-black text-white shadow-lg">→</button>}</div>
    </Panel>
  );
}
