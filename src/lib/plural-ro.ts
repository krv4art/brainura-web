// Numerale în română: 1 → singular; 0, 2–19 (și 101–119 …) → plural fără „de”; 20+ (ultimele două cifre 00 sau 20–99) → „de” + plural.
export function countRo(n: number, one: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  const r = n % 100;
  if (n !== 0 && (r === 0 || r >= 20)) return `${n} de ${many}`;
  return `${n} ${many}`;
}
