// Latviešu raksti (04.12.2026): ātrlasīšana, kā uzlabot atmiņu.
// Kodoli — docs/growth/seo/pages/learn/<key>.lv.md. Fakti un avoti kā EN; IReST normas latviešu valodai nav,
// tāpēc lasīšanas ātruma testa un raksta par vidējo ātrumu nav. Uzruna «jūs», bez divdabjiem par lietotāju.

import type { Article } from "../articles";

const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const RAYNER_1998 = {
  text: "Rayner, K. (1998). Eye movements in reading and information processing: 20 years of research. Psychological Bulletin, 124(3), 372–422.",
  url: "https://doi.org/10.1037/0033-2909.124.3.372",
};
const BRYSBAERT_2019 = {
  text: "Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.",
  url: "https://doi.org/10.1016/j.jml.2019.104047",
};

export const LV_ARTICLES: Article[] = [
  // ───────────────────────── Ātrlasīšana ─────────────────────────
  {
    key: "speed-reading",
    slug: "atrlasisana",
    name: "Ātrlasīšana",
    blurb: "Vai ātrlasīšana darbojas? Ko saka zinātne un kā patiešām lasīt ātrāk.",
    title: "Ātrlasīšana: tehnikas, vingrinājumi un kas darbojas",
    description:
      "Ko pēc pētījumiem spēj ātrlasīšanas tehnika un kā lasīt ātrāk, nezaudējot izpratni. Ar metožu un vingrinājumu pārskatu.",
    h1: "Ātrlasīšana: kas patiešām darbojas",
    cluster: "ātrlasīšana · ātrlasīšanas tehnika · kā lasīt ātrāk",
    lead:
      "Ātrlasīšana dod mazāk, nekā sola: trenējoties lasīšana nedaudz paātrinās, bet vairākas reizes ātrāk – tikai uz izpratnes rēķina. Šeit īsi par to, kāpēc, kādas metodes pārbaudījuši pētnieki un kas patiešām palīdz lasīt ātrāk.",
    takeaways: [
      "Acis neslīd pa rindu, bet **lec un apstājas**; lasāt apstāšanās brīžos, kas ilgst apmēram ceturtdaļsekundi.",
      "Asi redzat tikai mazu lodziņu: apmēram **14–15 burtus** pa labi no punkta, uz kuru skatāties (mērīts angļu valodā). Neviens vingrinājums to manāmi nepaplašina.",
      "Kad ātrums krietni pārsniedz parasto, **izpratne krītas**: tas ir lielā 2016. gada pārskata galvenais secinājums.",
      "Patiešām palīdz neuzkrītošas lietas: vairāk lasīt, paplašināt vārdu krājumu un zināšanas, apzināti pārlūkot tekstu, novērst traucēkļus.",
    ],
    sections: [
      {
        id: "ka-lasam",
        h2: "Kā patiesībā notiek lasīšana",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "ilgst parasta skatiena apstāšanās: tad jūs lasāt" },
              { value: "7–9", label: "burti – tipisks acs lēciens angļu valodā" },
              { value: "14–15", label: "burtus pa labi acs redz asi (angļu val.)" },
            ],
          },
          {
            t: "p",
            text: "Acis pa rindu kustas ātros lēcienos, **sakādēs**, un apstājas **fiksācijās**. Lēciena laikā mēs gandrīz neko neredzam; lasām apstāšanās brīžos. Pieredzējis lasītājs sekundē izdara vairākas fiksācijas.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Acu kustību shēma pa rindu: fiksācijas kā punkti, sakādes kā bultas, viena atgriešanās atpakaļ",
            caption: "Fiksācijas (punkti) un sakādes (bultas) teksta rindā. Dažreiz skatiens atgriežas: tā ir regresija.",
            brief: "Схема 16:9: строка латышского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-латышски: fiksācija, sakāde, regresija.",
          },
          {
            t: "p",
            text: "Katras fiksācijas laikā ass ir tikai mazs apgabals: mērot angļu valodā, apmēram 14–15 burti pa labi no punkta un daži pa kreisi. Aiz tā vārdi ir pārāk izplūduši, lai tos atpazītu. Šī acs robeža ir galvenais iemesls, kāpēc kursu lielie solījumi atduras pret sienu.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Apmēram 10–15 % acu kustību lasot iet **atpakaļ**. Šīs regresijas parasti notiek, kad kaut ko nesaprotat. Tās ir daļa no izpratnes darba, nevis slikts ieradums, kas būtu jāizskauž.",
          },
        ],
      },
      {
        id: "metodes",
        h2: "Ātrlasīšanas tehnika: ko saka zinātne",
        blocks: [
          {
            t: "p",
            text: "2016. gadā vadošu lasīšanas pētnieku grupa rūpīgi salīdzināja kursu solījumus ar pētījumiem. Lūk, kā izskatījās populārākās metodes.",
          },
          {
            t: "table",
            head: ["Metode", "Ko sola", "Ko rāda pētījumi"],
            rows: [
              ["**Lasīšana ar pirkstu vai rādītāju**", "Acis kustas vienmērīgi", "Palīdz noturēt tempu un uzmanību. Pierādījumu, ka tā lasāt vairākas reizes ātrāk ar pilnu izpratni, nav."],
              ["**Visa rinda ar vienu skatienu**", "Izmantot perifēro redzi un aptvert vairāk", "Asais lodziņš ir mazs. Vārdus aiz tā neatpazīstat: «redzēt» nenozīmē lasīt."],
              ["**Izslēgt iekšējo balsi**", "Subvokalizācija bremzē", "Iekšējā balss izpratnei drīzāk palīdz, īpaši lasot grūtus tekstus."],
              ["**Lietotnes vārdu pa vārdam** (RSVP)", "Nav lieku acu kustību", "Atņem iespēju atgriezties, un grūtu tekstu izpratne krītas."],
              ["**Teksta pārlūkošana**", "Lasīt tikai svarīgo", "Likumīga stratēģija, ja zināt, ka ātrumu maināt pret detaļām."],
            ],
          },
          {
            t: "compare",
            good: { title: "Taisnība", items: ["Pārlūkot tekstu, kad svarīga tikai būtība", "Rādītājs, kas notur uzmanību lapā", "Apskatīt virsrakstus pirms lasīšanas"] },
            bad: { title: "Nepatiesība", items: ["Trīs reizes ātrāk ar to pašu izpratni", "Vingrinājumi, lai «redzētu» visu lapu uzreiz", "Izslēgt iekšējo balsi"] },
          },
        ],
      },
      {
        id: "kas-palidz",
        h2: "Kā lasīt ātrāk: kas patiešām palīdz",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lasiet vairāk un daudzveidīgāk", text: "Pieredzējuši lasītāji ir ātri galvenokārt tāpēc, ka vārdus atpazīst acumirklī. Un tā ir tāpēc, ka tos jau daudzreiz redzējuši." },
              { title: "Paplašiniet vārdu krājumu", text: "Katrs nezināms vārds ir maza apstāšanās. Mazāk apstāšanos – raitāk lasāt." },
              { title: "Krājiet zināšanas par tēmu", text: "Pazīstamas tēmas lasāt ātrāk un saprotat labāk: tajās ir mazāk jauna, ko apstrādāt." },
              { title: "Vispirms paskatieties apkārt", text: "Apskatiet virsrakstus, pirmo rindkopu un beigas. Zinot, kurp teksts ved, to lasīt ir vieglāk." },
              { title: "Pārlūkojiet apzināti", text: "Daudziem ikdienas tekstiem pārlūkošana ir tieši tas, kas vajadzīgs. Svarīgi godīgi zināt, ka pārlūkojat." },
              { title: "Novērsiet traucēkļus", text: "Atkārtota lasīšana, jo uzmanība aizklīda, maksā vairāk, nekā dod jebkura acu metode." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Salīdziniet «pirms» un «pēc» pēc ātruma **un** izpratnes: ņemiet līdzīgas grūtības tekstu, nomēriet laiku, aprēķiniet vārdus minūtē un īsi atstāstiet izlasīto. Pēc mēneša regulāras lasīšanas atkārtojiet.",
          },
        ],
      },
      {
        id: "vingrinajumi",
        h2: "Lasīšanas vingrinājumi: Šultes tabulas un citi treniņi",
        blocks: [
          {
            t: "p",
            text: "Šultes tabulas un līdzīgi tiešsaistes vingrinājumi ir daudzos kursos. Tā ir jautra un izmērāma uzmanības iesildīšanās, un laiks tabulā patiešām uzlabojas. Tomēr dati nerāda, ka tā uzlabotos lasīšana ar pilnu izpratni. Tāpēc trenējieties paša vingrinājuma prieka pēc.",
          },
          {
            t: "cta",
            href: "/kognitivie-testi/sultes-tabula",
            title: "Šultes tabula tiešsaistē",
            text: "Atrodiet skaitļus no 1 līdz 25 pēc kārtas pēc iespējas ātrāk. Tabulas no 3×3 līdz 7×7.",
            button: "Spēlēt",
          },
        ],
      },
      {
        id: "miti",
        h2: "Vai ātrlasīšana darbojas? Mīti un fakti",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Ar pareizajām metodēm izlasīsiet 1000 vārdu minūtē un visu sapratīsiet.", fact: "Kad ātrums krietni pārsniedz parasto, izpratne krītas. Pie ļoti liela ātruma tā jau ir pārlūkošana." },
              { myth: "Atgriezties pa rindu atpakaļ ir slikts ieradums.", fact: "Regresijas ir parastas lasīšanas daļa: tās palīdz izlabot pārpratumus." },
              { myth: "Lietotnes, kas rāda vārdus vienu pēc otra, ir īsākais ceļš uz labāku lasīšanu.", fact: "Tās atņem iespēju atgriezties, un grūtus tekstus saprotat sliktāk." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Kas ir ātrlasīšana?", a: "Metožu kopums, kas sola krietni paātrināt lasīšanu: rādītājs, veselu rindu lasīšana, subvokalizācijas izslēgšana, vārdu rādīšana vienu pēc otra. Kursi sola vairākas reizes lielāku ātrumu nekā parasti." },
      { q: "Vai ātrlasīšanas tehnika darbojas?", a: "Trenējoties lasīt nedaudz ātrāk – jā. Vairākas reizes ātrāk ar to pašu izpratni – nē. Pētījumi rāda, ka pie ļoti liela ātruma cilvēki tekstu pārlūko." },
      { q: "Kā lasīt ātrāk?", a: "Vairāk lasīt, paplašināt vārdu krājumu un zināšanas, iepriekš apskatīt teksta uzbūvi, apzināti pārlūkot tur, kur svarīga tikai būtība, un novērst traucēkļus. Acu metodes pievieno maz." },
      { q: "Vai ātrlasīšanas vingrinājumiem ir jēga?", a: "Acu vingrinājumi un Šultes tabulas paātrina tieši šo vingrinājumu izpildi. Datu, ka tie manāmi paātrinātu lasīšanu ar pilnu izpratni, nav." },
      { q: "Vai jāizslēdz iekšējā balss?", a: "Pētījumi rāda, ka iekšējā balss palīdz izpratnei, īpaši lasot grūtus tekstus. Kas to apspiež, parasti samaksā ar izpratni." },
      { q: "Kāds ir vidējais lasīšanas ātrums?", a: "Liela metaanalīze pieaugušajiem, kas lasa angliski klusām, norāda apmēram 238 vārdus minūtē. Latviešu valodai šādas standartizētas normas nav, bet vārdu garums dažādās valodās atšķiras, tāpēc salīdziniet tikai savus rezultātus ar to pašu tekstu veidu." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitivie-testi/sultes-tabula", title: "Šultes tabula", body: "Uzmanības un vizuālās meklēšanas vingrinājums tiešsaistē." },
      { href: "/prata-speles/spogulraksts", title: "Spoguļraksts", body: "Izlasiet atspoguļotu tekstu un atbildiet uz jautājumu." },
      { href: "/raksti/darba-atmina", title: "Darba atmiņa", body: "Kāpēc garu teikumu nākas izlasīt divreiz." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Kā uzlabot atmiņu ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "ka-uzlabot-atminu",
    name: "Kā uzlabot atmiņu",
    blurb: "Ko apstiprina pētījumi, vai palīdz prāta spēles un kuri ieradumi darbojas vislabāk.",
    title: "Kā uzlabot atmiņu: kas darbojas un kas ne",
    description:
      "Kā uzlabot atmiņu pēc pētījumiem: miegs, paškontrole, izkliedēta atkārtošana, kustības. Un vai atmiņas treniņš ar prāta spēlēm palīdz.",
    h1: "Kā uzlabot atmiņu: kas darbojas un kas ne",
    cluster: "kā uzlabot atmiņu · atmiņas treniņš · atmiņa un koncentrēšanās",
    lead:
      "Atmiņai visvairāk palīdz miegs, paškontrole atkārtotas lasīšanas vietā, izkliedēta atkārtošana un regulāras kustības. Prāta spēles uzlabo jūsu rezultātu pašā spēlē, bet ikdienas atmiņai dod maz.",
    takeaways: [
      "**Miegs** nostiprina atmiņas; miega trūkums droši vājina uzmanību un mācīšanos.",
      "**Paškontrole** (atcerēties, nevis lasīt vēlreiz) atmiņai palīdz vairāk nekā atkārtota lasīšana.",
      "**Izkliedēta atkārtošana** vairāku dienu garumā uzvar visa iemācīšanos uzreiz.",
      "**Aerobās kustības** gados vecākiem cilvēkiem saistās ar labāku atmiņu.",
      "**Prāta spēles** droši uzlabo rezultātu spēlē, bet ikdienas atmiņai dod maz: trīs lieli avoti šeit ir vienisprātis.",
    ],
    sections: [
      {
        id: "kas-darbojas",
        h2: "Kā uzlabot atmiņu: kas pierādīts",
        blocks: [
          {
            t: "table",
            head: ["Ieradums", "Kāpēc palīdz", "Kā sākt"],
            rows: [
              ["**Miegs**", "Atmiņu nostiprināšanās galvenokārt notiek miegā; maz miega vājina uzmanību un mācīšanos", "Iet gulēt regulārā laikā, īpaši pirms dienām, kad mācāties"],
              ["**Paškontrole**", "Informācijas atsaukšana atmiņā palīdz vairāk nekā tās atkārtota lasīšana", "Pēc lasīšanas aizvērt grāmatu un pierakstīt, ko atceraties"],
              ["**Izkliedēta atkārtošana**", "Atkārtošana vairāku dienu garumā darbojas labāk nekā visa iemācīšanās uzreiz", "Atkārtot pēc dienas, pēc dažām dienām un pēc nedēļas"],
              ["**Kustības**", "Aerobās aktivitātes gados vecākiem cilvēkiem saistās ar labāku atmiņu un lielāku hipokampu", "Možas pastaigas gandrīz katru nedēļas dienu"],
            ],
          },
          {
            t: "p",
            text: "Ar ilgtermiņa smadzeņu veselību saista arī sociālās saites un patiešām jaunu prasmju, piemēram, valodas vai mūzikas instrumenta, apguvi.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Vai atmiņu var uzlabot vai atjaunot?",
            text: "Aizmiršanas iemesli parasti ir ikdienišķi: miega trūkums, stress, vairāki darbi vienlaikus, informācija, kas tikai pārlūkota, nevis iemācīta. Ko nekad kārtīgi neiegaumējat, to arī neatceraties. Ja pamanāt, ka atmiņa izteikti pasliktinās, konsultējieties ar ārstu.",
          },
        ],
      },
      {
        id: "speles",
        h2: "Atmiņas treniņš ar spēlēm: vai tiešām palīdz?",
        blocks: [
          { t: "p", text: "Pētnieki izšķir divus progresa veidus. Atšķirība starp tiem ir visa smadzeņu treniņa vēsture." },
          {
            t: "compare",
            good: { title: "Tuvā pārnese: droša", items: ["Augstāks rezultāts trenētajā spēlē", "Labāki rezultāti ļoti līdzīgos uzdevumos", "Redzama dažu dienu vai nedēļu laikā"] },
            bad: { title: "Tālā pārnese: maz datu", items: ["Iegaumēt vārdus un tikšanās", "Sekot garas sarunas pavedienam", "Intelekts un ikdienas dzīve kopumā"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "pieaugušo 6 nedēļas trenējās tiešsaistē (2010)" },
              { value: "2 832", label: "gados vecāki cilvēki, novēroti 10 gadus (ACTIVE)" },
              { value: "2016", label: "liels smadzeņu treniņa datu pārskats" },
            ],
          },
          {
            t: "table",
            head: ["Pētījums", "Ko darīja", "Kas atklājās"],
            rows: [
              ["**Owen u. c., 2010** (Nature)", "11 430 pieaugušie sešas nedēļas tiešsaistē trenēja atmiņu, domāšanu un uzmanību", "Progress trenētajos uzdevumos; netrenētos testos, pat līdzīgos, gandrīz nekāds"],
              ["**ACTIVE**, 10 gadu novērojums (2014)", "2 832 cilvēki, vecāki par 65 gadiem, veica atmiņas, domāšanas vai apstrādes ātruma treniņu", "Domāšanas un ātruma ieguvums saglabājās; atmiņas grupā izzuda. Visas grupas norādīja uz mazākām grūtībām ikdienā (pašvērtējums)"],
              ["**Simons u. c., 2016** (pārskats)", "Psihologi pārbaudīja pētījumus, uz kuriem balstās smadzeņu treniņa uzņēmumi", "Daudz datu par progresu trenētajos uzdevumos, mazāk – radniecīgos, gandrīz nekā – par ikdienas prasmēm"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016. gadā ASV Federālā tirdzniecības komisija (FTC) ar vienu smadzeņu treniņu piedāvājošu uzņēmumu noslēdza izlīgumu par reklāmas solījumiem, ko uzskatīja par nepierādītiem. Lieli solījumi par atmiņu, atzīmēm vai novecošanas palēnināšanu ir iemesls skepsei.",
          },
        ],
      },
      {
        id: "piecas-minutes",
        h2: "Atmiņas vingrinājumi: piecas minūtes dienā",
        blocks: [
          { t: "p", text: "Apvienojiet prāta spēles ar to, ko atbalsta dati. Vienkāršs dienas plāns:" },
          {
            t: "steps",
            items: [
              { title: "Iesildīšanās ar spēli (2 min)", text: "Izvēlieties to, kas uzjautrina: mīklu, kāršu pārus vai Šultes tabulu." },
              { title: "Atcerieties kaut ko īstu (2 min)", text: "Bez piezīmēm pierakstiet trīs vakardienas atziņas. Tā ir paškontrole." },
              { title: "Ieplānojiet atkārtošanu (1 min)", text: "Atzīmējiet, ko atkārtosiet pēc dažām dienām: tā darbojas izkliedēšana." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kad atmiņa rada bažas",
            text: "Spēles neaizstāj vizīti pie ārsta. Ja jūs uztrauc savas vai tuva cilvēka atmiņas pārmaiņas, konsultējieties ar ārstu: tam ir pārbaudīti instrumenti. Uzmanīgi arī ar zālēm, vitamīniem un uztura bagātinātājiem «atmiņai»: to solījumi tālu apsteidz pierādījumus.",
          },
        ],
      },
      {
        id: "kapec-spelet",
        h2: "Tad kāpēc spēlēt?",
        blocks: [
          { t: "p", text: "Īsa ikdienas spēle pati par sevi var būt labs ieradums. Tikai izvēlēties to vajag pareizo iemeslu dēļ." },
          {
            t: "ul",
            items: [
              "**Piecas minūtes īstas uzmanības.** Bez paziņojumiem, viens uzdevums.",
              "**Redzams progress.** Uzlabot rezultātu tajā, ko trenējat, ir patīkami, un tas ir īsts progress šajā prasmē.",
              "**Dienas barometrs.** Rezultāti mainās no neizgulēšanās, stresa un diennakts laika, un tas kaut ko pasaka.",
              "**Prieks.** Mīkla, kas uzjautrina, ir labāka par bezgalīgu ritināšanu sociālajos tīklos.",
            ],
          },
          {
            t: "p",
            text: "Brainura ir lietotne treniņam un izklaidei: mēs sakām, ka spēles trenē uzdevumus, uz kuriem tās balstītas, un nesolām, ka tās kaut ko nosaka, ārstē vai no kaut kā pasargā.",
          },
        ],
      },
    ],
    faq: [
      { q: "Vai prāta spēles palīdz uzlabot atmiņu?", a: "Tās droši uzlabo rezultātu pašās spēlēs un ļoti līdzīgos uzdevumos. Datu, ka tās uzlabotu ikdienas atmiņu, gandrīz nav." },
      { q: "Kā uzlabot atmiņu un koncentrēšanos?", a: "Galvenokārt ar to, kā mācāties un atceraties: labi gulēt, pārbaudīt sevi atkārtotas lasīšanas vietā, atkārtot izkliedēti, kustēties un uzturēt sociālās saites. Koncentrēšanos turklāt palīdz novērst traucēkļi. Tas ir pamatots daudz labāk nekā spēles vien." },
      { q: "Kā trenēt atmiņu ikdienas dzīvē?", a: "Apvienojiet dažus ieradumus: regulāru miegu, ikdienas iemācītā atsaukšanu bez palīglīdzekļiem, atkārtošanu pēc dažām dienām un pastaigu vai citas aerobās kustības. Efekts summējas nedēļu laikā." },
      { q: "Vai var trenēt īstermiņa atmiņu?", a: "Konkrēta uzdevuma, piemēram, kāršu pāru vai priekšmetu vietu iegaumēšanas, treniņš uzlabo tieši šo uzdevumu. Lai labums būtu arī ikdienā, vajag apzinātas metodes: nosaukt redzēto un iztēloties ainu." },
      { q: "Cik daudz laika dienā veltīt prāta spēlēm?", a: "Pietiek ar dažām minūtēm. Īsus regulārus treniņus vieglāk noturēt; gari atnes vairāk noguruma nekā labuma." },
    ],
    sources: [
      { text: "Owen, A. M., et al. (2010). Putting brain training to the test. Nature, 465(7299), 775–778.", url: "https://doi.org/10.1038/nature09042" },
      {
        text: "Rebok, G. W., et al. (2014). Ten-year effects of the Advanced Cognitive Training for Independent and Vital Elderly cognitive training trial on cognition and everyday functioning in older adults. Journal of the American Geriatrics Society, 62(1), 16–24.",
        url: "https://doi.org/10.1111/jgs.12607",
      },
      { text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.", url: "https://doi.org/10.1177/1529100616661983" },
      { text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
      {
        text: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
        url: "https://doi.org/10.1037/0033-2909.132.3.354",
      },
      { text: "Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.", url: "https://doi.org/10.1038/nrn2762" },
      {
        text: "Erickson, K. I., et al. (2011). Exercise training increases size of hippocampus and improves memory. Proceedings of the National Academy of Sciences, 108(7), 3017–3022.",
        url: "https://doi.org/10.1073/pnas.1015950108",
      },
    ],
    related: [
      { href: "/kognitivie-testi/atminas-tests", title: "Atmiņas tests tiešsaistē", body: "Īstermiņa un darba atmiņas apjoms divās minūtēs." },
      { href: "/raksti/darba-atmina", title: "Darba atmiņa", body: "Kas ir darba atmiņa un kas tai patiešām palīdz." },
      { href: "/prata-speles/atminas-spele", title: "Atmiņas spēle tiešsaistē", body: "Kāršu pāri, spēlēt var uzreiz." },
    ],
    published: "2026-12-04",
  },
];
