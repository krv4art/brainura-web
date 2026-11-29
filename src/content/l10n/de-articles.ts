// Deutsche Artikel (29.11.2026): „Schneller lesen lernen“, „Gedächtnis verbessern“, „Durchschnittliche
// Lesegeschwindigkeit“. Kerne — docs/growth/seo/pages/learn/<key>.de.md. Prinzip: die Antwort in den ersten
// zwei Sätzen des Leads und im Block „Das Wichtigste in Kürze“, danach Stufen der Tiefe. Fakten und Quellen wie EN/RU/UK.
// 🔒 Lesenorm: Deutsch hat in IReST eine eigene Norm — 179 Wörter/Min. laut, 18–35 Jahre.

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

export const DE_ARTICLES: Article[] = [
  // ───────────────────────────── Schneller lesen lernen ─────────────────────────────
  {
    key: "speed-reading",
    slug: "schneller-lesen-lernen",
    name: "Schneller lesen lernen",
    blurb: "Funktioniert Speed Reading, was sagt die Forschung – und wie liest man wirklich schneller?",
    title: "Schneller lesen lernen: Funktioniert Speed Reading?",
    description:
      "Schneller lesen lernen: Was die Forschung zu Speed Reading sagt und wie Sie schneller lesen, ohne weniger zu verstehen. Mit Tabelle der Techniken.",
    h1: "Schneller lesen lernen: Was Speed Reading wirklich bringt",
    cluster: "schneller lesen lernen · Speed Reading · Schnelllesen · Lesetechnik",
    lead:
      "Schneller lesen lernen geht nur begrenzt: Mit Übung lesen Sie etwas schneller, um ein Vielfaches schneller aber nur auf Kosten des Verständnisses. Hier kurz, warum das so ist, welche Speed-Reading-Techniken Forschende geprüft haben und was beim schnelleren Lesen wirklich hilft.",
    takeaways: [
      "Die Augen gleiten nicht über die Zeile, sie **springen und halten an**; gelesen wird in den Pausen, die jeweils etwa eine Viertelsekunde dauern.",
      "Scharf sehen Sie nur ein kleines Fenster – etwa **14–15 Buchstaben** rechts vom Blickpunkt. Keine Übung vergrößert es spürbar.",
      "Bei einem Tempo weit über dem normalen **sinkt das Verständnis**: Das ist die wichtigste Erkenntnis einer großen Übersichtsarbeit von 2016.",
      "Was wirklich hilft, ist unspektakulär: mehr lesen, Wortschatz und Fachwissen erweitern, bewusst überfliegen, Ablenkungen ausschalten.",
    ],
    sections: [
      {
        id: "wie-lesen-funktioniert",
        h2: "Wie Lesen tatsächlich funktioniert",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "dauert eine normale Blickpause – genau dann lesen Sie" },
              { value: "7–9", label: "Buchstaben lang ist ein typischer Augensprung im Englischen" },
              { value: "14–15", label: "Buchstaben rechts erkennt das Auge scharf" },
            ],
          },
          {
            t: "p",
            text: "Die Augen bewegen sich in schnellen Sprüngen über die Zeile – **Sakkaden** – und halten in **Fixationen** an. Während eines Sprungs nehmen wir fast nichts wahr; gelesen wird in den Pausen. Ein geübter Leser macht mehrere Fixationen pro Sekunde.",
          },
          {
            t: "figure",
            id: "sakkaden-und-fixationen",
            alt: "Schema der Augenbewegungen entlang einer Zeile: Fixationen als Punkte, Sakkaden als Pfeile, eine Regression zurück",
            caption: "Fixationen (Punkte) und Sakkaden (Pfeile) auf einer Textzeile. Ab und zu springt der Blick zurück – das ist eine Regression.",
            brief: "Схема 16:9: строка немецкого текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-немецки: Fixation, Sakkade, Regression.",
          },
          {
            t: "p",
            text: "Bei jeder Fixation ist nur ein kleiner Bereich scharf: etwa 14–15 Buchstaben rechts vom Blickpunkt und einige links davon. Weiter außen sind die Wörter zu verschwommen, um sie zu erkennen. Genau diese Grenze des Auges ist der Hauptgrund, warum die großen Versprechen des Speed Reading an eine Wand stoßen.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Etwa 10–15 % der Augenbewegungen beim Lesen gehen **zurück**. Diese Regressionen entstehen meist, wenn etwas nicht verstanden wurde. Sie gehören zur Arbeit des Verstehens und sind keine schlechte Angewohnheit, die man loswerden müsste.",
          },
        ],
      },
      {
        id: "techniken",
        h2: "Speed-Reading-Techniken und was die Forschung dazu sagt",
        blocks: [
          {
            t: "p",
            text: "2016 hat eine Gruppe führender Leseforscher die Versprechen von Speed Reading – auf Deutsch auch Schnelllesen – und entsprechenden Kursen gründlich geprüft. So schnitten die populären Techniken ab.",
          },
          {
            t: "table",
            head: ["Technik", "Was versprochen wird", "Was die Forschung zeigt"],
            rows: [
              ["**Lesen mit Finger oder Zeiger**", "Die Augen gehen ohne Stocken voran", "Hilft, Tempo und Aufmerksamkeit zu halten. Keine Belege, dass man so ein Vielfaches schneller bei vollem Verständnis liest."],
              ["**Ganze Zeile auf einmal lesen**", "Das periphere Sehen nutzen und mehr erfassen", "Das scharfe Fenster umfasst etwa 15 Buchstaben. Wörter außerhalb lassen sich nicht erkennen – sie „sehen“ heißt noch nicht, sie zu lesen."],
              ["**Innere Stimme abschalten**", "Inneres Mitsprechen bremst", "Inneres Sprechen scheint dem Verständnis zu helfen, vor allem bei schwierigen Texten."],
              ["**Apps „Wort für Wort“** (RSVP)", "Keine überflüssigen Augenbewegungen", "Sie nehmen die Möglichkeit, zurückzuspringen, und das Verständnis schwieriger Texte sinkt."],
              ["**Überfliegen**", "Nur das Wichtigste lesen", "Eine legitime Strategie, solange Ihnen klar ist, dass Sie Details gegen Tempo tauschen."],
            ],
          },
          {
            t: "compare",
            good: { title: "Hält der Prüfung stand", items: ["Überfliegen, wenn Sie nur den Kern brauchen", "Ein Zeiger, um die Aufmerksamkeit auf der Seite zu halten", "Überschriften vorab durchsehen"] },
            bad: { title: "Hält der Prüfung nicht stand", items: ["Dreimal so schnell bei gleichem Verständnis", "Training, die ganze Seite auf einmal zu „sehen“", "Die innere Stimme abschalten"] },
          },
        ],
      },
      {
        id: "was-hilft",
        h2: "Schneller lesen lernen: Was wirklich hilft",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Mehr und Verschiedenes lesen", text: "Geübte Leser sind vor allem deshalb schnell, weil sie Wörter sofort erkennen. Das kommt davon, sie schon oft gesehen zu haben." },
              { title: "Wortschatz erweitern", text: "Jedes unbekannte Wort ist ein kleiner Halt. Weniger Halte – schnelleres Lesen." },
              { title: "Wissen zum Thema aufbauen", text: "Vertraute Themen liest man schneller und versteht sie besser: Es gibt weniger Neues zu verarbeiten." },
              { title: "Vor dem Lesen durchsehen", text: "Werfen Sie einen Blick auf Überschriften, den ersten Absatz und das Fazit. Wer weiß, wohin der Text geht, liest leichter." },
              { title: "Bewusst überfliegen", text: "Für viele Alltagstexte ist Überfliegen genau richtig. Wichtig ist, ehrlich zu wissen, dass Sie überfliegen." },
              { title: "Ablenkungen ausschalten", text: "Erneut lesen, weil die Aufmerksamkeit weg war, kostet mehr als jede Augentechnik einspart." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Vergleichen Sie „vorher“ und „nachher“ nach Tempo **und** Verständnis zusammen: Nehmen Sie einen gleich schweren Text, stoppen Sie die Zeit, rechnen Sie die Wörter pro Minute aus und fassen Sie das Gelesene zusammen. Wiederholen Sie das nach einem Monat regelmäßigen Lesens.",
          },
        ],
      },
      {
        id: "schulte-tabellen",
        h2: "Schulte-Tabellen und andere Trainer",
        blocks: [
          {
            t: "p",
            text: "Schulte-Tabellen und ähnliche Online-Trainer gehören zu vielen Speed-Reading-Kursen. Sie sind ein angenehmes, messbares Aufwärmen für die Aufmerksamkeit, und in der Tabelle werden Sie tatsächlich schneller. Die Daten zeigen aber nicht, dass das Lesen bei vollem Verständnis dadurch schneller wird. Üben Sie also um der Übung willen.",
          },
          {
            t: "cta",
            href: "/gehirntests/schulte-tabelle",
            title: "Schulte-Tabelle online",
            text: "Finden Sie die Zahlen von 1 bis 25 so schnell wie möglich der Reihe nach. Tabellen von 3×3 bis 7×7.",
            button: "Spielen",
          },
        ],
      },
      {
        id: "mythen",
        h2: "Mythos oder Fakt",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Mit Speed Reading liest man 1000 Wörter pro Minute und versteht genauso viel.", fact: "Das Verständnis sinkt, wenn das Tempo weit über dem normalen liegt. Bei sehr hohem Tempo ist es Überfliegen." },
              { myth: "Zu einer Zeile zurückzuspringen ist eine schlechte Angewohnheit.", fact: "Regressionen sind ein normaler Teil des Lesens: Sie helfen, Missverständnisse zu korrigieren." },
              { myth: "Apps, die Wörter einzeln zeigen, sind der schnellste Weg zu besserem Lesen.", fact: "Sie nehmen die Möglichkeit, zurückzuspringen, und schwierige Texte werden schlechter verstanden." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Was ist Speed Reading?", a: "Eine Sammlung von Techniken, die versprechen, das Lesetempo deutlich zu steigern: Zeiger, ganze Zeilen erfassen, Verzicht auf inneres Mitsprechen, Wörter einzeln anzeigen. Kurse versprechen ein Vielfaches des Tempos." },
      { q: "Funktioniert Speed Reading?", a: "Mit Übung etwas schneller zu lesen ist möglich. Ein Vielfaches des normalen Tempos bei gleichem Verständnis gelingt aber nicht: Studien zeigen, dass Menschen bei sehr hohem Tempo den Text nur überfliegen." },
      { q: "Ist Schnelllesen dasselbe wie Speed Reading?", a: "Ja, das sind zwei Namen für dasselbe. „Speed Reading“ ist im Deutschen verbreitet, „Schnelllesen“ oder „Schnell-Lesen“ ist die deutsche Bezeichnung." },
      { q: "Welche Speed-Reading-Techniken gibt es?", a: "Zeiger, Überfliegen und Erfassen ganzer Zeilen, Unterdrücken der inneren Stimme, Wort-für-Wort-Anzeige (RSVP) und Vorab-Durchsehen. Davon sind nur bewusste Aufmerksamkeitslenkung und Überfliegen, wenn nur der Kern zählt, wirklich tragfähig." },
      { q: "Soll ich auf inneres Mitsprechen verzichten?", a: "Studien zeigen, dass die innere Stimme beim Verstehen hilft, besonders bei schwierigen Texten. Wer sie unterdrückt, bezahlt meist mit Verständnis." },
      { q: "Welches Ergebnis ist realistisch?", a: "Bequem im oberen Teil des normalen Bereichs zu lesen, bei vollem Verständnis. Regelmäßiges Lesen und ein großer Wortschatz bringen die meisten Menschen mit der Zeit dorthin." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/gehirntests/schulte-tabelle", title: "Schulte-Tabelle online", body: "Das Konzentrationstraining, das Speed-Reading-Kurse lieben." },
      { href: "/gehirntests/lesegeschwindigkeit-testen", title: "Lesegeschwindigkeit testen", body: "Wie viele Wörter pro Minute Sie lesen – mit Verständnisprüfung." },
      { href: "/ratgeber/gedaechtnis-verbessern", title: "Gedächtnis verbessern", body: "Was wirkt und was nicht – nach der Forschung." },
    ],
    published: "2026-11-29",
  },

  // ───────────────────────────── Gedächtnis verbessern ─────────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "gedaechtnis-verbessern",
    name: "Gedächtnis verbessern",
    blurb: "Was die Forschung bestätigt, ob Gehirnjogging hilft und welche Gewohnheiten besser wirken.",
    title: "Gedächtnis verbessern: Was wirklich hilft und was nicht",
    description:
      "Gedächtnis verbessern: Was die Forschung bestätigt – Schlaf, Selbsttests, verteiltes Wiederholen, Bewegung. Und ob Gehirnjogging dem Gedächtnis hilft.",
    h1: "Gedächtnis verbessern: Was wirkt und was nicht",
    cluster: "Gedächtnis verbessern · Gedächtnis trainieren · Gedächtnistraining Übungen",
    lead:
      "Das Gedächtnis verbessern am besten Schlaf, Selbsttests statt erneutem Lesen, verteiltes Wiederholen und regelmäßige Bewegung. Gehirnjogging macht Sie besser im Spiel selbst, auf das Gedächtnis im Alltag wirkt es nur schwach.",
    takeaways: [
      "**Schlaf** festigt Erinnerungen; Schlafmangel verschlechtert Aufmerksamkeit und Lernen zuverlässig.",
      "**Selbsttests** (abrufen statt nochmals lesen) bringen mehr fürs Gedächtnis als erneutes Lesen.",
      "**Verteiltes Wiederholen** über mehrere Tage schlägt Pauken in einem Rutsch.",
      "**Ausdauerbewegung** hängt bei älteren Menschen mit einem besseren Gedächtnis zusammen.",
      "**Gehirnjogging** verbessert zuverlässig das Ergebnis im Spiel, wirkt aber kaum auf das Gedächtnis im Alltag – drei große Quellen sind sich einig.",
    ],
    sections: [
      {
        id: "was-wirkt",
        h2: "Gedächtnis verbessern: Was belegt ist",
        blocks: [
          {
            t: "table",
            head: ["Gewohnheit", "Warum sie hilft", "So fangen Sie an"],
            rows: [
              ["**Schlaf**", "Die Festigung von Erinnerungen geschieht zu einem großen Teil im Schlaf; Schlafmangel verschlechtert Aufmerksamkeit und Lernen", "Zur gleichen Zeit ins Bett, besonders vor Tagen, an denen Sie lernen müssen"],
              ["**Selbsttest**", "Informationen abzurufen nützt dem Gedächtnis mehr als erneutes Lesen", "Nach dem Lesen das Buch zuklappen und aufschreiben, was hängen geblieben ist"],
              ["**Verteiltes Wiederholen**", "Über mehrere Tage zu wiederholen wirkt besser als Pauken in einer Sitzung", "Den Stoff nach einem Tag, nach einigen Tagen und nach einer Woche wiederholen"],
              ["**Bewegung**", "Ausdauerbewegung hängt bei älteren Menschen mit besserem Gedächtnis und größerem Hippocampus zusammen", "Zügiges Gehen an den meisten Tagen der Woche"],
            ],
          },
          {
            t: "p",
            text: "Auch soziale Kontakte und das Erlernen wirklich neuer Fähigkeiten – einer Sprache, eines Instruments – hängen über die Jahre mit besserer kognitiver Gesundheit zusammen.",
          },
        ],
      },
      {
        id: "spiele",
        h2: "Gehirnjogging fürs Gedächtnis: Hilft es?",
        blocks: [
          { t: "p", text: "Forschende unterscheiden zwei Arten von Verbesserung. Der Unterschied zwischen ihnen ist die ganze Geschichte des Gehirntrainings." },
          {
            t: "compare",
            good: { title: "Naher Transfer: zuverlässig", items: ["Ein höheres Ergebnis im trainierten Spiel", "Bessere Ergebnisse bei sehr ähnlichen Aufgaben", "Sichtbar nach Tagen oder Wochen"] },
            bad: { title: "Weiter Transfer: kaum Daten", items: ["Sich Namen und Termine merken", "Einem langen Gespräch folgen", "Intelligenz und Alltag insgesamt"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "Erwachsene trainierten 6 Wochen online (2010)" },
              { value: "2.832", label: "ältere Menschen wurden 10 Jahre begleitet (ACTIVE)" },
              { value: "2016", label: "große Übersicht der Daten zum Gehirntraining" },
            ],
          },
          {
            t: "table",
            head: ["Studie", "Was gemacht wurde", "Was herauskam"],
            rows: [
              ["**Owen u. a., 2010** (Nature)", "11.430 Erwachsene trainierten sechs Wochen online Gedächtnis, logisches Denken und Aufmerksamkeit", "Fortschritte in den trainierten Aufgaben; in nicht trainierten Tests kaum Verbesserung, selbst in ähnlichen"],
              ["**ACTIVE**, 10 Jahre Beobachtung (2014)", "2.832 Menschen über 65 erhielten Training für Gedächtnis, logisches Denken oder Verarbeitungsgeschwindigkeit", "Der Gewinn bei logischem Denken und Tempo hielt an; in der Gedächtnisgruppe verschwand er. Alle Gruppen berichteten über weniger Schwierigkeiten im Alltag (Selbstauskunft)"],
              ["**Simons u. a., 2016** (Übersicht)", "Psychologen prüften die Studien, auf die sich Anbieter von Gehirntraining berufen", "Viele Daten zu Fortschritten in trainierten Aufgaben, weniger in verwandten, kaum welche bei Alltagsfähigkeiten"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016 hat außerdem die US-Handelsbehörde FTC mit einem Anbieter von Gehirntraining einen Vergleich wegen Werbeversprechen geschlossen, die sie als unbelegt einstufte. Große Versprechen zu Gedächtnis, Noten oder dem Aufhalten des Alterns sind ein Grund zur Skepsis.",
          },
        ],
      },
      {
        id: "uebungen",
        h2: "Gedächtnistraining: Übungen für fünf Minuten am Tag",
        blocks: [
          { t: "p", text: "Gedächtnis trainieren in fünf Minuten am Tag: Verbinden Sie Gehirnjogging mit dem, was durch Daten gestützt ist. Ein einfacher Tagesplan." },
          {
            t: "steps",
            items: [
              { title: "Aufwärmen mit einem Spiel (2 Min.)", text: "Wählen Sie, was Ihnen Spaß macht: ein Rätsel, Paare finden oder die Schulte-Tabelle." },
              { title: "Etwas Echtes abrufen (2 Min.)", text: "Schreiben Sie ohne Notizen drei Dinge auf, die Sie gestern gelernt haben. Das ist der Selbsttest." },
              { title: "Wiederholung planen (1 Min.)", text: "Notieren Sie, was Sie in einigen Tagen wiederholen: Dann wirken die Abstände." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Wenn Ihnen Ihr Gedächtnis Sorgen macht",
            text: "Spiele ersetzen keinen Arztbesuch. Wenn Sie sich um Veränderungen des Gedächtnisses bei sich oder einem nahestehenden Menschen sorgen, wenden Sie sich an eine Ärztin oder einen Arzt: Dort gibt es geprüfte Verfahren.",
          },
        ],
      },
      {
        id: "warum-spielen",
        h2: "Wozu dann spielen?",
        blocks: [
          { t: "p", text: "Ein kurzes tägliches Spiel kann für sich eine gute Gewohnheit sein. Wählen Sie es nur aus den richtigen Gründen." },
          {
            t: "ul",
            items: [
              "**Fünf Minuten echte Aufmerksamkeit.** Keine Benachrichtigungen, eine Aufgabe.",
              "**Sichtbarer Fortschritt.** Besser zu werden in dem, was Sie üben, macht Freude – und ist echter Fortschritt in dieser Fähigkeit.",
              "**Ein täglicher Check.** Ergebnisse schwanken mit Schlafmangel, Stress und Tageszeit, und das sagt etwas über Sie.",
              "**Freude.** Ein Rätsel, das Ihnen gefällt, ist besser als ein endloser Feed.",
            ],
          },
          {
            t: "p",
            text: "Brainura ist eine App zum Trainieren und zur Unterhaltung: Wir sagen, dass die Spiele die Aufgaben trainieren, auf denen sie beruhen, und versprechen nicht, etwas zu erkennen, zu behandeln oder zu verhindern.",
          },
        ],
      },
    ],
    faq: [
      { q: "Hilft Gehirnjogging, das Gedächtnis zu verbessern?", a: "Es verbessert zuverlässig Ihr Ergebnis in den Spielen selbst und in sehr ähnlichen Aufgaben. Daten, dass es das Gedächtnis im Alltag verbessert, gibt es kaum." },
      { q: "Was hilft, das Gedächtnis zu verbessern?", a: "Guter Schlaf, Selbsttests statt erneutem Lesen, verteiltes Wiederholen sowie körperliche und soziale Aktivität sind besser belegt als Spiele allein." },
      { q: "Wie kann ich mein Gedächtnis trainieren?", a: "Verbinden Sie mehrere Gewohnheiten: regelmäßigen Schlaf, tägliches Abrufen des Gelernten ohne Hilfen, Wiederholen nach einigen Tagen und Gehen oder andere Ausdauerbewegung. Die Wirkung sammelt sich über Wochen." },
      { q: "Wie trainiere ich mein visuelles Gedächtnis?", a: "Das Training einer bestimmten Aufgabe, etwa Paare finden oder sich die Lage von Gegenständen merken, verbessert genau diese Aufgabe. Damit der Alltag profitiert, kommen bewusste Techniken dazu: das Gesehene in Worte fassen und sich ein Bild vorstellen." },
      { q: "Wie lange sollte man täglich Gehirnjogging machen?", a: "Ein paar Minuten genügen. Kurze, regelmäßige Einheiten lassen sich leichter durchhalten, lange Sitzungen bringen eher Müdigkeit als Nutzen." },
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
      { href: "/gehirntests/gedaechtnistest", title: "Gedächtnistest online", body: "Die Spanne von Kurzzeit- und Arbeitsgedächtnis in zwei Minuten." },
      { href: "/ratgeber/schneller-lesen-lernen", title: "Schneller lesen lernen", body: "Was Speed Reading wirklich bringt." },
      { href: "/gehirnjogging/2048-spiel", title: "2048 Spiel", body: "Ein ruhiges Rätsel ohne Timer." },
    ],
    published: "2026-11-29",
  },

  // ───────────────────────────── Durchschnittliche Lesegeschwindigkeit ─────────────────────────────
  {
    key: "average-reading-speed",
    slug: "durchschnittliche-lesegeschwindigkeit",
    name: "Durchschnittliche Lesegeschwindigkeit",
    blurb: "Wie viele Wörter pro Minute Erwachsene lesen und wovon das abhängt.",
    title: "Durchschnittliche Lesegeschwindigkeit: Wörter pro Minute",
    description:
      "Durchschnittliche Lesegeschwindigkeit Erwachsener auf Deutsch: was Studien sagen, wie viele Seiten pro Stunde das sind und was von „1000 Wörtern“ zu halten ist.",
    h1: "Durchschnittliche Lesegeschwindigkeit: Wie viele Wörter pro Minute Erwachsene lesen",
    cluster: "durchschnittliche Lesegeschwindigkeit · Lesegeschwindigkeit Erwachsene · Wörter pro Minute",
    lead:
      "Die durchschnittliche Lesegeschwindigkeit Erwachsener beim lauten Lesen auf Deutsch liegt bei **179 Wörtern pro Minute**: So schnell lasen 18- bis 35-Jährige in der internationalen IReST-Studie. Leise lesen die meisten schneller. Hier steht, woher die Zahlen kommen, wie lange gewohnte Texte dauern und was von „1000 Wörtern pro Minute“ zu halten ist.",
    takeaways: [
      "Für Deutsch gibt es eine eigene, sauber gemessene Norm: **179 Wörter pro Minute** laut, Erwachsene von 18 bis 35 Jahren (IReST, 2012).",
      "Im Englischen sind es laut 228 – nicht weil Englischsprachige schneller lesen, sondern weil englische Wörter im Schnitt **kürzer** sind.",
      "Leise liest man schneller. Für Englisch gibt es eine große Übersicht: **238** Wörter pro Minute leise. Zwischen Sprachen lassen sich die Zahlen nicht direkt übertragen.",
      "Viel schneller als die Norm zu lesen heißt überfliegen: Tempo wird mit Verständnis bezahlt.",
      "Ihre eigene Zahl erfahren Sie im Test [Lesegeschwindigkeit testen](/gehirntests/lesegeschwindigkeit-testen), etwa zwei Minuten.",
    ],
    sections: [
      {
        id: "zahlen",
        h2: "Die durchschnittliche Lesegeschwindigkeit in Zahlen",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "179", label: "Wörter pro Minute – Deutsch, laut" },
              { value: "228", label: "Wörter pro Minute – Englisch, laut" },
              { value: "17", label: "Sprachen, gleich gemessen (IReST)" },
              { value: "238", label: "Wörter pro Minute – Englisch, leise (Übersicht 2019)" },
            ],
          },
          {
            t: "p",
            text: "Die Zahlen stammen aus der **IReST-Studie** (Trauzettel-Klosinski und Dietz, 2012): Gleich schwere Sachtexte in 17 Sprachen wurden von Muttersprachlern jeder Sprache laut gelesen. Es ist der sauberste Vergleich von Lesenormen zwischen Sprachen – und die Studie entstand an der Universitäts-Augenklinik Tübingen, Deutsch ist also von Anfang an dabei.",
          },
          {
            t: "bars",
            title: "Lautes Lesen, Erwachsene 18–35 Jahre",
            unit: "Wörter/Min.",
            items: [
              { label: "Deutsch", value: 179, highlight: true },
              { label: "Niederländisch", value: 202 },
              { label: "Französisch", value: 195 },
              { label: "Italienisch", value: 188 },
              { label: "Englisch", value: 228 },
            ],
            note: "Quelle: IReST (2012), Table 2. Der Unterschied zwischen Sprachen liegt großteils an der Wortlänge, nicht am „Tempo“ der Leser.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Warum „laut“?",
            text: "Lautes Lesen lässt sich einfacher und ehrlicher messen: Man hört, dass wirklich jedes Wort gelesen wurde. Leises Lesen ist schneller. Für Englisch gibt es eine Norm von **238 Wörtern pro Minute** leise (Übersicht von Brysbaert, 2019, 190 Studien), für Deutsch keine vergleichbar große Übersicht.",
          },
        ],
      },
      {
        id: "seiten-pro-stunde",
        h2: "Wie viele Seiten pro Stunde das sind",
        blocks: [
          {
            t: "p",
            text: "Wörter pro Minute sind abstrakt. Hier, was sie für gewohnte Texte bedeuten. Eine Seite eines normalen Taschenbuchs hat ungefähr 250–300 Wörter, die Dichte hängt aber stark von der Ausgabe ab.",
          },
          {
            t: "table",
            caption: "Lesezeit bei zwei Geschwindigkeiten",
            head: ["Text", "Wörter", "180 Wörter/Min.", "250 Wörter/Min."],
            rows: [
              ["Buchseite", "≈ 250", "≈ 1 Min. 25 s", "≈ 1 Min."],
              ["Nachrichtenartikel", "≈ 700", "≈ 4 Min.", "≈ 3 Min."],
              ["Lange Magazinreportage", "≈ 4.500", "≈ 25 Min.", "≈ 18 Min."],
              ["Kurzer Roman", "≈ 50.000", "≈ 4 Std. 40 Min.", "≈ 3 Std. 20 Min."],
              ["Dicker Roman", "≈ 120.000", "≈ 11 Std.", "≈ 8 Std."],
            ],
            note: "Einfache Rechnung: Wörter ÷ Wörter pro Minute. Im echten Leben gibt es Pausen, erneutes Lesen und schwierige Stellen.",
          },
          {
            t: "p",
            text: "Im mittleren Tempo kommen Sie auf etwa **40–60 Seiten pro Stunde** eines normalen Buches. Ein schwieriges Fachbuch halbiert das leicht – das ist normal und kein Zeichen für langsames Lesen.",
          },
        ],
      },
      {
        id: "ziel",
        h2: "Die Lesegeschwindigkeit hängt davon ab, warum Sie lesen",
        blocks: [
          { t: "p", text: "Die eine Lesegeschwindigkeit gibt es nicht. Derselbe Mensch liest je nach Aufgabe ganz unterschiedlich. Keiner der Modi ist falsch – es sind verschiedene Werkzeuge." },
          {
            t: "table",
            head: ["Art des Lesens", "Tempo", "Was es bringt"],
            rows: [
              ["**Lernen**: lesen, um zu behalten", "Langsamer als gewohnt", "Details, Zusammenhänge, langes Behalten"],
              ["**Normales Lesen** mit Verständnis", "Ihr gewohntes Tempo", "Volles Verständnis des Textes"],
              ["**Überfliegen**: Überschriften, erste Sätze, Schlüsselwörter", "Viel schneller", "Der Grundgedanke, Details gehen verloren"],
              ["**Suchen** nach einem Fakt oder Namen", "Am schnellsten", "Eine Antwort und kaum mehr"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Entscheiden Sie vorher: Lerne ich, lese ich oder überfliege ich? Eine bewusste Wahl ist der einfachste Weg, weniger Zeit zu brauchen, ohne das Wichtige zu verlieren.",
          },
        ],
      },
      {
        id: "faktoren",
        h2: "Was das Lesen beschleunigt und bremst",
        blocks: [
          {
            t: "ul",
            items: [
              "**Der Text.** Ein vertrautes Thema, häufige Wörter und kurze Sätze lesen sich schnell; Fachtexte, lange Sätze und neue Wörter bremsen jeden.",
              "**Wortschatz und Übung.** Wer viel liest, erkennt mehr Wörter sofort – und flüssiges Lesen beruht genau auf diesem sofortigen Erkennen.",
              "**Wissen zum Thema.** Je mehr Sie wissen, desto weniger Neues steht im Text und desto schneller kommen Sie voran.",
              "**Aufmerksamkeit.** Ein guter Teil des „langsamen Lesens“ ist erneutes Lesen, nachdem die Gedanken abgeschweift sind.",
              "**Sprache.** Deutsche Wörter sind länger als englische – lange Zusammensetzungen wie „Lesegeschwindigkeit“ zählen als ein Wort. Deshalb ergeben sich auf Deutsch bei gleichem Können weniger „Wörter pro Minute“.",
              "**Bildschirm oder Papier.** Beim Tempo ist der Unterschied meist klein, aber das Verständnis langer Sachtexte ist auf Papier oft etwas besser, besonders unter Zeitdruck.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Illustration der Faktoren, die das Lesetempo verändern: Schwierigkeit des Textes, Wortschatz, Aufmerksamkeit",
            caption: "Das Lesetempo verändern vor allem der Text und die Vertrautheit damit – nicht die Augen.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-немецки.",
          },
        ],
      },
      {
        id: "mythen",
        h2: "Mythen über die Lesegeschwindigkeit",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Ein normaler Erwachsener liest 300 Wörter pro Minute und mehr.", fact: "Selbst für Englisch, wo die Wörter kürzer sind, liegt die beste Schätzung für leises Lesen bei etwa 238 Wörtern pro Minute. Laut sind es auf Deutsch 179." },
              { myth: "Mit Training kann jeder 1000 Wörter pro Minute bei vollem Verständnis lesen.", fact: "Die Leseforschung findet einen Zielkonflikt: Weit über dem normalen Tempo sinkt das Verständnis. Sehr hohe Geschwindigkeiten sind Überfliegen." },
              { myth: "Wörter innerlich mitzusprechen ist eine schlechte Angewohnheit.", fact: "Inneres Sprechen scheint dem Verständnis zu helfen, vor allem bei schwierigen Texten. Wer es unterdrückt, bezahlt meist mit Verständnis." },
            ],
          },
          { t: "p", text: "Die Speed-Reading-Techniken einzeln nehmen wir im Artikel [schneller lesen lernen](/ratgeber/schneller-lesen-lernen) auseinander." },
        ],
      },
      {
        id: "messen",
        h2: "So messen Sie Ihre Lesegeschwindigkeit",
        blocks: [
          {
            t: "cta",
            href: "/gehirntests/lesegeschwindigkeit-testen",
            title: "Der schnelle Weg: unser Lesetest",
            text: "Ein kurzer deutscher Text, ein unsichtbarer Timer und drei Fragen – das Tempo zählt nur zusammen mit dem Verständnis.",
            button: "Zum Test",
          },
          { t: "h3", text: "Oder von Hand mit einem beliebigen Buch" },
          {
            t: "steps",
            items: [
              { title: "Normale Prosa nehmen", text: "Eine Seite eines Romans oder Sachbuchs, das Sie noch nicht kennen. Kein Lehrbuch und keine Gedichte." },
              { title: "Wörter zählen", text: "Zählen Sie die Wörter in drei vollen Zeilen, nehmen Sie den Durchschnitt und multiplizieren Sie mit der Zahl der Zeilen pro Seite." },
              { title: "Eine Minute lesen", text: "Stellen Sie einen Timer und lesen Sie im gewohnten Tempo, so als wollten Sie sich den Inhalt merken." },
              { title: "Rechnen", text: "Gelesene Wörter ÷ Minuten = Ihre Wörter pro Minute." },
              { title: "Sich prüfen", text: "Fassen Sie das Gelesene in zwei Sätzen zusammen. Tempo ohne Verständnis ist keine Lesegeschwindigkeit." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Wie viele Wörter pro Minute sollte ein Erwachsener lesen?", a: "„Sollte“ ist das falsche Wort: Normen für Erwachsene beschreiben einen Durchschnitt, keine Pflicht. Laut lesen Erwachsene von 18 bis 35 Jahren deutsche Texte mit durchschnittlich 179 Wörtern pro Minute, leise schneller. Gut ist die Geschwindigkeit, bei der Sie verstehen und behalten, was Sie lesen." },
      { q: "Wie viele Seiten liest man pro Stunde?", a: "Im mittleren Tempo etwa 40–60 Seiten eines normalen Buches, je nach Seitendichte und Schwierigkeit des Textes." },
      { q: "Was ist anders bei Kindern?", a: "Lesetests in der Schule beziehen sich auf Kinder, lautes Lesen und Überprüfung im Unterricht. Sie steigen von Klasse zu Klasse und haben mit Normen für Erwachsene nichts zu tun." },
      { q: "Kann man die Lesegeschwindigkeit steigern?", a: "Mehr lesen, den Wortschatz erweitern und über Vertrautes lesen – all das macht das Lesen schneller und leichter. Techniken, die das Dreifache versprechen, machen aus Lesen meist Überfliegen." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/gehirntests/lesegeschwindigkeit-testen", title: "Lesegeschwindigkeit testen", body: "Ihre Wörter pro Minute mit Verständnisprüfung." },
      { href: "/ratgeber/schneller-lesen-lernen", title: "Schneller lesen lernen", body: "Was Augenbewegungen über schnelles Lesen verraten." },
      { href: "/gehirnjogging/spiegelschrift-lesen", title: "Spiegelschrift lesen", body: "Lesen Sie einen gespiegelten Text und beantworten Sie eine Frage dazu." },
    ],
    published: "2026-11-29",
  },
];
