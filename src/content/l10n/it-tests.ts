// Pagine dei test in italiano (it.brainura.app, 30.11.2026, decisione del titolare: stesso set di pagine di
// en/ru/uk/de, «chiavi in mano»). Nuclei — docs/growth/seo/pages/tests/<key>.it.md, stato — STATUS_it.md (repo dell'app).
// Frequenze: Google Keyword Planner, Italia, 30.11.2026 (semantics_it.md).
// Principio: sopra la piega lo strumento e una riga su cosa fare; sotto, livelli di approfondimento.
// Fatti e fonti come in EN/DE. Si dà del «tu» (come nell'app), virgolette « », trattino lungo —.

import type { TestPageContent } from "./index";

const U = "2026-11-30";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

/** Indirizzi italiani (per i link nel testo). */
const P = {
  schulte: "/test-cognitivi/tabella-di-schulte",
  reaction: "/test-cognitivi/test-dei-riflessi",
  stroop: "/test-cognitivi/test-di-stroop",
  memory: "/test-cognitivi/test-di-memoria",
  reading: "/test-cognitivi/test-velocita-di-lettura",
  speedReading: "/articoli/lettura-veloce",
  avgReading: "/articoli/velocita-media-di-lettura",
  memoryArticle: "/articoli/come-migliorare-la-memoria",
  mirrorReading: "/giochi-per-la-mente/lettura-allo-specchio",
};

