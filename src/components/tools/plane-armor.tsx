"use client";

// Куда ставить броню: видны только вернувшиеся самолёты и пробоины на них. Выбрать зону → посмотреть и тех,
// кто не долетел, и что изменила броня. Числа — игрушечная модель (одно попадание на вылет), а не данные войны.

import { useMemo, useState } from "react";
import { Eye, RotateCcw, Shield } from "lucide-react";
import { Panel } from "./mini-ui";

type Zone = "nose" | "engines" | "wings" | "body" | "tail";
const ZONES: Zone[] = ["nose", "engines", "wings", "body", "tail"];
/** Шанс не вернуться после попадания в зону. */
const LOSS: Record<Zone, number> = { nose: 0.65, engines: 0.7, wings: 0.08, body: 0.08, tail: 0.12 };
/** Прямоугольники зон в поле 200 × 170: [x, y, ширина, высота]. */
const BOX: Record<Zone, [number, number, number, number][]> = {
  nose: [[92, 10, 16, 26]],
  engines: [[62, 46, 12, 26], [126, 46, 12, 26]],
  wings: [[8, 62, 50, 16], [142, 62, 50, 16]],
  body: [[91, 42, 18, 72]],
  tail: [[70, 134, 60, 14]],
};
interface Hit { zone: Zone; x: number; y: number; luck: number }
const AREA: Record<Zone, number> = { nose: 1, engines: 1.4, wings: 2.2, body: 2, tail: 1.2 };
const N = 200;
function fly(): Hit[] {
  const sum = ZONES.reduce((s, z) => s + AREA[z], 0);
  return Array.from({ length: N }, () => {
    let r = Math.random() * sum;
    const zone = ZONES.find((z) => (r -= AREA[z]) < 0) ?? "body";
    const [x, y, w, h] = BOX[zone][Math.floor(Math.random() * BOX[zone].length)];
    return { zone, x: x + Math.random() * w, y: y + Math.random() * h, luck: Math.random() };
  });
}
const lost = (h: Hit, armor: Zone | null) => h.luck < LOSS[h.zone] * (h.zone === armor ? 0.2 : 1);

function Plane({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 200 170" className="mx-auto block w-full max-w-md">
      <g fill="#CBD5E1" stroke="#64748B" strokeWidth={1.2} strokeLinejoin="round">
        <path d="M100 52 L196 66 L196 76 L100 88 L4 76 L4 66 Z" />
        <path d="M100 130 L134 138 L134 148 L100 146 L66 148 L66 138 Z" />
        <path d="M100 6 C109 8 111 24 111 44 L108 120 L103 156 L97 156 L92 120 L89 44 C89 24 91 8 100 6 Z" />
        <rect x="61" y="44" width="14" height="30" rx="6" /><rect x="125" y="44" width="14" height="30" rx="6" />
        <path d="M94 24 h12 v10 h-12 z" fill="#93C5FD" />
      </g>
      {children}
    </svg>
  );
}

export function PlaneArmor() {
  const [seed, setSeed] = useState(0);
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [armor, setArmor] = useState<Zone | null>(null);
  const [open, setOpen] = useState(false);
  const base = useMemo(() => hits?.filter((h) => !lost(h, null)).length ?? 0, [hits]);
  const now = useMemo(() => hits?.filter((h) => !lost(h, armor)).length ?? 0, [hits, armor]);
  const start = () => { setHits(fly()); setArmor(null); setOpen(false); setSeed(seed + 1); };
  const share = (n: number) => Math.round((n / N) * 100);
  return (
    <Panel>
      <div className="rounded-2xl bg-white p-3 sm:p-5" dir="ltr">
        <Plane>
          {hits?.map((h, i) => {
            const gone = lost(h, null);
            return !gone || open ? <circle key={`${seed}-${i}`} cx={h.x} cy={h.y} r={gone ? 1.9 : 1.7} fill={gone ? "#EF4444" : "#1E293B"} /> : null;
          })}
          {hits && ZONES.flatMap((z) => BOX[z].map(([x, y, w, h], i) => (
            <rect key={`${z}${i}`} x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={6} role="button" tabIndex={open ? -1 : 0} aria-label={`${ZONES.indexOf(z) + 1}`} aria-pressed={armor === z}
              onClick={() => !open && setArmor(z)} onKeyDown={(e) => { if (!open && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setArmor(z); } }}
              fill={armor === z ? "rgba(59,130,246,.22)" : "transparent"} stroke={armor === z ? "#2563EB" : "#94A3B8"} strokeWidth={armor === z ? 2.4 : 1} strokeDasharray={armor === z ? undefined : "3 3"} className="cursor-pointer" />
          )))}
        </Plane>
      </div>
      <div className="mt-4 flex min-h-14 flex-wrap items-center justify-center gap-4" dir="ltr">
        {!hits ? (
          <button type="button" onClick={start} aria-label="✈" className="btn-gradient rounded-full px-10 py-3 text-2xl font-black text-white shadow-lg">✈ × {N}</button>
        ) : (
          <>
            <span className="text-xl font-black tabular-nums">🛬 {base}<span className="text-[var(--color-text-secondary)]"> / {N}</span></span>
            {!open && <button type="button" disabled={!armor} onClick={() => setOpen(true)} aria-label="👁" className="btn-gradient inline-flex items-center gap-2 rounded-full px-7 py-3 text-white shadow-lg disabled:opacity-40"><Shield className="h-5 w-5" aria-hidden="true" /><Eye className="h-5 w-5" aria-hidden="true" /></button>}
            {open && <span className={`text-xl font-black tabular-nums ${now - base > N * 0.05 ? "text-emerald-600" : "text-red-500"}`} aria-live="polite">🛡️ → 🛬 {now} <small>(+{now - base})</small></span>}
            <button type="button" onClick={start} aria-label="↺" className="rounded-full border border-[var(--color-border)] bg-white p-3"><RotateCcw className="h-5 w-5" aria-hidden="true" /></button>
          </>
        )}
      </div>
      {open && (
        <div className="mx-auto mt-3 max-w-md space-y-2" dir="ltr">
          {[[share(base), "✈"], [share(now), "🛡️"]].map(([v, i]) => (
            <div key={i} className="flex items-center gap-3 font-bold tabular-nums"><span className="w-7 text-center">{i}</span><span className="flex h-5 flex-1 overflow-hidden rounded-full bg-red-200"><span className="h-full bg-emerald-500 transition-all" style={{ width: `${v}%` }} /></span><span className="w-12 text-end">{v}%</span></div>
          ))}
        </div>
      )}
    </Panel>
  );
}
