"use client";

// Тренажёр узоров «Сапёра»: ряд закрытых клеток над рядом чисел. Нажать клетку, где мины точно нет.
// Верный ответ считается перебором всех расстановок, подходящих под числа, поэтому ошибок в заданиях нет.
// Без слов; «Начать / Ещё раз» приходят со страницы.

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Panel, Dots, Score, StartButton } from "./mini-ui";

const W = 6, ROUNDS = 8;
const COLOR = ["", "#2563EB", "#16A34A", "#DC2626"];
interface Task { nums: number[]; safe: boolean[]; mine: boolean[] }

const numbers = (m: number) => Array.from({ length: W }, (_, i) => [i - 1, i, i + 1].filter((k) => k >= 0 && k < W && (m >> k) & 1).length);

function make(): Task {
  for (;;) {
    const m = 1 + Math.floor(Math.random() * ((1 << W) - 1));
    const nums = numbers(m);
    const key = nums.join();
    const fit = Array.from({ length: 1 << W }, (_, x) => x).filter((x) => numbers(x).join() === key);
    const safe = Array.from({ length: W }, (_, i) => fit.every((x) => !((x >> i) & 1)));
    const mine = Array.from({ length: W }, (_, i) => fit.every((x) => (x >> i) & 1));
    // Ноль под клеткой выдаёт ответ сразу — такие задания не берём.
    if (safe.some(Boolean) && nums.every((n) => n > 0) && mine.some(Boolean)) return { nums, safe, mine };
  }
}

export function MinesMini({ start, again }: { start: string; again: string }) {
  const [task, setTask] = useState<Task | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const done = marks.length >= ROUNDS && picked === null;
  const begin = () => { setMarks([]); setPicked(null); setTask(make()); };
  const tap = (i: number) => {
    if (!task || picked !== null) return;
    setPicked(i);
    setMarks((m) => [...m, task.safe[i]]);
    setTimeout(() => { setPicked(null); setTask(make()); }, 1600);
  };
  return (
    <Panel>
      <Dots n={ROUNDS} marks={marks} />
      {!task ? <div className="flex h-44 items-center justify-center"><StartButton onClick={begin}>{start}</StartButton></div>
        : done ? <Score text={`${marks.filter(Boolean).length} / ${ROUNDS}`} again={again} onAgain={begin} />
        : (
          <div className="mx-auto mt-5 grid max-w-md gap-1" style={{ gridTemplateColumns: `repeat(${W}, 1fr)` }} dir="ltr">
            {task.safe.map((ok, i) => (
              <button key={i} type="button" onClick={() => tap(i)} aria-label={String(i + 1)}
                className={`flex aspect-square items-center justify-center rounded-lg text-xl font-bold shadow-sm transition ${picked === null ? "bg-slate-300 hover:bg-slate-200" : ok ? "bg-emerald-200" : task.mine[i] ? "bg-red-200" : "bg-slate-200"} ${picked === i ? "ring-4 ring-[var(--color-primary)]" : ""}`}>
                {picked !== null && (ok ? <Check className="h-6 w-6 text-emerald-700" aria-hidden="true" /> : task.mine[i] ? <span aria-hidden="true">💣</span> : "?")}
              </button>
            ))}
            {task.nums.map((n, i) => (
              <span key={i} className="flex aspect-square items-center justify-center rounded-lg border border-[var(--color-border)] bg-white text-2xl font-black tabular-nums" style={{ color: COLOR[n] }}>{n}</span>
            ))}
            {picked !== null && !task.safe[picked] && <X className="col-span-full mx-auto mt-1 h-6 w-6 text-red-500" aria-hidden="true" />}
          </div>
        )}
    </Panel>
  );
}
