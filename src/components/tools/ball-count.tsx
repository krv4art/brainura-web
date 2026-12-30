"use client";

// Опыт на слепоту невнимания: считать, сколько раз белые шары коснулись стенок. Что происходит на поле кроме
// шаров, спрашивают уже после ответа. Мерка та же, что в классических опытах, но это демонстрация, а не диагноз.
// В описаниях и подписях кнопок секрет не раскрываем: его видно в исходнике, но не на странице.

import { useEffect, useRef, useState } from "react";
import { Check, Eye, Minus, Play, Plus, X } from "lucide-react";
import { AgainButton, Panel } from "./mini-ui";

const W = 320, H = 240, R = 13, SECONDS = 16;
interface Ball { x: number; y: number; vx: number; vy: number; white: boolean }
const make = (): Ball[] => [true, true, false, false].map((white, i) => {
  const a = (0.35 + Math.random() * 0.5) * (Math.random() < 0.5 ? 1 : -1) + (i % 2 ? Math.PI : 0), v = 95 + Math.random() * 25;
  return { x: 60 + i * 65, y: 50 + Math.random() * 140, vx: Math.cos(a) * v, vy: Math.sin(a) * v, white };
});
const GUEST = "🦍";
const OPTIONS = ["☂️", GUEST, "🐈", "—"];

export function BallCount({ start, again }: { start: string; again: string }) {
  const [phase, setPhase] = useState<"idle" | "run" | "count" | "seen" | "done" | "replay">("idle");
  const [t, setT] = useState(0);
  const [guess, setGuess] = useState(10);
  const [seen, setSeen] = useState<string | null>(null);
  const [truth, setTruth] = useState(0);
  const balls = useRef<Ball[]>([]);
  const first = useRef<Ball[]>([]);
  const moving = phase === "run" || phase === "replay";

  useEffect(() => {
    if (!moving) return;
    let raf = 0, last = performance.now(), time = 0, hits = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Мелкий постоянный шаг: повтор проходит по тем же траекториям.
      for (let left = dt; left > 0; left -= 0.005) {
        const s = Math.min(0.005, left);
        for (const b of balls.current) {
          b.x += b.vx * s;
          b.y += b.vy * s;
          if ((b.x < R && b.vx < 0) || (b.x > W - R && b.vx > 0)) { b.vx = -b.vx; if (b.white) hits++; }
          if ((b.y < R && b.vy < 0) || (b.y > H - R && b.vy > 0)) { b.vy = -b.vy; if (b.white) hits++; }
        }
      }
      time += dt;
      setT(time);
      if (time < SECONDS) raf = requestAnimationFrame(tick);
      else if (phase === "run") { setTruth(hits); setPhase("count"); }
      else setPhase("done");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [moving, phase]);

  const copy = (bs: Ball[]) => bs.map((b) => ({ ...b }));
  const begin = () => {
    first.current = make();
    balls.current = copy(first.current);
    setT(0);
    setSeen(null);
    setGuess(10);
    setPhase("run");
  };
  const replay = () => { balls.current = copy(first.current); setT(0); setPhase("replay"); };
  // Гость идёт справа налево с 5-й по 13-ю секунду.
  const gx = W + 24 - ((t - 5) / 8) * (W + 48), walking = moving && t > 5 && t < 13;

  return (
    <Panel>
      <div className="relative mx-auto max-w-lg overflow-hidden rounded-2xl border-4 border-slate-700 bg-[#9FB8D3]" style={{ aspectRatio: `${W} / ${H}` }} dir="ltr">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          {moving && balls.current.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={R} fill={b.white ? "#fff" : "#111827"} />)}
          {walking && phase === "replay" && <circle cx={gx} cy={H / 2} r={30} fill="none" stroke="#F59E0B" strokeWidth={5} />}
          {walking && <text x={gx} y={H / 2} fontSize={34} textAnchor="middle" dominantBaseline="central" style={{ filter: "grayscale(1) brightness(.55)" }}>{GUEST}</text>}
          {phase === "idle" && <>
            <circle cx={W - R} cy={60} r={R} fill="#fff" /><path d={`M${W - 90} 30 L${W - 32} 54`} stroke="#fff" strokeWidth={3} strokeDasharray="5 5" /><text x={W - 60} y={92} fontSize={26} fontWeight={900} fill="#fff" textAnchor="middle">+1</text>
            <circle cx={R} cy={60} r={R} fill="#111827" /><path d={`M90 30 L32 54`} stroke="#111827" strokeWidth={3} strokeDasharray="5 5" /><text x={60} y={92} fontSize={26} fontWeight={900} fill="#111827" textAnchor="middle">✕</text>
          </>}
        </svg>
        {phase === "idle" && <div className="absolute inset-x-0 bottom-6 flex justify-center"><button type="button" onClick={begin} className="btn-gradient rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg">{start}</button></div>}
        {phase === "count" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white/90">
            <span className="flex items-center gap-2 text-2xl font-black"><i className="h-7 w-7 rounded-full border-2 border-slate-400 bg-white" /> = ?</span>
            <span className="flex items-center gap-4">
              <button type="button" onClick={() => setGuess(Math.max(0, guess - 1))} aria-label="−" className="rounded-full border border-[var(--color-border)] bg-white p-3"><Minus className="h-5 w-5" aria-hidden="true" /></button>
              <b className="w-16 text-center text-4xl font-black tabular-nums" aria-live="polite">{guess}</b>
              <button type="button" onClick={() => setGuess(guess + 1)} aria-label="+" className="rounded-full border border-[var(--color-border)] bg-white p-3"><Plus className="h-5 w-5" aria-hidden="true" /></button>
            </span>
            <button type="button" onClick={() => setPhase("seen")} aria-label="✓" className="btn-gradient rounded-full px-8 py-2.5 text-white"><Check className="h-6 w-6" aria-hidden="true" /></button>
          </div>
        )}
        {phase === "seen" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-white/90">
            <span className="flex items-center gap-2 text-3xl font-black"><Eye className="h-9 w-9" aria-hidden="true" /> ?</span>
            <span className="flex gap-2 sm:gap-3">{OPTIONS.map((o) => <button key={o} type="button" onClick={() => { setSeen(o); setPhase("done"); }} className="h-16 w-14 rounded-2xl border border-[var(--color-border)] bg-white text-3xl font-black shadow-sm sm:w-16">{o}</button>)}</span>
          </div>
        )}
        {phase === "done" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/95">
            <span className="flex items-center gap-3 text-2xl font-black tabular-nums"><i className="h-6 w-6 rounded-full border-2 border-slate-400 bg-white" />{guess} / {truth}</span>
            <span className="flex items-center gap-3 text-4xl">{GUEST}{seen === GUEST ? <Check className="h-9 w-9 text-emerald-600" aria-label="✓" /> : <X className="h-9 w-9 text-red-500" aria-label="✕" />}</span>
            <span className="mt-1 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={replay} aria-label="▶" className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-2 text-white"><Play className="h-5 w-5" aria-hidden="true" /><Eye className="h-5 w-5" aria-hidden="true" /></button>
              <AgainButton onClick={begin}>{again}</AgainButton>
            </span>
          </div>
        )}
      </div>
      <div className="mx-auto mt-4 h-2 max-w-lg overflow-hidden rounded-full bg-white" aria-hidden="true"><div className="btn-gradient h-full" style={{ width: `${moving ? (t / SECONDS) * 100 : phase === "idle" ? 0 : 100}%` }} /></div>
    </Panel>
  );
}
