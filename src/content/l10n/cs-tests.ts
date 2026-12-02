// České stránky testů (cs.brainura.app, 02.12.2026, rozhodnutí vlastníka: stejná sada jako en/…/nl).
// Bez testu rychlosti čtení: pro češtinu chybí norma IReST (Trauzettel-Klosinski & Dietz 2012) a vlastní nevymýšlíme.
// Jádra — docs/growth/seo/pages/tests/<key>.cs.md, stav — STATUS_cs.md (repozitář aplikace).
// Hledanost: Google Keyword Planner, Česko, 01.12.2026 (semantics_cs.md).
// Fakta a zdroje jako EN. Vykání (jako v aplikaci), uvozovky „…“, bez rodových tvarů o uživateli.

import type { TestPageContent } from "./index";

const U = "2026-12-02";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const CS_TESTS: TestPageContent[] = [
  // ───────────────────────── Test paměti ─────────────────────────
  {
    key: "memory-test",
    slug: "test-pameti",
    name: "Test paměti",
    blurb: "Zopakujte číslice popředu, pozpátku nebo pořadí políček. Zjistěte svůj paměťový rozsah.",
    title: "Test paměti online zdarma: krátkodobá a pracovní paměť",
    description:
      "Test paměti online zdarma: zapamatujte si číslice popředu, pozpátku nebo políčka v tabulce a zjistěte rozsah své krátkodobé paměti. Výsledek hned.",
    h1: "Test paměti online",
    lead:
      "Kolik číslic udržíte v hlavě? Tento test paměti ukáže řadu, vy ji zopakujete a další je o jednu delší. Vyberte si číslice popředu, číslice pozpátku (test pracovní paměti) nebo pořadí políček v tabulce.",
    sections: [
      {
        id: "co-meri",
        h2: "Co tento test paměti měří",
        blocks: [
          {
            t: "p",
            text: "Test měří váš **paměťový rozsah**: nejdelší řadu, kterou hned po zhlédnutí bez chyby zopakujete. Úlohy na rozsah patří k nejstarším v psychologii: opakování číslic je součástí mnoha standardizovaných kognitivních testů a varianta s tabulkou vychází z myšlenky Corsiho kostek.",
          },
          {
            t: "table",
            head: ["Režim", "Co testuje", "Typický rozsah u dospělých"],
            rows: [
              ["**Číslice**", "Krátkodobá paměť: udržet a zopakovat číslice", "asi 6 až 8 číslic"],
              ["**Číslice pozpátku**", "Pracovní paměť: udržet a obrátit", "asi 4 až 6 číslic"],
              ["**Pořadí políček**", "Zraková paměť pro místa a jejich pořadí", "asi 5 až 7 políček"],
            ],
          },
        ],
      },
      {
        id: "prubeh",
        h2: "Jak test probíhá",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vyberte režim", text: "Číslice, číslice pozpátku nebo tabulka, pak stiskněte „Start“." },
              { title: "Sledujte", text: "Číslice se objevují jedna po druhé; v tabulce se políčka rozsvěcují postupně." },
              { title: "Zopakujte", text: "Napište číslice (v obráceném režimu pozpátku) nebo klepněte na políčka ve stejném pořadí." },
              { title: "Delší řada", text: "Každá správná odpověď přidá jeden prvek. Chyba? Dostanete druhý pokus se stejnou délkou." },
              { title: "Váš rozsah", text: "Dvě chyby za sebou test ukončí. Výsledkem je nejdelší řada zopakovaná bez chyby." },
            ],
          },
        ],
      },
      {
        id: "vysledek",
        h2: "Co znamená váš výsledek",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klasický Millerův odhad pro číslice popředu" },
              { value: "3–5", label: "jednotek najednou podle pozdějšího výzkumu" },
              { value: "5–6", label: "kostek v Corsiho testu u zdravých dospělých" },
            ],
          },
          {
            t: "p",
            text: "Desítky let bylo měřítkem „sedm plus minus dva“ George Millera a většina dospělých opravdu zopakuje 6 až 8 číslic popředu. Pozdější výzkum ukázal, že skutečná hranice je blíž **3 až 5 jednotkám**: k sedmi se dostaneme, protože si číslice v duchu opakujeme a seskupujeme. Telefonní číslo „603 123 456“ si pamatujeme právě po trojicích.",
          },
          {
            t: "p",
            text: "Rozsah pozpátku bývá o jeden až tři prvky kratší: obracení stojí kapacitu. Zrakový rozsah v tabulce je o něco menší než u číslic.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online výsledky kolísají víc než v laboratoři: roli hraje vyrušení, velikost obrazovky i psaní. Nejužitečnější jsou vaše vlastní trendy, třeba jestli to jde líp ráno nebo po dobrém spánku.",
          },
        ],
      },
      {
        id: "kratkodoba-pamet",
        h2: "Krátkodobá paměť: jak si zapamatovat dlouhé řady",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Seskupujte", text: "Spojujte číslice do dvojic nebo trojic, jak se objevují. Šest číslic jsou tři dvoumístná čísla, jako u telefonního čísla." },
              { title: "Opakujte si v duchu", text: "Rytmické opakování v hlavě udrží řadu čerstvou, dokud neodpovíte." },
              { title: "V tabulce vnímejte tvar", text: "Místo jednotlivých políček sledujte cestu, kterou kreslí: čáru, cik-cak, roh." },
              { title: "Pozpátku obracejte hned", text: "Každou novou číslici dávejte před ty, které už máte: na konci je obrácené pořadí hotové." },
            ],
          },
          {
            t: "p",
            text: "Rozdíl mezi krátkodobou a [pracovní pamětí](/clanky/pracovni-pamet) vysvětlujeme v samostatném článku.",
          },
        ],
      },
      {
        id: "trenink",
        h2: "Dá se paměťový rozsah natrénovat?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "číslic: rozsah jednoho studenta po více než 200 hodinách tréninku" },
              { value: "≈ 6", label: "písmen: jeho rozsah pro písmena se nezměnil" },
            ],
          },
          {
            t: "p",
            text: "Ve slavné studii si student převáděl skupiny číslic na běžecké časy, které dobře znal. Jeho rozsah pro číslice vystřelil nahoru, pro písmena zůstal stejný. Stejný obraz ukazuje výzkum tréninku mozku: zlepšení je skutečné, **ale týká se hlavně toho, co trénujete**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Existuje test na fotografickou paměť.",
                fact: "Přesvědčivá data o skutečné fotografické paměti u dospělých téměř chybějí. Lidé s výjimečnou pamětí skoro vždy používají natrénované techniky.",
              },
            ],
          },
          {
            t: "p",
            text: "Na pozornost vyzkoušejte [Schulteho tabulku](/kognitivni-testy/schulteho-tabulka); jak odoláváte rozptýlení, ukáže [Stroopův test](/kognitivni-testy/stroopuv-test). Co paměti opravdu pomáhá, najdete v článku [trénink paměti](/clanky/trenink-pameti).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Jaký je dobrý výsledek v testu paměti?",
        a: "Většina dospělých zopakuje 6 až 8 číslic popředu a 4 až 6 pozpátku. V tabulce obvykle 5 až 7 políček. Výsledek závisí na spánku, stresu a pozornosti: udělejte test několikrát a sledujte svou obvyklou úroveň, ne jeden pokus.",
      },
      {
        q: "Jaký je rozdíl mezi krátkodobou a pracovní pamětí?",
        a: "Krátkodobá paměť drží informaci několik sekund, třeba právě slyšené telefonní číslo. Pracovní paměť vám umožní s ní i pracovat: obrátit ji, propojit, počítat. Opakovat číslice popředu je krátkodobá paměť, pozpátku pracovní paměť.",
      },
      {
        q: "Je to test na Alzheimerovu chorobu nebo demenci?",
        a: "Ne. Je to krátké cvičení pro zvědavost a trénink, ne lékařský test, a slabší výsledek v jeden den neříká skoro nic. Pokud vás znepokojují změny paměti u vás nebo u blízkého, poraďte se s praktickým lékařem: na to existují ověřené nástroje.",
      },
      {
        q: "Existuje test na fotografickou paměť?",
        a: "V podstatě ne: důkazy o skutečné fotografické paměti u dospělých téměř nejsou. Velmi živé vybavování v obrazech (eidetická paměť) bylo popsáno u malého počtu dětí, u dospělých se prakticky nevyskytuje. Lidé s výjimečnou pamětí spoléhají na natrénované techniky, ne na „kameru v hlavě“.",
      },
      {
        q: "Dá se paměťový rozsah zvětšit?",
        a: "Tréninkem a strategií ano, ale hlavně pro trénovaný materiál. Ve slavné studii zvýšil student za více než 200 hodin svůj rozsah pro číslice z asi 7 na 80 tím, že je seskupoval do známých běžeckých časů, zatímco paměť pro písmena zůstala na obvyklých 6.",
      },
      {
        q: "Proč jde číslice zapamatovat snáz než tabulku?",
        a: "Číslice se dají snadno opakovat v duchu. Body v tabulce se do slov převádějí těžko a víc spoléhají na zrakově-prostorovou paměť. Mnoho lidí je v jednom z toho zřetelně lepší.",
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
      title: "Trénink paměti na pár minut denně",
      body: "V Brainuře najdete paměťové hry jako „Pexeso“ a „Paměťová matice“, které rostou s vámi, a dalších 24 krátkých her na pozornost, rychlost a logiku. Bez reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Stroopův test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroopuv-test",
    name: "Stroopův test",
    blurb: "Vyberte barvu inkoustu, ne slovo. Změřte svůj Stroopův efekt.",
    title: "Stroopův test online: změřte svůj Stroopův efekt",
    description:
      "Stroopův test online: vyberte barvu inkoustu, ne slovo. Váš Stroopův efekt v milisekundách a proč vám čtení stojí v cestě.",
    h1: "Stroopův test online",
    lead:
      "Barevným inkoustem je napsán název barvy. Klikněte na **barvu inkoustu**, ne na to, co čtete. Zní to jednoduše, dokud si slovo a barva neodporují.",
    sections: [
      {
        id: "jak-funguje",
        h2: "Jak Stroopův test funguje: slova a barvy",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "slov, jedno po druhém" },
              { value: "4", label: "barvy: červená, zelená, modrá, žlutá" },
              { value: "½", label: "slov se shoduje s barvou" },
            ],
          },
          {
            t: "p",
            text: "U poloviny slov se význam a barva shodují (**shodná**), u druhé poloviny ne (**neshodná**). Klikněte na tlačítko s barvou inkoustu nebo stiskněte na klávesnici 1, 2, 3 nebo 4.",
          },
          {
            t: "table",
            caption: "Váš výsledek",
            head: ["Hodnota", "Význam"],
            rows: [
              ["Shodná", "Průměrný čas u shodných slov"],
              ["Neshodná", "Průměrný čas u neshodných slov"],
              ["**Stroopův efekt**", "Rozdíl: cena interference"],
              ["Přesnost", "Podíl správných odpovědí; do časů se počítají jen správné"],
            ],
          },
        ],
      },
      {
        id: "priklad",
        h2: "Jak číst výsledek: příklad",
        blocks: [
          {
            t: "table",
            caption: "Příklad (smyšlená čísla)",
            head: ["Hodnota", "Číslo", "Význam"],
            rows: [
              ["Shodná", "640 ms", "Rychle: slovo i barva říkají totéž"],
              ["Neshodná", "780 ms", "Pomaleji: slovo překáží"],
              ["**Stroopův efekt**", "140 ms", "780 − 640: cena interference"],
              ["Přesnost", "96 %", "Skoro bez chyb: časy se dají porovnat"],
            ],
            note: "Smyšlený příklad pro vysvětlení. Vaše hodnoty závisí na zařízení, denní době a únavě: porovnávejte jen své vlastní pokusy.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test neměří inteligenci a nestanovuje diagnózu. Ukazuje jen, nakolik vám v této úloze překáží automatické čtení.",
          },
        ],
      },
      {
        id: "efekt",
        h2: "Proč je to tak těžké: Stroopův efekt",
        blocks: [
          {
            t: "p",
            text: "Kdo umí dobře číst, čte automaticky: na známé slovo se nedokážete podívat, aniž byste ho přečetli. Pojmenovat barvu je naopak vědomý krok. Když obě cesty vedou k různým odpovědím, přečtené slovo se přetahuje s barvou, kterou máte říct, a vyřešit ten konflikt stojí čas. Přesně to se děje, když vidíte slovo „ČERVENÁ“ napsané modře.",
          },
          {
            t: "table",
            head: ["Vysvětlení", "Myšlenka"],
            rows: [
              ["**Rychlost zpracování**", "Slova se zpracují rychleji než barvy a dorazí první"],
              ["**Automatičnost**", "Čtení vyžaduje méně pozornosti než pojmenování barvy a děje se samo"],
              ["**Moderní modely**", "Spojují obě myšlenky: silnější, víc procvičená cesta ruší, dokud ji pozornost nezabrzdí"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Původní experiment z roku 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "slov na kartě ve Stroopově experimentu" },
              { value: "≈ 74 %", label: "času navíc při konfliktu oproti barevným čtverečkům" },
              { value: "≈ 400", label: "studií efektu v přehledu z roku 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop porovnával, jak rychle účastníci pojmenují barvu inkoustu u protichůdných slov a barvu obyčejných čtverečků. Čtení slov nahlas naopak na barvě inkoustu téměř nezáviselo. Tato **asymetrie** je jádrem efektu: automatický proces ruší řízený, ne naopak.",
          },
        ],
      },
      {
        id: "k-cemu",
        h2: "K čemu se Stroopův test používá",
        blocks: [
          {
            t: "p",
            text: "Stroopova úloha izoluje schopnost zabrzdit silný návyk a stala se standardním měřítkem **inhibice**, jedné z hlavních exekutivních funkcí vedle pracovní paměti a kognitivní flexibility. Její varianty se používají ve výzkumu:",
          },
          { t: "ul", items: ["pozornosti", "stárnutí", "únavy", "dvojjazyčnosti"] },
          {
            t: "callout",
            kind: "warning",
            text: "Odborníci používají standardizované verze (u nás například Pražský Stroopův test) v rámci širšího vyšetření a s vlastními normami. Online test nic nehodnotí, ale je to konkrétní způsob, jak si ověřit, jak vaše pozornost funguje.",
          },
        ],
      },
      {
        id: "varianty",
        h2: "Varianty Stroopovy úlohy",
        blocks: [
          {
            t: "table",
            head: ["Varianta", "Úloha"],
            rows: [
              ["**Emoční**", "Pojmenovat barvu emočně zabarvených slov; zpoždění ukazují, co přitahuje pozornost"],
              ["**Číselná**", "Vybrat fyzicky větší číslici, když je vyšší číslo vytištěné menší"],
              ["**Prostorová**", "Reagovat na směr šipky nebo na slovo „VLEVO“ na špatné straně"],
              ["**Obrácená**", "Číst slovo a barvu ignorovat: mnohem snazší, stejná asymetrie jako v originálu"],
            ],
          },
        ],
      },
      {
        id: "lepsi-vysledek",
        h2: "Jak zlepšit svůj výsledek",
        blocks: [
          {
            t: "p",
            text: "S tréninkem se rozdíl mezi shodnými a neshodnými slovy obvykle zmenšuje. Mnoha lidem pomáhají dva triky:",
          },
          {
            t: "ul",
            items: [
              "**Rozostřit pohled**, abyste viděli barevnou skvrnu, ne slovo.",
              "**Říct si barvu v duchu** dřív, než slovo „pronikne“ do vědomí.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Rychlost a přesnost jdou proti sobě, sledujte obojí. Malý efekt s mnoha chybami není nejlepší výsledek.",
          },
          {
            t: "p",
            text: "Na zrakové vyhledávání vyzkoušejte [Schulteho tabulku](/kognitivni-testy/schulteho-tabulka), na čistou rychlost [test reakce](/kognitivni-testy/test-reakce). V aplikaci Brainura je „Stroopův test“ jednou z 26 krátkých her s úrovněmi, které se vám přizpůsobují.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Co je Stroopův efekt?",
        a: "Zpoždění, které vzniká, když si význam slova a barva, kterou je napsané, odporují. Pojmenovat barvu slova „ČERVENÁ“ napsaného modrým inkoustem trvá déle a častěji se chybuje než u slova, které se s barvou shoduje.",
      },
      {
        q: "Co je Stroopův test?",
        a: "Úloha, ve které co nejrychleji pojmenujete nebo kliknete na barvu inkoustu barevných slov a jejich význam ignorujete. Měří hlavně schopnost potlačit automatickou reakci (čtení) ve prospěch požadované (pojmenovat barvu), tedy inhibici, jednu z exekutivních funkcí.",
      },
      {
        q: "Jaký je dobrý výsledek?",
        a: "Téměř každý je u neshodných slov pomalejší, takže kladný rozdíl je normální. Malý rozdíl s vysokou přesností znamená, že s interferencí dobře zacházíte. Výsledky mezi pokusy dost kolísají: porovnejte jich několik na stejném zařízení.",
      },
      {
        q: "Kdo objevil Stroopův efekt?",
        a: "Americký psycholog John Ridley Stroop publikoval klasické experimenty v roce 1935 ve své disertaci. Že pojmenovat barvu jde pomaleji než přečíst slovo, se vědělo už dřív, ale Stroop ukázal, jak silně protichůdná slova pojmenování barvy zpomalují.",
      },
      {
        q: "Mohu Stroopův test dělat, když mám poruchu barvocitu?",
        a: "Zkusit to můžete, ale pokud některé ze čtyř barev těžko rozlišujete, výsledek měří vaše vidění barev, ne Stroopův efekt. Pro jistotu jsou na tlačítkách názvy barev.",
      },
      {
        q: "Je to lékařský nebo diagnostický test?",
        a: "Ne. Odborníci používají standardizované verze Stroopovy úlohy v rámci širšího vyšetření. Tato online verze je pro zvědavost a trénink a výsledek nic neříká o vašem zdraví.",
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
      title: "Hrajte Stroopův test každý den",
      body: "Hra „Stroopův test“ v Brainuře s vámi postupně těžkne a čeká na vás dalších 25 krátkých her na paměť, pozornost a logiku. Bez reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Test reakce ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-reakce",
    name: "Test reakce",
    blurb: "Klepněte, jakmile pole zezelená. Pět pokusů, průměr v milisekundách.",
    title: "Test reakce online: změřte svou reakční dobu",
    description:
      "Test reakce online zdarma: klikněte, jakmile pole zezelená, a změřte svou reakční dobu v ms. Jaká je normální reakční doba a co ji ovlivňuje.",
    h1: "Test reakce online",
    lead:
      "Počkejte, až pole zezelená, a pak klikněte co nejrychleji (nebo klepněte na obrazovku či stiskněte mezerník). Po pěti pokusech vám tento test reakce ukáže průměrnou reakční dobu v milisekundách. Zdarma a bez registrace.",
    sections: [
      {
        id: "jak-funguje",
        h2: "Jak test reakce funguje",
        blocks: [
          { t: "p", text: "Jde o test **jednoduché reakce**: jeden signál, jedna odpověď." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Klikněte na pole: zčervená." },
              { title: "Čekejte", text: "1,5 až 4,5 sekundy: okamžik se nedá odhadnout." },
              { title: "Klik na zelenou", text: "Čas začne běžet, jakmile pole zezelená, a zastaví se kliknutím, klepnutím nebo klávesou." },
              { title: "Pětkrát", text: "Uvidíte každý čas, nejrychlejší a nejpomalejší pokus a průměr." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Pro férový test reakce sledujte **průměr**, ne jednotlivá kliknutí: jedno šťastné kliknutí nic neznamená, pět pokusů za sebou vyrovná náhodu. Nejlepší průměr se uloží v tomto prohlížeči.",
          },
        ],
      },
      {
        id: "normalni",
        h2: "Reakční doba člověka: co je normální",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "na světlo, v laboratoři" },
              { value: "≈ 160 ms", label: "na zvuk, v laboratoři" },
              { value: "250–350 ms", label: "typicky v testech v prohlížeči" },
            ],
          },
          {
            t: "p",
            text: "Reakční doba člověka se měří přes 150 let. Přehledy laboratorních studií uvádějí u vysokoškoláků asi 190 ms na světlo a 160 ms na zvuk, naměřené přístroji, které téměř nepřidávají zpoždění.",
          },
          {
            t: "p",
            text: "Online test vždy ukáže víc. Obrazovka s 60 Hz vykreslí nový snímek jen každých 16,7 ms, prohlížeč potřebuje chvíli na zobrazení zelené a myš, klávesnice a hlavně dotyková obrazovka přidávají vlastní zpoždění. U stejného člověka může být rozdíl mezi dvěma zařízeními 30 až 60 ms.",
          },
          {
            t: "table",
            head: ["Průměr v tomto testu", "Co obvykle znamená"],
            rows: [
              ["Pod 200 ms", "Velmi rychle, nebo velmi rychlý hardware (drátová myš, monitor s vysokou obnovovací frekvencí)"],
              ["200–250 ms", "Rychlá reakce"],
              ["250–350 ms", "Běžné rozmezí v testech v prohlížeči"],
              ["Nad 350 ms", "Pomaleji než obvykle: často telefon, únava nebo rozptýlení"],
            ],
            note: "Orientační bod, ne norma. Test nenahrazuje lékařské vyšetření: výsledek nic neříká o vašem zdraví.",
          },
        ],
      },
      {
        id: "svetlo-zvuk",
        h2: "Světlo, nebo zvuk: na co reagujeme rychleji",
        blocks: [
          {
            t: "p",
            text: "Na zvuk reagujeme rychleji než na světlo: v laboratoři asi 160 ms proti 190 ms. Test se zvukovým signálem proto vždy dá lepší čísla než zrakový a výsledky různých testů nejde přímo srovnávat.",
          },
          {
            t: "p",
            text: "Tady je signál zrakový: pole změní barvu. Počítá se tedy i obrazovka, vzdálenost, ze které se díváte, a světlo v místnosti.",
          },
        ],
      },
      {
        id: "faktory",
        h2: "Co ovlivňuje reakční dobu",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Vliv"],
            rows: [
              ["**Spánek**", "Nedostatek spánku spolehlivě zpomaluje reakci, dělá ji nevyrovnanou a způsobuje výpadky pozornosti."],
              ["**Věk**", "Analýza tisíců dospělých ve Spojeném království ukázala, že jednoduchá reakce se s věkem postupně zpomaluje a rozdíly mezi lidmi rostou."],
              ["**Pozornost**", "Toulavé myšlenky, vibrující telefon nebo dlouhá série stojí milisekundy."],
              ["**Rozehřátí**", "První pokusy série bývají nejpomalejší."],
              ["**Zařízení**", "Obnovovací frekvence obrazovky, zpoždění vstupu a zatížení prohlížeče."],
            ],
          },
        ],
      },
      {
        id: "jednoducha-vyberova",
        h2: "Jednoduchá a výběrová reakce",
        blocks: [
          {
            t: "table",
            head: ["Úloha", "Co musí mozek udělat", "Příklad"],
            rows: [
              ["**Jednoduchá**", "Všimnout si signálu a dát jednu odpověď", "Tento test"],
              ["**Výběrová**", "Vybrat jednu z několika odpovědí: čas rozhodování roste s počtem možností (Hickův zákon, 1952)", "Pro každou barvu jiná klávesa"],
              ["**S interferencí**", "Navíc zabrzdit automatickou, chybnou reakci", "[Stroopův test](/kognitivni-testy/stroopuv-test)"],
            ],
          },
        ],
      },
      {
        id: "ferovy-vysledek",
        h2: "Test postřehu: jak získat férový výsledek",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Připravte se", text: "Prst na tlačítko myši, touchpad nebo mezerník." },
              { title: "Ulevte počítači", text: "Zavřete náročné záložky a vypněte úsporný režim notebooku." },
              { title: "Rozehřejte se", text: "Jednu sérii berte jako zkušební a počítejte až další dvě tři." },
              { title: "Porovnávejte férově", text: "Jen se svými dřívějšími výsledky na stejném zařízení." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "A reakční doba řidiče?",
            text: "Při výpočtu brzdné dráhy se často počítá s reakční dobou kolem jedné sekundy. To není v rozporu s 250 ms v tomto testu: za volantem musíte nečekané nebezpečí nejdřív uvidět, rozpoznat, rozhodnout se brzdit a přesunout nohu na pedál. Tady čekáte na jeden známý signál s prstem připraveným.",
          },
        ],
      },
      {
        id: "trenink",
        h2: "Dá se reakce natrénovat?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kdo si ve hře trénuje reflexy, zrychlí ve všem.",
                fact: "Zrychlíte v úloze, kterou trénujete. Důkazů, že se to přenese na úplně jiné každodenní dovednosti, je mnohem méně.",
              },
            ],
          },
          {
            t: "p",
            text: "Spolehlivým základem rychlé reakce je spánek, pravidelný pohyb a méně rozptýlení. Pokud máte takové výzvy rádi, Brainura nabízí hru „Reflex“ a dalších 25 krátkých her na paměť, pozornost, rychlost a logiku; obtížnost se vám přizpůsobuje.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Jaká je dobrá reakční doba?",
        a: "V testu v prohlížeči, jako je tento, se průměr pod 250 ms považuje za rychlý a mnoho lidí je mezi 250 a 350 ms. Zařízení přidává vlastní zpoždění, takže číslo slouží hlavně k porovnání vlastních výsledků na stejné obrazovce a se stejnou myší.",
      },
      {
        q: "Jaká je průměrná rychlost reakce člověka?",
        a: "V laboratorních studiích se speciálními přístroji je jednoduchá zraková reakce mladých dospělých kolem 190–250 ms; na zvuk bývá o něco rychlejší než na světlo. V testech v prohlížeči je hodnota vyšší kvůli zpoždění obrazovky a vstupu.",
      },
      {
        q: "Proč mám na telefonu pomalejší reakci?",
        a: "Dotyková obrazovka a displej chytrého telefonu přidávají zpoždění mezi změnou barvy a zaznamenáním klepnutí. Nejnižší hodnoty naměříte na počítači s drátovou myší a monitorem s vysokou obnovovací frekvencí.",
      },
      {
        q: "Zpomalujeme s věkem?",
        a: "V průměru ano. Velké studie ukazují, že jednoduchá reakce se během dospělosti postupně zpomaluje, výrazněji ve vyšším věku, a že rozdíly mezi lidmi jsou velké.",
      },
      {
        q: "Jak otestovat a zlepšit postřeh?",
        a: "Otestovat se můžete tady, pěti pokusy. Výsledek v konkrétním testu se obvykle zlepší tréninkem, dobrým spánkem a krátkým rozehřátím. Zda trénink jedné úlohy pomůže ve zcela jiných každodenních věcech, je mnohem méně jasné.",
      },
      {
        q: "Co když kliknu moc brzy?",
        a: "Pokus se nepočítá a kolo se opakuje. Čekání na zelenou je náhodné (1,5 až 4,5 sekundy), takže tipovat se nevyplatí.",
      },
      {
        q: "Proč je v atletice reakce pod 0,1 sekundy ulitý start?",
        a: "Podle atletických pravidel je reakce na výstřel rychlejší než 0,100 s ulitý start: předpokládá se, že skutečná reakce na zvuk tak rychlá být nemůže, a závodník tedy vyběhl před výstřelem.",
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
      title: "Trénujte reflexy každý den",
      body: "V Brainuře najdete hru „Reflex“ a dalších 25 krátkých her na paměť, pozornost a logiku. Pět minut denně, bez reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Schulteho tabulka ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulteho-tabulka",
    name: "Schulteho tabulka",
    blurb: "Najděte čísla od 1 do 25 popořadě. Klasické cvičení pozornosti a zrakového vyhledávání.",
    title: "Schulteho tabulka online: cvičení pozornosti zdarma",
    description:
      "Schulteho tabulka online: najděte čísla popořadě v tabulkách 3×3 až 7×7 a změřte svůj čas. Vysvětlení, týdenní plán a cvičení periferního vidění.",
    h1: "Schulteho tabulka online",
    lead:
      "Najděte čísla od 1 do 25 popořadě, co nejrychleji: vyberte tabulku, stiskněte „Start“ a klepejte na čísla jedno po druhém. Chyby se počítají, ale hodiny nezastaví.",
    sections: [
      {
        id: "co-to-je",
        h2: "Co je Schulteho tabulka",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasická tabulka, čísla 1 až 25" },
              { value: "3×3 – 7×7", label: "velikosti na této stránce" },
              { value: "≈ 5 min", label: "denně bohatě stačí" },
            ],
          },
          {
            t: "p",
            text: "Čtverec s náhodně rozmístěnými čísly: úkolem je najít je vzestupně. Tabulka nese jméno německého psychiatra Waltera Schulteho a původně sloužila k pozorování pozornosti: jak rychle se člověk do úlohy dostane, jestli drží tempo a kdy přichází únava.",
          },
          {
            t: "p",
            text: "Dnes se používá hlavně k tréninku: v kurzech rychločtení má naučit oči zachytit víc jedním pohledem a mnoho lidí ji bere jako krátké rozehřátí pozornosti před prací nebo učením.",
          },
        ],
      },
      {
        id: "postup",
        h2: "Schulteho tabulka krok za krokem",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vyberte tabulku", text: "Pro začátek stačí 3×3 nebo 4×4; klasika je 5×5." },
              { title: "Stiskněte „Start“", text: "Objeví se čísla a běží čas." },
              { title: "Klepejte popořadě", text: "Nejdřív 1, pak 2, 3 a tak dál až do posledního. Nalezená čísla zblednou." },
              { title: "Podívejte se na výsledek", text: "Na posledním čísle se hodiny zastaví a uvidíte čas a chyby." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pohled uprostřed",
            text: "V tabulkách se sudou stranou (4×4, 6×6) označuje střed malá červená tečka, v lichých je středem prostřední políčko. Držte pohled tam a další číslo hledejte periferním viděním, místo abyste procházeli políčka jedno po druhém.",
          },
        ],
      },
      {
        id: "tydenni-plan",
        h2: "Jak trénovat: jednoduchý týdenní plán",
        blocks: [
          {
            t: "table",
            head: ["Den", "Co děláte", "Proč"],
            rows: [
              ["1–2", "Dvě tři tabulky 4×4 bez spěchu", "Najít rytmus: střed, pohled, pořadí"],
              ["3–4", "Tři tabulky 5×5", "Klasická velikost, první rekord"],
              ["5", "Jedna 5×5 a jedna 6×6", "Ověřit, že zlepšení není náhoda"],
              ["6–7", "Tři až pět tabulek 5×5 kdykoli během dne", "Porovnat ráno a večer"],
            ],
            note: "Příklad, ne pravidlo: pravidelnost je důležitější než počet tabulek.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Časté chyby",
            text: "Honit čas na úkor přesnosti, fixovat každé číslo místo využití periferního vidění a pokračovat, i když únava už výsledek zhoršuje.",
          },
        ],
      },
      {
        id: "periferni-videni",
        h2: "Periferní vidění: cvičení pro rychlejší čas",
        blocks: [
          {
            t: "ul",
            items: [
              "**Uvolněte pohled.** Skákat z políčka na políčko je pomalé; měkký pohled na střed pomáhá zachytit čísla na okrajích.",
              "**Nejdřív přehlédněte celou tabulku.** Než začnete hledat 1, projeďte očima všechna políčka: část pozic se vám uloží sama.",
              "**Držte stálé tempo.** Spěch vede k chybám a k hledání čísel, která už máte za sebou. Nejdřív přesnost, rychlost přijde sama.",
              "**Když je to snadné, přejděte na větší tabulku.** Pokud 5×5 jde hladce, zkuste 6×6 a 7×7.",
              "**Skončete, dokud se zlepšujete.** Tři až pět tabulek stačí; když se čas začne zase prodlužovat, je to signál přestat.",
            ],
          },
          {
            t: "p",
            text: "Pokud trénujete kvůli [rychločtení](/clanky/rychlocteni), přečtěte si i to, co o něm říká výzkum: periferní vidění má hranice, které trénink neposune.",
          },
        ],
      },
      {
        id: "cerveno-cerna",
        h2: "Gorbovova červeno-černá tabulka a další varianty",
        blocks: [
          {
            t: "table",
            head: ["Varianta", "Jak funguje", "Co přidává"],
            rows: [
              ["**Písmena**", "Abeceda místo čísel", "Nové pořadí k hledání"],
              ["**Pozpátku**", "Od 25 do 1", "Rozbije zvyk počítat dopředu"],
              ["**Červeno-černá tabulka** (Gorbov-Schulte)", "Čísla ve dvou barvách: černá vzestupně, červená sestupně, střídavě", "Přepínání pozornosti mezi dvěma úlohami"],
            ],
          },
          {
            t: "p",
            text: "Gorbovova červeno-černá tabulka je považována za mnohem těžší než obyčejná: držíte v hlavě dvě počítání zároveň, a to už je samo cvičení pružné pozornosti. Tyto varianty mají smysl, až když je klasická verze snadná.",
          },
        ],
      },
      {
        id: "prinosy",
        h2: "Co toto cvičení přináší a co ne",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Přináší",
              items: ["Stále rychlejší hledání čísel v tabulce", "Krátké a poctivé rozehřátí pozornosti", "Způsob, jak vidět, jak spánek a únava ovlivňují soustředění"],
            },
            bad: {
              title: "Nepřináší (podle současných dat)",
              items: ["Výrazně rychlejší čtení se stejným porozuměním", "Lepší pozornost v běžném životě, mimo tabulku"],
            },
          },
          {
            t: "p",
            text: "Přehled výzkumu čtení ukazuje, že cvičení očí vás nenaučí číst výrazně rychleji bez ztráty porozumění. A přehled výzkumu tréninku mozku zjistil, že zlepšení zůstává hlavně v trénované úloze. Berte tedy tabulku jako trénink pozornosti, ne jako zkratku k rychločtení.",
          },
          {
            t: "cta",
            href: "/kognitivni-testy/stroopuv-test",
            title: "Další cvičení pozornosti",
            text: "Stroopův test: vyberte barvu inkoustu, ne slovo, a všimněte si, jak automatické čtení překáží.",
            button: "Na test",
          },
          {
            t: "p",
            text: "Čistou rychlost změříte [testem reakce](/kognitivni-testy/test-reakce).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Co je Schulteho tabulka?",
        a: "Čtvercová tabulka (klasicky 5×5) s čísly 1 až 25 v náhodném pořadí. Úkolem je co nejrychleji je najít a ukázat vzestupně. Používá se k tréninku pozornosti, zrakového vyhledávání a periferního vidění.",
      },
      {
        q: "Co Schulteho tabulka trénuje?",
        a: "Hlavně zrakové vyhledávání a stálou pozornost: učíte se rychle najít správné číslo mezi podobnými. Často se říká, že tabulka rozšiřuje zorné pole, ale přesvědčivé důkazy pro to nejsou. Poctivější je mluvit o tréninku právě této úlohy.",
      },
      {
        q: "Jaký je dobrý čas pro tabulku 5×5?",
        a: "Pro online verze společná norma neexistuje: čas závisí na zařízení, velikosti tabulky a způsobu klepání. V prvních trénincích se výsledek obvykle rychle zlepšuje, takže sledujte svůj vlastní rekord, ne cizí.",
      },
      {
        q: "Kolik trénovat denně?",
        a: "Pár tabulek, asi 5 minut denně, stačí. Krátké pravidelné lekce fungují líp než jedna dlouhá, a když přijde únava, čas se přestane zlepšovat.",
      },
      {
        q: "Pomáhá Schulteho tabulka k rychločtení?",
        a: "V kurzech rychločtení se používá, aby oči zachytily víc jedním pohledem. Výzkumníci čtení jsou skeptičtí: samotná tabulka čtení se stejným porozuměním nezrychlí. Je to trénink pozornosti, ne zkratka k rychlému čtení.",
      },
      {
        q: "Hýbat očima, nebo držet pohled uprostřed?",
        a: "Klasická rada zní držet pohled blízko středu a čísla hledat periferním viděním. Začněte volným hledáním a s rostoucí rychlostí zkuste pohled ve středu zafixovat.",
      },
      {
        q: "Co je červeno-černá tabulka?",
        a: "Těžší varianta (Gorbov-Schulteho tabulka) s čísly ve dvou barvách. Střídavě ukazujete černá čísla vzestupně a červená sestupně, takže neustále přepínáte mezi dvěma úlohami.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulteho tabulky každý den v kapse",
      body: "Hra „Schulteho tabulky“ v Brainuře s vámi roste úroveň po úrovni, spolu s dalšími 25 krátkými hrami na paměť, pozornost a logiku. Bez reklam.",
    },
    updated: U,
  },
];
