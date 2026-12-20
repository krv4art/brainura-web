// Faqet e lojërave në shqip, pjesa e dytë (20.12.2026). Bërthamat — docs/growth/seo/pages/games/<key>.sq.md. Drejtimi «ju».
// «Lexim në pasqyrë» (mirror-reading) mungon: lojërat e leximit janë të fshehura në aplikacion për shqipen.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./sq-games";

const U = "2026-12-20";

export const SQ_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Gjarpri matematik (loja e gjarprit) ─────────────────────────
  {
    key: "math-snake",
    slug: "gjarpri-matematik",
    name: "Gjarpri matematik",
    blurb: "Drejtojeni gjarprin te përgjigjja e saktë: numri i gabuar e mbyll lojën.",
    page: {
      title: "Gjarpri matematik: loja e gjarprit me shembuj",
      description:
        "«Gjarpri matematik» është loja e gjarprit me shembuj: drejtojeni gjarprin te përgjigjja e saktë, numri i gabuar e mbyll lojën. Rregullat dhe këshilla.",
      h1: "Gjarpri matematik: loja e gjarprit me shembuj",
      cluster: "loja e gjarprit · Gjarpri matematik · lojë matematikore",
      lead:
        "Një dredhi e re te loja klasike e gjarprit: mbi fushën e lojës qëndron një shembull dhe gjarpri duhet të hajë përgjigjen e saktë. Nëse kafshoni numrin e gabuar, loja mbaron. Në aplikacionin Brainura kjo lojë e gjarprit quhet «Gjarpri matematik».",
      howToPlay: [
        { title: "Llogaritni", text: "Zgjidhni shembullin në flluskë." },
        { title: "Drejtoni", text: "Me tastet e shigjetave çojeni gjarprin te përgjigjja e saktë." },
        { title: "Pa gabime", text: "Numri i gabuar e mbyll lojën menjëherë." },
        { title: "Rrituni", text: "Çdo përgjigje e saktë sjell një shembull të ri dhe një gjarpër më të gjatë. Nga skaji dilni në anën tjetër, por bishtin tuaj nuk mund ta kafshoni." },
      ],
      sections: [
        {
          id: "dy-detyra",
          h2: "Loja e gjarprit me shembuj: dy detyra njëherësh",
          blocks: [
            {
              t: "p",
              text: "Loja ju detyron të llogaritni dhe të planifikoni rrugën njëherësh. Nuk mund të ndaloni për të menduar: gjarpri lëviz pa pushim, pra përgjigjja duhet të vijë ndërsa ju jepni drejtimin. Ndërsa përparoni, shembujt vështirësohen, ndërsa gjarpri shpejtohet dhe zgjatet.",
            },
            {
              t: "p",
              text: "Prandaj këtu prishet më shpesh rruga sesa shembulli: ndërsa kërkoni rezultatin, duhet të dini ku janë koka dhe bishti dhe cila rrugë drejt numrit të saktë është ende e hapur. Llogaritja me mend dhe planifikimi garojnë për të njëjtën vëmendje.",
            },
            {
              t: "compare",
              good: { title: "Mund të korrigjohet", items: ["Një kthesë e gabuar", "Një rrugë e gjatë rrotull", "Kalimi nga skaji"] },
              bad: { title: "Loja mbaron", items: ["Të hash numrin e gabuar", "Të kafshosh bishtin tënd"] },
            },
            shot("Gjarpri matematik", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "keshilla",
          h2: "Këshilla për këtë lojë të gjarprit",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Së pari llogaritni, pastaj drejtoni", text: "Një kthesë e gabuar korrigjohet, një numër i gabuar jo." },
                { title: "Përdorni skajet", text: "Të dalësh nga njëra anë dhe të hysh nga tjetra shpesh është rruga më e shkurtër." },
                { title: "Kujdes bishtin", text: "Ndërsa gjarpri rritet, bëjini kthesat në mënyrë që të mbetet vend për shembullin tjetër." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Lojë Premium",
              text: "Lojërat Premium janë pjesë e abonimit Premium. Një fillim i mirë — «Matematikë e shpejtë»: lojë matematikore falas dhe stërvitje e llogaritjes me mend.",
            },
          ],
        },
      ],
      faq: [
        { q: "Çfarë shembujsh ka?", a: "Shembuj të shpejtë llogaritjeje me mend që vështirësohen ndërsa loja përparon." },
        { q: "Si ndryshon nga loja e zakonshme e gjarprit?", a: "Drejtimi është i njëjtë, por «ushqimi» i saktë është vetëm një: përgjigjja e saktë e shembullit. Çdo numër tjetër e mbyll lojën, prandaj së pari llogaritni, pastaj drejtoni." },
        { q: "A është loja falas?", a: "Është lojë Premium, pjesë e abonimit Premium. Alternativa falas — «Matematikë e shpejtë»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Testi Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "testi-bourdon",
    name: "Testi Bourdon",
    blurb: "Prova e korrekturës e Bourdon-it si lojë: gjeni dhe numëroni të gjitha objektivat në tabelë.",
    page: {
      title: "Testi Bourdon: test i vëmendjes në formë loje",
      description:
        "Testi Bourdon si lojë vëmendjeje: numëroni shkronja, shifra, pikat e zarit ose yjësi. Origjina e testit, testi d2 i vëmendjes dhe si të shmangni gabimet.",
      h1: "Testi Bourdon: testi klasik i vëmendjes si lojë",
      cluster: "testi Bourdon · test i vëmendjes · testi d2 i vëmendjes",
      lead:
        "Testi Bourdon është forma e lojës e një testi klasik të vëmendjes: në aplikacionin Brainura keni një tabelë plot shenja dhe një objektiv. Shqyrtojeni me kujdes tabelën, numëroni çdo vend ku shfaqet objektivi dhe zgjidhni numrin e saktë para se të mbarojë koha.",
      howToPlay: [
        { title: "Shikoni objektivin", text: "Mbi tabelë qëndron një shkronjë, një shifër, një faqe e zarit ose një yjësi." },
        { title: "Gjeni dhe numëroni", text: "Numëroni çdo vend ku objektivi shfaqet në tabelë." },
        { title: "Zgjidhni numrin", text: "Zgjidhni shumën e saktë mes përgjigjeve." },
        { title: "Në kohë", text: "Përgjigjuni para se të mbarojë koha. Në nivelet e larta tabelat janë më të dendura dhe shenjat më të ngjashme." },
      ],
      sections: [
        {
          id: "menyrat",
          h2: "Katër mënyra",
          blocks: [
            {
              t: "table",
              head: ["Mënyra", "Çfarë numëroni", "Ku është vështirësia"],
              rows: [
                ["**Shkronja**", "Shkronja objektiv", "Shkronja të ngjashme si C dhe Ç ose E dhe Ë"],
                ["**Shifra**", "Shifra objektiv", "Shifra të ngjashme si 6 dhe 9"],
                ["**Zari**", "Një faqe e zarit", "T'i dallosh me një shikim pesë dhe gjashtë pikat"],
                ["**Yjësi**", "Një figurë yjesh", "Figura në vend të shenjave"],
              ],
            },
            shot("Testi Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "cfare-eshte",
          h2: "Çfarë është testi Bourdon?",
          blocks: [
            {
              t: "p",
              text: "Detyra mbështetet te psikologu francez **Benjamin Bourdon**, i cili në fund të shekullit XIX përshkroi një eksperiment ku shkreheshin shkronjat. Variantet e tij — **provat e korrekturës** — përdoren ende në psikologji për të parë sa e qëndrueshme dhe selektive është vëmendja e një njeriu: sa me kujdes e shqyrton materialin pa i humbur objektivat dhe pa i numëruar dy herë.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Është lojë, jo ekzaminim",
              text: "Në duart e psikologut është mjet matjeje që zhvillohet me procedurë të rreptë. Këtu, përkundrazi, është lojë stërvitjeje për të rritur: si test vëmendjeje rezultati nuk ka kuptim, ndërsa diagnozën për mungesën e vëmendjes e vendos vetëm specialisti.",
            },
          ],
        },
        {
          id: "familja",
          h2: "Nga shkrehja e shkronjave te testi d2 i vëmendjes: një familje testesh",
          blocks: [
            {
              t: "p",
              text: "Pas Bourdon-it janë krijuar shumë detyra të ngjashme. Të gjitha kanë të njëjtën strukturë: shumë material për të shqyrtuar, pak objektiva mes shenjave të ngjashme dhe një kohë që nuk ndalet.",
            },
            {
              t: "table",
              head: ["Detyra", "Çfarë kërkoni"],
              rows: [
                ["**Korrektura e shkronjave**", "Një ose dy shkronja mes radhëve të shkronjave të shtypura"],
                ["**Testi d2 i vëmendjes**", "Shkronjën d me dy viza mes shkronjave d dhe p me numër të ndryshëm vizash"],
                ["**Kjo lojë**", "Shkronja, shifra, faqe zari ose yjësi; numërim në vend të shkrehjes"],
              ],
              note: "Në psikologji këto detyra zhvillohen me rregulla të rrepta; në lojë janë vetëm për stërvitje.",
            },
          ],
        },
        {
          id: "pa-gabime",
          h2: "Si ta kaloni testin e vëmendjes pa gabime?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ndiqni një rrugë të qëndrueshme", text: "Rresht pas rreshti, si të lexonit. Kërcimi nëpër tabelë është shkaku i parë i harresave dhe i numërimit të dyfishtë." },
                { title: "Numëroni gjatë rrugës", text: "Në vend që ta shihni shumën me një shikim, numëroni ndërsa përparoni." },
                { title: "Kontrolloni shenjat e ngjashme", text: "Një shikim i dytë i shpejtë kushton më pak se një përgjigje e gabuar." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Edhe një ushtrim klasik për vëmendjen",
              text: "Testi Stroop: zgjidhni ngjyrën, jo fjalën, dhe matni efektin tuaj të interferencës.",
              button: "Provojeni online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Çfarë mat prova e korrekturës?", a: "Vëmendjen e qëndrueshme dhe selektive: aftësinë për të kërkuar gjatë dhe saktë një objektiv mes shenjave shpërqendruese. Versioni i lojës nuk është për matje, por për stërvitje." },
        { q: "Çfarë është testi d2 i vëmendjes?", a: "Një test korrekture i standardizuar nga familja e Bourdon-it: shënoni shkronjat d me dy viza mes shkronjave d dhe p me numër të ndryshëm vizash. E zhvillojnë specialistët; kjo lojë është diçka tjetër dhe është krijuar për të rritur." },
        { q: "Nga cila moshë bëhet testi Bourdon?", a: "Në psikologji, provat e korrekturës kanë forma dhe norma të veçanta për fëmijët dhe të rriturit, dhe i zgjedh specialisti. Kjo lojë është stërvitje për të rritur dhe nuk mbështetet në asnjë normë moshe." },
        { q: "A është kjo lojë falas?", a: "Është lojë Premium, pjesë e abonimit Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Katërkëndëshat (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Katërkëndëshat",
    blurb: "Enigma japoneze Shikaku: ndajeni rrjetën në drejtkëndësha sipas numrave.",
    page: {
      title: "Shikaku: rregullat e enigmës logjike dhe këshilla",
      description:
        "Shikaku është një enigmë logjike japoneze: ndajeni rrjetën në drejtkëndësha me sipërfaqe sa numri brenda tyre. Rregullat, këshillat dhe nivelet.",
      h1: "Shikaku: enigmë logjike me drejtkëndësha",
      cluster: "Shikaku · enigma logjike · enigma japoneze",
      lead:
        "Shikaku është një enigmë logjike japoneze: ndajeni rrjetën në drejtkëndësha në mënyrë që çdo drejtkëndësh të ketë saktësisht një numër dhe ky numër të jetë i barabartë me sipërfaqen e drejtkëndëshit. Vetëm numëroni katrorët, pjesa tjetër është logjikë. Në aplikacionin Brainura loja quhet «Katërkëndëshat».",
      howToPlay: [
        { title: "Vizatoni", text: "Për të vizatuar një drejtkëndësh, rrëshqitni gishtin mbi rrjetë." },
        { title: "Një numër në çdo pjesë", text: "Çdo drejtkëndësh ka saktësisht një numër." },
        { title: "Sipërfaqja = numri", text: "Numri i katrorëve është i barabartë me atë numër." },
        { title: "Mbulojini të gjitha", text: "Mbulojeni gjithë rrjetën pa boshllëqe dhe pa mbivendosje. Për të fshirë, prekni drejtkëndëshin." },
      ],
      sections: [
        {
          id: "figurat",
          h2: "Cilat drejtkëndësha lejon çdo numër?",
          blocks: [
            {
              t: "table",
              head: ["Numri", "Drejtkëndëshat e mundshëm", "Si ndihmon"],
              rows: [
                ["1", "1×1", "Gjithmonë një katror: vizatojeni menjëherë"],
                ["4", "1×4, 2×2, 4×1", "Tri figura, shpesh hyn vetëm njëra"],
                ["5, 7 (numra të thjeshtë)", "1×5, 5×1 · 1×7, 7×1", "Vetëm shirita të drejtë: më së shumti dy drejtime"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Katër figura: prisni derisa të qartësohen fqinjët"],
              ],
            },
            shot("Katërkëndëshat", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "zgjidhja",
          h2: "Si luhet dhe si zgjidhet Shikaku?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Filloni nga e dukshmja", text: "Njëshat dhe numrat në qoshe ose të shtrënguar mes numrave të tjerë shpesh kanë vetëm një figurë të mundshme." },
                { title: "Shikoni katrorët bosh", text: "Nëse një katror mund ta arrijë vetëm drejtkëndëshi i një numri, ai katror i përket atij. Shpesh ky është çelësi i një enigme të vështirë." },
                { title: "Përdorni numrat e thjeshtë", text: "5 ose 7 janë gjithmonë shirit i drejtë: kontrolloni më së shumti dy drejtime." },
                { title: "Kontrolloni pas çdo lëvizjeje", text: "Çdo drejtkëndësh ua pakëson mundësitë fqinjëve. Shikoni cilët numra pranë janë qartësuar tashmë." },
              ],
            },
          ],
        },
        {
          id: "enigma-japoneze",
          h2: "Enigma japoneze: nivelet dhe origjina",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "rrjetat e para, shumë sinjale" },
                { value: "10×10", label: "rrjetat më të mëdha, më pak sinjale" },
                { value: "1", label: "zgjidhje në çdo enigmë, pa hamendje" },
              ],
            },
            {
              t: "p",
              text: "Rrjetat rriten duke kaluar nëpër 6×6, 7×7 dhe 8×8 deri në 9×9 dhe 10×10. Enigma vjen nga Japonia, e cila e bëri të njohur me revistat e enigmave logjike; në botë njihet si **Shikaku** («ndaje në katërkëndësha»), ndërsa në aplikacionin Brainura me emrin «Katërkëndëshat».",
            },
            {
              t: "callout",
              kind: "note",
              title: "Mos e ngatërroni me Shikamaru Nara nga «Naruto»",
              text: "Në kërkim, emri «Shikaku» ngatërrohet me personazhet e animes «Naruto». Këtu bëhet fjalë për një enigmë me numra që zgjidhet me laps e letër.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Cilat janë rregullat e Shikaku-së?", a: "Ndajeni rrjetën në drejtkëndësha në mënyrë që çdo drejtkëndësh të ketë saktësisht një numër dhe sipërfaqja të jetë e barabartë me atë numër. Çdo katror i përket vetëm një drejtkëndëshi." },
        { q: "A duhet të hamendësoj?", a: "Jo. Çdo enigmë në aplikacionin Brainura ka saktësisht një zgjidhje dhe ajo gjendet vetëm me logjikë." },
        { q: "Cilat enigma logjike i ngjajnë Shikaku-së?", a: "Sudoku dhe kakuro janë nga e njëjta familje enigmash me numra që zgjidhen në rrjetë. Sudoku është edhe në aplikacionin Brainura." },
        { q: "A është «Katërkëndëshat» falas?", a: "Është lojë Premium, pjesë e abonimit Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gjej emocionin (njohja e emocioneve) ─────────────────────────
  {
    key: "read-the-face",
    slug: "njohja-e-emocioneve",
    name: "Gjej emocionin",
    blurb: "Emërtoni emocionin në fytyrë: nga buzëqeshja e gjerë te përbuzja e çastit.",
    page: {
      title: "Njohja e emocioneve: lojë me shprehjet e fytyrës",
      description:
        "Loja «Gjej emocionin»: njihni emocionet te shprehjet e fytyrës, nga buzëqeshja e gjerë te përbuzja, dhe mësoni t'i dalloni ato që ngjajnë me njëra-tjetrën.",
      h1: "Njohja e emocioneve: lojë me emocionet e fytyrës",
      cluster: "njohja e emocioneve · shprehjet e fytyrës · mikroshprehjet",
      lead:
        "Parimi është i thjeshtë: shfaqet një fytyrë dhe ju emërtoni emocionin që shpreh. Në nivelet e larta shprehjet e fytyrës bëhen më të holla, shfaqen për një pjesë sekonde ose shihni vetëm sytë. Kështu e stërvitni njohjen e emocioneve në raunde të shkurtra.",
      howToPlay: [
        { title: "Shikoni", text: "Shfaqet një fytyrë. Prekni emocionin që tregon." },
        { title: "Përgjigjuni shpejt", text: "Sa më shpejt të përgjigjeni, aq më shumë pikë merrni për çdo fytyrë." },
        { title: "Mësoni nga gabimet", text: "Gabuat? Fytyra shfaqet me shprehjen e plotë dhe ndizet emri i saktë." },
        { title: "Rrituni", text: "Emocionet bëhen më të holla, përgjigjet më të ngjashme. Ndërsa përparoni, fytyra shfaqet vetëm për një çast, ndonjëherë vetëm sytë." },
      ],
      sections: [
        {
          id: "njohja-e-emocioneve",
          h2: "Njohja e emocioneve: si t'i dalloni shprehjet e fytyrës?",
          blocks: [
            {
              t: "table",
              caption: "Shprehjet e fytyrës: çfarë të shikoni",
              head: ["Emocioni", "Shenjat"],
              rows: [
                ["**Gëzimi** (i sinqertë)", "Faqet ngrihen, rreth syve krijohen rrudhat «këmbë pate». Buzëqeshja e mirësjelljes shpesh mbetet vetëm te buzët."],
                ["**Habia**", "Vetullat ngrihen si hark, sytë hapen shumë, nofulla bie."],
                ["**Frika**", "Sytë përsëri hapen shumë, por vetullat afrohen me njëra-tjetrën, buzët tërhiqen anash."],
                ["**Zemërimi**", "Vetullat ulen dhe vrenjten, buzët shtrëngohen fort."],
                ["**Neveria**", "Hunda rrudhet, buza e sipërme ngrihet."],
                ["**Përbuzja**", "E njëanshme: njëri cep i buzës tërhiqet dhe ngrihet."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Frikë apo habi?",
              text: "Te të dyja sytë hapen shumë. Shikoni vetullat: nëse ngrihen si hark — habi, nëse afrohen me njëra-tjetrën — frikë.",
            },
            shot("Gjej emocionin", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "fytyrat",
          h2: "Fytyra të vizatuara me kod: si krijohen?",
          blocks: [
            {
              t: "p",
              text: "Fytyrat i vizaton vetë aplikacioni — duke u nisur nga lëvizjet e muskujve që krijojnë çdo shprehje, sipas **Sistemit të Kodimit të Veprimeve të Fytyrës (FACS)** që përdorin kërkuesit. Kështu loja mund ta rregullojë saktë sa e fortë është shprehja dhe ta tregojë të njëjtin emocion në fytyra me mosha dhe pamje të ndryshme.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocione: gjashtë klasiket plus përbuzja" },
                { value: "1", label: "prej tyre shfaqet vetëm në njërën anë të fytyrës" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Po mikroshprehjet?",
              text: "Në nivelet e larta, shfaqja e shkurtër e fytyrës të kujton të ashtuquajturat mikroshprehje. Por kjo është stërvitje e vëmendjes ndaj fytyrave, jo «detektor gënjeshtrash»: nga mimika nuk mund të përcaktohet me siguri nëse dikush gënjen.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "A mund të mësohet njohja më e mirë e emocioneve?", a: "Me stërvitje, njerëzit i njohin më shpejt dhe më saktë shprehjet e fytyrës në detyra të tilla. Në një bisedë reale kanë rëndësi edhe konteksti, zëri dhe qëndrimi i trupit: shikojeni lojën si stërvitje vëmendjeje, jo si test empatie." },
        { q: "Cilat emocione ka loja?", a: "Gëzimi, trishtimi, zemërimi, frika, habia, neveria dhe përbuzja — me intensitet të ndryshëm." },
        { q: "A është ky test i inteligjencës emocionale?", a: "Jo. Testet e inteligjencës emocionale janë pyetësorë për sjelljen dhe marrëdhëniet. «Gjej emocionin» është lojë për njohjen e shprehjeve të fytyrës." },
        { q: "A është loja falas?", a: "Është lojë Premium, pjesë e abonimit Premium. Edhe «Empati», një lojë më e shpejtë me shprehje të këndshme dhe të pakëndshme, është pjesë e Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Vizatim në pasqyrë ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "vizatim-ne-pasqyre",
    name: "Vizatim në pasqyrë",
    blurb: "Vizatoni gjysmën e dytë të figurës simetrike me boshtin.",
    page: {
      title: "Vizatim në pasqyrë: vizatoni gjysmën simetrike të figurës",
      description:
        "Vizatim në pasqyrë, lojë e të menduarit hapësinor: plotësoni gjysmën simetrike të figurës katror pas katrori. Rregulli i simetrisë, nivelet dhe këshilla.",
      h1: "Vizatim në pasqyrë: plotësoni figurën simetrike",
      cluster: "vizatim në pasqyrë · simetria pasqyrore · të menduarit hapësinor",
      lead:
        "Në këtë lojë gjysma e figurës qëndron në rrjetë. Vizatoni gjysmën tjetër: njësoj si pasqyrimi në një pasqyrë të vendosur mbi boshtin me vija — me gisht, katror pas katrori.",
      howToPlay: [
        { title: "Filloni nga boshti", text: "Prekni pikën e nisjes mbi vijën me ndërprerje." },
        { title: "Vizatoni", text: "Lëvizni gishtin. Vija mbetet e drejtë, kur ndryshon drejtimi qoshja fiksohet." },
        { title: "Korrigjoni me kujdes", text: "Kthimi mbrapsht mbi vijën tuaj e fshin atë, por çdo qoshe e fshirë kushton saktësi." },
        { title: "Fundi", text: "Arrini te rrethi i fundit dhe shihni sa saktë doli gjysma." },
      ],
      sections: [
        {
          id: "pse-veshtire",
          h2: "Pse vizatimi i gjysmës simetrike është më i vështirë se sa duket?",
          blocks: [
            {
              t: "p",
              text: "Pasqyra ndërron të djathtën me të majtën, por lartin dhe poshtën i lë në vend. Dora do ta kopjojë figurën ashtu siç është, prandaj çdo kthesë është një vendim i vogël: drejt boshtit apo larg tij? Sa më shumë të largohet vija nga boshti, aq më lehtë humbet largësia: një gabim prej një katrori te qoshja e parë e mbani deri në fund.",
            },
            {
              t: "table",
              head: ["Niveli", "Çfarë shihni ndërsa vizatoni"],
              rows: [
                ["1–10", "Rruga e saktë — si gjurmë e zbehtë"],
                ["11+", "Asgjë: vizatoni verbërisht, zgjidhja shfaqet në fund"],
                ["Më lart", "Më shumë qoshe dhe më shumë pjesë të veçanta në figurë"],
              ],
            },
            shot("Vizatim në pasqyrë", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetria-pasqyrore",
          h2: "Simetria pasqyrore: rregulli në tri rreshta",
          blocks: [
            {
              t: "p",
              text: "Simetria pasqyrore është kudo: krahët e fluturës, fasada e shumë ndërtesave, gjethja, fytyra jonë, edhe pse kurrë nuk është krejt simetrike. Meqë e shohim vazhdimisht, përsëritja e saj duket e lehtë. Truri e njeh menjëherë një figurë simetrike, por ndërtimi i saj pikë pas pike është tjetër punë: duhen matur largësitë dhe përmbysur drejtimet me mend.",
            },
            {
              t: "table",
              head: ["Te modeli", "Te gjysma që vizatoni"],
              rows: [
                ["Dy katrorë majtas boshtit", "Dy katrorë djathtas boshtit"],
                ["Vijë që shkon djathtas-lart", "Vijë që shkon majtas-lart"],
                ["Qoshe lart", "Qoshe në të njëjtën lartësi"],
              ],
              note: "Largësitë deri te boshti mbeten të njëjta, drejtimet horizontale përmbysen, lartësia nuk ndryshon.",
            },
          ],
        },
        {
          id: "keshilla",
          h2: "Këshilla për ta vizatuar saktë gjysmën e dytë",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ndiqeni fillimisht me sy", text: "Një shikim te modeli para se të filloni i pakëson fshirjet më vonë." },
                { title: "Mos hamendësoni, numëroni katrorët", text: "Çdo qoshe e pasqyruar është po aq larg boshtit sa origjinali." },
                { title: "Nga qoshja te qoshja", text: "Gjeni qoshen tjetër të modelit, pasqyrojani vendin dhe vetëm pastaj hiqeni vijën." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nuk vizatoni vetë pasqyrën",
              text: "Kur kërkoni me këto fjalë, shpesh dalin vizatime me laps të një pasqyre. Këtu qëllimi nuk është të vizatoni pasqyrën, por të plotësoni pasqyrimin e figurës. Edhe testi i pasqyrës në laborator është ndryshe: atje ndiqni një figurë duke e parë dorën tuaj vetëm në pasqyrë.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Çfarë stërvit kjo lojë?", a: "Të menduarit hapësinor: mbajtjen dhe rrotullimin e një figure me mend. Është stërvitje argëtuese pikërisht e kësaj aftësie; premtimet për dobi të mëdha për trurin studimet nuk i konfirmojnë." },
        { q: "A është e njëjtë me vizatimin me dy duar njëherësh?", a: "Jo. Vizatimi me dy duar njëherësh është koordinim: për këtë aplikacioni Brainura ka lojën «Vizatim sinkron». Këtu një dorë vizaton gjysmën simetrike." },
        { q: "A është ky testi i pasqyrës?", a: "Jo. Te testi klasik kaloni mbi një figurë duke e ndjekur dorën në pasqyrë. Këtu dorën e shihni normalisht dhe gjysmën e pasqyruar e vizatoni vetë." },
        { q: "A është loja falas?", a: "Është lojë Premium, pjesë e abonimit Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (enigma matematikore me figura) ─────────────────────────
  {
    key: "mathmoji",
    slug: "enigma-me-figura",
    name: "Mathmoji",
    blurb: "Shembuj me figura: gjeni vlerën e çdo simboli dhe zgjidhni rreshtin e fundit.",
    page: {
      title: "Enigma matematikore me figura: shembuj me emoji",
      description:
        "Enigma matematikore me figura për të rritur: gjeni numrin pas çdo simboli dhe zgjidhni shembullin e fundit. Një shembull me përgjigje dhe kurthet e njohura.",
      h1: "Enigma me figura: loja «Mathmoji»",
      cluster: "enigma me figura · shembuj me fruta · enigma me emoji",
      lead:
        "Disa shembuj ku simbolet zëvendësojnë numrat. Gjeni vlerën e çdo figure dhe zgjidhni rreshtin e fundit. Enigma të tilla me figura qarkullojnë në rrjetet sociale; në aplikacionin Brainura loja quhet «Mathmoji».",
      howToPlay: [
        { title: "Shikoni", text: "Çdo simbol tregon një numër të caktuar." },
        { title: "Zgjidhni hap pas hapi", text: "Filloni nga një shembull me një të panjohur, pastaj zëvendësoni." },
        { title: "Përgjigjuni", text: "Zgjidhni rreshtin e fundit dhe zgjidhni përgjigjen e saktë." },
      ],
      sections: [
        {
          id: "shembull",
          h2: "Enigma me figura: shembull me përgjigje",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Ka vetëm një lloj simboli, pra një mollë është **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dy banane = 18, pra një banane është **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Metoda në katër hapa",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Gjeni rreshtin më të lehtë", text: "Rreshtin me një lloj simboli ose ku njërin nga dy simbolet e dini tashmë." },
                { title: "Shkruani vlerën", text: "Me mend ose në letër: 🍎 = 10. Mos iu besoni ndjesive." },
                { title: "Zëvendësoni", text: "Vendoseni vlerën e gjetur te rreshtat e tjerë: tani çdo rresht ka një të panjohur më pak." },
                { title: "Rilexoni rreshtin e fundit", text: "Para se të zgjidhni përgjigjen, kontrolloni shenjat, numrin e simboleve dhe çfarë pyetet." },
              ],
            },
            {
              t: "p",
              text: "Kjo është e njëjta qasje si sistemi i ekuacioneve në shkollë; vetëm se në vend të x dhe y ka fruta dhe kafshë. Kush ecën hap pas hapi gabon shumë më pak se kush hamendëson me sy.",
            },
          ],
        },
        {
          id: "kurthet",
          h2: "Si të mos bini në kurthet e shembujve me fruta",
          blocks: [
            {
              t: "p",
              text: "Përgjigjet e gabuara nuk janë të rastësishme: merren nga gabimet tipike. Një përgjigje tepër e lehtë ia vlen të kontrollohet:",
            },
            {
              t: "ul",
              items: [
                "**shenjë e ngatërruar**: të lexosh − në vend të +;",
                "**shumëzues i harruar**: të numërosh një herë simbolin që është dy herë;",
                "përgjigje me **një më shumë ose një më pak**;",
                "**vlera të ngatërruara** të dy simboleve.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Në disa enigma pyetja është e kundërt: atëherë pyetet vlera e një simboli ose shenja që mungon në shembull. Së pari lexoni çfarë pyetet, pastaj llogaritni.",
            },
          ],
        },
        {
          id: "rrjetet-sociale",
          h2: "Pse ndahen kaq shumë këto enigma?",
          blocks: [
            {
              t: "p",
              text: "Shembuj të tillë duken si shaka, por janë algjebër e vërtetë: çdo simbol është një ndryshore, ndërsa zgjidhja është po ajo metodë e zëvendësimit si në shkollë. Figura të thjeshta dhe një rresht i fundit dinak: pikërisht për këtë ndahen dhe përgjigjja ngjall debat.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "A duhet ta di mirë matematikën?", a: "Jo. Shembujt janë të thjeshtë, vështirësia është te leximi i kujdesshëm dhe te logjika hap pas hapi." },
        { q: "A janë këto enigma për fëmijë?", a: "Nivelet e para i kalon kushdo, më pas vijnë enigma më dinake të krijuara për të rritur: kurthe te përgjigjet dhe pyetje të kundërta." },
        { q: "A është «Mathmoji» falas?", a: "Është lojë Premium, pjesë e abonimit Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ndiqni vijën ─────────────────────────
  {
    key: "line-tracing",
    slug: "ndiqni-vijen",
    name: "Ndiqni vijën",
    blurb: "Ndiqni me sy një vijë mes vijave të ngatërruara dhe gjeni ku mbaron.",
    page: {
      title: "Ndiqni vijën: stërvitje e perceptimit vizual për të rritur",
      description:
        "«Ndiqni vijën»: ndiqeni me sy një vijë mes vijave të ngatërruara dhe gjeni ku mbaron. Stërvitje e perceptimit vizual dhe e vëmendjes për të rritur.",
      h1: "Ndiqni vijën: ndiqeni me sy një vijë të vetme",
      cluster: "ndiqni vijën · perceptimi vizual · labirint vijash",
      lead:
        "Majtas numra, djathtas shkronja, në mes një lëmsh vijash që kryqëzohen. Ndiqeni një vijë vetëm me sy dhe prekni shkronjën ku mbaron. Kjo nuk është një detyrë me vija për parashkollorët: ka dhjetëra kryqëzime dhe kohëmatës.",
      howToPlay: [
        { title: "Gjeni fillimin", text: "Nën lëmsh shfaqet një numër. Gjeni vijën e tij në anën e majtë." },
        { title: "Ndiqni me sy", text: "Ndiqeni vijën pa gisht, duke kaluar nëpër të gjitha kryqëzimet." },
        { title: "Prekni fundin", text: "Prekni shkronjën ku mbaron vija." },
        { title: "Rrituni", text: "Në nivelet e larta ka më shumë vija, kryqëzime dhe laqe." },
      ],
      sections: [
        {
          id: "origjina",
          h2: "Nga vjen kjo ide?",
          blocks: [
            {
              t: "p",
              text: "Loja mbështetet te një detyrë nga kërkimet për shikimin dhe vëmendjen — **testi i ndjekjes vizuale i Groffman-it**: ndiqni me shikim një vijë në lëmsh pa përdorur gishtin. Ndërsa dhjetëra vija të tjera përpiqen t'jua shpërqendrojnë vëmendjen, sytë duhet të qëndrojnë në një rrugë.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Provojeni në letër",
              text: "Me laps vizatoni pesë vija të gjata e të lakuara që kryqëzohen sa më shumë, shkruani numra majtas dhe shkronja djathtas, dhe kërkojini dikujt t'ju thotë vetëm me sy ku mbaron vija numër 3. Pastaj ndërroni rolet. Do ta shihni menjëherë se kryqëzimet e mprehta janë vendet më të vështira: edhe në lojë shumica e gabimeve janë pikërisht aty.",
            },
            shot("Ndiqni vijën", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "keshilla",
          h2: "Ndiqni vijën: si të mos e humbni?",
          blocks: [
            {
              t: "ul",
              items: [
                "**Ngadalësoni te kryqëzimet.** Shumica e gabimeve ndodhin aty ku dy vija takohen në kënd të mprehtë. Para se të vazhdoni, kontrolloni ku shkon vija.",
                "**Pa dorë.** Me gisht është shumë më lehtë, pikërisht për këtë kjo lojë është me sytë tuaj.",
                "**E humbët vijën? Filloni nga e para.** Në vend që të hamendësoni në mes të lëmshit, kthehuni te fillimi.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Edhe një ushtrim vetëm për sytë",
              text: "Tabela Schulte: gjeni me radhë numrat nga 1 deri në 25 me shikimin periferik.",
              button: "Provojeni online",
            },
          ],
        },
      ],
      faq: [
        { q: "Çfarë zhvillon ky ushtrim?", a: "Është stërvitje e perceptimit vizual: ndjekja e një vije mes vijave shpërqendruese kërkon lëvizjet ndjekëse të syrit dhe vëmendje selektive. Si në çdo lojë për trurin, përparoni kryesisht te vetë loja." },
        { q: "Pse nuk mund ta ndjek vijën me gisht?", a: "Me gisht është shumë më lehtë: kur sytë rrëshqasin, gishti e mban vendin. Qëllimi është ta mbani rrugën vetëm me shikim." },
        { q: "A është kjo detyrë me vija për fëmijë?", a: "Fletët e perceptimit vizual për parashkollorët stërvitin diçka tjetër. Kjo lojë është për të rritur: dhjetëra vija që kryqëzohen, laqe dhe kohëmatës." },
        { q: "A është kjo lojë falas?", a: "Po, është një nga lojërat falas të aplikacionit Brainura dhe nuk ka reklama." },
      ],
      updated: U,
    },
  },
];
