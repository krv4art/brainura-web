// Mga artikulo sa Filipino, ikalawang bahagi (05.12.2026): working memory, Dunning-Kruger effect, pomodoro technique.
// Core — docs/growth/seo/pages/learn/<key>.fil.md. Datos at sanggunian gaya ng EN. «Ikaw/mo».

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

export const FIL_ARTICLES_2: Article[] = [
  // ───────────────────────── Working memory ─────────────────────────
  {
    key: "working-memory",
    slug: "working-memory",
    name: "Working memory",
    blurb: "Ano ang working memory, paano ito ipinapaliwanag ng modelo ni Baddeley at gaano karami ang kasya rito.",
    title: "Working memory: ano ito, paano gumagana, nasasanay ba?",
    description:
      "Ang working memory ay notebook ng pag-iisip: ilang bagay na sandaling hawak at pinoproseso. Ang modelo ni Baddeley, kapasidad at kaibahan sa short-term memory.",
    h1: "Working memory: ano ito at paano gumagana",
    cluster: "working memory · short-term memory · modelo ni Baddeley",
    lead:
      "Ang working memory ay maliit na mesa sa isip kung saan hinahawakan mo ang impormasyon nang ilang segundo hanggang may gawin ka rito: magkuwenta sa isip, sundan ang direksyon ng navigation, hindi mawala sa daloy ng usapan. Maliit ang espasyo, pero halos lahat ng iniisip mo ay dumadaan dito.",
    takeaways: [
      "**Ang sistemang ito** ay humahawak ng kaunting impormasyon nang ilang segundo at nagpapahintulot na iproseso ito. Humahawak lang ang short-term memory; humahawak at nagpoproseso ang isang ito.",
      "Pinakakilalang paliwanag ang **modelo nina Baddeley at Hitch**: kinokontrol ng “central executive” ang atensyon, may dalawang hiwalay na imbakan para sa tunog at salita at para sa larawan at lokasyon, at pinagdudugtong ng episodic buffer ang lahat.",
      "Maliit ang kapasidad: ang klasikong numero ay **7 ± 2** elemento, ang mas bagong pag-aaral ay **mga 4** na makabuluhang yunit.",
      "Pinagagaling ng pagsasanay sa ganitong gawain ang gawain mismo. Halos walang ebidensya na itinataas nito ang talino o resulta sa pag-aaral.",
      "Gusto mong subukan? Klasikong gawain para rito ang mode na “baligtad na numero” sa [memory test](/mga-test/memory-test).",
    ],
    sections: [
      {
        id: "ano-ito",
        h2: "Ano ang working memory? Sa simpleng salita",
        blocks: [
          {
            t: "p",
            text: "Ito ang bahagi ng memorya na ginagamit mo sa pag-iisip. Binabasa mo ang pangungusap na ito hanggang dulo at alam mo pa kung paano ito nagsimula: iyan ang memoryang nagtatrabaho. Narinig mo ang cellphone number at hawak mo ito sa isip hanggang ma-dial: siya rin iyan.",
          },
          {
            t: "p",
            text: "Ipinakilala ang konsepto sa modernong kahulugan nito noong 1974 ng mga British psychologist na sina **Alan Baddeley at Graham Hitch**. Ang ideya nila: hindi lang pansamantalang nag-iimbak ang utak, kundi pinananatili ring “nakabukas” ang impormasyon para makapag-isip tayo, makaintindi at matuto. Kaya madalas itong ikumpara sa **notebook** o **mesa ng trabaho**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Hindi ito RAM ng computer",
            text: "Kapag hinanap mo ang terminong ito, laging lumalabas ang RAM ng computer. Bilang talinghaga lang angkop ang paghahambing: hindi lugar na may takdang gigabyte ang memorya ng tao at hindi ito “nabibili nang dagdag”.",
          },
          { t: "h3", text: "Mga halimbawa sa araw-araw" },
          {
            t: "ul",
            items: [
              "**Pagkuwenta sa isip:** para i-multiply ang 17 sa apat, hawak mo ang 40 at dinadagdagan ng 28.",
              "**Recipe:** pagtanda ng “dalawang itlog, batihin, saka harina” habang abala ang kamay.",
              "**Daan:** “pangalawang kanto sa kaliwa, sa botika pakanan” – at hindi makalimutan bago makarating sa botika.",
              "**Usapan:** pagtanda ng tanong ng kausap hanggang matapos niya ang pangungusap.",
              "**Pagbasa:** pagsunod sa mahaba at masalimuot na pangungusap at pagdugtong ng dulo sa simula.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Pareho sa lahat ng halimbawa na kailangan ang impormasyon nang **ilang segundo o minuto**, tapos puwede nang bitawan. Ang kailangan pagkalipas ng isang linggo ay dapat pumasok sa long-term memory.",
          },
        ],
      },
      {
        id: "modelo-ni-baddeley",
        h2: "Paano ito binuo: ang modelo ni Baddeley",
        blocks: [
          {
            t: "p",
            text: "Hinati ng modelo noong 1974 ang sistema sa bahaging nagkokontrol at dalawang imbakan. Noong 2000, nagdagdag si Baddeley ng ikaapat na bahagi – ang episodic buffer. Hanggang ngayon, ito ang pinakakilalang modelo sa mga textbook ng psychology, at dito galing ang karaniwang paliwanag kung bakit napakalimitado ng kapasidad.",
          },
          {
            t: "table",
            caption: "Apat na bahagi ng modelo ni Baddeley",
            head: ["Bahagi", "Ano ang ginagawa", "Halimbawa"],
            rows: [
              ["Central executive", "Kinokontrol ang atensyon, nagpapalit ng gawain, nagpapasya kung ano ang papasok sa imbakan. Halos wala itong iniimbak.", "Pagpapasyang huwag pakinggan ang radyo habang kinukuwenta ang sukli"],
              ["Phonological loop", "Humahawak ng tunog at salita nang ilang segundo at sinasariwa ito sa tahimik na pag-uulit (boses sa isip).", "Pagbulong ng cellphone number sa sarili"],
              ["Visuospatial sketchpad", "Humahawak ng larawan, hugis at lokasyon: visual at spatial memory.", "Pag-iisip kung saan nakaparada ang kotse, o pag-ikot ng hugis sa isip"],
              ["Episodic buffer (mula 2000)", "Pinagdudugtong ang tunog, larawan at kahulugan sa iisang episode at nagsisilbing tulay sa long-term memory.", "Pag-alala ng maikling eksena: sino, saan at ano ang sinabi"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Diagram ng modelo ni Baddeley: sa itaas ang central executive, sa ilalim ang phonological loop, episodic buffer at visuospatial sketchpad, sa pinakababa ang long-term memory",
            caption: "Multicomponent model ni Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN: подписи по-английски (на Филиппинах термины ищут по-английски) — «Central executive» сверху; «Phonological loop», «Episodic buffer», «Visuospatial sketchpad» в ряд; полоса «Long-term memory» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Bakit ganito ang hati? Dahil magkaiba ang paraan ng pagsagabal ng mga bahagi sa isa't isa. Ang taong umuulit ng isang salita nang malakas ay mas pangit nang husto sa pagtanda ng listahan ng salita, pero halos kasinggaling sa pattern. Ang pagsunod naman ng mata sa gumagalaw na tuldok ay mas sumasagabal sa spatial memory kaysa sa memorya ng salita. Konklusyon: may sariling imbakan ang **verbal** at **visuospatial** na materyal, na may iisang “manager” sa itaas.",
          },
        ],
      },
      {
        id: "short-term-memory",
        h2: "Short-term memory at working memory: ang pagkakaiba",
        blocks: [
          {
            t: "p",
            text: "Madalas napagpapalit ang mga uring ito ng memorya. Nagpapatong sila, pero hindi pareho. Ang short-term memory ay para **humawak**, ang working memory ay para **humawak at magproseso**, ang long-term memory ay para **mag-ingat**.",
          },
          {
            t: "table",
            head: ["", "Short-term memory", "Working memory", "Long-term memory"],
            rows: [
              ["Ano ang ginagawa", "Humahawak sandali", "Humahawak at nagpoproseso", "Nag-iingat para sa mamaya"],
              ["Gaano katagal", "Segundo", "Segundo, habang hawak mo ang impormasyon", "Mula minuto hanggang habambuhay"],
              ["Gaano karami ang kasya", "Kaunting elemento", "Kaunting elemento (mga 4 na yunit)", "Walang nahanap na praktikal na limitasyon"],
              ["Karaniwang gawain", "Ulitin ang 7 numero gaya ng sinabi", "Ulitin ang 7 numero nang pabaligtad", "Alalahanin ang kinain mo sa almusal kahapon"],
            ],
            note: "Maraming mananaliksik ang nagtuturing sa short-term memory na hindi hiwalay na sistema, kundi “bahaging imbakan” ng parehong sistema.",
          },
          {
            t: "cta",
            href: "/mga-test/memory-test",
            title: "Sunod-sunod o pabaligtad: subukan ang dalawang mode",
            text: "May mga numero, baligtad na numero (iyan mismo ang “notebook”) at grid (spatial) ang memory test. Dalawang minuto, walang sign-up.",
            button: "Pumunta sa memory test",
          },
        ],
      },
      {
        id: "kapasidad",
        h2: "Ang kapasidad: gaano karami ang kasya sa mesa",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elemento – klasikong tantya ni George Miller (1956)" },
              { value: "≈ 4", label: "yunit – tantya ni Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Noong 1956, napansin ni George Miller na mga **pitong** elemento ang hinahawakan ng tao, dagdag o bawas dalawa: numero, letra o salita. Naging isa sa pinakamadalas banggitin sa psychology ang “magic number seven”.",
          },
          {
            t: "p",
            text: "Kalaunan, lumabas na mapagbigay ang pito. Kapag hindi puwedeng ulitin sa isip o pagsamahin sa mas malaking kabuuan ang mga elemento, mas malapit sa **tatlo hanggang limang yunit** ang limitasyon; binuod ito ni Nelson Cowan: mga apat. Isang yunit ang anumang pamilyar: anim na letra ang N-B-I-L-T-O, pero dalawang yunit lang kung babasahin mo itong NBI at LTO.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Bakit nakakatulong ang pagsasama-sama",
            text: "May dahilan kung bakit nakagrupo ang pagkakalimbag ng cellphone number at card number. Ang paghahati ng mahabang pagkakasunod sa pamilyar na piraso ang pinakasimpleng paraan para magkasya ang mas marami sa parehong maliit na mesa.",
          },
          {
            t: "p",
            text: "Gaano katagal tumatagal ang impormasyon? Nang walang pag-uulit, **ilang segundo**: paglipat ng atensyon, nawawala ang laman o naitutulak palabas ng bago. Habang inuulit mo ito, nananatili.",
          },
        ],
      },
      {
        id: "pagsasanay",
        h2: "Puwede bang sanayin ang working memory? At paano?",
        blocks: [
          {
            t: "p",
            text: "Dito naghihiwalay ang popular na artikulo at ang pag-aaral. Ang nagsasanay ng ganitong gawain ay tiyak na gumagaling **sa gawaing iyon**. Kung lumilipat ang pakinabang sa ibang bagay ay bukas pang tanong.",
          },
          {
            t: "compare",
            good: {
              title: "Ang kinukumpirma ng datos",
              items: [
                "Pinagaganda ng pagsasanay ang resulta sa sinanay at halos kaparehong gawain (near transfer).",
                "Agad nakakatulong ang mga technique: pagsasama-sama, pag-uulit sa isip, pagsusulat.",
                "Nakakatulong ang pagbawas ng bigat: mas kaunting gawaing nag-aagawan sa atensyon, mas maraming espasyo para sa mahalaga.",
              ],
            },
            bad: {
              title: "Ang hindi nakukumpirma",
              items: [
                "Na itinataas ng ganitong pagsasanay ang talino.",
                "Na tiyak nitong pinagaganda ang pagbasa, math o grado (far transfer).",
                "Na tumatagal ang epekto matapos ang pagsasanay.",
              ],
            },
          },
          {
            t: "p",
            text: "Binuod ng dalawang meta-analysis nina Monica Melby-Lervåg at mga kasama ang dose-dosenang pag-aaral ng pagsasanay. Nakita nila ang panandaliang pag-unlad sa kahawig na gawain, pero walang kapani-paniwalang benepisyo sa talino at iba pang kakayahang “far transfer”. Tugma ito sa mas malawak na usapan kung [paano patalasin ang memorya at nakakatulong ba ang brain games](/mga-artikulo/paano-patalasin-ang-memorya).",
          },
          { t: "h3", text: "Paano mamuhay nang may maliit na “mesa”" },
          {
            t: "steps",
            items: [
              { title: "Isulat", text: "Inilalabas ng listahan, notes at sketch ang impormasyon sa isip at pinalalaya ang espasyo para mag-isip." },
              { title: "Pagsama-samahin", text: "Gawing ilang makabuluhang yunit ang mga numero, hakbang at ideya, hindi maraming maliliit na piraso." },
              { title: "Isa-isang bagay", text: "Pagkatapos ng bawat paglipat, kailangang “i-load” ulit ng central executive ang gawain. Nakakatulong ang mga block ng nakatutok na trabaho, halimbawa ang [pomodoro technique](/mga-artikulo/pomodoro-technique)." },
              { title: "Ulitin sa isip", text: "Pinananatiling “sariwa” ng pag-uulit sa isip ang phonological loop sa ilang segundong kailangan." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Unti-unti itong nagbabago sa pagtanda, at pansamantala itong pinahihina ng pagod at stress. Kung sumasagabal sa araw-araw na buhay ang hirap sa memorya, kumonsulta sa doktor: hindi ito napapalitan ng laro at test.",
          },
        ],
      },
      {
        id: "subukan",
        h2: "Mga ehersisyo: subukan ang limitasyon ng “mesa” mo",
        blocks: [
          {
            t: "p",
            text: "Hindi binubuo ulit ng ehersisyo ang utak, pero ipinaparamdam nito kung gaano kaliit ang mesa at sinasanay ang focus. Ilang minuto ang bawat isa.",
          },
          {
            t: "ul",
            items: [
              "**Baligtad na numero:** tingnan ang pagkakasunod ng numero at isulat nang pabaligtad. Sa [memory test](/mga-test/memory-test), piliin ang mode na “pabaligtad”.",
              "**Lokasyon sa grid:** tandaan kung aling kahon ang umilaw at sa anong pagkakasunod. Iyan ang ginagawa ng mode na grid ng parehong test, at nakabatay sa parehong ideya ang larong “Matrix ng Memorya” sa Brainura app.",
              "**Di-nakikitang bagay:** sa larong “Di-nakikitang Langaw”, sinusundan mo sa isip ang galaw kahit hindi mo ito nakikita.",
              "**Hawakan ang patakaran laban sa sagabal:** sa [Stroop test](/mga-test/stroop-test), kailangan mong pangalanan ang kulay habang ipinipilit ng salita na mabasa ito.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ano ang working memory sa simpleng salita?",
        a: "Notebook sa isip: ilang bagay na hawak mo ngayon para gamitin, gaya ng numerong dinadagdagan o daang tinatahak.",
      },
      {
        q: "Pareho ba ito sa short-term memory?",
        a: "Hindi lubos. Sandaling humahawak ng impormasyon ang short-term memory, ang working memory ay humahawak at nagpapahintulot na iproseso ito. Maraming mananaliksik ang nagtuturing sa una na bahagi ng ikalawa.",
      },
      {
        q: "Ano ang normal na kapasidad?",
        a: "Sa karamihan ng matatanda, mga apat na makabuluhang yunit ang kasya kapag hindi puwedeng ulitin sa isip o pagsamahin. Sobra ang lumang “pito, dagdag o bawas dalawa”. Pabaligtad, 4–6 na numero ang naiuulit ng karamihan sa matatanda.",
      },
      {
        q: "Ano ang kaugnayan nito sa talino?",
        a: "Magkaugnay sila: sa average, mas mataas din ang score sa IQ test ng may mas malaking kapasidad. Pero ayon sa meta-analysis, hindi itinataas ng pagsasanay sa ganitong gawain ang talino.",
      },
      {
        q: "Puwede ba itong sanayin?",
        a: "Sa partikular na gawain, oo: gumaganda ang resulta sa pagsasanay. Halos walang nakita ang meta-analysis na itinataas nito ang talino o resulta sa pag-aaral. Sa araw-araw, mas nakakatulong ang pagsusulat, pagsasama-sama at paggawa ng isa-isang bagay.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/mga-test/memory-test", title: "Memory test", body: "Numero, baligtad na numero at grid: alamin ang memory span mo." },
      { href: "/mga-artikulo/paano-patalasin-ang-memorya", title: "Paano patalasin ang memorya", body: "Ano talaga ang ipinapakita ng pag-aaral sa brain training." },
      { href: "/mga-artikulo/pomodoro-technique", title: "Pomodoro technique", body: "Timer at block ng nakatutok na trabaho: mas kaunting palipat-lipat ng gawain." },
    ],
    published: "2026-12-05",
  },

  // ───────────────────────── Dunning-Kruger effect ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-effect",
    name: "Dunning-Kruger effect",
    blurb: "Bakit madalas sobrang kumpiyansa ang baguhan at bakit itinuturing ng ilang mananaliksik na statistical trick ang effect na ito.",
    title: "Dunning-Kruger effect: kahulugan, graph at kritika",
    description:
      "Dunning-Kruger effect sa simpleng salita: ang pag-aaral noong 1999, ang tunay na graph laban sa “peak of Mount Stupid”, kritika at mini test para sa iyo.",
    h1: "Dunning-Kruger effect: ano ito at totoo ba talaga",
    cluster: "dunning kruger effect · dunning kruger effect meaning in tagalog · pagtantya sa sarili",
    lead:
      "Inilalarawan ng Dunning-Kruger effect ang obserbasyon na ang mga taong pinakamahina ang resulta sa isang gawain ay kadalasang sobrang taas ang tantya sa resultang iyon, habang bahagyang mas mababa ang tantya ng pinakamagaling sa sarili nila. Inilarawan ito nina David Dunning at Justin Kruger sa pag-aaral noong 1999; sabay itong napakasikat at napakapinagtatalunan.",
    takeaways: [
      "Sa simpleng salita: **habang kaunti ang alam mo sa isang bagay, mas mahirap makita kung gaano kaunti ang alam mo**, dahil tinatantya mo ang gawa gamit ang parehong kakayahang ginagamit sa paggawa nito.",
      "Sa pag-aaral noong 1999, nasa paligid ng **12th percentile** ang pinakamahinang quarter sa average, pero inilagay nila ang sarili sa mga **62nd** percentile.",
      "Ang sikat na kurba na may “**peak of Mount Stupid**” at “valley of despair” ay **hindi galing sa pag-aaral na iyon**. Mas simple ang tunay na graph.",
      "Itinuturing ng ilang mananaliksik na **kadalasang statistical artifact** ang phenomenon, nakakita naman ang iba ng tunay pero mas maliit na epekto. Isang bagay ang pinagkakasunduan: karaniwang pinalalaki ito.",
      "Subukan ang [mini test sa ibaba](#pagtantya-sa-sarili): hulaan muna ang resulta, saka ikumpara.",
    ],
    sections: [
      {
        id: "ano-ito",
        h2: "Ano ang Dunning-Kruger effect? Sa simpleng salita",
        blocks: [
          {
            t: "p",
            text: "Sa simpleng salita, ito ay **pagkiling sa pagtantya sa sarili**, isang partikular na anyo ng sobrang taas na tantya sa sarili. Ang kulang sa kakayahan ay madalas magtantya ng resulta niya nang mas mataas sa average. Inilarawan ito ng mga may-akda bilang “dobleng pasanin”: ang kaalamang kailangan para gawin nang mahusay ang gawain ay ang parehong kaalamang kailangan para mapansing hindi mo ito ginagawa nang mahusay.",
          },
          {
            t: "p",
            text: "Hindi ito tungkol sa talino sa pangkalahatan o sa “mga tangang akala ay matalino sila”. Baguhan tayong lahat sa maraming larangan. Inilalarawan ng phenomenon kung paano puwedeng magkamali ang kahit sino tungkol sa sarili sa lugar na kulang ang karanasan niya. Sa ibaba – pati kung ano ang puwedeng gawin dito.",
          },
          {
            t: "quote",
            text: "Mas madalas magbunga ng kumpiyansa ang kamangmangan kaysa kaalaman.",
            cite: "Charles Darwin, “The Descent of Man” (1871): binubuksan ng pangungusap na ito ang artikulo nina Kruger at Dunning",
          },
          { t: "h3", text: "Mga halimbawa sa buhay" },
          {
            t: "ul",
            items: [
              "**Bagong driver** na kumpiyansa na pagkalipas ng ilang linggo: hindi pa niya naranasan ang sitwasyong magpapakita ng kabaligtaran.",
              "**Kababagong natutong mag-chess** na tumalo sa kaibigan at umaasang mananalo sa club, kung saan lumalabas na marami pa siyang hindi nakikita.",
              "**Sa unang buwan sa bagong trabaho**, mukhang kahanga-hanga ang sariling report; nakikita ng may karanasang kasamahan ang mga butas na hindi pa kayang makita ng bago.",
              "**Ang kabilang panig:** para sa eksperto, mukhang madali ang gawain para sa lahat, kaya inilalagay niya ang sarili nang bahagya lang sa itaas ng average.",
            ],
          },
        ],
      },
      {
        id: "pag-aaral",
        h2: "Saan ito nagmula: ang pag-aaral noong 1999",
        blocks: [
          {
            t: "p",
            text: "Noong 1999, inilathala nina Justin Kruger at David Dunning ng Cornell University ang artikulong “Unskilled and Unaware of It” (“Hindi sanay at hindi alam ito”). Sa apat na pag-aaral, sumagot ang mga estudyante ng test sa **humor, lohika at grammar ng Ingles**, tapos tinantya ang resulta nila kumpara sa iba.",
          },
          {
            t: "p",
            text: "Ayon kay Dunning, nagmula ang ideya sa isang balita noong 1995: isang holdaper ng bangko ang nagpahid ng katas ng lemon sa mukha, kumbinsidong hindi siya makikita ng camera. Makulay ang kuwento, pero tungkol sa ordinaryong estudyante at ordinaryong test ang pag-aaral.",
          },
          {
            t: "bars",
            title: "Pinakamahinang quarter sa pag-aaral nina Kruger at Dunning (1999)",
            unit: "percentile",
            items: [
              { label: "Tunay nilang resulta", value: 12 },
              { label: "Kung saan nila inilagay ang sarili", value: 62, highlight: true },
            ],
            note: "Average ng pag-aaral, gaya ng nakasaad sa buod ng artikulo. Kabaligtaran, bahagyang mas mababa ang tantya ng pinakamagaling sa posisyon nila.",
          },
          {
            t: "p",
            text: "Sa isang eksperimento, pinaganda ng maikling pagsasanay sa lohika ang resulta at ang katumpakan ng pagtantya sa sarili ng pinakamahihinang kalahok. Iyan ang pangunahing argumento ng mga may-akda na galing sa kakulangan ng kakayahan ang sobrang taas na tantya, hindi sa kagustuhang magmukhang mas magaling.",
          },
        ],
      },
      {
        id: "graph",
        h2: "Graph ng Dunning-Kruger effect: tunay at “peak of Mount Stupid”",
        blocks: [
          {
            t: "p",
            text: "Kapag hinanap mo ang graph ng “dunning kruger”, makikita mo ang kahanga-hangang kurba: sumisirit ang kumpiyansa sa “peak of Mount Stupid”, bumabagsak sa “valley of despair” at dahan-dahang umaakyat papunta sa kakayahan. Magandang ilustrasyon ng pag-aaral, pero **iba ang nakita ng pag-aaral**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Ipinakita ng pag-aaral na unang sumirit ang kumpiyansa tapos bumagsak.",
                fact: "Isang beses lang sinukat ang bawat tao. May dalawang linya ang graph sa apat na grupo ng kakayahan: matarik na umaakyat ang tunay na resulta, patag ang pagtantya sa sarili. Nagsasalubong ang mga linya; walang tuktok at walang lambak.",
              },
              {
                myth: "Akala ng baguhan ay mas magaling sila kaysa eksperto.",
                fact: "Inilagay ng pinakamahina ang sarili sa itaas ng average, pero mas mababa pa rin kaysa pinakamalakas.",
              },
              {
                myth: "Pinapatunayan ng phenomenon na hindi mahusay ang kumpiyansang tao.",
                fact: "Inilalarawan nito ang tendensya sa grupo, hindi patakaran tungkol sa indibidwal. Maraming kumpiyansang tao ang talagang mahusay at maraming mapagpakumbabang baguhan.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dalawang linya sa apat na quartile: matarik na umaakyat ang tunay na percentile mula mga 12 hanggang 86, patag ang pagtantya sa sarili mula mga 60 hanggang 75",
            caption: "Hugis ng orihinal na graph: tunay na resulta at pagtantya sa sarili ayon sa quarter ng kakayahan.",
            brief: "Тот же график, что в EN, с филиппинскими подписями: ось X — «Pinakamahinang quarter», «Ika-2», «Ika-3», «Pinakamalakas na quarter»; линии «Tunay na resulta» и «Pagtantya sa sarili». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "totoo-ba",
        h2: "Totoo ba talaga ang phenomenon?",
        blocks: [
          {
            t: "p",
            text: "Ito ang pinakamahalagang tanong at ang tapat na sagot: **bahagya, at mas maliit ito kaysa karaniwang sinasabi**.",
          },
          { t: "h3", text: "Ang argumentong “kadalasang statistics”" },
          {
            t: "p",
            text: "Noong 2016 at 2017, gumamit sina Edward Nuhfer at mga kasama ng **random na numero** sa halip na tunay na pagtantya sa sarili. Kapag ipinakita gaya noong 1999, napakahawig na larawan ang ibinibigay ng ingay lang: “sobrang taas ang tantya” ng mahinang grupo, “sobrang baba” ng malakas. Sapat na ang dalawang karaniwang phenomenon: regression to the mean (bahagyang random ang matinding resulta) at ang ugali ng halos lahat na ilagay ang sarili nang bahagyang mataas sa average.",
          },
          {
            t: "p",
            text: "Noong 2020, sinubok nina Gilles Gignac at Marcin Zajenkowski ang hypothesis gamit ang paraang umiiwas sa bitag na iyon, gamit ang datos ng IQ test. Ang konklusyon nila: **malaking bahagi** ng effect ay artifact, maliit ang tunay na bahagi sa pinakamaganda.",
          },
          { t: "h3", text: "Ang argumentong “may totoong bagay”" },
          {
            t: "p",
            text: "Noong 2021, nangalap sina Rachel Jansen, Anna Rafferty at Tom Griffiths ng bagong datos mula sa test sa grammar at lohika at bumuo ng modelong isinasaalang-alang ang ingay at ang ugaling “mas magaling ako sa average”. Hindi sapat ang dalawang dahilang iyon: **mas kaunti rin ang pagsasaalang-alang** ng pinakamahina sa mga senyales tungkol sa resulta nila. Kaya hindi lang ingay ang dunning kruger, pero hindi rin ito ang higanteng phenomenon gaya sa popular na teksto.",
          },
          {
            t: "compare",
            good: {
              title: "Ang nakukumpirma",
              items: [
                "Sa pangkalahatan, hindi tumpak ang pagtantya ng tao sa sarili niyang resulta.",
                "Sa average, sobrang taas ang pagtantya sa sarili ng pinakamahina.",
                "Pinatutumpak ng feedback at pag-aaral ang pagtantya sa sarili.",
              ],
            },
            bad: {
              title: "Ang hindi",
              items: [
                "Ang kahanga-hangang kurba na may “peak of Mount Stupid”.",
                "Na ang pinakakulang sa kakayahan ang pinakakumpiyansa.",
                "Ang pagbibigay ng etiketa sa partikular na tao.",
              ],
            },
          },
        ],
      },
      {
        id: "pagtantya-sa-sarili",
        h2: "Tantyahin ang kakayahan mo: mini test",
        blocks: [
          {
            t: "p",
            text: "Hindi mauulit sa isang tao ang phenomenon ng grupo, pero mararamdaman ang ideya: hindi laging tugma sa resulta ang pakiramdam na “maayos ang ginawa ko”. Gumawa ng hula bago ang unang tanong.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "trabaho",
        h2: "Pagtantya sa sarili sa trabaho: paano iwasan ang bitag",
        blocks: [
          {
            t: "p",
            text: "Paano hindi mapagkamalang kakayahan ang kumpiyansa? Sa interview at sa trabaho, mahilig tayong hanapin ang phenomenon sa iba, pero mas kapaki-pakinabang na hanapin ito sa sarili. Mas mabuting ikumpara ang pagtantya sa sarili ng kandidato o kasamahan sa praktikal na gawain kaysa sa kumpiyansang ipinapakita niya: mas mahina ang ugnayan ng kumpiyansa at kakayahan kaysa inaakala.",
          },
          {
            t: "steps",
            items: [
              { title: "Ikumpara sa panlabas na bagay", text: "Numero, deadline, pangalawang opinyon. Impormasyon ang pakiramdam ng kumpiyansa, hindi patunay." },
              { title: "Humingi ng tiyak na feedback", text: "Mas marami ang naibibigay ng “Ano ang babaguhin mo?” kaysa “Okay lang ba?”." },
              { title: "Pundasyon muna, saka pagtantya", text: "Noong 1999, kahit maikling pagsasanay sa lohika ay nagpatumpak sa pagtantya sa sarili ng mga kalahok." },
              { title: "Tandaan din ang kabaligtarang bitag", text: "Madalas masyadong mababa ang tantya sa sarili ng mahusay na tao. Impostor syndrome ang pakiramdam na hindi karapat-dapat sa tagumpay kahit maganda ang resulta: ibang phenomenon iyon." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Isa lang ito sa mga blind spot ng pag-iisip. Ang isa pa ay masusubukan mo sa [Stroop test](/mga-test/stroop-test): hindi napipigilan ng pagkaalam sa diskarte ang pagbagal na dulot ng salita.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ano ang Dunning-Kruger effect meaning in Tagalog?",
        a: "Sa simpleng salita: ang kaunti pa lang ang alam sa isang bagay ay kadalasang sobrang taas ang tantya sa sarili, bahagya dahil napapansin mo lang ang mali gamit ang parehong kakayahang ginagamit para iwasan ito.",
      },
      {
        q: "Ano ang halimbawa sa araw-araw?",
        a: "Bagong driver na pakiramdam ay eksperto na pagkalipas ng ilang linggo; baguhan sa chess na kumbinsidong mananalo sa club; bagong kasamahang ipinagmamalaki ang report na puno ng butas na hindi pa niya nakikita. Tendensya ito sa grupo, hindi diagnosis o dahilan para magbigay ng etiketa.",
      },
      {
        q: "Totoo ba talaga ang dunning kruger?",
        a: "Bahagya. Ipinapakita ng simulation na malaking bahagi ng klasikong larawan ay galing sa statistical na ingay at sa ugaling ilagay ang sarili sa itaas ng average. Nakakakita pa rin ang ilang pag-aaral ng tunay pero mas maliit na epekto sa pinakamahinang grupo.",
      },
      {
        q: "Totoo ba ang “peak of Mount Stupid”?",
        a: "Hindi. Popular na ilustrasyon ito, hindi resulta ng pag-aaral noong 1999: isang beses lang sinukat ang bawat tao at walang tuktok o lambak ang graph.",
      },
      {
        q: "Sakit ba ang Dunning-Kruger syndrome?",
        a: "Hindi. Ginagamit ang salitang “syndrome” sa popular na teksto, pero hindi ito diagnosis o disorder: tendensya ito sa pagtantya sa sarili na napapansin sa grupo.",
      },
      {
        q: "Ano ang puwedeng gawin?",
        a: "Ikumpara ang pakiramdam na “maayos ang ginawa ko” sa obhetibong resulta, humingi ng tiyak na feedback, at aralin muna ang pundasyon bago tantyahin ang sariling gawa.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/mga-test/stroop-test", title: "Stroop test", body: "Paano tinatalo ng awtomatikong pagbasa ang intensyon." },
      { href: "/mga-artikulo/paano-patalasin-ang-memorya", title: "Paano patalasin ang memorya", body: "Isa pang popular na paniniwala, ikinumpara sa datos." },
      { href: "/mga-artikulo/working-memory", title: "Working memory", body: "Maliit na notebook na dinadaanan ng bawat isip." },
    ],
    published: "2026-12-05",
  },

  // ───────────────────────── Pomodoro technique ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-technique",
    name: "Pomodoro technique",
    blurb: "Libreng pomodoro timer online at kung paano gumagana ang technique: mga hakbang, pag-aaral, pananaliksik sa pahinga.",
    title: "Pomodoro technique: libreng pomodoro timer online",
    description:
      "Libreng pomodoro timer nang walang sign-up: 25 minutong trabaho, 5 minutong pahinga, mahabang pahinga matapos ang 4 na round. Paano gumagana ang technique.",
    h1: "Pomodoro technique at pomodoro timer",
    cluster: "pomodoro technique · pomodoro timer · time management",
    lead:
      "Pindutin ang “Simulan” at ibigay ang 25 minuto sa iisang bagay. Kapag tumunog ang timer – 5 minutong pahinga. Pagkatapos ng apat na round, mas mahaba ang pahinga. Iyan ang buong pomodoro technique; ang timer sa ibaba ang nagbibilang para sa iyo, libre at walang sign-up.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Hinahati ng paraang ito** ang trabaho sa **25-minutong block** (“kamatis”) na may **limang minutong pahinga**, at pagkatapos ng bawat apat na block ay may **pahingang 15–30 minuto**.",
      "Inimbento ito ni **Francesco Cirillo** noong huling bahagi ng 1980s: habang estudyante, sinukat niya ang oras ng pag-aaral gamit ang kitchen timer na hugis-kamatis.",
      "Gumagana ito pangunahin nang ganito: mas madaling magsimula, mas protektado ang atensyon sa abala at dumarating ang pahinga bago ang pagod.",
      "Kaunti ang direktang pag-aaral sa technique mismo, pero sinusuportahan ng pananaliksik sa pahinga ang ideya: nakakatulong ang maikli at planadong pahinga na mapanatili ang atensyon at mabawasan ang pagod.",
      "Panimulang punto ang 25 minuto, hindi patakaran. Binabago mo ang haba sa mga setting ng timer.",
    ],
    sections: [
      {
        id: "ano-ito",
        h2: "Ano ang pomodoro technique",
        blocks: [
          {
            t: "p",
            text: "Ito ay **paraan ng time management** batay sa maiikling block ng nakatutok na trabaho na may timer. Sa halip na malabong “buong araw para sa report”, iisa ang pangako mo: 25 minuto at ang gawaing ito lang.",
          },
          {
            t: "steps",
            items: [
              { title: "Pumili ng gawain", text: "Tukuyin kung para saan ang kamatis na ito. Isang bagay, sapat na maliit para makapagsimula ka agad." },
              { title: "Magtrabaho nang 25 minuto", text: "Simulan ang timer at huwag magpaabala hanggang tumunog ito. Kapag may naisip kang ibang bagay, isulat at bumalik sa gawain." },
              { title: "5 minutong pahinga", text: "Tumayo, mag-unat, tumingin sa bintana, uminom ng tubig. Pinakamabuti – malayo sa screen." },
              { title: "Pagkatapos ng bawat apat na kamatis – mahabang pahinga", text: "15–30 minuto. Tapos bagong round." },
            ],
          },
          { t: "h3", text: "Ano ang ibig sabihin ng “pomodoro”?" },
          {
            t: "p",
            text: "Sa Italyano, ang pomodoro ay **kamatis**. Inimbento ni Francesco Cirillo ang paraan noong huling bahagi ng 1980s habang nag-aaral sa Italy. Para pilitin ang sarili na mag-aral, pinihit niya ang kitchen timer na hugis-kamatis at nangakong hindi susuko hanggang tumunog ito. Kumapit ang pangalan sa paraan at sa bawat 25-minutong block, kaya sa Italyano ito tinatawag ng buong mundo.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Paano gamitin ang pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Simulan / I-pause** ang nagpapatakbo sa kasalukuyang block. Nakikita rin ang oras sa tab ng browser, kaya puwede kang lumipat sa window ng trabaho.",
              "**Laktawan** ang pumupunta sa susunod na block, **I-reset** ang nagsisimula ulit sa kasalukuyang block.",
              "Sa **Mga setting**, binabago mo ang haba ng trabaho, maikli at mahabang pahinga at bilang ng kamatis bago ang mahabang pahinga (halimbawa 50/10).",
              "Sa dulo ng block, may tahimik na tunog. Ipinapakita ng mga tuldok sa ilalim ng orasan kung nasaan ka sa round, at ng counter ang mga kamatis ngayong araw.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Puwedeng iwan sa background ang tab: binibilang ng timer mula sa oras ng pagtatapos, hindi nang palukso-lukso, kaya hindi ito nahuhuli kahit nakatago ang tab.",
          },
        ],
      },
      {
        id: "bakit-gumagana",
        h2: "Maganda ba ang paraang ito? Bakit ito gumagana",
        blocks: [
          {
            t: "p",
            text: "Nakakagulat na kaunti ang pag-aaral sa technique mismo. Pero nilulutas ng bawat bahagi nito ang kilalang problema ng atensyon: kaya madalas itong piliin bilang simpleng lunas sa pagpapaliban.",
          },
          {
            t: "table",
            head: ["Problema", "Ang ginagawa ng paraan"],
            rows: [
              ["Mahirap simulan ang malaking gawain", "Maliit at kongkretong pangako ang 25 minuto; mas madaling simulan kaysa “tapusin ang report”."],
              ["Tuloy-tuloy na abala", "Ang nakakaagaw ng atensyon ay isinusulat mo para mamaya, hindi ginagawa agad: nananatili sa iisang gawain ang atensyon."],
              ["Bumababa ang atensyon habang tumatagal", "Dumarating ang pahinga ayon sa plano, bago ang pagod, hindi pagkatapos."],
              ["Palipat-lipat ng gawain", "Isang gawain bawat kamatis: mas kaunting mahal na paglipat. Pinipilit ng bawat paglipat ang [working memory](/mga-artikulo/working-memory) na i-load ulit ang gawain."],
              ["Lumilipas ang oras nang hindi napapansin", "Ipinapakita ng bilang ng kamatis kung gaano katagal talaga ang isang bagay, kaya mas madaling magplano."],
            ],
          },
          { t: "h3", text: "Ang sabi ng pananaliksik sa pahinga" },
          {
            t: "p",
            text: "Sa pag-aaral noong 2011, binigyan nina Atsunori Ariga at Alejandro Lleras ang isang grupo ng nakakabagot na 50-minutong gawain na nangangailangan ng tuloy-tuloy na atensyon. Karaniwang bumababa ang resulta sa ganoong haba. Sa mga dalawang beses na sandaling lumipat sa ibang gawain habang nasa session, **hindi bumaba ang resulta**. Paliwanag ng mga may-akda: hinahayaan ng maikling pahinga ang utak na “i-restart” ang layunin, kaya hindi nanghihina ang atensyon.",
          },
          {
            t: "p",
            text: "Sa pag-aaral noong 2023, ikinumpara nina Felicitas Biwer at mga kasama ang **takdang pahinga** gaya sa pomodoro at ang pahingang kinukuha ng estudyante kahit kailan nila gusto. Sa takdang pahinga, iniulat ng mga estudyante na **mas kaunti ang pagod, mas nakatutok at mas motivated**, habang halos pareho ang dami ng trabaho.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Kaya sinusuportahan ng datos ang pangkalahatang ideya – maikli at regular na pahinga –, hindi ang eksaktong numero. Walang mahiwagang nangyayari sa ika-25 minuto.",
          },
        ],
      },
      {
        id: "pag-aaral",
        h2: "Pomodoro technique for studying: paano mag-aral nang naka-block",
        blocks: [
          {
            t: "p",
            text: "Paano mag-aral gamit ang pomodoro? Estudyante ang unang sumubok nito, at bagay ito sa pag-aaral: kailangang umupo nang matagal, lahat ay nakakaabala at pinakamahirap ang magsimula. Hindi kami nangangako ng “doble ang bilis ng pag-aaral”: hindi pinabibilis ng technique ang pag-unawa, pero tinutulungan ka nitong mas madalas magsimula at mas kaunting lumipad ang isip.",
          },
          {
            t: "ul",
            items: [
              "**Magplano nang pa-kamatis:** mas madaling sundin ang “dalawang kamatis sa chapter three, isa sa exercises” kaysa “mag-review ng biology”.",
              "**Hindi bababa sa isang kamatis para subukin ang sarili.** Mas nakakatulong sa memorya ang pagsagot ng tanong mula sa memorya kaysa pagbasa ulit.",
              "**Sa pahinga, magpahinga talaga.** Trabaho rin para sa utak ang pag-scroll sa cellphone; mas “nakaka-recharge” ang maikling lakad o isang basong tubig.",
              "**Hatiin ang mga kamatis ng isang subject sa ilang araw**, huwag isiksik sa isang gabi.",
              "**Sa loob ng 25 minutong iyon, nasa ibang kuwarto ang cellphone.** Ang pinakasimpleng patakarang gumagana laban sa abala.",
            ],
          },
          {
            t: "p",
            text: "Ilang kamatis sa isang araw? Walang takdang numero: maraming gumagawa ng mental na trabaho ang nakakagawa ng 6–10 sa isang araw, pero magsimula sa ilan at tingnan kung gaano karami ang kaya mo nang hindi bumababa ang kalidad.",
          },
        ],
      },
      {
        id: "trabaho",
        h2: "Pomodoro sa trabaho",
        blocks: [
          {
            t: "p",
            text: "Sa trabaho, pinakamalaking kaaway ang abala mula sa labas: mensahe, tawag, “isang mabilis na tanong lang”. Lehitimong dahilan ang tumatakbong kamatis para sumagot nang medyo mamaya.",
          },
          {
            t: "compare",
            good: {
              title: "Bagay",
              items: [
                "Sa teksto, code, analysis, proposal: malalim na trabaho na may iisang gawain.",
                "Sa mga bagay na lagi mong ipinagpapaliban.",
                "Sa maliliit na bagay na pinagsama-sama: isang kamatis para sa lahat ng email.",
              ],
            },
            bad: {
              title: "Hindi bagay",
              items: [
                "Sa trabahong binubuo ng abala (customer service, duty).",
                "Sa malalim na trabahong tumatagal nang isang oras o higit: baka mas bagay ang mas mahabang block.",
                "Sa meeting at trabahong pang-grupo.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro o time block sa calendar? Hindi sila nagsasalungat. Tinutukoy ng block **kung ano** ang gagawin mo sa isang bahagi ng araw, ang kamatis naman ay **kung paano** ka nagtatrabaho sa loob ng block. Dalawang kasangkapan ng time management na nagkukumpleto sa isa't isa.",
          },
        ],
      },
      {
        id: "mga-mali",
        h2: "Karaniwang mali at paano iangkop ang technique",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Dapat eksaktong 25 minuto.", fact: "Standard ni Cirillo ang 25/5. Mas bagay sa marami ang 50/10 o 15/3. Ang mahalaga ay regular na block at totoong pahinga." },
              { myth: "Nakakatipid ng oras ang paglaktaw sa pahinga.", fact: "Bahagi ng paraan ang pahinga. Kung wala ito, nawawala ang atensyon pagsapit pa lang ng ikalawang oras." },
              { myth: "Binibilang pa rin ang naabalang kamatis.", fact: "Sa orihinal na paraan, hindi binibilang ang naabalang kamatis: magsisimula ka ulit. Ipinapakita ng counter ang tunay mong oras ng focus." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Minsan, may nagtatanong kung nakakatulong ito sa ADHD. Bagay sa marami ang block na may timer, pero pinakamabuting pag-usapan ang tanong tungkol sa ADHD sa doktor o espesyalista.",
          },
          {
            t: "cta",
            href: "/mga-test/schulte-table",
            title: "Painitin ang focus",
            text: "Magandang paraan ang isang minuto sa Schulte table para pumasok sa work mode bago ang unang kamatis.",
            button: "Pumunta sa Schulte table",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bakit eksaktong 25 minuto?",
        a: "Ganoon ang pasya ni Francesco Cirillo: sapat na haba para umusad, sapat na ikli para madaling magsimula. Walang pag-aaral na nagpatunay na ideal ang 25 minuto: iangkop ang haba.",
      },
      {
        q: "Ilang kamatis sa isang araw?",
        a: "Walang takdang numero. Maraming gumagawa ng mental na trabaho ang umaabot ng 6–10 kamatis sa isang araw; magsimula sa ilan at tingnan kung gaano karami ang kaya mo nang hindi bumababa ang kalidad.",
      },
      {
        q: "Ano ang gagawin sa 5 minutong pahinga?",
        a: "Ang nagpapanumbalik ng atensyon: tumayo, mag-unat, maglakad, uminom ng tubig, tumingin sa malayo. Hindi magandang ideya ang magsimula ng bagong gawain o malunod sa mga mensahe.",
      },
      {
        q: "Paano kung may umabala sa gitna ng kamatis?",
        a: "Kung puwedeng maghintay, isulat at bumalik sa gawain. Kung hindi, itigil ang kamatis, asikasuhin ang bagay at magsimula ng bago.",
      },
      {
        q: "Aling pomodoro timer ang pinakamaganda?",
        a: "Ang hindi nakakaabala: isang click para magsimula, tahimik na tunog at oras na puwedeng baguhin. Iyan mismo ang ginagawa ng timer sa page na ito, libre at walang account.",
      },
      {
        q: "Gumagana ba ang timer na ito nang walang internet?",
        a: "Oo. Habang bukas ang page, gumagana ito sa tab ng browser nang walang account. Nasa browser mo lang ang mga setting at counter ngayong araw.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/mga-test/schulte-table", title: "Schulte table", body: "Hanapin ang mga numero nang sunod-sunod habang nasa gitna ang tingin." },
      { href: "/brain-games/bourdon-test", title: "Bourdon test", body: "Hanapin at bilangin ang target: klasiko ng tuloy-tuloy na atensyon." },
      { href: "/mga-artikulo/working-memory", title: "Working memory", body: "Bakit inuubos ng palipat-lipat na gawain ang atensyon." },
    ],
    published: "2026-12-05",
  },
];
