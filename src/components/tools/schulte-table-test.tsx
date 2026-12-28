"use client";

// Таблица Шульте: числа 1…N² вразброс, найти по порядку. Таймер — с первого клика
// по «Start», ошибки считаются, но не останавливают. Точка в центре — ориентир
// для взгляда (держать его в центре и искать периферийным зрением).

import { pluralLv } from "@/lib/plural-lv";
import { pluralLt } from "@/lib/plural-lt";
import { pluralSl } from "@/lib/plural-sl";
import { countRo } from "@/lib/plural-ro";
import { pluralCs } from "@/lib/plural-cs";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { pluralPl } from "@/lib/plural-pl";
import { pluralRu } from "@/lib/plural-ru";
import { loadBest, saveBest } from "./storage";

const SIZES = [3, 4, 5, 6, 7] as const;

function shuffled(n: number) {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
interface Strings {
  grid: string;
  find: string;
  errors: (n: number) => string;
  best: (size: number) => string;
  result: (secs: string, errors: number) => string;
  start: (size: number) => string;
  hint: (total: number) => string;
  /** «с» — единица секунд в строке состояния */
  sec: string;
}

const EN: Strings = {
  grid: "Grid:",
  find: "Find",
  errors: (n) => `errors ${n}`,
  best: (n) => `Best ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} error${e === 1 ? "" : "s"} — play again`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Click the numbers from 1 to ${total} in order. Try to keep your eyes on the center of the grid and find the next number with your side vision.`,
  sec: "s",
};

const RU: Strings = {
  grid: "Таблица:",
  find: "Найдите",
  errors: (n) => `${pluralRu(n, "ошибка", "ошибки", "ошибок")}: ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} ${pluralRu(e, "ошибка", "ошибки", "ошибок")} — ещё раз`,
  start: (n) => `Начать ${n}×${n}`,
  hint: (total) =>
    `Нажимайте числа от 1 до ${total} по порядку. Держите взгляд в центре таблицы и ищите следующее число боковым зрением.`,
  sec: "с",
};

// Українська (14.11.2026). Множина — за тією ж схемою, що й російська (pluralRu).
const UK: Strings = {
  grid: "Таблиця:",
  find: "Знайдіть",
  errors: (n) => `${pluralRu(n, "помилка", "помилки", "помилок")}: ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} ${pluralRu(e, "помилка", "помилки", "помилок")} — ще раз`,
  start: (n) => `Почати ${n}×${n}`,
  hint: (total) =>
    `Натискайте числа від 1 до ${total} по черзі. Тримайте погляд у центрі таблиці й шукайте наступне число боковим зором.`,
  sec: "с",
};

const DE: Strings = {
  grid: "Feld:",
  find: "Suchen Sie",
  errors: (n) => `Fehler ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} Fehler – noch einmal`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Klicken Sie die Zahlen von 1 bis ${total} der Reihe nach an. Halten Sie den Blick möglichst in der Mitte der Tabelle und suchen Sie die nächste Zahl mit dem peripheren Sehen.`,
  sec: "s",
};

const ES: Strings = {
  grid: "Tabla:",
  find: "Busca el",
  errors: (n) => `Errores: ${n}`,
  best: (n) => `Récord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${e === 1 ? "error" : "errores"} · otra vez`,
  start: (n) => `Empezar ${n}×${n}`,
  hint: (total) =>
    `Pulsa los números del 1 al ${total} en orden. Mantén la mirada en el centro de la tabla y busca el siguiente número con la visión periférica.`,
  sec: "s",
};

const PT: Strings = {
  grid: "Tabela:",
  find: "Encontre o",
  errors: (n) => `Erros: ${n}`,
  best: (n) => `Recorde ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${e === 1 ? "erro" : "erros"} · de novo`,
  start: (n) => `Começar ${n}×${n}`,
  hint: (total) =>
    `Toque nos números de 1 a ${total} em ordem. Mantenha o olhar no centro da tabela e procure o próximo número com a visão periférica.`,
  sec: "s",
};

const IT: Strings = {
  grid: "Griglia:",
  find: "Cerca",
  errors: (n) => `Errori ${n}`,
  best: (n) => `Record ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${e === 1 ? "errore" : "errori"} – ancora una volta`,
  start: (n) => `Inizia ${n}×${n}`,
  hint: (total) =>
    `Tocca i numeri da 1 a ${total} in ordine. Tieni lo sguardo il più possibile al centro della tabella e cerca il numero successivo con la visione periferica.`,
  sec: "s",
};

const FR: Strings = {
  grid: "Grille :",
  find: "Trouvez",
  errors: (n) => `Erreurs ${n}`,
  best: (n) => `Record ${n}×${n} :`,
  result: (secs, e) => `${secs} s · ${e} ${e <= 1 ? "erreur" : "erreurs"} – encore une fois`,
  start: (n) => `Commencer ${n}×${n}`,
  hint: (total) =>
    `Touchez les nombres de 1 à ${total} dans l'ordre. Gardez le regard au centre de la table autant que possible et cherchez le nombre suivant avec la vision périphérique.`,
  sec: "s",
};

const PL: Strings = {
  grid: "Siatka:",
  find: "Szukaj",
  errors: (n) => `Błędy ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${pluralPl(e, "błąd", "błędy", "błędów")} – jeszcze raz`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Stukaj liczby od 1 do ${total} po kolei. Trzymaj wzrok jak najbliżej środka tablicy i szukaj kolejnej liczby widzeniem peryferyjnym.`,
  sec: "s",
};

const NL: Strings = {
  grid: "Raster:",
  find: "Zoek",
  errors: (n) => `Fouten ${n}`,
  best: (n) => `Record ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${e === 1 ? "fout" : "fouten"} – nog een keer`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Tik de getallen van 1 tot ${total} op volgorde aan. Houd je blik zo veel mogelijk in het midden van de tabel en zoek het volgende getal met je perifere zicht.`,
  sec: "s",
};

