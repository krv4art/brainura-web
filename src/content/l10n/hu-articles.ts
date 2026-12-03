// Magyar cikkek (03.12.2026): gyorsolvasás, a memória javítása. Az átlagos olvasási sebességről szóló cikk hiányzik:
// a magyarra nincs IReST-norma. Magok — docs/growth/seo/pages/learn/<key>.hu.md.
// Tények és források, mint az EN-ben; az olvasási számok az angolra vonatkoznak, és ezt jelöljük.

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

export const HU_ARTICLES: Article[] = [
  // ───────────────────────── Gyorsolvasás ─────────────────────────
  {
    key: "speed-reading",
    slug: "gyorsolvasas",
    name: "Gyorsolvasás",
    blurb: "Működik a gyorsolvasás? Mit mond a kutatás, és hogyan olvashat valóban gyorsabban.",
    title: "Gyorsolvasás: technikák, gyakorlatok és ami működik",
    description:
      "Gyorsolvasás a kutatások szerint: mit tudnak az egyes technikák, és hogyan olvashat gyorsabban anélkül, hogy kevesebbet értene. Táblázattal a technikákról.",
    h1: "Gyorsolvasás: ami valóban működik",
    cluster: "gyorsolvasás · gyorsolvasás technikája · gyorsolvasás gyakorlatok",
    lead:
      "A gyorsolvasás keveset hoz: gyakorlással valamivel gyorsabban olvas, de többszörös sebességre csak a megértés árán jut. Röviden arról, miért, mely technikákat vizsgálták a kutatók, és mi segít valóban gyorsabban olvasni.",
    takeaways: [
      "A szem nem siklik a sor mentén, hanem **ugrik és megáll**; a megállások alatt olvas, mindegyik nagyjából negyed másodpercig tart.",
      "Csak egy kis ablakot lát élesen: nagyjából **14–15 betűt** a nézett ponttól jobbra (angolra mérve). Egyetlen gyakorlat sem tágítja észrevehetően.",
      "A szokásosnál sokkal nagyobb sebességnél **romlik a megértés**: ez egy nagy 2016-os összefoglaló fő következtetése.",
      "Ami valóban segít, kevéssé látványos: többet olvasni, bővíteni a szókincset és a tudást, tudatosan átfutni a szöveget, kiiktatni a zavaró tényezőket.",
    ],
    sections: [
      {
        id: "hogyan-olvasunk",
        h2: "Hogyan működik valójában az olvasás",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "egy szokásos tekintetmegállás: ekkor olvas" },
              { value: "7–9", label: "betű egy tipikus szemugrás az angolban" },
              { value: "14–15", label: "betűt lát a szem élesen jobbra (angol)" },
            ],
          },
          {
            t: "p",
            text: "A szem gyors ugrásokkal, **szakkádokkal** halad a sor mentén, és **fixációkban** áll meg. Ugrás közben szinte semmit nem látunk; a megállások alatt olvasunk. Egy gyakorlott olvasó másodpercenként néhány fixációt végez.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "A szem mozgásának vázlata egy soron: fixációk pontokként, szakkádok nyilakként, egy visszaugrás",
            caption: "Fixációk (pontok) és szakkádok (nyilak) egy szövegsoron. A tekintet néha visszatér: ez a regresszió.",
            brief: "Схема 16:9: строка венгерского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-венгерски: fixáció, szakkád, regresszió.",
          },
          {
            t: "p",
            text: "Minden fixációnál csak egy kis terület éles: az angolra végzett mérésekben nagyjából 14–15 betű a ponttól jobbra, és néhány balra. Ezen kívül a szavak túl homályosak ahhoz, hogy felismerjük őket. A szemnek ez a korlátja a fő oka annak, hogy a tanfolyamok nagy ígéretei falba ütköznek.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Az olvasás közbeni szemmozgások nagyjából 10–15%-a **visszafelé** irányul. Ezek a regressziók általában akkor jelennek meg, amikor valamit nem értettünk. A megértés munkájának részei, nem leszoktatandó rossz szokás.",
          },
        ],
      },
      {
        id: "technikak",
        h2: "A gyorsolvasás technikája: mit mond a kutatás",
        blocks: [
          {
            t: "p",
            text: "2016-ban az olvasáskutatás vezető kutatóinak egy csoportja részletesen összevetette ezeknek a technikáknak és a tanfolyamoknak az ígéreteit a kutatásokkal. Így szerepeltek a legnépszerűbb technikák.",
          },
          {
            t: "table",
            head: ["Technika", "Mit ígér", "Mit mutat a kutatás"],
            rows: [
              ["**Olvasás ujjal vagy mutatóval**", "A szem egyenletesen halad", "Segít tartani a ritmust és a figyelmet. Nincs bizonyíték arra, hogy teljes megértéssel többszörösen gyorsabban olvasna."],
              ["**Egy sor egy pillantással**", "A perifériás látással többet befogni", "Az éles ablak kicsi. Az azon kívüli szavakat nem ismeri fel: „látni” nem ugyanaz, mint olvasni."],
              ["**A belső hang elhallgattatása**", "A szubvokalizáció lassít", "A belső hang inkább segíti a megértést, főleg nehéz szövegeknél."],
              ["**Egyszerre egy szót mutató alkalmazások** (RSVP)", "Nincsenek fölösleges szemmozgások", "Elveszik a visszatérés lehetőségét, és romlik a nehéz szövegek megértése."],
              ["**Átfutás**", "Csak a lényeget olvassa el", "Jogos stratégia, ha tudja, hogy a részleteket cseréli sebességre."],
            ],
          },
          {
            t: "compare",
            good: { title: "Megállja a helyét", items: ["Átfutás, amikor csak a lényeg számít", "Mutató, amely az oldalon tartja a figyelmet", "A címek átnézése olvasás előtt"] },
            bad: { title: "Nem állja meg a helyét", items: ["Háromszoros sebesség ugyanakkora megértéssel", "Gyakorlatok, hogy egyszerre „lássa” az egész oldalt", "A belső hang elhallgattatása"] },
          },
        ],
      },
      {
        id: "gyorsabban",
        h2: "Hogyan olvasson gyorsabban: ami valóban segít",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Olvasson többet és változatosan", text: "A gyakorlott olvasók főleg azért gyorsak, mert a szavakat azonnal felismerik. Azért, mert már nagyon sokszor látták őket." },
              { title: "Bővítse a szókincsét", text: "Minden ismeretlen szó egy kis megállás. Kevesebb megállás, gyorsabb olvasás." },
              { title: "Gyűjtsön tudást a témáról", text: "Az ismert témákat gyorsabban olvassa és jobban érti: kevesebb a feldolgoznivaló." },
              { title: "Előbb nézze meg az egészet", text: "Nézze meg a címeket, az első bekezdést és a befejezést. Ha tudja, merre tart a szöveg, könnyebben olvas." },
              { title: "Fusson át tudatosan", text: "Sok mindennapi szövegnél épp az átfutás kell. A lényeg, hogy őszintén tudja: most átfut." },
              { title: "Iktassa ki a zavaró tényezőket", text: "Az újraolvasás, mert elkalandozott a figyelme, többe kerül, mint amennyit bármely szemtechnika hoz." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hasonlítsa össze az „előtte” és az „utána” állapotot sebességben **és** megértésben: vegyen egy hasonlóan nehéz szöveget, mérje az időt, számolja ki a percenkénti szavakat, és foglalja össze, amit olvasott. Ismételje meg egy hónapnyi rendszeres olvasás után.",
          },
        ],
      },
      {
        id: "gyakorlatok",
        h2: "Gyorsolvasás gyakorlatok: Schulte-táblák és más edzések",
        blocks: [
          {
            t: "p",
            text: "A Schulte-táblák és a hasonló online edzések sok ilyen tanfolyam részei. Kellemes és mérhető figyelmi bemelegítés, és a táblázatos idők valóban csökkennek. Az adatok viszont nem mutatják, hogy így javulna a teljes megértésű olvasás. Gyakoroljon tehát magáért a gyakorlás öröméért.",
          },
          {
            t: "cta",
            href: "/kognitiv-tesztek/schulte-tabla",
            title: "Online Schulte-tábla",
            text: "Keresse meg a számokat 1-től 25-ig sorban, minél gyorsabban. Táblák 3×3-astól 7×7-esig.",
            button: "Játszom",
          },
        ],
      },
      {
        id: "mitoszok",
        h2: "Mítoszok és tények: mit ígérnek a tanfolyamok",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "A megfelelő technikákkal percenként 1000 szót olvas, és mindent ért.", fact: "Ha a sebesség jóval a szokásos fölé megy, a megértés romlik. Nagyon nagy sebességnél átfutásról van szó." },
              { myth: "Visszatérni a sorban rossz szokás.", fact: "A regressziók a normális olvasás részei: segítenek kijavítani a félreértéseket." },
              { myth: "Az egyszerre egy szót mutató alkalmazások a jobb olvasás rövidítései.", fact: "Elveszik a visszatérés lehetőségét, és a nehéz szövegeket rosszabbul érti." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Mi az a gyorsolvasás?", a: "Technikák csoportja, amelyek az olvasási sebesség nagy növelését ígérik: mutató, egész sorok olvasása, a szubvokalizáció elhallgattatása, a szavak egyenkénti megjelenítése. A tanfolyamok a szokásos sebesség többszörösét ígérik." },
      { q: "Működik a gyorsolvasás?", a: "Gyakorlással valamivel gyorsabban olvasni: igen. Többszörösen gyorsabban ugyanakkora megértéssel: nem. A kutatás szerint nagyon nagy sebességnél az emberek átfutják a szöveget." },
      { q: "Melyek a gyorsolvasás technikái?", a: "A mutató, az átfutás és az egész sorok olvasása, a belső hang elnyomása, a szóról szóra bemutatás (RSVP) és az előzetes átnézés. Közülük csak a figyelem tudatos irányítása és az átfutás állja meg a helyét, amikor csak a lényeg számít." },
      { q: "Megéri egy gyorsolvasó tanfolyam?", a: "Egy tanfolyam adhat fegyelmet ahhoz, hogy többet és tudatosabban olvasson, és ez segít. A többszörös sebességre vonatkozó ígéreteket ugyanakkora megértés mellett a kutatás nem támasztja alá." },
      { q: "El kell hallgattatnom a belső hangot?", a: "A kutatás szerint a belső hang segíti a megértést, főleg nehéz szövegeknél. Aki elnyomja, általában a megértéssel fizet érte." },
      { q: "Mi a reális eredmény?", a: "Kényelmesen olvasni a szokásos tartomány felső részén, teljes megértéssel. A rendszeres olvasás és a gazdag szókincs a legtöbb embert idővel oda juttatja." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitiv-tesztek/schulte-tabla", title: "Online Schulte-tábla", body: "A gyorsolvasó tanfolyamok kedvelt figyelemedzése." },
      { href: "/cikkek/memoria-javitasa", title: "A memória javítása", body: "Mi működik és mi nem, a kutatások szerint." },
      { href: "/logikai-jatekok/tukoriras", title: "Tükörírás", body: "Olvasson el egy tükrözött szöveget, és válaszoljon egy kérdésre." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── A memória javítása ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "memoria-javitasa",
    name: "A memória javítása",
    blurb: "Mit igazol a kutatás, segítenek-e az agytorna-játékok, és mely szokások működnek a legjobban.",
    title: "A memória javítása: mi működik és mi nem",
    description:
      "A memória javítása: mit igazol a kutatás (alvás, önellenőrzés, elosztott ismétlés, mozgás), memóriafejlesztő gyakorlatok, és segítenek-e az agytorna-játékok.",
    h1: "A memória javítása: mi működik és mi nem",
    cluster: "memória javítása · memória fejlesztése · memóriafejlesztő gyakorlatok",
    lead:
      "A memória javítása a legbiztosabban az alvásból, az újraolvasás helyetti önellenőrzésből, az elosztott ismétlésből és a rendszeres mozgásból jön. Az agytorna-játékok a játékban tesznek jobbá, a mindennapi memóriának viszont keveset segítenek.",
    takeaways: [
      "Az **alvás** megszilárdítja az emlékeket; az alváshiány biztosan rontja a figyelmet és a tanulást.",
      "Az **önellenőrzés** (előhívni az emlékezetből az újraolvasás helyett) többet segít a memóriának, mint az újraolvasás.",
      "A több napra **elosztott ismétlés** legyőzi az egyszerre történő magolást.",
      "Az **aerob mozgás** idősebbeknél jobb memóriával jár együtt.",
      "Az **agytorna-játékok** biztosan növelik a pontszámot a játékban, de keveset segítenek a mindennapi memóriának: három nagy forrás egyetért ebben.",
    ],
    sections: [
      {
        id: "mi-mukodik",
        h2: "A memória javítása: ami bizonyított",
        blocks: [
          {
            t: "table",
            head: ["Szokás", "Miért segít", "Hogyan kezdje"],
            rows: [
              ["**Alvás**", "Az emlékek megszilárdulása nagyrészt alvás közben történik; a kevés alvás rontja a figyelmet és a tanulást", "Rendszeres lefekvési idő, főleg a tanulós napok előtt"],
              ["**Önellenőrzés**", "Előhívni az információt az emlékezetből többet segít, mint újraolvasni", "Olvasás után csukja be a könyvet, és írja le, amire emlékszik"],
              ["**Elosztott ismétlés**", "A több napon át tartó ismétlés jobban működik, mint egyetlen alkalommal mindent megtanulni", "Ismételjen egy nap, néhány nap és egy hét múlva"],
              ["**Mozgás**", "Az aerob mozgás idősebbeknél jobb memóriával és nagyobb hippokampusszal jár együtt", "Élénk séta a hét szinte minden napján"],
            ],
          },
          {
            t: "p",
            text: "A társas kapcsolatok és a valóban új készségek tanulása, például egy nyelv vagy egy hangszer, szintén hosszú távon jobb kognitív egészséggel járnak együtt.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Javítható vagy visszahozható a memória?",
            text: "A felejtés okai gyakran hétköznapiak: alváshiány, stressz, multitasking, csak átfutott, meg nem tanult információ. Amit soha nem rögzített igazán, azt visszahozni sem lehet. Ha azt veszi észre, hogy a memóriája egyértelműen romlik, beszéljen a háziorvosával.",
          },
        ],
      },
      {
        id: "jatekok",
        h2: "A memória fejlesztése játékokkal: tényleg segít?",
        blocks: [
          { t: "p", text: "A kutatók kétféle fejlődést különböztetnek meg. A kettő közötti különbség az agytorna egész története." },
          {
            t: "compare",
            good: { title: "Közeli transzfer: biztos", items: ["Magasabb pontszám a gyakorolt játékban", "Jobb eredmények nagyon hasonló feladatokban", "Néhány nap vagy hét alatt látható"] },
            bad: { title: "Távoli transzfer: kevés adat", items: ["Nevek és találkozók megjegyzése", "Egy hosszú beszélgetés követése", "Az intelligencia és a mindennapok általában"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "felnőtt edzett 6 hétig online (2010)" },
              { value: "2832", label: "idősebb embert követtek 10 évig (ACTIVE)" },
              { value: "2016", label: "az agytorna-adatok nagy összefoglalója" },
            ],
          },
          {
            t: "table",
            head: ["Vizsgálat", "Mit csináltak", "Mi derült ki"],
            rows: [
              ["**Owen és mtsai, 2010** (Nature)", "11 430 felnőtt gyakorolta online a memóriát, a következtetést és a figyelmet hat hétig", "Fejlődés a gyakorolt feladatokban; a nem gyakorolt, akár hasonló teszteken szinte semmi javulás"],
              ["**ACTIVE**, 10 éves követés (2014)", "2832 65 év feletti ember kapott memória-, következtetési vagy feldolgozási sebesség edzést", "A következtetésben és a sebességben elért nyereség megmaradt; a memóriacsoportban eltűnt. Minden csoport kevesebb mindennapi problémáról számolt be (önértékelés)"],
              ["**Simons és mtsai, 2016** (összefoglaló)", "Pszichológusok ellenőrizték az agytorna-cégek által idézett vizsgálatokat", "Sok adat a gyakorolt feladatokban való fejlődésről, kevesebb a rokon feladatokról, szinte semmi a mindennapi képességekről"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016-ban az amerikai FTC ráadásul megállapodást kötött egy agytorna-céggel bizonyítatlannak tartott reklámígéretek miatt. A memóriáról, a jegyekről vagy az öregedés lassításáról szóló nagy ígéretek okot adnak a szkepszisre.",
          },
        ],
      },
      {
        id: "gyakorlatok",
        h2: "Memóriafejlesztő gyakorlatok: napi öt perc",
        blocks: [
          { t: "p", text: "Napi öt perc: kösse össze az agytorna-játékokat azzal, amit az adatok alátámasztanak. Egy egyszerű napi terv:" },
          {
            t: "steps",
            items: [
              { title: "Bemelegítés egy játékkal (2 perc)", text: "Válasszon egyet, amit szeret: egy fejtörőt, egy memóriajátékot vagy a Schulte-táblát." },
              { title: "Hívjon elő valami valódit (2 perc)", text: "Jegyzetek nélkül írjon le három dolgot, amit tegnap tanult. Ez az önellenőrzés." },
              { title: "Tervezze meg az ismétlést (1 perc)", text: "Írja fel, mit ismétel néhány nap múlva: így működik az elosztás." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Ha aggasztja a memóriája",
            text: "A játékok nem helyettesítik az orvosi vizsgálatot. Ha aggasztják a saját vagy egy közeli hozzátartozója memóriájának változásai, beszéljen a háziorvossal: erre validált eszközök vannak. Legyen óvatos a „memóriajavító” tablettákkal, vitaminokkal és étrend-kiegészítőkkel is: az ígéreteik messze megelőzik a bizonyítékokat.",
          },
        ],
      },
      {
        id: "miert-jatsszon",
        h2: "Akkor miért játsszon?",
        blocks: [
          { t: "p", text: "Egy rövid napi játék önmagában is jó szokás lehet. Csak a megfelelő okokból kell választani." },
          {
            t: "ul",
            items: [
              "**Öt perc valódi figyelem.** Értesítések nélkül, egyetlen feladat.",
              "**Látható fejlődés.** Jobbá válni abban, amit gyakorol, elégedettséget ad, és valódi fejlődés abban a készségben.",
              "**Napi barométer.** Az eredmények változnak az alváshiánnyal, a stresszel és a napszakkal, és ez elárul valamit Önről.",
              "**Öröm.** Egy fejtörő, amelyet szeret, jobb egy végtelen hírfolyamnál.",
            ],
          },
          {
            t: "p",
            text: "A Brainura edző és pihentető alkalmazás: azt mondjuk, hogy a játékok azokat a feladatokat edzik, amelyekre épülnek, és nem ígérjük, hogy bármit felismernek, kezelnek vagy megelőznek.",
          },
        ],
      },
    ],
    faq: [
      { q: "Segítenek az agytorna-játékok a memória javításában?", a: "Biztosan növelik a pontszámot magukban a játékokban és nagyon hasonló feladatokban. Arra, hogy a mindennapi memóriát javítják, szinte nincs adat." },
      { q: "Edzhető a memória?", a: "Igen, főleg az, ahogyan tanul és előhívja az információt: a jó alvás, az újraolvasás helyetti önellenőrzés, az elosztott ismétlés, a mozgás és a társas élet jobban alátámasztott, mint a játékok önmagukban." },
      { q: "Mely memóriafejlesztő gyakorlatok működnek a mindennapokban?", a: "Kössön össze néhány szokást: rendszeres alvás, a tanultak napi előhívása segédeszköz nélkül, ismétlés néhány nap múlva, és séta vagy más aerob mozgás. A hatás néhány hét alatt összeadódik." },
      { q: "Segítenek a memóriajavító tabletták?", a: "Egészséges embereknél nincs olyan tabletta vagy étrend-kiegészítő, amelyről bizonyított, hogy javítja a memóriát, és az ígéretek messze megelőzik a bizonyítékokat. Ha gyógyszeren vagy étrend-kiegészítőn gondolkodik, előbb beszéljen az orvosával." },
      { q: "Mennyi időt töltsön naponta agytorna-játékokkal?", a: "Néhány perc elég. A rövid, rendszeres alkalmakat könnyebb tartani; a hosszúak több fáradtságot hoznak, mint hasznot." },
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
      { href: "/kognitiv-tesztek/memoriateszt", title: "Online memóriateszt", body: "A rövid távú és a munkamemória terjedelme két perc alatt." },
      { href: "/cikkek/munkamemoria", title: "Munkamemória", body: "Mi a munkamemória, és mi segíti valóban." },
      { href: "/logikai-jatekok/parkereso-jatek", title: "Párkereső játék online", body: "Kártyapárosító játék, azonnal játszható." },
    ],
    published: "2026-12-03",
  },
];
