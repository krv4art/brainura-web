// Slovenské stránky hier, druhá časť (03.12.2026). Jadrá — docs/growth/seo/pages/games/<key>.sk.md. Vykanie.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./sk-games";

const U = "2026-12-03";

export const SK_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Štvrte (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Štvrte",
    blurb: "Japonská hádanka Shikaku: rozdeľte mriežku na obdĺžniky podľa čísel.",
    page: {
      title: "Shikaku: pravidlá logickej hádanky a tipy",
      description:
        "Shikaku je japonská logická hádanka: rozdeľte mriežku na obdĺžniky s plochou rovnou číslu vnútri. Pravidlá, tipy a úrovne v Brainure.",
      h1: "Shikaku: logická hádanka s obdĺžnikmi",
      cluster: "logické hádanky · logické hlavolamy · japonské hádanky",
      lead:
        "Shikaku je japonská logická hádanka: rozdeľte mriežku na obdĺžniky tak, aby v každom bolo práve jedno číslo a to číslo sa rovnalo ploche obdĺžnika. Počítate len políčka, zvyšok je logika. V Brainure sa hra volá „Štvrte“.",
      howToPlay: [
        { title: "Kreslite", text: "Ťahom prsta po mriežke nakreslíte obdĺžnik." },
        { title: "Jedno číslo na diel", text: "V každom obdĺžniku je práve jedno číslo." },
        { title: "Plocha = číslo", text: "Počet políčok sa rovná tomuto číslu." },
        { title: "Vyplňte všetko", text: "Pokryte celú mriežku bez medzier a prekrytí. Ťuknutím na obdĺžnik ho zmažete." },
      ],
      sections: [
        {
          id: "tvary",
          h2: "Aké obdĺžniky každé číslo dovoľuje",
          blocks: [
            {
              t: "table",
              head: ["Číslo", "Možné obdĺžniky", "Ako to pomáha"],
              rows: [
                ["1", "1×1", "Vždy jedno políčko: kreslite hneď"],
                ["4", "1×4, 2×2, 4×1", "Tri tvary, často sa zmestí len jeden"],
                ["5, 7 (prvočísla)", "1×5, 5×1 · 1×7, 7×1", "Len rovné pásy: najviac dva smery"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Štyri tvary: počkajte, kým sa vyjasnia susedia"],
              ],
            },
            shot("Štvrte", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "riesenie",
          h2: "Ako vyriešiť Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začnite zjavným", text: "Jednotky a čísla v rohu alebo zovreté medzi inými číslami majú často len jeden možný tvar." },
                { title: "Pozerajte sa na prázdne políčka", text: "Ak na políčko dosiahne obdĺžnik len jediného čísla, patrí k nemu. To často odomkne ťažkú hádanku." },
                { title: "Využite prvočísla", text: "5 alebo 7 je vždy rovný pás: kontrolujete najviac dva smery." },
                { title: "Po každom ťahu skontrolujte", text: "Každý obdĺžnik uberie možnosti susedom. Pozrite sa, ktoré čísla vedľa sú teraz jednoznačné." },
              ],
            },
          ],
        },
        {
          id: "logicke-hadanky",
          h2: "Logické hádanky z Japonska: úrovne a pôvod",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "prvé mriežky, veľa nápoved" },
                { value: "10×10", label: "najväčšie mriežky, menej nápoved" },
                { value: "1", label: "riešenie na zadanie, bez tipovania" },
              ],
            },
            {
              t: "p",
              text: "Mriežky rastú cez 6×6, 7×7 a 8×8 až k 9×9 a 10×10. Hádanka pochádza z Japonska, kde ju preslávili časopisy s logickými hlavolamami; vo svete sa jej hovorí **Shikaku** („rozdeliť na štvorce“), v Brainure „Štvrte“.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Aké sú pravidlá Shikaku?", a: "Rozdeľte mriežku na obdĺžniky tak, aby každý obsahoval práve jedno číslo a jeho plocha sa tomuto číslu rovnala. Každé políčko patrí do jedného obdĺžnika." },
        { q: "Musí sa tipovať?", a: "Nie. Každé zadanie v Brainure má práve jedno riešenie a nájdete ho len logikou." },
        { q: "Aké logické hlavolamy sa podobajú na Shikaku?", a: "Sudoku a kakuro patria do rovnakej rodiny číselných hádanok v mriežke. Sudoku je v Brainure tiež." },
        { q: "Sú „Štvrte“ zadarmo?", a: "Je to hra Premium, súčasť predplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zrkadlová kresba ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "zrkadlova-kresba",
    name: "Zrkadlová kresba",
    blurb: "Dokreslite druhú polovicu obrázka súmerne podľa osi.",
    page: {
      title: "Zrkadlová kresba: dokreslite súmernú polovicu",
      description:
        "Zrkadlová kresba ako hra na priestorovú predstavivosť: dokreslite súmernú polovicu obrázka políčko po políčku. Osová súmernosť, úrovne a tipy.",
      h1: "Zrkadlová kresba: dokončite súmerný obrázok",
      cluster: "kreslenie do zrkadla · osová súmernosť · priestorová predstavivosť",
      lead:
        "Hra začína polovicou obrázka v mriežke. Dokreslite druhú: presný obraz v zrkadle položenom na čiarkovanú os, prstom, políčko po políčku.",
      howToPlay: [
        { title: "Začnite pri osi", text: "Ťuknite na východiskový bod na čiarkovanej čiare." },
        { title: "Kreslite", text: "Pohybujte prstom. Čiara zostáva rovná a pri zmene smeru sa zafixuje roh." },
        { title: "Opravujte opatrne", text: "Návrat po vlastnej čiare ju maže, ale každý zmazaný roh stojí presnosť." },
        { title: "Cieľ", text: "Dôjdite do cieľového krúžku a uvidíte, aká presná je vaša polovica." },
      ],
      sections: [
        {
          id: "preco-tazke",
          h2: "Prečo je kreslenie do zrkadla ťažšie, než vyzerá",
          blocks: [
            {
              t: "p",
              text: "Zrkadlo prehodí ľavú a pravú stranu, ale hore a dole nechá na mieste. Ruka chce tvar jednoducho odkopírovať, takže každá zákruta je malé rozhodnutie: k osi, alebo od osi? Čím ďalej čiara od osi vedie, tým ľahšie stratíte vzdialenosť: chybu o jedno políčko pri prvom rohu ťaháte až do cieľa.",
            },
            {
              t: "table",
              head: ["Úroveň", "Čo vidíte počas kreslenia"],
              rows: [
                ["1–10", "Správnu cestu ako slabú stopu"],
                ["11+", "Nič: kreslíte naslepo, riešenie sa ukáže v cieli"],
                ["Vyššie", "Viac rohov a viac samostatných častí obrázka"],
              ],
            },
            shot("Zrkadlová kresba", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "osova-sumernost",
          h2: "Osová súmernosť v mriežke: pravidlo na tri riadky",
          blocks: [
            {
              t: "p",
              text: "Osová súmernosť je všade: motýlie krídla, priečelia mnohých budov, list, naša vlastná tvár, ktorá však nikdy nie je úplne súmerná. Keďže ju vidíme stále, zdá sa ľahké ju napodobniť. Mozog súmerný tvar spozná okamžite, ale skladať ho bod po bode je niečo iné: musíte merať vzdialenosti a v hlave obracať smery.",
            },
            {
              t: "table",
              head: ["Na predlohe", "V polovici, ktorú kreslíte"],
              rows: [
                ["Dve políčka vľavo od osi", "Dve políčka vpravo od osi"],
                ["Čiara hore doprava", "Čiara hore doľava"],
                ["Roh hore", "Roh v rovnakej výške"],
              ],
              note: "Vzdialenosti od osi zostávajú rovnaké, vodorovné smery sa obracajú, výška sa nemení.",
            },
          ],
        },
        {
          id: "tipy",
          h2: "Ako druhú polovicu nakresliť presne",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najprv očami", text: "Pohľad pozdĺž predlohy pred začiatkom ušetrí neskoršie mazanie." },
                { title: "Počítajte políčka, neodhadujte", text: "Každý zrkadlený roh je od osi rovnako ďaleko ako originál." },
                { title: "Od rohu k rohu", text: "Nájdite ďalší roh predlohy, zrkadlite jeho polohu a až potom ťahajte čiaru." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nejde o laboratórny „zrkadlový test“",
              text: "V klasickej laboratórnej úlohe obťahujete tvar a vlastnú ruku vidíte len v zrkadle. Tu ruku vidíte normálne a zrkadlenú polovicu kreslíte sami.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Čo zrkadlová kresba trénuje?", a: "Priestorovú predstavivosť: udržať tvar v hlave a obrátiť ho. Zábavné precvičenie práve tejto zručnosti; sľuby veľkých prínosov pre mozog výskum nepotvrdzuje." },
        { q: "Je to to isté ako kresliť oboma rukami naraz?", a: "Nie. Kreslenie oboma rukami naraz je koordinácia: na to má Brainura hru „Synchrónna kresba“. Tu jedna ruka kreslí súmernú polovicu." },
        { q: "Je to zrkadlový test?", a: "Nie. V klasickom teste obťahujete tvar a pozeráte sa na ruku v zrkadle. Tu ruku vidíte normálne a zrkadlenú polovicu kreslíte sami." },
        { q: "Je hra zadarmo?", a: "Je to hra Premium, súčasť predplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Uhádni emóciu (mimika tváre) ─────────────────────────
  {
    key: "read-the-face",
    slug: "mimika-tvare",
    name: "Uhádni emóciu",
    blurb: "Pomenujte emóciu na tvári, od širokého úsmevu po záblesk pohŕdania.",
    page: {
      title: "Mimika tváre: hra na rozpoznávanie emócií",
      description:
        "Hra „Uhádni emóciu“: spoznávajte emócie podľa mimiky tváre, od širokého úsmevu po pohŕdanie, a naučte sa rozlíšiť tie podobné.",
      h1: "Mimika tváre: emócie v tvári",
      cluster: "rozpoznávanie emócií · výrazy tváre · mikrovýrazy",
      lead:
        "Princíp je jednoduchý: objaví sa tvár a vy pomenujete emóciu, ktorú vyjadruje. Na vysokých úrovniach je mimika tváre jemnejšia, výraz blikne na zlomok sekundy alebo vidíte len oči. Tak trénujete čítanie emócií z tváre v krátkych kolách.",
      howToPlay: [
        { title: "Pozerajte sa", text: "Objaví sa tvár. Ťuknite na emóciu, ktorú ukazuje." },
        { title: "Odpovedajte rýchlo", text: "Čím rýchlejšia odpoveď, tým viac bodov za tvár." },
        { title: "Učte sa z chýb", text: "Chyba? Tvár sa ukáže s plným výrazom a správny názov sa rozsvieti." },
        { title: "Postupujte", text: "Emócie sú jemnejšie a odpovede si podobnejšie. Ďalej tvár len blikne, niekedy uvidíte len oči." },
      ],
      sections: [
        {
          id: "rozpoznavanie-emocii",
          h2: "Mimika tváre a rozpoznávanie emócií: na čo sa pozerať",
          blocks: [
            {
              t: "table",
              caption: "Výrazy tváre: na čo sa pozerať",
              head: ["Emócia", "Znaky"],
              rows: [
                ["**Radosť** (úprimná)", "Líca sa zdvihnú a okolo očí sa objavia vrásky od smiechu. Zdvorilý úsmev často zostane len na perách."],
                ["**Prekvapenie**", "Obočie sa zdvihne do oblúka, oči sa doširoka otvoria, sánka padne."],
                ["**Strach**", "Oči tiež doširoka, ale obočie sa stiahne k sebe a pery sa natiahnu do strán."],
                ["**Hnev**", "Obočie dole a k sebe, pery pevne zovreté."],
                ["**Znechutenie**", "Nos sa nakrčí, horná pera sa zdvihne."],
                ["**Pohŕdanie**", "Jednostranné: jeden kútik úst sa napne a zdvihne."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Strach, alebo prekvapenie?",
              text: "Pri oboch sa oči doširoka otvoria. Pozerajte sa na obočie: zdvihnuté do oblúka je prekvapenie, stiahnuté k sebe strach.",
            },
            shot("Uhádni emóciu", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "tvare",
          h2: "Tváre kreslené kódom: ako vznikajú",
          blocks: [
            {
              t: "p",
              text: "Tváre kreslí aplikácia sama, podľa pohybov svalov, z ktorých sa každý výraz skladá, podľa **systému kódovania tvárových pohybov (FACS)**, ktorý používajú výskumníci. Hra tak môže presne nastaviť, aký silný výraz je, a ukázať tú istú emóciu na tvárach rôzneho veku a vzhľadu.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emócií: šesť klasických a pohŕdanie" },
                { value: "1", label: "z nich je vidieť len na jednej strane tváre" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "A mikrovýrazy?",
              text: "Krátke bliknutie tváre na vysokých úrovniach pripomína takzvané mikrovýrazy. Je to však cvičenie pozornosti k tváram, nie „detektor lži“: z mimiky sa spoľahlivo nespozná, či niekto klame.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Dá sa rozpoznávanie emócií naučiť?", a: "Tréningom ľudia v takých úlohách spoznávajú výrazy tváre rýchlejšie a presnejšie. V skutočnom rozhovore hrá rolu aj kontext, hlas a držanie tela: berte hru ako tréning pozornosti, nie ako test empatie." },
        { q: "Aké emócie sú v hre?", a: "Radosť, smútok, hnev, strach, prekvapenie, znechutenie a pohŕdanie, v rôznej sile." },
        { q: "Je to test emočnej inteligencie?", a: "Nie. Testy emočnej inteligencie sú dotazníky o správaní a vzťahoch. „Uhádni emóciu“ je hra na rozpoznávanie výrazov tváre." },
        { q: "Je hra zadarmo?", a: "Je to hra Premium, súčasť predplatného Premium. Do Premium patrí aj „Empat“, rýchlejšia hra o príjemných a nepríjemných výrazoch." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spletité čiary ─────────────────────────
  {
    key: "line-tracing",
    slug: "spletite-ciary",
    name: "Spletité čiary",
    blurb: "Sledujte očami jednu čiaru v spleti a nájdite, kde končí.",
    page: {
      title: "Spletité čiary: cvičenie zrakového vnímania",
      description:
        "„Spletité čiary“: sledujte jednu čiaru spleťou len očami a nájdite, kde končí. Cvičenie zrakového vnímania a pozornosti pre dospelých.",
      h1: "Spletité čiary: sledujte čiaru očami",
      cluster: "sledovanie čiar · zrakové vnímanie · bludisko čiar",
      lead:
        "Vľavo číslice, vpravo písmená a v strede klbko krížiacich sa čiar. Jednu čiaru sledujete len očami a ťuknete na písmeno, kde vaša čiara končí. Žiadny pracovný list pre predškolákov: desiatky križovaní a časomiera.",
      howToPlay: [
        { title: "Nájdite začiatok", text: "Pod klbkom sa objaví číslica. Nájdite jej čiaru vľavo." },
        { title: "Sledujte očami", text: "Prejdite čiaru všetkými križovaniami, bez prsta." },
        { title: "Ťuknite na koniec", text: "Ťuknite na písmeno, kde čiara končí." },
        { title: "Postupujte", text: "Na vysokých úrovniach je viac čiar, križovaní a slučiek." },
      ],
      sections: [
        {
          id: "povod",
          h2: "Odkiaľ nápad pochádza",
          blocks: [
            {
              t: "p",
              text: "Hra vychádza z **Groffmanovho testu zrakového sledovania** (Groffman Visual Tracing Test), úlohy z výskumu videnia a pozornosti: pohľadom sledujete čiaru v klbku bez pomoci prsta. Oči musia zostať na jednej trase, zatiaľ čo desiatky ďalších ich odvádzajú.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Skúste to na papieri",
              text: "Nakreslite perom päť dlhých kľukatých čiar, ktoré sa čo najčastejšie križujú, vľavo napíšte číslice a vpravo písmená a požiadajte niekoho, nech len očami povie, kde končí čiara 3. Potom si úlohy vymeňte. Rýchlo zistíte, že najťažšie sú ostré križovania: práve tam je aj v hre najviac chýb.",
            },
            {
              t: "p",
              text: "Na vysokých úrovniach pribúdajú slučky, kde sa čiara vracia takmer na miesto, odkiaľ vyšla, a dlhé úseky, ktoré idú tesne vedľa seba. Vtedy pomáha držať v hlave smer, ktorým čiara naposledy mierila, a pri každom križovaní pokračovať tým istým smerom. Čiara v hre sa nikdy neláme ostro bez dôvodu.",
            },
            shot("Spletité čiary", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tipy",
          h2: "Sledovanie čiar: ako čiaru nestratiť",
          blocks: [
            {
              t: "ul",
              items: [
                "**Pri križovaní spomaľte.** Väčšina chýb vzniká tam, kde sa dve čiary dotýkajú pod ostrým uhlom. Než pokračujete, overte si, kam vaša čiara vedie.",
                "**Bez rúk.** S prstom je to ľahšie, a práve preto je táto hra o očiach.",
                "**Čiara sa stratila? Začnite znova.** Vráťte sa na začiatok, namiesto tipovania uprostred klbka.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Ďalšie cvičenie len pre oči",
              text: "Schulteho tabuľka: nájdite čísla od 1 do 25 poporiadku periférnym videním.",
              button: "Vyskúšať online",
            },
          ],
        },
      ],
      faq: [
        { q: "Čo toto cvičenie trénuje?", a: "Sledovať čiaru medzi rušivými prvkami si vyžaduje sledovacie pohyby očí a výberovú pozornosť. Ako pri každej logickej hre sa zlepšujete hlavne v hre samotnej." },
        { q: "Prečo čiaru nesledovať prstom?", a: "S prstom je to oveľa ľahšie: drží miesto, zatiaľ čo oči blúdia. Zmyslom je, aby trasu držal len pohľad." },
        { q: "Sú to cvičenia zrakového vnímania pre deti?", a: "Pracovné listy pre predškolákov trénujú niečo iné. Táto hra je pre dospelých: desiatky krížiacich sa čiar, slučky a časomiera." },
        { q: "Je hra zadarmo?", a: "Áno, je to jedna z hier zadarmo v Brainure, bez reklám." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Mathmoji (hádanky s obrázkami) ─────────────────────────
  {
    key: "mathmoji",
    slug: "matematicke-hadanky-s-obrazkami",
    name: "Mathmoji",
    blurb: "Príklady s obrázkami: zistite, koľko má každý symbol, a vyriešte posledný riadok.",
    page: {
      title: "Matematické hádanky s obrázkami a emoji",
      description:
        "Matematické hádanky s obrázkami pre dospelých: zistite číslo za každým symbolom a vyriešte posledný príklad. Ukážka s riešením a známe pasce.",
      h1: "Matematické hádanky s obrázkami: hra „Mathmoji“",
      cluster: "rovnice s obrázkami · emoji hádanky · hlavolamy s ovocím",
      lead:
        "Vyzerá to takto: niekoľko príkladov, v ktorých namiesto čísel stoja symboly. Zistite, koľko má ktorý obrázok, a vyriešte posledný riadok. Takéto hádanky kolujú po sociálnych sieťach; v Brainure sa hra volá „Mathmoji“.",
      howToPlay: [
        { title: "Pozerajte sa", text: "Každý symbol znamená určité číslo." },
        { title: "Riešte krok za krokom", text: "Začnite príkladom s jednou neznámou, potom dosadzujte." },
        { title: "Odpovedzte", text: "Vyriešte posledný riadok a vyberte správnu odpoveď." },
      ],
      sections: [
        {
          id: "priklad",
          h2: "Matematické hádanky s obrázkami: ukážka s riešením",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Je tu len jeden druh symbolu, takže jablko má hodnotu **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dva banány = 18, takže banán má hodnotu **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Rovnice s obrázkami: metóda v štyroch krokoch",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Nájdite najjednoduchší riadok", text: "Ten s jediným druhom symbolu alebo s dvoma, z ktorých jeden už poznáte." },
                { title: "Zapíšte hodnotu", text: "V duchu alebo na papier: 🍎 = 10. Nespoliehajte sa na pocit." },
                { title: "Dosaďte", text: "Zistenú hodnotu dosaďte do ostatných riadkov: každý má teraz o neznámu menej." },
                { title: "Znova si prečítajte posledný riadok", text: "Pred výberom odpovede skontrolujte znamienka, počet symbolov a na čo sa otázka pýta." },
              ],
            },
            {
              t: "p",
              text: "Je to rovnaký postup ako pri sústavách rovníc v škole, len s ovocím a zvieratami namiesto x a y. Kto postupuje krok za krokom, robí oveľa menej chýb než ten, kto tipuje od oka.",
            },
          ],
        },
        {
          id: "pasce",
          h2: "Ako sa nenechať nachytať",
          blocks: [
            {
              t: "p",
              text: "Nesprávne odpovede nie sú náhodné: vychádzajú z typických chýb. Príliš ľahkú odpoveď sa oplatí skontrolovať:",
            },
            {
              t: "ul",
              items: [
                "**zamenené znamienko**: + prečítané ako −;",
                "**zabudnutý násobok**: symbol započítaný raz namiesto dvakrát;",
                "odpoveď **o jedna väčšia alebo menšia**;",
                "**prehodené hodnoty** dvoch symbolov.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Pri niektorých hádankách je otázka obrátená: pýta sa na hodnotu symbolu alebo na chýbajúce znamienko v príklade. Najprv si prečítajte, na čo sa pýta, potom počítajte.",
            },
          ],
        },
        {
          id: "socialne-siete",
          h2: "Prečo sa tieto hádanky toľko zdieľajú",
          blocks: [
            {
              t: "p",
              text: "Príklady s obrázkami vyzerajú ako vtip, ale je to skutočná algebra: každý symbol je premenná a riešenie je rovnaké dosadzovanie ako v škole. Jednoduché obrázky a zákerný posledný riadok: preto sa zdieľajú a o výsledku sa diskutuje.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Musím vedieť dobre počítať?", a: "Nie. Príklady sú jednoduché, obtiažnosť je v pozornom čítaní a v logike krok za krokom." },
        { q: "Sú to hádanky pre deti?", a: "Prvé úrovne zvládne každý, ale ďalej prichádzajú zákernejšie hádanky pre dospelých: pasce v odpovediach a obrátené otázky." },
        { q: "Je „Mathmoji“ zadarmo?", a: "Je to hra Premium, súčasť predplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Počtársky had ─────────────────────────
  {
    key: "math-snake",
    slug: "pocitarsky-had",
    name: "Počtársky had",
    blurb: "Naveďte hada k správnemu výsledku: nesprávne číslo ukončí hru.",
    page: {
      title: "Počtársky had: hra had s príkladmi",
      description:
        "Počtársky had je hra had s príkladmi: naveďte hada k správnemu výsledku, nesprávne číslo hru ukončí. Pravidlá a tipy pre túto počtársku hru.",
      h1: "Počtársky had: had s príkladmi",
      cluster: "hra had · had online · počtárske hry",
      lead:
        "Je to klasický had s jednou zmenou: nad hracou plochou je príklad a had musí zjesť správny výsledok. Keď zahryzne do zlého čísla, hra končí.",
      howToPlay: [
        { title: "Počítajte", text: "Vyriešte príklad v bubline." },
        { title: "Riaďte", text: "Šípkami naveďte hada k správnemu výsledku." },
        { title: "Bez chýb", text: "Nesprávne číslo hru okamžite ukončí." },
        { title: "Rast", text: "Každá správna odpoveď prinesie nový príklad a dlhšieho hada. Okrajom prejdete na druhú stranu, ale zahryznúť sa do chvosta nesmiete." },
      ],
      sections: [
        {
          id: "dve-ulohy",
          h2: "Dve úlohy naraz",
          blocks: [
            {
              t: "p",
              text: "Hra vás núti súčasne počítať a plánovať trasu. Zastaviť sa a premýšľať nejde: had sa stále hýbe, takže odpoveď musí prísť, zatiaľ čo riadite. Ďalej sú príklady ťažšie a had rýchlejší a dlhší.",
            },
            {
              t: "p",
              text: "Preto sa tu častejšie pokazí trasa než príklad: kým hľadáte výsledok, musíte vedieť, kde je hlava a chvost a ktorá cesta k správnemu číslu je ešte voľná. Počítanie z hlavy a plánovanie sa preťahujú o tú istú pozornosť. Ak hľadáte matematické hry online, táto je jedna z mála, kde výsledok nestačí poznať: musíte sa k nemu aj dostať.",
            },
            {
              t: "compare",
              good: { title: "Dá sa napraviť", items: ["Zlá zákruta", "Dlhá obchádzka", "Prechod okrajom"] },
              bad: { title: "Koniec hry", items: ["Zjesť nesprávne číslo", "Zahryznúť sa do chvosta"] },
            },
            shot("Počtársky had", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tipy",
          h2: "Hra had: tipy",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najprv počítať, potom riadiť", text: "Zlú zákrutu napravíte, nesprávne číslo nie." },
                { title: "Využite okraje", text: "Vyjsť na jednej strane a vojsť na druhej býva najkratšia cesta." },
                { title: "Strážte chvost", text: "Keď had rastie, zatáčajte tak, aby zostalo miesto na ďalší." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Hra Premium",
              text: "Hry Premium sú súčasťou predplatného Premium. Dobrý začiatok sú „Rýchle počty“, tréning počítania spamäti zadarmo.",
            },
          ],
        },
      ],
      faq: [
        { q: "Aké počítanie je v hre?", a: "Rýchle počítanie spamäti, ktoré sa počas hry sťažuje." },
        { q: "Čím sa líši od obyčajného hada?", a: "Ovládanie je rovnaké, ale správna „potrava“ je len jedna: správny výsledok príkladu. Každé iné číslo hru ukončí, takže najprv počítať, potom riadiť." },
        { q: "Je „Počtársky had“ zadarmo?", a: "Je to hra Premium, súčasť predplatného Premium. Alternatíva zadarmo sú „Rýchle počty“." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zrkadlové čítanie (zrkadlové písmo) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "zrkadlove-pismo",
    name: "Zrkadlové čítanie",
    blurb: "Prečítajte zrkadlovo obrátený text a odpovedzte na otázku.",
    page: {
      title: "Zrkadlové písmo: ako ho čítať rýchlejšie",
      description:
        "Krátky text zrkadlovým písmom alebo hore nohami a potom otázka. Prečo sa zrkadlové písmo číta ťažko, ako ho čítať rýchlejšie a Leonardo da Vinci.",
      h1: "Zrkadlové písmo: zrkadlený a obrátený text",
      cluster: "zrkadlové čítanie · čítanie odzadu · zrkadlový text",
      lead:
        "Krátky text je napísaný ako zrkadlové písmo, akoby ste ho videli v zrkadle. Prečítajte ho, kým nevyprší čas, a odpovedzte na otázku. Hra má sestričku, „Čítanie hore nohami“, kde je text obrátený.",
      howToPlay: [
        { title: "Čítajte", text: "Pozorne si prečítajte zrkadlený text. Máte toľko času, koľko dovolí úroveň." },
        { title: "Odpovedzte", text: "Odpovedzte na otázku k prečítanému." },
        { title: "Postupujte", text: "Na vysokých úrovniach sa niektoré slová rozmazávajú, písmená sa k sebe približujú a text sa nakláňa." },
      ],
      sections: [
        {
          id: "preco-tazke",
          h2: "Prečo sa zrkadlové písmo číta ťažko",
          blocks: [
            { t: "p", text: "Skúsený čitateľ spozná celé slovo jedným pohľadom. Keď text zrkadlíte, táto skratka zmizne:" },
            {
              t: "ul",
              items: [
                "písmená ako **b** a **d**, **p** a **q** sa menia jedno na druhé;",
                "známe tvary slov miznú;",
                "oči musia ísť sprava doľava.",
              ],
            },
            {
              t: "p",
              text: "Zrkadlové čítanie preto ide spočiatku pomaly, podobne ako čítanie odzadu: čítate takmer písmeno po písmene a zrýchľujete, ako vám zrkadlené tvary zovšednejú. Keďže po texte prichádzajú otázky, rozlúštiť ho nestačí: obsah musíte udržať, zatiaľ čo pozornosť je pri písmenách.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Skúste to bez aplikácie",
              text: "Napíšte svoje meno na papier, priložte ho popísanou stranou k oknu alebo pred zrkadlo a zrkadlový obraz prečítajte nahlas. Potom to isté s dlhšou vetou. Zvyčajne prvé slovo ide ťažko a po pár sekundách oko začne zrkadlené písmená chytať: presne to hra trénuje, len doma.",
            },
            shot("Zrkadlové čítanie", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Zrkadlové písmo: od Leonarda da Vinciho k tejto hre",
          blocks: [
            {
              t: "p",
              text: "Najslávnejším majstrom zrkadlového písma je Leonardo da Vinci: svoje zápisníky plnil zrkadleným rukopisom písaným sprava doľava.",
            },
            {
              t: "table",
              head: ["Hra", "Ako je text otočený", "Prístup"],
              rows: [
                ["**Čítanie hore nohami**", "Hore nohami", "Zadarmo"],
                ["**Táto hra**", "Zrkadlovo zľava doprava", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "U detí, ktoré sa učia písať, je prevracanie písmen a zrkadlové písanie bežné a väčšinou samo odznie. Ak vás to znepokojuje, poraďte sa s odborníkom (učiteľom, logopédom alebo pediatrom): táto hra o tom nič nehovorí.",
            },
          ],
        },
        {
          id: "tipy",
          h2: "Ako čítať zrkadlený text rýchlejšie",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začnite vpravo", text: "Nájdite začiatok riadku a čítajte po blokoch dvoch troch slov." },
                { title: "Opierajte sa o význam", text: "Keď je téma jasná, mnohé slová uhádnete podľa prvých písmen." },
                { title: "Nevracajte sa", text: "Čítajte ďalej: otázky sa týkajú podstaty, nie každého slova." },
              ],
            },
            {
              t: "cta",
              href: "/clanky/rychlocitanie",
              title: "A čo bežné čítanie?",
              text: "Čo výskum hovorí o rýchločítaní a ako naozaj čítať rýchlejšie bez straty obsahu.",
              button: "Prečítať článok",
            },
          ],
        },
      ],
      faq: [
        { q: "Má zmysel trénovať zrkadlové čítanie?", a: "Je to zábavný spôsob, ako zautomatizovanú zručnosť znova sťažiť, a s tréningom čítate rýchlejšie. Dôkazy, že to všeobecne zlepšuje čítanie alebo myslenie, nie sú: berte to ako výzvu." },
        { q: "Aký je rozdiel oproti písaniu zrkadlovým písmom?", a: "Sú to dve strany tej istej veci: zrkadlovým písmom píšete zrkadleným rukopisom ako Leonardo; tu taký text čítate." },
        { q: "Je čítanie odzadu to isté?", a: "Skoro. Čítanie odzadu zvyčajne znamená čítať slová od konca; tu je zrkadlený celý text, takže sú obrátené aj samotné písmená." },
        { q: "Sú hry na čítanie zadarmo?", a: "„Čítanie hore nohami“ je zadarmo, táto hra patrí k Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdonov test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdonov-test",
    name: "Bourdonov test",
    blurb: "Bourdonov škrtací test ako hra: nájdite a spočítajte všetky ciele v mriežke.",
    page: {
      title: "Bourdonov test online: test pozornosti ako hra",
      description:
        "Bourdonov test ako hra na pozornosť: počítajte písmená, číslice, oká na kocke alebo súhvezdia. Odkiaľ test pochádza a ako sa vyhnúť chybám.",
      h1: "Bourdonov test: klasický test pozornosti ako hra",
      cluster: "test pozornosti · škrtací test · test sústredenia",
      lead:
        "Klasická úloha na pozornosť ako hra: v Brainure máte mriežku plnú znakov a jeden cieľ. Starostlivo mriežku prejdite, spočítajte každý výskyt cieľa a vyberte správny počet, kým nevyprší čas.",
      howToPlay: [
        { title: "Pozrite sa na cieľ", text: "Nad mriežkou je písmeno, číslica, strana kocky alebo súhvezdie." },
        { title: "Hľadajte a počítajte", text: "Spočítajte každý výskyt cieľa v mriežke." },
        { title: "Vyberte počet", text: "Z odpovedí vyberte správny súčet." },
        { title: "Včas", text: "Odpovedzte skôr, než vyprší čas. Na vysokých úrovniach sú mriežky plnšie a znaky si podobnejšie." },
      ],
      sections: [
        {
          id: "rezimy",
          h2: "Štyri režimy",
          blocks: [
            {
              t: "table",
              head: ["Režim", "Čo počítate", "Kde je obtiažnosť"],
              rows: [
                ["**Písmená**", "Cieľové písmeno", "Podobné písmená, napríklad b a d"],
                ["**Číslice**", "Cieľovú číslicu", "Podobné číslice, napríklad 6 a 9"],
                ["**Kocka**", "Jednu stranu kocky", "Rozlíšiť päť a šesť ôk jedným pohľadom"],
                ["**Súhvezdia**", "Vzor hviezd", "Vzory namiesto znakov"],
              ],
            },
            shot("Bourdonov test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "co-to-je",
          h2: "Čo je Bourdonov test",
          blocks: [
            {
              t: "p",
              text: "Úloha siaha k francúzskemu psychológovi **Benjaminovi Bourdonovi**, ktorý na konci devätnásteho storočia opísal pokus so škrtaním písmen. Jej varianty, **škrtacie testy**, sa v psychológii dodnes používajú na zistenie, aká vytrvalá a výberová je niečia pozornosť: ako rovnomerne človek materiál prechádza bez vynechávania cieľov alebo dvojitého počítania. Na Slovensku ho mnohí poznajú zo škôl a psychologických vyšetrení.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Hra, nie vyšetrenie",
              text: "U psychológa je to merací nástroj s prísnym postupom a normami. Tu je to cvičná hra pre dospelých: výsledok nič nediagnostikuje a poruchu pozornosti môže posúdiť len odborník.",
            },
          ],
        },
        {
          id: "rodina",
          h2: "Škrtací test a jeho príbuzní: od písmen po d2",
          blocks: [
            {
              t: "p",
              text: "Po Bourdonovi vzniklo mnoho podobných úloh. Všetky majú rovnakú stavbu: veľa materiálu na prejdenie, málo cieľov medzi podobnými znakmi a čas, ktorý beží.",
            },
            {
              t: "table",
              head: ["Úloha", "Čo hľadáte"],
              rows: [
                ["**Škrtanie písmen**", "Jedno alebo dve písmená v riadkoch tlačených písmen"],
                ["**Test d2**", "Písmeno d s dvoma čiarkami medzi d a p s iným počtom čiarok"],
                ["**Táto hra**", "Písmená, číslice, strany kocky alebo súhvezdia, počítané namiesto škrtania"],
              ],
              note: "V psychológii sa tieto úlohy zadávajú podľa prísnych pravidiel; v hre slúžia len na precvičenie.",
            },
          ],
        },
        {
          id: "bez-chyb",
          h2: "Ako urobiť test pozornosti bez chýb",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Držte pevnú trasu", text: "Riadok po riadku, ako pri čítaní. Skákanie po mriežke je hlavnou príčinou vynechaní a dvojitého počítania." },
                { title: "Počítajte priebežne", text: "Súčet si držte počas cesty, namiesto snahy vidieť ho jedným pohľadom." },
                { title: "Overte si podobné znaky", text: "Rýchly druhý pohľad stojí menej než nesprávna odpoveď." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Ďalšie klasické cvičenie pozornosti",
              text: "Stroopov test: vyberte farbu, nie slovo, a zmerajte svoj interferenčný efekt.",
              button: "Vyskúšať online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Čo meria škrtací test?", a: "Vytrvalú a výberovú pozornosť: schopnosť dlho a presne hľadať cieľ medzi rušivými znakmi. Herná verzia slúži na precvičenie, nie na meranie." },
        { q: "Je to Bourdonov test, aký robia psychológovia?", a: "Nie. Psychológ zadáva štandardizovanú verziu s presným postupom a normami. Táto hra si berie len myšlienku a je určená na tréning pre dospelých." },
        { q: "Je hra zadarmo?", a: "Je to hra Premium, súčasť predplatného Premium." },
      ],
      updated: U,
    },
  },
];
