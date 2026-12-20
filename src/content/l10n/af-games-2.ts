// Afrikaanse speletjiebladsye, tweede deel (20.12.2026). Aanspreekvorm «jy». “Spieëllees” (mirror-reading) is nie hier nie:
// die leesspeletjies is in die app vir af versteek, want Afrikaanse leestekste bestaan nog nie.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./af-games";

const U = "2026-12-20";

export const AF_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Kwarte (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Kwarte",
    blurb: "Die Japannese raaisel Shikaku: verdeel die rooster in reghoeke volgens die getalle.",
    page: {
      title: "Shikaku: reëls van die logikaraaisel",
      description:
        "Shikaku is 'n Japannese logikaraaisel: verdeel die rooster in reghoeke met 'n oppervlakte gelyk aan die getal daarin. Reëls, wenke en vlakke in Brainura.",
      h1: "Shikaku: die logikaraaisel met reghoeke",
      cluster: "Shikaku · logikaraaisels vir volwassenes · Japannese raaisels",
      lead:
        "Shikaku is 'n Japannese logikaraaisel: verdeel die rooster in reghoeke sodat elke reghoek presies een getal bevat en die getal gelyk is aan sy oppervlakte. Jy tel net blokkies, die res is logika. In Brainura heet die speletjie “Kwarte”.",
      howToPlay: [
        { title: "Teken", text: "Sleep jou vinger oor die rooster om 'n reghoek te teken." },
        { title: "Een getal per deel", text: "In elke reghoek staan presies een getal." },
        { title: "Oppervlakte = getal", text: "Die aantal blokkies is gelyk aan die getal." },
        { title: "Vul alles", text: "Bedek die hele rooster sonder gate of oorvleueling. Tik op 'n reghoek om dit te verwyder." },
      ],
      sections: [
        {
          id: "vorms",
          h2: "Watter reghoeke elke getal toelaat",
          blocks: [
            {
              t: "table",
              head: ["Getal", "Moontlike reghoeke", "Hoe dit help"],
              rows: [
                ["1", "1×1", "Altyd een blokkie: teken dit dadelik"],
                ["4", "1×4, 2×2, 4×1", "Drie vorms, dikwels pas net een"],
                ["5, 7 (priemgetalle)", "1×5, 5×1 · 1×7, 7×1", "Net reguit stroke: hoogstens twee rigtings"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Vier vorms: wag totdat die bure opgelos is"],
              ],
            },
            shot("Kwarte", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "oplos",
          h2: "So los jy Shikaku op",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begin by die voor die hand liggende", text: "Eene en getalle in 'n hoek of vasgedruk tussen ander getalle het dikwels net een moontlike vorm." },
                { title: "Kyk na leë blokkies", text: "As net een getal se reghoek 'n blokkie kan bereik, behoort die blokkie aan daardie getal. Dit maak dikwels 'n moeilike raaisel oop." },
                { title: "Gebruik die priemgetalle", text: "5 of 7 is altyd 'n reguit strook: jy kontroleer hoogstens twee rigtings." },
                { title: "Kontroleer ná elke skuif", text: "Elke reghoek neem moontlikhede van sy bure weg. Kyk watter getalle langsaan nou eenduidig is." },
              ],
            },
          ],
        },
        {
          id: "logikaraaisels",
          h2: "Logikaraaisels vir volwassenes: vlakke en oorsprong",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "die eerste roosters, baie leidrade" },
                { value: "10×10", label: "die grootste roosters, minder leidrade" },
                { value: "1", label: "oplossing per raaisel, sonder raai" },
              ],
            },
            {
              t: "p",
              text: "Die roosters groei oor 6×6, 7×7 en 8×8 tot 9×9 en 10×10. Die raaisel kom uit Japan, waar raaiseltydskrifte dit bekend gemaak het; elders in die wêreld heet dit **Shikaku** (“verdeel in vierkante”), in Brainura “Kwarte”.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Moenie dit met Shikaku uit Naruto verwar nie",
              text: "As jy na die woord soek, verskyn ook 'n karakter uit die anime-reeks Naruto. Dit het niks met die raaisel te doen nie: hier draai alles om reghoeke en getalle.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat is die reëls van Shikaku?", a: "Verdeel die rooster in reghoeke sodat elke reghoek presies een getal bevat en die oppervlakte gelyk is aan daardie getal. Elke blokkie behoort aan een of ander reghoek." },
        { q: "Moet 'n mens raai?", a: "Nee. Elke raaisel in Brainura het presies een oplossing wat jy met logika vind." },
        { q: "Watter logikaraaisels lyk soos Shikaku?", a: "Sudoku en kakuro behoort tot dieselfde familie getalraaisels op 'n rooster. Sudoku is ook in Brainura." },
        { q: "Is “Kwarte” gratis?", a: "Dit is 'n Premium-speletjie wat deel van die Premium-intekening is." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spieëlteken ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "spieelteken",
    name: "Spieëlteken",
    blurb: "Teken die ander helfte van die prent, simmetries om die as.",
    page: {
      title: "Spieëlteken: teken die simmetriese helfte",
      description:
        "Spieëlteken as speletjie vir ruimtelike insig: teken die simmetriese helfte van 'n prent, blokkie vir blokkie. Die reël van simmetrie, vlakke en wenke.",
      h1: "Spieëlteken: voltooi die simmetriese prent",
      cluster: "spieëlteken · simmetrie · spieëlbeeld teken",
      lead:
        "Die helfte van die prent is op 'n rooster. Teken die ander helfte: 'n presiese spieëlbeeld in 'n spieël op die stippellyn-as, met jou vinger, blokkie vir blokkie.",
      howToPlay: [
        { title: "Begin by die as", text: "Tik op die beginpunt op die stippellyn." },
        { title: "Teken", text: "Beweeg jou vinger. Die lyn bly reguit en 'n hoek sluit wanneer jy van rigting verander." },
        { title: "Korrigeer versigtig", text: "As jy weer oor jou lyn gaan, word dit uitgevee, maar elke uitgeveegde hoek kos akkuraatheid." },
        { title: "Doel", text: "Bereik die doelsirkel en sien hoe akkuraat jou helfte is." },
      ],
      sections: [
        {
          id: "hoekom-moeilik",
          h2: "Hoekom spieëlteken moeiliker is as wat dit lyk",
          blocks: [
            {
              t: "p",
              text: "'n Spieël ruil links en regs om, maar laat bo en onder met rus. Jou hand wil net die vorm kopieer, so elke draai is 'n klein besluit: na die as toe of daarvan weg? Hoe verder die lyn van die as af gaan, hoe makliker verloor jy die afstand: 'n fout van een blokkie by die eerste hoek sleep jy die hele pad tot by die doel saam.",
            },
            {
              t: "table",
              head: ["Vlak", "Wat jy sien terwyl jy teken"],
              rows: [
                ["1–10", "Die regte pad as 'n dowwe spoor"],
                ["11+", "Niks: jy teken blind, die oplossing verskyn by die doel"],
                ["Hoër", "Meer hoeke en meer afsonderlike dele in die prent"],
              ],
            },
            shot("Spieëlteken", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "reel",
          h2: "'n Spieëlbeeld op 'n rooster teken: die reël in drie reëls",
          blocks: [
            {
              t: "p",
              text: "Spieëlsimmetrie is oral: skoenlappervlerke, die voorkant van baie huise, 'n blaar, ons eie gesig wat tog nooit heeltemal simmetries is nie. Omdat ons dit gedurig sien, lyk dit maklik om na te boots. Die brein herken 'n simmetriese vorm dadelik, maar om dit punt vir punt op te bou is iets anders: jy moet afstande meet en rigtings in jou kop omkeer.",
            },
            {
              t: "table",
              head: ["Op die voorbeeld", "In die helfte wat jy teken"],
              rows: [
                ["Twee blokkies links van die as", "Twee blokkies regs van die as"],
                ["'n Lyn op na regs", "'n Lyn op na links"],
                ["'n Hoek bo-aan", "'n Hoek op dieselfde hoogte"],
              ],
              note: "Die afstande van die as bly dieselfde, horisontale rigtings word omgekeer, die hoogte verander nie.",
            },
          ],
        },
        {
          id: "wenke",
          h2: "So teken jy die ander helfte akkuraat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Volg eers met jou oë", text: "Een keer langs die voorbeeld kyk voordat jy begin, spaar later uitvee." },
                { title: "Tel blokkies, moenie raai nie", text: "Elke gespieëlde hoek is ewe ver van die as as die oorspronklike hoek." },
                { title: "Hoek vir hoek", text: "Vind die voorbeeld se volgende hoek, spieël sy posisie en trek eers daardie lyn." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nie die laboratorium se spieëltekentoets nie",
              text: "In die klassieke navorsingstaak trek jy 'n prent na terwyl jy net jou eie hand in 'n spieël sien. Hier sien jy jou hand soos gewoonlik en teken jy die gespieëlde helfte op jou eie.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat oefen spieëlteken?", a: "Ruimtelike insig: om 'n vorm in jou kop vas te hou en om te draai. 'n Prettige oefening in juis daardie vaardigheid; beloftes van groot voordele vir die brein bevestig navorsing nie." },
        { q: "Is dit dieselfde as om met albei hande tegelyk te teken?", a: "Nee. Om met albei hande tegelyk te teken, is koördinasie: daarvoor het Brainura die speletjie “Sinkroon teken”. Hier teken een hand die simmetriese helfte." },
        { q: "Is dit die spieëltoets uit die sielkunde?", a: "Nee. In die klassieke toets trek jy 'n prent na en kyk jy na jou hand in 'n spieël. Hier sien jy jou hand soos gewoonlik en teken jy die gespieëlde helfte op jou eie." },
        { q: "Is die speletjie gratis?", a: "Dit is 'n Premium-speletjie wat deel van die Premium-intekening is." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Raai die emosie (gesigsuitdrukkings) ─────────────────────────
  {
    key: "read-the-face",
    slug: "emosies-herken",
    name: "Raai die emosie",
    blurb: "Benoem die emosie op die gesig, van 'n breë glimlag tot 'n sweempie minagting.",
    page: {
      title: "Emosies herken: 'n speletjie met gesigsuitdrukkings",
      description:
        "Die speletjie “Raai die emosie”: herken emosies uit gesigsuitdrukkings, van 'n breë glimlag tot minagting, en leer om dié wat ooreenstem uit mekaar te hou.",
      h1: "Emosies herken: lees gevoelens van die gesig af",
      cluster: "emosies herken · gesigsuitdrukkings · mikro-uitdrukkings",
      lead:
        "Die beginsel is eenvoudig: 'n gesig verskyn en jy benoem die emosie wat dit uitdruk. Op hoë vlakke word die uitdrukkings fyner, verskyn hulle vir 'n breukdeel van 'n sekonde of wys hulle net die oë. So oefen jy om emosies uit gesigsuitdrukkings te herken, in kort rondtes.",
      howToPlay: [
        { title: "Kyk", text: "'n Gesig verskyn. Tik op die emosie wat dit wys." },
        { title: "Antwoord vinnig", text: "Hoe vinniger jy antwoord, hoe meer punte per gesig." },
        { title: "Leer uit jou foute", text: "Verkeerd? Die gesig verskyn met die volle uitdrukking en die regte naam lig op." },
        { title: "Groei", text: "Die emosies word fyner en die antwoorde lyk meer na mekaar. Later verskyn die gesig net vlugtig, soms sien jy net die oë." },
      ],
      sections: [
        {
          id: "herken",
          h2: "Emosies herken: so lees jy gesigsuitdrukkings",
          blocks: [
            {
              t: "table",
              caption: "Waarna om te kyk",
              head: ["Emosie", "Kenmerke"],
              rows: [
                ["**Vreugde** (eg)", "Die wange lig en lagplooie verskyn rondom die oë. 'n Beleefde glimlag sit dikwels net op die lippe."],
                ["**Verbasing**", "Die wenkbroue lig in 'n boog, die oë rek wyd oop, die ken sak."],
                ["**Vrees**", "Ook wyd oop oë, maar die wenkbroue trek saam en die lippe rek na die kante."],
                ["**Woede**", "Die wenkbroue sak en trek saam, die lippe druk op mekaar."],
                ["**Afkeer**", "Die neus trek plooie, die bolip lig."],
                ["**Minagting**", "Aan een kant: een mondhoek span en lig."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Vrees of verbasing?",
              text: "By albei rek die oë wyd oop. Kyk na die wenkbroue: in 'n boog gelig is verbasing, saamgetrek is vrees.",
            },
            shot("Raai die emosie", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "gesigte",
          h2: "Gesigte met kode geteken: so ontstaan hulle",
          blocks: [
            {
              t: "p",
              text: "Die gesigte word deur die app self geteken, uitgaande van die spierbewegings waaruit elke uitdrukking bestaan, volgens die **Facial Action Coding System (FACS)** wat wetenskaplikes gebruik. So kan die speletjie presies instel hoe sterk die uitdrukking is en dieselfde emosie op gesigte van verskillende ouderdomme en voorkoms wys.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emosies: die ses klassieke plus minagting" },
                { value: "1", label: "daarvan sien jy net aan een kant van die gesig" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "En mikro-uitdrukkings?",
              text: "Die kort flits van die gesig op hoë vlakke herinner aan sogenaamde mikro-uitdrukkings. Maar dit is 'n oefening in aandag vir gesigte, geen “leuenverklikker” nie: uit gesigsuitdrukkings kan 'n mens nie betroubaar bepaal of iemand lieg nie.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kan 'n mens beter word in die herken van emosies?", a: "Met oefening herken mense gesigsuitdrukkings vinniger en met meer sekerheid in take soos hierdie. In 'n regte gesprek tel konteks, stem en lyftaal ook: sien die speletjie as oefening in aandag, nie as 'n empatietoets nie." },
        { q: "Wat is mikro-uitdrukkings?", a: "Baie kort, onwillekeurige gesigsuitdrukkings wat 'n emosie kan wys voordat die persoon dit kan wegsteek. Die idee is gewild, maar navorsing steun nie dat dit gebruik kan word om leuens te ontbloot nie." },
        { q: "Watter emosies is in die speletjie?", a: "Vreugde, hartseer, woede, vrees, verbasing, afkeer en minagting, in wisselende sterkte." },
        { q: "Is dit 'n toets van emosionele intelligensie?", a: "Nee. Toetse van emosionele intelligensie is vraelyste oor gedrag en verhoudings. “Raai die emosie” is 'n speletjie wat oor die lees van gesigsuitdrukkings gaan." },
        { q: "Is die speletjie gratis?", a: "Dit is 'n Premium-speletjie wat deel van die Premium-intekening is. “Empatie”, 'n vinniger speletjie oor aangename en onaangename uitdrukkings, is ook deel van Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Lynvolg ─────────────────────────
  {
    key: "line-tracing",
    slug: "lynvolg",
    name: "Lynvolg",
    blurb: "Volg 'n lyn in die warboel met jou oë en vind waar dit eindig.",
    page: {
      title: "Lynvolg: 'n oefening in visuele persepsie",
      description:
        "Volg die lyn deur 'n warboel net met jou oë en vind waar dit eindig. 'n Oefening in visuele persepsie en aandag vir volwassenes.",
      h1: "Lynvolg: volg die lyn met jou oë",
      cluster: "lynvolg · visuele persepsie · lyne volg",
      lead:
        "Links getalle, regs letters en in die middel 'n kluwe lyne wat mekaar kruis. Jy volg een daarvan net met jou oë en tik op die letter waar dit eindig. Geen kleuterskooltaak nie: dosyne kruisings en 'n klok.",
      howToPlay: [
        { title: "Vind die begin", text: "Onder die kluwe verskyn 'n getal. Vind sy lyn aan die linkerkant." },
        { title: "Net met jou oë", text: "Hou jou oë op die lyn deur al die kruisings, sonder jou vinger." },
        { title: "Tik op die einde", text: "Tik op die letter waar die lyn eindig." },
        { title: "Groei", text: "Op hoë vlakke kom meer lyne, kruisings en lusse." },
      ],
      sections: [
        {
          id: "oorsprong",
          h2: "Waar die idee vandaan kom",
          blocks: [
            {
              t: "p",
              text: "Die speletjie is gebaseer op die **Groffman Visual Tracing Test**, 'n taak uit navorsing oor sig en aandag: jy volg 'n lyn in 'n kluwe met jou oë sonder om jou vinger te gebruik. Die oë moet op een pad bly terwyl dosyne ander probeer om hulle weg te trek.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Probeer dit op papier",
              text: "Teken met 'n potlood vyf lang, kronkelende lyne wat mekaar so dikwels moontlik kruis, sit getalle links en letters regs en vra iemand om te sê waar lyn 3 eindig, net met die oë. Ruil dan rolle om. Jy sal gou agterkom dat die skerp kruisings die moeilikste is: juis daar gebeur ook die meeste foute in die speletjie.",
            },
            shot("Lynvolg", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "wenke",
          h2: "Visuele persepsie: so verloor jy nie die lyn nie",
          blocks: [
            {
              t: "ul",
              items: [
                "**Gaan stadiger by kruisings.** Die meeste foute gebeur waar twee lyne mekaar in 'n skerp hoek ontmoet. Kyk waarheen jou lyn voortgaan voordat jy verder gaan.",
                "**Geen hande nie.** Met jou vinger is dit makliker en juis daarom gaan hierdie speletjie oor die oë.",
                "**Die lyn verloor? Begin oor.** Gaan terug na die begin eerder as om in die middel van die kluwe te raai.",
              ],
            },
            {
              t: "p",
              text: "Visuele persepsie is 'n oorkoepelende term vir hoe die brein interpreteer wat die oë sien: vorms, afstande, rigtings. Hier oefen jy veral een deel daarvan: om jou oë op 'n bepaalde baan te hou terwyl alles anders probeer steur.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Nog 'n oefening net vir die oë",
              text: "Die Schulte-tabel: vind die getalle van 1 tot 25 in volgorde met jou periferiese visie.",
              button: "Probeer aanlyn",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat oefen hierdie oefening?", a: "Om 'n lyn tussen afleidings te volg, vra oogbewegings wat agternasit en selektiewe aandag. Soos by alle breinoefenspeletjies word jy veral beter in die speletjie self." },
        { q: "Hoekom moet jy nie die lyn met jou vinger volg nie?", a: "Met jou vinger is dit baie makliker: dit hou die plek vas terwyl die oë dwaal. Die doel is dat die oë alleen die pad hou." },
        { q: "Is dit oefeninge vir kinders?", a: "Take vir visuele persepsie vir die kleuterskool oefen iets anders. Hierdie speletjie is vir volwassenes: dosyne lyne wat mekaar kruis, lusse en 'n klok." },
        { q: "Is die speletjie gratis?", a: "Ja, dit is een van Brainura se gratis speletjies, sonder advertensies." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (prentraaisels) ─────────────────────────
  {
    key: "mathmoji",
    slug: "mathmoji",
    name: "Mathmoji",
    blurb: "Somme met prentjies: vind uit wat elke simbool werd is en los die laaste reël op.",
    page: {
      title: "Wiskunderaaisels met prentjies: emoji-raaisels met antwoorde",
      description:
        "Wiskunderaaisels met prentjies vir volwassenes: vind die getal agter elke simbool en los die laaste som op. Voorbeeld met antwoord en die algemeenste strikke.",
      h1: "Wiskunderaaisels met prentjies: die speletjie “Mathmoji”",
      cluster: "wiskunderaaisels met prentjies · rekenraaisels · emoji-raaisel",
      lead:
        "'n Paar somme waarin simbole die plek van getalle inneem. Vind uit wat elke prentjie werd is en los die laaste reël op. Sulke raaisels word gereeld op sosiale media gedeel; in Brainura heet die speletjie “Mathmoji”.",
      howToPlay: [
        { title: "Kyk", text: "Elke simbool staan vir 'n bepaalde getal." },
        { title: "Los stap vir stap op", text: "Begin by die som met een onbekende en vervang dan." },
        { title: "Antwoord", text: "Los die laaste reël op en kies die regte antwoord." },
      ],
      sections: [
        {
          id: "voorbeeld",
          h2: "Wiskunderaaisels met prentjies: 'n voorbeeld met antwoord",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Net een soort simbool, so 'n appel is **10** werd." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + twee piesangs = 18, so 'n piesang is **4** werd." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metode",
          h2: "Rekenraaisels: die metode in vier stappe",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vind die eenvoudigste reël", text: "Die een met een soort simbool, of met twee waarvan jy een reeds ken." },
                { title: "Skryf die waarde neer", text: "In jou kop of op papier: 🍎 = 10. Moenie op jou gevoel staatmaak nie." },
                { title: "Vervang", text: "Sit die gevonde waarde in die ander reëls: elke reël het nou een onbekende minder." },
                { title: "Lees die laaste reël weer", text: "Kontroleer die tekens, die aantal simbole en wat gevra word voordat jy 'n antwoord kies." },
              ],
            },
            {
              t: "p",
              text: "Dit is dieselfde metode as stelsels vergelykings in die skool, net met vrugte en diere in plaas van x en y. Wie dit stap vir stap volg, maak baie minder foute as wie op die oog af raai.",
            },
          ],
        },
        {
          id: "strikke",
          h2: "So vermy jy die strikke",
          blocks: [
            {
              t: "p",
              text: "Die verkeerde antwoorde is nie toevallig nie: hulle kom van algemene foute. 'n Te maklike antwoord is die moeite werd om te kontroleer:",
            },
            {
              t: "ul",
              items: [
                "**'n verwarde teken**: + as − gelees;",
                "**'n vergete faktor**: 'n simbool een keer getel in plaas van twee keer;",
                "'n antwoord wat **een te groot of te klein** is;",
                "**omgeruilde waardes** van twee simbole.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "In sommige raaisels word die vraag omgedraai: dan word gevra na die waarde van 'n simbool of die teken wat in die som ontbreek. Lees eers wat gevra word en reken dan.",
            },
          ],
        },
        {
          id: "sosiale-media",
          h2: "Hoekom hierdie raaisels so baie gedeel word",
          blocks: [
            {
              t: "p",
              text: "Somme met prentjies lyk soos 'n grap, maar is regte algebra: elke simbool is 'n veranderlike en die oplossing is dieselfde vervanging as in die skool. Eenvoudige prentjies en 'n slinkse laaste reël: daarom word hulle gedeel en die antwoord bespreek.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Moet 'n mens goed wees in wiskunde?", a: "Nee. Die somme is eenvoudig, die moeilikheid lê in noukeurige lees en logika stap vir stap." },
        { q: "Is dit raaisels vir kinders?", a: "Die eerste vlakke kan almal hanteer, maar dan kom slinkser raaisels vir volwassenes: strikke tussen die antwoorde en omgekeerde vrae." },
        { q: "Is “Mathmoji” gratis?", a: "Dit is 'n Premium-speletjie wat deel van die Premium-intekening is." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Wiskundeslang ─────────────────────────
  {
    key: "math-snake",
    slug: "wiskundeslang",
    name: "Wiskundeslang",
    blurb: "Stuur die slang na die regte antwoord: 'n verkeerde getal beëindig die speletjie.",
    page: {
      title: "Wiskundeslang: 'n slangspeletjie met somme",
      description:
        "Wiskundeslang is 'n slangspeletjie met somme: stuur die slang na die regte antwoord, 'n verkeerde getal beëindig die spel. Reëls en wenke.",
      h1: "Wiskundeslang: 'n slang met somme",
      cluster: "Wiskundeslang · slangspeletjie · wiskundespeletjie aanlyn",
      lead:
        "Die klassieke slangspeletjie met 'n nuwe draai: bo die speelbord staan 'n som en die slang moet die regte antwoord eet. As jy aan die verkeerde getal byt, is die speletjie verby.",
      howToPlay: [
        { title: "Reken", text: "Los die som in die spraakborrel op." },
        { title: "Stuur", text: "Met die pyltjiesleutels stuur jy die slang na die regte antwoord." },
        { title: "Geen foute nie", text: "'n Verkeerde getal beëindig die speletjie onmiddellik." },
        { title: "Groei", text: "Elke regte antwoord gee 'n nuwe som en 'n langer slang. Deur die rande kom jy aan die ander kant uit, maar jy mag nie aan jou eie stert byt nie." },
      ],
      sections: [
        {
          id: "twee-take",
          h2: "'n Slangspeletjie met twee take tegelyk",
          blocks: [
            {
              t: "p",
              text: "Die speletjie dwing jou om tegelyk te reken en 'n roete te beplan. Stop en dink werk nie: die slang beweeg aanhoudend, so die antwoord moet kom terwyl jy reeds stuur. Later word die somme moeiliker en die slang vinniger en langer.",
            },
            {
              t: "p",
              text: "Daarom gaan die roete meer dikwels verkeerd as die som: terwyl jy na die uitkoms soek, moet jy weet waar kop en stert is en watter pad na die regte getal nog oop is. Hoofrekene en beplanning ding mee om dieselfde aandag.",
            },
            {
              t: "compare",
              good: { title: "Kan reggemaak word", items: ["'n Verkeerde draai", "'n Lang ompad", "Deur die rand gaan"] },
              bad: { title: "Die speletjie is verby", items: ["Die verkeerde getal eet", "Aan jou eie stert byt"] },
            },
            shot("Wiskundeslang", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "wenke",
          h2: "Wenke vir die slangspeletjie",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Reken eers, stuur dan", text: "'n Verkeerde draai kan reggemaak word, 'n verkeerde getal nie." },
                { title: "Gebruik die rande", text: "Uit aan die een kant en in aan die ander kant is dikwels die kortste pad." },
                { title: "Pas op vir die stert", text: "Wanneer die slang groei, lê die draaie so dat daar plek is vir die volgende een." },
              ],
            },
            {
              t: "p",
              text: "As jy die ou slangspeletjie van die Nokia-fone ken, is die beheer dieselfde. Die verskil is dat die kos hier nie lukraak is nie: net een getal op die bord is die regte een.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-speletjie",
              text: "Premium-speletjies is deel van die Premium-intekening. 'n Goeie begin is “Vinnige Somme”, die gratis oefening in hoofrekene.",
            },
          ],
        },
      ],
      faq: [
        { q: "Watter soort rekenwerk is in die speletjie?", a: "Vinnige hoofrekene wat moeiliker word hoe langer die speletjie aanhou." },
        { q: "Wat onderskei dit van 'n gewone slangspeletjie?", a: "Die beheer is dieselfde, maar net een “kos” is reg: die regte antwoord op die som. Alle ander getalle beëindig die speletjie, so reken eers en stuur dan." },
        { q: "Is “Wiskundeslang” gratis?", a: "Dit is 'n Premium-speletjie wat deel van die Premium-intekening is. Die gratis alternatief is “Vinnige Somme”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-toets ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-toets",
    name: "Bourdon-toets",
    blurb: "Bourdon se deurhaaltoets as speletjie: vind en tel al die teikens op die bord.",
    page: {
      title: "Bourdon-toets: 'n aandagtoets as speletjie",
      description:
        "Die Bourdon-toets as speletjie vir die aandag: tel letters, syfers, dobbelsteenkolle of sterrebeelde. Die oorsprong van die toets en hoe jy foute vermy.",
      h1: "Bourdon-toets: die klassieke aandagtoets as speletjie",
      cluster: "Bourdon-toets · aandagtoets · deurhaaltoets",
      lead:
        "Hier is die Bourdon-toets in speletjievorm: in Brainura kry jy 'n bord vol tekens en een teiken. Gaan die bord noukeurig deur, tel elke keer dat die teiken verskyn en kies die regte getal voordat die tyd om is.",
      howToPlay: [
        { title: "Bekyk die teiken", text: "Bo die bord staan 'n letter, 'n syfer, 'n dobbelsteenkant of 'n sterrebeeld." },
        { title: "Soek en tel", text: "Tel elke keer dat die teiken op die bord verskyn." },
        { title: "Kies die getal", text: "Kies die regte totaal tussen die antwoorde." },
        { title: "Betyds", text: "Antwoord voordat die tyd om is. Op hoë vlakke is die borde digter en die tekens meer eenders." },
      ],
      sections: [
        {
          id: "weergawes",
          h2: "Vier weergawes",
          blocks: [
            {
              t: "table",
              head: ["Weergawe", "Wat jy tel", "Waar die moeilikheid lê"],
              rows: [
                ["**Letters**", "Die teikenletter", "Letters wat ooreenstem, soos b, d en p of m en n"],
                ["**Syfers**", "Die teikensyfer", "Syfers wat ooreenstem, soos 6 en 9"],
                ["**Dobbelsteen**", "'n Dobbelsteenkant", "Om vyf en ses kolle met een oogopslag te onderskei"],
                ["**Sterrebeelde**", "'n Patroon van sterre", "Patrone in plaas van tekens"],
              ],
            },
            shot("Bourdon-toets", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "wat-is-dit",
          h2: "Wat is die Bourdon-toets?",
          blocks: [
            {
              t: "p",
              text: "Die taak gaan terug op die Franse sielkundige **Benjamin Bourdon**, wat aan die einde van die 19de eeu 'n eksperiment beskryf het waarin letters deurgehaal word. Weergawes daarvan, **deurhaaltoetse**, word steeds in die sielkunde gebruik om te sien hoe volhardend en selektief iemand se aandag is: hoe gelykmatig die persoon die materiaal deurgaan sonder om teikens mis te kyk of dubbel te tel.",
            },
            {
              t: "callout",
              kind: "note",
              title: "'n Speletjie, nie 'n diagnose nie",
              text: "By 'n sielkundige is dit 'n meetinstrument met 'n vaste prosedure. Hier is dit 'n oefenspeletjie vir volwassenes: die uitslag is geen diagnose nie, en dit kan net 'n kundige maak.",
            },
          ],
        },
        {
          id: "familie",
          h2: "Deurhaaltoetse: 'n familie take",
          blocks: [
            {
              t: "p",
              text: "Ná Bourdon is baie soortgelyke take ontwikkel. Hulle het almal dieselfde opbou: baie materiaal om deur te gaan, min teikens tussen tekens wat ooreenstem en tyd wat verbygaan.",
            },
            {
              t: "table",
              head: ["Taak", "Waarna jy soek"],
              rows: [
                ["**Deurhaal van letters**", "Een of twee letters in rye gedrukte letters"],
                ["**Die d2-toets**", "Die letter d met twee strepies tussen d's en p's met 'n ander aantal strepies"],
                ["**Hierdie speletjie**", "Letters, syfers, dobbelsteenkante of sterrebeelde, getel in plaas van deurgehaal"],
              ],
              note: "In die sielkunde word die take volgens streng reëls afgeneem; in die speletjie word hulle net vir oefening gebruik.",
            },
          ],
        },
        {
          id: "sonder-foute",
          h2: "'n Aandagtoets sonder foute: so pak jy dit aan",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Volg 'n vaste roete", text: "Ry vir ry, soos wanneer jy lees. Om oor die bord rond te spring, is die vernaamste rede waarom teikens vergeet of dubbel getel word." },
                { title: "Tel soos jy gaan", text: "Hou die telling aan die gang eerder as om die totaal met een oogopslag te probeer sien." },
                { title: "Kontroleer tekens wat ooreenstem", text: "'n Vinnige ekstra kyk kos minder as 'n verkeerde antwoord." },
              ],
            },
            {
              t: "p",
              text: "Die toets is ook bekend uit die keuring van treindrywers en vir ander beroepe waar 'n mens lank gekonsentreerd moet bly. Daar is dit deel van 'n vaste proses; hier kan jy eenvoudig teen jou eie tempo oefen.",
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Nog 'n klassieke oefening vir die aandag",
              text: "Die Stroop-toets: kies die kleur, nie die woord nie, en meet jou steuringseffek.",
              button: "Probeer aanlyn",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat meet 'n deurhaaltoets?", a: "Volhardende en selektiewe aandag: die vermoë om lank en noukeurig na 'n teiken te soek tussen steurende tekens. Die speletjieweergawe is vir oefening, nie vir meting nie." },
        { q: "Is dit dieselfde Bourdon-toets wat sielkundiges gebruik?", a: "Nee. 'n Sielkundige gebruik 'n gestandaardiseerde weergawe met 'n vaste prosedure. Hierdie speletjie leen net die idee en is bedoel as oefening vir volwassenes." },
        { q: "Is die speletjie gratis?", a: "Dit is 'n Premium-speletjie wat deel van die Premium-intekening is." },
      ],
      updated: U,
    },
  },
];
