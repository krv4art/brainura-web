// Польское множественное число: 1 słowo · 2–4 słowa (кроме 12–14) · 5+ słów (и 21, 25, 112…).
// pluralRu здесь не годится: по-русски 21 — «слово», по-польски 21 — «słów».
export function pluralPl(n: number, one: string, few: string, many: string): string {
  if (n === 1) return one;
  const d = n % 10;
  const h = n % 100;
  if (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) return few;
  return many;
}
