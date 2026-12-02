// Testpagina's in het Nederlands (nl.brainura.app, 02.12.2026, besluit van de eigenaar: dezelfde set pagina's als
// en/…/pl). Kernen — docs/growth/seo/pages/tests/<key>.nl.md, status — STATUS_nl.md (app-repository).
// Zoekvolumes: Google Keyword Planner, Nederland, 01.12.2026 (semantics_nl.md).
// Principe: boven de vouw de tool en één zin over wat je doet; daaronder lagen met meer diepgang.
// Feiten en bronnen zoals EN/FR. Aanspreekvorm ‘je’ (zoals in de app), aanhalingstekens ‘…’.

import type { TestPageContent } from "./index";

const U = "2026-12-02";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

/** Nederlandse adressen (voor links in de tekst). */
const P = {
  stroop: "/cognitieve-tests/stroop-test",
};

export const NL_TESTS: TestPageContent[] = [
  // ───────────────────────── Schulte-tabel ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabel",
    name: "Schulte-tabel",
    blurb: "Vind de getallen van 1 tot 25 op volgorde. De klassieke oefening voor aandacht en visueel zoeken.",
    title: "Schulte-tabel online: gratis aandachtsoefening",
    description:
      "Schulte-tabel online: vind de getallen op volgorde in een raster van 3×3 tot 7×7 en meet je tijd. Uitleg, weekplan en oefeningen voor perifeer zicht.",
    h1: "Schulte-tabel online",
    lead:
      "Vind de getallen van 1 tot 25 op volgorde, zo snel als je kunt: kies een raster, druk op ‘Start’ en tik de getallen een voor een aan. Fouten worden geteld, maar houden de klok niet tegen.",
    sections: [
      {
        id: "wat-is-het",
        h2: "Wat is een Schulte-tabel?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "de klassieke tabel, getallen 1 tot 25" },
              { value: "3×3 – 7×7", label: "de formaten op deze pagina" },
              { value: "≈ 5 min", label: "per dag is ruim voldoende" },
            ],
          },
          {
            t: "p",
            text: "Een vierkant met willekeurig verspreide getallen: de opdracht is ze in oplopende volgorde te vinden. De tabel is vernoemd naar de Duitse psychiater Walter Schulte en was oorspronkelijk bedoeld om aandacht te observeren: hoe snel iemand in de taak komt, of het tempo gelijk blijft en wanneer de vermoeidheid toeslaat.",
          },
          {
            t: "p",
            text: "Tegenwoordig wordt de tabel vooral gebruikt om te trainen: in snellees-cursussen moet hij de ogen leren meer in één blik te vangen, en veel mensen gebruiken hem gewoon als korte opwarmer voor de aandacht voor werk of studie.",
          },
        ],
      },
      {
        id: "uitleg",
        h2: "Schulte-tabel: zo werkt het, stap voor stap",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kies het raster", text: "Om te beginnen zijn 3×3 of 4×4 prima; de klassieker is 5×5." },
              { title: "Druk op ‘Start’", text: "De getallen verschijnen en de tijd loopt." },
              { title: "Tik op volgorde", text: "Eerst 1, dan 2, 3 en zo verder tot het laatste. Gevonden getallen vervagen." },
              { title: "Bekijk je resultaat", text: "Bij het laatste getal stopt de klok en zie je tijd en fouten." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Blik in het midden",
            text: "In rasters met een even zijde (4×4, 6×6) markeert een kleine rode stip het midden, in oneven rasters is het het middelste vakje. Houd je blik daar en zoek het volgende getal met je perifere zicht, in plaats van alle vakjes één voor één af te gaan.",
          },
        ],
      },
      {
        id: "weekplan",
        h2: "Zo oefen je: een eenvoudig weekplan",
        blocks: [
          {
            t: "table",
            head: ["Dag", "Wat je doet", "Waarom"],
            rows: [
              ["1–2", "Twee of drie tabellen van 4×4, zonder haast", "Het ritme vinden: midden, blik, volgorde"],
              ["3–4", "Drie tabellen van 5×5", "Het klassieke formaat, je eerste record"],
              ["5", "Eén van 5×5 en één van 6×6", "Checken of de vooruitgang geen toeval is"],
              ["6–7", "Drie tot vijf tabellen van 5×5 op een moment naar keuze", "Ochtend en avond vergelijken"],
            ],
            note: "Een voorbeeld, geen regel: regelmaat is belangrijker dan het aantal tabellen.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Veelgemaakte fouten",
            text: "Op tijd jagen ten koste van precisie, elk getal fixeren in plaats van je perifere zicht te gebruiken, en doorgaan terwijl vermoeidheid je resultaat al omlaag haalt.",
          },
        ],
      },
      {
        id: "perifeer-zicht",
        h2: "Perifeer zicht: oefeningen om sneller te worden",
        blocks: [
          {
            t: "ul",
            items: [
              "**Ontspan je blik.** Van vakje naar vakje springen is traag; een zachte blik op het midden helpt getallen aan de randen op te merken.",
              "**Overzie eerst de hele tabel.** Laat je ogen over alle vakjes gaan voor je de 1 zoekt: een deel van de posities blijft vanzelf hangen.",
              "**Houd een gelijk tempo.** Haast geeft fouten en zoeken naar getallen die je al hebt aangetikt. Eerst precisie, de snelheid komt vanzelf.",
              "**Ga naar een groter raster als het makkelijk wordt.** Gaat 5×5 soepel, probeer dan 6×6 en 7×7.",
              "**Stop terwijl je nog vooruitgaat.** Drie tot vijf tabellen zijn genoeg; loopt de tijd weer op, dan is dat je teken om te stoppen.",
            ],
          },
          {
            t: "p",
            text: "Oefen je voor [snellezen](/artikelen/snellezen), lees dan ook wat het onderzoek erover zegt: perifeer zicht heeft grenzen die oefening niet verlegt.",
          },
        ],
      },
      {
        id: "rood-zwart",
        h2: "De rood-zwarte tabel van Gorbov en andere varianten",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Hoe hij werkt", "Wat hij toevoegt"],
            rows: [
              ["**Letters**", "Het alfabet in plaats van getallen", "Een nieuwe volgorde om te zoeken"],
              ["**Achteruit**", "Van 25 naar 1", "Doorbreekt de gewoonte om vooruit te tellen"],
              ["**Rood-zwarte tabel** (Gorbov-Schulte)", "Getallen in twee kleuren: zwart oplopend, rood aflopend, om en om", "Je aandacht wisselen tussen twee taken"],
            ],
          },
          {
            t: "p",
            text: "De rood-zwarte tabel van Gorbov geldt als veel moeilijker dan de gewone: je houdt twee tellingen tegelijk vast, en dat is al een oefening in flexibele aandacht. Deze varianten hebben zin zodra de klassieke versie makkelijk is geworden.",
          },
        ],
      },
      {
        id: "voordelen",
        h2: "Wat deze oefening oplevert, en wat niet",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Levert op",
              items: ["Steeds sneller getallen vinden in de tabel", "Een korte, eerlijke opwarmer voor de aandacht", "Een manier om te zien hoe slaap en vermoeidheid je concentratie beïnvloeden"],
            },
            bad: {
              title: "Levert niet op (volgens de huidige data)",
              items: ["Veel sneller lezen met hetzelfde begrip", "Betere aandacht in het dagelijks leven, buiten de tabel"],
            },
          },
          {
            t: "p",
            text: "Een overzicht van onderzoek naar lezen laat zien dat oogoefeningen je niet veel sneller laten lezen zonder begrip te verliezen. En een overzicht van onderzoek naar breintraining vond dat de vooruitgang vooral in de geoefende taak blijft. Zie de tabel dus als aandachtstraining, niet als shortcut naar snellezen.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Nog een aandachtsoefening",
            text: "De Stroop-test: kies de kleur van de inkt, niet het woord, en merk hoe automatisch lezen in de weg zit.",
            button: "Naar de test",
          },
          {
            t: "p",
            text: "Pure snelheid meet je met de [reactiesnelheid test](/cognitieve-tests/reactiesnelheid-test).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is een Schulte-tabel?",
        a: "Een vierkante tabel (klassiek 5×5) met de getallen 1 tot 25 in willekeurige volgorde. Je moet ze zo snel mogelijk in oplopende volgorde vinden en aanwijzen. De tabel wordt gebruikt om aandacht, visueel zoeken en perifeer zicht te trainen.",
      },
      {
        q: "Wat train je met een Schulte-tabel?",
        a: "Vooral visueel zoeken en stabiele aandacht: je leert snel het juiste getal te vinden tussen vergelijkbare getallen. Vaak wordt gezegd dat de tabel je gezichtsveld verbreedt, maar overtuigend bewijs daarvoor is er niet. Eerlijker is het om van training voor precies deze taak te spreken.",
      },
      {
        q: "Wat is een goede tijd voor een tabel van 5×5?",
        a: "Voor online versies is er geen gemeenschappelijke norm: de tijd hangt af van je apparaat, het formaat van het raster en hoe je tikt. In de eerste trainingen gaat het resultaat meestal snel vooruit, dus kijk naar je eigen record in plaats van naar dat van anderen.",
      },
      {
        q: "Hoeveel moet je per dag oefenen?",
        a: "Een paar tabellen, zo'n 5 minuten per dag, is genoeg. Korte, regelmatige sessies werken beter dan één lange, en als de vermoeidheid toeslaat, stopt de tijd met verbeteren.",
      },
      {
        q: "Helpt een Schulte-tabel om sneller te lezen?",
        a: "In snellees-cursussen wordt hij gebruikt om de ogen meer in één blik te laten vangen. Onderzoekers van lezen zijn sceptisch: de tabel alleen maakt lezen met hetzelfde begrip niet sneller. Het is aandachtstraining, geen shortcut naar snel lezen.",
      },
      {
        q: "Waar kijk je: ogen bewegen of de blik in het midden houden?",
        a: "Het klassieke advies is je blik dicht bij het midden te houden en de getallen met je perifere zicht te zoeken. Begin met vrij zoeken en probeer de vaste blik in het midden zodra je sneller wordt.",
      },
      {
        q: "Wat is een rood-zwarte tabel?",
        a: "Een moeilijkere variant (Gorbov-Schulte-tabel) met getallen in twee kleuren. Je wijst om en om de zwarte getallen oplopend en de rode aflopend aan, en wisselt dus steeds tussen twee taken.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-tabellen elke dag, in je broekzak",
      body: "Het spel ‘Schulte-tabellen’ in Brainura groeit level na level met je mee, samen met 25 andere korte spelletjes voor geheugen, aandacht en logica. Zonder advertenties.",
    },
    updated: U,
  },

  // ───────────────────────── Reactiesnelheid test ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reactiesnelheid-test",
    name: "Reactietest",
    blurb: "Tik zodra het vlak groen wordt. Vijf pogingen, je gemiddelde in milliseconden.",
    title: "Reactiesnelheid test: meet je reactietijd online",
    description:
      "Gratis reactietijd test online: klik zodra het vlak groen wordt en meet je reactiesnelheid in ms. Wat een normale reactietijd is en wat hem beïnvloedt.",
    h1: "Reactiesnelheid test online",
    lead:
      "Wacht tot het vlak groen wordt en klik dan zo snel mogelijk (of tik op het scherm, of druk op de spatiebalk). Na vijf pogingen geeft deze reactiesnelheid test je gemiddelde reactietijd in milliseconden. Gratis, zonder registratie.",
    sections: [
      {
        id: "hoe-het-werkt",
        h2: "Reactiesnelheid test: zo werkt de reactietijd test",
        blocks: [
          { t: "p", text: "Dit is een test van **eenvoudige reactie**: één signaal, één antwoord." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Klik op het vlak: het wordt rood." },
              { title: "Wacht", text: "Tussen 1,5 en 4,5 seconden: het moment raden lukt niet." },
              { title: "Klik op groen", text: "De tijd start zodra het vlak groen wordt en stopt bij je klik, tik of toets." },
              { title: "Vijf keer", text: "Je ziet elke tijd, de snelste en de traagste poging en het gemiddelde." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kijk voor een eerlijke reactietest naar het **gemiddelde**, niet naar losse klikken: één geluksklik zegt niets, vijf pogingen op rij vlakken het toeval uit. Je beste gemiddelde wordt in deze browser bewaard.",
          },
        ],
      },
      {
        id: "normaal",
        h2: "Reactietijd van de mens: wat is normaal?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "op licht, in het lab" },
              { value: "≈ 160 ms", label: "op geluid, in het lab" },
              { value: "250–350 ms", label: "typisch in browsertests" },
            ],
          },
          {
            t: "p",
            text: "De reactietijd van de mens wordt al meer dan 150 jaar gemeten. Overzichten van labonderzoek geven voor studenten ongeveer 190 ms op licht en 160 ms op geluid, gemeten met apparatuur die bijna geen vertraging toevoegt.",
          },
          {
            t: "p",
            text: "Een online test laat altijd meer zien. Een scherm van 60 Hz tekent maar elke 16,7 ms een nieuw beeld, de browser heeft even nodig om het groen te tonen, en muis, toetsenbord en vooral een touchscreen voegen hun eigen vertraging toe. Bij dezelfde persoon kan het verschil tussen twee apparaten 30 tot 60 ms zijn.",
          },
          {
            t: "table",
            head: ["Gemiddelde in deze test", "Wat het meestal betekent"],
            rows: [
              ["Onder 200 ms", "Heel snel, of heel snelle hardware (bedrade muis, scherm met hoge verversingssnelheid)"],
              ["200–250 ms", "Snelle reactie"],
              ["250–350 ms", "De gangbare marge voor browsertests"],
              ["Boven 350 ms", "Trager dan gewoonlijk: vaak de telefoon, vermoeidheid of afleiding"],
            ],
            note: "Een richtpunt, geen norm. De test vervangt geen medisch onderzoek: het resultaat zegt niets over je gezondheid.",
          },
        ],
      },
      {
        id: "licht-geluid",
        h2: "Licht of geluid: waarop reageren we sneller?",
        blocks: [
          {
            t: "p",
            text: "Op geluid reageren we sneller dan op licht: in het lab ongeveer 160 ms tegen 190 ms. Een test met een geluidssignaal geeft dus altijd betere getallen dan een visuele, en uitslagen van verschillende tests zijn niet direct te vergelijken.",
          },
          {
            t: "p",
            text: "Hier is het signaal visueel: het vlak verandert van kleur. Dus tellen ook het scherm, de afstand waarop je kijkt en het licht in de kamer mee.",
          },
        ],
      },
      {
        id: "factoren",
        h2: "Wat je reactietijd beïnvloedt",
        blocks: [
          {
            t: "table",
            head: ["Factor", "Effect"],
            rows: [
              ["**Slaap**", "Slaapgebrek vertraagt je reactie betrouwbaar, maakt hem ongelijkmatiger en veroorzaakt gaten in de aandacht."],
              ["**Leeftijd**", "Een analyse van duizenden volwassenen in het Verenigd Koninkrijk liet zien dat de eenvoudige reactie met de leeftijd geleidelijk trager wordt en dat de verschillen tussen mensen groter worden."],
              ["**Aandacht**", "Afdwalende gedachten, een trillende telefoon of een lange reeks kosten milliseconden."],
              ["**Opwarmen**", "De eerste pogingen van een reeks zijn meestal de traagste."],
              ["**Apparaat**", "Verversingssnelheid van het scherm, invoervertraging en belasting van de browser."],
            ],
          },
        ],
      },
      {
        id: "eenvoudig-keuze",
        h2: "Eenvoudige reactie en keuzereactie",
        blocks: [
          {
            t: "table",
            head: ["Taak", "Wat het brein moet doen", "Voorbeeld"],
            rows: [
              ["**Eenvoudig**", "Een signaal opmerken en één antwoord geven", "Deze test"],
              ["**Keuze**", "Eén uit meerdere antwoorden kiezen: de beslistijd groeit met het aantal opties (wet van Hick, 1952)", "Een andere toets voor elke kleur"],
              ["**Met interferentie**", "Daarnaast een automatische, foute reactie afremmen", "[Stroop-test](/cognitieve-tests/stroop-test)"],
            ],
          },
        ],
      },
      {
        id: "eerlijk-resultaat",
        h2: "Reactietest: zo krijg je een eerlijk resultaat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Zet je klaar", text: "Leg je vinger op de muisknop, het touchpad of de spatiebalk." },
              { title: "Ontlast de computer", text: "Sluit zware tabbladen en zet de energiebesparing van je laptop uit." },
              { title: "Warm op", text: "Doe één proefreeks en tel pas de twee of drie volgende." },
              { title: "Vergelijk eerlijk", text: "Alleen met je eigen eerdere resultaten, op hetzelfde apparaat." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "En de reactietijd in het verkeer?",
            text: "Bij het berekenen van de stopafstand wordt vaak uitgegaan van een reactietijd van ongeveer een seconde. Dat is geen tegenspraak met de 250 ms in deze test: achter het stuur moet je een onverwacht gevaar eerst zien, herkennen, besluiten te remmen en je voet naar het pedaal brengen. Hier wacht je op één bekend signaal, met je vinger al klaar.",
          },
        ],
      },
      {
        id: "trainen",
        h2: "Kun je je reactievermogen trainen?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Wie zijn reflexen in een spel traint, wordt overal sneller.",
                fact: "Je wordt sneller in de taak die je oefent. Bewijs dat dat overslaat naar heel andere dagelijkse vaardigheden is veel schaarser.",
              },
            ],
          },
          {
            t: "p",
            text: "De betrouwbare basis voor een snelle reactie is slaap, regelmatig bewegen en minder afleiding. Hou je van dit soort uitdagingen, dan heeft Brainura het spel ‘Reflex’ en 25 andere korte spelletjes voor geheugen, aandacht, snelheid en logica; de moeilijkheid past zich aan jou aan.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is een goede reactietijd?",
        a: "In een browsertest zoals deze geldt een gemiddelde onder de 250 ms als snel, en veel mensen zitten tussen 250 en 350 ms. Je apparaat voegt eigen vertraging toe, dus het getal is vooral nuttig om je eigen resultaten op hetzelfde scherm met dezelfde muis te vergelijken.",
      },
      {
        q: "Wat is het gemiddelde reactievermogen van een mens?",
        a: "In labonderzoek met speciale apparatuur ligt de eenvoudige visuele reactie van jonge volwassenen rond 190–250 ms, en op geluid is die meestal iets sneller dan op licht. In browsertests ligt de waarde hoger door de vertraging van scherm en invoer.",
      },
      {
        q: "Waarom is mijn reactie op de telefoon trager?",
        a: "Het touchscreen en het display van een smartphone voegen vertraging toe tussen de kleurwissel en het registreren van je tik. De laagste waarden haal je op een computer met een bedrade muis en een monitor met een hoge verversingssnelheid.",
      },
      {
        q: "Word je met de leeftijd trager?",
        a: "Gemiddeld wel. Grote studies laten zien dat de eenvoudige reactie in de loop van het volwassen leven geleidelijk trager wordt, duidelijker op hogere leeftijd, en dat de verschillen tussen mensen groot zijn.",
      },
      {
        q: "Hoe kan ik mijn reactievermogen testen en verbeteren?",
        a: "Testen kan hier, met vijf pogingen. Je resultaat op een bepaalde test gaat meestal vooruit met oefening, goede slaap en een korte warming-up. Of het oefenen van één taak helpt bij heel andere dagelijkse dingen, is veel minder duidelijk: zie het als een leuke vaardigheid, niet als wondermiddel.",
      },
      {
        q: "Wat gebeurt er als ik te vroeg klik?",
        a: "De poging telt niet en de ronde wordt herhaald. De wachttijd voor het groen is willekeurig (1,5 tot 4,5 seconden), dus gokken loont niet.",
      },
      {
        q: "Waarom is een reactie onder 0,1 seconde in de atletiek een valse start?",
        a: "Volgens de atletiekregels is een reactie op het startschot sneller dan 0,100 s een valse start: men gaat ervan uit dat een echte reactie op geluid niet zo snel kan zijn, dus is de atleet voor het schot vertrokken.",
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
      title: "Train je reflexen elke dag",
      body: "In Brainura vind je het spel ‘Reflex’ en 25 andere korte spelletjes voor geheugen, aandacht en logica. Vijf minuten per dag, zonder advertenties.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop-test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-test",
    name: "Stroop-test",
    blurb: "Kies de kleur van de inkt, niet het woord. Meet je Stroop-effect.",
    title: "Stroop-test online: meet je Stroop-effect",
    description:
      "Doe de Stroop-test online: kies de kleur van de inkt, niet het woord. Je Stroop-effect in milliseconden, en waarom lezen je in de weg zit.",
    h1: "Stroop-test online",
    lead:
      "Een kleurwoord staat in gekleurde inkt. Klik op de **kleur van de inkt**, niet op wat je leest. Klinkt makkelijk, tot woord en kleur elkaar tegenspreken.",
    sections: [
      {
        id: "hoe-het-werkt",
        h2: "Zo werkt de Stroop-test: woorden en kleuren",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "woorden, een voor een" },
              { value: "4", label: "kleuren: rood, groen, blauw, geel" },
              { value: "½", label: "van de woorden past bij de kleur" },
            ],
          },
          {
            t: "p",
            text: "Bij de helft van de woorden komen betekenis en kleur overeen (**congruent**), bij de andere helft niet (**incongruent**). Klik op de knop met de inktkleur of druk op 1, 2, 3 of 4 op je toetsenbord.",
          },
          {
            t: "table",
            caption: "Je resultaat",
            head: ["Waarde", "Betekenis"],
            rows: [
              ["Congruent", "Gemiddelde tijd bij passende woorden"],
              ["Incongruent", "Gemiddelde tijd bij niet-passende woorden"],
              ["**Stroop-effect**", "Het verschil: de prijs van de interferentie"],
              ["Nauwkeurigheid", "Aandeel goede antwoorden; alleen goede antwoorden tellen voor de tijden"],
            ],
          },
        ],
      },
      {
        id: "voorbeeld",
        h2: "Zo lees je je resultaat: een voorbeeld",
        blocks: [
          {
            t: "table",
            caption: "Voorbeeld (verzonnen getallen)",
            head: ["Waarde", "Getal", "Betekenis"],
            rows: [
              ["Congruent", "640 ms", "Snel: woord en kleur zeggen hetzelfde"],
              ["Incongruent", "780 ms", "Trager: het woord zit in de weg"],
              ["**Stroop-effect**", "140 ms", "780 − 640: de prijs van de interferentie"],
              ["Nauwkeurigheid", "96%", "Bijna foutloos: de tijden zijn te vergelijken"],
            ],
            note: "Een verzonnen voorbeeld ter uitleg. Je eigen waarden hangen af van apparaat, tijdstip en vermoeidheid: vergelijk alleen je eigen pogingen.",
          },
          {
            t: "callout",
            kind: "note",
            text: "De test meet geen intelligentie en stelt geen diagnose. Hij laat alleen zien hoeveel automatisch lezen je bij deze taak hindert.",
          },
        ],
      },
      {
        id: "stroop-effect",
        h2: "Waarom het zo lastig is: het Stroop-effect",
        blocks: [
          {
            t: "p",
            text: "Wie goed kan lezen, leest automatisch: je kunt niet naar een bekend woord kijken zonder het te lezen. Een kleur benoemen is juist een bewuste stap. Als beide routes naar verschillende antwoorden leiden, vecht het gelezen woord met de kleur die je moet noemen, en dat conflict oplossen kost tijd.",
          },
          {
            t: "table",
            head: ["Verklaring", "Idee"],
            rows: [
              ["**Verwerkingssnelheid**", "Woorden worden sneller verwerkt dan kleuren en komen eerst binnen"],
              ["**Automatisme**", "Lezen vraagt minder aandacht dan een kleur benoemen en gebeurt vanzelf"],
              ["**Moderne modellen**", "Combineren beide ideeën: de sterkere, beter geoefende route stoort tot de aandacht haar afremt"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Het oorspronkelijke experiment uit 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "woorden per kaart in Stroops experiment" },
              { value: "≈ 74%", label: "meer tijd om kleuren te noemen bij conflict dan bij gekleurde vierkantjes" },
              { value: "≈ 400", label: "studies naar het effect in een overzicht uit 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop vergeleek hoe snel deelnemers de inktkleur van tegenstrijdige woorden noemden en de kleur van gewone vierkantjes. Hardop de woorden voorlezen hing daarentegen nauwelijks af van de inktkleur. Die **asymmetrie** is de kern van het effect: het automatische proces stoort het gecontroleerde, niet andersom.",
          },
        ],
      },
      {
        id: "waarvoor",
        h2: "Waarvoor wordt de Stroop-taak gebruikt?",
        blocks: [
          {
            t: "p",
            text: "De Stroop-taak isoleert het vermogen om een sterke gewoonte af te remmen en is de standaardmaat geworden voor **inhibitie**, een van de belangrijkste executieve functies naast het werkgeheugen en cognitieve flexibiliteit. Varianten worden gebruikt in onderzoek naar:",
          },
          { t: "ul", items: ["aandacht", "veroudering", "vermoeidheid", "tweetaligheid"] },
          {
            t: "callout",
            kind: "warning",
            text: "Professionals gebruiken gestandaardiseerde versies van de test binnen een breder onderzoek. Een online test beoordeelt niets, maar is wel een concrete manier om te voelen hoe je aandacht werkt.",
          },
        ],
      },
      {
        id: "varianten",
        h2: "Varianten van de Stroop-taak",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Taak"],
            rows: [
              ["**Emotioneel**", "De kleur noemen van emotioneel geladen woorden; vertragingen laten zien wat de aandacht trekt"],
              ["**Numeriek**", "Het fysiek grootste cijfer kiezen als het hoogste getal kleiner is gedrukt"],
              ["**Ruimtelijk**", "Reageren op de richting van een pijl of op een woord als ‘LINKS’ aan de verkeerde kant"],
              ["**Omgekeerd**", "Het woord lezen en de kleur negeren: veel makkelijker, het is dezelfde asymmetrie als in het origineel"],
            ],
          },
        ],
      },
      {
        id: "beter-resultaat",
        h2: "Zo verbeter je je resultaat",
        blocks: [
          {
            t: "p",
            text: "Met oefening wordt het verschil tussen congruente en incongruente woorden meestal kleiner. Twee trucs helpen veel mensen:",
          },
          {
            t: "ul",
            items: [
              "**Je blik verzachten**, zodat je de kleurvlek ziet en niet het woord.",
              "**De kleur in gedachten zeggen** voor het woord tot je bewustzijn ‘doordringt’.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Snelheid en nauwkeurigheid ruilen met elkaar, dus kijk naar allebei. Een klein effect met veel fouten is niet het beste resultaat.",
          },
          {
            t: "p",
            text: "Probeer ook de [Schulte-tabel](/cognitieve-tests/schulte-tabel) voor visueel zoeken of de [reactiesnelheid test](/cognitieve-tests/reactiesnelheid-test) voor pure snelheid. In de Brainura-app is de ‘Stroop-test’ een van de 26 korte spelletjes, met levels die zich aan jou aanpassen.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is het Stroop-effect?",
        a: "De vertraging die ontstaat als de betekenis van een woord tegenstrijdig is met de kleur waarin het geschreven is. De kleur noemen van het woord ‘ROOD’ in blauwe inkt duurt langer en gaat vaker fout dan bij een woord dat bij zijn kleur past.",
      },
      {
        q: "Wat is een Stroop-test?",
        a: "Een taak waarin je zo snel mogelijk de inktkleur van kleurwoorden noemt of aanklikt, terwijl je de betekenis van het woord negeert. Hij meet vooral het vermogen om een automatische reactie (lezen) in te houden ten gunste van de gevraagde (kleur noemen): inhibitie, een van de executieve functies.",
      },
      {
        q: "Wat is een goed resultaat?",
        a: "Bijna iedereen is trager bij incongruente woorden, dus een positief verschil is normaal. Een klein verschil met een hoge nauwkeurigheid betekent dat je goed met interferentie omgaat. De resultaten schommelen flink tussen pogingen: vergelijk er een paar op hetzelfde apparaat.",
      },
      {
        q: "Wie heeft het Stroop-effect ontdekt?",
        a: "De Amerikaanse psycholoog John Ridley Stroop publiceerde de klassieke experimenten in 1935, in zijn proefschrift. Al eerder was bekend dat kleuren noemen langzamer gaat dan woorden lezen, maar Stroop liet zien hoe sterk tegenstrijdige woorden het noemen van de kleur vertragen.",
      },
      {
        q: "Kan ik de Stroop-test doen als ik kleurenblind ben?",
        a: "Je kunt het proberen, maar als je sommige van de vier kleuren moeilijk uit elkaar houdt, meet het resultaat je kleurenzicht en niet het Stroop-effect. Om te helpen staan de kleurnamen op de knoppen.",
      },
      {
        q: "Is dit een medische of diagnostische test?",
        a: "Nee. Professionals gebruiken gestandaardiseerde versies van de Stroop-taak binnen een breder onderzoek. Deze online versie is voor nieuwsgierigheid en training, en het resultaat zegt niets over je gezondheid.",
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
      title: "Speel de Stroop-test elke dag",
      body: "Het spel ‘Stroop-test’ in Brainura wordt met je mee moeilijker, en er wachten 25 andere korte spelletjes voor geheugen, aandacht en logica. Zonder advertenties.",
    },
    updated: U,
  },

  // ───────────────────────── Geheugentest ─────────────────────────
  {
    key: "memory-test",
    slug: "geheugentest",
    name: "Geheugentest",
    blurb: "Herhaal cijfers vooruit, achterstevoren of een reeks op een raster. Ontdek je geheugenspan.",
    title: "Geheugentest online: kortetermijngeheugen en werkgeheugen",
    description:
      "Gratis geheugentest online: onthoud cijfers vooruit, achterstevoren of vakjes op een raster en ontdek de span van je kortetermijngeheugen. Direct resultaat.",
    h1: "Geheugentest online",
    lead:
      "Hoeveel cijfers kun je vasthouden? Deze geheugentest toont een reeks, jij herhaalt hem, en de volgende is langer. Kies cijfers vooruit, cijfers achterstevoren (een test van het werkgeheugen) of een reeks vakjes op een raster.",
    sections: [
      {
        id: "wat-meet-het",
        h2: "Wat deze geheugentest meet",
        blocks: [
          {
            t: "p",
            text: "De test meet je **geheugenspan**: de langste reeks die je meteen na het zien foutloos herhaalt. Spantaken behoren tot de oudste in de psychologie: cijfers herhalen maakt deel uit van veel gestandaardiseerde cognitieve tests, en de rastervariant volgt het idee van de Corsi-blokjestest.",
          },
          {
            t: "table",
            head: ["Modus", "Wat hij test", "Typische span bij volwassenen"],
            rows: [
              ["**Cijfers**", "Het kortetermijngeheugen: cijfers vasthouden en herhalen", "ongeveer 6 tot 8 cijfers"],
              ["**Cijfers achterstevoren**", "Het werkgeheugen: vasthouden en omdraaien", "ongeveer 4 tot 6 cijfers"],
              ["**Reeks vakjes**", "Visueel geheugen voor plekken en hun volgorde", "ongeveer 5 tot 7 vakjes"],
            ],
          },
        ],
      },
      {
        id: "verloop",
        h2: "Zo verloopt de test",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kies de modus", text: "Cijfers, cijfers achterstevoren of raster, en druk dan op ‘Start’." },
              { title: "Kijk", text: "De cijfers verschijnen een voor een; op het raster lichten de vakjes na elkaar op." },
              { title: "Herhaal", text: "Typ de cijfers (achterstevoren in de omgekeerde modus) of tik de vakjes in dezelfde volgorde aan." },
              { title: "Langer", text: "Elk goed antwoord voegt een element toe. Fout? Je krijgt een tweede poging met dezelfde lengte." },
              { title: "Je span", text: "Twee fouten op rij beëindigen de test. Het resultaat is de langste reeks die je foutloos herhaalde." },
            ],
          },
        ],
      },
      {
        id: "resultaat",
        h2: "Wat je resultaat betekent",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "de klassieke schatting van Miller voor cijfers vooruit" },
              { value: "3–5", label: "eenheden tegelijk, volgens later onderzoek" },
              { value: "5–6", label: "blokjes in de Corsi-test bij gezonde volwassenen" },
            ],
          },
          {
            t: "p",
            text: "Decennialang was het ‘zeven plus of min twee’ van George Miller het referentiepunt, en de meeste volwassenen herhalen inderdaad 6 tot 8 cijfers vooruit. Later onderzoek liet zien dat de echte grens dichter bij **3 tot 5 eenheden** ligt: we komen tot zeven omdat we de cijfers in gedachten herhalen en groeperen, zodat 4-7-1-9 wordt ‘zevenenveertig, negentien’.",
          },
          {
            t: "p",
            text: "De span achterstevoren is meestal één tot drie elementen korter: omdraaien kost capaciteit. De visuele span op het raster is iets kleiner dan die voor cijfers.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online schommelen resultaten meer dan in het lab: afleiding, schermformaat en typen spelen mee. Het nuttigst zijn je eigen trends, bijvoorbeeld of het ’s ochtends of na een goede nachtrust beter gaat.",
          },
        ],
      },
      {
        id: "kortetermijngeheugen",
        h2: "Kortetermijngeheugen: zo onthoud je lange reeksen",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Groepeer", text: "Voeg cijfers samen in paren of drietallen zodra ze verschijnen. Zes cijfers worden drie getallen van twee cijfers, zoals bij een telefoonnummer." },
              { title: "Herhaal in gedachten", text: "Ritmisch herhalen in je hoofd houdt de reeks vers tot je antwoordt." },
              { title: "Zie op het raster een vorm", text: "Volg in plaats van losse vakjes de route die ze tekenen: een lijn, een zigzag, een hoek." },
              { title: "Achterstevoren: draai meteen om", text: "Zet elk nieuw cijfer vóór de cijfers die je al hebt: aan het eind ligt de omgekeerde volgorde klaar." },
            ],
          },
          {
            t: "p",
            text: "Het verschil tussen kortetermijngeheugen en [werkgeheugen](/artikelen/werkgeheugen) leggen we uit in een apart artikel.",
          },
        ],
      },
      {
        id: "trainen",
        h2: "Kun je je geheugenspan trainen?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cijfers: de span van een student na meer dan 200 uur training" },
              { value: "≈ 6", label: "letters: zijn span voor letters bleef gelijk" },
            ],
          },
          {
            t: "p",
            text: "In een beroemde studie zette een student groepjes cijfers om in looptijden die hij goed kende. Zijn span voor cijfers schoot omhoog, die voor letters bleef hetzelfde. Hetzelfde beeld zie je in onderzoek naar breintraining: de vooruitgang is echt, **maar geldt vooral voor wat je hebt geoefend**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Er bestaat een test voor een fotografisch geheugen.",
                fact: "Overtuigende gegevens over een echt fotografisch geheugen bij volwassenen zijn er nauwelijks. Mensen met een uitzonderlijk geheugen gebruiken bijna altijd geoefende technieken.",
              },
            ],
          },
          {
            t: "p",
            text: "Voor aandacht kun je de [Schulte-tabel](/cognitieve-tests/schulte-tabel) proberen; hoe goed je afleiding weerstaat, laat de [Stroop-test](/cognitieve-tests/stroop-test) zien. Wat echt helpt voor je geheugen, lees je in het artikel [geheugen trainen](/artikelen/geheugen-trainen).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is een goed resultaat bij een geheugentest?",
        a: "De meeste volwassenen herhalen 6 tot 8 cijfers vooruit en 4 tot 6 achterstevoren. Op het raster meestal 5 tot 7 vakjes. Het resultaat hangt af van slaap, stress en aandacht: doe de test een paar keer en kijk naar je gebruikelijke niveau, niet naar één poging.",
      },
      {
        q: "Wat is het verschil tussen kortetermijngeheugen en werkgeheugen?",
        a: "Het kortetermijngeheugen houdt informatie een paar seconden vast, zoals een telefoonnummer dat je net hoorde. Met het werkgeheugen kun je er ook mee werken: omdraaien, verbinden, rekenen. Cijfers vooruit herhalen is kortetermijngeheugen, achterstevoren is werkgeheugen.",
      },
      {
        q: "Is dit een test op dementie?",
        a: "Nee. Dit is een korte oefening voor nieuwsgierigheid en training, geen medische test, en een zwakker resultaat op één dag zegt bijna niets. Maak je je zorgen over veranderingen in het geheugen bij jezelf of iemand in je omgeving, bespreek het dan met je huisarts: daar zijn gevalideerde instrumenten voor.",
      },
      {
        q: "Bestaat er een test voor een fotografisch geheugen?",
        a: "In wezen niet: bewijs voor een echt fotografisch geheugen bij volwassenen is er nauwelijks. Een heel levendige herinnering in beelden (eidetisch geheugen) is beschreven bij een klein aantal kinderen, bij volwassenen komt het praktisch niet voor. Mensen met een uitzonderlijk geheugen leunen op geoefende technieken, niet op een ‘camera in hun hoofd’.",
      },
      {
        q: "Kun je je geheugenspan vergroten?",
        a: "Met oefening en een strategie wel, maar vooral voor het geoefende materiaal. In een beroemde studie bracht een student zijn span voor cijfers in meer dan 200 uur van ongeveer 7 naar 80 door ze te groeperen in bekende looptijden, terwijl zijn geheugen voor letters op de gebruikelijke 6 bleef.",
      },
      {
        q: "Waarom gaat het met cijfers beter dan met het raster?",
        a: "Cijfers kun je makkelijk in gedachten herhalen. Punten op een raster laten zich moeilijk in woorden vatten en leunen meer op het visueel-ruimtelijke geheugen. Veel mensen zijn in het ene duidelijk beter dan in het andere.",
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
      title: "Train je geheugen een paar minuten per dag",
      body: "In Brainura zitten geheugenspellen zoals ‘Kaartparen’ en ‘Geheugenmatrix’ die met je meegroeien, plus 24 andere korte spelletjes voor aandacht, snelheid en logica. Zonder advertenties.",
    },
    updated: U,
  },

  // ───────────────────────── Leessnelheid test ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "leessnelheid-test",
    name: "Leessnelheid test",
    blurb: "Lees een korte tekst, beantwoord drie vragen en ontdek je leessnelheid.",
    title: "Leessnelheid test: hoeveel woorden per minuut lees jij?",
    description:
      "Gratis leessnelheid test: lees een korte tekst, beantwoord drie vragen en zie hoeveel woorden per minuut je leest en hoeveel je ervan begrijpt.",
    h1: "Leessnelheid test",
    lead:
      "Meet je leessnelheid in ongeveer twee minuten: kies een tekst, lees hem in je gewone tempo en beantwoord drie korte vragen. Je ziet hoeveel woorden per minuut je leest en hoe goed je de tekst begreep.",
    sections: [
      {
        id: "hoe-het-werkt",
        h2: "Leessnelheid test: zo werkt het",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kies een tekst", text: "Drie korte informatieve teksten, geschreven in het Nederlands." },
              { title: "Begin met lezen", text: "De tekst verschijnt en een onzichtbare klok gaat lopen." },
              { title: "Lees zoals altijd", text: "In je eigen tempo, alsof je de inhoud straks aan iemand moet navertellen." },
              { title: "Klaar", text: "De tekst verdwijnt en er verschijnen drie vragen." },
              { title: "Antwoord", text: "Zonder in de tekst te kijken. Je krijgt je snelheid in woorden per minuut en een score voor begrip." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "De vragen zijn geen strikvragen: ze checken de kern. Heb je er twee of meer fout, of lees je sneller dan 700 woorden per minuut, dan meldt het resultaat dat en wordt je record niet bijgewerkt.",
          },
        ],
      },
      {
        id: "vergelijking",
        h2: "Leessnelheid van volwassenen: de vergelijking",
        blocks: [
          {
            t: "bars",
            title: "Hardop lezen, volwassenen 18–35 jaar (IReST-onderzoek)",
            unit: "woorden/min",
            items: [
              { label: "Nederlands", value: 202, highlight: true },
              { label: "Duits", value: 179 },
              { label: "Frans", value: 195 },
              { label: "Spaans", value: 218 },
              { label: "Engels", value: 228 },
            ],
            note: "Bron: Trauzettel-Klosinski & Dietz (2012), gestandaardiseerde IReST-teksten, 25 moedertaalsprekers per taal.",
          },
          {
            t: "p",
            text: "Voor het Nederlands bestaat een eigen, goed gedocumenteerde norm: in het IReST-onderzoek lazen volwassenen van 18 tot 35 jaar Nederlandse teksten hardop met gemiddeld **202 woorden per minuut**. Nederlandse woorden zijn gemiddeld langer dan Engelse, daarom ligt de waarde onder de 228 woorden van het Engels, zonder dat Nederlandstaligen trager denken. Stil lezen de meeste mensen sneller.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Niet te verwarren met AVI op school",
            text: "AVI-niveaus en andere leestoetsen op school gaan over kinderen en hardop lezen in de klas, met eigen normen per groep. Deze test is bedoeld voor volwassenen.",
          },
        ],
      },
      {
        id: "begrip",
        h2: "Snelheid en begrip horen bij elkaar",
        blocks: [
          {
            t: "p",
            text: "Lezen is meer dan je ogen bewegen. Je herkent elk woord, zet het in de zin en verbindt het met wat ervoor kwam. Ga je boven je comfortabele tempo, dan gaan je ogen door maar blijft het begrip achter. Een groot overzichtsonderzoek concludeerde dat er een **afweging** is: veel sneller lezen betekent bijna altijd minder begrijpen.",
          },
          {
            t: "table",
            head: ["Resultaat", "Wat het laat zien"],
            rows: [
              ["220 woorden/min, 3 van 3", "Een goed normaal tempo"],
              ["600 woorden/min, 1 van 3", "Scannen, geen lezen"],
              ["150 woorden/min, 3 van 3", "Aandachtig lezen: heel normaal, snelheid komt met oefening"],
            ],
          },
        ],
      },
      {
        id: "sneller-lezen",
        h2: "Sneller lezen zonder de inhoud te verliezen",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lees meer", text: "De belangrijkste hefboom op de lange termijn. Snelle lezers herkennen de meeste woorden meteen, omdat ze ze al heel vaak hebben gezien." },
              { title: "Vergroot je kennis", text: "Hoe meer je van een onderwerp weet, hoe minder nieuws er in de tekst staat en hoe sneller je leest." },
              { title: "Pas je tempo aan je doel aan", text: "Scan om iets te vinden; vertraag waar je iets moet begrijpen. Allebei normaal." },
              { title: "Haal afleiding weg", text: "Een regel opnieuw lezen na een onderbreking kost meer dan welke oogtechniek ook oplevert." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Wie zijn innerlijke stem uitzet, leest een paar keer zo snel.",
                fact: "Onderzoek naar oogbewegingen ondersteunt die truc nauwelijks, en de innerlijke stem lijkt juist te helpen bij begrijpen.",
              },
            ],
          },
          {
            t: "p",
            text: "Over technieken lees je meer in het artikel over [snellezen](/artikelen/snellezen), over normen in het artikel over [gemiddelde leessnelheid](/artikelen/gemiddelde-leessnelheid). Zin in een uitdaging? Probeer [spiegelschrift lezen](/denkspelletjes/spiegelschrift-lezen): gespiegelde tekst met vragen over de inhoud.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is een normale leessnelheid?",
        a: "Volgens het IReST-onderzoek lezen volwassenen van 18 tot 35 jaar Nederlandse teksten hardop met gemiddeld 202 woorden per minuut; stil meestal sneller. Een goede leessnelheid is er een waarbij je de tekst nog begrijpt en onthoudt.",
      },
      {
        q: "Hoe bereken je woorden per minuut?",
        a: "Je deelt het aantal woorden van de tekst door de leestijd in minuten. Een tekst van 150 woorden in 50 seconden gelezen: 150 ÷ 0,83 ≈ 180 woorden per minuut.",
      },
      {
        q: "Waarom zitten er vragen in de test?",
        a: "Pure snelheid kun je makkelijk opblazen door de tekst te scannen. De drie vragen checken of je echt hebt gelezen. Je record wordt alleen bewaard als je er minstens twee goed hebt en in een realistisch tempo leest.",
      },
      {
        q: "Kun je 1000 woorden per minuut lezen?",
        a: "Niet met volledig begrip van een gewone tekst. Onderzoek laat zien dat het begrip boven een bepaalde snelheid daalt, en heel snel ‘lezen’ is in werkelijkheid scannen. Scannen is nuttig, maar het is een andere vaardigheid.",
      },
      {
        q: "Lees je op een scherm trager dan op papier?",
        a: "In snelheid is het verschil meestal klein. Vaker zie je een licht voordeel van papier voor begrip, vooral bij lange informatieve teksten en onder tijdsdruk.",
      },
    ],
    sources: [
      IREST_2012,
      RAYNER_2016,
      {
        text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
        url: "https://doi.org/10.1016/j.edurev.2018.09.003",
      },
    ],
    download: {
      title: "Leesspellen die je scherp houden",
      body: "In Brainura vind je vier leesspellen, van ‘Bedekte tekst’ tot ‘Spiegellezen’, met vragen over begrip, plus 22 andere korte spelletjes voor geheugen, aandacht en logica. Zonder advertenties.",
    },
    updated: U,
  },
];
