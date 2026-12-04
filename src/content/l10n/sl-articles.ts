// Slovenski članki (04.12.2026): hitro branje, kako izboljšati spomin, povprečna hitrost branja.
// Jedra — docs/growth/seo/pages/learn/<key>.sl.md. Dejstva in viri kot EN; slovenska bralna norma IReST sl 180 besed/min na glas.
// Tikanje, brez opisnih deležnikov na -l o uporabniku.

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
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const SL_ARTICLES: Article[] = [
  // ───────────────────────── Hitro branje ─────────────────────────
  {
    key: "speed-reading",
    slug: "hitro-branje",
    name: "Hitro branje",
    blurb: "Ali hitro branje deluje? Kaj pravi znanost in kako res brati hitreje.",
    title: "Hitro branje: tehnike, vaje in kaj res deluje",
    description:
      "Hitro branje po raziskavah: kaj zmorejo posamezne tehnike in kako brati hitreje brez slabšega razumevanja. S pregledom tehnik in vaj.",
    h1: "Hitro branje: kaj res deluje",
    cluster: "hitro branje · tehnike hitrega branja · vaje za hitro branje",
    lead:
      "Hitro branje prinese manj, kot obljublja: z vajo bereš nekoliko hitreje, večkrat hitreje pa le na račun razumevanja. Tukaj na kratko, zakaj, katere tehnike so raziskovalci preverili in kaj zares pomaga brati hitreje.",
    takeaways: [
      "Oči ne drsijo po vrstici, temveč **skačejo in se ustavljajo**; bereš med postanki, ki trajajo približno četrt sekunde.",
      "Ostro vidiš le majhno okence: okoli **14–15 črk** desno od točke, v katero gledaš (merjeno v angleščini). Nobena vaja ga opazno ne razširi.",
      "Pri hitrosti precej nad običajno **upade razumevanje**: glavna ugotovitev velikega pregleda iz leta 2016.",
      "Res pomagajo neopazne stvari: več brati, širiti besedišče in znanje, zavestno preleteti besedilo, odstraniti motnje.",
    ],
    sections: [
      {
        id: "kako-beremo",
        h2: "Kako branje v resnici deluje",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "traja običajen postanek pogleda: takrat bereš" },
              { value: "7–9", label: "črk je tipičen skok očesa v angleščini" },
              { value: "14–15", label: "črk desno oko razloči ostro (angleščina)" },
            ],
          },
          {
            t: "p",
            text: "Oči napredujejo po vrstici s hitrimi skoki, **sakadami**, in se ustavljajo v **fiksacijah**. Med skokom ne vidimo skoraj ničesar; beremo med postanki. Izkušen bralec naredi nekaj fiksacij na sekundo.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Shema gibov oči po vrstici: fiksacije kot pike, sakade kot puščice, ena vrnitev nazaj",
            caption: "Fiksacije (pike) in sakade (puščice) na vrstici besedila. Včasih se pogled vrne: to je regresija.",
            brief: "Схема 16:9: строка словенского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-словенски: fiksacija, sakada, regresija.",
          },
          {
            t: "p",
            text: "Pri vsaki fiksaciji je ostro le majhno območje: v meritvah v angleščini okoli 14–15 črk desno od točke in nekaj levo. Zunaj njega so besede preveč zamegljene, da bi jih prepoznali. Ta meja očesa je glavni razlog, zakaj velike obljube tečajev trčijo ob zid.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Približno 10–15 % gibov oči pri branju gre **nazaj**. Te regresije se običajno zgodijo, ko nečesa ne razumeš. So del dela razumevanja, ne slaba navada, ki bi jo bilo treba izkoreniniti.",
          },
        ],
      },
      {
        id: "tehnike",
        h2: "Tehnike hitrega branja: kaj pravi znanost",
        blocks: [
          {
            t: "p",
            text: "Leta 2016 je skupina vodilnih raziskovalcev branja temeljito primerjala obljube tečajev z raziskavami. Tako so se odrezale najbolj priljubljene tehnike.",
          },
          {
            t: "table",
            head: ["Tehnika", "Kaj obljublja", "Kaj kažejo raziskave"],
            rows: [
              ["**Branje s prstom ali kazalom**", "Oči se gibljejo gladko", "Pomaga držati tempo in pozornost. Dokazov, da tako bereš večkrat hitreje s polnim razumevanjem, ni."],
              ["**Cela vrstica z enim pogledom**", "Izkoristiti periferni vid in zajeti več", "Ostro okence je majhno. Besed zunaj njega ne prepoznaš: »videti« ne pomeni brati."],
              ["**Izklopiti notranji glas**", "Subvokalizacija zavira", "Notranji glas razumevanju prej pomaga, zlasti pri težkih besedilih."],
              ["**Aplikacije beseda za besedo** (RSVP)", "Ni odvečnih gibov oči", "Odvzamejo možnost vrnitve, razumevanje težkih besedil pa upade."],
              ["**Preletavanje besedila**", "Brati le pomembno", "Legitimna strategija, če veš, da hitrost menjaš za podrobnosti."],
            ],
          },
          {
            t: "compare",
            good: { title: "Drži", items: ["Preleteti besedilo, ko šteje le bistvo", "Kazalo, ki drži pozornost na strani", "Pregledati naslove pred branjem"] },
            bad: { title: "Ne drži", items: ["Trikrat hitreje ob enakem razumevanju", "Vaje za »gledanje« cele strani naenkrat", "Izklopiti notranji glas"] },
          },
        ],
      },
      {
        id: "kaj-pomaga",
        h2: "Kako brati hitreje: kaj res pomaga",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Beri več in raznoliko", text: "Izkušeni bralci so hitri predvsem zato, ker besede prepoznajo takoj. To pa zato, ker so jih že velikokrat videli." },
              { title: "Širi besedišče", text: "Vsaka neznana beseda je majhen postanek. Manj postankov, hitrejše branje." },
              { title: "Gradi znanje o temi", text: "Znane teme bereš hitreje in bolje razumeš: v njih je manj novega za obdelavo." },
              { title: "Najprej se razglej", text: "Preglej naslove, prvi odstavek in zaključek. Ko veš, kam besedilo vodi, se lažje bere." },
              { title: "Preletavaj zavestno", text: "Pri mnogih vsakdanjih besedilih je preletavanje prav to, kar potrebuješ. Pomembno je pošteno vedeti, da preletavaš." },
              { title: "Odstrani motnje", text: "Ponovno branje, ker je pozornost odtavala, stane več, kot prinese katera koli tehnika oči." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Primerjaj »prej« in »potem« v hitrosti **in** razumevanju: vzemi besedilo podobne težavnosti, izmeri čas, izračunaj besede na minuto in povzemi prebrano. Po mesecu rednega branja ponovi. Najhitreje to narediš s [testom hitrosti branja](/kognitivni-testi/test-hitrosti-branja).",
          },
        ],
      },
      {
        id: "vaje",
        h2: "Vaje za hitro branje: Schultejeve tabele in drug trening",
        blocks: [
          {
            t: "p",
            text: "Schultejeve tabele in podobne spletne vaje so del mnogih tečajev. So zabavno in merljivo ogrevanje pozornosti in v tabeli res postaneš hitrejši. Podatki pa ne kažejo, da se s tem izboljša branje s polnim razumevanjem. Vadi torej zaradi veselja do same vaje.",
          },
          {
            t: "cta",
            href: "/kognitivni-testi/schultejeva-tabela",
            title: "Schultejeva tabela na spletu",
            text: "Poišči števila od 1 do 25 po vrsti čim hitreje. Tabele od 3×3 do 7×7.",
            button: "Igraj",
          },
        ],
      },
      {
        id: "miti",
        h2: "Ali hitro branje deluje? Miti in dejstva",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "S pravimi tehnikami prebereš 1000 besed na minuto in vse razumeš.", fact: "Ko hitrost zraste precej nad običajno, razumevanje upade. Pri zelo visokih hitrostih gre za preletavanje." },
              { myth: "Vračati se v vrstici je slaba navada.", fact: "Regresije so del običajnega branja: pomagajo popraviti nesporazume." },
              { myth: "Aplikacije, ki prikazujejo besede eno za drugo, so bližnjica do boljšega branja.", fact: "Odvzamejo možnost vrnitve, težka besedila pa razumeš slabše." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Kaj je hitro branje?", a: "Skupek tehnik, ki obljubljajo znatno pospešiti branje: kazalo, branje celih vrstic, izklop subvokalizacije, prikaz besed eno za drugo. Tečaji obljubljajo večkratnik običajne hitrosti." },
      { q: "Ali tehnike hitrega branja delujejo?", a: "Z vajo brati nekoliko hitreje: da. Večkrat hitreje ob enakem razumevanju: ne. Raziskave kažejo, da ljudje pri zelo visokih hitrostih besedilo preletavajo." },
      { q: "Kako brati hitreje?", a: "Več brati, širiti besedišče in znanje, vnaprej pogledati zgradbo besedila, zavestno preletavati tam, kjer šteje le bistvo, in odstraniti motnje. Tehnike oči dodajo malo." },
      { q: "Ali imajo vaje za hitro branje smisel?", a: "Vaje za oči in Schultejeve tabele pospešijo tvoje reševanje prav teh vaj. Podatkov, da opazno pospešijo branje s polnim razumevanjem, ni." },
      { q: "Moram izklopiti notranji glas?", a: "Raziskave kažejo, da notranji glas pomaga razumevanju, zlasti pri težkih besedilih. Kdor ga zatre, običajno plača z razumevanjem." },
      { q: "Kakšen rezultat je realen?", a: "Udobno brati v zgornjem delu običajnega razpona s polnim razumevanjem. Redno branje in bogato besedišče sčasoma tja pripeljeta večino ljudi." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitivni-testi/test-hitrosti-branja", title: "Test hitrosti branja", body: "Tvoje besede na minuto s preverjanjem razumevanja." },
      { href: "/clanki/povprecna-hitrost-branja", title: "Povprečna hitrost branja", body: "Koliko besed na minuto prebere odrasel človek." },
      { href: "/miselne-igre/zrcalna-pisava", title: "Zrcalna pisava", body: "Preberi zrcaljeno besedilo in odgovori na vprašanje." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Kako izboljšati spomin ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "kako-izboljsati-spomin",
    name: "Kako izboljšati spomin",
    blurb: "Kaj raziskave potrjujejo, ali miselne igre pomagajo in katere navade delujejo najbolje.",
    title: "Kako izboljšati spomin: kaj deluje in kaj ne",
    description:
      "Kako izboljšati spomin po raziskavah: spanec, samopreverjanje, razporejeno ponavljanje, gibanje. In ali pomagajo vaje za spomin v obliki miselnih iger.",
    h1: "Kako izboljšati spomin: kaj deluje in kaj ne",
    cluster: "kako izboljšati spomin · vaje za spomin · spomin in koncentracija",
    lead:
      "Spominu najbolj pomagajo spanec, samopreverjanje namesto ponovnega branja, razporejeno ponavljanje in redno gibanje. Miselne igre izboljšajo tvoj rezultat v sami igri, za spomin v vsakdanjem življenju pa naredijo malo.",
    takeaways: [
      "**Spanec** utrjuje spomine; pomanjkanje spanca zanesljivo oslabi pozornost in učenje.",
      "**Samopreverjanje** (priklicati namesto ponovno brati) pomaga spominu bolj kot ponovno branje.",
      "**Razporejeno ponavljanje** v nekaj dneh premaga učenje vsega naenkrat.",
      "**Aerobno gibanje** je pri starejših ljudeh povezano z boljšim spominom.",
      "**Miselne igre** zanesljivo izboljšajo rezultat v igri, za vsakdanji spomin pa naredijo malo: trije veliki viri se v tem strinjajo.",
    ],
    sections: [
      {
        id: "kaj-deluje",
        h2: "Kako izboljšati spomin: kaj je dokazano",
        blocks: [
          {
            t: "table",
            head: ["Navada", "Zakaj pomaga", "Kako začeti"],
            rows: [
              ["**Spanec**", "Utrjevanje spominov poteka v veliki meri med spanjem; malo spanca oslabi pozornost in učenje", "Hoditi spat ob rednem času, zlasti pred dnevi, ko se učiš"],
              ["**Samopreverjanje**", "Priklic informacije pomaga spominu bolj kot njeno ponovno branje", "Po branju zapreti knjigo in zapisati, kar si zapomniš"],
              ["**Razporejeno ponavljanje**", "Ponavljanje v nekaj dneh deluje bolje kot učenje vsega naenkrat", "Ponoviti po enem dnevu, po nekaj dneh in po tednu"],
              ["**Gibanje**", "Aerobna dejavnost je pri starejših ljudeh povezana z boljšim spominom in večjim hipokampusom", "Živahen sprehod skoraj vsak dan v tednu"],
            ],
          },
          {
            t: "p",
            text: "Z dolgoročnim zdravjem možganov so povezani tudi družbeni stiki in učenje res novih veščin, kot sta jezik ali glasbilo.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Ali je spomin mogoče izboljšati ali obnoviti?",
            text: "Vzroki pozabljanja so običajno vsakdanji: pomanjkanje spanca, stres, delo na več stvareh hkrati, informacije, ki so bile le preletene, ne naučene. Česar si nikoli pošteno ne shraniš, tega tudi ne prikličeš. Če opaziš, da se ti spomin opazno slabša, se posvetuj z zdravnikom.",
          },
        ],
      },
      {
        id: "igre",
        h2: "Trening spomina z igrami: ali res pomaga?",
        blocks: [
          { t: "p", text: "Raziskovalci ločijo dve vrsti napredka. Razlika med njima je cela zgodba o treningu možganov." },
          {
            t: "compare",
            good: { title: "Bližnji prenos: zanesljiv", items: ["Višji rezultat v vadeni igri", "Boljši rezultati pri zelo podobnih nalogah", "Viden v dneh ali tednih"] },
            bad: { title: "Daljni prenos: malo podatkov", items: ["Zapomniti si imena in sestanke", "Slediti niti dolgega pogovora", "Inteligenca in vsakdanje življenje na splošno"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "odraslih je 6 tednov vadilo na spletu (2010)" },
              { value: "2 832", label: "starejših oseb, spremljanih 10 let (ACTIVE)" },
              { value: "2016", label: "velik pregled podatkov o treningu možganov" },
            ],
          },
          {
            t: "table",
            head: ["Študija", "Kaj so delali", "Kaj se je pokazalo"],
            rows: [
              ["**Owen in sod., 2010** (Nature)", "11 430 odraslih je šest tednov na spletu vadilo spomin, sklepanje in pozornost", "Napredek pri vadenih nalogah; pri nevadenih testih, tudi podobnih, skoraj nikakršen"],
              ["**ACTIVE**, spremljanje 10 let (2014)", "2 832 oseb, starejših od 65 let, je opravilo trening spomina, sklepanja ali hitrosti obdelave", "Pridobitev pri sklepanju in hitrosti je trajala; v skupini za spomin je izginila. Vse skupine so navajale manj težav v vsakdanu (samoocena)"],
              ["**Simons in sod., 2016** (pregled)", "Psihologi so preverili študije, na katere se sklicujejo podjetja s treningom možganov", "Veliko podatkov o napredku pri vadenih nalogah, manj pri sorodnih, skoraj nič o vsakdanjih veščinah"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Leta 2016 je ameriški urad FTC z enim od podjetij, ki ponujajo trening možganov, sklenil poravnavo zaradi oglaševalskih obljub, ki jih je štel za nedokazane. Velike obljube o spominu, ocenah ali upočasnjevanju staranja so razlog za skepso.",
          },
        ],
      },
      {
        id: "pet-minut",
        h2: "Vaje za spomin: pet minut na dan",
        blocks: [
          { t: "p", text: "Poveži miselne igre s tem, kar podpirajo podatki. Preprost dnevni načrt:" },
          {
            t: "steps",
            items: [
              { title: "Ogrevanje z igro (2 min)", text: "Izberi tisto, ki te zabava: uganko, pare kart ali Schultejevo tabelo." },
              { title: "Prikliči nekaj resničnega (2 min)", text: "Brez zapiskov zapiši tri včerajšnje ugotovitve. To je samopreverjanje." },
              { title: "Načrtuj ponovitev (1 min)", text: "Zabeleži, kaj ponoviš čez nekaj dni: tako deluje razporejanje." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Ko te spomin skrbi",
            text: "Igre ne nadomestijo obiska pri zdravniku. Če te skrbijo spremembe spomina pri tebi ali bližnji osebi, se posvetuj z zdravnikom: za to obstajajo preverjena orodja. Previdno tudi z zdravili, vitamini in prehranskimi dopolnili »za spomin«: njihove obljube so daleč pred dokazi.",
          },
        ],
      },
      {
        id: "zakaj-igrati",
        h2: "Zakaj potem igrati?",
        blocks: [
          { t: "p", text: "Kratka dnevna igra je lahko sama po sebi dobra navada. Le izbrati jo je treba iz pravih razlogov." },
          {
            t: "ul",
            items: [
              "**Pet minut prave pozornosti.** Brez obvestil, ena naloga.",
              "**Viden napredek.** Postajati boljši v tem, kar vadiš, je prijetno in je pravi napredek v tej veščini.",
              "**Dnevni barometer.** Rezultati se spreminjajo z neprespanostjo, stresom in časom dneva, in to ti nekaj pove.",
              "**Veselje.** Uganka, ki te zabava, je boljša od neskončnega drsenja po omrežjih.",
            ],
          },
          {
            t: "p",
            text: "Brainura je aplikacija za vajo in zabavo: pravimo, da igre vadijo naloge, na katerih so zgrajene, in ne obljubljamo, da karkoli odkrivajo, zdravijo ali preprečujejo.",
          },
        ],
      },
    ],
    faq: [
      { q: "Ali miselne igre pomagajo izboljšati spomin?", a: "Zanesljivo izboljšajo rezultat v samih igrah in pri zelo podobnih nalogah. Podatkov, da izboljšajo vsakdanji spomin, skoraj ni." },
      { q: "Katere vaje za spomin in koncentracijo delujejo?", a: "Predvsem način, kako se učiš in priklicuješ: dobro spati, preverjati se namesto ponovno brati, ponavljati razporejeno, se gibati in biti družbeno dejaven. Za koncentracijo poleg tega pomaga odstraniti motnje. To je podprto veliko bolje kot same igre." },
      { q: "Kako vaditi spomin v vsakdanjem življenju?", a: "Poveži nekaj navad: reden spanec, vsakodnevni priklic naučenega brez pripomočkov, ponovitev po nekaj dneh in sprehod ali drugo aerobno gibanje. Učinek se sešteva skozi tedne." },
      { q: "Ali je mogoče vaditi kratkoročni spomin?", a: "Vaja določene naloge, na primer parov kart ali pomnjenja položajev predmetov, izboljša prav to nalogo. Da bi imel od tega korist tudi vsakdan, potrebuješ zavestne tehnike: poimenovati, kar vidiš, in si predstavljati prizor." },
      { q: "Koliko časa na dan nameniti miselnim igram?", a: "Nekaj minut je dovolj. Kratke redne vaje se lažje ohranjajo; dolge prinesejo več utrujenosti kot koristi." },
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
      { href: "/kognitivni-testi/test-spomina", title: "Test spomina na spletu", body: "Obseg kratkoročnega in delovnega spomina v dveh minutah." },
      { href: "/clanki/delovni-spomin", title: "Delovni spomin", body: "Kaj je delovni spomin in kaj mu res pomaga." },
      { href: "/miselne-igre/spomin-igra", title: "Spomin igra na spletu", body: "Pari kart, takoj za igranje." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Povprečna hitrost branja ─────────────────────────
  {
    key: "average-reading-speed",
    slug: "povprecna-hitrost-branja",
    name: "Povprečna hitrost branja",
    blurb: "Koliko besed na minuto prebere odrasel človek in od česa je to odvisno.",
    title: "Povprečna hitrost branja: koliko besed na minuto?",
    description:
      "Kakšna je povprečna hitrost branja odraslega v slovenščini? Kaj pravijo raziskave, koliko časa vzame 100 strani in koliko je vredno »1000 besed na minuto«.",
    h1: "Povprečna hitrost branja: kako hitro bere odrasel človek?",
    cluster: "povprečna hitrost branja · koliko besed na minuto · hitrost branja odraslih",
    lead:
      "Povprečna hitrost branja odraslega v slovenščini na glas je **180 besed na minuto**: tako hitro so brali ljudje od 18 do 35 let v mednarodni raziskavi IReST. Potiho večina bere hitreje. Tukaj izveš, od kod številke, koliko časa vzamejo vsakdanja besedila in kaj si misliti o »1000 besedah na minuto«.",
    takeaways: [
      "Za slovenščino obstaja lastna, natančno izmerjena norma: **180 besed/min** na glas, odrasli od 18 do 35 let (IReST, 2012).",
      "V angleščini je številka 228 na glas: ne zato, ker bi angleško govoreči brali hitreje, temveč ker so slovenske besede v povprečju **daljše** in ena sklanjana beseda pove več.",
      "Potiho bereš hitreje. Za angleščino velik pregled navaja za tiho branje **238** besed/min. Številk ni mogoče neposredno prenesti iz jezika v jezik.",
      "Branje precej hitreje od norme je preletavanje: hitrost plačaš z razumevanjem.",
      "Svojo številko izveš s [testom hitrosti branja](/kognitivni-testi/test-hitrosti-branja) v približno dveh minutah.",
    ],
    sections: [
      {
        id: "stevilke",
        h2: "Povprečna hitrost branja: koliko besed na minuto?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "180", label: "besed/min, slovenščina na glas" },
              { value: "228", label: "besed/min, angleščina na glas" },
              { value: "17", label: "jezikov, izmerjenih na enak način (IReST)" },
              { value: "238", label: "besed/min, angleščina potiho (pregled 2019)" },
            ],
          },
          {
            t: "p",
            text: "Številke izhajajo iz **raziskave IReST** (Trauzettel-Klosinski in Dietz, 2012): poljudna besedila enake težavnosti v 17 jezikih, ki so jih na glas brali materni govorci posameznega jezika. To je najčistejša primerjava bralnih norm med jeziki, slovenščina pa je med njimi.",
          },
          {
            t: "bars",
            title: "Branje na glas, odrasli od 18 do 35 let",
            unit: "besed/min",
            items: [
              { label: "Poljščina", value: 166 },
              { label: "Nemščina", value: 179 },
              { label: "Slovenščina", value: 180, highlight: true },
              { label: "Švedščina", value: 199 },
              { label: "Angleščina", value: 228 },
            ],
            note: "Vir: IReST (2012), Table 2. Razlike med jeziki izhajajo večinoma iz dolžine besed, ne iz »tempa« bralcev.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Zakaj »na glas«?",
            text: "Branje na glas je lažje in pošteneje meriti: slišiš, da je bila vsaka beseda res prebrana. Tiho branje je hitrejše. Za angleščino obstaja norma tihega branja **238 besed/min** (Brysbaertov pregled 2019, 190 študij); za slovenščino tako obsežnega pregleda ni.",
          },
        ],
      },
      {
        id: "100-strani",
        h2: "Koliko časa vzame 100 strani?",
        blocks: [
          {
            t: "p",
            text: "Besede na minuto so abstraktna številka. Pri vsakdanjih besedilih je videti takole. Stran običajne knjige ima v slovenščini približno 250 besed, gostota pa je zelo odvisna od izdaje.",
          },
          {
            t: "table",
            caption: "Čas branja pri dveh hitrostih",
            head: ["Besedilo", "Besed", "180 besed/min", "220 besed/min"],
            rows: [
              ["Ena stran", "≈ 250", "≈ 1 min 25 s", "≈ 1 min 10 s"],
              ["Časopisni članek", "≈ 600", "≈ 3 min 20 s", "≈ 2 min 45 s"],
              ["Dolga reportaža", "≈ 4 000", "≈ 22 min", "≈ 18 min"],
              ["**100 strani romana**", "≈ 25 000", "≈ 2 h 20 min", "≈ 1 h 55 min"],
              ["Kratek roman", "≈ 45 000", "≈ 4 h 10 min", "≈ 3 h 25 min"],
              ["Debel roman", "≈ 100 000", "≈ 9 h 15 min", "≈ 7 h 35 min"],
            ],
            note: "Preprost račun: besede ÷ besede na minuto. V resnici so vmes premori, ponovno branje in težka mesta.",
          },
          {
            t: "p",
            text: "S povprečnim tempom prebereš približno **40–55 strani običajne knjige na uro**, zato 100 strani vzame dobri dve uri. Zahteven esej lahko tempo zlahka razpolovi: to je normalno in ni znak počasnega branja.",
          },
        ],
      },
      {
        id: "namen",
        h2: "Hitrost branja je odvisna od tega, zakaj bereš",
        blocks: [
          { t: "p", text: "Ene same hitrosti branja ni. Ista oseba bere zelo različno glede na nalogo. Noben način ni napačen: so različna orodja." },
          {
            t: "table",
            head: ["Vrsta branja", "Hitrost", "Kaj prinese"],
            rows: [
              ["**Učenje**: branje, da si zapomniš", "Počasneje od običajnega", "Podrobnosti, povezave, trajen spomin"],
              ["**Navadno branje** z razumevanjem", "Tvoja običajna hitrost", "Polno razumevanje besedila"],
              ["**Preletavanje**: naslovi, prvi stavki, ključne besede", "Veliko hitreje", "Glavne poteze; podrobnosti se izgubijo"],
              ["**Iskanje**: eno dejstvo ali ime", "Najhitreje", "Odgovor in skoraj nič drugega"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Najprej se odloči: se učim, berem ali preletavam? Zavestna izbira je najlažji način, da porabiš manj časa, ne da bi ti ušlo bistvo.",
          },
        ],
      },
      {
        id: "dejavniki",
        h2: "Kaj branje pospeši ali upočasni",
        blocks: [
          {
            t: "ul",
            items: [
              "**Besedilo.** Znana tema, pogoste besede in kratki stavki se berejo hitro; strokovna besedila, dolgi stavki in nove besede upočasnijo vse.",
              "**Besedišče in vaja.** Kdor veliko bere, več besed prepozna takoj, tekoče branje pa je prav to takojšnje prepoznavanje.",
              "**Znanje o temi.** Več ko veš, manj novega je v besedilu in hitreje gre.",
              "**Pozornost.** Velik del »počasnega branja« je ponovno branje, ko misli odtavajo.",
              "**Jezik.** Slovenske besede so daljše od angleških: ob enaki veščini je »besed/min« v slovenščini manj.",
              "**Zaslon ali papir.** Pri hitrosti je razlika običajno majhna, razumevanje dolgih poljudnih besedil pa je pogosto nekoliko boljše na papirju, zlasti pod časovnim pritiskom.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Ilustracija dejavnikov, ki vplivajo na hitrost branja: težavnost besedila, besedišče, pozornost",
            caption: "Na tvojo hitrost branja vplivata predvsem besedilo in tvoje poznavanje teme, ne oči.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-словенски.",
          },
        ],
      },
      {
        id: "miti",
        h2: "Miti o hitrosti branja",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Običajen odrasel prebere vsaj 300 besed na minuto.", fact: "Tudi v angleščini, kjer so besede krajše, je najboljša ocena za tiho branje približno 238 besed/min. Na glas v slovenščini je 180." },
              { myth: "Z vajo lahko vsak prebere 1000 besed na minuto s polnim razumevanjem.", fact: "Raziskave branja najdejo kupčijo: daleč nad običajno hitrostjo razumevanje upade. Zelo visoke hitrosti so preletavanje." },
              { myth: "Izgovarjanje besed v mislih je slaba navada.", fact: "Notranji glas nasprotno pomaga razumevanju, zlasti pri težkih besedilih. Kdor ga zatre, običajno plača z razumevanjem." },
            ],
          },
          { t: "p", text: "Tehnike hitrega branja eno za drugo pregledamo v članku o [hitrem branju](/clanki/hitro-branje)." },
        ],
      },
      {
        id: "izmeri",
        h2: "Kako izmeriš svojo hitrost branja",
        blocks: [
          {
            t: "cta",
            href: "/kognitivni-testi/test-hitrosti-branja",
            title: "Hitra pot: naš test hitrosti branja",
            text: "Kratko slovensko besedilo, nevidna ura in tri vprašanja: hitrost se šteje le skupaj z razumevanjem.",
            button: "Na test",
          },
          { t: "h3", text: "Ali ročno, s katero koli knjigo" },
          {
            t: "steps",
            items: [
              { title: "Vzemi navadno prozo", text: "Stran iz romana ali eseja, ki ga ne poznaš. Ne učbenika ne poezije." },
              { title: "Preštej besede", text: "Preštej besede v treh celih vrsticah, vzemi povprečje in pomnoži s številom vrstic na strani." },
              { title: "Beri minuto", text: "Nastavi štoparico in beri v svojem običajnem tempu, kot da si želiš vsebino zapomniti." },
              { title: "Izračunaj", text: "Prebrane besede ÷ minute = tvoje besede na minuto." },
              { title: "Preveri", text: "Prebrano povzemi v dveh stavkih. Hitrost brez razumevanja ni hitrost branja." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Koliko besed na minuto prebere človek?", a: "Norme odraslih opisujejo povprečje, ne zahteve. Na glas odrasli od 18 do 35 let slovenska besedila berejo s povprečno 180 besedami na minuto, potiho hitreje. Dobra hitrost je tista, pri kateri razumeš in si zapomniš prebrano." },
      { q: "Koliko strani se prebere v eni uri?", a: "S povprečnim tempom približno 40–55 strani običajne knjige, odvisno od gostote strani in težavnosti besedila; 100 strani torej vzame dobri dve uri." },
      { q: "Kaj pa hitrost branja šolarjev?", a: "Šolska merjenja bralne tekočnosti veljajo za otroke, za branje na glas in za ocenjevanje v razredu. Rastejo od razreda do razreda in niso povezana z normami odraslih." },
      { q: "Ali je hitrost branja mogoče povečati?", a: "Več branja, širše besedišče in branje o znanih temah naredijo branje hitrejše in lažje. Tehnike, ki obljubljajo potrojiti hitrost, branje običajno spremenijo v preletavanje." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/kognitivni-testi/test-hitrosti-branja", title: "Test hitrosti branja", body: "Tvoje besede na minuto in preverjanje razumevanja." },
      { href: "/clanki/hitro-branje", title: "Hitro branje", body: "Kaj gibi oči povedo o hitrem branju." },
      { href: "/miselne-igre/zrcalna-pisava", title: "Zrcalna pisava", body: "Preberi zrcaljeno besedilo in odgovori na vprašanje." },
    ],
    published: "2026-12-04",
  },
];
