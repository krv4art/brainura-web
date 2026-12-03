// Norske spillsider (03.12.2026, samme sett som EN/DA). Kjerner — docs/growth/seo/pages/games/<key>.nb.md.
// Mekanikk som på de engelske sidene (sjekket mot appens kode). Spillnavn som i appen
// (lib/models/brain_training/exercise_names/nb.dart). Bokmål, tiltale «du»; regnetegn: divisjon «:», tusener med mellomrom.
// 🔒 «Memory» er et varemerke: kortspillet heter «Huskespill», som i appen.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-03";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Spillets navn er ofte hovedsøkeordet: ikke gjenta det i alt/bildetekst, på en kort side blir det keyword stuffing.
  alt: "Skjermbilde av spillet i appen Brainura",
  caption: "Slik ser spillet ut i appen Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять норвежский интерфейс (capture_web.py --lang nb).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-spill",
  text: "Premium-spill inngår i Premium-abonnementet.",
};

/** Testenes norske adresser (ingen norsk lesehastighetstest). */
export const T = {
  memory: "/kognitive-tester/hukommelsestest",
  reaction: "/kognitive-tester/reaksjonstest",
  schulte: "/kognitive-tester/schulte-tabell",
  stroop: "/kognitive-tester/stroop-test",
};

export const NB_GAMES: LocalizedGame[] = [
  // ───────────────────────── Anagram (Anagrammer) ─────────────────────────
  {
    key: "anagrams",
    slug: "anagram",
    name: "Anagrammer",
    blurb: "Lag et ord av de blandede bokstavene før tiden renner ut.",
    page: {
      title: "Anagram: lag ord av bokstaver mot klokka",
      description:
        "Anagram som spill for voksne: lag ord av bokstaver mens tiden går. Hva et anagram er, hvordan nivåene virker, og knep for å løse bokstavgåter raskere.",
      h1: "Anagram: et spill der du lager ord av bokstaver",
      cluster: "anagram · lage ord av bokstaver · anagram norsk",
      lead:
        "I dette spillet får du en håndfull blandede bokstaver og leter etter ordet som skjuler seg i dem, før tiden renner ut. Hvert anagram tar bare et øyeblikk, men det er vanskelig å slutte.",
      howToPlay: [
        { title: "Se", text: "Se på de blandede bokstavene, og finn ordet de danner." },
        { title: "Skriv", text: "Skriv svaret ditt, og bekreft." },
        { title: "Hint", text: "På de første 50 nivåene kan du be om et hint." },
        { title: "Raskt", text: "Hvert ord har sin egen tidtaker. Løs så mange du kan." },
      ],
      sections: [
        {
          id: "nivaer",
          h2: "Slik blir oppgavene vanskeligere",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Ord", "Hva som endrer seg"],
              rows: [
                ["1–10", "Enkle hverdagsord", "Rundt ett minutt per ord"],
                ["11–30", "Middels vanskelige", "Mindre tid"],
                ["31–40", "Vanskelige", "Enda mindre tid"],
                ["41–50", "Vanskelige", "**Ekstra bokstaver** som ikke hører til ordet"],
                ["51+", "Vanskelige", "Ekstra bokstaver, **ingen hint**, øverst under 20 sekunder"],
              ],
            },
            {
              t: "p",
              text: "Fra nivå 41 skal du ikke bruke alle synlige bokstaver, fra 51 er det ingen hjelp. Til sammen gjør de et avslappet ordspill til en ordentlig prøve på ordforrådet under tidspress.",
            },
            shot("Anagrammer", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "raskere",
          h2: "Lage ord av bokstaver raskere: fire knep",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Se etter sammensetninger", text: "Norsk er fullt av sammensatte ord. Ser du et kort, kjent ord i bokstavene, så legg det til side: resten er ofte den andre delen." },
                { title: "Legg endelser til side", text: "Se etter -ing, -het, -lig, -else, -ene. Igjen blir en kort, enkel stamme." },
                { title: "Se etter bokstavkombinasjoner", text: "Kombinasjoner som sk, st, nd, ng og kj hører ofte sammen. Prøv dem i begynnelsen eller slutten av ordet." },
                { title: "Høyt", text: "Bokstaver du uttaler i ny rekkefølge, avslører ordet raskere enn konsentrert stirring." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Et løst eksempel",
              text: "**BUEREGN** → legg REGN til side → B, U, E blir igjen → **BUE** + REGN = **REGNBUE**.",
            },
          ],
        },
        {
          id: "hvorfor",
          h2: "Anagram norsk: hvorfor bokstavspill gjør hjernen glad",
          blocks: [
            {
              t: "p",
              text: "Å blande bokstaver og lage et ord av dem tvinger deg til å lete etter ordet i hukommelsen på en uvanlig måte: ikke fra betydning til ord, men fra en håndfull bokstaver til ordet som gjemmer seg i dem. Nettopp letingen gjør øyeblikket da du finner det, så tilfredsstillende. Ordene i spillet er norske hverdagsord, med æ, ø og å.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regelmessig spill gjør letingen etter bokstavkombinasjoner og ord raskere. En god vane, ingen terapi: ifølge forskningen på hjernetrening blir framgangen særlig værende i oppgaven du har øvd på.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hva er et anagram?", a: "Et ord eller en setning du får ved å bytte om på bokstavene i et annet ord og bruke hver bokstav én gang. «Regn» og «gren» er anagrammer av hverandre, akkurat som «lese» og «sele»." },
        { q: "Er det en tidsgrense?", a: "Ja. Hvert ord har sin egen tidtaker: rundt ett minutt på lette nivåer og under 20 sekunder på de høyeste." },
        { q: "Er dette en anagramløser?", a: "Nei, det er et spill: ordet finner du selv. Verktøy som lager ord av bokstaver for deg, er noe annet." },
        { q: "Kan jeg spille med en gang?", a: "Ja, på denne siden er det en versjon på 60 sekunder der du lager så mange ord du rekker." },
        { q: "Er Anagrammer gratis?", a: "Ja, «Anagrammer» er et av de gratis spillene i Brainura, uten reklame." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Huskespill ─────────────────────────
  {
    key: "card-match",
    slug: "huskespill",
    name: "Huskespill",
    blurb: "Snu kortene, og finn alle parene som hører sammen.",
    page: {
      title: "Huskespill på nett for voksne: finn parene",
      description:
        "Huskespill på nett for voksne: husk kortene, snu to om gangen, og finn alle par. Rutenett fra 4×4 til 8×8 og tips for å huske flere kort.",
      h1: "Huskespill på nett for voksne",
      cluster: "huskespill · finn par · huskespill for voksne",
      lead:
        "Det klassiske huskespillet for voksne: i noen sekunder ser du kortene med bildesiden opp, så snur du to om gangen og leter etter alle parene med så få feil som mulig. På denne siden kan du spille med en gang.",
      howToPlay: [
        { title: "Husk", text: "I starten av runden ligger alle kortene med bildesiden opp et kort øyeblikk. Husk så mange du kan." },
        { title: "Snu to", text: "Kortene snus. Trykk på to for å snu dem." },
        { title: "Par eller hint", text: "Er de like, blir de liggende. Ellers snus de tilbake, men nå kjenner du to plasser til." },
        { title: "Rydd bordet", text: "Finn alle parene med så få feil som mulig: færre bom, bedre resultat." },
      ],
      sections: [
        {
          id: "nivaer",
          h2: "Slik vokser nivåene",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "par: fra rutenett 4×4 til 8×8" },
                { value: "3 s → 1 s", label: "til å huske før kortene snus" },
                { value: "Gratis", label: "i appen, uten reklame" },
              ],
            },
            {
              t: "table",
              head: ["Rutenett", "Par", "Hva du trenger"],
              rows: [
                ["**4×4**, nivå 1", "8", "Kortene er lette å huske."],
                ["Mellomstore rutenett", "flere trinn for trinn", "Husk noen kort sikkert i stedet for alle vagt."],
                ["**8×8**, høye nivåer", "32", "Metode: se rad for rad, og hold fast på hvert kort du har sett."],
              ],
            },
            {
              t: "p",
              text: "Nivået følger resultatet ditt: spiller du godt, stiger det, en dårligere dag synker det litt. På store rutenett skal du ikke snu et tilfeldig kort hvis du allerede kjenner et sikkert par.",
            },
            shot("Huskespill", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tips",
          h2: "Finn par raskere: slik husker du flere kort",
          blocks: [
            {
              t: "ul",
              items: [
                "**Lite, men sikkert.** Husk én rad eller ett hjørne under forhåndsvisningen. Den som vil fange hele rutenettet, husker som regel ingenting sikkert.",
                "**Sett ord på det du ser.** «Katt, øverst til venstre» sagt inni hodet sitter bedre enn bildet alene.",
                "**Kantene først.** Hjørner og kanter er lettere å huske enn ruter midt i et stort rutenett.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Knepet med det «gratis paret»",
              text: "Kjenner du ikke noe par? Snu først et **nytt kort** som du ikke har sett. Passer det til et kort du husker, er paret ditt.",
            },
          ],
        },
        {
          id: "hva-trener",
          h2: "Hva huskespill for voksne trener",
          blocks: [
            {
              t: "p",
              text: "Spillet trekker på det **visuelle arbeidsminnet**, korttidslageret for hvordan noe så ut og hvor det lå. Hver bom legger til et kort og en plass som du må holde fast på til du finner paret.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Slike kortspill forbedrer hukommelsen i hverdagen.",
                  fact: "Øvelse forbedrer pålitelig poengene dine i spillet; bevis for at det smitter over på hukommelsen i hverdagen, mangler nesten helt.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Hvor stort er hukommelsesspennet ditt?",
              text: "Ta den gratis hukommelsestesten på nett: sifre forlengs og baklengs eller en rekke i et rutenett.",
              button: "Til testen",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvordan spiller man huskespill?", a: "Alle kortene ligger med baksiden opp. Hver tur snur du to: er de like, tar du paret; ellers snur du dem tilbake og husker hvor de lå. Spillet er over når alle parene er funnet." },
        { q: "Passer det for voksne?", a: "Ja: det er en enkel og morsom måte å prøve den visuelle korttidshukommelsen på, og store rutenett utfordrer også erfarne spillere. Regn med framgang i spillet; løfter om bedre hukommelse i hverdagen bekreftes ikke av forskningen." },
        { q: "Hvor mange kort er det i spillet?", a: "I Brainura begynner spillet med 16 kort (8 par), og på de høyeste nivåene er det 64 (32 par)." },
        { q: "Er det gratis?", a: "Ja. Det er ett av Brainuras 13 gratis spill, uten reklame. På denne siden kan du også spille direkte på nett." },
        { q: "Hva er den beste strategien?", a: "Husk noen plasser ordentlig under forhåndsvisningen, snu nye kort før du gjetter, og ta et kjent par med en gang. På store rutenett slår metode tilfeldighet." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Slå sammen tall) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-spill",
    name: "Slå sammen tall",
    blurb: "Skyv brikkene, slå sammen like tall, og nå så høyt du kan.",
    page: {
      title: "2048 spill: regler, strategi og tips",
      description:
        "Spill 2048 online: hvordan spillet virker, hvordan brikkene slås sammen, og hjørnestrategien som vinner. «Slå sammen tall» uten tidtaker og uten reklame.",
      h1: "2048 spill: regler, strategi, rekord",
      cluster: "2048 spill · 2048 online · 2048 strategi",
      lead:
        "I 2048 skyver du alle brikkene på én gang, like tall smelter sammen til summen sin, og målet er en så stor brikke som mulig før brettet blir fullt. Den viktigste strategien er enkel: hold den største brikken i et hjørne.",
      howToPlay: [
        { title: "Skyv", text: "Med piltastene skyver du alle brikkene på én gang i én retning." },
        { title: "Slå sammen", text: "To like brikker som støter sammen, blir én brikke med dobbel verdi: 2 + 2 = 4, 4 + 4 = 8 og så videre." },
        { title: "Ny brikke", text: "Etter hvert trekk dukker en liten ny brikke opp på en tom rute." },
        { title: "Stadig høyere", text: "Spillet slutter når ingen trekk endrer brettet. Resultatet ditt er den største brikken din." },
      ],
      sections: [
        {
          id: "poeng",
          h2: "2048 spill i Brainura: poeng og stjerner",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "brikke for ★" },
                { value: "512", label: "brikke for ★★" },
                { value: "1024", label: "brikke for ★★★" },
              ],
            },
            {
              t: "p",
              text: "I Brainuras versjon er det ingen nivåer: hvert parti er den samme gåten, og vanskelighetsgraden ligger i brettet. **Det er ingen tidtaker og ingen grense for antall trekk**, så «Slå sammen tall» er Brainuras rolige spill. Det belønner den som tenker et par trekk fram, ikke raske reflekser.",
            },
            shot("Slå sammen tall", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategi",
          h2: "2048 strategi: slik vinner du",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Velg et hjørne", text: "Hold den største brikken din der. Nesten hvert godt parti bygges rundt et hjørne, med de store tallene langs én kant." },
                { title: "Spill med to–tre retninger", text: "Noen ganger må du ut av hjørnet: da kan en liten brikke ta plassen til den store." },
                { title: "Hold kanten full", text: "Er raden med store brikker alltid full, ødelegger sidetrekk ikke ordenen." },
                { title: "Slå sammen små brikker tidlig", text: "Løse toere og firere fyller brettet raskt og avslutter spillet." },
              ],
            },
            {
              t: "compare",
              good: { title: "Gjør", items: ["Bygg en synkende rad langs én kant", "Tenk ett trekk fram før hvert skyv", "Rydd små brikker av veien tidlig"] },
              bad: { title: "Unngå", items: ["Å skyve i alle fire retninger", "Å ta den store brikken ut av hjørnet", "Å la små brikker hope seg opp"] },
            },
          ],
        },
        {
          id: "eksempel",
          h2: "Slik slås brikkene sammen: et eksempel",
          blocks: [
            {
              t: "table",
              head: ["Trekk", "Rad på brettet", "Hva som skjer"],
              rows: [
                ["Start", "2 · 2 · 4 · 8", "Fire brikker på én rad"],
                ["Venstre", "4 · 4 · 8 · —", "De to toerne blir en firer, resten glir"],
                ["Venstre igjen", "8 · 8 · — · —", "De to firerne blir en åtter"],
                ["Venstre igjen", "16 · — · — · —", "De to åtterne blir seksten"],
              ],
              note: "En brikke slås sammen høyst én gang per trekk, derfor tar denne kjeden tre trekk.",
            },
          ],
        },
        {
          id: "historie",
          h2: "2048 online: hvor spillet kommer fra",
          blocks: [
            {
              t: "p",
              text: "Spill med brikker som smelter sammen, ble enormt populære i 2014, etter et nettspill med åpen kildekode og brikken 2048 som mål, inspirert av tidligere mobilspill. Reglene lærer du på noen sekunder, planleggingen viser seg å være overraskende dyp.",
            },
          ],
        },
      ],
      faq: [
        { q: "Er «Slå sammen tall» det samme som 2048?", a: "Reglene er de samme: skyv, slå sammen like tall, og ikke la brettet bli fullt. I Brainura får du stjerner for brikkene 256, 512 og 1024, ikke bare for 2048." },
        { q: "Er det en tidtaker?", a: "Nei. Ingen tidtaker og ingen grense for antall trekk: du kan tenke gjennom hvert trekk i ro og mak." },
        { q: "Hva er rekorden i 2048?", a: "Brikken 2048 er bare det klassiske målet: med god hjørnestrategi kan brettet nå mye høyere tall, og erfarne spillere når brikker som 4096 og 8192. I Brainura er ditt eget rekordtall det som teller." },
        { q: "Hvordan vinner man, og hvilken strategi er best?", a: "Hold den største brikken i et hjørne, bygg en synkende rad langs den kanten, og unngå trekk som tar den store brikken ut av hjørnet." },
        { q: "Er spillet gratis?", a: "Ja, «Slå sammen tall» er gratis i Brainura og uten reklame. Og på denne siden spiller du 2048 online med en gang." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-regler",
    name: "Sudoku",
    blurb: "Klassisk 9×9, diagonal sudoku og partall-oddetall-sudoku, uten reklame.",
    page: {
      title: "Sudoku regler: slik løser du sudoku med 3 teknikker",
      description:
        "Sudoku regler, de tre mest nyttige teknikkene for å løse sudoku og nivåene. Sudoku uten reklame i Brainura: klassisk, diagonal og partall-oddetall.",
      h1: "Sudoku regler og tre teknikker som teller",
      cluster: "sudoku regler · løse sudoku · diagonal sudoku",
      lead:
        "Sudoku regler er enkle: fyll hver rad, hver kolonne og hver 3×3-boks med tallene 1 til 9 uten gjentakelser. Begynn med rutene der bare ett tall passer, og se så etter tall som bare har én plass igjen i boksen sin: slik løser du de fleste oppgavene.",
      howToPlay: [
        { title: "Fyll rutenettet", text: "I hver rad, kolonne og 3×3-boks står tallene 1 til 9." },
        { title: "Ingen gjentakelser", text: "Et tall kan ikke stå to ganger i en rad, kolonne eller boks." },
        { title: "Som du vil", text: "Først ruten og så tallet, eller først tallet og så rutene. Tallpanelet sitter rett under rutenettet." },
        { title: "Notater og angre", text: "Noter kandidater, og angre hvert trekk. Et feil tall forsvinner fra rutenettet." },
      ],
      sections: [
        {
          id: "lose",
          h2: "Utover sudoku regler: tre teknikker for å løse sudoku",
          blocks: [
            {
              t: "table",
              head: ["Teknikk", "Slik virker den"],
              rows: [
                ["**Skjult singel**", "Se på ett tall om gangen. Kan 7 i en boks bare stå ett sted, hører det hjemme der, selv om ruten har andre kandidater."],
                ["**Naken singel**", "Er det bare ett mulig tall igjen i en rute, så skriv det inn."],
                ["**Par**", "To ruter i en rad der bare de samme to tallene passer: de tallene stryker du i resten av raden."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tips til variantene",
              text: "I diagonal sudoku er diagonalene to ekstra «rader»: sjekk dem på samme måte. I partall-oddetall-sudoku halverer merket «partall» eller «oddetall» kandidatene i en rute, allerede før du begynner.",
            },
          ],
        },
        {
          id: "varianter",
          h2: "Reglene i variantene: fra lett til diagonal",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Oppgave", "Hva som endrer seg"],
              rows: [
                ["1–10", "Klassisk", "46 gitte tall, ingen tidtaker: det holder å se nøye etter"],
                ["11–30", "Klassisk", "Færre gitte tall, en tidsgrense kommer til"],
                ["31–50", "**Diagonal sudoku**", "Også de to hoveddiagonalene inneholder tallene 1 til 9"],
                ["fra 51", "**Partall-oddetall-sudoku**", "Hver tomme rute er merket som partall eller oddetall"],
                ["Høyest", "Blandet", "Skiftende versjoner, knapt flere enn tjue gitte tall"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklamer, ingen i det hele tatt" },
                { value: "1", label: "løsning per oppgave, funnet med logikk" },
                { value: "Gratis", label: "ett av 13 gratis spill" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "hvorfor",
          h2: "Hva er sudoku bra for?",
          blocks: [
            {
              t: "p",
              text: "Sudoku krever ingen regnestykker, bare logikk: hvert tall du skriver inn, er en liten slutning. En rolig og oppslukende måte å konsentrere seg på i noen minutter. Som i alle gåter ligger gevinsten særlig i selve spillet; at den overføres til andre ferdigheter, er ikke bevist. Og ser du etter en sudoku-app uten reklame og med notater, så har Brainura en.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Killer sudoku, jigsaw sudoku og teknikker som X-wing hører til de vanskeligere grenene av sjangeren. Til hverdags rekker de tre teknikkene ovenfor langt.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hva er reglene i sudoku?", a: "Rutenettet på 9×9 er delt i ni bokser på 3×3. I hver rad, hver kolonne og hver boks skal hvert tall fra 1 til 9 stå nøyaktig én gang." },
        { q: "Hvordan løser man sudoku raskt?", a: "Fyll først alle ruter med én enkelt kandidat, og se så etter skjulte singler, tall for tall. Notater sparer deg for å huske kandidatene, og angreknappen tar bort frykten for feil." },
        { q: "Finnes det en sudoku-app uten reklame?", a: "Brainura har ingen reklame. Sudoku er gratis, akkurat som 12 andre spill; Premium låser opp resten av de 26 spillene." },
        { q: "Hva er diagonal sudoku?", a: "En variant der ikke bare rader, kolonner og bokser, men også de to hoveddiagonalene inneholder hvert tall fra 1 til 9 nøyaktig én gang." },
        { q: "Har hver sudoku en løsning?", a: "Ja, hver oppgave har nøyaktig én løsning, og den finner du med logikk." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ordgrupper ─────────────────────────
  {
    key: "word-groups",
    slug: "ordgrupper",
    name: "Ordgrupper",
    blurb: "Del ordene på brettet i skjulte grupper.",
    page: {
      title: "Ordgrupper: ordspill med skjulte grupper",
      description:
        "Ordspillet «Ordgrupper» i Brainura: del 16 ord i skjulte grupper. Feller passer i to grupper. Regler og tips for å løse brettet.",
      h1: "Ordgrupper: finn de skjulte gruppene",
      cluster: "ordgrupper · ordspill · ordassosiasjon",
      lead:
        "Hvert ord på brettet hører til nøyaktig én skjult gruppe, og oppgaven din er å finne dem alle. Haken: noen ord ser ut til å passe i to grupper på én gang.",
      howToPlay: [
        { title: "Se på brettet", text: "Hvert ord hører til en skjult gruppe." },
        { title: "Velg en gruppe", text: "Trykk på ordene i en gruppe. Gruppen låses når du velger det siste ordet." },
        { title: "Bom?", text: "Et feil valg blinker rødt og fjernes." },
        { title: "Høyere nivåer", text: "Senere kommer ekstra ord uten gruppe, nærliggende kategorier og en tidtaker." },
      ],
      sections: [
        {
          id: "vanskelighet",
          h2: "Hvor vanskelighetsgraden kommer fra: feller og nære kategorier",
          blocks: [
            { t: "p", text: "Her vokser vanskelighetsgraden ikke med antallet ord, men med **fellene**:" },
            {
              t: "ul",
              items: [
                "**Ord med to betydninger**, som troverdig passer i to kategorier på samme brett.",
                "**Nærliggende kategorier**, der betydningene nesten overlapper.",
                "**Ekstra ord**, som ikke hører til noen gruppe.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Den opplagte gruppen er ofte en felle",
              text: "Se først etter en gruppe uten tvilsomme ord, og spar de fristende til slutt.",
            },
            shot("Ordgrupper", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "eksempler",
          h2: "Ordspill med dobbel bunn: eksempler på feller",
          blocks: [
            {
              t: "table",
              head: ["Ord", "Hvilke grupper det kan passe i"],
              rows: [
                ["**MUS**", "Dyr, eller datautstyr"],
                ["**KRONE**", "Valutaer, eller deler av et tre"],
                ["**FIL**", "Verktøy, eller noe på datamaskinen"],
                ["**RIS**", "Kornsorter, eller kritikk («ris og ros»)"],
              ],
              note: "Eksempelord, ikke en bit av et ekte brett: de viser hvordan en dobbel betydning blir en felle.",
            },
          ],
        },
        {
          id: "lose",
          h2: "Slik løser du et brett",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Finn de entydige ordene", text: "Et ord med én betydning avslører kategorien sin med sikkerhet." },
                { title: "Se etter doble betydninger", text: "Ord som kan være både substantiv og verb eller passe til to temaer, er fellene." },
                { title: "Tell", text: "Ser en gruppe ut til å være ett ord for stor, hører ett av ordene til en annen gruppe." },
                { title: "Det vanskeligste til slutt", text: "Når resten ligger på plass, løser det seg ofte av seg selv." },
              ],
            },
          ],
        },
        {
          id: "sprak",
          h2: "Et eget ordspill for hvert språk",
          blocks: [
            {
              t: "p",
              text: "Ordbankene er ikke oversettelser. Hvert språk har sine egne, spesielt skrevne ord og kategorier, fordi gode feller bare virker innenfor ett språk: ordspill og doble betydninger overlever sjelden en oversettelse. Den norske banken bygger på norske ord med flere betydninger.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hva er et ordassosiasjonsspill?", a: "Et spill der ordene henger sammen gjennom betydning: en kategori, et tema eller en felles egenskap. I «Ordgrupper» deler du ordene på brettet i gruppene de hører til." },
        { q: "Hvorfor passer et ord i to grupper?", a: "Med vilje. Ord som ser ut til å høre til to kategorier, er den viktigste kilden til vanskelighet. Men bare én inndeling setter hvert ord i riktig gruppe." },
        { q: "Er «Ordgrupper» gratis?", a: "Ja, «Ordgrupper» er gratis i Brainura og uten reklame." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mattekryssord (Mattekryss) ─────────────────────────
  {
    key: "math-cross",
    slug: "mattekryssord",
    name: "Mattekryss",
    blurb: "Plasser tallene slik at alle regnestykkene går opp, i radene og i kolonnene.",
    page: {
      title: "Mattekryssord: regler og tips for å løse",
      description:
        "Mattekryssord for voksne: plasser tallene fra lageret slik at alle regnestykkene går opp. Regler, regnerekkefølge, tips og nivåer.",
      h1: "Mattekryssord: regler og tips",
      cluster: "mattekryssord · mattegåter · tallkryssord",
      lead:
        "«Mattekryss» er et mattekryssord: hver rad og hver kolonne er et regnestykke, og tallene fra lageret skal inn i de tomme rutene slik at alle likningene går opp. Hvert tall i lageret bruker du nøyaktig én gang.",
      howToPlay: [
        { title: "Se på rutenettet", text: "Hver rad og hver kolonne er et regnestykke." },
        { title: "Plasser et tall", text: "Trykk på et tall i lageret og deretter på en tom rute." },
        { title: "Hvert tall én gang", text: "Trykk på et plassert tall for å fjerne det. Et feil tall går tilbake til lageret." },
        { title: "Fra venstre mot høyre", text: "Regnestykker leses fra venstre mot høyre og ovenfra og ned, uten at ganging går foran." },
      ],
      sections: [
        {
          id: "eksempel",
          h2: "Et eksempel, løst steg for steg",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rad: □ + 4 = 9", text: "Bare ett tall mangler, og det ser du med en gang: 9 − 4 = **5**." },
                { title: "Kolonne: 5 × □ = 15", text: "Femmeren står allerede i krysset, så i den tomme ruten kommer **3**." },
                { title: "Sjekk lageret", text: "Er det bare ett 3-tall i lageret, er ruten klar, og du går videre med de andre tallene." },
              ],
            },
            { t: "p", text: "På nettsiden kan du ikke spille selve gåten: spillet finnes i appen Brainura, her finner du reglene og tipsene." },
          ],
        },
        {
          id: "hva-trener",
          h2: "Mattegåter for voksne: hva de trener",
          blocks: [
            {
              t: "p",
              text: "Litt regning, mye pusling: hvert tall må passe i to regnestykker på én gang, i raden og i kolonnen. Du veksler hele tiden mellom å regne og å sjekke, og husker hvilke tall i lageret som allerede er brukt. Sett som tallkryssord er det mer logikk enn regning.",
            },
            {
              t: "compare",
              good: { title: "Det som gjør det vanedannende", items: ["Ikke bare regne, men velge riktig tall", "Kryssene mellom regnestykker er hint", "Feil ser du med en gang: tallet går tilbake"] },
              bad: { title: "Det du ikke skal forvente", items: ["Oppstillinger som på skolen", "Gjetning hjelper ikke: lageret er begrenset", "Lette seire på høye nivåer"] },
            },
          ],
        },
        {
          id: "rekkefolge",
          h2: "Regelen som overrasker",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Ingen forrang mellom regneartene",
              text: "Hvert regnestykke regner du strengt i den rekkefølgen det står: **3 + 4 × 2 = 14**, fordi 3 + 4 = 7 og deretter 7 × 2 = 14.",
            },
            shot("Mattekryss", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "nivaer",
          h2: "Slik vokser nivåene",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Regnearter"],
              rows: [
                ["1–4", "Pluss"],
                ["5–12", "+ minus"],
                ["13–24", "+ ganging"],
                ["fra 25", "+ divisjon (tegnet «:»)"],
              ],
            },
            { t: "p", text: "Rutenettene vokser **fra 7 til 14 regnestykker**: flere tomme ruter, større tall og lengre regnekjeder." },
          ],
        },
        {
          id: "lose",
          h2: "Slik løser du et mattekryssord",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begynn med én tom rute", text: "I et regnestykke der bare ett tall mangler, regner du ut ruten med en gang." },
                { title: "Bruk lageret", text: "Hvert tall finnes én gang. Passer bare ett tall fra lageret i en rute, så plasser det: da faller det bort for resten." },
                { title: "Kryssene er nøkkelen", text: "Et tall i krysset mellom to regnestykker må passe både i raden og i kolonnen." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hva er et tallkryssord som «Mattekryss»?", a: "Et rutenett der rader og kolonner danner regnestykker i stedet for ord. De manglende tallene plasserer du slik at hver likning går opp." },
        { q: "Hvordan løser man mattegåter av denne typen?", a: "Begynn med regnestykker der bare ett tall mangler, og sammenlign så med lageret: hvert tall brukes én gang. Kryss mellom to regnestykker hjelper deg å stryke feil kandidater." },
        { q: "Hvorfor blir 3 + 4 × 2 her 14?", a: "Hvert regnestykke i rutenettet regnes strengt fra venstre mot høyre, uten forrang: først 3 + 4 = 7, så 7 × 2 = 14." },
        { q: "Er «Mattekryss» gratis?", a: "Det er et Premium-spill som inngår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Hoderegning ─────────────────────────
  {
    key: "quick-math",
    slug: "hoderegning",
    name: "Hoderegning",
    blurb: "Regn i hodet mot klokka: fra enkle plusstykker til regnestykker i flere steg.",
    page: {
      title: "Hoderegning for voksne: strategier og øvelser mot klokka",
      description:
        "Hoderegning for voksne: regnestykker mot klokka, fra pluss til divisjon. Nivåer og hoderegningsstrategier for å regne raskt i hodet.",
      h1: "Hoderegning for voksne",
      cluster: "hoderegning · hoderegningsstrategier · regnespill",
      lead:
        "Slik foregår det: du får et regnestykke, noen svar å velge mellom og en tidtaker. Velg riktig svar så raskt du kan: hurtighet gir bonuspoeng.",
      howToPlay: [
        { title: "Les", text: "Regnestykket vises øverst på skjermen." },
        { title: "Velg svar", text: "Trykk på det riktige blant svarene du får." },
        { title: "Ikke nøl", text: "Hurtighet gir bonuspoeng for hvert riktige svar." },
        { title: "Resultatet", text: "På slutten av runden ser du nøyaktighet og poeng." },
      ],
      sections: [
        {
          id: "nivaer",
          h2: "Slik vokser nivåene",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Regnearter", "Svar å velge mellom"],
              rows: [
                ["1–10", "Pluss, små tall", "3–4"],
                ["11–30", "+ minus", "flere jo høyere nivå"],
                ["31–40", "+ ganging", "flere jo høyere nivå"],
                ["41+", "+ divisjon; øverst tall opptil 200", "opptil 6"],
              ],
            },
            {
              t: "p",
              text: "Med seks svar holder det ikke lenger å anslå. Nivået følger resultatene dine, så treningen holder deg der du må konsentrere deg, men fortsatt kan vinne.",
            },
            shot("Hoderegning", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "strategier",
          h2: "Hoderegningsstrategier: regn raskere i hodet",
          blocks: [
            {
              t: "table",
              head: ["Strategi", "Eksempel"],
              rows: [
                ["**Rund av og juster**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Del opp tallet**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Anslå først**", "Ved flere svaralternativer stryker et grovt anslag ofte de fleste svarene med en gang"],
                ["**Lær faste punkter**", "Kvadrattall opptil 15 og multipler av 25 og 12 gjør mange regnestykker øyeblikkelige"],
                ["**Halver i stedet**", "36 : 4 = 36 : 2 : 2 = 9"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Først nøyaktighet, så hurtighet. Et raskt feil svar koster mer enn et riktig og litt tregere.",
            },
          ],
        },
        {
          id: "hvorfor",
          h2: "Hvorfor øve på regning i hodet som voksen",
          blocks: [
            {
              t: "p",
              text: "Å regne i hodet er en ferdighet som alle andre: kort, regelmessig øvelse gjør den raskere og lettere. Nyttig når regningen på restauranten skal deles, når du sammenligner priser i butikken eller sjekker et tall på jobben. Et regnespill gjør det bare morsommere å holde fast på øvelsene.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Se treningen som øvelse i en nyttig ferdighet, ikke som en «hjerneboost»: forskningen på hjernetrening finner den tydeligste framgangen nettopp i oppgaven man har øvd på. Regneøvelser for skolen er en egen kategori; dette spillet er for voksne.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Og hvor raske er refleksene dine?",
              text: "Ta den gratis reaksjonstesten: klikk når feltet blir grønt.",
              button: "Til testen",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvilken trening i hoderegning passer for voksne?", a: "En som tilpasser seg nivået ditt og legger til litt tidspress. «Hoderegning» i Brainura gjør begge deler, og «Mattekryss» legger til en gåte der hvert tall må passe i to regnestykker." },
        { q: "Hvilke regnearter er med?", a: "Først pluss, så minus (fra nivå 11), ganging (fra 31) og divisjon (fra 41)." },
        { q: "Hvordan lærer man å regne raskt i hodet?", a: "Kort daglig øvelse og noen knep: rund av og juster, del opp tall, og kjenn faste punkter som kvadrattallene opptil 15. Gå først etter nøyaktighet, hurtigheten kommer etterpå." },
        { q: "Er spillet gratis?", a: "Ja, det er ett av Brainuras gratis spill, uten reklame." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
