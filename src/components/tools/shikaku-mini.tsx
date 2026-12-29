"use client";

// Мини-шикаку для статьи: 6 маленьких полей с единственным решением (проверено перебором).
// Прямоугольник — два нажатия по противоположным углам; нажатие на готовый — убрать. Без слов.
// 🔒 Это образец к разбору, не замена игры в приложении: поля фиксированы, уровней нет.

import { useState } from "react";
import { ChevronRight, RotateCcw } from "lucide-react";

type Clue = [x: number, y: number, area: number];
const BOARDS: [size: number, clues: Clue[]][] = [
  [5, [[0, 0, 4], [4, 2, 5], [1, 2, 6], [2, 1, 4], [3, 1, 2], [3, 3, 2], [1, 4, 2]]],
  [5, [[0, 1, 2], [1, 0, 3], [3, 1, 6], [0, 2, 3], [3, 2, 2], [4, 4, 3], [2, 4, 6]]],
  [6, [[0, 3, 4], [1, 0, 4], [5, 0, 6], [1, 1, 6], [4, 2, 2], [2, 3, 4], [2, 4, 8], [4, 4, 2]]],
  [6, [[0, 1, 4], [1, 0, 4], [2, 0, 2], [3, 1, 4], [4, 0, 6], [2, 3, 4], [4, 5, 3], [5, 5, 3], [1, 5, 4], [3, 4, 2]]],
  [7, [[3, 0, 5], [5, 2, 4], [6, 5, 7], [2, 1, 8], [4, 3, 3], [0, 6, 4], [1, 6, 8], [3, 5, 4], [4, 4, 4], [4, 6, 2]]],
  [7, [[0, 0, 4], [2, 0, 6], [3, 3, 6], [4, 1, 2], [5, 0, 4], [6, 0, 4], [4, 2, 3], [2, 3, 8], [0, 4, 3], [6, 4, 2], [5, 5, 3], [3, 6, 2], [5, 6, 2]]],
];
const TINTS = ["#DBEAFE", "#FEF3C7", "#D1FAE5", "#EDE9FE", "#FFE4E6", "#CFFAFE", "#FFEDD5", "#ECFCCB"];

interface Rect { x: number; y: number; w: number; h: number }
const inside = (r: Rect, x: number, y: number) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;

export function ShikakuMini() {
  const [k, setK] = useState(0);
  const [rects, setRects] = useState<Rect[]>([]);
  const [from, setFrom] = useState<[number, number] | null>(null);
  const [size, clues] = BOARDS[k];
  const valid = (r: Rect) => {
    const c = clues.filter(([x, y]) => inside(r, x, y));
    return c.length === 1 && c[0][2] === r.w * r.h;
  };
  const won = rects.reduce((s, r) => s + (valid(r) ? r.w * r.h : 0), 0) === size * size;

  const tap = (x: number, y: number) => {
    if (won) return;
    const hit = rects.findIndex((r) => inside(r, x, y));
    if (!from && hit >= 0) return setRects(rects.filter((_, i) => i !== hit));
    if (!from) return setFrom([x, y]);
    const r = { x: Math.min(from[0], x), y: Math.min(from[1], y), w: Math.abs(from[0] - x) + 1, h: Math.abs(from[1] - y) + 1 };
    setFrom(null);
    const clash = (q: Rect) => q.x < r.x + r.w && r.x < q.x + q.w && q.y < r.y + r.h && r.y < q.y + q.h;
    setRects([...rects.filter((q) => !clash(q)), r]);
  };
  const go = (n: number) => { setK(n); setRects([]); setFrom(null); };

  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-5 shadow-inner sm:p-7" dir="ltr">
      <div className="mx-auto grid max-w-sm overflow-hidden rounded-2xl border-2 border-[var(--color-text)] bg-white" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
        {Array.from({ length: size * size }, (_, i) => {
          const x = i % size, y = Math.floor(i / size);
          const n = rects.findIndex((r) => inside(r, x, y));
          const r = rects[n];
          const ok = r && valid(r);
          const edge = (on: boolean) => (on ? `2px solid ${ok ? "#1E293B" : "#EF4444"}` : "1px solid #E2E8F0");
          const clue = clues.find((c) => c[0] === x && c[1] === y);
          const picked = from && from[0] === x && from[1] === y;
          return (
            <button key={i} type="button" onClick={() => tap(x, y)} aria-label={`${x + 1}:${y + 1}${clue ? ` = ${clue[2]}` : ""}`}
              className="flex aspect-square items-center justify-center text-xl font-black tabular-nums text-[var(--color-text)]"
              style={{
                background: picked ? "#93C5FD" : r ? (ok ? TINTS[clues.findIndex((c) => inside(r, c[0], c[1])) % TINTS.length] : "#FEE2E2") : "#fff",
                borderLeft: edge(!!r && x === r.x), borderRight: edge(!!r && x === r.x + r.w - 1),
                borderTop: edge(!!r && y === r.y), borderBottom: edge(!!r && y === r.y + r.h - 1),
              }}>
              {clue?.[2]}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(k)} aria-label="↺" className="rounded-full border border-[var(--color-border)] bg-white p-3"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
        <span className="min-w-20 text-center text-xl font-black tabular-nums" aria-live="polite">{won ? "🎉" : `${k + 1} / ${BOARDS.length}`}</span>
        <button type="button" onClick={() => go((k + 1) % BOARDS.length)} aria-label="→" className={`rounded-full p-3 ${won ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white"}`}><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </div>
  );
}
