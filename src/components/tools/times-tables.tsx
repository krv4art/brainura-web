"use client";

// Таблица умножения 2–9 с возвратом ошибок: неверный пример приходит снова через три других. Сетка внизу
// запоминает, что даётся сразу (зелёный), а что нет (красный). «21» — все произведения без 1, 2, 5 и 10.

import { useEffect, useRef, useState } from "react";
import { shuffle } from "@/lib/shuffle";
import { AgainButton, Choice, Panel, StartButton } from "./mini-ui";

type Card = [number, number];
const D = [2, 3, 4, 5, 6, 7, 8, 9];
const HARD = [3, 4, 6, 7, 8, 9];
const deck = (v: number): Card[] => shuffle(v === 21 ? HARD.flatMap((a, i) => HARD.slice(i).map((b): Card => (Math.random() < 0.5 ? [a, b] : [b, a]))) : D.map((b): Card => (Math.random() < 0.5 ? [v, b] : [b, v])));

export function TimesTables({ start, again, errors, sec }: { start: string; again: string; errors: string; sec: string }) {
  const [table, setTable] = useState(7);
  const [queue, setQueue] = useState<Card[] | null>(null);
  const [val, setVal] = useState("");
  const [show, setShow] = useState<Card | null>(null);
  const [bad, setBad] = useState(0);
  const [time, setTime] = useState(0);
  const [known, setKnown] = useState<Record<string, boolean>>({});
  const missed = useRef(new Set<string>());
  const from = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const key = (c: Card) => [...c].sort().join("x");
  const done = queue?.length === 0;
  const total = table === 21 ? 21 : 8;

  useEffect(() => { if (queue?.length && !show) input.current?.focus(); }, [queue, show]);

  const begin = (v = table) => {
    setTable(v);
    setQueue(deck(v));
    setVal("");
    setBad(0);
    setShow(null);
    missed.current = new Set();
    from.current = performance.now();
  };
  const submit = () => {
    if (!queue?.length || show || !val) return;
    const [c, ...rest] = queue;
    const right = Number(val) === c[0] * c[1];
    setVal("");
    if (right) {
      setKnown({ ...known, [key(c)]: !missed.current.has(key(c)) });
      if (!rest.length) setTime(Math.round((performance.now() - from.current) / 1000));
      return setQueue(rest);
    }
    missed.current.add(key(c));
    setKnown({ ...known, [key(c)]: false });
    setBad(bad + 1);
    setShow(c);
    setTimeout(() => {
      setShow(null);
      setQueue([...rest.slice(0, 3), c, ...rest.slice(3)]);
    }, 1800);
  };
  const c = queue?.[0];
  return (
    <Panel>
      <Choice items={[...D, 21]} value={table} onPick={(v) => { setTable(v); setQueue(null); }} label={(v) => (v === 21 ? "★ 21" : `× ${v}`)} />
      <div className="mt-4 flex min-h-48 flex-col items-center justify-center rounded-2xl bg-white p-5 text-center" dir="ltr">
        {!queue && (
          <>
            <p className="text-4xl font-black tabular-nums" aria-hidden="true">{table === 21 ? "6 × 8" : `${table} × 8`} = ?</p>
            <div className="mt-5"><StartButton onClick={() => begin()}>{start}</StartButton></div>
          </>
        )}
        {c && (
          <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex w-full max-w-xs flex-col items-center gap-4">
            <p className={`text-4xl font-black tabular-nums ${show ? "text-red-500" : ""}`} aria-live="polite">{c[0]} × {c[1]}{show ? ` = ${c[0] * c[1]}` : ""}</p>
            <div className="flex w-full gap-2">
              <input ref={input} value={val} onChange={(e) => setVal(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" autoComplete="off" aria-label={`${c[0]} × ${c[1]}`}
                className="w-full rounded-xl border-2 border-[var(--color-border)] px-4 py-3 text-center text-2xl font-bold tabular-nums" />
              <button type="submit" aria-label="=" className="btn-gradient rounded-xl px-5 text-2xl font-black text-white">=</button>
            </div>
            <p className="font-semibold tabular-nums text-[var(--color-text-secondary)]">{total - queue.length} / {total}</p>
          </form>
        )}
        {done && (
          <>
            <p className="text-gradient py-1 text-5xl font-black leading-normal tabular-nums">{sec.replace("{n}", String(time))}</p>
            <p className="mb-4 mt-1 text-[var(--color-text-secondary)]" dir="auto">{errors}: <strong className="tabular-nums">{bad}</strong></p>
            <AgainButton onClick={() => begin()}>{again}</AgainButton>
          </>
        )}
      </div>
      <div className="mx-auto mt-4 grid max-w-sm gap-0.5 text-center text-xs font-bold tabular-nums sm:text-sm" style={{ gridTemplateColumns: "repeat(9, 1fr)" }} dir="ltr">
        {[1, ...D].flatMap((a) => [1, ...D].map((b) => {
          const k = known[key([a, b])];
          const head = a === 1 || b === 1;
          return <span key={`${a}-${b}`} className={`rounded py-1.5 ${head ? "text-[var(--color-primary)]" : k === undefined ? "bg-white text-slate-400" : k ? "bg-emerald-200 text-emerald-900" : "bg-red-200 text-red-900"}`}>{a === 1 && b === 1 ? "×" : head ? a * b : k === undefined ? "·" : a * b}</span>;
        }))}
      </div>
    </Panel>
  );
}
