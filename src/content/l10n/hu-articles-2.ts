// Magyar cikkek, második rész (03.12.2026): munkamemória, Dunning-Kruger-hatás, Pomodoro-technika.
// Magok — docs/growth/seo/pages/learn/<key>.hu.md. Tények és források, mint az EN-ben.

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


export const HU_ARTICLES_2: Article[] = [
  // ───────────────────────── Munkamemória ─────────────────────────
  {
    key: "working-memory",
    slug: "munkamemoria",
    name: "Munkamemória",
    blurb: "Mi a munkamemória, hogyan magyarázza Baddeley modellje, és hány dolog fér el benne.",
    title: "Munkamemória: mi ez, és edzhető?",
    description:
      "A munkamemória a gondolkodás piszkozata: néhány elem, amelyet pár másodpercig fejben tart, és dolgozik velük. Baddeley modellje, kapacitás, rövid távú memória.",
    h1: "Munkamemória: mi ez, és hogyan működik",
    cluster: "munkamemória · mi a munkamemória · rövid távú memória · Baddeley munkamemória modell",
    lead:
      "A munkamemória egy kis íróasztal a fejben, amelyen pár másodpercig tart egy információt, amíg csinál vele valamit: fejben számol, követi a GPS utasításait, tartja egy beszélgetés fonalát. Erre az asztalra nem fér sok, mégis szinte minden gondolata itt halad át.",
    takeaways: [
      "**Ez az emlékezeti rendszer** kevés információt tart meg néhány másodpercig, és lehetővé teszi, hogy dolgozzon vele. A rövid távú memória csak megtart; a munkamemória megtart és feldolgoz.",
      "A legismertebb magyarázat **Baddeley és Hitch modellje**: egy „központi végrehajtó” irányítja a figyelmet, külön tárolók őrzik a hangokat és szavakat, illetve a képeket és helyeket, egy epizodikus puffer pedig összeköti őket.",
      "A kapacitás kicsi: a klasszikus szám **7 ± 2** elem, az újabb kutatások **nagyjából 4** értelmes egységnél tartanak.",
      "Az ilyen gyakorlatok épp azokban a gyakorlatokban hoznak fejlődést. Arra, hogy az intelligenciát vagy az iskolai jegyeket növelnék, szinte nincs bizonyíték.",
      "Kipróbálná a sajátját? A [memóriateszt](/kognitiv-tesztek/memoriateszt) „számjegyek visszafelé” módja a klasszikus feladat hozzá.",
    ],
    sections: [
      {
        id: "mi-ez",
        h2: "Mi a munkamemória? Egyszerűen elmagyarázva",
        blocks: [
          {
            t: "p",
            text: "Ez a memóriának az a része, amellyel gondolkodik. Végigolvassa ezt a mondatot, és még emlékszik, hogyan kezdődött: ez a munkamemória munka közben. Hall egy telefonszámot, és fejben tartja, amíg tárcsázza: szintén ő.",
          },
          {
            t: "p",
            text: "**Alan Baddeley és Graham Hitch** brit pszichológusok 1974-ben vezették be a fogalmat mai értelmében. Az elképzelésük: az agy nem csak rövid ideig megőrzi az információt, hanem „égve tartja”, hogy következtetni, érteni és tanulni tudjon vele. Ezért hasonlítják gyakran **piszkozathoz** vagy **munkaterülethez**.",
          },
          { t: "h3", text: "Példák a mindennapokból" },
          {
            t: "ul",
            items: [
              "**Fejszámolás:** ahhoz, hogy a 17-et megszorozza 4-gyel, fejben tartja a 40-et, amíg hozzáadja a 28-at.",
              "**Egy recept:** megjegyezni, hogy „két tojás, felverni, aztán a liszt”, amíg a keze foglalt.",
              "**Útbaigazítás:** „a második balra, a gyógyszertárnál jobbra”, és nem elfelejteni a gyógyszertár előtt.",
              "**Egy beszélgetés:** megtartani a másik kérdését, amíg befejezi a mondatát.",
              "**Olvasás:** követni egy hosszú, mellékmondatokkal teli mondatot, és összekötni a végét az elejével.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Minden példában van valami közös: az információra **néhány másodpercig vagy percig** van szüksége, aztán eltűnhet. Aminek egy hét múlva is kell, annak a hosszú távú memóriába kell kerülnie.",
          },
        ],
      },
      {
        id: "baddeley-modell",
        h2: "Hogyan épül fel: Baddeley munkamemória modellje",
        blocks: [
          {
            t: "p",
            text: "Az 1974-es modell a rendszert egy irányító részre és két tárolóra osztja. 2000-ben Baddeley hozzáadott egy negyedik összetevőt, az epizodikus puffert. Ma is ez a pszichológiai tankönyvek legismertebb modellje, és innen származik a szokásos magyarázat a kapacitás szűkösségére.",
          },
          {
            t: "table",
            caption: "Baddeley modelljének négy összetevője",
            head: ["Összetevő", "Mit csinál", "Példa"],
            rows: [
              ["Központi végrehajtó", "Irányítja a figyelmet, vált a feladatok között, eldönti, mi kerüljön a tárolókba. Maga szinte semmit nem tárol.", "Nem figyelni a rádióra, amíg a visszajárót számolja"],
              ["Fonológiai hurok", "Hangokat és szavakat tart néhány másodpercig, és fejben ismételve frissíti őket (belső hang).", "Suttogva ismételni egy telefonszámot"],
              ["Téri-vizuális vázlattömb", "Képeket, formákat és helyeket tart: a vizuális és téri memória.", "Elképzelni, hol parkol az autó, vagy fejben elforgatni egy alakzatot"],
              ["Epizodikus puffer (2000 óta)", "A hangot, a képet és a jelentést egy epizóddá köti össze, és hidat képez a hosszú távú memóriához.", "Felidézni egy rövid jelenetet: ki mit mondott és hol"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Baddeley modelljének vázlata: fent a központi végrehajtó, alatta a fonológiai hurok, az epizodikus puffer és a téri-vizuális vázlattömb, lent a hosszú távú memória",
            caption: "Baddeley többkomponensű modellje (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с венгерскими подписями: «Központi végrehajtó» сверху; «Fonológiai hurok», «Epizodikus puffer», «Téri-vizuális vázlattömb» в ряд; полоса «Hosszú távú memória» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Miért ez a felosztás? Mert a részek különböző módon zavarják egymást. Aki hangosan ismétel egy szót, sokkal rosszabbul jegyez meg egy szólistát, egy vizuális mintát viszont majdnem ugyanolyan jól. Egy mozgó pont követése a tekintettel viszont inkább a téri memóriát zavarja, mint a verbálisat. A következtetés: a **verbális** és a **téri-vizuális** anyagnak saját tárolója van, felettük közös irányítással.",
          },
        ],
      },
      {
        id: "rovid-tavu",
        h2: "Munkamemória és rövid távú memória: a különbség",
        blocks: [
          {
            t: "p",
            text: "Ezeket a memóriafajtákat gyakran összekeverik. Átfedik egymást, de nem ugyanazok. A rövid távú memória a **megtartásra** szolgál, a munkamemória a **megtartásra és feldolgozásra**, a hosszú távú memória a **megőrzésre**.",
          },
          {
            t: "table",
            head: ["", "Rövid távú", "Munka-", "Hosszú távú"],
            rows: [
              ["Mit csinál", "Rövid ideig megtart", "Megtart és feldolgoz", "Későbbre megőriz"],
              ["Meddig", "Másodpercekig", "Másodpercekig, amíg aktívan tartja", "Percektől egy életen át"],
              ["Mennyi fér bele", "Kevés elem", "Kevés elem (kb. 4 egység)", "Gyakorlati határt nem találtak"],
              ["Tipikus feladat", "7 számjegyet úgy ismételni, ahogy hallotta", "7 számjegyet visszafelé ismételni", "Felidézni, mit reggelizett tegnap"],
            ],
            note: "Sok kutató a rövid távú memóriát nem külön rendszernek, hanem a munkamemória „tároló részének” tekinti.",
          },
          {
            t: "cta",
            href: "/kognitiv-tesztek/memoriateszt",
            title: "Előre vagy visszafelé: próbálja ki mindkét módot",
            text: "A memóriatesztben vannak számjegyek, számjegyek visszafelé (épp a „piszkozat”) és egy tábla (téri). Két perc, regisztráció nélkül.",
            button: "A memóriateszthez",
          },
        ],
      },
      {
        id: "kapacitas",
        h2: "A kapacitás: mennyi fér az „íróasztalra”?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elem, George Miller klasszikus becslése (1956)" },
              { value: "≈ 4", label: "egység, Nelson Cowan becslése (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956-ban George Miller azt figyelte meg, hogy az emberek nagyjából **hét** elemet tartanak meg, plusz-mínusz kettőt: számjegyeket, betűket vagy szavakat. A „mágikus hetes szám” a pszichológia egyik legtöbbet idézett gondolata lett.",
          },
          {
            t: "p",
            text: "Később kiderült, hogy a hét nagyvonalú volt. Ha nem ismételheti fejben az elemeket, és nem csoportosíthatja őket nagyobb darabokba, a határ közelebb van a **három-öt egységhez**; Nelson Cowan így összegezte: négy körül. Egy egység bármi ismerős lehet: az M-Á-V-O-T-P hat betű, de csak két egység, ha MÁV-ként és OTP-ként olvassa.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Miért segít a csoportosítás",
            text: "Nem véletlen, hogy a telefon- és kártyaszámokat csoportokban nyomtatják. Egy hosszú sort ismerős darabokra vágni a legegyszerűbb módja annak, hogy több férjen ugyanarra a kis asztalra.",
          },
          {
            t: "p",
            text: "Meddig marad ott az információ? Ismétlés nélkül **néhány másodpercig**: amint a figyelem máshová fordul, a tartalom elhalványul, vagy kiszorítja valami új. Amíg ismétli, ott marad.",
          },
        ],
      },
      {
        id: "edzes",
        h2: "Edzhető? És hogyan?",
        blocks: [
          {
            t: "p",
            text: "Itt a népszerű cikkek és a kutatás útja elválik. Aki ilyen feladatokat gyakorol, biztosan jobb lesz **épp ezekben a feladatokban**. Hogy a haszon átterjed-e más dolgokra is, az a nyitott kérdés.",
          },
          {
            t: "compare",
            good: {
              title: "Amit az adatok igazolnak",
              items: [
                "Az edzés növeli a pontszámot a gyakorolt és a nagyon hasonló feladatokban (közeli transzfer).",
                "A technikák azonnal segítenek: csoportosítson, ismételjen fejben, jegyzeteljen.",
                "A tehermentesítés segít: minél kevesebb feladat verseng a figyelemért, annál több hely marad annak, ami számít.",
              ],
            },
            bad: {
              title: "Amit nem igazolnak",
              items: [
                "Hogy az ilyen edzés növeli az intelligenciát.",
                "Hogy megbízhatóan javítja az olvasást, a matekot vagy a jegyeket (távoli transzfer).",
                "Hogy a hatás sokáig tart, miután abbahagyja a gyakorlást.",
              ],
            },
          },
          {
            t: "p",
            text: "Monica Melby-Lervåg és kollégái két metaanalízise több tucat edzésvizsgálatot gyűjtött össze. Rövid távú fejlődést találtak hasonló feladatokban, de meggyőző hasznot nem az intelligenciára és más „távoli transzfer” képességekre. Ez illeszkedik a [memória javításáról és az agytorna-játékokról](/cikkek/memoria-javitasa) szóló tágabb vitához.",
          },
          { t: "h3", text: "Hogyan éljen egy kis „íróasztallal”" },
          {
            t: "steps",
            items: [
              { title: "Jegyzeteljen", text: "A listák, jegyzetek és vázlatok kiveszik a fejéből az információt, és helyet csinálnak a gondolkodásnak." },
              { title: "Csoportosítson", text: "Fogja össze a számokat, lépéseket és ötleteket néhány értelmes egységbe, ne sok apró darabba." },
              { title: "Egyszerre egy dolgot", text: "Minden váltásnál a központi végrehajtónak „újra kell töltenie” a feladatot. Segítenek az összpontosított munkablokkok, mint a [Pomodoro-technikában](/cikkek/pomodoro-technika)." },
              { title: "Ismételjen fejben", text: "A fejben ismétlés „frissen” tartja a fonológiai hurkot a szükséges másodpercekig." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "A kapacitása az életkorral fokozatosan változik, a fáradtság és a stressz pedig átmenetileg csökkenti. Ha a memóriaproblémák zavarják a mindennapjait, beszéljen a háziorvosával vagy egy szakemberrel: a játékok és a tesztek nem helyettesítik ezt a beszélgetést.",
          },
        ],
      },
      {
        id: "gyakorlatok",
        h2: "Gyakorlatok: érezze meg az „íróasztal” határait",
        blocks: [
          {
            t: "p",
            text: "A gyakorlatok nem építik át az agyat, de megérezteti Önnel, milyen kicsi az asztal, és edzik az összpontosítást. Mindegyik néhány percig tart.",
          },
          {
            t: "ul",
            items: [
              "**Számjegyek visszafelé:** nézzen meg egy számsort, és írja le hátulról előre. Válassza a „visszafelé” módot a [memóriatesztben](/kognitiv-tesztek/memoriateszt).",
              "**Helyek egy táblán:** megjegyezni, mely négyzetek villantak fel, és milyen sorrendben. Ezt teszi ugyanannak a tesztnek a táblás módja, és a Brainura alkalmazás „Memóriamátrix” játéka is ebből az ötletből indul.",
              "**A láthatatlan tárgy:** a „Légy” játékban képzeletben követi a mozgásokat, anélkül hogy látná őket.",
              "**Szabály a zavarással szemben:** a [Stroop-tesztben](/kognitiv-tesztek/stroop-teszt) a színt kell mondania, miközben a szó tolakszik, hogy elolvassák.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mi a munkamemória egyszerű szavakkal?",
        a: "Egy piszkozat a fejben: az a néhány dolog, amelyet épp most tart, hogy felhasználja, például egy szám, amelyet összead, vagy az út, amelyen halad.",
      },
      {
        q: "Ugyanaz a munkamemória, mint a rövid távú memória?",
        a: "Nem egészen. A rövid távú memória rövid ideig tartja az információt, a munkamemória megtartja, és lehetővé teszi, hogy dolgozzon vele. Sok kutató az elsőt a második részének tekinti.",
      },
      {
        q: "Mekkora egy szokásos munkamemória?",
        a: "A legtöbb felnőttnél nagyjából négy értelmes egység fér bele, ha nem ismételhet fejben és nem csoportosíthat. A régi „hét plusz-mínusz kettő” túl sok. Visszafelé ismételt számjegyeknél a legtöbb felnőtt 4–6-ig jut.",
      },
      {
        q: "Mi köze a munkamemóriának az intelligenciához?",
        a: "Összefüggenek: a nagyobb munkamemóriájú emberek átlagosan jobb eredményt érnek el az intelligenciateszteken is. De a munkamemória-feladatokon végzett edzés nem növeli az intelligenciát, ezt mutatják a metaanalízisek.",
      },
      {
        q: "Javítható a munkamemória?",
        a: "Konkrét feladatokban igen: gyakorlással nő a pontszám. Hogy az intelligenciát vagy a jegyeket növelné, azt a metaanalízisek szinte nem találják. A mindennapokban többet segít jegyzetelni, csoportosítani és egyszerre egy dolgot csinálni.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitiv-tesztek/memoriateszt", title: "Memóriateszt", body: "Számjegyek, számjegyek visszafelé és tábla: ismerje meg az emlékezeti terjedelmét." },
      { href: "/cikkek/memoria-javitasa", title: "A memória javítása", body: "Mit mutat valójában a kutatás az agytorna-játékokról." },
      { href: "/cikkek/pomodoro-technika", title: "Pomodoro-technika", body: "Időzítő és összpontosított munkablokkok: kevesebb feladatváltás." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Dunning-Kruger-hatás ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-hatas",
    name: "Dunning-Kruger-hatás",
    blurb: "Miért túl magabiztosak gyakran a kezdők, és miért tartják egyes kutatók statisztikai illúziónak a hatást.",
    title: "Dunning-Kruger-hatás: magyarázat, görbe és kritika",
    description:
      "A Dunning-Kruger-hatás egyszerűen: az 1999-es vizsgálat, a valódi grafikon a híres görbével szemben, a kritikák és egy mini-teszt, amelyet most elvégezhet.",
    h1: "Dunning-Kruger-hatás: mi ez, és tényleg létezik?",
    cluster: "Dunning-Kruger-hatás · Dunning-Kruger-effektus · Dunning-Kruger-görbe · Dunning-Kruger-szindróma",
    lead:
      "A Dunning-Kruger-hatás azt a megfigyelést írja le, hogy egy feladatban a leggyengébb eredményt elérők gyakran túlbecsülik magukat, a legjobbak pedig kissé alábecsülik. David Dunning és Justin Kruger egy 1999-es vizsgálatban írta le, és a hatás legalább annyira vitatott, amennyire híres.",
    takeaways: [
      "A lényeg: **minél kevesebbet tud valamiről, annál nehezebb észrevennie, milyen keveset tud**, mert ugyanazzal a képességgel ítéli meg a teljesítményt, amellyel létrehozza.",
      "Az 1999-es vizsgálatban a leggyengébb negyed átlagosan a **12. percentilis** körül volt, de magát a **62. percentilis** körülre helyezte.",
      "A híres görbe a „butaság csúcsával” és a „kétségbeesés völgyével” **nem a kutatásból származik**. A valódi grafikon egyszerűbb.",
      "Egyes kutatók a hatást **nagyrészt statisztikai műterméknek** tartják, mások valódi, de kisebb hatást találnak. Egy pontban egyetértenek: általában eltúlozzák.",
      "Végezze el a [lenti mini-tesztet](#onteszt): előbb tippelje meg az eredményét, aztán hasonlítsa össze.",
    ],
    sections: [
      {
        id: "mi-ez",
        h2: "Mi a Dunning-Kruger-hatás? Egyszerűen elmagyarázva",
        blocks: [
          {
            t: "p",
            text: "Röviden a Dunning-Kruger-hatás **gondolkodási torzítás az önértékelésben**, az önmagunk túlbecslésének egy sajátos formája. Aki nem ért egy készséghez, gyakran átlag felettinek ítéli az eredményét. A szerzők „kettős teherrel” magyarázták: ugyanaz a tudás kell egy feladat jó elvégzéséhez, mint ahhoz, hogy észrevegye, rosszul csinálja.",
          },
          {
            t: "p",
            text: "Nem az általános intelligenciáról van szó, és nem is „buta emberekről, akik okosnak hiszik magukat”. Mindannyian kezdők vagyunk a legtöbb területen. A jelenség azt írja le, hogyan tévedhet bárki önmagával kapcsolatban ott, ahol kevés a tapasztalata. Lent azt is megtalálja, mit lehet tenni ellene.",
          },
          {
            t: "quote",
            text: "A tudatlanság gyakrabban szül magabiztosságot, mint a tudás.",
            cite: "Charles Darwin, „Az ember származása” (1871): ezzel a mondattal kezdődik Kruger és Dunning cikke",
          },
          { t: "h3", text: "Példák a Dunning-Kruger-hatásra" },
          {
            t: "ul",
            items: [
              "**A frissen jogosítványt szerzett sofőrök** néhány hét után elég magabiztosnak érzik magukat a volán mögött: még nem találkoztak azokkal a helyzetekkel, amelyek az ellenkezőjét mutatnák.",
              "**Aki épp most tanult meg sakkozni**, legyőzi a barátait, és arra számít, hogy a klubban is nyer, ahol kiderül, mennyi mindent nem látott.",
              "**Egy új munkahelyen az első hónapban** a saját jelentés kitűnőnek tűnik; a tapasztalt kolléga olyan hiányokat lát, amelyeket egy újonc még nem láthat.",
              "**A másik oldal:** egy szakértőnek egy feladat mindenkinek könnyűnek tűnik, ezért csak kicsivel az átlag fölé helyezi magát.",
            ],
          },
        ],
      },
      {
        id: "vizsgalat",
        h2: "Honnan ered: az 1999-es vizsgálat",
        blocks: [
          {
            t: "p",
            text: "1999-ben Justin Kruger és David Dunning a Cornell Egyetemről közzétette az „Unskilled and Unaware of It” („Ügyetlenek, és nem is tudnak róla”) című cikket. Négy vizsgálatban egyetemisták végeztek teszteket **humorból, logikából és angol nyelvtanból**, majd megbecsülték, mennyire teljesítettek jól a többiekhez képest.",
          },
          {
            t: "p",
            text: "Dunning elmondása szerint az ötlet egy 1995-ös hírből indult: egy bankrabló citromlével kente be az arcát, abban a hitben, hogy így láthatatlan lesz a kamerák számára. A történet megragadó, de a kutatás hétköznapi egyetemistákról és hétköznapi tesztekről szól.",
          },
          {
            t: "bars",
            title: "A leggyengébb negyed Kruger és Dunning vizsgálatában (1999)",
            unit: "percentilis",
            items: [
              { label: "Valódi eredményük", value: 12 },
              { label: "Ahová magukat helyezték", value: 62, highlight: true },
            ],
            note: "A vizsgálatok átlaga, ahogy a cikk összefoglalójában szerepel. A legjobbak éppen ellenkezőleg, kissé alábecsülték a helyüket.",
          },
          {
            t: "p",
            text: "Az egyik kísérletben egy rövid logikai tréning a leggyengébb résztvevőknél az eredményt és az önértékelés pontosságát is javította. Ez a szerzők fő érve amellett, hogy a túlbecslés a képesség hiányából fakadt, nem abból a vágyból, hogy jónak látsszanak.",
          },
        ],
      },
      {
        id: "gorbe",
        h2: "Dunning-Kruger-görbe: a valódi és a híres",
        blocks: [
          {
            t: "p",
            text: "Ha a hatás grafikonját keresi, egy látványos görbét talál: a magabiztosság felmegy a „butaság csúcsáig”, lezuhan a „kétségbeesés völgyébe”, és lassan emelkedik a szakértelem felé. Szép kép a tanulásról, de **a kutatás mást talált**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "A kutatás kimutatta, hogy a magabiztosság előbb meredeken nő, aztán összeomlik.",
                fact: "Mindenkit egyszer mértek. A grafikon két vonalat mutat négy képességcsoporton át: a valódi eredmény meredeken emelkedik, az önértékelés enyhén. A vonalak keresztezik egymást; nincs se csúcs, se völgy.",
              },
              {
                myth: "A kezdők jobbnak hiszik magukat a szakértőknél.",
                fact: "A leggyengébbek az átlag fölé helyezték magukat, de még így is lejjebb, mint ahová a legjobbak helyezték magukat.",
              },
              {
                myth: "A hatás bizonyítja, hogy a magabiztos emberek hozzá nem értők.",
                fact: "Csoportokban megfigyelt tendenciát ír le, nem szabályt egyénekre. Sok magabiztos ember hozzáértő, sok kezdő szerény.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Két vonal négy negyeden át: a valódi percentilis meredeken emelkedik kb. 12-ről 86-ra, az önértékelés enyhén kb. 60-ról 75-re",
            caption: "Az eredeti grafikon formája: a valódi eredmény és az önértékelés képességnegyedenként.",
            brief: "Тот же график, что в EN, с венгерскими подписями: ось X — «Leggyengébb negyed», «2.», «3.», «Legjobb negyed»; линии «Valódi eredmény» и «Önértékelés». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "letezik",
        h2: "Tényleg létezik a Dunning-Kruger-effektus?",
        blocks: [
          {
            t: "p",
            text: "Ez a legfontosabb kérdés a Dunning-Kruger-hatás kapcsán, és az őszinte válasz: **részben, és kisebb, mint ahogy általában mondják**.",
          },
          { t: "h3", text: "Az „inkább statisztika” érv" },
          {
            t: "p",
            text: "2016-ban és 2017-ben Edward Nuhfer és kollégái valódi önértékelések helyett **véletlen számokat** használtak. Az 1999-es módon ábrázolva a tiszta zaj is nagyon hasonló képet adott: a gyenge csoport „túlbecsül”, az erős „alábecsül”. Két hétköznapi jelenség elég hozzá: a regresszió az átlag felé (a szélsőséges eredmények részben a szerencsén múlnak) és az a szokás, hogy szinte mindenki kicsit az átlag fölé helyezi magát.",
          },
          {
            t: "p",
            text: "2020-ban Gilles Gignac és Marcin Zajenkowski olyan módszerekkel tesztelte a hipotézist, amelyek elkerülik ezt a csapdát, intelligenciatesztek adatain. A következtetésük: a hatás **nagyrészt** műtermék, a valódi része legfeljebb kicsi.",
          },
          { t: "h3", text: "A „marad valami valódi” érv" },
          {
            t: "p",
            text: "2021-ben Rachel Jansen, Anna Rafferty és Tom Griffiths új adatokat gyűjtött nyelvtani és logikai tesztekből, és olyan modellt épített, amely számol a zajjal és az „átlag felett vagyok” szokással. A két magyarázat nem volt elég: a leggyengébbeket ráadásul **kevésbé befolyásolták a jelzések** arról, hogyan teljesítettek.",
          },
          {
            t: "compare",
            good: {
              title: "Ami igazolódik",
              items: [
                "Az emberek általában pontatlanul ítélik meg a saját eredményeiket.",
                "A leggyengébbeknél az önértékelés átlagosan túl magas.",
                "A visszajelzés és a tanulás pontosabbá teszi az önértékelést.",
              ],
            },
            bad: {
              title: "Ami nem igazolódik",
              items: [
                "A látványos görbe a „butaság csúcsával”.",
                "Hogy a legkevésbé hozzáértők a legmagabiztosabbak.",
                "A konkrét emberekre ragasztott címkék.",
              ],
            },
          },
          { t: "h3", text: "A „Dunning-Kruger-szindróma”: betegség?" },
          {
            t: "p",
            text: "Nem. A „Dunning-Kruger-szindróma” kifejezést gyakran használják, de nem diagnózis, és egyetlen orvosi besorolásban sem szerepel. Csoportadatokban megfigyelt jelenség arról, mennyire pontosan ítéljük meg a képességeinket, nem valakinek a zavara.",
          },
        ],
      },
      {
        id: "onteszt",
        h2: "Mérje fel a saját képességét: mini-teszt",
        blocks: [
          {
            t: "p",
            text: "Egy csoportszintű jelenséget nem lehet egyetlen emberen megismételni, de az ötletet meg lehet érezni: a „jól ment” benyomás nem mindig esik egybe az eredménnyel. Tippeljen, mielőtt meglátja az első kérdést.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "munkahelyen",
        h2: "Önértékelés a munkahelyen: hogyan ne essen csapdába",
        blocks: [
          {
            t: "p",
            text: "Hogyan ne tévessze össze a magabiztosságot a hozzáértéssel? Állásinterjún és a munkában a jelenséget általában másoknál keressük, de hasznosabb magunknál keresni. A jelöltek vagy kollégák önértékelését jobb egy gyakorlati feladattal összevetni, mint a mutatott magabiztossággal: a magabiztosság és a hozzáértés gyengébben függ össze, mint gondolnánk.",
          },
          {
            t: "steps",
            items: [
              { title: "Hasonlítsa össze valami külsővel", text: "Számokkal, határidőkkel, egy második véleménnyel. A biztonságérzet információ, nem bizonyíték." },
              { title: "Kérjen konkrét visszajelzést", text: "A „Min változtatna?” többet ad, mint a „Jó volt?”." },
              { title: "Előbb az alapok, aztán az ítélet", text: "Már egy rövid logikai tréning is pontosabbá tette az 1999-es résztvevők önértékelését." },
              { title: "Gondoljon a fordított csapdára is", text: "A hozzáértő emberek gyakran alábecsülik magukat. A jó eredmények ellenére érzett csalónak lenni érzés az imposztor-szindróma: egy másik jelenség." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ez csak egy a gondolkodás vakfoltjai közül. Egy másikat a [Stroop-tesztben](/kognitiv-tesztek/stroop-teszt) érezhet meg: ha ismeri a trükköt, a szó attól még lelassítja.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mit jelent egyszerű szavakkal a Dunning-Kruger-hatás?",
        a: "Aki még keveset tud valamiről, gyakran túlbecsüli magát, többek között azért, mert a hibákat csak ugyanazzal a képességgel veheti észre, amellyel elkerüli őket.",
      },
      {
        q: "Mi egy példa a jelenségre?",
        a: "Egy frissen jogosítványt szerzett sofőr, aki néhány hét után mesternek érzi magát a volán mögött; egy kezdő sakkozó, aki biztos benne, hogy a klubban is nyer; egy új kolléga, aki büszke egy olyan jelentésre, amelynek a hiányait még nem látja. Csoportokban megfigyelt tendencia, nem diagnózis, és nem ok a címkézésre.",
      },
      {
        q: "Tényleg létezik a hatás?",
        a: "Részben. A szimulációk szerint a klasszikus kép nagyrészt a statisztikai zajból és abból a szokásból fakad, hogy az átlag fölé helyezzük magunkat. Egyes vizsgálatok mégis valódi, kisebb hatást találnak a leggyengébbeknél.",
      },
      {
        q: "A Dunning-Kruger-szindróma betegség?",
        a: "Nem. A „szindróma” csak a jelenség népszerű neve; nem diagnózis, és nem szerepel az orvosi besorolásokban.",
      },
      {
        q: "Létezik a Dunning-Kruger-görbe a „butaság csúcsával”?",
        a: "Nem. Népszerű illusztráció, nem az 1999-es vizsgálat eredménye: mindenkit egyszer mértek, és a grafikonon nincs se csúcs, se völgy.",
      },
      {
        q: "Mit lehet tenni ellene?",
        a: "Összevetni a „jól ment” érzést egy objektív eredménnyel, konkrét visszajelzést kérni, és megtanulni az alapokat, mielőtt a saját munkáját megítéli.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitiv-tesztek/stroop-teszt", title: "Stroop-teszt", body: "Hogyan győzi le az automatikus olvasás a szándékot." },
      { href: "/cikkek/memoria-javitasa", title: "A memória javítása", body: "Még egy népszerű állítás az adatokkal szembesítve." },
      { href: "/cikkek/munkamemoria", title: "Munkamemória", body: "A kis piszkozat, amelyen minden gondolat áthalad." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Pomodoro-technika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-technika",
    name: "Pomodoro-technika",
    blurb: "Ingyenes online pomodoro időzítő, és hogyan működik a módszer: lépések, tanulás, kutatások a szünetekről.",
    title: "Pomodoro-technika: online pomodoro időzítő és útmutató",
    description:
      "Ingyenes pomodoro időzítő regisztráció nélkül: 25 perc munka, 5 perc szünet, hosszú szünet 4 kör után. Hogyan működik a Pomodoro-technika.",
    h1: "A Pomodoro-technika és a pomodoro időzítő",
    cluster: "Pomodoro-technika · pomodoro időzítő · Pomodoro-módszer · tanulás",
    lead:
      "Nyomja meg az „Indítás” gombot, és dolgozzon 25 percig egyetlen dolgon. Amikor az időzítő megszólal: 5 perc szünet. Négy kör után hosszabb a szünet. Ez az egész Pomodoro-technika; a lenti időzítő számol Ön helyett, ingyen és regisztráció nélkül.",
    tool: "pomodoro-timer",
    takeaways: [
      "A **Pomodoro-módszer** **25 perces blokkokra** („pomodorókra”) osztja a munkát **5 perces szünetekkel**, és minden negyedik blokk után **15–30 perces szünettel**.",
      "**Francesco Cirillo** találta ki az 1980-as évek végén: egyetemistaként egy paradicsom alakú konyhai órával mérte a tanulását.",
      "Főleg így működik: könnyebb belekezdeni, a figyelmet jobban védi a zavaró tényezőktől, a szünetek pedig a kimerülés előtt jönnek.",
      "Magáról a módszerről kevés a közvetlen kutatás, de a szünetekről szólók alátámasztják az ötletet: a rövid, tervezett szünetek segítenek fenntartani a figyelmet, és csökkentik a fáradtságot.",
      "A 25 perc kiindulópont, nem szabály. Az időtartamokat az időzítő beállításaiban módosíthatja.",
    ],
    sections: [
      {
        id: "mi-ez",
        h2: "Mi a Pomodoro-technika?",
        blocks: [
          {
            t: "p",
            text: "Ez egy **időbeosztási módszer**, amely időzítővel mért rövid, összpontosított munkablokkokra épül. Egy homályos „egész nap a jelentésen” helyett egyetlen ígéretet tesz magának: 25 perc, és csak ez a feladat.",
          },
          {
            t: "steps",
            items: [
              { title: "Válasszon feladatot", text: "Döntse el, mire szól ez a pomodoro. Egyetlen dologra, elég kicsire ahhoz, hogy azonnal belekezdhessen." },
              { title: "Dolgozzon 25 percig", text: "Indítsa el az időzítőt, és ne hagyja, hogy bármi elvonja a figyelmét, amíg meg nem szólal. Ha más jut eszébe, jegyezze fel, és térjen vissza a feladathoz." },
              { title: "5 perc szünet", text: "Álljon fel, nyújtózzon, nézzen ki az ablakon, igyon egy pohár vizet. Ideális esetben a képernyőtől távol." },
              { title: "Minden negyedik pomodoro után hosszú szünet", text: "15–30 perc. Aztán új kör." },
            ],
          },
          { t: "h3", text: "Miért hívják Pomodoro-technikának?" },
          {
            t: "p",
            text: "A pomodoro olaszul **paradicsomot** jelent. Francesco Cirillo az 1980-as évek végén, olaszországi egyetemistaként találta ki a módszert. Hogy rávegye magát a tanulásra, felhúzott egy paradicsom alakú konyhai órát, és megfogadta, hogy nem hagyja magát elterelni, amíg meg nem szólal. A név rajta maradt a módszeren és minden 25 perces blokkon, ezért mondja mindenki olaszul, hogy „pomodoro”.",
          },
        ],
      },
      {
        id: "idozito",
        h2: "Hogyan használja a pomodoro időzítőt",
        blocks: [
          {
            t: "ul",
            items: [
              "Az **Indítás / Szünet** elindítja az aktuális blokkot. Az idő a böngészőfülön is látszik, így átválthat a munkaablakra.",
              "A **Kihagyás** a következő blokkra lép, a **Visszaállítás** elölről kezdi az aktuális blokkot.",
              "A **Beállításokban** módosíthatja a munka, a rövid és a hosszú szünet hosszát, valamint a hosszú szünet előtti pomodorók számát (például 50/10).",
              "Egy blokk végén halk jelzés szól. Az óra alatti pontok mutatják, hol tart a körben, a számláló pedig a mai pomodorókat.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "A fül maradhat a háttérben: az időzítő a befejezés időpontjából számol, nem lépésről lépésre, így akkor sem késik, ha a fül rejtve van.",
          },
        ],
      },
      {
        id: "miert-mukodik",
        h2: "Jó a Pomodoro-módszer? Miért működik",
        blocks: [
          {
            t: "p",
            text: "Magáról a módszerről meglepően kevés a kutatás. De minden része a figyelem egy ismert problémáját kezeli: ezért tekintik gyakran a halogatás egyszerű ellenszerének.",
          },
          {
            t: "table",
            head: ["Probléma", "Mit tesz a módszer"],
            rows: [
              ["Nehéz belekezdeni egy nagy feladatba", "A 25 perc kicsi és konkrét ígéret; könnyebb elkezdeni, mint azt, hogy „befejezem a jelentést”."],
              ["Folytonos zavaró tényezők", "Ami elvonja a figyelmét, azt későbbre feljegyzi, ahelyett hogy azonnal megcsinálná: a figyelem egy feladatnál marad."],
              ["A figyelem idővel lankad", "A szünetek terv szerint jönnek, a kimerülés előtt, nem utána."],
              ["Váltás a feladatok között", "Egy feladat pomodorónként: kevesebb költséges váltás. Minden váltás arra kényszeríti a [munkamemóriát](/cikkek/munkamemoria), hogy újratöltse a feladatot."],
              ["Az idő észrevétlenül elrepül", "A pomodorók száma megmutatja, valójában mennyi ideig tartanak a dolgok, és könnyebb lesz tervezni."],
            ],
          },
          { t: "h3", text: "Mit mondanak a kutatások a szünetekről" },
          {
            t: "p",
            text: "Egy 2011-es vizsgálatban Atsunori Ariga és Alejandro Lleras egy csoportnak 50 perces egyhangú feladatot adott, amely folyamatos figyelmet kívánt. Ilyen időtartam alatt a teljesítmény általában romlik. Azoknál, akik közben kétszer röviden egy másik feladatra váltottak, **nem romlott**. A szerzők magyarázata: egy rövid szünet lehetővé teszi, hogy az agy „újraindítsa” a célt, és a figyelem nem tompul el.",
          },
          {
            t: "p",
            text: "Egy 2023-as vizsgálatban Felicitas Biwer és kollégái a **rögzített szüneteket**, mint a Pomodoro-módszerben, azokkal a szünetekkel hasonlították össze, amelyeket a diákok akkor tartottak, amikor akartak. Rögzített szünetekkel a diákok **kevesebb fáradtságról, több összpontosításról és nagyobb motivációról** számoltak be, és nagyjából ugyanannyit dolgoztak.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Az adatok tehát az általános ötletet támasztják alá, a rövid, rendszeres szüneteket, nem a pontos számokat. A 25. percben semmi varázslatos nem történik.",
          },
        ],
      },
      {
        id: "tanulas",
        h2: "Pomodoro-technika a tanuláshoz",
        blocks: [
          {
            t: "p",
            text: "Hogyan tanuljon ezzel a módszerrel? Elsőként az egyetemisták próbálták ki, és jól illik a tanuláshoz: sokat ül, minden eltereli a figyelmét, a legnehezebb pedig elkezdeni. Nem ígérjük, hogy „kétszer gyorsabban tanul”: a módszer nem gyorsítja a megértést, de segít gyakrabban nekilátni a munkának és kevesebbet kalandozni.",
          },
          {
            t: "ul",
            items: [
              "**Tervezzen pomodorókban:** a „két pomodoro a harmadik fejezetre, egy a feladatokra” könnyebben betartható, mint az „átismétlem a biológiát”.",
              "**Legalább egy pomodorót a tudása ellenőrzésére.** Kérdésekre emlékezetből válaszolni többet segít a memóriának, mint az újraolvasás.",
              "**A szünetben pihenjen valóban.** A telefonos hírfolyam az agynak szintén munka; egy rövid séta vagy egy pohár víz jobban „újraindít”.",
              "**Ossza el egy tantárgy pomodoróit több napra**, ahelyett hogy egy estébe zsúfolná őket.",
              "**A telefon a 25 perc alatt másik szobában.** A zavaró tényezők elleni legegyszerűbb szabály, amely valóban működik.",
            ],
          },
          {
            t: "p",
            text: "Hány pomodoro naponta? Nincs rögzített szám: szellemi munkánál sokan napi 6–10-et csinálnak, de kezdje néhánnyal, és nézze meg, hányat bír a minőség romlása nélkül.",
          },
        ],
      },
      {
        id: "munkaban",
        h2: "A Pomodoro-módszer a munkában",
        blocks: [
          {
            t: "p",
            text: "A munkahelyen a legnagyobb ellenség a megszakítás: üzenetek, hívások, „csak egy gyors kérdés”. Egy folyamatban lévő pomodoro jogos ok arra, hogy kicsit később válaszoljon.",
          },
          {
            t: "compare",
            good: {
              title: "Illik hozzá",
              items: [
                "Szövegek, kód, elemzések, tervezés: elmélyült munka egyetlen feladaton.",
                "Dolgok, amelyeket folyton halogat.",
                "Apróságok egy csokorban: egy pomodoro az összes e-mailre.",
              ],
            },
            bad: {
              title: "Nem illik hozzá",
              items: [
                "Megszakításokból álló munka (ügyfélszolgálat, ügyelet).",
                "Egy óránál tovább tartó elmélyült munka: egy hosszabb blokk jobban illhet.",
                "Megbeszélések és csapatmunka.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro vagy időblokkok a naptárban? Az egyik nem zárja ki a másikat. A blokkok azt határozzák meg, **mit** csinál a nap melyik részében, a pomodorók azt, **hogyan** dolgozik egy blokkon belül.",
          },
        ],
      },
      {
        id: "hibak",
        h2: "Gyakori hibák, és hogyan igazítsa magához a módszert",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Pontosan 25 percnek kell lennie.", fact: "A 25/5 Cirillo alapbeállítása. Sokaknak jobban megy az 50/10 vagy a 15/3. A rögzített blokk és a valódi szünet számít." },
              { myth: "Ha kihagyja a szünetet, időt nyer.", fact: "A szünetek a módszer részei. Nélkülük a figyelem már a második órában elhomályosul." },
              { myth: "Egy megszakított pomodoro is számít.", fact: "Az eredeti módszerben egy megszakított pomodoro nem számít: elölről kezdi. A számláló a valódi összpontosítási időt mutatja." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Néha felmerül, hogy segít-e a módszer ADHD esetén. Sok embernek jól jönnek az időzítős blokkok, de az ADHD-val kapcsolatos kérdéseket jobb szakemberrel megbeszélni.",
          },
          {
            t: "cta",
            href: "/kognitiv-tesztek/schulte-tabla",
            title: "Melegítse be a figyelmét",
            text: "Egy perc a Schulte-táblával jó módja annak, hogy ráhangolódjon a munka ritmusára az első pomodoro előtt.",
            button: "A Schulte-táblához",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Miért éppen 25 perc?",
        a: "Francesco Cirillo így döntött: elég hosszú ahhoz, hogy haladjon, és elég rövid ahhoz, hogy könnyű legyen elkezdeni. Nincs kutatás, amely szerint a 25 perc ideális lenne: igazítsa az időtartamot ahhoz, ami Önnek megfelel.",
      },
      {
        q: "Hány pomodoro naponta?",
        a: "Nincs rögzített szám. Szellemi munkánál sokan napi 6–10 pomodoróig jutnak; kezdje néhánnyal, és nézze meg, hányat bír a minőség romlása nélkül.",
      },
      {
        q: "Mit csináljon az 5 perces szünetben?",
        a: "Azt, ami helyreállítja a figyelmét: álljon fel, nyújtózzon, sétáljon egy kicsit, igyon vizet, nézzen a távolba. Új feladatba kezdeni vagy elmerülni az üzenetekben nem jó ötlet.",
      },
      {
        q: "Mit tegyen, ha valaki megszakítja egy pomodoro közepén?",
        a: "Ha várhat, jegyezze fel, és térjen vissza a feladathoz. Ha nem, állítsa le a pomodorót, intézze el a dolgot, és indítson egy újat.",
      },
      {
        q: "Melyik a legjobb pomodoro időzítő?",
        a: "Az, amelyik nem vonja el a figyelmet: egy kattintás az indításhoz, halk jelzés és állítható időtartamok. Az ezen az oldalon lévő időzítő pontosan ezt teszi, ingyen és fiók nélkül.",
      },
      {
        q: "Működik ez a pomodoro időzítő internet nélkül?",
        a: "Igen. Ha az oldal egyszer megnyílt, a böngészőfülön működik, fiók nélkül. A beállítások és a mai számláló az Ön böngészőjében maradnak.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitiv-tesztek/schulte-tabla", title: "Schulte-tábla", body: "Keresse meg a számokat sorban, anélkül hogy elvenné a tekintetét a középről." },
      { href: "/logikai-jatekok/bourdon-teszt", title: "Bourdon-teszt", body: "Keresse meg és számolja meg a célpontokat: a tartós figyelem klasszikusa." },
      { href: "/cikkek/munkamemoria", title: "Munkamemória", body: "Miért eszi meg a figyelmet a feladatok közötti váltás." },
    ],
    published: "2026-12-03",
  },
];
