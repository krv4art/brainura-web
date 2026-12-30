"use client";

// Пентомино: пять полей — от 3×5 до 6×10 и 8×8 с дырой. Наборы фигур для малых полей проверены перебором
// (решение есть), полные поля решаются 2339 и 65 способами. Выбрать фигуру → повернуть → нажать клетку. Без слов.

import { useState } from "react";
import { FlipHorizontal2, RotateCcw, RotateCw } from "lucide-react";
import { Choice, Panel } from "./mini-ui";

type Cell = [r: number, c: number];
const BASE: Record<string, string> = { F: "0102101121", I: "0010203040", L: "0010203031", N: "0010112131", P: "0001101120", T: "0001021121", U: "0002101112", V: "0010202122", W: "0010112122", X: "0110111221", Y: "0110112131", Z: "0001112122" };
const COLOR: Record<string, string> = { F: "#EF4444", I: "#0EA5E9", L: "#F97316", N: "#8B5CF6", P: "#EC4899", T: "#14B8A6", U: "#EAB308", V: "#3B82F6", W: "#22C55E", X: "#DC2626", Y: "#A16207", Z: "#64748B" };
const ALL = Object.keys(BASE).join("");
const LEVELS = [
  { h: 3, w: 5, sets: ["PUV", "LNV", "LPV", "FPU", "LTY", "PUY", "NPU"] },
  { h: 4, w: 5, sets: ["LPWY", "LPTV", "FLUY", "LPVY", "ILTY", "LNVZ", "PTVW", "LPVZ"] },
  { h: 5, w: 5, sets: ["ILPWY", "ILPTV", "NPVWY", "LNPVY", "ILPVY", "FNPUV", "LPWYZ", "IPTVW"] },
  { h: 6, w: 10, sets: [ALL] },
  { h: 8, w: 8, sets: [ALL], hole: true },
];

const cellsOf = (s: string): Cell[] => (s.match(/../g) ?? []).map((p) => [Number(p[0]), Number(p[1])]);
function norm(cs: Cell[]): Cell[] {
  const r = Math.min(...cs.map((c) => c[0])), k = Math.min(...cs.map((c) => c[1]));
  return cs.map(([a, b]): Cell => [a - r, b - k]);
}
const turn = (cs: Cell[]) => norm(cs.map(([r, c]): Cell => [c, -r]));
const flip = (cs: Cell[]) => norm(cs.map(([r, c]): Cell => [r, -c]));
/** Клетка фигуры, ближайшая к её середине, — за неё «держим» фигуру. */
function grip(cs: Cell[]): Cell {
  const r = cs.reduce((s, c) => s + c[0], 0) / 5, k = cs.reduce((s, c) => s + c[1], 0) / 5;
  return [...cs].sort((a, b) => (a[0] - r) ** 2 + (a[1] - k) ** 2 - (b[0] - r) ** 2 - (b[1] - k) ** 2)[0];
}

function Shape({ id, cells, size }: { id: string; cells: Cell[]; size: number }) {
  const h = Math.max(...cells.map((c) => c[0])) + 1, w = Math.max(...cells.map((c) => c[1])) + 1;
  return (
    <svg viewBox={`-0.05 -0.05 ${w + 0.1} ${h + 0.1}`} width={w * size} height={h * size} aria-hidden="true">
      {cells.map(([r, c]) => <rect key={`${r}${c}`} x={c} y={r} width={1} height={1} rx={0.12} fill={COLOR[id]} stroke="#fff" strokeWidth={0.08} />)}
    </svg>
  );
}

