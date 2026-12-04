/** Slovenščina: ednina / dvojina / 3–4 / 5+ (po ostanku pri deljenju s 100: 1, 101 → ednina; 2, 102 → dvojina). */
export function pluralSl(n: number, one: string, two: string, few: string, other: string): string {
  const m = Math.abs(n) % 100;
  if (m === 1) return one;
  if (m === 2) return two;
  if (m === 3 || m === 4) return few;
  return other;
}
