// Norske spillsider, del to (03.12.2026). Kjerner — docs/growth/seo/pages/games/<key>.nb.md. Bokmål, tiltale «du».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./nb-games";

const U = "2026-12-03";

export const NB_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Firkanter (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Firkanter",
    blurb: "Den japanske gåten Shikaku: del rutenettet i rektangler etter tallene.",
    page: {
      title: "Shikaku: regler for den logiske gåten",
      description:
        "Shikaku er en japansk logisk gåte: del rutenettet i rektangler med et areal lik tallet inni. Regler, tips og nivåer i Brainura.",
      h1: "Shikaku: den logiske gåten med rektangler",
      cluster: "Shikaku · logiske gåter for voksne · japanske gåter",
      lead:
        "Shikaku er en japansk logisk gåte: del rutenettet i rektangler slik at hvert rektangel inneholder nøyaktig ett tall, og tallet er lik arealet til rektangelet. Du teller bare ruter, resten er logikk. I Brainura heter spillet «Firkanter».",
      howToPlay: [
        { title: "Tegn", text: "Dra fingeren over rutenettet for å tegne et rektangel." },
        { title: "Ett tall per del", text: "I hvert rektangel står nøyaktig ett tall." },
        { title: "Areal = tall", text: "Antallet ruter er lik tallet." },
        { title: "Fyll alt", text: "Dekk hele rutenettet uten hull eller overlapp. Trykk på et rektangel for å fjerne det." },
      ],
      sections: [
        {
          id: "former",
          h2: "Hvilke rektangler hvert tall tillater",
          blocks: [
            {
              t: "table",
              head: ["Tall", "Mulige rektangler", "Hvordan det hjelper"],
              rows: [
                ["1", "1×1", "Alltid én rute: tegn den med en gang"],
                ["4", "1×4, 2×2, 4×1", "Tre former, ofte passer bare én"],
                ["5, 7 (primtall)", "1×5, 5×1 · 1×7, 7×1", "Bare rette strimler: høyst to retninger"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Fire former: vent til naboene er klare"],
              ],
            },
            shot("Firkanter", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "lose",
          h2: "Slik løser du en Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begynn med det opplagte", text: "Enere og tall i et hjørne eller klemt inn mellom andre tall har ofte bare én mulig form." },
                { title: "Se på tomme ruter", text: "Kan bare ett talls rektangel nå en rute, hører ruten til det tallet. Det låser ofte opp en vanskelig oppgave." },
                { title: "Bruk primtallene", text: "5 eller 7 er alltid en rett strimmel: du sjekker høyst to retninger." },
                { title: "Sjekk etter hvert trekk", text: "Hvert rektangel fjerner muligheter fra naboene. Se hvilke tall ved siden av som nå er entydige." },
              ],
            },
          ],
        },
        {
          id: "logiske-gater",
          h2: "Logiske gåter for voksne: nivåer og opprinnelse",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "de første rutenettene, mange hint" },
                { value: "10×10", label: "de største rutenettene, færre hint" },
                { value: "1", label: "løsning per oppgave, uten gjetning" },
              ],
            },
            {
              t: "p",
              text: "Rutenettene vokser via 6×6, 7×7 og 8×8 opp til 9×9 og 10×10. Gåten kommer fra Japan, der gåteblader gjorde den kjent; i resten av verden heter den **Shikaku** («del i firkanter»), i Brainura «Firkanter».",
            },
            {
              t: "callout",
              kind: "note",
              title: "Ikke å forveksle med Shikaku fra Naruto",
              text: "Søker du på ordet, dukker det også opp en figur fra animeserien Naruto. Den har ingenting med gåten å gjøre: her handler det om rektangler og tall.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hva er reglene i Shikaku?", a: "Del rutenettet i rektangler slik at hvert rektangel inneholder nøyaktig ett tall, og arealet er lik det tallet. Hver rute hører til et rektangel." },
        { q: "Må man gjette?", a: "Nei. Hver oppgave i Brainura har nøyaktig én løsning, som du finner med logikk." },
        { q: "Hvilke logiske gåter ligner Shikaku?", a: "Sudoku og kakuro hører til samme familie av tallgåter på et rutenett. Sudoku finnes også i Brainura." },
        { q: "Er «Firkanter» gratis?", a: "Det er et Premium-spill som inngår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Speiltegning ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "speiltegning",
    name: "Speiltegning",
    blurb: "Tegn den andre halvdelen av bildet, symmetrisk om aksen.",
    page: {
      title: "Speiltegning: tegn den symmetriske halvdelen",
      description:
        "Speiltegning som spill for romforståelsen: tegn den symmetriske halvdelen av et bilde, rute for rute. Regelen for symmetri, nivåer og tips.",
      h1: "Speiltegning: gjør det symmetriske bildet ferdig",
      cluster: "speiltegning · tegne speilvendt · symmetri",
      lead:
        "Halvparten av bildet står på et rutenett. Tegn den andre halvparten: det nøyaktige speilbildet i et speil på den stiplede aksen, med fingeren, rute for rute.",
      howToPlay: [
        { title: "Begynn ved aksen", text: "Trykk på startpunktet på den stiplede linjen." },
        { title: "Tegn", text: "Beveg fingeren. Linjen holder seg rett, og et hjørne låses når du skifter retning." },
        { title: "Rett forsiktig", text: "Går du tilbake over linjen din, viskes den ut, men hvert utvisket hjørne koster nøyaktighet." },
        { title: "Mål", text: "Nå målringen, og se hvor nøyaktig halvdelen din er." },
      ],
      sections: [
        {
          id: "hvorfor-vanskelig",
          h2: "Hvorfor speiltegning er vanskeligere enn det ser ut",
          blocks: [
            {
              t: "p",
              text: "Et speil bytter om på høyre og venstre, men lar opp og ned være. Hånden vil bare kopiere formen, så hver sving er en liten beslutning: mot aksen eller bort fra den? Jo lenger linjen går fra aksen, desto lettere mister du avstanden: en feil på én rute ved det første hjørnet drar du med deg helt til målet.",
            },
            {
              t: "table",
              head: ["Nivå", "Hva du ser mens du tegner"],
              rows: [
                ["1–10", "Den riktige veien som et svakt spor"],
                ["11+", "Ingenting: du tegner i blinde, løsningen vises ved målet"],
                ["Høyere", "Flere hjørner og flere separate deler i bildet"],
              ],
            },
            shot("Speiltegning", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "tegne-speilvendt",
          h2: "Tegne speilvendt på et rutenett: regelen på tre linjer",
          blocks: [
            {
              t: "p",
              text: "Speilsymmetri finnes overalt: sommerfuglvinger, fasadene på mange hus, et blad, vårt eget ansikt, som likevel aldri er helt symmetrisk. Fordi vi ser den hele tiden, virker den lett å etterligne. Hjernen kjenner igjen en symmetrisk form med en gang, men å bygge den punkt for punkt er noe annet: du må måle avstander og snu retninger i hodet.",
            },
            {
              t: "table",
              head: ["På forelegget", "I halvdelen du tegner"],
              rows: [
                ["To ruter til venstre for aksen", "To ruter til høyre for aksen"],
                ["En linje oppover mot høyre", "En linje oppover mot venstre"],
                ["Et hjørne høyt oppe", "Et hjørne i samme høyde"],
              ],
              note: "Avstandene til aksen blir de samme, vannrette retninger snus, høyden endrer seg ikke.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Slik tegner du den andre halvdelen nøyaktig",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Følg først med blikket", text: "Et blikk langs forelegget før du begynner, sparer visking senere." },
                { title: "Tell ruter, ikke gjett", text: "Hvert speilet hjørne ligger like langt fra aksen som originalen." },
                { title: "Hjørne for hjørne", text: "Finn neste hjørne i forelegget, speil plasseringen, og trekk først da linjen." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ikke laboratoriets speiltegningstest",
              text: "I den klassiske laboratorieoppgaven tegner du etter en figur mens du bare ser din egen hånd i et speil. Her ser du hånden som vanlig, og den speilede halvdelen tegner du selv.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hva trener speiltegning?", a: "Romforståelse: å holde en form i hodet og snu den. En morsom øvelse i akkurat den ferdigheten; løfter om store fordeler for hjernen bekreftes ikke av forskningen." },
        { q: "Er det det samme som å tegne med begge hender samtidig?", a: "Nei. Å tegne med begge hender samtidig er koordinasjon: til det har Brainura spillet «Synkrontegning». Her tegner én hånd den symmetriske halvdelen." },
        { q: "Er dette speiltesten fra psykologien?", a: "Nei. I den klassiske testen tegner du etter en figur og ser på hånden din i et speil. Her ser du hånden som vanlig og tegner den speilede halvdelen selv." },
        { q: "Er spillet gratis?", a: "Det er et Premium-spill som inngår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gjett følelsen (ansiktsuttrykk) ─────────────────────────
  {
    key: "read-the-face",
    slug: "ansiktsuttrykk",
    name: "Gjett følelsen",
    blurb: "Gi følelsen i ansiktet et navn, fra et bredt smil til et glimt av forakt.",
    page: {
      title: "Ansiktsuttrykk: spill for å gjenkjenne følelser",
      description:
        "Spillet «Gjett følelsen»: les følelser i ansiktsuttrykk, fra et bredt smil til forakt, og lær å skille dem som ligner hverandre.",
      h1: "Ansiktsuttrykk: les følelser i ansiktet",
      cluster: "ansiktsuttrykk · gjenkjenne følelser · mikrouttrykk",
      lead:
        "Prinsippet er enkelt: et ansikt vises, og du gir følelsen det uttrykker et navn. På høye nivåer blir mimikken mer subtil, blinker forbi på en brøkdel av et sekund eller viser bare øynene. Slik trener du på å lese følelser i ansiktsuttrykk, i korte runder.",
      howToPlay: [
        { title: "Se", text: "Et ansikt vises. Trykk på følelsen det viser." },
        { title: "Svar raskt", text: "Jo raskere du svarer, desto flere poeng per ansikt." },
        { title: "Lær av feilene", text: "Feil? Ansiktet vises med fullt uttrykk, og riktig navn lyser opp." },
        { title: "Voks", text: "Følelsene blir mer subtile og svarene mer like. Senere blinker ansiktet bare forbi, noen ganger ser du bare øynene." },
      ],
      sections: [
        {
          id: "gjenkjenne",
          h2: "Gjenkjenne følelser: slik skiller du ansiktsuttrykk",
          blocks: [
            {
              t: "table",
              caption: "Hva du skal se etter",
              head: ["Følelse", "Kjennetegn"],
              rows: [
                ["**Glede** (ekte)", "Kinnene løftes, og smilerynker vises rundt øynene. Et høflig smil blir ofte værende på leppene."],
                ["**Overraskelse**", "Øyenbrynene løftes i en bue, øynene sperres opp, haken faller."],
                ["**Frykt**", "Også oppsperrede øyne, men øyenbrynene trekkes sammen, og leppene strekkes ut til sidene."],
                ["**Sinne**", "Øyenbrynene senkes og trekkes sammen, leppene presses sammen."],
                ["**Avsky**", "Nesen rynkes, overleppen løftes."],
                ["**Forakt**", "Ensidig: den ene munnviken strammes og løftes."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Frykt eller overraskelse?",
              text: "I begge sperres øynene opp. Se på øyenbrynene: løftet i en bue er overraskelse, trukket sammen er frykt.",
            },
            shot("Gjett følelsen", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "ansikter",
          h2: "Ansikter tegnet av kode: slik blir de til",
          blocks: [
            {
              t: "p",
              text: "Ansiktene tegnes av appen selv ut fra muskelbevegelsene hvert uttrykk består av, etter **Facial Action Coding System (FACS)**, som forskere bruker. Slik kan spillet stille inn nøyaktig hvor sterkt et uttrykk er, og vise den samme følelsen på ansikter i ulike aldre og med ulikt utseende.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "følelser: de seks klassiske pluss forakt" },
                { value: "1", label: "av dem vises bare på den ene siden av ansiktet" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Og mikrouttrykk?",
              text: "Ansiktets korte glimt på høye nivåer minner om såkalte mikrouttrykk. Men dette er en øvelse i oppmerksomhet på ansikter, ingen «løgndetektor»: ut fra mimikken kan man ikke pålitelig avgjøre om noen lyver.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kan man bli bedre til å gjenkjenne følelser?", a: "Med øvelse kjenner mennesker igjen uttrykk raskere og sikrere i oppgaver som denne. I en ekte samtale spiller også sammenheng, stemme og kroppsholdning inn: se spillet som trening av oppmerksomheten, ikke som en empatitest." },
        { q: "Hva er mikrouttrykk?", a: "Svært korte, ufrivillige ansiktsuttrykk som kan vise en følelse før personen rekker å skjule den. Ideen er populær, men forskningen støtter ikke at man kan bruke dem til å avsløre løgner." },
        { q: "Hvilke følelser er med i spillet?", a: "Glede, tristhet, sinne, frykt, overraskelse, avsky og forakt, i ulik styrke." },
        { q: "Er dette en test av emosjonell intelligens?", a: "Nei. Tester av emosjonell intelligens er spørreskjemaer om atferd og relasjoner. «Gjett følelsen» er et spill som går ut på å lese mimikk." },
        { q: "Er spillet gratis?", a: "Det er et Premium-spill som inngår i Premium-abonnementet. Også «Empati», et raskere spill om behagelige og ubehagelige uttrykk, inngår i Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Linjesporing ─────────────────────────
  {
    key: "line-tracing",
    slug: "linjesporing",
    name: "Linjesporing",
    blurb: "Følg en linje i virvaret med blikket, og finn ut hvor den ender.",
    page: {
      title: "Linjesporing: øvelse i visuell persepsjon",
      description:
        "Følg en linje gjennom et virvar bare med blikket, og finn ut hvor den ender. En øvelse i visuell persepsjon og oppmerksomhet for voksne.",
      h1: "Linjesporing med blikket",
      cluster: "linjesporing · visuell persepsjon · følge linjer",
      lead:
        "Til venstre tall, til høyre bokstaver og i midten et nøste av kryssende linjer. Du følger én av dem bare med blikket og trykker på bokstaven der den slutter. Ingen barnehageoppgaver: dusinvis av kryss og en tidtaker.",
      howToPlay: [
        { title: "Finn starten", text: "Under nøstet vises et tall. Finn streken som hører til det, på venstre side." },
        { title: "Bare med blikket", text: "Hold øynene på streken gjennom alle kryss, uten finger." },
        { title: "Trykk på slutten", text: "Trykk på bokstaven der streken ender." },
        { title: "Voks", text: "På høye nivåer kommer det flere streker, kryss og løkker." },
      ],
      sections: [
        {
          id: "opprinnelse",
          h2: "Hvor ideen kommer fra",
          blocks: [
            {
              t: "p",
              text: "Spillet bygger på **Groffman Visual Tracing Test**, en oppgave fra forskningen på syn og oppmerksomhet: du følger en strek i et nøste med blikket uten å bruke fingeren. Øynene må holde seg på én vei, mens dusinvis av andre prøver å trekke dem bort.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prøv på papir",
              text: "Tegn fem lange, buktende streker med blyant som krysser hverandre så ofte som mulig, sett tall til venstre og bokstaver til høyre, og be noen si hvor strek 3 ender, bare med blikket. Bytt så roller. Du oppdager raskt at de spisse kryssene er vanskeligst: nettopp der blir det også flest feil i spillet.",
            },
            shot("Linjesporing", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tips",
          h2: "Visuell persepsjon: slik mister du ikke streken",
          blocks: [
            {
              t: "ul",
              items: [
                "**Senk farten ved kryss.** De fleste feil oppstår der to streker møtes i en spiss vinkel. Sjekk hvor streken din fortsetter før du går videre.",
                "**Ingen hender.** Med fingeren er det lettere, og nettopp derfor handler dette spillet om øynene.",
                "**Mistet streken? Begynn på nytt.** Gå tilbake til starten i stedet for å gjette midt i nøstet.",
              ],
            },
            {
              t: "p",
              text: "Visuell persepsjon er en samlebetegnelse for hvordan hjernen tolker det øynene ser: former, avstander, retninger. Her øver du særlig på én del av den, nemlig å holde blikket på en bestemt bane mens alt annet prøver å forstyrre.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Enda en øvelse bare for øynene",
              text: "Schulte-tabellen: finn tallene fra 1 til 25 i rekkefølge med det perifere synet.",
              button: "Prøv på nett",
            },
          ],
        },
      ],
      faq: [
        { q: "Hva trener denne øvelsen?", a: "Å følge en strek blant distraktorer krever følgebevegelser med øynene og selektiv oppmerksomhet. Som i alle hjernetrimspill blir du særlig bedre i selve spillet." },
        { q: "Hvorfor skal man ikke følge streken med fingeren?", a: "Med fingeren er det mye lettere: den holder plassen mens blikket vandrer. Poenget er at bare blikket skal holde veien." },
        { q: "Er det øvelser for barn?", a: "Oppgaver i visuell persepsjon for barnehagen trener noe annet. Dette spillet er for voksne: dusinvis av kryssende streker, løkker og en tidtaker." },
        { q: "Er spillet gratis?", a: "Ja, det er ett av Brainuras gratis spill, uten reklame." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (mattegåter med bilder) ─────────────────────────
  {
    key: "mathmoji",
    slug: "mattegater-med-bilder",
    name: "Mathmoji",
    blurb: "Regnestykker med bilder: finn ut hva hvert symbol er verdt, og løs den siste linjen.",
    page: {
      title: "Mattegåter med bilder: emoji-gåter med svar",
      description:
        "Mattegåter med bilder for voksne: finn tallet bak hvert symbol, og løs det siste regnestykket. Et eksempel med svar og de typiske fellene.",
      h1: "Mattegåter med bilder: spillet «Mathmoji»",
      cluster: "mattegåter med bilder · mattegåter · emoji-gåter",
      lead:
        "Noen regnestykker der symboler står i stedet for tall. Finn ut hva hvert bilde er verdt, og løs den siste linjen. Slike gåter deles flittig i sosiale medier; i Brainura heter spillet «Mathmoji».",
      howToPlay: [
        { title: "Se", text: "Hvert symbol står for et bestemt tall." },
        { title: "Løs steg for steg", text: "Begynn med regnestykket med én ukjent, og sett så inn." },
        { title: "Svar", text: "Løs den siste linjen, og velg riktig svar." },
      ],
      sections: [
        {
          id: "eksempel",
          h2: "Mattegåter med bilder: et eksempel med svar",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Det er bare én type symbol, så et eple er verdt **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + to bananer = 18, så en banan er verdt **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metode",
          h2: "Mattegåter: metoden i fire steg",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Finn den enkleste linjen", text: "Den med én type symbol, eller med to der du allerede kjenner det ene." },
                { title: "Skriv ned verdien", text: "I hodet eller på papir: 🍎 = 10. Ikke stol på følelsen." },
                { title: "Sett inn", text: "Sett den funne verdien inn i de andre linjene: hver linje har nå én ukjent mindre." },
                { title: "Les den siste linjen igjen", text: "Sjekk tegn, antall symboler og hva det spørres om, før du velger svar." },
              ],
            },
            {
              t: "p",
              text: "Det er samme metode som likningssett på skolen, bare med frukt og dyr i stedet for x og y. Den som følger den steg for steg, gjør langt færre feil enn den som gjetter på øyemål.",
            },
          ],
        },
        {
          id: "feller",
          h2: "Slik unngår du fellene",
          blocks: [
            {
              t: "p",
              text: "De feile svarene er ikke tilfeldige: de kommer fra typiske feil. Et for lett svar er verdt å sjekke:",
            },
            {
              t: "ul",
              items: [
                "**forvekslet tegn**: + lest som −;",
                "**glemt faktor**: et symbol telt én gang i stedet for to;",
                "et svar som er **én for stort eller for lite**;",
                "**forvekslede verdier** for to symboler.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "I noen gåter er spørsmålet snudd: da gjelder det verdien av et symbol eller det manglende tegnet i regnestykket. Les først hva det spørres om, og regn så.",
            },
          ],
        },
        {
          id: "sosiale-medier",
          h2: "Hvorfor disse gåtene deles så mye",
          blocks: [
            {
              t: "p",
              text: "Regnestykker med bilder ser ut som en spøk, men er ekte algebra: hvert symbol er en variabel, og løsningen er den samme innsettingen som på skolen. Enkle bilder og en lumsk siste linje: derfor blir de delt, og svaret diskutert.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Må man være god i matte?", a: "Nei. Regnestykkene er enkle, vanskeligheten ligger i nøye lesing og logikk steg for steg." },
        { q: "Er det gåter for barn?", a: "De første nivåene klarer alle, men så kommer lumskere gåter for voksne: feller blant svarene og snudde spørsmål." },
        { q: "Er «Mathmoji» gratis?", a: "Det er et Premium-spill som inngår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matteslangen ─────────────────────────
  {
    key: "math-snake",
    slug: "matteslangen",
    name: "Matteslangen",
    blurb: "Styr slangen til riktig svar: et feil tall avslutter spillet.",
    page: {
      title: "Matteslangen: snake spill med regnestykker",
      description:
        "Matteslangen er et snake spill med regnestykker: styr slangen til riktig svar, et feil tall avslutter spillet. Regler og tips til dette mattespillet.",
      h1: "Matteslangen: snake med regnestykker",
      cluster: "Matteslangen · snake spill · slangespill",
      lead:
        "Det klassiske slangespillet med en vri: over brettet står et regnestykke, og slangen skal spise riktig svar. Biter du i et feil tall, er spillet over.",
      howToPlay: [
        { title: "Regn", text: "Løs regnestykket i snakkeboblen." },
        { title: "Styr", text: "Med piltastene styrer du slangen mot riktig svar." },
        { title: "Ingen feil", text: "Et feil tall avslutter spillet med en gang." },
        { title: "Voks", text: "Hvert riktige svar gir et nytt regnestykke og en lengre slange. Gjennom kantene kommer du ut på den andre siden, men du kan ikke bite deg selv i halen." },
      ],
      sections: [
        {
          id: "to-oppgaver",
          h2: "Snake spill med to oppgaver på én gang",
          blocks: [
            {
              t: "p",
              text: "Spillet tvinger deg til å regne og planlegge en vei samtidig. Å stoppe opp og tenke går ikke: slangen beveger seg hele tiden, så svaret må komme mens du allerede styrer. Senere blir regnestykkene vanskeligere og slangen raskere og lengre.",
            },
            {
              t: "p",
              text: "Derfor går veien oftere galt enn regnestykket: mens du leter etter resultatet, må du vite hvor hode og hale er, og hvilken vei til riktig tall som fortsatt er fri. Hoderegning og planlegging kjemper om den samme oppmerksomheten.",
            },
            {
              t: "compare",
              good: { title: "Kan rettes opp", items: ["En feil sving", "En lang omvei", "Gå gjennom kanten"] },
              bad: { title: "Spillet er over", items: ["Spise et feil tall", "Bite seg selv i halen"] },
            },
            shot("Matteslangen", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tips",
          h2: "Tips til slangespillet",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Regn først, styr etterpå", text: "En feil sving kan rettes opp, et feil tall kan ikke." },
                { title: "Bruk kantene", text: "Ut på den ene siden og inn på den andre er ofte den korteste veien." },
                { title: "Pass på halen", text: "Når slangen vokser, så legg svingene slik at det er plass til den neste." },
              ],
            },
            {
              t: "p",
              text: "Kjenner du det gamle slangespillet fra Nokia-telefonene, er styringen den samme. Forskjellen er at maten her ikke er tilfeldig: bare ett tall på brettet er det riktige.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-spill",
              text: "Premium-spill inngår i Premium-abonnementet. En god start er «Hoderegning», den gratis treningen i å regne i hodet.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hva slags regning er med?", a: "Rask hoderegning som blir vanskeligere jo lenger spillet varer." },
        { q: "Hva skiller det fra et vanlig snake spill?", a: "Styringen er den samme, men det finnes bare én riktig «mat»: det riktige svaret på regnestykket. Alle andre tall avslutter spillet, så regn først og styr etterpå." },
        { q: "Er «Matteslangen» gratis?", a: "Det er et Premium-spill som inngår i Premium-abonnementet. Det gratis alternativet er «Hoderegning»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Speillesing (speilskrift) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "speilskrift",
    name: "Speillesing",
    blurb: "Les en speilvendt tekst, og svar på et spørsmål.",
    page: {
      title: "Speilskrift: slik leser du den raskere",
      description:
        "En kort tekst i speilskrift eller opp ned, og så et spørsmål. Hvorfor speilskrift er vanskelig å lese, hvordan du leser den raskere, og Leonardo da Vinci.",
      h1: "Speilskrift: speilvendt tekst og tekst opp ned",
      cluster: "speilskrift · lese speilvendt · lese baklengs",
      lead:
        "En kort tekst står i speilskrift, som om du så den i et speil. Les den før tiden renner ut, og svar på et spørsmål. Spillet har en søster, «Opp-ned-lesing», der teksten står opp ned.",
      howToPlay: [
        { title: "Les", text: "Les den speilvendte teksten nøye. Du har så mye tid som nivået ditt tillater." },
        { title: "Svar", text: "Svar på et spørsmål om det du har lest." },
        { title: "Voks", text: "På høye nivåer viskes noen ord ut, bokstavene rykker tettere sammen, og teksten heller." },
      ],
      sections: [
        {
          id: "hvorfor-vanskelig",
          h2: "Hvorfor speilskrift er vanskelig å lese",
          blocks: [
            { t: "p", text: "En øvet leser kjenner igjen et helt ord med ett blikk. Speiler du teksten, forsvinner den snarveien:" },
            {
              t: "ul",
              items: [
                "bokstaver som **b** og **d**, **p** og **q** bytter plass med hverandre;",
                "de kjente formene til ordene forsvinner;",
                "øynene må gå fra høyre mot venstre.",
              ],
            },
            {
              t: "p",
              text: "Å lese speilvendt går derfor sakte i starten: du leser nesten bokstav for bokstav og blir raskere etter hvert som de speilede formene blir kjente. Fordi det kommer spørsmål etter teksten, holder det ikke å tyde den: du må holde på innholdet mens oppmerksomheten er hos bokstavene.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prøv uten app",
              text: "Skriv navnet ditt på en lapp, hold den med skriften mot et vindu eller foran et speil, og les speilbildet høyt. Gjør så det samme med en lengre setning. Som regel går det første ordet tregt, og etter noen sekunder begynner øyet å fange de speilede bokstavene: akkurat det spillet trener, bare hjemme.",
            },
            shot("Speillesing", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Fra Leonardo da Vinci til dette spillet",
          blocks: [
            {
              t: "p",
              text: "Speilskriftens mest berømte mester er Leonardo da Vinci: han fylte notatbøkene sine med speilvendt håndskrift, fra høyre mot venstre.",
            },
            {
              t: "table",
              head: ["Spill", "Hvordan teksten er snudd", "Tilgang"],
              rows: [
                ["**Opp-ned-lesing**", "Opp ned", "Gratis"],
                ["**Dette spillet**", "Speilet fra venstre mot høyre", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Hos barn som lærer å skrive, er snudde bokstaver og speilvendt skrift vanlig og går som regel over av seg selv. Er du bekymret, så snakk med en fagperson (lærer, logoped eller lege): dette spillet sier ingenting om det.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Slik leser du speilvendt tekst raskere",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begynn til høyre", text: "Finn begynnelsen av linjen, og les i blokker på to–tre ord." },
                { title: "Len deg på betydningen", text: "Er temaet klart, gjetter du mange ord ut fra de første bokstavene." },
                { title: "Ikke gå tilbake", text: "Les videre: spørsmålene gjelder kjernen, ikke hvert ord." },
              ],
            },
            {
              t: "cta",
              href: "/artikler/hurtiglesing",
              title: "Og hva med å lese raskere i det hele tatt?",
              text: "Hva forskningen sier om hurtiglesing, øyebevegelser og forståelse.",
              button: "Les artikkelen",
            },
          ],
        },
      ],
      faq: [
        { q: "Gir det mening å øve på å lese speilvendt?", a: "Det er en morsom måte å gjøre en automatisk ferdighet vanskelig igjen, og med øvelse leser du raskere. Bevis for at det forbedrer lesing eller tenkning generelt, mangler: se det som en utfordring." },
        { q: "Hva er forskjellen på å skrive speilskrift?", a: "Det er to sider av samme sak: når du skriver speilskrift, skriver du med speilvendt håndskrift, som Leonardo; her leser du en slik tekst." },
        { q: "Er det det samme som å lese baklengs?", a: "Nesten. Å lese baklengs betyr som regel å lese ord fra slutten; her er hele teksten speilet, så også selve bokstavene er snudd." },
        { q: "Er lesespillene gratis?", a: "«Opp-ned-lesing» er gratis, dette spillet inngår i Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-test",
    name: "Bourdon-test",
    blurb: "Bourdons overstrykningstest som spill: finn og tell alle mål i rutenettet.",
    page: {
      title: "Bourdon-test: en oppmerksomhetstest som spill",
      description:
        "Bourdon-test som spill for oppmerksomheten: tell bokstaver, sifre, terningøyne eller stjernebilder. Testens opprinnelse, og hvordan du unngår feil.",
      h1: "Bourdon-test: den klassiske oppmerksomhets­testen som spill",
      cluster: "Bourdon-test · oppmerksomhetstest · overstrykningstest",
      lead:
        "Her er Bourdon-testen i spillform: i Brainura har du et rutenett fullt av tegn og et mål. Gå grundig gjennom rutenettet, tell hver gang målet dukker opp, og velg riktig antall før tiden er ute.",
      howToPlay: [
        { title: "Se på målet", text: "Over rutenettet står en bokstav, et siffer, en terningside eller et stjernebilde." },
        { title: "Søk og tell", text: "Tell hver gang målet dukker opp i rutenettet." },
        { title: "Velg antall", text: "Velg riktig sum blant svarene." },
        { title: "I tide", text: "Svar før tiden er ute. På høye nivåer er rutenettene tettere og tegnene mer like." },
      ],
      sections: [
        {
          id: "versjoner",
          h2: "Fire versjoner",
          blocks: [
            {
              t: "table",
              head: ["Versjon", "Hva du teller", "Hvor vanskeligheten ligger"],
              rows: [
                ["**Bokstaver**", "Målbokstaven", "Bokstaver som ligner hverandre, som b og d"],
                ["**Sifre**", "Målsifferet", "Sifre som ligner hverandre, som 6 og 9"],
                ["**Terning**", "En terningside", "Å skille fem og seks øyne med ett blikk"],
                ["**Stjernebilder**", "Et mønster av stjerner", "Mønstre i stedet for tegn"],
              ],
            },
            shot("Bourdon-test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "hva-er",
          h2: "Hva er Bourdon-testen?",
          blocks: [
            {
              t: "p",
              text: "Oppgaven går tilbake til den franske psykologen **Benjamin Bourdon**, som på slutten av 1800-tallet beskrev et forsøk der man stryker over bokstaver. Varianter av det, **overstrykningstester**, brukes fortsatt i psykologien for å se hvor utholdende og selektiv noens oppmerksomhet er: hvor jevnt personen går gjennom materialet uten å overse mål eller telle dobbelt.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Et spill, ingen utredning",
              text: "Hos psykologen er det et måleverktøy med en fast prosedyre. Her er det et øvingsspill for voksne: resultatet er ikke en diagnose, og den kan bare stilles av en fagperson.",
            },
          ],
        },
        {
          id: "familie",
          h2: "Overstrykningstest: en familie av oppgaver",
          blocks: [
            {
              t: "p",
              text: "Etter Bourdon er det utviklet mange lignende oppgaver. De har alle samme oppbygning: mye materiale å gå gjennom, få mål blant tegn som ligner hverandre, og en tid som går.",
            },
            {
              t: "table",
              head: ["Oppgave", "Hva du leter etter"],
              rows: [
                ["**Overstryking av bokstaver**", "En eller to bokstaver i rader av trykte bokstaver"],
                ["**d2-testen**", "Bokstaven d med to streker blant d og p med et annet antall streker"],
                ["**Dette spillet**", "Bokstaver, sifre, terningsider eller stjernebilder, telt i stedet for overstrøket"],
              ],
              note: "I psykologien gjennomføres oppgavene etter strenge regler; i spillet brukes de bare til øving.",
            },
          ],
        },
        {
          id: "uten-feil",
          h2: "Oppmerksomhetstest uten feil: slik gjør du",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Følg en fast vei", text: "Rad for rad, som når du leser. Hopp i rutenettet er den viktigste årsaken til oversette mål og dobbelttelling." },
                { title: "Tell underveis", text: "Hold tellingen løpende i stedet for å ville se summen med ett blikk." },
                { title: "Sjekk tegn som ligner hverandre", text: "Et raskt ekstra blikk koster mindre enn et feil svar." },
              ],
            },
            {
              t: "p",
              text: "Testen er også kjent fra utvelgelsen av lokførere og andre yrker der man må holde konsentrasjonen lenge. Der er den en del av et fastlagt forløp; her kan du bare øve i ditt eget tempo.",
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Enda en klassisk øvelse for oppmerksomheten",
              text: "Stroop-testen: velg fargen, ikke ordet, og mål interferenseffekten din.",
              button: "Prøv på nett",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hva måler en overstrykningstest?", a: "Utholdende og selektiv oppmerksomhet: evnen til lenge og nøye å lete etter et mål blant forstyrrende tegn. Spillversjonen er for øving, ikke for måling." },
        { q: "Er det den samme Bourdon-testen som psykologer bruker?", a: "Nei. En psykolog bruker en standardisert versjon med en fast prosedyre. Dette spillet låner bare ideen og er tenkt som trening for voksne." },
        { q: "Er spillet gratis?", a: "Det er et Premium-spill som inngår i Premium-abonnementet." },
      ],
      updated: U,
    },
  },
];
