// Kurasa za majaribio kwa Kiswahili (sw.brainura.app, 19.12.2026, uamuzi wa mmiliki: «под ключ», seti ileile kama lugha nyingine).
// Viini — docs/growth/seo/pages/tests/<key>.sw.md, hali — STATUS_sw.md (hazina ya programu).
// Idadi za utafutaji: Google Keyword Planner, Kenya + Tanzania, bila kichujio cha lugha, 01.12.2026 (semantics_sw.md).
// Ukweli na vyanzo ni sawa na EN. Tunamwambia msomaji «wewe» (kama programu), alama za nukuu «…».
// Hakuna jaribio la kasi ya kusoma: IReST haina kawaida ya Kiswahili.

import type { TestPageContent } from "./index";

const U = "2026-12-19";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

/** Anwani za Kiswahili (kwa viungo ndani ya maandishi). */
const P = {
  stroop: "/majaribio/jaribio-la-stroop",
  schulte: "/majaribio/jedwali-la-schulte",
  reaction: "/majaribio/jaribio-la-mwitikio",
  speedReading: "/makala/kusoma-kwa-haraka",
  memoryArticle: "/makala/jinsi-ya-kuongeza-kumbukumbu",
  workingMemory: "/makala/kumbukumbu-ya-kufanyia-kazi",
};

