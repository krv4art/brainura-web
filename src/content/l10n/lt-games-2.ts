// Lietuviški žaidimų puslapiai, antra dalis (04.12.2026). Branduoliai — docs/growth/seo/pages/games/<key>.lt.md. Kreipinys „jūs“.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./lt-games";

const U = "2026-12-04";

export const LT_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Stačiakampiai) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Stačiakampiai",
    blurb: "Japoniškas galvosūkis Shikaku: padalykite tinklelį į stačiakampius pagal skaičius.",
    page: {
      title: "Shikaku: loginio galvosūkio taisyklės ir patarimai",
      description:
        "Shikaku – japoniškas loginis galvosūkis: padalykite tinklelį į stačiakampius, kurių plotas lygus skaičiui juose. Taisyklės, patarimai ir lygiai.",
      h1: "Shikaku: loginis galvosūkis su stačiakampiais",
      cluster: "Shikaku · loginiai galvosūkiai · japoniški galvosūkiai",
      lead:
        "Shikaku – japoniškas loginis galvosūkis: tinklelį dalijate į stačiakampius taip, kad kiekviename būtų lygiai vienas skaičius ir kad tas skaičius būtų lygus stačiakampio plotui. Skaičiuojate tik langelius, visa kita – logika. Programėlėje Brainura žaidimas vadinasi „Stačiakampiai“.",
      howToPlay: [
        { title: "Pieškite", text: "Perbraukite pirštu per tinklelį ir nupiešite stačiakampį." },
        { title: "Vienas skaičius daliai", text: "Kiekviename stačiakampyje – lygiai vienas skaičius." },
        { title: "Plotas = skaičius", text: "Langelių skaičius lygus tam skaičiui." },
        { title: "Užpildykite viską", text: "Uždenkite visą tinklelį be tarpų ir persidengimų. Bakstelėję stačiakampį, jį ištrinsite." },
      ],
      sections: [
        {
          id: "formos",
          h2: "Kokius stačiakampius leidžia kiekvienas skaičius",
          blocks: [
            {
              t: "table",
              head: ["Skaičius", "Galimi stačiakampiai", "Kaip tai padeda"],
              rows: [
                ["1", "1×1", "Visada vienas langelis: pieškite iškart"],
                ["4", "1×4, 2×2, 4×1", "Trys formos, dažnai tinka tik viena"],
                ["5, 7 (pirminiai)", "1×5, 5×1 · 1×7, 7×1", "Tik tiesios juostos: daugiausia dvi kryptys"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Keturios formos: palaukite, kol paaiškės kaimynai"],
              ],
            },
            shot("Stačiakampiai", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "sprendimas",
          h2: "Kaip išspręsti Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pradėkite nuo akivaizdaus", text: "Vienetai ir skaičiai kampuose arba suspausti tarp kitų skaičių dažnai turi tik vieną galimą formą." },
                { title: "Žiūrėkite į tuščius langelius", text: "Jei iki langelio gali siekti tik vieno skaičiaus stačiakampis, langelis priklauso jam. Tai dažnai atrakina sunkų galvosūkį." },
                { title: "Naudokitės pirminiais skaičiais", text: "5 ar 7 visada yra tiesi juosta: tikrinate daugiausia dvi kryptis." },
                { title: "Tikrinkite po kiekvieno ėjimo", text: "Kiekvienas stačiakampis atima galimybių kaimynams. Pažiūrėkite, kurie gretimi skaičiai dabar vienareikšmiai." },
              ],
            },
          ],
        },
        {
          id: "loginiai-galvosukiai",
          h2: "Loginiai galvosūkiai iš Japonijos: lygiai ir kilmė",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "pirmieji tinkleliai, daug užuominų" },
                { value: "10×10", label: "didžiausi tinkleliai, mažiau užuominų" },
                { value: "1", label: "sprendimas užduočiai, be spėliojimo" },
              ],
            },
            {
              t: "p",
              text: "Tinkleliai auga per 6×6, 7×7 ir 8×8 iki 9×9 ir 10×10. Galvosūkis kilęs iš Japonijos, kur jį išpopuliarino loginių galvosūkių žurnalai; pasaulyje jis žinomas **Shikaku** vardu („padalyti į kvadratus“), programėlėje Brainura – „Stačiakampiai“.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kokios Shikaku taisyklės?", a: "Padalykite tinklelį į stačiakampius taip, kad kiekviename būtų lygiai vienas skaičius ir kad jo plotas būtų lygus tam skaičiui. Kiekvienas langelis priklauso vienam stačiakampiui." },
        { q: "Ar reikia spėlioti?", a: "Ne. Kiekviena užduotis programėlėje Brainura turi lygiai vieną sprendimą, ir jį rasite vien logika." },
        { q: "Kokie loginiai žaidimai panašūs į Shikaku?", a: "Sudoku ir kakuro priklauso tai pačiai skaičių tinklelyje galvosūkių šeimai. Sudoku taip pat yra programėlėje Brainura." },
        { q: "Ar „Stačiakampiai“ nemokami?", a: "Tai Premium žaidimas, priklausantis Premium prenumeratai." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Piešimas veidrodyje (Veidrodinis piešimas) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "piesimas-veidrodyje",
    name: "Veidrodinis piešimas",
    blurb: "Nupieškite antrąją paveikslėlio pusę simetriškai ašies atžvilgiu.",
    page: {
      title: "Piešimas veidrodyje: nupieškite simetrišką pusę",
      description:
        "Piešimas veidrodyje kaip erdvinės vaizduotės žaidimas: nupieškite simetrišką paveikslėlio pusę langelis po langelio. Veidrodinė simetrija, lygiai ir patarimai.",
      h1: "Piešimas veidrodyje: užbaikite simetrišką paveikslėlį",
      cluster: "piešimas veidrodyje · veidrodinis piešimas · veidrodinė simetrija",
      lead:
        "Žaidimas prasideda nuo pusės paveikslėlio tinklelyje. Nupieškite antrąją: tikslų atvaizdą veidrodyje, pastatytame ant punktyrinės ašies, pirštu, langelis po langelio.",
      howToPlay: [
        { title: "Pradėkite prie ašies", text: "Bakstelėkite pradžios tašką ant punktyrinės linijos." },
        { title: "Pieškite", text: "Judinkite pirštą. Linija lieka tiesi, o pakeitus kryptį kampas užsifiksuoja." },
        { title: "Taisykite atsargiai", text: "Grįžus savo linija, ji ištrinama, tačiau kiekvienas ištrintas kampas kainuoja tikslumo." },
        { title: "Tikslas", text: "Pasiekite tikslo apskritimą, ir pamatysite, kokia tiksli jūsų pusė." },
      ],
      sections: [
        {
          id: "kodel-sunku",
          h2: "Kodėl piešimas veidrodyje sunkesnis, nei atrodo",
          blocks: [
            {
              t: "p",
              text: "Veidrodis sukeičia kairę ir dešinę, o viršų ir apačią palieka vietoje. Ranka nori formą tiesiog perpiešti, todėl kiekvienas posūkis – mažas sprendimas: link ašies ar nuo jos? Kuo toliau linija nuo ašies, tuo lengviau prarasti atstumą: vieno langelio klaidą ties pirmuoju kampu tempiate iki pat tikslo.",
            },
            {
              t: "table",
              head: ["Lygis", "Ką matote piešimo metu"],
              rows: [
                ["1–10", "Teisingą kelią kaip blyškų pėdsaką"],
                ["11+", "Nieko: piešiate aklai, sprendimas parodomas tiksle"],
                ["Aukštesni", "Daugiau kampų ir daugiau atskirų paveikslėlio dalių"],
              ],
            },
            shot("Veidrodinis piešimas", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetrija",
          h2: "Veidrodinė simetrija tinklelyje: taisyklė trimis eilutėmis",
          blocks: [
            {
              t: "p",
              text: "Veidrodinė simetrija visur: drugelio sparnai, daugelio pastatų fasadai, lapas, mūsų pačių veidas, kuris vis dėlto niekada nėra visiškai simetriškas. Kadangi ją nuolat matome, atrodo, kad ją lengva atkartoti. Smegenys simetrišką formą atpažįsta akimirksniu, bet sudėlioti ją taškas po taško – kas kita: reikia matuoti atstumus ir galvoje apversti kryptis. Todėl ir patyrę piešėjai pirmuosiuose lygiuose klysta ties įstrižomis linijomis, kur vienu metu keičiasi kryptis ir atstumas nuo ašies.",
            },
            {
              t: "table",
              head: ["Pavyzdyje", "Jūsų piešiamoje pusėje"],
              rows: [
                ["Du langeliai kairėje nuo ašies", "Du langeliai dešinėje nuo ašies"],
                ["Linija aukštyn ir dešinėn", "Linija aukštyn ir kairėn"],
                ["Kampas viršuje", "Kampas tame pačiame aukštyje"],
              ],
              note: "Atstumai nuo ašies lieka tie patys, horizontalios kryptys apsiverčia, aukštis nesikeičia.",
            },
          ],
        },
        {
          id: "patarimai",
          h2: "Veidrodinis piešimas: kaip tiksliai nupiešti antrąją pusę",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pirmiausia akimis", text: "Žvilgsnis išilgai pavyzdžio prieš pradžią sutaupo vėlesnį trynimą." },
                { title: "Skaičiuokite langelius, nevertinkite iš akies", text: "Kiekvienas atspindėtas kampas nuo ašies nutolęs tiek pat, kiek originalas." },
                { title: "Nuo kampo iki kampo", text: "Raskite kitą pavyzdžio kampą, atspindėkite jo padėtį ir tik tada brėžkite liniją." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Tai ne laboratorinis „veidrodžio testas“",
              text: "Klasikinėje laboratorinėje užduotyje formą perpiešiate, o savo ranką matote tik veidrodyje. Čia ranką matote įprastai, o atspindėtą pusę piešiate jūs.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ką lavina veidrodinis piešimas?", a: "Erdvinę vaizduotę: išlaikyti formą galvoje ir ją apversti. Smagus būtent šio įgūdžio pratimas; pažadų apie didelę naudą smegenims tyrimai nepatvirtina." },
        { q: "Ar tai tas pats kaip piešimas abiem rankomis vienu metu?", a: "Ne. Piešimas abiem rankomis vienu metu – koordinacija: tam Brainura turi žaidimą „Sinchroninis piešimas“. Čia viena ranka piešia simetrišką pusę." },
        { q: "Ar tai veidrodžio testas?", a: "Ne. Klasikiniame teste formą perpiešiate ir ranką stebite veidrodyje. Čia ranką matote įprastai, o atspindėtą pusę piešiate jūs." },
        { q: "Ar žaidimas nemokamas?", a: "Tai Premium žaidimas, priklausantis Premium prenumeratai." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Veido išraiškos (Atspėk emociją) ─────────────────────────
  {
    key: "read-the-face",
    slug: "veido-israiskos",
    name: "Atspėk emociją",
    blurb: "Įvardykite emociją veide – nuo plačios šypsenos iki panieka blykstelėjusio veido.",
    page: {
      title: "Veido išraiškos: emocijų atpažinimo žaidimas",
      description:
        "Žaidimas „Atspėk emociją“: atpažinkite emocijas iš veido išraiškų – nuo plačios šypsenos iki paniekos – ir išmokite atskirti panašias.",
      h1: "Veido išraiškos: atpažinkite emociją",
      cluster: "veido išraiškos · emocijų atpažinimas · mikroišraiškos",
      lead:
        "Principas paprastas: pasirodo veidas, o jūs įvardijate emociją, kurią jis išreiškia. Aukštuose lygiuose emocijos subtilesnės, šmėsteli sekundės dalį arba matote tik akis. Taip trumpais raundais treniruojate emocijų skaitymą iš veido.",
      howToPlay: [
        { title: "Žiūrėkite", text: "Pasirodo veidas. Bakstelėkite emociją, kurią jis rodo." },
        { title: "Atsakykite greitai", text: "Kuo greitesnis atsakymas, tuo daugiau taškų gaunate už veidą." },
        { title: "Mokykitės iš klaidų", text: "Suklydote? Veidas parodomas su visa išraiška, ir užsidega teisingas pavadinimas." },
        { title: "Kilkite aukštyn", text: "Emocijos subtilesnės, atsakymai panašesni. Vėliau veidas tik šmėsteli, kartais matote tik akis." },
      ],
      sections: [
        {
          id: "zenklai",
          h2: "Veido išraiškos ir emocijų atpažinimas: į ką žiūrėti",
          blocks: [
            {
              t: "table",
              caption: "Į ką žiūrėti",
              head: ["Emocija", "Ženklai"],
              rows: [
                ["**Džiaugsmas** (nuoširdus)", "Skruostai pakyla, aplink akis atsiranda juoko raukšlelės. Mandagi šypsena dažnai lieka tik ant lūpų."],
                ["**Nuostaba**", "Antakiai pakyla lanku, akys plačiai atsimerkia, žandikaulis nusvyra."],
                ["**Baimė**", "Akys taip pat plačiai, bet antakiai suglaudžiami, o lūpos ištempiamos į šonus."],
                ["**Pyktis**", "Antakiai žemyn ir kartu, lūpos tvirtai sučiauptos."],
                ["**Pasibjaurėjimas**", "Nosis susiraukia, viršutinė lūpa pakyla."],
                ["**Panieka**", "Vienpusė: vienas lūpų kampelis įsitempia ir pakyla."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Baimė ar nuostaba?",
              text: "Abiem atvejais akys plačiai atsimerkia. Žiūrėkite į antakius: pakelti lanku reiškia nuostabą, suglausti – baimę.",
            },
            shot("Atspėk emociją", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "veidai",
          h2: "Kodu nupiešti veidai: kaip jie sukuriami",
          blocks: [
            {
              t: "p",
              text: "Veidus piešia pati programėlė pagal raumenų judesius, iš kurių sudaryta kiekviena veido išraiška, pagal tyrėjų naudojamą **veido judesių kodavimo sistemą (FACS)**. Taip žaidimas gali tiksliai nustatyti, kokia stipri išraiška, ir parodyti tą pačią emociją skirtingo amžiaus ir išvaizdos veiduose.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocijos: šešios klasikinės ir panieka" },
                { value: "1", label: "iš jų matoma tik vienoje veido pusėje" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "O mikroišraiškos?",
              text: "Trumpas veido blyksnis aukštuose lygiuose primena vadinamąsias mikroišraiškas. Tačiau tai dėmesio veidams pratimas, o ne „melo detektorius“: iš mimikos patikimai atpažinti, ar kas nors meluoja, neįmanoma.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ar emocijų atpažinimo galima išmokti?", a: "Treniruodamiesi žmonės tokiose užduotyse veido išraiškas atpažįsta greičiau ir tiksliau. Tikrame pokalbyje svarbu ir kontekstas, balsas bei kūno laikysena: žaidimą laikykite dėmesio treniruote, o ne empatijos testu." },
        { q: "Kokios emocijos yra žaidime?", a: "Džiaugsmas, liūdesys, pyktis, baimė, nuostaba, pasibjaurėjimas ir panieka, skirtingo intensyvumo." },
        { q: "Ar tai emocinio intelekto testas?", a: "Ne. Emocinio intelekto testai – klausimynai apie elgesį ir santykius. „Atspėk emociją“ – veido išraiškų atpažinimo žaidimas." },
        { q: "Ar žaidimas nemokamas?", a: "Tai Premium žaidimas, priklausantis Premium prenumeratai. Premium apima ir „Empatiją“ – greitesnį žaidimą apie malonias ir nemalonias išraiškas." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Linijų sekimas ─────────────────────────
  {
    key: "line-tracing",
    slug: "liniju-sekimas",
    name: "Linijų sekimas",
    blurb: "Akimis sekite vieną liniją per raizgalynę ir raskite, kur ji baigiasi.",
    page: {
      title: "Linijų sekimas: regimojo suvokimo pratimas",
      description:
        "Vien akimis sekite vieną liniją per raizgalynę ir raskite, kur ji baigiasi. Regimojo suvokimo ir dėmesio pratimas suaugusiems.",
      h1: "Linijų sekimas vien akimis",
      cluster: "linijų sekimas · regimasis suvokimas · dėmesio pratimas",
      lead:
        "Kairėje skaitmenys, dešinėje raidės, o viduryje – susikertančių linijų raizgalynė. Vieną liniją sekate tik akimis ir bakstelite raidę, prie kurios ji baigiasi. Tai ne darbo lapas ikimokyklinukams, o dėmesio pratimas suaugusiems: dešimtys sankirtų ir laikmatis.",
      howToPlay: [
        { title: "Raskite pradžią", text: "Po raizgalyne pasirodo skaitmuo. Raskite jo liniją kairėje." },
        { title: "Sekite akimis", text: "Eikite linija per visas sankirtas, be piršto." },
        { title: "Bakstelėkite pabaigą", text: "Bakstelėkite raidę, prie kurios linija baigiasi." },
        { title: "Kilkite aukštyn", text: "Aukštuose lygiuose daugiau linijų, sankirtų ir kilpų." },
      ],
      sections: [
        {
          id: "kilme",
          h2: "Iš kur kilo idėja",
          blocks: [
            {
              t: "p",
              text: "Žaidimas remiasi **Groffmano regimojo sekimo testu** (Groffman Visual Tracing Test) – regėjimo ir dėmesio tyrimų užduotimi: žvilgsniu sekate liniją raizgalynėje be piršto pagalbos. Akys turi likti viename kelyje, kol dešimtys kitų traukia jas šalin.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Pabandykite ant popieriaus",
              text: "Pieštuku nupieškite penkias ilgas vingiuotas linijas, kurios kuo dažniau kertasi, kairėje užrašykite skaitmenis, dešinėje raides ir paprašykite ko nors vien akimis pasakyti, kur baigiasi 3 linija. Paskui apsikeiskite vaidmenimis. Greitai paaiškėja, kad sunkiausios – aštrios sankirtos: būtent ten ir žaidime daugiausia klaidų.",
            },
            {
              t: "p",
              text: "Aukštuose lygiuose atsiranda kilpų, kuriose linija grįžta beveik ten, iš kur pradėjo, ir ilgų atkarpų, einančių visai šalia viena kitos. Tada padeda išlaikyti galvoje kryptį, kuria linija ėjo paskutinį kartą, ir kiekvienoje sankirtoje tęsti ta pačia kryptimi. Žaidime linija niekada staigiai nelūžta be priežasties.",
            },
            shot("Linijų sekimas", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "patarimai",
          h2: "Linijų sekimas: kaip nepamesti linijos",
          blocks: [
            {
              t: "ul",
              items: [
                "**Sankirtoje sulėtinkite.** Dauguma klaidų atsiranda ten, kur dvi linijos susiliečia aštriu kampu. Prieš tęsiant patikrinkite, kur veda jūsų.",
                "**Be rankų.** Pirštu lengviau, ir būtent todėl šis žaidimas – apie akis.",
                "**Kelias pamestas? Pradėkite iš naujo.** Grįžkite į pradžią, užuot spėliojus raizgalynės viduryje.",
              ],
            },
            {
              t: "p",
              text: "Greitis ateis pats. Pirmieji raundai eina lėtai, nes akys mokosi atpažinti teisingą kryptį kiekvienoje sankirtoje, o po kelių dienų žvilgsnis slysta patikimiau. Sąžiningam palyginimui žaiskite tuo pačiu paros metu ir tame pačiame įrenginyje: mažas telefono ekranas sunkesnis už planšetę, nes sankirtos tankesnės. Raundo pabaigoje žiūrėkite į klaidų skaičių, ne tik į laiką: tikslumas čia svarbesnis už greitį.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Dar vienas pratimas tik akims",
              text: "Šultės lentelė: periferiniu matymu raskite skaičius nuo 1 iki 25 iš eilės.",
              button: "Išbandyti internetu",
            },
          ],
        },
      ],
      faq: [
        { q: "Ką lavina šis pratimas?", a: "Kelio sekimas tarp trukdančių elementų reikalauja sekamųjų akių judesių ir atrankinio dėmesio. Kaip ir kiekviename loginiame žaidime, daugiausia tobulėjate pačiame žaidime." },
        { q: "Kodėl nesekti pirštu?", a: "Pirštu daug lengviau: jis laiko vietą, kol akys klaidžioja. Esmė ta, kad kelią laikytų tik žvilgsnis." },
        { q: "Ar tai regimojo suvokimo pratimai vaikams?", a: "Darbo lapai ikimokyklinukams lavina ką kita. Šis žaidimas skirtas suaugusiems: dešimtys susikertančių linijų, kilpos ir laikmatis." },
        { q: "Ar žaidimas nemokamas?", a: "Taip, tai vienas iš nemokamų žaidimų programėlėje Brainura, be reklamų." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (galvosūkiai su paveikslėliais) ─────────────────────────
  {
    key: "mathmoji",
    slug: "matematiniai-galvosukiai-su-paveiksleliais",
    name: "Mathmoji",
    blurb: "Veiksmai su paveikslėliais: išsiaiškinkite kiekvieno simbolio vertę ir išspręskite paskutinę eilutę.",
    page: {
      title: "Matematiniai galvosūkiai su paveikslėliais ir jaustukais",
      description:
        "Matematiniai galvosūkiai su paveikslėliais suaugusiems: raskite skaičių už kiekvieno simbolio ir išspręskite paskutinį veiksmą. Pavyzdys su sprendimu.",
      h1: "Matematiniai galvosūkiai su paveikslėliais: žaidimas „Mathmoji“",
      cluster: "matematiniai galvosūkiai su paveikslėliais · matematiniai galvosūkiai · jaustukų galvosūkiai",
      lead:
        "Atrodo taip: keli veiksmai, kuriuose vietoje skaičių stovi simboliai. Išsiaiškinkite, kiek vertas kiekvienas paveikslėlis, ir išspręskite paskutinę eilutę. Tokios užduotys sklando socialiniuose tinkluose; programėlėje Brainura žaidimas vadinasi „Mathmoji“.",
      howToPlay: [
        { title: "Žiūrėkite", text: "Kiekvienas simbolis reiškia tam tikrą skaičių." },
        { title: "Spręskite žingsnis po žingsnio", text: "Pradėkite nuo veiksmo su vienu nežinomuoju, tada įstatykite." },
        { title: "Atsakykite", text: "Išspręskite paskutinę eilutę ir pasirinkite teisingą atsakymą." },
      ],
      sections: [
        {
          id: "pavyzdys",
          h2: "Matematiniai galvosūkiai su paveikslėliais: pavyzdys su sprendimu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Čia tik viena simbolio rūšis, todėl obuolys vertas **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + du bananai = 18, todėl bananas vertas **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Aukštesniuose lygiuose veiksmai gudresni, bet principas tas pats: randate eilutę su vienu nežinomuoju, užsirašote vertę ir einate toliau. Padeda ir sulėtinti ties paskutine eilute, nes būtent ten dauguma suklysta: žvilgsnis praslysta pro ženklą ar paveikslėlių skaičių, o ranka jau renkasi laukiamą atsakymą. Trumpas patikrinimas, trunkantis dvi sekundes, išgelbsti visą raundą.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metodas",
          h2: "Lygtys su paveikslėliais: metodas keturiais žingsniais",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Raskite paprasčiausią eilutę", text: "Tą, kurioje viena simbolio rūšis, arba dvi, iš kurių vieną jau žinote." },
                { title: "Užsirašykite vertę", text: "Mintyse ar ant popieriaus: 🍎 = 10. Nepasikliaukite nuojauta." },
                { title: "Įstatykite", text: "Rastą vertę įstatykite į kitas eilutes: kiekvienoje dabar vienu nežinomuoju mažiau." },
                { title: "Dar kartą perskaitykite paskutinę eilutę", text: "Prieš renkantis atsakymą, patikrinkite ženklus, simbolių skaičių ir ko iš tikrųjų klausiama." },
              ],
            },
            {
              t: "p",
              text: "Tai ta pati procedūra kaip lygčių sistemos mokykloje, tik su vaisiais ir gyvūnais vietoje x ir y. Kas eina žingsnis po žingsnio, klysta daug rečiau už tą, kuris spėlioja iš akies.",
            },
          ],
        },
        {
          id: "spastai",
          h2: "Kaip išvengti spąstų",
          blocks: [
            {
              t: "p",
              text: "Neteisingi atsakymai nėra atsitiktiniai: jie kyla iš tipinių klaidų. Per lengvą atsakymą verta patikrinti:",
            },
            {
              t: "ul",
              items: [
                "**sukeistas ženklas**: + perskaitytas kaip −;",
                "**pamirštas kartotinis**: simbolis įskaičiuotas kartą vietoje dviejų;",
                "atsakymas, **vienetu didesnis ar mažesnis**;",
                "**sukeistos dviejų simbolių vertės**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Kai kuriose užduotyse klausimas apverstas: ieškote simbolio vertės arba trūkstamo ženklo veiksme. Pirmiausia perskaitykite, ko klausiama, tada skaičiuokite.",
            },
          ],
        },
        {
          id: "tinklai",
          h2: "Matematiniai galvosūkiai suaugusiems: kodėl jais taip dalijamasi",
          blocks: [
            {
              t: "p",
              text: "Veiksmai su jaustukais atrodo kaip pokštas, bet tai tikra algebra: kiekvienas simbolis – kintamasis, o sprendimas – tas pats įstatymas kaip mokykloje. Paprasti paveikslėliai ir gudri paskutinė eilutė: todėl jais dalijamasi ir dėl rezultato ginčijamasi.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ar reikia gerai skaičiuoti?", a: "Ne. Veiksmai paprasti, sunkumas – atidžiame skaityme ir logikoje žingsnis po žingsnio." },
        { q: "Ar tai galvosūkiai vaikams?", a: "Pirmuosius lygius įveiks kiekvienas, bet vėliau atsiranda gudresnių užduočių suaugusiems: spąstai atsakymuose ir apversti klausimai." },
        { q: "Ar „Mathmoji“ nemokamas?", a: "Tai Premium žaidimas, priklausantis Premium prenumeratai." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Skaičių gyvatėlė ─────────────────────────
  {
    key: "math-snake",
    slug: "skaiciu-gyvatele",
    name: "Skaičių gyvatėlė",
    blurb: "Veskite gyvatėlę prie teisingo atsakymo: neteisingas skaičius baigia žaidimą.",
    page: {
      title: "Skaičių gyvatėlė: gyvatėlės žaidimas su veiksmais",
      description:
        "Gyvatėlės žaidimas su veiksmais: veskite gyvatėlę prie teisingo atsakymo, neteisingas skaičius baigia žaidimą. Žaidimo taisyklės ir patarimai.",
      h1: "Skaičių gyvatėlė: gyvatėlė su veiksmais",
      cluster: "skaičių gyvatėlė · gyvatėlės žaidimas · matematiniai žaidimai",
      lead:
        "Klasikinė gyvatėlė su vienu pakeitimu: virš lentos yra veiksmas, o gyvatėlė turi suėsti teisingą atsakymą. Įkando neteisingą skaičių – pabaiga.",
      howToPlay: [
        { title: "Skaičiuokite", text: "Išspręskite veiksmą debesėlyje." },
        { title: "Valdykite", text: "Rodyklėmis veskite gyvatėlę prie teisingo atsakymo." },
        { title: "Be klaidų", text: "Neteisingas skaičius iškart baigia žaidimą." },
        { title: "Augimas", text: "Kiekvienas teisingas atsakymas atneša naują veiksmą ir ilgesnę gyvatėlę. Pro kraštą pateksite į kitą pusę, bet įkąsti sau į uodegą negalima." },
      ],
      sections: [
        {
          id: "dvi-uzduotys",
          h2: "Skaičių gyvatėlė: dvi užduotys vienu metu",
          blocks: [
            {
              t: "p",
              text: "Žaidimas verčia vienu metu skaičiuoti ir planuoti kelią. Sustoti ir pagalvoti negalite: gyvatėlė nuolat juda, todėl atsakymas turi ateiti, kol valdote. Vėliau veiksmai sunkesni, o gyvatėlė greitesnė ir ilgesnė.",
            },
            {
              t: "p",
              text: "Todėl čia dažniau sugenda kelias nei veiksmas: kol ieškote atsakymo, turite žinoti, kur galva ir uodega ir kuris kelias iki teisingo skaičiaus dar laisvas. Skaičiavimas galvoje ir planavimas varžosi dėl to paties dėmesio. Tarp matematinių žaidimų tai vienas iš nedaugelio, kur neužtenka žinoti atsakymą: iki jo dar reikia nusigauti.",
            },
            {
              t: "p",
              text: "Žaidimo greitis auga palaipsniui. Pirmuosiuose lygiuose pakanka laiko apskaičiuoti atsakymą ir tik tada pasukti, o lenta beveik tuščia. Vėliau lentoje atsiranda daugiau įtikinamai atrodančių skaičių, pavyzdžiui, vienetu didesnis atsakymas ar neteisingo veiksmo rezultatas, todėl grubus įvertinimas nebepadeda. Ilga gyvatėlė užima vis daugiau vietos, ir kiekvieną posūkį reikia planuoti keliais langeliais į priekį.",
            },
            {
              t: "compare",
              good: { title: "Galima pataisyti", items: ["Prastą posūkį", "Ilgą lankstą aplinkui", "Perėjimą pro kraštą"] },
              bad: { title: "Žaidimo pabaiga", items: ["Suėsti neteisingą skaičių", "Įkąsti sau į uodegą"] },
            },
            shot("Skaičių gyvatėlė", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "patarimai",
          h2: "Gyvatėlės žaidimas: patarimai",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pirmiausia skaičiuokite, tada valdykite", text: "Prastą posūkį pataisysite, neteisingo skaičiaus – ne." },
                { title: "Naudokitės kraštais", text: "Išeiti vienoje pusėje ir įeiti kitoje dažnai yra trumpiausias kelias." },
                { title: "Saugokite uodegą", text: "Gyvatėlei augant, sukite taip, kad liktų vietos kitam veiksmui." },
              ],
            },
            {
              t: "p",
              text: "Geras įprotis – iškart po naujo veiksmo peržvelgti visą lentą: kur teisingas skaičius, kur spąstai ir koks trumpiausias kelias, nepraeinant pro neteisingus skaičius. Kas suplanuoja pirmą posūkį dar prieš gyvatėlei pajudant link jo, retai atsiduria aklavietėje.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium žaidimas",
              text: "Premium žaidimai priklauso Premium prenumeratai. Gera pradžia – „Greita matematika“, nemokamas skaičiavimo mintyse pratimas.",
            },
          ],
        },
      ],
      faq: [
        { q: "Koks skaičiavimas yra žaidime?", a: "Greitas skaičiavimas mintyse, kuris žaidžiant sunkėja." },
        { q: "Kuo jis skiriasi nuo įprastos gyvatėlės?", a: "Valdymas toks pat, bet tikras „maistas“ tik vienas: teisingas veiksmo atsakymas. Bet kuris kitas skaičius baigia žaidimą, todėl pirmiausia skaičiuokite, tada valdykite." },
        { q: "Ar „Skaičių gyvatėlė“ nemokama?", a: "Tai Premium žaidimas, priklausantis Premium prenumeratai. Nemokama alternatyva – „Greita matematika“." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Veidrodinis skaitymas ─────────────────────────
  {
    key: "mirror-reading",
    slug: "veidrodinis-skaitymas",
    name: "Veidrodinis skaitymas",
    blurb: "Perskaitykite veidrodiškai apverstą tekstą ir atsakykite į klausimą.",
    page: {
      title: "Veidrodinis skaitymas: kaip skaityti veidrodinį raštą",
      description:
        "Trumpas tekstas veidrodiniu raštu arba aukštyn kojomis, paskui klausimas. Kodėl tai sunku, kaip skaityti greičiau ir Leonardo da Vinčis.",
      h1: "Veidrodinis skaitymas: atspindėtas ir apverstas tekstas",
      cluster: "veidrodinis skaitymas · skaitymas atbulai · veidrodinis raštas",
      lead:
        "Trumpas tekstas užrašytas veidrodiškai, tarsi matytumėte jį veidrodyje. Perskaitykite jį, kol nesibaigė laikas, ir atsakykite į klausimą. Šis žaidimas turi seserį – „Skaitymą aukštyn kojomis“, kuriame tekstas apverstas.",
      howToPlay: [
        { title: "Skaitykite", text: "Atidžiai perskaitykite atspindėtą tekstą. Laiko turite tiek, kiek leidžia lygis." },
        { title: "Atsakykite", text: "Atsakykite į klausimą apie perskaitytą tekstą." },
        { title: "Kilkite aukštyn", text: "Aukštuose lygiuose kai kurie žodžiai išsilieja, raidės suartėja, o tekstas pasvyra." },
      ],
      sections: [
        {
          id: "kodel-sunku",
          h2: "Kodėl veidrodinį raštą sunku skaityti",
          blocks: [
            { t: "p", text: "Patyręs skaitytojas atpažįsta visą žodį vienu žvilgsniu. Kai tekstą atspindite, šis trumpinys dingsta:" },
            {
              t: "ul",
              items: [
                "raidės kaip **b** ir **d**, **p** ir **q** virsta viena kita;",
                "pažįstamos žodžių formos išnyksta;",
                "akys turi eiti iš dešinės į kairę.",
              ],
            },
            {
              t: "p",
              text: "Todėl veidrodinis skaitymas iš pradžių vyksta lėtai, panašiai kaip skaitymas atbulai: skaitote beveik raidė po raidės ir greitėjate, kai atspindėtos formos tampa įprastos. Kadangi po teksto eina klausimai, jo iššifruoti neužtenka: turinį reikia išlaikyti, kol dėmesys sutelktas į raides.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Pabandykite be programėlės",
              text: "Užrašykite savo vardą ant popieriaus, priglauskite jį prirašyta puse prie lango ar prieš veidrodį ir garsiai perskaitykite atspindį. Paskui tą patį su ilgesniu sakiniu. Paprastai pirmas žodis eina sunkiai, bet po kelių sekundžių akis ima gaudyti atspindėtas raides: būtent tai žaidimas ir treniruoja, tik namuose.",
            },
            shot("Veidrodinis skaitymas", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Nuo Leonardo da Vinčio iki šio žaidimo",
          blocks: [
            {
              t: "p",
              text: "Žymiausias veidrodinio rašto meistras – Leonardas da Vinčis: savo užrašų knygeles jis pildė atspindėtu raštu iš dešinės į kairę.",
            },
            {
              t: "table",
              head: ["Žaidimas", "Kaip apverstas tekstas", "Prieiga"],
              rows: [
                ["**Skaitymas aukštyn kojomis**", "Aukštyn kojomis", "Nemokamai"],
                ["**Šis žaidimas**", "Veidrodiškai iš kairės į dešinę", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Vaikams, kurie mokosi rašyti, raidžių apvertimas ir veidrodinis rašymas įprasti ir dažniausiai praeina savaime. Jei tai kelia nerimą, pasitarkite su specialistu (mokytoju, logopedu ar pediatru): šis žaidimas apie tai nieko nepasako.",
            },
          ],
        },
        {
          id: "patarimai",
          h2: "Skaitymas atbulai ir veidrodiškai: kaip greičiau",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pradėkite dešinėje", text: "Raskite eilutės pradžią ir skaitykite blokais po du ar tris žodžius." },
                { title: "Remkitės prasme", text: "Kai tema aiški, daugelį žodžių atspėsite iš pirmųjų raidžių." },
                { title: "Negrįžkite", text: "Skaitykite pirmyn: klausimai susiję su esme, o ne su kiekvienu žodžiu." },
              ],
            },
            {
              t: "cta",
              href: "/straipsniai/greitasis-skaitymas",
              title: "O įprastas skaitymas?",
              text: "Ką mokslas sako apie greitąjį skaitymą ir kaip iš tiesų skaityti greičiau neprarandant turinio.",
              button: "Skaityti straipsnį",
            },
          ],
        },
      ],
      faq: [
        { q: "Ar verta treniruoti veidrodinį skaitymą?", a: "Tai smagus būdas vėl apsunkinti automatinį įgūdį, o su pratybomis skaitote greičiau. Įrodymų, kad tai apskritai pagerina skaitymą ar mąstymą, nėra: laikykite tai iššūkiu." },
        { q: "Kuo skiriasi nuo rašymo veidrodiniu raštu?", a: "Tai dvi to paties dalyko pusės: veidrodiniu raštu rašote atspindėtai kaip Leonardas; čia tokį tekstą skaitote." },
        { q: "Ar skaitymas atbulai – tas pats?", a: "Beveik. Skaitymas atbulai paprastai reiškia skaityti žodžius nuo galo; čia atspindėtas visas tekstas, todėl apverstos ir pačios raidės." },
        { q: "Ar skaitymo žaidimai nemokami?", a: "„Skaitymas aukštyn kojomis“ nemokamas, o šis žaidimas priklauso Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Burdono testas ─────────────────────────
  {
    key: "bourdon-test",
    slug: "burdono-testas",
    name: "Burdono testas",
    blurb: "Burdono išbraukimo testas kaip žaidimas: raskite ir suskaičiuokite visus tikslus tinklelyje.",
    page: {
      title: "Burdono testas internetu: dėmesio testas kaip žaidimas",
      description:
        "Burdono testas kaip dėmesio žaidimas: skaičiuokite raides, skaitmenis, kauliuko akutes ar žvaigždynus. Iš kur kilęs testas ir kaip išvengti klaidų.",
      h1: "Burdono testas: klasikinis dėmesio testas kaip žaidimas",
      cluster: "Burdono testas · dėmesio testas · dėmesio koncentracija",
      lead:
        "Klasikinė dėmesio užduotis kaip žaidimas: programėlėje Brainura turite ženklų pilną tinklelį ir vieną tikslą. Atidžiai peržvelkite tinklelį, suskaičiuokite kiekvieną tikslo pasirodymą ir pasirinkite teisingą skaičių, kol nesibaigė laikas.",
      howToPlay: [
        { title: "Pažiūrėkite tikslą", text: "Virš tinklelio – raidė, skaitmuo, kauliuko pusė ar žvaigždynas." },
        { title: "Ieškokite ir skaičiuokite", text: "Suskaičiuokite kiekvieną tikslo pasirodymą tinklelyje." },
        { title: "Pasirinkite skaičių", text: "Iš atsakymų pasirinkite teisingą sumą." },
        { title: "Laikui bėgant", text: "Atsakykite, kol nesibaigė laikas. Aukštuose lygiuose tinkleliai pilnesni, o ženklai panašesni." },
      ],
      sections: [
        {
          id: "rezimai",
          h2: "Keturi režimai",
          blocks: [
            {
              t: "table",
              head: ["Režimas", "Ką skaičiuojate", "Kur sunkumas"],
              rows: [
                ["**Raidės**", "Tikslinę raidę", "Panašios raidės, pavyzdžiui, b ir d"],
                ["**Skaitmenys**", "Tikslinį skaitmenį", "Panašūs skaitmenys, pavyzdžiui, 6 ir 9"],
                ["**Kauliukas**", "Vieną kauliuko pusę", "Atskirti penkias ir šešias akutes vienu žvilgsniu"],
                ["**Žvaigždynai**", "Žvaigždžių raštą", "Raštai vietoje ženklų"],
              ],
            },
            shot("Burdono testas", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "kas-tai",
          h2: "Kas yra Burdono testas",
          blocks: [
            {
              t: "p",
              text: "Užduotis siekia prancūzų psichologą **Benjaminą Bourdoną**, kuris devyniolikto amžiaus pabaigoje aprašė eksperimentą su raidžių išbraukimu. Jos variantai, **išbraukimo testai**, psichologijoje iki šiol naudojami nustatyti, koks ištvermingas ir atrankus dėmesys: kaip tolygiai žmogus peržiūri medžiagą, nepraleisdamas tikslų ir neskaičiuodamas jų dukart.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Žaidimas, ne tyrimas",
              text: "Pas psichologą tai matavimo priemonė su griežta procedūra ir normomis. Čia – žaidimas pratyboms suaugusiems: rezultatas nieko nediagnozuoja, o dėmesio sutrikimą gali įvertinti tik specialistas.",
            },
          ],
        },
        {
          id: "seima",
          h2: "Dėmesio testas ir jo giminaičiai: nuo raidžių iki d2",
          blocks: [
            {
              t: "p",
              text: "Po Burdono atsirado daug panašių užduočių. Visos turi tą pačią sandarą: daug medžiagos peržiūrai, mažai tikslų tarp panašių ženklų ir bėgantis laikas.",
            },
            {
              t: "table",
              head: ["Užduotis", "Ko ieškote"],
              rows: [
                ["**Raidžių išbraukimas**", "Vienos ar dviejų raidžių spausdintų raidžių eilutėse"],
                ["**d2 testas**", "Raidės d su dviem brūkšneliais tarp raidžių d ir p su kitokiu brūkšnelių skaičiumi"],
                ["**Šis žaidimas**", "Raidžių, skaitmenų, kauliuko pusių ar žvaigždynų, kuriuos skaičiuojate, o ne išbraukiate"],
              ],
              note: "Psichologijoje šios užduotys pateikiamos pagal griežtas taisykles; žaidime jos skirtos tik pratyboms.",
            },
          ],
        },
        {
          id: "be-klaidu",
          h2: "Dėmesio koncentracija: kaip be klaidų",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Laikykitės tvirto maršruto", text: "Eilutė po eilutės, kaip skaitant. Šokinėjimas po tinklelį – pagrindinė praleidimų ir dvigubo skaičiavimo priežastis." },
                { title: "Skaičiuokite iš karto", text: "Sumą laikykite peržiūros metu, užuot bandžius ją pamatyti vienu žvilgsniu." },
                { title: "Patikrinkite panašius ženklus", text: "Greitas antras žvilgsnis kainuoja mažiau nei neteisingas atsakymas." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Dar vienas klasikinis dėmesio pratimas",
              text: "Stroop testas: rinkitės spalvą, o ne žodį, ir išmatuokite savo Stroopo efektą.",
              button: "Išbandyti internetu",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ką matuoja išbraukimo testas?", a: "Ištvermingą ir atrankų dėmesį: gebėjimą ilgai ir tiksliai ieškoti tikslo tarp trukdančių ženklų. Žaidimas skirtas pratyboms, o ne matavimui." },
        { q: "Ar tai Burdono testas, kokį atlieka psichologai?", a: "Ne. Psichologas naudoja standartizuotą versiją su tikslia procedūra ir normomis. Šis žaidimas perima tik idėją ir skirtas pratyboms suaugusiems." },
        { q: "Ar žaidimas nemokamas?", a: "Tai Premium žaidimas, priklausantis Premium prenumeratai." },
      ],
      updated: U,
    },
  },
];
