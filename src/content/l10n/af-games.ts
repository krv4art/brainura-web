// Afrikaanse speletjiebladsye (20.12.2026, dieselfde stel as IS: sonder “Spieëllees”, want die leesspeletjies is in die app vir af versteek).
// Speelmeganika soos op die Engelse bladsye (vergelyk met die app se kode). Name van die speletjies soos in die app
// (lib/models/brain_training/exercise_names/af.dart). Aanspreekvorm «jy»; rekenkundige tekens: deling «÷» (soos in Suid-Afrikaanse skole), duisende met 'n spasie.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-20";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Die naam van die speletjie is dikwels die hoofsleutelwoord: moenie dit in alt/onderskrif herhaal nie, op 'n kort bladsy word dit sleutelwoordstapeling.
  alt: "Skermskoot van die speletjie in die Brainura-app",
  caption: "So lyk die speletjie in die Brainura-app.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять интерфейс на африкаанс (capture_web.py --lang af).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-speletjie",
  text: "Premium-speletjies is deel van die Premium-intekening.",
};

/** Afrikaanse adresse van die toetse (geen Afrikaanse leesspoedtoets nie). */
export const T = {
  memory: "/breintoetse/geheuetoets",
  reaction: "/breintoetse/reaksietyd-toets",
  schulte: "/breintoetse/schulte-tabel",
  stroop: "/breintoetse/stroop-toets",
};

