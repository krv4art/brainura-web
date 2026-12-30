"use client";

// День недели по дате: 10 дат, семь ответов. Даты и названия дней посчитаны на сервере (Intl с полным
// набором языков): в браузере некоторых языков нет. Ниже — проверка своей даты.

import { useState } from "react";
import { Dots, Panel, Score, StartButton } from "./mini-ui";

const ROUNDS = 10;
export interface WeekdayData { days: string[]; dates: { text: string; day: number }[] }

export function WeekdayTrainer({ data, start, again }: { data: WeekdayData; start: string; again: string }) {
  const [order, setOrder] = useState<number[] | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [own, setOwn] = useState("");
  const begin = () => {
    const a = data.dates.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    setOrder(a.slice(0, ROUNDS)); setMarks([]); setPicked(null);
  };
  const n = marks.length - (picked === null ? 0 : 1);
  const now = order && n < ROUNDS ? data.dates[order[n]] : null;
  const pick = (d: number) => {
    if (!now || picked !== null) return;
    setPicked(d);
    setMarks((m) => [...m, d === now.day]);
    setTimeout(() => setPicked(null), 1300);
  };
  const [y, m, d] = own.split("-").map(Number);
  const ownDay = y > 1752 ? (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7 : null;
  return (
    <Panel>
      <Dots n={ROUNDS} marks={marks} />
      {!order ? <div className="flex h-40 items-center justify-center"><StartButton onClick={begin}>{start}</StartButton></div>
        : !now ? <Score text={`${marks.filter(Boolean).length} / ${ROUNDS}`} again={again} onAgain={begin} />
        : (
          <>
            <p className="mt-6 text-center text-3xl font-black text-[var(--color-text)]">{now.text}</p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {data.days.map((name, i) => (
                <button key={i} type="button" onClick={() => pick(i)} disabled={picked !== null}
                  className={`rounded-xl border px-2 py-3 font-semibold ${picked === null ? "border-[var(--color-border)] bg-white hover:shadow-md" : i === now.day ? "border-emerald-500 bg-emerald-100" : i === picked ? "border-red-400 bg-red-100" : "border-[var(--color-border)] bg-white opacity-60"}`}>{name}</button>
              ))}
            </div>
          </>
        )}
      <label className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-[var(--color-border)] pt-5">
        <span aria-hidden="true" className="text-2xl">📅</span>
        <input type="date" min="1753-01-01" max="2999-12-31" value={own} onChange={(e) => setOwn(e.target.value)} className="rounded-xl border border-[var(--color-border)] bg-white px-4 py-2 font-semibold" />
        <output className="min-w-24 text-lg font-bold text-[var(--color-primary)]">{ownDay === null ? "" : data.days[ownDay]}</output>
      </label>
    </Panel>
  );
}
