// Makala kwa Kiswahili, sehemu ya pili (19.12.2026): kumbukumbu ya kufanyia kazi, athari ya Dunning-Kruger, mbinu ya Pomodoro.
// Viini — docs/growth/seo/pages/learn/<key>.sw.md. Ukweli na vyanzo ni sawa na EN.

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

export const SW_ARTICLES_2: Article[] = [
  // ───────────────────────── Kumbukumbu ya kufanyia kazi (working memory) ─────────────────────────
  {
    key: "working-memory",
    slug: "kumbukumbu-ya-kufanyia-kazi",
    name: "Kumbukumbu ya kufanyia kazi",
    blurb: "Kumbukumbu ya kufanyia kazi ni nini, mfano wa Baddeley unaielezaje na inabeba kiasi gani.",
    title: "Kumbukumbu ya kufanyia kazi (working memory): ni nini?",
    description:
      "Kumbukumbu ya kufanyia kazi (working memory) ni karatasi ya rasimu ya akili: unashika vitu vichache kwa sekunde chache na kuvifanyia kazi. Mfano wa Baddeley, uwezo na tofauti na ya muda mfupi.",
    h1: "Kumbukumbu ya kufanyia kazi ni nini na inafanyaje kazi?",
    cluster: "kumbukumbu ya kufanyia kazi · working memory · kumbukumbu ya muda mfupi",
    lead:
      "Kumbukumbu ya kufanyia kazi (working memory) ni meza ndogo ya kazi kichwani mwako. Unashika taarifa juu yake kwa sekunde chache huku ukiifanyia kitu: kuhesabu akilini, kufuata maelekezo ya ramani ya simu, kutopoteza uzi wa mazungumzo. Inabeba vitu vichache, lakini karibu kila unachokifikiria kinapita hapo.",
    takeaways: [
      "**Meza hii ndogo** inashika taarifa kidogo kwa sekunde chache na kukuwezesha kuifanyia kazi. Kumbukumbu ya muda mfupi inashika tu; ya kufanyia kazi inashika na kuchakata.",
      "Maelezo maarufu zaidi ni **mfano wa Baddeley na Hitch**: «msimamizi mkuu» anaongoza umakini, hifadhi tofauti zinashika sauti na maneno, picha na mahali, na kihifadhi cha matukio kinaunganisha vyote.",
      "Uwezo ni mdogo: namba ya zamani ni **vipengele 7 ± 2**, tafiti mpya zinapata **takriban vipande 4** vyenye maana.",
      "Mazoezi ya kazi kama hizi yanakuboresha kwenye kazi hizo hasa. Ushahidi kwamba yanaongeza akili (IQ) au mafanikio shuleni karibu haupo.",
      "Unataka kujipima? Hali ya «tarakimu kinyume» kwenye [jaribio la kumbukumbu](/majaribio/jaribio-la-kumbukumbu) ndiyo kazi ya kawaida kwa hilo.",
    ],
    sections: [
      {
        id: "ni-nini",
        h2: "Kumbukumbu ya kufanyia kazi ni nini? Kwa lugha rahisi",
        blocks: [
          {
            t: "p",
            text: "Ni sehemu ya kumbukumbu yako unayoitumia kufikiri. Ukisoma sentensi hii hadi mwisho na bado ukakumbuka ilivyoanza, hiyo ndiyo «meza» hii ikifanya kazi. Ndivyo ilivyo kukumbuka namba ya simu kuanzia unapoisikia hadi unapoipiga.",
          },
          {
            t: "p",
            text: "Dhana hii kwa maana ya leo ilipendekezwa na wanasaikolojia wa Uingereza **Alan Baddeley na Graham Hitch** mwaka 1974. Wazo lao lilikuwa hili: ubongo haukumbuki tu kwa muda mfupi, bali unashika taarifa «wazi» kwa ajili ya kufikiri, kuelewa na kujifunza. Ndiyo maana mara nyingi inafananishwa na **karatasi ya rasimu** au **meza ya kazi**.",
          },
          { t: "h3", text: "Mifano kutoka maisha ya kila siku" },
          {
            t: "ul",
            items: [
              "**Hesabu za kichwa:** ili kuzidisha 17 kwa 4, unakumbuka 40 na kuongeza 28.",
              "**Mapishi:** kukumbuka «mayai mawili, piga, kisha unga» huku mikono ikiwa na kazi.",
              "**Maelekezo ya njia:** «kona ya pili kushoto, baada ya duka la dawa kulia» — na kutosahau hadi ufike kwenye duka la dawa.",
              "**Mazungumzo:** kukumbuka swali la mwenzako hadi amalize sentensi yake.",
              "**Kusoma:** kufuata sentensi ndefu iliyojaa vishazi na kuunganisha mwisho wake na mwanzo.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Mifano yote ina kitu kimoja: taarifa inahitajika kwa **sekunde au dakika**, kisha inaweza kuondoka. Inayohitajika baada ya wiki moja lazima ihamie kwenye kumbukumbu ya muda mrefu.",
          },
        ],
      },
      {
        id: "mfano-wa-baddeley",
        h2: "Imeundwaje: mfano wa Baddeley na Hitch",
        blocks: [
          {
            t: "p",
            text: "Mfano wa mwaka 1974 unagawa mfumo katika sehemu moja inayoongoza na hifadhi mbili. Mwaka 2000 Baddeley aliongeza sehemu ya nne: kihifadhi cha matukio. Katika vitabu vya saikolojia huu bado ndio mfano maarufu zaidi, na kutoka hapa yanatoka maelezo yaliyoenea kwa nini uwezo una kikomo kiasi hiki.",
          },
          {
            t: "table",
            caption: "Sehemu nne za mfano wa Baddeley",
            head: ["Sehemu", "Inafanya nini", "Mfano"],
            rows: [
              ["Msimamizi mkuu", "Anaongoza umakini, anahama kati ya kazi, anaamua kinachoingia kwenye hifadhi. Yeye mwenyewe karibu hashiki chochote.", "Kuamua kutosikiliza redio unapohesabu chenji"],
              ["Kitanzi cha sauti", "Kinashika sauti na maneno kwa sekunde chache na kuyafanya mapya kwa kuyarudia kimoyomoyo (sauti ya ndani).", "Kujinong'oneza namba ya simu"],
              ["Daftari la kuona na nafasi", "Linashika picha, maumbo na mahali: kumbukumbu ya kuona na ya nafasi.", "Kuwaza ulipoegesha gari au kugeuza umbo akilini"],
              ["Kihifadhi cha matukio (tangu 2000)", "Kinaunganisha sauti, picha na maana katika tukio moja na kujenga daraja kwenda kumbukumbu ya muda mrefu.", "Kukumbuka tukio fupi: nani, wapi, alisema nini"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Mchoro wa mfano wa Baddeley: juu msimamizi mkuu, chini yake kitanzi cha sauti, kihifadhi cha matukio na daftari la kuona na nafasi, chini kabisa kumbukumbu ya muda mrefu",
            caption: "Mfano wa sehemu nyingi wa Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с подписями на суахили: «Msimamizi mkuu» сверху; «Kitanzi cha sauti», «Kihifadhi cha matukio», «Daftari la kuona na nafasi» в ряд; полоса «Kumbukumbu ya muda mrefu» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Kwa nini mgawanyo huu? Kwa sababu sehemu hizi zinaingiliana kwa njia tofauti. Mtu anayerudia neno moja kwa sauti anakumbuka orodha ya maneno vibaya zaidi, lakini mchoro karibu vizuri vilevile. Kufuatilia kwa macho nukta inayosogea, kinyume chake, kunavuruga kumbukumbu ya nafasi zaidi kuliko ya maneno. Hitimisho: nyenzo za **maneno** na za **kuona na nafasi** kila moja ina hifadhi yake, na juu yake kuna msimamizi wa pamoja.",
          },
        ],
      },
      {
        id: "muda-mfupi",
        h2: "Inatofautianaje na kumbukumbu ya muda mfupi?",
        blocks: [
          {
            t: "p",
            text: "Aina hizi za kumbukumbu mara nyingi huchanganywa. Zinaingiliana, lakini si kitu kimoja. Kumbukumbu ya muda mfupi ni ya **kushika**, ya kufanyia kazi ni ya **kushika na kuchakata**, na ya muda mrefu ni ya **kuhifadhi**.",
          },
          {
            t: "table",
            head: ["", "Ya muda mfupi", "Ya kufanyia kazi", "Ya muda mrefu"],
            rows: [
              ["Inafanya nini", "Inashika kwa muda mfupi", "Inashika na kuchakata", "Inahifadhi kwa baadaye"],
              ["Kwa muda gani", "Sekunde", "Sekunde — maadamu unashika taarifa", "Kutoka dakika hadi maisha yote"],
              ["Inabeba kiasi gani", "Vipengele vichache", "Vipengele vichache (takriban vipande 4)", "Kikomo halisi hakijapatikana"],
              ["Kazi ya kawaida", "Kurudia tarakimu 7 kama ulivyozisikia", "Kurudia tarakimu 7 kinyume", "Kukumbuka ulichokula jana asubuhi"],
            ],
            note: "Watafiti wengi wanaiona kumbukumbu ya muda mfupi si mfumo tofauti, bali «sehemu ya hifadhi» ya hii ya kufanyia kazi.",
          },
          {
            t: "cta",
            href: "/majaribio/jaribio-la-kumbukumbu",
            title: "Kwa mpangilio au kinyume: jaribu hali zote mbili",
            text: "Jaribio la kumbukumbu lina tarakimu, tarakimu kinyume (ndiyo ile «karatasi ya rasimu») na gridi (nafasi). Dakika mbili, bila kujisajili.",
            button: "Nenda kwenye jaribio la kumbukumbu",
          },
        ],
      },
      {
        id: "uwezo",
        h2: "Uwezo: mezani panatosha kiasi gani?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "vipengele, makadirio ya zamani ya George Miller (1956)" },
              { value: "≈ 4", label: "vipande, makadirio ya Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Mwaka 1956 George Miller aliona kwamba watu wanashika takriban vipengele **saba**, kama tarakimu, herufi au maneno, jumlisha au toa mbili. «Namba saba ya kichawi» ikawa mojawapo ya mawazo yanayonukuliwa zaidi katika saikolojia.",
          },
          {
            t: "p",
            text: "Baadaye ikabainika kwamba saba ni namba ya ukarimu. Ukikatazwa kurudia vipengele kimoyomoyo au kuvipanga katika vipande vikubwa zaidi, kikomo kinakaribia **vipande vitatu hadi vitano**; hitimisho la Nelson Cowan: takriban vinne. Kipande ni kitu chochote unachokifahamu: F-B-I-U-S-A ni herufi sita, lakini ukisoma «FBI» na «USA» ni vipande viwili tu.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Kwa nini kupanga kwenye makundi kunasaidia?",
            text: "Si bahati kwamba namba za simu na za kadi huandikwa kwa makundi. Kugawa mfuatano mrefu katika sehemu unazozijua ndiyo njia rahisi zaidi ya kuweka vitu vingi zaidi kwenye meza ileile ndogo.",
          },
          {
            t: "p",
            text: "Taarifa inabaki kwa muda gani? Usipoirudia, **sekunde chache**: mara tu umakini unapohama, maudhui yanafifia au yanasukumwa nje na mapya. Inabaki kadri unavyoirudia.",
          },
        ],
      },
      {
        id: "kuimarisha",
        h2: "Jinsi ya kuimarisha kumbukumbu ya kufanyia kazi, na je inawezekana?",
        blocks: [
          {
            t: "p",
            text: "Hapa makala maarufu na tafiti zinaachana. Anayefanya mazoezi ya kazi kama hizi anaimarika kwa uhakika **kwenye kazi hizo hasa**. Kama faida inahamia kitu kingine ni swali lililo wazi.",
          },
          {
            t: "compare",
            good: {
              title: "Takwimu zinathibitisha",
              items: [
                "Mazoezi yanapandisha matokeo kwenye kazi iliyofanyiwa mazoezi na kazi zinazofanana sana (uhamisho wa karibu).",
                "Mbinu zinasaidia papo hapo: kupanga kwenye makundi, kurudia kimoyomoyo, kuandika.",
                "Kupunguza mzigo kunasaidia: kazi chache zikishindania umakini, nafasi zaidi inabaki kwa muhimu.",
              ],
            },
            bad: {
              title: "Hazithibitishi",
              items: [
                "Kwamba mazoezi kama haya yanaongeza akili (IQ).",
                "Kwamba yanaboresha kwa uhakika kusoma, hesabu au alama za shule (uhamisho wa mbali).",
                "Kwamba matokeo yanadumu muda mrefu baada ya kuacha mazoezi.",
              ],
            },
          },
          {
            t: "p",
            text: "Meta-uchambuzi mbili za Monica Melby-Lervåg na wenzake ziliunganisha tafiti kumi na kumi za mazoezi. Walipata maendeleo ya muda mfupi kwenye kazi zinazofanana, lakini hawakupata faida ya kushawishi kwa akili na ujuzi mwingine wa «uhamisho wa mbali». Hili linaendana na mjadala mpana zaidi kuhusu [jinsi ya kuongeza kumbukumbu na faida ya michezo ya ubongo](/makala/jinsi-ya-kuongeza-kumbukumbu).",
          },
          { t: "h3", text: "Kuishi na «meza» ndogo" },
          {
            t: "steps",
            items: [
              { title: "Andika", text: "Orodha, madokezo na michoro vinaitoa taarifa kichwani na kufungua nafasi ya kufikiri." },
              { title: "Panga kwenye makundi", text: "Unganisha tarakimu, hatua na mawazo katika vipande vichache vyenye maana badala ya vipande vingi vidogo." },
              { title: "Kazi moja kwa wakati", text: "Kila unapohama, msimamizi mkuu analazimika «kupakia upya» kazi. Vipindi vya kazi iliyolengwa vinasaidia, kama [mbinu ya Pomodoro](/makala/mbinu-ya-pomodoro)." },
              { title: "Rudia kimoyomoyo", text: "Kurudia akilini kunakiweka kitanzi cha sauti «hai» kwa sekunde zinazohitajika." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Uwezo huu unabadilika taratibu kadri umri unavyoongezeka; uchovu na msongo vinaipunguza kwa muda. Kama matatizo ya kumbukumbu yanakusumbua katika maisha ya kila siku, mwone daktari au mtaalamu: michezo na majaribio havichukui nafasi hiyo.",
          },
        ],
      },
      {
        id: "mazoezi",
        h2: "Kazi za kujaribu: hisi mipaka ya «meza»",
        blocks: [
          {
            t: "p",
            text: "Mazoezi hayajengi ubongo wako upya, lakini yanakufanya uhisi jinsi meza hiyo ilivyo ndogo na yanafanyisha mazoezi umakini. Kila moja linachukua dakika chache.",
          },
          {
            t: "ul",
            items: [
              "**Tarakimu kinyume:** tazama mfuatano wa tarakimu na uziandike kinyume. Kwenye [jaribio la kumbukumbu](/majaribio/jaribio-la-kumbukumbu) chagua hali ya «kinyume».",
              "**Mahali kwenye gridi:** kumbuka ni visanduku gipi viliwaka na kwa mpangilio gani. Hali ya gridi ya jaribio hilohilo inafanya hivyo; mchezo wa «Matriki ya Akili» kwenye programu ya Brainura unategemea wazo hilohilo.",
              "**Kitu kisichoonekana:** katika mchezo wa «Inzi» unafuatilia misogeo bila kuiona, kwa kuwaza tu.",
              "**Kushika kanuni dhidi ya mwingiliano:** kwenye [jaribio la Stroop](/majaribio/jaribio-la-stroop) lazima utaje rangi wakati neno linakuzuia kwa kutaka lisomwe.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Kumbukumbu ya kufanyia kazi ni nini, kwa lugha rahisi?", a: "Ni karatasi ya rasimu kichwani mwako: vitu vichache unavyovishika ili uvitumie sasa hivi — kama namba unayojumlisha au njia unayoifuata." },
      { q: "Kumbukumbu ya kufanyia kazi na ya muda mfupi ni kitu kimoja?", a: "Si kabisa. Kumbukumbu ya muda mfupi inashika taarifa kwa muda mfupi, wakati ya kufanyia kazi inaishika na kukuwezesha kuifanyia kazi. Watafiti wengi wanaiona ya kwanza kuwa sehemu ya ya pili." },
      { q: "Uwezo wa kawaida ni kiasi gani?", a: "Ukikatazwa kurudia kimoyomoyo na kupanga kwenye makundi, watu wazima wengi wanabeba takriban vipande vinne vyenye maana. «Saba jumlisha au toa mbili» ya zamani ni juu mno. Kwa tarakimu kinyume, watu wazima wengi wanafika 4–6." },
      { q: "Je, inaweza kuimarishwa?", a: "Kwenye kazi mahususi, ndiyo: kwa mazoezi matokeo yanapanda. Kwamba inaongeza akili au mafanikio shuleni, meta-uchambuzi karibu hazipati. Katika maisha ya kila siku, kuandika, kupanga kwenye makundi na kufanya kazi moja kwa wakati kunasaidia zaidi." },
      { q: "Working memory (WMI) ni nini kwenye majaribio ya akili?", a: "Katika baadhi ya majaribio ya akili, uwezo huu unapimwa kama kipimo tofauti (kwa Kiingereza WMI). Inahesabiwa kutoka kazi kama kurudia tarakimu kinyume na ina maana tu ndani ya jaribio sanifu linalosimamiwa na mtaalamu." },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/majaribio/jaribio-la-kumbukumbu", title: "Jaribio la kumbukumbu", body: "Tarakimu, tarakimu kinyume na gridi: jua uwezo wa kumbukumbu yako." },
      { href: "/makala/jinsi-ya-kuongeza-kumbukumbu", title: "Jinsi ya kuongeza kumbukumbu", body: "Tafiti za mazoezi ya ubongo zinaonyesha nini hasa." },
      { href: "/makala/mbinu-ya-pomodoro", title: "Mbinu ya Pomodoro", body: "Kipima muda na vipindi vya kazi iliyolengwa: kuhama kidogo kati ya kazi." },
    ],
    published: "2026-12-19",
  },

  // ───────────────────────── Athari ya Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "athari-ya-dunning-kruger",
    name: "Athari ya Dunning-Kruger",
    blurb: "Kwa nini wanaoanza mara nyingi wanajiamini kupita kiasi, na kwa nini baadhi ya watafiti wanaiona athari hii kama udanganyifu wa takwimu.",
    title: "Athari ya Dunning-Kruger: maelezo, grafu na ukosoaji",
    description:
      "Athari ya Dunning-Kruger (Dunning-Kruger effect) kwa lugha rahisi: utafiti wa 1999, grafu halisi na «kilele cha ujinga», ukosoaji na jaribio dogo la kujipima mwenyewe.",
    h1: "Athari ya Dunning-Kruger: ni nini, na ipo kweli?",
    cluster: "athari ya Dunning-Kruger · dunning kruger effect · mifano · grafu",
    lead:
      "Athari ya Dunning-Kruger (Dunning-Kruger effect) ni uchunguzi kwamba watu wenye matokeo dhaifu zaidi katika kazi fulani mara nyingi hukadiria matokeo yao juu kupita kiasi, na walio bora zaidi hukadiria chini kidogo. David Dunning na Justin Kruger waliieleza mwaka 1999; athari hii ni maarufu sana na pia inabishaniwa sana.",
    takeaways: [
      "Kwa lugha rahisi: **kadri unavyojua kidogo kuhusu mada, ndivyo ilivyo vigumu kuona unavyojua kidogo**, kwa sababu unapima matokeo yako kwa ujuzi uleule uliotumia kuyapata.",
      "Katika utafiti wa 1999, robo dhaifu zaidi ilikuwa kwa wastani karibu na **asilimia-mia (percentile) ya 12**, lakini ilijiweka karibu na **ya 62**.",
      "Mkunjo maarufu wenye «**kilele cha ujinga**» na «bonde la kukata tamaa» **hautoki kwenye utafiti**. Grafu halisi ni rahisi zaidi.",
      "Baadhi ya watafiti wanaiona athari hii kama **kwa kiasi kikubwa matokeo ya takwimu tu**, wengine wanapata athari halisi lakini ndogo zaidi. Wanakubaliana jambo moja: kwa kawaida inakuzwa.",
      "Jaribu [jaribio dogo hapa chini](#autotest): kwanza kadiria matokeo yako, kisha linganisha.",
    ],
    sections: [
      {
        id: "ni-nini",
        h2: "Athari ya Dunning-Kruger ni nini? Kwa lugha rahisi",
        blocks: [
          {
            t: "p",
            text: "Kwa ufupi, ni **upotoshaji wa kujitathmini**; wakati mwingine huitwa pia «sindromu ya Dunning-Kruger», lakini si ugonjwa. Mtu asiye na ujuzi fulani mara nyingi hukadiria matokeo yake juu ya wastani. Waandishi waliieleza kwa «mzigo maradufu»: maarifa unayohitaji kufanya kazi vizuri ndiyo maarifa yaleyale unayohitaji kutambua kwamba unaifanya vibaya.",
          },
          {
            t: "p",
            text: "Haihusu akili kwa ujumla wala «wajinga wanaojiona werevu». Kila mmoja wetu ni mwanzilishi katika mambo mengi. Athari hii inaeleza jinsi mtu yeyote anavyoweza kujikosea pale ambapo hana uzoefu mwingi. Hapa chini utasoma pia unachoweza kufanya dhidi yake.",
          },
          {
            t: "quote",
            text: "Ujinga huzaa kujiamini mara nyingi zaidi kuliko maarifa.",
            cite: "Charles Darwin, «The Descent of Man» (1871): makala ya Kruger na Dunning inaanza kwa sentensi hii",
          },
          { t: "h3", text: "Mifano ya athari ya Dunning-Kruger" },
          {
            t: "ul",
            items: [
              "**Madereva waliopata leseni karibuni** baada ya wiki chache wanajiamini zaidi sana: bado hawajakutana na hali zinazoweza kuonyesha kinyume.",
              "**Mtu aliyejifunza chesi karibuni** anawashinda marafiki zake na anatarajia kushinda pia klabuni; huko inabainika asichokiona.",
              "**Katika mwezi wa kwanza wa kazi mpya**, ripoti yako inaonekana kamili; mfanyakazi mzoefu anaona mapengo ambayo mgeni bado hawezi kuyaona.",
              "**Upande mwingine:** kwa mtaalamu kazi inaonekana rahisi kwa kila mtu, kwa hiyo anajiweka juu kidogo tu ya wastani.",
            ],
          },
        ],
      },
      {
        id: "utafiti",
        h2: "Ilitoka wapi: utafiti wa mwaka 1999",
        blocks: [
          {
            t: "p",
            text: "Mwaka 1999 Justin Kruger na David Dunning kutoka Chuo Kikuu cha Cornell walichapisha makala «Unskilled and Unaware of It» («Wasio na ujuzi na wasiojua hilo»). Katika tafiti nne, wanafunzi walifanya majaribio ya **ucheshi, mantiki na sarufi ya Kiingereza**, kisha wakakadiria walivyofanya vizuri ukilinganisha na wengine.",
          },
          {
            t: "p",
            text: "Kwa maneno ya Dunning, wazo lilitoka kwenye habari ya mwaka 1995: mwizi wa benki aliamini kwamba akijipaka maji ya limau usoni hataonekana kwenye kamera. Hadithi inavutia, lakini utafiti unahusu wanafunzi wa kawaida na majaribio ya kawaida.",
          },
          {
            t: "bars",
            title: "Robo dhaifu zaidi kwa Kruger na Dunning (1999)",
            unit: "asilimia-mia",
            items: [
              { label: "Matokeo halisi", value: 12 },
              { label: "Walivyojiweka", value: 62, highlight: true },
            ],
            note: "Wastani wa tafiti, kama kwenye muhtasari wa makala. Walio bora zaidi walikadiria nafasi yao chini kidogo.",
          },
          {
            t: "p",
            text: "Katika jaribio moja, mafunzo mafupi ya mantiki yaliboresha kwa washiriki dhaifu zaidi matokeo yao na usahihi wa kujitathmini. Hii ndiyo hoja kuu ya waandishi: makadirio ya juu kupita kiasi hayatoki kwenye hamu ya kuonekana mzuri, bali kwenye ukosefu wa ujuzi.",
          },
        ],
      },
      {
        id: "grafu",
        h2: "Grafu ya Dunning-Kruger: halisi na «kilele cha ujinga»",
        blocks: [
          {
            t: "p",
            text: "Ukitafuta grafu ya athari ya Dunning-Kruger, utapata mkunjo unaovutia: kujiamini kunapanda hadi «kilele cha ujinga», kunaporomoka kwenye «bonde la kukata tamaa» na kupanda polepole kuelekea umahiri. Ni picha nzuri ya kujifunza, lakini **utafiti ulipata kitu kingine**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Utafiti ulionyesha kwamba kujiamini kwanza kunapanda sana, kisha kunaporomoka.",
                fact: "Kila mtu alipimwa mara moja. Grafu inaonyesha mistari miwili kwa makundi manne ya ujuzi: matokeo halisi yanapanda kwa kasi, kujitathmini kunapanda kidogo tu. Mistari inakatana; hakuna mlima wala bonde.",
              },
              {
                myth: "Wanaoanza wanadhani ni bora kuliko wataalamu.",
                fact: "Dhaifu zaidi walijiweka juu ya wastani, lakini bado chini ya walipojiweka wenye nguvu zaidi.",
              },
              {
                myth: "Athari hii inathibitisha kwamba watu wanaojiamini hawana ujuzi.",
                fact: "Inaeleza mwelekeo katika makundi, si kanuni kwa mtu mmoja mmoja. Watu wengi wanaojiamini wana ujuzi, na wanaoanza wengi ni wanyenyekevu.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Mistari miwili kwa robo nne: asilimia-mia halisi inapanda kwa kasi kutoka takriban 12 hadi 86, kujitathmini kunapanda kidogo kutoka takriban 60 hadi 75",
            caption: "Umbo la grafu ya asili: matokeo halisi na kujitathmini kulingana na robo za ujuzi.",
            brief: "Тот же график, что в EN, с подписями на суахили: ось X — «Robo dhaifu zaidi», «Ya 2», «Ya 3», «Robo yenye nguvu zaidi»; линии «Matokeo halisi» и «Kujitathmini». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "ipo-kweli",
        h2: "Je, athari hii ipo kweli?",
        blocks: [
          {
            t: "p",
            text: "Hili ndilo swali muhimu zaidi, na jibu la kweli ni hili: **kwa sehemu, na kwa kawaida ni ndogo kuliko inavyosimuliwa**.",
          },
          { t: "h3", text: "Hoja ya «kwa kiasi kikubwa ni takwimu»" },
          {
            t: "p",
            text: "Mwaka 2016 na 2017 Edward Nuhfer na wenzake walitumia **namba za bahati nasibu** badala ya makadirio halisi ya watu. Zilipochorwa kama mwaka 1999, «kelele» tupu ilitoa picha inayofanana sana: kundi dhaifu «linakadiria juu», lenye nguvu «linakadiria chini». Matukio mawili ya kawaida yanatosha: kurudi kuelekea wastani (sehemu ya matokeo ya kupindukia ni bahati) na tabia ya karibu kila mtu kujiweka juu kidogo ya wastani.",
          },
          {
            t: "p",
            text: "Mwaka 2020 Gilles Gignac na Marcin Zajenkowski walipima dhana hii kwa mbinu zinazoepuka mtego huu, kwa takwimu za majaribio ya akili. Matokeo: athari hii **kwa kiasi kikubwa** ni matokeo ya takwimu, na sehemu halisi ni ndogo zaidi.",
          },
          { t: "h3", text: "Hoja ya «kitu halisi kinabaki»" },
          {
            t: "p",
            text: "Mwaka 2021 Rachel Jansen, Anna Rafferty na Tom Griffiths walikusanya takwimu mpya kutoka majaribio ya sarufi na mantiki, na kujenga mfano unaozingatia kelele na tabia ya «niko juu ya wastani». Sababu hizi mbili hazikutosha: dhaifu zaidi **pia waliathiriwa kidogo na ishara kuhusu walivyofanya**.",
          },
          {
            t: "compare",
            good: {
              title: "Kilichothibitishwa",
              items: [
                "Watu kwa ujumla hukadiria matokeo yao bila usahihi.",
                "Kwa dhaifu zaidi, kujitathmini kwa wastani ni juu kupita kiasi.",
                "Mrejesho na kujifunza vinafanya kujitathmini kuwe sahihi zaidi.",
              ],
            },
            bad: {
              title: "Kisichothibitishwa",
              items: [
                "Mkunjo unaovutia wenye «kilele cha ujinga».",
                "Kwamba wasio na ujuzi kabisa ndio wanaojiamini zaidi.",
                "Kuwabandika watu mmoja mmoja lebo.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Pima ujuzi wako: jaribio dogo",
        blocks: [
          {
            t: "p",
            text: "Athari ya kundi haiwezi kurudiwa kwa mtu mmoja, lakini unaweza kuhisi wazo: hisia ya «nimefanya vizuri» inaweza isilingane na matokeo. Fanya makadirio yako kabla ya kuona swali la kwanza.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "kazini",
        h2: "Kujitathmini kazini: jinsi ya kuepuka mtego",
        blocks: [
          {
            t: "p",
            text: "Jinsi gani usichanganye kujiamini na ujuzi? Katika usaili na kazini tunapenda kutafuta athari hii kwa wengine, lakini inafaa zaidi kuitafuta ndani yetu. Ni bora kulinganisha makadirio ya waombaji au wenzako na kazi ya vitendo, si na kujiamini wanakokuonyesha: kujiamini na ujuzi vinahusiana kidogo kuliko unavyodhani.",
          },
          {
            t: "steps",
            items: [
              { title: "Linganisha na kitu cha nje", text: "Namba, tarehe za mwisho, maoni ya pili. Hisia ya kujiamini ni taarifa, si ushahidi." },
              { title: "Omba mrejesho mahususi", text: "Swali «Wewe ungebadilisha nini?» linatoa zaidi kuliko «Ilikuwaje, ilikuwa nzuri?»." },
              { title: "Kwanza misingi, kisha uamuzi", text: "Mwaka 1999 hata mafunzo mafupi ya mantiki yalifanya kujitathmini kwa washiriki kuwe sahihi zaidi." },
              { title: "Kumbuka pia mtego wa kinyume", text: "Watu wenye ujuzi mara nyingi hujiona duni. Kujiona mdanganyifu licha ya matokeo mazuri ni «sindromu ya mjanja» (impostor syndrome): jambo tofauti." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hii ni moja tu ya sehemu zisizoonekana za kufikiri. Nyingine unaihisi kwenye [jaribio la Stroop](/majaribio/jaribio-la-stroop): kujua ujanja hakuzuii neno kukuchelewesha.",
          },
        ],
      },
    ],
    faq: [
      { q: "Athari ya Dunning-Kruger inamaanisha nini kwa lugha rahisi?", a: "Mtu anayejua kidogo kuhusu mada mara nyingi hujikadiria juu kupita kiasi — kwa sehemu kwa sababu makosa yanaonekana tu kwa ujuzi uleule unaokuwezesha kuyaepuka." },
      { q: "Sindromu ya Dunning-Kruger ni ugonjwa?", a: "Hapana. Neno «sindromu» limeenea katika matumizi ya kawaida, lakini si utambuzi wala ugonjwa — ni mwelekeo wa kujitathmini unaoonekana katika makundi." },
      { q: "Mfano wa athari ya Dunning-Kruger ni upi?", a: "Dereva mpya anayejiona bingwa baada ya wiki chache; mchezaji mpya wa chesi aliye na uhakika wa kushinda klabuni; mfanyakazi mpya anayejivunia ripoti iliyojaa mapengo asiyoweza kuyaona bado. Ni mwelekeo wa kundi, si utambuzi wala sababu ya kubandika lebo." },
      { q: "Je, athari hii inaonekana katika uchumi na kazini?", a: "Makosa ya kujitathmini yana nafasi kila mahali: uwekezaji, ratiba za miradi, kuajiri. Lakini kile tafiti zinachoonyesha ni mwelekeo wa kundi, na ukubwa wake unabishaniwa. Hitimisho linalofaa ni la jumla: msingi wa uamuzi uwe namba zinazoweza kukaguliwa, si hisia ya kujiamini." },
      { q: "«Kilele cha ujinga» kipo?", a: "Hapana. Ni mchoro maarufu, si matokeo ya utafiti wa 1999: kila mtu alipimwa mara moja na kwenye grafu hakuna mlima wala bonde." },
      { q: "Nini kinaweza kufanywa dhidi ya athari hii?", a: "Kulinganisha hisia ya «nimefanya vizuri» na matokeo halisi, kuomba mrejesho mahususi na kujifunza misingi kabla ya kutathmini kazi yako mwenyewe." },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/majaribio/jaribio-la-stroop", title: "Jaribio la Stroop", body: "Jinsi kusoma kwa mazoea kunavyoshinda nia." },
      { href: "/makala/jinsi-ya-kuongeza-kumbukumbu", title: "Jinsi ya kuongeza kumbukumbu", body: "Dai jingine maarufu likilinganishwa na takwimu." },
      { href: "/makala/kumbukumbu-ya-kufanyia-kazi", title: "Kumbukumbu ya kufanyia kazi", body: "Karatasi ndogo ya rasimu ambayo kila wazo linapita." },
    ],
    published: "2026-12-19",
  },

  // ───────────────────────── Mbinu ya Pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "mbinu-ya-pomodoro",
    name: "Mbinu ya Pomodoro",
    blurb: "Kipima muda cha Pomodoro bure mtandaoni na jinsi mbinu inavyofanya kazi: hatua, kusoma, tafiti za mapumziko.",
    title: "Mbinu ya Pomodoro: kipima muda mtandaoni na mwongozo",
    description:
      "Kipima muda cha Pomodoro bure: dakika 25 kazi, dakika 5 mapumziko, mapumziko marefu kila mizunguko 4. Mbinu ya Pomodoro (pomodoro technique) ni nini na jinsi ya kuitumia.",
    h1: "Mbinu ya Pomodoro na kipima muda cha Pomodoro",
    cluster: "mbinu ya Pomodoro · pomodoro technique · kipima muda cha Pomodoro · pomodoro timer",
    lead:
      "Bonyeza «Anza» na ulenge kazi moja kwa dakika 25. Kipima muda kikilia — dakika 5 za mapumziko. Baada ya mizunguko minne mapumziko yanakuwa marefu zaidi. Hiyo ndiyo mbinu ya Pomodoro (pomodoro technique); kipima muda hapa chini kinakuhesabia — bure na bila kujisajili.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Pomodoro** inagawa kazi katika **vipindi vya dakika 25** («pomodoro»); katikati kuna **mapumziko ya dakika 5**, na baada ya kila vipindi vinne **mapumziko ya dakika 15–30**.",
      "Ilibuniwa na **Francesco Cirillo** mwishoni mwa miaka ya 1980: akiwa mwanafunzi, alipima muda wake wa kusoma kwa kipima muda cha jikoni chenye umbo la nyanya.",
      "Inasaidia hasa hivi: kuanza kunakuwa rahisi, umakini unalindwa vizuri zaidi dhidi ya usumbufu, na mapumziko yanakuja kabla hujachoka kabisa.",
      "Tafiti za moja kwa moja kuhusu mbinu yenyewe ni chache, lakini tafiti za mapumziko zinaunga mkono wazo: mapumziko mafupi yaliyopangwa yanasaidia kudumisha umakini na kuchoka kidogo.",
      "Dakika 25 ni mahali pa kuanzia, si sheria. Unaweza kubadilisha muda kwenye mipangilio ya kipima muda.",
    ],
    sections: [
      {
        id: "ni-nini",
        h2: "Mbinu ya Pomodoro ni nini?",
        blocks: [
          {
            t: "p",
            text: "Pomodoro ni **mbinu ya kusimamia muda** inayotegemea vipindi vifupi vya kazi iliyolengwa kwa kipima muda. Badala ya mpango usioeleweka wa «ripoti siku nzima», unatoa ahadi moja: dakika 25, kazi hii tu.",
          },
          {
            t: "steps",
            items: [
              { title: "Chagua kazi", text: "Amua pomodoro hii ni ya nini. Kitu kimoja, kidogo vya kutosha kuanza mara moja." },
              { title: "Fanya kazi dakika 25", text: "Washa kipima muda na usivurugwe hadi kilie. Kitu kingine kikikujia akilini, kiandike na urudi kazini." },
              { title: "Mapumziko ya dakika 5", text: "Simama, jinyooshe, tazama dirishani, kunywa glasi ya maji. Ni bora mbali na skrini." },
              { title: "Mapumziko marefu kila pomodoro nne", text: "Dakika 15–30. Kisha mzunguko mpya." },
            ],
          },
          { t: "h3", text: "«Pomodoro» inamaanisha nini?" },
          {
            t: "p",
            text: "Pomodoro kwa Kiitaliano inamaanisha **nyanya**. Francesco Cirillo alibuni mbinu hii mwishoni mwa miaka ya 1980 nchini Italia akiwa mwanafunzi. Ili kujilazimisha kukaa na kusoma, aliweka kipima muda cha jikoni chenye umbo la nyanya na kujiahidi kutovurugwa hadi kengele ilie. Jina likashikamana na mbinu yenyewe na kila kipindi cha dakika 25; ndiyo maana dunia nzima inasema «pomodoro» kwa Kiitaliano.",
          },
        ],
      },
      {
        id: "kipima-muda",
        h2: "Jinsi ya kutumia kipima muda cha Pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Anza / Simamisha** inawasha kipindi kilichopo. Muda unaonekana pia kwenye kichupo cha kivinjari, kwa hiyo unaweza kwenda kwenye dirisha lako la kazi.",
              "**Ruka** inaenda kipindi kinachofuata, **Weka upya** inaanzisha tena kipindi kilichopo.",
              "**Kwenye mipangilio** unabadilisha muda wa kazi, mapumziko mafupi na marefu, na idadi ya pomodoro kabla ya mapumziko marefu (kwa mfano 50/10).",
              "Mwishoni mwa kipindi sauti tulivu inalia. Nukta chini ya saa zinaonyesha uko wapi kwenye mzunguko, na kihesabu kinaonyesha pomodoro za leo.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kichupo kinaweza kubaki nyuma: kipima muda hakihesabu hatua kwa hatua, bali kutoka muda wa kumalizika, kwa hiyo hakichelewi hata kichupo kikiwa kimefichwa.",
          },
        ],
      },
      {
        id: "inafanya-kazi",
        h2: "Je, mbinu ya Pomodoro inafanya kazi kweli?",
        blocks: [
          {
            t: "p",
            text: "Tafiti kuhusu mbinu yenyewe ni chache kwa kushangaza. Lakini kila sehemu yake inatatua tatizo linalojulikana la umakini: ndiyo maana mara nyingi inaonekana kama zana rahisi dhidi ya kuahirisha mambo.",
          },
          {
            t: "table",
            head: ["Tatizo", "Mbinu inafanya nini"],
            rows: [
              ["Ni vigumu kuanza kazi kubwa", "Dakika 25 ni ahadi ndogo na mahususi; kuanza ni rahisi kuliko «kumaliza ripoti»."],
              ["Usumbufu wa kila mara", "Badala ya kufanya kinachokuvuruga mara moja, unakiandika kwa baadaye: umakini unabaki kwenye kazi moja."],
              ["Umakini unashuka kadri muda unavyoenda", "Mapumziko yanakuja kabla hujachoka kabisa, kwa mpango."],
              ["Kuhama kati ya kazi", "Pomodoro moja kwa kazi moja: kuhama kwa gharama kidogo. Kila unapohama, [kumbukumbu ya kufanyia kazi](/makala/kumbukumbu-ya-kufanyia-kazi) inalazimika kupakia kazi upya."],
              ["Muda unapita bila kutambua", "Idadi ya pomodoro inaonyesha kazi zinachukua muda gani kweli, na kupanga kunakuwa rahisi."],
            ],
          },
          { t: "h3", text: "Tafiti za mapumziko zinasema nini?" },
          {
            t: "p",
            text: "Katika utafiti wa mwaka 2011, Atsunori Ariga na Alejandro Lleras waliwapa kundi moja kazi ya dakika 50 isiyobadilika inayohitaji umakini wa kudumu. Kwa kawaida katika muda huo matokeo yanashuka. Kwa wale waliohamia kazi nyingine kwa muda mfupi mara mbili wakati wa kipindi, **hayakushuka**. Maelezo ya waandishi: mapumziko mafupi yanauwezesha ubongo «kuanzisha upya» lengo, na umakini haukwishi.",
          },
          {
            t: "p",
            text: "Katika utafiti wa mwaka 2023, Felicitas Biwer na wenzake walilinganisha **mapumziko ya muda maalum**, kama kwenye Pomodoro, na mapumziko ambayo wanafunzi walichukua walipotaka. Kwa mapumziko maalum wanafunzi waliripoti **uchovu kidogo, umakini zaidi na motisha zaidi**, na walifanya kazi karibu kiasi kilekile.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Kwa hiyo takwimu zinaunga mkono wazo la jumla — mapumziko mafupi ya mara kwa mara — si namba kamili. Hakuna kitu cha kichawi kinachotokea dakika ya 25.",
          },
        ],
      },
      {
        id: "kusoma",
        h2: "Kusoma kwa Pomodoro",
        blocks: [
          {
            t: "p",
            text: "Jinsi ya kusoma kwa Pomodoro? Wanafunzi ndio walioijaribu kwanza, na inafaa sana kwa masomo: unakaa muda mrefu, kila kitu kinakuvuruga, na kigumu zaidi ni kuanza. Hatusemi «utajifunza mara mbili haraka»: mbinu haiharakishi kuelewa, lakini inakusaidia kuanza mara nyingi zaidi na kuvurugwa kidogo.",
          },
          {
            t: "ul",
            items: [
              "**Panga kwa pomodoro:** «pomodoro mbili kwa mada ya tatu, moja kwa maswali» ni rahisi kuendeleza kuliko «kurudia biolojia».",
              "**Tenga angalau pomodoro moja kwa kujipima.** Kujibu maswali kwa kumbukumbu kunasaidia zaidi kuliko kusoma tena.",
              "**Kwenye mapumziko, pumzika kweli.** Kusogeza mitandao ya kijamii kwenye simu pia ni kazi kwa ubongo; matembezi mafupi au glasi ya maji «yanaanzisha upya» vizuri zaidi.",
              "**Sambaza pomodoro za somo moja kwa siku kadhaa**, usizibane jioni moja.",
              "**Kwa dakika hizo 25, simu iko chumba kingine.** Kanuni rahisi zaidi inayofanya kazi dhidi ya usumbufu.",
            ],
          },
          {
            t: "p",
            text: "Pomodoro ngapi kwa siku? Hakuna namba maalum: kwa kazi ya akili wengi hufanya pomodoro 6–10 kwa siku, lakini anza na chache na uone unaweza kufanya ngapi bila ubora kushuka.",
          },
        ],
      },
      {
        id: "kazini",
        h2: "Pomodoro kazini",
        blocks: [
          {
            t: "p",
            text: "Kazini adui mkuu ni kukatizwa: ujumbe, simu, «nina swali moja». Pomodoro inayoendelea ni sababu halali ya kujibu baadaye kidogo.",
          },
          {
            t: "compare",
            good: {
              title: "Inafaa",
              items: [
                "Maandishi, msimbo, uchambuzi, usanifu: kazi ya kina kwenye jambo moja.",
                "Mambo unayoyaahirisha kila mara.",
                "Kazi ndogo zilizopangwa pamoja: pomodoro moja kwa barua pepe zote.",
              ],
            },
            bad: {
              title: "Haifai",
              items: [
                "Kazi iliyojaa kukatizwa (huduma kwa wateja, zamu).",
                "Kazi ya kina ya saa moja au zaidi: kipindi kirefu zaidi kinaweza kufaa zaidi.",
                "Mikutano na kazi ya timu.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro au vipindi vya muda kwenye kalenda? Kimoja hakizuii kingine. Vipindi vinaamua **nini** utafanya katika sehemu gani ya siku, pomodoro zinaamua **jinsi** utakavyofanya kazi ndani ya kipindi.",
          },
        ],
      },
      {
        id: "makosa",
        h2: "Makosa ya kawaida na kurekebisha mbinu ikufae",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Lazima iwe dakika 25 kamili.", fact: "25/5 ni kiwango cha Cirillo. Wengi wanapata 50/10 au 15/3 inafaa zaidi. Muhimu ni kipindi thabiti na mapumziko halisi." },
              { myth: "Kuruka mapumziko kunaokoa muda.", fact: "Mapumziko ni sehemu ya mbinu. Bila mapumziko, umakini unafifia tayari saa ya pili." },
              { myth: "Pomodoro iliyokatizwa pia inahesabiwa.", fact: "Katika mbinu ya asili, pomodoro iliyokatizwa haihesabiwi: unaanza upya. Kihesabu kinaonyesha muda wako halisi wa umakini." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Wakati mwingine watu huuliza kama njia hii inasaidia kwa ADHD. Wengi huona vipindi vyenye kipima muda vina manufaa, lakini maswali yanayohusu ADHD ni bora kuyajadili na mtaalamu.",
          },
          {
            t: "cta",
            href: "/majaribio/jedwali-la-schulte",
            title: "Pasha moto umakini wako",
            text: "Dakika moja na jedwali la Schulte ni njia nzuri ya kuingia katika hali ya kazi kabla ya pomodoro ya kwanza.",
            button: "Nenda kwenye jedwali la Schulte",
          },
        ],
      },
    ],
    faq: [
      { q: "Kwa nini dakika 25 hasa?", a: "Ndivyo Francesco Cirillo alivyoamua: ndefu vya kutosha kupiga hatua, fupi vya kutosha kuanza kwa urahisi. Hakuna utafiti unaothibitisha kwamba dakika 25 ni bora kabisa: rekebisha muda ukufae." },
      { q: "Nifanye pomodoro ngapi kwa siku?", a: "Hakuna namba maalum. Kwa kazi ya akili wengi hufika pomodoro 6–10 kwa siku; anza na chache na uone unaweza kufanya ngapi bila ubora kushuka." },
      { q: "Pomodoro moja ni dakika ngapi?", a: "Pomodoro moja ni dakika 25 za kazi pamoja na dakika 5 za mapumziko, yaani takriban nusu saa. Mzunguko wa pomodoro nne pamoja na mapumziko marefu unachukua takriban saa mbili." },
      { q: "Nifanye nini kwenye mapumziko ya dakika 5?", a: "Kinachorudisha umakini: kusimama, kujinyoosha, kutembea kidogo, kunywa maji, kutazama mbali. Kuanza kazi mpya au kuzama kwenye ujumbe si wazo zuri." },
      { q: "Na nikikatizwa katikati ya pomodoro?", a: "Kama linaweza kusubiri, liandike na urudi kazini. Kama haliwezi, simamisha pomodoro, shughulikia jambo hilo na uanze mpya." },
      { q: "Kipima muda hiki cha Pomodoro kinafanya kazi bila intaneti?", a: "Ndiyo. Kikishafunguliwa mara moja, ukurasa unafanya kazi kwenye kichupo cha kivinjari, bila akaunti. Mipangilio na kihesabu cha leo vinabaki kwenye kivinjari chako tu." },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/majaribio/jedwali-la-schulte", title: "Jedwali la Schulte", body: "Tafuta namba kwa mpangilio bila kuondoa macho katikati." },
      { href: "/michezo-ya-akili/jaribio-la-bourdon", title: "Jaribio la Bourdon", body: "Tafuta na uhesabu alama lengwa: zoezi la zamani la umakini wa kudumu." },
      { href: "/makala/kumbukumbu-ya-kufanyia-kazi", title: "Kumbukumbu ya kufanyia kazi", body: "Kwa nini kuhama kati ya kazi kunakula umakini." },
    ],
    published: "2026-12-19",
  },
];
