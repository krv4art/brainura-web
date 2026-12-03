// Magyar tesztoldalak (hu.brainura.app, 03.12.2026, a tulajdonos döntése: ugyanaz a készlet, mint en/…/ro).
// Olvasási sebesség teszt nincs: a magyarra nincs IReST-norma (Trauzettel-Klosinski & Dietz 2012), saját normát nem találunk ki.
// Magok — docs/growth/seo/pages/tests/<key>.hu.md, állapot — STATUS_hu.md (az alkalmazás repója).
// Keresési volumenek: Google Keyword Planner, Magyarország, 01.12.2026 (semantics_hu.md).
// Tények és források, mint az EN-ben. Magázás (mint az alkalmazásban), „…” idézőjelek.

import type { TestPageContent } from "./index";

const U = "2026-12-03";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const HU_TESTS: TestPageContent[] = [
  // ───────────────────────── Memóriateszt ─────────────────────────
  {
    key: "memory-test",
    slug: "memoriateszt",
    name: "Memóriateszt",
    blurb: "Ismételjen számjegyeket sorrendben, visszafelé vagy egy négyzetsort. Ismerje meg az emlékezeti terjedelmét.",
    title: "Ingyenes online memóriateszt: rövid távú memória",
    description:
      "Ingyenes online memóriateszt: jegyezzen meg számjegyeket sorrendben, visszafelé vagy négyzeteket egy táblán, és ismerje meg a rövid távú memóriája terjedelmét.",
    h1: "Online memóriateszt",
    lead:
      "Hány számjegyet tud megjegyezni? Ez a memóriateszt megmutat egy sort, Ön megismétli, a következő pedig hosszabb lesz. Választhat számjegyeket sorrendben, számjegyeket visszafelé (a munkamemória próbája) vagy négyzetsort egy táblán.",
    sections: [
      {
        id: "mit-mer",
        h2: "Mit mér ez a memóriateszt",
        blocks: [
          {
            t: "p",
            text: "A teszt az **emlékezeti terjedelmet** (angolul span) méri: azt a leghosszabb sort, amelyet hiba nélkül megismétel közvetlenül a megtekintése után. A terjedelemfeladatok a pszichológia legrégebbi feladatai közé tartoznak: a számismétlés sok standardizált kognitív teszt része, a táblás változat pedig a Corsi-kockateszt ötletét követi.",
          },
          {
            t: "table",
            head: ["Mód", "Mit vizsgál", "Szokásos terjedelem felnőtteknél"],
            rows: [
              ["**Számjegyek**", "Rövid távú memória: számjegyek megtartása és megismétlése", "kb. 6–8 számjegy"],
              ["**Számjegyek visszafelé**", "Munkamemória: megtartás és megfordítás", "kb. 4–6 számjegy"],
              ["**Négyzetsor**", "Vizuális memória a helyekre és a sorrendjükre", "kb. 5–7 négyzet"],
            ],
          },
        ],
      },
      {
        id: "menete",
        h2: "Hogyan zajlik a teszt",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Válasszon módot", text: "Számjegyek, számjegyek visszafelé vagy tábla, majd nyomja meg az „Indítás” gombot." },
              { title: "Figyeljen", text: "A számjegyek egyenként jelennek meg; a táblán a négyzetek sorban felvillannak." },
              { title: "Ismételje meg", text: "Írja be a számjegyeket (visszafelé módban hátulról kezdve), vagy koppintson a négyzetekre ugyanabban a sorrendben." },
              { title: "Hosszabb sor", text: "Minden helyes válasz után eggyel hosszabb a sor. Hibázott? Ugyanazzal a hosszal kap egy második próbát." },
              { title: "Az Ön terjedelme", text: "Két egymást követő hiba véget vet a tesztnek. Az eredmény a leghosszabb hibátlanul megismételt sor." },
            ],
          },
        ],
      },
      {
        id: "eredmeny",
        h2: "Mit jelent az eredmény",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Miller klasszikus becslése a sorrendben ismételt számjegyekre" },
              { value: "3–5", label: "egység egyszerre, újabb kutatások szerint" },
              { value: "5–6", label: "kocka a Corsi-tesztben egészséges felnőtteknél" },
            ],
          },
          {
            t: "p",
            text: "Évtizedekig George Miller „hét plusz-mínusz kettő” szabálya volt a mérce, és a legtöbb felnőtt valóban 6–8 számjegyet ismétel meg sorrendben. A későbbi kutatások szerint a valódi határ közelebb van a **3–5 egységhez**: azért jutunk el hétig, mert fejben ismételjük és csoportosítjuk a számokat. Egy „06 30 123 4567” típusú telefonszámot is csoportokban jegyzünk meg.",
          },
          {
            t: "p",
            text: "A visszafelé mért terjedelem általában egy-három elemmel rövidebb: a megfordítás elviszi a kapacitás egy részét. A táblán mért vizuális terjedelem valamivel kisebb, mint a számjegyeké.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Egy online memóriateszt eredményei jobban szórnak, mint a laborban mértek: számít a zavaró környezet, a képernyő mérete és a gépelés módja. A saját tendenciái a leghasznosabbak, például az, hogy reggel vagy egy jó alvás után jobban megy-e.",
          },
        ],
      },
      {
        id: "rovid-tavu",
        h2: "Rövid távú memória teszt: hogyan jegyezzen meg hosszú sorokat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Csoportosítson", text: "Vonja össze a számjegyeket kettesével vagy hármasával, ahogy megjelennek. Hat számjegyből így három kétjegyű szám lesz, mint egy telefonszámban." },
              { title: "Ismételje fejben", text: "A ritmikus belső ismétlés frissen tartja a sort, amíg válaszol." },
              { title: "A táblán formát lásson", text: "Az egyes négyzetek helyett az általuk rajzolt utat kövesse: egyenes, cikcakk, sarok." },
              { title: "Visszafelé: fordítson azonnal", text: "Minden új számjegyet a meglévők elé tegyen: a végére kész a fordított sorrend." },
            ],
          },
          {
            t: "p",
            text: "A rövid távú memória és a [munkamemória](/cikkek/munkamemoria) közti különbséget külön cikkben magyarázzuk el.",
          },
        ],
      },
      {
        id: "edzes",
        h2: "Edzhető az emlékezeti terjedelem?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "számjegy: egy egyetemista terjedelme több mint 200 óra gyakorlás után" },
              { value: "≈ 6", label: "betű: a betűkre mért terjedelme nem változott" },
            ],
          },
          {
            t: "p",
            text: "Egy híres vizsgálatban egy egyetemista a számcsoportokat jól ismert futóidőkké alakította. A számjegyekre mért terjedelme látványosan nőtt, a betűkre mért ugyanannyi maradt. Az agytorna-kutatások ugyanezt mutatják: a fejlődés valódi, **de főleg arra vonatkozik, amit gyakorol**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Létezik teszt a fotografikus memóriára.",
                fact: "Felnőtteknél valódi fotografikus memóriára szinte nincs meggyőző adat. A kivételes memóriájú emberek szinte mindig begyakorolt technikákat használnak.",
              },
            ],
          },
          {
            t: "p",
            text: "A figyelemhez kipróbálhatja a [Schulte-táblát](/kognitiv-tesztek/schulte-tabla); hogy mennyire bírja a zavaró ingereket, azt a [Stroop-teszt](/kognitiv-tesztek/stroop-teszt) mutatja meg. Hogy mi segít valóban a memóriának, azt a [memória javításáról](/cikkek/memoria-javitasa) szóló cikkben olvashatja.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mi számít jó eredménynek egy memóriateszten?",
        a: "A legtöbb felnőtt 6–8 számjegyet ismétel meg sorrendben és 4–6-ot visszafelé. A táblán általában 5–7 négyzetet. Az eredmény függ az alvástól, a stressztől és a figyelemtől: végezze el többször, és a szokásos szintjét figyelje, ne egyetlen próbát.",
      },
      {
        q: "Mi a különbség a rövid távú memória és a munkamemória között?",
        a: "A rövid távú memória néhány másodpercig tart meg egy információt, például egy épp hallott telefonszámot. A munkamemória azt is lehetővé teszi, hogy dolgozzon vele: megfordítsa, összekapcsolja, számoljon vele. A sorrendben ismételt számjegyek a rövid távú, a visszafelé ismételtek a munkamemóriát próbálják.",
      },
      {
        q: "Ez demencia- vagy Alzheimer-teszt?",
        a: "Nem. Ez egy rövid gyakorlat kíváncsiságból és edzésnek, nem orvosi teszt, és egy gyengébb napi eredmény szinte semmit nem jelent. Ha aggasztja a saját vagy egy közeli hozzátartozója memóriájának változása, beszéljen a háziorvossal: erre validált eszközök vannak.",
      },
      {
        q: "Van teszt a fotografikus memóriára?",
        a: "Gyakorlatilag nincs: felnőtteknél valódi fotografikus memóriára szinte nincs bizonyíték. Nagyon élénk képi emlékezetet (eidetikus memóriát) kevés gyereknél írtak le, felnőtteknél gyakorlatilag nem fordul elő. A kivételes memóriájú emberek begyakorolt technikákra támaszkodnak, nem egy „kamerára a fejükben”.",
      },
      {
        q: "Növelhető az emlékezeti terjedelem?",
        a: "Gyakorlással és stratégiával igen, de főleg a gyakorolt anyagra. Egy híres vizsgálatban egy egyetemista több mint 200 óra alatt kb. 7-ről 80-ra növelte a számjegyekre mért terjedelmét, mert ismert futóidőkké csoportosította őket, a betűkre mért memóriája viszont a szokásos 6 maradt.",
      },
      {
        q: "Miért könnyebb a számjegyeket megjegyezni, mint a táblát?",
        a: "A számjegyeket könnyű fejben ismételgetni. A pontokat egy táblán nehéz szavakba önteni, ezért inkább a téri-vizuális memóriára támaszkodnak. Sokan az egyikben egyértelműen jobbak.",
      },
    ],
    sources: [
      {
        text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
        url: "https://doi.org/10.1037/h0043158",
      },
      {
        text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
        url: "https://doi.org/10.1017/S0140525X01003922",
      },
      {
        text: "Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). The Corsi Block-Tapping Task: Standardization and normative data. Applied Neuropsychology, 7(4), 252–258.",
        url: "https://doi.org/10.1207/S15324826AN0704_8",
      },
      {
        text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science, 208(4448), 1181–1182.",
        url: "https://doi.org/10.1126/science.7375930",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Edzze a memóriáját napi néhány percben",
      body: "A Brainurában olyan memóriajátékokat talál, mint a „Kártyapárosító” és a „Memóriamátrix”, amelyek Önnel együtt nehezednek, és további 24 rövid játékot a figyelemhez, a gyorsasághoz és a logikához. Reklám nélkül.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop-teszt ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-teszt",
    name: "Stroop-teszt",
    blurb: "A tinta színét válassza, ne a szót. Mérje meg a Stroop-hatást.",
    title: "Online Stroop-teszt: mérje meg a Stroop-hatást",
    description:
      "Végezze el online a Stroop-tesztet: a tinta színét válassza, ne a szót. A Stroop-hatás ezredmásodpercben, és miért áll útban az olvasás.",
    h1: "Online Stroop-teszt",
    lead:
      "Egy szín neve színes tintával jelenik meg. Kattintson a **tinta színére**, ne arra, amit olvas. Egyszerűnek tűnik, amíg a szó és a szín nem mond ellent egymásnak.",
    sections: [
      {
        id: "hogyan-mukodik",
        h2: "Hogyan működik a Stroop-teszt: szavak és színek",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "szó, egymás után" },
              { value: "4", label: "szín: piros, zöld, kék, sárga" },
              { value: "½", label: "a szavaknak egyezik a színével" },
            ],
          },
          {
            t: "p",
            text: "A szavak felénél a jelentés és a szín egyezik (**egyező**), a másik felénél nem (**eltérő**). Kattintson a tinta színének megfelelő gombra, vagy nyomja meg a P, Z, K vagy S billentyűt.",
          },
          {
            t: "table",
            caption: "Az Ön eredménye",
            head: ["Érték", "Mit jelent"],
            rows: [
              ["Egyező", "Az átlagidő az egyező szavaknál"],
              ["Eltérő", "Az átlagidő az eltérő szavaknál"],
              ["**Stroop-hatás**", "A különbség: az interferencia ára"],
              ["Pontosság", "A helyes válaszok aránya; az időkbe csak a helyesek számítanak"],
            ],
          },
        ],
      },
      {
        id: "pelda",
        h2: "Hogyan olvassa az eredményt: egy példa",
        blocks: [
          {
            t: "table",
            caption: "Példa (kitalált számok)",
            head: ["Érték", "Szám", "Mit jelent"],
            rows: [
              ["Egyező", "640 ms", "Gyors: a szó és a szín ugyanazt mondja"],
              ["Eltérő", "780 ms", "Lassabb: a szó zavar"],
              ["**Stroop-hatás**", "140 ms", "780 − 640: az interferencia ára"],
              ["Pontosság", "96%", "Szinte hiba nélkül: az idők összevethetők"],
            ],
            note: "Kitalált példa a magyarázathoz. Az Ön értékei függnek az eszköztől, a napszaktól és a fáradtságtól: csak a saját próbáit hasonlítsa össze.",
          },
          {
            t: "callout",
            kind: "note",
            text: "A teszt nem az intelligenciát méri, és nem diagnózis. Csak azt mutatja meg, mennyire zavarja Önt az automatikus olvasás ebben a feladatban.",
          },
        ],
      },
      {
        id: "hatas",
        h2: "Miért ilyen nehéz: a Stroop-hatás",
        blocks: [
          {
            t: "p",
            text: "Aki jól olvas, automatikusan olvas: egy ismert szót nem lehet úgy megnézni, hogy ne olvassa el. A szín megnevezése viszont tudatos lépés. Ha a két út más-más válaszhoz vezet, az elolvasott szó harcol a kimondandó színnel, és a konfliktus feloldása időbe telik. Pontosan ez történik, amikor a „PIROS” szót kék tintával látja.",
          },
          {
            t: "table",
            head: ["Magyarázat", "Lényeg"],
            rows: [
              ["**Feldolgozási sebesség**", "A szavakat gyorsabban dolgozzuk fel, mint a színeket, ezért előbb érkeznek"],
              ["**Automatizmus**", "Az olvasás kevesebb figyelmet igényel, mint a szín megnevezése, és magától lezajlik"],
              ["**Modern modellek**", "A kettőt ötvözik: az erősebb, begyakorlottabb út addig zavar, amíg a figyelem le nem fékezi"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Az eredeti kísérlet 1935-ből",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "szó kártyánként Stroop kísérletében" },
              { value: "≈ 74%", label: "többletidő ellentmondásnál a színes négyzetekhez képest" },
              { value: "≈ 400", label: "tanulmány a hatásról egy 1991-es összefoglalóban" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop azt hasonlította össze, milyen gyorsan nevezik meg a résztvevők a tinta színét ellentmondó szavaknál és egyszerű színes négyzeteknél. A szavak hangos felolvasása viszont alig függött a tinta színétől. Ez az **aszimmetria** a hatás lényege: az automatikus folyamat zavarja a szándékosat, fordítva nem.",
          },
        ],
      },
      {
        id: "mire-hasznaljak",
        h2: "Mire használják a Stroop-feladatot",
        blocks: [
          {
            t: "p",
            text: "A Stroop-feladat elkülöníti azt a képességet, hogy lefékezzünk egy erős szokást, ezért a **gátlás** szabványos mérőeszköze lett; a gátlás a végrehajtó funkciók egyike a munkamemória és a kognitív rugalmasság mellett. Változatait ezekben a kutatásokban használják:",
          },
          { t: "ul", items: ["figyelem", "öregedés", "fáradtság", "kétnyelvűség"] },
          {
            t: "callout",
            kind: "warning",
            text: "A szakemberek a teszt standardizált változatait használják, egy átfogóbb vizsgálat részeként. Egy online teszt semmit nem értékel, de kézzelfoghatóan megmutatja, hogyan működik az Ön figyelme.",
          },
        ],
      },
      {
        id: "valtozatok",
        h2: "A Stroop-feladat változatai",
        blocks: [
          {
            t: "table",
            head: ["Változat", "Feladat"],
            rows: [
              ["**Érzelmi**", "Érzelmileg terhelt szavak színének megnevezése; a késések megmutatják, mi vonzza a figyelmet"],
              ["**Numerikus**", "A fizikailag nagyobb számjegy kiválasztása, amikor a nagyobb szám kisebb betűvel van nyomtatva"],
              ["**Téri**", "Reagálás egy nyíl irányára vagy egy rossz oldalra helyezett „BAL” szóra"],
              ["**Fordított**", "A szó elolvasása a szín figyelmen kívül hagyásával: sokkal könnyebb, ugyanaz az aszimmetria, mint az eredetiben"],
            ],
          },
        ],
      },
      {
        id: "javitas",
        h2: "Hogyan javíthat az eredményén",
        blocks: [
          {
            t: "p",
            text: "Gyakorlással az egyező és az eltérő szavak közti különbség általában csökken. Két trükk sokaknak segít:",
          },
          {
            t: "ul",
            items: [
              "**Lazítsa el a tekintetét**, hogy a színfoltot lássa, ne a szót.",
              "**Mondja ki magában a színt**, mielőtt a szó „betörne” a tudatába.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "A sebesség és a pontosság egymás rovására megy, ezért mindkettőt figyelje. Egy kis hatás sok hibával nem a legjobb eredmény.",
          },
          {
            t: "p",
            text: "Próbálja ki a [Schulte-táblát](/kognitiv-tesztek/schulte-tabla) is a vizuális kereséshez, vagy a [reakcióidő-tesztet](/kognitiv-tesztek/reakcioido-teszt) a tiszta sebességhez. A Brainura alkalmazásban a „Stroop-teszt” a 26 rövid játék egyike, Önhöz igazodó szintekkel.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mi a Stroop-hatás?",
        a: "Az a késés, amely akkor jelentkezik, amikor egy szó jelentése ellentmond a színnek, amellyel írták. A kék tintával írt „PIROS” szó színének megnevezése tovább tart és több hibával jár, mint egy színével egyező szónál.",
      },
      {
        q: "Mit mér a Stroop-teszt?",
        a: "Főleg azt a képességet, hogy egy automatikus reakciót (az olvasást) leállítsunk a kért reakció (a szín megnevezése) javára: a gátlást, a végrehajtó funkciók egyikét. A feladatban a színnevek tintájának színét kell minél gyorsabban megnevezni vagy kiválasztani, a jelentésüket figyelmen kívül hagyva.",
      },
      {
        q: "Mi számít jó eredménynek?",
        a: "Szinte mindenki lassabb az eltérő szavaknál, így a pozitív különbség normális. A kis különbség nagy pontossággal azt jelenti, hogy jól kezeli az interferenciát. Az eredmények próbáról próbára elég sokat változnak: több próbát hasonlítson össze ugyanazon az eszközön.",
      },
      {
        q: "Ki fedezte fel a Stroop-hatást?",
        a: "John Ridley Stroop amerikai pszichológus 1935-ben, a doktori disszertációjában közölte a klasszikus kísérleteket. Hogy a színek megnevezése lassabb a szavak olvasásánál, már korábban is ismert volt, de Stroop megmutatta, mennyire lassítják az ellentmondó szavak a színmegnevezést.",
      },
      {
        q: "Elvégezhetem a Stroop-tesztet, ha gondom van a színlátással?",
        a: "Megpróbálhatja, de ha a négy szín közül néhányat nehezen különít el, az eredmény a színlátást méri, nem a Stroop-hatást. Segítségként a gombokon ott vannak a színek nevei.",
      },
      {
        q: "Ez orvosi vagy diagnosztikai teszt?",
        a: "Nem. A szakemberek a Stroop-feladat standardizált változatait használják, egy átfogóbb vizsgálat részeként. Ez az online változat kíváncsiságra és edzésre szolgál, az eredménye semmit nem mond az egészségéről.",
      },
    ],
    sources: [
      {
        text: "Stroop, J. R. (1935). Studies of interference in serial verbal reactions. Journal of Experimental Psychology, 18(6), 643–662.",
        url: "https://doi.org/10.1037/h0054651",
      },
      {
        text: "MacLeod, C. M. (1991). Half a century of research on the Stroop effect: An integrative review. Psychological Bulletin, 109(2), 163–203.",
        url: "https://doi.org/10.1037/0033-2909.109.2.163",
      },
      {
        text: "Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.",
        url: "https://doi.org/10.1146/annurev-psych-113011-143750",
      },
    ],
    download: {
      title: "Játssza a Stroop-tesztet minden nap",
      body: "A Brainura „Stroop-teszt” játéka az Ön tempójában nehezedik, és további 25 rövid játék várja a memóriához, a figyelemhez és a logikához. Reklám nélkül.",
    },
    updated: U,
  },

  // ───────────────────────── Reakcióidő-teszt ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reakcioido-teszt",
    name: "Reakcióidő-teszt",
    blurb: "Koppintson, amint a mező zöldre vált. Öt próba, átlag ezredmásodpercben.",
    title: "Online reakcióidő-teszt: mérje meg a reakcióidejét",
    description:
      "Ingyenes online reakcióidő-teszt: kattintson, amint a mező zöldre vált, és mérje meg a reakcióidejét ms-ban. Mi a normális idő, és mi befolyásolja.",
    h1: "Online reakcióidő-teszt",
    lead:
      "Várja meg, amíg a mező zöldre vált, majd kattintson minél gyorsabban (vagy koppintson a képernyőre, illetve nyomja meg a szóközt). Öt próba után a teszt megmutatja az átlagos reakcióidejét ezredmásodpercben. Ingyenes, regisztráció nélkül.",
    sections: [
      {
        id: "hogyan-mukodik",
        h2: "Hogyan működik a reakcióidő-teszt",
        blocks: [
          { t: "p", text: "Ez a reakcióidő-teszt az **egyszerű reakciót** méri: egy jel, egy válasz." },
          {
            t: "steps",
            items: [
              { title: "Indítás", text: "Kattintson a mezőre: pirosra vált." },
              { title: "Várjon", text: "1,5 és 4,5 másodperc között: a pillanatot nem lehet kitalálni." },
              { title: "Kattintás a zöldre", text: "Az idő akkor indul, amikor a mező zöldre vált, és kattintásra, koppintásra vagy billentyűre áll meg." },
              { title: "Ötször", text: "Látja az egyes időket, a leggyorsabb és a leglassabb próbát, valamint az átlagot." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Egy korrekt reflexteszthez az **átlagot** figyelje, ne az egyes kattintásokat: egy szerencsés kattintás semmit nem mond, öt egymás utáni próba kiegyenlíti a véletlent. A legjobb átlag ebben a böngészőben marad.",
          },
        ],
      },
      {
        id: "normalis",
        h2: "Átlagos reakcióidő: mi a normális",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "fényre, laborban" },
              { value: "≈ 160 ms", label: "hangra, laborban" },
              { value: "250–350 ms", label: "szokásos a böngészős teszteknél" },
            ],
          },
          {
            t: "p",
            text: "Az emberi reakcióidőt több mint 150 éve mérik. A laborvizsgálatok összefoglalói egyetemistáknál kb. 190 ms-ot adnak fényre és 160 ms-ot hangra, olyan eszközökkel mérve, amelyek szinte nem adnak hozzá késleltetést.",
          },
          {
            t: "p",
            text: "Egy online teszt mindig többet mutat. Egy 60 Hz-es képernyő csak 16,7 ms-onként rajzol új képet, a böngészőnek idő kell a zöld megjelenítéséhez, az egér, a billentyűzet és főleg az érintőképernyő pedig saját késleltetést ad hozzá. Ugyanannál az embernél két eszköz között 30–60 ms is lehet a különbség.",
          },
          {
            t: "table",
            head: ["Átlag ebben a tesztben", "Mit jelent általában"],
            rows: [
              ["200 ms alatt", "Nagyon gyors, vagy nagyon gyors hardver (vezetékes egér, nagy frissítési frekvenciájú monitor)"],
              ["200–250 ms", "Gyors reakció"],
              ["250–350 ms", "A böngészős tesztek szokásos tartománya"],
              ["350 ms fölött", "A szokásosnál lassabb: gyakran a telefon, a fáradtság vagy a figyelemelterelés miatt"],
            ],
            note: "Tájékozódási pont, nem norma. A teszt nem helyettesíti az orvosi vizsgálatot: az eredmény semmit nem mond az egészségéről.",
          },
        ],
      },
      {
        id: "feny-hang",
        h2: "Fény vagy hang: mire reagálunk gyorsabban?",
        blocks: [
          {
            t: "p",
            text: "Hangra gyorsabban reagálunk, mint fényre: laborban kb. 160 ms a 190 ms-mal szemben. Ezért egy hangjelzéses teszt mindig jobb számokat ad, mint egy vizuális, és a különböző tesztek eredményei közvetlenül nem vethetők össze.",
          },
          {
            t: "p",
            text: "Ebben a reakcióidő-tesztben a jel vizuális: a mező színe változik. Számít tehát a képernyő, a nézési távolság és a szoba megvilágítása is.",
          },
        ],
      },
      {
        id: "tenyezok",
        h2: "Mi befolyásolja a reakcióidőt",
        blocks: [
          {
            t: "table",
            head: ["Tényező", "Hatás"],
            rows: [
              ["**Alvás**", "Az alváshiány biztosan lassítja és egyenetlenné teszi a reakciót, és figyelmi kieséseket okoz."],
              ["**Életkor**", "Egy több ezer brit felnőttet vizsgáló elemzés szerint az egyszerű reakció az életkorral fokozatosan lassul, és nőnek az egyéni különbségek."],
              ["**Figyelem**", "A kalandozó gondolatok, egy rezgő telefon vagy egy hosszú sorozat ezredmásodpercekbe kerül."],
              ["**Bemelegítés**", "Egy sorozat első próbái általában a leglassabbak."],
              ["**Eszköz**", "A képernyő frissítési frekvenciája, a bemeneti késleltetés és a böngésző terhelése."],
            ],
          },
        ],
      },
      {
        id: "egyszeru-valasztasos",
        h2: "Egyszerű és választásos reakció",
        blocks: [
          {
            t: "table",
            head: ["Feladat", "Mit kell tennie az agynak", "Példa"],
            rows: [
              ["**Egyszerű**", "Észrevenni egy jelet és egy választ adni", "Ez a teszt"],
              ["**Választásos**", "Több válasz közül választani: a döntési idő a lehetőségek számával nő (Hick-törvény, 1952)", "Minden színhez külön billentyű"],
              ["**Interferenciával**", "Ezen felül lefékezni egy automatikus, hibás reakciót", "[Stroop-teszt](/kognitiv-tesztek/stroop-teszt)"],
            ],
          },
        ],
      },
      {
        id: "pontos-eredmeny",
        h2: "Reflexteszt: hogyan kap pontos eredményt",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Készítse elő az ujját", text: "Az egér gombján, a touchpaden vagy a szóközön." },
              { title: "Tehermentesítse a gépet", text: "Zárja be a nehéz lapokat, és kapcsolja ki az energiatakarékos módot a laptopon." },
              { title: "Melegítsen be", text: "Csináljon egy próbasorozatot, és csak a következő kettőt-hármat számolja." },
              { title: "Korrektül hasonlítson", text: "Csak a saját korábbi eredményeivel, ugyanazon az eszközön." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "És a reakcióidő vezetés közben?",
            text: "A féktávolság számításánál gyakran kb. egy másodperces reakcióidővel számolnak. Ez nem mond ellent a teszt 250 ms-ának: vezetés közben előbb észre kell venni egy váratlan veszélyt, felismerni, eldönteni, hogy fékez, és áttenni a lábát a pedálra. Itt egyetlen ismert jelre vár, kész ujjal.",
          },
        ],
      },
      {
        id: "edzes",
        h2: "Edzhetők a reflexek?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Aki egy játékban edzi a reflexeit, mindenben gyorsabb lesz.",
                fact: "A gyakorolt feladatban fejlődik. Arra, hogy a fejlődés egészen más mindennapi készségekre is átvihető, sokkal kevesebb a bizonyíték.",
              },
            ],
          },
          {
            t: "p",
            text: "A gyors reakció biztos alapja az alvás, a rendszeres mozgás és a kevesebb zavaró tényező. Ha szereti az ilyen kihívásokat, a Brainurában ott a „Reakcióidő” játék és további 25 rövid játék a memóriához, a figyelemhez, a gyorsasághoz és a logikához; a nehézség Önhöz igazodik.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mi számít jó reakcióidőnek?",
        a: "Egy ilyen böngészős tesztben a 250 ms alatti átlag gyorsnak számít, és sokan 250 és 350 ms közé esnek. Az eszköz saját késleltetést ad hozzá, ezért a szám főleg arra jó, hogy ugyanazon a képernyőn és ugyanazzal az egérrel hasonlítsa össze az eredményeit.",
      },
      {
        q: "Mennyi az ember átlagos reakcióideje?",
        a: "Speciális eszközökkel végzett laborvizsgálatokban fiatal felnőtteknél az egyszerű vizuális reakció kb. 190–250 ms, hangra pedig általában valamivel gyorsabb, mint fényre. A böngészős tesztekben az érték a képernyő és a bemenet késleltetése miatt nagyobb.",
      },
      {
        q: "Miért lassabb a reakcióm telefonon?",
        a: "Az érintőképernyő és a telefon kijelzője késleltetést ad a színváltás és az érintés érzékelése közé. A legkisebb értékeket számítógépen, vezetékes egérrel és nagy frissítési frekvenciájú monitorral kapja.",
      },
      {
        q: "Lassulunk az életkorral?",
        a: "Átlagosan igen. Nagy vizsgálatok szerint az egyszerű reakció a felnőttkor során fokozatosan lassul, idősebb korban jobban észrevehetően, és nagyok az egyéni különbségek.",
      },
      {
        q: "Mi történik, ha túl korán kattintok?",
        a: "A próba nem számít, és a kör megismétlődik. A zöld előtti várakozás véletlenszerű (1,5–4,5 másodperc), így nem érdemes találgatni.",
      },
      {
        q: "Miért kiugrás az atlétikában a 0,1 másodperc alatti reakció?",
        a: "Az atlétikai szabályok szerint a rajtpisztolyra adott 0,100 s-nál gyorsabb reakció kiugrás: úgy tartják, hogy valódi reakció hangra nem lehet ilyen gyors, tehát a versenyző a lövés előtt indult el.",
      },
    ],
    sources: [
      { text: "Kosinski, R. J. (2013). A Literature Review on Reaction Time. Clemson University." },
      {
        text: "Der, G., & Deary, I. J. (2006). Age and sex differences in reaction time in adulthood: results from the United Kingdom Health and Lifestyle Survey. Psychology and Aging, 21(1), 62–73.",
        url: "https://doi.org/10.1037/0882-7974.21.1.62",
      },
      {
        text: "Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology, 4(1), 11–26.",
        url: "https://doi.org/10.1080/17470215208416600",
      },
      {
        text: "Lim, J., & Dinges, D. F. (2008). Sleep deprivation and vigilant attention. Annals of the New York Academy of Sciences, 1129, 305–322.",
        url: "https://doi.org/10.1196/annals.1417.002",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Edzze a reflexeit minden nap",
      body: "A Brainurában ott a „Reakcióidő” játék és további 25 rövid játék a memóriához, a figyelemhez és a logikához. Napi öt perc, reklám nélkül.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte-tábla ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabla",
    name: "Schulte-tábla",
    blurb: "Keresse meg a számokat 1-től 25-ig sorban. A figyelem és a vizuális keresés klasszikus gyakorlata.",
    title: "Online Schulte-tábla: ingyenes figyelemgyakorlat",
    description:
      "Online Schulte-tábla: keresse meg a számokat sorban 3×3-astól 7×7-es tábláig, és mérje az idejét. Magyarázat, heti terv, perifériás látás gyakorlatok.",
    h1: "Online Schulte-tábla",
    lead:
      "Keresse meg a számokat 1-től 25-ig sorban, minél gyorsabban: válasszon táblát, nyomja meg az „Indítás” gombot, és koppintson a számokra egyenként. A hibák számítanak, de nem állítják meg az órát.",
    sections: [
      {
        id: "mi-ez",
        h2: "Mi az a Schulte-tábla",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "a klasszikus tábla, 1–25-ig" },
              { value: "3×3 – 7×7", label: "méretek ezen az oldalon" },
              { value: "≈ 5 perc", label: "naponta elég" },
            ],
          },
          {
            t: "p",
            text: "Egy négyzet véletlenszerűen szétszórt számokkal: a feladat az, hogy növekvő sorrendben megtalálja őket. A tábla Walter Schulte német pszichiáterről kapta a nevét, és eredetileg a figyelem megfigyelésére szolgált: milyen gyorsan rázódik bele valaki a feladatba, tartja-e a tempót, és mikor jelenik meg a fáradtság.",
          },
          {
            t: "p",
            text: "Ma főleg edzésre használják: a gyorsolvasó tanfolyamokon arra szánják, hogy a szem egy pillantással többet fogjon be, sokan pedig egyszerűen rövid figyelmi bemelegítésnek használják munka vagy tanulás előtt.",
          },
        ],
      },
      {
        id: "lepesrol-lepesre",
        h2: "A Schulte-tábla lépésről lépésre",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Válasszon táblát", text: "Kezdésnek a 3×3 vagy a 4×4 is elég; a klasszikus az 5×5." },
              { title: "Nyomja meg az „Indítás” gombot", text: "Megjelennek a számok, és indul az idő." },
              { title: "Koppintson sorban", text: "Előbb az 1, aztán a 2, a 3, és így tovább az utolsóig. A megtalált számok elhalványulnak." },
              { title: "Nézze meg az eredményt", text: "Az utolsó számnál megáll az óra, és látja az idejét és a hibáit." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "A tekintet középen",
            text: "A páros oldalú tábláknál (4×4, 6×6) egy kis piros pont jelöli a közepet, a páratlanoknál a középső négyzet a közép. Tartsa ott a tekintetét, és a következő számot a perifériás látásával keresse, ahelyett hogy egyenként végigpásztázná a négyzeteket.",
          },
        ],
      },
      {
        id: "terv",
        h2: "Hogyan gyakoroljon: egyszerű heti terv",
        blocks: [
          {
            t: "table",
            head: ["Nap", "Mit csinál", "Miért"],
            rows: [
              ["1–2.", "Két-három 4×4-es tábla, kapkodás nélkül", "Megtalálja a ritmust: közép, tekintet, sorrend"],
              ["3–4.", "Három 5×5-ös tábla", "A klasszikus formátum, az első rekord"],
              ["5.", "Egy 5×5-ös és egy 6×6-os", "Ellenőrzi, hogy a fejlődés nem véletlen"],
              ["6–7.", "Három-öt 5×5-ös tábla bármikor", "Összeveti a reggelt az estével"],
            ],
            note: "Példa, nem szabály: a rendszeresség többet számít, mint a táblák száma.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Gyakori hibák",
            text: "Az időt hajszolni a pontosság rovására, minden számot külön rögzíteni a tekintettel a perifériás látás helyett, és folytatni, amikor a fáradtság már rontja az eredményt.",
          },
        ],
      },
      {
        id: "periferias-latas",
        h2: "Perifériás látás: gyakorlatok a jobb időért",
        blocks: [
          {
            t: "ul",
            items: [
              "**Lazítsa el a tekintetét.** A négyzetről négyzetre ugrálás lassú; a középre irányuló laza tekintet segít észrevenni a szélső számokat.",
              "**Előbb fogja át az egész táblát.** Mielőtt az 1-est keresné, fusson végig a tekintete az összes négyzeten: a helyek egy része magától megmarad.",
              "**Tartson egyenletes tempót.** A kapkodás hibákhoz és a már megtalált számok kereséséhez vezet. Előbb a pontosság, a sebesség magától jön.",
              "**Lépjen nagyobb táblára, ha könnyű lett.** Ha az 5×5 gördülékenyen megy, próbálja ki a 6×6-ost és a 7×7-est.",
              "**Hagyja abba, amíg még fejlődik.** Három-öt tábla elég; amikor az idő újra nőni kezd, az a jel a megállásra.",
            ],
          },
          {
            t: "p",
            text: "Ha [gyorsolvasáshoz](/cikkek/gyorsolvasas) gyakorol, olvassa el azt is, mit mond a kutatás: a perifériás látásnak vannak határai, amelyeket a gyakorlás nem tol el.",
          },
        ],
      },
      {
        id: "piros-fekete",
        h2: "Gorbov piros-fekete táblája és más változatok",
        blocks: [
          {
            t: "table",
            head: ["Változat", "Hogyan működik", "Mit ad hozzá"],
            rows: [
              ["**Betűk**", "Ábécé számok helyett", "Új keresendő sorrend"],
              ["**Visszafelé**", "25-től 1-ig", "Megtöri az előre számolás szokását"],
              ["**Piros-fekete tábla** (Gorbov–Schulte)", "Kétszínű számok: a feketék növekvő, a pirosak csökkenő sorrendben, felváltva", "A figyelem váltogatása két feladat között"],
            ],
          },
          {
            t: "p",
            text: "Gorbov piros-fekete tábláját sokkal nehezebbnek tartják a sima Schulte-táblánál: egyszerre két számolást kell fejben tartani, ami már a rugalmas figyelem gyakorlata. A változatoknak akkor van értelme, amikor a klasszikus már könnyű lett.",
          },
        ],
      },
      {
        id: "haszon",
        h2: "Mit ad a gyakorlat, és mit nem",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Ad",
              items: ["Egyre gyorsabb számkeresést a táblán", "Rövid, tisztességes figyelmi bemelegítést", "Lehetőséget, hogy lássa, hogyan hat az alvás és a fáradtság a koncentrációjára"],
            },
            bad: {
              title: "Nem ad (a mai adatok szerint)",
              items: ["Sokkal gyorsabb olvasást ugyanakkora megértéssel", "Jobb figyelmet a mindennapokban, a táblán kívül"],
            },
          },
          {
            t: "p",
            text: "Az olvasáskutatások egyik összefoglalója szerint a szemgyakorlatoktól nem olvasunk sokkal gyorsabban a megértés romlása nélkül. Az agytorna-kutatások összefoglalója pedig azt találta, hogy a fejlődés főleg a gyakorolt feladatban marad. Tekintsen tehát a táblára figyelemedzésként, ne a gyorsolvasás rövidítéseként.",
          },
          {
            t: "cta",
            href: "/kognitiv-tesztek/stroop-teszt",
            title: "Még egy figyelemgyakorlat",
            text: "Stroop-teszt: a tinta színét válassza, ne a szót, és figyelje meg, hogyan zavarja az automatikus olvasás.",
            button: "A teszthez",
          },
          {
            t: "p",
            text: "A tiszta sebességet a [reakcióidő-teszttel](/kognitiv-tesztek/reakcioido-teszt) mérheti.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mi az a Schulte-tábla?",
        a: "Egy négyzetes tábla (klasszikusan 5×5) a számokkal 1-től 25-ig, véletlen sorrendben. Növekvő sorrendben kell megtalálni és megmutatni őket, minél gyorsabban. A figyelem, a vizuális keresés és a perifériás látás edzésére használják.",
      },
      {
        q: "Mit fejleszt a Schulte-tábla?",
        a: "Főleg a vizuális keresést és a tartós figyelmet: megtanulja gyorsan megtalálni a helyes számot a hasonlók között. Gyakran mondják, hogy szélesíti a látómezőt, de erre nincs meggyőző bizonyíték. Őszintébb ennek a konkrét feladatnak az edzéséről beszélni.",
      },
      {
        q: "Mi számít jó időnek egy 5×5-ös táblán?",
        a: "Az online változatokra nincs közös norma: az idő függ az eszköztől, a tábla méretétől és a koppintás módjától. Az első gyakorlások során az eredmény általában gyorsan javul, ezért a saját rekordját figyelje, ne másokét.",
      },
      {
        q: "Mennyit gyakoroljak naponta?",
        a: "Néhány tábla, napi kb. 5 perc elég. A rövid, rendszeres alkalmak jobban működnek egy hosszúnál, és amikor jön a fáradtság, az idő már nem javul.",
      },
      {
        q: "Segít a Schulte-tábla a gyorsolvasásban?",
        a: "A gyorsolvasó tanfolyamokon arra használják, hogy a szem egy pillantással többet fogjon be. Az olvasáskutatók szkeptikusak: a tábla önmagában nem gyorsítja az olvasást ugyanakkora megértés mellett. Figyelemedzés, nem a gyorsolvasás rövidítése.",
      },
      {
        q: "Mozgassam a szemem, vagy tartsam középen a tekintetem?",
        a: "A klasszikus tanács az, hogy a tekintetét tartsa a közép közelében, és a számokat a perifériás látásával keresse. Kezdje szabad kereséssel, és ahogy csökkennek az idők, próbálja ki a középre rögzített tekintetet.",
      },
      {
        q: "Mi az a piros-fekete tábla?",
        a: "Egy nehezebb változat (Gorbov–Schulte-tábla) kétszínű számokkal. Felváltva mutatja meg a fekete számokat növekvő és a pirosakat csökkenő sorrendben, vagyis folyamatosan két feladat között vált.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-táblák minden nap, a zsebében",
      body: "A Brainura „Schulte-táblák” játéka szintről szintre Önnel együtt nehezedik, további 25 rövid játékkal a memóriához, a figyelemhez és a logikához. Reklám nélkül.",
    },
    updated: U,
  },
];