const JA: Strings = {
  grid: "マス目：",
  find: "探す数字",
  errors: (n) => `ミス ${n}`,
  best: (n) => `${n}×${n} の最高記録：`,
  result: (secs, e) => `${secs}秒・ミス${e}回 – もう一度`,
  start: (n) => `${n}×${n} でスタート`,
  hint: (total) =>
    `1から${total}までの数字を順番にタップします。視線はできるだけ表の中央に置いたまま、周辺視野で次の数字を探しましょう。`,
  sec: "秒",
};

const TR: Strings = {
  grid: "Tablo:",
  find: "Bul",
  errors: (n) => `Hata ${n}`,
  best: (n) => `Rekor ${n}×${n}:`,
  result: (secs, e) => `${secs} sn · ${e} hata – tekrar dene`,
  start: (n) => `${n}×${n} başla`,
  hint: (total) =>
    `1'den ${total}'e kadar olan sayılara sırayla dokun. Bakışını olabildiğince tablonun ortasında tut ve sıradaki sayıyı çevresel görüşünle ara.`,
  sec: "sn",
};

const CS: Strings = {
  grid: "Tabulka:",
  find: "Najděte",
  errors: (n) => `Chyby ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${pluralCs(e, "chyba", "chyby", "chyb")} – znovu`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Klepejte na čísla od 1 do ${total} popořadě. Pohled držte co nejvíc uprostřed tabulky a další číslo hledejte periferním viděním.`,
  sec: "s",
};

const SV: Strings = {
  grid: "Rutnät:",
  find: "Hitta",
  errors: (n) => `Fel ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} fel – en gång till`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Tryck på talen från 1 till ${total} i ordning. Håll blicken så mycket som möjligt i mitten av tabellen och leta efter nästa tal med det perifera seendet.`,
  sec: "s",
};

const RO: Strings = {
  grid: "Tabel:",
  find: "Găsiți",
  errors: (n) => `Greșeli ${n}`,
  best: (n) => `Record ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${countRo(e, "greșeală", "greșeli")} – încă o dată`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Atingeți numerele de la 1 la ${total} în ordine. Țineți privirea cât mai mult în centrul tabelului și căutați următorul număr cu vederea periferică.`,
  sec: "s",
};

const HU: Strings = {
  grid: "Tábla:",
  find: "Keresse:",
  errors: (n) => `Hibák: ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} mp · ${e} hiba – még egyszer`,
  start: (n) => `Indítás ${n}×${n}`,
  hint: (total) =>
    `Koppintson a számokra 1-től ${total}-ig sorban. Tartsa a tekintetét minél tovább a tábla közepén, és a következő számot a perifériás látásával keresse.`,
  sec: "mp",
};

const EL: Strings = {
  grid: "Πίνακας:",
  find: "Βρείτε:",
  errors: (n) => `Λάθη: ${n}`,
  best: (n) => `Ρεκόρ ${n}×${n}:`,
  result: (secs, e) => `${secs} δευτ. · λάθη: ${e} – ξανά`,
  start: (n) => `Έναρξη ${n}×${n}`,
  hint: (total) =>
    `Πατήστε τους αριθμούς από το 1 έως το ${total} με τη σειρά. Κρατήστε το βλέμμα όσο γίνεται στο κέντρο του πίνακα και αναζητήστε τον επόμενο αριθμό με την περιφερειακή όραση.`,
  sec: "δευτ.",
};

const ID: Strings = {
  grid: "Tabel:",
  find: "Cari:",
  errors: (n) => `Salah: ${n}`,
  best: (n) => `Rekor ${n}×${n}:`,
  result: (secs, e) => `${secs} dtk · salah: ${e} – lagi`,
  start: (n) => `Mulai ${n}×${n}`,
  hint: (total) =>
    `Ketuk angka dari 1 sampai ${total} secara berurutan. Usahakan pandangan tetap di tengah tabel dan cari angka berikutnya dengan penglihatan tepi.`,
  sec: "dtk",
};

const VI: Strings = {
  grid: "Bảng:",
  find: "Tìm:",
  errors: (n) => `Lỗi: ${n}`,
  best: (n) => `Kỷ lục ${n}×${n}:`,
  result: (secs, e) => `${secs} giây · lỗi: ${e} – chơi lại`,
  start: (n) => `Bắt đầu ${n}×${n}`,
  hint: (total) =>
    `Chạm các số từ 1 đến ${total} theo thứ tự. Cố giữ ánh mắt ở giữa bảng và tìm số tiếp theo bằng tầm nhìn ngoại vi.`,
  sec: "giây",
};

const DA: Strings = {
  grid: "Gitter:",
  find: "Find",
  errors: (n) => `Fejl ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} sek. · ${e} fejl – en gang til`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Tryk på tallene fra 1 til ${total} i rækkefølge. Hold blikket så meget som muligt i midten af tabellen, og find det næste tal med dit perifere syn.`,
  sec: "sek.",
};

