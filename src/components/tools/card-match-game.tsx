"use client";

// «Найди пару» (memory cards): карточки рубашкой вверх, открыть две — если
// совпали, остаются открытыми, иначе закрываются. Цель — открыть все пары за
// меньшее число ходов. Ход = открытая пара карточек. Рекорд — меньше ходов на
// каждом размере поля. Раскладка — только по «Начать» (SSR без случайности).

import { pluralEt } from "@/lib/plural-et";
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
import { ShareResult } from "./share-result";
import { countAr } from "@/lib/plural-ar";

// Пиктограммы — эмодзи фруктов: читаются на любом экране и не зависят от языка.
const FACES = ["🍎", "🍋", "🍇", "🍓", "🥝", "🍒", "🍑", "🍍", "🥥", "🍌", "🍉", "🫐"];

const SIZES = [
  { key: "s", cols: 4, pairs: 6 },
  { key: "m", cols: 4, pairs: 8 },
  { key: "l", cols: 5, pairs: 10 },
  { key: "xl", cols: 6, pairs: 12 },
] as const;
type SizeKey = (typeof SIZES)[number]["key"];

function deal(pairs: number): number[] {
  const deck = Array.from({ length: pairs * 2 }, (_, i) => i % pairs);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
interface Strings {
  size: string;
  pairs: (n: number) => string;
  moves: (n: number) => string;
  found: (done: number, total: number) => string;
  best: string;
  start: string;
  result: (moves: number, secs: string) => string;
  hint: string;
  card: string;
  sec: string;
  /** Для экрана результата и карточки «Бросить вызов другу». */
  name: string;
  stat: (moves: number, secs: string) => string;
  share: (moves: number, secs: string) => string;
  challenge: string;
}

const EN: Strings = {
  size: "Cards:",
  pairs: (n) => `${n} pairs`,
  moves: (n) => `${n} move${n === 1 ? "" : "s"}`,
  found: (d, t) => `pairs ${d}/${t}`,
  best: "Best:",
  start: "Start",
  result: (m, s) => `${m} move${m === 1 ? "" : "s"} · ${s} s — play again`,
  hint: "Flip two cards at a time. Matching pairs stay open; the others turn back over. Remember where each picture was and clear the board in as few moves as you can.",
  card: "Card",
  sec: "s",
  name: "Card Match",
  stat: (m, s) => `${m} move${m === 1 ? "" : "s"} · ${s} s`,
  share: (m, s) => `Card Match: every pair found in ${m} move${m === 1 ? "" : "s"} and ${s} s 🧠 Can you beat it?`,
  challenge: "Can you beat it?",
};

const RU: Strings = {
  size: "Карточки:",
  pairs: (n) => `${n} ${pluralRu(n, "пара", "пары", "пар")}`,
  moves: (n) => `${n} ${pluralRu(n, "ход", "хода", "ходов")}`,
  found: (d, t) => `пары ${d}/${t}`,
  best: "Рекорд:",
  start: "Начать",
  result: (m, s) => `${m} ${pluralRu(m, "ход", "хода", "ходов")} · ${s} с — ещё раз`,
  hint: "Открывайте по две карточки. Одинаковые остаются открытыми, остальные переворачиваются обратно. Запоминайте, где какая картинка, и откройте всё поле за как можно меньшее число ходов.",
  card: "Карточка",
  sec: "с",
  name: "Найди пару",
  stat: (m, s) => `${m} ${pluralRu(m, "ход", "хода", "ходов")} · ${s} с`,
  share: (m, s) => `«Найди пару»: все пары за ${m} ${pluralRu(m, "ход", "хода", "ходов")} и ${s} с 🧠 Сможешь лучше?`,
  challenge: "Сможешь лучше?",
};

const UK: Strings = {
  size: "Картки:",
  pairs: (n) => `${n} ${pluralRu(n, "пара", "пари", "пар")}`,
  moves: (n) => `${n} ${pluralRu(n, "хід", "ходи", "ходів")}`,
  found: (d, t) => `пари ${d}/${t}`,
  best: "Рекорд:",
  start: "Почати",
  result: (m, s) => `${m} ${pluralRu(m, "хід", "ходи", "ходів")} · ${s} с — ще раз`,
  hint: "Відкривайте по дві картки. Однакові лишаються відкритими, решта перевертаються назад. Запам'ятовуйте, де яка картинка, і відкрийте все поле за якомога менше ходів.",
  card: "Картка",
  sec: "с",
  name: "Знайди пару",
  stat: (m, s) => `${m} ${pluralRu(m, "хід", "ходи", "ходів")} · ${s} с`,
  share: (m, s) => `«Знайди пару»: усі пари за ${m} ${pluralRu(m, "хід", "ходи", "ходів")} і ${s} с 🧠 Зможеш краще?`,
  challenge: "Зможеш краще?",
};

const DE: Strings = {
  size: "Karten:",
  pairs: (n) => `${n} Paare`,
  moves: (n) => `${n} ${n === 1 ? "Zug" : "Züge"}`,
  found: (d, t) => `Paare ${d}/${t}`,
  best: "Rekord:",
  start: "Start",
  result: (m, s) => `${m} ${m === 1 ? "Zug" : "Züge"} · ${s} s – noch einmal`,
  hint: "Decken Sie immer zwei Karten auf. Passende Paare bleiben offen, die anderen drehen sich wieder um. Merken Sie sich, wo welches Bild lag, und räumen Sie das Feld mit möglichst wenigen Zügen ab.",
  card: "Karte",
  sec: "s",
  name: "Kartenpaare",
  stat: (m, s) => `${m} ${m === 1 ? "Zug" : "Züge"} · ${s} s`,
  share: (m, s) => `Kartenpaare: alle Paare in ${m} ${m === 1 ? "Zug" : "Zügen"} und ${s} s gefunden 🧠 Schaffst du das schneller?`,
  challenge: "Schaffst du das schneller?",  // Nachricht unter Freunden – „du“
};

const ES: Strings = {
  size: "Cartas:",
  pairs: (n) => `${n} parejas`,
  moves: (n) => `${n} ${n === 1 ? "jugada" : "jugadas"}`,
  found: (d, t) => `Parejas ${d}/${t}`,
  best: "Récord:",
  start: "Empezar",
  result: (m, s) => `${m} ${m === 1 ? "jugada" : "jugadas"} · ${s} s · otra vez`,
  hint: "Da la vuelta a dos cartas cada vez. Las parejas iguales se quedan boca arriba; las demás vuelven a girarse. Recuerda dónde estaba cada imagen y despeja el tablero en el menor número de jugadas.",
  card: "Carta",
  sec: "s",
  name: "Pares de cartas",
  stat: (m, s) => `${m} ${m === 1 ? "jugada" : "jugadas"} · ${s} s`,
  share: (m, s) => `Pares de cartas: encontré todas las parejas en ${m} ${m === 1 ? "jugada" : "jugadas"} y ${s} s 🧠 ¿Lo haces más rápido?`,
  challenge: "¿Lo haces más rápido?",
};

const PT: Strings = {
  size: "Cartas:",
  pairs: (n) => `${n} pares`,
  moves: (n) => `${n} ${n === 1 ? "jogada" : "jogadas"}`,
  found: (d, t) => `Pares ${d}/${t}`,
  best: "Recorde:",
  start: "Começar",
  result: (m, s) => `${m} ${m === 1 ? "jogada" : "jogadas"} · ${s} s · de novo`,
  hint: "Vire duas cartas por vez. Os pares iguais ficam virados para cima; as outras cartas voltam. Lembre onde estava cada figura e limpe o tabuleiro com o menor número de jogadas.",
  card: "Carta",
  sec: "s",
  name: "Pares de cartas",
  stat: (m, s) => `${m} ${m === 1 ? "jogada" : "jogadas"} · ${s} s`,
  share: (m, s) => `Pares de cartas: achei todos os pares em ${m} ${m === 1 ? "jogada" : "jogadas"} e ${s} s 🧠 Consegue mais rápido?`,
  challenge: "Consegue mais rápido?",
};

const IT: Strings = {
  size: "Carte:",
  pairs: (n) => `${n} coppie`,
  moves: (n) => `${n} ${n === 1 ? "mossa" : "mosse"}`,
  found: (d, t) => `Coppie ${d}/${t}`,
  best: "Record:",
  start: "Inizia",
  result: (m, s) => `${m} ${m === 1 ? "mossa" : "mosse"} · ${s} s – ancora una volta`,
  hint: "Scopri due carte alla volta. Le coppie uguali restano scoperte, le altre si girano di nuovo. Ricorda dove stava ogni immagine e libera la griglia con meno mosse possibile.",
  card: "Carta",
  sec: "s",
  name: "Abbina le carte",
  stat: (m, s) => `${m} ${m === 1 ? "mossa" : "mosse"} · ${s} s`,
  share: (m, s) => `Abbina le carte: tutte le coppie trovate in ${m} ${m === 1 ? "mossa" : "mosse"} e ${s} s 🧠 Riesci a fare meglio?`,
  challenge: "Riesci a fare meglio?",
};

const FR: Strings = {
  size: "Cartes :",
  pairs: (n) => `${n} paires`,
  moves: (n) => `${n} ${n <= 1 ? "coup" : "coups"}`,
  found: (d, t) => `Paires ${d}/${t}`,
  best: "Record :",
  start: "Commencer",
  result: (m, s) => `${m} ${m <= 1 ? "coup" : "coups"} · ${s} s – encore une fois`,
  hint: "Retournez deux cartes à la fois. Les paires identiques restent visibles, les autres se retournent. Retenez où se trouve chaque image et videz la grille en un minimum de coups.",
  card: "Carte",
  sec: "s",
  name: "Paires de cartes",
  stat: (m, s) => `${m} ${m <= 1 ? "coup" : "coups"} · ${s} s`,
  share: (m, s) => `Paires de cartes : toutes les paires trouvées en ${m} ${m <= 1 ? "coup" : "coups"} et ${s} s 🧠 Saurez-vous faire mieux ?`,
  challenge: "Saurez-vous faire mieux ?",
};

const PL: Strings = {
  size: "Karty:",
  pairs: (n) => `${n} ${pluralPl(n, "para", "pary", "par")}`,
  moves: (n) => `${n} ${pluralPl(n, "ruch", "ruchy", "ruchów")}`,
  found: (d, t) => `Pary ${d}/${t}`,
  best: "Rekord:",
  start: "Start",
  result: (m, s) => `${m} ${pluralPl(m, "ruch", "ruchy", "ruchów")} · ${s} s – jeszcze raz`,
  hint: "Odkrywaj po dwie karty. Pasujące pary zostają odkryte, pozostałe znów się zakrywają. Zapamiętaj, gdzie był każdy obrazek, i wyczyść planszę w jak najmniejszej liczbie ruchów.",
  card: "Karta",
  sec: "s",
  name: "Pary kart",
  stat: (m, s) => `${m} ${pluralPl(m, "ruch", "ruchy", "ruchów")} · ${s} s`,
  share: (m, s) => `Pary kart: wszystkie pary w ${m} ${pluralPl(m, "ruchu", "ruchach", "ruchach")} i ${s} s 🧠 Dasz radę lepiej?`,
  challenge: "Dasz radę lepiej?",
};

const NL: Strings = {
  size: "Kaarten:",
  pairs: (n) => `${n} ${n === 1 ? "paar" : "paren"}`,
  moves: (n) => `${n} ${n === 1 ? "zet" : "zetten"}`,
  found: (d, t) => `Paren ${d}/${t}`,
  best: "Record:",
  start: "Start",
  result: (m, s) => `${m} ${m === 1 ? "zet" : "zetten"} · ${s} s – nog een keer`,
  hint: "Draai steeds twee kaarten om. Gelijke paren blijven open liggen, de rest draait weer terug. Onthoud waar elk plaatje lag en maak het bord leeg in zo weinig mogelijk zetten.",
  card: "Kaart",
  sec: "s",
  name: "Kaartparen",
  stat: (m, s) => `${m} ${m === 1 ? "zet" : "zetten"} · ${s} s`,
  share: (m, s) => `Kaartparen: alle paren gevonden in ${m} ${m === 1 ? "zet" : "zetten"} en ${s} s 🧠 Kun jij het beter?`,
  challenge: "Kun jij het beter?",
};

const JA: Strings = {
  size: "カード：",
  pairs: (n) => `${n}組`,
  moves: (n) => `${n}手`,
  found: (d, t) => `ペア ${d}/${t}`,
  best: "最高記録：",
  start: "スタート",
  result: (m, s) => `${m}手・${s}秒 – もう一度`,
  hint: "カードを2枚ずつめくります。同じ絵ならそのまま開いたまま、違えば裏に戻ります。どこに何があったかを覚えて、できるだけ少ない手数ですべてのペアをそろえましょう。",
  card: "カード",
  sec: "秒",
  name: "カードマッチ",
  stat: (m, s) => `${m}手・${s}秒`,
  share: (m, s) => `カードマッチ：${m}手・${s}秒で全ペアをそろえました 🧠 あなたは超えられる？`,
  challenge: "あなたは超えられる？",
};

const TR: Strings = {
  size: "Kartlar:",
  pairs: (n) => `${n} çift`,
  moves: (n) => `${n} hamle`,
  found: (d, t) => `Çiftler ${d}/${t}`,
  best: "Rekor:",
  start: "Başla",
  result: (m, s) => `${m} hamle · ${s} sn – tekrar dene`,
  hint: "Her seferinde iki kart çevir. Aynı resimler açık kalır, diğerleri yeniden kapanır. Her resmin nerede olduğunu aklında tut ve tahtayı olabildiğince az hamleyle temizle.",
  card: "Kart",
  sec: "sn",
  name: "Kart Eşleştirme",
  stat: (m, s) => `${m} hamle · ${s} sn`,
  share: (m, s) => `Kart Eşleştirme: tüm çiftleri ${m} hamlede ve ${s} saniyede buldum 🧠 Sen daha iyisini yapabilir misin?`,
  challenge: "Daha iyisini yapabilir misin?",
};

const CS: Strings = {
  size: "Karty:",
  pairs: (n) => `${n} ${pluralCs(n, "dvojice", "dvojice", "dvojic")}`,
  moves: (n) => `${n} ${pluralCs(n, "tah", "tahy", "tahů")}`,
  found: (d, t) => `Dvojice ${d}/${t}`,
  best: "Rekord:",
  start: "Start",
  result: (m, s) => `${m} ${pluralCs(m, "tah", "tahy", "tahů")} · ${s} s – znovu`,
  hint: "Otáčejte vždy dvě karty. Stejné obrázky zůstanou odkryté, ostatní se znovu otočí. Pamatujte si, kde který obrázek leží, a vyčistěte stůl na co nejméně tahů.",
  card: "Karta",
  sec: "s",
  name: "Pexeso",
  stat: (m, s) => `${m} ${pluralCs(m, "tah", "tahy", "tahů")} · ${s} s`,
  share: (m, s) => `Pexeso: všechny dvojice za ${m} ${pluralCs(m, "tah", "tahy", "tahů")} a ${s} s 🧠 Dáte to líp?`,
  challenge: "Dáte to líp?",
};

const SV: Strings = {
  size: "Kort:",
  pairs: (n) => `${n} ${n === 1 ? "par" : "par"}`,
  moves: (n) => `${n} ${n === 1 ? "drag" : "drag"}`,
  found: (d, t) => `Par ${d}/${t}`,
  best: "Rekord:",
  start: "Start",
  result: (m, s) => `${m} drag · ${s} s – en gång till`,
  hint: "Vänd två kort i taget. Lika bilder ligger kvar uppvända, resten vänds tillbaka. Kom ihåg var varje bild låg och töm brädet på så få drag som möjligt.",
  card: "Kort",
  sec: "s",
  name: "Kortmatchning",
  stat: (m, s) => `${m} drag · ${s} s`,
  share: (m, s) => `Kortmatchning: alla par på ${m} drag och ${s} s 🧠 Klarar du det bättre?`,
  challenge: "Klarar du det bättre?",
};

const RO: Strings = {
  size: "Cărți:",
  pairs: (n) => countRo(n, "pereche", "perechi"),
  moves: (n) => countRo(n, "mutare", "mutări"),
  found: (d, t) => `Perechi ${d}/${t}`,
  best: "Record:",
  start: "Start",
  result: (m, s) => `${countRo(m, "mutare", "mutări")} · ${s} s – încă o dată`,
  hint: "Întoarceți câte două cărți. Imaginile identice rămân descoperite, celelalte se întorc la loc. Țineți minte unde era fiecare imagine și goliți tabla din cât mai puține mutări.",
  card: "Carte",
  sec: "s",
  name: "Perechi de cărți",
  stat: (m, s) => `${countRo(m, "mutare", "mutări")} · ${s} s`,
  share: (m, s) => `Perechi de cărți: toate perechile în ${countRo(m, "mutare", "mutări")} și ${s} s 🧠 Puteți mai bine?`,
  challenge: "Puteți mai bine?",
};

const HU: Strings = {
  size: "Kártyák:",
  pairs: (n) => `${n} pár`,
  moves: (n) => `${n} lépés`,
  found: (d, t) => `Párok ${d}/${t}`,
  best: "Rekord:",
  start: "Indítás",
  result: (m, s) => `${m} lépés · ${s} mp – még egyszer`,
  hint: "Fordítson fel egyszerre két kártyát. Az egyforma képek felfordítva maradnak, a többi visszafordul. Jegyezze meg, hol volt melyik kép, és ürítse ki a táblát minél kevesebb lépésből.",
  card: "Kártya",
  sec: "mp",
  name: "Kártyapárosító",
  stat: (m, s) => `${m} lépés · ${s} mp`,
  share: (m, s) => `Kártyapárosító: minden pár ${m} lépésből és ${s} mp alatt 🧠 Meg tudod verni?`,
  challenge: "Meg tudja verni?",
};

const EL: Strings = {
  size: "Κάρτες:",
  pairs: (n) => `${n} ζευγάρια`,
  moves: (n) => (n === 1 ? "1 κίνηση" : `${n} κινήσεις`),
  found: (d, t) => `Ζευγάρια ${d}/${t}`,
  best: "Ρεκόρ:",
  start: "Έναρξη",
  result: (m, s) => `${m} κινήσεις · ${s} δευτ. – ξανά`,
  hint: "Γυρίστε δύο κάρτες κάθε φορά. Οι ίδιες εικόνες μένουν ανοιχτές, οι άλλες ξαναγυρίζουν. Θυμηθείτε πού ήταν κάθε εικόνα και καθαρίστε το ταμπλό με όσο λιγότερες κινήσεις γίνεται.",
  card: "Κάρτα",
  sec: "δευτ.",
  name: "Ζευγάρια καρτών",
  stat: (m, s) => `${m} κινήσεις · ${s} δευτ.`,
  share: (m, s) => `Ζευγάρια καρτών: όλα τα ζευγάρια σε ${m} κινήσεις και ${s} δευτ. 🧠 Μπορείς να με νικήσεις;`,
  challenge: "Μπορείτε να το νικήσετε;",
};

const ID: Strings = {
  size: "Kartu:",
  pairs: (n) => `${n} pasang`,
  moves: (n) => `${n} langkah`,
  found: (d, t) => `Pasangan ${d}/${t}`,
  best: "Rekor:",
  start: "Mulai",
  result: (m, s) => `${m} langkah · ${s} dtk – lagi`,
  hint: "Buka dua kartu sekaligus. Gambar yang sama tetap terbuka, yang lain tertutup lagi. Ingat letak setiap gambar dan bersihkan papan dengan langkah sesedikit mungkin.",
  card: "Kartu",
  sec: "dtk",
  name: "Cocokkan Kartu",
  stat: (m, s) => `${m} langkah · ${s} dtk`,
  share: (m, s) => `Cocokkan Kartu: semua pasangan dalam ${m} langkah dan ${s} dtk 🧠 Bisa kalahkan aku?`,
  challenge: "Bisakah Anda mengalahkannya?",
};

const VI: Strings = {
  size: "Số thẻ:",
  pairs: (n) => `${n} cặp`,
  moves: (n) => `${n} lượt`,
  found: (d, t) => `Cặp ${d}/${t}`,
  best: "Kỷ lục:",
  start: "Bắt đầu",
  result: (m, s) => `${m} lượt · ${s} giây – chơi lại`,
  hint: "Lật hai thẻ mỗi lượt. Hai hình giống nhau sẽ ở lại, các thẻ khác úp xuống. Ghi nhớ vị trí từng hình và dọn sạch bàn với ít lượt nhất.",
  card: "Thẻ",
  sec: "giây",
  name: "Ghép thẻ",
  stat: (m, s) => `${m} lượt · ${s} giây`,
  share: (m, s) => `Ghép thẻ: tìm hết các cặp trong ${m} lượt và ${s} giây 🧠 Bạn có làm tốt hơn không?`,
  challenge: "Bạn có vượt qua được không?",
};

const DA: Strings = {
  size: "Kort:",
  pairs: (n) => `${n} par`,
  moves: (n) => `${n} ${n === 1 ? "træk" : "træk"}`,
  found: (d, t) => `Par ${d}/${t}`,
  best: "Rekord:",
  start: "Start",
  result: (m, s) => `${m} træk · ${s} sek. – en gang til`,
  hint: "Vend to kort ad gangen. Ens billeder bliver liggende med billedsiden op, resten vendes om igen. Husk, hvor hvert billede lå, og ryd bordet på så få træk som muligt.",
  card: "Kort",
  sec: "sek.",
  name: "Vendespil",
  stat: (m, s) => `${m} træk · ${s} sek.`,
  share: (m, s) => `Vendespil: alle par på ${m} træk og ${s} sek. 🧠 Kan du gøre det bedre?`,
  challenge: "Kan du gøre det bedre?",
};

const NB: Strings = {
  size: "Kort:",
  pairs: (n) => `${n} par`,
  moves: (n) => `${n} ${n === 1 ? "trekk" : "trekk"}`,
  found: (d, t) => `Par ${d}/${t}`,
  best: "Rekord:",
  start: "Start",
  result: (m, s) => `${m} trekk · ${s} sek. – én gang til`,
  hint: "Snu to kort om gangen. Like bilder blir liggende med bildesiden opp, resten snus tilbake. Husk hvor hvert bilde lå, og rydd bordet på så få trekk som mulig.",
  card: "Kort",
  sec: "sek.",
  name: "Huskespill",
  stat: (m, s) => `${m} trekk · ${s} sek.`,
  share: (m, s) => `Huskespill: alle par på ${m} trekk og ${s} sek. 🧠 Klarer du det bedre?`,
  challenge: "Klarer du det bedre?",
};

const FI: Strings = {
  size: "Kortit:",
  pairs: (n) => `${n} paria`,
  moves: (n) => `${n} ${n === 1 ? "siirto" : "siirtoa"}`,
  found: (d, t) => `Parit ${d}/${t}`,
  best: "Ennätys:",
  start: "Aloita",
  result: (m, s) => `${m} siirtoa · ${s} s – uudelleen`,
  hint: "Käännä kaksi korttia kerrallaan. Samanlaiset kuvat jäävät kuvapuoli ylöspäin, muut kääntyvät takaisin. Muista, missä mikin kuva oli, ja tyhjennä pöytä mahdollisimman vähin siirroin.",
  card: "Kortti",
  sec: "s",
  name: "Muistipeli",
  stat: (m, s) => `${m} siirtoa · ${s} s`,
  share: (m, s) => `Muistipeli: kaikki parit ${m} siirrolla ja ${s} sekunnissa 🧠 Pystytkö parempaan?`,
  challenge: "Pystytkö parempaan?",
};

const SK: Strings = {
  size: "Karty:",
  pairs: (n) => `${n} ${pluralCs(n, "dvojica", "dvojice", "dvojíc")}`,
  moves: (n) => `${n} ${pluralCs(n, "ťah", "ťahy", "ťahov")}`,
  found: (d, t) => `Dvojice ${d}/${t}`,
  best: "Rekord:",
  start: "Štart",
  result: (m, s) => `${m} ${pluralCs(m, "ťah", "ťahy", "ťahov")} · ${s} s – znova`,
  hint: "Otáčajte vždy dve karty. Rovnaké obrázky zostanú odkryté, ostatné sa znova otočia. Zapamätajte si, kde ktorý obrázok leží, a vyčistite stôl na čo najmenej ťahov.",
  card: "Karta",
  sec: "s",
  name: "Pexeso",
  stat: (m, s) => `${m} ${pluralCs(m, "ťah", "ťahy", "ťahov")} · ${s} s`,
  share: (m, s) => `Pexeso: všetky dvojice za ${m} ${pluralCs(m, "ťah", "ťahy", "ťahov")} a ${s} s 🧠 Dáte to lepšie?`,
  challenge: "Dáte to lepšie?",
};

const HR: Strings = {
  size: "Karte:",
  pairs: (n) => `${n} ${pluralRu(n, "par", "para", "parova")}`,
  moves: (n) => `${n} ${pluralRu(n, "potez", "poteza", "poteza")}`,
  found: (d, t) => `Parovi ${d}/${t}`,
  best: "Rekord:",
  start: "Start",
  result: (m, s) => `${m} ${pluralRu(m, "potez", "poteza", "poteza")} · ${s} s – ponovno`,
  hint: "Okrećite po dvije karte. Jednake slike ostaju otkrivene, ostale se ponovno okrenu. Zapamtite gdje je koja slika i očistite stol u što manje poteza.",
  card: "Karta",
  sec: "s",
  name: "Igra pamćenja",
  stat: (m, s) => `${m} ${pluralRu(m, "potez", "poteza", "poteza")} · ${s} s`,
  share: (m, s) => `Igra pamćenja: svi parovi u ${m} ${pluralRu(m, "potezu", "poteza", "poteza")} i ${s} s 🧠 Možete li bolje?`,
  challenge: "Možete li bolje?",
};
const BG: Strings = {
  size: "Карти:",
  pairs: (n) => `${n} ${n === 1 ? "двойка" : "двойки"}`,
  moves: (n) => `${n} ${n === 1 ? "ход" : "хода"}`,
  found: (d, t) => `Двойки ${d}/${t}`,
  best: "Рекорд:",
  start: "Старт",
  result: (m, s) => `${m} ${m === 1 ? "ход" : "хода"} · ${s} с – отново`,
  hint: "Обръщайте по две карти. Еднаквите картинки остават открити, другите се обръщат обратно. Запомнете къде е всяка картинка и изчистете масата с възможно най-малко ходове.",
  card: "Карта",
  sec: "с",
  name: "Игра за памет",
  stat: (m, s) => `${m} ${m === 1 ? "ход" : "хода"} · ${s} с`,
  share: (m, s) => `Игра за памет: всички двойки за ${m} ${m === 1 ? "ход" : "хода"} и ${s} с 🧠 Можете ли по-добре?`,
  challenge: "Можете ли по-добре?",
};
const MK: Strings = {
  size: "Карти:",
  pairs: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "пар" : "парови"}`,
  moves: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "потег" : "потези"}`,
  found: (d, t) => `Парови ${d}/${t}`,
  best: "Рекорд:",
  start: "Почни",
  result: (m, s) => `${m} ${m % 10 === 1 && m % 100 !== 11 ? "потег" : "потези"} · ${s} с – повторно`,
  hint: "Свртувајте по две карти. Еднаквите слики остануваат отворени, другите се враќаат назад. Запомнете каде е секоја слика и исчистете ја масата со што помалку потези.",
  card: "Карта",
  sec: "с",
  name: "Игра за меморија",
  stat: (m, s) => `${m} ${m % 10 === 1 && m % 100 !== 11 ? "потег" : "потези"} · ${s} с`,
  share: (m, s) => `Игра за меморија: сите парови за ${m} ${m % 10 === 1 && m % 100 !== 11 ? "потег" : "потези"} и ${s} с 🧠 Можете ли подобро?`,
  challenge: "Можете ли подобро?",
};

