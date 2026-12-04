// Slovenske strani iger (04.12.2026, isti nabor kot EN). Jedra — docs/growth/seo/pages/games/<key>.sl.md.
// Mehanika kot na angleških straneh (preverjeno v kodi aplikacije). Imena iger kot v aplikaciji
// (lib/models/brain_training/exercise_names/sl.dart). Tikanje, brez opisnih deležnikov na -l o uporabniku.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-04";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Ime igre je pogosto glavni ključ: ne ponavljati ga v alt/opisu, na kratkih straneh bi bil to spam.
  alt: "Posnetek zaslona igre v aplikaciji Brainura",
  caption: "Tako je igra videti v aplikaciji Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять словенский интерфейс (capture_web.py --lang sl).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Igra Premium",
  text: "Igre Premium so del naročnine Premium.",
};

/** Slovenski naslovi testov. */
export const T = {
  memory: "/kognitivni-testi/test-spomina",
  reaction: "/kognitivni-testi/reakcijski-cas",
  schulte: "/kognitivni-testi/schultejeva-tabela",
  stroop: "/kognitivni-testi/stroopov-test",
  reading: "/kognitivni-testi/test-hitrosti-branja",
};

export const SL_GAMES: LocalizedGame[] = [
  // ───────────────────────── Spomin igra (Spomin s kartami) ─────────────────────────
  {
    key: "card-match",
    slug: "spomin-igra",
    name: "Spomin s kartami",
    blurb: "Obračaj karte in poišči vse enake pare.",
    page: {
      title: "Spomin igra na spletu: igra parov za odrasle, brezplačno",
      description:
        "Spomin igra za odrasle: zapomni si karte, obračaj po dve in poišči vse pare. Plošče od 4×4 do 8×8 in nasveti, kako si zapomniti več.",
      h1: "Spomin igra na spletu: iskanje parov za odrasle",
      cluster: "spomin igra · igra spomin za odrasle · igra parov",
      lead:
        "Znana igra parov, le za odrasle: nekaj sekund vidiš odkrite karte, nato obračaš po dve in iščeš vse pare s čim manj napakami. Na tej strani se spomin igra začne takoj.",
      howToPlay: [
        { title: "Zapomni si", text: "Na začetku kroga so vse karte za kratek čas odkrite. Zapomni si jih čim več." },
        { title: "Obrni dve", text: "Karte se pokrijejo. Z dotikom obrneš dve." },
        { title: "Par ali sled", text: "Če sta enaki, ostaneta odkriti. Če nista, se spet obrneta, a poznaš dve mesti več." },
        { title: "Počisti mizo", text: "Poišči vse pare s čim manj napakami: manj zgrešenih potez, boljši rezultat." },
      ],
      sections: [
        {
          id: "ravni",
          h2: "Spomin igra: kako rastejo ravni",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "parov: od plošče 4×4 do 8×8" },
                { value: "3 s → 1 s", label: "za pomnjenje, preden se karte pokrijejo" },
                { value: "Brezplačno", label: "v aplikaciji, brez oglasov" },
              ],
            },
            {
              t: "table",
              head: ["Plošča", "Pari", "Kaj potrebuješ"],
              rows: [
                ["**4×4**, raven 1", "8", "Karte si zlahka zapomniš."],
                ["Srednje plošče", "postopoma jih je več", "Nekaj kart si zapomniti zanesljivo, ne vseh megleno."],
                ["**8×8**, visoke ravni", "32", "Metoda: gledati vrsto za vrsto in obdržati vsako videno karto."],
              ],
            },
            {
              t: "p",
              text: "Raven sledi tvojemu rezultatu: ko gre dobro, raste; na slabši dan malo pade. Na velikih ploščah ne obračaj naključne karte, če že poznaš zanesljiv par.",
            },
            shot("Spomin s kartami", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "nasveti",
          h2: "Igra spomin za odrasle: kako si zapomniti več kart",
          blocks: [
            {
              t: "ul",
              items: [
                "**Malo, a zanesljivo.** Med ogledom si zapomni eno vrsto ali en kot. Kdor hoče zajeti celo ploščo, si običajno ne zapomni ničesar zanesljivo.",
                "**Poimenuj, kar vidiš.** »Mačka, levo zgoraj«, izgovorjeno v mislih, ostane v spominu bolje kot sama slika.",
                "**Najprej robovi.** Kote in robove si zapomniš lažje kot polja v sredini velike plošče.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trik »zastonj par«",
              text: "Ne poznaš nobenega para? Najprej obrni **novo karto**, ki še ni bila odkrita. Če se ujema s karto, ki si jo zapomniš, je par tvoj.",
            },
          ],
        },
        {
          id: "kaj-vadi",
          h2: "Igra parov: kaj vadi",
          blocks: [
            {
              t: "p",
              text: "Ta igra se opira na **vidni delovni spomin**, kratkoročno shranjevanje tega, kako je nekaj izgledalo in kje je ležalo. Vsaka zgrešena poteza doda karto in mesto, ki ju moraš obdržati, dokler ne najdeš para.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Ta igra izboljša spomin v vsakdanjem življenju.",
                  fact: "Vaja zanesljivo izboljša rezultat v igri; dokazov, da se to prenese na vsakdanji spomin, skoraj ni.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Kolikšen je tvoj obseg spomina?",
              text: "Preizkusi brezplačen test spomina na spletu: števke po vrsti in nazaj ali zaporedje v tabeli.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Kako se igra spomin s kartami?", a: "Vse karte ležijo s sliko navzdol. V vsaki potezi obrneš dve: če sta enaki, par vzameš; če nista, ju obrneš nazaj in si zapomniš, kje ležita. Igra se konča, ko so najdeni vsi pari." },
        { q: "Ali obstajajo igre spomina za odrasle in starejše?", a: "Da: to je preprost in zabaven način, da preizkusiš vidni kratkoročni spomin, velike plošče pa namučijo tudi izkušene igralce. Pričakuj napredek v igri; obljub o boljšem spominu v vsakdanu raziskave ne potrjujejo." },
        { q: "Koliko kart ima igra?", a: "V Brainuri igra začne s 16 kartami (8 parov), na najvišjih ravneh jih je 64 (32 parov)." },
        { q: "Je igra brezplačna?", a: "Da. »Spomin s kartami« je ena od 13 brezplačnih iger v Brainuri, brez oglasov. Na tej strani jo lahko takoj igraš tudi na spletu." },
        { q: "Katera strategija je najboljša?", a: "Med ogledom si dobro zapomni nekaj mest, pred ugibanjem obračaj nove karte, znani par pa vzemi takoj. Na velikih ploščah metoda premaga naključje." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Igra 2048 (Združevanje števil) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "igra-2048",
    name: "Združevanje števil",
    blurb: "Premikaj ploščice, združuj enaka števila in pridi čim višje.",
    page: {
      title: "Igra 2048 na spletu: pravila, strategija in nasveti",
      description:
        "Igra 2048 na spletu: kako deluje, kako se ploščice združujejo in strategija kota, s katero zmaguješ. »Združevanje števil« brez štoparice in brez oglasov.",
      h1: "Igra 2048: pravila, strategija, rekord",
      cluster: "igra 2048 · 2048 online · 2048 strategija",
      lead:
        "Premikaš vse ploščice hkrati, enaka števila se združijo v svojo vsoto, cilj pa je čim večja ploščica, preden se plošča napolni. Glavna strategija je preprosta: največjo ploščico drži v kotu.",
      howToPlay: [
        { title: "Premikaj", text: "S puščicami premakneš vse ploščice hkrati v eno smer." },
        { title: "Združuj", text: "Dve enaki ploščici, ki trčita, postaneta ena z dvojno vrednostjo: 2 + 2 = 4, 4 + 4 = 8 in tako naprej." },
        { title: "Nova ploščica", text: "Po vsaki potezi se na prostem polju pojavi majhna nova ploščica." },
        { title: "Vedno višje", text: "Igra se konča, ko nobena poteza ne spremeni plošče. Rezultat je tvoja največja ploščica." },
      ],
      sections: [
        {
          id: "tocke",
          h2: "Igra 2048 v Brainuri: točke in zvezdice",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "ploščica za ★" },
                { value: "512", label: "ploščica za ★★" },
                { value: "1024", label: "ploščica za ★★★" },
              ],
            },
            {
              t: "p",
              text: "V Brainuri ta igra nima ravni: vsaka partija je ista uganka, težavnost je v sami plošči. **Ni štoparice ne omejitve potez**, zato je »Združevanje števil« mirna igra Brainure. Nagrajuje tiste, ki mislijo nekaj potez naprej, ne hitrih refleksov.",
            },
            shot("Združevanje števil", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategija",
          h2: "Strategija za igro 2048: kako zmagati",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Izberi kot", text: "V njem drži največjo ploščico. Skoraj vsaka dobra partija se gradi okoli kota, z velikimi števili ob enem robu." },
                { title: "Igraj z dvema ali tremi smermi", text: "Včasih moraš iz kota: takrat lahko mesto velike ploščice zasede majhna." },
                { title: "Rob naj bo poln", text: "Ko je vrsta velikih ploščic vedno polna, stranske poteze ne pokvarijo vrstnega reda." },
                { title: "Majhne ploščice združuj zgodaj", text: "Raztresene dvojke in štirice hitro napolnijo ploščo in končajo igro." },
              ],
            },
            {
              t: "compare",
              good: { title: "Delaj", items: ["Graditi padajoče zaporedje ob robu", "Pred vsako potezo misliti korak naprej", "Majhne ploščice pospraviti zgodaj"] },
              bad: { title: "Izogibaj se", items: ["Premikanju v vse štiri smeri", "Vlečenju velike ploščice iz kota", "Kopičenju majhnih ploščic"] },
            },
          ],
        },
        {
          id: "primer",
          h2: "Kako se ploščice združujejo: primer potez",
          blocks: [
            {
              t: "table",
              head: ["Poteza", "Vrsta na plošči", "Kaj se zgodi"],
              rows: [
                ["Začetek", "2 · 2 · 4 · 8", "Štiri ploščice v vrsti"],
                ["Levo", "4 · 4 · 8 · —", "Dve dvojki postaneta štirica, ostale se premaknejo"],
                ["Spet levo", "8 · 8 · — · —", "Dve štirici postaneta osmica"],
                ["Spet levo", "16 · — · — · —", "Dve osmici postaneta šestnajstica"],
              ],
              note: "V eni potezi se ploščica združi največ enkrat, zato ta veriga traja tri poteze.",
            },
          ],
        },
        {
          id: "zgodovina",
          h2: "Od kod prihaja 2048",
          blocks: [
            {
              t: "p",
              text: "Igre z združevanjem ploščic so leta 2014 postale izjemno priljubljene po spletni igri odprte kode s ploščico 2048 kot ciljem, navdihnjeni s starejšimi igrami za mobilne telefone. Pravila se naučiš v nekaj sekundah, načrtovanje pa je presenetljivo globoko.",
            },
          ],
        },
      ],
      faq: [
        { q: "Je »Združevanje števil« isto kot 2048?", a: "Pravila so enaka: premikati, združevati enaka števila in ne pustiti, da se plošča napolni. V Brainuri dobiš zvezdice tudi za ploščice 256, 512 in 1024, ne le za 2048." },
        { q: "Ali je štoparica?", a: "Ni. Ni štoparice ne omejitve potez: o vsaki potezi lahko mirno razmisliš." },
        { q: "Kako zmagati v 2048 in katera strategija je najboljša?", a: "Največjo ploščico drži v kotu, ob tem robu gradi padajoče zaporedje in se izogibaj potezam, ki veliko ploščico izvlečejo iz kota." },
        { q: "Kaj 2048 vadi?", a: "Načrtovanje nekaj potez vnaprej in pregled nad ploščo. Kot pri vsaki uganki ostane korist predvsem v sami igri: podatkov o koristi za vsakdanje veščine skoraj ni." },
        { q: "Je igra brezplačna?", a: "Da, »Združevanje števil« je v Brainuri brezplačno in brez oglasov. Na tej strani pa 2048 online igraš takoj." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrami ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrami",
    name: "Anagrami",
    blurb: "Sestavi besedo iz premešanih črk, preden poteče čas.",
    page: {
      title: "Anagrami na spletu: igra sestavljanja besed iz črk",
      description:
        "Anagrami za odrasle: sestavljaj besede iz premešanih črk, medtem ko teče čas. Kaj je anagram, primeri, ravni in triki, kako jih reševati hitreje.",
      h1: "Anagrami: beseda iz premešanih črk",
      cluster: "anagrami · besede iz črk · anagrami primeri",
      lead:
        "Igra deluje preprosto: dobiš pest premešanih črk in iščeš besedo, ki se skriva v njih, preden poteče čas. Ena igra je kratka, a težko je nehati.",
      howToPlay: [
        { title: "Glej", text: "Preglej premešane črke in poišči besedo, ki jo tvorijo." },
        { title: "Piši", text: "Vpiši odgovor in potrdi." },
        { title: "Pomoč", text: "Na prvih 50 ravneh lahko prosiš za namig." },
        { title: "Hitro", text: "Vsaka beseda ima svojo štoparico. Reši jih čim več." },
      ],
      sections: [
        {
          id: "ravni",
          h2: "Anagrami: kako postopoma postajajo težji",
          blocks: [
            {
              t: "table",
              head: ["Raven", "Besede", "Kaj se spremeni"],
              rows: [
                ["1–10", "Preproste, pogoste", "Približno minuta na besedo"],
                ["11–30", "Srednje težke", "Manj časa"],
                ["31–40", "Težke", "Še manj časa"],
                ["41–50", "Težke", "**Odvečne črke**, ki ne spadajo v besedo"],
                ["51+", "Težke", "Odvečne črke, **brez namigov**, na vrhu manj kot 20 sekund"],
              ],
            },
            {
              t: "p",
              text: "Od ravni 41 ne potrebuješ vseh vidnih črk, od 51 pomoči ni več. Skupaj iz sproščene besedne igre naredita pravo preverjanje besedišča pod časovnim pritiskom.",
            },
            shot("Anagrami", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "hitreje",
          h2: "Besede iz črk: kako hitreje",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Išči končnice", text: "Slovenščina je polna pripon: -ica, -ec, -nik, -ost, -ina. Loči jih in ostane kratka osnova." },
                { title: "Išči predpone", text: "Pre-, pri-, iz-, za-, raz-, po-: ko najdeš predpono, se preostanek besede reši veliko lažje." },
                { title: "Išči skupine črk", text: "Skupine, kot so st, kr, pr ali lj, pogosto gredo skupaj. Poskusi jih na začetku ali na koncu besede." },
                { title: "Na glas", text: "Črke, izgovorjene v novem vrstnem redu, razkrijejo besedo hitreje kot napeto strmenje." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Rešen primer",
              text: "**ICLISA** → loči pripono -ICA → ostanejo L, S, I → poskusi LIS- → **LISICA**.",
            },
          ],
        },
        {
          id: "primeri",
          h2: "Anagrami: primeri iz slovenščine",
          blocks: [
            {
              t: "table",
              head: ["Beseda", "Anagram"],
              rows: [
                ["**LIPA**", "PILA"],
                ["**SOL**", "LOS"],
                ["**ROMA**", "MORA"],
                ["**KOT**", "TOK"],
              ],
              note: "Vsaka črka se uporabi natanko enkrat, vrstni red pa se spremeni.",
            },
          ],
        },
        {
          id: "zakaj",
          h2: "Zakaj besedne igre zabavajo možgane",
          blocks: [
            {
              t: "p",
              text: "Rešiti anagram, torej premešati črke in iz njih sestaviti besedo, te prisili, da besedo v spominu iščeš po nenavadni poti: ne od pomena k besedi, temveč od pesti črk k besedi, ki je v njih. Prav zaradi tega iskanja je trenutek odkritja tako prijeten.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Redno igranje pospeši iskanje skupin črk in besed. Dobra navada, ne terapija: po raziskavah logičnih iger ostane napredek predvsem pri vadeni nalogi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kaj je anagram?", a: "Beseda ali stavek, ki nastane s premetavanjem črk druge besede, pri čemer vsako črko uporabiš enkrat. »Lipa« in »pila« ali »sol« in »los« sta anagrama." },
        { q: "Ali je časovna omejitev?", a: "Da. Vsaka beseda ima svojo štoparico: približno minuto na lahkih ravneh in manj kot 20 sekund na najvišjih." },
        { q: "Je to reševalnik anagramov?", a: "Ne, to je igra: besedo sestaviš ti. Reševalniki, ki iz črk delajo besede, so drugo orodje." },
        { q: "Kako takoj igrati anagrame?", a: "Kar na tej strani: različica s 60 sekundami, v kateri sestaviš čim več besed." },
        { q: "So anagrami brezplačni?", a: "Da, »Anagrami« so ena od brezplačnih iger v Brainuri, brez oglasov." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "kako-resiti-sudoku",
    name: "Sudoku",
    blurb: "Klasični 9×9, diagonalni in sodo-lihi sudoku, brez oglasov.",
    page: {
      title: "Kako rešiti sudoku: pravila in 3 tehnike",
      description:
        "Kako rešiti sudoku: pravila, tri najkoristnejše tehnike in ravni za začetnike in napredne. Sudoku brez oglasov v Brainuri: klasični, diagonalni in sodo-lihi.",
      h1: "Kako rešiti sudoku: pravila in tri tehnike",
      cluster: "kako rešiti sudoku · sudoku · sudoku online",
      lead:
        "Pravila so preprosta: vsako vrstico, vsak stolpec in vsak kvadrat 3×3 izpolni s števkami od 1 do 9 brez ponavljanja. Kako hitreje do rešitve? Začni s polji, v katera gre samo ena števka, nato išči števke, ki imajo v svojem kvadratu samo eno mesto: tako rešiš večino nalog.",
      howToPlay: [
        { title: "Izpolni mrežo", text: "V vsaki vrstici, stolpcu in kvadratu 3×3 so števke od 1 do 9." },
        { title: "Brez ponavljanja", text: "Števka se ne sme pojaviti dvakrat v vrstici, stolpcu ali kvadratu." },
        { title: "Kot ti ustreza", text: "Najprej polje in nato števka ali najprej števka in nato polja. Plošča s števkami je takoj pod mrežo." },
        { title: "Opombe in nazaj", text: "Zapisuj kandidate in razveljavi vsako potezo. Napačna števka izgine z mreže." },
      ],
      sections: [
        {
          id: "tehnike",
          h2: "Kako rešiti sudoku: tri tehnike, ki se splačajo",
          blocks: [
            {
              t: "table",
              head: ["Tehnika", "Kako deluje"],
              rows: [
                ["**Skriti samec**", "Vedno opazuj eno števko. Če gre 7 v kvadratu samo v eno polje, tja tudi spada, čeprav ima polje druge kandidate."],
                ["**Goli samec**", "Če je v polju ostala samo ena možna števka, jo vpiši."],
                ["**Par**", "Dve polji v vrstici, v kateri gresta samo isti dve števki: ti števki izbrišeš iz ostalih polj vrstice."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Nasveti za različice",
              text: "V diagonalnem sudokuju sta diagonali dve dodatni »skupini«: preverjaj ju enako. V sodo-lihem sudokuju oznaka »sodo« ali »liho« razpolovi kandidate polja že pred začetkom.",
            },
          ],
        },
        {
          id: "zacetniki",
          h2: "Sudoku za začetnike in napredne: ravni",
          blocks: [
            {
              t: "table",
              head: ["Raven", "Uganka", "Kaj se spremeni"],
              rows: [
                ["1–10", "Klasični", "46 danih števk, brez štoparice: dovolj je pozorno gledati"],
                ["11–30", "Klasični", "Manj danih števk, pride časovna omejitev"],
                ["31–50", "**Diagonalni sudoku**", "Tudi obe glavni diagonali vsebujeta števke od 1 do 9"],
                ["od 51", "**Sodo-lihi sudoku**", "Vsako prazno polje je označeno kot sodo ali liho"],
                ["Najvišje", "Mešani", "Menjava načinov, komaj kaj več kot dvajset danih števk"],
              ],
            },
            {
              t: "p",
              text: "Za začetnike velja eno pravilo: ne ugibaj. Vsaka vpisana števka mora izhajati iz pravil, ko pa se zatakne, opombe kandidatov pokažejo, kje je naslednji zanesljiv korak. Prve ravni so namenoma brez štoparice, da tehnike vadiš v miru. Ko ti skriti in goli samci postanejo rutina, preidi na pare: z njimi se odprejo tudi težje naloge, mreža pa se polni brez enega samega ugibanja.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "oglasov, prav nobenega" },
                { value: "1", label: "rešitev na nalogo, najdeš jo z logiko" },
                { value: "Brezplačno", label: "ena od 13 brezplačnih iger" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "zakaj",
          h2: "Kaj sudoku prinese vsak dan",
          blocks: [
            {
              t: "p",
              text: "Sudoku ne zahteva računanja, le logiko: vsaka vpisana števka je majhna dedukcija. Miren in zatopljen način, da se za nekaj minut osredotočiš. Kot pri vsaki uganki je korist predvsem v samem sudokuju; da se prenese na druge veščine, ni dokazano. Če pa iščeš aplikacijo za sudoku online brez oglasov in z opombami, jo Brainura ponuja.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kakšna so pravila sudokuja?", a: "Mreža 9×9 je razdeljena na devet kvadratov 3×3. V vsaki vrstici, stolpcu in kvadratu mora biti vsaka števka od 1 do 9 natanko enkrat." },
        { q: "Kako hitro rešiti sudoku?", a: "Najprej izpolni vsa polja z enim kandidatom, nato števko za števko išči skrite samce. Opombe te razbremenijo pomnjenja kandidatov, gumb nazaj pa strahu pred napakami." },
        { q: "Kako začeti s sudokujem kot začetnik?", a: "Izberi lahko nalogo z veliko danimi števkami, pojdi števko za števko in ne ugibaj. Prve ravni v Brainuri nimajo štoparice, zato se tehnik učiš brez naglice." },
        { q: "Ali obstaja aplikacija za sudoku brez oglasov?", a: "Brainura nima oglasov. Sudoku je brezplačen, kot še 12 drugih iger; Premium odklene preostanek od 26 iger." },
        { q: "Kaj je diagonalni sudoku?", a: "Različica, v kateri poleg vrstic, stolpcev in kvadratov vsako števko od 1 do 9 natanko enkrat vsebujeta tudi obe glavni diagonali." },
        { q: "Ima vsak sudoku eno rešitev?", a: "Da, vsaka naloga ima natanko eno rešitev in najdeš jo z logiko." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematična križanka (Računski križ) ─────────────────────────
  {
    key: "math-cross",
    slug: "matematicna-krizanka",
    name: "Računski križ",
    blurb: "Razporedi števila tako, da veljajo vsi računi v vrsticah in stolpcih.",
    page: {
      title: "Matematična križanka: pravila in nasveti za reševanje",
      description:
        "Matematična križanka za odrasle: števila iz zaloge razporedi tako, da veljajo vsi računi. Pravila, vrstni red operacij, nasveti in ravni.",
      h1: "Matematična križanka: pravila in nasveti",
      cluster: "matematična križanka · matematične uganke · uganke s števili",
      lead:
        "To je uganka v obliki križanke: vsaka vrstica in vsak stolpec je račun, števila iz zaloge pa razporediš v prazna polja tako, da veljajo vse enačbe. Vsako število iz zaloge uporabiš natanko enkrat.",
      howToPlay: [
        { title: "Preglej mrežo", text: "Vsaka vrstica in vsak stolpec je račun." },
        { title: "Postavi število", text: "Dotakni se števila v zalogi, nato praznega polja." },
        { title: "Vsako število enkrat", text: "Z dotikom postavljenega števila ga vrneš. Napačno število se vrne v zalogo." },
        { title: "Od leve proti desni", text: "Računi se berejo od leve proti desni in od zgoraj navzdol, brez prednosti množenja." },
      ],
      sections: [
        {
          id: "primer",
          h2: "Primer, rešen korak za korakom",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vrstica: □ + 4 = 9", text: "Manjka samo eno število in vidi se takoj: 9 − 4 = **5**." },
                { title: "Stolpec: 5 × □ = 15", text: "Na presečišču je že petica, v prazno polje gre **3**." },
                { title: "Preveri zalogo", text: "Če je v zalogi samo ena trojka, je polje končano in nadaljuješ z drugimi števili." },
              ],
            },
            { t: "p", text: "Podobne uganke poznaš iz revij. Na spletu te križanke ne moreš igrati: igra je v aplikaciji Brainura, tukaj pa so pravila in nasveti za reševanje." },
          ],
        },
        {
          id: "kaj-vadi",
          h2: "Matematične uganke za odrasle: kaj vadijo",
          blocks: [
            {
              t: "p",
              text: "Malo računanja, veliko sestavljanja: vsako število mora veljati v dveh računih hkrati, v vrstici in v stolpcu. Ves čas izmenjuješ računanje in preverjanje ter si zapomniš, katera števila iz zaloge so že porabljena. Za razliko od matematičnih iger za otroke gre tukaj za logiko za odrasle.",
            },
            {
              t: "compare",
              good: { title: "Kaj zasvoji", items: ["Ne le računati, temveč izbrati pravo število", "Presečišča računov so sledi", "Napake se vidijo takoj: število se vrne"] },
              bad: { title: "Česa ne pričakovati", items: ["Pisnega računanja kot v šoli", "Ugibanje ne pomaga: zaloga je omejena", "Lahkih zmag na visokih ravneh"] },
            },
          ],
        },
        {
          id: "vrstni-red",
          h2: "Pravilo, ki preseneti",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Brez prednosti operacij",
              text: "Vsak račun izračunaš natanko po vrsti, kot je zapisan: **3 + 4 × 2 = 14**, ker je 3 + 4 = 7 in nato 7 × 2 = 14.",
            },
            shot("Računski križ", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "ravni",
          h2: "Kako rastejo ravni",
          blocks: [
            {
              t: "table",
              head: ["Raven", "Operacije"],
              rows: [
                ["1–4", "Seštevanje"],
                ["5–12", "+ odštevanje"],
                ["13–24", "+ množenje"],
                ["od 25", "+ deljenje"],
              ],
            },
            { t: "p", text: "Mreže rastejo **s 7 na 14 računov**: več praznih polj, večja števila in daljše verige računov." },
          ],
        },
        {
          id: "resevanje",
          h2: "Kako rešiti matematično križanko",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začni z enim praznim poljem", text: "V računu, kjer manjka eno število, polje izračunaš takoj." },
                { title: "Uporabi zalogo", text: "Vsako število je tam enkrat. Če v polje paše samo eno število iz zaloge, ga postavi: za druga polja odpade." },
                { title: "Presečišča so ključ", text: "Število na presečišču dveh računov mora veljati v vrstici in v stolpcu." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kaj je matematična križanka?", a: "Mreža, v kateri namesto besed vrstice in stolpce tvorijo računi. Manjkajoča števila razporediš tako, da velja vsaka enačba." },
        { q: "Kako reševati matematične uganke te vrste?", a: "Začni z računi, v katerih manjka eno število, in primerjaj z zalogo: vsako število uporabiš enkrat. Presečišča dveh računov pomagajo prečrtati napačne kandidate." },
        { q: "Zakaj je tukaj 3 + 4 × 2 enako 14?", a: "Vsak račun v mreži se izračuna natanko od leve proti desni, brez prednosti: najprej 3 + 4 = 7, nato 7 × 2 = 14." },
        { q: "Je »Računski križ« brezplačen?", a: "To je igra Premium, del naročnine Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Igra asociacij (Asociacije) ─────────────────────────
  {
    key: "word-groups",
    slug: "igra-asociacij",
    name: "Asociacije",
    blurb: "Razvrsti besede s plošče v skrite skupine.",
    page: {
      title: "Igra asociacij: besede v skritih skupinah",
      description:
        "Igra asociacij v Brainuri: razvrsti besede v skrite skupine. Besede pasti se prilegajo dvema skupinama. Pravila in nasveti, kako rešiti ploščo.",
      h1: "Igra asociacij: poišči skrite kategorije",
      cluster: "igra asociacij · asociacije · besedne igre",
      lead:
        "Vsaka beseda na plošči spada v natanko eno skrito skupino, tvoja naloga pa je najti vse. Past: nekatere besede so videti, kot da spadajo v dve skupini hkrati.",
      howToPlay: [
        { title: "Preglej ploščo", text: "Vsaka beseda spada v eno skrito skupino." },
        { title: "Izberi skupino", text: "Dotakni se besed ene skupine. Skupina se zaklene, ko izbereš zadnjo besedo." },
        { title: "Zgrešeno?", text: "Napačna izbira utripne rdeče in se razveljavi." },
        { title: "Višje ravni", text: "Pozneje pridejo besede brez skupine, bližje kategorije in štoparica." },
      ],
      sections: [
        {
          id: "tezavnost",
          h2: "Igra asociacij: od kod težavnost",
          blocks: [
            { t: "p", text: "Težavnost tukaj ne raste s številom besed, temveč s **pastmi**:" },
            {
              t: "ul",
              items: [
                "**Besede z dvema pomenoma**, ki prepričljivo spadajo v dve kategoriji na isti plošči.",
                "**Bližnje kategorije**, katerih pomeni se skoraj prekrivajo.",
                "**Odvečne besede**, ki ne spadajo v nobeno skupino.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Očitna skupina je pogosto past",
              text: "Najprej išči skupino brez spornih besed, tiste vabljive pa pusti za pozneje.",
            },
            shot("Asociacije", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "primeri",
          h2: "Asociacije in pasti na primerih",
          blocks: [
            {
              t: "table",
              head: ["Beseda", "V katere skupine bi lahko spadala"],
              rows: [
                ["**MIŠKA**", "Živali ali računalniška oprema"],
                ["**PERO**", "Deli ptice ali pisala"],
                ["**KLJUČ**", "Deli vrat ali glasbeni znaki"],
                ["**LOK**", "Orožje ali deli violine"],
              ],
              note: "Primeri besed, ne del prave plošče: kažejo, kako dvojni pomen postane past.",
            },
          ],
        },
        {
          id: "resevanje",
          h2: "Kako rešiti ploščo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Poišči enopomenske besede", text: "Beseda z enim pomenom zanesljivo razkrije svojo kategorijo." },
                { title: "Išči dvojni pomen", text: "Besede, ki se prilegajo dvema temama, so pasti." },
                { title: "Štej", text: "Če se skupina zdi za eno besedo večja, ena od teh besed spada drugam." },
                { title: "Najtežje na konec", text: "Ko je ostalo na svojem mestu, se pogosto reši samo." },
              ],
            },
          ],
        },
        {
          id: "jeziki",
          h2: "Lastna igra za vsak jezik",
          blocks: [
            {
              t: "p",
              text: "Igra nima ene pravilne strategije, pomaga pa vrstni red: najprej cela plošča z očmi, nato zanesljive skupine, na koncu sporne besede. Kdor začne s klikom na prvo besedo, ki mu pade v oči, pogosto pade v past že v prvi potezi. Pomaga tudi na glas poimenovati, kaj besede povezuje: »vse so živali« ali »vse se da zakleniti«. Poimenovano kategorijo je lažje preveriti na preostalih besedah, razkrije pa tudi besedo, ki ji le navidezno pripada. Ko se zatakne, poišči najmanj očitno skupino: pogosto je najkrajša pot do cilja.",
            },
            {
              t: "p",
              text: "Zbirke besed niso prevodi. Vsak jezik ima svoje, posebej napisane besede in kategorije, ker dobre pasti delujejo samo znotraj enega jezika: besedne igre in dvojni pomeni redko preživijo prevod. Slovenska zbirka je sestavljena iz slovenskih besed z več pomeni.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kaj je igra asociacij?", a: "Igra, v kateri so besede povezane s pomenom: s kategorijo, temo ali skupno lastnostjo. Tukaj besede s plošče razvrščaš v skupine, ki jim pripadajo." },
        { q: "Zakaj beseda spada v dve skupini?", a: "Namenoma. Besede, ki kot da pripadajo dvema kategorijama, so glavni vir težavnosti. A le en razpored postavi vsako besedo v pravo skupino." },
        { q: "So »Asociacije« brezplačne?", a: "Da, v Brainuri so brezplačne in brez oglasov." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Hitro računanje ─────────────────────────
  {
    key: "quick-math",
    slug: "hitro-racunanje",
    name: "Hitro računanje",
    blurb: "Računanje na pamet na čas: od preprostega seštevanja do računov v več korakih.",
    page: {
      title: "Hitro računanje: vaja računanja na pamet za odrasle",
      description:
        "Hitro računanje za odrasle: računi na čas, od seštevanja do deljenja. Ravni in triki, kako računati na pamet hitreje.",
      h1: "Hitro računanje: vaja za računanje na pamet",
      cluster: "hitro računanje · računanje na pamet · matematične igre",
      lead:
        "Dobiš račun, nekaj ponujenih odgovorov in štoparico. Izberi pravilnega čim hitreje: hitrost prinese dodatne točke. Računanje na pamet tako vadiš v kratkih krogih.",
      howToPlay: [
        { title: "Preberi", text: "Račun se pojavi na vrhu zaslona." },
        { title: "Izberi odgovor", text: "Dotakni se pravilnega med ponujenimi odgovori." },
        { title: "Ne oklevaj", text: "Hitrost prinese dodatne točke za vsak pravilen odgovor." },
        { title: "Rezultat", text: "Na koncu kroga vidiš natančnost in točke." },
      ],
      sections: [
        {
          id: "ravni",
          h2: "Kako rastejo ravni",
          blocks: [
            {
              t: "table",
              head: ["Raven", "Operacije", "Ponujeni odgovori"],
              rows: [
                ["1–10", "Seštevanje, majhna števila", "3–4"],
                ["11–30", "+ odštevanje", "z ravnjo jih je več"],
                ["31–40", "+ množenje", "z ravnjo jih je več"],
                ["41+", "+ deljenje; na vrhu števila do 200", "do 6"],
              ],
            },
            {
              t: "p",
              text: "S šestimi odgovori ocena ni več dovolj. Raven sledi tvojim rezultatom, zato te vaja drži tam, kjer se moraš osredotočiti, a lahko še vedno zmagaš.",
            },
            shot("Hitro računanje", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "triki",
          h2: "Računanje na pamet: triki",
          blocks: [
            {
              t: "table",
              head: ["Trik", "Primer"],
              rows: [
                ["**Zaokroži in popravi**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Razstavi število**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Najprej oceni**", "Pri izbiri odgovora groba ocena pogosto takoj izloči večino ponujenih"],
                ["**Nauči se opornih točk**", "Kvadrati do 15 in večkratniki 25 in 12 iz mnogih računov naredijo takojšnjo stvar"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Najprej natančnost, nato hitrost. Hiter napačen odgovor stane več kot pravilen in malo počasnejši.",
            },
          ],
        },
        {
          id: "zakaj",
          h2: "Zakaj vaditi računanje v glavi v odrasli dobi",
          blocks: [
            {
              t: "p",
              text: "Računati v glavi je veščina kot vsaka druga: kratka redna vaja jo naredi hitrejšo in lažjo. Prav pride, ko deliš račun v restavraciji, primerjaš cene ali preverjaš številko v službi. Matematične igre na spletu so le udoben način, da pri vaji vztrajaš.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Vajo vzemi kot urjenje koristne veščine, ne kot »ojačevalnik možganov«: raziskave treninga možganov najjasnejši napredek najdejo prav pri vadeni nalogi. Šolske naloge so posebna kategorija; ta igra je za odrasle.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Kako hitri so tvoji refleksi?",
              text: "Preizkusi brezplačen test reakcijskega časa: klikni, ko polje pozeleni.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Katera vaja računanja na pamet je primerna za odrasle?", a: "Tista, ki se prilagaja tvoji ravni in doda malo časovnega pritiska. »Hitro računanje« v Brainuri naredi oboje, »Računski križ« pa doda uganko, v kateri mora vsako število veljati v dveh računih." },
        { q: "Katere operacije so vključene?", a: "Najprej seštevanje, nato odštevanje (od ravni 11), množenje (od 31) in deljenje (od 41)." },
        { q: "Kako se naučiti hitro računati v glavi?", a: "Kratka dnevna vaja in nekaj trikov: zaokroži in popravi, razstavi števila in poznaj oporne točke, kot so kvadrati do 15. Najprej ciljaj na natančnost, hitrost pride pozneje." },
        { q: "Je »Hitro računanje« brezplačno?", a: "Da, to je ena od brezplačnih iger v Brainuri, brez oglasov." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
