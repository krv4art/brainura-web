"use client";

// Игра Кима: поднос с предметами показывают, накрывают, один предмет исчезает — найти какой. Каждый раунд предметов на
// один больше; две ошибки — конец. Без слов.

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { Panel, Score, StartButton } from "./mini-ui";

const ITEMS = ["🔑", "✂️", "🕯️", "🧦", "🥄", "🪙", "🧵", "🔔", "🖊️", "🪥", "🎲", "🧲", "🪶", "🐚", "⌚", "🕶️", "🍎", "🌰", "🧩", "📎", "🎈", "🧤", "🔍", "🥁", "🪀", "🧸", "☕", "🌶️", "⚓", "🏀"];
const shuffle = <T,>(xs: readonly T[]) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const FIRST = 4;

export function KimsTray({ start, again }: { start: string; again: string }) {
  const [phase, setPhase] = useState<"idle" | "look" | "cover" | "ask" | "shown" | "done">("idle");
  const [n, setN] = useState(FIRST);
  const [tray, setTray] = useState<string[]>([]);
  const [gone, setGone] = useState("");
  const [opts, setOpts] = useState<string[]>([]);
  const [pick, setPick] = useState("");
  const [lives, setLives] = useState(2);
  const [best, setBest] = useState(0);

  const deal = (size: number) => {
    const d = shuffle(ITEMS), items = d.slice(0, size), g = items[0];
    // Чужие варианты ответа — предметы, которых на подносе не было.
    setN(size); setTray(shuffle(items)); setGone(g); setOpts(shuffle([g, ...d.slice(size, size + 3)])); setPick(""); setPhase("look");
  };
  const begin = () => { setLives(2); setBest(0); deal(FIRST); };
  useEffect(() => {
    const go = (ms: number, f: () => void) => { const id = setTimeout(f, ms); return () => clearTimeout(id); };
    if (phase === "look") return go(1500 + n * 900, () => setPhase("cover"));
    if (phase === "cover") return go(900, () => { setTray((t) => shuffle(t.filter((x) => x !== gone))); setPhase("ask"); });
  }, [phase, n, gone]);
  const answer = (o: string) => {
    if (phase !== "ask") return;
    const right = o === gone, left = right ? lives : lives - 1;
    setPick(o); setPhase("shown"); setLives(left);
    if (right) setBest(n);
    setTimeout(() => (left && n < 24 ? deal(right ? n + 1 : n) : setPhase("done")), 1300);
  };

  if (phase === "done") return <Panel><Score text={`${best}`} again={again} onAgain={begin} /></Panel>;
  return (
    <Panel>
      <div className="mx-auto flex max-w-md items-center justify-between" dir="ltr">
        <span className="text-2xl font-black tabular-nums">{n}</span>
        <span className="flex gap-1" aria-label={`${lives}`}>{[0, 1].map((i) => <Heart key={i} className={`h-6 w-6 ${i < lives ? "fill-red-500 text-red-500" : "text-slate-300"}`} aria-hidden="true" />)}</span>
      </div>
      <div className="relative mx-auto mt-3 flex min-h-64 max-w-md flex-wrap content-center items-center justify-center gap-1.5 overflow-hidden rounded-[2rem] border-8 border-[#B98A46] bg-[#F3E3C3] p-3" dir="ltr">
        {phase === "idle" ? <StartButton onClick={begin}>{start}</StartButton> : tray.map((x) => <span key={x} className="flex h-12 w-12 items-center justify-center text-3xl" aria-hidden="true">{x}</span>)}
        {phase === "cover" && <span className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#7C93C9_0_14px,#93A8D8_14px_28px)]" />}
        {phase === "look" && <i key={n + gone} className="absolute inset-x-0 bottom-0 h-2 origin-left bg-[var(--color-primary)]" style={{ animation: `kim-look ${1500 + n * 900}ms linear forwards` }} />}
        <style>{"@keyframes kim-look{from{transform:scaleX(1)}to{transform:scaleX(0)}}"}</style>
      </div>
      <div className="mt-4 flex min-h-16 justify-center gap-3" dir="ltr">
        {(phase === "ask" || phase === "shown") && opts.map((o) => <button key={o} type="button" onClick={() => answer(o)} data-hit={o === gone ? 1 : undefined} className={`h-16 w-16 rounded-2xl border-2 text-3xl ${phase === "shown" && o === gone ? "border-emerald-500 bg-emerald-100" : phase === "shown" && o === pick ? "border-red-400 bg-red-100" : "border-[var(--color-border)] bg-white"}`}>{o}</button>)}
      </div>
    </Panel>
  );
}
