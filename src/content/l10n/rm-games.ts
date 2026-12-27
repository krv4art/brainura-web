// Ретороманский (rm, Rumantsch Grischun): страницы игр, часть 1. 27.12.2026, набор как у af (без «чтения в зеркале»).
// Механика игр — как на английских страницах. В приложении rm ещё нет: имена игр придуманы здесь и записаны в STATUS_rm.md,
// оттуда их брать в exercise_names/rm.dart. Про интерфейс на ретороманском не пишем. Деление «:», тысячи через ’.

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
  // Имя игры часто = главный ключ: в alt и подписи его не повторяем (плотность на короткой странице).
  alt: "Maletg dal visur dal gieu en l'app Brainura",
  caption: "Uschia vesa ora il gieu en l'app Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Интерфейса на rm пока нет — снимать после локализации приложения (capture_web.py --lang rm).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Gieu Premium",
  text: "Ils gieus Premium fan part da l'abunament Premium.",
};

/** Адреса тестов на ретороманском (теста скорости чтения нет). */
export const T = {
  memory: "/tests-cognitivs/test-da-memoria",
  reaction: "/tests-cognitivs/test-da-reacziun",
  schulte: "/tests-cognitivs/tabella-da-schulte",
  stroop: "/tests-cognitivs/test-da-stroop",
};

