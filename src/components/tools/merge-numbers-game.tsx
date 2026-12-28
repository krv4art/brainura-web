"use client";

// «Слияние чисел» (жанр 2048): поле 4×4, сдвиг всех плиток в одну сторону,
// две одинаковые при столкновении сливаются в одну с суммой (за ход каждая
// плитка сливается не больше одного раза). После каждого хода появляется
// новая плитка: 2 (90 %) или 4. Счёт = сумма всех слияний. Управление:
// стрелки/WASD, когда поле в фокусе, и свайпы. Рекорд — лучший счёт.

import { countRo } from "@/lib/plural-ro";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { loadBest, saveBest } from "./storage";

const N = 4;
type Board = number[]; // N*N, 0 = пусто
type Dir = "left" | "right" | "up" | "down";

function empty(): Board {
  return Array(N * N).fill(0);
}

function spawn(b: Board): Board {
  const free = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  if (!free.length) return b;
  const out = b.slice();
  out[free[Math.floor(Math.random() * free.length)]] = Math.random() < 0.9 ? 2 : 4;
  return out;
}

/** Индексы клеток линии в порядке движения (первая — та, к которой сдвигаем). */
function lines(dir: Dir): number[][] {
  const out: number[][] = [];
  for (let k = 0; k < N; k++) {
    const line: number[] = [];
    for (let j = 0; j < N; j++) {
      if (dir === "left") line.push(k * N + j);
      if (dir === "right") line.push(k * N + (N - 1 - j));
      if (dir === "up") line.push(j * N + k);
      if (dir === "down") line.push((N - 1 - j) * N + k);
    }
    out.push(line);
  }
  return out;
}

function move(b: Board, dir: Dir): { board: Board; gained: number; moved: boolean } {
  const out = b.slice();
  let gained = 0;
  for (const line of lines(dir)) {
    const vals = line.map((i) => b[i]).filter(Boolean);
    const merged: number[] = [];
    for (let i = 0; i < vals.length; i++) {
      if (i + 1 < vals.length && vals[i] === vals[i + 1]) {
        merged.push(vals[i] * 2);
        gained += vals[i] * 2;
        i++;
      } else merged.push(vals[i]);
    }
    line.forEach((idx, j) => (out[idx] = merged[j] ?? 0));
  }
  return { board: out, gained, moved: out.some((v, i) => v !== b[i]) };
}

function canMove(b: Board): boolean {
  return (["left", "right", "up", "down"] as Dir[]).some((d) => move(b, d).moved);
}

// Цвета плиток: от светлого к насыщенному фиолетовому, крупные — тёплые.
function tileStyle(v: number): { bg: string; fg: string } {
  const map: Record<number, [string, string]> = {
    2: ["#EEF0FF", "#3B3F72"],
    4: ["#DDE1FF", "#3B3F72"],
    8: ["#B9BFFF", "#1F2350"],
    16: ["#959DFB", "#FFFFFF"],
    32: ["#7C83F5", "#FFFFFF"],
    64: ["#6366F1", "#FFFFFF"],
    128: ["#8B5CF6", "#FFFFFF"],
    256: ["#A855F7", "#FFFFFF"],
    512: ["#D946EF", "#FFFFFF"],
    1024: ["#EC4899", "#FFFFFF"],
    2048: ["#F59E0B", "#FFFFFF"],
  };
  const [bg, fg] = map[v] ?? ["#EA580C", "#FFFFFF"];
  return { bg, fg };
}

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
interface Strings {
  score: string;
  best: string;
  start: string;
  newGame: string;
  over: (score: number) => string;
  won: string;
  keepGoing: string;
  hint: string;
  board: string;
}

const EN: Strings = {
  score: "Score",
  best: "Best",
  start: "Start",
  newGame: "New game",
  over: (s) => `No moves left · ${s} points — play again`,
  won: "You made 2048!",
  keepGoing: "Keep going",
  hint: "Use the arrow keys or swipe to slide all tiles. Two tiles with the same number merge into one. Plan a few moves ahead: keep your biggest tile in a corner and build towards it.",
  board: "Number board. Use the arrow keys to move the tiles.",
};

const RU: Strings = {
  score: "Счёт",
  best: "Рекорд",
  start: "Начать",
  newGame: "Новая игра",
  over: (s) => `Ходов больше нет · ${s} очк. — ещё раз`,
  won: "Вы собрали 2048!",
  keepGoing: "Играть дальше",
  hint: "Стрелками или свайпом сдвигайте все плитки разом. Две плитки с одинаковым числом сливаются в одну. Думайте на пару ходов вперёд: держите самую крупную плитку в углу и собирайте к ней.",
  board: "Поле с числами. Сдвигайте плитки стрелками.",
};

const UK: Strings = {
  score: "Рахунок",
  best: "Рекорд",
  start: "Почати",
  newGame: "Нова гра",
  over: (s) => `Ходів більше немає · ${s} оч. — ще раз`,
  won: "Ви зібрали 2048!",
  keepGoing: "Грати далі",
  hint: "Стрілками або свайпом зсувайте всі плитки разом. Дві плитки з однаковим числом зливаються в одну. Думайте на кілька ходів наперед: тримайте найбільшу плитку в куті й збирайте до неї.",
  board: "Поле з числами. Зсувайте плитки стрілками.",
};

const DE: Strings = {
  score: "Punkte",
  best: "Rekord",
  start: "Start",
  newGame: "Neues Spiel",
  over: (s) => `Keine Züge mehr · ${s} Punkte – noch einmal`,
  won: "Sie haben 2048 erreicht!",
  keepGoing: "Weiterspielen",
  hint: "Schieben Sie mit den Pfeiltasten oder per Wischen alle Kacheln. Zwei Kacheln mit derselben Zahl verschmelzen zu einer. Planen Sie ein paar Züge voraus: Halten Sie die größte Kachel in einer Ecke und bauen Sie auf sie zu.",
  board: "Zahlenfeld. Bewegen Sie die Kacheln mit den Pfeiltasten.",
};

const ES: Strings = {
  score: "Puntos",
  best: "Récord",
  start: "Empezar",
  newGame: "Nueva partida",
  over: (s) => `No quedan movimientos · ${s} puntos · otra vez`,
  won: "¡Llegaste a 2048!",
  keepGoing: "Seguir jugando",
  hint: "Desliza todas las fichas con las flechas o con el dedo. Dos fichas con el mismo número se fusionan en una. Piensa unas jugadas por adelantado: deja la ficha más grande en una esquina y construye hacia ella.",
  board: "Tablero de números. Mueve las fichas con las flechas.",
};

const PT: Strings = {
  score: "Pontos",
  best: "Recorde",
  start: "Começar",
  newGame: "Novo jogo",
  over: (s) => `Sem jogadas · ${s} pontos · de novo`,
  won: "Você chegou a 2048!",
  keepGoing: "Continuar jogando",
  hint: "Deslize todas as peças com as setas ou com o dedo. Duas peças com o mesmo número se juntam em uma. Pense algumas jogadas à frente: deixe a peça maior em um canto e construa em direção a ela.",
  board: "Tabuleiro de números. Mova as peças com as setas.",
};

const IT: Strings = {
  score: "Punti",
  best: "Record",
  start: "Inizia",
  newGame: "Nuova partita",
  over: (s) => `Nessuna mossa possibile · ${s} punti – ancora una volta`,
  won: "Hai raggiunto 2048!",
  keepGoing: "Continua a giocare",
  hint: "Sposta tutte le tessere con le frecce o con uno swipe. Due tessere con lo stesso numero si uniscono in una. Pensa qualche mossa avanti: tieni la tessera più grande in un angolo e costruisci verso di lei.",
  board: "Griglia di numeri. Sposta le tessere con le frecce.",
};

