"use client";

// Таймер помидоро для статьи /learn/pomodoro-technique (ядро — docs/growth/seo/pages/learn/
// pomodoro-technique.md в репо приложения): 25/5, длинный перерыв после 4 помидоров, свои
// длительности, звук, время во вкладке, счётчик помидоров за день.
//
// Время считаем от момента окончания (endAt), а не тиками: фоновая вкладка троттлит таймеры,
// и счёт тиками отставал бы. Настройки и счётчик — только в localStorage, без сервера.

import { pluralLv } from "@/lib/plural-lv";
import { pluralLt } from "@/lib/plural-lt";
import { pluralSl } from "@/lib/plural-sl";
import { countRo } from "@/lib/plural-ro";
import { countAr } from "@/lib/plural-ar";
import { pluralCs } from "@/lib/plural-cs";
import { pluralRu } from "@/lib/plural-ru";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type Phase = "focus" | "short" | "long";

interface Settings {
  focus: number;
  short: number;
  long: number;
  longEvery: number;
  sound: boolean;
}

const DEFAULTS: Settings = { focus: 25, short: 5, long: 15, longEvery: 4, sound: true };
const SETTINGS_KEY = "brainura.pomodoro.settings";
const DAY_KEY = "brainura.pomodoro.day";

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
interface Strings {
  phase: Record<Phase, string>;
  /** Короткая подпись фазы в заголовке вкладки. */
  tab: Record<Phase, string>;
  start: string;
  pause: string;
  resume: string;
  reset: string;
  skip: string;
  settings: string;
  done: string;
  focusMin: string;
  shortMin: string;
  longMin: string;
  longEvery: string;
  sound: string;
  restore: string;
  today: (n: number) => string;
  cycle: (i: number, n: number) => string;
  ended: Record<Phase, string>;
  note: string;
}

const EN: Strings = {
  phase: { focus: "Focus", short: "Short break", long: "Long break" },
  tab: { focus: "Focus", short: "Break", long: "Long break" },
  start: "Start",
  pause: "Pause",
  resume: "Resume",
  reset: "Reset",
  skip: "Skip",
  settings: "Settings",
  done: "Done",
  focusMin: "Focus, minutes",
  shortMin: "Short break, minutes",
  longMin: "Long break, minutes",
  longEvery: "Long break after",
  sound: "Sound at the end",
  restore: "Back to 25 / 5 / 15",
  today: (n) => (n === 1 ? "1 pomodoro today" : `${n} pomodoros today`),
  cycle: (i, n) => `Pomodoro ${i} of ${n}`,
  ended: {
    focus: "Pomodoro done. Time for a break.",
    short: "Break over. Ready for the next pomodoro?",
    long: "Long break over. Start a new round when you are ready.",
  },
  note: "Works offline in this tab, no sign-up. Settings and today’s count stay in your browser only.",
};

const RU: Strings = {
  phase: { focus: "Работа", short: "Короткий перерыв", long: "Длинный перерыв" },
  tab: { focus: "Работа", short: "Перерыв", long: "Длинный перерыв" },
  start: "Старт",
  pause: "Пауза",
  resume: "Продолжить",
  reset: "Сбросить",
  skip: "Пропустить",
  settings: "Настройки",
  done: "Готово",
  focusMin: "Работа, минут",
  shortMin: "Короткий перерыв, минут",
  longMin: "Длинный перерыв, минут",
  longEvery: "Длинный перерыв после",
  sound: "Звук в конце",
  restore: "Вернуть 25 / 5 / 15",
  today: (n) => `Помидоров сегодня: ${n}`,
  cycle: (i, n) => `Помидор ${i} из ${n}`,
  ended: {
    focus: "Помидор закончен. Время перерыва.",
    short: "Перерыв закончился. Готовы к следующему помидору?",
    long: "Длинный перерыв закончился. Начните новый круг, когда будете готовы.",
  },
  note: "Работает в этой вкладке без регистрации. Настройки и счётчик за день хранятся только в вашем браузере.",
};

const UK: Strings = {
  phase: { focus: "Робота", short: "Коротка перерва", long: "Довга перерва" },
  tab: { focus: "Робота", short: "Перерва", long: "Довга перерва" },
  start: "Старт",
  pause: "Пауза",
  resume: "Продовжити",
  reset: "Скинути",
  skip: "Пропустити",
  settings: "Налаштування",
  done: "Готово",
  focusMin: "Робота, хвилин",
  shortMin: "Коротка перерва, хвилин",
  longMin: "Довга перерва, хвилин",
  longEvery: "Довга перерва після",
  sound: "Звук наприкінці",
  restore: "Повернути 25 / 5 / 15",
  today: (n) => `Помідорів сьогодні: ${n}`,
  cycle: (i, n) => `Помідор ${i} з ${n}`,
  ended: {
    focus: "Помідор завершено. Час перерви.",
    short: "Перерва закінчилася. Готові до наступного помідора?",
    long: "Довга перерва закінчилася. Почніть нове коло, коли будете готові.",
  },
  note: "Працює в цій вкладці без реєстрації. Налаштування й лічильник за день зберігаються лише у вашому браузері.",
};

const DE: Strings = {
  phase: { focus: "Fokus", short: "Kurze Pause", long: "Lange Pause" },
  tab: { focus: "Fokus", short: "Pause", long: "Lange Pause" },
  start: "Start",
  pause: "Pause",
  resume: "Fortsetzen",
  reset: "Zurücksetzen",
  skip: "Überspringen",
  settings: "Einstellungen",
  done: "Fertig",
  focusMin: "Fokus, Minuten",
  shortMin: "Kurze Pause, Minuten",
  longMin: "Lange Pause, Minuten",
  longEvery: "Lange Pause nach",
  sound: "Ton am Ende",
  restore: "Zurück zu 25 / 5 / 15",
  today: (n) => (n === 1 ? "1 Pomodoro heute" : `${n} Pomodoros heute`),
  cycle: (i, n) => `Pomodoro ${i} von ${n}`,
  ended: {
    focus: "Pomodoro geschafft. Zeit für eine Pause.",
    short: "Pause vorbei. Bereit für den nächsten Pomodoro?",
    long: "Lange Pause vorbei. Starten Sie eine neue Runde, wenn Sie so weit sind.",
  },
  note: "Funktioniert offline in diesem Tab, ohne Anmeldung. Einstellungen und der heutige Zähler bleiben nur in Ihrem Browser.",
};

const ES: Strings = {
  phase: { focus: "Concentración", short: "Descanso corto", long: "Descanso largo" },
  tab: { focus: "Pomodoro", short: "Descanso", long: "Descanso largo" },
  start: "Empezar",
  pause: "Pausa",
  resume: "Continuar",
  reset: "Reiniciar",
  skip: "Saltar",
  settings: "Ajustes",
  done: "Listo",
  focusMin: "Concentración, minutos",
  shortMin: "Descanso corto, minutos",
  longMin: "Descanso largo, minutos",
  longEvery: "Descanso largo cada",
  sound: "Sonido al terminar",
  restore: "Volver a 25 / 5 / 15",
  today: (n) => (n === 1 ? "1 pomodoro hoy" : `${n} pomodoros hoy`),
  cycle: (i, n) => `Pomodoro ${i} de ${n}`,
  ended: {
    focus: "Pomodoro terminado. Toca descansar.",
    short: "Se acabó el descanso. ¿Listo para el siguiente pomodoro?",
    long: "Se acabó el descanso largo. Empieza una nueva ronda cuando quieras.",
  },
  note: "Funciona sin conexión en esta pestaña y sin registro. Los ajustes y el contador de hoy se quedan solo en tu navegador.",
};

const PT: Strings = {
  phase: { focus: "Foco", short: "Pausa curta", long: "Pausa longa" },
  tab: { focus: "Pomodoro", short: "Pausa", long: "Pausa longa" },
  start: "Começar",
  pause: "Pausar",
  resume: "Continuar",
  reset: "Reiniciar",
  skip: "Pular",
  settings: "Ajustes",
  done: "Pronto",
  focusMin: "Foco, minutos",
  shortMin: "Pausa curta, minutos",
  longMin: "Pausa longa, minutos",
  longEvery: "Pausa longa a cada",
  sound: "Som ao terminar",
  restore: "Voltar para 25 / 5 / 15",
  today: (n) => (n === 1 ? "1 pomodoro hoje" : `${n} pomodoros hoje`),
  cycle: (i, n) => `Pomodoro ${i} de ${n}`,
  ended: {
    focus: "Pomodoro concluído. Hora da pausa.",
    short: "A pausa acabou. Vamos para o próximo pomodoro?",
    long: "A pausa longa acabou. Comece uma nova rodada quando quiser.",
  },
  note: "Funciona offline nesta aba e sem cadastro. Os ajustes e a contagem de hoje ficam só no seu navegador.",
};

const IT: Strings = {
  phase: { focus: "Concentrazione", short: "Pausa breve", long: "Pausa lunga" },
  tab: { focus: "Lavoro", short: "Pausa", long: "Pausa lunga" },
  start: "Inizia",
  pause: "Pausa",
  resume: "Riprendi",
  reset: "Azzera",
  skip: "Salta",
  settings: "Impostazioni",
  done: "Fatto",
  focusMin: "Lavoro, minuti",
  shortMin: "Pausa breve, minuti",
  longMin: "Pausa lunga, minuti",
  longEvery: "Pausa lunga dopo",
  sound: "Suono alla fine",
  restore: "Torna a 25 / 5 / 15",
  today: (n) => (n === 1 ? "1 pomodoro oggi" : `${n} pomodori oggi`),
  cycle: (i, n) => `Pomodoro ${i} di ${n}`,
  ended: {
    focus: "Pomodoro completato. È ora di una pausa.",
    short: "Pausa finita. Si riparte con il prossimo pomodoro?",
    long: "Pausa lunga finita. Inizia un nuovo giro quando vuoi.",
  },
  note: "Funziona offline in questa scheda, senza registrazione. Impostazioni e contatore di oggi restano solo nel tuo browser.",
};

const FR: Strings = {
  phase: { focus: "Concentration", short: "Pause courte", long: "Pause longue" },
  tab: { focus: "Travail", short: "Pause", long: "Pause longue" },
  start: "Démarrer",
  pause: "Pause",
  resume: "Reprendre",
  reset: "Réinitialiser",
  skip: "Passer",
  settings: "Réglages",
  done: "OK",
  focusMin: "Travail, minutes",
  shortMin: "Pause courte, minutes",
  longMin: "Pause longue, minutes",
  longEvery: "Pause longue après",
  sound: "Son à la fin",
  restore: "Revenir à 25 / 5 / 15",
  today: (n) => (n <= 1 ? `${n} pomodoro aujourd'hui` : `${n} pomodoros aujourd'hui`),
  cycle: (i, n) => `Pomodoro ${i} sur ${n}`,
  ended: {
    focus: "Pomodoro terminé. C'est l'heure de la pause.",
    short: "Fin de la pause. On repart pour le pomodoro suivant ?",
    long: "Fin de la pause longue. Lancez un nouveau cycle quand vous voulez.",
  },
  note: "Fonctionne hors ligne dans cet onglet, sans inscription. Les réglages et le compteur du jour restent uniquement dans votre navigateur.",
};

const PL: Strings = {
  phase: { focus: "Skupienie", short: "Krótka przerwa", long: "Długa przerwa" },
  tab: { focus: "Praca", short: "Przerwa", long: "Długa przerwa" },
  start: "Start",
  pause: "Pauza",
  resume: "Wznów",
  reset: "Resetuj",
  skip: "Pomiń",
  settings: "Ustawienia",
  done: "Gotowe",
  focusMin: "Praca, minuty",
  shortMin: "Krótka przerwa, minuty",
  longMin: "Długa przerwa, minuty",
  longEvery: "Długa przerwa po",
  sound: "Dźwięk na koniec",
  restore: "Przywróć 25 / 5 / 15",
  today: (n) => `${n} pomodoro dzisiaj`,
  cycle: (i, n) => `Pomodoro ${i} z ${n}`,
  ended: {
    focus: "Pomodoro skończone. Czas na przerwę.",
    short: "Koniec przerwy. Lecimy z kolejnym pomodoro?",
    long: "Koniec długiej przerwy. Zacznij nową rundę, kiedy chcesz.",
  },
  note: "Działa offline w tej karcie, bez rejestracji. Ustawienia i dzisiejszy licznik zostają tylko w twojej przeglądarce.",
};

const NL: Strings = {
  phase: { focus: "Focus", short: "Korte pauze", long: "Lange pauze" },
  tab: { focus: "Werk", short: "Pauze", long: "Lange pauze" },
  start: "Start",
  pause: "Pauze",
  resume: "Hervatten",
  reset: "Resetten",
  skip: "Overslaan",
  settings: "Instellingen",
  done: "Klaar",
  focusMin: "Werk, minuten",
  shortMin: "Korte pauze, minuten",
  longMin: "Lange pauze, minuten",
  longEvery: "Lange pauze na",
  sound: "Geluid aan het eind",
  restore: "Terug naar 25 / 5 / 15",
  today: (n) => `${n} ${n === 1 ? "pomodoro" : "pomodoro's"} vandaag`,
  cycle: (i, n) => `Pomodoro ${i} van ${n}`,
  ended: {
    focus: "Pomodoro klaar. Tijd voor een pauze.",
    short: "Pauze voorbij. Door met de volgende pomodoro?",
    long: "Lange pauze voorbij. Begin een nieuwe ronde wanneer je wilt.",
  },
  note: "Werkt offline in dit tabblad, zonder registratie. Instellingen en de teller van vandaag blijven alleen in je browser.",
};

