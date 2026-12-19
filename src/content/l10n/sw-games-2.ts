// Kurasa za michezo kwa Kiswahili, sehemu ya pili (19.12.2026). Viini — docs/growth/seo/pages/games/<key>.sw.md. Tunamwambia msomaji «wewe».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./sw-games";

const U = "2026-12-19";

export const SW_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Nyoka wa Hesabu (mchezo wa nyoka) ─────────────────────────
  {
    key: "math-snake",
    slug: "mchezo-wa-nyoka",
    name: "Nyoka wa Hesabu",
    blurb: "Mwongoze nyoka kwenye jibu sahihi: namba isiyo sahihi inamaliza mchezo.",
    page: {
      title: "Mchezo wa nyoka wenye hesabu: Nyoka wa Hesabu",
      description:
        "«Nyoka wa Hesabu» ni mchezo wa nyoka wenye maswali ya hesabu: mwongoze nyoka kwenye jibu sahihi, namba isiyo sahihi inamaliza mchezo. Sheria na vidokezo.",
      h1: "Mchezo wa nyoka wenye maswali ya hesabu",
      cluster: "mchezo wa nyoka · Nyoka wa Hesabu · mchezo wa hesabu",
      lead:
        "Nyoka wa zamani mwenye ujanja mpya: juu ya uwanja kuna swali la hesabu, na nyoka lazima ale jibu sahihi. Ukiuma namba isiyo sahihi, mchezo unaisha. Kwenye programu ya Brainura mchezo huu wa nyoka unaitwa «Nyoka wa Hesabu».",
      howToPlay: [
        { title: "Hesabu", text: "Tatua swali lililo kwenye wingu." },
        { title: "Ongoza", text: "Kwa vitufe vya mishale mpeleke nyoka kwenye jibu sahihi." },
        { title: "Bila kosa", text: "Namba isiyo sahihi inamaliza mchezo papo hapo." },
        { title: "Kua", text: "Kila jibu sahihi linaleta swali jipya na nyoka mrefu zaidi. Ukitoka ukingoni unaibukia upande mwingine, lakini huruhusiwi kuuma mkia wako." },
      ],
      sections: [
        {
          id: "kazi-mbili",
          h2: "Mchezo wa nyoka wenye hesabu: kazi mbili kwa wakati mmoja",
          blocks: [
            {
              t: "p",
              text: "Mchezo unakulazimisha kuhesabu na kupanga njia kwa wakati mmoja. Huwezi kusimama kufikiri: nyoka anatembea bila kukoma, kwa hiyo jibu lazima lije unapompa mwelekeo. Kadri unavyoendelea, maswali yanakuwa magumu, na nyoka anaongeza kasi na urefu.",
            },
            {
              t: "p",
              text: "Ndiyo maana hapa njia huharibika mara nyingi kuliko hesabu: unapotafuta jibu lazima ujue kichwa na mkia viko wapi na ni njia ipi kuelekea namba sahihi bado iko wazi. Hesabu za kichwa na upangaji vinashindania umakini uleule.",
            },
            {
              t: "compare",
              good: { title: "Kunaweza kurekebishwa", items: ["Kugeuka vibaya", "Njia ndefu ya kuzunguka", "Kupita ukingoni"] },
              bad: { title: "Mchezo unaisha", items: ["Kula namba isiyo sahihi", "Kuuma mkia wako"] },
            },
            shot("Nyoka wa Hesabu", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "vidokezo",
          h2: "Vidokezo vya mchezo huu wa nyoka",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kwanza hesabu, kisha ongoza", text: "Kugeuka vibaya kunaweza kurekebishwa, namba isiyo sahihi haiwezi." },
                { title: "Tumia kingo", text: "Kutoka upande mmoja na kuingia upande mwingine mara nyingi ndiyo njia fupi zaidi." },
                { title: "Angalia mkia", text: "Nyoka anapokua, geuka kwa namna ambayo itaacha nafasi kwa swali linalofuata." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Mchezo wa Premium",
              text: "Michezo ya Premium imejumuishwa kwenye usajili wa Premium. Mwanzo mzuri ni «Hesabu za Haraka»: mchezo wa hesabu wa bure na mazoezi ya hesabu za kichwa.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kuna maswali ya aina gani?", a: "Maswali ya haraka ya hesabu za kichwa yanayokuwa magumu kadri mchezo unavyoendelea." },
        { q: "Unatofautianaje na mchezo wa kawaida wa nyoka?", a: "Uendeshaji ni uleule, lakini «chakula» sahihi ni kimoja tu: jibu sahihi la swali. Namba nyingine yoyote inamaliza mchezo, kwa hiyo kwanza hesabu, kisha ongoza." },
        { q: "Mchezo ni bure?", a: "Huu ni mchezo wa Premium, umejumuishwa kwenye usajili wa Premium. Mbadala wa bure ni «Hesabu za Haraka»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Jaribio la Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "jaribio-la-bourdon",
    name: "Jaribio la Bourdon",
    blurb: "Jaribio la kusahihisha la Bourdon kama mchezo: tafuta na uhesabu shabaha zote kwenye gridi.",
    page: {
      title: "Jaribio la Bourdon: jaribio la umakini kama mchezo",
      description:
        "Jaribio la Bourdon (Bourdon test) kama mchezo wa umakini: hesabu herufi, tarakimu, nukta za dadu au makundi ya nyota. Asili ya jaribio, jaribio la d2 na jinsi ya kuepuka makosa.",
      h1: "Jaribio la Bourdon: jaribio la umakini kama mchezo",
      cluster: "jaribio la Bourdon · bourdon test · jaribio la umakini · d2 test",
      lead:
        "Hili ni toleo la mchezo la jaribio la zamani la umakini: kwenye programu ya Brainura kuna gridi iliyojaa alama na shabaha moja. Pitia gridi kwa makini, hesabu ni mara ngapi shabaha inatokea, na uchague namba sahihi kabla muda haujaisha.",
      howToPlay: [
        { title: "Tazama shabaha", text: "Juu ya gridi kuna herufi, tarakimu, upande wa dadu au kundi la nyota." },
        { title: "Tafuta na uhesabu", text: "Hesabu ni mara ngapi shabaha inaonekana kwenye gridi." },
        { title: "Chagua namba", text: "Kati ya majibu, chagua jumla sahihi." },
        { title: "Kwa wakati", text: "Jibu kabla muda haujaisha. Kwenye viwango vya juu gridi ni nzito zaidi na alama zinafanana zaidi." },
      ],
      sections: [
        {
          id: "hali",
          h2: "Hali nne",
          blocks: [
            {
              t: "table",
              head: ["Hali", "Unahesabu nini", "Ugumu uko wapi"],
              rows: [
                ["**Herufi**", "Herufi lengwa", "Herufi zinazofanana kama b na d"],
                ["**Tarakimu**", "Tarakimu lengwa", "Tarakimu zinazofanana kama 6 na 9"],
                ["**Dadu**", "Upande mmoja wa dadu", "Kutofautisha nukta tano na sita kwa mtazamo mmoja"],
                ["**Makundi ya nyota**", "Mchoro wa nyota", "Michoro badala ya alama"],
              ],
            },
            shot("Jaribio la Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "ni-nini",
          h2: "Jaribio la Bourdon ni nini?",
          blocks: [
            {
              t: "p",
              text: "Kazi hii inatokana na mwanasaikolojia wa Ufaransa **Benjamin Bourdon**, aliyeeleza mwishoni mwa karne ya XIX jaribio la kufuta herufi. Matoleo yake — **majaribio ya kusahihisha** — bado yanatumika katika saikolojia kuona jinsi umakini wa mtu ulivyo imara na wa kuchagua: jinsi anavyopitia nyenzo kwa uangalifu bila kuruka shabaha wala kuzihesabu mara mbili.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Ni mchezo, si uchunguzi",
              text: "Mikononi mwa mwanasaikolojia hiki ni kifaa cha kupima kinachotumika kwa utaratibu mkali. Hapa ni mchezo wa mazoezi kwa watu wazima: kama jaribio la umakini, matokeo hayana maana ya kitabibu, na utambuzi wa upungufu wa umakini hufanywa na mtaalamu pekee.",
            },
          ],
        },
        {
          id: "familia",
          h2: "Kutoka kufuta herufi hadi jaribio la d2: familia ya majaribio",
          blocks: [
            {
              t: "p",
              text: "Baada ya Bourdon zilibuniwa kazi nyingi zinazofanana. Zote zina muundo mmoja: nyenzo nyingi za kupitia, shabaha chache kati ya alama zinazofanana na muda usiosimama.",
            },
            {
              t: "table",
              head: ["Kazi", "Unatafuta nini"],
              rows: [
                ["**Kusahihisha herufi**", "Herufi moja au mbili kati ya mistari ya herufi zilizochapishwa"],
                ["**Jaribio la umakini la d2**", "d yenye vistari viwili kati ya herufi d na p zenye idadi tofauti ya vistari"],
                ["**Mchezo huu**", "Herufi, tarakimu, pande za dadu au makundi ya nyota; kuhesabu badala ya kufuta"],
              ],
              note: "Katika saikolojia kazi hizi hufanywa kwa kanuni kali; kwenye mchezo ni kwa mazoezi tu.",
            },
          ],
        },
        {
          id: "bila-makosa",
          h2: "Jinsi ya kufanya jaribio la umakini bila makosa",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Fuata njia thabiti", text: "Mstari kwa mstari, kama unavyosoma. Kuruka-ruka kwenye gridi ndiyo sababu kuu ya kuruka shabaha na kuhesabu mara mbili." },
                { title: "Hesabu njiani", text: "Badala ya kujaribu kuona jumla kwa mtazamo mmoja, hesabu unavyoendelea." },
                { title: "Kagua alama zinazofanana", text: "Mtazamo wa pili wa haraka unagharimu kidogo kuliko jibu lisilo sahihi." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Zoezi jingine la zamani la umakini",
              text: "Jaribio la Stroop: chagua rangi, si neno, na upime athari yako ya mwingiliano.",
              button: "Jaribu mtandaoni",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Jaribio la kusahihisha linapima nini?", a: "Umakini wa muda mrefu na wa kuchagua: uwezo wa kutafuta shabaha kwa muda mrefu na kwa usahihi kati ya alama zinazovuruga. Toleo la mchezo ni la mazoezi, si la kupima." },
        { q: "Jaribio la umakini la d2 ni nini?", a: "Ni jaribio sanifu la kusahihisha kutoka familia ya Bourdon: unawekea alama herufi d zenye vistari viwili kati ya d na p zenye idadi tofauti ya vistari. Linasimamiwa na wataalamu; mchezo huu ni kitu tofauti na umetengenezwa kwa watu wazima." },
        { q: "Majaribio ya kusahihisha hufanywa kuanzia umri gani?", a: "Katika saikolojia majaribio ya kusahihisha yana fomu na kawaida tofauti kwa watoto na watu wazima, na mtaalamu ndiye anayezichagua. Mchezo huu ni mazoezi kwa watu wazima na hautegemei kawaida yoyote ya umri." },
        { q: "Mchezo huu ni bure?", a: "Huu ni mchezo wa Premium, umejumuishwa kwenye usajili wa Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mistatili (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Mistatili",
    blurb: "Fumbo la Kijapani Shikaku: gawanya gridi katika mistatili kulingana na namba.",
    page: {
      title: "Shikaku: sheria za fumbo la mantiki na vidokezo",
      description:
        "Shikaku ni fumbo la mantiki la Kijapani: gawanya gridi katika mistatili ambayo eneo lake ni sawa na namba iliyomo. Sheria, vidokezo na viwango kwenye Brainura.",
      h1: "Shikaku: fumbo la mantiki lenye mistatili",
      cluster: "Shikaku · mafumbo ya mantiki · mafumbo ya Kijapani",
      lead:
        "Shikaku ni fumbo la mantiki la Kijapani: gawanya gridi katika mistatili ili kila mstatili uwe na namba moja tu, na namba hiyo iwe sawa na eneo la mstatili. Unahesabu visanduku tu, kilichobaki ni mantiki. Kwenye programu ya Brainura mchezo unaitwa «Mistatili».",
      howToPlay: [
        { title: "Chora", text: "Telezesha kidole juu ya gridi ili kuchora mstatili." },
        { title: "Namba moja kwa kila sehemu", text: "Kila mstatili una namba moja tu." },
        { title: "Eneo = namba", text: "Idadi ya visanduku ni sawa na namba hiyo." },
        { title: "Jaza kila kitu", text: "Funika gridi nzima bila mapengo wala kupishana. Gusa mstatili ili kuufuta." },
      ],
      sections: [
        {
          id: "maumbo",
          h2: "Kila namba inaruhusu mistatili ipi?",
          blocks: [
            {
              t: "table",
              head: ["Namba", "Mistatili inayowezekana", "Inasaidiaje"],
              rows: [
                ["1", "1×1", "Daima kisanduku kimoja: kichore mara moja"],
                ["4", "1×4, 2×2, 4×1", "Maumbo matatu, mara nyingi moja tu linatoshea"],
                ["5, 7 (namba tasa)", "1×5, 5×1 · 1×7, 7×1", "Vipande vilivyonyooka tu: mwelekeo miwili zaidi"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Maumbo manne: subiri majirani yaeleweke"],
              ],
            },
            shot("Mistatili", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "kutatua",
          h2: "Shikaku inachezwaje na kutatuliwa?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Anza na yaliyo wazi", text: "Namba 1 na namba zilizobanwa kwenye kona au kati ya namba nyingine mara nyingi zina umbo moja tu linalowezekana." },
                { title: "Angalia visanduku vitupu", text: "Kama kisanduku kinafikiwa na mstatili wa namba moja tu, ni chake. Mara nyingi huu ndio ufunguo wa fumbo gumu." },
                { title: "Tumia namba tasa", text: "5 au 7 daima ni kipande kilichonyooka: unakagua mielekeo miwili tu zaidi." },
                { title: "Kagua baada ya kila hatua", text: "Kila mstatili unapunguza uwezekano wa majirani. Angalia ni namba zipi pembeni tayari zimeeleweka." },
              ],
            },
          ],
        },
        {
          id: "kijapani",
          h2: "Mafumbo ya Kijapani: viwango na asili",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "gridi za kwanza, vidokezo vingi" },
                { value: "10×10", label: "gridi kubwa zaidi, vidokezo vichache" },
                { value: "1", label: "jibu kwa kila fumbo, hakuna kubahatisha" },
              ],
            },
            {
              t: "p",
              text: "Gridi zinakua kupitia 6×6, 7×7 na 8×8 hadi 9×9 na 10×10. Fumbo linatoka Japani, ambako magazeti ya mafumbo ya mantiki yalilifanya maarufu; duniani linajulikana kama **Shikaku** («kugawa katika pembenne»), na kwenye programu ya Brainura kama «Mistatili».",
            },
            {
              t: "callout",
              kind: "note",
              title: "Usichanganye na Shikaku Nara wa «Naruto»",
              text: "Katika utafutaji jina «Shikaku» linachanganyika na mhusika wa katuni ya anime «Naruto». Hapa tunazungumzia fumbo la namba linalotatuliwa kwa penseli na karatasi.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Sheria za Shikaku ni zipi?", a: "Gawanya gridi katika mistatili ili kila mstatili uwe na namba moja tu na eneo lake liwe sawa na namba hiyo. Kila kisanduku ni cha mstatili mmoja tu." },
        { q: "Ni lazima kubahatisha?", a: "Hapana. Kila fumbo kwenye programu ya Brainura lina jibu moja tu, na linapatikana kwa mantiki pekee." },
        { q: "Ni mafumbo gani ya mantiki yanafanana na Shikaku?", a: "Sudoku na kakuro ni wa familia moja ya mafumbo ya namba yanayotatuliwa kwenye gridi. Sudoku pia iko kwenye programu ya Brainura." },
        { q: "«Mistatili» ni bure?", a: "Huu ni mchezo wa Premium, umejumuishwa kwenye usajili wa Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Tambua Hisia (kutambua hisia) ─────────────────────────
  {
    key: "read-the-face",
    slug: "kutambua-hisia",
    name: "Tambua Hisia",
    blurb: "Taja hisia iliyo usoni: kutoka tabasamu pana hadi dharau ya papo hapo.",
    page: {
      title: "Kutambua hisia: mchezo wa sura za uso",
      description:
        "Mchezo wa «Tambua Hisia»: jifunze kutambua hisia kwenye sura za uso, kutoka tabasamu pana hadi dharau, na kutofautisha zile zinazofanana.",
      h1: "Kutambua hisia: mchezo wa hisia za uso",
      cluster: "kutambua hisia · sura za uso · hisia za uso",
      lead:
        "Kanuni ni rahisi: uso unaonekana, nawe unataja hisia unayoionyesha. Kwenye viwango vya juu sura za uso zinakuwa hafifu, zinaonekana kwa sehemu ya sekunde tu, au unaona macho peke yake. Hivi ndivyo unavyofanya mazoezi ya kutambua hisia kwa raundi fupi.",
      howToPlay: [
        { title: "Tazama", text: "Uso unaonekana. Gusa hisia unayoionyesha." },
        { title: "Jibu haraka", text: "Kadri unavyojibu haraka, ndivyo unavyopata alama zaidi kwa kila uso." },
        { title: "Jifunze kutokana na makosa", text: "Umekosea? Uso unaonekana na hisia yake kamili na jina sahihi linaangaziwa." },
        { title: "Kua", text: "Hisia zinakuwa hafifu, majibu yanafanana. Unapoendelea, uso unaonekana kwa kitambo tu, wakati mwingine macho peke yake." },
      ],
      sections: [
        {
          id: "kutambua",
          h2: "Kutambua hisia: jinsi ya kutofautisha sura za uso",
          blocks: [
            {
              t: "table",
              caption: "Sura za uso: nini cha kuangalia",
              head: ["Hisia", "Dalili"],
              rows: [
                ["**Furaha** (ya kweli)", "Mashavu yanainuka, makunyanzi ya «miguu ya kunguru» yanaonekana pembeni mwa macho. Tabasamu la adabu mara nyingi linabaki midomoni tu."],
                ["**Mshangao**", "Nyusi zinainuka kwa upinde, macho yanafunguka sana, taya inashuka."],
                ["**Hofu**", "Macho yanafunguka sana tena, lakini nyusi zinakaribiana, midomo inavutwa pembeni."],
                ["**Hasira**", "Nyusi zinashuka na kukunjana, midomo inabanwa kwa nguvu."],
                ["**Kinyaa**", "Pua inakunjwa, mdomo wa juu unainuliwa."],
                ["**Dharau**", "Upande mmoja tu: kona moja ya mdomo inavutwa na kuinuliwa."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Hofu au mshangao?",
              text: "Kwa zote mbili macho yanafunguka sana. Angalia nyusi: zikiinuka kwa upinde ni mshangao, zikikaribiana ni hofu.",
            },
            shot("Tambua Hisia", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "nyuso",
          h2: "Nyuso zilizochorwa kwa msimbo: zinatengenezwaje?",
          blocks: [
            {
              t: "p",
              text: "Nyuso zinachorwa na programu yenyewe — kwa kufuata misogeo ya misuli inayounda kila sura, kwa mujibu wa **Mfumo wa Kuweka Misimbo ya Misogeo ya Uso (FACS)** unaotumiwa na watafiti. Hivyo mchezo unaweza kurekebisha kwa usahihi jinsi sura ilivyo na nguvu, na kuonyesha hisia ileile kwenye nyuso za umri na sura tofauti.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "hisia: sita za kawaida pamoja na dharau" },
                { value: "1", label: "kati yake inaonekana upande mmoja tu wa uso" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Na misemo midogo ya uso?",
              text: "Kwenye viwango vya juu, uso kuonekana kwa muda mfupi kunafanana na kile kinachoitwa misemo midogo ya uso (microexpressions). Lakini haya ni mazoezi ya umakini kwa nyuso, si «kigundua uongo»: huwezi kujua kwa uhakika kutoka kwa uso kama mtu anadanganya.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Je, inawezekana kujifunza kutambua hisia vizuri zaidi?", a: "Kwa mazoezi watu hutambua sura za uso haraka na kwa usahihi zaidi katika kazi kama hizi. Katika mazungumzo halisi muktadha, sauti na mkao wa mwili pia ni muhimu: uchukulie mchezo kama mazoezi ya umakini, si jaribio la huruma." },
        { q: "Kuna hisia zipi kwenye mchezo?", a: "Furaha, huzuni, hasira, hofu, mshangao, kinyaa na dharau — kwa nguvu tofauti." },
        { q: "Hili ni jaribio la akili ya kihisia?", a: "Hapana. Majaribio ya akili ya kihisia ni hojaji kuhusu tabia na mahusiano. «Tambua Hisia» ni mchezo wa kutambua sura za uso." },
        { q: "Mchezo ni bure?", a: "Huu ni mchezo wa Premium, umejumuishwa kwenye usajili wa Premium. Mchezo wa haraka zaidi wa sura za kupendeza na zisizopendeza, «Huruma», pia uko kwenye Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kuchora kwa Kioo (mirror drawing) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "kuchora-kwa-kioo",
    name: "Kuchora kwa Kioo",
    blurb: "Chora nusu ya pili ya picha kwa ulinganifu kwa mhimili.",
    page: {
      title: "Kuchora kwa kioo (mirror drawing): chora nusu ya picha",
      description:
        "Kuchora kwa kioo (mirror drawing) kama mchezo wa kufikiri kwa nafasi: kamilisha nusu linganifu ya picha kisanduku kwa kisanduku. Sheria ya ulinganifu, viwango na vidokezo.",
      h1: "Kuchora kwa kioo: kamilisha picha linganifu",
      cluster: "kuchora kwa kioo · mirror drawing · ulinganifu wa kioo",
      lead:
        "Katika mchezo huu, nusu ya picha tayari iko kwenye gridi. Chora nusu nyingine jinsi ambavyo ingeonekana kwenye kioo kilichowekwa kwenye mhimili wa vistari — kwa kidole, kisanduku kwa kisanduku.",
      howToPlay: [
        { title: "Anza kwenye mhimili", text: "Gusa sehemu ya kuanzia iliyo kwenye mstari wa vistari." },
        { title: "Chora", text: "Sogeza kidole. Mstari unabaki umenyooka, na unapobadilisha mwelekeo kona inawekwa." },
        { title: "Rekebisha kwa uangalifu", text: "Kurudi juu ya mstari wako kunaufuta, lakini kila kona iliyofutwa inagharimu usahihi." },
        { title: "Mwisho", text: "Fika kwenye duara la mwisho na uone nusu yako ilivyo sahihi." },
      ],
      sections: [
        {
          id: "kwa-nini-vigumu",
          h2: "Kwa nini kuchora nusu linganifu ni vigumu kuliko inavyoonekana?",
          blocks: [
            {
              t: "p",
              text: "Kioo kinabadilisha kulia na kushoto, lakini juu na chini vinabaki palepale. Mkono unataka kunakili umbo kama lilivyo, kwa hiyo kila kugeuka ni uamuzi mdogo: kuelekea mhimili au mbali nao? Kadri mstari unavyoenda mbali na mhimili, ndivyo ilivyo rahisi kupoteza umbali: kosa la kisanduku kimoja kwenye kona ya kwanza unalibeba hadi mwisho.",
            },
            {
              t: "table",
              head: ["Kiwango", "Unachoona unapochora"],
              rows: [
                ["1–10", "Njia sahihi kama alama hafifu"],
                ["11+", "Hakuna kitu: unachora bila kuona, jibu linaonekana mwishoni"],
                ["Juu zaidi", "Kona nyingi zaidi na sehemu nyingi zaidi zilizotengana kwenye picha"],
              ],
            },
            shot("Kuchora kwa Kioo", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "ulinganifu",
          h2: "Ulinganifu wa kioo: sheria kwa mistari mitatu",
          blocks: [
            {
              t: "p",
              text: "Ulinganifu wa kioo uko kila mahali: mabawa ya kipepeo, mbele ya majengo mengi, jani, hata uso wetu, ingawa haupo linganifu kikamilifu. Kwa sababu tunauona kila wakati, kuurudia kunaonekana rahisi. Ubongo unatambua umbo linganifu papo hapo, lakini kulijenga nukta kwa nukta ni kazi nyingine: lazima upime umbali na kugeuza mielekeo akilini.",
            },
            {
              t: "table",
              head: ["Kwenye mfano", "Kwenye nusu unayochora"],
              rows: [
                ["Visanduku viwili kushoto mwa mhimili", "Visanduku viwili kulia mwa mhimili"],
                ["Mstari unaoenda kulia-juu", "Mstari unaoenda kushoto-juu"],
                ["Kona juu", "Kona kwenye kimo kilekile"],
              ],
              note: "Umbali hadi mhimili unabaki uleule, mielekeo ya mlalo inageuzwa, kimo hakibadiliki.",
            },
          ],
        },
        {
          id: "vidokezo",
          h2: "Vidokezo vya kuchora nusu ya pili kwa usahihi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kwanza fuata kwa macho", text: "Kuutazama mfano mara moja kabla ya kuanza kunapunguza kufuta baadaye." },
                { title: "Usibahatishe, hesabu visanduku", text: "Kila kona iliyoakisiwa iko mbali na mhimili sawa na ya asili." },
                { title: "Kona hadi kona", text: "Tafuta kona inayofuata ya mfano, akisi mahali pake, kisha tu chora mstari." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Si kuchora kioo chenyewe",
              text: "Ukitafuta kwa maneno haya, mara nyingi unapata michoro ya penseli ya kioo. Hapa lengo si kuchora kioo, bali kukamilisha taswira ya kioo ya picha. Jaribio la kioo la maabara pia ni tofauti: huko unafuatilia umbo ukiona mkono wako kwenye kioo tu.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mchezo huu unafanyisha mazoezi gani?", a: "Kufikiri kwa nafasi: kushika umbo akilini na kuligeuza. Ni mazoezi ya kufurahisha ya ujuzi huo hasa; ahadi za faida kubwa kwa ubongo hazithibitishwi na tafiti." },
        { q: "Ni sawa na kuchora kwa mikono miwili kwa wakati mmoja?", a: "Hapana. Kuchora kwa mikono miwili kwa wakati mmoja ni uratibu: kwa hilo programu ya Brainura ina mchezo wa «Kuchora kwa Pamoja». Hapa mkono mmoja unachora nusu linganifu." },
        { q: "Hili ni jaribio la kioo la maabara?", a: "Hapana. Katika jaribio la kawaida unafuatilia umbo ukiutazama mkono wako kwenye kioo. Hapa unauona mkono wako kawaida na unachora nusu ya kioo mwenyewe." },
        { q: "Mchezo ni bure?", a: "Huu ni mchezo wa Premium, umejumuishwa kwenye usajili wa Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kusoma kwa Kioo (maandishi ya kioo) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "maandishi-ya-kioo",
    name: "Kusoma kwa Kioo",
    blurb: "Soma maandishi yaliyoandikwa kama taswira ya kioo na ujibu swali.",
    page: {
      title: "Maandishi ya kioo: soma maandishi yaliyogeuzwa kama kioo",
      description:
        "Maandishi mafupi ya kioo au yaliyopinduliwa, kisha swali. Kwa nini maandishi ya kioo ni magumu kusoma, jinsi kusoma kinyume kunavyokuwa haraka na Leonardo da Vinci.",
      h1: "Maandishi ya kioo: maandishi yaliyogeuzwa na kupinduliwa",
      cluster: "maandishi ya kioo · kusoma kwa kioo · mirror writing",
      lead:
        "Maandishi mafupi yameandikwa kwa maandishi ya kioo — kana kwamba unayaona kwenye kioo. Yasome kabla muda haujaisha na ujibu swali. Mchezo huu una «ndugu» yake: «Kusoma Kichwa Chini», ambapo maandishi yamepinduliwa juu chini.",
      howToPlay: [
        { title: "Soma", text: "Soma kwa makini maandishi yaliyogeuzwa kama kioo. Una muda kadiri kiwango kinavyoruhusu." },
        { title: "Jibu", text: "Jibu swali kuhusu ulichosoma." },
        { title: "Kua", text: "Kwenye viwango vya juu baadhi ya maneno yanafifia, herufi zinasogeleana na maandishi yanainama." },
      ],
      sections: [
        {
          id: "kwa-nini-magumu",
          h2: "Kwa nini maandishi ya kioo ni magumu kusoma?",
          blocks: [
            { t: "p", text: "Msomaji mzoefu anatambua neno zima kwa mtazamo mmoja. Ukiyageuza maandishi kama kioo, njia hiyo fupi inapotea:" },
            {
              t: "ul",
              items: [
                "herufi kama **b** na **d**, **p** na **q** zinageuka kuwa nyingine;",
                "umbo la maneno unalolijua linapotea;",
                "macho yako lazima yaende kutoka kulia kwenda kushoto.",
              ],
            },
            {
              t: "p",
              text: "Ndiyo maana kusoma maandishi kama haya mwanzoni ni polepole: unasoma karibu herufi kwa herufi, na unakuwa haraka kadri maumbo ya kioo yanavyozoeleka. Kwa kuwa swali linakuja baada ya maandishi, kuyafumbua hakutoshi: lazima ukumbuke maana wakati umakini wako uko kwenye herufi.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Jaribu bila programu",
              text: "Andika jina lako kwenye karatasi, igeuze upande ulioandikwa kuelekea dirisha au kioo, na usome taswira yake kwa sauti. Kisha fanya hivyo kwa sentensi ndefu zaidi. Kwa kawaida neno la kwanza linakuja kwa shida, lakini baada ya sekunde chache macho yanaanza kushika herufi za kioo: hiki ndicho mchezo unachofanyisha mazoezi, ila nyumbani.",
            },
            shot("Kusoma kwa Kioo", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Mwandiko wa kioo: kutoka Leonardo da Vinci hadi mchezo huu",
          blocks: [
            {
              t: "p",
              text: "Bingwa maarufu zaidi wa uandishi huu ni Leonardo da Vinci: alijaza madaftari yake kutoka kulia kwenda kushoto, kwa mwandiko wa kioo.",
            },
            {
              t: "table",
              head: ["Mchezo", "Maandishi yamegeuzwa vipi", "Upatikanaji"],
              rows: [
                ["**Kusoma Kichwa Chini**", "Juu chini", "Bure"],
                ["**Mchezo huu**", "Taswira ya kioo kutoka kushoto kwenda kulia", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Kwa watoto wanaojifunza kuandika, kuandika herufi na maneno kinyume ni jambo la kawaida na kwa kawaida huisha lenyewe. Kama una wasiwasi, zungumza na mtaalamu (mwalimu, mtaalamu wa matamshi au daktari): mchezo huu hausemi chochote kuhusu hilo.",
            },
          ],
        },
        {
          id: "vidokezo",
          h2: "Ili usome maandishi kama haya haraka zaidi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Anza upande wa kulia", text: "Tafuta mwanzo wa mstari na usome kwa vipande vya maneno mawili-matatu." },
                { title: "Tegemea maana", text: "Kama mada inaeleweka, maneno mengi unayakisia kutoka herufi zake za kwanza." },
                { title: "Usirudi nyuma", text: "Endelea kusoma: swali linahusu wazo kuu, si kila neno." },
              ],
            },
            {
              t: "cta",
              href: "/makala/kusoma-kwa-haraka",
              title: "Na maandishi ya kawaida unayasoma kwa kasi gani?",
              text: "Makala kuhusu kusoma kwa haraka: jinsi jicho linavyotembea kwenye mstari na kinachosaidia kweli.",
              button: "Soma makala",
            },
          ],
        },
      ],
      faq: [
        { q: "Kuna maana kufanya mazoezi ya aina hii?", a: "Ni njia ya kufurahisha ya kuufanya ujuzi uliozoeleka uwe mgumu tena; kwa mazoezi unasoma haraka zaidi. Hakuna ushahidi kwamba unaboresha kusoma au kufikiri kwa ujumla: uchukulie kama changamoto." },
        { q: "Inatofautianaje na kuandika hivyo?", a: "Ni pande mbili za kitu kimoja: unapoandika, unatumia mwandiko wa kioo kama Leonardo; hapa unasoma maandishi kama hayo." },
        { q: "Kusoma kinyume ni kitu kimoja?", a: "Karibu. Kusoma kinyume mara nyingi kunamaanisha kusoma maneno kutoka mwisho hadi mwanzo; hapa maandishi yote yako kama taswira ya kioo, yaani hata herufi zenyewe zimegeuzwa." },
        { q: "Michezo ya kusoma ni bure?", a: "«Kusoma Kichwa Chini» ni bure, na mchezo huu umejumuishwa kwenye usajili wa Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (mafumbo ya picha ya hesabu) ─────────────────────────
  {
    key: "mathmoji",
    slug: "mafumbo-ya-picha-hesabu",
    name: "Mathmoji",
    blurb: "Hesabu kwa picha: tafuta thamani ya kila alama na utatue mstari wa mwisho.",
    page: {
      title: "Mafumbo ya picha ya hesabu: maswali kwa emoji",
      description:
        "Mafumbo ya picha ya hesabu kwa watu wazima: tafuta namba iliyofichwa nyuma ya kila alama na utatue swali la mwisho. Mfano wenye jibu na mitego inayojulikana.",
      h1: "Mafumbo ya picha ya hesabu: mchezo wa «Mathmoji»",
      cluster: "mafumbo ya picha hesabu · hesabu za matunda · fumbo la emoji",
      lead:
        "Maswali kadhaa ambayo alama zinachukua nafasi ya namba. Tafuta thamani ya kila picha na utatue mstari wa mwisho. Mafumbo kama haya husambaa kwenye mitandao ya kijamii; kwenye programu ya Brainura mchezo unaitwa «Mathmoji».",
      howToPlay: [
        { title: "Tazama", text: "Kila alama inamaanisha namba fulani." },
        { title: "Tatua hatua kwa hatua", text: "Anza na swali lenye kisichojulikana kimoja, kisha weka thamani." },
        { title: "Jibu", text: "Tatua mstari wa mwisho na uchague jibu sahihi." },
      ],
      sections: [
        {
          id: "mfano",
          h2: "Mafumbo ya picha ya hesabu: mfano wenye jibu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Kuna aina moja tu ya alama, kwa hiyo tufaha moja ni **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + ndizi mbili = 18, kwa hiyo ndizi moja ni **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "mbinu",
          h2: "Mbinu ya hatua nne",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tafuta mstari rahisi zaidi", text: "Mstari wenye aina moja ya alama, au ambao tayari unajua mojawapo ya alama mbili." },
                { title: "Andika thamani", text: "Akilini au kwenye karatasi: 🍎 = 10. Usitegemee hisia." },
                { title: "Weka thamani", text: "Weka thamani uliyoipata kwenye mistari mingine: sasa kila mmoja una kisichojulikana kimoja pungufu." },
                { title: "Soma tena mstari wa mwisho", text: "Kabla ya kuchagua jibu, kagua alama za hesabu, idadi ya picha na kinachoulizwa." },
              ],
            },
            {
              t: "p",
              text: "Hii ni njia ileile ya mfumo wa milinganyo wa shuleni; ila badala ya x na y kuna matunda na wanyama. Anayeenda hatua kwa hatua anakosea mara chache sana kuliko anayekisia kwa macho.",
            },
          ],
        },
        {
          id: "mitego",
          h2: "Jinsi ya kuepuka mitego ya hesabu za matunda",
          blocks: [
            {
              t: "p",
              text: "Majibu yasiyo sahihi si ya bahati: yamechukuliwa kutoka makosa ya kawaida. Jibu linaloonekana rahisi mno linafaa kukaguliwa:",
            },
            {
              t: "ul",
              items: [
                "**alama iliyochanganywa**: kusoma − badala ya +;",
                "**kizidisho kilichosahaulika**: kuhesabu alama mara moja badala ya mara mbili;",
                "jibu **zaidi kwa moja au pungufu kwa moja**;",
                "**thamani zilizochanganywa** za alama mbili.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Katika baadhi ya mafumbo swali ni kinyume: unaulizwa thamani ya alama au alama ya hesabu inayokosekana kwenye swali. Kwanza soma kinachoulizwa, kisha hesabu.",
            },
          ],
        },
        {
          id: "mitandao",
          h2: "Kwa nini mafumbo haya yanasambaa sana?",
          blocks: [
            {
              t: "p",
              text: "Maswali kama haya yanaonekana kama utani, lakini ni aljebra halisi: kila alama ni kigeugeu, na suluhisho ni njia ileile ya kuweka thamani ya shuleni. Picha rahisi na mstari wa mwisho wa ujanja: ndiyo sababu yanasambazwa na jibu lake linazua mabishano.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ni lazima ujue hesabu vizuri?", a: "Hapana. Maswali ni rahisi; ugumu uko kwenye kusoma kwa makini na mantiki ya hatua kwa hatua." },
        { q: "Haya ni mafumbo ya watoto?", a: "Viwango vya kwanza vinapitwa na kila mtu, kisha yanakuja mafumbo ya ujanja zaidi yaliyotengenezwa kwa watu wazima: majibu-mtego na maswali ya kinyume." },
        { q: "«Mathmoji» ni bure?", a: "Huu ni mchezo wa Premium, umejumuishwa kwenye usajili wa Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kufuatilia Mistari (line tracing) ─────────────────────────
  {
    key: "line-tracing",
    slug: "kufuatilia-mistari",
    name: "Kufuatilia Mistari",
    blurb: "Fuata mstari mmoja kwa macho kati ya mistari iliyochanganyika na utafute unapoishia.",
    page: {
      title: "Kufuatilia mistari: mazoezi ya kuona kwa watu wazima",
      description:
        "«Kufuatilia Mistari» (line tracing): fuata mstari mmoja kwa macho tu kati ya mistari iliyochanganyika na utafute unapoishia. Mazoezi ya kuona na umakini kwa watu wazima.",
      h1: "Kufuatilia mistari: fuata mstari mmoja kwa macho",
      cluster: "kufuatilia mistari · line tracing · utambuzi wa kuona",
      lead:
        "Kushoto kuna tarakimu, kulia herufi, na katikati fundo la mistari inayokatana. Hapa kazi ni hii: fuata mstari mmoja kwa macho tu na ugusa herufi unapoishia. Hii si kazi ya mistari ya chekechea: kuna makutano kumi na kumi na kipima muda.",
      howToPlay: [
        { title: "Tafuta mwanzo", text: "Chini ya fundo inaonekana tarakimu. Tafuta mstari wake upande wa kushoto." },
        { title: "Fuata kwa macho", text: "Fuata mstari bila kidole, ukipita makutano yote." },
        { title: "Gusa mwisho", text: "Gusa herufi ambayo mstari unaishia." },
        { title: "Kua", text: "Kwenye viwango vya juu kuna mistari, makutano na mizunguko mingi zaidi." },
      ],
      sections: [
        {
          id: "asili",
          h2: "Wazo hili linatoka wapi?",
          blocks: [
            {
              t: "p",
              text: "Mchezo unategemea kazi kutoka tafiti za kuona na umakini — **jaribio la Groffman la kufuatilia kwa macho**: unafuata mstari kwenye fundo kwa macho, bila kutumia kidole. Macho lazima yabaki kwenye njia moja wakati mistari mingine kumi na kumi inajaribu kuvuruga umakini.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Jaribu kwenye karatasi",
              text: "Kwa kalamu chora mistari mitano mirefu iliyopinda inayokatana mara nyingi iwezekanavyo, andika tarakimu kushoto na herufi kulia, kisha mwombe mtu aseme kwa macho tu mstari namba 3 unaishia wapi. Kisha badilishaneni. Utaona mara moja kwamba makutano makali ndiyo sehemu ngumu zaidi: hata kwenye mchezo, makosa mengi yako hapo.",
            },
            shot("Kufuatilia Mistari", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "vidokezo",
          h2: "Jinsi ya kutoupoteza mstari",
          blocks: [
            {
              t: "ul",
              items: [
                "**Punguza kasi kwenye makutano.** Makosa mengi hutokea pale mistari miwili inapogusana kwa pembe kali. Kabla ya kuendelea, kagua mstari unaelekea wapi.",
                "**Bila mkono.** Kwa kidole ni rahisi zaidi, ndiyo maana mchezo huu ni wa macho yako.",
                "**Umeupoteza mstari? Anza upya.** Badala ya kubahatisha katikati ya fundo, rudi mwanzo.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Zoezi jingine la macho peke yake",
              text: "Jedwali la Schulte: tafuta namba kutoka 1 hadi 25 kwa mpangilio kwa kuona kwa pembeni.",
              button: "Jaribu mtandaoni",
            },
          ],
        },
      ],
      faq: [
        { q: "Zoezi hili linakuza nini?", a: "Ni mazoezi ya utambuzi wa kuona: kufuata mstari mmoja kati ya mistari inayovuruga kunahitaji misogeo ya macho ya kufuatilia na umakini wa kuchagua. Kama kwenye kila mchezo wa ubongo, unaimarika hasa ndani ya mchezo wenyewe." },
        { q: "Kwa nini nisifuate mstari kwa kidole?", a: "Kwa kidole ni rahisi zaidi: macho yakiteleza, kidole kinashika mahali. Lengo ni kushika njia kwa macho tu." },
        { q: "Hii ni kazi ya mistari ya watoto (line tracing worksheets)?", a: "Karatasi za mazoezi ya kuona za chekechea zinafanyisha mazoezi kitu kingine. Mchezo huu ni wa watu wazima: mistari kumi na kumi inayokatana, mizunguko na kipima muda." },
        { q: "Mchezo huu ni bure?", a: "Ndiyo, ni mmoja wa michezo ya bure ya programu ya Brainura, bila matangazo." },
      ],
      updated: U,
    },
  },
];
