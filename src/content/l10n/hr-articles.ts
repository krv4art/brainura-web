// Hrvatski članci (04.12.2026): brzo čitanje, kako poboljšati pamćenje. Članka o prosječnoj brzini čitanja
// na hrvatskom nema: nedostaje hrvatska norma IReST. Jezgre — docs/growth/seo/pages/learn/<key>.hr.md.
// Činjenice i izvori kao EN; brojke o čitanju su engleske i tako su i označene.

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

export const HR_ARTICLES: Article[] = [
  // ───────────────────────── Brzo čitanje ─────────────────────────
  {
    key: "speed-reading",
    slug: "brzo-citanje",
    name: "Brzo čitanje",
    blurb: "Djeluje li brzo čitanje? Što kaže znanost i kako zaista čitati brže.",
    title: "Brzo čitanje: tehnike, vježbe i što zaista djeluje",
    description:
      "Brzo čitanje prema istraživanjima: što pojedine tehnike mogu i kako čitati brže bez slabijeg razumijevanja. S pregledom tehnika i vježbi.",
    h1: "Brzo čitanje: što zaista djeluje",
    cluster: "brzo čitanje · tehnike brzog čitanja · kako čitati brže",
    lead:
      "Brzo čitanje donosi malo: vježbom ćete čitati nešto brže, ali višestruko brže samo po cijenu razumijevanja. Ovdje ukratko zašto, koje su tehnike znanstvenici provjeravali i što stvarno pomaže čitati brže.",
    takeaways: [
      "Oči ne klize po retku, nego **skaču i zastaju**; čitate tijekom zastoja, od kojih svaki traje otprilike četvrtinu sekunde.",
      "Oštro vidite samo mali prozorčić: oko **14–15 slova** desno od točke u koju gledate (mjereno na engleskom). Nijedna ga vježba primjetno ne proširuje.",
      "Pri brzini znatno iznad normalne **pada razumijevanje**: glavni zaključak velikog preglednog rada iz 2016.",
      "Stvarno pomažu neupadljive stvari: više čitati, širiti rječnik i znanje, svjesno preletjeti tekst, ukloniti ometanja.",
    ],
    sections: [
      {
        id: "kako-citamo",
        h2: "Kako čitanje zaista radi",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "traje uobičajen zastoj pogleda: tada čitate" },
              { value: "7–9", label: "slova je tipičan skok oka u engleskom" },
              { value: "14–15", label: "slova desno oko razabire oštro (engleski)" },
            ],
          },
          {
            t: "p",
            text: "Oči napreduju po retku brzim skokovima, **sakadama**, i zastaju u **fiksacijama**. Tijekom skoka ne vidimo gotovo ništa; čitamo tijekom zastoja. Iskusan čitatelj napravi nekoliko fiksacija u sekundi.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Shema pokreta očiju po retku: fiksacije kao točke, sakade kao strelice, jedan povratak unatrag",
            caption: "Fiksacije (točke) i sakade (strelice) na retku teksta. Ponekad se pogled vrati: to je regresija.",
            brief: "Схема 16:9: строка хорватского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-хорватски: fiksacija, sakada, regresija.",
          },
          {
            t: "p",
            text: "Pri svakoj fiksaciji oštro je samo malo područje: u mjerenjima na engleskom oko 14–15 slova desno od točke i nekoliko lijevo. Izvan njega riječi su previše mutne da bi se prepoznale. Ta granica oka glavni je razlog zašto velika obećanja tečajeva udaraju u zid.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Otprilike 10–15 % pokreta očiju pri čitanju ide **unatrag**. Te se regresije obično događaju kad nešto ne razumijete. Dio su rada razumijevanja, a ne loše navike koje treba iskorijeniti.",
          },
        ],
      },
      {
        id: "tehnike",
        h2: "Tehnike brzog čitanja: što kaže znanost",
        blocks: [
          {
            t: "p",
            text: "Godine 2016. skupina vodećih istraživača čitanja temeljito je usporedila obećanja tečajeva s istraživanjima. Ovako su prošle najpopularnije tehnike.",
          },
          {
            t: "table",
            head: ["Tehnika", "Što obećava", "Što pokazuju istraživanja"],
            rows: [
              ["**Čitanje s prstom ili pokazivačem**", "Oči se kreću glatko", "Pomaže držati tempo i pažnju. Dokaza da tako čitate višestruko brže uz puno razumijevanje nema."],
              ["**Cijeli redak jednim pogledom**", "Iskoristiti periferni vid i obuhvatiti više", "Oštar prozorčić je malen. Riječi izvan njega ne prepoznajete: „vidjeti“ ne znači čitati."],
              ["**Isključiti unutarnji glas**", "Subvokalizacija koči", "Unutarnji glas razumijevanju prije pomaže, osobito kod teških tekstova."],
              ["**Aplikacije riječ po riječ** (RSVP)", "Nema suvišnih pokreta očiju", "Oduzimaju mogućnost povratka, a razumijevanje teških tekstova pada."],
              ["**Preletavanje teksta**", "Čitati samo važno", "Legitimna strategija, ako znate da brzinu mijenjate za detalje."],
            ],
          },
          {
            t: "compare",
            good: { title: "Drži vodu", items: ["Preletjeti tekst kad je bitna samo srž", "Pokazivač koji drži pažnju na stranici", "Pregledati naslove prije čitanja"] },
            bad: { title: "Ne drži vodu", items: ["Triput brže uz isto razumijevanje", "Vježbe za „gledanje“ cijele stranice odjednom", "Isključiti unutarnji glas"] },
          },
        ],
      },
      {
        id: "sto-pomaze",
        h2: "Kako čitati brže: što zaista pomaže",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Čitajte više i raznoliko", text: "Iskusni čitatelji brzi su uglavnom zato što riječi prepoznaju trenutačno. A to zato što su ih već mnogo puta vidjeli." },
              { title: "Širite rječnik", text: "Svaka nepoznata riječ mali je zastoj. Manje zastoja, brže čitanje." },
              { title: "Gradite znanje o temi", text: "Poznate teme čitate brže i bolje razumijete: u njima je manje novoga za obradu." },
              { title: "Unaprijed se osvrnite", text: "Pregledajte naslove, prvi odlomak i zaključak. Kad znate kamo tekst vodi, lakše se čita." },
              { title: "Preletavajte svjesno", text: "Kod mnogih svakodnevnih tekstova preletavanje je upravo ono što vam treba. Važno je iskreno znati da preletavate." },
              { title: "Uklonite ometanja", text: "Čitati ponovno jer je pažnja odlutala košta više nego što donosi bilo koja tehnika očiju." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Uspoređujte „prije“ i „poslije“ u brzini **i** razumijevanju: uzmite tekst slične težine, izmjerite vrijeme, izračunajte riječi u minuti i sažmite pročitano. Nakon mjesec dana redovitog čitanja ponovite.",
          },
        ],
      },
      {
        id: "vjezbe",
        h2: "Brzo čitanje i vježbe: Schulteove tablice i drugi trening",
        blocks: [
          {
            t: "p",
            text: "Schulteove tablice i slične online vježbe dio su mnogih tečajeva. Zabavno su i mjerljivo zagrijavanje pažnje i u tablici doista postajete brži. Podaci ipak ne pokazuju da se time poboljšava čitanje uz puno razumijevanje. Vježbajte dakle radi radosti same vježbe.",
          },
          {
            t: "cta",
            href: "/kognitivni-testovi/schulteova-tablica",
            title: "Schulteova tablica online",
            text: "Pronađite brojeve od 1 do 25 redom što brže. Tablice od 3×3 do 7×7.",
            button: "Igrati",
          },
        ],
      },
      {
        id: "mitovi",
        h2: "Djeluje li brzo čitanje? Mitovi i činjenice",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "S pravim tehnikama pročitat ćete 1000 riječi u minuti i sve razumjeti.", fact: "Kad brzina naraste znatno iznad normalne, razumijevanje pada. Pri vrlo visokim brzinama riječ je o preletavanju." },
              { myth: "Vraćati se u retku loša je navika.", fact: "Regresije su dio normalnog čitanja: pomažu ispraviti nesporazume." },
              { myth: "Aplikacije koje prikazuju riječi jednu po jednu prečac su do boljeg čitanja.", fact: "Oduzimaju mogućnost povratka, a teške tekstove razumijete lošije." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Što je brzo čitanje?", a: "Skup tehnika koje obećavaju znatno ubrzati čitanje: pokazivač, čitanje cijelih redaka, isključivanje subvokalizacije, prikaz riječi jednu po jednu. Tečajevi obećavaju višestruku uobičajenu brzinu." },
      { q: "Djeluju li tehnike brzog čitanja?", a: "Čitati vježbom nešto brže: da. Višestruko brže uz isto razumijevanje: ne. Istraživanja pokazuju da pri vrlo visokim brzinama ljudi tekst preletavaju." },
      { q: "Kako čitati brže?", a: "Više čitati, širiti rječnik i znanje, unaprijed pogledati strukturu teksta, svjesno preletavati ondje gdje je bitna samo srž i ukloniti ometanja. Tehnike očiju dodaju malo." },
      { q: "Imaju li vježbe za brzo čitanje smisla?", a: "Vježbe za oči i Schulteove tablice čine vas bržima u tim vježbama. Podataka da primjetno ubrzavaju čitanje uz puno razumijevanje nema." },
      { q: "Trebam li isključiti unutarnji glas?", a: "Istraživanja pokazuju da unutarnji glas pomaže razumijevanju, osobito kod teških tekstova. Tko ga potisne, obično plaća razumijevanjem." },
      { q: "Kakav je rezultat realan?", a: "Udobno čitati u gornjem dijelu uobičajenog raspona uz puno razumijevanje. Redovito čitanje i bogat rječnik s vremenom ondje dovode većinu ljudi." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitivni-testovi/schulteova-tablica", title: "Schulteova tablica online", body: "Trening pažnje koji tečajevi brzog čitanja vole." },
      { href: "/clanci/kako-poboljsati-pamcenje", title: "Kako poboljšati pamćenje", body: "Što djeluje, a što ne, prema istraživanjima." },
      { href: "/logicke-igre/zrcalno-pismo", title: "Zrcalno pismo", body: "Pročitajte zrcaljeni tekst i odgovorite na pitanje." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Kako poboljšati pamćenje ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "kako-poboljsati-pamcenje",
    name: "Kako poboljšati pamćenje",
    blurb: "Što istraživanja potvrđuju, pomažu li logičke igre i koje navike djeluju najbolje.",
    title: "Kako poboljšati pamćenje: što djeluje, a što ne",
    description:
      "Kako poboljšati pamćenje prema istraživanjima: san, samoprovjera, raspoređeno ponavljanje, kretanje. I pomažu li vježbe za pamćenje u obliku logičkih igara.",
    h1: "Kako poboljšati pamćenje: što djeluje, a što ne",
    cluster: "kako poboljšati pamćenje · vježbe za pamćenje · pamćenje i koncentracija",
    lead:
      "Pamćenju najviše pomažu san, samoprovjera umjesto ponovnog čitanja, raspoređeno ponavljanje i redovito kretanje. Logičke igre čine vas boljima u samoj igri, ali za pamćenje u svakodnevnom životu malo čine.",
    takeaways: [
      "**San** učvršćuje sjećanja; nedostatak sna pouzdano slabi pažnju i učenje.",
      "**Samoprovjera** (prisjećati se umjesto ponovno čitati) pomaže pamćenju više od ponovnog čitanja.",
      "**Raspoređeno ponavljanje** tijekom nekoliko dana pobjeđuje štrebanje svega odjednom.",
      "**Aerobno kretanje** kod starijih je ljudi povezano s boljim pamćenjem.",
      "**Logičke igre** pouzdano poboljšaju rezultat u igri, ali za svakodnevno pamćenje malo čine: tri velika izvora slažu se u tome.",
    ],
    sections: [
      {
        id: "sto-djeluje",
        h2: "Kako poboljšati pamćenje: što je dokazano",
        blocks: [
          {
            t: "table",
            head: ["Navika", "Zašto pomaže", "Kako početi"],
            rows: [
              ["**San**", "Učvršćivanje sjećanja velikim se dijelom odvija u snu; malo sna slabi pažnju i učenje", "Ići spavati u redovito vrijeme, osobito prije dana kad učite"],
              ["**Samoprovjera**", "Prisjećanje informacije pomaže pamćenju više od njezina ponovnog čitanja", "Nakon čitanja zatvoriti knjigu i zapisati što pamtite"],
              ["**Raspoređeno ponavljanje**", "Ponavljanje tijekom nekoliko dana djeluje bolje od učenja svega odjednom", "Ponoviti nakon dana, nakon nekoliko dana i nakon tjedna"],
              ["**Kretanje**", "Aerobna aktivnost kod starijih je ljudi povezana s boljim pamćenjem i većim hipokampom", "Žustra šetnja gotovo svaki dan u tjednu"],
            ],
          },
          {
            t: "p",
            text: "S dugoročnim zdravljem mozga povezani su i društveni odnosi te učenje doista novih vještina, poput jezika ili glazbenog instrumenta.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Može li se pamćenje poboljšati ili obnoviti?",
            text: "Uzroci zaboravljanja obično su svakodnevni: nedostatak sna, stres, rad na više stvari odjednom, informacije samo preletjene umjesto naučene. Ono što se nikad pošteno nije pohranilo, ne možete se ni prisjetiti. Ako primijetite da vam se pamćenje primjetno pogoršava, posavjetujte se s liječnikom.",
          },
        ],
      },
      {
        id: "igre",
        h2: "Trening pamćenja igrama: pomaže li zaista?",
        blocks: [
          { t: "p", text: "Istraživači razlikuju dvije vrste napretka. Razlika među njima cijela je priča o treningu mozga." },
          {
            t: "compare",
            good: { title: "Bliski prijenos: pouzdan", items: ["Viši rezultat u uvježbanoj igri", "Bolji rezultati u vrlo sličnim zadacima", "Vidljiv tijekom dana ili tjedana"] },
            bad: { title: "Daleki prijenos: malo podataka", items: ["Pamtiti imena i sastanke", "Pratiti nit dugog razgovora", "Inteligencija i svakodnevni život općenito"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "odraslih vježbalo je 6 tjedana online (2010.)" },
              { value: "2 832", label: "starije osobe praćene 10 godina (ACTIVE)" },
              { value: "2016.", label: "veliki pregled podataka o treningu mozga" },
            ],
          },
          {
            t: "table",
            head: ["Studija", "Što se radilo", "Što je ispalo"],
            rows: [
              ["**Owen i sur., 2010.** (Nature)", "11 430 odraslih šest je tjedana online vježbalo pamćenje, zaključivanje i pažnju", "Napredak u uvježbanim zadacima; u neuvježbanim testovima, čak i sličnim, gotovo nikakav"],
              ["**ACTIVE**, praćenje 10 godina (2014.)", "2 832 osobe starije od 65 godina prošle su trening pamćenja, zaključivanja ili brzine obrade", "Dobitak u zaključivanju i brzini potrajao je; u skupini pamćenja nestao je. Sve su skupine navodile manje poteškoća u svakodnevici (samoprocjena)"],
              ["**Simons i sur., 2016.** (pregled)", "Psiholozi su provjerili studije na koje se pozivaju tvrtke koje nude trening mozga", "Mnogo podataka o napretku u uvježbanim zadacima, manje u srodnima, gotovo ništa o svakodnevnim vještinama"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Godine 2016. američki ured FTC sklopio je s jednom tvrtkom koja nudi trening mozga nagodbu zbog reklamnih obećanja koja je smatrao nedokazanima. Velika obećanja o pamćenju, ocjenama ili usporavanju starenja razlog su za skepsu.",
          },
        ],
      },
      {
        id: "pet-minuta",
        h2: "Vježbe za pamćenje: pet minuta dnevno",
        blocks: [
          { t: "p", text: "Spojite logičke igre s onim što podupiru podaci. Jednostavan dnevni plan:" },
          {
            t: "steps",
            items: [
              { title: "Zagrijavanje igrom (2 min)", text: "Odaberite onu koja vas zabavlja: zagonetku, parove karata ili Schulteovu tablicu." },
              { title: "Prisjetite se nečeg stvarnog (2 min)", text: "Bez bilješki zapišite tri jučerašnje spoznaje. To je samoprovjera." },
              { title: "Isplanirajte ponavljanje (1 min)", text: "Zabilježite što ćete ponoviti za nekoliko dana: tako djeluje raspoređivanje." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kad vas pamćenje brine",
            text: "Igre ne zamjenjuju posjet liječniku. Ako vas brinu promjene pamćenja kod vas ili bliske osobe, posavjetujte se s liječnikom: za to postoje provjereni alati. Budite oprezni i s lijekovima, vitaminima i dodacima „za pamćenje“: njihova su obećanja daleko ispred dokaza.",
          },
        ],
      },
      {
        id: "zasto-igrati",
        h2: "Zašto onda igrati?",
        blocks: [
          { t: "p", text: "Kratka dnevna igra sama po sebi može biti dobra navika. Samo je treba odabrati iz pravih razloga." },
          {
            t: "ul",
            items: [
              "**Pet minuta prave pažnje.** Bez obavijesti, jedan zadatak.",
              "**Vidljiv napredak.** Postajati bolji u onome što vježbate zadovoljava i pravi je napredak u toj vještini.",
              "**Dnevni barometar.** Rezultati se mijenjaju s neispavanošću, stresom i dobom dana, a to vam nešto govori.",
              "**Radost.** Zagonetka koja vas zabavlja bolja je od beskrajnog feeda.",
            ],
          },
          {
            t: "p",
            text: "Brainura je aplikacija za vježbu i zabavu: kažemo da igre vježbaju zadatke na kojima su izgrađene i ne obećavamo da išta otkrivaju, liječe ili sprječavaju.",
          },
        ],
      },
    ],
    faq: [
      { q: "Pomažu li logičke igre poboljšati pamćenje?", a: "Pouzdano poboljšaju rezultat u samim igrama i u vrlo sličnim zadacima. Podataka da poboljšavaju svakodnevno pamćenje gotovo nema." },
      { q: "Kako poboljšati pamćenje i koncentraciju?", a: "Ponajprije načinom na koji učite i prisjećate se: dobro spavati, provjeravati se umjesto ponovno čitati, ponavljati raspoređeno, kretati se i biti društveno aktivni. Za koncentraciju uz to pomaže ukloniti ometanja. To je potkrijepljeno puno bolje od samih igara." },
      { q: "Kako vježbati pamćenje u svakodnevnom životu?", a: "Spojite nekoliko navika: redovit san, svakodnevno prisjećanje naučenog bez pomagala, ponavljanje nakon nekoliko dana i šetnju ili drugo aerobno kretanje. Učinak se zbraja tijekom tjedana." },
      { q: "Može li se vježbati kratkoročno pamćenje?", a: "Vježba određenog zadatka, primjerice parova karata ili pamćenja položaja predmeta, poboljšava upravo taj zadatak. Da bi od toga koristi imala i svakodnevica, trebate svjesne tehnike: imenovati što vidite i zamisliti scenu." },
      { q: "Koliko vremena dnevno posvetiti logičkim igrama?", a: "Nekoliko minuta je dovoljno. Kratke redovite vježbe lakše se održavaju; duge donose više umora nego koristi." },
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
      { href: "/kognitivni-testovi/test-pamcenja", title: "Test pamćenja online", body: "Raspon kratkoročnog i radnog pamćenja za dvije minute." },
      { href: "/clanci/radno-pamcenje", title: "Radno pamćenje", body: "Što je radno pamćenje i što mu zaista pomaže." },
      { href: "/logicke-igre/igra-pamcenja", title: "Igra pamćenja online", body: "Parovi karata, igrivo odmah." },
    ],
    published: "2026-12-04",
  },
];
