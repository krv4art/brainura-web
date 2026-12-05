// العدد والمعدود في العربية (05.12.2026): 1 — مفرد («حركة واحدة»)، 2 — مثنى («حركتان»)، 3–10 — جمع مجرور
// («5 حركات»)، 11–99 — مفرد منصوب («15 حركة»)، المئات والآلاف — مفرد مجرور («100 حركة»). الأرقام غربية كما في التطبيق.
// `one` و`two` — عبارتان كاملتان، لأن «واحد/واحدة» يتبع جنس المعدود.
export function countAr(n: number, one: string, two: string, few: string, many: string): string {
  if (n === 1) return one;
  if (n === 2) return two;
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${n} ${few}`;
  return `${n} ${many}`;
}