const NB: Strings = {
  grid: "Rutenett:",
  find: "Finn",
  errors: (n) => `Feil ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} sek. · ${e} feil – én gang til`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Trykk på tallene fra 1 til ${total} i rekkefølge. Hold blikket mest mulig midt i tabellen, og finn neste tall med det perifere synet.`,
  sec: "sek.",
};

const FI: Strings = {
  grid: "Ruudukko:",
  find: "Etsi",
  errors: (n) => `Virheet ${n}`,
  best: (n) => `Ennätys ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} virhettä – uudelleen`,
  start: (n) => `Aloita ${n}×${n}`,
  hint: (total) =>
    `Napauta lukuja 1:stä ${total}:een järjestyksessä. Pidä katse mahdollisimman paljon taulukon keskellä ja etsi seuraava luku ääreisnäöllä.`,
  sec: "s",
};

const SK: Strings = {
  grid: "Tabuľka:",
  find: "Nájdite",
  errors: (n) => `Chyby ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${pluralCs(e, "chyba", "chyby", "chýb")} – znova`,
  start: (n) => `Štart ${n}×${n}`,
  hint: (total) =>
    `Ťukajte na čísla od 1 do ${total} po poradí. Pohľad držte čo najviac v strede tabuľky a ďalšie číslo hľadajte periférnym videním.`,
  sec: "s",
};

const HR: Strings = {
  grid: "Tablica:",
  find: "Pronađite",
  errors: (n) => `Pogreške ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${pluralRu(e, "pogreška", "pogreške", "pogrešaka")} – ponovno`,
  start: (n) => `Start ${n}×${n}`,
  hint: (total) =>
    `Dodirujte brojeve od 1 do ${total} redom. Pogled držite što više u središtu tablice, a sljedeći broj tražite perifernim vidom.`,
  sec: "s",
};
const BG: Strings = {
  grid: "Таблица:",
  find: "Намерете",
  errors: (n) => `Грешки ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} ${e === 1 ? "грешка" : "грешки"} – отново`,
  start: (n) => `Старт ${n}×${n}`,
  hint: (total) =>
    `Докосвайте числата от 1 до ${total} поред. Дръжте погледа колкото може повече в центъра на таблицата, а следващото число търсете с периферното зрение.`,
  sec: "с",
};
const MK: Strings = {
  grid: "Табела:",
  find: "Најдете",
  errors: (n) => `Грешки ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} ${e % 10 === 1 && e % 100 !== 11 ? "грешка" : "грешки"} – повторно`,
  start: (n) => `Почни ${n}×${n}`,
  hint: (total) =>
    `Допирајте ги броевите од 1 до ${total} по ред. Држете го погледот што подолго во центарот на табелата, а следниот број барајте со периферниот вид.`,
  sec: "с",
};

const TG: Strings = {
  grid: "Ҷадвал:",
  find: "Ёбед",
  errors: (n) => `Хатоҳо ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} хато — боз як бор`,
  start: (n) => `Оғоз ${n}×${n}`,
  hint: (total) =>
    `Рақамҳоро аз 1 то ${total} бо тартиб пахш кунед. Нигоҳро ҳар қадар бештар дар маркази ҷадвал нигоҳ доред ва рақами навбатиро бо биниши канорӣ ҷустуҷӯ кунед.`,
  sec: "с",
};
const SR: Strings = {
  grid: "Таблица:",
  find: "Пронађите",
  errors: (n) => `Грешке ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} ${pluralRu(e, "грешка", "грешке", "грешака")} – поново`,
  start: (n) => `Старт ${n}×${n}`,
  hint: (total) =>
    `Додирујте бројеве од 1 до ${total} редом. Држите поглед што више у средини таблице, а следећи број тражите периферним видом.`,
  sec: "с",
};
const SL: Strings = {
  grid: "Tabela:",
  find: "Poišči",
  errors: (n) => `Napake ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${pluralSl(e, "napaka", "napaki", "napake", "napak")} – znova`,
  start: (n) => `Začni ${n}×${n}`,
  hint: (total) =>
    `Tapkaj števila od 1 do ${total} po vrsti. Pogled drži čim bolj v sredini tabele, naslednje število pa išči s perifernim vidom.`,
  sec: "s",
};
const LT: Strings = {
  grid: "Lentelė:",
  find: "Raskite",
  errors: (n) => `Klaidos: ${n}`,
  best: (n) => `Rekordas ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${pluralLt(e, "klaida", "klaidos", "klaidų")} – dar kartą`,
  start: (n) => `Pradėti ${n}×${n}`,
  hint: (total) =>
    `Bakstelėkite skaičius nuo 1 iki ${total} iš eilės. Žvilgsnį laikykite kuo arčiau lentelės centro, o kito skaičiaus ieškokite periferiniu matymu.`,
  sec: "s",
};
const LV: Strings = {
  grid: "Tabula:",
  find: "Atrodiet",
  errors: (n) => `Kļūdas: ${n}`,
  best: (n) => `Rekords ${n}×${n}:`,
  result: (secs, e) => `${secs} s · ${e} ${pluralLv(e, "kļūda", "kļūdas")} – vēlreiz`,
  start: (n) => `Sākt ${n}×${n}`,
  hint: (total) =>
    `Pieskarieties skaitļiem no 1 līdz ${total} pēc kārtas. Skatienu turiet pēc iespējas tuvāk tabulas centram, bet nākamo skaitli meklējiet ar perifēro redzi.`,
  sec: "s",
};
const ET: Strings = {
  grid: "Tabel:",
  find: "Leia",
  errors: (n) => `Vead: ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · vead: ${e} – uuesti`,
  start: (n) => `Alusta ${n}×${n}`,
  hint: (total) =>
    `Puuduta arve 1 kuni ${total} järjest. Hoia pilk võimalikult tabeli keskel ja otsi järgmist arvu perifeerse nägemisega.`,
  sec: "s",
};
const MS: Strings = {
  grid: "Jadual:",
  find: "Cari",
  errors: (n) => `Kesilapan: ${n}`,
  best: (n) => `Rekod ${n}×${n}:`,
  result: (secs, e) => `${secs} s · kesilapan: ${e} – lagi`,
  start: (n) => `Mula ${n}×${n}`,
  hint: (total) =>
    `Sentuh nombor 1 hingga ${total} mengikut urutan. Pastikan pandangan di tengah jadual dan cari nombor seterusnya dengan penglihatan periferi.`,
  sec: "s",
};
// العربية (05.12.2026): الاسم كما في التطبيق «جدول شولته»؛ «ث» — اختصار الثانية.
const AR: Strings = {
  grid: "الجدول:",
  find: "ابحث عن",
  errors: (n) => `الأخطاء: ${n}`,
  best: (n) => `أفضل نتيجة ${n}×${n}:`,
  result: (secs, e) => `${secs} ث · الأخطاء: ${e} — العب مجددًا`,
  start: (n) => `ابدأ ${n}×${n}`,
  hint: (total) =>
    `انقر على الأرقام من 1 إلى ${total} بالترتيب. حاول أن تُبقي نظرك في وسط الجدول وأن تجد الرقم التالي بالرؤية المحيطية.`,
  sec: "ث",
};
const FIL: Strings = {
  grid: "Table:",
  find: "Hanapin",
  errors: (n) => `Mali: ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · mali: ${e} – ulit`,
  start: (n) => `Simulan ${n}×${n}`,
  hint: (total) =>
    `Pindutin ang mga numero mula 1 hanggang ${total} nang sunod-sunod. Panatilihin ang tingin sa gitna ng table at hanapin ang susunod na numero gamit ang peripheral vision.`,
  sec: "s",
};

const CA: Strings = {
  grid: "Taula:",
  find: "Busca",
  errors: (n) => `Errors: ${n}`,
  best: (n) => `Rècord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · errors: ${e} – un altre cop`,
  start: (n) => `Comença ${n}×${n}`,
  hint: (total) =>
    `Toca els números de l'1 al ${total} en ordre. Mantén la mirada al centre de la taula i busca el número següent amb la visió perifèrica.`,
  sec: "s",
};

