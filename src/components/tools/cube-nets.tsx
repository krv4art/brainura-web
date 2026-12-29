"use client";

// Развёртки куба: все 11 разверток + проба «сложится или нет» (10 фигур). Без слов — знаками, чтобы
// работало на всех языках. Списки посчитаны перебором 35 гексамино: 11 складываются, 24 — нет.

import { useRef, useState } from "react";
import { Check, Printer, RotateCcw, X } from "lucide-react";

const NETS = ["000102112131", "001020213141", "001011122131", "001011212231", "001011213132", "000111122131", "001011212232", "000111212231", "000111213132", "011011122131", "011011212231"];
const FAKES = ["001020304050", "000110203040", "001011203040", "001020213040", "000110112030", "000110202130", "000110203031", "000102102030", "001011202130", "001011122030", "001020303141", "000110112021", "000102101120", "000102101121", "000110202131", "000102101220", "001011202131", "000102112021", "001020212231", "001020213132", "001020212232", "000110111221", "000110111222", "000111122021"];
const ROUNDS = 10;
const COLORS = ["#4A90E2", "#F97316", "#10B981", "#A855F7", "#EF4444", "#F59E0B"];

const cells = (code: string) => (code.match(/../g) ?? []).map((p) => [Number(p[0]), Number(p[1])] as const);

function Net({ code, size, color }: { code: string; size: number; color?: string }) {
  const c = cells(code);
  const w = Math.max(...c.map(([x]) => x)) + 1;
  const h = Math.max(...c.map(([, y]) => y)) + 1;
  return (
    <svg viewBox={`-0.06 -0.06 ${w + 0.12} ${h + 0.12}`} width={w * size} height={h * size} aria-hidden="true" className="max-w-full">
      {c.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={1} height={1} rx={0.08} fill={color ?? COLORS[i]} stroke="#fff" strokeWidth={0.07} />
      ))}
    </svg>
  );
}

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const makeRound = () =>
  shuffle([...shuffle(NETS).slice(0, ROUNDS / 2).map((code) => ({ code, ok: true })), ...shuffle(FAKES).slice(0, ROUNDS / 2).map((code) => ({ code, ok: false }))]);

export function CubeNets({ start, again }: { start: string; again: string }) {
  const [round, setRound] = useState<{ code: string; ok: boolean }[] | null>(null);
  const [n, setN] = useState(0);
  const [marks, setMarks] = useState<boolean[]>([]);
  const lock = useRef(false);
  const begin = () => {
    setRound(makeRound());
    setN(0);
    setMarks([]);
    lock.current = false;
  };
  const answer = (yes: boolean) => {
    if (!round || lock.current) return;
    lock.current = true;
    setMarks((m) => [...m, yes === round[n].ok]);
    setTimeout(() => {
      lock.current = false;
      setN((k) => k + 1);
    }, 900);
  };
  const done = round && n >= ROUNDS;
  const answered = round && marks.length > n;
  const good = marks.filter(Boolean).length;

  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-5 shadow-inner sm:p-7">
      <div className="flex justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: ROUNDS }, (_, i) => (
          <span key={i} className={`h-2 flex-1 rounded-full ${marks[i] === undefined ? "bg-[var(--color-border)]" : marks[i] ? "bg-emerald-500" : "bg-red-400"}`} />
        ))}
      </div>
      <div className="mt-5 flex h-56 items-center justify-center rounded-2xl bg-white p-4">
        {!round && <div className="flex flex-col items-center gap-5"><Net code={NETS[9]} size={34} /><button type="button" onClick={begin} className="btn-gradient rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg">{start}</button></div>}
        {round && !done && <Net code={round[n].code} size={46} color={answered ? (round[n].ok ? "#10B981" : "#EF4444") : undefined} />}
        {done && (
          <div className="text-center">
            <p className="text-gradient py-1 text-5xl font-black leading-normal tabular-nums">{good} / {ROUNDS}</p>
            <button type="button" onClick={begin} className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2 font-semibold"><RotateCcw className="h-4 w-4" aria-hidden="true" />{again}</button>
          </div>
        )}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[true, false].map((yes) => (
          <button key={String(yes)} type="button" disabled={!round || !!done || !!answered} onClick={() => answer(yes)} aria-label={yes ? "✓" : "✕"}
            className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white py-4 transition enabled:hover:-translate-y-0.5 enabled:hover:shadow-md disabled:opacity-50">
            <span className="text-2xl" aria-hidden="true">🧊</span>
            {yes ? <Check className="h-7 w-7 text-emerald-600" aria-hidden="true" /> : <X className="h-7 w-7 text-red-500" aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Все 11 развёрток картинкой — блок внутри статьи. PDF с клапанами собирает
 * scripts/seo/make_cube_nets_pdf.py (репо приложения); порядок развёрток там тот же, что в NETS.
 */
export function AllCubeNets() {
  return (
    <div className="my-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {NETS.map((code, i) => (
          <div key={code} className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)]/70 bg-white p-4">
            <div className="flex flex-1 items-center"><Net code={code} size={24} /></div>
            <span className="text-sm font-bold tabular-nums text-[var(--color-text-secondary)]">{i + 1}</span>
          </div>
        ))}
      </div>
      <a href="/print/cube-nets.pdf" target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-3 font-semibold transition hover:shadow-md">
        <Printer className="h-5 w-5" aria-hidden="true" /><span dir="ltr">PDF · A4</span>
      </a>
    </div>
  );
}