const JA: Strings = {
  phase: { focus: "集中", short: "短い休憩", long: "長い休憩" },
  tab: { focus: "作業", short: "休憩", long: "長い休憩" },
  start: "スタート",
  pause: "一時停止",
  resume: "再開",
  reset: "リセット",
  skip: "スキップ",
  settings: "設定",
  done: "完了",
  focusMin: "作業（分）",
  shortMin: "短い休憩（分）",
  longMin: "長い休憩（分）",
  longEvery: "長い休憩までのポモドーロ数",
  sound: "終了時に音を鳴らす",
  restore: "25 / 5 / 15 に戻す",
  today: (n) => `今日のポモドーロ：${n}回`,
  cycle: (i, n) => `ポモドーロ ${i} / ${n}`,
  ended: {
    focus: "ポモドーロ終了。休憩しましょう。",
    short: "休憩終了。次のポモドーロを始めますか？",
    long: "長い休憩が終わりました。好きなときに次のセットを始めてください。",
  },
  note: "このタブの中でオフラインでも動き、登録は不要です。設定と今日の回数は、お使いのブラウザにだけ保存されます。",
};

const TR: Strings = {
  phase: { focus: "Odak", short: "Kısa mola", long: "Uzun mola" },
  tab: { focus: "Çalışma", short: "Mola", long: "Uzun mola" },
  start: "Başla",
  pause: "Duraklat",
  resume: "Devam et",
  reset: "Sıfırla",
  skip: "Atla",
  settings: "Ayarlar",
  done: "Tamam",
  focusMin: "Çalışma, dakika",
  shortMin: "Kısa mola, dakika",
  longMin: "Uzun mola, dakika",
  longEvery: "Uzun mola, şu kadar pomodorodan sonra",
  sound: "Bitişte ses",
  restore: "25 / 5 / 15'e dön",
  today: (n) => `Bugün ${n} pomodoro`,
  cycle: (i, n) => `Pomodoro ${i} / ${n}`,
  ended: {
    focus: "Pomodoro bitti. Mola zamanı.",
    short: "Mola bitti. Sıradaki pomodoroya geçelim mi?",
    long: "Uzun mola bitti. Yeni bir turu istediğin zaman başlat.",
  },
  note: "Bu sekmede çevrimdışı da çalışır, kayıt gerekmez. Ayarlar ve bugünkü sayaç yalnızca tarayıcında kalır.",
};

const CS: Strings = {
  phase: { focus: "Soustředění", short: "Krátká pauza", long: "Dlouhá pauza" },
  tab: { focus: "Práce", short: "Pauza", long: "Dlouhá pauza" },
  start: "Start",
  pause: "Pauza",
  resume: "Pokračovat",
  reset: "Resetovat",
  skip: "Přeskočit",
  settings: "Nastavení",
  done: "Hotovo",
  focusMin: "Práce, minuty",
  shortMin: "Krátká pauza, minuty",
  longMin: "Dlouhá pauza, minuty",
  longEvery: "Dlouhá pauza po",
  sound: "Zvuk na konci",
  restore: "Zpět na 25 / 5 / 15",
  today: (n) => `Dnes ${n} ${pluralCs(n, "pomodoro", "pomodora", "pomodor")}`,
  cycle: (i, n) => `Pomodoro ${i} z ${n}`,
  ended: {
    focus: "Pomodoro hotovo. Čas na pauzu.",
    short: "Pauza skončila. Pustíte se do dalšího pomodora?",
    long: "Dlouhá pauza skončila. Novou sadu začněte, kdy budete chtít.",
  },
  note: "Funguje v této záložce i offline, bez registrace. Nastavení a dnešní počítadlo zůstávají jen ve vašem prohlížeči.",
};

const SV: Strings = {
  phase: { focus: "Fokus", short: "Kort paus", long: "Lång paus" },
  tab: { focus: "Arbete", short: "Paus", long: "Lång paus" },
  start: "Start",
  pause: "Paus",
  resume: "Fortsätt",
  reset: "Återställ",
  skip: "Hoppa över",
  settings: "Inställningar",
  done: "Klar",
  focusMin: "Arbete, minuter",
  shortMin: "Kort paus, minuter",
  longMin: "Lång paus, minuter",
  longEvery: "Lång paus efter",
  sound: "Ljud vid slutet",
  restore: "Tillbaka till 25 / 5 / 15",
  today: (n) => `${n} ${n === 1 ? "pomodoro" : "pomodoros"} i dag`,
  cycle: (i, n) => `Pomodoro ${i} av ${n}`,
  ended: {
    focus: "Pomodoro klar. Dags för paus.",
    short: "Pausen är slut. Kör vi nästa pomodoro?",
    long: "Den långa pausen är slut. Starta en ny omgång när du vill.",
  },
  note: "Fungerar offline i den här fliken, utan registrering. Inställningarna och dagens räknare stannar i din webbläsare.",
};

const RO: Strings = {
  phase: { focus: "Concentrare", short: "Pauză scurtă", long: "Pauză lungă" },
  tab: { focus: "Lucru", short: "Pauză", long: "Pauză lungă" },
  start: "Start",
  pause: "Pauză",
  resume: "Continuați",
  reset: "Resetați",
  skip: "Săriți",
  settings: "Setări",
  done: "Gata",
  focusMin: "Lucru, minute",
  shortMin: "Pauză scurtă, minute",
  longMin: "Pauză lungă, minute",
  longEvery: "Pauză lungă după",
  sound: "Sunet la final",
  restore: "Înapoi la 25 / 5 / 15",
  today: (n) => `${countRo(n, "pomodoro", "pomodoro")} azi`,
  cycle: (i, n) => `Pomodoro ${i} din ${n}`,
  ended: {
    focus: "Pomodoro încheiat. E timpul pentru o pauză.",
    short: "Pauza s-a terminat. Treceți la următorul pomodoro?",
    long: "Pauza lungă s-a terminat. Începeți o nouă rundă când doriți.",
  },
  note: "Funcționează offline în această filă, fără înregistrare. Setările și contorul de azi rămân doar în browserul dumneavoastră.",
};

const HU: Strings = {
  phase: { focus: "Fókusz", short: "Rövid szünet", long: "Hosszú szünet" },
  tab: { focus: "Munka", short: "Szünet", long: "Hosszú szünet" },
  start: "Indítás",
  pause: "Szünet",
  resume: "Folytatás",
  reset: "Visszaállítás",
  skip: "Kihagyás",
  settings: "Beállítások",
  done: "Kész",
  focusMin: "Munka, perc",
  shortMin: "Rövid szünet, perc",
  longMin: "Hosszú szünet, perc",
  longEvery: "Hosszú szünet ennyi után:",
  sound: "Hang a végén",
  restore: "Vissza: 25 / 5 / 15",
  today: (n) => `${n} pomodoro ma`,
  cycle: (i, n) => `${i}. pomodoro / ${n}`,
  ended: {
    focus: "A pomodoro véget ért. Ideje szünetet tartani.",
    short: "Vége a szünetnek. Jöhet a következő pomodoro?",
    long: "Vége a hosszú szünetnek. Kezdjen új kört, amikor készen áll.",
  },
  note: "Ebben a lapon internet nélkül is működik, regisztráció nélkül. A beállítások és a mai számláló csak az Ön böngészőjében maradnak.",
};

const EL: Strings = {
  phase: { focus: "Συγκέντρωση", short: "Μικρό διάλειμμα", long: "Μεγάλο διάλειμμα" },
  tab: { focus: "Δουλειά", short: "Διάλειμμα", long: "Μεγάλο διάλειμμα" },
  start: "Έναρξη",
  pause: "Παύση",
  resume: "Συνέχεια",
  reset: "Επαναφορά",
  skip: "Παράλειψη",
  settings: "Ρυθμίσεις",
  done: "Τέλος",
  focusMin: "Δουλειά, λεπτά",
  shortMin: "Μικρό διάλειμμα, λεπτά",
  longMin: "Μεγάλο διάλειμμα, λεπτά",
  longEvery: "Μεγάλο διάλειμμα μετά από:",
  sound: "Ήχος στο τέλος",
  restore: "Επαναφορά: 25 / 5 / 15",
  today: (n) => `${n} pomodoro σήμερα`,
  cycle: (i, n) => `Pomodoro ${i} από ${n}`,
  ended: {
    focus: "Το pomodoro τελείωσε. Ώρα για διάλειμμα.",
    short: "Το διάλειμμα τελείωσε. Πάμε για το επόμενο pomodoro;",
    long: "Το μεγάλο διάλειμμα τελείωσε. Ξεκινήστε νέο κύκλο όποτε είστε έτοιμοι.",
  },
  note: "Λειτουργεί σε αυτή την καρτέλα και χωρίς ίντερνετ, χωρίς εγγραφή. Οι ρυθμίσεις και ο σημερινός μετρητής μένουν μόνο στον browser σας.",
};

const ID: Strings = {
  phase: { focus: "Fokus", short: "Istirahat pendek", long: "Istirahat panjang" },
  tab: { focus: "Kerja", short: "Istirahat", long: "Istirahat panjang" },
  start: "Mulai",
  pause: "Jeda",
  resume: "Lanjut",
  reset: "Atur ulang",
  skip: "Lewati",
  settings: "Pengaturan",
  done: "Selesai",
  focusMin: "Kerja, menit",
  shortMin: "Istirahat pendek, menit",
  longMin: "Istirahat panjang, menit",
  longEvery: "Istirahat panjang setelah:",
  sound: "Bunyi di akhir",
  restore: "Kembalikan: 25 / 5 / 15",
  today: (n) => `${n} pomodoro hari ini`,
  cycle: (i, n) => `Pomodoro ${i} dari ${n}`,
  ended: {
    focus: "Pomodoro selesai. Saatnya istirahat.",
    short: "Istirahat selesai. Lanjut ke pomodoro berikutnya?",
    long: "Istirahat panjang selesai. Mulai siklus baru kapan pun Anda siap.",
  },
  note: "Berjalan di tab ini, juga tanpa internet dan tanpa pendaftaran. Pengaturan dan hitungan hari ini hanya tersimpan di browser Anda.",
};

const VI: Strings = {
  phase: { focus: "Tập trung", short: "Nghỉ ngắn", long: "Nghỉ dài" },
  tab: { focus: "Làm việc", short: "Nghỉ", long: "Nghỉ dài" },
  start: "Bắt đầu",
  pause: "Tạm dừng",
  resume: "Tiếp tục",
  reset: "Đặt lại",
  skip: "Bỏ qua",
  settings: "Cài đặt",
  done: "Xong",
  focusMin: "Làm việc, phút",
  shortMin: "Nghỉ ngắn, phút",
  longMin: "Nghỉ dài, phút",
  longEvery: "Nghỉ dài sau:",
  sound: "Âm báo khi hết giờ",
  restore: "Khôi phục: 25 / 5 / 15",
  today: (n) => `${n} pomodoro hôm nay`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Hết một pomodoro. Đến giờ nghỉ.",
    short: "Hết giờ nghỉ. Sang pomodoro tiếp theo nhé?",
    long: "Hết giờ nghỉ dài. Bắt đầu vòng mới khi bạn sẵn sàng.",
  },
  note: "Chạy trong tab này, kể cả khi không có mạng và không cần đăng ký. Cài đặt và số pomodoro hôm nay chỉ được lưu trong trình duyệt của bạn.",
};

const DA: Strings = {
  phase: { focus: "Fokus", short: "Kort pause", long: "Lang pause" },
  tab: { focus: "Arbejde", short: "Pause", long: "Lang pause" },
  start: "Start",
  pause: "Pause",
  resume: "Fortsæt",
  reset: "Nulstil",
  skip: "Spring over",
  settings: "Indstillinger",
  done: "Færdig",
  focusMin: "Arbejde, minutter",
  shortMin: "Kort pause, minutter",
  longMin: "Lang pause, minutter",
  longEvery: "Lang pause efter",
  sound: "Lyd ved slut",
  restore: "Tilbage til 25 / 5 / 15",
  today: (n) => `${n} ${n === 1 ? "pomodoro" : "pomodoroer"} i dag`,
  cycle: (i, n) => `Pomodoro ${i} af ${n}`,
  ended: {
    focus: "Pomodoro færdig. Tid til en pause.",
    short: "Pausen er slut. Skal vi tage den næste pomodoro?",
    long: "Den lange pause er slut. Start en ny runde, når du er klar.",
  },
  note: "Virker offline i denne fane, uden tilmelding. Indstillingerne og dagens tæller bliver i din browser.",
};

const NB: Strings = {
  phase: { focus: "Fokus", short: "Kort pause", long: "Lang pause" },
  tab: { focus: "Arbeid", short: "Pause", long: "Lang pause" },
  start: "Start",
  pause: "Pause",
  resume: "Fortsett",
  reset: "Nullstill",
  skip: "Hopp over",
  settings: "Innstillinger",
  done: "Ferdig",
  focusMin: "Arbeid, minutter",
  shortMin: "Kort pause, minutter",
  longMin: "Lang pause, minutter",
  longEvery: "Lang pause etter",
  sound: "Lyd ved slutt",
  restore: "Tilbake til 25 / 5 / 15",
  today: (n) => `${n} ${n === 1 ? "pomodoro" : "pomodoroer"} i dag`,
  cycle: (i, n) => `Pomodoro ${i} av ${n}`,
  ended: {
    focus: "Pomodoroen er ferdig. Tid for en pause.",
    short: "Pausen er over. Skal vi ta neste pomodoro?",
    long: "Den lange pausen er over. Start en ny runde når du er klar.",
  },
  note: "Virker uten nett i denne fanen, uten registrering. Innstillingene og dagens teller blir i nettleseren din.",
};

const FI: Strings = {
  phase: { focus: "Keskittyminen", short: "Lyhyt tauko", long: "Pitkä tauko" },
  tab: { focus: "Työ", short: "Tauko", long: "Pitkä tauko" },
  start: "Aloita",
  pause: "Tauko",
  resume: "Jatka",
  reset: "Nollaa",
  skip: "Ohita",
  settings: "Asetukset",
  done: "Valmis",
  focusMin: "Työ, minuuttia",
  shortMin: "Lyhyt tauko, minuuttia",
  longMin: "Pitkä tauko, minuuttia",
  longEvery: "Pitkä tauko joka",
  sound: "Äänimerkki lopussa",
  restore: "Palauta 25 / 5 / 15",
  today: (n) => `${n} ${n === 1 ? "pomodoro" : "pomodoroa"} tänään`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro on valmis. Pidä tauko.",
    short: "Tauko on ohi. Aloitetaanko seuraava pomodoro?",
    long: "Pitkä tauko on ohi. Aloita uusi kierros, kun olet valmis.",
  },
  note: "Toimii tässä välilehdessä ilman verkkoyhteyttä ja rekisteröitymistä. Asetukset ja päivän laskuri jäävät selaimeesi.",
};