const HE: Strings = {
  grid: "טבלה:",
  find: "חיפוש",
  errors: (n) => `טעויות: ${n}`,
  best: (n) => `שיא ${n}×${n}:`,
  result: (secs, e) => `${secs} שנ' · טעויות: ${e} – שוב`,
  start: (n) => `התחלה ${n}×${n}`,
  hint: (total) =>
    `לוחצים על המספרים מ-1 עד ${total} לפי הסדר. המבט נשאר במרכז הטבלה, ואת המספר הבא מחפשים בראייה ההיקפית.`,
  sec: "שנ'",
};

const FA: Strings = {
  grid: "جدول:",
  find: "پیدا کنید",
  errors: (n) => `خطا: ${n}`,
  best: (n) => `رکورد ${n}×${n}:`,
  result: (secs, e) => `${secs} ثانیه · خطا: ${e} – دوباره`,
  start: (n) => `شروع ${n}×${n}`,
  hint: (total) =>
    `عددهای 1 تا ${total} را به ترتیب لمس کنید. نگاهتان را وسط جدول نگه دارید و عدد بعدی را با دید پیرامونی پیدا کنید.`,
  sec: "ث",
};

const UR: Strings = {
  grid: "جدول:",
  find: "تلاش کریں",
  errors: (n) => `غلطیاں: ${n}`,
  best: (n) => `ریکارڈ ${n}×${n}:`,
  result: (secs, e) => `${secs} سیکنڈ · غلطیاں: ${e} – دوبارہ`,
  start: (n) => `${n}×${n} شروع کریں`,
  hint: (total) =>
    `1 سے ${total} تک نمبر ترتیب سے دبائیں۔ نظر جدول کے بیچ میں رکھیں اور اگلا نمبر کنارے کی نظر سے ڈھونڈیں۔`,
  sec: "سیکنڈ",
};

const HI: Strings = {
  grid: "टेबल:",
  find: "ढूँढें",
  errors: (n) => `ग़लतियाँ: ${n}`,
  best: (n) => `रिकॉर्ड ${n}×${n}:`,
  result: (secs, e) => `${secs} सेकंड · ग़लतियाँ: ${e} – फिर से`,
  start: (n) => `${n}×${n} शुरू करें`,
  hint: (total) =>
    `1 से ${total} तक के नंबर क्रम से दबाएँ। नज़र टेबल के बीच में रखें और अगला नंबर किनारे की नज़र से ढूँढें।`,
  sec: "से.",
};

const MR: Strings = {
  grid: "टेबल:",
  find: "शोधा",
  errors: (n) => `चुका: ${n}`,
  best: (n) => `विक्रम ${n}×${n}:`,
  result: (secs, e) => `${secs} सेकंद · चुका: ${e} – पुन्हा`,
  start: (n) => `${n}×${n} सुरू करा`,
  hint: (total) =>
    `1 ते ${total} पर्यंतचे अंक क्रमाने दाबा. नजर टेबलच्या मध्यभागी ठेवा आणि पुढचा अंक बाजूच्या नजरेने शोधा.`,
  sec: "से.",
};

const NE: Strings = {
  grid: "तालिका:",
  find: "खोज्नुहोस्",
  errors: (n) => `गल्ती: ${n}`,
  best: (n) => `रेकर्ड ${n}×${n}:`,
  result: (secs, e) => `${secs} सेकेन्ड · गल्ती: ${e} – फेरि`,
  start: (n) => `${n}×${n} सुरु गर्नुहोस्`,
  hint: (total) =>
    `1 देखि ${total} सम्मका अङ्क क्रमैसँग थिच्नुहोस्। नजर तालिकाको बीचमा राख्नुहोस् र अर्को अङ्क छेउको नजरले खोज्नुहोस्।`,
  sec: "से.",
};

const BN: Strings = {
  grid: "টেবিল:",
  find: "খুঁজুন",
  errors: (n) => `ভুল: ${n}`,
  best: (n) => `রেকর্ড ${n}×${n}:`,
  result: (secs, e) => `${secs} সেকেন্ড · ভুল: ${e} – আবার`,
  start: (n) => `${n}×${n} শুরু করুন`,
  hint: (total) =>
    `1 থেকে ${total} পর্যন্ত সংখ্যা ক্রমানুসারে চাপুন। দৃষ্টি টেবিলের মাঝখানে রাখুন আর পরের সংখ্যা পাশের দৃষ্টিতে খুঁজুন।`,
  sec: "সে.",
};

const TA: Strings = {
  grid: "அட்டவணை:",
  find: "தேடு",
  errors: (n) => `தவறுகள்: ${n}`,
  best: (n) => `சாதனை ${n}×${n}:`,
  result: (secs, e) => `${secs} வினாடிகள் · தவறுகள்: ${e} – மீண்டும்`,
  start: (n) => `${n}×${n} தொடங்கு`,
  hint: (total) =>
    `1 முதல் ${total} வரையிலான எண்களை வரிசைப்படி தொடுங்கள். பார்வையை அட்டவணையின் நடுவில் வைத்து, அடுத்த எண்ணை ஓரப் பார்வையால் தேடுங்கள்.`,
  sec: "வி.",
};

