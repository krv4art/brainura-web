// Ретороманский (rm, Rumantsch Grischun): страницы игр, часть 2. 27.12.2026. «Чтения в зеркале» нет: текстов для чтения на rm нет.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./rm-games";

const U = "2026-12-27";

export const RM_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Rectanguls",
    blurb: "L'engiavinera giapunaisa Shikaku: parta il giatter en rectanguls tenor ils dumbers.",
    page: {
      title: "Shikaku: reglas da l'engiavinera giapunaisa",
      description:
        "Shikaku è in gieu da logica giapunais: parta il giatter en rectanguls cun ina surfatscha che correspunda al dumber lien. Reglas, cussegls e nivels.",
      h1: "Shikaku: il gieu da logica cun rectanguls",
      cluster: "Shikaku · gieu da logica · engiavinera giapunaisa",
      lead:
        "Shikaku è in gieu da logica giapunais: parta il giatter en rectanguls uschia che mintga rectangul cuntegna exactamain in dumber e che quel correspunda a sia surfatscha. Ti stos mo dumbrar chaschettas, il rest è logica. En Brainura ha il gieu il num «Rectanguls».",
      howToPlay: [
        { title: "Dissegna", text: "Tira il det sur il giatter per dissegnar in rectangul." },
        { title: "In dumber per part", text: "En mintga rectangul stat exactamain in dumber." },
        { title: "Surfatscha = dumber", text: "Il dumber da chaschettas correspunda al dumber lien." },
        { title: "Emplenescha tut", text: "Cuvra l'entir giatter senza largias e senza surposiziuns. Clicca sin in rectangul per al allontanar." },
      ],
      sections: [
        {
          id: "furmas",
          h2: "Tge rectanguls che mintga dumber lubescha",
          blocks: [
            {
              t: "table",
              head: ["Dumber", "Rectanguls pussaivels", "Co che quai gida"],
              rows: [
                ["1", "1×1", "Adina ina chaschetta: dissegna quai dalunga"],
                ["4", "1×4, 2×2, 4×1", "Trais furmas, savens va mo ina"],
                ["5, 7 (numers primars)", "1×5, 5×1 · 1×7, 7×1", "Mo strivlas gradas: maximalmain duas direcziuns"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Quatter furmas: spetga fin ch'ils vischins èn schliads"],
              ],
            },
            shot("Rectanguls", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "schliar",
          h2: "Uschia schlias ti in Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Cumenza cun quai ch'è evident", text: "Ins e dumbers en in chantun u serrads en tranter auters dumbers han savens mo ina furma pussaivla." },
                { title: "Guarda las chaschettas vidas", text: "Sche mo il rectangul d'in sulet dumber po cuntanscher ina chaschetta, tutga la chaschetta tar quel dumber. Quai avra savens in'engiavinera greva." },
                { title: "Dovra ils numers primars", text: "5 u 7 è adina ina strivla grada: ti controlleschas maximalmain duas direcziuns." },
                { title: "Controllescha suenter mintga tratg", text: "Mintga rectangul prenda pussaivladads a ses vischins. Guarda tge dumbers dasperas ch'èn ussa clers." },
              ],
            },
          ],
        },
        {
          id: "nivels",
          h2: "Gieus da logica per creschids: nivels ed origin",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "ils emprims giatters, bleras indicaziuns" },
                { value: "10×10", label: "ils pli gronds giatters, damain indicaziuns" },
                { value: "1", label: "schliaziun per engiavinera, senza sminar" },
              ],
            },
            {
              t: "p",
              text: "Ils giatters creschan da 6×6, 7×7 e 8×8 fin 9×9 e 10×10. L'engiavinera deriva dal Giapun, nua che revistas spezialisadas l'han fatg enconuschenta; en l'ulteriur mund ha ella il num **Shikaku**, en Brainura «Rectanguls».",
            },
            {
              t: "callout",
              kind: "note",
              title: "Betg da confunder cun Naruto",
              text: "Sche ti tschertgas quest pled, cumpara era ina figura da la seria d'anime Naruto. Ella n'ha nagut da far cun l'engiavinera: qua va tut per rectanguls e dumbers.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Tge èn las reglas da Shikaku?", a: "Parta il giatter en rectanguls uschia che mintga rectangul cuntegna exactamain in dumber e che la surfatscha correspunda a quel. Mintga chaschetta tutga tar in rectangul." },
        { q: "Sto ins sminar?", a: "Na. Mintg'engiavinera en Brainura ha exactamain ina schliaziun che ti chattas cun logica." },
        { q: "Tge engiavineras èn sumegliantas?", a: "Sudoku e Kakuro tutgan tar la medema famiglia dad engiavineras cun dumbers en in giatter. Il sudoku datti era en Brainura." },
        { q: "È «Rectanguls» gratuit?", a: "El è in gieu Premium che fa part da l'abunament Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Dissegnar en il spievel ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "dissegnar-en-il-spievel",
    name: "Maletg reflectà",
    blurb: "Dissegna l'autra mesadad dal maletg, simmetrica a l'axa.",
    page: {
      title: "Dissegnar en il spievel: la mesadad simmetrica",
      description:
        "Dissegnar en il spievel sco gieu: cumplettescha la mesadad simmetrica d'in maletg, chaschetta per chaschetta. La regla da la simmetria, nivels e cussegls.",
      h1: "Dissegnar en il spievel: cumplettescha il maletg",
      cluster: "dissegnar en il spievel · simmetria · maletg reflectà",
      lead:
        "La mesadad dal maletg è sin in giatter. Dissegna l'autra mesadad: in maletg exact, sco sch'i stess in spievel sin l'axa punctada, cun il det, chaschetta per chaschetta. Quai para simpel, fin a l'emprim chantun.",
      howToPlay: [
        { title: "Cumenza tar l'axa", text: "Tutga il punct da partenza sin la lingia punctada." },
        { title: "Dissegna", text: "Mova il det. La lingia resta grada ed in chantun sa furma, cura che ti midas direcziun." },
        { title: "Curregia cun quità", text: "Sche ti vas enavos sin tia lingia, vegn ella stizzada, ma mintga chantun stizzà custa precisiun." },
        { title: "Finamira", text: "Cuntanscha il rintg final e guarda quant precisa che tia mesadad è." },
      ],
      sections: [
        {
          id: "pertge-grev",
          h2: "Pertge che dissegnar en il spievel è pli grev ch'i para",
          blocks: [
            {
              t: "p",
              text: "In spievel baratta sanestra e dretga, ma lascha en paus sura e sut. Tes maun vul simplamain copiar la furma, uschia che mintga storta è ina pitschna decisiun: vers l'axa u davent dad ella? Pli lontan che la lingia va da l'axa e pli tgunsch che ti perdas la distanza: in sbagl d'ina chaschetta a l'emprim chantun vegn cun tai fin a la fin.",
            },
            {
              t: "table",
              head: ["Nivel", "Tge che ti vesas durant dissegnar"],
              rows: [
                ["1–10", "La dretga via sco fastiz pallid"],
                ["11+", "Nagut: ti dissegnas a l'orva, la schliaziun cumpara a la fin"],
                ["Pli aut", "Dapli chantuns e dapli parts separadas en il maletg"],
              ],
            },
            shot("Maletg reflectà", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "regla",
          h2: "La simmetria sin il giatter: ina regla en trais lingias",
          blocks: [
            {
              t: "p",
              text: "Simmetria datti dapertut: las alas d'in splerin, la fatschada da bleras chasas, in fegl, nossa atgna fatscha che n'è tuttina mai dal tut simmetrica. Perquai ch'ella ans è uschè enconuschenta, para ella simpla d'imitar. Il tscharvè enconuscha ina furma simmetrica dalunga, ma la construir punct per punct è insatge auter: ti stos mesirar distanzas e volver direcziuns en il chau.",
            },
            {
              t: "table",
              head: ["Sin il model", "En la mesadad che ti dissegnas"],
              rows: [
                ["Duas chaschettas a sanestra da l'axa", "Duas chaschettas a dretga da l'axa"],
                ["Ina lingia ensi vers dretga", "Ina lingia ensi vers sanestra"],
                ["In chantun sisum", "In chantun a la medema autezza"],
              ],
              note: "Las distanzas da l'axa restan las medemas, las direcziuns orizontalas sa volvan, l'autezza na mida betg.",
            },
          ],
        },
        {
          id: "cussegls",
          h2: "Uschia dissegnas ti precis l'autra mesadad",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Suonda l'emprim cun ils egls", text: "Guardar ina giada l'entir model avant che cumenzar spargna pli tard stizzar." },
                { title: "Dumbra chaschettas, na smina betg", text: "Mintga chantun reflectà è tuttina lontan da l'axa sco il chantun original." },
                { title: "Chantun per chantun", text: "Chatta il proxim chantun dal model, reflectescha sia posiziun e tira l'emprim quella lingia." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Betg il test dal labor",
              text: "En l'incumbensa classica da la perscrutaziun suondas ti in maletg, entant che ti vesas tes agen maun mo en in spievel. Qua vesas ti tes maun sco adina e dissegnas sez la mesadad reflectada.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Tge trenescha quest gieu?", a: "L'imaginaziun spaziala: tegnair ina furma en il chau e la volver. In exercizi divertent per gist questa abilitad; empermischuns da gronds avantatgs per il tscharvè na conferma la perscrutaziun betg." },
        { q: "È quai il medem sco dissegnar cun dus mauns?", a: "Na. Dissegnar cun dus mauns a medem temp è coordinaziun: persuenter ha Brainura in agen gieu. Qua dissegna in maun la mesadad simmetrica." },
        { q: "È quai il test dal spievel da la psicologia?", a: "Na. En il test classic suondas ti in maletg e guardas tes maun en in spievel. Qua vesas ti tes maun sco adina e dissegnas sez la mesadad reflectada." },
        { q: "È il gieu gratuit?", a: "El è in gieu Premium che fa part da l'abunament Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Enconuscher emoziuns ─────────────────────────
  {
    key: "read-the-face",
    slug: "enconuscher-emoziuns",
    name: "Tge emoziun è quai?",
    blurb: "Numna l'emoziun sin la fatscha, dal surrir largià fin al fastiz da spretsch.",
    page: {
      title: "Enconuscher emoziuns: in gieu cun fatschas",
      description:
        "Enconuscher emoziuns sin fatschas, dal surrir fin al spretsch: in gieu en rundas curtas. Tge segns ch'i dat e co ch'ins differenziescha emoziuns sumegliantas.",
      h1: "Enconuscher emoziuns: leger fatschas",
      cluster: "enconuscher emoziuns · expressiuns da la fatscha · microexpressiuns",
      lead:
        "Il princip è simpel: ina fatscha cumpara e ti numnas l'emoziun ch'ella exprima. En ils nivels auts daventan las expressiuns pli finas, cumparan mo per ina fracziun d'ina secunda u mussan mo ils egls. Uschia exerciteschas ti dad enconuscher emoziuns, en rundas curtas.",
      howToPlay: [
        { title: "Guarda", text: "Ina fatscha cumpara. Clicca sin l'emoziun ch'ella mussa." },
        { title: "Respunda svelt", text: "Pli svelt che ti respundas e dapli puncts che ti survegns per fatscha." },
        { title: "Emprenda dals sbagls", text: "Fauss? La fatscha cumpara cun l'expressiun cumpletta ed il dretg num s'illuminescha." },
        { title: "Crescha", text: "Las emoziuns daventan pli finas e las respostas pli sumegliantas. Pli tard cumpara la fatscha mo in mument, mintgatant vesas ti mo ils egls." },
      ],
      sections: [
        {
          id: "segns",
          h2: "Enconuscher emoziuns: ils segns en la fatscha",
          blocks: [
            {
              t: "table",
              caption: "Tge guardar",
              head: ["Emoziun", "Segns"],
              rows: [
                ["**Plaschair** (sincer)", "Las gautas s'auzan ed enturn ils egls sa furman faudas. In surrir curtaschaivel resta savens mo sin ils lefs."],
                ["**Surpraisa**", "Las survantscheglias s'auzan en in artg, ils egls èn averts, il mintun sa sbassa."],
                ["**Tema**", "Era qua ils egls averts, ma las survantscheglias sa contracteschan ed ils lefs sa stendan vers las varts."],
                ["**Gritta**", "Las survantscheglias sa sbassan e sa contracteschan, ils lefs èn smatgads ensemen."],
                ["**Disgust**", "Il nas fa faudas, il lef sura s'auza."],
                ["**Spretsch**", "Sin ina vart: in chantun da la bucca sa stenda e s'auza."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tema u surpraisa?",
              text: "Tar omaduas èn ils egls fitg averts. Guarda las survantscheglias: auzadas en in artg è quai surpraisa, contractadas è quai tema.",
            },
            shot("Tge emoziun è quai?", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "fatschas",
          h2: "Fatschas dissegnadas cun code: uschia naschan ellas",
          blocks: [
            {
              t: "p",
              text: "Las fatschas dissegna l'app sezza, sin basa dals moviments dals musculs che furman mintga expressiun, tenor il **Facial Action Coding System (FACS)** che la scienza dovra. Uschia po il gieu reglar exactamain quant ferma che l'expressiun è e mussar la medema emoziun sin fatschas da differenta vegliadetgna ed apparientscha.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emoziuns: las sis classicas plus il spretsch" },
                { value: "1", label: "dad ellas vesas ti mo sin ina vart da la fatscha" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "E las microexpressiuns?",
              text: "Las fatschas che cumparan mo in mument en ils nivels auts regordan a las uschenumnadas microexpressiuns. Ma quai è in exercizi d'attenziun per fatschas, betg in «detectur da manzegnas»: or da l'expressiun da la fatscha na po ins betg concluder cun segirezza, sch'ina persuna di manzegnas.",
            },
            PREMIUM,
          ],
        },
        {
          id: "cussegls",
          h2: "Uschia differenzieschas ti emoziuns sumegliantas",
          blocks: [
            {
              t: "ul",
              items: [
                "**L'emprim ils egls e las survantscheglias**, lura la bucca: in surrir po ins far aposta, la part sura da la fatscha main.",
                "**Cumpareglia las duas varts.** Sche mo in chantun da la bucca s'auza, èsi spretsch.",
                "**Tschertga la tensiun.** Gritta e tema contracteschan la fatscha, surpraisa la avra.",
              ],
            },
          ],
        },
      ],
      faq: [
        { q: "Po ins daventar meglier en quai?", a: "Cun exercizi enconuscha ins expressiuns pli svelt e cun dapli segirezza en incumbensas sco questa. En in vair discurs quintan era il context, la vusch ed il corp: prenda il gieu sco exercizi d'attenziun, betg sco test d'empatia." },
        { q: "Tge èn microexpressiuns?", a: "Expressiuns fitg curtas ed involuntaras che pon mussar in'emoziun, avant che la persuna la po zuppar. L'idea è populara, ma la perscrutaziun na sustegna betg il diever per scuvrir manzegnas." },
        { q: "Tge emoziuns datti en il gieu?", a: "Plaschair, tristezza, gritta, tema, surpraisa, disgust e spretsch, en differenta fermezza." },
        { q: "È quai in test da l'intelligenza emoziunala?", a: "Na. Tests da l'intelligenza emoziunala èn questiunaris davart cumportament e relaziuns. Quest gieu exercitescha mo da leger expressiuns da la fatscha." },
        { q: "È il gieu gratuit?", a: "El è in gieu Premium che fa part da l'abunament Premium. In segund gieu pli svelt davart expressiuns agreablas e dischagreablas tutga era tar Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Labirint da lingias ─────────────────────────
  {
    key: "line-tracing",
    slug: "labirint-da-lingias",
    name: "Suonda la lingia",
    blurb: "Suonda cun ils egls ina lingia tras il labirint e chatta nua ch'ella finescha.",
    page: {
      title: "Labirint da lingias: in exercizi per ils egls",
      description:
        "Labirint da lingias: suonda ina lingia mo cun ils egls e chatta nua ch'ella finescha. In exercizi per percepziun visuala ed attenziun, per creschids.",
      h1: "Labirint da lingias: suonda la via cun ils egls",
      cluster: "labirint da lingias · percepziun visuala · suandar ina lingia",
      lead:
        "A sanestra dumbers, a dretga bustabs ed amez in labirint da lingias che sa cruschan. Ti suondas ina dad ellas mo cun ils egls e cliccas sin il bustab, nua ch'ella finescha. Nagina incumbensa da scolina: dunsainas cruschadas ed in limit da temp.",
      howToPlay: [
        { title: "Chatta l'entschatta", text: "Sut las lingias cumpara in dumber. Chatta sia lingia da la vart sanestra." },
        { title: "Mo cun ils egls", text: "Suonda la lingia tras tut las cruschadas, senza duvrar il det." },
        { title: "Clicca sin la fin", text: "Clicca sin il bustab, nua che la lingia finescha." },
        { title: "Crescha", text: "En ils nivels auts vegnan vitiers dapli lingias, cruschadas e schlingias." },
      ],
      sections: [
        {
          id: "origin",
          h2: "Danunder ch'il labirint da lingias vegn",
          blocks: [
            {
              t: "p",
              text: "Il gieu sa basa sin il **Groffman Visual Tracing Test**, in'incumbensa da la perscrutaziun davart vesida ed attenziun: ti suondas ina lingia en in embrugl cun ils egls, senza il det. Ils egls ston restar sin ina via, entant che dunsainas autras als emprovan da trair davent.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Emprova quai sin palpiri",
              text: "Dissegna cun in rispli tschintg lingias lungas e stortas che sa cruschan uschè savens sco pussaivel, scriva dumbers a sanestra e bustabs a dretga e dumonda insatgi, nua che la lingia 3 finescha, mo cun ils egls. Baratta lura las rollas. Ti vegns a remartgar spert che las cruschadas en in angul piz èn las pli grevas: gist là capitan era ils blers sbagls en il gieu.",
            },
            shot("Suonda la lingia", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "cussegls",
          h2: "Percepziun visuala: uschia na perdas ti betg la lingia",
          blocks: [
            {
              t: "ul",
              items: [
                "**Va pli plaun tar las cruschadas.** Ils blers sbagls capitan, nua che duas lingias s'entaupan en in angul piz. Guarda nua che tia lingia va vinavant, avant che cuntinuar.",
                "**Senza mauns.** Cun il det èsi pli simpel, e gist perquai va quest gieu per ils egls.",
                "**Pers la lingia? Cumenza da nov.** Turna a l'entschatta empè da sminar amez l'embrugl.",
              ],
            },
            {
              t: "p",
              text: "Percepziun visuala è in term general per la moda co ch'il tscharvè interpretescha quai ch'ils egls vesan: furmas, distanzas, direcziuns. Qua exerciteschas ti surtut ina part: tegnair ils egls sin ina via, entant che tut il rest disturba.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "In ulteriur exercizi per ils egls",
              text: "La tabella da Schulte: chatta ils dumbers dad 1 fin 25 en urden cun la vesida periferica.",
              button: "Empruvar online",
            },
          ],
        },
        {
          id: "nivels",
          h2: "Uschia daventa la via pli greva",
          blocks: [
            {
              t: "p",
              text: "A l'entschatta sa cruschan mo paucas lingias e la via resta clera. Cun mintga nivel crescha il dumber da lingias, las cruschadas daventan pli spessas e schlingias mainan l'egliada per in mument enavos. Sch'i na va betg uschè bain, sa sbassa il nivel puspè in zic.",
            },
          ],
        },
      ],
      faq: [
        { q: "Tge trenescha quest exercizi?", a: "Suandar ina lingia tranter distracziuns pretenda moviments dals egls controllads ed attenziun selectiva. Sco tar tut ils gieus da quest gener daventas ti surtut meglier en il gieu sez." },
        { q: "Pertge betg suandar la lingia cun il det?", a: "Cun il det èsi bler pli simpel: el tegna il lieu, entant ch'ils egls sa perdan. La finamira è ch'ils egls sulets chattian la via." },
        { q: "È quai in exercizi per uffants?", a: "Incumbensas per la percepziun visuala en scolina exerciteschan insatge auter. Quest gieu è per creschids: dunsainas lingias che sa cruschan, schlingias ed in limit da temp." },
        { q: "È il gieu gratuit?", a: "Gea, el è in dals gieus gratuits da Brainura, senza reclama." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji ─────────────────────────
  {
    key: "mathmoji",
    slug: "engiavineras-da-matematica",
    name: "Mathmoji",
    blurb: "Quints cun maletgs: chatta la valur da mintga simbol e schlia l'ultima lingia.",
    page: {
      title: "Engiavineras da matematica cun emojis e schliaziun",
      description:
        "Engiavineras da matematica cun maletgs per creschids: chatta il dumber davos mintga simbol e schlia l'ultim quint. Exempel cun resposta e traplas frequentas.",
      h1: "Engiavineras da matematica cun maletgs: «Mathmoji»",
      cluster: "engiavineras da matematica · quints cun maletgs · engiavineras cun emojis",
      lead:
        "Intgins quints cun emojis empè da dumbers. Chatta la valur da mintga maletg e schlia l'ultima lingia. Talas engiavineras vegnan savens cundivididas en las raits socialas; en Brainura ha il gieu il num «Mathmoji».",
      howToPlay: [
        { title: "Guarda", text: "Mintga simbol stat per in tschert dumber." },
        { title: "Schlia pass per pass", text: "Cumenza cun il quint cun ina nunenconuschenta e remplazza lura." },
        { title: "Respunda", text: "Schlia l'ultima lingia e tscherna la resposta correcta." },
      ],
      sections: [
        {
          id: "exempel",
          h2: "Engiavineras da matematica: in exempel cun resposta",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Mo ina sort da simbol: in mail vala pia **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + duas bananas = 18: ina banana vala pia **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Quints cun maletgs: la metoda en quatter pass",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Chatta la lingia la pli simpla", text: "Quella cun ina sort da simbol u cun duas, da las qualas ti enconuschas gia ina." },
                { title: "Noda la valur", text: "En il chau u sin palpiri: 🍎 = 10. Na ta fida betg da tes sentiment." },
                { title: "Remplazza", text: "Metta la valur chattada en las autras lingias: mintga lingia ha ussa ina nunenconuschenta damain." },
                { title: "Legia anc ina giada l'ultima lingia", text: "Controllescha ils segns, il dumber da simbols e tge che vegn dumandà, avant che tscherner." },
              ],
            },
            {
              t: "p",
              text: "Quai è la medema metoda sco tar sistems d'equaziuns a scola, mo cun fritga ed animals empè dad x e y. Tgi che la suonda pass per pass, fa bler damain sbagls che tgi che smina.",
            },
          ],
        },
        {
          id: "traplas",
          h2: "Uschia eviteschas ti las traplas",
          blocks: [
            {
              t: "p",
              text: "Las respostas faussas n'èn betg casualas: ellas derivan da sbagls frequents. Ina resposta memia simpla vala la paina da controllar:",
            },
            {
              t: "ul",
              items: [
                "**in segn confundì**: + legì sco −;",
                "**in factur emblidà**: in simbol dumbrà ina giada empè da duas;",
                "ina resposta ch'è **in memia gronda u memia pitschna**;",
                "**valurs barattadas** da dus simbols.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "En intginas engiavineras vegn la dumonda vieuta: lura vegn tschertgada la valur d'in simbol u il segn che manca. Legia l'emprim tge che vegn dumandà e quinta pir lura.",
            },
          ],
        },
        {
          id: "raits-socialas",
          h2: "Pertge che talas engiavineras vegnan cundivididas uschè savens",
          blocks: [
            {
              t: "p",
              text: "Quints cun maletgs paran in spass, ma èn vaira algebra: mintga simbol è ina variabla e la schliaziun è il medem remplazzar sco a scola. Simpels maletgs ed in'ultima lingia nauscha: perquai vegnan els cundividids e la resposta discutada.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Sto ins esser bun en matematica?", a: "Na. Ils quints èn simpels, la difficultad è leger exactamain e pensar pass per pass." },
        { q: "Èn quai engiavineras per uffants?", a: "Ils emprims nivels schlian tuts, ma lura vegnan incumbensas pli nauschas per creschids: traplas tranter las respostas e dumondas vieutas." },
        { q: "È «Mathmoji» gratuit?", a: "El è in gieu Premium che fa part da l'abunament Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Serp da matematica ─────────────────────────
  {
    key: "math-snake",
    slug: "gieu-da-la-serp",
    name: "Serp da matematica",
    blurb: "Maina la serp tar la resposta correcta: in dumber fauss finescha il gieu.",
    page: {
      title: "Gieu da la serp cun quints: Serp da matematica",
      description:
        "In gieu da la serp cun quints: maina la serp tar la resposta correcta, in dumber fauss finescha il gieu. Reglas e cussegls per la «Serp da matematica».",
      h1: "Gieu da la serp cun quints",
      cluster: "gieu da la serp · Snake · gieu da matematica",
      lead:
        "Il classic Snake cun in'idea nova: sur il champ stat in quint e la serp sto mangiar la resposta correcta. Sch'ella morda in dumber fauss, è il gieu a fin.",
      howToPlay: [
        { title: "Quinta", text: "Schlia il quint en la vaschia da discurs." },
        { title: "Maina", text: "Cun ils buttuns da frizza mainas ti la serp tar la resposta correcta." },
        { title: "Nagins sbagls", text: "In dumber fauss finescha il gieu immediat." },
        { title: "Crescha", text: "Mintga resposta correcta porta in nov quint ed ina serp pli lunga. Tras l'ur vegns ti or da l'autra vart, ma ti na dastgas betg morder tia atgna cua." },
      ],
      sections: [
        {
          id: "duas-incumbensas",
          h2: "In gieu da la serp cun duas incumbensas a medem temp",
          blocks: [
            {
              t: "p",
              text: "Il gieu ta sforza da quintar e da planisar ina via a medem temp. Sa fermar e ponderar na va betg: la serp sa mova adina, uschia che la resposta sto vegnir, entant che ti mainas gia. Pli tard daventan ils quints pli grevs e la serp pli svelta e pli lunga.",
            },
            {
              t: "p",
              text: "Perquai va la via pli savens a la malura ch'il quint: durant che ti tschertgas il resultat, stos ti savair nua che chau e cua èn e tge via tar il dretg dumber ch'è anc libra. Quintar a chau e planisar concurran per la medema attenziun.",
            },
            {
              t: "compare",
              good: { title: "Sa lascha curreger", items: ["Ina storta faussa", "Ina lunga sviada", "Ir tras l'ur"] },
              bad: { title: "Il gieu è a fin", items: ["Mangiar in dumber fauss", "Morder l'atgna cua"] },
            },
            shot("Serp da matematica", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "cussegls",
          h2: "Cussegls per il gieu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "L'emprim quintar, lura manar", text: "Ina storta faussa po ins curreger, in dumber fauss betg." },
                { title: "Dovra ils urs", text: "Or d'ina vart ed en da l'autra è savens la via la pli curta." },
                { title: "Dà adatg da la cua", text: "Cura che la serp crescha, fa las stortas uschia ch'i resta plaz per la proxima." },
              ],
            },
            {
              t: "p",
              text: "Sche ti enconuschas anc il Snake dals telefonins da Nokia, ta senta ti dalunga a chasa. La differenza: la vivonda n'è qua betg casuala, mo in dumber sin il champ è il dretg.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Gieu Premium",
              text: "Ils gieus Premium fan part da l'abunament Premium. In bun cumenzament è «Quints svelts», il gieu gratuit per quintar a chau.",
            },
          ],
        },
        {
          id: "per-tgi",
          h2: "Per tgi è la serp cun quints?",
          blocks: [
            {
              t: "p",
              text: "Per tut quels che chattan exercizis da quintar lungurus, ma han gugent in zic tensiun. Ils quints cumenzan simpel; la difficultad vegn da la sveltezza e da la serp che crescha. Sche ti vuls quintar senza prescha, è [quintar a chau](/gieus-dal-tscharve/quintar-a-chau) la meglra entschatta.",
            },
          ],
        },
      ],
      faq: [
        { q: "Tge quints datti en il gieu?", a: "Curts quints a chau che daventan pli grevs, pli ditg ch'il gieu dura." },
        { q: "Tge è la differenza tar il Snake normal?", a: "Ti mainas la serp a medema moda, ma mo in pass è il dretg: la resposta correcta dal quint. Tut ils auters dumbers fineschan il gieu; quinta pia l'emprim e maina lura." },
        { q: "È «Serp da matematica» gratuit?", a: "El è in gieu Premium che fa part da l'abunament Premium. L'alternativa gratuita è «Quints svelts»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Test da Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-da-bourdon",
    name: "Test da Bourdon",
    blurb: "Il test classic da stritgar bustabs sco gieu: chatta e dumbra tut ils segns tschertgads.",
    page: {
      title: "Test da Bourdon: il test d'attenziun sco gieu",
      description:
        "Il test da Bourdon sco gieu per l'attenziun: dumbra bustabs, cifras, egls dal dat u constellaziuns. L'origin dal test e co che ti eviteschas sbagls.",
      h1: "Test da Bourdon: il classic test d'attenziun sco gieu",
      cluster: "test da Bourdon · test d'attenziun · test da concentraziun",
      lead:
        "Qua è il test classic en furma da gieu: en Brainura survegns ti in champ plain segns ed in segn da tschertgar. Va tras il champ cun quità, dumbra quantas giadas ch'il segn cumpara e tscherna il dretg dumber avant ch'il temp è scadì.",
      howToPlay: [
        { title: "Guarda il segn", text: "Sur il champ stat in bustab, ina cifra, ina vart dal dat u ina constellaziun." },
        { title: "Tschertga e dumbra", text: "Dumbra mintga giada ch'il segn cumpara sin il champ." },
        { title: "Tscherna il dumber", text: "Tscherna il total correct tranter las respostas." },
        { title: "Ad ura", text: "Respunda avant ch'il temp è scadì. En ils nivels auts èn ils champs pli spess ed ils segns pli sumegliants." },
      ],
      sections: [
        {
          id: "variantas",
          h2: "Quatter variantas",
          blocks: [
            {
              t: "table",
              head: ["Varianta", "Tge che ti dumbras", "Tge ch'è grev"],
              rows: [
                ["**Bustabs**", "Il bustab tschertgà", "Bustabs sumegliants sco b, d e p u m e n"],
                ["**Cifras**", "La cifra tschertgada", "Cifras sumegliantas sco 6 e 9"],
                ["**Dat**", "Ina vart dal dat", "Differenziar tschintg e sis puncts cun in'egliada"],
                ["**Constellaziuns**", "In muster da stailas", "Musters empè da segns"],
              ],
            },
            shot("Test da Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "tge-e-quai",
          h2: "Danunder che quest test vegn",
          blocks: [
            {
              t: "p",
              text: "L'incumbensa va enavos sin il psicolog franzos **Benjamin Bourdon** che ha descrit a la fin dal 19avel tschientaner in experiment, en il qual bustabs vegnan stritgads. Variantas dad el, uschenumnads **tests da stritgar**, vegnan anc adina duvradas en la psicologia per vesair quant persistenta e selectiva che l'attenziun è: quant regularmain ch'ina persuna va tras il material, senza survesair segns u als dumbrar duas giadas.",
            },
            {
              t: "callout",
              kind: "note",
              title: "In gieu, betg ina diagnosa",
              text: "Tar ina psicologa u in psicolog è quai in instrument da mesiraziun cun ina procedura fixa. Qua èsi in gieu per creschids: il resultat n'è nagina diagnosa, ina tala po far mo ina persuna spezialisada.",
            },
          ],
        },
        {
          id: "famiglia",
          h2: "Tests da stritgar: ina famiglia d'incumbensas",
          blocks: [
            {
              t: "p",
              text: "Suenter Bourdon èn vegnidas sviluppadas bleras incumbensas sumegliantas. Tuttas han la medema structura: bler material, paucs segns tschertgads tranter sumegliants ed il temp che passa.",
            },
            {
              t: "table",
              head: ["Incumbensa", "Tge che ti tschertgas"],
              rows: [
                ["**Stritgar bustabs**", "In u dus bustabs en retschas da bustabs stampads"],
                ["**Il test d2**", "Il bustab d cun dus stritgs tranter d e p cun in auter dumber da stritgs"],
                ["**Quest gieu**", "Bustabs, cifras, varts dal dat u constellaziuns, dumbrads empè da stritgads"],
              ],
              note: "En la psicologia vegnan las incumbensas fatgas tenor reglas strictas; en il gieu servan ellas mo ad exercitar.",
            },
          ],
        },
        {
          id: "senza-sbagls",
          h2: "In test d'attenziun senza sbagls: uschia vas ti a l'ovra",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Suonda ina via fixa", text: "Retscha per retscha, sco cun leger. Siglir enturn sin il champ è la raschun principala, pertge che segns vegnan emblidads u dumbrads duas giadas." },
                { title: "Dumbra cuntinuadamain", text: "Dumbra durant ir vinavant, empè d'empruvar da vesair il total cun in'egliada." },
                { title: "Controllescha segns sumegliants", text: "In'egliada supplementara custa damain ch'ina resposta faussa." },
              ],
            },
            {
              t: "p",
              text: "Il test è era enconuschent da la tscherna da manischunzs da locomotivas e per autras professiuns, nua ch'ins sto restar ditg concentrà. Là è el part d'ina procedura fixa; qua pos ti simplamain exercitar en tes agen tempo.",
            },
            {
              t: "cta",
              href: T.stroop,
              title: "In ulteriur classicher per l'attenziun",
              text: "Il test da Stroop: tscherna la colur, betg il pled, e mesira tes effect d'interferenza.",
              button: "Empruvar online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Tge mesira in test da stritgar?", a: "Attenziun persistenta e selectiva: l'abilitad da tschertgar ditg e cun quità in segn tranter auters che disturban. La versiun sco gieu è per exercitar, betg per mesirar." },
        { q: "È quai il medem test che psicologas e psicologs dovran?", a: "Na. Els dovran ina versiun standardisada cun ina procedura fixa. Quest gieu emprenda mo l'idea ed è manegià sco exercizi per creschids." },
        { q: "È il gieu gratuit?", a: "El è in gieu Premium che fa part da l'abunament Premium." },
      ],
      updated: U,
    },
  },
];
