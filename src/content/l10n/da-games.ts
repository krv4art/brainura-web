// Danske spilsider (03.12.2026, samme sæt som EN/SV). Kerner — docs/growth/seo/pages/games/<key>.da.md.
// Mekanik som på de engelske sider (tjekket mod appens kode). Spilnavne som i appen
// (lib/models/brain_training/exercise_names/da.dart). Tiltale ”du”; regnetegn: division ”:”, tusinder med punktum.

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
  // Spillets navn er ofte hovedsøgeordet: gentag det ikke i alt/billedtekst, på en kort side bliver det til keyword stuffing.
  alt: "Skærmbillede af spillet i appen Brainura",
  caption: "Sådan ser spillet ud i appen Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять датский интерфейс (capture_web.py --lang da).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-spil",
  text: "Premium-spil indgår i Premium-abonnementet.",
};

/** Testenes danske adresser (ingen dansk læsehastighedstest). */
export const T = {
  memory: "/kognitive-tests/hukommelsestest",
  reaction: "/kognitive-tests/reaktionstest",
  schulte: "/kognitive-tests/schulte-tabel",
  stroop: "/kognitive-tests/stroop-test",
};

export const DA_GAMES: LocalizedGame[] = [
  // ───────────────────────── Anagram (Anagrammer) ─────────────────────────
  {
    key: "anagrams",
    slug: "anagram",
    name: "Anagrammer",
    blurb: "Lav et ord af de blandede bogstaver, før tiden løber ud.",
    page: {
      title: "Anagram: lav ord af bogstaver mod uret",
      description:
        "Anagram som spil for voksne: lav ord af bogstaver, mens tiden løber. Hvad et anagram er, hvordan niveauerne virker, og kneb til at løse bogstavgåder hurtigere.",
      h1: "Anagram: et spil, hvor du laver ord af bogstaver",
      cluster: "anagram · lav ord af bogstaver · bogstavspil",
      lead:
        "I dette spil får du en håndfuld blandede bogstaver og leder efter det ord, der gemmer sig i dem, før tiden løber ud. Hvert anagram tager kun et øjeblik, men det er svært at stoppe.",
      howToPlay: [
        { title: "Kig", text: "Se på de blandede bogstaver, og find det ord, de danner." },
        { title: "Skriv", text: "Skriv dit svar, og bekræft." },
        { title: "Ledetråd", text: "På de første 50 niveauer kan du bede om en ledetråd." },
        { title: "Hurtigt", text: "Hvert ord har sin egen timer. Løs så mange, du kan." },
      ],
      sections: [
        {
          id: "niveauer",
          h2: "Sådan bliver opgaverne sværere",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Ord", "Hvad der ændrer sig"],
              rows: [
                ["1–10", "Enkle hverdagsord", "Omkring et minut pr. ord"],
                ["11–30", "Mellemsvære", "Mindre tid"],
                ["31–40", "Svære", "Endnu mindre tid"],
                ["41–50", "Svære", "**Ekstra bogstaver**, der ikke hører til ordet"],
                ["51+", "Svære", "Ekstra bogstaver, **ingen ledetråde**, øverst under 20 sekunder"],
              ],
            },
            {
              t: "p",
              text: "Fra niveau 41 skal du ikke bruge alle synlige bogstaver, fra 51 er der ingen hjælp. Tilsammen gør de et afslappet ordspil til en rigtig prøve på ordforrådet under tidspres.",
            },
            shot("Anagrammer", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "hurtigere",
          h2: "Lav ord af bogstaver hurtigere: fire kneb",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Led efter sammensætninger", text: "Dansk er fuldt af sammensatte ord. Ser du et kort, kendt ord i bogstaverne, så læg det til side: resten er ofte den anden del." },
                { title: "Læg endelser til side", text: "Led efter -ning, -hed, -lig, -else, -erne. Tilbage bliver en kort, enkel stamme." },
                { title: "Led efter bogstavkombinationer", text: "Kombinationer som sk, st, nd, ng og kj hører ofte sammen. Prøv dem i begyndelsen eller slutningen af ordet." },
                { title: "Højt", text: "Bogstaver, du udtaler i ny rækkefølge, afslører ordet hurtigere end koncentreret stirren." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Et løst eksempel",
              text: "**BUEREGN** → læg REGN til side → B, U, E er tilbage → **BUE** + REGN = **REGNBUE**.",
            },
          ],
        },
        {
          id: "hvorfor",
          h2: "Hvorfor bogstavspil gør hjernen glad",
          blocks: [
            {
              t: "p",
              text: "At blande bogstaver og lave et ord af dem tvinger dig til at lede efter ordet i hukommelsen ad en usædvanlig vej: ikke fra betydning til ord, men fra en håndfuld bogstaver til det ord, der gemmer sig i dem. Netop søgningen gør øjeblikket, hvor du finder det, så tilfredsstillende.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regelmæssigt spil gør søgningen efter bogstavkombinationer og ord hurtigere. En god vane, ingen terapi: ifølge forskningen i hjernetræning bliver fremgangen især i den øvede opgave.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvad er et anagram?", a: "Et ord eller en sætning, som du får ved at bytte om på bogstaverne i et andet ord og bruge hvert bogstav én gang. ”Stol” og ”slot” er anagrammer af hinanden, ligesom ”regn” og ”gren”." },
        { q: "Er der en tidsgrænse?", a: "Ja. Hvert ord har sin egen timer: omkring et minut på lette niveauer og under 20 sekunder på de højeste." },
        { q: "Er det her en anagramløser?", a: "Nej, det er et spil: ordet finder du selv. Værktøjer, der laver ord af bogstaver for dig, er noget andet." },
        { q: "Kan jeg spille med det samme?", a: "Ja, på denne side er der en udgave på 60 sekunder, hvor du laver så mange ord, du kan nå." },
        { q: "Er Anagrammer gratis?", a: "Ja, ”Anagrammer” er et af de gratis spil i Brainura, uden reklamer." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Vendespil ─────────────────────────
  {
    key: "card-match",
    slug: "vendespil",
    name: "Vendespil",
    blurb: "Vend kortene, og find alle de par, der hører sammen.",
    page: {
      title: "Vendespil online for voksne: find parrene",
      description:
        "Vendespil online for voksne: husk kortene, vend to ad gangen, og find alle par. Gitre fra 4×4 til 8×8 og tips til at huske flere kort.",
      h1: "Vendespil online for voksne",
      cluster: "vendespil · vendespil voksne · find par",
      lead:
        "Det klassiske vendespil for voksne: i et par sekunder ser du kortene med billedsiden op, så vender du to ad gangen og leder efter alle par med så få fejl som muligt. På denne side kan du spille med det samme.",
      howToPlay: [
        { title: "Husk", text: "I starten af runden ligger alle kort med billedsiden op et kort øjeblik. Husk så mange, du kan." },
        { title: "Vend to", text: "Kortene vendes om. Tryk på to for at vende dem." },
        { title: "Par eller ledetråd", text: "Er de ens, bliver de liggende. Ellers vendes de om igen, men nu kender du to pladser mere." },
        { title: "Ryd bordet", text: "Find alle par med så få fejl som muligt: færre bom, bedre resultat." },
      ],
      sections: [
        {
          id: "niveauer",
          h2: "Sådan vokser niveauerne",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "par: fra gitter 4×4 til 8×8" },
                { value: "3 s → 1 s", label: "til at huske, før kortene vendes" },
                { value: "Gratis", label: "i appen, uden reklamer" },
              ],
            },
            {
              t: "table",
              head: ["Gitter", "Par", "Hvad du har brug for"],
              rows: [
                ["**4×4**, niveau 1", "8", "Kortene er lette at huske."],
                ["Mellemstore gitre", "flere trin for trin", "Husk nogle kort sikkert i stedet for alle vagt."],
                ["**8×8**, høje niveauer", "32", "Metode: kig række for række, og hold fast i hvert kort, du har set."],
              ],
            },
            {
              t: "p",
              text: "Niveauet følger dit resultat: spiller du godt, stiger det, en dårligere dag falder det lidt. På store gitre skal du ikke vende et tilfældigt kort, hvis du allerede kender et sikkert par.",
            },
            shot("Vendespil", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tips",
          h2: "Find par hurtigere: sådan husker du flere kort",
          blocks: [
            {
              t: "ul",
              items: [
                "**Lidt, men sikkert.** Husk en række eller et hjørne under forhåndsvisningen. Den, der vil fange hele gitteret, husker som regel intet sikkert.",
                "**Sæt ord på det, du ser.** ”Kat, øverst til venstre” sagt inde i hovedet sidder bedre fast end billedet alene.",
                "**Kanterne først.** Hjørner og kanter er lettere at huske end felter midt i et stort gitter.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Kneb med det ”gratis par”",
              text: "Kender du intet par? Vend først et **nyt kort**, som du ikke har set. Passer det til et kort, du husker, er parret dit.",
            },
          ],
        },
        {
          id: "hvad-traener",
          h2: "Hvad spillet træner",
          blocks: [
            {
              t: "p",
              text: "Spillet trækker på den **visuelle arbejdshukommelse**, korttidslageret for, hvordan noget så ud, og hvor det lå. Hver bom lægger et kort og en plads til, som du skal holde fast i, indtil du finder parret.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Den slags kortspil forbedrer hukommelsen i hverdagen.",
                  fact: "Øvelse forbedrer pålideligt dine point i spillet; beviser for, at det smitter af på hukommelsen i hverdagen, mangler næsten helt.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Hvor stort er dit hukommelsesspænd?",
              text: "Tag den gratis hukommelsestest online: cifre forlæns og baglæns eller en række i et gitter.",
              button: "Til testen",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvordan spiller man vendespil?", a: "Alle kort ligger med bagsiden op. Hver tur vender du to: er de ens, tager du parret; ellers vender du dem om igen og husker, hvor de lå. Spillet er slut, når alle par er fundet." },
        { q: "Er vendespil noget for voksne?", a: "Ja: det er en enkel og sjov måde at afprøve den visuelle korttidshukommelse på, og store gitre udfordrer også garvede spillere. Regn med fremgang i spillet; løfter om bedre hukommelse i hverdagen bekræftes ikke af forskningen." },
        { q: "Hvor mange kort er der i spillet?", a: "I Brainura begynder spillet med 16 kort (8 par), og på de højeste niveauer er der 64 (32 par)." },
        { q: "Er det gratis?", a: "Ja. Det er et af Brainuras 13 gratis spil, uden reklamer. På denne side kan du også spille direkte online." },
        { q: "Hvad er den bedste strategi?", a: "Husk nogle pladser ordentligt under forhåndsvisningen, vend nye kort, før du gætter, og tag et kendt par med det samme. På store gitre slår metode tilfældighed." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Slå tal sammen) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-spil",
    name: "Slå tal sammen",
    blurb: "Skub brikkerne, slå ens tal sammen, og nå så højt du kan.",
    page: {
      title: "2048 spil: regler, strategi og tips",
      description:
        "Spil 2048 online: hvordan spillet virker, hvordan brikkerne slås sammen, og hjørnestrategien, der vinder. ”Slå tal sammen” uden timer og uden reklamer.",
      h1: "2048 spil: regler, strategi, rekord",
      cluster: "2048 spil · 2048 online · 2048 strategi",
      lead:
        "I 2048 skubber du alle brikker på én gang, ens tal smelter sammen til deres sum, og målet er en så stor brik som muligt, før pladen bliver fuld. Den vigtigste strategi er enkel: hold den største brik i et hjørne.",
      howToPlay: [
        { title: "Skub", text: "Med piletasterne skubber du alle brikker på én gang i én retning." },
        { title: "Slå sammen", text: "To ens brikker, der støder sammen, bliver til én brik med den dobbelte værdi: 2 + 2 = 4, 4 + 4 = 8 og så videre." },
        { title: "Ny brik", text: "Efter hvert træk dukker en lille ny brik op på et tomt felt." },
        { title: "Stadig højere", text: "Spillet slutter, når intet træk ændrer pladen. Dit resultat er din største brik." },
      ],
      sections: [
        {
          id: "point",
          h2: "2048 spil i Brainura: point og stjerner",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "brik for ★" },
                { value: "512", label: "brik for ★★" },
                { value: "1024", label: "brik for ★★★" },
              ],
            },
            {
              t: "p",
              text: "I Brainuras udgave er der ingen niveauer: hvert parti er den samme gåde, og sværhedsgraden ligger i pladen. **Der er ingen timer og ingen grænse for antallet af træk**, så ”Slå tal sammen” er Brainuras rolige spil. Det belønner den, der tænker et par træk frem, ikke hurtige reflekser.",
            },
            shot("Slå tal sammen", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategi",
          h2: "2048 strategi: sådan vinder du",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vælg et hjørne", text: "Hold din største brik dér. Næsten hvert godt parti bygges op om et hjørne, med de store tal langs én kant." },
                { title: "Spil med to-tre retninger", text: "Nogle gange må du ud af hjørnet: så kan en lille brik tage den store briks plads." },
                { title: "Hold kanten fuld", text: "Er rækken med store brikker altid fuld, ødelægger sidetræk ikke ordenen." },
                { title: "Slå små brikker sammen tidligt", text: "Løse toere og firere fylder pladen hurtigt og afslutter spillet." },
              ],
            },
            {
              t: "compare",
              good: { title: "Gør", items: ["Byg en faldende række langs én kant", "Tænk et træk frem før hvert skub", "Ryd små brikker af vejen tidligt"] },
              bad: { title: "Undgå", items: ["At skubbe i alle fire retninger", "At tage den store brik ud af hjørnet", "At lade små brikker hobe sig op"] },
            },
          ],
        },
        {
          id: "eksempel",
          h2: "Sådan slås brikkerne sammen: et eksempel",
          blocks: [
            {
              t: "table",
              head: ["Træk", "Række på pladen", "Hvad der sker"],
              rows: [
                ["Start", "2 · 2 · 4 · 8", "Fire brikker på én række"],
                ["Venstre", "4 · 4 · 8 · —", "De to toere bliver til en firer, resten glider"],
                ["Venstre igen", "8 · 8 · — · —", "De to firere bliver til en otter"],
                ["Venstre igen", "16 · — · — · —", "De to ottere bliver til seksten"],
              ],
              note: "En brik slås højst sammen én gang pr. træk, derfor tager denne kæde tre træk.",
            },
          ],
        },
        {
          id: "historie",
          h2: "2048 online: hvor spillet kommer fra",
          blocks: [
            {
              t: "p",
              text: "Spil med brikker, der smelter sammen, blev enormt populære i 2014, efter et webspil med åben kildekode og brikken 2048 som mål, inspireret af tidligere mobilspil. Reglerne lærer du på få sekunder, planlægningen viser sig at være overraskende dyb.",
            },
          ],
        },
      ],
      faq: [
        { q: "Er ”Slå tal sammen” det samme som 2048?", a: "Reglerne er de samme: skub, slå ens tal sammen, og lad ikke pladen blive fuld. I Brainura får du stjerner for brikkerne 256, 512 og 1024, ikke kun for 2048." },
        { q: "Er der en timer?", a: "Nej. Ingen timer og ingen grænse for antallet af træk: du kan tænke hvert træk igennem i ro og mag." },
        { q: "Hvad er rekorden i 2048?", a: "Brikken 2048 er kun det klassiske mål: med god hjørnestrategi kan pladen nå meget højere tal, og erfarne spillere når brikker som 4096 og 8192. I Brainura er dit eget rekordtal det, der tæller." },
        { q: "Hvordan vinder man, og hvilken strategi er bedst?", a: "Hold din største brik i et hjørne, byg en faldende række langs den kant, og undgå træk, der tager den store brik ud af hjørnet." },
        { q: "Er spillet gratis?", a: "Ja, ”Slå tal sammen” er gratis i Brainura og uden reklamer. Og på denne side spiller du 2048 online med det samme." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-regler",
    name: "Sudoku",
    blurb: "Klassisk 9×9, diagonal sudoku og lige-ulige sudoku, uden reklamer.",
    page: {
      title: "Sudoku regler: sådan løser du sudoku med 3 teknikker",
      description:
        "Sudoku regler, de tre mest nyttige teknikker til at løse sudoku og niveauerne. Sudoku uden reklamer i Brainura: klassisk, diagonal og lige-ulige.",
      h1: "Sudoku regler og tre teknikker, der tæller",
      cluster: "sudoku regler · løse sudoku · diagonal sudoku",
      lead:
        "Sudoku regler er enkle: udfyld hver række, hver kolonne og hver 3×3-boks med tallene 1 til 9 uden gentagelser. Begynd med de felter, hvor kun ét tal passer, og led så efter tal, der kun har én plads tilbage i deres boks: sådan løser du de fleste opgaver.",
      howToPlay: [
        { title: "Udfyld gitteret", text: "I hver række, kolonne og 3×3-boks står tallene 1 til 9." },
        { title: "Ingen gentagelser", text: "Et tal må ikke stå to gange i en række, kolonne eller boks." },
        { title: "Som du vil", text: "Først feltet og så tallet, eller først tallet og så felterne. Talpanelet sidder lige under gitteret." },
        { title: "Noter og fortryd", text: "Noter kandidater, og fortryd hvert træk. Et forkert tal forsvinder fra gitteret." },
      ],
      sections: [
        {
          id: "loese",
          h2: "Ud over sudoku regler: tre teknikker til at løse sudoku",
          blocks: [
            {
              t: "table",
              head: ["Teknik", "Sådan virker den"],
              rows: [
                ["**Skjult single**", "Se på ét tal ad gangen. Kan 7 i en boks kun stå ét sted, hører det hjemme dér, også selvom feltet har andre kandidater."],
                ["**Nøgen single**", "Er der kun ét muligt tal tilbage i et felt, så skriv det ind."],
                ["**Par**", "To felter i en række, hvor kun de samme to tal passer: de tal stryger du i rækkens øvrige felter."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tip til varianterne",
              text: "I diagonal sudoku er diagonalerne to ekstra ”rækker”: tjek dem på samme måde. I lige-ulige sudoku halverer mærket ”lige” eller ”ulige” et felts kandidater, allerede før du begynder.",
            },
          ],
        },
        {
          id: "varianter",
          h2: "Reglerne i varianterne: fra let til diagonal",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Opgave", "Hvad der ændrer sig"],
              rows: [
                ["1–10", "Klassisk", "46 givne tal, ingen timer: det er nok at kigge grundigt"],
                ["11–30", "Klassisk", "Færre givne tal, en tidsgrænse kommer til"],
                ["31–50", "**Diagonal sudoku**", "Også de to hoveddiagonaler indeholder tallene 1 til 9"],
                ["fra 51", "**Lige-ulige sudoku**", "Hvert tomt felt er mærket som lige eller ulige"],
                ["Højest", "Blandet", "Skiftende udgaver, knap flere end tyve givne tal"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklamer, slet ingen" },
                { value: "1", label: "løsning pr. opgave, fundet med logik" },
                { value: "Gratis", label: "et af 13 gratis spil" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "hvorfor",
          h2: "Hvad er sudoku godt for?",
          blocks: [
            {
              t: "p",
              text: "Sudoku kræver ingen regnestykker, kun logik: hvert tal, du skriver ind, er en lille slutning. En rolig og opslugende måde at koncentrere sig på i nogle minutter. Som i alle gåder ligger gevinsten især i selve spillet; at den overføres til andre færdigheder, er ikke bevist. Og leder du efter en sudoku-app uden reklamer og med noter, så har Brainura en.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Killer sudoku og teknikker som X-wing hører til de sværere grene af genren. Til hverdag rækker de tre teknikker ovenfor langt.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvad er reglerne i sudoku?", a: "Gitteret på 9×9 er delt i ni bokse på 3×3. I hver række, hver kolonne og hver boks skal hvert tal fra 1 til 9 stå præcis én gang." },
        { q: "Hvordan løser man sudoku hurtigt?", a: "Udfyld først alle felter med en enkelt kandidat, og led så efter skjulte singler, tal for tal. Noter sparer dig for at huske kandidaterne, og fortryd-knappen tager frygten for fejl." },
        { q: "Findes der en sudoku-app uden reklamer?", a: "Brainura har ingen reklamer. Sudoku er gratis, ligesom 12 andre spil; Premium låser resten af de 26 spil op." },
        { q: "Hvad er diagonal sudoku?", a: "En variant, hvor ud over rækker, kolonner og bokse også de to hoveddiagonaler indeholder hvert tal fra 1 til 9 præcis én gang." },
        { q: "Har hver sudoku en løsning?", a: "Ja, hver opgave har præcis én løsning, og den finder du med logik." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ordgrupper ─────────────────────────
  {
    key: "word-groups",
    slug: "ordgrupper",
    name: "Ordgrupper",
    blurb: "Del ordene på pladen op i skjulte grupper.",
    page: {
      title: "Ordgrupper: ordspil med skjulte grupper",
      description:
        "Ordspillet ”Ordgrupper” i Brainura: del 16 ord op i skjulte grupper. Fælder passer i to grupper. Regler og tips til at løse pladen med ordassociation.",
      h1: "Ordgrupper: find de skjulte grupper",
      cluster: "ordgrupper · ordassociation spil · ordspil",
      lead:
        "Hvert ord på pladen hører til præcis én skjult gruppe, og din opgave er at finde dem alle. Hagen: nogle ord ser ud til at passe i to grupper på én gang.",
      howToPlay: [
        { title: "Se på pladen", text: "Hvert ord hører til en skjult gruppe." },
        { title: "Vælg en gruppe", text: "Tryk på ordene i en gruppe. Gruppen låses, når du vælger det sidste ord." },
        { title: "Bom?", text: "Et forkert valg blinker rødt og ryddes." },
        { title: "Højere niveauer", text: "Senere kommer ekstra ord uden gruppe, nærtliggende kategorier og en timer." },
      ],
      sections: [
        {
          id: "svaerhed",
          h2: "Hvor sværhedsgraden kommer fra: fælder og nære kategorier",
          blocks: [
            { t: "p", text: "Her vokser sværhedsgraden ikke med antallet af ord, men med **fælderne**:" },
            {
              t: "ul",
              items: [
                "**Ord med to betydninger**, der troværdigt passer i to kategorier på samme plade.",
                "**Nærtliggende kategorier**, hvis betydninger næsten overlapper.",
                "**Ekstra ord**, der ikke hører til nogen gruppe.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Den oplagte gruppe er ofte en fælde",
              text: "Led først efter en gruppe uden tvivlsomme ord, og gem de fristende til sidst.",
            },
            shot("Ordgrupper", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "eksempler",
          h2: "Ordassociation spil: eksempler på fælder",
          blocks: [
            {
              t: "table",
              head: ["Ord", "Hvilke grupper det kan passe i"],
              rows: [
                ["**MUS**", "Dyr, eller computertilbehør"],
                ["**KRONE**", "Valutaer, eller dele af et træ"],
                ["**FIL**", "Værktøj, eller noget på computeren"],
                ["**RIS**", "Kornsorter, eller kritik (”ris og ros”)"],
              ],
              note: "Eksempelord, ikke et stykke af en rigtig plade: de viser, hvordan en dobbelt betydning bliver til en fælde.",
            },
          ],
        },
        {
          id: "loese",
          h2: "Sådan løser du en plade",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Find de entydige ord", text: "Et ord med én betydning afslører sin kategori med sikkerhed." },
                { title: "Led efter dobbelte betydninger", text: "Ord, der kan være både navneord og udsagnsord eller passe til to temaer, er fælderne." },
                { title: "Tæl", text: "Ser en gruppe ud til at være et ord for stor, hører et af ordene til en anden gruppe." },
                { title: "Det sværeste til sidst", text: "Når resten ligger på plads, løser det sig ofte af sig selv." },
              ],
            },
          ],
        },
        {
          id: "sprog",
          h2: "Et eget ordspil for hvert sprog",
          blocks: [
            {
              t: "p",
              text: "Ordbankerne er ikke oversættelser. Hvert sprog har sine egne, særligt skrevne ord og kategorier, fordi gode fælder kun virker inden for ét sprog: ordspil og dobbelte betydninger overlever sjældent en oversættelse. Den danske bank bygger på danske ord med flere betydninger.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvad er et ordassociationsspil?", a: "Et spil, hvor ordene hænger sammen gennem betydning: en kategori, et tema eller en fælles egenskab. I ”Ordgrupper” deler du pladens ord op i de grupper, de hører til." },
        { q: "Hvorfor passer et ord i to grupper?", a: "Med vilje. Ord, der ser ud til at høre til to kategorier, er den vigtigste kilde til sværhed. Men kun én opdeling sætter hvert ord i den rigtige gruppe." },
        { q: "Er ”Ordgrupper” gratis?", a: "Ja, ”Ordgrupper” er gratis i Brainura og uden reklamer." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematik krydsord (Regnekryds) ─────────────────────────
  {
    key: "math-cross",
    slug: "matematik-krydsord",
    name: "Regnekryds",
    blurb: "Placér tallene, så alle regnestykker går op, i rækkerne og i kolonnerne.",
    page: {
      title: "Matematik krydsord: regler og tips til at løse",
      description:
        "Matematik krydsord for voksne: placér tallene fra lageret, så alle regnestykker går op. Regler, regnerækkefølge, tips og niveauer.",
      h1: "Matematik krydsord: regler og tips",
      cluster: "matematik krydsord · matematik gåder · talkrydsord",
      lead:
        "”Regnekryds” er et matematik krydsord: hver række og hver kolonne er et regnestykke, og tallene fra lageret skal ind i de tomme felter, så alle ligninger går op. Hvert tal i lageret bruger du præcis én gang.",
      howToPlay: [
        { title: "Se på gitteret", text: "Hver række og hver kolonne er et regnestykke." },
        { title: "Placér et tal", text: "Tryk på et tal i lageret og derefter på et tomt felt." },
        { title: "Hvert tal én gang", text: "Tryk på et placeret tal for at fjerne det. Et forkert tal går tilbage til lageret." },
        { title: "Fra venstre mod højre", text: "Regnestykker læses fra venstre mod højre og oppefra og ned, uden at gange går forud." },
      ],
      sections: [
        {
          id: "eksempel",
          h2: "Et eksempel, løst trin for trin",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Række: □ + 4 = 9", text: "Kun ét tal mangler, og det ses med det samme: 9 − 4 = **5**." },
                { title: "Kolonne: 5 × □ = 15", text: "Femmeren står allerede i krydset, så i det tomme felt kommer **3**." },
                { title: "Tjek lageret", text: "Er der kun ét 3-tal i lageret, er feltet klaret, og du går videre med de andre tal." },
              ],
            },
            { t: "p", text: "På hjemmesiden kan du ikke spille selve gåden: spillet findes i appen Brainura, her finder du reglerne og tipsene." },
          ],
        },
        {
          id: "hvad-traener",
          h2: "Matematik gåder for voksne: hvad de træner",
          blocks: [
            {
              t: "p",
              text: "Lidt regning, meget puslen: hvert tal skal passe i to regnestykker på én gang, i rækken og i kolonnen. Du skifter hele tiden mellem at regne og at tjekke, og husker, hvilke tal i lageret der allerede er brugt. Set som talkrydsord er det mere logik end regning.",
            },
            {
              t: "compare",
              good: { title: "Det, der gør det vanedannende", items: ["Ikke kun regne, men vælge det rigtige tal", "Krydsene mellem regnestykker er ledetråde", "Fejl ses med det samme: tallet går tilbage"] },
              bad: { title: "Det, du ikke skal forvente", items: ["Opstillinger som i skolen", "Gæt hjælper ikke: lageret er begrænset", "Lette sejre på høje niveauer"] },
            },
          ],
        },
        {
          id: "raekkefoelge",
          h2: "Reglen, der overrasker",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Ingen forrang mellem regnearterne",
              text: "Hvert regnestykke regner du strengt i den rækkefølge, det står: **3 + 4 × 2 = 14**, fordi 3 + 4 = 7 og derefter 7 × 2 = 14.",
            },
            shot("Regnekryds", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "niveauer",
          h2: "Sådan vokser niveauerne",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Regnearter"],
              rows: [
                ["1–4", "Plus"],
                ["5–12", "+ minus"],
                ["13–24", "+ gange"],
                ["fra 25", "+ division (tegnet ”:”)"],
              ],
            },
            { t: "p", text: "Gitrene vokser **fra 7 til 14 regnestykker**: flere tomme felter, større tal og længere regnekæder." },
          ],
        },
        {
          id: "loese",
          h2: "Sådan løser du et matematik krydsord",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begynd med ét tomt felt", text: "I et regnestykke, hvor kun ét tal mangler, regner du feltet ud med det samme." },
                { title: "Brug lageret", text: "Hvert tal findes én gang. Passer kun ét tal fra lageret i et felt, så placér det: så falder det bort for resten." },
                { title: "Krydsene er nøglen", text: "Et tal i krydset mellem to regnestykker skal passe både i rækken og i kolonnen." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hvad er et talkrydsord som ”Regnekryds”?", a: "Et gitter, hvor rækker og kolonner danner regnestykker i stedet for ord. De manglende tal placerer du, så hver ligning går op." },
        { q: "Hvordan løser man matematik gåder af denne type?", a: "Begynd med regnestykker, hvor kun ét tal mangler, og sammenlign så med lageret: hvert tal bruges én gang. Kryds mellem to regnestykker hjælper dig med at stryge forkerte kandidater." },
        { q: "Hvorfor bliver 3 + 4 × 2 her 14?", a: "Hvert regnestykke i gitteret regnes strengt fra venstre mod højre, uden forrang: først 3 + 4 = 7, så 7 × 2 = 14." },
        { q: "Er ”Regnekryds” gratis?", a: "Det er et Premium-spil, der indgår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Hovedregning ─────────────────────────
  {
    key: "quick-math",
    slug: "hovedregning",
    name: "Hovedregning",
    blurb: "Regn i hovedet mod uret: fra enkle plusstykker til regnestykker i flere trin.",
    page: {
      title: "Hovedregning for voksne: tricks og øvelser mod uret",
      description:
        "Hovedregning for voksne: regnestykker mod uret, fra plus til division. Niveauer og tricks til at regne hurtigt i hovedet.",
      h1: "Hovedregning for voksne",
      cluster: "hovedregning · hovedregning tricks · regnespil",
      lead:
        "Sådan foregår det: du får et regnestykke, nogle svar at vælge imellem og en timer. Vælg det rigtige svar så hurtigt du kan: hurtighed giver bonuspoint.",
      howToPlay: [
        { title: "Læs", text: "Regnestykket vises øverst på skærmen." },
        { title: "Vælg svar", text: "Tryk på det rigtige blandt de givne svar." },
        { title: "Tøv ikke", text: "Hurtighed giver bonuspoint for hvert rigtigt svar." },
        { title: "Resultatet", text: "I slutningen af runden ser du præcision og point." },
      ],
      sections: [
        {
          id: "niveauer",
          h2: "Sådan vokser niveauerne",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Regnearter", "Svar at vælge imellem"],
              rows: [
                ["1–10", "Plus, små tal", "3–4"],
                ["11–30", "+ minus", "flere, jo højere niveau"],
                ["31–40", "+ gange", "flere, jo højere niveau"],
                ["41+", "+ division; øverst tal op til 200", "op til 6"],
              ],
            },
            {
              t: "p",
              text: "Med seks svar er det ikke længere nok at skønne. Niveauet følger dine resultater, så træningen holder dig dér, hvor du skal koncentrere dig, men stadig kan vinde.",
            },
            shot("Hovedregning", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "tricks",
          h2: "Hovedregning tricks: regn hurtigere i hovedet",
          blocks: [
            {
              t: "table",
              head: ["Trick", "Eksempel"],
              rows: [
                ["**Rund af, og ret til**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Del tallet op**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Skøn først**", "Ved flere svarmuligheder stryger et groft skøn ofte de fleste svar med det samme"],
                ["**Lær faste punkter**", "Kvadrattal op til 15 og multipla af 25 og 12 gør mange regnestykker øjeblikkelige"],
                ["**Del i stedet for at gange**", "36 : 4 = 36 : 2 : 2 = 9"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Først præcision, så hurtighed. Et hurtigt forkert svar koster mere end et rigtigt og lidt langsommere.",
            },
          ],
        },
        {
          id: "hvorfor",
          h2: "Hvorfor øve regning i hovedet som voksen",
          blocks: [
            {
              t: "p",
              text: "At regne i hovedet er en færdighed som alle andre: kort, regelmæssig øvelse gør den hurtigere og lettere. Nyttigt, når regningen på restauranten skal deles, når du sammenligner priser i supermarkedet eller tjekker et tal på arbejdet. Et regnespil gør det bare sjovere at holde fast i øvelserne.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Se træningen som øvelse i en nyttig færdighed, ikke som et ”hjerneboost”: forskningen i hjernetræning finder den tydeligste fremgang netop i den øvede opgave. Regneøvelser til skolen er en kategori for sig; dette spil er for voksne.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Og hvor hurtige er dine reflekser?",
              text: "Tag den gratis reaktionstest: klik, når feltet bliver grønt.",
              button: "Til testen",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvilken træning i hovedregning passer til voksne?", a: "En, der tilpasser sig dit niveau og lægger lidt tidspres til. ”Hovedregning” i Brainura gør begge dele, og ”Regnekryds” lægger en gåde til, hvor hvert tal skal passe i to regnestykker." },
        { q: "Hvilke regnearter er med?", a: "Først plus, så minus (fra niveau 11), gange (fra 31) og division (fra 41)." },
        { q: "Hvordan lærer man at regne hurtigt i hovedet?", a: "Kort daglig øvelse og nogle kneb: rund af og ret til, del tal op, og kend faste punkter som kvadrattallene op til 15. Gå først efter præcision, hurtigheden kommer bagefter." },
        { q: "Er spillet gratis?", a: "Ja, det er et af Brainuras gratis spil, uden reklamer." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
