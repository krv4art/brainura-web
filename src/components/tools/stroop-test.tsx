"use client";

// Тест Струпа: слово-название цвета напечатано цветом; ответить ЦВЕТОМ ЧЕРНИЛ.
// 24 предъявления, половина совпадающих (congruent), половина нет. Считаем среднее
// время верных ответов по каждому типу; разница = эффект Струпа (интерференция).
// Клавиши: R, G, B, Y. Фон стимула тёмный — все четыре цвета на нём читаются.

import { pluralLv } from "@/lib/plural-lv";
import { pluralLt } from "@/lib/plural-lt";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { loadBest, saveBest } from "./storage";

const COLORS = [
  { key: "red", label: "Red", ink: "#FF5A4E", hotkey: "r" },
  { key: "green", label: "Green", ink: "#3DDC84", hotkey: "g" },
  { key: "blue", label: "Blue", ink: "#5AA9FF", hotkey: "b" },
  { key: "yellow", label: "Yellow", ink: "#FFD43B", hotkey: "y" },
] as const;
type ColorKey = (typeof COLORS)[number]["key"];

const TRIALS = 24;

interface Trial {
  word: ColorKey;
  ink: ColorKey;
}
interface Answer {
  congruent: boolean;
  correct: boolean;
  ms: number;
}

function makeTrials(): Trial[] {
  const out: Trial[] = [];
  for (let i = 0; i < TRIALS; i++) {
    const ink = COLORS[Math.floor(Math.random() * 4)].key;
    let word: ColorKey = ink;
    if (i % 2 === 1) {
      const others = COLORS.filter((c) => c.key !== ink);
      word = others[Math.floor(Math.random() * 3)].key;
    }
    out.push({ word, ink });
  }
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const mean = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);

// 🔒 Строки — по языкам. Слова-цвета и клавиши — на языке страницы; первые буквы
// четырёх цветов должны различаться (иначе клавиши 1–4). Новый язык без записи не соберётся.
interface Strings {
  colors: Record<ColorKey, { label: string; hotkey: string }>;
  intro: (trials: number, keys: string) => [string, string, string];
  start: string;
  effect: string;
  matching: string;
  mismatched: string;
  accuracy: string;
  again: string;
  explain: string;
  smallest: string;
  /** «ms» / «мс» */
  ms: string;
}

const EN: Strings = {
  colors: {
    red: { label: "Red", hotkey: "r" },
    green: { label: "Green", hotkey: "g" },
    blue: { label: "Blue", hotkey: "b" },
    yellow: { label: "Yellow", hotkey: "y" },
  },
  intro: (n, keys) => [
    "A color word appears in colored ink. Click the ",
    "ink color",
    `, not the word. ${n} words, as fast and accurately as you can. Keyboard: ${keys}.`,
  ],
  start: "Start the Stroop test",
  effect: "Your Stroop effect",
  matching: "Matching",
  mismatched: "Mismatched",
  accuracy: "Accuracy",
  again: "Try again",
  explain: "The Stroop effect is how much slower you answer when the word and the ink disagree. Only correct answers count.",
  smallest: "Your smallest effect so far:",
  ms: "ms",
};