export function PentominoBoard() {
  const [lv, setLv] = useState(0);
  const [set, setSet] = useState(0);
  const [turned, setTurned] = useState<Record<string, Cell[]>>({});
  const [placed, setPlaced] = useState<Record<string, Cell[]>>({});
  const [cur, setCur] = useState<string | null>(null);
  const level = LEVELS[lv], pieces = [...level.sets[set]];
  const shape = (p: string) => turned[p] ?? cellsOf(BASE[p]);
  const hole = (r: number, c: number) => !!level.hole && r > 2 && r < 5 && c > 2 && c < 5;
  const at = (r: number, c: number) => Object.keys(placed).find((p) => placed[p].some((x) => x[0] === r && x[1] === c));
  const won = Object.keys(placed).length === pieces.length;

  const reset = (l = lv, s = set) => { setLv(l); setSet(s); setPlaced({}); setTurned({}); setCur(null); };
  const tap = (r: number, c: number) => {
    const p = at(r, c);
    if (p) {
      const rest = { ...placed };
      delete rest[p];
      setPlaced(rest);
      return setCur(p);
    }
    if (!cur || hole(r, c)) return;
    const cs = shape(cur), g = grip(cs);
    // Сначала — за середину, потом — любой другой клеткой, лишь бы нажатая клетка была закрыта.
    for (const [gr, gc] of [g, ...cs]) {
      const put = cs.map(([a, b]): Cell => [a - gr + r, b - gc + c]);
      if (put.every(([a, b]) => a >= 0 && b >= 0 && a < level.h && b < level.w && !hole(a, b) && !at(a, b))) {
        const next = { ...placed, [cur]: put };
        setPlaced(next);
        return setCur(pieces.find((x) => !next[x]) ?? null);
      }
    }
  };
  const change = (f: (cs: Cell[]) => Cell[]) => cur && setTurned({ ...turned, [cur]: f(shape(cur)) });
  const btn = "rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40";

  return (
    <Panel>
      <Choice items={[0, 1, 2, 3, 4]} value={lv} onPick={(l) => reset(l, 0)} label={(l) => `${LEVELS[l].h} × ${LEVELS[l].w}${LEVELS[l].hole ? " ▣" : ""}`} />
      <div className={`mx-auto mt-4 grid overflow-hidden rounded-xl border-4 ${won ? "border-emerald-500" : "border-slate-700"}`} style={{ gridTemplateColumns: `repeat(${level.w}, 1fr)`, maxWidth: level.w * 46 }} dir="ltr">
        {Array.from({ length: level.h * level.w }, (_, i) => {
          const r = Math.floor(i / level.w), c = i % level.w, p = at(r, c), dark = hole(r, c);
          const edge = (a: number, b: number) => (p && at(a, b) !== p ? "2px solid #fff" : "1px solid rgba(148,163,184,.35)");
          return <button key={i} type="button" onClick={() => tap(r, c)} disabled={dark} aria-label={`${r + 1}:${c + 1}${p ? ` ${p}` : ""}`} className="aspect-square"
            style={{ background: dark ? "#334155" : p ? COLOR[p] : "#fff", borderRight: edge(r, c + 1), borderBottom: edge(r + 1, c), borderLeft: p && at(r, c - 1) !== p ? "2px solid #fff" : 0, borderTop: p && at(r - 1, c) !== p ? "2px solid #fff" : 0 }} />;
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-3" dir="ltr">
        <button type="button" onClick={() => change(turn)} disabled={!cur} aria-label="↻" className={btn}><RotateCw className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => change(flip)} disabled={!cur} aria-label="⇋" className={btn}><FlipHorizontal2 className="h-5 w-5" aria-hidden="true" /></button>
        <span className={`min-w-24 text-center text-2xl font-black tabular-nums ${won ? "text-emerald-600" : ""}`} aria-live="polite">{won ? "✓ " : ""}{Object.keys(placed).length} / {pieces.length}</span>
        <button type="button" onClick={() => reset(lv, won ? (set + 1) % level.sets.length : set)} aria-label="↺" className={`rounded-full p-3 ${won ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white"}`}><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      <div className="mt-4 flex min-h-20 flex-wrap items-center justify-center gap-2" dir="ltr">
        {pieces.filter((p) => !placed[p]).map((p) => (
          <button key={p} type="button" onClick={() => setCur(cur === p ? null : p)} aria-pressed={cur === p} aria-label={p}
            className={`flex min-h-14 min-w-14 items-center justify-center rounded-xl border-2 bg-white p-2 ${cur === p ? "border-[var(--color-primary)] shadow-lg" : "border-transparent"}`}><Shape id={p} cells={shape(p)} size={14} /></button>
        ))}
      </div>
    </Panel>
  );
}

/** Двенадцать фигур с буквами — рисунок внутри статьи. */
export function PentominoSet() {
  return (
    <div className="my-6 grid grid-cols-4 gap-2 sm:grid-cols-6" dir="ltr">
      {Object.keys(BASE).map((p) => (
        <div key={p} className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-[var(--color-border)]/70 bg-white p-3">
          <div className="flex h-20 items-center"><Shape id={p} cells={cellsOf(BASE[p])} size={15} /></div>
          <b>{p}</b>
        </div>
      ))}
    </div>
  );
}
