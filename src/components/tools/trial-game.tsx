"use client";

// Пробные партии на страницах игр: Line Tracing, Bourdon Test, Mathmoji, Mirror Reading.
//
// 🔒 Это ПРОБА, а не замена приложения (решение владельца 28.12.2026: «ограничить, чтобы не
// конкурировали с приложением»): ROUNDS лёгких раундов уровня 1–10, без уровней, очков и
// рекорда; не больше TRIALS_PER_DAY партий в день, дальше — только кнопка приложения.
// Режимы старших уровней (кубики, созвездия, моно-цвет, поиск знака, тексты) сюда не добавлять.
//
// Подписи — знаками («3 → ?»), поэтому игра работает на всех языках без новых строк. Слово
// «Начать» — из словаря «Найди пару», слова Mirror Reading — из словаря анаграмм (свои на язык),
// подпись кнопки приложения (`appLabel`) приходит со страницы (UI.game.playIn).

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { APP_STORE_URL, playUrl } from "@/lib/site";
import { WORDS } from "./anagrams-game";
import { STRINGS as CARD_STRINGS } from "./card-match-game";
import { makeTangle, toPath, H, W } from "./tangle";

export type TrialId = "line-tracing" | "bourdon-test" | "mathmoji" | "mirror-reading";

const ROUNDS = 3;
const TRIALS_PER_DAY = 3;

type Rng = () => number;

interface Round {
  /** Поле; `picked` = null, пока ответа нет. */
  board: (picked: number | null) => ReactNode;
  question: ReactNode;
  options: ReactNode[];
  answer: number;
}

// ───────── случайность ─────────

/** Генератор с зерном: первая картинка одинакова на сервере и в браузере. */
function seeded(seed: number): Rng {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
function shuffle<T>(r: Rng, xs: readonly T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = int(r, 0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** Верное число и 3 похожих, по возрастанию. */
function numberOptions(r: Rng, right: number, near: number[]): number[] {
  const set = new Set([right]);
  for (const n of [...shuffle(r, near), right + 1, right + 2, right + 3]) if (n >= 0 && set.size < 4) set.add(n);
  return [...set].sort((a, b) => a - b);
}

// ───────── Line Tracing: 5 цветных линий ─────────

const LINE_COLORS = ["#E84393", "#3B82F6", "#10B981", "#D97706", "#8B5CF6"];

function lineRound(r: Rng): Round {
  const ends = shuffle(r, [0, 1, 2, 3, 4]);
  const paths = makeTangle(ends, r).map(toPath);
  const asked = int(r, 0, 4);
  const y = (i: number) => ((i + 0.5) / 5) * H;
  return {
    board: (picked) => (
      <svg viewBox={`-34 -8 ${W + 68} ${H + 16}`} className="mx-auto w-full max-w-[420px]" role="img" aria-hidden="true">
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={LINE_COLORS[i]}
            strokeLinecap="round"
            strokeWidth={picked !== null && i === asked ? 6 : 3.5}
            opacity={picked !== null && i !== asked ? 0.18 : 1}
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} fontSize="17" fontWeight="800" textAnchor="middle" dominantBaseline="central">
            <circle cx={-16} cy={y(i)} r={15} fill={i === asked ? "var(--color-primary)" : "#fff"} stroke="var(--color-border)" />
            <text x={-16} y={y(i)} fill={i === asked ? "#fff" : "var(--color-text)"}>{i + 1}</text>
            <circle cx={W + 16} cy={y(i)} r={15} fill={picked !== null && i === ends[asked] ? "#27AE60" : "#fff"} stroke="var(--color-border)" />
            <text x={W + 16} y={y(i)} fill={picked !== null && i === ends[asked] ? "#fff" : "var(--color-text)"}>{"ABCDE"[i]}</text>
          </g>
        ))}
      </svg>
    ),
    question: `${asked + 1} → ?`,
    options: ["A", "B", "C", "D", "E"],
    answer: ends[asked],
  };
}

// ───────── Bourdon Test: сетка 4×5, посчитать знак ─────────

const CYRILLIC = new Set<Locale>(["ru", "uk", "be", "bg", "sr", "mk", "kk", "ky", "tg", "mn"]);
// Письменности без латиницы и кириллицы получают только цифры — они понятны всем.
const DIGITS_ONLY = new Set<Locale>([
  "am", "ar", "bn", "el", "fa", "gu", "he", "hi", "hy", "ja", "ka", "km", "kn", "ko", "lo", "ml", "mr", "my", "ne", "pa", "si", "ta", "te", "th", "ur", "zh", "zhs",
]);