export const IT_TESTS: TestPageContent[] = [
  // ───────────────────────── Tabella di Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "tabella-di-schulte",
    name: "Tabella di Schulte",
    blurb: "Trova i numeri da 1 a 25 in ordine. Il classico esercizio per l'attenzione e la ricerca visiva.",
    title: "Tabella di Schulte online: esercizio di attenzione gratis",
    description:
      "Tabella di Schulte online: trova i numeri in ordine, scegli la griglia da 3×3 a 7×7 e misura il tuo tempo. Istruzioni ed esercizi di visione periferica.",
    h1: "Tabella di Schulte online",
    lead:
      "Trova i numeri da 1 a 25 in ordine, il più velocemente possibile: scegli la griglia, premi «Inizia» e tocca i numeri uno dopo l'altro. Gli errori vengono contati, ma non fermano il cronometro.",
    sections: [
      {
        id: "cos-e",
        h2: "Che cos'è la tabella di Schulte?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "la tabella classica, numeri da 1 a 25" },
              { value: "3×3 – 7×7", label: "le dimensioni su questa pagina" },
              { value: "≈ 5 min", label: "al giorno sono più che sufficienti" },
            ],
          },
          {
            t: "p",
            text: "Un quadrato con i numeri disposti a caso: il compito è trovarli in ordine crescente. La tabella prende il nome dallo psichiatra tedesco Walter Schulte e nasceva per osservare l'attenzione: quanto in fretta una persona entra nel compito, quanto resta costante il ritmo e quando arriva la stanchezza.",
          },
          {
            t: "p",
            text: "Oggi la tabella si usa soprattutto come allenamento: nei corsi di lettura veloce serve ad abituare gli occhi a cogliere di più con un solo sguardo, e molti la usano semplicemente come breve riscaldamento dell'attenzione prima di lavorare o studiare.",
          },
        ],
      },
      {
        id: "come-funziona",
        h2: "Come si usa: istruzioni passo per passo",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Scegli la griglia", text: "Per iniziare vanno bene 3×3 o 4×4; il classico è 5×5." },
              { title: "Premi «Inizia»", text: "Compaiono i numeri e parte il tempo." },
              { title: "Tocca in ordine", text: "Prima l'1, poi il 2, il 3 e così via fino all'ultimo. I numeri trovati si schiariscono." },
              { title: "Guarda il risultato", text: "All'ultimo numero il cronometro si ferma e mostra tempo ed errori." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Lo sguardo al centro",
            text: "Nelle griglie con lato pari (4×4, 6×6) al centro c'è un piccolo punto rosso, in quelle dispari la casella centrale. Tieni lo sguardo lì e cerca il numero successivo con la visione periferica, invece di guardare ogni casella una per una.",
          },
        ],
      },
      {
        id: "piano",
        h2: "Come allenarsi: un semplice piano di una settimana",
        blocks: [
          {
            t: "table",
            head: ["Giorno", "Cosa fare", "A cosa serve"],
            rows: [
              ["1–2", "Due o tre tabelle 4×4, senza fretta", "Prendere il ritmo: centro, sguardo, ordine"],
              ["3–4", "Tre tabelle 5×5", "La dimensione classica, il tuo primo record"],
              ["5", "Una 5×5 e una 6×6", "Verificare che il progresso non sia un caso"],
              ["6–7", "Da tre a cinque tabelle 5×5 all'ora che preferisci", "Confrontare mattina e sera"],
            ],
            note: "Un esempio, non una regola: la costanza conta più del numero di tabelle.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Errori frequenti",
            text: "Inseguire il tempo a scapito della precisione, fissare ogni numero invece di usare la visione periferica e continuare anche quando il risultato peggiora per la stanchezza.",
          },
        ],
      },
      {
        id: "consigli",
        h2: "Visione periferica: esercizi per diventare più veloci",
        blocks: [
          {
            t: "ul",
            items: [
              "**Rilassa lo sguardo.** Saltare da una casella all'altra è lento; uno sguardo morbido al centro aiuta a notare i numeri ai bordi.",
              "**Prima abbraccia tutta la tabella.** Prima di cercare l'1, lascia scorrere gli occhi su tutte le caselle: alcune posizioni ti resteranno in mente da sé.",
              "**Tieni un ritmo regolare.** La fretta porta errori e la ricerca di numeri già toccati. Prima la precisione, la velocità arriva da sé.",
              "**Passa a una griglia più grande quando diventa facile.** Se il 5×5 scorre senza fatica, prova il 6×6 e il 7×7.",
              "**Fermati mentre migliori.** Da tre a cinque tabelle bastano; se il tempo ricomincia a salire, è il segnale per smettere.",
            ],
          },
        ],
      },
      {
        id: "rosso-nera",
        h2: "La tabella rosso-nera di Gorbov e altre varianti",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Com'è fatta", "Cosa aggiunge"],
            rows: [
              ["**Lettere**", "L'alfabeto al posto dei numeri", "Un nuovo ordine da cercare"],
              ["**Al contrario**", "Da 25 a 1", "Rompe l'abitudine di contare in avanti"],
              ["**Tabella rosso-nera** (Gorbov-Schulte)", "Numeri di due colori: i neri in ordine crescente, i rossi in ordine decrescente, alternati", "Spostare l'attenzione tra due compiti"],
            ],
          },
          {
            t: "p",
            text: "La tabella rosso-nera di Gorbov è considerata molto più difficile di quella normale: bisogna tenere a mente due conteggi insieme, ed è già un esercizio di flessibilità dell'attenzione. Queste varianti hanno senso quando la versione classica è diventata facile.",
          },
        ],
      },
      {
        id: "benefici",
        h2: "Cosa dà questo esercizio, e cosa no",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Dà",
              items: ["Una ricerca dei numeri nella tabella sempre più rapida", "Un breve e onesto riscaldamento dell'attenzione", "Un modo per vedere come sonno e stanchezza influiscono sulla concentrazione"],
            },
            bad: {
              title: "Non dà (secondo i dati attuali)",
              items: ["Una lettura molto più veloce a parità di comprensione", "Un'attenzione migliore nella vita quotidiana, fuori dalla tabella"],
            },
          },
          {
            t: "p",
            text: "Una rassegna della ricerca sulla lettura mostra che gli esercizi per gli occhi non fanno leggere molto più in fretta senza perdere comprensione. E una rassegna sul «brain training» ha trovato che i miglioramenti restano per lo più nel compito allenato. Considera quindi la tabella un allenamento dell'attenzione, non una scorciatoia per la lettura veloce.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Un altro esercizio per l'attenzione",
            text: "Il test di Stroop: indica il colore della scritta, non la parola, e scopri come la lettura automatica si mette di traverso.",
            button: "Vai al test",
          },
          {
            t: "p",
            text: "La velocità pura la misuri con il [test dei riflessi](/test-cognitivi/test-dei-riflessi).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Che cos'è la tabella di Schulte?",
        a: "Una tabella quadrata (classicamente 5×5) con i numeri da 1 a 25 disposti a caso. Bisogna trovarli e indicarli in ordine crescente il più in fretta possibile. Si usa per allenare l'attenzione, la ricerca visiva e la visione periferica.",
      },
      {
        q: "Cosa allena la tabella di Schulte?",
        a: "Soprattutto la ricerca visiva e la stabilità dell'attenzione: impari a trovare rapidamente il numero giusto tra altri simili. Si dice spesso che allarghi il campo visivo, ma prove convincenti non ce ne sono. È più onesto parlare di allenamento proprio di questo compito.",
      },
      {
        q: "Qual è un buon tempo per una tabella 5×5?",
        a: "Per le versioni online non esiste una norma comune: il tempo dipende dal dispositivo, dalla dimensione della griglia e da come tocchi lo schermo. Nei primi allenamenti il risultato di solito migliora in fretta, quindi guarda il tuo record personale invece di confrontarti con gli altri.",
      },
      {
        q: "Quanto allenarsi ogni giorno con le tabelle di Schulte?",
        a: "Bastano poche tabelle, circa 5 minuti al giorno. Sessioni brevi e regolari funzionano meglio di una lunga, e quando arriva la stanchezza il tempo smette di migliorare.",
      },
      {
        q: "La tabella di Schulte aiuta a leggere più velocemente?",
        a: "Nei corsi di lettura veloce serve ad abituare gli occhi a cogliere di più con un solo sguardo. I ricercatori della lettura sono scettici: da sola non rende più veloce la lettura a parità di comprensione. È un allenamento dell'attenzione, non una scorciatoia per leggere in fretta.",
      },
      {
        q: "Dove guardare: muovere gli occhi o tenerli al centro?",
        a: "Il consiglio classico è tenere lo sguardo vicino al centro e cercare i numeri con la visione periferica. Comincia con una ricerca libera e prova lo sguardo fisso al centro quando diventi più veloce.",
      },
      {
        q: "Che cos'è la tabella rosso-nera?",
        a: "Una variante più difficile (tabella di Gorbov-Schulte) con numeri di due colori. Bisogna indicare alternativamente i neri in ordine crescente e i rossi in ordine decrescente, passando di continuo da un compito all'altro.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Le tabelle di Schulte ogni giorno, in tasca",
      body: "Il gioco «Tabelle di Schulte» in Brainura cresce con te livello dopo livello, insieme ad altri 25 brevi giochi per memoria, attenzione e logica. Senza pubblicità.",
    },
    updated: U,
  },

  // ───────────────────────── Test dei riflessi ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-dei-riflessi",
    name: "Test dei riflessi",
    blurb: "Tocca appena il riquadro diventa verde. Cinque tentativi, la media in millisecondi.",
    title: "Test dei riflessi online: misura il tuo tempo di reazione",
    description:
      "Test dei riflessi online gratis: clicca appena il riquadro diventa verde e misura il tuo tempo di reazione in millisecondi. Valori normali e cosa li influenza.",
    h1: "Test dei riflessi online",
    lead:
      "Aspetta che il riquadro diventi verde, poi clicca il più velocemente possibile (oppure tocca lo schermo o premi la barra spaziatrice). Cinque tentativi e conoscerai il tuo tempo di reazione medio in millisecondi. Gratis, senza registrazione.",
    sections: [
      {
        id: "come-funziona",
        h2: "Test dei riflessi: come funziona il test di reazione",
        blocks: [
          { t: "p", text: "È un test di **reazione semplice**: un segnale, una risposta." },
          {
            t: "steps",
            items: [
              { title: "Inizia", text: "Clicca sul riquadro: diventa rosso." },
              { title: "Aspetta", text: "Tra 1,5 e 4,5 secondi: indovinare il momento in anticipo non funziona." },
              { title: "Clicca sul verde", text: "Il tempo parte quando il riquadro diventa verde e si ferma con il tuo clic, tocco o tasto." },
              { title: "Cinque volte", text: "Vedi ogni tempo, il tentativo più veloce e quello più lento, e la media." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Per un test dei riflessi onesto guarda la **media**, non i singoli clic: un colpo fortunato non dice nulla, cinque tentativi di fila compensano il caso. La media migliore viene salvata in questo browser.",
          },
        ],
      },
      {
        id: "normale",
        h2: "Tempo di reazione umano: cos'è normale?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "alla luce, in laboratorio" },
              { value: "≈ 160 ms", label: "al suono, in laboratorio" },
              { value: "250–350 ms", label: "tipico nei test dal browser" },
            ],
          },
          {
            t: "p",
            text: "Il tempo di reazione umano si misura da più di 150 anni. Le rassegne degli studi di laboratorio indicano per gli studenti universitari circa 190 ms alla luce e 160 ms al suono, misurati con apparecchi che non aggiungono quasi nessun ritardo.",
          },
          {
            t: "p",
            text: "Un test online mostra sempre di più. Uno schermo a 60 Hz disegna un'immagine solo ogni 16,7 ms, il browser impiega tempo a mostrare il verde, e mouse, tastiera e soprattutto touchscreen aggiungono il loro ritardo. La stessa persona può avere 30–60 ms di differenza su due dispositivi.",
          },
          {
            t: "table",
            head: ["Media in questo test", "Cosa di solito significa"],
            rows: [
              ["Sotto 200 ms", "Molto veloce, oppure hardware molto rapido (mouse con filo, schermo ad alta frequenza)"],
              ["200–250 ms", "Reazione veloce"],
              ["250–350 ms", "L'intervallo tipico dei test dal browser"],
              ["Sopra 350 ms", "Più lento del solito: spesso telefono, stanchezza o distrazione"],
            ],
            note: "Un riferimento, non una norma. Il test non sostituisce una visita medica: il risultato non dice nulla sulla salute.",
          },
        ],
      },
      {
        id: "luce-suono",
        h2: "Luce o suono: a cosa reagiamo più in fretta?",
        blocks: [
          {
            t: "p",
            text: "Reagiamo più in fretta ai suoni che alla luce: in laboratorio circa 160 ms contro 190 ms. Un test con segnale sonoro dà quindi sempre valori migliori di uno visivo, e i risultati di test diversi non si possono confrontare direttamente.",
          },
          {
            t: "p",
            text: "Qui il segnale è visivo: il riquadro cambia colore. Sul risultato contano quindi anche lo schermo, la distanza da cui lo guardi e la luce della stanza.",
          },
        ],
      },
      {
        id: "fattori",
        h2: "Cosa influenza il tempo di reazione",
        blocks: [
          {
            t: "table",
            head: ["Fattore", "Effetto"],
            rows: [
              ["**Sonno**", "Dormire poco rallenta in modo affidabile la reazione, la rende più irregolare e provoca vuoti di attenzione."],
              ["**Età**", "Un'analisi su migliaia di adulti nel Regno Unito ha mostrato che la reazione semplice rallenta gradualmente con l'età e che le differenze tra le persone aumentano."],
              ["**Attenzione**", "Pensieri che vagano, un telefono che vibra o una serie lunga costano millisecondi."],
              ["**Riscaldamento**", "I primi tentativi di una serie sono di solito i più lenti."],
              ["**Dispositivo**", "Frequenza dello schermo, ritardo dell'input e carico del browser."],
            ],
          },
        ],
      },
      {
        id: "semplice-scelta",
        h2: "Reazione semplice e reazione di scelta",
        blocks: [
          {
            t: "table",
            head: ["Compito", "Cosa deve fare il cervello", "Esempio"],
            rows: [
              ["**Semplice**", "Notare un segnale e dare una risposta", "Questo test"],
              ["**Di scelta**", "Scegliere una tra più risposte: il tempo di decisione cresce con il numero di opzioni (legge di Hick, 1952)", "Un tasto diverso per ogni colore"],
              ["**Con interferenza**", "In più, frenare una risposta automatica sbagliata", "[Test di Stroop](/test-cognitivi/test-di-stroop)"],
            ],
          },
        ],
      },
      {
        id: "risultato-onesto",
        h2: "Test tempo di reazione: come avere un risultato onesto",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Preparati", text: "Appoggia il dito sul tasto del mouse, sul touchpad o sulla barra spaziatrice." },
              { title: "Alleggerisci il computer", text: "Chiudi le schede pesanti e disattiva il risparmio energetico del portatile." },
              { title: "Scaldati", text: "Fai una serie di prova e conta solo le due o tre successive." },
              { title: "Confronta in modo giusto", text: "Solo con i tuoi risultati precedenti, sullo stesso dispositivo." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Molti cercano un test dei tempi di reazione per l'esame della patente. Quello è un esame specifico con apparecchi e regole proprie: questa pagina serve per curiosità e allenamento, e il suo risultato non vale per nessun esame.",
          },
        ],
      },
      {
        id: "allenare",
        h2: "Si possono allenare i riflessi?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Chi allena i riflessi in un gioco diventa più veloce in tutto.",
                fact: "Diventi più veloce nel compito che alleni. Le prove che il guadagno si trasferisca ad abilità quotidiane del tutto diverse sono molto più scarse.",
              },
            ],
          },
          {
            t: "p",
            text: "Le basi affidabili della velocità di reazione sono sonno, attività fisica regolare e meno distrazioni. Se questo tipo di sfida ti piace, in Brainura c'è il gioco «Riflesso» e altri 25 brevi giochi per memoria, attenzione, velocità e logica; la difficoltà si adatta a te.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual è un buon tempo di reazione?",
        a: "In un test dal browser come questo una media sotto i 250 ms è considerata veloce, e molte persone stanno tra 250 e 350 ms. Il dispositivo aggiunge il suo ritardo, quindi il valore è più utile per confrontare i tuoi risultati sullo stesso schermo con lo stesso mouse.",
      },
      {
        q: "Qual è il tempo di reazione medio di una persona?",
        a: "Negli studi di laboratorio con strumenti appositi la reazione visiva semplice dei giovani adulti è di circa 190–250 ms, e ai suoni di solito un po' più rapida che alla luce. Nei test dal browser il valore è più alto per il ritardo di schermo e input.",
      },
      {
        q: "Perché dal telefono la reazione è più lenta?",
        a: "Il touchscreen e il display dello smartphone aggiungono un ritardo tra il cambio di colore e la registrazione del tocco. I valori più bassi si ottengono al computer, con un mouse con filo e un monitor ad alta frequenza di aggiornamento.",
      },
      {
        q: "Con l'età i riflessi rallentano?",
        a: "In media sì. Grandi studi mostrano che la reazione semplice rallenta gradualmente nel corso dell'età adulta, più marcatamente in età avanzata, e che le differenze tra le persone sono ampie.",
      },
      {
        q: "Come migliorare la velocità di reazione?",
        a: "Il risultato in un test specifico di solito migliora con la pratica, un buon sonno e un breve riscaldamento. Che allenare un compito aiuti in cose quotidiane del tutto diverse è molto meno chiaro: consideralo un'abilità piacevole, non una panacea.",
      },
      {
        q: "Cosa succede se clicco troppo presto?",
        a: "Il tentativo non conta e il turno si ripete. L'attesa prima del verde è casuale (da 1,5 a 4,5 secondi), quindi tirare a indovinare non conviene.",
      },
      {
        q: "Perché nell'atletica una reazione sotto 0,1 secondi è falsa partenza?",
        a: "Secondo il regolamento dell'atletica una reazione allo sparo più rapida di 0,100 s è una falsa partenza: si ritiene che una vera risposta al suono non possa essere così veloce, quindi l'atleta ha anticipato lo sparo.",
      },
    ],
    sources: [
      { text: "Kosinski, R. J. (2013). A Literature Review on Reaction Time. Clemson University." },
      {
        text: "Der, G., & Deary, I. J. (2006). Age and sex differences in reaction time in adulthood: results from the United Kingdom Health and Lifestyle Survey. Psychology and Aging, 21(1), 62–73.",
        url: "https://doi.org/10.1037/0882-7974.21.1.62",
      },
      {
        text: "Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology, 4(1), 11–26.",
        url: "https://doi.org/10.1080/17470215208416600",
      },
      {
        text: "Lim, J., & Dinges, D. F. (2008). Sleep deprivation and vigilant attention. Annals of the New York Academy of Sciences, 1129, 305–322.",
        url: "https://doi.org/10.1196/annals.1417.002",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Allena i riflessi ogni giorno",
      body: "In Brainura c'è il gioco «Riflesso» e altri 25 brevi giochi per memoria, attenzione e logica. Cinque minuti al giorno, senza pubblicità.",
    },
    updated: U,
  },

  // ───────────────────────── Test di Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-di-stroop",
    name: "Test di Stroop",
    blurb: "Indica il colore della scritta, non la parola. Misura il tuo effetto Stroop.",
    title: "Test di Stroop online: misura il tuo effetto Stroop",
    description:
      "Fai il test online: indica il colore della scritta, non la parola. Il tuo effetto Stroop in millisecondi e perché la lettura si mette di traverso.",
    h1: "Test di Stroop online",
    lead:
      "Il nome di un colore è scritto con un inchiostro colorato. Clicca sul **colore della scritta**, non su quello che leggi. Sembra facile, finché parola e colore non si contraddicono.",
    sections: [
      {
        id: "come-funziona",
        h2: "Come funziona: parole e colori",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "parole, una dopo l'altra" },
              { value: "4", label: "colori: rosso, verde, blu, giallo" },
              { value: "½", label: "delle parole coincide con il colore" },
            ],
          },
          {
            t: "p",
            text: "In metà delle parole significato e colore coincidono (**congruenti**), nell'altra metà no (**incongruenti**). Clicca il pulsante del colore della scritta oppure premi R, V, B, G sulla tastiera.",
          },
          {
            t: "table",
            caption: "Il tuo risultato",
            head: ["Valore", "Significato"],
            rows: [
              ["Congruenti", "Tempo medio sulle parole congruenti"],
              ["Incongruenti", "Tempo medio sulle parole incongruenti"],
              ["**Effetto Stroop**", "La differenza: il prezzo dell'interferenza"],
              ["Precisione", "Quota di risposte giuste; nei tempi contano solo quelle corrette"],
            ],
          },
        ],
      },
      {
        id: "esempio",
        h2: "Come leggere il risultato: un esempio",
        blocks: [
          {
            t: "table",
            caption: "Esempio (numeri inventati)",
            head: ["Valore", "Numero", "Significato"],
            rows: [
              ["Congruenti", "640 ms", "Veloce: parola e colore dicono la stessa cosa"],
              ["Incongruenti", "780 ms", "Più lento: la parola disturba"],
              ["**Effetto Stroop**", "140 ms", "780 − 640: il prezzo dell'interferenza"],
              ["Precisione", "96%", "Quasi senza errori: i tempi sono confrontabili"],
            ],
            note: "Un esempio inventato per spiegare. I tuoi valori dipendono da dispositivo, ora del giorno e stanchezza: confronta solo i tuoi tentativi.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Il test non misura l'intelligenza e non fa diagnosi. Mostra solo quanto la lettura automatica ti disturba in questo compito.",
          },
        ],
      },
      {
        id: "effetto-stroop",
        h2: "Perché è così difficile: l'effetto Stroop",
        blocks: [
          {
            t: "p",
            text: "Chi sa leggere bene legge in automatico: guardare una parola nota senza leggerla è impossibile. Dire il nome di un colore, invece, è un passo consapevole. Quando le due strade portano a risposte diverse, la parola letta litiga con il colore da dire, e risolvere il conflitto costa tempo.",
          },
          {
            t: "table",
            head: ["Spiegazione", "Idea"],
            rows: [
              ["**Velocità di elaborazione**", "Le parole vengono elaborate più in fretta dei colori e arrivano prima"],
              ["**Automaticità**", "Leggere richiede meno attenzione che nominare un colore e avviene da sé"],
              ["**Modelli moderni**", "Uniscono le due idee: la via più forte e allenata interferisce finché l'attenzione non la frena"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "L'esperimento originale del 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "parole per cartoncino nell'esperimento di Stroop" },
              { value: "≈ 74%", label: "più tempo per dire i colori con il conflitto rispetto ai quadratini colorati" },
              { value: "≈ 400", label: "studi sull'effetto raccolti in una rassegna del 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop confrontò quanto in fretta i partecipanti dicevano il colore dell'inchiostro di parole contraddittorie e il colore di semplici quadratini. Leggere ad alta voce le parole, invece, dipendeva poco dal colore dell'inchiostro. Questa **asimmetria** è il cuore dell'effetto: il processo automatico disturba quello controllato, non il contrario.",
          },
        ],
      },
      {
        id: "a-cosa-serve",
        h2: "A cosa serve il test di Stroop",
        blocks: [
          {
            t: "p",
            text: "Il test isola la capacità di frenare un'abitudine forte ed è diventato la misura standard dell'**inibizione**, una delle funzioni esecutive principali insieme alla memoria di lavoro e alla flessibilità mentale. Le sue varianti si usano nella ricerca su:",
          },
          { t: "ul", items: ["attenzione", "invecchiamento", "stanchezza", "bilinguismo"] },
          {
            t: "callout",
            kind: "warning",
            text: "I professionisti usano versioni standardizzate del test all'interno di valutazioni più ampie. Un test online non valuta nulla, ma è un modo concreto per sentire come lavora la tua attenzione.",
          },
        ],
      },
      {
        id: "varianti",
        h2: "Le varianti del compito di Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Compito"],
            rows: [
              ["**Emotiva**", "Dire il colore di parole con carica emotiva; i rallentamenti mostrano cosa cattura l'attenzione"],
              ["**Numerica**", "Scegliere il numero fisicamente più grande quando il numero maggiore è stampato più piccolo"],
              ["**Spaziale**", "Reagire alla direzione di una freccia o a una parola come «SINISTRA» scritta dal lato sbagliato"],
              ["**Inversa**", "Leggere la parola e ignorare il colore: molto più facile, è la stessa asimmetria originale"],
            ],
          },
        ],
      },
      {
        id: "migliorare",
        h2: "Come migliorare il risultato",
        blocks: [
          {
            t: "p",
            text: "Con la pratica la differenza tra parole congruenti e incongruenti di solito si riduce. Due accorgimenti aiutano molti:",
          },
          {
            t: "ul",
            items: [
              "**Ammorbidire lo sguardo**, così da vedere la macchia di colore e non la parola.",
              "**Dire il colore mentalmente** prima che la parola «arrivi» alla coscienza.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Velocità e precisione si scambiano tra loro, quindi guarda entrambe: un effetto piccolo con molti errori non è il risultato migliore.",
          },
          {
            t: "p",
            text: "Prova anche la [tabella di Schulte](/test-cognitivi/tabella-di-schulte) per la ricerca visiva o il [test dei riflessi](/test-cognitivi/test-dei-riflessi) per la velocità pura. Nell'app Brainura il «Test di Stroop» è uno di 26 brevi giochi, con livelli che si adattano a te.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Che cos'è l'effetto Stroop?",
        a: "Il rallentamento che si verifica quando il significato di una parola contraddice il colore con cui è scritta. Dire il colore della parola «ROSSO» scritta in blu richiede più tempo e porta più errori che con una parola che corrisponde al suo colore.",
      },
      {
        q: "Cosa misura il test di Stroop?",
        a: "Soprattutto la capacità di trattenere una risposta automatica (leggere) a favore di quella richiesta (dire il colore). Gli psicologi la chiamano inibizione o controllo dell'interferenza: è una delle funzioni esecutive.",
      },
      {
        q: "Cosa mostra il test di Stroop e qual è un buon risultato?",
        a: "Quasi tutti sono più lenti sulle parole incongruenti, quindi una differenza positiva è normale. Una differenza piccola con alta precisione indica che gestisci bene l'interferenza. I risultati oscillano molto da un tentativo all'altro: confronta più prove sullo stesso dispositivo.",
      },
      {
        q: "Chi ha scoperto l'effetto Stroop?",
        a: "Lo psicologo statunitense John Ridley Stroop pubblicò gli esperimenti classici nel 1935, nella sua tesi di dottorato. Già prima si sapeva che nominare i colori è più lento che leggere le parole, ma Stroop mostrò quanto le parole contraddittorie rallentino il nome del colore.",
      },
      {
        q: "Posso fare il test di Stroop se sono daltonico?",
        a: "Puoi provare, ma se distingui a fatica alcuni dei quattro colori, il risultato misura la tua visione dei colori e non l'effetto Stroop. Per aiutarti, i nomi dei colori sono scritti sui pulsanti.",
      },
      {
        q: "È un test medico o diagnostico?",
        a: "No. I professionisti usano versioni standardizzate del compito di Stroop dentro valutazioni più ampie. Questa versione online serve per curiosità e allenamento, e il suo risultato non dice nulla sulla tua salute.",
      },
    ],
    sources: [
      {
        text: "Stroop, J. R. (1935). Studies of interference in serial verbal reactions. Journal of Experimental Psychology, 18(6), 643–662.",
        url: "https://doi.org/10.1037/h0054651",
      },
      {
        text: "MacLeod, C. M. (1991). Half a century of research on the Stroop effect: An integrative review. Psychological Bulletin, 109(2), 163–203.",
        url: "https://doi.org/10.1037/0033-2909.109.2.163",
      },
      {
        text: "Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.",
        url: "https://doi.org/10.1146/annurev-psych-113011-143750",
      },
    ],
    download: {
      title: "Gioca al test di Stroop ogni giorno",
      body: "Il gioco «Test di Stroop» in Brainura diventa più difficile insieme a te, e ci sono altri 25 brevi giochi per memoria, attenzione e logica. Senza pubblicità.",
    },
    updated: U,
  },

  // ───────────────────────── Test di memoria ─────────────────────────
  {
    key: "memory-test",
    slug: "test-di-memoria",
    name: "Test di memoria",
    blurb: "Ripeti cifre in avanti, all'indietro o una sequenza sulla griglia. Scopri il tuo span di memoria.",
    title: "Test di memoria online: memoria a breve termine e di lavoro",
    description:
      "Test di memoria online gratis: ricorda cifre in avanti, all'indietro o caselle su una griglia e scopri il tuo span di memoria a breve termine.",
    h1: "Test di memoria online",
    lead:
      "Quante cifre riesci a tenere a mente? Guarda la sequenza, ripetila, e la successiva sarà più lunga. Scegli le cifre in avanti, le cifre all'indietro (un test della memoria di lavoro) o una sequenza di caselle sulla griglia.",
    sections: [
      {
        id: "cosa-misura",
        h2: "Cosa misura questo test di memoria",
        blocks: [
          {
            t: "p",
            text: "Il test misura lo **span di memoria**: la sequenza più lunga che ripeti correttamente subito dopo averla vista. I compiti di span sono tra i più antichi della psicologia: la ripetizione di cifre fa parte di molte prove cognitive standardizzate, e la variante su griglia segue l'idea del test di Corsi.",
          },
          {
            t: "table",
            head: ["Modalità", "Cosa verifica", "Span tipico negli adulti"],
            rows: [
              ["**Cifre**", "La memoria a breve termine: tenere e ripetere le cifre", "circa 6–8 cifre"],
              ["**Cifre all'indietro**", "La memoria di lavoro: tenere e riordinare", "circa 4–6 cifre"],
              ["**Sequenza di caselle**", "La memoria visiva per i luoghi e il loro ordine", "circa 5–7 caselle"],
            ],
          },
        ],
      },
      {
        id: "come-funziona",
        h2: "Come funziona il test di memoria",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Scegli la modalità", text: "Cifre, cifre all'indietro o griglia, poi premi «Inizia»." },
              { title: "Osserva", text: "Le cifre compaiono una alla volta; sulla griglia le caselle si illuminano una dopo l'altra." },
              { title: "Ripeti", text: "Scrivi le cifre (in modalità inversa al contrario) oppure tocca le caselle nello stesso ordine." },
              { title: "Più lunga", text: "Ogni risposta giusta aggiunge un elemento. Un errore? C'è un secondo tentativo con la stessa lunghezza." },
              { title: "Il tuo span", text: "Due errori di fila chiudono il test. Il risultato è la sequenza più lunga ripetuta bene." },
            ],
          },
        ],
      },
      {
        id: "risultato",
        h2: "Cosa significa il tuo risultato",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "la stima classica di Miller per le cifre in avanti" },
              { value: "3–5", label: "unità insieme, secondo studi successivi" },
              { value: "5–6", label: "blocchi nel test di Corsi negli adulti sani" },
            ],
          },
          {
            t: "p",
            text: "Per decenni il «sette più o meno due» di George Miller è stato il riferimento, e la maggior parte degli adulti ripete davvero 6–8 cifre in avanti. Studi successivi hanno mostrato che il limite reale è più vicino a **3–5 unità**: arriviamo a sette perché ripetiamo le cifre mentalmente e le raggruppiamo, così 4-7-1-9 diventa «quarantasette, diciannove».",
          },
          {
            t: "p",
            text: "Lo span all'indietro è di solito da uno a tre elementi più corto: riordinare costa capacità. Lo span visivo sulla griglia è un po' inferiore a quello delle cifre.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online i risultati variano più che in laboratorio: distrazioni, dimensione dello schermo e digitazione contano. La cosa più utile sono le tue tendenze: per esempio se va meglio al mattino o dopo una buona notte di sonno.",
          },
        ],
      },
      {
        id: "breve-termine",
        h2: "Memoria a breve termine: come ricordare sequenze lunghe",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Raggruppa", text: "Unisci le cifre in coppie o terne appena compaiono. Sei cifre diventano tre numeri di due cifre." },
              { title: "Ripeti mentalmente", text: "Ripetere a ritmo nella testa tiene la sequenza fresca fino alla risposta." },
              { title: "Sulla griglia vedi una forma", text: "Invece delle singole caselle, segui il percorso che disegnano: linea, zigzag, angolo." },
              { title: "All'indietro, riordina subito", text: "Metti ogni nuova cifra davanti a quelle già ricordate: alla fine l'ordine inverso è già pronto." },
            ],
          },
        ],
      },
      {
        id: "allenare",
        h2: "Si può allenare lo span di memoria?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cifre: lo span di uno studente dopo oltre 200 ore di allenamento" },
              { value: "≈ 6", label: "lettere: il suo span per le lettere non è cambiato" },
            ],
          },
          {
            t: "p",
            text: "In uno studio famoso uno studente trasformava i gruppi di cifre in tempi di corsa che conosceva bene. Il suo span per le cifre è salito alle stelle, quello per le lettere è rimasto uguale. Lo stesso quadro si ripete negli studi sul brain training: i miglioramenti sono reali, **ma riguardano soprattutto ciò che si è allenato**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Esiste un test per la memoria fotografica.",
                fact: "Dati convincenti su una vera memoria fotografica negli adulti quasi non ce ne sono. Le persone con una memoria eccezionale usano quasi sempre tecniche allenate.",
              },
            ],
          },
          {
            t: "p",
            text: "Per l'attenzione prova la [tabella di Schulte](/test-cognitivi/tabella-di-schulte); quanto resisti alle distrazioni lo mostra il [test di Stroop](/test-cognitivi/test-di-stroop). Cosa aiuta davvero la memoria lo spiega l'articolo [come migliorare la memoria](/articoli/come-migliorare-la-memoria).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual è un buon risultato nel test di memoria?",
        a: "La maggior parte degli adulti ripete 6–8 cifre in avanti e 4–6 all'indietro. Sulla griglia di solito 5–7 caselle. Il risultato dipende da sonno, stress e attenzione: ripeti il test più volte e guarda il tuo livello abituale, non un singolo tentativo.",
      },
      {
        q: "Che differenza c'è tra memoria a breve termine e memoria di lavoro?",
        a: "La memoria a breve termine tiene un'informazione per pochi secondi, come un numero di telefono appena sentito. La memoria di lavoro permette anche di lavorarci: riordinare, collegare, calcolare. Ripetere le cifre in avanti è memoria a breve termine, all'indietro è memoria di lavoro.",
      },
      {
        q: "Esiste un test per la memoria fotografica?",
        a: "In sostanza no: prove di una vera memoria fotografica negli adulti quasi non ce ne sono. Un ricordo vivido per immagini (memoria eidetica) è descritto in un piccolo numero di bambini, negli adulti praticamente non si osserva. Chi ha una memoria eccezionale si affida a tecniche allenate, non a una «macchina fotografica in testa».",
      },
      {
        q: "Si può aumentare lo span di memoria?",
        a: "Con pratica e strategia sì, ma soprattutto per il materiale allenato. In uno studio famoso uno studente in oltre 200 ore portò il suo span per le cifre da circa 7 a 80 raggruppandole in tempi di corsa familiari, mentre la sua memoria per le lettere restò alle solite 6.",
      },
      {
        q: "Il test può mostrare problemi di memoria?",
        a: "No. È un breve esercizio di curiosità e allenamento, non un test medico, e un risultato debole in una giornata non significa quasi nulla. Se ti preoccupano cambiamenti della memoria in te o in una persona cara, rivolgiti a un medico: lì esistono strumenti validati.",
      },
      {
        q: "Perché con le cifre va meglio che con la griglia?",
        a: "Le cifre si ripetono facilmente a mente. I punti su una griglia sono difficili da tradurre in parole e dipendono di più dalla memoria visuo-spaziale. A molti riesce molto meglio l'una dell'altra.",
      },
    ],
    sources: [
      {
        text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
        url: "https://doi.org/10.1037/h0043158",
      },
      {
        text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
        url: "https://doi.org/10.1017/S0140525X01003922",
      },
      {
        text: "Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). The Corsi Block-Tapping Task: Standardization and normative data. Applied Neuropsychology, 7(4), 252–258.",
        url: "https://doi.org/10.1207/S15324826AN0704_8",
      },
      {
        text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science, 208(4448), 1181–1182.",
        url: "https://doi.org/10.1126/science.7375930",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Allena la memoria pochi minuti al giorno",
      body: "In Brainura ci sono giochi di memoria come «Abbina le carte» e «Matrice mentale» che crescono con te, più altri 24 brevi giochi per attenzione, velocità e logica. Senza pubblicità.",
    },
    updated: U,
  },

  // ───────────────────────── Test velocità di lettura ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "test-velocita-di-lettura",
    name: "Test di velocità di lettura",
    blurb: "Leggi un breve testo, rispondi a tre domande e scopri la tua velocità di lettura.",
    title: "Test velocità di lettura: quante parole al minuto leggi?",
    description:
      "Test di velocità di lettura gratis: leggi un breve testo, rispondi a tre domande e scopri quante parole al minuto leggi e quanto hai capito.",
    h1: "Test di velocità di lettura",
    lead:
      "Misura la tua velocità di lettura in circa due minuti: scegli un testo, leggilo al tuo ritmo abituale e rispondi a tre brevi domande. Scoprirai quante parole al minuto leggi e quanto bene hai capito il testo.",
    sections: [
      {
        id: "come-funziona",
        h2: "Test velocità di lettura: come funziona",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Scegli un testo", text: "Tre brevi testi divulgativi in italiano." },
              { title: "Inizia a leggere", text: "Compare il testo e parte un cronometro invisibile." },
              { title: "Leggi come al solito", text: "Al tuo ritmo, come se dovessi poi raccontare il contenuto a qualcuno." },
              { title: "Fatto", text: "Il testo sparisce e compaiono tre domande." },
              { title: "Rispondi", text: "Senza guardare il testo. Ottieni la velocità in parole al minuto e una valutazione della comprensione." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Le domande non hanno trabocchetti: verificano l'essenziale. Se ne sbagli due o più o leggi oltre 700 parole al minuto, il risultato lo segnala e il record non viene aggiornato.",
          },
        ],
      },
      {
        id: "confronto",
        h2: "Velocità di lettura degli adulti: il confronto",
        blocks: [
          {
            t: "bars",
            title: "Lettura ad alta voce, adulti 18–35 anni (studio IReST)",
            unit: "parole/min",
            items: [
              { label: "Italiano", value: 188, highlight: true },
              { label: "Francese", value: 195 },
              { label: "Spagnolo", value: 218 },
              { label: "Inglese", value: 228 },
            ],
            note: "Fonte: Trauzettel-Klosinski & Dietz (2012), testi standardizzati IReST, 25 madrelingua per lingua.",
          },
          {
            t: "p",
            text: "Per l'italiano esiste una norma propria e ben documentata: nello studio IReST adulti tra i 18 e i 35 anni hanno letto testi italiani ad alta voce a una media di **188 parole al minuto**. Le parole italiane sono in media più lunghe di quelle inglesi, per questo il valore è sotto le 228 parole dell'inglese senza che chi parla italiano pensi più lentamente. In silenzio la maggior parte delle persone legge più in fretta.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Da non confondere con le prove MT della scuola",
            text: "Le prove di lettura a scuola (sillabe al secondo, prove MT) riguardano i bambini e la lettura ad alta voce in classe. Questo test è pensato per gli adulti.",
          },
        ],
      },
      {
        id: "comprensione",
        h2: "Velocità e comprensione vanno insieme",
        blocks: [
          {
            t: "p",
            text: "Leggere non è solo muovere gli occhi. Riconosci ogni parola, la inserisci nella frase e la colleghi a quanto letto prima. Se vai oltre il tuo ritmo comodo, gli occhi proseguono ma la comprensione resta indietro. Una grande rassegna ha concluso che qui c'è un **compromesso**: leggere molto più in fretta significa quasi sempre capire meno.",
          },
          {
            t: "table",
            head: ["Risultato", "Cosa mostra"],
            rows: [
              ["200 parole/min, 3 su 3", "Un buon ritmo normale"],
              ["600 parole/min, 1 su 3", "Lettura a scorrimento, non lettura"],
              ["130 parole/min, 3 su 3", "Lettura attenta: del tutto normale, la velocità arriva con la pratica"],
            ],
          },
        ],
      },
      {
        id: "leggere-piu-veloce",
        h2: "Come leggere più velocemente senza perdere il contenuto",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Leggi di più", text: "La leva più importante nel lungo periodo. Chi legge in fretta riconosce subito la maggior parte delle parole perché le ha già viste tante volte." },
              { title: "Amplia le conoscenze", text: "Più sai di un argomento, meno novità ci sono nel testo e più in fretta leggi." },
              { title: "Scegli il ritmo in base allo scopo", text: "Scorri per trovare un dato; rallenta dove devi capire. Sono normali entrambe le cose." },
              { title: "Elimina le distrazioni", text: "Rileggere una riga dopo una distrazione costa più di quanto qualunque tecnica per gli occhi faccia risparmiare." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Chi spegne la voce interiore legge molte volte più in fretta.",
                fact: "Gli studi sui movimenti oculari sostengono poco questo trucco, e la voce interiore sembra piuttosto aiutare la comprensione.",
              },
            ],
          },
          {
            t: "p",
            text: "Sulle tecniche leggi l'articolo sulla [lettura veloce](/articoli/lettura-veloce), sulle norme quello sulla [velocità media di lettura](/articoli/velocita-media-di-lettura). Per una sfida prova la [lettura allo specchio](/giochi-per-la-mente/lettura-allo-specchio): testo capovolto con domande di comprensione.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual è una velocità di lettura normale?",
        a: "Secondo lo studio IReST gli adulti tra i 18 e i 35 anni leggono testi italiani ad alta voce a una media di 188 parole al minuto; in silenzio di solito più in fretta. Una buona velocità di lettura è quella a cui capisci e ricordi ancora ciò che leggi.",
      },
      {
        q: "Come si calcolano le parole al minuto?",
        a: "Il numero di parole del testo si divide per il tempo di lettura in minuti. Un testo di 150 parole letto in 50 secondi: 150 ÷ 0,83 ≈ 180 parole al minuto.",
      },
      {
        q: "A cosa servono le domande del test?",
        a: "La velocità pura si «gonfia» facilmente scorrendo il testo. Le tre domande verificano che tu l'abbia letto davvero. Il record viene salvato solo se ne indovini almeno due e leggi a un ritmo realistico.",
      },
      {
        q: "Si possono leggere 1000 parole al minuto?",
        a: "Non con piena comprensione di un testo normale. Gli studi mostrano che oltre una certa velocità la comprensione cala, e una «lettura» molto rapida è in realtà uno scorrimento. Scorrere è utile, ma è un'altra abilità.",
      },
      {
        q: "Sullo schermo si legge più lentamente che su carta?",
        a: "Nella velocità la differenza di solito è piccola. Più spesso si trova un leggero vantaggio della carta nella comprensione, soprattutto con testi divulgativi lunghi e sotto pressione di tempo.",
      },
    ],
    sources: [
      IREST_2012,
      RAYNER_2016,
      {
        text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
        url: "https://doi.org/10.1016/j.edurev.2018.09.003",
      },
    ],
    download: {
      title: "Giochi di lettura che ti tengono in forma",
      body: "In Brainura ci sono quattro giochi di lettura, da «Testo mascherato» a «Lettura allo specchio», con domande di comprensione, più altri 22 brevi giochi per memoria, attenzione e logica. Senza pubblicità.",
    },
    updated: U,
  },
];
