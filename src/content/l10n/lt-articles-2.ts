// Lietuviški straipsniai, antra dalis (04.12.2026): darbinė atmintis, Dunning-Krugerio efektas, pomodoro technika.
// Branduoliai — docs/growth/seo/pages/learn/<key>.lt.md. Faktai ir šaltiniai kaip EN. Kreipinys „jūs“, be dalyvių apie naudotoją.

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};

export const LT_ARTICLES_2: Article[] = [
  // ───────────────────────── Darbinė atmintis ─────────────────────────
  {
    key: "working-memory",
    slug: "darbine-atmintis",
    name: "Darbinė atmintis",
    blurb: "Kas yra darbinė atmintis, kaip ją aiškina Baddeley modelis ir kiek į ją telpa.",
    title: "Darbinė atmintis: kas tai, kaip veikia, ar galima lavinti",
    description:
      "Darbinė atmintis – mąstymo užrašinė: kelis dalykus laikote kelias sekundes ir su jais dirbate. Baddeley modelis, talpa ir skirtumas nuo trumpalaikės atminties.",
    h1: "Darbinė atmintis: kas tai ir kaip ji veikia",
    cluster: "darbinė atmintis · trumpalaikė atmintis · Baddeley modelis",
    lead:
      "Darbinė atmintis – tai mažas stalas galvoje, ant kurio kelias sekundes laikote informaciją, kol su ja ką nors darote: skaičiuojate mintinai, sekate navigacijos nurodymus, nepametate pokalbio gijos. Telpa ant jo nedaug, tačiau per jį eina beveik viskas, apie ką mąstote.",
    takeaways: [
      "**Ši sistema** kelias sekundes laiko nedaug informacijos ir leidžia su ja dirbti. Trumpalaikė atmintis tik saugo; darbinė saugo ir apdoroja.",
      "Žinomiausias paaiškinimas – **Baddeley ir Hitcho modelis**: „centrinis vykdytojas“ valdo dėmesį, dvi atskiros saugyklos laiko garsus ir žodžius bei vaizdus ir vietas, o epizodinis buferis visa tai sujungia.",
      "Talpa maža: klasikinis skaičius – **7 ± 2** elementai, naujesni tyrimai kalba apie **maždaug 4** prasmingus vienetus.",
      "Tokių užduočių treniravimas pagerina būtent šias užduotis. Įrodymų, kad jis pakelia intelektą ar mokymosi rezultatus, beveik nėra.",
      "Norite išbandyti savąją? Režimas „skaitmenys atbuline tvarka“ [atminties teste](/kognityviniai-testai/atminties-testas) – klasikinė tam skirta užduotis.",
    ],
    sections: [
      {
        id: "kas-tai",
        h2: "Kas yra darbinė atmintis? Paprastai",
        blocks: [
          {
            t: "p",
            text: "Tai atminties dalis, kuria mąstote. Perskaitote šį sakinį iki galo ir vis dar žinote, kaip jis prasidėjo: tai dirbanti atmintis. Išgirstate telefono numerį ir laikote jį galvoje, kol surenkate: tai irgi ji.",
          },
          {
            t: "p",
            text: "Sąvoką dabartine prasme 1974 m. įvedė britų psichologai **Alanas Baddeley ir Grahamas Hitchas**. Jų mintis: smegenys ne tik trumpai saugo dalykus, bet ir laiko informaciją „įjungtą“, kad galėtume daryti išvadas, suprasti ir mokytis. Todėl ją dažnai lygina su **užrašine** ar **darbo paviršiumi**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Ne apie kompiuterį",
            text: "Ieškant šio termino dažnai iššoka kompiuterio RAM. Palyginimas tinka tik kaip vaizdinys: žmogaus atmintis nėra tam tikro gigabaitų skaičiaus vieta ir jos negalima „prisipirkti“.",
          },
          { t: "h3", text: "Pavyzdžiai iš kasdienybės" },
          {
            t: "ul",
            items: [
              "**Skaičiavimas mintinai:** norėdami 17 padauginti iš keturių, laikote 40 ir pridedate 28.",
              "**Receptas:** išlaikyti „du kiaušiniai, išplakti, paskui miltai“, kai rankos užimtos.",
              "**Kelias:** „antra į kairę, prie vaistinės į dešinę“ – ir nepamiršti iki vaistinės.",
              "**Pokalbis:** išlaikyti pašnekovo klausimą, kol jis baigs sakinį.",
              "**Skaitymas:** sekti ilgą sudėtingą sakinį ir susieti pabaigą su pradžia.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Visi pavyzdžiai turi ką bendra: informacijos reikia **sekundes ar minutes**, paskui ją galima paleisti. Ko prireiks po savaitės, turi patekti į ilgalaikę atmintį.",
          },
        ],
      },
      {
        id: "baddeley-modelis",
        h2: "Kaip ji sudaryta: Baddeley modelis",
        blocks: [
          {
            t: "p",
            text: "1974 m. modelis skirsto sistemą į valdymo dalį ir dvi saugyklas. 2000 m. Baddeley pridėjo ketvirtą komponentą – epizodinį buferį. Iki šiol tai žinomiausias modelis psichologijos vadovėliuose, iš jo kyla įprastas paaiškinimas, kodėl talpa tokia ribota.",
          },
          {
            t: "table",
            caption: "Keturi Baddeley modelio komponentai",
            head: ["Komponentas", "Ką daro", "Pavyzdys"],
            rows: [
              ["Centrinis vykdytojas", "Valdo dėmesį, perjungia užduotis, sprendžia, kas patenka į saugyklas. Pats beveik nieko nesaugo.", "Nuspręsti neklausyti radijo, kol skaičiuojate grąžą"],
              ["Fonologinė kilpa", "Kelias sekundes laiko garsus ir žodžius ir atnaujina juos kartojant mintyse (vidinis balsas).", "Kuždėti sau telefono numerį"],
              ["Regimoji-erdvinė užrašinė", "Laiko vaizdus, formas ir vietas: regimąją ir erdvinę atmintį.", "Įsivaizduoti, kur stovi automobilis, ar pasukti figūrą galvoje"],
              ["Epizodinis buferis (nuo 2000)", "Sujungia garsą, vaizdą ir prasmę į vieną epizodą ir yra tiltas į ilgalaikę atmintį.", "Prisiminti trumpą sceną: kas, kur ir ką pasakė"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Baddeley modelio schema: viršuje centrinis vykdytojas, po juo fonologinė kilpa, epizodinis buferis ir regimoji-erdvinė užrašinė, apačioje ilgalaikė atmintis",
            caption: "Baddeley daugiakomponentis modelis (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с литовскими подписями: «Centrinis vykdytojas» сверху; «Fonologinė kilpa», «Epizodinis buferis», «Regimoji-erdvinė užrašinė» в ряд; полоса «Ilgalaikė atmintis» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Kodėl toks skirstymas? Nes dalys viena kitai trukdo skirtingai. Kas garsiai kartoja vieną žodį, žodžių sąrašą įsimena daug prasčiau, o raštą – beveik taip pat gerai. Akimis sekti judantį tašką, priešingai, labiau trukdo erdvinei nei žodinei atminčiai. Išvada: **žodinė** ir **regimoji-erdvinė** medžiaga turi po savo saugyklą ir bendrą „vairuotoją“ virš jų.",
          },
        ],
      },
      {
        id: "trumpalaike-atmintis",
        h2: "Trumpalaikė atmintis ir darbinė atmintis: skirtumas",
        blocks: [
          {
            t: "p",
            text: "Šios atminties rūšys dažnai painiojamos. Jos persidengia, bet nėra tas pats. Trumpalaikė atmintis skirta **išlaikyti**, darbinė – **išlaikyti ir apdoroti**, ilgalaikė – **saugoti**.",
          },
          {
            t: "table",
            head: ["", "Trumpalaikė", "Darbinė", "Ilgalaikė"],
            rows: [
              ["Ką daro", "Trumpai laiko", "Laiko ir apdoroja", "Saugo vėlesniam laikui"],
              ["Kiek laiko", "Sekundes", "Sekundes, kol informaciją laikote", "Nuo minučių iki viso gyvenimo"],
              ["Kiek telpa", "Nedaug elementų", "Nedaug elementų (apie 4 vienetus)", "Praktinės ribos nerasta"],
              ["Tipinė užduotis", "Pakartoti 7 skaitmenis, kaip jie buvo pasakyti", "Pakartoti 7 skaitmenis atbuline tvarka", "Prisiminti, ką vakar valgėte pusryčiams"],
            ],
            note: "Daugelis tyrėjų trumpalaikę atmintį laiko ne atskira sistema, o darbinės atminties „saugojimo dalimi“.",
          },
          {
            t: "cta",
            href: "/kognityviniai-testai/atminties-testas",
            title: "Iš eilės ar atbuline tvarka: išbandykite abu režimus",
            text: "Atminties teste yra skaitmenys, skaitmenys atbuline tvarka (būtent ta „užrašinė“) ir lentelė (erdvė). Dvi minutės, be registracijos.",
            button: "Į atminties testą",
          },
        ],
      },
      {
        id: "talpa",
        h2: "Talpa: kiek telpa ant stalo",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementai – klasikinis George'o Millerio įvertis (1956)" },
              { value: "≈ 4", label: "vienetai – Nelsono Cowano įvertis (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956 m. George'as Milleris pastebėjo, kad žmonės išlaiko maždaug **septynis** elementus, plius minus du: skaitmenis, raides ar žodžius. „Stebuklingasis skaičius septyni“ tapo viena dažniausiai cituojamų psichologijos idėjų.",
          },
          {
            t: "p",
            text: "Vėliau paaiškėjo, kad septyni – dosnu. Kai elementų negalima kartoti mintyse ar jungti į didesnes visumas, riba arčiau **trijų–penkių vienetų**; Nelsonas Cowanas apibendrino: maždaug keturi. Vienetas – bet kas pažįstama: L-R-T-B-N-S yra šešios raidės, bet tik du vienetai, kai jas skaitote kaip LRT ir BNS.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Kodėl grupavimas padeda",
            text: "Telefono ir kortelių numeriai ne veltui spausdinami grupėmis. Suskaidyti ilgą seką į pažįstamus gabalus – paprasčiausias būdas ant to paties mažo stalo sutalpinti daugiau.",
          },
          {
            t: "p",
            text: "Kiek laiko informacija išsilaiko? Be kartojimo – **kelias sekundes**: vos dėmesys nukrypsta, turinys išblėsta arba jį išstumia naujas. Kol kartojate, jis laikosi.",
          },
        ],
      },
      {
        id: "lavinimas",
        h2: "Ar darbinę atmintį galima lavinti? Ir kaip?",
        blocks: [
          {
            t: "p",
            text: "Čia populiarūs straipsniai ir tyrimai išsiskiria. Kas treniruoja tokias užduotis, patikimai tampa geresnis **būtent jose**. Ar laimėjimas persikelia į ką nors kita – atviras klausimas.",
          },
          {
            t: "compare",
            good: {
              title: "Ką duomenys patvirtina",
              items: [
                "Treniruotė pagerina rezultatą treniruojamoje ir labai panašiose užduotyse (artimasis perkėlimas).",
                "Metodai padeda iš karto: grupuoti, kartoti mintyse, užsirašyti.",
                "Padeda iškrovimas: mažiau užduočių kovoja dėl dėmesio, daugiau vietos svarbiam.",
              ],
            },
            bad: {
              title: "Ko nepatvirtina",
              items: [
                "Kad tokia treniruotė pakelia intelektą.",
                "Kad ji patikimai pagerina skaitymą, matematiką ar pažymius (tolimasis perkėlimas).",
                "Kad poveikis ilgai išlieka baigus treniruotis.",
              ],
            },
          },
          {
            t: "p",
            text: "Dvi Monicos Melby-Lervåg ir kolegų metaanalizės apibendrino dešimtis treniravimo tyrimų. Jos rado trumpalaikę pažangą panašiose užduotyse, tačiau jokios įtikinamos naudos intelektui ir kitiems „tolimojo perkėlimo“ įgūdžiams. Tai dera su platesne diskusija apie tai, [kaip pagerinti atmintį ir ar padeda loginiai žaidimai](/straipsniai/kaip-pagerinti-atminti).",
          },
          { t: "h3", text: "Kaip gyventi su mažu „stalu“" },
          {
            t: "steps",
            items: [
              { title: "Užsirašykite", text: "Sąrašai, užrašai ir eskizai iškelia informaciją iš galvos ir atlaisvina vietą mąstymui." },
              { title: "Grupuokite", text: "Sujunkite skaičius, žingsnius ir idėjas į kelis prasmingus vienetus, o ne daug smulkių." },
              { title: "Vienas dalykas vienu metu", text: "Po kiekvieno perjungimo centrinis vykdytojas turi užduotį „įkelti iš naujo“. Padeda susikaupusio darbo blokai, pavyzdžiui, [pomodoro technika](/straipsniai/pomodoro-technika)." },
              { title: "Kartokite mintyse", text: "Kartojimas galvoje laiko fonologinę kilpą „šviežią“ tas kelias reikalingas sekundes." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Su metais ji pamažu keičiasi, o nuovargis ir stresas ją laikinai susilpnina. Jei atminties sunkumai trukdo kasdienybei, pasitarkite su gydytoju: žaidimai ir testai to nepakeičia.",
          },
        ],
      },
      {
        id: "pratimai",
        h2: "Pratimai: išbandykite savo „stalo“ ribas",
        blocks: [
          {
            t: "p",
            text: "Pratimai smegenų neperdirba, bet leidžia pajusti, koks mažas tas stalas, ir treniruoja susikaupimą. Kiekvienas trunka kelias minutes.",
          },
          {
            t: "ul",
            items: [
              "**Skaitmenys atbuline tvarka:** pažiūrėti į skaitmenų seką ir užrašyti ją atvirkščiai. [Atminties teste](/kognityviniai-testai/atminties-testas) pasirinkite režimą „atbuline tvarka“.",
              "**Vietos lentelėje:** įsiminti, kurie langeliai užsidegė ir kokia tvarka. Tai daro to paties testo lentelės režimas, o ta pačia idėja paremtas žaidimas „Atminties matrica“ programėlėje Brainura.",
              "**Nematomas objektas:** žaidime „Musė“ judesius sekate vaizduotėje, nors jų nematote.",
              "**Išlaikyti taisyklę prieš trukdžius:** [Stroop teste](/kognityviniai-testai/stroop-testas) reikia pasakyti spalvą, kol žodis brukasi perskaitomas.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kas yra darbinė atmintis, paprastai tariant?",
        a: "Užrašinė galvoje: keli dalykai, kuriuos kaip tik laikote, kad panaudotumėte, pavyzdžiui, skaičius, kurį sudedate, ar kelias, kuriuo einate.",
      },
      {
        q: "Ar tai tas pats, kas trumpalaikė atmintis?",
        a: "Ne visai. Trumpalaikė atmintis informaciją trumpai laiko, darbinė ją laiko ir leidžia su ja dirbti. Daugelis tyrėjų pirmąją laiko antrosios dalimi.",
      },
      {
        q: "Kokia normali talpa?",
        a: "Daugumai suaugusiųjų telpa maždaug keturi prasmingi vienetai, kai negalima kartoti mintyse ar grupuoti. Senasis „septyni plius minus du“ – per daug. Atbuline tvarka dauguma suaugusiųjų pakartoja 4–6 skaitmenis.",
      },
      {
        q: "Ką ji pasako apie intelektą?",
        a: "Jos susijusios: žmonės su didesne darbine atmintimi vidutiniškai gauna ir aukštesnius intelekto testų rezultatus. Tačiau pagal metaanalizes tokių užduočių treniruotė intelekto nepakelia.",
      },
      {
        q: "Ar ją galima lavinti?",
        a: "Konkrečiose užduotyse – taip: treniruojantis rezultatas auga. Kad tai pakeltų intelektą ar mokymosi rezultatus, metaanalizės beveik neranda. Kasdienybėje labiau padeda užsirašyti, grupuoti ir daryti vieną dalyką vienu metu.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognityviniai-testai/atminties-testas", title: "Atminties testas", body: "Skaitmenys, skaitmenys atbuline tvarka ir lentelė: sužinokite savo atminties apimtį." },
      { href: "/straipsniai/kaip-pagerinti-atminti", title: "Kaip pagerinti atmintį", body: "Ką iš tiesų rodo smegenų treniravimo tyrimai." },
      { href: "/straipsniai/pomodoro-technika", title: "Pomodoro technika", body: "Laikmatis ir susikaupusio darbo blokai: mažiau perjungimų." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Dunning-Krugerio efektas ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-krugerio-efektas",
    name: "Dunning-Krugerio efektas",
    blurb: "Kodėl pradedantieji dažnai per daug savimi pasitiki ir kodėl kai kurie tyrėjai efektą laiko statistiniu triuku.",
    title: "Dunning-Krugerio efektas: paaiškinimas, grafikas ir kritika",
    description:
      "Dunning-Krugerio efektas paprastai: 1999 m. tyrimas, tikrasis grafikas prieš „kvailumo viršūnę“, kritika ir mini testas, kurį galite atlikti.",
    h1: "Dunning-Krugerio efektas: kas tai ir ar jis tikrai egzistuoja",
    cluster: "Dunning-Krugerio efektas · Dunning Kruger · savęs vertinimas",
    lead:
      "Dunning-Krugerio efektas (Vikipedijoje – Daningo-Kriugerio efektas) apibūdina pastebėjimą, kad žmonės, kurių rezultatai kurioje nors užduotyje prasčiausi, tuos rezultatus dažnai pervertina, o geriausieji juos šiek tiek nuvertina. Davidas Dunningas ir Justinas Krugeris jį aprašė 1999 m. tyrime; jis kartu labai garsus ir labai ginčytinas.",
    takeaways: [
      "Paprastai: **kuo mažiau apie ką nors žinote, tuo prasčiau matote, kiek mažai žinote**, nes atlikimą vertinate tuo pačiu įgūdžiu, kuriuo jį atliekate.",
      "1999 m. tyrime prasčiausias ketvirtadalis vidutiniškai buvo apie **12-ąjį procentilį**, o save įvertino apie **62-ąjį**.",
      "Garsioji kreivė su „**kvailumo viršūne**“ ir „nevilties slėniu“ **nėra iš tyrimo**. Tikrasis grafikas paprastesnis.",
      "Kai kurie tyrėjai reiškinį laiko **daugiausia statistiniu artefaktu**, kiti randa tikrą, bet mažesnį efektą. Dėl vieno sutaria: paprastai jis perdedamas.",
      "Išbandykite [mini testą žemiau](#savivertinimas): pirma įvertinkite rezultatą, tada palyginkite.",
    ],
    sections: [
      {
        id: "kas-tai",
        h2: "Kas yra Dunning-Krugerio efektas? Paprastai",
        blocks: [
          {
            t: "p",
            text: "Paprastai tariant, tai **savęs vertinimo iškraipymas**, ypatinga savęs pervertinimo forma. Kam trūksta įgūdžio, tas savo rezultatą dažnai įvertina virš vidurkio. Autoriai tai paaiškino „dvigubu nepatogumu“: žinios, kurių reikia užduočiai gerai atlikti, yra tos pačios, kurių reikia pastebėti, kad ją atliekate prastai.",
          },
          {
            t: "p",
            text: "Tai ne apie intelektą apskritai ir ne apie „kvailius, kurie laiko save protingais“. Kiekvienas iš mūsų daugelyje sričių – pradedantysis. Reiškinys aprašo, kaip bet kas gali suklysti dėl savęs ten, kur turi mažai patirties. Toliau – ir ką su tuo daryti.",
          },
          {
            t: "quote",
            text: "Nežinojimas dažniau gimdo pasitikėjimą savimi nei žinojimas.",
            cite: "Charlesas Darwinas, „Žmogaus kilmė“ (1871): šiuo sakiniu prasideda Krugerio ir Dunningo straipsnis",
          },
          { t: "h3", text: "Pavyzdžiai iš gyvenimo" },
          {
            t: "ul",
            items: [
              "**Naujas vairuotojas** po kelių savaičių jaučiasi gana užtikrintai: dar nepateko į situacijas, kurios parodytų priešingai.",
              "**Ką tik šachmatų išmokęs žmogus** nugali draugus ir tikisi pergalių klube, kur paaiškėja, kiek dar nematyta.",
              "**Pirmąjį mėnesį naujame darbe** savo ataskaita atrodo puiki; patyrusi kolegė mato spragas, kurių naujokas dar negalėjo pamatyti.",
              "**Kita pusė:** ekspertui užduotis atrodo lengva visiems, todėl jis save priskiria tik šiek tiek virš vidurkio.",
            ],
          },
        ],
      },
      {
        id: "tyrimas",
        h2: "Iš kur jis kilo: 1999 m. tyrimas",
        blocks: [
          {
            t: "p",
            text: "1999 m. Justinas Krugeris ir Davidas Dunningas iš Kornelio universiteto paskelbė straipsnį „Unskilled and Unaware of It“ („Neįgudę ir to nesuvokiantys“). Keturiuose tyrimuose studentai sprendė **humoro, logikos ir anglų kalbos gramatikos** testus, o tada vertino, kaip jiems sekėsi palyginti su kitais.",
          },
          {
            t: "p",
            text: "Pasak Dunningo, idėja kilo iš 1995 m. naujienos: banko plėšikas išsitepė veidą citrinų sultimis, įsitikinęs, kad kameros jo nematys. Istorija vaizdinga, bet tyrimas susijęs su paprastais studentais ir paprastais testais.",
          },
          {
            t: "bars",
            title: "Prasčiausias ketvirtadalis Krugerio ir Dunningo tyrime (1999)",
            unit: "procentilis",
            items: [
              { label: "Tikrasis jų rezultatas", value: 12 },
              { label: "Kur jie save priskyrė", value: 62, highlight: true },
            ],
            note: "Tyrimų vidurkis, kaip nurodyta straipsnio santraukoje. Geriausieji savo vietą, priešingai, šiek tiek nuvertino.",
          },
          {
            t: "p",
            text: "Viename eksperimente trumpas logikos mokymas prasčiausiems dalyviams pagerino ir rezultatą, ir savęs vertinimo tikslumą. Tai pagrindinis autorių argumentas, kad pervertinimas kyla iš įgūdžio stokos, o ne iš noro atrodyti geriau.",
          },
        ],
      },
      {
        id: "grafikas",
        h2: "Dunning-Krugerio efekto grafikas: tikrasis ir „kvailumo viršūnė“",
        blocks: [
          {
            t: "p",
            text: "Ieškant grafiko „Dunning Kruger“ randama įspūdinga kreivė: pasitikėjimas šauna į „kvailumo viršūnę“, sugriūva į „nevilties slėnį“ ir lėtai kyla link meistrystės. Graži mokymosi iliustracija, bet **tyrimas nustatė ką kita**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Tyrimas parodė, kad pasitikėjimas iš pradžių staigiai išauga, o paskui sugriūva.",
                fact: "Kiekvienas buvo išmatuotas vieną kartą. Grafike – dvi linijos per keturias įgūdžio grupes: tikrasis rezultatas kyla staigiai, savęs vertinimas – švelniai. Linijos susikerta; nei viršūnės, nei slėnio nėra.",
              },
              {
                myth: "Pradedantieji mano esą geresni už ekspertus.",
                fact: "Prasčiausieji save priskyrė virš vidurkio, bet vis tiek žemiau nei stipriausieji.",
              },
              {
                myth: "Reiškinys įrodo, kad savimi pasitikintys žmonės nekompetentingi.",
                fact: "Jis aprašo polinkį grupėse, o ne taisyklę atskiriems žmonėms. Daug savimi pasitikinčių žmonių yra kompetentingi, o daug pradedančiųjų – kuklūs.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dvi linijos per keturis kvartilius: tikrasis procentilis staigiai kyla nuo maždaug 12 iki 86, savęs vertinimas švelniai nuo maždaug 60 iki 75",
            caption: "Originalaus grafiko forma: tikrasis rezultatas ir savęs vertinimas pagal įgūdžio ketvirtadalius.",
            brief: "Тот же график, что в EN, с литовскими подписями: ось X — «Prasčiausias ketvirtadalis», «2-as», «3-as», «Stipriausias ketvirtadalis»; линии «Tikrasis rezultatas» и «Savęs vertinimas». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "egzistuoja",
        h2: "Ar šis reiškinys tikrai egzistuoja?",
        blocks: [
          {
            t: "p",
            text: "Tai svarbiausias klausimas, o sąžiningas atsakymas būtų: **iš dalies, ir jis mažesnis, nei paprastai teigiama**.",
          },
          { t: "h3", text: "Argumentas „daugiausia statistika“" },
          {
            t: "p",
            text: "2016 ir 2017 m. Edwardas Nuhferis su kolegomis vietoje tikrų savęs vertinimų panaudojo **atsitiktinius skaičius**. Nubraižytas kaip 1999 m., grynas triukšmas davė labai panašų vaizdą: silpna grupė „pervertina“, stipri „nuvertina“. Užtenka dviejų įprastų reiškinių: regresijos į vidurkį (kraštutiniai rezultatai iš dalies atsitiktiniai) ir beveik visų įpročio priskirti save šiek tiek virš vidurkio.",
          },
          {
            t: "p",
            text: "2020 m. Gilles'as Gignacas ir Marcinas Zajenkowskis hipotezę patikrino metodais, kurie šių spąstų išvengia, naudodami intelekto testų duomenis. Jų išvada: efektas **didele dalimi** yra artefaktas, tikroji dalis geriausiu atveju maža.",
          },
          { t: "h3", text: "Argumentas „kažkas tikro lieka“" },
          {
            t: "p",
            text: "2021 m. Rachel Jansen, Anna Rafferty ir Tomas Griffithsas surinko naujus gramatikos ir logikos testų duomenis ir sukūrė modelį, atsižvelgiantį ir į triukšmą, ir į įprotį „esu virš vidurkio“. Šių dviejų priežasčių nepakako: prasčiausieji **be to mažiau atsižvelgė į signalus** apie tai, kaip jiems sekėsi. Taigi Dunning Kruger – ne vien triukšmas, bet ir ne tas milžiniškas reiškinys iš populiarių tekstų.",
          },
          {
            t: "compare",
            good: {
              title: "Kas pasitvirtina",
              items: [
                "Žmonės apskritai netiksliai vertina savo rezultatus.",
                "Prasčiausiųjų savęs vertinimas vidutiniškai per aukštas.",
                "Grįžtamasis ryšys ir mokymasis padaro savęs vertinimą tikslesnį.",
              ],
            },
            bad: {
              title: "Kas ne",
              items: [
                "Įspūdinga kreivė su „kvailumo viršūne“.",
                "Kad mažiausiai kompetentingi labiausiai pasitiki savimi.",
                "Klijuoti etiketes atskiriems žmonėms.",
              ],
            },
          },
        ],
      },
      {
        id: "savivertinimas",
        h2: "Įvertinkite savo gebėjimus: mini testas",
        blocks: [
          {
            t: "p",
            text: "Grupinio reiškinio vienam žmogui atkurti neįmanoma, bet idėją pajusti galima: įspūdis „sekėsi gerai“ nebūtinai sutampa su rezultatu. Įvertinkite dar iki pirmo klausimo.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "darbe",
        h2: "Savęs vertinimas darbe: kaip išvengti spąstų",
        blocks: [
          {
            t: "p",
            text: "Kaip nesupainioti pasitikėjimo savimi su kompetencija? Darbo pokalbiuose ir darbe šį reiškinį mėgstame ieškoti kituose, bet naudingiau – savyje. Kandidatų ar kolegų savęs vertinimą geriau lyginti su praktine užduotimi nei su jų spinduliuojamu užtikrintumu: užtikrintumas ir kompetencija susiję silpniau, nei galėtų atrodyti.",
          },
          {
            t: "steps",
            items: [
              { title: "Lyginkite su kuo nors išoriniu", text: "Skaičiai, terminai, kita nuomonė. Užtikrintumo jausmas – informacija, ne įrodymas." },
              { title: "Prašykite konkretaus grįžtamojo ryšio", text: "„Ką pakeistumėte?“ duoda daugiau nei „Na, buvo gerai?“." },
              { title: "Pirma pagrindai, tada vertinimas", text: "Jau trumpas logikos mokymas 1999 m. padarė dalyvių savęs vertinimą tikslesnį." },
              { title: "Prisiminkite ir priešingus spąstus", text: "Kompetentingi žmonės dažnai save nuvertina. Jausmas, kad esate apsimetėlis, nepaisant gerų rezultatų, – apsimetėlio sindromas: kitas reiškinys." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tai tik viena iš mąstymo aklųjų zonų. Kitą išbandysite [Stroop teste](/kognityviniai-testai/stroop-testas): žinojimas apie triuką nesutrukdo žodžiui jus sulėtinti.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ką paprastai reiškia Dunning-Krugerio efektas?",
        a: "Kas apie ką nors dar mažai žino, tas dažnai save pervertina, iš dalies todėl, kad klaidas pastebite tik tuo pačiu įgūdžiu, kuriuo jų išvengiate.",
      },
      {
        q: "Koks pavyzdys iš kasdienybės?",
        a: "Naujas vairuotojas, po kelių savaičių besijaučiantis vairavimo meistru; pradedantis šachmatininkas, įsitikinęs pergale klube; naujas kolega, didžiuojantis ataskaita, pilna spragų, kurių dar nemato. Tai polinkis grupėse, ne diagnozė ir ne priežastis etiketėms.",
      },
      {
        q: "Ar Dunning Kruger tikrai egzistuoja?",
        a: "Iš dalies. Simuliacijos rodo, kad klasikinis vaizdas didele dalimi kyla iš statistinio triukšmo ir įpročio priskirti save virš vidurkio. Tačiau kai kurie tyrimai prasčiausiųjų grupėje vis dėlto randa mažesnį tikrą efektą.",
      },
      {
        q: "Ar „kvailumo viršūnė“ egzistuoja?",
        a: "Ne. Tai populiari iliustracija, o ne 1999 m. tyrimo rezultatas: kiekvienas buvo išmatuotas vieną kartą, ir grafike nėra nei viršūnės, nei slėnio.",
      },
      {
        q: "Ar Dunning-Krugerio sindromas – liga?",
        a: "Ne. Žodis „sindromas“ vartojamas populiariuose tekstuose, bet tai nei diagnozė, nei sutrikimas: tai savęs vertinimo polinkis, pastebėtas grupėse.",
      },
      {
        q: "Ką su tuo daryti?",
        a: "Lyginti jausmą „sekėsi gerai“ su objektyviu rezultatu, prašyti konkretaus grįžtamojo ryšio ir pirma išmokti pagrindus, o tik tada vertinti savo darbą.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognityviniai-testai/stroop-testas", title: "Stroop testas", body: "Kaip automatinis skaitymas nugali ketinimą." },
      { href: "/straipsniai/kaip-pagerinti-atminti", title: "Kaip pagerinti atmintį", body: "Dar vienas populiarus teiginys, palygintas su duomenimis." },
      { href: "/straipsniai/darbine-atmintis", title: "Darbinė atmintis", body: "Maža užrašinė, per kurią eina kiekviena mintis." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Pomodoro technika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-technika",
    name: "Pomodoro technika",
    blurb: "Nemokamas pomodoro laikmatis internetu ir kaip veikia technika: žingsniai, mokymasis, pertraukų tyrimai.",
    title: "Pomodoro technika: pomodoro laikmatis internetu",
    description:
      "Nemokamas pomodoro laikmatis be registracijos: 25 minutės darbo, 5 minutės pertraukos, po 4 ratų ilga pertrauka. Kaip veikia pomodoro technika, kam netinka.",
    h1: "Pomodoro technika ir pomodoro laikmatis",
    cluster: "pomodoro technika · pomodoro laikmatis · pomodoro metodas mokantis",
    lead:
      "Paspauskite „Pradėti“ ir 25 minutes skirkite vienam dalykui. Laikmačiui suskambus – 5 minutės pertraukos. Po keturių ratų pertrauka ilgesnė. Tai ir visa pomodoro technika; laikmatis žemiau skaičiuoja už jus, nemokamai ir be registracijos.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metodas** dalija darbą į **25 minučių blokus** („pomidorus“) su **penkių minučių pertraukomis**, o kas keturis blokus seka **15–30 minučių pertrauka**.",
      "Ją sugalvojo **Francesco Cirillo** 9-ojo dešimtmečio pabaigoje: studijuodamas mokymosi laiką jis matavo virtuvės laikmačiu, panašiu į pomidorą.",
      "Ji veikia pirmiausia taip: lengviau pradėti, dėmesys geriau apsaugotas nuo trukdžių, o pertraukos ateina anksčiau nei išsekimas.",
      "Tiesioginių pačios technikos tyrimų mažai, bet pertraukų tyrimai idėją palaiko: trumpos suplanuotos pertraukos padeda išlaikyti dėmesį ir mažiau pavargti.",
      "25 minutės – atspirties taškas, ne taisyklė. Trukmę pakeisite laikmačio nustatymuose.",
    ],
    sections: [
      {
        id: "kas-tai",
        h2: "Kas yra pomodoro technika",
        blocks: [
          {
            t: "p",
            text: "Tai **laiko valdymo metodas**, paremtas trumpais susikaupusio darbo blokais su laikmačiu. Vietoje neapibrėžto „visa diena ataskaitai“ duodate vieną pažadą: 25 minutės ir tik ši užduotis.",
          },
          {
            t: "steps",
            items: [
              { title: "Pasirinkite užduotį", text: "Nuspręskite, kam skirtas šis pomidoras. Vienas dalykas, pakankamai mažas, kad galėtumėte pradėti iš karto." },
              { title: "Dirbkite 25 minutes", text: "Paleiskite laikmatį ir neleiskite sau atitraukti dėmesio, kol suskambės. Jei šauna į galvą kas kita, užsirašykite ir grįžkite prie užduoties." },
              { title: "5 minutės pertraukos", text: "Atsistokite, pasirąžykite, pažvelkite pro langą, išgerkite vandens. Geriausia – toliau nuo ekrano." },
              { title: "Kas keturis pomidorus – ilga pertrauka", text: "15–30 minučių. Tada naujas ratas." },
            ],
          },
          { t: "h3", text: "Ką reiškia „pomodoro“?" },
          {
            t: "p",
            text: "Itališkai pomodoro reiškia **pomidoras**. Francesco Cirillo metodą sugalvojo 9-ojo dešimtmečio pabaigoje, studijuodamas Italijoje. Kad priverstų save mokytis, jis užsuko pomidoro formos virtuvės laikmatį ir pažadėjo sau nepasiduoti, kol šis suskambės. Pavadinimas prigijo ir metodui, ir kiekvienam 25 minučių blokui, todėl visas pasaulis sako itališkai „pomodoro“.",
          },
        ],
      },
      {
        id: "laikmatis",
        h2: "Kaip naudotis pomodoro laikmačiu",
        blocks: [
          {
            t: "ul",
            items: [
              "**Pradėti / Pauzė** paleidžia dabartinį bloką. Laikas matomas ir naršyklės skirtuke, todėl galite pereiti į darbo langą.",
              "**Praleisti** pereina į kitą bloką, **Iš naujo** pradeda dabartinį iš naujo.",
              "**Nustatymuose** pakeisite darbo, trumpos ir ilgos pertraukos trukmę bei pomidorų skaičių iki ilgos pertraukos (pavyzdžiui, 50/10).",
              "Bloko pabaigoje pasigirsta ramus signalas. Taškai po laikrodžiu rodo, kurioje rato vietoje esate, o skaitiklis – šiandienos pomidorus.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Skirtukas gali likti fone: laikmatis skaičiuoja nuo pabaigos momento, o ne šuoliais, todėl nevėluoja net tada, kai skirtukas paslėptas.",
          },
        ],
      },
      {
        id: "kodel-veikia",
        h2: "Ar šis metodas geras? Kodėl jis veikia",
        blocks: [
          {
            t: "p",
            text: "Pačios technikos tyrimų stebėtinai mažai. Tačiau kiekviena jos dalis sprendžia žinomą dėmesio problemą: todėl ją dažnai renkasi kaip paprastą vaistą nuo atidėliojimo.",
          },
          {
            t: "table",
            head: ["Problema", "Ką daro metodas"],
            rows: [
              ["Sunku pradėti didelę užduotį", "25 minutės – mažas, konkretus pažadas; pradėti lengviau nei „baigti ataskaitą“."],
              ["Nuolatiniai trukdžiai", "Kas blaško, užsirašote vėlesniam laikui, užuot darius iš karto: dėmesys lieka prie vienos užduoties."],
              ["Dėmesys laikui bėgant silpsta", "Pertraukos ateina pagal planą, prieš išsekimą, o ne po jo."],
              ["Perjungimas tarp užduočių", "Viena užduotis vienam pomidorui: mažiau brangių perjungimų. Kiekvienas perjungimas verčia [darbinę atmintį](/straipsniai/darbine-atmintis) įkelti užduotį iš naujo."],
              ["Laikas nepastebimai bėga", "Pomidorų skaičius parodo, kiek dalykai iš tiesų trunka, todėl planuoti lengviau."],
            ],
          },
          { t: "h3", text: "Ką sako pertraukų tyrimai" },
          {
            t: "p",
            text: "2011 m. tyrime Atsunori Ariga ir Alejandro Lleras davė žmonių grupei monotonišką 50 minučių užduotį, reikalaujančią nuolatinio dėmesio. Paprastai per tokį laiką rezultatai suprastėja. Tiems, kurie sesijos metu du kartus trumpam persijungė į kitą užduotį, **jie nesuprastėjo**. Autorių paaiškinimas: trumpa pertrauka leidžia smegenims tikslą „paleisti iš naujo“, todėl dėmesys neišsenka.",
          },
          {
            t: "p",
            text: "2023 m. tyrime Felicitas Biwer su kolegomis palygino **fiksuotas pertraukas** kaip pomodoro metode su pertraukomis, kurias studentai darė kada norėjo. Su fiksuotomis pertraukomis studentai nurodė **mažiau nuovargio, daugiau susikaupimo ir daugiau motyvacijos**, o darbo atliko maždaug tiek pat.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Taigi duomenys palaiko bendrą idėją – trumpas ir reguliarias pertraukas, – o ne tikslius skaičius. 25-ą minutę nieko stebuklingo neįvyksta.",
          },
        ],
      },
      {
        id: "mokymasis",
        h2: "Pomodoro technika mokantis: kaip mokytis blokais",
        blocks: [
          {
            t: "p",
            text: "Kaip mokytis pomodoro metodu? Pirmieji jį išbandė studentai, ir mokymuisi jis tinka: ilgai sėdima, viskas blaško, o sunkiausia – pradėti. Nežadame „dvigubai greitesnio mokymosi“: technika nepagreitina supratimo, bet padeda dažniau pradėti ir mažiau klaidžioti mintimis.",
          },
          {
            t: "ul",
            items: [
              "**Planuokite pomidorais:** „du pomidorai trečiam skyriui, vienas uždaviniams“ lengviau išlaikyti nei „pakartoti biologiją“.",
              "**Bent vienas pomidoras savikontrolei.** Atsakinėti į klausimus mintinai atminčiai padeda labiau nei skaityti iš naujo.",
              "**Per pertrauką tikrai pailsėkite.** Telefono naršymas smegenims – irgi darbas; trumpas pasivaikščiojimas ar stiklinė vandens „perkrauna“ geriau.",
              "**Vieno dalyko pomidorus išdėliokite per kelias dienas**, užuot sugrūdę į vieną vakarą.",
              "**Tom 25 minutėms telefoną – į kitą kambarį.** Paprasčiausia veikianti taisyklė prieš trukdžius.",
            ],
          },
          {
            t: "p",
            text: "Kiek pomidorų per dieną? Pastovaus skaičiaus nėra: daugelis dirbdami protinį darbą įveikia 6–10 per dieną, bet pradėkite nuo kelių ir stebėkite, kiek ištveriate be kokybės kritimo.",
          },
        ],
      },
      {
        id: "darbe",
        h2: "Pomodoro darbe",
        blocks: [
          {
            t: "p",
            text: "Darbe didžiausias priešas – pertraukimai: žinutės, skambučiai, „tik trumpas klausimas“. Vykstantis pomidoras – teisėta priežastis atsakyti šiek tiek vėliau.",
          },
          {
            t: "compare",
            good: {
              title: "Tinka",
              items: [
                "Tekstams, kodui, analizėms, pasiūlymams: giliam darbui su viena užduotimi.",
                "Dalykams, kuriuos nuolat atidedate.",
                "Sugrupuotoms smulkmenoms: vienas pomidoras visiems el. laiškams.",
              ],
            },
            bad: {
              title: "Netinka",
              items: [
                "Darbui, kurį sudaro pertraukimai (klientų aptarnavimas, budėjimas).",
                "Giliam darbui, kuris trunka valandą ir ilgiau: galbūt tiks ilgesnis blokas.",
                "Susitikimams ir komandiniam darbui.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro ar laiko blokai kalendoriuje? Vienas kito neatmeta. Blokai nustato, **ką** darote kurioje dienos dalyje, o pomidorai – **kaip** dirbate bloko viduje.",
          },
        ],
      },
      {
        id: "klaidos",
        h2: "Dažnos klaidos ir kaip pritaikyti techniką",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Turi būti lygiai 25 minutės.", fact: "25/5 – Cirillo standartas. Daugeliui labiau tinka 50/10 ar 15/3. Svarbu tvirtas blokas ir tikra pertrauka." },
              { myth: "Praleidus pertrauką sutaupoma laiko.", fact: "Pertraukos – metodo dalis. Be jų dėmesys išsisklaido jau antrą valandą." },
              { myth: "Nutrauktas pomidoras irgi skaičiuojasi.", fact: "Originaliame metode nutrauktas pomidoras nesiskaito: pradedate iš naujo. Skaitiklis rodo jūsų tikrąjį susikaupimo laiką." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kartais kyla klausimas, ar toks būdas padeda esant ADHD. Daugeliui blokai su laikmačiu tinka, tačiau klausimus apie ADHD geriausia aptarti su specialistu.",
          },
          {
            t: "cta",
            href: "/kognityviniai-testai/sultes-lentele",
            title: "Apšildykite dėmesį",
            text: "Minutė su Šultės lentele – geras būdas prieš pirmą pomidorą persijungti į darbo režimą.",
            button: "Į Šultės lentelę",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kodėl būtent 25 minutės?",
        a: "Taip nustatė Francesco Cirillo: pakankamai ilgai, kad pasistūmėtumėte, pakankamai trumpai, kad pradėti būtų lengva. Joks tyrimas neįrodo, kad 25 minutės idealios: pritaikykite trukmę.",
      },
      {
        q: "Kiek pomidorų per dieną?",
        a: "Pastovaus skaičiaus nėra. Daugelis dirbdami protinį darbą pasiekia 6–10 pomidorų per dieną; pradėkite nuo kelių ir stebėkite, kiek įveikiate be kokybės kritimo.",
      },
      {
        q: "Ką veikti per 5 minučių pertrauką?",
        a: "Tai, kas atkuria dėmesį: atsistoti, pasirąžyti, pasivaikščioti, išgerti vandens, pažvelgti į tolį. Pradėti naują užduotį ar pasinerti į žinutes – ne pati geriausia mintis.",
      },
      {
        q: "O jei kas nors pertraukia pomidoro viduryje?",
        a: "Jei gali palaukti, užsirašykite ir grįžkite prie užduoties. Jei ne, sustabdykite pomidorą, sutvarkykite reikalą ir pradėkite naują.",
      },
      {
        q: "Koks pomodoro laikmatis geriausias?",
        a: "Tas, kuris netrukdo: vienas paspaudimas pradžiai, ramus signalas ir keičiami laikai. Šio puslapio laikmatis daro būtent tai, nemokamai ir be paskyros.",
      },
      {
        q: "Ar šis laikmatis veikia be interneto?",
        a: "Taip. Atsidarius puslapiui, jis veikia naršyklės skirtuke be paskyros. Nustatymai ir šiandienos skaitiklis lieka tik jūsų naršyklėje.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognityviniai-testai/sultes-lentele", title: "Šultės lentelė", body: "Raskite skaičius iš eilės žvilgsniu, kuris lieka centre." },
      { href: "/loginiai-zaidimai/burdono-testas", title: "Burdono testas", body: "Raskite ir suskaičiuokite tikslinius ženklus: ilgalaikio dėmesio klasika." },
      { href: "/straipsniai/darbine-atmintis", title: "Darbinė atmintis", body: "Kodėl perjungimas tarp užduočių eikvoja dėmesį." },
    ],
    published: "2026-12-04",
  },
];
