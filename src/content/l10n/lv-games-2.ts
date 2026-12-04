// Latviešu spēļu lapas, otrā daļa (04.12.2026). Kodoli — docs/growth/seo/pages/games/<key>.lv.md. Uzruna «jūs».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./lv-games";

const U = "2026-12-04";

export const LV_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Taisnstūri) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Taisnstūri",
    blurb: "Japāņu mīkla Shikaku: sadaliet režģi taisnstūros pēc skaitļiem.",
    page: {
      title: "Shikaku: loģikas mīklas noteikumi un padomi",
      description:
        "Shikaku ir japāņu loģikas mīkla: sadaliet režģi taisnstūros, kuru laukums ir vienāds ar skaitli tajos. Noteikumi, padomi un līmeņi.",
      h1: "Shikaku: loģikas mīkla ar taisnstūriem",
      cluster: "Shikaku · loģikas mīklas · japāņu mīklas",
      lead:
        "Shikaku ir japāņu loģikas mīkla: režģi dalāt taisnstūros tā, lai katrā būtu tieši viens skaitlis un lai šis skaitlis būtu vienāds ar taisnstūra laukumu. Skaitāt tikai rūtiņas, viss pārējais ir loģika. Lietotnē Brainura spēle saucas «Taisnstūri».",
      howToPlay: [
        { title: "Zīmējiet", text: "Pārvelciet ar pirkstu pār režģi, un uzzīmēsiet taisnstūri." },
        { title: "Viens skaitlis daļā", text: "Katrā taisnstūrī ir tieši viens skaitlis." },
        { title: "Laukums = skaitlis", text: "Rūtiņu skaits ir vienāds ar šo skaitli." },
        { title: "Aizpildiet visu", text: "Nosedziet visu režģi bez spraugām un pārklāšanās. Pieskaroties taisnstūrim, to izdzēsīsiet." },
      ],
      sections: [
        {
          id: "formas",
          h2: "Kādus taisnstūrus pieļauj katrs skaitlis",
          blocks: [
            {
              t: "table",
              head: ["Skaitlis", "Iespējamie taisnstūri", "Kā tas palīdz"],
              rows: [
                ["1", "1×1", "Vienmēr viena rūtiņa: zīmējiet uzreiz"],
                ["4", "1×4, 2×2, 4×1", "Trīs formas, bieži der tikai viena"],
                ["5, 7 (pirmskaitļi)", "1×5, 5×1 · 1×7, 7×1", "Tikai taisnas joslas: ne vairāk kā divi virzieni"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Četras formas: pagaidiet, līdz noskaidrojas kaimiņi"],
              ],
            },
            shot("Taisnstūri", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "risinasana",
          h2: "Kā atrisināt Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sāciet ar acīmredzamo", text: "Vieniniekiem un skaitļiem stūros vai iespiestiem starp citiem skaitļiem bieži ir tikai viena iespējamā forma." },
                { title: "Skatieties uz tukšajām rūtiņām", text: "Ja līdz rūtiņai var sniegties tikai viena skaitļa taisnstūris, rūtiņa pieder tam. Tas bieži atslēdz grūtu mīklu." },
                { title: "Izmantojiet pirmskaitļus", text: "5 vai 7 vienmēr ir taisna josla: pārbaudāt ne vairāk kā divus virzienus." },
                { title: "Pārbaudiet pēc katra gājiena", text: "Katrs taisnstūris atņem iespējas kaimiņiem. Paskatieties, kuri blakus esošie skaitļi tagad ir viennozīmīgi." },
              ],
            },
          ],
        },
        {
          id: "logikas-miklas",
          h2: "Loģikas mīklas no Japānas: līmeņi un izcelsme",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "pirmie režģi, daudz mājienu" },
                { value: "10×10", label: "lielākie režģi, mazāk mājienu" },
                { value: "1", label: "atrisinājums uzdevumam, bez minēšanas" },
              ],
            },
            {
              t: "p",
              text: "Režģi aug caur 6×6, 7×7 un 8×8 līdz 9×9 un 10×10. Mīkla nāk no Japānas, kur to popularizēja loģikas mīklu žurnāli; pasaulē tā pazīstama ar nosaukumu **Shikaku** («sadalīt kvadrātos»), lietotnē Brainura – «Taisnstūri».",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kādi ir Shikaku noteikumi?", a: "Sadaliet režģi taisnstūros tā, lai katrā būtu tieši viens skaitlis un lai tā laukums būtu vienāds ar šo skaitli. Katra rūtiņa pieder vienam taisnstūrim." },
        { q: "Vai jāmin?", a: "Nē. Katram uzdevumam lietotnē Brainura ir tieši viens atrisinājums, un to atradīsiet ar loģiku vien." },
        { q: "Kādas loģikas spēles ir līdzīgas?", a: "Sudoku un kakuro pieder tai pašai skaitļu režģa mīklu ģimenei. Sudoku ir arī lietotnē Brainura." },
        { q: "Vai «Taisnstūri» ir bezmaksas?", a: "Tā ir Premium spēle, kas ietilpst Premium abonementā." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Zīmēšana spogulī (Spoguļzīmēšana) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "zimesana-spoguli",
    name: "Spoguļzīmēšana",
    blurb: "Uzzīmējiet attēla otru pusi simetriski pret asi.",
    page: {
      title: "Zīmēšana spogulī: uzzīmējiet simetrisko pusi",
      description:
        "Zīmēšana spogulī kā telpiskās iztēles spēle: uzzīmējiet attēla simetrisko pusi rūtiņu pa rūtiņai. Spoguļsimetrija, līmeņi un padomi.",
      h1: "Zīmēšana spogulī: pabeidziet simetrisku attēlu",
      cluster: "zīmēšana spogulī · spoguļzīmēšana · spoguļsimetrija",
      lead:
        "Spēle sākas ar pusi attēla režģī. Uzzīmējiet otru: precīzu atspulgu spogulī, kas novietots uz punktētās ass, ar pirkstu, rūtiņu pa rūtiņai.",
      howToPlay: [
        { title: "Sāciet pie ass", text: "Pieskarieties sākuma punktam uz punktētās līnijas." },
        { title: "Zīmējiet", text: "Velciet pirkstu. Līnija paliek taisna, bet, mainot virzienu, stūris nofiksējas." },
        { title: "Labojiet uzmanīgi", text: "Ejot atpakaļ pa savu līniju, tā tiek izdzēsta, taču katrs izdzēstais stūris maksā precizitāti." },
        { title: "Mērķis", text: "Sasniedziet mērķa apli, un redzēsiet, cik precīza ir jūsu puse." },
      ],
      sections: [
        {
          id: "kapec-gruti",
          h2: "Kāpēc zīmēšana spogulī ir grūtāka, nekā šķiet",
          blocks: [
            {
              t: "p",
              text: "Spogulis samaina kreiso un labo pusi, bet augšu un apakšu atstāj vietā. Roka grib formu vienkārši pārzīmēt, tāpēc katrs pagrieziens ir mazs lēmums: uz asi vai prom no tās? Jo tālāk līnija no ass, jo vieglāk zaudēt attālumu: vienas rūtiņas kļūdu pie pirmā stūra velkat līdz pašam mērķim.",
            },
            {
              t: "table",
              head: ["Līmenis", "Ko redzat zīmēšanas laikā"],
              rows: [
                ["1–10", "Pareizo ceļu kā bālu pēdu"],
                ["11+", "Neko: zīmējat akli, atrisinājums tiek parādīts mērķī"],
                ["Augstāki", "Vairāk stūru un vairāk atsevišķu attēla daļu"],
              ],
            },
            shot("Spoguļzīmēšana", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetrija",
          h2: "Spoguļsimetrija režģī: noteikums trīs rindās",
          blocks: [
            {
              t: "p",
              text: "Spoguļsimetrija ir visur: tauriņa spārni, daudzu ēku fasādes, lapa, mūsu pašu seja, kas tomēr nekad nav pilnīgi simetriska. Tā kā to redzam pastāvīgi, šķiet, ka to atveidot ir viegli. Smadzenes simetrisku formu atpazīst acumirklī, bet salikt to punktu pa punktam ir cits stāsts: jāmēra attālumi un galvā jāapgriež virzieni. Tāpēc arī pieredzējuši zīmētāji pirmajos līmeņos kļūdās pie slīpām līnijām, kur vienlaikus mainās virziens un attālums no ass.",
            },
            {
              t: "table",
              head: ["Paraugā", "Jūsu zīmētajā pusē"],
              rows: [
                ["Divas rūtiņas pa kreisi no ass", "Divas rūtiņas pa labi no ass"],
                ["Līnija uz augšu un pa labi", "Līnija uz augšu un pa kreisi"],
                ["Stūris augšā", "Stūris tajā pašā augstumā"],
              ],
              note: "Attālumi no ass paliek tie paši, horizontālie virzieni apgriežas, augstums nemainās.",
            },
          ],
        },
        {
          id: "padomi",
          h2: "Spoguļzīmēšana: kā precīzi uzzīmēt otru pusi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vispirms ar acīm", text: "Skatiens gar paraugu pirms sākuma ietaupa vēlāku dzēšanu." },
                { title: "Skaitiet rūtiņas, nevērtējiet uz aci", text: "Katrs atspoguļotais stūris ir tikpat tālu no ass kā oriģināls." },
                { title: "No stūra līdz stūrim", text: "Atrodiet nākamo parauga stūri, atspoguļojiet tā vietu un tikai tad velciet līniju." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Tas nav laboratorijas «spoguļa tests»",
              text: "Klasiskajā laboratorijas uzdevumā formu pārzīmējat, bet savu roku redzat tikai spogulī. Šeit roku redzat parasti, bet atspoguļoto pusi zīmējat jūs.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ko attīsta spoguļzīmēšana?", a: "Telpisko iztēli: noturēt formu galvā un to apgriezt. Jautrs tieši šīs prasmes vingrinājums; solījumus par lielu labumu smadzenēm pētījumi neapstiprina." },
        { q: "Vai tas ir tas pats, kas zīmēšana ar abām rokām vienlaikus?", a: "Nē. Zīmēšana ar abām rokām vienlaikus ir koordinācija: tam Brainura ir spēle «Sinhronā zīmēšana». Šeit viena roka zīmē simetrisko pusi." },
        { q: "Vai tas ir spoguļa tests?", a: "Nē. Klasiskajā testā formu pārzīmējat un roku vērojat spogulī. Šeit roku redzat parasti, bet atspoguļoto pusi zīmējat jūs." },
        { q: "Vai spēle ir bezmaksas?", a: "Tā ir Premium spēle, kas ietilpst Premium abonementā." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Emociju atpazīšana (Atmini emociju) ─────────────────────────
  {
    key: "read-the-face",
    slug: "emociju-atpazisana",
    name: "Atmini emociju",
    blurb: "Nosauciet emociju sejā – no platā smaida līdz nicinājuma uzplaiksnījumam.",
    page: {
      title: "Emociju atpazīšana: spēle ar sejas izteiksmēm",
      description:
        "Spēle «Atmini emociju»: emociju atpazīšana pēc sejas izteiksmēm – no platā smaida līdz nicinājumam – un kā atšķirt līdzīgās.",
      h1: "Emociju atpazīšana: nosauciet emociju sejā",
      cluster: "emociju atpazīšana · sejas izteiksmes · mikroizteiksmes",
      lead:
        "Princips ir vienkāršs: parādās seja, un jūs nosaucat emociju, ko tā pauž. Augstos līmeņos emocijas ir smalkākas, pazib sekundes daļu vai redzamas tikai acis. Tā īsos raundos trenējat emociju atpazīšanu sejā.",
      howToPlay: [
        { title: "Skatieties", text: "Parādās seja. Pieskarieties emocijai, ko tā rāda." },
        { title: "Atbildiet ātri", text: "Jo ātrāka atbilde, jo vairāk punktu par seju." },
        { title: "Mācieties no kļūdām", text: "Kļūda? Seja tiek parādīta ar visu izteiksmi, un iedegas pareizais nosaukums." },
        { title: "Kāpiet augstāk", text: "Emocijas ir smalkākas, atbildes līdzīgākas. Vēlāk seja tikai pazib, dažreiz redzamas tikai acis." },
      ],
      sections: [
        {
          id: "pazimes",
          h2: "Sejas izteiksmes un emociju atpazīšana: uz ko skatīties",
          blocks: [
            {
              t: "table",
              caption: "Uz ko skatīties",
              head: ["Emocija", "Pazīmes"],
              rows: [
                ["**Prieks** (patiess)", "Vaigi paceļas, ap acīm parādās smieklu krunciņas. Pieklājīgs smaids bieži paliek tikai uz lūpām."],
                ["**Pārsteigums**", "Uzacis paceļas lokā, acis plaši atveras, žoklis noslīd."],
                ["**Bailes**", "Acis arī plaši, bet uzacis savilktas kopā, lūpas izstieptas uz sāniem."],
                ["**Dusmas**", "Uzacis uz leju un kopā, lūpas cieši sakniebtas."],
                ["**Riebums**", "Deguns saraujas, augšlūpa paceļas."],
                ["**Nicinājums**", "Vienpusējs: viens lūpu kaktiņš sasprindzinās un paceļas."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Bailes vai pārsteigums?",
              text: "Abos gadījumos acis plaši atveras. Skatieties uz uzacīm: paceltas lokā nozīmē pārsteigumu, savilktas – bailes.",
            },
            shot("Atmini emociju", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "sejas",
          h2: "Ar kodu zīmētas sejas: kā tās top",
          blocks: [
            {
              t: "p",
              text: "Sejas zīmē pati lietotne pēc muskuļu kustībām, no kurām veidojas katra sejas izteiksme, pēc pētnieku izmantotās **sejas kustību kodēšanas sistēmas (FACS)**. Tā spēle var precīzi noteikt, cik spēcīga ir izteiksme, un parādīt to pašu emociju dažāda vecuma un izskata sejās.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocijas: sešas klasiskās un nicinājums" },
                { value: "1", label: "no tām redzama tikai vienā sejas pusē" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Un mikroizteiksmes?",
              text: "Īss sejas uzplaiksnījums augstos līmeņos atgādina tā sauktās mikroizteiksmes. Taču tas ir uzmanības vingrinājums sejām, nevis «melu detektors»: no mīmikas droši noteikt, vai kāds melo, nav iespējams.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Vai emociju atpazīšanu var iemācīties?", a: "Trenējoties cilvēki šādos uzdevumos sejas izteiksmes atpazīst ātrāk un precīzāk. Īstā sarunā svarīgs ir arī konteksts, balss un ķermeņa valoda: spēli uztveriet kā uzmanības treniņu, nevis empātijas testu." },
        { q: "Kādas emocijas ir spēlē?", a: "Prieks, skumjas, dusmas, bailes, pārsteigums, riebums un nicinājums, ar dažādu intensitāti." },
        { q: "Vai tas ir emocionālā intelekta tests?", a: "Nē. Emocionālā intelekta testi ir anketas par uzvedību un attiecībām. «Atmini emociju» ir sejas izteiksmju atpazīšanas spēle." },
        { q: "Vai spēle ir bezmaksas?", a: "Tā ir Premium spēle, kas ietilpst Premium abonementā. Premium ietver arī «Empātiju» – ātrāku spēli par patīkamām un nepatīkamām izteiksmēm." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Līniju izsekošana ─────────────────────────
  {
    key: "line-tracing",
    slug: "liniju-izsekosana",
    name: "Līniju izsekošana",
    blurb: "Ar acīm izsekojiet vienu līniju caur mudžekli un atrodiet, kur tā beidzas.",
    page: {
      title: "Līniju izsekošana: uzmanības vingrinājums acīm",
      description:
        "Tikai ar acīm izsekojiet vienu līniju caur mudžekli un atrodiet, kur tā beidzas. Redzes uztveres un uzmanības vingrinājums pieaugušajiem.",
      h1: "Līniju izsekošana tikai ar acīm",
      cluster: "līniju izsekošana · uzmanības vingrinājums · redzes uztvere",
      lead:
        "Pa kreisi cipari, pa labi burti, bet vidū krustojošos līniju mudžeklis. Viss notiek tikai ar acīm: sekojat vienai līnijai un pieskaraties burtam, pie kura tā beidzas. Tā nav darba lapa pirmsskolēniem, bet uzmanības vingrinājums pieaugušajiem: desmitiem krustojumu un taimeris.",
      howToPlay: [
        { title: "Atrodiet sākumu", text: "Zem mudžekļa parādās cipars. Atrodiet tā līniju kreisajā pusē." },
        { title: "Sekojiet ar acīm", text: "Ejiet pa līniju caur visiem krustojumiem, bez pirksta." },
        { title: "Pieskarieties beigām", text: "Pieskarieties burtam, pie kura līnija beidzas." },
        { title: "Kāpiet augstāk", text: "Augstos līmeņos vairāk līniju, krustojumu un cilpu." },
      ],
      sections: [
        {
          id: "izcelsme",
          h2: "No kurienes nāk ideja",
          blocks: [
            {
              t: "p",
              text: "Spēle balstās uz **Grofmana vizuālās izsekošanas testu** (Groffman Visual Tracing Test) – redzes un uzmanības pētījumu uzdevumu: ar skatienu sekojat līnijai mudžeklī bez pirksta palīdzības. Acīm jāpaliek uz viena ceļa, kamēr desmitiem citu velk tās prom.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Izmēģiniet uz papīra",
              text: "Ar zīmuli uzvelciet piecas garas līkumainas līnijas, kas krustojas pēc iespējas biežāk, pa kreisi uzrakstiet ciparus, pa labi burtus un palūdziet kādam tikai ar acīm pateikt, kur beidzas 3. līnija. Pēc tam samainieties lomām. Ātri atklājas, ka grūtākie ir asie krustojumi: tieši tur arī spēlē ir visvairāk kļūdu.",
            },
            {
              t: "p",
              text: "Augstos līmeņos parādās cilpas, kurās līnija atgriežas gandrīz turp, no kurienes sākusi, un gari posmi, kas iet cieši blakus viens otram. Tad palīdz paturēt galvā virzienu, kurā līnija gāja pēdējo reizi, un katrā krustojumā turpināt to pašu virzienu. Spēlē līnija nekad nelūzt asi bez iemesla.",
            },
            shot("Līniju izsekošana", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "padomi",
          h2: "Līniju izsekošana: kā nepazaudēt līniju",
          blocks: [
            {
              t: "ul",
              items: [
                "**Krustojumā palēniniet.** Lielākā daļa kļūdu rodas tur, kur divas līnijas saskaras asā leņķī. Pirms turpināt, pārbaudiet, kurp ved jūsējā.",
                "**Bez rokām.** Ar pirkstu ir vieglāk, un tieši tāpēc šī spēle ir par acīm.",
                "**Ceļš pazaudēts? Sāciet no jauna.** Atgriezieties sākumā, nevis minat mudžekļa vidū.",
              ],
            },
            {
              t: "p",
              text: "Ātrums nāks pats. Pirmie raundi iet lēni, jo acis mācās atpazīt pareizo virzienu katrā krustojumā, bet pēc dažām dienām skatiens slīd drošāk. Godīgam salīdzinājumam spēlējiet tajā pašā diennakts laikā un tajā pašā ierīcē: mazs tālruņa ekrāns ir grūtāks par planšeti, jo krustojumi ir blīvāki. Raunda beigās skatieties uz kļūdu skaitu, ne tikai uz laiku: precizitāte šeit ir svarīgāka par ātrumu.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Vēl viens vingrinājums tikai acīm",
              text: "Šultes tabula: ar perifēro redzi atrodiet skaitļus no 1 līdz 25 pēc kārtas.",
              button: "Izmēģināt tiešsaistē",
            },
          ],
        },
      ],
      faq: [
        { q: "Ko attīsta šis uzmanības vingrinājums?", a: "Ceļa izsekošana starp traucējošiem elementiem prasa sekojošas acu kustības un selektīvu uzmanību. Kā jebkurā loģikas spēlē, progress galvenokārt paliek pašā spēlē." },
        { q: "Kāpēc nesekot ar pirkstu?", a: "Ar pirkstu ir daudz vieglāk: tas tur vietu, kamēr acis klīst. Būtība ir tāda, lai ceļu noturētu tikai skatiens." },
        { q: "Vai tie ir redzes uztveres vingrinājumi bērniem?", a: "Darba lapas pirmsskolēniem attīsta ko citu. Šī spēle paredzēta pieaugušajiem: desmitiem krustojošos līniju, cilpas un taimeris." },
        { q: "Vai spēle ir bezmaksas?", a: "Jā, tā ir viena no bezmaksas spēlēm lietotnē Brainura, bez reklāmām." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (matemātikas mīklas ar attēliem) ─────────────────────────
  {
    key: "mathmoji",
    slug: "matematikas-miklas-ar-atteliem",
    name: "Mathmoji",
    blurb: "Darbības ar attēliem: noskaidrojiet katra simbola vērtību un atrisiniet pēdējo rindu.",
    page: {
      title: "Matemātikas mīklas ar attēliem un emocijzīmēm",
      description:
        "Matemātikas mīklas ar attēliem pieaugušajiem: atrodiet skaitli aiz katra simbola un atrisiniet pēdējo darbību. Piemērs ar atrisinājumu.",
      h1: "Matemātikas mīklas ar attēliem: spēle «Mathmoji»",
      cluster: "matemātikas mīklas ar attēliem · matemātikas mīklas · emocijzīmju mīklas",
      lead:
        "Izskatās tā: dažas darbības, kurās skaitļu vietā ir simboli. Noskaidrojiet, cik vērts ir katrs attēls, un atrisiniet pēdējo rindu. Šādas mīklas klīst sociālajos tīklos; lietotnē Brainura spēle saucas «Mathmoji».",
      howToPlay: [
        { title: "Skatieties", text: "Katrs simbols nozīmē noteiktu skaitli." },
        { title: "Risiniet soli pa solim", text: "Sāciet ar darbību, kurā ir viens nezināmais, tad ievietojiet." },
        { title: "Atbildiet", text: "Atrisiniet pēdējo rindu un izvēlieties pareizo atbildi." },
      ],
      sections: [
        {
          id: "piemers",
          h2: "Matemātikas mīklas ar attēliem: piemērs ar atrisinājumu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Šeit ir tikai viena veida simbols, tāpēc ābols ir vērts **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + divi banāni = 18, tāpēc banāns ir vērts **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Augstākos līmeņos darbības ir viltīgākas, bet princips ir tas pats: atrodat rindu ar vienu nezināmo, pierakstāt vērtību un ejat tālāk. Palīdz arī palēnināt pie pēdējās rindas, jo tieši tur lielākā daļa kļūdās: skatiens paslīd garām zīmei vai attēlu skaitam, bet roka jau izvēlas gaidīto atbildi. Īsa pārbaude, kas ilgst divas sekundes, izglābj visu raundu.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metode",
          h2: "Vienādojumi ar attēliem: metode četros soļos",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Atrodiet vienkāršāko rindu", text: "To, kurā ir viena veida simbols, vai divi, no kuriem vienu jau zināt." },
                { title: "Pierakstiet vērtību", text: "Domās vai uz papīra: 🍎 = 10. Nepaļaujieties uz nojautu." },
                { title: "Ievietojiet", text: "Atrasto vērtību ievietojiet citās rindās: katrā tagad ir par vienu nezināmo mazāk." },
                { title: "Vēlreiz izlasiet pēdējo rindu", text: "Pirms atbildes izvēles pārbaudiet zīmes, simbolu skaitu un to, ko patiesībā jautā." },
              ],
            },
            {
              t: "p",
              text: "Tā ir tā pati procedūra kā vienādojumu sistēmas skolā, tikai ar augļiem un dzīvniekiem x un y vietā. Kas iet soli pa solim, kļūdās daudz retāk nekā tas, kurš min uz aci.",
            },
          ],
        },
        {
          id: "lamatas",
          h2: "Kā izvairīties no lamatām",
          blocks: [
            {
              t: "p",
              text: "Nepareizās atbildes nav nejaušas: tās izriet no tipiskām kļūdām. Pārāk vieglu atbildi vērts pārbaudīt:",
            },
            {
              t: "ul",
              items: [
                "**samainīta zīme**: + izlasīts kā −;",
                "**aizmirsts atkārtojums**: simbols ieskaitīts vienreiz, nevis divreiz;",
                "atbilde, kas ir **par vienu lielāka vai mazāka**;",
                "**samainītas divu simbolu vērtības**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Dažos uzdevumos jautājums ir apgriezts: meklējat simbola vērtību vai trūkstošo zīmi darbībā. Vispirms izlasiet, ko jautā, tad rēķiniet.",
            },
          ],
        },
        {
          id: "tikli",
          h2: "Matemātikas mīklas pieaugušajiem: kāpēc tās tik daudz dala",
          blocks: [
            {
              t: "p",
              text: "Darbības ar emocijzīmēm izskatās kā joks, bet tā ir īsta algebra: katrs simbols ir mainīgais, bet atrisinājums – tā pati ievietošana kā skolā. Vienkārši attēli un viltīga pēdējā rinda: tāpēc tos dala tālāk un strīdas par rezultātu.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Vai jāprot labi rēķināt?", a: "Nē. Darbības ir vienkāršas, grūtība ir uzmanīgā lasīšanā un loģikā soli pa solim." },
        { q: "Vai tās ir mīklas bērniem?", a: "Pirmos līmeņus pieveiks ikviens, bet vēlāk parādās viltīgāki uzdevumi pieaugušajiem: lamatas atbildēs un apgriezti jautājumi." },
        { q: "Vai «Mathmoji» ir bezmaksas?", a: "Tā ir Premium spēle, kas ietilpst Premium abonementā." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Čūskas spēle (Matemātikas čūska) ─────────────────────────
  {
    key: "math-snake",
    slug: "cuskas-spele",
    name: "Matemātikas čūska",
    blurb: "Vadiet čūsku pie pareizās atbildes: nepareizs skaitlis beidz spēli.",
    page: {
      title: "Čūskas spēle ar rēķiniem: «Matemātikas čūska»",
      description:
        "Čūskas spēle ar rēķiniem: vadiet čūsku pie pareizās atbildes, nepareizs skaitlis beidz spēli. Spēles noteikumi un padomi.",
      h1: "Čūskas spēle ar rēķiniem: «Matemātikas čūska»",
      cluster: "čūskas spēle · matemātikas spēles online · matemātikas čūska",
      lead:
        "Klasiskā čūskas spēle ar vienu pārmaiņu: virs laukuma ir darbība, un čūskai jāapēd pareizā atbilde. Iekoda nepareizā skaitlī – beigas.",
      howToPlay: [
        { title: "Rēķiniet", text: "Atrisiniet darbību mākonītī." },
        { title: "Vadiet", text: "Ar bultiņām vadiet čūsku pie pareizās atbildes." },
        { title: "Bez kļūdām", text: "Nepareizs skaitlis uzreiz beidz spēli." },
        { title: "Augšana", text: "Katra pareiza atbilde atnes jaunu darbību un garāku čūsku. Caur malu nonāksiet otrā pusē, bet iekost sev astē nedrīkst." },
      ],
      sections: [
        {
          id: "divi-uzdevumi",
          h2: "Matemātikas čūska: divi uzdevumi vienlaikus",
          blocks: [
            {
              t: "p",
              text: "Spēle liek vienlaikus rēķināt un plānot ceļu. Apstāties un padomāt nevar: čūska nepārtraukti kustas, tāpēc atbildei jānāk, kamēr vadāt. Vēlāk darbības ir grūtākas, bet čūska ātrāka un garāka.",
            },
            {
              t: "p",
              text: "Tāpēc šeit biežāk sabojājas ceļš, nevis darbība: kamēr meklējat atbildi, jāzina, kur ir galva un aste un kurš ceļš līdz pareizajam skaitlim vēl ir brīvs. Rēķināšana galvā un plānošana sacenšas par to pašu uzmanību. Ja meklējat matemātikas spēles online, šī ir viena no retajām, kur nepietiek zināt atbildi: līdz tai vēl jānokļūst.",
            },
            {
              t: "p",
              text: "Spēles ātrums aug pakāpeniski. Pirmajos līmeņos pietiek laika aprēķināt atbildi un tikai tad pagriezties, bet laukums ir gandrīz tukšs. Vēlāk laukumā parādās vairāk ticami izskatīgu skaitļu, piemēram, par vienu lielāka atbilde vai nepareizas darbības rezultāts, tāpēc rupjš novērtējums vairs nepalīdz. Gara čūska aizņem arvien vairāk vietas, un katrs pagrieziens jāplāno dažas rūtiņas uz priekšu.",
            },
            {
              t: "compare",
              good: { title: "Var izlabot", items: ["Sliktu pagriezienu", "Garu līkumu apkārt", "Pāreju caur malu"] },
              bad: { title: "Spēles beigas", items: ["Apēst nepareizu skaitli", "Iekost sev astē"] },
            },
            shot("Matemātikas čūska", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "padomi",
          h2: "Čūskas spēle: padomi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vispirms rēķiniet, tad vadiet", text: "Sliktu pagriezienu izlabosiet, nepareizu skaitli – nē." },
                { title: "Izmantojiet malas", text: "Iziet vienā pusē un ienākt otrā bieži ir īsākais ceļš." },
                { title: "Sargājiet asti", text: "Čūskai augot, grieziet tā, lai paliktu vieta nākamajai darbībai." },
              ],
            },
            {
              t: "p",
              text: "Labs ieradums ir uzreiz pēc jaunas darbības pārskatīt visu laukumu: kur ir pareizais skaitlis, kur lamatas un kāds ir īsākais ceļš, neejot garām nepareiziem skaitļiem. Kas izplāno pirmo pagriezienu, vēl pirms čūska sāk kustēties uz to, reti nonāk strupceļā.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium spēle",
              text: "Premium spēles ietilpst Premium abonementā. Labs sākums ir «Ātrie rēķini», bezmaksas vingrinājums rēķināšanai galvā.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kāda rēķināšana ir spēlē?", a: "Ātra rēķināšana galvā, kas spēles gaitā kļūst grūtāka." },
        { q: "Ar ko tā atšķiras no parastās čūskas?", a: "Vadība ir tāda pati, bet īstā «barība» ir tikai viena: darbības pareizā atbilde. Jebkurš cits skaitlis beidz spēli, tāpēc vispirms rēķiniet, tad vadiet." },
        { q: "Vai «Matemātikas čūska» ir bezmaksas?", a: "Tā ir Premium spēle, kas ietilpst Premium abonementā. Bezmaksas alternatīva ir «Ātrie rēķini»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spoguļraksts (Spoguļlasīšana) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "spogulraksts",
    name: "Spoguļlasīšana",
    blurb: "Izlasiet spoguļattēlā apgrieztu tekstu un atbildiet uz jautājumu.",
    page: {
      title: "Spoguļraksts: kā lasīt spoguļattēlā rakstītu tekstu",
      description:
        "Īss teksts spoguļrakstā vai otrādi, pēc tam jautājums. Kāpēc tas ir grūti, kā lasīt ātrāk un Leonardo da Vinči.",
      h1: "Spoguļraksts: atspoguļots un apgriezts teksts",
      cluster: "spoguļraksts · lasīšana otrādi · spoguļlasīšana",
      lead:
        "Īss teksts uzrakstīts spoguļrakstā, it kā jūs to redzētu spogulī. Izlasiet to, pirms beidzies laiks, un atbildiet uz jautājumu. Šai spēlei ir māsa – «Lasīšana otrādi», kurā teksts ir apgriezts kājām gaisā.",
      howToPlay: [
        { title: "Lasiet", text: "Uzmanīgi izlasiet atspoguļoto tekstu. Laika ir tik, cik atļauj līmenis." },
        { title: "Atbildiet", text: "Atbildiet uz jautājumu par izlasīto." },
        { title: "Kāpiet augstāk", text: "Augstos līmeņos daži vārdi izplūst, burti tuvinās, bet teksts sasveras." },
      ],
      sections: [
        {
          id: "kapec-gruti",
          h2: "Kāpēc spoguļrakstu ir grūti lasīt",
          blocks: [
            { t: "p", text: "Pieredzējis lasītājs atpazīst visu vārdu ar vienu skatienu. Kad tekstu atspoguļo, šis saīsinājums pazūd:" },
            {
              t: "ul",
              items: [
                "burti kā **b** un **d**, **p** un **q** pārvēršas viens otrā;",
                "pazīstamās vārdu formas izzūd;",
                "acīm jāiet no labās uz kreiso.",
              ],
            },
            {
              t: "p",
              text: "Tāpēc spoguļlasīšana sākumā notiek lēni, līdzīgi kā lasīšana otrādi: lasāt gandrīz burtu pa burtam un paātrināt, kad atspoguļotās formas kļūst ierastas. Tā kā pēc teksta seko jautājumi, ar atšifrēšanu nepietiek: saturs jānotur, kamēr uzmanība ir pie burtiem.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Izmēģiniet bez lietotnes",
              text: "Uzrakstiet savu vārdu uz papīra, piespiediet to ar rakstīto pusi pie loga vai pret spoguli un skaļi izlasiet atspulgu. Pēc tam to pašu ar garāku teikumu. Parasti pirmais vārds iet grūti, bet pēc dažām sekundēm acs sāk ķert atspoguļotos burtus: tieši to spēle arī trenē, tikai mājās.",
            },
            shot("Spoguļlasīšana", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "No Leonardo da Vinči līdz šai spēlei",
          blocks: [
            {
              t: "p",
              text: "Slavenākais šāda raksta meistars ir Leonardo da Vinči: savas piezīmju grāmatiņas viņš pildīja ar atspoguļotu rakstu no labās uz kreiso.",
            },
            {
              t: "table",
              head: ["Spēle", "Kā teksts apgriezts", "Pieeja"],
              rows: [
                ["**Lasīšana otrādi**", "Kājām gaisā", "Bez maksas"],
                ["**Šī spēle**", "Spoguļattēlā no kreisās uz labo", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Bērniem, kas mācās rakstīt, burtu apgriešana un rakstīšana spoguļattēlā ir parasta parādība un lielākoties pāriet pati. Ja tas rada bažas, konsultējieties ar speciālistu (skolotāju, logopēdu vai pediatru): šī spēle par to neko nepasaka.",
            },
          ],
        },
        {
          id: "padomi",
          h2: "Lasīšana otrādi un spogulī: kā ātrāk",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sāciet labajā pusē", text: "Atrodiet rindas sākumu un lasiet blokos pa diviem vai trim vārdiem." },
                { title: "Balstieties uz jēgu", text: "Kad tēma ir skaidra, daudzus vārdus uzminēsiet pēc pirmajiem burtiem." },
                { title: "Neatgriezieties", text: "Lasiet uz priekšu: jautājumi ir par būtību, nevis par katru vārdu." },
              ],
            },
            {
              t: "cta",
              href: "/raksti/atrlasisana",
              title: "Un parastā lasīšana?",
              text: "Ko zinātne saka par ātrlasīšanu un kā patiešām lasīt ātrāk, nezaudējot saturu.",
              button: "Lasīt rakstu",
            },
          ],
        },
      ],
      faq: [
        { q: "Kas ir spoguļraksts?", a: "Rakstība, kurā burti un rindas ir atspoguļoti, tā ka tekstu var normāli izlasīt tikai spogulī. Ar spoguļrakstu savas piezīmes rakstīja Leonardo da Vinči." },
        { q: "Vai spoguļlasīšanu vērts trenēt?", a: "Tas ir jautrs veids, kā atkal sarežģīt automātisku prasmi, un ar treniņu lasāt ātrāk. Pierādījumu, ka tas vispār uzlabo lasīšanu vai domāšanu, nav: uztveriet to kā izaicinājumu." },
        { q: "Vai lasīšana otrādi ir tas pats?", a: "Gandrīz. Lasīšana otrādi parasti nozīmē lasīt vārdus no beigām vai apgrieztu tekstu; šeit atspoguļots viss teksts, tāpēc apgriezti ir arī paši burti." },
        { q: "Vai lasīšanas spēles ir bezmaksas?", a: "«Lasīšana otrādi» ir bez maksas, bet šī spēle ietilpst Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Burdona tests ─────────────────────────
  {
    key: "bourdon-test",
    slug: "burdona-tests",
    name: "Burdona tests",
    blurb: "Burdona izsvītrošanas tests kā spēle: atrodiet un saskaitiet visus mērķus režģī.",
    page: {
      title: "Burdona tests tiešsaistē: uzmanības tests kā spēle",
      description:
        "Burdona tests kā uzmanības spēle: skaitiet burtus, ciparus, kauliņa punktus vai zvaigznājus. No kurienes nāk tests un kā izvairīties no kļūdām.",
      h1: "Burdona tests: klasisks uzmanības tests kā spēle",
      cluster: "Burdona tests · uzmanības tests · koncentrēšanās",
      lead:
        "Klasisks uzmanības uzdevums kā spēle: lietotnē Brainura tas ir zīmju pilns režģis un viens mērķis. Uzmanīgi pārskatiet režģi, saskaitiet katru mērķa parādīšanos un izvēlieties pareizo skaitli, pirms beidzies laiks.",
      howToPlay: [
        { title: "Apskatiet mērķi", text: "Virs režģa ir burts, cipars, kauliņa puse vai zvaigznājs." },
        { title: "Meklējiet un skaitiet", text: "Saskaitiet katru mērķa parādīšanos režģī." },
        { title: "Izvēlieties skaitli", text: "No atbildēm izvēlieties pareizo summu." },
        { title: "Laikam ejot", text: "Atbildiet, pirms beidzies laiks. Augstos līmeņos režģi ir pilnāki, bet zīmes līdzīgākas." },
      ],
      sections: [
        {
          id: "rezimi",
          h2: "Četri režīmi",
          blocks: [
            {
              t: "table",
              head: ["Režīms", "Ko skaitāt", "Kur ir grūtība"],
              rows: [
                ["**Burti**", "Mērķa burtu", "Līdzīgi burti, piemēram, b un d"],
                ["**Cipari**", "Mērķa ciparu", "Līdzīgi cipari, piemēram, 6 un 9"],
                ["**Kauliņš**", "Vienu kauliņa pusi", "Ar vienu skatienu atšķirt piecus un sešus punktus"],
                ["**Zvaigznāji**", "Zvaigžņu rakstu", "Raksti zīmju vietā"],
              ],
            },
            shot("Burdona tests", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "kas-tas-ir",
          h2: "Kas ir Burdona tests",
          blocks: [
            {
              t: "p",
              text: "Uzdevums sniedzas līdz franču psihologam **Benžamenam Burdonam** (Benjamin Bourdon), kurš deviņpadsmitā gadsimta beigās aprakstīja eksperimentu ar burtu izsvītrošanu. Tā varianti, **izsvītrošanas testi**, psiholoģijā joprojām tiek izmantoti, lai noteiktu, cik noturīga un selektīva ir uzmanība: cik vienmērīgi cilvēks pārskata materiālu, neizlaižot mērķus un neskaitot tos divreiz.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Spēle, nevis izmeklējums",
              text: "Pie psihologa tas ir mērīšanas instruments ar stingru procedūru un normām. Šeit tā ir spēle treniņam pieaugušajiem: rezultāts neko nediagnosticē, bet uzmanības traucējumus var novērtēt tikai speciālists.",
            },
          ],
        },
        {
          id: "gimene",
          h2: "Uzmanības tests un tā radinieki: no burtiem līdz d2",
          blocks: [
            {
              t: "p",
              text: "Pēc Burdona radās daudz līdzīgu uzdevumu. Visiem ir tā pati uzbūve: daudz materiāla pārskatīšanai, maz mērķu starp līdzīgām zīmēm un laiks, kas iet.",
            },
            {
              t: "table",
              head: ["Uzdevums", "Ko meklējat"],
              rows: [
                ["**Burtu izsvītrošana**", "Viena vai divu burtu drukātu burtu rindās"],
                ["**d2 tests**", "Burta d ar divām svītriņām starp burtiem d un p ar citu svītriņu skaitu"],
                ["**Šī spēle**", "Burtus, ciparus, kauliņa puses vai zvaigznājus, ko skaitāt, nevis izsvītrojat"],
              ],
              note: "Psiholoģijā šos uzdevumus pasniedz pēc stingriem noteikumiem; spēlē tie paredzēti tikai treniņam.",
            },
          ],
        },
        {
          id: "bez-kludam",
          h2: "Koncentrēšanās: kā bez kļūdām",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Turieties pie stingra maršruta", text: "Rinda pēc rindas, kā lasot. Lēkāšana pa režģi ir galvenais izlaidumu un dubultas skaitīšanas iemesls." },
                { title: "Skaitiet uzreiz", text: "Summu turiet pārskatīšanas laikā, nevis mēģiniet to ieraudzīt ar vienu skatienu." },
                { title: "Pārbaudiet līdzīgās zīmes", text: "Ātrs otrs skatiens maksā mazāk nekā nepareiza atbilde." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Vēl viens klasisks uzmanības vingrinājums",
              text: "Stroop tests: izvēlieties krāsu, nevis vārdu, un izmēriet savu Strūpa efektu.",
              button: "Izmēģināt tiešsaistē",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ko mēra izsvītrošanas tests?", a: "Noturīgu un selektīvu uzmanību: spēju ilgi un precīzi meklēt mērķi starp traucējošām zīmēm. Spēle paredzēta treniņam, nevis mērīšanai." },
        { q: "Vai tas ir Burdona tests, kādu veic psihologi?", a: "Nē. Psihologs izmanto standartizētu versiju ar precīzu procedūru un normām. Šī spēle pārņem tikai ideju un paredzēta treniņam pieaugušajiem." },
        { q: "Vai spēle ir bezmaksas?", a: "Tā ir Premium spēle, kas ietilpst Premium abonementā." },
      ],
      updated: U,
    },
  },
];
