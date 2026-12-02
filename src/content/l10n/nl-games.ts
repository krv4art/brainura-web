// Spelpagina's in het Nederlands (02.12.2026, dezelfde set als EN/PL). Kernen — docs/growth/seo/pages/games/<key>.nl.md.
// Mechaniek van de Engelse pagina's (gecontroleerd in de app-code). Spelnamen zoals in de app
// (lib/models/brain_training/exercise_names/nl.dart). Aanspreekvorm ‘je’.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-02";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // De spelnaam is vaak de hoofdzoekterm: niet herhalen in alt/onderschrift, op korte pagina's wordt dat spam.
  alt: "Schermafbeelding van het spel in de Brainura-app",
  caption: "Zo ziet het spel eruit in de Brainura-app.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять нидерландский интерфейс (capture_web.py --lang nl).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-spel",
  text: "Premium-spellen zitten in het Premium-abonnement.",
};

/** Nederlandse adressen van de tests. */
export const T = {
  memory: "/cognitieve-tests/geheugentest",
  reaction: "/cognitieve-tests/reactiesnelheid-test",
  schulte: "/cognitieve-tests/schulte-tabel",
  stroop: "/cognitieve-tests/stroop-test",
  reading: "/cognitieve-tests/leessnelheid-test",
};

export const NL_GAMES: LocalizedGame[] = [
  // ───────────────────────── Rekenkruis (rekenpuzzel) ─────────────────────────
  {
    key: "math-cross",
    slug: "rekenpuzzel",
    name: "Rekenkruis",
    blurb: "Zet de getallen zo neer dat alle sommen kloppen, in de rijen én in de kolommen.",
    page: {
      title: "Rekenpuzzel Rekenkruis: regels en tips",
      description:
        "Rekenpuzzel voor volwassenen: zet de getallen uit de voorraad zo neer dat alle sommen kloppen. Regels, rekenvolgorde, tips en levels.",
      h1: "Rekenkruis: de rekenpuzzel met regels en tips",
      cluster: "rekenpuzzel · cijferkruiswoordpuzzel · wiskunde puzzels",
      lead:
        "Rekenkruis is een rekenpuzzel in de vorm van een kruiswoordpuzzel: elke rij en elke kolom is een som, en de getallen uit de voorraad moeten zo in de lege vakjes dat alle gelijkheden kloppen. Elk getal uit de voorraad gebruik je precies één keer.",
      howToPlay: [
        { title: "Bekijk het rooster", text: "Elke rij en elke kolom is een som." },
        { title: "Zet een getal neer", text: "Tik op een getal in de voorraad en dan op een leeg vakje." },
        { title: "Elk getal één keer", text: "Tik op een geplaatst getal om het weg te halen. Een fout getal gaat terug naar de voorraad." },
        { title: "Van links naar rechts", text: "Sommen lees je van links naar rechts en van boven naar beneden, zonder voorrang voor vermenigvuldigen." },
      ],
      sections: [
        {
          id: "voorbeeld",
          h2: "Een voorbeeld, stap voor stap opgelost",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rij: □ + 4 = 9", text: "Er ontbreekt maar één getal en je ziet het meteen: 9 − 4 = **5**." },
                { title: "Kolom: 5 × □ = 15", text: "De vijf staat al op de kruising, dus in het lege vakje komt **3**." },
                { title: "Check de voorraad", text: "Zit er maar één drie in de voorraad, dan is dit vakje klaar en ga je door met de andere getallen." },
              ],
            },
            { t: "p", text: "Op de site speel je de puzzel niet: het spel zit in de Brainura-app, hier vind je de regels en tips om hem op te lossen." },
          ],
        },
        {
          id: "wat-train-je",
          h2: "Een cijferkruiswoordpuzzel voor volwassenen: wat train je ermee",
          blocks: [
            {
              t: "p",
              text: "Weinig rekenen, veel passen: elk getal moet in twee sommen tegelijk werken, in de rij en in de kolom. Je wisselt steeds tussen rekenen en controleren en onthoudt welke getallen uit de voorraad al op zijn.",
            },
            {
              t: "compare",
              good: { title: "Wat het verslavend maakt", items: ["Niet alleen rekenen, maar het juiste getal kiezen", "Kruisingen tussen sommen zijn hints", "Fouten zie je meteen: het getal gaat terug"] },
              bad: { title: "Wat je niet moet verwachten", items: ["Cijferen zoals op school", "Gokken helpt niet: de voorraad is beperkt", "Makkelijke overwinningen op hoge levels"] },
            },
          ],
        },
        {
          id: "volgorde",
          h2: "De regel die verrast",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Geen voorrang van bewerkingen",
              text: "Elke som reken je strikt uit in de volgorde waarin hij staat: **3 + 4 × 2 = 14**, want 3 + 4 = 7 en daarna 7 × 2 = 14.",
            },
            shot("Rekenkruis", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "levels",
          h2: "Zo groeien de levels",
          blocks: [
            {
              t: "table",
              head: ["Level", "Bewerkingen"],
              rows: [
                ["1–4", "Optellen"],
                ["5–12", "+ aftrekken"],
                ["13–24", "+ vermenigvuldigen"],
                ["vanaf 25", "+ delen"],
              ],
            },
            { t: "p", text: "De roosters groeien **van 7 naar 14 sommen**: meer lege vakjes, grotere getallen en langere rekenketens." },
          ],
        },
        {
          id: "oplossen",
          h2: "Zo los je een rekenpuzzel op",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begin bij één leeg vakje", text: "In een som waarin maar één getal ontbreekt, reken je het vakje direct uit." },
                { title: "Gebruik de voorraad", text: "Elk getal komt één keer voor. Past er maar één getal uit de voorraad in een vakje, zet het dan neer: dan valt het weg voor de rest." },
                { title: "Kruisingen zijn de sleutel", text: "Een getal op de kruising van twee sommen moet zowel in de rij als in de kolom kloppen." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat is een rekenpuzzel als Rekenkruis?", a: "Een rooster waarin rijen en kolommen sommen vormen in plaats van woorden. De ontbrekende getallen zet je zo neer dat elke gelijkheid klopt." },
        { q: "Hoe los je een cijferkruiswoordpuzzel op?", a: "Begin bij sommen waarin maar één getal ontbreekt en vergelijk dan met de voorraad: elk getal gebruik je één keer. Kruisingen van twee sommen helpen om foute kandidaten te schrappen." },
        { q: "Waarom is 3 + 4 × 2 hier 14?", a: "Elke som in het rooster reken je strikt van links naar rechts uit, zonder voorrang: eerst 3 + 4 = 7, dan 7 × 2 = 14." },
        { q: "Is Rekenkruis gratis?", a: "Het is een Premium-spel, inbegrepen in het Premium-abonnement." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Getallen versmelten) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-online",
    name: "Getallen versmelten",
    blurb: "Schuif de tegels, laat gelijke getallen samensmelten en kom zo hoog mogelijk.",
    page: {
      title: "2048 online: regels, strategie en tips",
      description:
        "2048 online spelen: hoe het werkt, hoe tegels samensmelten en de hoekstrategie om te winnen. ‘Getallen versmelten’ zonder timer en advertenties.",
      h1: "2048 online: regels, strategie, record",
      cluster: "2048 online · 2048 spel · 2048 strategie",
      lead:
        "In 2048 online schuif je alle tegels tegelijk, smelten gelijke getallen samen tot hun som en is het doel een zo groot mogelijke tegel voordat het bord vol is. De belangrijkste strategie is simpel: houd de grootste tegel in een hoek.",
      howToPlay: [
        { title: "Schuif", text: "Met de pijltjestoetsen schuif je alle tegels tegelijk één kant op." },
        { title: "Laat samensmelten", text: "Twee gelijke tegels die botsen worden één tegel met de dubbele waarde: 2 + 2 = 4, 4 + 4 = 8 enzovoort." },
        { title: "Nieuwe tegel", text: "Na elke zet verschijnt er een kleine nieuwe tegel in een leeg vakje." },
        { title: "Steeds hoger", text: "Het spel eindigt als geen enkele zet het bord nog verandert. Je resultaat is je grootste tegel." },
      ],
      sections: [
        {
          id: "punten",
          h2: "2048 online in Brainura: punten en sterren",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "tegel voor ★" },
                { value: "512", label: "tegel voor ★★" },
                { value: "1024", label: "tegel voor ★★★" },
              ],
            },
            {
              t: "p",
              text: "In de 2048 van Brainura zijn er geen levels: elk spel is dezelfde puzzel, en de moeilijkheid zit in het bord. **Er is geen timer en geen limiet op zetten**, dus ‘Getallen versmelten’ is het rustige spel van Brainura. Het beloont wie een paar zetten vooruitdenkt, niet snelle reflexen.",
            },
            shot("Getallen versmelten", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategie",
          h2: "2048 strategie: zo win je",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kies een hoek", text: "Houd daar je grootste tegel. Bijna elk goed spel wordt rond een hoek opgebouwd, met de grote getallen langs één rand." },
                { title: "Speel met twee of drie richtingen", text: "Soms moet je uit de hoek: dan kan een kleine tegel de plek van de grote innemen." },
                { title: "Houd de rand vol", text: "Als de rij met grote tegels altijd vol is, verpesten zijwaartse zetten de volgorde niet." },
                { title: "Laat kleine tegels vroeg samensmelten", text: "Losse tweeën en vieren vullen het bord snel en maken het spel af." },
              ],
            },
            {
              t: "compare",
              good: { title: "Doen", items: ["Een aflopende rij langs een rand bouwen", "Voor elke schuif één zet vooruitdenken", "Kleine tegels vroeg opruimen"] },
              bad: { title: "Vermijden", items: ["In alle vier de richtingen schuiven", "De grote tegel uit de hoek halen", "Kleine tegels laten opstapelen"] },
            },
          ],
        },
        {
          id: "voorbeeld",
          h2: "Zo smelten tegels samen: een voorbeeldzet",
          blocks: [
            {
              t: "table",
              head: ["Zet", "Rij op het bord", "Wat er gebeurt"],
              rows: [
                ["Begin", "2 · 2 · 4 · 8", "Vier tegels op een rij"],
                ["Naar links", "4 · 4 · 8 · —", "De twee tweeën worden een vier, de rest schuift op"],
                ["Weer naar links", "8 · 8 · — · —", "De twee vieren worden een acht"],
                ["Weer naar links", "16 · — · — · —", "De twee achten worden zestien"],
              ],
              note: "Per zet smelt een tegel hooguit één keer samen, daarom kost deze keten drie zetten.",
            },
          ],
        },
        {
          id: "geschiedenis",
          h2: "Waar het 2048 spel vandaan komt",
          blocks: [
            {
              t: "p",
              text: "Spellen met samensmeltende tegels werden in 2014 enorm populair, na een open-source webspel met de tegel 2048 als doel, geïnspireerd op eerdere telefoonspellen. De regels leer je in een paar seconden, de planning blijkt verrassend diep.",
            },
          ],
        },
      ],
      faq: [
        { q: "Is ‘Getallen versmelten’ hetzelfde als 2048?", a: "De regels zijn hetzelfde: schuiven, gelijke getallen laten samensmelten en het bord niet laten vollopen. In Brainura krijg je sterren voor de tegels 256, 512 en 1024, niet alleen voor 2048." },
        { q: "Is er een timer?", a: "Nee. Geen timer en geen limiet op zetten: je kunt rustig over elke zet nadenken." },
        { q: "Hoe win je 2048 en wat is de beste strategie?", a: "Houd je grootste tegel in een hoek, bouw langs die rand een aflopende rij en vermijd zetten die de grote tegel uit de hoek halen." },
        { q: "Wat train je met 2048?", a: "Een paar zetten vooruit plannen en het bord in de gaten houden. Zoals bij elke puzzel blijft de winst vooral in het spel zelf: gegevens over voordelen voor dagelijkse vaardigheden zijn er nauwelijks." },
        { q: "Is het spel gratis?", a: "Ja, ‘Getallen versmelten’ is gratis in Brainura en zonder advertenties. En op deze pagina speel je 2048 meteen online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-oplossen",
    name: "Sudoku",
    blurb: "De klassieke 9×9, diagonaal sudoku en even-oneven sudoku, zonder advertenties.",
    page: {
      title: "Sudoku oplossen: regels en 3 technieken",
      description:
        "Sudoku oplossen: de regels, de drie handigste technieken en de levels. Sudoku zonder advertenties in Brainura: klassiek, diagonaal en even-oneven.",
      h1: "Sudoku oplossen: de regels en drie technieken die tellen",
      cluster: "sudoku oplossen · sudoku regels · diagonaal sudoku",
      lead:
        "Sudoku oplossen begint met eenvoudige regels: vul elke rij, elke kolom en elk blok van 3×3 met de cijfers 1 tot 9, zonder herhaling. Begin met de vakjes waarin maar één cijfer past en zoek dan cijfers die in hun blok nog maar één plek hebben: zo los je de meeste puzzels op.",
      howToPlay: [
        { title: "Vul het rooster", text: "In elke rij, kolom en elk blok van 3×3 staan de cijfers 1 tot 9." },
        { title: "Geen herhaling", text: "Een cijfer mag niet twee keer voorkomen in een rij, kolom of blok." },
        { title: "Zoals jij wilt", text: "Eerst het vakje en dan het cijfer, of eerst het cijfer en dan de vakjes. Het cijferpaneel staat direct onder het rooster." },
        { title: "Notities en ongedaan maken", text: "Noteer kandidaten en maak elke zet ongedaan. Een fout cijfer verdwijnt uit het rooster." },
      ],
      sections: [
        {
          id: "technieken",
          h2: "Sudoku oplossen: drie technieken die het waard zijn",
          blocks: [
            {
              t: "table",
              head: ["Techniek", "Hoe het werkt"],
              rows: [
                ["**Verborgen single**", "Kijk naar één cijfer tegelijk. Kan de 7 in een blok maar in één vakje, dan hoort hij daar, ook als dat vakje andere kandidaten heeft."],
                ["**Naakte single**", "Blijft er in een vakje maar één mogelijk cijfer over, vul het dan in."],
                ["**Paar**", "Twee vakjes in een rij waarin alleen dezelfde twee cijfers passen: die cijfers schrap je in de andere vakjes van de rij."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tips voor de varianten",
              text: "Bij diagonaal sudoku zijn de diagonalen twee extra ‘rijen’: controleer ze op dezelfde manier. Bij even-oneven sudoku halveert het teken ‘even’ of ‘oneven’ de kandidaten van een vakje al voor je begint.",
            },
          ],
        },
        {
          id: "regels",
          h2: "Sudoku regels in de varianten: van makkelijk tot diagonaal",
          blocks: [
            {
              t: "table",
              head: ["Level", "Puzzel", "Wat er verandert"],
              rows: [
                ["1–10", "Klassiek", "46 gegeven cijfers, zonder timer: goed kijken is genoeg"],
                ["11–30", "Klassiek", "Minder gegeven cijfers, er komt een tijdslimiet"],
                ["31–50", "**Diagonaal sudoku**", "Ook de twee hoofddiagonalen bevatten de cijfers 1 tot 9"],
                ["vanaf 51", "**Even-oneven sudoku**", "Elk leeg vakje is gemarkeerd als even of oneven"],
                ["De hoogste", "Gemengd", "Wisselende modi, nauwelijks meer dan twintig gegeven cijfers"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "advertenties, helemaal geen" },
                { value: "1", label: "oplossing per puzzel, te vinden met logica" },
                { value: "Gratis", label: "een van de 13 gratis spellen" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "waarom",
          h2: "Wat sudoku elke dag oplevert",
          blocks: [
            {
              t: "p",
              text: "Sudoku vraagt geen rekenwerk, alleen logica: elk ingevuld cijfer is een kleine deductie. Een rustige, boeiende manier om je een paar minuten te concentreren. Zoals bij elke puzzel zit de winst vooral in de sudoku zelf; dat het overslaat naar andere vaardigheden is niet bewezen. En zoek je een sudoku-app zonder advertenties en met notities, dan heeft Brainura er een.",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat zijn de regels van sudoku?", a: "Het rooster van 9×9 is verdeeld in negen blokken van 3×3. In elke rij, elke kolom en elk blok moet elk cijfer van 1 tot 9 precies één keer voorkomen." },
        { q: "Hoe los je een sudoku snel op?", a: "Vul eerst alle vakjes met één kandidaat in en zoek dan verborgen singles, cijfer voor cijfer. Notities besparen je het onthouden van kandidaten, en de knop ongedaan maken haalt de angst voor fouten weg." },
        { q: "Is er een sudoku-app zonder advertenties?", a: "Brainura heeft geen advertenties. Sudoku is gratis, net als 12 andere spellen; Premium ontgrendelt de rest van de 26 spellen." },
        { q: "Wat is diagonaal sudoku?", a: "Een variant waarin naast rijen, kolommen en blokken ook de twee hoofddiagonalen elk cijfer van 1 tot 9 precies één keer bevatten." },
        { q: "Heeft elke sudoku één oplossing?", a: "Ja, elke puzzel heeft precies één oplossing, en die vind je met logica." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Woordgroepen (woordassociatie) ─────────────────────────
  {
    key: "word-groups",
    slug: "woordassociatie-spel",
    name: "Woordgroepen",
    blurb: "Verdeel de woorden op het bord in verborgen groepen.",
    page: {
      title: "Woordassociatie spel: vind de verborgen groepen",
      description:
        "‘Woordgroepen’ in Brainura: verdeel woorden in verborgen groepen. Strikwoorden passen in twee groepen. Regels en tips om het bord op te lossen.",
      h1: "Woordassociatie: vind de verborgen groepen",
      cluster: "woordassociatie spel · woorden groeperen · woordspel",
      lead:
        "In dit woordassociatie spel hoort elk woord op het bord bij precies één verborgen groep, en jouw taak is ze allemaal te vinden. De crux: sommige woorden lijken in twee groepen tegelijk te passen.",
      howToPlay: [
        { title: "Bekijk het bord", text: "Elk woord hoort bij één verborgen groep." },
        { title: "Kies een groep", text: "Tik de woorden van een groep aan. De groep klikt vast zodra je het laatste woord kiest." },
        { title: "Mis?", text: "Een foute keuze knippert rood en wordt gewist." },
        { title: "Hogere levels", text: "Verderop komen extra woorden zonder groep, dichter bij elkaar liggende categorieën en een timer." },
      ],
      sections: [
        {
          id: "moeilijkheid",
          h2: "Waar de moeilijkheid vandaan komt: valkuilen en verwante categorieën",
          blocks: [
            { t: "p", text: "Bij het woorden groeperen in ‘Woordgroepen’ groeit de moeilijkheid niet met het aantal woorden, maar met de **valkuilen**:" },
            {
              t: "ul",
              items: [
                "**Woorden met twee betekenissen**, die geloofwaardig in twee categorieën op hetzelfde bord passen.",
                "**Verwante categorieën**, waarvan de betekenissen bijna overlappen.",
                "**Extra woorden**, die bij geen enkele groep horen.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "De voor de hand liggende groep is vaak een valkuil",
              text: "Zoek eerst een groep zonder twijfelwoorden en bewaar de verleidelijke voor later.",
            },
            shot("Woordgroepen", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "voorbeelden",
          h2: "Valkuilen met voorbeelden",
          blocks: [
            {
              t: "table",
              head: ["Woord", "In welke groepen het zou kunnen passen"],
              rows: [
                ["**BANK**", "Meubels, of geldzaken"],
                ["**MUIS**", "Dieren, of computerspullen"],
                ["**SLOT**", "Deuronderdelen, of het einde van een verhaal"],
                ["**BLAD**", "Onderdelen van een boom, of papierwaren"],
              ],
              note: "Voorbeeldwoorden, geen stukje van een echt bord: ze laten zien hoe een dubbele betekenis een valkuil wordt.",
            },
          ],
        },
        {
          id: "oplossen",
          h2: "Woordassociatie: zo los je een bord op door woorden te groeperen",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zoek de eenduidige woorden", text: "Een woord met één betekenis verraadt zijn categorie met zekerheid." },
                { title: "Zoek dubbele betekenissen", text: "Woorden die zelfstandig naamwoord en werkwoord kunnen zijn, of bij twee thema's passen, zijn de valkuilen." },
                { title: "Tel", text: "Lijkt een groep één woord te groot, dan hoort een van die woorden bij een andere groep." },
                { title: "Het moeilijkste aan het eind", text: "Als de rest op zijn plek ligt, lost het zich vaak vanzelf op." },
              ],
            },
          ],
        },
        {
          id: "talen",
          h2: "Een eigen spel voor elke taal",
          blocks: [
            {
              t: "p",
              text: "De woordenbanken zijn geen vertalingen. Elke taal heeft eigen woorden en categorieën, speciaal geschreven, want goede valkuilen werken alleen binnen één taal: woordgrappen en dubbele betekenissen overleven een vertaling zelden. De Nederlandse bank is opgebouwd uit Nederlandse woorden met meerdere betekenissen.",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat is een woordassociatie spel?", a: "Een spel waarin woorden via betekenis met elkaar verbonden zijn: via een categorie, een thema of een gemeenschappelijk kenmerk. In ‘Woordgroepen’ deel je de woorden van het bord in bij de groepen waar ze bij horen." },
        { q: "Waarom past een woord in twee groepen?", a: "Dat is expres. Woorden die bij twee categorieën lijken te passen zijn de belangrijkste bron van moeilijkheid. Maar één verdeling zet elk woord in de juiste groep." },
        { q: "Is ‘Woordgroepen’ gratis?", a: "Ja, ‘Woordgroepen’ is gratis in Brainura en zonder advertenties." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kaartparen (paren zoeken) ─────────────────────────
  {
    key: "card-match",
    slug: "paren-zoeken",
    name: "Kaartparen",
    blurb: "Draai kaarten om en vind alle gelijke paren.",
    page: {
      title: "Paren zoeken online: geheugenspel met kaarten",
      description:
        "Paren zoeken online voor volwassenen: onthoud de kaarten, draai er steeds twee om en vind alle paren. Rasters van 4×4 tot 8×8 en tips om meer te onthouden.",
      h1: "Paren zoeken online: een geheugenspel voor volwassenen",
      cluster: "paren zoeken · geheugenspel · kaartjes omdraaien",
      lead:
        "‘Kaartparen’ is het klassieke paren zoeken voor volwassenen: een paar seconden zie je de kaarten open, daarna draai je er steeds twee om en zoek je alle paren met zo weinig mogelijk fouten.",
      howToPlay: [
        { title: "Onthoud", text: "Aan het begin van de ronde liggen alle kaarten kort open. Onthoud er zoveel mogelijk." },
        { title: "Draai er twee om", text: "De kaarten gaan dicht. Tik er twee aan om ze om te draaien." },
        { title: "Paar of hint", text: "Zijn ze gelijk, dan blijven ze open liggen. Zo niet, dan gaan ze weer dicht, maar je kent nu twee plekken meer." },
        { title: "Maak het bord leeg", text: "Vind alle paren met zo weinig mogelijk fouten: minder missers, beter resultaat." },
      ],
      sections: [
        {
          id: "levels",
          h2: "Zo groeien de levels",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "paren: van een raster van 4×4 tot 8×8" },
                { value: "3 s → 1 s", label: "om te onthouden voor de kaarten dichtgaan" },
                { value: "Gratis", label: "in de app, zonder advertenties" },
              ],
            },
            {
              t: "table",
              head: ["Raster", "Paren", "Wat je nodig hebt"],
              rows: [
                ["**4×4**, level 1", "8", "De kaarten zijn makkelijk te onthouden."],
                ["Middelgrote rasters", "groeien stap voor stap", "Een paar kaarten goed onthouden in plaats van alle vaag."],
                ["**8×8**, hoge levels", "32", "Methode: rij voor rij kijken en elke geziene kaart vasthouden."],
              ],
            },
            {
              t: "p",
              text: "Het level volgt je resultaat: speel je goed, dan stijgt het; op een mindere dag zakt het een beetje. Draai op grote rasters geen willekeurige kaart om als je al een zeker paar kent.",
            },
            shot("Kaartparen", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tips",
          h2: "Zo onthoud je meer kaarten",
          blocks: [
            {
              t: "ul",
              items: [
                "**Weinig, maar zeker.** Onthoud tijdens het voorbeeld één rij of één hoek. Wie het hele raster wil vangen, onthoudt meestal niets zeker.",
                "**Benoem wat je ziet.** ‘Kat, linksboven’ in gedachten gezegd blijft beter hangen dan alleen het plaatje.",
                "**Eerst de randen.** Hoeken en randen onthoud je makkelijker dan vakjes in het midden van een groot raster.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "De truc van het ‘gratis paar’",
              text: "Ken je geen enkel paar? Draai dan eerst een **nieuwe kaart** om die je nog niet hebt gezien. Past die bij een kaart die je onthouden hebt, dan is het paar van jou.",
            },
          ],
        },
        {
          id: "wat-train-je",
          h2: "Paren zoeken: wat dit geheugenspel traint",
          blocks: [
            {
              t: "p",
              text: "Dit spel leunt op het **visuele werkgeheugen**, de kortetermijnopslag voor hoe iets eruitzag en waar het lag. Elke misser voegt een kaart en een plek toe die je moet vasthouden tot je het paar vindt.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Paren zoeken verbetert je geheugen in het dagelijks leven.",
                  fact: "Oefenen verbetert betrouwbaar je score in het spel; bewijs dat het overslaat naar je dagelijkse geheugen is er nauwelijks.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Hoe groot is jouw geheugenspan?",
              text: "Doe de gratis geheugentest online: cijfers vooruit en achterstevoren of een reeks op een raster.",
              button: "Naar de test",
            },
          ],
        },
      ],
      faq: [
        { q: "Hoe speel je paren zoeken?", a: "Alle kaarten liggen dicht. Per beurt draai je er twee om: zijn ze gelijk, dan pak je het paar; zo niet, dan draai je ze terug en onthoud je waar ze lagen. Het spel is klaar als alle paren gevonden zijn." },
        { q: "Is dit geheugenspel ook voor volwassenen?", a: "Ja: het is een simpele en leuke manier om je visuele kortetermijngeheugen op de proef te stellen, en grote rasters zijn ook voor ervaren spelers lastig. Verwacht vooruitgang in het spel; beloftes over een beter geheugen in het dagelijks leven bevestigt het onderzoek niet." },
        { q: "Hoeveel kaarten heeft het spel?", a: "In Brainura begint het spel met 16 kaarten (8 paren) en op de hoogste levels zijn het er 64 (32 paren)." },
        { q: "Is het spel gratis?", a: "Ja. ‘Kaartparen’ is een van de 13 gratis spellen van Brainura, zonder advertenties. Op deze pagina kun je ook meteen online spelen." },
        { q: "Wat is de beste strategie?", a: "Onthoud tijdens het voorbeeld een paar plekken goed, draai nieuwe kaarten om voor je gaat gokken en pak een bekend paar meteen. Op grote rasters wint methode het van toeval." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Anagrammen ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrammen",
    name: "Anagrammen",
    blurb: "Maak een woord van de gehusselde letters voor de tijd om is.",
    page: {
      title: "Anagrammen: woorden maken met letters, als spel",
      description:
        "Anagrammen spelen voor volwassenen: maak woorden van gehusselde letters zolang de tijd loopt. Levels en trucs om anagrammen sneller op te lossen.",
      h1: "Anagrammen: een woord uit gehusselde letters",
      cluster: "anagrammen · woorden maken met letters · letters husselen",
      lead:
        "Bij anagrammen krijg je een handvol gehusselde letters en zoek je het woord dat erin verstopt zit, voordat de tijd om is. Een spelletje is kort, maar stoppen is lastig.",
      howToPlay: [
        { title: "Kijk", text: "Bekijk de gehusselde letters en vind het woord dat ze vormen." },
        { title: "Typ", text: "Typ je antwoord en bevestig." },
        { title: "Hint", text: "In de eerste 50 levels kun je om een hint vragen." },
        { title: "Snel", text: "Elk woord heeft een eigen timer. Los er zoveel mogelijk op." },
      ],
      sections: [
        {
          id: "levels",
          h2: "Zo wordt het moeilijker",
          blocks: [
            {
              t: "table",
              head: ["Level", "Woorden", "Wat er verandert"],
              rows: [
                ["1–10", "Simpel, alledaags", "Ongeveer een minuut per woord"],
                ["11–30", "Gemiddeld", "Minder tijd"],
                ["31–40", "Moeilijk", "Nog minder tijd"],
                ["41–50", "Moeilijk", "**Extra letters** die niet bij het woord horen"],
                ["51+", "Moeilijk", "Extra letters, **geen hints**, bovenin minder dan 20 seconden"],
              ],
            },
            {
              t: "p",
              text: "Vanaf level 41 heb je niet alle zichtbare letters nodig, vanaf 51 is er geen hulp meer. Samen maken ze van een ontspannen woordspel een echte woordenschattest onder tijdsdruk.",
            },
            shot("Anagrammen", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "woorden-maken",
          h2: "Woorden maken met letters: zo los je sneller op",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zoek samenstellingen", text: "Het Nederlands zit vol samenstellingen. Zie je een kort, bekend woord in de letters, zet het dan apart: wat overblijft is vaak het tweede woord." },
                { title: "Leg uitgangen apart", text: "Zoek -ing, -heid, -lijk, -tje, -er. Daarna houd je een kort, eenvoudig stuk over." },
                { title: "Zoek lettercombinaties", text: "Combinaties als sch, ij, oe, ui en ng horen vaak bij elkaar. Probeer ze aan het begin of eind van het woord." },
                { title: "Hardop", text: "Letters die je in een nieuwe volgorde uitspreekt, verraden het woord sneller dan geconcentreerd staren." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Een opgelost voorbeeld",
              text: "**TORENVUUR** → zet VUUR apart → T, O, R, E, N blijft over → **VUUR** + TOREN = **VUURTOREN**.",
            },
          ],
        },
        {
          id: "waarom",
          h2: "Waarom woordspellen je brein plezieren",
          blocks: [
            {
              t: "p",
              text: "Letters husselen en er een woord van maken dwingt je een woord via een ongewone route in je geheugen te zoeken: niet van betekenis naar woord, maar van een handvol letters naar het woord dat erin zit. Juist dat zoeken maakt het moment van vinden zo bevredigend.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regelmatig spelen maakt het zoeken naar lettercombinaties en woorden sneller. Een goede gewoonte, geen therapie: volgens onderzoek naar denkspelletjes blijft de vooruitgang vooral in de geoefende taak.",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat is een anagram?", a: "Een woord of zin die je krijgt door de letters van een ander woord te verwisselen, waarbij je elke letter één keer gebruikt. ‘Lamp’ en ‘palm’, ‘regen’ en ‘genre’ zijn anagrammen van elkaar." },
        { q: "Is er een tijdslimiet?", a: "Ja. Elk woord heeft een eigen timer: ongeveer een minuut op makkelijke levels en minder dan 20 seconden op de hoogste." },
        { q: "Is dit een anagrammenzoeker?", a: "Nee, het is een spel: het woord maak je zelf. Zoekers die woorden maken met letters zijn een ander hulpmiddel." },
        { q: "Wat is letters husselen?", a: "Een andere naam voor dezelfde taak: de letters van een woord worden door elkaar gehusseld en jij zet ze terug. Op deze pagina speel je het 60 seconden lang." },
        { q: "Zijn anagrammen gratis?", a: "Ja, ‘Anagrammen’ is een van de gratis spellen van Brainura, zonder advertenties." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Snel rekenen (hoofdrekenen) ─────────────────────────
  {
    key: "quick-math",
    slug: "hoofdrekenen",
    name: "Snel rekenen",
    blurb: "Hoofdrekenen op tijd: van simpel optellen tot sommen in meerdere stappen.",
    page: {
      title: "Hoofdrekenen oefenen: training op tijd",
      description:
        "Hoofdrekenen oefenen voor volwassenen: sommen op tijd, van optellen tot delen. Levels en trucs om sneller uit je hoofd te rekenen.",
      h1: "Hoofdrekenen: de training ‘Snel rekenen’",
      cluster: "hoofdrekenen · hoofdrekenen oefenen · snel rekenen",
      lead:
        "Hoofdrekenen in ‘Snel rekenen’ gaat zo: je krijgt een som, een paar antwoorden om uit te kiezen en een timer. Kies zo snel mogelijk het goede antwoord: snelheid levert bonuspunten op.",
      howToPlay: [
        { title: "Lees", text: "De som verschijnt bovenaan het scherm." },
        { title: "Kies het antwoord", text: "Tik het goede aan tussen de gegeven antwoorden." },
        { title: "Treuzel niet", text: "Snelheid levert bonuspunten op voor elk goed antwoord." },
        { title: "De balans", text: "Aan het eind van de ronde zie je nauwkeurigheid en punten." },
      ],
      sections: [
        {
          id: "levels",
          h2: "Zo groeien de levels",
          blocks: [
            {
              t: "table",
              head: ["Level", "Bewerkingen", "Antwoorden om uit te kiezen"],
              rows: [
                ["1–10", "Optellen, kleine getallen", "3–4"],
                ["11–30", "+ aftrekken", "steeds meer naarmate het level stijgt"],
                ["31–40", "+ vermenigvuldigen", "steeds meer naarmate het level stijgt"],
                ["41+", "+ delen; bovenin getallen tot 200", "tot 6"],
              ],
            },
            {
              t: "p",
              text: "Met zes antwoorden is schatten alleen niet meer genoeg. Het level volgt je resultaten, dus de training houdt je waar je je moet concentreren maar nog kunt winnen.",
            },
            shot("Snel rekenen", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trucs",
          h2: "Hoofdrekenen oefenen: de trucs",
          blocks: [
            {
              t: "table",
              head: ["Truc", "Voorbeeld"],
              rows: [
                ["**Afronden en corrigeren**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Het getal splitsen**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Eerst schatten**", "Bij meerkeuze schrapt een grove schatting vaak meteen de meeste antwoorden"],
                ["**Ankerpunten leren**", "Kwadraten tot 15 en veelvouden van 25 en 12 maken veel sommen direct"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Eerst nauwkeurigheid, dan snelheid. Een fout en snel antwoord kost meer dan een goed en iets trager antwoord.",
            },
          ],
        },
        {
          id: "waarom",
          h2: "Snel rekenen als volwassene: waarom je het oefent",
          blocks: [
            {
              t: "p",
              text: "Uit je hoofd rekenen is een vaardigheid als elke andere: een korte, regelmatige oefening maakt het sneller en makkelijker. Handig als je de rekening op het terras splitst, prijzen vergelijkt of een getal op je werk controleert.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Zie de training als oefening van een nuttige vaardigheid, niet als ‘breinboost’: onderzoek naar breintraining vindt de duidelijkste vooruitgang juist in de geoefende taak. Rekenspelletjes voor groep 3 tot 5 zijn een aparte categorie; dit spel is voor volwassenen.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "En hoe snel zijn je reflexen?",
              text: "Doe de gratis reactiesnelheid test: klik zodra het vlak groen wordt.",
              button: "Naar de test",
            },
          ],
        },
      ],
      faq: [
        { q: "Welke training hoofdrekenen past bij volwassenen?", a: "Een die zich aan je niveau aanpast en een beetje tijdsdruk geeft. ‘Snel rekenen’ in Brainura doet allebei, en ‘Rekenkruis’ voegt een puzzel toe waarin elk getal in twee sommen moet kloppen." },
        { q: "Welke bewerkingen zitten erin?", a: "Eerst optellen, dan aftrekken (vanaf level 11), vermenigvuldigen (vanaf 31) en delen (vanaf 41)." },
        { q: "Hoe leer je snel uit je hoofd rekenen?", a: "Een korte dagelijkse oefening en een paar trucs: afronden en corrigeren, getallen splitsen en ankerpunten kennen zoals de kwadraten tot 15. Mik eerst op nauwkeurigheid, de snelheid komt daarna." },
        { q: "Is ‘Snel rekenen’ gratis?", a: "Ja, het is een van de gratis spellen van Brainura, zonder advertenties." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
