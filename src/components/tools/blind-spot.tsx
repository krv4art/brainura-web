"use client";

// Слепое пятно: смотреть одним глазом на крестик и двигать точку, пока она не исчезнет.
// Для правого глаза точка справа от крестика, для левого — слева (пятно лежит к виску, ~14° от центра).
// Без слов: переключатель глаза, ползунок, кнопка хода.

import { useEffect, useState } from "react";
import { Eye, EyeOff, Pause, Play } from "lucide-react";
import { Panel } from "./mini-ui";

export function BlindSpot() {
  const [right, setRight] = useState(true);
  const [pos, setPos] = useState(35);
  const [dir, setDir] = useState(0);
  useEffect(() => {
    if (!dir) return;
    const t = setInterval(() => setPos((p) => { const q = p + dir * 0.35; if (q > 100 || q < 5) { setDir(-dir); return p; } return q; }), 40);
    return () => clearInterval(t);
  }, [dir]);
  const side = (p: number) => ({ [right ? "left" : "right"]: `${6 + p * 0.86}%` });
  return (
    <Panel>
      <div className="flex justify-center gap-3" dir="ltr">
        {[false, true].map((r) => (
          <button key={String(r)} type="button" onClick={() => setRight(r)} aria-pressed={r === right}
            className={`flex items-center gap-3 rounded-full border px-5 py-2 ${r === right ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10" : "border-[var(--color-border)] bg-white"}`}>
            {r ? <><EyeOff className="h-6 w-6 opacity-40" aria-hidden="true" /><Eye className="h-6 w-6" aria-hidden="true" /></> : <><Eye className="h-6 w-6" aria-hidden="true" /><EyeOff className="h-6 w-6 opacity-40" aria-hidden="true" /></>}
          </button>
        ))}
      </div>
      <div className="relative mt-5 h-40 overflow-hidden rounded-2xl bg-white" dir="ltr" aria-hidden="true">
        <span className="absolute top-1/2 -translate-y-1/2 text-4xl font-black leading-none text-[var(--color-text)]" style={side(0)}>+</span>
        <span className="absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-red-500" style={side(pos)} />
      </div>
      <div className="mt-4 flex items-center gap-4" dir="ltr">
        <button type="button" onClick={() => setDir(dir ? 0 : 1)} aria-label={dir ? "⏸" : "▶"} className="rounded-full border border-[var(--color-border)] bg-white p-3">
          {dir ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
        </button>
        <input type="range" min={5} max={100} step={0.5} value={right ? pos : 105 - pos} aria-label="● ↔ +"
          onChange={(e) => { setDir(0); setPos(right ? Number(e.target.value) : 105 - Number(e.target.value)); }} className="h-2 flex-1 accent-[var(--color-primary)]" />
      </div>
    </Panel>
  );
}
