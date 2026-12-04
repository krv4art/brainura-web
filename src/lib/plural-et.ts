// Eesti: 1 mäng / 3 mängu — pärast arvu > 1 ainsuse osastav (one / other).
export function pluralEt(n: number, one: string, other: string): string {
  return Math.abs(n) === 1 ? one : other;
}
