"use client";

// Тест памяти, три режима:
//  • digits    — цифры по одной (как digit span), набрать в том же порядке;
//  • backwards — те же цифры, набрать задом наперёд (рабочая память);
//  • grid      — клетки сетки 4×4 вспыхивают по очереди, повторить порядок (как Corsi).
// Длина растёт на 1 после верного ответа. На каждой длине две попытки: вторая
// ошибка подряд завершает тест. Результат = самая длинная верно повторённая длина.

import { pluralEt } from "@/lib/plural-et";
import { pluralLv } from "@/lib/plural-lv";
import { pluralLt } from "@/lib/plural-lt";
import { pluralSl } from "@/lib/plural-sl";
import { countRo } from "@/lib/plural-ro";
import { countAr } from "@/lib/plural-ar";
import { pluralCs } from "@/lib/plural-cs";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { pluralPl } from "@/lib/plural-pl";
import { pluralRu } from "@/lib/plural-ru";
import { loadBest, saveBest } from "./storage";

type Mode = "digits" | "backwards" | "grid";
type Phase = "idle" | "show" | "input" | "feedback" | "done";

const MODES: { key: Mode; start: number }[] = [
  { key: "digits", start: 3 },
  { key: "backwards", start: 2 },
  { key: "grid", start: 3 },
];
const GRID = 4;
const MAX_GRID = GRID * GRID;

function makeSeq(mode: Mode, len: number): number[] {
  if (mode === "grid") {
    const cells = Array.from({ length: MAX_GRID }, (_, i) => i);
    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }
    return cells.slice(0, Math.min(len, MAX_GRID));
  }
  const out: number[] = [];
  while (out.length < len) {
    const d = Math.floor(Math.random() * 10);
    if (d !== out[out.length - 1]) out.push(d); // без одинаковых подряд — их не различить при показе
  }
  return out;
}

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
// Нормы (6–8 / 4–6 / 5–7) от языка не зависят.
interface Strings {
  modes: Record<Mode, string>;
  modeGroup: string;
  best: string;
  length: string;
  lastTry: string;
  /** Число с единицей: «4 digits» / «4 цифры». */
  unit: (mode: Mode, n: number) => string;
  /** Только единица (после крупного числа на экране результата). */
  unitWord: (mode: Mode, n: number) => string;
  cell: (n: number) => string;
  typeInOrder: string;
  typeReverse: string;
  check: string;
  tapInOrder: (done: number, total: number) => string;
  intro: Record<Mode, string>;
  start: string;
  correct: string;
  notQuite: string;
  next: (what: string) => string;
  sequenceWas: string;
  cellsOrder: string;
  oneMore: (what: string) => string;
  cont: string;
  yourSpan: string;
  tryAgain: string;
  typical: Record<Mode, string>;
  note: (mode: Mode) => string;
}

const EN: Strings = {
  modes: { digits: "Numbers", backwards: "Numbers backwards", grid: "Grid sequence" },
  modeGroup: "Test mode",
  best: "Best:",
  length: "Length",
  lastTry: " · last try",
  unit: (m, n) => `${n} ${m === "grid" ? "positions" : "digits"}`,
  unitWord: (m) => (m === "grid" ? "positions" : "digits"),
  cell: (n) => `Cell ${n}`,
  typeInOrder: "Type the digits in order",
  typeReverse: "Type the digits in reverse order",
  check: "Check",
  tapInOrder: (d, t) => `Tap the cells in the same order (${d}/${t})`,
  intro: {
    grid: "Cells light up one after another. Then tap them in the same order.",
    backwards: "Digits appear one at a time. Then type them backwards: 4 7 1 becomes 174.",
    digits: "Digits appear one at a time. Then type them in the same order.",
  },
  start: "Start",
  correct: "Correct!",
  notQuite: "Not quite",
  next: (w) => `Next: ${w}.`,
  sequenceWas: "The sequence was",
  cellsOrder: " (cells counted left to right, top to bottom)",
  oneMore: (w) => `. One more try at ${w}.`,
  cont: "Continue",
  yourSpan: "Your span",
  tryAgain: "Try again",
  typical: {
    digits: "Most adults recall about 6 to 8 digits in order.",
    backwards: "Repeating digits backwards is harder: most adults manage about 4 to 6.",
    grid: "On sequence tasks like this one, most adults repeat about 5 to 7 positions.",
  },
  note: (m) =>
    `Each correct answer adds one more ${m === "grid" ? "cell" : "digit"}. You get two tries at every length; the test ends after two misses in a row. Your best span is saved on this device.`,
};

const ruUnit = (m: Mode, n: number) =>
  m === "grid" ? pluralRu(n, "позиция", "позиции", "позиций") : pluralRu(n, "цифра", "цифры", "цифр");

const RU: Strings = {
  modes: { digits: "Цифры", backwards: "Цифры наоборот", grid: "Клетки на сетке" },
  modeGroup: "Режим теста",
  best: "Рекорд:",
  length: "Длина",
  lastTry: " · последняя попытка",
  unit: (m, n) => `${n} ${ruUnit(m, n)}`,
  unitWord: (m, n) => ruUnit(m, n),
  cell: (n) => `Клетка ${n}`,
  typeInOrder: "Введите цифры в том же порядке",
  typeReverse: "Введите цифры в обратном порядке",
  check: "Проверить",
  tapInOrder: (d, t) => `Нажимайте клетки в том же порядке (${d}/${t})`,
  intro: {
    grid: "Клетки подсвечиваются по одной. Затем нажмите на них в том же порядке.",
    backwards: "Цифры появляются по одной. Затем введите их наоборот: 4 7 1 превращается в 174.",
    digits: "Цифры появляются по одной. Затем введите их в том же порядке.",
  },
  start: "Начать",
  correct: "Верно!",
  notQuite: "Не совсем",
  next: (w) => `Дальше: ${w}.`,
  sequenceWas: "Это была последовательность",
  cellsOrder: " (клетки считаются слева направо и сверху вниз)",
  oneMore: (w) => `. Ещё одна попытка: ${w}.`,
  cont: "Дальше",
  yourSpan: "Ваш объём",
  tryAgain: "Ещё раз",
  typical: {
    digits: "Большинство взрослых повторяют от 6 до 8 цифр подряд.",
    backwards: "Наоборот сложнее: большинство взрослых справляются с 4–6 цифрами.",
    grid: "В заданиях на последовательность большинство взрослых повторяют 5–7 позиций.",
  },
  note: (m) =>
    `Каждый верный ответ добавляет ${m === "grid" ? "ещё одну клетку" : "ещё одну цифру"}. На каждой длине две попытки: тест заканчивается после двух ошибок подряд. Рекорд хранится на вашем устройстве.`,
};

const ukUnit = (m: Mode, n: number) =>
  m === "grid" ? pluralRu(n, "позиція", "позиції", "позицій") : pluralRu(n, "цифра", "цифри", "цифр");

const UK: Strings = {
  modes: { digits: "Цифри", backwards: "Цифри навпаки", grid: "Клітинки на сітці" },
  modeGroup: "Режим тесту",
  best: "Рекорд:",
  length: "Довжина",
  lastTry: " · остання спроба",
  unit: (m, n) => `${n} ${ukUnit(m, n)}`,
  unitWord: (m, n) => ukUnit(m, n),
  cell: (n) => `Клітинка ${n}`,
  typeInOrder: "Введіть цифри в тому самому порядку",
  typeReverse: "Введіть цифри у зворотному порядку",
  check: "Перевірити",
  tapInOrder: (d, t) => `Натискайте клітинки в тому самому порядку (${d}/${t})`,
  intro: {
    grid: "Клітинки підсвічуються по одній. Потім натисніть на них у тому самому порядку.",
    backwards: "Цифри з’являються по одній. Потім введіть їх навпаки: 4 7 1 перетворюється на 174.",
    digits: "Цифри з’являються по одній. Потім введіть їх у тому самому порядку.",
  },
  start: "Почати",
  correct: "Правильно!",
  notQuite: "Не зовсім",
  next: (w) => `Далі: ${w}.`,
  sequenceWas: "Це була послідовність",
  cellsOrder: " (клітинки рахуються зліва направо й згори вниз)",
  oneMore: (w) => `. Ще одна спроба: ${w}.`,
  cont: "Далі",
  yourSpan: "Ваш обсяг",
  tryAgain: "Ще раз",
  typical: {
    digits: "Більшість дорослих повторюють від 6 до 8 цифр поспіль.",
    backwards: "Навпаки складніше: більшість дорослих упораються з 4–6 цифрами.",
    grid: "У завданнях на послідовність більшість дорослих повторюють 5–7 позицій.",
  },
  note: (m) =>
    `Кожна правильна відповідь додає ${m === "grid" ? "ще одну клітинку" : "ще одну цифру"}. На кожній довжині дві спроби: тест закінчується після двох помилок поспіль. Рекорд зберігається на вашому пристрої.`,
};

const DE: Strings = {
  modes: { digits: "Zahlen", backwards: "Zahlen rückwärts", grid: "Felder-Reihenfolge" },
  modeGroup: "Testmodus",
  best: "Rekord:",
  length: "Länge",
  lastTry: " · letzter Versuch",
  unit: (m, n) => `${n} ${m === "grid" ? "Felder" : "Ziffern"}`,
  unitWord: (m) => (m === "grid" ? "Felder" : "Ziffern"),
  cell: (n) => `Feld ${n}`,
  typeInOrder: "Geben Sie die Ziffern in derselben Reihenfolge ein",
  typeReverse: "Geben Sie die Ziffern in umgekehrter Reihenfolge ein",
  check: "Prüfen",
  tapInOrder: (d, t) => `Tippen Sie die Felder in derselben Reihenfolge an (${d}/${t})`,
  intro: {
    grid: "Felder leuchten nacheinander auf. Tippen Sie sie danach in derselben Reihenfolge an.",
    backwards: "Ziffern erscheinen nacheinander. Geben Sie sie danach rückwärts ein: Aus 4 7 1 wird 174.",
    digits: "Ziffern erscheinen nacheinander. Geben Sie sie danach in derselben Reihenfolge ein.",
  },
  start: "Start",
  correct: "Richtig!",
  notQuite: "Nicht ganz",
  next: (w) => `Weiter: ${w}.`,
  sequenceWas: "Die Folge war",
  cellsOrder: " (Felder von links nach rechts, von oben nach unten gezählt)",
  oneMore: (w) => `. Noch ein Versuch mit ${w}.`,
  cont: "Weiter",
  yourSpan: "Ihre Merkspanne",
  tryAgain: "Noch einmal",
  typical: {
    digits: "Die meisten Erwachsenen merken sich etwa 6 bis 8 Ziffern in Reihenfolge.",
    backwards: "Rückwärts ist es schwerer: Die meisten Erwachsenen schaffen etwa 4 bis 6 Ziffern.",
    grid: "Bei solchen Reihenfolge-Aufgaben wiederholen die meisten Erwachsenen etwa 5 bis 7 Felder.",
  },
  note: (m) =>
    `Jede richtige Antwort fügt ${m === "grid" ? "ein Feld" : "eine Ziffer"} hinzu. Auf jeder Länge haben Sie zwei Versuche; nach zwei Fehlern in Folge endet der Test. Ihre beste Merkspanne wird auf diesem Gerät gespeichert.`,
};

const ES: Strings = {
  modes: { digits: "Números", backwards: "Números al revés", grid: "Orden de casillas" },
  modeGroup: "Modo del test",
  best: "Récord:",
  length: "Longitud",
  lastTry: " · último intento",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "casilla" : "casillas") : n === 1 ? "cifra" : "cifras"}`,
  unitWord: (m) => (m === "grid" ? "casillas" : "cifras"),
  cell: (n) => `Casilla ${n}`,
  typeInOrder: "Escribe las cifras en el mismo orden",
  typeReverse: "Escribe las cifras en orden inverso",
  check: "Comprobar",
  tapInOrder: (d, t) => `Toca las casillas en el mismo orden (${d}/${t})`,
  intro: {
    grid: "Las casillas se iluminan una tras otra. Después, tócalas en el mismo orden.",
    backwards: "Las cifras aparecen una tras otra. Después, escríbelas al revés: 4 7 1 se convierte en 174.",
    digits: "Las cifras aparecen una tras otra. Después, escríbelas en el mismo orden.",
  },
  start: "Empezar",
  correct: "¡Correcto!",
  notQuite: "No del todo",
  next: (w) => `Siguiente: ${w}.`,
  sequenceWas: "La secuencia era",
  cellsOrder: " (casillas contadas de izquierda a derecha y de arriba abajo)",
  oneMore: (w) => `. Un intento más con ${w}.`,
  cont: "Seguir",
  yourSpan: "Tu amplitud de memoria",
  tryAgain: "Otra vez",
  typical: {
    digits: "La mayoría de los adultos recuerda unas 6 a 8 cifras en orden.",
    backwards: "Al revés cuesta más: la mayoría de los adultos llega a unas 4 a 6 cifras.",
    grid: "En tareas de orden como esta, la mayoría de los adultos repite unas 5 a 7 casillas.",
  },
  note: (m) =>
    `Cada respuesta correcta añade ${m === "grid" ? "una casilla" : "una cifra"}. En cada longitud tienes dos intentos; tras dos errores seguidos, el test termina. Tu mejor amplitud se guarda en este dispositivo.`,
};

const PT: Strings = {
  modes: { digits: "Números", backwards: "Números ao contrário", grid: "Ordem dos quadrados" },
  modeGroup: "Modo do teste",
  best: "Recorde:",
  length: "Tamanho",
  lastTry: " · última tentativa",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "quadrado" : "quadrados") : n === 1 ? "algarismo" : "algarismos"}`,
  unitWord: (m) => (m === "grid" ? "quadrados" : "algarismos"),
  cell: (n) => `Quadrado ${n}`,
  typeInOrder: "Digite os algarismos na mesma ordem",
  typeReverse: "Digite os algarismos na ordem inversa",
  check: "Conferir",
  tapInOrder: (d, t) => `Toque nos quadrados na mesma ordem (${d}/${t})`,
  intro: {
    grid: "Os quadrados acendem um após o outro. Depois, toque neles na mesma ordem.",
    backwards: "Os algarismos aparecem um após o outro. Depois, digite-os ao contrário: 4 7 1 vira 174.",
    digits: "Os algarismos aparecem um após o outro. Depois, digite-os na mesma ordem.",
  },
  start: "Começar",
  correct: "Certo!",
  notQuite: "Quase",
  next: (w) => `Próximo: ${w}.`,
  sequenceWas: "A sequência era",
  cellsOrder: " (quadrados contados da esquerda para a direita e de cima para baixo)",
  oneMore: (w) => `. Mais uma tentativa com ${w}.`,
  cont: "Continuar",
  yourSpan: "Sua amplitude de memória",
  tryAgain: "De novo",
  typical: {
    digits: "A maioria dos adultos lembra de 6 a 8 algarismos em ordem.",
    backwards: "Ao contrário é mais difícil: a maioria dos adultos chega a 4 a 6 algarismos.",
    grid: "Em tarefas de ordem como esta, a maioria dos adultos repete de 5 a 7 quadrados.",
  },
  note: (m) =>
    `Cada resposta certa acrescenta ${m === "grid" ? "um quadrado" : "um algarismo"}. Em cada tamanho você tem duas tentativas; depois de dois erros seguidos, o teste termina. Sua melhor amplitude fica salva neste dispositivo.`,
};

const IT: Strings = {
  modes: { digits: "Cifre", backwards: "Cifre all'indietro", grid: "Sequenza di caselle" },
  modeGroup: "Modalità del test",
  best: "Record:",
  length: "Lunghezza",
  lastTry: " · ultimo tentativo",
  unit: (m, n) => `${n} ${m === "grid" ? "caselle" : "cifre"}`,
  unitWord: (m) => (m === "grid" ? "caselle" : "cifre"),
  cell: (n) => `Casella ${n}`,
  typeInOrder: "Scrivi le cifre nello stesso ordine",
  typeReverse: "Scrivi le cifre in ordine inverso",
  check: "Verifica",
  tapInOrder: (d, t) => `Tocca le caselle nello stesso ordine (${d}/${t})`,
  intro: {
    grid: "Le caselle si illuminano una dopo l'altra. Poi toccale nello stesso ordine.",
    backwards: "Le cifre compaiono una alla volta. Poi scrivile al contrario: 4 7 1 diventa 174.",
    digits: "Le cifre compaiono una alla volta. Poi scrivile nello stesso ordine.",
  },
  start: "Inizia",
  correct: "Giusto!",
  notQuite: "Non proprio",
  next: (w) => `Avanti: ${w}.`,
  sequenceWas: "La sequenza era",
  cellsOrder: " (caselle contate da sinistra a destra, dall'alto in basso)",
  oneMore: (w) => `. Ancora un tentativo con ${w}.`,
  cont: "Continua",
  yourSpan: "Il tuo span di memoria",
  tryAgain: "Ancora una volta",
  typical: {
    digits: "La maggior parte degli adulti ricorda in ordine da 6 a 8 cifre.",
    backwards: "All'indietro è più difficile: la maggior parte degli adulti arriva a 4–6 cifre.",
    grid: "In compiti di sequenza come questo la maggior parte degli adulti ripete da 5 a 7 caselle.",
  },
  note: (m) =>
    `Ogni risposta giusta aggiunge ${m === "grid" ? "una casella" : "una cifra"}. Per ogni lunghezza hai due tentativi; dopo due errori di fila il test finisce. Il tuo span migliore viene salvato su questo dispositivo.`,
};

const FR: Strings = {
  modes: { digits: "Chiffres", backwards: "Chiffres à l'envers", grid: "Séquence de cases" },
  modeGroup: "Mode du test",
  best: "Record :",
  length: "Longueur",
  lastTry: " · dernier essai",
  unit: (m, n) => `${n} ${m === "grid" ? "cases" : "chiffres"}`,
  unitWord: (m) => (m === "grid" ? "cases" : "chiffres"),
  cell: (n) => `Case ${n}`,
  typeInOrder: "Tapez les chiffres dans le même ordre",
  typeReverse: "Tapez les chiffres dans l'ordre inverse",
  check: "Vérifier",
  tapInOrder: (d, t) => `Touchez les cases dans le même ordre (${d}/${t})`,
  intro: {
    grid: "Les cases s'allument l'une après l'autre. Touchez-les ensuite dans le même ordre.",
    backwards: "Les chiffres apparaissent un par un. Tapez-les ensuite à l'envers : 4 7 1 devient 174.",
    digits: "Les chiffres apparaissent un par un. Tapez-les ensuite dans le même ordre.",
  },
  start: "Commencer",
  correct: "Exact !",
  notQuite: "Pas tout à fait",
  next: (w) => `Suivant : ${w}.`,
  sequenceWas: "La séquence était",
  cellsOrder: " (cases numérotées de gauche à droite, de haut en bas)",
  oneMore: (w) => `. Encore un essai avec ${w}.`,
  cont: "Continuer",
  yourSpan: "Votre empan mnésique",
  tryAgain: "Encore une fois",
  typical: {
    digits: "La plupart des adultes retiennent dans l'ordre de 6 à 8 chiffres.",
    backwards: "À l'envers, c'est plus difficile : la plupart des adultes arrivent à 4 à 6 chiffres.",
    grid: "Dans ce type de tâche de séquence, la plupart des adultes reproduisent de 5 à 7 cases.",
  },
  note: (m) =>
    `Chaque bonne réponse ajoute ${m === "grid" ? "une case" : "un chiffre"}. Vous avez deux essais par longueur ; après deux erreurs de suite, le test s'arrête. Votre meilleur empan est enregistré sur cet appareil.`,
};

const PL: Strings = {
  modes: { digits: "Cyfry", backwards: "Cyfry od końca", grid: "Sekwencja pól" },
  modeGroup: "Tryb testu",
  best: "Rekord:",
  length: "Długość",
  lastTry: " · ostatnia próba",
  unit: (m, n) => `${n} ${m === "grid" ? pluralPl(n, "pole", "pola", "pól") : pluralPl(n, "cyfra", "cyfry", "cyfr")}`,
  unitWord: (m) => (m === "grid" ? "pól" : "cyfr"),
  cell: (n) => `Pole ${n}`,
  typeInOrder: "Wpisz cyfry w tej samej kolejności",
  typeReverse: "Wpisz cyfry w odwrotnej kolejności",
  check: "Sprawdź",
  tapInOrder: (d, t) => `Stukaj pola w tej samej kolejności (${d}/${t})`,
  intro: {
    grid: "Pola zapalają się jedno po drugim. Potem stuknij je w tej samej kolejności.",
    backwards: "Cyfry pojawiają się po jednej. Potem wpisz je od końca: 4 7 1 to 174.",
    digits: "Cyfry pojawiają się po jednej. Potem wpisz je w tej samej kolejności.",
  },
  start: "Start",
  correct: "Dobrze!",
  notQuite: "Nie do końca",
  next: (w) => `Dalej: ${w}.`,
  sequenceWas: "Sekwencja to",
  cellsOrder: " (pola liczone od lewej do prawej, z góry na dół)",
  oneMore: (w) => `. Jeszcze jedna próba z ${w}.`,
  cont: "Dalej",
  yourSpan: "Twój zakres pamięci",
  tryAgain: "Jeszcze raz",
  typical: {
    digits: "Większość dorosłych zapamiętuje w kolejności od 6 do 8 cyfr.",
    backwards: "Od końca jest trudniej: większość dorosłych dochodzi do 4–6 cyfr.",
    grid: "W takich zadaniach z sekwencją większość dorosłych powtarza od 5 do 7 pól.",
  },
  note: (m) =>
    `Każda dobra odpowiedź dodaje ${m === "grid" ? "jedno pole" : "jedną cyfrę"}. Na każdą długość masz dwie próby; po dwóch błędach z rzędu test się kończy. Twój najlepszy wynik zapisuje się na tym urządzeniu.`,
};

