"use client";

// Какое тело складывается из развёртки: 8 тел, 10 раундов, четыре рисунка на выбор. Без слов.
// Данные многогранников — solid-nets-data.ts (scripts/print_pdf/solids.py), цилиндр и конус нарисованы здесь.

import { useState } from "react";
import { shuffle } from "@/lib/shuffle";
import { Dots, Panel, Score, StartButton } from "./mini-ui";
import { SOLIDS, type Shape } from "./solid-nets-data";

const COLORS = ["#4A90E2", "#F97316", "#10B981", "#A855F7", "#EF4444", "#F59E0B", "#06B6D4", "#EC4899"];
const KEYS = [...Object.keys(SOLIDS), "cylinder", "cone"];
const N = 10;

function Net({ id, shape }: { id: string; shape: Shape | null }) {
  if (id === "cylinder") return (
    <svg viewBox="-2 -2 104 104" className="h-full max-w-full" aria-hidden="true">
      <rect x="0" y="30" width="100" height="40" fill={COLORS[0]} /><circle cx="50" cy="14.1" r="15.9" fill={COLORS[1]} /><circle cx="50" cy="85.9" r="15.9" fill={COLORS[1]} />
    </svg>
  );
  // Сектор 144°: дуга равна окружности основания, радиус основания = 0,4 образующей.
  if (id === "cone") return (
    <svg viewBox="-2 -2 118 106" className="h-full max-w-full" aria-hidden="true">
      <path d="M57 0 L0 18.5 A60 60 0 0 0 114 18.5 Z" fill={COLORS[0]} /><circle cx="57" cy="84" r="24" fill={COLORS[1]} />
    </svg>
  );
  if (!shape) return null;
  return (
    <svg viewBox={`-2 -2 ${shape[0] + 4} ${shape[1] + 4}`} className="h-full max-w-full" aria-hidden="true">
      {shape[2].map((p, i) => <polygon key={i} points={p} fill={COLORS[i % 8]} stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />)}
    </svg>
  );
}

function Solid({ id }: { id: string }) {
  if (id === "cylinder") return (
    <svg viewBox="-3 -3 76 106" className="h-full max-w-full" aria-hidden="true"><path d="M0 14 V86 A35 14 0 0 0 70 86 V14" fill="#8CB8EC" stroke="#1E293B" strokeWidth="2" /><ellipse cx="35" cy="14" rx="35" ry="14" fill="#C9DFF7" stroke="#1E293B" strokeWidth="2" /></svg>
  );
  if (id === "cone") return (
    <svg viewBox="-3 -3 86 106" className="h-full max-w-full" aria-hidden="true"><path d="M40 0 L0 84 A40 15 0 0 0 80 84 Z" fill="#8CB8EC" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" /><path d="M0 84 A40 15 0 0 1 80 84" fill="none" stroke="#1E293B" strokeWidth="1.2" strokeDasharray="4 3" opacity={0.6} /></svg>
  );
  const [w, h, faces] = SOLIDS[id].pic;
  return (
    <svg viewBox={`-3 -3 ${w + 6} ${h + 6}`} className="h-full max-w-full" aria-hidden="true">
      {faces.map(([p, l], i) => l < 0 ? <polygon key={i} points={p} fill="none" stroke="#1E293B" strokeWidth={1.2} strokeDasharray="4 3" opacity={0.6} /> : <polygon key={i} points={p} fill={`hsl(213 70% ${Math.round(48 + l * 42)}%)`} stroke="#1E293B" strokeWidth={2} strokeLinejoin="round" />)}
    </svg>
  );
}

interface Task { id: string; shape: Shape | null; options: string[] }
function makeTasks(): Task[] {
  const ids = [...shuffle(KEYS), ...shuffle(Object.keys(SOLIDS))].slice(0, N);
  return ids.map((id) => ({
    id,
    shape: SOLIDS[id] ? shuffle(SOLIDS[id].nets)[0] : null,
    options: shuffle([id, ...shuffle(KEYS.filter((x) => x !== id)).slice(0, 3)]),
  }));
}

export function SolidNets({ start, again }: { start: string; again: string }) {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const n = picked ? marks.length - 1 : marks.length;
  const begin = () => { setTasks(makeTasks()); setMarks([]); setPicked(null); };
  const t = tasks?.[n];
  const pick = (id: string) => {
    if (!t || picked) return;
    setPicked(id);
    setMarks([...marks, id === t.id]);
    setTimeout(() => setPicked(null), id === t.id ? 700 : 1600);
  };
  return (
    <Panel>
      <Dots n={N} marks={marks} />
      <div className="mt-5 flex h-60 items-center justify-center rounded-2xl bg-white p-4" dir="ltr">
        {!tasks && <div className="flex h-full flex-col items-center justify-between gap-4"><div className="h-32"><Net id="triPrism" shape={SOLIDS.triPrism.nets[0]} /></div><StartButton onClick={begin}>{start}</StartButton></div>}
        {t && <Net id={t.id} shape={t.shape} />}
        {tasks && !t && <Score text={`${marks.filter(Boolean).length} / ${N}`} again={again} onAgain={begin} />}
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3" dir="ltr">
        {(t?.options ?? ["cube", "triPrism", "sqPyramid", "cylinder"]).map((id, i) => (
          <button key={id} type="button" disabled={!t || !!picked} onClick={() => pick(id)} aria-label={String(i + 1)}
            className={`flex h-24 items-center justify-center rounded-2xl border-2 bg-white p-2 sm:h-28 sm:p-3 ${picked && id === t?.id ? "border-emerald-500 bg-emerald-50" : picked === id ? "border-red-400 bg-red-50" : "border-[var(--color-border)]"} ${t ? "" : "opacity-50"}`}>
            <Solid id={id} />
          </button>
        ))}
      </div>
    </Panel>
  );
}
