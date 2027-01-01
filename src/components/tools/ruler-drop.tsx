"use client";

// Линейка: сколько сантиметров она пролетела до захвата → время реакции. t = √(2h/g). До пяти попыток, среднее.

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Panel } from "./mini-ui";

const ms = (cm: number) => Math.round(Math.sqrt((2 * cm) / 100 / 9.81) * 1000);

export function RulerDrop({ unitMs }: { unitMs: string }) {
  const [cm, setCm] = useState(18);
  const [tries, setTries] = useState<number[]>([]);
  const mean = tries.length ? Math.round(tries.reduce((a, b) => a + ms(b), 0) / tries.length) : null;
  return (
    <Panel>
      <div className="flex items-center justify-center gap-6 sm:gap-10" dir="ltr">
        <div className="relative h-64 w-16 rounded-lg border-2 border-amber-400 bg-amber-100" aria-hidden="true">
          {Array.from({ length: 31 }, (_, i) => (
            <span key={i} className={`absolute start-0 border-t ${i % 5 ? "w-3 border-amber-400" : "w-6 border-amber-700"}`} style={{ bottom: `${(i / 30) * 100}%` }} />
          ))}
          {[5, 10, 15, 20, 25].map((n) => <span key={n} className="absolute start-7 translate-y-1/2 text-xs font-bold text-amber-800" style={{ bottom: `${(n / 30) * 100}%` }}>{n}</span>)}
          <span className="absolute -end-9 translate-y-1/2 text-3xl" style={{ bottom: `${(cm / 30) * 100}%` }}>👌</span>
        </div>
        <div className="text-center">
          <p className="text-2xl font-black tabular-nums">{cm} cm</p>
          <p className="my-1 text-xl font-black" aria-hidden="true">↓</p>
          <p className="text-gradient py-1 text-4xl font-black leading-normal tabular-nums sm:text-5xl" aria-live="polite">{unitMs.replace("{n}", String(ms(cm)))}</p>
          <button type="button" onClick={() => tries.length < 5 && setTries([...tries, cm])} disabled={tries.length >= 5} aria-label="+" className="btn-gradient mt-3 rounded-full p-3 text-white shadow-lg disabled:opacity-40"><Plus className="h-6 w-6" aria-hidden="true" /></button>
        </div>
      </div>
      <input type="range" min={1} max={30} step={0.5} value={cm} onChange={(e) => setCm(Number(e.target.value))} aria-label="cm" dir="ltr" className="mx-auto mt-5 block w-full max-w-md accent-[var(--color-primary)]" />
      <div className="mt-4 flex min-h-11 flex-wrap items-center justify-center gap-2" dir="ltr">
        {tries.map((t, i) => (
          <button key={i} type="button" onClick={() => setTries(tries.filter((_, j) => j !== i))} aria-label={`✕ ${ms(t)}`} className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-bold tabular-nums shadow-sm">{ms(t)} <X className="h-3.5 w-3.5 opacity-50" aria-hidden="true" /></button>
        ))}
        {mean !== null && tries.length > 1 && <span className="rounded-full bg-emerald-100 px-4 py-1.5 font-black tabular-nums text-emerald-800">x̄ = {mean}</span>}
      </div>
    </Panel>
  );
}