const SK: Strings = {
  phase: { focus: "Sústredenie", short: "Krátka prestávka", long: "Dlhá prestávka" },
  tab: { focus: "Práca", short: "Prestávka", long: "Dlhá prestávka" },
  start: "Štart",
  pause: "Pauza",
  resume: "Pokračovať",
  reset: "Resetovať",
  skip: "Preskočiť",
  settings: "Nastavenia",
  done: "Hotovo",
  focusMin: "Práca, minúty",
  shortMin: "Krátka prestávka, minúty",
  longMin: "Dlhá prestávka, minúty",
  longEvery: "Dlhá prestávka po",
  sound: "Zvuk na konci",
  restore: "Späť na 25 / 5 / 15",
  today: (n) => `Dnes ${n} ${pluralCs(n, "pomodoro", "pomodorá", "pomodor")}`,
  cycle: (i, n) => `Pomodoro ${i} z ${n}`,
  ended: {
    focus: "Pomodoro hotové. Čas na prestávku.",
    short: "Prestávka skončila. Pustíte sa do ďalšieho pomodora?",
    long: "Dlhá prestávka skončila. Novú sériu začnite, kedy budete chcieť.",
  },
  note: "Funguje v tejto karte aj offline, bez registrácie. Nastavenia a dnešné počítadlo zostávajú len vo vašom prehliadači.",
};

const HR: Strings = {
  phase: { focus: "Fokus", short: "Kratka pauza", long: "Duga pauza" },
  tab: { focus: "Rad", short: "Pauza", long: "Duga pauza" },
  start: "Start",
  pause: "Pauza",
  resume: "Nastavi",
  reset: "Poništi",
  skip: "Preskoči",
  settings: "Postavke",
  done: "Gotovo",
  focusMin: "Rad, minute",
  shortMin: "Kratka pauza, minute",
  longMin: "Duga pauza, minute",
  longEvery: "Duga pauza nakon",
  sound: "Zvuk na kraju",
  restore: "Natrag na 25 / 5 / 15",
  today: (n) => `Danas ${n} ${pluralRu(n, "pomodoro", "pomodora", "pomodora")}`,
  cycle: (i, n) => `Pomodoro ${i} od ${n}`,
  ended: {
    focus: "Pomodoro gotov. Vrijeme je za pauzu.",
    short: "Pauza je završila. Idemo na sljedeći pomodoro?",
    long: "Duga pauza je završila. Novu seriju započnite kad želite.",
  },
  note: "Radi u ovoj kartici i bez interneta, bez registracije. Postavke i današnji brojač ostaju samo u vašem pregledniku.",
};
const BG: Strings = {
  phase: { focus: "Фокус", short: "Кратка почивка", long: "Дълга почивка" },
  tab: { focus: "Работа", short: "Почивка", long: "Дълга почивка" },
  start: "Старт",
  pause: "Пауза",
  resume: "Продължи",
  reset: "Нулирай",
  skip: "Пропусни",
  settings: "Настройки",
  done: "Готово",
  focusMin: "Работа, минути",
  shortMin: "Кратка почивка, минути",
  longMin: "Дълга почивка, минути",
  longEvery: "Дълга почивка след",
  sound: "Звук накрая",
  restore: "Обратно на 25 / 5 / 15",
  today: (n) => `Днес ${n} ${n === 1 ? "помодоро" : "помодори"}`,
  cycle: (i, n) => `Помодоро ${i} от ${n}`,
  ended: {
    focus: "Помодорото приключи. Време е за почивка.",
    short: "Почивката свърши. Започваме ли следващото помодоро?",
    long: "Дългата почивка свърши. Нова серия започнете, когато пожелаете.",
  },
  note: "Работи в този раздел и без интернет, без регистрация. Настройките и днешният брояч остават само във вашия браузър.",
};
const MK: Strings = {
  phase: { focus: "Фокус", short: "Кратка пауза", long: "Долга пауза" },
  tab: { focus: "Работа", short: "Пауза", long: "Долга пауза" },
  start: "Почни",
  pause: "Пауза",
  resume: "Продолжи",
  reset: "Ресетирај",
  skip: "Прескокни",
  settings: "Поставки",
  done: "Готово",
  focusMin: "Работа, минути",
  shortMin: "Кратка пауза, минути",
  longMin: "Долга пауза, минути",
  longEvery: "Долга пауза по",
  sound: "Звук на крајот",
  restore: "Врати на 25 / 5 / 15",
  today: (n) => `Помодоро денес: ${n}`,
  cycle: (i, n) => `Помодоро ${i} од ${n}`,
  ended: {
    focus: "Помодорото заврши. Време е за пауза.",
    short: "Паузата заврши. Да почнеме ли со следното помодоро?",
    long: "Долгата пауза заврши. Нова серија почнете кога ќе посакате.",
  },
  note: "Работи во ова јазиче и без интернет, без регистрација. Поставките и денешниот бројач остануваат само во вашиот прелистувач.",
};

const TG: Strings = {
  phase: { focus: "Тамаркуз", short: "Танаффуси кӯтоҳ", long: "Танаффуси дароз" },
  tab: { focus: "Кор", short: "Танаффус", long: "Танаффуси дароз" },
  start: "Оғоз",
  pause: "Таваққуф",
  resume: "Идома додан",
  reset: "Аз нав",
  skip: "Гузаштан",
  settings: "Танзимот",
  done: "Тайёр",
  focusMin: "Кор, дақиқа",
  shortMin: "Танаффуси кӯтоҳ, дақиқа",
  longMin: "Танаффуси дароз, дақиқа",
  longEvery: "Танаффуси дароз пас аз",
  sound: "Садо дар охир",
  restore: "Бозгашт ба 25 / 5 / 15",
  today: (n) => `Имрӯз ${n} помодоро`,
  cycle: (i, n) => `Помодоро ${i} аз ${n}`,
  ended: {
    focus: "Помодоро тамом шуд. Вақти танаффус аст.",
    short: "Танаффус тамом шуд. Помодорои навбатиро оғоз мекунем?",
    long: "Танаффуси дароз тамом шуд. Силсилаи навро ҳар вақте ки хоҳед, оғоз кунед.",
  },
  note: "Дар ин варақа бе интернет ва бе бақайдгирӣ кор мекунад. Танзимот ва ҳисобкунаки имрӯза танҳо дар браузери шумо мемонанд.",
};
const SR: Strings = {
  phase: { focus: "Фокус", short: "Кратка пауза", long: "Дуга пауза" },
  tab: { focus: "Рад", short: "Пауза", long: "Дуга пауза" },
  start: "Старт",
  pause: "Пауза",
  resume: "Настави",
  reset: "Поништи",
  skip: "Прескочи",
  settings: "Подешавања",
  done: "Готово",
  focusMin: "Рад, минута",
  shortMin: "Кратка пауза, минута",
  longMin: "Дуга пауза, минута",
  longEvery: "Дуга пауза после",
  sound: "Звук на крају",
  restore: "Назад на 25 / 5 / 15",
  today: (n) => `Данас ${n} ${pluralRu(n, "помодоро", "помодора", "помодора")}`,
  cycle: (i, n) => `Помодоро ${i} од ${n}`,
  ended: {
    focus: "Помодоро је готов. Време је за паузу.",
    short: "Пауза је прошла. Да кренемо у следећи помодоро?",
    long: "Дуга пауза је прошла. Нову серију почните кад пожелите.",
  },
  note: "Ради у овој картици и без интернета, без регистрације. Подешавања и данашњи бројач остају само у вашем прегледачу.",
};
const SL: Strings = {
  phase: { focus: "Fokus", short: "Kratek odmor", long: "Dolg odmor" },
  tab: { focus: "Delo", short: "Odmor", long: "Dolg odmor" },
  start: "Začni",
  pause: "Premor",
  resume: "Nadaljuj",
  reset: "Ponastavi",
  skip: "Preskoči",
  settings: "Nastavitve",
  done: "Končano",
  focusMin: "Delo, minute",
  shortMin: "Kratek odmor, minute",
  longMin: "Dolg odmor, minute",
  longEvery: "Dolg odmor po",
  sound: "Zvok ob koncu",
  restore: "Nazaj na 25 / 5 / 15",
  today: (n) => `Danes ${n} ${pluralSl(n, "pomodoro", "pomodora", "pomodori", "pomodorov")}`,
  cycle: (i, n) => `Pomodoro ${i} od ${n}`,
  ended: {
    focus: "Pomodoro je končan. Čas je za odmor.",
    short: "Odmor je mimo. Gremo na naslednji pomodoro?",
    long: "Dolg odmor je mimo. Novo serijo začni, ko želiš.",
  },
  note: "Deluje v tem zavihku tudi brez interneta, brez registracije. Nastavitve in današnji števec ostanejo samo v tvojem brskalniku.",
};
const LT: Strings = {
  phase: { focus: "Susikaupimas", short: "Trumpa pertrauka", long: "Ilga pertrauka" },
  tab: { focus: "Darbas", short: "Pertrauka", long: "Ilga pertrauka" },
  start: "Pradėti",
  pause: "Pauzė",
  resume: "Tęsti",
  reset: "Iš naujo",
  skip: "Praleisti",
  settings: "Nustatymai",
  done: "Baigta",
  focusMin: "Darbas, minutės",
  shortMin: "Trumpa pertrauka, minutės",
  longMin: "Ilga pertrauka, minutės",
  longEvery: "Ilga pertrauka po",
  sound: "Garsas pabaigoje",
  restore: "Grąžinti 25 / 5 / 15",
  today: (n) => `Šiandien pomodoro: ${n}`,
  cycle: (i, n) => `Pomodoro ${i} iš ${n}`,
  ended: {
    focus: "Pomodoro baigtas. Laikas pertraukai.",
    short: "Pertrauka baigėsi. Pradedame kitą pomodoro?",
    long: "Ilga pertrauka baigėsi. Naują seriją pradėkite, kai norėsite.",
  },
  note: "Veikia šiame skirtuke ir be interneto, be registracijos. Nustatymai ir šiandienos skaitiklis lieka tik jūsų naršyklėje.",
};
const LV: Strings = {
  phase: { focus: "Koncentrēšanās", short: "Īss pārtraukums", long: "Garš pārtraukums" },
  tab: { focus: "Darbs", short: "Pārtraukums", long: "Garš pārtraukums" },
  start: "Sākt",
  pause: "Pauze",
  resume: "Turpināt",
  reset: "No sākuma",
  skip: "Izlaist",
  settings: "Iestatījumi",
  done: "Gatavs",
  focusMin: "Darbs, minūtes",
  shortMin: "Īss pārtraukums, minūtes",
  longMin: "Garš pārtraukums, minūtes",
  longEvery: "Garš pārtraukums pēc",
  sound: "Skaņa beigās",
  restore: "Atjaunot 25 / 5 / 15",
  today: (n) => `Šodien pomodoro: ${n}`,
  cycle: (i, n) => `Pomodoro ${i} no ${n}`,
  ended: {
    focus: "Pomodoro beidzies. Laiks pārtraukumam.",
    short: "Pārtraukums beidzies. Sākam nākamo pomodoro?",
    long: "Garais pārtraukums beidzies. Jaunu sēriju sāciet, kad vēlaties.",
  },
  note: "Darbojas šajā cilnē arī bez interneta, bez reģistrācijas. Iestatījumi un šodienas skaitītājs paliek tikai jūsu pārlūkā.",
};
const ET: Strings = {
  phase: { focus: "Keskendumine", short: "Lühike paus", long: "Pikk paus" },
  tab: { focus: "Töö", short: "Paus", long: "Pikk paus" },
  start: "Alusta",
  pause: "Paus",
  resume: "Jätka",
  reset: "Algusest",
  skip: "Jäta vahele",
  settings: "Seaded",
  done: "Valmis",
  focusMin: "Töö, minutid",
  shortMin: "Lühike paus, minutid",
  longMin: "Pikk paus, minutid",
  longEvery: "Pikk paus pärast",
  sound: "Heli lõpus",
  restore: "Taasta 25 / 5 / 15",
  today: (n) => `Täna pomodorosid: ${n}`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro on läbi. Aeg pausiks.",
    short: "Paus on läbi. Alustame järgmist pomodorot?",
    long: "Pikk paus on läbi. Alusta uut seeriat, kui soovid.",
  },
  note: "Töötab selles vahekaardis ka ilma internetita ja registreerimiseta. Seaded ja tänane loendur jäävad ainult sinu brauserisse.",
};
const MS: Strings = {
  phase: { focus: "Fokus", short: "Rehat pendek", long: "Rehat panjang" },
  tab: { focus: "Kerja", short: "Rehat", long: "Rehat panjang" },
  start: "Mula",
  pause: "Jeda",
  resume: "Sambung",
  reset: "Mula semula",
  skip: "Langkau",
  settings: "Tetapan",
  done: "Siap",
  focusMin: "Kerja, minit",
  shortMin: "Rehat pendek, minit",
  longMin: "Rehat panjang, minit",
  longEvery: "Rehat panjang selepas",
  sound: "Bunyi di akhir",
  restore: "Pulihkan 25 / 5 / 15",
  today: (n) => `Pomodoro hari ini: ${n}`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro tamat. Masa untuk rehat.",
    short: "Rehat tamat. Mulakan pomodoro seterusnya?",
    long: "Rehat panjang tamat. Mulakan siri baharu jika anda mahu.",
  },
  note: "Berfungsi dalam tab ini walaupun tanpa internet dan tanpa pendaftaran. Tetapan dan kiraan hari ini kekal dalam pelayar anda sahaja.",
};
// العربية (05.12.2026): «بومودورو» كما في المقال (تقنية بومودورو)؛ العدد مع «جلسة» عبر countAr.
const AR: Strings = {
  phase: { focus: "تركيز", short: "استراحة قصيرة", long: "استراحة طويلة" },
  tab: { focus: "تركيز", short: "استراحة", long: "استراحة طويلة" },
  start: "ابدأ",
  pause: "إيقاف مؤقت",
  resume: "استئناف",
  reset: "إعادة ضبط",
  skip: "تخطَّ",
  settings: "الإعدادات",
  done: "تم",
  focusMin: "التركيز، بالدقائق",
  shortMin: "الاستراحة القصيرة، بالدقائق",
  longMin: "الاستراحة الطويلة، بالدقائق",
  longEvery: "استراحة طويلة بعد",
  sound: "صوت عند الانتهاء",
  restore: "العودة إلى 25 / 5 / 15",
  today: (n) => `اليوم: ${countAr(n, "جلسة بومودورو واحدة", "جلستا بومودورو", "جلسات بومودورو", "جلسة بومودورو")}`,
  cycle: (i, n) => `بومودورو ${i} من ${n}`,
  ended: {
    focus: "انتهت جلسة البومودورو. حان وقت الاستراحة.",
    short: "انتهت الاستراحة. هل أنت مستعد للبومودورو التالي؟",
    long: "انتهت الاستراحة الطويلة. ابدأ جولة جديدة متى شئت.",
  },
  note: "يعمل في هذه النافذة حتى دون إنترنت ودون تسجيل. تبقى الإعدادات وعدّاد اليوم في متصفحك فقط.",
};
const FIL: Strings = {
  phase: { focus: "Focus", short: "Maikling pahinga", long: "Mahabang pahinga" },
  tab: { focus: "Trabaho", short: "Pahinga", long: "Mahabang pahinga" },
  start: "Simulan",
  pause: "I-pause",
  resume: "Ituloy",
  reset: "I-reset",
  skip: "Laktawan",
  settings: "Mga setting",
  done: "Tapos",
  focusMin: "Trabaho, minuto",
  shortMin: "Maikling pahinga, minuto",
  longMin: "Mahabang pahinga, minuto",
  longEvery: "Mahabang pahinga pagkatapos ng",
  sound: "Tunog sa dulo",
  restore: "Ibalik ang 25 / 5 / 15",
  today: (n) => `Pomodoro ngayong araw: ${n}`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Tapos na ang pomodoro. Oras na para magpahinga.",
    short: "Tapos na ang pahinga. Simulan ang susunod na pomodoro?",
    long: "Tapos na ang mahabang pahinga. Magsimula ng bagong serye kung gusto mo.",
  },
  note: "Gumagana sa tab na ito kahit walang internet at walang sign-up. Ang mga setting at bilang ngayong araw ay nasa browser mo lang.",
};