const NL: Strings = {
  modes: { digits: "Cijfers", backwards: "Cijfers achterstevoren", grid: "Reeks vakjes" },
  modeGroup: "Testmodus",
  best: "Record:",
  length: "Lengte",
  lastTry: " · laatste poging",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "vakje" : "vakjes") : (n === 1 ? "cijfer" : "cijfers")}`,
  unitWord: (m) => (m === "grid" ? "vakjes" : "cijfers"),
  cell: (n) => `Vakje ${n}`,
  typeInOrder: "Typ de cijfers in dezelfde volgorde",
  typeReverse: "Typ de cijfers in omgekeerde volgorde",
  check: "Controleren",
  tapInOrder: (d, t) => `Tik de vakjes in dezelfde volgorde aan (${d}/${t})`,
  intro: {
    grid: "De vakjes lichten een voor een op. Tik ze daarna in dezelfde volgorde aan.",
    backwards: "De cijfers verschijnen een voor een. Typ ze daarna achterstevoren: 4 7 1 wordt 174.",
    digits: "De cijfers verschijnen een voor een. Typ ze daarna in dezelfde volgorde.",
  },
  start: "Start",
  correct: "Goed!",
  notQuite: "Net niet",
  next: (w) => `Volgende: ${w}.`,
  sequenceWas: "De reeks was",
  cellsOrder: " (vakjes geteld van links naar rechts, van boven naar beneden)",
  oneMore: (w) => `. Nog één poging met ${w}.`,
  cont: "Verder",
  yourSpan: "Je geheugenspan",
  tryAgain: "Nog een keer",
  typical: {
    digits: "De meeste volwassenen onthouden 6 tot 8 cijfers in de goede volgorde.",
    backwards: "Achterstevoren is moeilijker: de meeste volwassenen komen tot 4 à 6 cijfers.",
    grid: "Bij zulke reekstaken herhalen de meeste volwassenen 5 tot 7 vakjes.",
  },
  note: (m) =>
    `Elk goed antwoord voegt ${m === "grid" ? "een vakje" : "een cijfer"} toe. Per lengte heb je twee pogingen; na twee fouten op rij stopt de test. Je beste span wordt op dit apparaat bewaard.`,
};

const JA: Strings = {
  modes: { digits: "数字", backwards: "数字を逆順に", grid: "マスの順番" },
  modeGroup: "テストのモード",
  best: "最高記録：",
  length: "長さ",
  lastTry: "・最後のチャンス",
  unit: (m, n) => `${n}${m === "grid" ? "マス" : "桁"}`,
  unitWord: (m) => (m === "grid" ? "マス" : "桁"),
  cell: (n) => `マス ${n}`,
  typeInOrder: "同じ順番で数字を入力してください",
  typeReverse: "逆の順番で数字を入力してください",
  check: "確認",
  tapInOrder: (d, t) => `同じ順番でマスをタップしてください（${d}/${t}）`,
  intro: {
    grid: "マスが1つずつ光ります。光った順番どおりにタップしてください。",
    backwards: "数字が1つずつ表示されます。そのあと逆の順番で入力してください。4 7 1 なら 174 です。",
    digits: "数字が1つずつ表示されます。そのあと同じ順番で入力してください。",
  },
  start: "スタート",
  correct: "正解！",
  notQuite: "惜しい",
  next: (w) => `次は${w}です。`,
  sequenceWas: "正解は",
  cellsOrder: "（マスは左から右、上から下の順に数えています）",
  oneMore: (w) => `。${w}でもう一度挑戦できます。`,
  cont: "続ける",
  yourSpan: "あなたの記憶範囲",
  tryAgain: "もう一度",
  typical: {
    digits: "多くの大人は、6〜8桁の数字を正しい順番で覚えられます。",
    backwards: "逆順はもっと難しく、多くの大人は4〜6桁までです。",
    grid: "こうした順番の課題では、多くの大人は5〜7マスを再現できます。",
  },
  note: (m) =>
    `正解するたびに${m === "grid" ? "マス" : "桁"}が1つ増えます。それぞれの長さで2回まで挑戦でき、2回続けて間違えるとテストは終わります。最高記録はこの端末に保存されます。`,
};

const TR: Strings = {
  modes: { digits: "Rakamlar", backwards: "Tersten rakamlar", grid: "Kare dizisi" },
  modeGroup: "Test modu",
  best: "Rekor:",
  length: "Uzunluk",
  lastTry: " · son deneme",
  unit: (m, n) => `${n} ${m === "grid" ? "kare" : "rakam"}`,
  unitWord: (m) => (m === "grid" ? "kare" : "rakam"),
  cell: (n) => `Kare ${n}`,
  typeInOrder: "Rakamları aynı sırayla yaz",
  typeReverse: "Rakamları ters sırayla yaz",
  check: "Kontrol et",
  tapInOrder: (d, t) => `Karelere aynı sırayla dokun (${d}/${t})`,
  intro: {
    grid: "Kareler tek tek yanar. Sonra onlara aynı sırayla dokun.",
    backwards: "Rakamlar tek tek görünür. Sonra onları tersten yaz: 4 7 1 ise 174.",
    digits: "Rakamlar tek tek görünür. Sonra onları aynı sırayla yaz.",
  },
  start: "Başla",
  correct: "Doğru!",
  notQuite: "Az kaldı",
  next: (w) => `Sıradaki: ${w}.`,
  sequenceWas: "Dizi şuydu:",
  cellsOrder: " (kareler soldan sağa, yukarıdan aşağıya numaralandı)",
  oneMore: (w) => `. ${w} ile bir deneme hakkın daha var.`,
  cont: "Devam",
  yourSpan: "Hafıza kapasiten",
  tryAgain: "Tekrar dene",
  typical: {
    digits: "Yetişkinlerin çoğu 6 ila 8 rakamı doğru sırayla hatırlar.",
    backwards: "Tersten daha zordur: yetişkinlerin çoğu 4 ila 6 rakama ulaşır.",
    grid: "Bu tür sıra görevlerinde yetişkinlerin çoğu 5 ila 7 kareyi tekrarlar.",
  },
  note: (m) =>
    `Her doğru cevap bir ${m === "grid" ? "kare" : "rakam"} ekler. Her uzunlukta iki deneme hakkın var; üst üste iki hatada test biter. En iyi sonucun bu cihazda saklanır.`,
};

const CS: Strings = {
  modes: { digits: "Číslice", backwards: "Číslice pozpátku", grid: "Pořadí políček" },
  modeGroup: "Režim testu",
  best: "Rekord:",
  length: "Délka",
  lastTry: " · poslední pokus",
  unit: (m, n) => `${n} ${m === "grid" ? pluralCs(n, "políčko", "políčka", "políček") : pluralCs(n, "číslice", "číslice", "číslic")}`,
  unitWord: (m) => (m === "grid" ? "políček" : "číslic"),
  cell: (n) => `Políčko ${n}`,
  typeInOrder: "Napište číslice ve stejném pořadí",
  typeReverse: "Napište číslice v opačném pořadí",
  check: "Zkontrolovat",
  tapInOrder: (d, t) => `Klepněte na políčka ve stejném pořadí (${d}/${t})`,
  intro: {
    grid: "Políčka se rozsvěcují jedno po druhém. Pak na ně klepněte ve stejném pořadí.",
    backwards: "Číslice se objevují jedna po druhé. Pak je napište pozpátku: z 4 7 1 je 174.",
    digits: "Číslice se objevují jedna po druhé. Pak je napište ve stejném pořadí.",
  },
  start: "Start",
  correct: "Správně!",
  notQuite: "Těsně vedle",
  next: (w) => `Další: ${w}.`,
  sequenceWas: "Řada byla",
  cellsOrder: " (políčka počítána zleva doprava, shora dolů)",
  oneMore: (w) => `. Ještě jeden pokus s délkou ${w}.`,
  cont: "Pokračovat",
  yourSpan: "Váš paměťový rozsah",
  tryAgain: "Znovu",
  typical: {
    digits: "Většina dospělých si zapamatuje 6 až 8 číslic ve správném pořadí.",
    backwards: "Pozpátku je to těžší: většina dospělých zvládne 4 až 6 číslic.",
    grid: "V takových úlohách na pořadí zopakuje většina dospělých 5 až 7 políček.",
  },
  note: (m) =>
    `Každá správná odpověď přidá ${m === "grid" ? "jedno políčko" : "jednu číslici"}. Na každou délku máte dva pokusy; po dvou chybách za sebou test skončí. Nejlepší rozsah se uloží v tomto zařízení.`,
};

const SV: Strings = {
  modes: { digits: "Siffror", backwards: "Siffror baklänges", grid: "Rutor i följd" },
  modeGroup: "Testläge",
  best: "Rekord:",
  length: "Längd",
  lastTry: " · sista försöket",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "ruta" : "rutor") : (n === 1 ? "siffra" : "siffror")}`,
  unitWord: (m) => (m === "grid" ? "rutor" : "siffror"),
  cell: (n) => `Ruta ${n}`,
  typeInOrder: "Skriv siffrorna i samma ordning",
  typeReverse: "Skriv siffrorna i omvänd ordning",
  check: "Kontrollera",
  tapInOrder: (d, t) => `Tryck på rutorna i samma ordning (${d}/${t})`,
  intro: {
    grid: "Rutorna lyser upp en i taget. Tryck sedan på dem i samma ordning.",
    backwards: "Siffrorna visas en i taget. Skriv dem sedan baklänges: 4 7 1 blir 174.",
    digits: "Siffrorna visas en i taget. Skriv dem sedan i samma ordning.",
  },
  start: "Start",
  correct: "Rätt!",
  notQuite: "Nästan",
  next: (w) => `Nästa: ${w}.`,
  sequenceWas: "Följden var",
  cellsOrder: " (rutorna räknade från vänster till höger, uppifrån och ned)",
  oneMore: (w) => `. Ett försök till med ${w}.`,
  cont: "Fortsätt",
  yourSpan: "Ditt minnesspann",
  tryAgain: "En gång till",
  typical: {
    digits: "De flesta vuxna minns 6 till 8 siffror i rätt ordning.",
    backwards: "Baklänges är svårare: de flesta vuxna klarar 4 till 6 siffror.",
    grid: "I sådana ordningsuppgifter upprepar de flesta vuxna 5 till 7 rutor.",
  },
  note: (m) =>
    `Varje rätt svar lägger till ${m === "grid" ? "en ruta" : "en siffra"}. Du har två försök per längd; två fel i rad avslutar testet. Ditt bästa spann sparas på den här enheten.`,
};

const RO: Strings = {
  modes: { digits: "Cifre", backwards: "Cifre invers", grid: "Șir de pătrate" },
  modeGroup: "Modul testului",
  best: "Record:",
  length: "Lungime",
  lastTry: " · ultima încercare",
  unit: (m, n) => (m === "grid" ? countRo(n, "pătrat", "pătrate") : countRo(n, "cifră", "cifre")),
  unitWord: (m) => (m === "grid" ? "pătrate" : "cifre"),
  cell: (n) => `Pătratul ${n}`,
  typeInOrder: "Scrieți cifrele în aceeași ordine",
  typeReverse: "Scrieți cifrele în ordine inversă",
  check: "Verificați",
  tapInOrder: (d, t) => `Atingeți pătratele în aceeași ordine (${d}/${t})`,
  intro: {
    grid: "Pătratele se aprind unul câte unul. Apoi atingeți-le în aceeași ordine.",
    backwards: "Cifrele apar una câte una. Apoi scrieți-le invers: 4 7 1 devine 174.",
    digits: "Cifrele apar una câte una. Apoi scrieți-le în aceeași ordine.",
  },
  start: "Start",
  correct: "Corect!",
  notQuite: "Aproape",
  next: (w) => `Urmează: ${w}.`,
  sequenceWas: "Șirul era",
  cellsOrder: " (pătratele numărate de la stânga la dreapta, de sus în jos)",
  oneMore: (w) => `. Încă o încercare cu ${w}.`,
  cont: "Continuați",
  yourSpan: "Capacitatea memoriei",
  tryAgain: "Încă o dată",
  typical: {
    digits: "Majoritatea adulților rețin între 6 și 8 cifre în ordinea corectă.",
    backwards: "Invers e mai greu: majoritatea adulților ajung la 4–6 cifre.",
    grid: "În astfel de sarcini de ordine, majoritatea adulților repetă 5–7 pătrate.",
  },
  note: (m) =>
    `Fiecare răspuns corect adaugă ${m === "grid" ? "un pătrat" : "o cifră"}. Aveți două încercări pentru fiecare lungime; două greșeli la rând încheie testul. Cel mai bun rezultat se salvează pe acest dispozitiv.`,
};

const HU: Strings = {
  modes: { digits: "Számjegyek", backwards: "Számjegyek visszafelé", grid: "Négyzetsor" },
  modeGroup: "Tesztmód",
  best: "Rekord:",
  length: "Hossz",
  lastTry: " · utolsó próba",
  unit: (m, n) => (m === "grid" ? `${n} négyzet` : `${n} számjegy`),
  unitWord: (m) => (m === "grid" ? "négyzet" : "számjegy"),
  cell: (n) => `${n}. négyzet`,
  typeInOrder: "Írja be a számjegyeket ugyanabban a sorrendben",
  typeReverse: "Írja be a számjegyeket fordított sorrendben",
  check: "Ellenőrzés",
  tapInOrder: (d, t) => `Koppintson a négyzetekre ugyanabban a sorrendben (${d}/${t})`,
  intro: {
    grid: "A négyzetek egyenként felvillannak. Utána koppintson rájuk ugyanabban a sorrendben.",
    backwards: "A számjegyek egyenként megjelennek. Utána írja be őket visszafelé: a 4 7 1-ből 174 lesz.",
    digits: "A számjegyek egyenként megjelennek. Utána írja be őket ugyanabban a sorrendben.",
  },
  start: "Indítás",
  correct: "Helyes!",
  notQuite: "Majdnem",
  next: (w) => `Következik: ${w}.`,
  sequenceWas: "A sor ez volt:",
  cellsOrder: " (a négyzetek balról jobbra, fentről lefelé számozva)",
  oneMore: (w) => `. Még egy próba ${w} hosszal.`,
  cont: "Tovább",
  yourSpan: "Az Ön emlékezeti terjedelme",
  tryAgain: "Még egyszer",
  typical: {
    digits: "A legtöbb felnőtt 6–8 számjegyet tart meg helyes sorrendben.",
    backwards: "Visszafelé nehezebb: a legtöbb felnőtt 4–6 számjegyig jut.",
    grid: "Az ilyen sorrendi feladatokban a legtöbb felnőtt 5–7 négyzetet ismétel meg.",
  },
  note: (m) =>
    `Minden helyes válasz után ${m === "grid" ? "egy négyzettel" : "egy számjeggyel"} hosszabb a sor. Minden hosszra két próbája van; két egymást követő hiba véget vet a tesztnek. A legjobb eredmény ezen az eszközön marad.`,
};

const EL: Strings = {
  modes: { digits: "Ψηφία", backwards: "Ψηφία ανάποδα", grid: "Τετράγωνα" },
  modeGroup: "Λειτουργία τεστ",
  best: "Ρεκόρ:",
  length: "Μήκος",
  lastTry: " · τελευταία προσπάθεια",
  unit: (m, n) => (m === "grid" ? `${n} τετράγωνα` : `${n} ψηφία`),
  unitWord: (m) => (m === "grid" ? "τετράγωνα" : "ψηφία"),
  cell: (n) => `Τετράγωνο ${n}`,
  typeInOrder: "Πληκτρολογήστε τα ψηφία με την ίδια σειρά",
  typeReverse: "Πληκτρολογήστε τα ψηφία με αντίστροφη σειρά",
  check: "Έλεγχος",
  tapInOrder: (d, t) => `Πατήστε τα τετράγωνα με την ίδια σειρά (${d}/${t})`,
  intro: {
    grid: "Τα τετράγωνα ανάβουν ένα ένα. Μετά πατήστε τα με την ίδια σειρά.",
    backwards: "Τα ψηφία εμφανίζονται ένα ένα. Μετά πληκτρολογήστε τα ανάποδα: το 4 7 1 γίνεται 174.",
    digits: "Τα ψηφία εμφανίζονται ένα ένα. Μετά πληκτρολογήστε τα με την ίδια σειρά.",
  },
  start: "Έναρξη",
  correct: "Σωστά!",
  notQuite: "Παραλίγο",
  next: (w) => `Επόμενο: ${w}.`,
  sequenceWas: "Η σειρά ήταν:",
  cellsOrder: " (τα τετράγωνα αριθμημένα από αριστερά προς τα δεξιά, από πάνω προς τα κάτω)",
  oneMore: (w) => `. Άλλη μία προσπάθεια με ${w}.`,
  cont: "Συνέχεια",
  yourSpan: "Το εύρος μνήμης σας",
  tryAgain: "Ξανά",
  typical: {
    digits: "Οι περισσότεροι ενήλικες συγκρατούν 6–8 ψηφία με τη σωστή σειρά.",
    backwards: "Ανάποδα είναι πιο δύσκολο: οι περισσότεροι ενήλικες φτάνουν τα 4–6 ψηφία.",
    grid: "Σε τέτοιες ασκήσεις σειράς οι περισσότεροι ενήλικες επαναλαμβάνουν 5–7 τετράγωνα.",
  },
  note: (m) =>
    `Μετά από κάθε σωστή απάντηση η σειρά μεγαλώνει κατά ${m === "grid" ? "ένα τετράγωνο" : "ένα ψηφίο"}. Σε κάθε μήκος έχετε δύο προσπάθειες· δύο λάθη στη σειρά τελειώνουν το τεστ. Το καλύτερο αποτέλεσμα μένει σε αυτή τη συσκευή.`,
};

const ID: Strings = {
  modes: { digits: "Angka", backwards: "Angka terbalik", grid: "Kotak" },
  modeGroup: "Mode tes",
  best: "Rekor:",
  length: "Panjang",
  lastTry: " · percobaan terakhir",
  unit: (m, n) => (m === "grid" ? `${n} kotak` : `${n} angka`),
  unitWord: (m) => (m === "grid" ? "kotak" : "angka"),
  cell: (n) => `Kotak ${n}`,
  typeInOrder: "Ketik angka dengan urutan yang sama",
  typeReverse: "Ketik angka dengan urutan terbalik",
  check: "Periksa",
  tapInOrder: (d, t) => `Ketuk kotak dengan urutan yang sama (${d}/${t})`,
  intro: {
    grid: "Kotak menyala satu per satu. Lalu ketuk kotak-kotak itu dengan urutan yang sama.",
    backwards: "Angka muncul satu per satu. Lalu ketik secara terbalik: 4 7 1 menjadi 174.",
    digits: "Angka muncul satu per satu. Lalu ketik dengan urutan yang sama.",
  },
  start: "Mulai",
  correct: "Benar!",
  notQuite: "Hampir",
  next: (w) => `Berikutnya: ${w}.`,
  sequenceWas: "Urutannya adalah:",
  cellsOrder: " (kotak diberi nomor dari kiri ke kanan, dari atas ke bawah)",
  oneMore: (w) => `. Satu percobaan lagi dengan ${w}.`,
  cont: "Lanjut",
  yourSpan: "Rentang ingatan Anda",
  tryAgain: "Lagi",
  typical: {
    digits: "Sebagian besar orang dewasa bisa mengingat 6–8 angka dengan urutan yang benar.",
    backwards: "Secara terbalik lebih sulit: sebagian besar orang dewasa mencapai 4–6 angka.",
    grid: "Dalam latihan urutan seperti ini, sebagian besar orang dewasa bisa mengulang 5–7 kotak.",
  },
  note: (m) =>
    `Setelah setiap jawaban benar, urutan bertambah ${m === "grid" ? "satu kotak" : "satu angka"}. Di setiap panjang ada dua percobaan; dua kesalahan berturut-turut mengakhiri tes. Hasil terbaik tersimpan di perangkat ini.`,
};

const VI: Strings = {
  modes: { digits: "Chữ số", backwards: "Chữ số ngược", grid: "Ô vuông" },
  modeGroup: "Chế độ test",
  best: "Kỷ lục:",
  length: "Độ dài",
  lastTry: " · lần thử cuối",
  unit: (m, n) => (m === "grid" ? `${n} ô` : `${n} chữ số`),
  unitWord: (m) => (m === "grid" ? "ô" : "chữ số"),
  cell: (n) => `Ô ${n}`,
  typeInOrder: "Gõ các chữ số theo đúng thứ tự",
  typeReverse: "Gõ các chữ số theo thứ tự ngược lại",
  check: "Kiểm tra",
  tapInOrder: (d, t) => `Chạm các ô theo đúng thứ tự (${d}/${t})`,
  intro: {
    grid: "Các ô sáng lên lần lượt. Sau đó chạm lại các ô theo đúng thứ tự.",
    backwards: "Các chữ số hiện ra lần lượt. Sau đó gõ ngược lại: 4 7 1 thành 174.",
    digits: "Các chữ số hiện ra lần lượt. Sau đó gõ lại theo đúng thứ tự.",
  },
  start: "Bắt đầu",
  correct: "Đúng rồi!",
  notQuite: "Chưa đúng",
  next: (w) => `Tiếp theo: ${w}.`,
  sequenceWas: "Dãy đúng là:",
  cellsOrder: " (ô được đánh số từ trái sang phải, từ trên xuống dưới)",
  oneMore: (w) => `. Thêm một lần thử với ${w}.`,
  cont: "Tiếp tục",
  yourSpan: "Độ dài trí nhớ của bạn",
  tryAgain: "Làm lại",
  typical: {
    digits: "Phần lớn người lớn nhớ được 6–8 chữ số theo đúng thứ tự.",
    backwards: "Đọc ngược khó hơn: phần lớn người lớn đạt 4–6 chữ số.",
    grid: "Với bài tập trình tự như thế này, phần lớn người lớn lặp lại được 5–7 ô.",
  },
  note: (m) =>
    `Sau mỗi câu trả lời đúng, dãy dài thêm ${m === "grid" ? "một ô" : "một chữ số"}. Mỗi độ dài có hai lần thử; sai hai lần liên tiếp thì test kết thúc. Kết quả tốt nhất được lưu trên thiết bị này.`,
};

const DA: Strings = {
  modes: { digits: "Cifre", backwards: "Cifre baglæns", grid: "Felter i rækkefølge" },
  modeGroup: "Testtype",
  best: "Rekord:",
  length: "Længde",
  lastTry: " · sidste forsøg",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "felt" : "felter") : (n === 1 ? "ciffer" : "cifre")}`,
  unitWord: (m) => (m === "grid" ? "felter" : "cifre"),
  cell: (n) => `Felt ${n}`,
  typeInOrder: "Skriv cifrene i samme rækkefølge",
  typeReverse: "Skriv cifrene i omvendt rækkefølge",
  check: "Tjek",
  tapInOrder: (d, t) => `Tryk på felterne i samme rækkefølge (${d}/${t})`,
  intro: {
    grid: "Felterne lyser op ét ad gangen. Tryk derefter på dem i samme rækkefølge.",
    backwards: "Cifrene vises ét ad gangen. Skriv dem derefter baglæns: 4 7 1 bliver til 174.",
    digits: "Cifrene vises ét ad gangen. Skriv dem derefter i samme rækkefølge.",
  },
  start: "Start",
  correct: "Rigtigt!",
  notQuite: "Næsten",
  next: (w) => `Næste: ${w}.`,
  sequenceWas: "Rækkefølgen var",
  cellsOrder: " (felterne talt fra venstre mod højre, oppefra og ned)",
  oneMore: (w) => `. Ét forsøg mere med ${w}.`,
  cont: "Fortsæt",
  yourSpan: "Dit hukommelsesspænd",
  tryAgain: "En gang til",
  typical: {
    digits: "De fleste voksne husker 6 til 8 cifre i den rigtige rækkefølge.",
    backwards: "Baglæns er sværere: de fleste voksne klarer 4 til 6 cifre.",
    grid: "I den slags rækkefølgeopgaver gentager de fleste voksne 5 til 7 felter.",
  },
  note: (m) =>
    `Hvert rigtigt svar lægger ${m === "grid" ? "et felt" : "et ciffer"} til. Du har to forsøg pr. længde; to fejl i træk afslutter testen. Dit bedste spænd gemmes på denne enhed.`,
};

const NB: Strings = {
  modes: { digits: "Sifre", backwards: "Sifre baklengs", grid: "Ruter i rekkefølge" },
  modeGroup: "Testtype",
  best: "Rekord:",
  length: "Lengde",
  lastTry: " · siste forsøk",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "rute" : "ruter") : (n === 1 ? "siffer" : "sifre")}`,
  unitWord: (m) => (m === "grid" ? "ruter" : "sifre"),
  cell: (n) => `Rute ${n}`,
  typeInOrder: "Skriv sifrene i samme rekkefølge",
  typeReverse: "Skriv sifrene i omvendt rekkefølge",
  check: "Sjekk",
  tapInOrder: (d, t) => `Trykk på rutene i samme rekkefølge (${d}/${t})`,
  intro: {
    grid: "Rutene lyser opp én om gangen. Trykk så på dem i samme rekkefølge.",
    backwards: "Sifrene vises ett om gangen. Skriv dem så baklengs: 4 7 1 blir 174.",
    digits: "Sifrene vises ett om gangen. Skriv dem så i samme rekkefølge.",
  },
  start: "Start",
  correct: "Riktig!",
  notQuite: "Nesten",
  next: (w) => `Neste: ${w}.`,
  sequenceWas: "Rekkefølgen var",
  cellsOrder: " (rutene telt fra venstre mot høyre, ovenfra og ned)",
  oneMore: (w) => `. Ett forsøk til med ${w}.`,
  cont: "Fortsett",
  yourSpan: "Hukommelsesspennet ditt",
  tryAgain: "Én gang til",
  typical: {
    digits: "De fleste voksne husker 6 til 8 sifre i riktig rekkefølge.",
    backwards: "Baklengs er vanskeligere: de fleste voksne klarer 4 til 6 sifre.",
    grid: "I slike rekkefølgeoppgaver gjentar de fleste voksne 5 til 7 ruter.",
  },
  note: (m) =>
    `Hvert riktige svar legger til ${m === "grid" ? "én rute" : "ett siffer"}. Du har to forsøk per lengde; to feil på rad avslutter testen. Det beste spennet ditt lagres på denne enheten.`,
};

