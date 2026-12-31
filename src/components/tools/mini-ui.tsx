// Общие детали маленьких интерактивов статей (запас, пачка 4 и дальше): панель, полоска раундов, итог, кнопка.

import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";

export function Panel({ children }: { children: ReactNode }) {
  return <div className="rounded-3xl bg-[var(--color-surface)] p-5 shadow-inner sm:p-7">{children}</div>;
}

export function Dots({ n, marks }: { n: number; marks: boolean[] }) {
  return (
    <div className="flex justify-center gap-1.5" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={`h-2 flex-1 rounded-full ${marks[i] === undefined ? "bg-[var(--color-border)]" : marks[i] ? "bg-emerald-500" : "bg-red-400"}`} />
      ))}
    </div>
  );
}

export function StartButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <button type="button" onClick={onClick} className="btn-gradient rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg">{children}</button>;
}

export function AgainButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2 font-semibold">
      <RotateCcw className="h-4 w-4" aria-hidden="true" />{children}
    </button>
  );
}

export function Score({ text, sub, again, onAgain }: { text: string; sub?: ReactNode; again: string; onAgain: () => void }) {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center gap-3 text-center">
      <p className="text-gradient py-1 text-5xl font-black leading-normal tabular-nums" dir="ltr">{text}</p>
      {sub}
      <AgainButton onClick={onAgain}>{again}</AgainButton>
    </div>
  );
}

/** Ряд кнопок-переключателей (размер поля, уровень). */
export function Choice<T extends string | number>({ items, value, onPick, label }: { items: readonly T[]; value: T; onPick: (v: T) => void; label?: (v: T) => ReactNode }) {
  return (
    <div className="flex flex-wrap justify-center gap-2" dir="ltr">
      {items.map((x) => (
        <button key={x} type="button" onClick={() => onPick(x)} aria-pressed={x === value}
          className={`rounded-full border px-4 py-1.5 font-bold tabular-nums ${x === value ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-[var(--color-border)] bg-white"}`}>
          {label ? label(x) : x}
        </button>
      ))}
    </div>
  );
}
