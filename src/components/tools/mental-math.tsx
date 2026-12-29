"use client";

// Устный счёт: 10 примеров на приёмы из статьи (×11, квадраты на 5, ×25, ×9, почти круглые числа).
// Слова — только «Начать/Ещё раз/Ошибки» и единица секунд, приходят со страницы.

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

interface Task {
  q: string;
  a: number;
}
const N = 10;
const r = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const MAKERS: (() => Task)[] = [
  () => { const x = r(12, 89); return { q: `${x} × 11`, a: x * 11 }; },
  () => { const x = r(1, 9) * 10 + 5; return { q: `${x} × ${x}`, a: x * x }; },
  () => { const x = r(3, 20) * 4; return { q: `${x} × 25`, a: x * 25 }; },
  () => { const x = r(12, 49); return { q: `${x} × 9`, a: x * 9 }; },
  () => { const x = r(130, 780), y = r(1, 5) * 100 - r(1, 3); return { q: `${x} + ${y}`, a: x + y }; },
  () => { const y = r(1, 4) * 100 - r(1, 3), x = y + r(60, 400); return { q: `${x} − ${y}`, a: x - y }; },
  () => { const x = r(12, 48) * 2; return { q: `${x} × 5`, a: x * 5 }; },
];

export function MentalMath({ start, again, errors, sec }: { start: string; again: string; errors: string; sec: string }) {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [n, setN] = useState(0);
  const [val, setVal] = useState("");
  const [bad, setBad] = useState(0);
  const [shake, setShake] = useState(false);
  const [time, setTime] = useState(0);
  const from = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const done = tasks && n >= N;

  useEffect(() => {
    if (tasks && !done) input.current?.focus();
  }, [tasks, n, done]);

  const begin = () => {
    const shift = r(0, MAKERS.length - 1);
    setTasks(Array.from({ length: N }, (_, i) => MAKERS[(i * 3 + shift) % MAKERS.length]()));
    setN(0);
    setBad(0);
    setVal("");
    from.current = performance.now();
  };
  const submit = () => {
    if (!tasks || done || !val) return;
    if (Number(val) === tasks[n].a) {
      if (n + 1 === N) setTime(Math.round((performance.now() - from.current) / 1000));
      setN(n + 1);
    } else {
      setBad(bad + 1);
      setShake(true);
      setTimeout(() => setShake(false), 350);
    }
    setVal("");
  };

  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-5 shadow-inner sm:p-7">
      <div className="h-2 overflow-hidden rounded-full bg-white" aria-hidden="true">
        <div className="btn-gradient h-full rounded-full transition-all" style={{ width: `${(n / N) * 100}%` }} />
      </div>
      <div className="mt-5 flex min-h-56 flex-col items-center justify-center rounded-2xl bg-white p-5 text-center" dir="ltr">
        {!tasks && (
          <>
            <p className="text-4xl font-black tabular-nums text-[var(--color-text)]" aria-hidden="true">43 × 11 = ?</p>
            <button type="button" onClick={begin} className="btn-gradient mt-6 rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg">{start}</button>
          </>
        )}
        {tasks && !done && (
          <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex w-full max-w-xs flex-col items-center gap-4">
            <p className="text-4xl font-black tabular-nums text-[var(--color-text)]" aria-live="polite">{tasks[n].q}</p>
            <div className="flex w-full gap-2">
              <input ref={input} value={val} onChange={(e) => setVal(e.target.value.replace(/\D/g, "").slice(0, 5))} inputMode="numeric" autoComplete="off" aria-label={tasks[n].q}
                className={`w-full rounded-xl border-2 px-4 py-3 text-center text-2xl font-bold tabular-nums ${shake ? "border-red-400 bg-red-50" : "border-[var(--color-border)]"}`} />
              <button type="submit" aria-label="=" className="btn-gradient rounded-xl px-5 text-2xl font-black text-white">=</button>
            </div>
          </form>
        )}
        {done && (
          <>
            <p className="text-gradient py-1 text-5xl font-black leading-normal tabular-nums">{sec.replace("{n}", String(time))}</p>
            <p className="mt-1 text-[var(--color-text-secondary)]" dir="auto">{errors}: <strong className="tabular-nums">{bad}</strong></p>
            <button type="button" onClick={begin} className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2 font-semibold"><RotateCcw className="h-4 w-4" aria-hidden="true" />{again}</button>
          </>
        )}
      </div>
    </div>
  );
}