const FI: Strings = {
  modes: { digits: "Numerot", backwards: "Numerot takaperin", grid: "Ruudut järjestyksessä" },
  modeGroup: "Testin tyyppi",
  best: "Ennätys:",
  length: "Pituus",
  lastTry: " · viimeinen yritys",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "ruutu" : "ruutua") : (n === 1 ? "numero" : "numeroa")}`,
  unitWord: (m) => (m === "grid" ? "ruutua" : "numeroa"),
  cell: (n) => `Ruutu ${n}`,
  typeInOrder: "Kirjoita numerot samassa järjestyksessä",
  typeReverse: "Kirjoita numerot käänteisessä järjestyksessä",
  check: "Tarkista",
  tapInOrder: (d, t) => `Napauta ruutuja samassa järjestyksessä (${d}/${t})`,
  intro: {
    grid: "Ruudut syttyvät yksi kerrallaan. Napauta ne sitten samassa järjestyksessä.",
    backwards: "Numerot näytetään yksi kerrallaan. Kirjoita ne sitten takaperin: 4 7 1 on 174.",
    digits: "Numerot näytetään yksi kerrallaan. Kirjoita ne sitten samassa järjestyksessä.",
  },
  start: "Aloita",
  correct: "Oikein!",
  notQuite: "Melkein",
  next: (w) => `Seuraavaksi: ${w}.`,
  sequenceWas: "Järjestys oli",
  cellsOrder: " (ruudut numeroitu vasemmalta oikealle, ylhäältä alas)",
  oneMore: (w) => `. Vielä yksi yritys: ${w}.`,
  cont: "Jatka",
  yourSpan: "Muistijänteesi",
  tryAgain: "Uudelleen",
  typical: {
    digits: "Useimmat aikuiset muistavat 6–8 numeroa oikeassa järjestyksessä.",
    backwards: "Takaperin on vaikeampaa: useimmat aikuiset selviävät 4–6 numerosta.",
    grid: "Tällaisissa järjestystehtävissä useimmat aikuiset toistavat 5–7 ruutua.",
  },
  note: (m) =>
    `Jokainen oikea vastaus lisää ${m === "grid" ? "yhden ruudun" : "yhden numeron"}. Kullakin pituudella on kaksi yritystä; kaksi virhettä peräkkäin päättää testin. Paras muistijänteesi tallentuu tähän laitteeseen.`,
};

const SK: Strings = {
  modes: { digits: "Číslice", backwards: "Číslice odzadu", grid: "Poradie políčok" },
  modeGroup: "Režim testu",
  best: "Rekord:",
  length: "Dĺžka",
  lastTry: " · posledný pokus",
  unit: (m, n) => `${n} ${m === "grid" ? pluralCs(n, "políčko", "políčka", "políčok") : pluralCs(n, "číslica", "číslice", "číslic")}`,
  unitWord: (m) => (m === "grid" ? "políčok" : "číslic"),
  cell: (n) => `Políčko ${n}`,
  typeInOrder: "Napíšte číslice v rovnakom poradí",
  typeReverse: "Napíšte číslice v opačnom poradí",
  check: "Skontrolovať",
  tapInOrder: (d, t) => `Ťuknite na políčka v rovnakom poradí (${d}/${t})`,
  intro: {
    grid: "Políčka sa rozsvecujú jedno po druhom. Potom na ne ťuknite v rovnakom poradí.",
    backwards: "Číslice sa objavujú jedna po druhej. Potom ich napíšte odzadu: zo 4 7 1 je 174.",
    digits: "Číslice sa objavujú jedna po druhej. Potom ich napíšte v rovnakom poradí.",
  },
  start: "Štart",
  correct: "Správne!",
  notQuite: "Tesne vedľa",
  next: (w) => `Ďalej: ${w}.`,
  sequenceWas: "Rad bol",
  cellsOrder: " (políčka počítané zľava doprava, zhora nadol)",
  oneMore: (w) => `. Ešte jeden pokus s dĺžkou ${w}.`,
  cont: "Pokračovať",
  yourSpan: "Váš pamäťový rozsah",
  tryAgain: "Znova",
  typical: {
    digits: "Väčšina dospelých si zapamätá 6 až 8 číslic v správnom poradí.",
    backwards: "Odzadu je to ťažšie: väčšina dospelých zvládne 4 až 6 číslic.",
    grid: "V takýchto úlohách na poradie zopakuje väčšina dospelých 5 až 7 políčok.",
  },
  note: (m) =>
    `Každá správna odpoveď pridá ${m === "grid" ? "jedno políčko" : "jednu číslicu"}. Na každú dĺžku máte dva pokusy; po dvoch chybách za sebou test skončí. Najlepší rozsah sa uloží v tomto zariadení.`,
};

const HR: Strings = {
  modes: { digits: "Brojke", backwards: "Brojke unatrag", grid: "Redoslijed polja" },
  modeGroup: "Način testa",
  best: "Rekord:",
  length: "Duljina",
  lastTry: " · zadnji pokušaj",
  unit: (m, n) => `${n} ${m === "grid" ? pluralRu(n, "polje", "polja", "polja") : pluralRu(n, "brojka", "brojke", "brojki")}`,
  unitWord: (m) => (m === "grid" ? "polja" : "brojki"),
  cell: (n) => `Polje ${n}`,
  typeInOrder: "Upišite brojke istim redoslijedom",
  typeReverse: "Upišite brojke obrnutim redoslijedom",
  check: "Provjeri",
  tapInOrder: (d, t) => `Dodirnite polja istim redoslijedom (${d}/${t})`,
  intro: {
    grid: "Polja svijetle jedno za drugim. Zatim ih dodirnite istim redoslijedom.",
    backwards: "Brojke se pojavljuju jedna za drugom. Zatim ih upišite unatrag: od 4 7 1 nastaje 174.",
    digits: "Brojke se pojavljuju jedna za drugom. Zatim ih upišite istim redoslijedom.",
  },
  start: "Start",
  correct: "Točno!",
  notQuite: "Za dlaku",
  next: (w) => `Dalje: ${w}.`,
  sequenceWas: "Niz je bio",
  cellsOrder: " (polja brojena slijeva nadesno, odozgo prema dolje)",
  oneMore: (w) => `. Još jedan pokušaj s duljinom ${w}.`,
  cont: "Nastavi",
  yourSpan: "Vaš raspon pamćenja",
  tryAgain: "Ponovno",
  typical: {
    digits: "Većina odraslih zapamti 6 do 8 brojki točnim redoslijedom.",
    backwards: "Unatrag je teže: većina odraslih uspije s 4 do 6 brojki.",
    grid: "U ovakvim zadacima redoslijeda većina odraslih ponovi 5 do 7 polja.",
  },
  note: (m) =>
    `Svaki točan odgovor dodaje ${m === "grid" ? "jedno polje" : "jednu brojku"}. Za svaku duljinu imate dva pokušaja; nakon dvije pogreške zaredom test završava. Najbolji raspon sprema se na ovom uređaju.`,
};
const BG: Strings = {
  modes: { digits: "Цифри", backwards: "Цифри наобратно", grid: "Ред на полетата" },
  modeGroup: "Вид тест",
  best: "Рекорд:",
  length: "Дължина",
  lastTry: " · последен опит",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "поле" : "полета") : (n === 1 ? "цифра" : "цифри")}`,
  unitWord: (m) => (m === "grid" ? "полета" : "цифри"),
  cell: (n) => `Поле ${n}`,
  typeInOrder: "Въведете цифрите в същия ред",
  typeReverse: "Въведете цифрите в обратен ред",
  check: "Провери",
  tapInOrder: (d, t) => `Докоснете полетата в същия ред (${d}/${t})`,
  intro: {
    grid: "Полетата светват едно след друго. После ги докоснете в същия ред.",
    backwards: "Цифрите се появяват една след друга. После ги въведете наобратно: от 4 7 1 става 174.",
    digits: "Цифрите се появяват една след друга. После ги въведете в същия ред.",
  },
  start: "Старт",
  correct: "Вярно!",
  notQuite: "Почти",
  next: (w) => `Следва: ${w}.`,
  sequenceWas: "Редицата беше",
  cellsOrder: " (полетата са номерирани отляво надясно, отгоре надолу)",
  oneMore: (w) => `. Още един опит с дължина ${w}.`,
  cont: "Продължи",
  yourSpan: "Вашият обем на паметта",
  tryAgain: "Отново",
  typical: {
    digits: "Повечето възрастни запомнят от 6 до 8 цифри в правилния ред.",
    backwards: "Наобратно е по-трудно: повечето възрастни се справят с 4 до 6 цифри.",
    grid: "В такива задачи за ред повечето възрастни повтарят от 5 до 7 полета.",
  },
  note: (m) =>
    `Всеки верен отговор добавя ${m === "grid" ? "още едно поле" : "още една цифра"}. За всяка дължина имате два опита; след две грешки подред тестът приключва. Най-добрият резултат се пази на това устройство.`,
};
const MK: Strings = {
  modes: { digits: "Цифри", backwards: "Цифри наназад", grid: "Редослед на полињата" },
  modeGroup: "Вид тест",
  best: "Рекорд:",
  length: "Должина",
  lastTry: " · последен обид",
  unit: (m, n) => `${n} ${m === "grid" ? (n % 10 === 1 && n % 100 !== 11 ? "поле" : "полиња") : (n % 10 === 1 && n % 100 !== 11 ? "цифра" : "цифри")}`,
  unitWord: (m) => (m === "grid" ? "полиња" : "цифри"),
  cell: (n) => `Поле ${n}`,
  typeInOrder: "Внесете ги цифрите по истиот редослед",
  typeReverse: "Внесете ги цифрите по обратен редослед",
  check: "Провери",
  tapInOrder: (d, t) => `Допрете ги полињата по истиот редослед (${d}/${t})`,
  intro: {
    grid: "Полињата светнуваат едно по друго. Потоа допрете ги по истиот редослед.",
    backwards: "Цифрите се појавуваат една по друга. Потоа внесете ги наназад: од 4 7 1 станува 174.",
    digits: "Цифрите се појавуваат една по друга. Потоа внесете ги по истиот редослед.",
  },
  start: "Почни",
  correct: "Точно!",
  notQuite: "Речиси",
  next: (w) => `Следно: ${w}.`,
  sequenceWas: "Низата беше",
  cellsOrder: " (полињата се нумерирани одлево надесно, одозгора надолу)",
  oneMore: (w) => `. Уште еден обид со должина ${w}.`,
  cont: "Продолжи",
  yourSpan: "Вашиот обем на меморијата",
  tryAgain: "Повторно",
  typical: {
    digits: "Повеќето возрасни паметат од 6 до 8 цифри по точен редослед.",
    backwards: "Наназад е потешко: повеќето возрасни успеваат со 4 до 6 цифри.",
    grid: "Во вакви задачи за редослед повеќето возрасни повторуваат од 5 до 7 полиња.",
  },
  note: (m) =>
    `Секој точен одговор додава ${m === "grid" ? "уште едно поле" : "уште една цифра"}. За секоја должина имате два обида; по две грешки по ред тестот завршува. Најдобриот резултат се чува на овој уред.`,
};

const TG: Strings = {
  modes: { digits: "Рақамҳо", backwards: "Рақамҳо баръакс", grid: "Тартиби катакҳо" },
  modeGroup: "Навъи тест",
  best: "Рекорд:",
  length: "Дарозӣ",
  lastTry: " · кӯшиши охирин",
  unit: (m, n) => `${n} ${m === "grid" ? "катак" : "рақам"}`,
  unitWord: (m) => (m === "grid" ? "катак" : "рақам"),
  cell: (n) => `Катаки ${n}`,
  typeInOrder: "Рақамҳоро бо ҳамон тартиб ворид кунед",
  typeReverse: "Рақамҳоро бо тартиби баръакс ворид кунед",
  check: "Санҷидан",
  tapInOrder: (d, t) => `Катакҳоро бо ҳамон тартиб пахш кунед (${d}/${t})`,
  intro: {
    grid: "Катакҳо яке пас аз дигаре равшан мешаванд. Баъд онҳоро бо ҳамон тартиб пахш кунед.",
    backwards: "Рақамҳо яке пас аз дигаре пайдо мешаванд. Баъд онҳоро баръакс ворид кунед: аз 4 7 1 мешавад 174.",
    digits: "Рақамҳо яке пас аз дигаре пайдо мешаванд. Баъд онҳоро бо ҳамон тартиб ворид кунед.",
  },
  start: "Оғоз",
  correct: "Дуруст!",
  notQuite: "Қариб",
  next: (w) => `Минбаъд: ${w}.`,
  sequenceWas: "Пайдарпаӣ чунин буд",
  cellsOrder: " (катакҳо аз чап ба рост, аз боло ба поён рақамгузорӣ шудаанд)",
  oneMore: (w) => `. Боз як кӯшиш бо дарозии ${w}.`,
  cont: "Идома додан",
  yourSpan: "Ҳаҷми хотираи шумо",
  tryAgain: "Боз як бор",
  typical: {
    digits: "Аксари калонсолон аз 6 то 8 рақамро бо тартиби дуруст дар хотир нигоҳ медоранд.",
    backwards: "Баръакс душвортар аст: аксари калонсолон 4 то 6 рақамро аз уҳда мебароянд.",
    grid: "Дар чунин супоришҳо барои тартиб аксари калонсолон 5 то 7 катакро такрор мекунанд.",
  },
  note: (m) =>
    `Ҳар ҷавоби дуруст ${m === "grid" ? "боз як катак" : "боз як рақам"} илова мекунад. Барои ҳар дарозӣ ду кӯшиш доред; пас аз ду хатои пайдарпай тест тамом мешавад. Беҳтарин натиҷа дар ҳамин дастгоҳ нигоҳ дошта мешавад.`,
};
const SR: Strings = {
  modes: { digits: "Цифре", backwards: "Цифре уназад", grid: "Редослед поља" },
  modeGroup: "Врста теста",
  best: "Рекорд:",
  length: "Дужина",
  lastTry: " · последњи покушај",
  unit: (m, n) => `${n} ${m === "grid" ? pluralRu(n, "поље", "поља", "поља") : pluralRu(n, "цифра", "цифре", "цифара")}`,
  unitWord: (m) => (m === "grid" ? "поља" : "цифара"),
  cell: (n) => `Поље ${n}`,
  typeInOrder: "Унесите цифре истим редом",
  typeReverse: "Унесите цифре обрнутим редом",
  check: "Провери",
  tapInOrder: (d, t) => `Додирните поља истим редом (${d}/${t})`,
  intro: {
    grid: "Поља се пале једно за другим. Затим их додирните истим редом.",
    backwards: "Цифре се појављују једна за другом. Затим их унесите уназад: од 4 7 1 постаје 174.",
    digits: "Цифре се појављују једна за другом. Затим их унесите истим редом.",
  },
  start: "Старт",
  correct: "Тачно!",
  notQuite: "Скоро",
  next: (w) => `Следеће: ${w}.`,
  sequenceWas: "Низ је био",
  cellsOrder: " (поља су нумерисана слева надесно, одозго надоле)",
  oneMore: (w) => `. Још један покушај са дужином ${w}.`,
  cont: "Настави",
  yourSpan: "Ваш распон памћења",
  tryAgain: "Поново",
  typical: {
    digits: "Већина одраслих запамти 6 до 8 цифара тачним редом.",
    backwards: "Уназад је теже: већина одраслих савлада 4 до 6 цифара.",
    grid: "У оваквим задацима са редоследом већина одраслих понови 5 до 7 поља.",
  },
  note: (m) =>
    `Сваки тачан одговор додаје ${m === "grid" ? "још једно поље" : "још једну цифру"}. За сваку дужину имате два покушаја; после две грешке заредом тест се завршава. Најбољи резултат се чува на овом уређају.`,
};
const SL: Strings = {
  modes: { digits: "Števke", backwards: "Števke nazaj", grid: "Vrstni red polj" },
  modeGroup: "Vrsta testa",
  best: "Rekord:",
  length: "Dolžina",
  lastTry: " · zadnji poskus",
  unit: (m, n) => `${n} ${m === "grid" ? pluralSl(n, "polje", "polji", "polja", "polj") : pluralSl(n, "števka", "števki", "števke", "števk")}`,
  unitWord: (m) => (m === "grid" ? "polj" : "števk"),
  cell: (n) => `Polje ${n}`,
  typeInOrder: "Vpiši števke v istem vrstnem redu",
  typeReverse: "Vpiši števke v obratnem vrstnem redu",
  check: "Preveri",
  tapInOrder: (d, t) => `Tapni polja v istem vrstnem redu (${d}/${t})`,
  intro: {
    grid: "Polja zasvetijo eno za drugim. Nato jih tapni v istem vrstnem redu.",
    backwards: "Števke se prikažejo ena za drugo. Nato jih vpiši nazaj: iz 4 7 1 postane 174.",
    digits: "Števke se prikažejo ena za drugo. Nato jih vpiši v istem vrstnem redu.",
  },
  start: "Začni",
  correct: "Pravilno!",
  notQuite: "Skoraj",
  next: (w) => `Naslednje: ${w}.`,
  sequenceWas: "Zaporedje je bilo",
  cellsOrder: " (polja so oštevilčena od leve proti desni, od zgoraj navzdol)",
  oneMore: (w) => `. Še en poskus z dolžino ${w}.`,
  cont: "Nadaljuj",
  yourSpan: "Tvoj obseg spomina",
  tryAgain: "Znova",
  typical: {
    digits: "Večina odraslih si zapomni 6 do 8 števk v pravem vrstnem redu.",
    backwards: "Nazaj je težje: večina odraslih zmore 4 do 6 števk.",
    grid: "Pri takih nalogah z vrstnim redom večina odraslih ponovi 5 do 7 polj.",
  },
  note: (m) =>
    `Vsak pravilen odgovor doda ${m === "grid" ? "še eno polje" : "še eno števko"}. Za vsako dolžino imaš dva poskusa; po dveh napakah zapored se test konča. Najboljši rezultat se shrani v tej napravi.`,
};
const LT: Strings = {
  modes: { digits: "Skaitmenys", backwards: "Skaitmenys atbulai", grid: "Langelių tvarka" },
  modeGroup: "Testo tipas",
  best: "Rekordas:",
  length: "Ilgis",
  lastTry: " · paskutinis bandymas",
  unit: (m, n) => `${n} ${m === "grid" ? pluralLt(n, "langelis", "langeliai", "langelių") : pluralLt(n, "skaitmuo", "skaitmenys", "skaitmenų")}`,
  unitWord: (m, n) => (m === "grid" ? pluralLt(n, "langelis", "langeliai", "langelių") : pluralLt(n, "skaitmuo", "skaitmenys", "skaitmenų")),
  cell: (n) => `Langelis ${n}`,
  typeInOrder: "Įveskite skaitmenis ta pačia tvarka",
  typeReverse: "Įveskite skaitmenis atvirkštine tvarka",
  check: "Tikrinti",
  tapInOrder: (d, t) => `Bakstelėkite langelius ta pačia tvarka (${d}/${t})`,
  intro: {
    grid: "Langeliai užsidega vienas po kito. Tada bakstelėkite juos ta pačia tvarka.",
    backwards: "Skaitmenys rodomi vienas po kito. Tada įveskite juos atbulai: iš 4 7 1 gaunasi 174.",
    digits: "Skaitmenys rodomi vienas po kito. Tada įveskite juos ta pačia tvarka.",
  },
  start: "Pradėti",
  correct: "Teisingai!",
  notQuite: "Beveik",
  next: (w) => `Toliau: ${w}.`,
  sequenceWas: "Seka buvo",
  cellsOrder: " (langeliai numeruojami iš kairės į dešinę, iš viršaus į apačią)",
  oneMore: (w) => `. Dar vienas bandymas: ${w}.`,
  cont: "Toliau",
  yourSpan: "Jūsų atminties apimtis",
  tryAgain: "Dar kartą",
  typical: {
    digits: "Dauguma suaugusiųjų teisinga tvarka įsimena 6–8 skaitmenis.",
    backwards: "Atbulai sunkiau: dauguma suaugusiųjų įveikia 4–6 skaitmenis.",
    grid: "Tokiose tvarkos užduotyse dauguma suaugusiųjų pakartoja 5–7 langelius.",
  },
  note: (m) =>
    `Kiekvienas teisingas atsakymas prideda ${m === "grid" ? "dar vieną langelį" : "dar vieną skaitmenį"}. Kiekvienam ilgiui turite du bandymus; po dviejų klaidų iš eilės testas baigiasi. Geriausias rezultatas išsaugomas šiame įrenginyje.`,
};
const LV: Strings = {
  modes: { digits: "Cipari", backwards: "Cipari atpakaļgaitā", grid: "Rūtiņu secība" },
  modeGroup: "Testa veids",
  best: "Rekords:",
  length: "Garums",
  lastTry: " · pēdējais mēģinājums",
  unit: (m, n) => `${n} ${m === "grid" ? pluralLv(n, "rūtiņa", "rūtiņas") : pluralLv(n, "cipars", "cipari")}`,
  unitWord: (m, n) => (m === "grid" ? pluralLv(n, "rūtiņa", "rūtiņas") : pluralLv(n, "cipars", "cipari")),
  cell: (n) => `Rūtiņa ${n}`,
  typeInOrder: "Ievadiet ciparus tādā pašā secībā",
  typeReverse: "Ievadiet ciparus pretējā secībā",
  check: "Pārbaudīt",
  tapInOrder: (d, t) => `Pieskarieties rūtiņām tādā pašā secībā (${d}/${t})`,
  intro: {
    grid: "Rūtiņas iedegas viena pēc otras. Pēc tam pieskarieties tām tādā pašā secībā.",
    backwards: "Cipari parādās viens pēc otra. Pēc tam ievadiet tos atpakaļgaitā: no 4 7 1 sanāk 174.",
    digits: "Cipari parādās viens pēc otra. Pēc tam ievadiet tos tādā pašā secībā.",
  },
  start: "Sākt",
  correct: "Pareizi!",
  notQuite: "Gandrīz",
  next: (w) => `Tālāk: ${w}.`,
  sequenceWas: "Virkne bija",
  cellsOrder: " (rūtiņas numurētas no kreisās uz labo, no augšas uz leju)",
  oneMore: (w) => `. Vēl viens mēģinājums: ${w}.`,
  cont: "Turpināt",
  yourSpan: "Jūsu atmiņas apjoms",
  tryAgain: "Vēlreiz",
  typical: {
    digits: "Lielākā daļa pieaugušo pareizā secībā atceras 6–8 ciparus.",
    backwards: "Atpakaļgaitā ir grūtāk: lielākā daļa pieaugušo tiek galā ar 4–6 cipariem.",
    grid: "Šādos secības uzdevumos lielākā daļa pieaugušo atkārto 5–7 rūtiņas.",
  },
  note: (m) =>
    `Katra pareiza atbilde pievieno ${m === "grid" ? "vēl vienu rūtiņu" : "vēl vienu ciparu"}. Katram garumam ir divi mēģinājumi; pēc divām kļūdām pēc kārtas tests beidzas. Labākais rezultāts tiek saglabāts šajā ierīcē.`,
};
const ET: Strings = {
  modes: { digits: "Numbrid", backwards: "Numbrid tagurpidi", grid: "Ruutude järjekord" },
  modeGroup: "Testi tüüp",
  best: "Rekord:",
  length: "Pikkus",
  lastTry: " · viimane katse",
  unit: (m, n) => `${n} ${m === "grid" ? pluralEt(n, "ruut", "ruutu") : pluralEt(n, "number", "numbrit")}`,
  unitWord: (m, n) => (m === "grid" ? pluralEt(n, "ruut", "ruutu") : pluralEt(n, "number", "numbrit")),
  cell: (n) => `Ruut ${n}`,
  typeInOrder: "Sisesta numbrid samas järjekorras",
  typeReverse: "Sisesta numbrid vastupidises järjekorras",
  check: "Kontrolli",
  tapInOrder: (d, t) => `Puuduta ruute samas järjekorras (${d}/${t})`,
  intro: {
    grid: "Ruudud süttivad üksteise järel. Seejärel puuduta neid samas järjekorras.",
    backwards: "Numbrid ilmuvad üksteise järel. Seejärel sisesta need tagurpidi: 4 7 1 asemel 174.",
    digits: "Numbrid ilmuvad üksteise järel. Seejärel sisesta need samas järjekorras.",
  },
  start: "Alusta",
  correct: "Õige!",
  notQuite: "Peaaegu",
  next: (w) => `Edasi: ${w}.`,
  sequenceWas: "Jada oli",
  cellsOrder: " (ruudud on nummerdatud vasakult paremale, ülevalt alla)",
  oneMore: (w) => `. Veel üks katse: ${w}.`,
  cont: "Jätka",
  yourSpan: "Sinu mälumaht",
  tryAgain: "Uuesti",
  typical: {
    digits: "Enamik täiskasvanuid mäletab õiges järjekorras 6–8 numbrit.",
    backwards: "Tagurpidi on raskem: enamik täiskasvanuid saab hakkama 4–6 numbriga.",
    grid: "Sellistes järjekorraülesannetes kordab enamik täiskasvanuid 5–7 ruutu.",
  },
  note: (m) =>
    `Iga õige vastus lisab ${m === "grid" ? "veel ühe ruudu" : "veel ühe numbri"}. Igal pikkusel on kaks katset; pärast kahte järjestikust viga test lõpeb. Parim tulemus salvestatakse selles seadmes.`,
};
const MS: Strings = {
  modes: { digits: "Nombor", backwards: "Nombor terbalik", grid: "Urutan petak" },
  modeGroup: "Jenis ujian",
  best: "Rekod:",
  length: "Panjang",
  lastTry: " · cubaan terakhir",
  unit: (m, n) => `${n} ${m === "grid" ? "petak" : "nombor"}`,
  unitWord: (m) => (m === "grid" ? "petak" : "nombor"),
  cell: (n) => `Petak ${n}`,
  typeInOrder: "Masukkan nombor mengikut urutan yang sama",
  typeReverse: "Masukkan nombor mengikut urutan terbalik",
  check: "Semak",
  tapInOrder: (d, t) => `Sentuh petak mengikut urutan yang sama (${d}/${t})`,
  intro: {
    grid: "Petak menyala satu demi satu. Kemudian sentuh petak itu mengikut urutan yang sama.",
    backwards: "Nombor muncul satu demi satu. Kemudian masukkan secara terbalik: untuk 4 7 1, taip 174.",
    digits: "Nombor muncul satu demi satu. Kemudian masukkan mengikut urutan yang sama.",
  },
  start: "Mula",
  correct: "Betul!",
  notQuite: "Hampir",
  next: (w) => `Seterusnya: ${w}.`,
  sequenceWas: "Urutannya ialah",
  cellsOrder: " (petak dinombor dari kiri ke kanan, atas ke bawah)",
  oneMore: (w) => `. Satu cubaan lagi: ${w}.`,
  cont: "Teruskan",
  yourSpan: "Rentang ingatan anda",
  tryAgain: "Cuba lagi",
  typical: {
    digits: "Kebanyakan orang dewasa mengingat 6–8 nombor mengikut urutan.",
    backwards: "Secara terbalik lebih sukar: kebanyakan orang dewasa mampu 4–6 nombor.",
    grid: "Dalam tugasan urutan seperti ini, kebanyakan orang dewasa mengulang 5–7 petak.",
  },
  note: (m) =>
    `Setiap jawapan betul menambah ${m === "grid" ? "satu petak lagi" : "satu nombor lagi"}. Setiap panjang ada dua cubaan; selepas dua kesilapan berturut-turut ujian tamat. Keputusan terbaik disimpan pada peranti ini.`,
};
// العربية (05.12.2026): في الصفحة RTL تُرقَّم خلايا الشبكة من اليمين إلى اليسار (الشبكة تنعكس مع اتجاه الصفحة)،
// والتسلسل في الإجابة يُعرض LTR (dir="ltr" أدناه) ليطابق ما كُتب في الحقل.
const arUnit = (m: Mode, n: number) =>
  m === "grid" ? countAr(n, "خانة واحدة", "خانتان", "خانات", "خانة") : countAr(n, "رقم واحد", "رقمان", "أرقام", "رقمًا");
