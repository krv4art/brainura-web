// Danske artikler (03.12.2026): hurtiglæsning og hukommelsestræning.
// Kerner — docs/growth/seo/pages/learn/<key>.da.md. Fakta og kilder som EN.
// Ingen artikel om gennemsnitlig læsehastighed: der findes ingen IReST-norm for dansk (STATUS_da.md).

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

export const DA_ARTICLES: Article[] = [
  // ───────────────────────── Hurtiglæsning ─────────────────────────
  {
    key: "speed-reading",
    slug: "hurtiglaesning",
    name: "Hurtiglæsning",
    blurb: "Virker hurtiglæsning? Hvad forskningen siger, og hvordan du faktisk læser hurtigere.",
    title: "Hurtiglæsning: teknikker, øvelser og hvad der virker",
    description:
      "Hurtiglæsning og speed reading: hvad forskningen siger om teknikkerne, og hvordan du læser hurtigere uden at forstå mindre. Med en oversigt over teknikkerne.",
    h1: "Hurtiglæsning: det, der faktisk virker",
    cluster: "hurtiglæsning · speed reading · læse hurtigere",
    lead:
      "Hurtiglæsning giver mindre, end den lover: med øvelse læser du lidt hurtigere, men flere gange hurtigere kun på bekostning af forståelsen. Her kort hvorfor, hvilke teknikker forskerne har afprøvet, og hvad der virkelig hjælper dig til at læse hurtigere.",
    takeaways: [
      "Øjnene glider ikke hen ad linjen, de **hopper og standser**; du læser under stoppene, som hver varer omkring et kvart sekund.",
      "Du ser kun et lille vindue skarpt: omkring **14–15 bogstaver** til højre for det punkt, du kigger på (målt for engelsk). Ingen øvelse gør det mærkbart bredere.",
      "Ved en hastighed langt over det normale **falder forståelsen**: hovedkonklusionen i en stor oversigt fra 2016.",
      "Det, der virkelig hjælper, er ikke spektakulært: læse mere, opbygge ordforråd og viden, skimme bevidst, fjerne forstyrrelser.",
    ],
    sections: [
      {
        id: "hvordan-vi-laeser",
        h2: "Hvordan læsning egentlig fungerer",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "varer et almindeligt stop med blikket: så læser du" },
              { value: "7–9", label: "bogstaver er et typisk øjenhop på engelsk" },
              { value: "14–15", label: "bogstaver til højre ser øjet skarpt (engelsk)" },
            ],
          },
          {
            t: "p",
            text: "Øjnene bevæger sig hen ad linjen i hurtige hop, **sakkader**, og standser ved **fikseringer**. Under et hop ser vi næsten ingenting; vi læser under stoppene. En øvet læser laver nogle fikseringer i sekundet.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Skema over øjenbevægelser hen ad en linje: fikseringer som prikker, sakkader som pile, en regression bagud",
            caption: "Fikseringer (prikker) og sakkader (pile) på en tekstlinje. Nogle gange går blikket tilbage: det er en regression.",
            brief: "Схема 16:9: строка датского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-датски: fiksering, sakkade, regression.",
          },
          {
            t: "p",
            text: "Ved hver fiksering er kun en lille zone skarp: i målinger på engelsk omkring 14–15 bogstaver til højre for punktet og nogle få til venstre. Uden for den er ordene for slørede til at blive genkendt. Øjets grænse er den vigtigste grund til, at kursernes store løfter rammer en mur.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Omkring 10–15 % af øjenbevægelserne under læsning går **bagud**. Regressionerne opstår som regel, når noget ikke er blevet forstået. De er en del af forståelsesarbejdet og ikke en dårlig vane, der skal trænes væk.",
          },
        ],
      },
      {
        id: "teknikker",
        h2: "Speed reading: hvad forskningen siger om teknikkerne",
        blocks: [
          {
            t: "p",
            text: "I 2016 gennemgik en gruppe førende læseforskere grundigt løfterne fra speed reading og kurserne og holdt dem op mod forskningen. Sådan gik det for de mest populære teknikker.",
          },
          {
            t: "table",
            head: ["Teknik", "Hvad den lover", "Hvad forskningen viser"],
            rows: [
              ["**Læse med fingeren eller en pegepind**", "Øjnene bevæger sig jævnt fremad", "Hjælper med at holde tempo og opmærksomhed. Intet belæg for, at du læser flere gange hurtigere med fuld forståelse."],
              ["**Læse en hel linje på én gang**", "Bruge det perifere syn og fange mere", "Det skarpe vindue er lille. Ord uden for det genkender du ikke: at ”se” er ikke at læse."],
              ["**Slå den indre stemme fra**", "Subvokalisering bremser", "Den indre stemme ser tværtimod ud til at hjælpe forståelsen, især i svære tekster."],
              ["**Apps med ét ord ad gangen** (RSVP)", "Ingen unødvendige øjenbevægelser", "De fjerner muligheden for at gå tilbage, og forståelsen af svære tekster falder."],
              ["**Skimning**", "Kun læse det vigtige", "En legitim strategi, hvis du ved, at du bytter detaljer for fart."],
            ],
          },
          {
            t: "compare",
            good: { title: "Holder", items: ["Skim, når kun kernen tæller", "En pegepind, der holder opmærksomheden på siden", "Kig på overskrifterne, før du læser"] },
            bad: { title: "Holder ikke", items: ["Tre gange så hurtigt med samme forståelse", "Øve sig i at ”se” hele siden på én gang", "Slå den indre stemme fra"] },
          },
        ],
      },
      {
        id: "laese-hurtigere",
        h2: "Læse hurtigere: det, der virkelig hjælper",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Læs mere, og varieret", text: "Øvede læsere er især hurtige, fordi de genkender ord med det samme. Det skyldes, at de allerede har set dem rigtig mange gange." },
              { title: "Byg ordforrådet op", text: "Hvert ukendt ord er et lille stop. Færre stop, hurtigere læsning." },
              { title: "Byg viden om emnet op", text: "Kendte emner læser du hurtigere og forstår bedre: der er mindre nyt at bearbejde." },
              { title: "Kig teksten igennem først", text: "Se på overskrifter, første afsnit og konklusionen. Ved du, hvor teksten er på vej hen, læser du lettere." },
              { title: "Skim bevidst", text: "Til mange hverdagstekster er skimning præcis det, du har brug for. Det vigtige er, at du ærligt ved, at du skimmer." },
              { title: "Fjern forstyrrelser", text: "At læse om, fordi opmærksomheden gled væk, koster mere, end nogen øjenteknik giver." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Sammenlign ”før” og ”efter” i hastighed **og** forståelse: tag en tekst med lignende sværhedsgrad, tag tid, regn ord i minuttet ud, og skriv et kort resumé af det, du har læst. Gentag efter en måned med regelmæssig læsning.",
          },
        ],
      },
      {
        id: "oevelser",
        h2: "Øvelser i hurtiglæsning: Schulte-tabeller og anden træning",
        blocks: [
          {
            t: "p",
            text: "Schulte-tabeller og lignende træning online indgår i mange kurser i hurtiglæsning. De er en sjov og målbar opvarmning af opmærksomheden, og i tabellen bliver du virkelig hurtigere. Men data viser ikke, at læsning med fuld forståelse bliver bedre af det. Øv dig altså for øvelsens egen skyld.",
          },
          {
            t: "cta",
            href: "/kognitive-tests/schulte-tabel",
            title: "Schulte-tabel online",
            text: "Find tallene fra 1 til 25 i rækkefølge så hurtigt du kan. Tabeller fra 3×3 til 7×7.",
            button: "Spil",
          },
        ],
      },
      {
        id: "myter",
        h2: "Virker hurtiglæsning? Myter og fakta",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Med de rigtige teknikker læser du 1.000 ord i minuttet og forstår det hele.", fact: "Forståelsen falder, når hastigheden kommer langt over det normale. Ved meget høje hastigheder er der tale om skimning." },
              { myth: "At gå tilbage i en linje er en dårlig vane.", fact: "Regressioner hører til normal læsning: de hjælper med at rette misforståelser." },
              { myth: "Apps, der viser ét ord ad gangen, er genvejen til bedre læsning.", fact: "De fjerner muligheden for at gå tilbage, og svære tekster forstår du dårligere." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Hvad er hurtiglæsning?", a: "En samling teknikker, der lover kraftigt at øge læsehastigheden: en pegepind, læse hele linjer, slå subvokaliseringen fra, vise ord ét ad gangen. Kurser lover en mangedobling af dit almindelige tempo. På engelsk hedder det speed reading." },
      { q: "Virker speed reading?", a: "At læse lidt hurtigere med øvelse: ja. Flere gange hurtigere med samme forståelse: nej. Forskningen viser, at folk ved meget høje hastigheder skimmer teksten." },
      { q: "Hvordan kan man læse hurtigere?", a: "Ved at læse meget og varieret, opbygge ordforråd og viden, kigge teksten igennem først og skimme, når kun kernen tæller. Af kursernes teknikker holder kun bevidst styring af opmærksomheden og skimning." },
      { q: "Skal jeg holde op med at subvokalisere?", a: "Forskningen viser, at den indre stemme hjælper forståelsen, især i svære tekster. Den, der undertrykker den, betaler som regel med forståelse." },
      { q: "Hvilket resultat er realistisk?", a: "At læse behageligt i den øvre del af det normale spænd, med fuld forståelse. Regelmæssig læsning og et rigt ordforråd bringer de fleste dertil, med tiden." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitive-tests/schulte-tabel", title: "Schulte-tabel online", body: "Opmærksomhedstræningen, som kurser i hurtiglæsning elsker." },
      { href: "/artikler/hukommelsestraening", title: "Hukommelsestræning", body: "Hvad der virker, og hvad der ikke gør, ifølge forskningen." },
      { href: "/hjernetraening/spejlskrift", title: "Spejlskrift", body: "Læs en spejlvendt tekst, og svar på et spørgsmål." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Hukommelsestræning ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "hukommelsestraening",
    name: "Hukommelsestræning",
    blurb: "Hvad forskningen bekræfter, om hjernetræning hjælper, og hvilke vaner der virker bedst.",
    title: "Hukommelsestræning: hvad der virker, og hvad der ikke gør",
    description:
      "Hukommelsestræning, der virker: hvad forskningen bekræfter (søvn, at overhøre sig selv, spredt repetition, motion), og om hjernetræning forbedrer hukommelsen.",
    h1: "Hukommelses\u00ADtræning: det, der virker, og det, der ikke gør",
    cluster: "hukommelsestræning · træne hukommelsen · forbedre hukommelsen · hjernetræning",
    lead:
      "Hukommelsestræning virker bedst med søvn, med at overhøre sig selv i stedet for at læse om, med spredt repetition og regelmæssig motion. Hjernetræning gør dig bedre til selve spillet, men gør ikke meget for hukommelsen i hverdagen.",
    takeaways: [
      "**Søvn** befæster minder; søvnmangel forringer pålideligt opmærksomhed og indlæring.",
      "**At overhøre sig selv** (hente frem i stedet for at læse om) hjælper hukommelsen mere end genlæsning.",
      "**Spredt repetition** over nogle dage slår at terpe det hele på én gang.",
      "**Konditionstræning** hænger hos ældre sammen med bedre hukommelse.",
      "**Hjernetræning** forbedrer pålideligt dine point i spillet, men gør ikke meget for hukommelsen i hverdagen: tre store kilder er enige om det.",
    ],
    sections: [
      {
        id: "virker",
        h2: "Træne hukommelsen: det her er dokumenteret",
        blocks: [
          {
            t: "table",
            head: ["Vane", "Hvorfor den hjælper", "Sådan begynder du"],
            rows: [
              ["**Søvn**", "Minder befæstes i høj grad under søvnen; for lidt søvn forringer opmærksomhed og indlæring", "Faste sovetider, især før dage, hvor du skal lære noget"],
              ["**At overhøre sig selv**", "At hente information frem hjælper hukommelsen mere end at læse den igen", "Luk bogen efter læsningen, og skriv ned, hvad du husker"],
              ["**Spredt repetition**", "Repetition over nogle dage virker bedre end at lære det hele på én gang", "Gentag efter en dag, efter nogle dage og efter en uge"],
              ["**Motion**", "Hos ældre hænger motion, der giver pulsen op, sammen med bedre hukommelse og en større hippocampus", "En rask gåtur de fleste af ugens dage"],
            ],
          },
          {
            t: "p",
            text: "Socialt samvær og at lære virkelig nye færdigheder, som et sprog eller et instrument, hænger på lang sigt også sammen med et bedre kognitivt helbred.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Kan man forbedre hukommelsen eller få den tilbage?",
            text: "Årsagerne til glemsomhed er ofte hverdagsagtige: søvnmangel, stress, multitasking, information, du kun har skimmet i stedet for at lære. Det, der aldrig rigtig er blevet lagret, kan du heller ikke hente frem. Mærker du, at hukommelsen tydeligt bliver dårligere, så tal med din læge.",
          },
        ],
      },
      {
        id: "hjernetraening",
        h2: "Hukommelsestræning med spil: hjælper det virkelig?",
        blocks: [
          { t: "p", text: "Forskere skelner mellem to slags fremgang. Forskellen mellem dem er hele historien om hjernetræning." },
          {
            t: "compare",
            good: { title: "Nær overføring: pålidelig", items: ["Højere point i det øvede spil", "Bedre resultater i meget lignende opgaver", "Ses efter dage eller uger"] },
            bad: { title: "Fjern overføring: få data", items: ["Huske navne og aftaler", "Følge med i en lang samtale", "Intelligens og hverdagslivet i det hele taget"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "voksne trænede online i 6 uger (2010)" },
              { value: "2.832", label: "ældre fulgt i 10 år (ACTIVE)" },
              { value: "2016", label: "stor oversigt over data om hjernetræning" },
            ],
          },
          {
            t: "table",
            head: ["Studie", "Hvad man gjorde", "Hvad der kom ud af det"],
            rows: [
              ["**Owen m.fl., 2010** (Nature)", "11.430 voksne trænede hukommelse, ræsonnement og opmærksomhed online i seks uger", "Fremgang i de øvede opgaver; i uøvede tests næsten ingen forbedring, heller ikke i lignende"],
              ["**ACTIVE**, 10 års opfølgning (2014)", "2.832 personer over 65 fik træning i hukommelse, ræsonnement eller bearbejdningshastighed", "Gevinsten i ræsonnement og hastighed holdt; i hukommelsesgruppen forsvandt den. Alle grupper rapporterede færre problemer i hverdagen (selvvurdering)"],
              ["**Simons m.fl., 2016** (oversigt)", "Psykologer gennemgik de studier, som firmaer inden for hjernetræning henviser til", "Mange data om fremgang i øvede opgaver, færre i beslægtede, næsten intet om færdigheder i hverdagen"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "I 2016 indgik den amerikanske myndighed FTC desuden et forlig med et firma inden for hjernetræning om reklameløfter, der blev anset for udokumenterede. Store løfter om hukommelse, karakterer eller langsommere aldring er en grund til skepsis.",
          },
        ],
      },
      {
        id: "fem-minutter",
        h2: "Forbedre hukommelsen med øvelser: fem minutter om dagen",
        blocks: [
          { t: "p", text: "Fem minutter om dagen: kombinér et spil med det, data bakker op om. En enkel dagsplan." },
          {
            t: "steps",
            items: [
              { title: "Varm op med et spil (2 min)", text: "Vælg et, du kan lide: en gåde, et vendespil eller Schulte-tabellen." },
              { title: "Hent noget virkeligt frem (2 min)", text: "Skriv uden noter tre ting ned, du lærte i går. Det er at overhøre sig selv." },
              { title: "Planlæg repetitionen (1 min)", text: "Skriv ned, hvad du gentager om nogle dage: sådan virker spredning." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Hvis hukommelsen bekymrer dig",
            text: "Spil erstatter ikke et besøg hos lægen. Er du bekymret for ændringer i hukommelsen hos dig selv eller en, du holder af, så tal med din læge: der findes validerede redskaber. Vær også forsigtig med vitaminer og kosttilskud ”for hukommelsen”: løfterne ligger langt foran beviserne.",
          },
        ],
      },
      {
        id: "hvorfor-spille",
        h2: "Hvorfor så spille?",
        blocks: [
          { t: "p", text: "Et kort dagligt spil kan i sig selv være en god vane. Du skal bare vælge det af de rigtige grunde." },
          {
            t: "ul",
            items: [
              "**Fem minutters ægte opmærksomhed.** Ingen notifikationer, én opgave.",
              "**Synlig fremgang.** At blive bedre til det, du øver, giver tilfredsstillelse og er ægte fremgang i den færdighed.",
              "**Et dagligt barometer.** Dine resultater ændrer sig med søvnmangel, stress og tidspunkt på dagen, og det siger noget om dig.",
              "**Glæde.** En gåde, du kan lide, er bedre end et endeløst feed.",
            ],
          },
          {
            t: "p",
            text: "Brainura er en app til træning og afslapning: vi siger, at spillene træner de opgaver, de bygger på, og vi lover ikke, at de opdager, behandler eller forebygger noget.",
          },
        ],
      },
    ],
    faq: [
      { q: "Hjælper hjernetræning med at forbedre hukommelsen?", a: "Den forbedrer pålideligt dine point i selve spillene og i meget lignende opgaver. Data om, at den forbedrer hukommelsen i hverdagen, mangler næsten helt." },
      { q: "Kan man træne hukommelsen?", a: "Ja, især måden, du lærer og henter frem på: god søvn, at overhøre sig selv i stedet for at læse om, spredt repetition samt motion og socialt samvær er bedre dokumenteret end spil alene." },
      { q: "Hvordan træner jeg hukommelsen i hverdagen?", a: "Kombinér nogle vaner: regelmæssig søvn, hent hver dag det frem, du har lært, uden hjælpemidler, gentag efter nogle dage, og gå ture eller dyrk kondition. Virkningen bygges op over uger." },
      { q: "Kan man træne korttidshukommelsen?", a: "At øve en bestemt opgave, som et vendespil eller at huske genstandes placering, forbedrer netop den opgave. Vil du have gavn af det i hverdagen, har du brug for bevidste teknikker: sætte ord på det, du ser, og forestille dig en scene." },
      { q: "Er hukommelsestræning noget for ældre?", a: "De samme vaner gælder i alle aldre: søvn, motion, socialt samvær, nye færdigheder og at overhøre sig selv. Er du bekymret for ændringer i hukommelsen, så tal med din læge." },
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
      { href: "/kognitive-tests/hukommelsestest", title: "Hukommelsestest online", body: "Spændet for din korttids- og arbejdshukommelse på to minutter." },
      { href: "/artikler/arbejdshukommelse", title: "Arbejdshukommelse", body: "Hvad arbejdshukommelsen er, og hvad der virkelig hjælper den." },
      { href: "/hjernetraening/vendespil", title: "Vendespil online", body: "Kortparrene, klar til at spille med det samme." },
    ],
    published: "2026-12-03",
  },
];
