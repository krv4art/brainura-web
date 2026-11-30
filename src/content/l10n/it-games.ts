// Pagine dei giochi in italiano (30.11.2026, stesso set di EN/RU/UK/DE). Nuclei — docs/growth/seo/pages/games/<key>.it.md.
// Meccaniche dalle pagine inglesi (verificate sul codice dell'app). Nomi dei giochi come nell'app
// (lib/models/brain_training/exercise_names/it.dart). Si dà del «tu».

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-11-30";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Il nome del gioco è spesso la chiave principale: non ripeterlo in alt/didascalia, sulle pagine brevi diventa spam.
  alt: "Schermata del gioco nell'app Brainura",
  caption: "Ecco come appare il gioco nell'app Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять итальянский интерфейс (capture_web.py --lang it).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Gioco Premium",
  text: "I giochi Premium sono inclusi nell'abbonamento Premium.",
};

/** Indirizzi italiani dei test. */
export const T = {
  memory: "/test-cognitivi/test-di-memoria",
  reaction: "/test-cognitivi/test-dei-riflessi",
  schulte: "/test-cognitivi/tabella-di-schulte",
  stroop: "/test-cognitivi/test-di-stroop",
  reading: "/test-cognitivi/test-velocita-di-lettura",
};

export const IT_GAMES: LocalizedGame[] = [
  // ───────────────────────── Cruciverba matematico ─────────────────────────
  {
    key: "math-cross",
    slug: "cruciverba-matematico",
    name: "Cruciverba matematico",
    blurb: "Inserisci i numeri in modo che tornino tutte le operazioni, in riga e in colonna.",
    page: {
      title: "Cruciverba matematico: regole e trucchi per risolverlo",
      description:
        "Cruciverba matematico per adulti: inserisci i numeri della riserva perché tornino tutte le operazioni. Regole, ordine di calcolo, trucchi e livelli.",
      h1: "Cruciverba matematico: regole e trucchi",
      cluster: "Cruciverba matematico · cruciverba numerico · giochi matematici",
      lead:
        "Un cruciverba matematico è un cruciverba fatto di operazioni: ogni riga e ogni colonna è un calcolo, e i numeri della riserva vanno messi nelle caselle vuote in modo che tornino tutte le uguaglianze. Ogni numero della riserva si usa esattamente una volta.",
      howToPlay: [
        { title: "Guarda la griglia", text: "Ogni riga e ogni colonna è un'operazione." },
        { title: "Inserisci un numero", text: "Tocca un numero nella riserva, poi una casella vuota." },
        { title: "Ogni numero una volta", text: "Tocca un numero già messo per toglierlo. Un numero sbagliato torna nella riserva." },
        { title: "Da sinistra a destra", text: "Le operazioni si leggono da sinistra a destra e dall'alto in basso, senza precedenza della moltiplicazione." },
      ],
      sections: [
        {
          id: "esempio",
          h2: "Un esempio risolto passo per passo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Riga: □ + 4 = 9", text: "Manca un solo numero e si trova subito: 9 − 4 = **5**." },
                { title: "Colonna: 5 × □ = 15", text: "Il cinque è già all'incrocio, quindi nella casella vuota va **3**." },
                { title: "Controlla la riserva", text: "Se nella riserva c'è un solo tre, la casella è fatta e passi agli altri numeri." },
              ],
            },
            { t: "p", text: "Sul sito il cruciverba non si gioca: il gioco è nell'app Brainura, qui trovi regole e trucchi per risolverlo." },
          ],
        },
        {
          id: "cosa-allena",
          h2: "Cosa allena questo gioco matematico",
          blocks: [
            {
              t: "p",
              text: "Pochi calcoli, molto incastro: ogni numero deve funzionare in due operazioni insieme, in riga e in colonna. Passi di continuo dal calcolo alla verifica, tenendo a mente quali numeri della riserva hai già usato.",
            },
            {
              t: "compare",
              good: { title: "Cosa lo rende appassionante", items: ["Non solo calcolare, ma scegliere il numero giusto", "Gli incroci tra le operazioni sono indizi", "Gli errori si vedono subito: il numero torna indietro"] },
              bad: { title: "Cosa non aspettarti", items: ["Calcoli in colonna come a scuola", "Tirare a indovinare non aiuta: la riserva è limitata", "Vittorie facili ai livelli alti"] },
            },
          ],
        },
        {
          id: "ordine",
          h2: "La regola che sorprende",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Niente precedenza delle operazioni",
              text: "Ogni operazione si calcola rigorosamente nell'ordine in cui è scritta: **3 + 4 × 2 = 14**, perché 3 + 4 = 7 e poi 7 × 2 = 14.",
            },
            shot("Cruciverba matematico", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "livelli",
          h2: "Come crescono i livelli",
          blocks: [
            {
              t: "table",
              head: ["Livello", "Operazioni"],
              rows: [
                ["1–4", "Addizione"],
                ["5–12", "+ sottrazione"],
                ["13–24", "+ moltiplicazione"],
                ["dal 25", "+ divisione"],
              ],
            },
            { t: "p", text: "Le griglie passano **da 7 a 14 operazioni**: più caselle vuote, numeri più grandi e catene di calcoli più lunghe." },
          ],
        },
        {
          id: "risolvere",
          h2: "Come risolvere un cruciverba numerico",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Parti da una casella sola", text: "In un'operazione a cui manca un solo numero, la casella si calcola direttamente." },
                { title: "Usa la riserva", text: "Ogni numero compare una volta. Se in una casella sta un solo numero della riserva, mettilo: così sparisce dalle altre." },
                { title: "Gli incroci sono la chiave", text: "Un numero all'incrocio di due operazioni deve funzionare sia in riga sia in colonna." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Che cos'è un cruciverba matematico?", a: "Una griglia in cui righe e colonne formano operazioni invece di parole. I numeri mancanti vanno inseriti in modo che ogni uguaglianza sia vera." },
        { q: "Come si risolve un cruciverba matematico?", a: "Comincia dalle operazioni a cui manca un solo numero, poi confronta con la riserva: ogni numero si usa una volta. Gli incroci tra due operazioni aiutano a scartare i candidati sbagliati." },
        { q: "Perché qui 3 + 4 × 2 fa 14?", a: "Ogni operazione della griglia si calcola rigorosamente da sinistra a destra, senza precedenza: prima 3 + 4 = 7, poi 7 × 2 = 14." },
        { q: "Il cruciverba matematico è gratis?", a: "È un gioco Premium, incluso nell'abbonamento Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Fusione di numeri) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "gioco-2048",
    name: "Fusione di numeri",
    blurb: "Fai scorrere le tessere, unisci i numeri uguali e arriva il più in alto possibile.",
    page: {
      title: "2048 online: regole, strategia e trucchi per il record",
      description:
        "Gioco 2048 online: come si gioca, come si uniscono le tessere e la strategia dell'angolo. «Fusione di numeri» in Brainura, senza timer e senza pubblicità.",
      h1: "2048 online: regole, strategia, record",
      cluster: "2048 · gioco 2048 · 2048 online · strategia 2048",
      lead:
        "Nel 2048 online sposti tutte le tessere insieme, i numeri uguali si uniscono nella loro somma e l'obiettivo è la tessera più grande possibile prima che la griglia si riempia. La strategia più importante è semplice: tieni la tessera più grande in un angolo.",
      howToPlay: [
        { title: "Scorri", text: "Con le frecce sposti tutte le tessere insieme in una direzione." },
        { title: "Unisci", text: "Due tessere uguali che si scontrano diventano una con il valore doppio: 2 + 2 = 4, 4 + 4 = 8 e così via." },
        { title: "Nuova tessera", text: "Dopo ogni mossa compare una piccola tessera nuova in una casella vuota." },
        { title: "Sempre più in alto", text: "La partita finisce quando nessuna mossa cambia più la griglia. Il risultato è la tessera più grande." },
      ],
      sections: [
        {
          id: "punti",
          h2: "2048 online in Brainura: punti e stelle",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "tessera per ★" },
                { value: "512", label: "tessera per ★★" },
                { value: "1024", label: "tessera per ★★★" },
              ],
            },
            {
              t: "p",
              text: "Nel 2048 di Brainura non ci sono livelli: ogni partita è lo stesso rompicapo e la difficoltà sta nella griglia. **Non c'è timer né limite di mosse**, per questo «Fusione di numeri» è il gioco tranquillo tra quelli di Brainura. Premia chi pianifica qualche mossa avanti, non la reazione rapida.",
            },
            shot("Fusione di numeri", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategia",
          h2: "Strategia 2048: come vincere",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Scegli un angolo", text: "Tieni lì la tessera più grande. Quasi tutte le buone partite si costruiscono su un angolo, con i numeri grandi lungo un bordo." },
                { title: "Muoviti in due o tre direzioni", text: "A volte devi allontanarti dall'angolo: allora una tessera piccola può prendere il posto di quella grande." },
                { title: "Tieni pieno il bordo", text: "Se la fila delle tessere grandi è sempre piena, le mosse laterali non rovinano l'ordine." },
                { title: "Unisci presto le piccole", text: "I 2 e i 4 sparsi riempiono in fretta la griglia e chiudono la partita." },
              ],
            },
            {
              t: "compare",
              good: { title: "Da fare", items: ["Costruire una fila decrescente lungo un bordo", "Pensare una mossa avanti prima di ogni scorrimento", "Sistemare presto le tessere piccole"] },
              bad: { title: "Da evitare", items: ["Scorrere in tutte e quattro le direzioni", "Tirare fuori la tessera grande dall'angolo", "Accumulare tessere piccole"] },
            },
          ],
        },
        {
          id: "esempio",
          h2: "Come si uniscono le tessere nel 2048: una mossa d'esempio",
          blocks: [
            {
              t: "table",
              head: ["Mossa", "Fila sulla griglia", "Cosa succede"],
              rows: [
                ["Inizio", "2 · 2 · 4 · 8", "Quattro tessere in fila"],
                ["Scorri a sinistra", "4 · 4 · 8 · —", "I due 2 diventano 4, il resto avanza"],
                ["Di nuovo a sinistra", "8 · 8 · — · —", "I due 4 diventano 8"],
                ["Di nuovo a sinistra", "16 · — · — · —", "I due 8 diventano 16"],
              ],
              note: "In una mossa una tessera si unisce al massimo una volta, per questo la catena richiede tre mosse.",
            },
          ],
        },
        {
          id: "storia",
          h2: "Da dove viene il gioco 2048",
          blocks: [
            {
              t: "p",
              text: "I giochi a tessere che si uniscono sono diventati popolarissimi nel 2014, dopo un gioco web open source in cui l'obiettivo è la tessera 2048, ispirato a giochi per telefono precedenti. Le regole si imparano in pochi secondi, la pianificazione si rivela sorprendentemente profonda.",
            },
          ],
        },
      ],
      faq: [
        { q: "«Fusione di numeri» è lo stesso che 2048?", a: "Le regole sono le stesse: scorrere, unire i numeri uguali e non lasciare che la griglia si riempia. In Brainura le stelle arrivano con le tessere 256, 512 e 1024, non solo con il 2048." },
        { q: "C'è un timer?", a: "No. Né timer né limite di mosse: puoi pensare a ogni mossa con calma." },
        { q: "Come si vince a 2048 e qual è la strategia migliore?", a: "Tieni la tessera più grande in un angolo, costruisci lungo quel bordo una fila decrescente ed evita le mosse che tirano fuori la tessera grande dall'angolo." },
        { q: "Cosa allena il gioco 2048?", a: "La pianificazione di più mosse e l'attenzione alla griglia. Come per ogni rompicapo, il guadagno resta per lo più nel gioco stesso: dati su benefici per le abilità quotidiane quasi non ce ne sono." },
        { q: "Il gioco è gratis?", a: "Sì, «Fusione di numeri» in Brainura è gratis e senza pubblicità." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "regole-del-sudoku",
    name: "Sudoku",
    blurb: "Il classico 9×9, il sudoku diagonale e il sudoku pari-dispari, senza pubblicità.",
    page: {
      title: "Regole del sudoku e trucchi per risolverlo, senza pubblicità",
      description:
        "Regole del sudoku, le tre tecniche più utili per risolverlo e i livelli. Sudoku in Brainura senza pubblicità: classico, diagonale e pari-dispari, con note.",
      h1: "Regole del sudoku e i tre trucchi che contano",
      cluster: "regole del sudoku · come risolvere un sudoku · trucchi sudoku · sudoku diagonale",
      lead:
        "Le regole del sudoku sono semplici: riempi ogni riga, ogni colonna e ogni quadrato 3×3 con le cifre da 1 a 9, senza ripetizioni. Comincia dalle caselle in cui sta una sola cifra, poi cerca le cifre che nel riquadro hanno un solo posto libero: così risolvi la maggior parte dei sudoku.",
      howToPlay: [
        { title: "Riempi la griglia", text: "In ogni riga, colonna e quadrato 3×3 ci sono le cifre da 1 a 9." },
        { title: "Nessuna ripetizione", text: "Una cifra non può ripetersi né in riga, né in colonna, né nel quadrato." },
        { title: "Come preferisci", text: "Prima la casella e poi la cifra, oppure prima la cifra e poi le caselle. Il tastierino è subito sotto la griglia." },
        { title: "Note e annulla", text: "Annota i candidati e annulla qualsiasi mossa. Una cifra sbagliata viene tolta dalla griglia." },
      ],
      sections: [
        {
          id: "tecniche",
          h2: "Come risolvere un sudoku: tre tecniche che valgono la pena",
          blocks: [
            {
              t: "table",
              head: ["Tecnica", "Come funziona"],
              rows: [
                ["**Singolo nascosto**", "Guarda una cifra alla volta. Se il 7 in un quadrato può andare in una sola casella, va lì, anche se la casella ha altri candidati."],
                ["**Singolo nudo**", "Se in una casella resta una sola cifra possibile, scrivila."],
                ["**Coppia**", "Due caselle di una riga in cui stanno solo le stesse due cifre: quelle cifre si eliminano dalle altre caselle della riga."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trucchi sudoku per le varianti",
              text: "Nel sudoku diagonale le diagonali sono altre due «righe»: controllale allo stesso modo. Nel sudoku pari-dispari il segno «pari» o «dispari» dimezza i candidati di una casella ancora prima di cominciare.",
            },
          ],
        },
        {
          id: "livelli",
          h2: "Regole del sudoku nelle varianti: dal facile al diagonale",
          blocks: [
            {
              t: "table",
              head: ["Livello", "Rompicapo", "Cosa cambia"],
              rows: [
                ["1–10", "Classico", "46 cifre date, senza timer: basta una lettura attenta"],
                ["11–30", "Classico", "Meno cifre date, arriva un limite di tempo"],
                ["31–50", "**Sudoku diagonale**", "Anche le due diagonali principali contengono le cifre da 1 a 9"],
                ["dal 51", "**Sudoku pari-dispari**", "Ogni casella vuota è segnata come pari o dispari"],
                ["I più alti", "Misti", "Modalità alternate, poco più di venti cifre date"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "pubblicità, proprio nessuna" },
                { value: "1", label: "soluzione per rompicapo, trovabile con la logica" },
                { value: "Gratis", label: "uno dei 13 giochi gratuiti" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "perche",
          h2: "Cosa dà il sudoku ogni giorno",
          blocks: [
            {
              t: "p",
              text: "Il sudoku non richiede calcoli, solo logica: ogni cifra inserita è una piccola deduzione. Un modo tranquillo e coinvolgente per concentrarsi qualche minuto. Come per ogni rompicapo, il guadagno sta soprattutto nel sudoku stesso; che si trasferisca ad altre abilità non è dimostrato. E se cerchi un'app di sudoku senza pubblicità e con le note, Brainura ce l'ha.",
            },
          ],
        },
      ],
      faq: [
        { q: "Quali sono le regole del sudoku?", a: "La griglia 9×9 è divisa in nove quadrati 3×3. In ogni riga, ogni colonna e ogni quadrato ogni cifra da 1 a 9 deve comparire esattamente una volta." },
        { q: "Come si risolve un sudoku velocemente?", a: "Inserisci prima tutte le caselle con un solo candidato, poi cerca i singoli nascosti, cifra per cifra. Le note evitano di tenere i candidati a mente, e il tasto annulla toglie la paura di sbagliare." },
        { q: "Esiste un'app di sudoku senza pubblicità?", a: "Brainura non ha pubblicità. Il sudoku è gratis, come altri 12 giochi; Premium sblocca il resto dei 26 giochi." },
        { q: "Che cos'è il sudoku diagonale?", a: "Una variante in cui, oltre a righe, colonne e quadrati, anche le due diagonali principali contengono una volta sola ciascuna cifra da 1 a 9." },
        { q: "Ogni sudoku ha una sola soluzione?", a: "Sì, ogni rompicapo ha esattamente una soluzione, e la si trova con la logica." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gruppi di parole (associazione di parole) ─────────────────────────
  {
    key: "word-groups",
    slug: "associazione-di-parole",
    name: "Gruppi di parole",
    blurb: "Dividi le parole sul tabellone in gruppi di significato nascosti.",
    page: {
      title: "Gioco di associazione di parole: trova i gruppi nascosti",
      description:
        "«Gruppi di parole» in Brainura: dividi le parole in gruppi nascosti. Le parole trappola stanno in due gruppi. Regole e consigli per risolverlo.",
      h1: "Associazione di parole: trova i gruppi nascosti",
      cluster: "associazione di parole · gioco di associazione di parole · raggruppa parole",
      lead:
        "In «Gruppi di parole» ogni parola sul tabellone appartiene a un solo gruppo nascosto, e il tuo compito è trovarli tutti. Il bello è che alcune parole sembrano stare benissimo in due gruppi.",
      howToPlay: [
        { title: "Guarda il tabellone", text: "Ogni parola appartiene a un gruppo nascosto." },
        { title: "Scegli un gruppo", text: "Tocca le parole di un gruppo. Il gruppo si blocca quando scegli l'ultima parola." },
        { title: "Sbagliato?", text: "Una scelta errata lampeggia in rosso e si azzera." },
        { title: "Livelli più alti", text: "Più avanti arrivano parole in più senza gruppo, categorie più simili e un timer." },
      ],
      sections: [
        {
          id: "difficolta",
          h2: "Da dove viene la difficoltà: trappole e categorie simili",
          blocks: [
            { t: "p", text: "In «Gruppi di parole» la difficoltà non cresce con il numero di parole, ma con le **trappole**:" },
            {
              t: "ul",
              items: [
                "**Parole con due significati**, che stanno credibilmente in due categorie dello stesso tabellone.",
                "**Categorie simili**, che quasi si sovrappongono nel significato.",
                "**Parole in più**, che non appartengono a nessun gruppo.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Il gruppo ovvio è spesso una trappola",
              text: "Cerca prima un gruppo senza parole dubbie e lascia per dopo quello che ti tenta.",
            },
            shot("Gruppi di parole", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "esempi",
          h2: "Le trappole con qualche esempio",
          blocks: [
            {
              t: "table",
              head: ["Parola", "In quali gruppi potrebbe stare"],
              rows: [
                ["**PESCA**", "Frutti, oppure attività all'aperto"],
                ["**RISO**", "Cereali, oppure reazioni come pianto e sorriso"],
                ["**LIRA**", "Vecchie monete, oppure strumenti musicali"],
                ["**CALCIO**", "Sport, oppure elementi chimici e minerali"],
              ],
              note: "Parole d'esempio, non un pezzo di un tabellone vero: mostrano come un doppio significato diventa una trappola.",
            },
          ],
        },
        {
          id: "risolvere",
          h2: "Gioco di associazione di parole: come risolvere un tabellone",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Trova le parole univoche", text: "Una parola con un solo significato rivela con sicurezza la categoria." },
                { title: "Cerca i doppi significati", text: "Le parole che possono essere nome e verbo, o che stanno in due temi, sono le trappole." },
                { title: "Conta", text: "Se sembra esserci un gruppo ma con una parola di troppo, una di quelle appartiene a un altro gruppo." },
                { title: "La più difficile alla fine", text: "Quando le altre sono sistemate, spesso si risolve da sola." },
              ],
            },
          ],
        },
        {
          id: "lingue",
          h2: "Un gioco a sé per ogni lingua",
          blocks: [
            {
              t: "p",
              text: "Le banche di parole non sono traduzioni. Ogni lingua ha parole e categorie scritte apposta, perché le buone trappole funzionano solo dentro una lingua: giochi di parole e doppi significati sopravvivono di rado a una traduzione. La banca italiana è stata costruita a partire da parole italiane ambigue.",
            },
          ],
        },
      ],
      faq: [
        { q: "Che cos'è un gioco di associazione di parole?", a: "Un gioco in cui le parole si collegano per significato: per categoria, tema o caratteristica comune. In «Gruppi di parole» assegni le parole del tabellone ai gruppi a cui appartengono." },
        { q: "Perché una parola sta in due gruppi?", a: "È voluto. Le parole che sembrano giuste per due categorie sono la principale fonte di difficoltà. Solo una suddivisione mette ogni parola nel gruppo giusto." },
        { q: "«Gruppi di parole» è gratis?", a: "Sì, «Gruppi di parole» in Brainura è gratis e senza pubblicità." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Abbina le carte (gioco delle coppie) ─────────────────────────
  {
    key: "card-match",
    slug: "gioco-delle-coppie",
    name: "Abbina le carte",
    blurb: "Scopri le carte e trova tutte le coppie uguali.",
    page: {
      title: "Gioco delle coppie online: gioco di memoria con le carte",
      description:
        "Gioco delle coppie online per adulti: memorizza le carte, scoprine due alla volta e trova tutte le coppie. Griglie da 4×4 a 8×8 e consigli per ricordare di più.",
      h1: "Gioco delle coppie online: un gioco di memoria per adulti",
      cluster: "gioco delle coppie · trova le coppie · giochi di memoria",
      lead:
        "«Abbina le carte» è il classico gioco delle coppie pensato per gli adulti: per qualche secondo vedi le carte scoperte, poi ne giri due alla volta e cerchi tutte le coppie con il minor numero di errori possibile.",
      howToPlay: [
        { title: "Memorizza", text: "All'inizio del turno tutte le carte restano scoperte per poco. Ricordane il più possibile." },
        { title: "Girane due", text: "Le carte si coprono. Toccane due per scoprirle." },
        { title: "Coppia o indizio", text: "Se sono uguali restano scoperte. Se no si girano di nuovo, ma ora conosci due posizioni in più." },
        { title: "Svuota la griglia", text: "Trova tutte le coppie con meno errori possibile: meno tentativi a vuoto, migliore il risultato." },
      ],
      sections: [
        {
          id: "livelli",
          h2: "Come crescono i livelli",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "coppie: dalla griglia 4×4 alla 8×8" },
                { value: "3 s → 1 s", label: "per memorizzare prima che si coprano" },
                { value: "Gratis", label: "nell'app, senza pubblicità" },
              ],
            },
            {
              t: "table",
              head: ["Griglia", "Coppie", "Cosa serve"],
              rows: [
                ["**4×4**, livello 1", "8", "Le carte si ricordano facilmente."],
                ["Griglie medie", "crescono passo dopo passo", "Ricordare bene poche carte invece di tutte in modo vago."],
                ["**8×8**, livelli più alti", "32", "Metodo: guardare fila per fila e tenere ogni carta vista."],
              ],
            },
            {
              t: "p",
              text: "Il livello segue il tuo risultato: se giochi bene sale, in una giornata storta scende un po'. Sulle griglie grandi non girare una carta a caso se conosci già una coppia sicura.",
            },
            shot("Abbina le carte", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "consigli",
          h2: "Come ricordare più carte",
          blocks: [
            {
              t: "ul",
              items: [
                "**Poche ma sicure.** Nell'anteprima memorizza una fila o un angolo. Chi vuole prendere tutta la griglia di solito non ricorda niente di affidabile.",
                "**Dai un nome a quello che vedi.** «Gatto, in alto a sinistra» detto a mente resiste meglio della sola immagine.",
                "**Prima i bordi.** Angoli e bordi si ricordano più facilmente delle caselle al centro di una griglia grande.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Il trucco della «coppia regalata»",
              text: "Nessuna coppia nota? Scopri prima una carta che **non hai ancora visto**. Se corrisponde a una che ricordi, la coppia è tua.",
            },
          ],
        },
        {
          id: "cosa-allena",
          h2: "Gioco delle coppie: cosa allena questo gioco di memoria",
          blocks: [
            {
              t: "p",
              text: "Questo gioco si appoggia alla **memoria di lavoro visiva**, il magazzino a breve termine per com'era fatta una cosa e dove stava. Ogni tentativo a vuoto aggiunge una carta e un posto da tenere a mente finché non trovi la coppia.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Trovare le coppie migliora la memoria nella vita di tutti i giorni.",
                  fact: "L'allenamento migliora in modo affidabile il risultato nel gioco; prove di un trasferimento alla memoria quotidiana quasi non ce ne sono.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Quanto è ampio il tuo span di memoria?",
              text: "Fai il test di memoria online gratis: cifre in avanti e all'indietro o una sequenza sulla griglia.",
              button: "Vai al test",
            },
          ],
        },
      ],
      faq: [
        { q: "Il gioco delle coppie va bene anche per gli adulti?", a: "Sì: è un modo semplice e piacevole di mettere alla prova la memoria visiva a breve termine, e le griglie grandi sono difficili anche per chi gioca spesso. Aspettati progressi nel gioco; le promesse di migliorare la memoria quotidiana la ricerca non le conferma." },
        { q: "Quante carte ha il gioco?", a: "In Brainura il gioco parte con 16 carte (8 coppie) e ai livelli più alti arriva a 64 carte (32 coppie)." },
        { q: "Il gioco è gratis?", a: "Sì. «Abbina le carte» è uno dei 13 giochi gratuiti di Brainura, senza pubblicità." },
        { q: "Qual è la strategia migliore nel gioco delle coppie?", a: "Nell'anteprima memorizza bene alcune posizioni, scopri carte nuove prima di tirare a indovinare e prendi subito una coppia nota. Sulle griglie grandi il metodo batte il caso." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Anagrammi ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrammi",
    name: "Anagrammi",
    blurb: "Forma una parola con le lettere mescolate prima che scada il tempo.",
    page: {
      title: "Anagrammi: il gioco per formare parole con le lettere",
      description:
        "Gioco di anagrammi per adulti: forma parole con le lettere mescolate finché corre il tempo. Livelli e trucchi per risolvere gli anagrammi più in fretta.",
      h1: "Anagrammi: una parola dalle lettere mescolate",
      cluster: "anagrammi · gioco anagrammi · formare parole con lettere",
      lead:
        "Negli anagrammi ricevi un gruppo di lettere mescolate e cerchi la parola che vi si nasconde prima che scada il tempo. Una partita è breve, ma smettere è difficile.",
      howToPlay: [
        { title: "Osserva", text: "Guarda le lettere mescolate e trova la parola che formano." },
        { title: "Scrivi", text: "Digita la risposta e inviala." },
        { title: "Aiuto", text: "Nei primi 50 livelli puoi chiedere un suggerimento." },
        { title: "Sii veloce", text: "Ogni parola ha il suo timer. Risolvine il più possibile." },
      ],
      sections: [
        {
          id: "livelli",
          h2: "Come diventano più difficili i livelli",
          blocks: [
            {
              t: "table",
              head: ["Livello", "Parole", "Cosa cambia"],
              rows: [
                ["1–10", "Semplici, quotidiane", "Circa un minuto per parola"],
                ["11–30", "Medie", "Meno tempo"],
                ["31–40", "Difficili", "Ancora meno tempo"],
                ["41–50", "Difficili", "**Lettere in più** che non fanno parte della parola"],
                ["51+", "Difficili", "Lettere in più, **niente suggerimenti**, in cima meno di 20 secondi"],
              ],
            },
            {
              t: "p",
              text: "Dal livello 41 non tutte le lettere visibili servono, dal 51 non c'è più aiuto. Insieme, queste due cose trasformano un gioco di parole rilassato in una vera prova di vocabolario sotto pressione.",
            },
            shot("Anagrammi", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "risolvere",
          h2: "Come risolvere gli anagrammi più in fretta",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Stacca i suffissi", text: "Cerca -zione, -mento, -ista, -ezza, -oso. Messi da parte, resta un pezzo breve e semplice." },
                { title: "Trova i gruppi di lettere", text: "Gruppi come gl, gn, sc, ch, gh stanno spesso insieme. Provali all'inizio o alla fine della parola." },
                { title: "Alterna", text: "Separa a mente vocali e consonanti e prova lo schema «consonante – vocale»: in italiano funziona più spesso di quanto pensi." },
                { title: "Ad alta voce", text: "Le lettere pronunciate in un nuovo ordine rivelano la parola prima di uno sguardo concentrato." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Un esempio risolto",
              text: "**TOMIVENOM** → metti da parte M, E, N, T, O → restano M, O, V, I → **MOVI** + MENTO = **MOVIMENTO**.",
            },
          ],
        },
        {
          id: "perche",
          h2: "Perché i giochi di parole piacciono alla mente",
          blocks: [
            {
              t: "p",
              text: "Formare parole con lettere date ti costringe a cercare una parola nella memoria per una strada insolita: non dal significato alla parola, ma da una manciata di lettere alla parola che ci sta dentro. È proprio questa ricerca a rendere così soddisfacente il momento in cui la trovi.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Giocare con regolarità rende più rapida la ricerca di gruppi di lettere e parole. È una bella abitudine, non una terapia: secondo gli studi sui giochi per la mente, i miglioramenti restano per lo più nel compito allenato.",
            },
          ],
        },
      ],
      faq: [
        { q: "Che cos'è un anagramma?", a: "Una parola o frase ottenuta riordinando le lettere di un'altra, usando ogni lettera una volta sola. «Roma» e «amor», «mare» e «rame» sono anagrammi l'una dell'altra." },
        { q: "C'è un limite di tempo?", a: "Sì. Ogni parola ha il suo timer: circa un minuto ai livelli facili e meno di 20 secondi a quelli più alti." },
        { q: "È un risolutore di anagrammi?", a: "No, è un gioco: la parola la formi tu. I risolutori che trovano parole con le lettere sono un altro strumento." },
        { q: "Gli anagrammi sono gratis?", a: "Sì, «Anagrammi» è uno dei giochi gratuiti di Brainura, senza pubblicità." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Calcolo rapido (calcolo mentale) ─────────────────────────
  {
    key: "quick-math",
    slug: "calcolo-mentale",
    name: "Calcolo rapido",
    blurb: "Calcolo mentale a tempo: dalle somme semplici alle operazioni in più passaggi.",
    page: {
      title: "Calcolo mentale: esercizi a tempo per adulti",
      description:
        "Esercizi di calcolo mentale per adulti: operazioni a tempo, dalle somme semplici alla divisione. Livelli e trucchi per contare a mente più in fretta.",
      h1: "Calcolo mentale: l'allenamento «Calcolo rapido»",
      cluster: "calcolo mentale · esercizi di calcolo mentale · calcolo mentale veloce",
      lead:
        "Con «Calcolo rapido» hai un'operazione, alcune risposte tra cui scegliere e un timer. Scegli la risposta giusta il più in fretta possibile: la velocità vale punti bonus.",
      howToPlay: [
        { title: "Leggi", text: "L'operazione compare in alto sullo schermo." },
        { title: "Scegli la risposta", text: "Tocca quella giusta tra le risposte proposte." },
        { title: "Non perdere tempo", text: "La velocità dà punti bonus per ogni risposta giusta." },
        { title: "Il bilancio", text: "A fine turno vedi precisione e punti." },
      ],
      sections: [
        {
          id: "livelli",
          h2: "Come crescono i livelli",
          blocks: [
            {
              t: "table",
              head: ["Livello", "Operazioni", "Risposte tra cui scegliere"],
              rows: [
                ["1–10", "Addizione, numeri piccoli", "3–4"],
                ["11–30", "+ sottrazione", "di più man mano che sale il livello"],
                ["31–40", "+ moltiplicazione", "di più man mano che sale il livello"],
                ["41+", "+ divisione; in cima numeri fino a 200", "fino a 6"],
              ],
            },
            {
              t: "p",
              text: "Con sei risposte la stima da sola non basta più. Il livello segue i tuoi risultati, quindi l'allenamento ti tiene dove devi concentrarti ma puoi ancora vincere.",
            },
            shot("Calcolo rapido", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trucchi",
          h2: "Calcolo mentale veloce: i trucchi",
          blocks: [
            {
              t: "table",
              head: ["Trucco", "Esempio"],
              rows: [
                ["**Arrotonda e correggi**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Scomponi il numero**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Prima stima**", "Con le risposte a scelta, una stima grossolana spesso ne esclude subito la maggior parte"],
                ["**Impara i valori di riferimento**", "I quadrati fino a 15 e i multipli di 25 e 12 rendono immediate molte operazioni"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Prima la precisione, poi la velocità. Una risposta sbagliata e veloce costa più di una giusta un po' più lenta.",
            },
          ],
        },
        {
          id: "perche",
          h2: "Esercizi di calcolo mentale: perché un adulto dovrebbe farli",
          blocks: [
            {
              t: "p",
              text: "Contare a mente è un'abilità come le altre: un esercizio breve e regolare lo rende più veloce e facile. Ti serve quando dividi il conto al bar, confronti i prezzi o controlli un numero al lavoro.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Considera l'allenamento come pratica di un'abilità utile, non come un «potenziamento del cervello»: gli studi sul brain training trovano i miglioramenti più chiari proprio nel compito allenato.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "E quanto sono pronti i tuoi riflessi?",
              text: "Fai il test dei riflessi gratis: clicca appena il riquadro diventa verde.",
              button: "Vai al test",
            },
          ],
        },
      ],
      faq: [
        { q: "Quale allenamento è adatto agli adulti?", a: "Uno che si adatta al livello e mette un po' di pressione di tempo. «Calcolo rapido» in Brainura fa entrambe le cose, e il «Cruciverba matematico» aggiunge un rompicapo in cui ogni numero deve funzionare in due operazioni." },
        { q: "Quali operazioni ci sono?", a: "Prima l'addizione, poi la sottrazione (dal livello 11), la moltiplicazione (dal 31) e la divisione (dal 41)." },
        { q: "Come si impara a fare calcoli a mente velocemente?", a: "Un breve esercizio quotidiano più qualche trucco: arrotondare e correggere, scomporre i numeri e i valori di riferimento come i quadrati fino a 15. Punta prima sulla precisione, la velocità arriva dopo." },
        { q: "«Calcolo rapido» è gratis?", a: "Sì, è uno dei giochi gratuiti di Brainura, senza pubblicità." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
