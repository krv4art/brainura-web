// Pagine dei giochi in italiano, parte 2 (30.11.2026). Nuclei — docs/growth/seo/pages/games/<key>.it.md.

import type { LocalizedGame } from "./index";
import { PREMIUM, T, shot } from "./it-games";

const U = "2026-11-30";

export const IT_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Quartieri (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Quartieri",
    blurb: "Il rompicapo giapponese Shikaku: dividi la griglia in rettangoli seguendo i numeri.",
    page: {
      title: "Shikaku: regole del rompicapo giapponese e come risolverlo",
      description:
        "Lo Shikaku è un gioco di logica giapponese: dividi la griglia in rettangoli con l'area uguale al numero che contengono. Regole, trucchi e livelli.",
      h1: "Shikaku: il rompicapo dei rettangoli",
      cluster: "Shikaku · rompicapo giapponesi · giochi di logica con rettangoli",
      lead:
        "Lo Shikaku è un gioco di logica giapponese: dividi la griglia in rettangoli in modo che ognuno contenga esattamente un numero e che quel numero sia uguale all'area del rettangolo. Si contano solo caselle, il resto è logica. In Brainura il gioco si chiama «Quartieri».",
      howToPlay: [
        { title: "Disegna", text: "Trascina il dito sulla griglia per disegnare un rettangolo." },
        { title: "Un numero ciascuno", text: "In ogni rettangolo c'è esattamente un numero." },
        { title: "Area = numero", text: "Il numero di caselle è uguale a quel numero." },
        { title: "Riempi tutto", text: "Copri tutta la griglia senza buchi né sovrapposizioni. Tocca un rettangolo per toglierlo." },
      ],
      sections: [
        {
          id: "forme",
          h2: "Quali rettangoli permette ogni numero",
          blocks: [
            {
              t: "table",
              head: ["Numero", "Rettangoli possibili", "Come aiuta"],
              rows: [
                ["1", "1×1", "Sempre una casella: disegnalo subito"],
                ["4", "1×4, 2×2, 4×1", "Tre forme, spesso ne va bene una sola"],
                ["5, 7 (numeri primi)", "1×5, 5×1 · 1×7, 7×1", "Solo strisce dritte: al massimo due direzioni"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Quattro forme: aspetta che i vicini siano decisi"],
              ],
            },
            shot("Quartieri", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "risolvere",
          h2: "Come risolvere lo Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Parti dall'ovvio", text: "Gli 1 e i numeri chiusi in un angolo o tra altri numeri spesso hanno una sola forma possibile." },
                { title: "Guarda le caselle vuote", text: "Se una casella la raggiunge solo il rettangolo di un numero, appartiene a quel numero. Spesso è questo a sbloccare un rompicapo difficile." },
                { title: "Usa i numeri primi", text: "5 o 7 sono solo una striscia dritta: controlli al massimo due direzioni." },
                { title: "Ricontrolla dopo ogni mossa", text: "Ogni rettangolo toglie possibilità ai vicini. Guarda quali numeri accanto ora sono univoci." },
              ],
            },
          ],
        },
        {
          id: "livelli",
          h2: "Livelli e origine del rompicapo giapponese",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "le prime griglie, molti indizi" },
                { value: "10×10", label: "le griglie più alte, meno indizi" },
                { value: "1", label: "soluzione per schema, senza tirare a indovinare" },
              ],
            },
            {
              t: "p",
              text: "Le griglie crescono passando per 6×6, 7×7 e 8×8 fino a 9×9 e 10×10. Il rompicapo viene dal Giappone, dove l'hanno reso famoso le riviste di enigmistica; nel mondo si chiama **Shikaku** («dividere in quadrati»), in Brainura «Quartieri».",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Quali sono le regole dello Shikaku?", a: "Dividi la griglia in rettangoli in modo che ognuno contenga esattamente un numero e che la sua area sia uguale a quel numero. Ogni casella appartiene a un solo rettangolo." },
        { q: "Bisogna tirare a indovinare?", a: "No. Ogni schema in Brainura ha esattamente una soluzione, che si trova con la sola logica." },
        { q: "Quali rompicapi giapponesi somigliano allo Shikaku?", a: "Della stessa famiglia di rompicapi numerici su griglia fanno parte il sudoku e il kakuro. Il sudoku c'è anche in Brainura." },
        { q: "«Quartieri» è gratis?", a: "È un gioco Premium, incluso nell'abbonamento Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Disegno allo specchio ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "disegno-allo-specchio",
    name: "Disegno allo specchio",
    blurb: "Disegna la seconda metà dell'immagine, simmetrica rispetto all'asse.",
    page: {
      title: "Disegno allo specchio: completa la metà simmetrica",
      description:
        "Disegno allo specchio, un gioco di ragionamento spaziale: completa la metà simmetrica dell'immagine rispetto all'asse, casella dopo casella. Livelli e consigli.",
      h1: "Disegno allo specchio: completa il disegno simmetrico",
      cluster: "disegno allo specchio · disegno simmetrico · completare la figura simmetrica",
      lead:
        "Metà di un'immagine è disegnata su una griglia. Disegna l'altra metà: un'immagine allo specchio esatta rispetto all'asse tratteggiato.",
      howToPlay: [
        { title: "Parti dall'asse", text: "Tocca il punto di partenza sulla linea tratteggiata." },
        { title: "Disegna", text: "Muovi il dito. La linea resta dritta e un angolo si fissa quando cambi direzione." },
        { title: "Correggi con cautela", text: "Se ripercorri la tua linea la cancelli, ma ogni angolo cancellato costa precisione." },
        { title: "Traguardo", text: "Raggiungi l'anello d'arrivo e scopri quanto è precisa la tua metà." },
      ],
      sections: [
        {
          id: "perche-difficile",
          h2: "Perché il disegno simmetrico è più difficile di quanto sembri",
          blocks: [
            {
              t: "p",
              text: "Uno specchio scambia destra e sinistra, ma lascia alto e basso dove sono. La mano invece vuole semplicemente copiare la forma, quindi ogni svolta è una piccola decisione: verso l'asse o lontano dall'asse? Più la linea si allontana dall'asse, più è facile perdere la distanza: un errore di una casella al primo angolo te lo porti fino al traguardo.",
            },
            {
              t: "table",
              head: ["Livello", "Cosa vedi mentre disegni"],
              rows: [
                ["1–10", "Il percorso giusto come traccia sbiadita"],
                ["11+", "Niente: disegni alla cieca, la soluzione arriva al traguardo"],
                ["Più in alto", "Più angoli e più parti separate nell'immagine"],
              ],
            },
            shot("Disegno allo specchio", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simmetria",
          h2: "Simmetria speculare: dove la incontri ogni giorno",
          blocks: [
            {
              t: "p",
              text: "La simmetria rispetto a un asse è ovunque: le ali di una farfalla, la facciata di molte chiese, una foglia, il nostro stesso viso, che però non è mai perfettamente simmetrico. Proprio perché la vediamo di continuo, sembra facile riprodurla. Il cervello riconosce subito una figura simmetrica, ma costruirla punto per punto è un'altra cosa: richiede di misurare le distanze e di invertire le direzioni a mente.",
            },
            {
              t: "table",
              head: ["Sul modello", "Nella metà da disegnare"],
              rows: [
                ["Due caselle a sinistra dell'asse", "Due caselle a destra dell'asse"],
                ["Una linea che sale verso destra", "Una linea che sale verso sinistra"],
                ["Un angolo in alto", "Un angolo alla stessa altezza"],
              ],
              note: "Le distanze dall'asse restano uguali, le direzioni orizzontali si invertono, l'altezza non cambia.",
            },
          ],
        },
        {
          id: "consigli",
          h2: "Come disegnare con precisione la seconda metà",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Prima ripassa con gli occhi", text: "Un'occhiata lungo il modello prima di partire ti risparmia cancellature dopo." },
                { title: "Conta le caselle, non stimare", text: "Ogni angolo riflesso sta alla stessa distanza dall'asse dell'originale." },
                { title: "Angolo dopo angolo", text: "Trova l'angolo successivo del modello, rifletti la sua posizione e solo dopo traccia la linea." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Non è il «test dello specchio» di laboratorio",
              text: "Nel classico compito di laboratorio si ricalca una figura vedendo la propria mano solo in uno specchio. Qui vedi la mano normalmente e la metà riflessa la disegni tu.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Cosa allena il disegno allo specchio?", a: "Il ragionamento spaziale: tenere una forma a mente e ribaltarla. Un esercizio piacevole proprio di questa abilità; le promesse di grandi benefici per il cervello la ricerca non le conferma." },
        { q: "È lo stesso del test dello specchio?", a: "No. Nel test classico si ricalca una figura guardando la mano in uno specchio. Qui la mano si vede normalmente e la metà riflessa dell'immagine la disegni tu." },
        { q: "Il gioco è gratis?", a: "È un gioco Premium, incluso nell'abbonamento Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Indovina l'emozione ─────────────────────────
  {
    key: "read-the-face",
    slug: "espressioni-facciali",
    name: "Indovina l'emozione",
    blurb: "Dai un nome all'emozione sul volto, dal sorriso aperto al disprezzo fugace.",
    page: {
      title: "Espressioni facciali: gioco per riconoscere le emozioni",
      description:
        "Il gioco «Indovina l'emozione»: riconosci l'emozione dalle espressioni facciali, dal sorriso aperto al disprezzo, e impara a distinguere quelle simili.",
      h1: "Espressioni facciali: riconoscere le emozioni sul volto",
      cluster: "espressioni facciali · riconoscere le emozioni · microespressioni",
      lead:
        "Il gioco è semplice: compare un volto e tu dai un nome all'emozione che esprime. Ai livelli alti le espressioni facciali diventano più sottili, lampeggiano per una frazione di secondo oppure si vedono solo gli occhi.",
      howToPlay: [
        { title: "Guarda", text: "Compare un volto. Tocca l'emozione che mostra." },
        { title: "Rispondi in fretta", text: "Più veloce è la risposta, più punti per ogni volto." },
        { title: "Impara dagli errori", text: "Sbagliato? Il volto viene mostrato con l'espressione piena e si illumina il nome giusto." },
        { title: "Cresci", text: "Le emozioni si fanno più sottili e le risposte più simili. Più avanti il volto lampeggia appena, a volte si vedono solo gli occhi." },
      ],
      sections: [
        {
          id: "distinguere",
          h2: "Riconoscere le emozioni: come distinguere quelle simili",
          blocks: [
            {
              t: "table",
              caption: "Espressioni facciali: a cosa fare attenzione",
              head: ["Emozione", "Segni"],
              rows: [
                ["**Gioia** (sincera)", "Le guance si sollevano e intorno agli occhi compaiono le rughette. Un sorriso di cortesia spesso resta solo sulle labbra."],
                ["**Sorpresa**", "Le sopracciglia si alzano ad arco, gli occhi si spalancano, la mascella si abbassa."],
                ["**Paura**", "Anche qui gli occhi sono spalancati, ma le sopracciglia sono ravvicinate e le labbra tirate di lato."],
                ["**Rabbia**", "Sopracciglia abbassate e ravvicinate, labbra serrate."],
                ["**Disgusto**", "Il naso si arriccia, il labbro superiore si solleva."],
                ["**Disprezzo**", "Da un lato solo: un angolo della bocca si tende e si alza."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Paura o sorpresa?",
              text: "Entrambe spalancano gli occhi. Guarda le sopracciglia: alzate ad arco, sorpresa; ravvicinate, paura.",
            },
            shot("Indovina l'emozione", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "volti",
          h2: "Espressioni facciali disegnate dal codice: come nascono i volti",
          blocks: [
            {
              t: "p",
              text: "I volti li disegna l'app stessa, a partire dai movimenti muscolari che compongono ogni espressione, secondo il **Facial Action Coding System (FACS)** usato dai ricercatori. Così il gioco può stabilire con precisione l'intensità di un'espressione e mostrare la stessa emozione su volti di età e aspetto diversi.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emozioni: le sei classiche più il disprezzo" },
                { value: "1", label: "di queste si vede solo su metà del volto" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Sulle microespressioni",
              text: "Il breve lampo del volto ai livelli alti ricorda quelle che vengono chiamate microespressioni. Ma è un esercizio di attenzione ai volti, non una «macchina della verità»: dalla mimica non si capisce in modo affidabile se qualcuno mente.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Si può imparare a riconoscere meglio le emozioni?", a: "Con la pratica le persone riconoscono le espressioni facciali in compiti come questo più in fretta e con più precisione. In una conversazione vera contano anche contesto, voce e postura: considera il gioco un allenamento dell'attenzione, non un test di empatia." },
        { q: "Quali emozioni ci sono nel gioco?", a: "Gioia, tristezza, rabbia, paura, sorpresa, disgusto e disprezzo, con intensità diverse." },
        { q: "È un test di intelligenza emotiva?", a: "No. I test di intelligenza emotiva sono questionari su comportamenti e relazioni. «Indovina l'emozione» è un gioco per riconoscere le espressioni del volto." },
        { q: "Il gioco è gratis?", a: "È un gioco Premium, incluso nell'abbonamento Premium. Anche «Leggi il volto», un gioco più rapido sulle espressioni piacevoli e spiacevoli, fa parte di Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Tracciamento di linee ─────────────────────────
  {
    key: "line-tracing",
    slug: "seguire-le-linee",
    name: "Tracciamento di linee",
    blurb: "Segui con gli occhi una linea nel groviglio e trova dove finisce.",
    page: {
      title: "Seguire le linee con gli occhi: un gioco di attenzione",
      description:
        "«Tracciamento di linee»: segui una linea con i soli occhi in un groviglio e trova dove finisce. Ispirato a un classico test di inseguimento visivo.",
      h1: "Seguire le linee con lo sguardo: «Tracciamento di linee»",
      cluster: "seguire le linee · inseguimento visivo · labirinto di linee",
      lead:
        "A sinistra cifre, a destra lettere, in mezzo un groviglio di linee che si incrociano. Segui una linea con gli occhi e tocca la lettera in cui finisce.",
      howToPlay: [
        { title: "Trova l'inizio", text: "Sotto il groviglio compare una cifra. Cerca la sua linea a sinistra." },
        { title: "Guida con gli occhi", text: "Segui la linea attraverso tutti gli incroci, senza dito." },
        { title: "Tocca la fine", text: "Tocca la lettera in cui la linea finisce." },
        { title: "Cresci", text: "Ai livelli alti ci sono più linee, incroci e anse." },
      ],
      sections: [
        {
          id: "origine",
          h2: "Da dove viene l'idea",
          blocks: [
            {
              t: "p",
              text: "Il gioco si basa sul **Groffman Visual Tracing Test**, un compito di inseguimento visivo della ricerca sulla vista e sull'attenzione in cui si segue con lo sguardo una linea in un groviglio, senza aiutarsi con il dito. Gli occhi devono restare su un percorso mentre decine di altri cercano di distrarli.",
            },
            shot("Tracciamento di linee", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "consigli",
          h2: "Come seguire le linee senza scivolare",
          blocks: [
            {
              t: "ul",
              items: [
                "**Rallenta agli incroci.** La maggior parte degli errori nasce dove due linee si incontrano ad angolo acuto. Controlla dove va la tua linea prima di proseguire.",
                "**Non aiutarti con le mani.** Con il dito è più facile, ed è proprio per questo che questo gioco riguarda gli occhi.",
                "**Linea persa? Ricomincia.** Torna all'inizio invece di tirare a indovinare in mezzo al groviglio.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Un altro esercizio solo per gli occhi",
              text: "La tabella di Schulte: trova i numeri da 1 a 25 in ordine con la visione periferica.",
              button: "Prova online",
            },
          ],
        },
      ],
      faq: [
        { q: "Cosa allena il tracciamento di linee?", a: "Seguire una linea tra le distrazioni impegna l'inseguimento visivo e l'attenzione selettiva. Come per ogni gioco per la mente, migliori soprattutto nel gioco stesso." },
        { q: "Perché non si può seguire la linea con il dito?", a: "Con il dito è molto più facile: tiene il punto mentre gli occhi divagano. Il senso dell'esercizio è che solo lo sguardo tenga il percorso." },
        { q: "«Tracciamento di linee» è gratis?", a: "Sì, è uno dei giochi gratuiti di Brainura, senza pubblicità." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji ─────────────────────────
  {
    key: "mathmoji",
    slug: "indovinelli-matematici-con-emoji",
    name: "Mathmoji",
    blurb: "Equazioni fatte di immagini: scopri quanto vale ogni simbolo e risolvi l'ultima riga.",
    page: {
      title: "Indovinelli matematici con emoji: equazioni con immagini",
      description:
        "Indovinelli matematici con emoji per adulti: trova il numero dietro ogni simbolo e risolvi l'ultima equazione. Con un esempio e le trappole più comuni.",
      h1: "Indovinelli matematici con emoji: il gioco «Mathmoji»",
      cluster: "indovinelli matematici emoji · equazioni con immagini · rompicapo matematico con immagini",
      lead:
        "Alcune equazioni in cui al posto dei numeri ci sono simboli. Scopri quanto vale ogni immagine e risolvi l'ultima riga. In Brainura il gioco si chiama «Mathmoji».",
      howToPlay: [
        { title: "Osserva", text: "Ogni simbolo vale un numero preciso." },
        { title: "Risolvi passo per passo", text: "Comincia dall'equazione con una sola incognita, poi sostituisci." },
        { title: "Rispondi", text: "Risolvi l'ultima riga e scegli la risposta giusta." },
      ],
      sections: [
        {
          id: "esempio",
          h2: "Indovinelli matematici con emoji passo per passo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "C'è un solo tipo di simbolo, quindi una mela vale **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + due banane = 18, quindi una banana vale **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metodo",
          h2: "Il metodo in quattro passi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Trova la riga più semplice", text: "Quella con un solo tipo di simbolo, oppure con due simboli di cui uno già noto." },
                { title: "Scrivi il valore", text: "Annota a mente o su un foglio: 🍎 = 10. Non fidarti dell'impressione." },
                { title: "Sostituisci", text: "Metti il valore trovato nelle altre righe: ogni riga ora ha un'incognita in meno." },
                { title: "Rileggi l'ultima riga", text: "Controlla segni, numero di simboli e cosa viene chiesto prima di scegliere la risposta." },
              ],
            },
            {
              t: "p",
              text: "È lo stesso procedimento dei sistemi di equazioni studiati a scuola, solo con frutta e animali al posto di x e y. Chi lo segue con ordine sbaglia molto meno di chi prova a indovinare a colpo d'occhio.",
            },
          ],
        },
        {
          id: "trappole",
          h2: "Come non cadere nelle trappole",
          blocks: [
            {
              t: "p",
              text: "Le risposte sbagliate non sono casuali: nascono da errori tipici. Una risposta troppo facile conviene ricontrollarla:",
            },
            {
              t: "ul",
              items: [
                "**segno scambiato**: + letto come −;",
                "**fattore dimenticato**: un simbolo contato una volta invece di due;",
                "risposta **più grande o più piccola di uno**;",
                "**valori scambiati** tra due simboli.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "In alcuni schemi la domanda è rovesciata: si chiede il valore di un simbolo o il segno che manca nell'equazione. Leggi prima cosa ti chiedono, poi calcola.",
            },
          ],
        },
        {
          id: "perche-piacciono",
          h2: "Perché questi rompicapo girano sui social",
          blocks: [
            {
              t: "p",
              text: "Le equazioni con immagini sembrano uno scherzo, ma sono vera algebra: ogni simbolo è una variabile e la soluzione è la stessa sostituzione che si fa a scuola. Immagini semplici più un'ultima riga insidiosa: ecco perché si condividono e si discute sulla risposta.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Bisogna essere bravi in matematica?", a: "No. I calcoli sono semplici, la difficoltà sta nel leggere con attenzione e nella logica passo per passo." },
        { q: "Sono indovinelli per bambini?", a: "I primi livelli li supera chiunque, ma poi gli schemi più insidiosi sono pensati per gli adulti: trappole nelle risposte e domande rovesciate." },
        { q: "«Mathmoji» è gratis?", a: "È un gioco Premium, incluso nell'abbonamento Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Serpente matematico ─────────────────────────
  {
    key: "math-snake",
    slug: "serpente-matematico",
    name: "Serpente matematico",
    blurb: "Guida il serpente verso il risultato giusto: un numero sbagliato chiude la partita.",
    page: {
      title: "Serpente matematico: mangia il risultato giusto",
      description:
        "Il serpente matematico è il gioco del serpente con le operazioni: guidalo verso il risultato giusto, un numero sbagliato chiude la partita. Regole e consigli.",
      h1: "Serpente matematico: il gioco del serpente con le operazioni",
      cluster: "serpente matematico · gioco del serpente con i numeri",
      lead:
        "Il classico gioco del serpente con una variante: sopra la griglia c'è un'operazione e il serpente deve mangiare il risultato giusto. Se mordi il numero sbagliato, la partita è finita.",
      howToPlay: [
        { title: "Risolvi", text: "Calcola l'operazione nel fumetto." },
        { title: "Guida", text: "Con i tasti direzionali porti il serpente verso il risultato giusto." },
        { title: "Niente errori", text: "Un numero sbagliato chiude subito la partita." },
        { title: "Cresci", text: "Ogni risposta giusta porta una nuova operazione e un serpente più lungo. I bordi ti fanno passare dall'altra parte, ma morderti la coda è vietato." },
      ],
      sections: [
        {
          id: "due-compiti",
          h2: "Due compiti insieme",
          blocks: [
            {
              t: "p",
              text: "Il gioco ti costringe a calcolare e a pianificare un percorso nello stesso momento. Fermarsi a pensare non si può: il serpente si muove sempre, quindi la risposta deve arrivare mentre stai già guidando. Più avanti le operazioni si fanno più difficili e il serpente più veloce e più lungo.",
            },
            {
              t: "p",
              text: "Per questo qui si sbaglia più spesso il percorso che il calcolo: mentre cerchi il risultato devi sapere dove sono testa e coda e quale strada verso il numero giusto è ancora libera. Calcolo mentale e pianificazione si contendono la stessa attenzione.",
            },
            {
              t: "compare",
              good: { title: "Si può rimediare", items: ["Una svolta sbagliata", "Un giro lungo", "Passare attraverso il bordo"] },
              bad: { title: "Fine partita", items: ["Mangiare un numero sbagliato", "Mordersi la coda"] },
            },
            shot("Serpente matematico", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "consigli",
          h2: "Consigli",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Prima risolvi, poi guida", text: "Una svolta sbagliata si corregge, un numero sbagliato no." },
                { title: "Sfrutta i bordi", text: "Uscire da un lato e rientrare dall'altro è spesso la strada più corta." },
                { title: "Occhio alla coda", text: "Quando il serpente cresce, disponi le curve in modo da lasciare spazio per la svolta successiva." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Gioco Premium",
              text: "I giochi Premium sono inclusi nell'abbonamento Premium. Un buon punto di partenza è «Calcolo rapido», l'allenamento gratuito di calcolo mentale.",
            },
          ],
        },
      ],
      faq: [
        { q: "Che matematica c'è nel serpente?", a: "Calcolo mentale rapido, che si fa più difficile man mano che la partita va avanti." },
        { q: "Cosa lo distingue dal normale gioco del serpente?", a: "I comandi sono gli stessi, ma c'è un solo «cibo» giusto: il risultato corretto dell'operazione. Qualsiasi altro numero chiude la partita, quindi prima calcola, poi guida." },
        { q: "Il serpente matematico è gratis?", a: "È un gioco Premium, incluso nell'abbonamento Premium. L'alternativa gratuita è «Calcolo rapido»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Lettura allo specchio ─────────────────────────
  {
    key: "mirror-reading",
    slug: "lettura-allo-specchio",
    name: "Lettura allo specchio",
    blurb: "Leggi un testo riflesso allo specchio e rispondi a una domanda.",
    page: {
      title: "Lettura allo specchio: leggere la scrittura speculare",
      description:
        "Un breve testo riflesso o capovolto, poi una domanda. Perché la scrittura speculare è difficile da leggere e come leggerla più in fretta.",
      h1: "Lettura allo specchio: testo riflesso e capovolto",
      cluster: "lettura allo specchio · scrittura speculare · leggere al contrario",
      lead:
        "Un breve testo è scritto al contrario, come visto in uno specchio. Leggilo prima che scada il tempo e rispondi a una domanda. Il gioco ha un fratello, «Lettura capovolta», in cui il testo è a testa in giù.",
      howToPlay: [
        { title: "Leggi", text: "Leggi con attenzione il testo riflesso. Hai il tempo che il tuo livello consente." },
        { title: "Rispondi", text: "Rispondi a una domanda su quello che hai letto." },
        { title: "Cresci", text: "Ai livelli alti alcune parole sbiadiscono, le lettere si avvicinano e il testo si inclina." },
      ],
      sections: [
        {
          id: "perche-difficile",
          h2: "Perché leggere al contrario è difficile",
          blocks: [
            { t: "p", text: "Un lettore esperto riconosce una parola intera con un solo sguardo. Se rifletti il testo, questa scorciatoia crolla:" },
            {
              t: "ul",
              items: [
                "lettere come **b** e **d**, **p** e **q** si trasformano l'una nell'altra;",
                "le forme familiari delle parole spariscono;",
                "gli occhi devono muoversi da destra a sinistra.",
              ],
            },
            {
              t: "p",
              text: "Rallenti e leggi quasi lettera per lettera, poi vai via via più veloce man mano che le forme riflesse diventano familiari. E poiché dopo il testo arrivano le domande, decifrare non basta: il contenuto va tenuto a mente mentre l'attenzione è sulle lettere.",
            },
            shot("Lettura allo specchio", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "due-giochi",
          h2: "Due giochi, due rotazioni",
          blocks: [
            {
              t: "table",
              head: ["Gioco", "Come è girato il testo", "Accesso"],
              rows: [
                ["**Lettura capovolta**", "A testa in giù", "Gratis"],
                ["**Questo gioco**", "Riflesso da sinistra a destra", "Premium"],
              ],
            },
            {
              t: "quote",
              text: "Il maestro più famoso della scrittura speculare è Leonardo da Vinci: riempiva i suoi taccuini con una grafia riflessa, da destra a sinistra.",
            },
          ],
        },
        {
          id: "consigli",
          h2: "Come leggere più in fretta la scrittura speculare",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Parti da destra", text: "Trova l'inizio della riga e leggi a blocchi di due o tre parole." },
                { title: "Appoggiati al senso", text: "Quando il tema è chiaro, molte parole si indovinano dalle prime lettere." },
                { title: "Non tornare indietro", text: "Vai avanti: le domande riguardano l'essenziale, non ogni parola." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "E quanto in fretta leggi un testo normale?",
              text: "Fai il test di velocità di lettura gratis: parole al minuto e una verifica della comprensione.",
              button: "Vai al test",
            },
          ],
        },
      ],
      faq: [
        { q: "Ha senso esercitarsi a leggere allo specchio?", a: "È un modo divertente per rendere di nuovo difficile un'abilità automatica, e con la pratica leggi più in fretta. Prove che migliori la lettura o il pensiero in generale non ce ne sono: prendila come una sfida." },
        { q: "Che differenza c'è con la scrittura speculare?", a: "Sono due facce della stessa cosa: nella scrittura speculare si scrive con una grafia riflessa, come Leonardo; qui leggi un testo di quel tipo." },
        { q: "I giochi di lettura sono gratis?", a: "«Lettura capovolta» è gratis, «Lettura allo specchio» fa parte di Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Test di Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-di-bourdon",
    name: "Test di Bourdon",
    blurb: "Il test di cancellazione di Bourdon diventa un gioco: trova e conta tutti i bersagli nella griglia.",
    page: {
      title: "Test di Bourdon: test di attenzione in forma di gioco",
      description:
        "Il test di Bourdon come gioco di attenzione: trova e conta lettere, cifre, facce del dado o costellazioni nella griglia. Com'è fatto e come evitare gli errori.",
      h1: "Test di Bourdon: il classico test di attenzione come gioco",
      cluster: "test di Bourdon · test di cancellazione · test di attenzione",
      lead:
        "In Brainura hai una griglia piena di segni e un bersaglio. Scorri la griglia con attenzione, conta ogni volta che compare il bersaglio e scegli il numero giusto prima che scada il tempo.",
      howToPlay: [
        { title: "Guarda il bersaglio", text: "Sopra la griglia c'è una lettera, una cifra, una faccia del dado o una costellazione." },
        { title: "Scorri e conta", text: "Conta ogni volta che il bersaglio compare nella griglia." },
        { title: "Scegli il numero", text: "Scegli il conteggio giusto tra le risposte." },
        { title: "Fai in tempo", text: "Rispondi prima che scada il tempo. Ai livelli alti le griglie sono più fitte e i segni più simili." },
      ],
      sections: [
        {
          id: "modalita",
          h2: "Quattro modalità",
          blocks: [
            {
              t: "table",
              head: ["Modalità", "Cosa conti", "Dove sta la difficoltà"],
              rows: [
                ["**Lettere**", "La lettera bersaglio", "Lettere simili, come b e d"],
                ["**Cifre**", "La cifra bersaglio", "Cifre simili, come 6 e 9"],
                ["**Facce del dado**", "Una faccia del dado", "Distinguere a colpo d'occhio cinque punti da sei"],
                ["**Costellazioni**", "Uno schema di stelle", "Schemi invece di segni"],
              ],
            },
            shot("Test di Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "cos-e",
          h2: "Che cos'è il test di Bourdon?",
          blocks: [
            {
              t: "p",
              text: "Il compito risale allo psicologo francese **Benjamin Bourdon**, che alla fine dell'Ottocento descrisse un test basato sulla cancellazione di lettere. Le sue varianti, i **test di cancellazione**, si usano ancora oggi in psicologia per osservare la tenuta e la selettività dell'attenzione: con quanta regolarità una persona scorre il materiale senza saltare bersagli né segnare quelli sbagliati.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Un gioco, non una valutazione",
              text: "A scuola e dallo psicologo è uno strumento di valutazione con un metodo rigoroso. Qui è un gioco per adulti, per allenarsi: come test di attenzione il risultato non vale.",
            },
          ],
        },
        {
          id: "famiglia",
          h2: "Una famiglia di compiti: dalla cancellazione di lettere al d2",
          blocks: [
            {
              t: "p",
              text: "Dopo Bourdon sono nati molti compiti simili. Hanno tutti la stessa struttura: tanto materiale da scorrere, pochi bersagli nascosti tra segni che si assomigliano e un tempo che scorre. Cambia soprattutto il materiale da guardare.",
            },
            {
              t: "table",
              head: ["Compito", "Cosa si cerca"],
              rows: [
                ["**Cancellazione di lettere**", "Una o due lettere in righe di lettere stampate"],
                ["**Anelli di Landolt**", "Anelli con l'apertura in una certa direzione"],
                ["**Test d2**", "La lettera d con due trattini, tra d e p con un numero diverso di trattini"],
                ["**Questo gioco**", "Lettere, cifre, facce del dado o costellazioni, contate invece che cancellate"],
              ],
              note: "In psicologia questi compiti si somministrano con regole precise; nel gioco servono solo per allenarsi.",
            },
          ],
        },
        {
          id: "consigli",
          h2: "Come superare il test di cancellazione senza errori",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Segui uno schema", text: "Riga per riga, come quando leggi. I salti nella griglia sono la prima causa di omissioni e doppi conteggi." },
                { title: "Conta a mente mentre procedi", text: "Tieni il conto strada facendo invece di voler vedere il totale con uno sguardo." },
                { title: "Controlla i simili", text: "Una seconda occhiata veloce costa meno di una risposta sbagliata." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Un altro classico esercizio di attenzione",
              text: "Il test di Stroop: indica il colore, non la parola, e misura il tuo effetto di interferenza.",
              button: "Prova online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Cosa misura il test di cancellazione?", a: "La tenuta e la selettività dell'attenzione: la capacità di cercare a lungo e con precisione un bersaglio tra segni che distraggono. La versione in forma di gioco serve per allenarsi, non per valutare." },
        { q: "Test di Bourdon e test di cancellazione sono la stessa cosa?", a: "Il test di Bourdon è la variante più nota dei test di cancellazione. Ce ne sono altre, per esempio con gli anelli di Landolt o il test d2." },
        { q: "Il «Test di Bourdon» è gratis?", a: "È un gioco Premium, incluso nell'abbonamento Premium." },
      ],
      updated: U,
    },
  },
];
