// České články (02.12.2026): rychločtení, trénink paměti. Článek o průměrné rychlosti čtení v češtině není:
// chybí česká norma IReST a hledanost je minimální (10/měs.). Jádra — docs/growth/seo/pages/learn/<key>.cs.md.
// Fakta a zdroje jako EN; čísla o čtení jsou anglická a tak jsou i označena.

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

export const CS_ARTICLES: Article[] = [
  // ───────────────────────── Rychločtení ─────────────────────────
  {
    key: "speed-reading",
    slug: "rychlocteni",
    name: "Rychločtení",
    blurb: "Funguje rychločtení? Co říká výzkum a jak doopravdy číst rychleji.",
    title: "Rychločtení: techniky, cvičení a co opravdu funguje",
    description:
      "Rychločtení podle výzkumu: co dokážou jednotlivé techniky a jak číst rychleji, aniž byste méně rozuměli. S přehledem technik a cvičení.",
    h1: "Rychločtení: co opravdu funguje",
    cluster: "rychločtení · jak číst rychleji · rychločtení cvičení",
    lead:
      "Rychločtení přináší málo: tréninkem budete číst o něco rychleji, ale několikrát rychleji jen za cenu porozumění. Tady stručně proč, které techniky vědci ověřovali a co skutečně pomáhá číst rychleji.",
    takeaways: [
      "Oči po řádku neklouzají, **skáčou a zastavují se**; čtete během zastávek, z nichž každá trvá asi čtvrt sekundy.",
      "Ostře vidíte jen malé okénko: asi **14–15 písmen** vpravo od bodu, kam se díváte (měřeno v angličtině). Žádné cvičení ho znatelně nerozšíří.",
      "Při rychlosti hodně nad normálem **klesá porozumění**: hlavní závěr velkého přehledu z roku 2016.",
      "Skutečně pomáhají nenápadné věci: víc číst, rozšiřovat slovní zásobu a znalosti, vědomě přelétat text, odstranit rozptýlení.",
    ],
    sections: [
      {
        id: "jak-cteme",
        h2: "Jak čtení doopravdy funguje",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "trvá běžná zastávka pohledu: tehdy čtete" },
              { value: "7–9", label: "písmen je typický skok oka v angličtině" },
              { value: "14–15", label: "písmen vpravo oko rozezná ostře (angličtina)" },
            ],
          },
          {
            t: "p",
            text: "Oči postupují po řádku rychlými skoky, **sakádami**, a zastavují se ve **fixacích**. Během skoku nevidíme skoro nic; čteme během zastávek. Zkušený čtenář udělá několik fixací za sekundu.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Schéma pohybů očí po řádku: fixace jako body, sakády jako šipky, jeden návrat zpět",
            caption: "Fixace (body) a sakády (šipky) na řádku textu. Občas se pohled vrátí: to je regrese.",
            brief: "Схема 16:9: строка чешского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-чешски: fixace, sakáda, regrese.",
          },
          {
            t: "p",
            text: "Při každé fixaci je ostrá jen malá oblast: v měřeních na angličtině asi 14–15 písmen vpravo od bodu a pár vlevo. Mimo ni jsou slova příliš rozmazaná, aby se dala poznat. Tato hranice oka je hlavním důvodem, proč velké sliby kurzů narážejí na zeď.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Asi 10–15 % pohybů očí při čtení míří **zpět**. Tyto regrese obvykle nastávají, když něčemu nerozumíte. Patří k práci porozumění, nejsou to zlozvyky na odnaučení.",
          },
        ],
      },
      {
        id: "techniky",
        h2: "Techniky rychločtení: co říká výzkum",
        blocks: [
          {
            t: "p",
            text: "V roce 2016 skupina předních výzkumníků čtení důkladně porovnala sliby rychločtení a jeho kurzů s výzkumem. Takhle dopadly nejoblíbenější techniky.",
          },
          {
            t: "table",
            head: ["Technika", "Co slibuje", "Co ukazuje výzkum"],
            rows: [
              ["**Čtení s prstem nebo ukazovátkem**", "Oči se posouvají plynule", "Pomáhá držet tempo a pozornost. Důkaz, že tak čtete několikrát rychleji s plným porozuměním, není."],
              ["**Celý řádek jedním pohledem**", "Využít periferní vidění a pobrat víc", "Ostré okénko je malé. Slova mimo něj nepoznáte: „vidět“ neznamená číst."],
              ["**Vypnout vnitřní hlas**", "Subvokalizace brzdí", "Vnitřní hlas porozumění spíš pomáhá, hlavně u těžkých textů."],
              ["**Aplikace po jednom slově** (RSVP)", "Žádné zbytečné pohyby očí", "Berou možnost vrátit se a porozumění těžkým textům klesá."],
              ["**Přelétání textu**", "Číst jen to důležité", "Legitimní strategie, pokud víte, že rychlost směňujete za detaily."],
            ],
          },
          {
            t: "compare",
            good: { title: "Obstojí", items: ["Přelétat text, když jde jen o podstatu", "Ukazovátko, které drží pozornost u stránky", "Prohlédnout si nadpisy před čtením"] },
            bad: { title: "Neobstojí", items: ["Třikrát rychleji se stejným porozuměním", "Cvičení na „vidění“ celé stránky naráz", "Vypnout vnitřní hlas"] },
          },
        ],
      },
      {
        id: "jak-cist-rychleji",
        h2: "Jak číst rychleji: co opravdu pomáhá",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Čtěte víc a pestře", text: "Zkušení čtenáři jsou rychlí hlavně proto, že slova poznávají okamžitě. A to proto, že je už mnohokrát viděli." },
              { title: "Rozšiřujte slovní zásobu", text: "Každé neznámé slovo je malá zastávka. Méně zastávek, rychlejší čtení." },
              { title: "Budujte znalosti o tématu", text: "Známá témata čtete rychleji a lépe jim rozumíte: je v nich méně nového ke zpracování." },
              { title: "Předem se rozhlédněte", text: "Prohlédněte si nadpisy, první odstavec a závěr. Když víte, kam text míří, čte se snáz." },
              { title: "Přelétejte vědomě", text: "U mnoha běžných textů je přelétání přesně to, co potřebujete. Důležité je poctivě vědět, že přelétáte." },
              { title: "Odstraňte rozptýlení", text: "Číst znovu, protože pozornost odplula, stojí víc, než kolik dá jakákoli technika očí." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Porovnávejte „před“ a „po“ v rychlosti **i** porozumění: vezměte text podobné obtížnosti, změřte čas, spočítejte slova za minutu a přečtené shrňte. Po měsíci pravidelného čtení to zopakujte.",
          },
        ],
      },
      {
        id: "cviceni",
        h2: "Rychločtení cvičení: Schulteho tabulky a další trénink",
        blocks: [
          {
            t: "p",
            text: "Schulteho tabulky a podobná online cvičení jsou součástí mnoha kurzů rychlého čtení. Jsou zábavným a měřitelným rozehřátím pozornosti a v tabulce opravdu zrychlíte. Data ale neukazují, že by se tím zlepšilo čtení s plným porozuměním. Cvičte tedy pro radost ze cvičení samotného.",
          },
          {
            t: "cta",
            href: "/kognitivni-testy/schulteho-tabulka",
            title: "Schulteho tabulka online",
            text: "Najděte čísla od 1 do 25 popořadě co nejrychleji. Tabulky 3×3 až 7×7.",
            button: "Hrát",
          },
        ],
      },
      {
        id: "myty",
        h2: "Funguje rychločtení? Mýty a fakta",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Se správnými technikami přečtete 1000 slov za minutu a všemu porozumíte.", fact: "Když rychlost vystoupá hodně nad normál, porozumění klesá. Při velmi vysokých rychlostech jde o přelétání." },
              { myth: "Vracet se v řádku je zlozvyk.", fact: "Regrese patří k normálnímu čtení: pomáhají opravit nedorozumění." },
              { myth: "Aplikace, které ukazují slova po jednom, jsou zkratkou k lepšímu čtení.", fact: "Berou možnost vrátit se a těžkým textům rozumíte hůř." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Co je rychločtení?", a: "Soubor technik, které slibují výrazně zrychlit čtení: ukazovátko, čtení celých řádků, vypnutí subvokalizace, zobrazování slov po jednom. Kurzy slibují násobek běžné rychlosti." },
      { q: "Funguje rychločtení?", a: "Číst tréninkem o něco rychleji: ano. Několikrát rychleji se stejným porozuměním: ne. Výzkum ukazuje, že při velmi vysokých rychlostech lidé text přelétají." },
      { q: "Jak číst rychleji?", a: "Víc číst, rozšiřovat slovní zásobu a znalosti, předem se podívat na strukturu textu, vědomě přelétat tam, kde jde jen o podstatu, a odstranit rozptýlení. Techniky očí přidají málo." },
      { q: "Mají cvičení na rychločtení smysl?", a: "Cvičení očí a Schulteho tabulky vás zrychlí v těchto cvičeních samotných. Data o tom, že by znatelně zrychlila čtení s plným porozuměním, nejsou." },
      { q: "Mám vypnout vnitřní hlas?", a: "Výzkum ukazuje, že vnitřní hlas pomáhá porozumění, hlavně u těžkých textů. Kdo ho potlačí, obvykle platí porozuměním." },
      { q: "Jaký výsledek je realistický?", a: "Pohodlně číst v horní části běžného rozpětí s plným porozuměním. Pravidelné čtení a bohatá slovní zásoba tam většinu lidí časem dovedou." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitivni-testy/schulteho-tabulka", title: "Schulteho tabulka online", body: "Trénink pozornosti, který mají kurzy rychločtení rády." },
      { href: "/clanky/trenink-pameti", title: "Trénink paměti", body: "Co funguje a co ne, podle výzkumu." },
      { href: "/logicke-hry/zrcadlove-pismo", title: "Zrcadlové písmo", body: "Přečtěte zrcadlený text a odpovězte na otázku." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Trénink paměti ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "trenink-pameti",
    name: "Trénink paměti",
    blurb: "Co výzkum potvrzuje, jestli logické hry pomáhají a které návyky fungují nejlíp.",
    title: "Trénink paměti: co funguje a co ne",
    description:
      "Trénink paměti a jak zlepšit paměť: co potvrzuje výzkum (spánek, zkoušení se, rozložené opakování, pohyb) a jestli pomáhají logické hry.",
    h1: "Trénink paměti: co funguje a co ne",
    cluster: "trénink paměti · jak zlepšit paměť · jak trénovat paměť · cvičení paměti",
    lead:
      "Trénink paměti funguje nejlépe se spánkem, zkoušením se místo opakovaného čtení, rozloženým opakováním a pravidelným pohybem. Logické hry vás zlepší ve hře samotné, ale pro paměť v běžném životě udělají málo.",
    takeaways: [
      "**Spánek** upevňuje vzpomínky; nedostatek spánku spolehlivě zhoršuje pozornost i učení.",
      "**Zkoušet se** (vybavovat si místo znovu číst) pomáhá paměti víc než opakované čtení.",
      "**Rozložené opakování** během několika dnů poráží biflování všeho najednou.",
      "**Aerobní pohyb** souvisí u starších lidí s lepší pamětí.",
      "**Logické hry** spolehlivě zlepší skóre ve hře, ale pro každodenní paměť udělají málo: tři velké zdroje se na tom shodují.",
    ],
    sections: [
      {
        id: "co-funguje",
        h2: "Trénink paměti: co je prokázané",
        blocks: [
          {
            t: "table",
            head: ["Návyk", "Proč pomáhá", "Jak začít"],
            rows: [
              ["**Spánek**", "Upevňování vzpomínek probíhá z velké části ve spánku; málo spánku zhoršuje pozornost i učení", "Chodit spát v pravidelnou dobu, hlavně před dny, kdy se učíte"],
              ["**Zkoušet se**", "Vybavování informace pomáhá paměti víc než její opakované čtení", "Po přečtení zavřít knihu a zapsat, co si pamatujete"],
              ["**Rozložené opakování**", "Opakování během několika dnů funguje líp než učení všeho naráz", "Zopakovat po dni, po pár dnech a po týdnu"],
              ["**Pohyb**", "Aerobní aktivita souvisí u starších lidí s lepší pamětí a větším hipokampem", "Svižná chůze téměř každý den v týdnu"],
            ],
          },
          {
            t: "p",
            text: "Se zdravím mozku v dlouhodobém horizontu souvisí i společenské vztahy a učení opravdu nových dovedností, jako je jazyk nebo hudební nástroj.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Dá se paměť zlepšit, nebo obnovit?",
            text: "Příčiny zapomínání bývají všední: nedostatek spánku, stres, multitasking, informace jen přelétnuté místo naučené. Co se nikdy pořádně neuložilo, nevybavíte si. Pokud si všimnete, že se vaše paměť zřetelně zhoršuje, poraďte se s praktickým lékařem.",
          },
        ],
      },
      {
        id: "hry",
        h2: "Cvičení paměti hrami: opravdu pomáhá?",
        blocks: [
          { t: "p", text: "Výzkumníci rozlišují dva druhy zlepšení. Rozdíl mezi nimi je celý příběh tréninku mozku." },
          {
            t: "compare",
            good: { title: "Blízký přenos: spolehlivý", items: ["Vyšší skóre v trénované hře", "Lepší výsledky ve velmi podobných úlohách", "Vidět během dnů či týdnů"] },
            bad: { title: "Vzdálený přenos: málo dat", items: ["Pamatovat si jména a schůzky", "Udržet nit dlouhého rozhovoru", "Inteligence a každodenní život obecně"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "dospělých trénovalo 6 týdnů online (2010)" },
              { value: "2 832", label: "seniorů sledovaných 10 let (ACTIVE)" },
              { value: "2016", label: "velký přehled dat o tréninku mozku" },
            ],
          },
          {
            t: "table",
            head: ["Studie", "Co se dělalo", "Co vyšlo"],
            rows: [
              ["**Owen a kol., 2010** (Nature)", "11 430 dospělých šest týdnů online trénovalo paměť, uvažování a pozornost", "Zlepšení v trénovaných úlohách; v netrénovaných testech, i podobných, téměř žádné"],
              ["**ACTIVE**, sledování 10 let (2014)", "2 832 lidí nad 65 let absolvovalo trénink paměti, uvažování nebo rychlosti zpracování", "Zisk v uvažování a rychlosti vydržel; ve skupině paměti zmizel. Všechny skupiny uváděly méně potíží v běžném životě (sebehodnocení)"],
              ["**Simons a kol., 2016** (přehled)", "Psychologové prověřili studie, na které se odvolávají firmy nabízející trénink mozku", "Hodně dat o zlepšení v trénovaných úlohách, méně v příbuzných, téměř nic o každodenních dovednostech"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "V roce 2016 navíc americký úřad FTC uzavřel s jednou firmou nabízející trénink mozku dohodu kvůli reklamním slibům, které považoval za neprokázané. Velké sliby o paměti, známkách nebo zpomalení stárnutí jsou důvodem ke skepsi.",
          },
        ],
      },
      {
        id: "pet-minut",
        h2: "Jak trénovat paměť: pět minut denně",
        blocks: [
          { t: "p", text: "Jak zlepšit paměť za pět minut denně? Spojte logické hry s tím, co podporují data. Jednoduchý denní plán:" },
          {
            t: "steps",
            items: [
              { title: "Rozehřátí hrou (2 min)", text: "Vyberte si tu, která vás baví: hlavolam, pexeso nebo Schulteho tabulku." },
              { title: "Vybavte si něco skutečného (2 min)", text: "Bez poznámek zapište tři včerejší poznatky. To je zkoušení se." },
              { title: "Naplánujte opakování (1 min)", text: "Poznamenejte si, co zopakujete za pár dní: tak funguje rozložení." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Když vás paměť znepokojuje",
            text: "Hry nenahradí návštěvu lékaře. Pokud vás znepokojují změny paměti u vás nebo u blízkého, poraďte se s praktickým lékařem: na to existují ověřené nástroje. Opatrní buďte i u léků, vitamínů a doplňků „na paměť“: jejich sliby jsou daleko před důkazy.",
          },
        ],
      },
      {
        id: "proc-hrat",
        h2: "Proč tedy hrát?",
        blocks: [
          { t: "p", text: "Krátká denní hra může být sama o sobě dobrým návykem. Jen je potřeba vybrat si ji ze správných důvodů." },
          {
            t: "ul",
            items: [
              "**Pět minut skutečné pozornosti.** Žádná upozornění, jedna úloha.",
              "**Viditelný pokrok.** Zlepšovat se v tom, co trénujete, je uspokojivé a je to skutečné zlepšení té dovednosti.",
              "**Denní barometr.** Výsledky se mění s nevyspáním, stresem a denní dobou, a to o vás něco říká.",
              "**Radost.** Hlavolam, který vás baví, je lepší než nekonečný feed.",
            ],
          },
          {
            t: "p",
            text: "Brainura je aplikace pro trénink a zábavu: říkáme, že hry trénují úlohy, na kterých jsou postavené, a neslibujeme, že by cokoli odhalovaly, léčily nebo čemukoli předcházely.",
          },
        ],
      },
    ],
    faq: [
      { q: "Pomáhají logické hry zlepšit paměť?", a: "Spolehlivě zlepší skóre v samotných hrách a ve velmi podobných úlohách. Data, že by zlepšily každodenní paměť, téměř chybějí." },
      { q: "Jak zlepšit paměť?", a: "Hlavně způsobem, jakým se učíte a vybavujete: dobře spát, zkoušet se místo opakovaného čtení, opakovat rozloženě, hýbat se a být společensky aktivní. To je podložené mnohem líp než samotné hry." },
      { q: "Jak trénovat paměť v běžném životě?", a: "Spojte pár návyků: pravidelný spánek, každodenní vybavování naučeného bez pomůcek, opakování po pár dnech a chůzi či jiný aerobní pohyb. Efekt se sčítá během týdnů." },
      { q: "Dá se trénovat krátkodobá paměť?", a: "Trénink konkrétní úlohy, třeba pexesa nebo pamatování si polohy předmětů, zlepší právě tuto úlohu. Aby z toho měl prospěch běžný život, potřebujete vědomé techniky: pojmenovat, co vidíte, a představit si scénu." },
      { q: "Kolik času denně věnovat logickým hrám?", a: "Pár minut stačí. Krátké pravidelné lekce se drží snáz; dlouhé přinesou víc únavy než užitku." },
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
      { href: "/kognitivni-testy/test-pameti", title: "Test paměti online", body: "Rozsah krátkodobé a pracovní paměti za dvě minuty." },
      { href: "/clanky/pracovni-pamet", title: "Pracovní paměť", body: "Co je pracovní paměť a co jí doopravdy pomáhá." },
      { href: "/logicke-hry/pexeso-online", title: "Pexeso online", body: "Hra na paměť s kartami, hratelná hned." },
    ],
    published: "2026-12-02",
  },
];
