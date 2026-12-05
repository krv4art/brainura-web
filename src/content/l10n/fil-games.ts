// Mga page ng laro sa Filipino (05.12.2026, parehong set gaya ng EN). Core — docs/growth/seo/pages/games/<key>.fil.md.
// Mekanika gaya ng Ingles na page (sinuri sa code ng app). Mga pangalan ng laro gaya ng sa app
// (lib/models/brain_training/exercise_names/fil.dart). «Ikaw/mo», panipi “…”. Ingles ang pangunahing keyword
// kung Ingles ang hinahanap sa Pilipinas («memory game», «2048 game», «mental math»).

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-05";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Kadalasang pangunahing keyword ang pangalan ng laro: hindi inuulit sa alt at caption, sobra na ito sa maikling page.
  alt: "Screenshot ng laro sa Brainura app",
  caption: "Ganito ang itsura ng laro sa Brainura app.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять филиппинский интерфейс (capture_web.py --lang fil).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium na laro",
  text: "Kasama ang mga Premium na laro sa Premium subscription.",
};

/** Mga address ng test sa Filipino. */
export const T = {
  memory: "/mga-test/memory-test",
  reaction: "/mga-test/reaction-time-test",
  schulte: "/mga-test/schulte-table",
  stroop: "/mga-test/stroop-test",
};

