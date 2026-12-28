// Статьи на isiZulu, часть 2 (27.12.2026): рабочая память, эффект Даннинга — Крюгера, метод Помодоро.
// Факты и источники как в EN. Обращение «wena». Кнопки таймера — как в pomodoro-timer.tsx (ZU).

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

export const ZU_ARTICLES_2: Article[] = [
  // ───────────────────────── Inkumbulo yokusebenza ─────────────────────────
  {
    key: "working-memory",
    slug: "inkumbulo-yokusebenza",
    name: "Inkumbulo yokusebenza",
    blurb: "Iyini i-working memory, imodeli kaBaddeley iyichaza kanjani nokuthi kungena okungakanani kuyo.",
    title: "Inkumbulo yokusebenza (working memory): iyini?",
    description:
      "Inkumbulo yokusebenza (working memory) iyibhodi elincane lengqondo: igcina izinto ezimbalwa ngenkathi uzisebenzisa. Imodeli kaBaddeley, umthamo nezibonelo.",
    h1: "Inkumbulo yokusebenza: iyini futhi isebenza kanjani",
    cluster: "inkumbulo yokusebenza · working memory · inkumbulo yesikhashana",
    lead:
      "Inkumbulo yokusebenza (working memory) iyitafula elincane ekhanda lakho lapho ubeka khona ulwazi imizuzwana embalwa ngenkathi wenza okuthile ngalo: ubala ekhanda, ulandela umyalelo, ubamba umongo wengxoxo. Ayithwali okuningi, kodwa cishe konke okucabangayo kudlula kuyo.",
    takeaways: [
      "**Le ngxenye yenkumbulo** igcina ulwazi oluncane imizuzwana embalwa futhi ikuvumela usebenze ngalo. Inkumbulo yesikhashana iyagcina nje; le iyagcina futhi icubungule.",
      "Incazelo eyaziwa kakhulu **yimodeli kaBaddeley noHitch**: “umphathi omkhulu” uqondisa ukunaka, izitoreji ezihlukene zigcina imisindo namagama, izithombe nezindawo, kanti i-episodic buffer ihlanganisa konke.",
      "Umthamo mncane: inombolo edumile yizinto ezingu-**7 ± 2**, ucwaningo olusha lufika **cishe emaqoqweni angu-4** anencazelo.",
      "Ukuzijwayeza le misebenzi kukwenza ube ngcono kuyo uqobo. Ubufakazi bokuthi kukhulisa ubuhlakani noma amamaki esikole buncane.",
      "Ufuna ukuhlola owakho umthamo? Uhlobo “Ngokuhlehla” [ekuhlolweni kwenkumbulo](/izivivinyo/ukuhlolwa-kwenkumbulo) ngumsebenzi odumile walokhu.",
    ],
    sections: [
      {
        id: "iyini",
        h2: "Iyini inkumbulo yokusebenza? Ngamagama alula",
        blocks: [
          {
            t: "p",
            text: "Yingxenye yenkumbulo ocabanga ngayo. Ufunda lo musho uze uwuqede futhi usakhumbula ukuthi uqale kanjani: iyona leyo esebenzayo. Uzwa inombolo yocingo uyigcine uze uyithayiphe: nayo iyona.",
          },
          {
            t: "p",
            text: "Osazi bengqondo baseBrithani **u-Alan Baddeley noGraham Hitch** baqala ukusebenzisa leli gama ngencazelo yalo yanamuhla ngo-1974. Umbono wabo: ubuchopho abukhumbuli nje isikhashana, bugcina ulwazi “luvuliwe” ukuze bucabange, buqonde futhi bufunde. Yingakho ivame ukuqhathaniswa **nephepha lokubhala amanothi** noma **netafula lokusebenzela**.",
          },
          { t: "h3", text: "Izibonelo zansuku zonke" },
          {
            t: "ul",
            items: [
              "**Ukubala ekhanda:** ukuze uphindaphinde u-17 ngo-4, ugcina u-40 ngenkathi wengeza u-28.",
              "**Iresiphi:** ukhumbula “amaqanda amabili, uphehle, bese ufulawa” ngenkathi izandla zimatasa.",
              "**Indlela eya endaweni:** “ujike kwesesibili kwesokunxele, bese kwesokudla ekhemisi”, ungakukhohlwa ngaphambi kwekhemisi.",
              "**Ingxoxo:** ugcina umbuzo womunye umuntu ngenkathi esaqeda umusho.",
              "**Ukufunda:** ulandela umusho omude uhlanganise isiphetho sawo nesiqalo.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Zonke izibonelo zifana entweni eyodwa: ulwazi uludinga **imizuzwana noma imizuzu**, bese lunganyamalala. Lokho okudinga ngemva kwesonto kufanele kudlulele enkumbulweni yesikhathi eside.",
          },
        ],
      },
      {
        id: "imodeli-kabaddeley",
        h2: "Yakhiwe kanjani: imodeli kaBaddeley noHitch",
        blocks: [
          {
            t: "p",
            text: "Imodeli ka-1974 ihlukanisa lolu hlelo lube yingxenye elawulayo nezitoreji ezimbili. Ngo-2000 uBaddeley wengeza ingxenye yesine, i-episodic buffer. Kuseyimodeli eyaziwa kakhulu ezincwadini zesayensi yengqondo, futhi kuvela kuyo incazelo evame kakhulu yokuthi kungani umthamo mncane kangaka.",
          },
          {
            t: "table",
            caption: "Izingxenye ezine zemodeli kaBaddeley",
            head: ["Ingxenye", "Okwenzayo", "Isibonelo"],
            rows: [
              ["Umphathi omkhulu (central executive)", "Uqondisa ukunaka, ushintsha imisebenzi, unquma ukuthi yini engena ezitoreji. Yena akagcini lutho cishe.", "Ukunquma ukungalaleli umsakazo ngenkathi ubala ushintshi"],
              ["I-phonological loop", "Igcina imisindo namagama imizuzwana embalwa, ivuselelwe ngokuphinda ekhanda (izwi langaphakathi).", "Ukuziphindela inombolo yocingo ngokuthula"],
              ["I-visuospatial sketchpad", "Igcina izithombe, izimo nezindawo.", "Ukubona engqondweni ukuthi imoto imile kuphi, noma ukuphendula isimo ekhanda"],
              ["I-episodic buffer (kusukela ku-2000)", "Ihlanganisa umsindo, isithombe nencazelo kube yisigameko, futhi iyibhuloho eliya enkumbulweni yesikhathi eside.", "Ukukhumbula isigcawu esifushane: ubani osheni, kuphi"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Umdwebo wemodeli kaBaddeley: phezulu umphathi omkhulu, ngaphansi i-phonological loop, i-episodic buffer ne-visuospatial sketchpad, phansi inkumbulo yesikhathi eside",
            caption: "Imodeli kaBaddeley enezingxenye eziningi (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с подписями на зулу: «Umphathi omkhulu» сверху; «Phonological loop», «Episodic buffer», «Visuospatial sketchpad» в ряд; полоса «Inkumbulo yesikhathi eside» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Kungani kwahlukaniswa kanje? Ngoba izingxenye ziphazamiseka ngezindlela ezahlukene. Umuntu ophinda amagama ngokuzwakalayo ukhumbula uhlu lwamagama kabi kakhulu, kodwa iphethini cishe ngokufanayo. Ukulandela ichashazi elinyakazayo ngamehlo kona kuphazamisa inkumbulo yezindawo kakhulu kuneyamagama. Isiphetho: **amagama nezindawo** kunesitoreji sakho ngakunye, kulawulwa ndawonye phezulu.",
          },
        ],
      },
      {
        id: "umehluko",
        h2: "Inkumbulo yokusebenza nenkumbulo yesikhashana: umehluko",
        blocks: [
          {
            t: "p",
            text: "Lezi zinhlobo zivame ukuphanjaniswa. Ziyahlangana, kodwa azifani. Inkumbulo yesikhashana **iyagcina**, eyokusebenza **iyagcina futhi icubungule**, eyesikhathi eside **iyalondoloza**.",
          },
          {
            t: "table",
            head: ["", "Yesikhashana", "Yokusebenza", "Yesikhathi eside"],
            rows: [
              ["Yenza ini", "Igcina isikhashana", "Igcina futhi icubungule", "Ilondolozela kamuva"],
              ["Isikhathi", "Imizuzwana", "Imizuzwana, inqobo nje uma ulubambile ulwazi", "Kusukela emizuzwini kuya empilweni yonke"],
              ["Kungena okungakanani", "Izinto ezimbalwa", "Izinto ezimbalwa (cishe amaqoqo angu-4)", "Awukho umkhawulo otholakele"],
              ["Umsebenzi ovamile", "Phinda izinombolo ezingu-7 njengoba uzizwile", "Phinda izinombolo ezingu-7 ngokuhlehla", "Khumbula ukuthi udleni ekuseni izolo"],
            ],
            note: "Abacwaningi abaningi ababoni inkumbulo yesikhashana njengohlelo oluzimele, kodwa “njengengxenye yokugcina” yaleyo yokusebenza.",
          },
          {
            t: "cta",
            href: "/izivivinyo/ukuhlolwa-kwenkumbulo",
            title: "Phambili noma ngokuhlehla: zama kokubili",
            text: "Ukuhlolwa kunezinombolo, izinombolo ngokuhlehla negridi. Imizuzu emibili, akudingeki ubhalise.",
            button: "Hlola inkumbulo",
          },
        ],
      },
      {
        id: "umthamo",
        h2: "Kungena okungakanani?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "izinto, isilinganiso esidumile sikaGeorge Miller (1956)" },
              { value: "≈ 4", label: "amaqoqo, isilinganiso sikaNelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Ngo-1956 uGeorge Miller wabonisa ukuthi abantu bagcina cishe izinto **eziyisikhombisa**, kuhlanganiswe noma kususwe ezimbili: izinombolo, izinhlamvu noma amagama. Le “nombolo yomlingo” yaba ngomunye wemibono ecashunwa kakhulu kusayensi yengqondo.",
          },
          {
            t: "p",
            text: "Kamuva kwatholakala ukuthi isikhombisa siningi kakhulu. Uma ungavunyelwe ukuphinda ekhanda noma ukuhlanganisa, umkhawulo useduze **namaqoqo amathathu kuya kwamahlanu**; uNelson Cowan wakufingqa kanje: cishe amane. Iqoqo yinoma yini oyaziyo: u-R-S-A-S-A-B-C uyizinhlamvu eziyisikhombisa, kodwa amaqoqo amabili kuphela uma umfunda njenge-RSA ne-SABC.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Kungani amaqoqo esiza",
            text: "Akuyona ingozi ukuthi izinombolo zocingo nezamakhadi asebhange ziphrintwa ngamaqoqo. Ukuhlukanisa uchungechunge olude lube yizingcezu ozaziyo kuyindlela elula kakhulu yokubeka okuningi etafuleni elifanayo elincane.",
          },
          {
            t: "p",
            text: "Luhlala isikhathi esingakanani ulwazi? Ngaphandle kokuphinda **imizuzwana embalwa**: lapho nje ukunaka kusuka, okuqukethwe kuyafiphala noma kunike okusha indawo. Inqobo nje uma uphinda, luyahlala.",
          },
        ],
      },
      {
        id: "ukuqeqesha",
        h2: "Ingaqeqeshwa?",
        blocks: [
          {
            t: "p",
            text: "Lapha izindatshana ezidumile nocwaningo kuyahlukana. Umuntu ozijwayeza le misebenzi uba ngcono ngokuthembekile **kuyona uqobo**. Ukuthi inzuzo idlulela yini kokunye kuwumbuzo ovulekile.",
          },
          {
            t: "compare",
            good: {
              title: "Okuqinisekiswa yidatha",
              items: [
                "Ukuzijwayeza kuthuthukisa amaphuzu emsebenzini uqobo nakwefana kakhulu nawo.",
                "Amasu asiza ngokushesha: hlanganisa, phinda ekhanda, bhala phansi.",
                "Ukwehlisa umthwalo kuyasiza: imisebenzi embalwa ebanga ukunaka, indawo eningi yokubalulekile.",
              ],
            },
            bad: {
              title: "Okungaqinisekiswa",
              items: [
                "Ukuthi lokhu kuzijwayeza kukhulisa ubuhlakani.",
                "Ukuthi kuthuthukisa ngokuthembekile ukufunda, izibalo noma amamaki.",
                "Ukuthi umphumela uhlala isikhathi eside uma uyeka.",
              ],
            },
          },
          {
            t: "p",
            text: "Ukuhlaziywa okubili okukhulu kukaMonica Melby-Lervåg nozakwabo kuhlanganise izifundo ezingamashumi zokuqeqesha. Bathola intuthuko yesikhashana emisebenzini efanayo, kodwa hhayi inzuzo eqinisekisayo kubuhlakani nakwamanye amakhono akude. Lokhu kuyahambisana nengxoxo ebanzi [ngokuthuthukisa inkumbulo nokuthi imidlalo yobuchopho iyasiza yini](/izindatshana/ukuthuthukisa-inkumbulo).",
          },
          { t: "h3", text: "Phila “netafula” elincane" },
          {
            t: "steps",
            items: [
              { title: "Bhala phansi", text: "Izinhlu, amanothi nemidwebo kukhipha ulwazi ekhanda kunike indawo yokucabanga." },
              { title: "Hlanganisa", text: "Yenza izinombolo, izinyathelo nemibono kube amaqoqo ambalwa anencazelo esikhundleni sezinto eziningi ezincane." },
              { title: "Into eyodwa ngesikhathi", text: "Njalo lapho ushintsha, umphathi omkhulu kufanele aphinde “alayishe” umsebenzi. Izikhathi zokugxila ziyasiza: zama [indlela ye-Pomodoro](/izindatshana/indlela-ye-pomodoro)." },
              { title: "Phinda ekhanda", text: "Ukuphinda buthule kugcina i-phonological loop “yintsha” imizuzwana edingekayo." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Lo mthamo uyashintsha kancane kancane ngeminyaka, kanti ukukhathala nengcindezi kuwunciphisa isikhashana. Uma izinkinga zenkumbulo ziphazamisa impilo yakho yansuku zonke, khuluma nodokotela: imidlalo nezivivinyo azithathi indawo yakhe.",
          },
        ],
      },
      {
        id: "imisebenzi",
        h2: "Imisebenzi yokuzwa imikhawulo yetafula",
        blocks: [
          {
            t: "p",
            text: "Imisebenzi ayibakhi kabusha ubuchopho, kodwa ikwenza uzwe ukuthi itafula lincane kangakanani futhi ikuqeqeshe ukugxila. Ngamunye uthatha imizuzu embalwa.",
          },
          {
            t: "ul",
            items: [
              "**Izinombolo ngokuhlehla:** buka uchungechunge bese uluthayipha luhlehla. Khetha u-“Ngokuhlehla” [ekuhlolweni kwenkumbulo](/izivivinyo/ukuhlolwa-kwenkumbulo).",
              "**Izindawo egridini:** khumbula ukuthi yiziphi izikwele ezikhanyile nokulandelana kwazo. Umdlalo “Ibhodi Lenkumbulo” ku-Brainura usekelwe kuwo lo mbono.",
              "**Into engabonakali:** emdlalweni “Impukane” ulandela ukunyakaza ekhanda ungakuboni.",
              "**Ukubamba umthetho naphezu kwesiphazamiso:** [ovivinyweni lwe-Stroop](/izivivinyo/uvivinyo-lwe-stroop) kufanele ukhethe umbala ngenkathi igama lifuna ukufundwa.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Isho ukuthini i-working memory ngesiZulu?",
        a: "Inkumbulo yokusebenza: iphepha lamanothi ekhanda lakho. Yizinto ezimbalwa ozibambile manje ukuze uzisebenzise, njengenombolo oyihlanganisayo noma indlela oyilandelayo.",
      },
      {
        q: "Iyafana nenkumbulo yesikhashana?",
        a: "Hhayi ngokuphelele. Inkumbulo yesikhashana igcina ulwazi isikhashana, eyokusebenza ilugcine futhi ikuvumele usebenze ngalo. Abacwaningi abaningi babona eyokuqala njengengxenye yeyesibili.",
      },
      {
        q: "Yini evamile?",
        a: "Kubantu abadala abaningi kungena cishe amaqoqo amane anencazelo uma bengavunyelwe ukuphinda ekhanda noma ukuhlanganisa. Isilinganiso esidala “isikhombisa, kuhlanganise noma kususwe okubili” siphezulu kakhulu. Ngezinombolo ngokuhlehla abaningi bafika ku-4–6.",
      },
      {
        q: "Isho ini ngobuhlakani?",
        a: "Kuyahambisana: abantu abanomthamo omkhulu ngokwesilinganiso bathola nemiphumela ephezulu ezivivinyweni zobuhlakani. Kodwa ukuzijwayeza le misebenzi akubukhulisi ubuhlakani, ngokokuhlaziywa okukhulu.",
      },
      {
        q: "Ngingayikhulisa?",
        a: "Emisebenzini ethile yebo: amaphuzu ayakhuphuka ngokuzijwayeza. Empilweni yansuku zonke kusiza kakhulu ukubhala phansi, ukuhlanganisa ngamaqoqo nokwenza into eyodwa ngesikhathi.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/izivivinyo/ukuhlolwa-kwenkumbulo", title: "Ukuhlolwa kwenkumbulo", body: "Izinombolo, izinombolo ngokuhlehla negridi: thola umthamo wakho." },
      { href: "/izindatshana/ukuthuthukisa-inkumbulo", title: "Ukuthuthukisa inkumbulo", body: "Okuboniswa ucwaningo ngemidlalo yobuchopho." },
      { href: "/izindatshana/indlela-ye-pomodoro", title: "Indlela ye-Pomodoro", body: "Isibali-sikhathi nezikhathi zokugxila: ukushintsha okuncane phakathi kwemisebenzi." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Umphumela we-Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "umphumela-we-dunning-kruger",
    name: "Umphumela we-Dunning-Kruger",
    blurb: "Kungani abaqalayo bevame ukuzethemba kakhulu, nokuthi kungani abanye abacwaningi bewubona njengenkohliso yezibalo.",
    title: "Umphumela we-Dunning-Kruger: incazelo nezibonelo",
    description:
      "Umphumela we-Dunning-Kruger (Dunning-Kruger effect) ngamagama alula: ucwaningo luka-1999, igrafu yangempela, izibonelo, ukugxekwa kwawo novivinyo oluncane.",
    h1: "Umphumela we-Dunning-Kruger: uyini futhi ukhona ngempela?",
    cluster: "umphumela we-Dunning-Kruger · Dunning-Kruger effect · izibonelo",
    lead:
      "Umphumela we-Dunning-Kruger (Dunning-Kruger effect) uchaza ukuthi abantu abanemiphumela ephansi kakhulu emsebenzini bavame ukuzibeka phezulu kakhulu, kanti abangcono kakhulu bazibeka phansi kancane. UDavid Dunning noJustin Kruger bawuchaza ocwaningweni luka-1999; udume kakhulu futhi kuphikiswana ngawo kakhulu.",
    takeaways: [
      "Kalula nje: **lapho wazi okuncane ngento, kunzima ukubona ukuthi wazi okuncane kangakanani**, ngoba uzihlola ngekhono elifanayo owenza ngalo.",
      "Ocwaningweni luka-1999 ikota ephansi kakhulu yayisesilinganisweni se-**percentile yama-12**, kodwa yazibeka cishe **kweyama-62**.",
      "Ijika elidumile “lentaba yobuwula” ne-“sigodi sokuphelelwa ithemba” **aliveli ocwaningweni**. Igrafu yangempela ilula.",
      "Abanye abacwaningi babona lo mphumela **ikakhulu njengephutha lezibalo**, abanye bathola umphumela wangempela kodwa omncane. Bavumelana ngokukodwa: uvame ukwenziwa mkhulu kunalokho oyikho.",
      "Yenza [uvivinyo oluncane olungezansi](#autotest): qala uqagele amaphuzu akho, bese uqhathanisa.",
    ],
    sections: [
      {
        id: "uyini",
        h2: "Uyini lo mphumela? Ngamagama alula",
        blocks: [
          {
            t: "p",
            text: "Lo mphumela **uyiphutha lokucabanga ekuzihloleni**, uhlobo oluthile lokuzibeka phezulu. Umuntu ongenalo ikhono uvame ukubeka umphumela wakhe ngaphezu kwesilinganiso. Ababhali bakuchaza ngo-“mthwalo ophindwe kabili”: ulwazi oludingekayo ukuze wenze kahle luyilona olufanayo oludingekayo ukuze ubone ukuthi wenza kabi.",
          },
          {
            t: "p",
            text: "Akukhulunywa ngobuhlakani jikelele, futhi akukhulunywa “ngeziwula ezicabanga ukuthi zihlakaniphile”. Sonke singabaqalayo ezintweni eziningi. Uchaza ukuthi noma ubani angazihlola kabi kanjani lapho enolwazi oluncane.",
          },
          {
            t: "quote",
            text: "Ukungazi kuvame ukuzala ukuzethemba kakhulu kunolwazi.",
            cite: "Charles Darwin, “The Descent of Man” (1871): yilo musho oqala indatshana kaKruger noDunning",
          },
          { t: "h3", text: "Izibonelo zomphumela we-Dunning-Kruger" },
          {
            t: "ul",
            items: [
              "**Abashayeli abasha** bazizwa beqiniseke kakhulu ngemva kwamasonto ambalwa: abakahlangani nezimo ezingababonisa okuhlukile.",
              "**Umuntu osanda kufunda i-chess** ushaya abangani bakhe, alindele ukuwina nasekilabhini, lapho kubonakala khona ukuthi ushiywe kangakanani.",
              "**Enyangeni yokuqala emsebenzini omusha** umbiko wakho ubukeka umuhle kakhulu; uzakwenu onolwazi ubona izikhala osanda kuqala angakaziboni.",
              "**Olunye uhlangothi:** kuchwepheshe umsebenzi ubukeka ulula kuwo wonke umuntu, ngakho uzibeka ngaphezudlwana kwesilinganiso nje.",
            ],
          },
        ],
      },
      {
        id: "ucwaningo",
        h2: "Uvelaphi: ucwaningo luka-1999",
        blocks: [
          {
            t: "p",
            text: "Ngo-1999 uJustin Kruger noDavid Dunning baseCornell University bashicilela indatshana ethi “Unskilled and Unaware of It” (“Abangenakhono futhi abangakwazi lokho”). Ezifundweni ezine abafundi benza izivivinyo **zamahlaya, zokucabanga nezohlelo lolimi lwesiNgisi**, bese beqagela ukuthi benze kahle kangakanani uma beqhathaniswa nabanye.",
          },
          {
            t: "p",
            text: "NgokukaDunning umbono wavela endabeni yephephandaba ka-1995: umphangi webhange wagcoba ijusi kalamula ebusweni, ekholelwa ukuthi amakhamera ngeke ambone. Indaba ayikhohlakali, kodwa ucwaningo lumayelana nabafundi abajwayelekile nezivivinyo ezijwayelekile.",
          },
          {
            t: "bars",
            title: "Ikota ephansi kakhulu kuKruger noDunning (1999)",
            unit: "percentile",
            items: [
              { label: "Umphumela wabo wangempela", value: 12 },
              { label: "Lapho bazibeka khona", value: 62, highlight: true },
            ],
            note: "Isilinganiso sezifundo, njengasesifinyezweni sendatshana. Abangcono kakhulu bona bazibeka phansi kancane.",
          },
          {
            t: "p",
            text: "Kolunye ucwaningo ukuqeqeshwa okufushane kokucabanga kwathuthukisa kokubili umphumela nokunemba kokuzihlola kulabo ababephansi kakhulu. Yilona phuzu elikhulu lababhali lokuthi ukuzibeka phezulu kwakuvela ekushodeni kwekhono, hhayi esifisweni sokubukeka kahle.",
          },
        ],
      },
      {
        id: "ijika",
        h2: "Ijika le-Dunning-Kruger: elangempela nelidumile",
        blocks: [
          {
            t: "p",
            text: "Uma usesha igrafu, uthola ijika elimangazayo: ukuzethemba kukhuphuka kuze kufike “entabeni yobuwula”, kuwele “esigodini sokuphelelwa ithemba”, bese kukhuphuka kancane kuya ebuchwephesheni. Kuyisithombe esihle sokufunda, kodwa **ucwaningo luthole okunye**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Ucwaningo lwabonisa ukuthi ukuzethemba kuqala kukhuphuke kakhulu bese kuyawa.",
                fact: "Wonke umuntu wakalwa kanye. Igrafu ibonisa imigqa emibili emaqenjini amane ekhono: umphumela wangempela ukhuphuka kakhulu, ukuzihlola kancane. Ayikho intaba nesigodi.",
              },
              {
                myth: "Abaqalayo bacabanga ukuthi bangcono kunochwepheshe.",
                fact: "Ababephansi bazibeka ngaphezu kwesilinganiso, kodwa bahlala bengaphansi kwalapho abaphezulu bazibeka khona.",
              },
              {
                myth: "Lo mphumela ufakazela ukuthi abantu abazethembayo abanakhono.",
                fact: "Uchaza ukuthambekela emaqenjini, hhayi umthetho womuntu oyedwa. Abaningi abazethembayo banekhono, nabaningi abaqalayo bathobekile.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Imigqa emibili emakoteni amane: i-percentile yangempela ikhuphuka kakhulu isuka cishe ku-12 iya ku-86, ukuzihlola kancane kusuka cishe ku-60 kuya ku-75",
            caption: "Isimo segrafu yokuqala: umphumela wangempela nokuzihlola ngekota yekhono.",
            brief: "Тот же график, что в EN, с подписями на зулу: ось X — «Ikota ephansi», «Yesi-2», «Yesi-3», «Ikota ephezulu»; линии «Umphumela wangempela» и «Ukuzihlola». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "ukhona-ngempela",
        h2: "Ukhona ngempela umphumela we-Dunning-Kruger?",
        blocks: [
          {
            t: "p",
            text: "Lona umbuzo obaluleke kakhulu, impendulo ethembekile ithi: **ngokwengxenye, futhi mncane kunalokho okuvame ukushiwo**.",
          },
          { t: "h3", text: "Abathi “ikakhulu yizibalo”" },
          {
            t: "p",
            text: "Ngo-2016 no-2017 u-Edward Nuhfer nozakwabo basebenzisa **izinombolo ezingahleliwe** esikhundleni sokuzihlola kwangempela. Zidwetshwe ngendlela ka-1999, zanikeza isithombe esifana kakhulu: iqembu eliphansi “lizibeka phezulu”, eliphezulu “lizibeka phansi”. Kwanele izinto ezimbili ezivamile: ukubuyela esilinganisweni (imiphumela eyeqisayo iyingxenye yenhlanhla) nomkhuba wacishe wonke umuntu wokuzibeka ngaphezudlwana kwesilinganiso.",
          },
          {
            t: "p",
            text: "Ngo-2020 uGilles Gignac noMarcin Zajenkowski bahlola lo mbono ngezindlela ezigwema lolo gibe, besebenzisa idatha yezivivinyo zobuhlakani. Isiphetho sabo: lo mphumela **ikakhulu** uyiphutha lezibalo, ingxenye yangempela mncane.",
          },
          { t: "h3", text: "Abathi “kukhona okusele kwangempela”" },
          {
            t: "p",
            text: "Ngo-2021 uRachel Jansen, u-Anna Rafferty noTom Griffiths baqoqa idatha entsha yezivivinyo zohlelo lolimi nokucabanga, bakha imodeli ebala umsindo wezibalo nomkhuba othi “ngingaphezu kwesilinganiso”. Lezi zizathu ezimbili azanelanga: ababephansi kakhulu **babethintwa kancane yizinkomba** zokuthi benze kahle noma kabi.",
          },
          {
            t: "compare",
            good: {
              title: "Okuqinisekisiwe",
              items: [
                "Abantu ngokuvamile abanembi uma behlola imiphumela yabo.",
                "Kwabaphansi kakhulu ukuzihlola kuphezulu ngokwesilinganiso.",
                "Impendulo evela kwabanye nokufunda kwenza ukuzihlola kunembe kakhudlwana.",
              ],
            },
            bad: {
              title: "Okungaqinisekisiwe",
              items: [
                "Ijika elimangazayo “lentaba yobuwula”.",
                "Ukuthi abanekhono elincane kakhulu yibo abazethemba kakhulu.",
                "Ukunamathisela amalebula kubantu ngabanye.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Zihlole: uvivinyo oluncane",
        blocks: [
          {
            t: "p",
            text: "Imiphumela yamaqembu ayinakuphindwa kumuntu oyedwa, kodwa umbono ungawuzwa: umuzwa othi “ngenze kahle” awuhambisani njalo nomphumela. Qagela ngaphambi kokubona umbuzo wokuqala.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "emsebenzini",
        h2: "Ukuzihlola emsebenzini: uwugwema kanjani lo gibe",
        blocks: [
          {
            t: "p",
            text: "Ungakugwema kanjani ukuphambanisa ukuzethemba nekhono? Ezingxoxweni zomsebenzi abantu bathanda ukuwufuna kwabanye, kodwa kuwusizo kakhulu ukuwufuna kuwe. Qhathanisa ukuzihlola kwabafakizicelo noma kozakwenu nomsebenzi owenziwayo esikhundleni sokuzethemba abakubonisayo: ukuzethemba nekhono akuhambisani kakhulu njengoba kucatshangwa.",
          },
          {
            t: "steps",
            items: [
              { title: "Qhathanisa nokungaphandle", text: "Izinombolo, izikhathi ezinqunyiwe, imibono yabanye. Umuzwa wokuqiniseka uwulwazi, hhayi ubufakazi." },
              { title: "Cela umbono oqondile", text: "U-“Yini obungayishintsha?” unikeza okuningi kuno-“Bekukuhle?”." },
              { title: "Izisekelo kuqala, bese uyahlulela", text: "Ngisho nokuqeqeshwa okufushane kokucabanga kwenza ukuzihlola kwababambiqhaza ngo-1999 kwanemba kakhudlwana." },
              { title: "Khumbula nogibe oluphambene", text: "Abantu abanekhono bavame ukuzibeka phansi. Ukuzizwa ungumkhohlisi naphezu kwemiphumela emihle kubizwa nge-imposter syndrome: yinto ehlukile." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Le ngenye yezindawo ezingabonwa yingqondo. Enye uyithola [ovivinyweni lwe-Stroop](/izivivinyo/uvivinyo-lwe-stroop): ukwazi iqhinga akuvimbi igama ukuba likulibazise.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Lo mphumela usho ukuthini ngamagama alula?",
        a: "Umuntu osazi okuncane ngento uvame ukuzibeka phezulu, ngoba amaphutha uwabona ngekhono elifanayo owagwema ngalo.",
      },
      {
        q: "Yini isibonelo somphumela we-Dunning-Kruger?",
        a: "Umshayeli omusha ocabanga ukuthi useyingcweti ngemva kwamasonto ambalwa; osanda kufunda i-chess oqinisekile ukuthi uzowina ekilabhini; uzakwenu omusha oziqhenya ngombiko onezikhala angakaziboni. Kuwukuthambekela emaqenjini, hhayi ukuxilonga nesizathu sokunamathisela ilebula.",
      },
      {
        q: "Likhona ijika “lentaba yobuwula”?",
        a: "Cha. Kuwumdwebo odumile, hhayi okutholwe ucwaningo luka-1999: wonke umuntu wakalwa kanye, igrafu ayinantaba nesigodi.",
      },
      {
        q: "Uthini umphumela ophambene nawo?",
        a: "Abantu abanekhono bavame ukuzibeka phansi, becabanga ukuthi okulula kubo kulula kuwo wonke umuntu. Umuzwa oqhubekayo wokuthi awufanelwe yimpumelelo yakho ubizwa nge-imposter syndrome, okuyinto ehlukile.",
      },
      {
        q: "Ngingenzani ngawo?",
        a: "Qhathanisa umuzwa othi “kuhambe kahle” nomphumela oqondile, cela umbono, futhi ufunde izisekelo ngaphambi kokwahlulela umsebenzi wakho.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/izivivinyo/uvivinyo-lwe-stroop", title: "Uvivinyo lwe-Stroop", body: "Ukufunda okuzenzakalelayo kuyinqoba kanjani inhloso yakho." },
      { href: "/izindatshana/ukuthuthukisa-inkumbulo", title: "Ukuthuthukisa inkumbulo", body: "Omunye umbono odumile uqhathaniswa nedatha." },
      { href: "/izindatshana/inkumbulo-yokusebenza", title: "Inkumbulo yokusebenza", body: "Itafula elincane okudlula kulo yonke imicabango." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Indlela ye-Pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "indlela-ye-pomodoro",
    name: "Indlela ye-Pomodoro",
    blurb: "I-pomodoro timer yamahhala nendlela esebenza ngayo: izinyathelo, ukufunda, ucwaningo ngamakhefu.",
    title: "Indlela ye-Pomodoro (Pomodoro technique) ne-timer",
    description:
      "I-pomodoro timer yamahhala: umsebenzi wemizuzu engu-25, ikhefu lemizuzu engu-5, ikhefu elide ngemva kwemizuliswano engu-4. Indlela ye-Pomodoro ngesiZulu.",
    h1: "Indlela ye-Pomodoro ne-pomodoro timer",
    cluster: "indlela ye-Pomodoro · Pomodoro technique · pomodoro timer · ukufunda",
    lead:
      "Thepha u-“Qala” usebenze imizuzu engu-25 emsebenzini owodwa. Lapho i-timer ikhala: ikhefu lemizuzu engu-5. Ngemva kwemizuliswano emine ikhefu liba lide. Yiyo yonke-ke indlela ye-Pomodoro (Pomodoro technique); i-timer engezansi ikubalela, mahhala futhi akudingeki ubhalise.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Le ndlela** ihlukanisa umsebenzi ube **yimizuliswano yemizuzu engu-25** (ama-“pomodoro”) **enamakhefu emizuzu engu-5**, nangemva kowesine **ikhefu lemizuzu engu-15–30**.",
      "**UFrancesco Cirillo** wayisungula ekupheleni kwawo-1980: esengumfundi wayekala isikhathi sokufunda nge-timer yasekhishini eyisimo sikatamatisi.",
      "Isebenza kanje ikakhulu: kuba lula ukuqala, ukunaka kuvikeleka kangcono eziphazamisweni, amakhefu afika ngaphambi kokuba amandla aphele.",
      "Ucwaningo oluqondile ngayo luncane, kodwa ucwaningo ngamakhefu luyawusekela umbono: amakhefu amafushane ahleliwe asiza ukugcina ukunaka nokukhathala kancane.",
      "Imizuzu engu-25 iyisiqalo, hhayi umthetho. Izikhathi uzishintsha ezilungiselelweni ze-timer.",
    ],
    sections: [
      {
        id: "iyini",
        h2: "Iyini indlela ye-Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Kuyindlela **yokuphatha isikhathi** esekelwe ezikhathini ezimfushane zokugxila ne-timer. Esikhundleni so-“usuku lonke ngombiko” wenza isithembiso esilula: imizuzu engu-25, lo msebenzi kuphela.",
          },
          {
            t: "steps",
            items: [
              { title: "Khetha umsebenzi", text: "Nquma ukuthi le pomodoro ingeyani. Into eyodwa, encane ngokwanele ukuba uqale manje." },
              { title: "Sebenza imizuzu engu-25", text: "Qala i-timer ungavumeli lutho lukuphazamise ize ikhale. Uma kufika omunye umcabango, wubhale phansi ubuyele emsebenzini." },
              { title: "Ikhefu lemizuzu engu-5", text: "Sukuma, zelule, buka ngefasitela, phuza ingilazi yamanzi. Kungcono ube kude nesikrini." },
              { title: "Ngemva kwama-pomodoro amane: ikhefu elide", text: "Imizuzu engu-15–30. Bese kuqala umjikelezo omusha." },
            ],
          },
          { t: "h3", text: "Kungani ibizwa nge-Pomodoro?" },
          {
            t: "p",
            text: "Pomodoro yigama lesiNtaliyane elisho **utamatisi**. UFrancesco Cirillo wayisungula le ndlela ekupheleni kwawo-1980 esengumfundi e-Italy. Ukuze azenze afunde ekhaya, wayesetha i-timer yasekhishini eyisimo sikatamatisi azithembise ukuthi akukho okuzomphazamisa ize ikhale. Igama lanamathela endleleni nasemzuliswaneni ngamunye wemizuzu engu-25.",
          },
        ],
      },
      {
        id: "i-timer",
        h2: "Uyisebenzisa kanjani i-pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "U-**“Qala” no-“Misa isikhashana”** baqala futhi bamise umzuliswano wamanje. Isikhathi sibonakala nasethebhini yesiphequluli, ngakho ungashintshela ewindini lakho lomsebenzi.",
              "U-**“Yeqa”** uya emzuliswaneni olandelayo, u-**“Setha kabusha”** uqala lona wamanje kabusha.",
              "**Ezilungiselelweni** ushintsha ubude bomsebenzi, bekhefu elifushane nelide, nenani lama-pomodoro ngaphambi kwekhefu elide (isibonelo 50/10).",
              "Ekupheleni komzuliswano uzwa umsindo othambile. Amachashazi angaphansi kwe-timer abonisa ukuthi ukuphi emjikelezweni, isibali sibonisa ama-pomodoro anamuhla.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ithebhu ingahlala ngemuva: i-timer ibala kusukela esikhathini sokuphela, ngakho ayisali emuva, ngisho nalapho ithebhu ifihliwe.",
          },
        ],
      },
      {
        id: "kungani-isebenza",
        h2: "Kungani indlela ye-Pomodoro isebenza",
        blocks: [
          {
            t: "p",
            text: "Ucwaningo ngale ndlela uqobo luyindlala ngokumangazayo. Kodwa ingxenye yayo ngayinye ibhekana nenkinga eyaziwayo yokunaka: yingakho ivame ukubonwa njengekhambi elilula lokuhlehlisa umsebenzi.",
          },
          {
            t: "table",
            head: ["Inkinga", "Okwenziwa yile ndlela"],
            rows: [
              ["Kunzima ukuqala umsebenzi omkhulu", "Imizuzu engu-25 iyisithembiso esincane nesicacile; ukuqala kulula kuno-“ukuqeda umbiko”."],
              ["Iziphazamiso ezingapheli", "Okuphazamisayo ukubhalela kamuva esikhundleni sokukwenza manje: ukunaka kuhlala emsebenzini owodwa."],
              ["Ukunaka kuyehla ngokuhamba kwesikhathi", "Amakhefu afika ngohlelo, ngaphambi kokuba amandla aphele, hhayi ngemva kwalokho."],
              ["Ukushintsha phakathi kwemisebenzi", "Umsebenzi owodwa nge-pomodoro. Ukushintsha ngakunye kuphoqa [inkumbulo yokusebenza](/izindatshana/inkumbulo-yokusebenza) ukuba ilayishe umsebenzi futhi."],
              ["Isikhathi siphela ungaboni", "Inani lama-pomodoro libonisa ukuthi izinto zithatha isikhathi esingakanani ngempela, ukuhlela kube lula."],
            ],
          },
          { t: "h3", text: "Ucwaningo luthini ngamakhefu" },
          {
            t: "p",
            text: "Ocwaningweni luka-2011 u-Atsunori Ariga no-Alejandro Lleras banikeza abantu umsebenzi oyisicefe wemizuzu engu-50 odinga ukunaka njalo. Ngokuvamile ukusebenza kuyehla ngaleso sikhathi. Kulabo abashintshela kabili isikhashana komunye umsebenzi **akuzange kwehle**. Incazelo yababhali: ikhefu elifushane livumela ubuchopho “buqale kabusha” umgomo, ukunaka kungagugi.",
          },
          {
            t: "p",
            text: "Ocwaningweni luka-2023 uFelicitas Biwer nozakwabo baqhathanisa **amakhefu amisiwe**, njengakule ndlela, namakhefu abafundi ababewathatha lapho bethanda. Ngamakhefu amisiwe abafundi babika **ukukhathala okuncane, ukugxila okwengeziwe nogqozi olukhudlwana**, benza cishe umsebenzi olinganayo.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Idatha isekela umbono jikelele, amakhefu amafushane njalo, kodwa hhayi izinombolo eziqondile. Akukho mlingo owenzeka emzuzwini wama-25.",
          },
        ],
      },
      {
        id: "ukufunda",
        h2: "I-Pomodoro yokufunda nokulungiselela izivivinyo",
        blocks: [
          {
            t: "p",
            text: "Abokuqala ukuyizama kwaba ngabafundi, futhi ikufanele ukufunda: uhlala isikhathi eside, konke kuyaphazamisa, okunzima kakhulu ukuqala. Asithembisi ukuthi “uzofunda ngokushesha okuphindwe kabili”: ayikusheshisi ukuqonda, kodwa ikusiza uqale kaningi uzulazule kancane.",
          },
          {
            t: "ul",
            items: [
              "**Hlela ngama-pomodoro:** “amabili esahluko sesithathu, eyodwa yezibonelo” kulula ukukugcina kuno-“ukufunda ibhayoloji”.",
              "**Okungenani i-pomodoro eyodwa yokuzikhumbuza.** Ukuphendula imibuzo ngekhanda kuqinisa kakhulu kunokufunda futhi.",
              "**Phumula ngempela ngekhefu.** Ukuskrola efonini nakho kuwumsebenzi wobuchopho; ukuhambahamba kancane noma ingilazi yamanzi kungcono.",
              "**Sabalalisa ama-pomodoro esifundo esisodwa ezinsukwini ezimbalwa** esikhundleni sokuwafaka ebusuku obubodwa.",
              "**Ifoni kwelinye igumbi** ngaleyo mizuzu engu-25. Umthetho olula kakhulu osebenzayo.",
            ],
          },
          {
            t: "p",
            text: "Mangaki ama-pomodoro ngosuku? Alikho inani elimisiwe: abantu abaningi benza angu-6–10 ngosuku lomsebenzi wengqondo, kodwa qala ngambalwa ubone ukuthi mangaki ongawenza ngaphandle kokuthi izinga lehle.",
          },
        ],
      },
      {
        id: "emsebenzini",
        h2: "I-Pomodoro emsebenzini",
        blocks: [
          {
            t: "p",
            text: "Emsebenzini isitha esikhulu yiziphazamiso: imiyalezo, izingcingo, “umbuzo omncane nje”. I-pomodoro eqhubekayo iyisizathu esizwakalayo sokuphendula kamuva kancane.",
          },
          {
            t: "compare",
            good: {
              title: "Ifanele",
              items: [
                "Imibhalo, ikhodi, ukuhlaziya, ukuklama: umsebenzi ojulile owodwa.",
                "Izinto ohlala uzihlehlisa.",
                "Imisebenzi emincane ndawonye: i-pomodoro eyodwa yawo wonke ama-imeyili.",
              ],
            },
            bad: {
              title: "Ayifanele",
              items: [
                "Umsebenzi owakhiwe ngeziphazamiso (ukusiza amakhasimende).",
                "Umsebenzi ojulile wehora noma ngaphezulu: umzuliswano omude ungafaneleka kangcono.",
                "Imihlangano nomsebenzi weqembu.",
              ],
            },
          },
          {
            t: "p",
            text: "I-Pomodoro noma ukuhlukanisa ikhalenda ngezikhathi? Akuphikisani. Ikhalenda inquma **ukuthi yini** oyenzayo ngasiphi isikhathi, i-pomodoro **ukuthi usebenza kanjani** ngaphakathi kwaleso sikhathi.",
          },
        ],
      },
      {
        id: "amaphutha",
        h2: "Amaphutha avamile nendlela yokuyivumelanisa nawe",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Kufanele kube yimizuzu engu-25 ncamashi.", fact: "U-25/5 uyindinganiso kaCirillo. Abantu abaningi bazizwa kangcono ngo-50/10 noma ngo-15/3. Okubalulekile umzuliswano omisiwe nekhefu langempela." },
              { myth: "Ukweqa ikhefu konga isikhathi.", fact: "Amakhefu ayingxenye yale ndlela. Ngaphandle kwawo ukunaka kuyafiphala kakade ehoreni lesibili." },
              { myth: "I-pomodoro ephazamisekile nayo iyabalwa.", fact: "Endleleni yokuqala ephazamisekile ayibalwa: uqala kabusha. Isibali sibonisa isikhathi sakho sangempela sokugxila." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Abanye abantu bayabuza ukuthi iyasiza yini uma une-ADHD. Abaningi bathola imizuliswano ene-timer isiza, kodwa imibuzo nge-ADHD yixoxe nodokotela noma nosazi wengqondo.",
          },
          {
            t: "cta",
            href: "/izivivinyo/ithebula-le-schulte",
            title: "Fudumeza ukunaka kwakho",
            text: "Umzuzu owodwa ngethebula le-Schulte uyindlela enhle yokungena esimweni somsebenzi ngaphambi kwe-pomodoro yokuqala.",
            button: "Ithebula le-Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Yiziphi izinyathelo zale ndlela?",
        a: "Khetha umsebenzi owodwa, setha i-timer yemizuzu engu-25, sebenza ize ikhale, thatha ikhefu lemizuzu engu-5, futhi ngemva kwemizuliswano emine uthathe ikhefu elide lemizuzu engu-15–30.",
      },
      {
        q: "Iyiphi engcono: 25/5 noma 50/10?",
        a: "Alukho ucwaningo olubonisa ukuthi imizuzu engu-25 iyona ephelele. U-25/5 kulula ukuqala ngawo, u-50/10 ufanele umsebenzi ojulile othatha isikhathi ukungena kuwo. Zama kokubili ugcine okukusebenzelayo.",
      },
      {
        q: "Ngenzeni ngekhefu lemizuzu engu-5?",
        a: "Okuvuselela ukunaka: sukuma, zelule, hambahamba, phuza amanzi, buka kude. Ukuqala umsebenzi omusha noma ukunyamalala emiyalezweni akuwona umqondo omuhle.",
      },
      {
        q: "Ngenzeni uma ngiphazanyiswa phakathi?",
        a: "Uma kungalinda, kubhale phansi ubuyele emsebenzini. Uma kungenakulinda, misa i-pomodoro, uxazulule udaba, bese uqala entsha.",
      },
      {
        q: "I-timer isebenza ngaphandle kwe-inthanethi?",
        a: "Yebo. Uma ikhasi selivulwe kanye, isebenza ethebhini yesiphequluli ngaphandle kwedatha ne-akhawunti. Izilungiselelo nenani lanamuhla kuhlala kusiphequluli sakho.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/izivivinyo/ithebula-le-schulte", title: "Ithebula le-Schulte", body: "Thola izinombolo ngokulandelana ungasusi amehlo maphakathi." },
      { href: "/imidlalo-yobuchopho/uvivinyo-lwe-bourdon", title: "Isivivinyo Bourdon", body: "Thola ubale izimpawu ezifunwayo: umsebenzi odumile wokunaka okuqhubekayo." },
      { href: "/izindatshana/inkumbulo-yokusebenza", title: "Inkumbulo yokusebenza", body: "Kungani ukushintsha phakathi kwemisebenzi kudla ukunaka." },
    ],
    published: "2026-12-27",
  },
];