function bourdonRound(r: Rng, lang: Locale, n: number): Round {
  const letters = CYRILLIC.has(lang) ? "бвнпршт" : "bdpqhnu";
  const digits = "3568092";
  const pool = shuffle(r, [...(DIGITS_ONLY.has(lang) || n % 2 === 1 ? digits : letters)]);
  const target = pool[0];
  const count = int(r, 4, 8);
  const cells = shuffle(r, Array.from({ length: 20 }, (_, i) => (i < count ? target : pool[int(r, 1, 5)])));
  const opts = numberOptions(r, count, [count - 1, count + 1, count - 2, count + 2]);
  return {
    board: (picked) => (
      <div className="mx-auto grid w-full max-w-[380px] grid-cols-5 gap-2">
        {cells.map((c, i) => (
          <span
            key={i}
            className={`flex aspect-square items-center justify-center rounded-xl border text-3xl font-bold ${
              picked !== null && c === target
                ? "border-[#27AE60] bg-[#E8F8EF] text-[#1E8449]"
                : "border-[var(--color-border)] bg-white text-[var(--color-text)]"
            }`}
          >
            {c}
          </span>
        ))}
      </div>
    ),
    question: <><span className="rounded-lg bg-[var(--color-primary)] px-3 py-0.5 text-white">{target}</span> × ?</>,
    options: opts,
    answer: opts.indexOf(count),
  };
}

// ───────── Mathmoji: три строки, всегда решается по порядку ─────────

const ICONS = ["🍎", "🍌", "🍇", "🍓", "🍒", "🥝", "🐶", "🐱", "🐼", "🦊", "⚽", "🎸", "🎁", "🌻"];

function mathRound(r: Rng, n: number): Round {
  const [A, B] = shuffle(r, ICONS);
  const a = int(r, 2, 9);
  let b = int(r, 2, 9);
  if (b === a) b = a === 9 ? 2 : a + 1;
  // Раунд 1 — сложить, 2 — одна иконка дважды, 3 — умножить.
  const last = [
    { text: `${A} + ${B} = ?`, value: a + b, near: [a + b + b, a + a + b] },
    { text: `${B} + ${A} + ${A} = ?`, value: b + 2 * a, near: [a + b, a + 2 * b] },
    { text: `${A} × ${B} = ?`, value: a * b, near: [a + b, a * b + a] },
  ][n % 3];
  const opts = numberOptions(r, last.value, last.near);
  const lines = [`${A} + ${A} + ${A} = ${3 * a}`, `${A} + ${B} + ${B} = ${a + 2 * b}`, last.text];
  return {
    board: (picked) => (
      <div className="space-y-3 text-center text-2xl font-bold tabular-nums text-[var(--color-text)] sm:text-3xl">
        {lines.map((l, i) => (
          <p key={i} className={i === 2 ? "rounded-2xl bg-[var(--color-primary)]/10 py-3" : "py-1"}>
            {i === 2 && picked !== null ? l.replace("?", String(last.value)) : l}
          </p>
        ))}
        <p className={`text-lg ${picked === null ? "invisible" : "text-[#1E8449]"}`} aria-hidden={picked === null}>
          {A} = {a}, {B} = {b}
        </p>
      </div>
    ),
    question: "= ?",
    options: opts,
    answer: opts.indexOf(last.value),
  };
}

// ───────── Mirror Reading: слово в зеркале, выбрать обычное ─────────

function mirrorRound(r: Rng, lang: Locale, n: number): Round {
  const words = shuffle(r, WORDS[lang]);
  const word = words[0];
  // Неверные — самые похожие: та же длина, общие первая/последняя буквы.
  const alike = (w: string) =>
    Number(w.length === word.length) * 2 + Number(w[0] === word[0]) * 2 + Number(w.at(-1) === word.at(-1)) * 2 + Number(w[1] === word[1]);
  const opts = shuffle(r, [word, ...words.slice(1).sort((x, y) => alike(y) - alike(x)).slice(0, 3)]);
  // Раунд 3 — вверх ногами: вторая игра той же страницы.
  const flip = n % 3 === 2 ? "rotate(180deg)" : "scaleX(-1)";
  return {
    board: (picked) => (
      <p className="flex min-h-40 items-center justify-center text-center">
        <span
          className="inline-block text-4xl font-bold text-[var(--color-text)] transition-transform duration-500 sm:text-6xl"
          style={{ transform: picked === null ? flip : "none" }}
        >
          {word}
        </span>
      </p>
    ),
    question: "= ?",
    options: opts,
    answer: opts.indexOf(word),
  };
}

function makeRound(id: TrialId, r: Rng, lang: Locale, n: number): Round {
  switch (id) {
    case "line-tracing":
      return lineRound(r);
    case "bourdon-test":
      return bourdonRound(r, lang, n);
    case "mathmoji":
      return mathRound(r, n);
    case "mirror-reading":
      return mirrorRound(r, lang, n);
  }
}

// ───────── лимит партий в день ─────────