const TG: Strings = {
  size: "Кортҳо:",
  pairs: (n) => `${n} ҷуфт`,
  moves: (n) => `${n} гом`,
  found: (d, t) => `Ҷуфтҳо ${d}/${t}`,
  best: "Рекорд:",
  start: "Оғоз",
  result: (m, s) => `${m} гом · ${s} с — боз як бор`,
  hint: "Ҳар дафъа ду кортро гардонед. Расмҳои якхела кушода мемонанд, дигарҳо пас мегарданд. Дар хотир гиред, ки ҳар расм куҷост, ва мизро бо камтарин гомҳо тоза кунед.",
  card: "Корт",
  sec: "с",
  name: "Бозӣ барои хотира",
  stat: (m, s) => `${m} гом · ${s} с`,
  share: (m, s) => `Бозӣ барои хотира: ҳамаи ҷуфтҳо дар ${m} гом ва ${s} с 🧠 Шумо беҳтар карда метавонед?`,
  challenge: "Шумо беҳтар карда метавонед?",
};
const SR: Strings = {
  size: "Карте:",
  pairs: (n) => `${n} ${pluralRu(n, "пар", "пара", "парова")}`,
  moves: (n) => `${n} ${pluralRu(n, "потез", "потеза", "потеза")}`,
  found: (d, t) => `Парови ${d}/${t}`,
  best: "Рекорд:",
  start: "Старт",
  result: (m, s) => `${m} ${pluralRu(m, "потез", "потеза", "потеза")} · ${s} с – поново`,
  hint: "Окрећите по две карте. Исте слике остају отворене, остале се поново окрену. Запамтите где је која слика и очистите сто у што мање потеза.",
  card: "Карта",
  sec: "с",
  name: "Игра меморије",
  stat: (m, s) => `${m} ${pluralRu(m, "потез", "потеза", "потеза")} · ${s} с`,
  share: (m, s) => `Игра меморије: сви парови у ${m} ${pluralRu(m, "потезу", "потеза", "потеза")} и ${s} с 🧠 Можете ли боље?`,
  challenge: "Можете ли боље?",
};
const SL: Strings = {
  size: "Karte:",
  pairs: (n) => `${n} ${pluralSl(n, "par", "para", "pari", "parov")}`,
  moves: (n) => `${n} ${pluralSl(n, "poteza", "potezi", "poteze", "potez")}`,
  found: (d, t) => `Pari ${d}/${t}`,
  best: "Rekord:",
  start: "Začni",
  result: (m, s) => `${m} ${pluralSl(m, "poteza", "potezi", "poteze", "potez")} · ${s} s – znova`,
  hint: "Obračaj po dve karti. Enake slike ostanejo odprte, druge se spet obrnejo. Zapomni si, kje je katera slika, in počisti mizo v čim manj potezah.",
  card: "Karta",
  sec: "s",
  name: "Spomin igra",
  stat: (m, s) => `${m} ${pluralSl(m, "poteza", "potezi", "poteze", "potez")} · ${s} s`,
  share: (m, s) => `Spomin igra: vsi pari v ${m} ${pluralSl(m, "potezi", "potezah", "potezah", "potezah")} in ${s} s 🧠 Zmoreš bolje?`,
  challenge: "Zmoreš bolje?",
};
const LT: Strings = {
  size: "Kortelės:",
  pairs: (n) => `${n} ${pluralLt(n, "pora", "poros", "porų")}`,
  moves: (n) => `${n} ${pluralLt(n, "ėjimas", "ėjimai", "ėjimų")}`,
  found: (d, t) => `Poros ${d}/${t}`,
  best: "Rekordas:",
  start: "Pradėti",
  result: (m, s) => `${m} ${pluralLt(m, "ėjimas", "ėjimai", "ėjimų")} · ${s} s – dar kartą`,
  hint: "Apverskite po dvi korteles. Vienodi paveikslėliai lieka atversti, kiti vėl apsiverčia. Įsiminkite, kur koks paveikslėlis, ir išvalykite stalą kuo mažiau ėjimų.",
  card: "Kortelė",
  sec: "s",
  name: "Atminties žaidimas",
  stat: (m, s) => `${m} ${pluralLt(m, "ėjimas", "ėjimai", "ėjimų")} · ${s} s`,
  share: (m, s) => `Atminties žaidimas: visos poros per ${m} ${pluralLt(m, "ėjimą", "ėjimus", "ėjimų")} ir ${s} s 🧠 Ar pavyks geriau?`,
  challenge: "Ar pavyks geriau?",
};
const LV: Strings = {
  size: "Kārtis:",
  pairs: (n) => `${n} ${pluralLv(n, "pāris", "pāri")}`,
  moves: (n) => `${n} ${pluralLv(n, "gājiens", "gājieni")}`,
  found: (d, t) => `Pāri ${d}/${t}`,
  best: "Rekords:",
  start: "Sākt",
  result: (m, s) => `${m} ${pluralLv(m, "gājiens", "gājieni")} · ${s} s – vēlreiz`,
  hint: "Apgrieziet pa divām kārtīm. Vienādi attēli paliek atklāti, pārējie apgriežas atpakaļ. Iegaumējiet, kur kurš attēls, un notīriet galdu ar pēc iespējas mazāk gājieniem.",
  card: "Kārts",
  sec: "s",
  name: "Atmiņas spēle",
  stat: (m, s) => `${m} ${pluralLv(m, "gājiens", "gājieni")} · ${s} s`,
  share: (m, s) => `Atmiņas spēle: visi pāri ${m} ${pluralLv(m, "gājienā", "gājienos")} un ${s} s 🧠 Vai izdosies labāk?`,
  challenge: "Vai izdosies labāk?",
};
const ET: Strings = {
  size: "Kaarte:",
  pairs: (n) => `${n} ${pluralEt(n, "paar", "paari")}`,
  moves: (n) => `${n} ${pluralEt(n, "käik", "käiku")}`,
  found: (d, t) => `Paarid ${d}/${t}`,
  best: "Rekord:",
  start: "Alusta",
  result: (m, s) => `${m} ${pluralEt(m, "käik", "käiku")} · ${s} s – uuesti`,
  hint: "Pööra kaarte kahekaupa. Ühesugused pildid jäävad avatuks, teised pöörduvad tagasi. Jäta meelde, kus milline pilt on, ja tühjenda laud võimalikult väheste käikudega.",
  card: "Kaart",
  sec: "s",
  name: "Paaride leidmise mäng",
  stat: (m, s) => `${m} ${pluralEt(m, "käik", "käiku")} · ${s} s`,
  share: (m, s) => `Paaride leidmise mäng: kõik paarid ${m} käiguga ja ${s} sekundiga 🧠 Kas saad paremini?`,
  challenge: "Kas saad paremini?",
};
const MS: Strings = {
  size: "Kad:",
  pairs: (n) => `${n} pasangan`,
  moves: (n) => `${n} langkah`,
  found: (d, t) => `Pasangan ${d}/${t}`,
  best: "Rekod:",
  start: "Mula",
  result: (m, s) => `${m} langkah · ${s} s – lagi`,
  hint: "Buka kad dua demi dua. Gambar yang sama kekal terbuka, yang lain tertutup semula. Ingat di mana setiap gambar dan kosongkan papan dengan langkah sesedikit mungkin.",
  card: "Kad",
  sec: "s",
  name: "Permainan cari pasangan",
  stat: (m, s) => `${m} langkah · ${s} s`,
  share: (m, s) => `Permainan cari pasangan: semua pasangan dalam ${m} langkah dan ${s} saat 🧠 Boleh buat lebih baik?`,
  challenge: "Boleh buat lebih baik?",
};
// العربية (05.12.2026): الاسم كما في التطبيق «مطابقة البطاقات»؛ العدد والمعدود — countAr.
const mvAr = (n: number) => countAr(n, "حركة واحدة", "حركتان", "حركات", "حركة");
const AR: Strings = {
  size: "البطاقات:",
  pairs: (n) => countAr(n, "زوج واحد", "زوجان", "أزواج", "زوجًا"),
  moves: mvAr,
  found: (d, t) => `الأزواج ${d}/${t}`,
  best: "أفضل نتيجة:",
  start: "ابدأ",
  result: (m, s) => `${mvAr(m)} · ${s} ث — العب مجددًا`,
  hint: "اقلب البطاقات اثنتين اثنتين. الصورتان المتطابقتان تبقيان مكشوفتين، وغيرهما ينقلب من جديد. تذكّر مكان كل صورة وأفرغ اللوحة بأقل عدد من الحركات.",
  card: "بطاقة",
  sec: "ث",
  name: "مطابقة البطاقات",
  stat: (m, s) => `${mvAr(m)} · ${s} ث`,
  share: (m, s) => `مطابقة البطاقات: وجدت كل الأزواج في ${mvAr(m)} و${s} ثانية 🧠 هل تستطيع أن تفعل أفضل؟`,
  challenge: "هل تستطيع أن تفعل أفضل؟",
};
const FIL: Strings = {
  size: "Card:",
  pairs: (n) => `${n} pares`,
  moves: (n) => `${n} galaw`,
  found: (d, t) => `Pares ${d}/${t}`,
  best: "Rekord:",
  start: "Simulan",
  result: (m, s) => `${m} galaw · ${s} s – ulit`,
  hint: "Buksan ang mga card nang dalawa-dalawa. Mananatiling bukas ang magkaparehong larawan, ang iba ay sasara ulit. Tandaan kung nasaan ang bawat larawan at linisin ang board sa pinakakaunting galaw.",
  card: "Card",
  sec: "s",
  name: "Memory game",
  stat: (m, s) => `${m} galaw · ${s} s`,
  share: (m, s) => `Memory game: lahat ng pares sa ${m} galaw at ${s} segundo 🧠 Kaya mo bang talunin?`,
  challenge: "Kaya mo bang talunin?",
};