export const SW_TESTS: TestPageContent[] = [
  // ───────────────────────── Jaribio la kumbukumbu ─────────────────────────
  {
    key: "memory-test",
    slug: "jaribio-la-kumbukumbu",
    name: "Jaribio la kumbukumbu",
    blurb: "Rudia tarakimu kwa mpangilio, kinyume au mfuatano wa visanduku. Jua uwezo wa kumbukumbu yako.",
    title: "Jaribio la kumbukumbu mtandaoni: la muda mfupi na la kazi",
    description:
      "Jaribio la kumbukumbu bure mtandaoni: kumbuka tarakimu kwa mpangilio au kinyume, au visanduku kwenye gridi, na ujue uwezo wa kumbukumbu yako ya muda mfupi.",
    h1: "Jaribio la kumbukumbu mtandaoni",
    lead:
      "Unaweza kushika tarakimu ngapi akilini? Jaribio hili la kumbukumbu linakuonyesha mfuatano, unaurudia, na unaofuata unaongezeka kwa kimoja. Chagua hali: tarakimu, tarakimu kinyume (jaribio la kumbukumbu ya kufanyia kazi) au mfuatano wa visanduku kwenye gridi.",
    sections: [
      {
        id: "linapima-nini",
        h2: "Jaribio hili la kumbukumbu linapima nini?",
        blocks: [
          {
            t: "p",
            text: "Jaribio linapima **uwezo wa kumbukumbu yako**: mfuatano mrefu zaidi unaoweza kurudia bila kosa mara tu baada ya kuuona. Kazi za aina hii ni kati ya za zamani zaidi katika saikolojia: kurudia tarakimu ni sehemu ya majaribio mengi ya kawaida ya utambuzi, na toleo la gridi linafuata wazo la jaribio la vitalu vya Corsi.",
          },
          {
            t: "table",
            head: ["Hali", "Inapima nini", "Kiwango cha kawaida kwa watu wazima"],
            rows: [
              ["**Tarakimu**", "Kumbukumbu ya muda mfupi: kushika na kurudia tarakimu", "takriban tarakimu 6–8"],
              ["**Tarakimu kinyume**", "Kumbukumbu ya kufanyia kazi: kushika na kugeuza", "takriban tarakimu 4–6"],
              ["**Mfuatano wa visanduku**", "Kumbukumbu ya kuona: mahali na mpangilio wake", "takriban visanduku 5–7"],
            ],
          },
        ],
      },
      {
        id: "linavyoendeshwa",
        h2: "Jaribio linaendeshwa vipi?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Chagua hali", text: "Tarakimu, tarakimu kinyume au gridi, kisha bonyeza «Anza»." },
              { title: "Tazama", text: "Tarakimu zinaonekana moja baada ya nyingine; kwenye gridi visanduku vinawaka kwa zamu." },
              { title: "Rudia", text: "Andika tarakimu (katika hali ya kinyume — kwa mpangilio wa nyuma) au gusa visanduku kwa mpangilio uleule." },
              { title: "Mrefu zaidi", text: "Kila jibu sahihi linaongeza kipengele kimoja. Umekosea? Una jaribio la pili kwa urefu uleule." },
              { title: "Uwezo wako", text: "Makosa mawili mfululizo yanamaliza jaribio. Matokeo ni mfuatano mrefu zaidi uliorudia bila kosa." },
            ],
          },
        ],
      },
      {
        id: "matokeo",
        h2: "Matokeo yako yanamaanisha nini?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "makadirio ya zamani ya Miller kwa tarakimu kwa mpangilio" },
              { value: "3–5", label: "vipengele kwa wakati mmoja — kwa mujibu wa tafiti za baadaye" },
              { value: "5–6", label: "vitalu katika jaribio la Corsi kwa watu wazima wenye afya" },
            ],
          },
          {
            t: "p",
            text: "Kwa miongo kadhaa kanuni ya George Miller ya «saba jumlisha au toa mbili» ilikuwa kipimo kikuu, na kweli watu wazima wengi hurudia tarakimu 6–8 kwa mpangilio. Tafiti za baadaye zilionyesha kwamba kikomo halisi kiko karibu na **vipengele 3–5**: tunafika saba kwa sababu tunarudia na kupanga tarakimu kwenye makundi akilini. Kukumbuka namba ya simu kama «0712 – 345 – 678» ndiyo hasa hivyo.",
          },
          {
            t: "p",
            text: "Uwezo wa kinyume kwa kawaida ni mfupi kwa kipengele kimoja hadi vitatu: kugeuza kunachukua sehemu ya uwezo. Kwenye gridi uwezo wa kuona ni mdogo kidogo kuliko wa tarakimu.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Matokeo ya mtandaoni yanatofautiana zaidi kuliko maabarani: usumbufu, ukubwa wa skrini na njia ya kuandika vina mchango. Kinachofaa zaidi ni mwelekeo wako mwenyewe — kwa mfano, kama matokeo ni bora asubuhi au baada ya usingizi mzuri.",
          },
        ],
      },
      {
        id: "muda-mfupi",
        h2: "Kumbukumbu ya muda mfupi: jinsi ya kukumbuka mfuatano mrefu",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Panga kwenye makundi", text: "Unganisha tarakimu mbili-mbili au tatu-tatu zinapoonekana. Tarakimu sita zinakuwa namba tatu za tarakimu mbili — kama kwenye namba ya simu." },
              { title: "Rudia kimoyomoyo", text: "Kurudia kwa mdundo akilini kunaweka mfuatano hai hadi ujibu." },
              { title: "Kwenye gridi ona umbo", text: "Badala ya visanduku kimoja kimoja, fuata njia wanayochora: mstari, zigizaga, kona." },
              { title: "Kinyume: geuza papo hapo", text: "Weka kila tarakimu mpya mbele ya ulizonazo: mwishoni mpangilio wa nyuma uko tayari." },
            ],
          },
          {
            t: "p",
            text: "Tofauti kati ya kumbukumbu ya muda mfupi na [kumbukumbu ya kufanyia kazi](" + P.workingMemory + ") tunaieleza katika makala tofauti.",
          },
        ],
      },
      {
        id: "kuongeza",
        h2: "Je, inawezekana kuongeza uwezo wa kumbukumbu?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "tarakimu: uwezo wa mwanafunzi mmoja baada ya saa zaidi ya 200 za mazoezi" },
              { value: "≈ 6", label: "herufi: uwezo wa herufi haukubadilika" },
            ],
          },
          {
            t: "p",
            text: "Katika utafiti maarufu, mwanafunzi aligeuza makundi ya tarakimu kuwa matokeo ya mbio aliyoyajua vizuri. Uwezo wake wa tarakimu ulipanda sana, lakini wa herufi ulibaki palepale. Tafiti za mazoezi ya ubongo zinaonyesha picha ileile: maendeleo ni halisi, **lakini kwa kiasi kikubwa yanabaki kwenye kile unachokifanyia mazoezi**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Kuna jaribio linalopima kumbukumbu ya picha (photographic memory).",
                fact: "Kwa watu wazima karibu hakuna ushahidi wa kuaminika wa kumbukumbu ya picha ya kweli. Watu wenye kumbukumbu ya ajabu karibu kila mara hutumia mbinu walizojifunza.",
              },
            ],
          },
          {
            t: "p",
            text: "Kwa umakini, jaribu [jedwali la Schulte](" + P.schulte + "); jinsi unavyostahimili usumbufu utaona kwenye [jaribio la Stroop](" + P.stroop + "). Kinachosaidia kumbukumbu kweli, soma katika makala kuhusu [jinsi ya kuongeza kumbukumbu](" + P.memoryArticle + ").",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Matokeo mazuri katika jaribio la kumbukumbu ni yapi?",
        a: "Watu wazima wengi hurudia tarakimu 6–8 kwa mpangilio na 4–6 kinyume. Kwenye gridi kwa kawaida visanduku 5–7. Matokeo yanategemea usingizi, msongo na umakini: fanya jaribio mara kadhaa na uangalie kiwango chako cha kawaida, si jaribio moja.",
      },
      {
        q: "Kuna tofauti gani kati ya kumbukumbu ya muda mfupi na ya kufanyia kazi?",
        a: "Kumbukumbu ya muda mfupi inashika taarifa kwa sekunde chache — kwa mfano, namba ya simu uliyoisikia sasa hivi. Kumbukumbu ya kufanyia kazi inakuwezesha pia kuitumia: kuigeuza, kuiunganisha, kuhesabu. Kurudia tarakimu kwa mpangilio ni kumbukumbu ya muda mfupi; kuzirudia kinyume ni kumbukumbu ya kufanyia kazi.",
      },
      {
        q: "Kuna jaribio la kumbukumbu ya kuona?",
        a: "Ndiyo: hali ya «Mfuatano wa visanduku» inapima kumbukumbu ya kuona. Visanduku vinawaka kimoja kimoja, nawe unavigusa kwa mpangilio uleule. Tofauti na tarakimu, hii inategemea kumbukumbu ya kuona na nafasi.",
      },
      {
        q: "Je, hili ni jaribio la shida ya akili (dementia)?",
        a: "Hapana. Hili ni zoezi fupi la udadisi na mazoezi, si kipimo cha kitabibu, na matokeo dhaifu ya siku moja karibu hayasemi chochote. Kama mabadiliko ya kumbukumbu yako au ya mtu wa karibu yanakutia wasiwasi, mwone daktari: kuna vipimo vilivyothibitishwa kwa kazi hiyo.",
      },
      {
        q: "Kuna jaribio la kumbukumbu ya picha?",
        a: "Kwa kweli hapana: kwa watu wazima karibu hakuna ushahidi wa kumbukumbu ya picha ya kweli. Kukumbuka picha kwa uwazi mkubwa (kumbukumbu ya eidetiki) kumeelezwa kwa watoto wachache, na kwa watu wazima karibu hakupatikani. Watu wenye kumbukumbu ya ajabu wanategemea mbinu walizojifunza, si «kamera kichwani».",
      },
      {
        q: "Naweza kuongeza uwezo wa kumbukumbu yangu?",
        a: "Kwa mazoezi na mbinu — ndiyo, lakini hasa kwa kile unachokifanyia mazoezi. Katika utafiti maarufu mwanafunzi mmoja, kwa saa zaidi ya 200, alipanga tarakimu kwenye matokeo ya mbio aliyoyajua na kupandisha uwezo wake kutoka takriban 7 hadi 80; kumbukumbu yake ya herufi ilibaki kwenye kiwango cha kawaida cha 6.",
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
      title: "Dakika chache za mazoezi ya kumbukumbu kila siku",
      body: "Programu ya Brainura ina michezo ya kumbukumbu inayokuwa migumu pamoja nawe, kama «Linganisha Kadi» na «Matriki ya Akili», pamoja na michezo mingine mifupi 25 ya umakini, kasi na mantiki. Bila matangazo.",
    },
    updated: U,
  },

  // ───────────────────────── Jaribio la Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "jaribio-la-stroop",
    name: "Jaribio la Stroop",
    blurb: "Chagua rangi ya wino, si neno. Pima athari yako ya Stroop.",
    title: "Jaribio la Stroop mtandaoni: pima athari yako ya Stroop",
    description:
      "Fanya jaribio la Stroop (Stroop test) mtandaoni: chagua rangi ya wino, si neno. Athari yako ya Stroop kwa milisekunde na kwa nini kusoma kunakuzuia.",
    h1: "Jaribio la Stroop mtandaoni",
    lead:
      "Jina la rangi linaonekana kwenye skrini, limeandikwa kwa wino wa rangi. Bonyeza **rangi ya wino**, si neno ulilosoma. Jaribio hili linaonekana rahisi — hadi neno na rangi vinapopingana.",
    sections: [
      {
        id: "linavyofanya-kazi",
        h2: "Jaribio la Stroop linafanya kazi vipi: maneno na rangi",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "maneno, moja baada ya jingine" },
              { value: "4", label: "rangi: nyekundu, kijani, bluu, njano" },
              { value: "½", label: "ya maneno rangi yake inalingana na maana" },
            ],
          },
          {
            t: "p",
            text: "Katika nusu ya maneno maana na rangi ni moja (**yanayolingana**), katika nusu nyingine — hapana (**yasiyolingana**). Bonyeza kitufe cha rangi ya wino au herufi N, K, B au J kwenye kibodi.",
          },
          {
            t: "table",
            caption: "Matokeo yako",
            head: ["Kipimo", "Maana yake"],
            rows: [
              ["Yanayolingana", "Muda wa wastani kwa maneno yanayolingana"],
              ["Yasiyolingana", "Muda wa wastani kwa maneno yasiyolingana"],
              ["**Athari ya Stroop**", "Tofauti kati yake: gharama ya mwingiliano"],
              ["Usahihi", "Sehemu ya majibu sahihi; muda unahesabiwa kwa majibu sahihi tu"],
            ],
          },
        ],
      },
      {
        id: "mfano",
        h2: "Jinsi ya kusoma matokeo: mfano",
        blocks: [
          {
            t: "table",
            caption: "Mfano (namba za kubuni)",
            head: ["Kipimo", "Namba", "Maana yake"],
            rows: [
              ["Yanayolingana", "640 ms", "Haraka: neno na rangi vinasema kitu kimoja"],
              ["Yasiyolingana", "780 ms", "Polepole zaidi: neno linakuzuia"],
              ["**Athari ya Stroop**", "140 ms", "780 − 640: gharama ya mwingiliano"],
              ["Usahihi", "96%", "Karibu bila makosa: muda unaweza kulinganishwa"],
            ],
            note: "Ni mfano wa kubuni kwa ajili ya maelezo. Namba zako zinategemea kifaa, wakati wa siku na uchovu: linganisha majaribio yako mwenyewe tu.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Jaribio halipimi akili (IQ) wala halitoi utambuzi wa ugonjwa. Linaonyesha tu jinsi kusoma kwa mazoea kunavyokuzuia katika kazi hii.",
          },
        ],
      },
      {
        id: "athari-ya-stroop",
        h2: "Kwa nini ni vigumu hivi: athari ya Stroop",
        blocks: [
          {
            t: "p",
            text: "Mtu anayesoma vizuri husoma bila kufikiri: huwezi kutazama neno unalolijua bila kulisoma. Kutaja rangi ni hatua ya makusudi. Njia hizo mbili zinapoelekea majibu tofauti, neno ulilosoma linagongana na rangi unayopaswa kutaja, na kutatua mgongano huo kunachukua muda. Hiki ndicho kinachotokea unapoona neno «NYEKUNDU» limeandikwa kwa wino wa bluu.",
          },
          {
            t: "table",
            head: ["Maelezo", "Wazo"],
            rows: [
              ["**Kasi ya uchakataji**", "Maneno yanachakatwa haraka kuliko rangi na yanafika kwanza"],
              ["**Mazoea (automaticity)**", "Kusoma kunahitaji umakini mdogo kuliko kutaja rangi na kunatokea kwa nafsi yake"],
              ["**Mifano ya kisasa**", "Inaunganisha mawazo yote mawili: njia yenye nguvu zaidi, iliyozoeleka zaidi inaingilia hadi umakini uizuie"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Jaribio la asili la mwaka 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "maneno kwenye kila kadi katika jaribio la asili" },
              { value: "≈ 74%", label: "muda wa ziada maneno yanapopingana, ukilinganisha na miraba ya rangi" },
              { value: "≈ 400", label: "tafiti katika mapitio ya mwaka 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop alilinganisha jinsi washiriki walivyotaja haraka rangi ya wino wa maneno yanayopingana na rangi ya miraba ya kawaida ya rangi. Kusoma maneno kwa sauti, kwa upande mwingine, karibu hakukuathiriwa na rangi ya wino. Kiini cha athari kiko katika **kutolingana huku**: mchakato wa mazoea unavuruga ule unaodhibitiwa, si kinyume chake.",
          },
        ],
      },
      {
        id: "linapima-nini",
        h2: "Kazi ya Stroop inapima nini?",
        blocks: [
          {
            t: "p",
            text: "Kazi ya Stroop inatenga uwezo wa kuzuia mazoea yenye nguvu, na imekuwa kipimo cha kawaida cha **kujizuia** (inhibition). Kujizuia, pamoja na kumbukumbu ya kufanyia kazi na unyumbufu wa akili, ni mojawapo ya kazi kuu za kiutendaji za ubongo. Matoleo ya kazi hii yanatumika katika tafiti za maeneo haya:",
          },
          { t: "ul", items: ["umakini", "uzee", "uchovu", "kujua lugha mbili"] },
          {
            t: "callout",
            kind: "warning",
            text: "Wataalamu hutumia matoleo yaliyosanifishwa na kadi zilizochapishwa kama sehemu ya uchunguzi mpana zaidi. Jaribio la mtandaoni halitathmini chochote, lakini ni njia ya wazi ya kuhisi jinsi umakini wako unavyofanya kazi.",
          },
        ],
      },
      {
        id: "kuboresha",
        h2: "Jinsi ya kuboresha matokeo",
        blocks: [
          {
            t: "p",
            text: "Kwa mazoezi, tofauti kati ya maneno yanayolingana na yasiyolingana kwa kawaida hupungua. Mbinu mbili huwasaidia wengi:",
          },
          {
            t: "ul",
            items: [
              "**Lainisha macho** ili uone doa la rangi, si neno.",
              "**Taja rangi kimoyomoyo** — kabla neno halijaingia akilini.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kasi na usahihi vinashindana, angalia vyote viwili. Athari ndogo yenye makosa mengi si matokeo bora.",
          },
          {
            t: "p",
            text: "Kwa utafutaji wa kuona jaribu pia [jedwali la Schulte](" + P.schulte + "), na kwa kasi tupu [jaribio la mwitikio](" + P.reaction + "). Katika programu ya Brainura, «Jaribio la Stroop» ni mmoja wa michezo mifupi 27 ambayo kiwango chake kinakufuata.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Athari ya Stroop ni nini?",
        a: "Ni kuchelewa kunakotokea maana ya neno inapopingana na rangi lililoandikwa. Kutaja rangi ya neno «NYEKUNDU» lililoandikwa kwa wino wa bluu kunachukua muda zaidi na husababisha makosa mara nyingi zaidi kuliko neno linalolingana na rangi yake.",
      },
      {
        q: "Jaribio la Stroop ni nini?",
        a: "Ni kazi ambayo unataja au kubonyeza rangi ya wino haraka iwezekanavyo, bila kujali maana ya jina la rangi. Hasa inapima uwezo wa kuzuia mwitikio wa mazoea (kusoma) na kuachia nafasi kile kinachotakiwa (kutaja rangi), yaani kujizuia — mojawapo ya kazi za kiutendaji za ubongo.",
      },
      {
        q: "Kazi hii inapima nini hasa?",
        a: "Umakini wa kuchagua na kujizuia: jinsi unavyolenga kinachotakiwa na kuzuia kusoma kwa mazoea. Matokeo ni gharama ya mwingiliano — tofauti ya muda kati ya maneno yasiyolingana na yanayolingana.",
      },
      {
        q: "Matokeo mazuri ni yapi?",
        a: "Karibu kila mtu huchelewa kwenye maneno yasiyolingana, kwa hiyo tofauti chanya ni kawaida. Tofauti ndogo pamoja na usahihi wa juu inaonyesha unakabiliana vizuri na mwingiliano. Matokeo yanatofautiana sana kati ya majaribio: linganisha kadhaa kwenye kifaa kimoja.",
      },
      {
        q: "Nani aligundua athari ya Stroop?",
        a: "Mwanasaikolojia wa Marekani John Ridley Stroop alichapisha majaribio yake maarufu mwaka 1935 katika tasnifu yake ya uzamivu. Ilikuwa tayari inajulikana kwamba kutaja rangi ni polepole kuliko kusoma neno; Stroop alionyesha jinsi maneno yanayopingana yanavyochelewesha kutaja rangi.",
      },
      {
        q: "Naweza kufanya jaribio hili kama ni vigumu kwangu kutofautisha rangi?",
        a: "Unaweza kujaribu, lakini kama baadhi ya rangi nne ni vigumu kuzitofautisha, matokeo yatapima uwezo wako wa kuona rangi, si athari ya Stroop. Kukusaidia, majina ya rangi yameandikwa kwenye vitufe.",
      },
      {
        q: "Je, hiki ni kipimo cha kitabibu au cha utambuzi wa ugonjwa?",
        a: "Hapana. Wataalamu hutumia matoleo yaliyosanifishwa ya kazi ya Stroop kama sehemu ya uchunguzi mpana. Toleo hili la mtandaoni ni la udadisi na mazoezi; matokeo hayasemi chochote kuhusu afya yako.",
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
      title: "Cheza Stroop kila siku",
      body: "Katika programu ya Brainura, mchezo wa «Jaribio la Stroop» unakuwa mgumu pamoja nawe, na michezo mingine mifupi 26 ya kumbukumbu, umakini na mantiki inakusubiri. Bila matangazo.",
    },
    updated: U,
  },

  // ───────────────────────── Jaribio la mwitikio ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "jaribio-la-mwitikio",
    name: "Jaribio la mwitikio",
    blurb: "Gusa mara tu eneo linapogeuka kijani. Majaribio matano na muda wako wa wastani wa mwitikio kwa milisekunde.",
    title: "Jaribio la mwitikio mtandaoni: pima muda wako wa mwitikio",
    description:
      "Jaribio la mwitikio (reaction time test) bure mtandaoni: bofya mara tu eneo linapogeuka kijani na upime muda wako wa mwitikio kwa milisekunde. Kawaida ni ipi?",
    h1: "Jaribio la mwitikio mtandaoni",
    lead:
      "Subiri eneo ligeuke kijani, kisha bofya haraka iwezekanavyo (au gusa skrini, au bonyeza kitufe cha nafasi). Baada ya majaribio matano, jaribio hili la mwitikio (reaction time test) linakuonyesha muda wako wa wastani kwa milisekunde. Ni bure, hakuna kujisajili.",
    sections: [
      {
        id: "linavyofanya-kazi",
        h2: "Jaribio la mwitikio linafanya kazi vipi?",
        blocks: [
          { t: "p", text: "Hili ni jaribio la **mwitikio rahisi**: ishara moja, jibu moja." },
          {
            t: "steps",
            items: [
              { title: "Anza", text: "Bofya eneo: linageuka jekundu." },
              { title: "Subiri", text: "Sekunde 1.5–4.5: huwezi kukisia ni lini." },
              { title: "Bofya likiwa kijani", text: "Muda unaanza eneo linapogeuka kijani na unasimama kwa kubofya, kugusa au kitufe." },
              { title: "Mara tano", text: "Utaona kila matokeo, jaribio la haraka zaidi na la polepole zaidi, na wastani." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kwa matokeo ya haki angalia **wastani**, si mbofyo mmoja mmoja: mbofyo mmoja mzuri hausemi kitu, lakini majaribio matano mfululizo yanasawazisha bahati. Wastani wako bora unahifadhiwa kwenye kivinjari hiki.",
          },
        ],
      },
      {
        id: "kawaida",
        h2: "Muda wa mwitikio wa binadamu: kawaida ni ipi?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "kwa mwanga, maabarani" },
              { value: "≈ 160 ms", label: "kwa sauti, maabarani" },
              { value: "250–350 ms", label: "kawaida katika majaribio ya kivinjari" },
            ],
          },
          {
            t: "p",
            text: "Muda wa mwitikio wa binadamu umepimwa kwa zaidi ya miaka 150. Mapitio yanayojumlisha tafiti za maabara yanatoa takriban 190 ms kwa mwanga na takriban 160 ms kwa sauti kwa wanafunzi wa vyuo vikuu; namba hizi zilipimwa kwa vifaa visivyoongeza karibu ucheleweshaji wowote.",
          },
          {
            t: "p",
            text: "Jaribio la mtandaoni daima linaonyesha zaidi. Skrini ya 60 Hz inachora picha mpya kila ms 16.7 tu, kivinjari kinahitaji muda kuonyesha kijani, na kipanya, kibodi na hasa skrini ya kugusa vinaongeza ucheleweshaji wao. Kwa mtu mmoja, tofauti kati ya vifaa viwili inaweza kuwa ms 30–60.",
          },
          {
            t: "table",
            head: ["Wastani katika jaribio hili", "Kwa kawaida unamaanisha nini"],
            rows: [
              ["Chini ya 200 ms", "Haraka sana, au vifaa vya kasi sana (kipanya cha waya, skrini ya masafa ya juu)"],
              ["200–250 ms", "Mwitikio wa haraka"],
              ["250–350 ms", "Kiwango cha kawaida kwa majaribio ya kivinjari"],
              ["Zaidi ya 350 ms", "Polepole kuliko kawaida: mara nyingi simu, uchovu au umakini uliotawanyika"],
            ],
            note: "Hiki ni kielelezo, si kawaida ya kitabibu. Jaribio halichukui nafasi ya uchunguzi wa daktari: matokeo hayasemi chochote kuhusu afya yako.",
          },
        ],
      },
      {
        id: "mwanga-sauti",
        h2: "Mwanga au sauti: tunaitikia kipi haraka zaidi?",
        blocks: [
          {
            t: "p",
            text: "Tunaitikia sauti haraka kuliko mwanga: maabarani takriban 160 ms dhidi ya 190 ms. Ndiyo sababu jaribio lenye ishara ya sauti daima linatoa namba bora kuliko la kuona, na matokeo ya majaribio tofauti hayawezi kulinganishwa moja kwa moja.",
          },
          {
            t: "p",
            text: "Hapa ishara ni ya kuona: rangi ya eneo inabadilika. Kwa hiyo skrini, umbali wa kutazama na mwanga wa chumba pia vinaathiri matokeo.",
          },
        ],
      },
      {
        id: "vinavyoathiri",
        h2: "Ni nini kinachoathiri muda wa mwitikio?",
        blocks: [
          {
            t: "table",
            head: ["Kigezo", "Athari"],
            rows: [
              ["**Usingizi**", "Kukosa usingizi kunapunguza kasi ya mwitikio kwa uhakika, kunaufanya usiwe imara na kuleta mapengo ya umakini."],
              ["**Umri**", "Uchambuzi wa maelfu ya watu wazima nchini Uingereza ulionyesha kwamba mwitikio rahisi unarefuka taratibu kadri umri unavyoongezeka, na tofauti kati ya watu zinaongezeka."],
              ["**Umakini**", "Kuvurugwa, simu inayotetemeka au mfululizo mrefu vinagharimu milisekunde."],
              ["**Kujipasha moto**", "Majaribio ya kwanza ya mfululizo kwa kawaida ndiyo ya polepole zaidi."],
              ["**Kifaa**", "Masafa ya kusasisha skrini, ucheleweshaji wa kuingiza na mzigo wa kivinjari."],
            ],
          },
        ],
      },
      {
        id: "rahisi-chaguo",
        h2: "Mwitikio rahisi na wa kuchagua: aina za majaribio ya mwitikio",
        blocks: [
          {
            t: "table",
            head: ["Kazi", "Ubongo unapaswa kufanya nini", "Mfano"],
            rows: [
              ["**Rahisi**", "Kuona ishara moja na kutoa jibu moja", "Jaribio hili"],
              ["**Ya kuchagua**", "Kuchagua jibu moja kati ya kadhaa: kadri chaguo zinavyoongezeka, muda wa uamuzi unarefuka (sheria ya Hick, 1952)", "Kitufe tofauti kwa kila rangi"],
              ["**Yenye mwingiliano**", "Pamoja na hayo, kuzuia mwitikio wa mazoea ulio sio sahihi", "[Jaribio la Stroop](" + P.stroop + ")"],
            ],
          },
        ],
      },
      {
        id: "vidokezo",
        h2: "Vidokezo vya matokeo ya haki",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kuwa tayari", text: "Weka kidole kwenye kitufe cha kipanya, padi ya kugusa au kitufe cha nafasi." },
              { title: "Punguza mzigo wa kompyuta", text: "Funga vichupo vizito na uzime hali ya kuokoa nishati kwenye kompyuta mpakato." },
              { title: "Jipashe moto", text: "Fanya mfululizo mmoja wa majaribio, hesabu miwili-mitatu inayofuata tu." },
              { title: "Linganisha kwa haki", text: "Na matokeo yako ya awali kwenye kifaa kilekile tu." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Na muda wa mwitikio ukiendesha gari?",
            text: "Wakati wa kuhesabu umbali wa kusimama, muda wa mwitikio kwa kawaida huchukuliwa kuwa takriban sekunde moja. Hili halipingani na ms 250 za jaribio hili: barabarani lazima kwanza uone hatari usiyoitarajia, uitambue, uamue kufunga breki na usogeze mguu kwenye pedali. Hapa kidole chako kiko tayari kikisubiri ishara moja unayoijua.",
          },
        ],
      },
      {
        id: "kuboresha",
        h2: "Je, mwitikio unaweza kuboreshwa?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Anayefanya mazoezi ya mwitikio kwenye mchezo anakuwa haraka katika kila kitu.",
                fact: "Unakuwa haraka katika kazi unayoifanyia mazoezi. Ushahidi kwamba hilo linahamia kwenye ujuzi tofauti sana wa kila siku ni dhaifu zaidi.",
              },
            ],
          },
          {
            t: "p",
            text: "Msingi wa kuaminika wa mwitikio wa haraka ni usingizi, mazoezi ya mwili ya mara kwa mara na usumbufu mdogo. Kama unapenda changamoto za aina hii, programu ya Brainura ina mchezo wa «Mwitikio» na michezo mingine mifupi 26 ya kumbukumbu, umakini, kasi na mantiki; ugumu unajirekebisha kwako.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Muda mzuri wa mwitikio ni ms ngapi?",
        a: "Katika jaribio la kivinjari kama hili, wastani chini ya 250 ms unachukuliwa kuwa wa haraka, na watu wengi wako kati ya 250–350 ms. Kwa kuwa kifaa kinaongeza ucheleweshaji wake, namba hii inafaa zaidi kulinganisha matokeo yako mwenyewe kwa skrini na kipanya kilekile.",
      },
      {
        q: "Muda wa wastani wa mwitikio wa binadamu ni upi?",
        a: "Katika tafiti za maabara kwa vifaa maalum, mwitikio rahisi wa kuona kwa vijana wazima ni takriban 190–250 ms; mwitikio kwa sauti kwa kawaida ni wa haraka kidogo kuliko kwa mwanga. Katika majaribio ya kivinjari namba ni kubwa zaidi kwa sababu ya ucheleweshaji wa skrini na wa kuingiza.",
      },
      {
        q: "Muda wa mwitikio na kasi ya mwitikio ni kitu kimoja?",
        a: "Katika mazungumzo ya kila siku, ndiyo: vyote vinamaanisha muda kutoka ishara hadi jibu. Lakini «kasi ya mmenyuko» inatumika pia katika kemia, ambako inahusu jinsi mmenyuko wa kikemikali unavyoenda haraka. Ukurasa huu unapima tu jinsi mtu anavyoitikia ishara haraka.",
      },
      {
        q: "Kwa nini mwitikio wangu ni wa polepole kwenye simu?",
        a: "Skrini ya kugusa na onyesho la simu janja vinaongeza ucheleweshaji kati ya rangi kubadilika na mguso kurekodiwa. Namba za chini kabisa hupatikana kwenye kompyuta yenye kipanya cha waya na skrini ya masafa ya juu.",
      },
      {
        q: "Je, tunakuwa wa polepole kadri tunavyozeeka?",
        a: "Kwa wastani, ndiyo. Tafiti kubwa zinaonyesha kwamba mwitikio rahisi unarefuka taratibu katika utu uzima, waziwazi zaidi uzeeni, na tofauti kati ya watu ni kubwa.",
      },
      {
        q: "Je, hiki ni kipimo cha kitabibu cha reflexes?",
        a: "Hapana. Reflexes zinazopimwa na madaktari (kwa mfano ile ya goti) huchunguza mfumo wa neva — ni kitu tofauti kabisa. Ukurasa huu unapima tu jinsi unavyoitikia ishara haraka.",
      },
      {
        q: "Itakuwaje nikibofya mapema?",
        a: "Jaribio halihesabiwi na raundi inarudiwa. Muda wa kusubiri kabla ya kijani ni wa bahati nasibu (sekunde 1.5–4.5), kwa hiyo kujaribu kukisia wakati hakusaidii.",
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
      title: "Fanya mazoezi ya mwitikio kila siku",
      body: "Programu ya Brainura ina mchezo wa «Mwitikio» na michezo mingine mifupi 26 ya kumbukumbu, umakini na mantiki. Dakika tano kwa siku, bila matangazo.",
    },
    updated: U,
  },

  // ───────────────────────── Jedwali la Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "jedwali-la-schulte",
    name: "Jedwali la Schulte",
    blurb: "Tafuta namba kutoka 1 hadi 25 kwa mpangilio. Zoezi la zamani la umakini na utafutaji wa kuona.",
    title: "Jedwali la Schulte mtandaoni: zoezi la umakini bure",
    description:
      "Jedwali la Schulte (Schulte table) mtandaoni: tafuta namba kwa mpangilio kwenye gridi za 3×3 hadi 7×7 na upime muda. Ni nini, jinsi ya kufanya mazoezi na mpango wa wiki.",
    h1: "Jedwali la Schulte mtandaoni",
    lead:
      "Tafuta namba kutoka 1 hadi 25 kwa mpangilio, haraka iwezekanavyo: chagua ukubwa wa jedwali (Schulte table), bonyeza «Anza» na uguse namba moja baada ya nyingine. Makosa yanahesabiwa, lakini hayasimamishi saa.",
    sections: [
      {
        id: "ni-nini",
        h2: "Jedwali la Schulte ni nini?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "jedwali la kawaida, namba 1 hadi 25" },
              { value: "3×3 – 7×7", label: "ukubwa uliopo kwenye ukurasa huu" },
              { value: "≈ dak. 5", label: "kwa siku zinatosha kabisa" },
            ],
          },
          {
            t: "p",
            text: "Ni mraba ambao namba zimetawanywa kwa bahati nasibu, na kazi ni kuzitafuta kwa mpangilio wa kupanda. Jedwali limepewa jina la daktari wa akili wa Ujerumani Walter Schulte, na mwanzoni liliundwa kuchunguza umakini: kuona jinsi mtu anavyoingia kazini haraka, kama anadumisha kasi, na uchovu unaanza lini.",
          },
          {
            t: "p",
            text: "Leo jedwali linatumika zaidi kwa mazoezi: katika kozi za kusoma kwa haraka wanatarajia lifundishe macho kushika zaidi kwa mtazamo mmoja, na wengi hulitumia kama kujipasha moto kwa umakini kabla ya kazi au masomo.",
          },
        ],
      },
      {
        id: "jinsi-ya-kufanya",
        h2: "Jinsi ya kufanya mazoezi kwa jedwali hili: hatua kwa hatua",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Chagua gridi", text: "Kuanzia, 3×3 au 4×4 inatosha; ukubwa wa kawaida ni 5×5." },
              { title: "Bonyeza «Anza»", text: "Namba zinaonekana na muda unaanza." },
              { title: "Gusa kwa mpangilio", text: "Kwanza 1, kisha 2, 3 na kuendelea hadi ya mwisho. Namba zilizopatikana zinafifia." },
              { title: "Angalia matokeo", text: "Kwenye namba ya mwisho saa inasimama na unaona muda wako na makosa." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Macho katikati",
            text: "Kwenye gridi zenye pande shufwa (4×4, 6×6), nukta ndogo nyekundu inaonyesha katikati; kwenye zenye pande witiri, katikati ni kisanduku cha kati. Weka macho hapo na utafute namba inayofuata kwa kuona kwa pembeni, badala ya kukagua kisanduku kimoja kimoja.",
          },
        ],
      },
      {
        id: "mpango-wa-wiki",
        h2: "Jinsi ya kufanya mazoezi: mpango rahisi wa wiki",
        blocks: [
          {
            t: "table",
            head: ["Siku", "Unafanya nini", "Kwa nini"],
            rows: [
              ["1–2", "Majedwali mawili-matatu ya 4×4 bila haraka", "Kupata mdundo: katikati, macho, mpangilio"],
              ["3–4", "Majedwali matatu ya 5×5", "Ukubwa wa kawaida, rekodi yako ya kwanza"],
              ["5", "Moja la 5×5 na moja la 6×6", "Kuhakikisha maendeleo si bahati"],
              ["6–7", "Matatu hadi matano ya 5×5 wakati wowote", "Kulinganisha asubuhi na jioni"],
            ],
            note: "Huu ni mfano, si sheria: kufanya mara kwa mara ni muhimu kuliko idadi ya majedwali.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Makosa ya kawaida",
            text: "Kukimbizana na muda kwa gharama ya usahihi, kutazama kila namba peke yake badala ya kutumia kuona kwa pembeni, na kuendelea wakati uchovu tayari unaharibu matokeo.",
          },
        ],
      },
      {
        id: "kuona-kwa-pembeni",
        h2: "Mazoezi ya kuona kwa pembeni: ili uwe haraka zaidi",
        blocks: [
          {
            t: "ul",
            items: [
              "**Legeza macho.** Kuruka kutoka kisanduku hadi kisanduku ni polepole; kutazama katikati kwa upole kunakusaidia kuona namba za pembeni.",
              "**Kwanza pitia jedwali lote.** Kabla ya kutafuta 1, pitisha macho kwenye visanduku vyote: sehemu ya mahali itakumbukwa yenyewe.",
              "**Dumisha kasi sawa.** Haraka inaleta makosa na kutafuta namba ulizokwisha gusa. Kwanza usahihi, kasi itakuja yenyewe.",
              "**Ikiwa rahisi, hamia gridi kubwa.** 5×5 ikienda vizuri, jaribu 6×6 na 7×7.",
              "**Simama wakati bado unaendelea.** Majedwali matatu hadi matano yanatosha; muda ukianza kurefuka tena, ni ishara ya kusimama.",
            ],
          },
          {
            t: "p",
            text: "Kama unafanya mazoezi kwa ajili ya [kusoma kwa haraka](" + P.speedReading + "), soma pia tafiti zinasema nini: kuona kwa pembeni kuna mipaka ambayo haipanuki kwa mazoezi.",
          },
        ],
      },
      {
        id: "nyekundu-nyeusi",
        h2: "Jedwali jekundu na jeusi la Gorbov na matoleo mengine",
        blocks: [
          {
            t: "table",
            head: ["Toleo", "Linavyofanya kazi", "Linatoa nini"],
            rows: [
              ["**Herufi**", "Alfabeti badala ya namba", "Mpangilio mpya wa kutafuta"],
              ["**Kinyume**", "Kutoka 25 hadi 1", "Linavunja mazoea ya kuhesabu mbele"],
              ["**Jedwali jekundu na jeusi** (Gorbov-Schulte)", "Namba za rangi mbili: nyeusi kwa kupanda, nyekundu kwa kushuka, kwa zamu", "Kuhamisha umakini kati ya kazi mbili"],
            ],
          },
          {
            t: "p",
            text: "Jedwali jekundu na jeusi la Gorbov linachukuliwa kuwa gumu zaidi kuliko la kawaida: unashika hesabu mbili kwa wakati mmoja, na hilo lenyewe ni zoezi la umakini unaonyumbulika. Matoleo haya yana maana pale jedwali la kawaida linapokuwa rahisi.",
          },
        ],
      },
      {
        id: "faida",
        h2: "Jedwali hili linasaidia nini, na nini halisaidii?",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Linasaidia",
              items: ["Kupata namba kwenye jedwali haraka zaidi na zaidi", "Kujipasha moto kwa umakini kwa muda mfupi na kwa uaminifu", "Kuona jinsi usingizi na uchovu vinavyoathiri umakini"],
            },
            bad: {
              title: "Halisaidii (kwa ushahidi wa leo)",
              items: ["Kusoma haraka zaidi kwa uelewa uleule", "Umakini bora nje ya jedwali, katika maisha ya kila siku"],
            },
          },
          {
            t: "p",
            text: "Mapitio yanayojumlisha tafiti za kusoma yanaonyesha kwamba mazoezi ya macho hayakuwezeshi kusoma haraka zaidi bila kupoteza uelewa. Mapitio ya tafiti za mazoezi ya ubongo pia yaligundua kwamba maendeleo kwa kiasi kikubwa yanabaki kwenye kazi iliyofanyiwa mazoezi. Kwa hiyo litazame jedwali hili kama zoezi la umakini, si njia ya mkato ya kusoma kwa haraka.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Zoezi jingine la umakini",
            text: "Jaribio la Stroop: chagua rangi ya wino, si neno, na uhisi jinsi kusoma kwa mazoea kunavyokuzuia.",
            button: "Nenda kwenye jaribio",
          },
          {
            t: "p",
            text: "Kasi tupu unaweza kuipima kwa [jaribio la mwitikio](" + P.reaction + ").",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Jedwali la Schulte ni nini?",
        a: "Ni jedwali la mraba lenye namba 1 hadi 25 zilizopangwa kwa bahati nasibu (la kawaida ni 5×5). Unapaswa kutafuta na kuonyesha namba kwa mpangilio wa kupanda haraka iwezekanavyo. Linatumika kufanya mazoezi ya umakini, utafutaji wa kuona na kuona kwa pembeni.",
      },
      {
        q: "Linatumika kwa ajili ya nini?",
        a: "Hasa linafanyisha mazoezi utafutaji wa kuona na umakini wa muda mrefu: unajifunza kupata haraka unachohitaji kati ya namba zinazofanana. Mara nyingi husemwa kwamba linapanua uwanja wa kuona, lakini hakuna ushahidi wa kuaminika wa hilo. Ni kweli zaidi kusema: ni mazoezi ya kazi hii.",
      },
      {
        q: "Muda mzuri kwa jedwali la 5×5 ni upi?",
        a: "Hakuna kawaida ya pamoja kwa matoleo ya mtandaoni: muda unategemea kifaa chako, ukubwa wa gridi na jinsi unavyogusa. Katika mazoezi ya kwanza matokeo kwa kawaida yanaboreka haraka, kwa hiyo angalia rekodi yako mwenyewe, si za wengine.",
      },
      {
        q: "Nifanye mazoezi kiasi gani kwa siku?",
        a: "Majedwali machache, takriban dakika 5 kwa siku, yanatosha. Vipindi vifupi vya mara kwa mara vinafanya kazi vizuri kuliko kimoja kirefu; uchovu ukianza, muda unaacha kuboreka.",
      },
      {
        q: "Je, jedwali la Schulte linasaidia kusoma kwa haraka?",
        a: "Katika kozi za kusoma kwa haraka linatumika ili macho yashike zaidi kwa mtazamo mmoja. Watafiti wa usomaji wana shaka: jedwali peke yake haliharakishi kusoma kwa uelewa uleule. Ni zoezi la umakini, si njia ya mkato ya kusoma kwa haraka.",
      },
      {
        q: "Nisogeze macho au niyaweke katikati?",
        a: "Ushauri wa jadi ni kuweka macho karibu na katikati na kutafuta namba kwa kuona kwa pembeni. Anza kwa utafutaji huru, na kadri unavyokuwa haraka, jaribu kuyatuliza macho katikati.",
      },
      {
        q: "Jedwali jekundu na jeusi ni nini?",
        a: "Ni toleo gumu zaidi lenye namba za rangi mbili (jedwali la Gorbov-Schulte). Unaonyesha namba nyeusi kwa mpangilio wa kupanda na nyekundu kwa kushuka, kwa zamu — yaani unahama kila wakati kati ya kazi mbili.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Zoezi hili kila siku, mfukoni mwako",
      body: "Katika programu ya Brainura, mchezo wa «Jedwali la Schulte» unakua pamoja nawe kiwango kwa kiwango, na kuna michezo mingine mifupi 26 ya kumbukumbu, umakini na mantiki. Bila matangazo.",
    },
    updated: U,
  },
];
