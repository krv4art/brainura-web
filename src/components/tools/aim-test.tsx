"use client";

// Глаз и рука: 30 мишеней разного размера, каждую — нажать. Итог — среднее время на мишень и промахи.
// Первая мишень не считается: отсчёт идёт от попадания к попаданию.

import { useRef, useState } from "react";
import { Panel, Score, StartButton } from "./mini-ui";

const N = 30;
interface Target { x: number; y: number; d: number }
const SIZES = [64, 48, 36];

export function AimTest({ start, again, ms }: { start: string; again: string; ms: string }) {
  const [t, setT] = useState<Target | null>(null);
  const [hits, setHits] = useState(0);
  const [miss, setMiss] = useState(0);
  const [avg, setAvg] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const t0 = useRef(0);
  const place = (i: number): Target => {
    const { width, height } = box.current!.getBoundingClientRect(), d = SIZES[i % 3];
    return { x: Math.random() * (width - d), y: Math.random() * (height - d), d };
  };
  const begin = () => { setHits(0); setMiss(0); setAvg(0); setTimeout(() => setT(place(0)), 0); };
  const hit = (e: React.PointerEvent) => {
    e.stopPropagation();
    if (hits === 0) t0.current = performance.now();
    if (hits === N) { setAvg((performance.now() - t0.current) / N); setT(null); }
    else setT(place(hits + 1));
    setHits(hits + 1);
  };
  return (
    <Panel>
      <p className="mb-3 flex justify-between font-bold tabular-nums text-[var(--color-text-secondary)]" dir="ltr"><span>◎ {Math.max(0, hits - 1)} / {N}</span><span className="text-red-500">✕ {miss}</span></p>
      <div ref={box} onPointerDown={() => t && hits > 0 && setMiss(miss + 1)} className="relative h-80 touch-none select-none overflow-hidden rounded-2xl bg-white" dir="ltr">
        {avg > 0 ? <Score text={ms.replace("{n}", String(Math.round(avg)))} sub={<p className="font-bold text-red-500">✕ {miss}</p>} again={again} onAgain={begin} />
          : !t ? <div className="flex h-full items-center justify-center"><StartButton onClick={begin}>{start}</StartButton></div>
          : (
            <button type="button" onPointerDown={hit} aria-label="◎" className="absolute rounded-full border-4 border-[var(--color-primary)] bg-[radial-gradient(circle,#EF4444_28%,#fff_30%)]"
              style={{ left: t.x, top: t.y, width: t.d, height: t.d }} />
          )}
      </div>
    </Panel>
  );
}