const FR: Strings = {
  score: "Points",
  best: "Record",
  start: "Commencer",
  newGame: "Nouvelle partie",
  over: (s) => `Plus aucun coup possible · ${s} points – encore une fois`,
  won: "Vous avez atteint 2048 !",
  keepGoing: "Continuer à jouer",
  hint: "Déplacez toutes les tuiles avec les flèches ou d'un glissement du doigt. Deux tuiles portant le même nombre fusionnent en une seule. Anticipez quelques coups : gardez la plus grande tuile dans un coin et construisez vers elle.",
  board: "Grille de nombres. Déplacez les tuiles avec les flèches.",
};

const PL: Strings = {
  score: "Punkty",
  best: "Rekord",
  start: "Start",
  newGame: "Nowa gra",
  over: (s) => `Brak ruchów · ${s} pkt – jeszcze raz`,
  won: "Masz 2048!",
  keepGoing: "Graj dalej",
  hint: "Przesuwaj wszystkie kafelki strzałkami albo przeciągnięciem palca. Dwa kafelki z tą samą liczbą łączą się w jeden. Myśl kilka ruchów do przodu: trzymaj największy kafelek w rogu i buduj w jego stronę.",
  board: "Plansza z liczbami. Przesuwaj kafelki strzałkami.",
};

const NL: Strings = {
  score: "Punten",
  best: "Record",
  start: "Start",
  newGame: "Nieuw spel",
  over: (s) => `Geen zetten meer · ${s} punten – nog een keer`,
  won: "Je hebt 2048!",
  keepGoing: "Verder spelen",
  hint: "Schuif alle tegels met de pijltjestoetsen of door te vegen. Twee tegels met hetzelfde getal smelten samen tot één. Denk een paar zetten vooruit: houd de grootste tegel in een hoek en bouw ernaartoe.",
  board: "Bord met getallen. Schuif de tegels met de pijltjestoetsen.",
};

const JA: Strings = {
  score: "スコア",
  best: "最高記録",
  start: "スタート",
  newGame: "新しいゲーム",
  over: (s) => `もう動かせません・${s}点 – もう一度`,
  won: "2048 達成！",
  keepGoing: "続ける",
  hint: "矢印キーかスワイプで、すべてのタイルを一度に動かします。同じ数字のタイルがぶつかると1枚に合体します。数手先を考えて、いちばん大きいタイルを角に置き、そこに向かって育てましょう。",
  board: "数字の盤面。矢印キーでタイルを動かします。",
};

const TR: Strings = {
  score: "Puan",
  best: "Rekor",
  start: "Başla",
  newGame: "Yeni oyun",
  over: (s) => `Hamle kalmadı · ${s} puan – tekrar dene`,
  won: "2048'e ulaştın!",
  keepGoing: "Devam et",
  hint: "Ok tuşlarıyla ya da kaydırarak tüm karoları birlikte hareket ettir. Aynı sayıdaki iki karo birleşip tek karo olur. Birkaç hamle ilerisini düşün: en büyük karoyu bir köşede tut ve oraya doğru büyüt.",
  board: "Sayı tahtası. Karoları ok tuşlarıyla hareket ettir.",
};

const CS: Strings = {
  score: "Body",
  best: "Rekord",
  start: "Start",
  newGame: "Nová hra",
  over: (s) => `Žádné další tahy · ${s} bodů – znovu`,
  won: "Máte 2048!",
  keepGoing: "Hrát dál",
  hint: "Šipkami nebo přejetím posunete všechny dlaždice najednou. Dvě dlaždice se stejným číslem se spojí v jednu. Myslete pár tahů dopředu: největší dlaždici držte v rohu a stavějte k ní.",
  board: "Hrací deska s čísly. Dlaždice posouvejte šipkami.",
};

const SV: Strings = {
  score: "Poäng",
  best: "Rekord",
  start: "Start",
  newGame: "Nytt spel",
  over: (s) => `Inga drag kvar · ${s} poäng – en gång till`,
  won: "Du nådde 2048!",
  keepGoing: "Spela vidare",
  hint: "Skjut alla brickor med piltangenterna eller genom att svepa. Två brickor med samma tal slås ihop till en. Tänk några drag framåt: håll den största brickan i ett hörn och bygg mot den.",
  board: "Spelplan med tal. Skjut brickorna med piltangenterna.",
};

const RO: Strings = {
  score: "Puncte",
  best: "Record",
  start: "Start",
  newGame: "Joc nou",
  over: (s) => `Nu mai sunt mutări · ${countRo(s, "punct", "puncte")} – încă o dată`,
  won: "Ați ajuns la 2048!",
  keepGoing: "Continuați",
  hint: "Mutați toate plăcuțele cu săgețile sau prin glisare. Două plăcuțe cu același număr se unesc într-una. Gândiți câteva mutări înainte: țineți plăcuța cea mai mare într-un colț și construiți spre ea.",
  board: "Tablă cu numere. Mutați plăcuțele cu săgețile.",
};

const HU: Strings = {
  score: "Pont",
  best: "Rekord",
  start: "Indítás",
  newGame: "Új játék",
  over: (s) => `Nincs több lépés · ${s} pont – még egyszer`,
  won: "Elérte a 2048-at!",
  keepGoing: "Tovább",
  hint: "Mozgassa az összes lapkát a nyilakkal vagy húzással. Két azonos számú lapka eggyé olvad össze. Gondolkodjon néhány lépéssel előre: tartsa a legnagyobb lapkát az egyik sarokban, és arra építsen.",
  board: "Számtábla. Mozgassa a lapkákat a nyilakkal.",
};

const EL: Strings = {
  score: "Πόντοι",
  best: "Ρεκόρ",
  start: "Έναρξη",
  newGame: "Νέο παιχνίδι",
  over: (s) => `Δεν υπάρχουν άλλες κινήσεις · ${s} πόντοι – ξανά`,
  won: "Φτάσατε το 2048!",
  keepGoing: "Συνέχεια",
  hint: "Μετακινήστε όλα τα πλακίδια με τα βελάκια ή με σύρσιμο. Δύο πλακίδια με τον ίδιο αριθμό ενώνονται σε ένα. Σκεφτείτε λίγες κινήσεις μπροστά: κρατήστε το μεγαλύτερο πλακίδιο σε μια γωνία και χτίστε γύρω του.",
  board: "Ταμπλό αριθμών. Μετακινήστε τα πλακίδια με τα βελάκια.",
};

const ID: Strings = {
  score: "Skor",
  best: "Rekor",
  start: "Mulai",
  newGame: "Game baru",
  over: (s) => `Tidak ada langkah lagi · ${s} poin – lagi`,
  won: "Anda mencapai 2048!",
  keepGoing: "Lanjut",
  hint: "Geser semua ubin dengan tombol panah atau usapan. Dua ubin dengan angka sama bergabung menjadi satu. Pikirkan beberapa langkah ke depan: simpan ubin terbesar di satu sudut dan bangun di sekitarnya.",
  board: "Papan angka. Geser ubin dengan tombol panah.",
};

const VI: Strings = {
  score: "Điểm",
  best: "Kỷ lục",
  start: "Bắt đầu",
  newGame: "Ván mới",
  over: (s) => `Hết nước đi · ${s} điểm – chơi lại`,
  won: "Bạn đã đạt 2048!",
  keepGoing: "Chơi tiếp",
  hint: "Trượt tất cả các ô bằng phím mũi tên hoặc vuốt. Hai ô cùng số gộp thành một. Hãy tính trước vài nước: giữ ô lớn nhất ở một góc và xây quanh nó.",
  board: "Bảng số. Trượt các ô bằng phím mũi tên.",
};

const DA: Strings = {
  score: "Point",
  best: "Rekord",
  start: "Start",
  newGame: "Nyt spil",
  over: (s) => `Ikke flere træk · ${s} point – en gang til`,
  won: "Du nåede 2048!",
  keepGoing: "Spil videre",
  hint: "Skub alle brikker med piletasterne eller ved at swipe. To brikker med samme tal smelter sammen til én. Tænk et par træk frem: hold den største brik i et hjørne, og byg op mod den.",
  board: "Spilleplade med tal. Skub brikkerne med piletasterne.",
};

