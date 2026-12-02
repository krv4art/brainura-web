// Artikelen in het Nederlands (02.12.2026): ‘Snellezen’, ‘Geheugen trainen’, ‘Gemiddelde leessnelheid’.
// Kernen — docs/growth/seo/pages/learn/<key>.nl.md. Principe: het antwoord in de eerste twee zinnen van de intro en
// in het blok ‘In het kort’, daarna lagen met meer diepgang. Feiten en bronnen zoals EN/FR.
// 🔒 Leesnorm: het Nederlands heeft een eigen IReST-norm — 202 woorden/min hardop, 18–35 jaar.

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
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const NL_ARTICLES: Article[] = [
  // ───────────────────────────── Snellezen ─────────────────────────────
  {
    key: "speed-reading",
    slug: "snellezen",
    name: "Snellezen",
    blurb: "Werkt snellezen? Wat het onderzoek zegt en hoe je echt sneller leest.",
    title: "Snellezen: technieken, oefeningen en wat werkt",
    description:
      "Snellezen en speed reading: wat het onderzoek zegt over de technieken en hoe je sneller leest zonder minder te begrijpen. Met een tabel van technieken.",
    h1: "Snellezen: wat echt werkt",
    cluster: "speed reading · sneller lezen · technieken · oefeningen",
    lead:
      "Snellezen levert weinig op: met oefening lees je iets sneller, maar een paar keer zo snel alleen ten koste van begrip. Hier kort waarom, welke technieken voor speed reading onderzoekers hebben getoetst en wat echt helpt om sneller te lezen.",
    takeaways: [
      "Je ogen glijden niet over de regel, ze **springen en stoppen**; je leest tijdens de stops, die elk ongeveer een kwart seconde duren.",
      "Je ziet maar een klein venster scherp: zo'n **14 à 15 letters** rechts van het punt waar je naar kijkt. Geen oefening maakt dat merkbaar breder.",
      "Bij een snelheid ver boven normaal **daalt het begrip**: de belangrijkste conclusie van een groot overzicht uit 2016.",
      "Wat echt helpt is weinig spectaculair: meer lezen, je woordenschat en kennis vergroten, bewust scannen, afleiding weghalen.",
    ],
    sections: [
      {
        id: "hoe-we-lezen",
        h2: "Hoe lezen echt werkt",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "duurt een gewone stop van de blik: dan lees je" },
              { value: "7–9", label: "letters is een typische oogsprong in het Engels" },
              { value: "14–15", label: "letters rechts herkent het oog scherp" },
            ],
          },
          {
            t: "p",
            text: "Je ogen gaan in snelle sprongen over de regel, **saccades**, en stoppen bij **fixaties**. Tijdens een sprong zien we bijna niets; we lezen tijdens de stops. Een ervaren lezer maakt een paar fixaties per seconde.",
          },
          {
            t: "figure",
            id: "saccades-en-fixaties",
            alt: "Schema van oogbewegingen langs een regel: fixaties als punten, saccades als pijlen, één regressie terug",
            caption: "Fixaties (punten) en saccades (pijlen) op een regel tekst. Af en toe gaat de blik terug: dat is een regressie.",
            brief: "Схема 16:9: строка нидерландского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-нидерландски: fixatie, saccade, regressie.",
          },
          {
            t: "p",
            text: "Bij elke fixatie is maar een kleine zone scherp: ongeveer 14 à 15 letters rechts van het punt en een paar links. Daarbuiten zijn woorden te wazig om te herkennen. Die grens van het oog is de belangrijkste reden dat de grote beloftes van cursussen tegen een muur lopen.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Zo'n 10 tot 15% van de oogbewegingen tijdens het lezen gaat **terug**. Die regressies ontstaan meestal als iets niet begrepen is. Ze horen bij het werk van begrijpen en zijn geen slechte gewoonte om af te leren.",
          },
        ],
      },
      {
        id: "technieken",
        h2: "Technieken voor snellezen: wat het onderzoek zegt",
        blocks: [
          {
            t: "p",
            text: "In 2016 legde een groep vooraanstaande leesonderzoekers de beloftes van speed reading en de bijbehorende cursussen grondig naast het onderzoek. Zo kwamen de populairste technieken eruit.",
          },
          {
            t: "table",
            head: ["Techniek", "Wat hij belooft", "Wat het onderzoek laat zien"],
            rows: [
              ["**Lezen met je vinger of een aanwijzer**", "Je ogen gaan soepel verder", "Helpt tempo en aandacht vast te houden. Geen bewijs dat je zo een paar keer sneller leest met volledig begrip."],
              ["**Een hele regel in één keer lezen**", "Je perifere zicht gebruiken en meer meepakken", "Het scherpe venster is zo'n 15 letters. Woorden daarbuiten herken je niet: ‘zien’ is niet lezen."],
              ["**Je innerlijke stem uitzetten**", "Subvocalisatie remt af", "De innerlijke stem lijkt juist te helpen bij begrip, vooral bij moeilijke teksten."],
              ["**Apps met één woord tegelijk** (RSVP)", "Geen overbodige oogbewegingen", "Ze nemen je de mogelijkheid om terug te kijken, en het begrip van moeilijke teksten daalt."],
              ["**Scannend lezen**", "Alleen het belangrijke lezen", "Een legitieme strategie, als je weet dat je details inruilt voor snelheid."],
            ],
          },
          {
            t: "compare",
            good: { title: "Houdt stand", items: ["Scannen als alleen de kern telt", "Een aanwijzer om je aandacht bij de pagina te houden", "Koppen bekijken voor je gaat lezen"] },
            bad: { title: "Houdt geen stand", items: ["Drie keer zo snel met hetzelfde begrip", "Oefenen om de hele pagina in één keer te ‘zien’", "Je innerlijke stem uitschakelen"] },
          },
        ],
      },
      {
        id: "sneller-lezen",
        h2: "Sneller lezen: wat echt helpt",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lees meer, en gevarieerd", text: "Ervaren lezers zijn vooral snel omdat ze woorden direct herkennen. Dat komt doordat ze ze al heel vaak hebben gezien." },
              { title: "Vergroot je woordenschat", text: "Elk onbekend woord is een kleine stop. Minder stops, sneller lezen." },
              { title: "Bouw kennis op over het onderwerp", text: "Bekende onderwerpen lees je sneller en begrijp je beter: er is minder nieuws te verwerken." },
              { title: "Kijk vooraf even rond", text: "Bekijk koppen, de eerste alinea en de conclusie. Als je weet waar de tekst heen gaat, lees je makkelijker." },
              { title: "Scan bewust", text: "Bij veel alledaagse teksten is scannen precies wat je nodig hebt. Belangrijk is dat je eerlijk weet dat je scant." },
              { title: "Haal afleiding weg", text: "Opnieuw lezen omdat je aandacht wegdreef, kost meer dan welke oogtechniek ook oplevert." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Vergelijk ‘voor’ en ‘na’ op snelheid **en** begrip: neem een tekst van vergelijkbare moeilijkheid, meet de tijd, reken de woorden per minuut uit en vat het gelezene samen. Herhaal na een maand regelmatig lezen.",
          },
        ],
      },
      {
        id: "oefeningen",
        h2: "Oefeningen voor snellezen: Schulte-tabellen en andere trainingen",
        blocks: [
          {
            t: "p",
            text: "Schulte-tabellen en vergelijkbare online trainingen zitten in veel snelleescursussen. Ze zijn een leuke en meetbare opwarmer voor je aandacht, en in de tabel word je echt sneller. Maar de data laten niet zien dat lezen met volledig begrip daar beter van wordt. Oefen dus voor het plezier van de oefening zelf.",
          },
          {
            t: "cta",
            href: "/cognitieve-tests/schulte-tabel",
            title: "Schulte-tabel online",
            text: "Vind de getallen van 1 tot 25 zo snel mogelijk op volgorde. Tabellen van 3×3 tot 7×7.",
            button: "Spelen",
          },
        ],
      },
      {
        id: "mythes",
        h2: "Werkt snellezen? Mythes en feiten",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Met de juiste technieken lees je 1000 woorden per minuut en begrijp je alles.", fact: "Het begrip daalt als de snelheid ver boven normaal komt. Bij zeer hoge snelheden gaat het om scannen." },
              { myth: "Teruggaan in een regel is een slechte gewoonte.", fact: "Regressies horen bij normaal lezen: ze helpen misverstanden recht te zetten." },
              { myth: "Apps die één woord tegelijk tonen zijn de kortste weg naar beter lezen.", fact: "Ze nemen je de mogelijkheid om terug te kijken, en moeilijke teksten begrijp je slechter." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Wat is snellezen?", a: "Een verzameling technieken die beloven je leessnelheid flink op te voeren: een aanwijzer, hele regels lezen, de subvocalisatie uitschakelen, woorden een voor een tonen. Cursussen beloven een veelvoud van je gewone tempo." },
      { q: "Werkt snellezen?", a: "Met oefening iets sneller lezen: ja. Een paar keer zo snel met hetzelfde begrip: nee. Onderzoek laat zien dat mensen bij heel hoge snelheden de tekst scannen." },
      { q: "Is speed reading hetzelfde als snellezen?", a: "Ja, het zijn twee namen voor hetzelfde. In het Nederlands hoor je allebei, ook in de namen van cursussen." },
      { q: "Wat zijn de technieken voor sneller lezen?", a: "Een aanwijzer, scannen en hele regels lezen, de innerlijke stem onderdrukken, woord-voor-woordpresentatie (RSVP) en vooraf rondkijken. Daarvan houden alleen bewust aandachtsbeheer en scannen, als alleen de kern telt, echt stand." },
      { q: "Moet ik stoppen met subvocaliseren?", a: "Onderzoek laat zien dat de innerlijke stem helpt bij begrijpen, vooral bij moeilijke teksten. Wie hem onderdrukt, betaalt meestal met begrip." },
      { q: "Welk resultaat is realistisch?", a: "Comfortabel lezen in het bovenste deel van de normale marge, met volledig begrip. Regelmatig lezen en een rijke woordenschat brengen de meeste mensen daar, met de tijd." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/cognitieve-tests/schulte-tabel", title: "Schulte-tabel online", body: "De aandachtstraining waar snelleescursussen dol op zijn." },
      { href: "/cognitieve-tests/leessnelheid-test", title: "Leessnelheid test", body: "Hoeveel woorden per minuut je leest, met een check op begrip." },
      { href: "/artikelen/geheugen-trainen", title: "Geheugen trainen", body: "Wat werkt en wat niet, volgens het onderzoek." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Geheugen trainen ─────────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "geheugen-trainen",
    name: "Geheugen trainen",
    blurb: "Wat het onderzoek bevestigt, of denkspelletjes helpen en welke gewoontes het best werken.",
    title: "Geheugen trainen: wat werkt en wat niet",
    description:
      "Geheugen trainen en verbeteren: wat het onderzoek bevestigt (slaap, jezelf overhoren, gespreid herhalen, bewegen) en of spelletjes helpen.",
    h1: "Geheugen trainen: wat werkt en wat niet",
    cluster: "geheugentraining · geheugen verbeteren · breintraining",
    lead:
      "Je geheugen trainen gaat het best met slaap, jezelf overhoren in plaats van herlezen, gespreid herhalen en regelmatig bewegen. Denkspelletjes maken je beter in het spel zelf, maar doen weinig voor je geheugen in het dagelijks leven.",
    takeaways: [
      "**Slaap** zet herinneringen vast; slaapgebrek verslechtert aandacht en leren betrouwbaar.",
      "**Jezelf overhoren** (ophalen in plaats van herlezen) helpt je geheugen meer dan opnieuw lezen.",
      "**Gespreid herhalen** over een paar dagen wint van alles in één keer erin stampen.",
      "**Aerobe beweging** hangt bij ouderen samen met een beter geheugen.",
      "**Denkspelletjes** verbeteren je score in het spel betrouwbaar, maar doen weinig voor je dagelijkse geheugen: drie grote bronnen zijn het daarover eens.",
    ],
    sections: [
      {
        id: "wat-werkt",
        h2: "Geheugen trainen: wat bewezen is",
        blocks: [
          {
            t: "table",
            head: ["Gewoonte", "Waarom het helpt", "Zo begin je"],
            rows: [
              ["**Slaap**", "Het vastleggen van herinneringen gebeurt grotendeels in de slaap; weinig slapen verslechtert aandacht en leren", "Op vaste tijden naar bed, vooral voor dagen waarop je moet leren"],
              ["**Jezelf overhoren**", "Informatie ophalen helpt je geheugen meer dan haar herlezen", "Na het lezen het boek dichtdoen en opschrijven wat je nog weet"],
              ["**Gespreid herhalen**", "Herhalen over een paar dagen werkt beter dan alles in één sessie leren", "Herhalen na een dag, na een paar dagen en na een week"],
              ["**Bewegen**", "Aerobe activiteit hangt bij ouderen samen met een beter geheugen en een grotere hippocampus", "Bijna elke dag van de week stevig wandelen"],
            ],
          },
          {
            t: "p",
            text: "Sociale contacten en het leren van echt nieuwe vaardigheden, zoals een taal of een instrument, hangen op de lange termijn ook samen met een betere cognitieve gezondheid.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Kun je je geheugen verbeteren of herstellen?",
            text: "Vaak zijn de oorzaken van vergeten alledaags: slaapgebrek, stress, multitasken, informatie die je alleen hebt gescand in plaats van geleerd. Wat nooit echt is opgeslagen, kun je ook niet terughalen. Merk je dat je geheugen duidelijk achteruitgaat, bespreek het dan met je huisarts.",
          },
        ],
      },
      {
        id: "spelletjes",
        h2: "Geheugentraining met spelletjes: helpt het echt?",
        blocks: [
          { t: "p", text: "Onderzoekers onderscheiden twee soorten vooruitgang. Het verschil tussen die twee is het hele verhaal van breintraining." },
          {
            t: "compare",
            good: { title: "Nabije transfer: betrouwbaar", items: ["Een hogere score in het geoefende spel", "Betere resultaten in heel vergelijkbare taken", "Zichtbaar na dagen of weken"] },
            bad: { title: "Verre transfer: weinig data", items: ["Namen en afspraken onthouden", "Een lang gesprek volgen", "Intelligentie en het dagelijks leven in het algemeen"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "volwassenen trainden 6 weken online (2010)" },
              { value: "2.832", label: "ouderen 10 jaar gevolgd (ACTIVE)" },
              { value: "2016", label: "groot overzicht van de data over breintraining" },
            ],
          },
          {
            t: "table",
            head: ["Studie", "Wat er gedaan werd", "Wat eruit kwam"],
            rows: [
              ["**Owen e.a., 2010** (Nature)", "11.430 volwassenen trainden zes weken online geheugen, redeneren en aandacht", "Vooruitgang in de geoefende taken; in niet-geoefende tests vrijwel geen verbetering, ook niet in vergelijkbare"],
              ["**ACTIVE**, 10 jaar gevolgd (2014)", "2.832 mensen boven de 65 kregen een training in geheugen, redeneren of verwerkingssnelheid", "De winst in redeneren en snelheid hield stand; in de geheugengroep verdween hij. Alle groepen meldden minder problemen in het dagelijks leven (zelfrapportage)"],
              ["**Simons e.a., 2016** (overzicht)", "Psychologen bekeken de studies die bedrijven voor breintraining aanhalen", "Veel data over vooruitgang in geoefende taken, minder in verwante taken, vrijwel niets over dagelijkse vaardigheden"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "In 2016 trof de Amerikaanse toezichthouder FTC bovendien een schikking met een breintrainingsbedrijf over reclamebeloftes die als onbewezen werden gezien. Grote beloftes over geheugen, cijfers of trager ouder worden zijn een reden voor scepsis.",
          },
        ],
      },
      {
        id: "oefeningen",
        h2: "Geheugen trainen met oefeningen: vijf minuten per dag",
        blocks: [
          { t: "p", text: "Geheugentraining in vijf minuten per dag: combineer denkspelletjes met wat de data ondersteunen. Een eenvoudig dagplan." },
          {
            t: "steps",
            items: [
              { title: "Opwarmen met een spel (2 min)", text: "Kies er een die je leuk vindt: een puzzel, paren zoeken of de Schulte-tabel." },
              { title: "Haal iets echts op (2 min)", text: "Schrijf zonder aantekeningen drie dingen op die je gisteren leerde. Dat is jezelf overhoren." },
              { title: "Plan de herhaling (1 min)", text: "Noteer wat je over een paar dagen herhaalt: zo werkt spreiding." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Als je geheugen je zorgen baart",
            text: "Spelletjes vervangen geen bezoek aan de huisarts. Maak je je zorgen over veranderingen in het geheugen bij jezelf of iemand in je omgeving, bespreek het dan met je huisarts: daar zijn gevalideerde instrumenten voor. Wees ook voorzichtig met vitamines en supplementen ‘voor het geheugen’: hun beloftes lopen ver voor op het bewijs.",
          },
        ],
      },
      {
        id: "waarom-spelen",
        h2: "Waarom dan toch spelen?",
        blocks: [
          { t: "p", text: "Een kort dagelijks spelletje kan op zich een goede gewoonte zijn. Je moet het alleen om de juiste redenen kiezen." },
          {
            t: "ul",
            items: [
              "**Vijf minuten echte aandacht.** Geen meldingen, één taak.",
              "**Zichtbare vooruitgang.** Beter worden in wat je oefent geeft voldoening, en het is echte vooruitgang in die vaardigheid.",
              "**Een dagelijkse peiling.** Je resultaten veranderen met slaapgebrek, stress en het tijdstip, en dat zegt iets over jou.",
              "**Plezier.** Een puzzel die je leuk vindt is beter dan een eindeloze feed.",
            ],
          },
          {
            t: "p",
            text: "Brainura is een app voor training en ontspanning: we zeggen dat de spellen de taken trainen waarop ze gebaseerd zijn, en we beloven niet dat ze iets opsporen, behandelen of voorkomen.",
          },
        ],
      },
    ],
    faq: [
      { q: "Helpen denkspelletjes om je geheugen te verbeteren?", a: "Ze verbeteren betrouwbaar je score in de spellen zelf en in heel vergelijkbare taken. Data dat ze je dagelijkse geheugen verbeteren, zijn er nauwelijks." },
      { q: "Kun je je geheugen trainen?", a: "Ja, vooral de manier waarop je leert en ophaalt: goed slapen, jezelf overhoren in plaats van herlezen, gespreid herhalen en bewegen en sociaal actief zijn zijn beter onderbouwd dan spelletjes alleen." },
      { q: "Hoe train ik mijn geheugen in het dagelijks leven?", a: "Combineer een paar gewoontes: regelmatig slapen, elke dag zonder hulpmiddelen ophalen wat je leert, na een paar dagen herhalen en wandelen of andere aerobe beweging. Het effect stapelt zich over weken op." },
      { q: "Kun je je kortetermijngeheugen trainen?", a: "Een specifieke taak oefenen, zoals paren zoeken of de positie van voorwerpen onthouden, verbetert precies die taak. Wil je dat je dagelijks leven ervan profiteert, dan heb je bewuste technieken nodig: in woorden zeggen wat je ziet en je een scène voorstellen." },
      { q: "Hoeveel tijd per dag aan denkspelletjes?", a: "Een paar minuten is genoeg. Korte, regelmatige sessies houd je makkelijker vol; lange geven meer vermoeidheid dan voordeel." },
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
      { href: "/cognitieve-tests/geheugentest", title: "Geheugentest online", body: "De span van je korte- en werkgeheugen in twee minuten." },
      { href: "/artikelen/werkgeheugen", title: "Werkgeheugen", body: "Wat het werkgeheugen is en wat het verder helpt." },
      { href: "/denkspelletjes/paren-zoeken", title: "Paren zoeken online", body: "Een geheugenspel met kaarten, meteen te spelen." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Gemiddelde leessnelheid ─────────────────────────────
  {
    key: "average-reading-speed",
    slug: "gemiddelde-leessnelheid",
    name: "Gemiddelde leessnelheid",
    blurb: "Hoeveel woorden per minuut een volwassene leest en waar dat van afhangt.",
    title: "Gemiddelde leessnelheid: hoeveel woorden per minuut?",
    description:
      "Gemiddelde leessnelheid van een volwassene in het Nederlands: wat onderzoek zegt, hoe lang 100 bladzijden duren en wat ‘1000 woorden per minuut’ waard is.",
    h1: "Gemiddelde leessnelheid: hoeveel woorden per minuut leest een volwassene",
    cluster: "gemiddelde leessnelheid · woorden per minuut · leessnelheid volwassenen",
    lead:
      "De gemiddelde leessnelheid van een volwassene die hardop Nederlands leest is **202 woorden per minuut**: zoveel lazen mensen van 18 tot 35 jaar in het internationale IReST-onderzoek. Stil lezen de meesten sneller. Hier lees je waar de getallen vandaan komen, hoe lang alledaagse teksten duren en wat je moet denken van ‘1000 woorden per minuut’.",
    takeaways: [
      "Het Nederlands heeft een eigen, zorgvuldig gemeten norm: **202 woorden per minuut** hardop, volwassenen van 18 tot 35 jaar (IReST, 2012).",
      "In het Engels is dat 228 hardop: niet omdat Engelstaligen sneller lezen, maar omdat Engelse woorden gemiddeld **korter** zijn.",
      "Stil lees je sneller. Voor het Engels geeft een groot overzicht **238** woorden per minuut stil lezen. Die getallen kun je niet zomaar tussen talen overzetten.",
      "Veel sneller lezen dan de norm is scannen: voor snelheid betaal je met begrip.",
      "Je eigen getal ontdek je met de [leessnelheid test](/cognitieve-tests/leessnelheid-test), in ongeveer twee minuten.",
    ],
    sections: [
      {
        id: "getallen",
        h2: "Leessnelheid van volwassenen: de getallen",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "202", label: "woorden per minuut, Nederlands hardop" },
              { value: "228", label: "woorden per minuut, Engels hardop" },
              { value: "17", label: "talen op dezelfde manier gemeten (IReST)" },
              { value: "238", label: "woorden per minuut, Engels stil (overzicht 2019)" },
            ],
          },
          {
            t: "p",
            text: "De getallen komen uit het **IReST-onderzoek** (Trauzettel-Klosinski en Dietz, 2012): informatieve teksten van gelijke moeilijkheid in 17 talen, hardop gelezen door moedertaalsprekers van elke taal. Het is de zuiverste vergelijking tussen leesnormen van verschillende talen, en het Nederlands zit er vanaf het begin in.",
          },
          {
            t: "bars",
            title: "Hardop lezen, volwassenen 18–35 jaar",
            unit: "woorden/min",
            items: [
              { label: "Nederlands", value: 202, highlight: true },
              { label: "Duits", value: 179 },
              { label: "Frans", value: 195 },
              { label: "Spaans", value: 218 },
              { label: "Engels", value: 228 },
            ],
            note: "Bron: IReST (2012), Table 2. Het verschil tussen talen komt grotendeels door woordlengte, niet door de ‘snelheid’ van de lezers.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Waarom ‘hardop’?",
            text: "Hardop lezen meet je eenvoudiger en eerlijker: je hoort dat elk woord echt gelezen is. Stil lezen gaat sneller. Voor het Engels bestaat een norm van **238 woorden per minuut** stil (overzicht van Brysbaert, 2019, 190 studies); voor het Nederlands is er geen even breed overzicht.",
          },
        ],
      },
      {
        id: "100-bladzijden",
        h2: "Hoe lang doe je over 100 bladzijden?",
        blocks: [
          {
            t: "p",
            text: "Woorden per minuut zijn abstract. Dit betekenen ze voor alledaagse teksten. Een bladzijde in een gewoon boek telt zo'n 250 tot 300 woorden, maar de dichtheid hangt sterk af van de uitgave.",
          },
          {
            t: "table",
            caption: "Leestijd bij twee snelheden",
            head: ["Tekst", "Woorden", "200 woorden/min", "250 woorden/min"],
            rows: [
              ["Een bladzijde", "≈ 250", "≈ 1 min 15 s", "≈ 1 min"],
              ["Krantenartikel", "≈ 700", "≈ 3,5 min", "≈ 3 min"],
              ["Lange reportage", "≈ 4.500", "≈ 22 min", "≈ 18 min"],
              ["**100 bladzijden roman**", "≈ 25.000", "≈ 2 u 5 min", "≈ 1 u 40 min"],
              ["Korte roman", "≈ 50.000", "≈ 4 u 10 min", "≈ 3 u 20 min"],
              ["Dikke roman", "≈ 120.000", "≈ 10 u", "≈ 8 u"],
            ],
            note: "Eenvoudige rekensom: woorden ÷ woorden per minuut. In het echt zijn er pauzes, herlezingen en moeilijke passages.",
          },
          {
            t: "p",
            text: "Op een gemiddelde snelheid lees je zo'n **45 tot 60 bladzijden per uur** van een gewoon boek, dus 100 bladzijden kosten ongeveer twee uur. Een moeilijk essay kan dat tempo makkelijk halveren: dat is normaal en geen teken van traag lezen.",
          },
        ],
      },
      {
        id: "doel",
        h2: "Leessnelheid hangt af van waarom je leest",
        blocks: [
          { t: "p", text: "Er bestaat niet één leessnelheid. Dezelfde persoon leest heel anders afhankelijk van de taak. Geen enkele modus is fout: het zijn verschillende gereedschappen." },
          {
            t: "table",
            head: ["Soort lezen", "Snelheid", "Wat het oplevert"],
            rows: [
              ["**Studeren**: lezen om te onthouden", "Trager dan normaal", "Details, verbanden, een blijvende herinnering"],
              ["**Gewoon lezen** met begrip", "Je gebruikelijke snelheid", "Volledig begrip van de tekst"],
              ["**Scannen**: koppen, eerste zinnen, kernwoorden", "Veel sneller", "De grote lijn; details gaan verloren"],
              ["**Zoeken** naar een gegeven of een naam", "Het snelst", "Eén antwoord en weinig meer"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Besluit eerst: ben ik aan het studeren, lezen of scannen? Een bewuste keuze is de makkelijkste manier om minder tijd kwijt te zijn zonder het belangrijke te missen.",
          },
        ],
      },
      {
        id: "factoren",
        h2: "Wat lezen versnelt en wat het vertraagt",
        blocks: [
          {
            t: "ul",
            items: [
              "**De tekst.** Een bekend onderwerp, veelvoorkomende woorden en korte zinnen lees je snel; technische teksten, lange zinnen en nieuwe woorden vertragen iedereen.",
              "**Woordenschat en oefening.** Wie veel leest, herkent meer woorden in één keer, en vlot lezen draait juist om die directe herkenning.",
              "**Kennis van het onderwerp.** Hoe meer je weet, hoe minder nieuws de tekst bevat en hoe sneller je gaat.",
              "**Aandacht.** Een flink deel van ‘traag lezen’ is opnieuw lezen nadat je gedachten zijn afgedwaald.",
              "**Taal.** Nederlandse woorden zijn langer dan Engelse: bij dezelfde vaardigheid kom je in het Nederlands op minder ‘woorden per minuut’ uit.",
              "**Scherm of papier.** In snelheid is het verschil meestal klein, maar het begrip van lange informatieve teksten is op papier vaak iets beter, vooral onder tijdsdruk.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Illustratie van factoren die de leessnelheid veranderen: moeilijkheid van de tekst, woordenschat, aandacht",
            caption: "Wat je leessnelheid verandert, zijn vooral de tekst en hoe bekend je ermee bent, niet je ogen.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-нидерландски.",
          },
        ],
      },
      {
        id: "mythes",
        h2: "Mythes over de gemiddelde leessnelheid",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Een gewone volwassene leest 300 woorden per minuut of meer.", fact: "Zelfs voor het Engels, waar woorden korter zijn, is de beste schatting voor stil lezen zo'n 238 woorden per minuut. Hardop in het Nederlands is het 202." },
              { myth: "Met training kan iedereen 1000 woorden per minuut lezen met volledig begrip.", fact: "Leesonderzoek vindt een afweging: ver boven de normale snelheid daalt het begrip. Zeer hoge snelheden zijn scannen." },
              { myth: "Woorden in je hoofd uitspreken is een slechte gewoonte.", fact: "De innerlijke stem lijkt het begrip juist te helpen, vooral bij moeilijke teksten. Wie hem onderdrukt, betaalt meestal met begrip." },
            ],
          },
          { t: "p", text: "De technieken voor snellezen bespreken we een voor een in het artikel over [snellezen](/artikelen/snellezen)." },
        ],
      },
      {
        id: "meten",
        h2: "Zo meet je je eigen leessnelheid",
        blocks: [
          {
            t: "cta",
            href: "/cognitieve-tests/leessnelheid-test",
            title: "De snelle route: onze leestest",
            text: "Een korte Nederlandse tekst, een onzichtbare klok en drie vragen: snelheid telt alleen samen met begrip.",
            button: "Naar de test",
          },
          { t: "h3", text: "Of met de hand, met een willekeurig boek" },
          {
            t: "steps",
            items: [
              { title: "Neem gewoon proza", text: "Een bladzijde uit een roman of essay die je niet kent. Geen studieboek of poëzie." },
              { title: "Tel de woorden", text: "Tel de woorden in drie volle regels, neem het gemiddelde en vermenigvuldig met het aantal regels op de bladzijde." },
              { title: "Lees één minuut", text: "Zet een timer en lees in je gewone tempo, alsof je de inhoud wilt onthouden." },
              { title: "Reken", text: "Gelezen woorden ÷ minuten = jouw woorden per minuut." },
              { title: "Check", text: "Vat het gelezene in twee zinnen samen. Snelheid zonder begrip is geen leessnelheid." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Hoeveel woorden per minuut hoort een volwassene te lezen?", a: "‘Hoort’ is het verkeerde woord: normen voor volwassenen beschrijven een gemiddelde, geen plicht. Hardop lezen volwassenen van 18 tot 35 jaar Nederlandse teksten met gemiddeld 202 woorden per minuut, stil sneller. Een goede snelheid is er een waarbij je begrijpt en onthoudt wat je leest." },
      { q: "Hoeveel bladzijden lees je per uur?", a: "Bij een gemiddelde snelheid zo'n 45 tot 60 bladzijden van een gewoon boek, afhankelijk van de dichtheid van de bladzijde en de moeilijkheid van de tekst; 100 bladzijden kosten dus ongeveer twee uur." },
      { q: "En bij kinderen (AVI)?", a: "AVI-niveaus en andere leestoetsen op school gaan over kinderen, hardop lezen en beoordeling in de klas. Ze stijgen per leerjaar en hebben niets te maken met normen voor volwassenen." },
      { q: "Kun je je leessnelheid verhogen?", a: "Meer lezen, een rijkere woordenschat en lezen over bekende onderwerpen maken lezen sneller en makkelijker. Technieken die een verdrievoudiging beloven, maken van lezen meestal scannen." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/cognitieve-tests/leessnelheid-test", title: "Leessnelheid test", body: "Jouw woorden per minuut, met een check op begrip." },
      { href: "/artikelen/snellezen", title: "Snellezen", body: "Wat oogbewegingen vertellen over snel lezen." },
      { href: "/denkspelletjes/spiegelschrift-lezen", title: "Spiegelschrift lezen", body: "Lees een gespiegelde tekst en beantwoord een vraag." },
    ],
    published: "2026-12-02",
  },
];
