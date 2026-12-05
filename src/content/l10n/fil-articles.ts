// Mga artikulo sa Filipino (05.12.2026): speed reading, paano patalasin ang memorya.
// Core — docs/growth/seo/pages/learn/<key>.fil.md. Datos at sanggunian gaya ng EN; walang IReST norm para sa Filipino,
// kaya walang reading speed test at walang artikulo tungkol sa average reading speed. «Ikaw/mo».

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

export const FIL_ARTICLES: Article[] = [
  // ───────────────────────── Speed reading ─────────────────────────
  {
    key: "speed-reading",
    slug: "speed-reading",
    name: "Speed reading",
    blurb: "Gumagana ba ang speed reading? Ang sabi ng siyensya at paano talaga magbasa nang mas mabilis.",
    title: "Speed reading: mga technique, ehersisyo at ano ang gumagana",
    description:
      "Ano ang kayang ibigay ng speed reading ayon sa pag-aaral at paano magbasa nang mabilis nang hindi nawawala ang pag-unawa. Mga paraan at ehersisyo.",
    h1: "Speed reading: ano talaga ang gumagana",
    cluster: "speed reading · speed reading techniques · paano magbasa nang mabilis",
    lead:
      "Mas kaunti ang naibibigay ng speed reading kaysa ipinapangako: sa pagsasanay, bahagyang bumibilis ang pagbasa, pero ilang beses na mas mabilis ay kapalit lang ng pag-unawa. Narito nang maikli kung bakit, aling mga paraan ang sinubok ng mga mananaliksik at ano talaga ang nakakatulong para mas mabilis magbasa.",
    takeaways: [
      "Hindi dumudulas ang mata sa linya, kundi **lumulukso at humihinto**; nagbabasa ka habang humihinto, mga isang-kapat na segundo bawat hinto.",
      "Isang maliit na bintana lang ang malinaw mong nakikita: mga **14–15 letra** sa kanan ng tinitingnang punto (sinukat sa Ingles). Walang pagsasanay na nagpapalapad dito nang malaki.",
      "Kapag lumampas nang husto sa karaniwan ang bilis, **bumababa ang pag-unawa**: iyan ang pangunahing konklusyon ng malaking review noong 2016.",
      "Ang talagang nakakatulong ay mga simpleng bagay: magbasa nang marami, palawakin ang bokabularyo at kaalaman, mag-skim nang sinasadya, alisin ang abala.",
    ],
    sections: [
      {
        id: "paano-nagbabasa",
        h2: "Paano talaga nangyayari ang pagbasa",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "karaniwang haba ng hinto ng tingin: doon ka nagbabasa" },
              { value: "7–9", label: "letra – karaniwang lukso ng mata sa Ingles" },
              { value: "14–15", label: "letra sa kanan ang malinaw na nakikita ng mata (Ingles)" },
            ],
          },
          {
            t: "p",
            text: "Gumagalaw ang mata sa linya nang mabibilis na lukso, ang **saccade**, at humihinto sa **fixation**. Habang lumulukso, halos wala tayong nakikita; nagbabasa tayo habang humihinto. Ilang fixation bawat segundo ang ginagawa ng sanay na mambabasa.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Diagram ng galaw ng mata sa linya: fixation bilang tuldok, saccade bilang arrow, isang pagbalik",
            caption: "Fixation (tuldok) at saccade (arrow) sa isang linya ng teksto. Minsan bumabalik ang tingin: iyan ang regression.",
            brief: "Схема 16:9: строка филиппинского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-английски, как ищут на Филиппинах: fixation, saccade, regression.",
          },
          {
            t: "p",
            text: "Sa bawat fixation, maliit na lugar lang ang malinaw: sinukat sa Ingles, mga 14–15 letra sa kanan ng punto at ilan sa kaliwa. Lampas doon, masyadong malabo ang salita para makilala. Ang limitasyong ito ng mata ang pangunahing dahilan kung bakit bumabangga sa pader ang malalaking pangako ng mga kurso.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Mga 10–15% ng galaw ng mata habang nagbabasa ay **pabalik**. Kadalasang nangyayari ang regression kapag may hindi naintindihan. Bahagi ito ng trabaho ng pag-unawa, hindi masamang ugaling dapat alisin.",
          },
        ],
      },
      {
        id: "mga-paraan",
        h2: "Speed reading techniques: ang sabi ng siyensya",
        blocks: [
          {
            t: "p",
            text: "Noong 2016, maingat na ikinumpara ng grupo ng nangungunang mananaliksik ng pagbasa ang pangako ng mga kurso at ang mga pag-aaral. Ganito ang itsura ng pinakasikat na mga paraan.",
          },
          {
            t: "table",
            head: ["Paraan", "Ang ipinapangako", "Ang sabi ng pag-aaral"],
            rows: [
              ["**Pagbasa gamit ang daliri o pointer**", "Pantay na gumagalaw ang mata", "Nakakatulong panatilihin ang ritmo at atensyon. Walang ebidensya na ilang beses kang mas mabilis magbasa nang buo ang pag-unawa."],
              ["**Buong linya sa isang tingin**", "Gamitin ang peripheral vision at humuli ng mas marami", "Maliit ang malinaw na bintana. Hindi mo nakikilala ang salita sa labas nito: hindi pagbasa ang “makita”."],
              ["**Patayin ang boses sa isip**", "Pinababagal ka ng subvocalization", "Mas nakakatulong sa pag-unawa ang boses sa isip, lalo na sa mahirap na teksto."],
              ["**App na salita kada salita** (RSVP)", "Walang hindi kailangang galaw ng mata", "Inaalis ang pagkakataong bumalik at bumababa ang pag-unawa sa mahirap na teksto."],
              ["**Skimming**", "Basahin lang ang mahalaga", "Lehitimong estratehiya kung alam mong ipinagpapalit mo ang detalye sa bilis."],
            ],
          },
          {
            t: "compare",
            good: { title: "Totoo", items: ["Skimming kapag ubod lang ang mahalaga", "Pointer na nagpapanatili ng atensyon sa pahina", "Pagsilip sa mga heading bago magbasa"] },
            bad: { title: "Mali", items: ["Tatlong beses na mas mabilis na parehong pag-unawa", "Pagsasanay para “makita” ang buong pahina nang sabay", "Pagpatay sa boses sa isip"] },
          },
        ],
      },
      {
        id: "ano-ang-nakakatulong",
        h2: "Paano magbasa nang mabilis: ano talaga ang nakakatulong",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Magbasa nang mas marami at iba-iba", text: "Mabilis ang sanay na mambabasa pangunahin dahil agad nilang nakikilala ang salita. At iyon ay dahil ilang ulit na nila itong nakita." },
              { title: "Palawakin ang bokabularyo", text: "Maliit na hinto ang bawat hindi kilalang salita. Mas kaunting hinto, mas maayos ang pagbasa." },
              { title: "Mag-ipon ng kaalaman sa paksa", text: "Mas mabilis mong nababasa at mas naiintindihan ang pamilyar na paksa: mas kaunti ang bagong ipoproseso." },
              { title: "Silipin muna", text: "Tingnan ang mga heading, unang talata at dulo. Kapag alam mo kung saan papunta ang teksto, mas madali itong basahin." },
              { title: "Mag-skim nang sinasadya", text: "Sa maraming pang-araw-araw na teksto, skimming talaga ang kailangan. Ang mahalaga, tapat ka na nag-i-skim ka." },
              { title: "Alisin ang abala", text: "Mas mahal ang pagbabasa ulit dahil lumipad ang atensyon kaysa anumang naibibigay ng paraan sa mata." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ikumpara ang “bago” at “pagkatapos” ayon sa bilis **at** pag-unawa: kumuha ng tekstong magkahawig ang hirap, orasan, bilangin ang salita bawat minuto at ikuwento nang maikli ang nabasa. Ulitin pagkatapos ng isang buwan ng regular na pagbasa.",
          },
        ],
      },
      {
        id: "ehersisyo",
        h2: "Mga ehersisyo sa pagbasa: Schulte table at iba pa",
        blocks: [
          {
            t: "p",
            text: "Nasa maraming kurso ng speed reading ang Schulte table at mga kahawig na ehersisyo online. Masaya at nasusukat itong warm-up ng focus, at talagang gumaganda ang oras sa table. Pero hindi ipinapakita ng datos na pinagagaling nito ang pagbasa nang buo ang pag-unawa. Kaya magsanay para sa saya ng ehersisyo mismo.",
          },
          {
            t: "cta",
            href: "/mga-test/schulte-table",
            title: "Schulte table online",
            text: "Hanapin ang mga numero 1–25 nang sunod-sunod at pinakamabilis. Grid mula 3×3 hanggang 7×7.",
            button: "Maglaro",
          },
        ],
      },
      {
        id: "mito",
        h2: "Gumagana ba ang speed reading? Mga mito at katotohanan",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Sa tamang paraan, 1000 salita bawat minuto ang mababasa mo at maiintindihan mo lahat.", fact: "Kapag lumampas nang husto sa karaniwan ang bilis, bumababa ang pag-unawa. Sa napakataas na bilis, skimming na iyon." },
              { myth: "Masamang ugali ang pagbalik sa linya.", fact: "Bahagi ng normal na pagbasa ang regression: nakakatulong itong itama ang maling pagkaintindi." },
              { myth: "Ang app na nagpapakita ng salita isa-isa ang pinakamaikling daan sa mas magandang pagbasa.", fact: "Inaalis nito ang pagkakataong bumalik at mas pangit ang pag-unawa sa mahirap na teksto." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Ano ang speed reading?", a: "Koleksyon ng mga paraang nangangakong mas mabilis nang husto ang pagbasa: pointer, pagbasa ng buong linya, pagpatay sa subvocalization, pagpapakita ng salita isa-isa. Ilang beses na mas mabilis kaysa karaniwan ang ipinapangako ng mga kurso." },
      { q: "Gumagana ba ang mga technique ng speed reading?", a: "Bahagyang mas mabilis na pagbasa sa pagsasanay – oo. Ilang beses na mas mabilis nang parehong pag-unawa – hindi. Ipinapakita ng pag-aaral na sa napakataas na bilis, nag-i-skim na talaga ang tao." },
      { q: "Paano magbasa nang mabilis?", a: "Magbasa nang mas marami, palawakin ang bokabularyo at kaalaman, silipin muna ang istruktura ng teksto, mag-skim nang sinasadya kapag ubod lang ang mahalaga, at alisin ang abala. Kaunti lang ang idinadagdag ng mga paraan sa mata." },
      { q: "May saysay ba ang mga ehersisyo sa speed reading?", a: "Pinabibilis ng ehersisyo sa mata at Schulte table ang resulta sa ehersisyo mismo. Walang datos na malaki nilang pinabibilis ang pagbasa nang buo ang pag-unawa." },
      { q: "Dapat bang patayin ang boses sa isip?", a: "Ipinapakita ng pag-aaral na nakakatulong sa pag-unawa ang boses sa isip, lalo na sa mahirap na teksto. Ang pumipigil dito ay kadalasang nagbabayad ng pag-unawa." },
      { q: "Ano ang average reading speed?", a: "Ayon sa malaking meta-analysis, mga 238 salita bawat minuto ang matatandang tahimik na nagbabasa sa Ingles. Walang ganitong standard na norm para sa Filipino, at magkakaiba ang haba ng salita sa bawat wika, kaya ikumpara lang ang sarili mong resulta sa parehong uri ng teksto." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/mga-test/schulte-table", title: "Schulte table", body: "Ehersisyo sa focus at visual search online." },
      { href: "/brain-games/mirror-writing", title: "Mirror writing", body: "Basahin ang baligtad na teksto at sagutin ang tanong." },
      { href: "/mga-artikulo/working-memory", title: "Working memory", body: "Bakit kailangang basahin nang dalawang beses ang mahabang pangungusap." },
    ],
    published: "2026-12-05",
  },

  // ───────────────────────── Paano patalasin ang memorya ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "paano-patalasin-ang-memorya",
    name: "Paano patalasin ang memorya",
    blurb: "Ano ang kinukumpirma ng pag-aaral, nakakatulong ba ang brain games at aling ugali ang pinakamabisa.",
    title: "Paano patalasin ang memorya: ano ang gumagana",
    description:
      "Paano patalasin ang memorya ayon sa pag-aaral: tulog, pagsubok sa sarili, spaced repetition, ehersisyo. At nakakatulong ba ang brain games sa memorya.",
    h1: "Paano patalasin ang memorya: ano ang gumagana at ano ang hindi",
    cluster: "paano patalasin ang memorya · pampatalas ng memorya · brain exercises",
    lead:
      "Pinakamabisa para sa memorya: tulog, pagsubok sa sarili sa halip na pagbasa ulit, spaced repetition at regular na ehersisyo. Pinagaganda ng brain games ang resulta mo sa laro mismo, pero kaunti ang naibibigay nito sa memorya sa araw-araw.",
    takeaways: [
      "**Tulog** ang nagpapatibay sa memorya; tiyak na pinahihina ng kulang na tulog ang atensyon at pag-aaral.",
      "**Pagsubok sa sarili** (pag-alala, hindi pagbasa ulit) ang mas nakakatulong sa memorya kaysa paulit-ulit na pagbasa.",
      "**Spaced repetition** sa loob ng ilang araw ang tumatalo sa pagsasaulo ng lahat nang sabay.",
      "**Aerobic na ehersisyo** ay iniuugnay sa mas magandang memorya ng nakatatanda.",
      "**Brain games** ay tiyak na nagpapaganda ng resulta sa laro, pero kaunti ang naibibigay sa memorya sa araw-araw: nagkakasundo rito ang tatlong malaking sanggunian.",
    ],
    sections: [
      {
        id: "ano-ang-gumagana",
        h2: "Paano patalasin ang memorya: ano ang napatunayan",
        blocks: [
          {
            t: "table",
            head: ["Ugali", "Bakit ito nakakatulong", "Paano magsimula"],
            rows: [
              ["**Tulog**", "Pangunahing nangyayari habang natutulog ang pagpapatibay ng memorya; pinahihina ng kulang na tulog ang atensyon at pag-aaral", "Matulog sa regular na oras, lalo na bago ang araw ng pag-aaral"],
              ["**Pagsubok sa sarili**", "Mas nakakatulong ang pag-alala ng impormasyon mula sa memorya kaysa pagbasa ulit dito", "Pagkatapos magbasa, isara ang libro at isulat ang naaalala mo"],
              ["**Spaced repetition**", "Mas mabisa ang pag-uulit sa loob ng ilang araw kaysa minsanan", "Ulitin pagkalipas ng isang araw, ilang araw at isang linggo"],
              ["**Ehersisyo**", "Iniuugnay ang aerobic na gawain sa mas magandang memorya at mas malaking hippocampus ng nakatatanda", "Mabilis na paglalakad halos araw-araw sa isang linggo"],
            ],
          },
          {
            t: "p",
            text: "Iniuugnay rin ang pangmatagalang kalusugan ng utak sa ugnayang panlipunan at sa pag-aaral ng talagang bagong kakayahan, gaya ng wika o instrumento.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Puwede bang ibalik ang memorya?",
            text: "Kadalasang pang-araw-araw ang dahilan ng pagkalimot: kulang na tulog, stress, multitasking, impormasyong sinulyapan lang at hindi pinag-aralan. Hindi mo maaalala ang hindi mo naisaulo nang maayos. Kung napapansin mong malaki ang ibinaba ng memorya mo, kumonsulta sa doktor.",
          },
        ],
      },
      {
        id: "brain-games",
        h2: "Brain exercises at laro: talaga bang nakakatulong?",
        blocks: [
          { t: "p", text: "Dalawang uri ng pag-unlad ang pinag-iiba ng mga mananaliksik. Ang pagkakaibang ito ang buong kuwento ng brain training." },
          {
            t: "compare",
            good: { title: "Near transfer: tiyak", items: ["Mas mataas na resulta sa sinanay na laro", "Mas magandang resulta sa halos kaparehong gawain", "Nakikita sa loob ng ilang araw o linggo"] },
            bad: { title: "Far transfer: kaunting datos", items: ["Pag-alala ng pangalan at appointment", "Pagsunod sa daloy ng mahabang usapan", "Talino at araw-araw na buhay sa kabuuan"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "matatandang nagsanay nang 6 na linggo online (2010)" },
              { value: "2 832", label: "nakatatanda, sinundan nang 10 taon (ACTIVE)" },
              { value: "2016", label: "malaking review ng datos ng brain training" },
            ],
          },
          {
            t: "table",
            head: ["Pag-aaral", "Ano ang ginawa", "Ano ang nakita"],
            rows: [
              ["**Owen et al., 2010** (Nature)", "11 430 matatanda ang nagsanay ng memorya, pag-iisip at atensyon online nang anim na linggo", "Pag-unlad sa sinanay na gawain; sa hindi sinanay na test, kahit kahawig, halos wala"],
              ["**ACTIVE**, 10 taong pagsunod (2014)", "2 832 taong lampas 65 ang nagsanay ng memorya, reasoning o bilis ng pagproseso", "Nanatili ang benepisyo sa reasoning at bilis; sa grupo ng memorya, nawala ito. Mas kaunting hirap sa araw-araw ang iniulat ng lahat ng grupo (sariling tantya)"],
              ["**Simons et al., 2016** (review)", "Sinuri ng mga psychologist ang mga pag-aaral na sinasandalan ng mga kompanya ng brain training", "Maraming datos sa pag-unlad sa sinanay na gawain, mas kaunti sa kaugnay na gawain, halos wala sa araw-araw na kakayahan"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Noong 2016, nakipag-areglo ang Federal Trade Commission (FTC) ng US sa isang kompanya ng brain training dahil sa pangako sa ads na itinuring na walang batayan. Dahilan para magduda ang malalaking pangako tungkol sa memorya, grado o pagpapabagal ng pagtanda.",
          },
        ],
      },
      {
        id: "limang-minuto",
        h2: "Pagsasanay ng memorya: limang minuto sa isang araw",
        blocks: [
          { t: "p", text: "Pagsamahin ang brain games at ang sinusuportahan ng datos. Hindi mahabang oras ang susi, kundi pagiging tuloy-tuloy: mas marami ang naibibigay ng limang minuto araw-araw kaysa isang oras tuwing weekend, dahil pinagsasama ng utak ang impormasyon habang natutulog sa pagitan ng mga session. Pumili ng regular na oras, halimbawa pagkatapos ng kape sa umaga o sa biyahe pauwi, at hayaang kumapit ang ugali sa nakagawian na. Kung lumaktaw ka ng isang araw, huwag subukang bawiin nang doble kinabukasan; ituloy lang gaya ng dati. Simpleng araw-araw na routine:" },
          {
            t: "steps",
            items: [
              { title: "Warm-up sa laro (2 min)", text: "Pumili ng masaya: puzzle, memory game o Schulte table." },
              { title: "Alalahanin ang totoong bagay (2 min)", text: "Nang walang notes, isulat ang tatlong ideya mula kahapon. Iyan ang pagsubok sa sarili." },
              { title: "Planuhin ang pag-uulit (1 min)", text: "Isulat kung ano ang uulitin mo pagkalipas ng ilang araw: ganyan gumagana ang spacing." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kung nag-aalala ka sa memorya",
            text: "Hindi pumapalit ang laro sa pagpunta sa doktor. Kung nag-aalala ka sa pagbabago ng memorya mo o ng mahal mo sa buhay, kumonsulta sa doktor: may mga validated na kasangkapan sila para rito. Mag-ingat din sa gamot, vitamins at supplement na “pampatalas ng memorya”: mas malayo ang narating ng pangako kaysa ebidensya.",
          },
        ],
      },
      {
        id: "bakit-maglaro",
        h2: "Kung ganoon, bakit maglaro?",
        blocks: [
          { t: "p", text: "Puwedeng magandang ugali mismo ang maikling pang-araw-araw na laro. Piliin lang ito sa tamang dahilan." },
          {
            t: "ul",
            items: [
              "**Limang minuto ng tunay na atensyon.** Walang notification, iisang gawain.",
              "**Nakikitang pag-unlad.** Talagang masaya ang pagganda ng resulta sa sinasanay mo, at tunay na pag-unlad iyon sa kakayahang iyon.",
              "**Barometro ng araw.** Nagbabago ang resulta dahil sa kulang na tulog, stress at oras, at may sinasabi iyon.",
              "**Saya.** Mas mabuti ang nakakaaliw na puzzle kaysa walang-katapusang pag-scroll sa social media.",
            ],
          },
          {
            t: "p",
            text: "Ang Brainura ay app para sa pagsasanay at libangan: sinasabi naming sinasanay ng mga laro ang gawaing pinagbabatayan nila, at hindi namin ipinapangakong nagda-diagnose, gumagamot o nagpoprotekta ito laban sa anuman.",
          },
        ],
      },
    ],
    faq: [
      { q: "Nakakatulong ba ang brain games para patalasin ang memorya?", a: "Tiyak na pinagaganda nito ang resulta sa laro mismo at sa halos kaparehong gawain. Halos walang datos na pinagaganda nito ang memorya sa araw-araw." },
      { q: "Paano patalasin ang memorya at focus?", a: "Pangunahin sa paraan ng pag-aaral at pag-alala mo: sapat na tulog, subukin ang sarili sa halip na magbasa ulit, ulitin nang may pagitan, mag-ehersisyo at alagaan ang ugnayan sa kapwa. Nakakatulong din sa focus ang pag-alis ng abala. Mas matibay ang batayan nito kaysa laro lang." },
      { q: "Paano sanayin ang memorya sa araw-araw?", a: "Pagsamahin ang ilang ugali: regular na tulog, pag-alala nang walang tulong sa natutunan sa araw na iyon, pag-uulit pagkalipas ng ilang araw at paglalakad o ibang aerobic na ehersisyo. Nadaragdagan ang epekto linggo-linggo." },
      { q: "May pampatalas ba ng memorya na pagkain o vitamins?", a: "Walang sapat na ebidensya na pinatatalas ng partikular na pagkain, vitamins o supplement ang memorya ng malusog na tao. Mas matibay ang batayan ng tulog, ehersisyo at maayos na paraan ng pag-aaral. Kung may kakulangan o sakit, ang doktor ang magpapasya." },
      { q: "Gaano karaming oras sa isang araw para sa brain games?", a: "Sapat na ang ilang minuto. Mas madaling panatilihin ang maikli at regular na pagsasanay; mas maraming pagod kaysa pakinabang ang dala ng mahabang session." },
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
      { href: "/mga-test/memory-test", title: "Memory test online", body: "Span ng short-term at working memory sa loob ng dalawang minuto." },
      { href: "/mga-artikulo/working-memory", title: "Working memory", body: "Ano ang working memory at ano talaga ang nakakatulong dito." },
      { href: "/brain-games/memory-game", title: "Memory game", body: "Hanapin ang Pares, puwedeng laruin agad." },
    ],
    published: "2026-12-05",
  },
];
