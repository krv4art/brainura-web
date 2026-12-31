// Кнопка «PDF · A4» — задания для печати к игре или тесту. Файлы (public/print) и список готового
// (src/content/print.json) собирает scripts/print_pdf/make.py в репо приложения; руками не править.
// Подпись без слов — одна на все языки. Нет файла на языке и нет общего — кнопки нет.

import { Printer } from "lucide-react";
import PRINT from "@/content/print.json";
import type { Locale } from "@/lib/i18n";

const FILES: Record<string, { all: boolean; langs: string[] }> = PRINT;
/** Статьи, к которым подходят задания игры: ключ статьи → набор. */
const ARTICLE_SETS: Record<string, string> = { "how-to-solve-shikaku": "quarters", "mental-math-tricks": "quick-math", "memorize-times-tables": "times-tables", "matchstick-puzzles": "matchstick-puzzles", "kims-game": "kims-game" };

export function PrintLink({ id: key, lang }: { id: string; lang: Locale }) {
  const id = ARTICLE_SETS[key] ?? key;
  const f = FILES[id];
  const file = f?.langs.includes(lang) ? `${id}-${lang}` : f?.all ? id : null;
  if (!file) return null;
  return (
    <a href={`/print/${file}.pdf`} target="_blank" rel="noopener"
      className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-6 py-3 font-semibold transition hover:shadow-md">
      <Printer className="h-5 w-5" aria-hidden="true" /><span dir="ltr">PDF · A4</span>
    </a>
  );
}
