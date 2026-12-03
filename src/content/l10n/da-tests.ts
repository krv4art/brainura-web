// Danske testsider (da.brainura.app, 03.12.2026, ejerens beslutning: samme sider som en/…/vi).
// Ingen læsehastighedstest: der findes ingen IReST-norm for dansk (Trauzettel-Klosinski & Dietz 2012), og vi opfinder ikke en selv.
// Kerner — docs/growth/seo/pages/tests/<key>.da.md, status — STATUS_da.md (appens repo).
// Søgevolumener: Google Keyword Planner, Danmark, 01.12.2026 (semantics_da.md).
// Fakta og kilder som EN. Tiltale ”du” (som i appen), anførselstegn ”…”, 50 % med mellemrum, tusinder med punktum.

import type { TestPageContent } from "./index";

const U = "2026-12-03";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const DA_TESTS: TestPageContent[] = [
  // ───────────────────────── Hukommelsestest ─────────────────────────
  {
    key: "memory-test",
    slug: "hukommelsestest",
    name: "Hukommelsestest",
    blurb: "Gentag cifre forlæns, baglæns eller en række felter. Find dit hukommelsesspænd.",
    title: "Hukommelsestest online gratis: test din korttidshukommelse",
    description:
      "Gratis hukommelsestest online: husk cifre forlæns, baglæns eller felter i et gitter, og find ud af, hvor stor din korttidshukommelse er. Resultat med det samme.",
    h1: "Hukommelsestest online",
    lead:
      "Hvor mange cifre kan du holde i hovedet? Denne hukommelsestest viser en række, du gentager den, og den næste bliver længere. Vælg cifre forlæns, cifre baglæns (en test af arbejdshukommelsen) eller en række felter i et gitter.",
    sections: [
      {
        id: "hvad-maler",
        h2: "Hvad en hukommelsestest måler",
        blocks: [
          {
            t: "p",
            text: "En hukommelsestest som denne måler dit **hukommelsesspænd**: den længste række, du kan gentage fejlfrit lige efter at have set den. Spændopgaver hører til de ældste i psykologien: at gentage cifre indgår i mange standardiserede kognitive tests, og gittervarianten følger idéen bag Corsis klodser.",
          },
          {
            t: "table",
            head: ["Testtype", "Hvad den tester", "Typisk spænd hos voksne"],
            rows: [
              ["**Cifre**", "Korttidshukommelsen: holde fast på cifre og gentage dem", "omkring 6 til 8 cifre"],
              ["**Cifre baglæns**", "Arbejdshukommelsen: holde fast og vende om", "omkring 4 til 6 cifre"],
              ["**Felter i rækkefølge**", "Visuel hukommelse for steder og deres rækkefølge", "omkring 5 til 7 felter"],
            ],
          },
        ],
      },
      {
        id: "sadan-foregar",
        h2: "Sådan foregår testen",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vælg testtype", text: "Cifre, cifre baglæns eller gitter, og tryk så på ”Start”." },
              { title: "Kig", text: "Cifrene vises ét ad gangen; i gitteret lyser felterne op efter hinanden." },
              { title: "Gentag", text: "Skriv cifrene (baglæns i den omvendte udgave), eller tryk på felterne i samme rækkefølge." },
              { title: "Længere", text: "Hvert rigtigt svar lægger ét element til. Fejl? Du får et nyt forsøg med samme længde." },
              { title: "Dit spænd", text: "To fejl i træk afslutter testen. Resultatet er den længste række, du har gentaget fejlfrit." },
            ],
          },
        ],
      },
      {
        id: "resultat",
        h2: "Hvad dit resultat betyder",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millers klassiske skøn for cifre forlæns" },
              { value: "3–5", label: "enheder ad gangen ifølge nyere forskning" },
              { value: "5–6", label: "klodser i Corsis test hos raske voksne" },
            ],
          },
          {
            t: "p",
            text: "I årtier var George Millers ”syv plus minus to” målestokken, og de fleste voksne gentager faktisk 6 til 8 cifre forlæns. Nyere forskning viste, at den egentlige grænse ligger nærmere **3 til 5 enheder**: vi når op på syv, fordi vi gentager cifrene for os selv og samler dem i grupper. Et dansk telefonnummer som ”12 34 56 78” husker vi netop i par.",
          },
          {
            t: "p",
            text: "Spændet baglæns er som regel et til tre elementer kortere: at vende rækken om koster kapacitet. Det visuelle spænd i gitteret er lidt mindre end for cifre.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online svinger resultaterne mere end i laboratoriet: forstyrrelser, skærmstørrelse og den måde, du taster på, spiller ind. Tag gerne testen flere gange: mest nyttige er dine egne tendenser, for eksempel om det går bedre om morgenen eller efter en god nats søvn.",
          },
        ],
      },
      {
        id: "korttidshukommelse",
        h2: "Korttidshukommelse: sådan husker du lange rækker",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Saml i grupper", text: "Slå cifrene sammen i par eller tretal, mens de vises. Seks cifre bliver til tre tocifrede tal, som i et telefonnummer." },
              { title: "Gentag for dig selv", text: "Rytmisk gentagelse i hovedet holder rækken frisk, indtil du svarer." },
              { title: "Se en form i gitteret", text: "Følg den vej, felterne tegner, i stedet for de enkelte felter: en linje, en zigzag, et hjørne." },
              { title: "Baglæns: vend med det samme", text: "Sæt hvert nyt ciffer foran dem, du allerede har: til sidst er den omvendte rækkefølge klar." },
            ],
          },
          {
            t: "p",
            text: "Forskellen på korttidshukommelse og [arbejdshukommelse](/artikler/arbejdshukommelse) forklarer vi i en artikel for sig.",
          },
        ],
      },
      {
        id: "traene",
        h2: "Kan man træne sit hukommelsesspænd op?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cifre: en students spænd efter over 200 timers træning" },
              { value: "≈ 6", label: "bogstaver: hans spænd for bogstaver forblev det samme" },
            ],
          },
          {
            t: "p",
            text: "I et berømt studie lavede en student grupper af cifre om til løbetider, han kendte godt. Spændet for cifre skød i vejret, mens det for bogstaver forblev det samme. Samme billede ses i forskningen om hjernetræning: fremgangen er ægte, **men gælder især det, du har øvet**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Der findes en test for fotografisk hukommelse.",
                fact: "Overbevisende data om ægte fotografisk hukommelse hos voksne mangler næsten helt. Mennesker med en exceptionel hukommelse bruger næsten altid indøvede teknikker.",
              },
            ],
          },
          {
            t: "p",
            text: "Til opmærksomheden kan du prøve [Schulte-tabellen](/kognitive-tests/schulte-tabel); hvor godt du modstår forstyrrelser, viser [Stroop-testen](/kognitive-tests/stroop-test). Hvad der faktisk hjælper hukommelsen, kan du læse i artiklen om [hukommelsestræning](/artikler/hukommelsestraening).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvad er et godt resultat i en hukommelsestest?",
        a: "De fleste voksne gentager 6 til 8 cifre forlæns og 4 til 6 baglæns. I gitteret som regel 5 til 7 felter. Resultatet påvirkes af søvn, stress og opmærksomhed: tag testen et par gange, og se på dit almindelige niveau, ikke på et enkelt forsøg.",
      },
      {
        q: "Hvad er forskellen på korttidshukommelse og arbejdshukommelse?",
        a: "Korttidshukommelsen holder på information i nogle sekunder, som et telefonnummer, du lige har hørt. Arbejdshukommelsen lader dig også arbejde med den: vende om, koble sammen, regne. Cifre forlæns er korttidshukommelse, baglæns er arbejdshukommelse.",
      },
      {
        q: "Er det her en test for demens?",
        a: "Nej. Det er en kort øvelse for nysgerrighedens og træningens skyld, ikke en medicinsk test, og et dårligere resultat en enkelt dag siger næsten ingenting. Er du bekymret for ændringer i hukommelsen hos dig selv eller en, du holder af, så tal med din læge: der findes validerede redskaber.",
      },
      {
        q: "Findes der en test for fotografisk hukommelse?",
        a: "I praksis ikke: beviser for ægte fotografisk hukommelse hos voksne mangler næsten helt. Meget levende hukommelse i billeder (eidetisk hukommelse) er beskrevet hos et lille antal børn, men forekommer knap hos voksne. Mennesker med en exceptionel hukommelse støtter sig til indøvede teknikker, ikke til et ”kamera i hovedet”.",
      },
      {
        q: "Kan man øge sit hukommelsesspænd?",
        a: "Med træning og strategi ja, men især for det materiale, du har øvet. I et berømt studie øgede en student på over 200 timer sit spænd for cifre fra omkring 7 til 80 ved at samle dem i kendte løbetider, mens hukommelsen for bogstaver blev ved de almindelige 6.",
      },
      {
        q: "Hvorfor er cifre lettere end gitteret?",
        a: "Cifre er lette at gentage for sig selv. Punkter i et gitter er svære at sætte ord på og trækker mere på den visuospatiale hukommelse. Mange er tydeligt bedre til det ene end til det andet.",
      },
    ],
    sources: [
      {
        text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
        url: "https://doi.org/10.1037/h0043158",
      },
      {
        text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
        url: "https://doi.org/10.1017/S0140525X01003922",
      },
      {
        text: "Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). The Corsi Block-Tapping Task: Standardization and normative data. Applied Neuropsychology, 7(4), 252–258.",
        url: "https://doi.org/10.1207/S15324826AN0704_8",
      },
      {
        text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science, 208(4448), 1181–1182.",
        url: "https://doi.org/10.1126/science.7375930",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Træn hukommelsen et par minutter om dagen",
      body: "I Brainura finder du hukommelsesspil som ”Vendespil” og ”Huskegitter”, der vokser med dig, plus 24 andre korte spil til koncentration, hurtighed og logik. Uden reklamer.",
    },
    updated: U,
  },

  // ───────────────────────── Reaktionstest ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaktionstest",
    name: "Reaktionstest",
    blurb: "Tryk, når feltet bliver grønt. Fem forsøg, dit gennemsnit i millisekunder.",
    title: "Reaktionstest online: mål din reaktionstid i ms",
    description:
      "Gratis reaktionstest online: klik, når feltet bliver grønt, og mål din reaktionstid i ms. Hvad en normal reaktionstid er, og hvad der påvirker den.",
    h1: "Reaktionstest online",
    lead:
      "Vent, til feltet bliver grønt, og klik så hurtigt du kan (eller tryk på skærmen eller mellemrumstasten). Efter fem forsøg viser denne reaktionstest din gennemsnitlige reaktionstid i millisekunder. Gratis og uden tilmelding.",
    sections: [
      {
        id: "sadan-virker",
        h2: "Reaktionstest: sådan virker den",
        blocks: [
          { t: "p", text: "Det her er en test af **simpel reaktion**: ét signal, ét svar." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Klik på feltet: det bliver rødt." },
              { title: "Vent", text: "Mellem 1,5 og 4,5 sekunder: øjeblikket kan ikke gættes." },
              { title: "Klik på grønt", text: "Tiden starter, når feltet bliver grønt, og stopper ved dit klik, tryk eller tastetryk." },
              { title: "Fem gange", text: "Du ser hver tid, det hurtigste og det langsomste forsøg og gennemsnittet." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Se på **gennemsnittet**, ikke på enkelte klik: et heldigt klik siger ingenting, fem forsøg i træk udjævner tilfældighederne. Dit bedste gennemsnit gemmes i denne browser.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Menneskets reaktionstid: hvad er normalt?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "på lys, i laboratoriet" },
              { value: "≈ 160 ms", label: "på lyd, i laboratoriet" },
              { value: "250–350 ms", label: "typisk i browsertests" },
            ],
          },
          {
            t: "p",
            text: "Menneskets reaktionstid er blevet målt i over 150 år. Oversigter over laboratoriestudier angiver for studerende omkring 190 ms på lys og 160 ms på lyd, målt med udstyr, der næsten ikke lægger forsinkelse til.",
          },
          {
            t: "p",
            text: "En test online viser altid mere. En skærm på 60 Hz tegner kun et nyt billede hver 16,7 ms, browseren skal bruge et øjeblik på at vise det grønne, og mus, tastatur og især touchskærm lægger deres egen forsinkelse til. Hos den samme person kan forskellen mellem to enheder være 30 til 60 ms.",
          },
          {
            t: "table",
            head: ["Gennemsnit i denne test", "Hvad det som regel betyder"],
            rows: [
              ["Under 200 ms", "Meget hurtigt, eller meget hurtig hardware (mus med ledning, skærm med høj opdateringshastighed)"],
              ["200–250 ms", "Hurtig reaktion"],
              ["250–350 ms", "Det almindelige spænd for browsertests"],
              ["Over 350 ms", "Langsommere end normalt: ofte mobilen, træthed eller distraktion"],
            ],
            note: "Et pejlemærke, ikke en norm. Testen erstatter ingen lægeundersøgelse: resultatet siger intet om dit helbred.",
          },
        ],
      },
      {
        id: "lys-lyd",
        h2: "Lys eller lyd: hvad reagerer vi hurtigst på?",
        blocks: [
          {
            t: "p",
            text: "På lyd reagerer vi hurtigere end på lys: i laboratoriet omkring 160 ms mod 190 ms. En test med lydsignal giver derfor altid bedre tal end en visuel, og resultater fra forskellige tests kan ikke sammenlignes direkte.",
          },
          {
            t: "p",
            text: "Her er signalet visuelt: feltet skifter farve. Derfor spiller også skærmen, afstanden, du kigger fra, og lyset i rummet ind.",
          },
        ],
      },
      {
        id: "faktorer",
        h2: "Hvad påvirker reaktionstiden?",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Virkning"],
            rows: [
              ["**Søvn**", "Søvnmangel gør reaktionen pålideligt langsommere og mere ujævn og giver huller i opmærksomheden."],
              ["**Alder**", "En analyse af tusindvis af voksne i Storbritannien viste, at den simple reaktion gradvist bliver langsommere med alderen, og at forskellene mellem mennesker vokser."],
              ["**Opmærksomhed**", "Tanker, der vandrer, en mobil, der summer, eller en lang serie koster millisekunder."],
              ["**Opvarmning**", "De første forsøg i en serie er som regel de langsomste."],
              ["**Enhed**", "Skærmens opdateringshastighed, inputforsinkelse og browserens belastning."],
            ],
          },
        ],
      },
      {
        id: "simpel-valg",
        h2: "Simpel reaktion og valgreaktion",
        blocks: [
          {
            t: "table",
            head: ["Opgave", "Hvad hjernen skal gøre", "Eksempel"],
            rows: [
              ["**Simpel**", "Lægge mærke til et signal og give ét svar", "Denne test"],
              ["**Valg**", "Vælge ét af flere svar: beslutningstiden vokser med antallet af muligheder (Hicks lov, 1952)", "En tast til hver farve"],
              ["**Med interferens**", "Desuden bremse en automatisk, forkert reaktion", "[Stroop-test](/kognitive-tests/stroop-test)"],
            ],
          },
        ],
      },
      {
        id: "fair",
        h2: "Sådan får du et retvisende resultat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Gør dig klar", text: "Fingeren på museknappen, touchpladen eller mellemrumstasten." },
              { title: "Aflast computeren", text: "Luk tunge faner, og slå bærbarens strømsparetilstand fra." },
              { title: "Varm op", text: "Tag en prøveserie, og tæl kun de to-tre næste." },
              { title: "Sammenlign fair", text: "Kun med dine egne tidligere resultater, på samme enhed." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Og reaktionstiden i bilen?",
            text: "Når bremselængden regnes ud, går man ofte ud fra en reaktionstid på omkring et sekund. Det strider ikke mod 250 ms i denne test: bag rattet skal du først se en uventet fare, genkende den, beslutte dig for at bremse og flytte foden over på pedalen. Her venter du på ét kendt signal med fingeren klar.",
          },
        ],
      },
      {
        id: "traene",
        h2: "Kan man træne reaktionsevnen?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Den, der træner reflekserne i et spil, bliver hurtigere til alt.",
                fact: "Du bliver hurtigere til den opgave, du øver. Beviserne for, at det smitter af på helt andre færdigheder i hverdagen, er langt færre.",
              },
            ],
          },
          {
            t: "p",
            text: "Det pålidelige grundlag for en hurtig reaktion er søvn, regelmæssig motion og færre forstyrrelser. Kan du lide den slags udfordringer, har Brainura spillet ”Refleks” og 25 andre korte spil til hukommelse, koncentration, hurtighed og logik; sværhedsgraden tilpasser sig dig.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvad er en god reaktionstid?",
        a: "I en browsertest som denne regnes et gennemsnit under 250 ms for hurtigt, og mange ligger mellem 250 og 350 ms. Din enhed lægger sin egen forsinkelse til, så tallet er mest nyttigt til at sammenligne dine egne resultater på samme skærm med samme mus.",
      },
      {
        q: "Hvad er menneskets gennemsnitlige reaktionstid?",
        a: "I laboratoriestudier med specialudstyr ligger unge voksnes simple visuelle reaktion omkring 190–250 ms, og på lyd er den som regel lidt hurtigere end på lys. I browsertests bliver værdien højere på grund af forsinkelsen i skærm og input.",
      },
      {
        q: "Hvor hurtige er Formel 1-kørere i en reaktionstest?",
        a: "Kørernes tider på starttavler opgives ofte til omkring eller under 200 ms, men de er målt med særligt udstyr og hos trænede personer. At sammenligne dit resultat i en browsertest, med mobilens eller musens forsinkelse, med deres bliver ikke fair.",
      },
      {
        q: "Hvorfor er jeg langsommere på mobilen?",
        a: "En smartphones touchskærm og skærm lægger forsinkelse til mellem farveskiftet og registreringen af dit tryk. De laveste værdier får du på en computer med mus med ledning og en skærm med høj opdateringshastighed.",
      },
      {
        q: "Bliver man langsommere med alderen?",
        a: "I gennemsnit ja. Store studier viser, at den simple reaktion gradvist bliver langsommere gennem voksenlivet, tydeligere i høj alder, og at forskellene mellem mennesker er store.",
      },
      {
        q: "Hvad sker der, hvis jeg klikker for tidligt?",
        a: "Forsøget tæller ikke, og runden tages om. Ventetiden før det grønne er tilfældig (1,5 til 4,5 sekunder), så det betaler sig ikke at gætte.",
      },
      {
        q: "Hvorfor er en reaktion under 0,1 sekund en tyvstart i atletik?",
        a: "Ifølge atletikkens regler er en reaktion på startskuddet hurtigere end 0,100 s en tyvstart: man går ud fra, at en ægte reaktion på lyd ikke kan være så hurtig, så løberen er startet før skuddet.",
      },
    ],
    sources: [
      { text: "Kosinski, R. J. (2013). A Literature Review on Reaction Time. Clemson University." },
      {
        text: "Der, G., & Deary, I. J. (2006). Age and sex differences in reaction time in adulthood: results from the United Kingdom Health and Lifestyle Survey. Psychology and Aging, 21(1), 62–73.",
        url: "https://doi.org/10.1037/0882-7974.21.1.62",
      },
      {
        text: "Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology, 4(1), 11–26.",
        url: "https://doi.org/10.1080/17470215208416600",
      },
      {
        text: "Lim, J., & Dinges, D. F. (2008). Sleep deprivation and vigilant attention. Annals of the New York Academy of Sciences, 1129, 305–322.",
        url: "https://doi.org/10.1196/annals.1417.002",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Træn reflekserne hver dag",
      body: "I Brainura finder du spillet ”Refleks” og 25 andre korte spil til hukommelse, koncentration og logik. Fem minutter om dagen, uden reklamer.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop-test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-test",
    name: "Stroop-test",
    blurb: "Vælg blækkets farve, ikke ordet. Mål din Stroop-effekt.",
    title: "Stroop-test online: mål din Stroop-effekt",
    description:
      "Tag Stroop-testen online: vælg blækkets farve, ikke ordet. Din Stroop-effekt i millisekunder, og hvorfor læsningen står i vejen.",
    h1: "Stroop-test online",
    lead:
      "Et farveord står skrevet med farvet blæk. Klik på **blækkets farve**, ikke på det, du læser. Det lyder let, indtil ord og farve siger hinanden imod.",
    sections: [
      {
        id: "sadan-virker",
        h2: "Stroop-test: sådan virker den med ord og farver",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "ord, ét ad gangen" },
              { value: "4", label: "farver: rød, grøn, blå, gul" },
              { value: "½", label: "af ordene passer til farven" },
            ],
          },
          {
            t: "p",
            text: "I halvdelen af ordene passer betydning og farve sammen (**ens**), i den anden halvdel ikke (**forskellige**). Klik på knappen med blækkets farve, eller tryk 1, 2, 3 eller 4 på tastaturet.",
          },
          {
            t: "table",
            caption: "Dit resultat",
            head: ["Værdi", "Betydning"],
            rows: [
              ["Ens", "Gennemsnitstid for ord, der passer"],
              ["Forskellige", "Gennemsnitstid for ord, der ikke passer"],
              ["**Stroop-effekten**", "Forskellen: prisen for interferensen"],
              ["Præcision", "Andelen af rigtige svar; kun rigtige svar tæller med i tiderne"],
            ],
          },
        ],
      },
      {
        id: "eksempel",
        h2: "Sådan læser du dit resultat: et eksempel",
        blocks: [
          {
            t: "table",
            caption: "Eksempel (opdigtede tal)",
            head: ["Værdi", "Tal", "Betydning"],
            rows: [
              ["Ens", "640 ms", "Hurtigt: ord og farve siger det samme"],
              ["Forskellige", "780 ms", "Langsommere: ordet står i vejen"],
              ["**Stroop-effekten**", "140 ms", "780 − 640: prisen for interferensen"],
              ["Præcision", "96 %", "Næsten fejlfrit: tiderne kan sammenlignes"],
            ],
            note: "Et opdigtet eksempel for at forklare. Dine egne værdier afhænger af enhed, tidspunkt på dagen og træthed: sammenlign kun dine egne forsøg.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testen måler ikke intelligens og stiller ingen diagnose. Den viser kun, hvor meget den automatiske læsning forstyrrer dig i netop denne opgave.",
          },
        ],
      },
      {
        id: "stroop-effekten",
        h2: "Hvorfor det er så svært: Stroop-effekten",
        blocks: [
          {
            t: "p",
            text: "Den, der læser godt, læser automatisk: du kan ikke se på et kendt ord uden at læse det. At sige en farve er derimod et bevidst skridt. Når de to veje fører til forskellige svar, støder det læste ord sammen med den farve, du skal sige, og det tager tid at løse konflikten. Præcis sådan føles det, når ordet ”RØD” står skrevet med blåt blæk.",
          },
          {
            t: "table",
            head: ["Forklaring", "Idé"],
            rows: [
              ["**Bearbejdningshastighed**", "Ord bearbejdes hurtigere end farver og når frem først"],
              ["**Automatik**", "Læsning kræver mindre opmærksomhed end at sige en farve og sker af sig selv"],
              ["**Moderne modeller**", "Kombinerer begge idéer: den stærkere, mere øvede vej forstyrrer, indtil opmærksomheden bremser den"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Det oprindelige eksperiment fra 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "ord pr. kort i Stroops eksperiment" },
              { value: "≈ 74 %", label: "mere tid ved konflikt end ved farvede firkanter" },
              { value: "≈ 400", label: "studier om effekten i en oversigt fra 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop sammenlignede, hvor hurtigt deltagerne sagde blækfarven på modstridende ord og farven på almindelige firkanter. At læse ordene højt blev derimod næsten ikke påvirket af blækfarven. Den **asymmetri** er kernen i effekten: den automatiske proces forstyrrer den kontrollerede, ikke omvendt.",
          },
        ],
      },
      {
        id: "brug",
        h2: "Hvad bruges en Stroop-test til?",
        blocks: [
          {
            t: "p",
            text: "Stroop-opgaven isolerer evnen til at bremse en stærk vane og er blevet standardmålet for **inhibition**, en af de vigtigste eksekutive funktioner ved siden af arbejdshukommelsen og kognitiv fleksibilitet. Varianter bruges i forskning i:",
          },
          { t: "ul", items: ["opmærksomhed", "aldring", "træthed", "tosprogethed"] },
          {
            t: "callout",
            kind: "warning",
            text: "Fagfolk bruger standardiserede udgaver af testen som en del af en bredere udredning. En test online vurderer ingenting, men er en konkret måde at mærke, hvordan din opmærksomhed fungerer.",
          },
        ],
      },
      {
        id: "varianter",
        h2: "Varianter af Stroop-opgaven",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Opgave"],
            rows: [
              ["**Emotionel**", "Sige farven på følelsesladede ord; forsinkelser viser, hvad der trækker opmærksomheden"],
              ["**Numerisk**", "Vælge det fysisk største ciffer, når det højere tal er trykt mindre"],
              ["**Rumlig**", "Reagere på en pils retning eller et ord som ”VENSTRE” på den forkerte side"],
              ["**Omvendt**", "Læse ordet og se bort fra farven: meget lettere, samme asymmetri som i originalen"],
            ],
          },
        ],
      },
      {
        id: "bedre",
        h2: "Sådan forbedrer du dit resultat",
        blocks: [
          {
            t: "p",
            text: "Med øvelse plejer forskellen mellem ens og forskellige ord at skrumpe. To kneb hjælper mange:",
          },
          {
            t: "ul",
            items: [
              "**Gør blikket blødt**, så du ser farveklatten og ikke ordet.",
              "**Sig farven inde i hovedet**, før ordet når at ”trænge ind”.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hurtighed og præcision bytter mod hinanden, så se på begge. En lille effekt med mange fejl er ikke det bedste resultat.",
          },
          {
            t: "p",
            text: "Prøv også [Schulte-tabellen](/kognitive-tests/schulte-tabel) til visuel søgning eller [reaktionstesten](/kognitive-tests/reaktionstest) til ren hurtighed. I appen Brainura er ”Stroop-test” et af 26 korte spil, med niveauer der tilpasser sig dig.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvad er Stroop-effekten?",
        a: "Den forsinkelse, der opstår, når et ords betydning siger den farve imod, ordet er skrevet med. At sige farven på ordet ”RØD” med blåt blæk tager længere tid og giver flere fejl end et ord, der passer til sin farve.",
      },
      {
        q: "Hvad er en Stroop-test?",
        a: "En opgave, hvor du så hurtigt som muligt siger eller klikker på blækfarven i farveord og ser bort fra ordenes betydning. Den måler især evnen til at holde en automatisk reaktion (læsning) tilbage til fordel for den ønskede (at sige farven): inhibition, en af de eksekutive funktioner.",
      },
      {
        q: "Hvad er et godt resultat?",
        a: "Næsten alle bliver langsommere ved forskellige ord, så en positiv forskel er normal. En lille forskel med høj præcision betyder, at du håndterer interferensen godt. Resultaterne svinger en del fra forsøg til forsøg: sammenlign nogle stykker på samme enhed.",
      },
      {
        q: "Hvem opdagede Stroop-effekten?",
        a: "Den amerikanske psykolog John Ridley Stroop offentliggjorde de klassiske eksperimenter i 1935, i sin afhandling. At det går langsommere at sige farver end at læse ord, vidste man i forvejen, men Stroop viste, hvor meget modstridende ord bremser benævnelsen af farver.",
      },
      {
        q: "Findes der en Stroop-test på dansk?",
        a: "Ja, denne her: ordene, knapperne og forklaringerne er på dansk, og farverne er rød, grøn, blå og gul. Fordi både grøn og gul begynder med G, bruger tastaturet tallene 1 til 4 i stedet for forbogstaver.",
      },
      {
        q: "Kan jeg tage Stroop-testen, hvis jeg er farveblind?",
        a: "Du kan prøve, men hvis du har svært ved at skelne nogle af de fire farver, måler resultatet dit farvesyn og ikke Stroop-effekten. For en sikkerheds skyld står farvenavnene på knapperne.",
      },
      {
        q: "Er det her en medicinsk eller diagnostisk test?",
        a: "Nej. Fagfolk bruger standardiserede udgaver af Stroop-opgaven som en del af en bredere udredning. Denne onlineudgave er for nysgerrighedens og træningens skyld, og resultatet siger intet om dit helbred.",
      },
    ],
    sources: [
      {
        text: "Stroop, J. R. (1935). Studies of interference in serial verbal reactions. Journal of Experimental Psychology, 18(6), 643–662.",
        url: "https://doi.org/10.1037/h0054651",
      },
      {
        text: "MacLeod, C. M. (1991). Half a century of research on the Stroop effect: An integrative review. Psychological Bulletin, 109(2), 163–203.",
        url: "https://doi.org/10.1037/0033-2909.109.2.163",
      },
      {
        text: "Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.",
        url: "https://doi.org/10.1146/annurev-psych-113011-143750",
      },
    ],
    download: {
      title: "Spil Stroop-testen hver dag",
      body: "Spillet ”Stroop-test” i Brainura bliver sværere i dit tempo, og 25 andre korte spil til hukommelse, koncentration og logik venter. Uden reklamer.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte-tabel ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabel",
    name: "Schulte-tabel",
    blurb: "Find tallene fra 1 til 25 i rækkefølge. Den klassiske øvelse for opmærksomhed og visuel søgning.",
    title: "Schulte-tabel online: gratis øvelse for opmærksomheden",
    description:
      "Schulte-tabel online: find tallene i rækkefølge i gitre fra 3×3 til 7×7, og mål din tid. Forklaring, ugeplan og øvelser for det perifere syn.",
    h1: "Schulte-tabel online",
    lead:
      "Find tallene fra 1 til 25 i rækkefølge, så hurtigt du kan: vælg et gitter, tryk på ”Start”, og tryk på tallene ét ad gangen. Fejl tælles, men stopper ikke uret.",
    sections: [
      {
        id: "hvad-er",
        h2: "Hvad er en Schulte-tabel?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "den klassiske tabel, tallene 1 til 25" },
              { value: "3×3 – 7×7", label: "størrelserne på denne side" },
              { value: "≈ 5 min", label: "om dagen er rigeligt" },
            ],
          },
          {
            t: "p",
            text: "Et kvadrat med tilfældigt spredte tal: opgaven er at finde dem i stigende rækkefølge. Tabellen er opkaldt efter den tyske psykiater Walter Schulte og var oprindelig tænkt til at iagttage opmærksomheden: hvor hurtigt nogen kommer i gang med opgaven, om tempoet holder, og hvornår trætheden sætter ind.",
          },
          {
            t: "p",
            text: "I dag bruges tabellen mest til træning: på kurser i speed reading skal den lære øjnene at opfange mere på én gang, og mange bruger den ganske enkelt som en kort opvarmning af opmærksomheden før arbejde eller lektier.",
          },
        ],
      },
      {
        id: "trin-for-trin",
        h2: "Schulte-tabel trin for trin",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vælg gitter", text: "Til at begynde med er 3×3 eller 4×4 nok; klassikeren er 5×5." },
              { title: "Tryk på ”Start”", text: "Tallene vises, og tiden løber." },
              { title: "Tryk i rækkefølge", text: "Først 1, så 2, 3 og så videre til det sidste. Fundne tal blegner." },
              { title: "Se dit resultat", text: "Ved det sidste tal stopper uret, og du ser tid og fejl." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Blikket i midten",
            text: "I gitre med lige side (4×4, 6×6) markerer en lille rød prik midten, i ulige gitre er det midterfeltet. Hold blikket dér, og find det næste tal med det perifere syn i stedet for at gennemgå felterne ét for ét.",
          },
        ],
      },
      {
        id: "ugeplan",
        h2: "Sådan træner du: en enkel ugeplan",
        blocks: [
          {
            t: "table",
            head: ["Dag", "Hvad du gør", "Hvorfor"],
            rows: [
              ["1–2", "To-tre tabeller 4×4 uden hast", "Find rytmen: midte, blik, rækkefølge"],
              ["3–4", "Tre tabeller 5×5", "Det klassiske format, din første rekord"],
              ["5", "Én 5×5 og én 6×6", "Tjek, at fremgangen ikke er tilfældig"],
              ["6–7", "Tre til fem tabeller 5×5, når det passer dig", "Sammenligne morgen og aften"],
            ],
            note: "Et eksempel, ikke en regel: regelmæssighed betyder mere end antallet af tabeller.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Typiske fejl",
            text: "At jagte tid på bekostning af præcision, at fiksere hvert tal i stedet for at bruge det perifere syn, og at fortsætte, når trætheden allerede trækker resultatet ned.",
          },
        ],
      },
      {
        id: "perifert-syn",
        h2: "Perifert syn: øvelser for at blive hurtigere",
        blocks: [
          {
            t: "ul",
            items: [
              "**Slap af i blikket.** At hoppe fra felt til felt er langsomt; et blødt blik mod midten hjælper dig med at opfange tal i kanterne.",
              "**Overskue hele tabellen først.** Lad blikket glide over alle felter, før du leder efter 1: nogle placeringer hænger ved af sig selv.",
              "**Hold et jævnt tempo.** Hast giver fejl og søgen efter tal, du allerede har trykket på. Præcision først, hurtigheden kommer af sig selv.",
              "**Gå op i størrelse, når det bliver let.** Glider 5×5, så prøv 6×6 og 7×7.",
              "**Stop, mens du stadig bliver bedre.** Tre til fem tabeller er nok; begynder tiden at stige igen, er det dit signal til at stoppe.",
            ],
          },
          {
            t: "p",
            text: "Træner du for at læse hurtigere, så læs også, hvad forskningen siger om [hurtiglæsning](/artikler/hurtiglaesning): det perifere syn har grænser, som træning ikke flytter.",
          },
        ],
      },
      {
        id: "roed-sort",
        h2: "Gorbovs rød-sorte tabel og andre varianter",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Sådan virker den", "Hvad den tilføjer"],
            rows: [
              ["**Bogstaver**", "Alfabetet i stedet for tal", "En ny rækkefølge at søge i"],
              ["**Baglæns**", "Fra 25 til 1", "Bryder vanen med at tælle fremad"],
              ["**Rød-sort tabel** (Gorbov-Schulte)", "Tal i to farver: sorte stigende, røde faldende, på skift", "Skifte opmærksomheden mellem to opgaver"],
            ],
          },
          {
            t: "p",
            text: "Gorbovs rød-sorte tabel regnes for meget sværere end en almindelig Schulte-tabel: du holder to tællinger på én gang, og det er i sig selv en øvelse i fleksibel opmærksomhed. Varianterne giver mening, når den klassiske udgave er blevet let.",
          },
        ],
      },
      {
        id: "fordele",
        h2: "Hvad øvelsen giver, og hvad den ikke giver",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Giver",
              items: ["Stadig hurtigere søgning efter tal i tabellen", "En kort, ærlig opvarmning af opmærksomheden", "En måde at se, hvordan søvn og træthed påvirker din koncentration"],
            },
            bad: {
              title: "Giver ikke (ifølge nuværende data)",
              items: ["Meget hurtigere læsning med samme forståelse", "Bedre opmærksomhed i hverdagen, uden for tabellen"],
            },
          },
          {
            t: "p",
            text: "En oversigt over læseforskningen viser, at øjenøvelser ikke får dig til at læse meget hurtigere uden at miste forståelse. Og en oversigt over forskningen i hjernetræning fandt, at fremgangen især bliver i den øvede opgave. Se altså en Schulte-tabel som træning af opmærksomheden, ikke som en genvej til at læse hurtigere.",
          },
          {
            t: "cta",
            href: "/kognitive-tests/stroop-test",
            title: "Endnu en øvelse for opmærksomheden",
            text: "Stroop-testen: vælg blækkets farve, ikke ordet, og mærk, hvordan automatisk læsning står i vejen.",
            button: "Til testen",
          },
          {
            t: "p",
            text: "Ren hurtighed måler du med [reaktionstesten](/kognitive-tests/reaktionstest).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvad er en Schulte-tabel?",
        a: "En kvadratisk tabel (klassisk 5×5) med tallene 1 til 25 i tilfældig rækkefølge. Du skal finde og pege på dem i stigende rækkefølge så hurtigt som muligt. Tabellen bruges til at træne opmærksomhed, visuel søgning og perifert syn.",
      },
      {
        q: "Hvad træner man med en Schulte-tabel?",
        a: "Især visuel søgning og stabil opmærksomhed: du lærer hurtigt at finde det rigtige tal blandt lignende. Det siges ofte, at tabellen udvider synsfeltet, men overbevisende belæg for det mangler. Mere ærligt er det at tale om træning til netop denne opgave.",
      },
      {
        q: "Hvad er en god tid for en tabel på 5×5?",
        a: "For onlineudgaver findes der ingen fælles norm: tiden afhænger af enheden, gitterets størrelse og den måde, du trykker på. I de første sessioner bliver resultatet som regel hurtigt bedre, så se på din egen rekord i stedet for andres.",
      },
      {
        q: "Hvor meget skal man træne om dagen?",
        a: "Et par tabeller, omkring 5 minutter om dagen, er nok. Korte, regelmæssige sessioner virker bedre end én lang, og når trætheden kommer, holder tiden op med at blive bedre.",
      },
      {
        q: "Hjælper en Schulte-tabel med speed reading?",
        a: "På kurser i speed reading bruges den, for at øjnene skal opfange mere på én gang. Læseforskere er skeptiske: tabellen alene gør ikke læsningen hurtigere med samme forståelse. Det er træning af opmærksomheden, ikke en genvej til hurtig læsning.",
      },
      {
        q: "Skal man flytte øjnene eller holde blikket i midten?",
        a: "Det klassiske råd er at holde blikket nær midten og finde tallene med det perifere syn. Begynd med fri søgning, og prøv det faste blik i midten, når du bliver hurtigere.",
      },
      {
        q: "Hvad er en rød-sort tabel?",
        a: "En sværere variant (Gorbov-Schulte-tabel) med tal i to farver. Du peger skiftevis på de sorte tal i stigende og de røde i faldende rækkefølge og skifter altså hele tiden mellem to opgaver.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-tavler hver dag, i lommen",
      body: "Spillet ”Schulte-tavler” i Brainura vokser med dig niveau for niveau, sammen med 25 andre korte spil til hukommelse, koncentration og logik. Uden reklamer.",
    },
    updated: U,
  },
];
