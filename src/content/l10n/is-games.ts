// Íslenskar leikjasíður (17.12.2026, sama sett og DA nema „Speglalestur“: lestrarleikir eru faldir á íslensku í appinu).
// Leikjafræði eins og á ensku síðunum (borið saman við kóða appsins). Heiti leikjanna eins og í appinu
// (lib/models/brain_training/exercise_names/is.dart). Ávarp „þú“; reikningsmerki: deiling „:“, þúsundir með punkti.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-17";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Heiti leiksins er oft aðalleitarorðið: ekki endurtaka það í alt/myndatexta, á stuttri síðu verður það að ofnotkun lykilorða.
  alt: "Skjámynd af leiknum í appinu Brainura",
  caption: "Svona lítur leikurinn út í appinu Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять исландский интерфейс (capture_web.py --lang is).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-leikur",
  text: "Premium-leikir fylgja Premium-áskriftinni.",
};

/** Íslenskar slóðir prófanna (ekkert íslenskt lestrarhraðapróf). */
export const T = {
  memory: "/prof/minnisprof",
  reaction: "/prof/vidbragdsprof",
  schulte: "/prof/schulte-tafla",
  stroop: "/prof/stroop-prof",
};

export const IS_GAMES: LocalizedGame[] = [
  // ───────────────────────── Stafarugl ─────────────────────────
  {
    key: "anagrams",
    slug: "stafarugl",
    name: "Stafarugl",
    blurb: "Búðu til orð úr rugluðum stöfum áður en tíminn rennur út.",
    page: {
      title: "Stafarugl: búðu til orð úr stöfum í kapp við tímann",
      description:
        "Stafarugl sem leikur fyrir fullorðna: búðu til orð úr stöfum meðan tíminn líður. Hvað er stafarugl, hvernig borðin virka og ráð til að leysa orðaþrautir hraðar.",
      h1: "Stafarugl: leikur þar sem þú býrð til orð úr stöfum",
      cluster: "stafarugl · búa til orð úr stöfum · orðaleikur",
      lead:
        "Í þessum leik færðu handfylli af rugluðum stöfum og leitar að orðinu sem leynist í þeim áður en tíminn rennur út. Hvert stafarugl tekur aðeins augnablik, en það er erfitt að hætta.",
      howToPlay: [
        { title: "Horfðu", text: "Skoðaðu ruglaða stafina og finndu orðið sem þeir mynda." },
        { title: "Skrifaðu", text: "Skrifaðu svarið og staðfestu." },
        { title: "Vísbending", text: "Á fyrstu 50 borðunum geturðu beðið um vísbendingu." },
        { title: "Hratt", text: "Hvert orð hefur sína eigin klukku. Leystu eins mörg og þú getur." },
      ],
      sections: [
        {
          id: "bord",
          h2: "Svona þyngjast verkefnin",
          blocks: [
            {
              t: "table",
              head: ["Borð", "Orð", "Hvað breytist"],
              rows: [
                ["1–10", "Einföld hversdagsorð", "Um ein mínúta á orð"],
                ["11–30", "Miðlungserfið", "Minni tími"],
                ["31–40", "Erfið", "Enn minni tími"],
                ["41–50", "Erfið", "**Aukastafir** sem tilheyra ekki orðinu"],
                ["51+", "Erfið", "Aukastafir, **engar vísbendingar**, efst undir 20 sekúndum"],
              ],
            },
            {
              t: "p",
              text: "Frá borði 41 þarftu ekki að nota alla sýnilegu stafina, frá 51 er engin hjálp. Saman gera þau afslappaðan orðaleik að alvöru prófraun á orðaforðann undir tímapressu.",
            },
            shot("Stafarugl", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "hradar",
          h2: "Búðu til orð úr stöfum hraðar: fjögur brögð",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Leitaðu að samsetningum", text: "Íslenska er full af samsettum orðum. Ef þú sérð stutt, kunnuglegt orð í stöfunum skaltu leggja það til hliðar: restin er oft hinn hlutinn." },
                { title: "Leggðu endingar til hliðar", text: "Leitaðu að -ur, -ing, -ill, -ari, -inn. Eftir verður stuttur, einfaldur stofn." },
                { title: "Leitaðu að stafasamböndum", text: "Sambönd eins og sk, st, nd, ng, hl, hj og ll fylgjast oft að. Prófaðu þau fremst eða aftast í orðinu." },
                { title: "Upphátt", text: "Stafir sem þú segir í nýrri röð koma upp um orðið hraðar en einbeitt starandi." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Leyst dæmi",
              text: "**BOGIREGN** → leggðu REGN til hliðar → B, O, G, I eru eftir → **BOGI** → REGN + BOGI = **REGNBOGI**.",
            },
          ],
        },
        {
          id: "hvers-vegna",
          h2: "Hvers vegna orðaleikir gleðja heilann",
          blocks: [
            {
              t: "p",
              text: "Að rugla stöfum og búa til orð úr þeim neyðir þig til að leita að orðinu í minninu eftir óvenjulegri leið: ekki frá merkingu til orðs, heldur frá handfylli stafa til orðsins sem leynist í þeim. Einmitt leitin gerir augnablikið þegar þú finnur það svo ánægjulegt.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Reglulegur leikur gerir leitina að stafasamböndum og orðum hraðari. Góður vani, engin meðferð: samkvæmt rannsóknum á heilaþjálfun haldast framfarirnar einkum í verkefninu sem æft var.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvað er stafarugl?", a: "Orð eða setning sem þú færð með því að raða stöfum annars orðs upp á nýtt og nota hvern staf einu sinni. „Gaman“ og „magna“ eru dæmi: sömu fimm stafirnir, tvö ólík orð." },
        { q: "Eru tímamörk?", a: "Já. Hvert orð hefur sína eigin klukku: um eina mínútu á léttum borðum og undir 20 sekúndum á þeim hæstu." },
        { q: "Er þetta forrit sem leysir stafarugl?", a: "Nei, þetta er leikur: orðið finnurðu án hjálpar. Tól sem búa til orð úr stöfum fyrir þig eru annað mál." },
        { q: "Get ég spilað strax?", a: "Já, á þessari síðu er 60 sekúndna útgáfa þar sem þú býrð til eins mörg orð og þú nærð." },
        { q: "Er Stafarugl ókeypis?", a: "Já, „Stafarugl“ er einn af ókeypis leikjunum í Brainura, án auglýsinga." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Paraspil ─────────────────────────
  {
    key: "card-match",
    slug: "paraspil",
    name: "Paraspil",
    blurb: "Snúðu spilunum við og finndu öll pörin sem eiga saman.",
    page: {
      title: "Paraspil á netinu fyrir fullorðna: finndu pörin",
      description:
        "Paraspil á netinu fyrir fullorðna: mundu spilin, snúðu tveimur í einu og finndu öll pörin. Töflur frá 4×4 upp í 8×8 og ráð til að muna fleiri spil.",
      h1: "Paraspil á netinu fyrir fullorðna",
      cluster: "paraspil · minnisspil · finna pör",
      lead:
        "Klassíska paraspilið fyrir fullorðna: í nokkrar sekúndur sérðu spilin með myndhliðina upp, svo snýrðu tveimur í einu og leitar að öllum pörunum með sem fæstum villum. Á þessari síðu geturðu spilað strax.",
      howToPlay: [
        { title: "Mundu", text: "Í byrjun umferðar liggja öll spilin með myndhliðina upp í stutta stund. Mundu eins mörg og þú getur." },
        { title: "Snúðu tveimur", text: "Spilunum er snúið við. Pikkaðu á tvö til að snúa þeim." },
        { title: "Par eða vísbending", text: "Ef þau eru eins haldast þau uppi. Annars snúast þau aftur við, en nú þekkirðu tvo staði í viðbót." },
        { title: "Hreinsaðu borðið", text: "Finndu öll pörin með sem fæstum villum: færri feilskot, betri niðurstaða." },
      ],
      sections: [
        {
          id: "bord",
          h2: "Svona vaxa borðin",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pör: frá 4×4 töflu upp í 8×8" },
                { value: "3 s → 1 s", label: "til að muna áður en spilunum er snúið" },
                { value: "Ókeypis", label: "í appinu, án auglýsinga" },
              ],
            },
            {
              t: "table",
              head: ["Tafla", "Pör", "Hvað þú þarft"],
              rows: [
                ["**4×4**, borð 1", "8", "Spilin eru auðveld að muna."],
                ["Miðlungsstórar töflur", "fleiri skref fyrir skref", "Mundu nokkur spil örugglega í stað allra óljóst."],
                ["**8×8**, há borð", "32", "Aðferð: skoðaðu röð fyrir röð og haltu í hvert spil sem þú hefur séð."],
              ],
            },
            {
              t: "p",
              text: "Borðið fylgir niðurstöðunni: ef þér gengur vel hækkar það, á verri degi lækkar það aðeins. Á stórum töflum skaltu ekki snúa handahófskenndu spili ef þú þekkir þegar öruggt par.",
            },
            shot("Paraspil", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "rad",
          h2: "Finndu pör hraðar: svona manstu fleiri spil",
          blocks: [
            {
              t: "ul",
              items: [
                "**Lítið en örugglega.** Mundu eina röð eða eitt horn meðan spilin sjást. Sá sem vill grípa alla töfluna man yfirleitt ekkert örugglega.",
                "**Komdu orðum að því sem þú sérð.** „Köttur, efst til vinstri“ sagt í huganum festist betur en myndin ein.",
                "**Jaðrarnir fyrst.** Horn og jaðra er auðveldara að muna en reiti í miðri stórri töflu.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Bragðið með „ókeypis parið“",
              text: "Þekkirðu ekkert par? Snúðu fyrst **nýju spili** sem þú hefur ekki séð. Ef það passar við spil sem þú manst er parið þitt.",
            },
          ],
        },
        {
          id: "hvad-thjalfar",
          h2: "Hvað leikurinn þjálfar",
          blocks: [
            {
              t: "p",
              text: "Leikurinn reynir á **sjónrænt vinnsluminni**, skammtímageymsluna fyrir það hvernig eitthvað leit út og hvar það var. Hvert feilskot bætir við spili og stað sem þú þarft að halda í þar til þú finnur parið.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Svona spil bæta minnið í daglegu lífi.",
                  fact: "Æfing bætir áreiðanlega stigin þín í leiknum; sannanir fyrir því að það smiti yfir á minnið í daglegu lífi vantar nær alveg.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Hversu stór er minnisspönnin þín?",
              text: "Taktu ókeypis minnisprófið á netinu: tölur áfram og afturábak eða röð í töflu.",
              button: "Í prófið",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvernig spilar maður paraspil?", a: "Öll spilin liggja með bakhliðina upp. Í hverri umferð snýrðu tveimur: ef þau eru eins tekurðu parið; annars snýrðu þeim aftur við og manst hvar þau lágu. Leiknum lýkur þegar öll pörin eru fundin." },
        { q: "Er paraspil fyrir fullorðna?", a: "Já: það er einföld og skemmtileg leið til að reyna á sjónræna skammtímaminnið og stórar töflur ögra líka reyndum spilurum. Búðu þig undir framfarir í leiknum; loforð um betra minni í daglegu lífi staðfesta rannsóknir ekki." },
        { q: "Hversu mörg spil eru í leiknum?", a: "Í Brainura byrjar leikurinn með 16 spilum (8 pörum) og á hæstu borðunum eru þau 64 (32 pör)." },
        { q: "Er þetta ókeypis?", a: "Já. Þetta er einn af 12 ókeypis leikjum Brainura, án auglýsinga. Á þessari síðu geturðu líka spilað beint á netinu." },
        { q: "Hver er besta aðferðin?", a: "Mundu nokkra staði vel meðan spilin sjást, snúðu nýjum spilum áður en þú giskar og taktu þekkt par strax. Á stórum töflum sigrar aðferð tilviljun." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Talnasamruni) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-leikur",
    name: "Talnasamruni",
    blurb: "Ýttu kubbunum, sameinaðu eins tölur og náðu eins hátt og þú getur.",
    page: {
      title: "2048 leikur: reglur, aðferð og ráð",
      description:
        "Spilaðu 2048 á netinu: hvernig leikurinn virkar, hvernig kubbarnir sameinast og hornaðferðin sem vinnur. „Talnasamruni“ án klukku og án auglýsinga.",
      h1: "2048 leikur: reglur, aðferð, met",
      cluster: "2048 leikur · 2048 á netinu · 2048 aðferð",
      lead:
        "Í 2048 ýtirðu öllum kubbunum í einu, eins tölur renna saman í summu sína og markmiðið er eins stór kubbur og hægt er áður en borðið fyllist. Mikilvægasta aðferðin er einföld: haltu stærsta kubbnum í einu horni.",
      howToPlay: [
        { title: "Ýttu", text: "Með örvatökkunum ýtirðu öllum kubbunum í einu í eina átt." },
        { title: "Sameinaðu", text: "Tveir eins kubbar sem rekast saman verða að einum kubbi með tvöföldu gildi: 2 + 2 = 4, 4 + 4 = 8 og svo framvegis." },
        { title: "Nýr kubbur", text: "Eftir hvern leik birtist lítill nýr kubbur á auðum reit." },
        { title: "Sífellt hærra", text: "Leiknum lýkur þegar enginn leikur breytir borðinu. Niðurstaðan er stærsti kubburinn þinn." },
      ],
      sections: [
        {
          id: "stig",
          h2: "2048 leikur í Brainura: stig og stjörnur",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "kubbur fyrir ★" },
                { value: "512", label: "kubbur fyrir ★★" },
                { value: "1024", label: "kubbur fyrir ★★★" },
              ],
            },
            {
              t: "p",
              text: "Í útgáfu Brainura eru engin borð: hver leikur er sama þrautin og erfiðleikinn liggur í borðinu sjálfu. **Það er engin klukka og engin takmörk á fjölda leikja**, svo „Talnasamruni“ er rólegi leikurinn í Brainura. Hann umbunar þeim sem hugsar nokkra leiki fram í tímann, ekki snöggum viðbrögðum.",
            },
            shot("Talnasamruni", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "adferd",
          h2: "2048 aðferð: svona vinnurðu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Veldu horn", text: "Haltu stærsta kubbnum þar. Nær hver góður leikur er byggður upp í kringum horn, með stóru tölurnar meðfram einni hlið." },
                { title: "Spilaðu með tveimur eða þremur áttum", text: "Stundum neyðistu út úr horninu: þá getur lítill kubbur tekið stað þess stóra." },
                { title: "Haltu hliðinni fullri", text: "Ef röðin með stóru kubbunum er alltaf full raska hliðarleikir ekki skipulaginu." },
                { title: "Sameinaðu litla kubba snemma", text: "Lausir tvistar og fjarkar fylla borðið hratt og ljúka leiknum." },
              ],
            },
            {
              t: "compare",
              good: { title: "Gerðu", items: ["Byggðu lækkandi röð meðfram einni hlið", "Hugsaðu einn leik fram í tímann fyrir hverja ýtingu", "Ryddu litlum kubbum úr vegi snemma"] },
              bad: { title: "Forðastu", items: ["Að ýta í allar fjórar áttir", "Að taka stóra kubbinn úr horninu", "Að láta litla kubba hrannast upp"] },
            },
          ],
        },
        {
          id: "daemi",
          h2: "Svona sameinast kubbarnir: dæmi",
          blocks: [
            {
              t: "table",
              head: ["Leikur", "Röð á borðinu", "Hvað gerist"],
              rows: [
                ["Byrjun", "2 · 2 · 4 · 8", "Fjórir kubbar í einni röð"],
                ["Vinstri", "4 · 4 · 8 · —", "Tvistarnir tveir verða að fjarka, hinir renna"],
                ["Aftur vinstri", "8 · 8 · — · —", "Fjarkarnir tveir verða að áttu"],
                ["Aftur vinstri", "16 · — · — · —", "Átturnar tvær verða að sextán"],
              ],
              note: "Kubbur sameinast í mesta lagi einu sinni í hverjum leik, þess vegna tekur þessi keðja þrjá leiki.",
            },
          ],
        },
        {
          id: "saga",
          h2: "2048 á netinu: hvaðan leikurinn kemur",
          blocks: [
            {
              t: "p",
              text: "Leikir með kubbum sem renna saman urðu gríðarlega vinsælir árið 2014, eftir vefleik með opnum frumkóða og kubbinn 2048 sem markmið, innblásinn af eldri farsímaleikjum. Reglurnar lærirðu á nokkrum sekúndum, en skipulagningin reynist furðu djúp.",
            },
          ],
        },
      ],
      faq: [
        { q: "Er „Talnasamruni“ það sama og 2048?", a: "Reglurnar eru þær sömu: ýttu, sameinaðu eins tölur og láttu borðið ekki fyllast. Í Brainura færðu stjörnur fyrir kubbana 256, 512 og 1024, ekki bara fyrir 2048." },
        { q: "Er klukka?", a: "Nei. Engin klukka og engin takmörk á fjölda leikja: þú getur hugsað hvern leik í ró og næði." },
        { q: "Hvert er metið í 2048?", a: "Kubburinn 2048 er aðeins klassíska markmiðið: með góðri hornaðferð nær borðið mun hærri tölum og reyndir spilarar ná kubbum eins og 4096 og 8192. Í Brainura er það þitt eigið met sem skiptir máli." },
        { q: "Hvernig vinnur maður og hvaða aðferð er best?", a: "Haltu stærsta kubbnum í horni, byggðu lækkandi röð meðfram þeirri hlið og forðastu leiki sem taka stóra kubbinn úr horninu." },
        { q: "Er leikurinn ókeypis?", a: "Já, „Talnasamruni“ er ókeypis í Brainura og án auglýsinga. Og á þessari síðu spilarðu 2048 á netinu strax." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-reglur",
    name: "Sudoku",
    blurb: "Klassískt 9×9, skálínu-sudoku og jafnt-oddatölu-sudoku, án auglýsinga.",
    page: {
      title: "Sudoku reglur: svona leysirðu sudoku með 3 aðferðum",
      description:
        "Sudoku reglur, þrjár gagnlegustu aðferðirnar til að leysa sudoku og borðin. Sudoku án auglýsinga í Brainura: klassískt, skálínu og jafnt-odda.",
      h1: "Sudoku reglur og þrjár aðferðir sem skipta máli",
      cluster: "sudoku reglur · leysa sudoku · skálínu-sudoku",
      lead:
        "Sudoku reglur eru einfaldar: fylltu hverja röð, hvern dálk og hvern 3×3 reit með tölunum 1 til 9 án endurtekninga. Byrjaðu á reitunum þar sem aðeins ein tala passar og leitaðu svo að tölum sem eiga aðeins einn stað eftir í sínum reit: þannig leysirðu flestar þrautir.",
      howToPlay: [
        { title: "Fylltu töfluna", text: "Í hverri röð, dálki og 3×3 reit eru tölurnar 1 til 9." },
        { title: "Engar endurtekningar", text: "Tala má ekki standa tvisvar í röð, dálki eða reit." },
        { title: "Eins og þú vilt", text: "Fyrst reiturinn og svo talan, eða fyrst talan og svo reitirnir. Talnaborðið er beint fyrir neðan töfluna." },
        { title: "Minnispunktar og afturkalla", text: "Skrifaðu hjá þér möguleika og afturkallaðu hvern leik. Röng tala hverfur úr töflunni." },
      ],
      sections: [
        {
          id: "leysa",
          h2: "Meira en sudoku reglur: þrjár aðferðir til að leysa sudoku",
          blocks: [
            {
              t: "table",
              head: ["Aðferð", "Svona virkar hún"],
              rows: [
                ["**Falin staka**", "Skoðaðu eina tölu í einu. Ef 7 getur aðeins staðið á einum stað í reit á hún heima þar, jafnvel þótt sá staður hafi aðra möguleika."],
                ["**Nakin staka**", "Ef aðeins ein möguleg tala er eftir í reit skaltu skrifa hana inn."],
                ["**Par**", "Tveir reitir í röð þar sem aðeins sömu tvær tölurnar passa: þær tölur strikarðu út úr öðrum reitum raðarinnar."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ráð fyrir afbrigðin",
              text: "Í skálínu-sudoku eru skálínurnar tvær aukaraðir: athugaðu þær á sama hátt. Í jafnt-odda-sudoku helmingar merkið „jöfn“ eða „odda“ möguleika reitsins, strax áður en þú byrjar.",
            },
          ],
        },
        {
          id: "afbrigdi",
          h2: "Reglurnar í afbrigðunum: frá léttu til skálínu",
          blocks: [
            {
              t: "table",
              head: ["Borð", "Þraut", "Hvað breytist"],
              rows: [
                ["1–10", "Klassísk", "46 gefnar tölur, engin klukka: nóg er að skoða vel"],
                ["11–30", "Klassísk", "Færri gefnar tölur, tímamörk bætast við"],
                ["31–50", "**Skálínu-sudoku**", "Líka aðalskálínurnar tvær innihalda tölurnar 1 til 9"],
                ["frá 51", "**Jafnt-odda-sudoku**", "Hver auður reitur er merktur sem jöfn eða odda tala"],
                ["Hæst", "Blandað", "Útgáfur til skiptis, varla fleiri en tuttugu gefnar tölur"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "auglýsingar, alls engar" },
                { value: "1", label: "lausn á hverja þraut, fundin með rökhugsun" },
                { value: "Ókeypis", label: "einn af 12 ókeypis leikjum" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "hvers-vegna",
          h2: "Til hvers er sudoku gott?",
          blocks: [
            {
              t: "p",
              text: "Sudoku krefst engra útreikninga, aðeins rökhugsunar: hver tala sem þú skrifar inn er lítil ályktun. Róleg og grípandi leið til að einbeita sér í nokkrar mínútur. Eins og í öllum þrautum liggur ávinningurinn einkum í leiknum sjálfum; að hann flytjist yfir á aðra færni er ekki sannað. Og ef þú leitar að sudoku-appi án auglýsinga og með minnispunktum, þá er Brainura með eitt.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Killer sudoku og aðferðir eins og X-wing tilheyra erfiðari greinum þessarar tegundar. Í daglegu lífi duga aðferðirnar þrjár hér að ofan langt.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hverjar eru reglurnar í sudoku?", a: "9×9 taflan skiptist í níu 3×3 reiti. Í hverri röð, hverjum dálki og hverjum reit á hver tala frá 1 til 9 að standa nákvæmlega einu sinni." },
        { q: "Hvernig leysir maður sudoku hratt?", a: "Fylltu fyrst alla reiti sem hafa einn möguleika og leitaðu svo að földum stökum, tölu fyrir tölu. Minnispunktar spara þér að muna möguleikana og afturkalla-hnappurinn tekur óttann við villur." },
        { q: "Er til sudoku-app án auglýsinga?", a: "Í Brainura eru engar auglýsingar. Sudoku er ókeypis, eins og 11 aðrir leikir; Premium opnar restina af leikjunum 23." },
        { q: "Hvað er skálínu-sudoku?", a: "Afbrigði þar sem auk raða, dálka og reita innihalda líka aðalskálínurnar tvær hverja tölu frá 1 til 9 nákvæmlega einu sinni." },
        { q: "Hefur hvert sudoku lausn?", a: "Já, hver þraut hefur nákvæmlega eina lausn og hana finnurðu með rökhugsun." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Orðahópar ─────────────────────────
  {
    key: "word-groups",
    slug: "ordahopar",
    name: "Orðahópar",
    blurb: "Skiptu orðunum á borðinu í falda hópa.",
    page: {
      title: "Orðahópar: orðaleikur með földum hópum",
      description:
        "Orðaleikurinn „Orðahópar“ í Brainura: skiptu 16 orðum í falda hópa. Gildrur passa í tvo hópa. Reglur og ráð til að leysa borðið með orðatengslum.",
      h1: "Orðahópar: finndu földu hópana",
      cluster: "orðahópar · orðatengsl · orðaleikur",
      lead:
        "Hvert orð á borðinu tilheyrir nákvæmlega einum földum hópi og verkefni þitt er að finna þá alla. Gallinn: sum orð virðast passa í tvo hópa í einu.",
      howToPlay: [
        { title: "Skoðaðu borðið", text: "Hvert orð tilheyrir földum hópi." },
        { title: "Veldu hóp", text: "Pikkaðu á orð hópsins. Hópurinn læsist þegar þú velur síðasta orðið." },
        { title: "Feilskot?", text: "Rangt val blikkar rautt og hreinsast." },
        { title: "Hærri borð", text: "Seinna bætast við aukaorð án hóps, skyldir flokkar og klukka." },
      ],
      sections: [
        {
          id: "erfidleiki",
          h2: "Hvaðan erfiðleikinn kemur: gildrur og skyldir flokkar",
          blocks: [
            { t: "p", text: "Hér vex erfiðleikinn ekki með fjölda orða, heldur með **gildrunum**:" },
            {
              t: "ul",
              items: [
                "**Orð með tvær merkingar** sem passa trúverðuglega í tvo flokka á sama borði.",
                "**Skyldir flokkar** þar sem merkingin skarast nærri því.",
                "**Aukaorð** sem tilheyra engum hópi.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Augljósi hópurinn er oft gildra",
              text: "Leitaðu fyrst að hópi án vafasamra orða og geymdu þau freistandi til síðast.",
            },
            shot("Orðahópar", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "daemi",
          h2: "Orðatengsl: dæmi um gildrur",
          blocks: [
            {
              t: "table",
              head: ["Orð", "Í hvaða hópa það getur passað"],
              rows: [
                ["**MÚS**", "Dýr, eða tölvubúnaður"],
                ["**KRÓNA**", "Gjaldmiðlar, eða hlutar trés"],
                ["**FLUGA**", "Skordýr, eða veiðarfæri"],
                ["**BAKKI**", "Landslag (árbakki), eða eldhúsáhöld"],
              ],
              note: "Dæmi um orð, ekki hluti af raunverulegu borði: þau sýna hvernig tvöföld merking verður að gildru.",
            },
          ],
        },
        {
          id: "leysa",
          h2: "Svona leysirðu borð",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Finndu ótvíræðu orðin", text: "Orð með eina merkingu kemur örugglega upp um flokkinn sinn." },
                { title: "Leitaðu að tvöföldum merkingum", text: "Orð sem geta verið bæði nafnorð og sagnorð eða passað við tvö þemu eru gildrurnar." },
                { title: "Teldu", text: "Ef hópur virðist einu orði of stór tilheyrir eitt orðanna öðrum hópi." },
                { title: "Það erfiðasta síðast", text: "Þegar restin er komin á sinn stað leysist það oft af sjálfu sér." },
              ],
            },
          ],
        },
        {
          id: "tungumal",
          h2: "Eigin orðaleikur fyrir hvert tungumál",
          blocks: [
            {
              t: "p",
              text: "Orðabankarnir eru ekki þýðingar. Hvert tungumál hefur sín eigin, sérsamin orð og flokka, því góðar gildrur virka aðeins innan eins tungumáls: orðaleikir og tvíræðni lifa sjaldan af þýðingu. Íslenski bankinn byggir á íslenskum orðum með fleiri en eina merkingu.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvað er orðatengslaleikur?", a: "Leikur þar sem orðin tengjast í gegnum merkingu: flokk, þema eða sameiginlegan eiginleika. Í „Orðahópum“ skiptirðu orðum borðsins í hópana sem þau tilheyra." },
        { q: "Hvers vegna passar orð í tvo hópa?", a: "Viljandi. Orð sem virðast tilheyra tveimur flokkum eru helsta uppspretta erfiðleikans. En aðeins ein skipting setur hvert orð í réttan hóp." },
        { q: "Eru „Orðahópar“ ókeypis?", a: "Já, „Orðahópar“ eru ókeypis í Brainura og án auglýsinga." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Reikningskross ─────────────────────────
  {
    key: "math-cross",
    slug: "reikningskross",
    name: "Reikningskross",
    blurb: "Settu tölurnar þannig að öll dæmin gangi upp, í röðum og dálkum.",
    page: {
      title: "Reikningskross: stærðfræðiþraut með reglum og ráðum",
      description:
        "Reikningskross fyrir fullorðna: settu tölurnar úr bankanum þannig að öll dæmin gangi upp. Reglur, röð aðgerða, ráð og borð.",
      h1: "Reikningskross: reglur og ráð",
      cluster: "reikningskross · stærðfræðiþrautir · talnakrossgáta",
      lead:
        "„Reikningskross“ er stærðfræðikrossgáta: hver röð og hver dálkur er reikningsdæmi og tölurnar úr bankanum eiga að fara í auðu reitina þannig að allar jöfnurnar gangi upp. Hverja tölu í bankanum notarðu nákvæmlega einu sinni.",
      howToPlay: [
        { title: "Skoðaðu töfluna", text: "Hver röð og hver dálkur er reikningsdæmi." },
        { title: "Settu tölu", text: "Pikkaðu á tölu í bankanum og svo á auðan reit." },
        { title: "Hver tala einu sinni", text: "Pikkaðu á tölu sem þú settir til að fjarlægja hana. Röng tala fer aftur í bankann." },
        { title: "Frá vinstri til hægri", text: "Dæmin eru lesin frá vinstri til hægri og ofan frá og niður, án þess að margföldun gangi fyrir." },
      ],
      sections: [
        {
          id: "daemi",
          h2: "Dæmi, leyst skref fyrir skref",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Röð: □ + 4 = 9", text: "Aðeins ein tala vantar og hún sést strax: 9 − 4 = **5**." },
                { title: "Dálkur: 5 × □ = 15", text: "Fimman stendur nú þegar í krossinum, svo í auða reitinn fer **3**." },
                { title: "Athugaðu bankann", text: "Ef aðeins ein þrenna er í bankanum er reiturinn leystur og þú heldur áfram með hinar tölurnar." },
              ],
            },
            { t: "p", text: "Á vefsíðunni geturðu ekki spilað þrautina sjálfa: leikurinn er í appinu Brainura, hér finnurðu reglurnar og ráðin." },
          ],
        },
        {
          id: "hvad-thjalfar",
          h2: "Stærðfræðiþrautir fyrir fullorðna: hvað þær þjálfa",
          blocks: [
            {
              t: "p",
              text: "Lítill reikningur, mikil þrautalausn: hver tala þarf að passa í tvö dæmi í einu, í röðinni og í dálkinum. Þú skiptir stöðugt á milli þess að reikna og að athuga og manst hvaða tölur í bankanum eru þegar notaðar. Sem talnakrossgáta er þetta meiri rökhugsun en reikningur.",
            },
            {
              t: "compare",
              good: { title: "Það sem gerir þetta ávanabindandi", items: ["Ekki bara að reikna, heldur að velja réttu töluna", "Krossarnir milli dæma eru vísbendingar", "Villur sjást strax: talan fer til baka"] },
              bad: { title: "Það sem þú skalt ekki búast við", items: ["Uppsetningu eins og í skólanum", "Gisk hjálpar ekki: bankinn er takmarkaður", "Auðveldum sigrum á háum borðum"] },
            },
          ],
        },
        {
          id: "rod",
          h2: "Reglan sem kemur á óvart",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Enginn forgangur milli reikniaðgerða",
              text: "Hvert dæmi reiknarðu stranglega í þeirri röð sem það stendur: **3 + 4 × 2 = 14**, því 3 + 4 = 7 og síðan 7 × 2 = 14.",
            },
            shot("Reikningskross", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "bord",
          h2: "Svona vaxa borðin",
          blocks: [
            {
              t: "table",
              head: ["Borð", "Reikniaðgerðir"],
              rows: [
                ["1–4", "Samlagning"],
                ["5–12", "+ frádráttur"],
                ["13–24", "+ margföldun"],
                ["frá 25", "+ deiling (merkið „:“)"],
              ],
            },
            { t: "p", text: "Töflurnar stækka **úr 7 upp í 14 dæmi**: fleiri auðir reitir, stærri tölur og lengri reiknikeðjur." },
          ],
        },
        {
          id: "leysa",
          h2: "Svona leysirðu stærðfræðikrossgátu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Byrjaðu á einum auðum reit", text: "Í dæmi þar sem aðeins ein tala vantar reiknarðu reitinn út strax." },
                { title: "Notaðu bankann", text: "Hver tala er til einu sinni. Ef aðeins ein tala úr bankanum passar í reit skaltu setja hana þar: þá fellur hún burt fyrir restina." },
                { title: "Krossarnir eru lykillinn", text: "Tala í krossi tveggja dæma þarf að passa bæði í röðinni og í dálkinum." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hvað er talnakrossgáta eins og „Reikningskross“?", a: "Tafla þar sem raðir og dálkar mynda reikningsdæmi í stað orða. Tölurnar sem vantar seturðu þannig að hver jafna gangi upp." },
        { q: "Hvernig leysir maður svona stærðfræðiþrautir?", a: "Byrjaðu á dæmum þar sem aðeins ein tala vantar og berðu svo saman við bankann: hver tala er notuð einu sinni. Krossar tveggja dæma hjálpa þér að strika út ranga möguleika." },
        { q: "Hvers vegna verður 3 + 4 × 2 hér 14?", a: "Hvert dæmi í töflunni er reiknað stranglega frá vinstri til hægri, án forgangs: fyrst 3 + 4 = 7, svo 7 × 2 = 14." },
        { q: "Er „Reikningskross“ ókeypis?", a: "Þetta er Premium-leikur sem fylgir Premium-áskriftinni." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Hugarreikningur ─────────────────────────
  {
    key: "quick-math",
    slug: "hugarreikningur",
    name: "Hugarreikningur",
    blurb: "Reiknaðu í huganum í kapp við tímann: frá einföldum samlagningum til dæma í mörgum skrefum.",
    page: {
      title: "Hugarreikningur fyrir fullorðna: brögð og æfingar á tíma",
      description:
        "Hugarreikningur fyrir fullorðna: reikningsdæmi í kapp við tímann, frá samlagningu til deilingar. Borð og brögð til að reikna hratt í huganum.",
      h1: "Hugarreikningur fyrir fullorðna",
      cluster: "hugarreikningur · reikna í huganum · reikningsleikur",
      lead:
        "Svona gengur þetta fyrir sig: þú færð reikningsdæmi, nokkur svör til að velja úr og klukku. Veldu rétta svarið eins hratt og þú getur: hraði gefur aukastig.",
      howToPlay: [
        { title: "Lestu", text: "Dæmið birtist efst á skjánum." },
        { title: "Veldu svar", text: "Pikkaðu á rétta svarið meðal svaranna sem eru gefin." },
        { title: "Ekki hika", text: "Hraði gefur aukastig fyrir hvert rétt svar." },
        { title: "Niðurstaðan", text: "Í lok umferðar sérðu nákvæmni og stig." },
      ],
      sections: [
        {
          id: "bord",
          h2: "Svona vaxa borðin",
          blocks: [
            {
              t: "table",
              head: ["Borð", "Reikniaðgerðir", "Svör til að velja úr"],
              rows: [
                ["1–10", "Samlagning, litlar tölur", "3–4"],
                ["11–30", "+ frádráttur", "fleiri eftir því sem borðið hækkar"],
                ["31–40", "+ margföldun", "fleiri eftir því sem borðið hækkar"],
                ["41+", "+ deiling; efst tölur upp í 200", "allt að 6"],
              ],
            },
            {
              t: "p",
              text: "Með sex svörum dugar ekki lengur að slumpa. Borðið fylgir niðurstöðunum þínum, svo þjálfunin heldur þér þar sem þú þarft að einbeita þér en getur samt unnið.",
            },
            shot("Hugarreikningur", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "brogd",
          h2: "Brögð í hugarreikningi: reiknaðu hraðar í huganum",
          blocks: [
            {
              t: "table",
              head: ["Bragð", "Dæmi"],
              rows: [
                ["**Námundaðu og leiðréttu**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Skiptu tölunni upp**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Áætlaðu fyrst**", "Þegar valið er úr nokkrum svörum strikar gróf áætlun oft út flest svörin strax"],
                ["**Lærðu fasta punkta**", "Ferningstölur upp í 15 og margfeldi af 25 og 12 gera mörg dæmi að augnabliksverki"],
                ["**Helmingaðu í stað þess að deila**", "36 : 4 = 36 : 2 : 2 = 9"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Fyrst nákvæmni, svo hraði. Hratt rangt svar kostar meira en rétt og aðeins hægara.",
            },
          ],
        },
        {
          id: "hvers-vegna",
          h2: "Hvers vegna að æfa hugarreikning á fullorðinsárum",
          blocks: [
            {
              t: "p",
              text: "Að reikna í huganum er færni eins og hver önnur: stutt, regluleg æfing gerir hana hraðari og léttari. Gagnlegt þegar skipta þarf reikningnum á veitingastaðnum, bera saman verð í búðinni eða athuga tölu í vinnunni. Reikningsleikur gerir það bara skemmtilegra að halda æfingunum áfram.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Líttu á þjálfunina sem æfingu í gagnlegri færni, ekki sem „heilaörvun“: rannsóknir á heilaþjálfun finna skýrustu framfarirnar einmitt í verkefninu sem æft var. Reikningsæfingar fyrir skólann eru sér flokkur; þessi leikur er fyrir fullorðna.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Og hversu snögg eru viðbrögðin þín?",
              text: "Taktu ókeypis viðbragðsprófið: smelltu þegar reiturinn verður grænn.",
              button: "Í prófið",
            },
          ],
        },
      ],
      faq: [
        { q: "Hvaða þjálfun í hugarreikningi hentar fullorðnum?", a: "Þjálfun sem lagar sig að getu þinni og bætir við smá tímapressu. „Hugarreikningur“ í Brainura gerir hvort tveggja og „Reikningskross“ bætir við þraut þar sem hver tala þarf að passa í tvö dæmi." },
        { q: "Hvaða reikniaðgerðir eru með?", a: "Fyrst samlagning, svo frádráttur (frá borði 11), margföldun (frá 31) og deiling (frá 41)." },
        { q: "Hvernig lærir maður að reikna hratt í huganum?", a: "Stutt dagleg æfing og nokkur brögð: námundaðu og leiðréttu, skiptu tölum upp og kunnu fasta punkta eins og ferningstölurnar upp í 15. Leggðu fyrst áherslu á nákvæmni, hraðinn kemur á eftir." },
        { q: "Er leikurinn ókeypis?", a: "Já, þetta er einn af ókeypis leikjum Brainura, án auglýsinga." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