const CA: Strings = {
  phase: { focus: "Concentració", short: "Pausa curta", long: "Pausa llarga" },
  tab: { focus: "Feina", short: "Pausa", long: "Pausa llarga" },
  start: "Comença",
  pause: "Pausa",
  resume: "Continua",
  reset: "Reinicia",
  skip: "Salta",
  settings: "Configuració",
  done: "Fet",
  focusMin: "Feina, minuts",
  shortMin: "Pausa curta, minuts",
  longMin: "Pausa llarga, minuts",
  longEvery: "Pausa llarga després de",
  sound: "So en acabar",
  restore: "Restaura 25 / 5 / 15",
  today: (n) => `Pomodoros avui: ${n}`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro acabat. És hora de fer una pausa.",
    short: "S'ha acabat la pausa. Comences el pomodoro següent?",
    long: "S'ha acabat la pausa llarga. Comença una sèrie nova si vols.",
  },
  note: "Funciona en aquesta pestanya fins i tot sense internet i sense registre. La configuració i el recompte d'avui es queden només al teu navegador.",
};

const HE: Strings = {
  phase: { focus: "ריכוז", short: "הפסקה קצרה", long: "הפסקה ארוכה" },
  tab: { focus: "עבודה", short: "הפסקה", long: "הפסקה ארוכה" },
  start: "התחלה",
  pause: "השהיה",
  resume: "המשך",
  reset: "איפוס",
  skip: "דילוג",
  settings: "הגדרות",
  done: "סיום",
  focusMin: "עבודה, דקות",
  shortMin: "הפסקה קצרה, דקות",
  longMin: "הפסקה ארוכה, דקות",
  longEvery: "הפסקה ארוכה אחרי",
  sound: "צליל בסיום",
  restore: "חזרה ל-25 / 5 / 15",
  today: (n) => `פומודורו היום: ${n}`,
  cycle: (i, n) => `פומודורו ${i}/${n}`,
  ended: {
    focus: "הפומודורו הסתיים. זמן להפסקה.",
    short: "ההפסקה נגמרה. להתחיל את הפומודורו הבא?",
    long: "ההפסקה הארוכה נגמרה. אפשר להתחיל סדרה חדשה.",
  },
  note: "עובד בלשונית הזו גם בלי אינטרנט ובלי הרשמה. ההגדרות והספירה של היום נשמרות רק בדפדפן שלך.",
};

const FA: Strings = {
  phase: { focus: "تمرکز", short: "استراحت کوتاه", long: "استراحت طولانی" },
  tab: { focus: "کار", short: "استراحت", long: "استراحت طولانی" },
  start: "شروع",
  pause: "توقف",
  resume: "ادامه",
  reset: "شروع دوباره",
  skip: "رد شدن",
  settings: "تنظیمات",
  done: "تمام",
  focusMin: "کار، دقیقه",
  shortMin: "استراحت کوتاه، دقیقه",
  longMin: "استراحت طولانی، دقیقه",
  longEvery: "استراحت طولانی بعد از",
  sound: "صدا در پایان",
  restore: "بازگشت به 25 / 5 / 15",
  today: (n) => `پومودوروهای امروز: ${n}`,
  cycle: (i, n) => `پومودورو ${i}/${n}`,
  ended: {
    focus: "پومودورو تمام شد. وقت استراحت است.",
    short: "استراحت تمام شد. پومودوروی بعدی را شروع کنیم؟",
    long: "استراحت طولانی تمام شد. اگر خواستید یک دور تازه شروع کنید.",
  },
  note: "در همین زبانه حتی بدون اینترنت و بدون ثبت‌نام کار می‌کند. تنظیمات و شمارش امروز فقط در مرورگر شما می‌ماند.",
};

const UR: Strings = {
  phase: { focus: "ارتکاز", short: "مختصر وقفہ", long: "لمبا وقفہ" },
  tab: { focus: "کام", short: "وقفہ", long: "لمبا وقفہ" },
  start: "شروع کریں",
  pause: "روکیں",
  resume: "جاری رکھیں",
  reset: "دوبارہ شروع",
  skip: "چھوڑیں",
  settings: "سیٹنگز",
  done: "مکمل",
  focusMin: "کام، منٹ",
  shortMin: "مختصر وقفہ، منٹ",
  longMin: "لمبا وقفہ، منٹ",
  longEvery: "لمبا وقفہ اتنے کے بعد",
  sound: "آخر میں آواز",
  restore: "25 / 5 / 15 پر واپس",
  today: (n) => `آج کے پومودورو: ${n}`,
  cycle: (i, n) => `پومودورو ${i}/${n}`,
  ended: {
    focus: "پومودورو مکمل۔ وقفے کا وقت ہے۔",
    short: "وقفہ ختم۔ اگلا پومودورو شروع کریں؟",
    long: "لمبا وقفہ ختم۔ چاہیں تو نیا دور شروع کریں۔",
  },
  note: "اسی ٹیب میں انٹرنیٹ اور رجسٹریشن کے بغیر بھی چلتا ہے۔ سیٹنگز اور آج کی گنتی صرف آپ کے براؤزر میں رہتی ہیں۔",
};

const HI: Strings = {
  phase: { focus: "एकाग्रता", short: "छोटा ब्रेक", long: "लंबा ब्रेक" },
  tab: { focus: "काम", short: "ब्रेक", long: "लंबा ब्रेक" },
  start: "शुरू करें",
  pause: "रोकें",
  resume: "जारी रखें",
  reset: "फिर से शुरू",
  skip: "छोड़ें",
  settings: "सेटिंग",
  done: "हो गया",
  focusMin: "काम, मिनट",
  shortMin: "छोटा ब्रेक, मिनट",
  longMin: "लंबा ब्रेक, मिनट",
  longEvery: "लंबा ब्रेक इतने के बाद",
  sound: "अंत में आवाज़",
  restore: "25 / 5 / 15 पर लौटें",
  today: (n) => `आज के पोमोडोरो: ${n}`,
  cycle: (i, n) => `पोमोडोरो ${i}/${n}`,
  ended: {
    focus: "पोमोडोरो पूरा। ब्रेक का समय।",
    short: "ब्रेक ख़त्म। अगला पोमोडोरो शुरू करें?",
    long: "लंबा ब्रेक ख़त्म। चाहें तो नया दौर शुरू करें।",
  },
  note: "इसी टैब में इंटरनेट और रजिस्ट्रेशन के बिना भी चलता है। सेटिंग और आज की गिनती सिर्फ़ आपके ब्राउज़र में रहती हैं।",
};

const MR: Strings = {
  phase: { focus: "एकाग्रता", short: "छोटा ब्रेक", long: "मोठा ब्रेक" },
  tab: { focus: "काम", short: "ब्रेक", long: "मोठा ब्रेक" },
  start: "सुरू करा",
  pause: "थांबवा",
  resume: "पुढे चला",
  reset: "पुन्हा सुरू",
  skip: "वगळा",
  settings: "सेटिंग्ज",
  done: "पूर्ण",
  focusMin: "काम, मिनिटे",
  shortMin: "छोटा ब्रेक, मिनिटे",
  longMin: "मोठा ब्रेक, मिनिटे",
  longEvery: "मोठा ब्रेक इतक्यांनंतर",
  sound: "शेवटी आवाज",
  restore: "25 / 5 / 15 वर परत",
  today: (n) => `आजचे पोमोडोरो: ${n}`,
  cycle: (i, n) => `पोमोडोरो ${i}/${n}`,
  ended: {
    focus: "पोमोडोरो पूर्ण. ब्रेकची वेळ.",
    short: "ब्रेक संपला. पुढचा पोमोडोरो सुरू करायचा?",
    long: "मोठा ब्रेक संपला. हवे असल्यास नवी फेरी सुरू करा.",
  },
  note: "याच टॅबमध्ये इंटरनेट आणि नोंदणीशिवायही चालते. सेटिंग्ज आणि आजची मोजणी फक्त तुमच्या ब्राउझरमध्ये राहते.",
};

const NE: Strings = {
  phase: { focus: "एकाग्रता", short: "छोटो विश्राम", long: "लामो विश्राम" },
  tab: { focus: "काम", short: "विश्राम", long: "लामो विश्राम" },
  start: "सुरु गर्नुहोस्",
  pause: "रोक्नुहोस्",
  resume: "जारी राख्नुहोस्",
  reset: "फेरि सुरु",
  skip: "छोड्नुहोस्",
  settings: "सेटिङ",
  done: "सकियो",
  focusMin: "काम, मिनेट",
  shortMin: "छोटो विश्राम, मिनेट",
  longMin: "लामो विश्राम, मिनेट",
  longEvery: "लामो विश्राम यति पछि",
  sound: "अन्त्यमा आवाज",
  restore: "25 / 5 / 15 मा फर्कनुहोस्",
  today: (n) => `आजका पोमोडोरो: ${n}`,
  cycle: (i, n) => `पोमोडोरो ${i}/${n}`,
  ended: {
    focus: "पोमोडोरो सकियो। विश्रामको समय।",
    short: "विश्राम सकियो। अर्को पोमोडोरो सुरु गर्ने?",
    long: "लामो विश्राम सकियो। चाहनुहुन्छ भने नयाँ चरण सुरु गर्नुहोस्।",
  },
  note: "यही ट्याबमा इन्टरनेट र दर्ताबिना पनि चल्छ। सेटिङ र आजको गन्ती तपाईंको ब्राउजरमा मात्र रहन्छ।",
};

const BN: Strings = {
  phase: { focus: "একাগ্রতা", short: "ছোট বিরতি", long: "লম্বা বিরতি" },
  tab: { focus: "কাজ", short: "বিরতি", long: "লম্বা বিরতি" },
  start: "শুরু করুন",
  pause: "থামান",
  resume: "চালিয়ে যান",
  reset: "আবার শুরু",
  skip: "এড়িয়ে যান",
  settings: "সেটিংস",
  done: "শেষ",
  focusMin: "কাজ, মিনিট",
  shortMin: "ছোট বিরতি, মিনিট",
  longMin: "লম্বা বিরতি, মিনিট",
  longEvery: "লম্বা বিরতি এতগুলোর পর",
  sound: "শেষে শব্দ",
  restore: "25 / 5 / 15-এ ফিরুন",
  today: (n) => `আজকের পোমোডোরো: ${n}`,
  cycle: (i, n) => `পোমোডোরো ${i}/${n}`,
  ended: {
    focus: "পোমোডোরো শেষ। বিরতির সময়।",
    short: "বিরতি শেষ। পরের পোমোডোরো শুরু করবেন?",
    long: "লম্বা বিরতি শেষ। চাইলে নতুন রাউন্ড শুরু করুন।",
  },
  note: "এই ট্যাবেই ইন্টারনেট আর নিবন্ধন ছাড়াও চলে। সেটিংস আর আজকের গণনা শুধু আপনার ব্রাউজারে থাকে।",
};

