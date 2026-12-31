"use client";

// Сколько точек видно сразу: вспышка от 1 до 9 точек на 0,15 с, затем рябь, чтобы образ не остался на экране.
// Итог — доля верных ответов по числу точек. Без слов.

import { useEffect, useState } from "react";
import { Panel, Score, StartButton } from "./mini-ui";

const W = 300, H = 200, FLASH = 150, NINE = [1, 2, 3, 4, 5, 6, 7, 8, 9];
type Dot = [number, number];
const scatter = (n: number): Dot[] => { const d: Dot[] = []; while (d.length < n) { const p: Dot = [30 + Math.random() * (W - 60), 28 + Math.random() * (H - 56)]; if (d.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 34)) d.push(p); } return d; };
const queue = () => { const a = [...NINE, ...NINE]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function DotFlash({ start, again }: { start: string; again: string }) {
  const [phase, setPhase] = useState<"idle" | "wait" | "flash" | "ask" | "shown" | "done">("idle");
  const [q, setQ] = useState<number[]>([]);
  const [k, setK] = useState(0);
  const [dots, setDots] = useState<Dot[]>([]);
  const [noise, setNoise] = useState<Dot[]>([]);
  const [pick, setPick] = useState(0);
  const [hits, setHits] = useState<number[]>(Array(10).fill(0));
  const n = q[k];
  useEffect(() => {
    const go = (ms: number, f: () => void) => { const id = setTimeout(f, ms); return () => clearTimeout(id); };
    if (phase === "wait") return go(700, () => setPhase("flash"));
    if (phase === "flash") return go(FLASH, () => setPhase("ask"));
    if (phase === "shown") return go(900, () => { if (k + 1 < q.length) { setK(k + 1); setDots(scatter(q[k + 1])); setPhase("wait"); } else setPhase("done"); });
  }, [phase, k, q]);
  const begin = () => { const a = queue(); setQ(a); setK(0); setHits(Array(10).fill(0)); setDots(scatter(a[0])); setNoise(Array.from({ length: 90 }, () => [Math.random() * W, Math.random() * H])); setPhase("wait"); };
  const answer = (d: number) => { if (phase !== "ask") return; setPick(d); if (d === n) setHits(hits.map((x, i) => (i === n ? x + 1 : x))); setPhase("shown"); };
  if (phase === "done") return (
    <Panel><Score text={`${hits.reduce((a, b) => a + b, 0)} / ${q.length}`} again={again} onAgain={begin} sub={
      <div className="flex w-full max-w-sm items-end gap-1.5" dir="ltr">{NINE.map((d) => <span key={d} className="flex flex-1 flex-col items-center gap-1 font-bold tabular-nums"><span className="flex h-20 w-full items-end rounded-md bg-white"><i className={`w-full rounded-md ${d < 5 ? "bg-emerald-500" : "bg-blue-400"}`} style={{ height: `${hits[d] * 50}%` }} /></span>{d}</span>)}</div>} /></Panel>
  );
  return (
    <Panel>
      <div className="mx-auto h-2 max-w-md overflow-hidden rounded-full bg-white" aria-hidden="true"><div className="btn-gradient h-full" style={{ width: `${q.length ? (k / q.length) * 100 : 0}%` }} /></div>
      <div className="relative mx-auto mt-4 max-w-md overflow-hidden rounded-2xl bg-white" style={{ aspectRatio: `${W} / ${H}` }} dir="ltr">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden="true">
          {phase === "wait" && <path d={`M${W / 2 - 8} ${H / 2}h16M${W / 2} ${H / 2 - 8}v16`} stroke="#94A3B8" strokeWidth={3} />}
          {(phase === "flash" || phase === "shown") && dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={phase === "shown" ? (pick === n ? "#10B981" : "#F87171") : "#1E293B"} />)}
          {phase === "ask" && noise.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={i % 2 ? "#94A3B8" : "#E2E8F0"} />)}
        </svg>
        {phase === "idle" && <div className="absolute inset-0 flex items-center justify-center"><StartButton onClick={begin}>{start}</StartButton></div>}
        {phase === "shown" && <b className="absolute end-3 top-2 text-2xl tabular-nums">{n}</b>}
      </div>
      <div className="mx-auto mt-4 grid max-w-md grid-cols-9 gap-1" dir="ltr">
        {NINE.map((d) => <button key={d} type="button" onClick={() => answer(d)} disabled={phase !== "ask"} className="rounded-lg border border-[var(--color-border)] bg-white py-3 text-lg font-bold tabular-nums disabled:opacity-50">{d}</button>)}
      </div>
    </Panel>
  );
}
