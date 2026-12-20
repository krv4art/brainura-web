// Kurasa za michezo kwa Kiswahili (19.12.2026, seti ileile kama EN). Viini — docs/growth/seo/pages/games/<key>.sw.md.
// Mbinu za mchezo ni sawa na kurasa za Kiingereza (zimehakikiwa kwenye msimbo wa programu). Majina ya michezo kama
// kwenye programu (lib/models/brain_training/exercise_names/sw.dart). Tunamwambia msomaji «wewe».
// 🔒 Kiswahili bado hakijawashwa kwenye programu (`swahiliLocale` = false): hatuandiki «programu kwa Kiswahili».
// Programu ina michezo 27, 13 kati yake ni bure.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-19";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Jina la mchezo mara nyingi ndilo neno kuu: hatulirudii kwenye alt/caption.
  alt: "Skrini ya mchezo kutoka programu ya Brainura",
  caption: "Hivi ndivyo mchezo unavyoonekana kwenye programu ya Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Интерфейс на суахили в приложении пока выключен — снять английский или после флипа swahiliLocale.`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Mchezo wa Premium",
  text: "Michezo ya Premium imejumuishwa kwenye usajili wa Premium.",
};

/** Anwani za Kiswahili za majaribio. */
export const T = {
  memory: "/majaribio/jaribio-la-kumbukumbu",
  reaction: "/majaribio/jaribio-la-mwitikio",
  schulte: "/majaribio/jedwali-la-schulte",
  stroop: "/majaribio/jaribio-la-stroop",
};

