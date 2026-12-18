// Íslenskar prófasíður (is.brainura.app, 17.12.2026, ákvörðun eiganda: sama sett og da, textar fyrst, merkingarfræði seinna).
// Ekkert lestrarhraðapróf: IReST-viðmið fyrir íslensku er ekki til (Trauzettel-Klosinski & Dietz 2012) og við búum það ekki til sjálf.
// Leitartíðni KP vantar enn (safnað á tölvu eiganda síðar) — slóðir og lykilorð eftir algengustu orðum málsins; staða — STATUS_is.md (repo appsins).
// Staðreyndir og heimildir eins og í EN. Ávarp „þú“ (eins og í appinu), gæsalappir „…“, 50% án bils, þúsundir með punkti, kommu í tugabrotum.

import type { TestPageContent } from "./index";

const U = "2026-12-17";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const IS_TESTS: TestPageContent[] = [
  // ───────────────────────── Minnispróf ─────────────────────────
  {
    key: "memory-test",
    slug: "minnisprof",
    name: "Minnispróf",
    blurb: "Endurtaktu tölustafi áfram, afturábak eða röð af reitum. Finndu minnisspönnina þína.",
    title: "Minnispróf á netinu: prófaðu skammtímaminnið",
    description:
      "Ókeypis minnispróf á netinu: mundu tölustafi áfram, afturábak eða reiti í töflu og sjáðu hversu stórt skammtímaminnið þitt er. Niðurstaða strax.",
    h1: "Minnispróf á netinu",
    lead:
      "Hversu marga tölustafi geturðu haldið í höfðinu? Þetta minnispróf sýnir röð, þú endurtekur hana og sú næsta verður lengri. Veldu tölur áfram, tölur afturábak (próf á vinnsluminni) eða röð af reitum í töflu.",
    sections: [
      {
        id: "hvad-maelir",
        h2: "Hvað minnispróf mælir",
        blocks: [
          {
            t: "p",
            text: "Minnispróf eins og þetta mælir **minnisspönnina** þína: lengstu röð sem þú getur endurtekið villulaust strax eftir að hafa séð hana. Spannarverkefni eru meðal þeirra elstu í sálfræðinni: að endurtaka tölustafi er hluti af mörgum stöðluðum hugrænum prófum og taflan fylgir hugmyndinni á bak við kubbapróf Corsi.",
          },
          {
            t: "table",
            head: ["Tegund prófs", "Hvað hún prófar", "Algeng spönn hjá fullorðnum"],
            rows: [
              ["**Tölur**", "Skammtímaminnið: halda í tölustafi og endurtaka þá", "um 6 til 8 tölustafir"],
              ["**Tölur afturábak**", "Vinnsluminnið: halda í og snúa við", "um 4 til 6 tölustafir"],
              ["**Reitir í röð**", "Sjónrænt minni fyrir staði og röð þeirra", "um 5 til 7 reitir"],
            ],
          },
        ],
      },
      {
        id: "svona-gengur",
        h2: "Svona gengur prófið fyrir sig",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Veldu tegund", text: "Tölur, tölur afturábak eða tafla, og pikkaðu svo á „Byrja“." },
              { title: "Horfðu", text: "Tölustafirnir birtast einn í einu; í töflunni lýsast reitirnir upp hver á eftir öðrum." },
              { title: "Endurtaktu", text: "Skrifaðu tölustafina (afturábak í öfugu útgáfunni) eða pikkaðu á reitina í sömu röð." },
              { title: "Lengra", text: "Hvert rétt svar bætir einu atriði við. Villa? Þú færð aðra tilraun með sömu lengd." },
              { title: "Spönnin þín", text: "Tvær villur í röð ljúka prófinu. Niðurstaðan er lengsta röðin sem þú endurtókst villulaust." },
            ],
          },
        ],
      },
      {
        id: "nidurstada",
        h2: "Hvað niðurstaðan þýðir",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klassískt mat Millers fyrir tölur áfram" },
              { value: "3–5", label: "einingar í einu samkvæmt nýrri rannsóknum" },
              { value: "5–6", label: "kubbar í prófi Corsi hjá heilbrigðum fullorðnum" },
            ],
          },
          {
            t: "p",
            text: "Í áratugi var „sjö plús mínus tveir“ George Millers mælikvarðinn og flestir fullorðnir endurtaka í raun 6 til 8 tölustafi áfram. Nýrri rannsóknir sýndu að hin eiginlegu mörk liggja nær **3 til 5 einingum**: við náum upp í sjö af því að við endurtökum tölustafina í huganum og hópum þá saman. Íslenskt símanúmer eins og „555 1234“ munum við einmitt í tveimur bitum.",
          },
          {
            t: "p",
            text: "Spönnin afturábak er yfirleitt einu til þremur atriðum styttri: að snúa röðinni við kostar rými. Sjónræna spönnin í töflunni er aðeins minni en fyrir tölur.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Á netinu sveiflast niðurstöðurnar meira en á rannsóknarstofu: truflanir, skjástærð og hvernig þú slærð inn hafa áhrif. Taktu prófið gjarnan nokkrum sinnum: gagnlegust er þín eigin þróun, til dæmis hvort betur gengur á morgnana eða eftir góðan nætursvefn.",
          },
        ],
      },
      {
        id: "skammtimaminni",
        h2: "Skammtímaminni: svona manstu langar raðir",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Hópaðu saman", text: "Slepptu tölustöfunum saman í pör eða þrennur meðan þeir birtast. Sex tölustafir verða að þremur tveggja stafa tölum, eins og í símanúmeri." },
              { title: "Endurtaktu í huganum", text: "Taktföst endurtekning í höfðinu heldur röðinni ferskri þar til þú svarar." },
              { title: "Sjáðu form í töflunni", text: "Fylgdu leiðinni sem reitirnir teikna í stað einstakra reita: línu, sikksakk, horni." },
              { title: "Afturábak: snúðu strax við", text: "Settu hvern nýjan tölustaf fremst í röðina sem þú hefur: í lokin er öfuga röðin tilbúin." },
            ],
          },
          {
            t: "p",
            text: "Muninn á skammtímaminni og [vinnsluminni](/greinar/vinnsluminni) útskýrum við í sérstakri grein.",
          },
        ],
      },
      {
        id: "thjalfa",
        h2: "Er hægt að þjálfa minnisspönnina?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "tölustafir: spönn nemanda eftir yfir 200 tíma þjálfun" },
              { value: "≈ 6", label: "bókstafir: spönn hans fyrir bókstafi hélst óbreytt" },
            ],
          },
          {
            t: "p",
            text: "Í frægri rannsókn breytti nemandi hópum af tölustöfum í hlaupatíma sem hann þekkti vel. Spönnin fyrir tölur rauk upp, en fyrir bókstafi hélst hún óbreytt. Sama mynd sést í rannsóknum á heilaþjálfun: framfarirnar eru raunverulegar, **en gilda einkum um það sem þú æfðir**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Til er próf fyrir ljósmyndaminni.",
                fact: "Sannfærandi gögn um raunverulegt ljósmyndaminni hjá fullorðnum vantar nær alveg. Fólk með einstakt minni notar nær alltaf þjálfaða tækni.",
              },
            ],
          },
          {
            t: "p",
            text: "Fyrir athyglina geturðu prófað [Schulte-töfluna](/prof/schulte-tafla); hversu vel þú stenst truflanir sýnir [Stroop-prófið](/prof/stroop-prof). Hvað raunverulega hjálpar minninu geturðu lesið í greininni um [hvernig á að bæta minnið](/greinar/baeta-minnid).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvað er góð niðurstaða í minnisprófi?",
        a: "Flestir fullorðnir endurtaka 6 til 8 tölustafi áfram og 4 til 6 afturábak. Í töflunni yfirleitt 5 til 7 reiti. Svefn, streita og athygli hafa áhrif á niðurstöðuna: taktu prófið nokkrum sinnum og horfðu á venjulega getu þína, ekki á eina tilraun.",
      },
      {
        q: "Hver er munurinn á skammtímaminni og vinnsluminni?",
        a: "Skammtímaminnið heldur upplýsingum í nokkrar sekúndur, eins og símanúmeri sem þú varst að heyra. Vinnsluminnið gerir þér líka kleift að vinna með þær: snúa við, tengja saman, reikna. Tölur áfram eru skammtímaminni, afturábak eru vinnsluminni.",
      },
      {
        q: "Er þetta próf fyrir heilabilun?",
        a: "Nei. Þetta er stutt æfing til gamans og þjálfunar, ekki læknisfræðilegt próf, og lakari niðurstaða einn daginn segir nánast ekkert. Ef þú hefur áhyggjur af breytingum á minni hjá þér eða einhverjum nákomnum skaltu ræða við lækni: til eru viðurkennd matstæki.",
      },
      {
        q: "Er til próf fyrir ljósmyndaminni?",
        a: "Í raun ekki: sannanir fyrir raunverulegu ljósmyndaminni hjá fullorðnum vantar nær alveg. Mjög lifandi myndminni (eidetískt minni) hefur verið lýst hjá fáeinum börnum, en það finnst varla hjá fullorðnum. Fólk með einstakt minni styðst við þjálfaða tækni, ekki „myndavél í höfðinu“.",
      },
      {
        q: "Er hægt að auka minnisspönnina?",
        a: "Með þjálfun og aðferð já, en einkum fyrir efnið sem þú æfðir. Í frægri rannsókn jók nemandi á yfir 200 tímum spönn sína fyrir tölur úr um 7 í 80 með því að hópa þær í kunnuglega hlaupatíma, en minnið fyrir bókstafi hélst í venjulegum 6.",
      },
      {
        q: "Hvers vegna eru tölur auðveldari en taflan?",
        a: "Tölustafi er auðvelt að endurtaka í huganum. Punkta í töflu er erfitt að koma orðum að og þeir reyna meira á sjónrænt rúmminni. Margir eru greinilega betri í öðru en hinu.",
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
      title: "Þjálfaðu minnið í nokkrar mínútur á dag",
      body: "Í Brainura eru minnisleikir eins og „Paraspil“ og „Minnisgrind“ sem vaxa með þér, auk 21 annars stutts leiks fyrir einbeitingu, hraða og rökhugsun. Engar auglýsingar.",
    },
    updated: U,
  },

  // ───────────────────────── Viðbragðspróf ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "vidbragdsprof",
    name: "Viðbragðspróf",
    blurb: "Pikkaðu þegar reiturinn verður grænn. Fimm tilraunir, meðaltalið þitt í millisekúndum.",
    title: "Viðbragðspróf á netinu: mældu viðbragðstímann í ms",
    description:
      "Ókeypis viðbragðspróf á netinu: smelltu þegar reiturinn verður grænn og mældu viðbragðstímann í ms. Hvað er eðlilegur viðbragðstími og hvað hefur áhrif á hann.",
    h1: "Viðbragðspróf á netinu",
    lead:
      "Bíddu þar til reiturinn verður grænn og smelltu svo eins hratt og þú getur (eða pikkaðu á skjáinn eða ýttu á bilslána). Eftir fimm tilraunir sýnir þetta viðbragðspróf meðalviðbragðstímann þinn í millisekúndum. Ókeypis og án skráningar.",
    sections: [
      {
        id: "svona-virkar",
        h2: "Viðbragðspróf: svona virkar það",
        blocks: [
          { t: "p", text: "Þetta er próf á **einföldu viðbragði**: eitt merki, eitt svar." },
          {
            t: "steps",
            items: [
              { title: "Byrjaðu", text: "Smelltu á reitinn: hann verður rauður." },
              { title: "Bíddu", text: "Á bilinu 1,5 til 4,5 sekúndur: ekki er hægt að giska á augnablikið." },
              { title: "Smelltu á grænt", text: "Tíminn byrjar þegar reiturinn verður grænn og stoppar við smell, pikk eða takka." },
              { title: "Fimm sinnum", text: "Þú sérð hvern tíma, hröðustu og hægustu tilraunina og meðaltalið." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Horfðu á **meðaltalið**, ekki á stök smell: eitt heppið smell segir ekkert, fimm tilraunir í röð jafna út tilviljanir. Besta meðaltalið þitt er vistað í þessum vafra.",
          },
        ],
      },
      {
        id: "edlilegt",
        h2: "Viðbragðstími mannsins: hvað er eðlilegt?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "við ljósi, á rannsóknarstofu" },
              { value: "≈ 160 ms", label: "við hljóði, á rannsóknarstofu" },
              { value: "250–350 ms", label: "algengt í vafraprófum" },
            ],
          },
          {
            t: "p",
            text: "Viðbragðstími mannsins hefur verið mældur í yfir 150 ár. Yfirlit yfir rannsóknarstofurannsóknir gefa fyrir háskólanema um 190 ms við ljósi og 160 ms við hljóði, mælt með búnaði sem bætir nánast engri töf við.",
          },
          {
            t: "p",
            text: "Próf á netinu sýnir alltaf meira. 60 Hz skjár teiknar nýja mynd aðeins á 16,7 ms fresti, vafrinn þarf andartak til að sýna græna litinn og mús, lyklaborð og einkum snertiskjár bæta við eigin töf. Hjá sömu manneskju getur munurinn milli tveggja tækja verið 30 til 60 ms.",
          },
          {
            t: "table",
            head: ["Meðaltal í þessu prófi", "Hvað það þýðir yfirleitt"],
            rows: [
              ["Undir 200 ms", "Mjög hratt, eða mjög hraður búnaður (mús með snúru, skjár með háa endurnýjunartíðni)"],
              ["200–250 ms", "Hratt viðbragð"],
              ["250–350 ms", "Venjulegt bil í vafraprófum"],
              ["Yfir 350 ms", "Hægara en venjulega: oft síminn, þreyta eða truflun"],
            ],
            note: "Viðmið, ekki staðall. Prófið kemur ekki í stað læknisskoðunar: niðurstaðan segir ekkert um heilsu þína.",
          },
        ],
      },
      {
        id: "ljos-hljod",
        h2: "Ljós eða hljóð: við hverju bregðumst við hraðast?",
        blocks: [
          {
            t: "p",
            text: "Við bregðumst hraðar við hljóði en ljósi: á rannsóknarstofu um 160 ms á móti 190 ms. Próf með hljóðmerki gefur því alltaf betri tölur en sjónrænt próf og ekki er hægt að bera niðurstöður ólíkra prófa beint saman.",
          },
          {
            t: "p",
            text: "Hér er merkið sjónrænt: reiturinn skiptir um lit. Þess vegna hafa skjárinn, fjarlægðin sem þú horfir úr og birtan í herberginu líka áhrif.",
          },
        ],
      },
      {
        id: "thaettir",
        h2: "Hvað hefur áhrif á viðbragðstímann?",
        blocks: [
          {
            t: "table",
            head: ["Þáttur", "Áhrif"],
            rows: [
              ["**Svefn**", "Svefnleysi gerir viðbragðið áreiðanlega hægara og ójafnara og veldur götum í athyglinni."],
              ["**Aldur**", "Greining á þúsundum fullorðinna í Bretlandi sýndi að einfalt viðbragð hægist smám saman með aldrinum og að munurinn milli fólks vex."],
              ["**Athygli**", "Hugsanir á flakki, sími sem titrar eða löng runa kosta millisekúndur."],
              ["**Upphitun**", "Fyrstu tilraunirnar í runu eru yfirleitt þær hægustu."],
              ["**Tæki**", "Endurnýjunartíðni skjásins, innsláttartöf og álag á vafrann."],
            ],
          },
        ],
      },
      {
        id: "einfalt-val",
        h2: "Einfalt viðbragð og valviðbragð",
        blocks: [
          {
            t: "table",
            head: ["Verkefni", "Hvað heilinn þarf að gera", "Dæmi"],
            rows: [
              ["**Einfalt**", "Taka eftir merki og gefa eitt svar", "Þetta próf"],
              ["**Val**", "Velja eitt af nokkrum svörum: ákvörðunartíminn vex með fjölda kosta (lögmál Hicks, 1952)", "Einn takki fyrir hvern lit"],
              ["**Með truflun**", "Auk þess að stöðva sjálfvirkt, rangt viðbragð", "[Stroop-próf](/prof/stroop-prof)"],
            ],
          },
        ],
      },
      {
        id: "sanngjarnt",
        h2: "Svona færðu marktæka niðurstöðu",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Komdu þér fyrir", text: "Fingurinn á músarhnappinum, snertifletinum eða bilslánni." },
              { title: "Léttu á tölvunni", text: "Lokaðu þungum flipum og slökktu á orkusparnaði fartölvunnar." },
              { title: "Hitaðu upp", text: "Taktu eina æfingarunu og teldu aðeins þær tvær til þrjár næstu." },
              { title: "Berðu sanngjarnt saman", text: "Aðeins við eigin fyrri niðurstöður, á sama tæki." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "En viðbragðstíminn í bílnum?",
            text: "Þegar hemlunarvegalengd er reiknuð er oft gengið út frá viðbragðstíma upp á um eina sekúndu. Það stangast ekki á við 250 ms í þessu prófi: undir stýri þarftu fyrst að sjá óvænta hættu, þekkja hana, ákveða að hemla og færa fótinn á pedalann. Hér bíðurðu eftir einu þekktu merki með fingurinn tilbúinn.",
          },
        ],
      },
      {
        id: "thjalfa",
        h2: "Er hægt að þjálfa viðbragðið?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Sá sem þjálfar viðbrögðin í leik verður fljótari í öllu.",
                fact: "Þú verður fljótari í verkefninu sem þú æfir. Sannanir fyrir því að það smiti yfir í allt aðra færni í daglegu lífi eru mun færri.",
              },
            ],
          },
          {
            t: "p",
            text: "Áreiðanlegur grunnur að hröðu viðbragði er svefn, regluleg hreyfing og færri truflanir. Ef þér líkar svona áskorun er Brainura með leikinn „Viðbragð“ og 22 aðra stutta leiki fyrir minni, einbeitingu, hraða og rökhugsun; erfiðleikastigið lagar sig að þér.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvað er góður viðbragðstími?",
        a: "Í vafraprófi eins og þessu telst meðaltal undir 250 ms hratt og margir eru á bilinu 250 til 350 ms. Tækið þitt bætir við eigin töf, svo talan er gagnlegust til að bera saman eigin niðurstöður á sama skjá með sömu mús.",
      },
      {
        q: "Hver er meðalviðbragðstími mannsins?",
        a: "Í rannsóknarstofurannsóknum með sérbúnaði er einfalt sjónrænt viðbragð ungra fullorðinna um 190–250 ms og við hljóði er það yfirleitt aðeins hraðara en við ljósi. Í vafraprófum verður gildið hærra vegna tafar í skjá og innslætti.",
      },
      {
        q: "Hversu fljótir eru Formúlu 1-ökumenn í viðbragðsprófi?",
        a: "Tímar ökumanna á ræsiljósum eru oft sagðir um eða undir 200 ms, en þeir eru mældir með sérstökum búnaði og hjá þjálfuðu fólki. Það verður ekki sanngjarnt að bera saman niðurstöðu þína úr vafraprófi, með töf síma eða músar, við þeirra.",
      },
      {
        q: "Hvers vegna er ég hægari í símanum?",
        a: "Snertiskjár og skjár snjallsíma bæta við töf á milli litaskiptanna og skráningar á pikkinu þínu. Lægstu gildin færðu á tölvu með mús með snúru og skjá með háa endurnýjunartíðni.",
      },
      {
        q: "Verður maður hægari með aldrinum?",
        a: "Að meðaltali já. Stórar rannsóknir sýna að einfalt viðbragð hægist smám saman á fullorðinsárum, greinilegar á efri árum, og að munurinn milli fólks er mikill.",
      },
      {
        q: "Hvað gerist ef ég smelli of snemma?",
        a: "Tilraunin telst ekki og umferðin er tekin aftur. Biðin fyrir græna litinn er af handahófi (1,5 til 4,5 sekúndur), svo það borgar sig ekki að giska.",
      },
      {
        q: "Hvers vegna er viðbragð undir 0,1 sekúndu þjófstart í frjálsum íþróttum?",
        a: "Samkvæmt reglum frjálsra íþrótta er viðbragð við ræsiskotinu hraðara en 0,100 s þjófstart: gengið er út frá því að raunverulegt viðbragð við hljóði geti ekki verið svo hratt, svo hlauparinn hafi farið af stað fyrir skotið.",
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
      title: "Þjálfaðu viðbrögðin á hverjum degi",
      body: "Í Brainura er leikurinn „Viðbragð“ og 22 aðrir stuttir leikir fyrir minni, einbeitingu og rökhugsun. Fimm mínútur á dag, engar auglýsingar.",
    },
    updated: U,
  },
  // TODO (STATUS_is.md): Stroop-próf (`stroop-prof`) og Schulte-tafla (`schulte-tafla`) — eftir.
];