const CA: Strings = {
  size: "Cartes:",
  pairs: (n) => `${n} parelles`,
  moves: (n) => (n === 1 ? "1 moviment" : `${n} moviments`),
  found: (d, t) => `Parelles ${d}/${t}`,
  best: "Rècord:",
  start: "Comença",
  result: (m, s) => `${m} moviments · ${s} s – un altre cop`,
  hint: "Gira les cartes de dues en dues. Les imatges iguals queden obertes, les altres es tornen a tapar. Recorda on és cada imatge i buida el tauler amb els mínims moviments.",
  card: "Carta",
  sec: "s",
  name: "Joc de parelles",
  stat: (m, s) => `${m} moviments · ${s} s`,
  share: (m, s) => `Joc de parelles: totes les parelles en ${m} moviments i ${s} segons 🧠 Ho pots fer millor?`,
  challenge: "Ho pots fer millor?",
};

const HE: Strings = {
  size: "קלפים:",
  pairs: (n) => `${n} זוגות`,
  moves: (n) => (n === 1 ? "מהלך אחד" : `${n} מהלכים`),
  found: (d, t) => `זוגות ${d}/${t}`,
  best: "שיא:",
  start: "התחלה",
  result: (m, s) => `${m} מהלכים · ${s} שנ' – שוב`,
  hint: "הופכים את הקלפים שניים-שניים. תמונות זהות נשארות פתוחות, השאר נסגרים שוב. כדאי לזכור איפה כל תמונה ולנקות את הלוח בכמה שפחות מהלכים.",
  card: "קלף",
  sec: "שנ'",
  name: "משחק זיכרון",
  stat: (m, s) => `${m} מהלכים · ${s} שנ'`,
  share: (m, s) => `משחק זיכרון: כל הזוגות ב-${m} מהלכים וב-${s} שניות 🧠 מישהו יכול יותר טוב?`,
  challenge: "מישהו יכול יותר טוב?",
};

