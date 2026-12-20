// Faqet e lojërave në shqip (20.12.2026, i njëjti grup si EN, pa «Lexim në pasqyrë»: lojërat e leximit janë të fshehura
// në aplikacion për shqipen). Bërthamat — docs/growth/seo/pages/games/<key>.sq.md. Mekanika si në faqet angleze
// (e kontrolluar në kodin e aplikacionit). Emrat e lojërave si në aplikacion
// (lib/models/brain_training/exercise_names/sq.dart). Drejtimi «ju». Në shqip aplikacioni ka 23 lojëra, 12 falas.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-20";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Emri i lojës shpesh është fjala kyçe kryesore: nuk e përsërisim në alt/përshkrim, në faqet e shkurtra do të dilte tepër.
  alt: "Ekrani i lojës në aplikacionin Brainura",
  caption: "Kështu duket loja në aplikacionin Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять албанский интерфейс (capture_web.py --lang sq).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Lojë Premium",
  text: "Lojërat Premium janë pjesë e abonimit Premium.",
};

/** Adresat shqip të testeve. */
export const T = {
  memory: "/teste/testi-i-kujteses",
  reaction: "/teste/testi-i-reagimit",
  schulte: "/teste/tabela-schulte",
  stroop: "/teste/testi-stroop",
};

