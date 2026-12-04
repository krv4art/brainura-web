// Hrvatske stranice igara (04.12.2026, isti skup kao EN/SK). Jezgre — docs/growth/seo/pages/games/<key>.hr.md.
// Mehanika kao na engleskim stranicama (provjereno u kodu aplikacije). Imena igara kao u aplikaciji
// (lib/models/brain_training/exercise_names/hr.dart). Persiranje, bez rodnih oblika o korisniku.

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
  // Ime igre često je glavni ključ: ne ponavljati ga u alt/opisu, na kratkim stranicama to bi bio spam.
  alt: "Snimka zaslona igre u aplikaciji Brainura",
  caption: "Ovako igra izgleda u aplikaciji Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять хорватский интерфейс (capture_web.py --lang hr).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium igra",
  text: "Premium igre dio su pretplate Premium.",
};

/** Hrvatske adrese testova (testa brzine čitanja na hrvatskom nema). */
export const T = {
  memory: "/kognitivni-testovi/test-pamcenja",
  reaction: "/kognitivni-testovi/test-reakcije",
  schulte: "/kognitivni-testovi/schulteova-tablica",
  stroop: "/kognitivni-testovi/stroopov-test",
};

export const HR_GAMES: LocalizedGame[] = [
  // ───────────────────────── Igra pamćenja (Parovi karata) ─────────────────────────
  {
    key: "card-match",
    slug: "igra-pamcenja",
    name: "Parovi karata",
    blurb: "Okrećite karte i pronađite sve iste parove.",
    page: {
      title: "Igra pamćenja online besplatno: parovi karata za odrasle",
      description:
        "Igra pamćenja online za odrasle: zapamtite karte, okrećite po dvije i pronađite sve parove. Ploče od 4×4 do 8×8 i savjeti kako zapamtiti više.",
      h1: "Igra pamćenja online: parovi karata za odrasle",
      cluster: "igra pamćenja · igre pamćenja · igra parova",
      lead:
        "Poznata igra parova, samo za odrasle: nekoliko sekundi vidite otkrivene karte, zatim okrećete po dvije i tražite sve parove s što manje grešaka. Na ovoj stranici igra pamćenja pokreće se odmah.",
      howToPlay: [
        { title: "Zapamtite", text: "Na početku runde sve su karte kratko otkrivene. Zapamtite ih što više." },
        { title: "Okrenite dvije", text: "Karte se pokriju. Dodirom okrenete dvije." },
        { title: "Par ili trag", text: "Ako su iste, ostaju otkrivene. Ako nisu, opet se okrenu, ali znate dva mjesta više." },
        { title: "Očistite stol", text: "Pronađite sve parove s što manje grešaka: manje promašaja, bolji rezultat." },
      ],
      sections: [
        {
          id: "razine",
          h2: "Kako rastu razine",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "para: od ploče 4×4 do 8×8" },
                { value: "3 s → 1 s", label: "za pamćenje prije nego što se karte pokriju" },
                { value: "Besplatno", label: "u aplikaciji, bez reklama" },
              ],
            },
            {
              t: "table",
              head: ["Ploča", "Parovi", "Što vam treba"],
              rows: [
                ["**4×4**, razina 1", "8", "Karte se lako pamte."],
                ["Srednje ploče", "postupno ih je više", "Zapamtiti nekoliko karata sigurno, a ne sve maglovito."],
                ["**8×8**, visoke razine", "32", "Metoda: gledati red po red i zadržati svaku viđenu kartu."],
              ],
            },
            {
              t: "p",
              text: "Razina prati vaš rezultat: kad ide dobro, raste; u lošijem danu malo padne. Na velikim pločama ne okrećite nasumičnu kartu kad već znate siguran par.",
            },
            shot("Parovi karata", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "savjeti",
          h2: "Igre pamćenja: kako zapamtiti više karata",
          blocks: [
            {
              t: "ul",
              items: [
                "**Malo, ali sigurno.** Tijekom pregleda zapamtite jedan red ili jedan kut. Tko želi obuhvatiti cijelu ploču, obično ništa ne zapamti sigurno.",
                "**Imenujte što vidite.** „Mačka, gore lijevo“ izgovoreno u sebi pamti se bolje od same slike.",
                "**Najprije rubovi.** Kutovi i rubovi pamte se lakše od polja u sredini velike ploče.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trik „besplatan par“",
              text: "Ne znate nijedan par? Najprije okrenite **novu kartu**, koja još nije bila otkrivena. Ako se podudara s kartom koju pamtite, par je vaš.",
            },
          ],
        },
        {
          id: "sto-vjezba",
          h2: "Igra parova: što vježba",
          blocks: [
            {
              t: "p",
              text: "Ova se igra oslanja na **vizualno radno pamćenje**, kratkoročnu pohranu onoga kako je nešto izgledalo i gdje je ležalo. Svaki promašaj dodaje kartu i mjesto koje morate zadržati dok ne pronađete par.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Ova igra poboljšava pamćenje u svakodnevnom životu.",
                  fact: "Vježba pouzdano poboljša rezultat u igri; dokaza da se to prenosi na svakodnevno pamćenje gotovo nema.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Koliki je vaš raspon pamćenja?",
              text: "Isprobajte besplatan test pamćenja online: znamenke redom i unatrag ili niz u tablici.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Kako se igra igra parova?", a: "Sve karte leže licem prema dolje. U svakom potezu okrenete dvije: ako su iste, par uzimate; ako nisu, vraćate ih i pamtite gdje su ležale. Igra završava kad su pronađeni svi parovi." },
        { q: "Postoje li igre pamćenja za odrasle i starije?", a: "Da: ovo je jednostavan i zabavan način da isprobate vizualno kratkoročno pamćenje, a velike ploče namuče i iskusne igrače. Očekujte napredak u igri; obećanja o boljem pamćenju u svakodnevici istraživanja ne potvrđuju." },
        { q: "Koliko karata ima igra?", a: "U Brainuri igra počinje sa 16 karata (8 parova), a na najvišim razinama ima ih 64 (32 para)." },
        { q: "Je li igra besplatna?", a: "Da. „Parovi karata“ jedna je od 13 besplatnih igara u Brainuri, bez reklama. Na ovoj stranici možete je odmah igrati i online." },
        { q: "Koja je najbolja strategija?", a: "Tijekom pregleda dobro zapamtite nekoliko mjesta, prije pogađanja okrećite nove karte, a poznati par uzmite odmah. Na velikim pločama metoda pobjeđuje slučaj." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Igra 2048 (Spajanje brojeva) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "igra-2048",
    name: "Spajanje brojeva",
    blurb: "Pomičite pločice, spajajte iste brojeve i stignite što više.",
    page: {
      title: "Igra 2048 online: pravila, strategija i savjeti",
      description:
        "Igra 2048 online: kako radi, kako se pločice spajaju i strategija kuta s kojom pobjeđujete. „Spajanje brojeva“ bez štoperice i bez reklama.",
      h1: "Igra 2048: pravila, strategija, rekord",
      cluster: "igra 2048 · 2048 online · 2048 strategija",
      lead:
        "U igri 2048 pomičete sve pločice odjednom, isti se brojevi spajaju u svoj zbroj, a cilj je što veća pločica prije nego što se ploča napuni. Glavna je strategija jednostavna: najveću pločicu držite u kutu.",
      howToPlay: [
        { title: "Pomičite", text: "Strelicama pomičete sve pločice odjednom u jednom smjeru." },
        { title: "Spajajte", text: "Dvije iste pločice koje se sudare postaju jedna dvostruke vrijednosti: 2 + 2 = 4, 4 + 4 = 8 i tako dalje." },
        { title: "Nova pločica", text: "Nakon svakog poteza na slobodnom polju pojavi se mala nova pločica." },
        { title: "Sve više", text: "Igra završava kad nijedan potez ne mijenja ploču. Rezultat je vaša najveća pločica." },
      ],
      sections: [
        {
          id: "bodovi",
          h2: "2048 u Brainuri: bodovi i zvjezdice",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "pločica za ★" },
                { value: "512", label: "pločica za ★★" },
                { value: "1024", label: "pločica za ★★★" },
              ],
            },
            {
              t: "p",
              text: "U Brainuri ova igra nema razine: svaka je partija ista zagonetka, a težina je u samoj ploči. **Nema štoperice ni ograničenja poteza**, pa je „Spajanje brojeva“ mirna igra Brainure. Nagrađuje one koji misle nekoliko poteza unaprijed, a ne brze reflekse.",
            },
            shot("Spajanje brojeva", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategija",
          h2: "Strategija u igri 2048: kako pobijediti",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Odaberite kut", text: "U njemu držite najveću pločicu. Gotovo se svaka dobra partija gradi oko kuta, s velikim brojevima uz jedan rub." },
                { title: "Igrajte s dva-tri smjera", text: "Ponekad iz kuta morate izaći: tada mjesto velike pločice može zauzeti mala." },
                { title: "Držite rub punim", text: "Kad je red velikih pločica uvijek pun, bočni potezi ne kvare poredak." },
                { title: "Male pločice spajajte rano", text: "Razbacane dvojke i četvorke brzo napune ploču i završe igru." },
              ],
            },
            {
              t: "compare",
              good: { title: "Radite", items: ["Graditi silazni niz uz rub", "Prije svakog poteza misliti korak unaprijed", "Male pločice pospremati rano"] },
              bad: { title: "Izbjegavajte", items: ["Pomicati u sva četiri smjera", "Izvlačiti veliku pločicu iz kuta", "Pustiti da se male pločice gomilaju"] },
            },
          ],
        },
        {
          id: "primjer",
          h2: "Kako se pločice spajaju: primjer poteza",
          blocks: [
            {
              t: "table",
              head: ["Potez", "Red na ploči", "Što se događa"],
              rows: [
                ["Početak", "2 · 2 · 4 · 8", "Četiri pločice u redu"],
                ["Lijevo", "4 · 4 · 8 · —", "Dvije dvojke postaju četvorka, ostale se pomaknu"],
                ["Opet lijevo", "8 · 8 · — · —", "Dvije četvorke postaju osmica"],
                ["Opet lijevo", "16 · — · — · —", "Dvije osmice postaju šesnaestica"],
              ],
              note: "U jednom se potezu pločica spoji najviše jednom, zato ovaj lanac traje tri poteza.",
            },
          ],
        },
        {
          id: "povijest",
          h2: "Odakle dolazi igra 2048",
          blocks: [
            {
              t: "p",
              text: "Igre sa spajanjem pločica postale su golemo popularne 2014. nakon web-igre otvorenog koda s pločicom 2048 kao ciljem, nadahnute starijim igrama za mobitele. Pravila naučite za nekoliko sekundi, a planiranje je iznenađujuće duboko.",
            },
          ],
        },
      ],
      faq: [
        { q: "Je li „Spajanje brojeva“ isto što i 2048?", a: "Pravila su ista: pomicati, spajati iste brojeve i ne dopustiti da se ploča napuni. U Brainuri dobivate zvjezdice i za pločice 256, 512 i 1024, a ne samo za 2048." },
        { q: "Ima li štoperice?", a: "Nema. Nema štoperice ni ograničenja poteza: o svakom potezu možete mirno razmisliti." },
        { q: "Kako pobijediti u 2048 i koja je najbolja strategija?", a: "Držite najveću pločicu u kutu, uz taj rub gradite silazni niz i izbjegavajte poteze koji veliku pločicu izvlače iz kuta." },
        { q: "Što igra 2048 vježba?", a: "Planiranje nekoliko poteza unaprijed i pregled nad pločom. Kao kod svake zagonetke, korist ostaje uglavnom u samoj igri: podataka o koristi za svakodnevne vještine gotovo nema." },
        { q: "Je li igra besplatna?", a: "Da, „Spajanje brojeva“ u Brainuri je besplatno i bez reklama. A na ovoj stranici 2048 online igrate odmah." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrami ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrami",
    name: "Anagrami",
    blurb: "Složite riječ od izmiješanih slova prije nego što istekne vrijeme.",
    page: {
      title: "Anagrami online: igra slaganja riječi od slova",
      description:
        "Anagrami za odrasle: slažite riječi od izmiješanih slova dok vrijeme teče. Što je anagram, razine i trikovi kako ih rješavati brže.",
      h1: "Anagrami: riječ od izmiješanih slova",
      cluster: "anagrami · slaganje riječi od slova · igre riječima",
      lead:
        "Ovi anagrami rade jednostavno: dobijete šaku izmiješanih slova i tražite riječ koja se u njima krije prije nego što istekne vrijeme. Jedna je igra kratka, ali teško je stati.",
      howToPlay: [
        { title: "Gledajte", text: "Pregledajte izmiješana slova i pronađite riječ koju tvore." },
        { title: "Pišite", text: "Upišite odgovor i potvrdite." },
        { title: "Pomoć", text: "Na prvih 50 razina možete zatražiti nagovještaj." },
        { title: "Brzo", text: "Svaka riječ ima svoju štopericu. Riješite ih što više." },
      ],
      sections: [
        {
          id: "razine",
          h2: "Anagrami: kako postupno postaju teži",
          blocks: [
            {
              t: "table",
              head: ["Razina", "Riječi", "Što se mijenja"],
              rows: [
                ["1–10", "Jednostavne, česte", "Otprilike minuta po riječi"],
                ["11–30", "Srednje teške", "Manje vremena"],
                ["31–40", "Teške", "Još manje vremena"],
                ["41–50", "Teške", "**Suvišna slova** koja ne pripadaju riječi"],
                ["51+", "Teške", "Suvišna slova, **bez nagovještaja**, na vrhu manje od 20 sekundi"],
              ],
            },
            {
              t: "p",
              text: "Od razine 41 ne trebate sva vidljiva slova, a od 51 pomoći više nema. Zajedno od opuštene igre riječima rade pravu provjeru rječnika pod vremenskim pritiskom.",
            },
            shot("Anagrami", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "brze",
          h2: "Slaganje riječi od slova: kako brže",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tražite nastavke", text: "Hrvatski je pun nastavaka i sufiksa: -ica, -ak, -nik, -ost, -ina. Odvojite ih i ostane kratka osnova." },
                { title: "Tražite prefikse", text: "Pre-, pri-, iz-, za-, raz-, po-: kad pronađete prefiks, ostatak riječi rješava se puno lakše." },
                { title: "Tražite skupine slova", text: "Skupine poput lj, nj, st, kr ili pr često idu zajedno. Probajte ih na početku ili na kraju riječi." },
                { title: "Naglas", text: "Slova izgovorena novim redom otkriju riječ brže nego napeto zurenje." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Riješen primjer",
              text: "**ICLISA** → odvojite nastavak -ICA → ostanu L, S, I → probajte LIS- → **LISICA**.",
            },
          ],
        },
        {
          id: "zasto",
          h2: "Zašto igre riječima zabavljaju mozak",
          blocks: [
            {
              t: "p",
              text: "Riješiti anagram, dakle izmiješati slova i složiti od njih riječ, tjera vas da riječ u pamćenju tražite neobičnim putem: ne od značenja prema riječi, nego od šake slova prema riječi koja je u njima. Upravo zbog te potrage trenutak otkrića toliko je zadovoljavajući.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Redovito igranje ubrzava pronalaženje skupina slova i riječi. Dobra navika, a ne terapija: prema istraživanjima logičkih igara napredak ostaje uglavnom u uvježbanom zadatku.",
            },
          ],
        },
      ],
      faq: [
        { q: "Što je anagram?", a: "Riječ ili rečenica koja nastaje premetanjem slova druge riječi, pri čemu svako slovo koristite jednom. „Lipa“ i „pila“ ili „sol“ i „los“ međusobno su anagrami." },
        { q: "Postoji li vremensko ograničenje?", a: "Da. Svaka riječ ima svoju štopericu: otprilike minutu na lakim razinama i manje od 20 sekundi na najvišima." },
        { q: "Je li ovo rješavač anagrama?", a: "Nije, ovo je igra: riječ slažete sami. Rješavači koji od slova izrađuju riječi drugi su alat." },
        { q: "Kako odmah igrati anagrame?", a: "Izravno na ovoj stranici: inačica od 60 sekundi u kojoj složite što više riječi." },
        { q: "Jesu li anagrami besplatni?", a: "Da, „Anagrami“ su jedna od besplatnih igara u Brainuri, bez reklama." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "kako-rijesiti-sudoku",
    name: "Sudoku",
    blurb: "Klasični 9×9, dijagonalni i parni-neparni sudoku, bez reklama.",
    page: {
      title: "Kako riješiti sudoku: pravila i 3 tehnike",
      description:
        "Kako riješiti sudoku: pravila, tri najkorisnije tehnike i razine za početnike i napredne. Sudoku bez reklama u Brainuri: klasični, dijagonalni i parni-neparni.",
      h1: "Kako riješiti sudoku: pravila i tri tehnike",
      cluster: "kako riješiti sudoku · sudoku za početnike · sudoku online",
      lead:
        "Pravila su jednostavna: svaki redak, svaki stupac i svaki kvadrat 3×3 popunite znamenkama od 1 do 9 bez ponavljanja. Kako riješiti sudoku brže? Počnite poljima u koja stane samo jedna znamenka, zatim tražite znamenke koje u svom kvadratu imaju samo jedno mjesto: tako ćete riješiti većinu zadataka.",
      howToPlay: [
        { title: "Popunite mrežu", text: "U svakom retku, stupcu i kvadratu 3×3 nalaze se znamenke od 1 do 9." },
        { title: "Bez ponavljanja", text: "Znamenka se ne smije pojaviti dvaput u retku, stupcu ni kvadratu." },
        { title: "Kako vam odgovara", text: "Najprije polje pa znamenka, ili najprije znamenka pa polja. Ploča sa znamenkama nalazi se odmah ispod mreže." },
        { title: "Bilješke i natrag", text: "Zapisujte kandidate i vratite svaki potez. Pogrešna znamenka nestaje s mreže." },
      ],
      sections: [
        {
          id: "tehnike",
          h2: "Kako riješiti sudoku: tri tehnike koje se isplate",
          blocks: [
            {
              t: "table",
              head: ["Tehnika", "Kako radi"],
              rows: [
                ["**Skriveni singl**", "Gledajte uvijek jednu znamenku. Ako 7 u kvadratu stane samo u jedno polje, ondje i pripada, čak i ako polje ima druge kandidate."],
                ["**Goli singl**", "Ako je u polju ostala samo jedna moguća znamenka, upišite je."],
                ["**Par**", "Dva polja u retku u koja stanu samo iste dvije znamenke: te znamenke brišete iz ostalih polja retka."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Savjeti za inačice",
              text: "U dijagonalnom sudokuu dijagonale su dvije dodatne „skupine“: provjeravajte ih jednako. U parnom-neparnom sudokuu oznaka „parno“ ili „neparno“ prepolovi kandidate polja još prije početka.",
            },
          ],
        },
        {
          id: "pocetnici",
          h2: "Sudoku za početnike i napredne: razine",
          blocks: [
            {
              t: "table",
              head: ["Razina", "Zagonetka", "Što se mijenja"],
              rows: [
                ["1–10", "Klasični", "46 zadanih znamenki, bez štoperice: dovoljno je pažljivo gledati"],
                ["11–30", "Klasični", "Manje zadanih znamenki, dolazi vremensko ograničenje"],
                ["31–50", "**Dijagonalni sudoku**", "I obje glavne dijagonale sadrže znamenke od 1 do 9"],
                ["od 51", "**Parni-neparni sudoku**", "Svako prazno polje označeno je kao parno ili neparno"],
                ["Najviše", "Miješani", "Izmjena načina, jedva nešto više od dvadeset zadanih znamenki"],
              ],
            },
            {
              t: "p",
              text: "Za početnike vrijedi jedno pravilo: ne pogađajte. Svaka upisana znamenka mora proizlaziti iz pravila, a kad zapnete, bilješke kandidata pokažu gdje je sljedeći siguran korak. Prve razine namjerno su bez štoperice, da tehnike uvježbate na miru. Kad vam skriveni i goli singlovi postanu rutina, prijeđite na parove: s njima se otvaraju i teži zadaci, a mreža se puni bez jednog jedinog nagađanja.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklama, baš nijedne" },
                { value: "1", label: "rješenje po zadatku, nalazite ga logikom" },
                { value: "Besplatno", label: "jedna od 13 besplatnih igara" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "zasto",
          h2: "Što sudoku donosi svaki dan",
          blocks: [
            {
              t: "p",
              text: "Sudoku ne traži računanje, samo logiku: svaka upisana znamenka mala je dedukcija. Miran i zaokupljajući način da se na nekoliko minuta usredotočite. Kao kod svake zagonetke, korist je uglavnom u samom sudokuu; da se prenosi na druge vještine, nije dokazano. A ako tražite aplikaciju za sudoku online bez reklama i s bilješkama, Brainura je nudi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Koja su pravila sudokua?", a: "Mreža 9×9 podijeljena je na devet kvadrata 3×3. U svakom retku, stupcu i kvadratu svaka znamenka od 1 do 9 mora biti točno jednom." },
        { q: "Kako brzo riješiti sudoku?", a: "Najprije popunite sva polja s jednim kandidatom, zatim znamenku po znamenku tražite skrivene singlove. Bilješke vas oslobađaju pamćenja kandidata, a gumb natrag strah od grešaka." },
        { q: "Kako početi sa sudokuom za početnike?", a: "Odaberite lak zadatak s mnogo zadanih znamenki, idite znamenku po znamenku i ne pogađajte. Prve razine u Brainuri nemaju štopericu, pa tehnike učite bez žurbe." },
        { q: "Postoji li aplikacija za sudoku bez reklama?", a: "Brainura nema reklame. Sudoku je besplatan kao i još 12 igara; Premium otključava ostatak od 26 igara." },
        { q: "Što je dijagonalni sudoku?", a: "Inačica u kojoj osim redaka, stupaca i kvadrata svaku znamenku od 1 do 9 točno jednom sadrže i obje glavne dijagonale." },
        { q: "Ima li svaki sudoku jedno rješenje?", a: "Da, svaki zadatak ima točno jedno rješenje i nalazite ga logikom." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematička križaljka (Brojčana križaljka) ─────────────────────────
  {
    key: "math-cross",
    slug: "matematicka-krizaljka",
    name: "Brojčana križaljka",
    blurb: "Rasporedite brojeve tako da vrijede svi zadaci u recima i stupcima.",
    page: {
      title: "Matematička križaljka: pravila i savjeti za rješavanje",
      description:
        "Matematička križaljka za odrasle: brojeve iz spremnika rasporedite tako da vrijede svi zadaci. Pravila, redoslijed operacija, savjeti i razine.",
      h1: "Matematička križaljka: pravila i savjeti",
      cluster: "matematička križaljka · matematičke zagonetke · zagonetke s brojevima",
      lead:
        "Matematička križaljka je zagonetka u obliku križaljke: svaki redak i svaki stupac je zadatak, a brojeve iz spremnika trebate rasporediti u prazna polja tako da vrijede sve jednakosti. Svaki broj iz spremnika koristite točno jednom.",
      howToPlay: [
        { title: "Pregledajte mrežu", text: "Svaki redak i svaki stupac je zadatak." },
        { title: "Postavite broj", text: "Dodirnite broj u spremniku, zatim prazno polje." },
        { title: "Svaki broj jednom", text: "Dodirom postavljenog broja vraćate ga. Pogrešan broj vraća se u spremnik." },
        { title: "Slijeva nadesno", text: "Zadaci se čitaju slijeva nadesno i odozgo prema dolje, bez prednosti množenja." },
      ],
      sections: [
        {
          id: "primjer",
          h2: "Primjer riješen korak po korak",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Redak: □ + 4 = 9", text: "Nedostaje samo jedan broj i vidi se odmah: 9 − 4 = **5**." },
                { title: "Stupac: 5 × □ = 15", text: "Na sjecištu je već petica, u prazno polje ide **3**." },
                { title: "Provjerite spremnik", text: "Ako je u spremniku samo jedna trojka, polje je gotovo i nastavljate s drugim brojevima." },
              ],
            },
            { t: "p", text: "Slične zagonetke poznajete iz časopisa. Na webu ovu križaljku ne možete igrati: igra je u aplikaciji Brainura, a ovdje su pravila i savjeti za rješavanje." },
          ],
        },
        {
          id: "sto-vjezba",
          h2: "Matematičke zagonetke za odrasle: što vježbaju",
          blocks: [
            {
              t: "p",
              text: "Malo računanja, puno slaganja: svaki broj mora vrijediti u dva zadatka odjednom, u retku i u stupcu. Stalno izmjenjujete računanje i provjeru i pamtite koji su brojevi iz spremnika već potrošeni. Za razliku od matematičkih igara za djecu, ovdje je riječ o logici za odrasle.",
            },
            {
              t: "compare",
              good: { title: "Što je zarazno", items: ["Ne samo računati, nego odabrati pravi broj", "Sjecišta zadataka su tragovi", "Greške se vide odmah: broj se vraća"] },
              bad: { title: "Što ne očekivati", items: ["Pismeno računanje kao u školi", "Pogađanje ne pomaže: spremnik je ograničen", "Lake pobjede na visokim razinama"] },
            },
          ],
        },
        {
          id: "redoslijed",
          h2: "Pravilo koje iznenadi",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Bez prednosti operacija",
              text: "Svaki zadatak računate točno redom kako je napisan: **3 + 4 × 2 = 14**, jer je 3 + 4 = 7, a zatim 7 × 2 = 14.",
            },
            shot("Brojčana križaljka", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "razine",
          h2: "Kako rastu razine",
          blocks: [
            {
              t: "table",
              head: ["Razina", "Operacije"],
              rows: [
                ["1–4", "Zbrajanje"],
                ["5–12", "+ oduzimanje"],
                ["13–24", "+ množenje"],
                ["od 25", "+ dijeljenje"],
              ],
            },
            { t: "p", text: "Mreže rastu **sa 7 na 14 zadataka**: više praznih polja, veći brojevi i dulji lanci računa." },
          ],
        },
        {
          id: "rjesavanje",
          h2: "Kako riješiti matematičku križaljku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Počnite jednim praznim poljem", text: "U zadatku u kojem nedostaje jedan broj polje odmah izračunate." },
                { title: "Koristite spremnik", text: "Svaki je broj ondje jednom. Ako u polje pristaje samo jedan broj iz spremnika, postavite ga: za ostale otpada." },
                { title: "Sjecišta su ključ", text: "Broj na sjecištu dvaju zadataka mora vrijediti i u retku i u stupcu." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Što je matematička križaljka?", a: "Mreža u kojoj umjesto riječi retke i stupce čine zadaci. Brojeve koji nedostaju rasporedite tako da vrijedi svaka jednakost." },
        { q: "Kako rješavati matematičke zagonetke ove vrste?", a: "Počnite zadacima u kojima nedostaje jedan broj i uspoređujte sa spremnikom: svaki broj koristite jednom. Sjecišta dvaju zadataka pomažu prekrižiti pogrešne kandidate." },
        { q: "Zašto je ovdje 3 + 4 × 2 jednako 14?", a: "Svaki se zadatak u mreži računa točno slijeva nadesno, bez prednosti: najprije 3 + 4 = 7, zatim 7 × 2 = 14." },
        { q: "Je li „Brojčana križaljka“ besplatna?", a: "To je Premium igra, dio pretplate Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Igra asocijacija (Asocijacije) ─────────────────────────
  {
    key: "word-groups",
    slug: "igra-asocijacija",
    name: "Asocijacije",
    blurb: "Razvrstajte riječi s ploče u skrivene skupine.",
    page: {
      title: "Igra asocijacija: riječi u skrivenim skupinama",
      description:
        "Igra asocijacija u Brainuri: razvrstajte riječi u skrivene skupine. Riječi-zamke pristaju u dvije skupine. Pravila i savjeti kako riješiti ploču.",
      h1: "Igra asocijacija: pronađite skrivene kategorije",
      cluster: "igra asocijacija · asocijacije riječi · igre riječima",
      lead:
        "Svaka riječ na ploči pripada točno jednoj skrivenoj skupini, a vaš je zadatak pronaći ih sve. Kvaka: neke riječi izgledaju kao da pristaju u dvije skupine odjednom.",
      howToPlay: [
        { title: "Pregledajte ploču", text: "Svaka riječ pripada jednoj skrivenoj skupini." },
        { title: "Odaberite skupinu", text: "Dodirnite riječi jedne skupine. Skupina se zaključa kad odaberete posljednju riječ." },
        { title: "Promašaj?", text: "Pogrešan odabir zatreperi crveno i poništi se." },
        { title: "Više razine", text: "Kasnije dolaze riječi bez skupine, bliže kategorije i štoperica." },
      ],
      sections: [
        {
          id: "tezina",
          h2: "Igra asocijacija: odakle dolazi težina",
          blocks: [
            { t: "p", text: "Težina ovdje ne raste s brojem riječi, nego sa **zamkama**:" },
            {
              t: "ul",
              items: [
                "**Riječi s dva značenja** koje uvjerljivo pristaju u dvije kategorije na istoj ploči.",
                "**Bliske kategorije** čija se značenja gotovo preklapaju.",
                "**Suvišne riječi** koje ne pripadaju nijednoj skupini.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Očita skupina često je zamka",
              text: "Najprije tražite skupinu bez spornih riječi, a one primamljive ostavite za kasnije.",
            },
            shot("Asocijacije", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "primjeri",
          h2: "Asocijacije riječi i zamke na primjerima",
          blocks: [
            {
              t: "table",
              head: ["Riječ", "U koje bi skupine mogla pristajati"],
              rows: [
                ["**LUK**", "Povrće ili oružje"],
                ["**MIŠ**", "Životinje ili računalna oprema"],
                ["**PERO**", "Dijelovi ptice ili pribor za pisanje"],
                ["**KLJUČ**", "Dijelovi vrata ili glazbeni znakovi"],
              ],
              note: "Primjeri riječi, a ne dio prave ploče: pokazuju kako dvostruko značenje postaje zamka.",
            },
          ],
        },
        {
          id: "rjesavanje",
          h2: "Kako riješiti ploču",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pronađite jednoznačne riječi", text: "Riječ s jednim značenjem sigurno otkriva svoju kategoriju." },
                { title: "Tražite dvostruko značenje", text: "Riječi koje pristaju uz dvije teme su zamke." },
                { title: "Brojite", text: "Ako se skupina čini za riječ većom, jedna od tih riječi pripada drugdje." },
                { title: "Najteže na kraj", text: "Kad je ostatak na mjestu, često se riješi samo." },
              ],
            },
          ],
        },
        {
          id: "jezici",
          h2: "Vlastita igra za svaki jezik",
          blocks: [
            {
              t: "p",
              text: "Igra nema jednu ispravnu strategiju, ali pomaže redoslijed: najprije cijela ploča očima, zatim sigurne skupine, na kraju sporne riječi. Tko krene klikom na prvu riječ koja mu upadne u oko, često upadne u zamku već u prvom potezu. Pomaže i naglas imenovati što riječi povezuje: „sve su to životinje“ ili „sve se može zaključati“. Imenovanu kategoriju lakše je provjeriti na preostalim riječima, a ona otkrije i riječ koja joj samo prividno pripada. Kad zapnete, potražite najmanje očitu skupinu: ona je često najkraći put do cilja.",
            },
            {
              t: "p",
              text: "Banke riječi nisu prijevodi. Svaki jezik ima svoje, posebno napisane riječi i kategorije, jer dobre zamke djeluju samo unutar jednog jezika: igre riječima i dvostruka značenja rijetko prežive prijevod. Hrvatska je banka sastavljena od hrvatskih riječi s više značenja.",
            },
          ],
        },
      ],
      faq: [
        { q: "Što je igra asocijacija?", a: "Igra u kojoj su riječi povezane značenjem: kategorijom, temom ili zajedničkim svojstvom. Ovdje riječi s ploče razvrstavate u skupine kojima pripadaju." },
        { q: "Zašto riječ pristaje u dvije skupine?", a: "Namjerno. Riječi koje kao da pripadaju dvjema kategorijama glavni su izvor težine. Ali samo jedan raspored stavlja svaku riječ u pravu skupinu." },
        { q: "Jesu li „Asocijacije“ besplatne?", a: "Da, u Brainuri su besplatne i bez reklama." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Računanje napamet (Brzo računanje) ─────────────────────────
  {
    key: "quick-math",
    slug: "racunanje-napamet",
    name: "Brzo računanje",
    blurb: "Računanje napamet na vrijeme: od jednostavnog zbrajanja do zadataka u više koraka.",
    page: {
      title: "Računanje napamet: vježba na vrijeme za odrasle",
      description:
        "Računanje napamet za odrasle: zadaci na vrijeme, od zbrajanja do dijeljenja. Razine i trikovi kako računati u glavi brže.",
      h1: "Računanje napamet: vježba „Brzo računanje“",
      cluster: "računanje napamet · brzo računanje · matematičke igre online",
      lead:
        "U „Brzom računanju“ dobijete zadatak, nekoliko ponuđenih odgovora i štopericu. Odaberite točan što brže: brzina donosi dodatne bodove. Tako vježbate računanje napamet u kratkim rundama.",
      howToPlay: [
        { title: "Pročitajte", text: "Zadatak se pojavi na vrhu zaslona." },
        { title: "Odaberite odgovor", text: "Dodirnite točan među ponuđenim odgovorima." },
        { title: "Ne oklijevajte", text: "Brzina donosi dodatne bodove za svaki točan odgovor." },
        { title: "Rezultat", text: "Na kraju runde vidite točnost i bodove." },
      ],
      sections: [
        {
          id: "razine",
          h2: "Kako rastu razine",
          blocks: [
            {
              t: "table",
              head: ["Razina", "Operacije", "Ponuđeni odgovori"],
              rows: [
                ["1–10", "Zbrajanje, mali brojevi", "3–4"],
                ["11–30", "+ oduzimanje", "s razinom ih je više"],
                ["31–40", "+ množenje", "s razinom ih je više"],
                ["41+", "+ dijeljenje; na vrhu brojevi do 200", "do 6"],
              ],
            },
            {
              t: "p",
              text: "Sa šest odgovora procjena više nije dovoljna. Razina prati vaše rezultate, pa vas vježba drži ondje gdje se morate usredotočiti, ali još uvijek možete pobijediti.",
            },
            shot("Brzo računanje", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trikovi",
          h2: "Računanje napamet: trikovi",
          blocks: [
            {
              t: "table",
              head: ["Trik", "Primjer"],
              rows: [
                ["**Zaokružiti i ispraviti**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Rastaviti broj**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Najprije procijeniti**", "Kod izbora odgovora gruba procjena često odmah isključi većinu ponuđenih"],
                ["**Naučiti oslonce**", "Kvadrati do 15 i višekratnici od 25 i 12 od mnogih zadataka rade trenutačnu stvar"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Najprije točnost, zatim brzina. Brz pogrešan odgovor košta više od točnog i malo sporijeg.",
            },
          ],
        },
        {
          id: "zasto",
          h2: "Zašto vježbati računanje u glavi u odrasloj dobi",
          blocks: [
            {
              t: "p",
              text: "Računati u glavi vještina je kao i svaka druga: kratka redovita vježba čini je bržom i lakšom. Dobro dođe kad dijelite račun u restoranu, uspoređujete cijene ili provjeravate broj na poslu. Matematičke igre online samo su udoban način da u vježbi ustrajete.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Shvatite vježbu kao uvježbavanje korisne vještine, a ne kao „pojačivač mozga“: istraživanja treninga mozga najjasniji napredak nalaze upravo u uvježbanom zadatku. Školski zadaci posebna su kategorija; ova je igra za odrasle.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "A koliko su brzi vaši refleksi?",
              text: "Isprobajte besplatan test reakcije: kliknite čim polje pozeleni.",
              button: "Na test",
            },
          ],
        },
      ],
      faq: [
        { q: "Kakva vježba računanja napamet odgovara odraslima?", a: "Ona koja se prilagođava vašoj razini i dodaje malo vremenskog pritiska. „Brzo računanje“ u Brainuri radi oboje, a „Brojčana križaljka“ dodaje zagonetku u kojoj svaki broj mora vrijediti u dva zadatka." },
        { q: "Koje su operacije uključene?", a: "Najprije zbrajanje, zatim oduzimanje (od razine 11), množenje (od 31) i dijeljenje (od 41)." },
        { q: "Kako naučiti brzo računati u glavi?", a: "Kratka dnevna vježba i nekoliko trikova: zaokružiti i ispraviti, rastaviti brojeve i znati oslonce poput kvadrata do 15. Najprije ciljajte točnost, brzina dolazi poslije." },
        { q: "Je li „Brzo računanje“ besplatno?", a: "Da, to je jedna od besplatnih igara u Brainuri, bez reklama." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