const FA: Strings = {
  size: "کارت‌ها:",
  pairs: (n) => `${n} جفت`,
  moves: (n) => `${n} حرکت`,
  found: (d, t) => `جفت‌ها ${d}/${t}`,
  best: "رکورد:",
  start: "شروع",
  result: (m, s) => `${m} حرکت · ${s} ثانیه – دوباره`,
  hint: "کارت‌ها را دوتا‌دوتا برگردانید. تصویرهای یکسان باز می‌مانند و بقیه دوباره بسته می‌شوند. جای هر تصویر را به خاطر بسپارید و صفحه را با کمترین حرکت خالی کنید.",
  card: "کارت",
  sec: "ث",
  name: "بازی حافظه‌ی کارت",
  stat: (m, s) => `${m} حرکت · ${s} ثانیه`,
  share: (m, s) => `بازی حافظه‌ی کارت: همه‌ی جفت‌ها در ${m} حرکت و ${s} ثانیه 🧠 شما بهتر می‌توانید؟`,
  challenge: "شما بهتر می‌توانید؟",
};

const UR: Strings = {
  size: "کارڈز:",
  pairs: (n) => `${n} جوڑیاں`,
  moves: (n) => `${n} چالیں`,
  found: (d, t) => `جوڑیاں ${d}/${t}`,
  best: "ریکارڈ:",
  start: "شروع کریں",
  result: (m, s) => `${m} چالیں · ${s} سیکنڈ – دوبارہ`,
  hint: "کارڈز دو دو کر کے پلٹیں۔ ایک جیسی تصویریں کھلی رہتی ہیں، باقی پھر بند ہو جاتی ہیں۔ ہر تصویر کی جگہ یاد رکھیں اور کم سے کم چالوں میں میز صاف کریں۔",
  card: "کارڈ",
  sec: "سیکنڈ",
  name: "میموری گیم",
  stat: (m, s) => `${m} چالیں · ${s} سیکنڈ`,
  share: (m, s) => `میموری گیم: تمام جوڑیاں ${m} چالوں اور ${s} سیکنڈ میں 🧠 کیا آپ اس سے بہتر کر سکتے ہیں؟`,
  challenge: "کیا آپ اس سے بہتر کر سکتے ہیں؟",
};

const HI: Strings = {
  size: "कार्ड:",
  pairs: (n) => `${n} जोड़ियाँ`,
  moves: (n) => `${n} चालें`,
  found: (d, t) => `जोड़ियाँ ${d}/${t}`,
  best: "रिकॉर्ड:",
  start: "शुरू करें",
  result: (m, s) => `${m} चालें · ${s} सेकंड – फिर से`,
  hint: "कार्ड दो-दो करके पलटें। एक जैसी तस्वीरें खुली रहती हैं, बाक़ी फिर बंद हो जाती हैं। हर तस्वीर की जगह याद रखें और कम से कम चालों में मेज़ साफ़ करें।",
  card: "कार्ड",
  sec: "से.",
  name: "मेमोरी गेम",
  stat: (m, s) => `${m} चालें · ${s} सेकंड`,
  share: (m, s) => `मेमोरी गेम: सभी जोड़ियाँ ${m} चालों और ${s} सेकंड में 🧠 क्या आप इससे बेहतर कर सकते हैं?`,
  challenge: "क्या आप इससे बेहतर कर सकते हैं?",
};

const MR: Strings = {
  size: "कार्ड:",
  pairs: (n) => `${n} जोड्या`,
  moves: (n) => `${n} चाली`,
  found: (d, t) => `जोड्या ${d}/${t}`,
  best: "विक्रम:",
  start: "सुरू करा",
  result: (m, s) => `${m} चाली · ${s} सेकंद – पुन्हा`,
  hint: "कार्ड दोन-दोन उलटा. सारखी चित्रे उघडी राहतात, बाकीची पुन्हा बंद होतात. प्रत्येक चित्राची जागा लक्षात ठेवा आणि कमीत कमी चालींत टेबल रिकामे करा.",
  card: "कार्ड",
  sec: "से.",
  name: "मेमरी गेम",
  stat: (m, s) => `${m} चाली · ${s} सेकंद`,
  share: (m, s) => `मेमरी गेम: सर्व जोड्या ${m} चालींत आणि ${s} सेकंदांत 🧠 तुम्ही यापेक्षा चांगले करू शकता का?`,
  challenge: "तुम्ही यापेक्षा चांगले करू शकता का?",
};

const NE: Strings = {
  size: "कार्ड:",
  pairs: (n) => `${n} जोडी`,
  moves: (n) => `${n} चाल`,
  found: (d, t) => `जोडी ${d}/${t}`,
  best: "रेकर्ड:",
  start: "सुरु गर्नुहोस्",
  result: (m, s) => `${m} चाल · ${s} सेकेन्ड – फेरि`,
  hint: "कार्ड दुई-दुई गरी पल्टाउनुहोस्। उस्तै चित्र खुला रहन्छन्, बाँकी फेरि बन्द हुन्छन्। हरेक चित्रको ठाउँ सम्झनुहोस् र सकेसम्म कम चालमा टेबल खाली गर्नुहोस्।",
  card: "कार्ड",
  sec: "से.",
  name: "मेमोरी गेम",
  stat: (m, s) => `${m} चाल · ${s} सेकेन्ड`,
  share: (m, s) => `मेमोरी गेम: सबै जोडी ${m} चाल र ${s} सेकेन्डमा 🧠 तपाईं यसभन्दा राम्रो गर्न सक्नुहुन्छ?`,
  challenge: "तपाईं यसभन्दा राम्रो गर्न सक्नुहुन्छ?",
};

