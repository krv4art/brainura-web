"use client";

// Ход конём: обойти все клетки по одному разу. Доска 5 × 5, 6 × 6 или 8 × 8, на клетках — номер хода,
// на доступных — сколько выходов останется (правило Варнсдорфа: идти туда, где меньше). Лампочка делает такой ход. Без слов.

import { useState } from "react";
import { Lightbulb, RotateCcw, Undo2 } from "lucide-react";
import { Choice, Panel } from "./mini-ui";

const JUMPS = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];

function moves(n: number, i: number, used: Set<number>) {
  const r = Math.floor(i / n), c = i % n;
  return JUMPS.map(([a, b]) => [r + a, c + b]).filter(([y, x]) => y >= 0 && x >= 0 && y < n && x < n).map(([y, x]) => y * n + x).filter((k) => !used.has(k));
}
/** Дойти до конца: правило Варнсдорфа, при тупике — возврат. Ограничено по числу шагов. */
function finish(n: number, path: number[]): number[] | null {
  const used = new Set(path), p = [...path];
  let left = 60000;
  const go = (): boolean => {
    if (p.length === n * n) return true;
    if (--left < 0) return false;
    const next = moves(n, p[p.length - 1], used).map((k) => { used.add(k); const d = moves(n, k, used).length; used.delete(k); return [d, k]; }).sort((a, b) => a[0] - b[0]);
    for (const [, k] of next) { p.push(k); used.add(k); if (go()) return true; p.pop(); used.delete(k); }
    return false;
  };
  return go() ? p : null;
}

export function KnightsTour() {
  const [n, setN] = useState(5);
  const [path, setPath] = useState<number[]>([]);
  const used = new Set(path);
  const cur = path[path.length - 1];
  const open = path.length ? moves(n, cur, used) : [];
  const done = path.length === n * n;
  const stuck = path.length > 0 && !done && !open.length;
  const exits = (k: number) => moves(n, k, new Set([...path, k])).length;
  const tap = (k: number) => { if (!path.length || open.includes(k)) setPath([...path, k]); };
  const hint = () => {
    for (let len = path.length; len > 0; len--) { const f = finish(n, path.slice(0, len)); if (f) { setPath(len === path.length ? f.slice(0, len + 1) : path.slice(0, len)); return; } }
    setPath([0]);
  };
  return (
    <Panel>
      <Choice items={[5, 6, 8]} value={n} onPick={(v) => { setN(v); setPath([]); }} label={(v) => `${v} × ${v}`} />
      <div className="mt-4 flex items-center justify-center gap-3" dir="ltr">
        <span aria-live="polite" className={`whitespace-nowrap rounded-full px-4 py-2 text-xl font-black tabular-nums ${done ? "bg-emerald-100 text-emerald-800" : stuck ? "bg-red-50 text-red-600" : "bg-white"}`}>♞ {path.length}/{n * n}{done ? " ✓" : stuck ? " ✕" : ""}</span>
        <button type="button" onClick={() => setPath(path.slice(0, -1))} disabled={!path.length} aria-label="↶" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Undo2 className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => setPath([])} disabled={!path.length} aria-label="↺" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={hint} disabled={done} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      <div className="mx-auto mt-4 grid aspect-square w-full max-w-md overflow-hidden rounded-xl border border-[var(--color-border)]" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} dir="ltr">
        {Array.from({ length: n * n }, (_, k) => {
          const dark = (Math.floor(k / n) + (k % n)) % 2 === 1, at = path.indexOf(k), can = open.includes(k);
          return (
            <button key={k} type="button" onClick={() => tap(k)} aria-label={`${String.fromCharCode(97 + (k % n))}${n - Math.floor(k / n)}${at >= 0 ? ` ${at + 1}` : ""}`}
              className={`relative flex aspect-square items-center justify-center font-black tabular-nums ${n === 8 ? "text-base" : "text-xl"} ${k === cur ? "bg-[var(--color-primary)] text-white" : at >= 0 ? "bg-emerald-100 text-emerald-800" : dark ? "bg-slate-300" : "bg-white"}`}>
              {k === cur ? <span className={n === 8 ? "text-2xl" : "text-4xl"}>♞</span> : at >= 0 ? at + 1 : can ? <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-300 text-sm text-amber-900">{exits(k)}</span> : ""}
            </button>
          );
        })}
      </div>
    </Panel>
  );
}
