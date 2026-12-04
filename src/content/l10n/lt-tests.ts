// Lietuviški testų puslapiai (lt.brainura.app, 04.12.2026): 4 testai, be skaitymo greičio testo (IReST normos lietuvių kalbai nėra).
// Branduoliai — docs/growth/seo/pages/tests/<key>.lt.md, būsena — STATUS_lt.md (programėlės saugykla).
// Paieškos frazės: Google Keyword Planner, Lietuva, 01.12.2026 (semantics_lt.md).
// Faktai ir šaltiniai kaip EN. Kreipinys „jūs“ (kaip programėlėje), kabutės „…“, be dalyvių ir būdvardžių apie naudotoją.

import type { TestPageContent } from "./index";

const U = "2026-12-04";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const LT_TESTS: TestPageContent[] = [
  // ───────────────────────── Atminties testas ─────────────────────────
  {
    key: "memory-test",
    slug: "atminties-testas",
    name: "Atminties testas",
    blurb: "Pakartokite skaitmenis iš eilės, atbulai arba langelių tvarką. Sužinokite savo atminties apimtį.",
    title: "Atminties testas internetu: trumpalaikė ir darbinė atmintis",
    description:
      "Nemokamas atminties testas internetu: įsiminkite skaitmenis iš eilės, atbulai arba langelius lentelėje ir sužinokite savo trumpalaikės atminties apimtį.",
    h1: "Atminties testas internetu",
    lead:
      "Kiek skaitmenų pajėgiate išlaikyti galvoje? Šis atminties testas parodo seką, jūs ją pakartojate, o kita seka būna vienu ženklu ilgesnė. Galite rinktis skaitmenis iš eilės, skaitmenis atbulai (darbinės atminties patikrinimas) arba langelių tvarką lentelėje, t. y. regimąją atmintį.",
    sections: [
      {
        id: "ka-matuoja",
        h2: "Ką matuoja šis atminties testas",
        blocks: [
          {
            t: "p",
            text: "Testas matuoja jūsų **atminties apimtį**: ilgiausią seką, kurią iškart po parodymo pakartojate be klaidų. Apimties užduotys – vienos seniausių psichologijoje: skaitmenų kartojimas įeina į daugelį standartizuotų kognityvinių testų, o variantas su lentele kilo iš Corsi kubelių idėjos.",
          },
          {
            t: "table",
            head: ["Režimas", "Ką tikrina", "Įprasta suaugusiųjų apimtis"],
            rows: [
              ["**Skaitmenys**", "Trumpalaikę atmintį: išlaikyti ir pakartoti skaitmenis", "maždaug 6–8 skaitmenys"],
              ["**Skaitmenys atbulai**", "Darbinę atmintį: išlaikyti ir apversti", "maždaug 4–6 skaitmenys"],
              ["**Langelių tvarka**", "Regimąją atmintį vietoms ir jų tvarkai", "maždaug 5–7 langeliai"],
            ],
          },
        ],
      },
      {
        id: "eiga",
        h2: "Kaip vyksta testas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pasirinkite režimą", text: "Skaitmenys, skaitmenys atbulai arba lentelė, tada spauskite „Pradėti“." },
              { title: "Stebėkite", text: "Skaitmenys rodomi vienas po kito; lentelėje langeliai užsidega paeiliui." },
              { title: "Pakartokite", text: "Įveskite skaitmenis (atbuliniame režime – nuo galo) arba bakstelėkite langelius ta pačia tvarka." },
              { title: "Ilgesnė seka", text: "Kiekvienas teisingas atsakymas prideda vieną elementą. Suklydote? Gaunate antrą bandymą su tuo pačiu ilgiu." },
              { title: "Jūsų apimtis", text: "Dvi klaidos iš eilės baigia testą. Rezultatas – ilgiausia be klaidų pakartota seka." },
            ],
          },
        ],
      },
      {
        id: "rezultatas",
        h2: "Ką reiškia jūsų rezultatas",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klasikinis Millerio įvertis skaitmenims iš eilės" },
              { value: "3–5", label: "vienetai vienu metu pagal vėlesnius tyrimus" },
              { value: "5–6", label: "kubeliai Corsi teste sveikiems suaugusiesiems" },
            ],
          },
          {
            t: "p",
            text: "Dešimtmečius matu buvo George'o Millerio „septyni plius minus du“, ir dauguma suaugusiųjų iš tiesų pakartoja 6–8 skaitmenis iš eilės. Vėlesni tyrimai parodė, kad tikroji riba arčiau **3–5 vienetų**: iki septynių prieiname, nes skaitmenis mintyse kartojame ir jungiame į grupes. Telefono numerį „612 34 567“ įsimename būtent grupėmis.",
          },
          {
            t: "p",
            text: "Atbulinė apimtis paprastai trumpesnė vienu–trimis elementais: apvertimas sunaudoja dalį talpos. Regimoji apimtis lentelėje šiek tiek mažesnė nei skaičių.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Internete rezultatai svyruoja labiau nei laboratorijoje: įtakos turi trukdžiai, ekrano dydis ir rašymas. Naudingiausios – jūsų pačių tendencijos, pavyzdžiui, ar geriau sekasi rytą, ar po gero miego.",
          },
        ],
      },
      {
        id: "trumpalaike-atmintis",
        h2: "Trumpalaikė atmintis: kaip įsiminti ilgas sekas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Grupuokite", text: "Jungkite skaitmenis į poras ar trejetus vos jiems pasirodžius. Šeši skaitmenys – tai trys dviženkliai skaičiai, kaip telefono numeryje." },
              { title: "Kartokite mintyse", text: "Ritmiškas kartojimas galvoje išlaiko seką šviežią, kol atsakote." },
              { title: "Lentelėje žiūrėkite į formą", text: "Užuot sekus pavienius langelius, sekite jų brėžiamą kelią: liniją, zigzagą, kampą." },
              { title: "Atbulai apverskite iškart", text: "Kiekvieną naują skaitmenį dėkite prieš jau turimus: pabaigoje atvirkštinė tvarka jau paruošta." },
            ],
          },
          {
            t: "p",
            text: "Skirtumą tarp trumpalaikės ir [darbinės atminties](/straipsniai/darbine-atmintis) aiškiname atskirame straipsnyje. Čia pakanka žinoti, kad režimas „skaitmenys iš eilės“ tikrina trumpalaikę atmintį, o „atbulai“ jau reikalauja ir apdorojimo.",
          },
        ],
      },
      {
        id: "treniruote",
        h2: "Ar rezultatą galima ištreniruoti?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "skaitmenų: vieno studento apimtis po daugiau nei 200 valandų pratybų" },
              { value: "≈ 6", label: "raidės: jo apimtis raidėms nepasikeitė" },
            ],
          },
          {
            t: "p",
            text: "Žinomame tyrime studentas skaitmenų grupes paversdavo gerai žinomais bėgimo laikais. Jo apimtis skaitmenims labai išaugo, o raidėms liko tokia pati. Tą patį vaizdą rodo smegenų treniravimo tyrimai: pažanga tikra, **bet daugiausia tik toje užduotyje, kurią treniruojate**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Yra fotografinės atminties testas.",
                fact: "Įtikinamų duomenų apie tikrą fotografinę atmintį suaugusiesiems beveik nėra. Išskirtinės atminties žmonės beveik visada naudoja išlavintus metodus.",
              },
            ],
          },
          {
            t: "p",
            text: "Dėmesiui išbandykite [Šultės lentelę](/kognityviniai-testai/sultes-lentele); kaip atsilaikote prieš trukdžius, parodys [Stroop testas](/kognityviniai-testai/stroop-testas). Kas atminčiai iš tiesų padeda, skaitykite straipsnyje [kaip pagerinti atmintį](/straipsniai/kaip-pagerinti-atminti).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Koks atminties testo rezultatas yra geras?",
        a: "Dauguma suaugusiųjų pakartoja 6–8 skaitmenis iš eilės ir 4–6 atbulai. Lentelėje paprastai 5–7 langelius. Rezultatas priklauso nuo miego, streso ir dėmesio: pakartokite testą kelis kartus ir stebėkite savo įprastą lygį, o ne vieną bandymą.",
      },
      {
        q: "Kuo skiriasi trumpalaikė ir darbinė atmintis?",
        a: "Trumpalaikė atmintis kelias sekundes išlaiko informaciją, pavyzdžiui, ką tik pasakytą telefono numerį. Darbinė atmintis leidžia su ja ir dirbti: apversti, susieti, skaičiuoti. Skaitmenų kartojimas iš eilės – trumpalaikė atmintis, atbulai – darbinė.",
      },
      {
        q: "Ar tai Alzheimerio ligos ar demencijos testas?",
        a: "Ne. Tai trumpas pratimas iš smalsumo ir treniruotei, o ne medicininis testas, ir vienos dienos prastesnis rezultatas beveik nieko nepasako. Jei nerimaujate dėl savo ar artimo žmogaus atminties pokyčių, pasitarkite su gydytoju: tam yra patikrintos priemonės.",
      },
      {
        q: "Ar yra fotografinės atminties testas?",
        a: "Iš esmės ne: įrodymų apie tikrą fotografinę atmintį suaugusiesiems beveik nėra. Labai ryškus prisiminimas vaizdais (eidetinė atmintis) aprašytas nedideliam skaičiui vaikų, o suaugusiesiems praktiškai nepasitaiko. Išskirtinės atminties žmonės remiasi išlavintais metodais, o ne „kamera galvoje“.",
      },
      {
        q: "Ar atminties apimtį galima padidinti?",
        a: "Pratybomis ir strategija – taip, bet daugiausia treniruojamai medžiagai. Žinomame tyrime studentas per daugiau nei 200 valandų padidino skaitmenų apimtį nuo maždaug 7 iki 80, nes jungė juos į žinomus bėgimo laikus, o atmintis raidėms liko ties įprastais 6.",
      },
      {
        q: "Kodėl skaitmenis įsiminti lengviau nei lentelę?",
        a: "Skaitmenis lengva kartoti mintyse. Taškus lentelėje sunku paversti žodžiais, todėl jie labiau remiasi regimąja erdvine atmintimi. Daugelis žmonių vienoje iš šių sričių pastebimai stipresni.",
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
      title: "Atminties treniruotė per kelias minutes per dieną",
      body: "Brainura siūlo atminties žaidimus, tokius kaip „Rask porą“ ir „Atminties matrica“, kurie auga kartu su jumis, ir dar 24 trumpus žaidimus dėmesiui, greičiui ir logikai. Be reklamų.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop testas ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-testas",
    name: "Stroop testas",
    blurb: "Rinkitės rašalo spalvą, o ne žodį. Išmatuokite savo Stroopo efektą.",
    title: "Stroop testas internetu: išmatuokite Stroopo efektą",
    description:
      "Stroop testas internetu: rinkitės rašalo spalvą, o ne žodį. Jūsų Stroopo efektas milisekundėmis ir kodėl skaitymas čia trukdo.",
    h1: "Stroop testas internetu",
    lead:
      "Spalvos pavadinimas parašytas spalvotu rašalu. Spustelėkite **rašalo spalvą**, o ne tai, ką perskaitote. Skamba paprastai, kol žodis ir spalva neima prieštarauti vienas kitam. Visas raundas trunka maždaug minutę.",
    sections: [
      {
        id: "kaip-veikia",
        h2: "Kaip veikia Stroop testas: žodžiai ir spalvos",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "žodžiai, vienas po kito" },
              { value: "4", label: "spalvos: raudona, žalia, mėlyna, geltona" },
              { value: "½", label: "žodžių sutampa su spalva" },
            ],
          },
          {
            t: "p",
            text: "Pusėje žodžių reikšmė ir spalva sutampa (**sutampantys**), kitoje pusėje – ne (**nesutampantys**). Spustelėkite mygtuką su rašalo spalva arba klaviatūroje paspauskite 1, 2, 3 ar 4.",
          },
          {
            t: "table",
            caption: "Jūsų rezultatas",
            head: ["Rodiklis", "Reikšmė"],
            rows: [
              ["Sutampantys", "Vidutinis laikas sutampantiems žodžiams"],
              ["Nesutampantys", "Vidutinis laikas nesutampantiems žodžiams"],
              ["**Stroopo efektas**", "Skirtumas: interferencijos kaina"],
              ["Tikslumas", "Teisingų atsakymų dalis; į laikus įskaičiuojami tik teisingi"],
            ],
          },
        ],
      },
      {
        id: "pavyzdys",
        h2: "Kaip skaityti rezultatą: pavyzdys",
        blocks: [
          {
            t: "table",
            caption: "Pavyzdys (išgalvoti skaičiai)",
            head: ["Rodiklis", "Skaičius", "Reikšmė"],
            rows: [
              ["Sutampantys", "640 ms", "Greitai: žodis ir spalva sako tą patį"],
              ["Nesutampantys", "780 ms", "Lėčiau: žodis trukdo"],
              ["**Stroopo efektas**", "140 ms", "780 − 640: interferencijos kaina"],
              ["Tikslumas", "96 %", "Beveik be klaidų: laikus galima lyginti"],
            ],
            note: "Išgalvotas pavyzdys paaiškinimui. Jūsų reikšmės priklauso nuo įrenginio, paros laiko ir nuovargio: lyginkite tik savo bandymus.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testas nematuoja intelekto ir nenustato diagnozės. Jis tik parodo, kiek šioje užduotyje jums trukdo automatiškas skaitymas.",
          },
        ],
      },
      {
        id: "efektas",
        h2: "Kodėl taip sunku: Stroopo efektas",
        blocks: [
          {
            t: "p",
            text: "Kas gerai skaito, skaito automatiškai: pažįstamo žodžio neįmanoma matyti ir kartu jo neperskaityti. O pavadinti spalvą – sąmoningas žingsnis. Kai abu keliai veda prie skirtingų atsakymų, perskaitytas žodis konkuruoja su spalva, kurią turite pasakyti, ir šiam ginčui išspręsti reikia laiko. Būtent tai nutinka, kai matote žodį „RAUDONA“, parašytą mėlynai.",
          },
          {
            t: "table",
            head: ["Paaiškinimas", "Idėja"],
            rows: [
              ["**Apdorojimo greitis**", "Žodžiai apdorojami greičiau nei spalvos ir atkeliauja pirmi"],
              ["**Automatiškumas**", "Skaitymui reikia mažiau dėmesio nei spalvai pavadinti, jis vyksta savaime"],
              ["**Šiuolaikiniai modeliai**", "Sujungia abi idėjas: stipresnis, labiau išlavintas kelias trukdo, kol jo nesustabdo dėmesys"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Originalus 1935 metų eksperimentas",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "žodžių kortelėje Stroopo eksperimente" },
              { value: "≈ 74 %", label: "daugiau laiko esant konfliktui nei su spalvotais kvadratėliais" },
              { value: "≈ 400", label: "tyrimų apie efektą 1991 m. apžvalgoje" },
            ],
          },
          {
            t: "p",
            text: "Johnas Ridley Stroopas lygino, kaip greitai dalyviai įvardija rašalo spalvą prieštaraujančiuose žodžiuose ir paprastų kvadratėlių spalvą. O žodžių skaitymas balsu nuo rašalo spalvos beveik nepriklausė. Ši **asimetrija** – efekto šerdis: automatinis procesas trukdo kontroliuojamam, bet ne atvirkščiai.",
          },
        ],
      },
      {
        id: "paskirtis",
        h2: "Kam naudojamas Stroop testas",
        blocks: [
          {
            t: "p",
            text: "Stroopo užduotis išskiria gebėjimą sustabdyti stiprų įprotį ir tapo standartiniu **slopinimo** matu – vienos pagrindinių vykdomųjų funkcijų greta darbinės atminties ir kognityvinio lankstumo. Jos variantai naudojami tyrinėjant:",
          },
          { t: "ul", items: ["dėmesį", "senėjimą", "nuovargį", "dvikalbystę"] },
          {
            t: "callout",
            kind: "warning",
            text: "Specialistai standartizuotus variantus naudoja platesnio įvertinimo dalimi ir su savomis normomis. Internetinis testas nieko nevertina, tačiau tai konkretus būdas pažiūrėti, kaip veikia jūsų dėmesys.",
          },
        ],
      },
      {
        id: "variantai",
        h2: "Stroopo užduoties variantai",
        blocks: [
          {
            t: "table",
            head: ["Variantas", "Užduotis"],
            rows: [
              ["**Emocinis**", "Pavadinti emociškai nuspalvintų žodžių spalvą; vėlavimai parodo, kas patraukia dėmesį"],
              ["**Skaičių**", "Pasirinkti fiziškai didesnį skaitmenį, kai didesnis skaičius išspausdintas mažesniu šriftu"],
              ["**Erdvinis**", "Reaguoti į rodyklės kryptį arba žodį „KAIRĖ“ ne toje pusėje"],
              ["**Atvirkštinis**", "Skaityti žodį ir nepaisyti spalvos: daug lengviau, ta pati asimetrija kaip originale"],
            ],
          },
        ],
      },
      {
        id: "geresnis-rezultatas",
        h2: "Kaip pagerinti savo rezultatą",
        blocks: [
          {
            t: "p",
            text: "Su pratybomis skirtumas tarp sutampančių ir nesutampančių žodžių paprastai mažėja. Daugeliui padeda du triukai:",
          },
          {
            t: "ul",
            items: [
              "**Šiek tiek sulieskite žvilgsnį**, kad matytumėte spalvos dėmę, o ne žodį.",
              "**Spalvą ištarkite mintyse**, kol žodis dar „neprasimušė“ į sąmonę.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Greitis ir tikslumas tempia kiekvienas į savo pusę, stebėkite abu. Mažas Stroopo efektas su daug klaidų nėra geriausias rezultatas.",
          },
          {
            t: "p",
            text: "Regimajai paieškai išbandykite [Šultės lentelę](/kognityviniai-testai/sultes-lentele), grynam greičiui – [reakcijos laiko testą](/kognityviniai-testai/reakcijos-laikas). Programėlėje Brainura to paties pavadinimo žaidimas – vienas iš 26 trumpų žaidimų su lygiais, kurie prisitaiko prie jūsų.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kas yra Stroopo efektas?",
        a: "Vėlavimas, atsirandantis, kai žodžio reikšmė ir spalva, kuria jis parašytas, prieštarauja viena kitai. Pavadinti žodžio „RAUDONA“, parašyto mėlynu rašalu, spalvą užtrunka ilgiau ir dažniau suklystama nei su žodžiu, kuris su spalva sutampa.",
      },
      {
        q: "Kas yra Stroop testas?",
        a: "Užduotis, kurioje kuo greičiau įvardijate arba spustelite spalvotų žodžių rašalo spalvą ir nepaisote jų reikšmės. Ji pirmiausia matuoja gebėjimą nuslopinti automatinį atsaką (skaitymą) dėl reikalaujamo (spalvos įvardijimo), t. y. slopinimą – vieną iš vykdomųjų funkcijų.",
      },
      {
        q: "Koks rezultatas yra geras?",
        a: "Beveik visi su nesutampančiais žodžiais atsako lėčiau, todėl teigiamas skirtumas normalus. Mažas skirtumas esant aukštam tikslumui reiškia, kad su interferencija tvarkotės gerai. Rezultatai tarp bandymų nemažai svyruoja: lyginkite kelis bandymus tame pačiame įrenginyje.",
      },
      {
        q: "Kas atrado Stroopo efektą?",
        a: "Amerikiečių psichologas Johnas Ridley Stroopas klasikinius eksperimentus paskelbė 1935 m. savo disertacijoje. Kad spalvos įvardijimas vyksta lėčiau nei žodžio skaitymas, žinota ir anksčiau, tačiau Stroopas parodė, kaip stipriai prieštaraujantys žodžiai sulėtina spalvos įvardijimą.",
      },
      {
        q: "Ar galima daryti Stroop testą, jei blogai skiriu spalvas?",
        a: "Pabandyti galima, bet jei kurią nors iš keturių spalvų sunku atskirti, rezultatas matuoja jūsų spalvų regėjimą, o ne Stroopo efektą. Dėl visa ko ant mygtukų užrašyti spalvų pavadinimai.",
      },
      {
        q: "Ar tai medicininis ar diagnostinis testas?",
        a: "Ne. Specialistai standartizuotus Stroopo užduoties variantus naudoja platesnio įvertinimo dalimi. Ši internetinė versija skirta smalsumui ir treniruotei, o rezultatas apie jūsų sveikatą nieko nepasako.",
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
      title: "Žaiskite Stroopo testą kasdien",
      body: "Žaidimas „Stroopo testas“ programėlėje Brainura palaipsniui sunkėja kartu su jumis, o dar laukia 25 trumpi žaidimai atminčiai, dėmesiui ir logikai. Be reklamų.",
    },
    updated: U,
  },

  // ───────────────────────── Reakcijos laikas ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reakcijos-laikas",
    name: "Reakcijos laiko testas",
    blurb: "Bakstelėkite, kai laukas tampa žalias. Penki bandymai, vidurkis milisekundėmis.",
    title: "Reakcijos laikas: testas internetu milisekundėmis",
    description:
      "Reakcijos testas internetu: spustelėkite, kai laukas tampa žalias, ir išmatuokite reakciją milisekundėmis. Koks vidutinis reakcijos laikas ir kas jį lemia.",
    h1: "Reakcijos laikas: išmatuokite internetu",
    lead:
      "Palaukite, kol laukas taps žalias, ir spustelėkite kuo greičiau (arba bakstelėkite ekraną, arba paspauskite tarpo klavišą). Po penkių bandymų matysite rezultatą – vidurkį milisekundėmis. Nemokamai ir be registracijos.",
    sections: [
      {
        id: "kaip-veikia",
        h2: "Reakcijos testas: kaip jis veikia",
        blocks: [
          { t: "p", text: "Tai **paprastos reakcijos** testas: vienas signalas, vienas atsakas." },
          {
            t: "steps",
            items: [
              { title: "Pradėkite", text: "Spustelėkite lauką: jis tampa raudonas." },
              { title: "Palaukite", text: "Nuo 1,5 iki 4,5 sekundės: momento atspėti neįmanoma." },
              { title: "Spustelėkite ant žalio", text: "Laikas pradedamas skaičiuoti, kai laukas tampa žalias, ir sustoja spustelėjus, palietus ar paspaudus klavišą." },
              { title: "Penkis kartus", text: "Matysite kiekvieną laiką, greičiausią ir lėčiausią bandymą bei vidurkį." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Sąžiningam rezultatui stebėkite **vidurkį**, o ne pavienius spustelėjimus: vienas laimingas spustelėjimas nieko nereiškia, penki bandymai iš eilės išlygina atsitiktinumą. Geriausias vidurkis išsaugomas šioje naršyklėje.",
          },
        ],
      },
      {
        id: "norma",
        h2: "Vidutinis žmogaus reakcijos laikas: kas normalu",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "į šviesą, laboratorijoje" },
              { value: "≈ 160 ms", label: "į garsą, laboratorijoje" },
              { value: "250–350 ms", label: "įprastai naršyklės testuose" },
            ],
          },
          {
            t: "p",
            text: "Reakcijos laikas matuojamas jau daugiau nei 150 metų. Laboratorinių tyrimų apžvalgos studentams nurodo apie 190 ms į šviesą ir 160 ms į garsą, išmatuotus prietaisais, kurie beveik neprideda vėlavimo.",
          },
          {
            t: "p",
            text: "Matavimas internetu visada parodo daugiau. 60 Hz ekranas naują vaizdą nupiešia tik kas 16,7 ms, naršyklei reikia akimirkos parodyti žalią spalvą, o pelė, klaviatūra ir ypač jutiklinis ekranas prideda savo vėlavimą. To paties žmogaus rezultatai dviejuose įrenginiuose gali skirtis 30–60 ms.",
          },
          {
            t: "table",
            head: ["Vidurkis šiame teste", "Ką paprastai reiškia"],
            rows: [
              ["Mažiau nei 200 ms", "Labai greita arba labai greita įranga (laidinė pelė, didelio atnaujinimo dažnio monitorius)"],
              ["200–250 ms", "Greitas atsakas"],
              ["250–350 ms", "Įprastas intervalas naršyklės testuose"],
              ["Daugiau nei 350 ms", "Lėčiau nei įprastai: dažnai telefonas, nuovargis ar trukdžiai"],
            ],
            note: "Orientyras, ne norma. Testas nepakeičia gydytojo apžiūros: rezultatas apie jūsų sveikatą nieko nepasako.",
          },
        ],
      },
      {
        id: "sviesa-garsas",
        h2: "Šviesa ar garsas: į ką reaguojame greičiau",
        blocks: [
          {
            t: "p",
            text: "Į garsą reaguojame greičiau nei į šviesą: laboratorijoje maždaug 160 ms prieš 190 ms. Todėl testas su garso signalu visada duoda geresnius skaičius nei regimasis, ir skirtingų testų rezultatų tiesiogiai lyginti negalima.",
          },
          {
            t: "p",
            text: "Čia signalas regimasis: laukas pakeičia spalvą. Vadinasi, svarbu ir ekranas, atstumas, iš kurio žiūrite, ir apšvietimas kambaryje. Ryški saulė telefono ekrane ar langas už monitoriaus gali pridėti dešimtis milisekundžių, nes akis spalvos pokytį pastebi vėliau. Jei norite lyginti rezultatus savaitėmis, sėskite visada toje pačioje vietoje, panašioje šviesoje ir su tuo pačiu įrenginiu.",
          },
        ],
      },
      {
        id: "veiksniai",
        h2: "Kas lemia atsako laiką",
        blocks: [
          {
            t: "table",
            head: ["Veiksnys", "Poveikis"],
            rows: [
              ["**Miegas**", "Miego trūkumas patikimai sulėtina atsaką, padaro jį netolygų ir sukelia dėmesio pertrūkius."],
              ["**Amžius**", "Tūkstančių suaugusiųjų Jungtinėje Karalystėje analizė parodė, kad paprasta reakcija su metais palaipsniui lėtėja, o skirtumai tarp žmonių didėja."],
              ["**Dėmesys**", "Nuklydusios mintys, vibruojantis telefonas ar ilga serija kainuoja milisekundes."],
              ["**Įšilimas**", "Pirmieji serijos bandymai paprastai lėčiausi."],
              ["**Įrenginys**", "Ekrano atnaujinimo dažnis, įvesties vėlavimas ir naršyklės apkrova."],
            ],
          },
        ],
      },
      {
        id: "paprasta-pasirinkimo",
        h2: "Paprasta ir pasirinkimo reakcija",
        blocks: [
          {
            t: "table",
            head: ["Užduotis", "Ką turi padaryti smegenys", "Pavyzdys"],
            rows: [
              ["**Paprasta**", "Pastebėti signalą ir duoti vieną atsaką", "Šis testas"],
              ["**Pasirinkimo**", "Pasirinkti vieną iš kelių atsakų: sprendimo laikas auga su galimybių skaičiumi (Hicko dėsnis, 1952)", "Kiekvienai spalvai kitas klavišas"],
              ["**Su interferencija**", "Be to, nuslopinti automatinį, klaidingą atsaką", "[Stroop testas](/kognityviniai-testai/stroop-testas)"],
            ],
          },
        ],
      },
      {
        id: "vairuotojo-reakcija",
        h2: "Vairuotojo reakcijos laikas ir sąžiningas rezultatas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pasiruoškite", text: "Pirštas ant pelės klavišo, jutiklinio kilimėlio ar tarpo klavišo." },
              { title: "Atlaisvinkite kompiuterį", text: "Uždarykite sunkius skirtukus ir išjunkite nešiojamojo kompiuterio energijos taupymo režimą." },
              { title: "Įšilkite", text: "Pirmąją seriją laikykite bandomąja ir skaičiuokite tik kitas dvi ar tris." },
              { title: "Lyginkite sąžiningai", text: "Tik su savo ankstesniais rezultatais tame pačiame įrenginyje." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Vairuotojo reakcijos laikas?",
            text: "Skaičiuojant stabdymo kelią dažnai imamas maždaug vienos sekundės reakcija. Tai neprieštarauja 250 ms šiame teste: prie vairo netikėtą pavojų reikia pirmiausia pastebėti, atpažinti, nuspręsti stabdyti ir perkelti koją ant pedalo. Čia laukiate vieno žinomo signalo su paruoštu pirštu.",
          },
        ],
      },
      {
        id: "treniruote",
        h2: "Ar reakciją galima ištreniruoti?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kas žaidime treniruoja refleksus, viską daro greičiau.",
                fact: "Greitėjate toje užduotyje, kurią treniruojate. Įrodymų, kad tai persikelia į visai kitus kasdienius įgūdžius, daug mažiau.",
              },
            ],
          },
          {
            t: "p",
            text: "Geras reakcijos testas parodo, kokia jūsų forma šiandien, o ne kiek esate vertas. Patikimas greito atsako pagrindas – miegas, reguliarus judėjimas ir mažiau trukdžių. Jei tokie iššūkiai patinka, Brainura siūlo žaidimą „Refleksas“ ir dar 25 trumpus žaidimus atminčiai, dėmesiui, greičiui ir logikai; sunkumas prisitaiko prie jūsų.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Koks reakcijos laikas yra geras?",
        a: "Naršyklės teste, kaip šis, vidurkis iki 250 ms laikomas greitu, o daugelio žmonių rezultatai būna tarp 250 ir 350 ms. Įrenginys prideda savo vėlavimą, todėl skaičius naudingiausias lyginant savo rezultatus tame pačiame ekrane ir su ta pačia pele.",
      },
      {
        q: "Koks vidutinis žmogaus reakcijos laikas?",
        a: "Laboratoriniuose tyrimuose su specialiais prietaisais jaunų suaugusiųjų paprasta regimoji reakcija – maždaug 190–250 ms; į garsą paprastai šiek tiek greitesnė nei į šviesą. Naršyklės testuose reikšmė didesnė dėl ekrano ir įvesties vėlavimo.",
      },
      {
        q: "Kodėl telefone mano reakcija lėtesnė?",
        a: "Jutiklinis ekranas ir išmaniojo telefono ekranas prideda vėlavimą tarp spalvos pasikeitimo ir prisilietimo užfiksavimo. Mažiausias reikšmes išmatuosite kompiuteriu su laidine pele ir didelio atnaujinimo dažnio monitoriumi.",
      },
      {
        q: "Ar su metais reakcija lėtėja?",
        a: "Vidutiniškai taip. Dideli tyrimai rodo, kad paprasta reakcija suaugus palaipsniui lėtėja, ryškiau senatvėje, o skirtumai tarp žmonių dideli.",
      },
      {
        q: "Koks vairuotojo reakcijos laikas?",
        a: "Skaičiuojant stabdymo kelią paprastai imama maždaug viena sekundė, nes prie vairo pavojų reikia pastebėti, atpažinti ir perkelti koją ant pedalo. Šis testas matuoja tik paprastą reakciją į laukiamą signalą, o ne vairavimo gebėjimus.",
      },
      {
        q: "O jei spustelsiu per anksti?",
        a: "Bandymas neįskaitomas ir raundas kartojamas. Laukimas iki žalios spalvos atsitiktinis (nuo 1,5 iki 4,5 sekundės), todėl spėlioti neapsimoka.",
      },
      {
        q: "Kodėl lengvojoje atletikoje reakcija iki 0,1 sekundės – netikras startas?",
        a: "Pagal lengvosios atletikos taisykles atsakas į šūvį, greitesnis nei 0,100 s, laikomas netikru startu: manoma, kad tikras atsakas į garsą negali būti toks greitas, vadinasi, sportininkas startavo prieš šūvį.",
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
      title: "Treniruokite refleksus kasdien",
      body: "Programėlėje Brainura laukia žaidimas „Refleksas“ ir dar 25 trumpi žaidimai atminčiai, dėmesiui ir logikai. Penkios minutės per dieną, be reklamų.",
    },
    updated: U,
  },

  // ───────────────────────── Šultės lentelė ─────────────────────────
  {
    key: "schulte-table",
    slug: "sultes-lentele",
    name: "Šultės lentelė",
    blurb: "Raskite skaičius nuo 1 iki 25 iš eilės. Klasikinis dėmesio ir regimosios paieškos pratimas.",
    title: "Šultės lentelė internetu: nemokamas dėmesio pratimas",
    description:
      "Šultės lentelė internetu: raskite skaičius iš eilės lentelėse nuo 3×3 iki 7×7 ir išmatuokite savo laiką. Savaitės planas ir periferinio matymo pratimai.",
    h1: "Šultės lentelė internetu",
    lead:
      "Raskite skaičius nuo 1 iki 25 iš eilės, kuo greičiau: pasirinkite lentelę, spauskite „Pradėti“ ir bakstelėkite skaičius vieną po kito. Klaidos skaičiuojamos, bet laikrodžio nesustabdo. Šultės lentelė – dėmesio treniruotės klasika.",
    sections: [
      {
        id: "kas-tai",
        h2: "Kas yra Šultės lentelė",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasikinė lentelė, skaičiai nuo 1 iki 25" },
              { value: "3×3 – 7×7", label: "dydžiai šiame puslapyje" },
              { value: "≈ 5 min", label: "per dieną visiškai pakanka" },
            ],
          },
          {
            t: "p",
            text: "Kvadratas su atsitiktinai išdėstytais skaičiais: užduotis – rasti juos didėjimo tvarka. Lentelė pavadinta vokiečių psichiatro Walterio Schulte vardu ir iš pradžių buvo naudojama dėmesiui stebėti: kaip greitai žmogus įsitraukia į užduotį, ar išlaiko tempą ir kada ateina nuovargis.",
          },
          {
            t: "p",
            text: "Šiandien ji naudojama daugiausia pratyboms: greitojo skaitymo kursuose ji neva moko akis vienu žvilgsniu aprėpti daugiau, o daugelis ją renkasi kaip trumpą dėmesio apšilimą prieš darbą ar mokymąsi.",
          },
        ],
      },
      {
        id: "zingsnis-po-zingsnio",
        h2: "Žingsnis po žingsnio",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pasirinkite lentelę", text: "Pradžiai pakanka 3×3 ar 4×4; klasika – 5×5." },
              { title: "Spauskite „Pradėti“", text: "Pasirodo skaičiai, ir laikas eina." },
              { title: "Bakstelėkite iš eilės", text: "Pirmiausia 1, tada 2, 3 ir taip toliau iki paskutinio. Rasti skaičiai pablunka." },
              { title: "Pažiūrėkite rezultatą", text: "Ties paskutiniu skaičiumi laikrodis sustoja, ir matote laiką bei klaidas." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Žvilgsnis centre",
            text: "Lentelėse su lyginiu kraštinės ilgiu (4×4, 6×6) centrą žymi mažas raudonas taškas, nelyginėse centras – vidurinis langelis. Laikykite žvilgsnį ten, o kito skaičiaus ieškokite periferiniu matymu, užuot peržiūrėjus langelius vieną po kito.",
          },
        ],
      },
      {
        id: "savaites-planas",
        h2: "Kaip treniruotis: paprastas savaitės planas",
        blocks: [
          {
            t: "table",
            head: ["Diena", "Ką darote", "Kodėl"],
            rows: [
              ["1–2", "Dvi ar trys 4×4 lentelės be skubos", "Rasti ritmą: centras, žvilgsnis, tvarka"],
              ["3–4", "Trys 5×5 lentelės", "Klasikinis dydis, pirmasis rekordas"],
              ["5", "Viena 5×5 ir viena 6×6", "Patikrinti, ar pažanga neatsitiktinė"],
              ["6–7", "Trys–penkios 5×5 lentelės bet kuriuo dienos metu", "Palyginti rytą ir vakarą"],
            ],
            note: "Pavyzdys, ne taisyklė: reguliarumas svarbiau už lentelių skaičių.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Dažnos klaidos",
            text: "Vaikytis laiko tikslumo sąskaita, fiksuoti kiekvieną skaičių užuot naudojus periferinį matymą ir tęsti, nors nuovargis jau gadina rezultatą.",
          },
        ],
      },
      {
        id: "periferinis-matymas",
        h2: "Periferinis matymas: pratimai greitesniam laikui",
        blocks: [
          {
            t: "ul",
            items: [
              "**Atpalaiduokite žvilgsnį.** Šokinėjimas nuo langelio prie langelio lėtas; minkštas žvilgsnis į centrą padeda pagauti skaičius kraštuose.",
              "**Pirmiausia apžvelkite visą lentelę.** Prieš ieškant 1, perbėkite akimis visus langelius: dalį padėčių įsiminsite savaime.",
              "**Laikykitės pastovaus tempo.** Skuba veda prie klaidų ir jau rastų skaičių paieškos. Pirmiausia tikslumas, greitis ateis pats.",
              "**Kai pasidaro lengva, pereikite prie didesnės lentelės.** Jei 5×5 sekasi sklandžiai, išbandykite 6×6 ir 7×7.",
              "**Baikite, kol dar gerėja.** Trijų–penkių lentelių pakanka; kai laikas vėl ima ilgėti, tai ženklas baigti.",
            ],
          },
          {
            t: "p",
            text: "Jei treniruojatės dėl [greitojo skaitymo](/straipsniai/greitasis-skaitymas), paskaitykite ir tai, ką apie jį sako mokslas: periferinis matymas turi ribas, kurių pratybos nepastumia.",
          },
        ],
      },
      {
        id: "raudona-juoda",
        h2: "Gorbovo raudona-juoda lentelė ir kiti variantai",
        blocks: [
          {
            t: "table",
            head: ["Variantas", "Kaip veikia", "Ką prideda"],
            rows: [
              ["**Raidės**", "Abėcėlė vietoje skaičių", "Nauja paieškos tvarka"],
              ["**Atbulai**", "Nuo 25 iki 1", "Sulaužo įprotį skaičiuoti pirmyn"],
              ["**Raudona-juoda lentelė** (Gorbovo-Šultės)", "Skaičiai dviejų spalvų: juodi didėjimo, raudoni mažėjimo tvarka, pakaitomis", "Dėmesio perjungimas tarp dviejų užduočių"],
            ],
          },
          {
            t: "p",
            text: "Gorbovo raudona-juoda lentelė laikoma daug sunkesne už paprastą: galvoje laikote du skaičiavimus vienu metu, o tai jau savaime lankstaus dėmesio pratimas. Šie variantai turi prasmę tik tada, kai klasikinis variantas tampa lengvas.",
          },
        ],
      },
      {
        id: "nauda",
        h2: "Ką Šultės lentelės duoda ir ko neduoda",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Duoda",
              items: ["Vis greitesnę skaičių paiešką lentelėje", "Trumpą ir sąžiningą dėmesio apšilimą", "Būdą pamatyti, kaip miegas ir nuovargis veikia susikaupimą"],
            },
            bad: {
              title: "Neduoda (pagal dabartinius duomenis)",
              items: ["Gerokai greitesnio skaitymo išlaikant tą patį supratimą", "Geresnio dėmesio kasdieniame gyvenime, už lentelės ribų"],
            },
          },
          {
            t: "p",
            text: "Skaitymo tyrimų apžvalga rodo, kad šie akių pratimai neišmokys skaityti gerokai greičiau neprarandant supratimo. O smegenų treniravimo tyrimų apžvalga nustatė, kad pažanga daugiausia lieka treniruojamoje užduotyje. Todėl lentelę laikykite dėmesio treniruote, o ne trumpiausiu keliu į greitąjį skaitymą.",
          },
          {
            t: "cta",
            href: "/kognityviniai-testai/stroop-testas",
            title: "Dar vienas dėmesio pratimas",
            text: "Stroop testas: rinkitės rašalo spalvą, o ne žodį, ir pastebėkite, kaip trukdo automatinis skaitymas.",
            button: "Į testą",
          },
          {
            t: "p",
            text: "Gryną greitį išmatuosite [reakcijos laiko testu](/kognityviniai-testai/reakcijos-laikas).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kas yra Šultės lentelė?",
        a: "Kvadratinė lentelė (klasikinė – 5×5) su skaičiais nuo 1 iki 25 atsitiktine tvarka. Užduotis – kuo greičiau juos rasti ir parodyti didėjimo tvarka. Naudojama dėmesiui, regimajai paieškai ir periferiniam matymui lavinti.",
      },
      {
        q: "Ką lavina lentelė?",
        a: "Pirmiausia regimąją paiešką ir ilgalaikį dėmesį: mokotės greitai rasti tinkamą skaičių tarp panašių. Dažnai sakoma, kad lentelė plečia regėjimo lauką, tačiau įtikinamų įrodymų tam nėra. Sąžiningiau kalbėti apie būtent šios užduoties treniravimą.",
      },
      {
        q: "Koks laikas geras 5×5 lentelei?",
        a: "Internetinėms versijoms bendros normos nėra: laikas priklauso nuo įrenginio, lentelės dydžio ir bakstelėjimo būdo. Per pirmąsias pratybas rezultatas paprastai greitai gerėja, todėl stebėkite savo rekordą, o ne svetimą.",
      },
      {
        q: "Kiek treniruotis per dieną?",
        a: "Kelių lentelių, maždaug 5 minučių per dieną, visiškai pakanka. Trumpos reguliarios pratybos veikia geriau nei vienos ilgos, o atėjus nuovargiui laikas nustoja gerėti.",
      },
      {
        q: "Ar lentelė padeda greitajam skaitymui?",
        a: "Greitojo skaitymo kursuose ji naudojama, kad akys vienu žvilgsniu aprėptų daugiau. Skaitymo tyrėjai skeptiški: pati lentelė nepagreitina skaitymo išlaikant tą patį supratimą. Tai dėmesio treniruotė, o ne trumpiausias kelias į greitąjį skaitymą.",
      },
      {
        q: "Judinti akis ar laikyti žvilgsnį centre?",
        a: "Klasikinis patarimas – laikyti žvilgsnį arti centro ir skaičių ieškoti periferiniu matymu. Pradėkite nuo laisvos paieškos, o kai greitis didėja, pabandykite žvilgsnį fiksuoti centre.",
      },
      {
        q: "Kas yra raudona-juoda lentelė?",
        a: "Sunkesnis variantas (Gorbovo-Šultės lentelė) su dviejų spalvų skaičiais. Pakaitomis rodote juodus skaičius didėjimo tvarka ir raudonus mažėjimo, todėl nuolat persijungiate tarp dviejų užduočių.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Šultės lentelės kasdien kišenėje",
      body: "Žaidimas „Šultės lentelės“ programėlėje Brainura auga kartu su jumis lygis po lygio, o kartu – dar 25 trumpi žaidimai atminčiai, dėmesiui ir logikai. Be reklamų.",
    },
    updated: U,
  },
];
