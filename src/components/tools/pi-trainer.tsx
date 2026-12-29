"use client";

// Тренажёр числа пи: набирайте знаки после запятой, пока не ошибётесь. Лучший результат — в браузере.
// Знаки посчитаны формулой Мэчина и сверены с известным началом.

import { useEffect, useState } from "react";
import { Eye, RotateCcw } from "lucide-react";
import { loadBest, saveBest } from "./storage";

const PI = "14159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706798214808651328230664709384460955058223172535940812848111745028410270193852110555964462294895493038196";

export function PiTrainer({ again }: { again: string }) {
  const [n, setN] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [peek, setPeek] = useState(false);
  const [best, setBest] = useState<number | null>(null);
  useEffect(() => setBest(loadBest("pi-digits")), []);

  const press = (d: string) => {
    if (wrong || n >= PI.length) return;
    setPeek(false);
    if (PI[n] === d) setN(n + 1);
    else {
      setWrong(true);
      if (n) setBest(saveBest("pi-digits", n, "max"));
    }
  };
  const groups = (PI.slice(0, n).match(/.{1,4}/g) ?? []).slice(-12);
  const cut = Math.ceil(n / 4) > 12;

  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-5 shadow-inner sm:p-7" dir="ltr">
      <div className="flex items-baseline justify-between">
        <p className="text-gradient py-1 text-5xl font-black leading-normal tabular-nums" aria-live="polite">{n}</p>
        {best !== null && <p className="text-lg font-bold tabular-nums text-[var(--color-text-secondary)]">🏆 {best}</p>}
      </div>
      <div className="mt-2 min-h-32 break-words rounded-2xl bg-white p-4 font-mono text-xl font-bold leading-relaxed text-[var(--color-text)]">
        <span>{cut ? "…" : "π = 3."}</span>{" "}
        {groups.map((g, i) => <span key={i} className="mr-2 inline-block">{g}</span>)}
        {(peek || wrong) && <span className={`rounded px-1 ${wrong ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-700"}`}>{PI.slice(n, n + 4)}</span>}
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {"1234567890".split("").map((d) => (
          <button key={d} type="button" disabled={wrong} onClick={() => press(d)} className="rounded-xl border border-[var(--color-border)] bg-white py-3 text-2xl font-bold tabular-nums transition active:scale-95 disabled:opacity-40">{d}</button>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" onClick={() => setPeek(true)} disabled={wrong} aria-label="👁" className="rounded-full border border-[var(--color-border)] bg-white px-5 py-2 disabled:opacity-40"><Eye className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => { setN(0); setWrong(false); setPeek(false); }} className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2 font-semibold" dir="auto"><RotateCcw className="h-4 w-4" aria-hidden="true" />{again}</button>
      </div>
    </div>
  );
}
