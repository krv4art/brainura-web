// Magyar játékoldalak, második rész (03.12.2026). Magok — docs/growth/seo/pages/games/<key>.hu.md.
// Magázás; a magyarban nincs nyelvtani nem.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./hu-games";

const U = "2026-12-03";

export const HU_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Negyedek (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Negyedek",
    blurb: "A japán Shikaku fejtörő: ossza téglalapokra a táblát a számok szerint.",
    page: {
      title: "Shikaku: a japán logikai fejtörő szabályai",
      description:
        "A Shikaku japán logikai fejtörő: ossza a táblát téglalapokra, amelyek területe megegyezik a bennük lévő számmal. Szabályok, tippek és szintek a Brainurában.",
      h1: "Shikaku: logikai fejtörő téglalapokkal",
      cluster: "Shikaku · logikai fejtörők · japán rejtvények",
      lead:
        "A Shikaku japán logikai fejtörő: ossza a táblát téglalapokra úgy, hogy mindegyikben pontosan egy szám legyen, és a szám egyezzen a téglalap területével. Csak négyzeteket számol, a többi logika. A Brainurában a játék neve „Negyedek”.",
      howToPlay: [
        { title: "Rajzoljon", text: "Húzza az ujját a táblán, hogy téglalapot rajzoljon." },
        { title: "Egy szám darabonként", text: "Minden téglalapban pontosan egy szám áll." },
        { title: "Terület = szám", text: "A négyzetek száma megegyezik ezzel a számmal." },
        { title: "Fedjen le mindent", text: "Fedje le az egész táblát hézagok és átfedések nélkül. Koppintson egy téglalapra a törléshez." },
      ],
      sections: [
        {
          id: "formak",
          h2: "Milyen téglalapokat enged az egyes számok",
          blocks: [
            {
              t: "table",
              head: ["Szám", "Lehetséges téglalapok", "Hogyan segít"],
              rows: [
                ["1", "1×1", "Mindig egy négyzet: rajzolja be azonnal"],
                ["4", "1×4, 2×2, 4×1", "Három forma, gyakran csak egy fér el"],
                ["5, 7 (prímszámok)", "1×5, 5×1 · 1×7, 7×1", "Csak egyenes csíkok: legfeljebb két irány"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Négy forma: várja meg, amíg a szomszédok tisztázódnak"],
              ],
            },
            shot("Negyedek", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "megoldas",
          h2: "Hogyan oldjon meg egy Shikakut",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kezdje a nyilvánvalóval", text: "Az egyeseknek és a sarokban vagy más számok közé szorult számoknak gyakran csak egy lehetséges formájuk van." },
                { title: "Nézze az üres négyzeteket", text: "Ha egy négyzetet csak egyetlen szám téglalapja érhet el, az övé. Ez gyakran feloldja a nehéz feladványt." },
                { title: "Használja a prímszámokat", text: "Az 5 vagy a 7 mindig egyenes csík: legfeljebb két irányt kell megnéznie." },
                { title: "Minden lépés után ellenőrizzen", text: "Minden téglalap szűkíti a szomszédok lehetőségeit. Nézze meg, mely szomszédos számok tisztázódtak most." },
              ],
            },
          ],
        },
        {
          id: "japan-rejtvenyek",
          h2: "Japán rejtvények: szintek és eredet",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "az első táblák, sok segítséggel" },
                { value: "10×10", label: "a legnagyobb táblák, kevesebb segítséggel" },
                { value: "1", label: "megoldás feladványonként, találgatás nélkül" },
              ],
            },
            {
              t: "p",
              text: "A táblák 6×6-on, 7×7-en és 8×8-on át nőnek 9×9-ig és 10×10-ig. A fejtörő Japánból származik, ahol a logikai rejtvényújságok tették híressé; a világban **Shikaku** („négyzetekre osztani”) a neve, a Brainurában „Negyedek”.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mik a Shikaku szabályai?", a: "Ossza a táblát téglalapokra úgy, hogy mindegyikben pontosan egy szám legyen, és a területe egyezzen ezzel a számmal. Minden négyzet egyetlen téglalaphoz tartozik." },
        { q: "Kell találgatnom?", a: "Nem. A Brainura minden feladványának pontosan egy megoldása van, amely csak logikával megtalálható." },
        { q: "Milyen logikai fejtörők hasonlítanak a Shikakuhoz?", a: "A sudoku és a kakuro ugyanabba a táblás számrejtvény-családba tartozik. Sudoku a Brainurában is van." },
        { q: "Ingyenesek a „Negyedek”?", a: "Premium játék, a Premium előfizetés része." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Tükörrajz (tükörkép rajzolás) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "tukorkep-rajzolas",
    name: "Tükörrajz",
    blurb: "Rajzolja meg a kép másik felét, a tengelyre tükrözve.",
    page: {
      title: "Tükörkép rajzolás: egészítse ki a tükrözött felet",
      description:
        "Tükörkép rajzolás mint térlátás-játék: egészítse ki egy kép tükrözött felét, négyzetről négyzetre. A szimmetria szabálya, szintek és tippek.",
      h1: "Tükörkép rajzolás: egészítse ki a rajzot",
      cluster: "tükörkép rajzolás · tükörrajz · térlátás",
      lead:
        "A kép egyik fele egy rácson van. Rajzolja meg a másik felét: a pontozott tengelyre helyezett tükör pontos képét, az ujjával, négyzetről négyzetre.",
      howToPlay: [
        { title: "Induljon a tengelyről", text: "Koppintson a kezdőpontra a pontozott vonalon." },
        { title: "Rajzoljon", text: "Mozgassa az ujját. A vonal egyenes marad, és ha irányt vált, egy sarok rögzül." },
        { title: "Javítson óvatosan", text: "Ha visszamegy a saját vonalán, letörli, de minden törölt sarok pontosságba kerül." },
        { title: "Cél", text: "Érjen el a célkörig, és nézze meg, mennyire pontos lett a fele." },
      ],
      sections: [
        {
          id: "miert-nehez",
          h2: "Miért nehezebb a tükörkép rajzolás, mint amilyennek látszik",
          blocks: [
            {
              t: "p",
              text: "A tükör felcseréli a bal és a jobb oldalt, de a fent és a lent a helyén marad. A kéz úgy akarja lemásolni a formát, ahogy van, így minden kanyar egy kis döntés: a tengely felé vagy attól el? Minél messzebb kerül a vonal a tengelytől, annál könnyebb elveszíteni a távolságot: egy négyzetnyi hibát az első saroknál a célig magával húz.",
            },
            {
              t: "table",
              head: ["Szint", "Mit lát rajzolás közben"],
              rows: [
                ["1–10", "A helyes utat, halvány nyomként"],
                ["11+", "Semmit: vakon rajzol, a megoldás a végén jelenik meg"],
                ["Feljebb", "Több sarok és a kép több különálló része"],
              ],
            },
            shot("Tükörrajz", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "szimmetria",
          h2: "Tükörrajz rácson: a szabály három sorban",
          blocks: [
            {
              t: "p",
              text: "A tükörszimmetria mindenhol ott van: a lepkék szárnyain, sok épület homlokzatán, egy levélen, a saját arcunkon, amely mégsem soha tökéletesen szimmetrikus. Mivel folyton látjuk, könnyűnek tűnik utánozni. Az agy azonnal felismeri a szimmetrikus formát, de pontról pontra megépíteni más: távolságokat kell mérnie, és fejben megfordítania az irányokat.",
            },
            {
              t: "table",
              head: ["A mintán", "Az Ön által rajzolt felén"],
              rows: [
                ["Két négyzet a tengelytől balra", "Két négyzet a tengelytől jobbra"],
                ["Egy vonal felfelé jobbra", "Egy vonal felfelé balra"],
                ["Egy sarok fent", "Egy sarok ugyanabban a magasságban"],
              ],
              note: "A tengelytől mért távolság ugyanaz marad, a vízszintes irányok megfordulnak, a magasság nem változik.",
            },
          ],
        },
        {
          id: "tippek",
          h2: "Hogyan rajzolja meg pontosan a másik felet",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Előbb a szemével kövesse", text: "Egy pillantás a minta mentén, mielőtt elkezdi, megkíméli a törlésektől." },
                { title: "Számolja a négyzeteket, ne becsüljön", text: "Minden tükrözött sarok ugyanolyan messze van a tengelytől, mint az eredeti." },
                { title: "Sarokról sarokra", text: "Keresse meg a minta következő sarkát, tükrözze a helyét, és csak aztán húzza meg a vonalat." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nem a laboratóriumi tükörrajzolási teszt",
              text: "A klasszikus laboratóriumi feladatban egy alakzatot követ, miközben a kezét csak tükörben látja. Itt a kezét rendesen látja, a tükrözött felet pedig Ön rajzolja meg.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mit edz a tükörkép rajzolás?", a: "A térlátást: egy forma fejben tartását és megfordítását. Kellemes gyakorlat épp erre a képességre; a nagy agyi haszonról szóló ígéreteket a kutatások nem igazolják." },
        { q: "Ugyanaz, mint két kézzel egyszerre rajzolni?", a: "Nem. A két kézzel egyszerre rajzolás a koordinációról szól: erre a Brainurában a „Szinkronrajz” játék való. Itt egy kéz rajzolja a tükrözött felet." },
        { q: "Ez a tükörrajzolási teszt?", a: "Nem. A klasszikus tesztben egy alakzatot követ, miközben a kezét tükörben nézi. Itt rendesen látja a kezét, és maga rajzolja meg a tükrözött felet." },
        { q: "Ingyenes a játék?", a: "Premium játék, a Premium előfizetés része." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Érzelemfelismerés (arckifejezések) ─────────────────────────
  {
    key: "read-the-face",
    slug: "arckifejezesek",
    name: "Érzelemfelismerés",
    blurb: "Nevezze meg az arcon látható érzelmet, a széles mosolytól a megvetés villanásáig.",
    page: {
      title: "Arckifejezések: érzelemfelismerő játék",
      description:
        "Az „Érzelemfelismerés” játék: ismerje fel az érzelmeket az arckifejezések alapján, a mosolytól a megvetésig, és különítse el a hasonló kifejezéseket.",
      h1: "Arckifejezések: az érzelmek az arcon",
      cluster: "arckifejezések · érzelmek felismerése · mikrokifejezések",
      lead:
        "Az elv egyszerű: megjelenik egy arc, Ön pedig megnevezi az érzelmet, amelyet kifejez. A magas szinteken az arckifejezések finomabbak lesznek, csak egy pillanatra villannak fel, vagy csak a szem látszik. Így rövid körökben gyakorolja, hogyan olvassa le az érzelmeket az arcról.",
      howToPlay: [
        { title: "Nézze meg", text: "Megjelenik egy arc. Koppintson az érzelemre, amelyet mutat." },
        { title: "Válaszoljon gyorsan", text: "Minél gyorsabban válaszol, annál több pontot kap arconként." },
        { title: "Tanuljon a hibákból", text: "Tévedett? Az arc a teljes kifejezéssel jelenik meg, és a helyes név felvillan." },
        { title: "Haladjon", text: "Az érzelmek finomabbak, a válaszok hasonlóbbak lesznek. Később az arc csak felvillan, néha csak a szem látszik." },
      ],
      sections: [
        {
          id: "felismeres",
          h2: "Érzelmek felismerése: hogyan különböztesse meg az arckifejezéseket",
          blocks: [
            {
              t: "table",
              caption: "Mire figyeljen",
              head: ["Érzelem", "Jelek"],
              rows: [
                ["**Öröm** (őszinte)", "Az arc felemelkedik, nevetőráncok jelennek meg a szem körül. Az udvariassági mosoly gyakran csak a szájon marad."],
                ["**Meglepetés**", "A szemöldök ívben felemelkedik, a szem tágra nyílik, az áll leesik."],
                ["**Félelem**", "Szintén tágra nyílt szem, de a szemöldökök közelednek egymáshoz, az ajkak oldalra húzódnak."],
                ["**Düh**", "Leeresztett, összehúzott szemöldök, összeszorított ajkak."],
                ["**Undor**", "Az orr ráncba szalad, a felső ajak felemelkedik."],
                ["**Megvetés**", "Csak az egyik oldalon: a száj egyik sarka megfeszül és felemelkedik."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Félelem vagy meglepetés?",
              text: "Mindkettőnél tágra nyílik a szem. Nézze a szemöldököt: az ívben felemelt meglepetést jelent, az összehúzott félelmet.",
            },
            shot("Érzelemfelismerés", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "arcok",
          h2: "Kód rajzolta arcok: hogyan készülnek",
          blocks: [
            {
              t: "p",
              text: "Az arcokat maga az alkalmazás rajzolja, azokból az izommozgásokból kiindulva, amelyekből minden kifejezés felépül, a kutatók által használt **Arcmozgás-kódoló Rendszer (FACS)** szerint. Így a játék pontosan be tudja állítani, milyen erős egy kifejezés, és ugyanazt az érzelmet különböző korú és külsejű arcokon is meg tudja mutatni.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "érzelem: a hat klasszikus és a megvetés" },
                { value: "1", label: "közülük csak az arc egyik oldalán látszik" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "És a mikrokifejezések?",
              text: "Az arc rövid felvillanása a magas szinteken az úgynevezett mikrokifejezésekre emlékeztet. De ez az arcokra irányuló figyelem gyakorlata, nem „hazugságvizsgáló”: a mimikából nem lehet biztosan megállapítani, hogy valaki hazudik-e.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Megtanulható az érzelmek felismerése?", a: "Gyakorlással az emberek gyorsabban és pontosabban ismerik fel az arckifejezéseket az ilyen feladatokban. Egy valódi beszélgetésben a helyzet, a hang és a testtartás is számít: tekintse a játékot figyelemedzésnek, ne empátiatesztnek." },
        { q: "Milyen érzelmek vannak a játékban?", a: "Öröm, szomorúság, düh, félelem, meglepetés, undor és megvetés, különböző erősséggel." },
        { q: "Ez érzelmiintelligencia-teszt?", a: "Nem. Az érzelmi intelligencia tesztjei a viselkedésről és a kapcsolatokról szóló kérdőívek. Az „Érzelemfelismerés” az arckifejezések felismerésének játéka." },
        { q: "Ingyenes a játék?", a: "Premium játék, a Premium előfizetés része. Szintén a Premiumban van az „Arcolvasás”, egy gyorsabb játék a kellemes és kellemetlen kifejezésekről." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Vonalkövetés ─────────────────────────
  {
    key: "line-tracing",
    slug: "vonalkovetes",
    name: "Vonalkövetés",
    blurb: "Kövessen egy vonalat a szemével a gubancban, és találja meg, hol végződik.",
    page: {
      title: "Vonalkövetés: gyakorlat a vizuális észleléshez",
      description:
        "„Vonalkövetés”: kövessen egy vonalat a gubancon át csak a szemével, és találja meg, hol végződik. Gyakorlat a vizuális észleléshez felnőtteknek.",
      h1: "Vonalkövetés: kövesse a vonalat a szemével",
      cluster: "vonalkövetés · vizuális észlelés fejlesztése · vonallabirintus",
      lead:
        "Bal oldalon számok, jobb oldalon betűk, középen egymást keresztező vonalak gubanca. Kövessen egy vonalat csak a szemével, és koppintson a betűre, ahol véget ér. Ezek nem óvodai feladatlapok: több tucat kereszteződés és egy óra.",
      howToPlay: [
        { title: "Keresse meg a kezdetet", text: "A gubanc alatt megjelenik egy szám. Keresse meg a vonalát a bal oldalon." },
        { title: "Kövesse a szemével", text: "Kövesse a vonalat minden kereszteződésen át, ujj nélkül." },
        { title: "Koppintson a végére", text: "Koppintson a betűre, ahol a vonal véget ér." },
        { title: "Haladjon", text: "A magas szinteken több vonal, kereszteződés és hurok jön." },
      ],
      sections: [
        {
          id: "eredet",
          h2: "Honnan jön az ötlet",
          blocks: [
            {
              t: "p",
              text: "A játék a **Groffman Visual Tracing Test** feladatára épül, amely a látással és a figyelemmel foglalkozó kutatásokból ismert: egy vonalat kell követni a szemmel egy gubancban, az ujj használata nélkül. A szemnek egyetlen pályán kell maradnia, miközben több tucat másik próbálja eltéríteni.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Próbálja ki papíron",
              text: "Rajzoljon tollal öt hosszú, kanyargós vonalat, amelyek minél gyakrabban keresztezik egymást, írjon számokat balra és betűket jobbra, aztán kérjen meg valakit, hogy csak ránézéssel mondja meg, hol végződik a 3-as vonal. Aztán cseréljenek szerepet. Hamar látni fogja, hogy a hegyes szögű kereszteződések a legnehezebbek: a játékban is ott születik a legtöbb hiba.",
            },
            shot("Vonalkövetés", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tippek",
          h2: "Vizuális észlelés fejlesztése: hogyan ne veszítse el a vonalat",
          blocks: [
            {
              t: "ul",
              items: [
                "**Lassítson a kereszteződéseknél.** A legtöbb hiba ott születik, ahol két vonal hegyes szögben ér össze. Mielőtt továbbmenne, nézze meg, merre halad a vonal.",
                "**Kéz nélkül.** Ujjal könnyebb, és épp ezért szól ez a játék a szemről.",
                "**Elveszítette a vonalat? Kezdje újra.** Menjen vissza az elejére, ahelyett hogy a gubanc közepén találgatna.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Még egy gyakorlat csak a szemnek",
              text: "Schulte-tábla: keresse meg a számokat 1-től 25-ig sorban, a perifériás látásával.",
              button: "Kipróbálom online",
            },
          ],
        },
      ],
      faq: [
        { q: "Mit edz ez a gyakorlat?", a: "Egy vonal követése zavaró elemek között követő szemmozgást és szelektív figyelmet kíván. Mint minden agytorna-játéknál, főleg magában a játékban fejlődik." },
        { q: "Miért ne kövesse a vonalat az ujjával?", a: "Ujjal sokkal könnyebb: az tartja a helyet, miközben a tekintet elkalandozik. A cél az, hogy csak a tekintet tartsa a pályát." },
        { q: "Ezek gyerekeknek szóló feladatok?", a: "Az óvodásoknak szóló vizuális észlelés fejlesztése feladatlapok mást gyakoroltatnak. Ez a játék felnőtteknek szól: több tucat egymást keresztező vonal, hurkok és óra." },
        { q: "Ingyenes a játék?", a: "Igen, a Brainura ingyenes játékainak egyike, reklám nélkül." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (képes matek fejtörő) ─────────────────────────
  {
    key: "mathmoji",
    slug: "kepes-matek-fejtoro",
    name: "Mathmoji",
    blurb: "Képes műveletek: derítse ki, mennyit ér minden jel, és oldja meg az utolsó sort.",
    page: {
      title: "Képes matek fejtörő: emoji matek rejtvények",
      description:
        "Képes matek fejtörő felnőtteknek: derítse ki, melyik szám rejlik minden jel mögött, és oldja meg az utolsó műveletet. Egy példa megoldással és csapdák.",
      h1: "Képes matek fejtörő: a „Mathmoji” játék",
      cluster: "képes matek fejtörő · emoji matek rejtvény · gyümölcsös matek",
      lead:
        "Néhány művelet, amelyekben jelek állnak a számok helyén. Derítse ki, mennyit ér minden kép, és oldja meg az utolsó sort. Ilyen fejtörők keringenek a közösségi oldalakon; a Brainurában a játék neve „Mathmoji”.",
      howToPlay: [
        { title: "Nézze meg", text: "Minden jel egy bizonyos számot jelent." },
        { title: "Lépésről lépésre", text: "Kezdje az egy ismeretlenes művelettel, aztán helyettesítsen be." },
        { title: "Válaszoljon", text: "Oldja meg az utolsó sort, és válassza ki a helyes választ." },
      ],
      sections: [
        {
          id: "pelda",
          h2: "Képes matek fejtörő: egy példa megoldással",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Csak egyféle jel van, tehát egy alma **10**-et ér." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + két banán = 18, tehát egy banán **4**-et ér." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "modszer",
          h2: "Emoji matek rejtvény: a módszer négy lépésben",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Keresse meg a legegyszerűbb sort", text: "Azt, amelyikben csak egyféle jel van, vagy kétféle, amelyek közül egyet már ismer." },
                { title: "Jegyezze fel az értéket", text: "Fejben vagy papíron: 🍎 = 10. Ne a benyomására hagyatkozzon." },
                { title: "Helyettesítsen be", text: "Tegye a megtalált értéket a többi sorba: mindegyikben eggyel kevesebb az ismeretlen." },
                { title: "Olvassa el újra az utolsó sort", text: "Ellenőrizze a jeleket, a jelek számát és a kérdést, mielőtt választ." },
              ],
            },
            {
              t: "p",
              text: "Ugyanez a módszer, mint az iskolai egyenletrendszereknél, csak x és y helyett gyümölcsök és állatok vannak. Aki lépésről lépésre követi, sokkal ritkábban téved, mint aki ránézésre tippel.",
            },
          ],
        },
        {
          id: "csapdak",
          h2: "Hogyan kerülje el a csapdákat",
          blocks: [
            {
              t: "p",
              text: "A rossz válaszok nem véletlenszerűek: tipikus hibákból születnek. Egy túl könnyű választ érdemes ellenőrizni:",
            },
            {
              t: "ul",
              items: [
                "**összekevert jel**: a + −-nak olvasva;",
                "**elfelejtett szorzó**: egy jel egyszer számolva kétszer helyett;",
                "**eggyel nagyobb vagy kisebb** válasz;",
                "két jel **felcserélt értéke**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Egyes fejtörőkben a kérdés fordított: ilyenkor egy jel értékét vagy a műveletből hiányzó jelet kérdezik. Előbb olvassa el, mit kérdeznek, aztán számoljon.",
            },
          ],
        },
        {
          id: "kozossegi",
          h2: "Miért terjednek annyira ezek a fejtörők",
          blocks: [
            {
              t: "p",
              text: "A képes műveletek viccnek tűnnek, de valódi algebra: minden jel egy változó, a megoldás pedig ugyanaz a behelyettesítés, mint az iskolában. Egyszerű képek és egy ravasz utolsó sor: ezért osztják meg és vitatják a választ.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Jónak kell lennem matekból?", a: "Nem. A műveletek egyszerűek, a nehézség a figyelmes olvasásban és a lépésről lépésre haladó logikában van." },
        { q: "Ezek gyerekeknek szóló fejtörők?", a: "Az első szinteket bárki megoldja, de aztán ravaszabb, felnőtteknek szánt fejtörők jönnek: csapdák a válaszok között és fordított kérdések." },
        { q: "Ingyenes a „Mathmoji”?", a: "Premium játék, a Premium előfizetés része." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Számkígyó ─────────────────────────
  {
    key: "math-snake",
    slug: "szamkigyo",
    name: "Számkígyó",
    blurb: "Vezesse a kígyót a helyes eredményhez: egy rossz szám véget vet a játéknak.",
    page: {
      title: "Számkígyó: kígyós játék fejszámolással",
      description:
        "A Számkígyó kígyós játék számolással: vezesse a kígyót a helyes eredményhez, egy rossz szám véget vet a játéknak. Szabályok és tippek.",
      h1: "Számkígyó: a kígyó, amelyik számol",
      cluster: "Számkígyó · kígyós játék · matekos játékok online",
      lead:
        "A klasszikus kígyós játék egy csavarral: a pálya fölött megjelenik egy művelet, a kígyónak pedig a helyes eredményt kell megennie. Ha a rossz számba harap, vége a játéknak.",
      howToPlay: [
        { title: "Számoljon", text: "Oldja meg a buborékban lévő műveletet." },
        { title: "Vezessen", text: "A nyilakkal vezesse a kígyót a helyes eredményhez." },
        { title: "Hiba nélkül", text: "Egy rossz szám azonnal véget vet a játéknak." },
        { title: "Növekedjen", text: "Minden helyes válasz új műveletet és hosszabb kígyót hoz. A szélen át a másik oldalon jön ki, de a saját farkába nem haraphat." },
      ],
      sections: [
        {
          id: "ket-feladat",
          h2: "Kígyós játék: két feladat egyszerre",
          blocks: [
            {
              t: "p",
              text: "A játék arra kényszeríti, hogy egyszerre számoljon és tervezzen útvonalat. Nem állhat meg gondolkodni: a kígyó folyamatosan mozog, a válasznak tehát vezetés közben kell megszületnie. Később a műveletek nehezebbek, a kígyó gyorsabb és hosszabb lesz.",
            },
            {
              t: "p",
              text: "Ezért itt gyakrabban romlik el az útvonal, mint a számolás: miközben az eredményt keresi, tudnia kell, hol van a fej és a farok, és melyik út szabad még a helyes számhoz. A fejszámolás és a tervezés ugyanazért a figyelemért verseng.",
            },
            {
              t: "compare",
              good: { title: "Javítható", items: ["Egy rossz kanyar", "Egy hosszú kerülő", "Átmenni a szélen"] },
              bad: { title: "Vége a játéknak", items: ["Rossz számot megenni", "A saját farkába harapni"] },
            },
            shot("Számkígyó", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tippek",
          h2: "Tippek a Számkígyóhoz",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Előbb számoljon, aztán vezessen", text: "Egy rossz kanyar javítható, egy rossz szám nem." },
                { title: "Használja a széleket", text: "Kimenni az egyik oldalon és bejönni a másikon gyakran a legrövidebb út." },
                { title: "Figyeljen a farokra", text: "Ahogy a kígyó nő, úgy kanyarodjon, hogy maradjon hely a következőnek." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium játék",
              text: "A Premium játékok a Premium előfizetés részei. Jó kezdés a „Gyorsszámolás”, az ingyenes fejszámolás-edzés, egyike a Brainura matek játékok online kínálatának.",
            },
          ],
        },
      ],
      faq: [
        { q: "Milyen műveletek vannak benne?", a: "Gyors fejszámolás, amely a játék előrehaladtával nehezedik." },
        { q: "Miben különbözik a szokásos kígyós játéktól?", a: "Az irányítás ugyanaz, de csak egy helyes „eleség” van: a művelet helyes eredménye. Minden más szám véget vet a játéknak, tehát előbb számoljon, aztán vezessen." },
        { q: "Ingyenes a „Számkígyó”?", a: "Premium játék, a Premium előfizetés része. Az ingyenes alternatíva a „Gyorsszámolás”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Tükörolvasás (tükörírás) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "tukoriras",
    name: "Tükörolvasás",
    blurb: "Olvasson el egy tükrözött szöveget, és válaszoljon egy kérdésre.",
    page: {
      title: "Tükörírás: hogyan olvassa gyorsabban",
      description:
        "Egy rövid szöveg tükörírással vagy fejjel lefelé, aztán egy kérdés. Miért nehéz elolvasni, hogyan olvassa gyorsabban, és mit csinált Leonardo da Vinci.",
      h1: "Tükörírás: tükrözött és megfordított szöveg",
      cluster: "tükörírás · tükörolvasás · visszafelé olvasás",
      lead:
        "Egy rövid szöveg tükrözve van írva, mintha tükörben látná. Olvassa el, mielőtt lejár az idő, és válaszoljon egy kérdésre. A játéknak van egy testvére, a „Fejjel lefelé olvasás”, amelyben a szöveg fejjel lefelé áll.",
      howToPlay: [
        { title: "Olvasson", text: "Olvassa el figyelmesen a tükrözött szöveget. Annyi ideje van, amennyit a szint enged." },
        { title: "Válaszoljon", text: "Válaszoljon egy kérdésre arról, amit olvasott." },
        { title: "Haladjon", text: "A magas szinteken egyes szavak elhalványulnak, a betűk közelebb kerülnek egymáshoz, a szöveg megdől." },
      ],
      sections: [
        {
          id: "miert-nehez",
          h2: "Miért nehéz elolvasni a tükörírást",
          blocks: [
            { t: "p", text: "Egy gyakorlott olvasó egyetlen pillantással felismer egy egész szót. Ha a szöveg tükrözött, ez a rövidítés eltűnik:" },
            {
              t: "ul",
              items: [
                "az olyan betűk, mint a **b** és a **d**, a **p** és a **q**, egymásba alakulnak;",
                "a szavak ismert formái eltűnnek;",
                "a szemnek jobbról balra kell haladnia.",
              ],
            },
            {
              t: "p",
              text: "Ezért a tükörolvasás eleinte lassan megy, mint a visszafelé olvasás: szinte betűről betűre olvas, és gyorsul, ahogy a tükrözött formák ismerőssé válnak. Mivel a szöveg után kérdések jönnek, nem elég kibetűzni: meg kell tartania a tartalmat, miközben a figyelme a betűkön van.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Próbálja ki alkalmazás nélkül",
              text: "Írja fel a nevét egy lapra, tartsa az írással az ablak felé vagy egy tükör elé, és olvassa fel hangosan a tükörképet. Aztán csinálja ugyanezt egy hosszabb mondattal. Az első szó általában nehezen megy, néhány másodperc után a szem elkezdi elkapni a tükrözött betűket: pont ezt edzi a játék, csak otthon.",
            },
            shot("Tükörolvasás", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Tükörírás: Leonardo da Vincitől ehhez a játékhoz",
          blocks: [
            {
              t: "p",
              text: "Ennek az írásnak a leghíresebb mestere Leonardo da Vinci: tükrözött, jobbról balra haladó írással töltötte meg a jegyzetfüzeteit.",
            },
            {
              t: "table",
              head: ["Játék", "Hogyan van megfordítva a szöveg", "Hozzáférés"],
              rows: [
                ["**Fejjel lefelé olvasás**", "Fejjel lefelé", "Ingyenes"],
                ["**Ez a játék**", "Balról jobbra tükrözve", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Az írni tanuló gyerekeknél gyakoriak a megfordított betűk és a tükörírás, és általában maguktól elmúlnak. Ha aggódik, beszéljen szakemberrel (tanítóval, logopédussal vagy orvossal): ez a játék erről semmit nem mond.",
            },
          ],
        },
        {
          id: "tippek",
          h2: "Hogyan olvasson gyorsabban tükrözött szöveget",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kezdje jobbról", text: "Keresse meg a sor elejét, és olvasson két-három szavas blokkokban." },
                { title: "Támaszkodjon a jelentésre", text: "Ha a téma világos, sok szót kitalál az első betűk alapján." },
                { title: "Ne menjen vissza", text: "Olvasson tovább: a kérdések a fő gondolatra vonatkoznak, nem minden szóra." },
              ],
            },
            {
              t: "cta",
              href: "/cikkek/gyorsolvasas",
              title: "És mi a helyzet a szokásos olvasással?",
              text: "Mit mond a kutatás a gyorsolvasásról, és hogyan olvashat valóban gyorsabban a tartalom elvesztése nélkül.",
              button: "A cikkhez",
            },
          ],
        },
      ],
      faq: [
        { q: "Van értelme gyakorolni a tükörolvasást?", a: "Kellemes módja annak, hogy egy automatikussá vált képességet újra nehézzé tegyen, és gyakorlással gyorsabban olvas. Arra, hogy általában javítja az olvasást vagy a gondolkodást, nincs bizonyíték: tekintse kihívásnak." },
        { q: "Mi a különbség a tükörírástól?", a: "Ugyanannak a dolognak két oldala: tükörírásnál tükrözött betűkkel ír, mint Leonardo; itt egy ilyen szöveget olvas." },
        { q: "A visszafelé olvasás ugyanaz?", a: "Majdnem. A visszafelé olvasás általában azt jelenti, hogy a szavakat hátulról olvassuk; itt az egész szöveg tükrözött, tehát a betűk is megfordulnak." },
        { q: "Ingyenesek az olvasási játékok?", a: "A „Fejjel lefelé olvasás” ingyenes, ez a játék a Premium része." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-teszt ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-teszt",
    name: "Bourdon-teszt",
    blurb: "Bourdon áthúzásos tesztje játékként: keresse meg és számolja meg a táblázat összes célpontját.",
    page: {
      title: "Bourdon-teszt: figyelemteszt játék formájában",
      description:
        "A Bourdon-teszt figyelemjátékként: számoljon betűket, számjegyeket, dobókockapontokat vagy csillagképeket. Eredet, áthúzásos próba, tippek.",
      h1: "Bourdon-teszt: a klasszikus figyelemteszt játékként",
      cluster: "Bourdon-teszt · figyelemteszt · áthúzásos teszt",
      lead:
        "A Bourdon-teszt játék formájában: a Brainurában jelekkel teli táblázatot és egyetlen célpontot kap. Nézze végig figyelmesen a táblázatot, számolja meg a célpont minden előfordulását, és válassza ki a helyes számot, mielőtt lejár az idő.",
      howToPlay: [
        { title: "Nézze meg a célpontot", text: "A táblázat fölött megjelenik egy betű, egy számjegy, egy dobókockalap vagy egy csillagkép." },
        { title: "Keressen és számoljon", text: "Számolja meg a célpont minden előfordulását a táblázatban." },
        { title: "Válassza ki a számot", text: "Válassza ki a helyes összeget a válaszok közül." },
        { title: "Időben", text: "Válaszoljon, mielőtt lejár az idő. A magas szinteken a táblázatok sűrűbbek, a jelek hasonlóbbak." },
      ],
      sections: [
        {
          id: "modok",
          h2: "Négy mód",
          blocks: [
            {
              t: "table",
              head: ["Mód", "Mit számol", "Hol a nehézség"],
              rows: [
                ["**Betűk**", "A célbetűt", "Hasonló betűk, mint a b és a d"],
                ["**Számjegyek**", "A célszámjegyet", "Hasonló számjegyek, mint a 6 és a 9"],
                ["**Dobókocka**", "Egy dobókockalapot", "Az öt és a hat pont megkülönböztetése egy pillantással"],
                ["**Csillagképek**", "Egy csillagmintát", "Minták jelek helyett"],
              ],
            },
            shot("Bourdon-teszt", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "mi-ez",
          h2: "Mi a Bourdon-teszt",
          blocks: [
            {
              t: "p",
              text: "A feladat **Benjamin Bourdon** francia pszichológustól származik, aki a XIX. század végén leírt egy próbát, amelyben betűket kell áthúzni. Változatait, az **áthúzásos teszteket**, ma is használják a pszichológiában annak vizsgálatára, mennyire tartós és szelektív valakinek a figyelme: mennyire egyenletesen halad végig az anyagon anélkül, hogy célpontokat hagyna ki, vagy kétszer számolná őket. Magyarországon sokan az alkalmassági vizsgálatokról ismerik.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Játék, nem értékelés",
              text: "A pszichológusnál ez szigorú eljárással és normákkal használt mérőeszköz. Itt egy gyakorló játék felnőtteknek: figyelemtesztként az eredmény semmit nem jelent, figyelemzavart pedig csak szakember tud megítélni.",
            },
          ],
        },
        {
          id: "csalad",
          h2: "Áthúzásos teszt: egy feladatcsalád",
          blocks: [
            {
              t: "p",
              text: "Bourdon után sok hasonló feladat született. Mindegyiknek ugyanaz a felépítése: sok végignézendő anyag, kevés célpont hasonló jelek között, és telik az idő.",
            },
            {
              t: "table",
              head: ["Feladat", "Mit keres"],
              rows: [
                ["**Betűáthúzás**", "Egy vagy két betűt nyomtatott betűsorokban"],
                ["**d2-teszt**", "A két vonalkás d betűt, a más számú vonalkás d-k és p-k között"],
                ["**Ez a játék**", "Betűket, számjegyeket, dobókockalapokat vagy csillagképeket, áthúzás helyett megszámolva"],
              ],
              note: "A pszichológiában ezeket a feladatokat szigorú szabályok szerint végzik; a játékban csak gyakorlásra szolgálnak.",
            },
          ],
        },
        {
          id: "hiba-nelkul",
          h2: "Hogyan végezzen el egy figyelemtesztet hiba nélkül",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kövessen rögzített útvonalat", text: "Sorról sorra, mint olvasáskor. A táblázatban való ugrálás a kihagyások és a kétszeres számolás első oka." },
                { title: "Számoljon menet közben", text: "Vezesse a számlálást útközben, ahelyett hogy egy pillantással akarná látni az összeget." },
                { title: "Ellenőrizze a hasonló jeleket", text: "Egy gyors második pillantás kevesebbe kerül, mint egy rossz válasz." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Még egy klasszikus figyelemgyakorlat",
              text: "Stroop-teszt: a színt válassza, ne a szót, és mérje meg az interferencia hatását.",
              button: "Kipróbálom online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mit mér egy áthúzásos teszt?", a: "A tartós és szelektív figyelmet: azt a képességet, hogy sokáig és pontosan keressen egy célpontot zavaró jelek között. A játékváltozat gyakorlásra való, nem mérésre." },
        { q: "Ez ugyanaz a Bourdon-teszt, mint a pszichológusnál?", a: "Nem. A pszichológus standardizált változatot használ, pontos eljárással és normákkal. Ez a játék csak az ötletet kölcsönzi, és felnőtteknek szóló edzésnek készült." },
        { q: "Ingyenes a játék?", a: "Premium játék, a Premium előfizetés része." },
      ],
      updated: U,
    },
  },
];
