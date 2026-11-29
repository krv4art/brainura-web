// Deutsche Spieleseiten (29.11.2026, derselbe Satz wie EN/RU/UK). Kerne — docs/growth/seo/pages/games/<key>.de.md.
// Mechanik aus den englischen Seiten (mit dem App-Code abgeglichen). Spielnamen wie in der App
// (lib/models/brain_training/exercise_names/de.dart). Anrede „Sie“.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-11-29";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Der Spielname ist oft der Hauptbegriff: in alt/Bildunterschrift nicht wiederholen, sonst Keyword-Spam auf kurzen Seiten.
  alt: "Screenshot des Spiels in der App Brainura",
  caption: "So sieht das Spiel in der App Brainura aus.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять немецкий интерфейс (capture_web.py --lang de).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-Spiel",
  text: "Premium-Spiele sind im Premium-Abo enthalten.",
};

/** Deutsche Testadressen. */
export const T = {
  memory: "/gehirntests/gedaechtnistest",
  reaction: "/gehirntests/reaktionstest",
  schulte: "/gehirntests/schulte-tabelle",
  stroop: "/gehirntests/stroop-test",
  reading: "/gehirntests/lesegeschwindigkeit-testen",
};

export const DE_GAMES: LocalizedGame[] = [
  // ───────────────────────── Mathe-Kreuzworträtsel ─────────────────────────
  {
    key: "math-cross",
    slug: "mathe-kreuzwortraetsel",
    name: "Mathe-Kreuzworträtsel",
    blurb: "Setzen Sie die Zahlen so ein, dass alle Gleichungen in Zeilen und Spalten aufgehen.",
    page: {
      title: "Mathe-Kreuzworträtsel: Regeln und Lösungstipps",
      description:
        "Mathe-Kreuzworträtsel: Zahlen aus dem Vorrat so einsetzen, dass alle Gleichungen stimmen. Regeln, Rechenreihenfolge, Lösungstricks und Level.",
      h1: "Mathe-Kreuzworträtsel: Regeln und Lösungstricks",
      cluster: "Mathe-Kreuzworträtsel · Zahlenkreuzworträtsel · Rechenrätsel",
      lead:
        "Ein Mathe-Kreuzworträtsel ist ein Kreuzworträtsel aus Gleichungen: Jede Zeile und jede Spalte ist eine Rechnung, und die Zahlen aus dem Vorrat gehören so in die leeren Felder, dass alle Gleichungen aufgehen. Jede Zahl aus dem Vorrat wird genau einmal verwendet.",
      howToPlay: [
        { title: "Das Brett ansehen", text: "Jede Zeile und jede Spalte ist eine Gleichung." },
        { title: "Zahl setzen", text: "Tippen Sie eine Zahl im Vorrat an, dann ein leeres Feld." },
        { title: "Jede Zahl einmal", text: "Tippen Sie auf eine gesetzte Zahl, um sie zurückzunehmen. Eine falsche Zahl springt zurück in den Vorrat." },
        { title: "Von links nach rechts", text: "Gleichungen werden von links nach rechts und von oben nach unten gelesen, ohne Punkt-vor-Strich." },
      ],
      sections: [
        {
          id: "beispiel",
          h2: "Ein durchgerechnetes Beispiel",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zeile: □ + 4 = 9", text: "Es fehlt nur eine Zahl, sie ergibt sich sofort: 9 − 4 = **5**." },
                { title: "Spalte: 5 × □ = 15", text: "Die Fünf steht schon an der Kreuzung, also gehört **3** in das leere Feld." },
                { title: "Vorrat prüfen", text: "Gibt es nur eine Drei im Vorrat, ist das Feld erledigt, und Sie probieren die übrigen Zahlen." },
              ],
            },
            { t: "p", text: "Auf der Website lässt sich das Rätsel nicht spielen: Das Spiel steckt in der App Brainura, hier finden Sie Regeln und Lösungstricks." },
          ],
        },
        {
          id: "was-trainiert",
          h2: "Was dieses Rechenrätsel trainiert",
          blocks: [
            {
              t: "p",
              text: "Wenig Rechnen, viel Abstimmung: Jede Zahl muss zugleich in zwei Gleichungen passen, in der Zeile und in der Spalte. Sie wechseln also ständig zwischen Rechnen und Prüfen und behalten dabei im Kopf, welche Zahlen aus dem Vorrat schon vergeben sind.",
            },
            {
              t: "compare",
              good: { title: "Was es spannend macht", items: ["Nicht nur rechnen, sondern passend auswählen", "Die Kreuzungen der Gleichungen sind Hinweise", "Fehler sieht man sofort: Die Zahl springt zurück"] },
              bad: { title: "Was Sie nicht erwarten sollten", items: ["Schriftliches Rechnen wie in der Schule", "Raten hilft nicht: Der Vorrat ist begrenzt", "Schnelle Siege auf hohen Leveln"] },
            },
          ],
        },
        {
          id: "reihenfolge",
          h2: "Die Regel, die überrascht",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Kein Punkt-vor-Strich",
              text: "Jede Gleichung wird strikt in der Reihenfolge gerechnet, in der sie dasteht: **3 + 4 × 2 = 14**, denn 3 + 4 = 7 und danach 7 × 2 = 14.",
            },
            shot("Mathe-Kreuzworträtsel", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "level",
          h2: "Wie die Level steigen",
          blocks: [
            {
              t: "table",
              head: ["Level", "Rechenarten"],
              rows: [
                ["1–4", "Addition"],
                ["5–12", "+ Subtraktion"],
                ["13–24", "+ Multiplikation"],
                ["ab 25", "+ Division"],
              ],
            },
            { t: "p", text: "Die Bretter wachsen **von 7 auf 14 Gleichungen**: mehr leere Felder, größere Zahlen und längere Rechenketten." },
          ],
        },
        {
          id: "loesen",
          h2: "So lösen Sie ein Zahlenkreuzworträtsel",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mit einem leeren Feld beginnen", text: "Ein Feld in einer Gleichung, in der nur eine Zahl fehlt, lässt sich direkt ausrechnen." },
                { title: "Den Vorrat nutzen", text: "Jede Zahl kommt einmal vor. Passt in ein Feld nur eine Zahl aus dem Vorrat, setzen Sie sie – dann fällt sie für andere Felder weg." },
                { title: "Kreuzungen sind der Schlüssel", text: "Eine Zahl an der Kreuzung zweier Gleichungen muss in Zeile und Spalte passen." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Was ist ein Mathe-Kreuzworträtsel?", a: "Ein Gitter, in dem Zeilen und Spalten statt Wörtern Gleichungen bilden. Die fehlenden Zahlen sind so einzutragen, dass jede Gleichung stimmt." },
        { q: "Wie löse ich ein Mathe-Kreuzworträtsel?", a: "Beginnen Sie mit Gleichungen, in denen nur eine Zahl fehlt, und gleichen Sie dann mit dem Vorrat ab: Jede Zahl wird einmal verwendet. Die Kreuzungen zweier Gleichungen helfen, falsche Kandidaten auszuschließen." },
        { q: "Warum ergibt 3 + 4 × 2 hier 14?", a: "Jede Gleichung auf dem Brett wird strikt von links nach rechts gerechnet, ohne Punkt-vor-Strich: erst 3 + 4 = 7, dann 7 × 2 = 14." },
        { q: "Ist das Mathe-Kreuzworträtsel kostenlos?", a: "Es ist ein Premium-Spiel und im Premium-Abo enthalten." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Zahlen verschmelzen) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-spiel",
    name: "Zahlen verschmelzen",
    blurb: "Schieben Sie Kacheln, verschmelzen Sie gleiche Zahlen und kommen Sie so hoch wie möglich.",
    page: {
      title: "2048 Spiel: Regeln, Strategie und Tipps für den Rekord",
      description:
        "2048 Spiel: wie man spielt, wie Kacheln verschmelzen und die Ecken-Strategie. „Zahlen verschmelzen“ in Brainura – ohne Timer und ohne Werbung.",
      h1: "2048 Spiel: Regeln, Strategie, Rekord",
      cluster: "2048 Spiel · 2048 spielen · 2048 online · 2048 Strategie",
      lead:
        "Im Spiel 2048 schieben Sie alle Kacheln gleichzeitig, gleiche Zahlen verschmelzen zu ihrer Summe, und das Ziel ist eine möglichst große Kachel, bevor das Feld voll ist. Die wichtigste Strategie ist einfach: Halten Sie die größte Kachel in einer Ecke.",
      howToPlay: [
        { title: "Schieben", text: "Mit den Pfeiltasten bewegen Sie alle Kacheln gleichzeitig in eine Richtung." },
        { title: "Verschmelzen", text: "Zwei gleiche Kacheln werden beim Zusammenstoß zu einer mit doppeltem Wert: 2 + 2 = 4, 4 + 4 = 8 und so weiter." },
        { title: "Neue Kachel", text: "Nach jedem Zug erscheint auf einem leeren Feld eine neue kleine Kachel." },
        { title: "Höher hinaus", text: "Das Spiel endet, wenn kein Zug das Feld mehr verändert. Ihr Ergebnis ist die größte Kachel." },
      ],
      sections: [
        {
          id: "punkte",
          h2: "Punkte und Sterne",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "Kachel für ★" },
                { value: "512", label: "Kachel für ★★" },
                { value: "1024", label: "Kachel für ★★★" },
              ],
            },
            {
              t: "p",
              text: "Level gibt es im 2048 Spiel von Brainura nicht: Jede Partie ist dasselbe Rätsel, die Schwierigkeit steckt im Feld selbst. **Es gibt weder Timer noch Zuglimit**, deshalb ist „Zahlen verschmelzen“ das ruhige Spiel unter den übrigen in Brainura. Es belohnt Vorausplanen über mehrere Züge, nicht schnelle Reaktion.",
            },
            shot("Zahlen verschmelzen", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategie",
          h2: "2048 Strategie: So gewinnen Sie",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Eine Ecke wählen", text: "Halten Sie die größte Kachel dort. Die meisten guten Partien bauen auf einer Ecke auf, mit den großen Zahlen entlang einer Kante." },
                { title: "In zwei, drei Richtungen ziehen", text: "Manchmal müssen Sie von der Ecke weg – dann kann eine kleine Kachel den Platz der großen einnehmen." },
                { title: "Die Kante voll halten", text: "Ist die Reihe mit den großen Kacheln immer voll, bringen seitliche Züge die Ordnung nicht durcheinander." },
                { title: "Kleines früh verschmelzen", text: "Verstreute 2er und 4er füllen das Feld schnell und beenden das Spiel." },
              ],
            },
            {
              t: "compare",
              good: { title: "Tun", items: ["Eine absteigende Reihe entlang einer Kante bauen", "Vor jedem Wischen einen Zug vorausdenken", "Kleine Kacheln früh aufräumen"] },
              bad: { title: "Vermeiden", items: ["In alle vier Richtungen wischen", "Die große Kachel aus der Ecke ziehen", "Kleine Kacheln ansammeln"] },
            },
          ],
        },
        {
          id: "beispiel",
          h2: "So funktioniert das Verschmelzen bei 2048: ein Beispielzug",
          blocks: [
            {
              t: "table",
              head: ["Zug", "Reihe auf dem Feld", "Was passiert"],
              rows: [
                ["Start", "2 · 2 · 4 · 8", "Vier Kacheln in einer Reihe"],
                ["Wischen nach links", "4 · 4 · 8 · —", "Zwei 2er wurden zu 4, der Rest rückt nach"],
                ["Nochmals nach links", "8 · 8 · — · —", "Zwei 4er wurden zu 8"],
                ["Nochmals nach links", "16 · — · — · —", "Zwei 8er wurden zu 16"],
              ],
              note: "Pro Zug verschmilzt eine Kachel höchstens einmal, deshalb braucht die Kette drei Züge.",
            },
          ],
        },
        {
          id: "geschichte",
          h2: "Woher das 2048 Spiel kommt",
          blocks: [
            {
              t: "p",
              text: "Spiele mit verschmelzenden Kacheln wurden 2014 sehr populär, nach einem Open-Source-Webspiel, in dem die Kachel 2048 das Ziel ist; inspiriert war es von früheren Handyspielen. Die Regeln lernt man in Sekunden, die Planung erweist sich als überraschend tief.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ist „Zahlen verschmelzen“ dasselbe wie 2048?", a: "Die Regeln sind dieselben: schieben, gleiche Zahlen verschmelzen und das Feld nicht volllaufen lassen. In Brainura gibt es Sterne für die Kacheln 256, 512 und 1024, nicht erst für 2048." },
        { q: "Gibt es einen Timer?", a: "Nein. Weder Timer noch Zuglimit – Sie können über jeden Zug nachdenken." },
        { q: "Wie gewinnt man bei 2048 und was ist die beste Strategie?", a: "Halten Sie die größte Kachel in einer Ecke, bauen Sie entlang dieser Kante eine absteigende Reihe und vermeiden Sie Züge, die die große Kachel aus der Ecke ziehen." },
        { q: "Was trainiert das Spiel 2048?", a: "Planen über mehrere Züge und Aufmerksamkeit für das Feld. Wie bei jedem Rätsel bleibt der Gewinn meist im Spiel selbst: Daten zum Nutzen für Alltagsfähigkeiten gibt es kaum." },
        { q: "Ist das Spiel kostenlos?", a: "Ja, „Zahlen verschmelzen“ ist in Brainura kostenlos und ohne Werbung." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-loesen",
    name: "Sudoku",
    blurb: "Das klassische 9×9-Rätsel, Diagonal-Sudoku und Gerade-Ungerade-Sudoku – ohne Werbung.",
    page: {
      title: "Sudoku lösen: Regeln, Techniken, ohne Werbung",
      description:
        "Sudoku lösen: Regeln, die drei wichtigsten Techniken und die Level. Sudoku in Brainura ohne Werbung: klassisch, diagonal und gerade-ungerade, mit Notizen.",
      h1: "Sudoku lösen: Regeln und die drei wichtigsten Techniken",
      cluster: "Sudoku Regeln · Sudoku lösen · Diagonal-Sudoku",
      lead:
        "Die Sudoku-Regeln sind einfach: Füllen Sie jede Zeile, jede Spalte und jedes 3×3-Quadrat mit den Ziffern 1 bis 9, ohne Wiederholung. Beginnen Sie mit Feldern, in die nur eine Ziffer passt, und suchen Sie dann Ziffern, die im Block nur noch einen Platz haben – damit lösen Sie die meisten Sudokus.",
      howToPlay: [
        { title: "Das Gitter füllen", text: "In jeder Zeile, jeder Spalte und jedem 3×3-Quadrat stehen die Ziffern 1 bis 9." },
        { title: "Keine Wiederholung", text: "Eine Ziffer darf sich weder in Zeile noch in Spalte noch im Quadrat wiederholen." },
        { title: "Wie es Ihnen passt", text: "Erst Feld, dann Ziffer – oder erst Ziffer, dann Felder. Die Ziffernleiste sitzt direkt unter dem Feld." },
        { title: "Notizen und Rückgängig", text: "Kandidaten notieren und jeden Zug rückgängig machen. Eine falsche Ziffer wird vom Feld entfernt." },
      ],
      sections: [
        {
          id: "techniken",
          h2: "Sudoku lösen: drei Techniken, die sich lohnen",
          blocks: [
            {
              t: "table",
              head: ["Technik", "So funktioniert sie"],
              rows: [
                ["**Versteckter Einer**", "Betrachten Sie jeweils eine Ziffer. Kann die 7 in einem Quadrat nur in ein Feld, gehört sie dorthin – auch wenn das Feld noch andere Kandidaten hat."],
                ["**Nackter Einer**", "Bleibt in einem Feld nur eine mögliche Ziffer übrig, tragen Sie sie ein."],
                ["**Paar**", "Zwei Felder einer Zeile, in die nur dieselben zwei Ziffern passen: Diese Ziffern fallen in den übrigen Feldern der Zeile weg."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Bei den Varianten",
              text: "Beim Diagonal-Sudoku sind die Diagonalen zwei weitere „Zeilen“: Prüfen Sie sie genauso. Beim Gerade-Ungerade-Sudoku halbiert die Markierung „gerade“ oder „ungerade“ die Kandidaten eines Feldes schon vor dem Start.",
            },
          ],
        },
        {
          id: "level",
          h2: "Level und Varianten: von leicht bis Diagonal-Sudoku",
          blocks: [
            {
              t: "table",
              head: ["Level", "Rätsel", "Was sich ändert"],
              rows: [
                ["1–10", "Klassisch", "46 Vorgaben, ohne Timer: einfaches Durchsehen genügt"],
                ["11–30", "Klassisch", "Weniger Vorgaben, ein Zeitlimit kommt hinzu"],
                ["31–50", "**Diagonal-Sudoku**", "Auch beide Hauptdiagonalen enthalten die Ziffern 1 bis 9"],
                ["ab 51", "**Gerade-Ungerade-Sudoku**", "Jedes leere Feld ist als gerade oder ungerade markiert"],
                ["Die höchsten", "Gemischt", "Modi durcheinander, etwas mehr als zwanzig Vorgaben"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "Werbung, überhaupt keine" },
                { value: "1", label: "Lösung pro Rätsel, logisch auffindbar" },
                { value: "Kostenlos", label: "eines der 13 kostenlosen Spiele" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "wozu",
          h2: "Was Sudoku jeden Tag bringt",
          blocks: [
            {
              t: "p",
              text: "Sudoku braucht kein Rechnen, nur Logik: Jede gesetzte Ziffer ist eine kleine Schlussfolgerung. Eine ruhige, fesselnde Art, sich für ein paar Minuten zu konzentrieren. Wie bei jedem Rätsel liegt der Gewinn vor allem im Sudoku selbst; ob er sich auf andere Fähigkeiten überträgt, ist nicht sicher belegt. Und wenn Sie eine Sudoku-App ohne Werbung und mit Notizen suchen: Brainura hat eine.",
            },
          ],
        },
      ],
      faq: [
        { q: "Was sind die Sudoku-Regeln?", a: "Das 9×9-Feld ist in neun 3×3-Quadrate geteilt. In jeder Zeile, jeder Spalte und jedem Quadrat muss jede Ziffer von 1 bis 9 genau einmal vorkommen." },
        { q: "Wie löst man Sudoku schnell?", a: "Tragen Sie zuerst alle Felder mit nur einem Kandidaten ein und suchen Sie dann versteckte Einer, Ziffer für Ziffer. Notizen ersparen es, Kandidaten im Kopf zu behalten, und Rückgängig nimmt die Angst vor Fehlern." },
        { q: "Gibt es eine Sudoku-App ohne Werbung?", a: "Brainura hat überhaupt keine Werbung. Sudoku ist kostenlos, ebenso 12 weitere Spiele; Premium schaltet den Rest der 26 Spiele frei." },
        { q: "Was ist ein Diagonal-Sudoku?", a: "Eine Variante, bei der neben Zeilen, Spalten und Quadraten auch beide Hauptdiagonalen die Ziffern 1 bis 9 je einmal enthalten." },
        { q: "Hat jedes Rätsel nur eine Lösung?", a: "Ja, jedes Rätsel hat genau eine Lösung, und sie lässt sich mit Logik finden." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Wortgruppen (Assoziationsspiel) ─────────────────────────
  {
    key: "word-groups",
    slug: "wortgruppen",
    name: "Wortgruppen",
    blurb: "Ordnen Sie die Wörter auf dem Brett nach versteckten Bedeutungsgruppen.",
    page: {
      title: "Wortgruppen: Assoziationsspiel mit versteckten Gruppen",
      description:
        "Das Assoziationsspiel „Wortgruppen“ in Brainura: Ordnen Sie Wörter nach versteckten Gruppen. Fallen-Wörter passen in zwei Gruppen. Regeln und Lösungstipps.",
      h1: "Wortgruppen: Finden Sie die versteckten Gruppen",
      cluster: "Wortgruppen · Assoziationsspiel · Wörter gruppieren",
      lead:
        "Bei „Wortgruppen“ gehört jedes Wort auf dem Brett zu genau einer versteckten Gruppe, und Ihre Aufgabe ist es, alle Gruppen zu finden. Der Haken: Manche Wörter scheinen gleich in zwei Gruppen zu passen.",
      howToPlay: [
        { title: "Das Brett überblicken", text: "Jedes Wort gehört zu einer versteckten Gruppe." },
        { title: "Eine Gruppe wählen", text: "Tippen Sie die Wörter einer Gruppe an. Sie wird festgehalten, sobald Sie das letzte Wort gewählt haben." },
        { title: "Daneben?", text: "Eine falsche Auswahl blinkt rot und wird zurückgesetzt." },
        { title: "Höhere Level", text: "Später kommen überzählige Wörter ohne Gruppe, ähnlichere Kategorien und ein Timer hinzu." },
      ],
      sections: [
        {
          id: "schwierigkeit",
          h2: "Woher die Schwierigkeit kommt: Fallen und ähnliche Kategorien",
          blocks: [
            { t: "p", text: "Bei „Wortgruppen“ steigt die Schwierigkeit nicht durch mehr Wörter, sondern durch **Fallen**:" },
            {
              t: "ul",
              items: [
                "**Wörter mit zwei Bedeutungen**, die glaubhaft in zwei Kategorien auf demselben Brett passen.",
                "**Ähnliche Kategorien**, die sich inhaltlich fast überschneiden.",
                "**Überzählige Wörter**, die zu keiner Gruppe gehören.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Die offensichtliche Gruppe ist oft eine Falle",
              text: "Suchen Sie zuerst eine Gruppe ohne zweifelhafte Wörter und heben Sie sich die verlockende für später auf.",
            },
            shot("Wortgruppen", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "beispiele",
          h2: "Fallen an Beispielen",
          blocks: [
            {
              t: "table",
              head: ["Wort", "In welche Gruppen es passen könnte"],
              rows: [
                ["**SCHLOSS**", "Gebäude – oder etwas, womit man die Tür abschließt"],
                ["**BANK**", "Sitzmöbel – oder Geldinstitute"],
                ["**LEITER**", "Werkzeug zum Hochsteigen – oder Berufe und Rollen"],
                ["**KIEFER**", "Nadelbäume – oder Knochen"],
              ],
              note: "Wörter zur Veranschaulichung, kein Ausschnitt eines echten Bretts: Sie zeigen, wie eine Doppelbedeutung zur Falle wird.",
            },
          ],
        },
        {
          id: "loesen",
          h2: "So lösen Sie ein Brett im Assoziationsspiel",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Eindeutige Wörter finden", text: "Ein Wort, das nur eine Bedeutung hat, verrät die Kategorie sicher." },
                { title: "Doppelbedeutungen suchen", text: "Wörter, die Nomen und Verb sein können oder zu zwei Themen passen, sind die Fallen." },
                { title: "Zählen", text: "Scheint es eine Gruppe zu geben, aber mit einem Wort zu viel, gehört eines davon woandershin." },
                { title: "Die schwerste zuletzt", text: "Sind die übrigen festgelegt, löst sie sich oft von selbst." },
              ],
            },
          ],
        },
        {
          id: "sprachen",
          h2: "Ein eigenes Spiel für jede Sprache",
          blocks: [
            {
              t: "p",
              text: "Die Wortbanken sind keine Übersetzungen. Jede Sprache hat eigene Wörter und Kategorien, die für sie geschrieben wurden, denn gute Fallen funktionieren nur innerhalb einer Sprache: Wortspiele und Doppelbedeutungen überleben eine Übersetzung selten. Die deutsche Bank wurde eigens aus deutschen mehrdeutigen Wörtern gebaut.",
            },
          ],
        },
      ],
      faq: [
        { q: "Was ist ein Assoziationsspiel?", a: "Ein Spiel, in dem Wörter nach ihrer Bedeutung verbunden werden: nach Kategorie, Thema oder gemeinsamem Merkmal. Bei „Wortgruppen“ ordnen Sie die Wörter auf dem Brett den Gruppen zu, zu denen sie gehören." },
        { q: "Warum passt ein Wort in zwei Gruppen?", a: "Das ist Absicht. Wörter, die für zwei Kategorien richtig wirken, sind die wichtigste Quelle der Schwierigkeit. Nur eine Aufteilung bringt jedes Wort in die richtige Gruppe." },
        { q: "Ist „Wortgruppen“ kostenlos?", a: "Ja, „Wortgruppen“ ist in Brainura kostenlos und ohne Werbung." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kartenpaare (Paare finden) ─────────────────────────
  {
    key: "card-match",
    slug: "paare-finden",
    name: "Kartenpaare",
    blurb: "Decken Sie Karten auf und finden Sie alle gleichen Paare.",
    page: {
      title: "Paare finden: Gedächtnisspiel mit Karten für Erwachsene",
      description:
        "Paare finden – das Gedächtnisspiel mit Karten für Erwachsene: Karten merken, je zwei aufdecken, alle Paare finden. Felder von 4×4 bis 8×8, Tipps zum Merken.",
      h1: "Paare finden: Gedächtnisspiel für Erwachsene",
      cluster: "Paare finden · Gedächtnisspiel · Kartenpaare",
      lead:
        "„Kartenpaare“ ist das klassische Paare-finden-Spiel, gemacht für Erwachsene: Ein paar Sekunden sehen Sie die offenen Karten, dann decken Sie je zwei auf und suchen alle Paare mit möglichst wenigen Fehlgriffen.",
      howToPlay: [
        { title: "Einprägen", text: "Zu Beginn der Runde sind alle Karten kurz offen. Merken Sie sich so viele wie möglich." },
        { title: "Zwei aufdecken", text: "Die Karten drehen sich um. Tippen Sie zwei an, um sie aufzudecken." },
        { title: "Paar oder Hinweis", text: "Passen sie, bleiben sie offen. Wenn nicht, drehen sie sich zurück – aber Sie kennen nun zwei Plätze mehr." },
        { title: "Feld abräumen", text: "Finden Sie alle Paare mit möglichst wenigen Fehlern: Je weniger Fehlgriffe, desto besser das Ergebnis." },
      ],
      sections: [
        {
          id: "level",
          h2: "Wie die Level steigen",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "Paare: vom 4×4- bis zum 8×8-Feld" },
                { value: "3 s → 1 s", label: "zum Einprägen vor dem Umdrehen" },
                { value: "Kostenlos", label: "in der App, ohne Werbung" },
              ],
            },
            {
              t: "table",
              head: ["Feld", "Paare", "Was nötig ist"],
              rows: [
                ["**4×4**, Level 1", "8", "Die Karten lassen sich einfach merken."],
                ["Mittlere Felder", "steigt Schritt für Schritt", "Ein paar Karten sicher merken statt alle vage."],
                ["**8×8**, oberste Level", "32", "System: reihenweise ansehen und jede gesehene Karte behalten."],
              ],
            },
            {
              t: "p",
              text: "Das Level folgt Ihrem Ergebnis: Spielen Sie gut, steigt es, an einem schlechten Tag sinkt es etwas. Decken Sie auf großen Feldern keine Karte aufs Geratewohl auf, wenn Sie schon ein sicheres Paar kennen.",
            },
            shot("Kartenpaare", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tipps",
          h2: "So merken Sie sich mehr Karten",
          blocks: [
            {
              t: "ul",
              items: [
                "**Ein paar sicher statt alle.** Prägen Sie sich in der Vorschau eine Reihe oder eine Ecke ein. Wer das ganze Feld erfassen will, behält meist nichts Verlässliches.",
                "**Benennen, was Sie sehen.** „Katze, oben links“ im Kopf hält besser als das Bild allein.",
                "**Zuerst die Ränder.** Ecken und Ränder bleiben leichter hängen als Felder in der Mitte eines großen Bretts.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Der Trick mit dem „Gratis-Paar“",
              text: "Kein bekanntes Paar? Decken Sie zuerst eine Karte auf, die Sie **noch nicht gesehen** haben. Passt sie zu einer gemerkten, bekommen Sie das Paar geschenkt.",
            },
          ],
        },
        {
          id: "was-trainiert",
          h2: "Paare finden: Was das Gedächtnisspiel trainiert",
          blocks: [
            {
              t: "p",
              text: "Paare finden stützt sich auf das **visuelle Arbeitsgedächtnis** – den kurzfristigen Speicher dafür, wie etwas aussah und wo es lag. Jeder Fehlgriff fügt eine Karte und einen Ort hinzu, die Sie im Kopf behalten müssen, bis das Paar gefunden ist.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Paare finden verbessert das Gedächtnis im Alltag.",
                  fact: "Training verbessert zuverlässig das Ergebnis im Spiel selbst; Belege für eine Übertragung auf das Alltagsgedächtnis gibt es kaum.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Wie groß ist Ihre Merkspanne?",
              text: "Machen Sie den kostenlosen Gedächtnistest online: Ziffern vorwärts und rückwärts oder eine Folge auf dem Raster.",
              button: "Zum Test",
            },
          ],
        },
      ],
      faq: [
        { q: "Ist Paare finden auch etwas für Erwachsene?", a: "Ja: Es ist eine einfache, angenehme Art, das visuelle Kurzzeitgedächtnis zu fordern, und große Felder sind selbst für Vielspieler schwer. Erwarten Sie Fortschritte im Spiel selbst; Versprechen, das Alltagsgedächtnis zu verbessern, bestätigt die Forschung nicht." },
        { q: "Wie viele Karten hat das Spiel?", a: "In Brainura beginnt das Spiel mit 16 Karten (8 Paare) und reicht auf den obersten Leveln bis 64 Karten (32 Paare)." },
        { q: "Ist das Spiel kostenlos?", a: "Ja. „Kartenpaare“ ist eines der 13 kostenlosen Spiele in Brainura, ohne Werbung." },
        { q: "Was ist die beste Strategie beim Paare finden?", a: "Prägen Sie sich in der Vorschau einige Plätze sicher ein, decken Sie unbekannte Karten auf, bevor Sie raten, und nehmen Sie ein bekanntes Paar sofort mit. Auf großen Feldern schlägt systematisches Vorgehen das Zufallsprinzip." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Anagramme ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramme",
    name: "Anagramme",
    blurb: "Bilden Sie aus vertauschten Buchstaben ein Wort, bevor die Zeit abläuft.",
    page: {
      title: "Anagramme: Wörter aus Buchstaben bilden – das Spiel",
      description:
        "Anagramme für Erwachsene: Wörter aus Buchstaben bilden, solange die Zeit läuft. Wie die Level steigen und Tricks, um Anagramme schneller zu lösen.",
      h1: "Anagramme: ein Wort aus vertauschten Buchstaben",
      cluster: "Anagramme · Anagramm Spiel · Wörter aus Buchstaben",
      lead:
        "Bei Anagrammen bekommen Sie einen Satz vertauschter Buchstaben und suchen das Wort, das darin steckt, bevor die Zeit abläuft. Eine Partie ist kurz – aufhören fällt trotzdem schwer.",
      howToPlay: [
        { title: "Ansehen", text: "Betrachten Sie die vertauschten Buchstaben und finden Sie das Wort, das sie bilden." },
        { title: "Eingeben", text: "Tippen Sie die Antwort ein und schicken Sie sie ab." },
        { title: "Hinweis", text: "Auf den ersten 50 Leveln können Sie einen Hinweis nehmen." },
        { title: "Schnell sein", text: "Jedes Wort hat seinen eigenen Timer. Lösen Sie so viele wie möglich." },
      ],
      sections: [
        {
          id: "level",
          h2: "Wie die Level schwerer werden",
          blocks: [
            {
              t: "table",
              head: ["Level", "Wörter", "Was sich ändert"],
              rows: [
                ["1–10", "Einfach, alltäglich", "Etwa eine Minute pro Wort"],
                ["11–30", "Mittel", "Weniger Zeit"],
                ["31–40", "Schwer", "Noch weniger Zeit"],
                ["41–50", "Schwer", "**Überzählige Buchstaben**, die nicht im Wort vorkommen"],
                ["51+", "Schwer", "Überzählige Buchstaben, **keine Hinweise**, oben unter 20 Sekunden"],
              ],
            },
            {
              t: "p",
              text: "Ab Level 41 lassen sich nicht mehr alle sichtbaren Buchstaben verwenden, ab Level 51 gibt es keine Hilfe mehr. Zusammen macht das aus einem gemütlichen Wortspiel eine echte Probe des Wortschatzes unter Zeitdruck.",
            },
            shot("Anagramme", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "loesen",
          h2: "So lösen Sie Anagramme schneller",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Endungen abtrennen", text: "Suchen Sie -ung, -heit, -keit, -chen, -lich, -er. Legen Sie sie beiseite, bleibt ein kurzer, einfacher Rest." },
                { title: "Buchstabengruppen finden", text: "Verbindungen wie sch, ch, st, ei, ie, au stehen oft zusammen. Probieren Sie sie am Anfang oder Ende des Wortes." },
                { title: "Abwechseln", text: "Trennen Sie im Kopf Vokale und Konsonanten und probieren Sie das Muster „Konsonant – Vokal“; oft hilft das schneller als gedacht." },
                { title: "Laut sprechen", text: "Buchstaben, laut in neuer Reihenfolge gesprochen, verraten das Wort schneller als angestrengtes Hinsehen." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ein durchgespieltes Beispiel",
              text: "**GUNCHREN** → Endung U, N, G beiseitelegen → übrig bleiben R, E, C, H, N → **RECHN** + UNG = **RECHNUNG**.",
            },
          ],
        },
        {
          id: "warum",
          h2: "Warum Wortspiele dem Kopf Spaß machen",
          blocks: [
            {
              t: "p",
              text: "Wörter aus Buchstaben zu bilden zwingt Sie, ein Wort auf ungewohntem Weg im Gedächtnis zu suchen: nicht von der Bedeutung zum Wort, sondern von einer Handvoll Buchstaben zu dem Wort, das hineinpasst. Genau diese Suche macht den Moment des Findens so befriedigend.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regelmäßiges Spielen beschleunigt die Suche nach Buchstabenverbindungen und Wörtern. Das ist eine angenehme Gewohnheit, keine Therapie: Laut Studien zu Gehirnspielen bleiben Verbesserungen meist in der trainierten Aufgabe.",
            },
          ],
        },
      ],
      faq: [
        { q: "Was ist ein Anagramm?", a: "Ein Wort oder Satz, der durch Umstellen der Buchstaben eines anderen Wortes entsteht, jeder Buchstabe genau einmal. „Ampel“ und „Lampe“, „Regal“ und „Lager“ sind Anagramme voneinander." },
        { q: "Gibt es ein Zeitlimit?", a: "Ja. Jedes Wort hat seinen eigenen Timer: etwa eine Minute auf leichten Leveln und unter 20 Sekunden auf den obersten." },
        { q: "Ist das ein Anagramm-Löser?", a: "Nein, das ist ein Spiel: Das Wort bilden Sie selbst. Löser, die Wörter aus Buchstaben zusammensuchen, sind ein anderes Werkzeug." },
        { q: "Sind Anagramme kostenlos?", a: "Ja, „Anagramme“ ist eines der kostenlosen Spiele in Brainura, ohne Werbung." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Schnelles Rechnen (Kopfrechnen) ─────────────────────────
  {
    key: "quick-math",
    slug: "kopfrechnen",
    name: "Schnelles Rechnen",
    blurb: "Kopfrechnen auf Zeit: von einfachen Summen bis zu Aufgaben mit mehreren Schritten.",
    page: {
      title: "Kopfrechnen üben für Erwachsene: Trainer „Schnelles Rechnen“",
      description:
        "Kopfrechnen üben für Erwachsene: Aufgaben auf Zeit, von einfachen Summen bis zur Division. Wie die Level steigen und Tricks für schnelles Rechnen im Kopf.",
      h1: "Kopfrechnen üben: der Trainer „Schnelles Rechnen“",
      cluster: "Kopfrechnen · Kopfrechnen üben · schnell im Kopf rechnen",
      lead:
        "Kopfrechnen mit „Schnelles Rechnen“: eine Aufgabe, mehrere Antworten zur Auswahl und ein Timer. Wählen Sie die richtige Antwort so schnell wie möglich – für Tempo gibt es Bonuspunkte.",
      howToPlay: [
        { title: "Lesen", text: "Die Aufgabe erscheint oben auf dem Bildschirm." },
        { title: "Antwort wählen", text: "Tippen Sie die richtige unter den angebotenen Antworten an." },
        { title: "Nicht trödeln", text: "Tempo bringt Bonuspunkte für jede richtige Antwort." },
        { title: "Bilanz", text: "Am Ende der Runde sehen Sie Genauigkeit und Punkte." },
      ],
      sections: [
        {
          id: "level",
          h2: "Die Level des Kopfrechentrainers",
          blocks: [
            {
              t: "table",
              head: ["Level", "Rechenarten", "Antwortmöglichkeiten"],
              rows: [
                ["1–10", "Addition, kleine Zahlen", "3–4"],
                ["11–30", "+ Subtraktion", "mehr mit steigendem Level"],
                ["31–40", "+ Multiplikation", "mehr mit steigendem Level"],
                ["41+", "+ Division; oben Zahlen bis 200", "bis 6"],
              ],
            },
            {
              t: "p",
              text: "Bei sechs Antworten reicht Überschlagen allein nicht mehr. Das Level folgt Ihren Ergebnissen, der Trainer hält Sie also dort, wo Sie sich konzentrieren müssen, ein Sieg aber noch möglich ist.",
            },
            shot("Schnelles Rechnen", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "tricks",
          h2: "Schnell im Kopf rechnen: Tricks",
          blocks: [
            {
              t: "table",
              head: ["Trick", "Beispiel"],
              rows: [
                ["**Runden und korrigieren**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Zahl zerlegen**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Erst überschlagen**", "Bei Antworten zur Auswahl schließt eine grobe Schätzung oft gleich die meisten aus"],
                ["**Ankerwerte lernen**", "Quadratzahlen bis 15 und Vielfache von 25 und 12 machen viele Aufgaben sofort lösbar"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Erst Genauigkeit, dann Tempo. Eine schnelle falsche Antwort kostet mehr als eine etwas langsamere richtige.",
            },
          ],
        },
        {
          id: "wozu",
          h2: "Kopfrechnen üben: Wozu Erwachsene im Kopf rechnen",
          blocks: [
            {
              t: "p",
              text: "Kopfrechnen ist eine Fähigkeit wie jede andere: Kurzes, regelmäßiges Üben macht es schneller und leichter. Sie brauchen es, wenn Sie im Café die Rechnung teilen, Preise vergleichen oder bei der Arbeit eine Zahl prüfen.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Sehen Sie den Trainer als Übung einer nützlichen Fähigkeit, nicht als „Gehirn-Tuning“: Studien zum Gehirntraining finden die deutlichsten Verbesserungen genau in der trainierten Aufgabe.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Und wie schnell reagieren Sie?",
              text: "Machen Sie den kostenlosen Reaktionstest: Klicken Sie, sobald das Feld grün wird.",
              button: "Zum Test",
            },
          ],
        },
      ],
      faq: [
        { q: "Welcher Trainer eignet sich für Erwachsene?", a: "Einer, der sich dem Niveau anpasst und etwas Zeitdruck macht. „Schnelles Rechnen“ in Brainura tut beides, und das „Mathe-Kreuzworträtsel“ fügt ein Rätsel hinzu, bei dem jede Zahl in zwei Gleichungen passen muss." },
        { q: "Welche Rechenarten gibt es?", a: "Zuerst Addition, dann Subtraktion (ab Level 11), Multiplikation (ab Level 31) und Division (ab Level 41)." },
        { q: "Wie lernt man, schnell im Kopf zu rechnen?", a: "Kurzes tägliches Üben plus Tricks: runden und korrigieren, Zahlen zerlegen und Ankerwerte wie die Quadratzahlen bis 15. Achten Sie zuerst auf Genauigkeit, das Tempo folgt." },
        { q: "Ist „Schnelles Rechnen“ kostenlos?", a: "Ja, es ist eines der kostenlosen Spiele in Brainura, ohne Werbung." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