const TE: Strings = {
  grid: "పట్టిక:",
  find: "వెతకండి",
  errors: (n) => `తప్పులు: ${n}`,
  best: (n) => `రికార్డు ${n}×${n}:`,
  result: (secs, e) => `${secs} సెకన్లు · తప్పులు: ${e} – మళ్లీ`,
  start: (n) => `${n}×${n} ప్రారంభించు`,
  hint: (total) =>
    `1 నుంచి ${total} వరకు సంఖ్యలను క్రమంలో నొక్కండి. చూపును పట్టిక మధ్యలో ఉంచి, తర్వాతి సంఖ్యను పక్క చూపుతో వెతకండి.`,
  sec: "సె.",
};

const GU: Strings = {
  grid: "કોઠો:",
  find: "શોધો",
  errors: (n) => `ભૂલ: ${n}`,
  best: (n) => `રેકોર્ડ ${n}×${n}:`,
  result: (secs, e) => `${secs} સેકન્ડ · ભૂલ: ${e} – ફરીથી`,
  start: (n) => `${n}×${n} શરૂ કરો`,
  hint: (total) =>
    `1 થી ${total} સુધીની સંખ્યાઓ ક્રમમાં ટૅપ કરો. નજર કોઠાની વચ્ચે રાખો અને આગલી સંખ્યા બાજુની નજરથી શોધો.`,
  sec: "સે.",
};

const KN: Strings = {
  grid: "ಕೋಷ್ಟಕ:",
  find: "ಹುಡುಕಿ",
  errors: (n) => `ತಪ್ಪುಗಳು: ${n}`,
  best: (n) => `ದಾಖಲೆ ${n}×${n}:`,
  result: (secs, e) => `${secs} ಸೆಕೆಂಡ್ · ತಪ್ಪುಗಳು: ${e} – ಮತ್ತೊಮ್ಮೆ`,
  start: (n) => `${n}×${n} ಪ್ರಾರಂಭಿಸಿ`,
  hint: (total) =>
    `1 ರಿಂದ ${total} ವರೆಗಿನ ಸಂಖ್ಯೆಗಳನ್ನು ಕ್ರಮವಾಗಿ ಒತ್ತಿ. ನೋಟವನ್ನು ಕೋಷ್ಟಕದ ಮಧ್ಯದಲ್ಲಿಟ್ಟು ಮುಂದಿನ ಸಂಖ್ಯೆಯನ್ನು ಪಕ್ಕದ ನೋಟದಿಂದ ಹುಡುಕಿ.`,
  sec: "ಸೆ.",
};
const MY: Strings = {
  grid: "ဇယား:",
  find: "ရှာရန်",
  errors: (n) => `အမှား: ${n}`,
  best: (n) => `အကောင်းဆုံး ${n}×${n}:`,
  result: (secs, e) => `${secs} စက္ကန့် · အမှား: ${e} – ထပ်ကစားရန်`,
  start: (n) => `${n}×${n} စတင်ရန်`,
  hint: (total) =>
    `1 မှ ${total} အထိ ဂဏန်းတွေကို အစဉ်လိုက် နှိပ်ပါ။ အကြည့်ကို ဇယားအလယ်မှာ ထားပြီး နောက်ဂဏန်းကို ဘေးကြည့်နဲ့ ရှာပါ။`,
  sec: "စက္ကန့်",
};

const ML: Strings = {
  grid: "പട്ടിക:",
  find: "കണ്ടെത്തുക",
  errors: (n) => `തെറ്റുകൾ: ${n}`,
  best: (n) => `റെക്കോർഡ് ${n}×${n}:`,
  result: (secs, e) => `${secs} സെക്കൻഡ് · തെറ്റുകൾ: ${e} – വീണ്ടും`,
  start: (n) => `${n}×${n} ആരംഭിക്കുക`,
  hint: (total) =>
    `1 മുതൽ ${total} വരെയുള്ള സംഖ്യകൾ ക്രമത്തിൽ അമർത്തുക. നോട്ടം പട്ടികയുടെ നടുവിൽ നിർത്തി, അടുത്ത സംഖ്യ വശക്കാഴ്ച കൊണ്ട് കണ്ടെത്തുക.`,
  sec: "സെ.",
};

// ไทย (th.brainura.app), 17.12.2026: «ตารางชูลเท» ตามแอป
const TH: Strings = {
  grid: "ตาราง:",
  find: "หา",
  errors: (n) => `ผิด ${n}`,
  best: (n) => `ดีที่สุด ${n}×${n}:`,
  result: (secs, e) => `${secs} วินาที · ผิด ${e} ครั้ง — เล่นอีกครั้ง`,
  start: (n) => `เริ่ม ${n}×${n}`,
  hint: (total) =>
    `คลิกตัวเลขตั้งแต่ 1 ถึง ${total} ตามลำดับ พยายามมองไว้ที่กลางตาราง แล้วหาตัวเลขถัดไปด้วยหางตา`,
  sec: "วิ",
};

// 한국어 (ko.brainura.app), 17.12.2026: 앱 이름 «슐테 표»
const KO: Strings = {
  grid: "표:",
  find: "찾기",
  errors: (n) => `실수 ${n}`,
  best: (n) => `${n}×${n} 최고 기록:`,
  result: (secs, e) => `${secs}초 · 실수 ${e}번 — 다시 하기`,
  start: (n) => `${n}×${n} 시작`,
  hint: (total) =>
    `1부터 ${total}까지 순서대로 숫자를 클릭하세요. 눈은 표 가운데에 두고, 다음 숫자는 주변 시야로 찾아보세요.`,
  sec: "초",
};

