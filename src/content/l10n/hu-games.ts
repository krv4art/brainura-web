// Magyar játékoldalak (03.12.2026, ugyanaz a készlet, mint EN/RO). Magok — docs/growth/seo/pages/games/<key>.hu.md.
// A mechanika, mint az angol oldalakon (az alkalmazás kódjával egyeztetve). A játékok nevei, mint az alkalmazásban
// (lib/models/brain_training/exercise_names/hu.dart). Magázás; a magyarban nincs nyelvtani nem.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-03";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // A játék neve gyakran a fő kulcsszó: ne ismételje az alt/képaláírás szövegben, a rövid oldalakon spam lesz belőle.
  alt: "Képernyőkép a játékról a Brainura alkalmazásban",
  caption: "Így néz ki a játék a Brainura alkalmazásban.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять венгерский интерфейс (capture_web.py --lang hu).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium játék",
  text: "A Premium játékok a Premium előfizetés részei.",
};

/** A magyar tesztek címei (olvasási sebesség teszt magyarul nincs). */
export const T = {
  memory: "/kognitiv-tesztek/memoriateszt",
  reaction: "/kognitiv-tesztek/reakcioido-teszt",
  schulte: "/kognitiv-tesztek/schulte-tabla",
  stroop: "/kognitiv-tesztek/stroop-teszt",
};

