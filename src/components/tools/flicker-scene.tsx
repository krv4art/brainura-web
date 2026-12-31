"use client";

// Слепота к изменениям: две почти одинаковые сцены сменяют друг друга через короткий пустой кадр. Найти и нажать то,
// что меняется. Мигание медленное (меньше двух смен в секунду) и неяркое. Лампочка убирает пустой кадр — видно разницу.

import { useEffect, useRef, useState } from "react";
import { Lightbulb } from "lucide-react";
import { Dots, Panel, Score, StartButton } from "./mini-ui";

const W = 360, H = 270, COLS = 6, ROWS = 4, ROUNDS = 6;
const THINGS = ["🌳", "🌲", "🏠", "⛺", "🚗", "🚲", "🐄", "🐑", "🐕", "🐈", "🦆", "🌻", "🍄", "🪨", "⛵", "🎈", "🪁", "⚽", "🧺", "☂️", "🪣", "🛶", "🦋", "🐇", "🌷", "🪵", "🐓", "🚜"];
const BACK = [["#BFE3F5", "#CFE8B8"], ["#F9E2C0", "#E9D3A2"], ["#CBD8F2", "#D9E6D3"]];
interface Thing { e: string; x: number; y: number; s: number }
interface Scene { a: Thing[]; b: Thing[]; hit: number; back: string[] }
const shuffle = <T,>(xs: readonly T[]) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function make(round: number): Scene {
  const deck = shuffle(THINGS);
  const a = Array.from({ length: COLS * ROWS }, (_, i) => ({
    e: deck[i], s: 30 + Math.random() * 8,
    x: ((i % COLS) + 0.5 + (Math.random() - 0.5) * 0.34) * (W / COLS),
    y: (Math.floor(i / COLS) + 0.5 + (Math.random() - 0.5) * 0.3) * (H / ROWS),
  }));
  const hit = Math.floor(Math.random() * a.length);
  const b = a.map((t) => ({ ...t }));
  // Три вида перемен по кругу: предмет подменили, он пропал, он сдвинулся.
  if (round % 3 === 0) b[hit].e = deck[COLS * ROWS + (round % 4)];
  else if (round % 3 === 1) b[hit].s = 0;
  else { b[hit].y += b[hit].y > H / 2 ? -26 : 26; }
  return { a, b, hit, back: BACK[round % BACK.length] };
}

export function FlickerScene({ start, again, sec }: { start: string; again: string; sec: string }) {
  const [phase, setPhase] = useState<"idle" | "run" | "found" | "done">("idle");
  const [round, setRound] = useState(0);
  const [scene, setScene] = useState<Scene | null>(null);
  const [frame, setFrame] = useState(0);
  const [blank, setBlank] = useState(true);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [times, setTimes] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const t0 = useRef(0);
  const live = phase === "run" || phase === "found";

  // Кадры: сцена А, пусто, сцена Б, пусто. Без пустого кадра сцены сменяются сразу.
  useEffect(() => {
    if (!live) return;
    const id = setTimeout(() => setFrame((f) => (blank ? (f + 1) % 4 : f < 2 ? 2 : 0)), blank && frame % 2 ? 130 : 640);
    return () => clearTimeout(id);
  }, [live, frame, blank]);

  const next = (n: number) => { setScene(make(n)); setRound(n); setFrame(0); setBlank(true); setPhase("run"); t0.current = performance.now(); };
  const begin = () => { setMarks([]); setTimes([]); next(0); };
  const tap = (i: number) => {
    if (phase !== "run" || !scene) return;
    if (i !== scene.hit) { setMiss(i); setTimeout(() => setMiss(null), 400); return; }
    setTimes([...times, (performance.now() - t0.current) / 1000]);
    setMarks([...marks, blank]);
    setBlank(false);
    setPhase("found");
    setTimeout(() => (round + 1 < ROUNDS ? next(round + 1) : setPhase("done")), 2600);
  };

  const things = scene ? (frame < 2 ? scene.a : scene.b) : [];
  const empty = blank && frame % 2 === 1;
  const max = Math.max(1, ...times);
  return (
    <Panel>
      <Dots n={ROUNDS} marks={marks} />
      {phase === "done" ? (
        <div className="mt-5">
          <Score text={sec.replace("{n}", (times.reduce((a, b) => a + b, 0) / times.length).toFixed(1))} again={again} onAgain={begin}
            sub={<div className="flex h-24 w-full max-w-xs items-end justify-center gap-2" dir="ltr">
              {times.map((t, i) => <span key={i} className="flex flex-1 flex-col items-center gap-1 text-xs font-bold tabular-nums">{t.toFixed(0)}<i className={`w-full rounded-t-md ${marks[i] ? "bg-emerald-500" : "bg-red-400"}`} style={{ height: `${8 + (t / max) * 56}px` }} /></span>)}
            </div>} />
        </div>
      ) : (
        <div className="relative mx-auto mt-4 max-w-xl overflow-hidden rounded-2xl border-4 border-slate-700 bg-[#C9CED6]" style={{ aspectRatio: `${W} / ${H}` }} dir="ltr">
          {scene && live && !empty && (
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full select-none" aria-hidden="true">
              <rect width={W} height={H} fill={scene.back[1]} /><rect width={W} height={H * 0.3} fill={scene.back[0]} />
              {things.map((t, i) => t.s > 0 && <text key={i} x={t.x} y={t.y} fontSize={t.s} textAnchor="middle" dominantBaseline="central">{t.e}</text>)}
            </svg>
          )}
          {scene && live && (
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full">
              {scene.a.map((t, i) => (
                <rect key={i} x={(i % COLS) * (W / COLS)} y={Math.floor(i / COLS) * (H / ROWS)} width={W / COLS} height={H / ROWS} fill="transparent" className="cursor-pointer" onPointerDown={() => tap(i)} data-hit={i === scene.hit ? 1 : undefined} />
              ))}
              {phase === "found" && <circle cx={scene.a[scene.hit].x} cy={(scene.a[scene.hit].y + scene.b[scene.hit].y) / 2} r={34} fill="none" stroke="#10B981" strokeWidth={5} />}
              {miss !== null && <text x={((miss % COLS) + 0.5) * (W / COLS)} y={(Math.floor(miss / COLS) + 0.5) * (H / ROWS)} fontSize={44} fontWeight={900} fill="#EF4444" textAnchor="middle" dominantBaseline="central">✕</text>}
            </svg>
          )}
          {phase === "idle" && <div className="absolute inset-0 flex items-center justify-center"><StartButton onClick={begin}>{start}</StartButton></div>}
        </div>
      )}
      {live && (
        <div className="mt-4 flex items-center justify-center gap-4" dir="ltr">
          <button type="button" onClick={() => setBlank(!blank)} disabled={phase !== "run"} aria-pressed={!blank} aria-label="💡" className={`rounded-full border border-[var(--color-border)] p-3 ${blank ? "bg-white" : "bg-amber-200"}`}><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
          <span className="flex items-center gap-1.5" aria-hidden="true">
            {(blank ? [1, 0, 2, 0] : [1, 2]).map((x, i) => <i key={i} className={`h-6 rounded ${x ? "w-9 border-2 border-slate-500 bg-lime-200" : "w-3 bg-slate-300"}`} />)}
          </span>
        </div>
      )}
    </Panel>
  );
}