const PA: Strings = {
  grid: "ਟੇਬਲ:",
  find: "ਲੱਭੋ",
  errors: (n) => `ਗ਼ਲਤੀਆਂ: ${n}`,
  best: (n) => `ਰਿਕਾਰਡ ${n}×${n}:`,
  result: (secs, e) => `${secs} ਸਕਿੰਟ · ਗ਼ਲਤੀਆਂ: ${e} – ਦੁਬਾਰਾ`,
  start: (n) => `${n}×${n} ਸ਼ੁਰੂ ਕਰੋ`,
  hint: (total) =>
    `1 ਤੋਂ ${total} ਤੱਕ ਦੇ ਅੰਕ ਤਰਤੀਬ ਨਾਲ ਦਬਾਓ। ਨਜ਼ਰ ਟੇਬਲ ਦੇ ਵਿਚਕਾਰ ਟਿਕਾ ਕੇ ਅਗਲਾ ਅੰਕ ਪਾਸੇ ਦੀ ਨਜ਼ਰ ਨਾਲ ਲੱਭੋ।`,
  sec: "ਸਕਿੰ.",
};

const KM: Strings = {
  grid: "តារាង៖",
  find: "រក",
  errors: (n) => `កំហុស៖ ${n}`,
  best: (n) => `កំណត់ត្រា ${n}×${n}៖`,
  result: (secs, e) => `${secs} វិនាទី · កំហុស៖ ${e} – លេងម្ដងទៀត`,
  start: (n) => `ចាប់ផ្ដើម ${n}×${n}`,
  hint: (total) =>
    `ចុចលេខពី 1 ដល់ ${total} តាមលំដាប់។ រក្សាការមើលនៅកណ្ដាលតារាង ហើយរកលេខបន្ទាប់ដោយការមើលចំហៀង។`,
  sec: "វិ.",
};

const KY: Strings = {
  grid: "Таблица:",
  find: "Табыңыз",
  errors: (n) => `Ката: ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} сек · ката: ${e} — кайра`,
  start: (n) => `Баштоо ${n}×${n}`,
  hint: (total) =>
    `1ден ${total} чейинки сандарды ирети менен басыңыз. Көзүңүздү мүмкүн болушунча таблицанын ортосунда кармап, кийинки санды четки көрүү менен издеңиз.`,
  sec: "сек",
};

const AZ: Strings = {
  grid: "Cədvəl:",
  find: "Tapın",
  errors: (n) => `Səhv: ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} san · ${e} səhv — yenidən cəhd edin`,
  start: (n) => `${n}×${n} başla`,
  hint: (total) =>
    `Rəqəmlərə ardıcıl toxunun: 1, 2, 3 … ${total}. Baxışınızı mümkün qədər cədvəlin mərkəzində saxlayın və növbəti rəqəmi periferik görmə ilə axtarın.`,
  sec: "san",
};

const BE: Strings = {
  grid: "Табліца:",
  find: "Знайдзі",
  errors: (n) => `${pluralRu(n, "памылка", "памылкі", "памылак")}: ${n}`,
  best: (n) => `Рэкорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} ${pluralRu(e, "памылка", "памылкі", "памылак")} — яшчэ раз`,
  start: (n) => `Старт ${n}×${n}`,
  hint: (total) =>
    `Націскай лікі ад 1 да ${total} па парадку. Трымай позірк у цэнтры табліцы, а наступны лік шукай перыферыйным зрокам.`,
  sec: "с",
};
const UZ: Strings = {
  grid: "Jadval:",
  find: "Toping",
  errors: (n) => `Xato: ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} s · xato: ${e} – yana urinib ko‘ring`,
  start: (n) => `${n}×${n} boshlash`,
  hint: (total) =>
    `1 dan ${total} gacha bo‘lgan sonlarni tartib bilan bosing. Nigohingizni jadval markazida ushlang va keyingi sonni periferik ko‘rish bilan qidiring.`,
  sec: "s",
};

const KK: Strings = {
  grid: "Кесте:",
  find: "Табыңыз",
  errors: (n) => `Қате: ${n}`,
  best: (n) => `Рекорд ${n}×${n}:`,
  result: (secs, e) => `${secs} с · ${e} қате — қайтадан`,
  start: (n) => `Бастау ${n}×${n}`,
  hint: (total) =>
    `1-ден ${total}-ге дейінгі сандарды ретімен басыңыз. Көзіңізді мүмкіндігінше кестенің ортасында ұстаңыз, ал келесі санды шеткері көрумен іздеңіз.`,
  sec: "с",
};

// 繁體中文（zh.brainura.app，2026-12-17）：「舒爾特方格」
const ZH: Strings = {
  grid: "方格：",
  find: "找",
  errors: (n) => `錯誤 ${n}`,
  best: (n) => `${n}×${n} 最佳：`,
  result: (secs, e) => `${secs} 秒 · 錯誤 ${e} 次，再玩一次`,
  start: (n) => `開始 ${n}×${n}`,
  hint: (total) => `依序點擊 1 到 ${total} 的數字。盡量讓視線停在方格中央，用餘光找下一個數字。`,
  sec: "秒",
};

// 简体中文（zhs.brainura.app，2026-12-17）：「舒尔特方格」
const ZHS: Strings = {
  grid: "方格：",
  find: "找",
  errors: (n) => `错误 ${n}`,
  best: (n) => `${n}×${n} 最佳：`,
  result: (secs, e) => `${secs} 秒 · 错误 ${e} 次，再玩一次`,
  start: (n) => `开始 ${n}×${n}`,
  hint: (total) => `按顺序点击 1 到 ${total} 的数字。尽量让视线停在方格中央，用余光找下一个数字。`,
  sec: "秒",
};

const IS: Strings = {
  grid: "Tafla:",
  find: "Finndu",
  errors: (n) => `Villur ${n}`,
  best: (n) => `Met ${n}×${n}:`,
  result: (secs, e) => `${secs} sek. · villur: ${e} – aftur`,
  start: (n) => `Byrja ${n}×${n}`,
  hint: (total) =>
    `Pikkaðu á tölurnar frá 1 upp í ${total} í réttri röð. Haltu augunum eins mikið og þú getur á miðju töflunnar og finndu næstu tölu með jaðarsjóninni.`,
  sec: "sek.",
};