export const AF_GAMES: LocalizedGame[] = [
  // ───────────────────────── Anagramme ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramme",
    name: "Anagramme",
    blurb: "Vorm woorde uit deurmekaar letters voordat die tyd om is.",
    page: {
      title: "Anagramme: vorm woorde uit letters teen die klok",
      description:
        "Anagramme vir volwassenes: vorm woorde uit letters terwyl die tyd loop. Wat 'n anagram is, hoe die vlakke werk en wenke om vinniger op te los.",
      h1: "Anagramme: 'n speletjie waarin jy woorde uit letters vorm",
      cluster: "anagramme · woorde uit letters · woordspeletjie",
      lead:
        "In hierdie speletjie kry jy 'n handvol deurmekaar letters en soek jy die woord wat daarin wegkruip voordat die tyd om is. Elke anagram neem net 'n oomblik, maar dis moeilik om op te hou.",
      howToPlay: [
        { title: "Kyk", text: "Bekyk die deurmekaar letters en vind die woord wat hulle vorm." },
        { title: "Tik", text: "Tik die antwoord in en bevestig." },
        { title: "Leidraad", text: "In die eerste 50 vlakke kan jy vir 'n leidraad vra." },
        { title: "Vinnig", text: "Elke woord het sy eie klok. Los soveel op as wat jy kan." },
      ],
      sections: [
        {
          id: "vlakke",
          h2: "So word die take moeiliker",
          blocks: [
            {
              t: "table",
              head: ["Vlak", "Woorde", "Wat verander"],
              rows: [
                ["1–10", "Eenvoudige alledaagse woorde", "Omtrent een minuut per woord"],
                ["11–30", "Mediummoeilik", "Minder tyd"],
                ["31–40", "Moeilik", "Nog minder tyd"],
                ["41–50", "Moeilik", "**Ekstra letters** wat nie aan die woord behoort nie"],
                ["51+", "Moeilik", "Ekstra letters, **geen leidrade nie**, boaan minder as 20 sekondes"],
              ],
            },
            {
              t: "p",
              text: "Vanaf vlak 41 hoef jy nie al die sigbare letters te gebruik nie, vanaf 51 is daar geen hulp nie. Saam maak dit van 'n ontspanne woordspeletjie 'n regte toets van jou woordeskat onder tydsdruk.",
            },
            shot("Anagramme", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "vinniger",
          h2: "Vorm woorde uit letters vinniger: vier truuks",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Soek samestellings", text: "Afrikaans is vol samestellings. As jy 'n kort, bekende woord in die letters sien, sit dit eenkant: die res is dikwels die ander deel." },
                { title: "Sit uitgange eenkant", text: "Soek na -ing, -heid, -er, -e, -te. Wat oorbly, is 'n kort, eenvoudige stam." },
                { title: "Soek lettergroepe", text: "Groepe soos sk, st, oo, ee, aa en ng kom dikwels saam voor. Probeer hulle voor of agter in die woord." },
                { title: "Hardop", text: "Letters wat jy in 'n nuwe volgorde uitspreek, verklap die woord vinniger as gefokusde staar." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Uitgewerkte voorbeeld",
              text: "**BLOMSON** → sit SON eenkant → B, L, O, M bly oor → **BLOM** → SON + BLOM = **SONBLOM**.",
            },
          ],
        },
        {
          id: "hoekom",
          h2: "Hoekom woordspeletjies die brein bly maak",
          blocks: [
            {
              t: "p",
              text: "Om letters te skommel en woorde daaruit te vorm, dwing jou om langs 'n ongewone pad in jou geheue na die woord te soek: nie van betekenis na woord nie, maar van 'n handvol letters na die woord wat daarin wegkruip. Juis die soektog maak die oomblik wanneer jy dit vind so lekker.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Gereelde spel maak die soektog na lettergroepe en woorde vinniger. 'n Goeie gewoonte, geen behandeling nie: volgens navorsing oor breinoefening bly die vordering veral in die geoefende taak.",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat is 'n anagram?", a: "'n Woord of sin wat jy kry deur die letters van 'n ander woord in 'n nuwe volgorde te sit en elke letter een keer te gebruik. “Ster” en “rest” is 'n voorbeeld: dieselfde vier letters, twee verskillende woorde." },
        { q: "Is daar 'n tydsbeperking?", a: "Ja. Elke woord het sy eie klok: omtrent een minuut op die maklike vlakke en minder as 20 sekondes op die hoogstes." },
        { q: "Is dit 'n program wat anagramme oplos?", a: "Nee, dis 'n speletjie: jy vind die woord sonder hulp. Gereedskap wat woorde uit letters vir jou vorm, is iets anders." },
        { q: "Kan ek dadelik speel?", a: "Ja, op hierdie bladsy is daar 'n weergawe van 60 sekondes waarin jy soveel woorde vorm as wat jy kan." },
        { q: "Is Anagramme gratis?", a: "Ja, “Anagramme” is een van die gratis speletjies in Brainura, sonder advertensies." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Kaartpare ─────────────────────────
  {
    key: "card-match",
    slug: "kaartpare",
    name: "Kaartpare",
    blurb: "Draai die kaarte om en vind al die pare wat bymekaar hoort.",
    page: {
      title: "Kaartpare aanlyn vir volwassenes: 'n geheuespeletjie",
      description:
        "Kaartpare aanlyn vir volwassenes: onthou die kaarte, draai twee op 'n slag om en vind al die pare. Borde van 4×4 tot 8×8 en wenke om meer kaarte te onthou.",
      h1: "Kaartpare aanlyn: 'n geheuespeletjie vir volwassenes",
      cluster: "kaartpare · geheuespeletjie · pare soek",
      lead:
        "Die klassieke geheuespeletjie vir volwassenes: vir 'n paar sekondes sien jy die kaarte met die prentkant na bo, dan draai jy twee op 'n slag om en soek al die pare met so min foute as moontlik. Op hierdie bladsy kan jy dadelik speel.",
      howToPlay: [
        { title: "Onthou", text: "Aan die begin van 'n rondte lê al die kaarte vir 'n kort rukkie oop. Onthou soveel as wat jy kan." },
        { title: "Draai twee om", text: "Die kaarte word omgedraai. Tik op twee om hulle om te draai." },
        { title: "Paar of leidraad", text: "As hulle dieselfde is, bly hulle oop. Andersins draai hulle terug, maar nou ken jy nog twee plekke." },
        { title: "Maak die bord skoon", text: "Vind al die pare met so min foute as moontlik: minder misse, beter uitslag." },
      ],
      sections: [
        {
          id: "vlakke",
          h2: "So groei die borde",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pare: van 'n 4×4-bord tot 8×8" },
                { value: "3 s → 1 s", label: "om te onthou voordat die kaarte omdraai" },
                { value: "Gratis", label: "in die app, sonder advertensies" },
              ],
            },
            {
              t: "table",
              head: ["Bord", "Pare", "Wat jy nodig het"],
              rows: [
                ["**4×4**, vlak 1", "8", "Die kaarte is maklik om te onthou."],
                ["Mediumgrootte borde", "stap vir stap meer", "Onthou 'n paar kaarte seker eerder as almal vaagweg."],
                ["**8×8**, hoë vlakke", "32", "'n Strategie: kyk ry vir ry en hou elke kaart wat jy gesien het, vas."],
              ],
            },
            {
              t: "p",
              text: "Die vlak volg jou uitslag: as dit goed gaan, styg dit; op 'n swakker dag daal dit 'n bietjie. Op groot borde moet jy nie 'n lukrake kaart omdraai as jy reeds 'n seker paar ken nie.",
            },
            shot("Kaartpare", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "wenke",
          h2: "Vind pare vinniger: so onthou jy meer kaarte",
          blocks: [
            {
              t: "ul",
              items: [
                "**Min, maar seker.** Onthou een ry of een hoek terwyl die kaarte sigbaar is. Wie die hele bord wil vasvang, onthou gewoonlik niks seker nie.",
                "**Sit in woorde wat jy sien.** “Kat, links bo” in jou kop gesê, bly beter vas as net die prentjie.",
                "**Die kante eerste.** Hoeke en kante is makliker om te onthou as blokkies in die middel van 'n groot bord.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Die truuk met die “gratis paar”",
              text: "Ken jy geen paar nie? Draai eers 'n **nuwe kaart** om wat jy nog nie gesien het nie. As dit pas by 'n kaart wat jy onthou, is die paar joune.",
            },
          ],
        },
        {
          id: "wat-oefen-dit",
          h2: "Wat die speletjie oefen",
          blocks: [
            {
              t: "p",
              text: "Die speletjie vra veral van jou **visuele werkgeheue**, die korttermynopberging vir hoe iets gelyk het en waar dit was. Elke mis voeg 'n kaart en 'n plek by wat jy moet vashou totdat jy die paar vind.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Sulke speletjies verbeter jou geheue in die daaglikse lewe.",
                  fact: "Oefening verbeter betroubaar jou punte in die speletjie; bewyse dat dit oorspoel na jou geheue in die daaglikse lewe ontbreek feitlik heeltemal.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Hoe groot is jou geheuespan?",
              text: "Doen die gratis geheuetoets aanlyn: syfers vorentoe en agteruit of 'n reeks in 'n rooster.",
              button: "Na die toets",
            },
          ],
        },
      ],
      faq: [
        { q: "Hoe speel 'n mens Kaartpare?", a: "Al die kaarte lê met die agterkant na bo. In elke beurt draai jy twee om: as hulle dieselfde is, vat jy die paar; andersins draai jy hulle terug en onthou waar hulle gelê het. Die speletjie eindig wanneer al die pare gevind is." },
        { q: "Is so 'n geheuespeletjie vir volwassenes?", a: "Ja: dis 'n eenvoudige en prettige manier om jou visuele korttermyngeheue te toets, en groot borde daag ook ervare spelers uit. Verwag vordering in die speletjie; beloftes van 'n beter geheue in die daaglikse lewe bevestig navorsing nie." },
        { q: "Hoeveel kaarte is daar in die speletjie?", a: "In Brainura begin die speletjie met 16 kaarte (8 pare) en op die hoogste vlakke is daar 64 (32 pare)." },
        { q: "Is dit gratis?", a: "Ja. Dit is een van Brainura se 12 gratis speletjies, sonder advertensies. Op hierdie bladsy kan jy ook sommer aanlyn speel." },
        { q: "Wat is die beste strategie?", a: "Onthou 'n paar plekke goed terwyl die kaarte sigbaar is, draai nuwe kaarte om voordat jy raai, en vat 'n bekende paar dadelik. Op groot borde wen strategie die toeval." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Getalle saamsmelt) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-speletjie",
    name: "Getalle saamsmelt",
    blurb: "Skuif die teëls, smelt gelyke getalle saam en kom so hoog as wat jy kan.",
    page: {
      title: "2048-speletjie: reëls, strategie en wenke",
      description:
        "Speel 2048 aanlyn: hoe die speletjie werk, hoe die teëls saamsmelt en die hoekstrategie wat wen. “Getalle saamsmelt” sonder klok en sonder advertensies.",
      h1: "2048-speletjie: reëls, strategie, rekord",
      cluster: "2048-speletjie · 2048 aanlyn · 2048-strategie",
      lead:
        "In 2048 skuif jy al die teëls tegelyk, gelyke getalle smelt saam tot hul som en die doel is 'n teël so groot as moontlik voordat die bord vol is. Die belangrikste strategie is eenvoudig: hou die grootste teël in een hoek.",
      howToPlay: [
        { title: "Skuif", text: "Met die pyltjiesleutels skuif jy al die teëls tegelyk in een rigting." },
        { title: "Smelt saam", text: "Twee gelyke teëls wat bots, word een teël met die dubbele waarde: 2 + 2 = 4, 4 + 4 = 8 en so aan." },
        { title: "Nuwe teël", text: "Ná elke skuif verskyn 'n klein nuwe teël op 'n leë blokkie." },
        { title: "Al hoe hoër", text: "Die speletjie eindig wanneer geen skuif die bord meer verander nie. Jou uitslag is jou grootste teël." },
      ],
      sections: [
        {
          id: "punte",
          h2: "Die 2048-speletjie in Brainura: punte en sterre",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "teël vir ★" },
                { value: "512", label: "teël vir ★★" },
                { value: "1024", label: "teël vir ★★★" },
              ],
            },
            {
              t: "p",
              text: "In Brainura se weergawe is daar geen vlakke nie: elke potjie is dieselfde raaisel en die moeilikheid lê in die bord self. **Daar is geen klok en geen beperking op die aantal skuiwe nie**, so “Getalle saamsmelt” is die rustige speletjie in Brainura. Dit beloon wie 'n paar skuiwe vooruit dink, nie vinnige reflekse nie.",
            },
            shot("Getalle saamsmelt", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategie",
          h2: "2048-strategie: so wen jy",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kies 'n hoek", text: "Hou die grootste teël daar. Byna elke goeie potjie word rondom 'n hoek opgebou, met die groot getalle langs een kant." },
                { title: "Speel met twee of drie rigtings", text: "Soms word jy uit die hoek gedwing: dan kan 'n klein teël die groot een se plek inneem." },
                { title: "Hou die kant vol", text: "As die ry met die groot teëls altyd vol is, versteur sywaartse skuiwe nie die orde nie." },
                { title: "Smelt klein teëls vroeg saam", text: "Los twees en viere vul die bord vinnig en beëindig die potjie." },
              ],
            },
            {
              t: "compare",
              good: { title: "Doen", items: ["Bou 'n dalende ry langs een kant", "Dink voor elke skuif een skuif vooruit", "Ruim klein teëls vroeg uit die pad"] },
              bad: { title: "Vermy", items: ["Om in al vier rigtings te skuif", "Om die groot teël uit die hoek te haal", "Om klein teëls te laat ophoop"] },
            },
          ],
        },
        {
          id: "voorbeeld",
          h2: "So smelt die teëls saam: 'n voorbeeld",
          blocks: [
            {
              t: "table",
              head: ["Skuif", "Ry op die bord", "Wat gebeur"],
              rows: [
                ["Begin", "2 · 2 · 4 · 8", "Vier teëls in een ry"],
                ["Links", "4 · 4 · 8 · —", "Die twee twees word 'n vier, die ander gly"],
                ["Weer links", "8 · 8 · — · —", "Die twee viere word 'n agt"],
                ["Weer links", "16 · — · — · —", "Die twee agte word sestien"],
              ],
              note: "'n Teël smelt hoogstens een keer per skuif saam, daarom neem hierdie ketting drie skuiwe.",
            },
          ],
        },
        {
          id: "geskiedenis",
          h2: "2048 aanlyn: waar die speletjie vandaan kom",
          blocks: [
            {
              t: "p",
              text: "Speletjies met teëls wat saamsmelt, het in 2014 geweldig gewild geword, ná 'n webspeletjie met oopbronkode en die teël 2048 as doel, geïnspireer deur ouer selfoonspeletjies. Die reëls leer jy in 'n paar sekondes, maar die beplanning blyk verbasend diep te wees.",
            },
          ],
        },
      ],
      faq: [
        { q: "Is “Getalle saamsmelt” dieselfde as 2048?", a: "Die reëls is dieselfde: skuif, smelt gelyke getalle saam en moenie die bord laat volloop nie. In Brainura kry jy sterre vir die teëls 256, 512 en 1024, nie net vir 2048 nie." },
        { q: "Is daar 'n klok?", a: "Nee. Geen klok en geen beperking op die aantal skuiwe nie: jy kan elke skuif rustig deurdink." },
        { q: "Wat is die rekord in 2048?", a: "Die teël 2048 is net die klassieke doel: met 'n goeie hoekstrategie bereik die bord baie hoër getalle, en ervare spelers haal teëls soos 4096 en 8192. In Brainura tel jou eie rekord." },
        { q: "Hoe wen 'n mens en watter strategie is die beste?", a: "Hou die grootste teël in 'n hoek, bou 'n dalende ry langs daardie kant en vermy skuiwe wat die groot teël uit die hoek haal." },
        { q: "Is die speletjie gratis?", a: "Ja, “Getalle saamsmelt” is gratis in Brainura en sonder advertensies. En op hierdie bladsy speel jy 2048 dadelik aanlyn." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-reels",
    name: "Sudoku",
    blurb: "Klassieke 9×9, diagonale sudoku en ewe-onewe sudoku, sonder advertensies.",
    page: {
      title: "Sudoku-reëls: so los jy sudoku op met 3 tegnieke",
      description:
        "Sudoku-reëls, die drie nuttigste tegnieke om sudoku op te los en die vlakke. Sudoku sonder advertensies in Brainura: klassiek, diagonaal en ewe-onewe.",
      h1: "Sudoku-reëls en drie tegnieke wat saak maak",
      cluster: "sudoku-reëls · sudoku oplos · diagonale sudoku",
      lead:
        "Die sudoku-reëls is eenvoudig: vul elke ry, elke kolom en elke 3×3-blok met die getalle 1 tot 9 sonder herhalings. Begin by die blokkies waar net een getal pas en soek dan getalle wat net een plek in hul blok oor het: so los jy die meeste raaisels op.",
      howToPlay: [
        { title: "Vul die rooster", text: "Elke ry, kolom en 3×3-blok bevat die getalle 1 tot 9." },
        { title: "Geen herhalings nie", text: "'n Getal mag nie twee keer in 'n ry, kolom of blok staan nie." },
        { title: "Soos jy wil", text: "Eers die blokkie en dan die getal, of eers die getal en dan die blokkies. Die syferpaneel is reg onder die rooster." },
        { title: "Notas en ontdoen", text: "Skryf moontlikhede neer en ontdoen elke skuif. 'n Verkeerde getal verdwyn uit die rooster." },
      ],
      sections: [
        {
          id: "oplos",
          h2: "Meer as sudoku-reëls: drie tegnieke om sudoku op te los",
          blocks: [
            {
              t: "table",
              head: ["Tegniek", "So werk dit"],
              rows: [
                ["**Verborge enkeling**", "Kyk na een getal op 'n slag. As 7 net op een plek in 'n blok kan staan, hoort dit daar, al het daardie plek ander moontlikhede."],
                ["**Naakte enkeling**", "As net een moontlike getal in 'n blokkie oorbly, skryf dit in."],
                ["**Paar**", "Twee blokkies in 'n ry waar net dieselfde twee getalle pas: daardie getalle skrap jy uit die ander blokkies van die ry."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Wenk vir die variante",
              text: "In diagonale sudoku is die twee diagonale ekstra rye: kontroleer hulle op dieselfde manier. In ewe-onewe sudoku halveer die merk “ewe” of “onewe” die moontlikhede van 'n blokkie, nog voordat jy begin.",
            },
          ],
        },
        {
          id: "variante",
          h2: "Die reëls in die variante: van maklik tot diagonaal",
          blocks: [
            {
              t: "table",
              head: ["Vlak", "Raaisel", "Wat verander"],
              rows: [
                ["1–10", "Klassiek", "46 gegewe getalle, geen klok nie: dit is genoeg om mooi te kyk"],
                ["11–30", "Klassiek", "Minder gegewe getalle, 'n tydsbeperking kom by"],
                ["31–50", "**Diagonale sudoku**", "Ook die twee hoofdiagonale bevat die getalle 1 tot 9"],
                ["vanaf 51", "**Ewe-onewe sudoku**", "Elke leë blokkie is gemerk as 'n ewe of onewe getal"],
                ["Die hoogste", "Gemeng", "Weergawes wissel af, skaars meer as twintig gegewe getalle"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "advertensies, glad nie" },
                { value: "1", label: "oplossing per raaisel, gevind met logika" },
                { value: "Gratis", label: "een van 12 gratis speletjies" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "hoekom",
          h2: "Waarvoor is sudoku goed?",
          blocks: [
            {
              t: "p",
              text: "Sudoku vra geen berekeninge nie, net logika: elke getal wat jy inskryf, is 'n klein gevolgtrekking. 'n Rustige en boeiende manier om vir 'n paar minute te konsentreer. Soos by alle raaisels lê die voordeel veral in die speletjie self; dat dit na ander vaardighede oorgedra word, is nie bewys nie. En as jy 'n sudoku-app sonder advertensies en met notas soek, het Brainura een.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Killer-sudoku en tegnieke soos X-wing behoort tot die moeiliker takke van die genre. In die daaglikse lewe kom jy ver met die drie tegnieke hierbo.",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat is die reëls van sudoku?", a: "Die 9×9-rooster is in nege 3×3-blokke verdeel. In elke ry, elke kolom en elke blok moet elke getal van 1 tot 9 presies een keer staan." },
        { q: "Hoe los 'n mens sudoku vinnig op?", a: "Vul eers al die blokkies met een moontlikheid in en soek dan verborge enkelinge, getal vir getal. Notas spaar jou die moeite om moontlikhede te onthou, en die ontdoen-knoppie neem die vrees vir foute weg." },
        { q: "Is daar 'n sudoku-app sonder advertensies?", a: "Brainura het geen advertensies nie. Sudoku is gratis, net soos 11 ander speletjies; Premium sluit die res van die 23 speletjies oop." },
        { q: "Wat is diagonale sudoku?", a: "'n Variant waarin, behalwe die rye, kolomme en blokke, ook die twee hoofdiagonale elke getal van 1 tot 9 presies een keer bevat." },
        { q: "Het elke sudoku 'n oplossing?", a: "Ja, elke raaisel het presies een oplossing, en dit vind jy met logika." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Assosiasies ─────────────────────────
  {
    key: "word-groups",
    slug: "assosiasies",
    name: "Assosiasies",
    blurb: "Verdeel die woorde op die bord in versteekte groepe.",
    page: {
      title: "Assosiasies: woordspeletjie met versteekte groepe",
      description:
        "Die woordspeletjie “Assosiasies” in Brainura: verdeel 16 woorde in versteekte groepe, met lokwoorde wat in twee pas. Reëls en wenke vir woordassosiasies.",
      h1: "Assosiasies: vind die versteekte groepe",
      cluster: "assosiasies · woordassosiasies · woordspeletjie",
      lead:
        "Elke woord op die bord behoort aan presies een versteekte groep, en jou taak is om hulle almal te vind. Die vangplek: sommige woorde lyk asof hulle in twee groepe tegelyk pas.",
      howToPlay: [
        { title: "Bekyk die bord", text: "Elke woord behoort aan 'n versteekte groep." },
        { title: "Kies 'n groep", text: "Tik op die woorde van die groep. Die groep sluit wanneer jy die laaste woord kies." },
        { title: "Mis?", text: "'n Verkeerde keuse flits rooi en word skoongemaak." },
        { title: "Hoër vlakke", text: "Later kom ekstra woorde sonder groep, verwante kategorieë en 'n klok by." },
      ],
      sections: [
        {
          id: "moeilikheid",
          h2: "Waar die moeilikheid vandaan kom: lokwoorde en verwante kategorieë",
          blocks: [
            { t: "p", text: "Hier groei die moeilikheid nie met die aantal woorde nie, maar met die **lokwoorde**:" },
            {
              t: "ul",
              items: [
                "**Woorde met twee betekenisse** wat geloofwaardig in twee kategorieë op dieselfde bord pas.",
                "**Verwante kategorieë** waar die betekenisse amper oorvleuel.",
                "**Ekstra woorde** wat aan geen groep behoort nie.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Die voor die hand liggende groep is dikwels 'n strik",
              text: "Soek eers 'n groep sonder twyfelagtige woorde en hou die verleidelike een vir laaste.",
            },
            shot("Assosiasies", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "voorbeelde",
          h2: "Woordassosiasies: voorbeelde van lokwoorde",
          blocks: [
            {
              t: "table",
              head: ["Woord", "In watter groepe dit kan pas"],
              rows: [
                ["**MUIS**", "Diere, of rekenaartoerusting"],
                ["**BANK**", "Meubels, of geldsake"],
                ["**BLAD**", "Dele van 'n boom, of dele van 'n tafel of boek"],
                ["**VLIEG**", "Insekte, of maniere van beweeg"],
              ],
              note: "Voorbeeldwoorde, nie deel van 'n regte bord nie: hulle wys hoe 'n dubbele betekenis 'n strik word.",
            },
          ],
        },
        {
          id: "oplos",
          h2: "So los jy 'n bord op",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vind die eenduidige woorde", text: "'n Woord met een betekenis verklap sy kategorie met sekerheid." },
                { title: "Soek dubbele betekenisse", text: "Woorde wat sowel selfstandige naamwoord as werkwoord kan wees, of by twee temas pas, is die strikke." },
                { title: "Tel", text: "As 'n groep een woord te groot lyk, behoort een van die woorde aan 'n ander groep." },
                { title: "Die moeilikste laaste", text: "Wanneer die res op sy plek is, los dit dikwels vanself op." },
              ],
            },
          ],
        },
        {
          id: "taal",
          h2: "'n Eie woordspeletjie vir elke taal",
          blocks: [
            {
              t: "p",
              text: "Die woordbanke is nie vertalings nie. Elke taal het sy eie, spesiaal saamgestelde woorde en kategorieë, want goeie lokwoorde werk net binne een taal: woordspel en dubbelsinnigheid oorleef selde 'n vertaling. Die Afrikaanse bank steun op Afrikaanse woorde met meer as een betekenis.",
            },
          ],
        },
      ],
      faq: [
        { q: "Wat is 'n woordassosiasie-speletjie?", a: "'n Speletjie waarin die woorde deur betekenis verbind is: 'n kategorie, 'n tema of 'n gemeenskaplike eienskap. In “Assosiasies” verdeel jy die woorde op die bord in die groepe waaraan hulle behoort." },
        { q: "Hoekom pas 'n woord in twee groepe?", a: "Doelbewus. Woorde wat aan twee kategorieë lyk te behoort, is die vernaamste bron van die moeilikheid. Maar net een verdeling sit elke woord in die regte groep." },
        { q: "Is “Assosiasies” gratis?", a: "Ja, “Assosiasies” is gratis in Brainura en sonder advertensies." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Wiskundekruis ─────────────────────────
  {
    key: "math-cross",
    slug: "wiskundekruis",
    name: "Wiskundekruis",
    blurb: "Plaas die getalle sodat al die somme klop, in rye en kolomme.",
    page: {
      title: "Wiskundekruis: wiskunderaaisel met reëls en wenke",
      description:
        "Wiskundekruis vir volwassenes: plaas die getalle uit die bank sodat al die somme klop. Reëls, die volgorde van bewerkings, wenke en vlakke.",
      h1: "Wiskundekruis: reëls en wenke",
      cluster: "wiskundekruis · wiskunderaaisels · syferkruiswoord",
      lead:
        "“Wiskundekruis” is 'n wiskunde-kruiswoordraaisel: elke ry en elke kolom is 'n som, en die getalle uit die bank moet so in die leë blokkies kom dat al die vergelykings klop. Elke getal in die bank gebruik jy presies een keer.",
      howToPlay: [
        { title: "Bekyk die rooster", text: "Elke ry en elke kolom is 'n som." },
        { title: "Plaas 'n getal", text: "Tik op 'n getal in die bank en dan op 'n leë blokkie." },
        { title: "Elke getal een keer", text: "Tik op 'n getal wat jy geplaas het om dit te verwyder. 'n Verkeerde getal gaan terug na die bank." },
        { title: "Van links na regs", text: "Die somme word van links na regs en van bo na onder gelees, sonder dat vermenigvuldiging voorrang kry." },
      ],
      sections: [
        {
          id: "voorbeeld",
          h2: "'n Voorbeeld, stap vir stap opgelos",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ry: □ + 4 = 9", text: "Net een getal ontbreek en dit is dadelik sigbaar: 9 − 4 = **5**." },
                { title: "Kolom: 5 × □ = 15", text: "Die vyf staan reeds in die kruising, so in die leë blokkie kom **3**." },
                { title: "Kontroleer die bank", text: "As daar net een drie in die bank is, is die blokkie opgelos en gaan jy voort met die ander getalle." },
              ],
            },
            { t: "p", text: "Op die webwerf kan jy nie die raaisel self speel nie: die speletjie is in die Brainura-app, hier vind jy die reëls en die wenke." },
          ],
        },
        {
          id: "wat-oefen-dit",
          h2: "Wiskunderaaisels vir volwassenes: wat hulle oefen",
          blocks: [
            {
              t: "p",
              text: "Min rekenwerk, baie raaiseloplossing: elke getal moet tegelyk in twee somme pas, in die ry en in die kolom. Jy wissel voortdurend tussen reken en kontroleer en onthou watter getalle in die bank reeds gebruik is. As syferkruiswoord is dit meer logika as rekenkunde.",
            },
            {
              t: "compare",
              good: { title: "Wat dit verslawend maak", items: ["Nie net reken nie, maar die regte getal kies", "Die kruisings tussen somme is leidrade", "Foute is dadelik sigbaar: die getal gaan terug"] },
              bad: { title: "Wat jy nie moet verwag nie", items: ["'n Uitleg soos in die skool", "Raai help nie: die bank is beperk", "Maklike oorwinnings op hoë vlakke"] },
            },
          ],
        },
        {
          id: "volgorde",
          h2: "Die reël wat verras",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Geen voorrang tussen bewerkings nie",
              text: "Elke som reken jy streng in die volgorde waarin dit staan: **3 + 4 × 2 = 14**, want 3 + 4 = 7 en daarna 7 × 2 = 14.",
            },
            shot("Wiskundekruis", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "vlakke",
          h2: "So groei die vlakke",
          blocks: [
            {
              t: "table",
              head: ["Vlak", "Bewerkings"],
              rows: [
                ["1–4", "Optelling"],
                ["5–12", "+ aftrekking"],
                ["13–24", "+ vermenigvuldiging"],
                ["vanaf 25", "+ deling (die teken “÷”)"],
              ],
            },
            { t: "p", text: "Die roosters groei **van 7 tot 14 somme**: meer leë blokkies, groter getalle en langer rekenkettings." },
          ],
        },
        {
          id: "oplos",
          h2: "So los jy 'n wiskunde-kruiswoordraaisel op",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Begin by een leë blokkie", text: "In 'n som waar net een getal ontbreek, reken jy die blokkie dadelik uit." },
                { title: "Gebruik die bank", text: "Elke getal bestaan een keer. As net een getal uit die bank in 'n blokkie pas, sit dit daar: dan val dit weg vir die res." },
                { title: "Die kruisings is die sleutel", text: "'n Getal op die kruising van twee somme moet sowel in die ry as in die kolom pas." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Wat is 'n syferkruiswoord soos “Wiskundekruis”?", a: "'n Rooster waarin rye en kolomme somme vorm in plaas van woorde. Die ontbrekende getalle plaas jy so dat elke vergelyking klop." },
        { q: "Hoe los 'n mens sulke wiskunderaaisels op?", a: "Begin by somme waar net een getal ontbreek en vergelyk dan met die bank: elke getal word een keer gebruik. Kruisings van twee somme help jou om verkeerde moontlikhede te skrap." },
        { q: "Hoekom is 3 + 4 × 2 hier 14?", a: "Elke som in die rooster word streng van links na regs gereken, sonder voorrang: eers 3 + 4 = 7, dan 7 × 2 = 14." },
        { q: "Is “Wiskundekruis” gratis?", a: "Dit is 'n Premium-speletjie wat deel van die Premium-intekening is." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Vinnige Somme ─────────────────────────
  {
    key: "quick-math",
    slug: "hoofrekene",
    name: "Vinnige Somme",
    blurb: "Reken in jou kop teen die klok: van eenvoudige optelling tot somme in verskeie stappe.",
    page: {
      title: "Hoofrekene vir volwassenes: truuks en oefening teen die klok",
      description:
        "Hoofrekene vir volwassenes: somme teen die klok, van optelling tot deling. Vlakke en truuks om vinnig in jou kop te reken in “Vinnige Somme”.",
      h1: "Hoofrekene vir volwassenes",
      cluster: "hoofrekene · in jou kop reken · rekenspeletjie",
      lead:
        "So werk dit: jy kry 'n som, 'n paar antwoorde om van te kies en 'n klok. Kies die regte antwoord so vinnig as wat jy kan: spoed gee bonuspunte.",
      howToPlay: [
        { title: "Lees", text: "Die som verskyn bo-aan die skerm." },
        { title: "Kies 'n antwoord", text: "Tik op die regte antwoord tussen die gegewe antwoorde." },
        { title: "Moenie huiwer nie", text: "Spoed gee bonuspunte vir elke regte antwoord." },
        { title: "Die uitslag", text: "Aan die einde van die rondte sien jy jou akkuraatheid en punte." },
      ],
      sections: [
        {
          id: "vlakke",
          h2: "So groei die vlakke",
          blocks: [
            {
              t: "table",
              head: ["Vlak", "Bewerkings", "Antwoorde om van te kies"],
              rows: [
                ["1–10", "Optelling, klein getalle", "3–4"],
                ["11–30", "+ aftrekking", "meer namate die vlak styg"],
                ["31–40", "+ vermenigvuldiging", "meer namate die vlak styg"],
                ["41+", "+ deling; boaan getalle tot 200", "tot 6"],
              ],
            },
            {
              t: "p",
              text: "Met ses antwoorde is raai nie meer genoeg nie. Die vlak volg jou uitslae, so die oefening hou jou waar jy moet konsentreer, maar steeds kan wen.",
            },
            shot("Vinnige Somme", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "truuks",
          h2: "Truuks vir hoofrekene: reken vinniger in jou kop",
          blocks: [
            {
              t: "table",
              head: ["Truuk", "Voorbeeld"],
              rows: [
                ["**Rond af en korrigeer**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Breek die getal op**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Skat eers**", "As jy uit 'n paar antwoorde kies, skrap 'n growwe skatting dikwels die meeste antwoorde dadelik"],
                ["**Leer vaste punte**", "Kwadrate tot 15 en veelvoude van 25 en 12 maak van baie somme 'n oomblik se werk"],
                ["**Halveer in plaas van deel**", "36 ÷ 4 = 36 ÷ 2 ÷ 2 = 9"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Eers akkuraatheid, dan spoed. 'n Vinnige verkeerde antwoord kos meer as 'n regte en effens stadiger een.",
            },
          ],
        },
        {
          id: "hoekom",
          h2: "Hoekom hoofrekene as volwassene oefen",
          blocks: [
            {
              t: "p",
              text: "In jou kop reken is 'n vaardigheid soos enige ander: kort, gereelde oefening maak dit vinniger en makliker. Nuttig wanneer die rekening in die restaurant verdeel moet word, wanneer jy pryse in die winkel vergelyk of 'n getal by die werk nagaan. 'n Rekenspeletjie maak dit net lekkerder om aan te hou oefen.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Sien die oefening as oefening in 'n nuttige vaardigheid, nie as “breinstimulasie” nie: navorsing oor breinoefening vind die duidelikste vordering juis in die geoefende taak. Rekenoefeninge vir die skool is 'n aparte kategorie; hierdie speletjie is vir volwassenes.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "En hoe vinnig is jou reaksies?",
              text: "Doen die gratis reaksietyd-toets: klik wanneer die blok groen word.",
              button: "Na die toets",
            },
          ],
        },
      ],
      faq: [
        { q: "Watter oefening in hoofrekene pas by volwassenes?", a: "Oefening wat by jou vermoë aanpas en 'n bietjie tydsdruk byvoeg. “Vinnige Somme” in Brainura doen albei, en “Wiskundekruis” voeg 'n raaisel by waarin elke getal in twee somme moet pas." },
        { q: "Watter bewerkings is ingesluit?", a: "Eers optelling, dan aftrekking (vanaf vlak 11), vermenigvuldiging (vanaf 31) en deling (vanaf 41)." },
        { q: "Hoe leer 'n mens om vinnig in jou kop te reken?", a: "Kort daaglikse oefening en 'n paar truuks: rond af en korrigeer, breek getalle op en ken vaste punte soos die kwadrate tot 15. Lê eers klem op akkuraatheid, die spoed kom daarna." },
        { q: "Is die speletjie gratis?", a: "Ja, dit is een van Brainura se gratis speletjies, sonder advertensies." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
