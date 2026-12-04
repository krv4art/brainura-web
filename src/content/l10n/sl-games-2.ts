// Slovenske strani iger, drugi del (04.12.2026). Jedra — docs/growth/seo/pages/games/<key>.sl.md. Tikanje.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./sl-games";

const U = "2026-12-04";

export const SL_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Četrtine (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Četrtine",
    blurb: "Japonska uganka Shikaku: razdeli mrežo na pravokotnike po številih.",
    page: {
      title: "Shikaku: pravila logične uganke in nasveti",
      description:
        "Shikaku je japonska logična uganka: razdeli mrežo na pravokotnike s ploščino, enako številu v njih. Pravila, nasveti in ravni v Brainuri.",
      h1: "Shikaku: logična uganka s pravokotniki",
      cluster: "Shikaku · logične uganke · japonske uganke",
      lead:
        "Shikaku je japonska logična uganka: mrežo razdeliš na pravokotnike tako, da je v vsakem natanko eno število in da je to število enako ploščini pravokotnika. Šteješ samo polja, vse drugo je logika. V Brainuri se igra imenuje »Četrtine«.",
      howToPlay: [
        { title: "Riši", text: "S potegom prsta po mreži narišeš pravokotnik." },
        { title: "Eno število na del", text: "V vsakem pravokotniku je natanko eno število." },
        { title: "Ploščina = število", text: "Število polj je enako temu številu." },
        { title: "Izpolni vse", text: "Pokrij celo mrežo brez lukenj in prekrivanj. Z dotikom pravokotnika ga izbrišeš." },
      ],
      sections: [
        {
          id: "oblike",
          h2: "Katere pravokotnike dovoljuje posamezno število",
          blocks: [
            {
              t: "table",
              head: ["Število", "Možni pravokotniki", "Kako to pomaga"],
              rows: [
                ["1", "1×1", "Vedno eno polje: nariši takoj"],
                ["4", "1×4, 2×2, 4×1", "Tri oblike, pogosto gre samo ena"],
                ["5, 7 (praštevila)", "1×5, 5×1 · 1×7, 7×1", "Samo ravni trakovi: največ dve smeri"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Štiri oblike: počakaj, da se sosedje razjasnijo"],
              ],
            },
            shot("Četrtine", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "resevanje",
          h2: "Kako rešiti Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začni z očitnim", text: "Enice in števila v kotu ali stisnjena med druga števila imajo pogosto samo eno možno obliko." },
                { title: "Glej prazna polja", text: "Če do polja lahko seže samo pravokotnik enega števila, polje pripada njemu. To pogosto odklene težko uganko." },
                { title: "Uporabi praštevila", text: "5 ali 7 je vedno raven trak: preveriš največ dve smeri." },
                { title: "Preveri po vsaki potezi", text: "Vsak pravokotnik sosedom vzame možnosti. Poglej, katera števila zraven so zdaj enoznačna." },
              ],
            },
          ],
        },
        {
          id: "logicne-uganke",
          h2: "Logične uganke iz Japonske: ravni in izvor",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "prve mreže, veliko namigov" },
                { value: "10×10", label: "največje mreže, manj namigov" },
                { value: "1", label: "rešitev na nalogo, brez ugibanja" },
              ],
            },
            {
              t: "p",
              text: "Mreže rastejo prek 6×6, 7×7 in 8×8 do 9×9 in 10×10. Uganka prihaja iz Japonske, kjer so jo proslavile revije z logičnimi ugankami; po svetu jo poznajo pod imenom **Shikaku** (»razdeliti na kvadrate«), v Brainuri kot »Četrtine«.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kakšna so pravila Shikakuja?", a: "Mrežo razdeli na pravokotnike tako, da vsak vsebuje natanko eno število in da je njegova ploščina enaka temu številu. Vsako polje pripada enemu pravokotniku." },
        { q: "Ali je treba ugibati?", a: "Ne. Vsaka naloga v Brainuri ima natanko eno rešitev in najdeš jo samo z logiko." },
        { q: "Katere logične igre so podobne Shikakuju?", a: "Sudoku in kakuro spadata v isto družino številskih ugank v mreži. Tudi sudoku je v Brainuri." },
        { q: "So »Četrtine« brezplačne?", a: "To je igra Premium, del naročnine Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Risanje v ogledalu (Zrcalno risanje) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "risanje-v-ogledalu",
    name: "Zrcalno risanje",
    blurb: "Doriši drugo polovico slike simetrično glede na os.",
    page: {
      title: "Risanje v ogledalu: doriši simetrično polovico",
      description:
        "Risanje v ogledalu kot igra prostorske predstavljivosti: doriši simetrično polovico slike polje za poljem. Zrcalna simetrija, ravni in nasveti.",
      h1: "Risanje v ogledalu: dokončaj simetrično sliko",
      cluster: "risanje v ogledalu · zrcalno risanje · zrcalna simetrija",
      lead:
        "Igra se začne s polovico slike v mreži. Doriši drugo: natančno sliko v ogledalu, postavljenem na črtkano os, s prstom, polje za poljem.",
      howToPlay: [
        { title: "Začni pri osi", text: "Dotakni se začetne točke na črtkani črti." },
        { title: "Riši", text: "Premikaj prst. Črta ostane ravna, pri spremembi smeri pa se kot utrdi." },
        { title: "Popravljaj previdno", text: "Vrnitev po lastni črti jo izbriše, vendar vsak izbrisan kot stane natančnost." },
        { title: "Cilj", text: "Pridi do ciljnega krožca in pokaže se, kako natančna je tvoja polovica." },
      ],
      sections: [
        {
          id: "zakaj-tezko",
          h2: "Zakaj je risanje v ogledalu težje, kot je videti",
          blocks: [
            {
              t: "p",
              text: "Ogledalo zamenja levo in desno, zgoraj in spodaj pa pusti na mestu. Roka želi obliko preprosto prerisati, zato je vsak ovinek majhna odločitev: proti osi ali stran od nje? Dlje ko črta vodi od osi, lažje izgubiš razdaljo: napako za eno polje pri prvem kotu vlečeš vse do cilja.",
            },
            {
              t: "table",
              head: ["Raven", "Kaj vidiš med risanjem"],
              rows: [
                ["1–10", "Pravilno pot kot bledo sled"],
                ["11+", "Nič: rišeš na slepo, rešitev se pokaže na cilju"],
                ["Višje", "Več kotov in več ločenih delov slike"],
              ],
            },
            shot("Zrcalno risanje", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetrija",
          h2: "Zrcalna simetrija v mreži: pravilo v treh vrsticah",
          blocks: [
            {
              t: "p",
              text: "Zrcalna simetrija je povsod: metuljeva krila, pročelja mnogih stavb, list, naš lastni obraz, ki pa nikoli ni povsem simetričen. Ker jo nenehno vidimo, se zdi lahko posnemati. Možgani simetrično obliko prepoznajo v trenutku, sestavljati jo točko za točko pa je nekaj drugega: meriti moraš razdalje in v glavi obračati smeri. Zato tudi izkušeni risarji na prvih ravneh grešijo pri poševnih črtah, kjer se hkrati spreminjata smer in razdalja od osi.",
            },
            {
              t: "table",
              head: ["Na predlogi", "Na polovici, ki jo rišeš"],
              rows: [
                ["Dve polji levo od osi", "Dve polji desno od osi"],
                ["Črta gor in desno", "Črta gor in levo"],
                ["Kot zgoraj", "Kot na isti višini"],
              ],
              note: "Razdalje od osi ostanejo enake, vodoravne smeri se obrnejo, višina se ne spremeni.",
            },
          ],
        },
        {
          id: "nasveti",
          h2: "Zrcalno risanje: kako natančno narisati drugo polovico",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najprej z očmi", text: "Pogled vzdolž predloge pred začetkom prihrani poznejše brisanje." },
                { title: "Štej polja, ne ocenjuj", text: "Vsak zrcaljeni kot je od osi enako oddaljen kot izvirnik." },
                { title: "Od kota do kota", text: "Poišči naslednji kot predloge, prezrcali njegov položaj in šele nato potegni črto." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ne gre za laboratorijski »zrcalni test«",
              text: "V klasični laboratorijski nalogi obliko prerisuješ, svojo roko pa vidiš samo v ogledalu. Tukaj roko vidiš normalno, zrcaljeno polovico pa rišeš ti.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kaj zrcalno risanje vadi?", a: "Prostorsko predstavljivost: obdržati obliko v glavi in jo obrniti. Zabavna vaja prav te veščine; obljub velike koristi za možgane raziskave ne potrjujejo." },
        { q: "Je to isto kot risanje z obema rokama hkrati?", a: "Ni. Risanje z obema rokama hkrati je koordinacija: za to ima Brainura igro »Sinhrono risanje«. Tukaj ena roka riše simetrično polovico." },
        { q: "Je to zrcalni test?", a: "Ni. Pri klasičnem testu obliko prerisuješ in roko gledaš v ogledalu. Tukaj roko vidiš normalno, zrcaljeno polovico pa rišeš ti." },
        { q: "Je igra brezplačna?", a: "To je igra Premium, del naročnine Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Prepoznavanje čustev (Ugani čustvo) ─────────────────────────
  {
    key: "read-the-face",
    slug: "prepoznavanje-custev",
    name: "Ugani čustvo",
    blurb: "Poimenuj čustvo na obrazu, od širokega nasmeha do bliska prezira.",
    page: {
      title: "Prepoznavanje čustev: igra z izrazi obraza",
      description:
        "Igra »Ugani čustvo«: prepoznavaj čustva po izrazih obraza, od širokega nasmeha do prezira, in se nauči ločiti tista, ki so si podobna.",
      h1: "Prepoznavanje čustev na obrazu",
      cluster: "prepoznavanje čustev · izrazi obraza · mikroizrazi",
      lead:
        "Načelo je preprosto: pojavi se obraz, ti pa poimenuješ čustvo, ki ga izraža. Na visokih ravneh so izrazi subtilnejši, zablestijo za delček sekunde ali vidiš samo oči. Tako v kratkih krogih vadiš branje čustev z obraza.",
      howToPlay: [
        { title: "Glej", text: "Pojavi se obraz. Dotakni se čustva, ki ga kaže." },
        { title: "Odgovarjaj hitro", text: "Hitrejši ko je odgovor, več točk dobiš za obraz." },
        { title: "Uči se iz napak", text: "Napaka? Obraz se pokaže s polnim izrazom in pravo ime zasveti." },
        { title: "Napreduj", text: "Čustva so subtilnejša, odgovori podobnejši. Pozneje obraz le zablesti, včasih vidiš samo oči." },
      ],
      sections: [
        {
          id: "znaki",
          h2: "Izrazi obraza in prepoznavanje čustev: na kaj gledati",
          blocks: [
            {
              t: "table",
              caption: "Na kaj gledati",
              head: ["Čustvo", "Znaki"],
              rows: [
                ["**Veselje** (iskreno)", "Lica se dvignejo, okoli oči se pojavijo gubice smeha. Vljuden nasmeh pogosto ostane samo na ustnicah."],
                ["**Presenečenje**", "Obrvi se dvignejo v lok, oči se široko odprejo, čeljust pade."],
                ["**Strah**", "Oči prav tako široko, a obrvi se stisnejo, ustnice pa raztegnejo vstran."],
                ["**Jeza**", "Obrvi navzdol in skupaj, ustnice trdno stisnjene."],
                ["**Gnus**", "Nos se naguba, zgornja ustnica se dvigne."],
                ["**Prezir**", "Enostranski: en kotiček ust se napne in dvigne."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Strah ali presenečenje?",
              text: "Pri obeh se oči široko odprejo. Glej obrvi: dvignjene v lok pomenijo presenečenje, stisnjene strah.",
            },
            shot("Ugani čustvo", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "obrazi",
          h2: "Obrazi, narisani s kodo: kako nastanejo",
          blocks: [
            {
              t: "p",
              text: "Obraze riše aplikacija sama, po gibih mišic, iz katerih je sestavljen vsak izraz, po **sistemu kodiranja obraznih gibov (FACS)**, ki ga uporabljajo raziskovalci. Tako igra lahko natančno nastavi, kako močan je izraz, in pokaže isto čustvo na obrazih različnih starosti in videza.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "čustev: šest klasičnih in prezir" },
                { value: "1", label: "od njih se vidi samo na eni strani obraza" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Kaj pa mikroizrazi?",
              text: "Kratek blisk obraza na visokih ravneh spominja na tako imenovane mikroizraze. Vendar je to vaja pozornosti do obrazov, ne »detektor laži«: po mimiki ni mogoče zanesljivo prepoznati, ali nekdo laže.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Se je prepoznavanja čustev mogoče naučiti?", a: "Z vajo ljudje pri takih nalogah izraze obraza prepoznajo hitreje in natančneje. V pravem pogovoru pa igrajo vlogo tudi kontekst, glas in drža telesa: igro vzemi kot trening pozornosti, ne kot test empatije." },
        { q: "Katera čustva so v igri?", a: "Veselje, žalost, jeza, strah, presenečenje, gnus in prezir, v različnih jakostih." },
        { q: "Je to test čustvene inteligence?", a: "Ni. Testi čustvene inteligence so vprašalniki o vedenju in odnosih. »Ugani čustvo« je igra prepoznavanja izrazov obraza." },
        { q: "Je igra brezplačna?", a: "To je igra Premium, del naročnine Premium. V Premium spada tudi »Empatija«, hitrejša igra o prijetnih in neprijetnih izrazih." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sledenje črtam ─────────────────────────
  {
    key: "line-tracing",
    slug: "sledenje-crtam",
    name: "Sledenje črtam",
    blurb: "Z očmi sledi eni črti skozi klobčič in poišči, kje se konča.",
    page: {
      title: "Sledenje črtam: vaja vidnega zaznavanja",
      description:
        "»Sledenje črtam«: samo z očmi sledi eni črti skozi klobčič in poišči, kje se konča. Vaja vidnega zaznavanja in pozornosti za odrasle.",
      h1: "Sledenje črtam samo z očmi",
      cluster: "sledenje črtam · vidno zaznavanje · zapletene črte",
      lead:
        "Levo števke, desno črke, v sredini pa klobčič črt, ki se križajo. Eni črti slediš samo z očmi in se dotakneš črke, na kateri se konča. Ni delovni list za predšolske otroke: na desetine križišč in štoparica.",
      howToPlay: [
        { title: "Poišči začetek", text: "Pod klobčičem se pojavi števka. Poišči njeno črto na levi." },
        { title: "Sledi z očmi", text: "Pojdi po črti skozi vsa križišča, brez prsta." },
        { title: "Dotakni se konca", text: "Dotakni se črke, pri kateri se črta konča." },
        { title: "Napreduj", text: "Na visokih ravneh je več črt, križišč in zank." },
      ],
      sections: [
        {
          id: "izvor",
          h2: "Od kod prihaja zamisel",
          blocks: [
            {
              t: "p",
              text: "Igra temelji na **Groffmanovem testu vidnega sledenja** (Groffman Visual Tracing Test), nalogi iz raziskav vida in pozornosti: s pogledom slediš črti v klobčiču brez pomoči prsta. Oči morajo ostati na eni poti, medtem ko jih na desetine drugih vleče stran.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Poskusi na papirju",
              text: "S svinčnikom nariši pet dolgih vijugastih črt, ki se čim pogosteje križajo, levo napiši števke, desno črke in prosi nekoga, naj samo z očmi pove, kje se konča črta 3. Nato zamenjajta vlogi. Hitro se pokaže, da so najtežja ostra križišča: prav tam je tudi v igri največ napak.",
            },
            {
              t: "p",
              text: "Na visokih ravneh pridejo zanke, v katerih se črta vrne skoraj tja, od koder je začela, in dolgi odseki, ki tečejo tik drug ob drugem. Takrat pomaga obdržati v glavi smer, v katero je črta nazadnje šla, in na vsakem križišču nadaljevati v isti smeri. Črta se v igri nikoli ne zlomi ostro brez razloga.",
            },
            shot("Sledenje črtam", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "nasveti",
          h2: "Kako ne izgubiti črte",
          blocks: [
            {
              t: "ul",
              items: [
                "**Na križišču upočasni.** Večina napak nastane tam, kjer se dve črti dotakneta pod ostrim kotom. Preden nadaljuješ, preveri, kam vodi tvoja.",
                "**Brez rok.** S prstom je lažje, in prav zato je ta igra o očeh.",
                "**Pot izgubljena? Začni znova.** Vrni se na začetek, namesto da ugibaš sredi klobčiča.",
              ],
            },
            {
              t: "p",
              text: "Hitrost pride sama. Prvi krogi gredo počasi, ker se oči učijo prepoznati pravo smer na vsakem križišču, po nekaj dneh pa pogled drsi zanesljiveje. Za pošteno primerjavo igraj ob istem času dneva in na isti napravi: majhen zaslon telefona je težji od tablice, ker so križišča gostejša. Na koncu kroga poglej število napak, ne le časa: natančnost je tu pomembnejša od hitrosti.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Še ena vaja samo za oči",
              text: "Schultejeva tabela: poišči števila od 1 do 25 po vrsti s perifernim vidom.",
              button: "Preizkusi na spletu",
            },
          ],
        },
      ],
      faq: [
        { q: "Kaj ta vaja vadi?", a: "Sledenje poti med motečimi elementi zahteva sledilne gibe oči in selektivno pozornost. Kot pri vsaki logični igri napreduješ predvsem v sami igri." },
        { q: "Zakaj ne slediti s prstom?", a: "S prstom je veliko lažje: drži mesto, medtem ko oči tavajo. Bistvo je, da pot drži samo pogled." },
        { q: "So to vaje vidnega zaznavanja za otroke?", a: "Delovni listi za predšolske otroke vadijo nekaj drugega. Ta igra je za odrasle: na desetine črt, ki se križajo, zanke in štoparica." },
        { q: "Je igra brezplačna?", a: "Da, to je ena od brezplačnih iger v Brainuri, brez oglasov." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (uganke s slikami) ─────────────────────────
  {
    key: "mathmoji",
    slug: "matematicne-uganke-s-slikami",
    name: "Mathmoji",
    blurb: "Računi s slikami: odkrij, koliko je vreden vsak simbol, in reši zadnjo vrstico.",
    page: {
      title: "Matematične uganke s slikami in emodžiji",
      description:
        "Matematične uganke s slikami za odrasle: odkrij število za vsakim simbolom in reši zadnji račun. Primer z rešitvijo in znane pasti.",
      h1: "Matematične uganke s slikami: igra »Mathmoji«",
      cluster: "matematične uganke s slikami · matematične uganke za odrasle · emodži uganke",
      lead:
        "Videti je tako: nekaj računov, v katerih namesto števil stojijo simboli. Odkrij, koliko je vredna katera sličica, in reši zadnjo vrstico. Take naloge krožijo po družbenih omrežjih; v Brainuri se igra imenuje »Mathmoji«.",
      howToPlay: [
        { title: "Glej", text: "Vsak simbol pomeni določeno število." },
        { title: "Rešuj korak za korakom", text: "Začni z računom z eno neznanko, nato vstavljaj." },
        { title: "Odgovori", text: "Reši zadnjo vrstico in izberi pravilen odgovor." },
      ],
      sections: [
        {
          id: "primer",
          h2: "Matematične uganke s slikami: primer z rešitvijo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Tu je samo ena vrsta simbola, zato je jabolko vredno **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dve banani = 18, zato je banana vredna **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Na višjih ravneh so računi zvitejši, načelo pa ostane enako: poiščeš vrstico z eno neznanko, zapišeš vrednost in greš naprej. Pomaga tudi upočasniti pri zadnji vrstici, ker prav tam večina ljudi zgreši: pogled preleti znak ali število sličic, roka pa že izbira pričakovani odgovor. Kratko preverjanje, dolgo dve sekundi, reši cel krog.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Enačbe s slikami: metoda v štirih korakih",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Poišči najpreprostejšo vrstico", text: "Tisto z eno vrsto simbola ali z dvema, od katerih enega že poznaš." },
                { title: "Zapiši vrednost", text: "V mislih ali na papir: 🍎 = 10. Ne zanašaj se na občutek." },
                { title: "Vstavi", text: "Najdeno vrednost vstavi v ostale vrstice: vsaka ima zdaj neznanko manj." },
                { title: "Še enkrat preberi zadnjo vrstico", text: "Pred izbiro odgovora preveri znake, število simbolov in kaj se pravzaprav sprašuje." },
              ],
            },
            {
              t: "p",
              text: "To je isti postopek kot pri sistemih enačb v šoli, le s sadjem in živalmi namesto x in y. Kdor gre korak za korakom, greši veliko manj od tistega, ki ugiba na oko.",
            },
          ],
        },
        {
          id: "pasti",
          h2: "Kako se izogniti pasti",
          blocks: [
            {
              t: "p",
              text: "Napačni odgovori niso naključni: izhajajo iz tipičnih napak. Prelahek odgovor se splača preveriti:",
            },
            {
              t: "ul",
              items: [
                "**zamenjan znak**: + prebran kot −;",
                "**pozabljen večkratnik**: simbol upoštevan enkrat namesto dvakrat;",
                "odgovor, **večji ali manjši za ena**;",
                "**zamenjani vrednosti** dveh simbolov.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Pri nekaterih nalogah je vprašanje obrnjeno: iščeš vrednost simbola ali manjkajoči znak v računu. Najprej preberi, kaj se sprašuje, nato računaj.",
            },
          ],
        },
        {
          id: "omrezja",
          h2: "Matematične uganke za odrasle: zakaj se tako delijo",
          blocks: [
            {
              t: "p",
              text: "Računi z emodžiji so videti kot šala, a gre za pravo algebro: vsak simbol je spremenljivka, rešitev pa je isto vstavljanje kot v šoli. Preproste sličice in zvita zadnja vrstica: zato se delijo in o rezultatu se razpravlja.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Moram dobro računati?", a: "Ne. Računi so preprosti, težavnost je v pozornem branju in logiki korak za korakom." },
        { q: "So to uganke za otroke?", a: "Prve ravni zmore vsak, pozneje pa pridejo zvitejše naloge za odrasle: pasti v odgovorih in obrnjena vprašanja." },
        { q: "Je »Mathmoji« brezplačen?", a: "To je igra Premium, del naročnine Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Igra kača (Računska kača) ─────────────────────────
  {
    key: "math-snake",
    slug: "igra-kaca",
    name: "Računska kača",
    blurb: "Vodi kačo do pravilnega rezultata: napačno število konča igro.",
    page: {
      title: "Igra kača z računi: Računska kača",
      description:
        "Igra kača z računi: vodi kačo do pravilnega rezultata, napačno število konča igro. Pravila in nasveti za »Računsko kačo«.",
      h1: "Igra kača z računi",
      cluster: "igra kača · računska kača · matematične igre",
      lead:
        "Klasična kača z eno spremembo: nad ploščo je račun, kača pa mora pojesti pravilen rezultat. Ko ugrizne napačno število, je konec. V Brainuri se igra imenuje »Računska kača«.",
      howToPlay: [
        { title: "Računaj", text: "Reši račun v oblačku." },
        { title: "Upravljaj", text: "S puščicami vodi kačo do pravilnega rezultata." },
        { title: "Brez napak", text: "Napačno število takoj konča igro." },
        { title: "Rast", text: "Vsak pravilen odgovor prinese nov račun in daljšo kačo. Skozi rob prideš na drugo stran, v rep pa ne smeš ugrizniti." },
      ],
      sections: [
        {
          id: "dve-nalogi",
          h2: "Računska kača: dve nalogi hkrati",
          blocks: [
            {
              t: "p",
              text: "Igra te sili, da hkrati računaš in načrtuješ pot. Ustaviti se in razmisliti ne moreš: kača se ves čas premika, zato mora odgovor priti, medtem ko upravljaš. Pozneje so računi težji, kača pa hitrejša in daljša.",
            },
            {
              t: "p",
              text: "Zato se tu pogosteje pokvari pot kot račun: medtem ko iščeš rezultat, moraš vedeti, kje sta glava in rep in katera pot do pravilnega števila je še prosta. Računanje v glavi in načrtovanje tekmujeta za isto pozornost. Med matematičnimi igrami je to ena redkih, kjer ni dovolj poznati rezultat: do njega moraš tudi priti.",
            },
            {
              t: "p",
              text: "Hitrost igre raste postopoma. Na prvih ravneh je dovolj časa, da izračunaš rezultat in šele nato zaviješ, plošča pa je skoraj prazna. Pozneje se na plošči pojavi več števil, ki so videti prepričljivo, na primer rezultat, večji za ena, ali rezultat napačne operacije, zato groba ocena ne pomaga več. Dolga kača zaseda vse več prostora in vsak ovinek je treba načrtovati nekaj polj vnaprej.",
            },
            {
              t: "compare",
              good: { title: "Se da popraviti", items: ["Slab ovinek", "Dolg ovinek naokoli", "Prehod skozi rob"] },
              bad: { title: "Konec igre", items: ["Pojesti napačno število", "Ugrizniti lastni rep"] },
            },
            shot("Računska kača", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "nasveti",
          h2: "Igra kača: nasveti",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najprej računaj, nato upravljaj", text: "Slab ovinek popraviš, napačnega števila ne." },
                { title: "Uporabi robove", text: "Izstopiti na eni strani in vstopiti na drugi je pogosto najkrajša pot." },
                { title: "Pazi na rep", text: "Ko kača raste, zavijaj tako, da ostane prostor za naslednji račun." },
              ],
            },
            {
              t: "p",
              text: "Dobra navada je pogledati celo ploščo takoj po novem računu: kje je pravilno število, kje so pasti in katera pot je najkrajša brez prehoda mimo napačnih števil. Kdor načrtuje prvi ovinek, preden kača krene proti njemu, se le redko znajde v slepi ulici.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Igra Premium",
              text: "Igre Premium so del naročnine Premium. Dober začetek je »Hitro računanje«, brezplačna vaja računanja na pamet.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kakšno računanje je v igri?", a: "Hitro računanje na pamet, ki med igro postaja težje." },
        { q: "V čem se razlikuje od navadne kače?", a: "Upravljanje je enako, prava »hrana« pa je samo ena: pravilen rezultat računa. Vsako drugo število konča igro, zato najprej računaj, nato upravljaj." },
        { q: "Je »Računska kača« brezplačna?", a: "To je igra Premium, del naročnine Premium. Brezplačna alternativa je »Hitro računanje«." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zrcalna pisava (Zrcalno branje) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "zrcalna-pisava",
    name: "Zrcalno branje",
    blurb: "Preberi zrcalno obrnjeno besedilo in odgovori na vprašanje.",
    page: {
      title: "Zrcalna pisava: kako jo brati hitreje",
      description:
        "Kratko besedilo v zrcalni pisavi ali na glavo, nato vprašanje. Zakaj se zrcalna pisava težko bere, kako jo brati hitreje in Leonardo da Vinci.",
      h1: "Zrcalna pisava: zrcaljeno in obrnjeno besedilo",
      cluster: "zrcalna pisava · zrcalno branje · branje nazaj",
      lead:
        "Kratko besedilo je zapisano zrcalno, kot da ga vidiš v ogledalu. Preberi ga, preden poteče čas, in odgovori na vprašanje. Igra ima sestro, »Branje na glavo«, v kateri je besedilo obrnjeno na glavo.",
      howToPlay: [
        { title: "Beri", text: "Pozorno preberi zrcaljeno besedilo. Časa imaš toliko, kolikor dovoli raven." },
        { title: "Odgovori", text: "Odgovori na vprašanje o prebranem." },
        { title: "Napreduj", text: "Na visokih ravneh se nekatere besede zameglijo, črke se zbližajo, besedilo pa se nagne." },
      ],
      sections: [
        {
          id: "zakaj-tezko",
          h2: "Zakaj se zrcalna pisava težko bere",
          blocks: [
            { t: "p", text: "Izkušen bralec prepozna celo besedo z enim pogledom. Ko besedilo prezrcališ, ta bližnjica izgine:" },
            {
              t: "ul",
              items: [
                "črke, kot so **b** in **d**, **p** in **q**, se spremenijo ena v drugo;",
                "znane oblike besed izginejo;",
                "oči morajo iti od desne proti levi.",
              ],
            },
            {
              t: "p",
              text: "Zrcalno branje zato sprva poteka počasi, podobno kot branje nazaj: bereš skoraj črko za črko in pospešuješ, ko ti zrcaljene oblike postajajo vsakdanje. Ker po besedilu pridejo vprašanja, ga razvozlati ni dovolj: vsebino moraš obdržati, medtem ko je pozornost na črkah.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Poskusi brez aplikacije",
              text: "Napiši svoje ime na papir, ga s popisano stranjo prisloni na okno ali pred ogledalo in zrcalno sliko preberi na glas. Nato isto z daljšim stavkom. Običajno gre prva beseda težko, po nekaj sekundah pa oko začne loviti zrcaljene črke: prav to igra vadi, le doma.",
            },
            shot("Zrcalno branje", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Od Leonarda da Vincija do te igre",
          blocks: [
            {
              t: "p",
              text: "Najbolj znan mojster zrcalne pisave je Leonardo da Vinci: svoje beležnice je polnil z zrcaljeno pisavo od desne proti levi.",
            },
            {
              t: "table",
              head: ["Igra", "Kako je besedilo obrnjeno", "Dostop"],
              rows: [
                ["**Branje na glavo**", "Na glavo", "Brezplačno"],
                ["**Ta igra**", "Zrcalno od leve proti desni", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Pri otrocih, ki se učijo pisati, sta obračanje črk in zrcalno pisanje običajna in večinoma minita sama. Če te to skrbi, se posvetuj s strokovnjakom (učiteljem, logopedom ali pediatrom): ta igra o tem ne pove ničesar.",
            },
          ],
        },
        {
          id: "nasveti",
          h2: "Zrcalno branje: kako hitreje",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Začni desno", text: "Poišči začetek vrstice in beri v blokih po dve ali tri besede." },
                { title: "Zanašaj se na smisel", text: "Ko je tema jasna, mnoge besede uganeš po prvih črkah." },
                { title: "Ne vračaj se", text: "Beri naprej: vprašanja se nanašajo na bistvo, ne na vsako besedo." },
              ],
            },
            {
              t: "cta",
              href: "/clanki/hitro-branje",
              title: "Kaj pa navadno branje?",
              text: "Kaj znanost pravi o hitrem branju in kako res brati hitreje brez izgube vsebine.",
              button: "Preberi članek",
            },
          ],
        },
      ],
      faq: [
        { q: "Ali ima smisel vaditi zrcalno branje?", a: "To je zabaven način, da samodejno veščino spet otežiš, z vajo pa bereš hitreje. Dokazov, da to na splošno izboljša branje ali mišljenje, ni: vzemi to kot izziv." },
        { q: "Kakšna je razlika do pisanja z zrcalno pisavo?", a: "To sta dve strani iste stvari: z zrcalno pisavo pišeš zrcaljeno kot Leonardo; tukaj tako besedilo bereš." },
        { q: "Je branje nazaj isto?", a: "Skoraj. Branje nazaj običajno pomeni brati besede od konca; tukaj je prezrcaljeno celo besedilo, zato so obrnjene tudi same črke." },
        { q: "So bralne igre brezplačne?", a: "»Branje na glavo« je brezplačno, ta igra pa spada v Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdonov test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdonov-test",
    name: "Bourdonov test",
    blurb: "Bourdonov test prečrtovanja kot igra: poišči in preštej vse cilje v mreži.",
    page: {
      title: "Bourdonov test na spletu: test pozornosti kot igra",
      description:
        "Bourdonov test kot igra pozornosti: štej črke, števke, pike na kocki ali ozvezdja. Od kod test izvira in kako se izogniti napakam.",
      h1: "Bourdonov test: klasičen test pozornosti kot igra",
      cluster: "Bourdonov test · test pozornosti · test koncentracije",
      lead:
        "Klasična naloga pozornosti kot igra: v Brainuri imaš mrežo, polno znakov, in en cilj. Pozorno preglej mrežo, preštej vsako pojavitev cilja in izberi pravilno število, preden poteče čas.",
      howToPlay: [
        { title: "Poglej cilj", text: "Nad mrežo je črka, števka, stran kocke ali ozvezdje." },
        { title: "Išči in štej", text: "Preštej vsako pojavitev cilja v mreži." },
        { title: "Izberi število", text: "Med odgovori izberi pravilno vsoto." },
        { title: "Na čas", text: "Odgovori, preden poteče čas. Na visokih ravneh so mreže polnejše, znaki pa bolj podobni." },
      ],
      sections: [
        {
          id: "nacini",
          h2: "Štirje načini",
          blocks: [
            {
              t: "table",
              head: ["Način", "Kaj šteješ", "Kje je težavnost"],
              rows: [
                ["**Črke**", "Ciljno črko", "Podobne črke, na primer b in d"],
                ["**Števke**", "Ciljno števko", "Podobne števke, na primer 6 in 9"],
                ["**Kocka**", "Eno stran kocke", "Ločiti pet in šest pik z enim pogledom"],
                ["**Ozvezdja**", "Vzorec zvezd", "Vzorci namesto znakov"],
              ],
            },
            shot("Bourdonov test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "kaj-je",
          h2: "Kaj je Bourdonov test",
          blocks: [
            {
              t: "p",
              text: "Naloga sega k francoskemu psihologu **Benjaminu Bourdonu**, ki je konec devetnajstega stoletja opisal poskus s prečrtovanjem črk. Njene različice, **testi prečrtovanja**, se v psihologiji še danes uporabljajo za ugotavljanje, kako vztrajna in selektivna je pozornost: kako enakomerno oseba pregleduje gradivo, ne da bi spregledala cilje ali jih štela dvakrat.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Igra, ne pregled",
              text: "Pri psihologu je to merilni instrument s strogim postopkom in normami. Tukaj je igra za vajo za odrasle: rezultat ničesar ne diagnosticira, motnjo pozornosti pa lahko oceni samo strokovnjak.",
            },
          ],
        },
        {
          id: "druzina",
          h2: "Test pozornosti in njegovi sorodniki: od črk do d2",
          blocks: [
            {
              t: "p",
              text: "Po Bourdonu so nastale številne podobne naloge. Vse imajo isto zgradbo: veliko gradiva za pregled, malo ciljev med podobnimi znaki in čas, ki teče.",
            },
            {
              t: "table",
              head: ["Naloga", "Kaj iščeš"],
              rows: [
                ["**Prečrtovanje črk**", "Eno ali dve črki v vrsticah tiskanih črk"],
                ["**Test d2**", "Črko d z dvema črticama med črkami d in p z drugačnim številom črtic"],
                ["**Ta igra**", "Črke, števke, strani kocke ali ozvezdja, ki jih šteješ namesto prečrtuješ"],
              ],
              note: "V psihologiji se te naloge dajejo po strogih pravilih; v igri služijo le za vajo.",
            },
          ],
        },
        {
          id: "brez-napak",
          h2: "Kako brez napak",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Drži trdno pot", text: "Vrstico za vrstico, kot pri branju. Skakanje po mreži je glavni vzrok spregledov in dvojnega štetja." },
                { title: "Štej sproti", text: "Vsoto drži med pregledom, namesto da jo poskušaš videti z enim pogledom." },
                { title: "Preveri podobne znake", text: "Hiter drugi pogled stane manj kot napačen odgovor." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Še ena klasična vaja pozornosti",
              text: "Stroopov test: izberi barvo, ne besede, in izmeri svoj Stroopov učinek.",
              button: "Preizkusi na spletu",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kaj meri test prečrtovanja?", a: "Vztrajno in selektivno pozornost: sposobnost dolgo in natančno iskati cilj med motečimi znaki. Igra služi vaji, ne merjenju." },
        { q: "Je to Bourdonov test, kot ga izvajajo psihologi?", a: "Ni. Psiholog uporabi standardizirano različico z natančnim postopkom in normami. Ta igra vzame le zamisel in je namenjena vaji za odrasle." },
        { q: "Je igra brezplačna?", a: "To je igra Premium, del naročnine Premium." },
      ],
      updated: U,
    },
  },
];
