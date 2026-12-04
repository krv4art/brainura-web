// Slovenské stránky hier (03.12.2026, rovnaká sada ako EN/CS). Jadrá — docs/growth/seo/pages/games/<key>.sk.md.
// Mechanika ako na anglických stránkach (overené v kóde aplikácie). Názvy hier ako v aplikácii
// (lib/models/brain_training/exercise_names/sk.dart). Vykanie, bez rodových tvarov o používateľovi.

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
  // Názov hry býva hlavným kľúčovým slovom: neopakovať ho v alt/popise, na krátkych stránkach by to bol spam.
  alt: "Snímka obrazovky hry v aplikácii Brainura",
  caption: "Takto hra vyzerá v aplikácii Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять словацкий интерфейс (capture_web.py --lang sk).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Hra Premium",
  text: "Hry Premium sú súčasťou predplatného Premium.",
};

/** Slovenské adresy testov (test rýchlosti čítania v slovenčine nie je). */
export const T = {
  memory: "/kognitivne-testy/test-pamati",
  reaction: "/kognitivne-testy/test-reakcneho-casu",
  schulte: "/kognitivne-testy/schulteho-tabulka",
  stroop: "/kognitivne-testy/stroopov-test",
};

export const SK_GAMES: LocalizedGame[] = [
  // ───────────────────────── Pexeso ─────────────────────────
  {
    key: "card-match",
    slug: "pexeso",
    name: "Pexeso",
    blurb: "Otáčajte karty a nájdite všetky rovnaké dvojice.",
    page: {
      title: "Pexeso online zadarmo: hra na pamäť pre dospelých",
      description:
        "Pexeso online pre dospelých: zapamätajte si karty, otáčajte vždy dve a nájdite všetky dvojice. Tabuľky 4×4 až 8×8 a tipy, ako si zapamätať viac.",
      h1: "Pexeso online: hra na pamäť pre dospelých",
      cluster: "pexeso online · pexeso · hry na pamäť",
      lead:
        "Pexeso, ako ho poznáte, len pre dospelých: na pár sekúnd uvidíte karty odkryté, potom otáčate vždy dve a hľadáte všetky dvojice s čo najmenším počtom chýb. Na tejto stránke si pexeso online zahráte hneď.",
      howToPlay: [
        { title: "Zapamätajte si", text: "Na začiatku kola ležia všetky karty krátko odkryté. Zapamätajte si ich čo najviac." },
        { title: "Otočte dve", text: "Karty sa zakryjú. Ťuknutím otočíte dve." },
        { title: "Dvojica, alebo nápoveda", text: "Ak sú rovnaké, zostanú odkryté. Ak nie, zase sa otočia, ale poznáte o dve miesta viac." },
        { title: "Vyčistite stôl", text: "Nájdite všetky dvojice s čo najmenším počtom chýb: menej omylov, lepší výsledok." },
      ],
      sections: [
        {
          id: "urovne",
          h2: "Ako rastú úrovne",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "dvojíc: od tabuľky 4×4 po 8×8" },
                { value: "3 s → 1 s", label: "na zapamätanie, kým sa karty zakryjú" },
                { value: "Zadarmo", label: "v aplikácii, bez reklám" },
              ],
            },
            {
              t: "table",
              head: ["Tabuľka", "Dvojice", "Čo potrebujete"],
              rows: [
                ["**4×4**, úroveň 1", "8", "Karty sa ľahko zapamätajú."],
                ["Stredne veľké tabuľky", "postupne pribúdajú", "Zapamätať si pár kariet isto, nie všetky hmlisto."],
                ["**8×8**, vysoké úrovne", "32", "Metódu: pozerať sa riadok po riadku a držať každú videnú kartu."],
              ],
            },
            {
              t: "p",
              text: "Úroveň sleduje váš výsledok: keď sa darí, stúpa; v horší deň trochu klesne. Na veľkých tabuľkách neotáčajte náhodnú kartu, keď už istú dvojicu poznáte.",
            },
            shot("Pexeso", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tipy",
          h2: "Pexeso online: ako si zapamätať viac kariet",
          blocks: [
            {
              t: "ul",
              items: [
                "**Málo, ale isto.** Počas náhľadu si zapamätajte jeden riadok alebo jeden roh. Kto chce pobrať celú tabuľku, zvyčajne si nepamätá nič isto.",
                "**Pomenujte, čo vidíte.** „Mačka, vľavo hore“ povedané v duchu sa uloží lepšie než samotný obrázok.",
                "**Najprv okraje.** Rohy a okraje sa pamätajú ľahšie než políčka v strede veľkej tabuľky.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trik „dvojica zadarmo“",
              text: "Nepoznáte žiadnu dvojicu? Najprv otočte **novú kartu**, ktorá ešte nebola odkrytá. Ak sa zhoduje s kartou, ktorú si pamätáte, dvojica je vaša.",
            },
          ],
        },
        {
          id: "co-trenuje",
          h2: "Čo táto hra trénuje",
          blocks: [
            {
              t: "p",
              text: "Táto hra na pamäť sa spolieha na **zrakovú pracovnú pamäť**, krátkodobé úložisko toho, ako niečo vyzeralo a kde to ležalo. Každý omyl pridá kartu a miesto, ktoré musíte držať, kým dvojicu nenájdete.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Táto hra zlepšuje pamäť v bežnom živote.",
                  fact: "Tréning spoľahlivo zlepší skóre v hre; dôkazy, že sa to prenesie do každodennej pamäti, takmer chýbajú.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Aký je váš pamäťový rozsah?",
              text: "Skúste test pamäti online zadarmo: číslice dopredu a odzadu alebo rad v tabuľke.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Ako sa hrá pexeso?", a: "Všetky karty ležia rubom nahor. V každom ťahu otočíte dve: ak sú rovnaké, dvojicu si vezmete; ak nie, otočíte ich späť a zapamätáte si, kde ležali. Hra končí, keď sú nájdené všetky dvojice." },
        { q: "Je pexeso aj pre dospelých a seniorov?", a: "Áno: je to jednoduchý a zábavný spôsob, ako vyskúšať zrakovú krátkodobú pamäť, a veľké tabuľky potrápia aj skúsených hráčov. Čakajte zlepšenie v hre; sľuby o lepšej pamäti v bežnom živote výskum nepotvrdzuje." },
        { q: "Koľko kariet má hra?", a: "V Brainure začína hra so 16 kartami (8 dvojíc) a na najvyšších úrovniach ich je 64 (32 dvojíc)." },
        { q: "Je pexeso online zadarmo?", a: "Áno. „Pexeso“ je jednou z 13 hier zadarmo v Brainure, bez reklám. Na tejto stránke si ho tiež môžete hneď zahrať online." },
        { q: "Aká je najlepšia stratégia?", a: "Počas náhľadu si dobre zapamätajte pár miest, skôr než začnete tipovať, otáčajte nové karty a známu dvojicu berte hneď. Na veľkých tabuľkách metóda poráža náhodu." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Hra 2048 (Spájanie čísel) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "hra-2048",
    name: "Spájanie čísel",
    blurb: "Posúvajte dlaždice, spájajte rovnaké čísla a dostaňte sa čo najvyššie.",
    page: {
      title: "Hra 2048 online: pravidlá, stratégia a tipy",
      description:
        "Hra 2048 online: ako funguje, ako sa dlaždice spájajú a stratégia rohu, s ktorou vyhráte. „Spájanie čísel“ bez časomiery a bez reklám.",
      h1: "Hra 2048: pravidlá, stratégia, rekord",
      cluster: "hra 2048 · 2048 online · 2048 stratégia",
      lead:
        "V hre 2048 posúvate všetky dlaždice naraz, rovnaké čísla sa spájajú do svojho súčtu a cieľom je čo najväčšia dlaždica, kým sa doska zaplní. Hlavná stratégia je jednoduchá: najväčšiu dlaždicu držte v rohu.",
      howToPlay: [
        { title: "Posúvajte", text: "Šípkami posuniete všetky dlaždice naraz jedným smerom." },
        { title: "Spájajte", text: "Dve rovnaké dlaždice, ktoré sa zrazia, sa zmenia na jednu s dvojnásobnou hodnotou: 2 + 2 = 4, 4 + 4 = 8 a tak ďalej." },
        { title: "Nová dlaždica", text: "Po každom ťahu sa na voľnom políčku objaví malá nová dlaždica." },
        { title: "Vyššie a vyššie", text: "Hra končí, keď žiadny ťah dosku nezmení. Výsledkom je vaša najväčšia dlaždica." },
      ],
      sections: [
        {
          id: "body",
          h2: "Hra 2048 v Brainure: body a hviezdy",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "dlaždica pre ★" },
                { value: "512", label: "dlaždica pre ★★" },
                { value: "1024", label: "dlaždica pre ★★★" },
              ],
            },
            {
              t: "p",
              text: "V Brainure nie sú v tejto hre úrovne: každá partia je rovnaký hlavolam a náročnosť je v doske samotnej. **Nie je tu časomiera ani limit ťahov**, takže „Spájanie čísel“ je pokojná hra Brainury. Odmeňuje tých, kto myslia pár ťahov dopredu, nie rýchle reflexy.",
            },
            shot("Spájanie čísel", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategia",
          h2: "Stratégia v hre 2048: ako vyhrať",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vyberte roh", text: "Držte v ňom najväčšiu dlaždicu. Takmer každá dobrá partia sa stavia okolo rohu, s veľkými číslami pozdĺž jednej hrany." },
                { title: "Hrajte dvoma tromi smermi", text: "Niekedy z rohu vyjsť musíte: potom môže miesto veľkej dlaždice zabrať malá." },
                { title: "Držte hranu plnú", text: "Keď je rad veľkých dlaždíc vždy plný, bočné ťahy poradie nerozbijú." },
                { title: "Malé dlaždice spájajte skoro", text: "Rozhádzané dvojky a štvorky rýchlo zaplnia dosku a ukončia hru." },
              ],
            },
            {
              t: "compare",
              good: { title: "Robte", items: ["Stavať zostupný rad pozdĺž hrany", "Pred každým ťahom myslieť o krok dopredu", "Malé dlaždice upratovať skoro"] },
              bad: { title: "Vyhnite sa", items: ["Posúvať do všetkých štyroch smerov", "Vyťahovať veľkú dlaždicu z rohu", "Nechať malé dlaždice hromadiť"] },
            },
          ],
        },
        {
          id: "priklad",
          h2: "Ako sa dlaždice spájajú: príklad ťahu",
          blocks: [
            {
              t: "table",
              head: ["Ťah", "Rad na doske", "Čo sa stane"],
              rows: [
                ["Začiatok", "2 · 2 · 4 · 8", "Štyri dlaždice v rade"],
                ["Doľava", "4 · 4 · 8 · —", "Dve dvojky sa zmenia na štvorku, ostatné sa posunú"],
                ["Znova doľava", "8 · 8 · — · —", "Dve štvorky sa zmenia na osmičku"],
                ["Znova doľava", "16 · — · — · —", "Dve osmičky sa zmenia na šestnástku"],
              ],
              note: "V jednom ťahu sa dlaždica spojí najviac raz, preto táto reťaz trvá tri ťahy.",
            },
          ],
        },
        {
          id: "historia",
          h2: "Odkiaľ sa hra 2048 vzala",
          blocks: [
            {
              t: "p",
              text: "Hry so spájajúcimi sa dlaždicami sa stali obrovsky populárnymi v roku 2014 po webovej hre s otvoreným kódom s dlaždicou 2048 ako cieľom, inšpirovanej staršími hrami pre mobily. Pravidlá sa naučíte za pár sekúnd, plánovanie je prekvapivo hlboké.",
            },
          ],
        },
      ],
      faq: [
        { q: "Je „Spájanie čísel“ to isté ako 2048?", a: "Pravidlá sú rovnaké: posúvať, spájať rovnaké čísla a nenechať dosku zaplniť. V Brainure dostávate hviezdy aj za dlaždice 256, 512 a 1024, nielen za 2048." },
        { q: "Je tu časomiera?", a: "Nie. Žiadna časomiera ani limit ťahov: o každom ťahu môžete v pokoji premýšľať." },
        { q: "Ako vyhrať 2048 a aká je najlepšia stratégia?", a: "Držte najväčšiu dlaždicu v rohu, pozdĺž tej hrany stavajte zostupný rad a vyhýbajte sa ťahom, ktoré veľkú dlaždicu z rohu vytiahnu." },
        { q: "Čo hra 2048 trénuje?", a: "Plánovať pár ťahov dopredu a mať prehľad o doske. Ako pri každom hlavolame zostáva zisk hlavne v hre samotnej: dáta o prínose pre každodenné zručnosti takmer nie sú." },
        { q: "Je hra zadarmo?", a: "Áno, „Spájanie čísel“ je v Brainure zadarmo a bez reklám. A na tejto stránke si 2048 online zahráte hneď." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Prešmyčky ─────────────────────────
  {
    key: "anagrams",
    slug: "presmycky",
    name: "Prešmyčky",
    blurb: "Poskladajte slovo z poprehadzovaných písmen skôr, než uplynie čas.",
    page: {
      title: "Prešmyčky online: anagramy ako slovná hra",
      description:
        "Prešmyčky pre dospelých: skladajte slová z poprehadzovaných písmen, kým beží čas. Čo je anagram, úrovne a triky, ako lúštiť rýchlejšie.",
      h1: "Prešmyčky: slovo z poprehadzovaných písmen",
      cluster: "anagramy · skladanie slov z písmen · slovné hry",
      lead:
        "Prešmyčky fungujú jednoducho: dostanete hŕstku poprehadzovaných písmen a hľadáte slovo, ktoré sa v nich skrýva, skôr než vyprší čas. Jedna hra je krátka, ale prestať je ťažké.",
      howToPlay: [
        { title: "Pozerajte sa", text: "Prezrite si poprehadzované písmená a nájdite slovo, ktoré tvoria." },
        { title: "Píšte", text: "Napíšte odpoveď a potvrďte." },
        { title: "Nápoveda", text: "Na prvých 50 úrovniach si môžete vypýtať nápovedu." },
        { title: "Rýchlo", text: "Každé slovo má vlastnú časomieru. Vylúštite ich čo najviac." },
      ],
      sections: [
        {
          id: "urovne",
          h2: "Ako to postupne pritvrdzuje",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Slová", "Čo sa mení"],
              rows: [
                ["1–10", "Jednoduché, bežné", "Asi minúta na slovo"],
                ["11–30", "Stredne ťažké", "Menej času"],
                ["31–40", "Ťažké", "Ešte menej času"],
                ["41–50", "Ťažké", "**Písmená navyše**, ktoré do slova nepatria"],
                ["51+", "Ťažké", "Písmená navyše, **žiadne nápovedy**, na vrchole menej než 20 sekúnd"],
              ],
            },
            {
              t: "p",
              text: "Od úrovne 41 nepotrebujete všetky viditeľné písmená, od 51 už žiadna pomoc nie je. Spolu urobia z pohodovej slovnej hry skutočnú skúšku slovnej zásoby pod časovým tlakom.",
            },
            shot("Prešmyčky", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "ako-rychlejsie",
          h2: "Anagramy: ako ich lúštiť rýchlejšie",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hľadajte koncovky", text: "Slovenčina je plná koncoviek a prípon: -ka, -ok, -ica, -osť, -ník. Dajte ich bokom a zostane krátky základ." },
                { title: "Hľadajte predpony", text: "Pre-, pri-, vy-, za-, roz-: keď nájdete predponu, zvyšok slova sa lúšti oveľa ľahšie." },
                { title: "Hľadajte skupiny písmen", text: "Dvojice ako ch, st, kr alebo pr k sebe často patria. Skúste ich na začiatku alebo na konci slova." },
                { title: "Nahlas", text: "Písmená vyslovené v novom poradí prezradia slovo rýchlejšie než sústredené civenie." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Vylúštený príklad",
              text: "**VERVAKE** → dajte bokom koncovku -KA → zostane V, E, R, V, E → skúste VEVER- → **VEVERKA**.",
            },
          ],
        },
        {
          id: "preco",
          h2: "Prečo slovné hry bavia mozog",
          blocks: [
            {
              t: "p",
              text: "Vylúštiť anagram, teda poprehadzovať písmená a zložiť z nich slovo, vás núti hľadať slovo v pamäti nezvyčajnou cestou: nie od významu k slovu, ale od hŕstky písmen k slovu, ktoré je v nich. Práve toto hľadanie robí okamih objavu taký uspokojivým.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Pravidelné hranie zrýchli hľadanie skupín písmen aj slov. Dobrý zvyk, nie terapia: podľa výskumu logických hier zostáva zlepšenie hlavne v trénovanej úlohe.",
            },
          ],
        },
      ],
      faq: [
        { q: "Čo je anagram (prešmyčka)?", a: "Slovo alebo veta, ktoré vzniknú poprehadzovaním písmen iného slova, pričom každé písmeno použijete raz. „Lipa“ a „pila“ alebo „lak“ a „kal“ sú navzájom prešmyčky." },
        { q: "Je tu časový limit?", a: "Áno. Každé slovo má vlastnú časomieru: asi minútu na ľahkých úrovniach a menej než 20 sekúnd na najvyšších." },
        { q: "Je to riešiteľ anagramov?", a: "Nie, je to hra: slovo skladáte sami. Riešitele, ktoré z písmen vyrábajú slová, sú iný nástroj." },
        { q: "Ako si prešmyčky zahrať hneď?", a: "Priamo na tejto stránke: verzia na 60 sekúnd, v ktorej zložíte čo najviac slov." },
        { q: "Sú prešmyčky zadarmo?", a: "Áno, „Prešmyčky“ sú jednou z hier zadarmo v Brainure, bez reklám." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-pravidla",
    name: "Sudoku",
    blurb: "Klasické 9×9, diagonálne sudoku a párne-nepárne sudoku, bez reklám.",
    page: {
      title: "Sudoku pravidlá a ako riešiť sudoku: 3 techniky",
      description:
        "Sudoku pravidlá, tri najužitočnejšie techniky a úrovne. Sudoku bez reklám v Brainure: klasické, diagonálne a párne-nepárne.",
      h1: "Sudoku pravidlá a tri techniky, ktoré sa oplatia",
      cluster: "ako riešiť sudoku · diagonálne sudoku · sudoku online",
      lead:
        "Sudoku pravidlá sú jednoduché: každý riadok, každý stĺpec a každý štvorec 3×3 vyplňte číslicami 1 až 9 bez opakovania. Začnite políčkami, kam sa zmestí len jedna číslica, a potom hľadajte číslice, ktoré majú vo svojom štvorci len jedno miesto: tak vyriešite väčšinu zadaní.",
      howToPlay: [
        { title: "Vyplňte mriežku", text: "V každom riadku, stĺpci a štvorci 3×3 sú číslice 1 až 9." },
        { title: "Bez opakovania", text: "Číslica sa nesmie objaviť dvakrát v riadku, stĺpci ani štvorci." },
        { title: "Ako vám vyhovuje", text: "Najprv políčko a potom číslica, alebo najprv číslica a potom políčka. Panel číslic je hneď pod mriežkou." },
        { title: "Poznámky a späť", text: "Zapisujte si kandidátov a každý ťah vráťte. Nesprávna číslica z mriežky zmizne." },
      ],
      sections: [
        {
          id: "ako-riesit",
          h2: "Ako riešiť sudoku: tri techniky, ktoré sa oplatia",
          blocks: [
            {
              t: "table",
              head: ["Technika", "Ako funguje"],
              rows: [
                ["**Skrytý singel**", "Pozerajte sa vždy na jednu číslicu. Ak sa 7 v štvorci zmestí len do jedného políčka, patrí tam, aj keď má políčko iných kandidátov."],
                ["**Nahý singel**", "Ak v políčku zostala len jedna možná číslica, zapíšte ju."],
                ["**Dvojica**", "Dve políčka v riadku, kam sa zmestia len tie isté dve číslice: tieto číslice škrtnete v ostatných políčkach riadku."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tipy pre varianty",
              text: "V diagonálnom sudoku sú uhlopriečky dve „rady“ navyše: kontrolujte ich rovnako. V párnom-nepárnom sudoku značka „párne“ alebo „nepárne“ zmenší kandidátov políčka na polovicu ešte pred začiatkom.",
            },
          ],
        },
        {
          id: "pravidla",
          h2: "Sudoku pravidlá vo variantoch: od ľahkého po diagonálne",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Hlavolam", "Čo sa mení"],
              rows: [
                ["1–10", "Klasické", "46 zadaných číslic, bez časomiery: stačí sa pozorne pozerať"],
                ["11–30", "Klasické", "Menej zadaných číslic, pribudne časový limit"],
                ["31–50", "**Diagonálne sudoku**", "Aj obe hlavné uhlopriečky obsahujú číslice 1 až 9"],
                ["od 51", "**Párne-nepárne sudoku**", "Každé prázdne políčko je označené ako párne, alebo nepárne"],
                ["Najvyššie", "Zmiešané", "Striedanie režimov, sotva vyše dvadsať zadaných číslic"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklám, vôbec žiadne" },
                { value: "1", label: "riešenie na zadanie, nájdete ho logikou" },
                { value: "Zadarmo", label: "jedna z 13 hier zadarmo" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "preco",
          h2: "Čo dáva sudoku každý deň",
          blocks: [
            {
              t: "p",
              text: "Sudoku nevyžaduje počítanie, len logiku: každá zapísaná číslica je malá dedukcia. Pokojný a pohlcujúci spôsob, ako sa na pár minút sústrediť. Ako pri každom hlavolame je zisk hlavne v sudoku samotnom; že sa prenáša na iné zručnosti, dokázané nie je. A ak hľadáte aplikáciu so sudoku bez reklám a s poznámkami, Brainura ju ponúka.",
            },
          ],
        },
      ],
      faq: [
        { q: "Aké sú pravidlá sudoku?", a: "Mriežka 9×9 je rozdelená na deväť štvorcov 3×3. V každom riadku, stĺpci a štvorci musí byť každá číslica od 1 do 9 práve raz." },
        { q: "Ako riešiť sudoku rýchlo?", a: "Najprv vyplňte všetky políčka s jedným kandidátom, potom číslicu po číslici hľadajte skryté singly. Poznámky vám ušetria pamätanie kandidátov a tlačidlo späť vezme strach z chýb." },
        { q: "Existuje aplikácia so sudoku bez reklám?", a: "Brainura nemá reklamy. Sudoku je zadarmo rovnako ako 12 ďalších hier; Premium odomkne zvyšok z 26 hier." },
        { q: "Čo je diagonálne sudoku?", a: "Variant, v ktorom popri riadkoch, stĺpcoch a štvorcoch obsahujú každú číslicu od 1 do 9 práve raz aj obe hlavné uhlopriečky." },
        { q: "Má každé sudoku jedno riešenie?", a: "Áno, každé zadanie má práve jedno riešenie a nájdete ho logikou." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Číselná krížovka ─────────────────────────
  {
    key: "math-cross",
    slug: "ciselna-krizovka",
    name: "Číselná krížovka",
    blurb: "Rozmiestnite čísla tak, aby platili všetky príklady v riadkoch aj stĺpcoch.",
    page: {
      title: "Číselná krížovka: pravidlá a tipy na riešenie",
      description:
        "Číselná krížovka pre dospelých: čísla zo zásobníka rozmiestnite tak, aby platili všetky príklady. Pravidlá, poradie operácií, tipy a úrovne.",
      h1: "Číselná krížovka: pravidlá a tipy",
      cluster: "matematická krížovka · matematické hádanky · hlavolamy s číslami",
      lead:
        "Číselná krížovka je hádanka v tvare krížovky: každý riadok a každý stĺpec je príklad a čísla zo zásobníka máte rozmiestniť do prázdnych políčok tak, aby platili všetky rovnosti. Každé číslo zo zásobníka použijete práve raz.",
      howToPlay: [
        { title: "Prezrite si mriežku", text: "Každý riadok a každý stĺpec je príklad." },
        { title: "Umiestnite číslo", text: "Ťuknite na číslo v zásobníku a potom na prázdne políčko." },
        { title: "Každé číslo raz", text: "Ťuknutím na umiestnené číslo ho vrátite. Nesprávne číslo sa vráti do zásobníka." },
        { title: "Zľava doprava", text: "Príklady sa čítajú zľava doprava a zhora nadol, bez prednosti násobenia." },
      ],
      sections: [
        {
          id: "priklad",
          h2: "Príklad vyriešený krok za krokom",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Riadok: □ + 4 = 9", text: "Chýba len jedno číslo a je vidieť hneď: 9 − 4 = **5**." },
                { title: "Stĺpec: 5 × □ = 15", text: "Na priesečníku už je päťka, do prázdneho políčka patrí **3**." },
                { title: "Skontrolujte zásobník", text: "Ak je v zásobníku len jedna trojka, políčko je hotové a pokračujete ďalšími číslami." },
              ],
            },
            { t: "p", text: "Podobné matematické hádanky poznáte z časopisov. Na webe si krížovku nezahráte: hra je v aplikácii Brainura, tu nájdete pravidlá a tipy na riešenie." },
          ],
        },
        {
          id: "co-trenuje",
          h2: "Matematická krížovka pre dospelých: čo trénuje",
          blocks: [
            {
              t: "p",
              text: "Málo počítania, veľa skladania: každé číslo musí platiť v dvoch príkladoch naraz, v riadku aj v stĺpci. Stále striedate počítanie a kontrolu a pamätáte si, ktoré čísla zo zásobníka už došli. Na rozdiel od matematických hier pre deti tu ide o logiku pre dospelých.",
            },
            {
              t: "compare",
              good: { title: "Čo je návykové", items: ["Nielen počítať, ale vybrať správne číslo", "Priesečníky príkladov sú nápovedy", "Chyby vidno hneď: číslo sa vráti"] },
              bad: { title: "Čo nečakajte", items: ["Písomné počítanie ako v škole", "Tipovanie nepomôže: zásobník je obmedzený", "Ľahké výhry na vysokých úrovniach"] },
            },
          ],
        },
        {
          id: "poradie",
          h2: "Pravidlo, ktoré prekvapí",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Bez prednosti operácií",
              text: "Každý príklad počítate presne v poradí, ako je napísaný: **3 + 4 × 2 = 14**, pretože 3 + 4 = 7 a potom 7 × 2 = 14.",
            },
            shot("Číselná krížovka", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "urovne",
          h2: "Ako rastú úrovne",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Operácie"],
              rows: [
                ["1–4", "Sčítanie"],
                ["5–12", "+ odčítanie"],
                ["13–24", "+ násobenie"],
                ["od 25", "+ delenie"],
              ],
            },
            { t: "p", text: "Mriežky rastú **zo 7 na 14 príkladov**: viac prázdnych políčok, väčšie čísla a dlhšie reťaze výpočtov." },
          ],
        },
        {
          id: "riesenie",
          h2: "Ako krížovku vyriešiť",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začnite jedným prázdnym políčkom", text: "V príklade, kde chýba jediné číslo, políčko rovno vypočítate." },
                { title: "Využite zásobník", text: "Každé číslo je tam raz. Ak do políčka pasuje len jedno číslo zo zásobníka, umiestnite ho: pre ostatné odpadne." },
                { title: "Priesečníky sú kľúč", text: "Číslo na priesečníku dvoch príkladov musí platiť v riadku aj v stĺpci." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Čo je číselná krížovka?", a: "Mriežka, v ktorej namiesto slov tvoria riadky a stĺpce príklady. Chýbajúce čísla rozmiestnite tak, aby platila každá rovnosť." },
        { q: "Ako riešiť matematické hádanky tohto typu?", a: "Začnite príkladmi, kde chýba jediné číslo, a porovnávajte so zásobníkom: každé číslo použijete raz. Priesečníky dvoch príkladov pomáhajú škrtať nesprávnych kandidátov." },
        { q: "Prečo je tu 3 + 4 × 2 rovné 14?", a: "Každý príklad v mriežke sa počíta presne zľava doprava, bez prednosti: najprv 3 + 4 = 7, potom 7 × 2 = 14." },
        { q: "Je „Číselná krížovka“ zadarmo?", a: "Je to hra Premium, súčasť predplatného Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Slovné skupiny ─────────────────────────
  {
    key: "word-groups",
    slug: "slovne-skupiny",
    name: "Slovné skupiny",
    blurb: "Rozdeľte slová na doske do skrytých skupín.",
    page: {
      title: "Slovné skupiny: hra na slovné asociácie",
      description:
        "Slovné skupiny v Brainure: rozdeľte slová do skrytých skupín. Slová-pasce sa hodia do dvoch skupín. Pravidlá a tipy, ako dosku vyriešiť.",
      h1: "Slovné skupiny: nájdite skryté kategórie",
      cluster: "slovné asociácie · slovná hra · hra so slovami",
      lead:
        "Na doske patrí každé slovo na doske do práve jednej skrytej skupiny a vaša úloha je nájsť ich všetky. Háčik: niektoré slová vyzerajú, že sa hodia do dvoch skupín naraz.",
      howToPlay: [
        { title: "Prezrite si dosku", text: "Každé slovo patrí do jednej skrytej skupiny." },
        { title: "Vyberte skupinu", text: "Ťuknite na slová jednej skupiny. Skupina zapadne, keď vyberiete posledné slovo." },
        { title: "Vedľa?", text: "Nesprávny výber zabliká načerveno a zmaže sa." },
        { title: "Vyššie úrovne", text: "Ďalej pribudnú slová bez skupiny, bližšie kategórie a časomiera." },
      ],
      sections: [
        {
          id: "obtiaznost",
          h2: "Slovné skupiny: odkiaľ sa berie obtiažnosť",
          blocks: [
            { t: "p", text: "Obtiažnosť tu nerastie s počtom slov, ale s **pascami**:" },
            {
              t: "ul",
              items: [
                "**Slová s dvoma významami**, ktoré sa vierohodne hodia do dvoch kategórií na tej istej doske.",
                "**Blízke kategórie**, ktorých významy sa takmer prekrývajú.",
                "**Slová navyše**, ktoré nepatria do žiadnej skupiny.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Zjavná skupina býva pasca",
              text: "Najprv hľadajte skupinu bez sporných slov a tie lákavé si nechajte na neskôr.",
            },
            shot("Slovné skupiny", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "priklady",
          h2: "Slovné asociácie a pasce na príkladoch",
          blocks: [
            {
              t: "table",
              head: ["Slovo", "Do ktorých skupín by sa mohlo hodiť"],
              rows: [
                ["**ZÁMOK**", "Stavby, alebo časti dverí"],
                ["**KOHÚTIK**", "Zvieratá, alebo vodovodná batéria"],
                ["**MYŠ**", "Zvieratá, alebo príslušenstvo počítača"],
                ["**KORUNA**", "Meny, alebo časti stromu"],
              ],
              note: "Ukážkové slová, nie kus skutočnej dosky: ukazujú, ako sa dvojaký význam stáva pascou.",
            },
          ],
        },
        {
          id: "riesenie",
          h2: "Ako dosku vyriešiť",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Nájdite jednoznačné slová", text: "Slovo s jediným významom prezradí svoju kategóriu isto." },
                { title: "Hľadajte dvojaký význam", text: "Slová, ktoré sa hodia k dvom témam, sú pasce." },
                { title: "Počítajte", text: "Ak sa skupina zdá o slovo väčšia, jedno z tých slov patrí inam." },
                { title: "Najťažšie na koniec", text: "Keď je zvyšok na mieste, často sa vyrieši samo." },
              ],
            },
          ],
        },
        {
          id: "jazyky",
          h2: "Vlastná hra pre každý jazyk",
          blocks: [
            {
              t: "p",
              text: "Hra nemá jedinú správnu stratégiu, ale pomáha poradie: najprv celá doska očami, potom isté skupiny, nakoniec sporné slová. Kto začne kliknutím na prvé slovo, ktoré ho zaujme, často spadne do pasce hneď v prvom ťahu. Pomôže aj nahlas pomenovať, čo slová spája: „všetko sú to zvieratá“ alebo „všetko sa dá zamknúť“. Pomenovaná kategória sa ľahšie overí na zvyšných slovách a odhalí slovo, ktoré do nej len zdanlivo patrí. Keď sa zaseknete, skúste hľadať najmenej zjavnú skupinu: tá býva najkratšou cestou k cieľu.",
            },
            {
              t: "p",
              text: "Banky slov nie sú preklady. Každý jazyk má vlastné, špeciálne napísané slová a kategórie, pretože dobré pasce fungujú len vnútri jedného jazyka: slovné hračky a dvojaké významy preklad len zriedka prežijú. Slovenská banka je postavená zo slovenských slov s viacerými významami.",
            },
          ],
        },
      ],
      faq: [
        { q: "Čo je hra na slovné asociácie?", a: "Hra, v ktorej sú slová spojené významom: kategóriou, témou alebo spoločnou vlastnosťou. Tu rozdeľujete slová z dosky do skupín, kam patria." },
        { q: "Prečo sa slovo hodí do dvoch skupín?", a: "Zámerne. Slová, ktoré sa zdajú patriť do dvoch kategórií, sú hlavným zdrojom obtiažnosti. Ale len jedno rozdelenie dá každé slovo do správnej skupiny." },
        { q: "Sú „Slovné skupiny“ zadarmo?", a: "Áno, sú v Brainure zadarmo a bez reklám." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Rýchle počty (počítanie spamäti) ─────────────────────────
  {
    key: "quick-math",
    slug: "pocitanie-spamati",
    name: "Rýchle počty",
    blurb: "Počítanie spamäti na čas: od jednoduchého sčítania po príklady o viacerých krokoch.",
    page: {
      title: "Počítanie spamäti: tréning na čas pre dospelých",
      description:
        "Počítanie spamäti pre dospelých: príklady na čas, od sčítania po delenie. Úrovne a triky, ako počítať z hlavy rýchlejšie.",
      h1: "Počítanie spamäti: tréning „Rýchle počty“",
      cluster: "rýchle počítanie · počítanie z hlavy · matematické hry online",
      lead:
        "Počítanie spamäti v „Rýchlych počtoch“ vyzerá takto: dostanete príklad, niekoľko odpovedí na výber a časomieru. Vyberte správnu čo najrýchlejšie: rýchlosť prináša bonusové body.",
      howToPlay: [
        { title: "Prečítajte", text: "Príklad sa objaví hore na obrazovke." },
        { title: "Vyberte odpoveď", text: "Ťuknite na správnu z ponúknutých odpovedí." },
        { title: "Neváhajte", text: "Rýchlosť prináša bonusové body za každú správnu odpoveď." },
        { title: "Výsledok", text: "Na konci kola uvidíte presnosť a body." },
      ],
      sections: [
        {
          id: "urovne",
          h2: "Rýchle počítanie: ako rastú úrovne",
          blocks: [
            {
              t: "table",
              head: ["Úroveň", "Operácie", "Odpovede na výber"],
              rows: [
                ["1–10", "Sčítanie, malé čísla", "3–4"],
                ["11–30", "+ odčítanie", "s úrovňou pribúdajú"],
                ["31–40", "+ násobenie", "s úrovňou pribúdajú"],
                ["41+", "+ delenie; na vrchole čísla do 200", "až 6"],
              ],
            },
            {
              t: "p",
              text: "Pri šiestich odpovediach už odhad nestačí. Úroveň sleduje vaše výsledky, takže vás tréning drží tam, kde sa musíte sústrediť, ale stále môžete vyhrať.",
            },
            shot("Rýchle počty", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "triky",
          h2: "Počítanie spamäti: triky",
          blocks: [
            {
              t: "table",
              head: ["Trik", "Príklad"],
              rows: [
                ["**Zaokrúhliť a opraviť**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Rozložiť číslo**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Najprv odhadnúť**", "Pri výbere z možností hrubý odhad často hneď vyradí väčšinu odpovedí"],
                ["**Naučiť sa oporné body**", "Druhé mocniny do 15 a násobky 25 a 12 urobia z mnohých príkladov okamžitú vec"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Najprv presnosť, potom rýchlosť. Rýchla nesprávna odpoveď stojí viac než správna a o chlp pomalšia.",
            },
          ],
        },
        {
          id: "preco",
          h2: "Prečo trénovať počítanie z hlavy v dospelosti",
          blocks: [
            {
              t: "p",
              text: "Počítať z hlavy je zručnosť ako každá iná: krátky pravidelný tréning ju zrýchli a uľahčí. Hodí sa, keď delíte účet v reštaurácii, porovnávate ceny alebo kontrolujete číslo v práci. Matematické hry online sú len pohodlný spôsob, ako pri tréningu vydržať.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Berte tréning ako precvičenie užitočnej zručnosti, nie ako „posilňovač mozgu“: výskum tréningu mozgu nachádza najzreteľnejšie zlepšenie práve v trénovanej úlohe. Školské cvičenia sú samostatná kategória; táto hra je pre dospelých.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "A aké rýchle máte reflexy?",
              text: "Skúste test reakčného času zadarmo: kliknite, len čo pole zozelenie.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Aký tréning počítania spamäti sa hodí pre dospelých?", a: "Taký, ktorý sa prispôsobí vašej úrovni a pridá trochu časového tlaku. „Rýchle počty“ v Brainure robia oboje a „Číselná krížovka“ pridáva hlavolam, kde každé číslo musí platiť v dvoch príkladoch." },
        { q: "Aké operácie tam sú?", a: "Najprv sčítanie, potom odčítanie (od úrovne 11), násobenie (od 31) a delenie (od 41)." },
        { q: "Ako sa naučiť rýchlo počítať z hlavy?", a: "Krátky denný tréning a pár trikov: zaokrúhliť a opraviť, rozložiť čísla a poznať oporné body ako druhé mocniny do 15. Najprv mierte na presnosť, rýchlosť príde potom." },
        { q: "Sú „Rýchle počty“ zadarmo?", a: "Áno, sú jednou z hier zadarmo v Brainure, bez reklám." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