const HY: Strings = {
  grid: "Ցանց՝",
  find: "Գտեք",
  errors: (n) => `Սխալներ՝ ${n}`,
  best: (n) => `Ռեկորդ ${n}×${n}՝`,
  result: (secs, e) => `${secs} վ · ${e} սխալ. փորձեք նորից`,
  start: (n) => `Սկսել ${n}×${n}`,
  hint: (total) =>
    `Հպեք թվերին հերթականությամբ՝ 1, 2, 3 … ${total}։ Հայացքը հնարավորինս պահեք աղյուսակի կենտրոնում և հաջորդ թիվը որոնեք ծայրամասային տեսողությամբ։`,
  sec: "վ",
};

const KA: Strings = {
  grid: "ბადე:",
  find: "იპოვეთ",
  errors: (n) => `შეცდომები: ${n}`,
  best: (n) => `რეკორდი ${n}×${n}:`,
  result: (secs, e) => `${secs} წმ · ${e} შეცდომა — სცადეთ თავიდან`,
  start: (n) => `დაწყება ${n}×${n}`,
  hint: (total) =>
    `შეეხეთ რიცხვებს რიგრიგობით: 1, 2, 3 … ${total}. მზერა რაც შეიძლება ცხრილის ცენტრში გააჩერეთ და შემდეგი რიცხვი პერიფერიული მხედველობით ეძებეთ.`,
  sec: "წმ",
};

const SW: Strings = {
  grid: "Gridi:",
  find: "Tafuta",
  errors: (n) => `Makosa: ${n}`,
  best: (n) => `Rekodi ${n}×${n}:`,
  result: (secs, e) => `Sek ${secs} · makosa ${e} — jaribu tena`,
  start: (n) => `Anza ${n}×${n}`,
  hint: (total) =>
    `Gusa namba kwa mpangilio: 1, 2, 3 … ${total}. Weka macho katikati ya jedwali kadiri uwezavyo na utafute namba inayofuata kwa kuona kwa pembeni.`,
  sec: "sek",
};

const SQ: Strings = {
  grid: "Tabela:",
  find: "Gjeni",
  errors: (n) => `Gabime: ${n}`,
  best: (n) => `Rekordi ${n}×${n}:`,
  result: (secs, e) => `${secs} sek. · ${e} gabime — provoni përsëri`,
  start: (n) => `Fillo ${n}×${n}`,
  hint: (total) =>
    `Prekni numrat me radhë: 1, 2, 3 … ${total}. Mbajeni shikimin sa më shumë në qendër të tabelës dhe kërkojeni numrin tjetër me shikimin periferik.`,
  sec: "sek.",
};

const AF: Strings = {
  grid: "Tabel:",
  find: "Vind",
  errors: (n) => `Foute ${n}`,
  best: (n) => `Rekord ${n}×${n}:`,
  result: (secs, e) => `${secs} sek. · foute: ${e} – speel weer`,
  start: (n) => `Begin ${n}×${n}`,
  hint: (total) =>
    `Tik die getalle van 1 tot ${total} in volgorde. Hou jou oë so veel moontlik in die middel van die tabel en soek die volgende getal met jou periferiese visie.`,
  sec: "sek.",
};
const GL: Strings = {
  grid: "Táboa:",
  find: "Busca",
  errors: (n) => `Erros: ${n}`,
  best: (n) => `Marca ${n}×${n}:`,
  result: (secs, e) => `${secs} s · erros: ${e} – outra vez`,
  start: (n) => `Comezar ${n}×${n}`,
  hint: (total) =>
    `Toca os números do 1 ao ${total} en orde. Mantén a vista no centro da táboa e busca o número seguinte coa visión periférica.`,
  sec: "s",
};

const MN: Strings = {
  grid: "Хүснэгт:",
  find: "Олох",
  errors: (n) => `Алдаа: ${n}`,
  best: (n) => `Дээд амжилт ${n}×${n}:`,
  result: (secs, e) => `${secs} сек · алдаа: ${e} — дахин`,
  start: (n) => `Эхлэх ${n}×${n}`,
  hint: (total) =>
    `1-ээс ${total} хүртэлх тоог дарааллаар нь дарна уу. Нүдээ аль болох хүснэгтийн төвд барьж, дараагийн тоог захын хараагаар хайгаарай.`,
  sec: "сек",
};

const EU: Strings = {
  grid: "Taula:",
  find: "Bilatu",
  errors: (n) => `Akatsak: ${n}`,
  best: (n) => `Marka, ${n}×${n}:`,
  result: (secs, e) => `${secs} s · akatsak: ${e} – jokatu berriro`,
  start: (n) => `Hasi ${n}×${n}`,
  hint: (total) =>
    `Sakatu zenbakiak ordenan, lehenengotik azkenera (1–${total}). Eduki begirada taularen erdian ahal duzun neurrian, eta bilatu hurrengo zenbakia ikusmen periferikoarekin.`,
  sec: "s",
};

const SI: Strings = {
  grid: "වගුව:",
  find: "සොයන්න",
  errors: (n) => `වැරදි: ${n}`,
  best: (n) => `හොඳම ${n}×${n}:`,
  result: (secs, e) => `තත්පර ${secs} · වැරදි: ${e} – නැවත ක්‍රීඩා කරන්න`,
  start: (n) => `${n}×${n} අරඹන්න`,
  hint: (total) =>
    `1 සිට ${total} දක්වා අංක පිළිවෙළින් තෝරන්න. ඇස් වගුවේ මැද තබාගෙන, ඊළඟ අංකය පැති පෙනීමෙන් සොයන්න.`,
  sec: "තත්.",
};

const AM: Strings = {
  grid: "ሰንጠረዥ፦",
  find: "ይፈልጉ፦",
  errors: (n) => `ስህተት ${n}`,
  best: (n) => `ክብረ ወሰን ${n}×${n}፦`,
  result: (secs, e) => `${secs} ሰከንድ · ስህተት፦ ${e} – እንደገና ይጫወቱ`,
  start: (n) => `${n}×${n} ይጀምሩ`,
  hint: (total) =>
    `ከ1 እስከ ${total} ያሉትን ቁጥሮች በቅደም ተከተል ይንኩ። ዓይንዎን በተቻለ መጠን በሰንጠረዡ መሃል ያቆዩ እና ቀጣዩን ቁጥር በጎን እይታዎ ይፈልጉ።`,
  sec: "ሰከንድ",
};