export const FIL_GAMES: LocalizedGame[] = [
  // ───────────────────────── Memory game (Hanapin ang Pares) ─────────────────────────
  {
    key: "card-match",
    slug: "memory-game",
    name: "Hanapin ang Pares",
    blurb: "Baligtarin ang mga card at hanapin ang lahat ng magkaparehong pares.",
    page: {
      title: "Memory game online para sa matatanda",
      description:
        "Memory game para sa matatanda: tandaan ang mga card, buksan ang dalawa nang sabay at hanapin ang lahat ng pares. Board mula 4×4 hanggang 8×8 at mga tip.",
      h1: "Memory game online para sa matatanda",
      cluster: "memory game · matching game · hanapin ang pares",
      lead:
        "Ang kilalang laro ng paghahanap ng pares, pero para sa matatanda: ilang segundo mong nakikita ang bukas na mga card, tapos binubuksan mo ang mga ito nang dalawa-dalawa at hinahanap ang lahat ng pares nang may pinakakaunting mali. Sa page na ito, agad nagsisimula ang laro.",
      howToPlay: [
        { title: "Tandaan", text: "Sa simula ng round, sandaling bukas ang lahat ng card. Tandaan hangga't kaya mo." },
        { title: "Buksan ang dalawa", text: "Sasara ulit ang mga card. Sa pagpindot, dalawa ang binubuksan mo." },
        { title: "Pares o palatandaan", text: "Kung magkapareho, mananatiling bukas. Kung hindi, sasara ulit, pero alam mo na ang dalawa pang lokasyon." },
        { title: "Linisin ang board", text: "Hanapin ang lahat ng pares nang may pinakakaunting mali: mas kaunting maling galaw, mas magandang resulta." },
      ],
      sections: [
        {
          id: "level",
          h2: "Paano tumataas ang level ng memory game",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pares: mula board na 4×4 hanggang 8×8" },
                { value: "3 s → 1 s", label: "para tandaan bago sumara ang mga card" },
                { value: "Libre", label: "sa app, walang ads" },
              ],
            },
            {
              t: "table",
              head: ["Board", "Pares", "Ano ang kailangan"],
              rows: [
                ["**4×4**, level 1", "8", "Madaling tandaan ang mga card."],
                ["Katamtamang board", "unti-unting dumarami", "Tandaan nang sigurado ang ilang card, hindi ang lahat nang malabo."],
                ["**8×8**, mataas na level", "32", "Paraan: tumingin nang hilera-hilera at itago sa isip ang bawat nakitang card."],
              ],
            },
            {
              t: "p",
              text: "Sinusundan ng level ang resulta mo: kapag kaya mo, tataas ito; sa mahinang araw, bababa nang kaunti. Sa malalaking board, huwag magbukas ng random na card kung may alam ka nang siguradong pares.",
            },
            shot("Hanapin ang Pares", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "mga-tip",
          h2: "Matching game: paano matandaan ang mas maraming card",
          blocks: [
            {
              t: "ul",
              items: [
                "**Kaunti pero sigurado.** Habang bukas ang mga card, tandaan ang isang hilera o isang sulok. Ang sumusubok hulihin ang buong board ay kadalasang walang natatandaan nang sigurado.",
                "**Pangalanan ang nakikita.** Ang “pusa, kaliwa sa itaas” na sinabi sa isip ay mas tumatagal sa memorya kaysa larawan lang.",
                "**Gilid muna.** Mas madaling tandaan ang mga sulok at gilid kaysa mga kahon sa gitna ng malaking board.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Diskarteng “libreng pares”",
              text: "Wala kang alam na pares? Buksan muna ang **bagong card** na hindi pa nabubuksan. Kapag tugma ito sa card na natatandaan mo, sa iyo na ang pares.",
            },
          ],
        },
        {
          id: "ano-ang-sinasanay",
          h2: "Ano ang sinasanay ng larong ito",
          blocks: [
            {
              t: "p",
              text: "Nakasandal ang laro sa **visual working memory** – ang sandaling paghawak sa itsura ng isang bagay at kung nasaan ito. Bawat maling galaw ay nagdadagdag ng isa pang card at lokasyong dapat tandaan hanggang mahanap mo ang kapares nito.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Pinatatalas ng larong ito ang memorya sa araw-araw.",
                  fact: "Tiyak na gumaganda ang resulta sa laro sa pagsasanay; halos walang ebidensya na lumilipat ito sa memorya sa araw-araw.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Gaano kahaba ang memory span mo?",
              text: "Subukan ang libreng memory test online: mga numero nang sunod-sunod at pabaligtad, o pagkakasunod sa grid.",
              button: "Pumunta sa test",
            },
          ],
        },
      ],
      faq: [
        { q: "Paano laruin ang memory game?", a: "Nakataob ang lahat ng card. Sa bawat turn, dalawa ang binubuksan mo: kung magkapareho, sa iyo ang pares; kung hindi, isara ulit at tandaan kung nasaan ang mga ito. Tapos ang laro kapag nahanap ang lahat ng pares." },
        { q: "Angkop ba ang larong ito sa matatanda at nakatatanda?", a: "Oo: simple at masayang paraan ito para subukan ang panandaliang visual memory, at hinahamon din ng malalaking board ang may karanasan. Asahan ang pag-unlad sa laro; walang suporta ng pag-aaral ang pangako ng mas magandang memorya sa araw-araw." },
        { q: "Ilang card ang nasa laro?", a: "Sa Brainura app, nagsisimula ang laro sa 16 na card (8 pares); sa pinakamataas na level ay 64 (32 pares)." },
        { q: "Libre ba ang larong ito?", a: "Oo. Isa ang “Hanapin ang Pares” sa 13 libreng laro sa Brainura app, walang ads. Sa page na ito, puwede mo rin itong laruin agad online." },
        { q: "Ano ang pinakamagandang estratehiya?", a: "Tandaan nang mabuti ang ilang lokasyon habang bukas ang mga card, magbukas ng bagong card bago manghula, pero kunin agad ang pares na alam mo na. Sa malalaking board, mas malakas ang paraan kaysa suwerte." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 game (Pagsamahin ang Numero) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-game",
    name: "Pagsamahin ang Numero",
    blurb: "I-slide ang mga tile, pagsamahin ang magkaparehong numero at umabot nang pinakamataas.",
    page: {
      title: "2048 game online: patakaran at estratehiya",
      description:
        "2048 game online: paano nagsasama ang mga tile at ang estratehiya sa sulok para manalo. “Pagsamahin ang Numero” nang walang timer at walang ads.",
      h1: "2048 game: patakaran, estratehiya, rekord",
      cluster: "2048 game · 2048 online · 2048 estratehiya",
      lead:
        "Sabay-sabay mong itinutulak ang lahat ng tile, nagsasama ang magkaparehong numero sa kabuuan nila, at ang layunin ay pinakamalaking tile bago mapuno ang board. Simple ang pangunahing estratehiya sa 2048 game: itago ang pinakamalaking tile sa sulok.",
      howToPlay: [
        { title: "I-slide", text: "Gamit ang mga arrow, itinutulak mo ang lahat ng tile sa iisang direksyon." },
        { title: "Pagsamahin", text: "Nagiging isa na doble ang halaga ang dalawang magkaparehong tile kapag nagdikit: 2 + 2 = 4, 4 + 4 = 8 at iba pa." },
        { title: "Bagong tile", text: "Pagkatapos ng bawat galaw, may lalabas na bagong maliit na tile sa bakanteng kahon." },
        { title: "Pataas nang pataas", text: "Tapos ang laro kapag wala nang galaw na nagbabago sa board. Ang resulta ay ang pinakamalaki mong tile." },
      ],
      sections: [
        {
          id: "puntos",
          h2: "2048 game sa Brainura app: puntos at bituin",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "tile para sa ★" },
                { value: "512", label: "tile para sa ★★" },
                { value: "1024", label: "tile para sa ★★★" },
              ],
            },
            {
              t: "p",
              text: "Sa Brainura app, walang level ang larong ito: iisang puzzle ang bawat round at nasa board mismo ang hirap. **Walang timer at walang limitasyon sa galaw**, kaya ang “Pagsamahin ang Numero” ang kalmadong laro ng Brainura. Ginagantimpalaan nito ang nag-iisip nang ilang galaw nang maaga, hindi ang mabilis na reflex.",
            },
            shot("Pagsamahin ang Numero", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "estratehiya",
          h2: "Estratehiya sa 2048: paano manalo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pumili ng sulok", text: "Doon itago ang pinakamalaking tile. Halos bawat magandang round ay itinatayo sa paligid ng sulok, na nakahanay ang malalaking numero sa isang gilid." },
                { title: "Maglaro sa dalawa o tatlong direksyon", text: "Minsan kailangan mong iwan ang sulok: sa sandaling iyon, puwedeng sakupin ng maliit na tile ang puwesto ng malaki." },
                { title: "Panatilihing puno ang gilid", text: "Kung laging puno ang hilera ng malalaking tile, hindi nasisira ng pagtulak patagilid ang ayos." },
                { title: "Pagsamahin nang maaga ang maliliit na tile", text: "Mabilis mapuno ang board ng nakakalat na 2 at 4 at natatapos ang laro." },
              ],
            },
            {
              t: "compare",
              good: { title: "Gawin", items: ["Magtayo ng pababang hilera sa gilid", "Mag-isip ng isang galaw nang maaga bago ang bawat galaw", "Ayusin nang maaga ang maliliit na tile"] },
              bad: { title: "Iwasan", items: ["Pagtulak sa apat na direksyon", "Paghila sa malaking tile palabas ng sulok", "Pagpapabaya sa pagdami ng maliliit na tile"] },
            },
          ],
        },
        {
          id: "halimbawa",
          h2: "Paano nagsasama ang mga tile: halimbawang galaw",
          blocks: [
            {
              t: "table",
              head: ["Galaw", "Hilera sa board", "Ano ang nangyayari"],
              rows: [
                ["Simula", "2 · 2 · 4 · 8", "Apat na tile sa isang hilera"],
                ["Pakaliwa", "4 · 4 · 8 · —", "Naging 4 ang dalawang 2, lumipat ang iba"],
                ["Pakaliwa ulit", "8 · 8 · — · —", "Naging 8 ang dalawang 4"],
                ["Pakaliwa ulit", "16 · — · — · —", "Naging 16 ang dalawang 8"],
              ],
              note: "Sa isang galaw, isang beses lang nakakapagsama ang tile, kaya tatlong galaw ang kadenang ito.",
            },
          ],
        },
        {
          id: "kasaysayan",
          h2: "Saan nagmula ang 2048",
          blocks: [
            {
              t: "p",
              text: "Sumikat nang husto ang mga larong nagsasama ng tile noong 2014 matapos ang isang open-source na web game na ang layunin ay ang tile na 2048, na hango sa mas naunang mobile game. Ilang segundo lang matututunan ang patakaran, pero nakakagulat ang lalim ng pagpaplano.",
            },
          ],
        },
      ],
      faq: [
        { q: "Pareho ba ang “Pagsamahin ang Numero” sa 2048?", a: "Pareho ang patakaran: i-slide, pagsamahin ang magkaparehong numero at huwag hayaang mapuno ang board. Sa Brainura app, may bituin ka rin para sa tile na 256, 512 at 1024, hindi lang 2048." },
        { q: "May timer ba?", a: "Wala. Walang timer at walang limitasyon sa galaw: puwede mong timbangin ang bawat galaw nang mahinahon." },
        { q: "Paano laruin ang 2048 at manalo: ano ang pinakamagandang estratehiya?", a: "Itago ang pinakamalaking tile sa sulok, magtayo ng pababang hilera sa gilid nito at iwasan ang galaw na humihila sa malaking tile palabas ng sulok." },
        { q: "Ano ang sinasanay ng 2048?", a: "Pagpaplano nang ilang galaw nang maaga at pagtingin sa board bilang kabuuan. Gaya ng anumang puzzle, kadalasang nananatili sa laro mismo ang pakinabang: halos walang datos tungkol sa benepisyo sa araw-araw na kakayahan." },
        { q: "Libre ba ang larong ito?", a: "Oo, libre ang “Pagsamahin ang Numero” sa Brainura app at walang ads. Sa page na ito, puwede mo agad laruin ang 2048 online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagram ─────────────────────────
  {
    key: "anagrams",
    slug: "anagram",
    name: "Anagram",
    blurb: "Ayusin ang magkakahalong letra para mabuo ang salita bago maubos ang oras.",
    page: {
      title: "Anagram game online: bumuo ng salita mula sa letra",
      description:
        "Anagram para sa matatanda: ayusin ang magkakahalong letra bago maubos ang oras. Ano ang anagram, mga halimbawa sa Tagalog, mga level at tip.",
      h1: "Anagram: bumuo ng salita mula sa magkakahalong letra",
      cluster: "anagram · jumbled words tagalog · ano ang anagram",
      lead:
        "Ang anagram ay salitang nakatago sa letra ng ibang salita. Simple ang laro: bibigyan ka ng isang dakot na magkakahalong letra at hahanapin mo ang salita sa loob nito bago maubos ang oras. Maikli ang isang round, pero mahirap tumigil.",
      howToPlay: [
        { title: "Tingnan", text: "Pagmasdan ang magkakahalong letra at hanapin ang salitang nabubuo nito." },
        { title: "I-type", text: "Ilagay ang sagot at kumpirmahin." },
        { title: "Tulong", text: "Sa unang 50 level, puwede kang humingi ng hint." },
        { title: "Bilisan", text: "May sariling timer ang bawat salita. Lutasin ang pinakamarami hangga't kaya mo." },
      ],
      sections: [
        {
          id: "level",
          h2: "Paano humihirap ang laro",
          blocks: [
            {
              t: "table",
              head: ["Level", "Mga salita", "Ano ang nagbabago"],
              rows: [
                ["1–10", "Madali, madalas gamitin", "Mga isang minuto bawat salita"],
                ["11–30", "Katamtaman", "Mas kaunting oras"],
                ["31–40", "Mahirap", "Mas kaunti pang oras"],
                ["41–50", "Mahirap", "**Sobrang letra** na hindi bahagi ng salita"],
                ["51+", "Mahirap", "Sobrang letra, **walang hint**, sa tuktok ay mababa sa 20 segundo"],
              ],
            },
            {
              t: "p",
              text: "Mula level 41, hindi lahat ng nakikitang letra ang kailangan; mula level 51, wala nang tulong. Magkasama, ginagawa nitong tunay na pagsubok ng bokabularyo sa ilalim ng oras ang isang relaks na laro ng salita.",
            },
            shot("Anagram", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "mas-mabilis",
          h2: "Jumbled words: paano mas mabilis bumuo ng salita",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hanapin ang panlapi", text: "Maraming salitang Tagalog ang nagsisimula sa mag-, pag-, ka- o ma- at nagtatapos sa -an o -in. Ihiwalay ang panlapi at maikling salitang-ugat ang matitira." },
                { title: "Pagdikitin ang NG", text: "Sa mga tile, dalawang letra ang NG: N at G. Kapag magkasama ang dalawa sa tile, kadalasang magkatabi sila sa salita, lalo na sa dulo: hangin, langit, liwanag." },
                { title: "Isipin ang pantig", text: "Simpleng pantig ang bumubuo sa salitang Tagalog: ka, ta, ma, nga. Subukan munang ayusin ang mga letra sa pantig." },
                { title: "Bigkasin nang malakas", text: "Mas mabilis lumilitaw ang salita kapag binibigkas ang letra sa bagong ayos kaysa tinititigan." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Halimbawang solusyon",
              text: "**WANGILA** → pagdikitin ang NG at ilagay sa dulo: …NAG → matitira ang L, I, W, A → subukan ang LIWA- → **LIWANAG**.",
            },
          ],
        },
        {
          id: "halimbawa",
          h2: "Mga halimbawa ng anagram sa Tagalog",
          blocks: [
            {
              t: "table",
              head: ["Salita", "Anagram"],
              rows: [
                ["**LAWA**", "WALA"],
                ["**ILOG**", "LIGO"],
                ["**BATO**", "BOTA"],
              ],
              note: "Eksaktong isang beses ginagamit ang bawat letra, ang ayos lang ang nagbabago.",
            },
          ],
        },
        {
          id: "bakit",
          h2: "Bakit nakakatuwa sa utak ang laro ng salita",
          blocks: [
            {
              t: "p",
              text: "Ang paglutas ng anagram, ibig sabihin ang paghalo ng letra at pag-aayos ulit sa salita, ay pumipilit sa iyong hanapin ang salita sa memorya sa kakaibang daan: hindi mula kahulugan papunta sa salita, kundi mula sa isang dakot na letra papunta sa salitang nakatago roon. Ang paghahanap na ito ang nagpapasarap sa sandaling “aha”.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Pinabibilis ng regular na paglalaro ang paghahanap ng kombinasyon ng letra at salita. Magandang ugali, hindi therapy: ayon sa pag-aaral ng brain games, kadalasang nananatili sa sinanay na gawain ang pag-unlad.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ano ang anagram?", a: "Salita o pangungusap na nabubuo kapag inayos ulit ang mga letra ng ibang salita, ginagamit ang bawat letra nang isang beses. Anagram ang “lawa” at “wala”, o ang “ilog” at “ligo”." },
        { q: "May limitasyon ba sa oras?", a: "Oo. May sariling timer ang bawat salita: sa madaling level ay mga isang minuto, sa pinakamataas ay mababa sa 20 segundo." },
        { q: "Anagram solver ba ito?", a: "Hindi, laro ito: ikaw mismo ang bumubuo ng salita. Ibang kasangkapan ang solver na gumagawa ng salita mula sa letra." },
        { q: "Paano maglaro ng anagram ngayon din?", a: "Sa page na ito: bersyong 60 segundo kung saan bubuo ka ng pinakamaraming salita hangga't kaya mo." },
        { q: "Libre ba ang anagram?", a: "Oo, isa ang “Anagram” sa mga libreng laro sa Brainura app, walang ads." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "paano-maglaro-ng-sudoku",
    name: "Sudoku",
    blurb: "Klasikong 9×9, diagonal at even-odd na sudoku, walang ads.",
    page: {
      title: "Paano maglaro ng sudoku: patakaran at 3 technique",
      description:
        "Paano maglaro ng sudoku: patakaran, tatlong pinakakapaki-pakinabang na technique at mga level para sa baguhan at may karanasan. Walang ads sa Brainura app.",
      h1: "Paano maglaro ng sudoku: patakaran at tatlong technique",
      cluster: "paano maglaro ng sudoku · ano ang sudoku · sudoku online",
      lead:
        "Simple kung paano maglaro ng sudoku: punan ang bawat hilera, bawat column at bawat 3×3 na kahon ng mga numero 1–9 nang walang inuulit. Gusto mong matapos nang mas mabilis? Magsimula sa kahong iisang numero lang ang kasya, tapos hanapin ang numerong iisa lang ang puwesto sa kahon nito: ganito nalulutas ang karamihan ng puzzle.",
      howToPlay: [
        { title: "Punan ang grid", text: "Sa bawat hilera, column at 3×3 na kahon – mga numero 1–9." },
        { title: "Walang ulit", text: "Hindi puwedeng maulit ang numero sa hilera, column o kahon." },
        { title: "Kung saan ka komportable", text: "Kahon muna tapos numero, o numero muna tapos kahon. Nasa ilalim mismo ng grid ang panel ng mga numero." },
        { title: "Notes at undo", text: "Isulat ang mga kandidato at i-undo ang bawat galaw. Nawawala sa grid ang maling numero." },
      ],
      sections: [
        {
          id: "technique",
          h2: "Paano lutasin ang sudoku: tatlong technique na sulit",
          blocks: [
            {
              t: "table",
              head: ["Technique", "Paano gumagana"],
              rows: [
                ["**Hidden single**", "Sundan ang iisang numero. Kung iisang kahon lang ang kasya ng 7 sa isang 3×3, doon ito, kahit may ibang kandidato ang kahong iyon."],
                ["**Naked single**", "Kung iisang posibleng numero na lang ang natitira sa kahon, isulat ito."],
                ["**Pares**", "Dalawang kahon sa hilera na parehong dalawang numero lang ang kasya: tinatanggal ang mga numerong iyon sa ibang kahon ng hilera."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tip para sa mga bersyon",
              text: "Sa diagonal na sudoku, dalawa pang “grupo” ang dalawang diagonal: suriin din ang mga iyon. Sa even-odd na sudoku, hinahati ng markang “even” o “odd” ang mga kandidato ng kahon bago ka pa magsimula.",
            },
          ],
        },
        {
          id: "baguhan",
          h2: "Paano maglaro ng sudoku kung baguhan ka: gabay at mga level",
          blocks: [
            {
              t: "table",
              head: ["Level", "Puzzle", "Ano ang nagbabago"],
              rows: [
                ["1–10", "Klasiko", "46 na numerong bigay, walang timer: sapat na ang maingat na pagtingin"],
                ["11–30", "Klasiko", "Mas kaunting bigay na numero, may lumalabas na limitasyon sa oras"],
                ["31–50", "**Diagonal na sudoku**", "May mga numero 1–9 din ang dalawang pangunahing diagonal"],
                ["mula 51", "**Even-odd na sudoku**", "May markang even o odd ang bawat bakanteng kahon"],
                ["Pinakamataas", "Halo", "Nagpapalit ang mode, halos hindi lalampas sa dalawampung bigay na numero"],
              ],
            },
            {
              t: "p",
              text: "Sa sudoku para sa baguhan, iisa ang patakaran: huwag manghula. Dapat galing sa patakaran ang bawat numerong isinulat, at kapag naipit ka, ipinapakita ng notes ng mga kandidato kung nasaan ang susunod na siguradong galaw. Sinasadyang walang timer ang mga unang level para mahinahong maisanay ang technique. Kapag nakasanayan na ang hidden at naked single, lumipat sa pares: dito na nabubuksan pati ang mas mahirap na puzzle at napupuno ang grid nang walang kahit isang hula.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "ads, ni isa" },
                { value: "1", label: "solusyon bawat puzzle, hinahanap gamit ang lohika" },
                { value: "Libre", label: "isa sa 13 libreng laro" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "bakit",
          h2: "Ano ang sudoku at ano ang naibibigay nito",
          blocks: [
            {
              t: "p",
              text: "Hindi kuwenta ang kailangan sa sudoku, lohika lang: maliit na konklusyon ang bawat isinulat na numero. Kalmado at nakakawiling paraan para mag-focus nang ilang minuto. Gaya ng anumang puzzle, kadalasang nananatili sa sudoku mismo ang pakinabang; hindi pa napapatunayan na lumilipat ito sa ibang kakayahan. Pero kung naghahanap ka ng sudoku app online na walang ads at may notes, iyan mismo ang inaalok ng Brainura. Maganda ring ugali ang isang puzzle sa umaga kasabay ng kape: sapat na maikli para hindi ka mahuli sa trabaho, at sapat na mahaba para gumising ang isip bago ang unang meeting.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ano ang patakaran ng sudoku?", a: "Nahahati ang 9×9 na grid sa siyam na 3×3 na kahon. Sa bawat hilera, column at kahon, dapat lumabas nang eksaktong isang beses ang bawat numero 1–9." },
        { q: "Paano mabilis lutasin ang sudoku?", a: "Punan muna ang lahat ng kahong iisa lang ang kandidato, tapos hanapin ang hidden single numero kada numero. Pinalalaya ka ng notes sa pagtatanda ng mga kandidato, at ng undo sa takot magkamali." },
        { q: "Paano maglaro ng sudoku kung baguhan ka?", a: "Pumili ng madaling puzzle na maraming bigay na numero, gumalaw numero kada numero at huwag manghula. Walang timer ang mga unang level ng Brainura, kaya natututunan mo ang technique nang hindi nagmamadali." },
        { q: "May sudoku app ba na walang ads?", a: "Walang ads ang Brainura. Libre ang sudoku, gaya ng 12 iba pang laro; binubuksan ng Premium ang natitira sa 26 na laro." },
        { q: "Ano ang diagonal na sudoku?", a: "Bersyon kung saan, bukod sa hilera, column at kahon, dapat ding lumabas nang eksaktong isang beses ang bawat numero 1–9 sa dalawang pangunahing diagonal." },
        { q: "Iisa ba ang solusyon ng bawat sudoku?", a: "Oo, eksaktong iisa ang solusyon ng bawat puzzle at nahahanap mo ito gamit ang lohika." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Math crossword (Krosword ng Numero) ─────────────────────────
  {
    key: "math-cross",
    slug: "math-crossword",
    name: "Krosword ng Numero",
    blurb: "Ilagay ang mga numero para tama ang lahat ng equation sa hilera at column.",
    page: {
      title: "Math crossword: patakaran at tip sa paglutas",
      description:
        "Math crossword para sa matatanda: ilagay ang mga numero mula sa bangko para tama ang lahat ng equation. Patakaran, pagkakasunod ng operasyon, tip at mga level.",
      h1: "Math crossword: patakaran at tip",
      cluster: "math crossword · palaisipan sa math · math puzzle",
      lead:
        "Puzzle itong hugis-crossword: equation ang bawat hilera at bawat column, at inilalagay mo ang mga numero mula sa bangko sa bakanteng kahon para tama ang lahat. Eksaktong isang beses ginagamit ang bawat numero sa bangko.",
      howToPlay: [
        { title: "Tingnan ang grid", text: "Equation ang bawat hilera at bawat column." },
        { title: "Maglagay ng numero", text: "Pindutin ang numero sa bangko, tapos ang bakanteng kahon." },
        { title: "Isang beses bawat numero", text: "Pindutin ang nailagay nang numero para bawiin ito. Bumabalik sa bangko ang maling numero." },
        { title: "Kaliwa pakanan", text: "Binabasa ang equation mula kaliwa pakanan at mula itaas pababa, walang prayoridad ang multiplication." },
      ],
      sections: [
        {
          id: "halimbawa",
          h2: "Halimbawa, nilutas nang hakbang-hakbang",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hilera: □ + 4 = 9", text: "Iisang numero lang ang kulang at agad itong makikita: 9 − 4 = **5**." },
                { title: "Column: 5 × □ = 15", text: "May lima na sa tagpuan, ang bakanteng kahon ay **3**." },
                { title: "Suriin ang bangko", text: "Kung iisang 3 lang ang nasa bangko, tapos na ang kahong iyon at puwede kang tumuloy sa ibang numero." },
              ],
            },
            { t: "p", text: "Kilala mo ang ganitong palaisipan sa math mula sa mga magasin. Hindi nalalaro online ang crossword na ito: nasa Brainura app ang laro, at narito ang patakaran at tip sa paglutas." },
          ],
        },
        {
          id: "ano-ang-sinasanay",
          h2: "Math puzzle para sa matatanda: ano ang sinasanay",
          blocks: [
            {
              t: "p",
              text: "Kaunting kuwenta, maraming pag-aayos: dapat kumasya ang bawat numero sa dalawang equation nang sabay, ang hilera at ang column. Palagi kang lumilipat sa pagitan ng pagkuwenta at pagsuri, at kailangan mong tandaan kung aling numero sa bangko ang nagamit na. Hindi tulad ng math crossword para sa mga estudyante, pang-matanda ang lohika rito.",
            },
            {
              t: "compare",
              good: { title: "Ang nakakaengganyo", items: ["Hindi lang pagkuwenta, kundi pagpili ng tamang numero", "Palatandaan ang tagpuan ng mga equation", "Agad nakikita ang mali: bumabalik ang numero"] },
              bad: { title: "Huwag asahan", items: ["Mahabang pagkuwenta sa papel gaya sa eskwela", "Walang naitutulong ang hula: limitado ang bangko", "Madaling panalo sa mataas na level"] },
            },
          ],
        },
        {
          id: "pagkakasunod",
          h2: "Patakarang nakakagulat",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Walang prayoridad ang operasyon",
              text: "Kinukuwenta ang bawat equation ayon mismo sa pagkakasulat: **3 + 4 × 2 = 14**, dahil 3 + 4 = 7 at saka 7 × 2 = 14.",
            },
            shot("Krosword ng Numero", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "level",
          h2: "Mga level: mula addition hanggang division",
          blocks: [
            {
              t: "table",
              head: ["Level", "Operasyon"],
              rows: [
                ["1–4", "Addition"],
                ["5–12", "+ subtraction"],
                ["13–24", "+ multiplication"],
                ["mula 25", "+ division"],
              ],
            },
            { t: "p", text: "Lumalaki ang grid **mula 7 hanggang 14 na equation**: mas maraming bakanteng kahon, mas malalaking numero at mas mahahabang kadena ng operasyon." },
          ],
        },
        {
          id: "paglutas",
          h2: "Paano lutasin ang math crossword",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Magsimula sa iisang bakanteng kahon", text: "Sa equation na iisa lang ang kulang, agad mong makukuwenta ang kahon." },
                { title: "Gamitin ang bangko", text: "Iisa lang ang bawat numero. Kung iisang numero lang sa bangko ang kasya sa kahon, ilagay ito: hindi na ito kakasya sa iba." },
                { title: "Susi ang tagpuan", text: "Dapat kumasya sa hilera at column ang numero sa tagpuan ng dalawang equation." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ano ang math crossword?", a: "Grid kung saan, sa halip na salita, bumubuo ng equation ang mga hilera at column. Inilalagay mo ang mga kulang na numero para tama ang bawat equation." },
        { q: "Paano lutasin ang ganitong palaisipan sa math?", a: "Magsimula sa equation na iisa ang kulang at ikumpara sa bangko: isang beses lang ginagamit ang bawat numero. Tumutulong ang tagpuan ng dalawang equation na alisin ang mga kandidatong hindi kasya." },
        { q: "Bakit 14 ang 3 + 4 × 2 dito?", a: "Mahigpit na kaliwa pakanan kinukuwenta ang bawat equation sa grid, walang prayoridad: 3 + 4 = 7 muna, tapos 7 × 2 = 14." },
        { q: "Libre ba ang “Krosword ng Numero”?", a: "Premium na laro ito na kasama sa Premium subscription." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Word association game (Mga Grupo ng Salita) ─────────────────────────
  {
    key: "word-groups",
    slug: "word-association-game",
    name: "Mga Grupo ng Salita",
    blurb: "Ayusin ang mga salita sa board sa mga nakatagong grupo.",
    page: {
      title: "Word association game: hanapin ang nakatagong grupo",
      description:
        "Word association game sa Brainura app: ayusin ang mga salita sa nakatagong grupo at iwasan ang bitag ng dobleng kahulugan. Patakaran at mga tip.",
      h1: "Word association game: hanapin ang nakatagong kategorya",
      cluster: "word association game · laro ng salita · word puzzle",
      lead:
        "Sa word association game na ito, eksaktong iisang nakatagong grupo ang kinabibilangan ng bawat salita sa board, at ang trabaho mo ay hanapin silang lahat. Ang bitag: may mga salitang mukhang kasama sa dalawang grupo nang sabay.",
      howToPlay: [
        { title: "Tingnan ang board", text: "Kabilang sa isang nakatagong grupo ang bawat salita." },
        { title: "Pumili ng grupo", text: "Pindutin ang mga salita ng isang grupo. Nala-lock ang grupo kapag napili mo ang huling salita." },
        { title: "Nagkamali?", text: "Kikislap nang pula at mababawi ang maling pili." },
        { title: "Mas mataas na level", text: "Mamaya ay may lalabas na salitang walang grupo, mas magkakalapit na kategorya at timer." },
      ],
      sections: [
        {
          id: "hirap",
          h2: "Saan nanggagaling ang hirap sa laro ng salita",
          blocks: [
            { t: "p", text: "Hindi dumarami ang hirap dito sa bilang ng salita, kundi sa **mga bitag**:" },
            {
              t: "ul",
              items: [
                "**Salitang dalawa ang kahulugan** na kapani-paniwalang kasya sa dalawang kategorya sa iisang board.",
                "**Magkakalapit na kategorya** na halos nagpapatong ang kahulugan.",
                "**Sobrang salita** na hindi kabilang sa anumang grupo.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Kadalasang bitag ang halatang grupo",
              text: "Hanapin muna ang grupong walang kaduda-dudang salita, iwan sa huli ang nakakatukso.",
            },
            shot("Mga Grupo ng Salita", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "halimbawa",
          h2: "Mga bitag sa halimbawa",
          blocks: [
            {
              t: "table",
              head: ["Salita", "Posibleng grupo"],
              rows: [
                ["**BAKA**", "Hayop sa bukid o salitang “siguro”"],
                ["**PALA**", "Kasangkapan sa paghuhukay o “ah, ganoon pala”"],
                ["**BUKAS**", "Araw pagkatapos ng ngayon o hindi sarado"],
                ["**PITO**", "Numero o silbatong hinihipan"],
              ],
              note: "Halimbawang salita, hindi bahagi ng tunay na board: ipinapakita nito kung paano nagiging bitag ang dobleng kahulugan.",
            },
          ],
        },
        {
          id: "paglutas",
          h2: "Paano lutasin ang board",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hanapin ang salitang iisa ang kahulugan", text: "Tiyak na ibinubunyag ng salitang iisa ang kahulugan ang kategorya nito." },
                { title: "Hanapin ang dobleng kahulugan", text: "Bitag ang salitang kasya sa dalawang tema." },
                { title: "Bilangin", text: "Kung sobra ng isang salita ang mukhang grupo, kabilang sa iba ang isa sa mga ito." },
                { title: "Ang pinakamahirap sa huli", text: "Kapag nasa lugar na ang lahat ng iba, kadalasang kusa na itong nalulutas." },
              ],
            },
          ],
        },
        {
          id: "wika",
          h2: "Sariling word association game para sa bawat wika",
          blocks: [
            {
              t: "p",
              text: "Walang iisang tamang estratehiya ang larong ito, pero nakakatulong ang ayos: tingnan muna ang buong board, tapos ang siguradong grupo, sa huli ang kaduda-dudang salita. Ang nagsisimula sa unang salitang pumukaw ng pansin ay kadalasang naiipit mula sa unang galaw. Nakakatulong din ang pagsabi nang malakas kung ano ang nag-uugnay sa mga salita: “lahat ay hayop” o “lahat ay puwedeng i-lock”. Mas madaling suriin sa ibang salita ang kategoryang may pangalan, at inilalantad nito ang salitang mukhang kasama lang. Kapag naipit, hanapin ang pinakahindi halatang grupo: kadalasan iyon ang pinakamaikling daan sa layunin.",
            },
            {
              t: "p",
              text: "Hindi salin ang mga set ng salita. May sariling salita at kategorya ang bawat wika na hiwalay na binuo, dahil gumagana lang ang magandang bitag sa iisang wika: bihirang makaligtas sa salin ang laro sa salita at dobleng kahulugan. Binuo ang Filipino na set mula sa mga salitang Filipino na maraming kahulugan.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ano ang word association game na ito?", a: "Word puzzle kung saan pinag-uugnay ang mga salita ng kahulugan: kategorya, tema o parehong katangian. Dito, inaayos mo ang mga salita sa board sa tamang grupo." },
        { q: "Bakit kasya ang isang salita sa dalawang grupo?", a: "Sinasadya ito. Ang salitang mukhang kabilang sa dalawang kategorya ang pangunahing pinagmumulan ng hirap. Pero iisang ayos lang ang naglalagay sa bawat salita sa tamang grupo." },
        { q: "Libre ba ang larong ito?", a: "Oo, sa Brainura app libre ito at walang ads." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mental math (Mabilisang Math) ─────────────────────────
  {
    key: "quick-math",
    slug: "mental-math",
    name: "Mabilisang Math",
    blurb: "Mental math laban sa oras: mula simpleng addition hanggang operasyong maraming hakbang.",
    page: {
      title: "Mental math: pagsasanay sa pagkuwenta sa isip",
      description:
        "Mental math para sa matatanda: mga operasyong may oras, mula addition hanggang division. Mga level at tricks para mas mabilis kang magkuwenta sa isip.",
      h1: "Mental math: pagsasanay sa mabilis na pagkuwenta",
      cluster: "mental math · mental math tricks · mental math game",
      lead:
        "Ito ay pagkuwenta sa isip nang walang papel o calculator. Makakakuha ka ng isang operasyon, ilang pagpipiliang sagot at timer. Piliin ang tama nang pinakamabilis: may dagdag na puntos ang bilis. Ganito ka nagsasanay sa maiikling round.",
      howToPlay: [
        { title: "Basahin", text: "Lalabas ang operasyon sa itaas ng screen." },
        { title: "Pumili ng sagot", text: "Pindutin ang tamang sagot sa mga pagpipilian." },
        { title: "Huwag mag-alinlangan", text: "May dagdag na puntos ang bilis sa bawat tamang sagot." },
        { title: "Resulta", text: "Sa dulo ng round, makikita mo ang katumpakan at puntos." },
      ],
      sections: [
        {
          id: "level",
          h2: "Mga level: mula addition hanggang division",
          blocks: [
            {
              t: "table",
              head: ["Level", "Operasyon", "Pagpipiliang sagot"],
              rows: [
                ["1–10", "Addition, maliliit na numero", "3–4"],
                ["11–30", "+ subtraction", "dumarami kasabay ng level"],
                ["31–40", "+ multiplication", "dumarami kasabay ng level"],
                ["41+", "+ division; sa tuktok, numero hanggang 200", "hanggang 6"],
              ],
            },
            {
              t: "p",
              text: "Sa anim na pagpipilian, hindi na sapat ang tantya. Sinusundan ng level ang resulta mo, kaya pinananatili ka ng pagsasanay sa lugar na kailangan ng focus pero posible pa ring manalo.",
            },
            shot("Mabilisang Math", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "mga-tip",
          h2: "Mental math tricks: mga tip",
          blocks: [
            {
              t: "table",
              head: ["Tip", "Halimbawa"],
              rows: [
                ["**I-round at itama**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Hatiin ang numero**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Tantyahin muna**", "Sa pagpili ng sagot, kadalasang agad tinatanggal ng magaspang na tantya ang karamihan sa pagpipilian"],
                ["**Isaulo ang mga palatandaan**", "Ang square hanggang 15 at mga multiple ng 25 at 12 ang nagpapabilis agad sa maraming operasyon"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Katumpakan muna, saka bilis. Mas mahal ang mabilis na maling sagot kaysa tamang sagot na medyo mas mabagal.",
            },
            {
              t: "p",
              text: "Subukan ang mga diskarte nang isa-isa, hindi sabay-sabay. Pumili ng isa para sa linggong ito, halimbawa ang pag-round, at gamitin ito sa bawat operasyong bagay rito hanggang maging awtomatiko. Saka idagdag ang susunod. Kapag sinubukan mong tandaan ang lima nang sabay, malamang na sa gitna ng round ay maghahanap ka ng tamang diskarte sa halip na magkuwenta. Nakakatulong din ang pagsuri sa huling digit: sa 7 × 8, dapat 6 ang huling digit ng sagot, kaya agad matatanggal ang karamihan sa maling pagpipilian.",
            },
          ],
        },
        {
          id: "bakit",
          h2: "Mental math sa matatanda: bakit magsasanay",
          blocks: [
            {
              t: "p",
              text: "Kakayahan ang mental math gaya ng iba: pinabibilis at pinagagaan ito ng maikli at regular na pagsasanay. Kapaki-pakinabang sa paghahati ng bill sa restawran, paghahambing ng presyo sa grocery o pagsusuri ng numero sa trabaho. Ang laro sa phone ay simpleng paraan lang para hindi mo iwan ang pagsasanay.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Ituring ang ehersisyong ito na pagbuo ng kapaki-pakinabang na kakayahan, hindi “pampalakas ng utak”: pinakamalinaw na pag-unlad ang nakita ng pag-aaral ng brain training sa sinanay na gawain. Hiwalay na kategorya ang mga mental math worksheet para sa Grade 1 hanggang Grade 8; para sa matatanda ang larong ito.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Gaano kabilis ang reflex mo?",
              text: "Subukan ang libreng reaction time test: mag-click kapag naging berde ang kahon.",
              button: "Pumunta sa test",
            },
          ],
        },
      ],
      faq: [
        { q: "Anong pagsasanay sa pagkuwenta ang bagay sa matatanda?", a: "Pagsasanay na umaangkop sa level mo at nagdadagdag ng kaunting pressure sa oras. Ginagawa ng “Mabilisang Math” sa Brainura app ang dalawa, at nagdadagdag ang “Krosword ng Numero” ng puzzle kung saan dapat kumasya ang bawat numero sa dalawang equation." },
        { q: "Anong mga operasyon ang mayroon?", a: "Addition muna, tapos subtraction (mula level 11), multiplication (mula 31) at division (mula 41)." },
        { q: "Paano mabilis matuto ng mental math?", a: "Maikling pagsasanay araw-araw at ilang diskarte: i-round at itama, hatiin ang numero at isaulo ang mga palatandaan gaya ng square hanggang 15. Katumpakan muna, darating ang bilis pagkatapos." },
        { q: "Libre ba ang “Mabilisang Math”?", a: "Oo, isa ito sa mga libreng laro sa Brainura app, walang ads." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
