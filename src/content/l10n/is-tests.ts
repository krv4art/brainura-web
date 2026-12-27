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
      body: "Í Brainura eru minnisleikir eins og „Paraspil“ og „Minnisgrind“ sem vaxa með þér, auk 26 annarra stuttra leikja fyrir einbeitingu, hraða og rökhugsun. Engar auglýsingar.",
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
            text: "Áreiðanlegur grunnur að hröðu viðbragði er svefn, regluleg hreyfing og færri truflanir. Ef þér líkar svona áskorun er Brainura með leikinn „Viðbragð“ og 27 aðra stutta leiki fyrir minni, einbeitingu, hraða og rökhugsun; erfiðleikastigið lagar sig að þér.",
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
      body: "Í Brainura er leikurinn „Viðbragð“ og 27 aðrir stuttir leikir fyrir minni, einbeitingu og rökhugsun. Fimm mínútur á dag, engar auglýsingar.",
    },
    updated: U,
  },
  // ───────────────────────── Stroop-próf ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-prof",
    name: "Stroop-próf",
    blurb: "Veldu lit letursins, ekki orðið. Mældu Stroop-áhrifin þín.",
    title: "Stroop-próf á netinu: mældu Stroop-áhrifin",
    description:
      "Taktu Stroop-prófið á netinu: veldu lit letursins, ekki orðið. Stroop-áhrifin þín í millisekúndum og hvers vegna lesturinn þvælist fyrir.",
    h1: "Stroop-próf á netinu",
    lead:
      "Litaorð er skrifað í lituðu letri. Smelltu á **lit letursins**, ekki á það sem þú lest. Það hljómar auðvelt, þar til orð og litur stangast á.",
    sections: [
      {
        id: "svona-virkar",
        h2: "Stroop-próf: svona virkar það með orð og liti",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "orð, eitt í einu" },
              { value: "4", label: "litir: rauður, grænn, blár, gulur" },
              { value: "½", label: "orðanna passar við litinn" },
            ],
          },
          {
            t: "p",
            text: "Í helmingi orðanna passa merking og litur saman (**eins**), í hinum helmingnum ekki (**ólík**). Smelltu á hnappinn með lit letursins eða ýttu á 1, 2, 3 eða 4 á lyklaborðinu.",
          },
          {
            t: "table",
            caption: "Niðurstaðan þín",
            head: ["Gildi", "Merking"],
            rows: [
              ["Eins", "Meðaltími fyrir orð sem passa"],
              ["Ólík", "Meðaltími fyrir orð sem passa ekki"],
              ["**Stroop-áhrifin**", "Munurinn: verðið fyrir truflunina"],
              ["Nákvæmni", "Hlutfall réttra svara; aðeins rétt svör eru talin með í tímunum"],
            ],
          },
        ],
      },
      {
        id: "daemi",
        h2: "Svona lestu úr niðurstöðunni: dæmi",
        blocks: [
          {
            t: "table",
            caption: "Dæmi (tilbúnar tölur)",
            head: ["Gildi", "Tala", "Merking"],
            rows: [
              ["Eins", "640 ms", "Hratt: orð og litur segja það sama"],
              ["Ólík", "780 ms", "Hægara: orðið þvælist fyrir"],
              ["**Stroop-áhrifin**", "140 ms", "780 − 640: verðið fyrir truflunina"],
              ["Nákvæmni", "96%", "Nær villulaust: tímarnir eru sambærilegir"],
            ],
            note: "Tilbúið dæmi til útskýringar. Þín gildi ráðast af tæki, tíma dags og þreytu: berðu aðeins saman þínar eigin tilraunir.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Prófið mælir ekki greind og greinir ekki neitt. Það sýnir aðeins hversu mikið sjálfvirkur lestur truflar þig í einmitt þessu verkefni.",
          },
        ],
      },
      {
        id: "stroop-ahrifin",
        h2: "Hvers vegna þetta er svona erfitt: Stroop-áhrifin",
        blocks: [
          {
            t: "p",
            text: "Sá sem les vel les sjálfkrafa: þú getur ekki horft á kunnuglegt orð án þess að lesa það. Að nefna lit er hins vegar meðvitað skref. Þegar leiðirnar tvær liggja að ólíkum svörum rekst lesna orðið á litinn sem þú átt að nefna og það tekur tíma að leysa togstreituna. Nákvæmlega svona líður manni þegar orðið „RAUÐUR“ er skrifað með bláu letri.",
          },
          {
            t: "table",
            head: ["Skýring", "Hugmynd"],
            rows: [
              ["**Vinnsluhraði**", "Orð eru unnin hraðar en litir og ná fyrst á leiðarenda"],
              ["**Sjálfvirkni**", "Lestur krefst minni athygli en að nefna lit og gerist af sjálfu sér"],
              ["**Nútímalíkön**", "Sameina báðar hugmyndir: sterkari, betur æfð leiðin truflar þar til athyglin stöðvar hana"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Upprunalega tilraunin frá 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "orð á hverju spjaldi í tilraun Stroops" },
              { value: "≈ 74%", label: "meiri tími við togstreitu en við litaða ferninga" },
              { value: "≈ 400", label: "rannsóknir á áhrifunum í yfirliti frá 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop bar saman hversu hratt þátttakendur nefndu leturlitinn á orðum sem stönguðust á við hann og litinn á venjulegum ferningum. Að lesa orðin upphátt varð hins vegar nánast ekki fyrir áhrifum af leturlitnum. Sú **ósamhverfa** er kjarni áhrifanna: sjálfvirka ferlið truflar það stýrða, ekki öfugt.",
          },
        ],
      },
      {
        id: "notkun",
        h2: "Til hvers er Stroop-próf notað?",
        blocks: [
          {
            t: "p",
            text: "Stroop-verkefnið einangrar getuna til að halda aftur af sterkum vana og er orðið að staðlaðri mælingu á **hömlun**, einni mikilvægustu stýrifærninni ásamt vinnsluminni og hugrænum sveigjanleika. Afbrigði eru notuð í rannsóknum á:",
          },
          { t: "ul", items: ["athygli", "öldrun", "þreytu", "tvítyngi"] },
          {
            t: "callout",
            kind: "warning",
            text: "Fagfólk notar staðlaðar útgáfur prófsins sem hluta af víðtækara mati. Próf á netinu metur ekkert, en það er áþreifanleg leið til að finna hvernig athyglin þín virkar.",
          },
        ],
      },
      {
        id: "afbrigdi",
        h2: "Afbrigði Stroop-verkefnisins",
        blocks: [
          {
            t: "table",
            head: ["Afbrigði", "Verkefni"],
            rows: [
              ["**Tilfinningalegt**", "Nefna lit tilfinningahlaðinna orða; tafir sýna hvað dregur að sér athyglina"],
              ["**Tölulegt**", "Velja þann tölustaf sem er stærstur að útliti, þegar hærri talan er prentuð minni"],
              ["**Rúmlegt**", "Bregðast við stefnu örvar eða orði eins og „VINSTRI“ á röngum stað"],
              ["**Öfugt**", "Lesa orðið og hunsa litinn: miklu auðveldara, sama ósamhverfa og í upprunalega prófinu"],
            ],
          },
        ],
      },
      {
        id: "betra",
        h2: "Svona bætirðu niðurstöðuna",
        blocks: [
          {
            t: "p",
            text: "Með æfingu minnkar yfirleitt munurinn á orðum sem eru eins og ólík. Tvö brögð hjálpa mörgum:",
          },
          {
            t: "ul",
            items: [
              "**Mýktu augnaráðið**, svo þú sjáir litaflekkinn en ekki orðið.",
              "**Nefndu litinn í huganum** áður en orðið nær að „smjúga inn“.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hraði og nákvæmni vegast á, svo horfðu á hvort tveggja. Lítil áhrif með mörgum villum eru ekki besta niðurstaðan.",
          },
          {
            t: "p",
            text: "Prófaðu líka [Schulte-töfluna](/prof/schulte-tafla) fyrir sjónræna leit eða [viðbragðsprófið](/prof/vidbragdsprof) fyrir hreinan hraða. Í appinu Brainura er „Stroop-próf“ einn af 28 stuttum leikjum, með borðum sem laga sig að þér.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvað eru Stroop-áhrifin?",
        a: "Töfin sem verður þegar merking orðs stangast á við litinn sem það er skrifað með. Að nefna litinn á orðinu „RAUÐUR“ í bláu letri tekur lengri tíma og veldur fleiri villum en orð sem passar við litinn sinn.",
      },
      {
        q: "Hvað er Stroop-próf?",
        a: "Verkefni þar sem þú nefnir eða smellir á leturlit litaorða eins hratt og þú getur og hunsar merkingu orðanna. Það mælir einkum getuna til að halda aftur af sjálfvirku viðbragði (lestri) í þágu þess sem óskað er eftir (að nefna litinn): hömlun, eina af stýrifærnunum.",
      },
      {
        q: "Hvað er góð niðurstaða?",
        a: "Nær allir verða hægari við ólík orð, svo jákvæður munur er eðlilegur. Lítill munur með mikilli nákvæmni þýðir að þú höndlar truflunina vel. Niðurstöðurnar sveiflast talsvert milli tilrauna: berðu saman nokkrar á sama tæki.",
      },
      {
        q: "Hver uppgötvaði Stroop-áhrifin?",
        a: "Bandaríski sálfræðingurinn John Ridley Stroop birti klassísku tilraunirnar árið 1935, í doktorsritgerð sinni. Að það tæki lengri tíma að nefna liti en að lesa orð var þekkt áður, en Stroop sýndi hve mikið orð sem stangast á við litinn hægja á því að nefna hann.",
      },
      {
        q: "Er til Stroop-próf á íslensku?",
        a: "Já, þetta hér: orðin, hnapparnir og skýringarnar eru á íslensku og litirnir eru rauður, grænn, blár og gulur. Þar sem bæði grænn og gulur byrja á G notar lyklaborðið tölurnar 1 til 4 í stað fyrstu stafa.",
      },
      {
        q: "Get ég tekið Stroop-prófið þrátt fyrir litblindu?",
        a: "Þú getur reynt, en ef erfitt er að greina á milli einhverra af litunum fjórum mælir niðurstaðan litasjónina en ekki Stroop-áhrifin. Til öryggis standa litanöfnin á hnöppunum.",
      },
      {
        q: "Er þetta læknisfræðilegt eða greiningarpróf?",
        a: "Nei. Fagfólk notar staðlaðar útgáfur Stroop-verkefnisins sem hluta af víðtækara mati. Þessi netútgáfa er til gamans og þjálfunar og niðurstaðan segir ekkert um heilsu þína.",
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
      title: "Spilaðu Stroop-prófið á hverjum degi",
      body: "Leikurinn „Stroop-próf“ í Brainura þyngist á þínum hraða og 27 aðrir stuttir leikir fyrir minni, einbeitingu og rökhugsun bíða. Engar auglýsingar.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte-tafla ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tafla",
    name: "Schulte-tafla",
    blurb: "Finndu tölurnar frá 1 upp í 25 í röð. Klassísk æfing fyrir athygli og sjónræna leit.",
    title: "Schulte-tafla á netinu: ókeypis athyglisæfing",
    description:
      "Schulte-tafla á netinu: finndu tölurnar í röð í töflum frá 3×3 upp í 7×7 og mældu tímann. Skýring, vikuáætlun og æfingar fyrir jaðarsjónina.",
    h1: "Schulte-tafla á netinu",
    lead:
      "Finndu tölurnar frá 1 upp í 25 í röð eins hratt og þú getur: veldu töflu, pikkaðu á „Byrja“ og pikkaðu á tölurnar eina í einu. Villur eru taldar en stöðva ekki klukkuna.",
    sections: [
      {
        id: "hvad-er",
        h2: "Hvað er Schulte-tafla?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klassíska taflan, tölurnar 1 til 25" },
              { value: "3×3 – 7×7", label: "stærðirnar á þessari síðu" },
              { value: "≈ 5 mín.", label: "á dag er alveg nóg" },
            ],
          },
          {
            t: "p",
            text: "Ferningur með tölum sem dreift er af handahófi: verkefnið er að finna þær í hækkandi röð. Taflan er kennd við þýska geðlækninn Walter Schulte og var upphaflega hugsuð til að fylgjast með athyglinni: hversu hratt einhver kemst í gang með verkefnið, hvort hraðinn helst og hvenær þreytan segir til sín.",
          },
          {
            t: "p",
            text: "Í dag er taflan mest notuð til þjálfunar: á hraðlestrarnámskeiðum á hún að kenna augunum að grípa meira í einu og margir nota hana einfaldlega sem stutta upphitun fyrir athyglina fyrir vinnu eða heimanám.",
          },
        ],
      },
      {
        id: "skref",
        h2: "Schulte-tafla skref fyrir skref",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Veldu töflu", text: "Í byrjun dugar 3×3 eða 4×4; sú klassíska er 5×5." },
              { title: "Pikkaðu á „Byrja“", text: "Tölurnar birtast og tíminn byrjar að líða." },
              { title: "Pikkaðu í röð", text: "Fyrst 1, svo 2, 3 og þannig áfram upp í þá síðustu. Fundnar tölur dofna." },
              { title: "Sjáðu niðurstöðuna", text: "Við síðustu töluna stoppar klukkan og þú sérð tíma og villur." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Augun á miðjunni",
            text: "Í töflum með slétta hlið (4×4, 6×6) merkir lítill rauður punktur miðjuna, í oddatöflum er það miðreiturinn. Haltu augunum þar og finndu næstu tölu með jaðarsjóninni í stað þess að fara yfir reitina einn af öðrum.",
          },
        ],
      },
      {
        id: "vikuaaetlun",
        h2: "Svona þjálfarðu: einföld vikuáætlun",
        blocks: [
          {
            t: "table",
            head: ["Dagur", "Hvað þú gerir", "Hvers vegna"],
            rows: [
              ["1–2", "Tvær til þrjár 4×4 töflur án flýtis", "Finndu taktinn: miðja, augnaráð, röð"],
              ["3–4", "Þrjár 5×5 töflur", "Klassíska sniðið, fyrsta metið þitt"],
              ["5", "Ein 5×5 og ein 6×6", "Athugaðu hvort framfarirnar séu tilviljun"],
              ["6–7", "Þrjár til fimm 5×5 töflur þegar þér hentar", "Berðu saman morgna og kvöld"],
            ],
            note: "Dæmi, ekki regla: reglusemi skiptir meira máli en fjöldi taflna.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Algeng mistök",
            text: "Að eltast við tíma á kostnað nákvæmni, að festa augun á hverri tölu í stað þess að nota jaðarsjónina og að halda áfram þegar þreytan er þegar farin að draga niðurstöðuna niður.",
          },
        ],
      },
      {
        id: "jadarsjon",
        h2: "Jaðarsjón: æfingar til að verða fljótari",
        blocks: [
          {
            t: "ul",
            items: [
              "**Slakaðu á augnaráðinu.** Að hoppa frá reit til reits er hægt; mjúkt augnaráð á miðjuna hjálpar þér að grípa tölur á jöðrunum.",
              "**Skoðaðu alla töfluna fyrst.** Láttu augun renna yfir alla reiti áður en þú leitar að 1: sumar staðsetningar festast af sjálfu sér.",
              "**Haltu jöfnum hraða.** Flýtir veldur villum og leit að tölum sem þú hefur þegar pikkað á. Nákvæmni fyrst, hraðinn kemur af sjálfu sér.",
              "**Stækkaðu töfluna þegar þetta verður auðvelt.** Ef 5×5 rennur vel skaltu prófa 6×6 og 7×7.",
              "**Hættu meðan þú ert enn að bæta þig.** Þrjár til fimm töflur duga; ef tíminn fer að lengjast aftur er það merki um að hætta.",
            ],
          },
          {
            t: "p",
            text: "Ef þú æfir til að lesa hraðar skaltu líka lesa hvað rannsóknir segja um [hraðlestur](/greinar/hradlestur): jaðarsjónin hefur takmörk sem þjálfun færir ekki.",
          },
        ],
      },
      {
        id: "raud-svort",
        h2: "Rauð-svarta tafla Gorbovs og önnur afbrigði",
        blocks: [
          {
            t: "table",
            head: ["Afbrigði", "Svona virkar það", "Hvað það bætir við"],
            rows: [
              ["**Bókstafir**", "Stafrófið í stað talna", "Ný röð til að leita í"],
              ["**Afturábak**", "Frá 25 niður í 1", "Brýtur upp vanann að telja áfram"],
              ["**Rauð-svört tafla** (Gorbov-Schulte)", "Tölur í tveimur litum: svartar hækkandi, rauðar lækkandi, til skiptis", "Að færa athyglina á milli tveggja verkefna"],
            ],
          },
          {
            t: "p",
            text: "Rauð-svarta tafla Gorbovs þykir mun erfiðari en venjuleg Schulte-tafla: þú heldur utan um tvær talningar í einu og það er í sjálfu sér æfing í sveigjanlegri athygli. Afbrigðin eru skynsamleg þegar klassíska útgáfan er orðin auðveld.",
          },
        ],
      },
      {
        id: "kostir",
        h2: "Hvað æfingin gefur og hvað ekki",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Gefur",
              items: ["Sífellt hraðari leit að tölum í töflunni", "Stutta, heiðarlega upphitun fyrir athyglina", "Leið til að sjá hvernig svefn og þreyta hafa áhrif á einbeitinguna"],
            },
            bad: {
              title: "Gefur ekki (samkvæmt núverandi gögnum)",
              items: ["Miklu hraðari lestur með sama skilningi", "Betri athygli í daglegu lífi, utan töflunnar"],
            },
          },
          {
            t: "p",
            text: "Yfirlit yfir lestrarrannsóknir sýnir að augnæfingar láta þig ekki lesa miklu hraðar án þess að skilningurinn tapist. Og yfirlit yfir rannsóknir á heilaþjálfun leiddi í ljós að framfarirnar haldast einkum í verkefninu sem æft var. Líttu því á Schulte-töflu sem athyglisþjálfun, ekki sem flýtileið að hraðari lestri.",
          },
          {
            t: "cta",
            href: "/prof/stroop-prof",
            title: "Önnur æfing fyrir athyglina",
            text: "Stroop-prófið: veldu lit letursins, ekki orðið, og finndu hvernig sjálfvirkur lestur þvælist fyrir.",
            button: "Í prófið",
          },
          {
            t: "p",
            text: "Hreinan hraða mælirðu með [viðbragðsprófinu](/prof/vidbragdsprof).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvað er Schulte-tafla?",
        a: "Ferningslaga tafla (klassískt 5×5) með tölunum 1 til 25 í tilviljanakenndri röð. Þú átt að finna þær og benda á þær í hækkandi röð eins hratt og þú getur. Taflan er notuð til að þjálfa athygli, sjónræna leit og jaðarsjón.",
      },
      {
        q: "Hvað þjálfar Schulte-tafla?",
        a: "Einkum sjónræna leit og stöðuga athygli: þú lærir að finna réttu töluna hratt innan um svipaðar. Oft er sagt að taflan víkki sjónsviðið, en sannfærandi gögn um það vantar. Heiðarlegra er að tala um þjálfun í einmitt þessu verkefni.",
      },
      {
        q: "Hvað er góður tími fyrir 5×5 töflu?",
        a: "Fyrir netútgáfur er ekkert sameiginlegt viðmið: tíminn ræðst af tækinu, stærð töflunnar og því hvernig þú pikkar. Í fyrstu lotunum batnar niðurstaðan yfirleitt hratt, svo horfðu á eigið met frekar en annarra.",
      },
      {
        q: "Hversu mikið á að æfa á dag?",
        a: "Nokkrar töflur, um 5 mínútur á dag, duga. Stuttar, reglulegar lotur virka betur en ein löng og þegar þreytan kemur hættir tíminn að batna.",
      },
      {
        q: "Hjálpar Schulte-tafla við hraðlestur?",
        a: "Á hraðlestrarnámskeiðum er hún notuð til að augun grípi meira í einu. Lestrarfræðingar eru efins: taflan ein og sér gerir lesturinn ekki hraðari með sama skilningi. Þetta er athyglisþjálfun, ekki flýtileið að hröðum lestri.",
      },
      {
        q: "Á að hreyfa augun eða halda augnaráðinu á miðjunni?",
        a: "Klassíska ráðið er að halda augunum nálægt miðjunni og finna tölurnar með jaðarsjóninni. Byrjaðu á frjálsri leit og prófaðu fast augnaráð á miðjunni þegar þú verður fljótari.",
      },
      {
        q: "Hvað er rauð-svört tafla?",
        a: "Erfiðara afbrigði (Gorbov-Schulte-tafla) með tölum í tveimur litum. Þú bendir til skiptis á svörtu tölurnar í hækkandi röð og þær rauðu í lækkandi röð og skiptir því stöðugt milli tveggja verkefna.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-töflur á hverjum degi, í vasanum",
      body: "Leikurinn „Schulte-töflur“ í Brainura vex með þér borð fyrir borð, ásamt 27 öðrum stuttum leikjum fyrir minni, einbeitingu og rökhugsun. Engar auglýsingar.",
    },
    updated: U,
  },
];
