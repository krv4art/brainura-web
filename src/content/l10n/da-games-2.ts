// Danske spilsider, del to (03.12.2026). Kerner — docs/growth/seo/pages/games/<key>.da.md. Tiltale ”du”.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./da-games";

const U = "2026-12-03";

export const DA_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Firkanter (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Firkanter",
    blurb: "Den japanske gåde Shikaku: del gitteret i rektangler efter tallene.",
    page: {
      title: "Shikaku: regler for den logiske gåde",
      description:
        "Shikaku er en japansk logisk gåde: del gitteret i rektangler med et areal lig med tallet indeni. Regler, tips og niveauer i Brainura.",
      h1: "Shikaku: den logiske gåde med rektangler",
      cluster: "Shikaku · logiske gåder for voksne · japanske gåder",
      lead:
        "Shikaku er en japansk logisk gåde: del gitteret i rektangler, så hvert rektangel indeholder præcis ét tal, og tallet er lig med rektanglets areal. Du tæller kun felter, resten er logik. I Brainura hedder spillet ”Firkanter”.",
      howToPlay: [
        { title: "Tegn", text: "Træk fingeren hen over gitteret for at tegne et rektangel." },
        { title: "Ét tal pr. del", text: "I hvert rektangel står præcis ét tal." },
        { title: "Areal = tal", text: "Antallet af felter er lig med tallet." },
        { title: "Fyld det hele", text: "Dæk hele gitteret uden huller eller overlap. Tryk på et rektangel for at fjerne det." },
      ],
      sections: [
        {
          id: "former",
          h2: "Hvilke rektangler hvert tal tillader",
          blocks: [
            {
              t: "table",
              head: ["Tal", "Mulige rektangler", "Hvordan det hjælper"],
              rows: [
                ["1", "1×1", "Altid ét felt: tegn det med det samme"],
                ["4", "1×4, 2×2, 4×1", "Tre former, ofte passer kun én"],
                ["5, 7 (primtal)", "1×5, 5×1 · 1×7, 7×1", "Kun lige strimler: højst to retninger"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Fire former: vent, til naboerne er klaret"],
              ],
            },
            shot("Firkanter", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "loese",
          h2: "Sådan løser du en Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begynd med det oplagte", text: "Ettaller og tal i et hjørne eller klemt inde mellem andre tal har ofte kun én mulig form." },
                { title: "Se på tomme felter", text: "Kan kun ét tals rektangel nå et felt, hører feltet til det tal. Det låser ofte en svær opgave op." },
                { title: "Brug primtallene", text: "5 eller 7 er altid en lige strimmel: du tjekker højst to retninger." },
                { title: "Tjek efter hvert træk", text: "Hvert rektangel fjerner muligheder fra naboerne. Se, hvilke tal ved siden af der nu er entydige." },
              ],
            },
          ],
        },
        {
          id: "logiske-gader",
          h2: "Logiske gåder for voksne: niveauer og oprindelse",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "de første gitre, mange ledetråde" },
                { value: "10×10", label: "de største gitre, færre ledetråde" },
                { value: "1", label: "løsning pr. opgave, uden gætteri" },
              ],
            },
            {
              t: "p",
              text: "Gitrene vokser via 6×6, 7×7 og 8×8 op til 9×9 og 10×10. Gåden kommer fra Japan, hvor gådeblade gjorde den kendt; i resten af verden hedder den **Shikaku** (”del i firkanter”), i Brainura ”Firkanter”.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Ikke at forveksle med Shikaku fra Naruto",
              text: "Søger du på ordet, dukker der også en figur fra animeserien Naruto op. Den har intet med gåden at gøre: her handler det om rektangler og tal.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hvad er reglerne i Shikaku?", a: "Del gitteret i rektangler, så hvert rektangel indeholder præcis ét tal, og arealet er lig med det tal. Hvert felt hører til et rektangel." },
        { q: "Skal man gætte?", a: "Nej. Hver opgave i Brainura har præcis én løsning, som du finder med logik." },
        { q: "Hvilke logiske gåder ligner Shikaku?", a: "Sudoku og kakuro hører til samme familie af talgåder på et gitter. Sudoku findes også i Brainura." },
        { q: "Er ”Firkanter” gratis?", a: "Det er et Premium-spil, der indgår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spejltegning ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "spejltegning",
    name: "Spejltegning",
    blurb: "Tegn billedets anden halvdel, symmetrisk om aksen.",
    page: {
      title: "Spejltegning: tegn den symmetriske halvdel",
      description:
        "Spejltegning som spil for rumopfattelsen: tegn den symmetriske halvdel af et billede, felt for felt. Reglen for symmetri, niveauer og tips.",
      h1: "Spejltegning: gør det symmetriske billede færdigt",
      cluster: "spejltegning · tegne spejlvendt · symmetri",
      lead:
        "Halvdelen af billedet står på et gitter. Tegn den anden halvdel: det nøjagtige spejlbillede i et spejl på den stiplede akse, med fingeren, felt for felt.",
      howToPlay: [
        { title: "Begynd ved aksen", text: "Tryk på startpunktet på den stiplede linje." },
        { title: "Tegn", text: "Bevæg fingeren. Linjen forbliver lige, og et hjørne låses, når du skifter retning." },
        { title: "Ret forsigtigt", text: "Går du tilbage over din linje, viskes den ud, men hvert udvisket hjørne koster præcision." },
        { title: "Mål", text: "Nå målringen, og se, hvor nøjagtig din halvdel er." },
      ],
      sections: [
        {
          id: "hvorfor-svaert",
          h2: "Hvorfor spejltegning er sværere, end det ser ud",
          blocks: [
            {
              t: "p",
              text: "Et spejl bytter om på højre og venstre, men lader op og ned være. Hånden vil bare kopiere formen, så hvert sving er en lille beslutning: mod aksen eller væk fra den? Jo længere linjen går fra aksen, desto lettere mister du afstanden: en fejl på ét felt ved det første hjørne trækker du med dig til målet.",
            },
            {
              t: "table",
              head: ["Niveau", "Hvad du ser, mens du tegner"],
              rows: [
                ["1–10", "Den rigtige vej som et svagt spor"],
                ["11+", "Ingenting: du tegner blindt, løsningen vises ved målet"],
                ["Højere", "Flere hjørner og flere separate dele i billedet"],
              ],
            },
            shot("Spejltegning", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "tegne-spejlvendt",
          h2: "Tegne spejlvendt på et gitter: reglen på tre linjer",
          blocks: [
            {
              t: "p",
              text: "Spejlsymmetri findes overalt: sommerfuglevinger, facaderne på mange huse, et blad, vores eget ansigt, der alligevel aldrig er helt symmetrisk. Fordi vi ser den hele tiden, virker den let at efterligne. Hjernen genkender en symmetrisk form med det samme, men at bygge den punkt for punkt er noget andet: du skal måle afstande og vende retninger i hovedet.",
            },
            {
              t: "table",
              head: ["På forlægget", "I den halvdel, du tegner"],
              rows: [
                ["To felter til venstre for aksen", "To felter til højre for aksen"],
                ["En linje opad mod højre", "En linje opad mod venstre"],
                ["Et hjørne højt oppe", "Et hjørne i samme højde"],
              ],
              note: "Afstandene til aksen forbliver de samme, vandrette retninger vendes, højden ændrer sig ikke.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Sådan tegner du den anden halvdel nøjagtigt",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Følg først med blikket", text: "Et kig langs forlægget, før du begynder, sparer viskning senere." },
                { title: "Tæl felter, gæt ikke", text: "Hvert spejlet hjørne ligger lige så langt fra aksen som originalen." },
                { title: "Hjørne for hjørne", text: "Find forlæggets næste hjørne, spejl dets placering, og træk først derefter linjen." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ikke laboratoriets spejltegningstest",
              text: "I den klassiske laboratorieopgave tegner du efter en figur, mens du kun ser din egen hånd i et spejl. Her ser du hånden som normalt, og den spejlede halvdel tegner du selv.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hvad træner spejltegning?", a: "Rumopfattelse: at holde en form i hovedet og vende den. En sjov øvelse i netop den færdighed; løfter om store fordele for hjernen bekræftes ikke af forskningen." },
        { q: "Er det det samme som at tegne med begge hænder på én gang?", a: "Nej. At tegne med begge hænder på én gang er koordination: til det har Brainura spillet ”Tegn i takt”. Her tegner én hånd den symmetriske halvdel." },
        { q: "Er det her spejltesten fra psykologien?", a: "Nej. I den klassiske test tegner du efter en figur og ser på din hånd i et spejl. Her ser du hånden som normalt og tegner den spejlede halvdel selv." },
        { q: "Er spillet gratis?", a: "Det er et Premium-spil, der indgår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gæt følelsen (ansigtsudtryk) ─────────────────────────
  {
    key: "read-the-face",
    slug: "ansigtsudtryk",
    name: "Gæt følelsen",
    blurb: "Navngiv følelsen i ansigtet, fra et bredt smil til et glimt af foragt.",
    page: {
      title: "Ansigtsudtryk: spil til at genkende følelser",
      description:
        "Spillet ”Gæt følelsen”: aflæs følelser i ansigtsudtryk, fra et bredt smil til foragt, og lær at skelne dem, der ligner hinanden.",
      h1: "Ansigtsudtryk: aflæs følelser i ansigtet",
      cluster: "ansigtsudtryk · genkende følelser · mikroudtryk",
      lead:
        "Princippet er enkelt: et ansigt vises, og du navngiver den følelse, det udtrykker. På høje niveauer bliver mimikken mere subtil, blinker forbi på en brøkdel af et sekund eller viser kun øjnene. Sådan træner du at aflæse følelser i ansigtsudtryk, i korte runder.",
      howToPlay: [
        { title: "Kig", text: "Et ansigt vises. Tryk på den følelse, det viser." },
        { title: "Svar hurtigt", text: "Jo hurtigere du svarer, desto flere point pr. ansigt." },
        { title: "Lær af fejlene", text: "Forkert? Ansigtet vises med fuldt udtryk, og det rigtige navn lyser op." },
        { title: "Voks", text: "Følelserne bliver mere subtile og svarene mere ens. Senere blinker ansigtet kun forbi, nogle gange ses kun øjnene." },
      ],
      sections: [
        {
          id: "genkende",
          h2: "Genkende følelser: sådan skelner du ansigtsudtryk",
          blocks: [
            {
              t: "table",
              caption: "Hvad du skal kigge efter",
              head: ["Følelse", "Kendetegn"],
              rows: [
                ["**Glæde** (ægte)", "Kinderne løftes, og smilerynker ses omkring øjnene. Et høfligt smil bliver ofte på læberne."],
                ["**Overraskelse**", "Øjenbrynene løftes i en bue, øjnene spærres op, hagen falder."],
                ["**Frygt**", "Også opspærrede øjne, men øjenbrynene trækkes sammen, og læberne strækkes ud til siderne."],
                ["**Vrede**", "Øjenbrynene sænkes og trækkes sammen, læberne presses sammen."],
                ["**Afsky**", "Næsen rynkes, overlæben løftes."],
                ["**Foragt**", "Ensidig: den ene mundvig spændes og løftes."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Frygt eller overraskelse?",
              text: "I begge spærres øjnene op. Se på øjenbrynene: løftet i en bue er overraskelse, trukket sammen er frygt.",
            },
            shot("Gæt følelsen", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "ansigter",
          h2: "Ansigter tegnet af kode: sådan bliver de til",
          blocks: [
            {
              t: "p",
              text: "Ansigterne tegnes af appen selv ud fra de muskelbevægelser, som hvert udtryk består af, efter det **Facial Action Coding System (FACS)**, som forskere bruger. Sådan kan spillet indstille præcis, hvor stærkt et udtryk er, og vise den samme følelse på ansigter i forskellige aldre og med forskelligt udseende.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "følelser: de seks klassiske plus foragt" },
                { value: "1", label: "af dem ses kun på den ene side af ansigtet" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Og mikroudtryk?",
              text: "Ansigtets korte glimt på høje niveauer minder om såkaldte mikroudtryk. Men det her er en øvelse i opmærksomhed på ansigter, ingen ”løgnedetektor”: ud fra mimikken kan man ikke pålideligt afgøre, om nogen lyver.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kan man blive bedre til at genkende følelser?", a: "Med øvelse genkender mennesker udtryk hurtigere og sikrere i opgaver som denne. I en rigtig samtale spiller også sammenhæng, stemme og kropsholdning ind: se spillet som træning af opmærksomheden, ikke som en empatitest." },
        { q: "Hvad er mikroudtryk?", a: "Meget korte, ufrivillige ansigtsudtryk, der kan vise en følelse, før personen når at skjule den. Ideen er populær, men forskningen bakker ikke op om, at man kan bruge dem til at afsløre løgne." },
        { q: "Hvilke følelser er med i spillet?", a: "Glæde, tristhed, vrede, frygt, overraskelse, afsky og foragt, i forskellig styrke." },
        { q: "Er det her en test af følelsesmæssig intelligens?", a: "Nej. Tests af følelsesmæssig intelligens er spørgeskemaer om adfærd og relationer. ”Gæt følelsen” er et spil, der går ud på at aflæse mimik." },
        { q: "Er spillet gratis?", a: "Det er et Premium-spil, der indgår i Premium-abonnementet. Også ”Empati”, et hurtigere spil om behagelige og ubehagelige udtryk, indgår i Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Følg linjen ─────────────────────────
  {
    key: "line-tracing",
    slug: "folg-linjen",
    name: "Følg linjen",
    blurb: "Følg en linje i virvaret med blikket, og find ud af, hvor den ender.",
    page: {
      title: "Følg linjen: øvelse i visuel perception",
      description:
        "Følg linjen gennem et virvar kun med blikket, og find ud af, hvor den ender. En øvelse i visuel perception og opmærksomhed for voksne.",
      h1: "Følg linjen med blikket",
      cluster: "følg linjen · visuel perception · følge linjer",
      lead:
        "Til venstre tal, til højre bogstaver og i midten et nøgle af krydsende linjer. Du følger én af dem kun med blikket og trykker på det bogstav, hvor den slutter. Ingen børnehaveopgaver: snesevis af kryds og en timer.",
      howToPlay: [
        { title: "Find starten", text: "Under nøglet vises et tal. Find dets linje i venstre side." },
        { title: "Kun med blikket", text: "Hold øjnene på stregen gennem alle kryds, uden finger." },
        { title: "Tryk på slutningen", text: "Tryk på det bogstav, hvor linjen ender." },
        { title: "Voks", text: "På høje niveauer kommer der flere linjer, kryds og løkker." },
      ],
      sections: [
        {
          id: "oprindelse",
          h2: "Hvor idéen kommer fra",
          blocks: [
            {
              t: "p",
              text: "Spillet bygger på **Groffman Visual Tracing Test**, en opgave fra forskningen i syn og opmærksomhed: du følger en streg i et nøgle med blikket uden at bruge fingeren. Øjnene skal blive på én vej, mens snesevis af andre prøver at trække dem væk.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prøv på papir",
              text: "Tegn fem lange, snoede streger med en blyant, der krydser hinanden så tit som muligt, sæt tal til venstre og bogstaver til højre, og bed nogen sige, hvor streg 3 ender, kun med blikket. Byt så roller. Du opdager hurtigt, at de spidse kryds er sværest: præcis dér bliver der også flest fejl i spillet.",
            },
            shot("Følg linjen", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tips",
          h2: "Visuel perception: sådan mister du ikke stregen",
          blocks: [
            {
              t: "ul",
              items: [
                "**Sæt farten ned ved kryds.** De fleste fejl opstår, hvor to streger mødes i en spids vinkel. Tjek, hvor din streg fortsætter, før du går videre.",
                "**Ingen hænder.** Med fingeren er det lettere, og netop derfor handler dette spil om øjnene.",
                "**Mistet stregen? Begynd forfra.** Gå tilbage til starten i stedet for at gætte midt i nøglet.",
              ],
            },
            {
              t: "p",
              text: "Visuel perception er en samlebetegnelse for, hvordan hjernen tolker det, øjnene ser: former, afstande, retninger. Her øver du især én del af den, nemlig at holde blikket på en bestemt bane, mens alt andet forsøger at forstyrre.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Endnu en øvelse kun for øjnene",
              text: "Schulte-tabellen: find tallene fra 1 til 25 i rækkefølge med det perifere syn.",
              button: "Prøv online",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvad træner denne øvelse?", a: "At følge en streg blandt distraktorer kræver følgebevægelser med øjnene og selektiv opmærksomhed. Som i alle spil til hjernetræning bliver du især bedre i selve spillet." },
        { q: "Hvorfor skal man ikke følge stregen med fingeren?", a: "Med fingeren er det meget lettere: den holder pladsen, mens blikket vandrer. Pointen er, at kun blikket skal holde vejen." },
        { q: "Er det øvelser for børn?", a: "Opgaver i visuel perception til børnehaven træner noget andet. Dette spil er for voksne: snesevis af krydsende streger, løkker og en timer." },
        { q: "Er spillet gratis?", a: "Ja, det er et af Brainuras gratis spil, uden reklamer." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (matematik gåder med billeder) ─────────────────────────
  {
    key: "mathmoji",
    slug: "matematik-gader-med-billeder",
    name: "Mathmoji",
    blurb: "Regnestykker med billeder: find ud af, hvad hvert symbol er værd, og løs den sidste linje.",
    page: {
      title: "Matematik gåder med billeder: emoji-gåder med svar",
      description:
        "Matematik gåder med billeder for voksne: find tallet bag hvert symbol, og løs det sidste regnestykke. Et eksempel med svar og de typiske fælder.",
      h1: "Matematik gåder med billeder: spillet ”Mathmoji”",
      cluster: "matematik gåder med billeder · regnegåder · emoji regnegåde",
      lead:
        "Nogle regnestykker, hvor symboler står i stedet for tal. Find ud af, hvad hvert billede er værd, og løs den sidste linje. Den slags gåder deles flittigt på sociale medier; i Brainura hedder spillet ”Mathmoji”.",
      howToPlay: [
        { title: "Kig", text: "Hvert symbol står for et bestemt tal." },
        { title: "Løs trin for trin", text: "Begynd med regnestykket med én ubekendt, og sæt så ind." },
        { title: "Svar", text: "Løs den sidste linje, og vælg det rigtige svar." },
      ],
      sections: [
        {
          id: "eksempel",
          h2: "Matematik gåder med billeder: et eksempel med svar",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Der er kun én slags symbol, så et æble er værd **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + to bananer = 18, så en banan er værd **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metode",
          h2: "Regnegåder: metoden i fire trin",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Find den enkleste linje", text: "Den med én slags symbol, eller med to, hvor du allerede kender det ene." },
                { title: "Skriv værdien ned", text: "I hovedet eller på papir: 🍎 = 10. Stol ikke på fornemmelsen." },
                { title: "Sæt ind", text: "Sæt den fundne værdi ind i de andre linjer: hver linje har nu én ubekendt mindre." },
                { title: "Læs den sidste linje igen", text: "Tjek tegn, antal symboler og hvad der spørges om, før du vælger svar." },
              ],
            },
            {
              t: "p",
              text: "Det er samme metode som ligningssystemer i skolen, bare med frugt og dyr i stedet for x og y. Den, der følger den trin for trin, laver langt færre fejl end den, der gætter på øjemål.",
            },
          ],
        },
        {
          id: "faelder",
          h2: "Sådan undgår du fælderne",
          blocks: [
            {
              t: "p",
              text: "De forkerte svar er ikke tilfældige: de kommer fra typiske fejl. Et for nemt svar er værd at tjekke:",
            },
            {
              t: "ul",
              items: [
                "**forvekslet tegn**: + læst som −;",
                "**glemt faktor**: et symbol talt én gang i stedet for to;",
                "et svar, der er **én for stort eller for lille**;",
                "**forvekslede værdier** for to symboler.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "I nogle gåder er spørgsmålet vendt om: så gælder det et symbols værdi eller det manglende tegn i regnestykket. Læs først, hvad der spørges om, og regn så.",
            },
          ],
        },
        {
          id: "sociale-medier",
          h2: "Hvorfor disse gåder deles så meget",
          blocks: [
            {
              t: "p",
              text: "Regnestykker med billeder ligner en spøg, men er ægte algebra: hvert symbol er en variabel, og løsningen er den samme indsættelse som i skolen. Enkle billeder og en lumsk sidste linje: derfor bliver de delt, og svaret diskuteret.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Skal man være god til matematik?", a: "Nej. Regnestykkerne er enkle, sværheden ligger i omhyggelig læsning og logik trin for trin." },
        { q: "Er det gåder for børn?", a: "De første niveauer kan alle klare, men så kommer lumskere gåder for voksne: fælder blandt svarene og omvendte spørgsmål." },
        { q: "Er ”Mathmoji” gratis?", a: "Det er et Premium-spil, der indgår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Regneslangen ─────────────────────────
  {
    key: "math-snake",
    slug: "regneslangen",
    name: "Regneslangen",
    blurb: "Styr slangen hen til det rigtige svar: et forkert tal afslutter spillet.",
    page: {
      title: "Regneslangen: snake-spil med regnestykker",
      description:
        "Regneslangen er et snake-spil med regnestykker: styr slangen hen til det rigtige svar, et forkert tal afslutter spillet. Regler og tips til dette matematikspil.",
      h1: "Regneslangen: snake med regnestykker",
      cluster: "Regneslangen · snake spil · matematikspil online",
      lead:
        "Det klassiske snake-spil med et twist: over spillepladen står et regnestykke, og slangen skal spise det rigtige svar. Bider du i et forkert tal, er spillet slut.",
      howToPlay: [
        { title: "Regn", text: "Løs regnestykket i taleboblen." },
        { title: "Styr", text: "Med piletasterne styrer du slangen mod det rigtige svar." },
        { title: "Ingen fejl", text: "Et forkert tal afslutter spillet med det samme." },
        { title: "Voks", text: "Hvert rigtigt svar giver et nyt regnestykke og en længere slange. Gennem kanterne kommer du ud på den anden side, men du må ikke bide dig selv i halen." },
      ],
      sections: [
        {
          id: "to-opgaver",
          h2: "Snake spil med to opgaver på én gang",
          blocks: [
            {
              t: "p",
              text: "Spillet tvinger dig til at regne og planlægge en vej på samme tid. At stoppe op og tænke går ikke: slangen bevæger sig hele tiden, så svaret skal komme, mens du allerede styrer. Senere bliver regnestykkerne sværere og slangen hurtigere og længere.",
            },
            {
              t: "p",
              text: "Derfor går vejen oftere galt end regnestykket: mens du leder efter resultatet, skal du vide, hvor hoved og hale er, og hvilken vej til det rigtige tal der stadig er fri. Hovedregning og planlægning kæmper om den samme opmærksomhed.",
            },
            {
              t: "compare",
              good: { title: "Kan rettes", items: ["Et forkert sving", "En lang omvej", "Gå gennem kanten"] },
              bad: { title: "Spillet er slut", items: ["Spise et forkert tal", "Bide sig selv i halen"] },
            },
            shot("Regneslangen", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tips",
          h2: "Tips til slangespillet",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Regn først, styr bagefter", text: "Et forkert sving kan rettes, et forkert tal kan ikke." },
                { title: "Brug kanterne", text: "Ud på den ene side og ind på den anden er ofte den korteste vej." },
                { title: "Pas på halen", text: "Når slangen vokser, så læg svingene, så der er plads til det næste." },
              ],
            },
            {
              t: "p",
              text: "Kender du det gamle slangespil fra Nokia-telefonerne, er styringen den samme. Forskellen er, at maden her ikke er tilfældig: kun ét tal på pladen er det rigtige.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-spil",
              text: "Premium-spil indgår i Premium-abonnementet. En god start er ”Hovedregning”, den gratis træning i at regne i hovedet.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvilken slags regning er med?", a: "Hurtig hovedregning, der bliver sværere, jo længere spillet varer." },
        { q: "Hvad adskiller det fra et almindeligt snake-spil?", a: "Styringen er den samme, men der er kun én rigtig ”mad”: det rigtige svar på regnestykket. Alle andre tal afslutter spillet, så regn først og styr bagefter." },
        { q: "Er ”Regneslangen” gratis?", a: "Det er et Premium-spil, der indgår i Premium-abonnementet. Det gratis alternativ er ”Hovedregning”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spejllæsning (spejlskrift) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "spejlskrift",
    name: "Spejllæsning",
    blurb: "Læs en spejlvendt tekst, og svar på et spørgsmål.",
    page: {
      title: "Spejlskrift: sådan læser du den hurtigere",
      description:
        "En kort tekst i spejlskrift eller på hovedet, og så et spørgsmål. Hvorfor spejlskrift er svær at læse, hvordan du læser den hurtigere, og Leonardo da Vinci.",
      h1: "Spejlskrift: spejlvendt tekst og tekst på hovedet",
      cluster: "spejlskrift · læse spejlvendt · spejllæsning",
      lead:
        "En kort tekst står i spejlskrift, som hvis du så den i et spejl. Læs den, før tiden løber ud, og svar på et spørgsmål. Spillet har en søster, ”Læs på hovedet”, hvor teksten står på hovedet.",
      howToPlay: [
        { title: "Læs", text: "Læs den spejlvendte tekst grundigt. Du har så meget tid, som dit niveau tillader." },
        { title: "Svar", text: "Svar på et spørgsmål om det, du har læst." },
        { title: "Voks", text: "På høje niveauer viskes nogle ord ud, bogstaverne rykker tættere sammen, og teksten hælder." },
      ],
      sections: [
        {
          id: "hvorfor-svaert",
          h2: "Hvorfor spejlskrift er svær at læse",
          blocks: [
            { t: "p", text: "En øvet læser genkender et helt ord med ét blik. Spejler du teksten, forsvinder den genvej:" },
            {
              t: "ul",
              items: [
                "bogstaver som **b** og **d**, **p** og **q** bytter plads med hinanden;",
                "ordenes velkendte former forsvinder;",
                "øjnene skal gå fra højre mod venstre.",
              ],
            },
            {
              t: "p",
              text: "At læse spejlvendt går derfor langsomt i starten: du læser næsten bogstav for bogstav og bliver hurtigere, efterhånden som de spejlede former bliver kendte. Fordi der følger spørgsmål efter teksten, er det ikke nok at tyde den: du skal holde på indholdet, mens opmærksomheden er hos bogstaverne.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prøv uden app",
              text: "Skriv dit navn på en seddel, hold den med skriften mod et vindue eller foran et spejl, og læs spejlbilledet højt. Gør så det samme med en længere sætning. Som regel går det første ord trægt, og efter et par sekunder begynder øjet at fange de spejlede bogstaver: præcis det, spillet træner, bare derhjemme.",
            },
            shot("Spejllæsning", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Fra Leonardo da Vinci til dette spil",
          blocks: [
            {
              t: "p",
              text: "Spejlskriftens mest berømte mester er Leonardo da Vinci: han fyldte sine notesbøger med spejlvendt håndskrift, fra højre mod venstre.",
            },
            {
              t: "table",
              head: ["Spil", "Hvordan teksten er vendt", "Adgang"],
              rows: [
                ["**Læs på hovedet**", "På hovedet", "Gratis"],
                ["**Dette spil**", "Spejlet fra venstre mod højre", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Hos børn, der lærer at skrive, er vendte bogstaver og spejlvendt skrift almindeligt og går som regel over af sig selv. Er du bekymret, så tal med en fagperson (lærer, talepædagog eller læge): dette spil siger intet om det.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Sådan læser du spejlet tekst hurtigere",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begynd til højre", text: "Find begyndelsen af linjen, og læs i blokke på to-tre ord." },
                { title: "Læn dig op ad betydningen", text: "Er emnet klart, gætter du mange ord ud fra de første bogstaver." },
                { title: "Gå ikke tilbage", text: "Læs videre: spørgsmålene gælder kernen, ikke hvert ord." },
              ],
            },
            {
              t: "cta",
              href: "/artikler/hurtiglaesning",
              title: "Og hvad med at læse hurtigere i det hele taget?",
              text: "Hvad forskningen siger om hurtiglæsning, øjenbevægelser og forståelse.",
              button: "Læs artiklen",
            },
          ],
        },
      ],
      faq: [
        { q: "Giver det mening at øve sig i at læse spejlvendt?", a: "Det er en sjov måde at gøre en automatisk færdighed svær igen, og med øvelse læser du hurtigere. Beviser for, at det forbedrer læsning eller tænkning generelt, mangler: se det som en udfordring." },
        { q: "Hvad er forskellen på at skrive spejlskrift?", a: "Det er to sider af samme sag: når du skriver spejlskrift, skriver du med spejlvendt håndskrift, som Leonardo; her læser du sådan en tekst." },
        { q: "Er det det samme at læse baglæns?", a: "Næsten. At læse baglæns betyder som regel at læse ord fra enden; her er hele teksten spejlet, så også selve bogstaverne er vendt." },
        { q: "Er læsespillene gratis?", a: "”Læs på hovedet” er gratis, dette spil indgår i Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-test",
    name: "Bourdon-test",
    blurb: "Bourdons overstregningstest som spil: find og tæl alle mål i gitteret.",
    page: {
      title: "Bourdon-test: en opmærksomhedstest som spil",
      description:
        "Bourdon-test som spil for opmærksomheden: tæl bogstaver, cifre, terningøjne eller stjernebilleder. Testens oprindelse, og hvordan du undgår fejl.",
      h1: "Bourdon-test: den klassiske opmærksomheds­test som spil",
      cluster: "Bourdon-test · opmærksomhedstest · overstregningstest",
      lead:
        "Her er Bourdon-testen i spilform: i Brainura har du et gitter fuldt af tegn og et mål. Gå gitteret grundigt igennem, tæl hver gang målet optræder, og vælg det rigtige antal, før tiden er gået.",
      howToPlay: [
        { title: "Se på målet", text: "Over gitteret står et bogstav, et ciffer, en terningside eller et stjernebillede." },
        { title: "Søg og tæl", text: "Tæl hver gang målet optræder i gitteret." },
        { title: "Vælg antal", text: "Vælg den rigtige sum blandt svarene." },
        { title: "I tide", text: "Svar, før tiden er gået. På høje niveauer er gitrene tættere og tegnene mere ens." },
      ],
      sections: [
        {
          id: "udgaver",
          h2: "Fire udgaver",
          blocks: [
            {
              t: "table",
              head: ["Udgave", "Hvad du tæller", "Hvor sværheden ligger"],
              rows: [
                ["**Bogstaver**", "Målbogstavet", "Bogstaver, der ligner hinanden, som b og d"],
                ["**Cifre**", "Målcifret", "Cifre, der ligner hinanden, som 6 og 9"],
                ["**Terning**", "En terningside", "At skelne fem og seks øjne med ét blik"],
                ["**Stjernebilleder**", "Et mønster af stjerner", "Mønstre i stedet for tegn"],
              ],
            },
            shot("Bourdon-test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "hvad-er",
          h2: "Hvad er Bourdon-testen?",
          blocks: [
            {
              t: "p",
              text: "Opgaven går tilbage til den franske psykolog **Benjamin Bourdon**, der i slutningen af 1800-tallet beskrev et forsøg, hvor man streger bogstaver over. Varianter af det, **overstregningstests**, bruges stadig i psykologien til at se, hvor vedholdende og selektiv nogens opmærksomhed er: hvor jævnt personen går materialet igennem uden at overse mål eller tælle dobbelt.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Et spil, ingen udredning",
              text: "Hos psykologen er det et måleredskab med en fast procedure. Her er det et øvelsesspil for voksne: resultatet er ikke en diagnose, og den kan kun stilles af en fagperson.",
            },
          ],
        },
        {
          id: "familie",
          h2: "Overstregningstest: en familie af opgaver",
          blocks: [
            {
              t: "p",
              text: "Efter Bourdon er der udviklet mange lignende opgaver. De har alle samme opbygning: meget materiale at gå igennem, få mål blandt tegn, der ligner hinanden, og en tid, der løber.",
            },
            {
              t: "table",
              head: ["Opgave", "Hvad du leder efter"],
              rows: [
                ["**Overstregning af bogstaver**", "Et eller to bogstaver i rækker af trykte bogstaver"],
                ["**d2-testen**", "Bogstavet d med to streger blandt d og p med et andet antal streger"],
                ["**Dette spil**", "Bogstaver, cifre, terningsider eller stjernebilleder, talt i stedet for overstreget"],
              ],
              note: "I psykologien gennemføres opgaverne efter strenge regler; i spillet bruges de kun til øvelse.",
            },
          ],
        },
        {
          id: "uden-fejl",
          h2: "Opmærksomhedstest uden fejl: sådan gør du",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Følg en fast vej", text: "Række for række, som når du læser. Hop i gitteret er den vigtigste årsag til oversete mål og dobbelttælling." },
                { title: "Tæl undervejs", text: "Hold tællingen løbende i stedet for at ville se summen med ét blik." },
                { title: "Tjek tegn, der ligner hinanden", text: "Et hurtigt ekstra kig koster mindre end et forkert svar." },
              ],
            },
            {
              t: "p",
              text: "Testen er også kendt fra udvælgelsen af lokomotivførere og andre job, hvor man skal holde koncentrationen længe. Der er det en del af et fastlagt forløb; her kan du bare øve dig i dit eget tempo.",
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Endnu en klassisk øvelse for opmærksomheden",
              text: "Stroop-testen: vælg farven, ikke ordet, og mål din interferenseffekt.",
              button: "Prøv online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hvad måler en overstregningstest?", a: "Vedholdende og selektiv opmærksomhed: evnen til længe og omhyggeligt at lede efter et mål blandt forstyrrende tegn. Spiludgaven er til øvelse, ikke til måling." },
        { q: "Er det den samme Bourdon-test, som psykologer bruger?", a: "Nej. En psykolog bruger en standardiseret udgave med en fast procedure. Dette spil låner kun idéen og er tænkt som træning for voksne." },
        { q: "Er spillet gratis?", a: "Det er et Premium-spil, der indgår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },
];
