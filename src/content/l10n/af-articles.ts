// Afrikaanse artikels (20.12.2026): spoedlees en hoe om jou geheue te verbeter. Feite en bronne soos in EN.
// Geen artikel oor gemiddelde leesspoed nie: daar is geen IReST-norm vir Afrikaans nie (STATUS_af.md).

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

export const AF_ARTICLES: Article[] = [
  // ───────────────────────── Spoedlees ─────────────────────────
  {
    key: "speed-reading",
    slug: "spoedlees",
    name: "Spoedlees",
    blurb: "Werk spoedlees? Wat navorsing sê en hoe jy regtig vinniger lees.",
    title: "Spoedlees: tegnieke, oefeninge en wat werk",
    description:
      "Spoedlees en speed reading: wat navorsing oor die tegnieke sê en hoe jy vinniger lees sonder om minder te verstaan. Met 'n oorsig van die tegnieke.",
    h1: "Spoedlees: wat regtig werk",
    cluster: "spoedlees · speed reading · vinniger lees",
    lead:
      "Spoedlees lewer minder as wat dit belowe: met oefening lees jy effens vinniger, maar baie keer vinniger net ten koste van begrip. Hier kortliks hoekom, watter tegnieke navorsers getoets het en wat jou regtig help om vinniger te lees.",
    takeaways: [
      "Die oë gly nie langs die reël nie, hulle **spring en stop**; jy lees in die stoppe, wat elk omtrent 'n kwart sekonde duur.",
      "Jy sien net 'n klein venster skerp: omtrent **14–15 letters** regs van die punt waarna jy kyk (vir Engels gemeet). Geen oefening maak dit merkbaar breër nie.",
      "Teen 'n spoed ver bo die normale **neem begrip af**: die hoofbevinding van 'n groot oorsig van 2016.",
      "Wat regtig help, is nie spektakulêr nie: meer lees, woordeskat en kennis opbou, tekste bewustelik deurblaai, afleidings verwyder.",
    ],
    sections: [
      {
        id: "hoe-ons-lees",
        h2: "Hoe lees regtig werk",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "duur 'n gewone stop van die oë: dan lees jy" },
              { value: "7–9", label: "letters is 'n tipiese oogsprong in Engels" },
              { value: "14–15", label: "letters regs sien die oog skerp (Engels)" },
            ],
          },
          {
            t: "p",
            text: "Die oë beweeg langs die reël in vinnige spronge, **sakkades**, en stop by **fiksasies**. Tydens 'n sprong sien ons feitlik niks; ons lees in die stoppe. 'n Geoefende leser maak 'n paar fiksasies per sekonde.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Diagram van oogbewegings langs 'n reël: fiksasies as kolle, sakkades as pyle, een regressie",
            caption: "Fiksasies (kolle) en sakkades (pyle) op 'n reël teks. Soms gaan die oog terug: dit is 'n regressie.",
            brief: "Схема 16:9: строка текста на африкаанс, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи на африкаанс: fiksasie, sakkade, regressie.",
          },
          {
            t: "p",
            text: "By elke fiksasie is net 'n klein gebied skerp: in metings in Engels omtrent 14–15 letters regs van die punt en 'n paar links. Daarbuite is die woorde te vaag om herken te word. Die oog se grense is die vernaamste rede waarom die kursusse se groot beloftes teen 'n muur vasloop.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Omtrent 10–15% van oogbewegings tydens lees gaan **terug**. Regressies gebeur gewoonlik wanneer iets nie verstaan is nie. Hulle is deel van die werk van begrip, nie 'n slegte gewoonte wat afgeleer moet word nie.",
          },
        ],
      },
      {
        id: "tegnieke",
        h2: "Speed reading: wat navorsing oor die tegnieke sê",
        blocks: [
          {
            t: "p",
            text: "In 2016 het 'n groep vooraanstaande leesnavorsers die beloftes van spoedlees en die kursusse noukeurig nagegaan en met navorsing vergelyk. So het dit met die gewildste tegnieke gegaan.",
          },
          {
            t: "table",
            head: ["Tegniek", "Wat dit belowe", "Wat navorsing wys"],
            rows: [
              ["**Lees met 'n vinger of wyser**", "Die oë beweeg gelykmatig vorentoe", "Help om tempo en aandag te hou. Geen data dat jy baie keer vinniger lees met volle begrip nie."],
              ["**'n Hele reël op 'n slag lees**", "Periferiese visie gebruik en meer vasvang", "Die skerp venster is klein. Woorde daarbuite herken jy nie: “sien” is nie lees nie."],
              ["**Die innerlike stem afskakel**", "Stil uitspraak vertraag", "Die innerlike stem lyk inteendeel of dit begrip help, veral in moeilike tekste."],
              ["**Apps met een woord op 'n slag** (RSVP)", "Geen onnodige oogbewegings nie", "Dit neem die moontlikheid weg om terug te gaan, en begrip van moeilike tekste neem af."],
              ["**Deurblaai**", "Net die belangrike lees", "'n Geldige tegniek, as jy weet dat jy besonderhede vir spoed verruil."],
            ],
          },
          {
            t: "compare",
            good: { title: "Hou stand", items: ["Blaai deur wanneer net die kern saak maak", "'n Wyser wat die aandag op die bladsy hou", "Kyk na die opskrifte voordat jy lees"] },
            bad: { title: "Hou nie stand nie", items: ["Drie keer vinniger met dieselfde begrip", "Oefen om die hele bladsy tegelyk te “sien”", "Die innerlike stem afskakel"] },
          },
        ],
      },
      {
        id: "vinniger-lees",
        h2: "Vinniger lees: wat regtig help",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lees meer en meer verskillend", text: "Geoefende lesers is veral vinnig omdat hulle woorde onmiddellik herken. Dit is omdat hulle hulle al ontelbare kere gesien het." },
              { title: "Bou jou woordeskat op", text: "Elke onbekende woord is 'n klein stop. Minder stoppe, vinniger lees." },
              { title: "Bou kennis van die onderwerp op", text: "Bekende onderwerpe lees jy vinniger en verstaan jy beter: daar is minder nuuts om te verwerk." },
              { title: "Kyk eers na die teks", text: "Kyk na die opskrifte, die eerste paragraaf en die slot. As jy weet waarheen die teks gaan, lees jy makliker." },
              { title: "Blaai bewustelik deur", text: "Vir baie alledaagse tekste is deurblaai presies wat jy nodig het. Wat saak maak, is dat jy eerlik weet dat jy deurblaai." },
              { title: "Verwyder afleidings", text: "Om weer te lees omdat jou aandag weggedwaal het, kos meer as wat enige oogtegniek gee." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Vergelyk “voor” en “ná” in spoed **en** begrip: neem 'n teks van soortgelyke moeilikheid, meet die tyd, bereken woorde per minuut en skryf 'n kort opsomming van wat jy gelees het. Herhaal ná 'n maand van gereelde lees.",
          },
        ],
      },
      {
        id: "oefeninge",
        h2: "Oefeninge in spoedlees: Schulte-tabelle en ander oefening",
        blocks: [
          {
            t: "p",
            text: "Schulte-tabelle en soortgelyke oefening aanlyn is deel van baie spoedleeskursusse. Hulle is 'n prettige en meetbare opwarming vir die aandag, en in die tabel word jy werklik vinniger. Maar die data wys nie dat lees met volle begrip daardeur verbeter nie. Oefen dus ter wille van die oefening.",
          },
          {
            t: "cta",
            href: "/breintoetse/schulte-tabel",
            title: "Schulte-tabel aanlyn",
            text: "Vind die getalle van 1 tot 25 in volgorde, so vinnig as wat jy kan. Tabelle van 3×3 tot 7×7.",
            button: "Speel",
          },
        ],
      },
      {
        id: "mites",
        h2: "Werk spoedlees? Mites en feite",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Met die regte tegnieke lees jy 1 000 woorde per minuut en verstaan jy alles.", fact: "Begrip neem af wanneer die spoed ver bo die normale gaan. Teen baie hoë spoed is dit deurblaai." },
              { myth: "Om in 'n reël terug te gaan, is 'n slegte gewoonte.", fact: "Regressies hoort by normale lees: hulle help om misverstande reg te stel." },
              { myth: "Apps wat een woord op 'n slag wys, is die kortpad na beter lees.", fact: "Hulle neem die moontlikheid weg om terug te gaan, en moeilike tekste verstaan jy swakker." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Wat is spoedlees?", a: "'n Versameling tegnieke wat belowe om leesspoed aansienlik te verhoog: 'n wyser, hele reëls lees, stil uitspraak afskakel, woorde een vir een wys. Kursusse belowe 'n veelvoud van die gewone spoed. In Engels heet dit speed reading." },
      { q: "Werk speed reading?", a: "Om met oefening effens vinniger te lees: ja. Baie keer vinniger met dieselfde begrip: nee. Navorsing wys dat mense teen baie hoë spoed net deur die teks blaai." },
      { q: "Hoe kan 'n mens vinniger lees?", a: "Deur baie en verskillend te lees, woordeskat en kennis op te bou, eers na die teks te kyk en deur te blaai wanneer net die kern saak maak. Van die kursusse se tegnieke hou net bewuste beheer van die aandag en deurblaai stand." },
      { q: "Moet ek ophou om die woorde in my kop uit te spreek?", a: "Navorsing wys dat die innerlike stem begrip help, veral in moeilike tekste. Wie dit onderdruk, betaal gewoonlik met begrip." },
      { q: "Watter uitslag is realisties?", a: "Om gemaklik in die boonste deel van die gewone reeks te lees, met volle begrip. Gereelde lees en 'n ryk woordeskat bring die meeste mense daar, mettertyd." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/breintoetse/schulte-tabel", title: "Schulte-tabel aanlyn", body: "Die aandagoefening waarvan spoedleeskursusse hou." },
      { href: "/artikels/geheue-verbeter", title: "Hoe om jou geheue te verbeter", body: "Wat werk en wat nie, volgens navorsing." },
      { href: "/breintoetse/stroop-toets", title: "Stroop-toets aanlyn", body: "Voel hoe outomatiese lees die kleur in die wiele ry." },
    ],
    published: "2026-12-20",
  },

  // ───────────────────────── Hoe om jou geheue te verbeter ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "geheue-verbeter",
    name: "Geheue verbeter",
    blurb: "Wat navorsing bevestig, of breinoefening help en watter gewoontes die beste werk.",
    title: "Hoe om jou geheue te verbeter: wat werk en wat nie",
    description:
      "Jou geheue verbeter sodat dit werk: wat navorsing bevestig (slaap, jouself toets, gespasieerde herhaling, oefening) en of breinoefening die geheue verbeter.",
    h1: "Hoe om jou geheue te verbeter: wat werk en wat nie werk nie",
    cluster: "geheue verbeter · geheue-oefeninge · geheue oefen · breinoefening",
    lead:
      "Jou geheue verbeter jy die beste met slaap, deur te herroep in plaas van weer te lees, met gespasieerde herhaling en gereelde oefening. Breinoefening maak jou beter in die speletjie self, maar doen min vir jou geheue in die daaglikse lewe.",
    takeaways: [
      "**Slaap** lê herinneringe vas; slaaptekort benadeel betroubaar aandag en leer.",
      "**Herroep** (ophaal in plaas van weer lees) help die geheue meer as herlees.",
      "**Gespasieerde herhaling** oor 'n paar dae klop om alles op een slag in te prop.",
      "**Kardio-oefening** hang saam met 'n beter geheue by ouer mense.",
      "**Breinoefening** verbeter betroubaar jou punte in die speletjie, maar doen min vir die geheue in die daaglikse lewe: drie groot bronne stem daaroor saam.",
    ],
    sections: [
      {
        id: "werk",
        h2: "Jou geheue oefen: dit is bewys",
        blocks: [
          {
            t: "table",
            head: ["Gewoonte", "Hoekom dit help", "So begin jy"],
            rows: [
              ["**Slaap**", "Herinneringe word grotendeels in die slaap vasgelê; te min slaap benadeel aandag en leer", "Vaste slaaptye, veral voor dae wanneer jy iets moet leer"],
              ["**Herroep**", "Om inligting op te haal, help die geheue meer as om dit weer te lees", "Maak die boek toe ná die lees en skryf neer wat jy onthou"],
              ["**Gespasieerde herhaling**", "Herhaling oor 'n paar dae werk beter as om alles op een slag te leer", "Herhaal ná een dag, ná 'n paar dae en ná 'n week"],
              ["**Oefening**", "By ouer mense hang oefening wat die pols laat styg saam met 'n beter geheue en 'n groter hippokampus", "'n Vinnige stap op die meeste dae van die week"],
            ],
          },
          {
            t: "p",
            text: "Sosiale kontak en om regtig nuwe vaardighede te leer, soos 'n taal of 'n musiekinstrument, hang ook op die lang duur saam met beter kognitiewe gesondheid.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Kan jy jou geheue verbeter of terugkry?",
            text: "Die oorsake van vergeetagtigheid is dikwels alledaags: slaaptekort, stres, multitaak, inligting wat jy net deurgeblaai het in plaas daarvan om dit te leer. Wat nooit regtig gestoor is nie, kan jy ook nie ophaal nie. As jy merk dat jou geheue duidelik swakker word, praat met jou dokter.",
          },
        ],
      },
      {
        id: "breinoefening",
        h2: "Geheue-oefeninge met speletjies: help dit regtig?",
        blocks: [
          { t: "p", text: "Navorsers onderskei tussen twee soorte vordering. Die verskil tussen hulle is die hele storie van breinoefening." },
          {
            t: "compare",
            good: { title: "Naby oordrag: betroubaar", items: ["Hoër punte in die geoefende speletjie", "Beter prestasie in baie soortgelyke take", "Sigbaar ná dae of weke"] },
            bad: { title: "Ver oordrag: min data", items: ["Name en afsprake onthou", "'n Lang gesprek volg", "Intelligensie en die daaglikse lewe in die algemeen"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "volwassenes het 6 weke lank aanlyn geoefen (2010)" },
              { value: "2 832", label: "ouer mense 10 jaar lank gevolg (ACTIVE)" },
              { value: "2016", label: "groot oorsig van die data oor breinoefening" },
            ],
          },
          {
            t: "table",
            head: ["Studie", "Wat gedoen is", "Wat daaruit gekom het"],
            rows: [
              ["**Owen e.a., 2010** (Nature)", "11 430 volwassenes het ses weke lank aanlyn geheue, logika en aandag geoefen", "Vordering in die geoefende take; in ongeoefende toetse feitlik geen verbetering nie, ook nie in soortgelyke nie"],
              ["**ACTIVE**, opvolg ná 10 jaar (2014)", "2 832 mense ouer as 65 het oefening in geheue, logika of verwerkingspoed gekry", "Die voordeel in logika en spoed het gebly; in die geheuegroep het dit verdwyn. Alle groepe het minder probleme in die daaglikse lewe gerapporteer (selfbeoordeling)"],
              ["**Simons e.a., 2016** (oorsig)", "Sielkundiges het die studies nagegaan waarna breinoefenmaatskappye verwys", "Baie data oor vordering in geoefende take, minder in verwante take, feitlik niks oor vaardighede in die daaglikse lewe nie"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "In 2016 het die Amerikaanse FTC boonop 'n skikking met 'n breinoefenmaatskappy aangegaan oor advertensiebeloftes wat as ongegrond beskou is. Groot beloftes oor geheue, punte of stadiger veroudering is rede vir twyfel.",
          },
        ],
      },
      {
        id: "vyf-minute",
        h2: "Jou geheue verbeter met oefeninge: vyf minute per dag",
        blocks: [
          { t: "p", text: "Vyf minute per dag: kombineer 'n speletjie met wat die data steun. 'n Eenvoudige daaglikse plan." },
          {
            t: "steps",
            items: [
              { title: "Warm op met 'n speletjie (2 min.)", text: "Kies een waarvan jy hou: 'n raaisel, Kaartpare of die Schulte-tabel." },
              { title: "Haal iets werkliks op (2 min.)", text: "Skryf sonder notas drie dinge neer wat jy gister geleer het. Dit is herroep." },
              { title: "Beplan die herhaling (1 min.)", text: "Skryf neer wat jy oor 'n paar dae gaan herhaal: so werk spasiëring." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "As jou geheue jou bekommer",
            text: "Speletjies vervang nie 'n besoek aan die dokter nie. As jy bekommerd is oor veranderinge in jou geheue of dié van iemand na aan jou, praat met 'n dokter: daar is erkende assesseringsinstrumente. Wees ook versigtig met vitamiene en aanvullings “vir die geheue”: die beloftes is ver voor die bewyse.",
          },
        ],
      },
      {
        id: "hoekom-speel",
        h2: "Hoekom dan speel?",
        blocks: [
          { t: "p", text: "'n Kort daaglikse speletjie kan op sigself 'n goeie gewoonte wees. Jy moet dit net om die regte redes kies." },
          {
            t: "ul",
            items: [
              "**Vyf minute van werklike aandag.** Geen kennisgewings nie, een taak.",
              "**Sigbare vordering.** Om beter te word in wat jy oefen, gee bevrediging en is werklike vordering in daardie vaardigheid.",
              "**'n Daaglikse barometer.** Jou uitslae verander met slaaptekort, stres en die tyd van die dag, en dit sê iets oor jou.",
              "**Plesier.** 'n Raaisel waarvan jy hou, is beter as 'n eindelose nuusstroom.",
            ],
          },
          {
            t: "p",
            text: "Brainura is 'n app vir oefening en ontspanning: ons sê dat die speletjies die take oefen waarop hulle gebaseer is, en ons belowe nie dat hulle enigiets diagnoseer, behandel of voorkom nie.",
          },
        ],
      },
    ],
    faq: [
      { q: "Help breinoefening om jou geheue te verbeter?", a: "Dit verbeter betroubaar jou punte in die speletjies self en in baie soortgelyke take. Data dat dit die geheue in die daaglikse lewe verbeter, ontbreek feitlik heeltemal." },
      { q: "Kan 'n mens jou geheue oefen?", a: "Ja, veral hoe jy leer en ophaal: goeie slaap, herroep in plaas van weer lees, gespasieerde herhaling saam met oefening en sosiale kontak is beter bewys as speletjies alleen." },
      { q: "Hoe oefen ek my geheue in die daaglikse lewe?", a: "Kombineer 'n paar gewoontes: gereelde slaap, haal elke dag op wat jy geleer het sonder hulpmiddels, herhaal ná 'n paar dae en gaan stap of doen kardio-oefening. Die effek bou oor weke op." },
      { q: "Kan jy jou korttermyngeheue oefen?", a: "Om 'n bepaalde taak te oefen, soos Kaartpare of die posisie van voorwerpe onthou, verbeter juis daardie taak. As jy dit in die daaglikse lewe wil benut, het jy bewuste tegnieke nodig: sit in woorde wat jy sien en stel jou 'n toneel voor." },
      { q: "Is geheue-oefeninge vir ouer mense?", a: "Dieselfde gewoontes geld op enige ouderdom: slaap, oefening, sosiale kontak, nuwe vaardighede en herroep. As jy bekommerd is oor veranderinge in jou geheue, praat met jou dokter." },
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
      { href: "/breintoetse/geheuetoets", title: "Geheuetoets aanlyn", body: "Die span van jou korttermyn- en werkgeheue in twee minute." },
      { href: "/artikels/werkgeheue", title: "Werkgeheue", body: "Wat werkgeheue is en wat dit regtig help." },
      { href: "/breinspeletjies/kaartpare", title: "Kaartpare aanlyn", body: "Die kaartpare, gereed om dadelik te speel." },
    ],
    published: "2026-12-20",
  },
];
