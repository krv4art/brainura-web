// Articoli del portale in italiano, pacchetto 1 (PORTAL_PLAN §11, 30.11.2026): Memoria di lavoro, Effetto Dunning-Kruger,
// Tecnica del pomodoro. Nuclei — docs/growth/seo/pages/learn/<key>.it.md. Fatti e fonti come EN/DE.
// Testo scritto in italiano da zero sul contenuto, non tradotto.
// 🔒 Confine tematico (§9.2): disturbi della memoria e ADHD — solo una frase «rivolgersi a un professionista».

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};

export const IT_ARTICLES_2: Article[] = [
  // ───────────────────────────── Memoria di lavoro ─────────────────────────────
  {
    key: "working-memory",
    slug: "memoria-di-lavoro",
    name: "Memoria di lavoro",
    blurb: "Cos'è la memoria di lavoro, come la spiega il modello di Baddeley e quante cose può contenere.",
    title: "Memoria di lavoro: cos'è, come funziona e quanto contiene",
    description:
      "La memoria di lavoro è il blocco note del pensiero: tiene poche cose per qualche secondo mentre ci lavori. Modello di Baddeley, capacità, allenamento.",
    h1: "Memoria di lavoro: cos'è e come è fatta",
    cluster: "memoria di lavoro · cos'è la memoria di lavoro · memoria a breve termine · capacità della memoria di lavoro · esercizi memoria di lavoro",
    lead:
      "La memoria di lavoro è una piccola scrivania mentale su cui tieni le informazioni per qualche secondo mentre ci fai qualcosa: calcolare a mente, seguire le indicazioni del navigatore, non perdere il filo di una conversazione. Ci stanno poche cose, eppure quasi tutto ciò a cui pensi passa da lì.",
    takeaways: [
      "**Questa memoria** tiene poche informazioni per qualche secondo e ti permette di lavorarci. La memoria a breve termine conserva soltanto, quella di lavoro conserva ed elabora.",
      "La spiegazione più nota è il **modello di Baddeley e Hitch**: un «esecutivo centrale» dirige l'attenzione, magazzini separati tengono suoni e parole, immagini e luoghi, e un buffer episodico mette tutto insieme.",
      "La capacità è piccola: il numero classico è **7 ± 2** elementi, gli studi più recenti arrivano a **circa 4** unità di senso.",
      "Allenarsi con questi compiti migliora proprio quei compiti. Prove che aumenti l'intelligenza o il rendimento scolastico quasi non ce ne sono.",
      "Vuoi mettere alla prova la tua? La modalità «cifre all'indietro» del [test di memoria](/test-cognitivi/test-di-memoria) è il compito classico per questo.",
    ],
    sections: [
      {
        id: "cos-e",
        h2: "Cos'è la memoria di lavoro? Spiegata in modo semplice",
        blocks: [
          {
            t: "p",
            text: "È la parte della memoria con cui pensi. Leggi questa frase fino in fondo e ricordi ancora come cominciava: è lei al lavoro. Senti un numero di telefono e lo tieni a mente finché non l'hai composto: anche questa.",
          },
          {
            t: "p",
            text: "Il termine nel suo significato attuale l'hanno introdotto gli psicologi britannici **Alan Baddeley e Graham Hitch** nel 1974. La loro idea: il cervello non si limita a ricordare per poco, tiene le informazioni «accese» per ragionare, capire e imparare. Per questo la si paragona spesso a un **blocco note** o a una **scrivania**. A volte si parla anche di **memoria operativa**: è un altro nome per la stessa cosa.",
          },
          { t: "h3", text: "Esempi di tutti i giorni" },
          {
            t: "ul",
            items: [
              "**Calcolo a mente:** per moltiplicare 17 per 4 devi tenere 40 mentre aggiungi 28.",
              "**Ricetta:** ricordare «due uova, sbatterle, poi la farina» mentre hai le mani occupate.",
              "**Strada:** «seconda a sinistra, alla farmacia a destra», senza dimenticarlo fino alla farmacia.",
              "**Conversazione:** tenere a mente la domanda dell'altro mentre finisce di parlare.",
              "**Lettura:** seguire una frase lunga piena di subordinate e collegare la fine all'inizio.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Tutti gli esempi hanno una cosa in comune: l'informazione serve **per secondi o minuti**, poi può andarsene. Quello che ti servirà tra una settimana deve finire nella memoria a lungo termine.",
          },
        ],
      },
      {
        id: "modello-baddeley",
        h2: "Come è fatta: il modello di Baddeley e Hitch",
        blocks: [
          {
            t: "p",
            text: "Il modello del 1974 divide il sistema in una parte di controllo e due magazzini. Nel 2000 Baddeley aggiunse una quarta componente, il buffer episodico. È ancora oggi il modello più noto nei manuali di psicologia, ed è da qui che viene la spiegazione diffusa del perché la sua capacità sia così limitata.",
          },
          {
            t: "table",
            caption: "Le quattro componenti del modello di Baddeley",
            head: ["Componente", "Cosa fa", "Esempio"],
            rows: [
              ["Esecutivo centrale", "Dirige l'attenzione, passa da un compito all'altro, decide con cosa riempire i magazzini. Da solo non conserva quasi nulla.", "Decidere di non ascoltare la radio mentre conti il resto"],
              ["Circuito fonologico", "Tiene suoni e parole per qualche secondo e li rinfresca con il ripasso mentale (la voce interiore).", "Ripetersi sottovoce un numero di telefono"],
              ["Taccuino visuo-spaziale", "Tiene immagini, forme e luoghi: la memoria visiva e spaziale.", "Immaginare dove hai parcheggiato o ruotare una figura a mente"],
              ["Buffer episodico (dal 2000)", "Unisce suono, immagine e significato in un episodio e fa da ponte verso la memoria a lungo termine.", "Ricordare una breve scena: chi ha detto cosa e dove"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schema del modello di Baddeley: in alto l'esecutivo centrale, sotto circuito fonologico, buffer episodico e taccuino visuo-spaziale, in basso la memoria a lungo termine",
            caption: "Il modello multicomponenziale di Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с итальянскими подписями: «Esecutivo centrale» сверху; «Circuito fonologico», «Buffer episodico», «Taccuino visuo-spaziale» в ряд; полоса «Memoria a lungo termine» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Perché questa suddivisione? Perché le parti si disturbano in modo diverso. Chi ripete una parola ad alta voce ricorda molto peggio un elenco di parole, ma uno schema quasi altrettanto bene. Seguire con gli occhi un punto in movimento, al contrario, disturba più la memoria spaziale di quella verbale. Ne segue che il materiale **verbale** e quello **visuo-spaziale** hanno magazzini propri, con sopra un esecutivo comune.",
          },
        ],
      },
      {
        id: "differenze",
        h2: "Memoria di lavoro, a breve e a lungo termine: le differenze",
        blocks: [
          {
            t: "p",
            text: "Questi tipi di memoria si confondono spesso. Si sovrappongono, ma non sono la stessa cosa. La memoria a breve termine serve a **tenere**, quella di lavoro a **tenere ed elaborare**, quella a lungo termine a **conservare**.",
          },
          {
            t: "table",
            head: ["", "Memoria a breve termine", "Memoria di lavoro", "Memoria a lungo termine"],
            rows: [
              ["Cosa fa", "Tiene per poco", "Tiene ed elabora", "Conserva per dopo"],
              ["Quanto dura", "Secondi", "Secondi, finché tieni l'informazione a mente", "Da minuti a tutta la vita"],
              ["Quanto contiene", "Pochi elementi", "Pochi elementi (circa 4 unità)", "Nessun limite pratico trovato"],
              ["Compito tipico", "Ripetere 7 cifre come le hai sentite", "Ripetere 7 cifre all'indietro", "Ricordare cosa hai mangiato ieri a colazione"],
            ],
            note: "Molti ricercatori non considerano la memoria a breve termine un sistema a sé, ma la parte di «magazzino» di quella di lavoro.",
          },
          {
            t: "cta",
            href: "/test-cognitivi/test-di-memoria",
            title: "In avanti o all'indietro: prova entrambe le modalità",
            text: "Il test di memoria ha cifre, cifre all'indietro (proprio il «blocco note») e una griglia (spaziale). Due minuti, senza registrazione.",
            button: "Vai al test di memoria",
          },
        ],
      },
      {
        id: "capacita",
        h2: "Capacità: quante cose ci stanno sulla scrivania?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementi, la stima classica di George Miller (1956)" },
              { value: "≈ 4", label: "unità, la stima di Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Nel 1956 George Miller notò che le persone tengono a mente circa **sette** elementi, più o meno due: cifre, lettere o parole. Il «magico numero sette» è diventato una delle idee più citate della psicologia.",
          },
          {
            t: "p",
            text: "Più tardi si è scoperto che sette è generoso. Se non si possono ripetere mentalmente gli elementi e raggrupparli in pezzi più grandi, il limite è più vicino a **tre-cinque unità**; Nelson Cowan ha riassunto: circa quattro. Un'unità è qualsiasi cosa familiare: F-I-A-T-R-A-I sono sette lettere, ma solo due unità se le leggi come FIAT e RAI.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Perché raggruppare aiuta",
            text: "Non a caso i numeri di telefono e delle carte si stampano a gruppi. Spezzare una lunga sequenza in pezzi familiari è il modo più semplice per far stare di più sulla stessa piccola scrivania.",
          },
          {
            t: "p",
            text: "Quanto dura l'informazione? Senza ripasso **qualche secondo**: appena l'attenzione si sposta, il contenuto sbiadisce o viene scalzato da quello nuovo. Finché ripeti, resta finché ripeti.",
          },
        ],
      },
      {
        id: "allenare",
        h2: "Si può allenare la memoria di lavoro? E come?",
        blocks: [
          {
            t: "p",
            text: "Qui articoli divulgativi e ricerca prendono strade diverse. Chi si esercita in questi compiti migliora in modo affidabile **proprio in quei compiti**. Resta aperto se il beneficio passi ad altro.",
          },
          {
            t: "compare",
            good: {
              title: "Cosa confermano i dati",
              items: [
                "L'allenamento migliora il risultato nel compito allenato e in compiti molto simili (trasferimento vicino).",
                "Le tecniche aiutano subito: raggruppare, ripetere mentalmente, scrivere.",
                "Alleggerire aiuta: meno compiti si contendono l'attenzione, più spazio resta per ciò che conta.",
              ],
            },
            bad: {
              title: "Cosa non confermano",
              items: [
                "Che questo allenamento aumenti l'intelligenza.",
                "Che migliori in modo affidabile lettura, matematica o voti (trasferimento lontano).",
                "Che l'effetto duri a lungo dopo che si smette di esercitarsi.",
              ],
            },
          },
          {
            t: "p",
            text: "Due meta-analisi di Monica Melby-Lervåg e colleghi hanno riunito decine di studi sull'allenamento. Hanno trovato progressi a breve termine in compiti simili, ma nessun beneficio convincente per l'intelligenza e le altre abilità di «trasferimento lontano». Questo si accorda con il dibattito più ampio su [come migliorare la memoria e se i giochi per la mente aiutano](/articoli/come-migliorare-la-memoria).",
          },
          { t: "h3", text: "Vivere con una piccola «scrivania»" },
          {
            t: "steps",
            items: [
              { title: "Scrivi", text: "Liste, appunti e schizzi tolgono informazioni dalla testa e fanno spazio per pensare." },
              { title: "Raggruppa", text: "Riunisci numeri, passaggi e idee in poche unità sensate invece che in tante piccole." },
              { title: "Una cosa alla volta", text: "A ogni cambio l'esecutivo deve «ricaricare» il compito. Aiutano blocchi di lavoro concentrato, come la [tecnica del pomodoro](/articoli/tecnica-del-pomodoro)." },
              { title: "Ripeti mentalmente", text: "Il ripasso in testa tiene «fresco» il circuito fonologico per i secondi che servono." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Con l'età cambia gradualmente, e stanchezza e stress la riducono temporaneamente. Se i problemi di memoria disturbano la vita di tutti i giorni, rivolgiti a un medico: giochi e test non sono un sostituto.",
          },
        ],
      },
      {
        id: "esercizi",
        h2: "Esercizi per la memoria di lavoro: senti i limiti della tua «scrivania»",
        blocks: [
          {
            t: "p",
            text: "Gli esercizi non ricostruiscono il cervello, ma ti fanno sentire quanto è piccola questa scrivania e allenano la concentrazione. Ognuno dura pochi minuti.",
          },
          {
            t: "ul",
            items: [
              "**Cifre all'indietro:** guardare una sequenza di cifre e digitarla al contrario. Nel [test di memoria](/test-cognitivi/test-di-memoria) scegli la modalità «all'indietro».",
              "**Posizioni sulla griglia:** ricordare quali caselle si sono illuminate e in che ordine. È ciò che fa la modalità griglia dello stesso test, e sulla stessa idea si basa il gioco «Matrice mentale» nell'app Brainura.",
              "**Oggetto invisibile:** nel gioco «La mosca» segui gli spostamenti con l'immaginazione, senza vederli.",
              "**Tenere una regola contro l'interferenza:** nel [test di Stroop](/test-cognitivi/test-di-stroop) devi dire il colore mentre la parola si impone per essere letta.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Cos'è la memoria di lavoro, in parole semplici?",
        a: "Un blocco note mentale: le poche cose che tieni a mente proprio adesso per usarle, come un numero che stai sommando o la strada che stai facendo.",
      },
      {
        q: "Memoria di lavoro e memoria a breve termine sono la stessa cosa?",
        a: "Non del tutto. La memoria a breve termine tiene le informazioni per poco, quella di lavoro le tiene e ti permette di lavorarci. Molti ricercatori considerano la memoria a breve termine una parte di quella di lavoro.",
      },
      {
        q: "Quanti elementi stanno nella memoria di lavoro?",
        a: "Nella maggior parte degli adulti circa quattro unità di senso, se non si può ripetere mentalmente né raggruppare. Il vecchio «sette più o meno due» è troppo alto.",
      },
      {
        q: "Come capire se ho una buona memoria di lavoro?",
        a: "Il modo più semplice è il compito «cifre all'indietro» del nostro test di memoria gratuito: confronta il risultato con quanto è tipico per gli adulti. Un test è una misura grossolana, ma dà un'idea.",
      },
      {
        q: "Si può allenare la memoria di lavoro?",
        a: "In compiti specifici sì, con la pratica il risultato sale. Che aumenti l'intelligenza o il rendimento scolastico, le meta-analisi quasi non lo trovano.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/test-cognitivi/test-di-memoria", title: "Test di memoria", body: "Cifre, cifre all'indietro e griglia: scopri il tuo span di memoria." },
      { href: "/articoli/come-migliorare-la-memoria", title: "Come migliorare la memoria", body: "Cosa mostrano davvero gli studi sul brain training." },
      { href: "/articoli/tecnica-del-pomodoro", title: "Tecnica del pomodoro", body: "Timer e blocchi di lavoro concentrato: meno cambi di compito." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Effetto Dunning-Kruger ─────────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "effetto-dunning-kruger",
    name: "Effetto Dunning-Kruger",
    blurb: "Perché i principianti sono spesso troppo sicuri di sé, e perché alcuni ricercatori pensano che l'effetto sia un'illusione statistica.",
    title: "Effetto Dunning-Kruger: cos'è, il grafico e le critiche",
    description:
      "L'effetto Dunning-Kruger spiegato in modo semplice: lo studio del 1999, il vero grafico contro il «monte della stupidità», le critiche e un mini autotest.",
    h1: "Effetto Dunning-Kruger: cos'è e se esiste davvero",
    cluster: "effetto Dunning-Kruger · effetto Dunning-Kruger cos'è · grafico Dunning-Kruger · sopravvalutazione di sé · autovalutazione e competenza",
    lead:
      "L'effetto Dunning-Kruger descrive l'osservazione che chi ottiene i risultati peggiori in un compito tende a sopravvalutarli, mentre i migliori li sottovalutano leggermente. David Dunning e Justin Kruger lo hanno descritto in uno studio del 1999, ed è insieme molto famoso e molto discusso.",
    takeaways: [
      "In parole semplici: **meno conosci una cosa, più ti è difficile accorgerti di quanto poco la conosci**, perché una prestazione si giudica con la stessa abilità con cui la si compie.",
      "Nello studio del 1999 il quarto più basso si collocava in media intorno al **12° percentile**, ma si stimava circa al **62°**.",
      "La famosa curva con il «**monte della stupidità**» e la «valle della disperazione» **non viene dallo studio**. Il grafico vero è più semplice.",
      "Alcuni ricercatori ritengono l'effetto **in gran parte un artefatto statistico**, altri trovano un effetto reale ma più piccolo. Su un punto concordano: di solito viene esagerato.",
      "Prova il [mini test qui sotto](#autotest): prima stima il tuo risultato, poi confronta.",
    ],
    sections: [
      {
        id: "cos-e",
        h2: "Cos'è l'effetto Dunning-Kruger? Spiegato in modo semplice",
        blocks: [
          {
            t: "p",
            text: "In parole semplici è un **bias cognitivo dell'autovalutazione**, una forma particolare di sopravvalutazione di sé. A chi manca un'abilità capita spesso di giudicare il proprio risultato sopra la media. Gli autori lo spiegavano con un «doppio fardello»: le conoscenze che servono per svolgere bene un compito sono le stesse che servono per accorgersi di svolgerlo male.",
          },
          {
            t: "p",
            text: "Non si parla di intelligenza in generale, né del fatto che «gli stupidi si credono intelligenti». Ognuno di noi è principiante nella maggior parte delle cose. L'effetto descrive come chiunque possa sbagliarsi su di sé là dove ha poca esperienza. Più sotto trovi anche cosa si può fare in pratica.",
          },
          {
            t: "quote",
            text: "L'ignoranza genera fiducia più spesso della conoscenza.",
            cite: "Charles Darwin, «L'origine dell'uomo» (1871): con questa frase si apre l'articolo di Kruger e Dunning",
          },
          { t: "h3", text: "Esempi di tutti i giorni" },
          {
            t: "ul",
            items: [
              "**I neopatentati** dopo qualche settimana si sentono piuttosto sicuri: non si sono ancora trovati nelle situazioni che avrebbero mostrato il contrario.",
              "**Chi ha appena imparato gli scacchi** batte gli amici e si aspetta di vincere al circolo, dove scopre quante cose non vedeva.",
              "**Il primo mese di lavoro** si pensa che la propria relazione sia ottima; la collega esperta vede lacune che il nuovo arrivato non poteva notare.",
              "**L'altra faccia:** per un esperto un compito sembra facile per tutti, quindi si colloca appena sopra la media.",
            ],
          },
        ],
      },
      {
        id: "studio",
        h2: "Da dove viene: lo studio del 1999",
        blocks: [
          {
            t: "p",
            text: "Nel 1999 Justin Kruger e David Dunning della Cornell University pubblicarono l'articolo «Unskilled and Unaware of It» («Incompetenti e inconsapevoli»). In quattro studi alcuni studenti fecero test di **umorismo, logica e grammatica inglese** e poi stimarono quanto bene se l'erano cavata rispetto agli altri.",
          },
          {
            t: "p",
            text: "Dunning raccontò che l'idea gli venne da una notizia del 1995: un rapinatore di banche si era cosparso il viso di succo di limone, convinto di diventare invisibile alle telecamere. La storia colpisce, ma lo studio parla di studenti comuni e di test comuni.",
          },
          {
            t: "bars",
            title: "Il quarto più basso in Kruger e Dunning (1999)",
            unit: "percentile",
            items: [
              { label: "Il loro risultato reale", value: 12 },
              { label: "Dove si collocavano", value: 62, highlight: true },
            ],
            note: "Media degli studi, come nell'abstract dell'articolo. I migliori, al contrario, sottovalutavano leggermente la propria posizione.",
          },
          {
            t: "p",
            text: "In uno degli esperimenti un breve addestramento alla logica migliorò nei partecipanti più deboli sia il risultato sia la precisione dell'autovalutazione. È l'argomento principale degli autori per sostenere che la sopravvalutazione nasceva dalla mancanza di abilità e non dal desiderio di fare bella figura.",
          },
        ],
      },
      {
        id: "grafico",
        h2: "Grafico Dunning-Kruger: quello vero e il «monte della stupidità»",
        blocks: [
          {
            t: "p",
            text: "Se cerchi il grafico dell'effetto Dunning-Kruger, trovi una curva d'effetto: la fiducia schizza sul «monte della stupidità», precipita nella «valle della disperazione» e risale lentamente verso la competenza. Un'immagine bella sull'apprendimento, ma **lo studio ha trovato altro**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Lo studio ha mostrato che la fiducia prima sale di colpo e poi crolla.",
                fact: "Ogni persona è stata misurata una volta. Il grafico mostra due linee su quattro gruppi di competenza: il risultato reale sale ripido, l'autovalutazione piatta. Le linee si incrociano; non c'è né monte né valle.",
              },
              {
                myth: "I principianti si credono più bravi degli esperti.",
                fact: "I più deboli si collocavano sopra la media, ma comunque più in basso di quanto si collocassero i più forti.",
              },
              {
                myth: "L'effetto dimostra che le persone sicure di sé sono incompetenti.",
                fact: "Descrive una tendenza nei gruppi, non una regola per le singole persone. Molte persone sicure sono capaci, molti principianti modesti.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Due linee su quattro quartili: il percentile reale sale ripido da circa 12 a 86, l'autovalutazione piatta da circa 60 a 75",
            caption: "La forma del grafico originale: risultato reale e autovalutazione per quarti di competenza.",
            brief: "Тот же график, что в EN, с итальянскими подписями: ось X — «Quarto più basso», «2°», «3°», «Quarto più alto»; линии «Risultato reale» и «Autovalutazione». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "esiste",
        h2: "L'effetto Dunning-Kruger esiste davvero?",
        blocks: [
          {
            t: "p",
            text: "È la domanda più importante, e la risposta onesta è: **in parte, ed è più piccolo di quanto si racconti di solito**.",
          },
          { t: "h3", text: "L'argomento «è soprattutto statistica»" },
          {
            t: "p",
            text: "Nel 2016 e nel 2017 Edward Nuhfer e colleghi hanno usato **numeri casuali** al posto di vere autovalutazioni. Disegnato come nel 1999, il puro rumore ha dato un'immagine molto simile: il gruppo basso «sopravvaluta», quello alto «sottovaluta». Bastano due fenomeni comuni: la regressione verso la media (i risultati estremi sono in parte caso) e l'abitudine di quasi tutti a collocarsi un po' sopra la media.",
          },
          {
            t: "p",
            text: "Nel 2020 Gilles Gignac e Marcin Zajenkowski hanno verificato l'ipotesi con metodi che evitano questa trappola, su dati di test di intelligenza. La loro conclusione: l'effetto è **in gran parte** un artefatto, la parte reale nel migliore dei casi è piccola.",
          },
          { t: "h3", text: "L'argomento «qualcosa di vero resta»" },
          {
            t: "p",
            text: "Nel 2021 Rachel Jansen, Anna Rafferty e Tom Griffiths hanno raccolto nuovi dati da test di grammatica e logica e costruito un modello che tiene conto del rumore e dell'abitudine «sono sopra la media». Queste due ragioni non bastavano: i più deboli, in più, **tenevano meno conto degli indizi** su come era andata.",
          },
          {
            t: "compare",
            good: {
              title: "Cosa si conferma",
              items: [
                "Le persone in generale stimano in modo impreciso il proprio risultato.",
                "Nei più deboli l'autovalutazione è in media troppo alta.",
                "Feedback e apprendimento rendono l'autovalutazione più precisa.",
              ],
            },
            bad: {
              title: "Cosa no",
              items: [
                "La curva d'effetto con il «monte della stupidità».",
                "Che i meno capaci siano i più sicuri di sé.",
                "Appiccicare un'etichetta alle singole persone.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Valutare le proprie capacità: un mini test",
        blocks: [
          {
            t: "p",
            text: "Un effetto di gruppo non si riproduce su una persona sola, ma l'idea di fondo si può sentire: l'impressione «è andata bene» non coincide con il risultato. Fai la tua stima prima di vedere la prima domanda.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "al-lavoro",
        h2: "L'autovalutazione al lavoro: come non cadere nella trappola",
        blocks: [
          {
            t: "p",
            text: "Come non scambiare la sicurezza per competenza? Nei colloqui e al lavoro l'effetto Dunning-Kruger si cerca volentieri negli altri, ma è più utile cercarlo in sé. L'autovalutazione di candidati o collaboratori conviene confrontarla con un compito pratico piuttosto che con la sicurezza che mostrano: sicurezza e abilità sono legate meno di quanto sembri.",
          },
          {
            t: "steps",
            items: [
              { title: "Confronta con l'esterno", text: "Voti, scadenze, un secondo parere. La sensazione di sicurezza è un'informazione, non una prova." },
              { title: "Chiedi un feedback concreto", text: "«Cosa cambieresti?» dà più di «Allora, andava bene?»." },
              { title: "Prima le basi, poi il giudizio", text: "Già un breve addestramento alla logica rese più precisa l'autovalutazione dei partecipanti del 1999." },
              { title: "Pensa anche alla trappola opposta", text: "Le persone capaci spesso si sottovalutano. Sentirsi un impostore nonostante i buoni risultati è la sindrome dell'impostore: un altro fenomeno." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "È solo una delle zone cieche del pensiero. Un'altra la senti nel [test di Stroop](/test-cognitivi/test-di-stroop): conoscere il trucco non impedisce alla parola di rallentarti.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Cosa significa l'effetto Dunning-Kruger, in parole semplici?",
        a: "Chi conosce ancora poco una cosa tende a sopravvalutarsi, anche perché gli errori si notano solo con la stessa abilità con cui si evitano.",
      },
      {
        q: "L'effetto Dunning-Kruger è la stessa cosa della presunzione?",
        a: "Ne è una forma particolare: la tendenza di chi ha poca esperienza in qualcosa a sopravvalutare la propria abilità. È una tendenza nei gruppi, non una diagnosi né un motivo per mettere etichette.",
      },
      {
        q: "L'effetto Dunning-Kruger esiste davvero?",
        a: "In parte. Le simulazioni mostrano che il quadro classico nasce in larga parte dal rumore statistico e dall'abitudine a collocarsi sopra la media. Alcuni studi trovano comunque nei più deboli un effetto reale più piccolo.",
      },
      {
        q: "Esiste il «monte della stupidità»?",
        a: "No. È un'illustrazione popolare, non un risultato dello studio del 1999: ogni persona è stata misurata una volta, e il grafico non ha né monte né valle.",
      },
      {
        q: "Cosa si può fare contro l'effetto?",
        a: "Confrontare la sensazione «è andata bene» con un risultato oggettivo, chiedere un feedback concreto e studiare le basi prima di giudicare il proprio lavoro.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/test-cognitivi/test-di-stroop", title: "Test di Stroop", body: "Come la lettura automatica prevale sull'intenzione." },
      { href: "/articoli/come-migliorare-la-memoria", title: "Come migliorare la memoria", body: "Un'altra affermazione popolare messa alla prova dei dati." },
      { href: "/articoli/memoria-di-lavoro", title: "Memoria di lavoro", body: "Il piccolo blocco note da cui passa ogni pensiero." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Tecnica del pomodoro ─────────────────────────────
  {
    key: "pomodoro-technique",
    slug: "tecnica-del-pomodoro",
    name: "Tecnica del pomodoro",
    blurb: "Timer pomodoro online gratis e come funziona la tecnica: passi, studio, ricerca sulle pause.",
    title: "Tecnica del pomodoro: timer online e come funziona",
    description:
      "Timer pomodoro gratis, senza registrazione: 25 minuti di lavoro, 5 di pausa, pausa lunga dopo quattro giri. Come funziona la tecnica del pomodoro e per chi no.",
    h1: "Tecnica del pomodoro e timer pomodoro",
    cluster: "tecnica del pomodoro · metodo pomodoro · timer pomodoro · cos'è e come funziona · contro la procrastinazione · per studiare",
    lead:
      "Premi «Inizia» e lavora 25 minuti su una sola cosa. Quando suona il timer, 5 minuti di pausa. Dopo quattro giri la pausa si allunga. Questo è tutto il metodo; il timer qui sotto tiene il conto per te, gratis e senza registrazione.",
    tool: "pomodoro-timer",
    takeaways: [
      "La **tecnica** divide il lavoro in **blocchi da 25 minuti** («pomodori») con **pause da 5 minuti** e una **pausa da 15–30 minuti** ogni quattro.",
      "L'ha inventata **Francesco Cirillo** alla fine degli anni Ottanta: da studente cronometrava lo studio con un timer da cucina a forma di pomodoro.",
      "Funziona soprattutto così: iniziare è più facile, l'attenzione si protegge meglio dalle distrazioni e le pause arrivano prima dell'esaurimento.",
      "Studi diretti sulla tecnica sono pochi, ma la ricerca sulle pause sostiene l'idea: pause brevi e programmate aiutano a mantenere l'attenzione e a stancarsi meno.",
      "25 minuti sono un punto di partenza, non una regola. La durata si cambia nelle impostazioni del timer.",
    ],
    sections: [
      {
        id: "cos-e",
        h2: "Cos'è la tecnica del pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Cos'è e come funziona? Il metodo pomodoro è una **tecnica di gestione del tempo** basata su brevi blocchi di lavoro concentrato con un timer. Invece di un vago «tutto il giorno sulla relazione» fai una sola promessa: 25 minuti, e solo questo compito.",
          },
          {
            t: "steps",
            items: [
              { title: "Scegli un compito", text: "Decidi a cosa serve questo pomodoro. Una sola cosa, abbastanza piccola da poter cominciare subito." },
              { title: "Lavora 25 minuti", text: "Avvia il timer e non distrarti finché non suona. Se ti viene in mente altro, annotalo e torna al compito." },
              { title: "5 minuti di pausa", text: "Alzati, stirati, guarda fuori dalla finestra, bevi un bicchiere d'acqua. Se puoi, lontano dallo schermo." },
              { title: "Ogni quattro pomodori una pausa lunga", text: "15–30 minuti. Poi un nuovo giro." },
            ],
          },
          { t: "h3", text: "Perché «pomodoro»?" },
          {
            t: "p",
            text: "Francesco Cirillo ha inventato il metodo alla fine degli anni Ottanta, quando era studente. Per costringersi a studiare caricava un timer da cucina a forma di **pomodoro** e si prometteva di non distrarsi finché non suonava. Il nome è rimasto al metodo e a ogni blocco da 25 minuti, ed è per questo che in tutto il mondo si dice «pomodoro» in italiano.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Come usare il timer pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Inizia / Pausa** avvia il blocco corrente. Il tempo compare anche nella scheda del browser, quindi puoi passare alla finestra di lavoro.",
              "**Salta** passa al blocco successivo, **Azzera** ricomincia quello corrente.",
              "Nelle **impostazioni** cambi la durata del lavoro, della pausa breve e di quella lunga, e il numero di pomodori prima della pausa lunga.",
              "Alla fine di un blocco suona un segnale discreto. I punti sotto l'orologio mostrano la posizione nel giro, il contatore i pomodori di oggi.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "La scheda può restare in secondo piano: il timer calcola dall'ora di fine, non a scatti, quindi non resta indietro anche se la scheda è nascosta.",
          },
        ],
      },
      {
        id: "perche-funziona",
        h2: "Perché funziona",
        blocks: [
          {
            t: "p",
            text: "Studi sulla tecnica in sé ce ne sono sorprendentemente pochi. Ma ognuna delle sue parti colpisce un problema noto dell'attenzione: per questo è spesso considerata un rimedio semplice contro la procrastinazione.",
          },
          {
            t: "table",
            head: ["Problema", "Cosa fa il metodo"],
            rows: [
              ["Cominciare un compito grande è difficile", "25 minuti sono una promessa piccola e concreta; iniziare è più facile che «finire la relazione»."],
              ["Distrazioni continue", "Ciò che distrae si annota per dopo invece di farlo subito: l'attenzione resta su un compito."],
              ["L'attenzione cala alla lunga", "Le pause arrivano come da programma, prima di essere sfiniti, non dopo."],
              ["Passare da un compito all'altro", "Un compito per pomodoro: meno cambi costosi. Ognuno costringe la [memoria di lavoro](/articoli/memoria-di-lavoro) a ricaricare il compito."],
              ["Il tempo scorre senza accorgersene", "Il numero di pomodori mostra quanto durano davvero le cose, e pianificare diventa più facile."],
            ],
          },
          { t: "h3", text: "Cosa dice la ricerca sulle pause" },
          {
            t: "p",
            text: "In uno studio del 2011 Atsunori Ariga e Alejandro Lleras hanno dato a un gruppo di persone un compito monotono di 50 minuti che richiedeva attenzione costante. Di solito su una durata simile la prestazione cala. In chi passava brevemente a un altro compito due volte per sessione **non è calata**. La spiegazione degli autori: una breve pausa fa «riavviare» l'obiettivo al cervello e l'attenzione non si consuma.",
          },
          {
            t: "p",
            text: "In uno studio del 2023 Felicitas Biwer e colleghi hanno confrontato **pause fisse** come nel pomodoro con pause che gli studenti prendevano quando volevano. Con le pause fisse gli studenti hanno riferito **meno stanchezza, più concentrazione e più motivazione**, e hanno fatto circa la stessa quantità di lavoro.",
          },
          {
            t: "callout",
            kind: "note",
            text: "I dati sostengono quindi l'idea generale, pause brevi e regolari, non i numeri precisi. Al 25° minuto non succede niente di magico.",
          },
        ],
      },
      {
        id: "studiare",
        h2: "La tecnica del pomodoro per studiare",
        blocks: [
          {
            t: "p",
            text: "Come si studia con il pomodoro? I primi a provare il metodo sono stati gli studenti, e allo studio si adatta bene: si sta seduti a lungo, tutto distrae, e la parte più difficile è cominciare. Promesse come «studiare il doppio più in fretta» non ne facciamo: la tecnica non accelera la comprensione, aiuta a cominciare più spesso e a disperdersi meno.",
          },
          {
            t: "ul",
            items: [
              "**Pianifica in pomodori:** «due pomodori per il capitolo tre, uno per gli esercizi» si rispetta più facilmente di «ripassare biologia».",
              "**Almeno un pomodoro per l'autoverifica.** Rispondere a domande a memoria giova al ricordo più della rilettura.",
              "**Nella pausa riposa davvero.** Il feed sul telefono è lavoro anche per il cervello; una passeggiata o un bicchiere d'acqua «riavviano» meglio.",
              "**Distribuisci i pomodori su più giorni** per una materia, invece di concentrarli in una sera.",
              "**Il telefono in un'altra stanza** per quei 25 minuti. La regola più semplice contro le distrazioni che funziona.",
            ],
          },
        ],
      },
      {
        id: "al-lavoro",
        h2: "Il pomodoro al lavoro",
        blocks: [
          {
            t: "p",
            text: "Al lavoro il nemico principale è l'interruzione: messaggi, telefonate, «solo una domanda veloce». Un pomodoro in corso è un motivo legittimo per rispondere un po' più tardi.",
          },
          {
            t: "compare",
            good: {
              title: "Va bene per",
              items: [
                "Testi, codice, analisi, design: lavoro profondo su un solo compito.",
                "Le cose che continui a rimandare.",
                "Le piccole incombenze in blocco: un pomodoro per tutte le e-mail.",
              ],
            },
            bad: {
              title: "Non va bene per",
              items: [
                "Chi fa un lavoro fatto di interruzioni (assistenza clienti, reperibilità).",
                "Lavoro profondo che scorre per un'ora e più: forse ti serve un blocco più lungo.",
                "Riunioni e lavoro di squadra.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro o blocchi di tempo in agenda? L'uno non esclude l'altro. I blocchi stabiliscono **cosa** fai in quale parte della giornata, i pomodori **come** lavori dentro un blocco.",
          },
        ],
      },
      {
        id: "errori",
        h2: "Errori frequenti e come adattare la tecnica",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Devono essere esattamente 25 minuti.", fact: "25/5 è lo standard di Cirillo. A molti si adattano meglio 50/10 o 15/3. Contano un blocco fisso e una pausa vera." },
              { myth: "Saltare la pausa fa risparmiare tempo.", fact: "Le pause fanno parte del metodo. Senza, l'attenzione si scioglie già nella seconda ora." },
              { myth: "Un pomodoro interrotto conta lo stesso.", fact: "Nel metodo originale un pomodoro interrotto non conta: si ricomincia. Il contatore mostra il vero tempo di concentrazione." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "A volte si chiede se questo approccio aiuti con l'ADHD. A molti i blocchi con timer risultano comodi, ma le domande sull'ADHD è meglio discuterle con un professionista.",
          },
          {
            t: "cta",
            href: "/test-cognitivi/tabella-di-schulte",
            title: "Riscalda l'attenzione",
            text: "Un minuto con la tabella di Schulte è un buon modo per entrare in modalità lavoro prima del primo pomodoro.",
            button: "Vai alla tabella di Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Perché proprio 25 minuti?",
        a: "Così l'ha stabilito Francesco Cirillo: abbastanza lungo per fare progressi, abbastanza breve per cominciare facilmente. Studi che dimostrino che 25 minuti siano l'ideale non ce ne sono: adatta la durata a te.",
      },
      {
        q: "Cosa si fa nella pausa da 5 minuti?",
        a: "Quello che rigenera l'attenzione: alzarsi, stirarsi, fare due passi, bere acqua, guardare lontano. Cominciare un nuovo compito o immergersi nei messaggi non conviene.",
      },
      {
        q: "Cosa fare se si viene interrotti a metà pomodoro?",
        a: "Se la cosa può aspettare, annotala e torna al compito. Se no, ferma il pomodoro, occupatene e iniziane uno nuovo.",
      },
      {
        q: "Esistono studi su questa tecnica?",
        a: "Diretti, pochi. La ricerca sulle pause sostiene il suo principio: pause brevi e programmate aiutano a mantenere l'attenzione e a stancarsi meno.",
      },
      {
        q: "Questo timer pomodoro funziona senza internet?",
        a: "Sì. La pagina aperta funziona nella scheda del browser, senza account. Impostazioni e contatore del giorno restano solo nel tuo browser.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/test-cognitivi/tabella-di-schulte", title: "Tabella di Schulte", body: "Trova i numeri in ordine senza togliere lo sguardo dal centro." },
      { href: "/giochi-per-la-mente/test-di-bourdon", title: "Test di Bourdon", body: "Trova e conta i segni bersaglio: il classico per l'attenzione prolungata." },
      { href: "/articoli/memoria-di-lavoro", title: "Memoria di lavoro", body: "Perché i cambi di compito si mangiano l'attenzione." },
    ],
    published: "2026-11-30",
  },
];
