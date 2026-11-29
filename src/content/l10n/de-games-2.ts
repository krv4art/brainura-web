// Deutsche Spieleseiten, Teil 2 (29.11.2026). Kerne — docs/growth/seo/pages/games/<key>.de.md.

import type { LocalizedGame } from "./index";
import { PREMIUM, T, shot } from "./de-games";

const U = "2026-11-29";

export const DE_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Viertel (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Viertel",
    blurb: "Das japanische Rätsel Shikaku: Teilen Sie das Feld nach den Zahlen in Rechtecke.",
    page: {
      title: "Shikaku: Regeln des japanischen Rätsels und Lösungswege",
      description:
        "Shikaku ist ein japanisches Logikrätsel: Teilen Sie das Feld in Rechtecke, deren Fläche der Zahl darin entspricht. Regeln, Lösungstricks und Level.",
      h1: "Shikaku: das Rätsel mit Rechtecken",
      cluster: "Shikaku · japanische Rätsel · Logikrätsel mit Rechtecken",
      lead:
        "Shikaku ist ein japanisches Logikrätsel: Zerlegen Sie das Feld so in Rechtecke, dass jedes genau eine Zahl enthält und diese Zahl der Fläche des Rechtecks entspricht. Gezählt werden nur Felder, der Rest ist Logik. In Brainura heißt das Spiel „Viertel“.",
      howToPlay: [
        { title: "Zeichnen", text: "Ziehen Sie mit dem Finger über das Feld, um ein Rechteck zu zeichnen." },
        { title: "Je eine Zahl", text: "In jedem Rechteck steht genau eine Zahl." },
        { title: "Fläche = Zahl", text: "Die Zahl der Felder entspricht dieser Zahl." },
        { title: "Alles füllen", text: "Bedecken Sie das ganze Feld ohne Lücken und Überlappungen. Tippen Sie auf ein Rechteck, um es zu entfernen." },
      ],
      sections: [
        {
          id: "formen",
          h2: "Welche Rechtecke jede Zahl zulässt",
          blocks: [
            {
              t: "table",
              head: ["Zahl", "Mögliche Rechtecke", "Wie das hilft"],
              rows: [
                ["1", "1×1", "Immer ein Feld – sofort zeichnen"],
                ["4", "1×4, 2×2, 4×1", "Drei Formen, oft passt nur eine"],
                ["5, 7 (Primzahlen)", "1×5, 5×1 · 1×7, 7×1", "Nur gerade Streifen: höchstens zwei Richtungen"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Vier Formen – warten, bis die Nachbarn entschieden sind"],
              ],
            },
            shot("Viertel", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "loesen",
          h2: "So lösen Sie Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mit dem Offensichtlichen beginnen", text: "Einsen und Zahlen, die in einer Ecke oder zwischen anderen Zahlen eingeklemmt sind, haben oft nur eine passende Form." },
                { title: "Auf leere Felder schauen", text: "Erreicht nur das Rechteck einer einzigen Zahl ein Feld, gehört das Feld zu ihr. Das knackt oft ein schweres Rätsel." },
                { title: "Primzahlen nutzen", text: "5 oder 7 sind nur ein gerader Streifen, Sie prüfen also höchstens zwei Richtungen." },
                { title: "Nach jedem Zug neu schauen", text: "Jedes Rechteck nimmt den Nachbarn Möglichkeiten. Prüfen Sie, welche Zahlen daneben jetzt eindeutig sind." },
              ],
            },
          ],
        },
        {
          id: "level",
          h2: "Level und Herkunft des japanischen Rätsels",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "die ersten Felder, viele Hinweise" },
                { value: "10×10", label: "die obersten Felder, weniger Hinweise" },
                { value: "1", label: "Lösung pro Aufgabe, ohne Raten" },
              ],
            },
            {
              t: "p",
              text: "Die Felder wachsen über 6×6, 7×7 und 8×8 bis 9×9 und 10×10. Das Rätsel stammt aus Japan, wo Rätselhefte es bekannt gemacht haben; international heißt es **Shikaku** („in Quadrate teilen“), in Brainura „Viertel“.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Was sind die Shikaku-Regeln?", a: "Teilen Sie das Feld so in Rechtecke, dass jedes genau eine Zahl enthält und seine Fläche dieser Zahl entspricht. Jedes Feld gehört zu genau einem Rechteck." },
        { q: "Muss man raten?", a: "Nein. Jedes Rätsel in Brainura hat genau eine Lösung, die sich allein mit Logik finden lässt." },
        { q: "Welche japanischen Rätsel ähneln Shikaku?", a: "Aus derselben Familie der Zahlenrätsel auf einem Gitter stammen Sudoku und Kakuro. Sudoku gibt es auch in Brainura." },
        { q: "Ist „Viertel“ kostenlos?", a: "Es ist ein Premium-Spiel und im Premium-Abo enthalten." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spiegelzeichnen ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "spiegelzeichnen",
    name: "Spiegelzeichnen",
    blurb: "Zeichnen Sie die zweite Hälfte des Bildes spiegelbildlich zur Achse.",
    page: {
      title: "Spiegelzeichnen: die zweite Hälfte ergänzen",
      description:
        "Spiegelzeichnen – ein Spiel für räumliches Denken: Ergänzen Sie die symmetrische Bildhälfte Kästchen für Kästchen an der Achse. Aufbau und Tipps.",
      h1: "Spiegelzeichnen: symmetrisch ergänzen",
      cluster: "Spiegelzeichnen · symmetrisch zeichnen · Spiegelbild ergänzen",
      lead:
        "Die Hälfte eines Bildes ist auf ein Raster gezeichnet. Zeichnen Sie die andere Hälfte – ein genaues Spiegelbild an der gestrichelten Achse.",
      howToPlay: [
        { title: "An der Achse beginnen", text: "Tippen Sie auf den Startpunkt auf der gestrichelten Linie." },
        { title: "Zeichnen", text: "Führen Sie den Finger. Die Linie bleibt gerade, eine Ecke wird festgehalten, wenn Sie die Richtung ändern." },
        { title: "Vorsichtig korrigieren", text: "Fahren Sie die eigene Linie zurück, wird sie gelöscht – aber jede gelöschte Ecke kostet Genauigkeit." },
        { title: "Ziel", text: "Erreichen Sie den Zielring und sehen Sie, wie genau Ihre Hälfte geworden ist." },
      ],
      sections: [
        {
          id: "warum-schwer",
          h2: "Warum symmetrisch zeichnen schwerer ist, als es aussieht",
          blocks: [
            {
              t: "p",
              text: "Ein Spiegel vertauscht links und rechts, lässt oben und unten aber stehen. Die Hand will die Form dagegen einfach kopieren, deshalb ist jede Wendung eine kleine Entscheidung: zur Achse hin oder von ihr weg? Je weiter die Linie von der Achse abrückt, desto leichter verliert man den Abstand: Ein Kästchen Fehler an der ersten Ecke schleppt sich bis ins Ziel.",
            },
            {
              t: "table",
              head: ["Level", "Was beim Zeichnen zu sehen ist"],
              rows: [
                ["1–10", "Der richtige Weg als blasser Hinweis"],
                ["11+", "Nichts: Sie zeichnen blind, die Auflösung kommt im Ziel"],
                ["Höher", "Mehr Ecken und mehrere getrennte Teile im Bild"],
              ],
            },
            shot("Spiegelzeichnen", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "tipps",
          h2: "So zeichnen Sie die zweite Hälfte genau",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Erst mit den Augen nachfahren", text: "Ein kurzer Blick entlang der Vorlage vor dem Start spart später das Löschen." },
                { title: "Kästchen zählen statt schätzen", text: "Jede gespiegelte Ecke liegt genauso weit von der Achse entfernt wie das Original." },
                { title: "Ecke für Ecke", text: "Suchen Sie die nächste Ecke der Vorlage, spiegeln Sie ihre Lage und ziehen Sie erst dann die Linie." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nicht der „Spiegeltest“ aus dem Labor",
              text: "Bei der klassischen Laboraufgabe fährt man eine Figur nach und sieht dabei die eigene Hand nur im Spiegel. Hier sehen Sie Ihre Hand ganz normal und zeichnen die gespiegelte Hälfte selbst.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Was trainiert Spiegelzeichnen?", a: "Räumliches Denken: eine Form im Kopf halten und umdrehen. Eine angenehme Übung genau dieser Fähigkeit; Versprechen eines breiten Nutzens für das Gehirn bestätigt die Forschung nicht." },
        { q: "Ist das dasselbe wie der Spiegeltest?", a: "Nein. Beim klassischen Test fährt man eine Figur nach und sieht die Hand im Spiegel. Hier ist die Hand normal zu sehen, und die gespiegelte Bildhälfte zeichnen Sie selbst." },
        { q: "Ist das Spiel kostenlos?", a: "Es ist ein Premium-Spiel und im Premium-Abo enthalten." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gefühle erraten ─────────────────────────
  {
    key: "read-the-face",
    slug: "gefuehle-erkennen",
    name: "Gefühle erraten",
    blurb: "Benennen Sie das Gefühl im Gesicht – vom breiten Lächeln bis zur flüchtigen Verachtung.",
    page: {
      title: "Gefühle erkennen: Spiel zum Lesen von Gesichtsausdrücken",
      description:
        "Das Spiel „Gefühle erraten“: Benennen Sie die Emotion im Gesicht – vom breiten Lächeln bis zur Verachtung – und lernen Sie, ähnliche zu unterscheiden.",
      h1: "Gefühle erkennen: Emotionen im Gesicht lesen",
      cluster: "Gefühle erkennen · Emotionen erkennen · Mikroexpressionen",
      lead:
        "Das Spiel ist einfach: Ein Gesicht erscheint, Sie benennen das Gefühl darauf. Auf hohen Leveln werden die Ausdrücke feiner, blitzen nur für Sekundenbruchteile auf oder es sind nur die Augen zu sehen.",
      howToPlay: [
        { title: "Ansehen", text: "Ein Gesicht erscheint. Tippen Sie auf die Emotion, die es zeigt." },
        { title: "Schnell antworten", text: "Je schneller die Antwort, desto mehr Punkte pro Gesicht." },
        { title: "Aus Fehlern lernen", text: "Daneben? Das Gesicht wird in voller Stärke gezeigt, und der richtige Name leuchtet auf." },
        { title: "Wachsen", text: "Die Emotionen werden feiner, die Antworten ähnlicher. Später blitzt das Gesicht nur auf, manchmal sind nur die Augen zu sehen." },
      ],
      sections: [
        {
          id: "unterscheiden",
          h2: "Gefühle erkennen: So unterscheiden Sie ähnliche Emotionen",
          blocks: [
            {
              t: "table",
              caption: "Emotionen erkennen: worauf Sie achten",
              head: ["Emotion", "Merkmale"],
              rows: [
                ["**Freude** (echt)", "Die Wangen heben sich, an den Augen bilden sich Fältchen. Ein höfliches Lächeln bleibt oft nur auf den Lippen."],
                ["**Überraschung**", "Die Brauen heben sich im Bogen, die Augen öffnen sich weit, der Kiefer sinkt."],
                ["**Angst**", "Die Augen sind ebenfalls weit, aber die Brauen sind zusammengezogen und die Lippen zur Seite gezogen."],
                ["**Ärger**", "Brauen gesenkt und zusammengezogen, Lippen aufeinandergepresst."],
                ["**Ekel**", "Die Nase rümpft sich, die Oberlippe hebt sich."],
                ["**Verachtung**", "Einseitig: Ein Mundwinkel spannt sich an und hebt sich."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Angst oder Überraschung?",
              text: "Beide öffnen die Augen. Achten Sie auf die Brauen: im Bogen gehoben – Überraschung, zusammengezogen – Angst.",
            },
            shot("Gefühle erraten", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "gesichter",
          h2: "Wie die Gesichter gezeichnet werden",
          blocks: [
            {
              t: "p",
              text: "Die Gesichter zeichnet die App selbst – aus den Muskelbewegungen, aus denen sich jeder Ausdruck zusammensetzt, nach dem **Facial Action Coding System (FACS)**, mit dem Forschende arbeiten. So kann das Spiel die Stärke eines Ausdrucks genau festlegen und dieselbe Emotion auf Gesichtern unterschiedlichen Alters und Aussehens zeigen.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "Emotionen: die sechs klassischen und Verachtung" },
                { value: "1", label: "davon ist nur auf einer Gesichtshälfte zu sehen" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Über Mikroexpressionen",
              text: "Das kurze Aufblitzen des Gesichts auf den oberen Leveln ähnelt dem, was man Mikroexpressionen nennt. Es ist aber eine Übung in Aufmerksamkeit für Gesichter, kein „Lügendetektor“: An der Mimik lässt sich nicht zuverlässig erkennen, ob jemand lügt.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kann man lernen, Gefühle besser zu erkennen?", a: "Mit Übung erkennen Menschen Gesichtsausdrücke in solchen Aufgaben schneller und genauer. Im echten Gespräch kommen Kontext, Stimme und Haltung hinzu – sehen Sie das Spiel also als Training der Aufmerksamkeit, nicht als Empathietest." },
        { q: "Welche Emotionen gibt es im Spiel?", a: "Freude, Trauer, Ärger, Angst, Überraschung, Ekel und Verachtung – in unterschiedlicher Stärke." },
        { q: "Ist das ein Test der emotionalen Intelligenz?", a: "Nein. Tests der emotionalen Intelligenz sind Fragebögen zu Verhalten und Beziehungen. „Gefühle erraten“ ist ein Spiel zum Erkennen von Gesichtsausdrücken." },
        { q: "Ist das Spiel kostenlos?", a: "Es ist ein Premium-Spiel und im Premium-Abo enthalten. „Gesichter lesen“ – ein schnelleres Spiel über angenehme und unangenehme Ausdrücke – gehört ebenfalls zu Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Linienverfolgung ─────────────────────────
  {
    key: "line-tracing",
    slug: "linienverfolgung",
    name: "Linienverfolgung",
    blurb: "Verfolgen Sie eine Linie im Knäuel nur mit den Augen und finden Sie, wo sie endet.",
    page: {
      title: "Linienverfolgung: Linien mit den Augen verfolgen – Spiel",
      description:
        "Das Spiel „Linienverfolgung“: Folgen Sie einer Linie nur mit den Augen durch ein Knäuel und finden Sie ihr Ende. Nach einem klassischen Verfolgungstest.",
      h1: "Linienverfolgung: Linien mit den Augen verfolgen",
      cluster: "Linienverfolgung · Linien verfolgen · Linienlabyrinth",
      lead:
        "Links Ziffern, rechts Buchstaben, dazwischen ein Knäuel sich kreuzender Linien. Verfolgen Sie eine Linie mit den Augen und tippen Sie auf den Buchstaben, an dem sie endet – das ist Linienverfolgung.",
      howToPlay: [
        { title: "Anfang finden", text: "Unter dem Knäuel erscheint eine Ziffer. Suchen Sie links ihre Linie." },
        { title: "Mit den Augen führen", text: "Folgen Sie der Linie durch alle Kreuzungen, ohne Finger." },
        { title: "Ende antippen", text: "Tippen Sie auf den Buchstaben, an dem die Linie endet." },
        { title: "Wachsen", text: "Auf hohen Leveln gibt es mehr Linien, Kreuzungen und Schleifen." },
      ],
      sections: [
        {
          id: "herkunft",
          h2: "Woher die Idee kommt",
          blocks: [
            {
              t: "p",
              text: "Das Spiel beruht auf dem **Groffman Visual Tracing Test** – einer Aufgabe aus der Seh- und Aufmerksamkeitsforschung, bei der man eine Linie mit dem Blick durch ein Knäuel verfolgt, ohne den Finger zu Hilfe zu nehmen. Die Augen müssen auf einem Weg bleiben, während Dutzende andere sie ablenken wollen.",
            },
            shot("Linienverfolgung", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tipps",
          h2: "So verfolgen Sie eine Linie, ohne abzurutschen",
          blocks: [
            {
              t: "ul",
              items: [
                "**An Kreuzungen langsamer werden.** Die meisten Fehler passieren, wo zwei Linien im spitzen Winkel zusammenlaufen. Prüfen Sie, wohin Ihre Linie geht, bevor Sie weitermachen.",
                "**Nicht mit den Händen helfen.** Mit dem Finger ist es leichter – genau deshalb geht es in diesem Spiel um die Augen.",
                "**Linie verloren? Neu anfangen.** Gehen Sie zum Anfang zurück, statt mitten im Knäuel zu raten.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Noch eine Übung nur für die Augen",
              text: "Die Schulte-Tabelle: Finden Sie die Zahlen von 1 bis 25 der Reihe nach mit dem peripheren Sehen.",
              button: "Online ausprobieren",
            },
          ],
        },
      ],
      faq: [
        { q: "Was trainiert die Linienverfolgung?", a: "Eine Linie zwischen Störreizen zu verfolgen fordert die visuelle Verfolgung und die selektive Aufmerksamkeit. Wie bei jedem Gehirnspiel werden Sie vor allem im Spiel selbst besser." },
        { q: "Warum darf man die Linie nicht mit dem Finger verfolgen?", a: "Mit dem Finger geht es viel leichter – er hält die Stelle, während die Augen abschweifen. Der ganze Sinn der Übung ist, dass nur der Blick den Weg hält." },
        { q: "Ist „Linienverfolgung“ kostenlos?", a: "Ja, es ist eines der kostenlosen Spiele in Brainura, ohne Werbung." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathemoji ─────────────────────────
  {
    key: "mathmoji",
    slug: "mathe-raetsel-mit-bildern",
    name: "Mathemoji",
    blurb: "Gleichungen aus Bildern: Finden Sie heraus, was jedes Bild wert ist, und lösen Sie die letzte Zeile.",
    page: {
      title: "Mathe-Rätsel mit Bildern: Gleichungen mit Emojis",
      description:
        "Mathe-Rätsel mit Bildern für Erwachsene: Finden Sie die Zahl hinter jedem Symbol und lösen Sie die letzte Gleichung. Mit Beispiel und typischen Fallen.",
      h1: "Mathe-Rätsel mit Bildern: das Spiel „Mathemoji“",
      cluster: "Mathe-Rätsel mit Bildern · Bilderrätsel Mathe · Emoji-Gleichungen",
      lead:
        "Mehrere Gleichungen, in denen statt Zahlen Symbole stehen. Finden Sie heraus, was jedes Bild wert ist, und lösen Sie die letzte Zeile. In Brainura heißt das Spiel „Mathemoji“.",
      howToPlay: [
        { title: "Ansehen", text: "Jedes Symbol steht für eine bestimmte Zahl." },
        { title: "Schritt für Schritt lösen", text: "Beginnen Sie mit der Gleichung, die nur eine Unbekannte hat, und setzen Sie dann ein." },
        { title: "Antworten", text: "Lösen Sie die letzte Zeile und wählen Sie die richtige Antwort aus." },
      ],
      sections: [
        {
          id: "beispiel",
          h2: "Mathe-Rätsel mit Bildern Schritt für Schritt",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Nur eine Sorte Symbol, also ist ein Apfel **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + zwei Bananen = 18, also ist eine Banane **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathemoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "fallen",
          h2: "So tappen Sie nicht in die Fallen",
          blocks: [
            {
              t: "p",
              text: "Die falschen Antworten sind nicht zufällig: Sie entstehen aus typischen Fehlern. Eine zu leichte Antwort sollten Sie also noch einmal prüfen:",
            },
            {
              t: "ul",
              items: [
                "**vertauschtes Zeichen**: + als − gelesen;",
                "**vergessener Faktor**: ein Symbol einmal statt zweimal gezählt;",
                "Antwort **um eins zu groß oder zu klein**;",
                "**vertauschte Werte** zweier Symbole.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Bei manchen Aufgaben ist die Frage umgedreht: Gefragt ist der Wert eines Symbols oder das Zeichen, das in der Gleichung fehlt. Lesen Sie zuerst, was gefragt ist, und rechnen Sie dann.",
            },
          ],
        },
        {
          id: "warum-beliebt",
          h2: "Warum solche Rätsel im Netz kursieren",
          blocks: [
            {
              t: "p",
              text: "Gleichungen mit Bildern sehen aus wie ein Scherz und sind doch echte Algebra: Jedes Symbol ist eine Variable, die Lösung dasselbe Einsetzen wie in der Schule. Einfache Bilder plus eine knifflige letzte Zeile – deshalb werden sie geteilt und es wird über die Antwort gestritten.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Muss man gut in Mathe sein?", a: "Nein. Das Rechnen ist einfach, die Schwierigkeit liegt im genauen Lesen und in der Logik Schritt für Schritt." },
        { q: "Sind das Rätsel für Kinder?", a: "Die ersten Level schafft jeder, aber danach sind die kniffligen Aufgaben auf Erwachsene ausgelegt: Fallen in den Antworten und umgedrehte Fragen." },
        { q: "Ist „Mathemoji“ kostenlos?", a: "Es ist ein Premium-Spiel und im Premium-Abo enthalten." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathe-Schlange ─────────────────────────
  {
    key: "math-snake",
    slug: "mathe-schlange",
    name: "Mathe-Schlange",
    blurb: "Steuern Sie die Schlange zur richtigen Lösung der Aufgabe – eine falsche Zahl beendet das Spiel.",
    page: {
      title: "Mathe-Schlange: Fressen Sie die richtige Lösung",
      description:
        "Die Mathe-Schlange ist Snake mit Rechenaufgaben: Steuern Sie sie zur richtigen Lösung, eine falsche Zahl beendet das Spiel. Regeln, Tipps, Nutzen.",
      h1: "Mathe-Schlange: Snake mit Rechenaufgaben",
      cluster: "Mathe-Schlange · Snake mit Rechenaufgaben",
      lead:
        "Das klassische Snake mit einem Dreh: Über dem Feld steht eine Rechenaufgabe, und die Schlange muss die richtige Lösung fressen. Beißen Sie in die falsche Zahl, ist das Spiel vorbei.",
      howToPlay: [
        { title: "Lösen", text: "Rechnen Sie die Aufgabe in der Sprechblase aus." },
        { title: "Steuern", text: "Mit den Richtungstasten lenken Sie die Schlange zur richtigen Lösung." },
        { title: "Kein Fehler", text: "Eine falsche Zahl beendet das Spiel sofort." },
        { title: "Wachsen", text: "Jede richtige Antwort bringt eine neue Aufgabe und eine längere Schlange. Wände lassen Sie auf die andere Seite durch, aber sich selbst beißen ist verboten." },
      ],
      sections: [
        {
          id: "zwei-aufgaben",
          h2: "Zwei Aufgaben gleichzeitig",
          blocks: [
            {
              t: "p",
              text: "Das Spiel zwingt Sie, gleichzeitig zu rechnen und einen Weg zu planen. Anhalten und nachdenken geht nicht: Die Schlange bewegt sich ständig, die Antwort muss also kommen, während Sie schon steuern. Später werden die Aufgaben schwerer und die Schlange schneller und länger.",
            },
            {
              t: "p",
              text: "Deshalb passieren die Fehler hier öfter beim Weg als beim Rechnen: Während Sie die Lösung suchen, müssen Sie wissen, wo Kopf und Schwanz sind und welcher Weg zur richtigen Zahl noch frei ist. Kopfrechnen und Wegplanung kämpfen um dieselbe Aufmerksamkeit.",
            },
            {
              t: "compare",
              good: { title: "Lässt sich korrigieren", items: ["Eine falsche Abbiegung", "Ein langer Umweg", "Durch die Wand gehen"] },
              bad: { title: "Spielende", items: ["Eine falsche Zahl fressen", "Sich in den Schwanz beißen"] },
            },
            shot("Mathe-Schlange", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tipps",
          h2: "Tipps",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Erst lösen, dann steuern", text: "Eine falsche Abbiegung lässt sich korrigieren, eine falsche Zahl nicht." },
                { title: "Die Wände nutzen", text: "Auf der einen Seite hinaus und auf der anderen hinein ist oft der kürzeste Weg." },
                { title: "Auf den Schwanz achten", text: "Wenn die Schlange wächst, legen Sie die Schleife so, dass Platz für die nächste Wendung bleibt." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-Spiel",
              text: "Premium-Spiele sind im Premium-Abo enthalten. Ein guter Einstieg ist „Schnelles Rechnen“ – der kostenlose Kopfrechentrainer.",
            },
          ],
        },
      ],
      faq: [
        { q: "Welche Mathe steckt in der Schlange?", a: "Schnelles Kopfrechnen, das im Lauf des Spiels schwerer wird." },
        { q: "Was unterscheidet sie vom normalen Snake?", a: "Die Steuerung ist dieselbe, aber es gibt nur ein richtiges „Futter“ – die richtige Lösung der Aufgabe. Jede andere Zahl beendet das Spiel, also erst rechnen, dann steuern." },
        { q: "Ist die Mathe-Schlange kostenlos?", a: "Es ist ein Premium-Spiel und im Premium-Abo enthalten. Die kostenlose Alternative ist „Schnelles Rechnen“." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spiegelschrift lesen ─────────────────────────
  {
    key: "mirror-reading",
    slug: "spiegelschrift-lesen",
    name: "Spiegelschrift lesen",
    blurb: "Lesen Sie einen gespiegelten Text und beantworten Sie eine Frage dazu.",
    page: {
      title: "Spiegelschrift lesen: Text spiegelverkehrt und kopfüber",
      description:
        "Spiegelschrift lesen in Brainura: Ein kurzer Text ist gespiegelt oder steht kopf, danach kommt eine Frage. Warum das schwer ist und wie es schneller geht.",
      h1: "Spiegelschrift lesen: Text spiegelverkehrt und kopfüber",
      cluster: "Spiegelschrift · Spiegelschrift lesen · spiegelverkehrt lesen",
      lead:
        "Ein kurzer Text steht in Spiegelschrift, wie im Spiegel. Lesen Sie ihn, bevor die Zeit abläuft, und beantworten Sie eine Frage dazu. Das Spiel hat einen Bruder – „Auf dem Kopf lesen“, bei dem der Text kopfüber steht.",
      howToPlay: [
        { title: "Lesen", text: "Lesen Sie den gespiegelten Text aufmerksam. Sie haben so viel Zeit, wie Ihr Level erlaubt." },
        { title: "Antworten", text: "Beantworten Sie eine Frage zum Gelesenen." },
        { title: "Wachsen", text: "Auf hohen Leveln verblassen einige Wörter, die Buchstaben rücken zusammen und der Text neigt sich." },
      ],
      sections: [
        {
          id: "warum-schwer",
          h2: "Warum spiegelverkehrtes Lesen schwer ist",
          blocks: [
            { t: "p", text: "Ein geübter Leser erkennt ein Wort mit einem Blick als Ganzes. Spiegeln Sie den Text, bricht diese Abkürzung zusammen:" },
            {
              t: "ul",
              items: [
                "Buchstaben wie **b** und **d**, **p** und **q** verwandeln sich ineinander;",
                "vertraute Wortbilder verschwinden;",
                "die Augen müssen von rechts nach links wandern.",
              ],
            },
            {
              t: "p",
              text: "Sie werden langsamer und lesen fast Buchstabe für Buchstabe, dann geht es nach und nach schneller, wenn die gespiegelten Formen vertraut werden. Und weil nach dem Text Fragen kommen, reicht Entziffern nicht: Den Inhalt müssen Sie behalten, während die Aufmerksamkeit bei den Buchstaben ist.",
            },
            shot("Spiegelschrift lesen", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "zwei-spiele",
          h2: "Zwei Spiele – zwei Drehungen",
          blocks: [
            {
              t: "table",
              head: ["Spiel", "Wie der Text gedreht ist", "Zugang"],
              rows: [
                ["**Auf dem Kopf lesen**", "Kopfüber", "Kostenlos"],
                ["**Dieses Spiel**", "Von links nach rechts gespiegelt", "Premium"],
              ],
            },
            {
              t: "quote",
              text: "Der berühmteste Meister der Spiegelschrift ist Leonardo da Vinci: Er füllte seine Notizbücher in gespiegelter Handschrift von rechts nach links.",
            },
          ],
        },
        {
          id: "tipps",
          h2: "So lesen Sie Spiegelschrift schneller",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rechts beginnen", text: "Suchen Sie den Zeilenanfang und lesen Sie in Häppchen von zwei, drei Wörtern." },
                { title: "Auf den Sinn stützen", text: "Ist das Thema klar, lassen sich viele Wörter an den ersten Buchstaben erraten." },
                { title: "Nicht zurückspringen", text: "Lesen Sie weiter: Die Fragen betreffen das Wesentliche, nicht jedes Wort." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "Und wie schnell lesen Sie normalen Text?",
              text: "Testen Sie Ihre Lesegeschwindigkeit kostenlos: Wörter pro Minute und eine Prüfung des Verständnisses.",
              button: "Zum Test",
            },
          ],
        },
      ],
      faq: [
        { q: "Ist es sinnvoll, Spiegelschrift zu lesen?", a: "Es ist eine lustige Art, eine automatische Fähigkeit wieder schwer zu machen, und mit Übung lesen Sie schneller. Belege, dass es das Lesen oder Denken allgemein verbessert, gibt es nicht – sehen Sie es als Herausforderung." },
        { q: "Was ist der Unterschied zum Schreiben in Spiegelschrift?", a: "Es sind zwei Seiten derselben Sache: Beim Spiegelschreiben schreibt man mit gespiegelter Handschrift, wie Leonardo, hier lesen Sie solchen Text." },
        { q: "Sind die Lesespiele kostenlos?", a: "„Auf dem Kopf lesen“ ist kostenlos, „Spiegelschrift lesen“ gehört zu Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-Test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-test",
    name: "Bourdon-Test",
    blurb: "Der Durchstreichtest nach Bourdon als Spiel: Finden und zählen Sie alle Ziele im Raster.",
    page: {
      title: "Bourdon-Test online: der Durchstreichtest als Spiel",
      description:
        "Der Bourdon-Test als Spiel: Zielbuchstaben, Ziffern, Würfelaugen oder Sternbilder im Raster finden und zählen. Aufbau und wie Sie Fehler vermeiden.",
      h1: "Bourdon-Test: der Klassiker als Spiel",
      cluster: "Bourdon-Test · Durchstreichtest · Konzentrationstest",
      lead:
        "Der Bourdon-Test in Brainura: ein Raster voller Zeichen und ein Ziel. Gehen Sie das Raster aufmerksam durch, zählen Sie jedes Vorkommen des Ziels und wählen Sie die richtige Zahl, bevor die Zeit abläuft.",
      howToPlay: [
        { title: "Ziel ansehen", text: "Über dem Raster steht ein Buchstabe, eine Ziffer, eine Würfelseite oder ein Sternbild." },
        { title: "Durchsehen und zählen", text: "Zählen Sie jedes Vorkommen des Ziels im Raster." },
        { title: "Zahl wählen", text: "Wählen Sie die richtige Anzahl unter den Antworten." },
        { title: "Rechtzeitig sein", text: "Antworten Sie, bevor die Zeit abläuft. Auf hohen Leveln sind die Raster dichter und die Zeichen ähnlicher." },
      ],
      sections: [
        {
          id: "modi",
          h2: "Vier Modi",
          blocks: [
            {
              t: "table",
              head: ["Modus", "Was Sie zählen", "Worin die Schwierigkeit liegt"],
              rows: [
                ["**Buchstaben**", "Den Zielbuchstaben", "Ähnliche Buchstaben, etwa b und d"],
                ["**Ziffern**", "Die Zielziffer", "Ähnliche Ziffern, etwa 6 und 9"],
                ["**Würfelaugen**", "Eine Würfelseite", "Mit einem Blick fünf Augen von sechs unterscheiden"],
                ["**Sternbilder**", "Ein Muster aus Sternen", "Muster statt Zeichen"],
              ],
            },
            shot("Bourdon-Test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "ueber",
          h2: "Was ist der Bourdon-Test?",
          blocks: [
            {
              t: "p",
              text: "Die Aufgabe geht auf den französischen Psychologen **Benjamin Bourdon** zurück, der Ende des 19. Jahrhunderts einen Test mit dem Durchstreichen von Buchstaben beschrieb. Seine Varianten – **Durchstreichtests** – werden in der Psychologie bis heute genutzt, um die Ausdauer und Selektivität der Aufmerksamkeit zu beobachten: wie gleichmäßig jemand das Material durchgeht, ohne Ziele zu übersehen oder Falsches zu markieren.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Ein Spiel, keine Diagnostik",
              text: "In Schulen und bei Psychologen ist das ein Untersuchungsinstrument nach strenger Methodik. Hier ist es ein Spiel für Erwachsene zum Üben: Als Konzentrationstest taugt das Ergebnis nicht.",
            },
          ],
        },
        {
          id: "tipps",
          h2: "So kommen Sie ohne Fehler durch den Durchstreichtest",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Nach einem Schema durchgehen", text: "Zeile für Zeile, wie beim Lesen. Sprünge durchs Raster sind die Hauptquelle für Auslassungen und Doppelzählungen." },
                { title: "Im Kopf mitzählen", text: "Zählen Sie unterwegs mit, statt die Summe auf einen Blick sehen zu wollen." },
                { title: "Ähnliche prüfen", text: "Ein schneller zweiter Blick ist billiger als eine falsche Antwort." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Noch eine klassische Aufmerksamkeitsaufgabe",
              text: "Der Stroop-Test: Nennen Sie die Farbe, nicht das Wort, und messen Sie Ihren Interferenzeffekt.",
              button: "Online ausprobieren",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Was misst der Durchstreichtest?", a: "Die Ausdauer und Selektivität der Aufmerksamkeit: die Fähigkeit, lange und genau ein Ziel zwischen ablenkenden Zeichen zu suchen. Die Spielversion dient dem Üben, nicht der Bewertung." },
        { q: "Sind Bourdon-Test und Durchstreichtest dasselbe?", a: "Der Bourdon-Test ist die bekannteste Variante des Durchstreichtests. Es gibt weitere, etwa mit Landolt-Ringen oder den in Deutschland verbreiteten Test d2." },
        { q: "Ist der „Bourdon-Test“ kostenlos?", a: "Es ist ein Premium-Spiel und im Premium-Abo enthalten." },
      ],
      updated: U,
    },
  },
];