const dayKey = (id: TrialId) => {
  const d = new Date();
  return `brainura.trial.${id}.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
function usedToday(id: TrialId): number {
  try {
    return Number(window.localStorage.getItem(dayKey(id)) ?? 0);
  } catch {
    return 0;
  }
}
function countTrial(id: TrialId) {
  try {
    window.localStorage.setItem(dayKey(id), String(usedToday(id) + 1));
  } catch {
    /* без хранилища лимит не считается */
  }
}

// ───────── оболочка ─────────

export function TrialGame({ id, lang, appLabel }: { id: TrialId; lang: Locale; appLabel: string }) {
  const [phase, setPhase] = useState<"idle" | "play" | "done">("idle");
  const [n, setN] = useState(0);
  const [round, setRound] = useState<Round>(() => makeRound(id, seeded(7), lang, 0));
  const [picked, setPicked] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [left, setLeft] = useState(TRIALS_PER_DAY);
  const [store, setStore] = useState(() => (lang === "en" ? playUrl(`trial-${id}`) : playUrl(`${lang}-trial-${id}`, "seo", lang)));
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // После загрузки: лимит лежит в браузере, а магазин зависит от телефона.
    const used = usedToday(id);
    setLeft(TRIALS_PER_DAY - used);
    if (used >= TRIALS_PER_DAY) setPhase("done");
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) setStore(APP_STORE_URL);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [id]);

  const deal = (k: number) => {
    setN(k);
    setPicked(null);
    setRound(makeRound(id, Math.random, lang, k));
  };
  const start = () => {
    countTrial(id);
    setLeft((v) => v - 1);
    setMarks([]);
    deal(0);
    setPhase("play");
  };
  const pick = (i: number) => {
    if (phase !== "play" || picked !== null) return;
    setPicked(i);
    setMarks((m) => [...m, i === round.answer]);
    timer.current = setTimeout(() => (n + 1 < ROUNDS ? deal(n + 1) : setPhase("done")), 1600);
  };

  const idle = phase === "idle";
  return (
    <div>
      <div className="flex h-8 items-center justify-center gap-2" aria-live="polite">
        {Array.from({ length: ROUNDS }, (_, i) => (
          <span
            key={i}
            className={`flex h-7 w-7 items-center justify-center rounded-full border text-white ${
              marks[i] === undefined ? "border-[var(--color-border)] bg-white" : marks[i] ? "border-[#27AE60] bg-[#27AE60]" : "border-[#D64545] bg-[#D64545]"
            }`}
          >
            {marks[i] === undefined ? null : marks[i] ? <Check className="h-4 w-4" aria-label="✓" /> : <X className="h-4 w-4" aria-label="✗" />}
          </span>
        ))}
      </div>

      <div className="relative mt-4 rounded-3xl bg-[var(--color-surface)] p-4 shadow-inner sm:p-6">
        {phase !== "done" ? (
          <>
            {/* Поле и ответы — слева направо и в RTL: формулы, «3 → ?», цифры слева, буквы справа. */}
            <div dir="ltr" inert={idle} className={idle ? "select-none blur-[5px]" : ""}>
              {round.board(picked)}
              <p className="mt-4 text-center text-2xl font-extrabold text-[var(--color-text)]">{round.question}</p>
              <div className={`mx-auto mt-4 grid max-w-[460px] gap-2 ${id === "mirror-reading" ? "grid-cols-2" : round.options.length === 5 ? "grid-cols-5" : "grid-cols-4"}`}>
                {round.options.map((o, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => pick(i)}
                    className={`min-h-12 touch-manipulation rounded-xl border px-1 py-2 text-lg font-bold transition ${
                      picked !== null && i === round.answer
                        ? "border-[#27AE60] bg-[#27AE60] text-white"
                        : picked === i
                          ? "border-[#D64545] bg-[#D64545] text-white"
                          : "border-[var(--color-border)] bg-white text-[var(--color-text)] hover:border-[var(--color-primary)]"
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
            {idle && (
              <div className="absolute inset-0 flex items-center justify-center">
                <button type="button" onClick={start} className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]">
                  {CARD_STRINGS[lang].start}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot/res_cheer.webp" alt="" width={112} height={112} className="h-28 w-28 object-contain" />
            {marks.length > 0 && (
              <p dir="ltr" className="text-gradient text-4xl font-black tabular-nums">{marks.filter(Boolean).length} / {ROUNDS}</p>
            )}
            <a href={store} className="btn-gradient rounded-2xl px-6 py-4 text-lg font-extrabold text-white shadow-lg transition hover:scale-[1.02]">
              {appLabel}
            </a>
            {left > 0 && (
              <button type="button" onClick={start} className="inline-flex items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-5 py-3 font-bold text-[var(--color-text)]">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {CARD_STRINGS[lang].start}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
