// Страницы игр на isiZulu, часть 2 (27.12.2026). Обращение «wena». «Зеркального чтения» (mirror-reading) нет: текстов на зулу нет.
// Рядом с зулусским названием игры — английское: так она подписана в приложении (языка zu там нет).

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./zu-games";

const U = "2026-12-27";

export const ZU_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Onxande (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Onxande",
    blurb: "Iphazili yaseJapane i-Shikaku: hlukanisa igridi ibe onxande ngokwezinombolo.",
    page: {
      title: "I-Shikaku: imithetho yephazili yonxande",
      description:
        "I-Shikaku iyiphazili yaseJapane yokucabanga: hlukanisa igridi ibe onxande abanobukhulu obulingana nenombolo engaphakathi. Imithetho, amacebiso namaleveli.",
      h1: "I-Shikaku: iphazili yokucabanga yonxande",
      cluster: "Shikaku · amaphazili okucabanga · amaphazili aseJapane",
      lead:
        "I-Shikaku iyiphazili yaseJapane yokucabanga: hlukanisa igridi ibe onxande ukuze unxande ngamunye abe nenombolo eyodwa ncamashi, futhi leyo nombolo ilingane nenani lezikwele zakhe. Ubala izikwele kuphela, konke okunye ukucabanga. Ku-Brainura umdlalo ubizwa ngo-“Quarters”.",
      howToPlay: [
        { title: "Dweba", text: "Hudula umunwe phezu kwegridi ukuze udwebe unxande." },
        { title: "Inombolo eyodwa", text: "Kunxande ngamunye kunenombolo eyodwa ncamashi." },
        { title: "Ubukhulu = inombolo", text: "Inani lezikwele lilingana nenombolo." },
        { title: "Gcwalisa konke", text: "Mboza igridi yonke ngaphandle kwezikhala nokugqagqana. Thepha unxande ukuze umsuse." },
      ],
      sections: [
        {
          id: "izimo",
          h2: "Yibaphi onxande abavunyelwa yinombolo ngayinye",
          blocks: [
            {
              t: "table",
              head: ["Inombolo", "Onxande abangenzeka", "Kusiza kanjani"],
              rows: [
                ["1", "1×1", "Njalo isikwele esisodwa: sidwebe ngokushesha"],
                ["4", "1×4, 2×2, 4×1", "Izimo ezintathu, kuvame ukungena esisodwa"],
                ["5, 7 (izinombolo eziyi-prime)", "1×5, 5×1 · 1×7, 7×1", "Imigqa eqondile kuphela: izinhlangothi ezimbili ubuningi"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Izimo ezine: linda omakhelwane baxazululwe"],
              ],
            },
            shot("Quarters", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "ukuxazulula",
          h2: "Uyixazulula kanjani i-Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Qala ngokusobala", text: "O-1 nezinombolo ezisemakhoneni noma ezicindezelwe phakathi kwezinye zivame ukuba nesimo esisodwa kuphela." },
                { title: "Bheka izikwele ezingenalutho", text: "Uma isikwele singafinyelelwa unxande wenombolo eyodwa kuphela, singesaleyo nombolo. Lokhu kuvame ukuvula iphazili enzima." },
                { title: "Sebenzisa izinombolo eziyi-prime", text: "U-5 noma u-7 uhlala engumugqa oqondile: uhlola izinhlangothi ezimbili ubuningi." },
                { title: "Hlola ngemva komnyakazo ngamunye", text: "Unxande ngamunye ususa izinketho zomakhelwane. Bheka ukuthi yiziphi izinombolo eziseduze esezinesimo esisodwa." },
              ],
            },
          ],
        },
        {
          id: "amaphazili",
          h2: "Amaphazili okucabanga: amaleveli nomsuka",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "amagridi okuqala, izinkomba eziningi" },
                { value: "10×10", label: "amagridi amakhulu, izinkomba ezimbalwa" },
                { value: "1", label: "isixazululo ngephazili, ngaphandle kokuqagela" },
              ],
            },
            {
              t: "p",
              text: "Amagridi akhula edlula ku-6×6, 7×7 no-8×8 aze afike ku-9×9 no-10×10. Le phazili ivela eJapane, lapho omagazini bamaphazili bayenza yaduma; igama layo lisho “ukuhlukanisa ngezikwele”.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Akuyena u-Shikaku we-Naruto",
              text: "Uma usesha leli gama, kuvela nomlingiswa wochungechunge lwe-anime i-Naruto. Akahlangene nale phazili: lapha kukhulunywa ngonxande nezinombolo.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ithini imithetho ye-Shikaku?", a: "Hlukanisa igridi ibe onxande ukuze ngamunye abe nenombolo eyodwa ncamashi, nobukhulu bakhe bulingane naleyo nombolo. Isikwele ngasinye singesikanxande othile." },
        { q: "Kufanele ngiqagele?", a: "Cha. Iphazili ngayinye ku-Brainura inesixazululo esisodwa ncamashi osithola ngokucabanga." },
        { q: "Yimaphi amaphazili afana nale?", a: "I-sudoku ne-kakuro zingezomndeni ofanayo wamaphazili ezinombolo egridini. I-sudoku nayo ikhona ku-Brainura." },
        { q: "Umahhala?", a: "Lona umdlalo we-Premium, uyingxenye yokubhaliselwe kwe-Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ukudweba Esibukweni ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "ukudweba-esibukweni",
    name: "Umdwebo Wesibuko",
    blurb: "Dweba enye ingxenye yesithombe, efana nengxenye yokuqala njengasesibukweni.",
    page: {
      title: "Ukudweba esibukweni (mirror drawing): imithetho",
      description:
        "Ukudweba esibukweni (mirror drawing) njengomdlalo: dweba enye ingxenye yesithombe isikwele ngesikwele. Umthetho we-symmetry, amaleveli namacebiso.",
      h1: "Ukudweba esibukweni: qedela isithombe",
      cluster: "ukudweba esibukweni · mirror drawing · symmetry",
      lead:
        "Ingxenye yesithombe isegridini. Dweba enye ingxenye: umfanekiso oqondile njengokungathi isibuko simi emgqeni wamachashazi, ngomunwe wakho, isikwele ngesikwele. Ku-Brainura umdlalo ubizwa ngo-“Mirror Drawing”.",
      howToPlay: [
        { title: "Qala emgqeni wesibuko", text: "Thepha indawo yokuqala emgqeni wamachashazi." },
        { title: "Dweba", text: "Hambisa umunwe. Umugqa uhlala uqondile, ikhona livaleka uma ushintsha uhlangothi." },
        { title: "Lungisa ngokucophelela", text: "Uma ubuyela emgqeni wakho uyasuleka, kodwa ikhona ngalinye elisuliwe lehlisa ukunemba." },
        { title: "Umgomo", text: "Finyelela endilingeni yokugcina ubone ukuthi ingxenye yakho inembe kangakanani." },
      ],
      sections: [
        {
          id: "kungani-kunzima",
          h2: "Kungani kunzima kunalokho okubonakalayo",
          blocks: [
            {
              t: "p",
              text: "Isibuko sishintsha kwesokunxele nakwesokudla, kodwa asithinti phezulu naphansi. Isandla sakho sifuna ukukopisha isimo nje, ngakho ukujika ngakunye kuyisinqumo esincane: uya ngasemgqeni wesibuko noma uyasuka kuwo? Lapho umugqa ukude nesibuko, kulula ukulahlekelwa ibanga: iphutha lesikwele esisodwa ekhoneni lokuqala likulandela kuze kube sekugcineni.",
            },
            {
              t: "table",
              head: ["Ileveli", "Okubonayo ngenkathi udweba"],
              rows: [
                ["1–10", "Indlela efanele ngomkhondo ofiphele"],
                ["11+", "Lutho: udweba ungaboni, isixazululo sivela ekugcineni"],
                ["Aphezulu", "Amakhona amaningi nezingxenye eziningi ezihlukene"],
              ],
            },
            shot("Mirror Drawing", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "umthetho",
          h2: "Umthetho we-symmetry ngemigqa emithathu",
          blocks: [
            {
              t: "p",
              text: "I-symmetry ikuyo yonke indawo: amaphiko ovemvane, izindlu eziningi zibukwa ngaphambili, iqabunga, ukuluka ngobuhlalu, ngisho nobuso bethu obungalingani ngokuphelele. Ngenxa yokuthi siyibona njalo, kubonakala kulula ukuyilingisa. Ubuchopho buyibona ngokushesha, kodwa ukuyakha iphuzu ngephuzu kuyinto ehlukile: kufanele ukale amabanga uphendule izinhlangothi ekhanda.",
            },
            {
              t: "table",
              head: ["Esibonelweni", "Engxenyeni oyidwebayo"],
              rows: [
                ["Izikwele ezimbili kwesokunxele somugqa wesibuko", "Izikwele ezimbili kwesokudla sawo"],
                ["Umugqa okhuphukela kwesokudla", "Umugqa okhuphukela kwesokunxele"],
                ["Ikhona phezulu", "Ikhona ezingeni elifanayo"],
              ],
              note: "Amabanga ukusuka esibukweni ahlala efana, izinhlangothi zakwesokunxele nezakwesokudla ziyashintshana, ukuphakama akushintshi.",
            },
          ],
        },
        {
          id: "amacebiso",
          h2: "Ukudweba esibukweni ngokunembayo: amacebiso",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Landela ngamehlo kuqala", text: "Ukubuka isibonelo kanye ngaphambi kokuqala kukonga ukusula kamuva." },
                { title: "Bala izikwele, ungaqageli", text: "Ikhona ngalinye lesibuko likude nomugqa ngokulingana nekhona lokuqala." },
                { title: "Ikhona ngekhona", text: "Thola ikhona elilandelayo lesibonelo, uliphendule, bese udweba umugqa oya kulo." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Akulona uvivinyo lwaselabhorethri",
              text: "Emsebenzini odumile wocwaningo umuntu ulandela isithombe ebona isandla sakhe esibukweni kuphela. Lapha ubona isandla sakho njengokuvamile, udweba ingxenye yesibuko ngokwakho.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ukudweba esibukweni kuqeqesha ini?", a: "Ukucabanga ngezindawo: ukugcina isimo ekhanda nokusiphendula. Kuwukuzijwayeza okumnandi kwalelo khono; ucwaningo aluqinisekisi izithembiso zezinzuzo ezinkulu zobuchopho." },
        { q: "Kuyafana nokudweba ngezandla zombili kanyekanye?", a: "Cha. Ukudweba ngezandla zombili kuwukuhambisana kwezandla: i-Brainura inomdlalo “Sync Draw” walokho. Lapha isandla esisodwa sidweba enye ingxenye." },
        { q: "Ingabe lolu uvivinyo lwesibuko lwesayensi yengqondo?", a: "Cha. Kulolo vivinyo ulandela isithombe ubuka isandla sakho esibukweni. Lapha ubona isandla sakho njengokuvamile." },
        { q: "Umahhala?", a: "Lona umdlalo we-Premium, uyingxenye yokubhaliselwe kwe-Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Qagela Umuzwa ─────────────────────────
  {
    key: "read-the-face",
    slug: "ukubona-imizwa",
    name: "Qagela Umuzwa",
    blurb: "Yisho umuzwa osebusweni, kusukela ekumamathekeni okukhulu kuya ekwedeleleni okufihlekile.",
    page: {
      title: "Ukubona imizwa ebusweni: umdlalo nezibonelo",
      description:
        "Ukubona imizwa ebusweni (facial expressions): bukela ubuso, usho umuzwa, kusukela enjabulweni kuya ekwedeleleni. Funda ukuhlukanisa imizwa efanayo.",
      h1: "Ukubona imizwa: funda ubuso bomuntu",
      cluster: "ukubona imizwa · facial expressions · imizwa ebusweni",
      lead:
        "Umgomo ulula: kuvela ubuso, wena usho umuzwa obuwubonisayo. Emalevelini aphezulu izimpawu ziba zincane, zivele ingxenyana yomzuzwana noma ubone amehlo kuphela. Uzijwayeza ukufunda imizwa ebusweni ngemizuliswano emifushane. Ku-Brainura umdlalo ubizwa ngo-“Read the Face”.",
      howToPlay: [
        { title: "Buka", text: "Kuvela ubuso. Thepha umuzwa obuwubonisayo." },
        { title: "Phendula ngokushesha", text: "Uma uphendula ngokushesha, uthola amaphuzu amaningi." },
        { title: "Funda emaphutheni", text: "Akulungile? Ubuso buvela futhi nomuzwa ogcwele, igama elifanele likhanye." },
        { title: "Khula", text: "Imizwa iba yincane, izimpendulo zifane kakhulu. Kamuva ubuso buvela umzuzwana nje, kwesinye isikhathi ubona amehlo kuphela." },
      ],
      sections: [
        {
          id: "izimpawu",
          h2: "Ukubona imizwa: bheka ini",
          blocks: [
            {
              t: "table",
              caption: "Okufanele ukubheke",
              head: ["Umuzwa", "Izimpawu"],
              rows: [
                ["**Injabulo** (yangempela)", "Izihlathi ziyaphakama, kuvele imibimbi yokumamatheka emehlweni. Ukumamatheka kwenhlonipho kuvame ukuba sezindebeni kuphela."],
                ["**Ukumangala**", "Amashiya aphakama agobe, amehlo avuleke kakhulu, isilevu sehle."],
                ["**Ukwesaba**", "Amehlo nawo avuleke kakhulu, kodwa amashiya ayasondelana nezindebe zidonseke emaceleni."],
                ["**Intukuthelo**", "Amashiya ayehla asondelane, izindebe ziyacindezelana."],
                ["**Ukunengwa**", "Ikhala liyashwabana, udebe lwangaphezulu luyaphakama."],
                ["**Ukwedelela**", "Ohlangothini olulodwa: ikhona elilodwa lomlomo liyaqina liphakame."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ukwesaba noma ukumangala?",
              text: "Kukho kokubili amehlo avuleka kakhulu. Bheka amashiya: uma ephakeme egobile kuwukumangala, uma esondelene kuwukwesaba.",
            },
            shot("Read the Face", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "ubuso",
          h2: "Ubuso obudwetshwe ngekhodi",
          blocks: [
            {
              t: "p",
              text: "Ubuso budwetshwa wuhlelo lokusebenza uqobo, kusukela ekunyakazeni kwemisipha okwakha umuzwa ngamunye, ngokwe-**Facial Action Coding System (FACS)** esetshenziswa ngososayensi. Ngale ndlela umdlalo unganquma ngqo ukuthi umuzwa unamandla kangakanani, ubonise umuzwa ofanayo ebusweni babantu beminyaka nokubukeka okuhlukene.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "imizwa: eyisithupha edumile nokwedelela" },
                { value: "1", label: "kuyo uyibona ohlangothini olulodwa lobuso kuphela" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Pho ama-micro-expression?",
              text: "Ubuso obuvela umzuzwana emalevelini aphezulu bufana nalokho okubizwa ngama-micro-expression. Kodwa lokhu kuwukuzijwayeza ukunaka ubuso, hhayi “umshini wokuthola amanga”: awukwazi ukusho ngokuthembekile ebusweni ukuthi umuntu uqamba amanga.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ngingaba ngcono ekuboneni imizwa?", a: "Ngokuzijwayeza abantu babona imizwa ebusweni ngokushesha nangokuqiniseka emisebenzini enjengale. Engxoxweni yangempela kubalulekile nesimo, izwi nokunyakaza komzimba: bheka lo mdlalo njengokuzijwayeza kokunaka, hhayi njengovivinyo lozwelo." },
        { q: "Ayini ama-micro-expression?", a: "Yimizwa emifushane kakhulu evela ebusweni umuntu engahlosile, ngaphambi kokuba ayifihle. Umbono udumile, kodwa ucwaningo aluwusekeli ukusetshenziselwa ukuthola amanga." },
        { q: "Yimiphi imizwa ekhona emdlalweni?", a: "Injabulo, usizi, intukuthelo, ukwesaba, ukumangala, ukunengwa nokwedelela, ngamandla ahlukahlukene." },
        { q: "Ingabe lolu uvivinyo lwe-emotional intelligence?", a: "Cha. Lezo zivivinyo ziyimibuzo ngokuziphatha nobudlelwano. Lona umdlalo wokufunda ubuso." },
        { q: "Umahhala?", a: "Lona umdlalo we-Premium. U-“Mood Swipe”, umdlalo osheshayo wemizwa emnandi nengemnandi, nawo uyingxenye ye-Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Landela Umugqa ─────────────────────────
  {
    key: "line-tracing",
    slug: "landela-umugqa",
    name: "Umugqa Owodwa",
    blurb: "Landela umugqa owodwa phakathi kweminingi ngamehlo uthole lapho ugcina khona.",
    page: {
      title: "Landela umugqa (line tracing): umdlalo wamehlo",
      description:
        "Landela umugqa (line tracing) ngamehlo kuphela phakathi kwemigqa ephambanayo, uthole lapho ugcina khona. Umdlalo wokunaka wabantu abadala namacebiso.",
      h1: "Landela umugqa ngamehlo akho",
      cluster: "landela umugqa · line tracing · ukubona nokunaka",
      lead:
        "Izinombolo kwesokunxele, izinhlamvu kwesokudla, phakathi inqwaba yemigqa ephambanayo. Khetha owodwa, uwulandele ngamehlo kuphela, uthephe uhlamvu lapho ugcina khona. Akuwona umsebenzi wasenkulisa: kunokuphambana okuningi nesikhathi esihambayo. Ku-Brainura umdlalo ubizwa ngo-“Line Tracing”.",
      howToPlay: [
        { title: "Thola isiqalo", text: "Ngaphansi kwemigqa kuvela inombolo. Thola umugqa wayo kwesokunxele." },
        { title: "Ngamehlo kuphela", text: "Gcina amehlo emgqeni ngaso sonke isikhathi, ungasebenzisi umunwe." },
        { title: "Thepha isiphetho", text: "Thepha uhlamvu lapho umugqa ugcina khona." },
        { title: "Khula", text: "Emalevelini aphezulu kunemigqa eminingi, ukuphambana neziphethu." },
      ],
      sections: [
        {
          id: "umsuka",
          h2: "Umqondo uvelaphi",
          blocks: [
            {
              t: "p",
              text: "Umdlalo usekelwe ku-**Groffman Visual Tracing Test**, umsebenzi wocwaningo ngokubona nokunaka: amehlo alandela indlela eyodwa phakathi kweziningi ngaphandle komunwe. Amehlo kufanele ahlale endleleni eyodwa ngenkathi eminye imigqa eminingi izama ukuwahenda.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Kuzame ephepheni",
              text: "Dweba ngepensela imigqa emihlanu emide egobagobayo ephambana kaningi. Beka izinombolo kwesokunxele nezinhlamvu kwesokudla, ucele othile asho ukuthi umugqa 3 ugcina kuphi, ngamehlo kuphela. Bese nishintshana. Uzobona ngokushesha ukuthi lapho imigqa ihlangana ngekhona elicijile khona kunzima kakhulu: yilapho kwenzeka khona namaphutha amaningi emdlalweni.",
            },
            shot("Line Tracing", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "amacebiso",
          h2: "Landela umugqa ungawulahli: amacebiso",
          blocks: [
            {
              t: "ul",
              items: [
                "**Yehlisa isivinini lapho kuphambana khona.** Amaphutha amaningi enzeka lapho imigqa emibili ihlangana ngekhona elicijile. Bona ukuthi owakho uqhubekela kuphi ngaphambi kokudlula.",
                "**Ungasebenzisi izandla.** Ngomunwe kulula, yingakho nje lo mdlalo ungowamehlo.",
                "**Ulahlekile? Qala kabusha.** Buyela ekuqaleni esikhundleni sokuqagela phakathi.",
              ],
            },
            {
              t: "p",
              text: "Ukuqonda okubonwayo kuyigama elibanzi lendlela ubuchopho obuhumusha ngayo lokho okubonwa ngamehlo: izimo, amabanga, izinhlangothi. Lapha uzijwayeza ingxenye eyodwa: ukugcina amehlo endleleni ethile ngenkathi konke okunye kuphazamisa.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Omunye umsebenzi wamehlo",
              text: "Ithebula le-Schulte: thola izinombolo 1–25 ngokulandelana ngokubona kwasemaceleni.",
              button: "Zama manje",
            },
          ],
        },
      ],
      faq: [
        { q: "Lo mdlalo uqeqesha ini?", a: "Ukulandela umugqa phakathi kweziphazamiso kudinga ukunyakaza kwamehlo okulandelayo nokunaka okukhethayo. Njengakuyo yonke imidlalo yobuchopho, uba ngcono ikakhulu emdlalweni uqobo." },
        { q: "Kungani ngingasebenzisi umunwe?", a: "Ngomunwe kulula kakhulu: ubamba indawo ngenkathi amehlo ezulazula. Umgomo ukuthi amehlo wodwa agcine indlela." },
        { q: "Ingabe ngumsebenzi wezingane?", a: "Amaphepha okulandela imigqa asenkulisa aqeqesha okunye, isandla nepensela. Lo mdlalo owabantu abadala: imigqa eminingi ephambanayo nesikhathi esinqunyiwe." },
        { q: "Umahhala?", a: "Yebo, ungomunye wemidlalo yamahhala ye-Brainura, ngaphandle kwezikhangiso." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (iziphicaphicwano) ─────────────────────────
  {
    key: "mathmoji",
    slug: "iziphicaphicwano-zezibalo",
    name: "Mathmoji",
    blurb: "Iziphicaphicwano zezibalo ngezithombe: thola inani lesithombe ngasinye uxazulule umugqa wokugcina.",
    page: {
      title: "Iziphicaphicwano zezibalo nezimpendulo zazo",
      description:
        "Iziphicaphicwano zezibalo ngezithombe: thola ukuthi i-emoji ngayinye ibiza malini uxazulule umugqa wokugcina. Isibonelo nempendulo, indlela nezingibe.",
      h1: "Iziphicaphicwano zezibalo: umdlalo “Mathmoji”",
      cluster: "iziphicaphicwano · iziphicaphicwano zezibalo · izimpendulo",
      lead:
        "Lezi yiziphicaphicwano lapho izithombe zithatha indawo yezinombolo. Thola inani lesithombe ngasinye, bese uxazulula umugqa wokugcina. Iziphicaphicwano ezinjena zivame ukwabiwa ezinkundleni zokuxhumana; ku-Brainura umdlalo ubizwa ngo-“Mathmoji”.",
      howToPlay: [
        { title: "Buka", text: "Isithombe ngasinye simele inombolo ethile." },
        { title: "Xazulula isinyathelo ngesinyathelo", text: "Qala ngesibalo esinento eyodwa engaziwa, bese ufaka inani kwezinye." },
        { title: "Phendula", text: "Xazulula umugqa wokugcina ukhethe impendulo efanele." },
      ],
      sections: [
        {
          id: "isibonelo",
          h2: "Iziphicaphicwano zezibalo: isibonelo nempendulo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Uhlobo olulodwa lwesithombe, ngakho i-apula lingu-**10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + obhanana ababili = 18, ngakho ubhanana ungu-**4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "indlela",
          h2: "Zixazululwa kanjani: izinyathelo ezine",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Thola umugqa olula", text: "Onohlobo olulodwa lwesithombe, noma onezimbili uma esinye usuyasazi." },
                { title: "Bhala inani", text: "Ekhanda noma ephepheni: 🍎 = 10. Ungathembeli emuzweni." },
                { title: "Faka inani", text: "Faka inani olitholile kweminye imigqa: umugqa ngamunye manje unento eyodwa engaziwa ngaphansi." },
                { title: "Funda futhi umugqa wokugcina", text: "Hlola izimpawu, inani lezithombe nokuthi kubuzwa ini ngaphambi kokukhetha impendulo." },
              ],
            },
            {
              t: "p",
              text: "Le yindlela efanayo neyezibalo zasesikoleni ezinezinto ezimbili ezingaziwa, kodwa kunezithelo nezilwane esikhundleni sika-x no-y. Oyilandela isinyathelo ngesinyathelo wenza amaphutha ambalwa kakhulu kunoqagela ngeso.",
            },
          ],
        },
        {
          id: "izingibe",
          h2: "Uzigwema kanjani izingibe",
          blocks: [
            {
              t: "p",
              text: "Izimpendulo ezingalungile aziveli ngenhlanhla: zivela emaphutheni avamile. Impendulo elula kakhulu kufanele uyihlole:",
            },
            {
              t: "ul",
              items: [
                "**uphawu oluphambanisiwe**: u-+ ofundwe njengo-−;",
                "**isithombe esikhohliwe**: sibalwe kanye esikhundleni sokubalwa kabili;",
                "impendulo **enkulu noma encane ngo-1**;",
                "**amanani ashintshene** ezithombe ezimbili.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Kwezinye umbuzo uyaphendulwa: kubuzwa inani lesithombe noma uphawu olushodayo esibalweni. Funda kuqala ukuthi kubuzwa ini, bese uyabala.",
            },
          ],
        },
        {
          id: "isiko",
          h2: "Iziphicaphicwano zesiZulu nalezi zezibalo",
          blocks: [
            {
              t: "p",
              text: "Iziphicaphicwano zesiZulu ziyisiko elidala: umuntu uthi “Ngikuphica ngento yami…”, abanye bafune impendulo echazwe ngamafihlo. Lezi zezibalo zisebenza ngendlela efanayo: isithombe sifihla inombolo, izinkomba zisemigqeni engenhla. Umehluko ukuthi lapha impendulo ingafakazelwa ngokubala.",
            },
            {
              t: "p",
              text: "Yingakho zabiwa kangaka ezinkundleni zokuxhumana: zibukeka njengehlaya, kodwa ziyi-algebra yangempela, nomugqa wokugcina onobuqili abantu abaphikisana ngawo.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kufanele ngibe yingcweti yezibalo?", a: "Cha. Izibalo zilula, ubunzima busekufundeni ngokucophelela nasekucabangeni isinyathelo ngesinyathelo." },
        { q: "Ngingazithola lapha iziphicaphicwano zesiZulu nezincazelo zazo?", a: "Cha, leli khasi limayelana nezezibalo kuphela. Ezendabuko zithathwa emlonyeni nasezincwadini; lapha uthola indlela yokuxazulula ezinezinombolo nezithombe." },
        { q: "Zifanele izingane?", a: "Amaleveli okuqala angenziwa yiwo wonke umuntu, kodwa kamuva kuza ezabantu abadala: izingibe ezimpendulweni nemibuzo ephendulwe." },
        { q: "U-“Mathmoji” umahhala?", a: "Lona umdlalo we-Premium, uyingxenye yokubhaliselwe kwe-Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Inyoka Yezibalo ─────────────────────────
  {
    key: "math-snake",
    slug: "umdlalo-wenyoka",
    name: "Inyoka Yezibalo",
    blurb: "Qondisa inyoka empendulweni efanele: inombolo engalungile iqeda umdlalo.",
    page: {
      title: "Umdlalo wenyoka (snake game) onezibalo",
      description:
        "Umdlalo wenyoka (snake game) onezibalo: qondisa inyoka empendulweni efanele, inombolo engalungile iqeda umdlalo. Imithetho namacebiso okuhlala isikhathi eside.",
      h1: "Umdlalo wenyoka onezibalo: Inyoka Yezibalo",
      cluster: "umdlalo wenyoka · snake game · imidlalo yezibalo",
      lead:
        "Yinyoka oyaziyo, kodwa ngendlela entsha: phezulu kunesibalo, inyoka kufanele idle impendulo efanele. Uma iluma inombolo engalungile, umdlalo uphelile. Ku-Brainura ubizwa ngo-“Math Snake”.",
      howToPlay: [
        { title: "Bala", text: "Xazulula isibalo esivela phezulu." },
        { title: "Qondisa", text: "Hambisa inyoka ngemicibisholo uye empendulweni efanele." },
        { title: "Akukho maphutha", text: "Inombolo engalungile iqeda umdlalo ngaso leso sikhathi." },
        { title: "Khula", text: "Impendulo ngayinye elungile iletha isibalo esisha nenyoka ende. Emiphethweni uphumela ngakolunye uhlangothi, kodwa ungazilumi umsila." },
      ],
      sections: [
        {
          id: "imisebenzi-emibili",
          h2: "Imisebenzi emibili ngesikhathi esisodwa",
          blocks: [
            {
              t: "p",
              text: "Kufanele ubale futhi uhlele indlela kanyekanye. Ukuma ucabange akwenzeki: inyoka ihamba njalo, ngakho impendulo kufanele ifike ngenkathi usuqondisa. Kamuva izibalo ziba nzima, inyoka isheshe futhi ibe nde.",
            },
            {
              t: "p",
              text: "Yingakho kuvame ukonakala indlela kunesibalo: ngenkathi ufuna impendulo, kufanele wazi ukuthi ikhanda nomsila kukuphi nokuthi iyiphi indlela evulekile eya enombolweni efanele. Ukubala nokuhlela kubanga ukunaka okufanayo.",
            },
            {
              t: "compare",
              good: { title: "Kungalungiswa", items: ["Ukujika okungalungile", "Indlela ende", "Ukudlula emphethweni"] },
              bad: { title: "Umdlalo uphelile", items: ["Ukudla inombolo engalungile", "Ukuzilumela umsila"] },
            },
            shot("Math Snake", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "amacebiso",
          h2: "Amacebiso omdlalo wenyoka",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bala kuqala, bese uyaqondisa", text: "Ukujika okungalungile kungalungiswa, inombolo engalungile cha." },
                { title: "Sebenzisa imiphetho", text: "Ukuphuma kolunye uhlangothi ungene kolunye kuvame ukuba yindlela emfushane kakhulu." },
                { title: "Qaphela umsila", text: "Lapho inyoka ikhula, jika ngendlela eshiya indawo yokujika okulandelayo." },
              ],
            },
            {
              t: "p",
              text: "Uma uwazi owakudala wamafoni e-Nokia, ukulawula kuyafana. Umehluko ukuthi lapha ukudla akuvele nje kuvele: yinombolo eyodwa kuphela efanele ebhodini.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Umdlalo we-Premium",
              text: "Imidlalo ye-Premium iyingxenye yokubhaliselwe kwe-Premium. Isiqalo esihle ngu-“Quick Math”, umdlalo wamahhala wezibalo zekhanda.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hlobo luni lwezibalo olukhona?", a: "Izibalo zekhanda ezisheshayo eziba nzima njengoba umdlalo uqhubeka." },
        { q: "Uhluke kanjani enyokeni evamile?", a: "Ukulawula kuyafana, kodwa kunokudla okukodwa kuphela okufanele: impendulo yesibalo. Zonke ezinye izinombolo ziqeda umdlalo, ngakho bala kuqala." },
        { q: "Ngingawudlala kuleli khasi?", a: "Cha, umdlalo ukuhlelo lokusebenza lwe-Brainura. Lapha uthola imithetho namacebiso." },
        { q: "Umahhala?", a: "Lona umdlalo we-Premium, uyingxenye yokubhaliselwe kwe-Premium. Okunye kwamahhala ngu-“Quick Math”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Uvivinyo lwe-Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "uvivinyo-lwe-bourdon",
    name: "Uvivinyo lwe-Bourdon",
    blurb: "Uvivinyo lokunaka njengomdlalo: thola ubale zonke izimpawu ezifunwayo ebhodini.",
    page: {
      title: "Uvivinyo lwe-Bourdon (Bourdon test) njengomdlalo",
      description:
        "Uvivinyo lwe-Bourdon (Bourdon test) njengomdlalo wokunaka: bala izinhlamvu, izinombolo, amadayisi noma izinkanyezi. Umlando wovivinyo nokugwema amaphutha.",
      h1: "Uvivinyo lwe-Bourdon: uvivinyo lokunaka njengomdlalo",
      cluster: "uvivinyo lwe-Bourdon · Bourdon test · uvivinyo lokunaka",
      lead:
        "Lolu uvivinyo lokunaka oludumile olwenziwe umdlalo: ku-Brainura uthola ibhodi eligcwele izimpawu nolulodwa okufanele ulufune. Hlola ibhodi ngokucophelela, ubale ukuthi luvela kangaki, ukhethe inani elifanele ngaphambi kokuba isikhathi siphele.",
      howToPlay: [
        { title: "Buka okufunwayo", text: "Phezu kwebhodi kunohlamvu, inombolo, uhlangothi lwedayisi noma iqoqo lezinkanyezi." },
        { title: "Sesha ubale", text: "Bala njalo lapho luvela ebhodini." },
        { title: "Khetha inani", text: "Khetha isamba esifanele ezimpendulweni." },
        { title: "Kusenesikhathi", text: "Phendula ngaphambi kokuba isikhathi siphele. Emalevelini aphezulu amabhodi aminyene, izimpawu ziyafana kakhulu." },
      ],
      sections: [
        {
          id: "izinhlobo",
          h2: "Izinhlobo ezine",
          blocks: [
            {
              t: "table",
              head: ["Uhlobo", "Okubalayo", "Ubunzima bukuphi"],
              rows: [
                ["**Izinhlamvu**", "Uhlamvu olufunwayo", "Izinhlamvu ezifanayo, njengo-b, d no-p noma u-m no-n"],
                ["**Izinombolo**", "Inombolo efunwayo", "Izinombolo ezifanayo, njengo-6 no-9"],
                ["**Amadayisi**", "Uhlangothi lwedayisi", "Ukuhlukanisa amachashazi amahlanu nayisithupha ngeso elilodwa"],
                ["**Izinkanyezi**", "Iphethini yezinkanyezi", "Amaphethini esikhundleni sezimpawu"],
              ],
            },
            shot("Bourdon Test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "luyini",
          h2: "Luyini uvivinyo lwe-Bourdon?",
          blocks: [
            {
              t: "p",
              text: "Lo msebenzi uvela kusazi wengqondo waseFrance u-**Benjamin Bourdon**, owachaza ekupheleni kwekhulu le-19 ucwaningo lapho abantu besula izinhlamvu ezithile embhalweni. Izinhlobo zawo, ezibizwa ngokuthi **izivivinyo zokusula**, zisasetshenziswa nanamuhla ukubona ukuthi ukunaka komuntu kuqhubeka futhi kukhetha kangakanani: udlula embhalweni ngokulinganayo yini, ngaphandle kokweqa okufunwayo noma ukukubala kabili.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Umdlalo, hhayi ukuxilonga",
              text: "Kusazi wengqondo leli yithuluzi lokukala elinenqubo emisiwe. Lapha umdlalo wokuzijwayeza wabantu abadala: umphumela awuxilongi lutho, lokho kwenziwa uchwepheshe kuphela.",
            },
          ],
        },
        {
          id: "umndeni",
          h2: "Izivivinyo zokusula: umndeni wemisebenzi",
          blocks: [
            {
              t: "p",
              text: "Ngemva kuka-Bourdon kwakhiwa imisebenzi eminingi efanayo. Yonke yakhiwe ngendlela eyodwa: okuningi okufanele ukuhlole, okufunwayo okumbalwa phakathi kwezimpawu ezifanayo, nesikhathi esihambayo.",
            },
            {
              t: "table",
              head: ["Umsebenzi", "Okufunayo"],
              rows: [
                ["**Ukusula izinhlamvu**", "Uhlamvu olulodwa noma ezimbili emigqeni yezinhlamvu eziphrintiwe"],
                ["**Uvivinyo lwe-d2**", "Uhlamvu d olunemigqana emibili phakathi kwawo-d nawo-p abanenani elihlukile lemigqana"],
                ["**Lo mdlalo**", "Izinhlamvu, izinombolo, izinhlangothi zamadayisi noma izinkanyezi, ezibalwayo hhayi ezisulwayo"],
              ],
              note: "Kusayensi yengqondo le misebenzi yenziwa ngemithetho eqinile; emdlalweni isetshenziselwa ukuzijwayeza kuphela.",
            },
          ],
        },
        {
          id: "ngaphandle-kwamaphutha",
          h2: "Uvivinyo lokunaka ngaphandle kwamaphutha",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Landela indlela eyodwa", text: "Umugqa ngomugqa, njengalapho ufunda. Ukweqayeqa ebhodini kuyimbangela enkulu yokukhohlwa noma ukubala kabili." },
                { title: "Bala uhamba", text: "Gcina isibalo siqhubeka esikhundleni sokuzama ukubona isamba ngeso elilodwa." },
                { title: "Hlola izimpawu ezifanayo", text: "Ukubheka futhi ngokushesha kubiza kancane kunempendulo engalungile." },
              ],
            },
            {
              t: "p",
              text: "Lolu vivinyo laziwa nasekukhethweni kwabashayeli bezitimela neminye imisebenzi edinga ukugxila isikhathi eside. Lapho luyingxenye yenqubo emisiwe; lapha uzijwayeza ngesivinini sakho.",
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Olunye uvivinyo oludumile lokunaka",
              text: "I-Stroop: khetha umbala, hhayi igama, ukale ukuthi uphazamiseka kangakanani.",
              button: "Zama manje",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Uvivinyo lokusula lukala ini?", a: "Ukunaka okuqhubekayo nokukhethayo: ikhono lokufuna into ethile isikhathi eside nangokucophelela phakathi kweziphazamiso. Uhlobo lomdlalo olokuzijwayeza, hhayi olokukala." },
        { q: "Yilona lolu olusetshenziswa ngosazi bengqondo?", a: "Cha. Usazi wengqondo usebenzisa uhlobo olumisiwe olunenqubo eqinile. Lo mdlalo uboleka umbono kuphela futhi ungowokuzijwayeza kwabantu abadala." },
        { q: "Umahhala?", a: "Lona umdlalo we-Premium, uyingxenye yokubhaliselwe kwe-Premium." },
      ],
      updated: U,
    },
  },
];
