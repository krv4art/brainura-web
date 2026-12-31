"use client";

// Куб Неккера: минуту смотреть на каркас и нажимать, какой куб виден сейчас. Итог — сколько раз перевернулся и сколько
// времени держался каждый вид. Без слов: на кнопках два сплошных куба.

import { useEffect, useRef, useState } from "react";
import { Panel, Score, StartButton } from "./mini-ui";

const TOTAL = 60, S = 100, D = 38;
type View = 0 | 1; // 0 — вид сверху (передняя грань внизу слева), 1 — вид снизу
const sq = (x: number, y: number) => `${x},${y} ${x + S},${y} ${x + S},${y + S} ${x},${y + S}`;
const LOW: [number, number] = [6, 6 + D], HIGH: [number, number] = [6 + D, 6];

function Solid({ view }: { view: View }) {
  const [fx, fy] = view ? HIGH : LOW, [bx, by] = view ? LOW : HIGH;
  const h = view ? S : 0, w = view ? 0 : S; // какая горизонтальная и боковая грань видна
  return (
    <svg viewBox="0 0 150 150" className="h-20 w-20" aria-hidden="true">
      <g stroke="#1E293B" strokeWidth={4} strokeLinejoin="round">
        <polygon points={`${fx},${fy + h} ${fx + S},${fy + h} ${bx + S},${by + h} ${bx},${by + h}`} fill="#BFDBFE" />
        <polygon points={`${fx + w},${fy} ${fx + w},${fy + S} ${bx + w},${by + S} ${bx + w},${by}`} fill="#60A5FA" />
        <polygon points={sq(fx, fy)} fill={view ? "#C4B5FD" : "#FDE68A"} />
      </g>
    </svg>
  );
}

export function NeckerCube({ start, again }: { start: string; again: string }) {
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [t, setT] = useState(0);
  const [log, setLog] = useState<{ at: number; v: View }[]>([]);
  const t0 = useRef(0);
  useEffect(() => {
    if (phase !== "run") return;
    const id = setInterval(() => { const s = (performance.now() - t0.current) / 1000; setT(Math.min(TOTAL, s)); if (s >= TOTAL) setPhase("done"); }, 200);
    return () => clearInterval(id);
  }, [phase]);
  const begin = () => { setLog([]); setT(0); t0.current = performance.now(); setPhase("run"); };
  const see = (v: View) => { if (phase === "run" && log[log.length - 1]?.v !== v) setLog([...log, { at: (performance.now() - t0.current) / 1000, v }]); };
  const cur = log[log.length - 1]?.v;
  const spans = log.map((l, i) => ({ v: l.v, len: (log[i + 1]?.at ?? t) - l.at }));
  const sum = spans.reduce((s, x) => s + x.len, 0) || 1;
  const share = (v: View) => Math.round((spans.filter((x) => x.v === v).reduce((s, x) => s + x.len, 0) / sum) * 100);
  const strip = <div className="flex h-3 w-full max-w-md overflow-hidden rounded-full bg-white" dir="ltr" aria-hidden="true">
    {log[0] && <i style={{ width: `${(log[0].at / TOTAL) * 100}%` }} />}
    {spans.map((x, i) => <i key={i} className={x.v ? "bg-violet-400" : "bg-amber-300"} style={{ width: `${(x.len / TOTAL) * 100}%` }} />)}
  </div>;
  if (phase === "done") return (
    <Panel>
      <Score text={`⇄ ${Math.max(0, log.length - 1)}`} again={again} onAgain={begin} sub={<>
        {strip}
        <div className="flex gap-8" dir="ltr">{([0, 1] as const).map((v) => <span key={v} className="flex flex-col items-center gap-1 text-xl font-black tabular-nums"><Solid view={v} />{log.length ? share(v) : 0}%</span>)}</div>
      </>} />
    </Panel>
  );
  return (
    <Panel>
      <div className="flex flex-col items-center gap-5" dir="ltr">
        <svg viewBox="0 0 150 150" className="h-60 w-60 rounded-2xl bg-white p-4" aria-hidden="true">
          <g fill="none" stroke="#1E293B" strokeWidth={2.5} strokeLinejoin="round">
            <polygon points={sq(...LOW)} /><polygon points={sq(...HIGH)} />
            {[[0, 0], [S, 0], [0, S], [S, S]].map(([x, y]) => <path key={`${x}${y}`} d={`M${LOW[0] + x} ${LOW[1] + y}L${HIGH[0] + x} ${HIGH[1] + y}`} />)}
          </g>
          <circle cx={75} cy={75} r={2.5} fill="#EF4444" />
        </svg>
        {phase === "idle" ? <StartButton onClick={begin}>{start}</StartButton> : <>
          <div className="flex gap-4">
            {([0, 1] as const).map((v) => <button key={v} type="button" onClick={() => see(v)} aria-pressed={cur === v} aria-label={v ? "◳" : "◱"} className={`rounded-2xl border-4 bg-white p-3 ${cur === v ? "border-[var(--color-primary)]" : "border-transparent"}`}><Solid view={v} /></button>)}
          </div>
          {strip}
          <span className="text-lg font-bold tabular-nums">{Math.ceil(TOTAL - t)}</span>
        </>}
      </div>
    </Panel>
  );
}