// Клавиши 1–4, а не буквы: буквенные зависят от раскладки (на английской «к/з/с/ж» не сработали бы).
const RU: Strings = {
  colors: {
    red: { label: "Красный", hotkey: "1" },
    green: { label: "Зелёный", hotkey: "2" },
    blue: { label: "Синий", hotkey: "3" },
    yellow: { label: "Жёлтый", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Слово, обозначающее цвет, написано цветными чернилами. Нажмите на ",
    "цвет чернил",
    `, а не на само слово. ${n} слов — отвечайте быстро и точно. Клавиатура: ${keys}.`,
  ],
  start: "Начать тест Струпа",
  effect: "Ваш эффект Струпа",
  matching: "Совпадают",
  mismatched: "Не совпадают",
  accuracy: "Точность",
  again: "Ещё раз",
  explain: "Эффект Струпа — на сколько медленнее вы отвечаете, когда слово и цвет чернил не совпадают. Учитываются только верные ответы.",
  smallest: "Ваш наименьший эффект на сегодня:",
  ms: "мс",
};

// Українська: як у російській — клавіші 1–4 (від розкладки не залежать).
const UK: Strings = {
  colors: {
    red: { label: "Червоний", hotkey: "1" },
    green: { label: "Зелений", hotkey: "2" },
    blue: { label: "Синій", hotkey: "3" },
    yellow: { label: "Жовтий", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Слово — назва кольору — написане кольоровим чорнилом. Натисніть на ",
    "колір чорнила",
    `, а не на саме слово. ${n} слів — відповідайте швидко й точно. Клавіатура: ${keys}.`,
  ],
  start: "Почати тест Струпа",
  effect: "Ваш ефект Струпа",
  matching: "Збігаються",
  mismatched: "Не збігаються",
  accuracy: "Точність",
  again: "Ще раз",
  explain: "Ефект Струпа — наскільки повільніше ви відповідаєте, коли слово й колір чорнила не збігаються. Ураховуються лише правильні відповіді.",
  smallest: "Ваш найменший ефект досі:",
  ms: "мс",
};

// Немецкий: «Grün» и «Gelb» начинаются на G — клавиши 1–4, как у uk.
const DE: Strings = {
  colors: {
    red: { label: "Rot", hotkey: "1" },
    green: { label: "Grün", hotkey: "2" },
    blue: { label: "Blau", hotkey: "3" },
    yellow: { label: "Gelb", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Ein Farbwort erscheint in farbiger Schrift. Klicken Sie auf die ",
    "Schriftfarbe",
    `, nicht auf das Wort. ${n} Wörter – so schnell und genau wie möglich. Tastatur: ${keys}.`,
  ],
  start: "Stroop-Test starten",
  effect: "Ihr Stroop-Effekt",
  matching: "Passend",
  mismatched: "Nicht passend",
  accuracy: "Genauigkeit",
  again: "Noch einmal",
  explain: "Der Stroop-Effekt zeigt, wie viel langsamer Sie antworten, wenn Wort und Schriftfarbe nicht übereinstimmen. Gezählt werden nur richtige Antworten.",
  smallest: "Ihr bisher kleinster Effekt:",
  ms: "ms",
};

// Español: Rojo / Verde / Azul / Amarillo — «Azul» y «Amarillo» empiezan por la misma letra → teclas 1–4.
const ES: Strings = {
  colors: {
    red: { label: "Rojo", hotkey: "1" },
    green: { label: "Verde", hotkey: "2" },
    blue: { label: "Azul", hotkey: "3" },
    yellow: { label: "Amarillo", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Aparece el nombre de un color escrito con tinta de color. Pulsa el ",
    "color de la tinta",
    `, no la palabra. ${n} palabras, tan rápido y con tanta precisión como puedas. Teclado: ${keys}.`,
  ],
  start: "Empezar el test de Stroop",
  effect: "Tu efecto Stroop",
  matching: "Coinciden",
  mismatched: "No coinciden",
  accuracy: "Precisión",
  again: "Otra vez",
  explain: "El efecto Stroop muestra cuánto más tardas en responder cuando la palabra y el color de la tinta no coinciden. Solo cuentan las respuestas correctas.",
  smallest: "Tu menor efecto hasta ahora:",
  ms: "ms",
};

// Português: Vermelho / Verde / Azul / Amarelo — dois pares com a mesma inicial (V, A) → teclas 1–4.
const PT: Strings = {
  colors: {
    red: { label: "Vermelho", hotkey: "1" },
    green: { label: "Verde", hotkey: "2" },
    blue: { label: "Azul", hotkey: "3" },
    yellow: { label: "Amarelo", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Aparece o nome de uma cor escrito com tinta colorida. Escolha a ",
    "cor da tinta",
    `, não a palavra. São ${n} palavras: responda o mais rápido e com a maior precisão que puder. Teclado: ${keys}.`,
  ],
  start: "Começar o teste de Stroop",
  effect: "Seu efeito Stroop",
  matching: "Iguais",
  mismatched: "Diferentes",
  accuracy: "Precisão",
  again: "De novo",
  explain: "O efeito Stroop mostra quanto tempo a mais você leva para responder quando a palavra e a cor da tinta não combinam. Só contam as respostas certas.",
  smallest: "Seu menor efeito até agora:",
  ms: "ms",
};

// Italiano: Rosso / Verde / Blu / Giallo — iniziali diverse, tasti R V B G.
const IT: Strings = {
  colors: {
    red: { label: "Rosso", hotkey: "r" },
    green: { label: "Verde", hotkey: "v" },
    blue: { label: "Blu", hotkey: "b" },
    yellow: { label: "Giallo", hotkey: "g" },
  },
  intro: (n, keys) => [
    "Compare il nome di un colore scritto con un inchiostro colorato. Clicca sul ",
    "colore della scritta",
    `, non sulla parola. ${n} parole, il più in fretta e con la massima precisione possibile. Tastiera: ${keys}.`,
  ],
  start: "Inizia il test di Stroop",
  effect: "Il tuo effetto Stroop",
  matching: "Congruenti",
  mismatched: "Incongruenti",
  accuracy: "Precisione",
  again: "Ancora una volta",
  explain: "L'effetto Stroop mostra quanto rispondi più lentamente quando parola e colore della scritta non coincidono. Contano solo le risposte giuste.",
  smallest: "Il tuo effetto più piccolo finora:",
  ms: "ms",
};

// Français : Rouge / Vert / Bleu / Jaune — initiales différentes, touches R V B J.
const FR: Strings = {
  colors: {
    red: { label: "Rouge", hotkey: "r" },
    green: { label: "Vert", hotkey: "v" },
    blue: { label: "Bleu", hotkey: "b" },
    yellow: { label: "Jaune", hotkey: "j" },
  },
  intro: (n, keys) => [
    "Un nom de couleur apparaît, écrit dans une encre colorée. Cliquez sur la ",
    "couleur de l'encre",
    `, pas sur le mot. ${n} mots, le plus vite et le plus juste possible. Clavier : ${keys}.`,
  ],
  start: "Commencer le test de Stroop",
  effect: "Votre effet Stroop",
  matching: "Congruents",
  mismatched: "Incongruents",
  accuracy: "Précision",
  again: "Encore une fois",
  explain: "L'effet Stroop montre de combien vous ralentissez quand le mot et la couleur de l'encre ne correspondent pas. Seules les bonnes réponses comptent.",
  smallest: "Votre plus petit effet jusqu'ici :",
  ms: "ms",
};

// Polski: Czerwony / Zielony / Niebieski / Żółty — „Ż” trudno wpisać bez polskiego układu klawiatury, więc klawisze 1–4 (jak de).
const PL: Strings = {
  colors: {
    red: { label: "Czerwony", hotkey: "1" },
    green: { label: "Zielony", hotkey: "2" },
    blue: { label: "Niebieski", hotkey: "3" },
    yellow: { label: "Żółty", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Pojawia się nazwa koloru napisana kolorowym tuszem. Kliknij ",
    "kolor tuszu",
    `, a nie słowo. ${n} słów, jak najszybciej i jak najdokładniej. Klawiatura: ${keys}.`,
  ],
  start: "Zacznij test Stroopa",
  effect: "Twój efekt Stroopa",
  matching: "Zgodne",
  mismatched: "Niezgodne",
  accuracy: "Trafność",
  again: "Jeszcze raz",
  explain: "Efekt Stroopa pokazuje, o ile wolniej odpowiadasz, gdy słowo i kolor tuszu się nie zgadzają. Liczą się tylko poprawne odpowiedzi.",
  smallest: "Twój najmniejszy efekt do tej pory:",
  ms: "ms",
};

// Nederlands: Rood / Groen / Blauw / Geel — Groen en Geel beginnen allebei met G, dus toetsen 1–4 (zoals de).
const NL: Strings = {
  colors: {
    red: { label: "Rood", hotkey: "1" },
    green: { label: "Groen", hotkey: "2" },
    blue: { label: "Blauw", hotkey: "3" },
    yellow: { label: "Geel", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Er verschijnt een kleurwoord in gekleurde inkt. Klik op de ",
    "kleur van de inkt",
    `, niet op het woord. ${n} woorden, zo snel en zo precies mogelijk. Toetsenbord: ${keys}.`,
  ],
  start: "Start de Stroop-test",
  effect: "Je Stroop-effect",
  matching: "Congruent",
  mismatched: "Incongruent",
  accuracy: "Nauwkeurigheid",
  again: "Nog een keer",
  explain: "Het Stroop-effect laat zien hoeveel trager je antwoordt als woord en inktkleur niet overeenkomen. Alleen goede antwoorden tellen mee.",
  smallest: "Je kleinste effect tot nu toe:",
  ms: "ms",
};

// 日本語：赤 / 緑 / 青 / 黄 — ラテン文字のキーがないので 1–4。
const JA: Strings = {
  colors: {
    red: { label: "赤", hotkey: "1" },
    green: { label: "緑", hotkey: "2" },
    blue: { label: "青", hotkey: "3" },
    yellow: { label: "黄", hotkey: "4" },
  },
  intro: (n, keys) => [
    "色の名前が、別の色の文字で表示されます。単語の意味ではなく",
    "文字の色",
    `をクリックしてください。全${n}語、できるだけ速く正確に。キーボード：${keys}。`,
  ],
  start: "ストループテストを始める",
  effect: "あなたのストループ効果",
  matching: "一致",
  mismatched: "不一致",
  accuracy: "正答率",
  again: "もう一度",
  explain: "ストループ効果とは、単語の意味と文字の色が食い違うときに、答えがどれだけ遅くなるかのことです。正解した回答だけを数えます。",
  smallest: "これまでで最小の効果：",
  ms: "ミリ秒",
};

// Türkçe: Kırmızı / Yeşil / Mavi / Sarı — baş harfler farklı, kısayollar K Y M S.
const TR: Strings = {
  colors: {
    red: { label: "Kırmızı", hotkey: "k" },
    green: { label: "Yeşil", hotkey: "y" },
    blue: { label: "Mavi", hotkey: "m" },
    yellow: { label: "Sarı", hotkey: "s" },
  },
  intro: (n, keys) => [
    "Renkli mürekkeple bir renk adı görünür. Kelimeye değil, ",
    "mürekkebin rengine",
    ` tıkla. ${n} kelime, olabildiğince hızlı ve doğru. Klavye: ${keys}.`,
  ],
  start: "Stroop testini başlat",
  effect: "Stroop etkin",
  matching: "Uyumlu",
  mismatched: "Uyumsuz",
  accuracy: "Doğruluk",
  again: "Tekrar dene",
  explain: "Stroop etkisi, kelime ile mürekkep rengi çeliştiğinde ne kadar yavaş cevap verdiğindir. Yalnızca doğru cevaplar sayılır.",
  smallest: "Şimdiye kadarki en küçük etkin:",
  ms: "ms",
};

// Čeština: Červená / Zelená / Modrá / Žlutá — Č a Ž nejsou na každé klávesnici, proto klávesy 1–4.
const CS: Strings = {
  colors: {
    red: { label: "Červená", hotkey: "1" },
    green: { label: "Zelená", hotkey: "2" },
    blue: { label: "Modrá", hotkey: "3" },
    yellow: { label: "Žlutá", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Barevným inkoustem se objeví název barvy. Klikněte na ",
    "barvu inkoustu",
    `, ne na slovo. ${n} slov, co nejrychleji a nejpřesněji. Klávesnice: ${keys}.`,
  ],
  start: "Spustit Stroopův test",
  effect: "Váš Stroopův efekt",
  matching: "Shodná",
  mismatched: "Neshodná",
  accuracy: "Přesnost",
  again: "Znovu",
  explain: "Stroopův efekt ukazuje, o kolik pomaleji odpovídáte, když se slovo a barva inkoustu neshodují. Počítají se jen správné odpovědi.",
  smallest: "Váš dosud nejmenší efekt:",
  ms: "ms",
};

// Svenska: Röd / Grön / Blå / Gul — Grön och Gul börjar båda på G, därför tangenterna 1–4.
const SV: Strings = {
  colors: {
    red: { label: "Röd", hotkey: "1" },
    green: { label: "Grön", hotkey: "2" },
    blue: { label: "Blå", hotkey: "3" },
    yellow: { label: "Gul", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Ett färgord visas i färgat bläck. Klicka på ",
    "bläckets färg",
    `, inte på ordet. ${n} ord, så snabbt och rätt du kan. Tangentbord: ${keys}.`,
  ],
  start: "Starta Stroop-testet",
  effect: "Din Stroopeffekt",
  matching: "Lika",
  mismatched: "Olika",
  accuracy: "Träffsäkerhet",
  again: "En gång till",
  explain: "Stroopeffekten är hur mycket långsammare du svarar när ordet och bläcket inte stämmer. Bara rätta svar räknas.",
  smallest: "Din minsta effekt hittills:",
  ms: "ms",
};

// Română: Roșu / Verde / Albastru / Galben — inițiale diferite, taste R V A G.
const RO: Strings = {
  colors: {
    red: { label: "Roșu", hotkey: "r" },
    green: { label: "Verde", hotkey: "v" },
    blue: { label: "Albastru", hotkey: "a" },
    yellow: { label: "Galben", hotkey: "g" },
  },
  intro: (n, keys) => [
    "Un nume de culoare apare scris cu cerneală colorată. Faceți clic pe ",
    "culoarea cernelii",
    `, nu pe cuvânt. ${n} de cuvinte, cât mai repede și mai corect. Tastatură: ${keys}.`,
  ],
  start: "Începeți testul Stroop",
  effect: "Efectul Stroop",
  matching: "Potrivite",
  mismatched: "Nepotrivite",
  accuracy: "Precizie",
  again: "Încă o dată",
  explain: "Efectul Stroop arată cu cât răspundeți mai încet când cuvântul și culoarea cernelii nu se potrivesc. Se numără doar răspunsurile corecte.",
  smallest: "Cel mai mic efect de până acum:",
  ms: "ms",
};

// Magyar: Piros / Zöld / Kék / Sárga — eltérő kezdőbetűk, billentyűk P Z K S.
const HU: Strings = {
  colors: {
    red: { label: "Piros", hotkey: "p" },
    green: { label: "Zöld", hotkey: "z" },
    blue: { label: "Kék", hotkey: "k" },
    yellow: { label: "Sárga", hotkey: "s" },
  },
  intro: (n, keys) => [
    "Egy szín neve jelenik meg színes tintával. Kattintson a ",
    "tinta színére",
    `, ne a szóra. ${n} szó, amilyen gyorsan és pontosan csak tud. Billentyűzet: ${keys}.`,
  ],
  start: "Stroop-teszt indítása",
  effect: "Stroop-hatás",
  matching: "Egyező",
  mismatched: "Eltérő",
  accuracy: "Pontosság",
  again: "Még egyszer",
  explain: "A Stroop-hatás megmutatja, mennyivel lassabban válaszol, ha a szó és a tinta színe nem egyezik. Csak a helyes válaszok számítanak.",
  smallest: "Eddigi legkisebb hatás:",
  ms: "ms",
};

// Ελληνικά: Κόκκινο και Κίτρινο ξεκινούν με Κ, γι' αυτό πλήκτρα 1–4.
const EL: Strings = {
  colors: {
    red: { label: "Κόκκινο", hotkey: "1" },
    green: { label: "Πράσινο", hotkey: "2" },
    blue: { label: "Μπλε", hotkey: "3" },
    yellow: { label: "Κίτρινο", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Εμφανίζεται το όνομα ενός χρώματος γραμμένο με χρωματιστό μελάνι. Κάντε κλικ στο ",
    "χρώμα του μελανιού",
    `, όχι στη λέξη. ${n} λέξεις, όσο πιο γρήγορα και σωστά μπορείτε. Πληκτρολόγιο: ${keys}.`,
  ],
  start: "Έναρξη του τεστ Stroop",
  effect: "Φαινόμενο Stroop",
  matching: "Ίδιο χρώμα",
  mismatched: "Άλλο χρώμα",
  accuracy: "Ακρίβεια",
  again: "Ξανά",
  explain: "Το φαινόμενο Stroop δείχνει πόσο πιο αργά απαντάτε όταν η λέξη και το χρώμα του μελανιού δεν ταιριάζουν. Μετρούν μόνο οι σωστές απαντήσεις.",
  smallest: "Μικρότερο φαινόμενο μέχρι τώρα:",
  ms: "ms",
};

const ID: Strings = {
  colors: {
    red: { label: "Merah", hotkey: "m" },
    green: { label: "Hijau", hotkey: "h" },
    blue: { label: "Biru", hotkey: "b" },
    yellow: { label: "Kuning", hotkey: "k" },
  },
  intro: (n, keys) => [
    "Nama sebuah warna muncul, ditulis dengan tinta berwarna. Klik ",
    "warna tintanya",
    `, bukan katanya. ${n} kata, secepat dan setepat mungkin. Keyboard: ${keys}.`,
  ],
  start: "Mulai tes Stroop",
  effect: "Efek Stroop",
  matching: "Warna sama",
  mismatched: "Warna beda",
  accuracy: "Ketepatan",
  again: "Lagi",
  explain: "Efek Stroop menunjukkan seberapa lambat Anda menjawab ketika kata dan warna tinta tidak cocok. Hanya jawaban benar yang dihitung.",
  smallest: "Efek terkecil sejauh ini:",
  ms: "ms",
};

const VI: Strings = {
  colors: {
    red: { label: "Đỏ", hotkey: "1" },
    green: { label: "Xanh lá", hotkey: "2" },
    blue: { label: "Xanh dương", hotkey: "3" },
    yellow: { label: "Vàng", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Tên một màu hiện ra, được viết bằng mực màu. Hãy nhấp vào ",
    "màu của mực",
    `, không phải chữ. ${n} từ, càng nhanh và chính xác càng tốt. Bàn phím: ${keys}.`,
  ],
  start: "Bắt đầu test Stroop",
  effect: "Hiệu ứng Stroop",
  matching: "Cùng màu",
  mismatched: "Khác màu",
  accuracy: "Độ chính xác",
  again: "Làm lại",
  explain: "Hiệu ứng Stroop cho thấy bạn trả lời chậm hơn bao nhiêu khi chữ và màu mực không khớp. Chỉ tính câu trả lời đúng.",
  smallest: "Hiệu ứng nhỏ nhất đến nay:",
  ms: "ms",
};

// Dansk: Rød / Grøn / Blå / Gul — Grøn og Gul begynder begge med G, derfor tasterne 1–4.
const DA: Strings = {
  colors: {
    red: { label: "Rød", hotkey: "1" },
    green: { label: "Grøn", hotkey: "2" },
    blue: { label: "Blå", hotkey: "3" },
    yellow: { label: "Gul", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Et farveord vises i farvet blæk. Klik på ",
    "blækkets farve",
    `, ikke på ordet. ${n} ord, så hurtigt og præcist du kan. Tastatur: ${keys}.`,
  ],
  start: "Start Stroop-testen",
  effect: "Din Stroop-effekt",
  matching: "Ens",
  mismatched: "Forskellige",
  accuracy: "Præcision",
  again: "En gang til",
  explain: "Stroop-effekten er, hvor meget langsommere du svarer, når ordet og blækket ikke passer sammen. Kun rigtige svar tæller.",
  smallest: "Din mindste effekt indtil nu:",
  ms: "ms",
};

// Norsk: Rød / Grønn / Blå / Gul — Grønn og Gul begynner begge på G, derfor tastene 1–4.
const NB: Strings = {
  colors: {
    red: { label: "Rød", hotkey: "1" },
    green: { label: "Grønn", hotkey: "2" },
    blue: { label: "Blå", hotkey: "3" },
    yellow: { label: "Gul", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Et fargeord vises i farget blekk. Klikk på ",
    "blekkets farge",
    `, ikke på ordet. ${n} ord, så raskt og nøyaktig du kan. Tastatur: ${keys}.`,
  ],
  start: "Start Stroop-testen",
  effect: "Stroop-effekten din",
  matching: "Like",
  mismatched: "Ulike",
  accuracy: "Nøyaktighet",
  again: "Én gang til",
  explain: "Stroop-effekten er hvor mye langsommere du svarer når ordet og blekket ikke passer sammen. Bare riktige svar teller.",
  smallest: "Din minste effekt så langt:",
  ms: "ms",
};

// Suomi: Punainen / Vihreä / Sininen / Keltainen — alkukirjaimet P V S K eroavat toisistaan.
const FI: Strings = {
  colors: {
    red: { label: "Punainen", hotkey: "p" },
    green: { label: "Vihreä", hotkey: "v" },
    blue: { label: "Sininen", hotkey: "s" },
    yellow: { label: "Keltainen", hotkey: "k" },
  },
  intro: (n, keys) => [
    "Värin nimi näytetään värillisellä musteella. Klikkaa ",
    "musteen väriä",
    `, älä sanaa. ${n} sanaa, niin nopeasti ja tarkasti kuin pystyt. Näppäimet: ${keys}.`,
  ],
  start: "Aloita Stroopin testi",
  effect: "Stroop-ilmiösi",
  matching: "Sama",
  mismatched: "Eri",
  accuracy: "Tarkkuus",
  again: "Uudelleen",
  explain: "Stroop-ilmiö kertoo, kuinka paljon hitaammin vastaat, kun sana ja musteen väri eivät täsmää. Vain oikeat vastaukset lasketaan.",
  smallest: "Pienin ilmiösi tähän mennessä:",
  ms: "ms",
};

const SK: Strings = {
  colors: {
    red: { label: "Červená", hotkey: "1" },
    green: { label: "Zelená", hotkey: "2" },
    blue: { label: "Modrá", hotkey: "3" },
    yellow: { label: "Žltá", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Farebným atramentom sa objaví názov farby. Kliknite na ",
    "farbu atramentu",
    `, nie na slovo. ${n} slov, čo najrýchlejšie a najpresnejšie. Klávesnica: ${keys}.`,
  ],
  start: "Spustiť Stroopov test",
  effect: "Váš Stroopov efekt",
  matching: "Zhodné",
  mismatched: "Nezhodné",
  accuracy: "Presnosť",
  again: "Znova",
  explain: "Stroopov efekt ukazuje, o koľko pomalšie odpovedáte, keď sa slovo a farba atramentu nezhodujú. Počítajú sa len správne odpovede.",
  smallest: "Váš doteraz najmenší efekt:",
  ms: "ms",
};

// Hrvatski: Crvena / Zelena / Plava / Žuta — tipke 1–4 (Ž nema na svim tipkovnicama).
const HR: Strings = {
  colors: {
    red: { label: "Crvena", hotkey: "1" },
    green: { label: "Zelena", hotkey: "2" },
    blue: { label: "Plava", hotkey: "3" },
    yellow: { label: "Žuta", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Naziv boje pojavit će se obojenom tintom. Kliknite ",
    "boju tinte",
    `, a ne riječ. ${n} riječi, što brže i točnije. Tipkovnica: ${keys}.`,
  ],
  start: "Pokreni Stroopov test",
  effect: "Vaš Stroopov efekt",
  matching: "Podudarne",
  mismatched: "Nepodudarne",
  accuracy: "Točnost",
  again: "Ponovno",
  explain: "Stroopov efekt pokazuje koliko sporije odgovarate kad se riječ i boja tinte ne podudaraju. Broje se samo točni odgovori.",
  smallest: "Vaš dosad najmanji efekt:",
  ms: "ms",
};
// Български: Червено / Зелено / Синьо / Жълто — клавиши 1–4 (кирилицата не е на всяка клавиатура).
const BG: Strings = {
  colors: {
    red: { label: "Червено", hotkey: "1" },
    green: { label: "Зелено", hotkey: "2" },
    blue: { label: "Синьо", hotkey: "3" },
    yellow: { label: "Жълто", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Името на цвят ще се появи с цветно мастило. Кликнете ",
    "цвета на мастилото",
    `, а не думата. ${n} думи, възможно най-бързо и точно. Клавиатура: ${keys}.`,
  ],
  start: "Започни теста на Струп",
  effect: "Вашият ефект на Струп",
  matching: "Съвпадащи",
  mismatched: "Несъвпадащи",
  accuracy: "Точност",
  again: "Отново",
  explain: "Ефектът на Струп показва колко по-бавно отговаряте, когато думата и цветът на мастилото не съвпадат. Броят се само верните отговори.",
  smallest: "Вашият най-малък ефект досега:",
  ms: "ms",
};
const MK: Strings = {
  colors: {
    red: { label: "Црвено", hotkey: "1" },
    green: { label: "Зелено", hotkey: "2" },
    blue: { label: "Сино", hotkey: "3" },
    yellow: { label: "Жолто", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Името на една боја ќе се појави со обоено мастило. Кликнете ја ",
    "бојата на мастилото",
    `, а не зборот. ${n} зборови, што побрзо и попрецизно. Тастатура: ${keys}.`,
  ],
  start: "Почни го тестот на Струп",
  effect: "Вашиот ефект на Струп",
  matching: "Совпаѓаат",
  mismatched: "Не се совпаѓаат",
  accuracy: "Точност",
  again: "Повторно",
  explain: "Ефектот на Струп покажува колку побавно одговарате кога зборот и бојата на мастилото не се совпаѓаат. Се бројат само точните одговори.",
  smallest: "Вашиот најмал ефект досега:",
  ms: "ms",
};

const TG: Strings = {
  colors: {
    red: { label: "Сурх", hotkey: "1" },
    green: { label: "Сабз", hotkey: "2" },
    blue: { label: "Кабуд", hotkey: "3" },
    yellow: { label: "Зард", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Номи ранг бо ранги дигар навишта мешавад. Клик кунед ба ",
    "ранги ҳарфҳо",
    `, на ба калима. ${n} калима, ҳар чӣ зудтар ва дақиқтар. Клавиатура: ${keys}.`,
  ],
  start: "Тести Струпро оғоз кардан",
  effect: "Эффекти Струпи шумо",
  matching: "Мувофиқ",
  mismatched: "Номувофиқ",
  accuracy: "Дақиқӣ",
  again: "Боз як бор",
  explain: "Эффекти Струп нишон медиҳад, ки вақте калима ва ранги ҳарфҳо мувофиқ намеоянд, шумо чӣ қадар сусттар ҷавоб медиҳед. Танҳо ҷавобҳои дуруст ҳисоб карда мешаванд.",
  smallest: "Хурдтарин эффекти шумо то ҳол:",
  ms: "мс",
};
// Српски: Црвена / Зелена / Плава / Жута — тастери 1–4 (ћирилица није на свакој тастатури).
const SR: Strings = {
  colors: {
    red: { label: "Црвена", hotkey: "1" },
    green: { label: "Зелена", hotkey: "2" },
    blue: { label: "Плава", hotkey: "3" },
    yellow: { label: "Жута", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Назив боје појавиће се обојеним мастилом. Кликните ",
    "боју мастила",
    `, а не реч. ${n} речи, што брже и тачније. Тастатура: ${keys}.`,
  ],
  start: "Започни Струпов тест",
  effect: "Ваш Струпов ефекат",
  matching: "Подударне",
  mismatched: "Неподударне",
  accuracy: "Тачност",
  again: "Поново",
  explain: "Струпов ефекат показује колико спорије одговарате када се реч и боја мастила не подударају. Рачунају се само тачни одговори.",
  smallest: "Ваш најмањи ефекат до сада:",
  ms: "ms",
};
// Slovenščina: Rdeča / Zelena / Modra / Rumena — tipke 1–4 (kot pri cs/sk/hr).
const SL: Strings = {
  colors: {
    red: { label: "Rdeča", hotkey: "1" },
    green: { label: "Zelena", hotkey: "2" },
    blue: { label: "Modra", hotkey: "3" },
    yellow: { label: "Rumena", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Ime barve se bo izpisalo z barvnim črnilom. Klikni ",
    "barvo črnila",
    `, ne besede. ${n} besed, čim hitreje in natančneje. Tipkovnica: ${keys}.`,
  ],
  start: "Začni Stroopov test",
  effect: "Tvoj Stroopov učinek",
  matching: "Skladne",
  mismatched: "Neskladne",
  accuracy: "Natančnost",
  again: "Znova",
  explain: "Stroopov učinek pokaže, koliko počasneje odgovarjaš, ko se beseda in barva črnila ne ujemata. Štejejo samo pravilni odgovori.",
  smallest: "Tvoj najmanjši učinek doslej:",
  ms: "ms",
};
// Lietuvių: Raudona / Žalia / Mėlyna / Geltona — klavišai 1–4 (kaip cs/sk/hr/sl).
const LT: Strings = {
  colors: {
    red: { label: "Raudona", hotkey: "1" },
    green: { label: "Žalia", hotkey: "2" },
    blue: { label: "Mėlyna", hotkey: "3" },
    yellow: { label: "Geltona", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Spalvos pavadinimas bus parašytas spalvotu rašalu. Spustelėkite ",
    "rašalo spalvą",
    `, o ne žodį. ${n} ${pluralLt(n, "žodis", "žodžiai", "žodžių")}, kuo greičiau ir tiksliau. Klaviatūra: ${keys}.`,
  ],
  start: "Pradėti Stroop testą",
  effect: "Jūsų Stroopo efektas",
  matching: "Sutampantys",
  mismatched: "Nesutampantys",
  accuracy: "Tikslumas",
  again: "Dar kartą",
  explain: "Stroopo efektas parodo, kiek lėčiau atsakote, kai žodis ir rašalo spalva nesutampa. Skaičiuojami tik teisingi atsakymai.",
  smallest: "Jūsų mažiausias efektas iki šiol:",
  ms: "ms",
};
// Latviešu: Sarkans / Zaļš / Zils / Dzeltens — taustiņi 1–4 (Zaļš un Zils sākas ar vienu burtu).
const LV: Strings = {
  colors: {
    red: { label: "Sarkans", hotkey: "1" },
    green: { label: "Zaļš", hotkey: "2" },
    blue: { label: "Zils", hotkey: "3" },
    yellow: { label: "Dzeltens", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Krāsas nosaukums būs uzrakstīts krāsainā tintē. Noklikšķiniet uz ",
    "tintes krāsas",
    `, nevis uz vārda. ${n} ${pluralLv(n, "vārds", "vārdi")}, pēc iespējas ātri un precīzi. Tastatūra: ${keys}.`,
  ],
  start: "Sākt Stroop testu",
  effect: "Jūsu Strūpa efekts",
  matching: "Sakrītošie",
  mismatched: "Nesakrītošie",
  accuracy: "Precizitāte",
  again: "Vēlreiz",
  explain: "Strūpa efekts parāda, par cik lēnāk jūs atbildat, kad vārds un tintes krāsa nesakrīt. Tiek skaitītas tikai pareizās atbildes.",
  smallest: "Jūsu mazākais efekts līdz šim:",
  ms: "ms",
};
// Eesti: Punane / Roheline / Sinine / Kollane — klahvid 1–4 nagu teistes keeltes.
const ET: Strings = {
  colors: {
    red: { label: "Punane", hotkey: "1" },
    green: { label: "Roheline", hotkey: "2" },
    blue: { label: "Sinine", hotkey: "3" },
    yellow: { label: "Kollane", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Värvi nimi on kirjutatud värvilise tindiga. Klõpsa ",
    "tindi värvil",
    `, mitte sõnal. ${n} sõna, nii kiiresti ja täpselt kui suudad. Klaviatuur: ${keys}.`,
  ],
  start: "Alusta Stroopi testi",
  effect: "Sinu Stroopi efekt",
  matching: "Kokkulangevad",
  mismatched: "Mittekokkulangevad",
  accuracy: "Täpsus",
  again: "Uuesti",
  explain: "Stroopi efekt näitab, kui palju aeglasemalt vastad, kui sõna ja tindi värv ei lange kokku. Arvesse lähevad ainult õiged vastused.",
  smallest: "Sinu väikseim efekt seni:",
  ms: "ms",
};
// Bahasa Melayu: Merah / Hijau / Biru / Kuning — kekunci 1–4 seperti bahasa lain.
const MS: Strings = {
  colors: {
    red: { label: "Merah", hotkey: "1" },
    green: { label: "Hijau", hotkey: "2" },
    blue: { label: "Biru", hotkey: "3" },
    yellow: { label: "Kuning", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Nama warna ditulis dengan dakwat berwarna. Klik ",
    "warna dakwat",
    `, bukan perkataannya. ${n} perkataan, secepat dan setepat mungkin. Papan kekunci: ${keys}.`,
  ],
  start: "Mula ujian Stroop",
  effect: "Kesan Stroop anda",
  matching: "Sepadan",
  mismatched: "Tidak sepadan",
  accuracy: "Ketepatan",
  again: "Cuba lagi",
  explain: "Kesan Stroop menunjukkan berapa lebih perlahan anda menjawab apabila perkataan dan warna dakwat tidak sepadan. Hanya jawapan betul dikira.",
  smallest: "Kesan terkecil anda setakat ini:",
  ms: "ms",
};
// العربية (05.12.2026): أحمر / أخضر / أزرق / أصفر — كلها تبدأ بالألف → المفاتيح 1–4.
const AR: Strings = {
  colors: {
    red: { label: "أحمر", hotkey: "1" },
    green: { label: "أخضر", hotkey: "2" },
    blue: { label: "أزرق", hotkey: "3" },
    yellow: { label: "أصفر", hotkey: "4" },
  },
  intro: (n, keys) => [
    "أسماء الألوان مكتوبة بحبر ملوّن. انقر على ",
    "لون الحبر",
    `، لا على الكلمة نفسها. ${n} كلمة، بأسرع ما يمكن وبأقل عدد من الأخطاء. لوحة المفاتيح: ${keys}.`,
  ],
  start: "ابدأ اختبار ستروب",
  effect: "تأثير ستروب لديك",
  matching: "متطابق",
  mismatched: "غير متطابق",
  accuracy: "الدقة",
  again: "حاول مجددًا",
  explain: "يبيّن تأثير ستروب كم تتباطأ حين لا تتطابق الكلمة مع لون الحبر. تُحسب الإجابات الصحيحة فقط.",
  smallest: "أصغر تأثير سجّلته حتى الآن:",
  ms: "مللي ثانية",
};
const FIL: Strings = {
  colors: {
    red: { label: "Pula", hotkey: "1" },
    green: { label: "Berde", hotkey: "2" },
    blue: { label: "Asul", hotkey: "3" },
    yellow: { label: "Dilaw", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Nakasulat ang pangalan ng kulay sa may-kulay na tinta. I-click ang ",
    "kulay ng tinta",
    `, hindi ang salita. ${n} salita, nang pinakamabilis at pinakatumpak. Keyboard: ${keys}.`,
  ],
  start: "Simulan ang Stroop test",
  effect: "Ang Stroop effect mo",
  matching: "Magkatugma",
  mismatched: "Hindi magkatugma",
  accuracy: "Katumpakan",
  again: "Subukan ulit",
  explain: "Ipinapakita ng Stroop effect kung gaano ka bumabagal kapag hindi magkatugma ang salita at kulay ng tinta. Tamang sagot lang ang binibilang.",
  smallest: "Pinakamaliit mong effect sa ngayon:",
  ms: "ms",
};

const CA: Strings = {
  colors: {
    red: { label: "Vermell", hotkey: "1" },
    green: { label: "Verd", hotkey: "2" },
    blue: { label: "Blau", hotkey: "3" },
    yellow: { label: "Groc", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Els noms dels colors estan escrits amb tinta de colors. Fes clic al ",
    "color de la tinta",
    `, no a la paraula. ${n} paraules, tan ràpid i precís com puguis. Teclat: ${keys}.`,
  ],
  start: "Comença el test de Stroop",
  effect: "El teu efecte Stroop",
  matching: "Coincidents",
  mismatched: "No coincidents",
  accuracy: "Precisió",
  again: "Torna-ho a provar",
  explain: "L'efecte Stroop mostra quant més lent respons quan la paraula i el color de la tinta no coincideixen. Només compten les respostes correctes.",
  smallest: "El teu efecte més petit fins ara:",
  ms: "ms",
};

const HE: Strings = {
  colors: {
    red: { label: "אדום", hotkey: "1" },
    green: { label: "ירוק", hotkey: "2" },
    blue: { label: "כחול", hotkey: "3" },
    yellow: { label: "צהוב", hotkey: "4" },
  },
  intro: (n, keys) => [
    "שמות של צבעים כתובים בדיו צבעונית. לוחצים על ",
    "צבע הדיו",
    `, לא על המילה. ${n} מילים, הכי מהר ומדויק שאפשר. מקלדת: ${keys}.`,
  ],
  start: "התחלת מבחן סטרופ",
  effect: "אפקט סטרופ שלך",
  matching: "תואמות",
  mismatched: "לא תואמות",
  accuracy: "דיוק",
  again: "עוד פעם",
  explain: "אפקט סטרופ מראה בכמה התגובה מאטה כשהמילה וצבע הדיו לא תואמים. נספרות רק תשובות נכונות.",
  smallest: "האפקט הקטן ביותר שלך עד עכשיו:",
  ms: "מ\"ש",
};

const FA: Strings = {
  colors: {
    red: { label: "قرمز", hotkey: "1" },
    green: { label: "سبز", hotkey: "2" },
    blue: { label: "آبی", hotkey: "3" },
    yellow: { label: "زرد", hotkey: "4" },
  },
  intro: (n, keys) => [
    "نام رنگ‌ها با جوهر رنگی نوشته شده است. روی ",
    "رنگ جوهر",
    ` کلیک کنید، نه خود کلمه. ${n} کلمه، هر چه سریع‌تر و دقیق‌تر. صفحه‌کلید: ${keys}.`,
  ],
  start: "شروع آزمون استروپ",
  effect: "اثر استروپ شما",
  matching: "هماهنگ",
  mismatched: "ناهماهنگ",
  accuracy: "دقت",
  again: "دوباره امتحان کنید",
  explain: "اثر استروپ نشان می‌دهد وقتی کلمه و رنگ جوهر با هم نمی‌خوانند، پاسخ شما چقدر کندتر می‌شود. فقط پاسخ‌های درست شمرده می‌شوند.",
  smallest: "کوچک‌ترین اثر شما تا امروز:",
  ms: "میلی‌ثانیه",
};

const UR: Strings = {
  colors: {
    red: { label: "لال", hotkey: "1" },
    green: { label: "ہرا", hotkey: "2" },
    blue: { label: "نیلا", hotkey: "3" },
    yellow: { label: "پیلا", hotkey: "4" },
  },
  intro: (n, keys) => [
    "رنگوں کے نام رنگین سیاہی سے لکھے ہیں۔ ",
    "سیاہی کے رنگ",
    ` پر کلک کریں، لفظ پر نہیں۔ ${n} الفاظ، جتنی تیزی اور درستی سے ہو سکے۔ کی بورڈ: ${keys}۔`,
  ],
  start: "اسٹروپ ٹیسٹ شروع کریں",
  effect: "آپ کا اسٹروپ اثر",
  matching: "ہم آہنگ",
  mismatched: "غیر ہم آہنگ",
  accuracy: "درستگی",
  again: "دوبارہ کوشش کریں",
  explain: "اسٹروپ اثر بتاتا ہے کہ جب لفظ اور سیاہی کا رنگ میل نہیں کھاتے تو جواب کتنا سست ہو جاتا ہے۔ صرف درست جواب گنے جاتے ہیں۔",
  smallest: "اب تک آپ کا سب سے چھوٹا اثر:",
  ms: "ملی سیکنڈ",
};

const HI: Strings = {
  colors: {
    red: { label: "लाल", hotkey: "1" },
    green: { label: "हरा", hotkey: "2" },
    blue: { label: "नीला", hotkey: "3" },
    yellow: { label: "पीला", hotkey: "4" },
  },
  intro: (n, keys) => [
    "रंगों के नाम रंगीन स्याही में लिखे हैं। ",
    "स्याही के रंग",
    ` पर क्लिक करें, शब्द पर नहीं। ${n} शब्द, जितनी तेज़ी और सटीकता से हो सके। कीबोर्ड: ${keys}।`,
  ],
  start: "स्ट्रूप टेस्ट शुरू करें",
  effect: "आपका स्ट्रूप प्रभाव",
  matching: "मेल खाते",
  mismatched: "बेमेल",
  accuracy: "सटीकता",
  again: "फिर से कोशिश करें",
  explain: "स्ट्रूप प्रभाव बताता है कि जब शब्द और स्याही का रंग मेल नहीं खाते तो जवाब कितना धीमा हो जाता है। सिर्फ़ सही जवाब गिने जाते हैं।",
  smallest: "अब तक आपका सबसे छोटा प्रभाव:",
  ms: "मिलीसेकंड",
};

const MR: Strings = {
  colors: {
    red: { label: "लाल", hotkey: "1" },
    green: { label: "हिरवा", hotkey: "2" },
    blue: { label: "निळा", hotkey: "3" },
    yellow: { label: "पिवळा", hotkey: "4" },
  },
  intro: (n, keys) => [
    "रंगांची नावे रंगीत शाईत लिहिली आहेत. ",
    "शाईच्या रंगावर",
    ` क्लिक करा, शब्दावर नाही. ${n} शब्द, शक्य तितक्या वेगाने आणि अचूकपणे. कीबोर्ड: ${keys}.`,
  ],
  start: "स्ट्रूप टेस्ट सुरू करा",
  effect: "तुमचा स्ट्रूप परिणाम",
  matching: "जुळणारे",
  mismatched: "न जुळणारे",
  accuracy: "अचूकता",
  again: "पुन्हा प्रयत्न करा",
  explain: "शब्द आणि शाईचा रंग जुळत नाहीत तेव्हा उत्तर किती संथ होते, हे स्ट्रूप परिणाम दाखवतो. फक्त बरोबर उत्तरे मोजली जातात.",
  smallest: "आतापर्यंतचा तुमचा सर्वात लहान परिणाम:",
  ms: "मिलिसेकंद",
};

const NE: Strings = {
  colors: {
    red: { label: "रातो", hotkey: "1" },
    green: { label: "हरियो", hotkey: "2" },
    blue: { label: "निलो", hotkey: "3" },
    yellow: { label: "पहेँलो", hotkey: "4" },
  },
  intro: (n, keys) => [
    "रङका नाम रङ्गीन मसीमा लेखिएका छन्। ",
    "मसीको रङमा",
    ` क्लिक गर्नुहोस्, शब्दमा होइन। ${n} शब्द, सकेसम्म छिटो र सही। किबोर्ड: ${keys}।`,
  ],
  start: "स्ट्रुप टेस्ट सुरु गर्नुहोस्",
  effect: "तपाईंको स्ट्रुप प्रभाव",
  matching: "मिल्ने",
  mismatched: "नमिल्ने",
  accuracy: "शुद्धता",
  again: "फेरि प्रयास गर्नुहोस्",
  explain: "शब्द र मसीको रङ नमिल्दा उत्तर कति ढिलो हुन्छ, स्ट्रुप प्रभावले देखाउँछ। सही उत्तर मात्र गनिन्छन्।",
  smallest: "अहिलेसम्मको तपाईंको सबैभन्दा सानो प्रभाव:",
  ms: "मिलिसेकेन्ड",
};

const BN: Strings = {
  colors: {
    red: { label: "লাল", hotkey: "1" },
    green: { label: "সবুজ", hotkey: "2" },
    blue: { label: "নীল", hotkey: "3" },
    yellow: { label: "হলুদ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "রঙের নাম রঙিন কালিতে লেখা। ",
    "কালির রঙে",
    ` ক্লিক করুন, শব্দে নয়। ${n}টি শব্দ, যত দ্রুত আর নির্ভুলভাবে সম্ভব। কিবোর্ড: ${keys}।`,
  ],
  start: "স্ট্রুপ টেস্ট শুরু করুন",
  effect: "আপনার স্ট্রুপ প্রভাব",
  matching: "মিলে যাওয়া",
  mismatched: "না মেলা",
  accuracy: "নির্ভুলতা",
  again: "আবার চেষ্টা করুন",
  explain: "শব্দ আর কালির রঙ না মিললে উত্তর কতটা ধীর হয়, স্ট্রুপ প্রভাব তা দেখায়। শুধু সঠিক উত্তর গোনা হয়।",
  smallest: "এখন পর্যন্ত আপনার সবচেয়ে ছোট প্রভাব:",
  ms: "মিলিসেকেন্ড",
};

const TA: Strings = {
  colors: {
    red: { label: "சிவப்பு", hotkey: "1" },
    green: { label: "பச்சை", hotkey: "2" },
    blue: { label: "நீலம்", hotkey: "3" },
    yellow: { label: "மஞ்சள்", hotkey: "4" },
  },
  intro: (n, keys) => [
    "நிறங்களின் பெயர்கள் வண்ண மையில் எழுதப்பட்டுள்ளன. ",
    "மையின் நிறத்தைக்",
    ` கிளிக் செய்யுங்கள், சொல்லை அல்ல. ${n} சொற்கள், முடிந்தவரை வேகமாகவும் துல்லியமாகவும். விசைப்பலகை: ${keys}.`,
  ],
  start: "ஸ்ட்ரூப் சோதனையைத் தொடங்கு",
  effect: "உங்கள் ஸ்ட்ரூப் விளைவு",
  matching: "பொருந்தும்",
  mismatched: "பொருந்தாத",
  accuracy: "துல்லியம்",
  again: "மீண்டும் முயற்சி செய்",
  explain: "சொல்லும் மையின் நிறமும் பொருந்தாதபோது பதில் எவ்வளவு மெதுவாகிறது என்பதை ஸ்ட்ரூப் விளைவு காட்டுகிறது. சரியான பதில்கள் மட்டுமே கணக்கிடப்படும்.",
  smallest: "இதுவரை உங்கள் மிகச் சிறிய விளைவு:",
  ms: "மில்லி வினாடிகள்",
};

const TE: Strings = {
  colors: {
    red: { label: "ఎరుపు", hotkey: "1" },
    green: { label: "ఆకుపచ్చ", hotkey: "2" },
    blue: { label: "నీలం", hotkey: "3" },
    yellow: { label: "పసుపు", hotkey: "4" },
  },
  intro: (n, keys) => [
    "రంగుల పేర్లు రంగు సిరాతో రాసి ఉన్నాయి. ",
    "సిరా రంగును",
    ` క్లిక్ చేయండి, పదాన్ని కాదు. ${n} పదాలు, వీలైనంత వేగంగా, కచ్చితంగా. కీబోర్డు: ${keys}.`,
  ],
  start: "స్ట్రూప్ పరీక్ష ప్రారంభించు",
  effect: "మీ స్ట్రూప్ ప్రభావం",
  matching: "సరిపోలేవి",
  mismatched: "సరిపోలనివి",
  accuracy: "ఖచ్చితత్వం",
  again: "మళ్లీ ప్రయత్నించు",
  explain: "పదం, సిరా రంగు సరిపోలనప్పుడు సమాధానం ఎంత నెమ్మదిస్తుందో స్ట్రూప్ ప్రభావం చూపిస్తుంది. సరైన సమాధానాలు మాత్రమే లెక్కలోకి వస్తాయి.",
  smallest: "ఇప్పటివరకు మీ అత్యల్ప ప్రభావం:",
  ms: "మిల్లీసెకన్లు",
};

const GU: Strings = {
  colors: {
    red: { label: "લાલ", hotkey: "1" },
    green: { label: "લીલો", hotkey: "2" },
    blue: { label: "વાદળી", hotkey: "3" },
    yellow: { label: "પીળો", hotkey: "4" },
  },
  intro: (n, keys) => [
    "રંગોનાં નામ રંગીન શાહીમાં લખેલાં છે. ",
    "શાહીના રંગ પર",
    ` ક્લિક કરો, શબ્દ પર નહીં. ${n} શબ્દો, શક્ય એટલું ઝડપથી અને ચોકસાઈથી. કીબોર્ડ: ${keys}.`,
  ],
  start: "સ્ટ્રૂપ ટેસ્ટ શરૂ કરો",
  effect: "તમારી સ્ટ્રૂપ અસર",
  matching: "મેળ ખાતા",
  mismatched: "મેળ ન ખાતા",
  accuracy: "ચોકસાઈ",
  again: "ફરી પ્રયાસ કરો",
  explain: "શબ્દ અને શાહીનો રંગ મેળ ન ખાય ત્યારે જવાબ કેટલો ધીમો પડે છે તે સ્ટ્રૂપ અસર બતાવે છે. ફક્ત સાચા જવાબો ગણાય છે.",
  smallest: "અત્યાર સુધીની તમારી સૌથી ઓછી અસર:",
  ms: "મિલિસેકન્ડ",
};

const KN: Strings = {
  colors: {
    red: { label: "ಕೆಂಪು", hotkey: "1" },
    green: { label: "ಹಸಿರು", hotkey: "2" },
    blue: { label: "ನೀಲಿ", hotkey: "3" },
    yellow: { label: "ಹಳದಿ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "ಬಣ್ಣಗಳ ಹೆಸರುಗಳನ್ನು ಬಣ್ಣದ ಶಾಯಿಯಲ್ಲಿ ಬರೆಯಲಾಗಿದೆ. ",
    "ಶಾಯಿಯ ಬಣ್ಣದ ಮೇಲೆ",
    ` ಕ್ಲಿಕ್ ಮಾಡಿ, ಪದದ ಮೇಲಲ್ಲ. ${n} ಪದಗಳು, ಸಾಧ್ಯವಾದಷ್ಟು ವೇಗವಾಗಿ ಮತ್ತು ನಿಖರವಾಗಿ. ಕೀಬೋರ್ಡ್: ${keys}.`,
  ],
  start: "ಸ್ಟ್ರೂಪ್ ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ",
  effect: "ನಿಮ್ಮ ಸ್ಟ್ರೂಪ್ ಪರಿಣಾಮ",
  matching: "ಹೊಂದುವ",
  mismatched: "ಹೊಂದದ",
  accuracy: "ನಿಖರತೆ",
  again: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  explain: "ಪದ ಮತ್ತು ಶಾಯಿಯ ಬಣ್ಣ ಹೊಂದದಿದ್ದಾಗ ಉತ್ತರ ಎಷ್ಟು ನಿಧಾನವಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ಸ್ಟ್ರೂಪ್ ಪರಿಣಾಮ ತೋರಿಸುತ್ತದೆ. ಸರಿಯಾದ ಉತ್ತರಗಳು ಮಾತ್ರ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತವೆ.",
  smallest: "ಇದುವರೆಗಿನ ನಿಮ್ಮ ಅತಿ ಕಡಿಮೆ ಪರಿಣಾಮ:",
  ms: "ಮಿಲಿಸೆಕೆಂಡ್",
};
const MY: Strings = {
  colors: {
    red: { label: "နီ", hotkey: "1" },
    green: { label: "စိမ်း", hotkey: "2" },
    blue: { label: "ပြာ", hotkey: "3" },
    yellow: { label: "ဝါ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "အရောင်နာမည်တွေကို အရောင်ခြယ်ထားတဲ့ မင်နဲ့ ရေးထားပါတယ်။ စကားလုံးကို မဟုတ်ဘဲ ",
    "မင်ရဲ့ အရောင်",
    `ကို နှိပ်ပါ။ စကားလုံး ${n} လုံး၊ တတ်နိုင်သမျှ မြန်မြန်နဲ့ တိတိကျကျ။ ကီးဘုတ်: ${keys}။`,
  ],
  start: "Stroop စစ်ဆေးမှု စတင်ရန်",
  effect: "Stroop သက်ရောက်မှု",
  matching: "ကိုက်ညီ",
  mismatched: "မကိုက်ညီ",
  accuracy: "တိကျမှု",
  again: "ထပ်ကြိုးစားရန်",
  explain: "Stroop သက်ရောက်မှုဆိုတာ စကားလုံးနဲ့ မင်အရောင် မကိုက်ညီတဲ့အခါ အဖြေ ဘယ်လောက် နှေးသွားလဲ ဆိုတာပါ။ အဖြေမှန်တွေကိုပဲ တွက်ပါတယ်။",
  smallest: "အခုထိ အနည်းဆုံး သက်ရောက်မှု:",
  ms: "မီလီစက္ကန့်",
};

const ML: Strings = {
  colors: {
    red: { label: "ചുവപ്പ്", hotkey: "1" },
    green: { label: "പച്ച", hotkey: "2" },
    blue: { label: "നീല", hotkey: "3" },
    yellow: { label: "മഞ്ഞ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "നിറങ്ങളുടെ പേരുകൾ നിറമുള്ള മഷിയിൽ എഴുതിയിരിക്കുന്നു. ",
    "മഷിയുടെ നിറത്തിൽ",
    ` ക്ലിക്ക് ചെയ്യുക, വാക്കിലല്ല. ${n} വാക്കുകൾ, കഴിയുന്നത്ര വേഗത്തിലും കൃത്യമായും. കീബോർഡ്: ${keys}.`,
  ],
  start: "സ്ട്രൂപ്പ് ടെസ്റ്റ് ആരംഭിക്കുക",
  effect: "നിങ്ങളുടെ സ്ട്രൂപ്പ് പ്രഭാവം",
  matching: "ചേരുന്നവ",
  mismatched: "ചേരാത്തവ",
  accuracy: "കൃത്യത",
  again: "വീണ്ടും ശ്രമിക്കുക",
  explain: "വാക്കും മഷിയുടെ നിറവും ചേരാത്തപ്പോൾ ഉത്തരം എത്രത്തോളം വൈകുന്നു എന്നാണ് സ്ട്രൂപ്പ് പ്രഭാവം കാണിക്കുന്നത്. ശരിയായ ഉത്തരങ്ങൾ മാത്രമേ കണക്കിലെടുക്കൂ.",
  smallest: "ഇതുവരെയുള്ള നിങ്ങളുടെ ഏറ്റവും കുറഞ്ഞ പ്രഭാവം:",
  ms: "മില്ലിസെക്കൻഡ്",
};

// ไทย (th.brainura.app), 17.12.2026: แดง/เขียว/น้ำเงิน/เหลือง — ตัวแรกซ้ำกัน (เ…) จึงใช้ปุ่ม 1–4
const TH: Strings = {
  colors: {
    red: { label: "แดง", hotkey: "1" },
    green: { label: "เขียว", hotkey: "2" },
    blue: { label: "น้ำเงิน", hotkey: "3" },
    yellow: { label: "เหลือง", hotkey: "4" },
  },
  intro: (n, keys) => [
    "ชื่อสีจะปรากฏขึ้นด้วยหมึกสีต่าง ๆ ให้คลิก",
    "สีของหมึก",
    ` ไม่ใช่สีที่คำนั้นบอก มีทั้งหมด ${n} คำ ตอบให้เร็วและแม่นที่สุด แป้นพิมพ์: ${keys}`,
  ],
  start: "เริ่มแบบทดสอบสตรูป",
  effect: "ปรากฏการณ์สตรูปของคุณ",
  matching: "สีตรงกับคำ",
  mismatched: "สีไม่ตรงกับคำ",
  accuracy: "ความแม่นยำ",
  again: "ลองอีกครั้ง",
  explain: "ปรากฏการณ์สตรูปคือเวลาที่คุณตอบช้าลงเมื่อคำกับสีหมึกไม่ตรงกัน นับเฉพาะคำตอบที่ถูก",
  smallest: "ผลที่น้อยที่สุดของคุณ:",
  ms: "มิลลิวินาที",
};

// 한국어 (ko.brainura.app), 17.12.2026: 빨강/초록/파랑/노랑, 한글 키 대신 1–4
const KO: Strings = {
  colors: {
    red: { label: "빨강", hotkey: "1" },
    green: { label: "초록", hotkey: "2" },
    blue: { label: "파랑", hotkey: "3" },
    yellow: { label: "노랑", hotkey: "4" },
  },
  intro: (n, keys) => [
    "색 이름이 여러 색 잉크로 나타나요. 단어가 아니라 ",
    "잉크 색",
    `을 클릭하세요. 모두 ${n}단어, 최대한 빠르고 정확하게. 키보드: ${keys}.`,
  ],
  start: "스트룹 테스트 시작",
  effect: "나의 스트룹 효과",
  matching: "일치",
  mismatched: "불일치",
  accuracy: "정확도",
  again: "다시 하기",
  explain: "스트룹 효과는 단어와 잉크 색이 다를 때 대답이 얼마나 느려지는지예요. 정답만 계산해요.",
  smallest: "지금까지 가장 작은 효과:",
  ms: "ms",
};

const PA: Strings = {
  colors: {
    red: { label: "ਲਾਲ", hotkey: "1" },
    green: { label: "ਹਰਾ", hotkey: "2" },
    blue: { label: "ਨੀਲਾ", hotkey: "3" },
    yellow: { label: "ਪੀਲਾ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "ਰੰਗਾਂ ਦੇ ਨਾਂ ਰੰਗਦਾਰ ਸਿਆਹੀ ਵਿੱਚ ਲਿਖੇ ਹਨ। ",
    "ਸਿਆਹੀ ਦੇ ਰੰਗ ਉੱਤੇ",
    ` ਕਲਿੱਕ ਕਰੋ, ਸ਼ਬਦ ਉੱਤੇ ਨਹੀਂ। ${n} ਸ਼ਬਦ, ਜਿੰਨੀ ਛੇਤੀ ਅਤੇ ਸਹੀ ਹੋ ਸਕੇ। ਕੀਬੋਰਡ: ${keys}।`,
  ],
  start: "ਸਟ੍ਰੂਪ ਟੈਸਟ ਸ਼ੁਰੂ ਕਰੋ",
  effect: "ਤੁਹਾਡਾ ਸਟ੍ਰੂਪ ਪ੍ਰਭਾਵ",
  matching: "ਮਿਲਦੇ",
  mismatched: "ਨਾ ਮਿਲਦੇ",
  accuracy: "ਸਟੀਕਤਾ",
  again: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
  explain: "ਸਟ੍ਰੂਪ ਪ੍ਰਭਾਵ ਦੱਸਦਾ ਹੈ ਕਿ ਜਦੋਂ ਸ਼ਬਦ ਅਤੇ ਸਿਆਹੀ ਦਾ ਰੰਗ ਨਹੀਂ ਮਿਲਦੇ ਤਾਂ ਜਵਾਬ ਕਿੰਨਾ ਹੌਲੀ ਹੋ ਜਾਂਦਾ ਹੈ। ਸਿਰਫ਼ ਸਹੀ ਜਵਾਬ ਗਿਣੇ ਜਾਂਦੇ ਹਨ।",
  smallest: "ਹੁਣ ਤੱਕ ਤੁਹਾਡਾ ਸਭ ਤੋਂ ਘੱਟ ਪ੍ਰਭਾਵ:",
  ms: "ਮਿਲੀਸਕਿੰਟ",
};

const KM: Strings = {
  colors: {
    red: { label: "ក្រហម", hotkey: "1" },
    green: { label: "បៃតង", hotkey: "2" },
    blue: { label: "ខៀវ", hotkey: "3" },
    yellow: { label: "លឿង", hotkey: "4" },
  },
  intro: (n, keys) => [
    "ឈ្មោះពណ៌មួយលេចឡើង ដោយសរសេរជាទឹកខ្មៅពណ៌។ ចុច",
    "ពណ៌ទឹកខ្មៅ",
    ` មិនមែនពាក្យទេ។ ${n} ពាក្យ ឱ្យលឿន និងត្រឹមត្រូវតាមដែលអាចធ្វើបាន។ ក្ដារចុច៖ ${keys}។`,
  ],
  start: "ចាប់ផ្ដើមតេស្ត Stroop",
  effect: "ឥទ្ធិពល Stroop របស់អ្នក",
  matching: "ត្រូវគ្នា",
  mismatched: "មិនត្រូវគ្នា",
  accuracy: "ភាពត្រឹមត្រូវ",
  again: "ព្យាយាមម្ដងទៀត",
  explain: "ឥទ្ធិពល Stroop បង្ហាញថាអ្នកឆ្លើយយឺតជាងប៉ុណ្ណា នៅពេលពាក្យ និងពណ៌ទឹកខ្មៅមិនត្រូវគ្នា។ គិតតែចម្លើយត្រឹមត្រូវប៉ុណ្ណោះ។",
  smallest: "ឥទ្ធិពលតូចបំផុតរបស់អ្នករហូតមកដល់ពេលនេះ៖",
  ms: "មិល្លីវិនាទី",
};

const KY: Strings = {
  colors: {
    red: { label: "Кызыл", hotkey: "1" },
    green: { label: "Жашыл", hotkey: "2" },
    blue: { label: "Көк", hotkey: "3" },
    yellow: { label: "Сары", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Түстүн аты түстүү сыя менен чыгат. Сөздү эмес, ",
    "сыянын түсүн",
    ` басыңыз. ${n} сөз, мүмкүн болушунча тез жана так. Клавиатура: ${keys}.`,
  ],
  start: "Струп тестин баштоо",
  effect: "Сиздин Струп эффектиңиз",
  matching: "Дал келгендер",
  mismatched: "Дал келбегендер",
  accuracy: "Тактык",
  again: "Кайра",
  explain: "Струп эффектиси сөз менен сыянын түсү дал келбегенде канчалык жайыраак жооп бергениңизди көрсөтөт. Туура жооптор гана эсептелет.",
  smallest: "Ушул убакка чейинки эң кичине эффектиңиз:",
  ms: "мс",
};

const AZ: Strings = {
  colors: {
    red: { label: "Qırmızı", hotkey: "q" },
    green: { label: "Yaşıl", hotkey: "y" },
    blue: { label: "Göy", hotkey: "g" },
    yellow: { label: "Sarı", hotkey: "s" },
  },
  intro: (n, keys) => [
    "Ekranda rəngli mürəkkəblə rəng adı görünür. Sözə yox, ",
    "mürəkkəbin rənginə",
    ` klikləyin. ${n} söz — mümkün qədər tez və düzgün. Klaviatura: ${keys}.`,
  ],
  start: "Stroop testinə başla",
  effect: "Stroop effektiniz",
  matching: "Uyğun",
  mismatched: "Uyğunsuz",
  accuracy: "Dəqiqlik",
  again: "Yenidən cəhd et",
  explain: "Stroop effekti söz və mürəkkəbin rəngi uyğun gəlməyəndə nə qədər yavaş cavab verdiyinizdir. Yalnız düzgün cavablar sayılır.",
  smallest: "İndiyə qədər ən kiçik effektiniz:",
  ms: "ms",
};

const BE: Strings = {
  colors: {
    red: { label: "Чырвоны", hotkey: "1" },
    green: { label: "Зялёны", hotkey: "2" },
    blue: { label: "Сіні", hotkey: "3" },
    yellow: { label: "Жоўты", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Слова — назва колеру — напісана каляровым чарнілам. Націскай на ",
    "колер чарніла",
    `, а не на само слова. ${n} слоў — адказвай хутка і дакладна. Клавіятура: ${keys}.`,
  ],
  start: "Пачаць тэст Струпа",
  effect: "Твой эфект Струпа",
  matching: "Супадаюць",
  mismatched: "Не супадаюць",
  accuracy: "Дакладнасць",
  again: "Яшчэ раз",
  explain: "Эфект Струпа — наколькі павольней ты адказваеш, калі слова і колер чарніла не супадаюць. Улічваюцца толькі правільныя адказы.",
  smallest: "Твой найменшы эфект дагэтуль:",
  ms: "мс",
};
const UZ: Strings = {
  colors: {
    red: { label: "Qizil", hotkey: "q" },
    green: { label: "Yashil", hotkey: "y" },
    blue: { label: "Ko‘k", hotkey: "k" },
    yellow: { label: "Sariq", hotkey: "s" },
  },
  intro: (n, keys) => [
    "Rang nomi rangli siyohda yozilgan. So‘zni emas, ",
    "siyoh rangini",
    ` bosing. ${n} ta so‘z, imkon qadar tez va aniq. Klaviatura: ${keys}.`,
  ],
  start: "Stroop testini boshlash",
  effect: "Sizning Stroop effektingiz",
  matching: "Mos",
  mismatched: "Mos emas",
  accuracy: "Aniqlik",
  again: "Yana urinish",
  explain: "Stroop effekti — so‘z va siyoh rangi bir-biriga zid bo‘lganda qanchalik sekinroq javob berishingiz. Faqat to‘g‘ri javoblar hisobga olinadi.",
  smallest: "Hozirgacha eng kichik effektingiz:",
  ms: "ms",
};

const KK: Strings = {
  colors: {
    red: { label: "Қызыл", hotkey: "1" },
    green: { label: "Жасыл", hotkey: "2" },
    blue: { label: "Көк", hotkey: "3" },
    yellow: { label: "Сары", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Экранда түрлі түсті сиямен түс атауы шығады. ",
    "Сияның түсін",
    ` басыңыз, сөзді емес. ${n} сөз, мүмкіндігінше жылдам әрі дәл. Пернетақта: ${keys}.`,
  ],
  start: "Струп тестін бастау",
  effect: "Сіздің Струп эффектіңіз",
  matching: "Сәйкес",
  mismatched: "Сәйкес емес",
  accuracy: "Дәлдік",
  again: "Қайтадан",
  explain: "Струп эффектісі сөз бен сия түсі сәйкес келмегенде қаншалықты баяу жауап беретініңізді көрсетеді. Тек дұрыс жауаптар саналады.",
  smallest: "Осы уақытқа дейінгі ең кіші эффектіңіз:",
  ms: "мс",
};

// 繁體中文（zh.brainura.app，2026-12-17）：紅／綠／藍／黃，按鍵 1–4
const ZH: Strings = {
  colors: {
    red: { label: "紅", hotkey: "1" },
    green: { label: "綠", hotkey: "2" },
    blue: { label: "藍", hotkey: "3" },
    yellow: { label: "黃", hotkey: "4" },
  },
  intro: (n, keys) => ["顏色字會用不同顏色的墨水顯示。請點選", "墨水的顏色", `，不是字的意思。共 ${n} 個字，越快越準越好。鍵盤：${keys}。`],
  start: "開始史楚普測驗",
  effect: "你的史楚普效應",
  matching: "一致",
  mismatched: "不一致",
  accuracy: "正確率",
  again: "再試一次",
  explain: "史楚普效應是字和墨水顏色不一致時，你的反應慢了多少。只計算答對的題目。",
  smallest: "你目前最小的效應：",
  ms: "毫秒",
};

// 简体中文（zhs.brainura.app，2026-12-17）：红／绿／蓝／黄，按键 1–4
const ZHS: Strings = {
  colors: {
    red: { label: "红", hotkey: "1" },
    green: { label: "绿", hotkey: "2" },
    blue: { label: "蓝", hotkey: "3" },
    yellow: { label: "黄", hotkey: "4" },
  },
  intro: (n, keys) => ["颜色字会用不同颜色的墨水显示。请点击", "墨水的颜色", `，而不是字的意思。共 ${n} 个字，越快越准越好。键盘：${keys}。`],
  start: "开始斯特鲁普测试",
  effect: "你的斯特鲁普效应",
  matching: "一致",
  mismatched: "不一致",
  accuracy: "正确率",
  again: "再试一次",
  explain: "斯特鲁普效应是字和墨水颜色不一致时，你的反应慢了多少。只计算答对的题目。",
  smallest: "你目前最小的效应：",
  ms: "毫秒",
};

const IS: Strings = {
  colors: {
    red: { label: "Rauður", hotkey: "1" },
    green: { label: "Grænn", hotkey: "2" },
    blue: { label: "Blár", hotkey: "3" },
    yellow: { label: "Gulur", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Litaorð birtist í lituðu letri. Smelltu á ",
    "lit letursins",
    `, ekki á orðið. ${n} orð, eins hratt og nákvæmlega og þú getur. Lyklaborð: ${keys}.`,
  ],
  start: "Byrja Stroop-prófið",
  effect: "Stroop-áhrifin þín",
  matching: "Eins",
  mismatched: "Ólík",
  accuracy: "Nákvæmni",
  again: "Reyna aftur",
  explain: "Stroop-áhrifin eru hversu miklu hægar þú svarar þegar orðið og liturinn passa ekki saman. Aðeins rétt svör eru talin.",
  smallest: "Minnstu áhrifin þín hingað til:",
  ms: "ms",
};

// Հայերեն. ստեղները՝ 1–4 (հայերեն ստեղնաշարի դասավորությունները տարբեր են)։
const HY: Strings = {
  colors: {
    red: { label: "Կարմիր", hotkey: "1" },
    green: { label: "Կանաչ", hotkey: "2" },
    blue: { label: "Կապույտ", hotkey: "3" },
    yellow: { label: "Դեղին", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Էկրանին հայտնվում է գույնի անուն՝ գրված գունավոր թանաքով։ Սեղմեք ոչ թե բառին, այլ ",
    "թանաքի գույնին",
    `։ ${n} բառ՝ հնարավորինս արագ և ճիշտ։ Ստեղնաշար՝ ${keys}։`,
  ],
  start: "Սկսել Ստրուպի թեստը",
  effect: "Ձեր Ստրուպի էֆեկտը",
  matching: "Համընկնող",
  mismatched: "Չհամընկնող",
  accuracy: "Ճշգրտություն",
  again: "Փորձել նորից",
  explain: "Ստրուպի էֆեկտն այն է, թե որքան եք դանդաղում, երբ բառն ու թանաքի գույնը չեն համընկնում։ Հաշվվում են միայն ճիշտ պատասխանները։",
  smallest: "Ձեր ամենափոքր էֆեկտը մինչ այժմ՝",
  ms: "մվ",
};

// ქართული: ღილაკები 1–4 (ქართული კლავიატურის განლაგებები განსხვავდება).
const KA: Strings = {
  colors: {
    red: { label: "წითელი", hotkey: "1" },
    green: { label: "მწვანე", hotkey: "2" },
    blue: { label: "ლურჯი", hotkey: "3" },
    yellow: { label: "ყვითელი", hotkey: "4" },
  },
  intro: (n, keys) => [
    "ეკრანზე ჩნდება ფერის სახელი, დაწერილი ფერადი მელნით. დააჭირეთ არა სიტყვას, არამედ ",
    "მელნის ფერს",
    `. ${n} სიტყვა — რაც შეიძლება სწრაფად და სწორად. კლავიატურა: ${keys}.`,
  ],
  start: "სტრუპის ტესტის დაწყება",
  effect: "თქვენი სტრუპის ეფექტი",
  matching: "შესაბამისი",
  mismatched: "შეუსაბამო",
  accuracy: "სიზუსტე",
  again: "თავიდან ცდა",
  explain: "სტრუპის ეფექტი ისაა, რამდენად ნელდებით, როცა სიტყვა და მელნის ფერი არ ემთხვევა. ითვლება მხოლოდ სწორი პასუხები.",
  smallest: "თქვენი ყველაზე მცირე ეფექტი აქამდე:",
  ms: "მწმ",
};

// Kiswahili: herufi za kwanza zinatofautiana — N K B J.
const SW: Strings = {
  colors: {
    red: { label: "Nyekundu", hotkey: "n" },
    green: { label: "Kijani", hotkey: "k" },
    blue: { label: "Bluu", hotkey: "b" },
    yellow: { label: "Njano", hotkey: "j" },
  },
  intro: (n, keys) => [
    "Jina la rangi linaonekana kwenye skrini, limeandikwa kwa wino wa rangi. Bofya si neno, bali ",
    "rangi ya wino",
    `. Maneno ${n} — haraka na kwa usahihi iwezekanavyo. Kibodi: ${keys}.`,
  ],
  start: "Anza jaribio la Stroop",
  effect: "Athari yako ya Stroop",
  matching: "Yanayolingana",
  mismatched: "Yasiyolingana",
  accuracy: "Usahihi",
  again: "Jaribu tena",
  explain: "Athari ya Stroop ni jinsi unavyochelewa neno na rangi ya wino visipolingana. Majibu sahihi tu ndiyo yanahesabiwa.",
  smallest: "Athari yako ndogo zaidi hadi sasa:",
  ms: "ms",
};

const SQ: Strings = {
  colors: {
    red: { label: "E kuqe", hotkey: "k" },
    green: { label: "Jeshile", hotkey: "j" },
    blue: { label: "Blu", hotkey: "b" },
    yellow: { label: "E verdhë", hotkey: "v" },
  },
  intro: (n, keys) => [
    "Në ekran shfaqet emri i një ngjyre, i shkruar me bojë me ngjyrë. Klikoni ",
    "ngjyrën e bojës",
    `, jo fjalën. ${n} fjalë — sa më shpejt dhe saktë. Tastiera: ${keys}.`,
  ],
  start: "Fillo testin Stroop",
  effect: "Efekti Stroop juaj",
  matching: "Përputhen",
  mismatched: "Nuk përputhen",
  accuracy: "Saktësia",
  again: "Provo përsëri",
  explain: "Efekti Stroop është sa më ngadalë përgjigjeni kur fjala dhe ngjyra e bojës nuk përputhen. Numërohen vetëm përgjigjet e sakta.",
  smallest: "Efekti juaj më i vogël deri tani:",
  ms: "ms",
};

const AF: Strings = {
  colors: {
    red: { label: "Rooi", hotkey: "1" },
    green: { label: "Groen", hotkey: "2" },
    blue: { label: "Blou", hotkey: "3" },
    yellow: { label: "Geel", hotkey: "4" },
  },
  intro: (n, keys) => [
    "'n Kleurwoord verskyn in gekleurde letters. Klik op ",
    "die kleur van die letters",
    `, nie op die woord nie. ${n} woorde, so vinnig en akkuraat as wat jy kan. Sleutelbord: ${keys}.`,
  ],
  start: "Begin die Stroop-toets",
  effect: "Jou Stroop-effek",
  matching: "Pas",
  mismatched: "Pas nie",
  accuracy: "Akkuraatheid",
  again: "Probeer weer",
  explain: "Die Stroop-effek is hoeveel stadiger jy antwoord wanneer die woord en die kleur nie ooreenstem nie. Net regte antwoorde tel.",
  smallest: "Jou kleinste effek tot dusver:",
  ms: "ms",
};
const GL: Strings = {
  colors: {
    red: { label: "Vermello", hotkey: "1" },
    green: { label: "Verde", hotkey: "2" },
    blue: { label: "Azul", hotkey: "3" },
    yellow: { label: "Amarelo", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Os nomes das cores están escritos con tinta de cores. Fai clic na ",
    "cor da tinta",
    `, non na palabra. ${n} palabras, coa maior rapidez e precisión que poidas. Teclado: ${keys}.`,
  ],
  start: "Comezar o test de Stroop",
  effect: "O teu efecto Stroop",
  matching: "Coincidentes",
  mismatched: "Non coincidentes",
  accuracy: "Precisión",
  again: "Volver tentar",
  explain: "O efecto Stroop mostra canto máis tardas en responder cando a palabra e a cor da tinta non coinciden. Só contan as respostas correctas.",
  smallest: "O teu efecto máis pequeno ata agora:",
  ms: "ms",
};

const MN: Strings = {
  colors: {
    red: { label: "Улаан", hotkey: "1" },
    green: { label: "Ногоон", hotkey: "2" },
    blue: { label: "Цэнхэр", hotkey: "3" },
    yellow: { label: "Шар", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Өнгөний нэр өнгөт бэхээр гарна. Үгийг биш, ",
    "бэхний өнгийг",
    ` дарна уу. ${n} үг, аль болох хурдан бөгөөд зөв. Гар: ${keys}.`,
  ],
  start: "Струпын тестийг эхлүүлэх",
  effect: "Таны Струпын нөлөө",
  matching: "Таарсан",
  mismatched: "Таараагүй",
  accuracy: "Нарийвчлал",
  again: "Дахин",
  explain: "Струпын нөлөө нь үг ба бэхний өнгө таарахгүй үед та хэр удаан хариулж байгааг харуулна. Зөвхөн зөв хариултыг тооцно.",
  smallest: "Одоог хүртэлх таны хамгийн бага нөлөө:",
  ms: "мс",
};

// Euskara: Gorria / Berdea / Urdina / Horia — lehen letrak desberdinak dira → G, B, U, H teklak.
const EU: Strings = {
  colors: {
    red: { label: "Gorria", hotkey: "g" },
    green: { label: "Berdea", hotkey: "b" },
    blue: { label: "Urdina", hotkey: "u" },
    yellow: { label: "Horia", hotkey: "h" },
  },
  intro: (n, keys) => [
    "Kolore baten izena agertzen da, koloretako tintaz idatzita. Sakatu ",
    "tintaren kolorea",
    `, ez hitza. ${n} hitz dira: erantzun ahalik eta azkarren eta zehatzen. Teklatua: ${keys}.`,
  ],
  start: "Hasi testa",
  effect: "Zure Stroop efektua",
  matching: "Bat datoz",
  mismatched: "Ez datoz bat",
  accuracy: "Zehaztasuna",
  again: "Saiatu berriro",
  explain: "Stroop efektuak erakusten du zenbat gehiago behar duzun erantzuteko hitza eta kolorea bat ez datozenean. Erantzun zuzenak bakarrik hartzen dira kontuan.",
  smallest: "Orain arteko efekturik txikiena:",
  ms: "ms",
};

const SI: Strings = {
  colors: {
    red: { label: "රතු", hotkey: "1" },
    green: { label: "කොළ", hotkey: "2" },
    blue: { label: "නිල්", hotkey: "3" },
    yellow: { label: "කහ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "පාටක නමක් දිස් වේ. වචනය නොව, ",
    "තීන්තයේ පාට",
    ` තෝරන්න. වචන ${n}යි, වේගයෙන් සහ නිවැරදිව. යතුරු: ${keys}.`,
  ],
  start: "Stroop පරීක්ෂණය අරඹන්න",
  effect: "ඔබේ Stroop ආචරණය",
  matching: "ගැළපෙන",
  mismatched: "නොගැළපෙන",
  accuracy: "නිරවද්‍යතාව",
  again: "නැවත උත්සාහ කරන්න",
  explain: "වචනය සහ තීන්තයේ පාට නොගැළපෙන විට පිළිතුර කොපමණ ප්‍රමාද වේද යන්න Stroop ආචරණයෙන් පෙන්වයි. ගණන් ගන්නේ නිවැරදි පිළිතුරු පමණි.",
  smallest: "මෙතෙක් ඔබේ අඩුම ආචරණය:",
  ms: "මි.තත්.",
};

const AM: Strings = {
  colors: {
    red: { label: "ቀይ", hotkey: "1" },
    green: { label: "አረንጓዴ", hotkey: "2" },
    blue: { label: "ሰማያዊ", hotkey: "3" },
    yellow: { label: "ቢጫ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "የቀለም ስም በባለቀለም ፊደላት ይታያል። ቃሉን ሳይሆን ",
    "የፊደላቱን ቀለም",
    ` ይምረጡ። ${n} ቃላት፣ በተቻለዎት ፍጥነት እና ትክክለኛነት። የቁልፍ ሰሌዳ፦ ${keys}።`,
  ],
  start: "የStroop ፈተናን ይጀምሩ",
  effect: "የእርስዎ የStroop ተጽእኖ",
  matching: "የሚዛመዱ",
  mismatched: "የማይዛመዱ",
  accuracy: "ትክክለኛነት",
  again: "እንደገና ይሞክሩ",
  explain: "የStroop ተጽእኖ ማለት ቃሉ እና ቀለሙ በማይዛመዱበት ጊዜ ምን ያህል እንደሚዘገዩ ነው። ትክክለኛ መልሶች ብቻ ይቆጠራሉ።",
  smallest: "እስካሁን ትንሹ ተጽእኖዎ፦",
  ms: "ms",
};

// isiZulu: «luhlaza» — и зелёный, и синий, поэтому синий здесь разговорное «bhulu»; Bomvu и Bhulu на одну букву → клавиши 1–4.
const ZU: Strings = {
  colors: {
    red: { label: "Bomvu", hotkey: "1" },
    green: { label: "Luhlaza", hotkey: "2" },
    blue: { label: "Bhulu", hotkey: "3" },
    yellow: { label: "Phuzi", hotkey: "4" },
  },
  intro: (n, keys) => [
    "Cindezela ",
    "umbala wezinhlamvu",
    `, hhayi igama. Amagama angu-${n}, ngokushesha nangokunemba. Ikhibhodi: ${keys}.`,
  ],
  start: "Qala uvivinyo lwe-Stroop",
  effect: "Umphumela wakho we-Stroop",
  matching: "Kuyahambisana",
  mismatched: "Akuhambisani",
  accuracy: "Ukunemba",
  again: "Zama futhi",
  explain: "Umphumela we-Stroop yisikhathi olibaziseka ngaso uma igama nombala wezinhlamvu kungahambisani. Kubalwa izimpendulo ezilungile kuphela.",
  smallest: "Umphumela wakho omncane kunayo yonke kuze kube manje:",
  ms: "ms",
};

// ລາວ (27.12.2026): клавиши 1–4 (набирать лаосские буквы неудобно). «ຟ້າ» — синий: обычное лаосское слово для blue.
const LO: Strings = {
  colors: {
    red: { label: "ແດງ", hotkey: "1" },
    green: { label: "ຂຽວ", hotkey: "2" },
    blue: { label: "ຟ້າ", hotkey: "3" },
    yellow: { label: "ເຫຼືອງ", hotkey: "4" },
  },
  intro: (n, keys) => [
    "ຊື່ສີຈະປາກົດຂຶ້ນດ້ວຍໝຶກສີຕ່າງໆ. ໃຫ້ຄລິກ",
    "ສີຂອງໝຶກ",
    ` ບໍ່ແມ່ນສີທີ່ຄຳນັ້ນບອກ. ມີທັງໝົດ ${n} ຄຳ, ຕອບໃຫ້ໄວ ແລະ ຖືກທີ່ສຸດ. ແປ້ນພິມ: ${keys}.`,
  ],
  start: "ເລີ່ມແບບທົດສອບ Stroop",
  effect: "ປະກົດການ Stroop ຂອງທ່ານ",
  matching: "ສີກົງກັບຄຳ",
  mismatched: "ສີບໍ່ກົງກັບຄຳ",
  accuracy: "ຄວາມຖືກຕ້ອງ",
  again: "ລອງອີກຄັ້ງ",
  explain: "ປະກົດການ Stroop ແມ່ນເວລາທີ່ທ່ານຕອບຊ້າລົງເມື່ອຄຳກັບສີໝຶກບໍ່ກົງກັນ. ນັບສະເພາະຄຳຕອບທີ່ຖືກ.",
  smallest: "ຜົນນ້ອຍທີ່ສຸດຂອງທ່ານ:",
  ms: "ມິລລິວິນາທີ",
};

// rm: emprims bustabs differents (C, V, B, M) → tastas da bustabs.
const RM: Strings = {
  colors: {
    red: { label: "Cotschen", hotkey: "C" },
    green: { label: "Verd", hotkey: "V" },
    blue: { label: "Blau", hotkey: "B" },
    yellow: { label: "Mellen", hotkey: "M" },
  },
  intro: (n, keys) => [
    "Il num d'ina colur cumpara en bustabs colurads. Clicca sin ",
    "la colur dals bustabs",
    `, betg sin il pled. ${n} pleds, uschè svelt e precis sco pussaivel. Tastatura: ${keys}.`,
  ],
  start: "Cumenzar il test da Stroop",
  effect: "Tes effect da Stroop",
  matching: "Adattà",
  mismatched: "Betg adattà",
  accuracy: "Precisiun",
  again: "Anc ina giada",
  explain: "L'effect da Stroop mussa quant pli plaun che ti respundas, sch'il pled e la colur na correspundan betg. Mo respostas correctas quintan.",
  smallest: "Tes pli pitschen effect fin ussa:",
  ms: "ms",
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export function StroopTest({ lang = "en" }: { lang?: Locale }) {
  const tx = STRINGS[lang];
  const colors = useMemo(() => COLORS.map((c) => ({ ...c, ...tx.colors[c.key] })), [tx]);
  const intro = tx.intro(TRIALS, colors.map((c) => c.hotkey.toUpperCase()).join(", "));
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [trials, setTrials] = useState<Trial[]>([]);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [flash, setFlash] = useState<"ok" | "bad" | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const shownAt = useRef(0);

  useEffect(() => setBest(loadBest("stroop-effect")), []);

  useEffect(() => {
    if (phase !== "run") return;
    const id = requestAnimationFrame(() => { shownAt.current = performance.now(); });
    return () => cancelAnimationFrame(id);
  }, [phase, i]);

  const start = () => {
    setTrials(makeTrials());
    setI(0);
    setAnswers([]);
    setPhase("run");
  };

  const answer = useCallback(
    (c: ColorKey) => {
      if (phase !== "run") return;
      const t = trials[i];
      const a: Answer = {
        congruent: t.word === t.ink,
        correct: c === t.ink,
        ms: performance.now() - shownAt.current,
      };
      const next = [...answers, a];
      setAnswers(next);
      setFlash(a.correct ? "ok" : "bad");
      setTimeout(() => setFlash(null), 150);
      if (i + 1 >= trials.length) {
        setPhase("done");
        const ok = next.filter((x) => x.correct);
        const eff = mean(ok.filter((x) => !x.congruent).map((x) => x.ms)) - mean(ok.filter((x) => x.congruent).map((x) => x.ms));
        setBest(saveBest("stroop-effect", eff, "min"));
      } else {
        setI(i + 1);
      }
    },
    [phase, trials, i, answers],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const c = colors.find((x) => x.hotkey === e.key.toLowerCase());
      if (c && phase === "run") {
        e.preventDefault();
        answer(c.key);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer, phase, colors]);

  const ok = answers.filter((a) => a.correct);
  const congruentMs = mean(ok.filter((a) => a.congruent).map((a) => a.ms));
  const incongruentMs = mean(ok.filter((a) => !a.congruent).map((a) => a.ms));
  const accuracy = answers.length ? Math.round((ok.length / answers.length) * 100) : 0;
  const t = trials[i];
  const inkOf = (k: ColorKey) => COLORS.find((c) => c.key === k)!.ink;

  return (
    <div>
      <div
        className={`flex min-h-[220px] flex-col items-center justify-center rounded-3xl bg-[#0E141A] px-6 text-center shadow-lg ring-4 transition ${flash === "ok" ? "ring-[#27AE60]" : flash === "bad" ? "ring-[#E74C3C]" : "ring-transparent"}`}
        aria-live="polite"
      >
        {phase === "idle" && (
          <>
            <p className="max-w-md text-base text-white/85">
              {intro[0]}<strong className="text-white">{intro[1]}</strong>{intro[2]}
            </p>
            <button type="button" onClick={start} className="btn-gradient mt-6 rounded-full px-8 py-3 text-lg font-bold text-white shadow-xl">
              {tx.start}
            </button>
          </>
        )}
        {phase === "run" && t && (
          <>
            {/* 8+ букв («COTSCHEN», rm) в text-6xl не влезают в экран 360 px */}
            <span className={`select-none font-extrabold uppercase tracking-wide sm:text-7xl ${colors.find((c) => c.key === t.word)!.label.length > 7 ? "text-5xl" : "text-6xl"}`} style={{ color: inkOf(t.ink) }}>
              {colors.find((c) => c.key === t.word)!.label}
            </span>
            <span className="mt-4 text-sm tabular-nums text-white/60">
              {i + 1} / {trials.length}
            </span>
          </>
        )}
        {phase === "done" && (
          <div className="w-full max-w-md text-white">
            <p className="text-sm uppercase tracking-wide text-white/60">{tx.effect}</p>
            <p className="mt-1 text-5xl font-extrabold tabular-nums">{incongruentMs - congruentMs} {tx.ms}</p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
              <div><p className="text-white/60">{tx.matching}</p><p className="text-lg font-bold tabular-nums">{congruentMs} {tx.ms}</p></div>
              <div><p className="text-white/60">{tx.mismatched}</p><p className="text-lg font-bold tabular-nums">{incongruentMs} {tx.ms}</p></div>
              <div><p className="text-white/60">{tx.accuracy}</p><p className="text-lg font-bold tabular-nums">{accuracy}%</p></div>
            </div>
            <button type="button" onClick={start} className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[var(--color-text)]">
              {tx.again}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {colors.map((c) => (
          <button
            key={c.key}
            type="button"
            disabled={phase !== "run"}
            onPointerDown={(e) => { e.preventDefault(); answer(c.key); }}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); answer(c.key); } }}
            className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-4 py-4 text-base font-semibold text-[var(--color-text)] shadow-sm transition touch-manipulation select-none enabled:hover:-translate-y-0.5 disabled:opacity-50"
          >
            <span className="h-4 w-4 rounded-full" style={{ background: c.ink }} aria-hidden="true" />
            {c.label}
            <kbd className="ms-1 hidden rounded border border-[var(--color-border)] px-1.5 text-xs text-[var(--color-muted)] sm:inline">{c.hotkey.toUpperCase()}</kbd>
          </button>
        ))}
      </div>
      {phase === "done" && (
        <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
          {tx.explain}
          {best !== null && <> {tx.smallest} <strong className="text-[var(--color-text)]">{best} {tx.ms}</strong>.</>}
        </p>
      )}
    </div>
  );
}