const TA: Strings = {
  phase: { focus: "கவனம்", short: "சிறு இடைவேளை", long: "நீண்ட இடைவேளை" },
  tab: { focus: "வேலை", short: "இடைவேளை", long: "நீண்ட இடைவேளை" },
  start: "தொடங்கு",
  pause: "நிறுத்து",
  resume: "தொடர்",
  reset: "மீண்டும் தொடங்கு",
  skip: "தவிர்",
  settings: "அமைப்புகள்",
  done: "முடிந்தது",
  focusMin: "வேலை, நிமிடங்கள்",
  shortMin: "சிறு இடைவேளை, நிமிடங்கள்",
  longMin: "நீண்ட இடைவேளை, நிமிடங்கள்",
  longEvery: "இத்தனைக்குப் பிறகு நீண்ட இடைவேளை",
  sound: "முடிவில் ஒலி",
  restore: "25 / 5 / 15-க்குத் திரும்பு",
  today: (n) => `இன்றைய பொமோடோரோக்கள்: ${n}`,
  cycle: (i, n) => `பொமோடோரோ ${i}/${n}`,
  ended: {
    focus: "பொமோடோரோ முடிந்தது. இடைவேளை நேரம்.",
    short: "இடைவேளை முடிந்தது. அடுத்த பொமோடோரோவைத் தொடங்கலாமா?",
    long: "நீண்ட இடைவேளை முடிந்தது. விரும்பினால் புதிய சுற்றைத் தொடங்குங்கள்.",
  },
  note: "இந்தத் தாவலிலேயே இணையமும் பதிவும் இல்லாமல் இயங்கும். அமைப்புகளும் இன்றைய எண்ணிக்கையும் உங்கள் உலாவியில் மட்டுமே இருக்கும்.",
};

const TE: Strings = {
  phase: { focus: "ఏకాగ్రత", short: "చిన్న విరామం", long: "పెద్ద విరామం" },
  tab: { focus: "పని", short: "విరామం", long: "పెద్ద విరామం" },
  start: "ప్రారంభించు",
  pause: "ఆపు",
  resume: "కొనసాగించు",
  reset: "మొదటి నుంచి",
  skip: "దాటవేయి",
  settings: "సెట్టింగ్‌లు",
  done: "పూర్తయింది",
  focusMin: "పని, నిమిషాలు",
  shortMin: "చిన్న విరామం, నిమిషాలు",
  longMin: "పెద్ద విరామం, నిమిషాలు",
  longEvery: "ఇన్ని పొమోడోరోల తర్వాత పెద్ద విరామం",
  sound: "ముగింపులో శబ్దం",
  restore: "25 / 5 / 15 కు తిరిగి వెళ్లు",
  today: (n) => `ఈరోజు పొమోడోరోలు: ${n}`,
  cycle: (i, n) => `పొమోడోరో ${i}/${n}`,
  ended: {
    focus: "పొమోడోరో పూర్తయింది. విరామం తీసుకునే సమయం.",
    short: "విరామం ముగిసింది. తర్వాతి పొమోడోరో ప్రారంభిద్దామా?",
    long: "పెద్ద విరామం ముగిసింది. కావాలంటే కొత్త రౌండ్ ప్రారంభించండి.",
  },
  note: "ఈ ట్యాబ్‌లోనే ఇంటర్నెట్, నమోదు లేకుండా పనిచేస్తుంది. సెట్టింగ్‌లు, ఈరోజు లెక్క మీ బ్రౌజర్‌లో మాత్రమే ఉంటాయి.",
};

const GU: Strings = {
  phase: { focus: "એકાગ્રતા", short: "ટૂંકો વિરામ", long: "લાંબો વિરામ" },
  tab: { focus: "કામ", short: "વિરામ", long: "લાંબો વિરામ" },
  start: "શરૂ કરો",
  pause: "થોભો",
  resume: "ચાલુ રાખો",
  reset: "શરૂઆતથી",
  skip: "છોડો",
  settings: "સેટિંગ",
  done: "થઈ ગયું",
  focusMin: "કામ, મિનિટ",
  shortMin: "ટૂંકો વિરામ, મિનિટ",
  longMin: "લાંબો વિરામ, મિનિટ",
  longEvery: "આટલા પોમોડોરો પછી લાંબો વિરામ",
  sound: "અંતે અવાજ",
  restore: "25 / 5 / 15 પર પાછા જાઓ",
  today: (n) => `આજના પોમોડોરો: ${n}`,
  cycle: (i, n) => `પોમોડોરો ${i}/${n}`,
  ended: {
    focus: "પોમોડોરો પૂરો થયો. વિરામનો સમય.",
    short: "વિરામ પૂરો થયો. આગલો પોમોડોરો શરૂ કરીએ?",
    long: "લાંબો વિરામ પૂરો થયો. ઇચ્છો તો નવો રાઉન્ડ શરૂ કરો.",
  },
  note: "આ ટૅબમાં જ ઇન્ટરનેટ અને નોંધણી વગર ચાલે છે. સેટિંગ અને આજની ગણતરી ફક્ત તમારા બ્રાઉઝરમાં રહે છે.",
};

const KN: Strings = {
  phase: { focus: "ಏಕಾಗ್ರತೆ", short: "ಸಣ್ಣ ವಿರಾಮ", long: "ದೀರ್ಘ ವಿರಾಮ" },
  tab: { focus: "ಕೆಲಸ", short: "ವಿರಾಮ", long: "ದೀರ್ಘ ವಿರಾಮ" },
  start: "ಪ್ರಾರಂಭಿಸಿ",
  pause: "ವಿರಮಿಸಿ",
  resume: "ಮುಂದುವರಿಸಿ",
  reset: "ಮೊದಲಿನಿಂದ",
  skip: "ಬಿಟ್ಟುಬಿಡಿ",
  settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
  done: "ಆಯಿತು",
  focusMin: "ಕೆಲಸ, ನಿಮಿಷ",
  shortMin: "ಸಣ್ಣ ವಿರಾಮ, ನಿಮಿಷ",
  longMin: "ದೀರ್ಘ ವಿರಾಮ, ನಿಮಿಷ",
  longEvery: "ಇಷ್ಟು ಪೊಮೊಡೊರೊಗಳ ನಂತರ ದೀರ್ಘ ವಿರಾಮ",
  sound: "ಕೊನೆಯಲ್ಲಿ ಶಬ್ದ",
  restore: "25 / 5 / 15 ಗೆ ಮರಳಿ",
  today: (n) => `ಇಂದಿನ ಪೊಮೊಡೊರೊಗಳು: ${n}`,
  cycle: (i, n) => `ಪೊಮೊಡೊರೊ ${i}/${n}`,
  ended: {
    focus: "ಪೊಮೊಡೊರೊ ಮುಗಿಯಿತು. ವಿರಾಮದ ಸಮಯ.",
    short: "ವಿರಾಮ ಮುಗಿಯಿತು. ಮುಂದಿನ ಪೊಮೊಡೊರೊ ಪ್ರಾರಂಭಿಸೋಣವೇ?",
    long: "ದೀರ್ಘ ವಿರಾಮ ಮುಗಿಯಿತು. ಬೇಕಿದ್ದರೆ ಹೊಸ ಸುತ್ತು ಪ್ರಾರಂಭಿಸಿ.",
  },
  note: "ಈ ಟ್ಯಾಬ್‌ನಲ್ಲೇ ಇಂಟರ್ನೆಟ್ ಮತ್ತು ನೋಂದಣಿ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಇಂದಿನ ಎಣಿಕೆ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತವೆ.",
};
const MY: Strings = {
  phase: { focus: "အာရုံစိုက်ချိန်", short: "အနားယူချိန် တို", long: "အနားယူချိန် ရှည်" },
  tab: { focus: "အလုပ်", short: "အနားယူ", long: "အနားယူ ရှည်" },
  start: "စတင်ရန်",
  pause: "ခဏရပ်ရန်",
  resume: "ဆက်လုပ်ရန်",
  reset: "အစမှ ပြန်စရန်",
  skip: "ကျော်ရန်",
  settings: "ဆက်တင်များ",
  done: "ပြီးပါပြီ",
  focusMin: "အလုပ်ချိန်၊ မိနစ်",
  shortMin: "အနားယူချိန် တို၊ မိနစ်",
  longMin: "အနားယူချိန် ရှည်၊ မိနစ်",
  longEvery: "Pomodoro ဘယ်နှစ်ခုပြီးရင် အနားယူချိန် ရှည်",
  sound: "အဆုံးမှာ အသံမြည်ရန်",
  restore: "25 / 5 / 15 သို့ ပြန်ထားရန်",
  today: (n) => `ယနေ့ Pomodoro: ${n}`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro ပြီးပါပြီ။ အနားယူချိန် ရောက်ပါပြီ။",
    short: "အနားယူချိန် ပြီးပါပြီ။ နောက် Pomodoro စမလား။",
    long: "အနားယူချိန် ရှည် ပြီးပါပြီ။ အဆင်သင့်ဖြစ်ရင် အချီသစ် စပါ။",
  },
  note: "ဒီ tab ထဲမှာပဲ အင်တာနက်မလို၊ စာရင်းသွင်းစရာမလိုဘဲ အလုပ်လုပ်ပါတယ်။ ဆက်တင်များနှင့် ယနေ့ အရေအတွက်ကို ဘရောက်ဇာထဲမှာပဲ သိမ်းထားပါတယ်။",
};

const ML: Strings = {
  phase: { focus: "ശ്രദ്ധ", short: "ചെറിയ ഇടവേള", long: "നീണ്ട ഇടവേള" },
  tab: { focus: "ജോലി", short: "ഇടവേള", long: "നീണ്ട ഇടവേള" },
  start: "ആരംഭിക്കുക",
  pause: "താൽക്കാലികമായി നിർത്തുക",
  resume: "തുടരുക",
  reset: "പുനഃസജ്ജമാക്കുക",
  skip: "ഒഴിവാക്കുക",
  settings: "ക്രമീകരണങ്ങൾ",
  done: "പൂർത്തിയായി",
  focusMin: "ജോലി, മിനിറ്റ്",
  shortMin: "ചെറിയ ഇടവേള, മിനിറ്റ്",
  longMin: "നീണ്ട ഇടവേള, മിനിറ്റ്",
  longEvery: "ഇത്ര പോമോഡോറോയ്ക്കു ശേഷം നീണ്ട ഇടവേള",
  sound: "അവസാനം ശബ്ദം",
  restore: "25 / 5 / 15 ആയി പുനഃസ്ഥാപിക്കുക",
  today: (n) => `ഇന്നത്തെ പോമോഡോറോകൾ: ${n}`,
  cycle: (i, n) => `പോമോഡോറോ ${i}/${n}`,
  ended: {
    focus: "പോമോഡോറോ കഴിഞ്ഞു. ഇനി ഇടവേളയുടെ സമയം.",
    short: "ഇടവേള കഴിഞ്ഞു. അടുത്ത പോമോഡോറോ തുടങ്ങട്ടെ?",
    long: "നീണ്ട ഇടവേള കഴിഞ്ഞു. വേണമെങ്കിൽ പുതിയ റൗണ്ട് ആരംഭിക്കുക.",
  },
  note: "ഈ ടാബിൽത്തന്നെ, ഇന്റർനെറ്റും രജിസ്ട്രേഷനും ഇല്ലാതെ പ്രവർത്തിക്കും. ക്രമീകരണങ്ങളും ഇന്നത്തെ എണ്ണവും നിങ്ങളുടെ ബ്രൗസറിൽ മാത്രമേ സൂക്ഷിക്കൂ.",
};

// ไทย (th.brainura.app), 17.12.2026: «เทคนิคโพโมโดโร»; ปุ่มเดียวกับในบทความ
const TH: Strings = {
  phase: { focus: "โฟกัส", short: "พักสั้น", long: "พักยาว" },
  tab: { focus: "โฟกัส", short: "พัก", long: "พักยาว" },
  start: "เริ่ม",
  pause: "หยุดชั่วคราว",
  resume: "ทำต่อ",
  reset: "รีเซ็ต",
  skip: "ข้าม",
  settings: "ตั้งค่า",
  done: "เสร็จ",
  focusMin: "โฟกัส (นาที)",
  shortMin: "พักสั้น (นาที)",
  longMin: "พักยาว (นาที)",
  longEvery: "พักยาวหลังจาก",
  sound: "เสียงเมื่อหมดเวลา",
  restore: "กลับเป็น 25 / 5 / 15",
  today: (n) => `วันนี้ ${n} โพโมโดโร`,
  cycle: (i, n) => `โพโมโดโรที่ ${i} จาก ${n}`,
  ended: {
    focus: "ครบหนึ่งโพโมโดโรแล้ว ได้เวลาพัก",
    short: "หมดเวลาพักแล้ว พร้อมสำหรับโพโมโดโรถัดไปไหม?",
    long: "หมดเวลาพักยาวแล้ว เริ่มรอบใหม่ได้เมื่อพร้อม",
  },
  note: "ใช้งานได้แบบออฟไลน์ในแท็บนี้ ไม่ต้องสมัครสมาชิก การตั้งค่าและจำนวนรอบของวันนี้เก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น",
};

// 한국어 (ko.brainura.app), 17.12.2026: «뽀모도로» (KP 한국 5 400)
const KO: Strings = {
  phase: { focus: "집중", short: "짧은 휴식", long: "긴 휴식" },
  tab: { focus: "집중", short: "휴식", long: "긴 휴식" },
  start: "시작",
  pause: "일시정지",
  resume: "계속",
  reset: "초기화",
  skip: "건너뛰기",
  settings: "설정",
  done: "완료",
  focusMin: "집중 (분)",
  shortMin: "짧은 휴식 (분)",
  longMin: "긴 휴식 (분)",
  longEvery: "긴 휴식 간격",
  sound: "끝날 때 소리",
  restore: "25 / 5 / 15로 되돌리기",
  today: (n) => `오늘 뽀모도로 ${n}개`,
  cycle: (i, n) => `뽀모도로 ${n}개 중 ${i}번째`,
  ended: {
    focus: "뽀모도로 하나 끝! 쉴 시간이에요.",
    short: "휴식이 끝났어요. 다음 뽀모도로를 시작할까요?",
    long: "긴 휴식이 끝났어요. 준비되면 새 라운드를 시작하세요.",
  },
  note: "이 탭에서 오프라인으로 작동하고 가입이 필요 없어요. 설정과 오늘 기록은 내 브라우저에만 저장돼요.",
};