const BN: Strings = {
  size: "কার্ড:",
  pairs: (n) => `${n} জোড়া`,
  moves: (n) => `${n} চাল`,
  found: (d, t) => `জোড়া ${d}/${t}`,
  best: "রেকর্ড:",
  start: "শুরু করুন",
  result: (m, s) => `${m} চাল · ${s} সেকেন্ড – আবার`,
  hint: "কার্ড দুটি করে উল্টান। একই ছবি খোলা থাকে, বাকিগুলো আবার বন্ধ হয়। প্রতিটি ছবির জায়গা মনে রাখুন আর যত কম চালে সম্ভব টেবিল খালি করুন।",
  card: "কার্ড",
  sec: "সে.",
  name: "মেমোরি গেম",
  stat: (m, s) => `${m} চাল · ${s} সেকেন্ড`,
  share: (m, s) => `মেমোরি গেম: সব জোড়া ${m} চালে আর ${s} সেকেন্ডে 🧠 আপনি কি এর চেয়ে ভালো পারবেন?`,
  challenge: "আপনি কি এর চেয়ে ভালো পারবেন?",
};

const TA: Strings = {
  size: "அட்டைகள்:",
  pairs: (n) => `${n} ஜோடிகள்`,
  moves: (n) => `${n} நகர்வுகள்`,
  found: (d, t) => `ஜோடிகள் ${d}/${t}`,
  best: "சாதனை:",
  start: "தொடங்கு",
  result: (m, s) => `${m} நகர்வுகள் · ${s} வினாடிகள் – மீண்டும்`,
  hint: "அட்டைகளை இரண்டிரண்டாகத் திருப்புங்கள். ஒரே படங்கள் திறந்தே இருக்கும், மற்றவை மீண்டும் மூடிக்கொள்ளும். ஒவ்வொரு படத்தின் இடத்தையும் நினைவில் வைத்து, முடிந்தவரை குறைந்த நகர்வுகளில் மேசையைக் காலி செய்யுங்கள்.",
  card: "அட்டை",
  sec: "வி.",
  name: "மெமரி கேம்",
  stat: (m, s) => `${m} நகர்வுகள் · ${s} வினாடிகள்`,
  share: (m, s) => `மெமரி கேம்: எல்லா ஜோடிகளும் ${m} நகர்வுகளில், ${s} வினாடிகளில் 🧠 உங்களால் இதைவிடச் சிறப்பாகச் செய்ய முடியுமா?`,
  challenge: "உங்களால் இதைவிடச் சிறப்பாகச் செய்ய முடியுமா?",
};

const TE: Strings = {
  size: "కార్డులు:",
  pairs: (n) => `${n} జోడీలు`,
  moves: (n) => `${n} కదలికలు`,
  found: (d, t) => `జోడీలు ${d}/${t}`,
  best: "రికార్డు:",
  start: "ప్రారంభించు",
  result: (m, s) => `${m} కదలికలు · ${s} సెకన్లు – మళ్లీ`,
  hint: "కార్డులను రెండేసి చొప్పున తిప్పండి. ఒకే బొమ్మలు తెరిచే ఉంటాయి, మిగతావి మళ్లీ మూసుకుంటాయి. ప్రతి బొమ్మ ఎక్కడ ఉందో గుర్తుంచుకుని, వీలైనంత తక్కువ కదలికల్లో బల్లను ఖాళీ చేయండి.",
  card: "కార్డు",
  sec: "సె.",
  name: "మెమరీ గేమ్",
  stat: (m, s) => `${m} కదలికలు · ${s} సెకన్లు`,
  share: (m, s) => `మెమరీ గేమ్: అన్ని జోడీలు ${m} కదలికల్లో, ${s} సెకన్లలో 🧠 మీరు ఇంతకంటే బాగా చేయగలరా?`,
  challenge: "మీరు ఇంతకంటే బాగా చేయగలరా?",
};

const GU: Strings = {
  size: "કાર્ડ:",
  pairs: (n) => `${n} જોડી`,
  moves: (n) => `${n} ચાલ`,
  found: (d, t) => `જોડી ${d}/${t}`,
  best: "રેકોર્ડ:",
  start: "શરૂ કરો",
  result: (m, s) => `${m} ચાલ · ${s} સેકન્ડ – ફરીથી`,
  hint: "કાર્ડ બે-બે કરીને ખોલો. એકસરખાં ચિત્રો ખુલ્લાં રહે છે, બાકીનાં ફરી બંધ થઈ જાય છે. દરેક ચિત્ર ક્યાં છે તે યાદ રાખો અને શક્ય એટલી ઓછી ચાલમાં બોર્ડ ખાલી કરો.",
  card: "કાર્ડ",
  sec: "સે.",
  name: "મેમરી ગેમ",
  stat: (m, s) => `${m} ચાલ · ${s} સેકન્ડ`,
  share: (m, s) => `મેમરી ગેમ: બધી જોડી ${m} ચાલમાં, ${s} સેકન્ડમાં 🧠 તમે આનાથી સારું કરી શકો?`,
  challenge: "તમે આનાથી સારું કરી શકો?",
};

const KN: Strings = {
  size: "ಕಾರ್ಡ್‌ಗಳು:",
  pairs: (n) => `${n} ಜೋಡಿಗಳು`,
  moves: (n) => `${n} ನಡೆಗಳು`,
  found: (d, t) => `ಜೋಡಿಗಳು ${d}/${t}`,
  best: "ದಾಖಲೆ:",
  start: "ಪ್ರಾರಂಭಿಸಿ",
  result: (m, s) => `${m} ನಡೆಗಳು · ${s} ಸೆಕೆಂಡ್ – ಮತ್ತೊಮ್ಮೆ`,
  hint: "ಕಾರ್ಡ್‌ಗಳನ್ನು ಎರಡೆರಡಾಗಿ ತೆರೆಯಿರಿ. ಒಂದೇ ಚಿತ್ರಗಳು ತೆರೆದೇ ಇರುತ್ತವೆ, ಉಳಿದವು ಮತ್ತೆ ಮುಚ್ಚಿಕೊಳ್ಳುತ್ತವೆ. ಪ್ರತಿ ಚಿತ್ರ ಎಲ್ಲಿದೆ ಎಂದು ನೆನಪಿಟ್ಟುಕೊಳ್ಳಿ ಮತ್ತು ಸಾಧ್ಯವಾದಷ್ಟು ಕಡಿಮೆ ನಡೆಗಳಲ್ಲಿ ಬೋರ್ಡ್ ಖಾಲಿ ಮಾಡಿ.",
  card: "ಕಾರ್ಡ್",
  sec: "ಸೆ.",
  name: "ಮೆಮೊರಿ ಗೇಮ್",
  stat: (m, s) => `${m} ನಡೆಗಳು · ${s} ಸೆಕೆಂಡ್`,
  share: (m, s) => `ಮೆಮೊರಿ ಗೇಮ್: ಎಲ್ಲ ಜೋಡಿಗಳು ${m} ನಡೆಗಳಲ್ಲಿ, ${s} ಸೆಕೆಂಡ್‌ನಲ್ಲಿ 🧠 ನೀವು ಇದಕ್ಕಿಂತ ಚೆನ್ನಾಗಿ ಮಾಡಬಲ್ಲಿರಾ?`,
  challenge: "ನೀವು ಇದಕ್ಕಿಂತ ಚೆನ್ನಾಗಿ ಮಾಡಬಲ್ಲಿರಾ?",
};
const MY: Strings = {
  size: "ကတ်:",
  pairs: (n) => `${n} တွဲ`,
  moves: (n) => `${n} ကြိမ်`,
  found: (d, t) => `တွဲ ${d}/${t}`,
  best: "အကောင်းဆုံး:",
  start: "စတင်ရန်",
  result: (m, s) => `${m} ကြိမ် · ${s} စက္ကန့် – ထပ်ကစားရန်`,
  hint: "ကတ်တွေကို နှစ်ကတ်စီ လှန်ပါ။ ပုံတူ အတွဲတွေ ပွင့်လျက် ကျန်ပြီး ကျန်တာတွေ ပြန်မှောက်သွားပါတယ်။ ပုံတစ်ပုံစီ ဘယ်မှာ ရှိလဲ မှတ်ထားပြီး အလှန် အနည်းဆုံးနဲ့ ဘုတ်ကို ရှင်းပါ။",
  card: "ကတ်",
  sec: "စက္ကန့်",
  name: "ကတ်တွဲ",
  stat: (m, s) => `${m} ကြိမ် · ${s} စက္ကန့်`,
  share: (m, s) => `ကတ်တွဲ: အတွဲအားလုံးကို ${m} ကြိမ်၊ ${s} စက္ကန့်နဲ့ ရှာတွေ့ပါပြီ 🧠 ဒီထက် ကောင်းအောင် လုပ်နိုင်မလား။`,
  challenge: "ဒီထက် ကောင်းအောင် လုပ်နိုင်မလား။",
};

const ML: Strings = {
  size: "കാർഡുകൾ:",
  pairs: (n) => `${n} ജോഡി`,
  moves: (n) => `${n} നീക്കങ്ങൾ`,
  found: (d, t) => `ജോഡികൾ ${d}/${t}`,
  best: "റെക്കോർഡ്:",
  start: "ആരംഭിക്കുക",
  result: (m, s) => `${m} നീക്കങ്ങൾ · ${s} സെക്കൻഡ് – വീണ്ടും കളിക്കുക`,
  hint: "കാർഡുകൾ രണ്ടെണ്ണം വീതം തുറക്കുക. ഒരേ ചിത്രങ്ങൾ തുറന്നുതന്നെ നിൽക്കും, ബാക്കിയുള്ളവ വീണ്ടും മറിയും. ഓരോ ചിത്രവും എവിടെയാണെന്ന് ഓർത്തുവച്ച്, കഴിയുന്നത്ര കുറച്ച് നീക്കങ്ങളിൽ ബോർഡ് കാലിയാക്കുക.",
  card: "കാർഡ്",
  sec: "സെ.",
  name: "മെമ്മറി ഗെയിം",
  stat: (m, s) => `${m} നീക്കങ്ങൾ · ${s} സെക്കൻഡ്`,
  share: (m, s) => `മെമ്മറി ഗെയിം: എല്ലാ ജോഡികളും ${m} നീക്കങ്ങളിൽ, ${s} സെക്കൻഡിൽ 🧠 ഇതിലും നന്നായി ചെയ്യാമോ?`,
  challenge: "ഇതിലും നന്നായി ചെയ്യാമോ?",
};

