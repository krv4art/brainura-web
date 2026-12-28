// Тесты на isiZulu (zu.brainura.app, 27.12.2026). Ядра — docs/growth/seo/pages/tests/<key>.zu.md (репо приложения).
// Факты и источники как в EN. Обращение на «wena» (ед. ч.); кавычки “…”; 50% слитно; десятичная точка, разряды запятой (11,430).
// Теста скорости чтения нет: нормы IReST для зулу нет (Trauzettel-Klosinski & Dietz 2012).

import type { TestPageContent } from "./index";

const U = "2026-12-27";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const ZU_TESTS: TestPageContent[] = [
  // ───────────────────────── Ukuhlolwa kwenkumbulo ─────────────────────────
  {
    key: "memory-test",
    slug: "ukuhlolwa-kwenkumbulo",
    name: "Ukuhlolwa kwenkumbulo",
    blurb: "Phinda izinombolo ziqonde, zihlehle noma ulandele izikwele. Thola umthamo wenkumbulo yakho.",
    title: "Ukuhlolwa kwenkumbulo: hlola inkumbulo yakho mahhala",
    description:
      "Ukuhlolwa kwenkumbulo kwamahhala (memory test): khumbula izinombolo noma izikwele zegridi ubone umthamo wenkumbulo yakho yesikhashana. Umphumela ngokushesha.",
    h1: "Ukuhlolwa kwenkumbulo ku-inthanethi",
    lead:
      "Zingaki izinombolo ongazigcina ekhanda? Lokhu kuhlolwa kwenkumbulo kukubonisa uchungechunge, wena uyaluphinda, bese olulandelayo luba lude. Khetha izinombolo ngokulandelana, izinombolo ngokuhlehla (inkumbulo yokusebenza) noma izikwele zegridi.",
    sections: [
      {
        id: "kukala-ini",
        h2: "Ukuhlolwa kwenkumbulo kukala ini?",
        blocks: [
          {
            t: "p",
            text: "Kukala **umthamo wenkumbulo**: uchungechunge olude kunazo zonke ongaluphinda ngaphandle kwephutha ngemva nje kokulubona. Le misebenzi ingeminye emidala kakhulu kusayensi yengqondo: ukuphinda izinombolo kuyingxenye yezivivinyo eziningi zengqondo, kanti igridi isekelwe embonweni wovivinyo lwamabhulokhi lukaCorsi.",
          },
          {
            t: "table",
            head: ["Uhlobo", "Lukala ini", "Okuvamile kubantu abadala"],
            rows: [
              ["**Izinombolo**", "Inkumbulo yesikhashana: ukugcina izinombolo nokuziphinda", "cishe izinombolo ezingu-6–8"],
              ["**Izinombolo ngokuhlehla**", "Inkumbulo yokusebenza: ukugcina nokuphendula", "cishe izinombolo ezingu-4–6"],
              ["**Izikwele zegridi**", "Inkumbulo yezindawo nokulandelana kwazo", "cishe izikwele ezingu-5–7"],
            ],
          },
        ],
      },
      {
        id: "kusebenza-kanjani",
        h2: "Kusebenza kanjani",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Khetha uhlobo", text: "Izinombolo, izinombolo ngokuhlehla noma igridi, bese uthepha u-“Qala”." },
              { title: "Bukela", text: "Izinombolo zivela ngayinye ngayinye; kugridi izikwele zikhanya zilandelana." },
              { title: "Phinda", text: "Thayipha izinombolo (ngokuhlehla uma ukhethe lolo hlobo) noma uthephe izikwele ngokulandelana okufanayo." },
              { title: "Kuba kude", text: "Impendulo ngayinye elungile yengeza into eyodwa. Wenze iphutha? Uthola omunye umzamo ngobude obufanayo." },
              { title: "Umthamo wakho", text: "Amaphutha amabili alandelanayo aqeda ukuhlolwa. Umphumela uwuchungechunge olude kunazo zonke oluphinde ngaphandle kwephutha." },
            ],
          },
        ],
      },
      {
        id: "umphumela",
        h2: "Umphumela wakho usho ukuthini",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "isilinganiso esidumile sikaMiller sezinombolo ngokulandelana" },
              { value: "3–5", label: "amaqoqo ngesikhathi esisodwa ngokocwaningo olusha" },
              { value: "5–6", label: "amabhulokhi ovivinyweni lukaCorsi kubantu abadala abaphilile" },
            ],
          },
          {
            t: "p",
            text: "Amashumi eminyaka kwakuthenjwa u-“isikhombisa, kuhlanganise noma kususwe okubili” kaGeorge Miller, futhi abantu abadala abaningi baphinda ngempela izinombolo ezingu-6–8. Ucwaningo lwakamuva lubonise ukuthi umkhawulo wangempela useduze **namaqoqo angu-3–5**: sifika kwayisikhombisa ngoba siphindaphinda izinombolo ekhanda futhi sizihlanganise. Yingakho inombolo yocingo efana no-“082 555 1234” siyikhumbula ngezingcezu ezintathu.",
          },
          {
            t: "p",
            text: "Ngokuhlehla umthamo uvame ukuba mncane ngento eyodwa kuya kwezintathu: ukuphendula uchungechunge kudla indawo. Umthamo wezikwele zegridi nawo uba mncane kancane kunowezinombolo.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Ku-inthanethi imiphumela iyashintshashintsha kunaselabhorethri: iziphazamiso, ubukhulu besikrini nendlela othepha ngayo kunomthelela. Phinda ukuhlolwa izikhathi ezimbalwa. Okuwusizo kakhulu yindlela wena oshintsha ngayo, isibonelo ekuseni noma ngemva kokulala kahle.",
          },
        ],
      },
      {
        id: "inkumbulo-yesikhashana",
        h2: "Inkumbulo yesikhashana: indlela yokukhumbula uchungechunge olude",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Hlanganisa", text: "Yenza izinombolo zibe ngambili noma ngantathu ngenkathi zivela. Izinombolo eziyisithupha ziba amanani amathathu, njengasenombolweni yocingo." },
              { title: "Phinda ekhanda", text: "Ukuphinda ngesigqi buthule kugcina uchungechunge lusha uze uphendule." },
              { title: "Bona izimo kugridi", text: "Landela indlela edwetshwa yizikwele esikhundleni sokukhumbula isikwele ngasinye: umugqa, u-zigzag, ikhona." },
              { title: "Ngokuhlehla: phendula ngokushesha", text: "Beka inombolo entsha ngayinye phambi kwalezo osunazo: ekupheleni uchungechunge oluhlehlayo selulungile." },
            ],
          },
          {
            t: "p",
            text: "Umehluko phakathi kwenkumbulo yesikhashana [nenkumbulo yokusebenza](/izindatshana/inkumbulo-yokusebenza) siwuchaza endatshaneni ehlukile.",
          },
        ],
      },
      {
        id: "ukuqeqesha",
        h2: "Ungawukhulisa umthamo wenkumbulo?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "izinombolo: umthamo womfundi oyedwa ngemva kwamahora angaphezu kwangu-200 okuzijwayeza" },
              { value: "≈ 6", label: "izinhlamvu: umthamo wakhe wezinhlamvu awushintshanga" },
            ],
          },
          {
            t: "p",
            text: "Ocwaningweni oludumile umfundi wayeguqula amaqoqo ezinombolo abe yizikhathi zokugijima azaziyo. Umthamo wakhe wezinombolo wakhula kakhulu, kodwa owezinhlamvu wahlala unjalo. Ucwaningo ngokuqeqesha ubuchopho lubonisa into efanayo: ukuthuthuka kungokwangempela, **kodwa kuvela ikakhulu kulokho okuzijwayezile**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Kukhona uvivinyo olubonisa inkumbulo efana nekhamera.",
                fact: "Ubufakazi obuqinile benkumbulo enjalo yangempela kubantu abadala cishe abukho. Abantu abanenkumbulo emangalisayo cishe njalo basebenzisa amasu abawazijwayezile.",
              },
            ],
          },
          {
            t: "p",
            text: "Ukuze uhlole ukunaka, zama [ithebula le-Schulte](/izivivinyo/ithebula-le-schulte); ukuthi uzimelana kahle kangakanani iziphazamiso kuboniswa [uvivinyo lwe-Stroop](/izivivinyo/uvivinyo-lwe-stroop). Okusiza ngempela ufunda ngakho endatshaneni [yokuthuthukisa inkumbulo](/izindatshana/ukuthuthukisa-inkumbulo).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Uyini umphumela omuhle wokuhlolwa kwenkumbulo?",
        a: "Abantu abadala abaningi baphinda izinombolo ezingu-6–8 ngokulandelana nezingu-4–6 ngokuhlehla. Kugridi kuvame izikwele ezingu-5–7. Ubuthongo, ingcindezi nokunaka kunomthelela: phinda izikhathi ezimbalwa ubheke okuvamile kuwe, hhayi umzamo owodwa.",
      },
      {
        q: "Uyini umehluko phakathi kwenkumbulo yesikhashana nenkumbulo yokusebenza?",
        a: "Inkumbulo yesikhashana igcina ulwazi imizuzwana embalwa, njengenombolo yocingo osanda kuyizwa. Inkumbulo yokusebenza ikuvumela nokuthi wenze okuthile ngalolo lwazi: uluphendule, uluhlanganise, ubale. Izinombolo ngokulandelana ziyinkumbulo yesikhashana, ngokuhlehla ziyinkumbulo yokusebenza.",
      },
      {
        q: "Ingabe lolu uvivinyo lwe-dementia?",
        a: "Cha. Lokhu kuwumsebenzi omfushane wokuzijabulisa nokuzijwayeza, akulona uvivinyo lwezokwelapha, futhi umphumela ophansi ngosuku olulodwa awusho lutho. Uma ukhathazekile ngoshintsho enkumbulweni yakho noma yomuntu oseduze nawe, khuluma nodokotela: unamathuluzi okuhlola avunyiwe.",
      },
      {
        q: "Umthamo wenkumbulo ungakhula?",
        a: "Yebo, ngokuzijwayeza nangesu elithile, kodwa ikakhulu kulokho okuzijwayezayo. Ocwaningweni oludumile umfundi wakhulisa umthamo wezinombolo kusuka cishe ku-7 kuya ku-80 ngamahora angaphezu kwangu-200, kanti umthamo wakhe wezinhlamvu wahlala cishe ku-6.",
      },
      {
        q: "Kungani izinombolo zilula kunegridi?",
        a: "Izinombolo kulula ukuziphinda ekhanda. Izindawo kugridi kunzima ukuzichaza ngamagama, ngakho zidinga kakhulu inkumbulo yezindawo. Abantu abaningi benza kangcono kakhulu kolunye uhlobo kunolunye.",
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
      title: "Qeqesha inkumbulo yakho imizuzu embalwa ngosuku",
      body: "I-Brainura inemidlalo yenkumbulo efana no-“Amakhadi Afanayo” no-“Ibhodi Lenkumbulo” ekhula nawe, neminye emifushane engu-22 yokunaka, isivinini nokucabanga. Azikho izikhangiso.",
    },
    updated: U,
  },

  // ───────────────────────── Isivinini sokusabela ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "isivinini-sokusabela",
    name: "Isivinini sokusabela",
    blurb: "Thepha lapho ibhokisi liba luhlaza. Imizamo emihlanu, isilinganiso sakho ngama-millisecond.",
    title: "Isivinini sokusabela: reaction time test yamahhala",
    description:
      "Hlola isivinini sakho sokusabela mahhala (reaction time test): cindezela lapho ibhokisi liba luhlaza. Bona isikhathi sakho nge-ms nokuthi yini evamile.",
    h1: "Isivinini sokusabela: zihlole ku-inthanethi",
    lead:
      "Linda ibhokisi libe luhlaza, bese ucindezela ngokushesha ngangokunokwenzeka (noma uthephe isikrini, noma ucindezele ibha yesikhala). Ngemva kwemizamo emihlanu lolu vivinyo, olwaziwa nge-reaction time test, lukubonisa isilinganiso sesivinini sakho sokusabela ngama-millisecond. Mahhala, akudingeki ubhalise.",
    sections: [
      {
        id: "kusebenza-kanjani",
        h2: "Isivinini sokusabela sikalwa kanjani lapha",
        blocks: [
          { t: "p", text: "Lolu uvivinyo **lokusabela okulula**: isignali eyodwa, impendulo eyodwa." },
          {
            t: "steps",
            items: [
              { title: "Qala", text: "Cindezela ibhokisi: liba bomvu." },
              { title: "Linda", text: "Phakathi kwemizuzwana engu-1.5 no-4.5: awukwazi ukuqagela umzuzwana oqondile." },
              { title: "Cindezela kuluhlaza", text: "Isikhathi siqala lapho ibhokisi liba luhlaza, sime lapho ucindezela noma uthepha." },
              { title: "Kahlanu", text: "Ubona isikhathi ngasinye, umzamo oshesha kakhulu nophuza kakhulu, nesilinganiso." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Bheka **isilinganiso**, hhayi umzamo owodwa: ukucindezela okukodwa okunenhlanhla akusho lutho, kodwa imizamo emihlanu iyalinganisa. Isilinganiso sakho esihle kakhulu silondolozwa kulesi siphequluli.",
          },
        ],
      },
      {
        id: "okuvamile",
        h2: "Isikhathi sokusabela somuntu: yini evamile?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "ekukhanyeni, elabhorethri" },
              { value: "≈ 160 ms", label: "emsindweni, elabhorethri" },
              { value: "250–350 ms", label: "okuvamile ezivivinyweni zesiphequluli" },
            ],
          },
          {
            t: "p",
            text: "Isikhathi sokusabela sabantu sesikalwe iminyaka engaphezu kwengu-150. Ukubuyekezwa kocwaningo lwaselabhorethri kunikeza abafundi basenyuvesi cishe u-190 ms ekukhanyeni no-160 ms emsindweni, kukalwa ngamathuluzi acishe angengezi ukulibaziseka.",
          },
          {
            t: "p",
            text: "Uvivinyo lwe-inthanethi luhlala lubonisa isikhathi eside. Isikrini esingu-60 Hz sidweba isithombe esisha njalo ngo-16.7 ms, isiphequluli sidinga isikhashana ukubonisa okuluhlaza, kanti igundane, ikhibhodi futhi ikakhulu isikrini sokuthinta kwengeza ukulibaziseka kwakho. Umuntu oyedwa angathola umehluko ongu-30–60 ms phakathi kwamadivayisi amabili.",
          },
          {
            t: "table",
            head: ["Isilinganiso kulolu vivinyo", "Ngokuvamile sisho ukuthini"],
            rows: [
              ["Ngaphansi kuka-200 ms", "Ushesha kakhulu, noma unamathuluzi asheshayo (igundane elinentambo, isikrini esivuselelwa ngokushesha)"],
              ["200–250 ms", "Ukusabela okusheshayo"],
              ["250–350 ms", "Okuvamile ezivivinyweni zesiphequluli"],
              ["Ngaphezu kuka-350 ms", "Kuphuzile kunokuvamile: imbangela ivame ukuba yifoni, ukukhathala noma isiphazamiso"],
            ],
            note: "Kuwumhlahlandlela, hhayi umthetho. Lolu vivinyo aluthathi indawo yokuhlolwa ngudokotela: umphumela awusho lutho ngempilo yakho.",
          },
        ],
      },
      {
        id: "ukukhanya-umsindo",
        h2: "Ukukhanya noma umsindo: sisabela ngokushesha kukuphi?",
        blocks: [
          {
            t: "p",
            text: "Sisabela ngokushesha emsindweni kunasekukhanyeni: elabhorethri cishe u-160 ms uma kuqhathaniswa no-190 ms. Ngakho uvivinyo olusebenzisa umsindo luhlala lunikeza izinombolo ezingcono kunalolo lokubona, futhi imiphumela yezivivinyo ezahlukene ayinakuqhathaniswa ngqo.",
          },
          {
            t: "p",
            text: "Lapha isignali iyabonwa: ibhokisi lishintsha umbala. Yingakho isikrini, ibanga obuka ukulo nokukhanya kwasekamelweni nakho kunomthelela.",
          },
        ],
      },
      {
        id: "okunomthelela",
        h2: "Yini ethinta isivinini sakho sokusabela?",
        blocks: [
          {
            t: "table",
            head: ["Isizathu", "Umthelela"],
            rows: [
              ["**Ubuthongo**", "Ukungalali ngokwanele kwenza ukusabela kuphuze futhi kungalingani, kudale nezikhala ekunakeni."],
              ["**Ubudala**", "Ukuhlaziywa kwezinkulungwane zabantu abadala eBrithani kubonise ukuthi ukusabela okulula kuyaphuza kancane kancane ngeminyaka, futhi umehluko phakathi kwabantu uyakhula."],
              ["**Ukunaka**", "Imicabango ezulazulayo, ifoni edlidlizayo noma uchungechunge olude kudla ama-millisecond."],
              ["**Ukufudumala**", "Imizamo yokuqala ivame ukuphuza kunezinye."],
              ["**Idivayisi**", "Isivinini sokuvuselelwa kwesikrini, ukulibaziseka kokufaka nomthwalo wesiphequluli."],
            ],
          },
        ],
      },
      {
        id: "okulula-nokukhetha",
        h2: "Ukusabela okulula nokusabela ngokukhetha",
        blocks: [
          {
            t: "table",
            head: ["Umsebenzi", "Okwenziwa ubuchopho", "Isibonelo"],
            rows: [
              ["**Okulula**", "Ukubona isignali nokunikeza impendulo eyodwa", "Lolu vivinyo"],
              ["**Ngokukhetha**", "Ukukhetha impendulo eyodwa kweziningi: isikhathi sesinqumo sikhula nenani lezinketho (umthetho kaHick, 1952)", "Inkinobho ehlukile yombala ngamunye"],
              ["**Ngokuphazanyiswa**", "Ngaphezu kwalokho, ukumisa impendulo ezenzakalelayo engalungile", "[Uvivinyo lwe-Stroop](/izivivinyo/uvivinyo-lwe-stroop)"],
            ],
          },
        ],
      },
      {
        id: "umphumela-othembekile",
        h2: "Uwuthola kanjani umphumela othembekile",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lungela", text: "Umunwe wakho ube senkinobheni yegundane, esikrinini noma kubha yesikhala." },
              { title: "Yehlisa umthwalo wekhompyutha", text: "Vala amathebhu asindayo, ucishe nokonga ibhethri kwe-laptop." },
              { title: "Fudumala", text: "Yenza uchungechunge olulodwa lokuzijwayeza, bese ubala amabili noma amathathu alandelayo." },
              { title: "Qhathanisa ngobulungiswa", text: "Neyakho imiphumela yangaphambili kuphela, kudivayisi efanayo." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Pho uma ushayela imoto?",
            text: "Uma kubalwa ibanga lokuma kwemoto, kuvame ukusetshenziswa isikhathi sokusabela esicishe sibe umzuzwana owodwa. Lokho akuphikisani no-250 ms walolu vivinyo: emgwaqeni kufanele uqale ubone ingozi obungayilindele, uyiqonde, unqume ukubopha, bese uhambisa unyawo. Lapha ulinde isignali oyaziyo, umunwe usulungile.",
          },
        ],
      },
      {
        id: "ukuqeqesha",
        h2: "Ungawuqeqesha umzimba usabele ngokushesha?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Umuntu oqeqesha ukusabela emdlalweni uyashesha kukho konke.",
                fact: "Ushesha emsebenzini owuzijwayezayo. Ubufakazi bokuthi lokho kudlulela emakhonweni ahluke ngokuphelele empilweni yansuku zonke buyindlala.",
              },
            ],
          },
          {
            t: "p",
            text: "Isisekelo esithembekile sokusabela okusheshayo wubuthongo, ukuzivocavoca njalo neziphazamiso ezimbalwa. Uma uthanda le nselelo, i-Brainura inomdlalo “Ukusabela” neminye emifushane engu-23 yenkumbulo, ukunaka, isivinini nokucabanga; ubunzima buzivumelanisa nawe.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Isiphi isikhathi sokusabela esihle?",
        a: "Ovivinyweni lwesiphequluli olufana nalolu, isilinganiso esingaphansi kuka-250 ms sithathwa njengesisheshayo, kanti abantu abaningi baphakathi kuka-250 no-350 ms. Idivayisi yakho yengeza ukulibaziseka, ngakho inombolo iwusizo kakhulu ekuqhathaniseni imiphumela yakho siqu esikrinini esifanayo.",
      },
      {
        q: "Uthini umphumela ovamile womuntu?",
        a: "Ocwaningweni lwaselabhorethri olusebenzisa amathuluzi akhethekile, ukusabela okulula ekukhanyeni kwabantu abasha abadala kucishe kube ngu-190–250 ms, kanti emsindweni kuvame ukushesha kancane. Ezipheqululini inani liphezulu ngenxa yokulibaziseka kwesikrini nokokufaka.",
      },
      {
        q: "Abashayeli be-Formula 1 basabela ngokushesha kangakanani?",
        a: "Izikhathi zabo ezibanini zokuqala zivame ukubikwa cishe ku-200 ms noma ngaphansi, kodwa zikalwa ngamathuluzi akhethekile kubantu abaqeqeshiwe. Ukuqhathanisa umphumela wakho wesiphequluli, onokulibaziseka kwefoni noma kwegundane, nowabo akulona iqiniso.",
      },
      {
        q: "Kungani ngiphuza efonini?",
        a: "Isikrini sokuthinta sengeza ukulibaziseka phakathi kokushintsha kombala nokubhaliswa kokuthepha kwakho. Izikhathi eziphansi kakhulu uzithola ekhompyutheni enegundane elinentambo nesikrini esivuselelwa ngokushesha.",
      },
      {
        q: "Kwenzekani uma ngicindezela kusenesikhathi?",
        a: "Umzamo awubalwa futhi uyaphindwa. Isikhathi sokulinda sikhethwa ngokungahleliwe (imizuzwana engu-1.5–4.5), ngakho ukuqagela akusizi.",
      },
      {
        q: "Kungani ukusabela okungaphansi kwemizuzwana engu-0.1 kuthathwa njengokusuka kungakabi yisikhathi kwezokusubatha?",
        a: "Ngokwemithetho yezokusubatha, ukusabela esibhamwini sokuqala okungaphansi kuka-0.100 s kuyicala lokusuka kungakabi yisikhathi: kucatshangwa ukuthi umuntu akakwazi ukusabela emsindweni ngokushesha kangako, ngakho umgijimi usuke ngaphambi komsindo.",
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
      title: "Zijwayeze ukusabela nsuku zonke",
      body: "I-Brainura inomdlalo “Ukusabela” neminye emifushane engu-23 yenkumbulo, ukunaka nokucabanga. Imizuzu emihlanu ngosuku, azikho izikhangiso.",
    },
    updated: U,
  },

  // ───────────────────────── Uvivinyo lwe-Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "uvivinyo-lwe-stroop",
    name: "Uvivinyo lwe-Stroop",
    blurb: "Khetha umbala wezinhlamvu, hhayi igama. Kala umphumela wakho we-Stroop.",
    title: "Uvivinyo lwe-Stroop: Stroop test ngesiZulu",
    description:
      "Yenza uvivinyo lwe-Stroop (Stroop test) mahhala: khetha umbala wezinhlamvu, hhayi igama. Bona umphumela wakho nge-ms nokuthi kungani ukufunda kuphazamisa.",
    h1: "Uvivinyo lwe-Stroop ku-inthanethi",
    lead:
      "Igama lombala libhalwe ngezinhlamvu ezinombala. Cindezela **umbala wezinhlamvu**, hhayi lokho okufundayo. Kuzwakala kulula, kuze kube yilapho igama nombala kungqubuzana.",
    sections: [
      {
        id: "kusebenza-kanjani",
        h2: "Uvivinyo lwe-Stroop: lusebenza kanjani",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "amagama, ngalinye ngalinye" },
              { value: "4", label: "imibala: bomvu, luhlaza, bhulu, phuzi" },
              { value: "½", label: "yamagama ihambisana nombala wayo" },
            ],
          },
          {
            t: "p",
            text: "Engxenyeni yamagama incazelo nombala kuyafana (**kuyahambisana**), kwenye ingxenye cha (**akuhambisani**). Cindezela inkinobho enombala wezinhlamvu, noma u-1, 2, 3 noma 4 kukhibhodi.",
          },
          {
            t: "table",
            caption: "Umphumela wakho",
            head: ["Inani", "Incazelo"],
            rows: [
              ["Kuyahambisana", "Isilinganiso sesikhathi samagama ahambisana nombala"],
              ["Akuhambisani", "Isilinganiso sesikhathi samagama angahambisani nombala"],
              ["**Umphumela we-Stroop**", "Umehluko: inani lokuphazamiseka"],
              ["Ukunemba", "Iphesenti lezimpendulo ezilungile; yizo kuphela ezibalwa esikhathini"],
            ],
          },
        ],
      },
      {
        id: "isibonelo",
        h2: "Uwufunda kanjani umphumela: isibonelo",
        blocks: [
          {
            t: "table",
            caption: "Isibonelo (izinombolo eziqanjiwe)",
            head: ["Inani", "Inombolo", "Incazelo"],
            rows: [
              ["Kuyahambisana", "640 ms", "Kuyashesha: igama nombala kusho into eyodwa"],
              ["Akuhambisani", "780 ms", "Kuyaphuza: igama liyaphazamisa"],
              ["**Umphumela we-Stroop**", "140 ms", "780 − 640: inani lokuphazamiseka"],
              ["Ukunemba", "96%", "Cishe awekho amaphutha: izikhathi zingaqhathaniswa"],
            ],
            note: "Isibonelo sokuchaza kuphela. Amanani akho ancike kudivayisi, esikhathini sosuku nasekukhathaleni: qhathanisa imizamo yakho kuphela.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Lolu vivinyo alukali ubuhlakani futhi aluxilongi lutho. Lubonisa kuphela ukuthi ukufunda okuzenzakalelayo kukuphazamisa kangakanani kulo msebenzi.",
          },
        ],
      },
      {
        id: "umphumela-we-stroop",
        h2: "Kungani kunzima: umphumela we-Stroop",
        blocks: [
          {
            t: "p",
            text: "Umuntu ofunda kahle ufunda ngokuzenzakalela: awukwazi ukubuka igama olaziyo ungalifundi. Ukusho umbala kona kudinga umqondo. Uma lezi zindlela ezimbili ziholela ezimpendulweni ezahlukene, igama olifundile lingqubuzana nombala okufanele uwukhethe, futhi ukuxazulula lokho kudla isikhathi. Yilokhu okuzwayo uma igama elithi “BOMVU” libhalwe ngezinhlamvu ezibhulu.",
          },
          {
            t: "table",
            head: ["Incazelo", "Umbono"],
            rows: [
              ["**Isivinini sokucubungula**", "Amagama acutshungulwa ngokushesha kunemibala, afike kuqala"],
              ["**Ukuzenzakalela**", "Ukufunda kudinga ukunaka okuncane kunokusho umbala, kwenzeka ngokwakho"],
              ["**Amamodeli anamuhla**", "Ahlanganisa yomibili imibono: indlela ejwayelwe kakhulu iyaphazamisa kuze kube ukunaka kuyayimisa"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Ucwaningo lokuqala luka-1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "amagama ekhadini ngalinye ocwaningweni lukaStroop" },
              { value: "≈ 74%", label: "isikhathi esengeziwe uma kungqubuzana, uma kuqhathaniswa nezikwele ezinombala" },
              { value: "≈ 400", label: "izifundo ngalo mphumela ekubuyekezweni kuka-1991" },
            ],
          },
          {
            t: "p",
            text: "UJohn Ridley Stroop waqhathanisa ukuthi abantu basho ngokushesha kangakanani umbala wezinhlamvu zamagama angqubuzana nawo, nombala wezikwele nje. Ukufunda amagama ngokuzwakalayo kona cishe akuthintwanga umbala wezinhlamvu. Lokhu **kungalingani** kuwumongo walo mphumela: inqubo ezenzakalelayo iphazamisa elawulwa ngumqondo, hhayi ngokuphambene.",
          },
        ],
      },
      {
        id: "lusetshenziselwani",
        h2: "Lusetshenziselwani?",
        blocks: [
          {
            t: "p",
            text: "Lo msebenzi ukhipha obala ikhono lokumisa umkhuba onamandla, futhi usube yindlela evamile yokukala **ukuzibamba (inhibition)**, elinye lamakhono amakhulu okulawula ingqondo kanye nenkumbulo yokusebenza nokuguquguquka kokucabanga. Izinhlobo zawo zisetshenziswa ocwaningweni ngalokhu:",
          },
          { t: "ul", items: ["ukunaka", "ukuguga", "ukukhathala", "ukukhuluma izilimi ezimbili"] },
          {
            t: "callout",
            kind: "warning",
            text: "Ochwepheshe basebenzisa izinhlobo ezimisiwe zalolu vivinyo njengengxenye yokuhlola okubanzi. Uvivinyo lwe-inthanethi aluhloli lutho, kodwa luyindlela ebambekayo yokuzwa ukuthi ukunaka kwakho kusebenza kanjani.",
          },
        ],
      },
      {
        id: "izinhlobo",
        h2: "Ezinye izinhlobo zomsebenzi we-Stroop",
        blocks: [
          {
            t: "table",
            head: ["Uhlobo", "Umsebenzi"],
            rows: [
              ["**Olwemizwa**", "Ukusho umbala wamagama athinta imizwa; ukulibaziseka kubonisa ukuthi yini ebamba ukunaka"],
              ["**Olwezinombolo**", "Ukukhetha inombolo ebhalwe kakhulu, ngenkathi inani elikhulu libhalwe kancane"],
              ["**Olwezindawo**", "Ukusabela lapho umcibisholo ukhomba khona, noma egameni elithi “KWESOKUNXELE” elisendaweni engafanele"],
              ["**Olubuyela emuva**", "Ukufunda igama ungawunaki umbala: kulula kakhulu, ukungalingani okufanayo nokovivinyo lokuqala"],
            ],
          },
        ],
      },
      {
        id: "ukwenza-kangcono",
        h2: "Uwenza kanjani umphumela wakho ube ngcono",
        blocks: [
          {
            t: "p",
            text: "Ngokuzijwayeza umehluko phakathi kwamagama ahambisanayo nangahambisani uvame ukuncipha. Amaqhinga amabili asiza abantu abaningi:",
          },
          {
            t: "ul",
            items: [
              "**Yenza amehlo akho athambe**, ubone ibala lombala hhayi igama.",
              "**Yisho umbala ekhanda** ngaphambi kokuba igama lithole ithuba lokungena.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Isivinini nokunemba kuyaphikisana, ngakho naka kokubili. Umphumela omncane onamaphutha amaningi akuwona omuhle kakhulu.",
          },
          {
            t: "p",
            text: "Zama [nethebula le-Schulte](/izivivinyo/ithebula-le-schulte) lokusesha ngamehlo noma uhlole [isivinini sokusabela](/izivivinyo/isivinini-sokusabela). Ku-Brainura u-“Isivivinyo Stroop” ungomunye wemidlalo emifushane engu-24, enamaleveli azivumelanisa nawe.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Uyini umphumela we-Stroop?",
        a: "Ukulibaziseka okuvela lapho incazelo yegama ingqubuzana nombala elibhalwe ngawo. Ukusho umbala wegama elithi “BOMVU” elibhalwe ngezinhlamvu ezibhulu kuthatha isikhathi eside futhi kudala amaphutha amaningi kunegama elihambisana nombala walo.",
      },
      {
        q: "Luyini uvivinyo lwe-Stroop?",
        a: "Umsebenzi lapho ukhetha umbala wezinhlamvu zamagama emibala ngokushesha, ungayinaki incazelo yawo. Lukala ikakhulu ikhono lokumisa impendulo ezenzakalelayo (ukufunda) ukuze wenze okuceliwe (ukusho umbala): ukuzibamba, elinye lamakhono okulawula ingqondo.",
      },
      {
        q: "Uyini umphumela omuhle?",
        a: "Cishe wonke umuntu uyaphuza emagameni angahambisani, ngakho umehluko uvamile. Umehluko omncane onokunemba okuphezulu usho ukuthi ukwazi kahle ukumelana nokuphazamiseka. Imiphumela iyashintshashintsha: qhathanisa imizamo embalwa kudivayisi efanayo.",
      },
      {
        q: "Kungani kusetshenziswa u-“bhulu” hhayi u-“luhlaza okwesibhakabhaka”?",
        a: "NgesiZulu igama elithi “luhlaza” lisho umbala wotshani nowesibhakabhaka. Lolu vivinyo ludinga amagama amafushane ahlukene, ngakho u-“luhlaza” lapha usho owotshani kuphela, kanti owesibhakabhaka ubizwa ngo-“bhulu”, njengasenkulumweni yansuku zonke. Njengoba u-bomvu no-bhulu beqala ngohlamvu olufanayo, ikhibhodi isebenzisa u-1 kuya ku-4.",
      },
      {
        q: "Ngingalwenza lolu vivinyo uma ngingaboni kahle imibala?",
        a: "Ungazama, kodwa uma kunzima ukuhlukanisa eminye yale mibala emine, umphumela ukala ukubona kwakho imibala, hhayi umphumela we-Stroop. Amagama emibala abhaliwe ezinkinobheni.",
      },
      {
        q: "Ingabe lolu uvivinyo lwezokwelapha?",
        a: "Cha. Ochwepheshe basebenzisa izinhlobo ezimisiwe njengengxenye yokuhlola okubanzi. Lolu lwe-inthanethi olokuzijabulisa nokuzijwayeza, futhi umphumela awusho lutho ngempilo yakho.",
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
      title: "Dlala i-Stroop Test nsuku zonke",
      body: "Umdlalo “Isivivinyo Stroop” ku-Brainura uba nzima ngesivinini sakho, kanti eminye emifushane engu-23 yenkumbulo, ukunaka nokucabanga ikulindile. Azikho izikhangiso.",
    },
    updated: U,
  },

  // ───────────────────────── Ithebula le-Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "ithebula-le-schulte",
    name: "Ithebula le-Schulte",
    blurb: "Thola izinombolo 1–25 ngokulandelana. Umsebenzi odumile wokunaka nokusesha ngamehlo.",
    title: "Ithebula le-Schulte: Schulte table yamahhala",
    description:
      "Ithebula le-Schulte (Schulte table) ku-inthanethi: thola izinombolo ngokulandelana emathebulini angu-3×3–7×7 ukale isikhathi. Imithetho nohlelo lwesonto.",
    h1: "Ithebula le-Schulte ku-inthanethi",
    lead:
      "Thola izinombolo 1–25 ngokulandelana, ngokushesha ngangokunokwenzeka: khetha igridi, thepha u-“Qala”, bese uthepha izinombolo ngayinye ngayinye. Amaphutha ayabalwa, kodwa awamisi isikhathi.",
    sections: [
      {
        id: "liyini",
        h2: "Liyini ithebula le-Schulte?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "ithebula elidumile, izinombolo 1–25" },
              { value: "3×3 – 7×7", label: "osayizi abakuleli khasi" },
              { value: "≈ 5 min", label: "ngosuku kwanele" },
            ],
          },
          {
            t: "p",
            text: "Isikwele esinezinombolo ezisakazwe ngokungahleliwe: umsebenzi wakho ukuzithola kusukela kwencane kuya kwenkulu. Leli thebula laqanjwa ngodokotela wezengqondo waseJalimane uWalter Schulte, futhi ekuqaleni lalisetshenziselwa ukubheka ukunaka: umuntu uqala ngokushesha kangakanani, uyawugcina yini umfutho nokuthi ukhathala nini.",
          },
          {
            t: "p",
            text: "Namuhla lisetshenziselwa kakhulu ukuzijwayeza: ezifundweni zokufunda ngokushesha kuthiwa lifundisa amehlo ukubona okuningi ngesikhathi esisodwa, kanti abantu abaningi balisebenzisa nje njengokufudumeza okufushane ngaphambi komsebenzi noma kokufunda.",
          },
        ],
      },
      {
        id: "isinyathelo-ngesinyathelo",
        h2: "Ithebula le-Schulte isinyathelo ngesinyathelo",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Khetha igridi", text: "Ekuqaleni u-3×3 noma u-4×4 wanele; odumile ngu-5×5." },
              { title: "Thepha u-“Qala”", text: "Izinombolo ziyavela, isikhathi siqale." },
              { title: "Thepha ngokulandelana", text: "Qala ngo-1, bese kuba ngu-2, 3 njalo njalo kuze kube seyokugcina. Lezo osuzitholile ziyafiphala." },
              { title: "Bona umphumela", text: "Enombolweni yokugcina isikhathi siyama, ubone isikhathi sakho namaphutha." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Amehlo maphakathi",
            text: "Kumagridi anohlangothi olunenani elihlukaniseka ngokubili (4×4, 6×6) ichashazi elincane elibomvu likhomba maphakathi; kwamanye yisikwele esiphakathi. Gcina amehlo lapho, uthole inombolo elandelayo ngokubona kwasemaceleni esikhundleni sokuhlola isikwele ngasinye.",
          },
        ],
      },
      {
        id: "uhlelo-lwesonto",
        h2: "Uhlelo olulula lwesonto",
        blocks: [
          {
            t: "table",
            head: ["Usuku", "Okwenzayo", "Kungani"],
            rows: [
              ["1–2", "Amagridi amabili kuya kwamathathu angu-4×4 ungajahile", "Thola isigqi: maphakathi, buka, landela"],
              ["3–4", "Amagridi amathathu angu-5×5", "Ifomethi edumile, irekhodi lakho lokuqala"],
              ["5", "Eyodwa engu-5×5 neyodwa engu-6×6", "Bona ukuthi ukuthuthuka akuyona inhlanhla"],
              ["6–7", "Amagridi amathathu kuya kwamahlanu angu-5×5 noma nini", "Qhathanisa ekuseni nakusihlwa"],
            ],
            note: "Kuyisibonelo, hhayi umthetho: ukwenza njalo kubaluleke kunenani lamagridi.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Amaphutha avamile",
            text: "Ukujaha isikhathi ulahlekelwe ukunemba, ukugxilisa amehlo kuyo yonke inombolo esikhundleni sokusebenzisa ukubona kwasemaceleni, nokuqhubeka lapho ukukhathala sekwehlisa umphumela.",
          },
        ],
      },
      {
        id: "ukubona-kwasemaceleni",
        h2: "Ukubona kwasemaceleni: ushesha kanjani",
        blocks: [
          {
            t: "ul",
            items: [
              "**Khulula amehlo.** Ukweqa usuka esikweleni uya kwesinye kuyaphuza; ukubuka maphakathi ngokuthambile kukusiza ubone izinombolo ezisemaceleni.",
              "**Qala ubuke lonke ithebula.** Hambisa amehlo ezikweleni zonke ngaphambi kokufuna u-1: ezinye izindawo ziyazikhumbuleka ngokwazo.",
              "**Gcina isivinini esilinganayo.** Ukujaha kudala amaphutha nokufuna izinombolo osuzithephile. Ukunemba kuqala, isivinini siza ngokwaso.",
              "**Khulisa igridi uma sekulula.** Uma u-5×5 ehamba kahle, zama u-6×6 no-7×7.",
              "**Yima usathuthuka.** Amagridi amathathu kuya kwamahlanu anele; uma isikhathi siqala ukuba side futhi, sekuyisikhathi sokuphumula.",
            ],
          },
          {
            t: "p",
            text: "Uma uzijwayezela ukufunda ngokushesha, funda nokuthi ucwaningo luthini [ngokufunda ngokushesha](/izindatshana/ukufunda-ngokushesha): ukubona kwasemaceleni kunemikhawulo ukuzijwayeza okungayisusi.",
          },
        ],
      },
      {
        id: "bomvu-mnyama",
        h2: "Ithebula likaGorbov elibomvu nelimnyama nezinye izinhlobo",
        blocks: [
          {
            t: "table",
            head: ["Uhlobo", "Lusebenza kanjani", "Lwengeza ini"],
            rows: [
              ["**Izinhlamvu**", "I-alfabhethi esikhundleni sezinombolo", "Ukulandelana okusha okufanele ukuseshe"],
              ["**Ngokuhlehla**", "Kusukela ku-25 kuya ku-1", "Lwephula umkhuba wokubala uye phambili"],
              ["**Elibomvu nelimnyama** (Gorbov-Schulte)", "Izinombolo ngemibala emibili: ezimnyama ziyakhuphuka, ezibomvu ziyehla, ngokushintshana", "Ukushintsha ukunaka phakathi kwemisebenzi emibili"],
            ],
          },
          {
            t: "p",
            text: "Leli likaGorbov lithathwa njengelinzima kakhulu kunethebula le-Schulte elivamile: ulandela ukubala okubili ngesikhathi esisodwa, okuwukuzijwayeza kokunaka okuguquguqukayo. Lezi zinhlobo ziba nomqondo lapho olidumile selilula.",
          },
        ],
      },
      {
        id: "izinzuzo",
        h2: "Lokho okukunikezayo nalokho okungakunikezi",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Kuyakunikeza",
              items: ["Ukuthola izinombolo ethebuleni ngokushesha njalo", "Ukufudumeza okufushane kokunaka", "Indlela yokubona ukuthi ubuthongo nokukhathala kukuthinta kanjani"],
            },
            bad: {
              title: "Akukunikezi (ngokwedatha ekhona)",
              items: ["Ukufunda ngokushesha kakhulu ngokuqonda okufanayo", "Ukunaka okungcono empilweni yansuku zonke, ngaphandle kwethebula"],
            },
          },
          {
            t: "p",
            text: "Ukubuyekezwa kocwaningo ngokufunda kubonisa ukuthi ukuzivocavoca kwamehlo akukwenzi ufunde ngokushesha kakhulu ngaphandle kokulahlekelwa ukuqonda. Olunye ucwaningo ngokuqeqesha ubuchopho luthole ukuthi ukuthuthuka kuhlala ikakhulu emsebenzini ozijwayezwayo. Ngakho bheka ithebula le-Schulte njengokuzijwayeza kokunaka, hhayi njengendlela enqamulelayo yokufunda ngokushesha.",
          },
          {
            t: "cta",
            href: "/izivivinyo/uvivinyo-lwe-stroop",
            title: "Olunye uvivinyo lokunaka",
            text: "I-Stroop: khetha umbala wezinhlamvu, hhayi igama, uzwe ukuthi ukufunda okuzenzakalelayo kuphazamisa kanjani.",
            button: "Yenza uvivinyo",
          },
          {
            t: "p",
            text: "Isivinini uqobo usikala lapha: [isivinini sokusabela](/izivivinyo/isivinini-sokusabela).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Liyini ithebula le-Schulte?",
        a: "Igridi eyisikwele (evamile ingu-5×5) enezinombolo 1–25 ezisakazwe ngokungahleliwe. Kufanele uzithole ngokulandelana ngokushesha. Lisetshenziselwa ukuzijwayeza ukunaka, ukusesha ngamehlo nokubona kwasemaceleni.",
      },
      {
        q: "Lizijwayeza ini leli thebula?",
        a: "Ikakhulu ukusesha ngamehlo nokunaka okuqhubekayo: ufunda ukubona inombolo efanele phakathi kwezinye ngokushesha. Kuvame ukuthiwa landisa insimu yokubona, kodwa idatha eqinisekisayo ayikho. Kuyiqiniso kakhulu ukukhuluma ngokuzijwayeza kulo msebenzi uqobo.",
      },
      {
        q: "Isiphi isikhathi esihle segridi engu-5×5?",
        a: "Akukho sikhathi esivunyelwene ngaso sezinhlobo ze-inthanethi: kuya ngedivayisi, ubukhulu begridi nendlela othepha ngayo. Emizuliswaneni yokuqala umphumela uvame ukuthuthuka ngokushesha, ngakho bheka irekhodi lakho esikhundleni selabanye.",
      },
      {
        q: "Kufanele ngizijwayeze kangakanani ngosuku?",
        a: "Amagridi ambalwa, cishe imizuzu engu-5 ngosuku, anele. Izikhathi ezimfushane zansuku zonke zingcono kunesisodwa eside, futhi uma ukhathala isikhathi siyayeka ukuthuthuka.",
      },
      {
        q: "Ithebula le-Schulte liyasiza ekufundeni ngokushesha?",
        a: "Lisetshenziswa ezifundweni zokufunda ngokushesha ukuze amehlo abone okuningi. Ochwepheshe bokufunda bayangabaza: leli thebula lodwa alikwenzi ufunde ngokushesha ngokuqonda okufanayo.",
      },
      {
        q: "Kufanele ngihambise amehlo noma ngiwagcine maphakathi?",
        a: "Iseluleko esidumile sithi gcina amehlo eduze nephakathi uthole izinombolo ngokubona kwasemaceleni. Qala ngokusesha ngokukhululeka, bese uzama ukubuka maphakathi uma usushesha.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Amathebula e-Schulte nsuku zonke, ephaketheni lakho",
      body: "Umdlalo “Ithebula Schulte” ku-Brainura ukhula nawe ileveli ngeleveli, kanye neminye emifushane engu-23 yenkumbulo, ukunaka nokucabanga. Azikho izikhangiso.",
    },
    updated: U,
  },
];
