"use client";

// Корень на глаз: сначала между какими целыми он лежит, потом точка на отрезке. После ответа видно точное место и
// подсчёт по соседнему квадрату. Десятичный знак — по языку страницы.

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Dots, Panel, Score, StartButton } from "./mini-ui";

const ROUNDS = 8;
const pick = () => { for (;;) { const n = 5 + Math.floor(Math.random() * 220); if (!Number.isInteger(Math.sqrt(n))) return n; } };

export function RootLine({ start, again, locale }: { start: string; again: string; locale: string }) {
  const f = (x: number, d = 2) => x.toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d, numberingSystem: "latn" });
  const [n, setN] = useState(0);
  const [round, setRound] = useState(0);
  const [opts, setOpts] = useState<number[]>([]);
  const [floor, setFloor] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const [x, setX] = useState(50);
  const [shown, setShown] = useState(false);
  const [errs, setErrs] = useState<number[]>([]);
  const [marks, setMarks] = useState<boolean[]>([]);
  const root = Math.sqrt(n), a = Math.floor(root);
  const deal = (r: number) => {
    const m = pick(), q = Math.floor(Math.sqrt(m)), from = Math.max(1, q - Math.floor(Math.random() * 4));
    setN(m); setRound(r); setOpts([0, 1, 2, 3].map((i) => from + i)); setFloor(null); setWrong([]); setX(50); setShown(false);
  };
  const begin = () => { setErrs([]); setMarks([]); deal(0); };
  const check = () => { const e = Math.abs(a + x / 100 - root); setErrs([...errs, e]); setMarks([...marks, !wrong.length && e <= 0.1]); setShown(true); };
  // Ближайший квадрат и поправка: c + (n − c²) / 2c
  const c = n - a * a <= (a + 1) ** 2 - n ? a : a + 1, d = n - c * c;

  if (!n) return <Panel><div className="flex min-h-44 flex-col items-center justify-center gap-5"><b className="text-5xl font-black" dir="ltr">√50 = ?</b><StartButton onClick={begin}>{start}</StartButton></div></Panel>;
  if (round >= ROUNDS) return <Panel><Dots n={ROUNDS} marks={marks} /><Score text={`± ${f(errs.reduce((s, e) => s + e, 0) / errs.length)}`} again={again} onAgain={begin} /></Panel>;
  return (
    <Panel>
      <Dots n={ROUNDS} marks={marks} />
      <div dir="ltr">
        <p className="my-5 text-center text-5xl font-black tabular-nums">√{n}</p>
        {floor === null ? (
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
            {opts.map((o) => <button key={o} type="button" disabled={wrong.includes(o)} onClick={() => (o === a ? setFloor(o) : setWrong([...wrong, o]))} className={`rounded-2xl border px-3 py-4 text-xl font-bold tabular-nums ${wrong.includes(o) ? "border-red-300 bg-red-50 text-red-400 line-through" : "border-[var(--color-border)] bg-white"}`}>{o} … {o + 1}</button>)}
          </div>
        ) : (
          <div className="mx-auto max-w-lg">
            <div className="relative h-14">
              <span className="absolute -translate-x-1/2 rounded-lg bg-[var(--color-primary)] px-2 py-1 font-bold tabular-nums text-white" style={{ left: `calc(${x}% + ${(50 - x) * 0.16}px)` }}>{f(a + x / 100)}</span>
              {shown && <span className="absolute bottom-0 h-5 w-1 -translate-x-1/2 rounded bg-emerald-600" style={{ left: `calc(${(root - a) * 100}% + ${(50 - (root - a) * 100) * 0.16}px)` }} />}
            </div>
            <input type="range" min={0} max={100} value={x} disabled={shown} onChange={(e) => setX(Number(e.target.value))} aria-label={`√${n}`} aria-valuetext={f(a + x / 100)} className="h-8 w-full accent-[var(--color-primary)]" />
            <div className="flex justify-between font-bold tabular-nums"><span>{a}<small className="block font-semibold text-[var(--color-text-secondary)]">{a}² = {a * a}</small></span><span className="text-end">{a + 1}<small className="block font-semibold text-[var(--color-text-secondary)]">{a + 1}² = {(a + 1) ** 2}</small></span></div>
            <div className="mt-4 flex min-h-20 items-center justify-center gap-4">
              {shown ? <>
                <span className="text-center font-bold tabular-nums" aria-live="polite"><span className="block text-2xl font-black text-emerald-700">√{n} ≈ {f(root)}</span><small className="font-semibold text-[var(--color-text-secondary)]">{c} {d < 0 ? "−" : "+"} {Math.abs(d)} / {2 * c} ≈ {f(c + d / (2 * c))}</small></span>
                <button type="button" onClick={() => (round + 1 < ROUNDS ? deal(round + 1) : setRound(ROUNDS))} aria-label="→" className="btn-gradient rounded-full p-3 text-white shadow-lg"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
              </> : <button type="button" onClick={check} aria-label="✓" className="btn-gradient rounded-full px-10 py-3 text-xl font-black text-white shadow-lg">✓</button>}
            </div>
          </div>
        )}
      </div>
    </Panel>
  );
}
