// Slovenské stránky testov (sk.brainura.app, 03.12.2026, rozhodnutie vlastníka: rovnaká sada ako en/…/fi).
// Bez testu rýchlosti čítania: pre slovenčinu chýba norma IReST (Trauzettel-Klosinski & Dietz 2012) a vlastnú nevymýšľame.
// Jadrá — docs/growth/seo/pages/tests/<key>.sk.md, stav — STATUS_sk.md (repozitár aplikácie).
// Hľadanosť: Google Keyword Planner, Slovensko, 01.12.2026 (semantics_sk.md).
// Fakty a zdroje ako EN. Vykanie (ako v aplikácii), úvodzovky „…“, bez rodových tvarov o používateľovi.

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

export const SK_TESTS: TestPageContent[] = [
  // ───────────────────────── Test pamäti ─────────────────────────
  {
    key: "memory-test",
    slug: "test-pamati",
    name: "Test pamäti",
    blurb: "Zopakujte číslice dopredu, odzadu alebo poradie políčok. Zistite svoj pamäťový rozsah.",
    title: "Test pamäti online zadarmo: krátkodobá a pracovná pamäť",
    description:
      "Test pamäti online zadarmo: zapamätajte si číslice dopredu, odzadu alebo políčka v tabuľke a zistite rozsah svojej krátkodobej pamäti. Výsledok hneď.",
    h1: "Test pamäti online",
    lead:
      "Koľko číslic udržíte v hlave? Tento test pamäti ukáže rad, vy ho zopakujete a ďalší je o jednu dlhší. Vyberte si číslice dopredu, číslice odzadu (test pracovnej pamäti) alebo poradie políčok v tabuľke, čiže test vizuálnej pamäti.",
    sections: [
      {
        id: "co-meria",
        h2: "Čo tento test pamäti meria",
        blocks: [
          {
            t: "p",
            text: "Test meria váš **pamäťový rozsah**: najdlhší rad, ktorý hneď po zhliadnutí bez chyby zopakujete. Úlohy na rozsah patria k najstarším v psychológii: opakovanie číslic je súčasťou mnohých štandardizovaných kognitívnych testov a variant s tabuľkou vychádza z myšlienky Corsiho kociek.",
          },
          {
            t: "table",
            head: ["Režim", "Čo testuje", "Typický rozsah u dospelých"],
            rows: [
              ["**Číslice**", "Krátkodobá pamäť: udržať a zopakovať číslice", "asi 6 až 8 číslic"],
              ["**Číslice odzadu**", "Pracovná pamäť: udržať a obrátiť", "asi 4 až 6 číslic"],
              ["**Poradie políčok**", "Vizuálna pamäť na miesta a ich poradie", "asi 5 až 7 políčok"],
            ],
          },
        ],
      },
      {
        id: "priebeh",
        h2: "Ako test prebieha",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vyberte režim", text: "Číslice, číslice odzadu alebo tabuľka, potom stlačte „Štart“." },
              { title: "Sledujte", text: "Číslice sa objavujú jedna po druhej; v tabuľke sa políčka rozsvecujú postupne." },
              { title: "Zopakujte", text: "Napíšte číslice (v obrátenom režime odzadu) alebo ťuknite na políčka v rovnakom poradí." },
              { title: "Dlhší rad", text: "Každá správna odpoveď pridá jeden prvok. Chyba? Dostanete druhý pokus s rovnakou dĺžkou." },
              { title: "Váš rozsah", text: "Dve chyby za sebou test ukončia. Výsledkom je najdlhší rad zopakovaný bez chyby." },
            ],
          },
        ],
      },
      {
        id: "vysledok",
        h2: "Čo znamená váš výsledok",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klasický Millerov odhad pre číslice dopredu" },
              { value: "3–5", label: "jednotiek naraz podľa neskoršieho výskumu" },
              { value: "5–6", label: "kociek v Corsiho teste u zdravých dospelých" },
            ],
          },
          {
            t: "p",
            text: "Desaťročia bolo meradlom „sedem plus mínus dva“ Georgea Millera a väčšina dospelých naozaj zopakuje 6 až 8 číslic dopredu. Neskorší výskum ukázal, že skutočná hranica je bližšie k **3 až 5 jednotkám**: k siedmim sa dostaneme, lebo si číslice v duchu opakujeme a zoskupujeme. Telefónne číslo „0903 123 456“ si pamätáme práve po skupinách.",
          },
          {
            t: "p",
            text: "Rozsah odzadu býva o jeden až tri prvky kratší: obracanie stojí kapacitu. Vizuálny rozsah v tabuľke je o niečo menší než pri číslach.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online výsledky kolíšu viac než v laboratóriu: úlohu hrá vyrušenie, veľkosť obrazovky aj písanie. Najužitočnejšie sú vaše vlastné trendy, napríklad či to ide lepšie ráno alebo po dobrom spánku.",
          },
        ],
      },
      {
        id: "kratkodoba-pamat",
        h2: "Krátkodobá pamäť: ako si zapamätať dlhé rady",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Zoskupujte", text: "Spájajte číslice do dvojíc alebo trojíc, ako sa objavujú. Šesť číslic sú tri dvojciferné čísla, ako pri telefónnom čísle." },
              { title: "Opakujte si v duchu", text: "Rytmické opakovanie v hlave udrží rad čerstvý, kým neodpoviete." },
              { title: "V tabuľke vnímajte tvar", text: "Namiesto jednotlivých políčok sledujte cestu, ktorú kreslia: čiaru, cikcak, roh." },
              { title: "Odzadu obracajte hneď", text: "Každú novú číslicu dávajte pred tie, ktoré už máte: na konci je obrátené poradie hotové." },
            ],
          },
          {
            t: "p",
            text: "Rozdiel medzi krátkodobou a [pracovnou pamäťou](/clanky/pracovna-pamat) vysvetľujeme v samostatnom článku.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Dá sa výsledok v teste pamäti natrénovať?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "číslic: rozsah jedného študenta po viac než 200 hodinách tréningu" },
              { value: "≈ 6", label: "písmen: jeho rozsah pre písmená sa nezmenil" },
            ],
          },
          {
            t: "p",
            text: "V slávnej štúdii si študent prevádzal skupiny číslic na bežecké časy, ktoré dobre poznal. Jeho rozsah pre číslice vystrelil nahor, pre písmená zostal rovnaký. Rovnaký obraz ukazuje výskum tréningu mozgu: zlepšenie je skutočné, **ale týka sa hlavne toho, čo trénujete**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Existuje test na fotografickú pamäť.",
                fact: "Presvedčivé dáta o skutočnej fotografickej pamäti u dospelých takmer chýbajú. Ľudia s výnimočnou pamäťou skoro vždy používajú natrénované techniky.",
              },
            ],
          },
          {
            t: "p",
            text: "Na pozornosť vyskúšajte [Schulteho tabuľku](/kognitivne-testy/schulteho-tabulka); ako odolávate rozptýleniu, ukáže [Stroopov test](/kognitivne-testy/stroopov-test). Čo pamäti naozaj pomáha, nájdete v článku [ako zlepšiť pamäť](/clanky/ako-zlepsit-pamat).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Aký je dobrý výsledok v teste pamäti?",
        a: "Väčšina dospelých zopakuje 6 až 8 číslic dopredu a 4 až 6 odzadu. V tabuľke zvyčajne 5 až 7 políčok. Výsledok závisí od spánku, stresu a pozornosti: urobte test niekoľkokrát a sledujte svoju obvyklú úroveň, nie jeden pokus.",
      },
      {
        q: "Aký je rozdiel medzi krátkodobou a pracovnou pamäťou?",
        a: "Krátkodobá pamäť drží informáciu niekoľko sekúnd, napríklad práve počuté telefónne číslo. Pracovná pamäť vám umožní s ňou aj pracovať: obrátiť ju, prepojiť, počítať. Opakovať číslice dopredu je krátkodobá pamäť, odzadu pracovná pamäť.",
      },
      {
        q: "Je to test na Alzheimerovu chorobu alebo demenciu?",
        a: "Nie. Je to krátke cvičenie zo zvedavosti a na tréning, nie lekársky test, a slabší výsledok v jeden deň nehovorí skoro nič. Ak vás znepokojujú zmeny pamäti u vás alebo u blízkeho, poraďte sa so všeobecným lekárom: na to existujú overené nástroje.",
      },
      {
        q: "Existuje test na fotografickú pamäť?",
        a: "V podstate nie: dôkazy o skutočnej fotografickej pamäti u dospelých takmer nie sú. Veľmi živé vybavovanie v obrazoch (eidetická pamäť) bolo opísané u malého počtu detí, u dospelých sa prakticky nevyskytuje. Ľudia s výnimočnou pamäťou sa spoliehajú na natrénované techniky, nie na „kameru v hlave“.",
      },
      {
        q: "Dá sa pamäťový rozsah zväčšiť?",
        a: "Tréningom a stratégiou áno, ale hlavne pre trénovaný materiál. V slávnej štúdii zvýšil študent za viac než 200 hodín svoj rozsah pre číslice z asi 7 na 80 tým, že ich zoskupoval do známych bežeckých časov, zatiaľ čo pamäť na písmená zostala na obvyklých 6.",
      },
      {
        q: "Prečo sa číslice zapamätajú ľahšie než tabuľka?",
        a: "Číslice sa dajú ľahko opakovať v duchu. Body v tabuľke sa do slov prevádzajú ťažko a viac sa spoliehajú na zrakovo-priestorovú pamäť. Mnohí ľudia sú v jednom z toho zreteľne lepší.",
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
      title: "Tréning pamäti na pár minút denne",
      body: "V Brainure nájdete pamäťové hry ako „Pexeso“ a „Pamäťová matica“, ktoré rastú s vami, a ďalších 24 krátkych hier na pozornosť, rýchlosť a logiku. Bez reklám.",
    },
    updated: U,
  },

  // ───────────────────────── Stroopov test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroopov-test",
    name: "Stroopov test",
    blurb: "Vyberte farbu atramentu, nie slovo. Zmerajte svoj Stroopov efekt.",
    title: "Stroopov test online: zmerajte svoj Stroopov efekt",
    description:
      "Stroopov test online: vyberte farbu atramentu, nie slovo. Váš Stroopov efekt v milisekundách a prečo vám čítanie stojí v ceste.",
    h1: "Stroopov test online",
    lead:
      "Farebným atramentom je napísaný názov farby. Kliknite na **farbu atramentu**, nie na to, čo čítate. Znie to jednoducho, kým si slovo a farba neodporujú.",
    sections: [
      {
        id: "ako-funguje",
        h2: "Ako Stroopov test funguje: slová a farby",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "slov, jedno po druhom" },
              { value: "4", label: "farby: červená, zelená, modrá, žltá" },
              { value: "½", label: "slov sa zhoduje s farbou" },
            ],
          },
          {
            t: "p",
            text: "Pri polovici slov sa význam a farba zhodujú (**zhodné**), pri druhej polovici nie (**nezhodné**). Kliknite na tlačidlo s farbou atramentu alebo stlačte na klávesnici 1, 2, 3 alebo 4.",
          },
          {
            t: "table",
            caption: "Váš výsledok",
            head: ["Hodnota", "Význam"],
            rows: [
              ["Zhodné", "Priemerný čas pri zhodných slovách"],
              ["Nezhodné", "Priemerný čas pri nezhodných slovách"],
              ["**Stroopov efekt**", "Rozdiel: cena interferencie"],
              ["Presnosť", "Podiel správnych odpovedí; do časov sa rátajú len správne"],
            ],
          },
        ],
      },
      {
        id: "priklad",
        h2: "Ako čítať výsledok: príklad",
        blocks: [
          {
            t: "table",
            caption: "Príklad (vymyslené čísla)",
            head: ["Hodnota", "Číslo", "Význam"],
            rows: [
              ["Zhodné", "640 ms", "Rýchlo: slovo aj farba hovoria to isté"],
              ["Nezhodné", "780 ms", "Pomalšie: slovo prekáža"],
              ["**Stroopov efekt**", "140 ms", "780 − 640: cena interferencie"],
              ["Presnosť", "96 %", "Skoro bez chýb: časy sa dajú porovnať"],
            ],
            note: "Vymyslený príklad na vysvetlenie. Vaše hodnoty závisia od zariadenia, dennej doby a únavy: porovnávajte len svoje vlastné pokusy.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test nemeria inteligenciu a nestanovuje diagnózu. Ukazuje len, nakoľko vám v tejto úlohe prekáža automatické čítanie.",
          },
        ],
      },
      {
        id: "efekt",
        h2: "Prečo je to také ťažké: Stroopov efekt",
        blocks: [
          {
            t: "p",
            text: "Kto vie dobre čítať, číta automaticky: na známe slovo sa nedokážete pozrieť bez toho, aby ste ho prečítali. Pomenovať farbu je naopak vedomý krok. Keď obe cesty vedú k rôznym odpovediam, prečítané slovo sa preťahuje s farbou, ktorú máte povedať, a vyriešiť ten konflikt stojí čas. Presne to sa deje, keď vidíte slovo „ČERVENÁ“ napísané namodro.",
          },
          {
            t: "table",
            head: ["Vysvetlenie", "Myšlienka"],
            rows: [
              ["**Rýchlosť spracovania**", "Slová sa spracujú rýchlejšie než farby a dorazia prvé"],
              ["**Automatickosť**", "Čítanie si vyžaduje menej pozornosti než pomenovanie farby a deje sa samo"],
              ["**Moderné modely**", "Spájajú obe myšlienky: silnejšia, viac precvičená cesta ruší, kým ju pozornosť nezabrzdí"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Pôvodný experiment z roku 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "slov na karte v Stroopovom experimente" },
              { value: "≈ 74 %", label: "času navyše pri konflikte oproti farebným štvorčekom" },
              { value: "≈ 400", label: "štúdií efektu v prehľade z roku 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop porovnával, ako rýchlo účastníci pomenujú farbu atramentu pri protichodných slovách a farbu obyčajných štvorčekov. Čítanie slov nahlas naopak od farby atramentu takmer nezáviselo. Táto **asymetria** je jadrom efektu: automatický proces ruší riadený, nie naopak.",
          },
        ],
      },
      {
        id: "na-co",
        h2: "Na čo sa Stroopov test používa",
        blocks: [
          {
            t: "p",
            text: "Stroopova úloha izoluje schopnosť zabrzdiť silný návyk a stala sa štandardným meradlom **inhibície**, jednej z hlavných exekutívnych funkcií popri pracovnej pamäti a kognitívnej flexibilite. Jej varianty sa používajú vo výskume:",
          },
          { t: "ul", items: ["pozornosti", "starnutia", "únavy", "dvojjazyčnosti"] },
          {
            t: "callout",
            kind: "warning",
            text: "Odborníci používajú štandardizované verzie v rámci širšieho vyšetrenia a s vlastnými normami. Online test nič nehodnotí, ale je to konkrétny spôsob, ako si overiť, ako vaša pozornosť funguje.",
          },
        ],
      },
      {
        id: "varianty",
        h2: "Varianty Stroopovej úlohy",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Úloha"],
            rows: [
              ["**Emočný**", "Pomenovať farbu emočne zafarbených slov; oneskorenia ukazujú, čo priťahuje pozornosť"],
              ["**Číselný**", "Vybrať fyzicky väčšiu číslicu, keď je vyššie číslo vytlačené menšie"],
              ["**Priestorový**", "Reagovať na smer šípky alebo na slovo „VĽAVO“ na nesprávnej strane"],
              ["**Obrátený**", "Čítať slovo a farbu ignorovať: oveľa ľahšie, rovnaká asymetria ako v origináli"],
            ],
          },
        ],
      },
      {
        id: "lepsi-vysledok",
        h2: "Ako zlepšiť svoj výsledok",
        blocks: [
          {
            t: "p",
            text: "S tréningom sa rozdiel medzi zhodnými a nezhodnými slovami zvyčajne zmenšuje. Mnohým ľuďom pomáhajú dva triky:",
          },
          {
            t: "ul",
            items: [
              "**Rozostriť pohľad**, aby ste videli farebnú škvrnu, nie slovo.",
              "**Povedať si farbu v duchu** skôr, než slovo „prenikne“ do vedomia.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Rýchlosť a presnosť idú proti sebe, sledujte oboje. Malý efekt s množstvom chýb nie je najlepší výsledok.",
          },
          {
            t: "p",
            text: "Na zrakové vyhľadávanie vyskúšajte [Schulteho tabuľku](/kognitivne-testy/schulteho-tabulka), na čistú rýchlosť [test reakčného času](/kognitivne-testy/test-reakcneho-casu). V aplikácii Brainura je „Stroopov test“ jednou z 26 krátkych hier s úrovňami, ktoré sa vám prispôsobujú.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Čo je Stroopov efekt?",
        a: "Oneskorenie, ktoré vzniká, keď si význam slova a farba, ktorou je napísané, odporujú. Pomenovať farbu slova „ČERVENÁ“ napísaného modrým atramentom trvá dlhšie a častejšie sa chybuje než pri slove, ktoré sa s farbou zhoduje.",
      },
      {
        q: "Čo je Stroopov test?",
        a: "Úloha, v ktorej čo najrýchlejšie pomenujete alebo kliknete na farbu atramentu farebných slov a ich význam ignorujete. Meria hlavne schopnosť potlačiť automatickú reakciu (čítanie) v prospech požadovanej (pomenovať farbu), teda inhibíciu, jednu z exekutívnych funkcií.",
      },
      {
        q: "Aký je dobrý výsledok?",
        a: "Takmer každý je pri nezhodných slovách pomalší, takže kladný rozdiel je normálny. Malý rozdiel s vysokou presnosťou znamená, že s interferenciou dobre zaobchádzate. Výsledky medzi pokusmi dosť kolíšu: porovnajte ich niekoľko na rovnakom zariadení.",
      },
      {
        q: "Kto objavil Stroopov efekt?",
        a: "Americký psychológ John Ridley Stroop publikoval klasické experimenty v roku 1935 vo svojej dizertácii. Že pomenovať farbu ide pomalšie než prečítať slovo, sa vedelo už skôr, ale Stroop ukázal, ako silno protichodné slová pomenovanie farby spomaľujú.",
      },
      {
        q: "Môžem Stroopov test robiť, keď mám poruchu farbocitu?",
        a: "Skúsiť to môžete, ale ak niektoré zo štyroch farieb ťažko rozlišujete, výsledok meria vaše videnie farieb, nie Stroopov efekt. Pre istotu sú na tlačidlách názvy farieb.",
      },
      {
        q: "Je to lekársky alebo diagnostický test?",
        a: "Nie. Odborníci používajú štandardizované verzie Stroopovej úlohy v rámci širšieho vyšetrenia. Táto online verzia je zo zvedavosti a na tréning a výsledok nič nehovorí o vašom zdraví.",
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
      title: "Hrajte Stroopov test každý deň",
      body: "Hra „Stroopov test“ v Brainure s vami postupne ťažkne a čaká na vás ďalších 25 krátkych hier na pamäť, pozornosť a logiku. Bez reklám.",
    },
    updated: U,
  },
  // ───────────────────────── Test reakčného času ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-reakcneho-casu",
    name: "Test reakčného času",
    blurb: "Ťuknite, len čo pole zozelenie. Päť pokusov, priemer v milisekundách.",
    title: "Test reakčného času online: zmerajte svoju reakciu",
    description:
      "Test reakčného času online zadarmo: kliknite, len čo pole zozelenie, a zmerajte svoj reakčný čas v ms. Aký je normálny reakčný čas a čo ho ovplyvňuje.",
    h1: "Test reakčného času online",
    lead:
      "Počkajte, kým pole zozelenie, a potom kliknite čo najrýchlejšie (alebo ťuknite na obrazovku či stlačte medzerník). Po piatich pokusoch vám tento test reakčného času ukáže priemer v milisekundách. Zadarmo a bez registrácie.",
    sections: [
      {
        id: "ako-funguje",
        h2: "Ako test reakčného času funguje",
        blocks: [
          { t: "p", text: "Ide o test **jednoduchej reakcie**: jeden signál, jedna odpoveď." },
          {
            t: "steps",
            items: [
              { title: "Štart", text: "Kliknite na pole: sčervenie." },
              { title: "Čakajte", text: "1,5 až 4,5 sekundy: okamih sa nedá odhadnúť." },
              { title: "Klik na zelenú", text: "Čas začne bežať, len čo pole zozelenie, a zastaví sa kliknutím, ťuknutím alebo klávesom." },
              { title: "Päťkrát", text: "Uvidíte každý čas, najrýchlejší a najpomalší pokus a priemer." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Pre férový test reakcie sledujte **priemer**, nie jednotlivé kliknutia: jedno šťastné kliknutie nič neznamená, päť pokusov za sebou vyrovná náhodu. Najlepší priemer sa uloží v tomto prehliadači.",
          },
        ],
      },
      {
        id: "normalny",
        h2: "Reakčný čas človeka: čo je normálne",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "na svetlo, v laboratóriu" },
              { value: "≈ 160 ms", label: "na zvuk, v laboratóriu" },
              { value: "250–350 ms", label: "typicky v testoch v prehliadači" },
            ],
          },
          {
            t: "p",
            text: "Reakčný čas človeka sa meria viac než 150 rokov. Prehľady laboratórnych štúdií uvádzajú u vysokoškolákov asi 190 ms na svetlo a 160 ms na zvuk, namerané prístrojmi, ktoré takmer nepridávajú oneskorenie.",
          },
          {
            t: "p",
            text: "Online test vždy ukáže viac. Obrazovka so 60 Hz vykreslí novú snímku len každých 16,7 ms, prehliadač potrebuje chvíľu na zobrazenie zelenej a myš, klávesnica a hlavne dotyková obrazovka pridávajú vlastné oneskorenie. U toho istého človeka môže byť rozdiel medzi dvoma zariadeniami 30 až 60 ms.",
          },
          {
            t: "table",
            head: ["Priemer v tomto teste", "Čo zvyčajne znamená"],
            rows: [
              ["Pod 200 ms", "Veľmi rýchlo, alebo veľmi rýchly hardvér (drôtová myš, monitor s vysokou obnovovacou frekvenciou)"],
              ["200–250 ms", "Rýchla reakcia"],
              ["250–350 ms", "Bežné rozpätie v testoch v prehliadači"],
              ["Nad 350 ms", "Pomalšie než zvyčajne: často telefón, únava alebo rozptýlenie"],
            ],
            note: "Orientačný bod, nie norma. Test nenahrádza lekárske vyšetrenie: výsledok nič nehovorí o vašom zdraví.",
          },
        ],
      },
      {
        id: "svetlo-zvuk",
        h2: "Svetlo, alebo zvuk: na čo reagujeme rýchlejšie",
        blocks: [
          {
            t: "p",
            text: "Na zvuk reagujeme rýchlejšie než na svetlo: v laboratóriu asi 160 ms oproti 190 ms. Test so zvukovým signálom preto vždy dá lepšie čísla než zrakový a výsledky rôznych testov nemožno priamo porovnávať.",
          },
          {
            t: "p",
            text: "Tu je signál zrakový: pole zmení farbu. Ráta sa teda aj obrazovka, vzdialenosť, z ktorej sa pozeráte, a svetlo v miestnosti.",
          },
        ],
      },
      {
        id: "faktory",
        h2: "Čo ovplyvňuje reakčný čas",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Vplyv"],
            rows: [
              ["**Spánok**", "Nedostatok spánku spoľahlivo spomaľuje reakciu, robí ju nevyrovnanou a spôsobuje výpadky pozornosti."],
              ["**Vek**", "Analýza tisícov dospelých v Spojenom kráľovstve ukázala, že jednoduchá reakcia sa s vekom postupne spomaľuje a rozdiely medzi ľuďmi rastú."],
              ["**Pozornosť**", "Túlavé myšlienky, vibrujúci telefón alebo dlhá séria stoja milisekundy."],
              ["**Rozohriatie**", "Prvé pokusy série bývajú najpomalšie."],
              ["**Zariadenie**", "Obnovovacia frekvencia obrazovky, oneskorenie vstupu a zaťaženie prehliadača."],
            ],
          },
        ],
      },
      {
        id: "jednoducha-vyberova",
        h2: "Jednoduchá a výberová reakcia",
        blocks: [
          {
            t: "table",
            head: ["Úloha", "Čo musí mozog urobiť", "Príklad"],
            rows: [
              ["**Jednoduchá**", "Všimnúť si signál a dať jednu odpoveď", "Tento test"],
              ["**Výberová**", "Vybrať jednu z niekoľkých odpovedí: čas rozhodovania rastie s počtom možností (Hickov zákon, 1952)", "Pre každú farbu iný kláves"],
              ["**S interferenciou**", "Navyše zabrzdiť automatickú, chybnú reakciu", "[Stroopov test](/kognitivne-testy/stroopov-test)"],
            ],
          },
        ],
      },
      {
        id: "ferovy-vysledok",
        h2: "Test reakcie: ako získať férový výsledok",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pripravte sa", text: "Prst na tlačidlo myši, touchpad alebo medzerník." },
              { title: "Uľavte počítaču", text: "Zatvorte náročné karty a vypnite úsporný režim notebooku." },
              { title: "Rozohrejte sa", text: "Jednu sériu berte ako skúšobnú a rátajte až ďalšie dve tri." },
              { title: "Porovnávajte férovo", text: "Len so svojimi skoršími výsledkami na rovnakom zariadení." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "A reakčný čas vodiča?",
            text: "Pri výpočte brzdnej dráhy sa často ráta s reakčným časom okolo jednej sekundy. To nie je v rozpore s 250 ms v tomto teste: za volantom musíte nečakané nebezpečenstvo najprv uvidieť, rozpoznať, rozhodnúť sa brzdiť a presunúť nohu na pedál. Tu čakáte na jeden známy signál s pripraveným prstom.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Dá sa reakcia natrénovať?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kto si v hre trénuje reflexy, zrýchli vo všetkom.",
                fact: "Zrýchlite v úlohe, ktorú trénujete. Dôkazov, že sa to prenesie na úplne iné každodenné zručnosti, je oveľa menej.",
              },
            ],
          },
          {
            t: "p",
            text: "Spoľahlivým základom rýchlej reakcie je spánok, pravidelný pohyb a menej rozptýlenia. Ak máte takéto výzvy radi, Brainura ponúka hru „Reflex“ a ďalších 25 krátkych hier na pamäť, pozornosť, rýchlosť a logiku; náročnosť sa vám prispôsobuje.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Aký je dobrý reakčný čas?",
        a: "V teste v prehliadači, ako je tento, sa priemer pod 250 ms považuje za rýchly a mnohí ľudia sú medzi 250 a 350 ms. Zariadenie pridáva vlastné oneskorenie, takže číslo slúži hlavne na porovnanie vlastných výsledkov na rovnakej obrazovke a s rovnakou myšou.",
      },
      {
        q: "Aký je priemerný reakčný čas človeka?",
        a: "V laboratórnych štúdiách so špeciálnymi prístrojmi je jednoduchá zraková reakcia mladých dospelých okolo 190–250 ms; na zvuk býva o niečo rýchlejšia než na svetlo. V testoch v prehliadači je hodnota vyššia pre oneskorenie obrazovky a vstupu.",
      },
      {
        q: "Prečo mám na telefóne pomalšiu reakciu?",
        a: "Dotyková obrazovka a displej smartfónu pridávajú oneskorenie medzi zmenou farby a zaznamenaním ťuknutia. Najnižšie hodnoty nameriate na počítači s drôtovou myšou a monitorom s vysokou obnovovacou frekvenciou.",
      },
      {
        q: "Spomaľujeme s vekom?",
        a: "V priemere áno. Veľké štúdie ukazujú, že jednoduchá reakcia sa počas dospelosti postupne spomaľuje, výraznejšie vo vyššom veku, a že rozdiely medzi ľuďmi sú veľké.",
      },
      {
        q: "Aký je reakčný čas vodiča?",
        a: "Pri výpočte brzdnej dráhy sa bežne ráta s približne jednou sekundou, pretože za volantom treba nebezpečenstvo spozorovať, rozpoznať a presunúť nohu na pedál. Tento test meria len jednoduchú reakciu na očakávaný signál, nie schopnosť viesť vozidlo.",
      },
      {
        q: "Čo ak kliknem príliš skoro?",
        a: "Pokus sa neráta a kolo sa opakuje. Čakanie na zelenú je náhodné (1,5 až 4,5 sekundy), takže tipovať sa neoplatí.",
      },
      {
        q: "Prečo je v atletike reakcia pod 0,1 sekundy chybný štart?",
        a: "Podľa atletických pravidiel je reakcia na výstrel rýchlejšia než 0,100 s chybný štart: predpokladá sa, že skutočná reakcia na zvuk taká rýchla byť nemôže, a pretekár teda vybehol pred výstrelom.",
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
      title: "Trénujte reflexy každý deň",
      body: "V Brainure nájdete hru „Reflex“ a ďalších 25 krátkych hier na pamäť, pozornosť a logiku. Päť minút denne, bez reklám.",
    },
    updated: U,
  },

  // ───────────────────────── Schulteho tabuľka ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulteho-tabulka",
    name: "Schulteho tabuľka",
    blurb: "Nájdite čísla od 1 do 25 po poradí. Klasické cvičenie pozornosti a zrakového vyhľadávania.",
    title: "Schulteho tabuľka online: cvičenie pozornosti zadarmo",
    description:
      "Schulteho tabuľka online: nájdite čísla po poradí v tabuľkách 3×3 až 7×7 a zmerajte svoj čas. Vysvetlenie, týždenný plán a cvičenia periférneho videnia.",
    h1: "Schulteho tabuľka online",
    lead:
      "Nájdite čísla od 1 do 25 po poradí, čo najrýchlejšie: vyberte tabuľku, stlačte „Štart“ a ťukajte na čísla jedno po druhom. Chyby sa rátajú, ale hodiny nezastavia. Schulteho tabuľka je klasika tréningu pozornosti.",
    sections: [
      {
        id: "co-to-je",
        h2: "Čo je Schulteho tabuľka",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasická tabuľka, čísla 1 až 25" },
              { value: "3×3 – 7×7", label: "veľkosti na tejto stránke" },
              { value: "≈ 5 min", label: "denne bohato stačí" },
            ],
          },
          {
            t: "p",
            text: "Štvorec s náhodne rozmiestnenými číslami: úlohou je nájsť ich vzostupne. Tabuľka nesie meno nemeckého psychiatra Waltera Schulteho a pôvodne slúžila na pozorovanie pozornosti: ako rýchlo sa človek do úlohy dostane, či drží tempo a kedy prichádza únava.",
          },
          {
            t: "p",
            text: "Dnes sa používa hlavne na tréning: v kurzoch rýchločítania má naučiť oči zachytiť viac jedným pohľadom a mnohí ľudia ju berú ako krátke rozohriatie pozornosti pred prácou alebo učením.",
          },
        ],
      },
      {
        id: "postup",
        h2: "Schulteho tabuľka krok za krokom",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vyberte tabuľku", text: "Na začiatok stačí 3×3 alebo 4×4; klasika je 5×5." },
              { title: "Stlačte „Štart“", text: "Objavia sa čísla a beží čas." },
              { title: "Ťukajte po poradí", text: "Najprv 1, potom 2, 3 a tak ďalej až po posledné. Nájdené čísla zblednú." },
              { title: "Pozrite sa na výsledok", text: "Na poslednom čísle sa hodiny zastavia a uvidíte čas a chyby." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pohľad v strede",
            text: "V tabuľkách s párnou stranou (4×4, 6×6) označuje stred malá červená bodka, v nepárnych je stredom prostredné políčko. Držte pohľad tam a ďalšie číslo hľadajte periférnym videním namiesto prechádzania políčok jedno po druhom.",
          },
        ],
      },
      {
        id: "tyzdenny-plan",
        h2: "Ako trénovať: jednoduchý týždenný plán",
        blocks: [
          {
            t: "table",
            head: ["Deň", "Čo robíte", "Prečo"],
            rows: [
              ["1–2", "Dve tri tabuľky 4×4 bez zhonu", "Nájsť rytmus: stred, pohľad, poradie"],
              ["3–4", "Tri tabuľky 5×5", "Klasická veľkosť, prvý rekord"],
              ["5", "Jedna 5×5 a jedna 6×6", "Overiť, že zlepšenie nie je náhoda"],
              ["6–7", "Tri až päť tabuliek 5×5 kedykoľvek počas dňa", "Porovnať ráno a večer"],
            ],
            note: "Príklad, nie pravidlo: pravidelnosť je dôležitejšia než počet tabuliek.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Časté chyby",
            text: "Naháňať čas na úkor presnosti, fixovať každé číslo namiesto využitia periférneho videnia a pokračovať, aj keď únava už výsledok zhoršuje.",
          },
        ],
      },
      {
        id: "periferne-videnie",
        h2: "Periférne videnie: cvičenia pre rýchlejší čas",
        blocks: [
          {
            t: "ul",
            items: [
              "**Uvoľnite pohľad.** Skákať z políčka na políčko je pomalé; mäkký pohľad na stred pomáha zachytiť čísla na okrajoch.",
              "**Najprv prehliadnite celú tabuľku.** Skôr než začnete hľadať 1, prejdite očami všetky políčka: časť pozícií sa vám uloží sama.",
              "**Držte stále tempo.** Zhon vedie k chybám a k hľadaniu čísel, ktoré už máte za sebou. Najprv presnosť, rýchlosť príde sama.",
              "**Keď je to ľahké, prejdite na väčšiu tabuľku.** Ak 5×5 ide hladko, skúste 6×6 a 7×7.",
              "**Skončite, kým sa zlepšujete.** Tri až päť tabuliek stačí; keď sa čas začne zase predlžovať, je to signál prestať.",
            ],
          },
          {
            t: "p",
            text: "Ak trénujete kvôli [rýchločítaniu](/clanky/rychlocitanie), prečítajte si aj to, čo o ňom hovorí výskum: periférne videnie má hranice, ktoré tréning neposunie.",
          },
        ],
      },
      {
        id: "cerveno-cierna",
        h2: "Gorbovova červeno-čierna tabuľka a ďalšie varianty",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Ako funguje", "Čo pridáva"],
            rows: [
              ["**Písmená**", "Abeceda namiesto čísel", "Nové poradie na hľadanie"],
              ["**Odzadu**", "Od 25 po 1", "Rozbije zvyk počítať dopredu"],
              ["**Červeno-čierna tabuľka** (Gorbov-Schulte)", "Čísla v dvoch farbách: čierne vzostupne, červené zostupne, striedavo", "Prepínanie pozornosti medzi dvoma úlohami"],
            ],
          },
          {
            t: "p",
            text: "Gorbovova červeno-čierna tabuľka sa považuje za oveľa ťažšiu než obyčajná: držíte v hlave dve počítania naraz, a to je už samo cvičenie pružnej pozornosti. Tieto varianty majú zmysel, až keď je klasická verzia ľahká.",
          },
        ],
      },
      {
        id: "prinosy",
        h2: "Čo toto cvičenie prináša a čo nie",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Prináša",
              items: ["Stále rýchlejšie hľadanie čísel v tabuľke", "Krátke a poctivé rozohriatie pozornosti", "Spôsob, ako vidieť, ako spánok a únava ovplyvňujú sústredenie"],
            },
            bad: {
              title: "Neprináša (podľa súčasných dát)",
              items: ["Výrazne rýchlejšie čítanie s rovnakým porozumením", "Lepšiu pozornosť v bežnom živote, mimo tabuľky"],
            },
          },
          {
            t: "p",
            text: "Prehľad výskumu čítania ukazuje, že cvičenia očí vás nenaučia čítať výrazne rýchlejšie bez straty porozumenia. A prehľad výskumu tréningu mozgu zistil, že zlepšenie zostáva hlavne v trénovanej úlohe. Berte teda tabuľku ako tréning pozornosti, nie ako skratku k rýchločítaniu.",
          },
          {
            t: "cta",
            href: "/kognitivne-testy/stroopov-test",
            title: "Ďalšie cvičenie pozornosti",
            text: "Stroopov test: vyberte farbu atramentu, nie slovo, a všimnite si, ako automatické čítanie prekáža.",
            button: "Na test",
          },
          {
            t: "p",
            text: "Čistú rýchlosť zmeriate [testom reakčného času](/kognitivne-testy/test-reakcneho-casu).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Čo je Schulteho tabuľka?",
        a: "Štvorcová tabuľka (klasicky 5×5) s číslami 1 až 25 v náhodnom poradí. Úlohou je čo najrýchlejšie ich nájsť a ukázať vzostupne. Používa sa na tréning pozornosti, zrakového vyhľadávania a periférneho videnia.",
      },
      {
        q: "Čo tabuľka trénuje?",
        a: "Hlavne zrakové vyhľadávanie a stálu pozornosť: učíte sa rýchlo nájsť správne číslo medzi podobnými. Často sa hovorí, že tabuľka rozširuje zorné pole, ale presvedčivé dôkazy pre to nie sú. Poctivejšie je hovoriť o tréningu práve tejto úlohy.",
      },
      {
        q: "Aký je dobrý čas pre tabuľku 5×5?",
        a: "Pre online verzie spoločná norma neexistuje: čas závisí od zariadenia, veľkosti tabuľky a spôsobu ťukania. V prvých tréningoch sa výsledok zvyčajne rýchlo zlepšuje, takže sledujte svoj vlastný rekord, nie cudzí.",
      },
      {
        q: "Koľko trénovať denne?",
        a: "Pár tabuliek, asi 5 minút denne, stačí. Krátke pravidelné lekcie fungujú lepšie než jedna dlhá, a keď príde únava, čas sa prestane zlepšovať.",
      },
      {
        q: "Pomáha tabuľka pri rýchločítaní?",
        a: "V kurzoch rýchločítania sa používa, aby oči zachytili viac jedným pohľadom. Výskumníci čítania sú skeptickí: samotná tabuľka čítanie s rovnakým porozumením nezrýchli. Je to tréning pozornosti, nie skratka k rýchlemu čítaniu.",
      },
      {
        q: "Hýbať očami, alebo držať pohľad v strede?",
        a: "Klasická rada znie držať pohľad blízko stredu a čísla hľadať periférnym videním. Začnite voľným hľadaním a s rastúcou rýchlosťou skúste pohľad v strede zafixovať.",
      },
      {
        q: "Čo je červeno-čierna tabuľka?",
        a: "Ťažší variant (Gorbov-Schulteho tabuľka) s číslami v dvoch farbách. Striedavo ukazujete čierne čísla vzostupne a červené zostupne, takže neustále prepínate medzi dvoma úlohami.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulteho tabuľky každý deň vo vrecku",
      body: "Hra „Schulteho tabuľky“ v Brainure s vami rastie úroveň po úrovni spolu s ďalšími 25 krátkymi hrami na pamäť, pozornosť a logiku. Bez reklám.",
    },
    updated: U,
  },
];
