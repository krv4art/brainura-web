// České stránky her (02.12.2026, stejná sada jako EN/NL). Jádra — docs/growth/seo/pages/games/<key>.cs.md.
// Mechanika jako na anglických stránkách (ověřeno v kódu aplikace). Názvy her jako v aplikaci
// (lib/models/brain_training/exercise_names/cs.dart). Vykání, bez rodových tvarů o uživateli.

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
  // Název hry bývá hlavním klíčovým slovem: neopakovat ho v alt/popisku, na krátkých stránkách by to byl spam.
  alt: "Snímek obrazovky hry v aplikaci Brainura",
  caption: "Takhle hra vypadá v aplikaci Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять чешский интерфейс (capture_web.py --lang cs).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Hra Premium",
  text: "Hry Premium jsou součástí předplatného Premium.",
};

/** České adresy testů (test rychlosti čtení v češtině není). */
export const T = {
  memory: "/kognitivni-testy/test-pameti",
  reaction: "/kognitivni-testy/test-reakce",
  schulte: "/kognitivni-testy/schulteho-tabulka",
  stroop: "/kognitivni-testy/stroopuv-test",
};

export const CS_GAMES: LocalizedGame[] = [
  // ───────────────────────── Pexeso ─────────────────────────
  {
    key: "card-match",
    slug: "pexeso-online",
    name: "Pexeso",
    blurb: "Otáčejte karty a najděte všechny stejné dvojice.",
    page: {
      title: "Pexeso online zdarma: paměťová hra pro dospělé",
      description:
        "Pexeso online pro dospělé: zapamatujte si karty, otáčejte vždy dvě a najděte všechny dvojice. Tabulky 4×4 až 8×8 a tipy, jak si zapamatovat víc.",
      h1: "Pexeso online: hra na paměť pro dospělé",
      cluster: "pexeso online · pexeso · hra na paměť",
      lead:
        "Pexeso online, jak ho znáte, jen pro dospělé: na pár sekund uvidíte karty odkryté, pak otáčíte vždy dvě a hledáte všechny dvojice s co nejmenším počtem chyb. Na této stránce si pexeso zahrajete hned.",
      howToPlay: [
        { title: "Zapamatujte si", text: "Na začátku kola leží všechny karty krátce odkryté. Zapamatujte si jich co nejvíc." },
        { title: "Otočte dvě", text: "Karty se zakryjí. Klepnutím otočíte dvě." },
        { title: "Dvojice, nebo nápověda", text: "Pokud jsou stejné, zůstanou odkryté. Pokud ne, zase se otočí, ale znáte o dvě místa víc." },
        { title: "Vyčistěte stůl", text: "Najděte všechny dvojice s co nejmenším počtem chyb: méně omylů, lepší výsledek." },
      ],
      sections: [
        {
          id: "urovne",
          h2: "Jak rostou úrovně",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "dvojic: od tabulky 4×4 po 8×8" },
                { value: "3 s → 1 s", label: "na zapamatování, než se karty zakryjí" },
                { value: "Zdarma", label: "v aplikaci, bez reklam" },
              ],
            },
            {
              t: "table",
              head: ["Tabulka", "Dvojice", "Co potřebujete"],
              rows: [
                ["**4×4**, úroveň 1", "8", "Karty se snadno zapamatují."],
                ["Středně velké tabulky", "postupně přibývají", "Zapamatovat si pár karet jistě, ne všechny mlhavě."],
                ["**8×8**, vysoké úrovně", "32", "Metodu: dívat se řádek po řádku a držet každou viděnou kartu."],
              ],
            },
            {
              t: "p",
              text: "Úroveň sleduje váš výsledek: když se daří, stoupá; v horší den trochu klesne. Na velkých tabulkách neotáčejte náhodnou kartu, když už jistou dvojici znáte.",
            },
            shot("Pexeso", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tipy",
          h2: "Pexeso online: jak si zapamatovat víc karet",
          blocks: [
            {
              t: "ul",
              items: [
                "**Málo, ale jistě.** Během náhledu si zapamatujte jeden řádek nebo jeden roh. Kdo chce pobrat celou tabulku, obvykle si nepamatuje nic jistě.",
                "**Pojmenujte, co vidíte.** „Kočka, vlevo nahoře“ řečeno v duchu se uloží líp než samotný obrázek.",
                "**Nejdřív okraje.** Rohy a okraje se pamatují snáz než políčka uprostřed velké tabulky.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trik „dvojice zadarmo“",
              text: "Neznáte žádnou dvojici? Nejdřív otočte **novou kartu**, která ještě nebyla odkrytá. Pokud se shoduje s kartou, kterou si pamatujete, dvojice je vaše.",
            },
          ],
        },
        {
          id: "co-trenuje",
          h2: "Co pexeso trénuje",
          blocks: [
            {
              t: "p",
              text: "Tato hra na paměť spoléhá na **zrakovou pracovní paměť**, krátkodobé úložiště toho, jak něco vypadalo a kde to leželo. Každý omyl přidá kartu a místo, které musíte držet, dokud dvojici nenajdete.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Pexeso zlepšuje paměť v běžném životě.",
                  fact: "Trénink spolehlivě zlepší skóre ve hře; důkazy, že se to přenese do každodenní paměti, téměř chybějí.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Jaký je váš paměťový rozsah?",
              text: "Zkuste test paměti online zdarma: číslice popředu a pozpátku nebo řada v tabulce.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Jak se hraje pexeso?", a: "Všechny karty leží rubem nahoru. V každém tahu otočíte dvě: pokud jsou stejné, dvojici si vezmete; pokud ne, otočíte je zpět a zapamatujete si, kde ležely. Hra končí, když jsou nalezeny všechny dvojice." },
        { q: "Je pexeso i pro dospělé?", a: "Ano: je to jednoduchý a zábavný způsob, jak vyzkoušet zrakovou krátkodobou paměť, a velké tabulky potrápí i zkušené hráče. Čekejte zlepšení ve hře; sliby o lepší paměti v běžném životě výzkum nepotvrzuje." },
        { q: "Kolik karet hra má?", a: "V Brainuře začíná hra se 16 kartami (8 dvojic) a na nejvyšších úrovních jich je 64 (32 dvojic)." },
        { q: "Je pexeso online zdarma?", a: "Ano. „Pexeso“ je jednou ze 13 her zdarma v Brainuře, bez reklam. Na této stránce si ho také můžete hned zahrát online." },
        { q: "Jaká je nejlepší strategie?", a: "Během náhledu si dobře zapamatujte pár míst, než začnete tipovat, otáčejte nové karty a známou dvojici berte hned. Na velkých tabulkách metoda poráží náhodu." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Slučování čísel) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-online",
    name: "Slučování čísel",
    blurb: "Posouvejte dlaždice, slučujte stejná čísla a dostaňte se co nejvýš.",
    page: {
      title: "2048 online: pravidla, strategie a tipy",
      description:
        "Hra 2048 online: jak funguje, jak se dlaždice slučují a strategie rohu, se kterou vyhrajete. „Slučování čísel“ bez časomíry a bez reklam.",
      h1: "2048 online: pravidla, strategie, rekord",
      cluster: "2048 online · hra 2048 · 2048 strategie",
      lead:
        "Ve hře 2048 online posouváte všechny dlaždice najednou, stejná čísla se slučují v jejich součet a cílem je co největší dlaždice, než se deska zaplní. Hlavní strategie je jednoduchá: největší dlaždici držte v rohu.",
      howToPlay: [
        { title: "Posouvejte", text: "Šipkami posunete všechny dlaždice najednou jedním směrem." },
        { title: "Slučujte", text: "Dvě stejné dlaždice, které se srazí, se změní v jednu s dvojnásobnou hodnotou: 2 + 2 = 4, 4 + 4 = 8 a tak dál." },
        { title: "Nová dlaždice", text: "Po každém tahu se na volném políčku objeví malá nová dlaždice." },
        { title: "Výš a výš", text: "Hra končí, když žádný tah desku nezmění. Výsledkem je vaše největší dlaždice." },
      ],
      sections: [
        {
          id: "body",
          h2: "Hra 2048 v Brainuře: body a hvězdy",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "dlaždice pro ★" },
                { value: "512", label: "dlaždice pro ★★" },
                { value: "1024", label: "dlaždice pro ★★★" },
              ],
            },
            {
              t: "p",
              text: "V 2048 v Brainuře nejsou úrovně: každá hra je stejný hlavolam a obtížnost je v desce samotné. **Není tu časomíra ani limit tahů**, takže „Slučování čísel“ je klidná hra Brainury. Odměňuje ty, kdo myslí pár tahů dopředu, ne rychlé reflexy.",
            },
            shot("Slučování čísel", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategie",
          h2: "2048 strategie: jak vyhrát",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vyberte roh", text: "Držte v něm největší dlaždici. Téměř každá dobrá hra se staví kolem rohu, s velkými čísly podél jedné hrany." },
                { title: "Hrajte dvěma třemi směry", text: "Někdy z rohu vyjet musíte: pak může místo velké dlaždice zabrat malá." },
                { title: "Držte hranu plnou", text: "Když je řada velkých dlaždic vždy plná, boční tahy pořadí nerozbijí." },
                { title: "Malé dlaždice slučujte brzy", text: "Rozházené dvojky a čtyřky rychle zaplní desku a ukončí hru." },
              ],
            },
            {
              t: "compare",
              good: { title: "Dělejte", items: ["Stavět sestupnou řadu podél hrany", "Před každým tahem myslet o krok dopředu", "Malé dlaždice uklízet brzy"] },
              bad: { title: "Vyhněte se", items: ["Posouvat do všech čtyř směrů", "Vytahovat velkou dlaždici z rohu", "Nechat malé dlaždice hromadit"] },
            },
          ],
        },
        {
          id: "priklad",
          h2: "Jak se dlaždice slučují: příklad tahu",
          blocks: [
            {
              t: "table",
              head: ["Tah", "Řada na desce", "Co se stane"],
              rows: [
                ["Začátek", "2 · 2 · 4 · 8", "Čtyři dlaždice v řadě"],
                ["Doleva", "4 · 4 · 8 · —", "Dvě dvojky se změní ve čtyřku, ostatní se posunou"],
                ["Znovu doleva", "8 · 8 · — · —", "Dvě čtyřky se změní v osmičku"],
                ["Znovu doleva", "16 · — · — · —", "Dvě osmičky se změní v šestnáctku"],
              ],
              note: "V jednom tahu se dlaždice sloučí nejvýš jednou, proto tento řetězec trvá tři tahy.",
            },
          ],
        },
        {
          id: "historie",
          h2: "Odkud se hra 2048 vzala",
          blocks: [
            {
              t: "p",
              text: "Hry se slučujícími se dlaždicemi se staly obrovsky populární v roce 2014, po webové hře s otevřeným kódem s dlaždicí 2048 jako cílem, inspirované staršími hrami pro mobily. Pravidla se naučíte za pár sekund, plánování je překvapivě hluboké.",
            },
          ],
        },
      ],
      faq: [
        { q: "Je „Slučování čísel“ totéž co 2048?", a: "Pravidla jsou stejná: posouvat, slučovat stejná čísla a nenechat desku zaplnit. V Brainuře dostáváte hvězdy i za dlaždice 256, 512 a 1024, nejen za 2048." },
        { q: "Je tu časomíra?", a: "Ne. Žádná časomíra ani limit tahů: o každém tahu můžete v klidu přemýšlet." },
        { q: "Jak vyhrát 2048 a jaká je nejlepší strategie?", a: "Držte největší dlaždici v rohu, podél té hrany stavějte sestupnou řadu a vyhýbejte se tahům, které velkou dlaždici z rohu vytáhnou." },
        { q: "Co 2048 trénuje?", a: "Plánovat pár tahů dopředu a mít přehled o desce. Jako u každého hlavolamu zůstává zisk hlavně ve hře samotné: data o přínosu pro každodenní dovednosti téměř nejsou." },
        { q: "Je hra zdarma?", a: "Ano, „Slučování čísel“ je v Brainuře zdarma a bez reklam. A na této stránce si 2048 online zahrajete hned." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Přesmyčky ─────────────────────────
  {
    key: "anagrams",
    slug: "presmycky",
    name: "Přesmyčky",
    blurb: "Složte slovo z přeházených písmen dřív, než vyprší čas.",
    page: {
      title: "Přesmyčky online: skládání slov z písmen jako hra",
      description:
        "Přesmyčky pro dospělé: skládejte slova z přeházených písmen, dokud běží čas. Co je anagram, úrovně a triky, jak přesmyčky luštit rychleji.",
      h1: "Přesmyčky: slovo z přeházených písmen",
      cluster: "přesmyčky · anagram · skládání slov z písmen",
      lead:
        "V přesmyčkách dostanete hrstku přeházených písmen a hledáte slovo, které se v nich skrývá, dřív než vyprší čas. Jedna hra je krátká, ale přestat je těžké.",
      howToPlay: [
        { title: "Dívejte se", text: "Prohlédněte si přeházená písmena a najděte slovo, které tvoří." },
        { title: "Pište", text: "Napište odpověď a potvrďte." },
        { title: "Nápověda", text: "Na prvních 50 úrovních si můžete říct o nápovědu." },
        { title: "Rychle", text: "Každé slovo má vlastní časomíru. Vyluštěte jich co nejvíc." },
      ],
      sections: [
        {
          id: "urovne",
          h2: "Jak to těžkne",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Slova", "Co se mění"],
              rows: [
                ["1–10", "Jednoduchá, běžná", "Asi minuta na slovo"],
                ["11–30", "Středně těžká", "Méně času"],
                ["31–40", "Těžká", "Ještě méně času"],
                ["41–50", "Těžká", "**Písmena navíc**, která do slova nepatří"],
                ["51+", "Těžká", "Písmena navíc, **žádné nápovědy**, nahoře méně než 20 sekund"],
              ],
            },
            {
              t: "p",
              text: "Od úrovně 41 nepotřebujete všechna viditelná písmena, od 51 už žádná pomoc není. Dohromady udělají z pohodové slovní hry skutečnou zkoušku slovní zásoby pod časovým tlakem.",
            },
            shot("Přesmyčky", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "jak-rychleji",
          h2: "Skládání slov z písmen: jak luštit rychleji",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hledejte koncovky", text: "Čeština je plná koncovek a přípon: -ka, -ek, -ice, -ost, -ník. Dejte je stranou a zbude krátký základ." },
                { title: "Hledejte předpony", text: "Pře-, při-, vy-, za-, roz-: když najdete předponu, zbytek slova se luští mnohem snáz." },
                { title: "Hledejte skupiny písmen", text: "Dvojice jako ch, st, kr nebo pr k sobě často patří. Zkuste je na začátku nebo na konci slova." },
                { title: "Nahlas", text: "Písmena vyslovená v novém pořadí prozradí slovo rychleji než soustředěné zírání." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Vyluštěný příklad",
              text: "**VERVAKE** → dejte stranou koncovku -KA → zbude V, E, R, V, E → zkuste VEVER- → **VEVERKA**.",
            },
          ],
        },
        {
          id: "proc",
          h2: "Proč slovní hry baví mozek",
          blocks: [
            {
              t: "p",
              text: "Vyluštit anagram, tedy přeházet písmena a složit z nich slovo, vás nutí hledat slovo v paměti neobvyklou cestou: ne od významu ke slovu, ale od hrstky písmen ke slovu, které v nich je. Právě toto hledání dělá okamžik nalezení tak uspokojivým.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Pravidelné hraní zrychlí hledání skupin písmen i slov. Dobrý zvyk, ne terapie: podle výzkumu logických her zůstává zlepšení hlavně v trénované úloze.",
            },
          ],
        },
      ],
      faq: [
        { q: "Co je anagram (přesmyčka)?", a: "Slovo nebo věta, které vzniknou přeházením písmen jiného slova, přičemž každé písmeno použijete jednou. „Sova“ a „vosa“ nebo „kapr“ a „park“ jsou navzájem přesmyčky." },
        { q: "Je tu časový limit?", a: "Ano. Každé slovo má vlastní časomíru: asi minutu na lehkých úrovních a méně než 20 sekund na nejvyšších." },
        { q: "Je to luštitel přesmyček?", a: "Ne, je to hra: slovo skládáte sami. Luštitele, které z písmen vyrábějí slova, jsou jiný nástroj." },
        { q: "Jak si přesmyčky zahrát hned?", a: "Přímo na této stránce: verze na 60 sekund, ve které složíte co nejvíc slov." },
        { q: "Jsou přesmyčky zdarma?", a: "Ano, „Přesmyčky“ jsou jednou z her zdarma v Brainuře, bez reklam." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "pravidla-sudoku",
    name: "Sudoku",
    blurb: "Klasické 9×9, diagonální sudoku a sudé-liché sudoku, bez reklam.",
    page: {
      title: "Pravidla sudoku a jak ho řešit: 3 techniky",
      description:
        "Pravidla sudoku, tři nejužitečnější techniky a úrovně. Sudoku bez reklam v Brainuře: klasické, diagonální a sudé-liché.",
      h1: "Pravidla sudoku a tři techniky, které stojí za to",
      cluster: "pravidla sudoku · jak řešit sudoku · diagonální sudoku",
      lead:
        "Pravidla sudoku jsou jednoduchá: každý řádek, každý sloupec a každý čtverec 3×3 vyplňte číslicemi 1 až 9 bez opakování. Začněte políčky, kam se vejde jen jedna číslice, a pak hledejte číslice, které mají ve svém čtverci jen jedno místo: tak vyřešíte většinu zadání.",
      howToPlay: [
        { title: "Vyplňte mřížku", text: "V každém řádku, sloupci a čtverci 3×3 jsou číslice 1 až 9." },
        { title: "Bez opakování", text: "Číslice se nesmí objevit dvakrát v řádku, sloupci ani čtverci." },
        { title: "Jak vám vyhovuje", text: "Nejdřív políčko a pak číslice, nebo nejdřív číslice a pak políčka. Panel číslic je hned pod mřížkou." },
        { title: "Poznámky a zpět", text: "Zapisujte si kandidáty a každý tah vraťte. Chybná číslice z mřížky zmizí." },
      ],
      sections: [
        {
          id: "jak-resit",
          h2: "Jak řešit sudoku: tři techniky, které stojí za to",
          blocks: [
            {
              t: "table",
              head: ["Technika", "Jak funguje"],
              rows: [
                ["**Skrytý singl**", "Dívejte se vždy na jednu číslici. Pokud se 7 ve čtverci vejde jen do jednoho políčka, patří tam, i když má políčko jiné kandidáty."],
                ["**Nahý singl**", "Pokud v políčku zbyla jen jedna možná číslice, zapište ji."],
                ["**Dvojice**", "Dvě políčka v řádku, kam se vejdou jen tytéž dvě číslice: tyto číslice škrtnete v ostatních políčkách řádku."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tipy pro varianty",
              text: "V diagonálním sudoku jsou úhlopříčky dvě „řady“ navíc: kontrolujte je stejně. V sudém-lichém sudoku znak „sudé“ nebo „liché“ zmenší kandidáty políčka na polovinu ještě před začátkem.",
            },
          ],
        },
        {
          id: "pravidla",
          h2: "Pravidla sudoku ve variantách: od lehkého po diagonální",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Hlavolam", "Co se mění"],
              rows: [
                ["1–10", "Klasické", "46 zadaných číslic, bez časomíry: stačí se pozorně dívat"],
                ["11–30", "Klasické", "Méně zadaných číslic, přibude časový limit"],
                ["31–50", "**Diagonální sudoku**", "I obě hlavní úhlopříčky obsahují číslice 1 až 9"],
                ["od 51", "**Sudé-liché sudoku**", "Každé prázdné políčko je označené jako sudé, nebo liché"],
                ["Nejvyšší", "Smíšené", "Střídání režimů, sotva přes dvacet zadaných číslic"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklam, vůbec žádné" },
                { value: "1", label: "řešení na zadání, najdete ho logikou" },
                { value: "Zdarma", label: "jedna ze 13 her zdarma" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "proc",
          h2: "Co dává sudoku každý den",
          blocks: [
            {
              t: "p",
              text: "Sudoku nevyžaduje počítání, jen logiku: každá zapsaná číslice je malá dedukce. Klidný a pohlcující způsob, jak se na pár minut soustředit. Jako u každého hlavolamu je zisk hlavně v sudoku samotném; že se přenáší na jiné dovednosti, prokázáno není. A pokud hledáte aplikaci se sudoku bez reklam a s poznámkami, Brainura ji nabízí.",
            },
          ],
        },
      ],
      faq: [
        { q: "Jaká jsou pravidla sudoku?", a: "Mřížka 9×9 je rozdělena do devíti čtverců 3×3. V každém řádku, sloupci a čtverci musí být každá číslice od 1 do 9 právě jednou." },
        { q: "Jak řešit sudoku rychle?", a: "Nejdřív vyplňte všechna políčka s jedním kandidátem, pak číslici po číslici hledejte skryté singly. Poznámky vám ušetří pamatování kandidátů a tlačítko zpět vezme strach z chyb." },
        { q: "Existuje aplikace se sudoku bez reklam?", a: "Brainura nemá reklamy. Sudoku je zdarma stejně jako 12 dalších her; Premium odemkne zbytek z 26 her." },
        { q: "Co je diagonální sudoku?", a: "Varianta, ve které vedle řádků, sloupců a čtverců obsahují každou číslici od 1 do 9 právě jednou i obě hlavní úhlopříčky." },
        { q: "Má každé sudoku jedno řešení?", a: "Ano, každé zadání má právě jedno řešení a najdete ho logikou." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Početní křížovka ─────────────────────────
  {
    key: "math-cross",
    slug: "ciselna-krizovka",
    name: "Početní křížovka",
    blurb: "Rozmístěte čísla tak, aby platily všechny příklady v řádcích i sloupcích.",
    page: {
      title: "Číselná křížovka: pravidla a tipy na řešení",
      description:
        "Číselná křížovka pro dospělé: čísla ze zásobníku rozmístěte tak, aby platily všechny příklady. Pravidla, pořadí operací, tipy a úrovně.",
      h1: "Číselná křížovka: pravidla a tipy",
      cluster: "číselná křížovka · matematické hádanky · matematická křížovka",
      lead:
        "Číselná křížovka, v Brainuře „Početní křížovka“, je hádanka ve tvaru křížovky: každý řádek a každý sloupec je příklad a čísla ze zásobníku máte rozmístit do prázdných políček tak, aby platily všechny rovnosti. Každé číslo ze zásobníku použijete právě jednou.",
      howToPlay: [
        { title: "Prohlédněte si mřížku", text: "Každý řádek a každý sloupec je příklad." },
        { title: "Umístěte číslo", text: "Klepněte na číslo v zásobníku a pak na prázdné políčko." },
        { title: "Každé číslo jednou", text: "Klepnutím na umístěné číslo ho vrátíte. Chybné číslo se vrátí do zásobníku." },
        { title: "Zleva doprava", text: "Příklady se čtou zleva doprava a shora dolů, bez přednosti násobení." },
      ],
      sections: [
        {
          id: "priklad",
          h2: "Příklad vyřešený krok za krokem",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Řádek: □ + 4 = 9", text: "Chybí jen jedno číslo a je vidět hned: 9 − 4 = **5**." },
                { title: "Sloupec: 5 × □ = 15", text: "Na průsečíku už je pětka, do prázdného políčka patří **3**." },
                { title: "Zkontrolujte zásobník", text: "Pokud je v zásobníku jen jedna trojka, je políčko hotové a pokračujete dalšími čísly." },
              ],
            },
            { t: "p", text: "Podobné matematické hádanky znáte z časopisů. Na webu si křížovku nezahrajete: hra je v aplikaci Brainura, tady najdete pravidla a tipy na řešení." },
          ],
        },
        {
          id: "co-trenuje",
          h2: "Matematická křížovka pro dospělé: co trénuje",
          blocks: [
            {
              t: "p",
              text: "Málo počítání, hodně skládání: každé číslo musí platit ve dvou příkladech najednou, v řádku i ve sloupci. Pořád střídáte počítání a kontrolu a pamatujete si, která čísla ze zásobníku už došla. Na rozdíl od matematických her pro děti tu jde o logiku pro dospělé.",
            },
            {
              t: "compare",
              good: { title: "Co je návykové", items: ["Nejen počítat, ale vybrat správné číslo", "Průsečíky příkladů jsou nápovědy", "Chyby jsou vidět hned: číslo se vrátí"] },
              bad: { title: "Co nečekejte", items: ["Písemné počítání jako ve škole", "Tipování nepomůže: zásobník je omezený", "Snadné výhry na vysokých úrovních"] },
            },
          ],
        },
        {
          id: "poradi",
          h2: "Pravidlo, které překvapí",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Bez přednosti operací",
              text: "Každý příklad počítáte přesně v pořadí, jak je napsaný: **3 + 4 × 2 = 14**, protože 3 + 4 = 7 a pak 7 × 2 = 14.",
            },
            shot("Početní křížovka", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "urovne",
          h2: "Jak rostou úrovně",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Operace"],
              rows: [
                ["1–4", "Sčítání"],
                ["5–12", "+ odčítání"],
                ["13–24", "+ násobení"],
                ["od 25", "+ dělení"],
              ],
            },
            { t: "p", text: "Mřížky rostou **ze 7 na 14 příkladů**: víc prázdných políček, větší čísla a delší řetězy výpočtů." },
          ],
        },
        {
          id: "reseni",
          h2: "Číselná křížovka: jak ji vyřešit",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začněte jedním prázdným políčkem", text: "V příkladu, kde chybí jediné číslo, políčko rovnou spočítáte." },
                { title: "Využijte zásobník", text: "Každé číslo je tam jednou. Pokud do políčka pasuje jen jedno číslo ze zásobníku, umístěte ho: pro ostatní odpadne." },
                { title: "Průsečíky jsou klíč", text: "Číslo na průsečíku dvou příkladů musí platit v řádku i ve sloupci." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Co je číselná křížovka jako „Početní křížovka“?", a: "Mřížka, ve které místo slov tvoří řádky a sloupce příklady. Chybějící čísla rozmístíte tak, aby platila každá rovnost." },
        { q: "Jak řešit matematické hádanky tohoto typu?", a: "Začněte příklady, kde chybí jediné číslo, a porovnávejte se zásobníkem: každé číslo použijete jednou. Průsečíky dvou příkladů pomáhají škrtat chybné kandidáty." },
        { q: "Proč je tu 3 + 4 × 2 rovno 14?", a: "Každý příklad v mřížce se počítá přesně zleva doprava, bez přednosti: nejdřív 3 + 4 = 7, pak 7 × 2 = 14." },
        { q: "Je „Početní křížovka“ zdarma?", a: "Je to hra Premium, součást předplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Slovní skupiny (asociace slov) ─────────────────────────
  {
    key: "word-groups",
    slug: "asociace-slov",
    name: "Slovní skupiny",
    blurb: "Rozdělte slova na desce do skrytých skupin.",
    page: {
      title: "Asociace slov: hra se skrytými skupinami",
      description:
        "„Slovní skupiny“ v Brainuře: rozdělte slova do skrytých skupin. Slova-pasti se hodí do dvou skupin. Pravidla a tipy, jak desku vyřešit.",
      h1: "Asociace slov: najděte skryté skupiny",
      cluster: "asociace slov · slovní skupiny · slovní hra",
      lead:
        "V této hře na asociace slov patří každé slovo na desce do právě jedné skryté skupiny a vaším úkolem je najít je všechny. Háček: některá slova vypadají, že se hodí do dvou skupin zároveň.",
      howToPlay: [
        { title: "Prohlédněte si desku", text: "Každé slovo patří do jedné skryté skupiny." },
        { title: "Vyberte skupinu", text: "Klepněte na slova jedné skupiny. Skupina zapadne, jakmile vyberete poslední slovo." },
        { title: "Vedle?", text: "Chybný výběr zabliká červeně a smaže se." },
        { title: "Vyšší úrovně", text: "Dál přibudou slova bez skupiny, bližší kategorie a časomíra." },
      ],
      sections: [
        {
          id: "obtiznost",
          h2: "Slovní skupiny: odkud se bere obtížnost",
          blocks: [
            { t: "p", text: "Ve „Slovních skupinách“ neroste obtížnost s počtem slov, ale s **pastmi**:" },
            {
              t: "ul",
              items: [
                "**Slova se dvěma významy**, která se věrohodně hodí do dvou kategorií na stejné desce.",
                "**Blízké kategorie**, jejichž významy se téměř překrývají.",
                "**Slova navíc**, která nepatří do žádné skupiny.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Zřejmá skupina bývá past",
              text: "Nejdřív hledejte skupinu bez sporných slov a ta lákavá si nechte na později.",
            },
            shot("Slovní skupiny", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "priklady",
          h2: "Pasti na příkladech",
          blocks: [
            {
              t: "table",
              head: ["Slovo", "Do kterých skupin by se mohlo hodit"],
              rows: [
                ["**ZÁMEK**", "Stavby, nebo části dveří"],
                ["**KOHOUTEK**", "Zvířata, nebo vodovodní baterie"],
                ["**MYŠ**", "Zvířata, nebo počítačové příslušenství"],
                ["**KORUNA**", "Měny, nebo části stromu"],
              ],
              note: "Ukázková slova, ne kus skutečné desky: ukazují, jak se dvojí význam stává pastí.",
            },
          ],
        },
        {
          id: "reseni",
          h2: "Asociace slov: jak desku vyřešit",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najděte jednoznačná slova", text: "Slovo s jediným významem prozradí svou kategorii jistě." },
                { title: "Hledejte dvojí význam", text: "Slova, která můžou být podstatným jménem i jiným slovním druhem nebo se hodí ke dvěma tématům, jsou pasti." },
                { title: "Počítejte", text: "Pokud se skupina zdá o slovo větší, jedno z těch slov patří jinam." },
                { title: "Nejtěžší na konec", text: "Když je zbytek na místě, často se vyřeší samo." },
              ],
            },
          ],
        },
        {
          id: "jazyky",
          h2: "Vlastní hra pro každý jazyk",
          blocks: [
            {
              t: "p",
              text: "Banky slov nejsou překlady. Každý jazyk má vlastní, speciálně napsaná slova a kategorie, protože dobré pasti fungují jen uvnitř jednoho jazyka: slovní hříčky a dvojí významy překlad jen zřídka přežijí. Česká banka je postavená z českých slov s více významy.",
            },
          ],
        },
      ],
      faq: [
        { q: "Co je hra na asociace slov?", a: "Hra, ve které jsou slova spojená významem: kategorií, tématem nebo společnou vlastností. Ve „Slovních skupinách“ rozdělujete slova z desky do skupin, kam patří." },
        { q: "Proč se slovo hodí do dvou skupin?", a: "Záměrně. Slova, která se zdají patřit do dvou kategorií, jsou hlavním zdrojem obtížnosti. Ale jen jedno rozdělení dá každé slovo do správné skupiny." },
        { q: "Jsou „Slovní skupiny“ zdarma?", a: "Ano, „Slovní skupiny“ jsou v Brainuře zdarma a bez reklam." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Rychlé počty (počítání zpaměti) ─────────────────────────
  {
    key: "quick-math",
    slug: "pocitani-zpameti",
    name: "Rychlé počty",
    blurb: "Počítání zpaměti na čas: od jednoduchého sčítání po příklady o více krocích.",
    page: {
      title: "Počítání zpaměti: trénink na čas pro dospělé",
      description:
        "Počítání zpaměti pro dospělé: příklady na čas, od sčítání po dělení. Úrovně a triky, jak počítat z hlavy rychleji.",
      h1: "Počítání zpaměti: trénink „Rychlé počty“",
      cluster: "počítání zpaměti · rychlé počty · matematické hry online",
      lead:
        "V „Rychlých počtech“ dostanete příklad, několik odpovědí na výběr a časomíru. Vyberte správnou co nejrychleji: rychlost přináší bonusové body.",
      howToPlay: [
        { title: "Přečtěte", text: "Příklad se objeví nahoře na obrazovce." },
        { title: "Vyberte odpověď", text: "Klepněte na správnou z nabízených odpovědí." },
        { title: "Neváhejte", text: "Rychlost přináší bonusové body za každou správnou odpověď." },
        { title: "Výsledek", text: "Na konci kola uvidíte přesnost a body." },
      ],
      sections: [
        {
          id: "urovne",
          h2: "Rychlé počty: jak rostou úrovně",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Operace", "Odpovědi na výběr"],
              rows: [
                ["1–10", "Sčítání, malá čísla", "3–4"],
                ["11–30", "+ odčítání", "s úrovní přibývají"],
                ["31–40", "+ násobení", "s úrovní přibývají"],
                ["41+", "+ dělení; nahoře čísla do 200", "až 6"],
              ],
            },
            {
              t: "p",
              text: "Při šesti odpovědích už odhad nestačí. Úroveň sleduje vaše výsledky, takže vás trénink drží tam, kde se musíte soustředit, ale pořád můžete vyhrát.",
            },
            shot("Rychlé počty", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "triky",
          h2: "Počítání zpaměti: triky",
          blocks: [
            {
              t: "table",
              head: ["Trik", "Příklad"],
              rows: [
                ["**Zaokrouhlit a opravit**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Rozložit číslo**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Nejdřív odhadnout**", "U výběru z možností hrubý odhad často hned vyřadí většinu odpovědí"],
                ["**Naučit se opěrné body**", "Druhé mocniny do 15 a násobky 25 a 12 udělají z mnoha příkladů okamžitou věc"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Nejdřív přesnost, pak rychlost. Rychlá chybná odpověď stojí víc než správná a o chlup pomalejší.",
            },
          ],
        },
        {
          id: "proc",
          h2: "Proč trénovat počítání z hlavy v dospělosti",
          blocks: [
            {
              t: "p",
              text: "Počítat z hlavy je dovednost jako každá jiná: krátký pravidelný trénink ji zrychlí a usnadní. Hodí se, když dělíte účet v restauraci, porovnáváte ceny nebo kontrolujete číslo v práci. Matematické hry online jsou jen pohodlný způsob, jak u tréninku vydržet.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Berte trénink jako procvičení užitečné dovednosti, ne jako „posilovač mozku“: výzkum tréninku mozku nachází nejzřetelnější zlepšení právě v trénované úloze. Školní cvičení na počítání zpaměti jsou samostatná kategorie; tato hra je pro dospělé.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "A jak rychlé máte reflexy?",
              text: "Zkuste test reakce zdarma: klikněte, jakmile pole zezelená.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Jaký trénink počítání zpaměti se hodí pro dospělé?", a: "Takový, který se přizpůsobí vaší úrovni a přidá trochu časového tlaku. „Rychlé počty“ v Brainuře dělají obojí a „Početní křížovka“ přidává hlavolam, kde každé číslo musí platit ve dvou příkladech." },
        { q: "Jaké operace tam jsou?", a: "Nejdřív sčítání, pak odčítání (od úrovně 11), násobení (od 31) a dělení (od 41)." },
        { q: "Jak se naučit rychle počítat z hlavy?", a: "Krátký denní trénink a pár triků: zaokrouhlit a opravit, rozložit čísla a znát opěrné body jako druhé mocniny do 15. Nejdřív mířte na přesnost, rychlost přijde potom." },
        { q: "Jsou „Rychlé počty“ zdarma?", a: "Ano, jsou jednou z her zdarma v Brainuře, bez reklam." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
