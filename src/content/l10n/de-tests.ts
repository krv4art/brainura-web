// Deutsche Testseiten (de.brainura.app, 29.11.2026, Entscheidung des Inhabers: derselbe Seitensatz wie en/ru/uk,
// „schlüsselfertig“ wie uk). Kerne — docs/growth/seo/pages/tests/<key>.de.md, Status — STATUS_de.md (App-Repo).
// Prinzip: über dem Falz das Werkzeug und eine Zeile, was zu tun ist; darunter Stufen der Tiefe.
// Fakten und Quellen wie in EN/RU/UK. Anrede „Sie“ (wie in der App), Anführungszeichen „…“, Gedankenstrich –.

import type { TestPageContent } from "./index";

const U = "2026-11-29";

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

/** Deutsche Adressen (für Links im Text). */
const P = {
  schulte: "/gehirntests/schulte-tabelle",
  reaction: "/gehirntests/reaktionstest",
  stroop: "/gehirntests/stroop-test",
  memory: "/gehirntests/gedaechtnistest",
  reading: "/gehirntests/lesegeschwindigkeit-testen",
  speedReading: "/ratgeber/schneller-lesen-lernen",
  avgReading: "/ratgeber/durchschnittliche-lesegeschwindigkeit",
  memoryArticle: "/ratgeber/gedaechtnis-verbessern",
  mirrorReading: "/gehirnjogging/spiegelschrift-lesen",
};

