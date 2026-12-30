"use client";

// Двойной n-back: клетка + фигура. Две кнопки: «та же клетка, что n шагов назад» и «та же фигура».
// Обе дорожки зрительные (в исследованиях вторая — звук): так упражнение работает на всех языках без озвучки.

import { useCallback, useEffect, useRef, useState } from "react";
import { Circle, Diamond, Grid3x3, Heart, Shapes, Square, Star, Triangle } from "lucide-react";
import { Choice, Panel, Score, StartButton } from "./mini-ui";

const SHAPES = [Circle, Square, Triangle, Star, Heart, Diamond];
const TRIALS = 20, STEP = 2600, SHOW = 1500;
interface Item { cell: number; shape: number }

/** Около трети шагов — повтор клетки, около трети — повтор фигуры, независимо. */
function makeRun(n: number): Item[] {
  const out: Item[] = [];
  const pick = (size: number, back: number | undefined) => {
    if (back === undefined) return Math.floor(Math.random() * size);
    if (Math.random() < 0.33) return back;
    let v = Math.floor(Math.random() * (size - 1));
    if (v >= back) v++;
    return v;
  };
  for (let i = 0; i < TRIALS + n; i++) out.push({ cell: pick(9, out[i - n]?.cell), shape: pick(SHAPES.length, out[i - n]?.shape) });
  return out;
}

export function DualNBack({ start, again }: { start: string; again: string }) {
  const [n, setN] = useState(2);
  const [run, setRun] = useState<Item[] | null>(null);
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState<[boolean, boolean]>([false, false]);
  const [tally, setTally] = useState({ ok: 0, all: 0 });
  const answer = useRef<[boolean, boolean]>([false, false]);
  const done = run !== null && i >= run.length;

  const begin = () => { setRun(makeRun(n)); setI(0); setTally({ ok: 0, all: 0 }); answer.current = [false, false]; setPressed([false, false]); };
  const press = useCallback((k: 0 | 1) => { answer.current[k] = true; setPressed([...answer.current]); }, []);

  useEffect(() => {
    if (!run || i >= run.length) return;
    setVisible(true);
    const hide = setTimeout(() => setVisible(false), SHOW);
    const next = setTimeout(() => {
      if (i >= n) {
        const same = [run[i].cell === run[i - n].cell, run[i].shape === run[i - n].shape];
        const ok = Number(answer.current[0] === same[0]) + Number(answer.current[1] === same[1]);
        setTally((t) => ({ ok: t.ok + ok, all: t.all + 2 }));
      }
      answer.current = [false, false];
      setPressed([false, false]);
      setI((x) => x + 1);
    }, STEP);
    return () => { clearTimeout(hide); clearTimeout(next); };
  }, [run, i, n]);

  useEffect(() => {
    if (!run || done) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowLeft") press(0); else if (e.key === "ArrowRight") press(1); else return; e.preventDefault(); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [run, done, press]);

  const item = run && !done ? run[i] : null;
  const Shape = item ? SHAPES[item.shape] : null;
  const Button = ({ k, children }: { k: 0 | 1; children: React.ReactNode }) => (
    <button type="button" onClick={() => press(k)} disabled={!item || i < n || pressed[k]}
      className={`flex items-center justify-center gap-2 rounded-2xl border py-4 font-bold transition disabled:opacity-60 ${pressed[k] ? "border-[var(--color-primary)] bg-[var(--color-primary)]/15" : "border-[var(--color-border)] bg-white enabled:hover:shadow-md"}`}>
      {children}
    </button>
  );
  return (
    <Panel>
      <Choice items={[1, 2, 3]} value={n} onPick={(v) => { setN(v); setRun(null); }} label={(v) => `n = ${v}`} />
      {done ? <Score text={`${tally.all ? Math.round((tally.ok / tally.all) * 100) : 0}%`} again={again} onAgain={begin} /> : (
        <>
          <div className="relative mx-auto mt-5 grid aspect-square w-full max-w-[17rem] grid-cols-3 grid-rows-3 gap-2">
            {Array.from({ length: 9 }, (_, c) => (
              <span key={c} className={`flex items-center justify-center rounded-xl border bg-white ${item && visible && item.cell === c ? "border-[var(--color-primary)] shadow-md" : "border-[var(--color-border)]"}`}>
                {item && visible && item.cell === c && Shape && <Shape className="h-3/5 w-3/5 text-[var(--color-primary)]" strokeWidth={2.5} aria-hidden="true" />}
              </span>
            ))}
            {!run && <div className="absolute inset-0 flex items-center justify-center"><StartButton onClick={begin}>{start}</StartButton></div>}
          </div>
          <p className="mt-2 text-center text-sm tabular-nums text-[var(--color-text-secondary)]" dir="ltr">{run ? `${Math.max(0, i - n + 1)} / ${TRIALS}` : " "}</p>
          <div className="mx-auto mt-2 grid max-w-md grid-cols-2 gap-3" dir="ltr">
            <Button k={0}><Grid3x3 className="h-6 w-6" aria-hidden="true" /> = −{n}</Button>
            <Button k={1}><Shapes className="h-6 w-6" aria-hidden="true" /> = −{n}</Button>
          </div>
        </>
      )}
    </Panel>
  );
}
