// Norske artikler (03.12.2026): hurtiglesing og å trene hukommelsen.
// Kjerner — docs/growth/seo/pages/learn/<key>.nb.md. Fakta og kilder som EN.
// Ingen artikkel om gjennomsnittlig lesehastighet: det finnes ingen IReST-norm for norsk (STATUS_nb.md).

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

export const NB_ARTICLES: Article[] = [
  // ───────────────────────── Hurtiglesing ─────────────────────────
  {
    key: "speed-reading",
    slug: "hurtiglesing",
    name: "Hurtiglesing",
    blurb: "Virker hurtiglesing? Hva forskningen sier, og hvordan du faktisk leser raskere.",
    title: "Hurtiglesing: teknikker, øvelser og hva som virker",
    description:
      "Hurtiglesing og speed reading: hva forskningen sier om teknikkene, og hvordan du leser raskere uten å forstå mindre. Med en oversikt over teknikkene.",
    h1: "Hurtiglesing: det som faktisk virker",
    cluster: "hurtiglesing · speed reading · lese raskere",
    lead:
      "Hurtiglesing gir mindre enn den lover: med øvelse leser du litt raskere, men flere ganger raskere bare på bekostning av forståelsen. Her kort om hvorfor, hvilke teknikker forskerne har testet, og hva som virkelig hjelper deg å lese raskere.",
    takeaways: [
      "Øynene glir ikke bortover linjen, de **hopper og stopper**; du leser under stoppene, som hvert varer omtrent et kvart sekund.",
      "Du ser bare et lite vindu skarpt: omtrent **14–15 bokstaver** til høyre for punktet du ser på (målt for engelsk). Ingen øvelse gjør det merkbart bredere.",
      "Ved en hastighet langt over det normale **faller forståelsen**: hovedkonklusjonen i en stor oversikt fra 2016.",
      "Det som virkelig hjelper, er ikke spektakulært: lese mer, bygge ordforråd og kunnskap, skumlese bevisst, fjerne forstyrrelser.",
    ],
    sections: [
      {
        id: "slik-leser-vi",
        h2: "Slik fungerer lesing egentlig",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "varer et vanlig stopp med blikket: da leser du" },
              { value: "7–9", label: "bokstaver er et typisk øyehopp på engelsk" },
              { value: "14–15", label: "bokstaver til høyre ser øyet skarpt (engelsk)" },
            ],
          },
          {
            t: "p",
            text: "Øynene beveger seg bortover linjen i raske hopp, **sakkader**, og stopper ved **fikseringer**. Under et hopp ser vi nesten ingenting; vi leser under stoppene. En øvet leser gjør noen fikseringer i sekundet.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Skisse av øyebevegelser bortover en linje: fikseringer som prikker, sakkader som piler, en regresjon bakover",
            caption: "Fikseringer (prikker) og sakkader (piler) på en tekstlinje. Noen ganger går blikket tilbake: det er en regresjon.",
            brief: "Схема 16:9: строка норвежского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-норвежски: fiksering, sakkade, regresjon.",
          },
          {
            t: "p",
            text: "Ved hver fiksering er bare en liten sone skarp: i målinger på engelsk omtrent 14–15 bokstaver til høyre for punktet og noen få til venstre. Utenfor den er ordene for uskarpe til å bli gjenkjent. Øyets grense er den viktigste grunnen til at kursenes store løfter treffer en vegg.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Omtrent 10–15 % av øyebevegelsene under lesing går **bakover**. Regresjonene oppstår som regel når noe ikke er forstått. De er en del av forståelsesarbeidet og ikke en dårlig vane som skal trenes bort.",
          },
        ],
      },
      {
        id: "teknikker",
        h2: "Speed reading: hva forskningen sier om teknikkene",
        blocks: [
          {
            t: "p",
            text: "I 2016 gikk en gruppe ledende leseforskere grundig gjennom løftene fra speed reading og kursene og holdt dem opp mot forskningen. Slik gikk det med de mest populære teknikkene.",
          },
          {
            t: "table",
            head: ["Teknikk", "Hva den lover", "Hva forskningen viser"],
            rows: [
              ["**Lese med fingeren eller en peker**", "Øynene beveger seg jevnt fremover", "Hjelper med å holde tempo og oppmerksomhet. Ingen belegg for at du leser flere ganger raskere med full forståelse."],
              ["**Lese en hel linje på én gang**", "Bruke det perifere synet og få med mer", "Det skarpe vinduet er lite. Ord utenfor det gjenkjenner du ikke: å «se» er ikke å lese."],
              ["**Skru av den indre stemmen**", "Subvokalisering bremser", "Den indre stemmen ser tvert imot ut til å hjelpe forståelsen, særlig i vanskelige tekster."],
              ["**Apper med ett ord om gangen** (RSVP)", "Ingen unødvendige øyebevegelser", "De fjerner muligheten til å gå tilbake, og forståelsen av vanskelige tekster faller."],
              ["**Skumlesing**", "Bare lese det viktige", "En legitim strategi, hvis du vet at du bytter detaljer mot fart."],
            ],
          },
          {
            t: "compare",
            good: { title: "Holder", items: ["Skumles når bare kjernen teller", "En peker som holder oppmerksomheten på siden", "Se på overskriftene før du leser"] },
            bad: { title: "Holder ikke", items: ["Tre ganger så raskt med samme forståelse", "Øve på å «se» hele siden på én gang", "Skru av den indre stemmen"] },
          },
        ],
      },
      {
        id: "lese-raskere",
        h2: "Lese raskere: det som virkelig hjelper",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Les mer, og variert", text: "Øvede lesere er først og fremst raske fordi de kjenner igjen ord med en gang. Det er fordi de allerede har sett dem svært mange ganger." },
              { title: "Bygg ordforrådet", text: "Hvert ukjent ord er et lite stopp. Færre stopp, raskere lesing." },
              { title: "Bygg kunnskap om emnet", text: "Kjente emner leser du raskere og forstår bedre: det er mindre nytt å bearbeide." },
              { title: "Se gjennom teksten først", text: "Se på overskrifter, første avsnitt og konklusjonen. Vet du hvor teksten er på vei, leser du lettere." },
              { title: "Skumles bevisst", text: "Til mange hverdagstekster er skumlesing akkurat det du trenger. Det viktige er at du ærlig vet at du skumleser." },
              { title: "Fjern forstyrrelser", text: "Å lese om igjen fordi oppmerksomheten gled bort, koster mer enn noen øyeteknikk gir." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Sammenlign «før» og «etter» i hastighet **og** forståelse: ta en tekst med lignende vanskelighetsgrad, ta tiden, regn ut ord i minuttet, og skriv et kort sammendrag av det du har lest. Gjenta etter en måned med regelmessig lesing.",
          },
        ],
      },
      {
        id: "ovelser",
        h2: "Øvelser i hurtiglesing: Schulte-tabeller og annen trening",
        blocks: [
          {
            t: "p",
            text: "Schulte-tabeller og lignende trening på nett inngår i mange kurs i hurtiglesing. De er en morsom og målbar oppvarming av oppmerksomheten, og i tabellen blir du virkelig raskere. Men data viser ikke at lesing med full forståelse blir bedre av det. Øv altså for øvelsens egen skyld.",
          },
          {
            t: "cta",
            href: "/kognitive-tester/schulte-tabell",
            title: "Schulte-tabell på nett",
            text: "Finn tallene fra 1 til 25 i rekkefølge så raskt du kan. Tabeller fra 3×3 til 7×7.",
            button: "Spill",
          },
        ],
      },
      {
        id: "myter",
        h2: "Virker hurtiglesing? Myter og fakta",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Med de riktige teknikkene leser du 1 000 ord i minuttet og forstår alt.", fact: "Forståelsen faller når hastigheten kommer langt over det normale. Ved svært høye hastigheter er det snakk om skumlesing." },
              { myth: "Å gå tilbake i en linje er en dårlig vane.", fact: "Regresjoner hører til normal lesing: de hjelper med å rette opp misforståelser." },
              { myth: "Apper som viser ett ord om gangen, er snarveien til bedre lesing.", fact: "De fjerner muligheten til å gå tilbake, og vanskelige tekster forstår du dårligere." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Hva er hurtiglesing?", a: "En samling teknikker som lover å øke lesehastigheten kraftig: en peker, lese hele linjer, skru av subvokaliseringen, vise ord ett om gangen. Kurs lover en mangedobling av ditt vanlige tempo. På engelsk heter det speed reading." },
      { q: "Virker speed reading?", a: "Å lese litt raskere med øvelse: ja. Flere ganger raskere med samme forståelse: nei. Forskningen viser at folk ved svært høye hastigheter skumleser teksten." },
      { q: "Hvordan kan man lese raskere?", a: "Ved å lese mye og variert, bygge ordforråd og kunnskap, se gjennom teksten først og skumlese når bare kjernen teller. Av kursenes teknikker holder bare bevisst styring av oppmerksomheten og skumlesing." },
      { q: "Bør jeg slutte å subvokalisere?", a: "Forskningen viser at den indre stemmen hjelper forståelsen, særlig i vanskelige tekster. Den som undertrykker den, betaler som regel med forståelse." },
      { q: "Hvilket resultat er realistisk?", a: "Å lese behagelig i den øvre delen av det normale spennet, med full forståelse. Regelmessig lesing og et rikt ordforråd bringer de fleste dit, med tiden." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitive-tester/schulte-tabell", title: "Schulte-tabell på nett", body: "Oppmerksomhetstreningen som kurs i hurtiglesing elsker." },
      { href: "/artikler/trene-hukommelsen", title: "Trene hukommelsen", body: "Hva som virker, og hva som ikke gjør det, ifølge forskningen." },
      { href: "/hjernetrim/speilskrift", title: "Speilskrift", body: "Les en speilvendt tekst, og svar på et spørsmål." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Trene hukommelsen ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "trene-hukommelsen",
    name: "Trene hukommelsen",
    blurb: "Hva forskningen bekrefter om hjernetrim, og hvilke vaner som virker best for hukommelsen.",
    title: "Trene hukommelsen: hva som virker, og hva som ikke gjør det",
    description:
      "Slik kan du trene hukommelsen: hva forskningen bekrefter (søvn, å overhøre seg selv, spredt repetisjon, trening), og om hjernetrim gir bedre hukommelse.",
    h1: "Trene hukommelsen: det som virker, og det som ikke gjør det",
    cluster: "trene hukommelsen · hukommelsestrening · bedre hukommelse · hjernetrim",
    lead:
      "Du kan trene hukommelsen best med søvn, med å overhøre deg selv i stedet for å lese om igjen, med spredt repetisjon og regelmessig fysisk aktivitet. Hjernetrim gjør deg bedre i selve spillet, men gjør lite for hukommelsen i hverdagen.",
    takeaways: [
      "**Søvn** befester minner; søvnmangel svekker pålitelig oppmerksomhet og læring.",
      "**Å overhøre seg selv** (hente frem i stedet for å lese om igjen) hjelper hukommelsen mer enn gjenlesing.",
      "**Spredt repetisjon** over noen dager slår å pugge alt på én gang.",
      "**Kondisjonstrening** henger hos eldre sammen med bedre hukommelse.",
      "**Hjernetrim** gir pålitelig flere poeng i spillet, men gjør lite for hukommelsen i hverdagen: tre store kilder er enige om det.",
    ],
    sections: [
      {
        id: "virker",
        h2: "Trene hukommelsen: dette er dokumentert",
        blocks: [
          {
            t: "table",
            head: ["Vane", "Hvorfor den hjelper", "Slik begynner du"],
            rows: [
              ["**Søvn**", "Minner befestes i stor grad under søvnen; for lite søvn svekker oppmerksomhet og læring", "Faste leggetider, særlig før dager der du skal lære noe"],
              ["**Å overhøre seg selv**", "Å hente frem informasjon hjelper hukommelsen mer enn å lese den igjen", "Lukk boken etter lesingen, og skriv ned det du husker"],
              ["**Spredt repetisjon**", "Repetisjon over noen dager virker bedre enn å lære alt på én gang", "Gjenta etter en dag, etter noen dager og etter en uke"],
              ["**Fysisk aktivitet**", "Hos eldre henger aktivitet som øker pulsen, sammen med bedre hukommelse og en større hippocampus", "En rask gåtur de fleste dagene i uken"],
            ],
          },
          {
            t: "p",
            text: "Sosialt samvær og å lære virkelig nye ferdigheter, som et språk eller et instrument, henger på lang sikt også sammen med bedre kognitiv helse.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Kan man få bedre hukommelse, eller få den tilbake?",
            text: "Årsakene til glemsomhet er ofte hverdagslige: søvnmangel, stress, multitasking, informasjon du bare har skumlest i stedet for å lære. Det som aldri ble lagret ordentlig, kan du heller ikke hente frem. Merker du at hukommelsen tydelig blir dårligere, så snakk med legen din.",
          },
        ],
      },
      {
        id: "hjernetrim",
        h2: "Hukommelsestrening med spill: hjelper det virkelig?",
        blocks: [
          { t: "p", text: "Forskere skiller mellom to slags fremgang. Forskjellen mellom dem er hele historien om hjernetrim." },
          {
            t: "compare",
            good: { title: "Nær overføring: pålitelig", items: ["Flere poeng i spillet du har øvd på", "Bedre resultater i svært like oppgaver", "Synlig etter dager eller uker"] },
            bad: { title: "Fjern overføring: lite data", items: ["Huske navn og avtaler", "Følge med i en lang samtale", "Intelligens og hverdagslivet generelt"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "voksne trente på nett i 6 uker (2010)" },
              { value: "2 832", label: "eldre fulgt i 10 år (ACTIVE)" },
              { value: "2016", label: "stor oversikt over data om hjernetrim" },
            ],
          },
          {
            t: "table",
            head: ["Studie", "Hva man gjorde", "Hva det ga"],
            rows: [
              ["**Owen mfl., 2010** (Nature)", "11 430 voksne trente hukommelse, resonnering og oppmerksomhet på nett i seks uker", "Fremgang i oppgavene de øvde på; i tester de ikke hadde øvd på, nesten ingen forbedring, heller ikke i lignende"],
              ["**ACTIVE**, 10 års oppfølging (2014)", "2 832 personer over 65 fikk trening i hukommelse, resonnering eller prosesseringshastighet", "Gevinsten i resonnering og hastighet holdt seg; i hukommelsesgruppen forsvant den. Alle gruppene rapporterte færre problemer i hverdagen (egenvurdering)"],
              ["**Simons mfl., 2016** (oversikt)", "Psykologer gikk gjennom studiene som hjernetrimfirmaer viser til", "Mye data om fremgang i oppgaver man har øvd på, mindre i beslektede, nesten ingenting om ferdigheter i hverdagen"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "I 2016 inngikk den amerikanske myndigheten FTC dessuten et forlik med et hjernetrimfirma om reklameløfter som ble ansett som udokumenterte. Store løfter om hukommelse, karakterer eller langsommere aldring er en grunn til skepsis.",
          },
        ],
      },
      {
        id: "fem-minutter",
        h2: "Bedre hukommelse med øvelser: fem minutter om dagen",
        blocks: [
          { t: "p", text: "Fem minutter om dagen: kombiner et spill med det som data støtter. En enkel dagsplan." },
          {
            t: "steps",
            items: [
              { title: "Varm opp med et spill (2 min)", text: "Velg et du liker: en gåte, et huskespill eller Schulte-tabellen." },
              { title: "Hent frem noe ekte (2 min)", text: "Skriv ned, uten notater, tre ting du lærte i går. Det er å overhøre seg selv." },
              { title: "Planlegg repetisjonen (1 min)", text: "Skriv ned hva du skal gjenta om noen dager: slik virker spredning." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Hvis hukommelsen bekymrer deg",
            text: "Spill erstatter ikke et besøk hos legen. Er du bekymret for endringer i hukommelsen hos deg selv eller noen du er glad i, så snakk med legen din: det finnes validerte verktøy. Vær også forsiktig med vitaminer og kosttilskudd «for hukommelsen»: løftene ligger langt foran bevisene.",
          },
        ],
      },
      {
        id: "hvorfor-spille",
        h2: "Hvorfor spille da?",
        blocks: [
          { t: "p", text: "Et kort daglig spill kan i seg selv være en god vane. Du må bare velge det av de riktige grunnene." },
          {
            t: "ul",
            items: [
              "**Fem minutter med ekte oppmerksomhet.** Ingen varsler, én oppgave.",
              "**Synlig fremgang.** Å bli bedre i det du øver på, gir tilfredsstillelse og er ekte fremgang i den ferdigheten.",
              "**Et daglig barometer.** Resultatene dine endrer seg med søvnmangel, stress og tid på døgnet, og det sier noe om deg.",
              "**Glede.** En gåte du liker, er bedre enn en endeløs feed.",
            ],
          },
          {
            t: "p",
            text: "Brainura er en app for trening og avkobling: vi sier at spillene trener oppgavene de bygger på, og vi lover ikke at de oppdager, behandler eller forebygger noe.",
          },
        ],
      },
    ],
    faq: [
      { q: "Gir hjernetrim bedre hukommelse?", a: "Det gir pålitelig flere poeng i selve spillene og i svært like oppgaver. Data om at det forbedrer hukommelsen i hverdagen, mangler nesten helt." },
      { q: "Kan man trene hukommelsen?", a: "Ja, særlig måten du lærer og henter frem på: god søvn, å overhøre deg selv i stedet for å lese om igjen, spredt repetisjon samt fysisk aktivitet og sosialt samvær er bedre dokumentert enn spill alene." },
      { q: "Hvordan trener jeg hukommelsen i hverdagen?", a: "Kombiner noen vaner: regelmessig søvn, hent hver dag frem det du har lært, uten hjelpemidler, gjenta etter noen dager, og gå turer eller tren kondisjon. Virkningen bygges opp over uker." },
      { q: "Kan man trene korttidshukommelsen?", a: "Å øve på en bestemt oppgave, som et huskespill eller å huske hvor ting ligger, forbedrer nettopp den oppgaven. Vil du ha nytte av det i hverdagen, trenger du bevisste teknikker: sette ord på det du ser, og se for deg en scene." },
      { q: "Er hukommelsestrening noe for eldre?", a: "De samme vanene gjelder i alle aldre: søvn, fysisk aktivitet, sosialt samvær, nye ferdigheter og å overhøre seg selv. Er du bekymret for endringer i hukommelsen, så snakk med legen din." },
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
      { href: "/kognitive-tester/hukommelsestest", title: "Hukommelsestest på nett", body: "Spennet i korttids- og arbeidsminnet ditt på to minutter." },
      { href: "/artikler/arbeidsminne", title: "Arbeidsminne", body: "Hva arbeidsminnet er, og hva som virkelig hjelper det." },
      { href: "/hjernetrim/huskespill", title: "Huskespill på nett", body: "Kortparene, klare til å spille med en gang." },
    ],
    published: "2026-12-03",
  },
];