const NB: Strings = {
  score: "Poeng",
  best: "Rekord",
  start: "Start",
  newGame: "Nytt spill",
  over: (s) => `Ingen flere trekk · ${s} poeng – én gang til`,
  won: "Du nådde 2048!",
  keepGoing: "Spill videre",
  hint: "Skyv alle brikkene med piltastene eller ved å sveipe. To brikker med samme tall smelter sammen til én. Tenk et par trekk frem: hold den største brikken i et hjørne og bygg opp mot den.",
  board: "Spillebrett med tall. Skyv brikkene med piltastene.",
};

const FI: Strings = {
  score: "Pisteet",
  best: "Ennätys",
  start: "Aloita",
  newGame: "Uusi peli",
  over: (s) => `Siirrot loppuivat · ${s} pistettä – uudelleen`,
  won: "Pääsit 2048:aan!",
  keepGoing: "Jatka peliä",
  hint: "Liu'uta kaikkia laattoja nuolinäppäimillä tai pyyhkäisemällä. Kaksi samaa lukua sulautuu yhdeksi. Mieti pari siirtoa eteenpäin: pidä suurin laatta nurkassa ja kasvata kohti sitä.",
  board: "Pelilauta, jossa on lukuja. Liu'uta laattoja nuolinäppäimillä.",
};

const SK: Strings = {
  score: "Body",
  best: "Rekord",
  start: "Štart",
  newGame: "Nová hra",
  over: (s) => `Žiadne ďalšie ťahy · ${s} bodov – znova`,
  won: "Máte 2048!",
  keepGoing: "Hrať ďalej",
  hint: "Šípkami alebo potiahnutím posuniete všetky dlaždice naraz. Dve dlaždice s rovnakým číslom sa spoja do jednej. Myslite pár ťahov dopredu: najväčšiu dlaždicu držte v rohu a stavajte k nej.",
  board: "Hracia doska s číslami. Dlaždice posúvajte šípkami.",
};

const HR: Strings = {
  score: "Bodovi",
  best: "Rekord",
  start: "Start",
  newGame: "Nova igra",
  over: (s) => `Nema više poteza · ${s} bodova – ponovno`,
  won: "Imate 2048!",
  keepGoing: "Igraj dalje",
  hint: "Strelicama ili povlačenjem pomičete sve pločice odjednom. Dvije pločice s istim brojem spajaju se u jednu. Mislite nekoliko poteza unaprijed: najveću pločicu držite u kutu i gradite prema njoj.",
  board: "Ploča s brojevima. Pločice pomičite strelicama.",
};
const BG: Strings = {
  score: "Точки",
  best: "Рекорд",
  start: "Старт",
  newGame: "Нова игра",
  over: (s) => `Няма повече ходове · ${s} точки – отново`,
  won: "Имате 2048!",
  keepGoing: "Играй нататък",
  hint: "Със стрелките или с плъзгане местите всички плочки наведнъж. Две плочки с едно и също число се сливат в една. Мислете няколко хода напред: дръжте най-голямата плочка в ъгъла и градете към нея.",
  board: "Поле с числа. Местете плочките със стрелките.",
};
const MK: Strings = {
  score: "Поени",
  best: "Рекорд",
  start: "Почни",
  newGame: "Нова игра",
  over: (s) => `Нема повеќе потези · ${s} поени – повторно`,
  won: "Стигнавте до 2048!",
  keepGoing: "Играј понатаму",
  hint: "Со стрелките или со повлекување ги поместувате сите плочки одеднаш. Две плочки со ист број се спојуваат во една. Размислувајте неколку потези однапред: држете ја најголемата плочка во аголот и градете кон неа.",
  board: "Табла со броеви. Поместувајте ги плочките со стрелките.",
};

const TG: Strings = {
  score: "Хол",
  best: "Рекорд",
  start: "Оғоз",
  newGame: "Бозии нав",
  over: (s) => `Гом дигар нест · ${s} хол — боз як бор`,
  won: "Шумо 2048 гирифтед!",
  keepGoing: "Бозиро идома додан",
  hint: "Бо тирчаҳо ё бо кашидани ангушт ҳамаи плиткаҳоро якбора ҳаракат медиҳед. Ду плиткаи дорои рақами якхела ба як плитка муттаҳид мешаванд. Чанд гом пешакӣ фикр кунед: плиткаи калонтаринро дар кунҷ нигоҳ доред ва ба сӯи он созед.",
  board: "Майдони рақамҳо. Плиткаҳоро бо тирчаҳо ҳаракат диҳед.",
};
const SR: Strings = {
  score: "Поени",
  best: "Рекорд",
  start: "Старт",
  newGame: "Нова игра",
  over: (s) => `Нема више потеза · ${s} поена – поново`,
  won: "Имате 2048!",
  keepGoing: "Играј даље",
  hint: "Стрелицама или превлачењем померате све плочице одједном. Две плочице са истим бројем спајају се у једну. Размишљајте неколико потеза унапред: држите највећу плочицу у углу и градите према њој.",
  board: "Поље са бројевима. Померајте плочице стрелицама.",
};
const SL: Strings = {
  score: "Točke",
  best: "Rekord",
  start: "Začni",
  newGame: "Nova igra",
  over: (s) => `Ni več potez · ${s} točk – znova`,
  won: "Imaš 2048!",
  keepGoing: "Igraj naprej",
  hint: "S puščicami ali potegom premakneš vse ploščice hkrati. Dve ploščici z enakim številom se združita v eno. Razmišljaj nekaj potez vnaprej: največjo ploščico drži v kotu in gradi proti njej.",
  board: "Polje s števili. Ploščice premikaj s puščicami.",
};
const LT: Strings = {
  score: "Taškai",
  best: "Rekordas",
  start: "Pradėti",
  newGame: "Naujas žaidimas",
  over: (s) => `Ėjimų nebėra · ${s} tšk. – dar kartą`,
  won: "Pasiekėte 2048!",
  keepGoing: "Žaisti toliau",
  hint: "Rodyklėmis arba perbraukimu pastumkite visas plyteles iš karto. Dvi plytelės su tuo pačiu skaičiumi susilieja į vieną. Galvokite keliais ėjimais į priekį: didžiausią plytelę laikykite kampe ir statykite link jos.",
  board: "Skaičių laukas. Plyteles stumkite rodyklėmis.",
};
const LV: Strings = {
  score: "Punkti",
  best: "Rekords",
  start: "Sākt",
  newGame: "Jauna spēle",
  over: (s) => `Gājienu vairs nav · ${s} p. – vēlreiz`,
  won: "Jūs sasniedzāt 2048!",
  keepGoing: "Spēlēt tālāk",
  hint: "Ar bultiņām vai vilkšanu pārbīdiet visas plāksnītes uzreiz. Divas plāksnītes ar vienādu skaitli saplūst vienā. Domājiet dažus gājienus uz priekšu: lielāko plāksnīti turiet stūrī un būvējiet uz to.",
  board: "Skaitļu laukums. Plāksnītes bīdiet ar bultiņām.",
};
const ET: Strings = {
  score: "Punktid",
  best: "Rekord",
  start: "Alusta",
  newGame: "Uus mäng",
  over: (s) => `Käike pole enam · ${s} p – uuesti`,
  won: "Jõudsid 2048-ni!",
  keepGoing: "Mängi edasi",
  hint: "Nooleklahvide või libistamisega lükkad kõik plaadid korraga. Kaks sama arvuga plaati sulanduvad üheks. Mõtle mõni käik ette: hoia suurimat plaati nurgas ja ehita selle juurde.",
  board: "Arvude laud. Lükka plaate nooleklahvidega.",
};
const MS: Strings = {
  score: "Mata",
  best: "Rekod",
  start: "Mula",
  newGame: "Permainan baharu",
  over: (s) => `Tiada langkah lagi · ${s} mata – lagi`,
  won: "Anda capai 2048!",
  keepGoing: "Teruskan bermain",
  hint: "Dengan kekunci anak panah atau leretan, anda menolak semua jubin serentak. Dua jubin dengan nombor yang sama bercantum menjadi satu. Fikir beberapa langkah ke depan: simpan jubin terbesar di sudut dan bina di sekelilingnya.",
  board: "Papan nombor. Tolak jubin dengan kekunci anak panah.",
};
// العربية (05.12.2026): «نقطة» — كلمة النتيجة في الألعاب؛ بعد الرقم صيغة مختصرة «${s} نقطة» مقبولة في الواجهات.
const AR: Strings = {
  score: "النقاط",
  best: "الأفضل",
  start: "ابدأ",
  newGame: "لعبة جديدة",
  over: (s) => `لا حركات متبقية · النتيجة ${s} — العب مجددًا`,
  won: "وصلت إلى 2048!",
  keepGoing: "تابع اللعب",
  hint: "بأسهم لوحة المفاتيح أو بالسحب تحرّك كل المربعات دفعة واحدة. يندمج مربعان يحملان الرقم نفسه في مربع واحد. خطّط لبضع حركات مقدمًا: أبقِ أكبر مربع في زاوية وابنِ حوله.",
  board: "لوحة الأرقام. حرّك المربعات بأسهم لوحة المفاتيح.",
};
const FIL: Strings = {
  score: "Puntos",
  best: "Rekord",
  start: "Simulan",
  newGame: "Bagong laro",
  over: (s) => `Wala nang galaw · ${s} puntos – ulit`,
  won: "Naabot mo ang 2048!",
  keepGoing: "Ituloy ang laro",
  hint: "Gamit ang arrow keys o swipe, sabay-sabay mong itinutulak ang lahat ng tile. Nagsasama sa isa ang dalawang tile na may parehong numero. Mag-isip ng ilang galaw nang maaga: itago ang pinakamalaking tile sa sulok at magtayo sa paligid nito.",
  board: "Board ng mga numero. Itulak ang mga tile gamit ang arrow keys.",
};