// ไทย (th.brainura.app), 17.12.2026: ชื่อเกมตามแอป «จับคู่การ์ด»; ไม่มีรูปพหูพจน์
const TH: Strings = {
  size: "การ์ด:",
  pairs: (n) => `${n} คู่`,
  moves: (n) => `${n} ครั้ง`,
  found: (d, t) => `คู่ที่เจอ ${d}/${t}`,
  best: "ดีที่สุด:",
  start: "เริ่ม",
  result: (m, s) => `${m} ครั้ง · ${s} วินาที — เล่นอีกครั้ง`,
  hint: "เปิดการ์ดทีละสองใบ ถ้าภาพตรงกัน การ์ดจะเปิดค้างไว้ ถ้าไม่ตรงก็จะคว่ำกลับ จำให้ได้ว่าภาพไหนอยู่ตรงไหน แล้วเปิดให้ครบทุกคู่โดยใช้จำนวนครั้งน้อยที่สุด",
  card: "การ์ด",
  sec: "วิ",
  name: "จับคู่การ์ด",
  stat: (m, s) => `${m} ครั้ง · ${s} วินาที`,
  share: (m, s) => `จับคู่การ์ด: เจอครบทุกคู่ใน ${m} ครั้ง ${s} วินาที 🧠 ทำได้ดีกว่านี้ไหม?`,
  challenge: "ทำได้ดีกว่านี้ไหม?",
};

// 한국어 (ko.brainura.app), 17.12.2026: 앱과 같은 해요체, 게임 이름은 앱 그대로 «카드 매치»
const KO: Strings = {
  size: "카드:",
  pairs: (n) => `${n}쌍`,
  moves: (n) => `${n}번`,
  found: (d, t) => `찾은 쌍 ${d}/${t}`,
  best: "최고 기록:",
  start: "시작",
  result: (m, s) => `${m}번 · ${s}초 — 다시 하기`,
  hint: "카드를 두 장씩 뒤집어요. 그림이 같으면 열린 채로 남고, 다르면 다시 덮여요. 어떤 그림이 어디 있었는지 기억해서 최소 횟수로 모든 쌍을 찾아보세요.",
  card: "카드",
  sec: "초",
  name: "카드 매치",
  stat: (m, s) => `${m}번 · ${s}초`,
  share: (m, s) => `카드 매치: ${m}번 만에 ${s}초 걸려 모든 쌍을 찾았어요 🧠 이길 수 있어요?`,
  challenge: "이길 수 있어요?",
};

const PA: Strings = {
  size: "ਕਾਰਡ:",
  pairs: (n) => `${n} ਜੋੜੇ`,
  moves: (n) => `${n} ਚਾਲਾਂ`,
  found: (d, t) => `ਜੋੜੇ ${d}/${t}`,
  best: "ਰਿਕਾਰਡ:",
  start: "ਸ਼ੁਰੂ ਕਰੋ",
  result: (m, s) => `${m} ਚਾਲਾਂ · ${s} ਸਕਿੰਟ – ਦੁਬਾਰਾ ਖੇਡੋ`,
  hint: "ਕਾਰਡ ਦੋ-ਦੋ ਕਰਕੇ ਖੋਲ੍ਹੋ। ਇੱਕੋ ਜਿਹੀਆਂ ਤਸਵੀਰਾਂ ਖੁੱਲ੍ਹੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ, ਬਾਕੀ ਫਿਰ ਬੰਦ ਹੋ ਜਾਂਦੀਆਂ ਹਨ। ਹਰ ਤਸਵੀਰ ਦੀ ਥਾਂ ਯਾਦ ਰੱਖੋ ਅਤੇ ਜਿੰਨੀਆਂ ਘੱਟ ਚਾਲਾਂ ਵਿੱਚ ਹੋ ਸਕੇ, ਬੋਰਡ ਖ਼ਾਲੀ ਕਰੋ।",
  card: "ਕਾਰਡ",
  sec: "ਸਕਿੰ.",
  name: "ਮੈਮਰੀ ਗੇਮ",
  stat: (m, s) => `${m} ਚਾਲਾਂ · ${s} ਸਕਿੰਟ`,
  share: (m, s) => `ਮੈਮਰੀ ਗੇਮ: ਸਾਰੇ ਜੋੜੇ ${m} ਚਾਲਾਂ ਵਿੱਚ, ${s} ਸਕਿੰਟ ਵਿੱਚ 🧠 ਕੀ ਇਸ ਤੋਂ ਵਧੀਆ ਹੋ ਸਕਦਾ ਹੈ?`,
  challenge: "ਕੀ ਇਸ ਤੋਂ ਵਧੀਆ ਹੋ ਸਕਦਾ ਹੈ?",
};

const KM: Strings = {
  size: "កាត៖",
  pairs: (n) => `${n} គូ`,
  moves: (n) => `${n} ជំហាន`,
  found: (d, t) => `គូ ${d}/${t}`,
  best: "កំណត់ត្រា៖",
  start: "ចាប់ផ្ដើម",
  result: (m, s) => `${m} ជំហាន · ${s} វិនាទី – លេងម្ដងទៀត`,
  hint: "បើកកាតម្ដងពីរ។ រូបដូចគ្នានៅបើកដដែល ចំណែកកាតផ្សេងទៀតបិទវិញ។ ចងចាំថារូបនីមួយៗនៅទីណា ហើយសម្អាតក្ដារដោយប្រើជំហានតិចបំផុត។",
  card: "កាត",
  sec: "វិ.",
  name: "ហ្គេមផ្គូផ្គងកាត",
  stat: (m, s) => `${m} ជំហាន · ${s} វិនាទី`,
  share: (m, s) => `ហ្គេមផ្គូផ្គងកាត៖ រកគូទាំងអស់បានក្នុង ${m} ជំហាន ${s} វិនាទី 🧠 តើអ្នកអាចធ្វើបានល្អជាងនេះទេ?`,
  challenge: "តើអ្នកអាចធ្វើបានល្អជាងនេះទេ?",
};

const KY: Strings = {
  size: "Карталар:",
  pairs: (n) => `${n} жуп`,
  moves: (n) => `${n} жүрүш`,
  found: (d, t) => `Жуптар ${d}/${t}`,
  best: "Рекорд:",
  start: "Баштоо",
  result: (m, s) => `${m} жүрүш · ${s} сек — кайра`,
  hint: "Эки картадан ачыңыз. Бирдей сүрөттөр ачык калат, калгандары кайра жабылат. Ар бир сүрөт кайда экенин эстеп, столду мүмкүн болушунча аз жүрүш менен тазалаңыз.",
  card: "Карта",
  sec: "сек",
  name: "Эс тутум оюну",
  stat: (m, s) => `${m} жүрүш · ${s} сек`,
  share: (m, s) => `Эс тутум оюну: бардык жуптар ${m} жүрүштө жана ${s} секундда табылды 🧠 Сиз мындан жакшы жасай аласызбы?`,
  challenge: "Мындан жакшы жасай аласызбы?",
};

const AZ: Strings = {
  size: "Kartlar:",
  pairs: (n) => `${n} cüt`,
  moves: (n) => `${n} gediş`,
  found: (d, t) => `Cütlər: ${d}/${t}`,
  best: "Rekord:",
  start: "Başla",
  result: (m, s) => `${m} gediş · ${s} san — yenidən cəhd edin`,
  hint: "Hər dəfə iki kartı çevirin. Eyni şəkillər açıq qalır, qalanları yenidən bağlanır. Hər şəklin harada olduğunu yadda saxlayın və lövhəni mümkün qədər az gedişlə təmizləyin.",
  card: "Kart",
  sec: "san",
  name: "Cütünü tap",
  stat: (m, s) => `${m} gediş · ${s} san`,
  share: (m, s) => `«Cütünü tap»: bütün cütləri ${m} gedişdə və ${s} saniyədə tapdım 🧠 Sən daha yaxşısını bacararsan?`,
  challenge: "Daha yaxşısını bacararsan?",
};

const BE: Strings = {
  size: "Карткі:",
  pairs: (n) => `${n} ${pluralRu(n, "пара", "пары", "пар")}`,
  moves: (n) => `${n} ${pluralRu(n, "ход", "хады", "хадоў")}`,
  found: (d, t) => `пары ${d}/${t}`,
  best: "Рэкорд:",
  start: "Пачаць",
  result: (m, s) => `${m} ${pluralRu(m, "ход", "хады", "хадоў")} · ${s} с — яшчэ раз`,
  hint: "Адкрывай па дзве карткі. Аднолькавыя застаюцца адкрытымі, астатнія пераварочваюцца назад. Запамінай, дзе якая карцінка, і адкрый усё поле за як мага менш хадоў.",
  card: "Картка",
  sec: "с",
  name: "Знайдзі пару",
  stat: (m, s) => `${m} ${pluralRu(m, "ход", "хады", "хадоў")} · ${s} с`,
  share: (m, s) => `«Знайдзі пару»: усе пары за ${m} ${pluralRu(m, "ход", "хады", "хадоў")} і ${s} с 🧠 Зможаш лепш?`,
  challenge: "Зможаш лепш?",
};
const UZ: Strings = {
  size: "Kartalar:",
  pairs: (n) => `${n} juft`,
  moves: (n) => `${n} yurish`,
  found: (d, t) => `Juftlar ${d}/${t}`,
  best: "Rekord:",
  start: "Boshlash",
  result: (m, s) => `${m} yurish · ${s} s – yana urinib ko‘ring`,
  hint: "Har safar ikkita kartani oching. Bir xil rasmlar ochiq qoladi, qolganlari yana yopiladi. Qaysi rasm qayerdaligini eslab qoling va maydonni imkon qadar kam yurish bilan tozalang.",
  card: "Karta",
  sec: "s",
  name: "Juftini top",
  stat: (m, s) => `${m} yurish · ${s} s`,
  share: (m, s) => `Juftini top: barcha juftlarni ${m} yurishda va ${s} soniyada topdim 🧠 Sen bundan yaxshiroq qila olasanmi?`,
  challenge: "Bundan yaxshiroq qila olasanmi?",
};

const KK: Strings = {
  size: "Карталар:",
  pairs: (n) => `${n} жұп`,
  moves: (n) => `${n} жүріс`,
  found: (d, t) => `Жұптар ${d}/${t}`,
  best: "Рекорд:",
  start: "Бастау",
  result: (m, s) => `${m} жүріс · ${s} с — қайтадан`,
  hint: "Екі картадан аударыңыз. Бірдей суреттер ашық қалады, қалғандары қайта жабылады. Әр суреттің қай жерде екенін есте сақтап, үстелді мүмкіндігінше аз жүріспен тазалаңыз.",
  card: "Карта",
  sec: "с",
  name: "Жұбын тап",
  stat: (m, s) => `${m} жүріс · ${s} с`,
  share: (m, s) => `Жұбын тап: барлық жұп ${m} жүрісте және ${s} секундта табылды 🧠 Сіз бұдан жақсы жасай аласыз ба?`,
  challenge: "Бұдан жақсы жасай аласыз ба?",
};

