// Portaalartikelen in het Nederlands, pakket 1 (PORTAL_PLAN §11, 02.12.2026): Werkgeheugen, Dunning-Krugereffect,
// Pomodoro techniek. Kernen — docs/growth/seo/pages/learn/<key>.nl.md. Feiten en bronnen zoals EN/FR.
// Tekst vanaf nul in het Nederlands geschreven op basis van de inhoud, niet vertaald.
// 🔒 Thematische grens (§9.2): geheugenstoornissen en ADHD — alleen één zin ‘bespreek het met een professional’.

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};


export const NL_ARTICLES_2: Article[] = [
  // ───────────────────────────── Werkgeheugen ─────────────────────────────
  {
    key: "working-memory",
    slug: "werkgeheugen",
    name: "Werkgeheugen",
    blurb: "Wat het werkgeheugen is, hoe het model van Baddeley het uitlegt en hoeveel erin past.",
    title: "Werkgeheugen: wat is het, hoe werkt het, trainen",
    description:
      "Het werkgeheugen is het kladblok van het denken: een paar dingen, een paar seconden vastgehouden terwijl je ermee werkt. Model van Baddeley en capaciteit.",
    h1: "Werkgeheugen: wat is het en hoe werkt het",
    cluster: "wat is werkgeheugen · kortetermijngeheugen · capaciteit · werkgeheugen trainen",
    lead:
      "Het werkgeheugen is een klein bureau in je hoofd waarop je informatie een paar seconden vasthoudt terwijl je er iets mee doet: uit je hoofd rekenen, de aanwijzingen van de navigatie volgen, de draad van een gesprek niet kwijtraken. Er past weinig op, en toch gaat bijna alles waar je aan denkt erlangs.",
    takeaways: [
      "**Dit geheugen** houdt een beetje informatie een paar seconden vast en laat je ermee werken. Het kortetermijngeheugen bewaart alleen; het werkgeheugen bewaart en verwerkt.",
      "De bekendste uitleg is het **model van Baddeley en Hitch**: een ‘centrale verwerker’ stuurt de aandacht, aparte opslagplaatsen houden klanken en woorden en beelden en plekken vast, en een episodische buffer voegt alles samen.",
      "De capaciteit is klein: het klassieke getal is **7 ± 2** elementen, recenter onderzoek komt op **ongeveer 4** betekenisvolle eenheden.",
      "Trainen op zulke taken maakt je beter in precies die taken. Bewijs dat het intelligentie of schoolprestaties verhoogt, is er nauwelijks.",
      "Wil je het jouwe testen? De modus ‘cijfers achterstevoren’ in de [geheugentest](/cognitieve-tests/geheugentest) is daar de klassieke taak voor.",
    ],
    sections: [
      {
        id: "wat-is-het",
        h2: "Wat is werkgeheugen? Simpel uitgelegd",
        blocks: [
          {
            t: "p",
            text: "Het is het deel van je geheugen waarmee je denkt. Je leest deze zin tot het eind en weet nog hoe hij begon: dat is het werkgeheugen aan het werk. Je hoort een telefoonnummer en houdt het vast tot je het hebt ingetoetst: ook dat.",
          },
          {
            t: "p",
            text: "De Britse psychologen **Alan Baddeley en Graham Hitch** introduceerden het begrip in zijn huidige betekenis in 1974. Hun idee: het brein onthoudt niet alleen kort, het houdt informatie ‘aan’ om te redeneren, te begrijpen en te leren. Daarom wordt het vaak vergeleken met een **kladblok** of een **werkblad**.",
          },
          { t: "h3", text: "Voorbeelden uit het dagelijks leven" },
          {
            t: "ul",
            items: [
              "**Hoofdrekenen:** om 17 met 4 te vermenigvuldigen houd je 40 vast terwijl je er 28 bij optelt.",
              "**Recept:** onthouden ‘twee eieren, kloppen, dan de bloem’ terwijl je handen vol zitten.",
              "**Route:** ‘tweede links, bij de apotheek rechts’, en het niet vergeten voor de apotheek.",
              "**Gesprek:** de vraag van de ander vasthouden terwijl die zijn zin afmaakt.",
              "**Lezen:** een lange zin vol bijzinnen volgen en het einde aan het begin koppelen.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Alle voorbeelden hebben één ding gemeen: je hebt de informatie **seconden of minuten** nodig, daarna mag ze weg. Wat je over een week nodig hebt, moet naar het langetermijngeheugen.",
          },
        ],
      },
      {
        id: "model-baddeley",
        h2: "Hoe het in elkaar zit: het model van Baddeley en Hitch",
        blocks: [
          {
            t: "p",
            text: "Het model uit 1974 verdeelt het systeem in een sturend deel en twee opslagplaatsen. In 2000 voegde Baddeley een vierde onderdeel toe, de episodische buffer. Het is nog altijd het bekendste model in psychologieboeken, en daar komt de gangbare uitleg vandaan waarom de capaciteit zo beperkt is.",
          },
          {
            t: "table",
            caption: "De vier onderdelen van het model van Baddeley",
            head: ["Onderdeel", "Wat het doet", "Voorbeeld"],
            rows: [
              ["Centrale verwerker", "Stuurt de aandacht, wisselt tussen taken, beslist wat in de opslag komt. Slaat zelf bijna niets op.", "Besluiten niet naar de radio te luisteren terwijl je wisselgeld telt"],
              ["Fonologische lus", "Houdt klanken en woorden een paar seconden vast en ververst ze door ze in gedachten te herhalen (de innerlijke stem).", "Een telefoonnummer zachtjes voor jezelf herhalen"],
              ["Visueel-ruimtelijk schetsblok", "Houdt beelden, vormen en plekken vast: het visuele en ruimtelijke geheugen.", "Je voorstellen waar je auto staat of een figuur in je hoofd draaien"],
              ["Episodische buffer (sinds 2000)", "Voegt klank, beeld en betekenis samen tot een episode en vormt de brug naar het langetermijngeheugen.", "Een korte scène terughalen: wie zei wat en waar"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schema van het model van Baddeley: bovenaan de centrale verwerker, daaronder de fonologische lus, de episodische buffer en het visueel-ruimtelijk schetsblok, onderaan het langetermijngeheugen",
            caption: "Het meercomponentenmodel van Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с нидерландскими подписями: «Centrale verwerker» сверху; «Fonologische lus», «Episodische buffer», «Visueel-ruimtelijk schetsblok» в ряд; полоса «Langetermijngeheugen» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Waarom die indeling? Omdat de delen elkaar verschillend storen. Wie hardop één woord herhaalt, onthoudt een lijst woorden veel slechter, maar een patroon bijna net zo goed. Een bewegend punt met je ogen volgen stoort juist het ruimtelijke geheugen meer dan het verbale. Daaruit volgt dat **verbaal** en **visueel-ruimtelijk** materiaal elk een eigen opslag hebben, met daarboven een gezamenlijke verwerker.",
          },
        ],
      },
      {
        id: "kortetermijngeheugen",
        h2: "Werkgeheugen en kortetermijngeheugen: het verschil",
        blocks: [
          {
            t: "p",
            text: "Deze soorten geheugen worden vaak door elkaar gehaald. Ze overlappen, maar ze zijn niet hetzelfde. Het kortetermijngeheugen dient om te **vasthouden**, het werkgeheugen om te **vasthouden en verwerken**, het langetermijngeheugen om te **bewaren**.",
          },
          {
            t: "table",
            head: ["", "Kortetermijngeheugen", "Werkgeheugen", "Langetermijngeheugen"],
            rows: [
              ["Wat het doet", "Houdt kort vast", "Houdt vast en verwerkt", "Bewaart voor later"],
              ["Hoe lang", "Seconden", "Seconden, zolang je de informatie vasthoudt", "Van minuten tot een leven lang"],
              ["Hoeveel past erin", "Weinig elementen", "Weinig elementen (ongeveer 4 eenheden)", "Geen praktische grens gevonden"],
              ["Typische taak", "7 cijfers herhalen zoals je ze hoorde", "7 cijfers achterstevoren herhalen", "Je herinneren wat je gisteren ontbeten hebt"],
            ],
            note: "Veel onderzoekers zien het kortetermijngeheugen niet als apart systeem, maar als het ‘opslagdeel’ van het werkgeheugen.",
          },
          {
            t: "cta",
            href: "/cognitieve-tests/geheugentest",
            title: "Vooruit of achterstevoren: probeer beide modi",
            text: "De geheugentest heeft cijfers, cijfers achterstevoren (precies het ‘kladblok’) en een raster (ruimtelijk). Twee minuten, zonder registratie.",
            button: "Naar de geheugentest",
          },
        ],
      },
      {
        id: "capaciteit",
        h2: "Capaciteit: hoeveel past er op het bureau?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementen, de klassieke schatting van George Miller (1956)" },
              { value: "≈ 4", label: "eenheden, de schatting van Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "In 1956 merkte George Miller op dat mensen ongeveer **zeven** elementen vasthouden, plus of min twee: cijfers, letters of woorden. Het ‘magische getal zeven’ werd een van de meest geciteerde ideeën uit de psychologie.",
          },
          {
            t: "p",
            text: "Later bleek zeven ruim bemeten. Als je de elementen niet in gedachten mag herhalen en niet tot grotere stukken mag groeperen, ligt de grens dichter bij **drie tot vijf eenheden**; Nelson Cowan vatte samen: ongeveer vier. Een eenheid is alles wat vertrouwd is: K-L-M-N-S zijn vijf letters, maar maar twee eenheden als je ze als KLM en NS leest.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Waarom groeperen helpt",
            text: "Niet voor niets worden telefoon- en kaartnummers in groepjes gedrukt. Een lange reeks in vertrouwde stukken hakken is de eenvoudigste manier om meer op hetzelfde kleine bureau te krijgen.",
          },
          {
            t: "p",
            text: "Hoe lang blijft de informatie? Zonder herhalen **een paar seconden**: zodra je aandacht verschuift, vervaagt de inhoud of wordt hij door nieuwe verdrongen. Zolang je herhaalt, blijft hij.",
          },
        ],
      },
      {
        id: "trainen",
        h2: "Kun je je werkgeheugen trainen? En hoe?",
        blocks: [
          {
            t: "p",
            text: "Hier lopen populaire artikelen en onderzoek uit elkaar. Wie zulke taken oefent, wordt betrouwbaar beter **in precies die taken**. Of het voordeel overslaat naar iets anders, is de open vraag.",
          },
          {
            t: "compare",
            good: {
              title: "Wat de data bevestigen",
              items: [
                "Training verbetert de score in de geoefende taak en in heel vergelijkbare taken (nabije transfer).",
                "Technieken helpen meteen: groeperen, in gedachten herhalen, opschrijven.",
                "Ontlasten helpt: hoe minder taken om aandacht vechten, hoe meer ruimte voor wat belangrijk is.",
              ],
            },
            bad: {
              title: "Wat ze niet bevestigen",
              items: [
                "Dat zo'n training je intelligentie verhoogt.",
                "Dat het lezen, rekenen of cijfers betrouwbaar verbetert (verre transfer).",
                "Dat het effect lang blijft als je stopt met oefenen.",
              ],
            },
          },
          {
            t: "p",
            text: "Twee meta-analyses van Monica Melby-Lervåg en collega's brachten tientallen studies naar training samen. Ze vonden kortdurende vooruitgang in vergelijkbare taken, maar geen overtuigend voordeel voor intelligentie en andere vaardigheden van ‘verre transfer’. Dat sluit aan bij de bredere discussie over [je geheugen trainen en of denkspelletjes helpen](/artikelen/geheugen-trainen).",
          },
          { t: "h3", text: "Leven met een klein ‘bureau’" },
          {
            t: "steps",
            items: [
              { title: "Schrijf op", text: "Lijstjes, notities en schetsen halen informatie uit je hoofd en maken ruimte om te denken." },
              { title: "Groepeer", text: "Voeg getallen, stappen en ideeën samen tot een paar zinvolle eenheden in plaats van veel kleine." },
              { title: "Eén ding tegelijk", text: "Bij elke wissel moet de centrale verwerker de taak ‘herladen’. Blokken geconcentreerd werk helpen, zoals de [pomodoro techniek](/artikelen/pomodoro-techniek)." },
              { title: "Herhaal in gedachten", text: "Herhalen in je hoofd houdt de fonologische lus ‘vers’ voor de seconden die nodig zijn." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Het verandert geleidelijk met de leeftijd, en vermoeidheid en stress verkleinen het tijdelijk. Hinderen geheugenproblemen je dagelijks leven, bespreek het dan met je huisarts: spelletjes en tests vervangen dat niet.",
          },
        ],
      },
      {
        id: "oefeningen",
        h2: "Werkgeheugen trainen: voel de grenzen van je ‘bureau’",
        blocks: [
          {
            t: "p",
            text: "Oefeningen bouwen je brein niet om, maar laten je voelen hoe klein dat bureau is en trainen je concentratie. Elke oefening duurt een paar minuten.",
          },
          {
            t: "ul",
            items: [
              "**Cijfers achterstevoren:** een reeks cijfers bekijken en hem omgekeerd intypen. Kies in de [geheugentest](/cognitieve-tests/geheugentest) de modus ‘achterstevoren’.",
              "**Plekken op een raster:** onthouden welke vakjes oplichtten en in welke volgorde. Dat doet de rastermodus van dezelfde test, en op hetzelfde idee is het spel ‘Geheugenmatrix’ in de Brainura-app gebaseerd.",
              "**Onzichtbaar object:** in het spel ‘Vlieg’ volg je de bewegingen in je verbeelding, zonder ze te zien.",
              "**Een regel vasthouden tegen interferentie:** in de [Stroop-test](/cognitieve-tests/stroop-test) moet je de kleur noemen terwijl het woord zich opdringt om gelezen te worden.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is werkgeheugen, in eenvoudige woorden?",
        a: "Een kladblok in je hoofd: de paar dingen die je op dit moment vasthoudt om ze te gebruiken, zoals een getal dat je aan het optellen bent of de route die je volgt.",
      },
      {
        q: "Is werkgeheugen hetzelfde als kortetermijngeheugen?",
        a: "Niet helemaal. Het kortetermijngeheugen houdt informatie kort vast, het werkgeheugen houdt haar vast en laat je ermee werken. Veel onderzoekers zien het eerste als een deel van het tweede.",
      },
      {
        q: "Wat is een normaal werkgeheugen?",
        a: "Bij de meeste volwassenen passen er ongeveer vier betekenisvolle eenheden in als je niet in gedachten mag herhalen of groeperen. Het oude ‘zeven plus of min twee’ is te hoog. Bij cijfers achterstevoren komen de meeste volwassenen tot 4 à 6.",
      },
      {
        q: "Wat zegt werkgeheugen over intelligentie?",
        a: "Ze hangen samen: mensen met een groter werkgeheugen scoren gemiddeld ook hoger op intelligentietests. Maar trainen op werkgeheugentaken verhoogt de intelligentie niet, volgens de meta-analyses.",
      },
      {
        q: "Kun je je werkgeheugen trainen?",
        a: "In specifieke taken wel: met oefening gaat de score omhoog. Dat het intelligentie of schoolprestaties verhoogt, vinden de meta-analyses nauwelijks. In het dagelijks leven helpen opschrijven, groeperen en één ding tegelijk doen meer.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/cognitieve-tests/geheugentest", title: "Geheugentest", body: "Cijfers, cijfers achterstevoren en raster: ontdek je geheugenspan." },
      { href: "/artikelen/geheugen-trainen", title: "Geheugen trainen", body: "Wat onderzoek naar breintraining echt laat zien." },
      { href: "/artikelen/pomodoro-techniek", title: "Pomodoro techniek", body: "Timer en blokken geconcentreerd werk: minder taakwisselingen." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Dunning-Krugereffect ─────────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-effect",
    name: "Dunning-Krugereffect",
    blurb: "Waarom beginners vaak te zelfverzekerd zijn, en waarom sommige onderzoekers het effect een statistische illusie vinden.",
    title: "Dunning-Krugereffect: uitleg, grafiek en kritiek",
    description:
      "Het Dunning-Krugereffect simpel uitgelegd: het onderzoek uit 1999, de echte grafiek versus ‘Mount Stupid’, de kritiek en een mini-test om zelf te doen.",
    h1: "Dunning-Krugereffect: wat het is en of het echt bestaat",
    cluster: "dunning kruger effect · Mount Stupid · voorbeelden · zelfoverschatting",
    lead:
      "Het Dunning-Krugereffect beschrijft de waarneming dat mensen met de zwakste resultaten in een taak die vaak overschatten, terwijl de besten ze iets onderschatten. David Dunning en Justin Kruger beschreven het in een studie uit 1999, en het is tegelijk heel beroemd en heel omstreden.",
    takeaways: [
      "Simpel gezegd: **hoe minder je van iets weet, hoe moeilijker je ziet hoe weinig je weet**, omdat je een prestatie beoordeelt met dezelfde vaardigheid waarmee je haar levert.",
      "In de studie uit 1999 zat het zwakste kwart gemiddeld rond het **12e percentiel**, maar schatte zich rond het **62e** in.",
      "De beroemde curve met ‘**Mount Stupid**’ en het ‘dal van de wanhoop’ **komt niet uit het onderzoek**. De echte grafiek is eenvoudiger.",
      "Sommige onderzoekers zien het effect als **grotendeels een statistisch artefact**, anderen vinden een echt maar kleiner effect. Over één ding zijn ze het eens: het wordt meestal overdreven.",
      "Doe de [mini-test hieronder](#autotest): schat eerst je score, vergelijk dan.",
    ],
    sections: [
      {
        id: "wat-is-het",
        h2: "Wat is het Dunning-Krugereffect? Simpel uitgelegd",
        blocks: [
          {
            t: "p",
            text: "Simpel gezegd is het een **denkfout in de zelfinschatting**, een bijzondere vorm van zelfoverschatting. Wie een vaardigheid mist, schat zijn eigen resultaat vaak boven het gemiddelde in. De auteurs verklaarden dat met een ‘dubbele last’: de kennis die je nodig hebt om een taak goed te doen, is dezelfde kennis die je nodig hebt om te merken dat je haar slecht doet.",
          },
          {
            t: "p",
            text: "Het gaat niet over intelligentie in het algemeen, en ook niet over ‘domme mensen die zich slim wanen’. Ieder van ons is in de meeste dingen een beginner. Het effect beschrijft hoe iedereen zich in zichzelf kan vergissen waar hij weinig ervaring heeft. Verderop lees je ook wat je eraan kunt doen.",
          },
          {
            t: "quote",
            text: "Onwetendheid wekt vaker zelfvertrouwen dan kennis.",
            cite: "Charles Darwin, ‘De afstamming van de mens’ (1871): met deze zin opent het artikel van Kruger en Dunning",
          },
          { t: "h3", text: "Voorbeelden van het Dunning-Krugereffect" },
          {
            t: "ul",
            items: [
              "**Net geslaagde automobilisten** voelen zich na een paar weken behoorlijk zeker: ze zijn de situaties die het tegendeel zouden laten zien nog niet tegengekomen.",
              "**Wie net heeft leren schaken**, verslaat vrienden en verwacht op de club te winnen, waar blijkt hoeveel hij niet zag.",
              "**In de eerste maand van een nieuwe baan** lijkt het eigen rapport uitstekend; de ervaren collega ziet gaten die een nieuwkomer nog niet kon zien.",
              "**De andere kant:** voor een expert lijkt een taak voor iedereen makkelijk, dus plaatst hij zich maar net boven het gemiddelde.",
            ],
          },
        ],
      },
      {
        id: "onderzoek",
        h2: "Waar het vandaan komt: het onderzoek uit 1999",
        blocks: [
          {
            t: "p",
            text: "In 1999 publiceerden Justin Kruger en David Dunning van Cornell University het artikel ‘Unskilled and Unaware of It’ (‘Onbekwaam en zich er niet van bewust’). In vier studies maakten studenten tests over **humor, logica en Engelse grammatica** en schatten daarna in hoe goed ze het hadden gedaan vergeleken met anderen.",
          },
          {
            t: "p",
            text: "Dunning vertelde dat het idee kwam van een nieuwsbericht uit 1995: een bankrover had zijn gezicht met citroensap ingesmeerd in de overtuiging dat hij zo onzichtbaar werd voor camera's. Het verhaal maakt indruk, maar het onderzoek gaat over gewone studenten en gewone tests.",
          },
          {
            t: "bars",
            title: "Het zwakste kwart bij Kruger en Dunning (1999)",
            unit: "percentiel",
            items: [
              { label: "Hun echte resultaat", value: 12 },
              { label: "Waar ze zichzelf plaatsten", value: 62, highlight: true },
            ],
            note: "Gemiddelde van de studies, zoals in de samenvatting van het artikel. De besten onderschatten juist hun positie een beetje.",
          },
          {
            t: "p",
            text: "In een van de experimenten verbeterde een korte logicatraining bij de zwakste deelnemers zowel het resultaat als de nauwkeurigheid van hun zelfinschatting. Dat is het belangrijkste argument van de auteurs dat de overschatting voortkwam uit gebrek aan vaardigheid, niet uit de wens om goed voor de dag te komen.",
          },
        ],
      },
      {
        id: "grafiek",
        h2: "De Dunning-Kruger-grafiek: de echte en ‘Mount Stupid’",
        blocks: [
          {
            t: "p",
            text: "Zoek je de grafiek van het Dunning-Krugereffect, dan vind je een spectaculaire curve: het zelfvertrouwen schiet omhoog naar ‘Mount Stupid’, stort in in het ‘dal van de wanhoop’ en klimt langzaam naar deskundigheid. Een mooi beeld van leren, maar **het onderzoek vond iets anders**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Het onderzoek liet zien dat zelfvertrouwen eerst steil stijgt en dan instort.",
                fact: "Iedereen is één keer gemeten. De grafiek toont twee lijnen over vier vaardigheidsgroepen: het echte resultaat stijgt steil, de zelfinschatting vlak. De lijnen kruisen; er is geen berg en geen dal.",
              },
              {
                myth: "Beginners denken dat ze beter zijn dan experts.",
                fact: "De zwaksten plaatsten zich boven het gemiddelde, maar nog steeds lager dan de sterksten zichzelf plaatsten.",
              },
              {
                myth: "Het effect bewijst dat zelfverzekerde mensen onbekwaam zijn.",
                fact: "Het beschrijft een neiging in groepen, geen regel voor individuen. Veel zelfverzekerde mensen zijn bekwaam, veel beginners bescheiden.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Twee lijnen over vier kwartielen: het echte percentiel stijgt steil van ongeveer 12 naar 86, de zelfinschatting vlak van ongeveer 60 naar 75",
            caption: "De vorm van de oorspronkelijke grafiek: echt resultaat en zelfinschatting per vaardigheidskwart.",
            brief: "Тот же график, что в EN, с нидерландскими подписями: ось X — «Zwakste kwart», «2e», «3e», «Sterkste kwart»; линии «Echt resultaat» и «Zelfinschatting». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "bestaat-het",
        h2: "Bestaat het Dunning-Krugereffect echt?",
        blocks: [
          {
            t: "p",
            text: "Dat is de belangrijkste vraag, en het eerlijke antwoord is: **deels, en het is kleiner dan meestal wordt verteld**.",
          },
          { t: "h3", text: "Het argument ‘het is vooral statistiek’" },
          {
            t: "p",
            text: "In 2016 en 2017 gebruikten Edward Nuhfer en collega's **willekeurige getallen** in plaats van echte zelfinschattingen. Getekend zoals in 1999 gaf pure ruis een heel vergelijkbaar beeld: de zwakke groep ‘overschat’, de sterke ‘onderschat’. Twee gewone verschijnselen zijn genoeg: regressie naar het gemiddelde (extreme resultaten zijn deels toeval) en de gewoonte van bijna iedereen om zich iets boven het gemiddelde te plaatsen.",
          },
          {
            t: "p",
            text: "In 2020 toetsten Gilles Gignac en Marcin Zajenkowski de hypothese met methoden die die valkuil vermijden, op data van intelligentietests. Hun conclusie: het effect is **grotendeels** een artefact, het echte deel is hooguit klein.",
          },
          { t: "h3", text: "Het argument ‘er blijft iets echts over’" },
          {
            t: "p",
            text: "In 2021 verzamelden Rachel Jansen, Anna Rafferty en Tom Griffiths nieuwe data uit tests over grammatica en logica en bouwden een model dat rekening houdt met ruis en met de gewoonte ‘ik zit boven het gemiddelde’. Die twee redenen waren niet genoeg: de zwaksten **lieten zich daarnaast minder leiden door aanwijzingen** over hoe het was gegaan.",
          },
          {
            t: "compare",
            good: {
              title: "Wat bevestigd wordt",
              items: [
                "Mensen schatten hun eigen resultaat over het algemeen onnauwkeurig in.",
                "Bij de zwaksten ligt de zelfinschatting gemiddeld te hoog.",
                "Feedback en leren maken de zelfinschatting nauwkeuriger.",
              ],
            },
            bad: {
              title: "Wat niet",
              items: [
                "De spectaculaire curve met ‘Mount Stupid’.",
                "Dat de minst bekwamen het meest zelfverzekerd zijn.",
                "Etiketten plakken op individuele mensen.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Je eigen kunnen inschatten: een mini-test",
        blocks: [
          {
            t: "p",
            text: "Een groepseffect laat zich niet nabootsen bij één persoon, maar het idee kun je voelen: de indruk ‘dat ging goed’ valt niet samen met het resultaat. Maak je schatting voordat je de eerste vraag ziet.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "op-het-werk",
        h2: "Zelfinschatting op het werk: zo trap je niet in de val",
        blocks: [
          {
            t: "p",
            text: "Hoe voorkom je dat je zelfvertrouwen voor kunde aanziet? In sollicitaties en op het werk zoekt men het Dunning-Krugereffect graag bij anderen, maar het is nuttiger om het bij jezelf te zoeken. De zelfinschatting van kandidaten of collega's vergelijk je beter met een praktische opdracht dan met de zekerheid die ze uitstralen: zekerheid en kunde hangen zwakker samen dan je zou denken.",
          },
          {
            t: "steps",
            items: [
              { title: "Vergelijk met iets van buiten", text: "Cijfers, deadlines, een tweede mening. Het gevoel van zekerheid is informatie, geen bewijs." },
              { title: "Vraag om concrete feedback", text: "‘Wat zou jij veranderen?’ levert meer op dan ‘En, was het goed?’." },
              { title: "Eerst de basis, dan het oordeel", text: "Al een korte logicatraining maakte de zelfinschatting van de deelnemers in 1999 nauwkeuriger." },
              { title: "Denk ook aan de omgekeerde val", text: "Bekwame mensen onderschatten zich vaak. Je een bedrieger voelen ondanks goede resultaten is het impostorsyndroom: een ander verschijnsel." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Het is maar één van de blinde vlekken van het denken. Een andere voel je in de [Stroop-test](/cognitieve-tests/stroop-test): de truc kennen voorkomt niet dat het woord je vertraagt.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat betekent het Dunning-Krugereffect, in eenvoudige woorden?",
        a: "Wie nog weinig van iets weet, overschat zich vaak, ook omdat je fouten alleen opmerkt met dezelfde vaardigheid waarmee je ze vermijdt.",
      },
      {
        q: "Wat is een voorbeeld van het Dunning-Krugereffect?",
        a: "Een net geslaagde automobilist die zich na een paar weken een meester achter het stuur voelt; een beginnende schaker die zeker is van winst op de club; een nieuwe collega die trots is op een rapport vol gaten die hij nog niet ziet. Het is een neiging in groepen, geen diagnose en geen reden voor etiketten.",
      },
      {
        q: "Bestaat het Dunning-Krugereffect echt?",
        a: "Deels. Simulaties laten zien dat het klassieke beeld grotendeels voortkomt uit statistische ruis en de gewoonte om je boven het gemiddelde te plaatsen. Sommige studies vinden bij de zwaksten toch een kleiner, echt effect.",
      },
      {
        q: "Bestaat ‘Mount Stupid’?",
        a: "Nee. Het is een populaire illustratie, geen resultaat van het onderzoek uit 1999: iedereen is één keer gemeten, en de grafiek heeft geen berg en geen dal.",
      },
      {
        q: "Wat is het tegenovergestelde van het Dunning-Krugereffect?",
        a: "De andere kant van dezelfde grafiek: de bekwaamsten onderschatten zich iets, omdat ze aannemen dat wat voor hen makkelijk is, voor iedereen makkelijk is. Het wordt soms verward met het impostorsyndroom, maar dat is iets anders.",
      },
      {
        q: "Wat kun je tegen het effect doen?",
        a: "Het gevoel ‘dat ging goed’ naast een objectief resultaat leggen, om concrete feedback vragen en eerst de basis leren voordat je je eigen werk beoordeelt.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/cognitieve-tests/stroop-test", title: "Stroop-test", body: "Hoe automatisch lezen het wint van je bedoeling." },
      { href: "/artikelen/geheugen-trainen", title: "Geheugen trainen", body: "Nog een populaire bewering naast de data gelegd." },
      { href: "/artikelen/werkgeheugen", title: "Werkgeheugen", body: "Het kleine kladblok waar elke gedachte langs gaat." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Pomodoro techniek ─────────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-techniek",
    name: "Pomodoro techniek",
    blurb: "Een gratis pomodoro timer online en hoe de techniek werkt: stappen, studeren, onderzoek naar pauzes.",
    title: "Pomodoro techniek: timer online en uitleg",
    description:
      "Gratis pomodoro timer zonder registratie: 25 minuten werk, 5 pauze, een lange pauze na 4 rondes. Hoe de pomodoro techniek werkt en voor wie niet.",
    h1: "Pomodoro techniek en pomodoro timer",
    cluster: "pomodoro techniek · pomodoro methode · pomodoro timer · studeren",
    lead:
      "Druk op ‘Start’ en werk 25 minuten aan één ding. Gaat de timer af, dan 5 minuten pauze. Na vier rondes wordt de pauze langer. Dat is de hele pomodoro techniek; de timer hieronder telt voor je, gratis en zonder registratie.",
    tool: "pomodoro-timer",
    takeaways: [
      "De **pomodoro methode** verdeelt werk in **blokken van 25 minuten** (‘pomodoro's’) met **pauzes van 5 minuten** en elke vier blokken een **pauze van 15 tot 30 minuten**.",
      "**Francesco Cirillo** bedacht haar eind jaren tachtig: als student timede hij zijn studie met een keukenwekker in de vorm van een tomaat.",
      "Ze werkt vooral zo: beginnen wordt makkelijker, je aandacht is beter beschermd tegen afleiding en de pauzes komen voor je uitgeput bent.",
      "Direct onderzoek naar de techniek is schaars, maar onderzoek naar pauzes steunt het idee: korte, geplande pauzes helpen je aandacht vast te houden en minder moe te worden.",
      "25 minuten is een startpunt, geen regel. De duur pas je aan in de instellingen van de timer.",
    ],
    sections: [
      {
        id: "wat-is-het",
        h2: "Wat is de pomodoro techniek?",
        blocks: [
          {
            t: "p",
            text: "De pomodoro techniek is een **methode voor timemanagement** gebaseerd op korte blokken geconcentreerd werk met een timer. In plaats van een vaag ‘de hele dag aan het rapport’ doe je één belofte: 25 minuten, en alleen deze taak.",
          },
          {
            t: "steps",
            items: [
              { title: "Kies een taak", text: "Bepaal waar deze pomodoro voor is. Eén ding, klein genoeg om meteen te kunnen beginnen." },
              { title: "Werk 25 minuten", text: "Start de timer en laat je niet afleiden tot hij afgaat. Schiet je iets anders te binnen, schrijf het op en ga terug naar je taak." },
              { title: "5 minuten pauze", text: "Sta op, rek je uit, kijk uit het raam, drink een glas water. Liefst weg van het scherm." },
              { title: "Elke vier pomodoro's een lange pauze", text: "15 tot 30 minuten. Dan een nieuwe ronde." },
            ],
          },
          { t: "h3", text: "Wat betekent ‘pomodoro’ in het Nederlands?" },
          {
            t: "p",
            text: "Pomodoro is Italiaans voor **tomaat**. Francesco Cirillo bedacht de methode eind jaren tachtig als student in Italië. Om zichzelf aan het studeren te krijgen, draaide hij een keukenwekker in de vorm van een tomaat op en beloofde hij zichzelf niet afgeleid te raken voor het belletje. De naam bleef aan de methode en aan elk blok van 25 minuten hangen, en daarom zegt de hele wereld ‘pomodoro’ in het Italiaans.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Zo gebruik je de pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Pauze** start het huidige blok. De tijd staat ook in het tabblad van je browser, zodat je naar je werkvenster kunt gaan.",
              "**Overslaan** gaat naar het volgende blok, **Resetten** begint het huidige opnieuw.",
              "In de **instellingen** verander je de duur van werk, korte en lange pauze en het aantal pomodoro's voor de lange pauze (bijvoorbeeld 50/10).",
              "Aan het eind van een blok klinkt een rustig signaal. De stipjes onder de klok laten zien waar je in de ronde zit, de teller de pomodoro's van vandaag.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Het tabblad mag op de achtergrond staan: de timer rekent vanaf de eindtijd, niet in sprongetjes, dus hij loopt niet achter, ook niet als het tabblad verborgen is.",
          },
        ],
      },
      {
        id: "waarom-het-werkt",
        h2: "Is de pomodoro techniek goed? Waarom hij werkt",
        blocks: [
          {
            t: "p",
            text: "Onderzoek naar de techniek zelf is verrassend schaars. Maar elk onderdeel pakt een bekend aandachtsprobleem aan: daarom wordt hij vaak gezien als een simpel middel tegen uitstelgedrag.",
          },
          {
            t: "table",
            head: ["Probleem", "Wat de methode doet"],
            rows: [
              ["Beginnen aan een grote taak is moeilijk", "25 minuten is een kleine, concrete belofte; beginnen is makkelijker dan ‘het rapport afmaken’."],
              ["Voortdurende afleiding", "Wat afleidt, schrijf je op voor later in plaats van het meteen te doen: je aandacht blijft bij één taak."],
              ["Aandacht zakt na verloop van tijd", "Pauzes komen volgens plan, voor je uitgeput bent, niet erna."],
              ["Wisselen tussen taken", "Eén taak per pomodoro: minder dure wissels. Elke wissel dwingt je [werkgeheugen](/artikelen/werkgeheugen) om de taak te herladen."],
              ["De tijd vliegt ongemerkt", "Het aantal pomodoro's laat zien hoe lang dingen echt duren, en plannen wordt makkelijker."],
            ],
          },
          { t: "h3", text: "Wat onderzoek naar pauzes zegt" },
          {
            t: "p",
            text: "In een studie uit 2011 gaven Atsunori Ariga en Alejandro Lleras een groep mensen een eentonige taak van 50 minuten die constante aandacht vroeg. Meestal daalt de prestatie over zo'n periode. Bij wie twee keer per sessie kort naar een andere taak overstapte, **daalde ze niet**. De verklaring van de auteurs: een korte pauze laat het brein het doel ‘herstarten’ en de aandacht slijt niet.",
          },
          {
            t: "p",
            text: "In een studie uit 2023 vergeleken Felicitas Biwer en collega's **vaste pauzes**, zoals bij de pomodoro methode, met pauzes die studenten namen wanneer ze wilden. Met vaste pauzes meldden studenten **minder vermoeidheid, meer concentratie en meer motivatie**, en ze deden ongeveer evenveel werk.",
          },
          {
            t: "callout",
            kind: "note",
            text: "De data steunen dus het algemene idee, korte en regelmatige pauzes, niet de precieze getallen. Op minuut 25 gebeurt er niets magisch.",
          },
        ],
      },
      {
        id: "studeren",
        h2: "De pomodoro techniek bij het studeren",
        blocks: [
          {
            t: "p",
            text: "Hoe studeer je met de pomodoro methode? De eersten die haar uitprobeerden waren studenten, en ze past goed bij studeren: je zit lang, alles leidt af en het moeilijkste is beginnen. We beloven niet dat je ‘twee keer zo snel leert’: de techniek versnelt het begrip niet, maar helpt je vaker te beginnen en minder af te dwalen.",
          },
          {
            t: "ul",
            items: [
              "**Plan in pomodoro's:** ‘twee pomodoro's voor hoofdstuk drie, één voor de opgaven’ houd je makkelijker vol dan ‘biologie herhalen’.",
              "**Minstens één pomodoro om jezelf te overhoren.** Vragen uit je hoofd beantwoorden helpt je geheugen meer dan herlezen.",
              "**Rust in de pauze echt uit.** Een feed op je telefoon is ook werk voor je brein; een wandelingetje of een glas water ‘herstarten’ beter.",
              "**Verdeel de pomodoro's voor een vak over een paar dagen**, in plaats van ze in één avond te proppen.",
              "**Je telefoon in een andere kamer** voor die 25 minuten. De simpelste regel tegen afleiding die werkt.",
            ],
          },
          {
            t: "p",
            text: "Hoeveel pomodoro's per dag? Er is geen vast getal: veel mensen doen er 6 tot 10 per dag bij denkwerk, maar begin met een paar en kijk hoeveel je haalt zonder dat de kwaliteit daalt.",
          },
        ],
      },
      {
        id: "op-het-werk",
        h2: "De pomodoro techniek op het werk",
        blocks: [
          {
            t: "p",
            text: "Op het werk is onderbreking de grootste vijand: berichten, telefoontjes, ‘even een snelle vraag’. Een lopende pomodoro is een legitieme reden om iets later te antwoorden.",
          },
          {
            t: "compare",
            good: {
              title: "Geschikt voor",
              items: [
                "Teksten, code, analyses, ontwerp: diep werk aan één taak.",
                "Dingen die je steeds uitstelt.",
                "Kleine klusjes gebundeld: één pomodoro voor alle e-mail.",
              ],
            },
            bad: {
              title: "Niet geschikt voor",
              items: [
                "Werk dat uit onderbrekingen bestaat (klantenservice, piketdienst).",
                "Diep werk dat een uur of langer doorloopt: misschien past een langer blok beter.",
                "Vergaderingen en teamwerk.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro of tijdblokken in je agenda? Het een sluit het ander niet uit. Blokken bepalen **wat** je op welk deel van de dag doet, pomodoro's **hoe** je binnen een blok werkt.",
          },
        ],
      },
      {
        id: "fouten",
        h2: "Veelgemaakte fouten en hoe je de techniek aanpast",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Het moet precies 25 minuten zijn.", fact: "25/5 is de standaard van Cirillo. Veel mensen passen 50/10 of 15/3 beter. Wat telt is een vast blok en een echte pauze." },
              { myth: "De pauze overslaan scheelt tijd.", fact: "Pauzes horen bij de methode. Zonder pauzes verwatert je aandacht al in het tweede uur." },
              { myth: "Een onderbroken pomodoro telt ook.", fact: "In de oorspronkelijke methode telt een onderbroken pomodoro niet: je begint opnieuw. De teller laat je echte concentratietijd zien." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Soms wordt gevraagd of deze aanpak helpt bij ADHD. Veel mensen vinden blokken met een timer prettig, maar vragen over ADHD bespreek je het best met een professional.",
          },
          {
            t: "cta",
            href: "/cognitieve-tests/schulte-tabel",
            title: "Warm je aandacht op",
            text: "Een minuut met de Schulte-tabel is een goede manier om in de werkstand te komen voor de eerste pomodoro.",
            button: "Naar de Schulte-tabel",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Waarom precies 25 minuten?",
        a: "Zo heeft Francesco Cirillo het vastgelegd: lang genoeg om vooruit te komen, kort genoeg om makkelijk te beginnen. Er is geen onderzoek dat bewijst dat 25 minuten ideaal is: pas de duur aan jezelf aan.",
      },
      {
        q: "Hoeveel pomodoro's per dag?",
        a: "Er is geen vast getal. Veel mensen komen bij denkwerk op 6 tot 10 pomodoro's per dag; begin met een paar en kijk hoeveel je haalt zonder kwaliteitsverlies.",
      },
      {
        q: "Wat doe je in de pauze van 5 minuten?",
        a: "Wat je aandacht herstelt: opstaan, uitrekken, een stukje lopen, water drinken, in de verte kijken. Aan een nieuwe taak beginnen of in je berichten duiken is geen goed idee.",
      },
      {
        q: "Wat als je midden in een pomodoro gestoord wordt?",
        a: "Kan het wachten, schrijf het dan op en ga terug naar je taak. Zo niet, stop de pomodoro, handel het af en begin een nieuwe.",
      },
      {
        q: "Wat is de beste pomodoro timer?",
        a: "Een die je niet afleidt: één klik om te starten, een rustig signaal en instelbare tijden. De timer op deze pagina doet precies dat, gratis en zonder account.",
      },
      {
        q: "Werkt deze pomodoro timer zonder internet?",
        a: "Ja. Eenmaal geopend werkt de pagina in het tabblad van je browser, zonder account. Instellingen en de teller van vandaag blijven alleen in je browser.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/cognitieve-tests/schulte-tabel", title: "Schulte-tabel", body: "Vind de getallen op volgorde zonder je blik van het midden te halen." },
      { href: "/denkspelletjes/bourdon-test", title: "Bourdon-test", body: "Vind en tel de doeltekens: de klassieker voor volgehouden aandacht." },
      { href: "/artikelen/werkgeheugen", title: "Werkgeheugen", body: "Waarom taakwisselingen je aandacht opeten." },
    ],
    published: "2026-12-02",
  },
];
