// Česká množná čísla: 1 → one, 2–4 → few, ostatní (0, 5+, 22 …) → many. Na rozdíl od polštiny bez ohledu na poslední číslici.
export function pluralCs(n: number, one: string, few: string, many: string): string {
  if (n === 1) return one;
  if (n >= 2 && n <= 4) return few;
  return many;
}
