"use client";

// Умножение двузначных в уме: прямоугольник, разрезанный на десятки и единицы, — четыре простых произведения и их сумма.
// Сначала задача и поле ответа, затем кнопка открывает разбор по частям. Без слов.

import { useState } from "react";
import { Check, Dices, Lightbulb } from "lucide-react";
import { Panel } from "./mini-ui";

const rnd = () => { let n = 0; while (n % 10 === 0) n = 12 + Math.floor(Math.random() * 87); return n; };
const parts = (n: number) => [n - (n % 10), n % 10];

export function AreaMultiply() {
  const [task, setTask] = useState<[number, number]>([47, 36]);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(0);
  const [state, setState] = useState<"" | "ok" | "no">("");
  const [score, setScore] = useState([0, 0]);
  const [a, b] = task;
  const [A, B] = [parts(a), parts(b)];
  const cells = [A[0] * B[0], A[1] * B[0], A[0] * B[1], A[1] * B[1]];
  const check = () => {
    if (!text || state === "ok") return;
    const ok = Number(text) === a * b;
    if (!state) setScore([score[0] + (ok ? 1 : 0), score[1] + 1]);
    setState(ok ? "ok" : "no");
    if (ok) setOpen(5);
  };
  const next = () => { setTask([rnd(), rnd()]); setText(""); setOpen(0); setState(""); };
  const colors = ["bg-sky-100 text-sky-900", "bg-amber-100 text-amber-900", "bg-violet-100 text-violet-900", "bg-emerald-100 text-emerald-900"];
  return (
    <Panel>
      <form className="flex flex-wrap items-center justify-center gap-2.5" dir="ltr" onSubmit={(e) => { e.preventDefault(); check(); }}>
        <span className="text-3xl font-black tabular-nums sm:text-4xl">{a} × {b} =</span>
        <input inputMode="numeric" value={text} onChange={(e) => { setText(e.target.value.replace(/\D/g, "").slice(0, 4)); }} aria-label="=" className={`w-28 rounded-2xl border-2 bg-white px-2 py-2 text-center text-3xl font-black tabular-nums focus:outline-none ${state === "ok" ? "border-emerald-500 text-emerald-700" : state === "no" ? "border-red-400" : "border-[var(--color-border)] focus:border-[var(--color-primary)]"}`} />
        <button type="submit" aria-label="✓" className="btn-gradient rounded-full p-3 text-white shadow-lg"><Check className="h-6 w-6" aria-hidden="true" /></button>
      </form>
      <div className="mx-auto mt-5 grid w-full max-w-md grid-cols-[3rem_2.2fr_1fr] gap-1.5 text-center font-bold tabular-nums" dir="ltr">
        <span />
        <span>{A[0]}</span><span>{A[1]}</span>
        {[0, 1].map((r) => [
          <span key={`h${r}`} className="self-center">{B[r]}</span>,
          ...[0, 1].map((c) => {
            const i = r * 2 + c;
            return <span key={i} className={`flex items-center justify-center rounded-xl px-1 text-xl font-black ${r ? "h-16" : "h-24"} ${i < open ? colors[i] : "bg-white text-[var(--color-text-secondary)]"}`}>{i < open ? cells[i] : <small className="text-base font-bold">{A[c]} × {B[r]}</small>}</span>;
          }),
        ])}
      </div>
      <p className="mt-4 min-h-8 text-center text-lg font-black tabular-nums" dir="ltr" aria-live="polite">{open >= 5 ? `${cells.join(" + ")} = ${a * b}` : ""}</p>
      <div className="mt-2 flex items-center justify-center gap-3" dir="ltr">
        <button type="button" onClick={() => setOpen(open + 1)} disabled={open >= 5} aria-label="💡" className="rounded-full border border-[var(--color-border)] bg-white p-3 disabled:opacity-40"><Lightbulb className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={next} aria-label="→" className="rounded-full border border-[var(--color-border)] bg-white p-3"><Dices className="h-5 w-5" aria-hidden="true" /></button>
        <span className="font-bold tabular-nums text-[var(--color-text-secondary)]">{score[0]} / {score[1]}</span>
      </div>
    </Panel>
  );
}