// 繁體中文（zh.brainura.app，2026-12-17）：遊戲名同 App「翻牌配對」，臺灣用語
const ZH: Strings = {
  size: "卡片：",
  pairs: (n) => `${n} 對`,
  moves: (n) => `${n} 步`,
  found: (d, t) => `已配對 ${d}/${t}`,
  best: "最佳：",
  start: "開始",
  result: (m, s) => `${m} 步 · ${s} 秒，再玩一次`,
  hint: "每次翻開兩張牌。圖案相同就會保持翻開，不同就會蓋回去。記住每張圖在哪裡，用最少的步數找出所有配對。",
  card: "卡片",
  sec: "秒",
  name: "翻牌配對",
  stat: (m, s) => `${m} 步 · ${s} 秒`,
  share: (m, s) => `翻牌配對：${m} 步、${s} 秒找到所有配對 🧠 你能贏我嗎？`,
  challenge: "你能贏我嗎？",
};

// 简体中文（zhs.brainura.app，2026-12-17）：游戏名同 App「翻牌配对」，大陆用语
const ZHS: Strings = {
  size: "卡片：",
  pairs: (n) => `${n} 对`,
  moves: (n) => `${n} 步`,
  found: (d, t) => `已配对 ${d}/${t}`,
  best: "最佳：",
  start: "开始",
  result: (m, s) => `${m} 步 · ${s} 秒，再玩一次`,
  hint: "每次翻开两张牌。图案相同就保持翻开，不同就会盖回去。记住每张图的位置，用最少的步数找出所有配对。",
  card: "卡片",
  sec: "秒",
  name: "翻牌配对",
  stat: (m, s) => `${m} 步 · ${s} 秒`,
  share: (m, s) => `翻牌配对：${m} 步、${s} 秒找到所有配对 🧠 你能赢我吗？`,
  challenge: "你能赢我吗？",
};

const IS_ONE = (n: number) => n % 10 === 1 && n % 100 !== 11;
const IS: Strings = {
  size: "Spil:",
  pairs: (n) => `${n} ${IS_ONE(n) ? "par" : "pör"}`,
  moves: (n) => `${n} ${IS_ONE(n) ? "umferð" : "umferðir"}`,
  found: (d, t) => `Pör ${d}/${t}`,
  best: "Met:",
  start: "Byrja",
  result: (m, s) => `${m} ${IS_ONE(m) ? "umferð" : "umferðir"} · ${s} sek. – aftur`,
  hint: "Snúðu við tveimur spilum í einu. Eins myndir haldast uppi, hin snúast aftur við. Mundu hvar hver mynd var og hreinsaðu borðið í sem fæstum umferðum.",
  card: "Spil",
  sec: "sek.",
  name: "Paraspil",
  stat: (m, s) => `${m} ${IS_ONE(m) ? "umferð" : "umferðir"} · ${s} sek.`,
  share: (m, s) => `Paraspil: öll pör í ${m} ${IS_ONE(m) ? "umferð" : "umferðum"} á ${s} sek. 🧠 Geturðu gert betur?`,
  challenge: "Geturðu gert betur?",
};

const HY: Strings = {
  size: "Քարտեր՝",
  pairs: (n) => `${n} զույգ`,
  moves: (n) => `${n} քայլ`,
  found: (d, t) => `Զույգեր՝ ${d}/${t}`,
  best: "Ռեկորդ՝",
  start: "Սկսել",
  result: (m, s) => `${m} քայլ · ${s} վ. փորձեք նորից`,
  hint: "Ամեն անգամ շրջեք երկու քարտ։ Նույն պատկերները բաց են մնում, մնացածը նորից փակվում են։ Հիշեք, թե որտեղ է յուրաքանչյուր պատկերը, և մաքրեք տախտակը հնարավորինս քիչ քայլերով։",
  card: "Քարտ",
  sec: "վ",
  name: "Գտիր զույգը",
  stat: (m, s) => `${m} քայլ · ${s} վ`,
  share: (m, s) => `«Գտիր զույգը»՝ բոլոր զույգերը գտա ${m} քայլում և ${s} վայրկյանում 🧠 Կարո՞ղ ես ավելի լավ։`,
  challenge: "Կարո՞ղ ես ավելի լավ",
};

const KA: Strings = {
  size: "ბარათები:",
  pairs: (n) => `${n} წყვილი`,
  moves: (n) => `${n} სვლა`,
  found: (d, t) => `წყვილები: ${d}/${t}`,
  best: "რეკორდი:",
  start: "დაწყება",
  result: (m, s) => `${m} სვლა · ${s} წმ — სცადეთ თავიდან`,
  hint: "ყოველ ჯერზე ორი ბარათი გადაატრიალეთ. ერთნაირი სურათები ღია რჩება, დანარჩენი ისევ იხურება. დაიმახსოვრეთ, სად არის თითოეული სურათი, და გაასუფთავეთ დაფა რაც შეიძლება ნაკლები სვლით.",
  card: "ბარათი",
  sec: "წმ",
  name: "იპოვე წყვილი",
  stat: (m, s) => `${m} სვლა · ${s} წმ`,
  share: (m, s) => `„იპოვე წყვილი“: ყველა წყვილი ${m} სვლაში და ${s} წამში ვიპოვე 🧠 შენ უკეთ შეძლებ?`,
  challenge: "შენ უკეთ შეძლებ?",
};

const SW: Strings = {
  size: "Kadi:",
  pairs: (n) => `jozi ${n}`,
  moves: (n) => `hatua ${n}`,
  found: (d, t) => `Jozi: ${d}/${t}`,
  best: "Rekodi:",
  start: "Anza",
  result: (m, s) => `Hatua ${m} · sek ${s} — jaribu tena`,
  hint: "Kila mara geuza kadi mbili. Picha zinazofanana zinabaki wazi, nyingine zinafunikwa tena. Kumbuka kila picha ilipo na usafishe ubao kwa hatua chache iwezekanavyo.",
  card: "Kadi",
  sec: "sek",
  name: "Linganisha Kadi",
  stat: (m, s) => `Hatua ${m} · sek ${s}`,
  share: (m, s) => `«Linganisha Kadi»: nimepata jozi zote kwa hatua ${m} na sekunde ${s} 🧠 Unaweza kunishinda?`,
  challenge: "Unaweza kunishinda?",
};

const SQ: Strings = {
  size: "Karta:",
  pairs: (n) => `${n} ${n === 1 ? "çift" : "çifte"}`,
  moves: (n) => `${n} lëvizje`,
  found: (d, t) => `Çifte: ${d}/${t}`,
  best: "Rekordi:",
  start: "Fillo",
  result: (m, s) => `${m} lëvizje · ${s} sek. — provoni përsëri`,
  hint: "Ktheni nga dy karta. Figurat e njëjta mbeten të hapura, të tjerat mbyllen përsëri. Mbani mend ku është secila figurë dhe pastroni tabelën me sa më pak lëvizje.",
  card: "Karta",
  sec: "sek.",
  name: "Çiftet e kartave",
  stat: (m, s) => `${m} lëvizje · ${s} sek.`,
  share: (m, s) => `«Çiftet e kartave»: i gjeta të gjitha çiftet në ${m} lëvizje dhe ${s} sekonda 🧠 A mund ta bësh më mirë?`,
  challenge: "A mund ta bësh më mirë?",
};

const AF: Strings = {
  size: "Kaarte:",
  pairs: (n) => `${n} ${n === 1 ? "paar" : "pare"}`,
  moves: (n) => `${n} ${n === 1 ? "beurt" : "beurte"}`,
  found: (d, t) => `Pare ${d}/${t}`,
  best: "Rekord:",
  start: "Begin",
  result: (m, s) => `${m} ${m === 1 ? "beurt" : "beurte"} · ${s} sek. – speel weer`,
  hint: "Draai twee kaarte op 'n slag om. Dieselfde prente bly oop, die ander draai weer terug. Onthou waar elke prent was en maak die bord skoon in so min beurte as moontlik.",
  card: "Kaart",
  sec: "sek.",
  name: "Kaartpare",
  stat: (m, s) => `${m} ${m === 1 ? "beurt" : "beurte"} · ${s} sek.`,
  share: (m, s) => `Kaartpare: al die pare in ${m} ${m === 1 ? "beurt" : "beurte"} en ${s} sek. 🧠 Kan jy dit beter doen?`,
  challenge: "Kan jy dit beter doen?",
};
const GL: Strings = {
  size: "Cartas:",
  pairs: (n) => `${n} parellas`,
  moves: (n) => (n === 1 ? "1 movemento" : `${n} movementos`),
  found: (d, t) => `Parellas ${d}/${t}`,
  best: "Marca:",
  start: "Comezar",
  result: (m, s) => `${m} movementos · ${s} s – outra vez`,
  hint: "Dálles a volta ás cartas de dúas en dúas. As imaxes iguais quedan abertas, as outras tápanse de novo. Lembra onde está cada imaxe e baleira o taboleiro cos mínimos movementos.",
  card: "Carta",
  sec: "s",
  name: "Xogo de parellas",
  stat: (m, s) => `${m} movementos · ${s} s`,
  share: (m, s) => `Xogo de parellas: todas as parellas en ${m} movementos e ${s} segundos 🧠 Podes facelo mellor?`,
  challenge: "Podes facelo mellor?",
};

const MN: Strings = {
  size: "Карт:",
  pairs: (n) => `${n} хос`,
  moves: (n) => `${n} нүүдэл`,
  found: (d, t) => `Хос ${d}/${t}`,
  best: "Дээд амжилт:",
  start: "Эхлэх",
  result: (m, s) => `${m} нүүдэл · ${s} сек — дахин`,
  hint: "Хоёр карт ээлжлэн нээнэ үү. Ижил зурагтай хос нээлттэй үлдэж, бусад нь буцаж хаагдана. Зураг бүр хаана байгааг санаж, ширээг аль болох цөөн нүүдлээр цэвэрлээрэй.",
  card: "Карт",
  sec: "сек",
  name: "Санах ойн тоглоом",
  stat: (m, s) => `${m} нүүдэл · ${s} сек`,
  share: (m, s) => `Санах ойн тоглоом: бүх хосыг ${m} нүүдэл, ${s} секундэд оллоо 🧠 Та үүнээс илүү хийж чадах уу?`,
  challenge: "Та үүнээс илүү хийж чадах уу?",
};

const EU: Strings = {
  size: "Kartak:",
  pairs: (n) => (n === 1 ? "bikote 1" : `${n} bikote`),
  moves: (n) => (n === 1 ? "saiakera 1" : `${n} saiakera`),
  found: (d, t) => `Bikoteak: ${d}/${t}`,
  best: "Marka:",
  start: "Hasi",
  result: (m, s) => `${m === 1 ? "saiakera 1" : `${m} saiakera`} · ${s} s – jokatu berriro`,
  hint: "Eman buelta bi kartari aldi bakoitzean. Berdinak badira, agerian geratzen dira; bestela, berriro ezkutatzen dira. Gogoratu irudi bakoitza non zegoen eta garbitu taula ahalik eta saiakera gutxienekin.",
  card: "Karta",
  sec: "s",
  name: "Karta bikoteak",
  stat: (m, s) => `${m === 1 ? "saiakera 1" : `${m} saiakera`} · ${s} s`,
  share: (m, s) => `Karta bikoteak: bikote guztiak, saiakerak: ${m}, denbora: ${s} s. 🧠 Hobetuko al duzu?`,
  challenge: "Hobetuko al duzu?",
};