const CA: Strings = {
  score: "Punts",
  best: "Rècord",
  start: "Comença",
  newGame: "Partida nova",
  over: (s) => `No queden moviments · ${s} punts – un altre cop`,
  won: "Has arribat a 2048!",
  keepGoing: "Continua jugant",
  hint: "Amb les fletxes o lliscant el dit, empenys totes les fitxes alhora. Dues fitxes amb el mateix número es fusionen en una. Pensa uns quants moviments per endavant: deixa la fitxa més gran en un racó i construeix al seu voltant.",
  board: "Tauler de números. Mou les fitxes amb les fletxes.",
};

const HE: Strings = {
  score: "נקודות",
  best: "שיא",
  start: "התחלה",
  newGame: "משחק חדש",
  over: (s) => `אין יותר מהלכים · ${s} נקודות – שוב`,
  won: "הגעת ל-2048!",
  keepGoing: "להמשיך לשחק",
  hint: "בעזרת החצים או בהחלקה דוחפים את כל האריחים בבת אחת. שני אריחים עם אותו מספר מתמזגים לאחד. כדאי לחשוב כמה מהלכים קדימה: להשאיר את האריח הגדול ביותר בפינה ולבנות סביבו.",
  board: "לוח מספרים. מזיזים את האריחים בעזרת החצים.",
};

const FA: Strings = {
  score: "امتیاز",
  best: "رکورد",
  start: "شروع",
  newGame: "بازی جدید",
  over: (s) => `حرکتی نمانده · ${s} امتیاز – دوباره`,
  won: "به 2048 رسیدید!",
  keepGoing: "ادامه‌ی بازی",
  hint: "با کلیدهای جهت‌نما یا کشیدن انگشت، همه‌ی کاشی‌ها را با هم هل می‌دهید. دو کاشی با عدد یکسان در هم ادغام می‌شوند. چند حرکت جلوتر را ببینید: بزرگ‌ترین کاشی را در گوشه نگه دارید و دور آن بسازید.",
  board: "صفحه‌ی اعداد. کاشی‌ها را با کلیدهای جهت‌نما حرکت دهید.",
};

const UR: Strings = {
  score: "اسکور",
  best: "ریکارڈ",
  start: "شروع کریں",
  newGame: "نیا گیم",
  over: (s) => `کوئی چال باقی نہیں · ${s} پوائنٹ – دوبارہ`,
  won: "2048 بن گیا!",
  keepGoing: "کھیل جاری رکھیں",
  hint: "تیر والی کیز یا انگلی سرکا کر تمام ٹائلیں ایک ساتھ دھکیلیں۔ ایک جیسے نمبر والی دو ٹائلیں مل کر ایک ہو جاتی ہیں۔ چند چالیں آگے سوچیں: سب سے بڑی ٹائل کونے میں رکھیں اور اس کے گرد بنائیں۔",
  board: "نمبروں کا بورڈ۔ ٹائلیں تیر والی کیز سے چلائیں۔",
};

const HI: Strings = {
  score: "स्कोर",
  best: "रिकॉर्ड",
  start: "शुरू करें",
  newGame: "नया गेम",
  over: (s) => `कोई चाल नहीं बची · ${s} पॉइंट – फिर से`,
  won: "2048 बन गया!",
  keepGoing: "खेलना जारी रखें",
  hint: "तीर वाली कुंजियों या उँगली खिसकाकर सभी टाइलें एक साथ धकेलें। एक जैसे नंबर वाली दो टाइलें मिलकर एक हो जाती हैं। कुछ चालें आगे सोचें: सबसे बड़ी टाइल कोने में रखें और उसके आसपास बनाएँ।",
  board: "नंबरों का बोर्ड। टाइलें तीर वाली कुंजियों से चलाएँ।",
};

const MR: Strings = {
  score: "स्कोअर",
  best: "विक्रम",
  start: "सुरू करा",
  newGame: "नवीन गेम",
  over: (s) => `एकही चाल उरली नाही · ${s} गुण – पुन्हा`,
  won: "2048 झाले!",
  keepGoing: "खेळ सुरू ठेवा",
  hint: "बाणांच्या कळा किंवा बोट सरकवून सर्व टाइल्स एकत्र ढकला. सारख्या अंकाच्या दोन टाइल्स मिळून एक होतात. काही चाली पुढचा विचार करा: सर्वात मोठी टाइल कोपऱ्यात ठेवा आणि तिच्याभोवती रचना करा.",
  board: "अंकांचा बोर्ड. टाइल्स बाणांच्या कळांनी हलवा.",
};

const NE: Strings = {
  score: "स्कोर",
  best: "रेकर्ड",
  start: "सुरु गर्नुहोस्",
  newGame: "नयाँ गेम",
  over: (s) => `कुनै चाल बाँकी छैन · ${s} अङ्क – फेरि`,
  won: "2048 बन्यो!",
  keepGoing: "खेल जारी राख्नुहोस्",
  hint: "तीरका कुञ्जी वा औँला सारेर सबै टाइल एकैसाथ धकेल्नुहोस्। उस्तै अङ्कका दुई टाइल मिलेर एउटा हुन्छन्। केही चाल अगाडि सोच्नुहोस्: सबैभन्दा ठूलो टाइल कुनामा राख्नुहोस् र त्यसको वरिपरि बनाउनुहोस्।",
  board: "अङ्कको बोर्ड। टाइलहरू तीरका कुञ्जीले सार्नुहोस्।",
};

const BN: Strings = {
  score: "স্কোর",
  best: "রেকর্ড",
  start: "শুরু করুন",
  newGame: "নতুন গেম",
  over: (s) => `আর কোনো চাল নেই · ${s} পয়েন্ট – আবার`,
  won: "2048 হয়ে গেছে!",
  keepGoing: "খেলা চালিয়ে যান",
  hint: "তীর কি বা আঙুল সরিয়ে সব টাইল একসঙ্গে ঠেলুন। একই সংখ্যার দুটি টাইল মিলে একটি হয়। কয়েক চাল আগে ভাবুন: সবচেয়ে বড় টাইলটি কোণে রাখুন আর তার চারপাশে গড়ুন।",
  board: "সংখ্যার বোর্ড। টাইল তীর কি দিয়ে সরান।",
};

