"use client";

// Тысяча человек и сигнал тревоги: сколько сигналов верные. Три ползунка — доля нужных, сколько из них поймали,
// сколько ложных тревог. Без слов: ● нужный, ○ обычный, 🔔 сигнал.

import { useState } from "react";
import { Panel } from "./mini-ui";

const N = 1000, COLS = 40;
const BASE = [1, 2, 5, 10, 20, 50, 100, 200, 300, 500];
const COLOR = { hit: "#059669", missed: "#FBBF24", false: "#F87171", rest: "#CBD5E1" };

export function ThousandPeople() {
  const [b, setB] = useState(3);
  const [hit, setHit] = useState(90);
  const [fa, setFa] = useState(9);
  const base = BASE[b];
  const good = Math.round((base * hit) / 100), bad = Math.round(((N - base) * fa) / 100);
  const share = good + bad ? Math.round((good / (good + bad)) * 100) : 0;
  const color = (i: number) => (i < good ? COLOR.hit : i < base ? COLOR.missed : i < base + bad ? COLOR.false : COLOR.rest);
  const row = (icon: React.ReactNode, value: string, now: number, min: number, max: number, set: (n: number) => void, label: string) => (
    <label className="flex items-center gap-3">
      <span className="flex w-20 shrink-0 items-center gap-1 text-lg" aria-hidden="true">{icon}</span>
      <input type="range" min={min} max={max} value={now} onChange={(e) => set(Number(e.target.value))} aria-label={label} aria-valuetext={value} className="h-8 min-w-0 flex-1 accent-[var(--color-primary)]" />
      <span className="w-24 text-end font-bold tabular-nums">{value}</span>
    </label>
  );
  const dot = (c: string) => <i className="inline-block h-4 w-4 rounded-full" style={{ background: c }} />;
  return (
    <Panel>
      <div dir="ltr">
        <svg viewBox={`0 0 ${COLS * 10} ${(N / COLS) * 10}`} className="mx-auto block w-full max-w-xl rounded-2xl bg-white p-2" role="img" aria-label={`${good} / ${good + bad}`}>
          {Array.from({ length: N }, (_, i) => {
            // Заполняем столбцами: нужные слева, за ними ложные тревоги.
            const x = Math.floor(i / (N / COLS)), y = i % (N / COLS);
            return <circle key={i} cx={x * 10 + 5} cy={y * 10 + 5} r={4} fill={color(i)} />;
          })}
        </svg>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xl font-black tabular-nums" aria-live="polite">
          <span>🔔</span>
          <span className="flex items-center gap-1.5 text-emerald-700">{dot(COLOR.hit)}{good}</span><span>+</span>
          <span className="flex items-center gap-1.5 text-red-500">{dot(COLOR.false)}{bad}</span><span>→</span>
          <span className="flex items-center gap-1.5">{dot(COLOR.hit)}<b className="text-gradient text-4xl">{share}%</b></span>
        </div>
        <div className="mx-auto mt-4 max-w-xl space-y-1 rounded-2xl bg-white p-4">
          {row(<>{dot(COLOR.hit)}{dot(COLOR.missed)}</>, `${base} / ${N}`, b, 0, BASE.length - 1, setB, "● / 1000")}
          {row(<>🔔{dot(COLOR.hit)}</>, `${hit}%`, hit, 50, 100, setHit, "🔔 ●")}
          {row(<>🔔{dot(COLOR.false)}</>, `${fa}%`, fa, 0, 30, setFa, "🔔 ✕")}
        </div>
      </div>
    </Panel>
  );
}
