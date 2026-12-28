// Страницы игр на isiZulu (27.12.2026, набор как у af: без «зеркального чтения» — текстов на зулу нет).
// Ядра — docs/growth/seo/pages/games/<key>.zu.md (репо приложения). Механика как на английских страницах.
// 🔒 В приложении языка zu нет: рядом с зулусским названием игры даём английское — так она подписана в приложении.
// Обращение «wena»; деление «÷»; число после существительного с согласователем (imidlalo engu-28, amaleveli angu-…).

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-27";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Название игры часто совпадает с главным ключом — в alt/подписи не повторяем (плотность на короткой странице).
  alt: "Isithombe-skrini somdlalo kuhlelo lokusebenza lwe-Brainura",
  caption: "Umdlalo ubukeka kanje ku-Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Интерфейс английский (зулу в приложении нет).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Umdlalo we-Premium",
  text: "Imidlalo ye-Premium iyingxenye yokubhaliselwe kwe-Premium.",
};

/** Адреса тестов на зулу (теста скорости чтения нет). */
export const T = {
  memory: "/izivivinyo/ukuhlolwa-kwenkumbulo",
  reaction: "/izivivinyo/isivinini-sokusabela",
  schulte: "/izivivinyo/ithebula-le-schulte",
  stroop: "/izivivinyo/uvivinyo-lwe-stroop",
};