const TA: Strings = {
  score: "புள்ளிகள்",
  best: "சாதனை",
  start: "தொடங்கு",
  newGame: "புதிய விளையாட்டு",
  over: (s) => `நகர்வுகள் இல்லை · ${s} புள்ளிகள் – மீண்டும்`,
  won: "2048 கிடைத்தது!",
  keepGoing: "தொடர்ந்து விளையாடு",
  hint: "அம்புக்குறி விசைகளாலோ விரலை நகர்த்தியோ எல்லா ஓடுகளையும் ஒன்றாகத் தள்ளுங்கள். ஒரே எண்ணுள்ள இரண்டு ஓடுகள் ஒன்றாக இணையும். சில நகர்வுகள் முன்னதாகச் சிந்தியுங்கள்: மிகப் பெரிய ஓட்டை ஒரு மூலையில் வைத்து அதைச் சுற்றிக் கட்டுங்கள்.",
  board: "எண் பலகை. ஓடுகளை அம்புக்குறி விசைகளால் நகர்த்துங்கள்.",
};

const TE: Strings = {
  score: "పాయింట్లు",
  best: "రికార్డు",
  start: "ప్రారంభించు",
  newGame: "కొత్త ఆట",
  over: (s) => `కదలికలు లేవు · ${s} పాయింట్లు – మళ్లీ`,
  won: "2048 వచ్చింది!",
  keepGoing: "ఆట కొనసాగించు",
  hint: "బాణం కీలతో లేదా వేలితో స్వైప్ చేసి అన్ని పలకలను ఒకేసారి జరపండి. ఒకే సంఖ్య ఉన్న రెండు పలకలు కలిసిపోతాయి. కొన్ని కదలికలు ముందుగానే ఆలోచించండి: పెద్ద పలకను ఒక మూలలో ఉంచి దాని చుట్టూ కట్టండి.",
  board: "సంఖ్యల బోర్డు. పలకలను బాణం కీలతో జరపండి.",
};

const GU: Strings = {
  score: "પૉઇન્ટ",
  best: "રેકોર્ડ",
  start: "શરૂ કરો",
  newGame: "નવી રમત",
  over: (s) => `હવે ચાલ નથી · ${s} પૉઇન્ટ – ફરીથી`,
  won: "2048 મળી ગયું!",
  keepGoing: "રમત ચાલુ રાખો",
  hint: "તીરની કી અથવા આંગળીના સ્વાઇપથી બધી ટાઇલ એકસાથે ખસેડો. એક જ સંખ્યાવાળી બે ટાઇલ જોડાઈ જાય છે. થોડી ચાલ આગળનું વિચારો: સૌથી મોટી ટાઇલ એક ખૂણામાં રાખો અને તેની આસપાસ બાંધો.",
  board: "સંખ્યાઓનું બોર્ડ. ટાઇલ તીરની કીથી ખસેડો.",
};

const KN: Strings = {
  score: "ಅಂಕಗಳು",
  best: "ದಾಖಲೆ",
  start: "ಪ್ರಾರಂಭಿಸಿ",
  newGame: "ಹೊಸ ಆಟ",
  over: (s) => `ಇನ್ನು ನಡೆಗಳಿಲ್ಲ · ${s} ಅಂಕಗಳು – ಮತ್ತೊಮ್ಮೆ`,
  won: "2048 ಸಿಕ್ಕಿತು!",
  keepGoing: "ಆಟ ಮುಂದುವರಿಸಿ",
  hint: "ಬಾಣದ ಕೀಲಿಗಳು ಅಥವಾ ಬೆರಳಿನ ಸ್ವೈಪ್‌ನಿಂದ ಎಲ್ಲ ಟೈಲ್‌ಗಳನ್ನು ಒಟ್ಟಿಗೆ ಸರಿಸಿ. ಒಂದೇ ಸಂಖ್ಯೆಯ ಎರಡು ಟೈಲ್‌ಗಳು ಸೇರಿಕೊಳ್ಳುತ್ತವೆ. ಕೆಲವು ನಡೆ ಮುಂದೆ ಯೋಚಿಸಿ: ದೊಡ್ಡ ಟೈಲ್ ಅನ್ನು ಒಂದು ಮೂಲೆಯಲ್ಲಿಟ್ಟು ಅದರ ಸುತ್ತ ಕಟ್ಟಿ.",
  board: "ಸಂಖ್ಯೆಗಳ ಬೋರ್ಡ್. ಟೈಲ್‌ಗಳನ್ನು ಬಾಣದ ಕೀಲಿಗಳಿಂದ ಸರಿಸಿ.",
};
const MY: Strings = {
  score: "ရမှတ်",
  best: "အကောင်းဆုံး",
  start: "စတင်ရန်",
  newGame: "ဂိမ်းအသစ်",
  over: (s) => `ရွှေ့စရာ မရှိတော့ပါ · ${s} မှတ် – ထပ်ကစားရန်`,
  won: "2048 ရပါပြီ!",
  keepGoing: "ဆက်ကစားရန်",
  hint: "မြှားခလုတ်တွေ ဒါမှမဟုတ် လက်ချောင်းပွတ်ဆွဲပြီး အကွက်အားလုံးကို တပြိုင်နက် ရွှေ့ပါ။ ဂဏန်းတူ အကွက်နှစ်ခု ပေါင်းသွားပါတယ်။ ရှေ့ ရွှေ့ကွက် အနည်းငယ်ကို ကြိုတွေးပါ: အကြီးဆုံး အကွက်ကို ထောင့်တစ်ထောင့်မှာ ထားပြီး အဲဒီအနားမှာ တည်ဆောက်ပါ။",
  board: "ဂဏန်းဘုတ်။ အကွက်တွေကို မြှားခလုတ်နဲ့ ရွှေ့ပါ။",
};

const ML: Strings = {
  score: "സ്കോർ",
  best: "റെക്കോർഡ്",
  start: "ആരംഭിക്കുക",
  newGame: "പുതിയ ഗെയിം",
  over: (s) => `ഇനി നീക്കങ്ങളില്ല · ${s} പോയിന്റ് – വീണ്ടും കളിക്കുക`,
  won: "2048 കിട്ടി!",
  keepGoing: "കളി തുടരുക",
  hint: "ആരോ കീകൾ കൊണ്ടോ വിരൽ സ്വൈപ്പ് ചെയ്തോ എല്ലാ ടൈലുകളും ഒരുമിച്ച് നീക്കുക. ഒരേ സംഖ്യയുള്ള രണ്ട് ടൈലുകൾ ഒന്നായി ചേരും. കുറച്ച് നീക്കങ്ങൾ മുന്നിൽ കണ്ട് കളിക്കുക: വലിയ ടൈൽ ഒരു മൂലയിൽ വച്ച് അതിനു ചുറ്റും പണിയുക.",
  board: "സംഖ്യകളുടെ ബോർഡ്. ടൈലുകൾ ആരോ കീകൾ കൊണ്ട് നീക്കുക.",
};

// ไทย (th.brainura.app), 17.12.2026
const TH: Strings = {
  score: "คะแนน",
  best: "ดีที่สุด",
  start: "เริ่ม",
  newGame: "เกมใหม่",
  over: (s) => `ไม่มีทางเดินแล้ว · ${s} คะแนน — เล่นอีกครั้ง`,
  won: "คุณทำได้ 2048 แล้ว!",
  keepGoing: "เล่นต่อ",
  hint: "กดปุ่มลูกศรหรือปัดหน้าจอเพื่อเลื่อนแผ่นป้ายทั้งหมด แผ่นป้ายสองแผ่นที่มีเลขเท่ากันจะรวมเป็นแผ่นเดียว คิดล่วงหน้าสักสองสามตา: เก็บแผ่นที่ใหญ่ที่สุดไว้ที่มุม แล้วต่อเลขเข้าหามัน",
  board: "กระดานตัวเลข ใช้ปุ่มลูกศรเพื่อเลื่อนแผ่นป้าย",
};