export const SW_GAMES: LocalizedGame[] = [
  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku",
    name: "Sudoku",
    blurb: "Sudoku ya kawaida 9×9, ya mshazari na ya shufwa-witiri, bila matangazo.",
    page: {
      title: "Sudoku: sheria na mbinu 3 kuu za kuitatua",
      description:
        "Sudoku ni nini na jinsi ya kuitatua: sheria za sudoku, mbinu tatu muhimu zaidi na viwango. Sudoku bila matangazo kwenye Brainura: ya kawaida, ya mshazari, ya shufwa-witiri.",
      h1: "Sudoku: sheria na mbinu tatu kuu za kuitatua",
      cluster: "sudoku · sheria za sudoku · jinsi ya kucheza sudoku · sudoku ya mshazari",
      lead:
        "Sudoku ni nini? Ni fumbo la namba lenye sheria rahisi: jaza kila safu, kila safuwima na kila kisanduku cha 3×3 kwa namba 1 hadi 9, bila kurudia. Kwanza jaza visanduku ambavyo namba moja tu inatoshea, kisha tafuta namba ambazo zimebaki na nafasi moja tu kwenye kisanduku chake: mafumbo mengi yanatatuliwa hivyo.",
      howToPlay: [
        { title: "Jaza gridi", text: "Kila safu, safuwima na kisanduku cha 3×3 kina namba 1 hadi 9." },
        { title: "Hakuna kurudia", text: "Namba moja haiwezi kuwa mara mbili kwenye safu, safuwima au kisanduku." },
        { title: "Upendavyo", text: "Kwanza kisanduku kisha namba, au kwanza namba kisha visanduku. Paneli ya namba iko chini ya gridi." },
        { title: "Madokezo na kutendua", text: "Andika namba zinazowezekana na utendue hatua yoyote. Namba isiyo sahihi inaondoka kwenye gridi." },
      ],
      sections: [
        {
          id: "mbinu",
          h2: "Jinsi ya kucheza sudoku: mbinu tatu unazopaswa kujua",
          blocks: [
            {
              t: "table",
              head: ["Mbinu", "Inavyofanya kazi"],
              rows: [
                ["**Pekee iliyofichwa**", "Angalia namba moja kwa wakati. Kama kwenye kisanduku kikubwa 7 inaweza kukaa kwenye kisanduku kimoja tu, ni yake, hata kama kuna namba nyingine zinazowezekana pale."],
                ["**Pekee iliyo wazi**", "Kama kisanduku kimebaki na namba moja tu inayowezekana, iandike."],
                ["**Jozi**", "Kama visanduku viwili vya safu vinaweza kuchukua namba mbili zilezile tu, unazifuta namba hizo kwenye visanduku vingine vya safu."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Kidokezo kwa matoleo mengine",
              text: "Katika toleo la mshazari, mishazari ni «safu» mbili za ziada: zikague kwa sheria ileile. Katika toleo la shufwa-witiri, alama «shufwa» au «witiri» inapunguza nusu ya namba zinazowezekana tangu mwanzo.",
            },
          ],
        },
        {
          id: "sheria",
          h2: "Sheria za sudoku na matoleo yake: kutoka ya kawaida hadi ya mshazari",
          blocks: [
            {
              t: "table",
              head: ["Kiwango", "Fumbo", "Kinachobadilika"],
              rows: [
                ["1–10", "Ya kawaida", "Namba 46 zimetolewa, hakuna kipima muda: inatosha kuangalia kwa makini"],
                ["11–30", "Ya kawaida", "Namba chache zaidi zimetolewa, kikomo cha muda kinaongezwa"],
                ["31–50", "**Sudoku ya mshazari**", "Mishazari yote miwili mikuu pia ina namba 1 hadi 9"],
                ["51 na kuendelea", "**Shufwa-witiri**", "Kila kisanduku kitupu kimewekwa alama ya shufwa au witiri"],
                ["Juu kabisa", "Mchanganyiko", "Aina zinazobadilika, namba zilizotolewa kidogo zaidi ya ishirini"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "matangazo, kamwe" },
                { value: "1", label: "jibu kwa kila fumbo — linapatikana kwa mantiki" },
                { value: "Bure", label: "mmoja wa michezo 13 ya bure" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "mtandaoni",
          h2: "Sudoku mtandaoni na kwenye programu",
          blocks: [
            {
              t: "p",
              text: "Kwenye ukurasa huu unapata sheria na mbinu za kutatua; mchezo wenyewe uko kwenye programu ya Brainura. Huko ni mchezo wenye madokezo, kutendua, kiwango kinachokufuata na unaofanya kazi bila intaneti. Hakuna akaunti, hakuna matangazo.",
            },
            {
              t: "compare",
              good: { title: "Kwenye programu ya Brainura", items: ["Madokezo na kutendua hatua yoyote", "Kiwango kinakua pamoja nawe", "Bila matangazo, bila intaneti"] },
              bad: { title: "Hakuna hapa", items: ["Kitatuzi cha moja kwa moja (solver)", "Kitabu cha PDF cha kuchapisha", "Toleo dogo la 4×4 la watoto"] },
            },
          ],
        },
        {
          id: "kwa-nini",
          h2: "Fumbo moja kwa siku linakupa nini?",
          blocks: [
            {
              t: "p",
              text: "Mchezo huu hauhitaji kuhesabu, mantiki tu: kila namba unayoandika ni hitimisho dogo. Ni njia tulivu na ya kuvutia ya kulenga akili kwa dakika chache. Kama ilivyo kwa kila fumbo, faida kwa kiasi kikubwa inabaki ndani ya mchezo; kuhamia kwenye ujuzi mwingine hakujathibitishwa.",
            },
          ],
        },
      ],
      faq: [
        { q: "Sudoku ni nini?", a: "Ni fumbo la namba linalojulikana kwa jina la Kijapani: unajaza gridi ya 9×9 ili kila safu, safuwima na kisanduku cha 3×3 kiwe na kila namba kutoka 1 hadi 9 mara moja. Hakuna hesabu — mantiki tu." },
        { q: "Sheria za sudoku ni zipi?", a: "Gridi ya 9×9 imegawanywa katika visanduku tisa vya 3×3. Kila safu, safuwima na kisanduku lazima kiwe na kila namba kutoka 1 hadi 9 mara moja tu." },
        { q: "Jinsi ya kucheza sudoku na kuitatua haraka?", a: "Kwanza jaza visanduku vyote vyenye namba moja tu inayowezekana, kisha tafuta pekee zilizofichwa namba kwa namba. Madokezo yanakuondolea mzigo wa kukumbuka namba zinazowezekana, na kitufe cha kutendua kinaondoa hofu ya kukosea." },
        { q: "Kuna programu ya sudoku bila matangazo?", a: "Programu ya Brainura haina matangazo. Mchezo huu ni bure, kama michezo mingine 12; Premium inafungua michezo iliyobaki kati ya 27." },
        { q: "Sudoku ya mshazari ni nini?", a: "Ni toleo ambalo, pamoja na safu, safuwima na visanduku, mishazari yote miwili mikuu pia ina kila namba kutoka 1 hadi 9 mara moja tu." },
        { q: "Kila fumbo lina jibu moja?", a: "Ndiyo, kila fumbo lina jibu moja tu, na linapatikana kwa mantiki." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Unganisha Namba) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "mchezo-wa-2048",
    name: "Unganisha Namba",
    blurb: "Sogeza vigae, unganisha namba zinazofanana na upande juu kadri uwezavyo.",
    page: {
      title: "Mchezo wa 2048 mtandaoni: sheria, mbinu na vidokezo",
      description:
        "Cheza mchezo wa 2048 mtandaoni: jinsi ya kucheza 2048, vigae vinavyoungana na mbinu ya kona. Kwenye Brainura, «Unganisha Namba» haina kipima muda wala matangazo.",
      h1: "Mchezo wa 2048: sheria, mbinu, rekodi",
      cluster: "mchezo wa 2048 · 2048 online · 2048 game",
      lead:
        "Mchezo wa 2048 ni rahisi: unasogeza vigae vyote kwa pamoja, namba zinazofanana zinaungana na kuwa jumla yake, na lengo ni kujenga kigae kikubwa iwezekanavyo kabla ubao haujajaa. 2048 online — hapa hapa kwenye ukurasa huu. Na mbinu muhimu zaidi ni hii: weka kigae chako kikubwa zaidi kwenye kona moja.",
      howToPlay: [
        { title: "Sogeza", text: "Kwa vitufe vya mishale unasogeza vigae vyote kwa pamoja upande mmoja." },
        { title: "Unganisha", text: "Vigae viwili vinavyofanana vinapogongana vinakuwa kigae kimoja chenye thamani mara mbili: 2 + 2 = 4, 4 + 4 = 8 na kuendelea." },
        { title: "Kigae kipya", text: "Baada ya kila hatua kigae kipya kidogo kinatokea kwenye nafasi tupu." },
        { title: "Juu zaidi na zaidi", text: "Mchezo unaisha hakuna hatua inayobadilisha ubao. Matokeo yako ni kigae chako kikubwa zaidi." },
      ],
      sections: [
        {
          id: "alama",
          h2: "Alama na nyota kwenye programu ya Brainura",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "kigae kwa ★" },
                { value: "512", label: "kigae kwa ★★" },
                { value: "1024", label: "kigae kwa ★★★" },
              ],
            },
            {
              t: "p",
              text: "Kwenye programu ya Brainura mchezo huu hauna viwango: kila mchezo ni fumbo lilelile, ugumu uko kwenye ubao wenyewe. **Hakuna kipima muda wala kikomo cha hatua**, kwa hiyo «Unganisha Namba» ndio mchezo tulivu wa programu. Unathawabisha kufikiri hatua kadhaa mbele, si mwitikio wa haraka.",
            },
            shot("Unganisha Namba", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "mbinu",
          h2: "Mbinu za mchezo wa 2048: jinsi ya kushinda",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Chagua kona moja", text: "Weka kigae chako kikubwa zaidi pale. Michezo mizuri karibu yote hujengwa kuzunguka kona moja, namba kubwa zikipangwa kando ya ukingo mmoja." },
                { title: "Tumia pande mbili au tatu", text: "Wakati mwingine lazima utoke kwenye kona: hapo kigae kidogo kinaweza kuchukua nafasi ya kile kikubwa." },
                { title: "Weka ukingo umejaa", text: "Kama safu ya vigae vikubwa daima imejaa, kusogeza pembeni hakuvunji mpangilio." },
                { title: "Unganisha vigae vidogo mapema", text: "2 na 4 zilizotawanyika hujaza ubao haraka na kumaliza mchezo." },
              ],
            },
            {
              t: "compare",
              good: { title: "Fanya", items: ["Jenga safu inayoshuka kando ya ukingo mmoja", "Fikiri hatua moja mbele kabla ya kila mwendo", "Safisha vigae vidogo mapema"] },
              bad: { title: "Epuka", items: ["Kusogeza pande zote nne", "Kutoa kigae kikubwa kwenye kona", "Kuacha vigae vidogo vikirundikana"] },
            },
          ],
        },
        {
          id: "mfano",
          h2: "Jinsi ya kucheza: mfano wa hatua moja",
          blocks: [
            {
              t: "table",
              head: ["Hatua", "Safu kwenye ubao", "Kinachotokea"],
              rows: [
                ["Mwanzo", "2 · 2 · 4 · 8", "Vigae vinne kwenye safu moja"],
                ["Kushoto", "4 · 4 · 8 · —", "2 mbili zinakuwa 4, vingine vinasogea"],
                ["Kushoto tena", "8 · 8 · — · —", "4 mbili zinakuwa 8"],
                ["Kushoto tena", "16 · — · — · —", "8 mbili zinakuwa 16"],
              ],
              note: "Katika hatua moja kigae kinaungana mara moja tu zaidi, kwa hiyo mnyororo huu unachukua hatua tatu.",
            },
          ],
        },
        {
          id: "historia",
          h2: "Mchezo wa 2048 ulitoka wapi?",
          blocks: [
            {
              t: "p",
              text: "Michezo ya vigae vinavyoungana ilipata umaarufu mkubwa mwaka 2014 baada ya mchezo wa wavuti wa msimbo huria ambao lengo lake lilikuwa kigae cha 2048; nao ulitokana na michezo ya simu ya awali. Sheria unazijifunza kwa sekunde chache, lakini kupanga ni kwa kina cha kushangaza.",
            },
          ],
        },
      ],
      faq: [
        { q: "«Unganisha Namba» ni sawa na 2048?", a: "Sheria ni zilezile: sogeza, unganisha namba zinazofanana na usijaze ubao. Kwenye programu ya Brainura unapata nyota si kwa 2048 tu, bali pia kwa vigae vya 256, 512 na 1024." },
        { q: "Kuna kipima muda?", a: "Hapana. Hakuna kipima muda wala kikomo cha hatua: unaweza kufikiri kila hatua kwa utulivu." },
        { q: "Jinsi ya kushinda, mbinu bora ni ipi?", a: "Weka kigae chako kikubwa zaidi kwenye kona moja, jenga safu inayoshuka kando ya ukingo huo na uepuke hatua zinazotoa kigae kikubwa kwenye kona." },
        { q: "Mchezo huu unafanyisha mazoezi gani?", a: "Kupanga hatua kadhaa mbele na kutoupoteza ubao machoni. Kama ilivyo kwa kila fumbo, faida kwa kiasi kikubwa inabaki ndani ya mchezo: karibu hakuna ushahidi wa faida kwa ujuzi wa kila siku." },
        { q: "Mchezo ni bure?", a: "Ndiyo, «Unganisha Namba» ni bure na bila matangazo kwenye programu ya Brainura. Unaweza pia kuucheza hapa hapa." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Makundi ya Maneno (michezo ya maneno) ─────────────────────────
  {
    key: "word-groups",
    slug: "michezo-ya-maneno",
    name: "Makundi ya Maneno",
    blurb: "Panga maneno ya ubao katika makundi yaliyofichwa.",
    page: {
      title: "Michezo ya maneno: tafuta makundi ya maneno yaliyofichwa",
      description:
        "«Makundi ya Maneno» ni mojawapo ya michezo ya maneno: panga maneno katika makundi yaliyofichwa. Maneno-mtego yanaonekana kufaa makundi mawili. Sheria na vidokezo.",
      h1: "Michezo ya maneno: tafuta makundi yaliyofichwa",
      cluster: "michezo ya maneno · makundi ya maneno · mchezo wa maneno",
      lead:
        "Kati ya michezo ya maneno, huu ni wa kufikiri: kila neno kwenye ubao ni la kundi moja tu lililofichwa, na kazi yako ni kuyapata yote. Ujanja wa mchezo: baadhi ya maneno yanaonekana kufaa makundi mawili kwa wakati mmoja.",
      howToPlay: [
        { title: "Tazama ubao", text: "Kila neno ni la kundi moja lililofichwa." },
        { title: "Chagua kundi", text: "Gusa maneno ya kundi moja. Ukichagua neno la mwisho, kundi linakaa mahali pake." },
        { title: "Umekosea?", text: "Chaguo lisilo sahihi linawaka rangi nyekundu kisha linafutika." },
        { title: "Viwango vya juu", text: "Unapoendelea, yanaongezeka maneno ya ziada yasiyo ya kundi lolote, makundi yanayokaribiana na kipima muda." },
      ],
      sections: [
        {
          id: "ugumu",
          h2: "Michezo ya maneno na mitego: ugumu unatoka wapi",
          blocks: [
            { t: "p", text: "Katika «Makundi ya Maneno» ugumu unaongezeka si kwa idadi ya maneno, bali kwa **mitego**:" },
            {
              t: "ul",
              items: [
                "**Maneno yenye maana nyingi**: kwenye ubao mmoja yanafaa kwa kushawishi kategoria mbili.",
                "**Makundi yanayokaribiana**: maana zake karibu zinalingana.",
                "**Maneno ya ziada**: si ya kundi lolote.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Kundi lililo wazi mara nyingi ni mtego",
              text: "Kwanza tafuta kundi lisilo na neno la kutiliwa shaka, na yale yanayovutia yaache mwisho.",
            },
            shot("Makundi ya Maneno", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "mifano",
          h2: "Mitego kwa mifano",
          blocks: [
            {
              t: "table",
              head: ["Neno", "Linaweza kufaa makundi gani"],
              rows: [
                ["**NDEGE**", "Wanyama au vyombo vya usafiri"],
                ["**TAI**", "Ndege wakubwa au mavazi"],
                ["**KIFARU**", "Wanyama wa porini au magari ya kijeshi"],
                ["**PAA**", "Sehemu za nyumba au wanyama"],
              ],
              note: "Ni maneno ya mfano, si sehemu ya ubao halisi: yanaonyesha jinsi maana mbili zinavyogeuka mtego.",
            },
          ],
        },
        {
          id: "kutatua",
          h2: "Jinsi ya kutatua makundi ya maneno",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tafuta maneno ya maana moja", text: "Neno lenye maana moja tu linafungua kategoria yake kwa uhakika." },
                { title: "Tafuta maana mbili", text: "Maneno yanayoweza kuwa ya mada mbili ni mitego." },
                { title: "Hesabu", text: "Kama kundi linaonekana kuwa na neno moja la ziada, mojawapo ya maneno hayo ni la kundi jingine." },
                { title: "Lililo gumu zaidi mwisho", text: "Mengine yakikaa mahali pake, mara nyingi linajitatua lenyewe." },
              ],
            },
          ],
        },
        {
          id: "lugha",
          h2: "Kila lugha ina mchezo wake",
          blocks: [
            {
              t: "p",
              text: "Benki za maneno si tafsiri. Kila lugha ina maneno na kategoria zake zilizotungwa mahsusi, kwa sababu mitego mizuri inafanya kazi ndani ya lugha moja tu: utani wa maneno na maana mbili mara chache husalimika katika tafsiri. Benki ya Kiswahili imejengwa kwa maneno ya Kiswahili yenye maana nyingi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Huu ni mchezo wa maneno wa aina gani?", a: "Ni mchezo ambao maneno yanaunganishwa kwa maana: kwa kategoria, mada au sifa ya pamoja. Katika «Makundi ya Maneno» unapanga maneno ya ubao katika makundi yake." },
        { q: "Kwa nini neno linafaa makundi mawili?", a: "Kwa makusudi. Maneno yanayoonekana kufaa kategoria mbili ndiyo chanzo kikuu cha ugumu. Lakini kuna mgawanyo mmoja tu unaoweka kila neno kwenye kundi sahihi." },
        { q: "Huu ni mchezo wa kuunda maneno kwa herufi?", a: "Hapana. Kwa kuunda maneno kutoka herufi, programu ya Brainura ina mchezo wa «Panga Herufi». Hapa unapanga maneno yaliyo tayari kwa maana yake." },
        { q: "«Makundi ya Maneno» ni bure?", a: "Ndiyo, «Makundi ya Maneno» ni bure na bila matangazo kwenye programu ya Brainura." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Panga Herufi (anagramu) ─────────────────────────
  {
    key: "anagrams",
    slug: "panga-herufi",
    name: "Panga Herufi",
    blurb: "Unda neno kutoka herufi zilizochanganywa kabla muda haujaisha.",
    page: {
      title: "Panga herufi: tafuta neno kwenye herufi zilizochanganywa",
      description:
        "Panga herufi ili kupata maneno sahihi: unda neno kutoka herufi zilizochanganywa kabla muda haujaisha. Anagramu ni nini, viwango, mfano na mbinu. Cheza hapa mtandaoni.",
      h1: "Panga herufi: tafuta neno lililofichwa",
      cluster: "panga herufi · panga herufi zilizochanganywa · anagramu · anagram",
      lead:
        "Katika mchezo huu wa panga herufi unapewa kiganja cha herufi zilizochanganywa na unatafuta neno lililofichwa ndani yake kabla muda haujaisha. Mchezo mmoja ni mfupi, lakini kuacha ni vigumu. Toleo la sekunde 60 unaweza kulicheza hapa hapa.",
      howToPlay: [
        { title: "Tazama", text: "Angalia herufi zilizochanganywa na utafute neno zinazounda." },
        { title: "Andika", text: "Andika jibu lako na ulithibitishe." },
        { title: "Kidokezo", text: "Katika viwango 50 vya kwanza unaweza kuomba kidokezo." },
        { title: "Harakisha", text: "Kila neno lina kipima muda chake. Tatua mengi iwezekanavyo." },
      ],
      sections: [
        {
          id: "viwango",
          h2: "Viwango: mchezo unavyokuwa mgumu",
          blocks: [
            {
              t: "table",
              head: ["Kiwango", "Maneno", "Kinachobadilika"],
              rows: [
                ["1–10", "Rahisi, ya kila siku", "Takriban dakika moja kwa kila neno"],
                ["11–30", "Ya kati", "Muda mfupi zaidi"],
                ["31–40", "Magumu", "Muda mfupi zaidi tena"],
                ["41–50", "Magumu", "**Herufi za ziada** zisizo za neno"],
                ["51+", "Magumu", "Herufi za ziada, **hakuna kidokezo**, juu kabisa chini ya sekunde 20"],
              ],
            },
            {
              t: "p",
              text: "Kuanzia kiwango cha 41 si herufi zote zinazoonekana zinahitajika, na kuanzia 51 hata msaada haupo. Haya mawili kwa pamoja yanageuza mchezo tulivu wa maneno kuwa mtihani halisi wa msamiati chini ya shinikizo la muda.",
            },
            shot("Panga Herufi", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "haraka",
          h2: "Anagramu ni nini na jinsi ya kupanga herufi haraka",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tafuta kiambishi awali", text: "Majina mengi ya Kiswahili yanaanza na kiambishi cha ngeli: M-, MW-, KI-, MA-, VI-. Kipate na ukiweke mbele: kinachobaki ni shina fupi." },
                { title: "Panga kwa silabi", text: "Silabi za Kiswahili karibu zote huishia na irabu: KI-TA-BU, SA-MA-KI. Unganisha kila konsonanti na irabu moja." },
                { title: "Weka irabu mwishoni", text: "Maneno ya Kiswahili karibu yote yanaishia na irabu. Kama kuna A, I au U moja ya ziada, huenda ndiyo ya mwisho." },
                { title: "Sema kwa sauti", text: "Herufi zinazotamkwa kwa mpangilio mpya hufunua neno haraka kuliko kuzitazama tu." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Mfano uliotatuliwa",
              text: "**BUTAKI** → tenga kiambishi KI- → zinabaki T, A, B, U → silabi TA-BU → KI + TABU = **KITABU**.",
            },
          ],
        },
        {
          id: "kwa-nini",
          h2: "Kwa nini michezo ya maneno inaufurahisha ubongo?",
          blocks: [
            {
              t: "p",
              text: "Kutatua kazi kama hii, yaani kuchanganya herufi na kuunda neno kutoka kwazo, kunakulazimisha kutafuta neno kwenye kumbukumbu kwa njia isiyo ya kawaida: si kutoka maana hadi neno, bali kutoka kiganja cha herufi hadi neno lililofichwa ndani yake. Utafutaji huu ndio unaofanya wakati wa kulipata uwe mtamu hivyo. Katika michezo inayofanana unaunda maneno mengi kutoka herufi zilezile; hapa unatafuta neno moja kila mara.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Kucheza mara kwa mara kunaharakisha utafutaji wa mpangilio wa herufi na wa maneno. Ni tabia nzuri, si tiba: kwa mujibu wa tafiti za michezo ya ubongo, maendeleo kwa kiasi kikubwa yanabaki kwenye kazi iliyofanyiwa mazoezi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Anagramu ni nini?", a: "Ni neno au kirai kinachopatikana kwa kupanga upya herufi za neno jingine, ukitumia kila herufi mara moja. Kwa mfano, «MAUA» na «AMUA» ni anagramu za kila mmoja." },
        { q: "Jinsi ya kupanga herufi zilizochanganywa ili kupata neno sahihi?", a: "Kwanza tafuta kiambishi cha ngeli (M-, KI-, MA-), kisha panga herufi zilizobaki kwa silabi za konsonanti na irabu. Kumbuka kwamba neno karibu kila mara linaishia na irabu, na ujaribu kulitamka kwa sauti." },
        { q: "Kuna kikomo cha muda?", a: "Ndiyo. Kila neno lina kipima muda chake: takriban dakika moja kwenye viwango rahisi, chini ya sekunde 20 kwenye vya juu kabisa. Toleo la ukurasa huu ni kupata maneno mengi iwezekanavyo ndani ya sekunde 60." },
        { q: "Hii ni programu ya kutatua anagramu?", a: "Hapana, huu ni mchezo: unaunda neno wewe mwenyewe. Programu zinazotoa maneno kutoka herufi ni zana tofauti." },
        { q: "«Panga Herufi» ni bure?", a: "Ndiyo, «Panga Herufi» ni mmoja wa michezo ya bure ya programu ya Brainura, bila matangazo." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Chemshabongo ya Hesabu ─────────────────────────
  {
    key: "math-cross",
    slug: "chemshabongo-ya-hesabu",
    name: "Chemshabongo ya Hesabu",
    blurb: "Panga namba ili hesabu zote ziwe sahihi kwenye safu na kwenye safuwima.",
    page: {
      title: "Chemshabongo ya hesabu: sheria na vidokezo vya kutatua",
      description:
        "Chemshabongo ya hesabu kwa watu wazima: panga namba za benki ili milinganyo yote iwe sahihi. Sheria, mpangilio wa hesabu, vidokezo na viwango.",
      h1: "Chemshabongo ya hesabu: sheria na vidokezo",
      cluster: "chemshabongo ya hesabu · mafumbo ya hesabu · chemshabongo ya namba",
      lead:
        "Ni fumbo la namba lenye umbo la chemshabongo: kila safu na kila safuwima ni hesabu, na wewe unaweka namba za benki kwenye visanduku vitupu ili milinganyo yote iwe sahihi. Kila namba ya benki unaitumia mara moja tu.",
      howToPlay: [
        { title: "Tazama gridi", text: "Kila safu na kila safuwima ni hesabu." },
        { title: "Weka namba", text: "Gusa namba kwenye benki, kisha kisanduku kitupu." },
        { title: "Kila namba mara moja", text: "Kugusa namba uliyoweka kunairudisha. Namba isiyo sahihi inarudi kwenye benki." },
        { title: "Kushoto kwenda kulia", text: "Hesabu zinasomwa kutoka kushoto kwenda kulia na juu kwenda chini; kuzidisha hakutangulii." },
      ],
      sections: [
        {
          id: "mfano",
          h2: "Mfano uliotatuliwa hatua kwa hatua",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Safu: □ + 4 = 9", text: "Namba moja inakosekana na inaonekana mara moja: 9 − 4 = **5**." },
                { title: "Safuwima: 5 × □ = 15", text: "Kwenye makutano tayari kuna tano, kisanduku kitupu kinapata **3**." },
                { title: "Angalia benki", text: "Kama kwenye benki kuna tatu moja tu, kisanduku hiki kimekamilika; endelea na namba nyingine." },
              ],
            },
            { t: "p", text: "Fumbo hili haliwezi kuchezwa kwenye tovuti: mchezo uko kwenye programu ya Brainura; hapa unapata sheria na vidokezo vya kutatua." },
          ],
        },
        {
          id: "mazoezi",
          h2: "Mafumbo ya hesabu kwa watu wazima: yanafanyisha mazoezi gani?",
          blocks: [
            {
              t: "p",
              text: "Kuhesabu kidogo, kupanga sana: kila namba lazima iwe sahihi katika hesabu mbili kwa wakati mmoja — kwenye safu na kwenye safuwima. Unaenda na kurudi kati ya kuhesabu na kukagua, na unakumbuka ni namba zipi zimeisha kwenye benki. Haufanani na mafumbo ya hesabu ya shuleni: walengwa ni watu wazima.",
            },
            {
              t: "compare",
              good: { title: "Kinachovutia", items: ["Si kuhesabu tu, bali kuchagua namba sahihi", "Makutano ya hesabu ni vidokezo", "Makosa yanaonekana papo hapo: namba inarudi"] },
              bad: { title: "Usitarajie", items: ["Hesabu ndefu za shuleni", "Kubahatisha hakufanyi kazi: benki ina kikomo", "Ushindi rahisi kwenye viwango vya juu"] },
            },
          ],
        },
        {
          id: "sheria",
          h2: "Sheria inayoshangaza",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Hesabu hazina kipaumbele",
              text: "Kila hesabu unaifanya kwa mpangilio ilivyoandikwa: **3 + 4 × 2 = 14**, kwa sababu 3 + 4 = 7, kisha 7 × 2 = 14.",
            },
            shot("Chemshabongo ya Hesabu", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "viwango",
          h2: "Viwango vinavyokua",
          blocks: [
            {
              t: "table",
              head: ["Kiwango", "Hesabu"],
              rows: [
                ["1–4", "Kujumlisha"],
                ["5–12", "+ kutoa"],
                ["13–24", "+ kuzidisha"],
                ["25 na kuendelea", "+ kugawanya"],
              ],
            },
            { t: "p", text: "Gridi zinakua **kutoka hesabu 7 hadi 14**: visanduku vitupu zaidi, namba kubwa zaidi na minyororo mirefu zaidi ya hesabu." },
          ],
        },
        {
          id: "kutatua",
          h2: "Jinsi ya kulitatua fumbo hili",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Anza na kisanduku kitupu kimoja", text: "Katika hesabu yenye namba moja tu inayokosekana, unakihesabu kisanduku moja kwa moja." },
                { title: "Tumia benki", text: "Kila namba ipo mara moja. Kama kisanduku kinafaa namba moja tu ya benki, iweke: hivyo inaondolewa kwa vingine." },
                { title: "Makutano ndiyo ufunguo", text: "Namba kwenye makutano ya hesabu mbili lazima iwe sahihi kwenye safu na kwenye safuwima." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Fumbo hili ni nini?", a: "Ni gridi ambayo badala ya maneno, safu na safuwima zinaunda hesabu. Unaweka namba zinazokosekana ili kila mlinganyo uwe sahihi." },
        { q: "Mafumbo haya ya hesabu ni ya watoto?", a: "Mafumbo ya hesabu na chemshabongo za shuleni ni kategoria tofauti. Mchezo huu ni wa watu wazima: kwenye viwango vya juu kuna hesabu 14, aina nne za hesabu na namba kubwa." },
        { q: "Kwa nini hapa 3 + 4 × 2 ni 14?", a: "Kila hesabu kwenye gridi inafanywa bila kipaumbele, kutoka kushoto kwenda kulia: kwanza 3 + 4 = 7, kisha 7 × 2 = 14." },
        { q: "Mchezo huu ni bure?", a: "Huu ni mchezo wa Premium, umejumuishwa kwenye usajili wa Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Linganisha Kadi (mchezo wa kumbukumbu) ─────────────────────────
  {
    key: "card-match",
    slug: "mchezo-wa-kumbukumbu",
    name: "Linganisha Kadi",
    blurb: "Geuza kadi na utafute jozi zote zinazofanana.",
    page: {
      title: "Mchezo wa kumbukumbu mtandaoni: linganisha kadi",
      description:
        "Mchezo wa kumbukumbu kwa watu wazima mtandaoni: kumbuka kadi, zigeuze mbili-mbili na utafute jozi zote. Gridi kutoka 4×4 hadi 8×8 na vidokezo vya kukumbuka zaidi.",
      h1: "Mchezo wa kumbukumbu: linganisha kadi",
      cluster: "mchezo wa kumbukumbu · michezo ya kumbukumbu · memory game",
      lead:
        "«Linganisha Kadi» ni mchezo wa kumbukumbu wa zamani kwa watu wazima: kwa sekunde chache unaona kadi zikiwa wazi, kisha unazigeuza mbili-mbili na kutafuta jozi zote kwa makosa machache iwezekanavyo. Cheza mtandaoni hapa hapa kwenye ukurasa huu.",
      howToPlay: [
        { title: "Kumbuka", text: "Mwanzoni mwa raundi kadi zote ziko wazi kwa muda mfupi. Kumbuka nyingi uwezavyo." },
        { title: "Geuza kadi mbili", text: "Kadi zinafunikwa. Gusa mbili ili kuzigeuza." },
        { title: "Jozi au kidokezo", text: "Zikifanana, zinabaki wazi. Zisipofanana, zinafunikwa tena, lakini sasa unajua mahali pawili zaidi." },
        { title: "Safisha ubao", text: "Tafuta jozi zote kwa makosa machache iwezekanavyo: makosa machache, matokeo bora." },
      ],
      sections: [
        {
          id: "viwango",
          h2: "Viwango vinavyokua",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "jozi: kutoka gridi ya 4×4 hadi 8×8" },
                { value: "sek. 3 → 1", label: "muda wa kukumbuka kabla kadi hazijafunikwa" },
                { value: "Bure", label: "kwenye programu, bila matangazo" },
              ],
            },
            {
              t: "table",
              head: ["Gridi", "Jozi", "Kinachohitajika"],
              rows: [
                ["**4×4**, kiwango 1", "8", "Kadi zinakumbukwa kwa urahisi."],
                ["Gridi za ukubwa wa kati", "zinaongezeka taratibu", "Kukumbuka chache kwa usahihi, si zote kwa ukungu."],
                ["**8×8**, viwango vya juu", "32", "Mbinu: kutazama safu kwa safu na kukumbuka kila kadi uliyoona."],
              ],
            },
            {
              t: "p",
              text: "Kiwango kinafuata matokeo yako: ukicheza vizuri kinapanda, siku mbaya kinashuka kidogo. Kwenye gridi kubwa, kama unajua jozi kwa uhakika, usigeuze kadi ya kubahatisha.",
            },
            shot("Linganisha Kadi", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "vidokezo",
          h2: "Michezo ya kumbukumbu: jinsi ya kukumbuka kadi zaidi",
          blocks: [
            {
              t: "ul",
              items: [
                "**Chache, lakini kwa usahihi.** Wakati wa kuonyeshwa kadi, kumbuka safu moja au kona moja. Anayejaribu kushika gridi nzima kwa kawaida hakumbuki chochote kwa usahihi.",
                "**Taja unachokiona.** Kusema kimoyomoyo «paka, juu kushoto» kunakumbukwa vizuri kuliko picha peke yake.",
                "**Kwanza kingo.** Kona na kingo zinakumbukwa kwa urahisi kuliko visanduku vya katikati ya gridi kubwa.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Mbinu ya «jozi ya bure»",
              text: "Hujui jozi yoyote? Kwanza geuza **kadi mpya** ambayo bado hujaiona. Ikifanana na kadi uliyoikumbuka, jozi ni yako.",
            },
          ],
        },
        {
          id: "mazoezi",
          h2: "Mchezo wa kumbukumbu unafanyisha mazoezi gani?",
          blocks: [
            {
              t: "p",
              text: "Mchezo huu unategemea **kumbukumbu ya kuona ya kufanyia kazi**, inayoshika kwa muda mfupi kitu kinavyoonekana na kilipo. Kila kosa linaongeza kadi moja na mahali pamoja zaidi unapaswa kukumbuka mpaka upate jozi.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Michezo ya kulinganisha kadi inaboresha kumbukumbu ya kila siku.",
                  fact: "Mazoezi yanaongeza matokeo yako ndani ya mchezo kwa uhakika; karibu hakuna ushahidi kwamba hilo linahamia kwenye kumbukumbu ya kila siku.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Kumbukumbu yako ina uwezo gani?",
              text: "Fanya jaribio la kumbukumbu bure mtandaoni: tarakimu kwa mpangilio na kinyume, au mfuatano kwenye gridi.",
              button: "Nenda kwenye jaribio",
            },
          ],
        },
      ],
      faq: [
        { q: "«Linganisha Kadi» inachezwa vipi?", a: "Kadi zote zimefunikwa. Kila zamu unageuza kadi mbili: zikifanana, jozi ni yako; zisipofanana, unazifunika tena na kukumbuka zilipo. Mchezo unaisha jozi zote zikipatikana." },
        { q: "Mchezo huu wa kumbukumbu unafaa watu wazima?", a: "Ndiyo: ni njia rahisi na ya kufurahisha ya kupima kumbukumbu ya kuona ya muda mfupi, na gridi kubwa zinawapa changamoto hata wachezaji wazoefu. Tarajia maendeleo ndani ya mchezo; ahadi za kumbukumbu bora katika maisha ya kila siku hazithibitishwi na tafiti." },
        { q: "Mchezo una kadi ngapi?", a: "Kwenye programu ya Brainura mchezo unaanza na kadi 16 (jozi 8) na kwenye viwango vya juu kabisa unafika kadi 64 (jozi 32)." },
        { q: "«Linganisha Kadi» ni bure?", a: "Ndiyo. «Linganisha Kadi» ni mmoja wa michezo 13 ya bure ya programu ya Brainura, bila matangazo. Unaweza pia kuucheza mtandaoni hapa." },
        { q: "Mbinu bora ni ipi?", a: "Wakati wa kuonyeshwa, kumbuka mahali machache kwa usahihi, geuza kadi mpya kabla ya kubahatisha na chukua jozi unayoijua mara moja. Kwenye gridi kubwa, mbinu inashinda bahati." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Hesabu za Haraka ─────────────────────────
  {
    key: "quick-math",
    slug: "hesabu-za-haraka",
    name: "Hesabu za Haraka",
    blurb: "Hesabu za kichwa dhidi ya muda: kutoka kujumlisha rahisi hadi hesabu za hatua nyingi.",
    page: {
      title: "Hesabu za haraka: mazoezi ya kichwa kwa watu wazima",
      description:
        "Hesabu za haraka kwa watu wazima: mazoezi ya hesabu za kichwa dhidi ya muda, kutoka kujumlisha hadi kugawanya. Viwango na mbinu za kuhesabu akilini haraka zaidi.",
      h1: "Hesabu za haraka: mazoezi ya hesabu za kichwa",
      cluster: "hesabu za haraka · hesabu za kichwa · hesabu na akili",
      lead:
        "Mchezo huu unafanya kazi hivi: unaona swali, majibu kadhaa ya kuchagua na kipima muda. Chagua jibu sahihi haraka iwezekanavyo: kasi inakupa alama za ziada. Hii ndiyo njia fupi zaidi ya mazoezi ya hesabu za kichwa kwa watu wazima.",
      howToPlay: [
        { title: "Soma", text: "Swali linaonekana juu ya skrini." },
        { title: "Chagua jibu", text: "Gusa jibu sahihi kati ya yaliyotolewa." },
        { title: "Usichelewe", text: "Kasi inakupa alama za ziada kwa kila jibu sahihi." },
        { title: "Matokeo", text: "Mwishoni mwa raundi unaona usahihi wako na alama zako." },
      ],
      sections: [
        {
          id: "viwango",
          h2: "Viwango vinavyokua",
          blocks: [
            {
              t: "table",
              head: ["Kiwango", "Hesabu", "Idadi ya majibu"],
              rows: [
                ["1–10", "Kujumlisha, namba ndogo", "3–4"],
                ["11–30", "+ kutoa", "inaongezeka na kiwango"],
                ["31–40", "+ kuzidisha", "inaongezeka na kiwango"],
                ["41+", "+ kugawanya; juu kabisa namba hadi 200", "hadi 6"],
              ],
            },
            {
              t: "p",
              text: "Kwa majibu sita, kubahatisha hakutoshi tena. Kiwango kinafuata matokeo yako; mazoezi yanakuweka mahali unapohitaji kulenga akili, lakini bado unaweza kushinda.",
            },
            shot("Hesabu za Haraka", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "mbinu",
          h2: "Jinsi ya kuhesabu akilini: mbinu",
          blocks: [
            {
              t: "table",
              head: ["Mbinu", "Mfano"],
              rows: [
                ["**Kadiria kisha rekebisha**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Gawanya namba**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Kwanza kadiria**", "Katika swali lenye majibu ya kuchagua, makadirio ya haraka mara nyingi yanaondoa majibu mengi papo hapo"],
                ["**Jifunze namba za msingi**", "Vipeuo vya pili hadi 15 na vigawe vya 25 na 12 vinatatua maswali mengi mara moja"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Kwanza usahihi, kisha kasi. Jibu la haraka lisilo sahihi linagharimu zaidi kuliko jibu sahihi lililochelewa kidogo.",
            },
          ],
        },
        {
          id: "kwa-nini",
          h2: "Kwa nini ufanye mazoezi ya hesabu za kichwa ukiwa mtu mzima?",
          blocks: [
            {
              t: "p",
              text: "Kuhesabu akilini ni kama ujuzi wowote: mazoezi mafupi ya mara kwa mara yanaufanya uwe wa haraka na rahisi zaidi. Unakuhitaji unapogawana bili mgahawani, unapolinganisha bei sokoni au unapokagua namba kazini.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Yaone mazoezi kama kujizoeza ujuzi wenye manufaa, si «kiongeza nguvu za ubongo»: tafiti za mazoezi ya ubongo zinaona maendeleo yaliyo wazi zaidi kwenye kazi iliyofanyiwa mazoezi yenyewe. Maswali ya hesabu za shuleni ni kategoria tofauti; mchezo huu ni wa watu wazima.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Na mwitikio wako ni wa haraka kiasi gani?",
              text: "Fanya jaribio la mwitikio bure: bofya mara tu eneo linapogeuka kijani.",
              button: "Nenda kwenye jaribio",
            },
          ],
        },
      ],
      faq: [
        { q: "Mazoezi gani ya hesabu za kichwa yanafaa watu wazima?", a: "Yale yanayojirekebisha kwa kiwango chako na kuleta shinikizo kidogo la muda. Mchezo huu kwenye programu ya Brainura inafanya yote mawili; «Chemshabongo ya Hesabu» inaongeza fumbo ambalo kila namba lazima iwe sahihi katika hesabu mbili." },
        { q: "Kuna hesabu zipi?", a: "Kwanza kujumlisha, kisha kutoa (kuanzia kiwango cha 11), kuzidisha (kuanzia 31) na kugawanya (kuanzia 41)." },
        { q: "Jinsi ya kujifunza kuhesabu haraka akilini?", a: "Mazoezi mafupi ya kila siku na mbinu chache: kukadiria kisha kurekebisha, kugawanya namba na kujua namba za msingi kama vipeuo vya pili hadi 15. Kwanza lenga usahihi, kasi itakuja baadaye." },
        { q: "Mchezo huu ni bure?", a: "Ndiyo, ni mmoja wa michezo ya bure ya programu ya Brainura, bila matangazo." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
