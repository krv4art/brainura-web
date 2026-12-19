// Íslenskar greinar, seinni hluti (17.12.2026): vinnsluminni, Dunning-Kruger-áhrifin, Pomodoro-tæknin.
// Staðreyndir og heimildir eins og í EN. Ávarp „þú“.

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


export const IS_ARTICLES_2: Article[] = [
  // ───────────────────────── Vinnsluminni ─────────────────────────
  {
    key: "working-memory",
    slug: "vinnsluminni",
    name: "Vinnsluminni",
    blurb: "Hvað vinnsluminni er, hvernig líkan Baddeleys skýrir það og hversu mikið rúmast í því.",
    title: "Vinnsluminni: hvað er það og er hægt að þjálfa það?",
    description:
      "Vinnsluminnið er kladdi hugsunarinnar: fá atriði, geymd í nokkrar sekúndur meðan þú notar þau. Líkan Baddeleys, rýmd og skammtímaminni.",
    h1: "Vinnsluminni: hvað það er og hvernig það virkar",
    cluster: "vinnsluminni · hvað er vinnsluminni · skammtímaminni · þjálfa vinnsluminnið",
    lead:
      "Vinnsluminnið er lítið skrifborð í höfðinu þar sem þú geymir upplýsingar í nokkrar sekúndur meðan þú gerir eitthvað við þær: reiknar í huganum, fylgir leiðsögn, heldur þræðinum í samtali. Það rúmar ekki mikið, en samt fer næstum allt sem þú hugsar þar um.",
    takeaways: [
      "**Þessi hluti minnisins** geymir lítið af upplýsingum í nokkrar sekúndur og leyfir þér að vinna með þær. Skammtímaminnið geymir bara; vinnsluminnið geymir og vinnur úr.",
      "Þekktasta skýringin er **líkan Baddeleys og Hitch**: „miðstjórn“ stýrir athyglinni, aðskildar geymslur halda hljóðum og orðum, myndum og stöðum, og atburðabiðminni tengir allt saman.",
      "Rýmdin er lítil: klassíska talan er **7 ± 2** atriði, nýrri rannsóknir lenda á **um 4** merkingarbærum einingum.",
      "Þjálfun í svona verkefnum gerir þig betri í einmitt þeim verkefnum. Sannanir fyrir því að hún hækki greind eða námsárangur eru varla til.",
      "Viltu prófa þitt? Útgáfan „tölur afturábak“ í [minnisprófinu](/prof/minnisprof) er klassíska verkefnið til þess.",
    ],
    sections: [
      {
        id: "hvad-er",
        h2: "Hvað er vinnsluminni? Einfaldlega útskýrt",
        blocks: [
          {
            t: "p",
            text: "Vinnsluminni er sá hluti minnisins sem þú hugsar með. Þú lest þessa setningu til enda og manst enn hvernig hún byrjaði: það er vinnsluminnið að verki. Þú heyrir símanúmer og heldur í það þar til þú hefur slegið það inn: það er það líka.",
          },
          {
            t: "p",
            text: "Bresku sálfræðingarnir **Alan Baddeley og Graham Hitch** innleiddu hugtakið í núverandi merkingu árið 1974. Hugmynd þeirra: heilinn man ekki bara í stutta stund, hann heldur upplýsingum „kveiktum“ til að álykta, skilja og læra. Þess vegna er því oft líkt við **kladda** eða **vinnuborð**.",
          },
          { t: "h3", text: "Dæmi úr daglegu lífi" },
          {
            t: "ul",
            items: [
              "**Hugarreikningur:** til að margfalda 17 með 4 heldurðu í 40 meðan þú bætir 28 við.",
              "**Uppskrift:** muna „tvö egg, þeyta, svo hveitið“ meðan hendurnar eru uppteknar.",
              "**Leiðarlýsing:** „önnur til vinstri, til hægri við apótekið“, og gleyma því ekki fyrir apótekið.",
              "**Samtal:** halda í spurningu hins aðilans meðan setningin er sögð til enda.",
              "**Lestur:** fylgja langri setningu fullri af aukasetningum og tengja endinn við upphafið.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Öll dæmin eiga eitt sameiginlegt: þú þarft upplýsingarnar í **sekúndur eða mínútur**, síðan mega þær hverfa. Það sem þú þarft eftir viku þarf að komast yfir í langtímaminnið.",
          },
        ],
      },
      {
        id: "likan-baddeleys",
        h2: "Hvernig vinnsluminnið er byggt upp: líkan Baddeleys og Hitch",
        blocks: [
          {
            t: "p",
            text: "Líkanið frá 1974 skiptir kerfinu í stýrandi hluta og tvær geymslur. Árið 2000 bætti Baddeley við fjórða þættinum, atburðabiðminninu. Það er enn þekktasta líkanið í sálfræðibókunum og þaðan kemur algengasta skýringin á því hvers vegna rýmdin er svona takmörkuð.",
          },
          {
            t: "table",
            caption: "Fjórir hlutar líkans Baddeleys",
            head: ["Hluti", "Hvað hann gerir", "Dæmi"],
            rows: [
              ["Miðstjórn", "Stýrir athyglinni, skiptir á milli verkefna, ákveður hvað fer í geymslurnar. Geymir sjálf nánast ekkert.", "Ákveða að hlusta ekki á útvarpið meðan þú reiknar út afganginn"],
              ["Hljóðkerfislykkja", "Geymir hljóð og orð í nokkrar sekúndur og endurnýjast með endurtekningu í huganum (innri röddin).", "Endurtaka símanúmer hljóðlega fyrir sjálfum þér"],
              ["Sjónrúmsskissublokk", "Geymir myndir, form og staði: sjónræna og rúmlega minnið.", "Sjá fyrir þér hvar bíllinn stendur eða snúa formi í huganum"],
              ["Atburðabiðminni (frá 2000)", "Tengir hljóð, mynd og merkingu saman í atburð og er brúin yfir í langtímaminnið.", "Rifja upp stutta senu: hver sagði hvað og hvar"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Skýringarmynd af líkani Baddeleys: efst miðstjórnin, undir hljóðkerfislykkjan, atburðabiðminnið og sjónrúmsskissublokkin, neðst langtímaminnið",
            caption: "Fjölþáttalíkan Baddeleys (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с исландскими подписями: «Miðstjórn» сверху; «Hljóðkerfislykkja», «Atburðabiðminni», «Sjónrúmsskissublokk» в ряд; полоса «Langtímaminni» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Hvers vegna þessi skipting? Vegna þess að hlutarnir trufla hver annan á ólíkan hátt. Sá sem endurtekur orð upphátt man orðalista mun verr, en mynstur nær jafn vel. Að fylgja hreyfanlegum punkti með augunum truflar hins vegar rúmminnið meira en það málræna. Niðurstaðan er að **málrænt** og **sjónrúmslegt** efni hefur hvort sína geymslu með sameiginlegri stjórn yfir.",
          },
        ],
      },
      {
        id: "skammtimaminni",
        h2: "Vinnsluminni og skammtímaminni: munurinn",
        blocks: [
          {
            t: "p",
            text: "Þessum tegundum minnis er oft ruglað saman. Þær skarast en eru ekki það sama. Skammtímaminnið er til að **halda í**, vinnsluminnið til að **halda í og vinna úr**, langtímaminnið til að **geyma**.",
          },
          {
            t: "table",
            head: ["", "Skammtímaminni", "Vinnsluminni", "Langtímaminni"],
            rows: [
              ["Hvað það gerir", "Heldur í stutta stund", "Heldur í og vinnur úr", "Geymir til seinni tíma"],
              ["Hversu lengi", "Sekúndur", "Sekúndur, á meðan þú heldur í upplýsingarnar", "Frá mínútum upp í heila ævi"],
              ["Hversu mikið rúmast", "Fá atriði", "Fá atriði (um 4 einingar)", "Engin raunhæf mörk fundin"],
              ["Dæmigert verkefni", "Endurtaka 7 tölustafi eins og þú heyrðir þá", "Endurtaka 7 tölustafi afturábak", "Muna hvað þú borðaðir í morgunmat í gær"],
            ],
            note: "Margir fræðimenn líta ekki á skammtímaminnið sem sjálfstætt kerfi, heldur sem „geymsluhluta“ vinnsluminnisins.",
          },
          {
            t: "cta",
            href: "/prof/minnisprof",
            title: "Áfram eða afturábak: prófaðu báðar útgáfur",
            text: "Í minnisprófinu eru tölur, tölur afturábak (einmitt „kladdinn“) og tafla (rúmlegt). Tvær mínútur, án skráningar.",
            button: "Í minnisprófið",
          },
        ],
      },
      {
        id: "rymd",
        h2: "Hversu mikið rúmast?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "atriði, klassískt mat George Millers (1956)" },
              { value: "≈ 4", label: "einingar, mat Nelsons Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Árið 1956 benti George Miller á að fólk heldur í um **sjö** atriði, plús mínus tvö: tölustafi, bókstafi eða orð. „Töfratalan sjö“ varð ein mest vitnaða hugmynd sálfræðinnar.",
          },
          {
            t: "p",
            text: "Síðar kom í ljós að sjö var rausnarlegt. Ef þú mátt ekki endurtaka atriðin í huganum eða hópa þau í stærri bita liggja mörkin nær **þremur til fimm einingum**; Nelson Cowan dró saman: um fjórar. Eining er allt sem er kunnuglegt: R-Ú-V-K-R eru fimm tákn, en aðeins tvær einingar ef þú lest þau sem RÚV og KR.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Hvers vegna hópar hjálpa",
            text: "Það er engin tilviljun að síma- og kortanúmer eru prentuð í hópum. Að brjóta langa röð niður í kunnuglega bita er einfaldasta leiðin til að koma meiru fyrir á sama litla skrifborðinu.",
          },
          {
            t: "p",
            text: "Hversu lengi haldast upplýsingarnar? Án endurtekningar **nokkrar sekúndur**: um leið og athyglin færist dofnar innihaldið eða víkur fyrir einhverju nýju. Á meðan þú endurtekur helst það.",
          },
        ],
      },
      {
        id: "thjalfa",
        h2: "Er hægt að þjálfa vinnsluminnið? Og hvernig?",
        blocks: [
          {
            t: "p",
            text: "Hér skilja leiðir vinsælla greina og rannsókna. Sá sem æfir svona verkefni verður áreiðanlega betri **í einmitt þeim verkefnum**. Hvort ávinningurinn smitast yfir á eitthvað annað er opna spurningin.",
          },
          {
            t: "compare",
            good: {
              title: "Hvað gögnin staðfesta",
              items: [
                "Þjálfun bætir stigin í æfða verkefninu og í mjög svipuðum verkefnum (nær yfirfærsla).",
                "Aðferðir hjálpa strax: hópa saman, endurtaka í huganum, skrifa niður.",
                "Léttir hjálpar: því færri verkefni sem keppa um athyglina, því meira rými fyrir það mikilvæga.",
              ],
            },
            bad: {
              title: "Hvað þau staðfesta ekki",
              items: [
                "Að svona þjálfun hækki greind.",
                "Að hún bæti áreiðanlega lestur, stærðfræði eða einkunnir (fjær yfirfærsla).",
                "Að áhrifin haldist lengi þegar þú hættir að æfa.",
              ],
            },
          },
          {
            t: "p",
            text: "Tvær safngreiningar Monicu Melby-Lervåg og félaga tóku saman tugi rannsókna á þjálfun. Þær fundu skammvinnar framfarir í svipuðum verkefnum, en engan sannfærandi ávinning fyrir greind og aðra færni með „fjærri yfirfærslu“. Það kemur heim og saman við víðtækari umræðu um [hvernig á að bæta minnið og hvort heilaþjálfun hjálpi](/greinar/baeta-minnid).",
          },
          { t: "h3", text: "Að lifa með litlu „skrifborði“" },
          {
            t: "steps",
            items: [
              { title: "Skrifaðu niður", text: "Listar, minnispunktar og skissur taka upplýsingarnar út úr höfðinu og gefa rými til að hugsa." },
              { title: "Hópaðu saman", text: "Sameinaðu tölur, skref og hugmyndir í fáar merkingarbærar einingar í stað margra lítilla." },
              { title: "Eitt í einu", text: "Við hver skipti þarf miðstjórnin að „hlaða verkefninu inn aftur“. Lotur af einbeittri vinnu hjálpa, eins og [Pomodoro-tæknin](/greinar/pomodoro-taekni)." },
              { title: "Endurtaktu í huganum", text: "Endurtekning í höfðinu heldur hljóðkerfislykkjunni „ferskri“ þær sekúndur sem þarf." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Vinnsluminnið breytist smám saman með aldrinum og þreyta og streita minnka það tímabundið. Ef minnisvandamál standa daglegu lífi fyrir þrifum skaltu ræða við lækninn þinn: leikir og próf koma ekki í stað þess.",
          },
        ],
      },
      {
        id: "aefingar",
        h2: "Að þjálfa vinnsluminnið: finndu mörk „skrifborðsins“",
        blocks: [
          {
            t: "p",
            text: "Æfingar endurbyggja ekki heilann, en þær leyfa þér að finna hversu lítið skrifborðið er og þjálfa einbeitinguna. Hver æfing tekur nokkrar mínútur.",
          },
          {
            t: "ul",
            items: [
              "**Tölur afturábak:** horfðu á röð tölustafa og skrifaðu hana öfugt. Veldu útgáfuna „afturábak“ í [minnisprófinu](/prof/minnisprof).",
              "**Staðir í töflu:** muna hvaða reitir lýstust upp og í hvaða röð. Það gerir töfluútgáfa sama prófs og á sömu hugmynd byggir leikurinn „Minnisgrind“ í appinu Brainura.",
              "**Ósýnilegur hlutur:** í leiknum „Flugan“ fylgirðu hreyfingunum í huganum án þess að sjá þær.",
              "**Halda í reglu gegn truflun:** í [Stroop-prófinu](/prof/stroop-prof) þarftu að nefna litinn meðan orðið þrýstir á að vera lesið.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvað er vinnsluminni, á einföldu máli?",
        a: "Kladdi í höfðinu: þau fáu atriði sem þú heldur í núna til að nota þau, eins og tala sem þú leggur saman eða leiðin sem þú fylgir.",
      },
      {
        q: "Er vinnsluminni það sama og skammtímaminni?",
        a: "Ekki alveg. Skammtímaminnið heldur upplýsingum í stutta stund, vinnsluminnið heldur í þær og leyfir þér að vinna með þær. Margir fræðimenn líta á það fyrra sem hluta af því síðara.",
      },
      {
        q: "Hvað er eðlilegt vinnsluminni?",
        a: "Hjá flestum fullorðnum rúmast um fjórar merkingarbærar einingar ef ekki má endurtaka í huganum eða hópa saman. Gamla „sjö plús mínus tveir“ er of hátt. Með tölum afturábak ná flestir fullorðnir 4 til 6.",
      },
      {
        q: "Hvað segir vinnsluminnið um greind?",
        a: "Þau tengjast: fólk með stærra vinnsluminni fær að meðaltali líka hærri niðurstöður í greindarprófum. En þjálfun í vinnsluminnisverkefnum hækkar ekki greindina samkvæmt safngreiningunum.",
      },
      {
        q: "Er hægt að þjálfa vinnsluminnið upp?",
        a: "Í ákveðnum verkefnum já: með æfingu hækka stigin. Að það hækki greind eða námsárangur finna safngreiningarnar varla. Í daglegu lífi hjálpar meira að skrifa niður, hópa saman og gera eitt í einu.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/prof/minnisprof", title: "Minnispróf", body: "Tölur, tölur afturábak og tafla: finndu minnisspönnina þína." },
      { href: "/greinar/baeta-minnid", title: "Hvernig á að bæta minnið", body: "Hvað rannsóknir á heilaþjálfun sýna í raun." },
      { href: "/greinar/pomodoro-taekni", title: "Pomodoro-tæknin", body: "Klukka og lotur af einbeittri vinnu: færri skipti milli verkefna." },
    ],
    published: "2026-12-17",
  },

  // ───────────────────────── Dunning-Kruger-áhrifin ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-ahrifin",
    name: "Dunning-Kruger-áhrifin",
    blurb: "Hvers vegna byrjendur eru oft of sjálfsöruggir og hvers vegna sumir fræðimenn líta á áhrifin sem tölfræðilega blekkingu.",
    title: "Dunning-Kruger-áhrifin: skýring, kúrfa og gagnrýni",
    description:
      "Dunning-Kruger-áhrifin einfaldlega útskýrð: rannsóknin frá 1999, raunverulega grafið á móti frægu kúrfunni, gagnrýnin og lítið próf sem þú getur tekið strax.",
    h1: "Dunning-Kruger-áhrifin: hvað þau eru og hvort þau séu raunveruleg",
    cluster: "Dunning-Kruger-áhrifin · Dunning-Kruger · kúrfan · dæmi",
    lead:
      "Dunning-Kruger-áhrifin lýsa þeirri athugun að fólk með slökustu niðurstöðurnar í verkefni ofmeti þær oft, en þeir bestu vanmeti þær örlítið. David Dunning og Justin Kruger lýstu þeim í rannsókn frá 1999; í daglegu tali eru þau bara kölluð Dunning-Kruger og þau eru bæði mjög fræg og mjög umdeild.",
    takeaways: [
      "Einfaldlega sagt: **því minna sem þú veist um eitthvað, því erfiðara er að sjá hversu lítið þú veist**, af því að þú metur frammistöðu með sömu getu og þú framkvæmir með.",
      "Í rannsókninni frá 1999 var slakasti fjórðungurinn að meðaltali í kringum **12. hundraðshlutamark**, en mat sig í kringum það **62.**",
      "Fræga kúrfan með „heimskutindi“ og „örvæntingardal“ **kemur ekki úr rannsóknunum**. Raunverulega grafið er einfaldara.",
      "Sumir fræðimenn líta á áhrifin sem **að miklu leyti tölfræðilegan gervieiginleika**, aðrir finna raunveruleg en minni áhrif. Eitt eru þeir sammála um: þau eru yfirleitt ýkt.",
      "Taktu [litla prófið hér fyrir neðan](#autotest): giskaðu fyrst á niðurstöðuna og berðu svo saman.",
    ],
    sections: [
      {
        id: "hvad-er",
        h2: "Hvað eru Dunning-Kruger-áhrifin? Einfaldlega útskýrt",
        blocks: [
          {
            t: "p",
            text: "Einfaldlega sagt eru áhrifin **hugsanavilla í sjálfsmati**, sérstök tegund af ofmati á sjálfum sér. Sá sem skortir færni metur eigin niðurstöðu oft yfir meðallagi. Höfundarnir skýrðu það með „tvöfaldri byrði“: þekkingin sem þarf til að leysa verkefni vel er sama þekkingin og þarf til að átta sig á því að maður leysir það illa.",
          },
          {
            t: "p",
            text: "Þetta snýst ekki um greind almennt og heldur ekki um „heimskt fólk sem heldur að það sé klárt“. Hvert og eitt okkar er byrjandi í flestu. Áhrifin lýsa því hvernig hver sem er getur misskilið sjálfan sig þar sem reynslan er lítil. Neðar geturðu líka lesið hvað þú getur gert í því.",
          },
          {
            t: "quote",
            text: "Fáfræði elur oftar af sér sjálfstraust en þekking.",
            cite: "Charles Darwin, „The Descent of Man“ (1871): með þeirri setningu hefst grein Krugers og Dunnings",
          },
          { t: "h3", text: "Dæmi um Dunning-Kruger-áhrifin" },
          {
            t: "ul",
            items: [
              "**Nýir ökumenn** finna fyrir miklu öryggi eftir nokkrar vikur: þeir hafa enn ekki lent í aðstæðunum sem myndu sýna annað.",
              "**Sá sem er nýbúinn að læra skák** vinnur vini sína og býst við að vinna í klúbbnum, þar sem í ljós kemur hversu mikið fór framhjá.",
              "**Á fyrsta mánuði í nýju starfi** lítur eigin skýrsla frábærlega út; reyndi samstarfsmaðurinn sér göt sem nýliði getur ekki enn séð.",
              "**Hin hliðin:** sérfræðingi virðist verkefni auðvelt fyrir alla, svo sérfræðingurinn setur sig aðeins rétt yfir meðallag.",
            ],
          },
        ],
      },
      {
        id: "rannsoknin",
        h2: "Hvaðan þau koma: rannsóknin frá 1999",
        blocks: [
          {
            t: "p",
            text: "Árið 1999 birtu Justin Kruger og David Dunning frá Cornell-háskóla greinina „Unskilled and Unaware of It“ („Ófær og ómeðvitaður um það“). Í fjórum rannsóknum tóku nemendur próf í **húmor, rökfræði og enskri málfræði** og mátu svo hversu vel þeim hefði gengið miðað við aðra.",
          },
          {
            t: "p",
            text: "Að sögn Dunnings kom hugmyndin úr frétt frá 1995: bankaræningi hafði borið sítrónusafa á andlitið í þeirri trú að það gerði hann ósýnilegan myndavélunum. Sagan er eftirminnileg, en rannsóknin fjallar um venjulega nemendur og venjuleg próf.",
          },
          {
            t: "bars",
            title: "Slakasti fjórðungurinn hjá Kruger og Dunning (1999)",
            unit: "hundraðshlutamark",
            items: [
              { label: "Raunveruleg niðurstaða þeirra", value: 12 },
              { label: "Hvar þeir settu sjálfa sig", value: 62, highlight: true },
            ],
            note: "Meðaltal rannsóknanna, eins og í samantekt greinarinnar. Þeir bestu vanmátu þvert á móti stöðu sína örlítið.",
          },
          {
            t: "p",
            text: "Í einni tilrauninni bætti stutt þjálfun í rökfræði bæði niðurstöðuna og nákvæmni sjálfsmatsins hjá slökustu þátttakendunum. Það er helsta röksemd höfundanna fyrir því að ofmatið stafaði af færniskorti en ekki af löngun til að koma vel fyrir.",
          },
        ],
      },
      {
        id: "kurfan",
        h2: "Dunning-Kruger-kúrfan: sú raunverulega og sú fræga",
        blocks: [
          {
            t: "p",
            text: "Ef þú leitar að grafi áhrifanna finnurðu stórbrotna kúrfu: sjálfstraustið rýkur upp á „heimskutindinn“, hrapar niður í „örvæntingardalinn“ og skríður hægt upp í átt að sérþekkingu. Falleg mynd af námi, en **rannsóknirnar fundu annað**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Rannsóknirnar sýndu að sjálfstraustið eykst fyrst bratt og hrapar svo.",
                fact: "Allir voru mældir einu sinni. Grafið sýnir tvær línur yfir fjóra færnihópa: raunveruleg niðurstaða hækkar bratt, sjálfsmatið aflíðandi. Línurnar skerast; þar er hvorki fjall né dalur.",
              },
              {
                myth: "Byrjendur halda að þeir séu betri en sérfræðingar.",
                fact: "Þeir slökustu settu sig yfir meðallag, en samt neðar en þar sem þeir sterkustu settu sig.",
              },
              {
                myth: "Áhrifin sanna að sjálfsöruggt fólk sé óhæft.",
                fact: "Þau lýsa tilhneigingu í hópum, ekki reglu fyrir einstaklinginn. Margt sjálfsöruggt fólk er hæft, margir byrjendur hógværir.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Tvær línur yfir fjóra fjórðunga: raunverulegt hundraðshlutamark hækkar bratt úr um 12 í 86, sjálfsmatið aflíðandi úr um 60 í 75",
            caption: "Lögun upprunalega grafsins: raunveruleg niðurstaða og sjálfsmat eftir færnifjórðungi.",
            brief: "Тот же график, что в EN, с исландскими подписями: ось X — «Slakasti fjórðungur», «2.», «3.», «Sterkasti fjórðungur»; линии «Raunveruleg niðurstaða» и «Sjálfsmat». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "eru-thau-til",
        h2: "Eru Dunning-Kruger-áhrifin raunveruleg?",
        blocks: [
          {
            t: "p",
            text: "Þetta er mikilvægasta spurningin og heiðarlega svarið er: **að hluta, og þau eru minni en oft er sagt**.",
          },
          { t: "h3", text: "Röksemdin „mest tölfræði“" },
          {
            t: "p",
            text: "Árin 2016 og 2017 notuðu Edward Nuhfer og félagar **slembitölur** í stað raunverulegs sjálfsmats. Teiknaður eins og árið 1999 gaf hreinn suði mjög svipaða mynd: veiki hópurinn „ofmetur“, sterki hópurinn „vanmetur“. Tvö algeng fyrirbæri duga: aðhvarf að meðaltali (öfgafullar niðurstöður eru að hluta tilviljun) og vani nær allra að setja sig rétt yfir meðallag.",
          },
          {
            t: "p",
            text: "Árið 2020 prófuðu Gilles Gignac og Marcin Zajenkowski tilgátuna með aðferðum sem forðast þá gildru, á gögnum úr greindarprófum. Niðurstaða þeirra: áhrifin eru **að miklu leyti** gervieiginleiki, raunverulegi hlutinn er í besta falli lítill.",
          },
          { t: "h3", text: "Röksemdin „eitthvað raunverulegt situr eftir“" },
          {
            t: "p",
            text: "Árið 2021 söfnuðu Rachel Jansen, Anna Rafferty og Tom Griffiths nýjum gögnum úr prófum í málfræði og rökfræði og byggðu líkan sem tekur tillit til suðs og vanans „ég er yfir meðallagi“. Ástæðurnar tvær dugðu ekki: þeir slökustu **urðu auk þess fyrir minni áhrifum af vísbendingum** um hvernig hefði gengið.",
          },
          {
            t: "compare",
            good: {
              title: "Það sem staðfestist",
              items: [
                "Fólk metur almennt eigin niðurstöður ónákvæmt.",
                "Hjá þeim slökustu er sjálfsmatið að meðaltali of hátt.",
                "Endurgjöf og nám gera sjálfsmatið nákvæmara.",
              ],
            },
            bad: {
              title: "Það sem staðfestist ekki",
              items: [
                "Stórbrotna kúrfan með „heimskutindinum“.",
                "Að þeir minnst hæfu séu sjálfsöruggastir.",
                "Að skella merkimiðum á einstaka manneskjur.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Mettu eigin getu: lítið próf",
        blocks: [
          {
            t: "p",
            text: "Hópáhrif er ekki hægt að endurskapa hjá einni manneskju, en hugmyndina geturðu fundið: tilfinningin „þetta gekk vel“ fer ekki alltaf saman við niðurstöðuna. Giskaðu áður en þú sérð fyrstu spurninguna.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "i-vinnunni",
        h2: "Sjálfsmat í vinnunni: svona fellurðu ekki í gildruna",
        blocks: [
          {
            t: "p",
            text: "Hvernig forðast maður að rugla saman sjálfstrausti og hæfni? Í atvinnuviðtölum og í vinnunni leitar fólk gjarnan að áhrifunum hjá öðrum, en gagnlegra er að leita hjá sjálfum sér. Sjálfsmat umsækjenda eða samstarfsfólks berðu betur saman við verklegt verkefni en við öryggið sem það geislar af: öryggi og hæfni tengjast veikar en ætla mætti.",
          },
          {
            t: "steps",
            items: [
              { title: "Berðu saman við eitthvað utanaðkomandi", text: "Tölur, tímafresti, álit annarra. Tilfinningin um öryggi er upplýsingar, ekki sönnun." },
              { title: "Biddu um áþreifanlega endurgjöf", text: "„Hverju myndirðu breyta?“ gefur meira en „Var þetta gott?“." },
              { title: "Grunnurinn fyrst, svo dómurinn", text: "Strax stutt þjálfun í rökfræði gerði sjálfsmat þátttakenda árið 1999 nákvæmara." },
              { title: "Hugsaðu líka um öfugu gildruna", text: "Hæft fólk vanmetur sig oft. Að líða eins og svikahrappi þrátt fyrir góðar niðurstöður er loddaralíðan (imposter syndrome): annað fyrirbæri." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Þetta er aðeins einn af blindum blettum hugsunarinnar. Annan finnurðu í [Stroop-prófinu](/prof/stroop-prof): að þekkja bragðið kemur ekki í veg fyrir að orðið hægi á þér.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvað þýða Dunning-Kruger-áhrifin, á einföldu máli?",
        a: "Sá sem veit enn lítið um eitthvað ofmetur sig oft, meðal annars vegna þess að maður kemur aðeins auga á villur með sömu færni og maður forðast þær með.",
      },
      {
        q: "Hvað er dæmi um Dunning-Kruger-áhrifin?",
        a: "Nýr ökumaður sem eftir nokkrar vikur telur sig snilling undir stýri; skákbyrjandi sem er viss um að vinna í klúbbnum; nýr samstarfsmaður sem er stoltur af skýrslu fullri af götum sem ekki sjást enn. Þetta er tilhneiging í hópum, engin greining og engin ástæða fyrir merkimiða.",
      },
      {
        q: "Eru Dunning-Kruger-áhrifin til í raunveruleikanum?",
        a: "Að hluta. Hermanir sýna að klassíska myndin kemur að miklu leyti frá tölfræðilegum suði og vananum að setja sig yfir meðallag. Sumar rannsóknir finna samt minni, raunveruleg áhrif hjá þeim slökustu.",
      },
      {
        q: "Er Dunning-Kruger-kúrfan með „heimskutindinum“ til?",
        a: "Nei. Það er vinsæl skýringarmynd, ekki niðurstaða rannsóknarinnar frá 1999: allir voru mældir einu sinni og grafið hefur hvorki fjall né dal.",
      },
      {
        q: "Er rétt að þeir sem halda að þeir viti allt viti minnst?",
        a: "Ekki sem regla. Áhrifin lýsa tilhneigingu í hópum og stærð þeirra er umdeild. Margt sjálfsöruggt fólk er fróðt; það gagnlega er að bera tilfinninguna um öryggi saman við hlutlæga niðurstöðu.",
      },
      {
        q: "Hvað er hægt að gera við áhrifunum?",
        a: "Bera tilfinninguna „þetta gekk vel“ saman við hlutlæga niðurstöðu, biðja um áþreifanlega endurgjöf og læra grunnatriðin áður en maður metur eigið verk.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/prof/stroop-prof", title: "Stroop-próf", body: "Hvernig sjálfvirkur lestur sigrar ætlun þína." },
      { href: "/greinar/baeta-minnid", title: "Hvernig á að bæta minnið", body: "Önnur vinsæl fullyrðing borin saman við gögn." },
      { href: "/greinar/vinnsluminni", title: "Vinnsluminni", body: "Litli kladdinn sem hver hugsun fer um." },
    ],
    published: "2026-12-17",
  },

  // ───────────────────────── Pomodoro-tæknin ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-taekni",
    name: "Pomodoro-tæknin",
    blurb: "Ókeypis pomodoro-klukka á netinu og hvernig tæknin virkar: skref, nám, rannsóknir á hléum.",
    title: "Pomodoro-tæknin: pomodoro-klukka á netinu og leiðarvísir",
    description:
      "Ókeypis pomodoro-klukka án skráningar: 25 mínútna vinna, 5 mínútna hlé, langt hlé eftir 4 lotur. Svona virkar Pomodoro-tæknin.",
    h1: "Pomodoro-tæknin og pomodoro-klukka",
    cluster: "Pomodoro-tæknin · pomodoro-klukka · Pomodoro-aðferðin · nám",
    lead:
      "Pikkaðu á „Byrja“ og vinndu í 25 mínútur að einu verkefni. Þegar klukkan hringir: 5 mínútna hlé. Eftir fjórar lotur verður hléið lengra. Það er öll Pomodoro-tæknin; klukkan hér fyrir neðan telur fyrir þig, ókeypis og án skráningar.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Aðferðin** skiptir vinnunni í **25 mínútna lotur** („pomodoro“) með **5 mínútna hléum** og eftir hverja fjórðu lotu **15 til 30 mínútna hlé**.",
      "**Francesco Cirillo** fann hana upp í lok níunda áratugarins: sem námsmaður tók hann tímann á náminu með eldhúsklukku í laginu eins og tómatur.",
      "Hún virkar einkum svona: það verður auðveldara að byrja, athyglin er betur varin fyrir truflunum og hléin koma áður en orkan þrýtur.",
      "Beinar rannsóknir á aðferðinni eru fáar, en rannsóknir á hléum styðja hugmyndina: stutt, skipulögð hlé hjálpa þér að halda athyglinni og þreytast minna.",
      "25 mínútur eru upphafspunktur, ekki regla. Tímunum breytirðu í stillingum klukkunnar.",
    ],
    sections: [
      {
        id: "hvad-er",
        h2: "Hvað er Pomodoro-tæknin?",
        blocks: [
          {
            t: "p",
            text: "Pomodoro-tæknin er **aðferð til tímastjórnunar** sem byggir á stuttum lotum af einbeittri vinnu með klukku. Í stað óljóss „allan daginn í skýrsluna“ gefurðu eitt einfalt loforð: 25 mínútur, og aðeins þetta verkefni.",
          },
          {
            t: "steps",
            items: [
              { title: "Veldu verkefni", text: "Ákveddu í hvað þessi pomodoro á að fara. Eitt atriði, nógu lítið til að byrja strax." },
              { title: "Vinndu í 25 mínútur", text: "Ræstu klukkuna og láttu ekkert trufla þig fyrr en hún hringir. Ef þér dettur eitthvað annað í hug skaltu skrifa það niður og snúa aftur að verkefninu." },
              { title: "5 mínútna hlé", text: "Stattu upp, teygðu úr þér, horfðu út um gluggann, drekktu vatnsglas. Helst frá skjánum." },
              { title: "Fjórða hver pomodoro: langt hlé", text: "15 til 30 mínútur. Svo ný lota." },
            ],
          },
          { t: "h3", text: "Hvers vegna heitir þetta Pomodoro-aðferðin?" },
          {
            t: "p",
            text: "Pomodoro er ítalska og þýðir **tómatur**. Francesco Cirillo fann upp aðferðina í lok níunda áratugarins sem námsmaður á Ítalíu. Til að fá sig til að læra heima trekkti hann upp eldhúsklukku í laginu eins og tómatur og lofaði sjálfum sér að láta ekkert trufla sig fyrr en hún hringdi. Nafnið festist við aðferðina og við hverja 25 mínútna lotu, og þess vegna segir allur heimurinn „pomodoro“ á ítölsku.",
          },
        ],
      },
      {
        id: "klukkan",
        h2: "Svona notarðu pomodoro-klukkuna",
        blocks: [
          {
            t: "ul",
            items: [
              "**Byrja / Gera hlé** ræsir núverandi lotu. Tíminn sést líka í flipa vafrans, svo þú getur farið yfir í vinnugluggann.",
              "**Sleppa** fer í næstu lotu, **Endurstilla** byrjar núverandi lotu upp á nýtt.",
              "Í **stillingunum** breytirðu lengd vinnu, stutts og langs hlés og fjölda pomodoro fyrir langa hléið (til dæmis 50/10).",
              "Í lok lotu heyrist rólegt merki. Punktarnir undir klukkunni sýna hvar þú ert í lotunni, teljarinn pomodoro dagsins.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Flipinn má vel vera í bakgrunni: klukkan reiknar út frá lokatímanum, ekki í stökkum, svo hún dregst ekki aftur úr, heldur ekki þegar flipinn er falinn.",
          },
        ],
      },
      {
        id: "hvers-vegna-virkar",
        h2: "Hvers vegna Pomodoro-tæknin virkar",
        blocks: [
          {
            t: "p",
            text: "Rannsóknir á aðferðinni sjálfri eru furðu fáar. En hver hluti hennar tekur á þekktu vandamáli athyglinnar: þess vegna er oft litið á hana sem einfalt ráð gegn frestunaráráttu.",
          },
          {
            t: "table",
            head: ["Vandamál", "Hvað aðferðin gerir"],
            rows: [
              ["Erfitt að byrja á stóru verkefni", "25 mínútur eru lítið, áþreifanlegt loforð; að byrja er auðveldara en að „klára skýrsluna“."],
              ["Stöðugar truflanir", "Það sem truflar skrifarðu niður til seinna í stað þess að gera það strax: athyglin helst við eitt verkefni."],
              ["Athyglin dvínar með tímanum", "Hléin koma samkvæmt áætlun, áður en orkan er uppurin, ekki eftir á."],
              ["Skipti milli verkefna", "Eitt verkefni á hverja pomodoro: færri dýr skipti. Hver skipti neyða [vinnsluminnið](/greinar/vinnsluminni) til að hlaða verkefninu inn aftur."],
              ["Tíminn flýgur óséður", "Fjöldi pomodoro sýnir hversu langan tíma hlutirnir taka í raun og skipulagningin verður auðveldari."],
            ],
          },
          { t: "h3", text: "Hvað rannsóknir á hléum segja" },
          {
            t: "p",
            text: "Í rannsókn frá 2011 lögðu Atsunori Ariga og Alejandro Lleras einhæft 50 mínútna verkefni fyrir hóp fólks sem krafðist stöðugrar athygli. Venjulega dregur úr frammistöðu á slíku tímabili. Hjá þeim sem tvisvar á leiðinni skiptu stuttlega yfir í annað verkefni **dró ekki úr henni**. Skýring höfundanna: stutt hlé leyfir heilanum að „endurræsa“ markmiðið og athyglin slitnar ekki.",
          },
          {
            t: "p",
            text: "Í rannsókn frá 2023 báru Felicitas Biwer og félagar saman **föst hlé**, eins og í Pomodoro-tækninni, og hlé sem nemendurnir tóku þegar þeim sýndist. Með föstum hléum sögðu nemendurnir frá **minni þreytu, meiri einbeitingu og meiri áhuga** og afköstuðu um það bil jafn miklu.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Gögnin styðja sem sagt almennu hugmyndina, stutt og regluleg hlé, en ekki nákvæmu tölurnar. Við mínútu 25 gerist ekkert töfrandi.",
          },
        ],
      },
      {
        id: "nam",
        h2: "Pomodoro-aðferðin í námi",
        blocks: [
          {
            t: "p",
            text: "Hvernig lærir maður heima með Pomodoro-aðferðinni? Þeir fyrstu sem prófuðu hana voru námsmenn og hún hentar námi vel: þú situr lengi, allt truflar og erfiðast er að komast af stað. Við lofum ekki að þú „lærir tvöfalt hraðar“: aðferðin gerir skilninginn ekki hraðari, en hjálpar þér að byrja oftar og láta hugann reika minna.",
          },
          {
            t: "ul",
            items: [
              "**Skipuleggðu í pomodoro:** „tvær pomodoro í þriðja kafla, ein í verkefnin“ er auðveldara að standa við en „lesa líffræði“.",
              "**Að minnsta kosti ein pomodoro til að rifja upp.** Að svara spurningum eftir minni hjálpar minninu meira en að lesa aftur.",
              "**Hvíldu þig almennilega í hléinu.** Fréttastreymi í símanum er líka vinna fyrir heilann; stuttur göngutúr eða vatnsglas „endurræsir“ betur.",
              "**Dreifðu pomodoro eins fags yfir nokkra daga** í stað þess að troða þeim á eitt kvöld.",
              "**Síminn í öðru herbergi** þessar 25 mínútur. Einfaldasta reglan gegn truflunum sem virkar.",
            ],
          },
          {
            t: "p",
            text: "Hversu margar pomodoro á dag? Það er engin föst tala: margir taka 6 til 10 á dag við hugarvinnu, en byrjaðu á nokkrum og sjáðu hversu margar þú ræður við án þess að gæðin minnki.",
          },
        ],
      },
      {
        id: "i-vinnunni",
        h2: "Pomodoro í vinnunni",
        blocks: [
          {
            t: "p",
            text: "Í vinnunni eru truflanirnar stærsti óvinurinn: skilaboð, símtöl, „bara ein stutt spurning“. Pomodoro í gangi er lögmæt ástæða til að svara aðeins síðar.",
          },
          {
            t: "compare",
            good: {
              title: "Hentar fyrir",
              items: [
                "Texta, kóða, greiningar, hönnun: djúpa vinnu að einu verkefni.",
                "Hluti sem þú frestar sífellt.",
                "Smáverk saman: ein pomodoro fyrir allan tölvupóstinn.",
              ],
            },
            bad: {
              title: "Hentar ekki fyrir",
              items: [
                "Vinnu sem samanstendur af truflunum (þjónustuver, bakvakt).",
                "Djúpa vinnu sem varir klukkutíma eða lengur: lengri lota getur hentað betur.",
                "Fundi og hópavinnu.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro eða tímablokkir í dagatalinu? Annað útilokar ekki hitt. Blokkirnar ákveða **hvað** þú gerir á hvaða tíma dags, pomodoro **hvernig** þú vinnur innan blokkar.",
          },
        ],
      },
      {
        id: "villur",
        h2: "Algeng mistök og hvernig þú lagar tæknina að þér",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Þetta verða að vera nákvæmlega 25 mínútur.", fact: "25/5 er staðall Cirillos. Mörgum líður betur með 50/10 eða 15/3. Það sem skiptir máli er föst lota og raunverulegt hlé." },
              { myth: "Að sleppa hléinu sparar tíma.", fact: "Hléin eru hluti af aðferðinni. Án þeirra verður athyglin óskýr strax á öðrum klukkutíma." },
              { myth: "Pomodoro sem var trufluð telst líka.", fact: "Í upprunalegu aðferðinni telst trufluð pomodoro ekki: þú byrjar upp á nýtt. Teljarinn sýnir raunverulegan einbeitingartíma þinn." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Sumir spyrja hvort tæknin hjálpi við ADHD. Mörgum finnst lotur með klukku þægilegar, en spurningar um ADHD er best að ræða við lækni eða sálfræðing.",
          },
          {
            t: "cta",
            href: "/prof/schulte-tafla",
            title: "Hitaðu upp athyglina",
            text: "Ein mínúta með Schulte-töflunni er góð leið til að komast í vinnugírinn fyrir fyrstu pomodoro.",
            button: "Í Schulte-töfluna",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hvað er Pomodoro-aðferðin?",
        a: "Það sama og Pomodoro-tæknin: vinndu í 25 mínútur að einu verkefni, taktu 5 mínútna hlé og langt hlé eftir fjórar lotur. Bæði heitin eru notuð á íslensku.",
      },
      {
        q: "Hvers vegna einmitt 25 mínútur?",
        a: "Þannig ákvað Francesco Cirillo það: nógu langt til að komast áfram, nógu stutt til að auðvelt sé að byrja. Engar rannsóknir sýna að 25 mínútur séu ákjósanlegar: lagaðu lengdina að þér.",
      },
      {
        q: "Hversu margar pomodoro á dag?",
        a: "Það er engin föst tala. Margir ná 6 til 10 pomodoro á dag við hugarvinnu; byrjaðu á nokkrum og sjáðu hversu margar þú ræður við án þess að gæðin minnki.",
      },
      {
        q: "Hvað gerir maður í 5 mínútna hléinu?",
        a: "Það sem endurnýjar athyglina: standa upp, teygja úr sér, ganga aðeins, drekka vatn, horfa langt í burtu. Að byrja á nýju verkefni eða sökkva sér í skilaboð er ekki góð hugmynd.",
      },
      {
        q: "Hvað gerir maður ef maður er truflaður í miðri pomodoro?",
        a: "Ef það getur beðið skaltu skrifa það niður og snúa aftur að verkefninu. Annars skaltu stöðva pomodoro-lotuna, sinna þessu og byrja nýja.",
      },
      {
        q: "Hvaða pomodoro-klukka er best?",
        a: "Sú sem truflar ekki: einn smellur til að byrja, rólegt merki og stillanlegir tímar. Klukkan á þessari síðu gerir einmitt það, ókeypis og án aðgangs.",
      },
      {
        q: "Virkar þessi pomodoro-klukka án nettengingar?",
        a: "Já. Þegar síðan er einu sinni opin virkar hún í flipa vafrans, án aðgangs. Stillingarnar og teljari dagsins geymast í vafranum þínum.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/prof/schulte-tafla", title: "Schulte-tafla", body: "Finndu tölurnar í röð án þess að taka augun af miðjunni." },
      { href: "/heilaleikir/bourdon-prof", title: "Bourdon-próf", body: "Finndu og teldu marktáknin: klassíkin fyrir þrautseiga athygli." },
      { href: "/greinar/vinnsluminni", title: "Vinnsluminni", body: "Hvers vegna skipti milli verkefna éta athyglina." },
    ],
    published: "2026-12-17",
  },
];