export const ZU_GAMES: LocalizedGame[] = [
  // ───────────────────────── Ama-anagram ─────────────────────────
  {
    key: "anagrams",
    slug: "ama-anagram",
    name: "Ama-anagram",
    blurb: "Yakha amagama ngezinhlamvu ezixubekile ngaphambi kokuba isikhathi siphele.",
    page: {
      title: "Ama-anagram: yakha amagama ngezinhlamvu",
      description:
        "Ama-anagram ngesiZulu: yakha amagama ngezinhlamvu ezixubekile ngenkathi isikhathi sihamba. Dlala khona lapha, ufunde amaleveli nendlela yokuxazulula.",
      h1: "Ama-anagram: umdlalo wokwakha amagama ngezinhlamvu",
      cluster: "ama-anagram · amagama ngezinhlamvu · imidlalo yamagama",
      lead:
        "Uthola izinhlamvu ezixubekile bese uthola igama elicashe kuzo ngaphambi kokuba isikhathi siphele. I-anagram ngayinye ithatha isikhashana nje, kodwa kunzima ukuyeka. Kuleli khasi udlala ngamagama esiZulu.",
      howToPlay: [
        { title: "Buka", text: "Bheka izinhlamvu ezixubekile uthole igama eziyakhayo." },
        { title: "Thayipha", text: "Thayipha impendulo uyiqinisekise." },
        { title: "Usizo", text: "Emalevelini angu-50 okuqala ungacela inkomba." },
        { title: "Shesha", text: "Igama ngalinye linesikhathi salo. Xazulula amaningi ngangokunokwenzeka." },
      ],
      sections: [
        {
          id: "amaleveli",
          h2: "Umdlalo uba nzima kanjani",
          blocks: [
            {
              t: "table",
              head: ["Ileveli", "Amagama", "Okushintshayo"],
              rows: [
                ["1–10", "Amagama alula ansuku zonke", "Cishe umzuzu owodwa ngegama"],
                ["11–30", "Aphakathi nendawo", "Isikhathi esincane"],
                ["31–40", "Anzima", "Isikhathi esincane nakakhulu"],
                ["41–50", "Anzima", "**Izinhlamvu ezengeziwe** ezingezona ezegama"],
                ["51+", "Anzima", "Izinhlamvu ezengeziwe, **akukho zinkomba**, phezulu ngaphansi kwemizuzwana engu-20"],
              ],
            },
            {
              t: "p",
              text: "Kusukela kuleveli 41 akudingeki usebenzise zonke izinhlamvu ozibonayo, futhi kusukela ku-51 alusekho usizo. Lokho kuguqula umdlalo wamagama ozolile ube uvivinyo lwangempela lwamagama owaziyo.",
            },
            shot("Anagrams", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "ushesha-kanjani",
          h2: "Ama-anagram ngesiZulu: amaqhinga amane",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Funa isiqalo segama", text: "Amabizo esiZulu aqala ngo-UM-, IN-, ISI-, AMA-, UKU- noma U-. Sithole usibeke eceleni: okusele yisiqu esifushane." },
                { title: "Cabanga ngamalunga", text: "Amalunga esiZulu avame ukuphela ngonkamisa: I-NYO-NI, U-MFU-LA. Hlanganisa ongwaqa nonkamisa." },
                { title: "Bheka ongwaqa abahamba ndawonye", text: "HL, DL, NG, NK, KH, TH, PH, SH no-NTS kuvame ukuhlangana. Zama ukuzibeka phakathi egameni." },
                { title: "Zisho ngokuzwakalayo", text: "Izinhlamvu ozisho ngokulandelana okusha ziveza igama ngokushesha kunokuzigqolozela." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Isibonelo",
              text: "**LODLAMU** → beka u-UM- eceleni → kusala L, O, D, L, A → **DLALO** → UM + DLALO = **UMDLALO**.",
            },
          ],
        },
        {
          id: "kungani",
          h2: "Kungani kumnandi ukwakha amagama ngezinhlamvu",
          blocks: [
            {
              t: "p",
              text: "Ukuhlela izinhlamvu kukuphoqa ukuba ufune igama ngendlela engavamile: hhayi usuka encazelweni uya egameni, kodwa usuka ezinhlamvini uya egameni elicashe kuzo. Yilokho kufuna okwenza umzuzwana wokulithola ube mnandi kangaka.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Ukudlala njalo kwenza usheshe ukubona amaqoqo ezinhlamvu namagama. Kungumkhuba omuhle, hhayi umuthi: ngokocwaningo ngokuqeqesha ubuchopho, ukuthuthuka kuhlala ikakhulu emsebenzini ozijwayezwayo.",
            },
          ],
        },
      ],
      faq: [
        { q: "Iyini i-anagram?", a: "Yigama elakhiwe ngokuhlela kabusha izinhlamvu zelinye igama, uhlamvu ngalunye lusetshenziswa kanye. Isibonelo “imali” no-“ilima”: izinhlamvu ezifanayo, amagama amabili ahlukene." },
        { q: "Ingabe sikhona isikhathi esinqunyiwe?", a: "Yebo. Igama ngalinye linesikhathi salo: cishe umzuzu emalevelini alula, nangaphansi kwemizuzwana engu-20 kwaphezulu." },
        { q: "Ngingadlala manje?", a: "Yebo. Kuleli khasi kunomdlalo wemizuzwana engu-60 ngamagama esiZulu: yakha amagama amaningi ngangokunokwenzeka." },
        { q: "Umdlalo ukhona ngesiZulu nakuhlelo lokusebenza?", a: "Okwamanje cha: ku-Brainura umdlalo “Anagrams” usebenzisa amagama esiNgisi noma ezinye izilimi ezikhona kuhlelo lokusebenza. Amagama esiZulu udlala ngawo kuleli khasi." },
        { q: "Umahhala?", a: "Yebo, u-“Anagrams” ungomunye wemidlalo yamahhala ye-Brainura, ngaphandle kwezikhangiso." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Fanisa Amakhadi ─────────────────────────
  {
    key: "card-match",
    slug: "umdlalo-wenkumbulo",
    name: "Fanisa Amakhadi",
    blurb: "Vula amakhadi amabili ngesikhathi uthole wonke amapheya afanayo.",
    page: {
      title: "Umdlalo wenkumbulo: thola amakhadi afanayo (memory game)",
      description:
        "Umdlalo wenkumbulo wabantu abadala (memory game): khumbula amakhadi, vula amabili ngesikhathi uthole amapheya. Dlala mahhala khona lapha, ufunde namacebiso.",
      h1: "Umdlalo wenkumbulo wabantu abadala: Fanisa Amakhadi",
      cluster: "umdlalo wenkumbulo · memory game · fanisa amakhadi",
      lead:
        "Umdlalo wenkumbulo owaziwa yiwo wonke umuntu: ubona amakhadi evuliwe imizuzwana embalwa, bese uvula amabili ngesikhathi ufune wonke amapheya ngamaphutha ambalwa. Ungadlala khona manje kuleli khasi; ku-Brainura umdlalo ubizwa ngo-“Card Match”.",
      howToPlay: [
        { title: "Khumbula", text: "Ekuqaleni wonke amakhadi avuliwe isikhashana. Khumbula amaningi ngangokunokwenzeka." },
        { title: "Vula amabili", text: "Amakhadi ayavalwa. Thepha amabili ukuze uwavule." },
        { title: "Ipheya noma inkomba", text: "Uma efana, ahlala evuliwe. Uma engafani, ayavaleka futhi, kodwa manje wazi izindawo ezimbili ngaphezulu." },
        { title: "Qeda ibhodi", text: "Thola wonke amapheya ngamaphutha ambalwa: amaphutha ambalwa, umphumela ongcono." },
      ],
      sections: [
        {
          id: "amaleveli",
          h2: "Amabhodi akhula kanjani",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "amapheya: kusukela ku-4×4 kuya ku-8×8" },
                { value: "3 s → 1 s", label: "sokukhumbula ngaphambi kokuba amakhadi avalwe" },
                { value: "Mahhala", label: "kuhlelo lokusebenza, azikho izikhangiso" },
              ],
            },
            {
              t: "table",
              head: ["Ibhodi", "Amapheya", "Okudingayo"],
              rows: [
                ["**4×4**, ileveli 1", "8", "Kulula ukukhumbula amakhadi."],
                ["Amabhodi aphakathi", "ayanda kancane kancane", "Khumbula amakhadi ambalwa ngokuqinisekile kunawo wonke ngokufiphele."],
                ["**8×8**, amaleveli aphezulu", "32", "Isu: buka umugqa ngomugqa ugcine ikhadi ngalinye olibonile."],
              ],
            },
            {
              t: "p",
              text: "Ileveli ilandela umphumela wakho: uma wenza kahle iyakhuphuka, ngosuku olubi yehla kancane. Emabhodini amakhulu ungavuli noma yiliphi ikhadi uma usulazi ipheya eliqinisekile.",
            },
            shot("Card Match", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "amacebiso",
          h2: "Amacebiso: ukhumbula kanjani amakhadi amaningi",
          blocks: [
            {
              t: "ul",
              items: [
                "**Ambalwa, kodwa aqinisekile.** Khumbula umugqa owodwa noma ikhona elilodwa ngenkathi amakhadi evuliwe. Ozama ukubamba lonke ibhodi uvame ukungakhumbuli lutho ngokuqinisekile.",
                "**Faka okubonayo emagameni.** U-“ikati, phezulu kwesokunxele” owusho ekhanda uhlala isikhathi eside kunesithombe sodwa.",
                "**Qala ngemiphetho.** Amakhona nemiphetho kulula ukukukhumbula kunezikwele eziphakathi nebhodi elikhulu.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Iqhinga “lepheya lamahhala”",
              text: "Alikho ipheya olaziyo? Qala uvule **ikhadi elisha** ongakaliboni. Uma lifana nalelo olikhumbulayo, ipheya ngelakho.",
            },
          ],
        },
        {
          id: "luqeqesha-ini",
          h2: "Umdlalo wenkumbulo uqeqesha ini?",
          blocks: [
            {
              t: "p",
              text: "Udinga ikakhulu **inkumbulo yokusebenza yokubona**: isitoreji sesikhashana sokuthi into ibibukeka kanjani nokuthi ibikuphi. Iphutha ngalinye lengeza ikhadi nendawo okufanele ukugcine uze uthole ipheya.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Imidlalo enjena ithuthukisa inkumbulo yakho empilweni yansuku zonke.",
                  fact: "Ukuzijwayeza kuthuthukisa ngokuthembekile amaphuzu akho emdlalweni; ubufakazi bokuthi lokho kudlulela enkumbulweni yansuku zonke cishe abukho.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Ungakanani umthamo wenkumbulo yakho?",
              text: "Yenza ukuhlolwa kwenkumbulo kwamahhala: izinombolo, izinombolo ngokuhlehla noma igridi.",
              button: "Hlola inkumbulo",
            },
          ],
        },
      ],
      faq: [
        { q: "Udlalwa kanjani umdlalo wenkumbulo?", a: "Wonke amakhadi avaliwe. Ngomzamo ngamunye uvula amabili: uma efana uthatha ipheya; uma engafani uyawavala ukhumbule ukuthi abekuphi. Umdlalo uphela uma onke amapheya etholakele." },
        { q: "Ubafanele abantu abadala?", a: "Yebo: kuyindlela elula nemnandi yokuvivinya inkumbulo yakho yokubona, futhi amabhodi amakhulu ayinselelo nakubadlali abanolwazi. Lindela ukuthuthuka emdlalweni uqobo; ucwaningo aluqinisekisi izithembiso zenkumbulo engcono empilweni yansuku zonke." },
        { q: "Mangaki amakhadi?", a: "Ku-Brainura umdlalo uqala ngamakhadi angu-16 (amapheya angu-8), emalevelini aphezulu kuba ngu-64 (amapheya angu-32)." },
        { q: "Umahhala?", a: "Yebo. Ungomunye wemidlalo engu-13 yamahhala ye-Brainura, ngaphandle kwezikhangiso. Kuleli khasi nakhona udlala mahhala." },
        { q: "Iliphi isu elihle kakhulu?", a: "Khumbula kahle izindawo ezimbalwa ngenkathi amakhadi evuliwe, vula amakhadi amasha ngaphambi kokuqagela, uthathe ipheya olaziyo ngokushesha. Emabhodini amakhulu isu lihlula inhlanhla." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Hlanganisa Izinombolo) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "umdlalo-we-2048",
    name: "Hlanganisa Izinombolo",
    blurb: "Hambisa amathayela, hlanganisa izinombolo ezifanayo ufike phezulu ngangokunokwenzeka.",
    page: {
      title: "Umdlalo we-2048: imithetho, isu namacebiso",
      description:
        "Dlala u-2048 khona lapha: umdlalo usebenza kanjani, amathayela ahlangana kanjani nesu lekhona eliwinayo. Akunasikhathi esinqunyiwe futhi azikho izikhangiso.",
      h1: "Umdlalo we-2048: imithetho, isu nerekhodi",
      cluster: "umdlalo we-2048 · 2048 game · isu le-2048",
      lead:
        "Ku-2048 uhambisa wonke amathayela kanyekanye, izinombolo ezifanayo zihlangane zibe yisamba sazo, umgomo kube ithayela elikhulu ngangokunokwenzeka ngaphambi kokuba ibhodi ligcwale. Isu elibaluleke kakhulu lilula: gcina ithayela elikhulu kunawo wonke ekhoneni.",
      howToPlay: [
        { title: "Hambisa", text: "Ngezinkinobho zemicibisholo noma ngokuswayipha uhambisa wonke amathayela ohlangothini olulodwa." },
        { title: "Hlanganisa", text: "Amathayela amabili afanayo ashayisanayo aba yithayela elilodwa eliphindwe kabili: 2 + 2 = 4, 4 + 4 = 8, njalo njalo." },
        { title: "Ithayela elisha", text: "Ngemva komnyakazo ngamunye kuvela ithayela elincane esikweleni esingenalutho." },
        { title: "Phezulu njalo", text: "Umdlalo uphela uma kungasekho mnyakazo ongashintsha ibhodi. Umphumela wakho yithayela elikhulu kunawo wonke." },
      ],
      sections: [
        {
          id: "amaphuzu",
          h2: "Amaphuzu nezinkanyezi ku-Brainura",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "ithayela le-★" },
                { value: "512", label: "ithayela le-★★" },
                { value: "1024", label: "ithayela le-★★★" },
              ],
            },
            {
              t: "p",
              text: "Ku-Brainura umdlalo ubizwa ngo-“Merge Numbers” futhi awunawo amaleveli: iphazili iyafana njalo, ubunzima busebhodini uqobo. **Akunasikhathi esinqunyiwe nomkhawulo wemnyakazo**, ngakho lona ngumdlalo ozolile. Uklomelisa ocabanga imnyakazo embalwa ngaphambili, hhayi oshesha ngezandla.",
            },
            shot("Merge Numbers", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "isu",
          h2: "Isu le-2048: uwina kanjani",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Khetha ikhona", text: "Gcina ithayela elikhulu kunawo wonke lapho. Cishe yonke imidlalo emihle yakhiwa ekhoneni, izinombolo ezinkulu zilandele uhlangothi olulodwa." },
                { title: "Sebenzisa izinhlangothi ezimbili noma ezintathu", text: "Kwesinye isikhathi uphoqeka ukuphuma ekhoneni: khona-ke ithayela elincane lingathatha indawo yelikhulu." },
                { title: "Gcina umugqa ugcwele", text: "Uma umugqa wamathayela amakhulu uhlala ugcwele, ukuhambisa eceleni akuphazamisi ukuhleleka." },
                { title: "Hlanganisa amancane kusenesikhathi", text: "Amathayela angu-2 no-4 asalayo agcwalisa ibhodi ngokushesha aqede umdlalo." },
              ],
            },
            {
              t: "compare",
              good: { title: "Yenza", items: ["Yakha umugqa owehlayo ohlangothini olulodwa", "Cabanga umnyakazo owodwa ngaphambili", "Susa amathayela amancane kusenesikhathi"] },
              bad: { title: "Gwema", items: ["Ukuhambisa ezinhlangothini zone zozine", "Ukukhipha ithayela elikhulu ekhoneni", "Ukuvumela amathayela amancane anqwabelane"] },
            },
          ],
        },
        {
          id: "isibonelo",
          h2: "Amathayela ahlangana kanjani: isibonelo",
          blocks: [
            {
              t: "table",
              head: ["Umnyakazo", "Umugqa ebhodini", "Okwenzekayo"],
              rows: [
                ["Ekuqaleni", "2 · 2 · 4 · 8", "Amathayela amane emugqeni owodwa"],
                ["Kwesokunxele", "4 · 4 · 8 · —", "Amabili angu-2 aba ngu-4, amanye ayashelela"],
                ["Futhi kwesokunxele", "8 · 8 · — · —", "Amabili angu-4 aba ngu-8"],
                ["Futhi kwesokunxele", "16 · — · — · —", "Amabili angu-8 aba ngu-16"],
              ],
              note: "Ithayela lihlangana kanye kuphela ngomnyakazo ngamunye, yingakho lolu chungechunge ludinga imnyakazo emithathu.",
            },
          ],
        },
        {
          id: "umlando",
          h2: "Umdlalo we-2048 waqala kanjani",
          blocks: [
            {
              t: "p",
              text: "Imidlalo yamathayela ahlanganayo yaduma kakhulu ngo-2014, ngemva komdlalo wewebhu onekhodi evulekile owawunomgomo wethayela elingu-2048, ugqugquzelwe yimidlalo yamafoni eyayikhona ngaphambili. Imithetho uyifunda ngemizuzwana, kodwa ukuhlela kujulile ngendlela emangazayo.",
            },
          ],
        },
      ],
      faq: [
        { q: "Umdlalo “Merge Numbers” uyafana no-2048?", a: "Imithetho iyafana: hambisa, hlanganisa izinombolo ezifanayo, ungavumeli ibhodi ligcwale. Ku-Brainura uthola izinkanyezi ngamathayela angu-256, 512 no-1024, hhayi ngelingu-2048 kuphela." },
        { q: "Ingabe sikhona isikhathi esinqunyiwe?", a: "Cha. Akunasikhathi nomkhawulo wemnyakazo: ungacabanga ngokuthula ngomnyakazo ngamunye." },
        { q: "Lithini irekhodi le-2048?", a: "Ithayela elingu-2048 lingumgomo odumile nje: ngesu elihle lekhona ibhodi lifika ezinombolweni eziphakeme kakhulu, abadlali abanolwazi bafika ku-4096 naku-8192. Ku-Brainura kubalwa irekhodi lakho." },
        { q: "Ungawina kanjani?", a: "Gcina ithayela elikhulu ekhoneni, yakha umugqa owehlayo ngakulolo hlangothi, ugweme imnyakazo ekhipha ithayela elikhulu ekhoneni." },
        { q: "Umahhala?", a: "Yebo, umahhala ku-Brainura futhi azikho izikhangiso. Kuleli khasi nakhona udlala u-2048 ngokushesha." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku",
    name: "Sudoku",
    blurb: "I-9×9 evamile, i-sudoku enama-diagonal ne-sudoku yezinombolo ezihlukaniseka nezingahlukaniseki ngo-2.",
    page: {
      title: "I-sudoku: imithetho nezindlela ezintathu zokuyixazulula",
      description:
        "I-sudoku idlalwa kanjani: imithetho ngesiZulu, izindlela ezintathu eziwusizo kakhulu zokuyixazulula namaleveli. I-sudoku engenazikhangiso ku-Brainura.",
      h1: "I-sudoku: imithetho nezindlela ezintathu ezibalulekile",
      cluster: "sudoku · imithetho ye-sudoku · sudoku online",
      lead:
        "Imithetho ye-sudoku ilula: gcwalisa umugqa ngamunye, ikholomu ngayinye nebhokisi ngalinye elingu-3×3 ngezinombolo 1–9 ngaphandle kokuphinda. Qala ezikweleni ezingena inombolo eyodwa kuphela, bese ufuna izinombolo ezisele nendawo eyodwa ebhokisini lazo: amaphazili amaningi axazululeka kanjalo.",
      howToPlay: [
        { title: "Gcwalisa igridi", text: "Umugqa ngamunye, ikholomu nebhokisi elingu-3×3 kunezinombolo 1–9." },
        { title: "Ungaphindi", text: "Inombolo ayikwazi ukuvela kabili emugqeni, kukholomu noma ebhokisini." },
        { title: "Ngendlela yakho", text: "Qala ngesikwele bese ukhetha inombolo, noma qala ngenombolo bese ukhetha izikwele. Iphaneli yezinombolo ingaphansi kwegridi." },
        { title: "Amanothi nokuhlehlisa", text: "Bhala okungenzeka, uhlehlise noma yimuphi umnyakazo. Inombolo engalungile iyasuka egridini." },
      ],
      sections: [
        {
          id: "ukuxazulula",
          h2: "Uyixazulula kanjani i-sudoku: izindlela ezintathu",
          blocks: [
            {
              t: "table",
              head: ["Indlela", "Isebenza kanjani"],
              rows: [
                ["**Inombolo enendawo eyodwa**", "Bheka inombolo eyodwa ngesikhathi. Uma u-7 engangena endaweni eyodwa kuphela ebhokisini, yindawo yakhe leyo, noma ngabe leso sikwele sinezinye izinketho."],
                ["**Isikwele esinenombolo eyodwa**", "Uma kusele inombolo eyodwa kuphela engangena esikweleni, yibhale."],
                ["**Amabili ahambisanayo**", "Izikwele ezimbili emugqeni ezingena izinombolo ezimbili ezifanayo kuphela: susa lezo zinombolo kwezinye izikwele zomugqa."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Icebiso lezinye izinhlobo",
              text: "Kweyama-diagonal, imigqa emibili enqamula ekhoneni iyimigqa eyengeziwe: yihlole ngendlela efanayo. Kweyezinombolo ezihlukanisekayo nezingahlukaniseki ngo-2, uphawu lwesikwele lunciphisa izinketho cishe ngengxenye ngisho ungakaqali.",
            },
          ],
        },
        {
          id: "izinhlobo",
          h2: "Izinhlobo namaleveli: kusukela kokulula kuya kokunzima",
          blocks: [
            {
              t: "table",
              head: ["Ileveli", "Iphazili", "Okushintshayo"],
              rows: [
                ["1–10", "Evamile", "Izinombolo ezinikeziwe ezingu-46, akunasikhathi: ukubukisisa kwanele"],
                ["11–30", "Evamile", "Izinombolo ezinikeziwe ezimbalwa, kungena isikhathi esinqunyiwe"],
                ["31–50", "**Ama-diagonal**", "Nama-diagonal amabili amakhulu anezinombolo 1–9"],
                ["51+", "**Ezihlukaniseka nezingahlukaniseki ngo-2**", "Isikwele ngasinye esingenalutho sinophawu lohlobo lwenombolo"],
                ["Aphezulu kakhulu", "Okuxubile", "Izinhlobo ziyashintshana, izinombolo ezinikeziwe zidlula kancane kwezingamashumi amabili"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "izikhangiso, nhlobo" },
                { value: "1", label: "isixazululo ngephazili, sitholakala ngokucabanga" },
                { value: "Mahhala", label: "omunye wemidlalo engu-13 yamahhala" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "kungani",
          h2: "Le phazili isiza ngani?",
          blocks: [
            {
              t: "p",
              text: "Ayidingi izibalo, idinga ukucabanga kuphela: inombolo ngayinye oyibhalayo iyisiphetho esincane. Kuyindlela ezolile neheha yokugxila imizuzu embalwa. Njengakuwo wonke amaphazili, inzuzo ihlala ikakhulu emdlalweni uqobo; akufakazelwe ukuthi idlulela kwamanye amakhono. Uma ufuna engenazikhangiso futhi enamanothi, ikhona ku-Brainura.",
            },
            {
              t: "callout",
              kind: "note",
              text: "I-killer sudoku nezindlela ezifana ne-X-wing zingezamagatsha anzima kakhulu. Ngokuvamile ufika kude ngezindlela ezintathu ezingenhla.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ithini imithetho ye-sudoku?", a: "Igridi engu-9×9 ihlukaniswe ngamabhokisi ayisishiyagalolunye angu-3×3. Emugqeni ngamunye, kukholomu ngayinye nasebhokisini ngalinye, inombolo ngayinye kusuka ku-1 kuya ku-9 kufanele ivele kanye nje." },
        { q: "Ngiyixazulula kanjani ngokushesha?", a: "Qala ugcwalise izikwele ezinenketho eyodwa, bese ubheka inombolo ngenombolo ukuthi ikuphi lapho ingena endaweni eyodwa. Amanothi akonga ukuthi ukhumbule izinketho, inkinobho yokuhlehlisa isusa ukwesaba amaphutha." },
        { q: "Ikhona i-sudoku engenazikhangiso?", a: "I-Brainura ayinazo izikhangiso. I-Sudoku imahhala, njengeminye imidlalo engu-12; i-Premium ivula yonke eminye kwengu-28." },
        { q: "Iyini i-sudoku enama-diagonal?", a: "Uhlobo lapho, ngaphezu kwemigqa, amakholomu namabhokisi, nama-diagonal amabili amakhulu enenombolo ngayinye 1–9 kanye nje." },
        { q: "Iphazili ngayinye inesixazululo?", a: "Yebo, ngayinye inesixazululo esisodwa ncamashi, futhi usithola ngokucabanga." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Amaqembu Amagama ─────────────────────────
  {
    key: "word-groups",
    slug: "imidlalo-yamagama",
    name: "Amaqembu Amagama",
    blurb: "Hlukanisa amagama asebhodini abe ngamaqembu afihliwe.",
    page: {
      title: "Imidlalo yamagama: thola amaqembu afihliwe",
      description:
        "Imidlalo yamagama yabantu abadala: hlukanisa amagama angu-16 abe ngamaqembu afihliwe, uqaphele amagama anezincazelo ezimbili. Imithetho, izibonelo namasu.",
      h1: "Imidlalo yamagama: Amaqembu Amagama",
      cluster: "imidlalo yamagama · word games · amaqembu amagama",
      lead:
        "Igama ngalinye elisebhodini lingelelinye iqembu elifihliwe, umsebenzi wakho ukuwathola wonke. Kunogibe: amanye amagama abukeka engena emaqenjini amabili ngesikhathi esisodwa. Ku-Brainura umdlalo ubizwa ngo-“Word Groups”.",
      howToPlay: [
        { title: "Buka ibhodi", text: "Igama ngalinye lingelelinye iqembu elifihliwe." },
        { title: "Khetha iqembu", text: "Thepha amagama eqembu. Iqembu liyavaleka uma ukhetha igama lokugcina." },
        { title: "Iphutha?", text: "Ukukhetha okungalungile kukhanya bomvu bese kusulwa." },
        { title: "Amaleveli aphezulu", text: "Kamuva kungena amagama angenaqembu, izigaba ezisondelene nesikhathi esinqunyiwe." },
      ],
      sections: [
        {
          id: "ubunzima",
          h2: "Ubunzima buvelaphi: izingibe nezigaba ezisondelene",
          blocks: [
            { t: "p", text: "Lapha ubunzima abukhuli ngenani lamagama, bukhula **ngezingibe**:" },
            {
              t: "ul",
              items: [
                "**Amagama anezincazelo ezimbili** angena ngokukholekayo ezigabeni ezimbili ebhodini elifanayo.",
                "**Izigaba ezisondelene** lapho izincazelo cishe zidibana.",
                "**Amagama engeziwe** angewona awaliphi iqembu.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Iqembu elisobala livame ukuba ugibe",
              text: "Qala ufune iqembu elingenawo amagama angabazisayo, ugcine lelo elikuhehayo ekugcineni.",
            },
            shot("Word Groups", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "izibonelo",
          h2: "Izibonelo zamagama anezincazelo ezimbili",
          blocks: [
            {
              t: "table",
              head: ["Igama", "Amaqembu elingangena kuwo"],
              rows: [
                ["**INYANGA**", "Okusesibhakabhakeni, noma abelaphi"],
                ["**ITHANGA**", "Imifino, noma izitho zomzimba"],
                ["**IKHANDA**", "Izitho zomzimba, noma indawo yebutho lenkosi"],
                ["**UMUTHI**", "Izihlahla, noma okokwelapha"],
              ],
              note: "Amagama ayizibonelo, awaveli ebhodini langempela: abonisa ukuthi incazelo ephindwe kabili iba kanjani ugibe.",
            },
          ],
        },
        {
          id: "ukuxazulula",
          h2: "Amasu okuxazulula imidlalo yamagama",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Thola amagama acacile", text: "Igama elinencazelo eyodwa liveza isigaba salo ngokuqinisekile." },
                { title: "Funa izincazelo ezimbili", text: "Amagama angena ezihlokweni ezimbili yiwona azingibe." },
                { title: "Bala", text: "Uma iqembu linegama elilodwa ngaphezulu, elinye lawo ngelelinye iqembu." },
                { title: "Okunzima ekugcineni", text: "Uma konke okunye sekusendaweni yakho, lelo eligcine livame ukuzixazulula." },
              ],
            },
          ],
        },
        {
          id: "izilimi",
          h2: "Ulimi ngalunye lunamagama alo",
          blocks: [
            {
              t: "p",
              text: "Amagama omdlalo akahunyushwa. Ulimi ngalunye olukuhlelo lokusebenza lunamagama nezigaba ezihlanganiselwe lona, ngoba izingibe ezinhle zisebenza olimini olulodwa kuphela: ukudlala ngamagama akuvamile ukusinda ekuhunyushweni. IsiZulu asikabi khona kuhlelo lokusebenza, ngakho okwamanje udlala ngesiNgisi noma ngolunye ulimi olukhethile.",
            },
          ],
        },
      ],
      faq: [
        { q: "Uyini umdlalo wamaqembu amagama?", a: "Umdlalo lapho amagama ahlanganiswa yincazelo: isigaba, isihloko noma isici abanaso bonke. Uhlukanisa amagama asebhodini abe ngamaqembu okuyiwo awo." },
        { q: "Kungani igama lingena emaqenjini amabili?", a: "Kwenziwa ngamabomu. Amagama abukeka engowezigaba ezimbili awumthombo omkhulu wobunzima. Kodwa yindlela eyodwa kuphela yokuhlukanisa ebeka igama ngalinye eqenjini elifanele." },
        { q: "Ukhona ngesiZulu?", a: "Okwamanje cha. Kuhlelo lokusebenza udlala ngesiNgisi noma ngolunye lwezilimi ezikhona. Uma ufuna umdlalo wamagama esiZulu manje, zama ama-anagram kule webhusayithi." },
        { q: "Umahhala?", a: "Yebo, u-“Word Groups” umahhala ku-Brainura futhi azikho izikhangiso." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Iphazili Yezibalo ─────────────────────────
  {
    key: "math-cross",
    slug: "imidlalo-yezibalo",
    name: "Iphazili Yezibalo",
    blurb: "Beka izinombolo ukuze zonke izibalo zilunge, emigqeni nasemakholomini.",
    page: {
      title: "Imidlalo yezibalo: iphazili yezinombolo nemithetho",
      description:
        "Imidlalo yezibalo yabantu abadala: beka izinombolo ephazilini ukuze zonke izibalo zilunge. Imithetho, isibonelo, ukulandelana kwezibalo namacebiso.",
      h1: "Imidlalo yezibalo: Iphazili Yezibalo",
      cluster: "imidlalo yezibalo · math puzzle · iphazili yezinombolo",
      lead:
        "Phakathi kwemidlalo yezibalo lena ifana nephazili yamagama, kodwa inezinombolo: umugqa ngamunye nekholomu ngayinye kuyisibalo, izinombolo ezisohlwini kufanele zingene ezikweleni ezingenalutho ukuze zonke izibalo zilunge. Inombolo ngayinye uyisebenzisa kanye nje. Ku-Brainura igama lomdlalo ngu-“Math Cross”.",
      howToPlay: [
        { title: "Buka igridi", text: "Umugqa ngamunye nekholomu ngayinye kuyisibalo." },
        { title: "Beka inombolo", text: "Thepha inombolo ohlwini, bese uthepha isikwele esingenalutho." },
        { title: "Inombolo ngayinye kanye", text: "Thepha inombolo oyibekile ukuze uyisuse. Engalungile ibuyela ohlwini." },
        { title: "Kwesokunxele uye kwesokudla", text: "Izibalo zifundwa kusuka kwesokunxele kuya kwesokudla naphezulu kuya phansi, ukuphindaphinda akuqali kuqala." },
      ],
      sections: [
        {
          id: "isibonelo",
          h2: "Isibonelo esixazululwe isinyathelo ngesinyathelo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Umugqa: □ + 4 = 9", text: "Kushoda inombolo eyodwa, uyibona ngokushesha: 9 − 4 = **5**." },
                { title: "Ikholomu: 5 × □ = 15", text: "U-5 usevele esekhona lapho kunqamulana khona, ngakho esikweleni kungena u-**3**." },
                { title: "Hlola uhlu", text: "Uma kunonge-3 oyedwa ohlwini, isikwele sixazululiwe, qhubeka nezinye izinombolo." },
              ],
            },
            { t: "p", text: "Le phazili yezinombolo ayidlalwa kule webhusayithi: umdlalo ukuhlelo lokusebenza lwe-Brainura, lapha uthola imithetho namacebiso." },
          ],
        },
        {
          id: "iqeqesha-ini",
          h2: "Imidlalo yezibalo yabantu abadala iqeqesha ini?",
          blocks: [
            {
              t: "p",
              text: "Ukubala kuncane, ukuxazulula kuningi: inombolo ngayinye kufanele ilunge ezibalweni ezimbili ngesikhathi esisodwa, emugqeni nakukholomu. Ushintsha phakathi kokubala nokuhlola, ukhumbule nokuthi yiziphi izinombolo zohlu osuzisebenzisile. Kuwukucabanga kakhulu kunezibalo.",
            },
            {
              t: "compare",
              good: { title: "Okuyenza ihehe", items: ["Awubali nje, ukhetha inombolo efanele", "Lapho izibalo zinqamulana khona kunezinkomba", "Iphutha libonakala ngokushesha: inombolo iyabuya"] },
              bad: { title: "Ungalindeli", items: ["Izibalo zesikole", "Ukuqagela: uhlu lunomkhawulo", "Ukuwina kalula emalevelini aphezulu"] },
            },
          ],
        },
        {
          id: "ukulandelana",
          h2: "Umthetho omangazayo",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Asikho isibalo esiqala kuqala",
              text: "Isibalo ngasinye usibala ngendlela esibhalwe ngayo: **3 + 4 × 2 = 14**, ngoba 3 + 4 = 7, bese 7 × 2 = 14.",
            },
            shot("Math Cross", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "amaleveli",
          h2: "Amaleveli akhula kanjani",
          blocks: [
            {
              t: "table",
              head: ["Ileveli", "Izibalo"],
              rows: [
                ["1–4", "Ukuhlanganisa"],
                ["5–12", "+ ukususa"],
                ["13–24", "+ ukuphindaphinda"],
                ["25+", "+ ukuhlukanisa (uphawu “÷”)"],
              ],
            },
            { t: "p", text: "Amagridi akhula **kusuka ezibalweni ezingu-7 kuya kwezingu-14**: izikwele eziningi ezingenalutho, izinombolo ezinkulu nezibalo ezinde." },
          ],
        },
        {
          id: "ukuxazulula",
          h2: "Uyixazulula kanjani",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Qala lapho kushoda okukodwa", text: "Esibalweni esishoda inombolo eyodwa, uyayibala ngokushesha." },
                { title: "Sebenzisa uhlu", text: "Inombolo ngayinye ikhona kanye. Uma isikwele singenwa yinombolo eyodwa kuphela yohlu, yibeke: isuka kwezinye izinketho." },
                { title: "Lapho kunqamulana khona kuyisihluthulelo", text: "Inombolo esezibalweni ezimbili kufanele ilunge emugqeni nakukholomu." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Iyini iphazili yezinombolo enjengalena?", a: "Igridi lapho imigqa namakholomu kwakha izibalo esikhundleni samagama. Izinombolo ezishodayo uzibeka ukuze isibalo ngasinye silunge." },
        { q: "Ngiqala kuphi?", a: "Ezibalweni ezishoda inombolo eyodwa kuphela, bese uqhathanisa nohlu: inombolo ngayinye isetshenziswa kanye. Lapho izibalo ezimbili zinqamulana khona kukusiza ususe izinketho ezingalungile." },
        { q: "Kungani u-3 + 4 × 2 engu-14 lapha?", a: "Izibalo zegridi zibalwa kusuka kwesokunxele kuya kwesokudla kuphela: kuqala u-3 + 4 = 7, bese u-7 × 2 = 14." },
        { q: "Umahhala?", a: "Lona umdlalo we-Premium, uyingxenye yokubhaliselwe kwe-Premium. Umdlalo wezibalo wamahhala ngu-“Quick Math”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Izibalo Ezisheshayo ─────────────────────────
  {
    key: "quick-math",
    slug: "izibalo-zekhanda",
    name: "Izibalo Ezisheshayo",
    blurb: "Bala ekhanda ngesikhathi esinqunyiwe: kusukela ekuhlanganiseni okulula.",
    page: {
      title: "Izibalo zekhanda (mental maths): amaqhinga nokuzijwayeza",
      description:
        "Izibalo zekhanda zabantu abadala (mental maths): zijwayeze ngesikhathi esinqunyiwe, kusukela ekuhlanganiseni kuya ekuhlukaniseni. Amaleveli namaqhinga.",
      h1: "Izibalo zekhanda zabantu abadala",
      cluster: "izibalo zekhanda · mental maths · ukubala ekhanda",
      lead:
        "Kusebenza kanje: uthola isibalo, izimpendulo ezimbalwa ozokhetha kuzo nesikhathi esihambayo. Khetha impendulo efanele ngokushesha: isivinini sengeza amaphuzu. Izibalo zekhanda uzijwayeza kanjalo emdlalweni “Quick Math” ku-Brainura.",
      howToPlay: [
        { title: "Funda", text: "Isibalo sivela phezulu esikrinini." },
        { title: "Khetha impendulo", text: "Thepha impendulo efanele kwezinikeziwe." },
        { title: "Ungangabazi", text: "Isivinini sinikeza amaphuzu engeziwe ngempendulo ngayinye elungile." },
        { title: "Umphumela", text: "Ekupheleni komzuliswano ubona ukunemba kwakho namaphuzu." },
      ],
      sections: [
        {
          id: "amaleveli",
          h2: "Amaleveli akhula kanjani",
          blocks: [
            {
              t: "table",
              head: ["Ileveli", "Izibalo", "Izimpendulo zokukhetha"],
              rows: [
                ["1–10", "Ukuhlanganisa, izinombolo ezincane", "3–4"],
                ["11–30", "+ ukususa", "ziyanda neleveli"],
                ["31–40", "+ ukuphindaphinda", "ziyanda neleveli"],
                ["41+", "+ ukuhlukanisa; phezulu izinombolo zifika ku-200", "zifika kwezingu-6"],
              ],
            },
            {
              t: "p",
              text: "Uma kunezimpendulo eziyisithupha ukuqagela akusasizi. Ileveli ilandela imiphumela yakho, ngakho uhlala lapho kufanele ugxile khona kodwa usakwazi ukuwina.",
            },
            shot("Quick Math", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "amaqhinga",
          h2: "Amaqhinga ezibalo zekhanda",
          blocks: [
            {
              t: "table",
              head: ["Iqhinga", "Isibonelo"],
              rows: [
                ["**Sondeza bese ulungisa**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Hlukanisa inombolo**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Qala ulinganisele**", "Uma ukhetha ezimpendulweni ezimbalwa, isilinganiso esingaqondile sivame ukususa eziningi ngokushesha"],
                ["**Yazi izinombolo eziyisisekelo**", "Izikwele kuze kube ku-15 nokuphindwa kuka-25 no-12 kwenza izibalo eziningi zibe ngumzuzwana"],
                ["**Hlukanisa kabili esikhundleni sika-4**", "36 ÷ 4 = 36 ÷ 2 ÷ 2 = 9"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Ukunemba kuqala, isivinini kamuva. Impendulo esheshayo engalungile ibiza kunempendulo elungile ephuze kancane.",
            },
          ],
        },
        {
          id: "kungani",
          h2: "Kungani uzijwayeze ukubala usumdala",
          blocks: [
            {
              t: "p",
              text: "Ukubala ekhanda kuyikhono njengamanye: ukuzijwayeza okufushane kwansuku zonke kukwenza usheshe futhi kube lula. Kuwusizo uma uhlukanisa i-akhawunti yasesitolo sokudlela, uqhathanisa amanani esitolo, ubala ushintshi etekisini noma uhlola inombolo emsebenzini.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Bheka lokhu njengokuzijwayeza ikhono eliwusizo, hhayi “njengokuvuselela ubuchopho”: ucwaningo ngokuqeqesha ubuchopho luthola ukuthuthuka okucace kakhulu emsebenzini ozijwayezwayo uqobo. Imisebenzi yezibalo yesikole iyinto ehlukile; lo mdlalo owabantu abadala.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Usabela ngokushesha kangakanani?",
              text: "Yenza uvivinyo lwamahhala lwesivinini sokusabela: cindezela lapho ibhokisi liba luhlaza.",
              button: "Yenza uvivinyo",
            },
          ],
        },
      ],
      faq: [
        { q: "Hlobo luni lokuzijwayeza izibalo zekhanda olufanele abantu abadala?", a: "Olulandela ikhono lakho futhi lwengeze isikhathi esincane esicindezelayo. U-“Quick Math” ku-Brainura wenza kokubili, kanti u-“Math Cross” wengeza iphazili lapho inombolo ngayinye kufanele ilunge ezibalweni ezimbili." },
        { q: "Yiziphi izibalo ezikhona?", a: "Kuqala ukuhlanganisa, bese kuba ukususa (kusukela kuleveli 11), ukuphindaphinda (31) nokuhlukanisa (41)." },
        { q: "Ngifunda kanjani ukubala ngokushesha ekhanda?", a: "Zijwayeze kancane nsuku zonke usebenzise amaqhinga ambalwa: sondeza bese ulungisa, hlukanisa izinombolo, wazi izikwele kuze kube ku-15. Gxila ekunembeni kuqala, isivinini siyeza kamuva." },
        { q: "Umahhala?", a: "Yebo, ungomunye wemidlalo yamahhala ye-Brainura, ngaphandle kwezikhangiso." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
