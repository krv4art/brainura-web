// Íslenskar leikjasíður, seinni hluti (17.12.2026). Ávarp „þú“. „Speglalestur“ (mirror-reading) er ekki hér:
// lestrarleikir eru faldir á íslensku í appinu, því lestrartextar á íslensku eru ekki til.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./is-games";

const U = "2026-12-17";

export const IS_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Reitir (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Reitir",
    blurb: "Japanska þrautin Shikaku: skiptu töflunni í rétthyrninga eftir tölunum.",
    page: {
      title: "Shikaku: reglur rökþrautarinnar",
      description:
        "Shikaku er japönsk rökþraut: skiptu töflunni í rétthyrninga með flatarmál jafnt tölunni sem er inni í þeim. Reglur, ráð og borð í Brainura.",
      h1: "Shikaku: rökþrautin með rétthyrningum",
      cluster: "Shikaku · rökþrautir fyrir fullorðna · japanskar þrautir",
      lead:
        "Shikaku er japönsk rökþraut: skiptu töflunni í rétthyrninga þannig að hver rétthyrningur innihaldi nákvæmlega eina tölu og talan sé jöfn flatarmáli hans. Þú telur aðeins reiti, restin er rökhugsun. Í Brainura heitir leikurinn „Reitir“.",
      howToPlay: [
        { title: "Teiknaðu", text: "Dragðu fingurinn yfir töfluna til að teikna rétthyrning." },
        { title: "Ein tala á hvern hluta", text: "Í hverjum rétthyrningi stendur nákvæmlega ein tala." },
        { title: "Flatarmál = tala", text: "Fjöldi reita er jafn tölunni." },
        { title: "Fylltu allt", text: "Þektu alla töfluna án gata eða skörunar. Pikkaðu á rétthyrning til að fjarlægja hann." },
      ],
      sections: [
        {
          id: "form",
          h2: "Hvaða rétthyrninga hver tala leyfir",
          blocks: [
            {
              t: "table",
              head: ["Tala", "Mögulegir rétthyrningar", "Hvernig það hjálpar"],
              rows: [
                ["1", "1×1", "Alltaf einn reitur: teiknaðu hann strax"],
                ["4", "1×4, 2×2, 4×1", "Þrjú form, oft passar aðeins eitt"],
                ["5, 7 (frumtölur)", "1×5, 5×1 · 1×7, 7×1", "Aðeins beinar ræmur: í mesta lagi tvær áttir"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Fjögur form: bíddu þar til nágrannarnir eru leystir"],
              ],
            },
            shot("Reitir", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "leysa",
          h2: "Svona leysirðu Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Byrjaðu á því augljósa", text: "Einir og tölur í horni eða klemmdar á milli annarra talna hafa oft aðeins eitt mögulegt form." },
                { title: "Skoðaðu auða reiti", text: "Ef aðeins rétthyrningur einnar tölu nær til reits tilheyrir reiturinn þeirri tölu. Það opnar oft erfiða þraut." },
                { title: "Notaðu frumtölurnar", text: "5 eða 7 er alltaf bein ræma: þú athugar í mesta lagi tvær áttir." },
                { title: "Athugaðu eftir hvern leik", text: "Hver rétthyrningur tekur möguleika frá nágrönnunum. Sjáðu hvaða tölur við hliðina eru nú ótvíræðar." },
              ],
            },
          ],
        },
        {
          id: "rokthrautir",
          h2: "Rökþrautir fyrir fullorðna: borð og uppruni",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "fyrstu töflurnar, margar vísbendingar" },
                { value: "10×10", label: "stærstu töflurnar, færri vísbendingar" },
                { value: "1", label: "lausn á hverja þraut, án ágiskana" },
              ],
            },
            {
              t: "p",
              text: "Töflurnar stækka um 6×6, 7×7 og 8×8 upp í 9×9 og 10×10. Þrautin kemur frá Japan, þar sem þrautablöð gerðu hana þekkta; annars staðar í heiminum heitir hún **Shikaku** („skiptu í ferninga“), í Brainura „Reitir“.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Ekki rugla saman við Shikaku úr Naruto",
              text: "Ef þú leitar að orðinu birtist líka persóna úr anime-þáttunum Naruto. Hún hefur ekkert með þrautina að gera: hér snýst allt um rétthyrninga og tölur.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hverjar eru reglurnar í Shikaku?", a: "Skiptu töflunni í rétthyrninga þannig að hver rétthyrningur innihaldi nákvæmlega eina tölu og flatarmálið sé jafnt þeirri tölu. Hver reitur tilheyrir einhverjum rétthyrningi." },
        { q: "Þarf að giska?", a: "Nei. Hver þraut í Brainura hefur nákvæmlega eina lausn sem þú finnur með rökhugsun." },
        { q: "Hvaða rökþrautir líkjast Shikaku?", a: "Sudoku og kakuro tilheyra sömu fjölskyldu talnaþrauta á töflu. Sudoku er líka í Brainura." },
        { q: "Eru „Reitir“ ókeypis?", a: "Þetta er Premium-leikur sem fylgir Premium-áskriftinni." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spegilteikning ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "spegilteikning",
    name: "Spegilteikning",
    blurb: "Teiknaðu hinn helming myndarinnar, samhverfan um ásinn.",
    page: {
      title: "Spegilteikning: teiknaðu samhverfa helminginn",
      description:
        "Spegilteikning sem leikur fyrir rúmskynjun: teiknaðu samhverfa helminginn af mynd, reit fyrir reit. Regla samhverfunnar, borð og ráð.",
      h1: "Spegilteikning: kláraðu samhverfu myndina",
      cluster: "spegilteikning · samhverfa · teikna spegilmynd",
      lead:
        "Helmingur myndarinnar er á töflu. Teiknaðu hinn helminginn: nákvæma spegilmynd í spegli á punktalínuásnum, með fingrinum, reit fyrir reit.",
      howToPlay: [
        { title: "Byrjaðu við ásinn", text: "Pikkaðu á upphafspunktinn á punktalínunni." },
        { title: "Teiknaðu", text: "Hreyfðu fingurinn. Línan helst bein og horn læsist þegar þú skiptir um stefnu." },
        { title: "Leiðréttu varlega", text: "Ef þú ferð aftur yfir línuna þína strokast hún út, en hvert útstrokað horn kostar nákvæmni." },
        { title: "Mark", text: "Náðu markhringnum og sjáðu hversu nákvæmur helmingurinn þinn er." },
      ],
      sections: [
        {
          id: "hvers-vegna-erfitt",
          h2: "Hvers vegna spegilteikning er erfiðari en hún lítur út fyrir",
          blocks: [
            {
              t: "p",
              text: "Spegill víxlar hægri og vinstri en lætur upp og niður í friði. Höndin vill bara afrita formið, svo hver beygja er lítil ákvörðun: að ásnum eða frá honum? Því lengra sem línan fer frá ásnum, því auðveldara er að missa fjarlægðina: villu upp á einn reit við fyrsta hornið dregurðu með þér alla leið í markið.",
            },
            {
              t: "table",
              head: ["Borð", "Hvað þú sérð meðan þú teiknar"],
              rows: [
                ["1–10", "Réttu leiðina sem dauft spor"],
                ["11+", "Ekkert: þú teiknar blint, lausnin birtist við markið"],
                ["Hærra", "Fleiri horn og fleiri aðskildir hlutar í myndinni"],
              ],
            },
            shot("Spegilteikning", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "regla",
          h2: "Að teikna spegilmynd á töflu: reglan í þremur línum",
          blocks: [
            {
              t: "p",
              text: "Spegilsamhverfa er alls staðar: fiðrildavængir, framhliðar margra húsa, laufblað, okkar eigið andlit sem er samt aldrei alveg samhverft. Af því að við sjáum hana sífellt virðist auðvelt að líkja eftir henni. Heilinn þekkir samhverft form strax, en að byggja það punkt fyrir punkt er annað mál: þú þarft að mæla fjarlægðir og snúa stefnum í huganum.",
            },
            {
              t: "table",
              head: ["Á fyrirmyndinni", "Í helmingnum sem þú teiknar"],
              rows: [
                ["Tveir reitir vinstra megin við ásinn", "Tveir reitir hægra megin við ásinn"],
                ["Lína upp til hægri", "Lína upp til vinstri"],
                ["Horn ofarlega", "Horn í sömu hæð"],
              ],
              note: "Fjarlægðirnar frá ásnum haldast þær sömu, láréttum stefnum er snúið við, hæðin breytist ekki.",
            },
          ],
        },
        {
          id: "rad",
          h2: "Svona teiknarðu hinn helminginn nákvæmlega",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Fylgdu fyrst með augunum", text: "Ein yfirferð meðfram fyrirmyndinni áður en þú byrjar sparar útstrokun seinna." },
                { title: "Teldu reiti, ekki giska", text: "Hvert speglað horn er jafn langt frá ásnum og upprunalega hornið." },
                { title: "Horn fyrir horn", text: "Finndu næsta horn fyrirmyndarinnar, speglaðu staðsetningu þess og dragðu fyrst þá línuna." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ekki spegilteiknipróf rannsóknarstofunnar",
              text: "Í klassíska rannsóknarverkefninu teiknarðu eftir mynd á meðan þú sérð aðeins eigin hönd í spegli. Hér sérðu höndina eins og venjulega og speglaða helminginn teiknarðu á eigin spýtur.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hvað þjálfar spegilteikning?", a: "Rúmskynjun: að halda formi í huganum og snúa því. Skemmtileg æfing í einmitt þeirri færni; loforð um mikinn ávinning fyrir heilann staðfesta rannsóknir ekki." },
        { q: "Er þetta það sama og að teikna með báðum höndum í einu?", a: "Nei. Að teikna með báðum höndum í einu er samhæfing: fyrir það er Brainura með leikinn „Samhliða teikning“. Hér teiknar ein hönd samhverfa helminginn." },
        { q: "Er þetta spegilprófið úr sálfræðinni?", a: "Nei. Í klassíska prófinu teiknarðu eftir mynd og horfir á höndina í spegli. Hér sérðu höndina eins og venjulega og teiknar speglaða helminginn á eigin spýtur." },
        { q: "Er leikurinn ókeypis?", a: "Þetta er Premium-leikur sem fylgir Premium-áskriftinni." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Giskaðu á tilfinninguna (svipbrigði) ─────────────────────────
  {
    key: "read-the-face",
    slug: "svipbrigdi",
    name: "Giskaðu á tilfinninguna",
    blurb: "Nefndu tilfinninguna í andlitinu, frá breiðu brosi til votts af fyrirlitningu.",
    page: {
      title: "Svipbrigði: leikur til að þekkja tilfinningar",
      description:
        "Leikurinn „Giskaðu á tilfinninguna“: lestu tilfinningar úr svipbrigðum, frá breiðu brosi til fyrirlitningar, og lærðu að greina á milli þeirra sem líkjast.",
      h1: "Svipbrigði: lestu tilfinningar úr andlitinu",
      cluster: "svipbrigði · þekkja tilfinningar · örsvipbrigði",
      lead:
        "Meginreglan er einföld: andlit birtist og þú nefnir tilfinninguna sem það tjáir. Á háum borðum verða svipbrigðin fíngerðari, birtast í brot úr sekúndu eða sýna aðeins augun. Þannig þjálfarðu að lesa tilfinningar úr svipbrigðum, í stuttum umferðum.",
      howToPlay: [
        { title: "Horfðu", text: "Andlit birtist. Pikkaðu á tilfinninguna sem það sýnir." },
        { title: "Svaraðu hratt", text: "Því hraðar sem þú svarar, því fleiri stig fyrir hvert andlit." },
        { title: "Lærðu af villunum", text: "Rangt? Andlitið birtist með fullum svip og rétta heitið lýsist upp." },
        { title: "Vaxtu", text: "Tilfinningarnar verða fíngerðari og svörin líkari. Seinna birtist andlitið aðeins í svip, stundum sjást bara augun." },
      ],
      sections: [
        {
          id: "thekkja",
          h2: "Að þekkja tilfinningar: svona greinirðu svipbrigði",
          blocks: [
            {
              t: "table",
              caption: "Hverju þú átt að leita að",
              head: ["Tilfinning", "Einkenni"],
              rows: [
                ["**Gleði** (ósvikin)", "Kinnarnar lyftast og broshrukkur sjást í kringum augun. Kurteisisbros situr oft bara á vörunum."],
                ["**Undrun**", "Augabrúnirnar lyftast í boga, augun galopnast, hakan sígur."],
                ["**Ótti**", "Líka galopin augu, en augabrúnirnar dragast saman og varirnar teygjast út til hliðanna."],
                ["**Reiði**", "Augabrúnirnar síga og dragast saman, varirnar þrýstast saman."],
                ["**Viðbjóður**", "Nefið hrukkast, efri vörin lyftist."],
                ["**Fyrirlitning**", "Öðrum megin: annað munnvikið spennist og lyftist."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ótti eða undrun?",
              text: "Í báðum galopnast augun. Horfðu á augabrúnirnar: lyftar í boga eru undrun, dregnar saman eru ótti.",
            },
            shot("Giskaðu á tilfinninguna", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "andlit",
          h2: "Andlit teiknuð með kóða: svona verða þau til",
          blocks: [
            {
              t: "p",
              text: "Andlitin eru teiknuð af appinu sjálfu út frá vöðvahreyfingunum sem hvert svipbrigði samanstendur af, samkvæmt **Facial Action Coding System (FACS)** sem vísindafólk notar. Þannig getur leikurinn stillt nákvæmlega hversu sterkur svipurinn er og sýnt sömu tilfinningu á andlitum á ólíkum aldri og með ólíkt útlit.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "tilfinningar: þær sex klassísku auk fyrirlitningar" },
                { value: "1", label: "þeirra sést aðeins öðrum megin á andlitinu" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "En örsvipbrigði?",
              text: "Stutt leiftur andlitsins á háum borðum minnir á svokölluð örsvipbrigði. En þetta er æfing í athygli á andlitum, enginn „lygamælir“: út frá svipbrigðum er ekki hægt að skera áreiðanlega úr um hvort einhver lýgur.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Er hægt að verða betri í að þekkja tilfinningar?", a: "Með æfingu þekkir fólk svipbrigði hraðar og af meira öryggi í verkefnum eins og þessu. Í raunverulegu samtali skipta samhengi, rödd og líkamsstaða líka máli: líttu á leikinn sem þjálfun í athygli, ekki sem samkenndarpróf." },
        { q: "Hvað eru örsvipbrigði?", a: "Mjög stutt, ósjálfráð svipbrigði sem geta sýnt tilfinningu áður en manneskjan nær að fela hana. Hugmyndin er vinsæl, en rannsóknir styðja ekki að hægt sé að nota þau til að afhjúpa lygar." },
        { q: "Hvaða tilfinningar eru í leiknum?", a: "Gleði, sorg, reiði, ótti, undrun, viðbjóður og fyrirlitning, í mismiklum styrk." },
        { q: "Er þetta próf á tilfinningagreind?", a: "Nei. Próf á tilfinningagreind eru spurningalistar um hegðun og sambönd. „Giskaðu á tilfinninguna“ er leikur sem snýst um að lesa svipbrigði." },
        { q: "Er leikurinn ókeypis?", a: "Þetta er Premium-leikur sem fylgir Premium-áskriftinni. „Samkennd“, hraðari leikur um þægileg og óþægileg svipbrigði, fylgir líka Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Línurakning ─────────────────────────
  {
    key: "line-tracing",
    slug: "linurakning",
    name: "Línurakning",
    blurb: "Fylgdu línu í flækjunni með augunum og finndu hvar hún endar.",
    page: {
      title: "Línurakning: æfing í sjónskynjun",
      description:
        "Fylgdu línunni í gegnum flækju aðeins með augunum og finndu hvar hún endar. Æfing í sjónskynjun og athygli fyrir fullorðna.",
      h1: "Línurakning: fylgdu línunni með augunum",
      cluster: "línurakning · sjónskynjun · fylgja línu",
      lead:
        "Vinstra megin tölur, hægra megin bókstafir og í miðjunni hnykill af línum sem skerast. Þú fylgir einni þeirra aðeins með augunum og pikkar á bókstafinn þar sem hún endar. Engin leikskólaverkefni: tugir krossa og klukka.",
      howToPlay: [
        { title: "Finndu upphafið", text: "Undir hnyklinum birtist tala. Finndu línu hennar vinstra megin." },
        { title: "Aðeins með augunum", text: "Haltu augunum á línunni í gegnum alla krossana, án fingurs." },
        { title: "Pikkaðu á endann", text: "Pikkaðu á bókstafinn þar sem línan endar." },
        { title: "Vaxtu", text: "Á háum borðum koma fleiri línur, krossar og lykkjur." },
      ],
      sections: [
        {
          id: "uppruni",
          h2: "Hvaðan hugmyndin kemur",
          blocks: [
            {
              t: "p",
              text: "Leikurinn byggir á **Groffman Visual Tracing Test**, verkefni úr rannsóknum á sjón og athygli: þú fylgir línu í hnykli með augunum án þess að nota fingurinn. Augun þurfa að halda sig á einni leið meðan tugir annarra reyna að draga þau burt.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prófaðu á blaði",
              text: "Teiknaðu fimm langar, hlykkjóttar línur með blýanti sem skerast eins oft og hægt er, settu tölur vinstra megin og bókstafi hægra megin og biddu einhvern að segja hvar lína 3 endar, aðeins með augunum. Skiptið svo um hlutverk. Þú kemst fljótt að því að hvössu krossarnir eru erfiðastir: einmitt þar verða líka flestar villurnar í leiknum.",
            },
            shot("Línurakning", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "rad",
          h2: "Sjónskynjun: svona missirðu ekki línuna",
          blocks: [
            {
              t: "ul",
              items: [
                "**Hægðu á þér við krossa.** Flestar villur verða þar sem tvær línur mætast í hvössu horni. Athugaðu hvert línan þín heldur áfram áður en þú ferð lengra.",
                "**Engar hendur.** Með fingrinum er það auðveldara og einmitt þess vegna snýst þessi leikur um augun.",
                "**Misstirðu línuna? Byrjaðu upp á nýtt.** Farðu aftur í byrjun í stað þess að giska í miðjum hnyklinum.",
              ],
            },
            {
              t: "p",
              text: "Sjónskynjun er samheiti yfir það hvernig heilinn túlkar það sem augun sjá: form, fjarlægðir, stefnur. Hér æfirðu einkum einn hluta hennar, að halda augunum á ákveðinni braut meðan allt annað reynir að trufla.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Önnur æfing aðeins fyrir augun",
              text: "Schulte-taflan: finndu tölurnar frá 1 upp í 25 í röð með jaðarsjóninni.",
              button: "Prófa á netinu",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvað þjálfar þessi æfing?", a: "Að fylgja línu innan um truflanir krefst augnhreyfinga sem elta og valbundinnar athygli. Eins og í öllum heilaþjálfunarleikjum verðurðu einkum betri í leiknum sjálfum." },
        { q: "Hvers vegna á ekki að fylgja línunni með fingrinum?", a: "Með fingrinum er það miklu auðveldara: hann heldur staðnum meðan augun reika. Tilgangurinn er að augun ein haldi leiðinni." },
        { q: "Eru þetta æfingar fyrir börn?", a: "Sjónskynjunarverkefni fyrir leikskóla þjálfa annað. Þessi leikur er fyrir fullorðna: tugir lína sem skerast, lykkjur og klukka." },
        { q: "Er leikurinn ókeypis?", a: "Já, þetta er einn af ókeypis leikjum Brainura, án auglýsinga." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (myndaþrautir) ─────────────────────────
  {
    key: "mathmoji",
    slug: "mathmoji",
    name: "Mathmoji",
    blurb: "Reikningsdæmi með myndum: finndu hvers virði hvert tákn er og leystu síðustu línuna.",
    page: {
      title: "Stærðfræðiþrautir með myndum: emoji-þrautir með svörum",
      description:
        "Stærðfræðiþrautir með myndum fyrir fullorðna: finndu töluna á bak við hvert tákn og leystu síðasta dæmið. Dæmi með svari og algengustu gildrurnar.",
      h1: "Stærðfræðiþrautir með myndum: leikurinn „Mathmoji“",
      cluster: "stærðfræðiþrautir með myndum · reikningsþrautir · emoji þraut",
      lead:
        "Nokkur reikningsdæmi þar sem tákn standa í stað talna. Finndu hvers virði hver mynd er og leystu síðustu línuna. Svona þrautum er deilt ótt og títt á samfélagsmiðlum; í Brainura heitir leikurinn „Mathmoji“.",
      howToPlay: [
        { title: "Horfðu", text: "Hvert tákn stendur fyrir ákveðna tölu." },
        { title: "Leystu skref fyrir skref", text: "Byrjaðu á dæminu með einni óþekktri stærð og settu svo inn." },
        { title: "Svaraðu", text: "Leystu síðustu línuna og veldu rétta svarið." },
      ],
      sections: [
        {
          id: "daemi",
          h2: "Stærðfræðiþrautir með myndum: dæmi með svari",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Aðeins ein tegund tákns, svo epli er **10** virði." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + tveir bananar = 18, svo banani er **4** virði." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "adferd",
          h2: "Reikningsþrautir: aðferðin í fjórum skrefum",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Finndu einföldustu línuna", text: "Þá með einni tegund tákns, eða með tveimur þar sem þú þekkir annað þegar." },
                { title: "Skrifaðu gildið niður", text: "Í huganum eða á blaði: 🍎 = 10. Ekki treysta á tilfinninguna." },
                { title: "Settu inn", text: "Settu fundna gildið inn í hinar línurnar: hver lína hefur nú einni óþekktri stærð færra." },
                { title: "Lestu síðustu línuna aftur", text: "Athugaðu merki, fjölda tákna og hvað er spurt um áður en þú velur svar." },
              ],
            },
            {
              t: "p",
              text: "Þetta er sama aðferð og jöfnuhneppi í skólanum, bara með ávöxtum og dýrum í stað x og y. Sá sem fylgir henni skref fyrir skref gerir miklu færri villur en sá sem giskar eftir augum.",
            },
          ],
        },
        {
          id: "gildrur",
          h2: "Svona forðastu gildrurnar",
          blocks: [
            {
              t: "p",
              text: "Röngu svörin eru ekki tilviljun: þau koma af algengum villum. Of auðvelt svar er þess virði að athuga:",
            },
            {
              t: "ul",
              items: [
                "**ruglað merki**: + lesið sem −;",
                "**gleymdur þáttur**: tákn talið einu sinni í stað tvisvar;",
                "svar sem er **einum of stórt eða of lítið**;",
                "**víxluð gildi** tveggja tákna.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Í sumum þrautum er spurningunni snúið við: þá er spurt um gildi tákns eða merkið sem vantar í dæmið. Lestu fyrst hvað er spurt um og reiknaðu svo.",
            },
          ],
        },
        {
          id: "samfelagsmidlar",
          h2: "Hvers vegna þessum þrautum er deilt svona mikið",
          blocks: [
            {
              t: "p",
              text: "Reikningsdæmi með myndum líta út eins og grín en eru raunveruleg algebra: hvert tákn er breyta og lausnin er sama innsetning og í skólanum. Einfaldar myndir og lúmsk síðasta lína: þess vegna er þeim deilt og svarið rætt.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Þarf maður að vera góður í stærðfræði?", a: "Nei. Dæmin eru einföld, erfiðleikinn liggur í vandlegum lestri og rökhugsun skref fyrir skref." },
        { q: "Eru þetta þrautir fyrir börn?", a: "Fyrstu borðin ráða allir við, en svo koma lúmskari þrautir fyrir fullorðna: gildrur meðal svaranna og öfugar spurningar." },
        { q: "Er „Mathmoji“ ókeypis?", a: "Þetta er Premium-leikur sem fylgir Premium-áskriftinni." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Reikningsslangan ─────────────────────────
  {
    key: "math-snake",
    slug: "reikningsslangan",
    name: "Reikningsslangan",
    blurb: "Stýrðu slöngunni að rétta svarinu: röng tala lýkur leiknum.",
    page: {
      title: "Reikningsslangan: snákaleikur með reikningsdæmum",
      description:
        "Reikningsslangan er snákaleikur með reikningsdæmum: stýrðu slöngunni að rétta svarinu, röng tala lýkur leiknum. Reglur og ráð fyrir þennan stærðfræðileik.",
      h1: "Reikningsslangan: snákur með reikningsdæmum",
      cluster: "Reikningsslangan · snákaleikur · stærðfræðileikur á netinu",
      lead:
        "Klassíski snákaleikurinn með nýjum snúningi: fyrir ofan leikborðið stendur reikningsdæmi og slangan á að éta rétta svarið. Ef þú bítur í ranga tölu er leiknum lokið.",
      howToPlay: [
        { title: "Reiknaðu", text: "Leystu dæmið í talbólunni." },
        { title: "Stýrðu", text: "Með örvatökkunum stýrirðu slöngunni að rétta svarinu." },
        { title: "Engar villur", text: "Röng tala lýkur leiknum samstundis." },
        { title: "Vaxtu", text: "Hvert rétt svar gefur nýtt dæmi og lengri slöngu. Í gegnum jaðrana kemstu út hinum megin, en þú mátt ekki bíta í eigin hala." },
      ],
      sections: [
        {
          id: "tvo-verkefni",
          h2: "Snákaleikur með tvö verkefni í einu",
          blocks: [
            {
              t: "p",
              text: "Leikurinn neyðir þig til að reikna og skipuleggja leið á sama tíma. Að stoppa og hugsa gengur ekki: slangan hreyfist stöðugt, svo svarið þarf að koma meðan þú ert þegar að stýra. Seinna verða dæmin erfiðari og slangan hraðari og lengri.",
            },
            {
              t: "p",
              text: "Þess vegna fer leiðin oftar úrskeiðis en dæmið: meðan þú leitar að útkomunni þarftu að vita hvar höfuð og hali eru og hvaða leið að réttu tölunni er enn auð. Hugarreikningur og skipulagning keppa um sömu athyglina.",
            },
            {
              t: "compare",
              good: { title: "Hægt að laga", items: ["Ranga beygju", "Langan krók", "Að fara í gegnum jaðarinn"] },
              bad: { title: "Leiknum er lokið", items: ["Að éta ranga tölu", "Að bíta í eigin hala"] },
            },
            shot("Reikningsslangan", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "rad",
          h2: "Ráð fyrir snákaleikinn",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Reiknaðu fyrst, stýrðu svo", text: "Ranga beygju er hægt að laga, ranga tölu ekki." },
                { title: "Notaðu jaðrana", text: "Út öðrum megin og inn hinum megin er oft stysta leiðin." },
                { title: "Gættu að halanum", text: "Þegar slangan stækkar skaltu leggja beygjurnar þannig að pláss sé fyrir þá næstu." },
              ],
            },
            {
              t: "p",
              text: "Ef þú þekkir gamla snákaleikinn úr Nokia-símunum er stjórnunin sú sama. Munurinn er að maturinn er hér ekki tilviljunarkenndur: aðeins ein tala á borðinu er sú rétta.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-leikur",
              text: "Premium-leikir fylgja Premium-áskriftinni. Góð byrjun er „Hugarreikningur“, ókeypis þjálfunin í að reikna í huganum.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvers konar reikningur er í leiknum?", a: "Hraður hugarreikningur sem þyngist eftir því sem leikurinn dregst á langinn." },
        { q: "Hvað greinir hann frá venjulegum snákaleik?", a: "Stjórnunin er sú sama, en aðeins einn „matur“ er réttur: rétta svarið við dæminu. Allar aðrar tölur ljúka leiknum, svo reiknaðu fyrst og stýrðu svo." },
        { q: "Er „Reikningsslangan“ ókeypis?", a: "Þetta er Premium-leikur sem fylgir Premium-áskriftinni. Ókeypis valkosturinn er „Hugarreikningur“." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-próf ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-prof",
    name: "Bourdon-próf",
    blurb: "Yfirstrikunarpróf Bourdons sem leikur: finndu og teldu öll markmiðin í töflunni.",
    page: {
      title: "Bourdon-próf: athyglispróf sem leikur",
      description:
        "Bourdon-próf sem leikur fyrir athyglina: teldu bókstafi, tölustafi, teningaaugu eða stjörnumerki. Uppruni prófsins og hvernig þú forðast villur.",
      h1: "Bourdon-próf: klassíska athyglis­prófið sem leikur",
      cluster: "Bourdon-próf · athyglispróf · yfirstrikunarpróf",
      lead:
        "Hér er Bourdon-prófið í leikjaformi: í Brainura færðu töflu fulla af táknum og eitt markmið. Farðu vandlega yfir töfluna, teldu hvert skipti sem markmiðið birtist og veldu réttan fjölda áður en tíminn rennur út.",
      howToPlay: [
        { title: "Skoðaðu markmiðið", text: "Fyrir ofan töfluna stendur bókstafur, tölustafur, teningshlið eða stjörnumerki." },
        { title: "Leitaðu og teldu", text: "Teldu hvert skipti sem markmiðið birtist í töflunni." },
        { title: "Veldu fjölda", text: "Veldu rétta summu meðal svaranna." },
        { title: "Í tæka tíð", text: "Svaraðu áður en tíminn rennur út. Á háum borðum eru töflurnar þéttari og táknin líkari." },
      ],
      sections: [
        {
          id: "utgafur",
          h2: "Fjórar útgáfur",
          blocks: [
            {
              t: "table",
              head: ["Útgáfa", "Hvað þú telur", "Hvar erfiðleikinn liggur"],
              rows: [
                ["**Bókstafir**", "Markbókstafinn", "Bókstafir sem líkjast, eins og D og Ð, P og Þ eða O og Ö"],
                ["**Tölustafir**", "Marktölustafinn", "Tölustafir sem líkjast, eins og 6 og 9"],
                ["**Teningur**", "Teningshlið", "Að greina fimm og sex augu í einni sjónhendingu"],
                ["**Stjörnumerki**", "Mynstur af stjörnum", "Mynstur í stað tákna"],
              ],
            },
            shot("Bourdon-próf", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "hvad-er",
          h2: "Hvað er Bourdon-prófið?",
          blocks: [
            {
              t: "p",
              text: "Verkefnið á rætur að rekja til franska sálfræðingsins **Benjamin Bourdon**, sem í lok 19. aldar lýsti tilraun þar sem bókstafir eru strikaðir yfir. Afbrigði hennar, **yfirstrikunarpróf**, eru enn notuð í sálfræði til að sjá hversu þrautseig og valbundin athygli einhvers er: hversu jafnt manneskjan fer yfir efnið án þess að missa af markmiðum eða telja tvisvar.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Leikur, ekki greining",
              text: "Hjá sálfræðingi er þetta mælitæki með föstu verklagi. Hér er þetta æfingaleikur fyrir fullorðna: niðurstaðan er ekki greining og hana getur aðeins fagmanneskja gert.",
            },
          ],
        },
        {
          id: "fjolskylda",
          h2: "Yfirstrikunarpróf: fjölskylda verkefna",
          blocks: [
            {
              t: "p",
              text: "Á eftir Bourdon hafa mörg svipuð verkefni verið þróuð. Þau hafa öll sömu uppbyggingu: mikið efni að fara yfir, fá markmið innan um tákn sem líkjast og tími sem líður.",
            },
            {
              t: "table",
              head: ["Verkefni", "Hvað þú leitar að"],
              rows: [
                ["**Yfirstrikun bókstafa**", "Einum eða tveimur bókstöfum í röðum af prentuðum bókstöfum"],
                ["**d2-prófið**", "Bókstafnum d með tveimur strikum innan um d og p með annan fjölda strika"],
                ["**Þessi leikur**", "Bókstöfum, tölustöfum, teningshliðum eða stjörnumerkjum, taldir í stað þess að strika yfir"],
              ],
              note: "Í sálfræði eru verkefnin lögð fyrir eftir ströngum reglum; í leiknum eru þau aðeins notuð til æfingar.",
            },
          ],
        },
        {
          id: "an-villna",
          h2: "Athyglispróf án villna: svona ferðu að",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Fylgdu fastri leið", text: "Röð fyrir röð, eins og þegar þú lest. Hopp um töfluna er helsta ástæða þess að markmið gleymast eða eru talin tvisvar." },
                { title: "Teldu jafnóðum", text: "Haltu talningunni gangandi í stað þess að ætla að sjá summuna í einni sjónhendingu." },
                { title: "Athugaðu tákn sem líkjast", text: "Snöggt aukaaugnaráð kostar minna en rangt svar." },
              ],
            },
            {
              t: "p",
              text: "Prófið er líka þekkt úr vali á lestarstjórum og í önnur störf þar sem halda þarf einbeitingunni lengi. Þar er það hluti af föstu ferli; hér geturðu einfaldlega æft þig á eigin hraða.",
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Önnur klassísk æfing fyrir athyglina",
              text: "Stroop-prófið: veldu litinn, ekki orðið, og mældu truflunaráhrifin þín.",
              button: "Prófa á netinu",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hvað mælir yfirstrikunarpróf?", a: "Þrautseiga og valbundna athygli: getuna til að leita lengi og vandlega að markmiði innan um truflandi tákn. Leikjaútgáfan er til æfingar, ekki mælinga." },
        { q: "Er þetta sama Bourdon-próf og sálfræðingar nota?", a: "Nei. Sálfræðingur notar staðlaða útgáfu með föstu verklagi. Þessi leikur fær aðeins hugmyndina að láni og er hugsaður sem þjálfun fyrir fullorðna." },
        { q: "Er leikurinn ókeypis?", a: "Þetta er Premium-leikur sem fylgir Premium-áskriftinni." },
      ],
      updated: U,
    },
  },
];
