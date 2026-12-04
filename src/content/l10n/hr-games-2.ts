// Hrvatske stranice igara, drugi dio (04.12.2026). Jezgre — docs/growth/seo/pages/games/<key>.hr.md. Persiranje.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./hr-games";

const U = "2026-12-04";

export const HR_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Četvrti (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Četvrti",
    blurb: "Japanska zagonetka Shikaku: podijelite mrežu na pravokutnike prema brojevima.",
    page: {
      title: "Shikaku: pravila logičke zagonetke i savjeti",
      description:
        "Shikaku je japanska logička zagonetka: podijelite mrežu na pravokutnike površine jednake broju unutar njih. Pravila, savjeti i razine u Brainuri.",
      h1: "Shikaku: logička zagonetka s pravokutnicima",
      cluster: "logičke zagonetke · logičke igre · japanske zagonetke",
      lead:
        "Shikaku je japanska logička zagonetka: podijelite mrežu na pravokutnike tako da u svakom bude točno jedan broj i da taj broj bude jednak površini pravokutnika. Brojite samo polja, ostalo je logika. U Brainuri se igra zove „Četvrti“.",
      howToPlay: [
        { title: "Crtajte", text: "Povlačenjem prsta po mreži nacrtate pravokutnik." },
        { title: "Jedan broj po dijelu", text: "U svakom pravokutniku nalazi se točno jedan broj." },
        { title: "Površina = broj", text: "Broj polja jednak je tom broju." },
        { title: "Popunite sve", text: "Pokrijte cijelu mrežu bez praznina i preklapanja. Dodirom pravokutnika brišete ga." },
      ],
      sections: [
        {
          id: "oblici",
          h2: "Koje pravokutnike dopušta svaki broj",
          blocks: [
            {
              t: "table",
              head: ["Broj", "Mogući pravokutnici", "Kako to pomaže"],
              rows: [
                ["1", "1×1", "Uvijek jedno polje: crtajte odmah"],
                ["4", "1×4, 2×2, 4×1", "Tri oblika, često stane samo jedan"],
                ["5, 7 (prosti brojevi)", "1×5, 5×1 · 1×7, 7×1", "Samo ravne trake: najviše dva smjera"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Četiri oblika: pričekajte da se susjedi razjasne"],
              ],
            },
            shot("Četvrti", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "rjesavanje",
          h2: "Kako riješiti Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Počnite očitim", text: "Jedinice i brojevi u kutu ili stisnuti među drugim brojevima često imaju samo jedan mogući oblik." },
                { title: "Gledajte prazna polja", text: "Ako do polja može dosegnuti pravokutnik samo jednog broja, polje pripada njemu. To često otključa tešku zagonetku." },
                { title: "Koristite proste brojeve", text: "5 ili 7 uvijek je ravna traka: provjeravate najviše dva smjera." },
                { title: "Provjerite nakon svakog poteza", text: "Svaki pravokutnik oduzima mogućnosti susjedima. Pogledajte koji su brojevi pokraj sada jednoznačni." },
              ],
            },
          ],
        },
        {
          id: "logicke-zagonetke",
          h2: "Logičke zagonetke iz Japana: razine i podrijetlo",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "prve mreže, mnogo tragova" },
                { value: "10×10", label: "najveće mreže, manje tragova" },
                { value: "1", label: "rješenje po zadatku, bez pogađanja" },
              ],
            },
            {
              t: "p",
              text: "Mreže rastu preko 6×6, 7×7 i 8×8 do 9×9 i 10×10. Zagonetka dolazi iz Japana, gdje su je proslavili časopisi s logičkim zagonetkama; u svijetu se zove **Shikaku** („podijeliti na kvadrate“), u Brainuri „Četvrti“.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Koja su pravila Shikakua?", a: "Podijelite mrežu na pravokutnike tako da svaki sadrži točno jedan broj i da mu površina bude jednaka tom broju. Svako polje pripada jednom pravokutniku." },
        { q: "Treba li pogađati?", a: "Ne. Svaki zadatak u Brainuri ima točno jedno rješenje i nalazite ga samo logikom." },
        { q: "Koje su logičke igre slične Shikakuu?", a: "Sudoku i kakuro pripadaju istoj obitelji brojčanih zagonetki u mreži. Sudoku je također u Brainuri." },
        { q: "Jesu li „Četvrti“ besplatne?", a: "To je Premium igra, dio pretplate Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zrcalno crtanje ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "zrcalno-crtanje",
    name: "Zrcalno crtanje",
    blurb: "Docrtajte drugu polovicu slike simetrično prema osi.",
    page: {
      title: "Zrcalno crtanje: docrtajte simetričnu polovicu",
      description:
        "Zrcalno crtanje kao igra prostornog zora: docrtajte simetričnu polovicu slike polje po polje. Osna simetrija, razine i savjeti.",
      h1: "Zrcalno crtanje: dovršite simetričnu sliku",
      cluster: "zrcalno crtanje · crtanje u ogledalu · osna simetrija",
      lead:
        "Igra počinje polovicom slike u mreži. Docrtajte drugu: točnu sliku u ogledalu postavljenom na isprekidanu os, prstom, polje po polje.",
      howToPlay: [
        { title: "Počnite kod osi", text: "Dodirnite početnu točku na isprekidanoj crti." },
        { title: "Crtajte", text: "Pomičite prst. Crta ostaje ravna, a pri promjeni smjera kut se učvrsti." },
        { title: "Ispravljajte oprezno", text: "Povratak po vlastitoj crti briše je, ali svaki izbrisani kut košta točnost." },
        { title: "Cilj", text: "Stignite do ciljnog kružića i vidjet ćete koliko je točna vaša polovica." },
      ],
      sections: [
        {
          id: "zasto-tesko",
          h2: "Zašto je crtanje u ogledalu teže nego što izgleda",
          blocks: [
            {
              t: "p",
              text: "Ogledalo zamijeni lijevu i desnu stranu, ali gore i dolje ostavlja na mjestu. Ruka želi oblik jednostavno prepisati, pa je svaki zavoj mala odluka: prema osi ili od osi? Što dalje crta vodi od osi, lakše izgubite udaljenost: grešku od jednog polja kod prvog kuta vučete sve do cilja.",
            },
            {
              t: "table",
              head: ["Razina", "Što vidite tijekom crtanja"],
              rows: [
                ["1–10", "Ispravan put kao blag trag"],
                ["11+", "Ništa: crtate naslijepo, rješenje se pokaže na cilju"],
                ["Više", "Više kutova i više zasebnih dijelova slike"],
              ],
            },
            shot("Zrcalno crtanje", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "osna-simetrija",
          h2: "Osna simetrija u mreži: pravilo u tri retka",
          blocks: [
            {
              t: "p",
              text: "Osna simetrija je posvuda: krila leptira, pročelja mnogih zgrada, list, naše vlastito lice, koje ipak nikad nije posve simetrično. Budući da je stalno vidimo, čini se lako oponašati je. Mozak simetričan oblik prepozna trenutačno, ali slagati ga točku po točku nešto je drugo: morate mjeriti udaljenosti i u glavi okretati smjerove. Zato i iskusni crtači na prvim razinama griješe kod kosih crta, gdje se istodobno mijenjaju i smjer i udaljenost od osi.",
            },
            {
              t: "table",
              head: ["Na predlošku", "Na polovici koju crtate"],
              rows: [
                ["Dva polja lijevo od osi", "Dva polja desno od osi"],
                ["Crta gore desno", "Crta gore lijevo"],
                ["Kut gore", "Kut na istoj visini"],
              ],
              note: "Udaljenosti od osi ostaju iste, vodoravni se smjerovi okreću, visina se ne mijenja.",
            },
          ],
        },
        {
          id: "savjeti",
          h2: "Zrcalno crtanje: kako točno nacrtati drugu polovicu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najprije očima", text: "Pogled duž predloška prije početka štedi kasnije brisanje." },
                { title: "Brojite polja, ne procjenjujte", text: "Svaki zrcaljeni kut jednako je udaljen od osi kao izvornik." },
                { title: "Od kuta do kuta", text: "Pronađite sljedeći kut predloška, zrcalite njegov položaj i tek onda povucite crtu." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nije riječ o laboratorijskom „zrcalnom testu“",
              text: "U klasičnom laboratorijskom zadatku precrtavate oblik, a vlastitu ruku vidite samo u ogledalu. Ovdje ruku vidite normalno, a zrcaljenu polovicu crtate sami.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Što zrcalno crtanje vježba?", a: "Prostorni zor: zadržati oblik u glavi i okrenuti ga. Zabavna vježba upravo te vještine; obećanja velike koristi za mozak istraživanja ne potvrđuju." },
        { q: "Je li to isto što i crtanje objema rukama odjednom?", a: "Nije. Crtanje objema rukama odjednom je koordinacija: za to Brainura ima igru „Sinkrono crtanje“. Ovdje jedna ruka crta simetričnu polovicu." },
        { q: "Je li ovo zrcalni test?", a: "Nije. U klasičnom testu precrtavate oblik i gledate ruku u ogledalu. Ovdje ruku vidite normalno, a zrcaljenu polovicu crtate sami." },
        { q: "Je li igra besplatna?", a: "To je Premium igra, dio pretplate Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Pogodi emociju (izrazi lica) ─────────────────────────
  {
    key: "read-the-face",
    slug: "izrazi-lica",
    name: "Pogodi emociju",
    blurb: "Imenujte emociju na licu, od širokog osmijeha do bljeska prezira.",
    page: {
      title: "Izrazi lica: igra prepoznavanja emocija",
      description:
        "Igra „Pogodi emociju“: prepoznajte emocije po izrazima lica, od širokog osmijeha do prezira, i naučite razlikovati one slične.",
      h1: "Izrazi lica: emocije na licu",
      cluster: "izrazi lica · prepoznavanje emocija · mikroizrazi",
      lead:
        "Načelo je jednostavno: pojavi se lice, a vi imenujete emociju koju izražava. Na visokim razinama izrazi lica su suptilniji, bljesnu na djelić sekunde ili vidite samo oči. Tako vježbate čitanje emocija s lica u kratkim rundama.",
      howToPlay: [
        { title: "Gledajte", text: "Pojavi se lice. Dodirnite emociju koju pokazuje." },
        { title: "Odgovarajte brzo", text: "Što brži odgovor, to više bodova za lice." },
        { title: "Učite iz grešaka", text: "Greška? Lice se pokaže s punim izrazom i pravo ime zasvijetli." },
        { title: "Napredujte", text: "Emocije su suptilnije, a odgovori sličniji. Kasnije lice samo bljesne, ponekad vidite samo oči." },
      ],
      sections: [
        {
          id: "prepoznavanje-emocija",
          h2: "Izrazi lica i prepoznavanje emocija: na što gledati",
          blocks: [
            {
              t: "table",
              caption: "Na što gledati",
              head: ["Emocija", "Znakovi"],
              rows: [
                ["**Radost** (iskrena)", "Obrazi se podignu, a oko očiju pojave se bore od smijeha. Uljudan osmijeh često ostane samo na usnama."],
                ["**Iznenađenje**", "Obrve se podignu u luk, oči se širom otvore, čeljust padne."],
                ["**Strah**", "Oči također širom, ali obrve se skupe, a usne se razvuku u stranu."],
                ["**Ljutnja**", "Obrve dolje i skupljene, usne čvrsto stisnute."],
                ["**Gađenje**", "Nos se nabora, gornja usna se podigne."],
                ["**Prezir**", "Jednostran: jedan kut usana napne se i podigne."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Strah ili iznenađenje?",
              text: "Kod oba se oči širom otvore. Gledajte obrve: podignute u luk znače iznenađenje, skupljene strah.",
            },
            shot("Pogodi emociju", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "lica",
          h2: "Lica nacrtana kodom: kako nastaju",
          blocks: [
            {
              t: "p",
              text: "Lica crta sama aplikacija, prema pokretima mišića od kojih se sastoji svaki izraz, po **sustavu kodiranja facijalnih pokreta (FACS)** koji koriste istraživači. Tako igra može točno namjestiti koliko je izraz jak i pokazati istu emociju na licima različite dobi i izgleda.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocija: šest klasičnih i prezir" },
                { value: "1", label: "od njih vidi se samo na jednoj strani lica" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "A mikroizrazi?",
              text: "Kratak bljesak lica na visokim razinama podsjeća na takozvane mikroizraze. To je ipak vježba pažnje prema licima, a ne „detektor laži“: po mimici se pouzdano ne može prepoznati laže li netko.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Može li se prepoznavanje emocija naučiti?", a: "Vježbom ljudi u takvim zadacima prepoznaju izraze lica brže i točnije. U stvarnom razgovoru ulogu igraju i kontekst, glas i držanje tijela: shvatite igru kao trening pažnje, a ne kao test empatije." },
        { q: "Koje su emocije u igri?", a: "Radost, tuga, ljutnja, strah, iznenađenje, gađenje i prezir, različite jačine." },
        { q: "Je li ovo test emocionalne inteligencije?", a: "Nije. Testovi emocionalne inteligencije upitnici su o ponašanju i odnosima. „Pogodi emociju“ igra je prepoznavanja izraza lica." },
        { q: "Je li igra besplatna?", a: "To je Premium igra, dio pretplate Premium. U Premium spada i „Empatija“, brža igra o ugodnim i neugodnim izrazima." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zapetljane linije ─────────────────────────
  {
    key: "line-tracing",
    slug: "zapetljane-linije",
    name: "Zapetljane linije",
    blurb: "Pratite očima jednu liniju u splet i pronađite gdje završava.",
    page: {
      title: "Zapetljane linije: vježba vizualnog opažanja",
      description:
        "„Zapetljane linije“: pratite jednu liniju kroz splet samo očima i pronađite gdje završava. Vježba vizualnog opažanja i pažnje za odrasle.",
      h1: "Zapetljane linije: pratite liniju očima",
      cluster: "zapetljane linije · praćenje linija · vizualno opažanje",
      lead:
        "Lijevo znamenke, desno slova, a u sredini klupko linija koje se križaju. Jednu liniju pratite samo očima i dodirnete slovo na kojem vaša linija završava. Nije radni list za predškolce: deseci križanja i štoperica.",
      howToPlay: [
        { title: "Pronađite početak", text: "Ispod klupka pojavi se znamenka. Pronađite njezinu liniju lijevo." },
        { title: "Pratite očima", text: "Prođite liniju kroz sva križanja, bez prsta." },
        { title: "Dodirnite kraj", text: "Dodirnite slovo na kojem linija završava." },
        { title: "Napredujte", text: "Na visokim razinama više je linija, križanja i petlji." },
      ],
      sections: [
        {
          id: "podrijetlo",
          h2: "Zapetljane linije: odakle dolazi ideja",
          blocks: [
            {
              t: "p",
              text: "Igra se temelji na **Groffmanovu testu vizualnog praćenja** (Groffman Visual Tracing Test), zadatku iz istraživanja vida i pažnje: pogledom pratite liniju u klupku bez pomoći prsta. Oči moraju ostati na jednoj putanji dok ih deseci drugih odvlače.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Probajte na papiru",
              text: "Nacrtajte olovkom pet dugih vijugavih linija koje se što češće križaju, lijevo napišite znamenke, desno slova i zamolite nekoga da samo očima kaže gdje završava linija 3. Zatim zamijenite uloge. Brzo ćete vidjeti da su najteža oštra križanja: upravo ondje je i u igri najviše grešaka.",
            },
            {
              t: "p",
              text: "Na visokim razinama dolaze petlje u kojima se linija vraća gotovo na mjesto odakle je krenula i dugi odsječci koji idu tik jedan uz drugi. Tada pomaže zadržati u glavi smjer u kojem je linija posljednji put išla i na svakom križanju nastaviti istim smjerom. Linija se u igri nikad ne lomi oštro bez razloga.",
            },
            shot("Zapetljane linije", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "savjeti",
          h2: "Praćenje linija: kako ne izgubiti liniju",
          blocks: [
            {
              t: "ul",
              items: [
                "**Na križanju usporite.** Većina grešaka nastaje ondje gdje se dvije linije dodiruju pod oštrim kutom. Prije nastavka provjerite kamo vaša linija vodi.",
                "**Bez ruku.** S prstom je lakše, i upravo je zato ova igra o očima.",
                "**Izgubili ste liniju? Krenite ispočetka.** Vratite se na početak umjesto pogađanja usred klupka.",
              ],
            },
            {
              t: "p",
              text: "Brzina dolazi sama od sebe. Prve runde idu sporo jer oči uče prepoznavati pravi smjer na svakom križanju, a nakon nekoliko dana pogled klizi sigurnije. Ako želite poštenu usporedbu, igrajte u isto doba dana i na istom uređaju: mali zaslon mobitela je teži od tableta, jer su križanja gušća. Na kraju runde pogledajte koliko ste puta pogriješili, a ne samo vrijeme: točnost je ovdje važnija od brzine.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Još jedna vježba samo za oči",
              text: "Schulteova tablica: pronađite brojeve od 1 do 25 redom perifernim vidom.",
              button: "Isprobati online",
            },
          ],
        },
      ],
      faq: [
        { q: "Što ova vježba vježba?", a: "Praćenje linije među ometajućim elementima traži pokrete praćenja očima i selektivnu pažnju. Kao kod svake logičke igre, napredujete uglavnom u samoj igri." },
        { q: "Zašto liniju ne pratiti prstom?", a: "S prstom je puno lakše: drži mjesto dok oči lutaju. Smisao je da putanju drži samo pogled." },
        { q: "Jesu li to vježbe vizualnog opažanja za djecu?", a: "Radni listovi za predškolce vježbaju nešto drugo. Ova je igra za odrasle: deseci linija koje se križaju, petlje i štoperica." },
        { q: "Je li igra besplatna?", a: "Da, to je jedna od besplatnih igara u Brainuri, bez reklama." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matemoji (zagonetke sa slikama) ─────────────────────────
  {
    key: "mathmoji",
    slug: "matematicke-zagonetke-sa-slikama",
    name: "Matemoji",
    blurb: "Zadaci sa slikama: otkrijte koliko vrijedi svaki simbol i riješite posljednji redak.",
    page: {
      title: "Matematičke zagonetke sa slikama i emojijima",
      description:
        "Matematičke zagonetke sa slikama za odrasle: otkrijte broj iza svakog simbola i riješite posljednji zadatak. Primjer s rješenjem i poznate zamke.",
      h1: "Matematičke zagonetke sa slikama: igra „Matemoji“",
      cluster: "jednadžbe sa slikama · emoji zagonetke · zagonetke s voćem",
      lead:
        "Izgleda ovako: nekoliko zadataka u kojima umjesto brojeva stoje simboli. Otkrijte koliko vrijedi koja sličica i riješite posljednji redak. Takve se zagonetke šire društvenim mrežama; u Brainuri se igra zove „Matemoji“.",
      howToPlay: [
        { title: "Gledajte", text: "Svaki simbol znači određeni broj." },
        { title: "Rješavajte korak po korak", text: "Počnite zadatkom s jednom nepoznanicom, zatim uvrštavajte." },
        { title: "Odgovorite", text: "Riješite posljednji redak i odaberite točan odgovor." },
      ],
      sections: [
        {
          id: "primjer",
          h2: "Matematičke zagonetke sa slikama: primjer s rješenjem",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Ovdje je samo jedna vrsta simbola, pa jabuka vrijedi **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dvije banane = 18, pa banana vrijedi **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Na višim razinama zadaci postaju podmukliji, ali načelo ostaje isto: tražite redak s jednom nepoznanicom, zapišete vrijednost i idete dalje. Pomaže i usporiti na posljednjem retku, jer upravo ondje većina ljudi pogriješi: pogled preleti preko predznaka ili broja sličica, a ruka već odabire odgovor koji je bio očekivan. Kratka provjera od dvije sekunde štedi cijelu rundu.",
            },
            shot("Matemoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Jednadžbe sa slikama: metoda u četiri koraka",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pronađite najjednostavniji redak", text: "Onaj s jednom vrstom simbola ili s dvije, od kojih jednu već znate." },
                { title: "Zapišite vrijednost", text: "U sebi ili na papir: 🍎 = 10. Ne oslanjajte se na osjećaj." },
                { title: "Uvrstite", text: "Pronađenu vrijednost uvrstite u ostale retke: svaki sada ima nepoznanicu manje." },
                { title: "Ponovno pročitajte posljednji redak", text: "Prije odabira odgovora provjerite predznake, broj simbola i što se zapravo pita." },
              ],
            },
            {
              t: "p",
              text: "To je isti postupak kao kod sustava jednadžbi u školi, samo s voćem i životinjama umjesto x i y. Tko ide korak po korak, griješi puno manje od onoga tko pogađa odoka.",
            },
          ],
        },
        {
          id: "zamke",
          h2: "Kako ne upasti u zamku",
          blocks: [
            {
              t: "p",
              text: "Pogrešni odgovori nisu nasumični: proizlaze iz tipičnih grešaka. Prelagan odgovor isplati se provjeriti:",
            },
            {
              t: "ul",
              items: [
                "**zamijenjen predznak**: + pročitan kao −;",
                "**zaboravljen višekratnik**: simbol uračunat jednom umjesto dvaput;",
                "odgovor **za jedan veći ili manji**;",
                "**zamijenjene vrijednosti** dvaju simbola.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Kod nekih je zagonetki pitanje obrnuto: traži se vrijednost simbola ili predznak koji nedostaje u zadatku. Najprije pročitajte što se pita, zatim računajte.",
            },
          ],
        },
        {
          id: "drustvene-mreze",
          h2: "Zašto se ove zagonetke toliko dijele",
          blocks: [
            {
              t: "p",
              text: "Zadaci s emojijima izgledaju kao šala, ali to je prava algebra: svaki je simbol varijabla, a rješenje je isto uvrštavanje kao u školi. Jednostavne sličice i podmukao posljednji redak: zato se dijele i o rezultatu se raspravlja.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Moram li dobro računati?", a: "Ne. Zadaci su jednostavni, težina je u pažljivom čitanju i logici korak po korak." },
        { q: "Jesu li to zagonetke za djecu?", a: "Prve razine svladat će svatko, ali kasnije dolaze podmuklije zagonetke za odrasle: zamke u odgovorima i obrnuta pitanja." },
        { q: "Je li „Matemoji“ besplatan?", a: "To je Premium igra, dio pretplate Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematička zmija ─────────────────────────
  {
    key: "math-snake",
    slug: "matematicka-zmija",
    name: "Matematička zmija",
    blurb: "Navedite zmiju do točnog rezultata: pogrešan broj završava igru.",
    page: {
      title: "Matematička zmija: igra zmija sa zadacima",
      description:
        "Matematička zmija je igra zmija sa zadacima: navedite zmiju do točnog rezultata, pogrešan broj završava igru. Pravila i savjeti.",
      h1: "Matematička zmija: zmija sa zadacima",
      cluster: "igra zmija · zmija online · matematičke igre online",
      lead:
        "Klasična zmija s jednom promjenom: iznad ploče je zadatak, a zmija mora pojesti točan rezultat. Kad zagrize pogrešan broj, igra završava.",
      howToPlay: [
        { title: "Računajte", text: "Riješite zadatak u oblačiću." },
        { title: "Upravljajte", text: "Strelicama navedite zmiju do točnog rezultata." },
        { title: "Bez grešaka", text: "Pogrešan broj odmah završava igru." },
        { title: "Rast", text: "Svaki točan odgovor donosi novi zadatak i dulju zmiju. Kroz rub prelazite na drugu stranu, ali u rep ne smijete zagristi." },
      ],
      sections: [
        {
          id: "dva-zadatka",
          h2: "Matematička zmija: dva zadatka odjednom",
          blocks: [
            {
              t: "p",
              text: "Igra vas tjera da istodobno računate i planirate put. Zastati i razmisliti ne možete: zmija se stalno kreće, pa odgovor mora doći dok upravljate. Kasnije su zadaci teži, a zmija brža i dulja.",
            },
            {
              t: "p",
              text: "Zato se ovdje češće pokvari put nego zadatak: dok tražite rezultat, morate znati gdje su glava i rep i koji je put do točnog broja još slobodan. Računanje u glavi i planiranje natječu se za istu pažnju. Ako tražite matematičke igre online, ova je jedna od rijetkih u kojima nije dovoljno znati rezultat: morate i doći do njega.",
            },
            {
              t: "p",
              text: "Brzina igre raste postupno. Na prvim razinama ima dovoljno vremena da izračunate rezultat i tek onda okrenete, a ploča je gotovo prazna. Kasnije se na ploči pojavljuje više brojeva koji izgledaju uvjerljivo, primjerice rezultat za jedan veći ili rezultat pogrešne operacije, pa samo približna procjena više ne pomaže. Duga zmija zauzima sve više mjesta i svaki zavoj treba isplanirati nekoliko polja unaprijed.",
            },
            {
              t: "compare",
              good: { title: "Može se ispraviti", items: ["Loš zavoj", "Dugačak zaobilazak", "Prolaz kroz rub"] },
              bad: { title: "Kraj igre", items: ["Pojesti pogrešan broj", "Zagristi vlastiti rep"] },
            },
            shot("Matematička zmija", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "savjeti",
          h2: "Igra zmija: savjeti",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najprije računati, zatim upravljati", text: "Loš zavoj ispravite, pogrešan broj ne." },
                { title: "Koristite rubove", text: "Izaći na jednoj strani i ući na drugoj često je najkraći put." },
                { title: "Pazite na rep", text: "Kako zmija raste, skrećite tako da ostane mjesta za sljedeći." },
              ],
            },
            {
              t: "p",
              text: "Dobra navika je pogledati cijelu ploču odmah nakon novog zadatka: gdje je točan broj, gdje su zamke i koji je put najkraći bez prolaska pokraj pogrešnih brojeva. Tko planira prvi zavoj prije nego što zmija krene prema njemu, rijetko se nađe u slijepoj ulici.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium igra",
              text: "Premium igre dio su pretplate Premium. Dobar početak je „Brzo računanje“, besplatna vježba računanja napamet.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kakvo je računanje u igri?", a: "Brzo računanje napamet koje tijekom igre postaje teže." },
        { q: "Po čemu se razlikuje od obične zmije?", a: "Upravljanje je isto, ali prava „hrana“ je samo jedna: točan rezultat zadatka. Svaki drugi broj završava igru, pa najprije računati, zatim upravljati." },
        { q: "Je li „Matematička zmija“ besplatna?", a: "To je Premium igra, dio pretplate Premium. Besplatna alternativa je „Brzo računanje“." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zrcalno čitanje (zrcalno pismo) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "zrcalno-pismo",
    name: "Zrcalno čitanje",
    blurb: "Pročitajte zrcalno okrenut tekst i odgovorite na pitanje.",
    page: {
      title: "Zrcalno pismo: kako ga čitati brže",
      description:
        "Kratak tekst zrcalnim pismom ili naopako, zatim pitanje. Zašto se zrcalno pismo teško čita, kako ga čitati brže i Leonardo da Vinci.",
      h1: "Zrcalno pismo: zrcaljen i okrenut tekst",
      cluster: "zrcalno čitanje · čitanje unatrag · zrcalni tekst",
      lead:
        "Kratak tekst napisan je kao zrcalno pismo, kao da ga vidite u ogledalu. Pročitajte ga prije nego što istekne vrijeme i odgovorite na pitanje. Igra ima sestru, „Naopako čitanje“, u kojoj je tekst okrenut naglavce.",
      howToPlay: [
        { title: "Čitajte", text: "Pažljivo pročitajte zrcaljeni tekst. Imate onoliko vremena koliko dopušta razina." },
        { title: "Odgovorite", text: "Odgovorite na pitanje o pročitanom." },
        { title: "Napredujte", text: "Na visokim razinama neke se riječi mute, slova se približavaju, a tekst se naginje." },
      ],
      sections: [
        {
          id: "zasto-tesko",
          h2: "Zašto se zrcalno pismo teško čita",
          blocks: [
            { t: "p", text: "Iskusan čitatelj prepozna cijelu riječ jednim pogledom. Kad tekst zrcalite, taj prečac nestane:" },
            {
              t: "ul",
              items: [
                "slova poput **b** i **d**, **p** i **q** pretvaraju se jedno u drugo;",
                "poznati oblici riječi nestaju;",
                "oči moraju ići zdesna nalijevo.",
              ],
            },
            {
              t: "p",
              text: "Zrcalno čitanje zato isprva ide sporo, slično kao čitanje unatrag: čitate gotovo slovo po slovo i ubrzavate kako vam zrcaljeni oblici postaju svakidašnji. Budući da nakon teksta dolaze pitanja, odgonetnuti ga nije dovoljno: sadržaj morate zadržati dok je pažnja na slovima.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Probajte bez aplikacije",
              text: "Napišite svoje ime na papir, prislonite ga ispisanom stranom uz prozor ili pred ogledalo i zrcalnu sliku pročitajte naglas. Zatim isto s duljom rečenicom. Obično prva riječ ide teško, a nakon nekoliko sekundi oko počne hvatati zrcaljena slova: upravo to igra vježba, samo kod kuće.",
            },
            shot("Zrcalno čitanje", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Od Leonarda da Vincija do ove igre",
          blocks: [
            {
              t: "p",
              text: "Najpoznatiji majstor zrcalnog pisma je Leonardo da Vinci: svoje bilježnice punio je zrcaljenim rukopisom pisanim zdesna nalijevo.",
            },
            {
              t: "table",
              head: ["Igra", "Kako je tekst okrenut", "Pristup"],
              rows: [
                ["**Naopako čitanje**", "Naglavce", "Besplatno"],
                ["**Ova igra**", "Zrcalno slijeva nadesno", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Kod djece koja uče pisati okretanje slova i zrcalno pisanje uobičajeni su i uglavnom sami prođu. Ako vas to brine, posavjetujte se sa stručnjakom (učiteljem, logopedom ili pedijatrom): ova igra o tome ništa ne govori.",
            },
          ],
        },
        {
          id: "savjeti",
          h2: "Kako čitati zrcaljeni tekst brže",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Počnite desno", text: "Pronađite početak retka i čitajte u blokovima od dvije-tri riječi." },
                { title: "Oslanjajte se na smisao", text: "Kad je tema jasna, mnoge riječi pogodite po prvim slovima." },
                { title: "Ne vraćajte se", text: "Čitajte dalje: pitanja se tiču biti, a ne svake riječi." },
              ],
            },
            {
              t: "cta",
              href: "/clanci/brzo-citanje",
              title: "A obično čitanje?",
              text: "Što znanost kaže o brzom čitanju i kako zaista čitati brže bez gubitka sadržaja.",
              button: "Pročitati članak",
            },
          ],
        },
      ],
      faq: [
        { q: "Ima li smisla vježbati zrcalno čitanje?", a: "To je zabavan način da automatiziranu vještinu ponovno otežate, a vježbom čitate brže. Dokaza da to općenito poboljšava čitanje ili mišljenje nema: shvatite to kao izazov." },
        { q: "Koja je razlika prema pisanju zrcalnim pismom?", a: "To su dvije strane iste stvari: zrcalnim pismom pišete zrcaljenim rukopisom kao Leonardo; ovdje takav tekst čitate." },
        { q: "Je li čitanje unatrag isto?", a: "Gotovo. Čitanje unatrag obično znači čitati riječi od kraja; ovdje je zrcaljen cijeli tekst, pa su okrenuta i sama slova." },
        { q: "Jesu li igre čitanja besplatne?", a: "„Naopako čitanje“ je besplatno, a ova igra pripada Premiumu." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdonov test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdonov-test",
    name: "Bourdonov test",
    blurb: "Bourdonov test precrtavanja kao igra: pronađite i prebrojite sve ciljeve u mreži.",
    page: {
      title: "Bourdonov test online: test pažnje kao igra",
      description:
        "Bourdonov test kao igra pažnje: brojite slova, znamenke, točkice na kocki ili zviježđa. Odakle test potječe i kako izbjeći greške.",
      h1: "Bourdonov test: klasičan test pažnje kao igra",
      cluster: "test pažnje · test precrtavanja · test koncentracije",
      lead:
        "Klasičan zadatak pažnje kao igra: u Brainuri imate mrežu punu znakova i jedan cilj. Pažljivo prođite mrežu, prebrojite svako pojavljivanje cilja i odaberite točan broj prije nego što istekne vrijeme.",
      howToPlay: [
        { title: "Pogledajte cilj", text: "Iznad mreže je slovo, znamenka, strana kocke ili zviježđe." },
        { title: "Tražite i brojite", text: "Prebrojite svako pojavljivanje cilja u mreži." },
        { title: "Odaberite broj", text: "Među odgovorima odaberite točan zbroj." },
        { title: "Na vrijeme", text: "Odgovorite prije nego što istekne vrijeme. Na visokim razinama mreže su punije, a znakovi sličniji." },
      ],
      sections: [
        {
          id: "nacini",
          h2: "Četiri načina",
          blocks: [
            {
              t: "table",
              head: ["Način", "Što brojite", "Gdje je težina"],
              rows: [
                ["**Slova**", "Ciljno slovo", "Slična slova, primjerice b i d"],
                ["**Znamenke**", "Ciljnu znamenku", "Slične znamenke, primjerice 6 i 9"],
                ["**Kocka**", "Jednu stranu kocke", "Razlikovati pet i šest točkica jednim pogledom"],
                ["**Zviježđa**", "Uzorak zvijezda", "Uzorci umjesto znakova"],
              ],
            },
            shot("Bourdonov test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "sto-je",
          h2: "Što je Bourdonov test",
          blocks: [
            {
              t: "p",
              text: "Zadatak seže do francuskog psihologa **Benjamina Bourdona**, koji je krajem devetnaestog stoljeća opisao pokus s precrtavanjem slova. Njegove inačice, **testovi precrtavanja**, u psihologiji se i danas koriste da se utvrdi koliko je nečija pažnja ustrajna i selektivna: koliko ravnomjerno osoba prolazi materijal bez propuštanja ciljeva ili dvostrukog brojenja.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Igra, a ne pregled",
              text: "Kod psihologa to je mjerni instrument sa strogim postupkom i normama. Ovdje je to igra za vježbu za odrasle: rezultat ništa ne dijagnosticira, a poremećaj pažnje može procijeniti samo stručnjak.",
            },
          ],
        },
        {
          id: "obitelj",
          h2: "Test precrtavanja i njegovi srodnici: od slova do d2",
          blocks: [
            {
              t: "p",
              text: "Nakon Bourdona nastali su mnogi slični zadaci. Svi imaju istu građu: mnogo materijala za prolazak, malo ciljeva među sličnim znakovima i vrijeme koje teče.",
            },
            {
              t: "table",
              head: ["Zadatak", "Što tražite"],
              rows: [
                ["**Precrtavanje slova**", "Jedno ili dva slova u recima tiskanih slova"],
                ["**Test d2**", "Slovo d s dvije crtice među slovima d i p s drugačijim brojem crtica"],
                ["**Ova igra**", "Slova, znamenke, strane kocke ili zviježđa, brojeni umjesto precrtavanja"],
              ],
              note: "U psihologiji se ovi zadaci zadaju prema strogim pravilima; u igri služe samo za vježbu.",
            },
          ],
        },
        {
          id: "bez-gresaka",
          h2: "Kako riješiti test pažnje bez grešaka",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Držite čvrst put", text: "Redak po redak, kao pri čitanju. Skakanje po mreži glavni je uzrok propusta i dvostrukog brojenja." },
                { title: "Brojite usput", text: "Zbroj držite tijekom prolaska, umjesto da ga pokušate vidjeti jednim pogledom." },
                { title: "Provjerite slične znakove", text: "Brz drugi pogled košta manje od pogrešnog odgovora." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Još jedna klasična vježba pažnje",
              text: "Stroopov test: odaberite boju, a ne riječ, i izmjerite svoj efekt interferencije.",
              button: "Isprobati online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Što mjeri test precrtavanja?", a: "Ustrajnu i selektivnu pažnju: sposobnost da dugo i točno tražite cilj među ometajućim znakovima. Igra služi za vježbu, a ne za mjerenje." },
        { q: "Je li to Bourdonov test kakav rade psiholozi?", a: "Nije. Psiholog zadaje standardiziranu inačicu s točnim postupkom i normama. Ova igra uzima samo ideju i namijenjena je vježbi za odrasle." },
        { q: "Je li igra besplatna?", a: "To je Premium igra, dio pretplate Premium." },
      ],
      updated: U,
    },
  },
];
