// Norske testsider (nb.brainura.app, 03.12.2026, eierens beslutning: samme sider som en/…/da).
// Ingen lesehastighetstest: det finnes ingen IReST-norm for norsk (Trauzettel-Klosinski & Dietz 2012), og vi finner ikke opp en selv.
// Kjerner — docs/growth/seo/pages/tests/<key>.nb.md, status — STATUS_nb.md (appens repo).
// Søkevolum: Google Keyword Planner, Norge, 01.12.2026 (semantics_nb.md).
// Fakta og kilder som EN. Bokmål, tiltale «du» (som i appen), anførselstegn «…», 50 % med mellomrom, tusener med mellomrom.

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

export const NB_TESTS: TestPageContent[] = [
  // ───────────────────────── Hukommelsestest ─────────────────────────
  {
    key: "memory-test",
    slug: "hukommelsestest",
    name: "Hukommelsestest",
    blurb: "Gjenta sifre forlengs, baklengs eller en rekke ruter. Finn hukommelsesspennet ditt.",
    title: "Hukommelsestest på nett gratis: test korttidshukommelsen din",
    description:
      "Gratis hukommelsestest på nett: husk sifre forlengs, baklengs eller ruter i et rutenett, og finn ut hvor stor korttidshukommelsen din er. Resultat med en gang.",
    h1: "Hukommelsestest på nett",
    lead:
      "Hvor mange sifre klarer du å holde i hodet? Denne hukommelsestesten viser en rekke, du gjentar den, og den neste blir lengre. Velg sifre forlengs, sifre baklengs (en test av arbeidsminnet) eller en rekke ruter i et rutenett.",
    sections: [
      {
        id: "hva-maler",
        h2: "Hva en hukommelsestest måler",
        blocks: [
          {
            t: "p",
            text: "En hukommelsestest som denne måler **hukommelsesspennet** ditt: den lengste rekken du klarer å gjenta feilfritt rett etter at du har sett den. Spennoppgaver er blant de eldste i psykologien: å gjenta sifre inngår i mange standardiserte kognitive tester, og rutenettvarianten følger ideen bak Corsis klosser.",
          },
          {
            t: "table",
            head: ["Testtype", "Hva den tester", "Typisk spenn hos voksne"],
            rows: [
              ["**Sifre**", "Korttidshukommelsen: holde på sifre og gjenta dem", "rundt 6 til 8 sifre"],
              ["**Sifre baklengs**", "Arbeidsminnet: holde på og snu rekkefølgen", "rundt 4 til 6 sifre"],
              ["**Ruter i rekkefølge**", "Visuell hukommelse for steder og rekkefølgen deres", "rundt 5 til 7 ruter"],
            ],
          },
        ],
      },
      {
        id: "slik-foregar",
        h2: "Slik foregår testen",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Velg testtype", text: "Sifre, sifre baklengs eller rutenett, og trykk så på «Start»." },
              { title: "Se", text: "Sifrene vises ett om gangen; i rutenettet lyser rutene opp etter hverandre." },
              { title: "Gjenta", text: "Skriv sifrene (baklengs i den omvendte varianten), eller trykk på rutene i samme rekkefølge." },
              { title: "Lengre", text: "Hvert riktige svar legger til ett element. Feil? Du får et nytt forsøk med samme lengde." },
              { title: "Spennet ditt", text: "To feil på rad avslutter testen. Resultatet er den lengste rekken du har gjentatt feilfritt." },
            ],
          },
        ],
      },
      {
        id: "resultat",
        h2: "Hva resultatet ditt betyr",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millers klassiske anslag for sifre forlengs" },
              { value: "3–5", label: "enheter om gangen ifølge nyere forskning" },
              { value: "5–6", label: "klosser i Corsis test hos friske voksne" },
            ],
          },
          {
            t: "p",
            text: "I flere tiår var George Millers «sju pluss minus to» målestokken, og de fleste voksne gjentar faktisk 6 til 8 sifre forlengs. Nyere forskning viste at den egentlige grensen ligger nærmere **3 til 5 enheter**: vi når sju fordi vi gjentar sifrene for oss selv og samler dem i grupper. Et norsk telefonnummer som «12 34 56 78» husker vi nettopp i par.",
          },
          {
            t: "p",
            text: "Spennet baklengs er som regel ett til tre elementer kortere: å snu rekken koster kapasitet. Det visuelle spennet i rutenettet er litt mindre enn for sifre.",
          },
          {
            t: "callout",
            kind: "note",
            text: "På nett svinger resultatene mer enn i laboratoriet: forstyrrelser, skjermstørrelse og måten du taster på, spiller inn. Ta gjerne testen flere ganger: mest nyttig er dine egne tendenser, for eksempel om det går bedre om morgenen eller etter en god natts søvn.",
          },
        ],
      },
      {
        id: "korttidshukommelse",
        h2: "Korttidshukommelse: slik husker du lange rekker",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Samle i grupper", text: "Slå sammen sifrene i par eller tretall mens de vises. Seks sifre blir tre tosifrede tall, som i et telefonnummer." },
              { title: "Gjenta for deg selv", text: "Rytmisk gjentakelse i hodet holder rekken fersk til du svarer." },
              { title: "Se en form i rutenettet", text: "Følg veien rutene tegner i stedet for enkeltrutene: en linje, et sikksakkmønster, et hjørne." },
              { title: "Baklengs: snu med en gang", text: "Sett hvert nytt siffer foran dem du allerede har: til slutt er den omvendte rekkefølgen klar." },
            ],
          },
          {
            t: "p",
            text: "Forskjellen på korttidshukommelse og [arbeidsminne](/artikler/arbeidsminne) forklarer vi i en egen artikkel.",
          },
        ],
      },
      {
        id: "trene",
        h2: "Kan man trene opp hukommelsesspennet?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "sifre: en students spenn etter over 200 timers trening" },
              { value: "≈ 6", label: "bokstaver: spennet hans for bokstaver ble det samme" },
            ],
          },
          {
            t: "p",
            text: "I en berømt studie gjorde en student om grupper av sifre til løpetider han kjente godt. Spennet for sifre skjøt i været, mens det for bokstaver forble det samme. Samme bilde finner man i forskningen på hjernetrim: framgangen er ekte, **men gjelder særlig det du har øvd på**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Det finnes en test for fotografisk hukommelse.",
                fact: "Overbevisende data om ekte fotografisk hukommelse hos voksne mangler nesten helt. Mennesker med eksepsjonell hukommelse bruker nesten alltid innøvde teknikker.",
              },
            ],
          },
          {
            t: "p",
            text: "For oppmerksomheten kan du prøve [Schulte-tabellen](/kognitive-tester/schulte-tabell); hvor godt du står imot forstyrrelser, viser [Stroop-testen](/kognitive-tester/stroop-test). Hva som faktisk hjelper hukommelsen, kan du lese i artikkelen om å [trene hukommelsen](/artikler/trene-hukommelsen).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hva er et godt resultat på en hukommelsestest?",
        a: "De fleste voksne gjentar 6 til 8 sifre forlengs og 4 til 6 baklengs. I rutenettet som regel 5 til 7 ruter. Resultatet påvirkes av søvn, stress og oppmerksomhet: ta testen noen ganger og se på ditt vanlige nivå, ikke på ett enkelt forsøk.",
      },
      {
        q: "Hva er forskjellen på korttidshukommelse og arbeidsminne?",
        a: "Korttidshukommelsen holder på informasjon i noen sekunder, som et telefonnummer du nettopp har hørt. Arbeidsminnet lar deg også jobbe med den: snu, koble sammen, regne. Sifre forlengs er korttidshukommelse, baklengs er arbeidsminne.",
      },
      {
        q: "Er dette en test for demens?",
        a: "Nei. Det er en kort øvelse for nysgjerrighetens og treningens skyld, ikke en medisinsk test, og et dårligere resultat en enkelt dag sier nesten ingenting. Er du bekymret for endringer i hukommelsen hos deg selv eller noen du er glad i, så snakk med legen din: det finnes validerte verktøy.",
      },
      {
        q: "Finnes det en test for fotografisk hukommelse?",
        a: "I praksis ikke: bevis for ekte fotografisk hukommelse hos voksne mangler nesten helt. Svært levende hukommelse i bilder (eidetisk hukommelse) er beskrevet hos et lite antall barn, men forekommer knapt hos voksne. Mennesker med eksepsjonell hukommelse støtter seg på innøvde teknikker, ikke på et «kamera i hodet».",
      },
      {
        q: "Kan man øke hukommelsesspennet sitt?",
        a: "Med trening og strategi ja, men særlig for materialet du har øvd på. I en berømt studie økte en student på over 200 timer spennet sitt for sifre fra rundt 7 til 80 ved å samle dem i kjente løpetider, mens hukommelsen for bokstaver ble værende på vanlige 6.",
      },
      {
        q: "Hvorfor er sifre lettere enn rutenettet?",
        a: "Sifre er lette å gjenta for seg selv. Punkter i et rutenett er vanskelige å sette ord på og trekker mer på den visuospatiale hukommelsen. Mange er tydelig bedre på det ene enn på det andre.",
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
      title: "Tren hukommelsen noen minutter om dagen",
      body: "I Brainura finner du hukommelsesspill som «Huskespill» og «Minnematrise», som vokser med deg, og 24 andre korte spill for konsentrasjon, hurtighet og logikk. Uten reklame.",
    },
    updated: U,
  },

  // ───────────────────────── Reaksjonstest ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaksjonstest",
    name: "Reaksjonstest",
    blurb: "Trykk når feltet blir grønt. Fem forsøk, snittet ditt i millisekunder.",
    title: "Reaksjonstest på nett: mål reaksjonstiden din i ms",
    description:
      "Gratis reaksjonstest på nett: klikk når feltet blir grønt, og mål reaksjonstiden din i ms. Hva som er normal reaksjonstid, og hva som påvirker den.",
    h1: "Reaksjonstest på nett",
    lead:
      "Vent til feltet blir grønt, og klikk så fort du kan (eller trykk på skjermen eller mellomromstasten). Etter fem forsøk viser denne reaksjonstesten den gjennomsnittlige reaksjonstiden din i millisekunder. Gratis og uten registrering.",
    sections: [
      {
        id: "slik-virker",
        h2: "Reaksjonstest: slik virker den",
        blocks: [
          { t: "p", text: "Dette er en test av **enkel reaksjon**: ett signal, ett svar." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Klikk på feltet: det blir rødt." },
              { title: "Vent", text: "Mellom 1,5 og 4,5 sekunder: øyeblikket kan ikke gjettes." },
              { title: "Klikk på grønt", text: "Tiden starter når feltet blir grønt, og stopper ved klikket, trykket eller tastetrykket ditt." },
              { title: "Fem ganger", text: "Du ser hver tid, det raskeste og det tregeste forsøket og snittet." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Se på **snittet**, ikke på enkeltklikk: ett heldig klikk sier ingenting, fem forsøk på rad jevner ut tilfeldighetene. Det beste snittet ditt lagres i denne nettleseren.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Menneskets reaksjonstid: hva er normalt?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "på lys, i laboratoriet" },
              { value: "≈ 160 ms", label: "på lyd, i laboratoriet" },
              { value: "250–350 ms", label: "typisk i nettlesertester" },
            ],
          },
          {
            t: "p",
            text: "Menneskets reaksjonstid er blitt målt i over 150 år. Oversikter over laboratoriestudier oppgir for studenter rundt 190 ms på lys og 160 ms på lyd, målt med utstyr som nesten ikke legger til forsinkelse.",
          },
          {
            t: "p",
            text: "En reaksjonstid test på nett viser alltid mer. En skjerm på 60 Hz tegner bare et nytt bilde hvert 16,7 ms, nettleseren trenger et øyeblikk for å vise det grønne, og mus, tastatur og særlig berøringsskjerm legger til sin egen forsinkelse. Hos samme person kan forskjellen mellom to enheter være 30 til 60 ms.",
          },
          {
            t: "table",
            head: ["Snitt i denne testen", "Hva det som regel betyr"],
            rows: [
              ["Under 200 ms", "Svært raskt, eller svært rask maskinvare (mus med ledning, skjerm med høy oppdateringsfrekvens)"],
              ["200–250 ms", "Rask reaksjon"],
              ["250–350 ms", "Det vanlige spennet for nettlesertester"],
              ["Over 350 ms", "Tregere enn vanlig: ofte mobilen, tretthet eller distraksjon"],
            ],
            note: "En pekepinn, ikke en norm. Testen erstatter ingen legeundersøkelse: resultatet sier ingenting om helsen din.",
          },
        ],
      },
      {
        id: "lys-lyd",
        h2: "Lys eller lyd: hva reagerer vi raskest på?",
        blocks: [
          {
            t: "p",
            text: "På lyd reagerer vi raskere enn på lys: i laboratoriet rundt 160 ms mot 190 ms. En test med lydsignal gir derfor alltid bedre tall enn en visuell, og resultater fra ulike tester kan ikke sammenlignes direkte.",
          },
          {
            t: "p",
            text: "Her er signalet visuelt: feltet skifter farge. Derfor spiller også skjermen, avstanden du ser fra, og lyset i rommet inn.",
          },
        ],
      },
      {
        id: "faktorer",
        h2: "Hva påvirker reaksjonstiden?",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Virkning"],
            rows: [
              ["**Søvn**", "Søvnmangel gjør reaksjonen pålitelig tregere og mer ujevn og gir hull i oppmerksomheten."],
              ["**Alder**", "En analyse av tusenvis av voksne i Storbritannia viste at den enkle reaksjonen gradvis blir tregere med alderen, og at forskjellene mellom mennesker øker."],
              ["**Oppmerksomhet**", "Tanker som vandrer, en mobil som surrer, eller en lang serie koster millisekunder."],
              ["**Oppvarming**", "De første forsøkene i en serie er som regel de tregeste."],
              ["**Enhet**", "Skjermens oppdateringsfrekvens, inndataforsinkelse og belastningen på nettleseren."],
            ],
          },
        ],
      },
      {
        id: "enkel-valg",
        h2: "Enkel reaksjon og valgreaksjon",
        blocks: [
          {
            t: "table",
            head: ["Oppgave", "Hva hjernen må gjøre", "Eksempel"],
            rows: [
              ["**Enkel**", "Legge merke til et signal og gi ett svar", "Denne testen"],
              ["**Valg**", "Velge ett av flere svar: beslutningstiden øker med antallet muligheter (Hicks lov, 1952)", "En tast for hver farge"],
              ["**Med interferens**", "I tillegg bremse en automatisk, feil reaksjon", "[Stroop-test](/kognitive-tester/stroop-test)"],
            ],
          },
        ],
      },
      {
        id: "rettferdig",
        h2: "Slik får du et rettferdig resultat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Gjør deg klar", text: "Fingeren på museknappen, styreflaten eller mellomromstasten." },
              { title: "Avlast datamaskinen", text: "Lukk tunge faner, og slå av strømsparingen på den bærbare." },
              { title: "Varm opp", text: "Ta en prøveserie, og tell bare de to–tre neste." },
              { title: "Sammenlign rettferdig", text: "Bare med dine egne tidligere resultater, på samme enhet." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Og reaksjonstiden i bil?",
            text: "Når bremselengden regnes ut, går man ofte ut fra en reaksjonstid på rundt ett sekund. Det strider ikke mot 250 ms i denne testen: bak rattet må du først se en uventet fare, kjenne den igjen, bestemme deg for å bremse og flytte foten over på pedalen. Her venter du på ett kjent signal med fingeren klar.",
          },
        ],
      },
      {
        id: "trene",
        h2: "Kan man trene opp reaksjonsevnen?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Den som trener refleksene i et spill, blir raskere til alt.",
                fact: "Du blir raskere på oppgaven du øver på. Bevisene for at det smitter over på helt andre ferdigheter i hverdagen, er langt færre.",
              },
            ],
          },
          {
            t: "p",
            text: "Det pålitelige grunnlaget for en rask reaksjon er søvn, regelmessig mosjon og færre forstyrrelser. Liker du slike utfordringer, har Brainura spillet «Refleks» og 25 andre korte spill for hukommelse, konsentrasjon, hurtighet og logikk; vanskelighetsgraden tilpasser seg deg.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hva er en god reaksjonstid?",
        a: "I en nettlesertest som denne regnes et snitt under 250 ms som raskt, og mange ligger mellom 250 og 350 ms. Enheten din legger til sin egen forsinkelse, så tallet er mest nyttig for å sammenligne dine egne resultater på samme skjerm med samme mus.",
      },
      {
        q: "Hva er gjennomsnittlig reaksjonstid for et menneske?",
        a: "I laboratoriestudier med spesialutstyr ligger unge voksnes enkle visuelle reaksjon rundt 190–250 ms, og på lyd er den som regel litt raskere enn på lys. I nettlesertester blir verdien høyere på grunn av forsinkelsen i skjerm og inndata.",
      },
      {
        q: "Hvor raske er Formel 1-førere på en reaksjonstest?",
        a: "Førernes tider på startlys oppgis ofte til rundt eller under 200 ms, men de er målt med spesialutstyr og hos trente personer. Å sammenligne resultatet ditt i en nettlesertest, med forsinkelsen i mobil eller mus, med deres blir ikke rettferdig.",
      },
      {
        q: "Hvorfor er jeg tregere på mobilen?",
        a: "Berøringsskjermen og skjermen på en smarttelefon legger til forsinkelse mellom fargeskiftet og registreringen av trykket ditt. De laveste verdiene får du på en datamaskin med mus med ledning og en skjerm med høy oppdateringsfrekvens.",
      },
      {
        q: "Blir man tregere med alderen?",
        a: "I snitt ja. Store studier viser at den enkle reaksjonen gradvis blir tregere gjennom voksenlivet, tydeligere i høy alder, og at forskjellene mellom mennesker er store.",
      },
      {
        q: "Hva skjer hvis jeg klikker for tidlig?",
        a: "Forsøket teller ikke, og runden tas på nytt. Ventetiden før det grønne er tilfeldig (1,5 til 4,5 sekunder), så det lønner seg ikke å gjette.",
      },
      {
        q: "Hvorfor er en reaksjon under 0,1 sekund tjuvstart i friidrett?",
        a: "Etter friidrettens regler er en reaksjon på startskuddet raskere enn 0,100 s en tjuvstart: man går ut fra at en ekte reaksjon på lyd ikke kan være så rask, så løperen har startet før skuddet.",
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
      title: "Tren refleksene hver dag",
      body: "I Brainura finner du spillet «Refleks» og 25 andre korte spill for hukommelse, konsentrasjon og logikk. Fem minutter om dagen, uten reklame.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop-test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-test",
    name: "Stroop-test",
    blurb: "Velg blekkets farge, ikke ordet. Mål Stroop-effekten din.",
    title: "Stroop-test på nett: mål Stroop-effekten din",
    description:
      "Ta Stroop-testen på nett: velg blekkets farge, ikke ordet. Stroop-effekten din i millisekunder, og hvorfor lesingen står i veien.",
    h1: "Stroop-test på nett",
    lead:
      "Et fargeord står skrevet med farget blekk. Klikk på **blekkets farge**, ikke på det du leser. Det høres lett ut, helt til ord og farge sier hverandre imot.",
    sections: [
      {
        id: "slik-virker",
        h2: "Stroop-test: slik virker den med ord og farger",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "ord, ett om gangen" },
              { value: "4", label: "farger: rød, grønn, blå, gul" },
              { value: "½", label: "av ordene passer til fargen" },
            ],
          },
          {
            t: "p",
            text: "I halvparten av ordene passer betydning og farge sammen (**like**), i den andre halvparten ikke (**ulike**). Klikk på knappen med blekkets farge, eller trykk 1, 2, 3 eller 4 på tastaturet.",
          },
          {
            t: "table",
            caption: "Resultatet ditt",
            head: ["Verdi", "Betydning"],
            rows: [
              ["Like", "Snittid for ord som passer"],
              ["Ulike", "Snittid for ord som ikke passer"],
              ["**Stroop-effekten**", "Forskjellen: prisen for interferensen"],
              ["Nøyaktighet", "Andelen riktige svar; bare riktige svar teller med i tidene"],
            ],
          },
        ],
      },
      {
        id: "eksempel",
        h2: "Slik leser du resultatet: et eksempel",
        blocks: [
          {
            t: "table",
            caption: "Eksempel (oppdiktede tall)",
            head: ["Verdi", "Tall", "Betydning"],
            rows: [
              ["Like", "640 ms", "Raskt: ord og farge sier det samme"],
              ["Ulike", "780 ms", "Tregere: ordet står i veien"],
              ["**Stroop-effekten**", "140 ms", "780 − 640: prisen for interferensen"],
              ["Nøyaktighet", "96 %", "Nesten feilfritt: tidene kan sammenlignes"],
            ],
            note: "Et oppdiktet eksempel for å forklare. Dine egne verdier avhenger av enhet, tid på døgnet og tretthet: sammenlign bare dine egne forsøk.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testen måler ikke intelligens og stiller ingen diagnose. Den viser bare hvor mye den automatiske lesingen forstyrrer deg i akkurat denne oppgaven.",
          },
        ],
      },
      {
        id: "stroop-effekten",
        h2: "Hvorfor det er så vanskelig: Stroop-effekten",
        blocks: [
          {
            t: "p",
            text: "Den som leser godt, leser automatisk: du kan ikke se på et kjent ord uten å lese det. Å si en farge er derimot et bevisst steg. Når de to veiene fører til ulike svar, kolliderer det leste ordet med fargen du skal si, og det tar tid å løse konflikten. Akkurat slik føles det når ordet «RØD» står skrevet med blått blekk.",
          },
          {
            t: "table",
            head: ["Forklaring", "Idé"],
            rows: [
              ["**Behandlingshastighet**", "Ord behandles raskere enn farger og kommer fram først"],
              ["**Automatikk**", "Lesing krever mindre oppmerksomhet enn å si en farge og skjer av seg selv"],
              ["**Moderne modeller**", "Kombinerer begge ideene: den sterkere, mer øvde veien forstyrrer, helt til oppmerksomheten bremser den"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Det opprinnelige eksperimentet fra 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "ord per kort i Stroops eksperiment" },
              { value: "≈ 74 %", label: "mer tid ved konflikt enn ved fargede firkanter" },
              { value: "≈ 400", label: "studier om effekten i en oversikt fra 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop sammenlignet hvor raskt deltakerne sa blekkfargen på motstridende ord og fargen på vanlige firkanter. Å lese ordene høyt ble derimot nesten ikke påvirket av blekkfargen. Denne **asymmetrien** er kjernen i effekten: den automatiske prosessen forstyrrer den kontrollerte, ikke omvendt.",
          },
        ],
      },
      {
        id: "bruk",
        h2: "Hva brukes en Stroop-test til?",
        blocks: [
          {
            t: "p",
            text: "Stroop-oppgaven isolerer evnen til å bremse en sterk vane og er blitt standardmålet for **inhibisjon**, en av de viktigste eksekutive funksjonene ved siden av arbeidsminnet og kognitiv fleksibilitet. Varianter brukes i forskning på:",
          },
          { t: "ul", items: ["oppmerksomhet", "aldring", "tretthet", "tospråklighet"] },
          {
            t: "callout",
            kind: "warning",
            text: "Fagfolk bruker standardiserte versjoner av testen som en del av en bredere utredning. En test på nett vurderer ingenting, men er en konkret måte å kjenne på hvordan oppmerksomheten din fungerer.",
          },
        ],
      },
      {
        id: "varianter",
        h2: "Varianter av Stroop-oppgaven",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Oppgave"],
            rows: [
              ["**Emosjonell**", "Si fargen på følelsesladde ord; forsinkelser viser hva som trekker på oppmerksomheten"],
              ["**Numerisk**", "Velge det fysisk største sifferet når det høyere tallet er trykt mindre"],
              ["**Romlig**", "Reagere på retningen til en pil eller et ord som «VENSTRE» på feil side"],
              ["**Omvendt**", "Lese ordet og se bort fra fargen: mye lettere, samme asymmetri som i originalen"],
            ],
          },
        ],
      },
      {
        id: "bedre",
        h2: "Slik forbedrer du resultatet",
        blocks: [
          {
            t: "p",
            text: "Med øvelse pleier forskjellen mellom like og ulike ord å krympe. To knep hjelper mange:",
          },
          {
            t: "ul",
            items: [
              "**Gjør blikket mykt**, så du ser fargeflekken og ikke ordet.",
              "**Si fargen inni hodet** før ordet rekker å «trenge inn».",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hurtighet og nøyaktighet bytter mot hverandre, så se på begge. En liten effekt med mange feil er ikke det beste resultatet.",
          },
          {
            t: "p",
            text: "Prøv også [Schulte-tabellen](/kognitive-tester/schulte-tabell) for visuelt søk eller [reaksjonstesten](/kognitive-tester/reaksjonstest) for ren hurtighet. I appen Brainura er «Stroop-test» ett av 26 korte spill, med nivåer som tilpasser seg deg.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hva er Stroop-effekten?",
        a: "Forsinkelsen som oppstår når betydningen av et ord sier imot fargen ordet er skrevet med. Å si fargen på ordet «RØD» med blått blekk tar lengre tid og gir flere feil enn et ord som passer til fargen sin.",
      },
      {
        q: "Hva er en Stroop-test?",
        a: "En oppgave der du så raskt som mulig sier eller klikker på blekkfargen i fargeord og ser bort fra betydningen av ordene. Den måler særlig evnen til å holde tilbake en automatisk reaksjon (lesing) til fordel for den ønskede (å si fargen): inhibisjon, en av de eksekutive funksjonene.",
      },
      {
        q: "Hva er et godt resultat?",
        a: "Nesten alle blir tregere ved ulike ord, så en positiv forskjell er normalt. En liten forskjell med høy nøyaktighet betyr at du håndterer interferensen godt. Resultatene svinger en del fra forsøk til forsøk: sammenlign noen stykker på samme enhet.",
      },
      {
        q: "Hvem oppdaget Stroop-effekten?",
        a: "Den amerikanske psykologen John Ridley Stroop publiserte de klassiske eksperimentene i 1935, i avhandlingen sin. At det går tregere å si farger enn å lese ord, visste man fra før, men Stroop viste hvor mye motstridende ord bremser benevnelsen av farger.",
      },
      {
        q: "Finnes det en Stroop-test på norsk?",
        a: "Ja, denne: ordene, knappene og forklaringene er på norsk, og fargene er rød, grønn, blå og gul. Fordi både grønn og gul begynner på G, bruker tastaturet tallene 1 til 4 i stedet for forbokstaver.",
      },
      {
        q: "Kan jeg ta Stroop-testen hvis jeg er fargeblind?",
        a: "Du kan prøve, men hvis du har vanskelig for å skille noen av de fire fargene, måler resultatet fargesynet ditt og ikke Stroop-effekten. For sikkerhets skyld står fargenavnene på knappene.",
      },
      {
        q: "Er dette en medisinsk eller diagnostisk test?",
        a: "Nei. Fagfolk bruker standardiserte versjoner av Stroop-oppgaven som en del av en bredere utredning. Denne nettversjonen er for nysgjerrighetens og treningens skyld, og resultatet sier ingenting om helsen din.",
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
      title: "Spill Stroop-testen hver dag",
      body: "Spillet «Stroop-test» i Brainura blir vanskeligere i ditt tempo, og 25 andre korte spill for hukommelse, konsentrasjon og logikk venter. Uten reklame.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte-tabell ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabell",
    name: "Schulte-tabell",
    blurb: "Finn tallene fra 1 til 25 i rekkefølge. Den klassiske øvelsen for oppmerksomhet og visuelt søk.",
    title: "Schulte-tabell på nett: gratis øvelse for oppmerksomheten",
    description:
      "Schulte-tabell på nett: finn tallene i rekkefølge i rutenett fra 3×3 til 7×7, og mål tiden din. Forklaring, ukeplan og øvelser for det perifere synet.",
    h1: "Schulte-tabell på nett",
    lead:
      "Finn tallene fra 1 til 25 i rekkefølge, så raskt du kan: velg et rutenett, trykk på «Start», og trykk på tallene ett om gangen. Feil telles, men stopper ikke klokka.",
    sections: [
      {
        id: "hva-er",
        h2: "Hva er en Schulte-tabell?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "den klassiske tabellen, tallene 1 til 25" },
              { value: "3×3 – 7×7", label: "størrelsene på denne siden" },
              { value: "≈ 5 min", label: "om dagen er rikelig" },
            ],
          },
          {
            t: "p",
            text: "Et kvadrat med tilfeldig spredte tall: oppgaven er å finne dem i stigende rekkefølge. Tabellen er oppkalt etter den tyske psykiateren Walter Schulte og var opprinnelig tenkt for å observere oppmerksomheten: hvor raskt noen kommer i gang med oppgaven, om tempoet holder seg, og når trettheten setter inn.",
          },
          {
            t: "p",
            text: "I dag brukes tabellen mest til trening: på kurs i speed reading skal den lære øynene å fange opp mer på én gang, og mange bruker den rett og slett som en kort oppvarming av oppmerksomheten før jobb eller lekser.",
          },
        ],
      },
      {
        id: "steg-for-steg",
        h2: "Schulte-tabell steg for steg",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Velg rutenett", text: "Til å begynne med holder 3×3 eller 4×4; klassikeren er 5×5." },
              { title: "Trykk på «Start»", text: "Tallene vises, og tiden går." },
              { title: "Trykk i rekkefølge", text: "Først 1, så 2, 3 og så videre til det siste. Funne tall blekner." },
              { title: "Se resultatet", text: "Ved det siste tallet stopper klokka, og du ser tid og feil." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Blikket i midten",
            text: "I rutenett med partallsside (4×4, 6×6) markerer en liten rød prikk midten, i oddetallsrutenett er det midtruten. Hold blikket der, og finn neste tall med det perifere synet i stedet for å gå gjennom rutene én for én.",
          },
        ],
      },
      {
        id: "ukeplan",
        h2: "Slik trener du: en enkel ukeplan",
        blocks: [
          {
            t: "table",
            head: ["Dag", "Hva du gjør", "Hvorfor"],
            rows: [
              ["1–2", "To–tre tabeller 4×4 uten hast", "Finn rytmen: midte, blikk, rekkefølge"],
              ["3–4", "Tre tabeller 5×5", "Det klassiske formatet, din første rekord"],
              ["5", "Én 5×5 og én 6×6", "Sjekk at framgangen ikke er tilfeldig"],
              ["6–7", "Tre til fem tabeller 5×5 når det passer deg", "Sammenligne morgen og kveld"],
            ],
            note: "Et eksempel, ikke en regel: regelmessighet betyr mer enn antallet tabeller.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Typiske feil",
            text: "Å jage tid på bekostning av nøyaktighet, å feste blikket på hvert tall i stedet for å bruke det perifere synet, og å fortsette når trettheten allerede trekker resultatet ned.",
          },
        ],
      },
      {
        id: "perifert-syn",
        h2: "Perifert syn: øvelser for å bli raskere",
        blocks: [
          {
            t: "ul",
            items: [
              "**Slapp av i blikket.** Å hoppe fra rute til rute er tregt; et mykt blikk mot midten hjelper deg å fange opp tall i kantene.",
              "**Se over hele tabellen først.** La blikket gli over alle rutene før du leter etter 1: noen plasseringer blir hengende ved av seg selv.",
              "**Hold et jevnt tempo.** Hast gir feil og leting etter tall du allerede har trykket på. Nøyaktighet først, hurtigheten kommer av seg selv.",
              "**Gå opp i størrelse når det blir lett.** Glir 5×5, så prøv 6×6 og 7×7.",
              "**Stopp mens du fortsatt blir bedre.** Tre til fem tabeller holder; begynner tiden å øke igjen, er det signalet ditt til å stoppe.",
            ],
          },
          {
            t: "p",
            text: "Trener du for å lese raskere, så les også hva forskningen sier om [hurtiglesing](/artikler/hurtiglesing): det perifere synet har grenser som trening ikke flytter.",
          },
        ],
      },
      {
        id: "rod-svart",
        h2: "Gorbovs rød-svarte tabell og andre varianter",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Slik virker den", "Hva den tilfører"],
            rows: [
              ["**Bokstaver**", "Alfabetet i stedet for tall", "En ny rekkefølge å søke i"],
              ["**Baklengs**", "Fra 25 til 1", "Bryter vanen med å telle framover"],
              ["**Rød-svart tabell** (Gorbov-Schulte)", "Tall i to farger: svarte stigende, røde synkende, annenhver gang", "Skifte oppmerksomheten mellom to oppgaver"],
            ],
          },
          {
            t: "p",
            text: "Gorbovs rød-svarte tabell regnes som mye vanskeligere enn en vanlig Schulte-tabell: du holder to tellinger på én gang, og det er i seg selv en øvelse i fleksibel oppmerksomhet. Variantene gir mening når den klassiske versjonen har blitt lett.",
          },
        ],
      },
      {
        id: "fordeler",
        h2: "Hva øvelsen gir, og hva den ikke gir",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Gir",
              items: ["Stadig raskere søk etter tall i tabellen", "En kort, ærlig oppvarming av oppmerksomheten", "En måte å se hvordan søvn og tretthet påvirker konsentrasjonen din"],
            },
            bad: {
              title: "Gir ikke (ifølge dagens data)",
              items: ["Mye raskere lesing med samme forståelse", "Bedre oppmerksomhet i hverdagen, utenfor tabellen"],
            },
          },
          {
            t: "p",
            text: "En oversikt over leseforskningen viser at øyeøvelser ikke får deg til å lese mye raskere uten å miste forståelse. Og en oversikt over forskningen på hjernetrening fant at framgangen særlig blir værende i oppgaven du har øvd på. Se altså på en Schulte-tabell som trening av oppmerksomheten, ikke som en snarvei til å lese raskere.",
          },
          {
            t: "cta",
            href: "/kognitive-tester/stroop-test",
            title: "Enda en øvelse for oppmerksomheten",
            text: "Stroop-testen: velg blekkets farge, ikke ordet, og kjenn hvordan automatisk lesing står i veien.",
            button: "Til testen",
          },
          {
            t: "p",
            text: "Ren hurtighet måler du med [reaksjonstesten](/kognitive-tester/reaksjonstest).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hva er en Schulte-tabell?",
        a: "En kvadratisk tabell (klassisk 5×5) med tallene 1 til 25 i tilfeldig rekkefølge. Du skal finne og peke på dem i stigende rekkefølge så raskt som mulig. Tabellen brukes til å trene oppmerksomhet, visuelt søk og perifert syn.",
      },
      {
        q: "Hva trener man med en Schulte-tabell?",
        a: "Særlig visuelt søk og stabil oppmerksomhet: du lærer å finne riktig tall raskt blant lignende. Det sies ofte at tabellen utvider synsfeltet, men overbevisende belegg for det mangler. Mer ærlig er det å snakke om trening til akkurat denne oppgaven.",
      },
      {
        q: "Hva er en god tid for en tabell på 5×5?",
        a: "For nettversjoner finnes det ingen felles norm: tiden avhenger av enheten, størrelsen på rutenettet og måten du trykker på. I de første øktene blir resultatet som regel raskt bedre, så se på din egen rekord i stedet for andres.",
      },
      {
        q: "Hvor mye bør man trene om dagen?",
        a: "Noen tabeller, rundt 5 minutter om dagen, holder. Korte, regelmessige økter virker bedre enn én lang, og når trettheten kommer, slutter tiden å bli bedre.",
      },
      {
        q: "Hjelper en Schulte-tabell med speed reading?",
        a: "På kurs i speed reading brukes den for at øynene skal fange opp mer på én gang. Leseforskere er skeptiske: tabellen alene gjør ikke lesingen raskere med samme forståelse. Det er trening av oppmerksomheten, ikke en snarvei til rask lesing.",
      },
      {
        q: "Skal man flytte øynene eller holde blikket i midten?",
        a: "Det klassiske rådet er å holde blikket nær midten og finne tallene med det perifere synet. Begynn med fritt søk, og prøv det faste blikket i midten når du blir raskere.",
      },
      {
        q: "Hva er en rød-svart tabell?",
        a: "En vanskeligere variant (Gorbov-Schulte-tabell) med tall i to farger. Du peker annenhver gang på de svarte tallene i stigende og de røde i synkende rekkefølge og skifter altså hele tiden mellom to oppgaver.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-tabeller hver dag, i lomma",
      body: "Spillet «Schulte-tabeller» i Brainura vokser med deg nivå for nivå, sammen med 25 andre korte spill for hukommelse, konsentrasjon og logikk. Uten reklame.",
    },
    updated: U,
  },
];
