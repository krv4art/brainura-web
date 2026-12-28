// Пачка 2 статей (28.12.2026): чтение 100 страниц, реакция по возрасту, digit span, переключение задач.
//
// Каркас общий (build.ts): порядок блоков, таблицы, ЧИСЛА и источники — одни на все языки. Файл языка
// (<код>.ts) — только текст, написанный вручную под поиск этого языка. Число из исследования в тексте
// языка должно совпадать с build.ts. Ключи и источники — docs/growth/seo/pages/learn/batch2.md (репо приложения).

export interface Head {
  slug: string;
  name: string;
  blurb: string;
  /** ≤ 60 знаков, с главным ключом. */
  title: string;
  /** 70–160 знаков. */
  description: string;
  h1: string;
  lead: string;
  takeaways: string[];
  faq: [q: string, a: string][];
}
type Step = [title: string, text: string];

export interface CalcText {
  pages: string;
  perPage: string;
  /** Кнопка секундомера: замерить одну страницу своей книги. */
  measure: string;
  stop: string;
  total: string;
}

export interface SwitchText {
  intro: string;
  start: string;
  again: string;
  repeat: string;
  switch: string;
  cost: string;
  errors: string;
}

export interface Batch2 {
  read: Head & {
    calc: CalcText;
    table: { h2: string; p: string; pages: string; perPage: string; note: string };
    own: { h2: string; steps: Step[]; tip: string };
    slow: { h2: string; items: string[] };
    day: { h2: string; p: string; items: string[] };
  };
  react: Head & {
    table: { h2: string; p: string; age: string; time: string; note: string };
    why: { h2: string; p: string; tip: string };
    slows: { h2: string; p: string; items: string[] };
    fair: { h2: string; steps: Step[] };
  };
  digit: Head & {
    how: { h2: string; steps: Step[] };
    norm: { h2: string; p: string; age: string; forward: string; backward: string; note: string };
    diff: { h2: string; forward: Step; backward: Step };
    longer: { h2: string; items: string[]; p: string };
  };
  swap: Head & {
    tool: SwitchText;
    measures: { h2: string; p: string; items: string[] };
    multi: { h2: string; p: string; myth: string; fact: string };
    media: { h2: string; p: string };
    less: { h2: string; steps: Step[] };
  };
}