const AR: Strings = {
  modes: { digits: "أرقام", backwards: "أرقام بالعكس", grid: "خانات الشبكة" },
  modeGroup: "نوع الاختبار",
  best: "أفضل نتيجة:",
  length: "الطول",
  lastTry: " · المحاولة الأخيرة",
  unit: (m, n) => arUnit(m, n),
  unitWord: (m, n) => {
    const few = n % 100 >= 3 && n % 100 <= 10;
    if (m === "grid") return few ? "خانات" : "خانة";
    return few ? "أرقام" : n >= 11 ? "رقمًا" : "رقم";
  },
  cell: (n) => `الخانة ${n}`,
  typeInOrder: "اكتب الأرقام بالترتيب نفسه",
  typeReverse: "اكتب الأرقام بالترتيب المعكوس",
  check: "تحقّق",
  tapInOrder: (d, t) => `اضغط الخانات بالترتيب نفسه (${d}/${t})`,
  intro: {
    grid: "تضيء الخانات واحدة بعد الأخرى. ثم اضغط عليها بالترتيب نفسه.",
    backwards: "تظهر الأرقام واحدًا تلو الآخر. ثم اكتبها بالعكس: إذا ظهر 4 ثم 7 ثم 1، فاكتب 174.",
    digits: "تظهر الأرقام واحدًا تلو الآخر. ثم اكتبها بالترتيب نفسه.",
  },
  start: "ابدأ",
  correct: "صحيح!",
  notQuite: "ليس تمامًا",
  next: (w) => `التالي: ${w}.`,
  sequenceWas: "كان التسلسل",
  cellsOrder: " (الخانات مرقّمة من اليمين إلى اليسار ومن الأعلى إلى الأسفل)",
  oneMore: (w) => `. محاولة أخرى مع ${w}.`,
  cont: "متابعة",
  yourSpan: "مدى ذاكرتك",
  tryAgain: "حاول مجددًا",
  typical: {
    digits: "يتذكّر معظم البالغين من 6 إلى 8 أرقام بالترتيب.",
    backwards: "التكرار بالعكس أصعب: يتذكّر معظم البالغين من 4 إلى 6 أرقام.",
    grid: "في مهام التسلسل المشابهة، يكرّر معظم البالغين من 5 إلى 7 خانات.",
  },
  note: (m) =>
    `كل إجابة صحيحة تضيف ${m === "grid" ? "خانة واحدة" : "رقمًا واحدًا"}. لكل طول محاولتان، وينتهي الاختبار بعد خطأين متتاليين. تُحفظ أفضل نتيجة على هذا الجهاز.`,
};
const FIL: Strings = {
  modes: { digits: "Mga numero", backwards: "Baligtad na numero", grid: "Sunod-sunod na kahon" },
  modeGroup: "Uri ng test",
  best: "Rekord:",
  length: "Haba",
  lastTry: " · huling subok",
  unit: (m, n) => `${n} ${m === "grid" ? "kahon" : "numero"}`,
  unitWord: (m) => (m === "grid" ? "kahon" : "numero"),
  cell: (n) => `Kahon ${n}`,
  typeInOrder: "Ilagay ang mga numero sa parehong pagkakasunod",
  typeReverse: "Ilagay ang mga numero nang pabaligtad",
  check: "Suriin",
  tapInOrder: (d, t) => `Pindutin ang mga kahon sa parehong pagkakasunod (${d}/${t})`,
  intro: {
    grid: "Iilaw ang mga kahon isa-isa. Pagkatapos, pindutin ang mga ito sa parehong pagkakasunod.",
    backwards: "Lalabas ang mga numero isa-isa. Pagkatapos, ilagay ang mga ito nang pabaligtad: para sa 4 7 1, i-type ang 174.",
    digits: "Lalabas ang mga numero isa-isa. Pagkatapos, ilagay ang mga ito sa parehong pagkakasunod.",
  },
  start: "Simulan",
  correct: "Tama!",
  notQuite: "Malapit na",
  next: (w) => `Susunod: ${w}.`,
  sequenceWas: "Ang pagkakasunod ay",
  cellsOrder: " (nakanumero ang mga kahon mula kaliwa pakanan, itaas pababa)",
  oneMore: (w) => `. Isa pang subok: ${w}.`,
  cont: "Magpatuloy",
  yourSpan: "Ang memory span mo",
  tryAgain: "Subukan ulit",
  typical: {
    digits: "Karamihan sa matatanda ay nakakatanda ng 6–8 numero nang sunod-sunod.",
    backwards: "Mas mahirap ang pabaligtad: karamihan sa matatanda ay kaya ang 4–6 na numero.",
    grid: "Sa ganitong gawain, karamihan sa matatanda ay nakakaulit ng 5–7 kahon.",
  },
  note: (m) =>
    `Bawat tamang sagot ay nagdadagdag ng ${m === "grid" ? "isa pang kahon" : "isa pang numero"}. May dalawang subok bawat haba; matatapos ang test pagkatapos ng dalawang sunod na mali. Naka-save sa device na ito ang pinakamagandang resulta.`,
};

const CA: Strings = {
  modes: { digits: "Xifres", backwards: "Xifres a la inversa", grid: "Seqüència de caselles" },
  modeGroup: "Tipus de test",
  best: "Rècord:",
  length: "Longitud",
  lastTry: " · darrer intent",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "casella" : "caselles") : (n === 1 ? "xifra" : "xifres")}`,
  unitWord: (m) => (m === "grid" ? "caselles" : "xifres"),
  cell: (n) => `Casella ${n}`,
  typeInOrder: "Escriu les xifres en el mateix ordre",
  typeReverse: "Escriu les xifres en ordre invers",
  check: "Comprova",
  tapInOrder: (d, t) => `Toca les caselles en el mateix ordre (${d}/${t})`,
  intro: {
    grid: "Les caselles s'il·luminen una darrere l'altra. Després, toca-les en el mateix ordre.",
    backwards: "Les xifres apareixen una darrere l'altra. Després, escriu-les a la inversa: per a 4 7 1, escriu 174.",
    digits: "Les xifres apareixen una darrere l'altra. Després, escriu-les en el mateix ordre.",
  },
  start: "Comença",
  correct: "Correcte!",
  notQuite: "Gairebé",
  next: (w) => `Següent: ${w}.`,
  sequenceWas: "La seqüència era",
  cellsOrder: " (caselles numerades d'esquerra a dreta, de dalt a baix)",
  oneMore: (w) => `. Un intent més: ${w}.`,
  cont: "Continua",
  yourSpan: "La teva amplitud de memòria",
  tryAgain: "Torna-ho a provar",
  typical: {
    digits: "La majoria d'adults recorden 6–8 xifres en ordre.",
    backwards: "A la inversa és més difícil: la majoria d'adults en recorden 4–6.",
    grid: "En tasques de seqüència com aquesta, la majoria d'adults repeteixen 5–7 caselles.",
  },
  note: (m) =>
    `Cada resposta correcta afegeix ${m === "grid" ? "una casella més" : "una xifra més"}. Cada longitud té dos intents; després de dos errors seguits, el test s'acaba. El millor resultat es desa en aquest dispositiu.`,
};

const HE: Strings = {
  modes: { digits: "ספרות", backwards: "ספרות מהסוף", grid: "רצף משבצות" },
  modeGroup: "סוג המבחן",
  best: "שיא:",
  length: "אורך",
  lastTry: " · ניסיון אחרון",
  unit: (m, n) => (m === "grid" ? (n === 1 ? "משבצת אחת" : `${n} משבצות`) : (n === 1 ? "ספרה אחת" : `${n} ספרות`)),
  unitWord: (m) => (m === "grid" ? "משבצות" : "ספרות"),
  cell: (n) => `משבצת ${n}`,
  typeInOrder: "להקליד את הספרות באותו סדר",
  typeReverse: "להקליד את הספרות בסדר הפוך",
  check: "בדיקה",
  tapInOrder: (d, t) => `לגעת במשבצות באותו סדר (${d}/${t})`,
  intro: {
    grid: "המשבצות נדלקות אחת אחרי השנייה. אחר כך נוגעים בהן באותו סדר.",
    backwards: "הספרות מופיעות אחת אחרי השנייה. אחר כך מקלידים אותן הפוך: עבור 4 7 1 מקלידים 174.",
    digits: "הספרות מופיעות אחת אחרי השנייה. אחר כך מקלידים אותן באותו סדר.",
  },
  start: "התחלה",
  correct: "נכון!",
  notQuite: "כמעט",
  next: (w) => `הבא: ${w}.`,
  sequenceWas: "הרצף היה",
  cellsOrder: " (המשבצות ממוספרות משמאל לימין, מלמעלה למטה)",
  oneMore: (w) => `. עוד ניסיון: ${w}.`,
  cont: "המשך",
  yourSpan: "טווח הזיכרון שלך",
  tryAgain: "עוד פעם",
  typical: {
    digits: "רוב המבוגרים זוכרים 6–8 ספרות לפי הסדר.",
    backwards: "מהסוף קשה יותר: רוב המבוגרים מצליחים עם 4–6 ספרות.",
    grid: "במשימות רצף כאלה רוב המבוגרים חוזרים על 5–7 משבצות.",
  },
  note: (m) =>
    `כל תשובה נכונה מוסיפה ${m === "grid" ? "עוד משבצת" : "עוד ספרה"}. לכל אורך יש שני ניסיונות; אחרי שתי טעויות ברצף המבחן נגמר. התוצאה הטובה ביותר נשמרת במכשיר הזה.`,
};

const FA: Strings = {
  modes: { digits: "اعداد", backwards: "اعداد معکوس", grid: "ترتیب خانه‌ها" },
  modeGroup: "نوع تست",
  best: "رکورد:",
  length: "طول",
  lastTry: " · آخرین تلاش",
  unit: (m, n) => `${n} ${m === "grid" ? "خانه" : "رقم"}`,
  unitWord: (m) => (m === "grid" ? "خانه" : "رقم"),
  cell: (n) => `خانه‌ی ${n}`,
  typeInOrder: "اعداد را به همان ترتیب وارد کنید",
  typeReverse: "اعداد را به ترتیب معکوس وارد کنید",
  check: "بررسی",
  tapInOrder: (d, t) => `خانه‌ها را به همان ترتیب لمس کنید (${d}/${t})`,
  intro: {
    grid: "خانه‌ها یکی‌یکی روشن می‌شوند. سپس آن‌ها را به همان ترتیب لمس کنید.",
    backwards: "اعداد یکی‌یکی ظاهر می‌شوند. سپس آن‌ها را معکوس وارد کنید: برای 4 7 1 بنویسید 174.",
    digits: "اعداد یکی‌یکی ظاهر می‌شوند. سپس آن‌ها را به همان ترتیب وارد کنید.",
  },
  start: "شروع",
  correct: "درست است!",
  notQuite: "نزدیک بود",
  next: (w) => `بعدی: ${w}.`,
  sequenceWas: "ترتیب این بود:",
  cellsOrder: " (خانه‌ها از چپ به راست و از بالا به پایین شماره خورده‌اند)",
  oneMore: (w) => `. یک تلاش دیگر: ${w}.`,
  cont: "ادامه",
  yourSpan: "دامنه‌ی حافظه‌ی شما",
  tryAgain: "دوباره امتحان کنید",
  typical: {
    digits: "بیشتر بزرگسالان 6 تا 8 رقم را به ترتیب به خاطر می‌سپارند.",
    backwards: "معکوس سخت‌تر است: بیشتر بزرگسالان 4 تا 6 رقم را تکرار می‌کنند.",
    grid: "در چنین تکلیف‌هایی بیشتر بزرگسالان 5 تا 7 خانه را تکرار می‌کنند.",
  },
  note: (m) =>
    `هر پاسخ درست ${m === "grid" ? "یک خانه" : "یک رقم"} اضافه می‌کند. هر طول دو تلاش دارد؛ بعد از دو خطای پشت‌سرهم تست تمام می‌شود. بهترین نتیجه روی همین دستگاه ذخیره می‌شود.`,
};

const UR: Strings = {
  modes: { digits: "ہندسے", backwards: "الٹے ہندسے", grid: "خانوں کی ترتیب" },
  modeGroup: "ٹیسٹ کی قسم",
  best: "ریکارڈ:",
  length: "لمبائی",
  lastTry: " · آخری کوشش",
  unit: (m, n) => `${n} ${m === "grid" ? "خانے" : "ہندسے"}`,
  unitWord: (m) => (m === "grid" ? "خانے" : "ہندسے"),
  cell: (n) => `خانہ ${n}`,
  typeInOrder: "ہندسے اسی ترتیب سے لکھیں",
  typeReverse: "ہندسے الٹی ترتیب سے لکھیں",
  check: "جانچیں",
  tapInOrder: (d, t) => `خانے اسی ترتیب سے دبائیں (${d}/${t})`,
  intro: {
    grid: "خانے ایک ایک کر کے روشن ہوتے ہیں۔ پھر انہیں اسی ترتیب سے دبائیں۔",
    backwards: "ہندسے ایک ایک کر کے آتے ہیں۔ پھر انہیں الٹا لکھیں: 4 7 1 کے لیے 174 لکھیں۔",
    digits: "ہندسے ایک ایک کر کے آتے ہیں۔ پھر انہیں اسی ترتیب سے لکھیں۔",
  },
  start: "شروع کریں",
  correct: "درست!",
  notQuite: "تقریباً",
  next: (w) => `اگلا: ${w}۔`,
  sequenceWas: "ترتیب یہ تھی:",
  cellsOrder: " (خانوں کے نمبر بائیں سے دائیں اور اوپر سے نیچے ہیں)",
  oneMore: (w) => `۔ ایک اور کوشش: ${w}۔`,
  cont: "جاری رکھیں",
  yourSpan: "آپ کی یادداشت کی حد",
  tryAgain: "دوبارہ کوشش کریں",
  typical: {
    digits: "زیادہ تر بالغ افراد 6 سے 8 ہندسے ترتیب سے یاد رکھتے ہیں۔",
    backwards: "الٹا مشکل ہے: زیادہ تر بالغ افراد 4 سے 6 ہندسے دہراتے ہیں۔",
    grid: "ایسے کاموں میں زیادہ تر بالغ افراد 5 سے 7 خانے دہراتے ہیں۔",
  },
  note: (m) =>
    `ہر درست جواب ${m === "grid" ? "ایک خانہ" : "ایک ہندسہ"} بڑھاتا ہے۔ ہر لمبائی کی دو کوششیں ہیں؛ لگاتار دو غلطیوں کے بعد ٹیسٹ ختم۔ بہترین نتیجہ اسی آلے پر محفوظ رہتا ہے۔`,
};

const HI: Strings = {
  modes: { digits: "अंक", backwards: "उल्टे अंक", grid: "खानों का क्रम" },
  modeGroup: "टेस्ट का प्रकार",
  best: "रिकॉर्ड:",
  length: "लंबाई",
  lastTry: " · आख़िरी कोशिश",
  unit: (m, n) => `${n} ${m === "grid" ? "खाने" : "अंक"}`,
  unitWord: (m) => (m === "grid" ? "खाने" : "अंक"),
  cell: (n) => `खाना ${n}`,
  typeInOrder: "अंक उसी क्रम में लिखें",
  typeReverse: "अंक उल्टे क्रम में लिखें",
  check: "जाँचें",
  tapInOrder: (d, t) => `खाने उसी क्रम में दबाएँ (${d}/${t})`,
  intro: {
    grid: "खाने एक-एक करके चमकते हैं। फिर उन्हें उसी क्रम में दबाएँ।",
    backwards: "अंक एक-एक करके आते हैं। फिर उन्हें उल्टा लिखें: 4 7 1 के लिए 174 लिखें।",
    digits: "अंक एक-एक करके आते हैं। फिर उन्हें उसी क्रम में लिखें।",
  },
  start: "शुरू करें",
  correct: "सही!",
  notQuite: "लगभग",
  next: (w) => `अगला: ${w}।`,
  sequenceWas: "क्रम यह था:",
  cellsOrder: " (खानों की गिनती बाएँ से दाएँ और ऊपर से नीचे है)",
  oneMore: (w) => `। एक और कोशिश: ${w}।`,
  cont: "जारी रखें",
  yourSpan: "आपकी याददाश्त की सीमा",
  tryAgain: "फिर से कोशिश करें",
  typical: {
    digits: "ज़्यादातर वयस्क 6 से 8 अंक क्रम से याद रख लेते हैं।",
    backwards: "उल्टा मुश्किल है: ज़्यादातर वयस्क 4 से 6 अंक दोहराते हैं।",
    grid: "ऐसे कामों में ज़्यादातर वयस्क 5 से 7 खाने दोहराते हैं।",
  },
  note: (m) =>
    `हर सही जवाब ${m === "grid" ? "एक खाना" : "एक अंक"} जोड़ता है। हर लंबाई की दो कोशिशें हैं; लगातार दो ग़लतियों के बाद टेस्ट ख़त्म। सबसे अच्छा नतीजा इसी डिवाइस पर सेव रहता है।`,
};

const MR: Strings = {
  modes: { digits: "अंक", backwards: "उलटे अंक", grid: "चौकोनांचा क्रम" },
  modeGroup: "चाचणीचा प्रकार",
  best: "विक्रम:",
  length: "लांबी",
  lastTry: " · शेवटचा प्रयत्न",
  unit: (m, n) => `${n} ${m === "grid" ? "चौकोन" : "अंक"}`,
  unitWord: (m) => (m === "grid" ? "चौकोन" : "अंक"),
  cell: (n) => `चौकोन ${n}`,
  typeInOrder: "अंक त्याच क्रमाने लिहा",
  typeReverse: "अंक उलट्या क्रमाने लिहा",
  check: "तपासा",
  tapInOrder: (d, t) => `चौकोन त्याच क्रमाने दाबा (${d}/${t})`,
  intro: {
    grid: "चौकोन एकेक करून उजळतात. मग ते त्याच क्रमाने दाबा.",
    backwards: "अंक एकेक करून दिसतात. मग ते उलटे लिहा: 4 7 1 साठी 174 लिहा.",
    digits: "अंक एकेक करून दिसतात. मग ते त्याच क्रमाने लिहा.",
  },
  start: "सुरू करा",
  correct: "बरोबर!",
  notQuite: "जवळजवळ",
  next: (w) => `पुढे: ${w}.`,
  sequenceWas: "क्रम असा होता:",
  cellsOrder: " (चौकोनांचे क्रमांक डावीकडून उजवीकडे आणि वरून खाली आहेत)",
  oneMore: (w) => `. आणखी एक प्रयत्न: ${w}.`,
  cont: "पुढे चला",
  yourSpan: "तुमच्या स्मरणशक्तीची मर्यादा",
  tryAgain: "पुन्हा प्रयत्न करा",
  typical: {
    digits: "बहुतेक प्रौढ 6 ते 8 अंक क्रमाने लक्षात ठेवतात.",
    backwards: "उलटे अवघड आहे: बहुतेक प्रौढ 4 ते 6 अंक पुन्हा सांगतात.",
    grid: "अशा कामांत बहुतेक प्रौढ 5 ते 7 चौकोन पुन्हा दाखवतात.",
  },
  note: (m) =>
    `प्रत्येक बरोबर उत्तर ${m === "grid" ? "एक चौकोन" : "एक अंक"} वाढवते. प्रत्येक लांबीसाठी दोन प्रयत्न; सलग दोन चुकांनंतर चाचणी संपते. सर्वोत्तम निकाल याच डिव्हाइसवर जतन होतो.`,
};

const NE: Strings = {
  modes: { digits: "अङ्क", backwards: "उल्टो अङ्क", grid: "कोठाको क्रम" },
  modeGroup: "परीक्षणको प्रकार",
  best: "रेकर्ड:",
  length: "लम्बाइ",
  lastTry: " · अन्तिम प्रयास",
  unit: (m, n) => `${n} ${m === "grid" ? "कोठा" : "अङ्क"}`,
  unitWord: (m) => (m === "grid" ? "कोठा" : "अङ्क"),
  cell: (n) => `कोठा ${n}`,
  typeInOrder: "अङ्क उही क्रममा लेख्नुहोस्",
  typeReverse: "अङ्क उल्टो क्रममा लेख्नुहोस्",
  check: "जाँच्नुहोस्",
  tapInOrder: (d, t) => `कोठाहरू उही क्रममा थिच्नुहोस् (${d}/${t})`,
  intro: {
    grid: "कोठाहरू एक-एक गरी उज्यालो हुन्छन्। त्यसपछि उही क्रममा थिच्नुहोस्।",
    backwards: "अङ्कहरू एक-एक गरी देखिन्छन्। त्यसपछि उल्टो लेख्नुहोस्: 4 7 1 का लागि 174 लेख्नुहोस्।",
    digits: "अङ्कहरू एक-एक गरी देखिन्छन्। त्यसपछि उही क्रममा लेख्नुहोस्।",
  },
  start: "सुरु गर्नुहोस्",
  correct: "सही!",
  notQuite: "लगभग",
  next: (w) => `अर्को: ${w}।`,
  sequenceWas: "क्रम यस्तो थियो:",
  cellsOrder: " (कोठाका क्रमाङ्क बायाँबाट दायाँ र माथिबाट तल छन्)",
  oneMore: (w) => `। अर्को एक प्रयास: ${w}।`,
  cont: "जारी राख्नुहोस्",
  yourSpan: "तपाईंको स्मरण शक्तिको सीमा",
  tryAgain: "फेरि प्रयास गर्नुहोस्",
  typical: {
    digits: "धेरैजसो वयस्कले 6 देखि 8 अङ्क क्रमैसँग सम्झन्छन्।",
    backwards: "उल्टो गाह्रो छ: धेरैजसो वयस्कले 4 देखि 6 अङ्क दोहोर्‍याउँछन्।",
    grid: "यस्ता काममा धेरैजसो वयस्कले 5 देखि 7 कोठा दोहोर्‍याउँछन्।",
  },
  note: (m) =>
    `हरेक सही उत्तरले ${m === "grid" ? "एउटा कोठा" : "एउटा अङ्क"} थप्छ। हरेक लम्बाइका दुई प्रयास; लगातार दुई गल्तीपछि परीक्षण सकिन्छ। सबैभन्दा राम्रो नतिजा यही उपकरणमा सुरक्षित रहन्छ।`,
};