const ZU: Strings = {
  grid: "Igridi:",
  find: "Thola",
  errors: (n) => `Amaphutha: ${n}`,
  best: (n) => `Irekhodi ${n}×${n}:`,
  result: (secs, e) => `${secs} s · amaphutha: ${e} — zama futhi`,
  start: (n) => `Qala ${n}×${n}`,
  hint: (total) =>
    `Thepha izinombolo ngokulandelana: 1, 2, 3 … ${total}. Gcina amehlo maphakathi nethebula ngangokunokwenzeka, uthole inombolo elandelayo ngokubona kwasemaceleni.`,
  sec: "s",
};

// ລາວ (27.12.2026)
const LO: Strings = {
  grid: "ຂະໜາດ:",
  find: "ຊອກຫາ",
  errors: (n) => `ຜິດ ${n}`,
  best: (n) => `ດີທີ່ສຸດ ${n}×${n}:`,
  result: (secs, e) => `${secs} ວິນາທີ · ຜິດ ${e} ເທື່ອ — ຫຼິ້ນອີກຄັ້ງ`,
  start: (n) => `ເລີ່ມ ${n}×${n}`,
  hint: (total) =>
    `ຄລິກຕົວເລກຕັ້ງແຕ່ 1 ຫາ ${total} ຕາມລຳດັບ. ພະຍາຍາມແນມໄວ້ໃຈກາງ ແລ້ວຊອກຫາຕົວເລກຕໍ່ໄປດ້ວຍຫາງຕາ.`,
  sec: "ວິ",
};

const RM: Strings = {
  grid: "Tabella:",
  find: "Tschertga",
  errors: (n) => `Sbagls ${n}`,
  best: (n) => `Record ${n}×${n}:`,
  result: (secs, e) => `${secs} sec. · sbagls: ${e} – anc ina giada`,
  start: (n) => `Cumenzar ${n}×${n}`,
  hint: (total) =>
    `Clicca sin ils dumbers dad 1 fin ${total} en urden. Tegna ils egls sche pussaivel amez la tabella e tschertga il proxim dumber cun la vesida periferica.`,
  sec: "sec.",
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export function SchulteTableTest({ lang = "en" }: { lang?: Locale }) {
  const tx = STRINGS[lang];
  const [size, setSize] = useState<number>(5);
  const [cells, setCells] = useState<number[]>(() => Array.from({ length: 25 }, (_, i) => i + 1));
  const [next, setNext] = useState(1);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const started = useRef(0);

  useEffect(() => setBest(loadBest(`schulte-${size}`)), [size]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed(performance.now() - started.current), 100);
    return () => clearInterval(id);
  }, [running]);

  const start = (n = size) => {
    setCells(shuffled(n * n));
    setNext(1);
    setErrors(0);
    setElapsed(0);
    setDone(false);
    setRunning(true);
    started.current = performance.now();
  };

  const pick = (v: number) => {
    if (!running) return;
    if (v === next) {
      if (v === size * size) {
        const t = performance.now() - started.current;
        setElapsed(t);
        setRunning(false);
        setDone(true);
        setBest(saveBest(`schulte-${size}`, Math.round(t / 100) / 10, "min"));
      } else {
        setNext(v + 1);
      }
    } else {
      setErrors((e) => e + 1);
      setWrong(v);
      setTimeout(() => setWrong((w) => (w === v ? null : w)), 250);
    }
  };

  const secs = (elapsed / 1000).toFixed(1);
  const total = size * size;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-[var(--color-text-secondary)]">{tx.grid}</span>
        {SIZES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => { setSize(s); setRunning(false); setDone(false); setCells(Array.from({ length: s * s }, (_, i) => i + 1)); setElapsed(0); }}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${s === size ? "bg-[var(--color-primary)] text-white" : "border border-[var(--color-border)] bg-white text-[var(--color-text)]"}`}
            aria-pressed={s === size}
          >
            {s}×{s}
          </button>
        ))}
        <span className="ms-auto text-sm tabular-nums text-[var(--color-text-secondary)]" aria-live="polite">
          {running ? <>{tx.find} <strong className="text-[var(--color-text)]">{next}</strong> · {secs} {tx.sec} · {tx.errors(errors)}</> : best !== null ? <>{tx.best(size)} <strong className="text-[var(--color-text)]">{best} {tx.sec}</strong></> : null}
        </span>
      </div>

      <div className="relative mx-auto mt-4 w-full max-w-[520px]">
        <div
          className="grid aspect-square w-full gap-1.5 rounded-3xl bg-[var(--color-surface)] p-2 shadow-inner sm:gap-2 sm:p-3"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        >
          {cells.map((v) => {
            const found = running || done ? v < next || done : false;
            return (
              <button
                key={`${size}-${v}`}
                type="button"
                disabled={!running}
                onPointerDown={(e) => { e.preventDefault(); pick(v); }}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(v); } }}
                className={`flex items-center justify-center rounded-xl border font-bold tabular-nums transition-colors touch-manipulation select-none ${
                  wrong === v ? "border-[#E74C3C] bg-[#FDECEA] text-[#C0392B]" : found ? "border-transparent bg-[var(--color-primary)]/10 text-[var(--color-primary)]/50" : "border-[var(--color-border)] bg-white text-[var(--color-text)]"
                } ${!running && !done ? "blur-[3px]" : ""}`}
                style={{ fontSize: `clamp(14px, ${14 / size}vw, ${Math.round(140 / size)}px)` }}
                aria-label={String(v)}
              >
                {v}
              </button>
            );
          })}
        </div>
        {running && size % 2 === 0 && (
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E74C3C]" />
        )}
        {!running && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={() => start()}
              className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]"
            >
              {done ? tx.result(secs, errors) : tx.start(size)}
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
        {tx.hint(total)}
      </p>
    </div>
  );
}