const PA: Strings = {
  phase: { focus: "ਧਿਆਨ", short: "ਛੋਟੀ ਬ੍ਰੇਕ", long: "ਲੰਮੀ ਬ੍ਰੇਕ" },
  tab: { focus: "ਕੰਮ", short: "ਬ੍ਰੇਕ", long: "ਲੰਮੀ ਬ੍ਰੇਕ" },
  start: "ਸ਼ੁਰੂ ਕਰੋ",
  pause: "ਰੋਕੋ",
  resume: "ਜਾਰੀ ਰੱਖੋ",
  reset: "ਮੁੜ ਸ਼ੁਰੂ",
  skip: "ਛੱਡੋ",
  settings: "ਸੈਟਿੰਗਾਂ",
  done: "ਹੋ ਗਿਆ",
  focusMin: "ਕੰਮ, ਮਿੰਟ",
  shortMin: "ਛੋਟੀ ਬ੍ਰੇਕ, ਮਿੰਟ",
  longMin: "ਲੰਮੀ ਬ੍ਰੇਕ, ਮਿੰਟ",
  longEvery: "ਇੰਨੇ ਪੋਮੋਡੋਰੋ ਤੋਂ ਬਾਅਦ ਲੰਮੀ ਬ੍ਰੇਕ",
  sound: "ਅਖ਼ੀਰ ਵਿੱਚ ਆਵਾਜ਼",
  restore: "25 / 5 / 15 ਉੱਤੇ ਵਾਪਸ",
  today: (n) => `ਅੱਜ ਦੇ ਪੋਮੋਡੋਰੋ: ${n}`,
  cycle: (i, n) => `ਪੋਮੋਡੋਰੋ ${i}/${n}`,
  ended: {
    focus: "ਪੋਮੋਡੋਰੋ ਪੂਰਾ ਹੋਇਆ। ਹੁਣ ਬ੍ਰੇਕ ਦਾ ਸਮਾਂ।",
    short: "ਬ੍ਰੇਕ ਖ਼ਤਮ। ਅਗਲਾ ਪੋਮੋਡੋਰੋ ਸ਼ੁਰੂ ਕਰੀਏ?",
    long: "ਲੰਮੀ ਬ੍ਰੇਕ ਖ਼ਤਮ। ਚਾਹੋ ਤਾਂ ਨਵਾਂ ਗੇੜ ਸ਼ੁਰੂ ਕਰੋ।",
  },
  note: "ਇਸੇ ਟੈਬ ਵਿੱਚ, ਇੰਟਰਨੈੱਟ ਅਤੇ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਤੋਂ ਬਿਨਾਂ ਚੱਲਦਾ ਹੈ। ਸੈਟਿੰਗਾਂ ਅਤੇ ਅੱਜ ਦੀ ਗਿਣਤੀ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਰਹਿੰਦੀਆਂ ਹਨ।",
};

const KM: Strings = {
  phase: { focus: "ផ្ដោតអារម្មណ៍", short: "សម្រាកខ្លី", long: "សម្រាកវែង" },
  tab: { focus: "ធ្វើការ", short: "សម្រាក", long: "សម្រាកវែង" },
  start: "ចាប់ផ្ដើម",
  pause: "ផ្អាក",
  resume: "បន្ត",
  reset: "ចាប់ផ្ដើមឡើងវិញ",
  skip: "រំលង",
  settings: "ការកំណត់",
  done: "រួចរាល់",
  focusMin: "ធ្វើការ នាទី",
  shortMin: "សម្រាកខ្លី នាទី",
  longMin: "សម្រាកវែង នាទី",
  longEvery: "សម្រាកវែងបន្ទាប់ពី Pomodoro ចំនួន",
  sound: "សំឡេងនៅពេលចប់",
  restore: "ត្រឡប់ទៅ 25 / 5 / 15",
  today: (n) => `Pomodoro ថ្ងៃនេះ៖ ${n}`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro ចប់ហើយ។ ដល់ពេលសម្រាក។",
    short: "ការសម្រាកចប់ហើយ។ ចាប់ផ្ដើម Pomodoro បន្ទាប់ទេ?",
    long: "ការសម្រាកវែងចប់ហើយ។ ចាប់ផ្ដើមជុំថ្មីនៅពេលអ្នករួចរាល់។",
  },
  note: "ដំណើរការក្នុងផ្ទាំងនេះផ្ទាល់ ដោយគ្មានអ៊ីនធឺណិត និងមិនបាច់ចុះឈ្មោះ។ ការកំណត់ និងចំនួនថ្ងៃនេះ រក្សាទុកតែក្នុងកម្មវិធីរុករករបស់អ្នកប៉ុណ្ណោះ។",
};

const KY: Strings = {
  phase: { focus: "Топтолуу", short: "Кыска тыныгуу", long: "Узун тыныгуу" },
  tab: { focus: "Иш", short: "Тыныгуу", long: "Узун тыныгуу" },
  start: "Баштоо",
  pause: "Тыным",
  resume: "Улантуу",
  reset: "Кайра баштоо",
  skip: "Өткөрүп жиберүү",
  settings: "Жөндөөлөр",
  done: "Бүттү",
  focusMin: "Иш, мүнөт",
  shortMin: "Кыска тыныгуу, мүнөт",
  longMin: "Узун тыныгуу, мүнөт",
  longEvery: "Узун тыныгуу ушунча помодородон кийин:",
  sound: "Аягында үн",
  restore: "Кайра 25 / 5 / 15",
  today: (n) => `Бүгүн: ${n} помодоро`,
  cycle: (i, n) => `Помодоро ${i}/${n}`,
  ended: {
    focus: "Помодоро бүттү. Тыныгууга убакыт келди.",
    short: "Тыныгуу бүттү. Кийинки помодорону баштайлыбы?",
    long: "Узун тыныгуу бүттү. Жаңы серияны каалаган убакта баштаңыз.",
  },
  note: "Бул өтмөктө интернетсиз жана каттоосуз иштейт. Жөндөөлөр жана бүгүнкү эсептегич браузериңизде гана сакталат.",
};

const AZ: Strings = {
  phase: { focus: "Fokus", short: "Qısa fasilə", long: "Uzun fasilə" },
  tab: { focus: "İş", short: "Fasilə", long: "Uzun fasilə" },
  start: "Başla",
  pause: "Fasilə ver",
  resume: "Davam et",
  reset: "Sıfırla",
  skip: "Keç",
  settings: "Ayarlar",
  done: "Hazırdır",
  focusMin: "İş, dəqiqə",
  shortMin: "Qısa fasilə, dəqiqə",
  longMin: "Uzun fasilə, dəqiqə",
  longEvery: "Uzun fasilə — neçə pomodorodan sonra",
  sound: "Sonda səs siqnalı",
  restore: "25 / 5 / 15 bərpa et",
  today: (n) => `Bu gün: ${n} pomodoro`,
  cycle: (i, n) => `Pomodoro ${i} / ${n}`,
  ended: {
    focus: "Pomodoro bitdi. Fasilə vaxtıdır.",
    short: "Fasilə bitdi. Növbəti pomodoroya keçək?",
    long: "Uzun fasilə bitdi. Yeni dövrü istədiyiniz vaxt başladın.",
  },
  note: "Bu tabda internetsiz də işləyir, qeydiyyat lazım deyil. Ayarlar və bugünkü sayğac yalnız brauzerinizdə qalır.",
};

const BE: Strings = {
  phase: { focus: "Праца", short: "Кароткі перапынак", long: "Доўгі перапынак" },
  tab: { focus: "Праца", short: "Перапынак", long: "Доўгі перапынак" },
  start: "Старт",
  pause: "Паўза",
  resume: "Працягнуць",
  reset: "Скінуць",
  skip: "Прапусціць",
  settings: "Налады",
  done: "Гатова",
  focusMin: "Праца, хвілін",
  shortMin: "Кароткі перапынак, хвілін",
  longMin: "Доўгі перапынак, хвілін",
  longEvery: "Доўгі перапынак пасля",
  sound: "Гук напрыканцы",
  restore: "Вярнуць 25 / 5 / 15",
  today: (n) => `Памідораў сёння: ${n}`,
  cycle: (i, n) => `Памідор ${i} з ${n}`,
  ended: {
    focus: "Памідор скончаны. Час перапынку.",
    short: "Перапынак скончыўся. Можна да наступнага памідора?",
    long: "Доўгі перапынак скончыўся. Пачні новае кола, калі захочаш.",
  },
  note: "Працуе ў гэтай укладцы без рэгістрацыі. Налады і лічыльнік за дзень захоўваюцца толькі ў тваім браўзеры.",
};
const UZ: Strings = {
  phase: { focus: "Diqqat", short: "Qisqa tanaffus", long: "Uzun tanaffus" },
  tab: { focus: "Ish", short: "Tanaffus", long: "Uzun tanaffus" },
  start: "Boshlash",
  pause: "Pauza",
  resume: "Davom etish",
  reset: "Qayta boshlash",
  skip: "O‘tkazish",
  settings: "Sozlamalar",
  done: "Tayyor",
  focusMin: "Ish, daqiqa",
  shortMin: "Qisqa tanaffus, daqiqa",
  longMin: "Uzun tanaffus, daqiqa",
  longEvery: "Uzun tanaffus, shuncha pomodorodan keyin",
  sound: "Tugaganda ovoz",
  restore: "25 / 5 / 15 ga qaytarish",
  today: (n) => `Bugun: ${n} pomodoro`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro tugadi. Tanaffus vaqti.",
    short: "Tanaffus tugadi. Keyingi pomodoroni boshlaymizmi?",
    long: "Uzun tanaffus tugadi. Xohlagan paytingizda yangi turkumni boshlang.",
  },
  note: "Shu varaqda internetsiz ham ishlaydi, ro‘yxatdan o‘tish shart emas. Sozlamalar va bugungi hisob faqat brauzeringizda qoladi.",
};

const KK: Strings = {
  phase: { focus: "Шоғырлану", short: "Қысқа үзіліс", long: "Ұзақ үзіліс" },
  tab: { focus: "Жұмыс", short: "Үзіліс", long: "Ұзақ үзіліс" },
  start: "Бастау",
  pause: "Кідірту",
  resume: "Жалғастыру",
  reset: "Қалпына келтіру",
  skip: "Өткізіп жіберу",
  settings: "Баптаулар",
  done: "Дайын",
  focusMin: "Жұмыс, минут",
  shortMin: "Қысқа үзіліс, минут",
  longMin: "Ұзақ үзіліс, минут",
  longEvery: "Ұзақ үзіліс мынадан кейін",
  sound: "Соңында дыбыс",
  restore: "25 / 5 / 15 мәніне қайтару",
  today: (n) => `Бүгін ${n} помодоро`,
  cycle: (i, n) => `${n} помодороның ${i}-сі`,
  ended: {
    focus: "Помодоро аяқталды. Демалатын уақыт.",
    short: "Үзіліс бітті. Келесі помодороны бастаймыз ба?",
    long: "Ұзақ үзіліс бітті. Жаңа топтаманы қалаған кезде бастаңыз.",
  },
  note: "Осы бетте интернетсіз де, тіркелусіз де жұмыс істейді. Баптаулар мен бүгінгі санауыш тек браузеріңізде сақталады.",
};

// 繁體中文（zh.brainura.app，2026-12-17）：「番茄鐘」（KP 臺灣 9 900）
const ZH: Strings = {
  phase: { focus: "專注", short: "短休息", long: "長休息" },
  tab: { focus: "專注", short: "休息", long: "長休息" },
  start: "開始",
  pause: "暫停",
  resume: "繼續",
  reset: "重設",
  skip: "略過",
  settings: "設定",
  done: "完成",
  focusMin: "專注（分鐘）",
  shortMin: "短休息（分鐘）",
  longMin: "長休息（分鐘）",
  longEvery: "幾個番茄後長休息",
  sound: "結束時提示音",
  restore: "恢復 25 / 5 / 15",
  today: (n) => `今天 ${n} 個番茄`,
  cycle: (i, n) => `第 ${i} 個番茄，共 ${n} 個`,
  ended: {
    focus: "一個番茄完成！該休息了。",
    short: "休息結束。準備好下一個番茄了嗎？",
    long: "長休息結束。準備好就開始新的一輪。",
  },
  note: "在這個分頁離線也能用，免註冊。設定和今天的紀錄只存在你的瀏覽器裡。",
};

// 简体中文（zhs.brainura.app，2026-12-17）：「番茄钟」
const ZHS: Strings = {
  phase: { focus: "专注", short: "短休息", long: "长休息" },
  tab: { focus: "专注", short: "休息", long: "长休息" },
  start: "开始",
  pause: "暂停",
  resume: "继续",
  reset: "重置",
  skip: "跳过",
  settings: "设置",
  done: "完成",
  focusMin: "专注（分钟）",
  shortMin: "短休息（分钟）",
  longMin: "长休息（分钟）",
  longEvery: "几个番茄后长休息",
  sound: "结束时提示音",
  restore: "恢复 25 / 5 / 15",
  today: (n) => `今天 ${n} 个番茄`,
  cycle: (i, n) => `第 ${i} 个番茄，共 ${n} 个`,
  ended: {
    focus: "一个番茄完成！该休息了。",
    short: "休息结束。准备好下一个番茄了吗？",
    long: "长休息结束。准备好就开始新的一轮。",
  },
  note: "在这个标签页离线也能用，无需注册。设置和今天的记录只保存在你的浏览器里。",
};

