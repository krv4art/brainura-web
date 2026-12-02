// České stránky her, druhá část (02.12.2026). Jádra — docs/growth/seo/pages/games/<key>.cs.md. Vykání.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./cs-games";

const U = "2026-12-02";

export const CS_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Čtvrti (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Čtvrti",
    blurb: "Japonská hádanka Shikaku: rozdělte mřížku na obdélníky podle čísel.",
    page: {
      title: "Shikaku: pravidla logické hádanky a tipy",
      description:
        "Shikaku je japonská logická hádanka: rozdělte mřížku na obdélníky s plochou rovnou číslu uvnitř. Pravidla, tipy a úrovně v Brainuře.",
      h1: "Shikaku: logická hádanka s obdélníky",
      cluster: "Shikaku · logické hádanky · logické hlavolamy",
      lead:
        "Shikaku je japonská logická hádanka: rozdělte mřížku na obdélníky tak, aby v každém bylo právě jedno číslo a to číslo se rovnalo ploše obdélníku. Počítáte jen políčka, zbytek je logika. V Brainuře se hra jmenuje „Čtvrti“.",
      howToPlay: [
        { title: "Kreslete", text: "Tažením prstu po mřížce nakreslíte obdélník." },
        { title: "Jedno číslo na díl", text: "V každém obdélníku je právě jedno číslo." },
        { title: "Plocha = číslo", text: "Počet políček se rovná tomuto číslu." },
        { title: "Vyplňte vše", text: "Pokryjte celou mřížku bez mezer a překryvů. Klepnutím na obdélník ho smažete." },
      ],
      sections: [
        {
          id: "tvary",
          h2: "Jaké obdélníky každé číslo dovoluje",
          blocks: [
            {
              t: "table",
              head: ["Číslo", "Možné obdélníky", "Jak to pomáhá"],
              rows: [
                ["1", "1×1", "Vždy jedno políčko: kreslete hned"],
                ["4", "1×4, 2×2, 4×1", "Tři tvary, často se vejde jen jeden"],
                ["5, 7 (prvočísla)", "1×5, 5×1 · 1×7, 7×1", "Jen rovné pruhy: nejvýš dva směry"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Čtyři tvary: počkejte, až se vyjasní sousedé"],
              ],
            },
            shot("Čtvrti", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "reseni",
          h2: "Jak vyřešit Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začněte zřejmým", text: "Jedničky a čísla v rohu nebo sevřená mezi jinými čísly mají často jen jeden možný tvar." },
                { title: "Dívejte se na prázdná políčka", text: "Pokud na políčko dosáhne obdélník jen jediného čísla, patří k němu. To často odemkne těžkou hádanku." },
                { title: "Využijte prvočísla", text: "5 nebo 7 je vždy rovný pruh: kontrolujete nejvýš dva směry." },
                { title: "Po každém tahu zkontrolujte", text: "Každý obdélník ubere možnosti sousedům. Podívejte se, která čísla vedle jsou teď jednoznačná." },
              ],
            },
          ],
        },
        {
          id: "logicke-hadanky",
          h2: "Logické hádanky z Japonska: úrovně a původ",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "první mřížky, hodně nápověd" },
                { value: "10×10", label: "největší mřížky, méně nápověd" },
                { value: "1", label: "řešení na zadání, bez tipování" },
              ],
            },
            {
              t: "p",
              text: "Mřížky rostou přes 6×6, 7×7 a 8×8 až k 9×9 a 10×10. Hádanka pochází z Japonska, kde ji proslavily časopisy s logickými hlavolamy; ve světě se jí říká **Shikaku** („rozdělit na čtverce“), v Brainuře „Čtvrti“.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Jaká jsou pravidla Shikaku?", a: "Rozdělte mřížku na obdélníky tak, aby každý obsahoval právě jedno číslo a jeho plocha se tomuto číslu rovnala. Každé políčko patří do jednoho obdélníku." },
        { q: "Musí se tipovat?", a: "Ne. Každé zadání v Brainuře má právě jedno řešení a najdete ho jen logikou." },
        { q: "Jaké logické hlavolamy se Shikaku podobají?", a: "Sudoku a kakuro patří do stejné rodiny číselných hádanek v mřížce. Sudoku je v Brainuře také." },
        { q: "Jsou „Čtvrti“ zdarma?", a: "Je to hra Premium, součást předplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zrcadlová kresba ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "zrcadlove-kresleni",
    name: "Zrcadlová kresba",
    blurb: "Dokreslete druhou polovinu obrázku souměrně podle osy.",
    page: {
      title: "Zrcadlové kreslení: dokreslete souměrnou polovinu",
      description:
        "Zrcadlové kreslení jako hra na prostorovou představivost: dokreslete souměrnou polovinu obrázku políčko po políčku. Osová souměrnost, úrovně a tipy.",
      h1: "Zrcadlové kreslení: dokončete souměrný obrázek",
      cluster: "zrcadlové kreslení · osová souměrnost · prostorová představivost",
      lead:
        "Při zrcadlovém kreslení je polovina obrázku v mřížce. Dokreslete druhou: přesný obraz v zrcadle položeném na čárkovanou osu, prstem, políčko po políčku.",
      howToPlay: [
        { title: "Začněte u osy", text: "Klepněte na výchozí bod na čárkované čáře." },
        { title: "Kreslete", text: "Pohybujte prstem. Čára zůstává rovná a při změně směru se zafixuje roh." },
        { title: "Opravujte opatrně", text: "Návrat po vlastní čáře ji maže, ale každý smazaný roh stojí přesnost." },
        { title: "Cíl", text: "Dojděte do cílového kroužku a uvidíte, jak přesná je vaše polovina." },
      ],
      sections: [
        {
          id: "proc-tezke",
          h2: "Proč je zrcadlové kreslení těžší, než vypadá",
          blocks: [
            {
              t: "p",
              text: "Zrcadlo prohodí levou a pravou stranu, ale nahoře a dole nechá na místě. Ruka chce tvar prostě okopírovat, takže každá zatáčka je malé rozhodnutí: k ose, nebo od osy? Čím dál čára od osy vede, tím snáz ztratíte vzdálenost: chybu o jedno políčko u prvního rohu táhnete až do cíle.",
            },
            {
              t: "table",
              head: ["Úroveň", "Co vidíte během kreslení"],
              rows: [
                ["1–10", "Správnou cestu jako slabou stopu"],
                ["11+", "Nic: kreslíte naslepo, řešení se ukáže v cíli"],
                ["Výš", "Víc rohů a víc samostatných částí obrázku"],
              ],
            },
            shot("Zrcadlová kresba", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "osova-soumernost",
          h2: "Osová souměrnost v mřížce: pravidlo na tři řádky",
          blocks: [
            {
              t: "p",
              text: "Osová souměrnost je všude: motýlí křídla, průčelí mnoha budov, list, náš vlastní obličej, který ovšem nikdy není úplně souměrný. Protože ji vidíme pořád, zdá se snadné ji napodobit. Mozek souměrný tvar pozná okamžitě, ale skládat ho bod po bodu je něco jiného: musíte měřit vzdálenosti a v hlavě obracet směry.",
            },
            {
              t: "table",
              head: ["Na předloze", "V polovině, kterou kreslíte"],
              rows: [
                ["Dvě políčka vlevo od osy", "Dvě políčka vpravo od osy"],
                ["Čára nahoru doprava", "Čára nahoru doleva"],
                ["Roh nahoře", "Roh ve stejné výšce"],
              ],
              note: "Vzdálenosti od osy zůstávají stejné, vodorovné směry se obracejí, výška se nemění.",
            },
          ],
        },
        {
          id: "tipy",
          h2: "Jak druhou polovinu nakreslit přesně",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Nejdřív očima", text: "Pohled podél předlohy před začátkem ušetří pozdější mazání." },
                { title: "Počítejte políčka, neodhadujte", text: "Každý zrcadlený roh je od osy stejně daleko jako originál." },
                { title: "Od rohu k rohu", text: "Najděte další roh předlohy, zrcadlete jeho polohu a teprve pak táhněte čáru." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nejde o laboratorní „zrcadlový test“",
              text: "V klasické laboratorní úloze obtahujete tvar a vlastní ruku vidíte jen v zrcadle. Tady ruku vidíte normálně a zrcadlenou polovinu kreslíte sami.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Co zrcadlové kreslení trénuje?", a: "Prostorovou představivost: udržet tvar v hlavě a obrátit ho. Zábavné procvičení právě této dovednosti; sliby velkých přínosů pro mozek výzkum nepotvrzuje." },
        { q: "Je to totéž jako kreslit oběma rukama najednou?", a: "Ne. Kreslení oběma rukama najednou je koordinace: na to má Brainura hru „Synchronní kresba“. Tady jedna ruka kreslí souměrnou polovinu." },
        { q: "Je to zrcadlový test?", a: "Ne. V klasickém testu obtahujete tvar a díváte se na ruku v zrcadle. Tady ruku vidíte normálně a zrcadlenou polovinu kreslíte sami." },
        { q: "Je hra zdarma?", a: "Je to hra Premium, součást předplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Uhodni emoci (výrazy obličeje) ─────────────────────────
  {
    key: "read-the-face",
    slug: "vyrazy-obliceje",
    name: "Uhodni emoci",
    blurb: "Pojmenujte emoci na obličeji, od širokého úsměvu po záblesk pohrdání.",
    page: {
      title: "Výrazy obličeje: hra na rozpoznávání emocí",
      description:
        "Hra „Uhodni emoci“: poznávejte emoce podle výrazů obličeje, od širokého úsměvu po pohrdání, a naučte se rozlišit ty podobné.",
      h1: "Výrazy obličeje: emoce ve tváři",
      cluster: "výrazy obličeje · rozpoznávání emocí · mikrovýrazy",
      lead:
        "Princip je jednoduchý: objeví se obličej a vy pojmenujete emoci, kterou vyjadřuje. Na vysokých úrovních jsou výrazy obličeje jemnější, bliknou na zlomek sekundy nebo vidíte jen oči. Tak trénujete čtení emocí z tváře v krátkých kolech.",
      howToPlay: [
        { title: "Dívejte se", text: "Objeví se obličej. Klepněte na emoci, kterou ukazuje." },
        { title: "Odpovídejte rychle", text: "Čím rychlejší odpověď, tím víc bodů za obličej." },
        { title: "Učte se z chyb", text: "Chyba? Obličej se ukáže s plným výrazem a správný název se rozsvítí." },
        { title: "Postupujte", text: "Emoce jsou jemnější a odpovědi si podobnější. Dál obličej jen blikne, někdy uvidíte jen oči." },
      ],
      sections: [
        {
          id: "rozpoznavani-emoci",
          h2: "Rozpoznávání emocí: jak výrazy obličeje rozlišit",
          blocks: [
            {
              t: "table",
              caption: "Výrazy obličeje: na co se dívat",
              head: ["Emoce", "Znaky"],
              rows: [
                ["**Radost** (upřímná)", "Tváře se zvednou a kolem očí se objeví vrásky od smíchu. Zdvořilý úsměv často zůstane jen na rtech."],
                ["**Překvapení**", "Obočí se zvedne do oblouku, oči se doširoka otevřou, brada spadne."],
                ["**Strach**", "Oči také doširoka, ale obočí se stáhne k sobě a rty se natáhnou do stran."],
                ["**Hněv**", "Obočí dolů a k sobě, rty pevně sevřené."],
                ["**Znechucení**", "Nos se nakrčí, horní ret se zvedne."],
                ["**Pohrdání**", "Jednostranné: jeden koutek úst se napne a zvedne."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Strach, nebo překvapení?",
              text: "U obou se oči doširoka otevřou. Dívejte se na obočí: zvednuté do oblouku je překvapení, stažené k sobě strach.",
            },
            shot("Uhodni emoci", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "obliceje",
          h2: "Obličeje kreslené kódem: jak vznikají",
          blocks: [
            {
              t: "p",
              text: "Obličeje kreslí aplikace sama, podle pohybů svalů, ze kterých se každý výraz skládá, podle **systému kódování obličejových pohybů (FACS)**, který používají výzkumníci. Hra tak může přesně nastavit, jak silný výraz je, a ukázat stejnou emoci na obličejích různého věku a vzhledu.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocí: šest klasických a pohrdání" },
                { value: "1", label: "z nich je vidět jen na jedné straně obličeje" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "A mikrovýrazy?",
              text: "Krátké bliknutí obličeje na vysokých úrovních připomíná takzvané mikrovýrazy. Je to ale cvičení pozornosti k obličejům, ne „detektor lži“: z mimiky se spolehlivě nepozná, jestli někdo lže.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Dá se rozpoznávání emocí naučit?", a: "Tréninkem lidé v takových úlohách poznávají výrazy obličeje rychleji a přesněji. Ve skutečném rozhovoru hraje roli i kontext, hlas a držení těla: berte hru jako trénink pozornosti, ne jako test empatie." },
        { q: "Jaké emoce ve hře jsou?", a: "Radost, smutek, hněv, strach, překvapení, znechucení a pohrdání, v různé síle." },
        { q: "Je to test emoční inteligence?", a: "Ne. Testy emoční inteligence jsou dotazníky o chování a vztazích. „Uhodni emoci“ je hra na rozpoznávání výrazů obličeje." },
        { q: "Je hra zdarma?", a: "Je to hra Premium, součást předplatného Premium. Do Premium patří i „Empat“, rychlejší hra o příjemných a nepříjemných výrazech." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spletité čáry ─────────────────────────
  {
    key: "line-tracing",
    slug: "spletite-cary",
    name: "Spletité čáry",
    blurb: "Sledujte očima jednu čáru ve změti a najděte, kde končí.",
    page: {
      title: "Spletité čáry: cvičení zrakové percepce pro dospělé",
      description:
        "„Spletité čáry“: sledujte jednu čáru změtí jen očima a najděte, kde končí. Cvičení zrakové percepce a pozornosti pro dospělé.",
      h1: "Spletité čáry: sledujte čáru očima",
      cluster: "spletité čáry · zraková percepce · bludiště čar",
      lead:
        "Vlevo číslice, vpravo písmena a uprostřed klubko křížících se čar. Sledujte jednu čáru jen očima a klepněte na písmeno, kde končí. Žádný pracovní list pro předškoláky: desítky křížení a časomíra.",
      howToPlay: [
        { title: "Najděte začátek", text: "Pod klubkem se objeví číslice. Najděte její čáru vlevo." },
        { title: "Sledujte očima", text: "Projděte čáru všemi kříženími, bez prstu." },
        { title: "Klepněte na konec", text: "Klepněte na písmeno, kde čára končí." },
        { title: "Postupujte", text: "Na vysokých úrovních je víc čar, křížení a smyček." },
      ],
      sections: [
        {
          id: "puvod",
          h2: "Odkud nápad pochází",
          blocks: [
            {
              t: "p",
              text: "Hra vychází z **Groffmanova testu zrakového sledování** (Groffman Visual Tracing Test), úlohy z výzkumu vidění a pozornosti: pohledem sledujete čáru v klubku, aniž byste použili prst. Oči musí zůstat na jedné trase, zatímco desítky dalších je odvádějí.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Zkuste to na papíře",
              text: "Nakreslete perem pět dlouhých kroucených čar, které se co nejčastěji kříží, vlevo napište číslice a vpravo písmena a požádejte někoho, ať jen očima řekne, kde končí čára 3. Pak si role vyměňte. Rychle zjistíte, že nejtěžší jsou ostrá křížení: právě tam je i ve hře nejvíc chyb.",
            },
            shot("Spletité čáry", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tipy",
          h2: "Zraková percepce: jak čáru neztratit",
          blocks: [
            {
              t: "ul",
              items: [
                "**U křížení zpomalte.** Většina chyb vzniká tam, kde se dvě čáry dotýkají pod ostrým úhlem. Než pokračujete, ověřte si, kam vaše čára vede.",
                "**Bez rukou.** S prstem je to snazší, a právě proto je tahle hra o očích.",
                "**Čára se ztratila? Začněte znovu.** Vraťte se na začátek, místo abyste tipovali uprostřed klubka.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Další cvičení jen pro oči",
              text: "Schulteho tabulka: najděte čísla od 1 do 25 popořadě periferním viděním.",
              button: "Vyzkoušet online",
            },
          ],
        },
      ],
      faq: [
        { q: "Co toto cvičení trénuje?", a: "Sledovat čáru mezi rušivými prvky vyžaduje sledovací pohyby očí a výběrovou pozornost. Jako u každé logické hry se zlepšujete hlavně ve hře samotné." },
        { q: "Proč čáru nesledovat prstem?", a: "S prstem je to mnohem snazší: drží místo, zatímco oči bloudí. Smyslem je, aby trasu držel jen pohled." },
        { q: "Jsou to cvičení zrakové percepce pro děti?", a: "Pracovní listy zrakové percepce pro předškoláky trénují něco jiného. Tato hra je pro dospělé: desítky křížících se čar, smyčky a časomíra." },
        { q: "Je hra zdarma?", a: "Ano, je to jedna z her zdarma v Brainuře, bez reklam." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (hádanky s obrázky) ─────────────────────────
  {
    key: "mathmoji",
    slug: "matematicke-hadanky-s-obrazky",
    name: "Mathmoji",
    blurb: "Příklady s obrázky: zjistěte, kolik má každý symbol, a vyřešte poslední řádek.",
    page: {
      title: "Matematické hádanky s obrázky a emoji",
      description:
        "Matematické hádanky s obrázky pro dospělé: zjistěte číslo za každým symbolem a vyřešte poslední příklad. Ukázka s řešením a známé pasti.",
      h1: "Hádanky s obrázky: hra „Mathmoji“",
      cluster: "hádanky s obrázky · rovnice s obrázky · emoji hádanky",
      lead:
        "Několik příkladů, ve kterých místo čísel stojí symboly. Zjistěte, kolik má který obrázek, a vyřešte poslední řádek. Takové hádanky s obrázky kolují po sociálních sítích; v Brainuře se hra jmenuje „Mathmoji“.",
      howToPlay: [
        { title: "Dívejte se", text: "Každý symbol znamená určité číslo." },
        { title: "Řešte krok za krokem", text: "Začněte příkladem s jednou neznámou, pak dosazujte." },
        { title: "Odpovězte", text: "Vyřešte poslední řádek a vyberte správnou odpověď." },
      ],
      sections: [
        {
          id: "priklad",
          h2: "Hádanky s obrázky: ukázka s řešením",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Je tu jen jeden druh symbolu, takže jablko má hodnotu **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dva banány = 18, takže banán má hodnotu **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Rovnice s obrázky: metoda ve čtyřech krocích",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najděte nejjednodušší řádek", text: "Ten s jediným druhem symbolu nebo se dvěma, z nichž jeden už znáte." },
                { title: "Zapište hodnotu", text: "V duchu nebo na papír: 🍎 = 10. Nespoléhejte na pocit." },
                { title: "Dosaďte", text: "Zjištěnou hodnotu dosaďte do ostatních řádků: každý má teď o neznámou méně." },
                { title: "Znovu si přečtěte poslední řádek", text: "Před výběrem odpovědi zkontrolujte znaménka, počet symbolů a na co se otázka ptá." },
              ],
            },
            {
              t: "p",
              text: "Je to stejný postup jako u soustav rovnic ve škole, jen s ovocem a zvířaty místo x a y. Kdo postupuje krok za krokem, dělá mnohem méně chyb než ten, kdo tipuje od oka.",
            },
          ],
        },
        {
          id: "pasti",
          h2: "Jak se nenachytat",
          blocks: [
            {
              t: "p",
              text: "Chybné odpovědi nejsou náhodné: vycházejí z typických chyb. Příliš snadnou odpověď se vyplatí zkontrolovat:",
            },
            {
              t: "ul",
              items: [
                "**zaměněné znaménko**: + přečtené jako −;",
                "**zapomenutý násobek**: symbol započítaný jednou místo dvakrát;",
                "odpověď **o jedna větší nebo menší**;",
                "**prohozené hodnoty** dvou symbolů.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "U některých hádanek je otázka obrácená: ptá se na hodnotu symbolu nebo na chybějící znaménko v příkladu. Nejdřív si přečtěte, na co se ptá, pak počítejte.",
            },
          ],
        },
        {
          id: "socialni-site",
          h2: "Proč se tyhle hádanky tolik sdílejí",
          blocks: [
            {
              t: "p",
              text: "Příklady s obrázky vypadají jako vtip, ale je to skutečná algebra: každý symbol je proměnná a řešení je stejné dosazování jako ve škole. Jednoduché obrázky a zákeřný poslední řádek: proto se sdílejí a o výsledku se diskutuje.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Musím umět dobře počítat?", a: "Ne. Příklady jsou jednoduché, obtížnost je v pozorném čtení a v logice krok za krokem." },
        { q: "Jsou to hádanky pro děti?", a: "První úrovně zvládne každý, ale dál přicházejí zákeřnější hádanky pro dospělé: pasti v odpovědích a obrácené otázky." },
        { q: "Je „Mathmoji“ zdarma?", a: "Je to hra Premium, součást předplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Počítací had ─────────────────────────
  {
    key: "math-snake",
    slug: "pocitaci-had",
    name: "Počítací had",
    blurb: "Naveďte hada ke správnému výsledku: chybné číslo ukončí hru.",
    page: {
      title: "Počítací had: hra had s příklady",
      description:
        "Počítací had je hra had s příklady: naveďte hada ke správnému výsledku, chybné číslo hru ukončí. Pravidla a tipy pro tuto počítací hru.",
      h1: "Počítací had: had s příklady",
      cluster: "Počítací had · had hra · počítací hry",
      lead:
        "Klasický had s jednou změnou: nad hrací plochou je příklad a had musí sníst správný výsledek. Kousne-li do špatného čísla, hra končí.",
      howToPlay: [
        { title: "Počítejte", text: "Vyřešte příklad v bublině." },
        { title: "Řiďte", text: "Šipkami naveďte hada ke správnému výsledku." },
        { title: "Bez chyb", text: "Chybné číslo hru okamžitě ukončí." },
        { title: "Růst", text: "Každá správná odpověď přinese nový příklad a delšího hada. Okraji projdete na druhou stranu, ale kousnout se do ocasu nesmíte." },
      ],
      sections: [
        {
          id: "dve-ulohy",
          h2: "Dvě úlohy najednou",
          blocks: [
            {
              t: "p",
              text: "Hra vás nutí současně počítat a plánovat trasu. Zastavit se a přemýšlet nejde: had se pořád hýbe, takže odpověď musí přijít, zatímco řídíte. Dál jsou příklady těžší a had rychlejší a delší.",
            },
            {
              t: "p",
              text: "Proto se tu častěji pokazí trasa než příklad: zatímco hledáte výsledek, musíte vědět, kde je hlava a ocas a která cesta ke správnému číslu je ještě volná. Počítání z hlavy a plánování se přetahují o stejnou pozornost.",
            },
            {
              t: "compare",
              good: { title: "Dá se napravit", items: ["Špatná zatáčka", "Dlouhá okliká", "Průchod okrajem"] },
              bad: { title: "Konec hry", items: ["Sníst chybné číslo", "Kousnout se do ocasu"] },
            },
            shot("Počítací had", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tipy",
          h2: "Had hra: tipy",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Nejdřív počítat, pak řídit", text: "Špatnou zatáčku napravíte, chybné číslo ne." },
                { title: "Využijte okraje", text: "Vyjet na jedné straně a vjet na druhé bývá nejkratší cesta." },
                { title: "Hlídejte ocas", text: "Když had roste, zatáčejte tak, aby zbylo místo na další." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Hra Premium",
              text: "Hry Premium jsou součástí předplatného Premium. Dobrý začátek jsou „Rychlé počty“, trénink počítání zpaměti zdarma.",
            },
          ],
        },
      ],
      faq: [
        { q: "Jaké počítání ve hře je?", a: "Rychlé počítání zpaměti, které se během hry ztěžuje." },
        { q: "Čím se liší od obyčejného hada?", a: "Ovládání je stejné, ale správná „potrava“ je jen jedna: správný výsledek příkladu. Každé jiné číslo hru ukončí, takže nejdřív počítat, pak řídit." },
        { q: "Je „Počítací had“ zdarma?", a: "Je to hra Premium, součást předplatného Premium. Alternativa zdarma jsou „Rychlé počty“." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zrcadlové čtení (zrcadlové písmo) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "zrcadlove-pismo",
    name: "Zrcadlové čtení",
    blurb: "Přečtěte zrcadlově obrácený text a odpovězte na otázku.",
    page: {
      title: "Zrcadlové písmo: jak ho číst rychleji",
      description:
        "Krátký text zrcadlovým písmem nebo vzhůru nohama a pak otázka. Proč se zrcadlové písmo čte těžko, jak ho číst rychleji a Leonardo da Vinci.",
      h1: "Zrcadlové písmo: zrcadlený a obrácený text",
      cluster: "zrcadlové písmo · zrcadlové čtení · čtení pozpátku",
      lead:
        "Krátký text je napsaný zrcadlovým písmem, jako byste ho viděli v zrcadle. Přečtěte ho, než vyprší čas, a odpovězte na otázku. Hra má sestřičku, „Čtení vzhůru nohama“, kde je text obrácený.",
      howToPlay: [
        { title: "Čtěte", text: "Pozorně si přečtěte zrcadlený text. Máte tolik času, kolik dovolí úroveň." },
        { title: "Odpovězte", text: "Odpovězte na otázku k přečtenému." },
        { title: "Postupujte", text: "Na vysokých úrovních se některá slova rozmazávají, písmena se k sobě přibližují a text se naklání." },
      ],
      sections: [
        {
          id: "proc-tezke",
          h2: "Proč se zrcadlové písmo čte těžko",
          blocks: [
            { t: "p", text: "Zkušený čtenář pozná celé slovo jedním pohledem. Když text zrcadlíte, tahle zkratka zmizí:" },
            {
              t: "ul",
              items: [
                "písmena jako **b** a **d**, **p** a **q** se mění jedno v druhé;",
                "známé tvary slov mizí;",
                "oči musí jít zprava doleva.",
              ],
            },
            {
              t: "p",
              text: "Zrcadlové čtení proto jde zpočátku pomalu, podobně jako čtení pozpátku: čtete skoro písmeno po písmenu a zrychlujete, jak vám zrcadlené tvary zevšední. Protože po textu přicházejí otázky, rozluštit ho nestačí: obsah musíte udržet, zatímco pozornost je u písmen.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Zkuste to bez aplikace",
              text: "Napište své jméno na papír, přiložte ho popsanou stranou k oknu nebo před zrcadlo a zrcadlový obraz přečtěte nahlas. Pak totéž s delší větou. Obvykle první slovo jde ztuha a po pár sekundách oko začne zrcadlená písmena chytat: přesně to hra trénuje, jen doma.",
            },
            shot("Zrcadlové čtení", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Zrcadlové písmo: od Leonarda da Vinciho k této hře",
          blocks: [
            {
              t: "p",
              text: "Nejslavnějším mistrem zrcadlového písma je Leonardo da Vinci: své zápisníky plnil zrcadleným rukopisem psaným zprava doleva.",
            },
            {
              t: "table",
              head: ["Hra", "Jak je text otočený", "Přístup"],
              rows: [
                ["**Čtení vzhůru nohama**", "Vzhůru nohama", "Zdarma"],
                ["**Tato hra**", "Zrcadlově zleva doprava", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "U dětí, které se učí psát, je převracení písmen a zrcadlové psaní běžné a většinou samo odezní. Pokud vás to znepokojuje, poraďte se s odborníkem (učitelem, logopedem nebo pediatrem): tato hra o tom nic neříká.",
            },
          ],
        },
        {
          id: "tipy",
          h2: "Jak číst zrcadlený text rychleji",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začněte vpravo", text: "Najděte začátek řádku a čtěte po blocích dvou tří slov." },
                { title: "Opírejte se o význam", text: "Když je téma jasné, mnoho slov uhodnete podle prvních písmen." },
                { title: "Nevracejte se", text: "Čtěte dál: otázky se týkají podstaty, ne každého slova." },
              ],
            },
            {
              t: "cta",
              href: "/clanky/rychlocteni",
              title: "A co běžné čtení?",
              text: "Co výzkum říká o rychločtení a jak opravdu číst rychleji, aniž byste ztratili obsah.",
              button: "Přečíst článek",
            },
          ],
        },
      ],
      faq: [
        { q: "Má smysl trénovat zrcadlové čtení?", a: "Je to zábavný způsob, jak zautomatizovanou dovednost znovu ztížit, a s tréninkem čtete rychleji. Důkazy, že to obecně zlepšuje čtení nebo myšlení, nejsou: berte to jako výzvu." },
        { q: "Jaký je rozdíl oproti psaní zrcadlovým písmem?", a: "Jsou to dvě strany téže věci: zrcadlovým písmem píšete zrcadleným rukopisem jako Leonardo; tady takový text čtete." },
        { q: "Je čtení pozpátku totéž?", a: "Skoro. Čtení pozpátku obvykle znamená číst slova od konce; tady je zrcadlený celý text, takže jsou obrácená i samotná písmena." },
        { q: "Jsou hry na čtení zdarma?", a: "„Čtení vzhůru nohama“ je zdarma, tato hra patří k Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdonův test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdonuv-test",
    name: "Bourdonův test",
    blurb: "Bourdonův škrtací test jako hra: najděte a spočítejte všechny cíle v mřížce.",
    page: {
      title: "Bourdonův test online: test pozornosti jako hra",
      description:
        "Bourdonův test jako hra na pozornost: počítejte písmena, číslice, oka na kostce nebo souhvězdí. Odkud test pochází a jak se vyhnout chybám.",
      h1: "Bourdonův test: klasický test pozornosti jako hra",
      cluster: "Bourdonův test · test pozornosti · škrtací test",
      lead:
        "Bourdonův test jako hra: v Brainuře máte mřížku plnou znaků a jeden cíl. Pečlivě mřížku projděte, spočítejte každý výskyt cíle a vyberte správný počet, než vyprší čas.",
      howToPlay: [
        { title: "Podívejte se na cíl", text: "Nad mřížkou je písmeno, číslice, strana kostky nebo souhvězdí." },
        { title: "Hledejte a počítejte", text: "Spočítejte každý výskyt cíle v mřížce." },
        { title: "Vyberte počet", text: "Z odpovědí vyberte správný součet." },
        { title: "Včas", text: "Odpovězte dřív, než vyprší čas. Na vysokých úrovních jsou mřížky plnější a znaky si podobnější." },
      ],
      sections: [
        {
          id: "rezimy",
          h2: "Čtyři režimy",
          blocks: [
            {
              t: "table",
              head: ["Režim", "Co počítáte", "Kde je obtížnost"],
              rows: [
                ["**Písmena**", "Cílové písmeno", "Podobná písmena, třeba b a d"],
                ["**Číslice**", "Cílovou číslici", "Podobné číslice, třeba 6 a 9"],
                ["**Kostka**", "Jednu stranu kostky", "Rozlišit pět a šest ok jedním pohledem"],
                ["**Souhvězdí**", "Vzor hvězd", "Vzory místo znaků"],
              ],
            },
            shot("Bourdonův test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "co-to-je",
          h2: "Co je Bourdonův test",
          blocks: [
            {
              t: "p",
              text: "Úloha sahá k francouzskému psychologovi **Benjaminu Bourdonovi**, který na konci devatenáctého století popsal pokus se škrtáním písmen. Její varianty, **škrtací testy**, se v psychologii dodnes používají ke zjištění, jak vytrvalá a výběrová je něčí pozornost: jak rovnoměrně člověk materiál prochází, aniž by cíle vynechával nebo počítal dvakrát. V Česku ho mnoho lidí zná ze škol a psychologických vyšetření.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Hra, ne vyšetření",
              text: "U psychologa je to měřicí nástroj s přísným postupem a normami. Tady je to cvičná hra pro dospělé: jako test pozornosti výsledek nic neznamená a poruchu pozornosti může posoudit jen odborník.",
            },
          ],
        },
        {
          id: "rodina",
          h2: "Škrtací test a jeho příbuzní: od písmen po d2",
          blocks: [
            {
              t: "p",
              text: "Po Bourdonovi vzniklo mnoho podobných úloh. Všechny mají stejnou stavbu: hodně materiálu k projití, málo cílů mezi podobnými znaky a čas, který běží.",
            },
            {
              t: "table",
              head: ["Úloha", "Co hledáte"],
              rows: [
                ["**Škrtání písmen**", "Jedno nebo dvě písmena v řádcích tištěných písmen"],
                ["**Test d2**", "Písmeno d se dvěma čárkami mezi d a p s jiným počtem čárek"],
                ["**Tato hra**", "Písmena, číslice, strany kostky nebo souhvězdí, počítané místo škrtání"],
              ],
              note: "V psychologii se tyto úlohy zadávají podle přísných pravidel; ve hře slouží jen k procvičení.",
            },
          ],
        },
        {
          id: "bez-chyb",
          h2: "Jak udělat test pozornosti bez chyb",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Držte pevnou trasu", text: "Řádek po řádku, jako při čtení. Skákání po mřížce je hlavní příčinou vynechání a dvojího počítání." },
                { title: "Počítejte průběžně", text: "Součet si držte během cesty, místo abyste ho chtěli vidět jedním pohledem." },
                { title: "Ověřte si podobné znaky", text: "Rychlý druhý pohled stojí míň než chybná odpověď." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Další klasické cvičení pozornosti",
              text: "Stroopův test: vyberte barvu, ne slovo, a změřte svůj interferenční efekt.",
              button: "Vyzkoušet online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Co měří škrtací test?", a: "Vytrvalou a výběrovou pozornost: schopnost dlouho a přesně hledat cíl mezi rušivými znaky. Herní verze slouží k procvičení, ne k měření." },
        { q: "Je to Bourdonův test, jaký dělají psychologové?", a: "Ne. Psycholog zadává standardizovanou verzi s přesným postupem a normami. Tato hra si bere jen myšlenku a je určená k tréninku pro dospělé." },
        { q: "Je hra zdarma?", a: "Je to hra Premium, součást předplatného Premium." },
      ],
      updated: U,
    },
  },
];
