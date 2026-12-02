// Svenska spelsidor (02.12.2026, samma uppsättning som EN/NL). Kärnor — docs/growth/seo/pages/games/<key>.sv.md.
// Mekaniken som på de engelska sidorna (kontrollerad i appens kod). Spelnamn som i appen
// (lib/models/brain_training/exercise_names/sv.dart). Tilltal ”du”.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-02";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Spelnamnet är ofta huvudsökordet: upprepa det inte i alt/bildtext, på korta sidor blir det spam.
  alt: "Skärmbild av spelet i appen Brainura",
  caption: "Så ser spelet ut i appen Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять шведский интерфейс (capture_web.py --lang sv).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premiumspel",
  text: "Premiumspel ingår i Premium-prenumerationen.",
};

/** Testernas svenska adresser. */
export const T = {
  memory: "/kognitiva-tester/minnestest",
  reaction: "/kognitiva-tester/reaktionstest",
  schulte: "/kognitiva-tester/schulte-tabell",
  stroop: "/kognitiva-tester/stroop-test",
  reading: "/kognitiva-tester/lashastighet-test",
};

export const SV_GAMES: LocalizedGame[] = [
  // ───────────────────────── Bilda ord av bokstäver (Anagram) ─────────────────────────
  {
    key: "anagrams",
    slug: "bilda-ord-av-bokstaver",
    name: "Anagram",
    blurb: "Bilda ett ord av de blandade bokstäverna innan tiden tar slut.",
    page: {
      title: "Bilda ord av bokstäver: anagram som spel",
      description:
        "Bilda ord av bokstäver medan tiden går: anagram för vuxna. Vad ett anagram är, hur nivåerna fungerar och knep för att lösa bokstavspussel snabbare.",
      h1: "Bilda ord av bokstäver: ett anagramspel",
      cluster: "bilda ord av bokstäver · anagram · bokstavspussel",
      lead:
        "När du ska bilda ord av bokstäver i det här spelet får du en handfull blandade bokstäver och letar efter ordet som gömmer sig i dem, innan tiden tar slut. En omgång är kort, men det är svårt att sluta.",
      howToPlay: [
        { title: "Titta", text: "Titta på de blandade bokstäverna och hitta ordet de bildar." },
        { title: "Skriv", text: "Skriv ditt svar och bekräfta." },
        { title: "Ledtråd", text: "På de första 50 nivåerna kan du be om en ledtråd." },
        { title: "Snabbt", text: "Varje ord har en egen timer. Lös så många du kan." },
      ],
      sections: [
        {
          id: "nivaer",
          h2: "Så blir anagrammen svårare",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Ord", "Vad som ändras"],
              rows: [
                ["1–10", "Enkla, vardagliga", "Ungefär en minut per ord"],
                ["11–30", "Medelsvåra", "Mindre tid"],
                ["31–40", "Svåra", "Ännu mindre tid"],
                ["41–50", "Svåra", "**Extra bokstäver** som inte hör till ordet"],
                ["51+", "Svåra", "Extra bokstäver, **inga ledtrådar**, högst upp under 20 sekunder"],
              ],
            },
            {
              t: "p",
              text: "Från nivå 41 behöver du inte alla synliga bokstäver, från 51 finns ingen hjälp. Tillsammans gör de ett avslappnat ordspel till ett riktigt ordförrådsprov under tidspress.",
            },
            shot("Anagram", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "snabbare",
          h2: "Bokstavspussel: så bildar du ord snabbare",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Leta efter sammansättningar", text: "Svenskan är full av sammansatta ord. Ser du ett kort, känt ord i bokstäverna, lägg det åt sidan: resten är ofta den andra delen." },
                { title: "Lägg ändelser åt sidan", text: "Leta efter -ning, -het, -lig, -are, -orna. Kvar blir en kort, enkel stam." },
                { title: "Leta efter bokstavskombinationer", text: "Kombinationer som sk, stj, ng, ck och tj hör ofta ihop. Prova dem i början eller slutet av ordet." },
                { title: "Högt", text: "Bokstäver som du uttalar i ny ordning avslöjar ordet snabbare än koncentrerat stirrande." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ett löst exempel",
              text: "**TORNFYR** → lägg FYR åt sidan → T, O, R, N blir kvar → **FYR** + TORN = **FYRTORN**.",
            },
          ],
        },
        {
          id: "varfor",
          h2: "Varför ordspel gör hjärnan glad",
          blocks: [
            {
              t: "p",
              text: "Att blanda bokstäver och bilda ett ord av dem tvingar dig att leta efter ordet i minnet via en ovanlig väg: inte från betydelse till ord, utan från en handfull bokstäver till ordet som gömmer sig i dem. Just letandet gör ögonblicket när du hittar det så tillfredsställande.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regelbundet spelande gör letandet efter bokstavskombinationer och ord snabbare. En bra vana, ingen terapi: enligt forskningen om hjärngympa stannar förbättringen främst i den övade uppgiften.",
            },
          ],
        },
      ],
      faq: [
        { q: "Vad är ett anagram?", a: "Ett ord eller en mening som du får genom att kasta om bokstäverna i ett annat ord och använda varje bokstav en gång. ”Tomat” och ”motat” är anagram av varandra." },
        { q: "Finns det en tidsgräns?", a: "Ja. Varje ord har en egen timer: ungefär en minut på lätta nivåer och under 20 sekunder på de högsta." },
        { q: "Är det här en anagramlösare?", a: "Nej, det är ett spel: ordet bildar du själv. Verktyg som bildar ord av bokstäver åt dig är något annat." },
        { q: "Kan jag spela direkt?", a: "Ja, på den här sidan finns en version på 60 sekunder där du bildar så många ord du hinner." },
        { q: "Är Anagram gratis?", a: "Ja, ”Anagram” är ett av de gratis spelen i Brainura, utan reklam." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Minnesspel (Kortmatchning) ─────────────────────────
  {
    key: "card-match",
    slug: "minnesspel",
    name: "Kortmatchning",
    blurb: "Vänd korten och hitta alla par som hör ihop.",
    page: {
      title: "Minnesspel med kort online: hitta par",
      description:
        "Minnesspel online för vuxna: kom ihåg korten, vänd två i taget och hitta alla par. Rutnät från 4×4 till 8×8 och tips för att minnas fler kort.",
      h1: "Minnesspel online: hitta par med korten",
      cluster: "minnesspel · hitta par · parspel",
      lead:
        "”Kortmatchning” är det klassiska minnesspelet för vuxna: några sekunder ser du korten uppvända, sedan vänder du två i taget och letar efter alla par med så få fel som möjligt. På den här sidan kan du spela direkt.",
      howToPlay: [
        { title: "Kom ihåg", text: "I början av omgången ligger alla kort uppvända en kort stund. Kom ihåg så många du kan." },
        { title: "Vänd två", text: "Korten vänds ned. Tryck på två för att vända dem." },
        { title: "Par eller ledtråd", text: "Är de lika ligger de kvar uppvända. Annars vänds de tillbaka, men nu vet du två platser till." },
        { title: "Töm brädet", text: "Hitta alla par med så få fel som möjligt: färre missar, bättre resultat." },
      ],
      sections: [
        {
          id: "nivaer",
          h2: "Så växer nivåerna",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "par: från rutnät 4×4 till 8×8" },
                { value: "3 s → 1 s", label: "att memorera innan korten vänds" },
                { value: "Gratis", label: "i appen, utan reklam" },
              ],
            },
            {
              t: "table",
              head: ["Rutnät", "Par", "Vad du behöver"],
              rows: [
                ["**4×4**, nivå 1", "8", "Korten är lätta att minnas."],
                ["Medelstora rutnät", "ökar steg för steg", "Minnas några kort säkert i stället för alla vagt."],
                ["**8×8**, höga nivåer", "32", "Metod: titta rad för rad och håll fast vid varje kort du sett."],
              ],
            },
            {
              t: "p",
              text: "Nivån följer ditt resultat: spelar du bra stiger den, en sämre dag sjunker den lite. På stora rutnät, vänd inte ett slumpvis kort om du redan vet ett säkert par.",
            },
            shot("Kortmatchning", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tips",
          h2: "Hitta par snabbare: så minns du fler kort",
          blocks: [
            {
              t: "ul",
              items: [
                "**Lite, men säkert.** Minns en rad eller ett hörn under förhandsvisningen. Den som vill fånga hela rutnätet minns oftast ingenting säkert.",
                "**Sätt ord på det du ser.** ”Katt, uppe till vänster” sagt i tanken fastnar bättre än bara bilden.",
                "**Kanterna först.** Hörn och kanter är lättare att minnas än rutor mitt i ett stort rutnät.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Knepet med ”gratisparet”",
              text: "Vet du inget par? Vänd först ett **nytt kort** som du inte sett. Stämmer det med ett kort du minns är paret ditt.",
            },
          ],
        },
        {
          id: "vad-tranar",
          h2: "Vad ett minnesspel tränar",
          blocks: [
            {
              t: "p",
              text: "Spelet lutar sig mot det **visuella arbetsminnet**, korttidslagret för hur något såg ut och var det låg. Varje miss lägger till ett kort och en plats som du måste hålla kvar tills du hittar paret.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Minnesspel förbättrar minnet i vardagen.",
                  fact: "Övning förbättrar pålitligt din poäng i spelet; bevis för att det smittar av sig på vardagsminnet saknas nästan helt.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Hur stort är ditt minnesspann?",
              text: "Gör det gratis minnestestet online: siffror framlänges och baklänges eller en följd i ett rutnät.",
              button: "Till testet",
            },
          ],
        },
      ],
      faq: [
        { q: "Hur spelar man minnesspel med kort?", a: "Alla kort ligger nedvända. Varje tur vänder du två: är de lika tar du paret; annars vänder du tillbaka dem och kommer ihåg var de låg. Spelet är slut när alla par är hittade." },
        { q: "Passar minnesspel för vuxna?", a: "Ja: det är ett enkelt och roligt sätt att pröva det visuella korttidsminnet, och stora rutnät utmanar även vana spelare. Räkna med framsteg i spelet; löften om bättre minne i vardagen bekräftas inte av forskningen." },
        { q: "Hur många kort har spelet?", a: "I Brainura börjar spelet med 16 kort (8 par) och på de högsta nivåerna är det 64 (32 par)." },
        { q: "Är spelet gratis?", a: "Ja. ”Kortmatchning” är ett av Brainuras 13 gratis spel, utan reklam. På den här sidan kan du också spela direkt, som ett parspel online." },
        { q: "Vilken är den bästa strategin?", a: "Minns några platser ordentligt under förhandsvisningen, vänd nya kort innan du gissar och ta ett känt par direkt. På stora rutnät slår metod slumpen." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Talfusion) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-online",
    name: "Talfusion",
    blurb: "Skjut brickorna, slå ihop lika tal och nå så högt du kan.",
    page: {
      title: "2048 online: regler, strategi och tips",
      description:
        "Spela 2048 online: hur spelet fungerar, hur brickorna slås ihop och hörnstrategin som vinner. ”Talfusion” utan timer och utan reklam.",
      h1: "2048 online: regler, strategi, rekord",
      cluster: "2048 online · 2048 spel · 2048 strategi",
      lead:
        "I 2048 online skjuter du alla brickor samtidigt, lika tal slås ihop till sin summa och målet är en så stor bricka som möjligt innan brädet blir fullt. Den viktigaste strategin är enkel: håll den största brickan i ett hörn.",
      howToPlay: [
        { title: "Skjut", text: "Med piltangenterna skjuter du alla brickor samtidigt åt ett håll." },
        { title: "Slå ihop", text: "Två lika brickor som krockar blir en bricka med dubbla värdet: 2 + 2 = 4, 4 + 4 = 8 och så vidare." },
        { title: "Ny bricka", text: "Efter varje drag dyker en liten ny bricka upp på en tom ruta." },
        { title: "Allt högre", text: "Spelet tar slut när inget drag ändrar brädet. Ditt resultat är din största bricka." },
      ],
      sections: [
        {
          id: "poang",
          h2: "2048 spel i Brainura: poäng och stjärnor",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "bricka för ★" },
                { value: "512", label: "bricka för ★★" },
                { value: "1024", label: "bricka för ★★★" },
              ],
            },
            {
              t: "p",
              text: "I Brainuras 2048 finns inga nivåer: varje spel är samma pussel, och svårigheten ligger i brädet. **Det finns ingen timer och ingen gräns för antal drag**, så ”Talfusion” är Brainuras lugna spel. Det belönar den som tänker några drag framåt, inte snabba reflexer.",
            },
            shot("Talfusion", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategi",
          h2: "2048 strategi: så vinner du",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Välj ett hörn", text: "Håll din största bricka där. Nästan varje bra parti byggs runt ett hörn, med de stora talen längs en kant." },
                { title: "Spela med två tre riktningar", text: "Ibland måste du ut ur hörnet: då kan en liten bricka ta den stora brickans plats." },
                { title: "Håll kanten full", text: "Är raden med stora brickor alltid full förstör sidodrag inte ordningen." },
                { title: "Slå ihop små brickor tidigt", text: "Lösa tvåor och fyror fyller brädet snabbt och avslutar spelet." },
              ],
            },
            {
              t: "compare",
              good: { title: "Gör", items: ["Bygg en fallande rad längs en kant", "Tänk ett drag framåt före varje skjut", "Städa undan små brickor tidigt"] },
              bad: { title: "Undvik", items: ["Skjuta åt alla fyra håll", "Ta ut den stora brickan ur hörnet", "Låta små brickor samlas"] },
            },
          ],
        },
        {
          id: "exempel",
          h2: "Så slås brickorna ihop: ett exempeldrag",
          blocks: [
            {
              t: "table",
              head: ["Drag", "Rad på brädet", "Vad som händer"],
              rows: [
                ["Start", "2 · 2 · 4 · 8", "Fyra brickor i en rad"],
                ["Vänster", "4 · 4 · 8 · —", "De två tvåorna blir en fyra, resten glider"],
                ["Vänster igen", "8 · 8 · — · —", "De två fyrorna blir en åtta"],
                ["Vänster igen", "16 · — · — · —", "De två åttorna blir sexton"],
              ],
              note: "En bricka slås ihop högst en gång per drag, därför tar den här kedjan tre drag.",
            },
          ],
        },
        {
          id: "historia",
          h2: "2048 online: var spelet kommer ifrån",
          blocks: [
            {
              t: "p",
              text: "Spel med brickor som slås ihop blev enormt populära 2014, efter ett webbspel med öppen källkod och brickan 2048 som mål, inspirerat av tidigare mobilspel. Reglerna lär du dig på några sekunder, planeringen visar sig vara förvånansvärt djup.",
            },
          ],
        },
      ],
      faq: [
        { q: "Är ”Talfusion” samma sak som 2048?", a: "Reglerna är desamma: skjut, slå ihop lika tal och låt inte brädet bli fullt. I Brainura får du stjärnor för brickorna 256, 512 och 1024, inte bara för 2048." },
        { q: "Finns det en timer?", a: "Nej. Ingen timer och ingen gräns för antal drag: du kan tänka igenom varje drag i lugn och ro." },
        { q: "Hur vinner man 2048 och vilken strategi är bäst?", a: "Håll din största bricka i ett hörn, bygg en fallande rad längs den kanten och undvik drag som tar ut den stora brickan ur hörnet." },
        { q: "Vad tränar 2048?", a: "Att planera några drag framåt och hålla koll på brädet. Som i alla pussel stannar vinsten främst i spelet: data om nytta för vardagsfärdigheter finns knappt." },
        { q: "Är spelet gratis?", a: "Ja, ”Talfusion” är gratis i Brainura och utan reklam. Och på den här sidan spelar du 2048 online direkt." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-regler",
    name: "Sudoku",
    blurb: "Klassisk 9×9, diagonal sudoku och udda-jämn sudoku, utan reklam.",
    page: {
      title: "Sudoku regler: så löser du sudoku med 3 tekniker",
      description:
        "Sudoku regler, de tre mest användbara teknikerna för att lösa sudoku och nivåerna. Sudoku utan reklam i Brainura: klassisk, diagonal och udda-jämn.",
      h1: "Sudoku regler och tre tekniker som räknas",
      cluster: "sudoku regler · lösa sudoku · diagonal sudoku",
      lead:
        "Sudoku regler är enkla: fyll varje rad, varje kolumn och varje 3×3-ruta med siffrorna 1 till 9 utan upprepningar. Börja med rutorna där bara en siffra passar och leta sedan efter siffror som bara har en plats kvar i sin ruta: så löser du de flesta pussel.",
      howToPlay: [
        { title: "Fyll rutnätet", text: "I varje rad, kolumn och 3×3-ruta finns siffrorna 1 till 9." },
        { title: "Inga upprepningar", text: "En siffra får inte förekomma två gånger i en rad, kolumn eller ruta." },
        { title: "Som du vill", text: "Först rutan och sedan siffran, eller först siffran och sedan rutorna. Sifferpanelen sitter direkt under rutnätet." },
        { title: "Anteckningar och ångra", text: "Anteckna kandidater och ångra varje drag. En felaktig siffra försvinner från rutnätet." },
      ],
      sections: [
        {
          id: "losa",
          h2: "Lösa sudoku: tre tekniker värda att kunna",
          blocks: [
            {
              t: "table",
              head: ["Teknik", "Så fungerar den"],
              rows: [
                ["**Dold singel**", "Titta på en siffra i taget. Kan 7 i en ruta bara stå på ett ställe, hör den hemma där, även om stället har andra kandidater."],
                ["**Naken singel**", "Finns bara en möjlig siffra kvar i en ruta, skriv in den."],
                ["**Par**", "Två rutor i en rad där bara samma två siffror passar: de siffrorna stryker du i radens övriga rutor."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tips för varianterna",
              text: "I diagonal sudoku är diagonalerna två extra ”rader”: kontrollera dem på samma sätt. I udda-jämn sudoku halverar markeringen ”jämn” eller ”udda” en rutas kandidater redan innan du börjar.",
            },
          ],
        },
        {
          id: "regler",
          h2: "Sudoku regler i varianterna: från lätt till diagonal",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Pussel", "Vad som ändras"],
              rows: [
                ["1–10", "Klassisk", "46 givna siffror, ingen timer: det räcker att titta noga"],
                ["11–30", "Klassisk", "Färre givna siffror, en tidsgräns tillkommer"],
                ["31–50", "**Diagonal sudoku**", "Även de två huvuddiagonalerna innehåller siffrorna 1 till 9"],
                ["från 51", "**Udda-jämn sudoku**", "Varje tom ruta är markerad som jämn eller udda"],
                ["Högst", "Blandat", "Växlande lägen, knappt fler än tjugo givna siffror"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklam, ingen alls" },
                { value: "1", label: "lösning per pussel, nås med logik" },
                { value: "Gratis", label: "ett av 13 gratis spel" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "varfor",
          h2: "Vad sudoku varje dag ger",
          blocks: [
            {
              t: "p",
              text: "Sudoku kräver inga beräkningar, bara logik: varje siffra du skriver in är en liten slutsats. Ett lugnt och uppslukande sätt att koncentrera sig några minuter. Som i alla pussel ligger vinsten främst i sudokut självt; att den överförs till andra färdigheter är inte bevisat. Och söker du en sudokuapp utan reklam och med anteckningar, så har Brainura en.",
            },
          ],
        },
      ],
      faq: [
        { q: "Vilka är reglerna i sudoku?", a: "Rutnätet på 9×9 är delat i nio rutor på 3×3. I varje rad, varje kolumn och varje ruta ska varje siffra från 1 till 9 förekomma exakt en gång." },
        { q: "Hur löser man sudoku snabbt?", a: "Fyll först i alla rutor med en enda kandidat och leta sedan efter dolda singlar, siffra för siffra. Anteckningar besparar dig att minnas kandidaterna, och ångraknappen tar bort rädslan för fel." },
        { q: "Finns det en sudokuapp utan reklam?", a: "Brainura har ingen reklam. Sudoku är gratis, liksom 12 andra spel; Premium låser upp resten av de 26 spelen." },
        { q: "Vad är diagonal sudoku?", a: "En variant där, utöver rader, kolumner och rutor, även de två huvuddiagonalerna innehåller varje siffra från 1 till 9 exakt en gång." },
        { q: "Har varje sudoku en lösning?", a: "Ja, varje pussel har exakt en lösning, och den hittar du med logik." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ordgrupper ─────────────────────────
  {
    key: "word-groups",
    slug: "ordgrupper",
    name: "Ordgrupper",
    blurb: "Dela in orden på brädet i dolda grupper.",
    page: {
      title: "Ordgrupper: ordassociation i dolda grupper",
      description:
        "”Ordgrupper” i Brainura: dela in ord i dolda grupper. Fällor passar i två grupper. Regler och tips för att lösa brädet med ordassociation.",
      h1: "Ordgrupper: hitta de dolda grupperna",
      cluster: "ordgrupper · ordassociation · ordspel",
      lead:
        "I Ordgrupper hör varje ord på brädet till exakt en dold grupp, och din uppgift är att hitta alla. Haken: vissa ord ser ut att passa i två grupper på en gång.",
      howToPlay: [
        { title: "Titta på brädet", text: "Varje ord hör till en dold grupp." },
        { title: "Välj en grupp", text: "Tryck på orden i en grupp. Gruppen låser sig när du väljer det sista ordet." },
        { title: "Miss?", text: "Ett felaktigt val blinkar rött och rensas." },
        { title: "Högre nivåer", text: "Längre fram kommer extra ord utan grupp, närliggande kategorier och en timer." },
      ],
      sections: [
        {
          id: "svarighet",
          h2: "Var svårigheten kommer ifrån: fällor och närliggande kategorier",
          blocks: [
            { t: "p", text: "I ”Ordgrupper” växer svårigheten inte med antalet ord, utan med **fällorna**:" },
            {
              t: "ul",
              items: [
                "**Ord med två betydelser**, som trovärdigt passar i två kategorier på samma bräde.",
                "**Närliggande kategorier**, vars betydelser nästan överlappar.",
                "**Extra ord**, som inte hör till någon grupp.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Den uppenbara gruppen är ofta en fälla",
              text: "Leta först efter en grupp utan tveksamma ord och spara de lockande till sist.",
            },
            shot("Ordgrupper", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "exempel",
          h2: "Ordassociation och fällor: exempel",
          blocks: [
            {
              t: "table",
              head: ["Ord", "Vilka grupper det kan passa i"],
              rows: [
                ["**MUS**", "Djur, eller datortillbehör"],
                ["**KRONA**", "Valutor, eller delar av ett träd"],
                ["**FIL**", "Mejeriprodukter, eller körfält på vägen"],
                ["**STEG**", "Delar av en process, eller rörelser när man går"],
              ],
              note: "Exempelord, inte en bit av ett riktigt bräde: de visar hur en dubbel betydelse blir en fälla.",
            },
          ],
        },
        {
          id: "losa",
          h2: "Så löser du ett bräde",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hitta de entydiga orden", text: "Ett ord med en enda betydelse avslöjar sin kategori med säkerhet." },
                { title: "Leta efter dubbla betydelser", text: "Ord som kan vara både substantiv och verb, eller passa två teman, är fällorna." },
                { title: "Räkna", text: "Ser en grupp ut att vara ett ord för stor hör ett av orden till en annan grupp." },
                { title: "Det svåraste sist", text: "När resten ligger på plats löser det sig ofta av sig självt." },
              ],
            },
          ],
        },
        {
          id: "sprak",
          h2: "Ett eget spel för varje språk",
          blocks: [
            {
              t: "p",
              text: "Ordbankerna är inte översättningar. Varje språk har egna, specialskrivna ord och kategorier, eftersom bra fällor bara fungerar inom ett språk: ordvitsar och dubbla betydelser överlever sällan en översättning. Den svenska banken bygger på svenska ord med flera betydelser.",
            },
          ],
        },
      ],
      faq: [
        { q: "Vad är ett ordassociationsspel?", a: "Ett spel där orden hänger ihop genom betydelse: en kategori, ett tema eller en gemensam egenskap. I ”Ordgrupper” delar du in brädets ord i de grupper de hör till." },
        { q: "Varför passar ett ord i två grupper?", a: "Med flit. Ord som verkar höra till två kategorier är den främsta källan till svårighet. Men bara en indelning sätter varje ord i rätt grupp." },
        { q: "Är ”Ordgrupper” gratis?", a: "Ja, ”Ordgrupper” är gratis i Brainura och utan reklam." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mattekryss (mattekorsord) ─────────────────────────
  {
    key: "math-cross",
    slug: "mattekorsord",
    name: "Mattekryss",
    blurb: "Placera talen så att alla uträkningar stämmer, i raderna och i kolumnerna.",
    page: {
      title: "Mattekorsord: regler och tips för att lösa",
      description:
        "Mattekorsord för vuxna: placera talen från förrådet så att alla uträkningar stämmer. Regler, räkneordning, tips och nivåer.",
      h1: "Mattekorsord: regler och tips",
      cluster: "mattekorsord · mattegåtor · sifferkorsord",
      lead:
        "”Mattekryss” är ett mattekorsord i form av ett korsord: varje rad och varje kolumn är en uträkning, och talen från förrådet ska in i de tomma rutorna så att alla likheter stämmer. Varje tal i förrådet använder du exakt en gång.",
      howToPlay: [
        { title: "Titta på rutnätet", text: "Varje rad och varje kolumn är en uträkning." },
        { title: "Placera ett tal", text: "Tryck på ett tal i förrådet och sedan på en tom ruta." },
        { title: "Varje tal en gång", text: "Tryck på ett placerat tal för att ta bort det. Ett fel tal går tillbaka till förrådet." },
        { title: "Från vänster till höger", text: "Uträkningar läses från vänster till höger och uppifrån och ned, utan företräde för multiplikation." },
      ],
      sections: [
        {
          id: "exempel",
          h2: "Ett exempel, löst steg för steg",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rad: □ + 4 = 9", text: "Bara ett tal saknas och syns direkt: 9 − 4 = **5**." },
                { title: "Kolumn: 5 × □ = 15", text: "Femman står redan i korsningen, så i den tomma rutan hamnar **3**." },
                { title: "Kolla förrådet", text: "Finns bara en trea i förrådet är rutan klar och du går vidare med de andra talen." },
              ],
            },
            { t: "p", text: "På webbplatsen kan du inte spela korsordet: spelet finns i appen Brainura, här hittar du reglerna och tipsen." },
          ],
        },
        {
          id: "vad-tranar",
          h2: "Mattegåtor för vuxna: vad de tränar",
          blocks: [
            {
              t: "p",
              text: "Lite räkning, mycket pusslande: varje tal måste stämma i två uträkningar samtidigt, i raden och i kolumnen. Du växlar hela tiden mellan att räkna och kontrollera, och kommer ihåg vilka tal i förrådet som redan är slut. Som sifferkorsord betraktat är det mer logik än räkning.",
            },
            {
              t: "compare",
              good: { title: "Vad som gör det beroendeframkallande", items: ["Inte bara räkna, utan välja rätt tal", "Korsningarna mellan uträkningar är ledtrådar", "Fel syns direkt: talet går tillbaka"] },
              bad: { title: "Vad du inte ska vänta dig", items: ["Uppställningar som i skolan", "Gissningar hjälper inte: förrådet är begränsat", "Lätta segrar på höga nivåer"] },
            },
          ],
        },
        {
          id: "ordning",
          h2: "Regeln som överraskar",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Ingen prioritet mellan räknesätten",
              text: "Varje uträkning räknar du strikt i den ordning den står: **3 + 4 × 2 = 14**, eftersom 3 + 4 = 7 och sedan 7 × 2 = 14.",
            },
            shot("Mattekryss", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "nivaer",
          h2: "Så växer nivåerna",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Räknesätt"],
              rows: [
                ["1–4", "Addition"],
                ["5–12", "+ subtraktion"],
                ["13–24", "+ multiplikation"],
                ["från 25", "+ division"],
              ],
            },
            { t: "p", text: "Rutnäten växer **från 7 till 14 uträkningar**: fler tomma rutor, större tal och längre räknekedjor." },
          ],
        },
        {
          id: "losa",
          h2: "Så löser du ett mattekorsord",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Börja med en tom ruta", text: "I en uträkning där bara ett tal saknas räknar du ut rutan direkt." },
                { title: "Använd förrådet", text: "Varje tal finns en gång. Passar bara ett tal från förrådet i en ruta, placera det: då faller det bort för resten." },
                { title: "Korsningarna är nyckeln", text: "Ett tal i korsningen mellan två uträkningar måste stämma både i raden och i kolumnen." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Vad är ett mattekorsord som ”Mattekryss”?", a: "Ett rutnät där rader och kolumner bildar uträkningar i stället för ord. De saknade talen placerar du så att varje likhet stämmer." },
        { q: "Hur löser man mattegåtor av den här typen?", a: "Börja med uträkningar där bara ett tal saknas och jämför sedan med förrådet: varje tal används en gång. Korsningar mellan två uträkningar hjälper dig att stryka felaktiga kandidater." },
        { q: "Varför blir 3 + 4 × 2 här 14?", a: "Varje uträkning i rutnätet räknas strikt från vänster till höger, utan prioritet: först 3 + 4 = 7, sedan 7 × 2 = 14." },
        { q: "Är ”Mattekryss” gratis?", a: "Det är ett premiumspel som ingår i Premium-prenumerationen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Huvudräkning (Snabb matematik) ─────────────────────────
  {
    key: "quick-math",
    slug: "huvudrakning",
    name: "Snabb matematik",
    blurb: "Huvudräkning mot klockan: från enkel addition till uträkningar i flera steg.",
    page: {
      title: "Huvudräkning: träna mot klockan som vuxen",
      description:
        "Huvudräkning för vuxna: uträkningar mot klockan, från addition till division. Nivåer och knep för att räkna snabbt i huvudet.",
      h1: "Huvudräkning: träningen ”Snabb matematik”",
      cluster: "huvudräkning · räkna snabbt · mattespel",
      lead:
        "Huvudräkning i ”Snabb matematik” går till så här: du får en uträkning, några svar att välja mellan och en timer. Välj rätt svar så snabbt du kan: snabbhet ger bonuspoäng.",
      howToPlay: [
        { title: "Läs", text: "Uträkningen visas högst upp på skärmen." },
        { title: "Välj svar", text: "Tryck på det rätta bland de givna svaren." },
        { title: "Dröj inte", text: "Snabbhet ger bonuspoäng för varje rätt svar." },
        { title: "Resultatet", text: "I slutet av omgången ser du träffsäkerhet och poäng." },
      ],
      sections: [
        {
          id: "nivaer",
          h2: "Så växer nivåerna",
          blocks: [
            {
              t: "table",
              head: ["Nivå", "Räknesätt", "Svar att välja mellan"],
              rows: [
                ["1–10", "Addition, små tal", "3–4"],
                ["11–30", "+ subtraktion", "fler med högre nivå"],
                ["31–40", "+ multiplikation", "fler med högre nivå"],
                ["41+", "+ division; högst upp tal upp till 200", "upp till 6"],
              ],
            },
            {
              t: "p",
              text: "Med sex svar räcker det inte längre att uppskatta. Nivån följer dina resultat, så träningen håller dig där du måste koncentrera dig men fortfarande kan vinna.",
            },
            shot("Snabb matematik", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "knep",
          h2: "Räkna snabbt i huvudet: knepen",
          blocks: [
            {
              t: "table",
              head: ["Knep", "Exempel"],
              rows: [
                ["**Avrunda och korrigera**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Dela upp talet**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Uppskatta först**", "Vid flerval stryker en grov uppskattning ofta de flesta svaren direkt"],
                ["**Lär dig fasta punkter**", "Kvadrater upp till 15 och multiplar av 25 och 12 gör många uträkningar omedelbara"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Först precision, sedan snabbhet. Ett snabbt fel svar kostar mer än ett rätt och lite långsammare.",
            },
          ],
        },
        {
          id: "varfor",
          h2: "Varför öva huvudräkning som vuxen",
          blocks: [
            {
              t: "p",
              text: "Huvudräkning är en färdighet som alla andra: kort, regelbunden övning gör den snabbare och lättare. Bra när du delar notan på restaurangen, jämför priser eller kontrollerar en siffra på jobbet. Ett mattespel gör det bara roligare att hålla i övningen.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Se träningen som övning av en användbar färdighet, inte som en ”hjärnboost”: forskningen om hjärnträning hittar de tydligaste framstegen just i den övade uppgiften. Räkneövningar i skolan är en egen kategori; det här spelet är för vuxna.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Och hur snabba är dina reflexer?",
              text: "Gör det gratis reaktionstestet: klicka när fältet blir grönt.",
              button: "Till testet",
            },
          ],
        },
      ],
      faq: [
        { q: "Vilken huvudräkningsträning passar vuxna?", a: "En som anpassar sig efter din nivå och lägger till lite tidspress. ”Snabb matematik” i Brainura gör båda, och ”Mattekryss” lägger till ett pussel där varje tal måste stämma i två uträkningar." },
        { q: "Vilka räknesätt ingår?", a: "Först addition, sedan subtraktion (från nivå 11), multiplikation (från 31) och division (från 41)." },
        { q: "Hur lär man sig räkna snabbt i huvudet?", a: "Kort daglig övning och några knep: avrunda och korrigera, dela upp tal och kunna fasta punkter som kvadraterna upp till 15. Sikta först på precision, snabbheten kommer sedan." },
        { q: "Är ”Snabb matematik” gratis?", a: "Ja, det är ett av Brainuras gratis spel, utan reklam." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
