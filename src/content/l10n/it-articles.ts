// Articoli in italiano (30.11.2026): «Lettura veloce», «Come migliorare la memoria», «Velocità media di lettura».
// Nuclei — docs/growth/seo/pages/learn/<key>.it.md. Principio: la risposta nelle prime due frasi del lead e nel blocco
// «In breve», poi livelli di approfondimento. Fatti e fonti come EN/DE.
// 🔒 Norma di lettura: l'italiano in IReST ha una norma propria — 188 parole/min ad alta voce, 18–35 anni.

import type { Article } from "../articles";

const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const RAYNER_1998 = {
  text: "Rayner, K. (1998). Eye movements in reading and information processing: 20 years of research. Psychological Bulletin, 124(3), 372–422.",
  url: "https://doi.org/10.1037/0033-2909.124.3.372",
};
const BRYSBAERT_2019 = {
  text: "Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.",
  url: "https://doi.org/10.1016/j.jml.2019.104047",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const IT_ARTICLES: Article[] = [
  // ───────────────────────────── Lettura veloce ─────────────────────────────
  {
    key: "speed-reading",
    slug: "lettura-veloce",
    name: "Lettura veloce",
    blurb: "La lettura veloce funziona? Cosa dice la ricerca e come leggere davvero più in fretta.",
    title: "Lettura veloce: tecniche, esercizi e cosa funziona davvero",
    description:
      "Lettura veloce: cosa dice la ricerca sulle tecniche di lettura rapida e come leggere più velocemente senza capire di meno. Con una tabella delle tecniche.",
    h1: "Lettura veloce: cosa funziona davvero",
    cluster: "lettura veloce · tecniche di lettura veloce · lettura rapida · come leggere più velocemente",
    lead:
      "Con la lettura veloce si guadagna poco: con la pratica leggi un po' più in fretta, ma molte volte più in fretta solo a scapito della comprensione. Qui in breve perché, quali tecniche di lettura veloce i ricercatori hanno messo alla prova e cosa aiuta davvero a leggere più velocemente.",
    takeaways: [
      "Gli occhi non scorrono sulla riga, **saltano e si fermano**; si legge durante le pause, che durano circa un quarto di secondo ciascuna.",
      "Vedi nitido solo una piccola finestra: circa **14–15 lettere** a destra del punto fissato. Nessun esercizio la allarga in modo apprezzabile.",
      "A una velocità molto superiore a quella normale **la comprensione cala**: è la conclusione principale di una grande rassegna del 2016.",
      "Quello che aiuta davvero è poco spettacolare: leggere di più, ampliare vocabolario e conoscenze, scorrere in modo consapevole, eliminare le distrazioni.",
    ],
    sections: [
      {
        id: "come-si-legge",
        h2: "Come funziona davvero la lettura",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "dura una normale pausa dello sguardo: è lì che leggi" },
              { value: "7–9", label: "lettere è lungo un tipico salto degli occhi in inglese" },
              { value: "14–15", label: "lettere a destra l'occhio le riconosce nitide" },
            ],
          },
          {
            t: "p",
            text: "Gli occhi si muovono sulla riga a salti rapidi, le **saccadi**, e si fermano nelle **fissazioni**. Durante un salto non percepiamo quasi nulla; si legge nelle pause. Un lettore esperto fa diverse fissazioni al secondo.",
          },
          {
            t: "figure",
            id: "saccadi-e-fissazioni",
            alt: "Schema dei movimenti oculari lungo una riga: fissazioni come punti, saccadi come frecce, una regressione all'indietro",
            caption: "Fissazioni (punti) e saccadi (frecce) su una riga di testo. Ogni tanto lo sguardo torna indietro: è una regressione.",
            brief: "Схема 16:9: строка итальянского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-итальянски: fissazione, saccade, regressione.",
          },
          {
            t: "p",
            text: "A ogni fissazione è nitida solo una piccola zona: circa 14–15 lettere a destra del punto fissato e qualcuna a sinistra. Più in là le parole sono troppo sfocate per riconoscerle. Proprio questo limite dell'occhio è il motivo principale per cui le grandi promesse dei corsi sbattono contro un muro.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Circa il 10–15% dei movimenti degli occhi durante la lettura va **all'indietro**. Queste regressioni nascono di solito quando qualcosa non è stato capito. Fanno parte del lavoro di comprensione e non sono una cattiva abitudine da eliminare.",
          },
        ],
      },
      {
        id: "tecniche",
        h2: "Tecniche di lettura veloce e cosa dice la ricerca",
        blocks: [
          {
            t: "p",
            text: "Nel 2016 un gruppo di importanti ricercatori della lettura ha esaminato a fondo le promesse della lettura rapida e dei relativi corsi. Ecco come se la sono cavata le tecniche più popolari.",
          },
          {
            t: "table",
            head: ["Tecnica", "Cosa promette", "Cosa mostra la ricerca"],
            rows: [
              ["**Leggere con il dito o un puntatore**", "Gli occhi avanzano senza intoppi", "Aiuta a mantenere ritmo e attenzione. Nessuna prova che così si legga molte volte più in fretta con piena comprensione."],
              ["**Leggere tutta la riga in una volta**", "Usare la visione periferica e cogliere di più", "La finestra nitida è di circa 15 lettere. Le parole fuori non si riconoscono: «vederle» non significa leggerle."],
              ["**Spegnere la voce interiore**", "La subvocalizzazione rallenta", "La voce interiore sembra aiutare la comprensione, soprattutto nei testi difficili."],
              ["**App «una parola alla volta»** (RSVP)", "Niente movimenti oculari superflui", "Tolgono la possibilità di tornare indietro, e la comprensione dei testi difficili cala."],
              ["**Lettura a scorrimento**", "Leggere solo l'essenziale", "Una strategia legittima, purché tu sappia che scambi i dettagli con la velocità."],
            ],
          },
          {
            t: "compare",
            good: { title: "Regge alla verifica", items: ["Scorrere quando ti serve solo il nocciolo", "Un puntatore per tenere l'attenzione sulla pagina", "Dare un'occhiata ai titoli prima di leggere"] },
            bad: { title: "Non regge alla verifica", items: ["Tre volte più veloce con la stessa comprensione", "Allenarsi a «vedere» tutta la pagina in una volta", "Spegnere la voce interiore"] },
          },
        ],
      },
      {
        id: "cosa-aiuta",
        h2: "Come leggere più velocemente: cosa aiuta davvero",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Leggi di più e di tutto", text: "I lettori esperti sono veloci soprattutto perché riconoscono subito le parole. Succede perché le hanno già viste tante volte." },
              { title: "Amplia il vocabolario", text: "Ogni parola sconosciuta è una piccola sosta. Meno soste, lettura più rapida." },
              { title: "Costruisci conoscenze sul tema", text: "Gli argomenti familiari si leggono più in fretta e si capiscono meglio: c'è meno di nuovo da elaborare." },
              { title: "Dai un'occhiata prima di leggere", text: "Guarda titoli, primo paragrafo e conclusione. Se sai dove va il testo, lo leggi più facilmente." },
              { title: "Scorri in modo consapevole", text: "Per molti testi di tutti i giorni scorrere è proprio la cosa giusta. L'importante è sapere onestamente che stai scorrendo." },
              { title: "Elimina le distrazioni", text: "Rileggere perché l'attenzione è scappata costa più di quanto qualunque tecnica per gli occhi faccia risparmiare." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Confronta «prima» e «dopo» guardando velocità **e** comprensione insieme: prendi un testo di difficoltà simile, cronometra, calcola le parole al minuto e riassumi quanto hai letto. Ripeti dopo un mese di lettura regolare.",
          },
        ],
      },
      {
        id: "esercizi",
        h2: "Esercizi di lettura veloce: tabelle di Schulte e altri allenamenti",
        blocks: [
          {
            t: "p",
            text: "Le tabelle di Schulte e simili allenamenti online fanno parte di molti corsi di questo tipo. Sono un riscaldamento dell'attenzione piacevole e misurabile, e nella tabella diventi davvero più veloce. I dati però non mostrano che la lettura con piena comprensione ne guadagni. Allenati quindi per il gusto dell'esercizio.",
          },
          {
            t: "cta",
            href: "/test-cognitivi/tabella-di-schulte",
            title: "Tabella di Schulte online",
            text: "Trova i numeri da 1 a 25 in ordine il più in fretta possibile. Tabelle da 3×3 a 7×7.",
            button: "Gioca",
          },
        ],
      },
      {
        id: "miti",
        h2: "Mito o fatto",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Con le giuste tecniche si leggono 1000 parole al minuto capendo tutto.", fact: "La comprensione cala quando la velocità è molto superiore a quella normale. A velocità altissime si tratta di scorrere." },
              { myth: "Tornare indietro su una riga è una cattiva abitudine.", fact: "Le regressioni sono una parte normale della lettura: aiutano a correggere i malintesi." },
              { myth: "Le app che mostrano una parola alla volta sono la via più rapida per leggere meglio.", fact: "Tolgono la possibilità di tornare indietro, e i testi difficili si capiscono peggio." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Che cos'è la lettura veloce?", a: "Un insieme di tecniche che promettono di aumentare di molto la velocità di lettura: puntatore, lettura di righe intere, rinuncia alla subvocalizzazione, parole mostrate una alla volta. I corsi promettono velocità moltiplicate." },
      { q: "La lettura veloce funziona?", a: "Leggere un po' più in fretta con la pratica è possibile. Molte volte la velocità normale con la stessa comprensione invece no: gli studi mostrano che a velocità molto alte le persone scorrono il testo." },
      { q: "Lettura veloce e lettura rapida sono la stessa cosa?", a: "Sì, sono due nomi per la stessa cosa. In italiano si usano entrambi, e spesso anche l'inglese «speed reading»." },
      { q: "Quali sono le tecniche di lettura veloce?", a: "Puntatore, lettura a scorrimento e di righe intere, soppressione della voce interiore, presentazione parola per parola (RSVP) e lettura preliminare. Di queste reggono davvero solo la gestione consapevole dell'attenzione e lo scorrimento, quando conta solo il nocciolo." },
      { q: "Devo smettere di subvocalizzare?", a: "Gli studi mostrano che la voce interiore aiuta a capire, soprattutto nei testi difficili. Chi la sopprime di solito paga con la comprensione." },
      { q: "Quale risultato è realistico?", a: "Leggere comodamente nella parte alta della fascia normale, con piena comprensione. Lettura regolare e un vocabolario ricco portano lì la maggior parte delle persone, con il tempo." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/test-cognitivi/tabella-di-schulte", title: "Tabella di Schulte online", body: "L'allenamento dell'attenzione che i corsi di lettura veloce adorano." },
      { href: "/test-cognitivi/test-velocita-di-lettura", title: "Test di velocità di lettura", body: "Quante parole al minuto leggi, con verifica della comprensione." },
      { href: "/articoli/come-migliorare-la-memoria", title: "Come migliorare la memoria", body: "Cosa funziona e cosa no, secondo la ricerca." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Come migliorare la memoria ─────────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "come-migliorare-la-memoria",
    name: "Come migliorare la memoria",
    blurb: "Cosa conferma la ricerca, se i giochi per la mente aiutano e quali abitudini funzionano meglio.",
    title: "Come migliorare la memoria: cosa funziona davvero e cosa no",
    description:
      "Come migliorare la memoria: cosa conferma la ricerca (sonno, autoverifica, ripasso distanziato, movimento) e se i giochi per la mente aiutano davvero.",
    h1: "Come migliorare la memoria: cosa funziona e cosa no",
    cluster: "come migliorare la memoria · allenare la memoria · esercizi per la memoria",
    lead:
      "Per la memoria funzionano meglio il sonno, l'autoverifica invece della rilettura, il ripasso distanziato e l'attività fisica regolare. I giochi per la mente ti fanno migliorare nel gioco stesso, ma sulla memoria di tutti i giorni agiscono poco.",
    takeaways: [
      "Il **sonno** consolida i ricordi; dormire poco peggiora in modo affidabile attenzione e apprendimento.",
      "L'**autoverifica** (richiamare invece di rileggere) giova alla memoria più della rilettura.",
      "Il **ripasso distanziato** su più giorni batte lo studio tutto d'un fiato.",
      "L'**attività aerobica** è associata a una memoria migliore nelle persone anziane.",
      "I **giochi per la mente** migliorano in modo affidabile il punteggio nel gioco, ma incidono poco sulla memoria quotidiana: tre grandi fonti sono d'accordo.",
    ],
    sections: [
      {
        id: "cosa-funziona",
        h2: "Come migliorare la memoria: cosa è dimostrato",
        blocks: [
          {
            t: "table",
            head: ["Abitudine", "Perché aiuta", "Come iniziare"],
            rows: [
              ["**Sonno**", "Il consolidamento dei ricordi avviene in gran parte nel sonno; dormire poco peggiora attenzione e apprendimento", "Andare a letto alla stessa ora, soprattutto prima dei giorni in cui devi studiare"],
              ["**Autoverifica**", "Richiamare le informazioni giova alla memoria più che rileggerle", "Dopo aver letto, chiudere il libro e scrivere cosa ti è rimasto"],
              ["**Ripasso distanziato**", "Ripassare su più giorni funziona meglio che studiare tutto in una seduta", "Ripassare dopo un giorno, dopo qualche giorno e dopo una settimana"],
              ["**Movimento**", "L'attività aerobica è associata, negli anziani, a una memoria migliore e a un ippocampo più grande", "Camminare a passo svelto quasi tutti i giorni della settimana"],
            ],
          },
          {
            t: "p",
            text: "Anche i rapporti sociali e l'apprendimento di abilità davvero nuove, come una lingua o uno strumento, sono associati negli anni a una migliore salute cognitiva.",
          },
        ],
      },
      {
        id: "giochi",
        h2: "Giochi per la memoria: aiutano davvero?",
        blocks: [
          { t: "p", text: "I ricercatori distinguono due tipi di miglioramento. La differenza tra i due è tutta la storia del brain training." },
          {
            t: "compare",
            good: { title: "Trasferimento vicino: affidabile", items: ["Un punteggio più alto nel gioco allenato", "Risultati migliori in compiti molto simili", "Visibile dopo giorni o settimane"] },
            bad: { title: "Trasferimento lontano: pochi dati", items: ["Ricordare nomi e appuntamenti", "Seguire una lunga conversazione", "Intelligenza e vita quotidiana in generale"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "adulti si sono allenati online per 6 settimane (2010)" },
              { value: "2.832", label: "anziani seguiti per 10 anni (ACTIVE)" },
              { value: "2016", label: "grande rassegna dei dati sul brain training" },
            ],
          },
          {
            t: "table",
            head: ["Studio", "Cosa è stato fatto", "Cosa è emerso"],
            rows: [
              ["**Owen e coll., 2010** (Nature)", "11.430 adulti si sono allenati online per sei settimane su memoria, ragionamento e attenzione", "Progressi nei compiti allenati; nei test non allenati quasi nessun miglioramento, nemmeno in quelli simili"],
              ["**ACTIVE**, 10 anni di osservazione (2014)", "2.832 persone over 65 hanno ricevuto un allenamento di memoria, ragionamento o velocità di elaborazione", "Il guadagno in ragionamento e velocità è durato; nel gruppo memoria è sparito. Tutti i gruppi hanno riferito meno difficoltà nella vita quotidiana (autovalutazione)"],
              ["**Simons e coll., 2016** (rassegna)", "Psicologi hanno esaminato gli studi citati dalle aziende di brain training", "Molti dati sui progressi nei compiti allenati, meno in quelli affini, quasi nessuno sulle abilità quotidiane"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Nel 2016, inoltre, l'autorità statunitense per il commercio (FTC) ha chiuso un accordo con un'azienda di brain training per promesse pubblicitarie ritenute non provate. Grandi promesse su memoria, voti o rallentamento dell'invecchiamento sono un motivo di scetticismo.",
          },
        ],
      },
      {
        id: "esercizi",
        h2: "Esercizi per la memoria: cinque minuti al giorno",
        blocks: [
          { t: "p", text: "Allenare la memoria in cinque minuti al giorno: unisci i giochi per la mente a ciò che è sostenuto dai dati. Un semplice piano quotidiano." },
          {
            t: "steps",
            items: [
              { title: "Riscaldamento con un gioco (2 min)", text: "Scegli quello che ti diverte: un rompicapo, il gioco delle coppie o la tabella di Schulte." },
              { title: "Richiama qualcosa di vero (2 min)", text: "Scrivi senza appunti tre cose che hai imparato ieri. È l'autoverifica." },
              { title: "Programma il ripasso (1 min)", text: "Annota cosa ripasserai tra qualche giorno: così gli intervalli fanno effetto." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Se la memoria ti preoccupa",
            text: "I giochi non sostituiscono una visita medica. Se ti preoccupano cambiamenti della memoria in te o in una persona cara, rivolgiti a un medico: lì esistono strumenti validati.",
          },
        ],
      },
      {
        id: "perche-giocare",
        h2: "E allora perché giocare?",
        blocks: [
          { t: "p", text: "Un breve gioco quotidiano può essere di per sé una buona abitudine. Basta sceglierlo per le ragioni giuste." },
          {
            t: "ul",
            items: [
              "**Cinque minuti di vera attenzione.** Niente notifiche, un solo compito.",
              "**Progressi visibili.** Migliorare in ciò che alleni dà soddisfazione, ed è un progresso reale in quell'abilità.",
              "**Un controllo quotidiano.** I risultati cambiano con poco sonno, stress e ora del giorno, e questo dice qualcosa di te.",
              "**Piacere.** Un rompicapo che ti piace è meglio di un feed infinito.",
            ],
          },
          {
            t: "p",
            text: "Brainura è un'app di allenamento e svago: diciamo che i giochi allenano i compiti su cui si basano e non promettiamo di riconoscere, curare o prevenire nulla.",
          },
        ],
      },
    ],
    faq: [
      { q: "I giochi per la mente aiutano a migliorare la memoria?", a: "Migliorano in modo affidabile il tuo punteggio nei giochi stessi e in compiti molto simili. Dati che migliorino la memoria di tutti i giorni quasi non ce ne sono." },
      { q: "Cosa aiuta a migliorare la memoria?", a: "Un buon sonno, l'autoverifica invece della rilettura, il ripasso distanziato e l'attività fisica e sociale sono meglio documentati dei soli giochi." },
      { q: "Come posso allenare la memoria?", a: "Unisci più abitudini: sonno regolare, richiamare ogni giorno quanto imparato senza aiuti, ripassare dopo qualche giorno e camminare o fare altra attività aerobica. L'effetto si accumula nelle settimane." },
      { q: "Come allenare la memoria visiva?", a: "Allenare un compito preciso, come il gioco delle coppie o ricordare la posizione degli oggetti, migliora proprio quel compito. Perché ne benefici la vita quotidiana servono tecniche consapevoli: mettere in parole ciò che vedi e immaginare una scena." },
      { q: "Quanto tempo al giorno dedicare ai giochi per la mente?", a: "Bastano pochi minuti. Sessioni brevi e regolari si mantengono più facilmente, quelle lunghe portano più stanchezza che benefici." },
    ],
    sources: [
      { text: "Owen, A. M., et al. (2010). Putting brain training to the test. Nature, 465(7299), 775–778.", url: "https://doi.org/10.1038/nature09042" },
      {
        text: "Rebok, G. W., et al. (2014). Ten-year effects of the Advanced Cognitive Training for Independent and Vital Elderly cognitive training trial on cognition and everyday functioning in older adults. Journal of the American Geriatrics Society, 62(1), 16–24.",
        url: "https://doi.org/10.1111/jgs.12607",
      },
      { text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.", url: "https://doi.org/10.1177/1529100616661983" },
      { text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
      {
        text: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
        url: "https://doi.org/10.1037/0033-2909.132.3.354",
      },
      { text: "Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.", url: "https://doi.org/10.1038/nrn2762" },
      {
        text: "Erickson, K. I., et al. (2011). Exercise training increases size of hippocampus and improves memory. Proceedings of the National Academy of Sciences, 108(7), 3017–3022.",
        url: "https://doi.org/10.1073/pnas.1015950108",
      },
    ],
    related: [
      { href: "/test-cognitivi/test-di-memoria", title: "Test di memoria online", body: "Lo span della memoria a breve termine e di lavoro in due minuti." },
      { href: "/articoli/lettura-veloce", title: "Lettura veloce", body: "Cosa funziona davvero nella lettura rapida." },
      { href: "/giochi-per-la-mente/gioco-2048", title: "Gioco 2048", body: "Un rompicapo tranquillo, senza timer." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Velocità media di lettura ─────────────────────────────
  {
    key: "average-reading-speed",
    slug: "velocita-media-di-lettura",
    name: "Velocità media di lettura",
    blurb: "Quante parole al minuto legge un adulto e da cosa dipende.",
    title: "Velocità media di lettura: quante parole al minuto?",
    description:
      "Velocità media di lettura di un adulto in italiano: cosa dicono gli studi, quante pagine all'ora sono e cosa pensare delle «1000 parole al minuto».",
    h1: "Velocità media di lettura: quante parole al minuto legge un adulto",
    cluster: "velocità media di lettura · parole al minuto · velocità di lettura adulti",
    lead:
      "La velocità media di lettura ad alta voce di un adulto in italiano è di **188 parole al minuto**: tanto hanno letto le persone tra i 18 e i 35 anni nello studio internazionale IReST. In silenzio la maggior parte legge più in fretta. Qui trovi da dove vengono i numeri, quanto durano i testi di tutti i giorni e cosa pensare delle «1000 parole al minuto».",
    takeaways: [
      "Per l'italiano esiste una norma propria, misurata con cura: **188 parole al minuto** ad alta voce, adulti tra i 18 e i 35 anni (IReST, 2012).",
      "In inglese sono 228 ad alta voce: non perché chi parla inglese legga più in fretta, ma perché le parole inglesi sono in media **più corte**.",
      "In silenzio si legge più in fretta. Per l'inglese c'è una grande rassegna: **238** parole al minuto in silenzio. Tra lingue diverse i numeri non si trasferiscono direttamente.",
      "Leggere molto più in fretta della norma significa scorrere: la velocità si paga con la comprensione.",
      "Il tuo numero lo scopri con il [test di velocità di lettura](/test-cognitivi/test-velocita-di-lettura), circa due minuti.",
    ],
    sections: [
      {
        id: "numeri",
        h2: "Velocità di lettura degli adulti: i numeri",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "188", label: "parole al minuto, italiano ad alta voce" },
              { value: "228", label: "parole al minuto, inglese ad alta voce" },
              { value: "17", label: "lingue misurate allo stesso modo (IReST)" },
              { value: "238", label: "parole al minuto, inglese in silenzio (rassegna 2019)" },
            ],
          },
          {
            t: "p",
            text: "I numeri vengono dallo **studio IReST** (Trauzettel-Klosinski e Dietz, 2012): testi divulgativi di pari difficoltà in 17 lingue, letti ad alta voce da madrelingua di ciascuna lingua. È il confronto più pulito tra norme di lettura di lingue diverse, e l'italiano c'è fin dall'inizio.",
          },
          {
            t: "bars",
            title: "Lettura ad alta voce, adulti 18–35 anni",
            unit: "parole/min",
            items: [
              { label: "Italiano", value: 188, highlight: true },
              { label: "Tedesco", value: 179 },
              { label: "Francese", value: 195 },
              { label: "Spagnolo", value: 218 },
              { label: "Inglese", value: 228 },
            ],
            note: "Fonte: IReST (2012), Table 2. La differenza tra lingue dipende in gran parte dalla lunghezza delle parole, non dalla «velocità» dei lettori.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Perché «ad alta voce»?",
            text: "La lettura ad alta voce si misura in modo più semplice e onesto: si sente che ogni parola è stata davvero letta. La lettura silenziosa è più veloce. Per l'inglese esiste una norma di **238 parole al minuto** in silenzio (rassegna di Brysbaert, 2019, 190 studi); per l'italiano una rassegna altrettanto ampia non c'è.",
          },
        ],
      },
      {
        id: "pagine-all-ora",
        h2: "Quante pagine all'ora sono",
        blocks: [
          {
            t: "p",
            text: "Le parole al minuto sono astratte. Ecco cosa significano per i testi di tutti i giorni. Una pagina di un normale tascabile ha circa 250–300 parole, ma la densità dipende molto dall'edizione.",
          },
          {
            t: "table",
            caption: "Tempo di lettura a due velocità",
            head: ["Testo", "Parole", "190 parole/min", "250 parole/min"],
            rows: [
              ["Pagina di un libro", "≈ 250", "≈ 1 min 20 s", "≈ 1 min"],
              ["Articolo di giornale", "≈ 700", "≈ 4 min", "≈ 3 min"],
              ["Lungo reportage di rivista", "≈ 4.500", "≈ 24 min", "≈ 18 min"],
              ["Romanzo breve", "≈ 50.000", "≈ 4 h 25 min", "≈ 3 h 20 min"],
              ["Romanzo corposo", "≈ 120.000", "≈ 10 h 30 min", "≈ 8 h"],
            ],
            note: "Calcolo semplice: parole ÷ parole al minuto. Nella vita reale ci sono pause, riletture e passaggi difficili.",
          },
          {
            t: "p",
            text: "A una velocità media arrivi a circa **40–60 pagine all'ora** di un libro normale. Un saggio difficile può facilmente dimezzarle: è normale e non è segno di lettura lenta.",
          },
        ],
      },
      {
        id: "scopo",
        h2: "La velocità di lettura dipende dal perché leggi",
        blocks: [
          { t: "p", text: "Una sola velocità di lettura non esiste. La stessa persona legge in modo molto diverso a seconda del compito. Nessuna modalità è sbagliata: sono strumenti diversi." },
          {
            t: "table",
            head: ["Tipo di lettura", "Velocità", "Cosa dà"],
            rows: [
              ["**Studio**: leggere per ricordare", "Più lenta del solito", "Dettagli, collegamenti, ricordo duraturo"],
              ["**Lettura normale** con comprensione", "La tua velocità abituale", "Piena comprensione del testo"],
              ["**Scorrimento**: titoli, prime frasi, parole chiave", "Molto più veloce", "L'idea di fondo, i dettagli si perdono"],
              ["**Ricerca** di un dato o di un nome", "La più veloce", "Una risposta e poco più"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Decidi prima: sto studiando, leggendo o scorrendo? Una scelta consapevole è il modo più semplice per impiegare meno tempo senza perdere l'importante.",
          },
        ],
      },
      {
        id: "fattori",
        h2: "Cosa accelera e cosa rallenta la lettura",
        blocks: [
          {
            t: "ul",
            items: [
              "**Il testo.** Un tema familiare, parole frequenti e frasi brevi si leggono in fretta; testi tecnici, frasi lunghe e parole nuove rallentano chiunque.",
              "**Vocabolario e pratica.** Chi legge molto riconosce subito più parole, e la lettura fluente si basa proprio su questo riconoscimento immediato.",
              "**Conoscenze sul tema.** Più sai, meno novità ci sono nel testo e più in fretta procedi.",
              "**Attenzione.** Una buona parte della «lettura lenta» è rilettura dopo che i pensieri sono andati altrove.",
              "**Lingua.** Le parole italiane sono più lunghe di quelle inglesi: per questo, a parità di abilità, in italiano risultano meno «parole al minuto».",
              "**Schermo o carta.** Nella velocità la differenza di solito è piccola, ma la comprensione di lunghi testi divulgativi è spesso un po' migliore su carta, soprattutto sotto pressione di tempo.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Illustrazione dei fattori che cambiano la velocità di lettura: difficoltà del testo, vocabolario, attenzione",
            caption: "A cambiare la velocità di lettura sono soprattutto il testo e la familiarità con esso, non gli occhi.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-итальянски.",
          },
        ],
      },
      {
        id: "miti",
        h2: "Miti sulla velocità media di lettura",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Un adulto normale legge 300 parole al minuto e più.", fact: "Persino per l'inglese, dove le parole sono più corte, la stima migliore per la lettura silenziosa è di circa 238 parole al minuto. Ad alta voce, in italiano, sono 188." },
              { myth: "Con l'allenamento chiunque può leggere 1000 parole al minuto con piena comprensione.", fact: "La ricerca sulla lettura trova un compromesso: molto oltre la velocità normale la comprensione cala. Le velocità altissime sono scorrimento." },
              { myth: "Pronunciare mentalmente le parole è una cattiva abitudine.", fact: "La voce interiore sembra aiutare la comprensione, soprattutto nei testi difficili. Chi la sopprime di solito paga con la comprensione." },
            ],
          },
          { t: "p", text: "Le tecniche di lettura veloce una per una le analizziamo nell'articolo sulla [lettura veloce](/articoli/lettura-veloce)." },
        ],
      },
      {
        id: "misurare",
        h2: "Come misurare la tua velocità di lettura",
        blocks: [
          {
            t: "cta",
            href: "/test-cognitivi/test-velocita-di-lettura",
            title: "La via rapida: il nostro test di lettura",
            text: "Un breve testo in italiano, un cronometro invisibile e tre domande: la velocità conta solo insieme alla comprensione.",
            button: "Vai al test",
          },
          { t: "h3", text: "Oppure a mano, con un libro qualsiasi" },
          {
            t: "steps",
            items: [
              { title: "Prendi della prosa normale", text: "Una pagina di un romanzo o di un saggio che non conosci. Niente manuali né poesie." },
              { title: "Conta le parole", text: "Conta le parole di tre righe piene, fai la media e moltiplica per il numero di righe della pagina." },
              { title: "Leggi per un minuto", text: "Imposta un timer e leggi al tuo ritmo abituale, come se volessi ricordare il contenuto." },
              { title: "Calcola", text: "Parole lette ÷ minuti = le tue parole al minuto." },
              { title: "Verifica", text: "Riassumi quanto letto in due frasi. Velocità senza comprensione non è velocità di lettura." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Quante parole al minuto dovrebbe leggere un adulto?", a: "«Dovrebbe» è la parola sbagliata: le norme per adulti descrivono una media, non un obbligo. Ad alta voce gli adulti tra i 18 e i 35 anni leggono testi italiani a una media di 188 parole al minuto, in silenzio più in fretta. Una buona velocità è quella a cui capisci e ricordi ciò che leggi." },
      { q: "Quante pagine si leggono in un'ora?", a: "A una velocità media circa 40–60 pagine di un libro normale, a seconda della densità della pagina e della difficoltà del testo." },
      { q: "Com'è per i bambini?", a: "Le prove di lettura a scuola (come le prove MT) riguardano i bambini, la lettura ad alta voce e la verifica in classe. Crescono di anno in anno e non hanno nulla a che vedere con le norme per adulti." },
      { q: "Si può aumentare la velocità di lettura?", a: "Leggere di più, ampliare il vocabolario e leggere di argomenti familiari rendono la lettura più rapida e facile. Le tecniche che promettono il triplo di solito trasformano la lettura in scorrimento." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/test-cognitivi/test-velocita-di-lettura", title: "Test di velocità di lettura", body: "Le tue parole al minuto, con verifica della comprensione." },
      { href: "/articoli/lettura-veloce", title: "Lettura veloce", body: "Cosa rivelano i movimenti degli occhi sulla lettura rapida." },
      { href: "/giochi-per-la-mente/lettura-allo-specchio", title: "Lettura allo specchio", body: "Leggi un testo riflesso e rispondi a una domanda." },
    ],
    published: "2026-11-30",
  },
];