export const DE_TESTS: TestPageContent[] = [
  // ───────────────────────── Schulte-Tabelle ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabelle",
    name: "Schulte-Tabelle",
    blurb: "Finden Sie die Zahlen von 1 bis 25 der Reihe nach. Der Klassiker für Aufmerksamkeit und visuelle Suche.",
    title: "Schulte-Tabelle online – kostenloses Konzentrationstraining",
    description:
      "Schulte-Tabelle online: Zahlen der Reihe nach finden, Größe von 3×3 bis 7×7 wählen und die eigene Zeit messen. Anleitung, Tipps und die rot-schwarze Variante.",
    h1: "Schulte-Tabelle online",
    lead:
      "Finden Sie die Zahlen von 1 bis 25 so schnell wie möglich der Reihe nach: Größe wählen, auf „Start“ klicken und die Zahlen nacheinander antippen. Fehler werden gezählt, halten die Uhr aber nicht an.",
    sections: [
      {
        id: "was-ist",
        h2: "Was ist eine Schulte-Tabelle?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klassische Tabelle, Zahlen von 1 bis 25" },
              { value: "3×3 – 7×7", label: "Größen auf dieser Seite" },
              { value: "≈ 5 Min.", label: "pro Tag reichen völlig" },
            ],
          },
          {
            t: "p",
            text: "Ein Quadrat, in dem die Zahlen durcheinander stehen – Ihre Aufgabe ist es, sie in aufsteigender Reihenfolge zu finden. Benannt ist die Tabelle nach dem deutschen Psychiater Walter Schulte. Ursprünglich diente sie dazu, die Aufmerksamkeit zu beobachten: wie schnell jemand in die Aufgabe findet, wie gleichmäßig das Tempo bleibt und wann die Ermüdung einsetzt.",
          },
          {
            t: "p",
            text: "Heute wird die Schulte-Tabelle vor allem als Trainingsgerät genutzt: In Speed-Reading-Kursen soll sie die Augen daran gewöhnen, mit einem Blick mehr zu erfassen, und viele nehmen sie einfach als kurzes Aufwärmen für die Konzentration vor der Arbeit oder dem Lernen.",
          },
        ],
      },
      {
        id: "anleitung",
        h2: "So funktioniert die Schulte-Tabelle",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Größe wählen", text: "Für den Einstieg eignen sich 3×3 oder 4×4, der Klassiker ist 5×5." },
              { title: "Auf „Start“ klicken", text: "Die Zahlen erscheinen, die Zeit läuft." },
              { title: "Der Reihe nach klicken", text: "Erst die 1, dann 2, 3 und so weiter bis zur letzten Zahl. Gefundene Zahlen werden blass." },
              { title: "Ergebnis ansehen", text: "Bei der letzten Zahl stoppt die Uhr und zeigt Zeit und Fehler." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Blick in die Mitte",
            text: "Bei Tabellen mit gerader Seitenlänge (4×4, 6×6) steht in der Mitte ein kleiner roter Punkt, bei ungeraden das mittlere Feld. Halten Sie den Blick dort und suchen Sie die nächste Zahl mit dem peripheren Sehen, statt jedes Feld einzeln anzuschauen.",
          },
        ],
      },
      {
        id: "wochenplan",
        h2: "So üben Sie: ein einfacher Wochenplan",
        blocks: [
          {
            t: "table",
            head: ["Tag", "Was Sie tun", "Wozu"],
            rows: [
              ["1–2", "Zwei, drei Tabellen 4×4 ohne Eile", "Den Ablauf verinnerlichen: Mitte, Blick, Reihenfolge"],
              ["3–4", "Drei Tabellen 5×5", "Die klassische Größe, Ihr erster Rekord"],
              ["5", "Eine 5×5 und eine 6×6", "Prüfen, ob der Fortschritt kein Zufall ist"],
              ["6–7", "Drei bis fünf Tabellen 5×5 zu einer passenden Zeit", "Morgens und abends vergleichen"],
            ],
            note: "Ein Beispiel, keine Vorgabe: Regelmäßigkeit ist wichtiger als die Zahl der Tabellen.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Häufige Fehler",
            text: "Der Zeit auf Kosten der Genauigkeit hinterherjagen, jede Zahl direkt fixieren statt peripher zu sehen und weiterüben, obwohl das Ergebnis vor Müdigkeit schon schlechter wird.",
          },
        ],
      },
      {
        id: "tipps",
        h2: "Schneller werden: Tipps",
        blocks: [
          {
            t: "ul",
            items: [
              "**Entspannen Sie den Blick.** Von Feld zu Feld zu springen ist langsam; ein weicher Blick in die Mitte hilft, Zahlen am Rand zu bemerken.",
              "**Erst die ganze Tabelle überblicken.** Lassen Sie die Augen vor der Suche nach der 1 einmal über alle Felder gleiten: Einige Positionen merken Sie sich von selbst.",
              "**Halten Sie einen gleichmäßigen Rhythmus.** Hektik bringt Fehler und die Suche nach Zahlen, die schon angeklickt sind. Erst Genauigkeit, das Tempo kommt dann von allein.",
              "**Wechseln Sie zur größeren Tabelle, wenn es leicht wird.** Läuft 5×5 mühelos, nehmen Sie 6×6 und 7×7.",
              "**Hören Sie auf, solange es besser wird.** Drei bis fünf Tabellen genügen; steigt die Zeit wieder, ist das Ihr Signal für Schluss.",
            ],
          },
        ],
      },
      {
        id: "rot-schwarz",
        h2: "Rot-schwarze Tabelle nach Gorbov und andere Varianten",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Aufbau", "Was sie hinzufügt"],
            rows: [
              ["**Buchstaben**", "Das Alphabet statt Zahlen", "Eine neue Reihenfolge zum Suchen"],
              ["**Rückwärts**", "Von 25 bis 1", "Bricht die Gewohnheit, vorwärts zu zählen"],
              ["**Rot-schwarze Tabelle** (Gorbov-Schulte)", "Zahlen in zwei Farben: schwarze aufsteigend, rote absteigend, abwechselnd", "Wechsel der Aufmerksamkeit zwischen zwei Aufgaben"],
            ],
          },
          {
            t: "p",
            text: "Die rot-schwarze Tabelle nach Gorbov gilt als deutlich schwerer als die normale: Sie müssen zwei Zählungen gleichzeitig im Kopf behalten – das ist schon eine Übung im Umschalten der Aufmerksamkeit. Solche Varianten lohnen sich, wenn die normale Schulte-Tabelle leicht geworden ist.",
          },
        ],
      },
      {
        id: "nutzen",
        h2: "Was die Schulte-Tabelle bringt – und was nicht",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Bringt",
              items: ["Zuverlässig schnellere Suche nach Zahlen in der Tabelle", "Ein kurzes, ehrliches Aufwärmen für die Aufmerksamkeit", "Sichtbar, wie Schlaf und Müdigkeit die Konzentration beeinflussen"],
            },
            bad: {
              title: "Bringt nicht (nach heutiger Datenlage)",
              items: ["Spürbar schnelleres Lesen bei vollem Verständnis", "Bessere Aufmerksamkeit im Alltag jenseits der Tabelle selbst"],
            },
          },
          {
            t: "p",
            text: "Eine Übersichtsarbeit zur Leseforschung zeigt: Augenübungen lassen niemanden deutlich schneller lesen, ohne dass das Verständnis leidet. Und eine Übersicht zu „Gehirntraining“ fand, dass Verbesserungen meist in genau der geübten Aufgabe bleiben. Sehen Sie die Tabelle also als Konzentrationstraining, nicht als Abkürzung zum Speed Reading.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Noch eine Aufgabe für die Aufmerksamkeit",
            text: "Der Stroop-Test: Nennen Sie die Schriftfarbe, nicht das Wort – und erleben Sie, wie automatisches Lesen dazwischenfunkt.",
            button: "Zum Test",
          },
          {
            t: "p",
            text: "Das reine Tempo messen Sie im [Reaktionstest](/gehirntests/reaktionstest).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Was ist eine Schulte-Tabelle?",
        a: "Eine quadratische Tabelle (klassisch 5×5), in der die Zahlen von 1 bis 25 durcheinander stehen. Sie sollen sie so schnell wie möglich in aufsteigender Reihenfolge finden und zeigen. Genutzt wird sie zum Training von Aufmerksamkeit, visueller Suche und peripherem Sehen.",
      },
      {
        q: "Was trainiert die Schulte-Tabelle?",
        a: "Vor allem die visuelle Suche und eine stabile Aufmerksamkeit: Sie lernen, die gesuchte Zahl schnell unter ähnlichen zu finden. Oft heißt es, sie erweitere das Blickfeld – überzeugende Belege dafür gibt es aber nicht. Ehrlicher ist es, vom Training genau dieser Aufgabe zu sprechen.",
      },
      {
        q: "Welche Zeit ist bei einer 5×5-Tabelle gut?",
        a: "Eine allgemeine Norm für Online-Versionen gibt es nicht: Die Zeit hängt vom Gerät, der Tabellengröße und der Art des Klickens ab. In den ersten Übungen wird das Ergebnis meist schnell besser – achten Sie also auf Ihre eigene Bestzeit, statt sich mit anderen zu vergleichen.",
      },
      {
        q: "Wie lange sollte man täglich mit Schulte-Tabellen üben?",
        a: "Ein paar Tabellen genügen, etwa 5 Minuten am Tag. Kurze, regelmäßige Einheiten sind besser als eine lange, und wenn Sie müde werden, verbessert sich die Zeit nicht mehr.",
      },
      {
        q: "Hilft die Schulte-Tabelle, schneller zu lesen?",
        a: "In Speed-Reading-Kursen soll sie die Augen daran gewöhnen, mit einem Blick mehr zu erfassen. Leseforscher sind skeptisch: Für sich genommen macht sie das Lesen bei vollem Verständnis nicht schneller. Sie ist ein Konzentrationstraining, keine Abkürzung zum Schnelllesen.",
      },
      {
        q: "Wohin schauen: Augen bewegen oder Blick in der Mitte halten?",
        a: "Der klassische Rat lautet, den Blick nahe der Mitte zu halten und die Zahlen mit dem peripheren Sehen zu suchen. Beginnen Sie mit freier Suche und probieren Sie den festen Blick in die Mitte, sobald Sie schneller werden.",
      },
      {
        q: "Was ist die rot-schwarze Tabelle?",
        a: "Eine schwerere Variante (Gorbov-Schulte-Tabelle) mit Zahlen in zwei Farben. Abwechselnd sind die schwarzen aufsteigend und die roten absteigend zu nennen – Sie schalten also ständig zwischen zwei Aufgaben um.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-Tabellen jeden Tag – in Ihrer Tasche",
      body: "Das Spiel „Schulte-Tabellen“ in Brainura wächst Level für Level mit Ihnen, dazu 25 weitere kurze Spiele für Gedächtnis, Aufmerksamkeit und Logik. Ohne Werbung.",
    },
    updated: U,
  },

  // ───────────────────────── Reaktionstest ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaktionstest",
    name: "Reaktionstest",
    blurb: "Klicken Sie, sobald das Feld grün wird. Fünf Versuche, der Durchschnitt in Millisekunden.",
    title: "Reaktionstest online: Reaktionszeit kostenlos testen",
    description:
      "Kostenloser Reaktionstest online: Klicken Sie, sobald das Feld grün wird, und testen Sie Ihre Reaktionszeit in Millisekunden. Richtwerte und Einflüsse.",
    h1: "Reaktionstest online",
    lead:
      "Warten Sie, bis das Feld grün wird, und klicken Sie dann so schnell wie möglich (oder tippen Sie, oder drücken Sie die Leertaste). Fünf Versuche – und Sie kennen Ihre durchschnittliche Reaktionszeit in Millisekunden. Kostenlos, ohne Anmeldung.",
    sections: [
      {
        id: "ablauf",
        h2: "So läuft der Reaktionstest ab",
        blocks: [
          { t: "p", text: "Das ist ein Test der **einfachen Reaktion**: ein Signal, eine Antwort." },
          {
            t: "steps",
            items: [
              { title: "Starten", text: "Klicken Sie auf das Feld – es wird rot." },
              { title: "Warten", text: "Zwischen 1,5 und 4,5 Sekunden: Den Moment im Voraus zu erraten, funktioniert nicht." },
              { title: "Auf Grün klicken", text: "Die Zeit startet, wenn das Feld grün wird, und stoppt mit Ihrem Klick, Tippen oder Tastendruck." },
              { title: "Fünfmal", text: "Sie sehen jede Zeit, den schnellsten und den langsamsten Versuch sowie den Durchschnitt." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Wer seine Reaktion ehrlich testen will, achtet auf den **Durchschnitt**, nicht auf einzelne Klicks: Ein Glückstreffer sagt nichts, fünf Versuche hintereinander gleichen den Zufall aus. Der beste Durchschnitt wird in diesem Browser gespeichert.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Reaktionszeit des Menschen: Was ist normal?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "auf Licht im Labor" },
              { value: "≈ 160 ms", label: "auf Ton im Labor" },
              { value: "250–350 ms", label: "üblich in Browsertests" },
            ],
          },
          {
            t: "p",
            text: "Die menschliche Reaktionszeit wird seit über 150 Jahren gemessen. Übersichten über Laborstudien nennen für Studierende etwa 190 ms auf Licht und 160 ms auf Ton – gemessen mit Geräten, die kaum eigene Verzögerung haben.",
          },
          {
            t: "p",
            text: "Ein Online-Test zeigt immer mehr an. Ein 60-Hz-Monitor zeichnet nur alle 16,7 ms ein Bild, der Browser braucht Zeit, um das grüne Feld darzustellen, und Maus, Tastatur und vor allem Touchscreens fügen eigene Verzögerung hinzu. Dieselbe Person kann auf zwei Geräten 30–60 ms auseinanderliegen.",
          },
          {
            t: "table",
            head: ["Durchschnitt in diesem Test", "Was das meist bedeutet"],
            rows: [
              ["Unter 200 ms", "Sehr schnell – oder sehr schnelle Hardware (kabelgebundene Maus, Bildschirm mit hoher Bildrate)"],
              ["200–250 ms", "Schnelle Reaktion"],
              ["250–350 ms", "Der übliche Bereich für Browsertests"],
              ["Über 350 ms", "Langsamer als üblich: oft Smartphone, Müdigkeit oder Ablenkung"],
            ],
            note: "Ein Richtwert, keine Norm. Der Test ersetzt keine medizinische Untersuchung: Ein Ergebnis sagt nichts über die Gesundheit aus.",
          },
        ],
      },
      {
        id: "licht-ton",
        h2: "Licht oder Ton: Worauf reagieren wir schneller?",
        blocks: [
          {
            t: "p",
            text: "Auf Töne reagieren Menschen schneller als auf Licht: im Labor etwa 160 ms gegenüber 190 ms. Ein Reaktionstest mit akustischem Signal zeigt deshalb immer bessere Werte als ein visueller – Ergebnisse verschiedener Tests lassen sich nicht direkt vergleichen.",
          },
          {
            t: "p",
            text: "Hier ist das Signal visuell: Das Feld wechselt die Farbe. Auf das Ergebnis wirken also auch der Bildschirm, der Abstand dazu und das Licht im Raum.",
          },
        ],
      },
      {
        id: "einfluss",
        h2: "Was die Reaktionszeit beeinflusst",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Wirkung"],
            rows: [
              ["**Schlaf**", "Schlafmangel verlangsamt die Reaktion zuverlässig, macht sie unbeständiger und führt zu Aufmerksamkeitsaussetzern."],
              ["**Alter**", "Eine Auswertung mit Tausenden Erwachsenen in Großbritannien zeigte, dass die einfache Reaktion mit dem Alter allmählich langsamer wird und die Unterschiede zwischen Menschen wachsen."],
              ["**Aufmerksamkeit**", "Abschweifende Gedanken, ein vibrierendes Handy oder eine lange Serie kosten Millisekunden."],
              ["**Aufwärmen**", "Die ersten Versuche einer Serie sind meist die langsamsten."],
              ["**Gerät**", "Bildrate des Bildschirms, Eingabeverzögerung und Auslastung des Browsers."],
            ],
          },
        ],
      },
      {
        id: "einfach-wahl",
        h2: "Einfache Reaktion und Wahlreaktion",
        blocks: [
          {
            t: "table",
            head: ["Aufgabe", "Was das Gehirn leisten muss", "Beispiel"],
            rows: [
              ["**Einfach**", "Ein Signal bemerken und eine Antwort geben", "Dieser Test"],
              ["**Wahlreaktion**", "Eine von mehreren Antworten wählen: Die Entscheidungszeit wächst mit der Zahl der Möglichkeiten (Hick-Gesetz, 1952)", "Eine eigene Taste für jede Farbe"],
              ["**Mit Störung**", "Zusätzlich eine automatische falsche Antwort unterdrücken", "[Stroop-Test](/gehirntests/stroop-test)"],
            ],
          },
        ],
      },
      {
        id: "ehrliches-ergebnis",
        h2: "Reaktionszeit testen: So bekommen Sie ein ehrliches Ergebnis",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Bereit machen", text: "Legen Sie den Finger auf die Maustaste, das Touchpad oder die Leertaste." },
              { title: "Rechner entlasten", text: "Schließen Sie schwere Tabs und schalten Sie den Energiesparmodus am Laptop aus." },
              { title: "Aufwärmen", text: "Machen Sie eine Serie zum Einspielen und werten Sie erst die nächsten zwei, drei." },
              { title: "Fair vergleichen", text: "Nur mit Ihren eigenen früheren Ergebnissen auf demselben Gerät." },
            ],
          },
        ],
      },
      {
        id: "trainieren",
        h2: "Kann man die Reaktion trainieren?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Wer die Reaktion in einem Spiel trainiert, wird überall schneller.",
                fact: "Sie werden in der Aufgabe schneller, die Sie üben. Belege dafür, dass sich der Gewinn auf ganz andere Alltagsfähigkeiten überträgt, gibt es deutlich weniger.",
              },
            ],
          },
          {
            t: "p",
            text: "Die verlässlichen Grundlagen für die Reaktionsgeschwindigkeit sind Schlaf, regelmäßige Bewegung und weniger Ablenkung. Wenn Ihnen diese Art Herausforderung gefällt: Brainura hat ein Reaktionsspiel und 25 weitere kurze Spiele für Gedächtnis, Aufmerksamkeit, Tempo und Logik; die Schwierigkeit passt sich Ihnen an.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Welche Reaktionszeit ist gut?",
        a: "In einem Browsertest wie diesem gilt ein Durchschnitt unter 250 ms als schnell, viele Menschen liegen zwischen 250 und 350 ms. Das Gerät fügt eigene Verzögerung hinzu – am nützlichsten ist der Wert daher zum Vergleich Ihrer eigenen Ergebnisse am selben Bildschirm mit derselben Maus.",
      },
      {
        q: "Wie schnell reagiert ein Mensch im Durchschnitt?",
        a: "In Laborstudien mit spezieller Ausrüstung liegt die einfache visuelle Reaktion junger Erwachsener bei etwa 190–250 ms, auf Töne meist etwas schneller als auf Licht. In Browsertests ist der Wert wegen der Verzögerung von Bildschirm und Eingabe höher.",
      },
      {
        q: "Warum ist die Reaktion am Handy langsamer?",
        a: "Touchscreen und Display des Smartphones fügen eine Verzögerung zwischen dem Farbwechsel und der Registrierung Ihrer Berührung hinzu. Die niedrigsten Werte erreichen Sie am Computer mit kabelgebundener Maus und einem Monitor mit hoher Bildwiederholrate.",
      },
      {
        q: "Wird die Reaktion mit dem Alter langsamer?",
        a: "Im Durchschnitt ja. Große Studien zeigen, dass die einfache Reaktion im Lauf des Erwachsenenlebens allmählich langsamer wird, im höheren Alter deutlicher, und dass die Unterschiede zwischen Menschen groß sind.",
      },
      {
        q: "Wie kann ich meine Reaktionsgeschwindigkeit verbessern?",
        a: "Das Ergebnis in einem bestimmten Test wird meist mit Übung, gutem Schlaf und kurzem Aufwärmen besser. Ob das Training einer Aufgabe bei ganz anderen Alltagsdingen hilft, ist deutlich weniger klar – sehen Sie es als nette Fähigkeit, nicht als Allheilmittel.",
      },
      {
        q: "Was passiert, wenn ich zu früh klicke?",
        a: "Der Versuch zählt nicht, und die Runde wird wiederholt. Die Wartezeit bis Grün ist zufällig (1,5 bis 4,5 Sekunden), Raten lohnt sich also nicht.",
      },
      {
        q: "Warum gilt bei Sprintern eine Reaktion unter 0,1 Sekunden als Fehlstart?",
        a: "Nach den Regeln der Leichtathletik ist eine Reaktion auf den Startschuss schneller als 0,100 s ein Fehlstart: Man geht davon aus, dass eine echte Antwort auf den Schall nicht so schnell sein kann – der Athlet hat den Schuss also erraten.",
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
      title: "Trainieren Sie Ihre Reaktion jeden Tag",
      body: "Brainura hat ein Reaktionsspiel und 25 weitere kurze Denkspiele für Gedächtnis, Aufmerksamkeit und Logik. Fünf Minuten am Tag, ohne Werbung.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop-Test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-test",
    name: "Stroop-Test",
    blurb: "Nennen Sie die Schriftfarbe, nicht das Wort. Messen Sie Ihren Stroop-Effekt.",
    title: "Stroop-Test online: Messen Sie Ihren Stroop-Effekt",
    description:
      "Machen Sie den Stroop-Test online: Nennen Sie die Schriftfarbe, nicht das Wort. Ihr Stroop-Effekt in Millisekunden – und warum das Lesen dazwischenfunkt.",
    h1: "Stroop-Test online",
    lead:
      "Ein Farbwort steht in farbiger Schrift. Klicken Sie auf die **Schriftfarbe**, nicht auf das, was Sie lesen. Klingt leicht – bis Wort und Farbe sich widersprechen.",
    sections: [
      {
        id: "ablauf",
        h2: "So läuft der Stroop-Test ab",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "Wörter, eins nach dem anderen" },
              { value: "4", label: "Farben: Rot, Grün, Blau, Gelb" },
              { value: "½", label: "der Wörter passen zur Schriftfarbe" },
            ],
          },
          {
            t: "p",
            text: "Bei der Hälfte der Wörter stimmen Wort und Farbe überein (**kongruent**), bei der anderen Hälfte nicht (**inkongruent**). Klicken Sie auf die Taste der Schriftfarbe oder drücken Sie 1, 2, 3, 4 auf der Tastatur.",
          },
          {
            t: "table",
            caption: "Ihr Ergebnis",
            head: ["Wert", "Bedeutung"],
            rows: [
              ["Passend", "Durchschnittliche Zeit bei kongruenten Wörtern"],
              ["Nicht passend", "Durchschnittliche Zeit bei inkongruenten Wörtern"],
              ["**Stroop-Effekt**", "Die Differenz: der Preis der Störung"],
              ["Genauigkeit", "Anteil richtiger Antworten; in die Zeit gehen nur richtige ein"],
            ],
          },
        ],
      },
      {
        id: "beispiel",
        h2: "So lesen Sie Ihr Ergebnis: ein Beispiel",
        blocks: [
          {
            t: "table",
            caption: "Beispiel (Zahlen ausgedacht)",
            head: ["Wert", "Zahl", "Bedeutung"],
            rows: [
              ["Passend", "640 ms", "Schnell: Wort und Farbe sagen dasselbe"],
              ["Nicht passend", "780 ms", "Langsamer: Das Wort stört"],
              ["**Stroop-Effekt**", "140 ms", "780 − 640: der Preis der Störung"],
              ["Genauigkeit", "96 %", "Fast fehlerfrei: Die Zeiten sind vergleichbar"],
            ],
            note: "Ein ausgedachtes Beispiel zur Erklärung. Ihre Werte hängen vom Gerät, der Tageszeit und der Müdigkeit ab – vergleichen Sie nur Ihre eigenen Durchgänge.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Der Test misst weder Intelligenz noch stellt er Diagnosen. Er zeigt nur, wie stark Sie das automatische Lesen in genau dieser Aufgabe stört.",
          },
        ],
      },
      {
        id: "warum-schwer",
        h2: "Warum es so schwer ist: der Stroop-Effekt",
        blocks: [
          {
            t: "p",
            text: "Wer gut lesen kann, liest automatisch: Ein bekanntes Wort anzusehen, ohne es zu lesen, geht nicht. Eine Farbe zu benennen ist dagegen ein bewusster Schritt. Führen beide Wege zu verschiedenen Antworten, streitet das gelesene Wort mit der Farbe, die Sie nennen sollen – und diesen Streit zu schlichten kostet Zeit.",
          },
          {
            t: "table",
            head: ["Erklärung", "Idee"],
            rows: [
              ["**Verarbeitungsgeschwindigkeit**", "Wörter werden schneller verarbeitet als Farben und kommen deshalb zuerst an"],
              ["**Automatisierung**", "Lesen braucht weniger Aufmerksamkeit als das Benennen einer Farbe und passiert von selbst"],
              ["**Moderne Modelle**", "Verbinden beides: Der stärkere, geübte Weg stört, bis die Aufmerksamkeit ihn bremst"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Das ursprüngliche Experiment von 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "Wörter pro Karte in Stroops Experiment" },
              { value: "≈ 74 %", label: "länger dauerte das Farbbenennen bei Konflikt als bei Farbflecken" },
              { value: "≈ 400", label: "Studien zum Effekt wertete eine Übersicht von 1991 aus" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop verglich, wie schnell Versuchspersonen die Schriftfarbe widersprüchlicher Wörter und die Farbe einfacher Farbquadrate benennen. Das laute Vorlesen der Wörter hing dagegen kaum von der Schriftfarbe ab. Diese **Asymmetrie** ist der Kern des Effekts: Der automatische Prozess stört den gesteuerten, nicht umgekehrt.",
          },
        ],
      },
      {
        id: "wozu",
        h2: "Wofür der Stroop-Test genutzt wird",
        blocks: [
          {
            t: "p",
            text: "Der Test isoliert die Fähigkeit, eine starke Gewohnheit zu unterdrücken, und wurde so zum Standardmaß für **Inhibition** – eine der zentralen exekutiven Funktionen neben Arbeitsgedächtnis und geistiger Flexibilität. Varianten davon kommen in der Forschung zu folgenden Themen zum Einsatz:",
          },
          { t: "ul", items: ["Aufmerksamkeit", "Altern", "Ermüdung", "Zweisprachigkeit"] },
          {
            t: "callout",
            kind: "warning",
            text: "Ärztinnen und Ärzte nutzen standardisierte Fassungen des Tests als Teil umfassenderer Untersuchungen. Ein Online-Test ist keine Bewertung von irgendetwas, aber ein anschaulicher Weg zu spüren, wie Ihre Aufmerksamkeit arbeitet.",
          },
        ],
      },
      {
        id: "varianten",
        h2: "Varianten der Stroop-Aufgabe",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Aufgabe"],
            rows: [
              ["**Emotional**", "Die Schriftfarbe emotional aufgeladener Wörter nennen; Verzögerungen zeigen, was die Aufmerksamkeit bindet"],
              ["**Numerisch**", "Die physisch größere von zwei Zahlen wählen, wenn die größere Zahl kleiner gedruckt ist"],
              ["**Räumlich**", "Auf die Richtung eines Pfeils oder ein Wort wie „LINKS“ reagieren, das auf der falschen Seite steht"],
              ["**Umgekehrt**", "Das Wort lesen und die Farbe ignorieren: viel leichter – das ist dieselbe ursprüngliche Asymmetrie"],
            ],
          },
        ],
      },
      {
        id: "verbessern",
        h2: "So verbessern Sie Ihr Ergebnis",
        blocks: [
          {
            t: "p",
            text: "Mit Übung wird der Abstand zwischen passenden und nicht passenden Wörtern meist kleiner. Zwei Kniffe helfen vielen:",
          },
          {
            t: "ul",
            items: [
              "**Den Fokus weicher stellen**, sodass Sie den Farbfleck sehen und nicht das Wort.",
              "**Die Farbe innerlich benennen**, bevor das Wort im Bewusstsein „ankommt“.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tempo und Genauigkeit tauschen sich gegeneinander, achten Sie also auf beides: Ein kleiner Effekt bei vielen Fehlern ist nicht das beste Ergebnis.",
          },
          {
            t: "p",
            text: "Probieren Sie auch die [Schulte-Tabelle](/gehirntests/schulte-tabelle) für die visuelle Suche oder den [Reaktionstest](/gehirntests/reaktionstest) für reines Tempo. In der App Brainura ist der „Stroop-Test“ eines von 26 kurzen Spielen, die Level passen sich Ihnen an.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Was ist der Stroop-Effekt?",
        a: "Die Verzögerung, die entsteht, wenn die Bedeutung eines Wortes der Farbe widerspricht, in der es gedruckt ist. Die Schriftfarbe des Wortes „ROT“ in blauer Schrift zu nennen dauert länger und führt zu mehr Fehlern als bei einem Wort, das zu seiner Farbe passt.",
      },
      {
        q: "Was misst der Stroop-Test?",
        a: "Vor allem die Fähigkeit, eine automatische Antwort (das Lesen) zugunsten der geforderten (die Farbe nennen) zurückzuhalten. Psychologen nennen das Inhibition oder Interferenzkontrolle – eine der exekutiven Funktionen.",
      },
      {
        q: "Was zeigt der Stroop-Test und welches Ergebnis ist gut?",
        a: "Fast alle sind bei nicht passenden Wörtern langsamer, eine positive Differenz ist also normal. Eine kleinere Differenz bei hoher Genauigkeit zeigt, dass Sie gut mit der Störung umgehen. Die Ergebnisse schwanken von Versuch zu Versuch deutlich – vergleichen Sie mehrere Durchgänge auf demselben Gerät.",
      },
      {
        q: "Wer hat den Stroop-Effekt entdeckt?",
        a: "Der US-amerikanische Psychologe John Ridley Stroop veröffentlichte die klassischen Versuche 1935 in seiner Dissertation. Schon zuvor war aufgefallen, dass Farbenbenennen langsamer geht als Wörterlesen, doch Stroop zeigte, wie stark widersprüchliche Wörter das Benennen der Farbe bremsen.",
      },
      {
        q: "Kann ich den Stroop-Test mit Farbenblindheit machen?",
        a: "Versuchen können Sie es, doch wenn Sie einige der vier Farben schwer unterscheiden, misst das Ergebnis Ihr Farbsehen und nicht den Stroop-Effekt. Zur Hilfe stehen die Farbnamen auf den Tasten.",
      },
      {
        q: "Ist das ein medizinischer oder diagnostischer Test?",
        a: "Nein. Ärztinnen und Ärzte nutzen standardisierte Fassungen der Stroop-Aufgabe als Teil umfassenderer Untersuchungen. Diese Online-Version dient der Neugier und dem Training, ihr Ergebnis sagt nichts über Ihre Gesundheit aus.",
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
      title: "Spielen Sie den Stroop-Test jeden Tag",
      body: "Das Spiel „Stroop-Test“ in Brainura wird mit Ihnen schwieriger, dazu kommen 25 weitere kurze Spiele für Gedächtnis, Aufmerksamkeit und Logik. Ohne Werbung.",
    },
    updated: U,
  },

  // ───────────────────────── Gedächtnistest ─────────────────────────
  {
    key: "memory-test",
    slug: "gedaechtnistest",
    name: "Gedächtnistest",
    blurb: "Wiederholen Sie Ziffern vorwärts, rückwärts oder eine Folge auf dem Raster. Finden Sie Ihre Merkspanne heraus.",
    title: "Gedächtnistest online: Kurzzeit- und Arbeitsgedächtnis",
    description:
      "Kostenloser Gedächtnistest online: Ziffern vorwärts, rückwärts oder Felder auf einem Raster merken und die eigene Merkspanne finden. Ohne Anmeldung.",
    h1: "Gedächtnistest online",
    lead:
      "Wie viele Ziffern können Sie im Kopf behalten? Schauen Sie sich die Folge an, wiederholen Sie sie – die nächste wird länger. Wählen Sie Ziffern vorwärts, Ziffern rückwärts (ein Test des Arbeitsgedächtnisses) oder eine Folge von Feldern auf dem Raster.",
    sections: [
      {
        id: "was-misst",
        h2: "Was dieser Gedächtnistest misst",
        blocks: [
          {
            t: "p",
            text: "Der Test misst die **Merkspanne** – die längste Folge, die Sie direkt nach dem Zeigen richtig wiederholen. Spannenaufgaben gehören zu den ältesten der Psychologie: Das Nachsprechen von Zahlen steckt in vielen standardisierten kognitiven Verfahren, und die Rastervariante folgt der Idee des Corsi-Block-Tests.",
          },
          {
            t: "table",
            head: ["Modus", "Was er prüft", "Übliche Spanne bei Erwachsenen"],
            rows: [
              ["**Zahlen**", "Das Kurzzeitgedächtnis: Ziffern halten und wiederholen", "etwa 6–8 Ziffern"],
              ["**Zahlen rückwärts**", "Das Arbeitsgedächtnis: halten und umstellen", "etwa 4–6 Ziffern"],
              ["**Felder-Reihenfolge**", "Das visuelle Gedächtnis für Orte und ihre Reihenfolge", "etwa 5–7 Felder"],
            ],
          },
        ],
      },
      {
        id: "ablauf",
        h2: "So läuft der Gedächtnistest ab",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Modus wählen", text: "Zahlen, Zahlen rückwärts oder Raster – dann auf „Start“ klicken." },
              { title: "Zuschauen", text: "Die Ziffern erscheinen einzeln; auf dem Raster leuchten die Felder nacheinander auf." },
              { title: "Wiederholen", text: "Geben Sie die Ziffern ein (im Rückwärtsmodus in umgekehrter Reihenfolge) oder tippen Sie die Felder in derselben Reihenfolge an." },
              { title: "Länger", text: "Jede richtige Antwort fügt ein Element hinzu. Ein Fehler? Dann gibt es einen zweiten Versuch mit derselben Länge." },
              { title: "Ihre Spanne", text: "Zwei Fehler in Folge beenden den Test. Das Ergebnis ist die längste richtig wiederholte Folge." },
            ],
          },
        ],
      },
      {
        id: "ergebnis",
        h2: "Was Ihr Ergebnis bedeutet",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millers klassische Schätzung für Ziffern vorwärts" },
              { value: "3–5", label: "Einheiten gleichzeitig – nach späteren Studien" },
              { value: "5–6", label: "Blöcke im Corsi-Test bei gesunden Erwachsenen" },
            ],
          },
          {
            t: "p",
            text: "Jahrzehntelang galt George Millers „sieben plus/minus zwei“ als Richtwert, und die meisten Erwachsenen wiederholen tatsächlich 6–8 Ziffern vorwärts. Spätere Studien zeigten, dass die eigentliche Grenze eher bei **3–5 Einheiten** liegt – auf sieben kommen wir, weil wir die Ziffern innerlich aufsagen und bündeln: 4-7-1-9 klingt wie „siebenundvierzig, neunzehn“.",
          },
          {
            t: "p",
            text: "Die Rückwärtsspanne ist meist ein bis drei Elemente kürzer: Das Umstellen kostet Kapazität. Die visuelle Spanne auf dem Raster liegt etwas unter der Zahlenspanne.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online streuen die Ergebnisse stärker als im Labor: Ablenkung, Bildschirmgröße und Tippen auf der Tastatur spielen hinein. Am nützlichsten sind Ihre eigenen Muster – etwa, ob es morgens oder nach gutem Schlaf besser klappt.",
          },
        ],
      },
      {
        id: "tipps",
        h2: "So merken Sie sich lange Folgen",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Bündeln", text: "Fassen Sie die Ziffern zu Paaren oder Dreiergruppen zusammen, sobald sie erscheinen. Aus sechs Ziffern werden drei zweistellige Zahlen." },
              { title: "Innerlich aufsagen", text: "Rhythmisches Wiederholen im Kopf hält die Folge bis zur Antwort frisch." },
              { title: "Auf dem Raster eine Form sehen", text: "Folgen Sie statt einzelner Felder dem Weg, den sie zeichnen: Linie, Zickzack, Ecke." },
              { title: "Rückwärts gleich umbauen", text: "Setzen Sie jede neue Ziffer vor die schon gemerkten – am Ende steht die umgekehrte Reihenfolge fertig da." },
            ],
          },
        ],
      },
      {
        id: "trainieren",
        h2: "Kann man die Merkspanne trainieren?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "Ziffern: Spanne eines Studenten nach über 200 Stunden Training" },
              { value: "≈ 6", label: "Buchstaben: Seine Spanne für Buchstaben blieb gleich" },
            ],
          },
          {
            t: "p",
            text: "In einer bekannten Studie verwandelte ein Student Zifferngruppen in ihm vertraute Laufzeiten. Seine Spanne für Ziffern schoss in die Höhe, für Buchstaben blieb sie gleich. Dasselbe Bild zeigt sich immer wieder in Studien zum Gehirntraining: Die Verbesserungen sind echt, **betreffen aber vor allem das, was trainiert wurde**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Es gibt einen Test für das fotografische Gedächtnis.",
                fact: "Überzeugende Daten für ein echtes fotografisches Gedächtnis bei Erwachsenen gibt es kaum. Menschen mit herausragendem Gedächtnis nutzen fast immer geübte Techniken.",
              },
            ],
          },
          {
            t: "p",
            text: "Für die Aufmerksamkeit probieren Sie die [Schulte-Tabelle](/gehirntests/schulte-tabelle), wie gut Sie Ablenkung widerstehen, zeigt der [Stroop-Test](/gehirntests/stroop-test). Was dem Gedächtnis wirklich hilft, erklärt der Artikel [Gedächtnis verbessern](/ratgeber/gedaechtnis-verbessern).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Welches Ergebnis im Gedächtnistest ist gut?",
        a: "Die meisten Erwachsenen wiederholen 6–8 Ziffern vorwärts und 4–6 rückwärts. Auf dem Raster sind es meist 5–7 Felder. Das Ergebnis hängt von Schlaf, Stress und Aufmerksamkeit ab – machen Sie den Test mehrmals und achten Sie auf Ihr übliches Niveau, nicht auf einen einzelnen Versuch.",
      },
      {
        q: "Was ist der Unterschied zwischen Kurzzeit- und Arbeitsgedächtnis?",
        a: "Das Kurzzeitgedächtnis hält Informationen für einige Sekunden – wie eine gerade gehörte Telefonnummer. Das Arbeitsgedächtnis erlaubt außerdem, damit zu arbeiten: umstellen, verknüpfen, rechnen. Ziffern vorwärts wiederholen ist Kurzzeitgedächtnis, rückwärts ist Arbeitsgedächtnis.",
      },
      {
        q: "Gibt es einen Test für das fotografische Gedächtnis?",
        a: "Im Grunde nein: Belege für ein echtes fotografisches Gedächtnis bei Erwachsenen gibt es kaum. Lebhaftes, bildhaftes Erinnern (eidetisches Gedächtnis) ist bei einer kleinen Zahl von Kindern beschrieben, bei Erwachsenen kommt es praktisch nicht vor. Menschen mit herausragendem Gedächtnis stützen sich auf geübte Techniken, nicht auf eine „Kamera im Kopf“.",
      },
      {
        q: "Kann man die Merkspanne vergrößern?",
        a: "Mit Übung und Strategie ja, aber vor allem für das trainierte Material. In einer bekannten Studie steigerte ein Student in über 200 Stunden seine Zahlenspanne von etwa 7 auf 80, indem er die Ziffern zu vertrauten Laufzeiten bündelte – sein Gedächtnis für Buchstaben blieb bei den üblichen 6.",
      },
      {
        q: "Kann der Test Gedächtnisprobleme zeigen?",
        a: "Nein. Das ist eine kurze Übung aus Neugier und zum Üben, kein medizinischer Test, und ein schwaches Ergebnis an einem Tag bedeutet fast nichts. Wenn Sie sich um Veränderungen des Gedächtnisses bei sich oder Angehörigen sorgen, wenden Sie sich an eine Ärztin oder einen Arzt – dort gibt es geprüfte Verfahren.",
      },
      {
        q: "Warum klappt es mit Ziffern besser als mit dem Raster?",
        a: "Ziffern lassen sich leicht innerlich aufsagen und wiederholen. Orte auf einem Raster sind schwer in Worte zu fassen und hängen stärker vom visuell-räumlichen Gedächtnis ab. Vielen liegt das eine deutlich besser als das andere.",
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
      title: "Trainieren Sie Ihr Gedächtnis ein paar Minuten am Tag",
      body: "Brainura hat Gedächtnisspiele – „Kartenpaare“ und „Gedächtnismatrix“ –, die mit Ihnen wachsen, und 24 weitere kurze Spiele für Aufmerksamkeit, Tempo und Logik. Ohne Werbung.",
    },
    updated: U,
  },

  // ───────────────────────── Lesegeschwindigkeit testen ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "lesegeschwindigkeit-testen",
    name: "Lesegeschwindigkeit testen",
    blurb: "Lesen Sie einen kurzen Text, beantworten Sie drei Fragen und erfahren Sie Ihre Lesegeschwindigkeit.",
    title: "Lesegeschwindigkeit testen: Wörter pro Minute online",
    description:
      "Kostenloser Lesetest: kurzen Text lesen, drei Fragen beantworten und die eigene Lesegeschwindigkeit in Wörtern pro Minute samt Verständnis erfahren.",
    h1: "Lesegeschwindigkeit testen",
    lead:
      "Testen Sie Ihre Lesegeschwindigkeit in etwa zwei Minuten: Text wählen, im gewohnten Tempo lesen und drei kurze Fragen beantworten. Sie erfahren, wie viele Wörter pro Minute Sie lesen und wie gut Sie den Text verstanden haben.",
    sections: [
      {
        id: "ablauf",
        h2: "Lesegeschwindigkeit testen: So läuft der Lesetest ab",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Text wählen", text: "Drei kurze Sachtexte auf Deutsch." },
              { title: "Lesen starten", text: "Der Text erscheint, ein unsichtbarer Timer läuft." },
              { title: "Lesen wie immer", text: "In Ihrem Tempo, so als wollten Sie den Inhalt später jemandem erzählen." },
              { title: "Fertig", text: "Der Text verschwindet, drei Fragen erscheinen." },
              { title: "Antworten", text: "Ohne in den Text zu schauen. Sie erhalten Ihr Tempo in Wörtern pro Minute und eine Einschätzung des Verständnisses." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Die Fragen sind ohne Fallen: Sie prüfen das Wesentliche. Liegen Sie bei zwei oder mehr daneben oder lesen Sie schneller als 700 Wörter pro Minute, zeigt das Ergebnis das an – Ihr Rekord wird dann nicht aktualisiert.",
          },
        ],
      },
      {
        id: "vergleich",
        h2: "Lesegeschwindigkeit von Erwachsenen: der Vergleich",
        blocks: [
          {
            t: "bars",
            title: "Lautes Lesen, Erwachsene 18–35 Jahre (IReST-Studie)",
            unit: "Wörter/Min.",
            items: [
              { label: "Deutsch", value: 179, highlight: true },
              { label: "Niederländisch", value: 202 },
              { label: "Französisch", value: 195 },
              { label: "Englisch", value: 228 },
            ],
            note: "Quelle: Trauzettel-Klosinski & Dietz (2012), standardisierte IReST-Texte, je 25 Muttersprachler pro Sprache.",
          },
          {
            t: "p",
            text: "Für Deutsch gibt es eine eigene, gut belegte Norm: In der IReST-Studie lasen Erwachsene von 18 bis 35 Jahren deutsche Texte laut mit durchschnittlich **179 Wörtern pro Minute**. Deutsche Wörter sind im Schnitt länger als englische – deshalb liegt der Wert unter den 228 Wörtern im Englischen, ohne dass Deutschsprachige langsamer denken. Leise lesen die meisten schneller.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Nicht mit Schulnormen verwechseln",
            text: "Lesetests in der Schule (so und so viele Wörter pro Minute in der 4. Klasse) beziehen sich auf Kinder und lautes Vorlesen im Unterricht. Dieser Test ist für Erwachsene.",
          },
        ],
      },
      {
        id: "verstaendnis",
        h2: "Tempo und Verständnis gehören zusammen",
        blocks: [
          {
            t: "p",
            text: "Lesen ist mehr als Augenbewegung. Sie erkennen jedes Wort, bauen es in den Satz ein und verknüpfen es mit dem Vorherigen. Gehen Sie über Ihr bequemes Tempo hinaus, laufen die Augen weiter, das Verständnis bleibt zurück. Eine große Übersichtsarbeit kam zu dem Schluss, dass es hier einen **Zielkonflikt** gibt: Viel schneller lesen heißt fast immer, weniger verstehen.",
          },
          {
            t: "table",
            head: ["Ergebnis", "Was es zeigt"],
            rows: [
              ["200 Wörter/Min., 3 von 3", "Ein gutes, normales Tempo"],
              ["600 Wörter/Min., 1 von 3", "Überfliegen, kein Lesen"],
              ["130 Wörter/Min., 3 von 3", "Gründliches Lesen: völlig normal, das Tempo kommt mit Übung"],
            ],
          },
        ],
      },
      {
        id: "schneller-lesen",
        h2: "Schneller lesen, ohne den Inhalt zu verlieren",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Mehr lesen", text: "Der wichtigste Hebel auf lange Sicht. Schnelle Leser erkennen die meisten Wörter sofort, weil sie sie schon oft gesehen haben." },
              { title: "Wissen erweitern", text: "Je mehr Sie über ein Thema wissen, desto weniger Neues steht im Text und desto schneller lesen Sie." },
              { title: "Tempo nach Ziel wählen", text: "Überfliegen, um einen Fakt zu finden; langsamer werden, wo Sie etwas verstehen müssen. Beides ist normal." },
              { title: "Ablenkungen ausschalten", text: "Eine Zeile nach einer Ablenkung erneut zu lesen kostet mehr, als jede Augentechnik einspart." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Wer die innere Stimme abschaltet, liest um ein Vielfaches schneller.",
                fact: "Studien zu Augenbewegungen stützen diesen Trick kaum, und das innere Mitsprechen scheint dem Verständnis eher zu helfen.",
              },
            ],
          },
          {
            t: "p",
            text: "Mehr zu den Techniken lesen Sie im Artikel [schneller lesen lernen](/ratgeber/schneller-lesen-lernen), zu den Normen im Artikel [durchschnittliche Lesegeschwindigkeit](/ratgeber/durchschnittliche-lesegeschwindigkeit). Für eine Herausforderung probieren Sie [Spiegelschrift lesen](/gehirnjogging/spiegelschrift-lesen): gespiegelter Text mit Verständnisfragen.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Welche Lesegeschwindigkeit ist normal?",
        a: "Laut der IReST-Studie lesen Erwachsene von 18 bis 35 Jahren deutsche Texte laut mit durchschnittlich 179 Wörtern pro Minute; leise meist schneller. Eine gute Lesegeschwindigkeit ist die, bei der Sie das Gelesene noch verstehen und behalten.",
      },
      {
        q: "Wie werden die Wörter pro Minute berechnet?",
        a: "Die Zahl der Wörter im Text wird durch die Lesezeit in Minuten geteilt. Ein Text mit 150 Wörtern, gelesen in 50 Sekunden: 150 ÷ 0,83 ≈ 180 Wörter pro Minute.",
      },
      {
        q: "Wozu sind die Fragen im Test da?",
        a: "Das reine Tempo lässt sich leicht „schönen“, indem man den Text überfliegt. Die drei Fragen prüfen, ob Sie ihn wirklich gelesen haben. Die Bestleistung wird nur gespeichert, wenn Sie mindestens zwei richtig beantworten und in einem realistischen Tempo lesen.",
      },
      {
        q: "Kann man 1000 Wörter pro Minute lesen?",
        a: "Nicht mit vollem Verständnis eines normalen Textes. Studien zeigen: Ab einem gewissen Tempo sinkt das Verständnis, und sehr schnelles „Lesen“ ist in Wahrheit Überfliegen. Überfliegen ist nützlich – aber eine andere Fähigkeit.",
      },
      {
        q: "Liest man am Bildschirm langsamer als auf Papier?",
        a: "Beim Tempo ist der Unterschied meist klein. Häufiger findet man einen leichten Vorteil von Papier beim Verständnis – besonders bei längeren Sachtexten und unter Zeitdruck.",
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
      title: "Lesespiele, die Sie in Form halten",
      body: "Brainura hat vier Lesespiele – von „Verdeckter Text“ bis „Spiegelschrift lesen“ – mit Verständnisfragen, dazu 22 weitere kurze Spiele für Gedächtnis, Aufmerksamkeit und Logik. Ohne Werbung.",
    },
    updated: U,
  },
];
