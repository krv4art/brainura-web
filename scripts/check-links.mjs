// Сборка падает, если кто-то импортировал next/link в обход src/components/link.tsx (см. комментарий там).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const bad = readdirSync("src", { recursive: true })
  .map((f) => join("src", String(f)))
  .filter((f) => f.endsWith(".tsx") && !/components[\\/]link\.tsx$/.test(f))
  .filter((f) => /from ["']next\/link["']/.test(readFileSync(f, "utf8")));

if (bad.length) {
  console.error(`next/link импортирован напрямую — нужен "@/components/link":\n${bad.join("\n")}`);
  process.exit(1);
}
