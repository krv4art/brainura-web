// Mga page ng laro sa Filipino, ikalawang bahagi (05.12.2026). Core — docs/growth/seo/pages/games/<key>.fil.md. «Ikaw/mo».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./fil-games";

const U = "2026-12-05";

export const FIL_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Mga Parihaba) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Mga Parihaba",
    blurb: "Japanese na puzzle na Shikaku: hatiin ang grid sa mga parihaba ayon sa mga numero.",
    page: {
      title: "Shikaku: patakaran at tip sa logic puzzle",
      description:
        "Ang Shikaku ay logic puzzle mula sa Japan: hatiin ang grid sa mga parihabang ang sukat ay katumbas ng numero sa loob nito. Patakaran, tip at mga level.",
      h1: "Shikaku: logic puzzle ng mga parihaba",
      cluster: "shikaku · logic puzzle · Japanese puzzle",
      lead:
        "Ang Shikaku ay logic puzzle mula sa Japan: hinahati mo ang grid sa mga parihaba para eksaktong isang numero ang nasa bawat isa at katumbas ng numerong iyon ang sukat ng parihaba. Kahon lang ang binibilang mo, lohika na ang iba. Sa Brainura app, “Mga Parihaba” ang tawag sa larong ito.",
      howToPlay: [
        { title: "Gumuhit", text: "I-swipe ang daliri sa grid para gumuhit ng parihaba." },
        { title: "Isang numero bawat bahagi", text: "Eksaktong isang numero ang laman ng bawat parihaba." },
        { title: "Sukat = numero", text: "Katumbas ng numero ang bilang ng kahon." },
        { title: "Punuin lahat", text: "Takpan ang buong grid nang walang puwang at walang patong. Pindutin ang parihaba para burahin ito." },
      ],
      sections: [
        {
          id: "mga-hugis",
          h2: "Anong mga parihaba ang pinapayagan ng bawat numero",
          blocks: [
            {
              t: "table",
              head: ["Numero", "Posibleng parihaba", "Paano ito nakakatulong"],
              rows: [
                ["1", "1×1", "Laging isang kahon: iguhit agad"],
                ["4", "1×4, 2×2, 4×1", "Tatlong hugis, kadalasang iisa lang ang kasya"],
                ["5, 7 (prime)", "1×5, 5×1 · 1×7, 7×1", "Tuwid na guhit lang: dalawang direksyon ang pinakamarami"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Apat na hugis: maghintay hanggang malinaw ang mga katabi"],
              ],
            },
            shot("Mga Parihaba", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "paglutas",
          h2: "Paano lutasin ang Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Magsimula sa halata", text: "Ang 1, pati ang mga numerong nasa sulok o naiipit sa pagitan ng ibang numero, ay kadalasang iisa lang ang posibleng hugis." },
                { title: "Tingnan ang bakanteng kahon", text: "Kung parihaba lang ng iisang numero ang makakaabot sa kahong iyon, sa kanya iyon. Madalas nitong binubuksan ang mahirap na puzzle." },
                { title: "Gamitin ang prime", text: "Laging tuwid na guhit ang 5 o 7: dalawang direksyon lang ang susuriin mo." },
                { title: "Suriin pagkatapos ng bawat galaw", text: "Binabawasan ng bawat parihaba ang pagpipilian ng mga katabi nito. Tingnan kung aling katabing numero ang sigurado na ngayon." },
              ],
            },
          ],
        },
        {
          id: "logic-puzzle",
          h2: "Logic puzzle mula sa Japan: mga level at pinagmulan",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "unang grid, maraming palatandaan" },
                { value: "10×10", label: "pinakamalaking grid, kaunting palatandaan" },
                { value: "1", label: "solusyon bawat puzzle, walang hula" },
              ],
            },
            {
              t: "p",
              text: "Lumalaki ang grid mula 6×6, 7×7 at 8×8 hanggang 9×9 at 10×10. Pinasikat ang Japanese puzzle na ito ng mga magasin ng logic puzzle doon; sa buong mundo, kilala ito bilang **Shikaku** (“hatiin sa parisukat”), sa Brainura app – “Mga Parihaba”. Kung maghahanap ka ng Shikaku, mag-ingat: walang kinalaman sa puzzle na ito si Shikaku Nara ng Naruto.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ano ang patakaran ng Shikaku?", a: "Hatiin ang grid sa mga parihaba para eksaktong isang numero ang nasa bawat isa at katumbas ng numerong iyon ang sukat nito. Kabilang sa iisang parihaba ang bawat kahon." },
        { q: "Kailangan ko bang manghula?", a: "Hindi. Eksaktong iisa ang solusyon ng bawat puzzle sa Brainura app at nahahanap mo ito gamit ang lohika lang." },
        { q: "Anong logic puzzle ang kahawig nito?", a: "Kabilang ang sudoku at kakuro sa iisang pamilya ng number grid puzzle. Nasa Brainura app din ang sudoku." },
        { q: "Libre ba ang “Mga Parihaba”?", a: "Premium na laro ito na kasama sa Premium subscription." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mirror drawing (Pagguhit sa Salamin) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "mirror-drawing",
    name: "Pagguhit sa Salamin",
    blurb: "Iguhit ang kabilang kalahati ng larawan nang simetriko sa axis.",
    page: {
      title: "Mirror drawing: iguhit ang simetrikong kalahati",
      description:
        "Mirror drawing bilang laro ng spatial imagination: iguhit ang simetrikong kalahati ng larawan kahon kada kahon. Mirror symmetry, mga level at tip.",
      h1: "Mirror drawing: kumpletuhin ang simetrikong larawan",
      cluster: "mirror drawing · mirror symmetry · simetrikong larawan",
      lead:
        "Nagsisimula ang laro sa kalahati ng larawan sa grid. Iguhit ang kabilang kalahati: eksaktong repleksyon sa salaming nakalagay sa may-tuldok na axis, gamit ang daliri, kahon kada kahon.",
      howToPlay: [
        { title: "Magsimula sa axis", text: "Pindutin ang panimulang tuldok sa may-tuldok na linya." },
        { title: "Gumuhit", text: "I-swipe ang daliri. Nananatiling tuwid ang linya, at kapag nagpalit ka ng direksyon, nala-lock ang sulok." },
        { title: "Itama nang maingat", text: "Bumalik sa sarili mong linya para burahin ito, pero binabawasan ng bawat binurang sulok ang katumpakan." },
        { title: "Target", text: "Abutin ang target na bilog at tingnan kung gaano katumpak ang kalahati mo." },
      ],
      sections: [
        {
          id: "bakit-mahirap",
          h2: "Bakit mas mahirap ang mirror drawing kaysa inaakala",
          blocks: [
            {
              t: "p",
              text: "Pinagpapalit ng salamin ang kaliwa at kanan, pero nananatili ang itaas at ibaba. Gusto lang ng kamay na kopyahin ang hugis, kaya maliit na desisyon ang bawat liko: papunta sa axis o palayo? Habang lumalayo ang linya sa axis, mas madaling mawala ang distansya: ang mali ng isang kahon sa unang sulok ay dala mo hanggang target.",
            },
            {
              t: "table",
              head: ["Level", "Ano ang nakikita mo habang gumuguhit"],
              rows: [
                ["1–10", "Ang tamang daan bilang malabong bakas"],
                ["11+", "Wala: bulag kang gumuguhit, ipinapakita ang solusyon sa target"],
                ["Mas mataas", "Mas maraming sulok at mas maraming hiwalay na bahagi ng larawan"],
              ],
            },
            shot("Pagguhit sa Salamin", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetriya",
          h2: "Mirror symmetry sa grid: ang patakaran sa tatlong linya",
          blocks: [
            {
              t: "p",
              text: "Nasa lahat ng dako ang mirror symmetry: pakpak ng paru-paro, harapan ng maraming gusali, dahon, ang sarili nating mukha na hindi kailanman ganap na simetriko. Dahil lagi natin itong nakikita, parang madali ang paggaya ng simetriya. Agad nakikilala ng utak ang simetrikong hugis, pero ibang kuwento ang pagbuo nito tuldok kada tuldok: kailangan mong sukatin ang distansya at baligtarin ang direksyon sa isip. Kaya kahit ang may karanasang gumuguhit ay nagkakamali sa unang mga level sa pahilis na linya, kung saan sabay na nagbabago ang direksyon at distansya mula sa axis.",
            },
            {
              t: "table",
              head: ["Sa halimbawa", "Sa kalahating iginuguhit mo"],
              rows: [
                ["Dalawang kahon sa kaliwa ng axis", "Dalawang kahon sa kanan ng axis"],
                ["Linya pataas at pakanan", "Linya pataas at pakaliwa"],
                ["Sulok sa itaas", "Sulok sa parehong taas"],
              ],
              note: "Pareho ang distansya mula sa axis, baligtad ang pahalang na direksyon, hindi nagbabago ang taas.",
            },
          ],
        },
        {
          id: "mga-tip",
          h2: "Simetrikong larawan: paano iguhit nang tumpak ang kabilang kalahati",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sa mata muna", text: "Ang isang sulyap sa halimbawa bago magsimula ay nagliligtas sa pagbura mamaya." },
                { title: "Bilangin ang kahon, huwag tantyahin", text: "Kasinlayo ng orihinal mula sa axis ang bawat sulok ng repleksyon." },
                { title: "Sulok sa sulok", text: "Hanapin ang susunod na sulok sa halimbawa, i-mirror ang posisyon nito at saka humila ng linya." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Hindi ito ang “mirror test” ng laboratoryo",
              text: "Sa klasikong gawain sa laboratoryo, kinokopya mo ang hugis pero sa salamin mo lang nakikita ang kamay mo. Dito, normal mong nakikita ang kamay mo, at ikaw mismo ang gumuguhit ng nakasalaming kalahati. Ibang bagay din ang mirror drawing na dekorasyon sa salamin sa bahay o ang mirror tool sa Procreate.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ano ang sinasanay ng mirror drawing?", a: "Spatial imagination: paghawak ng hugis sa isip at pagbaligtad nito. Masayang pagsasanay para sa kakayahang ito; walang suporta ng pag-aaral ang pangako ng malaking benepisyo sa utak." },
        { q: "Pareho ba ito sa pagguhit gamit ang dalawang kamay nang sabay?", a: "Hindi. Koordinasyon ang pagguhit gamit ang dalawang kamay nang sabay: para riyan, may larong “Sabay na Pagguhit” ang Brainura. Dito, isang kamay ang gumuguhit ng simetrikong kalahati." },
        { q: "Mirror test ba ito?", a: "Hindi. Sa klasikong test, kinokopya mo ang hugis habang pinapanood ang kamay sa salamin. Dito, normal mong nakikita ang kamay mo, at ikaw mismo ang gumuguhit ng nakasalaming kalahati." },
        { q: "Libre ba ang larong ito?", a: "Premium na laro ito na kasama sa Premium subscription." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ekspresyon ng mukha (Hulaan ang Emosyon) ─────────────────────────
  {
    key: "read-the-face",
    slug: "ekspresyon-ng-mukha",
    name: "Hulaan ang Emosyon",
    blurb: "Pangalanan ang emosyon sa mukha – mula malaking ngiti hanggang kislap ng pagkasuklam.",
    page: {
      title: "Ekspresyon ng mukha: laro sa pagkilala sa emosyon",
      description:
        "Larong “Hulaan ang Emosyon”: pagkilala sa emosyon sa ekspresyon ng mukha – mula malaking ngiti hanggang pagmamaliit – at paano pag-iibahin ang magkakahawig.",
      h1: "Ekspresyon ng mukha: pangalanan ang emosyon",
      cluster: "ekspresyon ng mukha · pagkilala sa emosyon · micro expression",
      lead:
        "Simple ang prinsipyo: may lalabas na mukha at papangalanan mo ang emosyong ipinapahayag ng ekspresyon ng mukha. Sa matataas na level, mas pino ang ekspresyon, lumalabas lang nang ilang saglit o mata lang ang nakikita. Ganito mo sinasanay ang pagkilala sa emosyon sa maiikling round, mula sa malinaw na ngiti hanggang sa halos di-mapansing pagkunot ng ilong.",
      howToPlay: [
        { title: "Tingnan", text: "May lalabas na mukha. Pindutin ang emosyong ipinapakita nito." },
        { title: "Sumagot nang mabilis", text: "Mas mabilis ang sagot, mas maraming puntos para sa mukhang iyon." },
        { title: "Matuto sa mali", text: "Nagkamali? Ipapakita ang mukha nang buo ang ekspresyon at iilaw ang tamang pangalan." },
        { title: "Umakyat pa", text: "Mas pinong emosyon, mas magkakahawig na sagot. Mamaya, saglit na lang lumalabas ang mukha, minsan mata lang ang nakikita." },
      ],
      sections: [
        {
          id: "palatandaan",
          h2: "Ekspresyon ng mukha at pagkilala sa emosyon: ano ang titingnan",
          blocks: [
            {
              t: "table",
              caption: "Ano ang titingnan",
              head: ["Emosyon", "Palatandaan"],
              rows: [
                ["**Saya** (tapat)", "Tumataas ang pisngi, lumalabas ang kulubot ng ngiti sa paligid ng mata. Kadalasang nananatili sa labi lang ang magalang na ngiti."],
                ["**Gulat**", "Nakaarko pataas ang kilay, nakadilat ang mata, bumabagsak ang panga."],
                ["**Takot**", "Nakadilat din ang mata, pero hinihila ang kilay papalapit, hinihila patagilid ang labi."],
                ["**Galit**", "Bumababa at nagdidikit ang kilay, mahigpit na nakatikom ang labi."],
                ["**Pandidiri**", "Kumukunot ang ilong, tumataas ang itaas na labi."],
                ["**Pagmamaliit**", "Isang gilid lang: humihigpit at tumataas ang isang dulo ng bibig."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Takot o gulat?",
              text: "Sa dalawa, nakadilat ang mata. Tingnan ang kilay: nakaarko pataas ay gulat, hinihila papalapit – takot.",
            },
            shot("Hulaan ang Emosyon", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "mukha",
          h2: "Mga mukhang iginuhit ng code: paano ginagawa",
          blocks: [
            {
              t: "p",
              text: "Bakit sulit itong sanayin? Sa araw-araw, mabilis nating binabasa ang mukha ng kausap, pero madalas tayong nagkakamali sa magkakahawig na emosyon: napagkakamalang galit ang pagod, o gulat ang takot. Sa laro, agad mong makikita ang tamang sagot pagkatapos ng bawat mali, kaya natututo kang tumingin sa tamang bahagi ng mukha: kilay, mata, gilid ng bibig. Hindi nito pinapalitan ang totoong usapan, pero pinatatalas nito ang pansin sa maliliit na detalye.",
            },
            {
              t: "p",
              text: "Iginuguhit mismo ng app ang mga mukha batay sa galaw ng kalamnan na bumubuo sa bawat ekspresyon, gamit ang **Facial Action Coding System (FACS)** na ginagamit ng mga mananaliksik. Dahil dito, eksaktong naitatakda ng laro ang lakas ng ekspresyon at naipapakita ang iisang emosyon sa mukha ng iba't ibang edad at itsura.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emosyon: anim na klasiko at pagmamaliit" },
                { value: "1", label: "sa mga ito ay nakikita lang sa isang gilid ng mukha" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Paano ang micro expression?",
              text: "Kahawig ng tinatawag na micro expression ang maiikling kislap ng mukha sa matataas na level. Pero pagsasanay ito ng atensyon sa mukha, hindi “lie detector”: hindi mo masasabi nang sigurado mula sa itsura ng mukha kung nagsisinungaling ang isang tao. Sa aralin sa di-berbal na komunikasyon, tinatawag din itong pictics.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Natututunan ba ang pagkilala sa emosyon?", a: "Sa pagsasanay, mas mabilis at tumpak nakikilala ng tao ang ekspresyon ng mukha sa ganitong gawain. Sa totoong usapan, mahalaga rin ang konteksto, boses at body language: ituring ang laro na pagsasanay ng atensyon, hindi test ng empatiya." },
        { q: "Anong mga emosyon ang nasa laro?", a: "Saya, lungkot, galit, takot, gulat, pandidiri at pagmamaliit, sa iba't ibang lakas." },
        { q: "Test ba ito ng emotional intelligence?", a: "Hindi. Questionnaire tungkol sa ugali at relasyon ang test ng emotional intelligence. Laro ng pagkilala sa ekspresyon ng mukha ang “Hulaan ang Emosyon”." },
        { q: "Libre ba ang larong ito?", a: "Premium na laro ito na kasama sa Premium subscription. Kasama rin sa Premium ang “Empatiya” – mas mabilis na laro tungkol sa kaaya-aya at hindi kaaya-ayang ekspresyon." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Line tracing (Pagsunod sa Linya) ─────────────────────────
  {
    key: "line-tracing",
    slug: "line-tracing",
    name: "Pagsunod sa Linya",
    blurb: "Sundan ang isang linya gamit ang mata sa gusot na mga linya at hanapin kung saan ito nagtatapos.",
    page: {
      title: "Line tracing para sa matatanda: ehersisyo sa focus",
      description:
        "Sundan ang isang linya sa gusot na mga linya gamit lang ang mata at hanapin kung saan ito nagtatapos. Ehersisyo sa focus at visual perception para sa matatanda.",
      h1: "Line tracing: sundan gamit lang ang mata",
      cluster: "line tracing · ehersisyo sa focus · visual tracing",
      lead:
        "Mga numero sa kaliwa, mga letra sa kanan, at sa gitna ay gusot na mga linyang nagsasalubong. Lahat gamit lang ang mata: sinusundan mo ang isang linya at pinipindot ang letra sa dulo nito. Hindi ito line tracing worksheet para sa kindergarten, kundi ehersisyo sa focus para sa matatanda: sampu-sampung tagpuan at timer.",
      howToPlay: [
        { title: "Hanapin ang simula", text: "May lalabas na numero sa ilalim ng gusot. Hanapin ang linya nito sa kaliwa." },
        { title: "Sundan ng mata", text: "Sundan ang linya sa lahat ng tagpuan, walang daliri." },
        { title: "Pindutin ang dulo", text: "Pindutin ang letra kung saan nagtatapos ang linya." },
        { title: "Umakyat pa", text: "Sa matataas na level, mas maraming linya, tagpuan at loop." },
      ],
      sections: [
        {
          id: "pinagmulan",
          h2: "Line tracing: saan nagmula ang ideya",
          blocks: [
            {
              t: "p",
              text: "Nakabatay ang laro sa **Groffman Visual Tracing Test** – gawain mula sa pag-aaral ng paningin at atensyon: sinusundan mo ng tingin ang linya sa gusot, nang walang tulong ng daliri. Dapat manatili ang mata sa iisang daan habang hinihila ito palayo ng sampu-sampung iba.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Subukan sa papel",
              text: "Gamit ang lapis, gumuhit ng limang mahahabang paikot-ikot na linyang madalas magsalubong, sumulat ng numero sa kaliwa at letra sa kanan, at ipasabi sa isang tao gamit lang ang mata kung saan nagtatapos ang linya 3. Tapos magpalit kayo. Mabilis luminaw na pinakamahirap ang matatalim na tagpuan: doon din pinakamaraming mali sa laro.",
            },
            {
              t: "p",
              text: "Sa matataas na level, may mga loop kung saan bumabalik ang linya halos sa pinagsimulan nito, at mahahabang bahaging magkatabing tumatakbo. Doon nakakatulong na tandaan ang huling direksyon ng linya at ituloy ang parehong direksyon sa bawat tagpuan. Sa laro, hindi kailanman biglang lumiliko ang linya nang walang dahilan.",
            },
            shot("Pagsunod sa Linya", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "mga-tip",
          h2: "Ehersisyo sa focus: paano hindi mawala ang linya",
          blocks: [
            {
              t: "ul",
              items: [
                "**Bagalan sa tagpuan.** Karamihan ng mali ay nangyayari kung saan nagkikita ang dalawang linya sa matalim na anggulo. Bago tumuloy, suriin kung saan papunta ang linya mo.",
                "**Walang kamay.** Mas madali gamit ang daliri, at iyan mismo ang dahilan kung bakit para sa mata ang larong ito.",
                "**Nawala ang daan? Magsimula ulit.** Bumalik sa simula sa halip na manghula sa gitna ng gusot.",
              ],
            },
            {
              t: "p",
              text: "Kusang darating ang bilis. Mabagal ang mga unang round dahil natututo ang mata na makilala ang tamang direksyon sa bawat tagpuan, pero pagkalipas ng ilang araw ay mas kumpiyansang dumudulas ang tingin. Para patas ang paghahambing, maglaro sa parehong oras at device: mas mahirap ang maliit na screen ng cellphone kaysa tablet dahil mas siksik ang mga tagpuan. Sa dulo ng round, tingnan ang bilang ng mali, hindi lang ang oras: mas mahalaga ang katumpakan kaysa bilis. Kung maghahanap ka ng “line tracing”, karamihan ng resulta ay worksheet ng pagsulat para sa bata o line tracing robot sa Arduino; ibang bagay ang mga iyon.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Isa pang ehersisyo para lang sa mata",
              text: "Schulte table: hanapin ang mga numero 1–25 nang sunod-sunod gamit ang peripheral vision.",
              button: "Subukan online",
            },
          ],
        },
      ],
      faq: [
        { q: "Ano ang sinasanay ng ehersisyong ito sa focus?", a: "Ang pagsunod sa daan sa gitna ng mga nakakaabalang elemento ay nangangailangan ng galaw ng mata at selective attention. Gaya ng anumang brain game, kadalasang nananatili sa laro mismo ang pag-unlad." },
        { q: "Bakit hindi sundan gamit ang daliri?", a: "Mas madali nang husto gamit ang daliri: hinahawakan nito ang puwesto kapag lumilipad ang mata. Ang ideya ay ang tingin lang ang nagbabantay sa daan." },
        { q: "Line tracing worksheet ba ito para sa bata?", a: "Ibang bagay ang sinasanay ng mga worksheet sa preschool. Para sa matatanda ang larong ito: sampu-sampung linyang nagsasalubong, mga loop at timer." },
        { q: "Libre ba ang larong ito?", a: "Oo, isa ito sa mga libreng laro sa Brainura app, walang ads." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Math puzzle with pictures (Mathmoji) ─────────────────────────
  {
    key: "mathmoji",
    slug: "math-puzzle-with-pictures",
    name: "Mathmoji",
    blurb: "Mga equation na may larawan: hanapin ang halaga ng bawat simbolo at lutasin ang huling linya.",
    page: {
      title: "Math puzzle with pictures at emoji puzzle",
      description:
        "Math puzzle with pictures para sa matatanda: hanapin ang numero sa likod ng bawat simbolo at lutasin ang huling equation. Mga halimbawa na may solusyon.",
      h1: "Math puzzle with pictures: ang larong “Mathmoji”",
      cluster: "math puzzle with pictures · emoji math puzzle · math puzzle",
      lead:
        "Ganito ang itsura: ilang equation kung saan simbolo ang pumapalit sa numero. Hanapin ang halaga ng bawat larawan at lutasin ang huling linya. Kumakalat sa social media ang ganitong math puzzle with pictures; sa Brainura app, “Mathmoji” ang pangalan ng laro.",
      howToPlay: [
        { title: "Tingnan", text: "Isang tiyak na numero ang ibig sabihin ng bawat simbolo." },
        { title: "Lutasin nang hakbang-hakbang", text: "Magsimula sa equation na may iisang hindi alam, tapos ipalit." },
        { title: "Sumagot", text: "Lutasin ang huling linya at piliin ang tamang sagot." },
      ],
      sections: [
        {
          id: "halimbawa",
          h2: "Math puzzle with pictures: halimbawa na may solusyon",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Iisang uri lang ng simbolo rito, kaya **10** ang halaga ng mansanas." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dalawang saging = 18, kaya **4** ang halaga ng saging." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Sa mas mataas na level, mas tuso ang mga equation, pero pareho ang prinsipyo: hinahanap mo ang linyang may iisang hindi alam, isinusulat ang halaga nito at tumutuloy. Nakakatulong ding bagalan sa huling linya, dahil doon nagkakamali ang karamihan: nalalaktawan ng tingin ang tanda o bilang ng larawan, at napili na ng kamay ang inaasahang sagot. Ang dalawang segundong pagsuri ay nagliligtas sa buong round.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "paraan",
          h2: "Emoji puzzle: paraan sa apat na hakbang",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hanapin ang pinakamadaling linya", text: "Linyang iisang uri ng simbolo, o dalawang uri na alam mo na ang isa." },
                { title: "Isulat ang halaga", text: "Sa isip o sa papel: 🍎 = 10. Huwag umasa sa kutob." },
                { title: "Ipalit", text: "Ilagay ang nahanap na halaga sa ibang linya: kulang na ng isang hindi alam ang bawat isa." },
                { title: "Basahin ulit ang huling linya", text: "Bago pumili ng sagot, suriin ang tanda, bilang ng simbolo at kung ano talaga ang tinatanong." },
              ],
            },
            {
              t: "p",
              text: "Parehong proseso ito ng system of equations sa eskwela, prutas at hayop lang ang pumalit sa x at y. Mas kaunti nang husto ang mali ng gumagalaw nang hakbang-hakbang kaysa sa nanghuhula sa tingin.",
            },
          ],
        },
        {
          id: "bitag",
          h2: "Paano iwasan ang bitag",
          blocks: [
            {
              t: "p",
              text: "Hindi random ang maling sagot: galing ito sa karaniwang mali. Dapat suriin ang sagot na sobrang dali:",
            },
            {
              t: "ul",
              items: [
                "**nagpalit na tanda**: nabasang − ang +;",
                "**nakalimutang ulit**: isang beses binilang ang simbolo, hindi dalawa;",
                "sagot na **sobra o kulang ng isa**;",
                "**nagpalit na halaga ng dalawang simbolo**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Sa ilang puzzle, baligtad ang tanong: hinahanap mo ang halaga ng simbolo o ang nawawalang tanda sa equation. Basahin muna kung ano ang tinatanong, saka magkuwenta.",
            },
          ],
        },
        {
          id: "kumakalat",
          h2: "Math puzzle para sa matatanda: bakit ito kumakalat",
          blocks: [
            {
              t: "p",
              text: "Mukhang biro ang equation na may emoji, pero tunay na algebra ito: variable ang bawat simbolo at ang solusyon ay ang parehong pagpapalit gaya sa eskwela. Simpleng larawan at tusong huling linya: kaya ito ishine-share at pinagtatalunan ang sagot.",
            },
            {
              t: "p",
              text: "Kung gusto mong gumawa ng sarili, magsimula sa dulo: pumili ng halaga para sa dalawa o tatlong simbolo, tapos bumuo ng mga linyang tig-iisang bagong hindi alam lang ang idinadagdag. Pinakasimple ang unang linya, pinagsasama ng huling linya ang lahat. Subukan sa kaibigan: kung kaya nilang lutasin nang hindi nanghuhula pero nagkamali pa rin nang isang beses, balanse ang puzzle mo. Pumili ng larawang madaling bilangin, dahil madaling mabasang dalawa ang tatlong saging na magkakapatong. At laging tiyakin na iisa lang ang sagot: sinisira ng dalawang tamang solusyon ang saya at nagsisimula ng away sa comments. Sa huli, isulat ang sagot sa ilalim ng larawan sa maliit na letra o itago ito sa unang comment, para may pagkakataon ang mambabasa na subukan muna bago makita ang solusyon. Ang magandang puzzle ay nagpapahinto sa tao sandali, nagpapakuwenta nang dalawang beses at nagpapangiti kapag nahanap ang diskarte.",
            },
            {
              t: "p",
              text: "Para mas mabilis lumutas, isulat sa gilid ang bawat nahanap na halaga, gaya sa notebook sa algebra. Basahin nang dalawang beses ang huling linya bago sumagot: doon kadalasang nagtatago ang bitag, halimbawa orasang ibang oras ang ipinapakita, sapatos na pares na ngayon o prutas na hinati sa gitna. Tandaan din ang pagkakasunod ng operasyon: nauuna ang multiplication at division bago ang addition at subtraction. Maraming nagkakamali dahil kaliwa pakanan silang nagkukuwenta gaya sa lumang calculator.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kailangan ko bang magaling magkuwenta?", a: "Hindi. Simple ang mga operasyon, nasa maingat na pagbasa at lohikang hakbang-hakbang ang hirap." },
        { q: "Puzzle ba ito para sa bata?", a: "Kayang lutasin ng kahit sino ang unang mga level, pero mamaya ay may mas tusong gawain para sa matatanda: bitag sa sagot at baligtad na tanong." },
        { q: "Libre ba ang “Mathmoji”?", a: "Premium na laro ito na kasama sa Premium subscription." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Snake game (Ahas ng Numero) ─────────────────────────
  {
    key: "math-snake",
    slug: "snake-game",
    name: "Ahas ng Numero",
    blurb: "Gabayan ang ahas sa tamang sagot: tapos ang laro sa maling numero.",
    page: {
      title: "Snake game na may math: “Ahas ng Numero”",
      description:
        "Snake game na may math: gabayan ang ahas sa tamang sagot, tinatapos ng maling numero ang laro. Patakaran at mga tip.",
      h1: "Snake game na may math: “Ahas ng Numero”",
      cluster: "snake game · math game online · math snake",
      lead:
        "Klasikong ahas na may isang pagbabago: may equation sa board at dapat kainin ng ahas ang tamang sagot. Nakagat ang maling numero – tapos.",
      howToPlay: [
        { title: "Kuwentahin", text: "Lutasin ang equation sa bubble." },
        { title: "Gabayan", text: "Gamit ang mga arrow, gabayan ang ahas sa tamang sagot." },
        { title: "Walang mali", text: "Agad tinatapos ng maling numero ang laro." },
        { title: "Lumalaki", text: "Bawat tamang sagot ay nagdadala ng bagong equation at mas mahabang ahas. Sa gilid, lumalabas ka sa kabila, pero hindi mo puwedeng kagatin ang sarili mong buntot." },
      ],
      sections: [
        {
          id: "dalawang-gawain",
          h2: "Ahas ng Numero: dalawang gawain nang sabay",
          blocks: [
            {
              t: "p",
              text: "Pinipilit ka ng larong ito na magkuwenta at magplano ng daan nang sabay. Hindi ka puwedeng huminto para mag-isip: laging gumagalaw ang ahas, kaya dapat dumating ang sagot habang nagmamaneho. Mamaya, mas mahirap ang equation, at mas mabilis at mas mahaba ang ahas.",
            },
            {
              t: "p",
              text: "Kaya mas madalas pumalpak dito ang daan kaysa equation: habang hinahanap ang sagot, kailangan mong alam kung nasaan ang ulo at buntot at aling daan papunta sa tamang numero ang bakante pa. Nag-aagawan sa parehong atensyon ang pagkuwenta sa isip at pagpaplano. Kadalasang pagpili lang ng sagot ang hinihingi ng math game online, pero dito, hindi sapat ang alam ang sagot: kailangan mo ring makarating doon.",
            },
            {
              t: "p",
              text: "Unti-unting bumibilis ang laro. Sa mga unang level, may oras pang kuwentahin muna ang sagot bago lumiko, at halos walang laman ang board. Mamaya, mas maraming kapani-paniwalang numero ang lumalabas, halimbawa sagot na sobra ng isa o resulta ng maling operasyon, kaya hindi na nakakatulong ang magaspang na tantya. Lalong sumasakop ng espasyo ang mahabang ahas at dapat planuhin ang bawat liko nang ilang kahon nang maaga.",
            },
            {
              t: "compare",
              good: { title: "Puwedeng itama", items: ["Pangit na liko", "Mahabang ikot", "Pagdaan sa gilid"] },
              bad: { title: "Tapos ang laro", items: ["Pagkain ng maling numero", "Pagkagat sa sariling buntot"] },
            },
            shot("Ahas ng Numero", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "mga-tip",
          h2: "Snake game: mga tip",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kuwenta muna, saka gabay", text: "Naitatama ang pangit na liko, ang maling numero ay hindi." },
                { title: "Gamitin ang gilid", text: "Ang paglabas sa isang gilid at pagpasok sa kabila ay kadalasang pinakamaikling daan." },
                { title: "Bantayan ang buntot", text: "Habang lumalaki ang ahas, lumiko para may espasyo sa susunod na equation." },
              ],
            },
            {
              t: "p",
              text: "Magandang ugali ang silipin ang buong board pagkalabas ng bagong equation: nasaan ang tamang numero, nasaan ang bitag at ano ang pinakamaikling daan na hindi dumadaan sa maling numero. Bihirang maipit ang nagpaplano ng unang liko bago pa gumalaw papunta roon ang ahas. Kung naghahanap ka ng snake game at nakita mo ang klasikong Snake ng Nokia o ang snake game ng Google, tandaan: dito, kailangang magkuwenta ng ahas.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium na laro",
              text: "Kasama ang mga Premium na laro sa Premium subscription. Magandang simula ang “Mabilisang Math”, ang libreng pagsasanay sa mental math.",
            },
          ],
        },
      ],
      faq: [
        { q: "Anong pagkuwenta ang nasa laro?", a: "Mabilis na mental math na humihirap habang tumatagal ang laro." },
        { q: "Ano ang pagkakaiba nito sa karaniwang ahas?", a: "Pareho ang kontrol, pero iisa lang ang tunay na “pagkain”: ang tamang sagot sa equation. Tinatapos ng bawat ibang numero ang laro, kaya kuwenta muna, saka gabay." },
        { q: "Libre ba ang “Ahas ng Numero”?", a: "Premium na laro ito na kasama sa Premium subscription. Libreng alternatibo ang “Mabilisang Math”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mirror writing (Pagbasa sa Salamin) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "mirror-writing",
    name: "Pagbasa sa Salamin",
    blurb: "Basahin ang teksto sa repleksyon ng salamin at sagutin ang tanong.",
    page: {
      title: "Mirror writing: paano basahin ang baligtad na teksto",
      description:
        "Maikling tekstong binaligtad gaya sa salamin, tapos isang tanong. Bakit ito mahirap, paano magbasa nang mas mabilis at si Leonardo da Vinci.",
      h1: "Mirror writing: tekstong binabasa mo na parang nasa salamin",
      cluster: "mirror writing · baligtad na pagbasa · pagbasa sa salamin",
      lead:
        "Binaligtad ang maikling teksto gaya ng nakikita mo sa salamin. Basahin ang mirror writing na ito bago maubos ang oras at sagutin ang tanong. May kapatid ang laro – “Baligtad na Pagbasa”, kung saan nakataob ang teksto.",
      howToPlay: [
        { title: "Basahin", text: "Basahin nang maingat ang baligtad na teksto. Nakadepende sa level ang oras." },
        { title: "Sumagot", text: "Sagutin ang tanong tungkol sa nabasa." },
        { title: "Umakyat pa", text: "Sa matataas na level, lumalabo ang ilang salita, mas dikit ang mga letra at nakatagilid ang teksto." },
      ],
      sections: [
        {
          id: "bakit-mahirap",
          h2: "Bakit mahirap basahin ang mirror writing",
          blocks: [
            { t: "p", text: "Sa isang sulyap, buong salita ang nakikilala ng sanay na mambabasa. Kapag binaligtad ang teksto sa salamin, nawawala ang shortcut na iyon:" },
            {
              t: "ul",
              items: [
                "nagpapalitan ang mga letrang gaya ng **b** at **d**, **p** at **q**;",
                "nawawala ang pamilyar na hugis ng salita;",
                "kailangang gumalaw ang mata mula kanan pakaliwa.",
              ],
            },
            {
              t: "p",
              text: "Kaya mabagal sa simula ang pagbasa ng mirror writing, gaya ng baligtad na pagbasa: halos letra kada letra kang nagbabasa at bumibilis habang nasasanay sa baligtad na hugis. Dahil dumarating ang tanong pagkatapos ng teksto, hindi sapat ang pag-decode lang: kailangang tandaan ang nilalaman habang nakatuon ang atensyon sa letra.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Subukan nang walang app",
              text: "Isulat ang pangalan mo sa papel, idikit ang may-sulat na bahagi sa bintana o salamin at basahin nang malakas ang nakikita sa salamin. Tapos ulitin sa mas mahabang pangungusap. Kadalasang mahirap ang unang salita, pero pagkalipas ng ilang segundo ay nagsisimulang mahuli ng mata ang baligtad na letra: iyan mismo ang sinasanay ng laro, sa bahay lang.",
            },
            shot("Pagbasa sa Salamin", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Mula kay Leonardo da Vinci hanggang sa larong ito",
          blocks: [
            {
              t: "p",
              text: "Pinakakilalang dalubhasa sa ganitong pagsulat si Leonardo da Vinci: pinuno niya ang mga notebook niya ng baligtad na sulat mula kanan pakaliwa.",
            },
            {
              t: "table",
              head: ["Laro", "Paano binabaligtad ang teksto", "Access"],
              rows: [
                ["**Baligtad na Pagbasa**", "Nakataob", "Libre"],
                ["**Ang larong ito**", "Repleksyon sa salamin mula kaliwa pakanan", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Sa mga batang nag-aaral sumulat, karaniwan ang pagbaligtad ng letra at pagsulat na parang nasa salamin, at kadalasang kusang nawawala ito. Kung nag-aalala ka, kumonsulta sa espesyalista (guro, speech therapist o pediatrician): walang sinasabi ang larong ito tungkol diyan.",
            },
          ],
        },
        {
          id: "mga-tip",
          h2: "Baligtad na pagbasa: paano bumilis",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Magsimula sa kanan", text: "Hanapin ang simula ng linya at magbasa nang pa-blok, dalawa o tatlong salita nang sabay." },
                { title: "Sumandal sa kahulugan", text: "Kapag malinaw na ang paksa, marami kang salitang mahuhulaan mula sa unang letra." },
                { title: "Huwag bumalik", text: "Ituloy ang pagbasa: tungkol sa nilalaman ang tanong, hindi sa bawat salita." },
              ],
            },
            {
              t: "cta",
              href: "/mga-artikulo/speed-reading",
              title: "Paano naman ang karaniwang pagbasa?",
              text: "Ano ang sinasabi ng siyensya tungkol sa speed reading at paano talaga magbasa nang mas mabilis nang hindi nawawala ang nilalaman.",
              button: "Basahin ang artikulo",
            },
          ],
        },
      ],
      faq: [
        { q: "Ano ang mirror writing?", a: "Sulat kung saan baligtad ang mga letra at linya, kaya sa salamin lang ito nababasa nang normal. Ganito isinulat ni Leonardo da Vinci ang mga tala niya." },
        { q: "Sulit bang sanayin ang pagbasa sa salamin?", a: "Masayang paraan ito para gawing mahirap ulit ang awtomatikong kakayahan, at sa pagsasanay ay mas bumibilis ka. Walang ebidensya na pinagagaling nito ang pagbasa o pag-iisip sa pangkalahatan: ituring itong hamon." },
        { q: "Pareho ba ang baligtad na pagbasa?", a: "Halos. Kadalasang ibig sabihin ng baligtad na pagbasa ang pagbasa ng salita mula sa dulo o tekstong nakataob; dito, binaligtad ang buong teksto gaya sa salamin, kaya baligtad din ang mga letra mismo." },
        { q: "Libre ba ang mga laro sa pagbasa?", a: "Libre ang “Baligtad na Pagbasa”, nasa Premium naman ang larong ito." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-test",
    name: "Bourdon Test",
    blurb: "Bourdon cancellation test bilang laro: hanapin at bilangin ang lahat ng target sa grid.",
    page: {
      title: "Bourdon test online: attention test bilang laro",
      description:
        "Bourdon test bilang laro sa atensyon: bilangin ang letra, numero, tuldok ng dice o konstelasyon. Pinagmulan ng test at paano iwasan ang mali.",
      h1: "Bourdon test: klasikong attention test bilang laro",
      cluster: "bourdon test · attention test · concentration test",
      lead:
        "Klasikong gawain sa atensyon bilang laro: sa Brainura app, grid itong puno ng simbolo at may isang target. Suriin nang maingat ang grid, bilangin ang bawat paglitaw ng target at piliin ang tamang numero bago maubos ang oras.",
      howToPlay: [
        { title: "Tingnan ang target", text: "Sa itaas ng grid ay may letra, numero, mukha ng dice o konstelasyon." },
        { title: "Hanapin at bilangin", text: "Bilangin ang bawat paglitaw ng target sa grid." },
        { title: "Piliin ang numero", text: "Piliin ang tamang kabuuan sa mga sagot." },
        { title: "Tumatakbo ang oras", text: "Sumagot bago maubos ang oras. Sa matataas na level, mas siksik ang grid at mas magkakahawig ang simbolo." },
      ],
      sections: [
        {
          id: "mode",
          h2: "Apat na mode",
          blocks: [
            {
              t: "table",
              head: ["Mode", "Ano ang binibilang", "Nasaan ang hirap"],
              rows: [
                ["**Letra**", "Target na letra", "Magkakahawig na letra, halimbawa b at d"],
                ["**Numero**", "Target na numero", "Magkakahawig na numero, halimbawa 6 at 9"],
                ["**Dice**", "Isang mukha ng dice", "Pag-iiba ng lima at anim na tuldok sa isang sulyap"],
                ["**Konstelasyon**", "Pattern ng mga bituin", "Pattern, hindi simbolo"],
              ],
            },
            shot("Bourdon Test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "ano-ito",
          h2: "Ano ang Bourdon test",
          blocks: [
            {
              t: "p",
              text: "Galing ang gawaing ito sa Pranses na psychologist na si **Benjamin Bourdon**, na naglarawan ng eksperimento sa pagkansela ng letra noong huling bahagi ng ika-19 na siglo. Ginagamit pa rin hanggang ngayon sa psychology ang bersyon nito, ang **cancellation test**, para makita kung gaano katatag ang tuloy-tuloy at selective attention: gaano kapantay sinusuri ng tao ang materyal nang hindi nalalaktawan ang target at hindi nabibilang nang dalawang beses.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Laro, hindi pagsusuri",
              text: "Sa kamay ng psychologist, kasangkapan ito sa pagsukat na may mahigpit na proseso at norm. Dito, laro ito ng pagsasanay para sa matatanda: walang dina-diagnose ang resulta, espesyalista lang ang makakasuri ng problema sa atensyon.",
            },
          ],
        },
        {
          id: "pamilya",
          h2: "Attention test at mga kamag-anak nito: mula letra hanggang d2",
          blocks: [
            {
              t: "p",
              text: "Pagkatapos ni Bourdon, maraming kahawig na gawain ang lumabas. Iisa ang istruktura ng lahat: maraming materyal na susuriin, kaunting target sa gitna ng magkakahawig na simbolo, at tumatakbong oras.",
            },
            {
              t: "table",
              head: ["Gawain", "Ano ang hinahanap"],
              rows: [
                ["**Pagkansela ng letra**", "Isa o dalawang letra sa hanay ng nakalimbag na letra"],
                ["**d2 test**", "Letrang d na may dalawang guhit sa gitna ng d at p na iba ang bilang ng guhit"],
                ["**Ang larong ito**", "Letra, numero, mukha ng dice o konstelasyon na binibilang mo, hindi kinakansela"],
              ],
              note: "Sa psychology, ibinibigay ang mga gawaing ito ayon sa mahigpit na patakaran; sa laro, para lang sa pagsasanay.",
            },
          ],
        },
        {
          id: "walang-mali",
          h2: "Concentration: paano nang walang mali",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sundan ang tiyak na daan", text: "Hilera kada hilera, gaya ng pagbasa. Ang paglukso-lukso sa grid ang pangunahing dahilan ng nalaktawan at nabilang nang dalawang beses." },
                { title: "Bilangin agad", text: "Hawakan sa isip ang kabuuan habang sumusuri, huwag subukang makita ito sa isang sulyap." },
                { title: "Suriin ang magkakahawig na simbolo", text: "Mas mura ang mabilis na pangalawang tingin kaysa maling sagot." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Isa pang klasikong ehersisyo sa atensyon",
              text: "Stroop test: piliin ang kulay, hindi ang salita, at sukatin ang Stroop effect mo.",
              button: "Subukan online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ano ang sinusukat ng cancellation test?", a: "Tuloy-tuloy at selective attention: ang kakayahang mahanap nang matagal at tumpak ang target sa gitna ng nakakaabalang simbolo. Para sa pagsasanay ang larong ito, hindi para sa pagsukat." },
        { q: "Ito ba ang Bourdon test na ginagawa ng psychologist?", a: "Hindi. Gumagamit ang psychologist ng standard na bersyon na may eksaktong proseso at norm. Kinukuha lang ng larong ito ang ideya at para ito sa pagsasanay ng matatanda." },
        { q: "Libre ba ang larong ito?", a: "Premium na laro ito na kasama sa Premium subscription." },
      ],
      updated: U,
    },
  },
];