const BN: Strings = {
  modes: { digits: "সংখ্যা", backwards: "উল্টো সংখ্যা", grid: "ঘরের ক্রম" },
  modeGroup: "টেস্টের ধরন",
  best: "রেকর্ড:",
  length: "দৈর্ঘ্য",
  lastTry: " · শেষ চেষ্টা",
  unit: (m, n) => `${n}টি ${m === "grid" ? "ঘর" : "সংখ্যা"}`,
  unitWord: (m) => (m === "grid" ? "ঘর" : "সংখ্যা"),
  cell: (n) => `ঘর ${n}`,
  typeInOrder: "সংখ্যাগুলো একই ক্রমে লিখুন",
  typeReverse: "সংখ্যাগুলো উল্টো ক্রমে লিখুন",
  check: "যাচাই করুন",
  tapInOrder: (d, t) => `ঘরগুলো একই ক্রমে চাপুন (${d}/${t})`,
  intro: {
    grid: "ঘরগুলো একে একে জ্বলে ওঠে। তারপর একই ক্রমে চাপুন।",
    backwards: "সংখ্যাগুলো একে একে আসে। তারপর উল্টো করে লিখুন: 4 7 1-এর জন্য 174 লিখুন।",
    digits: "সংখ্যাগুলো একে একে আসে। তারপর একই ক্রমে লিখুন।",
  },
  start: "শুরু করুন",
  correct: "সঠিক!",
  notQuite: "প্রায়",
  next: (w) => `পরেরটি: ${w}।`,
  sequenceWas: "ক্রমটি ছিল:",
  cellsOrder: " (ঘরের নম্বর বাঁ থেকে ডানে আর ওপর থেকে নিচে)",
  oneMore: (w) => `। আরেকটি চেষ্টা: ${w}।`,
  cont: "চালিয়ে যান",
  yourSpan: "আপনার স্মৃতির সীমা",
  tryAgain: "আবার চেষ্টা করুন",
  typical: {
    digits: "বেশিরভাগ প্রাপ্তবয়স্ক 6 থেকে 8টি সংখ্যা ক্রমানুসারে মনে রাখেন।",
    backwards: "উল্টো কঠিন: বেশিরভাগ প্রাপ্তবয়স্ক 4 থেকে 6টি সংখ্যা পুনরাবৃত্তি করেন।",
    grid: "এ ধরনের কাজে বেশিরভাগ প্রাপ্তবয়স্ক 5 থেকে 7টি ঘর পুনরাবৃত্তি করেন।",
  },
  note: (m) =>
    `প্রতিটি সঠিক উত্তর ${m === "grid" ? "একটি ঘর" : "একটি সংখ্যা"} যোগ করে। প্রতি দৈর্ঘ্যে দুটি চেষ্টা; পরপর দুটি ভুলের পর টেস্ট শেষ। সেরা ফলাফল এই ডিভাইসেই সংরক্ষিত থাকে।`,
};

const TA: Strings = {
  modes: { digits: "எண்கள்", backwards: "தலைகீழ் எண்கள்", grid: "கட்டங்களின் வரிசை" },
  modeGroup: "சோதனை வகை",
  best: "சாதனை:",
  length: "நீளம்",
  lastTry: " · கடைசி முயற்சி",
  unit: (m, n) => `${n} ${m === "grid" ? "கட்டங்கள்" : "எண்கள்"}`,
  unitWord: (m) => (m === "grid" ? "கட்டங்கள்" : "எண்கள்"),
  cell: (n) => `கட்டம் ${n}`,
  typeInOrder: "எண்களை அதே வரிசையில் எழுதுங்கள்",
  typeReverse: "எண்களைத் தலைகீழ் வரிசையில் எழுதுங்கள்",
  check: "சரிபார்",
  tapInOrder: (d, t) => `கட்டங்களை அதே வரிசையில் தொடுங்கள் (${d}/${t})`,
  intro: {
    grid: "கட்டங்கள் ஒவ்வொன்றாக ஒளிரும். பிறகு அதே வரிசையில் தொடுங்கள்.",
    backwards: "எண்கள் ஒவ்வொன்றாகத் தோன்றும். பிறகு தலைகீழாக எழுதுங்கள்: 4 7 1-க்கு 174 என்று எழுதுங்கள்.",
    digits: "எண்கள் ஒவ்வொன்றாகத் தோன்றும். பிறகு அதே வரிசையில் எழுதுங்கள்.",
  },
  start: "தொடங்கு",
  correct: "சரி!",
  notQuite: "கிட்டத்தட்ட",
  next: (w) => `அடுத்தது: ${w}.`,
  sequenceWas: "வரிசை இது:",
  cellsOrder: " (கட்ட எண்கள் இடமிருந்து வலமாக, மேலிருந்து கீழாக)",
  oneMore: (w) => `. இன்னொரு முயற்சி: ${w}.`,
  cont: "தொடர்",
  yourSpan: "உங்கள் நினைவு வரம்பு",
  tryAgain: "மீண்டும் முயற்சி செய்",
  typical: {
    digits: "பெரும்பாலான பெரியவர்கள் 6 முதல் 8 எண்களை வரிசைப்படி நினைவில் வைக்கிறார்கள்.",
    backwards: "தலைகீழ் கடினம்: பெரும்பாலான பெரியவர்கள் 4 முதல் 6 எண்களைத் திரும்பச் சொல்கிறார்கள்.",
    grid: "இத்தகைய பணிகளில் பெரும்பாலான பெரியவர்கள் 5 முதல் 7 கட்டங்களைத் திரும்பச் செய்கிறார்கள்.",
  },
  note: (m) =>
    `ஒவ்வொரு சரியான பதிலும் ${m === "grid" ? "ஒரு கட்டத்தைச்" : "ஒரு எண்ணைச்"} சேர்க்கிறது. ஒவ்வொரு நீளத்துக்கும் இரண்டு முயற்சிகள்; தொடர்ந்து இரண்டு தவறுகளுக்குப் பிறகு சோதனை முடியும். சிறந்த முடிவு இந்தச் சாதனத்தில் மட்டுமே சேமிக்கப்படும்.`,
};

const TE: Strings = {
  modes: { digits: "అంకెలు", backwards: "తిరగేసిన అంకెలు", grid: "గడుల వరుస" },
  modeGroup: "పరీక్ష రకం",
  best: "రికార్డు:",
  length: "పొడవు",
  lastTry: " · చివరి ప్రయత్నం",
  unit: (m, n) => `${n} ${m === "grid" ? "గడులు" : "అంకెలు"}`,
  unitWord: (m) => (m === "grid" ? "గడులు" : "అంకెలు"),
  cell: (n) => `గడి ${n}`,
  typeInOrder: "అంకెలను అదే క్రమంలో టైప్ చేయండి",
  typeReverse: "అంకెలను తిరగేసిన క్రమంలో టైప్ చేయండి",
  check: "తనిఖీ చేయి",
  tapInOrder: (d, t) => `గడులను అదే క్రమంలో నొక్కండి (${d}/${t})`,
  intro: {
    grid: "గడులు ఒక్కొక్కటిగా వెలుగుతాయి. తర్వాత వాటిని అదే క్రమంలో నొక్కండి.",
    backwards: "అంకెలు ఒక్కొక్కటిగా కనిపిస్తాయి. తర్వాత వాటిని తిరగేసి టైప్ చేయండి: 4 7 1 వస్తే 174 అని రాయండి.",
    digits: "అంకెలు ఒక్కొక్కటిగా కనిపిస్తాయి. తర్వాత వాటిని అదే క్రమంలో టైప్ చేయండి.",
  },
  start: "ప్రారంభించు",
  correct: "సరైనది!",
  notQuite: "దాదాపు",
  next: (w) => `తర్వాత: ${w}.`,
  sequenceWas: "వరుస ఇది:",
  cellsOrder: " (గడుల సంఖ్యలు ఎడమ నుంచి కుడికి, పై నుంచి కిందికి)",
  oneMore: (w) => `. ఇంకో ప్రయత్నం: ${w}.`,
  cont: "కొనసాగించు",
  yourSpan: "మీ జ్ఞాపక పరిధి",
  tryAgain: "మళ్లీ ప్రయత్నించు",
  typical: {
    digits: "చాలామంది పెద్దలు 6 నుంచి 8 అంకెలను క్రమంలో గుర్తుంచుకుంటారు.",
    backwards: "తిరగేసి చెప్పడం కష్టం: చాలామంది పెద్దలు 4 నుంచి 6 అంకెలను తిరిగి చెబుతారు.",
    grid: "ఇలాంటి పనుల్లో చాలామంది పెద్దలు 5 నుంచి 7 గడులను తిరిగి నొక్కుతారు.",
  },
  note: (m) =>
    `ప్రతి సరైన సమాధానం ${m === "grid" ? "ఒక గడిని" : "ఒక అంకెను"} కలుపుతుంది. ప్రతి పొడవుకు రెండు ప్రయత్నాలు; వరుసగా రెండు తప్పుల తర్వాత పరీక్ష ముగుస్తుంది. ఉత్తమ ఫలితం ఈ పరికరంలో మాత్రమే సేవ్ అవుతుంది.`,
};

const GU: Strings = {
  modes: { digits: "અંકો", backwards: "ઊલટા અંકો", grid: "ખાનાંનો ક્રમ" },
  modeGroup: "કસોટીનો પ્રકાર",
  best: "રેકોર્ડ:",
  length: "લંબાઈ",
  lastTry: " · છેલ્લો પ્રયાસ",
  unit: (m, n) => `${n} ${m === "grid" ? "ખાનાં" : "અંક"}`,
  unitWord: (m) => (m === "grid" ? "ખાનાં" : "અંક"),
  cell: (n) => `ખાનું ${n}`,
  typeInOrder: "અંકો એ જ ક્રમમાં લખો",
  typeReverse: "અંકો ઊલટા ક્રમમાં લખો",
  check: "તપાસો",
  tapInOrder: (d, t) => `ખાનાં એ જ ક્રમમાં ટૅપ કરો (${d}/${t})`,
  intro: {
    grid: "ખાનાં એક પછી એક ઝળકે છે. પછી તેમને એ જ ક્રમમાં ટૅપ કરો.",
    backwards: "અંકો એક પછી એક દેખાય છે. પછી તેમને ઊલટા ક્રમમાં લખો: 4 7 1 આવે તો 174 લખો.",
    digits: "અંકો એક પછી એક દેખાય છે. પછી તેમને એ જ ક્રમમાં લખો.",
  },
  start: "શરૂ કરો",
  correct: "સાચું!",
  notQuite: "લગભગ",
  next: (w) => `હવે: ${w}.`,
  sequenceWas: "ક્રમ આ હતો:",
  cellsOrder: " (ખાનાંના નંબર ડાબેથી જમણે, ઉપરથી નીચે)",
  oneMore: (w) => `. વધુ એક પ્રયાસ: ${w}.`,
  cont: "ચાલુ રાખો",
  yourSpan: "તમારી યાદશક્તિનો વ્યાપ",
  tryAgain: "ફરી પ્રયાસ કરો",
  typical: {
    digits: "મોટા ભાગના પુખ્ત વયના લોકો 6 થી 8 અંક ક્રમમાં યાદ રાખે છે.",
    backwards: "ઊલટા ક્રમમાં કહેવું અઘરું છે: મોટા ભાગના પુખ્ત વયના લોકો 4 થી 6 અંક પાછા કહે છે.",
    grid: "આવાં કાર્યોમાં મોટા ભાગના પુખ્ત વયના લોકો 5 થી 7 ખાનાં ફરી ટૅપ કરે છે.",
  },
  note: (m) =>
    `દરેક સાચા જવાબ સાથે ${m === "grid" ? "એક ખાનું" : "એક અંક"} ઉમેરાય છે. દરેક લંબાઈ માટે બે પ્રયાસ; સતત બે ભૂલ પછી કસોટી પૂરી થાય છે. શ્રેષ્ઠ પરિણામ ફક્ત આ ઉપકરણમાં સચવાય છે.`,
};

const KN: Strings = {
  modes: { digits: "ಅಂಕಿಗಳು", backwards: "ಹಿಮ್ಮುಖ ಅಂಕಿಗಳು", grid: "ಚೌಕಗಳ ಕ್ರಮ" },
  modeGroup: "ಪರೀಕ್ಷೆಯ ಪ್ರಕಾರ",
  best: "ದಾಖಲೆ:",
  length: "ಉದ್ದ",
  lastTry: " · ಕೊನೆಯ ಪ್ರಯತ್ನ",
  unit: (m, n) => `${n} ${m === "grid" ? "ಚೌಕಗಳು" : "ಅಂಕಿಗಳು"}`,
  unitWord: (m) => (m === "grid" ? "ಚೌಕಗಳು" : "ಅಂಕಿಗಳು"),
  cell: (n) => `ಚೌಕ ${n}`,
  typeInOrder: "ಅಂಕಿಗಳನ್ನು ಅದೇ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಿರಿ",
  typeReverse: "ಅಂಕಿಗಳನ್ನು ಹಿಮ್ಮುಖ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಿರಿ",
  check: "ಪರಿಶೀಲಿಸಿ",
  tapInOrder: (d, t) => `ಚೌಕಗಳನ್ನು ಅದೇ ಕ್ರಮದಲ್ಲಿ ಒತ್ತಿ (${d}/${t})`,
  intro: {
    grid: "ಚೌಕಗಳು ಒಂದರ ನಂತರ ಒಂದು ಬೆಳಗುತ್ತವೆ. ನಂತರ ಅವುಗಳನ್ನು ಅದೇ ಕ್ರಮದಲ್ಲಿ ಒತ್ತಿ.",
    backwards: "ಅಂಕಿಗಳು ಒಂದರ ನಂತರ ಒಂದು ಕಾಣಿಸುತ್ತವೆ. ನಂತರ ಅವುಗಳನ್ನು ಹಿಮ್ಮುಖ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಿರಿ: 4 7 1 ಬಂದರೆ 174 ಎಂದು ಬರೆಯಿರಿ.",
    digits: "ಅಂಕಿಗಳು ಒಂದರ ನಂತರ ಒಂದು ಕಾಣಿಸುತ್ತವೆ. ನಂತರ ಅವುಗಳನ್ನು ಅದೇ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಿರಿ.",
  },
  start: "ಪ್ರಾರಂಭಿಸಿ",
  correct: "ಸರಿ!",
  notQuite: "ಸ್ವಲ್ಪದರಲ್ಲಿ ತಪ್ಪಿತು",
  next: (w) => `ಈಗ: ${w}.`,
  sequenceWas: "ಕ್ರಮ ಹೀಗಿತ್ತು:",
  cellsOrder: " (ಚೌಕಗಳ ಸಂಖ್ಯೆ ಎಡದಿಂದ ಬಲಕ್ಕೆ, ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ)",
  oneMore: (w) => `. ಇನ್ನೊಂದು ಪ್ರಯತ್ನ: ${w}.`,
  cont: "ಮುಂದುವರಿಸಿ",
  yourSpan: "ನಿಮ್ಮ ನೆನಪಿನ ವ್ಯಾಪ್ತಿ",
  tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  typical: {
    digits: "ಹೆಚ್ಚಿನ ವಯಸ್ಕರು 6 ರಿಂದ 8 ಅಂಕಿಗಳನ್ನು ಕ್ರಮವಾಗಿ ನೆನಪಿಟ್ಟುಕೊಳ್ಳುತ್ತಾರೆ.",
    backwards: "ಹಿಮ್ಮುಖವಾಗಿ ಹೇಳುವುದು ಕಷ್ಟ: ಹೆಚ್ಚಿನ ವಯಸ್ಕರು 4 ರಿಂದ 6 ಅಂಕಿಗಳನ್ನು ಹಿಂದಕ್ಕೆ ಹೇಳುತ್ತಾರೆ.",
    grid: "ಇಂತಹ ಕಾರ್ಯಗಳಲ್ಲಿ ಹೆಚ್ಚಿನ ವಯಸ್ಕರು 5 ರಿಂದ 7 ಚೌಕಗಳನ್ನು ಮತ್ತೆ ಒತ್ತುತ್ತಾರೆ.",
  },
  note: (m) =>
    `ಪ್ರತಿ ಸರಿಯಾದ ಉತ್ತರದೊಂದಿಗೆ ${m === "grid" ? "ಒಂದು ಚೌಕ" : "ಒಂದು ಅಂಕಿ"} ಸೇರುತ್ತದೆ. ಪ್ರತಿ ಉದ್ದಕ್ಕೆ ಎರಡು ಪ್ರಯತ್ನಗಳು; ಸತತ ಎರಡು ತಪ್ಪುಗಳ ನಂತರ ಪರೀಕ್ಷೆ ಮುಗಿಯುತ್ತದೆ. ಉತ್ತಮ ಫಲಿತಾಂಶ ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.`,
};
const MY: Strings = {
  modes: { digits: "ဂဏန်းများ", backwards: "ပြောင်းပြန် ဂဏန်းများ", grid: "အကွက် အစဉ်" },
  modeGroup: "စစ်ဆေးမှု အမျိုးအစား",
  best: "အကောင်းဆုံး:",
  length: "အရှည်",
  lastTry: " · နောက်ဆုံး ကြိုးစားမှု",
  unit: (m, n) => (m === "grid" ? `အကွက် ${n} ကွက်` : `ဂဏန်း ${n} လုံး`),
  unitWord: (m) => (m === "grid" ? "အကွက်" : "ဂဏန်း"),
  cell: (n) => `အကွက် ${n}`,
  typeInOrder: "ဂဏန်းတွေကို အစဉ်အတိုင်း ရိုက်ထည့်ပါ",
  typeReverse: "ဂဏန်းတွေကို ပြောင်းပြန် အစဉ်နဲ့ ရိုက်ထည့်ပါ",
  check: "စစ်ရန်",
  tapInOrder: (d, t) => `အကွက်တွေကို အစဉ်အတိုင်း နှိပ်ပါ (${d}/${t})`,
  intro: {
    grid: "အကွက်တွေ တစ်ခုပြီးတစ်ခု လင်းလာပါမယ်။ ပြီးရင် အဲဒီ အစဉ်အတိုင်း ပြန်နှိပ်ပါ။",
    backwards: "ဂဏန်းတွေ တစ်လုံးပြီးတစ်လုံး ပေါ်လာပါမယ်။ ပြီးရင် ပြောင်းပြန် ရိုက်ထည့်ပါ: 4 7 1 ဆိုရင် 174 လို့ ရိုက်ပါ။",
    digits: "ဂဏန်းတွေ တစ်လုံးပြီးတစ်လုံး ပေါ်လာပါမယ်။ ပြီးရင် အဲဒီ အစဉ်အတိုင်း ရိုက်ထည့်ပါ။",
  },
  start: "စတင်ရန်",
  correct: "မှန်ပါတယ်!",
  notQuite: "နည်းနည်းလေး လွဲသွားပါတယ်",
  next: (w) => `နောက်တစ်ခု: ${w}။`,
  sequenceWas: "အစဉ်က ဒီလိုပါ:",
  cellsOrder: " (အကွက် နံပါတ်များ ဘယ်မှ ညာ၊ အပေါ်မှ အောက်)",
  oneMore: (w) => `။ နောက်တစ်ကြိမ် ကြိုးစားပါ: ${w}။`,
  cont: "ဆက်လုပ်ရန်",
  yourSpan: "မှတ်ဉာဏ် အတိုင်းအတာ",
  tryAgain: "ထပ်ကြိုးစားရန်",
  typical: {
    digits: "လူကြီး အများစုက ဂဏန်း 6 လုံးမှ 8 လုံးအထိ အစဉ်အတိုင်း မှတ်မိကြပါတယ်။",
    backwards: "ပြောင်းပြန် ပြန်ပြောရတာ ပိုခက်ပါတယ်: လူကြီး အများစုက ဂဏန်း 4 လုံးမှ 6 လုံးအထိ ပြောင်းပြန် ပြန်ပြောနိုင်ကြပါတယ်။",
    grid: "ဒီလို လေ့ကျင့်ခန်းမှာ လူကြီး အများစုက အကွက် 5 ကွက်မှ 7 ကွက်အထိ ပြန်နှိပ်နိုင်ကြပါတယ်။",
  },
  note: (m) =>
    `အဖြေမှန်တိုင်း ${m === "grid" ? "အကွက် တစ်ကွက်" : "ဂဏန်း တစ်လုံး"} တိုးလာပါတယ်။ အရှည်တစ်ခုစီအတွက် နှစ်ကြိမ် ကြိုးစားခွင့် ရှိပြီး ဆက်တိုက် နှစ်ကြိမ် မှားရင် စစ်ဆေးမှု ပြီးဆုံးပါတယ်။ အကောင်းဆုံး ရလဒ်ကို ဒီစက်ထဲမှာပဲ သိမ်းထားပါတယ်။`,
};

const ML: Strings = {
  modes: { digits: "അക്കങ്ങൾ", backwards: "തിരിച്ചുള്ള അക്കങ്ങൾ", grid: "കളങ്ങളുടെ ക്രമം" },
  modeGroup: "ടെസ്റ്റിന്റെ തരം",
  best: "റെക്കോർഡ്:",
  length: "നീളം",
  lastTry: " · അവസാന ശ്രമം",
  unit: (m, n) => `${n} ${m === "grid" ? "കളങ്ങൾ" : "അക്കങ്ങൾ"}`,
  unitWord: (m) => (m === "grid" ? "കളങ്ങൾ" : "അക്കങ്ങൾ"),
  cell: (n) => `കളം ${n}`,
  typeInOrder: "അക്കങ്ങൾ അതേ ക്രമത്തിൽ ടൈപ്പ് ചെയ്യുക",
  typeReverse: "അക്കങ്ങൾ തിരിച്ചുള്ള ക്രമത്തിൽ ടൈപ്പ് ചെയ്യുക",
  check: "പരിശോധിക്കുക",
  tapInOrder: (d, t) => `കളങ്ങൾ അതേ ക്രമത്തിൽ അമർത്തുക (${d}/${t})`,
  intro: {
    grid: "കളങ്ങൾ ഒന്നിനു പിറകെ ഒന്നായി തെളിയും. അതിനുശേഷം അവ അതേ ക്രമത്തിൽ അമർത്തുക.",
    backwards: "അക്കങ്ങൾ ഒന്നിനു പിറകെ ഒന്നായി കാണിക്കും. അതിനുശേഷം അവ തിരിച്ചുള്ള ക്രമത്തിൽ ടൈപ്പ് ചെയ്യുക: 4 7 1 വന്നാൽ 174 എന്ന് എഴുതുക.",
    digits: "അക്കങ്ങൾ ഒന്നിനു പിറകെ ഒന്നായി കാണിക്കും. അതിനുശേഷം അവ അതേ ക്രമത്തിൽ ടൈപ്പ് ചെയ്യുക.",
  },
  start: "ആരംഭിക്കുക",
  correct: "ശരി!",
  notQuite: "അൽപം പിഴച്ചു",
  next: (w) => `ഇനി: ${w}.`,
  sequenceWas: "ക്രമം ഇതായിരുന്നു:",
  cellsOrder: " (കളങ്ങളുടെ നമ്പർ ഇടത്തുനിന്ന് വലത്തോട്ടും മുകളിൽനിന്ന് താഴോട്ടും)",
  oneMore: (w) => `. ഒരു ശ്രമം കൂടി: ${w}.`,
  cont: "തുടരുക",
  yourSpan: "നിങ്ങളുടെ ഓർമ്മയുടെ വ്യാപ്തി",
  tryAgain: "വീണ്ടും ശ്രമിക്കുക",
  typical: {
    digits: "മിക്ക മുതിർന്നവരും 6 മുതൽ 8 വരെ അക്കങ്ങൾ ക്രമത്തിൽ ഓർത്തുവയ്ക്കുന്നു.",
    backwards: "തിരിച്ചു പറയുന്നത് കൂടുതൽ പ്രയാസമാണ്: മിക്ക മുതിർന്നവരും 4 മുതൽ 6 വരെ അക്കങ്ങൾ പിന്നോട്ട് പറയുന്നു.",
    grid: "ഇത്തരം ടാസ്കുകളിൽ മിക്ക മുതിർന്നവരും 5 മുതൽ 7 വരെ കളങ്ങൾ ശരിയായി ആവർത്തിക്കുന്നു.",
  },
  note: (m) =>
    `ഓരോ ശരിയുത്തരത്തിനും ${m === "grid" ? "ഒരു കളം" : "ഒരു അക്കം"} കൂടും. ഓരോ നീളത്തിനും രണ്ട് ശ്രമങ്ങൾ; തുടർച്ചയായി രണ്ട് തെറ്റുകൾ വന്നാൽ ടെസ്റ്റ് അവസാനിക്കും. മികച്ച ഫലം ഈ ഉപകരണത്തിൽ മാത്രമേ സൂക്ഷിക്കൂ.`,
};

