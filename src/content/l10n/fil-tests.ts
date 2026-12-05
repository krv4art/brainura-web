// Mga page ng test sa Filipino (fil.brainura.app, 05.12.2026): 4 na test, walang reading speed test (walang IReST norm para sa Filipino).
// Core — docs/growth/seo/pages/tests/<key>.fil.md, status — STATUS_fil.md (repo ng app).
// Mga search phrase: Google Keyword Planner, Philippines, 01.12.2026 (semantics_fil.md). Sa Pilipinas, Ingles ang hinahanap
// («reaction time test» 14 800, «memory test» 720) — kaya Ingles ang pangunahing keyword sa loob ng tekstong Filipino.
// Parehong mga datos at sanggunian gaya ng EN. «Ikaw/mo» gaya ng sa app, panipi “…”.

import type { TestPageContent } from "./index";

const U = "2026-12-05";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const FIL_TESTS: TestPageContent[] = [
  // ───────────────────────── Memory test ─────────────────────────
  {
    key: "memory-test",
    slug: "memory-test",
    name: "Memory test",
    blurb: "Ulitin ang mga numero nang sunod-sunod, pabaligtad o ang pagkakasunod ng mga kahon. Alamin ang memory span mo.",
    title: "Memory test online: subukan ang short-term memory mo",
    description:
      "Libreng memory test online: tandaan ang mga numero nang sunod-sunod, pabaligtad o mga kahon sa grid at alamin ang span ng short-term memory mo.",
    h1: "Memory test online",
    lead:
      "Ilang numero ang kaya mong hawakan sa isip? Magpapakita ang memory test na ito ng isang pagkakasunod, uulitin mo ito, at mas mahaba ng isa ang susunod. Pumili ng mga numero nang sunod-sunod, mga numero nang pabaligtad (pagsubok sa working memory) o pagkakasunod ng mga kahon sa grid, ibig sabihin ay visual memory.",
    sections: [
      {
        id: "ano-ang-sinusukat",
        h2: "Ano ang sinusukat ng memory test na ito",
        blocks: [
          {
            t: "p",
            text: "Sinusukat nito ang **memory span** mo: ang pinakamahabang pagkakasunod na nauulit mo nang walang mali pagkakita mo rito. Isa ang span task sa pinakamatatanda sa psychology: ang pag-uulit ng mga numero ay bahagi ng maraming standard na cognitive test, at ang bersyon sa grid ay mula sa ideya ng Corsi blocks.",
          },
          {
            t: "table",
            head: ["Mode", "Ano ang sinusubok", "Karaniwang span ng matanda"],
            rows: [
              ["**Mga numero**", "Short-term memory: hawakan at ulitin ang mga numero", "mga 6–8 numero"],
              ["**Baligtad na numero**", "Working memory: hawakan at baligtarin", "mga 4–6 na numero"],
              ["**Sunod-sunod na kahon**", "Visual memory para sa lokasyon at pagkakasunod", "mga 5–7 kahon"],
            ],
          },
        ],
      },
      {
        id: "mga-hakbang",
        h2: "Paano tumatakbo ang test",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pumili ng mode", text: "Mga numero, baligtad na numero o grid, tapos pindutin ang “Simulan”." },
              { title: "Manood", text: "Lalabas ang mga numero isa-isa; sa grid, iilaw ang mga kahon nang sunod-sunod." },
              { title: "Ulitin", text: "Ilagay ang mga numero (sa baligtad na mode, magsimula sa dulo) o pindutin ang mga kahon sa parehong pagkakasunod." },
              { title: "Mas mahabang pagkakasunod", text: "Bawat tamang sagot ay nagdadagdag ng isang elemento. Nagkamali? May pangalawang subok ka sa parehong haba." },
              { title: "Ang span mo", text: "Matatapos ang test pagkatapos ng dalawang sunod na mali. Ang resulta ay ang pinakamahabang pagkakasunod na naulit mo nang tama." },
            ],
          },
        ],
      },
      {
        id: "resulta",
        h2: "Ano ang ibig sabihin ng resulta mo",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klasikong tantya ni Miller para sa mga numero nang sunod-sunod" },
              { value: "3–5", label: "yunit nang sabay ayon sa mas bagong pag-aaral" },
              { value: "5–6", label: "block sa Corsi test para sa malulusog na matatanda" },
            ],
          },
          {
            t: "p",
            text: "Sa loob ng maraming dekada, ang panukat ay ang “pito, dagdag o bawas dalawa” ni George Miller, at totoo ngang 6–8 numero ang naiuulit ng karamihan sa matatanda. Ipinakita ng mas bagong pananaliksik na mas malapit sa **3–5 yunit** ang tunay na limitasyon: umaabot tayo sa pito dahil inuulit natin ang mga numero sa isip at pinagsasama-sama ang mga ito. Ang numerong “0917 123 4567” ay naaalala natin nang paputol-putol.",
          },
          {
            t: "p",
            text: "Kadalasang mas maikli ng isa hanggang tatlong elemento ang baligtad na span: kumakain ng bahagi ng kapasidad ang pagbabaligtad. Medyo mas maliit din ang visual span sa grid kaysa sa mga numero.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online, mas pabago-bago ang resulta kaysa sa laboratoryo: may epekto ang abala, laki ng screen at pag-type. Pinakakapaki-pakinabang ang sarili mong pattern, halimbawa kung mas magaling ka sa umaga o pagkatapos ng sapat na tulog.",
          },
        ],
      },
      {
        id: "short-term-memory",
        h2: "Short-term memory: paano tandaan ang mahabang pagkakasunod",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pagsama-samahin", text: "Gawing pares o tatluhan ang mga numero habang lumalabas ang mga ito. Nagiging tatlong dalawang-digit na numero ang anim na numero, gaya ng cellphone number." },
              { title: "Ulitin sa isip", text: "Ang paulit-ulit at may ritmong pagbigkas sa isip ang nagpapanatiling sariwa sa pagkakasunod hanggang sumagot ka." },
              { title: "Sa grid, tingnan ang hugis", text: "Sa halip na kahon-kahon, sundan ang daang nabubuo ng mga ito: linya, zigzag, sulok." },
              { title: "Sa baligtad na mode, baligtarin agad", text: "Ilagay ang bawat bagong numero sa unahan ng mga nauna: sa dulo, handa na ang baligtad na pagkakasunod." },
            ],
          },
          {
            t: "p",
            text: "Ipinaliwanag namin sa hiwalay na artikulo ang pagkakaiba ng short-term memory at [working memory](/mga-artikulo/working-memory). Dito, sapat nang malaman na sinusubok ng mode na “mga numero nang sunod-sunod” ang short-term memory, at ang “pabaligtad” ay nangangailangan din ng pagproseso.",
          },
        ],
      },
      {
        id: "pagsasanay",
        h2: "Puwede bang sanayin ang resulta?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "numero: span ng isang estudyante matapos ang mahigit 200 oras ng pagsasanay" },
              { value: "≈ 6", label: "letra: hindi nagbago ang span niya sa letra" },
            ],
          },
          {
            t: "p",
            text: "Sa isang kilalang pag-aaral, ginawang mga oras ng takbo na kilala niya ang mga grupo ng numero ng isang estudyante. Napakalaki ng itinaas ng span niya sa numero, pero sa letra ay hindi ito nagbago. Ganito rin ang larawan sa mga pag-aaral ng brain training: totoo ang pag-unlad, **pero kadalasan ay sa gawaing sinanay mo lang**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "May test para sa photographic memory.",
                fact: "Halos walang kapani-paniwalang datos tungkol sa tunay na photographic memory sa matatanda. Halos laging may hinasang technique ang mga taong pambihira ang memorya.",
              },
            ],
          },
          {
            t: "p",
            text: "Para sa focus, subukan ang [Schulte table](/mga-test/schulte-table); kung paano mo hinaharap ang abala, ipinapakita ng [Stroop test](/mga-test/stroop-test). Kung ano talaga ang nakakatulong sa memorya, basahin sa artikulong [paano patalasin ang memorya](/mga-artikulo/paano-patalasin-ang-memorya). Kung gusto mo ng mas maraming gawain para sa isip, may 26 na maiikling laro ang Brainura app.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ano ang magandang resulta sa memory test?",
        a: "Karamihan sa matatanda ay nakakaulit ng 6–8 numero nang sunod-sunod at 4–6 nang pabaligtad. Sa grid, karaniwang 5–7 kahon. Nakadepende ang resulta sa tulog, stress at focus: ulitin ang test nang ilang beses at tingnan ang karaniwang antas mo, hindi ang iisang subok.",
      },
      {
        q: "Ano ang pagkakaiba ng short-term memory at working memory?",
        a: "Ang short-term memory ay humahawak ng impormasyon nang ilang segundo, halimbawa ang numerong kababanggit lang. Ang working memory ay nagpapahintulot din na iproseso ito: baligtarin, pagsamahin, kuwentahin. Ang pag-uulit ng mga numero nang sunod-sunod ay short-term memory, ang pabaligtad naman ay working memory.",
      },
      {
        q: "Test ba ito para sa Alzheimer's o dementia?",
        a: "Hindi. Maikling ehersisyo ito para sa kuryosidad at pagsasanay, hindi medical test, at halos walang ibig sabihin ang mahinang resulta sa isang araw. Kung nag-aalala ka sa pagbabago ng memorya mo o ng mahal mo sa buhay, kumonsulta sa doktor: may mga validated na kasangkapan sila para rito.",
      },
      {
        q: "May test ba para sa photographic memory?",
        a: "Sa esensya, wala: halos walang ebidensya ng tunay na photographic memory sa matatanda. Ang napakalinaw na larawang naaalala (eidetic memory) ay nailarawan sa kakaunting bata, pero halos wala sa matatanda. Hinasang technique ang sinasandalan ng mga taong pambihira ang memorya, hindi “camera sa ulo”.",
      },
      {
        q: "Puwede bang palawakin ang memory span?",
        a: "Sa pagsasanay at estratehiya, oo, pero kadalasan ay para sa materyal na sinanay. Sa isang kilalang pag-aaral, itinaas ng isang estudyante ang span niya sa numero mula mga 7 hanggang 80 sa mahigit 200 oras dahil ginawa niyang mga oras ng takbo ang mga grupo ng numero, pero sa letra ay nanatili ito sa karaniwang 6.",
      },
      {
        q: "Bakit mas madaling tandaan ang numero kaysa grid?",
        a: "Madaling ulitin sa isip ang mga numero. Mahirap gawing salita ang mga tuldok sa grid, kaya mas umaasa ito sa visual-spatial memory. Maraming tao ang mas malakas nang husto sa isa sa dalawang ito.",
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
      title: "Ilang minutong pagsasanay ng memorya araw-araw",
      body: "May mga larong pang-memorya ang Brainura gaya ng “Hanapin ang Pares” at “Matrix ng Memorya” na sumasabay sa iyo, at 24 pang maiikling laro para sa focus, bilis at lohika. Walang ads.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-test",
    name: "Stroop test",
    blurb: "Piliin ang kulay ng tinta, hindi ang salita. Sukatin ang Stroop effect mo.",
    title: "Stroop test online: sukatin ang Stroop effect mo",
    description:
      "Stroop test online: piliin ang kulay ng tinta, hindi ang salita. Ang Stroop effect mo sa millisecond at kung bakit nakakasagabal dito ang pagbasa.",
    h1: "Stroop test online",
    lead:
      "Nakasulat ang pangalan ng mga kulay sa may-kulay na tinta. I-click ang **kulay ng tinta**, hindi ang nababasa mo. Mukhang madali, hanggang magsimulang magbanggaan ang salita at kulay. Mga isang minuto ang isang round.",
    sections: [
      {
        id: "paano-gumagana",
        h2: "Paano gumagana: salita at kulay",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "salita, isa-isa" },
              { value: "4", label: "kulay: pula, berde, asul, dilaw" },
              { value: "½", label: "ng mga salita ay tugma sa kulay nito" },
            ],
          },
          {
            t: "p",
            text: "Sa kalahati ng mga salita, tugma ang kahulugan at kulay (**magkatugma**), sa kalahati naman ay hindi (**hindi magkatugma**). I-click ang button na may kulay ng tinta o pindutin ang 1, 2, 3 o 4 sa keyboard.",
          },
          {
            t: "table",
            caption: "Ang resulta mo",
            head: ["Sukatan", "Ibig sabihin"],
            rows: [
              ["Magkatugma", "Average na oras para sa magkatugmang salita"],
              ["Hindi magkatugma", "Average na oras para sa nagbabanggaang salita"],
              ["**Stroop effect**", "Ang pagkakaiba: ang presyo ng sagabal"],
              ["Katumpakan", "Porsyento ng tamang sagot; tamang sagot lang ang binibilang sa oras"],
            ],
          },
        ],
      },
      {
        id: "halimbawa",
        h2: "Paano basahin ang resulta: halimbawa",
        blocks: [
          {
            t: "table",
            caption: "Halimbawa (gawa-gawang numero)",
            head: ["Sukatan", "Numero", "Ibig sabihin"],
            rows: [
              ["Magkatugma", "640 ms", "Mabilis: iisa ang sinasabi ng salita at kulay"],
              ["Hindi magkatugma", "780 ms", "Mas mabagal: sumasagabal ang salita"],
              ["**Stroop effect**", "140 ms", "780 − 640: ang presyo ng sagabal"],
              ["Katumpakan", "96%", "Halos walang mali: puwedeng ikumpara ang oras"],
            ],
            note: "Gawa-gawang halimbawa para magpaliwanag. Nakadepende ang mga numero mo sa device, oras at pagod: ikumpara lang ang sarili mong mga subok.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Hindi sinusukat ng test ang talino at hindi ito nagda-diagnose. Ipinapakita lang nito kung gaano ka naaabala ng awtomatikong pagbasa sa gawaing ito.",
          },
        ],
      },
      {
        id: "stroop-effect",
        h2: "Bakit ito napakahirap: ang Stroop effect",
        blocks: [
          {
            t: "p",
            text: "Awtomatikong nagbabasa ang sanay na mambabasa: hindi mo kayang tingnan ang kilalang salita nang hindi ito binabasa. Ang pagpangalan ng kulay naman ay sinasadyang hakbang. Kapag magkaibang sagot ang dinadala ng dalawang daan, nag-aagawan ang nabasang salita at ang kulay na dapat pangalanan, at may oras ang paglutas sa banggaang iyon. Ito ang nangyayari kapag nakita mo ang salitang “PULA” na nakasulat sa asul.",
          },
          {
            t: "table",
            head: ["Paliwanag", "Ideya"],
            rows: [
              ["**Bilis ng pagproseso**", "Mas mabilis naproseso ang salita kaysa kulay at nauuna itong dumating"],
              ["**Awtomatiko**", "Mas kaunting atensyon ang kailangan ng pagbasa kaysa pagpangalan ng kulay, kusa itong nangyayari"],
              ["**Modernong modelo**", "Pinagsasama ang dalawang ideya: sumasagabal ang mas malakas at mas sanay na daan hanggang pigilan ito ng atensyon"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Ang orihinal na eksperimento noong 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "salita sa card sa eksperimento ni Stroop" },
              { value: "≈ 74%", label: "dagdag na oras sa banggaan kumpara sa may-kulay na kahon" },
              { value: "≈ 400", label: "pag-aaral tungkol sa effect sa review noong 1991" },
            ],
          },
          {
            t: "p",
            text: "Ikinumpara ni John Ridley Stroop kung gaano kabilis pinangalanan ng mga kalahok ang kulay ng tinta sa nagbabanggaang salita at ang kulay ng simpleng kahon. Ang pagbasa naman ng salita nang malakas ay halos hindi naapektuhan ng kulay ng tinta. Ang **asymmetry** na ito ang puso ng effect: sumasagabal ang awtomatikong proseso sa kontroladong proseso, pero hindi baligtad.",
          },
        ],
      },
      {
        id: "gamit",
        h2: "Para saan ginagamit ang Stroop test",
        blocks: [
          {
            t: "p",
            text: "Ipinapakita ng Stroop task ang kakayahang pigilan ang malakas na ugali at naging standard na sukat ito ng **inhibition** – isa sa mga pangunahing executive function, kasama ng working memory at cognitive flexibility. Ginagamit ang mga bersyon nito sa pag-aaral ng:",
          },
          { t: "ul", items: ["atensyon", "pagtanda", "pagod", "bilingualism"] },
          {
            t: "callout",
            kind: "warning",
            text: "Ginagamit ng mga espesyalista ang standard na bersyon bilang bahagi ng mas malawak na pagsusuri at may sarili nilang norm. Walang sinusuri ang online na test, pero kongkretong paraan ito para makita kung paano gumagana ang atensyon mo.",
          },
        ],
      },
      {
        id: "mga-bersyon",
        h2: "Mga bersyon ng Stroop task",
        blocks: [
          {
            t: "table",
            head: ["Bersyon", "Gawain"],
            rows: [
              ["**Emosyonal**", "Pangalanan ang kulay ng mga salitang may emosyon; ipinapakita ng delay kung ano ang humihila sa atensyon"],
              ["**Numero**", "Piliin ang numerong pisikal na pinakamalaki kapag mas maliit na font ang ginamit sa mas malaking numero"],
              ["**Espasyo**", "Sagutin ang direksyon ng arrow o ang salitang “KALIWA” na nasa maling gilid"],
              ["**Baligtad**", "Basahin ang salita at huwag pansinin ang kulay: mas madali, parehong asymmetry gaya ng orihinal"],
            ],
          },
        ],
      },
      {
        id: "paano-gumaling",
        h2: "Paano pagbutihin ang resulta mo",
        blocks: [
          {
            t: "p",
            text: "Sa pagsasanay, kadalasang lumiliit ang agwat ng magkatugma at hindi magkatugmang salita. Maraming natutulungan ng dalawang diskarte:",
          },
          {
            t: "ul",
            items: [
              "**Palabuin nang kaunti ang tingin**, para tilamsik ng kulay ang makita mo, hindi salita.",
              "**Sabihin ang kulay sa isip** bago pa “makasingit” ang salita.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Magkaiba ang hila ng bilis at katumpakan, kaya bantayan ang dalawa. Hindi pinakamagandang resulta ang maliit na Stroop effect na maraming mali.",
          },
          {
            t: "p",
            text: "Para sa visual search, subukan ang [Schulte table](/mga-test/schulte-table); para sa purong bilis, ang [reaction time test](/mga-test/reaction-time-test). Sa Brainura app, ang larong “Stroop Test” ay isa sa 26 na maiikling laro na may level na umaangkop sa iyo; isa pang attention test ang “Bourdon Test”.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ano ang Stroop effect?",
        a: "Ang delay kapag nagbabanggaan ang kahulugan ng salita at ang kulay ng sulat nito. Mas matagal pangalanan ang kulay ng salitang “PULA” na nakasulat sa asul na tinta, at mas madalas kang magkamali, kaysa sa salitang tugma sa kulay nito.",
      },
      {
        q: "Ano ang Stroop test?",
        a: "Gawain kung saan pinapangalanan o kini-click mo ang kulay ng tinta ng may-kulay na salita nang pinakamabilis at hindi pinapansin ang kahulugan nito. Pangunahin nitong sinusukat ang kakayahang pigilan ang awtomatikong tugon (pagbasa) para sa hinihinging tugon (pangalan ng kulay), ibig sabihin ay inhibition – isa sa mga executive function.",
      },
      {
        q: "Ano ang magandang resulta?",
        a: "Halos lahat ay mas mabagal sumagot sa nagbabanggaang salita, kaya normal ang positibong agwat. Ang maliit na agwat na may mataas na katumpakan ay nangangahulugang mahusay mong hinaharap ang sagabal. Medyo nagbabago ang resulta bawat subok: ikumpara ang ilang subok sa parehong device.",
      },
      {
        q: "Sino ang nakatuklas ng Stroop effect?",
        a: "Inilathala ng Amerikanong psychologist na si John Ridley Stroop ang klasikong eksperimento niya noong 1935, sa kanyang doctoral thesis. Alam na noon na mas mabagal ang pagpangalan ng kulay kaysa pagbasa ng salita, pero ipinakita ni Stroop kung gaano kalakas pinababagal ng nagbabanggaang salita ang pagpangalan ng kulay.",
      },
      {
        q: "Puwede ko bang gawin ang test kung nahihirapan akong makilala ang kulay?",
        a: "Puwede mong subukan, pero kung mahirap makilala ang isa sa apat na kulay, ang paningin mo sa kulay ang masusukat ng resulta, hindi ang Stroop effect. Para sigurado, nakasulat ang pangalan ng kulay sa mga button.",
      },
      {
        q: "Medical o diagnostic test ba ito?",
        a: "Hindi. Ginagamit ng mga espesyalista ang standard na bersyon ng Stroop task bilang bahagi ng mas malawak na pagsusuri. Para sa kuryosidad at pagsasanay ang online na bersyong ito, at walang sinasabi ang resulta tungkol sa kalusugan mo.",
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
      title: "Laruin ang Stroop Test araw-araw",
      body: "Unti-unting humihirap kasama mo ang larong “Stroop Test” sa Brainura app, at naghihintay ang 25 pang maiikling laro para sa memorya, focus at lohika. Walang ads.",
    },
    updated: U,
  },

  // ───────────────────────── Reaction time test ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaction-time-test",
    name: "Reaction time test",
    blurb: "Pindutin kapag naging berde ang kahon. Limang subok, average sa millisecond.",
    title: "Reaction time test online: gaano ka kabilis (ms)",
    description:
      "Libreng reaction time test online: mag-click kapag naging berde ang kahon at sukatin ang sarili sa millisecond. Ano ang normal at ano ang nakakaapekto rito.",
    h1: "Reaction time test online",
    lead:
      "Hintaying maging berde ang kahon at mag-click nang pinakamabilis (o pindutin ang screen, o ang spacebar). Pagkatapos ng limang subok, makukuha mo ang resulta – average sa millisecond. Libre at walang sign-up.",
    sections: [
      {
        id: "paano-gumagana",
        h2: "Paano gumagana ang reaction time test",
        blocks: [
          { t: "p", text: "Ito ay test ng **simpleng reaksyon**: isang signal, isang sagot." },
          {
            t: "steps",
            items: [
              { title: "Simulan", text: "I-click ang kahon: magiging pula ito." },
              { title: "Maghintay", text: "1.5–4.5 segundo: hindi mahuhulaan ang sandali." },
              { title: "I-click sa berde", text: "Tatakbo ang oras pagkaberde ng kahon at titigil sa click, pindot o key." },
              { title: "Limang beses", text: "Makikita mo ang bawat oras, ang pinakamabilis at pinakamabagal na subok, at ang average." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Para sa tapat na resulta, tingnan ang **average**, hindi ang iisang click: walang ibig sabihin ang isang suwerteng click, pinapantay ng limang sunod na subok ang suwerte. Naka-save sa browser na ito ang pinakamagandang average.",
          },
        ],
      },
      {
        id: "norm",
        h2: "Average reaction time ng tao: ano ang normal",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "sa liwanag, sa laboratoryo" },
              { value: "≈ 160 ms", label: "sa tunog, sa laboratoryo" },
              { value: "250–350 ms", label: "karaniwan sa test sa browser" },
            ],
          },
          {
            t: "p",
            text: "Mahigit 150 taon nang sinusukat ang bilis ng reaksyon. Sa mga review ng pag-aaral sa laboratoryo, mga 190 ms sa liwanag at 160 ms sa tunog para sa mga estudyante sa kolehiyo, sinukat gamit ang kagamitang halos walang dagdag na delay.",
          },
          {
            t: "p",
            text: "Laging mas mataas ang sukat online. Ang screen na 60 Hz ay gumuguhit ng bagong larawan bawat 16.7 ms lang, kailangan ng browser ng sandali para ipakita ang berde, at may sariling delay ang mouse, keyboard at lalo na ang touchscreen. Puwedeng magkaiba nang 30–60 ms ang resulta ng iisang tao sa dalawang device.",
          },
          {
            t: "table",
            head: ["Average sa test na ito", "Karaniwang ibig sabihin"],
            rows: [
              ["Mababa sa 200 ms", "Napakabilis o napakabilis na kagamitan (wired na mouse, monitor na mataas ang refresh rate)"],
              ["200–250 ms", "Mabilis na reaksyon"],
              ["250–350 ms", "Karaniwang saklaw sa test sa browser"],
              ["Mataas sa 350 ms", "Mas mabagal kaysa karaniwan: kadalasang cellphone, pagod o abala"],
            ],
            note: "Gabay, hindi norm. Hindi pumapalit ang test sa pagsusuri ng doktor: walang sinasabi ang resulta tungkol sa kalusugan mo.",
          },
        ],
      },
      {
        id: "liwanag-tunog",
        h2: "Liwanag o tunog: alin ang mas mabilis nating sinasagot",
        blocks: [
          {
            t: "p",
            text: "Mas mabilis tayong tumugon sa tunog kaysa liwanag: sa laboratoryo, mga 160 ms laban sa 190 ms. Kaya laging mas maganda ang numero ng test na may tunog kaysa visual na test, at hindi puwedeng direktang ikumpara ang resulta ng magkaibang test.",
          },
          {
            t: "p",
            text: "Dito, visual ang signal: nagbabago ang kulay ng kahon. Kaya mahalaga rin ang screen, layo ng tingin at liwanag ng kuwarto. Ang matinding araw sa screen ng cellphone o bintana sa likod ng monitor ay puwedeng magdagdag ng sampu-sampung millisecond dahil mabagal mapansin ng mata ang pagbabago ng kulay. Kung gusto mong ikumpara ang resulta linggo-linggo, umupo sa parehong lugar, sa parehong liwanag at gamit ang parehong device.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Hindi ito reflex test ng doktor",
            text: "Kapag naghanap ka ng “reflex test”, baka makita mo ang pagsusuri ng reflex sa tuhod gamit ang maliit na martilyo. Ibang bagay iyon: awtomatikong tugon ng spinal cord ang reflex, samantalang dito ay sinusukat ang sinasadyang reaksyon sa inaasahang signal.",
          },
        ],
      },
      {
        id: "mga-salik",
        h2: "Ano ang nakakaapekto sa bilis ng reaksyon",
        blocks: [
          {
            t: "table",
            head: ["Salik", "Epekto"],
            rows: [
              ["**Tulog**", "Ang kulang na tulog ay tiyak na nagpapabagal ng sagot, ginagawa itong pabago-bago at nagdudulot ng putol-putol na focus."],
              ["**Edad**", "Ipinakita ng pagsusuri sa libu-libong matatanda sa United Kingdom na unti-unting bumabagal ang simpleng reaksyon habang tumatanda, at lumalaki ang pagkakaiba ng bawat tao."],
              ["**Focus**", "Ang lumilipad na isip, nagvi-vibrate na cellphone o mahabang serye ay kumakain ng millisecond."],
              ["**Warm-up**", "Kadalasang pinakamabagal ang unang subok sa serye."],
              ["**Device**", "Refresh rate ng screen, input delay at bigat ng trabaho ng browser."],
            ],
          },
        ],
      },
      {
        id: "simple-pagpili",
        h2: "Simpleng reaksyon at reaksyong may pagpili",
        blocks: [
          {
            t: "table",
            head: ["Gawain", "Ano ang kailangang gawin ng utak", "Halimbawa"],
            rows: [
              ["**Simpleng reaksyon**", "Mapansin ang signal at magbigay ng isang sagot", "Ang test na ito"],
              ["**Reaksyong may pagpili**", "Pumili sa ilang sagot: humahaba ang oras ng desisyon habang dumarami ang pagpipilian (batas ni Hick, 1952)", "May sariling key ang bawat kulay"],
              ["**May sagabal**", "Dagdag pa rito, pigilan ang maling awtomatikong sagot", "[Stroop test](/mga-test/stroop-test)"],
            ],
          },
        ],
      },
      {
        id: "driver",
        h2: "Reaction time ng driver at tapat na resulta",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Maghanda", text: "Daliri sa button ng mouse, touchpad o spacebar." },
              { title: "Pagaanin ang computer", text: "Isara ang mabibigat na tab at patayin ang battery saver ng laptop." },
              { title: "Mag-warm-up", text: "Ituring na praktis ang unang serye at bilangin lang ang susunod na dalawa o tatlo." },
              { title: "Ikumpara nang tapat", text: "Sa sarili mong mga naunang resulta lang, sa parehong device." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Reaction time ng driver?",
            text: "Sa pagkuwenta ng braking distance, kadalasang mga isang segundo ang ipinapalagay. Hindi ito salungat sa 250 ms sa test na ito: habang nagmamaneho, kailangan munang mapansin ang di-inaasahang panganib, makilala ito, magpasyang magpreno at ilipat ang paa sa pedal. Dito, iisang kilalang signal ang hinihintay mo nang handa ang daliri.",
          },
        ],
      },
      {
        id: "pagsasanay",
        h2: "Puwede bang sanayin ang bilis ng reaksyon?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Ang nagsasanay ng reflex sa laro ay magiging mas mabilis sa lahat ng bagay.",
                fact: "Bumibilis ka sa gawaing sinasanay mo. Mas kaunti ang ebidensya na lumilipat ito sa ganap na ibang kakayahan sa araw-araw.",
              },
            ],
          },
          {
            t: "p",
            text: "Ipinapakita ng ganitong test ang kalagayan mo ngayong araw, hindi ang halaga mo. Matibay na pundasyon ng mabilis na sagot ang tulog, regular na ehersisyo at mas kaunting abala. Kung gusto mo ng ganitong hamon, may larong “Reflex” ang Brainura at 25 pang maiikling laro para sa memorya, focus, bilis at lohika; umaangkop sa iyo ang hirap.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ano ang magandang reaction time?",
        a: "Sa test sa browser na tulad nito, mabilis na ang average hanggang 250 ms, pero nasa 250 hanggang 350 ms ang resulta ng maraming tao. May sariling delay ang device, kaya pinakakapaki-pakinabang ang numero kapag ikinukumpara mo ang sarili mong resulta sa parehong screen at mouse.",
      },
      {
        q: "Ano ang average reaction time ng tao?",
        a: "Sa mga pag-aaral sa laboratoryo na may espesyal na kagamitan, mga 190–250 ms ang simpleng visual na reaksyon ng batang matanda; sa tunog, kadalasang medyo mas mabilis kaysa liwanag. Sa test sa browser, mas mataas ang halaga dahil sa delay ng screen at input.",
      },
      {
        q: "Bakit mas mabagal ang reaksyon ko sa cellphone?",
        a: "Nagdadagdag ng delay ang touchscreen at display ng smartphone sa pagitan ng pagbabago ng kulay at pagrehistro ng pindot. Ang pinakamababang numero ay masusukat mo sa computer na may wired na mouse at monitor na mataas ang refresh rate.",
      },
      {
        q: "Bumabagal ba ang reaksyon habang tumatanda?",
        a: "Sa average, oo. Ipinapakita ng malalaking pag-aaral na unti-unting bumabagal ang simpleng reaksyon sa pagtanda, mas halata sa katandaan, pero malaki ang pagkakaiba ng bawat tao.",
      },
      {
        q: "Ano ang reaction time ng driver?",
        a: "Sa pagkuwenta ng braking distance, karaniwang mga isang segundo ang ipinapalagay dahil habang nagmamaneho ay kailangang mapansin at makilala ang panganib at ilipat ang paa sa pedal. Simpleng reaksyon lang sa inaasahang signal ang sinusukat ng test na ito, hindi ang galing sa pagmamaneho.",
      },
      {
        q: "Ano ang mangyayari kapag masyadong maaga akong nag-click?",
        a: "Hindi bibilangin ang subok at uulitin ang round. Random ang hintay bago mag-berde (1.5–4.5 segundo), kaya walang saysay ang manghula.",
      },
      {
        q: "Bakit false start sa athletics ang reaksyong mababa sa 0.1 segundo?",
        a: "Ayon sa patakaran ng athletics, false start ang sagot sa putok ng starting gun na mas mabilis sa 0.100 s: ipinapalagay na hindi kayang ganoon kabilis ang tunay na sagot sa tunog, kaya nagsimula ang atleta bago ang putok.",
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
      title: "Sanayin ang reflex araw-araw",
      body: "Sa Brainura app, naghihintay ang larong “Reflex” at 25 pang maiikling laro para sa memorya, focus at lohika. Limang minuto sa isang araw, walang ads.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte table ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-table",
    name: "Schulte table",
    blurb: "Hanapin ang mga numero 1–25 nang sunod-sunod. Klasikong ehersisyo sa focus at visual search.",
    title: "Schulte table online: libreng ehersisyo sa focus",
    description:
      "Schulte table online: hanapin ang mga numero nang sunod-sunod sa grid na 3×3 hanggang 7×7 at sukatin ang oras mo. Lingguhang plano at tip sa peripheral vision.",
    h1: "Schulte table online",
    lead:
      "Hanapin ang mga numero 1–25 nang sunod-sunod at pinakamabilis: pumili ng grid, pindutin ang “Simulan” at pindutin ang mga numero isa-isa. Binibilang ang mali pero hindi nito pinapahinto ang orasan. Ang Schulte table ay klasikong ehersisyo para sa focus.",
    sections: [
      {
        id: "ano-ito",
        h2: "Ano ang Schulte table",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasikong grid, mga numero 1–25" },
              { value: "3×3 – 7×7", label: "mga laki sa page na ito" },
              { value: "≈ 5 min", label: "sa isang araw ay sapat na" },
            ],
          },
          {
            t: "p",
            text: "Parisukat na may mga numerong random ang ayos: ang gawain ay hanapin ang mga ito nang pataas. Ipinangalan ito sa Alemang psychiatrist na si Walter Schulte at orihinal na ginamit para bantayan ang atensyon: gaano kabilis nakakapag-focus ang tao sa gawain, napapanatili ba niya ang ritmo at kailan dumarating ang pagod.",
          },
          {
            t: "p",
            text: "Ngayon, pangunahin itong ginagamit sa pagsasanay: sa mga kurso ng speed reading, sinasabing tinuturuan nito ang mata na makahuli ng mas marami sa isang tingin, at marami ang pumipili rito bilang maikling warm-up ng focus bago magtrabaho o mag-aral.",
          },
        ],
      },
      {
        id: "hakbang",
        h2: "Hakbang-hakbang",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pumili ng grid", text: "Sa simula, sapat na ang 3×3 o 4×4; ang klasiko ay 5×5." },
              { title: "Pindutin ang “Simulan”", text: "Lalabas ang mga numero at tatakbo ang oras." },
              { title: "Pindutin nang sunod-sunod", text: "Una ang 1, tapos 2, 3 at iba pa hanggang dulo. Lumalabo ang mga nahanap na numero." },
              { title: "Tingnan ang resulta", text: "Sa huling numero, titigil ang orasan at makikita mo ang oras at mga mali." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Tingin sa gitna",
            text: "Sa grid na even ang gilid (4×4, 6×6), may maliit na pulang tuldok sa gitna; sa odd na gilid, ang gitnang kahon ang gitna. Panatilihin doon ang tingin at hanapin ang susunod na numero gamit ang peripheral vision, hindi sa pagtingin sa bawat kahon.",
          },
        ],
      },
      {
        id: "lingguhang-plano",
        h2: "Paano magsanay: simpleng lingguhang plano",
        blocks: [
          {
            t: "table",
            head: ["Araw", "Ano ang gagawin", "Bakit"],
            rows: [
              ["1–2", "Dalawa o tatlong 4×4 nang mahinahon", "Hanapin ang ritmo: gitna, tingin, pagkakasunod"],
              ["3–4", "Tatlong 5×5", "Klasikong laki, unang rekord"],
              ["5", "Isang 5×5 at isang 6×6", "Tiyakin na hindi tsamba ang pag-unlad"],
              ["6–7", "Tatlo hanggang limang 5×5 kahit anong oras", "Ikumpara ang umaga at gabi"],
            ],
            note: "Halimbawa, hindi patakaran: mas mahalaga ang tuloy-tuloy kaysa dami ng grid.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Karaniwang mali",
            text: "Habulin ang oras kapalit ng katumpakan, titigan ang bawat numero sa halip na gamitin ang peripheral vision, at maglaro pa kahit sinisira na ng pagod ang resulta.",
          },
        ],
      },
      {
        id: "peripheral-vision",
        h2: "Peripheral vision: pagsasanay para sa mas mabilis na oras",
        blocks: [
          {
            t: "ul",
            items: [
              "**Paluwagin ang tingin.** Mabagal ang paglukso mula kahon-kahon; ang malambot na tingin sa gitna ang tumutulong mahuli ang mga numero sa gilid.",
              "**Tingnan muna ang buong grid.** Bago hanapin ang 1, padaanin ang mata sa lahat ng kahon: kusang matatandaan ang ilang lokasyon.",
              "**Panatilihin ang pantay na ritmo.** Nauuwi sa mali at paghahanap ng nahanap na ang pagmamadali. Katumpakan muna, kusang darating ang bilis.",
              "**Kapag madali na, kumuha ng mas malaking grid.** Kung swabe na ang 5×5, subukan ang 6×6 at 7×7.",
              "**Tumigil habang gumaganda pa ang oras.** Sapat na ang tatlo hanggang limang grid; kapag nagsimulang tumaas ulit ang oras, senyales iyon para huminto.",
            ],
          },
          {
            t: "p",
            text: "Kung nagsasanay ka para sa [speed reading](/mga-artikulo/speed-reading), basahin din ang sinasabi ng siyensya tungkol dito: may limitasyon ang peripheral vision na hindi kayang ilipat ng pagsasanay.",
          },
        ],
      },
      {
        id: "pula-itim",
        h2: "Pula-itim na table ni Gorbov at iba pang bersyon",
        blocks: [
          {
            t: "table",
            head: ["Bersyon", "Paano gumagana", "Ano ang idinadagdag"],
            rows: [
              ["**Mga letra**", "Alpabeto sa halip na numero", "Bagong pagkakasunod ng paghahanap"],
              ["**Pabaligtad**", "Mula 25 hanggang 1", "Binabasag ang ugaling bumilang pasulong"],
              ["**Pula-itim na table** (Gorbov-Schulte)", "Mga numerong dalawa ang kulay: itim pataas, pula pababa, salitan", "Paglipat ng atensyon sa pagitan ng dalawang gawain"],
            ],
          },
          {
            t: "p",
            text: "Itinuturing na mas mahirap nang husto ang pula-itim na table ni Gorbov kaysa karaniwan: dalawang bilang ang hawak mo sa isip nang sabay, at iyon mismo ay pagsasanay ng flexible na atensyon. May saysay lang ang bersyong ito kapag madali na ang klasiko.",
          },
        ],
      },
      {
        id: "benepisyo",
        h2: "Ano ang naibibigay at hindi naibibigay ng Schulte table",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Naibibigay",
              items: ["Mas mabilis na paghahanap ng numero sa grid", "Maikli at tapat na warm-up ng focus", "Pagkakataong makita ang epekto ng tulog at pagod sa focus"],
            },
            bad: {
              title: "Hindi naibibigay (ayon sa kasalukuyang datos)",
              items: ["Mas mabilis na pagbasa nang may parehong pag-unawa", "Mas magandang focus sa araw-araw, labas sa grid"],
            },
          },
          {
            t: "p",
            text: "Ipinapakita ng review ng mga pag-aaral sa pagbasa na hindi tinuturuan ng ganitong ehersisyo sa mata ang mas mabilis na pagbasa nang hindi nawawala ang pag-unawa. Nakita naman ng review ng brain training na kadalasang nananatili sa sinanay na gawain ang pag-unlad. Kaya ituring ang grid na ehersisyo sa focus, hindi shortcut sa speed reading.",
          },
          {
            t: "cta",
            href: "/mga-test/stroop-test",
            title: "Isa pang ehersisyo sa focus",
            text: "Stroop test: piliin ang kulay ng tinta, hindi ang salita, at pansinin kung paano sumasagabal ang awtomatikong pagbasa.",
            button: "Pumunta sa test",
          },
          {
            t: "p",
            text: "Ang purong bilis ay masusukat mo sa [reaction time test](/mga-test/reaction-time-test).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ano ang Schulte table?",
        a: "Parisukat na grid (ang klasiko – 5×5) na may mga numero 1–25 sa random na ayos. Ang gawain ay hanapin at ituro ang mga ito nang pinakamabilis at pataas. Ginagamit ito para hasain ang atensyon, visual search at peripheral vision.",
      },
      {
        q: "Ano ang sinasanay ng grid na ito?",
        a: "Pangunahin ang visual search at tuloy-tuloy na atensyon: natututo kang mabilis mahanap ang hinahanap na numero sa gitna ng magkakamukha. Madalas sabihing pinalalawak nito ang field of vision, pero walang kapani-paniwalang ebidensya roon. Mas tapat na tawagin itong pagsasanay sa gawaing ito lang.",
      },
      {
        q: "Ano ang magandang oras sa 5×5?",
        a: "Walang iisang norm para sa online na bersyon: nakadepende ang oras sa device, laki ng grid at paraan ng pagpindot. Sa mga unang pagsasanay, kadalasang mabilis gumaganda ang resulta, kaya bantayan ang sarili mong rekord, hindi ang sa iba.",
      },
      {
        q: "Gaano karaming pagsasanay sa isang araw?",
        a: "Sapat na ang ilang grid, mga 5 minuto sa isang araw. Mas mabisa ang maikli at regular na pagsasanay kaysa isang mahabang session, at kapag dumating ang pagod, tumitigil sa paggaling ang oras.",
      },
      {
        q: "Nakakatulong ba ang grid sa speed reading?",
        a: "Ginagamit ito ng mga kurso ng speed reading para makahuli ang mata ng mas marami sa isang tingin. Nagdududa ang mga mananaliksik ng pagbasa: hindi pinabibilis ng grid ang pagbasa nang may parehong pag-unawa. Ehersisyo ito sa focus, hindi shortcut sa speed reading.",
      },
      {
        q: "Igagalaw ba ang mata o pananatilihin ang tingin sa gitna?",
        a: "Ang klasikong payo ay panatilihin ang tingin malapit sa gitnang tuldok at hanapin ang mga numero gamit ang peripheral vision. Magsimula sa malayang paghahanap, pero kapag bumilis ka na, subukang ipirmi ang tingin sa gitna.",
      },
      {
        q: "Ano ang pula-itim na table?",
        a: "Mas mahirap na bersyon (Gorbov-Schulte table) na may mga numerong dalawa ang kulay. Salitan mong itinuturo ang itim nang pataas at ang pula nang pababa, kaya laging lumilipat ang isip mo sa pagitan ng dalawang gawain.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte table araw-araw sa bulsa mo",
      body: "Sumasabay sa iyo level kada level ang larong “Schulte Table” sa Brainura app, kasama ang 25 pang maiikling laro para sa memorya, focus at lohika. Walang ads.",
    },
    updated: U,
  },
];
