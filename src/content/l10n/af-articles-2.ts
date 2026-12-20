// Afrikaanse artikels, tweede deel (20.12.2026): werkgeheue, die Dunning-Kruger-effek, die Pomodoro-tegniek.
// Feite en bronne soos in EN. Aanspreekvorm «jy». Knoppies van die pomodoro-tydhouer soos in pomodoro-timer.tsx (AF).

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

export const AF_ARTICLES_2: Article[] = [
  // ───────────────────────── Werkgeheue ─────────────────────────
  {
    key: "working-memory",
    slug: "werkgeheue",
    name: "Werkgeheue",
    blurb: "Wat werkgeheue is, hoe Baddeley se model dit verklaar en hoeveel daarin pas.",
    title: "Werkgeheue: wat is dit en kan jy dit oefen?",
    description:
      "Die werkgeheue is die denke se kladblok: 'n paar items, 'n paar sekondes lank gehou terwyl jy hulle gebruik. Baddeley se model, kapasiteit en korttermyngeheue.",
    h1: "Werkgeheue: wat dit is en hoe dit werk",
    cluster: "werkgeheue · wat is werkgeheue · korttermyngeheue · werkgeheue oefen",
    lead:
      "Die werkgeheue is 'n klein lessenaar in jou kop waarop jy inligting 'n paar sekondes lank hou terwyl jy iets daarmee doen: in jou kop reken, 'n aanwysing volg, die draad van 'n gesprek vashou. Dit hou nie veel nie, en tog gaan byna alles wat jy dink daardeur.",
    takeaways: [
      "**Hierdie deel van die geheue** hou 'n bietjie inligting 'n paar sekondes lank vas en laat jou daarmee werk. Die korttermyngeheue hou net vas; die werkgeheue hou vas en verwerk.",
      "Die bekendste verklaring is **Baddeley en Hitch se model**: 'n “sentrale uitvoerder” stuur die aandag, aparte stoorplekke hou klanke en woorde, beelde en plekke, en 'n episodiese buffer bind alles saam.",
      "Die kapasiteit is klein: die klassieke getal is **7 ± 2** items, nuwer navorsing kom op **omtrent 4** betekenisvolle eenhede uit.",
      "Oefening in sulke take maak jou beter in juis daardie take. Bewyse dat dit intelligensie of skoolprestasie verhoog, bestaan skaars.",
      "Wil jy joune toets? Die weergawe “syfers agteruit” in die [geheuetoets](/breintoetse/geheuetoets) is die klassieke taak daarvoor.",
    ],
    sections: [
      {
        id: "wat-is-dit",
        h2: "Wat is werkgeheue? Eenvoudig verduidelik",
        blocks: [
          {
            t: "p",
            text: "Werkgeheue is die deel van die geheue waarmee jy dink. Jy lees hierdie sin tot aan die einde en onthou nog hoe dit begin het: dit is die werkgeheue aan die werk. Jy hoor 'n telefoonnommer en hou dit vas totdat jy dit ingetik het: dit is dit ook.",
          },
          {
            t: "p",
            text: "Die Britse sielkundiges **Alan Baddeley en Graham Hitch** het die term in sy huidige betekenis in 1974 ingevoer. Hul idee: die brein onthou nie net vir 'n kort rukkie nie, dit hou inligting “aangeskakel” om te redeneer, te verstaan en te leer. Daarom word dit dikwels met 'n **kladblok** of 'n **werkbank** vergelyk.",
          },
          { t: "h3", text: "Voorbeelde uit die daaglikse lewe" },
          {
            t: "ul",
            items: [
              "**Hoofrekene:** om 17 met 4 te vermenigvuldig, hou jy 40 vas terwyl jy 28 byvoeg.",
              "**'n Resep:** onthou “twee eiers, klits, dan die meel” terwyl jou hande besig is.",
              "**'n Roetebeskrywing:** “tweede links, regs by die apteek”, en dit nie voor die apteek vergeet nie.",
              "**'n Gesprek:** die ander persoon se vraag vashou terwyl die sin klaar gesê word.",
              "**Lees:** 'n lang sin vol bysinne volg en die einde aan die begin koppel.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Al die voorbeelde het een ding gemeen: jy het die inligting vir **sekondes of minute** nodig, daarna mag dit verdwyn. Wat jy oor 'n week nodig het, moet na die langtermyngeheue oorgaan.",
          },
        ],
      },
      {
        id: "baddeley-model",
        h2: "Hoe die werkgeheue opgebou is: Baddeley en Hitch se model",
        blocks: [
          {
            t: "p",
            text: "Die model van 1974 verdeel die stelsel in 'n stuurdeel en twee stoorplekke. In 2000 het Baddeley 'n vierde komponent bygevoeg, die episodiese buffer. Dit is steeds die bekendste model in die sielkundeboeke, en daarvandaan kom die algemeenste verklaring waarom die kapasiteit so beperk is.",
          },
          {
            t: "table",
            caption: "Die vier dele van Baddeley se model",
            head: ["Deel", "Wat dit doen", "Voorbeeld"],
            rows: [
              ["Sentrale uitvoerder", "Stuur die aandag, wissel tussen take, besluit wat in die stoorplekke kom. Stoor self feitlik niks nie.", "Besluit om nie na die radio te luister terwyl jy die kleingeld uitwerk nie"],
              ["Fonologiese lus", "Hou klanke en woorde 'n paar sekondes lank en word met herhaling in jou kop (die innerlike stem) vernuwe.", "'n Telefoonnommer saggies vir jouself herhaal"],
              ["Visueel-ruimtelike sketsblok", "Hou beelde, vorms en plekke: die visuele en ruimtelike geheue.", "Jou voorstel waar die motor staan of 'n vorm in jou kop draai"],
              ["Episodiese buffer (sedert 2000)", "Bind klank, beeld en betekenis saam tot 'n gebeurtenis en is die brug na die langtermyngeheue.", "'n Kort toneel onthou: wie het wat en waar gesê"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Diagram van Baddeley se model: bo die sentrale uitvoerder, onder die fonologiese lus, die episodiese buffer en die visueel-ruimtelike sketsblok, heel onder die langtermyngeheue",
            caption: "Baddeley se meerkomponentmodel (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с подписями на африкаанс: «Sentrale uitvoerder» сверху; «Fonologiese lus», «Episodiese buffer», «Visueel-ruimtelike sketsblok» в ряд; полоса «Langtermyngeheue» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Hoekom hierdie verdeling? Omdat die dele mekaar op verskillende maniere steur. Wie woorde hardop herhaal, onthou 'n woordelys baie swakker, maar 'n patroon amper net so goed. Om 'n bewegende kolletjie met jou oë te volg, steur daarenteen die ruimtelike geheue meer as die talige. Die gevolgtrekking is dat **talige** en **visueel-ruimtelike** materiaal elk 'n eie stoorplek het met 'n gemeenskaplike beheer daarbo.",
          },
        ],
      },
      {
        id: "korttermyngeheue",
        h2: "Werkgeheue en korttermyngeheue: die verskil",
        blocks: [
          {
            t: "p",
            text: "Hierdie soorte geheue word dikwels verwar. Hulle oorvleuel, maar is nie dieselfde nie. Die korttermyngeheue is om **vas te hou**, die werkgeheue om **vas te hou en te verwerk**, die langtermyngeheue om **te stoor**.",
          },
          {
            t: "table",
            head: ["", "Korttermyngeheue", "Werkgeheue", "Langtermyngeheue"],
            rows: [
              ["Wat dit doen", "Hou vir 'n kort rukkie vas", "Hou vas en verwerk", "Stoor vir later"],
              ["Hoe lank", "Sekondes", "Sekondes, solank jy die inligting vashou", "Van minute tot 'n hele leeftyd"],
              ["Hoeveel pas", "'n Paar items", "'n Paar items (omtrent 4 eenhede)", "Geen praktiese grens gevind nie"],
              ["Tipiese taak", "7 syfers herhaal soos jy hulle gehoor het", "7 syfers agteruit herhaal", "Onthou wat jy gister vir ontbyt geëet het"],
            ],
            note: "Baie navorsers sien die korttermyngeheue nie as 'n selfstandige stelsel nie, maar as die “stoordeel” van die werkgeheue.",
          },
          {
            t: "cta",
            href: "/breintoetse/geheuetoets",
            title: "Vorentoe of agteruit: probeer albei weergawes",
            text: "Die geheuetoets het syfers, syfers agteruit (juis die “kladblok”) en 'n rooster (ruimtelik). Twee minute, sonder registrasie.",
            button: "Na die geheuetoets",
          },
        ],
      },
      {
        id: "kapasiteit",
        h2: "Hoeveel pas daarin?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "items, George Miller se klassieke skatting (1956)" },
              { value: "≈ 4", label: "eenhede, Nelson Cowan se skatting (2001)" },
            ],
          },
          {
            t: "p",
            text: "In 1956 het George Miller daarop gewys dat mense omtrent **sewe** items vashou, plus minus twee: syfers, letters of woorde. Die “magiese getal sewe” het een van die mees aangehaalde idees in die sielkunde geword.",
          },
          {
            t: "p",
            text: "Later het dit geblyk dat sewe vrygewig was. As jy die items nie in jou kop mag herhaal of in groter stukke groepeer nie, lê die grens nader aan **drie tot vyf eenhede**; Nelson Cowan het dit opgesom: omtrent vier. 'n Eenheid is enigiets wat bekend is: R-S-A-S-A-B-C is sewe tekens, maar net twee eenhede as jy hulle as RSA en SABC lees.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Hoekom groepe help",
            text: "Dit is geen toeval dat telefoon- en kaartnommers in groepe gedruk word nie. Om 'n lang reeks in bekende stukke op te breek, is die eenvoudigste manier om meer op dieselfde klein lessenaar te kry.",
          },
          {
            t: "p",
            text: "Hoe lank bly die inligting? Sonder herhaling **'n paar sekondes**: sodra die aandag skuif, vervaag die inhoud of maak dit plek vir iets nuuts. Solank jy herhaal, bly dit.",
          },
        ],
      },
      {
        id: "oefen",
        h2: "Kan jy jou werkgeheue oefen? En hoe?",
        blocks: [
          {
            t: "p",
            text: "Hier skei die paaie van gewilde artikels en navorsing. Wie sulke take oefen, word betroubaar beter **in juis daardie take**. Of die voordeel na iets anders oorspoel, is die oop vraag.",
          },
          {
            t: "compare",
            good: {
              title: "Wat die data bevestig",
              items: [
                "Oefening verbeter die punte in die geoefende taak en in baie soortgelyke take (naby oordrag).",
                "Tegnieke help dadelik: groepeer, herhaal in jou kop, skryf neer.",
                "Ontlasting help: hoe minder take om die aandag meeding, hoe meer ruimte vir die belangrike.",
              ],
            },
            bad: {
              title: "Wat dit nie bevestig nie",
              items: [
                "Dat sulke oefening intelligensie verhoog.",
                "Dat dit lees, wiskunde of punte betroubaar verbeter (ver oordrag).",
                "Dat die effek lank hou wanneer jy ophou oefen.",
              ],
            },
          },
          {
            t: "p",
            text: "Twee meta-ontledings deur Monica Melby-Lervåg en kollegas het dosyne studies oor oefening saamgevat. Hulle het kortstondige vordering in soortgelyke take gevind, maar geen oortuigende voordeel vir intelligensie en ander vaardighede met “ver oordrag” nie. Dit klop met die breër bespreking oor [hoe om jou geheue te verbeter en of breinoefening help](/artikels/geheue-verbeter).",
          },
          { t: "h3", text: "Leef met 'n klein “lessenaar”" },
          {
            t: "steps",
            items: [
              { title: "Skryf neer", text: "Lyste, notas en sketse haal die inligting uit jou kop en gee ruimte om te dink." },
              { title: "Groepeer", text: "Voeg getalle, stappe en idees saam tot 'n paar betekenisvolle eenhede in plaas van baie klein eenhede." },
              { title: "Een ding op 'n slag", text: "By elke wisseling moet die sentrale uitvoerder die taak “weer inlaai”. Blokke gefokusde werk help, soos die [Pomodoro-tegniek](/artikels/pomodoro-tegniek)." },
              { title: "Herhaal in jou kop", text: "Herhaling in jou kop hou die fonologiese lus “vars” vir die sekondes wat nodig is." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Die werkgeheue verander geleidelik met ouderdom, en moegheid en stres verklein dit tydelik. As geheueprobleme jou daaglikse lewe in die wiele ry, praat met jou dokter: speletjies en toetse vervang dit nie.",
          },
        ],
      },
      {
        id: "oefeninge",
        h2: "Jou werkgeheue oefen: voel die grense van die “lessenaar”",
        blocks: [
          {
            t: "p",
            text: "Oefeninge bou die brein nie oor nie, maar hulle laat jou voel hoe klein die lessenaar is en oefen jou konsentrasie. Elke oefening neem 'n paar minute.",
          },
          {
            t: "ul",
            items: [
              "**Syfers agteruit:** kyk na 'n reeks syfers en tik dit omgekeerd in. Kies die weergawe “agteruit” in die [geheuetoets](/breintoetse/geheuetoets).",
              "**Plekke in 'n rooster:** onthou watter blokkies opgelig het en in watter volgorde. Dit doen die roosterweergawe van dieselfde toets, en op dieselfde idee bou die speletjie “Breinmatriks” in die Brainura-app.",
              "**'n Onsigbare voorwerp:** in die speletjie “Vlieg” volg jy die bewegings in jou kop sonder om hulle te sien.",
              "**'n Reël teen steuring vashou:** in die [Stroop-toets](/breintoetse/stroop-toets) moet jy die kleur noem terwyl die woord druk om gelees te word.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is werkgeheue, in eenvoudige taal?",
        a: "'n Kladblok in jou kop: die paar items wat jy nou vashou om hulle te gebruik, soos 'n getal wat jy optel of die roete wat jy volg.",
      },
      {
        q: "Is werkgeheue dieselfde as korttermyngeheue?",
        a: "Nie heeltemal nie. Die korttermyngeheue hou inligting vir 'n kort rukkie vas, die werkgeheue hou dit vas en laat jou daarmee werk. Baie navorsers sien die eerste as deel van die tweede.",
      },
      {
        q: "Wat is 'n normale werkgeheue?",
        a: "By die meeste volwassenes pas omtrent vier betekenisvolle eenhede as jy nie in jou kop mag herhaal of groepeer nie. Die ou “sewe plus minus twee” is te hoog. Met syfers agteruit haal die meeste volwassenes 4 tot 6.",
      },
      {
        q: "Wat sê die werkgeheue oor intelligensie?",
        a: "Hulle hang saam: mense met 'n groter werkgeheue kry gemiddeld ook hoër uitslae in intelligensietoetse. Maar oefening in werkgeheuetake verhoog nie die intelligensie nie, volgens die meta-ontledings.",
      },
      {
        q: "Kan jy jou werkgeheue opoefen?",
        a: "In bepaalde take, ja: met oefening styg die punte. Dat dit intelligensie of skoolprestasie verhoog, vind die meta-ontledings skaars. In die daaglikse lewe help dit meer om neer te skryf, te groepeer en een ding op 'n slag te doen.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/breintoetse/geheuetoets", title: "Geheuetoets", body: "Syfers, syfers agteruit en 'n rooster: vind jou geheuespan." },
      { href: "/artikels/geheue-verbeter", title: "Hoe om jou geheue te verbeter", body: "Wat navorsing oor breinoefening regtig wys." },
      { href: "/artikels/pomodoro-tegniek", title: "Die Pomodoro-tegniek", body: "'n Tydhouer en blokke gefokusde werk: minder wisseling tussen take." },
    ],
    published: "2026-12-20",
  },

  // ───────────────────────── Dunning-Kruger-effek ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-effek",
    name: "Dunning-Kruger-effek",
    blurb: "Hoekom beginners dikwels te selfversekerd is en hoekom sommige navorsers die effek as 'n statistiese illusie sien.",
    title: "Die Dunning-Kruger-effek: verduideliking, kurwe en kritiek",
    description:
      "Die Dunning-Kruger-effek eenvoudig verduidelik: die studie van 1999, die werklike grafiek teenoor die bekende kurwe, die kritiek en 'n klein toets.",
    h1: "Die Dunning-Kruger-effek: wat dit is en of dit bestaan",
    cluster: "Dunning-Kruger-effek · Dunning-Kruger · kurwe · voorbeelde",
    lead:
      "Die Dunning-Kruger-effek beskryf die waarneming dat mense met die swakste uitslae in 'n taak hulle dikwels oorskat, terwyl die bestes hulle effens onderskat. David Dunning en Justin Kruger het dit in 'n studie van 1999 beskryf; in die omgangstaal word dit net Dunning-Kruger genoem, en dit is sowel baie bekend as baie omstrede.",
    takeaways: [
      "Eenvoudig gesê: **hoe minder jy van iets weet, hoe moeiliker is dit om te sien hoe min jy weet**, omdat jy prestasie beoordeel met dieselfde vermoë waarmee jy presteer.",
      "In die studie van 1999 was die swakste kwart gemiddeld rondom die **12de persentiel**, maar het hulleself rondom die **62ste** geskat.",
      "Die bekende kurwe met die “piek van dwaasheid” en die “vallei van wanhoop” **kom nie uit die navorsing nie**. Die werklike grafiek is eenvoudiger.",
      "Sommige navorsers sien die effek as **grotendeels 'n statistiese artefak**, ander vind 'n werklike maar kleiner effek. Oor een ding stem hulle saam: dit word gewoonlik oordryf.",
      "Doen die [klein toets hieronder](#autotest): raai eers jou telling en vergelyk dan.",
    ],
    sections: [
      {
        id: "wat-is-dit",
        h2: "Wat is die Dunning-Kruger-effek? Eenvoudig verduidelik",
        blocks: [
          {
            t: "p",
            text: "Eenvoudig gesê is die effek **'n denkfout in selfbeoordeling**, 'n bepaalde soort selfoorskatting. Wie 'n vaardigheid kortkom, skat sy eie uitslag dikwels bo die gemiddeld. Die outeurs het dit met 'n “dubbele las” verklaar: die kennis wat nodig is om 'n taak goed uit te voer, is dieselfde kennis wat nodig is om te besef dat 'n mens dit swak uitvoer.",
          },
          {
            t: "p",
            text: "Dit gaan nie oor intelligensie in die algemeen nie en ook nie oor “dom mense wat dink hulle is slim” nie. Elkeen van ons is 'n beginner in die meeste dinge. Die effek beskryf hoe enigiemand homself verkeerd kan inskat waar die ervaring klein is. Verder af kan jy ook lees wat jy daaraan kan doen.",
          },
          {
            t: "quote",
            text: "Onkunde bring meer dikwels selfvertroue voort as kennis.",
            cite: "Charles Darwin, “The Descent of Man” (1871): met hierdie sin begin Kruger en Dunning se artikel",
          },
          { t: "h3", text: "Voorbeelde van die Dunning-Kruger-effek" },
          {
            t: "ul",
            items: [
              "**Nuwe bestuurders** voel ná 'n paar weke baie seker: hulle het nog nie die situasies teëgekom wat iets anders sou wys nie.",
              "**Iemand wat pas skaak geleer het**, wen sy vriende en verwag om in die klub te wen, waar dit blyk hoeveel verbygegaan het.",
              "**In die eerste maand in 'n nuwe werk** lyk jou eie verslag uitstekend; die ervare kollega sien gate wat 'n nuweling nog nie kan sien nie.",
              "**Die ander kant:** vir 'n kundige lyk 'n taak vir almal maklik, so die kundige plaas homself net effens bo die gemiddeld.",
            ],
          },
        ],
      },
      {
        id: "studie",
        h2: "Waar dit vandaan kom: die studie van 1999",
        blocks: [
          {
            t: "p",
            text: "In 1999 het Justin Kruger en David Dunning van die Cornell-universiteit die artikel “Unskilled and Unaware of It” (“Onbekwaam en onbewus daarvan”) gepubliseer. In vier studies het studente toetse in **humor, logika en Engelse grammatika** afgelê en daarna geskat hoe goed hulle in vergelyking met ander gevaar het.",
          },
          {
            t: "p",
            text: "Volgens Dunning het die idee uit 'n nuusberig van 1995 gekom: 'n bankrower het suurlemoensap op sy gesig gesmeer in die oortuiging dat dit hom vir die kameras onsigbaar maak. Die storie is onvergeetlik, maar die studie gaan oor gewone studente en gewone toetse.",
          },
          {
            t: "bars",
            title: "Die swakste kwart by Kruger en Dunning (1999)",
            unit: "persentiel",
            items: [
              { label: "Hul werklike uitslag", value: 12 },
              { label: "Waar hulle hulself geplaas het", value: 62, highlight: true },
            ],
            note: "Gemiddeld van die studies, soos in die opsomming van die artikel. Die bestes het hul posisie inteendeel effens onderskat.",
          },
          {
            t: "p",
            text: "In een van die eksperimente het 'n kort opleiding in logika sowel die uitslag as die akkuraatheid van die selfbeoordeling by die swakste deelnemers verbeter. Dit is die outeurs se vernaamste argument dat die oorskatting uit 'n gebrek aan vaardigheid voortgekom het en nie uit 'n begeerte om goed voor te kom nie.",
          },
        ],
      },
      {
        id: "kurwe",
        h2: "Die Dunning-Kruger-kurwe: die werklike en die bekende",
        blocks: [
          {
            t: "p",
            text: "As jy na 'n grafiek van die effek soek, vind jy 'n dramatiese kurwe: selfvertroue skiet op na die “piek van dwaasheid”, stort in die “vallei van wanhoop” en kruip stadig op na kundigheid. 'n Mooi prentjie van leer, maar **die navorsing het iets anders gevind**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Die navorsing het gewys dat selfvertroue eers skerp styg en dan ineenstort.",
                fact: "Almal is een keer gemeet. Die grafiek wys twee lyne oor vier vaardigheidsgroepe: die werklike uitslag styg skerp, die selfbeoordeling geleidelik. Die lyne kruis; daar is geen berg of vallei nie.",
              },
              {
                myth: "Beginners dink hulle is beter as kundiges.",
                fact: "Die swakstes het hulleself bo die gemiddeld geplaas, maar steeds laer as waar die sterkstes hulleself geplaas het.",
              },
              {
                myth: "Die effek bewys dat selfversekerde mense onbekwaam is.",
                fact: "Dit beskryf 'n neiging in groepe, nie 'n reël vir die individu nie. Baie selfversekerde mense is bekwaam, baie beginners beskeie.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Twee lyne oor vier kwartiele: die werklike persentiel styg skerp van omtrent 12 tot 86, die selfbeoordeling geleidelik van omtrent 60 tot 75",
            caption: "Die vorm van die oorspronklike grafiek: werklike uitslag en selfbeoordeling volgens vaardigheidskwartiel.",
            brief: "Тот же график, что в EN, с подписями на африкаанс: ось X — «Swakste kwart», «2de», «3de», «Sterkste kwart»; линии «Werklike uitslag» и «Selfbeoordeling». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "bestaan-dit",
        h2: "Bestaan die Dunning-Kruger-effek regtig?",
        blocks: [
          {
            t: "p",
            text: "Dit is die belangrikste vraag, en die eerlike antwoord is: **gedeeltelik, en dit is kleiner as wat dikwels gesê word**.",
          },
          { t: "h3", text: "Die argument “meestal statistiek”" },
          {
            t: "p",
            text: "In 2016 en 2017 het Edward Nuhfer en kollegas **lukrake getalle** in plaas van werklike selfbeoordelings gebruik. Op dieselfde manier as in 1999 geteken, het suiwer geraas 'n baie soortgelyke prentjie gegee: die swak groep “oorskat”, die sterk groep “onderskat”. Twee algemene verskynsels is genoeg: regressie na die gemiddeld (uiterste uitslae is deels toeval) en byna almal se gewoonte om hulleself net bo die gemiddeld te plaas.",
          },
          {
            t: "p",
            text: "In 2020 het Gilles Gignac en Marcin Zajenkowski die hipotese met metodes wat daardie strik vermy, op data uit intelligensietoetse getoets. Hul gevolgtrekking: die effek is **grotendeels** 'n artefak, die werklike deel is op sy beste klein.",
          },
          { t: "h3", text: "Die argument “iets werkliks bly oor”" },
          {
            t: "p",
            text: "In 2021 het Rachel Jansen, Anna Rafferty en Tom Griffiths nuwe data uit toetse in grammatika en logika versamel en 'n model gebou wat geraas en die gewoonte “ek is bo die gemiddeld” in ag neem. Die twee redes was nie genoeg nie: die swakstes **is boonop minder deur aanduidings beïnvloed** van hoe dit gegaan het.",
          },
          {
            t: "compare",
            good: {
              title: "Wat bevestig word",
              items: [
                "Mense skat hul eie uitslae oor die algemeen onakkuraat.",
                "By die swakstes is die selfbeoordeling gemiddeld te hoog.",
                "Terugvoer en leer maak selfbeoordeling akkurater.",
              ],
            },
            bad: {
              title: "Wat nie bevestig word nie",
              items: [
                "Die dramatiese kurwe met die “piek van dwaasheid”.",
                "Dat die minste bekwames die selfversekerdste is.",
                "Om etikette op individue te plak.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Skat jou eie vermoë: 'n klein toets",
        blocks: [
          {
            t: "p",
            text: "Groepeffekte kan nie by een persoon nageboots word nie, maar die idee kan jy voel: die gevoel “dit het goed gegaan” stem nie altyd met die uitslag ooreen nie. Raai voordat jy die eerste vraag sien.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "by-die-werk",
        h2: "Selfbeoordeling by die werk: so trap jy nie in die strik nie",
        blocks: [
          {
            t: "p",
            text: "Hoe vermy 'n mens om selfvertroue met bekwaamheid te verwar? In werksonderhoude en by die werk soek mense graag na die effek by ander, maar dit is nuttiger om by jouself te soek. Die selfbeoordeling van kandidate of kollegas vergelyk jy beter met 'n praktiese taak as met die sekerheid wat hulle uitstraal: sekerheid en bekwaamheid hang swakker saam as wat 'n mens sou dink.",
          },
          {
            t: "steps",
            items: [
              { title: "Vergelyk met iets van buite", text: "Getalle, sperdatums, ander se mening. Die gevoel van sekerheid is inligting, nie bewys nie." },
              { title: "Vra vir konkrete terugvoer", text: "“Wat sou jy verander?” gee meer as “Was dit goed?”." },
              { title: "Eers die grondbeginsels, dan die oordeel", text: "Selfs 'n kort opleiding in logika het die selfbeoordeling van die deelnemers in 1999 akkurater gemaak." },
              { title: "Dink ook aan die omgekeerde strik", text: "Bekwame mense onderskat hulleself dikwels. Om soos 'n bedrieër te voel ondanks goeie uitslae, is die bedrieërsindroom (imposter syndrome): 'n ander verskynsel." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Dit is net een van die denke se blinde kolle. Nog een vind jy in die [Stroop-toets](/breintoetse/stroop-toets): om die truuk te ken, keer nie dat die woord jou vertraag nie.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat beteken die Dunning-Kruger-effek, in eenvoudige taal?",
        a: "Wie nog min van iets weet, oorskat homself dikwels, onder meer omdat 'n mens foute net raaksien met dieselfde vaardigheid waarmee jy hulle vermy.",
      },
      {
        q: "Wat is 'n voorbeeld van die Dunning-Kruger-effek?",
        a: "'n Nuwe bestuurder wat ná 'n paar weke dink hy is 'n genie agter die stuur; 'n skaakbeginner wat seker is om in die klub te wen; 'n nuwe kollega wat trots is op 'n verslag vol gate wat nog nie sigbaar is nie. Dit is 'n neiging in groepe, geen diagnose nie en geen rede vir 'n etiket nie.",
      },
      {
        q: "Bestaan die Dunning-Kruger-effek in die werklikheid?",
        a: "Gedeeltelik. Simulasies wys dat die klassieke prentjie grotendeels uit statistiese geraas en die gewoonte om jouself bo die gemiddeld te plaas, kom. Sommige studies vind tog 'n kleiner, werklike effek by die swakstes.",
      },
      {
        q: "Bestaan die Dunning-Kruger-kurwe met die “piek van dwaasheid”?",
        a: "Nee. Dit is 'n gewilde illustrasie, nie 'n bevinding van die studie van 1999 nie: almal is een keer gemeet en die grafiek het geen berg of vallei nie.",
      },
      {
        q: "Is dit waar dat dié wat dink hulle weet alles, die minste weet?",
        a: "Nie as reël nie. Die effek beskryf 'n neiging in groepe en die grootte daarvan word betwis. Baie selfversekerde mense is kundig; die nuttige is om die gevoel van sekerheid met 'n objektiewe uitslag te vergelyk.",
      },
      {
        q: "Wat kan 'n mens aan die effek doen?",
        a: "Vergelyk die gevoel “dit het goed gegaan” met 'n objektiewe uitslag, vra vir konkrete terugvoer en leer die grondbeginsels voordat jy jou eie werk beoordeel.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/breintoetse/stroop-toets", title: "Stroop-toets", body: "Hoe outomatiese lees jou voorneme klop." },
      { href: "/artikels/geheue-verbeter", title: "Hoe om jou geheue te verbeter", body: "Nog 'n gewilde bewering vergelyk met die data." },
      { href: "/artikels/werkgeheue", title: "Werkgeheue", body: "Die klein kladblok waardeur elke gedagte gaan." },
    ],
    published: "2026-12-20",
  },

  // ───────────────────────── Pomodoro-tegniek ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-tegniek",
    name: "Pomodoro-tegniek",
    blurb: "'n Gratis pomodoro-tydhouer aanlyn en hoe die tegniek werk: stappe, studie, navorsing oor pouses.",
    title: "Die Pomodoro-tegniek: pomodoro-tydhouer aanlyn en gids",
    description:
      "Gratis pomodoro-tydhouer sonder registrasie: 25 minute werk, 5 minute pouse, 'n lang pouse ná 4 rondtes. So werk die Pomodoro-tegniek.",
    h1: "Die Pomodoro-tegniek en 'n pomodoro-tydhouer",
    cluster: "Pomodoro-tegniek · pomodoro-tydhouer · Pomodoro-metode · studeer",
    lead:
      "Tik op “Begin” en werk 25 minute lank aan een taak. Wanneer die tydhouer lui: 'n pouse van 5 minute. Ná vier rondtes word die pouse langer. Dit is die hele Pomodoro-tegniek; die tydhouer hieronder tel vir jou, gratis en sonder registrasie.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Die metode** verdeel werk in **rondtes van 25 minute** (“pomodoro's”) met **pouses van 5 minute**, en ná elke vierde rondte **'n pouse van 15 tot 30 minute**.",
      "**Francesco Cirillo** het dit aan die einde van die 1980's bedink: as student het hy sy studie getyd met 'n kombuistydhouer in die vorm van 'n tamatie.",
      "Dit werk veral so: dit word makliker om te begin, die aandag is beter beskerm teen afleidings en die pouses kom voordat die energie opraak.",
      "Direkte navorsing oor die metode is skaars, maar navorsing oor pouses steun die idee: kort, beplande pouses help jou om jou aandag te behou en minder moeg te word.",
      "25 minute is 'n beginpunt, nie 'n reël nie. Die tye verander jy in die tydhouer se instellings.",
    ],
    sections: [
      {
        id: "wat-is-dit",
        h2: "Wat is die Pomodoro-tegniek?",
        blocks: [
          {
            t: "p",
            text: "Die Pomodoro-tegniek is **'n metode vir tydsbestuur** wat gebaseer is op kort blokke gefokusde werk met 'n tydhouer. In plaas van 'n vae “die hele dag aan die verslag” maak jy een eenvoudige belofte: 25 minute, en net hierdie taak.",
          },
          {
            t: "steps",
            items: [
              { title: "Kies 'n taak", text: "Besluit waaraan hierdie pomodoro moet gaan. Een ding, klein genoeg om dadelik te begin." },
              { title: "Werk 25 minute", text: "Begin die tydhouer en laat niks jou steur totdat dit lui nie. As iets anders by jou opkom, skryf dit neer en keer terug na die taak." },
              { title: "Pouse van 5 minute", text: "Staan op, rek jou uit, kyk by die venster uit, drink 'n glas water. Liefs weg van die skerm af." },
              { title: "Elke vierde pomodoro: 'n lang pouse", text: "15 tot 30 minute. Dan 'n nuwe rondte." },
            ],
          },
          { t: "h3", text: "Hoekom heet dit die Pomodoro-metode?" },
          {
            t: "p",
            text: "Pomodoro is Italiaans en beteken **tamatie**. Francesco Cirillo het die metode aan die einde van die 1980's as student in Italië bedink. Om homself te kry om tuis te studeer, het hy 'n kombuistydhouer in die vorm van 'n tamatie opgewen en homself belowe om niks hom te laat steur voordat dit lui nie. Die naam het aan die metode en aan elke rondte van 25 minute vasgesit, en daarom sê die hele wêreld “pomodoro” in Italiaans.",
          },
        ],
      },
      {
        id: "tydhouer",
        h2: "So gebruik jy die pomodoro-tydhouer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Begin / Onderbreek** begin die huidige rondte. Die tyd is ook in die blaaier se oortjie sigbaar, so jy kan na jou werkvenster oorskakel.",
              "**Slaan oor** gaan na die volgende rondte, **Stel terug** begin die huidige rondte van voor af.",
              "In die **instellings** verander jy die lengte van werk, kort en lang pouse en die aantal pomodoro's voor die lang pouse (byvoorbeeld 50/10).",
              "Aan die einde van 'n rondte hoor jy 'n rustige sein. Die kolletjies onder die tydhouer wys waar jy in die siklus is, die teller wys vandag se pomodoro's.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Die oortjie mag gerus op die agtergrond wees: die tydhouer reken vanaf die eindtyd, nie in spronge nie, so dit raak nie agter nie, ook nie wanneer die oortjie versteek is nie.",
          },
        ],
      },
      {
        id: "hoekom-werk-dit",
        h2: "Hoekom die Pomodoro-tegniek werk",
        blocks: [
          {
            t: "p",
            text: "Navorsing oor die metode self is verbasend skaars. Maar elke deel daarvan pak 'n bekende probleem van die aandag aan: daarom word dit dikwels as 'n eenvoudige raat teen uitstelgedrag gesien.",
          },
          {
            t: "table",
            head: ["Probleem", "Wat die metode doen"],
            rows: [
              ["Moeilik om met 'n groot taak te begin", "25 minute is 'n klein, konkrete belofte; begin is makliker as “die verslag klaarmaak”."],
              ["Voortdurende afleidings", "Wat steur, skryf jy neer vir later in plaas daarvan om dit dadelik te doen: die aandag bly by een taak."],
              ["Die aandag verslap mettertyd", "Die pouses kom volgens plan, voordat die energie op is, nie agterna nie."],
              ["Wisseling tussen take", "Een taak per pomodoro: minder duur wisselings. Elke wisseling dwing die [werkgeheue](/artikels/werkgeheue) om die taak weer in te laai."],
              ["Die tyd vlieg ongemerk", "Die aantal pomodoro's wys hoe lank dinge regtig duur, en beplanning word makliker."],
            ],
          },
          { t: "h3", text: "Wat navorsing oor pouses sê" },
          {
            t: "p",
            text: "In 'n studie van 2011 het Atsunori Ariga en Alejandro Lleras 'n groep mense 'n eentonige taak van 50 minute gegee wat voortdurende aandag vereis het. Gewoonlik neem die prestasie oor so 'n tydperk af. By dié wat twee keer langs die pad kortliks na 'n ander taak oorgeskakel het, **het dit nie afgeneem nie**. Die outeurs se verklaring: 'n kort pouse laat die brein die doel “herbegin” en die aandag slyt nie.",
          },
          {
            t: "p",
            text: "In 'n studie van 2023 het Felicitas Biwer en kollegas **vaste pouses**, soos in die Pomodoro-tegniek, vergelyk met pouses wat studente geneem het wanneer hulle wou. Met vaste pouses het die studente **minder moegheid, meer konsentrasie en meer motivering** gerapporteer en ongeveer ewe veel gedoen.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Die data steun dus die algemene idee, kort en gereelde pouses, maar nie die presiese getalle nie. Niks magies gebeur by minuut 25 nie.",
          },
        ],
      },
      {
        id: "studeer",
        h2: "Die Pomodoro-metode vir studeer",
        blocks: [
          {
            t: "p",
            text: "Hoe studeer 'n mens tuis met die Pomodoro-metode? Die eerstes wat dit probeer het, was studente, en dit pas goed by studie: jy sit lank, alles lei jou af en die moeilikste is om aan die gang te kom. Ons belowe nie dat jy “twee keer vinniger leer” nie: die metode maak begrip nie vinniger nie, maar help jou om meer dikwels te begin en minder weg te dwaal.",
          },
          {
            t: "ul",
            items: [
              "**Beplan in pomodoro's:** “twee pomodoro's vir hoofstuk drie, een vir die oefeninge” is makliker om na te kom as “biologie leer”.",
              "**Ten minste een pomodoro om te herroep.** Om vrae uit jou geheue te beantwoord, help die geheue meer as om weer te lees.",
              "**Rus behoorlik in die pouse.** 'n Nuusstroom op jou foon is ook werk vir die brein; 'n kort stappie of 'n glas water “herbegin” beter.",
              "**Versprei een vak se pomodoro's oor 'n paar dae** in plaas daarvan om hulle in een aand in te prop.",
              "**Die foon in 'n ander kamer** vir daardie 25 minute. Die eenvoudigste reël teen afleidings wat werk.",
            ],
          },
          {
            t: "p",
            text: "Hoeveel pomodoro's per dag? Daar is geen vaste getal nie: baie mense doen 6 tot 10 per dag met kopwerk, maar begin met 'n paar en kyk hoeveel jy kan hanteer sonder dat die gehalte daal.",
          },
        ],
      },
      {
        id: "by-die-werk",
        h2: "Pomodoro by die werk",
        blocks: [
          {
            t: "p",
            text: "By die werk is onderbrekings die grootste vyand: boodskappe, oproepe, “net 'n vinnige vraag”. 'n Pomodoro wat aan die gang is, is 'n geldige rede om eers 'n bietjie later te antwoord.",
          },
          {
            t: "compare",
            good: {
              title: "Geskik vir",
              items: [
                "Tekste, kode, ontledings, ontwerp: diep werk aan een taak.",
                "Dinge wat jy gedurig uitstel.",
                "Klein take saam: een pomodoro vir al die e-pos.",
              ],
            },
            bad: {
              title: "Nie geskik vir",
              items: [
                "Werk wat uit onderbrekings bestaan (kliëntediens, bystand).",
                "Diep werk wat 'n uur of langer duur: 'n langer rondte kan beter pas.",
                "Vergaderings en spanwerk.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro of tydblokke in die kalender? Die een sluit die ander nie uit nie. Die blokke bepaal **wat** jy op watter tyd van die dag doen, pomodoro **hoe** jy binne 'n blok werk.",
          },
        ],
      },
      {
        id: "foute",
        h2: "Algemene foute en hoe jy die tegniek by jou aanpas",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Dit moet presies 25 minute wees.", fact: "25/5 is Cirillo se standaard. Baie mense voel beter met 50/10 of 15/3. Wat saak maak, is 'n vaste rondte en 'n werklike pouse." },
              { myth: "Om die pouse oor te slaan, spaar tyd.", fact: "Die pouses is deel van die metode. Sonder hulle word die aandag reeds in die tweede uur vaag." },
              { myth: "'n Onderbroke pomodoro tel ook.", fact: "In die oorspronklike metode tel 'n onderbroke pomodoro nie: jy begin van voor af. Die teller wys jou werklike fokustyd." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Sommige mense vra of die tegniek by ADHD help. Baie vind rondtes met 'n tydhouer gerieflik, maar vrae oor ADHD bespreek jy die beste met 'n dokter of sielkundige.",
          },
          {
            t: "cta",
            href: "/breintoetse/schulte-tabel",
            title: "Warm jou aandag op",
            text: "Een minuut met die Schulte-tabel is 'n goeie manier om in werkmodus te kom voor die eerste pomodoro.",
            button: "Na die Schulte-tabel",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is die Pomodoro-metode?",
        a: "Dieselfde as die Pomodoro-tegniek: werk 25 minute aan een taak, neem 'n pouse van 5 minute en 'n lang pouse ná vier rondtes. Albei name word in Afrikaans gebruik.",
      },
      {
        q: "Hoekom juis 25 minute?",
        a: "So het Francesco Cirillo dit besluit: lank genoeg om vordering te maak, kort genoeg dat dit maklik is om te begin. Geen navorsing wys dat 25 minute optimaal is nie: pas die lengte by jou aan.",
      },
      {
        q: "Hoeveel pomodoro's per dag?",
        a: "Daar is geen vaste getal nie. Baie mense haal 6 tot 10 pomodoro's per dag met kopwerk; begin met 'n paar en kyk hoeveel jy kan hanteer sonder dat die gehalte daal.",
      },
      {
        q: "Wat doen 'n mens in die pouse van 5 minute?",
        a: "Wat die aandag vernuwe: opstaan, uitrek, 'n entjie stap, water drink, ver weg kyk. Om met 'n nuwe taak te begin of in boodskappe te verdwyn, is nie 'n goeie idee nie.",
      },
      {
        q: "Wat doen 'n mens as jy in die middel van 'n pomodoro onderbreek word?",
        a: "As dit kan wag, skryf dit neer en keer terug na die taak. Andersins stop die pomodoro, hanteer die saak en begin 'n nuwe een.",
      },
      {
        q: "Watter pomodoro-tydhouer is die beste?",
        a: "Een wat nie steur nie: een klik om te begin, 'n rustige sein en verstelbare tye. Die tydhouer op hierdie bladsy doen presies dit, gratis en sonder 'n rekening.",
      },
      {
        q: "Werk hierdie pomodoro-tydhouer sonder internet?",
        a: "Ja. Sodra die bladsy een keer oop is, werk dit in die blaaier se oortjie, sonder 'n rekening. Die instellings en vandag se telling bly in jou blaaier.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/breintoetse/schulte-tabel", title: "Schulte-tabel", body: "Vind die getalle in volgorde sonder om jou oë van die middel af te haal." },
      { href: "/breinspeletjies/bourdon-toets", title: "Bourdon-toets", body: "Vind en tel die teikentekens: die klassieke vir volgehoue aandag." },
      { href: "/artikels/werkgeheue", title: "Werkgeheue", body: "Hoekom wisseling tussen take die aandag opvreet." },
    ],
    published: "2026-12-20",
  },
];
