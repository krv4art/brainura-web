"use client";

// Девять точек: провести ломаную через все точки. Узлы — поле 5 × 5 (точки в середине), линии идут и за край.
// Без слов: счётчик линий, шаг назад, сброс, лампочка показывает следующий узел решения из четырёх линий.

import { useState } from "react";
import { Lightbulb, RotateCcw, Undo2 } from "lucide-react";
import { Panel } from "./mini-ui";

type P = [number, number];
const DOTS: P[] = [1, 2, 3].flatMap((y) => [1, 2, 3].map((x) => [x, y] as P));
/** Четыре линии: верхний ряд с выходом вправо, диагональ вниз-влево, вверх по левому столбцу, диагональ вниз-вправо. */
const SOLUTION: P[] = [[1, 1], [4, 1], [1, 4], [1, 1], [3, 3]];
const onSegment = ([x, y]: P, [a, b]: P, [c, d]: P) =>
  (c - a) * (y - b) === (d - b) * (x - a) && x >= Math.min(a, c) && x <= Math.max(a, c) && y >= Math.min(b, d) && y <= Math.max(b, d);
const same = (a: P, b: P) => a[0] === b[0] && a[1] === b[1];

export function NineDots() {
  const [path, setPath] = useState<P[]>([]);
  const lines = Math.max(0, path.length - 1);
  const hit = (p: P) => path.some((q, i) => (i ? onSegment(p, path[i - 1], q) : same(p, q)));
  const all = DOTS.every(hit);
  const add = (p: P) => {
    if (all || (path.length && same(path[path.length - 1], p))) return;
    setPath([...path, p]);
  };
  const hint = () => {
    const ok = path.length < SOLUTION.length && path.every((p, i) => same(p, SOLUTION[i]));
    setPath(SOLUTION.slice(0, ok ? path.length + 1 : 2));
  };
  const at = (v: number) => 20 + v * 40;
  return (
    <Panel>
      <div className="flex items-center justify-center gap-3" dir="ltr">
        <span aria-live="polite" className={`rounded-full px-5 py-2 text-2xl font-black tabular-nums ${all ? (lines <= 4 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800") : "bg-white"}`}>
          ╱ {lines}{all ? (lines <= 4 ? " ✓" : " → 4") : ""}
        </span>
        <button type="button" onClick={() => setPath(path.slice(0, -1))} disabled={!path.length} aria-label="↶" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Undo2 className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => setPath([])} disabled={!path.length} aria-label="↺" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={hint} disabled={all} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      <div className="relative mx-auto mt-4 aspect-square w-full max-w-sm rounded-2xl bg-white" dir="ltr">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {path.length > 1 && <polyline points={path.map(([x, y]) => `${at(x)},${at(y)}`).join(" ")} fill="none" stroke="var(--color-primary)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />}
          {DOTS.map((p) => <circle key={p.join()} cx={at(p[0])} cy={at(p[1])} r="8" className={hit(p) ? "fill-emerald-500" : "fill-slate-700"} />)}
          {path.length > 0 && <circle cx={at(path[path.length - 1][0])} cy={at(path[path.length - 1][1])} r="12" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" />}
        </svg>
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-5">
          {Array.from({ length: 25 }, (_, i) => {
            const p: P = [i % 5, Math.floor(i / 5)];
            return <button key={i} type="button" onClick={() => add(p)} aria-label={`${p[0] + 1} × ${p[1] + 1}`} className="rounded-full hover:bg-[var(--color-primary)]/10 focus-visible:bg-[var(--color-primary)]/20" />;
          })}
        </div>
      </div>
    </Panel>
  );
}
