// Запас статей: пишем впрок, выходят сами по очереди (queue.json). Как это устроено —
// docs/growth/ARTICLE_STOCK.md в репо приложения.
//
// Каркас статьи (spec.ts) один на все языки: порядок блоков, ЧИСЛА таблиц, источники, инструмент.
// Файл языка (<пачка>/<код>.ts) — только текст, написанный вручную. Совпадение текста с каркасом
// проверяет `node scripts/stock.mjs check`; статья с ошибкой не публикуется.

import type { WidgetId } from "@/components/tools/widget-for";

export type Pair = [string, string];
/** `rows` — ячейки, которые нельзя собрать из чисел: по строке на строку таблицы. */
export interface TableText {
  head: string[];
  note?: string;
  rows?: string[][];
}
export type BlockText = string | string[] | Pair[] | TableText;

export interface StockText {
  slug: string;
  name: string;
  blurb: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  take: string[];
  /** По строке на раздел каркаса: заголовок, затем тексты его блоков по порядку (cta и widget — без текста). */
  s: [h2: string, ...blocks: BlockText[]][];
  faq: Pair[];
}

export type SpecBlock =
  | "p"
  | "tip"
  | "note"
  | { ul: number }
  | { steps: number }
  /** Пары «миф — факт». */
  | { myth: number }
  /** Готовые строки из чисел; `text` — сколько текстовых ячеек дописывает язык в каждую строку справа. */
  | { table: (string | number)[][]; text?: number }
  /** Карточка-переход на тест или игру сайта. */
  | { cta: `tests/${string}` | `games/${string}` }
  | { widget: WidgetId };

export interface StockSpec {
  /** Английский слаг = ключ языковых версий. */
  key: string;
  topic: "memory" | "attention" | "thinking" | "reading" | "myths";
  tool?: WidgetId;
  take: number;
  faq: number;
  sections: { id: string; blocks: SpecBlock[] }[];
  /** Числа, которые обязаны стоять в тексте цифрами (сверка фактов между языками). */
  must: string[];
  sources: { text: string; url: string }[];
}