const IS: Strings = {
  phase: { focus: "Einbeiting", short: "Stutt hlé", long: "Langt hlé" },
  tab: { focus: "Vinna", short: "Hlé", long: "Langt hlé" },
  start: "Byrja",
  pause: "Gera hlé",
  resume: "Halda áfram",
  reset: "Endurstilla",
  skip: "Sleppa",
  settings: "Stillingar",
  done: "Lokið",
  focusMin: "Vinna, mínútur",
  shortMin: "Stutt hlé, mínútur",
  longMin: "Langt hlé, mínútur",
  longEvery: "Langt hlé eftir",
  sound: "Hljóð í lokin",
  restore: "Aftur í 25 / 5 / 15",
  today: (n) => `Pomodoro í dag: ${n}`,
  cycle: (i, n) => `Pomodoro ${i} af ${n}`,
  ended: {
    focus: "Pomodoro lokið. Tími fyrir hlé.",
    short: "Hléinu er lokið. Eigum við að taka næstu pomodoro?",
    long: "Langa hléinu er lokið. Byrjaðu nýja lotu þegar þér hentar.",
  },
  note: "Virkar án nettengingar í þessum flipa, án skráningar. Stillingarnar og teljari dagsins geymast í vafranum þínum.",
};

const HY: Strings = {
  phase: { focus: "Կենտրոնացում", short: "Կարճ դադար", long: "Երկար դադար" },
  tab: { focus: "Աշխատանք", short: "Դադար", long: "Երկար դադար" },
  start: "Սկսել",
  pause: "Դադար",
  resume: "Շարունակել",
  reset: "Զրոյացնել",
  skip: "Բաց թողնել",
  settings: "Կարգավորումներ",
  done: "Պատրաստ է",
  focusMin: "Աշխատանք, րոպե",
  shortMin: "Կարճ դադար, րոպե",
  longMin: "Երկար դադար, րոպե",
  longEvery: "Երկար դադար՝ քանի պոմոդորոյից հետո",
  sound: "Ձայնային ազդանշան վերջում",
  restore: "Վերականգնել 25 / 5 / 15",
  today: (n) => `Այսօր՝ ${n} պոմոդորո`,
  cycle: (i, n) => `Պոմոդորո ${i} / ${n}`,
  ended: {
    focus: "Պոմոդորոն ավարտվեց։ Դադարի ժամանակն է։",
    short: "Դադարն ավարտվեց։ Անցնե՞նք հաջորդ պոմոդորոյին։",
    long: "Երկար դադարն ավարտվեց։ Նոր ցիկլը սկսեք ցանկացած պահի։",
  },
  note: "Աշխատում է այս ներդիրում նաև առանց ինտերնետի, գրանցում պետք չէ։ Կարգավորումները և այսօրվա հաշվիչը մնում են միայն ձեր դիտարկիչում։",
};

const KA: Strings = {
  phase: { focus: "კონცენტრაცია", short: "მოკლე შესვენება", long: "გრძელი შესვენება" },
  tab: { focus: "მუშაობა", short: "შესვენება", long: "გრძელი შესვენება" },
  start: "დაწყება",
  pause: "პაუზა",
  resume: "გაგრძელება",
  reset: "განულება",
  skip: "გამოტოვება",
  settings: "პარამეტრები",
  done: "მზადაა",
  focusMin: "მუშაობა, წუთი",
  shortMin: "მოკლე შესვენება, წუთი",
  longMin: "გრძელი შესვენება, წუთი",
  longEvery: "გრძელი შესვენება — რამდენი პომოდოროს შემდეგ",
  sound: "ხმოვანი სიგნალი ბოლოს",
  restore: "25 / 5 / 15-ის აღდგენა",
  today: (n) => `დღეს: ${n} პომოდორო`,
  cycle: (i, n) => `პომოდორო ${i} / ${n}`,
  ended: {
    focus: "პომოდორო დასრულდა. შესვენების დროა.",
    short: "შესვენება დასრულდა. გადავიდეთ შემდეგ პომოდოროზე?",
    long: "გრძელი შესვენება დასრულდა. ახალი ციკლი ნებისმიერ დროს დაიწყეთ.",
  },
  note: "ამ ჩანართში ინტერნეტის გარეშეც მუშაობს, რეგისტრაცია არ არის საჭირო. პარამეტრები და დღევანდელი მრიცხველი მხოლოდ თქვენს ბრაუზერში რჩება.",
};

const SW: Strings = {
  phase: { focus: "Umakini", short: "Mapumziko mafupi", long: "Mapumziko marefu" },
  tab: { focus: "Kazi", short: "Mapumziko", long: "Mapumziko marefu" },
  start: "Anza",
  pause: "Simamisha",
  resume: "Endelea",
  reset: "Weka upya",
  skip: "Ruka",
  settings: "Mipangilio",
  done: "Tayari",
  focusMin: "Kazi, dakika",
  shortMin: "Mapumziko mafupi, dakika",
  longMin: "Mapumziko marefu, dakika",
  longEvery: "Mapumziko marefu — baada ya pomodoro ngapi",
  sound: "Sauti ya kengele mwishoni",
  restore: "Rejesha 25 / 5 / 15",
  today: (n) => `Leo: pomodoro ${n}`,
  cycle: (i, n) => `Pomodoro ${i} / ${n}`,
  ended: {
    focus: "Pomodoro imeisha. Ni wakati wa mapumziko.",
    short: "Mapumziko yameisha. Tuendelee na pomodoro inayofuata?",
    long: "Mapumziko marefu yameisha. Anza mzunguko mpya wakati wowote.",
  },
  note: "Inafanya kazi kwenye kichupo hiki hata bila intaneti, hakuna kujisajili. Mipangilio na kihesabu cha leo vinabaki kwenye kivinjari chako tu.",
};

const SQ: Strings = {
  phase: { focus: "Përqendrim", short: "Pushim i shkurtër", long: "Pushim i gjatë" },
  tab: { focus: "Punë", short: "Pushim", long: "Pushim i gjatë" },
  start: "Fillo",
  pause: "Pauzë",
  resume: "Vazhdo",
  reset: "Rivendos",
  skip: "Kapërce",
  settings: "Cilësimet",
  done: "U krye",
  focusMin: "Punë, minuta",
  shortMin: "Pushim i shkurtër, minuta",
  longMin: "Pushim i gjatë, minuta",
  longEvery: "Pushim i gjatë — pas sa pomodorosh",
  sound: "Sinjal zanor në fund",
  restore: "Rikthe 25 / 5 / 15",
  today: (n) => `Sot: ${n} pomodoro`,
  cycle: (i, n) => `Pomodoro ${i} / ${n}`,
  ended: {
    focus: "Pomodoro mbaroi. Koha për pushim.",
    short: "Pushimi mbaroi. Vazhdojmë me pomodoron tjetër?",
    long: "Pushimi i gjatë mbaroi. Filloni ciklin e ri kur të doni.",
  },
  note: "Në këtë skedë punon edhe pa internet, pa regjistrim. Cilësimet dhe numëruesi i ditës mbeten vetëm në shfletuesin tuaj.",
};

const AF: Strings = {
  phase: { focus: "Fokus", short: "Kort pouse", long: "Lang pouse" },
  tab: { focus: "Werk", short: "Pouse", long: "Lang pouse" },
  start: "Begin",
  pause: "Onderbreek",
  resume: "Gaan voort",
  reset: "Stel terug",
  skip: "Slaan oor",
  settings: "Instellings",
  done: "Klaar",
  focusMin: "Werk, minute",
  shortMin: "Kort pouse, minute",
  longMin: "Lang pouse, minute",
  longEvery: "Lang pouse ná",
  sound: "Klank aan die einde",
  restore: "Terug na 25 / 5 / 15",
  today: (n) => `Pomodoro's vandag: ${n}`,
  cycle: (i, n) => `Pomodoro ${i} van ${n}`,
  ended: {
    focus: "Pomodoro klaar. Tyd vir 'n pouse.",
    short: "Die pouse is verby. Begin ons die volgende pomodoro?",
    long: "Die lang pouse is verby. Begin 'n nuwe rondte wanneer dit jou pas.",
  },
  note: "Werk in hierdie oortjie sonder internet en sonder registrasie. Die instellings en vandag se telling bly net in jou blaaier.",
};
const GL: Strings = {
  phase: { focus: "Concentración", short: "Pausa curta", long: "Pausa longa" },
  tab: { focus: "Traballo", short: "Pausa", long: "Pausa longa" },
  start: "Comezar",
  pause: "Pausa",
  resume: "Continuar",
  reset: "Reiniciar",
  skip: "Omitir",
  settings: "Configuración",
  done: "Feito",
  focusMin: "Traballo, minutos",
  shortMin: "Pausa curta, minutos",
  longMin: "Pausa longa, minutos",
  longEvery: "Pausa longa despois de",
  sound: "Son ao rematar",
  restore: "Restaurar 25 / 5 / 15",
  today: (n) => `Pomodoros hoxe: ${n}`,
  cycle: (i, n) => `Pomodoro ${i}/${n}`,
  ended: {
    focus: "Pomodoro rematado. É hora de facer unha pausa.",
    short: "Rematou a pausa. Comezamos o pomodoro seguinte?",
    long: "Rematou a pausa longa. Comeza unha serie nova se queres.",
  },
  note: "Funciona nesta pestana mesmo sen internet e sen rexistro. A configuración e a conta de hoxe quedan só no teu navegador.",
};

const MN: Strings = {
  phase: { focus: "Төвлөрөл", short: "Богино завсарлага", long: "Урт завсарлага" },
  tab: { focus: "Ажил", short: "Завсарлага", long: "Урт завсарлага" },
  start: "Эхлэх",
  pause: "Түр зогсоох",
  resume: "Үргэлжлүүлэх",
  reset: "Дахин эхлүүлэх",
  skip: "Алгасах",
  settings: "Тохиргоо",
  done: "Болсон",
  focusMin: "Ажил, минут",
  shortMin: "Богино завсарлага, минут",
  longMin: "Урт завсарлага, минут",
  longEvery: "Урт завсарлага ийм олон помодорогийн дараа:",
  sound: "Төгсгөлд дуу гаргах",
  restore: "Буцааж 25 / 5 / 15",
  today: (n) => `Өнөөдөр: ${n} помодоро`,
  cycle: (i, n) => `Помодоро ${i}/${n}`,
  ended: {
    focus: "Помодоро дууслаа. Завсарлах цаг боллоо.",
    short: "Завсарлага дууслаа. Дараагийн помодорог эхлүүлэх үү?",
    long: "Урт завсарлага дууслаа. Шинэ цувааг хүссэн үедээ эхлүүлээрэй.",
  },
  note: "Энэ таб интернэтгүй, бүртгэлгүй ажиллана. Тохиргоо болон өнөөдрийн тоолуур зөвхөн таны хөтөч дээр хадгалагдана.",
};

const EU: Strings = {
  phase: { focus: "Kontzentrazioa", short: "Atseden laburra", long: "Atseden luzea" },
  tab: { focus: "Lana", short: "Atsedena", long: "Atseden luzea" },
  start: "Hasi",
  pause: "Pausatu",
  resume: "Jarraitu",
  reset: "Berrezarri",
  skip: "Saltatu",
  settings: "Ezarpenak",
  done: "Eginda",
  focusMin: "Lana, minutuak",
  shortMin: "Atseden laburra, minutuak",
  longMin: "Atseden luzea, minutuak",
  longEvery: "Zenbat pomodororen ondoren atseden luzea",
  sound: "Soinua amaieran",
  restore: "Itzuli 25 / 5 / 15 baliora",
  today: (n) => `Gaurko pomodoroak: ${n}`,
  cycle: (i, n) => `Pomodoroa: ${i}/${n}`,
  ended: {
    focus: "Pomodoroa amaitu da. Atseden hartzeko garaia.",
    short: "Atsedena amaitu da. Hurrengo pomodoroa hasiko dugu?",
    long: "Atseden luzea amaitu da. Hasi txanda berria nahi duzunean.",
  },
  note: "Fitxa honetan dabil, internetik eta izen-ematerik gabe. Ezarpenak eta gaurko kontaketa zure nabigatzailean bakarrik geratzen dira.",
};

const SI: Strings = {
  phase: { focus: "අවධානය", short: "කෙටි විවේකය", long: "දිගු විවේකය" },
  tab: { focus: "වැඩ", short: "විවේකය", long: "දිගු විවේකය" },
  start: "අරඹන්න",
  pause: "විරාම කරන්න",
  resume: "දිගටම කරන්න",
  reset: "යළි අරඹන්න",
  skip: "මඟ හරින්න",
  settings: "සැකසීම්",
  done: "හරි",
  focusMin: "වැඩ කාලය, මිනිත්තු",
  shortMin: "කෙටි විවේකය, මිනිත්තු",
  longMin: "දිගු විවේකය, මිනිත්තු",
  longEvery: "දිගු විවේකයට පෙර වට ගණන",
  sound: "අවසානයේ ශබ්දය",
  restore: "නැවත 25 / 5 / 15",
  today: (n) => `අද පොමොඩෝරෝ: ${n}`,
  cycle: (i, n) => `පොමොඩෝරෝ ${i}/${n}`,
  ended: {
    focus: "පොමොඩෝරෝව අවසන්. දැන් විවේක ගන්න.",
    short: "විවේකය අවසන්. ඊළඟ පොමොඩෝරෝවට සූදානම්ද?",
    long: "දිගු විවේකය අවසන්. සූදානම් වූ විට නව වටයක් අරඹන්න.",
  },
  note: "අන්තර්ජාලය නැතිවද, ලියාපදිංචියකින් තොරවද මෙම ටැබයේම ක්‍රියා කරයි. සැකසීම් සහ අද ගණන සුරැකෙන්නේ ඔබේ බ්‍රවුසරයේ පමණි.",
};

