"use client";

// Пары с разбором: сколько ходов ушло против игрока, который помнит всё, и против того, кто не помнит ничего.
// Ход впустую (карточку уже видели, но пару не собрали) отмечен красной точкой. Средние — точный расчёт, не догадка.

import { useEffect, useRef, useState } from "react";
import { Choice, Panel, Score, StartButton } from "./mini-ui";

const FACES = ["🍎", "🍋", "🍇", "🐢", "🚲", "⭐", "🎈", "🔑", "🌵", "🐙", "🥕", "⚽"];
const MIND: Record<number, number> = { 6: 9, 8: 12, 12: 19 };
const deal = (n: number) => { const d = Array.from({ length: n * 2 }, (_, i) => i % n); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };

export function PairsMoves({ start, again }: { start: string; again: string }) {
  const [n, setN] = useState(8);
  const [deck, setDeck] = useState<number[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  const [log, setLog] = useState<boolean[]>([]); // true — ход не потерян
  const seen = useRef(new Set<number>());
  const begin = (size = n) => { setN(size); setDeck(deal(size)); setOpen([]); setDone([]); setLog([]); seen.current = new Set(); };
  useEffect(() => {
    if (open.length < 2) return;
    const [a, b] = open, ok = deck[a] === deck[b];
    const id = setTimeout(() => { if (ok) setDone((d) => [...d, a, b]); setOpen([]); }, ok ? 450 : 1000);
    return () => clearTimeout(id);
  }, [open, deck]);
  const tap = (i: number) => {
    if (open.length > 1 || open.includes(i) || done.includes(i)) return;
    const next = [...open, i];
    if (next.length === 2) {
      const [a, b] = next, twin = deck.findIndex((v, k) => v === deck[a] && k !== a);
      const known = seen.current.has(twin); // пара к первой карточке уже была на виду
      const again2 = seen.current.has(b);
      setLog([...log, deck[a] === deck[b] || (!known && !again2)]);
      seen.current.add(a);
      seen.current.add(b);
    }
    setOpen(next);
  };
  const over = deck.length > 0 && done.length === deck.length;
  const bar = (icon: string, v: number, me?: boolean) => (
    <span className="flex w-full max-w-sm items-center gap-2"><span className="w-8 text-xl" aria-hidden="true">{icon}</span><span className="h-5 flex-1 overflow-hidden rounded-full bg-white"><i className={`block h-full rounded-full ${me ? "btn-gradient" : "bg-slate-300"}`} style={{ width: `${Math.min(100, (v / (n * n)) * 100)}%` }} /></span><b className="w-10 text-end tabular-nums">{v}</b></span>
  );
  return (
    <Panel>
      <Choice items={[6, 8, 12]} value={n} onPick={(v) => begin(v)} label={(v) => `${v} × 2`} />
      {over ? <div className="mt-4"><Score text={`${log.length}`} again={again} onAgain={() => begin()} sub={<div className="flex w-full flex-col items-center gap-2" dir="ltr">{bar("🧠", MIND[n])}{bar("🙂", log.length, true)}{bar("🎲", n * n)}</div>} /></div>
        : !deck.length ? <div className="flex min-h-56 items-center justify-center"><StartButton onClick={() => begin()}>{start}</StartButton></div> : (
          <>
            <div className={`mx-auto mt-4 grid max-w-md gap-2 ${n === 12 ? "grid-cols-6" : "grid-cols-4"}`} dir="ltr">
              {deck.map((v, i) => { const up = open.includes(i) || done.includes(i); return <button key={i} type="button" onClick={() => tap(i)} aria-label={up ? FACES[v] : `${i + 1}`} data-v={v} className={`flex aspect-square items-center justify-center rounded-2xl text-3xl ${done.includes(i) ? "bg-emerald-100" : up ? "bg-white shadow" : "btn-gradient"}`}>{up ? FACES[v] : ""}</button>; })}
            </div>
            <div className="mt-4 flex min-h-6 flex-wrap items-center justify-center gap-1.5" dir="ltr"><b className="me-1 text-xl tabular-nums">{log.length}</b>{log.map((ok, i) => <i key={i} className={`h-2.5 w-2.5 rounded-full ${ok ? "bg-emerald-500" : "bg-red-400"}`} />)}</div>
          </>
        )}
    </Panel>
  );
}
