// Latviešu daudzskaitlis (CLDR): «one» — skaitļi, kas beidzas ar 1, izņemot 11 (1, 21, 101: «vārds»),
// pārējie — daudzskaitlis (2, 10, 11, 15: «vārdi»). Forma «zero» (0, 10, 11–19) sakrīt ar daudzskaitli.
export function pluralLv(n: number, one: string, other: string): string {
  const m10 = Math.abs(n) % 10;
  const m100 = Math.abs(n) % 100;
  return m10 === 1 && m100 !== 11 ? one : other;
}
