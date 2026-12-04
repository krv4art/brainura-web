// Hrvatski članci, drugi dio (04.12.2026): radno pamćenje, Dunning-Krugerov efekt, pomodoro tehnika.
// Jezgre — docs/growth/seo/pages/learn/<key>.hr.md. Činjenice i izvori kao EN.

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

export const HR_ARTICLES_2: Article[] = [
  // ───────────────────────── Radno pamćenje ─────────────────────────
  {
    key: "working-memory",
    slug: "radno-pamcenje",
    name: "Radno pamćenje",
    blurb: "Što je radno pamćenje, kako ga objašnjava Baddeleyjev model i koliko u njega stane.",
    title: "Radno pamćenje: što je, kako radi i može li se vježbati?",
    description:
      "Radno pamćenje je bilježnica mišljenja: nekoliko stvari držite nekoliko sekundi dok s njima radite. Baddeleyjev model, kapacitet i razlika prema kratkoročnom.",
    h1: "Radno pamćenje: što je i kako radi",
    cluster: "radno pamćenje · kratkoročno pamćenje · Baddeleyjev model",
    lead:
      "Radno pamćenje je mali stol u glavi na kojem držite informaciju nekoliko sekundi dok s njom nešto radite: računate napamet, pratite upute navigacije, ne gubite nit razgovora. Na njega stane malo, a ipak kroz njega prolazi gotovo sve o čemu razmišljate.",
    takeaways: [
      "**Ovo pamćenje** drži malo informacija nekoliko sekundi i omogućuje rad s njima. Kratkoročno pamćenje samo čuva; radno čuva i obrađuje.",
      "Najpoznatije objašnjenje je **model Baddeleyja i Hitcha**: „središnji izvršitelj“ upravlja pažnjom, odvojena skladišta drže zvukove i riječi, slike i mjesta, a epizodički međuspremnik sve povezuje.",
      "Kapacitet je malen: klasičan broj je **7 ± 2** elementa, novija istraživanja govore o **oko 4** smislene jedinice.",
      "Vježba na takvim zadacima poboljšava upravo te zadatke. Dokaza da podiže inteligenciju ili školski uspjeh gotovo nema.",
      "Želite isprobati svoje? Način „znamenke unatrag“ u [testu pamćenja](/kognitivni-testovi/test-pamcenja) klasičan je zadatak za to.",
    ],
    sections: [
      {
        id: "sto-je",
        h2: "Što je radno pamćenje? Jednostavno",
        blocks: [
          {
            t: "p",
            text: "To je dio pamćenja kojim mislite. Dočitate ovu rečenicu do kraja i još uvijek znate kako je počela: to je pamćenje na djelu. Čujete broj telefona i držite ga dok ga ne utipkate: i to.",
          },
          {
            t: "p",
            text: "Pojam u današnjem smislu uveli su britanski psiholozi **Alan Baddeley i Graham Hitch** 1974. Njihova ideja: mozak stvari ne pamti samo kratko, nego drži informaciju „uključenom“ da bi mogao zaključivati, razumjeti i učiti. Zato se često uspoređuje s **bilježnicom** ili **radnom površinom**.",
          },
          { t: "h3", text: "Primjeri iz svakodnevice" },
          {
            t: "ul",
            items: [
              "**Računanje napamet:** da biste 17 pomnožili s četiri, držite 40 i dodajete 28.",
              "**Recept:** pamtiti „dva jaja, umutiti, zatim brašno“ dok su vam ruke pune.",
              "**Put:** „drugo lijevo, kod ljekarne desno“ i ne zaboraviti to prije ljekarne.",
              "**Razgovor:** zadržati pitanje sugovornika dok ne dovrši rečenicu.",
              "**Čitanje:** pratiti dugu složenu rečenicu i povezati kraj s početkom.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Svi primjeri imaju nešto zajedničko: informacija vam treba **sekundama ili minutama**, zatim može otići. Ono što vam treba za tjedan dana mora u dugoročno pamćenje.",
          },
        ],
      },
      {
        id: "baddeleyjev-model",
        h2: "Kako je ustrojeno: Baddeleyjev model",
        blocks: [
          {
            t: "p",
            text: "Model iz 1974. dijeli sustav na upravljački dio i dva skladišta. Godine 2000. Baddeley je dodao četvrtu sastavnicu, epizodički međuspremnik. Do danas je to najpoznatiji model u udžbenicima psihologije i iz njega potječe uobičajeno objašnjenje zašto je kapacitet toliko ograničen.",
          },
          {
            t: "table",
            caption: "Četiri sastavnice Baddeleyjeva modela",
            head: ["Sastavnica", "Što radi", "Primjer"],
            rows: [
              ["Središnji izvršitelj", "Upravlja pažnjom, prebacuje se između zadataka, odlučuje što ide u skladište. Sam gotovo ništa ne pohranjuje.", "Odlučiti ne slušati radio dok brojite sitniš"],
              ["Fonološka petlja", "Drži zvukove i riječi nekoliko sekundi i obnavlja ih ponavljanjem u sebi (unutarnji glas).", "Šaptati si broj telefona"],
              ["Vizualno-prostorni blok za skice", "Drži slike, oblike i mjesta: vizualno i prostorno pamćenje.", "Zamisliti gdje stoji auto ili okrenuti oblik u glavi"],
              ["Epizodički međuspremnik (od 2000.)", "Povezuje zvuk, sliku i značenje u jednu epizodu i čini most prema dugoročnom pamćenju.", "Prisjetiti se kratke scene: tko, gdje i što je rekao"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Shema Baddeleyjeva modela: gore središnji izvršitelj, ispod njega fonološka petlja, epizodički međuspremnik i vizualno-prostorni blok za skice, dolje dugoročno pamćenje",
            caption: "Baddeleyjev višekomponentni model (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с хорватскими подписями: «Središnji izvršitelj» сверху; «Fonološka petlja», «Epizodički međuspremnik», «Vizualno-prostorni blok za skice» в ряд; полоса «Dugoročno pamćenje» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Zašto takva podjela? Zato što se dijelovi međusobno različito ometaju. Tko naglas ponavlja jednu riječ, popis riječi pamti puno lošije, a uzorak gotovo jednako dobro. Praćenje točke u pokretu očima, naprotiv, više ometa prostorno nego verbalno pamćenje. Iz toga slijedi da **verbalni** i **vizualno-prostorni** materijal imaju svaki svoje skladište i nad njima zajedničkog vozača.",
          },
        ],
      },
      {
        id: "kratkorocno-pamcenje",
        h2: "Kratkoročno i radno pamćenje: razlika",
        blocks: [
          {
            t: "p",
            text: "Ove se vrste pamćenja često miješaju. Preklapaju se, ali nisu isto. Kratkoročno pamćenje služi **zadržavanju**, radno **zadržavanju i obradi**, dugoročno **pohrani**.",
          },
          {
            t: "table",
            head: ["", "Kratkoročno", "Radno", "Dugoročno"],
            rows: [
              ["Što radi", "Kratko drži", "Drži i obrađuje", "Pohranjuje za kasnije"],
              ["Koliko dugo", "Sekunde", "Sekunde, dok informaciju držite", "Od minuta do cijelog života"],
              ["Koliko stane", "Malo elemenata", "Malo elemenata (oko 4 jedinice)", "Praktična granica nije pronađena"],
              ["Tipičan zadatak", "Ponoviti 7 znamenki kako su izgovorene", "Ponoviti 7 znamenki unatrag", "Prisjetiti se što ste jučer doručkovali"],
            ],
            note: "Mnogi istraživači kratkoročno pamćenje ne vide kao zaseban sustav, nego kao „spremišni dio“ radnoga.",
          },
          {
            t: "cta",
            href: "/kognitivni-testovi/test-pamcenja",
            title: "Redom ili unatrag: probajte oba načina",
            text: "Test pamćenja ima znamenke, znamenke unatrag (upravo ta „bilježnica“) i tablicu (prostor). Dvije minute, bez registracije.",
            button: "Na test pamćenja",
          },
        ],
      },
      {
        id: "kapacitet",
        h2: "Kapacitet: koliko stane na stol",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementa, klasična procjena Georgea Millera (1956.)" },
              { value: "≈ 4", label: "jedinice, procjena Nelsona Cowana (2001.)" },
            ],
          },
          {
            t: "p",
            text: "George Miller primijetio je 1956. da ljudi zadrže oko **sedam** elemenata, plus-minus dva: znamenki, slova ili riječi. „Čarobni broj sedam“ postao je jedna od najcitiranijih ideja psihologije.",
          },
          {
            t: "p",
            text: "Kasnije se pokazalo da je sedam velikodušno. Kad elemente ne smijete ponavljati u sebi ni grupirati u veće cjeline, granica je bliže **trima do pet jedinica**; Nelson Cowan sažeo je: oko četiri. Jedinica je bilo što poznato: H-R-T-H-A-K je šest slova, ali samo dvije jedinice kad ih čitate kao HRT i HAK.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Zašto grupiranje pomaže",
            text: "Brojevi telefona i kartica s dobrim se razlogom tiskaju u skupinama. Rasjeckati dug niz na poznate komadiće najjednostavniji je način da na isti mali stol stane više.",
          },
          {
            t: "p",
            text: "Koliko dugo informacija izdrži? Bez ponavljanja **nekoliko sekundi**: čim se pažnja premjesti, sadržaj izblijedi ili ga istisne novi. Dok ponavljate, drži se.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Može li se radno pamćenje vježbati? I kako?",
        blocks: [
          {
            t: "p",
            text: "Ovdje se popularni članci i istraživanja razilaze. Tko vježba takve zadatke, pouzdano postaje bolji **upravo u njima**. Prenosi li se dobitak na nešto drugo, otvoreno je pitanje.",
          },
          {
            t: "compare",
            good: {
              title: "Što podaci potvrđuju",
              items: [
                "Vježba poboljšava rezultat u uvježbanom zadatku i u vrlo sličnim zadacima (bliski prijenos).",
                "Tehnike pomažu odmah: grupirati, ponavljati u sebi, zapisivati.",
                "Pomaže rasteretiti se: što se manje zadataka bori za pažnju, to više mjesta za ono važno.",
              ],
            },
            bad: {
              title: "Što ne potvrđuju",
              items: [
                "Da takva vježba podiže inteligenciju.",
                "Da pouzdano poboljšava čitanje, matematiku ili ocjene (daleki prijenos).",
                "Da učinak dugo traje nakon što s vježbom prestanete.",
              ],
            },
          },
          {
            t: "p",
            text: "Dvije metaanalize Monice Melby-Lervåg i suradnika sažele su desetke studija treninga. Pronašle su kratkoročan napredak u sličnim zadacima, ali nikakvu uvjerljivu korist za inteligenciju i druge vještine „dalekog prijenosa“. To odgovara široj raspravi o tome [kako poboljšati pamćenje i pomažu li logičke igre](/clanci/kako-poboljsati-pamcenje).",
          },
          { t: "h3", text: "Kako živjeti s malim „stolom“" },
          {
            t: "steps",
            items: [
              { title: "Zapisujte", text: "Popisi, bilješke i skice izvlače informaciju iz glave i stvaraju mjesto za razmišljanje." },
              { title: "Grupirajte", text: "Spojite brojeve, korake i ideje u nekoliko smislenih jedinica umjesto mnogo malih." },
              { title: "Jedna stvar odjednom", text: "Pri svakom prebacivanju središnji izvršitelj mora zadatak „ponovno učitati“. Pomažu blokovi usredotočenog rada, primjerice [pomodoro tehnika](/clanci/pomodoro-tehnika)." },
              { title: "Ponavljajte u sebi", text: "Ponavljanje u glavi drži fonološku petlju „svježom“ potrebnih nekoliko sekundi." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "S godinama se postupno mijenja, a umor i stres ga privremeno smanjuju. Ako vam poteškoće s pamćenjem otežavaju svakodnevicu, posavjetujte se s liječnikom: igre i testovi to ne zamjenjuju.",
          },
        ],
      },
      {
        id: "vjezbe",
        h2: "Vježbe: isprobajte granice svog „stola“",
        blocks: [
          {
            t: "p",
            text: "Vježbe ne pregrađuju mozak, ali daju vam osjetiti koliko je taj stol malen i vježbaju usredotočenost. Svaka traje nekoliko minuta.",
          },
          {
            t: "ul",
            items: [
              "**Znamenke unatrag:** pogledati niz znamenki i napisati ga obrnuto. U [testu pamćenja](/kognitivni-testovi/test-pamcenja) odaberite način „unatrag“.",
              "**Mjesta u tablici:** zapamtiti koja su polja zasvijetlila i kojim redom. To radi način s tablicom istog testa, a na istoj ideji počiva igra „Matrica pamćenja“ u aplikaciji Brainura.",
              "**Nevidljivi predmet:** u igri „Muha“ pratite pokrete u mašti, a da ih ne vidite.",
              "**Zadržati pravilo protiv interferencije:** u [Stroopovu testu](/kognitivni-testovi/stroopov-test) morate reći boju dok se riječ gura da bude pročitana.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Što je radno pamćenje, jednostavno rečeno?",
        a: "Bilježnica u glavi: nekoliko stvari koje upravo držite da biste ih upotrijebili, primjerice broj koji zbrajate ili put koji pratite.",
      },
      {
        q: "Je li radno pamćenje isto što i kratkoročno pamćenje?",
        a: "Ne sasvim. Kratkoročno pamćenje informaciju kratko drži, radno je drži i omogućuje rad s njom. Mnogi istraživači prvo vide kao dio drugoga.",
      },
      {
        q: "Koliki je normalan kapacitet?",
        a: "Kod većine odraslih stanu oko četiri smislene jedinice kad ne smiju ponavljati u sebi ni grupirati. Staro „sedam plus-minus dva“ previsoko je. Kod znamenki unatrag većina odraslih svlada 4 do 6.",
      },
      {
        q: "Što radno pamćenje govori o inteligenciji?",
        a: "Povezani su: ljudi s većim radnim pamćenjem u prosjeku imaju i više rezultate u testovima inteligencije. Vježba na takvim zadacima ipak, prema metaanalizama, ne podiže inteligenciju.",
      },
      {
        q: "Može li se vježbati?",
        a: "U konkretnim zadacima da: vježbom rezultat raste. Da podiže inteligenciju ili školski uspjeh, metaanalize gotovo ne nalaze. U svakodnevici više pomaže zapisivati, grupirati i raditi jednu stvar odjednom.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitivni-testovi/test-pamcenja", title: "Test pamćenja", body: "Znamenke, znamenke unatrag i tablica: saznajte svoj raspon pamćenja." },
      { href: "/clanci/kako-poboljsati-pamcenje", title: "Kako poboljšati pamćenje", body: "Što istraživanja treninga mozga zaista pokazuju." },
      { href: "/clanci/pomodoro-tehnika", title: "Pomodoro tehnika", body: "Timer i blokovi usredotočenog rada: manje prebacivanja." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Dunning-Krugerov efekt ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-krugerov-efekt",
    name: "Dunning-Krugerov efekt",
    blurb: "Zašto su početnici često presamouvjereni i zašto neki istraživači efekt smatraju statističkom varkom.",
    title: "Dunning-Krugerov efekt: objašnjenje, graf i kritika",
    description:
      "Dunning-Krugerov efekt jednostavno: studija iz 1999., pravi graf naspram „vrha gluposti“, kritika i mini-test koji možete napraviti.",
    h1: "Dunning-Krugerov efekt: što je i postoji li zaista",
    cluster: "dunning kruger · vrh gluposti · samoprocjena",
    lead:
      "Dunning-Krugerov efekt opisuje opažanje da ljudi s najslabijim rezultatima u nekom zadatku te rezultate često precjenjuju, dok ih najbolji malo podcjenjuju. David Dunning i Justin Kruger opisali su ga u studiji iz 1999., a istodobno je vrlo slavan i vrlo sporan.",
    takeaways: [
      "Jednostavno: **što manje o nečemu znate, lošije vidite koliko malo znate**, jer izvedbu procjenjujete istom vještinom kojom je i izvodite.",
      "U studiji iz 1999. najslabija četvrtina bila je u prosjeku oko **12. percentila**, a sama se procijenila oko **62.**",
      "Slavna krivulja s „**vrhom gluposti**“ i „dolinom očaja“ **ne potječe iz istraživanja**. Pravi graf je jednostavniji.",
      "Neki istraživači pojavu smatraju **uglavnom statističkim artefaktom**, drugi nalaze stvaran, ali manji učinak. Slažu se u jednom: obično se pretjeruje.",
      "Isprobajte [mini-test niže](#samoprocjena): najprije procijenite rezultat, zatim usporedite.",
    ],
    sections: [
      {
        id: "sto-je",
        h2: "Što je Dunning-Krugerov efekt? Jednostavno",
        blocks: [
          {
            t: "p",
            text: "Jednostavno rečeno, to je **iskrivljenje u samoprocjeni**, poseban oblik precjenjivanja sebe. Kome vještina nedostaje, svoj rezultat često procjenjuje iznad prosjeka. Autori su to objasnili „dvostrukim teretom“: znanje potrebno da zadatak obavite dobro isto je ono koje vam treba da primijetite da ga obavljate loše.",
          },
          {
            t: "p",
            text: "Nije riječ o inteligenciji općenito, ni o „glupanima koji se smatraju pametnima“. Svatko je od nas u većini stvari početnik. Pojava opisuje kako se bilo tko može prevariti u sebi ondje gdje ima malo iskustva. Dalje ćete pročitati i što s tim učiniti.",
          },
          {
            t: "quote",
            text: "Neznanje češće rađa samopouzdanje nego znanje.",
            cite: "Charles Darwin, „Podrijetlo čovjeka“ (1871.): tom rečenicom počinje članak Krugera i Dunninga",
          },
          { t: "h3", text: "Primjeri iz života" },
          {
            t: "ul",
            items: [
              "**Svjež vozač** se nakon nekoliko tjedana osjeća prilično sigurno: još nije naišao na situacije koje bi pokazale suprotno.",
              "**Tko je upravo naučio šah**, pobjeđuje prijatelje i očekuje pobjede u klubu, gdje se pokaže koliko toga nije vidio.",
              "**U prvom mjesecu na novom poslu** vlastito izvješće izgleda izvrsno; iskusna kolegica vidi praznine koje novak još nije mogao vidjeti.",
              "**Druga strana:** stručnjaku se zadatak čini lakim za sve, pa se smjesti tek malo iznad prosjeka.",
            ],
          },
        ],
      },
      {
        id: "studija",
        h2: "Odakle dolazi: studija iz 1999.",
        blocks: [
          {
            t: "p",
            text: "Godine 1999. Justin Kruger i David Dunning sa Sveučilišta Cornell objavili su članak „Unskilled and Unaware of It“ („Nevješti i nesvjesni toga“). U četiri studije studenti su rješavali testove iz **humora, logike i engleske gramatike**, a zatim procjenjivali kako su prošli u usporedbi s ostalima.",
          },
          {
            t: "p",
            text: "Prema Dunningu ideja je potekla iz vijesti iz 1995.: pljačkaš banke namazao je lice limunovim sokom uvjeren da ga kamere neće vidjeti. Priča je upečatljiva, ali istraživanje se tiče običnih studenata i običnih testova.",
          },
          {
            t: "bars",
            title: "Najslabija četvrtina kod Krugera i Dunninga (1999.)",
            unit: "percentil",
            items: [
              { label: "Njihov stvarni rezultat", value: 12 },
              { label: "Gdje su se sami smjestili", value: 62, highlight: true },
            ],
            note: "Prosjek studija kako ga navodi sažetak članka. Najbolji su, naprotiv, svoj položaj malo podcijenili.",
          },
          {
            t: "p",
            text: "U jednom od pokusa kratka obuka iz logike kod najslabijih je sudionika poboljšala i rezultat i točnost samoprocjene. To je glavni argument autora da je precjenjivanje proizlazilo iz nedostatka vještine, a ne iz želje da se dobro izgleda.",
          },
        ],
      },
      {
        id: "graf",
        h2: "Dunning-Krugerov efekt graf: pravi i „vrh gluposti“",
        blocks: [
          {
            t: "p",
            text: "Kad tražite „dunning kruger graf“, pronaći ćete efektnu krivulju: samopouzdanje skoči na „vrh gluposti“, sruši se u „dolinu očaja“ i polako se penje prema stručnosti. Lijepa slika učenja, ali **istraživanje je utvrdilo nešto drugo**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Istraživanje je pokazalo da samopouzdanje najprije naglo raste, a zatim se sruši.",
                fact: "Svatko je izmjeren jednom. Graf pokazuje dvije crte kroz četiri skupine vještine: stvarni rezultat raste strmo, samoprocjena blago. Crte se sijeku; nema ni vrha ni doline.",
              },
              {
                myth: "Početnici misle da su bolji od stručnjaka.",
                fact: "Najslabiji su se smjestili iznad prosjeka, ali i dalje niže nego najjači.",
              },
              {
                myth: "Pojava dokazuje da su samouvjereni ljudi nesposobni.",
                fact: "Opisuje sklonost u skupinama, a ne pravilo za pojedince. Mnogi samouvjereni ljudi sposobni su, a mnogi početnici skromni.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dvije crte kroz četiri kvartila: stvarni percentil raste strmo s oko 12 na 86, samoprocjena blago s oko 60 na 75",
            caption: "Oblik izvornog grafa: stvarni rezultat i samoprocjena po četvrtinama vještine.",
            brief: "Тот же график, что в EN, с хорватскими подписями: ось X — «Najslabija četvrtina», «2.», «3.», «Najjača četvrtina»; линии «Stvarni rezultat» и «Samoprocjena». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "postoji",
        h2: "Postoji li ta pojava zaista?",
        blocks: [
          {
            t: "p",
            text: "To je najvažnije pitanje, a pošten odgovor glasi: **djelomično, i manja je nego što se obično tvrdi**.",
          },
          { t: "h3", text: "Argument „uglavnom statistika“" },
          {
            t: "p",
            text: "Godine 2016. i 2017. Edward Nuhfer i suradnici upotrijebili su umjesto stvarnih samoprocjena **nasumične brojeve**. Ucrtan kao 1999., čisti šum dao je vrlo sličnu sliku: slaba skupina „precjenjuje“, jaka „podcjenjuje“. Dovoljne su dvije uobičajene pojave: regresija prema prosjeku (ekstremni rezultati dijelom su slučaj) i navika gotovo svih da se smjeste malo iznad prosjeka.",
          },
          {
            t: "p",
            text: "Godine 2020. Gilles Gignac i Marcin Zajenkowski provjerili su hipotezu metodama koje izbjegavaju tu zamku, na podacima iz testova inteligencije. Njihov zaključak: učinak je **velikim dijelom** artefakt, stvarni dio je u najboljem slučaju malen.",
          },
          { t: "h3", text: "Argument „nešto stvarno ostaje“" },
          {
            t: "p",
            text: "Godine 2021. Rachel Jansen, Anna Rafferty i Tom Griffiths prikupili su nove podatke iz testova gramatike i logike i izgradili model koji računa i sa šumom i s navikom „iznad sam prosjeka“. Ta dva razloga nisu bila dovoljna: najslabiji su se **uz to manje ravnali prema signalima** o tome kako su prošli. Dakle dunning kruger nije samo šum, ali nije ni ona golema pojava iz popularnih tekstova.",
          },
          {
            t: "compare",
            good: {
              title: "Što se potvrđuje",
              items: [
                "Ljudi općenito netočno procjenjuju svoje rezultate.",
                "Kod najslabijih je samoprocjena u prosjeku previsoka.",
                "Povratna informacija i učenje čine samoprocjenu točnijom.",
              ],
            },
            bad: {
              title: "Što ne",
              items: [
                "Efektna krivulja s „vrhom gluposti“.",
                "Da su najmanje sposobni najsamouvjereniji.",
                "Lijepiti etikete pojedinim ljudima.",
              ],
            },
          },
        ],
      },
      {
        id: "samoprocjena",
        h2: "Procijenite svoje sposobnosti: mini-test",
        blocks: [
          {
            t: "p",
            text: "Skupnu pojavu na jednoj osobi nije moguće oponašati, ali ideju možete osjetiti: dojam „išlo je dobro“ ne mora se poklapati s rezultatom. Procjenu napravite prije nego što vidite prvo pitanje.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "na-poslu",
        h2: "Samoprocjena na poslu: kako ne upasti u zamku",
        blocks: [
          {
            t: "p",
            text: "Kako ne zamijeniti samopouzdanje sa sposobnošću? Na razgovorima za posao i na poslu ta se pojava rado traži kod drugih, ali korisnije ju je tražiti kod sebe. Samoprocjenu kandidata ili kolega bolje je usporediti s praktičnim zadatkom nego sa sigurnošću koju zrače: sigurnost i sposobnost povezane su slabije nego što bi se reklo.",
          },
          {
            t: "steps",
            items: [
              { title: "Uspoređujte s nečim izvana", text: "Brojke, rokovi, drugo mišljenje. Osjećaj sigurnosti je informacija, a ne dokaz." },
              { title: "Tražite konkretnu povratnu informaciju", text: "„Što biste promijenili?“ donosi više od „Pa, je li bilo dobro?“." },
              { title: "Najprije osnove, zatim prosudba", text: "Već je kratka obuka iz logike 1999. učinila samoprocjenu sudionika točnijom." },
              { title: "Mislite i na suprotnu zamku", text: "Sposobni ljudi često se podcjenjuju. Osjećati se kao varalica unatoč dobrim rezultatima je sindrom varalice: druga pojava." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "To je samo jedna od slijepih točaka mišljenja. Drugu ćete isprobati u [Stroopovu testu](/kognitivni-testovi/stroopov-test): poznavanje trika ne sprječava da vas riječ zadrži.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Što znači Dunning-Krugerov efekt, jednostavno?",
        a: "Tko o nečemu još zna malo, često se precjenjuje, i zato što greške primjećujete samo istom vještinom kojom ih izbjegavate.",
      },
      {
        q: "Koji je primjer iz svakodnevice?",
        a: "Svjež vozač koji se nakon nekoliko tjedana osjeća kao majstor volana; šahist početnik siguran u pobjedu u klubu; novi kolega ponosan na izvješće puno praznina koje još ne vidi. To je sklonost u skupinama, a ne dijagnoza ni razlog za etikete.",
      },
      {
        q: "Postoji li dunning krugerov efekt zaista?",
        a: "Djelomično. Simulacije pokazuju da klasična slika velikim dijelom nastaje iz statističkog šuma i navike da se smjestimo iznad prosjeka. Neke studije ipak kod najslabijih nalaze manji stvarni učinak.",
      },
      {
        q: "Postoji li „vrh gluposti“?",
        a: "Ne. To je popularna ilustracija, a ne rezultat studije iz 1999.: svatko je izmjeren jednom i graf nema ni vrha ni doline.",
      },
      {
        q: "Je li „Dunning-Krugerov sindrom“ bolest?",
        a: "Nije. Riječ „sindrom“ koristi se u popularnim tekstovima, ali nije riječ o dijagnozi ni poremećaju: to je sklonost u samoprocjeni opažena u skupinama.",
      },
      {
        q: "Što se s tim može učiniti?",
        a: "Uspoređivati osjećaj „išlo je dobro“ s objektivnim rezultatom, tražiti konkretnu povratnu informaciju i najprije naučiti osnove prije nego što počnete ocjenjivati vlastiti rad.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitivni-testovi/stroopov-test", title: "Stroopov test", body: "Kako automatsko čitanje nadjača namjeru." },
      { href: "/clanci/kako-poboljsati-pamcenje", title: "Kako poboljšati pamćenje", body: "Još jedna popularna tvrdnja uspoređena s podacima." },
      { href: "/clanci/radno-pamcenje", title: "Radno pamćenje", body: "Mala bilježnica kroz koju prolazi svaka misao." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Pomodoro tehnika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-tehnika",
    name: "Pomodoro tehnika",
    blurb: "Besplatan pomodoro timer online i kako tehnika radi: koraci, učenje, istraživanja pauza.",
    title: "Pomodoro tehnika: pomodoro timer online i upute",
    description:
      "Besplatan pomodoro timer bez registracije: 25 minuta rada, 5 minuta pauze, nakon 4 kruga duga pauza. Kako pomodoro tehnika radi, učenje i za koga nije.",
    h1: "Pomodoro tehnika i pomodoro timer",
    cluster: "pomodoro timer · pomodoro metoda · pomodoro tehnika učenja",
    lead:
      "Pritisnite „Start“ i 25 minuta posvetite se jednoj stvari. Kad timer zazvoni, 5 minuta pauze. Nakon četiri kruga pauza se produljuje. To je cijela pomodoro tehnika; timer ispod broji umjesto vas, besplatno i bez registracije.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Pomodoro metoda** dijeli rad na **blokove od 25 minuta** („pomodora“) s **pauzama od 5 minuta**, a svaka četiri bloka na **pauzu od 15–30 minuta**.",
      "Osmislio ju je **Francesco Cirillo** krajem 80-ih: kao student mjerio je učenje kuhinjskim satom u obliku rajčice.",
      "Djeluje uglavnom ovako: lakše počnete, pažnja je bolje zaštićena od ometanja, a pauze dolaze prije nego što dođe iscrpljenost.",
      "Izravnih istraživanja same tehnike malo je, ali istraživanja pauza podupiru ideju: kratke planirane pauze pomažu održati pažnju i manje se umoriti.",
      "25 minuta je polazna točka, a ne pravilo. Trajanje mijenjate u postavkama timera.",
    ],
    sections: [
      {
        id: "sto-je",
        h2: "Što je pomodoro tehnika",
        blocks: [
          {
            t: "p",
            text: "To je **metoda upravljanja vremenom** izgrađena na kratkim blokovima usredotočenog rada s mjeračem vremena. Umjesto neodređenog „cijeli dan na izvješću“ dajete jedno obećanje: 25 minuta, i samo ovaj zadatak.",
          },
          {
            t: "steps",
            items: [
              { title: "Odaberite zadatak", text: "Odlučite čemu je posvećen ovaj pomodoro. Jedna stvar, dovoljno mala da možete odmah početi." },
              { title: "Radite 25 minuta", text: "Pokrenite timer i ne dajte se ometati dok ne zazvoni. Ako vam padne na pamet nešto drugo, zapišite to i vratite se zadatku." },
              { title: "5 minuta pauze", text: "Ustanite, protegnite se, pogledajte kroz prozor, popijte vode. Najbolje izvan zaslona." },
              { title: "Svaka četiri pomodora duga pauza", text: "15 do 30 minuta. Zatim novi krug." },
            ],
          },
          { t: "h3", text: "Što znači „pomodoro“?" },
          {
            t: "p",
            text: "Pomodoro na talijanskom znači **rajčica**. Francesco Cirillo osmislio je metodu krajem 80-ih kao student u Italiji. Da bi se natjerao na učenje, navio je kuhinjski sat u obliku rajčice i obećao si da neće popustiti dok ne zazvoni. Ime se zalijepilo i za metodu i za svaki blok od 25 minuta, pa cijeli svijet govori talijanski „pomodoro“.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Kako koristiti pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Pauza** pokreće trenutačni blok. Vrijeme se vidi i u kartici preglednika, pa možete prijeći u radni prozor.",
              "**Preskoči** prelazi na sljedeći blok, **Poništi** počinje trenutačni ispočetka.",
              "U **postavkama** mijenjate trajanje rada, kratke i duge pauze te broj pomodora prije duge pauze (primjerice 50/10).",
              "Na kraju bloka oglasi se miran signal. Točkice ispod sata pokazuju gdje ste u krugu, a brojač današnja pomodora.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kartica može ostati u pozadini: timer broji od trenutka završetka, a ne u skokovima, pa ne kasni ni kad je kartica skrivena.",
          },
        ],
      },
      {
        id: "zasto-djeluje",
        h2: "Je li ova metoda dobra? Zašto djeluje",
        blocks: [
          {
            t: "p",
            text: "Istraživanja same tehnike iznenađujuće je malo. Ipak, svaki njezin dio rješava poznat problem pažnje: zato se često uzima kao jednostavan lijek za odugovlačenje.",
          },
          {
            t: "table",
            head: ["Problem", "Što metoda radi"],
            rows: [
              ["Teško je započeti velik zadatak", "25 minuta malo je, konkretno obećanje; početi je lakše nego „dovršiti izvješće“."],
              ["Stalna ometanja", "Ono što ometa zapišete za kasnije umjesto da to odmah napravite: pažnja ostaje na jednom zadatku."],
              ["Pažnja s vremenom pada", "Pauze dolaze po planu, prije iscrpljenosti, a ne nakon nje."],
              ["Prebacivanje između zadataka", "Jedan zadatak po pomodoru: manje skupih prebacivanja. Svako prebacivanje tjera [radno pamćenje](/clanci/radno-pamcenje) da zadatak ponovno učita."],
              ["Vrijeme neprimjetno curi", "Broj pomodora pokaže koliko stvari zaista traju, pa je planiranje lakše."],
            ],
          },
          { t: "h3", text: "Što kažu istraživanja pauza" },
          {
            t: "p",
            text: "U studiji iz 2011. Atsunori Ariga i Alejandro Lleras dali su skupini ljudi jednoličan zadatak od 50 minuta koji traži stalnu pažnju. Obično izvedba tijekom tolikog vremena pada. Kod onih koji su dvaput tijekom sesije kratko prešli na drugi zadatak **nije pala**. Objašnjenje autora: kratka pauza dopušta mozgu da cilj „ponovno pokrene“, pa se pažnja ne istroši.",
          },
          {
            t: "p",
            text: "U studiji iz 2023. Felicitas Biwer i suradnici usporedili su **fiksne pauze** kao u pomodoro metodi s pauzama koje su studenti uzimali kad su htjeli. S fiksnim pauzama studenti su navodili **manje umora, više usredotočenosti i više motivacije**, a napravili su otprilike jednako posla.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Podaci dakle podupiru opću ideju, kratke i redovite pauze, a ne točne brojke. U 25. minuti ne događa se ništa čarobno.",
          },
        ],
      },
      {
        id: "ucenje",
        h2: "Pomodoro tehnika učenja: kako učiti u blokovima",
        blocks: [
          {
            t: "p",
            text: "Kako učiti pomodoro metodom? Prvi su je isprobavali studenti i za učenje je prikladna: dugo se sjedi, sve ometa, a najteže je početi. Ne obećavamo da ćete „učiti dvaput brže“: tehnika ne ubrzava razumijevanje, ali pomaže češće početi i manje lutati mislima.",
          },
          {
            t: "ul",
            items: [
              "**Planirajte u pomodorima:** „dva pomodora za treće poglavlje, jedan za zadatke“ lakše se drži nego „ponoviti biologiju“.",
              "**Barem jedan pomodoro za samoprovjeru.** Odgovarati na pitanja napamet pomaže pamćenju više nego ponovno čitati.",
              "**U pauzi se zaista odmorite.** Feed na mobitelu i za mozak je posao; kratka šetnja ili čaša vode „ponovno pokreću“ bolje.",
              "**Rasporedite pomodora jednog predmeta na nekoliko dana**, umjesto da ih nagurate u jednu večer.",
              "**Za tih 25 minuta mobitel u drugu sobu.** Najjednostavnije pravilo protiv ometanja koje djeluje.",
            ],
          },
          {
            t: "p",
            text: "Koliko pomodora dnevno? Fiksnog broja nema: mnogi ih pri umnom radu svladaju 6–10 dnevno, ali počnite s nekoliko i pratite koliko ih izdržite bez pada kvalitete.",
          },
        ],
      },
      {
        id: "na-poslu",
        h2: "Pomodoro na poslu",
        blocks: [
          {
            t: "p",
            text: "Na poslu je najveći neprijatelj prekid: poruke, pozivi, „samo kratko pitanje“. Pomodoro koji teče legitiman je razlog da odgovorite malo kasnije.",
          },
          {
            t: "compare",
            good: {
              title: "Prikladna je za",
              items: [
                "Tekstove, kod, analize, prijedloge: dubinski rad na jednom zadatku.",
                "Stvari koje stalno odgađate.",
                "Spojene sitnice: jedan pomodoro za sve e-mailove.",
              ],
            },
            bad: {
              title: "Nije prikladna za",
              items: [
                "Posao koji se sastoji od prekida (korisnička podrška, dežurstvo).",
                "Dubinski rad koji teče sat i dulje: možda odgovara dulji blok.",
                "Sastanke i timski rad.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro ili vremenski blokovi u kalendaru? Jedno ne isključuje drugo. Blokovi određuju **što** ćete raditi u kojem dijelu dana, pomodora **kako** ćete raditi unutar bloka.",
          },
        ],
      },
      {
        id: "greske",
        h2: "Česte greške i kako prilagoditi tehniku",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Mora biti točno 25 minuta.", fact: "25/5 je Cirillov standard. Mnogima bolje odgovara 50/10 ili 15/3. Važni su čvrst blok i prava pauza." },
              { myth: "Preskočiti pauzu štedi vrijeme.", fact: "Pauze su dio metode. Bez njih se pažnja razmrlja već u drugom satu." },
              { myth: "Prekinut pomodoro također se računa.", fact: "U izvornoj metodi prekinut pomodoro se ne računa: počinjete iznova. Brojač pokazuje vaše stvarno vrijeme usredotočenosti." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Ponekad se postavlja pitanje pomaže li ovaj pristup kod ADHD-a. Mnogima blokovi s timerom odgovaraju, ali pitanja o ADHD-u najbolje je razmotriti sa stručnjakom.",
          },
          {
            t: "cta",
            href: "/kognitivni-testovi/schulteova-tablica",
            title: "Zagrijte pažnju",
            text: "Minuta sa Schulteovom tablicom dobar je način da se prije prvog pomodora prebacite u radni način.",
            button: "Na Schulteovu tablicu",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zašto baš 25 minuta?",
        a: "Tako je odredio Francesco Cirillo: dovoljno dugo da napredujete, dovoljno kratko da se lako počne. Nijedno istraživanje ne dokazuje da je 25 minuta idealno: prilagodite trajanje.",
      },
      {
        q: "Koliko pomodora dnevno?",
        a: "Fiksnog broja nema. Mnogi pri umnom radu dođu do 6 do 10 pomodora dnevno; počnite s nekoliko i pratite koliko ih svladate bez pada kvalitete.",
      },
      {
        q: "Što raditi u pauzi od 5 minuta?",
        a: "Ono što obnavlja pažnju: ustati, protegnuti se, prošetati, popiti vode, pogledati u daljinu. Započeti novi zadatak ili uroniti u poruke nije dobra ideja.",
      },
      {
        q: "Što ako vas netko prekine usred pomodora?",
        a: "Ako može pričekati, zapišite to i vratite se zadatku. Ako ne može, zaustavite pomodoro, riješite to i počnite novi.",
      },
      {
        q: "Koji je pomodoro timer najbolji?",
        a: "Onaj koji ne ometa: jedan klik za start, miran signal i podesiva vremena. Timer na ovoj stranici radi upravo to, besplatno i bez računa.",
      },
      {
        q: "Radi li ovaj timer bez interneta?",
        a: "Da. Čim se stranica otvori, radi u kartici preglednika bez računa. Postavke i današnji brojač ostaju samo u vašem pregledniku.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitivni-testovi/schulteova-tablica", title: "Schulteova tablica", body: "Pronađite brojeve redom bez odvajanja pogleda od središta." },
      { href: "/logicke-igre/bourdonov-test", title: "Bourdonov test", body: "Pronađite i prebrojite ciljne znakove: klasik ustrajne pažnje." },
      { href: "/clanci/radno-pamcenje", title: "Radno pamćenje", body: "Zašto prebacivanje između zadataka troši pažnju." },
    ],
    published: "2026-12-04",
  },
];
