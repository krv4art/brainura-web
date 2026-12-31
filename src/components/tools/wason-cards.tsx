"use client";

// Задача Уэйсона: правило «A → 4» и четыре карточки; выбрать те, что нужно перевернуть. Второй раунд — то же
// правило в житейском виде («🍺 → 18+»). Слова правила — в тексте статьи, здесь только знаки.

import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { AgainButton, Panel } from "./mini-ui";

/** Карточки: видимая сторона, обратная, нужно ли переворачивать (P и не-Q). */
const SETS = [
  { rule: ["A", "4"], cards: [["A", "4", true], ["K", "4", false], ["4", "K", false], ["7", "A", true]] },
  { rule: ["🍺", "18+"], cards: [["🍺", "22", true], ["🥤", "16", false], ["25", "🍺", false], ["16", "🥤", true]] },
] as const;

export function WasonCards({ again }: { again: string }) {
  const [k, setK] = useState(0);
  const [on, setOn] = useState<number[]>([]);
  const [shown, setShown] = useState(false);
  const set = SETS[k];
  const right = set.cards.every((c, i) => c[2] === on.includes(i));
  const go = (next: number) => { setK(next); setOn([]); setShown(false); };
  return (
    <Panel>
      <p className="flex items-center justify-center gap-4 text-3xl font-black text-[var(--color-text)]" dir="ltr">{set.rule[0]} <ArrowRight className="h-7 w-7 text-[var(--color-primary)]" aria-label="→" /> {set.rule[1]}</p>
      <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-4" dir="ltr">
        {set.cards.map(([front, back, need], i) => (
          <button key={i} type="button" disabled={shown} aria-pressed={on.includes(i)} onClick={() => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])}
            className={`relative flex aspect-[3/4] flex-col items-center justify-center rounded-2xl border-2 bg-white text-4xl font-black shadow-sm transition ${on.includes(i) ? "-translate-y-1 border-[var(--color-primary)] shadow-lg" : "border-[var(--color-border)]"} ${shown ? (need ? "bg-emerald-50" : "opacity-60") : ""}`}>
            {front}
            {shown && need && <span className="mt-1 text-lg text-[var(--color-text-secondary)]">↻ {back}</span>}
            {shown && (need === on.includes(i) ? <Check className="absolute end-1.5 top-1.5 h-5 w-5 text-emerald-600" aria-hidden="true" /> : <X className="absolute end-1.5 top-1.5 h-5 w-5 text-red-500" aria-hidden="true" />)}
          </button>
        ))}
      </div>
      <div className="mt-5 flex min-h-12 items-center justify-center gap-4">
        {!shown ? (
          <button type="button" disabled={!on.length} onClick={() => setShown(true)} aria-label="✓" className="btn-gradient rounded-full px-10 py-3 text-white shadow-lg disabled:opacity-40"><Check className="h-6 w-6" aria-hidden="true" /></button>
        ) : (
          <>
            <span className={`text-3xl font-black ${right ? "text-emerald-600" : "text-red-500"}`} aria-live="polite">{right ? "✓" : "✕"}</span>
            {k === 0 ? <button type="button" onClick={() => go(1)} aria-label="→" className="btn-gradient rounded-full px-8 py-3 text-white shadow-lg"><ArrowRight className="h-6 w-6" aria-hidden="true" /></button> : <AgainButton onClick={() => go(0)}>{again}</AgainButton>}
          </>
        )}
      </div>
    </Panel>
  );
}