export const SQ_GAMES: LocalizedGame[] = [
  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku",
    name: "Sudoku",
    blurb: "Sudoku klasike 9×9, diagonale dhe çift-tek, pa reklama.",
    page: {
      title: "Sudoku: rregullat dhe 3 teknikat kryesore të zgjidhjes",
      description:
        "Çfarë është sudoku dhe si zgjidhet: rregullat e sudokut, tri teknikat më të dobishme dhe nivelet. Sudoku pa reklama: klasike, diagonale dhe çift-tek.",
      h1: "Sudoku: rregullat dhe tri teknikat kryesore të zgjidhjes",
      cluster: "sudoku · rregullat e sudokut · çfarë është sudoku · sudoku diagonale",
      lead:
        "Çfarë është sudoku? Një enigmë me numra me rregulla të thjeshta: plotësoni çdo rresht, çdo kolonë dhe çdo bllok 3×3 me shifrat nga 1 deri në 9, pa përsëritje. Fillimisht plotësoni katrorët ku hyn vetëm një shifër, pastaj kërkoni shifrat që në bllokun e tyre kanë mbetur me një vend të vetëm: kështu zgjidhen shumica e enigmave.",
      howToPlay: [
        { title: "Plotësoni rrjetën", text: "Çdo rresht, kolonë dhe bllok 3×3 përmban shifrat nga 1 deri në 9." },
        { title: "Pa përsëritje", text: "Një shifër nuk mund të jetë dy herë në një rresht, kolonë ose bllok." },
        { title: "Si t'ju pëlqejë", text: "Së pari katrori, pastaj shifra, ose së pari shifra, pastaj katrorët. Paneli i shifrave është drejt nën rrjetë." },
        { title: "Shënime dhe zhbërje", text: "Shënoni kandidatët dhe zhbëni çdo lëvizje. Shifra e gabuar zhduket nga rrjeta." },
      ],
      sections: [
        {
          id: "teknikat",
          h2: "Si të zgjidhni: tri teknika që ia vlen t'i dini",
          blocks: [
            {
              t: "table",
              head: ["Teknika", "Si funksionon"],
              rows: [
                ["**I vetmi i fshehur**", "Shikoni një shifër në një kohë. Nëse në bllok 7-a mund të hyjë vetëm në një katror, 7-a shkon aty, edhe nëse në atë katror ka kandidatë të tjerë."],
                ["**I vetmi i hapur**", "Nëse në një katror ka mbetur vetëm një shifër e mundshme, shkruajeni."],
                ["**Çifti**", "Nëse në një rresht dy katrorëve u përshtaten vetëm të njëjtat dy shifra, i fshini këto shifra nga katrorët e tjerë të rreshtit."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Këshillë për variantet",
              text: "Te varianti diagonal, diagonalet janë dy «rreshta» shtesë: kontrollojini me të njëjtin rregull. Te varianti çift-tek, shenja «çift» ose «tek» ua përgjysmon kandidatët katrorëve që para se të filloni.",
            },
          ],
        },
        {
          id: "rregullat",
          h2: "Rregullat e sudokut dhe variantet: nga klasikja te diagonalja",
          blocks: [
            {
              t: "table",
              head: ["Niveli", "Enigma", "Çfarë ndryshon"],
              rows: [
                ["1–10", "Klasike", "46 shifra të dhëna, pa kohëmatës: mjafton të shikoni me kujdes"],
                ["11–30", "Klasike", "Më pak shifra të dhëna, shtohet kufiri i kohës"],
                ["31–50", "**Sudoku diagonale**", "Edhe të dyja diagonalet kryesore përmbajnë shifrat nga 1 deri në 9"],
                ["Nga 51", "**Çift-tek**", "Çdo katror bosh është shënuar si çift ose tek"],
                ["Më të lartat", "Të përziera", "Mënyra që ndryshojnë, pak më shumë se njëzet shifra të dhëna"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklama, asnjëherë" },
                { value: "1", label: "zgjidhje në çdo enigmë — gjendet me logjikë" },
                { value: "Falas", label: "një nga 12 lojërat falas" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "online",
          h2: "Online dhe në aplikacion",
          blocks: [
            {
              t: "p",
              text: "Në këtë faqe gjeni rregullat dhe teknikat e zgjidhjes; vetë loja është në aplikacionin Brainura. Atje është një lojë me shënime, me zhbërje, me nivel që përshtatet me ju dhe që punon pa internet. Pa llogari, pa reklama.",
            },
            {
              t: "compare",
              good: { title: "Në aplikacionin Brainura", items: ["Shënime dhe zhbërje e çdo lëvizjeje", "Niveli rritet bashkë me ju", "Pa reklama, pa internet"] },
              bad: { title: "Këtu nuk ka", items: ["Program që e zgjidh vetë", "Libër PDF për shtyp", "Mini-variant 4×4 për fëmijë"] },
            },
          ],
        },
        {
          id: "pse",
          h2: "Çfarë jep një enigmë në ditë?",
          blocks: [
            {
              t: "p",
              text: "Kjo lojë nuk kërkon llogaritje, vetëm logjikë: çdo shifër që shkruani është një përfundim i vogël. Është një mënyrë e qetë dhe interesante për t'u përqendruar disa minuta. Si me çdo enigmë, fitimi mbetet kryesisht te vetë loja; nuk është provuar se kalon te aftësi të tjera. Nëse kërkoni një version me shënime dhe pa reklama, e keni në aplikacionin Brainura.",
            },
          ],
        },
      ],
      faq: [
        { q: "Çfarë është sudoku?", a: "Një enigmë me numra e njohur me emrin japonez: rrjeta 9×9 duhet plotësuar në mënyrë që çdo rresht, kolonë dhe bllok 3×3 të përmbajë çdo shifër nga 1 deri në 9 një herë. Nuk ka llogaritje — vetëm logjikë." },
        { q: "Cilat janë rregullat e sudokut?", a: "Rrjeta 9×9 ndahet në nëntë blloqe 3×3. Çdo rresht, çdo kolonë dhe çdo bllok duhet të përmbajë çdo shifër nga 1 deri në 9 saktësisht një herë." },
        { q: "Si ta zgjidh shpejt një enigmë?", a: "Fillimisht plotësoni të gjithë katrorët me një kandidat të vetëm, pastaj kërkoni shifër pas shifre të vetmit e fshehur. Shënimet ju heqin barrën e mbajtjes mend të kandidatëve, ndërsa butoni i zhbërjes frikën nga gabimi." },
        { q: "A ka aplikacion sudoku pa reklama?", a: "Aplikacioni Brainura nuk ka reklama. Kjo lojë është falas, si edhe 11 lojëra të tjera; Premium hap pjesën tjetër të 23 lojërave." },
        { q: "Çfarë është sudoku diagonale?", a: "Një variant ku, përveç rreshtave, kolonave dhe blloqeve, edhe të dyja diagonalet kryesore përmbajnë çdo shifër nga 1 deri në 9 saktësisht një herë." },
        { q: "A ka çdo enigmë vetëm një zgjidhje?", a: "Po, çdo enigmë ka saktësisht një zgjidhje dhe ajo gjendet me logjikë." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Bashkimi i numrave) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "loja-2048",
    name: "Bashkimi i numrave",
    blurb: "Rrëshqitni pllakat, bashkoni numrat e njëjtë dhe ngjituni sa më lart.",
    page: {
      title: "Loja 2048 online: rregullat, taktika dhe këshilla",
      description:
        "Luani lojën 2048 online: si luhet, si bashkohen pllakat dhe taktika e qoshes. Në aplikacionin Brainura, «Bashkimi i numrave» është pa kohëmatës dhe pa reklama.",
      h1: "Loja 2048: rregullat, taktika, rekordi",
      cluster: "loja 2048 · 2048 online · 2048 game",
      lead:
        "Loja 2048 është e thjeshtë: rrëshqitni të gjitha pllakat njëherësh, numrat e njëjtë bashkohen dhe japin shumën e tyre, ndërsa qëllimi është të ndërtoni një pllakë sa më të madhe para se të mbushet tabela. 2048 online — po në këtë faqe. Taktika më e rëndësishme: mbajeni pllakën më të madhe në një qoshe.",
      howToPlay: [
        { title: "Rrëshqitni", text: "Me tastet e shigjetave i rrëshqitni të gjitha pllakat njëherësh në një drejtim." },
        { title: "Bashkoni", text: "Dy pllaka të njëjta që përplasen bëhen një pllakë me vlerë të dyfishtë: 2 + 2 = 4, 4 + 4 = 8 e kështu me radhë." },
        { title: "Pllakë e re", text: "Pas çdo lëvizjeje, në një katror bosh shfaqet një pllakë e re e vogël." },
        { title: "Gjithnjë më lart", text: "Loja mbaron kur asnjë lëvizje nuk e ndryshon tabelën. Rezultati juaj është pllaka më e madhe." },
      ],
      sections: [
        {
          id: "piket",
          h2: "Pikët dhe yjet në aplikacionin Brainura",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "pllaka për ★" },
                { value: "512", label: "pllaka për ★★" },
                { value: "1024", label: "pllaka për ★★★" },
              ],
            },
            {
              t: "p",
              text: "Në aplikacionin Brainura kjo lojë nuk ka nivele: çdo lojë është e njëjta enigmë, vështirësia është te vetë tabela. **Nuk ka as kohëmatës, as kufi lëvizjesh**, prandaj «Bashkimi i numrave» është loja e qetë e aplikacionit Brainura. Ajo nuk shpërblen reagimin e shpejtë, por mendimin disa lëvizje përpara.",
            },
            shot("Bashkimi i numrave", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "taktika",
          h2: "Taktika e 2048: si të fitoni?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zgjidhni një qoshe", text: "Mbajeni aty pllakën më të madhe. Pothuajse të gjitha lojërat e mira ndërtohen rreth një qosheje, me numrat e mëdhenj të rreshtuar përgjatë një skaji." },
                { title: "Luani me dy-tre drejtime", text: "Ndonjëherë duhet të dilni nga qoshja: atëherë një pllakë e vogël mund ta zërë vendin e së madhes." },
                { title: "Mbajeni skajin plot", text: "Nëse rreshti i pllakave të mëdha është gjithmonë plot, rrëshqitjet anash nuk e prishin renditjen." },
                { title: "Bashkojini shpejt pllakat e vogla", text: "2-shat dhe 4-shat e shpërndarë e mbushin shpejt tabelën dhe e mbyllin lojën." },
              ],
            },
            {
              t: "compare",
              good: { title: "Bëni", items: ["Ndërtoni një radhë zbritëse përgjatë një skaji", "Mendoni një lëvizje përpara para çdo rrëshqitjeje", "Pastrojini shpejt pllakat e vogla"] },
              bad: { title: "Shmangni", items: ["Rrëshqitjet në të katër drejtimet", "Nxjerrjen e pllakës së madhe nga qoshja", "Grumbullimin e pllakave të vogla"] },
            },
          ],
        },
        {
          id: "shembull",
          h2: "Si luhet: shembull i një lëvizjeje",
          blocks: [
            {
              t: "table",
              head: ["Lëvizja", "Rreshti në tabelë", "Çfarë ndodh"],
              rows: [
                ["Fillimi", "2 · 2 · 4 · 8", "Katër pllaka në një rresht"],
                ["Majtas", "4 · 4 · 8 · —", "Dy 2-sha bëhen një 4, të tjerat rrëshqasin"],
                ["Përsëri majtas", "8 · 8 · — · —", "Dy 4-sha bëhen një 8"],
                ["Përsëri majtas", "16 · — · — · —", "Dy 8-sha bëhen gjashtëmbëdhjetë"],
              ],
              note: "Në një lëvizje një pllakë bashkohet më së shumti një herë, prandaj ky zinxhir zgjat tri lëvizje.",
            },
          ],
        },
        {
          id: "historia",
          h2: "Nga vjen loja 2048?",
          blocks: [
            {
              t: "p",
              text: "Lojërat me pllaka që bashkohen u bënë shumë të njohura në vitin 2014, pas një loje web me burim të hapur me qëllim pllakën 2048; edhe ajo ishte frymëzuar nga lojëra të mëparshme për telefon. Rregullat mësohen për disa sekonda, ndërsa planifikimi është çuditërisht i thellë.",
            },
          ],
        },
      ],
      faq: [
        { q: "A është «Bashkimi i numrave» e njëjtë me 2048?", a: "Rregullat janë të njëjta: rrëshqitni, bashkoni numrat e njëjtë dhe mos e mbushni tabelën. Në aplikacionin Brainura yllin e merrni jo vetëm për 2048, por edhe për pllakat 256, 512 dhe 1024." },
        { q: "A ka kohëmatës?", a: "Jo. Nuk ka as kohëmatës, as kufi lëvizjesh: mund ta mendoni qetë çdo lëvizje." },
        { q: "Si të fitoj, cila është taktika më e mirë?", a: "Mbajeni pllakën më të madhe në një qoshe, ndërtoni një radhë zbritëse përgjatë atij skaji dhe shmangni lëvizjet që e nxjerrin pllakën e madhe nga qoshja." },
        { q: "Çfarë stërvit kjo lojë?", a: "Planifikimin disa lëvizje përpara dhe mbajtjen nën sy të gjithë tabelës. Si me çdo enigmë, fitimi mbetet kryesisht brenda lojës: për dobi te aftësitë e përditshme pothuajse nuk ka të dhëna." },
        { q: "A është loja falas?", a: "Po, «Bashkimi i numrave» është falas dhe pa reklama në aplikacionin Brainura. Mund ta luani edhe këtu, në këtë faqe." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Asociacione (lojë me fjalë) ─────────────────────────
  {
    key: "word-groups",
    slug: "loje-me-fjale",
    name: "Asociacione",
    blurb: "Ndajini fjalët e tabelës në grupe të fshehura.",
    page: {
      title: "Lojë me fjalë: gjeni grupet e fshehura të fjalëve",
      description:
        "«Asociacione», lojë me fjalë: ndajini fjalët në grupe të fshehura. Fjalët-kurth u përshtaten dy grupeve. Rregullat dhe këshillat për ta zgjidhur tabelën.",
      h1: "Lojë me fjalë: gjeni grupet e fshehura të fjalëve",
      cluster: "lojë me fjalë · lojëra me fjalë · asociacione fjalësh",
      lead:
        "Në këtë lojë, çdo fjalë e tabelës i përket saktësisht një grupi të fshehur dhe detyra juaj është t'i gjeni të gjitha. Dredhia e lojës: disa fjalë duken sikur u përshtaten dy grupeve njëherësh.",
      howToPlay: [
        { title: "Shikoni tabelën", text: "Çdo fjalë i përket një grupi të fshehur." },
        { title: "Zgjidhni një grup", text: "Prekni fjalët e një grupi. Kur zgjidhni fjalën e fundit, grupi zë vendin e tij." },
        { title: "Gabuat?", text: "Zgjedhja e gabuar ndizet e kuqe dhe fshihet." },
        { title: "Nivelet e larta", text: "Ndërsa përparoni, shtohen fjalë të tepërta që nuk i përkasin asnjë grupi, kategori të afërta dhe kohëmatës." },
      ],
      sections: [
        {
          id: "veshtiresia",
          h2: "Lojë me fjalë dhe kurthe: nga vjen vështirësia",
          blocks: [
            { t: "p", text: "Te «Asociacione» vështirësia rritet jo me numrin e fjalëve, por me **kurthet**:" },
            {
              t: "ul",
              items: [
                "**Fjalë me shumë kuptime**: në të njëjtën tabelë u përshtaten bindshëm dy kategorive.",
                "**Kategori të afërta**: kuptimet e tyre pothuajse mbivendosen.",
                "**Fjalë të tepërta**: nuk i përkasin asnjë grupi.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Grupi i dukshëm shpesh është kurth",
              text: "Fillimisht kërkoni grupin pa asnjë fjalë të dyshimtë, ndërsa ato tunduese lërini për në fund.",
            },
            shot("Asociacione", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "shembuj",
          h2: "Kurthe me shembuj",
          blocks: [
            {
              t: "table",
              head: ["Fjala", "Cilave grupe mund t'u përshtatet"],
              rows: [
                ["**GJUHË**", "Organet e gojës ose gjuhët që flitet"],
                ["**VERË**", "Stinët e vitit ose pijet"],
                ["**ARI**", "Kafshët ose metalet"],
                ["**KALË**", "Kafshët ose gurët e shahut"],
              ],
              note: "Janë fjalë shembull, jo pjesë e një tabele reale: tregojnë si dykuptimësia bëhet kurth.",
            },
          ],
        },
        {
          id: "zgjidhja",
          h2: "Si të zgjidhni grupet e fjalëve?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Gjeni fjalët njëkuptimëshe", text: "Një fjalë me një kuptim të vetëm e zbulon saktë kategorinë e saj." },
                { title: "Kërkoni dykuptimësinë", text: "Fjalët që mund të jenë edhe emër, edhe folje, ose që u përshtaten dy temave, janë kurthe." },
                { title: "Numëroni", text: "Nëse në një grup duket se ka një fjalë tepër, njëra prej atyre fjalëve i përket një grupi tjetër." },
                { title: "Më e vështira në fund", text: "Kur të tjerat zënë vendin e tyre, shpesh zgjidhet vetë." },
              ],
            },
          ],
        },
        {
          id: "gjuhet",
          h2: "Një lojë më vete për çdo gjuhë",
          blocks: [
            {
              t: "p",
              text: "Bankat e fjalëve nuk janë përkthime. Çdo gjuhë ka fjalët dhe kategoritë e veta, të shkruara posaçërisht, sepse kurthet e mira funksionojnë vetëm brenda një gjuhe: lojërat me fjalë dhe dykuptimësia rrallë mbijetojnë në përkthim. Banka shqipe është ndërtuar mbi fjalë shqipe me shumë kuptime.",
            },
          ],
        },
      ],
      faq: [
        { q: "Çfarë lloj loje është kjo?", a: "Një lojë ku fjalët lidhen me njëra-tjetrën nga kuptimi: sipas kategorisë, temës ose një tipari të përbashkët. Te «Asociacione» i ndani fjalët e tabelës në grupet ku bëjnë pjesë." },
        { q: "Pse një fjalë u përshtatet dy grupeve?", a: "Qëllimisht. Fjalët që duken sikur u përshtaten dy kategorive janë burimi kryesor i vështirësisë. Por ka vetëm një ndarje që e vendos çdo fjalë në grupin e duhur." },
        { q: "A është kjo lojë për të formuar fjalë nga shkronjat?", a: "Jo. Për të formuar fjalë nga shkronjat, aplikacioni Brainura ka lojën «Anagrame». Këtu i gruponi fjalët e gatshme sipas kuptimit. Nuk është as emision televiziv — është lojë në aplikacion." },
        { q: "A është «Asociacione» falas?", a: "Po, «Asociacione» është falas dhe pa reklama në aplikacionin Brainura." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrame ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrame",
    name: "Anagrame",
    blurb: "Formoni fjalë nga shkronjat e përziera para se të mbarojë koha.",
    page: {
      title: "Anagrame: gjeni fjalën nga shkronjat e përziera, online",
      description:
        "Çfarë janë anagramet dhe si zgjidhen: formoni fjalë nga shkronjat e përziera ndërsa koha ecën. Nivelet, një shembull dhe truke. Luajeni online këtu.",
      h1: "Anagrame: gjeni fjalën nga shkronjat e përziera",
      cluster: "anagrame · anagram · çfarë është anagrami · fjalë nga shkronjat",
      lead:
        "Në lojën e anagrameve ju jepet një grusht shkronjash të përziera dhe, para se të mbarojë koha, kërkoni fjalën që fshihet mes tyre. Një lojë zgjat pak, por është vështirë të ndalesh. Versionin 60-sekondësh mund ta luani po në këtë faqe.",
      howToPlay: [
        { title: "Shikoni", text: "Shikoni shkronjat e përziera dhe gjeni fjalën që formojnë." },
        { title: "Shkruani", text: "Shkruani përgjigjen dhe konfirmojeni." },
        { title: "Ndihmë", text: "Në 50 nivelet e para mund të kërkoni ndihmë." },
        { title: "Nxitoni", text: "Çdo fjalë ka kohëmatësin e vet. Zgjidhni sa më shumë." },
      ],
      sections: [
        {
          id: "nivelet",
          h2: "Nivelet: si vështirësohet loja?",
          blocks: [
            {
              t: "table",
              head: ["Niveli", "Fjalët", "Çfarë ndryshon"],
              rows: [
                ["1–10", "Të thjeshta, të përditshme", "Rreth një minutë për fjalë"],
                ["11–30", "Mesatare", "Më pak kohë"],
                ["31–40", "Të vështira", "Edhe më pak kohë"],
                ["41–50", "Të vështira", "**Shkronja të tepërta** që nuk i përkasin fjalës"],
                ["51+", "Të vështira", "Shkronja të tepërta, **pa ndihmë**, në majë më pak se 20 sekonda"],
              ],
            },
            {
              t: "p",
              text: "Nga niveli 41 nuk ju duhen të gjitha shkronjat që shihni, ndërsa nga 51 nuk mbetet as ndihma. Të dyja bashkë e kthejnë një lojë të qetë me fjalë në një provë të vërtetë të fjalorit nën presionin e kohës.",
            },
            shot("Anagrame", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "zgjidhja",
          h2: "Çfarë është anagrami dhe si ta zgjidhni shpejt?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ndani mbaresat", text: "Shumë fjalë shqipe mbarojnë me prapashtesa si -IM, -ËSI, -IA, -ORE ose me nyjën -I, -A, -T. Gjejini dhe lërini mënjanë: mbetet një rrënjë e shkurtër dhe e njohur." },
                { title: "Kërkoni rrënjën", text: "Nëse mes shkronjave shihni një fjalë të shkurtër të njohur, veçojeni: ato që mbeten shpesh janë vetë mbaresa." },
                { title: "Mendoni për diagrafët", text: "Shqipja ka shkronja me dy shenja: SH, GJ, NJ, RR, DH, TH, XH, LL, ZH. Nëse shihni S dhe H, provoni t'i bashkoni: kjo zvogëlon shpejt renditjet e mundshme." },
                { title: "Thoni me zë", text: "Shkronjat që i shqiptoni në një radhë të re e zbulojnë fjalën më shpejt se shikimi i vëmendshëm." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Shembull i zgjidhur",
              text: "**SITËRU** → ndani prapashtesën -ËSI → mbeten U, R, T → **URT** + ËSI = **URTËSI**.",
            },
          ],
        },
        {
          id: "logjika",
          h2: "Anagramet në testet e logjikës",
          blocks: [
            {
              t: "p",
              text: "Në testet e logjikës detyra të tilla ndeshen shpesh: të ndërroni vendet e shkronjave për të gjetur një fjalë, ose të zgjidhni fjalën ndryshe mes disa anagrameve (për shembull, tre nga katër anagrame janë kafshë dhe një frut). Këtu ndihmon zakoni për ta gjetur fjalën: ndani rrënjën nga mbaresa, kontrolloni diagrafët.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Kjo lojë nuk është libër përgatitjeje për provime: llojet e pyetjeve ndryshojnë nga provimi në provim. Por aftësinë për ta parë shpejt fjalën mes shkronjave të përziera e zhvillon pikërisht një stërvitje e tillë e shkurtër dhe e rregullt.",
            },
          ],
        },
        {
          id: "pse",
          h2: "Pse i pëlqejnë trurit lojërat me fjalë?",
          blocks: [
            {
              t: "p",
              text: "Zgjidhja e një detyre të tillë, pra përzierja e shkronjave dhe formimi i një fjale prej tyre, ju detyron ta kërkoni fjalën në kujtesë në një mënyrë të pazakontë: jo nga kuptimi te fjala, por nga një grusht shkronjash te fjala që fshehin. Pikërisht ky kërkim e bën kaq të këndshëm çastin e gjetjes. Në lojëra të ngjashme formohen shumë fjalë nga të njëjtat shkronja; këtu kërkohet një fjalë në një kohë.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Loja e rregullt e shpejton kërkimin e renditjeve të shkronjave dhe të fjalëve. Është një zakon i mirë, jo kurë: sipas studimeve për lojërat e trurit, përparimi mbetet kryesisht te detyra e stërvitur.",
            },
          ],
        },
      ],
      faq: [
        { q: "Çfarë është anagrami?", a: "Një fjalë ose shprehje që përftohet duke ndërruar vendet e shkronjave të një fjale tjetër, duke përdorur çdo shkronjë një herë. Për shembull, «pak» dhe «kap» janë anagrame të njëra-tjetrës." },
        { q: "Si zgjidhen anagramet në testet e logjikës?", a: "Fillimisht ndani mbaresat e njohura (-im, -ësi, -ia, nyja -i/-a), pastaj kërkoni rrënjën te shkronjat që mbeten. Diagrafët si SH ose GJ i zvogëlojnë renditjet e mundshme. Te detyrat «gjeni fjalën ndryshe», së pari zgjidhni çdo anagram, pastaj krahasojini sipas kuptimit." },
        { q: "A ka kufi kohe?", a: "Po. Çdo fjalë ka kohëmatësin e vet: rreth një minutë në nivelet e lehta, më pak se 20 sekonda në më të lartat. Versioni në këtë faqe, përkundrazi, është të gjeni sa më shumë fjalë në 60 sekonda." },
        { q: "A është ky program për zgjidhjen e anagrameve?", a: "Jo, kjo është lojë: fjalën e formoni vetë. Programet që nxjerrin fjalë nga shkronjat janë mjete të tjera." },
        { q: "A është «Anagrame» falas?", a: "Po, «Anagrame» është një nga lojërat falas të aplikacionit Brainura dhe nuk ka reklama." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Kryqi matematik ─────────────────────────
  {
    key: "math-cross",
    slug: "kryqi-matematik",
    name: "Kryqi matematik",
    blurb: "Vendosni numrat që të gjitha veprimet të jenë të sakta, si në rreshta, ashtu edhe në kolona.",
    page: {
      title: "Kryqi matematik: rregullat dhe këshilla për zgjidhjen",
      description:
        "Kryqi matematik për të rritur: vendosni numrat e bankës që çdo barazim të jetë i saktë. Rregullat, radha e veprimeve dhe këshilla për këtë enigmë matematikore.",
      h1: "Kryqi matematik: rregullat dhe këshilla",
      cluster: "kryqi matematik · enigma matematikore · fjalëkryq me numra",
      lead:
        "Kryqi matematik është një enigmë me numra në formë fjalëkryqi: çdo rresht dhe çdo kolonë është një veprim, ndërsa ju vendosni numrat e bankës në katrorët bosh në mënyrë që të gjitha barazimet të jenë të sakta. Çdo numër i bankës përdoret saktësisht një herë.",
      howToPlay: [
        { title: "Shikoni rrjetën", text: "Çdo rresht dhe çdo kolonë është një veprim." },
        { title: "Vendosni një numër", text: "Prekni një numër të bankës, pastaj një katror bosh." },
        { title: "Çdo numër një herë", text: "Mund ta hiqni numrin e vendosur duke e prekur. Numri i gabuar kthehet në bankë." },
        { title: "Nga e majta në të djathtë", text: "Veprimet lexohen nga e majta në të djathtë dhe nga lart poshtë; shumëzimi nuk ka përparësi." },
      ],
      sections: [
        {
          id: "shembull",
          h2: "Shembull i zgjidhur hap pas hapi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rreshti: □ + 4 = 9", text: "Mungon një numër dhe duket menjëherë: 9 − 4 = **5**." },
                { title: "Kolona: 5 × □ = 15", text: "Në kryqëzim tashmë është pesa, në katrorin bosh shkon **3**." },
                { title: "Shikoni bankën", text: "Nëse në bankë ka vetëm një treshe, ky katror është gati, kaloni te numrat e tjerë." },
              ],
            },
            { t: "p", text: "Këtë enigmë nuk mund ta luani në faqe: loja është në aplikacionin Brainura; këtu gjeni rregullat dhe këshillat për zgjidhjen." },
          ],
        },
        {
          id: "cfare-stervit",
          h2: "Enigma matematikore për të rritur: çfarë stërvit?",
          blocks: [
            {
              t: "p",
              text: "Pak llogaritje, shumë vendosje: çdo numër duhet të jetë i saktë njëherësh në dy veprime — në rresht dhe në kolonë. Kaloni vazhdimisht nga llogaritja te kontrolli dhe mbani mend cilët numra kanë mbaruar në bankë. Nuk u ngjan enigmave matematikore për shkollën: synimi janë të rriturit.",
            },
            {
              t: "compare",
              good: { title: "Çfarë tërheq", items: ["Jo vetëm të llogaritni, por të zgjidhni numrin e duhur", "Kryqëzimet e veprimeve janë sinjale", "Gabimet duken menjëherë: numri kthehet"] },
              bad: { title: "Mos prisni", items: ["Veprime të gjata si në shkollë", "Hamendja nuk funksionon: banka është e kufizuar", "Fitore të lehta në nivelet e larta"] },
            },
          ],
        },
        {
          id: "radha-e-veprimeve",
          h2: "Rregulli që habit",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Veprimet nuk kanë përparësi",
              text: "Çdo veprim e llogaritni në radhën që është shkruar: **3 + 4 × 2 = 14**, sepse 3 + 4 = 7, pastaj 7 × 2 = 14.",
            },
            shot("Kryqi matematik", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "nivelet",
          h2: "Si rriten nivelet?",
          blocks: [
            {
              t: "table",
              head: ["Niveli", "Veprimet"],
              rows: [
                ["1–4", "Mbledhje"],
                ["5–12", "+ zbritje"],
                ["13–24", "+ shumëzim"],
                ["Nga 25", "+ pjesëtim"],
              ],
            },
            { t: "p", text: "Rrjetat rriten **nga 7 në 14 veprime**: më shumë katrorë bosh, numra më të mëdhenj dhe zinxhirë më të gjatë llogaritjesh." },
          ],
        },
        {
          id: "zgjidhja",
          h2: "Si ta zgjidhni kryqin matematik?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Filloni nga një katror bosh", text: "Te një veprim ku mungon vetëm një numër, katrorin e llogaritni drejtpërdrejt." },
                { title: "Përdorni bankën", text: "Çdo numër është një herë. Nëse një katrori i përshtatet vetëm një numër nga banka, vendoseni: kështu përjashtohet për të tjerët." },
                { title: "Kryqëzimet janë çelësi", text: "Numri në katrorin ku kryqëzohen dy veprime duhet të jetë i saktë si në rresht, ashtu edhe në kolonë." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Çfarë është kryqi matematik?", a: "Një rrjetë ku, në vend të fjalëve, rreshtat dhe kolonat formojnë veprime. Numrat që mungojnë i vendosni në mënyrë që çdo barazim të jetë i saktë." },
        { q: "A janë këto enigma matematikore për fëmijë?", a: "Enigmat dhe fjalëkryqet matematikore për shkollën janë kategori më vete. Kjo lojë është për të rritur: në nivelet e larta 14 veprime, të katër veprimet aritmetike dhe numra të mëdhenj." },
        { q: "Pse këtu 3 + 4 × 2 bën 14?", a: "Çdo veprim në rrjetë llogaritet pa përparësi, nga e majta në të djathtë: së pari 3 + 4 = 7, pastaj 7 × 2 = 14." },
        { q: "A është «Kryqi matematik» falas?", a: "Është lojë Premium, pjesë e abonimit Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Çiftet e kartave ─────────────────────────
  {
    key: "card-match",
    slug: "loje-kujtese-me-karta",
    name: "Çiftet e kartave",
    blurb: "Ktheni kartat dhe gjeni të gjitha çiftet e njëjta.",
    page: {
      title: "Lojë kujtese me karta online: gjeni çiftet",
      description:
        "Lojë kujtese online për të rritur: mbani mend kartat, ktheni nga dy dhe gjeni të gjitha çiftet. Rrjeta nga 4×4 deri në 8×8 dhe këshilla për «Çiftet e kartave».",
      h1: "Lojë kujtese me karta: gjeni të gjitha çiftet",
      cluster: "lojë kujtese · lojëra kujtese · lojë me karta për kujtesën",
      lead:
        "«Çiftet e kartave» është loja klasike e kujtesës për të rritur: për disa sekonda i shihni kartat të hapura, pastaj i ktheni nga dy dhe gjeni të gjitha çiftet me sa më pak gabime. Luajeni këtë lojë kujtese online, po në këtë faqe.",
      howToPlay: [
        { title: "Mbani mend", text: "Në fillim të raundit të gjitha kartat qëndrojnë të hapura për pak kohë. Mbani mend sa më shumë." },
        { title: "Ktheni dy karta", text: "Kartat mbyllen. Prekni dy prej tyre për t'i kthyer." },
        { title: "Çift apo sinjal", text: "Nëse janë të njëjta, mbeten të hapura. Nëse jo, mbyllen përsëri, por tani i dini edhe dy vende." },
        { title: "Pastroni tabelën", text: "Gjeni të gjitha çiftet me sa më pak gabime: sa më pak gabime, aq më i mirë rezultati." },
      ],
      sections: [
        {
          id: "nivelet",
          h2: "Si rriten nivelet?",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "çifte: nga rrjeta 4×4 te 8×8" },
                { value: "3 sek. → 1 sek.", label: "koha për t'i mbajtur mend kartat para se të mbyllen" },
                { value: "Falas", label: "në aplikacion, pa reklama" },
              ],
            },
            {
              t: "table",
              head: ["Rrjeta", "Çifte", "Çfarë duhet"],
              rows: [
                ["**4×4**, niveli 1", "8", "Kartat mbahen mend lehtë."],
                ["Rrjeta mesatare", "rriten hap pas hapi", "Të mbani mend saktë disa, jo të gjitha turbullt."],
                ["**8×8**, nivelet e larta", "32", "Metodë: shikoni rresht pas rreshti dhe mbani mend çdo kartë që shihni."],
              ],
            },
            {
              t: "p",
              text: "Niveli ndjek rezultatin tuaj: nëse luani mirë ngjitet, në një ditë të keqe zbret pak. Në rrjetat e mëdha, nëse dini me siguri një çift, mos ktheni karta rastësisht.",
            },
            shot("Çiftet e kartave", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "keshilla",
          h2: "Lojëra kujtese: si të mbani mend më shumë karta?",
          blocks: [
            {
              t: "ul",
              items: [
                "**Pak, por saktë.** Gjatë parapamjes mbani mend një rresht ose një qoshe. Kush përpiqet ta kapë gjithë rrjetën, zakonisht nuk mban mend asgjë me saktësi.",
                "**Emërtoni atë që shihni.** Të thuash me vete «mace, lart majtas» mbahet mend më mirë se vetëm figura.",
                "**Fillimisht skajet.** Qoshet dhe skajet mbahen mend më lehtë se katrorët në mes të një rrjete të madhe.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Truku i «çiftit falas»",
              text: "Nuk dini asnjë çift? Fillimisht ktheni një **kartë të re** që nuk e keni parë ende. Nëse përputhet me një që mbani mend, çifti është juaji.",
            },
          ],
        },
        {
          id: "cfare-stervit",
          h2: "Çfarë stërvit loja e kujtesës me karta?",
          blocks: [
            {
              t: "p",
              text: "Kjo lojë mbështetet te **kujtesa vizuale e punës**, pra kujtesa që mban për pak kohë si duket diçka dhe ku ndodhet. Çdo gabim shton edhe një kartë dhe një vend që duhet t'i mbani mend derisa ta gjeni çiftin.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Lojërat e kujtesës me karta e përmirësojnë kujtesën e përditshme.",
                  fact: "Stërvitja e rrit me siguri rezultatin tuaj në lojë; prova se kjo kalon te kujtesa e përditshme pothuajse nuk ka.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Sa e madhe është kujtesa juaj?",
              text: "Bëni testin falas të kujtesës online: shifra drejt dhe mbrapsht ose radhë në tabelë.",
              button: "Shko te testi",
            },
          ],
        },
      ],
      faq: [
        { q: "Si luhet loja e kujtesës me karta?", a: "Të gjitha kartat janë të mbyllura. Në çdo lëvizje ktheni dy karta: nëse janë të njëjta, çifti është juaji; nëse jo, i mbyllni përsëri dhe ua mbani mend vendin. Loja mbaron kur të gjenden të gjitha çiftet." },
        { q: "A është kjo lojë kujtese e përshtatshme edhe për të rriturit?", a: "Po: një mënyrë e thjeshtë dhe argëtuese për të provuar kujtesën vizuale afatshkurtër; rrjetat e mëdha u japin vështirësi edhe lojtarëve me përvojë. Prisni përparim në lojë; premtimet për kujtesë më të mirë në jetën e përditshme studimet nuk i konfirmojnë." },
        { q: "Sa karta ka loja?", a: "Në aplikacionin Brainura loja fillon me 16 karta (8 çifte) dhe në nivelet më të larta arrin 64 karta (32 çifte)." },
        { q: "A është loja «Çiftet e kartave» falas?", a: "Po. «Çiftet e kartave» është një nga 12 lojërat falas të aplikacionit Brainura dhe nuk ka reklama. Mund ta luani online edhe këtu, në këtë faqe." },
        { q: "Cila është strategjia më e mirë?", a: "Gjatë parapamjes mbani mend saktë disa vende, ktheni karta të reja para se të kaloni te hamendja dhe merreni menjëherë çiftin që e dini. Në rrjetat e mëdha metoda e mund rastësinë." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Matematikë e shpejtë (llogaritje me mend) ─────────────────────────
  {
    key: "quick-math",
    slug: "llogaritje-me-mend",
    name: "Matematikë e shpejtë",
    blurb: "Llogaritje me mend kundër kohës: nga mbledhja e thjeshtë te veprimet me disa hapa.",
    page: {
      title: "Llogaritje me mend: stërvitje për të rritur kundër kohës",
      description:
        "Stërvitje e llogaritjes me mend për të rritur: veprime kundër kohës, nga mbledhja te pjesëtimi. Nivelet dhe truke për të llogaritur më shpejt me mend.",
      h1: "Llogaritje me mend: stërvitja «Matematikë e shpejtë»",
      cluster: "llogaritje me mend · matematikë me mend · llogaritje e shpejtë",
      lead:
        "«Matematikë e shpejtë» funksionon kështu: vjen një shembull, disa përgjigje për të zgjedhur dhe një kohëmatës. Zgjidhni përgjigjen e saktë sa më shpejt: shpejtësia sjell pikë bonus. Kjo është forma më e shkurtër e stërvitjes së llogaritjes me mend për të rritur.",
      howToPlay: [
        { title: "Lexoni", text: "Shembulli shfaqet në krye të ekranit." },
        { title: "Zgjidhni përgjigjen", text: "Prekni përgjigjen e saktë mes atyre që jepen." },
        { title: "Mos vononi", text: "Shpejtësia sjell pikë bonus për çdo përgjigje të saktë." },
        { title: "Rezultati", text: "Në fund të raundit shihni saktësinë dhe pikët tuaja." },
      ],
      sections: [
        {
          id: "nivelet",
          h2: "Matematikë e shpejtë: si rriten nivelet?",
          blocks: [
            {
              t: "table",
              head: ["Niveli", "Veprimet", "Numri i opsioneve"],
              rows: [
                ["1–10", "Mbledhje, numra të vegjël", "3–4"],
                ["11–30", "+ zbritje", "rritet me nivelin"],
                ["31–40", "+ shumëzim", "rritet me nivelin"],
                ["41+", "+ pjesëtim; në majë numra deri në 200", "deri në 6"],
              ],
            },
            {
              t: "p",
              text: "Me gjashtë opsione hamendja nuk mjafton më. Niveli ndjek rezultatet tuaja; stërvitja ju mban aty ku duhet të përqendroheni, por ende mund të fitoni.",
            },
            shot("Matematikë e shpejtë", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "truket",
          h2: "Si të llogaritni me mend: truke",
          blocks: [
            {
              t: "table",
              head: ["Truku", "Shembull"],
              rows: [
                ["**Rrumbullakoni dhe korrigjoni**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Ndani numrin**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Vlerësoni së pari**", "Te detyrat me opsione, një vlerësim i përafërt shpesh i përjashton menjëherë shumicën e opsioneve"],
                ["**Mësoni pikat e mbështetjes**", "Katrorët deri në 15 dhe shumëfishat e 25-shit dhe 12-shit zgjidhin menjëherë shumë shembuj"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Së pari saktësia, pastaj shpejtësia. Një përgjigje e shpejtë dhe e gabuar kushton më shumë se një e saktë dhe pak më e ngadaltë.",
            },
          ],
        },
        {
          id: "pse",
          h2: "Pse ta stërvitni llogaritjen me mend si i rritur?",
          blocks: [
            {
              t: "p",
              text: "Llogaritja me mend është si çdo aftësi: stërvitja e shkurtër dhe e rregullt e bën më të shpejtë dhe më të lehtë. Ju duhet kur ndani llogarinë në kafene, kur krahasoni çmimet ose kur kontrolloni një shifër në punë.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Shikojeni stërvitjen si praktikë të një aftësie të dobishme, jo si «përforcues të trurit»: studimet për stërvitjen e trurit e gjejnë përparimin më të qartë pikërisht te detyra e stërvitur. Detyrat e llogaritjes me mend për shkollën janë kategori më vete; kjo lojë është për të rritur.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Po reagimi juaj sa i shpejtë është?",
              text: "Bëni testin falas të reagimit: klikoni sapo fusha të bëhet jeshile.",
              button: "Shko te testi",
            },
          ],
        },
      ],
      faq: [
        { q: "Cila stërvitje e llogaritjes me mend është e përshtatshme për të rriturit?", a: "Një stërvitje që përshtatet me nivelin tuaj dhe jep pak presion kohe. «Matematikë e shpejtë» në aplikacionin Brainura bën të dyja; «Kryqi matematik» shton një enigmë ku çdo numër duhet të jetë i saktë në dy veprime." },
        { q: "Cilat veprime ka?", a: "Së pari mbledhje, pastaj zbritje (nga niveli 11), shumëzim (nga 31) dhe pjesëtim (nga 41)." },
        { q: "Si të mësoj të llogaris shpejt me mend?", a: "Stërvitje e shkurtër ditore dhe disa truke: rrumbullakimi dhe korrigjimi, ndarja e numrave dhe njohja e pikave të mbështetjes si katrorët deri në 15. Synoni së pari saktësinë, shpejtësia vjen më pas." },
        { q: "A është «Matematikë e shpejtë» falas?", a: "Po, është një nga lojërat falas të aplikacionit Brainura dhe nuk ka reklama." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