// 한국어 (ko.brainura.app), 17.12.2026
const KO: Strings = {
  score: "점수",
  best: "최고",
  start: "시작",
  newGame: "새 게임",
  over: (s) => `더 이상 움직일 수 없어요 · ${s}점 — 다시 하기`,
  won: "2048을 만들었어요!",
  keepGoing: "계속하기",
  hint: "방향키를 누르거나 화면을 밀어서 모든 타일을 한쪽으로 움직여요. 같은 숫자 두 개가 부딪히면 하나로 합쳐져요. 몇 수 앞을 생각하세요: 가장 큰 타일을 한 모서리에 두고 그쪽으로 쌓아 가면 좋아요.",
  board: "숫자 판. 방향키로 타일을 움직여요.",
};

const PA: Strings = {
  score: "ਸਕੋਰ",
  best: "ਰਿਕਾਰਡ",
  start: "ਸ਼ੁਰੂ ਕਰੋ",
  newGame: "ਨਵੀਂ ਗੇਮ",
  over: (s) => `ਹੋਰ ਚਾਲਾਂ ਨਹੀਂ · ${s} ਅੰਕ – ਦੁਬਾਰਾ ਖੇਡੋ`,
  won: "2048 ਬਣ ਗਿਆ!",
  keepGoing: "ਖੇਡ ਜਾਰੀ ਰੱਖੋ",
  hint: "ਤੀਰ ਵਾਲੀਆਂ ਕੁੰਜੀਆਂ ਜਾਂ ਉਂਗਲ ਨਾਲ ਸਵਾਈਪ ਕਰਕੇ ਸਾਰੀਆਂ ਟਾਈਲਾਂ ਇਕੱਠੀਆਂ ਖਿਸਕਾਓ। ਇੱਕੋ ਅੰਕ ਵਾਲੀਆਂ ਦੋ ਟਾਈਲਾਂ ਜੁੜ ਕੇ ਇੱਕ ਬਣ ਜਾਂਦੀਆਂ ਹਨ। ਕੁਝ ਚਾਲਾਂ ਅੱਗੇ ਸੋਚੋ: ਵੱਡੀ ਟਾਈਲ ਇੱਕ ਕੋਨੇ ਵਿੱਚ ਰੱਖੋ ਅਤੇ ਉਸ ਦੇ ਦੁਆਲੇ ਬਣਾਓ।",
  board: "ਅੰਕਾਂ ਦਾ ਬੋਰਡ। ਟਾਈਲਾਂ ਤੀਰ ਵਾਲੀਆਂ ਕੁੰਜੀਆਂ ਨਾਲ ਖਿਸਕਾਓ।",
};

const KM: Strings = {
  score: "ពិន្ទុ",
  best: "កំណត់ត្រា",
  start: "ចាប់ផ្ដើម",
  newGame: "ហ្គេមថ្មី",
  over: (s) => `គ្មានជំហានទៀតទេ · ${s} ពិន្ទុ – លេងម្ដងទៀត`,
  won: "បាន 2048 ហើយ!",
  keepGoing: "លេងបន្ត",
  hint: "រំកិលក្រឡាទាំងអស់ព្រមគ្នាដោយគ្រាប់ចុចព្រួញ ឬអូសម្រាមដៃ។ ក្រឡាពីរដែលមានលេខដូចគ្នាផ្គុំចូលគ្នា។ គិតទុកមុនពីរបីជំហាន៖ ទុកក្រឡាធំបំផុតនៅជ្រុងមួយ ហើយសង់ជុំវិញវា។",
  board: "ក្ដារលេខ។ រំកិលក្រឡាដោយគ្រាប់ចុចព្រួញ។",
};

const KY: Strings = {
  score: "Упай",
  best: "Рекорд",
  start: "Баштоо",
  newGame: "Жаңы оюн",
  over: (s) => `Жүрүш калган жок · ${s} упай — кайра`,
  won: "2048 чогулду!",
  keepGoing: "Андан ары ойноо",
  hint: "Жебелер же сүрүү менен бардык плиткаларды бир убакта жылдырасыз. Бирдей сандагы эки плитка бирге кошулат. Бир нече жүрүш алдыга ойлонуңуз: эң чоң плитканы бурчта кармап, ага карай чогултуңуз.",
  board: "Сандар талаасы. Плиткаларды жебелер менен жылдырыңыз.",
};

const AZ: Strings = {
  score: "Xal",
  best: "Rekord",
  start: "Başla",
  newGame: "Yeni oyun",
  over: (s) => `Gediş qalmadı · ${s} xal — yenidən cəhd edin`,
  won: "2048 alındı!",
  keepGoing: "Davam et",
  hint: "Ox düymələri ilə və ya barmağınızı sürüşdürərək bütün kafelləri birlikdə hərəkət etdirin. Eyni rəqəmli iki kafel birləşib bir kafel olur. Bir neçə gediş qabağı düşünün: ən böyük kafeli bir küncdə saxlayın və onu orada böyüdün.",
  board: "Rəqəmlər lövhəsi. Kafelləri ox düymələri ilə hərəkət etdirin.",
};

const BE: Strings = {
  score: "Балы",
  best: "Рэкорд",
  start: "Старт",
  newGame: "Новая гульня",
  over: (s) => `Хадоў больш няма · ${s} балаў — яшчэ раз`,
  won: "У цябе 2048!",
  keepGoing: "Гуляць далей",
  hint: "Стрэлкамі або свайпам ты зрушваеш усе пліткі адразу. Дзве пліткі з аднолькавым лікам зліваюцца ў адну. Думай на некалькі хадоў наперад: трымай найбольшую плітку ў куце і будуй вакол яе.",
  board: "Поле з лікамі. Рухай пліткі стрэлкамі.",
};
const UZ: Strings = {
  score: "Ball",
  best: "Rekord",
  start: "Boshlash",
  newGame: "Yangi o‘yin",
  over: (s) => `Yurish qolmadi · ${s} ball – yana urinib ko‘ring`,
  won: "Siz 2048 ga yetdingiz!",
  keepGoing: "Davom etish",
  hint: "Strelka tugmalari yoki barmoq bilan surib, barcha plitkalarni birga siljiting. Bir xil sonli ikki plitka bitta bo‘lib qo‘shiladi. Bir necha yurish oldinni o‘ylang: eng katta plitkani burchakda ushlab, atrofini o‘sha tomonga qarab quring.",
  board: "Sonlar maydoni. Plitkalarni strelka tugmalari bilan siljiting.",
};

const KK: Strings = {
  score: "Ұпай",
  best: "Рекорд",
  start: "Бастау",
  newGame: "Жаңа ойын",
  over: (s) => `Жүріс қалмады · ${s} ұпай — қайтадан`,
  won: "2048 жиналды!",
  keepGoing: "Ойынды жалғастыру",
  hint: "Көрсеткі пернелермен немесе саусақпен сырғытып барлық тақташаны бірден жылжытасыз. Бірдей сандары бар екі тақташа біреуге бірігеді. Бірнеше жүріс алға ойлаңыз: ең үлкен тақташаны бұрышта ұстап, соған қарай жинаңыз.",
  board: "Сандар алаңы. Тақташаларды көрсеткі пернелермен жылжытыңыз.",
};

// 繁體中文（zh.brainura.app，2026-12-17）
const ZH: Strings = {
  score: "分數",
  best: "最佳",
  start: "開始",
  newGame: "新遊戲",
  over: (s) => `無路可走了 · ${s} 分，再玩一次`,
  won: "你合成了 2048！",
  keepGoing: "繼續玩",
  hint: "用方向鍵或滑動螢幕，讓所有方塊往同一個方向移動。兩個相同數字的方塊相撞會合併成一個。多想幾步：把最大的方塊放在角落，往那裡堆。",
  board: "數字棋盤。用方向鍵移動方塊。",
};

