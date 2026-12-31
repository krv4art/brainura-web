"use client";

// Крестики-нолики с подсказкой по полному перебору: зелёная клетка — дальше победа, жёлтая — ничья, красная — проигрыш
// (при верной игре обеих сторон). Соперник: 🙂 ходит случайно, но видит победу за ход; 🤖 не ошибается.

import { useEffect, useState } from "react";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import { Choice, Panel } from "./mini-ui";

type Cell = "" | "X" | "O";
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const line = (b: Cell[]) => LINES.find(([x, y, z]) => b[x] && b[x] === b[y] && b[x] === b[z]);
const free = (b: Cell[]) => b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
const other = (p: Cell): Cell => (p === "X" ? "O" : "X");
const memo = new Map<string, number>();
/** Итог для того, кто ходит: 1 — победа, 0 — ничья, −1 — проигрыш. */
function value(b: Cell[], p: Cell): number {
  if (line(b)) return -1;
  const f = free(b);
  if (!f.length) return 0;
  const key = b.map((v) => v || "-").join("");
  const known = memo.get(key);
  if (known !== undefined) return known;
  const v = Math.max(...f.map((i) => after(b, i, p)));
  memo.set(key, v);
  return v;
}
const put = (b: Cell[], i: number, p: Cell) => b.map((v, k) => (k === i ? p : v));
const after = (b: Cell[], i: number, p: Cell) => 0 - value(put(b, i, p), other(p));
const any = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
function reply(b: Cell[], p: Cell, strong: boolean): number {
  const f = free(b);
  if (strong) { const best = Math.max(...f.map((i) => after(b, i, p))); return any(f.filter((i) => after(b, i, p) === best)); }
  const win = f.filter((i) => line(put(b, i, p)));
  return win.length ? win[0] : any(f);
}

const Mark = ({ v }: { v: Cell }) => v === "X"
  ? <svg viewBox="0 0 40 40" className="h-3/5 w-3/5" aria-hidden="true"><path d="M7 7L33 33M33 7L7 33" stroke="#2563EB" strokeWidth={6} strokeLinecap="round" /></svg>
  : v === "O" ? <svg viewBox="0 0 40 40" className="h-3/5 w-3/5" aria-hidden="true"><circle cx={20} cy={20} r={13} fill="none" stroke="#DB2777" strokeWidth={6} /></svg> : null;

export function TicTacToe() {
  const [me, setMe] = useState<Cell>("X");
  const [bot, setBot] = useState("🙂");
  const [b, setB] = useState<Cell[]>(Array(9).fill(""));
  const [help, setHelp] = useState(false);
  const [score, setScore] = useState([0, 0, 0]);
  const win = line(b), over = !!win || !free(b).length;
  const turn: Cell = free(b).length % 2 ? "X" : "O";

  useEffect(() => {
    if (over || turn === me) return;
    const id = setTimeout(() => play(b, reply(b, turn, bot === "🤖")), 450);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [b, me, bot]);

  function play(from: Cell[], i: number) {
    const p: Cell = free(from).length % 2 ? "X" : "O", next = put(from, i, p), l = line(next);
    setB(next);
    if (l || !free(next).length) setScore((s) => s.map((x, k) => (k === (l ? (p === me ? 0 : 2) : 1) ? x + 1 : x)));
  }
  const reset = (who = me) => { setMe(who); setB(Array(9).fill("")); };
  const tone = (i: number) => {
    if (win?.includes(i)) return "bg-emerald-200";
    if (!help || over || b[i] || turn !== me) return "bg-white";
    const v = after(b, i, me);
    return v > 0 ? "bg-emerald-200" : v < 0 ? "bg-red-200" : "bg-amber-100";
  };
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-center gap-4" dir="ltr">
        <Choice items={["X", "O"] as const} value={me as "X" | "O"} onPick={(v) => reset(v)} label={(v) => (v === "X" ? "✕ 1" : "◯ 2")} />
        <Choice items={["🙂", "🤖"] as const} value={bot as "🙂" | "🤖"} onPick={(v) => { setBot(v); reset(); }} />
      </div>
      <div className="mx-auto mt-4 grid max-w-72 grid-cols-3 gap-2" dir="ltr">
        {b.map((v, i) => <button key={i} type="button" disabled={!!v || over || turn !== me} onClick={() => play(b, i)} aria-label={`${Math.floor(i / 3) + 1}:${(i % 3) + 1} ${v}`} className={`flex aspect-square items-center justify-center rounded-2xl border border-[var(--color-border)] ${tone(i)}`}><Mark v={v} /></button>)}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4" dir="ltr">
        <button type="button" onClick={() => setHelp(!help)} aria-pressed={help} aria-label="👁" className={`rounded-full border border-[var(--color-border)] p-3 ${help ? "bg-amber-100" : "bg-white"}`}>{help ? <Eye className="h-5 w-5" aria-hidden="true" /> : <EyeOff className="h-5 w-5" aria-hidden="true" />}</button>
        <span className="min-w-28 text-center text-xl font-black tabular-nums" aria-live="polite"><span className="text-emerald-600">{score[0]}</span> : <span className="text-amber-500">{score[1]}</span> : <span className="text-red-500">{score[2]}</span></span>
        <button type="button" onClick={() => reset()} aria-label="↺" className={`rounded-full p-3 ${over ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white"}`}><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </Panel>
  );
}
