// Deutsche Portal-Artikel, Paket 1 (PORTAL_PLAN §11, 29.11.2026): Arbeitsgedächtnis, Dunning-Kruger-Effekt,
// Pomodoro-Technik. Kerne — docs/growth/seo/pages/learn/<key>.de.md. Fakten und Quellen wie EN/RU/UK.
// Text auf Deutsch von Grund auf nach dem Inhalt geschrieben, keine Übersetzung.
// 🔒 Themengrenze (§9.2): Gedächtnisstörungen und ADHS — nur ein Satz „an Fachleute wenden“.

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

export const DE_ARTICLES_2: Article[] = [
  // ───────────────────────────── Arbeitsgedächtnis ─────────────────────────────
  {
    key: "working-memory",
    slug: "arbeitsgedaechtnis",
    name: "Arbeitsgedächtnis",
    blurb: "Was das Arbeitsgedächtnis ist, wie das Baddeley-Modell es erklärt und wie viel hineinpasst.",
    title: "Arbeitsgedächtnis: einfach erklärt – Aufbau und Kapazität",
    description:
      "Das Arbeitsgedächtnis ist der Notizzettel des Denkens: Es hält für Sekunden wenige Dinge fest, während Sie damit arbeiten. Baddeley-Modell, Kapazität, Training.",
    h1: "Arbeitsgedächtnis: was es ist und wie es aufgebaut ist",
    cluster: "Arbeitsgedächtnis · Arbeitsgedächtnis einfach erklärt · Kapazität des Arbeitsgedächtnisses · Gedächtnisarten · Gedächtnis verbessern",
    lead:
      "Das Arbeitsgedächtnis ist ein kleiner geistiger Schreibtisch, auf dem Sie Informationen für einige Sekunden festhalten, während Sie etwas damit tun: im Kopf rechnen, den Ansagen des Navis folgen, im Gespräch den Faden behalten. Darauf passen nur wenige Dinge – und doch läuft fast alles, worüber Sie nachdenken, darüber.",
    takeaways: [
      "**Das Arbeitsgedächtnis** hält wenig Information für einige Sekunden und lässt Sie damit arbeiten. Das Kurzzeitgedächtnis speichert nur, das Arbeitsgedächtnis speichert und verarbeitet.",
      "Die bekannteste Erklärung ist das **Modell von Baddeley und Hitch**: Eine „zentrale Exekutive“ lenkt die Aufmerksamkeit, eigene Speicher halten Klänge und Wörter, Bilder und Orte, und ein episodischer Puffer führt alles zusammen.",
      "Die Kapazität ist klein: Die klassische Zahl ist **7 ± 2** Elemente, neuere Studien kommen auf **etwa 4** Sinneinheiten.",
      "Training mit solchen Aufgaben verbessert genau diese Aufgaben. Belege, dass es Intelligenz oder Schulleistungen steigert, gibt es kaum.",
      "Wollen Sie Ihres prüfen? Der Modus „Zahlen rückwärts“ im [Gedächtnistest](/gehirntests/gedaechtnistest) ist die klassische Aufgabe dafür.",
    ],
    sections: [
      {
        id: "was-ist",
        h2: "Was ist das Arbeitsgedächtnis? Einfach erklärt",
        blocks: [
          {
            t: "p",
            text: "Es ist der Teil des Gedächtnisses, mit dem Sie denken. Sie lesen diesen Satz bis zum Ende und wissen noch, wie er begann – das ist das Arbeitsgedächtnis. Sie hören eine Telefonnummer und behalten sie, bis Sie sie gewählt haben – ebenfalls.",
          },
          {
            t: "p",
            text: "Den Begriff in seiner heutigen Bedeutung prägten die britischen Psychologen **Alan Baddeley und Graham Hitch** 1974. Ihr Gedanke: Das Gehirn merkt sich Dinge nicht nur kurz, es hält sie „eingeschaltet“, um zu schlussfolgern, zu verstehen und zu lernen. Deshalb wird es oft mit einem **Notizzettel** oder einem **Schreibtisch** verglichen. Manchmal spricht man auch vom **Arbeitsspeicher** des Menschen – in Anlehnung an den Computer; gemeint ist dasselbe.",
          },
          { t: "h3", text: "Beispiele aus dem Alltag" },
          {
            t: "ul",
            items: [
              "**Kopfrechnen:** Um 17 mit 4 zu multiplizieren, müssen Sie 40 festhalten, während Sie 28 addieren.",
              "**Rezept:** „Zwei Eier, aufschlagen, dann Mehl“ im Kopf behalten, während die Hände beschäftigt sind.",
              "**Weg:** „Zweite links, an der Apotheke rechts“ – und es bis zur Apotheke nicht vergessen.",
              "**Gespräch:** Die Frage des Gegenübers festhalten, während es den Rest zu Ende sagt.",
              "**Lesen:** Bei einem langen deutschen Satz das Verb am Ende mit dem Anfang verbinden.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Allen Beispielen gemeinsam: Die Information wird **für Sekunden oder Minuten** gebraucht, danach darf sie gehen. Was Sie in einer Woche brauchen, muss ins Langzeitgedächtnis.",
          },
        ],
      },
      {
        id: "baddeley-modell",
        h2: "Wie das Arbeitsgedächtnis aufgebaut ist: das Modell von Baddeley und Hitch",
        blocks: [
          {
            t: "p",
            text: "Das Modell von 1974 teilt das System in einen steuernden Teil und zwei Speicher. Im Jahr 2000 fügte Baddeley eine vierte Komponente hinzu – den episodischen Puffer. Es ist bis heute das bekannteste Modell in Psychologie-Lehrbüchern, und von ihm stammt die verbreitete Erklärung der begrenzten Kapazität des Arbeitsgedächtnisses.",
          },
          {
            t: "table",
            caption: "Die vier Komponenten des Baddeley-Modells",
            head: ["Komponente", "Was sie tut", "Beispiel"],
            rows: [
              ["Zentrale Exekutive", "Lenkt die Aufmerksamkeit, wechselt zwischen Aufgaben, entscheidet, womit die Speicher belegt sind. Speichert selbst kaum etwas.", "Beschließen, nicht aufs Radio zu hören, während Sie das Wechselgeld zählen"],
              ["Phonologische Schleife", "Hält Klänge und Wörter für einige Sekunden und frischt sie durch inneres Sprechen auf (die innere Stimme).", "Eine Telefonnummer leise vor sich hin wiederholen"],
              ["Visuell-räumlicher Notizblock", "Hält Bilder, Formen und Orte – das visuelle und räumliche Gedächtnis.", "Sich vorstellen, wo das Auto steht, oder eine Figur im Kopf drehen"],
              ["Episodischer Puffer (seit 2000)", "Verbindet Klang, Bild und Bedeutung zu einer Episode und koppelt das Arbeitsgedächtnis an das Langzeitgedächtnis.", "Sich eine kurze Szene merken: wer was gesagt hat und wo"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schema des Baddeley-Modells: oben die zentrale Exekutive, darunter phonologische Schleife, episodischer Puffer und visuell-räumlicher Notizblock, unten das Langzeitgedächtnis",
            caption: "Das Mehrkomponentenmodell von Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с немецкими подписями: «Zentrale Exekutive» сверху; «Phonologische Schleife», «Episodischer Puffer», «Visuell-räumlicher Notizblock» в ряд; полоса «Langzeitgedächtnis» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Warum die Aufteilung? Weil sich die Teile unterschiedlich stören. Wer laut ein Wort wiederholt, kann sich eine Wortliste viel schlechter merken, ein Muster dagegen fast genauso gut. Einem bewegten Punkt mit den Augen zu folgen stört umgekehrt das räumliche Gedächtnis mehr als das sprachliche. Daraus folgt: **Sprachliches** und **visuell-räumliches** Material haben eigene Speicher, darüber steht eine gemeinsame Exekutive.",
          },
        ],
      },
      {
        id: "unterschied",
        h2: "Arbeits-, Kurzzeit- und Langzeitgedächtnis: der Unterschied",
        blocks: [
          {
            t: "p",
            text: "Diese Gedächtnisarten werden oft verwechselt. Sie überschneiden sich, sind aber nicht dasselbe. Beim Kurzzeitgedächtnis geht es ums **Halten**, beim Arbeitsgedächtnis ums **Halten und Verarbeiten**, beim Langzeitgedächtnis ums **Speichern**.",
          },
          {
            t: "table",
            head: ["", "Kurzzeitgedächtnis", "Arbeitsgedächtnis", "Langzeitgedächtnis"],
            rows: [
              ["Was es tut", "Hält kurz fest", "Hält fest und verarbeitet", "Speichert für später"],
              ["Wie lange", "Sekunden", "Sekunden – solange Sie die Information im Kopf halten", "Von Minuten bis ein Leben lang"],
              ["Wie viel", "Wenige Elemente", "Wenige Elemente (etwa 4 Einheiten)", "Keine praktische Grenze gefunden"],
              ["Typische Aufgabe", "7 Ziffern so wiederholen, wie gehört", "7 Ziffern rückwärts wiederholen", "Sich erinnern, was es gestern zum Frühstück gab"],
            ],
            note: "Viele Forschende sehen das Kurzzeitgedächtnis nicht als eigenes System, sondern als „Lager“-Teil des Arbeitsgedächtnisses.",
          },
          {
            t: "cta",
            href: "/gehirntests/gedaechtnistest",
            title: "Vorwärts oder rückwärts: Testen Sie beide Modi",
            text: "Der Gedächtnistest hat Zahlen, Zahlen rückwärts (genau der „Notizzettel“) und ein Raster (räumlich). Zwei Minuten, ohne Anmeldung.",
            button: "Zum Gedächtnistest",
          },
        ],
      },
      {
        id: "kapazitaet",
        h2: "Kapazität des Arbeitsgedächtnisses: Wie viel passt hinein?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Elemente – die klassische Schätzung von George Miller (1956)" },
              { value: "≈ 4", label: "Einheiten – die Schätzung von Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956 bemerkte George Miller, dass Menschen etwa **sieben** Elemente festhalten, plus/minus zwei – Ziffern, Buchstaben oder Wörter. Die „magische Zahl Sieben“ wurde zu einer der meistzitierten Ideen der Psychologie.",
          },
          {
            t: "p",
            text: "Später stellte sich heraus, dass sieben großzügig ist. Darf man die Elemente nicht innerlich aufsagen und zu größeren Stücken bündeln, liegt die Grenze eher bei **drei bis fünf Einheiten** – Nelson Cowan fasste zusammen: etwa vier. Eine Einheit ist alles Vertraute: A-D-A-C-B-M-W sind sieben Buchstaben, aber nur zwei Einheiten, wenn Sie sie als ADAC und BMW lesen.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Warum Bündeln hilft",
            text: "Telefon- und Kartennummern werden nicht zufällig in Gruppen gedruckt. Eine lange Reihe in vertraute Stücke zu zerlegen ist der einfachste Weg, mehr auf denselben kleinen Schreibtisch zu bekommen.",
          },
          {
            t: "p",
            text: "Wie lange hält die Information? Ohne Wiederholen **Sekunden**: Sobald die Aufmerksamkeit wechselt, verblasst der Inhalt oder wird von Neuem verdrängt. Solange Sie wiederholen, hält er so lange, wie Sie wiederholen.",
          },
        ],
      },
      {
        id: "trainieren",
        h2: "Kann man das Arbeitsgedächtnis trainieren – und wie?",
        blocks: [
          {
            t: "p",
            text: "Hier gehen populäre Artikel und Forschung auseinander. Wer solche Aufgaben übt, wird zuverlässig besser **in genau diesen Aufgaben**. Offen ist, ob der Nutzen auf anderes übergeht.",
          },
          {
            t: "compare",
            good: {
              title: "Was die Daten bestätigen",
              items: [
                "Training verbessert das Ergebnis in der trainierten und in sehr ähnlichen Aufgaben (naher Transfer).",
                "Techniken helfen sofort: bündeln, innerlich aufsagen, aufschreiben.",
                "Entlastung hilft: Je weniger Aufgaben um die Aufmerksamkeit konkurrieren, desto mehr Platz bleibt für das Wichtige.",
              ],
            },
            bad: {
              title: "Was sie nicht bestätigen",
              items: [
                "Dass solches Training die Intelligenz steigert.",
                "Dass es Lesen, Mathematik oder Noten zuverlässig verbessert (weiter Transfer).",
                "Dass der Effekt lange nach dem Ende des Übens anhält.",
              ],
            },
          },
          {
            t: "p",
            text: "Zwei Metaanalysen von Monica Melby-Lervåg und Kollegen fassten Dutzende Trainingsstudien zusammen. Sie fanden kurzfristige Fortschritte in ähnlichen Aufgaben, aber keinen überzeugenden Nutzen für Intelligenz und andere Fähigkeiten des „weiten Transfers“. Das passt zur allgemeinen Debatte darüber, [wie man das Gedächtnis verbessert und ob Gehirnjogging hilft](/ratgeber/gedaechtnis-verbessern).",
          },
          { t: "h3", text: "Leben mit einem kleinen „Schreibtisch“" },
          {
            t: "steps",
            items: [
              { title: "Aufschreiben", text: "Listen, Notizen und Skizzen holen Informationen aus dem Kopf und schaffen Platz zum Denken." },
              { title: "Bündeln", text: "Fassen Sie Zahlen, Schritte und Gedanken zu wenigen sinnvollen Einheiten statt vieler kleiner zusammen." },
              { title: "Eins nach dem anderen", text: "Nach jedem Wechsel muss die Exekutive die Aufgabe neu „laden“. Abschnitte konzentrierter Arbeit helfen – etwa die [Pomodoro-Technik](/ratgeber/pomodoro-technik)." },
              { title: "Innerlich aufsagen", text: "Wiederholen im Kopf hält die phonologische Schleife für die nötigen Sekunden „frisch“." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Mit dem Alter verändert es sich allmählich, durch Müdigkeit und Stress sinkt es vorübergehend. Wenn Gedächtnisprobleme den normalen Alltag stören, wenden Sie sich an eine Ärztin oder einen Arzt – Spiele und Tests sind dafür kein Ersatz.",
          },
        ],
      },
      {
        id: "uebungen",
        h2: "Übungen: die Grenzen Ihres „Schreibtischs“ spüren",
        blocks: [
          {
            t: "p",
            text: "Übungen bauen das Gehirn nicht um, aber sie lassen spüren, wie klein dieser Schreibtisch ist, und trainieren das Fokussieren. Jede dauert ein paar Minuten.",
          },
          {
            t: "ul",
            items: [
              "**Zahlen rückwärts:** eine Ziffernfolge sehen und rückwärts eintippen. Im [Gedächtnistest](/gehirntests/gedaechtnistest) wählen Sie den Modus „rückwärts“.",
              "**Positionen auf dem Raster:** sich merken, welche Felder in welcher Reihenfolge aufgeleuchtet haben. Genau das macht der Raster-Modus im selben Test, und auf derselben Idee beruht das Spiel „Gedächtnismatrix“ in der App Brainura.",
              "**Unsichtbares Objekt:** Im Spiel „Fliege“ verfolgen Sie Züge in der Vorstellung, ohne sie zu sehen.",
              "**Eine Regel gegen Störung halten:** Im [Stroop-Test](/gehirntests/stroop-test) sollen Sie die Farbe nennen, während sich das Wort zum Lesen aufdrängt.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Was ist das Arbeitsgedächtnis, einfach erklärt?",
        a: "Ein geistiger Notizzettel: die paar Dinge, die Sie gerade jetzt im Kopf halten, um sie zu benutzen – eine Zahl, die Sie addieren, oder der Weg, den Sie gehen.",
      },
      {
        q: "Ist das Arbeitsgedächtnis dasselbe wie das Kurzzeitgedächtnis?",
        a: "Nicht ganz. Das Kurzzeitgedächtnis hält Informationen kurz fest, das Arbeitsgedächtnis hält sie fest und lässt Sie damit arbeiten. Viele Forschende sehen das Kurzzeitgedächtnis als Teil des Arbeitsgedächtnisses.",
      },
      {
        q: "Wie viele Elemente passen ins Arbeitsgedächtnis?",
        a: "Bei den meisten Erwachsenen etwa vier Sinneinheiten, wenn man nicht innerlich aufsagen und bündeln darf. Die alte Zahl „sieben plus/minus zwei“ ist zu hoch.",
      },
      {
        q: "Woran erkenne ich ein gutes Arbeitsgedächtnis?",
        a: "Am einfachsten mit der Aufgabe „Zahlen rückwärts“ in unserem kostenlosen Gedächtnistest – vergleichen Sie das Ergebnis mit dem Üblichen für Erwachsene. Ein Test ist ein grobes Maß, gibt aber einen Eindruck.",
      },
      {
        q: "Kann man das Arbeitsgedächtnis trainieren?",
        a: "In bestimmten Aufgaben ja, mit Übung steigt das Ergebnis. Dass es Intelligenz oder Schulleistungen steigert, finden Metaanalysen kaum.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/gehirntests/gedaechtnistest", title: "Gedächtnistest", body: "Zahlen, Zahlen rückwärts und Raster: Finden Sie Ihre Merkspanne heraus." },
      { href: "/ratgeber/gedaechtnis-verbessern", title: "Gedächtnis verbessern", body: "Was Studien zum Gehirntraining wirklich zeigen." },
      { href: "/ratgeber/pomodoro-technik", title: "Pomodoro-Technik", body: "Timer und Abschnitte konzentrierter Arbeit – weniger Wechsel." },
    ],
    published: "2026-11-29",
  },

  // ───────────────────────────── Dunning-Kruger-Effekt ─────────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-effekt",
    name: "Dunning-Kruger-Effekt",
    blurb: "Warum Anfänger oft zu selbstsicher sind – und warum manche Forschende den Effekt für eine statistische Täuschung halten.",
    title: "Dunning-Kruger-Effekt: Bedeutung, Kurve und Kritik",
    description:
      "Der Dunning-Kruger-Effekt einfach erklärt: die Studie von 1999, die echte Kurve gegen den „Gipfel der Dummheit“, die Kritik daran und ein Mini-Selbsttest.",
    h1: "Dunning-Kruger-Effekt: Was er bedeutet und ob es ihn wirklich gibt",
    cluster: "Dunning-Kruger-Effekt · Dunning-Kruger-Effekt einfach erklärt · Selbstüberschätzung · Selbsteinschätzung und Kompetenz",
    lead:
      "Der Dunning-Kruger-Effekt beschreibt die Beobachtung, dass Menschen, die bei einer Aufgabe am schlechtesten abschneiden, ihr Ergebnis eher überschätzen – und die Besten es leicht unterschätzen. David Dunning und Justin Kruger beschrieben ihn in einer Studie von 1999, und er ist zugleich sehr bekannt und sehr umstritten.",
    takeaways: [
      "Einfach gesagt: **Je weniger Sie sich mit etwas auskennen, desto schwerer merken Sie, wie wenig** – denn eine Leistung lässt sich nur mit derselben Fähigkeit beurteilen, mit der man sie erbringt.",
      "In der Studie von 1999 erreichte das unterste Viertel im Schnitt etwa das **12. Perzentil**, schätzte sich aber ungefähr auf das **62.**",
      "Die populäre Kurve mit dem „**Gipfel der Dummheit**“ und dem „Tal der Verzweiflung“ stammt **nicht aus der Studie**. Die echte Grafik ist einfacher.",
      "Manche Forschende halten den Effekt für **weitgehend ein statistisches Artefakt**, andere finden einen echten, aber kleineren Effekt. Einig sind sie sich in einem: Er wird meist übertrieben.",
      "Probieren Sie den [Mini-Test unten](#selbsttest): Schätzen Sie zuerst Ihr Ergebnis, dann vergleichen Sie.",
    ],
    sections: [
      {
        id: "was-ist",
        h2: "Was ist der Dunning-Kruger-Effekt? Einfach erklärt",
        blocks: [
          {
            t: "p",
            text: "Einfach erklärt ist es eine **kognitive Verzerrung der Selbsteinschätzung** – eine besondere Form der Selbstüberschätzung. Wem eine Fähigkeit fehlt, der schätzt sein Ergebnis nicht selten überdurchschnittlich ein. Die Autoren erklärten das mit einer „doppelten Last“: Das Wissen, das man braucht, um eine Aufgabe gut zu erledigen, ist dasselbe, das man braucht, um zu merken, dass man sie schlecht erledigt.",
          },
          {
            t: "p",
            text: "Es geht nicht um Klugheit insgesamt und nicht darum, dass „Dumme sich für klug halten“. Jeder von uns ist in den meisten Dingen Anfänger. Der Effekt beschreibt, wie sich jeder dort über sich selbst irren kann, wo er wenig Erfahrung hat. Unten steht auch, was man in der Praxis dagegen tun kann.",
          },
          {
            t: "quote",
            text: "Unwissenheit erzeugt häufiger Selbstvertrauen als Wissen.",
            cite: "Charles Darwin, „Die Abstammung des Menschen“ (1871) – mit diesem Satz beginnt der Artikel von Kruger und Dunning",
          },
          { t: "h3", text: "Beispiele aus dem Alltag" },
          {
            t: "ul",
            items: [
              "**Fahranfänger** fühlen sich nach ein paar Wochen ziemlich sicher – sie waren noch nicht in Situationen, die ihnen das Gegenteil gezeigt hätten.",
              "**Schach-Neulinge** schlagen ihre Freunde und erwarten Erfolg im Verein – und erfahren dort, wie viel sie nicht gesehen haben.",
              "**Im ersten Monat im Job** hält man den eigenen Bericht für hervorragend; die erfahrene Kollegin sieht Lücken, die der Neuling schlicht nicht bemerken konnte.",
              "**Die Kehrseite:** Für Fachleute wirkt eine Aufgabe für alle leicht, also stufen sie sich nur knapp über dem Durchschnitt ein.",
            ],
          },
        ],
      },
      {
        id: "studie",
        h2: "Woher er kommt: die Studie von 1999",
        blocks: [
          {
            t: "p",
            text: "Justin Kruger und David Dunning von der Cornell University veröffentlichten 1999 den Artikel „Unskilled and Unaware of It“ („Unfähig und ahnungslos“). In vier Studien machten Studierende Tests zu **Humor, Logik und englischer Grammatik** und schätzten danach ein, wie gut sie im Vergleich zu anderen abgeschnitten hatten.",
          },
          {
            t: "p",
            text: "Dunning erzählte, die Idee sei ihm durch eine Meldung von 1995 gekommen: Ein Bankräuber hatte sich das Gesicht mit Zitronensaft eingerieben, überzeugt, für Kameras unsichtbar zu sein. Die Geschichte ist eindrucksvoll, die Studie selbst handelt aber von gewöhnlichen Studierenden und gewöhnlichen Tests.",
          },
          {
            t: "bars",
            title: "Das unterste Viertel bei Kruger und Dunning (1999)",
            unit: "Perzentil",
            items: [
              { label: "Ihr tatsächliches Ergebnis", value: 12 },
              { label: "Wo sie sich selbst sahen", value: 62, highlight: true },
            ],
            note: "Durchschnitt über die Studien, wie im Abstract des Artikels. Die Besten unterschätzten ihren Rang dagegen leicht.",
          },
          {
            t: "p",
            text: "In einem der Experimente verbesserte ein kurzes Logiktraining bei den schwächeren Teilnehmenden sowohl das Ergebnis als auch die Genauigkeit der Selbsteinschätzung. Das ist das Hauptargument der Autoren, dass die Überschätzung aus fehlendem Können kam und nicht aus dem Wunsch, besser dazustehen.",
          },
        ],
      },
      {
        id: "kurve",
        h2: "Die Dunning-Kruger-Kurve: die echte Grafik und der „Gipfel der Dummheit“",
        blocks: [
          {
            t: "p",
            text: "Suchen Sie nach der Dunning-Kruger-Kurve, sehen Sie eine eindrucksvolle Linie: Das Selbstvertrauen schießt auf den „Gipfel der Dummheit“, stürzt ins „Tal der Verzweiflung“ und steigt langsam zur Meisterschaft. Ein schönes Bild über das Lernen – aber **gefunden hat die Studie etwas anderes**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Die Studie zeigte, dass das Selbstvertrauen erst steil steigt und dann einbricht.",
                fact: "Gemessen wurde jeder Mensch einmal. Die Grafik zeigt zwei Linien über vier Kompetenzgruppen: Das tatsächliche Ergebnis steigt steil, die Selbsteinschätzung flach. Die Linien kreuzen sich; einen Gipfel oder ein Tal gibt es nicht.",
              },
              {
                myth: "Anfänger halten sich für besser als Fachleute.",
                fact: "Die Schwächeren sahen sich über dem Durchschnitt, aber immer noch niedriger, als sich die Starken sahen.",
              },
              {
                myth: "Der Effekt beweist, dass selbstsichere Menschen inkompetent sind.",
                fact: "Er beschreibt eine Tendenz in Gruppen, keine Regel für einzelne Menschen. Viele Selbstsichere sind fähig, viele Anfänger bescheiden.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Zwei Linien über vier Quartile: das tatsächliche Perzentil steigt steil von etwa 12 auf 86, die Selbsteinschätzung flach von etwa 60 auf 75",
            caption: "Die Form der Originalgrafik: tatsächliches Ergebnis und Selbsteinschätzung nach Kompetenz-Vierteln.",
            brief: "Тот же график, что в EN, с немецкими подписями: ось X — «Unterstes Viertel», «2.», «3.», «Oberstes»; линии «Tatsächliches Ergebnis» и «Selbsteinschätzung». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "gibt-es-ihn",
        h2: "Gibt es den Dunning-Kruger-Effekt wirklich?",
        blocks: [
          {
            t: "p",
            text: "Das ist die wichtigste Frage, und die ehrliche Antwort lautet: **teilweise – und er ist kleiner, als meist erzählt wird**.",
          },
          { t: "h3", text: "Das Argument „das ist vor allem Statistik“" },
          {
            t: "p",
            text: "Edward Nuhfer und Kollegen setzten 2016 und 2017 statt echter Selbsteinschätzungen **Zufallszahlen** ein. Genauso gezeichnet wie 1999 ergab reines Rauschen ein sehr ähnliches Bild: Die untere Gruppe „überschätzt“, die obere „unterschätzt“. Zwei gewöhnliche Phänomene genügen – die Regression zur Mitte (extreme Ergebnisse sind teils Zufall) und die Gewohnheit der meisten, sich etwas über dem Durchschnitt einzuordnen.",
          },
          {
            t: "p",
            text: "2020 prüften Gilles Gignac und Marcin Zajenkowski die Hypothese mit Methoden, die diese Falle umgehen, an Daten aus Intelligenztests. Ihr Fazit: Der Effekt ist **größtenteils** ein Artefakt, der echte Anteil bestenfalls klein.",
          },
          { t: "h3", text: "Das Argument „etwas Echtes bleibt“" },
          {
            t: "p",
            text: "2021 sammelten Rachel Jansen, Anna Rafferty und Tom Griffiths neue Daten aus Grammatik- und Logiktests und bauten ein Modell, das Rauschen und die „Ich bin über dem Durchschnitt“-Gewohnheit berücksichtigt. Diese beiden Gründe reichten nicht: Die Schwächeren **berücksichtigten zudem Hinweise** darauf, wie sie abgeschnitten hatten, schlechter.",
          },
          {
            t: "compare",
            good: {
              title: "Was sich bestätigt",
              items: [
                "Menschen schätzen ihr eigenes Ergebnis allgemein ungenau ein.",
                "Bei Schwächeren ist die Selbsteinschätzung im Schnitt zu hoch.",
                "Rückmeldung und Lernen machen die Selbsteinschätzung genauer.",
              ],
            },
            bad: {
              title: "Was nicht",
              items: [
                "Die eindrucksvolle Kurve mit dem „Gipfel der Dummheit“.",
                "Dass die am wenigsten Fähigen die Selbstsichersten sind.",
                "Einzelnen Menschen ein Etikett anzuheften.",
              ],
            },
          },
        ],
      },
      {
        id: "selbsttest",
        h2: "Die eigenen Fähigkeiten einschätzen: ein Mini-Test",
        blocks: [
          {
            t: "p",
            text: "Einen Gruppeneffekt kann man an einer einzelnen Person nicht nachstellen, aber den Kerngedanken spüren: Der Eindruck „Das lief gut“ ist nicht dasselbe wie das Ergebnis. Geben Sie Ihre Schätzung ab, bevor Sie die erste Frage sehen.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "im-job",
        h2: "Selbsteinschätzung im Job: So tappen Sie nicht in die Falle",
        blocks: [
          {
            t: "p",
            text: "Wie verwechselt man Selbstsicherheit nicht mit Kompetenz? In Bewerbungsgesprächen und im Job sucht man den Dunning-Kruger-Effekt gern bei anderen, nützlicher ist es aber bei sich selbst. Die Selbsteinschätzung von Bewerbern oder Mitarbeitenden gleicht man besser mit einer praktischen Aufgabe ab als damit, wie sicher jemand auftritt: Selbstsicherheit und Können hängen schwächer zusammen, als es scheint.",
          },
          {
            t: "steps",
            items: [
              { title: "Mit Äußerem abgleichen", text: "Noten, Fristen, eine zweite Meinung. Das Gefühl der Sicherheit ist eine Information, aber kein Beweis." },
              { title: "Um konkretes Feedback bitten", text: "„Was würdest du ändern?“ bringt mehr als „Und, war es gut?“." },
              { title: "Erst Grundlagen, dann Urteil", text: "Schon ein kurzes Logiktraining machte die Selbsteinschätzung der Teilnehmenden von 1999 genauer." },
              { title: "Auch an die umgekehrte Falle denken", text: "Fähige Menschen unterschätzen sich oft. Sich trotz guter Ergebnisse wie ein Hochstapler zu fühlen, ist das Hochstapler-Syndrom – ein anderes Phänomen." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Das ist nur einer der blinden Flecken des Denkens. Einen anderen spüren Sie im [Stroop-Test](/gehirntests/stroop-test): Den Trick zu kennen, hindert das Wort nicht daran, Sie auszubremsen.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Was bedeutet der Dunning-Kruger-Effekt einfach erklärt?",
        a: "Wer sich mit etwas noch wenig auskennt, neigt dazu, sich zu überschätzen – auch deshalb, weil man Fehler nur mit derselben Fähigkeit bemerkt, mit der man sie vermeidet.",
      },
      {
        q: "Ist der Dunning-Kruger-Effekt dasselbe wie Selbstüberschätzung?",
        a: "Er ist eine besondere Form davon: die Neigung von Menschen mit wenig Erfahrung in einer Sache, ihr Können zu überschätzen. Das ist eine Tendenz in Gruppen, keine Diagnose und kein Grund für Etiketten.",
      },
      {
        q: "Gibt es den Dunning-Kruger-Effekt wirklich?",
        a: "Teilweise. Simulationen zeigen, dass das klassische Bild zu einem großen Teil aus statistischem Rauschen und der Gewohnheit entsteht, sich über dem Durchschnitt einzuordnen. Einige Studien finden bei Schwächeren dennoch einen kleineren echten Effekt.",
      },
      {
        q: "Gibt es den „Gipfel der Dummheit“?",
        a: "Nein. Das ist eine populäre Illustration, kein Ergebnis der Studie von 1999: Gemessen wurde jeder Mensch einmal, und die Grafik hat weder Gipfel noch Tal.",
      },
      {
        q: "Was kann man gegen den Effekt tun?",
        a: "Das Gefühl „hat geklappt“ mit einem objektiven Ergebnis abgleichen, um konkretes Feedback bitten und sich in die Grundlagen einarbeiten, bevor man die eigene Arbeit beurteilt.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/gehirntests/stroop-test", title: "Stroop-Test", body: "Wie automatisches Lesen die Absicht überstimmt." },
      { href: "/ratgeber/gedaechtnis-verbessern", title: "Gedächtnis verbessern", body: "Noch eine populäre Behauptung gegen die Daten." },
      { href: "/ratgeber/arbeitsgedaechtnis", title: "Arbeitsgedächtnis", body: "Der kleine Notizzettel, durch den jeder Gedanke geht." },
    ],
    published: "2026-11-29",
  },

  // ───────────────────────────── Pomodoro-Technik ─────────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-technik",
    name: "Pomodoro-Technik",
    blurb: "Kostenloser Pomodoro-Timer online und wie die Technik funktioniert: Schritte, Lernen, Forschung zu Pausen.",
    title: "Pomodoro-Technik: Timer online und wie sie funktioniert",
    description:
      "Kostenloser Pomodoro-Timer ohne Anmeldung: 25 Minuten Arbeit, 5 Minuten Pause, lange Pause nach vier Runden. Wie die Technik wirkt und für wen nicht.",
    h1: "Pomodoro-Technik und Pomodoro-Timer",
    cluster: "Pomodoro-Technik · Pomodoro-Methode · Pomodoro-Timer · was ist das und wie funktioniert es · gegen Prokrastination · lernen",
    lead:
      "Klicken Sie auf „Start“ und arbeiten Sie 25 Minuten an einer einzigen Sache. Klingelt der Timer, folgen 5 Minuten Pause. Nach vier Runden wird die Pause länger. Das ist die ganze Pomodoro-Technik; der Timer unten zählt für Sie mit – kostenlos und ohne Anmeldung.",
    tool: "pomodoro-timer",
    takeaways: [
      "Die **Technik** teilt die Arbeit in **25-Minuten-Abschnitte** („Pomodoros“) mit **5-Minuten-Pausen** und einer **Pause von 15–30 Minuten** nach jeweils vier.",
      "Erfunden hat sie **Francesco Cirillo** Ende der 1980er-Jahre: Als Student stoppte er sein Lernen mit einer Küchenuhr in Tomatenform – italienisch *pomodoro*.",
      "Sie wirkt vor allem so: Der Anfang fällt leichter, die Aufmerksamkeit lässt sich besser vor Ablenkung schützen, und die Pausen kommen vor der Erschöpfung.",
      "Direkte Studien zur Technik selbst gibt es wenige, aber die Forschung zu Pausen stützt die Idee: Kurze, geplante Pausen helfen, die Aufmerksamkeit zu halten und weniger zu ermüden.",
      "25 Minuten sind ein Ausgangspunkt, keine Regel. Die Dauer lässt sich in den Einstellungen des Timers ändern.",
    ],
    sections: [
      {
        id: "was-ist",
        h2: "Was ist die Pomodoro-Technik?",
        blocks: [
          {
            t: "p",
            text: "Was ist das und wie funktioniert es? Die Pomodoro-Methode ist eine **Zeitmanagement-Technik**, die auf kurzen Abschnitten konzentrierter Arbeit mit Timer beruht. Statt eines vagen „den ganzen Tag am Bericht“ geben Sie ein einziges Versprechen: 25 Minuten – und nur diese Aufgabe.",
          },
          {
            t: "steps",
            items: [
              { title: "Eine Aufgabe wählen", text: "Entscheiden Sie, wofür dieser Pomodoro da ist. Eine Sache, klein genug, um sofort anzufangen." },
              { title: "25 Minuten arbeiten", text: "Starten Sie den Timer und lassen Sie sich nicht ablenken, bis er klingelt. Fällt Ihnen etwas anderes ein, schreiben Sie es auf und kehren Sie zur Aufgabe zurück." },
              { title: "5 Minuten Pause", text: "Aufstehen, strecken, aus dem Fenster schauen, Wasser trinken. Wenn möglich, weg vom Bildschirm." },
              { title: "Nach jedem vierten Pomodoro eine lange Pause", text: "15–30 Minuten. Dann eine neue Runde." },
            ],
          },
          { t: "h3", text: "Warum „Tomate“?" },
          {
            t: "p",
            text: "Francesco Cirillo erfand die Methode Ende der 1980er-Jahre als Student in Italien. Um sich zum Lernen zu zwingen, zog er eine Küchenuhr in Tomatenform auf – **pomodoro** auf Italienisch – und versprach sich, nicht abzuschweifen, bis sie klingelte. Der Name blieb an der Methode hängen und an jedem 25-Minuten-Abschnitt.",
          },
        ],
      },
      {
        id: "timer",
        h2: "So nutzen Sie den Pomodoro-Timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Pause** startet den aktuellen Abschnitt. Die Zeit steht auch im Browser-Tab – Sie können also ins Arbeitsfenster wechseln.",
              "**Überspringen** geht zum nächsten Abschnitt, **Zurücksetzen** beginnt den aktuellen von vorn.",
              "In den **Einstellungen** ändern Sie die Dauer von Arbeit, kurzer und langer Pause sowie die Zahl der Pomodoros bis zur langen Pause.",
              "Am Ende eines Abschnitts ertönt ein sanftes Signal. Die Punkte unter der Uhr zeigen die Position in der Runde, der Zähler die Pomodoros von heute.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Der Tab darf im Hintergrund bleiben: Der Timer rechnet vom Endzeitpunkt aus, nicht in Ticks, und geht deshalb nicht nach, auch wenn der Tab verborgen ist.",
          },
        ],
      },
      {
        id: "warum-wirkt",
        h2: "Warum die Pomodoro-Technik funktioniert",
        blocks: [
          {
            t: "p",
            text: "Studien zur Technik selbst gibt es erstaunlich wenige. Aber jeder ihrer Teile trifft ein bekanntes Problem der Aufmerksamkeit – deshalb gilt sie oft als einfaches Mittel gegen Prokrastination.",
          },
          {
            t: "table",
            head: ["Problem", "Was die Methode tut"],
            rows: [
              ["Eine große Aufgabe anzufangen fällt schwer", "25 Minuten sind ein kleines, konkretes Versprechen; der Anfang fällt leichter als „den Bericht fertig machen“."],
              ["Ständige Ablenkungen", "Was ablenkt, wird für später notiert statt sofort erledigt – die Aufmerksamkeit bleibt bei einer Aufgabe."],
              ["Die Aufmerksamkeit lässt auf lange Sicht nach", "Pausen kommen planmäßig, bevor Sie erschöpft sind, nicht erst danach."],
              ["Wechsel zwischen Aufgaben", "Eine Aufgabe pro Pomodoro – weniger teure Wechsel. Jeder zwingt das [Arbeitsgedächtnis](/ratgeber/arbeitsgedaechtnis), die Aufgabe neu zu laden."],
              ["Die Zeit verrinnt unbemerkt", "Die Zahl der Pomodoros zeigt, wie lange Dinge wirklich dauern – das erleichtert die Planung."],
            ],
          },
          { t: "h3", text: "Was die Forschung zu Pausen sagt" },
          {
            t: "p",
            text: "In einer Studie von 2011 gaben Atsunori Ariga und Alejandro Lleras Menschen eine eintönige 50-minütige Aufgabe, die ständige Aufmerksamkeit verlangte. Normalerweise sinkt die Leistung auf solcher Strecke. Bei denen, die zweimal pro Sitzung kurz zu einer anderen Aufgabe wechselten, **sank sie nicht**. Die Erklärung der Autoren: Eine kurze Pause lässt das Gehirn das Ziel „neu starten“, und die Aufmerksamkeit nutzt sich nicht ab.",
          },
          {
            t: "p",
            text: "In einer Studie von 2023 verglichen Felicitas Biwer und Kollegen **feste Pausen** wie beim Pomodoro mit Pausen, die Studierende nahmen, wann sie wollten. Mit festen Pausen berichteten die Studierenden **weniger Ermüdung, bessere Konzentration und Motivation** und schafften etwa gleich viel.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Die Daten stützen also die allgemeine Idee – regelmäßige kurze Pausen –, nicht die genauen Zahlen. In der 25. Minute passiert nichts Magisches.",
          },
        ],
      },
      {
        id: "lernen",
        h2: "Lernen mit der Pomodoro-Technik",
        blocks: [
          {
            t: "p",
            text: "Wie lernt man mit Pomodoro? Als Erste haben Studierende die Methode erprobt, und zum Lernen passt sie: lange sitzen, alles lenkt ab, und am schwersten ist der Anfang. Versprechen wie „doppelt so schnell lernen“ machen wir nicht: Die Technik beschleunigt nicht das Verstehen, sie hilft, öfter anzufangen und sich weniger zu verzetteln.",
          },
          {
            t: "ul",
            items: [
              "**Pomodoros planen:** „Zwei Pomodoros für Kapitel drei, einer für Aufgaben“ hält man leichter ein als „Bio wiederholen“.",
              "**Mindestens ein Pomodoro für den Selbsttest.** Fragen aus dem Gedächtnis zu beantworten bringt fürs Behalten mehr als erneutes Lesen.",
              "**In der Pause wirklich ausruhen.** Der Feed auf dem Handy ist auch Arbeit fürs Gehirn; ein Spaziergang oder ein Glas Wasser „starten neu“ besser.",
              "**Pomodoros auf mehrere Tage verteilen** für ein Fach, statt sie in einen Abend zu stopfen.",
              "**Handy in ein anderes Zimmer** für diese 25 Minuten. Die einfachste Regel gegen Ablenkung, die wirkt.",
            ],
          },
        ],
      },
      {
        id: "im-job",
        h2: "Die Pomodoro-Technik im Job",
        blocks: [
          {
            t: "p",
            text: "Im Job ist der Hauptfeind die Unterbrechung: Nachrichten, Anrufe, „nur eine kurze Frage“. Ein laufender Pomodoro ist ein legitimer Grund, etwas später zu antworten.",
          },
          {
            t: "compare",
            good: {
              title: "Passt gut für",
              items: [
                "Texte, Code, Analysen, Design – tiefe Arbeit an einer Aufgabe.",
                "Dinge, die Sie vor sich herschieben.",
                "Kleinkram im Paket: ein Pomodoro für alle E-Mails.",
              ],
            },
            bad: {
              title: "Passt nicht für",
              items: [
                "Menschen, deren Arbeit aus Unterbrechungen besteht (Support, Bereitschaftsdienst).",
                "Tiefe Arbeit, die eine Stunde und länger im Fluss läuft – Ihnen passt vielleicht ein längerer Abschnitt.",
                "Meetings und Zusammenarbeit.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro oder Zeitblöcke im Kalender? Das eine schließt das andere nicht aus. Blöcke legen fest, **was** in welchem Teil des Tages steht, Pomodoros, **wie** Sie innerhalb eines Blocks arbeiten.",
          },
        ],
      },
      {
        id: "fehler",
        h2: "Häufige Fehler und wie Sie die Technik anpassen",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Es müssen genau 25 Minuten sein.", fact: "25/5 ist Cirillos Standard. Vielen liegt 50/10 oder 15/3 besser. Wichtig sind ein fester Abschnitt und eine echte Pause." },
              { myth: "Die Pause auszulassen spart Zeit.", fact: "Pausen gehören zur Methode. Ohne sie schmilzt die Aufmerksamkeit schon in der zweiten Stunde." },
              { myth: "Ein unterbrochener Pomodoro zählt trotzdem.", fact: "In der ursprünglichen Methode zählt ein unterbrochener Pomodoro nicht – er wird neu begonnen. Der Zähler zeigt die echte Konzentrationszeit." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Manchmal wird gefragt, ob dieser Ansatz bei ADHS hilft. Vielen sind Abschnitte mit Timer angenehm, Fragen zu ADHS bespricht man aber besser mit Fachleuten.",
          },
          {
            t: "cta",
            href: "/gehirntests/schulte-tabelle",
            title: "Die Aufmerksamkeit aufwärmen",
            text: "Eine Minute mit der Schulte-Tabelle ist ein guter Weg, vor dem ersten Pomodoro in den Arbeitsmodus zu kommen.",
            button: "Zur Schulte-Tabelle",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Warum gerade 25 Minuten?",
        a: "So hat es Francesco Cirillo festgelegt: lang genug, um voranzukommen, und kurz genug, um leicht anzufangen. Studien, dass 25 Minuten optimal sind, gibt es nicht – passen Sie die Dauer an sich an.",
      },
      {
        q: "Was macht man in der 5-Minuten-Pause?",
        a: "Was die Aufmerksamkeit erholt: aufstehen, strecken, ein paar Schritte gehen, Wasser trinken, in die Ferne schauen. Eine neue Aufgabe anzufangen oder in Nachrichten abzutauchen lohnt sich nicht.",
      },
      {
        q: "Was tun, wenn man mitten im Pomodoro unterbrochen wird?",
        a: "Kann die Sache warten, schreiben Sie sie auf und kehren Sie zur Aufgabe zurück. Wenn nicht, stoppen Sie den Pomodoro, kümmern Sie sich darum und beginnen Sie einen neuen.",
      },
      {
        q: "Gibt es Studien zu dieser Technik?",
        a: "Direkte nur wenige. Die Forschung zu Pausen stützt ihre Grundlage: Kurze, geplante Pausen helfen, die Aufmerksamkeit zu halten und weniger zu ermüden.",
      },
      {
        q: "Funktioniert dieser Pomodoro-Timer ohne Internet?",
        a: "Ja. Die geöffnete Seite läuft im Browser-Tab ohne Konto. Einstellungen und Tageszähler bleiben nur in Ihrem Browser.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/gehirntests/schulte-tabelle", title: "Schulte-Tabelle", body: "Zahlen der Reihe nach finden, ohne den Blick von der Mitte zu nehmen." },
      { href: "/gehirnjogging/bourdon-test", title: "Bourdon-Test", body: "Gesuchte Zeichen finden und zählen – der Klassiker für ausdauernde Aufmerksamkeit." },
      { href: "/ratgeber/arbeitsgedaechtnis", title: "Arbeitsgedächtnis", body: "Warum Aufgabenwechsel die Aufmerksamkeit auffressen." },
    ],
    published: "2026-11-29",
  },
];
