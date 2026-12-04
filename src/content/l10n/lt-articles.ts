// Lietuviški straipsniai (04.12.2026): greitasis skaitymas, kaip pagerinti atmintį.
// Branduoliai — docs/growth/seo/pages/learn/<key>.lt.md. Faktai ir šaltiniai kaip EN; IReST normos lietuvių kalbai nėra,
// todėl skaitymo greičio testo ir straipsnio apie vidutinį greitį nėra. Kreipinys „jūs“, be dalyvių apie naudotoją.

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

export const LT_ARTICLES: Article[] = [
  // ───────────────────────── Greitasis skaitymas ─────────────────────────
  {
    key: "speed-reading",
    slug: "greitasis-skaitymas",
    name: "Greitasis skaitymas",
    blurb: "Ar greitasis skaitymas veikia? Ką sako mokslas ir kaip iš tiesų skaityti greičiau.",
    title: "Greitasis skaitymas: metodai, pratimai ir kas veikia",
    description:
      "Ką pagal tyrimus gali greitojo skaitymo metodai ir kaip skaityti greičiau neprarandant supratimo. Su metodų ir pratimų apžvalga.",
    h1: "Greitasis skaitymas: kas iš tiesų veikia",
    cluster: "greitasis skaitymas · skaitymo greitis · kaip skaityti greičiau",
    lead:
      "Greitasis skaitymas duoda mažiau, nei žada: treniruojantis skaitymas šiek tiek pagreitėja, o kelis kartus greičiau – tik supratimo sąskaita. Čia trumpai, kodėl, kokius metodus patikrino tyrėjai ir kas iš tikrųjų padeda skaityti greičiau.",
    takeaways: [
      "Akys neslysta eilute, o **šokinėja ir sustoja**; skaitote sustojimų metu, kurie trunka maždaug ketvirtį sekundės.",
      "Ryškiai matote tik mažą langelį: apie **14–15 raidžių** į dešinę nuo taško, į kurį žiūrite (matuota anglų kalba). Joks pratimas jo pastebimai nepraplečia.",
      "Kai greitis gerokai viršija įprastą, **supratimas krinta**: tai pagrindinė didelės 2016 m. apžvalgos išvada.",
      "Iš tiesų padeda nepastebimi dalykai: daugiau skaityti, plėsti žodyną ir žinias, sąmoningai peržvelgti tekstą, pašalinti trukdžius.",
    ],
    sections: [
      {
        id: "kaip-skaitome",
        h2: "Kaip iš tikrųjų vyksta skaitymas",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "trunka įprastas žvilgsnio sustojimas: tada skaitote" },
              { value: "7–9", label: "raidės – tipiškas akies šuolis anglų kalboje" },
              { value: "14–15", label: "raidžių į dešinę akis mato ryškiai (anglų k.)" },
            ],
          },
          {
            t: "p",
            text: "Akys eilute juda greitais šuoliais, **sakadomis**, ir sustoja **fiksacijose**. Šuolio metu beveik nieko nematome; skaitome sustojimų metu. Patyręs skaitytojas per sekundę padaro kelias fiksacijas.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Akių judesių eilute schema: fiksacijos kaip taškai, sakados kaip rodyklės, vienas grįžimas atgal",
            caption: "Fiksacijos (taškai) ir sakados (rodyklės) teksto eilutėje. Kartais žvilgsnis grįžta: tai regresija.",
            brief: "Схема 16:9: строка литовского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-литовски: fiksacija, sakada, regresija.",
          },
          {
            t: "p",
            text: "Kiekvienos fiksacijos metu ryški tik maža sritis: matuojant anglų kalba, apie 14–15 raidžių į dešinę nuo taško ir kelios į kairę. Už jos žodžiai per daug neryškūs, kad juos atpažintume. Ši akies riba – pagrindinė priežastis, kodėl dideli kursų pažadai atsitrenkia į sieną.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Maždaug 10–15 % akių judesių skaitant eina **atgal**. Šios regresijos paprastai įvyksta, kai ko nors nesuprantate. Jos – supratimo darbo dalis, o ne blogas įprotis, kurį reikėtų išrauti.",
          },
        ],
      },
      {
        id: "metodai",
        h2: "Greitojo skaitymo metodai: ką sako mokslas",
        blocks: [
          {
            t: "p",
            text: "2016 m. grupė pirmaujančių skaitymo tyrėjų nuodugniai palygino kursų pažadus su tyrimais. Štai kaip pasirodė populiariausi metodai.",
          },
          {
            t: "table",
            head: ["Metodas", "Ką žada", "Ką rodo tyrimai"],
            rows: [
              ["**Skaitymas su pirštu ar žymekliu**", "Akys juda sklandžiai", "Padeda išlaikyti tempą ir dėmesį. Įrodymų, kad taip skaitote kelis kartus greičiau visiškai suprantant, nėra."],
              ["**Visa eilutė vienu žvilgsniu**", "Išnaudoti periferinį matymą ir aprėpti daugiau", "Ryškus langelis mažas. Žodžių už jo neatpažįstate: „matyti“ nereiškia skaityti."],
              ["**Išjungti vidinį balsą**", "Subvokalizacija stabdo", "Vidinis balsas supratimui veikiau padeda, ypač skaitant sunkius tekstus."],
              ["**Programėlės žodis po žodžio** (RSVP)", "Nėra nereikalingų akių judesių", "Atima galimybę grįžti, o sunkių tekstų supratimas krinta."],
              ["**Teksto peržvelgimas**", "Skaityti tik svarbų", "Teisėta strategija, jei žinote, kad greitį keičiate į detales."],
            ],
          },
          {
            t: "compare",
            good: { title: "Tiesa", items: ["Peržvelgti tekstą, kai svarbi tik esmė", "Žymeklis, laikantis dėmesį puslapyje", "Peržiūrėti antraštes prieš skaitant"] },
            bad: { title: "Netiesa", items: ["Tris kartus greičiau su tuo pačiu supratimu", "Pratimai „matyti“ visą puslapį iš karto", "Išjungti vidinį balsą"] },
          },
        ],
      },
      {
        id: "kas-padeda",
        h2: "Skaitymo greitis: kas iš tiesų padeda",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Skaitykite daugiau ir įvairiau", text: "Patyrę skaitytojai greiti pirmiausia todėl, kad žodžius atpažįsta akimirksniu. O taip yra todėl, kad juos jau daug kartų matė." },
              { title: "Plėskite žodyną", text: "Kiekvienas nežinomas žodis – mažas sustojimas. Mažiau sustojimų – sparčiau skaitote." },
              { title: "Kaupkite žinias apie temą", text: "Pažįstamas temas skaitote greičiau ir geriau suprantate: jose mažiau naujo apdoroti." },
              { title: "Pirmiausia apsidairykite", text: "Peržiūrėkite antraštes, pirmą pastraipą ir pabaigą. Žinant, kur tekstas veda, jis skaitosi lengviau." },
              { title: "Peržvelkite sąmoningai", text: "Daugeliui kasdienių tekstų peržvelgimas yra būtent tai, ko reikia. Svarbu sąžiningai žinoti, kad peržvelgiate." },
              { title: "Pašalinkite trukdžius", text: "Pakartotinis skaitymas, nes dėmesys nuklydo, kainuoja daugiau, nei duoda bet kuris akių metodas." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Palyginkite „prieš“ ir „po“ pagal greitį **ir** supratimą: paimkite panašaus sunkumo tekstą, pasimatuokite laiką, apskaičiuokite žodžius per minutę ir trumpai atpasakokite perskaitytą tekstą. Po mėnesio reguliaraus skaitymo pakartokite.",
          },
        ],
      },
      {
        id: "pratimai",
        h2: "Skaitymo pratimai: Šultės lentelės ir kitos treniruotės",
        blocks: [
          {
            t: "p",
            text: "Šultės lentelės ir panašūs internetiniai pratimai įeina į daugelį kursų. Tai smagus ir išmatuojamas dėmesio apšilimas, ir lentelėje iš tiesų greitėjate. Tačiau duomenys nerodo, kad taip pagerėtų skaitymas visiškai suprantant. Todėl treniruokitės dėl paties pratimo malonumo.",
          },
          {
            t: "cta",
            href: "/kognityviniai-testai/sultes-lentele",
            title: "Šultės lentelė internetu",
            text: "Raskite skaičius nuo 1 iki 25 iš eilės kuo greičiau. Lentelės nuo 3×3 iki 7×7.",
            button: "Žaisti",
          },
        ],
      },
      {
        id: "mitai",
        h2: "Ar greitojo skaitymo metodai veikia? Mitai ir faktai",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Su tinkamais metodais perskaitysite 1000 žodžių per minutę ir viską suprasite.", fact: "Kai greitis gerokai viršija įprastą, supratimas krinta. Esant labai dideliam greičiui, tai jau peržvelgimas." },
              { myth: "Grįžti eilute atgal – blogas įprotis.", fact: "Regresijos – įprasto skaitymo dalis: jos padeda ištaisyti nesusipratimus." },
              { myth: "Programėlės, rodančios žodžius vieną po kito, – trumpiausias kelias į geresnį skaitymą.", fact: "Jos atima galimybę grįžti, o sunkius tekstus suprantate prasčiau." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Kas yra greitasis skaitymas?", a: "Metodų rinkinys, žadantis gerokai pagreitinti skaitymą: žymeklis, visų eilučių skaitymas, subvokalizacijos išjungimas, žodžių rodymas vienas po kito. Kursai žada kelis kartus didesnį greitį už įprastą." },
      { q: "Ar greitojo skaitymo metodai veikia?", a: "Treniruojantis skaityti šiek tiek greičiau – taip. Kelis kartus greičiau su tuo pačiu supratimu – ne. Tyrimai rodo, kad esant labai dideliam greičiui žmonės tekstą peržvelgia." },
      { q: "Kaip skaityti greičiau?", a: "Daugiau skaityti, plėsti žodyną ir žinias, iš anksto pažiūrėti teksto sandarą, sąmoningai peržvelgti ten, kur svarbi tik esmė, ir pašalinti trukdžius. Akių metodai prideda nedaug." },
      { q: "Ar greitojo skaitymo pratimai turi prasmę?", a: "Akių pratimai ir Šultės lentelės pagreitina būtent šių pratimų atlikimą. Duomenų, kad jie pastebimai pagreitintų skaitymą visiškai suprantant, nėra." },
      { q: "Ar reikia išjungti vidinį balsą?", a: "Tyrimai rodo, kad vidinis balsas padeda supratimui, ypač skaitant sunkius tekstus. Kas jį slopina, paprastai sumoka supratimu." },
      { q: "Koks vidutinis skaitymo greitis?", a: "Didelė metaanalizė suaugusiesiems, skaitantiems angliškai tyliai, nurodo apie 238 žodžius per minutę. Lietuvių kalbai tokios standartizuotos normos nėra, o žodžių ilgis skirtingose kalbose skiriasi, todėl lyginkite tik savo rezultatus su tuo pačiu tekstų tipu." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognityviniai-testai/sultes-lentele", title: "Šultės lentelė", body: "Dėmesio ir regimosios paieškos pratimas internetu." },
      { href: "/loginiai-zaidimai/veidrodinis-skaitymas", title: "Veidrodinis skaitymas", body: "Perskaitykite atspindėtą tekstą ir atsakykite į klausimą." },
      { href: "/straipsniai/darbine-atmintis", title: "Darbinė atmintis", body: "Kodėl ilgą sakinį tenka perskaityti du kartus." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Kaip pagerinti atmintį ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "kaip-pagerinti-atminti",
    name: "Kaip pagerinti atmintį",
    blurb: "Ką patvirtina tyrimai, ar padeda loginiai žaidimai ir kurie įpročiai veikia geriausiai.",
    title: "Kaip pagerinti atmintį: kas veikia, o kas ne",
    description:
      "Kaip pagerinti atmintį pagal tyrimus: miegas, savikontrolė, išskaidytas kartojimas, judėjimas. Ir ar atminties lavinimas loginiais žaidimais padeda.",
    h1: "Kaip pagerinti atmintį: kas veikia, o kas ne",
    cluster: "kaip pagerinti atmintį · atminties lavinimas · atmintis ir koncentracija",
    lead:
      "Atminčiai labiausiai padeda miegas, savikontrolė vietoje pakartotinio skaitymo, išskaidytas kartojimas ir reguliarus judėjimas. Loginiai žaidimai pagerina jūsų rezultatą pačiame žaidime, o kasdienei atminčiai duoda nedaug.",
    takeaways: [
      "**Miegas** įtvirtina prisiminimus; miego trūkumas patikimai susilpnina dėmesį ir mokymąsi.",
      "**Savikontrolė** (prisiminti, o ne skaityti iš naujo) atminčiai padeda labiau nei pakartotinis skaitymas.",
      "**Išskaidytas kartojimas** per kelias dienas nugali mokymąsi visko iš karto.",
      "**Aerobinis judėjimas** vyresnio amžiaus žmonėms susijęs su geresne atmintimi.",
      "**Loginiai žaidimai** patikimai pagerina rezultatą žaidime, o kasdienei atminčiai duoda nedaug: trys dideli šaltiniai čia sutaria.",
    ],
    sections: [
      {
        id: "kas-veikia",
        h2: "Kaip pagerinti atmintį: kas įrodyta",
        blocks: [
          {
            t: "table",
            head: ["Įprotis", "Kodėl padeda", "Kaip pradėti"],
            rows: [
              ["**Miegas**", "Prisiminimų įtvirtinimas daugiausia vyksta miegant; mažai miego susilpnina dėmesį ir mokymąsi", "Eiti miegoti reguliariu laiku, ypač prieš dienas, kai mokotės"],
              ["**Savikontrolė**", "Informacijos prisiminimas atminčiai padeda labiau nei jos pakartotinis skaitymas", "Perskaičius užverti knygą ir užrašyti, ką prisimenate"],
              ["**Išskaidytas kartojimas**", "Kartojimas per kelias dienas veikia geriau nei mokymasis visko iš karto", "Pakartoti po dienos, po kelių dienų ir po savaitės"],
              ["**Judėjimas**", "Aerobinė veikla vyresniems žmonėms susijusi su geresne atmintimi ir didesniu hipokampu", "Žvalus pasivaikščiojimas beveik kiekvieną savaitės dieną"],
            ],
          },
          {
            t: "p",
            text: "Su ilgalaike smegenų sveikata siejami ir socialiniai ryšiai bei tikrai naujų įgūdžių, tokių kaip kalba ar muzikos instrumentas, mokymasis.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Ar atmintį galima pagerinti ar atkurti?",
            text: "Užmiršimo priežastys paprastai kasdienės: miego trūkumas, stresas, keli darbai vienu metu, informacija, kuri buvo tik peržvelgta, o ne išmokta. Ko niekada tinkamai neįsimenate, to ir neprisimenate. Jei pastebite, kad atmintis ryškiai prastėja, pasitarkite su gydytoju.",
          },
        ],
      },
      {
        id: "zaidimai",
        h2: "Atminties lavinimas žaidimais: ar tikrai padeda?",
        blocks: [
          { t: "p", text: "Tyrėjai skiria dvi pažangos rūšis. Skirtumas tarp jų – visa smegenų treniravimo istorija." },
          {
            t: "compare",
            good: { title: "Artimasis perkėlimas: patikimas", items: ["Aukštesnis rezultatas treniruojamame žaidime", "Geresni rezultatai labai panašiose užduotyse", "Matomas per kelias dienas ar savaites"] },
            bad: { title: "Tolimasis perkėlimas: mažai duomenų", items: ["Įsiminti vardus ir susitikimus", "Sekti ilgo pokalbio giją", "Intelektas ir kasdienis gyvenimas apskritai"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "suaugusiųjų 6 savaites treniravosi internetu (2010)" },
              { value: "2 832", label: "vyresni žmonės, stebėti 10 metų (ACTIVE)" },
              { value: "2016", label: "didelė smegenų treniravimo duomenų apžvalga" },
            ],
          },
          {
            t: "table",
            head: ["Tyrimas", "Ką darė", "Kas paaiškėjo"],
            rows: [
              ["**Owen ir kt., 2010** (Nature)", "11 430 suaugusiųjų šešias savaites internetu treniravo atmintį, mąstymą ir dėmesį", "Pažanga treniruotose užduotyse; netreniruotuose testuose, net panašiuose, beveik jokios"],
              ["**ACTIVE**, 10 metų stebėjimas (2014)", "2 832 vyresni nei 65 metų žmonės atliko atminties, mąstymo ar apdorojimo greičio treniruotę", "Mąstymo ir greičio laimėjimas išliko; atminties grupėje išnyko. Visos grupės nurodė mažiau sunkumų kasdienybėje (savęs vertinimas)"],
              ["**Simons ir kt., 2016** (apžvalga)", "Psichologai patikrino tyrimus, kuriais remiasi smegenų treniravimo įmonės", "Daug duomenų apie pažangą treniruotose užduotyse, mažiau – giminingose, beveik nieko – apie kasdienius įgūdžius"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016 m. JAV Federalinė prekybos komisija (FTC) su viena smegenų treniravimą siūlančia įmone sudarė taikos sutartį dėl reklaminių pažadų, kuriuos laikė neįrodytais. Dideli pažadai apie atmintį, pažymius ar senėjimo lėtinimą – priežastis skeptiškai.",
          },
        ],
      },
      {
        id: "penkios-minutes",
        h2: "Atminties pratimai: penkios minutės per dieną",
        blocks: [
          { t: "p", text: "Sujunkite loginius žaidimus su tuo, ką palaiko duomenys. Paprastas dienos planas:" },
          {
            t: "steps",
            items: [
              { title: "Apšilimas su žaidimu (2 min)", text: "Pasirinkite tą, kuris linksmina: galvosūkį, kortelių poras ar Šultės lentelę." },
              { title: "Prisiminkite ką nors tikra (2 min)", text: "Be užrašų užrašykite tris vakarykštes įžvalgas. Tai savikontrolė." },
              { title: "Suplanuokite kartojimą (1 min)", text: "Pasižymėkite, ką pakartosite po kelių dienų: taip veikia išskaidymas." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kai atmintis kelia nerimą",
            text: "Žaidimai nepakeičia vizito pas gydytoją. Jei nerimaujate dėl savo ar artimo žmogaus atminties pokyčių, pasitarkite su gydytoju: tam yra patikrintos priemonės. Atsargiai ir su vaistais, vitaminais bei maisto papildais „atminčiai“: jų pažadai toli lenkia įrodymus.",
          },
        ],
      },
      {
        id: "kodel-zaisti",
        h2: "Tai kam tada žaisti?",
        blocks: [
          { t: "p", text: "Trumpas kasdienis žaidimas pats savaime gali būti geras įprotis. Tik rinktis jį reikia dėl tinkamų priežasčių." },
          {
            t: "ul",
            items: [
              "**Penkios minutės tikro dėmesio.** Be pranešimų, viena užduotis.",
              "**Matoma pažanga.** Gerėti tuo, ką treniruojate, malonu, ir tai tikra pažanga šiame įgūdyje.",
              "**Dienos barometras.** Rezultatai keičiasi nuo neišsimiegojimo, streso ir paros laiko, ir tai kai ką pasako.",
              "**Malonumas.** Linksminantis galvosūkis geriau nei begalinis naršymas socialiniuose tinkluose.",
            ],
          },
          {
            t: "p",
            text: "Brainura – programėlė pratyboms ir pramogai: sakome, kad žaidimai treniruoja užduotis, kuriomis jie paremti, ir nežadame, kad jie ką nors nustato, gydo ar nuo ko nors apsaugo.",
          },
        ],
      },
    ],
    faq: [
      { q: "Ar loginiai žaidimai padeda pagerinti atmintį?", a: "Jie patikimai pagerina rezultatą pačiuose žaidimuose ir labai panašiose užduotyse. Duomenų, kad jie pagerintų kasdienę atmintį, beveik nėra." },
      { q: "Kaip pagerinti atmintį ir koncentraciją?", a: "Pirmiausia per tai, kaip mokotės ir prisimenate: gerai miegoti, tikrinti save vietoje pakartotinio skaitymo, kartoti išskaidytai, judėti ir palaikyti socialinius ryšius. Koncentracijai be to padeda pašalinti trukdžius. Tai paremta daug geriau nei vien žaidimai." },
      { q: "Kaip lavinti atmintį kasdieniame gyvenime?", a: "Sujunkite kelis įpročius: reguliarų miegą, kasdienį išmokto prisiminimą be pagalbinių priemonių, pakartojimą po kelių dienų ir pasivaikščiojimą ar kitą aerobinį judėjimą. Poveikis sumuojasi per savaites." },
      { q: "Ar galima treniruoti trumpalaikę atmintį?", a: "Konkrečios užduoties, pavyzdžiui, kortelių porų ar daiktų vietų įsiminimo, treniravimas pagerina būtent tą užduotį. Kad naudos turėtų ir kasdienybė, reikia sąmoningų metodų: įvardyti, ką matote, ir įsivaizduoti sceną." },
      { q: "Kiek laiko per dieną skirti loginiams žaidimams?", a: "Pakanka kelių minučių. Trumpas reguliarias pratybas lengviau išlaikyti; ilgos atneša daugiau nuovargio nei naudos." },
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
      { href: "/kognityviniai-testai/atminties-testas", title: "Atminties testas internetu", body: "Trumpalaikės ir darbinės atminties apimtis per dvi minutes." },
      { href: "/straipsniai/darbine-atmintis", title: "Darbinė atmintis", body: "Kas yra darbinė atmintis ir kas jai iš tiesų padeda." },
      { href: "/loginiai-zaidimai/atminties-zaidimas", title: "Atminties žaidimas internetu", body: "Kortelių poros, žaisti galima iškart." },
    ],
    published: "2026-12-04",
  },
];