export const RM_GAMES: LocalizedGame[] = [
  // ───────────────────────── Anagrams ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrams",
    name: "Anagrams",
    blurb: "Furma pleds or da bustabs maschadads avant ch'il temp è scadì.",
    page: {
      title: "Anagrams: furmar pleds cun bustabs cunter il temp",
      description:
        "Anagrams per creschids: furma pleds cun bustabs maschadads, entant ch'il temp curra. Tge ch'in anagram è, co ch'ils nivels funcziunan e cussegls per schliar.",
      h1: "Anagrams: in gieu per furmar pleds cun bustabs",
      cluster: "anagrams · pleds cun bustabs · gieu da pleds",
      lead:
        "En quest gieu d'anagrams survegns ti in pugn bustabs maschadads e tschertgas il pled ch'è zuppà lien, avant ch'il temp è scadì. Mintga pled dovra mo in mument, ma chalar è grev.",
      howToPlay: [
        { title: "Guarda", text: "Contempla ils bustabs maschadads e chatta il pled ch'els furman." },
        { title: "Scriva", text: "Scriva la resposta e conferma." },
        { title: "Agid", text: "En ils emprims 50 nivels pos ti dumandar in agid." },
        { title: "Svelt", text: "Mintga pled ha ses agen temp. Schlia tants pleds sco pussaivel." },
      ],
      sections: [
        {
          id: "nivels",
          h2: "Uschia daventan las incumbensas pli grevas",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Pleds", "Tge che mida"],
              rows: [
                ["1–10", "Simpels pleds da mintgadi", "Var ina minuta per pled"],
                ["11–30", "Difficultad mesauna", "Damain temp"],
                ["31–40", "Grevs", "Anc damain temp"],
                ["41–50", "Grevs", "**Bustabs supplementars** che na tutgan betg tar il pled"],
                ["51+", "Grevs", "Bustabs supplementars, **nagin agid**, sisum main che 20 secundas"],
              ],
            },
            {
              t: "p",
              text: "A partir dal nivel 41 na stos ti betg duvrar tut ils bustabs, a partir dal 51 na datti nagin agid pli. Ensemen fan questas reglas dad in gieu ruassaivel in vair test da tes stgazi da pleds.",
            },
            shot("Anagrams", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "pli-svelt",
          h2: "Schliar anagrams pli svelt: quatter trics",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Metta d'ina vart las finiziuns", text: "Tschertga -ziun, -ment, -adad, -ar u -aria. Quai che resta è savens in tschep curt e simpel." },
                { title: "Tschertga gruppas", text: "Bustabs sco tsch, tg, gl, gn e sch stattan savens ensemen. Emprova da metter els a l'entschatta u a la fin dal pled." },
                { title: "Emprova il plural", text: "In S che surveglia è savens il segn dal plural: metta el a la fin." },
                { title: "Dad aut", text: "Bustabs che ti pronunzias en in nov urden tradeschan il pled pli svelt che fixar il visur." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "In exempel schlià",
              text: "**NAUZIST** → metta -ZIUN d'ina vart → S, T, A restan → **STA** → STA + ZIUN = **STAZIUN**.",
            },
          ],
        },
        {
          id: "pertge",
          h2: "Pertge che gieus da pleds fan plaschair al tscharvè",
          blocks: [
            {
              t: "p",
              text: "Maschadar bustabs e furmar pleds ta sforza da tschertgar il pled en la memoria sin ina via nunusitada: betg da la significaziun tar il pled, mabain dad in pugn bustabs tar il pled ch'è zuppà lien. Gist questa tschertga fa il mument da la scuverta uschè bel.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Tgi che gioga regularmain, chatta pli svelt gruppas da bustabs e pleds. Ina buna disa, betg ina terapia: tenor la perscrutaziun davart il trenament dal tscharvè resta il progress surtut en l'incumbensa exercitada.",
            },
          ],
        },
      ],
      faq: [
        { q: "Tge è in anagram?", a: "In pled u ina frasa che resulta, sch'ins metta ils bustabs d'in auter pled en in nov urden e dovra mintga bustab ina giada. «Aur» ed «ura» èn in exempel: ils medems trais bustabs, dus pleds." },
        { q: "Datti in limit da temp?", a: "Gea. Mintga pled ha ses agen temp: var ina minuta en ils nivels simpels e main che 20 secundas en ils pli auts." },
        { q: "È quai in program che schlia anagrams?", a: "Na, igl è in gieu: ti chattas il pled senza agid. In program che furma pleds per tai è insatge auter." },
        { q: "Poss jau giugar dalunga?", a: "Gea, sin questa pagina datti ina versiun da 60 secundas, en la quala ti furmas tants pleds sco pussaivel." },
        { q: "È il gieu gratuit?", a: "Gea, el è in dals gieus gratuits en Brainura, senza reclama." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Memory / Gieu da memoria ─────────────────────────
  {
    key: "card-match",
    slug: "gieu-da-memoria",
    name: "Pèrs da chartas",
    blurb: "Volva las chartas e chatta tut ils pèrs che tutgan ensemen.",
    page: {
      title: "Gieu da memoria online: Memory per creschids",
      description:
        "Gieu da memoria online per creschids: volva duas chartas e chatta tut ils pèrs, sco en il Memory. Champs da 4×4 fin 8×8 e cussegls per memorisar.",
      h1: "Gieu da memoria online: chatta ils pèrs",
      cluster: "gieu da memoria · Memory · chattar pèrs",
      lead:
        "Il gieu da memoria classic, enconuschent sco Memory: per intginas secundas vesas ti tut las chartas, lura volvas ti adina duas e tschertgas tut ils pèrs cun uschè paucs sbagls sco pussaivel. Sin questa pagina pos ti giugar dalunga.",
      howToPlay: [
        { title: "Memorisescha", text: "A l'entschatta d'ina runda èn tut las chartas avertas per in curt mument. Tegna endament tantas sco pussaivel." },
        { title: "Volva duas", text: "Las chartas vegnan zuppadas. Clicca sin duas per las volver." },
        { title: "Pèr u indicaziun", text: "Sch'ellas èn tuttina, restan ellas avertas. Uschiglio sa volvan ellas enavos, ma ussa enconuschas ti dus ulteriurs lieus." },
        { title: "Svida il champ", text: "Chatta tut ils pèrs cun uschè paucs sbagls sco pussaivel." },
      ],
      sections: [
        {
          id: "champs",
          h2: "Uschia creschan ils champs",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pèrs: dal champ 4×4 fin 8×8" },
                { value: "3 s → 1 s", label: "per memorisar avant che las chartas sa volvan" },
                { value: "Gratuit", label: "en l'app, senza reclama" },
              ],
            },
            {
              t: "table",
              head: ["Champ", "Pèrs", "Tge che ti dovras"],
              rows: [
                ["**4×4**, nivel 1", "8", "Las chartas èn simplas da tegnair endament."],
                ["Champs mesauns", "pass per pass dapli", "Tegna endament intginas chartas segir empè da tuttas per bunamain."],
                ["**8×8**, nivels auts", "32", "Ina strategia: guarda retscha per retscha e na perda betg las chartas gia vesidas."],
              ],
            },
            {
              t: "p",
              text: "Il nivel suonda tes resultat: sch'i va bain, crescha el; en in di pli flaivel sa sbassa el in zic. Sin gronds champs na duessas ti betg volver ina charta casuala, sche ti enconuschas gia in pèr segir.",
            },
            shot("Pèrs da chartas", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "cussegls",
          h2: "Chattar pèrs pli svelt: uschia tegnas ti endament dapli chartas",
          blocks: [
            {
              t: "ul",
              items: [
                "**Paucas, ma segiras.** Tegna endament ina retscha u in chantun, uschè ditg che las chartas èn avertas. Tgi che vul tschiffar l'entir champ, na sa a la fin savens nagut segir.",
                "**Di en il chau quai che ti vesas.** «Giat, a sanestra sisum» resta meglier endament che mo il maletg.",
                "**L'emprim ils urs.** Chantuns ed urs èn pli simpels da memorisar che chaschettas amez in grond champ.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Il tric cun il «pèr regalà»",
              text: "Ti n'enconuschas anc nagin pèr? Volva l'emprim ina **nova charta** che ti n'has anc betg vis. Sch'ella correspunda ad ina charta che ti has endament, è il pèr tes.",
            },
          ],
        },
        {
          id: "tge-trena",
          h2: "Tge che quest gieu da memoria trenescha",
          blocks: [
            {
              t: "p",
              text: "Il gieu pretenda surtut la **memoria da lavur visuala**, il curt magasin per l'apparientscha da las chaussas e lur lieu. Mintga sbagl agiuntescha ina charta ed in lieu che ti stos tegnair endament, fin che ti chattas il pèr.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Tals gieus megliereschan la memoria en la vita da mintgadi.",
                  fact: "Exercizi meglierescha segiramain tes resultat en il gieu; cumprovas per in effect sin la memoria en la vita da mintgadi mancan quasi dal tut.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Quant tegna tia memoria?",
              text: "Fa il test da memoria gratuit online: cifras enavant ed enavos u ina successiun en in giatter.",
              button: "Tar il test",
            },
          ],
        },
      ],
      faq: [
        { q: "Co gioga ins il Memory?", a: "Tut las chartas èn zuppadas. En mintga tratg volvas ti duas: sch'ellas èn tuttina, has ti chattà in pèr; uschiglio las volvas ti enavos e tegnas endament nua ch'ellas eran. Il gieu finescha, cura che tut ils pèrs èn chattads." },
        { q: "È in gieu da memoria er insatge per creschids?", a: "Gea: el è ina moda simpla ed allegraivla d'empruvar la memoria curta visuala, e gronds champs sfidan era giugadras e giugaders versads. Spetga progress en il gieu; empermischuns d'ina meglra memoria en la vita da mintgadi na conferma la perscrutaziun betg." },
        { q: "Quantas chartas datti?", a: "En Brainura cumenza il gieu cun 16 chartas (8 pèrs), ed en ils nivels ils pli auts èn quai 64 (32 pèrs)." },
        { q: "È il gieu gratuit?", a: "Gea. El è in dals 13 gieus gratuits da Brainura, senza reclama. Sin questa pagina pos ti era giugar directamain online." },
        { q: "Tge è la meglra strategia?", a: "Memorisescha bain paucs lieus, uschè ditg che las chartas èn avertas, volva novas chartas avant che sminar e prenda in pèr enconuschent dalunga. Sin gronds champs vala la strategia dapli che la fortuna." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 ─────────────────────────
  {
    key: "merge-numbers",
    slug: "gieu-2048",
    name: "Unir dumbers",
    blurb: "Stumpla las plattinas, unescha dumbers eguals e va uschè lontan sco pussaivel.",
    page: {
      title: "Gieu 2048 online: reglas, strategia e cussegls",
      description:
        "Gioga 2048 online: co ch'il gieu funcziuna, co che las plattinas s'uneschan e la strategia dal chantun che gudogna. Senza limit da temp e senza reclama.",
      h1: "Gieu 2048: reglas, strategia, record",
      cluster: "gieu 2048 · 2048 online · strategia 2048",
      lead:
        "En il gieu 2048 stumplas ti tut las plattinas a medem temp, dumbers eguals s'uneschan a lur summa e la finamira è ina plattina uschè gronda sco pussaivel, avant ch'il champ è plain. La strategia la pli impurtanta è simpla: tegna la plattina la pli gronda en in chantun.",
      howToPlay: [
        { title: "Stumpla", text: "Cun las tastas da frizza u cun il det movas ti tut las plattinas a medem temp en ina direcziun." },
        { title: "Unescha", text: "Duas plattinas egualas che s'entaupan daventan ina cun la valur dubla: 2 + 2 = 4, 4 + 4 = 8 ed uschia vinavant." },
        { title: "Nova plattina", text: "Suenter mintga tratg cumpara ina pitschna plattina nova en ina chaschetta vida." },
        { title: "Adina pli aut", text: "Il gieu finescha, cura che nagin tratg na mida pli il champ. Tes resultat è la plattina la pli gronda." },
      ],
      sections: [
        {
          id: "puncts",
          h2: "Il gieu 2048 en Brainura: puncts e stailas",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "plattina per ★" },
                { value: "512", label: "plattina per ★★" },
                { value: "1024", label: "plattina per ★★★" },
              ],
            },
            {
              t: "p",
              text: "En la versiun da Brainura na datti nagins nivels: mintga partida è la medema engiavinera e la difficultad è il champ sez. **I na dat nagin limit da temp e nagin limit da tratgs**: «Unir dumbers» è pia il gieu ruassaivel da Brainura. El recumpensa tgi che pensa intgins tratgs ordavant, betg reflexs svelts.",
            },
            shot("Unir dumbers", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategia",
          h2: "Strategia per 2048: uschia gudognas ti",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tscherna in chantun", text: "Tegna là la plattina la pli gronda. Bunamain mintga buna partida sa sviluppa enturn in chantun, cun ils gronds dumbers per lung d'in ur." },
                { title: "Gioga cun duas u trais direcziuns", text: "Mintgatant stos ti bandunar il chantun: lura po ina pitschna plattina prender il plaz da la gronda." },
                { title: "Tegna plain l'ur", text: "Sche la retscha cun las grondas plattinas è adina plaina, na disturban tratgs a sanestra u a dretga betg l'urden." },
                { title: "Unescha baud las pitschnas", text: "Dus e quatters dispers empleneschan svelt il champ e fineschan la partida." },
              ],
            },
            {
              t: "compare",
              good: { title: "Fa", items: ["Construir ina retscha descendenta per lung d'in ur", "Pensar in tratg ordavant", "Rumir baud las pitschnas plattinas"] },
              bad: { title: "Evitescha", items: ["Stumplar en tut las quatter direcziuns", "Prender la gronda plattina or dal chantun", "Laschar s'accumular pitschnas plattinas"] },
            },
          ],
        },
        {
          id: "exempel",
          h2: "Uschia s'uneschan las plattinas: in exempel",
          blocks: [
            {
              t: "table",
              head: ["Tratg", "Retscha sin il champ", "Tge che capita"],
              rows: [
                ["Entschatta", "2 · 2 · 4 · 8", "Quatter plattinas en ina retscha"],
                ["A sanestra", "4 · 4 · 8 · —", "Ils dus 2 daventan in 4, ils auters glischnan"],
                ["Puspè a sanestra", "8 · 8 · — · —", "Ils dus 4 daventan in 8"],
                ["Puspè a sanestra", "16 · — · — · —", "Ils dus 8 daventan in 16"],
              ],
              note: "Ina plattina s'unescha maximalmain ina giada per tratg: perquai dovra questa chadaina trais tratgs.",
            },
          ],
        },
        {
          id: "istorgia",
          h2: "2048 online: danunder ch'il gieu vegn",
          blocks: [
            {
              t: "p",
              text: "Gieus cun plattinas che s'uneschan èn daventads extrem populars l'onn 2014, suenter in gieu en il web cun code avert e cun la plattina 2048 sco finamira, inspirà da gieus pli vegls per telefonins. Las reglas emprenda ins en paucas secundas, ma la planisaziun è surprendentamain profunda.",
            },
          ],
        },
      ],
      faq: [
        { q: "È «Unir dumbers» il medem sco 2048?", a: "Las reglas èn las medemas: stumplar, unir dumbers eguals e betg laschar emplenir il champ. En Brainura survegns ti stailas per las plattinas 256, 512 e 1024, betg pir per 2048." },
        { q: "Datti in limit da temp?", a: "Na. Nagin temp e nagin limit da tratgs: ti pos ponderar mintga tratg en ruaus." },
        { q: "Tge è il record?", a: "La plattina 2048 è mo la finamira classica: cun ina buna strategia cuntanscha il champ dumbers bler pli gronds, e persunas versadas arrivan a plattinas sco 4096 e 8192. En Brainura quinta tes agen record." },
        { q: "Co gudogna ins?", a: "Tegna la plattina la pli gronda en in chantun, construescha ina retscha descendenta per lung da quest ur ed evitescha tratgs che prendan la gronda plattina or dal chantun." },
        { q: "È il gieu gratuit?", a: "Gea, el è gratuit en Brainura e senza reclama. E sin questa pagina giogas ti dalunga online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "reglas-da-sudoku",
    name: "Sudoku",
    blurb: "Il classic 9×9, sudoku diagonal e sudoku pèr-spèr, senza reclama.",
    page: {
      title: "Reglas da sudoku: schliar sudokus cun 3 tecnicas",
      description:
        "Las reglas da sudoku, las trais tecnicas las pli utilas per schliar ed ils nivels. Sudoku senza reclama en Brainura: classic, diagonal e pèr-spèr.",
      h1: "Reglas da sudoku e trais tecnicas che gidan",
      cluster: "reglas da sudoku · schliar sudoku · sudoku diagonal",
      lead:
        "Las reglas da sudoku èn simplas: emplenescha mintga retscha, mintga colonna e mintga bloc da 3×3 cun ils dumbers dad 1 fin 9, senza repetiziuns. Cumenza cun las chaschettas, nua che mo in dumber è pussaivel, e tschertga lura dumbers che han mo pli in plaz en lur bloc: uschia schlias ti las bleras engiavineras.",
      howToPlay: [
        { title: "Emplenescha il giatter", text: "Mintga retscha, colonna e bloc da 3×3 cuntegna ils dumbers dad 1 fin 9." },
        { title: "Naginas repetiziuns", text: "In dumber na dastga betg cumparair duas giadas en ina retscha, colonna u en in bloc." },
        { title: "Sco che ti vuls", text: "L'emprim la chaschetta e lura il dumber, u l'emprim il dumber e lura las chaschettas. Ils dumbers èn directamain sut il giatter." },
        { title: "Notizias e far enavos", text: "Noda pussaivladads ed annullescha mintga tratg. In dumber fauss svanescha dal giatter." },
      ],
      sections: [
        {
          id: "schliar",
          h2: "Dapli che reglas da sudoku: trais tecnicas per schliar",
          blocks: [
            {
              t: "table",
              head: ["Tecnica", "Uschia funcziuna ella"],
              rows: [
                ["**Singul zuppà**", "Contempla in dumber suenter l'auter. Sch'il 7 po star mo en ina chaschetta d'in bloc, tutga el là, era sche quella chaschetta avess anc autras pussaivladads."],
                ["**Singul avert**", "Sch'i resta mo in dumber pussaivel en ina chaschetta, al scriva."],
                ["**Pèr**", "Duas chaschettas en ina retscha, nua che mo ils medems dus dumbers èn pussaivels: quels stritgas ti da las autras chaschettas da la retscha."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Cussegl per las variantas",
              text: "En il sudoku diagonal èn las duas diagonalas retschas supplementaras: controllescha ellas a medema moda. En il sudoku pèr-spèr parta il segn «pèr» u «spèr» las pussaivladads d'ina chaschetta en mez, gia avant che ti cumenzas.",
            },
          ],
        },
        {
          id: "variantas",
          h2: "Las reglas da las variantas: da simpel fin diagonal",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Engiavinera", "Tge che mida"],
              rows: [
                ["1–10", "Classic", "46 dumbers dads, nagin limit da temp: i basta da guardar bain"],
                ["11–30", "Classic", "Damain dumbers dads, in limit da temp vegn vitiers"],
                ["31–50", "**Sudoku diagonal**", "Era las duas diagonalas principalas cuntegnan ils dumbers dad 1 fin 9"],
                ["a partir da 51", "**Sudoku pèr-spèr**", "Mintga chaschetta vida è marcada sco pèra u spèra"],
                ["Ils pli auts", "Maschadà", "Las variantas s'alterneschan, strusch dapli che ventg dumbers dads"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reclamas, dal tut naginas" },
                { value: "1", label: "schliaziun per engiavinera, chattada cun logica" },
                { value: "Gratuit", label: "in da 13 gieus gratuits" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "pertge",
          h2: "Per tge è il sudoku bun?",
          blocks: [
            {
              t: "p",
              text: "Il sudoku na dovra nagin quint, mo logica: mintga dumber che ti scrivas è ina pitschna conclusiun. Ina moda ruassaivla e captivanta da sa concentrar per intginas minutas. Sco tar tut las engiavineras è l'avantatg surtut en il gieu sez; in effect sin autras abilitads n'è betg cumprovà. E sche ti tschertgas in'app cun notizias e senza reclama: Brainura ha ina.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Killer-sudoku e tecnicas sco X-wing tutgan tar ils roms pli grevs dal gener. En il mintgadi vegns ti lontan cun las trais tecnicas survart.",
            },
          ],
        },
      ],
      faq: [
        { q: "Tge èn las reglas dal sudoku?", a: "Il giatter da 9×9 è partì en nov blocs da 3×3. En mintga retscha, mintga colonna e mintga bloc sto mintga dumber dad 1 fin 9 star exactamain ina giada." },
        { q: "Co schlia ins in sudoku svelt?", a: "Emplenescha l'emprim tut las chaschettas cun ina suletta pussaivladad e tschertga lura singuls zuppads, dumber per dumber. Las notizias ta spargnan da tegnair endament las pussaivladads, ed il buttun per far enavos prenda la tema dals sbagls." },
        { q: "Datti in'app senza reclama?", a: "Brainura n'ha nagina reclama. Il sudoku è gratuit, sco era 12 auters gieus; Premium avra il rest dals 28 gieus." },
        { q: "Tge è in sudoku diagonal?", a: "Ina varianta, en la quala era las duas diagonalas principalas cuntegnan mintga dumber dad 1 fin 9 exactamain ina giada, ultra da las retschas, colonnas e dals blocs." },
        { q: "Ha mintga sudoku ina schliaziun?", a: "Gea, mintg'engiavinera en Brainura ha exactamain ina schliaziun, e quella chattas ti cun logica." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Assoziaziuns ─────────────────────────
  {
    key: "word-groups",
    slug: "gieu-da-pleds",
    name: "Associaziuns",
    blurb: "Parta ils pleds sin il champ en gruppas zuppadas.",
    page: {
      title: "Gieu da pleds: associaziuns e gruppas zuppadas",
      description:
        "Il gieu da pleds «Associaziuns» en Brainura: parta 16 pleds en gruppas zuppadas, cun pleds che paran d'ir a prà en duas. Reglas, exempels e cussegls.",
      h1: "Gieu da pleds: chatta las gruppas zuppadas",
      cluster: "gieu da pleds · associaziuns · gruppas da pleds",
      lead:
        "En quest gieu tutga mintga pled sin il champ tar exactamain ina gruppa zuppada, e tia incumbensa è da chattar tuttas. La trapla: intgins pleds paran d'ir a prà en duas gruppas a medem temp.",
      howToPlay: [
        { title: "Guarda il champ", text: "Mintga pled tutga tar ina gruppa zuppada." },
        { title: "Tscherna ina gruppa", text: "Clicca sin ils pleds da la gruppa. Ella sa serra, cura che ti tschernas l'ultim pled." },
        { title: "Fauss?", text: "Ina tscherna faussa cumpara curt en cotschen e vegn stizzada." },
        { title: "Nivels pli auts", text: "Pli tard vegnan vitiers pleds senza gruppa, categorias parentadas ed in limit da temp." },
      ],
      sections: [
        {
          id: "difficultad",
          h2: "Danunder che la difficultad vegn",
          blocks: [
            { t: "p", text: "Qua na crescha la difficultad betg cun il dumber da pleds, mabain cun las **traplas**:" },
            {
              t: "ul",
              items: [
                "**Pleds cun duas significaziuns** che van a prà en duas categorias sin il medem champ.",
                "**Categorias parentadas**, nua che las significaziuns quasi sa cuvran.",
                "**Pleds supplementars** che na tutgan tar nagina gruppa.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "La gruppa evidenta è savens ina trapla",
              text: "Tschertga l'emprim ina gruppa senza pleds dubius e spargna quella che attira per la fin.",
            },
            shot("Associaziuns", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "exempels",
          h2: "Associaziuns da pleds: exempels da traplas",
          blocks: [
            {
              t: "table",
              head: ["Pled", "En tge gruppas ch'el pudess ir a prà"],
              rows: [
                ["**MIEUR**", "Animals, u apparats per il computer"],
                ["**FEGL**", "Parts d'ina planta, u chaussas da palpiri"],
                ["**CLAV**", "Chaussas per serrar in isch, u segns da musica"],
                ["**LINGUA**", "Parts da la bucca, u quai ch'ins emprenda a scola"],
              ],
              note: "Pleds d'exempel, betg part d'in vair champ: els mussan co ch'ina significaziun dubla daventa ina trapla.",
            },
          ],
        },
        {
          id: "schliar",
          h2: "Uschia schlias ti in champ",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Chatta ils pleds clers", text: "In pled cun mo ina significaziun tradescha sia categoria cun segirezza." },
                { title: "Tschertga significaziuns dublas", text: "Pleds che pon esser substantiv e verb u che van a prà en dus temas èn las traplas." },
                { title: "Dumbra", text: "Sch'ina gruppa para d'avair in pled da memia, tutga in dals pleds tar in'autra gruppa." },
                { title: "Il pli grev a la fin", text: "Cura ch'il rest è a ses lieu, sa schlia l'ultima gruppa savens da sasez." },
              ],
            },
          ],
        },
        {
          id: "lingua",
          h2: "In agen gieu da pleds per mintga lingua",
          blocks: [
            {
              t: "p",
              text: "Las collecziuns da pleds en l'app n'èn betg translaziuns. Mintga lingua ha ses agens pleds e sias atgnas categorias, perquai che bunas traplas funcziunan mo en ina lingua: gieus cun duas significaziuns survivan darar ina translaziun. Ina collecziun rumantscha na datti anc betg; las reglas ed ils exempels sin questa pagina gidan en mintga lingua.",
            },
          ],
        },
      ],
      faq: [
        { q: "Tge èn associaziuns da pleds?", a: "Pleds ch'èn colliads tras lur significaziun: ina categoria, in tema u ina qualitad cuminaivla. En il gieu «Associaziuns» partas ti ils pleds sin il champ en las gruppas, tar las qualas els tutgan." },
        { q: "Pertge va in pled a prà en duas gruppas?", a: "Quai è intenziun. Pleds che paran da tutgar tar duas categorias fan il gieu grev. Ma mo ina partiziun metta mintga pled en la dretga gruppa." },
        { q: "È il gieu gratuit?", a: "Gea, «Associaziuns» è gratuit en Brainura e senza reclama." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Crusch da matematica ─────────────────────────
  {
    key: "math-cross",
    slug: "pleds-cruschads-cun-dumbers",
    name: "Crusch da matematica",
    blurb: "Metta ils dumbers uschia che tut ils quints èn gists, en retschas e colonnas.",
    page: {
      title: "Pleds cruschads cun dumbers: reglas e cussegls",
      description:
        "Pleds cruschads cun dumbers per creschids: metta ils dumbers da la reserva uschia che tut ils quints èn gists. Reglas, urden da las operaziuns e nivels.",
      h1: "Pleds cruschads cun dumbers: reglas e cussegls",
      cluster: "pleds cruschads cun dumbers · gieus da matematica · engiavineras cun dumbers",
      lead:
        "«Crusch da matematica» funcziuna sco pleds cruschads, ma cun dumbers: mintga retscha e mintga colonna è in quint, ed ils dumbers da la reserva ston vegnir uschia en las chaschettas vidas che tut las equaziuns èn gistas. Mintga dumber da la reserva dovras ti exactamain ina giada.",
      howToPlay: [
        { title: "Guarda il giatter", text: "Mintga retscha e mintga colonna è in quint." },
        { title: "Metta in dumber", text: "Clicca sin in dumber en la reserva e lura sin ina chaschetta vida." },
        { title: "Mintga dumber ina giada", text: "Clicca sin in dumber mess per al prender davent. In dumber fauss returna en la reserva." },
        { title: "Da sanestra a dretga", text: "Ils quints vegnan legids da sanestra a dretga e da sisum fin giudim, senza che la multiplicaziun haja prioritad." },
      ],
      sections: [
        {
          id: "exempel",
          h2: "In exempel schlià pass per pass",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Retscha: □ + 4 = 9", text: "I manca mo in dumber ed ins al vesa dalunga: 9 − 4 = **5**." },
                { title: "Colonna: 5 × □ = 15", text: "Il 5 stat gia en la cruschada: en la chaschetta vida vegn pia **3**." },
                { title: "Controllescha la reserva", text: "Sch'i dat mo in 3 en la reserva, è la chaschetta schliada e ti cuntinueschas cun ils auters dumbers." },
              ],
            },
            { t: "p", text: "Sin questa pagina na pos ti betg giugar: il gieu è en l'app Brainura, qua chattas ti las reglas ed ils cussegls." },
          ],
        },
        {
          id: "tge-trena",
          h2: "Gieus da matematica per creschids: tge ch'els treneschan",
          blocks: [
            {
              t: "p",
              text: "Pauc quintar, bler cumbinar: mintga dumber sto ir a prà en dus quints a medem temp, en la retscha ed en la colonna. Ti midas adina tranter quintar e controllar e tegnas endament tge dumbers che ti has gia duvrà. Igl è dapli logica ch'aritmetica.",
            },
            {
              t: "compare",
              good: { title: "Tge che captivescha", items: ["Betg mo quintar, mabain tscherner il dretg dumber", "Las cruschadas tranter ils quints èn indicaziuns", "Sbagls vesas ti dalunga: il dumber returna"] },
              bad: { title: "Tge che ti na duessas betg spetgar", items: ["In'explicaziun sco en scola", "Sminar na gida betg: la reserva è limitada", "Victorias simplas en ils nivels auts"] },
            },
          ],
        },
        {
          id: "urden",
          h2: "La regla che surprenda",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Nagina prioritad tranter las operaziuns",
              text: "Mintga quint fas ti exactamain en l'urden scrit: **3 + 4 × 2 = 14**, perquai che 3 + 4 = 7 e lura 7 × 2 = 14.",
            },
            shot("Crusch da matematica", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "nivels",
          h2: "Uschia creschan ils nivels",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operaziuns"],
              rows: [
                ["1–4", "Adiziun"],
                ["5–12", "+ subtracziun"],
                ["13–24", "+ multiplicaziun"],
                ["a partir da 25", "+ divisiun (il segn «:»)"],
              ],
            },
            { t: "p", text: "Ils giatters creschan **da 7 fin 14 quints**: dapli chaschettas vidas, dumbers pli gronds e chadainas da quints pli lungas." },
          ],
        },
        {
          id: "schliar",
          h2: "Uschia schlias ti pleds cruschads cun dumbers",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Cumenza cun ina largia", text: "En in quint, nua che mo in dumber manca, pos ti calcular la chaschetta dalunga." },
                { title: "Dovra la reserva", text: "Mintga dumber exista ina giada. Sche mo in dumber va a prà en ina chaschetta, al metta là: lura croda el davent per las autras." },
                { title: "Las cruschadas èn la clav", text: "In dumber en la cruschada da dus quints sto esser gist en la retscha ed en la colonna." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Tge è ina «Crusch da matematica»?", a: "In giatter, nua che retschas e colonnas furman quints empè da pleds. Ils dumbers che mancan mettas ti uschia che mintga equaziun è gista." },
        { q: "Co schlia ins talas engiavineras?", a: "Cumenza cun quints, nua che mo in dumber manca, e cumpareglia lura cun la reserva: mintga dumber vegn duvrà ina giada. Cruschadas da dus quints ta gidan a stritgar pussaivladads faussas." },
        { q: "Pertge è 3 + 4 × 2 qua 14?", a: "Mintga quint en il giatter vegn fatg strictamain da sanestra a dretga, senza prioritad: l'emprim 3 + 4 = 7, lura 7 × 2 = 14." },
        { q: "È il gieu gratuit?", a: "El è in gieu Premium che fa part da l'abunament Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Quints svelts ─────────────────────────
  {
    key: "quick-math",
    slug: "quintar-a-chau",
    name: "Quints svelts",
    blurb: "Quinta a chau cunter il temp: da simplas adiziuns fin a quints en plirs pass.",
    page: {
      title: "Quintar a chau: trics ed exercizis cunter il temp",
      description:
        "Quintar a chau per creschids: exercizis cunter il temp, da l'adiziun fin a la divisiun. Nivels e trics per quintar pli svelt en il gieu «Quints svelts».",
      h1: "Quintar a chau per creschids",
      cluster: "quintar a chau · trics per quintar · gieu da quintar",
      lead:
        "Il princip è simpel: ti survegns in quint, pliras respostas ed in temp limità. Tscherna la resposta correcta uschè svelt sco pussaivel: la sveltezza dat puncts supplementars.",
      howToPlay: [
        { title: "Legia", text: "Il quint cumpara sisum sin il visur." },
        { title: "Tscherna ina resposta", text: "Clicca sin la resposta correcta tranter las pussaivladads." },
        { title: "Na targlina betg", text: "La sveltezza dat puncts supplementars per mintga resposta correcta." },
        { title: "Il resultat", text: "A la fin da la runda vesas ti tia precisiun e tes puncts." },
      ],
      sections: [
        {
          id: "nivels",
          h2: "Uschia creschan ils nivels",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operaziuns", "Respostas per tscherner"],
              rows: [
                ["1–10", "Adiziun, pitschens dumbers", "3–4"],
                ["11–30", "+ subtracziun", "dapli cun mintga nivel"],
                ["31–40", "+ multiplicaziun", "dapli cun mintga nivel"],
                ["41+", "+ divisiun; sisum dumbers fin 200", "fin 6"],
              ],
            },
            {
              t: "p",
              text: "Cun sis respostas na tanscha sminar betg pli. Il nivel suonda tes resultats: uschia restas ti adina là, nua che ti stos ta concentrar, ma pos anc gudagnar.",
            },
            shot("Quints svelts", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trics",
          h2: "Trics per quintar a chau pli svelt",
          blocks: [
            {
              t: "table",
              head: ["Tric", "Exempel"],
              rows: [
                ["**Arrundar e curreger**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Parter il dumber**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**L'emprim stimar**", "Sche ti tschernas tranter pliras respostas, elimineschas ti cun ina stimaziun savens dalunga las bleras"],
                ["**Emprender puncts fixs**", "Quadrats fin 15 e multipels da 25 e 12 scursaneschan blers quints ad in mument"],
                ["**Parter en mez empè da divider**", "36 : 4 = 36 : 2 : 2 = 9"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "L'emprim la precisiun, lura la sveltezza. Ina resposta svelta e faussa custa dapli ch'ina correcta ed in zic pli plauna.",
            },
          ],
        },
        {
          id: "pertge",
          h2: "Pertge exercitar quai sco creschì",
          blocks: [
            {
              t: "p",
              text: "Quintar senza calculatur è in'abilitad sco mintga autra: exercizis curts e regulars la fan pli svelta e pli simpla. Quai è util per parter il quint en l'ustaria, per cumparegliar pretschs en butia u per controllar in dumber a la lavur. In gieu fa be pli legher da restar vidlonder.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Prenda quai sco exercizi per in'abilitad utila, betg sco «stimulaziun dal tscharvè»: la perscrutaziun chatta il progress il pli cler gist en l'incumbensa exercitada. Exercizis da scola èn in'autra categoria; quest gieu è per creschids.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "E quant sveltas èn tias reacziuns?",
              text: "Fa il test da reacziun gratuit: clicca cura ch'il champ daventa verd.",
              button: "Tar il test",
            },
          ],
        },
      ],
      faq: [
        { q: "Tge exercizi per quintar va bain per creschids?", a: "In exercizi che s'adatta a tes nivel ed agiuntescha in zic squitsch da temp. «Quints svelts» en Brainura fa omadus, e «Crusch da matematica» agiuntescha in'engiavinera, nua che mintga dumber sto ir a prà en dus quints." },
        { q: "Tge operaziuns datti?", a: "L'emprim l'adiziun, lura la subtracziun (a partir dal nivel 11), la multiplicaziun (a partir da 31) e la divisiun (a partir da 41)." },
        { q: "Co emprenda ins a quintar svelt?", a: "Cun curts exercizis mintga di ed intgins trics: arrundar e curreger, parter dumbers ed enconuscher puncts fixs sco ils quadrats fin 15. Dà l'emprim paisa a la precisiun, la sveltezza vegn suenter." },
        { q: "È il gieu gratuit?", a: "Gea, el è in dals gieus gratuits da Brainura, senza reclama." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