// ไทย (th.brainura.app), 17.12.2026: «แบบทดสอบความจำ»
const TH: Strings = {
  modes: { digits: "ตัวเลข", backwards: "ตัวเลขย้อนกลับ", grid: "ลำดับช่อง" },
  modeGroup: "โหมดทดสอบ",
  best: "ดีที่สุด:",
  length: "ความยาว",
  lastTry: " · โอกาสสุดท้าย",
  unit: (m, n) => `${n} ${m === "grid" ? "ช่อง" : "หลัก"}`,
  unitWord: (m) => (m === "grid" ? "ช่อง" : "หลัก"),
  cell: (n) => `ช่อง ${n}`,
  typeInOrder: "พิมพ์ตัวเลขตามลำดับ",
  typeReverse: "พิมพ์ตัวเลขย้อนกลับ",
  check: "ตรวจ",
  tapInOrder: (d, t) => `แตะช่องตามลำดับเดิม (${d}/${t})`,
  intro: {
    grid: "ช่องจะสว่างขึ้นทีละช่อง จากนั้นให้แตะตามลำดับเดิม",
    backwards: "ตัวเลขจะขึ้นมาทีละตัว จากนั้นให้พิมพ์ย้อนกลับ: 4 7 1 ต้องพิมพ์ว่า 174",
    digits: "ตัวเลขจะขึ้นมาทีละตัว จากนั้นให้พิมพ์ตามลำดับเดิม",
  },
  start: "เริ่ม",
  correct: "ถูกต้อง!",
  notQuite: "ยังไม่ถูก",
  next: (w) => `ต่อไป: ${w}`,
  sequenceWas: "ลำดับที่ถูกคือ",
  cellsOrder: " (นับช่องจากซ้ายไปขวา บนลงล่าง)",
  oneMore: (w) => ` ลองอีกครั้งที่ความยาว ${w}`,
  cont: "ไปต่อ",
  yourSpan: "ช่วงความจำของคุณ",
  tryAgain: "ลองอีกครั้ง",
  typical: {
    digits: "ผู้ใหญ่ส่วนใหญ่จำตัวเลขตามลำดับได้ประมาณ 6–8 หลัก",
    backwards: "การทวนตัวเลขย้อนกลับยากกว่า ผู้ใหญ่ส่วนใหญ่ทำได้ประมาณ 4–6 หลัก",
    grid: "ในแบบทดสอบลำดับแบบนี้ ผู้ใหญ่ส่วนใหญ่จำได้ประมาณ 5–7 ช่อง",
  },
  note: (m) =>
    `ตอบถูกหนึ่งครั้ง ลำดับจะยาวขึ้นอีกหนึ่ง${m === "grid" ? "ช่อง" : "หลัก"} แต่ละความยาวมีโอกาสสองครั้ง ถ้าผิดติดกันสองครั้งแบบทดสอบจะจบ ผลที่ดีที่สุดจะบันทึกไว้ในอุปกรณ์นี้`,
};

// 한국어 (ko.brainura.app), 17.12.2026: «기억력 테스트»
const KO: Strings = {
  modes: { digits: "숫자", backwards: "숫자 거꾸로", grid: "칸 순서" },
  modeGroup: "테스트 모드",
  best: "최고 기록:",
  length: "길이",
  lastTry: " · 마지막 기회",
  unit: (m, n) => `${n}${m === "grid" ? "칸" : "자리"}`,
  unitWord: (m) => (m === "grid" ? "칸" : "자리"),
  cell: (n) => `${n}번 칸`,
  typeInOrder: "숫자를 순서대로 입력하세요",
  typeReverse: "숫자를 거꾸로 입력하세요",
  check: "확인",
  tapInOrder: (d, t) => `같은 순서로 칸을 누르세요 (${d}/${t})`,
  intro: {
    grid: "칸이 하나씩 켜져요. 그다음 같은 순서로 누르세요.",
    backwards: "숫자가 하나씩 나와요. 그다음 거꾸로 입력하세요: 4 7 1이면 174.",
    digits: "숫자가 하나씩 나와요. 그다음 같은 순서로 입력하세요.",
  },
  start: "시작",
  correct: "정답!",
  notQuite: "아쉬워요",
  next: (w) => `다음: ${w}.`,
  sequenceWas: "정답 순서는",
  cellsOrder: " (칸은 왼쪽에서 오른쪽, 위에서 아래로 셌어요)",
  oneMore: (w) => `. ${w}에서 한 번 더 기회가 있어요.`,
  cont: "계속",
  yourSpan: "나의 기억 폭",
  tryAgain: "다시 하기",
  typical: {
    digits: "성인은 보통 숫자 6~8자리를 순서대로 기억해요.",
    backwards: "숫자를 거꾸로 따라 하기는 더 어려워요. 성인은 보통 4~6자리를 해내요.",
    grid: "이런 순서 과제에서 성인은 보통 5~7칸을 기억해요.",
  },
  note: (m) =>
    `맞힐 때마다 ${m === "grid" ? "칸이" : "숫자가"} 하나씩 늘어나요. 길이마다 기회는 두 번이고, 연속으로 두 번 틀리면 테스트가 끝나요. 최고 기록은 이 기기에 저장돼요.`,
};

const PA: Strings = {
  modes: { digits: "ਅੰਕ", backwards: "ਉਲਟੇ ਅੰਕ", grid: "ਖ਼ਾਨਿਆਂ ਦੀ ਤਰਤੀਬ" },
  modeGroup: "ਟੈਸਟ ਦੀ ਕਿਸਮ",
  best: "ਰਿਕਾਰਡ:",
  length: "ਲੰਬਾਈ",
  lastTry: " · ਆਖ਼ਰੀ ਕੋਸ਼ਿਸ਼",
  unit: (m, n) => `${n} ${m === "grid" ? "ਖ਼ਾਨੇ" : "ਅੰਕ"}`,
  unitWord: (m) => (m === "grid" ? "ਖ਼ਾਨੇ" : "ਅੰਕ"),
  cell: (n) => `ਖ਼ਾਨਾ ${n}`,
  typeInOrder: "ਅੰਕ ਉਸੇ ਤਰਤੀਬ ਵਿੱਚ ਲਿਖੋ",
  typeReverse: "ਅੰਕ ਉਲਟੀ ਤਰਤੀਬ ਵਿੱਚ ਲਿਖੋ",
  check: "ਜਾਂਚੋ",
  tapInOrder: (d, t) => `ਖ਼ਾਨੇ ਉਸੇ ਤਰਤੀਬ ਵਿੱਚ ਦਬਾਓ (${d}/${t})`,
  intro: {
    grid: "ਖ਼ਾਨੇ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਚਮਕਣਗੇ। ਫਿਰ ਉਨ੍ਹਾਂ ਨੂੰ ਉਸੇ ਤਰਤੀਬ ਵਿੱਚ ਦਬਾਓ।",
    backwards: "ਅੰਕ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਦਿਸਣਗੇ। ਫਿਰ ਉਨ੍ਹਾਂ ਨੂੰ ਉਲਟੀ ਤਰਤੀਬ ਵਿੱਚ ਲਿਖੋ: 4 7 1 ਆਵੇ ਤਾਂ 174 ਲਿਖੋ।",
    digits: "ਅੰਕ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਦਿਸਣਗੇ। ਫਿਰ ਉਨ੍ਹਾਂ ਨੂੰ ਉਸੇ ਤਰਤੀਬ ਵਿੱਚ ਲਿਖੋ।",
  },
  start: "ਸ਼ੁਰੂ ਕਰੋ",
  correct: "ਸਹੀ!",
  notQuite: "ਥੋੜ੍ਹਾ ਜਿਹਾ ਖੁੰਝ ਗਿਆ",
  next: (w) => `ਹੁਣ: ${w}।`,
  sequenceWas: "ਤਰਤੀਬ ਇਹ ਸੀ:",
  cellsOrder: " (ਖ਼ਾਨਿਆਂ ਦੇ ਨੰਬਰ ਖੱਬੇ ਤੋਂ ਸੱਜੇ, ਉੱਪਰ ਤੋਂ ਹੇਠਾਂ)",
  oneMore: (w) => `। ਇੱਕ ਕੋਸ਼ਿਸ਼ ਹੋਰ: ${w}।`,
  cont: "ਜਾਰੀ ਰੱਖੋ",
  yourSpan: "ਤੁਹਾਡੀ ਯਾਦਦਾਸ਼ਤ ਦੀ ਸਮਰੱਥਾ",
  tryAgain: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
  typical: {
    digits: "ਜ਼ਿਆਦਾਤਰ ਬਾਲਗ 6 ਤੋਂ 8 ਅੰਕ ਤਰਤੀਬ ਨਾਲ ਯਾਦ ਰੱਖਦੇ ਹਨ।",
    backwards: "ਉਲਟਾ ਦੁਹਰਾਉਣਾ ਔਖਾ ਹੈ: ਜ਼ਿਆਦਾਤਰ ਬਾਲਗ 4 ਤੋਂ 6 ਅੰਕ ਪਿੱਛੇ ਵੱਲ ਦੁਹਰਾਉਂਦੇ ਹਨ।",
    grid: "ਅਜਿਹੇ ਕੰਮਾਂ ਵਿੱਚ ਜ਼ਿਆਦਾਤਰ ਬਾਲਗ 5 ਤੋਂ 7 ਖ਼ਾਨੇ ਸਹੀ ਦੁਹਰਾਉਂਦੇ ਹਨ।",
  },
  note: (m) =>
    `ਹਰ ਸਹੀ ਜਵਾਬ ਨਾਲ ${m === "grid" ? "ਇੱਕ ਖ਼ਾਨਾ" : "ਇੱਕ ਅੰਕ"} ਵਧਦਾ ਹੈ। ਹਰ ਲੰਬਾਈ ਲਈ ਦੋ ਕੋਸ਼ਿਸ਼ਾਂ; ਲਗਾਤਾਰ ਦੋ ਗ਼ਲਤੀਆਂ ਤੋਂ ਬਾਅਦ ਟੈਸਟ ਖ਼ਤਮ ਹੋ ਜਾਂਦਾ ਹੈ। ਸਭ ਤੋਂ ਵਧੀਆ ਨਤੀਜਾ ਸਿਰਫ਼ ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਰਹਿੰਦਾ ਹੈ।`,
};

const KM: Strings = {
  modes: { digits: "លេខ", backwards: "លេខបញ្ច្រាស", grid: "លំដាប់ក្រឡា" },
  modeGroup: "ប្រភេទតេស្ត",
  best: "កំណត់ត្រា៖",
  length: "ប្រវែង",
  lastTry: " · ការសាកល្បងចុងក្រោយ",
  unit: (m, n) => `${n} ${m === "grid" ? "ក្រឡា" : "ខ្ទង់"}`,
  unitWord: (m) => (m === "grid" ? "ក្រឡា" : "ខ្ទង់"),
  cell: (n) => `ក្រឡា ${n}`,
  typeInOrder: "វាយលេខតាមលំដាប់ដដែល",
  typeReverse: "វាយលេខតាមលំដាប់បញ្ច្រាស",
  check: "ពិនិត្យ",
  tapInOrder: (d, t) => `ចុចក្រឡាតាមលំដាប់ដដែល (${d}/${t})`,
  intro: {
    grid: "ក្រឡាភ្លឺម្ដងមួយៗ។ បន្ទាប់មក ចុចវាតាមលំដាប់ដដែល។",
    backwards: "លេខលេចឡើងម្ដងមួយៗ។ បន្ទាប់មក វាយវាតាមលំដាប់បញ្ច្រាស៖ បើឃើញ 4 7 1 ត្រូវវាយ 174។",
    digits: "លេខលេចឡើងម្ដងមួយៗ។ បន្ទាប់មក វាយវាតាមលំដាប់ដដែល។",
  },
  start: "ចាប់ផ្ដើម",
  correct: "ត្រឹមត្រូវ!",
  notQuite: "ខុសបន្តិច",
  next: (w) => `បន្ទាប់៖ ${w}។`,
  sequenceWas: "លំដាប់គឺ៖",
  cellsOrder: " (លេខក្រឡារាប់ពីឆ្វេងទៅស្ដាំ ពីលើចុះក្រោម)",
  oneMore: (w) => `។ សាកម្ដងទៀត៖ ${w}។`,
  cont: "បន្ត",
  yourSpan: "វិសាលភាពនៃការចងចាំរបស់អ្នក",
  tryAgain: "ព្យាយាមម្ដងទៀត",
  typical: {
    digits: "មនុស្សពេញវ័យភាគច្រើនចងចាំលេខបាន 6 ដល់ 8 ខ្ទង់តាមលំដាប់។",
    backwards: "ការនិយាយបញ្ច្រាសពិបាកជាង៖ មនុស្សពេញវ័យភាគច្រើននិយាយបញ្ច្រាសបាន 4 ដល់ 6 ខ្ទង់។",
    grid: "ក្នុងកិច្ចការបែបនេះ មនុស្សពេញវ័យភាគច្រើនចុចឡើងវិញបាន 5 ដល់ 7 ក្រឡា។",
  },
  note: (m) =>
    `ចម្លើយត្រឹមត្រូវនីមួយៗបន្ថែម${m === "grid" ? "ក្រឡាមួយ" : "លេខមួយខ្ទង់"}។ ប្រវែងនីមួយៗមានការសាកល្បងពីរដង ហើយតេស្តបញ្ចប់បន្ទាប់ពីខុសពីរដងជាប់គ្នា។ លទ្ធផលល្អបំផុតរក្សាទុកតែលើឧបករណ៍នេះប៉ុណ្ណោះ។`,
};

const KY: Strings = {
  modes: { digits: "Сандар", backwards: "Сандар тескерисинен", grid: "Уячалардын тартиби" },
  modeGroup: "Тесттин түрү",
  best: "Рекорд:",
  length: "Узундугу",
  lastTry: " · акыркы аракет",
  unit: (m, n) => `${n} ${m === "grid" ? "уяча" : "сан"}`,
  unitWord: (m) => (m === "grid" ? "уяча" : "сан"),
  cell: (n) => `Уяча ${n}`,
  typeInOrder: "Сандарды ошол эле тартипте жазыңыз",
  typeReverse: "Сандарды тескери тартипте жазыңыз",
  check: "Текшерүү",
  tapInOrder: (d, t) => `Уячаларды ошол эле тартипте басыңыз (${d}/${t})`,
  intro: {
    grid: "Уячалар биринен кийин бири жанат. Андан кийин аларды ошол эле тартипте басыңыз.",
    backwards: "Сандар биринен кийин бири чыгат. Андан кийин аларды тескерисинен жазыңыз: 4 7 1 болсо, 174.",
    digits: "Сандар биринен кийин бири чыгат. Андан кийин аларды ошол эле тартипте жазыңыз.",
  },
  start: "Баштоо",
  correct: "Туура!",
  notQuite: "Аз калды",
  next: (w) => `Кийинкиси: ${w}.`,
  sequenceWas: "Катар мындай болчу:",
  cellsOrder: " (уячалар солдон оңго, жогорудан төмөн номерленген)",
  oneMore: (w) => `. Ушул эле узундукта (${w}) дагы бир аракет.`,
  cont: "Улантуу",
  yourSpan: "Эс тутумуңуздун көлөмү",
  tryAgain: "Кайра",
  typical: {
    digits: "Чоңдордун көбү туура тартипте 6–8 санды эстеп калат.",
    backwards: "Тескерисинен кыйыныраак: чоңдордун көбү 4–6 санга чейин жетет.",
    grid: "Мындай тартип тапшырмаларында чоңдордун көбү 5–7 уячаны кайталайт.",
  },
  note: (m) =>
    `Ар бир туура жооп ${m === "grid" ? "дагы бир уячаны" : "дагы бир санды"} кошот. Ар бир узундукка эки аракет берилет; катары менен эки катадан кийин тест бүтөт. Эң жакшы жыйынтык ушул түзмөктө сакталат.`,
};

const AZ: Strings = {
  modes: { digits: "Rəqəmlər", backwards: "Tərsinə rəqəmlər", grid: "Xanalar ardıcıllığı" },
  modeGroup: "Test rejimi",
  best: "Rekord:",
  length: "Uzunluq",
  lastTry: " · son cəhd",
  unit: (m, n) => `${n} ${m === "grid" ? "xana" : "rəqəm"}`,
  unitWord: (m) => (m === "grid" ? "xana" : "rəqəm"),
  cell: (n) => `Xana ${n}`,
  typeInOrder: "Rəqəmləri eyni ardıcıllıqla yazın",
  typeReverse: "Rəqəmləri tərs ardıcıllıqla yazın",
  check: "Yoxla",
  tapInOrder: (d, t) => `Xanalara eyni ardıcıllıqla toxunun (${d}/${t})`,
  intro: {
    grid: "Xanalar bir-bir yanır. Sonra onlara eyni ardıcıllıqla toxunun.",
    backwards: "Rəqəmlər bir-bir görünür. Sonra onları tərsinə yazın: 4 7 1 göründüsə, 174.",
    digits: "Rəqəmlər bir-bir görünür. Sonra onları eyni ardıcıllıqla yazın.",
  },
  start: "Başla",
  correct: "Düzdür!",
  notQuite: "Az qaldı",
  next: (w) => `Növbəti: ${w}.`,
  sequenceWas: "Ardıcıllıq belə idi:",
  cellsOrder: " (xanalar soldan sağa, yuxarıdan aşağı nömrələnib)",
  oneMore: (w) => `. Bu uzunluqda (${w}) daha bir cəhdiniz var.`,
  cont: "Davam et",
  yourSpan: "Yaddaş həcminiz",
  tryAgain: "Yenidən cəhd et",
  typical: {
    digits: "Böyüklərin çoxu 6–8 rəqəmi düzgün ardıcıllıqla yadda saxlayır.",
    backwards: "Tərsinə daha çətindir: böyüklərin çoxu 4–6 rəqəmə çatır.",
    grid: "Belə ardıcıllıq tapşırıqlarında böyüklərin çoxu 5–7 xananı təkrarlayır.",
  },
  note: (m) =>
    `Hər düzgün cavab bir ${m === "grid" ? "xana" : "rəqəm"} əlavə edir. Hər uzunluqda iki cəhdiniz var; ardıcıl iki səhvdən sonra test bitir. Ən yaxşı nəticəniz bu cihazda saxlanılır.`,
};

const beUnit = (m: Mode, n: number) =>
  m === "grid" ? pluralRu(n, "пазіцыя", "пазіцыі", "пазіцый") : pluralRu(n, "лічба", "лічбы", "лічбаў");

const BE: Strings = {
  modes: { digits: "Лічбы", backwards: "Лічбы задам наперад", grid: "Клеткі на сетцы" },
  modeGroup: "Рэжым тэсту",
  best: "Рэкорд:",
  length: "Даўжыня",
  lastTry: " · апошняя спроба",
  unit: (m, n) => `${n} ${beUnit(m, n)}`,
  unitWord: (m, n) => beUnit(m, n),
  cell: (n) => `Клетка ${n}`,
  typeInOrder: "Увядзі лічбы ў тым жа парадку",
  typeReverse: "Увядзі лічбы ў адваротным парадку",
  check: "Праверыць",
  tapInOrder: (d, t) => `Націскай клеткі ў тым жа парадку (${d}/${t})`,
  intro: {
    grid: "Клеткі падсвечваюцца па адной. Потым націсні на іх у тым жа парадку.",
    backwards: "Лічбы з’яўляюцца па адной. Потым увядзі іх задам наперад: 4 7 1 ператвараецца ў 174.",
    digits: "Лічбы з’яўляюцца па адной. Потым увядзі іх у тым жа парадку.",
  },
  start: "Пачаць",
  correct: "Правільна!",
  notQuite: "Не зусім",
  next: (w) => `Далей: ${w}.`,
  sequenceWas: "Паслядоўнасць была такая",
  cellsOrder: " (клеткі лічацца злева направа і зверху ўніз)",
  oneMore: (w) => `. Яшчэ адна спроба: ${w}.`,
  cont: "Далей",
  yourSpan: "Твой аб’ём",
  tryAgain: "Яшчэ раз",
  typical: {
    digits: "Большасць дарослых паўтараюць ад 6 да 8 лічбаў запар.",
    backwards: "Задам наперад цяжэй: большасць дарослых спраўляюцца з 4–6 лічбамі.",
    grid: "У заданнях на паслядоўнасць большасць дарослых паўтараюць 5–7 пазіцый.",
  },
  note: (m) =>
    `Кожны правільны адказ дадае ${m === "grid" ? "яшчэ адну клетку" : "яшчэ адну лічбу"}. На кожнай даўжыні дзве спробы: тэст заканчваецца пасля дзвюх памылак запар. Рэкорд захоўваецца на тваёй прыладзе.`,
};
const UZ: Strings = {
  modes: { digits: "Raqamlar", backwards: "Teskari raqamlar", grid: "Kataklar ketma-ketligi" },
  modeGroup: "Test turi",
  best: "Rekord:",
  length: "Uzunlik",
  lastTry: " · oxirgi urinish",
  unit: (m, n) => `${n} ta ${m === "grid" ? "katak" : "raqam"}`,
  unitWord: (m) => (m === "grid" ? "katak" : "raqam"),
  cell: (n) => `Katak ${n}`,
  typeInOrder: "Raqamlarni xuddi shu tartibda yozing",
  typeReverse: "Raqamlarni teskari tartibda yozing",
  check: "Tekshirish",
  tapInOrder: (d, t) => `Kataklarni xuddi shu tartibda bosing (${d}/${t})`,
  intro: {
    grid: "Kataklar birin-ketin yonadi. Keyin ularni xuddi shu tartibda bosing.",
    backwards: "Raqamlar birin-ketin chiqadi. Keyin ularni teskari tartibda yozing: 4 7 1 bo‘lsa, 174.",
    digits: "Raqamlar birin-ketin chiqadi. Keyin ularni xuddi shu tartibda yozing.",
  },
  start: "Boshlash",
  correct: "To‘g‘ri!",
  notQuite: "Sal qoldi",
  next: (w) => `Keyingisi: ${w}.`,
  sequenceWas: "Ketma-ketlik:",
  cellsOrder: " (kataklar chapdan o‘ngga, yuqoridan pastga raqamlangan)",
  oneMore: (w) => `. ${w} bilan yana bitta urinish bor.`,
  cont: "Davom etish",
  yourSpan: "Xotira hajmingiz",
  tryAgain: "Yana urinish",
  typical: {
    digits: "Ko‘pchilik kattalar 6–8 ta raqamni to‘g‘ri tartibda eslab qoladi.",
    backwards: "Teskari tartib qiyinroq: ko‘pchilik kattalar 4–6 ta raqamgacha boradi.",
    grid: "Bunday ketma-ketlik vazifalarida ko‘pchilik kattalar 5–7 ta katakni takrorlaydi.",
  },
  note: (m) =>
    `Har bir to‘g‘ri javob yana bitta ${m === "grid" ? "katak" : "raqam"} qo‘shadi. Har bir uzunlikda ikki urinish bor; ketma-ket ikki xatodan keyin test tugaydi. Eng yaxshi natijangiz shu qurilmada saqlanadi.`,
};

const KK: Strings = {
  modes: { digits: "Сандар", backwards: "Сандар кері ретпен", grid: "Ұяшықтар реті" },
  modeGroup: "Тест түрі",
  best: "Рекорд:",
  length: "Ұзындық",
  lastTry: " · соңғы әрекет",
  unit: (m, n) => `${n} ${m === "grid" ? "ұяшық" : "сан"}`,
  unitWord: (m) => (m === "grid" ? "ұяшық" : "сан"),
  cell: (n) => `${n}-ұяшық`,
  typeInOrder: "Сандарды сол ретпен енгізіңіз",
  typeReverse: "Сандарды кері ретпен енгізіңіз",
  check: "Тексеру",
  tapInOrder: (d, t) => `Ұяшықтарды сол ретпен басыңыз (${d}/${t})`,
  intro: {
    grid: "Ұяшықтар бірінен соң бірі жанады. Содан кейін оларды сол ретпен басыңыз.",
    backwards: "Сандар бірінен соң бірі шығады. Содан кейін оларды кері ретпен енгізіңіз: 4 7 1 болса — 174.",
    digits: "Сандар бірінен соң бірі шығады. Содан кейін оларды сол ретпен енгізіңіз.",
  },
  start: "Бастау",
  correct: "Дұрыс!",
  notQuite: "Сәл қате",
  next: (w) => `Келесі: ${w}.`,
  sequenceWas: "Тізбек мынадай еді",
  cellsOrder: " (ұяшықтар солдан оңға, жоғарыдан төменге қарай нөмірленген)",
  oneMore: (w) => `. Ұзындығы ${w} болатын тағы бір әрекет бар.`,
  cont: "Жалғастыру",
  yourSpan: "Есте сақтау көлеміңіз",
  tryAgain: "Қайтадан",
  typical: {
    digits: "Ересектердің көбі дұрыс ретпен 6–8 санды есте сақтайды.",
    backwards: "Кері ретпен қиынырақ: ересектердің көбі 4–6 санды қайталай алады.",
    grid: "Мұндай рет тапсырмаларында ересектердің көбі 5–7 ұяшықты қайталайды.",
  },
  note: (m) =>
    `Әр дұрыс жауап тағы ${m === "grid" ? "бір ұяшық" : "бір сан"} қосады. Әр ұзындыққа екі әрекет беріледі; қатарынан екі қатеден кейін тест аяқталады. Ең жақсы нәтиже осы құрылғыда сақталады.`,
};

