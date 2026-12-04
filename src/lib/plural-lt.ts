/** Lietuvių kalba: 1, 21, 31 … (ne 11) → vns. vard.; 2–9, 22–29 … (ne 12–19) → dgs. vard.; 0, 10–20, 30 … → dgs. kilm. */
export function pluralLt(n: number, one: string, few: string, other: string): string {
  const m10 = Math.abs(n) % 10;
  const m100 = Math.abs(n) % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 9 && (m100 < 11 || m100 > 19)) return few;
  return other;
}