const AM: Strings = {
  phase: { focus: "ትኩረት", short: "አጭር ዕረፍት", long: "ረጅም ዕረፍት" },
  tab: { focus: "ሥራ", short: "ዕረፍት", long: "ረጅም ዕረፍት" },
  start: "ይጀምሩ",
  pause: "ያቁሙ",
  resume: "ይቀጥሉ",
  reset: "ዳግም ያስጀምሩ",
  skip: "ይዝለሉ",
  settings: "ቅንብሮች",
  done: "ተጠናቋል",
  focusMin: "ሥራ፣ ደቂቃ",
  shortMin: "አጭር ዕረፍት፣ ደቂቃ",
  longMin: "ረጅም ዕረፍት፣ ደቂቃ",
  longEvery: "ረጅም ዕረፍት ከስንት ዙር በኋላ",
  sound: "ሲያበቃ ድምፅ ያሰማ",
  restore: "ወደ 25 / 5 / 15 ይመልሱ",
  today: (n) => `የዛሬ ፖሞዶሮዎች፦ ${n}`,
  cycle: (i, n) => `ፖሞዶሮ ${i} ከ${n}`,
  ended: {
    focus: "ፖሞዶሮው አብቅቷል። የዕረፍት ጊዜ ነው።",
    short: "ዕረፍቱ አብቅቷል። ቀጣዩን ፖሞዶሮ እንጀምር?",
    long: "ረጅሙ ዕረፍት አብቅቷል። ሲመችዎ አዲስ ዙር ይጀምሩ።",
  },
  note: "በዚህ ትር ውስጥ ያለ ኢንተርኔት እና ያለ ምዝገባ ይሠራል። ቅንብሮቹ እና የዛሬው ቆጠራ በአሳሽዎ ውስጥ ብቻ ይቀመጣሉ።",
};

const ZU: Strings = {
  phase: { focus: "Ukugxila", short: "Ikhefu elifushane", long: "Ikhefu elide" },
  tab: { focus: "Umsebenzi", short: "Ikhefu", long: "Ikhefu elide" },
  start: "Qala",
  pause: "Misa isikhashana",
  resume: "Qhubeka",
  reset: "Setha kabusha",
  skip: "Yeqa",
  settings: "Izilungiselelo",
  done: "Kulungile",
  focusMin: "Umsebenzi, imizuzu",
  shortMin: "Ikhefu elifushane, imizuzu",
  longMin: "Ikhefu elide, imizuzu",
  longEvery: "Ikhefu elide — ngemva kwama-pomodoro amangaki",
  sound: "Umsindo ekupheleni",
  restore: "Buyisela 25 / 5 / 15",
  today: (n) => `Ama-pomodoro anamuhla: ${n}`,
  cycle: (i, n) => `I-pomodoro ${i} / ${n}`,
  ended: {
    focus: "I-pomodoro iphelile. Sekuyisikhathi sekhefu.",
    short: "Ikhefu liphelile. Siqhubeke nge-pomodoro elandelayo?",
    long: "Ikhefu elide liphelile. Qala umjikelezo omusha noma nini.",
  },
  note: "Isebenza kule thebhu ngisho nangaphandle kwe-inthanethi, akudingeki ubhalise. Izilungiselelo nenani lanamuhla kuhlala kusiphequluli sakho kuphela.",
};

// ລາວ (27.12.2026): те же слова кнопок — в тексте статьи (lo-articles-2.ts).
const LO: Strings = {
  phase: { focus: "ຕັ້ງສະມາທິ", short: "ພັກສັ້ນ", long: "ພັກຍາວ" },
  tab: { focus: "ສະມາທິ", short: "ພັກ", long: "ພັກຍາວ" },
  start: "ເລີ່ມ",
  pause: "ຢຸດຊົ່ວຄາວ",
  resume: "ເຮັດຕໍ່",
  reset: "ຣີເຊັດ",
  skip: "ຂ້າມ",
  settings: "ຕັ້ງຄ່າ",
  done: "ແລ້ວ",
  focusMin: "ຕັ້ງສະມາທິ (ນາທີ)",
  shortMin: "ພັກສັ້ນ (ນາທີ)",
  longMin: "ພັກຍາວ (ນາທີ)",
  longEvery: "ພັກຍາວຫຼັງຈາກ",
  sound: "ສຽງເມື່ອໝົດເວລາ",
  restore: "ກັບເປັນ 25 / 5 / 15",
  today: (n) => `ມື້ນີ້ ${n} pomodoro`,
  cycle: (i, n) => `Pomodoro ທີ ${i} ຈາກ ${n}`,
  ended: {
    focus: "ຄົບໜຶ່ງ pomodoro ແລ້ວ. ຮອດເວລາພັກ.",
    short: "ໝົດເວລາພັກແລ້ວ. ພ້ອມສຳລັບ pomodoro ຕໍ່ໄປບໍ່?",
    long: "ໝົດເວລາພັກຍາວແລ້ວ. ເລີ່ມຊຸດໃໝ່ໄດ້ເມື່ອພ້ອມ.",
  },
  note: "ໃຊ້ໄດ້ແບບອອບລາຍໃນແທັບນີ້ ບໍ່ຕ້ອງລົງທະບຽນ. ການຕັ້ງຄ່າ ແລະ ຈຳນວນຂອງມື້ນີ້ເກັບໄວ້ໃນບຣາວເຊີຂອງທ່ານເທົ່ານັ້ນ.",
};

const RM: Strings = {
  phase: { focus: "Concentraziun", short: "Curta pausa", long: "Lunga pausa" },
  tab: { focus: "Lavur", short: "Pausa", long: "Lunga pausa" },
  start: "Cumenzar",
  pause: "Pausa",
  resume: "Cuntinuar",
  reset: "Reinizialisar",
  skip: "Sursiglir",
  settings: "Preferenzas",
  done: "Finì",
  focusMin: "Lavur, minutas",
  shortMin: "Curta pausa, minutas",
  longMin: "Lunga pausa, minutas",
  longEvery: "Lunga pausa suenter",
  sound: "Signal a la fin",
  restore: "Enavos sin 25 / 5 / 15",
  today: (n) => `Pomodoros oz: ${n}`,
  cycle: (i, n) => `Pomodoro ${i} da ${n}`,
  ended: {
    focus: "Pomodoro finì. Temp per ina pausa.",
    short: "La pausa è finida. Cumenzain nus il proxim pomodoro?",
    long: "La lunga pausa è finida. Cumenza ina nova runda, cura che ti vuls.",
  },
  note: "Funcziuna en quest tab senza internet e senza registraziun. Las preferenzas ed il dumber dad oz restan mo en tes navigatur.",
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, Math.round(n)));
}

function loadSettings(): Settings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULTS;
    const v = { ...DEFAULTS, ...JSON.parse(raw) } as Settings;
    return {
      focus: clamp(v.focus, 1, 120),
      short: clamp(v.short, 1, 60),
      long: clamp(v.long, 1, 90),
      longEvery: clamp(v.longEvery, 2, 8),
      sound: Boolean(v.sound),
    };
  } catch {
    return DEFAULTS;
  }
}

function saveSettings(s: Settings) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    /* без хранилища — настройки живут до перезагрузки */
  }
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function loadToday(): number {
  try {
    const raw = window.localStorage.getItem(DAY_KEY);
    if (!raw) return 0;
    const v = JSON.parse(raw) as { day: string; n: number };
    return v.day === today() ? v.n : 0;
  } catch {
    return 0;
  }
}

function saveToday(n: number) {
  try {
    window.localStorage.setItem(DAY_KEY, JSON.stringify({ day: today(), n }));
  } catch {
    /* без хранилища — счётчик до перезагрузки */
  }
}

function fmt(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** Три коротких сигнала через Web Audio — без файла. */
function chime() {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.35, 0.7].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.28);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.3);
    });
    window.setTimeout(() => ctx.close(), 1500);
  } catch {
    /* без звука */
  }
}

export function PomodoroTimer({ lang = "en" }: { lang?: Locale }) {
  const t = STRINGS[lang];
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [phase, setPhase] = useState<Phase>("focus");
  /** Сколько помидоров закончено в текущем круге (до длинного перерыва). */
  const [inCycle, setInCycle] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const [remaining, setRemaining] = useState(DEFAULTS.focus * 60_000);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const endAt = useRef(0);
  const baseTitle = useRef<string | null>(null);

  const lengthOf = useCallback((p: Phase, s: Settings) => (p === "focus" ? s.focus : p === "short" ? s.short : s.long) * 60_000, []);

  useEffect(() => {
    const s = loadSettings();
    setSettings(s);
    setRemaining(s.focus * 60_000);
    setTodayCount(loadToday());
    baseTitle.current = document.title;
    return () => {
      if (baseTitle.current) document.title = baseTitle.current;
    };
  }, []);

  const goTo = useCallback(
    (next: Phase, s: Settings) => {
      setPhase(next);
      setRemaining(lengthOf(next, s));
      setRunning(false);
      setStarted(false);
    },
    [lengthOf],
  );

  const finish = useCallback(
    (natural: boolean) => {
      if (natural && settings.sound) chime();
      if (phase === "focus") {
        const n = inCycle + 1;
        if (natural) {
          const c = todayCount + 1;
          setTodayCount(c);
          saveToday(c);
        }
        if (n >= settings.longEvery) {
          setInCycle(settings.longEvery);
          goTo("long", settings);
        } else {
          setInCycle(n);
          goTo("short", settings);
        }
      } else {
        if (phase === "long") setInCycle(0);
        goTo("focus", settings);
      }
      setMessage(natural ? t.ended[phase] : null);
    },
    [phase, inCycle, todayCount, settings, goTo, t],
  );

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const left = endAt.current - Date.now();
      if (left <= 0) {
        setRemaining(0);
        finish(true);
      } else {
        setRemaining(left);
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [running, finish]);

  useEffect(() => {
    if (baseTitle.current === null) return;
    document.title = started ? `${fmt(remaining)} · ${t.tab[phase]}` : baseTitle.current;
  }, [remaining, started, phase, t]);

  function toggle() {
    setMessage(null);
    if (running) {
      setRemaining(Math.max(0, endAt.current - Date.now()));
      setRunning(false);
    } else {
      endAt.current = Date.now() + remaining;
      setRunning(true);
      setStarted(true);
    }
  }

  function reset() {
    setMessage(null);
    goTo(phase, settings);
  }

  function update(patch: Partial<Settings>) {
    const s = { ...settings, ...patch };
    setSettings(s);
    saveSettings(s);
    if (!started) setRemaining(lengthOf(phase, s));
  }

  const total = lengthOf(phase, settings);
  const progress = total > 0 ? 1 - remaining / total : 0;
  const R = 108;
  const C = 2 * Math.PI * R;
  const ring = phase === "focus" ? "var(--color-primary)" : "#10b981";
  const pos = phase === "focus" ? inCycle + 1 : inCycle;

  const field = (label: string, value: number, lo: number, hi: number, key: keyof Settings) => (
    <label className="flex items-center justify-between gap-3 text-sm text-[var(--color-text-secondary)]">
      {label}
      <input
        type="number"
        inputMode="numeric"
        min={lo}
        max={hi}
        value={value}
        onChange={(e) => update({ [key]: clamp(Number(e.target.value) || lo, lo, hi) } as Partial<Settings>)}
        className="w-20 rounded-xl border border-[var(--color-border)] bg-white px-3 py-1.5 text-end tabular-nums text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
      />
    </label>
  );

  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-4 shadow-inner sm:p-6">
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label={t.settings}>
        {(["focus", "short", "long"] as Phase[]).map((p) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={p === phase}
            onClick={() => {
              setMessage(null);
              goTo(p, settings);
            }}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${p === phase ? "bg-[var(--color-primary)] text-white" : "border border-[var(--color-border)] bg-white text-[var(--color-text)]"}`}
          >
            {t.phase[p]}
          </button>
        ))}
      </div>

      <div className="relative mx-auto mt-5 aspect-square w-full max-w-[260px]">
        <svg viewBox="0 0 240 240" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="120" cy="120" r={R} fill="none" stroke="var(--color-border)" strokeWidth="10" />
          <circle
            cx="120"
            cy="120"
            r={R}
            fill="none"
            stroke={ring}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            style={{ transition: running ? "stroke-dashoffset 0.25s linear" : undefined }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-extrabold tabular-nums text-[var(--color-text)]" role="timer" aria-live="off">
            {fmt(remaining)}
          </span>
          <span className="mt-1 text-sm font-semibold text-[var(--color-text-secondary)]">{t.phase[phase]}</span>
        </div>
      </div>

      <div className="mt-2 flex justify-center gap-1.5" aria-label={t.cycle(Math.max(1, Math.min(pos, settings.longEvery)), settings.longEvery)}>
        {Array.from({ length: settings.longEvery }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-full ${i < inCycle ? "bg-[var(--color-primary)]" : "border border-[var(--color-border)] bg-white"}`}
          />
        ))}
      </div>

      <p className="mt-3 min-h-[1.5rem] text-center text-sm font-medium text-[var(--color-text)]" aria-live="polite">
        {message}
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={toggle} className="btn-gradient min-w-[9rem] rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg">
          {running ? t.pause : started ? t.resume : t.start}
        </button>
        <button type="button" onClick={reset} className="rounded-full border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-text)]">
          {t.reset}
        </button>
        <button type="button" onClick={() => finish(false)} className="rounded-full border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-text)]">
          {t.skip}
        </button>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="rounded-full border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-text)]"
        >
          {open ? t.done : t.settings}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-4 grid max-w-sm gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4">
          {field(t.focusMin, settings.focus, 1, 120, "focus")}
          {field(t.shortMin, settings.short, 1, 60, "short")}
          {field(t.longMin, settings.long, 1, 90, "long")}
          {field(t.longEvery, settings.longEvery, 2, 8, "longEvery")}
          <label className="flex items-center justify-between gap-3 text-sm text-[var(--color-text-secondary)]">
            {t.sound}
            <input type="checkbox" checked={settings.sound} onChange={(e) => update({ sound: e.target.checked })} className="h-5 w-5 accent-[var(--color-primary)]" />
          </label>
          <button
            type="button"
            onClick={() => {
              const s = { ...DEFAULTS, sound: settings.sound };
              setSettings(s);
              saveSettings(s);
              if (!started) setRemaining(lengthOf(phase, s));
            }}
            className="justify-self-start text-sm font-semibold text-[var(--color-primary)] underline underline-offset-2"
          >
            {t.restore}
          </button>
        </div>
      )}

      <p className="mt-4 text-center text-sm tabular-nums text-[var(--color-text-secondary)]">{t.today(todayCount)}</p>
      <p className="mt-1 text-center text-xs text-[var(--color-muted)]">{t.note}</p>
    </div>
  );
}