const SI: Strings = {
  size: "කාඩ්පත්:",
  pairs: (n) => `යුගල ${n}`,
  moves: (n) => `පියවර ${n}`,
  found: (d, t) => `යුගල ${d}/${t}`,
  best: "හොඳම:",
  start: "අරඹන්න",
  result: (m, s) => `පියවර ${m} · තත්පර ${s} – නැවත ක්‍රීඩා කරන්න`,
  hint: "වරකට කාඩ්පත් දෙකක් පෙරළන්න. ගැළපෙන යුගල විවෘතව පවතී, අනෙක්වා නැවත වැසේ. එක් එක් පින්තූරය තිබූ තැන මතක තබාගෙන, අඩුම පියවර ගණනකින් පුවරුව හිස් කරන්න.",
  card: "කාඩ්පත",
  sec: "තත්.",
  name: "මතක ක්‍රීඩාව",
  stat: (m, s) => `පියවර ${m} · තත්පර ${s}`,
  share: (m, s) => `මතක ක්‍රීඩාව: පියවර ${m}කින් සහ තත්පර ${s}කින් සියලු යුගල හමු විය 🧠 ඔබට මීට වඩා හොඳින් කළ හැකිද?`,
  challenge: "ඔබට මීට වඩා හොඳින් කළ හැකිද?",
};

const AM: Strings = {
  size: "ካርዶች፦",
  pairs: (n) => `${n} ${n === 1 ? "ጥንድ" : "ጥንዶች"}`,
  moves: (n) => `${n} ሙከራ`,
  found: (d, t) => `ጥንዶች ${d}/${t}`,
  best: "ክብረ ወሰን፦",
  start: "ይጀምሩ",
  result: (m, s) => `${m} ሙከራ · ${s} ሰከንድ – እንደገና ይጫወቱ`,
  hint: "በአንድ ጊዜ ሁለት ካርዶችን ይገልብጡ። ተመሳሳይ ሥዕሎች ክፍት ሆነው ይቆያሉ፣ ሌሎቹ ተመልሰው ይገለበጣሉ። እያንዳንዱ ሥዕል የት እንደነበረ ያስታውሱ፤ ሁሉንም ጥንዶች በትንሽ ሙከራ ያግኙ።",
  card: "ካርድ",
  sec: "ሰከንድ",
  name: "የካርድ ጥንዶች",
  stat: (m, s) => `${m} ሙከራ · ${s} ሰከንድ`,
  share: (m, s) => `የካርድ ጥንዶች፦ ሁሉንም ጥንዶች በ${m} ሙከራ እና በ${s} ሰከንድ አገኘሁ። 🧠 ከዚህ የተሻለ ይችላሉ?`,
  challenge: "ከዚህ የተሻለ ይችላሉ?",
};

const ZU: Strings = {
  size: "Amakhadi:",
  pairs: (n) => `amapheya angu-${n}`,
  moves: (n) => `imizamo: ${n}`,
  found: (d, t) => `Amapheya: ${d}/${t}`,
  best: "Irekhodi:",
  start: "Qala",
  result: (m, s) => `Imizamo: ${m} · ${s} s — zama futhi`,
  hint: "Vula amakhadi amabili ngesikhathi. Izithombe ezifanayo zihlala zivuliwe, ezinye ziyavaleka futhi. Khumbula ukuthi isithombe ngasinye besikuphi, uqede ibhodi ngemizamo embalwa ngangokunokwenzeka.",
  card: "Ikhadi",
  sec: "s",
  name: "Fanisa Amakhadi",
  stat: (m, s) => `Imizamo: ${m} · ${s} s`,
  share: (m, s) => `“Fanisa Amakhadi”: ngithole wonke amapheya. Imizamo: ${m}, imizuzwana: ${s} 🧠 Ungangishaya?`,
  challenge: "Ungangishaya?",
};

// ລາວ (27.12.2026): имя игры — «ຈັບຄູ່ບັດ» (STATUS_lo.md).
const LO: Strings = {
  size: "ບັດ:",
  pairs: (n) => `${n} ຄູ່`,
  moves: (n) => `${n} ເທື່ອ`,
  found: (d, t) => `ຄູ່ທີ່ພົບ ${d}/${t}`,
  best: "ດີທີ່ສຸດ:",
  start: "ເລີ່ມ",
  result: (m, s) => `${m} ເທື່ອ · ${s} ວິນາທີ — ຫຼິ້ນອີກຄັ້ງ`,
  hint: "ເປີດບັດເທື່ອລະສອງໃບ. ຖ້າພາບກົງກັນ ບັດຈະເປີດຄ້າງໄວ້, ຖ້າບໍ່ກົງກໍຈະຂວ້ຳຄືນ. ຈື່ໃຫ້ໄດ້ວ່າພາບໃດຢູ່ບ່ອນໃດ ແລ້ວເປີດໃຫ້ຄົບທຸກຄູ່ດ້ວຍຈຳນວນເທື່ອໜ້ອຍທີ່ສຸດ.",
  card: "ບັດ",
  sec: "ວິ",
  name: "ຈັບຄູ່ບັດ",
  stat: (m, s) => `${m} ເທື່ອ · ${s} ວິນາທີ`,
  share: (m, s) => `ຈັບຄູ່ບັດ: ພົບຄົບທຸກຄູ່ໃນ ${m} ເທື່ອ, ${s} ວິນາທີ 🧠 ເຮັດໄດ້ດີກວ່ານີ້ບໍ່?`,
  challenge: "ເຮັດໄດ້ດີກວ່ານີ້ບໍ່?",
};

const RM: Strings = {
  size: "Chartas:",
  pairs: (n) => `${n} ${n === 1 ? "pèr" : "pèrs"}`,
  moves: (n) => `${n} ${n === 1 ? "tratg" : "tratgs"}`,
  found: (d, t) => `Pèrs ${d}/${t}`,
  best: "Record:",
  start: "Cumenzar",
  result: (m, s) => `${m} ${m === 1 ? "tratg" : "tratgs"} · ${s} sec. – anc ina giada`,
  hint: "Volva adina duas chartas. Maletgs eguals restan averts, ils auters sa volvan enavos. Tegna endament nua che mintga maletg era e svida il champ cun uschè paucs tratgs sco pussaivel.",
  card: "Charta",
  sec: "sec.",
  name: "Gieu da memoria",
  stat: (m, s) => `${m} ${m === 1 ? "tratg" : "tratgs"} · ${s} sec.`,
  share: (m, s) => `Gieu da memoria: tut ils pèrs en ${m} ${m === 1 ? "tratg" : "tratgs"} e ${s} sec. 🧠 Es ti meglier?`,
  challenge: "Es ti meglier?",
};

export const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export function CardMatchGame({ lang = "en" }: { lang?: Locale }) {
  const tx = STRINGS[lang];
  const [sizeKey, setSizeKey] = useState<SizeKey>("m");
  const size = SIZES.find((s) => s.key === sizeKey)!;
  const [deck, setDeck] = useState<number[]>(() => Array.from({ length: 16 }, (_, i) => i % 8));
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [record, setRecord] = useState(false);
  const started = useRef(0);
  const lock = useRef(false);

  useEffect(() => setBest(loadBest(`card-match-${sizeKey}`)), [sizeKey]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed(performance.now() - started.current), 250);
    return () => clearInterval(id);
  }, [running]);

  const reset = (key: SizeKey) => {
    const s = SIZES.find((x) => x.key === key)!;
    setSizeKey(key);
    setDeck(Array.from({ length: s.pairs * 2 }, (_, i) => i % s.pairs));
    setOpen([]);
    setMatched(new Set());
    setMoves(0);
    setElapsed(0);
    setRunning(false);
    setDone(false);
  };

  const start = () => {
    setDeck(deal(size.pairs));
    setOpen([]);
    setMatched(new Set());
    setMoves(0);
    setElapsed(0);
    setDone(false);
    setRunning(true);
    lock.current = false;
    started.current = performance.now();
  };

  const flip = (i: number) => {
    if (!running || lock.current || open.includes(i) || matched.has(deck[i])) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    const m = moves + 1;
    setMoves(m);
    const [a, b] = next;
    if (deck[a] === deck[b]) {
      const got = new Set(matched).add(deck[a]);
      setMatched(got);
      setOpen([]);
      if (got.size === size.pairs) {
        setElapsed(performance.now() - started.current);
        setRunning(false);
        setDone(true);
        // Рекорд — только если был прошлый результат и он побит (первая партия — просто «Готово!»).
        const prev = loadBest(`card-match-${sizeKey}`);
        setRecord(prev !== null && m < prev);
        setBest(saveBest(`card-match-${sizeKey}`, m, "min"));
      }
    } else {
      lock.current = true;
      setTimeout(() => {
        setOpen([]);
        lock.current = false;
      }, 750);
    }
  };

  const secs = (elapsed / 1000).toFixed(0);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-[var(--color-text-secondary)]">{tx.size}</span>
        {SIZES.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => reset(s.key)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${s.key === sizeKey ? "bg-[var(--color-primary)] text-white" : "border border-[var(--color-border)] bg-white text-[var(--color-text)]"}`}
            aria-pressed={s.key === sizeKey}
          >
            {tx.pairs(s.pairs)}
          </button>
        ))}
        <span className="ms-auto text-sm tabular-nums text-[var(--color-text-secondary)]" aria-live="polite">
          {running ? (
            <>
              {tx.moves(moves)} · {tx.found(matched.size, size.pairs)} · {secs} {tx.sec}
            </>
          ) : best !== null ? (
            <>
              {tx.best} <strong className="text-[var(--color-text)]">{tx.moves(best)}</strong>
            </>
          ) : null}
        </span>
      </div>

      {/* Ширина по числу колонок: поле целиком помещается в экран и на десктопе. */}
      <div className="relative mx-auto mt-4 w-full" style={{ maxWidth: size.cols * 100 }}>
        <div
          className="grid w-full gap-2 rounded-3xl bg-[var(--color-surface)] p-2 shadow-inner sm:gap-3 sm:p-3"
          style={{ gridTemplateColumns: `repeat(${size.cols}, minmax(0, 1fr))` }}
        >
          {deck.map((face, i) => {
            const shown = open.includes(i) || matched.has(face) || done;
            return (
              <button
                key={`${sizeKey}-${i}`}
                type="button"
                disabled={!running}
                onClick={() => flip(i)}
                aria-label={shown ? FACES[face] : `${tx.card} ${i + 1}`}
                className={`flex aspect-square items-center justify-center rounded-xl border text-3xl transition-all duration-200 touch-manipulation select-none sm:text-4xl ${
                  shown
                    ? matched.has(face)
                      ? "border-transparent bg-[var(--color-primary)]/10"
                      : "border-[var(--color-primary)] bg-white"
                    : "border-transparent bg-[var(--color-primary)] shadow-sm"
                } ${!running && !done ? "opacity-60" : ""}`}
              >
                {shown ? FACES[face] : <span className="text-xl font-black text-white/70">?</span>}
              </button>
            );
          })}
        </div>
        {!running && !done && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={start}
              className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]"
            >
              {tx.start}
            </button>
          </div>
        )}
      </div>
      {done && (
        <ShareResult
          lang={lang}
          game="card-match"
          gameName={tx.name}
          stat={tx.stat(moves, secs)}
          record={record}
          shareText={tx.share(moves, secs)}
          challenge={tx.challenge}
          onAgain={start}
        />
      )}
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]">{tx.hint}</p>
    </div>
  );
}