export const HU_GAMES: LocalizedGame[] = [
  // ───────────────────────── 2048 (Számösszevonás) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-online",
    name: "Számösszevonás",
    blurb: "Tologassa a lapkákat, vonja össze az egyforma számokat, és jusson minél magasabbra.",
    page: {
      title: "2048 online: szabályok, stratégia és tippek",
      description:
        "Játsszon 2048 online: hogyan működik a játék, hogyan olvadnak össze a lapkák, és a nyerő sarokstratégia. „Számösszevonás” időkorlát és reklám nélkül.",
      h1: "2048 online: szabályok, stratégia, rekord",
      cluster: "2048 online · 2048 játék · 2048 stratégia",
      lead:
        "A 2048 online változatában egyszerre mozgatja az összes lapkát, az egyforma számok összeolvadnak, a cél pedig egy minél nagyobb lapka, mielőtt megtelik a tábla. A fő stratégia egyszerű: tartsa a legnagyobb lapkát egy sarokban.",
      howToPlay: [
        { title: "Tolja", text: "A nyilakkal egyszerre tolja az összes lapkát egy irányba." },
        { title: "Vonja össze", text: "Két egyforma lapka, ha összeütközik, egy dupla értékű lapka lesz: 2 + 2 = 4, 4 + 4 = 8, és így tovább." },
        { title: "Új lapka", text: "Minden lépés után egy új kis lapka jelenik meg egy szabad helyen." },
        { title: "Egyre feljebb", text: "A játék akkor ér véget, amikor egyetlen lépés sem változtat a táblán. Az eredmény a legnagyobb lapka." },
      ],
      sections: [
        {
          id: "pontok",
          h2: "A 2048 játék a Brainurában: pontok és csillagok",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "lapka a ★-hoz" },
                { value: "512", label: "lapka a ★★-hoz" },
                { value: "1024", label: "lapka a ★★★-hoz" },
              ],
            },
            {
              t: "p",
              text: "A Brainura 2048-ában nincsenek szintek: minden játék ugyanaz a fejtörő, a nehézség a táblában rejlik. **Nincs időkorlát és lépéskorlát sem**, így a „Számösszevonás” a Brainura nyugodt játéka. Azt jutalmazza, aki néhány lépéssel előre gondolkodik, nem a gyors reflexeket.",
            },
            shot("Számösszevonás", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategia",
          h2: "2048 stratégia: hogyan nyerhet",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Válasszon sarkot", text: "Ott tartsa a legnagyobb lapkát. Szinte minden jó játék egy sarok köré épül, a nagy számokkal az egyik szél mentén." },
                { title: "Két-három iránnyal játsszon", text: "Néha ki kell lépnie a sarokból: ilyenkor egy kis lapka foglalhatja el a nagy helyét." },
                { title: "Tartsa telve a szélét", text: "Ha a nagy lapkák sora mindig tele van, az oldalirányú lépések nem rontják el a rendet." },
                { title: "Vonja össze korán a kis lapkákat", text: "A szétszórt kettesek és négyesek gyorsan megtöltik a táblát, és véget vetnek a játéknak." },
              ],
            },
            {
              t: "compare",
              good: { title: "Tegye", items: ["Építsen csökkenő sort az egyik szél mentén", "Minden tolás előtt gondoljon egy lépéssel előre", "Takarítsa el korán a kis lapkákat"] },
              bad: { title: "Kerülje", items: ["A mozgást mind a négy irányba", "A nagy lapka kimozdítását a sarokból", "Hogy a kis lapkák felhalmozódjanak"] },
            },
          ],
        },
        {
          id: "pelda",
          h2: "Hogyan olvadnak össze a lapkák: egy lépés példája",
          blocks: [
            {
              t: "table",
              head: ["Lépés", "Sor a táblán", "Mi történik"],
              rows: [
                ["Kezdet", "2 · 2 · 4 · 8", "Négy lapka egy sorban"],
                ["Balra", "4 · 4 · 8 · —", "A két 2-es egy 4-es lesz, a többi elcsúszik"],
                ["Újra balra", "8 · 8 · — · —", "A két 4-es egy 8-as lesz"],
                ["Újra balra", "16 · — · — · —", "A két 8-asból 16 lesz"],
              ],
              note: "Egy lapka lépésenként legfeljebb egyszer olvad össze, ezért tart ez a lánc három lépésig.",
            },
          ],
        },
        {
          id: "tortenet",
          h2: "2048 online: honnan jön a játék",
          blocks: [
            {
              t: "p",
              text: "Az összeolvadó lapkás játékok 2014-ben lettek óriási sikerek, egy nyílt forráskódú webes játék nyomán, amelynek célja a 2048-as lapka volt, és amelyet régebbi telefonos játékok ihlettek. A szabályokat másodpercek alatt meg lehet tanulni, a tervezés viszont meglepően mélynek bizonyul.",
            },
          ],
        },
      ],
      faq: [
        { q: "A „Számösszevonás” ugyanaz, mint a 2048?", a: "A szabályok ugyanazok: tolja a lapkákat, vonja össze az egyforma számokat, és ne hagyja megtelni a táblát. A Brainurában a 256-os, 512-es és 1024-es lapkáért is jár csillag, nem csak a 2048-ért." },
        { q: "Van időkorlát?", a: "Nincs. Sem időkorlát, sem lépéskorlát: nyugodtan mérlegelhet minden lépést." },
        { q: "Hogyan lehet nyerni a 2048-ban, és mi a legjobb stratégia?", a: "Tartsa a legnagyobb lapkát egy sarokban, építsen e szél mentén csökkenő sort, és kerülje azokat a lépéseket, amelyek kimozdítják a nagy lapkát a sarokból." },
        { q: "Mit edz a 2048?", a: "A néhány lépéssel előre tervezést és a tábla követését. Mint minden fejtörőnél, a fejlődés főleg a játékban marad: arra, hogy a mindennapi képességeknek is használ, szinte nincs adat." },
        { q: "Ingyenes a játék?", a: "Igen, a „Számösszevonás” ingyenes a Brainurában, és nincs benne reklám. Ezen az oldalon pedig azonnal játszhat 2048 online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrammák (szókirakó) ─────────────────────────
  {
    key: "anagrams",
    slug: "szokirako",
    name: "Anagrammák",
    blurb: "Rakjon ki egy szót az összekevert betűkből, mielőtt lejár az idő.",
    page: {
      title: "Szókirakó online: szavak összekevert betűkből",
      description:
        "Szókirakó felnőtteknek: rakjon ki szavakat összekevert betűkből, amíg ketyeg az óra. Mi az anagramma, hogyan nehezednek a szintek, és trükkök a megfejtéshez.",
      h1: "Szókirakó: egy szó összekevert betűkből",
      cluster: "szókirakó · anagramma · betűkből szavak",
      lead:
        "A szókirakóban néhány összekevert betűt kap, és a bennük rejlő szót keresi, mielőtt lejár az idő. Egy kör rövid, de nehéz abbahagyni.",
      howToPlay: [
        { title: "Nézze meg", text: "Nézze meg az összekevert betűket, és keresse meg a szót, amelyet kiadnak." },
        { title: "Írja be", text: "Írja be a választ, és erősítse meg." },
        { title: "Segítség", text: "Az első 50 szinten kérhet segítséget." },
        { title: "Gyorsan", text: "Minden szónak saját órája van. Fejtsen meg minél többet." },
      ],
      sections: [
        {
          id: "szintek",
          h2: "Hogyan nehezedik a szókirakó",
          blocks: [
            {
              t: "table",
              head: ["Szint", "Szavak", "Mi változik"],
              rows: [
                ["1–10", "Egyszerű, gyakori szavak", "Nagyjából egy perc szavanként"],
                ["11–30", "Közepes", "Kevesebb idő"],
                ["31–40", "Nehéz", "Még kevesebb idő"],
                ["41–50", "Nehéz", "**Fölösleges betűk**, amelyek nem tartoznak a szóhoz"],
                ["51+", "Nehéz", "Fölösleges betűk, **segítség nélkül**, a csúcson 20 másodperc alatt"],
              ],
            },
            {
              t: "p",
              text: "A 41. szinttől nem kell minden látható betű, az 51.-től pedig nincs több segítség. Együtt egy laza szójátékból valódi szókincspróbát csinálnak, időnyomás alatt.",
            },
            shot("Anagrammák", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "gyorsabban",
          h2: "Betűkből szavak: hogyan találja meg gyorsabban",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Keressen toldalékokat", text: "A magyarban sok a jellegzetes végződés: -ság, -ség, -ás, -és, -ó, -ő. Tegye félre őket, és rövid tő marad." },
                { title: "Keressen igekötőket", text: "Meg-, el-, ki-, be-, fel-: ha megvan az igekötő, a szó többi része sokkal könnyebben kijön." },
                { title: "Keressen betűcsoportokat", text: "Az sz, cs, gy, ny vagy zs együtt marad. Próbálja őket a szó elején vagy végén." },
                { title: "Hangosan", text: "Az új sorrendben kimondott betűk gyorsabban felfedik a szót, mint a feszült nézés." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Egy megoldott példa",
              text: "**RÖKÜT** → keressen ismert részt: TÜK → marad Ö és R → próbálja: TÜK-Ö-R → **TÜKÖR**.",
            },
          ],
        },
        {
          id: "anagramma",
          h2: "Anagramma: miért örül neki az agy",
          blocks: [
            {
              t: "p",
              text: "Ha összekeveri a betűket, és szót rak ki belőlük, a szót szokatlan úton kell előkeresnie az emlékezetéből: nem a jelentéstől a szóig, hanem néhány betűtől a bennük rejlő szóig. Épp ez a keresés teszi olyan kielégítővé a megtalálás pillanatát.",
            },
            {
              t: "callout",
              kind: "note",
              text: "A rendszeres játék gyorsabbá teszi a betűcsoportok és a szavak keresését. Jó szokás, nem terápia: az agytorna-kutatások szerint a fejlődés főleg a gyakorolt feladatban marad.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mi az anagramma?", a: "Egy szó vagy mondat, amelyet egy másik szó betűinek átrendezésével kapunk, minden betűt egyszer felhasználva. A „kalap” és a „lapka” egymás anagrammái." },
        { q: "Van időkorlát?", a: "Igen. Minden szónak saját órája van: a könnyű szinteken nagyjából egy perc, a legmagasabbakon 20 másodperc alatt." },
        { q: "Ez anagrammakereső?", a: "Nem, ez játék: a szót Ön rakja ki. Azok az eszközök, amelyek Ön helyett raknak ki szavakat a betűkből, mások." },
        { q: "Azonnal játszhatok?", a: "Igen, ezen az oldalon van egy 60 másodperces változat, amelyben minél több szót rakhat ki." },
        { q: "Ingyenes a szókirakó?", a: "Igen, az „Anagrammák” a Brainura ingyenes játékainak egyike, reklám nélkül." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Kártyapárosító (párkereső játék) ─────────────────────────
  {
    key: "card-match",
    slug: "parkereso-jatek",
    name: "Kártyapárosító",
    blurb: "Fordítsa fel a kártyákat, és találja meg az összes párt.",
    page: {
      title: "Párkereső játék online: memória kártyajáték",
      description:
        "Párkereső játék online felnőtteknek: jegyezze meg a kártyákat, fordítson fel kettőt, és találja meg az összes párt. 4×4-estől 8×8-as tábláig, tippekkel.",
      h1: "Párkereső játék online felnőtteknek",
      cluster: "párkereső játék · memória kártyajáték · kártyapárosító",
      lead:
        "A „Kártyapárosító” a klasszikus párkereső játék felnőtteknek: néhány másodpercig felfordítva látja a kártyákat, aztán kettesével fordítja fel őket, és minél kevesebb hibával keresi meg az összes párt. Ezen az oldalon azonnal játszhat.",
      howToPlay: [
        { title: "Jegyezze meg", text: "A kör elején minden kártya rövid ideig felfordítva látszik. Jegyezzen meg minél többet." },
        { title: "Fordítson fel kettőt", text: "A kártyák lefordulnak. Koppintson kettőre, hogy felfordítsa őket." },
        { title: "Pár vagy nyom", text: "Ha egyformák, felfordítva maradnak. Ha nem, visszafordulnak, de már két újabb helyet ismer." },
        { title: "Ürítse ki a táblát", text: "Találja meg az összes párt minél kevesebb hibával: kevesebb tévedés, jobb eredmény." },
      ],
      sections: [
        {
          id: "szintek",
          h2: "Hogyan nőnek a szintek",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pár: a 4×4-es táblától a 8×8-asig" },
                { value: "3 s → 1 s", label: "a megjegyzésre, mielőtt a kártyák lefordulnak" },
                { value: "Ingyenes", label: "az alkalmazásban, reklám nélkül" },
              ],
            },
            {
              t: "table",
              head: ["Tábla", "Párok", "Mire van szüksége"],
              rows: [
                ["**4×4**, 1. szint", "8", "A kártyák könnyen megmaradnak."],
                ["Közepes táblák", "fokozatosan nőnek", "Néhány kártyát biztosan megjegyezni, nem mindet homályosan."],
                ["**8×8**, magas szintek", "32", "Módszer: soronként nézni, és minden látott kártyát megtartani."],
              ],
            },
            {
              t: "p",
              text: "A szint az eredményét követi: ha jól játszik, emelkedik; egy gyengébb napon kicsit csökken. A nagy táblákon ne fordítson fel találomra kártyát, ha már tud egy biztos párt.",
            },
            shot("Kártyapárosító", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tippek",
          h2: "Memória kártyajáték: hogyan jegyezzen meg több kártyát",
          blocks: [
            {
              t: "ul",
              items: [
                "**Keveset, de biztosan.** Az előnézet alatt jegyezzen meg egy sort vagy egy sarkot. Aki az egész táblát akarja átfogni, általában semmit sem jegyez meg biztosan.",
                "**Nevezze meg, amit lát.** A magában kimondott „macska, bal felső” jobban megmarad, mint a kép önmagában.",
                "**Előbb a szélek.** A sarkok és a szélek könnyebben megmaradnak, mint egy nagy tábla közepének négyzetei.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Az „ingyen pár” trükkje",
              text: "Nem tud egyetlen párt sem? Először egy **új**, még fel nem fordított kártyát fordítson fel. Ha illik egy megjegyzett kártyához, a pár az Öné.",
            },
          ],
        },
        {
          id: "mit-edz",
          h2: "Mit edz egy párkereső játék",
          blocks: [
            {
              t: "p",
              text: "A játék a **vizuális munkamemóriára** támaszkodik, arra a rövid távú tárolóra, amely azt őrzi, hogyan nézett ki valami, és hol volt. Minden tévedés hozzáad egy kártyát és egy helyet, amelyet meg kell tartania, amíg meg nem találja a párját.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "A memóriajátékok javítják a mindennapi memóriát.",
                  fact: "A gyakorlás biztosan növeli a pontszámot a játékban; arra, hogy a hatás átszivárog a mindennapi memóriába, szinte nincs bizonyíték.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Mekkora az emlékezeti terjedelme?",
              text: "Végezze el az ingyenes online memóriatesztet: számjegyek sorrendben és visszafelé, vagy egy sor a táblán.",
              button: "A teszthez",
            },
          ],
        },
      ],
      faq: [
        { q: "Hogyan kell játszani a párkereső játékot?", a: "Minden kártya lefelé fordítva fekszik. Minden körben kettőt fordít fel: ha egyformák, megkapja a párt; ha nem, visszafordítja őket, és megjegyzi, hol voltak. A játék akkor ér véget, amikor minden pár megvan." },
        { q: "Felnőtteknek is való?", a: "Igen: egyszerű és kellemes módja annak, hogy próbára tegye a rövid távú vizuális memóriáját, a nagy táblák pedig a tapasztalt játékosokat is próbára teszik. A játékban várjon fejlődést; a jobb mindennapi memóriáról szóló ígéreteket a kutatások nem igazolják." },
        { q: "Hány kártya van a játékban?", a: "A Brainurában a játék 16 kártyával (8 párral) indul, a legmagasabb szinteken pedig 64 (32 pár) van." },
        { q: "Ingyenes a játék?", a: "Igen. A „Kártyapárosító” a Brainura 13 ingyenes játékának egyike, reklám nélkül. Ezen az oldalon online is azonnal játszhatja." },
        { q: "Mi a legjobb stratégia?", a: "Az előnézet alatt jegyezzen meg jól néhány helyet, találgatás előtt fordítson fel új kártyákat, és egy ismert párt azonnal vegyen fel. A nagy táblákon a módszer legyőzi a szerencsét." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-szabalyai",
    name: "Sudoku",
    blurb: "Klasszikus 9×9-es, átlós és páros-páratlan sudoku, reklám nélkül.",
    page: {
      title: "Sudoku szabályai: a sudoku megoldása 3 technikával",
      description:
        "A sudoku szabályai, a három leghasznosabb technika a megoldáshoz és a szintek. Reklámmentes sudoku a Brainurában: klasszikus, átlós és páros-páratlan.",
      h1: "A sudoku szabályai és három technika, ami számít",
      cluster: "sudoku szabályai · sudoku megoldása · átlós sudoku",
      lead:
        "A sudoku szabályai egyszerűek: töltsön ki minden sort, minden oszlopot és minden 3×3-as négyzetet 1-től 9-ig a számjegyekkel, ismétlés nélkül. Kezdje azokkal a mezőkkel, ahová csak egy számjegy fér, aztán keresse azokat a számjegyeket, amelyeknek csak egy helyük maradt a négyzetükben: így oldható meg a legtöbb feladvány.",
      howToPlay: [
        { title: "Töltse ki a rácsot", text: "Minden sorban, oszlopban és 3×3-as négyzetben ott vannak a számjegyek 1-től 9-ig." },
        { title: "Ismétlés nélkül", text: "Egy számjegy nem szerepelhet kétszer ugyanabban a sorban, oszlopban vagy négyzetben." },
        { title: "Ahogy Önnek tetszik", text: "Előbb a mező, aztán a számjegy, vagy előbb a számjegy, aztán a mezők. A számpanel közvetlenül a rács alatt van." },
        { title: "Jegyzetek és visszavonás", text: "Jegyezze fel a jelölteket, és vonjon vissza bármely lépést. Egy hibás számjegy eltűnik a rácsból." },
      ],
      sections: [
        {
          id: "megoldas",
          h2: "A sudoku megoldása: három technika, amit érdemes ismerni",
          blocks: [
            {
              t: "table",
              head: ["Technika", "Hogyan működik"],
              rows: [
                ["**Rejtett egyes**", "Nézzen egyszerre egy számjegyet. Ha a 7-es egy négyzetben csak egyetlen mezőre kerülhet, ott a helye, akkor is, ha abban a mezőben más jelöltek is vannak."],
                ["**Nyilvánvaló egyes**", "Ha egy mezőben csak egy lehetséges számjegy maradt, írja be."],
                ["**Pár**", "Két mező egy sorban, ahová csak ugyanaz a két számjegy fér: húzza ki ezeket a számjegyeket a sor többi mezőjéből."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tippek a változatokhoz",
              text: "Az átlós sudokuban az átlók két további „sor”: ugyanígy ellenőrizze őket. A páros-páratlan sudokuban a „páros” vagy „páratlan” jel már az elején megfelezi egy mező jelöltjeit.",
            },
          ],
        },
        {
          id: "valtozatok",
          h2: "A sudoku szabályai változatokban: a könnyűtől az átlósig",
          blocks: [
            {
              t: "table",
              head: ["Szint", "Feladvány", "Mi változik"],
              rows: [
                ["1–10", "Klasszikus", "46 megadott számjegy, időkorlát nélkül: elég figyelmesen nézni"],
                ["11–30", "Klasszikus", "Kevesebb megadott számjegy, megjelenik az időkorlát"],
                ["31–50", "**Átlós sudoku**", "A két főátló is tartalmazza a számjegyeket 1-től 9-ig"],
                ["51-től", "**Páros-páratlan sudoku**", "Minden üres mező párosnak vagy páratlannak van jelölve"],
                ["A legmagasabb", "Vegyes", "Váltakozó módok, alig több mint húsz megadott számjeggyel"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklám, egyáltalán" },
                { value: "1", label: "megoldás feladványonként, logikával megtalálva" },
                { value: "Ingyenes", label: "a 13 ingyenes játék egyike" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "miert",
          h2: "Mit ad a napi sudoku",
          blocks: [
            {
              t: "p",
              text: "A sudoku nem számolást kér, csak logikát: minden beírt számjegy egy kis következtetés. Nyugodt és magával ragadó módja annak, hogy néhány percre koncentráljon. Mint minden fejtörőnél, a nyereség főleg magában a sudokuban van; az átvitel más képességekre nem bizonyított. Ha pedig reklámmentes, jegyzetelős sudoku alkalmazást keres, a Brainurában van ilyen.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mik a sudoku szabályai?", a: "A 9×9-es rács kilenc 3×3-as négyzetre oszlik. Minden sorban, oszlopban és négyzetben minden számjegynek 1-től 9-ig pontosan egyszer kell szerepelnie." },
        { q: "Hogyan lehet gyorsan megoldani egy sudokut?", a: "Először töltse ki az összes mezőt, ahol csak egy jelölt van, aztán keresse a rejtett egyeseket, számjegyről számjegyre. A jegyzetek megkímélik a jelöltek fejben tartásától, a visszavonás gomb pedig elveszi a hibáktól való félelmet." },
        { q: "Van reklámmentes sudoku alkalmazás?", a: "A Brainurában nincs reklám. A sudoku ingyenes, mint további 12 játék; a Premium nyitja meg a 26 játék többi részét." },
        { q: "Mi az átlós sudoku?", a: "Olyan változat, amelyben a sorok, oszlopok és négyzetek mellett a két főátló is pontosan egyszer tartalmaz minden számjegyet 1-től 9-ig." },
        { q: "Minden sudokunak egy megoldása van?", a: "Igen, minden feladványnak pontosan egy megoldása van, és ez logikával megtalálható." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Számkereszt (matematikai fejtörők) ─────────────────────────
  {
    key: "math-cross",
    slug: "matematikai-fejtorok",
    name: "Számkereszt",
    blurb: "Helyezze el a számokat úgy, hogy minden művelet helyes legyen, sorban és oszlopban is.",
    page: {
      title: "Matematikai fejtörők: számkereszt szabályai és tippek",
      description:
        "Matematikai fejtörők felnőtteknek: helyezze el a tartalék számait úgy, hogy minden művelet helyes legyen. Szabályok, műveleti sorrend, tippek és szintek.",
      h1: "Matematikai fejtörők: a számkereszt",
      cluster: "matematikai fejtörők · matematikai keresztrejtvény · számkereszt",
      lead:
        "A „Számkereszt” keresztrejtvény formájú matematikai fejtörő: minden sor és minden oszlop egy művelet, a tartalékban lévő számokat pedig úgy kell az üres mezőkbe tenni, hogy minden egyenlőség helyes legyen. A tartalék minden számát pontosan egyszer használja fel.",
      howToPlay: [
        { title: "Nézze meg a rácsot", text: "Minden sor és minden oszlop egy művelet." },
        { title: "Tegyen be egy számot", text: "Koppintson egy számra a tartalékban, aztán egy üres mezőre." },
        { title: "Minden szám egyszer", text: "Koppintson egy elhelyezett számra, hogy kivegye. Egy hibás szám visszakerül a tartalékba." },
        { title: "Balról jobbra", text: "A műveleteket balról jobbra és fentről lefelé kell olvasni, a szorzás elsőbbsége nélkül." },
      ],
      sections: [
        {
          id: "pelda",
          h2: "Matematikai keresztrejtvény: egy megoldott példa lépésről lépésre",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sor: □ + 4 = 9", text: "Csak egy szám hiányzik, és rögtön látszik: 9 − 4 = **5**." },
                { title: "Oszlop: 5 × □ = 15", text: "A metszéspontban már 5 áll, tehát az üres mezőbe **3** kerül." },
                { title: "Nézze meg a tartalékot", text: "Ha a tartalékban csak egy 3-as van, a mező kész, és léphet a többi számra." },
              ],
            },
            { t: "p", text: "A weboldalon a rejtvény nem játszható: a játék a Brainura alkalmazásban van, itt a szabályokat és a megoldási tippeket találja." },
          ],
        },
        {
          id: "mit-edz",
          h2: "Matematikai fejtörők felnőtteknek: mit edzenek",
          blocks: [
            {
              t: "p",
              text: "Kevés számolás, sok illesztés: minden számnak egyszerre két műveletben kell helyesnek lennie, a sorban és az oszlopban. Folyton vált a számolás és az ellenőrzés között, és fejben tartja, mely számok fogytak el a tartalékból. Az iskolai matekfeladatokkal szemben ez felnőtteknek szóló logika.",
            },
            {
              t: "compare",
              good: { title: "Mitől izgalmas", items: ["Nem csak számol, hanem kiválasztja a megfelelő számot", "A műveletek metszéspontjai nyomok", "A hibák azonnal látszanak: a szám visszakerül"] },
              bad: { title: "Mire ne számítson", items: ["Írásbeli számolásra, mint az iskolában", "A találgatás nem segít: a tartalék véges", "Könnyű győzelmekre a magas szinteken"] },
            },
          ],
        },
        {
          id: "sorrend",
          h2: "A szabály, ami meglep",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Műveleti sorrend nélkül",
              text: "Minden műveletet szigorúan abban a sorrendben végez, ahogy le van írva: **3 + 4 × 2 = 14**, mert 3 + 4 = 7, aztán 7 × 2 = 14.",
            },
            shot("Számkereszt", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "szintek",
          h2: "Hogyan nőnek a szintek",
          blocks: [
            {
              t: "table",
              head: ["Szint", "Műveletek"],
              rows: [
                ["1–4", "Összeadás"],
                ["5–12", "+ kivonás"],
                ["13–24", "+ szorzás"],
                ["25-től", "+ osztás"],
              ],
            },
            { t: "p", text: "A rácsok **7-ről 14 műveletre** nőnek: több üres mező, nagyobb számok és hosszabb számolási láncok." },
          ],
        },
        {
          id: "megoldas",
          h2: "Számkereszt: hogyan oldja meg",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kezdje egyetlen üres mezővel", text: "Egy műveletben, ahol csak egy szám hiányzik, a mező közvetlenül kiszámolható." },
                { title: "Használja a tartalékot", text: "Minden szám egyszer szerepel. Ha egy mezőbe csak egy szám illik a tartalékból, tegye be: így kiesik a többi mező számára." },
                { title: "A metszéspontok a kulcs", text: "Egy szám két művelet metszéspontjában a sorban és az oszlopban is helyes kell legyen." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Milyen matematikai fejtörő a „Számkereszt”?", a: "Olyan rács, amelyben szavak helyett a sorok és oszlopok műveleteket alkotnak. A hiányzó számokat úgy helyezi el, hogy minden egyenlőség helyes legyen." },
        { q: "Hogyan oldhatók meg az ilyen matematikai fejtörők?", a: "Kezdje azokkal a műveletekkel, ahol csak egy szám hiányzik, aztán vesse össze a tartalékkal: minden szám egyszer használható. Két művelet metszéspontja segít kizárni a hibás jelölteket." },
        { q: "Miért 14 itt a 3 + 4 × 2?", a: "A rácsban minden művelet szigorúan balról jobbra halad, elsőbbség nélkül: először 3 + 4 = 7, aztán 7 × 2 = 14." },
        { q: "Ingyenes a „Számkereszt”?", a: "Premium játék, a Premium előfizetés része." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Szócsoportok (szóasszociációs játék) ─────────────────────────
  {
    key: "word-groups",
    slug: "szoasszociacios-jatek",
    name: "Szócsoportok",
    blurb: "Ossza rejtett csoportokba a táblán lévő szavakat.",
    page: {
      title: "Szóasszociációs játék: rejtett szócsoportok",
      description:
        "A „Szócsoportok” a Brainurában: ossza rejtett csoportokba a szavakat. A csapdaszavak két csoportba is illenek. Szabályok és tippek a tábla megoldásához.",
      h1: "Szóasszociációs játék: találja meg a rejtett csoportokat",
      cluster: "szóasszociációs játék · szójáték · szócsoportok",
      lead:
        "Ebben a szóasszociációs játékban (asszociációs játék szavakkal) a tábla minden szava pontosan egy rejtett csoporthoz tartozik, az Ön feladata pedig, hogy mindet megtalálja. A csapda: egyes szavak egyszerre két csoportba is illeni látszanak.",
      howToPlay: [
        { title: "Nézze meg a táblát", text: "Minden szó egy rejtett csoporthoz tartozik." },
        { title: "Válasszon csoportot", text: "Koppintson egy csoport szavaira. A csoport rögzül, amikor az utolsó szót is kiválasztja." },
        { title: "Tévedés?", text: "A hibás választás pirosan villan, és törlődik." },
        { title: "Magas szintek", text: "Később csoport nélküli fölösleges szavak, egymáshoz közeli kategóriák és időkorlát is jön." },
      ],
      sections: [
        {
          id: "nehezseg",
          h2: "Honnan jön a nehézség: csapdák és közeli kategóriák",
          blocks: [
            { t: "p", text: "A „Szócsoportokban” a nehézség nem a szavak számával nő, hanem a **csapdákkal**:" },
            {
              t: "ul",
              items: [
                "**Kétjelentésű szavak**, amelyek hihetően illenek két kategóriába ugyanazon a táblán.",
                "**Közeli kategóriák**, amelyek jelentése majdnem fedi egymást.",
                "**Fölösleges szavak**, amelyek egyik csoporthoz sem tartoznak.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "A nyilvánvaló csoport gyakran csapda",
              text: "Először olyan csoportot keressen, amelyben nincs kétes szó, a csábítókat pedig hagyja a végére.",
            },
            shot("Szócsoportok", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "peldak",
          h2: "Szójáték: csapdák példákkal",
          blocks: [
            {
              t: "table",
              head: ["Szó", "Melyik csoportokba illhet"],
              rows: [
                ["**VÁR**", "Épületek vagy igék (várni valakire)"],
                ["**NYÚL**", "Állatok vagy igék (nyúlni valamiért)"],
                ["**TOLL**", "Írószerek vagy a madár részei"],
                ["**KÖRTE**", "Gyümölcsök vagy lámpa részei (villanykörte)"],
              ],
              note: "Példaszavak, nem egy valódi tábla része: azt mutatják, hogyan lesz a kettős jelentésből csapda.",
            },
          ],
        },
        {
          id: "megoldas",
          h2: "Szóasszociációs játék: hogyan oldjon meg egy táblát",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Keresse meg az egyértelmű szavakat", text: "Egy egyjelentésű szó biztosan elárulja a kategóriáját." },
                { title: "Keresse a kettős jelentést", text: "Azok a szavak a csapdák, amelyek főnevek és igék is lehetnek, vagy két témához illenek." },
                { title: "Számoljon", text: "Ha egy csoport egy szóval túl nagynak tűnik, az egyik szó egy másik csoporthoz tartozik." },
                { title: "A legnehezebbet a végére", text: "Ha a többi a helyén van, gyakran magától megoldódik." },
              ],
            },
          ],
        },
        {
          id: "nyelvek",
          h2: "Minden nyelvnek saját játék",
          blocks: [
            {
              t: "p",
              text: "A szóbankok nem fordítások. Minden nyelvnek saját, kifejezetten neki írt szavai és kategóriái vannak, mert egy jó csapda csak egy nyelven belül működik: a szójátékok és a kettős jelentések ritkán élik túl a fordítást. A magyar bank többjelentésű magyar szavakból épül.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mi az a szóasszociációs játék?", a: "Olyan játék, amelyben a szavakat a jelentésük köti össze: egy kategória, egy téma vagy egy közös vonás. A „Szócsoportokban” a tábla szavait azokba a csoportokba osztja, amelyekhez tartoznak." },
        { q: "Miért illik egy szó két csoportba?", a: "Szándékosan. A két kategóriához tartozónak látszó szavak a nehézség fő forrásai. De csak egy felosztás teszi minden szót a helyes csoportba." },
        { q: "Ingyenesek a „Szócsoportok”?", a: "Igen, a „Szócsoportok” ingyenes a Brainurában, és nincs benne reklám." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gyorsszámolás (fejszámolás) ─────────────────────────
  {
    key: "quick-math",
    slug: "fejszamolas",
    name: "Gyorsszámolás",
    blurb: "Fejszámolás az órával versenyt: az egyszerű összeadástól a többlépéses műveletekig.",
    page: {
      title: "Fejszámolás felnőtteknek: gyakorlás az órával versenyt",
      description:
        "Fejszámolás felnőtteknek: műveletek az órával versenyt, az összeadástól az osztásig. Szintek és trükkök, hogy gyorsabban számoljon fejben.",
      h1: "Fejszámolás: a „Gyorsszámolás” edzés",
      cluster: "fejszámolás · fejszámolás gyakorlása · gyorsszámolás",
      lead:
        "A fejszámolás a „Gyorsszámolás” játékban így néz ki: kap egy műveletet, néhány választható választ és egy órát. Válassza ki minél gyorsabban a helyes választ: a gyorsaság bónuszpontot hoz.",
      howToPlay: [
        { title: "Olvassa el", text: "A művelet a képernyő tetején jelenik meg." },
        { title: "Válasszon", text: "Koppintson a helyes válaszra a felkínáltak közül." },
        { title: "Ne időzzön", text: "A gyorsaság minden helyes válasznál bónuszpontot hoz." },
        { title: "Mérleg", text: "A kör végén látja a pontosságot és a pontokat." },
      ],
      sections: [
        {
          id: "szintek",
          h2: "Gyorsszámolás: hogyan nőnek a szintek",
          blocks: [
            {
              t: "table",
              head: ["Szint", "Műveletek", "Választható válaszok"],
              rows: [
                ["1–10", "Összeadás, kis számok", "3–4"],
                ["11–30", "+ kivonás", "a szinttel egyre több"],
                ["31–40", "+ szorzás", "a szinttel egyre több"],
                ["41+", "+ osztás; a csúcson 200-ig terjedő számok", "legfeljebb 6"],
              ],
            },
            {
              t: "p",
              text: "Hat válasznál a becslés már nem elég. A szint az eredményeit követi, így az edzés ott tartja, ahol koncentrálnia kell, de még nyerhet.",
            },
            shot("Gyorsszámolás", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trukkok",
          h2: "Fejszámolás gyakorlása: trükkök",
          blocks: [
            {
              t: "table",
              head: ["Trükk", "Példa"],
              rows: [
                ["**Kerekítsen és javítson**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Bontsa fel a számot**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Előbb becsüljön**", "Feleletválasztósnál egy durva becslés gyakran azonnal kizárja a válaszok többségét"],
                ["**Tanuljon kapaszkodókat**", "A négyzetszámok 15-ig, valamint a 25 és a 12 többszörösei sok számolást azonnalivá tesznek"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Előbb a pontosság, aztán a gyorsaság. Egy gyors, de rossz válasz többe kerül, mint egy helyes, kicsit lassabb.",
            },
          ],
        },
        {
          id: "miert",
          h2: "Miért gyakorolja felnőttként",
          blocks: [
            {
              t: "p",
              text: "A fejszámolás olyan készség, mint bármely más: a rövid, rendszeres gyakorlás gyorsabbá és könnyebbé teszi. Jól jön, amikor az étteremben elosztja a számlát, árakat hasonlít össze, vagy egy számot ellenőriz a munkában. A játékok csak megkönnyítik, hogy kitartson mellette.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Tekintsen az edzésre egy hasznos készség gyakorlásaként, ne „agyserkentőként”: az agytorna-kutatások a legvilágosabb fejlődést épp a gyakorolt feladatban találják. Az iskolai számolási feladatok külön kategória; ez a játék felnőtteknek szól.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "És milyen gyorsak a reflexei?",
              text: "Végezze el az ingyenes reakcióidő-tesztet: kattintson, amint a mező zöldre vált.",
              button: "A teszthez",
            },
          ],
        },
      ],
      faq: [
        { q: "Milyen fejszámolás-edzés való felnőtteknek?", a: "Olyan, amely igazodik a szintjéhez, és egy kis időnyomást is ad. A Brainura „Gyorsszámolás” játéka mindkettőt teszi, a „Számkereszt” pedig egy fejtörőt ad hozzá, amelyben minden számnak két műveletben kell helyesnek lennie." },
        { q: "Milyen műveletek vannak benne?", a: "Először összeadás, aztán kivonás (a 11. szinttől), szorzás (a 31.-től) és osztás (a 41.-től)." },
        { q: "Hogyan tanulhatok meg gyorsan fejben számolni?", a: "Rövid napi gyakorlással és néhány trükkel: kerekítsen és javítson, bontsa fel a számokat, és ismerjen kapaszkodókat, például a négyzetszámokat 15-ig. Előbb a pontosságra törekedjen, a gyorsaság utána jön." },
        { q: "Ingyenes a „Gyorsszámolás”?", a: "Igen, a Brainura ingyenes játékainak egyike, reklám nélkül." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