// 繁體中文（zh.brainura.app，2026-12-17）：「記憶力測驗」
const ZH: Strings = {
  modes: { digits: "數字", backwards: "數字倒背", grid: "方格順序" },
  modeGroup: "測驗模式",
  best: "最佳：",
  length: "長度",
  lastTry: " · 最後機會",
  unit: (m, n) => `${n} ${m === "grid" ? "格" : "位數"}`,
  unitWord: (m) => (m === "grid" ? "格" : "位數"),
  cell: (n) => `第 ${n} 格`,
  typeInOrder: "依序輸入數字",
  typeReverse: "倒著輸入數字",
  check: "確認",
  tapInOrder: (d, t) => `依相同順序點方格（${d}/${t}）`,
  intro: {
    grid: "方格會一個接一個亮起，然後依相同順序點選。",
    backwards: "數字會一個一個出現，然後倒著輸入：4 7 1 就輸入 174。",
    digits: "數字會一個一個出現，然後依相同順序輸入。",
  },
  start: "開始",
  correct: "答對了！",
  notQuite: "差一點",
  next: (w) => `下一題：${w}。`,
  sequenceWas: "正確順序是",
  cellsOrder: "（方格由左到右、由上到下計數）",
  oneMore: (w) => `。${w}還有一次機會。`,
  cont: "繼續",
  yourSpan: "你的記憶廣度",
  tryAgain: "再試一次",
  typical: {
    digits: "多數成人能依序記住約 6 到 8 位數字。",
    backwards: "倒背比較難：多數成人約能倒背 4 到 6 位數字。",
    grid: "在這類順序測驗中，多數成人約能記住 5 到 7 格。",
  },
  note: (m) => `每答對一次就多一${m === "grid" ? "格" : "位數字"}。每個長度有兩次機會，連續錯兩次測驗就結束。最佳紀錄會存在這台裝置上。`,
};

// 简体中文（zhs.brainura.app，2026-12-17）：「记忆力测试」
const ZHS: Strings = {
  modes: { digits: "数字", backwards: "数字倒背", grid: "方格顺序" },
  modeGroup: "测试模式",
  best: "最佳：",
  length: "长度",
  lastTry: " · 最后机会",
  unit: (m, n) => `${n} ${m === "grid" ? "格" : "位"}`,
  unitWord: (m) => (m === "grid" ? "格" : "位"),
  cell: (n) => `第 ${n} 格`,
  typeInOrder: "按顺序输入数字",
  typeReverse: "倒着输入数字",
  check: "确认",
  tapInOrder: (d, t) => `按相同顺序点方格（${d}/${t}）`,
  intro: {
    grid: "方格会一个接一个亮起，然后按相同顺序点击。",
    backwards: "数字会一个一个出现，然后倒着输入：4 7 1 就输入 174。",
    digits: "数字会一个一个出现，然后按相同顺序输入。",
  },
  start: "开始",
  correct: "答对了！",
  notQuite: "差一点",
  next: (w) => `下一题：${w}。`,
  sequenceWas: "正确顺序是",
  cellsOrder: "（方格从左到右、从上到下计数）",
  oneMore: (w) => `。${w}还有一次机会。`,
  cont: "继续",
  yourSpan: "你的记忆广度",
  tryAgain: "再试一次",
  typical: {
    digits: "大多数成年人能按顺序记住约 6 到 8 位数字。",
    backwards: "倒背更难：大多数成年人能倒背约 4 到 6 位数字。",
    grid: "在这类顺序测试中，大多数成年人能记住约 5 到 7 格。",
  },
  note: (m) => `每答对一次就多一${m === "grid" ? "格" : "位数字"}。每个长度有两次机会，连续错两次测试就结束。最佳记录保存在这台设备上。`,
};

const IS_ONE = (n: number) => n % 10 === 1 && n % 100 !== 11;
const IS: Strings = {
  modes: { digits: "Tölur", backwards: "Tölur afturábak", grid: "Reitir í röð" },
  modeGroup: "Tegund prófs",
  best: "Met:",
  length: "Lengd",
  lastTry: " · síðasta tilraun",
  unit: (m, n) => `${n} ${m === "grid" ? (IS_ONE(n) ? "reitur" : "reitir") : (IS_ONE(n) ? "tölustafur" : "tölustafir")}`,
  unitWord: (m) => (m === "grid" ? "reitir" : "tölustafir"),
  cell: (n) => `Reitur ${n}`,
  typeInOrder: "Skrifaðu tölustafina í sömu röð",
  typeReverse: "Skrifaðu tölustafina í öfugri röð",
  check: "Athuga",
  tapInOrder: (d, t) => `Pikkaðu á reitina í sömu röð (${d}/${t})`,
  intro: {
    grid: "Reitirnir lýsast upp einn í einu. Pikkaðu svo á þá í sömu röð.",
    backwards: "Tölustafirnir birtast einn í einu. Skrifaðu þá svo afturábak: 4 7 1 verður 174.",
    digits: "Tölustafirnir birtast einn í einu. Skrifaðu þá svo í sömu röð.",
  },
  start: "Byrja",
  correct: "Rétt!",
  notQuite: "Næstum því",
  next: (w) => `Næst: ${w}.`,
  sequenceWas: "Röðin var",
  cellsOrder: " (reitirnir taldir frá vinstri til hægri, ofan frá og niður)",
  oneMore: (w) => `. Ein tilraun enn: ${w}.`,
  cont: "Halda áfram",
  yourSpan: "Minnisspönnin þín",
  tryAgain: "Reyna aftur",
  typical: {
    digits: "Flestir fullorðnir muna 6 til 8 tölustafi í réttri röð.",
    backwards: "Afturábak er erfiðara: flestir fullorðnir ráða við 4 til 6 tölustafi.",
    grid: "Í svona raðverkefnum endurtaka flestir fullorðnir 5 til 7 reiti.",
  },
  note: (m) =>
    `Hvert rétt svar bætir við ${m === "grid" ? "einum reit" : "einum tölustaf"}. Þú hefur tvær tilraunir fyrir hverja lengd; tvær villur í röð ljúka prófinu. Besta spönnin þín er vistuð á þessu tæki.`,
};

const HY: Strings = {
  modes: { digits: "Թվեր", backwards: "Թվեր հակառակ", grid: "Վանդակների հաջորդականություն" },
  modeGroup: "Թեստի ռեժիմ",
  best: "Ռեկորդ՝",
  length: "Երկարություն",
  lastTry: " · վերջին փորձ",
  unit: (m, n) => `${n} ${m === "grid" ? "վանդակ" : "թիվ"}`,
  unitWord: (m) => (m === "grid" ? "վանդակ" : "թիվ"),
  cell: (n) => `Վանդակ ${n}`,
  typeInOrder: "Մուտքագրեք թվերը նույն հերթականությամբ",
  typeReverse: "Մուտքագրեք թվերը հակառակ հերթականությամբ",
  check: "Ստուգել",
  tapInOrder: (d, t) => `Հպեք վանդակներին նույն հերթականությամբ (${d}/${t})`,
  intro: {
    grid: "Վանդակները վառվում են մեկ առ մեկ։ Ապա հպեք դրանց նույն հերթականությամբ։",
    backwards: "Թվերը հայտնվում են մեկ առ մեկ։ Ապա մուտքագրեք դրանք հակառակ հերթականությամբ. եթե տեսաք 4 7 1, գրեք 174։",
    digits: "Թվերը հայտնվում են մեկ առ մեկ։ Ապա մուտքագրեք դրանք նույն հերթականությամբ։",
  },
  start: "Սկսել",
  correct: "Ճիշտ է։",
  notQuite: "Քիչ մնաց",
  next: (w) => `Հաջորդը՝ ${w}։`,
  sequenceWas: "Հաջորդականությունն էր՝",
  cellsOrder: " (վանդակները համարակալված են ձախից աջ, վերևից ներքև)",
  oneMore: (w) => `։ Այս երկարությամբ (${w}) ունեք ևս մեկ փորձ։`,
  cont: "Շարունակել",
  yourSpan: "Ձեր հիշողության ծավալը",
  tryAgain: "Փորձել նորից",
  typical: {
    digits: "Մեծահասակների մեծ մասը հիշում է 6–8 թիվ ճիշտ հերթականությամբ։",
    backwards: "Հակառակն ավելի դժվար է. մեծահասակների մեծ մասը հասնում է 4–6 թվի։",
    grid: "Նման հաջորդականության առաջադրանքներում մեծահասակների մեծ մասը կրկնում է 5–7 վանդակ։",
  },
  note: (m) =>
    `Յուրաքանչյուր ճիշտ պատասխան ավելացնում է ևս մեկ ${m === "grid" ? "վանդակ" : "թիվ"}։ Յուրաքանչյուր երկարությամբ ունեք երկու փորձ. երկու անընդմեջ սխալից հետո թեստն ավարտվում է։ Լավագույն արդյունքը պահվում է այս սարքում։`,
};

const KA: Strings = {
  modes: { digits: "ციფრები", backwards: "ციფრები უკუღმა", grid: "უჯრების თანმიმდევრობა" },
  modeGroup: "ტესტის რეჟიმი",
  best: "რეკორდი:",
  length: "სიგრძე",
  lastTry: " · ბოლო ცდა",
  unit: (m, n) => `${n} ${m === "grid" ? "უჯრა" : "ციფრი"}`,
  unitWord: (m) => (m === "grid" ? "უჯრა" : "ციფრი"),
  cell: (n) => `უჯრა ${n}`,
  typeInOrder: "აკრიფეთ ციფრები იმავე რიგით",
  typeReverse: "აკრიფეთ ციფრები შებრუნებული რიგით",
  check: "შემოწმება",
  tapInOrder: (d, t) => `შეეხეთ უჯრებს იმავე რიგით (${d}/${t})`,
  intro: {
    grid: "უჯრები სათითაოდ ანთდება. შემდეგ შეეხეთ მათ იმავე რიგით.",
    backwards: "ციფრები სათითაოდ ჩნდება. შემდეგ აკრიფეთ ისინი უკუღმა: თუ დაინახეთ 4 7 1, დაწერეთ 174.",
    digits: "ციფრები სათითაოდ ჩნდება. შემდეგ აკრიფეთ ისინი იმავე რიგით.",
  },
  start: "დაწყება",
  correct: "სწორია!",
  notQuite: "ცოტაც და",
  next: (w) => `შემდეგი: ${w}.`,
  sequenceWas: "თანმიმდევრობა იყო:",
  cellsOrder: " (უჯრები დანომრილია მარცხნიდან მარჯვნივ, ზემოდან ქვემოთ)",
  oneMore: (w) => `. ამ სიგრძეზე (${w}) კიდევ ერთი ცდა გაქვთ.`,
  cont: "გაგრძელება",
  yourSpan: "თქვენი მეხსიერების მოცულობა",
  tryAgain: "თავიდან ცდა",
  typical: {
    digits: "ზრდასრულთა უმრავლესობა 6–8 ციფრს იმახსოვრებს სწორი რიგით.",
    backwards: "უკუღმა უფრო რთულია: ზრდასრულთა უმრავლესობა 4–6 ციფრს აღწევს.",
    grid: "ასეთ თანმიმდევრობის დავალებებში ზრდასრულთა უმრავლესობა 5–7 უჯრას იმეორებს.",
  },
  note: (m) =>
    `ყოველი სწორი პასუხი კიდევ ერთ ${m === "grid" ? "უჯრას" : "ციფრს"} ამატებს. ყოველ სიგრძეზე ორი ცდა გაქვთ; ზედიზედ ორი შეცდომის შემდეგ ტესტი მთავრდება. საუკეთესო შედეგი ამ მოწყობილობაზე ინახება.`,
};

const SW: Strings = {
  modes: { digits: "Tarakimu", backwards: "Tarakimu kinyume", grid: "Mfuatano wa visanduku" },
  modeGroup: "Hali ya jaribio",
  best: "Rekodi:",
  length: "Urefu",
  lastTry: " · jaribio la mwisho",
  unit: (m, n) => (m === "grid" ? `visanduku ${n}` : `tarakimu ${n}`),
  unitWord: (m) => (m === "grid" ? "visanduku" : "tarakimu"),
  cell: (n) => `Kisanduku ${n}`,
  typeInOrder: "Andika tarakimu kwa mpangilio uleule",
  typeReverse: "Andika tarakimu kwa mpangilio wa kinyume",
  check: "Kagua",
  tapInOrder: (d, t) => `Gusa visanduku kwa mpangilio uleule (${d}/${t})`,
  intro: {
    grid: "Visanduku vinawaka kimoja kimoja. Kisha vigusa kwa mpangilio uleule.",
    backwards: "Tarakimu zinaonekana moja moja. Kisha ziandike kinyume: ukiona 4 7 1, andika 174.",
    digits: "Tarakimu zinaonekana moja moja. Kisha ziandike kwa mpangilio uleule.",
  },
  start: "Anza",
  correct: "Sahihi!",
  notQuite: "Karibu",
  next: (w) => `Inayofuata: ${w}.`,
  sequenceWas: "Mfuatano ulikuwa:",
  cellsOrder: " (visanduku vimehesabiwa kutoka kushoto kwenda kulia, juu kwenda chini)",
  oneMore: (w) => `. Una jaribio moja zaidi kwa urefu huu (${w}).`,
  cont: "Endelea",
  yourSpan: "Uwezo wa kumbukumbu yako",
  tryAgain: "Jaribu tena",
  typical: {
    digits: "Watu wazima wengi hukumbuka tarakimu 6–8 kwa mpangilio sahihi.",
    backwards: "Kinyume ni kigumu zaidi: watu wazima wengi hufika tarakimu 4–6.",
    grid: "Katika kazi za mfuatano kama hizi, watu wazima wengi hurudia visanduku 5–7.",
  },
  note: (m) =>
    `Kila jibu sahihi linaongeza ${m === "grid" ? "kisanduku" : "tarakimu"} moja. Una majaribio mawili kwa kila urefu; baada ya makosa mawili mfululizo jaribio linaisha. Matokeo yako bora yanahifadhiwa kwenye kifaa hiki.`,
};

const SQ: Strings = {
  modes: { digits: "Shifra", backwards: "Shifra mbrapsht", grid: "Radhë katrorësh" },
  modeGroup: "Mënyra e testit",
  best: "Rekordi:",
  length: "Gjatësia",
  lastTry: " · prova e fundit",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "katror" : "katrorë") : (n === 1 ? "shifër" : "shifra")}`,
  unitWord: (m) => (m === "grid" ? "katror" : "shifër"),
  cell: (n) => `Katrori ${n}`,
  typeInOrder: "Shkruani shifrat në të njëjtën radhë",
  typeReverse: "Shkruani shifrat në radhë të kundërt",
  check: "Kontrollo",
  tapInOrder: (d, t) => `Prekni katrorët në të njëjtën radhë (${d}/${t})`,
  intro: {
    grid: "Katrorët ndizen një nga një. Pastaj prekini në të njëjtën radhë.",
    backwards: "Shifrat shfaqen një nga një. Pastaj shkruajini mbrapsht: nëse shfaqen 4 7 1, shkruani 174.",
    digits: "Shifrat shfaqen një nga një. Pastaj shkruajini në të njëjtën radhë.",
  },
  start: "Fillo",
  correct: "Saktë!",
  notQuite: "Pothuajse",
  next: (w) => `Tjetra: ${w}.`,
  sequenceWas: "Radha ishte:",
  cellsOrder: " (katrorët numërohen nga e majta në të djathtë, nga lart poshtë)",
  oneMore: (w) => `. Keni edhe një provë me këtë gjatësi (${w}).`,
  cont: "Vazhdo",
  yourSpan: "Kapaciteti i kujtesës suaj",
  tryAgain: "Provo përsëri",
  typical: {
    digits: "Shumica e të rriturve mbajnë mend 6–8 shifra në radhën e duhur.",
    backwards: "Mbrapsht është më e vështirë: shumica e të rriturve arrijnë 4–6 shifra.",
    grid: "Në detyra të tilla me radhë, shumica e të rriturve përsërisin 5–7 katrorë.",
  },
  note: (m) =>
    `Çdo përgjigje e saktë shton ${m === "grid" ? "një katror" : "një shifër"}. Për çdo gjatësi keni dy prova; pas dy gabimeve radhazi testi mbaron. Rezultati më i mirë ruhet në këtë pajisje.`,
};

const AF: Strings = {
  modes: { digits: "Syfers", backwards: "Syfers agteruit", grid: "Blokkies in volgorde" },
  modeGroup: "Soort toets",
  best: "Rekord:",
  length: "Lengte",
  lastTry: " · laaste poging",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "blokkie" : "blokkies") : (n === 1 ? "syfer" : "syfers")}`,
  unitWord: (m) => (m === "grid" ? "blokkies" : "syfers"),
  cell: (n) => `Blokkie ${n}`,
  typeInOrder: "Tik die syfers in dieselfde volgorde",
  typeReverse: "Tik die syfers in omgekeerde volgorde",
  check: "Kontroleer",
  tapInOrder: (d, t) => `Tik die blokkies in dieselfde volgorde (${d}/${t})`,
  intro: {
    grid: "Die blokkies lig een vir een op. Tik hulle daarna in dieselfde volgorde.",
    backwards: "Die syfers verskyn een vir een. Tik hulle daarna agteruit: 4 7 1 word 174.",
    digits: "Die syfers verskyn een vir een. Tik hulle daarna in dieselfde volgorde.",
  },
  start: "Begin",
  correct: "Reg!",
  notQuite: "Amper",
  next: (w) => `Volgende: ${w}.`,
  sequenceWas: "Die reeks was",
  cellsOrder: " (blokkies van links na regs en van bo na onder getel)",
  oneMore: (w) => `. Nog een poging: ${w}.`,
  cont: "Gaan voort",
  yourSpan: "Jou geheuespan",
  tryAgain: "Probeer weer",
  typical: {
    digits: "Die meeste volwassenes onthou 6 tot 8 syfers in die regte volgorde.",
    backwards: "Agteruit is moeiliker: die meeste volwassenes hanteer 4 tot 6 syfers.",
    grid: "In sulke reekstake herhaal die meeste volwassenes 5 tot 7 blokkies.",
  },
  note: (m) =>
    `Elke regte antwoord voeg ${m === "grid" ? "een blokkie" : "een syfer"} by. Jy kry twee pogings per lengte; twee foute na mekaar beëindig die toets. Jou beste span word net op hierdie toestel gestoor.`,
};
const GL: Strings = {
  modes: { digits: "Cifras", backwards: "Cifras ao revés", grid: "Secuencia de celas" },
  modeGroup: "Tipo de test",
  best: "Marca:",
  length: "Lonxitude",
  lastTry: " · último intento",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "cela" : "celas") : (n === 1 ? "cifra" : "cifras")}`,
  unitWord: (m) => (m === "grid" ? "celas" : "cifras"),
  cell: (n) => `Cela ${n}`,
  typeInOrder: "Escribe as cifras na mesma orde",
  typeReverse: "Escribe as cifras en orde inversa",
  check: "Comprobar",
  tapInOrder: (d, t) => `Toca as celas na mesma orde (${d}/${t})`,
  intro: {
    grid: "As celas ilumínanse unha tras outra. Despois, tócaas na mesma orde.",
    backwards: "As cifras aparecen unha tras outra. Despois, escríbeas ao revés: para 4 7 1, escribe 174.",
    digits: "As cifras aparecen unha tras outra. Despois, escríbeas na mesma orde.",
  },
  start: "Comezar",
  correct: "Correcto!",
  notQuite: "Case",
  next: (w) => `A seguinte: ${w}.`,
  sequenceWas: "A secuencia era",
  cellsOrder: " (celas numeradas de esquerda a dereita, de arriba abaixo)",
  oneMore: (w) => `. Un intento máis: ${w}.`,
  cont: "Continuar",
  yourSpan: "A túa amplitude de memoria",
  tryAgain: "Volver tentar",
  typical: {
    digits: "A maioría dos adultos lembran 6–8 cifras en orde.",
    backwards: "Ao revés é máis difícil: a maioría dos adultos lembran 4–6.",
    grid: "En tarefas de secuencia coma esta, a maioría dos adultos repiten 5–7 celas.",
  },
  note: (m) =>
    `Cada resposta correcta engade ${m === "grid" ? "unha cela máis" : "unha cifra máis"}. Cada lonxitude ten dous intentos; despois de dous erros seguidos, o test remata. O mellor resultado gárdase neste dispositivo.`,
};

const MN: Strings = {
  modes: { digits: "Тоо", backwards: "Тоо урвуугаар", grid: "Нүдний дараалал" },
  modeGroup: "Тестийн төрөл",
  best: "Дээд амжилт:",
  length: "Урт",
  lastTry: " · сүүлчийн оролдлого",
  unit: (m, n) => `${n} ${m === "grid" ? "нүд" : "тоо"}`,
  unitWord: (m) => (m === "grid" ? "нүд" : "тоо"),
  cell: (n) => `Нүд ${n}`,
  typeInOrder: "Тоонуудыг яг тэр дарааллаар бичнэ үү",
  typeReverse: "Тоонуудыг урвуу дарааллаар бичнэ үү",
  check: "Шалгах",
  tapInOrder: (d, t) => `Нүднүүдийг яг тэр дарааллаар дарна уу (${d}/${t})`,
  intro: {
    grid: "Нүднүүд нэг нэгээр асна. Дараа нь тэдгээрийг яг тэр дарааллаар дарна уу.",
    backwards: "Тоонууд нэг нэгээр гарна. Дараа нь тэдгээрийг урвуугаар бичнэ үү: 4 7 1 бол 174.",
    digits: "Тоонууд нэг нэгээр гарна. Дараа нь тэдгээрийг яг тэр дарааллаар бичнэ үү.",
  },
  start: "Эхлэх",
  correct: "Зөв!",
  notQuite: "Бараг л болсон",
  next: (w) => `Дараагийнх: ${w}.`,
  sequenceWas: "Дараалал нь:",
  cellsOrder: " (нүднүүд зүүнээс баруун, дээрээс доош дугаарлагдсан)",
  oneMore: (w) => `. Мөн ийм урттай (${w}) дахин нэг оролдлого.`,
  cont: "Үргэлжлүүлэх",
  yourSpan: "Таны санах ойн багтаамж",
  tryAgain: "Дахин",
  typical: {
    digits: "Ихэнх насанд хүрэгчид зөв дарааллаар 6–8 тоо санадаг.",
    backwards: "Урвуугаар нь хэцүү: ихэнх насанд хүрэгчид 4–6 тоо хүртэл хүрдэг.",
    grid: "Ийм дарааллын даалгаварт ихэнх насанд хүрэгчид 5–7 нүд давтдаг.",
  },
  note: (m) =>
    `Зөв хариулт бүр ${m === "grid" ? "нэг нүд" : "нэг тоо"} нэмнэ. Урт бүрт хоёр оролдлого байна; дараалсан хоёр алдааны дараа тест дуусна. Хамгийн сайн үр дүн энэ төхөөрөмж дээр хадгалагдана.`,
};

const EU: Strings = {
  modes: { digits: "Zifrak", backwards: "Atzekoz aurrera", grid: "Gelaxkak ordenan" },
  modeGroup: "Test mota",
  best: "Marka:",
  length: "Luzera",
  lastTry: " · azken saiakera",
  unit: (m, n) => (m === "grid" ? (n === 1 ? "gelaxka 1" : `${n} gelaxka`) : n === 1 ? "zifra 1" : `${n} zifra`),
  unitWord: (m) => (m === "grid" ? "gelaxka" : "zifra"),
  cell: (n) => `${n}. gelaxka`,
  typeInOrder: "Idatzi zifrak ordena berean",
  typeReverse: "Idatzi zifrak atzekoz aurrera",
  check: "Egiaztatu",
  tapInOrder: (d, t) => `Sakatu gelaxkak ordena berean (${d}/${t})`,
  intro: {
    grid: "Gelaxkak banan-banan pizten dira. Ondoren, sakatu ordena berean.",
    backwards: "Zifrak banan-banan agertzen dira. Ondoren, idatzi atzekoz aurrera: 4 7 1 → 174.",
    digits: "Zifrak banan-banan agertzen dira. Ondoren, idatzi ordena berean.",
  },
  start: "Hasi",
  correct: "Zuzena!",
  notQuite: "Ia-ia",
  next: (w) => `Hurrengoa: ${w}.`,
  sequenceWas: "Segida hau zen:",
  cellsOrder: " (gelaxkak ezkerretik eskuinera eta goitik behera zenbatuta)",
  oneMore: (w) => `. Beste saiakera bat: ${w}.`,
  cont: "Jarraitu",
  yourSpan: "Zure memoria-ahalmena",
  tryAgain: "Saiatu berriro",
  typical: {
    digits: "Heldu gehienek 6–8 zifra errepikatzen dituzte ordena zuzenean.",
    backwards: "Atzekoz aurrera zailagoa da: heldu gehienek 4–6 zifra errepikatzen dituzte.",
    grid: "Honelako zereginetan, heldu gehienek 5–7 gelaxka errepikatzen dituzte.",
  },
  note: (m) =>
    `Erantzun zuzen bakoitzak ${m === "grid" ? "gelaxka bat" : "zifra bat"} gehitzen du. Luzera bakoitzeko bi saiakera dituzu; jarraian bi akats eginez gero, testa amaitzen da. Zure emaitzarik onena gailu honetan bakarrik gordetzen da.`,
};

const SI: Strings = {
  modes: { digits: "ඉලක්කම්", backwards: "ආපස්සට ඉලක්කම්", grid: "කොටු අනුපිළිවෙළ" },
  modeGroup: "පරීක්ෂණ වර්ගය",
  best: "හොඳම:",
  length: "දිග",
  lastTry: " · අවසන් උත්සාහය",
  unit: (m, n) => `${m === "grid" ? "කොටු" : "ඉලක්කම්"} ${n}`,
  unitWord: (m) => (m === "grid" ? "කොටු" : "ඉලක්කම්"),
  cell: (n) => `කොටුව ${n}`,
  typeInOrder: "ඉලක්කම් එම පිළිවෙළටම ටයිප් කරන්න",
  typeReverse: "ඉලක්කම් අග සිට මුලට ටයිප් කරන්න",
  check: "පරීක්ෂා කරන්න",
  tapInOrder: (d, t) => `කොටු එම පිළිවෙළටම ඔබන්න (${d}/${t})`,
  intro: {
    grid: "කොටු එකින් එක දැල්වේ. ඉන්පසු ඒවා එම පිළිවෙළටම ඔබන්න.",
    backwards: "ඉලක්කම් එකින් එක දිස් වේ. ඉන්පසු ඒවා අග සිට මුලට ටයිප් කරන්න: 4 7 1 නම් 174.",
    digits: "ඉලක්කම් එකින් එක දිස් වේ. ඉන්පසු ඒවා එම පිළිවෙළටම ටයිප් කරන්න.",
  },
  start: "අරඹන්න",
  correct: "නිවැරදියි!",
  notQuite: "පොඩ්ඩක් වැරදියි",
  next: (w) => `ඊළඟට: ${w}.`,
  sequenceWas: "අනුපිළිවෙළ වූයේ",
  cellsOrder: " (කොටු ගණන් කරන්නේ වමේ සිට දකුණට, ඉහළ සිට පහළට)",
  oneMore: (w) => `. තව එක් උත්සාහයක්: ${w}.`,
  cont: "ඉදිරියට",
  yourSpan: "ඔබේ මතක පරාසය",
  tryAgain: "නැවත උත්සාහ කරන්න",
  typical: {
    digits: "බොහෝ වැඩිහිටියන්ට ඉලක්කම් 6–8ක් පිළිවෙළට මතක තබාගත හැකිය.",
    backwards: "ආපස්සට කීම වඩා අපහසුයි: බොහෝ වැඩිහිටියන්ට ඉලක්කම් 4–6ක් හැකිය.",
    grid: "මෙවැනි කාර්යවලදී බොහෝ වැඩිහිටියන් කොටු 5–7ක් නිවැරදිව නැවත ඔබයි.",
  },
  note: (m) =>
    `සෑම නිවැරදි පිළිතුරකින්ම තව ${m === "grid" ? "කොටුවක්" : "ඉලක්කමක්"} එකතු වේ. සෑම දිගකටම උත්සාහ දෙකක් ඇත; පිට පිට දෙවරක් වැරදුණොත් පරීක්ෂණය අවසන් වේ. හොඳම ප්‍රතිඵලය සුරැකෙන්නේ මෙම උපාංගයේ පමණි.`,
};

const AM: Strings = {
  modes: { digits: "አሃዞች", backwards: "አሃዞች ወደ ኋላ", grid: "ሳጥኖች በቅደም ተከተል" },
  modeGroup: "የፈተናው ዓይነት",
  best: "ክብረ ወሰን፦",
  length: "ርዝመት",
  lastTry: " · የመጨረሻ ሙከራ",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "ሳጥን" : "ሳጥኖች") : (n === 1 ? "አሃዝ" : "አሃዞች")}`,
  unitWord: (m) => (m === "grid" ? "ሳጥኖች" : "አሃዞች"),
  cell: (n) => `ሳጥን ${n}`,
  typeInOrder: "አሃዞቹን በዚያው ቅደም ተከተል ያስገቡ",
  typeReverse: "አሃዞቹን ከመጨረሻው ወደ መጀመሪያው ያስገቡ",
  check: "ያረጋግጡ",
  tapInOrder: (d, t) => `ሳጥኖቹን በዚያው ቅደም ተከተል ይንኩ (${d}/${t})`,
  intro: {
    grid: "ሳጥኖቹ አንድ በአንድ ይበራሉ። ከዚያ በዚያው ቅደም ተከተል ይንኳቸው።",
    backwards: "አሃዞቹ አንድ በአንድ ይታያሉ። ከዚያ ወደ ኋላ ያስገቧቸው፦ 4 7 1 ከሆነ 174።",
    digits: "አሃዞቹ አንድ በአንድ ይታያሉ። ከዚያ በዚያው ቅደም ተከተል ያስገቧቸው።",
  },
  start: "ይጀምሩ",
  correct: "ትክክል!",
  notQuite: "ለጥቂት ተሳስቷል",
  next: (w) => `ቀጣዩ፦ ${w}።`,
  sequenceWas: "ቅደም ተከተሉ ይህ ነበር፦",
  cellsOrder: " (ሳጥኖቹ ከግራ ወደ ቀኝ እና ከላይ ወደ ታች ይቆጠራሉ)",
  oneMore: (w) => `። አንድ ተጨማሪ ሙከራ፦ ${w}።`,
  cont: "ይቀጥሉ",
  yourSpan: "የማስታወስ አቅምዎ",
  tryAgain: "እንደገና ይሞክሩ",
  typical: {
    digits: "አብዛኞቹ አዋቂዎች ከ6 እስከ 8 አሃዞችን በትክክለኛው ቅደም ተከተል ያስታውሳሉ።",
    backwards: "ወደ ኋላ መድገም ይከብዳል፦ አብዛኞቹ አዋቂዎች ከ4 እስከ 6 አሃዞችን ይደግማሉ።",
    grid: "እንዲህ ባለው ፈተና አብዛኞቹ አዋቂዎች ከ5 እስከ 7 ሳጥኖችን ይደግማሉ።",
  },
  note: (m) =>
    `እያንዳንዱ ትክክለኛ መልስ አንድ ${m === "grid" ? "ሳጥን" : "አሃዝ"} ይጨምራል። ለእያንዳንዱ ርዝመት ሁለት ሙከራ አለዎት፤ በተከታታይ ሁለት ጊዜ ከተሳሳቱ ፈተናው ያበቃል። ከፍተኛ ውጤትዎ በዚህ መሣሪያ ላይ ብቻ ይቀመጣል።`,
};

