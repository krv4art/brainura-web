"use client";

// Делимость на 7: число → шаги «отбросить последнюю цифру, вычесть её дважды» до маленького числа. Ниже — тренажёр.

import { useState } from "react";
import { Dices } from "lucide-react";
import { Panel } from "./mini-ui";

function chain(n: number) {
  const out: { a: number; d: number; r: number }[] = [];
  let x = n;
  while (x > 70) { const a = Math.floor(x / 10), d = x % 10; const r = Math.abs(a - 2 * d); out.push({ a, d, r }); x = r; }
  return { steps: out, last: x };
}
const task = () => { const k = 15 + Math.floor(Math.random() * 130); return Math.random() < 0.5 ? k * 7 : k * 7 + 1 + Math.floor(Math.random() * 6); };

export function SevenCheck() {
  const [text, setText] = useState("672");
  const [quiz, setQuiz] = useState<{ n: number; pick: boolean | null }>({ n: 413, pick: null });
  const [score, setScore] = useState([0, 0]);
  const n = Number(text || 0);
  const { steps, last } = chain(n);
  const yes = n % 7 === 0;
  const answer = (v: boolean) => { if (quiz.pick !== null) return; const ok = v === (quiz.n % 7 === 0); setQuiz({ ...quiz, pick: v }); setScore([score[0] + (ok ? 1 : 0), score[1] + 1]); };
  const solved = quiz.pick !== null;
  return (
    <Panel>
      <div className="flex items-center justify-center gap-3" dir="ltr">
        <input inputMode="numeric" value={text} onChange={(e) => setText(e.target.value.replace(/\D/g, "").slice(0, 9))} aria-label="÷ 7" className="w-52 rounded-2xl border-2 border-[var(--color-border)] bg-white px-4 py-3 text-center text-3xl font-black tabular-nums focus:border-[var(--color-primary)] focus:outline-none" />
        <span className={`rounded-2xl px-4 py-3 text-2xl font-black ${yes ? "bg-emerald-100 text-emerald-800" : "bg-red-50 text-red-600"}`} aria-live="polite">÷ 7 {yes ? "✓" : "✕"}</span>
      </div>
      <ol className="mx-auto mt-4 max-w-sm space-y-2 text-center text-lg font-bold tabular-nums" dir="ltr">
        {steps.map((s, i) => <li key={i} className="rounded-xl bg-white px-3 py-2 shadow-sm">{s.a}<span className="text-[var(--color-primary)]">{s.d}</span> → {s.a} − 2 × <span className="text-[var(--color-primary)]">{s.d}</span> = {s.a - 2 * s.d}{s.a < 2 * s.d ? ` → ${s.r}` : ""}</li>)}
        <li className={`rounded-xl px-3 py-2 ${yes ? "bg-emerald-100 text-emerald-800" : "bg-white"}`}>{last} {last % 7 === 0 ? `= 7 × ${last / 7}` : `= 7 × ${Math.floor(last / 7)} + ${last % 7}`}</li>
      </ol>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-[var(--color-border)] pt-5" dir="ltr">
        <span className="min-w-24 text-center text-3xl font-black tabular-nums">{quiz.n}</span>
        {[true, false].map((v) => (
          <button key={String(v)} type="button" onClick={() => answer(v)} disabled={solved} aria-label={v ? "✓" : "✕"}
            className={`h-14 w-14 rounded-2xl border text-2xl font-black ${solved && v === (quiz.n % 7 === 0) ? "border-emerald-500 bg-emerald-100 text-emerald-800" : solved && quiz.pick === v ? "border-red-400 bg-red-50 text-red-600" : "border-[var(--color-border)] bg-white"}`}>{v ? "✓" : "✕"}</button>
        ))}
        <button type="button" onClick={() => setQuiz({ n: task(), pick: null })} aria-label="→" className="rounded-2xl border border-[var(--color-border)] bg-white p-3.5"><Dices className="h-6 w-6" aria-hidden="true" /></button>
        <span className="font-bold tabular-nums text-[var(--color-text-secondary)]">{score[0]} / {score[1]}</span>
      </div>
    </Panel>
  );
}