// 简体中文（zhs.brainura.app，2026-12-17）
const ZHS: Strings = {
  score: "分数",
  best: "最佳",
  start: "开始",
  newGame: "新游戏",
  over: (s) => `无路可走了 · ${s} 分，再玩一次`,
  won: "你合成了 2048！",
  keepGoing: "继续玩",
  hint: "用方向键或滑动屏幕，让所有方块往同一个方向移动。两个相同数字的方块相撞会合并成一个。多想几步：把最大的方块放在角落，往那里堆。",
  board: "数字棋盘。用方向键移动方块。",
};

const IS: Strings = {
  score: "Stig",
  best: "Met",
  start: "Byrja",
  newGame: "Nýr leikur",
  over: (s) => `Engir leikir eftir · ${s} stig – aftur`,
  won: "Þú náðir 2048!",
  keepGoing: "Halda áfram",
  hint: "Ýttu öllum kubbunum með örvatökkunum eða með því að strjúka. Tveir kubbar með sömu tölu renna saman í einn. Hugsaðu nokkra leiki fram í tímann: haltu stærsta kubbnum í einu horni og byggðu upp að honum.",
  board: "Leikborð með tölum. Ýttu kubbunum með örvatökkunum.",
};

const HY: Strings = {
  score: "Միավորներ",
  best: "Ռեկորդ",
  start: "Սկսել",
  newGame: "Նոր խաղ",
  over: (s) => `Քայլեր չմնացին · ${s} միավոր. փորձեք նորից`,
  won: "2048-ը ստացվեց։",
  keepGoing: "Շարունակել",
  hint: "Սլաքներով կամ մատը սահեցնելով միասին շարժեք բոլոր սալիկները։ Նույն թվով երկու սալիկը միանում և դառնում է մեկ սալիկ։ Մտածեք մի քանի քայլ առաջ. ամենամեծ սալիկը պահեք մեկ անկյունում և մեծացրեք այն այնտեղ։",
  board: "Թվերի տախտակ։ Սալիկները շարժեք սլաքներով։",
};

const KA: Strings = {
  score: "ქულა",
  best: "რეკორდი",
  start: "დაწყება",
  newGame: "ახალი თამაში",
  over: (s) => `სვლები აღარ დარჩა · ${s} ქულა — სცადეთ თავიდან`,
  won: "2048 გამოვიდა!",
  keepGoing: "გაგრძელება",
  hint: "ისრებით ან თითის გასრიალებით ყველა ფილა ერთად გადააადგილეთ. ერთი და იმავე რიცხვის ორი ფილა ერთდება და ერთ ფილად იქცევა. იფიქრეთ რამდენიმე სვლით წინ: ყველაზე დიდი ფილა ერთ კუთხეში შეინახეთ და იქ გაზარდეთ.",
  board: "რიცხვების დაფა. ფილები ისრებით გადააადგილეთ.",
};

const SW: Strings = {
  score: "Alama",
  best: "Rekodi",
  start: "Anza",
  newGame: "Mchezo mpya",
  over: (s) => `Hakuna hatua zaidi · alama ${s} — jaribu tena`,
  won: "Umepata 2048!",
  keepGoing: "Endelea",
  hint: "Sogeza vigae vyote kwa pamoja kwa vitufe vya mishale au kwa kutelezesha kidole. Vigae viwili vyenye namba moja vinaungana na kuwa kigae kimoja. Fikiri hatua kadhaa mbele: weka kigae kikubwa zaidi kwenye kona moja na ukikuze pale.",
  board: "Ubao wa namba. Sogeza vigae kwa vitufe vya mishale.",
};

const SQ: Strings = {
  score: "Pikë",
  best: "Rekordi",
  start: "Fillo",
  newGame: "Lojë e re",
  over: (s) => `Nuk ka më lëvizje · ${s} pikë — provoni përsëri`,
  won: "Arritët 2048!",
  keepGoing: "Vazhdo",
  hint: "Me tastet e shigjetave ose duke rrëshqitur gishtin lëvizni të gjitha pllakat njëherësh. Dy pllaka me të njëjtin numër bashkohen në një. Mendoni disa lëvizje përpara: mbajeni pllakën më të madhe në një qoshe dhe rriteni aty.",
  board: "Tabela e numrave. Lëvizni pllakat me tastet e shigjetave.",
};

const AF: Strings = {
  score: "Punte",
  best: "Rekord",
  start: "Begin",
  newGame: "Nuwe spel",
  over: (s) => `Geen skuiwe meer nie · ${s} punte – speel weer`,
  won: "Jy het 2048 bereik!",
  keepGoing: "Speel verder",
  hint: "Skuif al die teëls met die pyltjiesleutels of deur te swiep. Twee teëls met dieselfde getal smelt saam tot een. Dink 'n paar skuiwe vooruit: hou die grootste teël in een hoek en bou daarnatoe op.",
  board: "Speelbord met getalle. Skuif die teëls met die pyltjiesleutels.",
};
const GL: Strings = {
  score: "Puntos",
  best: "Marca",
  start: "Comezar",
  newGame: "Partida nova",
  over: (s) => `Non quedan movementos · ${s} puntos – outra vez`,
  won: "Chegaches a 2048!",
  keepGoing: "Seguir xogando",
  hint: "Coas frechas ou pasando o dedo, empurras todas as fichas á vez. Dúas fichas co mesmo número xúntanse nunha. Pensa varios movementos por diante: deixa a ficha máis alta nunha esquina e constrúe arredor dela.",
  board: "Taboleiro de números. Move as fichas coas frechas.",
};

const MN: Strings = {
  score: "Оноо",
  best: "Дээд амжилт",
  start: "Эхлэх",
  newGame: "Шинэ тоглоом",
  over: (s) => `Нүүдэл дууслаа · ${s} оноо — дахин`,
  won: "2048 бүрдлээ!",
  keepGoing: "Цааш тоглох",
  hint: "Сум эсвэл шудрах хөдөлгөөнөөр бүх хавтанг нэгэн зэрэг хөдөлгөнө. Ижил тоотой хоёр хавтан нийлж нэг болно. Хэдэн нүүдэл урьдчилан бодоорой: хамгийн том хавтанг буланд байлгаж, тийш нь цуглуулаарай.",
  board: "Тооны талбар. Хавтангуудыг сумаар хөдөлгөнө үү.",
};

const EU: Strings = {
  score: "Puntuak",
  best: "Marka",
  start: "Hasi",
  newGame: "Joko berria",
  over: (s) => `Ez dago mugimendu gehiago · puntuak: ${s} – jokatu berriro`,
  won: "2048ra iritsi zara!",
  keepGoing: "Jarraitu jokatzen",
  hint: "Mugitu fitxa guztiak gezi-teklekin edo hatza irristatuz. Zenbaki bera duten bi fitxak bat egiten dute. Pentsatu mugimendu batzuk aurretik: eduki fitxarik handiena izkina batean eta eraiki harantz.",
  board: "Zenbakien taula. Mugitu fitxak gezi-teklekin.",
};

const SI: Strings = {
  score: "ලකුණු",
  best: "හොඳම",
  start: "අරඹන්න",
  newGame: "නව ක්‍රීඩාවක්",
  over: (s) => `තවත් පියවර නැත · ලකුණු ${s} – නැවත ක්‍රීඩා කරන්න`,
  won: "ඔබ 2048 වෙත ළඟා විය!",
  keepGoing: "දිගටම ක්‍රීඩා කරන්න",
  hint: "ඊතල යතුරුවලින් හෝ ඇඟිල්ලෙන් අදිමින් සියලු කැට එකවර තල්ලු කරන්න. එකම අංකය ඇති කැට දෙකක් එකක් බවට එකතු වේ. පියවර කිහිපයක් ඉදිරියට සිතන්න: විශාලතම කැටය මුල්ලක තබා, එය වටා ගොඩනඟන්න.",
  board: "අංක පුවරුව. කැට ගෙනයාමට ඊතල යතුරු භාවිත කරන්න.",
};