const ZU: Strings = {
  modes: { digits: "Izinombolo", backwards: "Ngokuhlehla", grid: "Izikwele zegridi" },
  modeGroup: "Uhlobo lokuhlolwa",
  best: "Irekhodi:",
  length: "Ubude",
  lastTry: " · umzamo wokugcina",
  unit: (m, n) => (m === "grid" ? `izikwele ezingu-${n}` : `izinombolo ezingu-${n}`),
  unitWord: (m) => (m === "grid" ? "izikwele" : "izinombolo"),
  cell: (n) => `Isikwele ${n}`,
  typeInOrder: "Thayipha izinombolo ngokulandelana kwazo",
  typeReverse: "Thayipha izinombolo ngokuhlehla",
  check: "Hlola",
  tapInOrder: (d, t) => `Thepha izikwele ngokulandelana okufanayo (${d}/${t})`,
  intro: {
    grid: "Izikwele zikhanya ngasinye ngasinye. Bese uzithepha ngokulandelana okufanayo.",
    backwards: "Izinombolo zivela ngayinye ngayinye. Bese uzithayipha ngokuhlehla: uma ubone 4 7 1, thayipha 174.",
    digits: "Izinombolo zivela ngayinye ngayinye. Bese uzithayipha ngokulandelana okufanayo.",
  },
  start: "Qala",
  correct: "Kulungile!",
  notQuite: "Bekuseduze",
  next: (w) => `Okulandelayo: ${w}.`,
  sequenceWas: "Bekulandelana kanje:",
  cellsOrder: " (izikwele zibalwa kusukela kwesokunxele kuya kwesokudla, kusukela phezulu kuya phansi)",
  oneMore: (w) => `. Usenomunye umzamo kulobu bude (${w}).`,
  cont: "Qhubeka",
  yourSpan: "Umthamo wenkumbulo yakho",
  tryAgain: "Zama futhi",
  typical: {
    digits: "Abantu abadala abaningi bakhumbula izinombolo ezingu-6–8 ngokulandelana.",
    backwards: "Ngokuhlehla kunzima kakhudlwana: abantu abadala abaningi bafika ezinombolweni ezingu-4–6.",
    grid: "Emisebenzini yokulandelana enjengale, abantu abadala abaningi baphinda izikwele ezingu-5–7.",
  },
  note: (m) =>
    `Impendulo ngayinye elungile yengeza ${m === "grid" ? "isikwele esisodwa" : "inombolo eyodwa"}. Unemizamo emibili kubude ngabunye; ngemva kwamaphutha amabili alandelanayo ukuhlolwa kuyaphela. Umphumela wakho omuhle kakhulu ulondolozwa kule divayisi.`,
};

// ລາວ (27.12.2026): «ທ່ານ», кнопки — короткий глагол; «ຖອຍຫຼັງ» — обратный порядок (STATUS_lo.md).
const LO: Strings = {
  modes: { digits: "ຕົວເລກ", backwards: "ຕົວເລກຖອຍຫຼັງ", grid: "ລຳດັບຊ່ອງ" },
  modeGroup: "ຮູບແບບການທົດສອບ",
  best: "ດີທີ່ສຸດ:",
  length: "ຄວາມຍາວ",
  lastTry: " · ໂອກາດສຸດທ້າຍ",
  unit: (m, n) => `${n} ${m === "grid" ? "ຊ່ອງ" : "ຕົວ"}`,
  unitWord: (m) => (m === "grid" ? "ຊ່ອງ" : "ຕົວ"),
  cell: (n) => `ຊ່ອງ ${n}`,
  typeInOrder: "ພິມຕົວເລກຕາມລຳດັບ",
  typeReverse: "ພິມຕົວເລກຖອຍຫຼັງ",
  check: "ກວດ",
  tapInOrder: (d, t) => `ແຕະຊ່ອງຕາມລຳດັບເດີມ (${d}/${t})`,
  intro: {
    grid: "ຊ່ອງຈະແຈ້ງຂຶ້ນເທື່ອລະຊ່ອງ. ຈາກນັ້ນໃຫ້ແຕະຕາມລຳດັບເດີມ.",
    backwards: "ຕົວເລກຈະຂຶ້ນມາເທື່ອລະຕົວ. ຈາກນັ້ນໃຫ້ພິມຖອຍຫຼັງ: 4 7 1 ຕ້ອງພິມວ່າ 174.",
    digits: "ຕົວເລກຈະຂຶ້ນມາເທື່ອລະຕົວ. ຈາກນັ້ນໃຫ້ພິມຕາມລຳດັບເດີມ.",
  },
  start: "ເລີ່ມ",
  correct: "ຖືກຕ້ອງ!",
  notQuite: "ຍັງບໍ່ຖືກ",
  next: (w) => `ຕໍ່ໄປ: ${w}`,
  sequenceWas: "ລຳດັບທີ່ຖືກແມ່ນ",
  cellsOrder: " (ນັບຊ່ອງຈາກຊ້າຍໄປຂວາ, ເທິງລົງລຸ່ມ)",
  oneMore: (w) => ` ລອງອີກເທື່ອໜຶ່ງໃນຄວາມຍາວ ${w}.`,
  cont: "ໄປຕໍ່",
  yourSpan: "ຊ່ວງຄວາມຈຳຂອງທ່ານ",
  tryAgain: "ລອງອີກຄັ້ງ",
  typical: {
    digits: "ຜູ້ໃຫຍ່ສ່ວນຫຼາຍຈື່ຕົວເລກຕາມລຳດັບໄດ້ປະມານ 6–8 ຕົວ.",
    backwards: "ການທວນຕົວເລກຖອຍຫຼັງຍາກກວ່າ: ຜູ້ໃຫຍ່ສ່ວນຫຼາຍເຮັດໄດ້ປະມານ 4–6 ຕົວ.",
    grid: "ໃນການທົດສອບລຳດັບແບບນີ້ ຜູ້ໃຫຍ່ສ່ວນຫຼາຍຈື່ໄດ້ປະມານ 5–7 ຊ່ອງ.",
  },
  note: (m) =>
    `ຕອບຖືກໜຶ່ງເທື່ອ ລຳດັບຈະຍາວຂຶ້ນອີກໜຶ່ງ${m === "grid" ? "ຊ່ອງ" : "ຕົວ"}. ແຕ່ລະຄວາມຍາວມີສອງໂອກາດ: ຜິດສອງເທື່ອຕິດກັນ ການທົດສອບຈະຈົບ. ຜົນທີ່ດີທີ່ສຸດບັນທຶກໄວ້ໃນອຸປະກອນນີ້.`,
};

const RM: Strings = {
  modes: { digits: "Cifras", backwards: "Cifras enavos", grid: "Chaschettas en successiun" },
  modeGroup: "Varianta dal test",
  best: "Record:",
  length: "Lunghezza",
  lastTry: " · ultima emprova",
  unit: (m, n) => `${n} ${m === "grid" ? (n === 1 ? "chaschetta" : "chaschettas") : (n === 1 ? "cifra" : "cifras")}`,
  unitWord: (m) => (m === "grid" ? "chaschettas" : "cifras"),
  cell: (n) => `Chaschetta ${n}`,
  typeInOrder: "Scriva las cifras en il medem urden",
  typeReverse: "Scriva las cifras en urden invers",
  check: "Controllar",
  tapInOrder: (d, t) => `Clicca sin las chaschettas en il medem urden (${d}/${t})`,
  intro: {
    grid: "Las chaschettas s'illumineschan ina suenter l'autra. Clicca lura sin ellas en il medem urden.",
    backwards: "Las cifras cumparan ina suenter l'autra. Scriva ellas lura enavos: 4 7 1 daventa 174.",
    digits: "Las cifras cumparan ina suenter l'autra. Scriva ellas lura en il medem urden.",
  },
  start: "Cumenzar",
  correct: "Correct!",
  notQuite: "Quasi",
  next: (w) => `Proxima lunghezza: ${w}.`,
  sequenceWas: "La successiun era",
  cellsOrder: " (chaschettas dumbradas da sanestra a dretga e da sisum fin giudim)",
  oneMore: (w) => `. Anc in'emprova: ${w}.`,
  cont: "Cuntinuar",
  yourSpan: "Tia capacitad",
  tryAgain: "Anc ina giada",
  typical: {
    digits: "Las bleras persunas creschidas tegnan endament 6 fin 8 cifras en il dretg urden.",
    backwards: "Enavos èsi pli grev: las bleras persunas creschidas cuntanschan 4 fin 6 cifras.",
    grid: "En talas incumbensas repetan las bleras persunas creschidas 5 fin 7 chaschettas.",
  },
  note: (m) =>
    `Mintga resposta correcta agiuntescha ${m === "grid" ? "ina chaschetta" : "ina cifra"}. Ti has duas emprovas per lunghezza; dus sbagls in suenter l'auter fineschan il test. Tes meglier resultat vegn memorisà mo sin quest apparat.`,
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export function MemoryTest({ lang = "en", initial = "digits" }: { lang?: Locale; initial?: Mode }) {
  const t = STRINGS[lang];
  const [mode, setMode] = useState<Mode>(initial);
  const [phase, setPhase] = useState<Phase>("idle");
  const [len, setLen] = useState(3);
  const [seq, setSeq] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [strike, setStrike] = useState(false);
  const [span, setSpan] = useState(0);
  const [entry, setEntry] = useState("");
  const [taps, setTaps] = useState<number[]>([]);
  const [lastOk, setLastOk] = useState(true);
  const [wrongCell, setWrongCell] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const contRef = useRef<HTMLButtonElement>(null);

  const cfg = MODES.find((m) => m.key === mode)!;

  useEffect(() => setBest(loadBest(`memory-${mode}`)), [mode]);

  // Показ последовательности: элемент горит `on` мс, пауза `off` мс.
  useEffect(() => {
    if (phase !== "show") return;
    const on = mode === "grid" ? 650 : 900;
    const off = 250;
    const ids: ReturnType<typeof setTimeout>[] = [];
    let i = 0;
    const tick = () => {
      if (i >= seq.length) {
        setLit(null);
        setPhase("input");
        return;
      }
      setLit(i);
      ids.push(
        setTimeout(() => {
          setLit(null);
          i++;
          ids.push(setTimeout(tick, off));
        }, on),
      );
    };
    ids.push(setTimeout(tick, 600));
    return () => ids.forEach(clearTimeout);
  }, [phase, seq, mode]);

  useEffect(() => {
    if (phase === "input" && mode !== "grid") inputRef.current?.focus();
    if (phase === "feedback" || phase === "done") contRef.current?.focus();
  }, [phase, mode]);

  const round = (n: number) => {
    setLen(n);
    setSeq(makeSeq(mode, n));
    setEntry("");
    setTaps([]);
    setWrongCell(null);
    setPhase("show");
  };

  const begin = () => {
    setSpan(0);
    setStrike(false);
    round(cfg.start);
  };

  const finish = (ok: boolean) => {
    setLastOk(ok);
    if (ok) {
      setSpan(len);
      setStrike(false);
      if (mode === "grid" && len >= MAX_GRID) {
        setBest(saveBest(`memory-${mode}`, len, "max"));
        setPhase("done");
        return;
      }
      setPhase("feedback");
    } else if (strike) {
      if (span > 0) setBest(saveBest(`memory-${mode}`, span, "max"));
      setPhase("done");
    } else {
      setStrike(true);
      setPhase("feedback");
    }
  };

  const next = () => round(lastOk ? len + 1 : len);

  const submitDigits = () => {
    const want = (mode === "backwards" ? [...seq].reverse() : seq).join("");
    finish(entry.trim() === want);
  };

  const tapCell = (c: number) => {
    if (phase !== "input" || mode !== "grid") return;
    const k = taps.length;
    const t = [...taps, c];
    setTaps(t);
    if (seq[k] !== c) {
      setWrongCell(c);
      finish(false);
    } else if (t.length === seq.length) {
      finish(true);
    }
  };

  const pickMode = (m: Mode) => {
    setMode(m);
    setPhase("idle");
    setSpan(0);
    setStrike(false);
    setLit(null);
  };

  const shownSeq = (mode === "grid" ? seq.map((c) => c + 1) : seq).join(" ");

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.modeGroup}>
        {MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => pickMode(m.key)}
            aria-pressed={m.key === mode}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${m.key === mode ? "bg-[var(--color-primary)] text-white" : "border border-[var(--color-border)] bg-white text-[var(--color-text)]"}`}
          >
            {t.modes[m.key]}
          </button>
        ))}
        <span className="ms-auto text-sm tabular-nums text-[var(--color-text-secondary)]" aria-live="polite">
          {phase === "idle" || phase === "done"
            ? best !== null && <>{t.best} <strong className="text-[var(--color-text)]">{t.unit(mode, best)}</strong></>
            : <>{t.length} <strong className="text-[var(--color-text)]">{len}</strong>{strike && t.lastTry}</>}
        </span>
      </div>

      <div className="relative mx-auto mt-4 flex min-h-[340px] w-full max-w-[520px] flex-col items-center justify-center rounded-3xl bg-[var(--color-surface)] p-4 shadow-inner sm:min-h-[380px]">
        {mode === "grid" ? (
          <div
            className="grid aspect-square w-full max-w-[340px] gap-2"
            style={{ gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: MAX_GRID }, (_, c) => {
              const on = phase === "show" && lit !== null && seq[lit] === c;
              const tapped = phase === "input" && taps.includes(c) && wrongCell !== c;
              const bad = wrongCell === c && phase !== "show";
              return (
                <button
                  key={c}
                  type="button"
                  disabled={phase !== "input"}
                  onPointerDown={(e) => { e.preventDefault(); tapCell(c); }}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tapCell(c); } }}
                  aria-label={t.cell(c + 1)}
                  className={`rounded-xl border transition-colors duration-100 touch-manipulation select-none ${
                    bad ? "border-[#E74C3C] bg-[#FDECEA]" : on ? "border-transparent bg-[var(--color-primary)]" : tapped ? "border-transparent bg-[var(--color-primary)]/25" : "border-[var(--color-border)] bg-white"
                  }`}
                />
              );
            })}
          </div>
        ) : (
          <div className="flex h-40 items-center justify-center" aria-live="off">
            {phase === "show" && (
              <span className="text-8xl font-extrabold tabular-nums text-[var(--color-text)]">
                {lit !== null ? seq[lit] : ""}
              </span>
            )}
            {phase === "input" && (
              <form
                onSubmit={(e) => { e.preventDefault(); submitDigits(); }}
                className="flex w-full max-w-[320px] flex-col items-center gap-3"
              >
                <label htmlFor="mem-entry" className="text-sm font-medium text-[var(--color-text-secondary)]">
                  {mode === "backwards" ? t.typeReverse : t.typeInOrder}
                </label>
                <input
                  id="mem-entry"
                  ref={inputRef}
                  inputMode="numeric"
                  autoComplete="off"
                  value={entry}
                  onChange={(e) => setEntry(e.target.value.replace(/\D/g, "").slice(0, 20))}
                  className="w-full rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-center text-3xl font-bold tracking-[0.3em] tabular-nums text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                />
                <button type="submit" disabled={!entry} className="btn-gradient rounded-full px-8 py-3 font-bold text-white disabled:opacity-50">
                  {t.check}
                </button>
              </form>
            )}
          </div>
        )}

        {mode === "grid" && phase === "input" && (
          <p className="mt-3 text-sm font-medium text-[var(--color-text-secondary)]">
            {t.tapInOrder(taps.length, seq.length)}
          </p>
        )}

        {(phase === "idle" || phase === "feedback" || phase === "done") && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl bg-[var(--color-surface)]/90 p-6 text-center backdrop-blur-[2px]">
            {phase === "idle" && (
              <>
                <p className="max-w-xs text-[var(--color-text-secondary)]">
                  {t.intro[mode]}
                </p>
                <button type="button" onClick={begin} className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]">
                  {t.start}
                </button>
              </>
            )}
            {phase === "feedback" && (
              <>
                <p className="text-2xl font-bold text-[var(--color-text)]">
                  {lastOk ? t.correct : t.notQuite}
                </p>
                <p className="max-w-xs text-sm text-[var(--color-text-secondary)]">
                  {lastOk
                    ? t.next(t.unit(mode, len + 1))
                    : <>{t.sequenceWas} <strong dir="ltr" className="tabular-nums text-[var(--color-text)]">{shownSeq}</strong>{mode === "grid" ? t.cellsOrder : ""}{t.oneMore(t.unit(mode, len))}</>}
                </p>
                <button ref={contRef} type="button" onClick={next} className="btn-gradient rounded-full px-8 py-3 font-bold text-white">
                  {t.cont}
                </button>
              </>
            )}
            {phase === "done" && (
              <>
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">{t.yourSpan}</p>
                <p className="text-5xl font-extrabold tabular-nums text-[var(--color-text)]">
                  {span > 0 ? span : `< ${cfg.start}`} <span className="text-2xl font-bold">{t.unitWord(mode, span > 0 ? span : cfg.start)}</span>
                </p>
                <p className="max-w-xs text-sm text-[var(--color-text-secondary)]">{t.typical[mode]}</p>
                <button ref={contRef} type="button" onClick={begin} className="btn-gradient rounded-full px-8 py-3 font-bold text-white">
                  {t.tryAgain}
                </button>
              </>
            )}
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
        {t.note(mode)}
      </p>
    </div>
  );
}
