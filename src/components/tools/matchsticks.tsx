"use client";

// Спички: переложить одну, чтобы равенство стало верным. Нажать спичку, потом пустое место. Решение у каждой задачи
// одно (перебор всех ходов), знак «=» не трогаем. Лампочка показывает, какую спичку взять.

import { useState } from "react";
import { ChevronRight, Lightbulb } from "lucide-react";
import { Dots, Panel } from "./mini-ui";

const SEG = [0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f];
// Задача и ответ.
const TASKS = [["6+2=9", "6+3=9"], ["4+3=9", "4+5=9"], ["0-4=5", "9-4=5"], ["5+7=2", "9-7=2"], ["7-2=8", "7+2=9"], ["5+7=7", "6+1=7"], ["6-3=9", "8-3=5"], ["4-9=7", "4+3=7"], ["8+3=5", "6+3=9"], ["3-7=8", "9-1=8"]];
const PLUS = 21;
const encode = (q: string) => { const s = new Set<number>(); [0, 2, 4].forEach((p, k) => { for (let i = 0; i < 7; i++) if ((SEG[Number(q[p])] >> i) & 1) s.add(k * 7 + i); }); if (q[1] === "+") s.add(PLUS); return s; };
const digit = (s: Set<number>, k: number) => SEG.indexOf(Array.from({ length: 7 }, (_, i) => (s.has(k * 7 + i) ? 1 << i : 0)).reduce((a, b) => a + b, 0));
const valid = (s: Set<number>) => { const [a, b, c] = [0, 1, 2].map((k) => digit(s, k)); return a >= 0 && b >= 0 && c >= 0 && (s.has(PLUS) ? a + b : a - b) === c; };

// Положение спички: центр и угол. Цифра 50 × 100.
const X = [10, 116, 222], Y = 12, L = 46;
const POS: [number, number, boolean][] = [[25, 0, true], [50, 25, false], [50, 75, false], [25, 100, true], [0, 75, false], [0, 25, false], [25, 50, true]];
const place = (i: number): [number, number, boolean] => (i === PLUS ? [88, Y + 50, false] : [X[Math.floor(i / 7)] + POS[i % 7][0], Y + POS[i % 7][1], POS[i % 7][2]]);

function Match({ x, y, flat, len = L, fixed, lift, tone }: { x: number; y: number; flat: boolean; len?: number; fixed?: boolean; lift?: boolean; tone?: string }) {
  return (
    <g transform={`translate(${x} ${lift ? y - 5 : y}) rotate(${flat ? 90 : 0})`} opacity={fixed ? 0.75 : 1}>
      <rect x={-2.6} y={-len / 2 + 3} width={5.2} height={len - 6} rx={1.5} fill={tone ?? "#E3B878"} stroke="#B98A46" strokeWidth={0.6} />
      <ellipse cx={0} cy={-len / 2 + 5} rx={4} ry={5.5} fill="#C2410C" />
    </g>
  );
}

export function Matchsticks() {
  const [k, setK] = useState(0);
  const [set, setSet] = useState(() => encode(TASKS[0][0]));
  const [taken, setTaken] = useState<number | null>(null);
  const [bad, setBad] = useState(false);
  const [hint, setHint] = useState(false);
  const [clean, setClean] = useState(true);
  const [marks, setMarks] = useState<boolean[]>([]);
  const won = marks.length > k;
  const goal = encode(TASKS[k][1]), from = [...encode(TASKS[k][0])].find((i) => !goal.has(i));

  const tap = (i: number) => {
    if (won || bad) return;
    if (set.has(i)) return setTaken(taken === i ? null : i);
    if (taken === null) return;
    const next = new Set(set);
    next.delete(taken);
    next.add(i);
    setSet(next);
    setTaken(null);
    if (valid(next)) return setMarks([...marks, clean]);
    setBad(true);
    setClean(false);
    setTimeout(() => { setSet(encode(TASKS[k][0])); setBad(false); }, 900);
  };
  const go = () => { const n = (k + 1) % TASKS.length; if (!n) setMarks([]); setK(n); setSet(encode(TASKS[n][0])); setTaken(null); setHint(false); setClean(true); };
  const slots = Array.from({ length: 22 }, (_, i) => i);
  return (
    <Panel>
      <Dots n={TASKS.length} marks={marks} />
      <div className={`mx-auto mt-4 max-w-lg rounded-2xl p-2 ${won ? "bg-emerald-100" : bad ? "bg-red-100" : "bg-white"}`} dir="ltr">
        <svg viewBox="-8 0 298 126" className="w-full select-none" role="group" aria-label={TASKS[k][0]}>
          <Match x={88} y={Y + 50} flat len={30} fixed />
          {[-9, 9].map((d) => <Match key={d} x={194} y={Y + 50 + d} flat len={32} fixed />)}
          {slots.map((i) => {
            const [x, y, flat] = place(i), on = set.has(i), len = i === PLUS ? 30 : L;
            return (
              <g key={i} onClick={() => tap(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(i); } }} role="button" tabIndex={on || taken !== null ? 0 : -1} aria-label={`${i + 1}`} aria-pressed={taken === i} className="cursor-pointer outline-none focus-visible:opacity-70">
                <rect x={flat ? x - 17 : x - 12} y={flat ? y - 12 : y - 17} width={flat ? 34 : 24} height={flat ? 24 : 34} fill="transparent" />
                {on ? <Match x={x} y={y} flat={flat} len={len} lift={taken === i} tone={taken === i ? "#93C5FD" : hint && i === from && !won ? "#FDE047" : undefined} />
                  : taken !== null && <rect x={flat ? x - len / 2 + 4 : x - 3} y={flat ? y - 3 : y - len / 2 + 4} width={flat ? len - 8 : 6} height={flat ? 6 : len - 8} rx={3} fill="none" stroke="#94A3B8" strokeDasharray="4 3" />}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-4 flex items-center justify-center gap-4" dir="ltr">
        <button type="button" onClick={() => { setHint(true); setClean(false); }} disabled={won} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
        <span className="min-w-28 text-center text-xl font-black tabular-nums text-emerald-600" aria-live="polite">{won ? TASKS[k][1].replace("-", "−").replace(/([+−=])/g, " $1 ") : <span className="text-[var(--color-text-secondary)]">{k + 1} / {TASKS.length}</span>}</span>
        <button type="button" onClick={go} disabled={!won} aria-label="→" className={`rounded-full p-3 ${won ? "btn-gradient text-white shadow-lg" : "border border-[var(--color-border)] bg-white opacity-40"}`}><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </Panel>
  );
}