const AM: Strings = {
  score: "ነጥብ",
  best: "ክብረ ወሰን",
  start: "ይጀምሩ",
  newGame: "አዲስ ጨዋታ",
  over: (s) => `ሌላ እንቅስቃሴ የለም · ${s} ነጥብ – እንደገና ይጫወቱ`,
  won: "2048 ደርሰዋል!",
  keepGoing: "ይቀጥሉ",
  hint: "ሁሉንም ሰቆች በቀስት ቁልፎች ወይም ጣትዎን በማንሸራተት ያንቀሳቅሱ። ተመሳሳይ ቁጥር ያላቸው ሁለት ሰቆች ወደ አንድ ይዋሃዳሉ። ጥቂት እንቅስቃሴዎችን አስቀድመው ያስቡ፦ ትልቁን ሰቅ በአንድ ጥግ ያቆዩ እና ወደዚያው ይገንቡ።",
  board: "የቁጥር ሰቆች ሰሌዳ። ሰቆቹን በቀስት ቁልፎች ያንቀሳቅሱ።",
};

const ZU: Strings = {
  score: "Amaphuzu",
  best: "Irekhodi",
  start: "Qala",
  newGame: "Umdlalo omusha",
  over: (s) => `Awusekho umnyakazo · amaphuzu: ${s} — zama futhi`,
  won: "Ufike ku-2048!",
  keepGoing: "Qhubeka udlale",
  hint: "Hambisa wonke amathayela kanyekanye ngezinkinobho zemicibisholo noma ngokuswayipha. Amathayela amabili anenombolo efanayo ahlangana abe yithayela elilodwa. Cabanga ngaphambili: gcina ithayela elikhulu kunawo wonke ekhoneni bese wakha kulo.",
  board: "Ibhodi lezinombolo. Hambisa amathayela ngezinkinobho zemicibisholo.",
};

// ລາວ (27.12.2026): плитка — «ແຜ່ນຕົວເລກ», кратко «ແຜ່ນ».
const LO: Strings = {
  score: "ຄະແນນ",
  best: "ດີທີ່ສຸດ",
  start: "ເລີ່ມ",
  newGame: "ເກມໃໝ່",
  over: (s) => `ບໍ່ມີທາງໄປແລ້ວ · ${s} ຄະແນນ — ຫຼິ້ນອີກຄັ້ງ`,
  won: "ທ່ານເຮັດໄດ້ 2048 ແລ້ວ!",
  keepGoing: "ຫຼິ້ນຕໍ່",
  hint: "ກົດປຸ່ມລູກສອນ ຫຼື ປັດໜ້າຈໍເພື່ອເລື່ອນແຜ່ນທັງໝົດ. ສອງແຜ່ນທີ່ມີເລກເທົ່າກັນຈະລວມເປັນແຜ່ນດຽວ. ຄິດລ່ວງໜ້າສອງສາມຕາ: ເກັບແຜ່ນໃຫຍ່ທີ່ສຸດໄວ້ມຸມ ແລ້ວຕໍ່ເລກເຂົ້າຫາມັນ.",
  board: "ກະດານຕົວເລກ. ໃຊ້ປຸ່ມລູກສອນເພື່ອເລື່ອນແຜ່ນ.",
};

const RM: Strings = {
  score: "Puncts",
  best: "Record",
  start: "Cumenzar",
  newGame: "Nov gieu",
  over: (s) => `Nagins tratgs pli · ${s} puncts – anc ina giada`,
  won: "Ti has cuntanschì 2048!",
  keepGoing: "Giugar vinavant",
  hint: "Stumpla tut las plattinas cun las tastas da frizza u cun il det. Duas plattinas cun il medem dumber s'uneschan. Pensa intgins tratgs ordavant: tegna la plattina la pli gronda en in chantun.",
  board: "Champ da gieu cun dumbers. Stumpla las plattinas cun las tastas da frizza.",
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

const KEYS: Record<string, Dir> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "up",
  ArrowDown: "down",
  a: "left",
  d: "right",
  w: "up",
  s: "down",
};

export function MergeNumbersGame({ lang = "en" }: { lang?: Locale }) {
  const tx = STRINGS[lang];
  const [board, setBoard] = useState<Board>(empty);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [phase, setPhase] = useState<"idle" | "play" | "won" | "over">("idle");
  const [wonShown, setWonShown] = useState(false);
  const [fresh, setFresh] = useState<number>(-1);
  const boardRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => setBest(loadBest("merge-numbers")), []);

  const start = () => {
    const b = spawn(spawn(empty()));
    setBoard(b);
    setScore(0);
    setPhase("play");
    setWonShown(false);
    setFresh(-1);
    boardRef.current?.focus();
  };

  const play = (dir: Dir) => {
    if (phase !== "play") return;
    const r = move(board, dir);
    if (!r.moved) return;
    const next = spawn(r.board);
    setFresh(next.findIndex((v, i) => v !== r.board[i]));
    const total = score + r.gained;
    setBoard(next);
    setScore(total);
    if (!wonShown && next.some((v) => v >= 2048)) {
      setWonShown(true);
      setPhase("won");
      setBest(saveBest("merge-numbers", total, "max"));
      return;
    }
    if (!canMove(next)) {
      setPhase("over");
      setBest(saveBest("merge-numbers", total, "max"));
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const dir = KEYS[e.key] ?? KEYS[e.key.toLowerCase()];
    if (!dir || phase !== "play") return;
    e.preventDefault();
    play(dir);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    touch.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const t = touch.current;
    touch.current = null;
    if (!t) return;
    const dx = e.clientX - t.x;
    const dy = e.clientY - t.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    play(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
  };

  const overlay = phase === "idle" || phase === "over" || phase === "won";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-sm font-semibold tabular-nums text-[var(--color-primary)]" aria-live="polite">
          {tx.score}: {score}
        </span>
        {best !== null && (
          <span className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm tabular-nums text-[var(--color-text-secondary)]">
            {tx.best}: <strong className="text-[var(--color-text)]">{best}</strong>
          </span>
        )}
        {phase === "play" && (
          <button
            type="button"
            onClick={start}
            className="ms-auto rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-sm font-semibold text-[var(--color-text)]"
          >
            {tx.newGame}
          </button>
        )}
      </div>

      {/* RTL: поле всегда слева направо — иначе стрелки и свайпы двигали бы плитки зеркально. */}
      <div dir="ltr" className="relative mx-auto mt-4 w-full max-w-[440px]">
        <div
          ref={boardRef}
          tabIndex={0}
          role="application"
          aria-label={tx.board}
          onKeyDown={onKey}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (touch.current = null)}
          className="grid aspect-square w-full touch-none select-none grid-cols-4 gap-2 rounded-3xl bg-[var(--color-surface)] p-2 shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:gap-3 sm:p-3"
        >
          {board.map((v, i) => {
            const st = v ? tileStyle(v) : null;
            return (
              <div
                key={i}
                className={`flex items-center justify-center rounded-xl font-black tabular-nums ${v ? "" : "bg-white/70"} ${i === fresh ? "animate-[pop_.18s_ease-out]" : ""}`}
                style={
                  st
                    ? {
                        background: st.bg,
                        color: st.fg,
                        fontSize: v >= 1024 ? "clamp(16px, 5vw, 30px)" : v >= 128 ? "clamp(18px, 6vw, 36px)" : "clamp(20px, 7vw, 44px)",
                      }
                    : undefined
                }
              >
                {v || ""}
              </div>
            );
          })}
        </div>
        {overlay && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl bg-white/40 backdrop-blur-[1px]">
            {phase === "won" && <p className="text-xl font-black text-[var(--color-text)]">{tx.won}</p>}
            <button
              type="button"
              onClick={() => {
                if (phase === "won") {
                  setPhase("play");
                  boardRef.current?.focus();
                } else start();
              }}
              className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]"
            >
              {phase === "won" ? tx.keepGoing : phase === "over" ? tx.over(score) : tx.start}
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]">{tx.hint}</p>
    </div>
  );
}
