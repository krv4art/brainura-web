// Spelpagina's in het Nederlands, deel 2 (02.12.2026). Kernen — docs/growth/seo/pages/games/<key>.nl.md.

import type { LocalizedGame } from "./index";
import { PREMIUM, T, shot } from "./nl-games";

const U = "2026-12-02";

export const NL_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Kwarten (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Kwarten",
    blurb: "De Japanse puzzel Shikaku: verdeel het rooster in rechthoeken volgens de getallen.",
    page: {
      title: "Shikaku: regels van de logische puzzel",
      description:
        "Shikaku is een Japanse logische puzzel: verdeel het rooster in rechthoeken met een oppervlakte gelijk aan het getal erin. Regels, tips en levels in Brainura.",
      h1: "Shikaku: de logische puzzel met rechthoeken",
      cluster: "Shikaku · logische puzzels · rechthoekpuzzel",
      lead:
        "Shikaku is een Japanse logische puzzel: verdeel het rooster in rechthoeken zodat elke rechthoek precies één getal bevat en dat getal gelijk is aan de oppervlakte van de rechthoek. Je telt alleen hokjes, de rest is logica. In Brainura heet het spel ‘Kwarten’.",
      howToPlay: [
        { title: "Teken", text: "Sleep met je vinger over het rooster om een rechthoek te tekenen." },
        { title: "Eén getal per stuk", text: "In elke rechthoek staat precies één getal." },
        { title: "Oppervlakte = getal", text: "Het aantal hokjes is gelijk aan dat getal." },
        { title: "Vul alles", text: "Bedek het hele rooster zonder gaten of overlap. Tik op een rechthoek om hem weg te halen." },
      ],
      sections: [
        {
          id: "vormen",
          h2: "Welke rechthoeken elk getal toelaat",
          blocks: [
            {
              t: "table",
              head: ["Getal", "Mogelijke rechthoeken", "Hoe het helpt"],
              rows: [
                ["1", "1×1", "Altijd één hokje: meteen tekenen"],
                ["4", "1×4, 2×2, 4×1", "Drie vormen, vaak past er maar één"],
                ["5, 7 (priemgetallen)", "1×5, 5×1 · 1×7, 7×1", "Alleen rechte stroken: hooguit twee richtingen"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Vier vormen: wacht tot de buren vastliggen"],
              ],
            },
            shot("Kwarten", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "oplossen",
          h2: "Zo los je een Shikaku op",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begin bij het voor de hand liggende", text: "Enen en getallen die in een hoek of tussen andere getallen zitten, hebben vaak maar één mogelijke vorm." },
                { title: "Kijk naar lege hokjes", text: "Kan alleen de rechthoek van één getal een hokje bereiken, dan hoort het daarbij. Dat ontgrendelt vaak een lastige puzzel." },
                { title: "Gebruik priemgetallen", text: "5 of 7 is altijd een rechte strook: je controleert hooguit twee richtingen." },
                { title: "Check na elke zet", text: "Elke rechthoek neemt mogelijkheden van de buren weg. Kijk welke getallen ernaast nu eenduidig zijn." },
              ],
            },
          ],
        },
        {
          id: "logische-puzzels",
          h2: "Logische puzzels uit Japan: levels en herkomst",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "de eerste roosters, veel hints" },
                { value: "10×10", label: "de hoogste roosters, minder hints" },
                { value: "1", label: "oplossing per puzzel, zonder gokken" },
              ],
            },
            {
              t: "p",
              text: "De roosters groeien via 6×6, 7×7 en 8×8 tot 9×9 en 10×10. De puzzel komt uit Japan, waar puzzeltijdschriften hem beroemd maakten; wereldwijd heet hij **Shikaku** (‘in vierkanten delen’), in Brainura ‘Kwarten’.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Niet te verwarren met de ‘Japanse puzzel’",
              text: "In Nederland bedoelt men met een Japanse puzzel meestal een nonogram: een tekening die je uit getallen langs de rand kleurt. Shikaku is een andere Japanse puzzel, met rechthoeken.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat zijn de regels van Shikaku?", a: "Verdeel het rooster in rechthoeken zodat elke rechthoek precies één getal bevat en de oppervlakte gelijk is aan dat getal. Elk hokje hoort bij één rechthoek." },
        { q: "Moet je gokken?", a: "Nee. Elke puzzel in Brainura heeft precies één oplossing, die je met logica alleen vindt." },
        { q: "Welke logische puzzels lijken op Shikaku?", a: "Sudoku en kakuro horen bij dezelfde familie van getallenpuzzels op een rooster. Sudoku zit ook in Brainura." },
        { q: "Is ‘Kwarten’ gratis?", a: "Het is een Premium-spel, inbegrepen in het Premium-abonnement." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spiegeltekenen (spiegelbeeld tekenen) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "spiegelbeeld-tekenen",
    name: "Spiegeltekenen",
    blurb: "Teken de tweede helft van de afbeelding, symmetrisch ten opzichte van de as.",
    page: {
      title: "Spiegelbeeld tekenen: maak de symmetrische helft af",
      description:
        "Spiegelbeeld tekenen, een spel voor ruimtelijk inzicht: maak de symmetrische helft van een afbeelding af, hokje voor hokje. Levels en tips.",
      h1: "Spiegelbeeld tekenen: maak de symmetrische tekening af",
      cluster: "spiegelbeeld tekenen · symmetrisch tekenen · ruimtelijk inzicht",
      lead:
        "Bij spiegelbeeld tekenen staat de helft van een afbeelding op een rooster. Teken de andere helft: het precieze spiegelbeeld in een spiegel op de gestippelde as, met je vinger, hokje voor hokje.",
      howToPlay: [
        { title: "Begin bij de as", text: "Tik het startpunt op de gestippelde lijn aan." },
        { title: "Teken", text: "Beweeg je vinger. De lijn blijft recht en een hoek ligt vast zodra je van richting verandert." },
        { title: "Corrigeer voorzichtig", text: "Terug over je eigen lijn gaan wist hem, maar elke gewiste hoek kost precisie." },
        { title: "Finish", text: "Bereik de finishring en zie hoe precies jouw helft is." },
      ],
      sections: [
        {
          id: "waarom-lastig",
          h2: "Waarom spiegelbeeld tekenen lastiger is dan het lijkt",
          blocks: [
            {
              t: "p",
              text: "Een spiegel wisselt links en rechts, maar laat boven en onder op hun plek. Je hand wil de vorm gewoon kopiëren, dus elke bocht is een kleine beslissing: naar de as toe of van de as af? Hoe verder de lijn van de as af gaat, hoe makkelijker je de afstand kwijtraakt: een fout van één hokje bij de eerste hoek sleep je mee tot de finish.",
            },
            {
              t: "table",
              head: ["Level", "Wat je ziet tijdens het tekenen"],
              rows: [
                ["1–10", "De juiste route als vaag spoor"],
                ["11+", "Niets: je tekent blind, de oplossing verschijnt bij de finish"],
                ["Hoger", "Meer hoeken en meer losse delen in de afbeelding"],
              ],
            },
            shot("Spiegeltekenen", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "symmetrie",
          h2: "Symmetrisch tekenen op een rooster: de regel in drie regels",
          blocks: [
            {
              t: "p",
              text: "Spiegelsymmetrie is overal: vlindervleugels, de gevels van veel gebouwen, een blad, ons eigen gezicht, dat toch nooit helemaal symmetrisch is. Omdat we haar steeds zien, lijkt ze makkelijk na te maken. Het brein herkent een symmetrische figuur meteen, maar haar punt voor punt opbouwen is iets anders: je moet afstanden meten en richtingen in je hoofd omdraaien.",
            },
            {
              t: "table",
              head: ["Op het voorbeeld", "In de helft die je tekent"],
              rows: [
                ["Twee hokjes links van de as", "Twee hokjes rechts van de as"],
                ["Een lijn omhoog naar rechts", "Een lijn omhoog naar links"],
                ["Een hoek bovenaan", "Een hoek op dezelfde hoogte"],
              ],
              note: "De afstanden tot de as blijven gelijk, horizontale richtingen draaien om, de hoogte verandert niet.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Zo teken je de tweede helft precies",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Volg eerst met je ogen", text: "Een blik langs het voorbeeld voor je begint, scheelt later gummen." },
                { title: "Tel hokjes, schat niet", text: "Elke gespiegelde hoek ligt even ver van de as als het origineel." },
                { title: "Hoek voor hoek", text: "Zoek de volgende hoek van het voorbeeld, spiegel zijn positie en trek pas dan de lijn." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Niet de ‘spiegeltest’ uit het lab",
              text: "In de klassieke labtaak trek je een figuur na terwijl je je eigen hand alleen in een spiegel ziet. Hier zie je je hand gewoon, en de gespiegelde helft teken je zelf.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat train je met spiegelbeeld tekenen?", a: "Ruimtelijk inzicht: een vorm in je hoofd vasthouden en omdraaien. Een leuke oefening van precies die vaardigheid; beloftes over grote voordelen voor het brein bevestigt het onderzoek niet." },
        { q: "Is dit hetzelfde als met twee handen tegelijk tekenen?", a: "Nee. Met twee handen tegelijk tekenen is coördinatie: daarvoor heeft Brainura het spel ‘Synchroon tekenen’. Hier tekent één hand de symmetrische helft." },
        { q: "Is dit de spiegeltest?", a: "Nee. In de klassieke test trek je een figuur na terwijl je naar je hand in een spiegel kijkt. Hier zie je je hand gewoon, en teken je de gespiegelde helft zelf." },
        { q: "Is het spel gratis?", a: "Het is een Premium-spel, inbegrepen in het Premium-abonnement." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Raad de emotie ─────────────────────────
  {
    key: "read-the-face",
    slug: "gezichtsuitdrukkingen-herkennen",
    name: "Raad de emotie",
    blurb: "Benoem de emotie op het gezicht, van een brede glimlach tot een flits van minachting.",
    page: {
      title: "Gezichtsuitdrukkingen herkennen: emotiespel",
      description:
        "Het spel ‘Raad de emotie’: emoties herkennen aan gezichtsuitdrukkingen, van een brede glimlach tot minachting, en leren de lijkende uit elkaar te houden.",
      h1: "Gezichtsuitdrukkingen herkennen: emoties op het gezicht",
      cluster: "gezichtsuitdrukkingen herkennen · emoties herkennen · micro-expressies",
      lead:
        "Het principe is simpel: er verschijnt een gezicht en jij benoemt de emotie die het uitdrukt. Op hoge levels worden de uitdrukkingen subtieler, flitsen ze een fractie van een seconde op of zie je alleen de ogen. Zo oefen je emoties herkennen aan het gezicht, in korte rondes.",
      howToPlay: [
        { title: "Kijk", text: "Er verschijnt een gezicht. Tik de emotie aan die het laat zien." },
        { title: "Antwoord snel", text: "Hoe sneller je antwoordt, hoe meer punten per gezicht." },
        { title: "Leer van fouten", text: "Fout? Het gezicht verschijnt met de volle uitdrukking en de goede naam licht op." },
        { title: "Groei", text: "De emoties worden subtieler en de antwoorden lijken meer op elkaar. Verderop flitst het gezicht alleen nog, soms zie je alleen de ogen." },
      ],
      sections: [
        {
          id: "emoties-herkennen",
          h2: "Gezichtsuitdrukkingen herkennen: zo houd je emoties uit elkaar",
          blocks: [
            {
              t: "table",
              caption: "Gezichtsuitdrukkingen: waar je op let",
              head: ["Emotie", "Kenmerken"],
              rows: [
                ["**Blijdschap** (echt)", "De wangen gaan omhoog en rond de ogen verschijnen lachrimpeltjes. Een beleefdheidslach blijft vaak alleen op de lippen."],
                ["**Verrassing**", "De wenkbrauwen gaan in een boog omhoog, de ogen wijd open, de kaak zakt."],
                ["**Angst**", "Ook wijd open ogen, maar de wenkbrauwen trekken naar elkaar toe en de lippen rekken opzij."],
                ["**Boosheid**", "Wenkbrauwen omlaag en samengetrokken, lippen op elkaar geperst."],
                ["**Walging**", "De neus rimpelt, de bovenlip gaat omhoog."],
                ["**Minachting**", "Aan één kant: één mondhoek spant aan en gaat omhoog."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Angst of verrassing?",
              text: "Bij allebei gaan de ogen wijd open. Kijk naar de wenkbrauwen: in een boog omhoog is verrassing, naar elkaar toe is angst.",
            },
            shot("Raad de emotie", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "gezichten",
          h2: "Gezichten getekend door code: hoe ze ontstaan",
          blocks: [
            {
              t: "p",
              text: "De gezichten worden door de app zelf getekend, op basis van de spierbewegingen waaruit elke uitdrukking bestaat, volgens het **Facial Action Coding System (FACS)** dat onderzoekers gebruiken. Zo kan het spel precies instellen hoe sterk een uitdrukking is en dezelfde emotie tonen op gezichten van verschillende leeftijden en uiterlijk.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emoties: de zes klassieke plus minachting" },
                { value: "1", label: "daarvan zie je maar aan één kant van het gezicht" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "En micro-expressies?",
              text: "De korte flits van het gezicht op hoge levels doet denken aan zogeheten micro-expressies. Maar dit is een oefening in aandacht voor gezichten, geen ‘leugendetector’: uit mimiek kun je niet betrouwbaar afleiden of iemand liegt.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kun je leren emoties beter te herkennen?", a: "Met oefening herkennen mensen gezichtsuitdrukkingen in taken als deze sneller en preciezer. In een echt gesprek tellen ook context, stem en houding mee: zie het spel als aandachtstraining, niet als empathietest." },
        { q: "Welke emoties zitten in het spel?", a: "Blijdschap, verdriet, boosheid, angst, verrassing, walging en minachting, in verschillende sterktes." },
        { q: "Is dit een test voor emotionele intelligentie?", a: "Nee. Tests voor emotionele intelligentie zijn vragenlijsten over gedrag en relaties. ‘Raad de emotie’ is een spel om gezichtsuitdrukkingen te herkennen." },
        { q: "Is het spel gratis?", a: "Het is een Premium-spel, inbegrepen in het Premium-abonnement. Ook ‘Gezichten lezen’, een sneller spel over prettige en onprettige uitdrukkingen, hoort bij Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Lijnen volgen ─────────────────────────
  {
    key: "line-tracing",
    slug: "lijnen-volgen",
    name: "Lijnen volgen",
    blurb: "Volg met je ogen één lijn in de warboel en vind waar hij eindigt.",
    page: {
      title: "Lijnen volgen: oefening voor visuele waarneming",
      description:
        "‘Lijnen volgen’: volg één lijn alleen met je ogen door een warboel en vind waar hij eindigt. Een oefening voor visuele waarneming en aandacht, voor volwassenen.",
      h1: "Lijnen volgen met je ogen",
      cluster: "visuele waarneming · oogvolgbewegingen · doolhof van lijnen",
      lead:
        "Links cijfers, rechts letters, en in het midden een kluwen kruisende lijnen. Volg één lijn alleen met je ogen en tik de letter aan waar hij eindigt. Geen werkblad uit groep 2: tientallen kruisingen en een timer.",
      howToPlay: [
        { title: "Vind het begin", text: "Onder de kluwen verschijnt een cijfer. Zoek zijn lijn aan de linkerkant." },
        { title: "Volg met je ogen", text: "Volg de lijn door alle kruisingen, zonder vinger." },
        { title: "Tik het eind aan", text: "Tik de letter aan waar de lijn eindigt." },
        { title: "Groei", text: "Op hoge levels zijn er meer lijnen, kruisingen en lussen." },
      ],
      sections: [
        {
          id: "herkomst",
          h2: "Waar het idee vandaan komt",
          blocks: [
            {
              t: "p",
              text: "Het spel is gebaseerd op de **Groffman Visual Tracing Test**, een taak uit het onderzoek naar zien en aandacht: je volgt met je blik een lijn in een kluwen, zonder je vinger te gebruiken. Je ogen moeten op één route blijven terwijl tientallen andere ze proberen af te leiden.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Probeer het op papier",
              text: "Teken met een pen vijf lange, kronkelende lijnen die elkaar zo vaak mogelijk kruisen, zet links cijfers en rechts letters, en vraag iemand om met alleen de ogen te zeggen waar lijn 3 eindigt. Wissel daarna van rol. Je merkt snel dat de scherpe kruisingen het lastigst zijn: precies daar zitten ook in het spel de meeste fouten.",
            },
            shot("Lijnen volgen", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tips",
          h2: "Visuele waarneming oefenen: zo raak je de lijn niet kwijt",
          blocks: [
            {
              t: "ul",
              items: [
                "**Vertraag bij kruisingen.** De meeste fouten ontstaan waar twee lijnen elkaar onder een scherpe hoek raken. Controleer waar jouw lijn heen gaat voor je verder gaat.",
                "**Geen handen.** Met je vinger is het makkelijker, en juist daarom draait dit spel om je ogen.",
                "**Lijn kwijt? Begin opnieuw.** Ga terug naar het begin in plaats van midden in de kluwen te gokken.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Nog een oefening alleen voor de ogen",
              text: "De Schulte-tabel: vind de getallen van 1 tot 25 op volgorde met je perifere zicht.",
              button: "Probeer online",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat train je met deze oefening?", a: "Een lijn volgen tussen afleiders vraagt oogvolgbewegingen en selectieve aandacht. Zoals bij elk denkspel word je vooral beter in het spel zelf." },
        { q: "Waarom mag je de lijn niet met je vinger volgen?", a: "Met je vinger is het veel makkelijker: die houdt de plek vast terwijl je ogen afdwalen. De bedoeling is dat alleen je blik de route vasthoudt." },
        { q: "Zijn dit oefeningen voor kinderen?", a: "Werkbladen voor visuele waarneming op de basisschool oefenen iets anders. Dit spel is voor volwassenen: tientallen kruisende lijnen, lussen en een timer." },
        { q: "Is dit spel gratis?", a: "Ja, het is een van de gratis spellen van Brainura, zonder advertenties." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (sommen met plaatjes) ─────────────────────────
  {
    key: "mathmoji",
    slug: "sommen-met-plaatjes",
    name: "Mathmoji",
    blurb: "Sommen met plaatjes: ontdek wat elk symbool waard is en los de laatste regel op.",
    page: {
      title: "Sommen met plaatjes: rekenraadsels met emoji",
      description:
        "Sommen met plaatjes voor volwassenen: vind het getal achter elk symbool en los de laatste som op. Een voorbeeld met antwoord en de bekende valkuilen.",
      h1: "Sommen met plaatjes: het spel ‘Mathmoji’",
      cluster: "sommen met plaatjes · rekenraadsels · emoji-rekenpuzzel",
      lead:
        "Een paar sommen waarin symbolen de plaats van getallen innemen. Ontdek wat elk plaatje waard is en los de laatste regel op. Zulke raadsels gaan rond op sociale media; in Brainura heet het spel ‘Mathmoji’.",
      howToPlay: [
        { title: "Kijk", text: "Elk symbool staat voor een bepaald getal." },
        { title: "Los stap voor stap op", text: "Begin bij de som met één onbekende en vul dan in." },
        { title: "Antwoord", text: "Los de laatste regel op en kies het goede antwoord." },
      ],
      sections: [
        {
          id: "voorbeeld",
          h2: "Sommen met plaatjes: een voorbeeld met antwoord",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Er is maar één soort symbool, dus een appel is **10** waard." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + twee bananen = 18, dus een banaan is **4** waard." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "methode",
          h2: "De methode in vier stappen",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zoek de makkelijkste regel", text: "Die met één soort symbool, of met twee symbolen waarvan je er één al kent." },
                { title: "Schrijf de waarde op", text: "In je hoofd of op papier: 🍎 = 10. Vertrouw niet op je gevoel." },
                { title: "Vul in", text: "Zet de gevonden waarde in de andere regels: elke regel heeft nu een onbekende minder." },
                { title: "Lees de laatste regel opnieuw", text: "Check tekens, aantal symbolen en wat er gevraagd wordt voor je een antwoord kiest." },
              ],
            },
            {
              t: "p",
              text: "Het is dezelfde aanpak als bij stelsels van vergelijkingen op school, alleen met fruit en dieren in plaats van x en y. Wie hem stap voor stap volgt, maakt veel minder fouten dan wie op het oog gokt.",
            },
          ],
        },
        {
          id: "valkuilen",
          h2: "Zo trap je niet in de valkuilen",
          blocks: [
            {
              t: "p",
              text: "De foute antwoorden zijn niet willekeurig: ze komen uit typische fouten. Een te makkelijk antwoord is het checken waard:",
            },
            {
              t: "ul",
              items: [
                "**verwisseld teken**: + gelezen als −;",
                "**vergeten factor**: een symbool één keer geteld in plaats van twee keer;",
                "een antwoord dat **één te groot of te klein** is;",
                "**verwisselde waarden** van twee symbolen.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Bij sommige puzzels is de vraag omgedraaid: dan gaat het om de waarde van een symbool of om het ontbrekende teken in de som. Lees eerst wat er gevraagd wordt, reken dan.",
            },
          ],
        },
        {
          id: "sociale-media",
          h2: "Waarom deze rekenraadsels zo vaak gedeeld worden",
          blocks: [
            {
              t: "p",
              text: "Sommen met plaatjes lijken een grap, maar het is echte algebra: elk symbool is een variabele en de oplossing is dezelfde substitutie als op school. Eenvoudige plaatjes en een venijnige laatste regel: daarom worden ze gedeeld en wordt er over het antwoord gediscussieerd.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Moet je goed zijn in wiskunde?", a: "Nee. De sommen zijn eenvoudig, de moeilijkheid zit in goed lezen en stapsgewijze logica." },
        { q: "Zijn dit rekenraadsels voor kinderen?", a: "De eerste levels haalt iedereen, maar daarna zijn de venijnigere puzzels voor volwassenen bedoeld: valkuilen in de antwoorden en omgedraaide vragen." },
        { q: "Is ‘Mathmoji’ gratis?", a: "Het is een Premium-spel, inbegrepen in het Premium-abonnement." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Rekenslang ─────────────────────────
  {
    key: "math-snake",
    slug: "rekenslang",
    name: "Rekenslang",
    blurb: "Stuur de slang naar de goede uitkomst: een fout getal maakt het spel af.",
    page: {
      title: "Rekenslang: het snake spel met sommen",
      description:
        "De Rekenslang is het snake spel met sommen: stuur de slang naar de goede uitkomst, een fout getal maakt het spel af. Regels en tips voor dit rekenspel online.",
      h1: "Rekenslang: snake met sommen",
      cluster: "rekenslang · snake spel · rekenspellen online",
      lead:
        "Het klassieke snake spel met één twist: boven het speelveld staat een som en de slang moet de goede uitkomst opeten. Hap je in het verkeerde getal, dan is het spel uit.",
      howToPlay: [
        { title: "Reken", text: "Los de som in het wolkje op." },
        { title: "Stuur", text: "Met de pijltjestoetsen stuur je de slang naar de goede uitkomst." },
        { title: "Geen fouten", text: "Een fout getal maakt het spel meteen af." },
        { title: "Groei", text: "Elk goed antwoord brengt een nieuwe som en een langere slang. Via de randen kom je aan de andere kant uit, maar in je eigen staart bijten mag niet." },
      ],
      sections: [
        {
          id: "twee-taken",
          h2: "De Rekenslang: twee taken tegelijk",
          blocks: [
            {
              t: "p",
              text: "Het spel dwingt je tegelijk te rekenen en een route te plannen. Even stilstaan om na te denken kan niet: de slang beweegt altijd, dus het antwoord moet komen terwijl je al stuurt. Verderop worden de sommen moeilijker en de slang sneller en langer.",
            },
            {
              t: "p",
              text: "Daarom gaat hier vaker de route mis dan de som: terwijl je de uitkomst zoekt, moet je weten waar kop en staart zijn en welke weg naar het goede getal nog vrij is. Hoofdrekenen en plannen vechten om dezelfde aandacht.",
            },
            {
              t: "compare",
              good: { title: "Te herstellen", items: ["Een verkeerde bocht", "Een lange omweg", "Door de rand gaan"] },
              bad: { title: "Spel uit", items: ["Een fout getal opeten", "In je eigen staart bijten"] },
            },
            shot("Rekenslang", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tips",
          h2: "Rekenspellen online: tips voor het snake spel",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Eerst rekenen, dan sturen", text: "Een verkeerde bocht herstel je, een fout getal niet." },
                { title: "Gebruik de randen", text: "Aan de ene kant eruit en aan de andere kant erin is vaak de kortste weg." },
                { title: "Let op je staart", text: "Als de slang groeit, leg je bochten zo dat er ruimte blijft voor de volgende." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-spel",
              text: "Premium-spellen zitten in het Premium-abonnement. Een goed begin is ‘Snel rekenen’, de gratis training in hoofdrekenen.",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat voor rekenwerk zit erin?", a: "Snel hoofdrekenen, dat moeilijker wordt naarmate het spel vordert." },
        { q: "Wat is het verschil met het gewone snake spel?", a: "De besturing is hetzelfde, maar er is maar één goed ‘voer’: de juiste uitkomst van de som. Elk ander getal maakt het spel af, dus eerst rekenen, dan sturen." },
        { q: "Is de Rekenslang gratis?", a: "Het is een Premium-spel, inbegrepen in het Premium-abonnement. Het gratis alternatief is ‘Snel rekenen’." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spiegellezen (spiegelschrift) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "spiegelschrift-lezen",
    name: "Spiegellezen",
    blurb: "Lees een gespiegelde tekst en beantwoord een vraag.",
    page: {
      title: "Spiegelschrift lezen: zo lees je het sneller",
      description:
        "Een korte tekst in spiegelschrift of ondersteboven, en dan een vraag. Waarom spiegelschrift moeilijk leest en hoe je het sneller leest.",
      h1: "Spiegelschrift lezen: gespiegelde en omgedraaide tekst",
      cluster: "spiegelschrift · spiegellezen · achterstevoren lezen",
      lead:
        "Een korte tekst staat in spiegelschrift, alsof je hem in een spiegel ziet. Lees hem voor de tijd om is en beantwoord een vraag. Het spel heeft een zusje, ‘Ondersteboven lezen’, waarin de tekst op zijn kop staat.",
      howToPlay: [
        { title: "Lees", text: "Lees de gespiegelde tekst aandachtig. Je hebt zoveel tijd als je level toelaat." },
        { title: "Antwoord", text: "Beantwoord een vraag over wat je hebt gelezen." },
        { title: "Groei", text: "Op hoge levels vervagen sommige woorden, schuiven de letters dichter op elkaar en helt de tekst." },
      ],
      sections: [
        {
          id: "waarom-lastig",
          h2: "Waarom spiegelschrift lezen moeilijk is",
          blocks: [
            { t: "p", text: "Een ervaren lezer herkent een heel woord in één blik. Spiegel je de tekst, dan valt die shortcut weg:" },
            {
              t: "ul",
              items: [
                "letters als **b** en **d**, **p** en **q** veranderen in elkaar;",
                "de vertrouwde vormen van woorden verdwijnen;",
                "je ogen moeten van rechts naar links.",
              ],
            },
            {
              t: "p",
              text: "Achterstevoren lezen gaat daarom eerst traag: je leest bijna letter voor letter, en daarna versnel je naarmate de gespiegelde vormen vertrouwd worden. Omdat er na de tekst vragen komen, is ontcijferen niet genoeg: je moet de inhoud vasthouden terwijl je aandacht bij de letters is.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Probeer het zonder app",
              text: "Schrijf je naam op een papiertje, houd het met de beschreven kant tegen een raam of voor een spiegel en lees het spiegelbeeld hardop. Doe daarna hetzelfde met een langere zin. Meestal gaat het eerste woord stroef, en na een paar seconden begint je oog de gespiegelde letters te pakken: precies wat het spel traint, maar dan thuis.",
            },
            shot("Spiegellezen", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "spiegelschrift",
          h2: "Spiegelschrift: van Leonardo da Vinci tot dit spel",
          blocks: [
            {
              t: "quote",
              text: "De beroemdste meester van het spiegelschrift is Leonardo da Vinci: hij vulde zijn notitieboeken met gespiegeld handschrift, van rechts naar links.",
            },
            {
              t: "table",
              head: ["Spel", "Hoe de tekst gedraaid is", "Toegang"],
              rows: [
                ["**Ondersteboven lezen**", "Op zijn kop", "Gratis"],
                ["**Dit spel**", "Gespiegeld van links naar rechts", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Bij kinderen die leren schrijven komt het omdraaien van letters en spiegelschrift vaak voor en gaat het meestal vanzelf over. Maak je je zorgen, praat dan met een specialist (logopedist, leerkracht of huisarts): dit spel zegt daar niets over.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Zo lees je gespiegelde tekst sneller",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begin rechts", text: "Zoek het begin van de regel en lees in blokjes van twee of drie woorden." },
                { title: "Leun op de betekenis", text: "Is het onderwerp duidelijk, dan raad je veel woorden aan hun eerste letters." },
                { title: "Ga niet terug", text: "Lees door: de vragen gaan over de kern, niet over elk woord." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "En hoe snel lees je een gewone tekst?",
              text: "Doe de gratis leessnelheid test: woorden per minuut en een check op begrip.",
              button: "Naar de test",
            },
          ],
        },
      ],
      faq: [
        { q: "Heeft het zin om gespiegeld lezen te oefenen?", a: "Het is een leuke manier om een vaardigheid die automatisch is geworden weer moeilijk te maken, en met oefening lees je sneller. Bewijs dat het lezen of denken in het algemeen verbetert is er niet: zie het als een uitdaging." },
        { q: "Wat is het verschil met spiegelschrift schrijven?", a: "Het zijn twee kanten van hetzelfde: bij spiegelschrift schrijf je met gespiegeld handschrift, zoals Leonardo; hier lees je zo'n tekst." },
        { q: "Is achterstevoren lezen hetzelfde?", a: "Bijna. Achterstevoren lezen betekent meestal woorden van achter naar voren lezen; hier is de hele tekst gespiegeld, dus ook de letters zelf zijn omgedraaid." },
        { q: "Zijn de leesspellen gratis?", a: "‘Ondersteboven lezen’ is gratis, dit spel hoort bij Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-test",
    name: "Bourdon-test",
    blurb: "De doorstreeptest van Bourdon als spel: vind en tel alle doelen in het raster.",
    page: {
      title: "Bourdon-test: een concentratietest als spel",
      description:
        "De Bourdon-test als concentratiespel: tel letters, cijfers, dobbelsteenogen of sterrenbeelden. Waar de test vandaan komt en hoe je fouten vermijdt.",
      h1: "Bourdon-test: de klassieke concentratietest als spel",
      cluster: "concentratietest · doorstreeptest · aandachtstest",
      lead:
        "Een klassieke concentratietest in spelvorm: in Brainura heb je een raster vol tekens en één doel. Loop het raster zorgvuldig door, tel elke keer dat het doel voorkomt en kies het goede aantal voordat de tijd om is.",
      howToPlay: [
        { title: "Bekijk het doel", text: "Boven het raster staat een letter, een cijfer, een dobbelsteenvlak of een sterrenbeeld." },
        { title: "Zoek en tel", text: "Tel elke keer dat het doel in het raster voorkomt." },
        { title: "Kies het aantal", text: "Kies het juiste totaal uit de antwoorden." },
        { title: "Op tijd", text: "Antwoord voor de tijd om is. Op hoge levels zijn de rasters voller en de tekens meer gelijk." },
      ],
      sections: [
        {
          id: "modi",
          h2: "Vier modi",
          blocks: [
            {
              t: "table",
              head: ["Modus", "Wat je telt", "Waar de moeilijkheid zit"],
              rows: [
                ["**Letters**", "De doelletter", "Lijkende letters, zoals b en d"],
                ["**Cijfers**", "Het doelcijfer", "Lijkende cijfers, zoals 6 en 9"],
                ["**Dobbelsteen**", "Eén dobbelsteenvlak", "Vijf en zes ogen in één blik uit elkaar houden"],
                ["**Sterrenbeelden**", "Een patroon van sterren", "Patronen in plaats van tekens"],
              ],
            },
            shot("Bourdon-test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "wat-is-het",
          h2: "Wat is de Bourdon-test?",
          blocks: [
            {
              t: "p",
              text: "De taak gaat terug op de Franse psycholoog **Benjamin Bourdon**, die aan het eind van de negentiende eeuw een proef beschreef waarin je letters doorstreept. Varianten ervan, de **doorstreeptests**, worden in de psychologie nog steeds gebruikt om te kijken hoe volgehouden en selectief iemands aandacht is: hoe gelijkmatig iemand het materiaal doorloopt zonder doelen over te slaan of verkeerde aan te strepen.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Een spel, geen onderzoek",
              text: "Bij de psycholoog is het een meetinstrument met een strikte procedure. Hier is het een oefenspel voor volwassenen: als concentratietest zegt de uitslag niets.",
            },
          ],
        },
        {
          id: "familie",
          h2: "Van Bourdon-Vos tot d2: een familie van doorstreeptests",
          blocks: [
            {
              t: "p",
              text: "Na Bourdon zijn er veel vergelijkbare taken bedacht. In Nederland en België is vooral de Bourdon-Vos-test bekend, een bewerking voor kinderen met groepjes stippen. Alle varianten hebben dezelfde opbouw: veel materiaal om door te lopen, weinig doelen tussen lijkende tekens en een tijd die doorloopt.",
            },
            {
              t: "table",
              head: ["Taak", "Wat je zoekt"],
              rows: [
                ["**Letters doorstrepen**", "Eén of twee letters in rijen gedrukte letters"],
                ["**Bourdon-Vos**", "Groepjes van vier stippen tussen groepjes van drie en vijf"],
                ["**d2-test**", "De letter d met twee streepjes tussen d's en p's met een ander aantal streepjes"],
                ["**Dit spel**", "Letters, cijfers, dobbelsteenvlakken of sterrenbeelden, geteld in plaats van doorgestreept"],
              ],
              note: "In de psychologie worden deze taken volgens strikte regels afgenomen; in het spel dienen ze alleen om te oefenen.",
            },
          ],
        },
        {
          id: "zonder-fouten",
          h2: "Zo doe je een aandachtstest zonder fouten",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Volg een vaste route", text: "Regel voor regel, zoals bij lezen. Sprongen door het raster zijn de eerste oorzaak van overslaan en dubbel tellen." },
                { title: "Tel onderweg", text: "Houd de telling gaandeweg bij, in plaats van het totaal in één blik te willen zien." },
                { title: "Check de lijkende tekens", text: "Een snelle tweede blik kost minder dan een fout antwoord." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Nog een klassieke aandachtsoefening",
              text: "De Stroop-test: kies de kleur, niet het woord, en meet je interferentie-effect.",
              button: "Probeer online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat meet een doorstreeptest?", a: "Volgehouden en selectieve aandacht: het vermogen om lang en precies naar een doel te zoeken tussen afleidende tekens. De spelversie is om te oefenen, niet om te meten." },
        { q: "Wat is de Bourdon-Vos-test?", a: "Een Nederlandse bewerking van de Bourdon-test voor kinderen, met groepjes stippen in plaats van letters. Hij wordt door professionals afgenomen; dit spel is iets anders en bedoeld voor volwassenen." },
        { q: "Is dit spel gratis?", a: "Het is een Premium-spel, inbegrepen in het Premium-abonnement." },
      ],
      updated: U,
    },
  },
];
