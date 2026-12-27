// Jokoen orriak euskaraz (27.12.2026). Nukleoa — docs/growth/seo/pages/games/<key>.eu.md.
// Mekanika ingelesezko orrian bezala (aplikazioaren kodean egiaztatua). Jokoen izenak aplikazioan bezala
// (lib/models/brain_training/exercise_names/eu.dart). «zu», «…» komatxoak.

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
  // Jokoaren izena gako nagusia izan ohi da: ez da alt-ean eta oinean errepikatzen, orri labur batean gehiegi litzateke.
  alt: "Jokoaren pantaila-argazkia Brainura aplikazioan",
  caption: "Honela ikusten da Brainura aplikazioan.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять баскский интерфейс (capture_web.py --lang eu).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium jokoa",
  text: "Premium jokoak Premium harpidetzaren barruan daude.",
};

/** Testen helbideak euskaraz. */
export const T = {
  memory: "/test-kognitiboak/memoria-testa",
  reaction: "/test-kognitiboak/erreakzio-denbora",
  schulte: "/test-kognitiboak/schulte-taula",
  stroop: "/test-kognitiboak/stroop-testa",
};

export const EU_GAMES: LocalizedGame[] = [
  // ───────────────────────── Memoria jokoa (Karta bikoteak) ─────────────────────────
  {
    key: "card-match",
    slug: "memoria-jokoa",
    name: "Karta bikoteak",
    blurb: "Eman buelta kartei eta aurkitu bikote berdin guztiak.",
    page: {
      title: "Memoria jokoa online: aurkitu bikoteak",
      description:
        "Memoria jokoa helduentzat, euskaraz: gogoratu kartak, eman buelta binaka eta aurkitu bikote guztiak. 4×4 eta 8×8 arteko taulak, eta aholkuak.",
      h1: "Memoria jokoa online: aurkitu karta bikoteak",
      cluster: "memoria jokoa · bikoteak jokoa · karta bikoteak",
      lead:
        "Bikoteak bilatzeko betiko memoria jokoa, baina helduentzat: segundo batzuetan kartak agerian ikusten dituzu; gero, binaka buelta eman eta bikote guztiak bilatzen dituzu, ahalik eta akats gutxienekin. Orri honetan, jokoa berehala hasten da.",
      howToPlay: [
        { title: "Gogoratu", text: "Txandaren hasieran, karta guztiak ikusten dira une batez. Gogoratu ahal dituzun guztiak." },
        { title: "Eman buelta biri", text: "Kartak berriro estaltzen dira. Ukitu bi karta, buelta emateko." },
        { title: "Bikotea edo pista", text: "Berdinak badira, agerian geratzen dira. Bestela, berriro estaltzen dira, baina beste bi kokapen ezagutzen dituzu." },
        { title: "Garbitu taula", text: "Aurkitu bikote guztiak ahalik eta akats gutxienekin: zenbat eta alferrikako mugimendu gutxiago, orduan eta emaitza hobea." },
      ],
      sections: [
        {
          id: "mailak",
          h2: "Memoria jokoa: nola igotzen den maila",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "bikote: 4×4ko taulatik 8×8koraino" },
                { value: "3 s → 1 s", label: "gogoratzeko, kartak estali aurretik" },
                { value: "Doan", label: "aplikazioan, iragarkirik gabe" },
              ],
            },
            {
              t: "table",
              head: ["Taula", "Bikoteak", "Zer behar den"],
              rows: [
                ["**4×4**, 1. maila", "8", "Kartak erraz gogoratzen dira."],
                ["Tarteko taulak", "pixkanaka gehiago", "Karta batzuk ziur gogoratzea, ez guztiak lauso."],
                ["**8×8**, goiko mailak", "32", "Metodoa: errenkadaz errenkada begiratu eta ikusitako karta bakoitza gogoan gorde."],
              ],
            },
            {
              t: "p",
              text: "Mailak zure emaitzari jarraitzen dio: ondo badoa, igo egiten da; egun makal batean, pixka bat jaitsi. Taula handietan, ez eman buelta kartei ausaz, bikote ziur bat ezagutzen baduzu.",
            },
            shot("Karta bikoteak", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "aholkuak",
          h2: "Karta bikoteak: nola gogoratu gehiago",
          blocks: [
            {
              t: "ul",
              items: [
                "**Gutxi baina ziur.** Kartak ikusten diren bitartean, gogoratu errenkada bat edo izkina bat. Taula osoa hartzen saiatzen denak askotan ez du ezer ziur gogoratzen.",
                "**Jarri izena ikusten duzunari.** «Katua, goian ezkerrean» buruan esatea irudia bakarrik baino hobeto geratzen da memorian.",
                "**Lehenik ertzak.** Izkinak eta ertzak hobeto gogoratzen dira taula handi baten erdiko gelaxkak baino.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "«Doako bikotearen» trikimailua",
              text: "Ez duzu bikoterik ezagutzen? Eman buelta lehenik oraindik ikusi ez duzun **karta berri** bati. Gogoratzen duzun batekin bikotea egiten badu, zurea da.",
            },
          ],
        },
        {
          id: "zer-lantzen-du",
          h2: "Zer lantzen du bikoteen jokoak",
          blocks: [
            {
              t: "p",
              text: "Jokoa **laneko memoria bisualean** oinarritzen da: une batez gauza bat nolakoa den eta non dagoen gordetzea. Alferrikako mugimendu bakoitzak beste karta bat eta beste kokapen bat gehitzen ditu gogoratzeko, bikotea aurkitu arte.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Joko honek eguneroko memoria hobetzen du.",
                  fact: "Praktikak ziur hobetzen du jokoko emaitza; eguneroko memoriara pasatzen dela erakusten duen frogarik ia ez dago.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Zenbatekoa da zure memoria-ahalmena?",
              text: "Egin doako memoria testa online: zifrak ordenan eta atzekoz aurrera, edo gelaxken segida bat.",
              button: "Testera",
            },
          ],
        },
      ],
      faq: [
        { q: "Nola jokatzen da memoria jokoan?", a: "Karta guztiak ahoz behera daude. Txanda bakoitzean biri ematen diezu buelta: berdinak badira, bikotea zurea da; bestela, berriro estaltzen dituzu eta non dauden gogoratzen duzu. Jokoa bikote guztiak aurkitzean amaitzen da." },
        { q: "Joko ona da helduentzat eta adinekoentzat?", a: "Bai: epe laburreko ikusmen-memoria probatzeko modu erraz eta dibertigarria da, eta taula handiak erronka dira esperientzia dutenentzat ere. Espero aurrerapena jokoan; eguneroko memoria hobetzeko promesek ez dute ikerketen babesik." },
        { q: "Zenbat karta ditu jokoak?", a: "Brainura aplikazioan 16 kartarekin (8 bikote) hasten da, eta mailarik altuenean 64 karta daude (32 bikote)." },
        { q: "Doakoa da?", a: "Bai. «Karta bikoteak» Brainura aplikazioko 13 doako jokoetako bat da, iragarkirik gabe. Orri honetan ere zuzenean joka dezakezu online." },
        { q: "Zein da estrategiarik onena?", a: "Gogoratu ondo kokapen batzuk kartak ikusten diren bitartean, eman buelta karta berri bati asmatzen hasi aurretik eta hartu berehala ezagutzen dituzun bikoteak. Taula handietan, metodoak zoriari irabazten dio." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 jokoa (Zenbakiak batu) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-jokoa",
    name: "Zenbakiak batu",
    blurb: "Mugitu fitxak, batu zenbaki berdinak eta iritsi ahalik eta gorago.",
    page: {
      title: "2048 jokoa online: arauak eta estrategia",
      description:
        "2048 jokoa online eta euskaraz: nola jokatu, nola batzen diren fitxak eta izkinaren estrategia irabazteko. Tenporizadorerik eta iragarkirik gabe.",
      h1: "2048 jokoa: arauak, estrategia, markak",
      cluster: "2048 jokoa · 2048 online · 2048 estrategia",
      lead:
        "Fitxa guztiak batera bultzatzen dituzu, zenbaki berdinak batu egiten dira, eta helburua ahalik eta fitxa handiena lortzea da, taula bete aurretik. 2048 jokoaren estrategia nagusia erraza da: eduki fitxarik handiena izkina batean.",
      howToPlay: [
        { title: "Mugitu", text: "Geziekin, fitxa guztiak batera bultzatzen dituzu norabide batean." },
        { title: "Batu", text: "Elkar ukitzean, bi fitxa berdin balio bikoitzeko fitxa bat bihurtzen dira: 2 + 2 = 4, 4 + 4 = 8 eta horrela." },
        { title: "Fitxa berria", text: "Mugimendu bakoitzaren ondoren, fitxa txiki berri bat agertzen da gelaxka huts batean." },
        { title: "Gero eta gorago", text: "Partida amaitzen da mugimendu batek ere taula aldatzen ez duenean. Emaitza zure fitxarik handiena da." },
      ],
      sections: [
        {
          id: "puntuak",
          h2: "2048 jokoa Brainura aplikazioan: puntuak eta izarrak",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "fitxa, ★ lortzeko" },
                { value: "512", label: "fitxa, ★★ lortzeko" },
                { value: "1024", label: "fitxa, ★★★ lortzeko" },
              ],
            },
            {
              t: "p",
              text: "Brainura aplikazioan joko honek ez du mailarik: partida bakoitza buru-hausgarri bera da, eta zailtasuna taulan bertan dago. **Ez dago tenporizadorerik, ezta mugimendu-mugarik ere**; beraz, «Zenbakiak batu» da Brainurako joko lasaia. Mugimendu batzuk aurretik pentsatzen dituena saritzen du, ez erreflexu azkarrak.",
            },
            shot("Zenbakiak batu", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "estrategia",
          h2: "2048 estrategia: nola irabazi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Aukeratu izkina bat", text: "Utzi hor fitxarik handiena. Partida on ia guztiak izkina baten inguruan eraikitzen dira, zenbaki handiak ertz batean jarrita." },
                { title: "Jokatu bi edo hiru norabidetan", text: "Batzuetan izkinatik atera beharra dago: une horretan fitxa txiki batek hartu dezake handiaren lekua." },
                { title: "Eduki ertza beteta", text: "Fitxa handien errenkada beti beteta badago, alboetarako mugimenduek ez dute ordena hondatzen." },
                { title: "Batu fitxa txikiak goiz", text: "Han-hemenka sakabanatutako 2 eta 4 fitxek azkar betetzen dute taula, eta partida amaitzen dute." },
              ],
            },
            {
              t: "compare",
              good: { title: "Egin", items: ["Eraiki errenkada beherakor bat ertzean", "Pentsatu mugimendu bat aurretik jokaldi bakoitzean", "Jaso goiz fitxa txikiak"] },
              bad: { title: "Saihestu", items: ["Lau norabideetan mugitzea", "Fitxa handia izkinatik ateratzea", "Fitxa txikiak pilatzen uztea"] },
            },
          ],
        },
        {
          id: "adibidea",
          h2: "Nola batzen diren fitxak: adibide bat",
          blocks: [
            {
              t: "table",
              head: ["Mugimendua", "Taulako errenkada", "Zer gertatzen den"],
              rows: [
                ["Hasiera", "2 · 2 · 4 · 8", "Lau fitxa errenkada batean"],
                ["Ezkerrera", "4 · 4 · 8 · —", "Bi 2ak 4 bihurtzen dira; gainerakoa mugitu egiten da"],
                ["Berriro ezkerrera", "8 · 8 · — · —", "Bi 4ak 8 bihurtzen dira"],
                ["Berriro ezkerrera", "16 · — · — · —", "Bi 8ak 16 bihurtzen dira"],
              ],
              note: "Mugimendu batean, fitxa bat behin bakarrik batzen da; horregatik behar ditu hiru mugimendu kate honek.",
            },
          ],
        },
        {
          id: "historia",
          h2: "Nondik dator 2048",
          blocks: [
            {
              t: "p",
              text: "Fitxak batzeko jokoak oso ezagun egin ziren 2014an, kode irekiko web-joko bati esker: helburua 2048 fitxa zuen, eta aurreko mugikorrerako joko batean oinarritzen zen. Arauak segundo gutxitan ikasten dira, baina plangintza harrigarriki sakona da.",
            },
          ],
        },
      ],
      faq: [
        { q: "«Zenbakiak batu» eta 2048 gauza bera dira?", a: "Arauak berdinak dira: mugitu, batu zenbaki berdinak eta ez utzi taula betetzen. Brainura aplikazioan, gainera, izarrak irabazten dituzu 256, 512 eta 1024 fitxengatik, ez 2048 fitxagatik bakarrik." },
        { q: "Ba al dago tenporizadorerik?", a: "Ez. Ez dago tenporizadorerik, ezta mugimendu-mugarik ere: jokaldi bakoitza lasai pentsa dezakezu." },
        { q: "Nola irabazi 2048 jokoan: zein da estrategiarik onena?", a: "Eduki fitxarik handiena izkina batean, eraiki errenkada beherakor bat haren ertzean eta saihestu izkinatik ateratzen duten mugimenduak." },
        { q: "Zer lantzen du 2048 jokoak?", a: "Mugimendu batzuk aurretik planifikatzea eta taula osoa ikustea. Edozein buru-hausgarritan bezala, onura jokoan bertan geratzen da batez ere: ia ez dago eguneroko trebetasunetarako onuren daturik." },
        { q: "Doakoa da?", a: "Bai, «Zenbakiak batu» doakoa da Brainura aplikazioan, eta ez du iragarkirik. Orri honetan berehala joka dezakezu online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagramak ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramak",
    name: "Anagramak",
    blurb: "Ordenatu letra nahasiak eta osatu hitza denbora amaitu aurretik.",
    page: {
      title: "Anagramak euskaraz: osatu hitzak letrekin",
      description:
        "Anagramak euskaraz, helduentzat: osatu hitzak letra nahasiekin denbora amaitu aurretik. Zer den anagrama bat, euskarazko adibideak, mailak eta aholkuak.",
      h1: "Anagramak euskaraz: osatu hitzak letrekin",
      cluster: "anagramak · hitzak osatu · anagrama zer da",
      lead:
        "Anagrama beste hitz baten letretan ezkutatutako hitza da. Jokoa erraza da: letra nahasi batzuk jasotzen dituzu, eta hitza bilatu behar duzu denbora amaitu aurretik. Txanda laburra da, baina kosta egiten da uztea.",
      howToPlay: [
        { title: "Begiratu", text: "Begiratu letra nahasiei eta bilatu osatzen duten hitza." },
        { title: "Idatzi", text: "Sartu erantzuna eta berretsi." },
        { title: "Laguntza", text: "Lehen 50 mailetan pista bat eska dezakezu." },
        { title: "Azkar", text: "Hitz bakoitzak bere tenporizadorea du. Ebatzi ahal dituzun guztiak." },
      ],
      sections: [
        {
          id: "mailak",
          h2: "Anagramak: nola zailtzen den jokoa",
          blocks: [
            {
              t: "table",
              head: ["Maila", "Hitzak", "Zer aldatzen den"],
              rows: [
                ["1–10", "Errazak, ohikoak", "Minutu bat inguru hitz bakoitzeko"],
                ["11–30", "Ertainak", "Denbora gutxiago"],
                ["31–40", "Zailak", "Are denbora gutxiago"],
                ["41–50", "Zailak", "Hitzarenak ez diren **letra gehigarriak**"],
                ["51+", "Zailak", "Letra gehigarriak, **pistarik gabe**, eta goren mailetan 20 segundo baino gutxiago"],
              ],
            },
            {
              t: "p",
              text: "41. mailatik aurrera, ikusten dituzun letra guztiak ez dira beharrezkoak; 51. mailatik aurrera, ez dago laguntzarik. Horrek guztiak hitz joko lasai bat erlojuaren aurkako hiztegi-proba bihurtzen du.",
            },
            shot("Anagramak", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "azkarrago",
          h2: "Hitzak osatu letra nahasiekin: nola egin azkarrago",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bilatu amaierak", text: "Euskarazko hitz asko -tasun, -keta, -tegi, -ondo edo -le atzizkiekin amaitzen dira. Bereizi, eta erro labur bat geratuko zaizu." },
                { title: "Elkartu letra-bikoteak", text: "TX, TZ, TS eta RR ia beti elkarrekin doaz. Letra horiek ikusten badituzu, jarri bata bestearen ondoan." },
                { title: "Pentsatu silabaka", text: "Saiatu lehenik letrak silaba laburretan ordenatzen: ka, ta, me, txo." },
                { title: "Esan ozen", text: "Letrak ordena berri batean ahoskatzeak lehenago azaleratzen du hitza, begi-bistan finko begiratzeak baino." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ebazpenaren adibidea",
              text: "**GIZHETI** → bereizi amaieran TEGI: …TEGI → H, I eta Z geratzen dira → HIZ- → **HIZTEGI**.",
            },
          ],
        },
        {
          id: "adibideak",
          h2: "Euskarazko anagramen adibideak",
          blocks: [
            {
              t: "table",
              head: ["Hitza", "Anagrama"],
              rows: [
                ["**GARI**", "ARGI"],
                ["**ASKO**", "SOKA"],
                ["**IRLA**", "LIRA"],
              ],
              note: "Letra bakoitza behin erabiltzen da; ordena bakarrik aldatzen da. Horregatik hitz hauek ez daude jokoan: bi erantzun izango lituzkete.",
            },
          ],
        },
        {
          id: "zergatik",
          h2: "Zergatik gustatzen zaizkion garunari hitz jokoak",
          blocks: [
            {
              t: "p",
              text: "Letrak nahastu eta berriro hitz batean ordenatzeak ezohiko bide batetik bilarazten dizkizu hitzak memorian: ez esanahitik hitzera, baizik eta letra-multzo batetik bertan ezkutatutako hitzera. Bilaketa horrexek egiten du hain atsegina «badaukat!» unea.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Sarri jokatzeak letra-konbinazioen eta hitzen bilaketa bizkortzen du. Ohitura ona da, ez terapia: garuna lantzeko jokoei buruzko ikerketen arabera, aurrerapena entrenatutako zereginean geratzen da batez ere.",
            },
          ],
        },
      ],
      faq: [
        { q: "Zer da anagrama bat?", a: "Beste hitz edo esaldi baten letrak berrordenatuz lortzen den hitza edo esaldia, letra bakoitza behin erabilita. «Gari» eta «argi», edo «asko» eta «soka», anagramak dira." },
        { q: "Ba al dago denbora-mugarik?", a: "Bai. Hitz bakoitzak bere tenporizadorea du: maila errazetan, minutu bat inguru; goren mailetan, 20 segundo baino gutxiago." },
        { q: "Anagramen sortzailea da?", a: "Ez, jokoa da: hitzak zuk osatzen dituzu. Letrekin hitzak osatzen dituen sortzailea beste tresna bat da." },
        { q: "Nola joka dezaket oraintxe bertan?", a: "Orri honetan bertan: 60 segundoko bertsio bat dago, eta ahal dituzun hitz guztiak osatu behar dituzu." },
        { q: "Doakoa da?", a: "Bai, «Anagramak» Brainura aplikazioko doako jokoetako bat da, iragarkirik gabe." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudokua ─────────────────────────
  {
    key: "sudoku",
    slug: "sudokuak",
    name: "Sudokua",
    blurb: "9×9 klasikoa, sudoku diagonala eta bikoiti-bakoitia, iragarkirik gabe.",
    page: {
      title: "Sudokuak: nola ebatzi, arauak eta 3 teknika",
      description:
        "Sudokuak nola ebatzi: arauak, hiru teknika baliagarrienak eta mailak hasiberrientzat eta adituentzat. Iragarkirik gabeko sudokuak euskaraz, Brainuran.",
      h1: "Sudokuak: nola ebatzi, arauak eta hiru teknika",
      cluster: "sudokuak · sudokua nola ebatzi · sudoku errazak",
      lead:
        "Sudokuen arauak errazak dira: bete errenkada, zutabe eta 3×3ko koadro bakoitza 1etik 9rako zifrekin, bakar bat ere errepikatu gabe. Azkarrago amaitu nahi duzu? Hasi zifra bakarra onartzen duten gelaxketatik, eta gero bilatu bere koadroan leku bakarra duten zifrak: horrela ebazten dira buru-hausgarri gehienak.",
      howToPlay: [
        { title: "Bete sareta", text: "Errenkada, zutabe eta 3×3ko koadro bakoitzean, 1etik 9rako zifrak." },
        { title: "Errepikatu gabe", text: "Zifra bat ezin da errepikatu errenkada, zutabe edo koadro batean." },
        { title: "Nahi duzun bezala", text: "Lehenik gelaxka eta gero zifra, edo alderantziz. Zifren panela saretaren azpian dago." },
        { title: "Oharrak eta desegitea", text: "Idatzi hautagaiak eta desegin edozein mugimendu. Zifra okerrak saretatik desagertzen dira." },
      ],
      sections: [
        {
          id: "teknikak",
          h2: "Sudokuak nola ebatzi: merezi duten hiru teknika",
          blocks: [
            {
              t: "table",
              head: ["Teknika", "Nola funtzionatzen duen"],
              rows: [
                ["**Ezkutuko bakarra**", "Jarraitu zifra bakar bati. 7ak koadro bateko gelaxka bakarrean sartzeko lekua badu, gelaxka horrena da, beste hautagai batzuk izan arren."],
                ["**Ageriko bakarra**", "Gelaxka batean zifra posible bakarra geratzen bada, idatzi."],
                ["**Bikoteak**", "Errenkada bateko bi gelaxkatan bi zifra berberak bakarrik sartzen badira, zifra horiek errenkadako gainerako gelaxketatik kentzen dira."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Aldaeretarako aholkua",
              text: "Sudoku diagonalean, bi diagonalak beste bi «talde» dira: egiaztatu haiek ere. Bikoiti-bakoitian, «bikoiti» edo «bakoiti» markak erdira murrizten ditu gelaxka baten hautagaiak, hasi aurretik.",
            },
          ],
        },
        {
          id: "errazak",
          h2: "Sudoku errazak hasteko: gida eta mailak",
          blocks: [
            {
              t: "table",
              head: ["Maila", "Buru-hausgarria", "Zer aldatzen den"],
              rows: [
                ["1–10", "Klasikoa", "46 zifra emanda, tenporizadorerik gabe: nahikoa da arretaz begiratzea"],
                ["11–30", "Klasikoa", "Zifra gutxiago emanda, denbora-muga agertzen da"],
                ["31–50", "**Sudoku diagonala**", "Bi diagonal nagusiek ere 1etik 9rako zifrak dituzte"],
                ["51tik aurrera", "**Bikoiti-bakoitia**", "Gelaxka huts bakoitza bikoiti edo bakoiti gisa markatuta dago"],
                ["Goren mailak", "Nahasketa", "Moduak txandakatzen dira, hogei bat zifra emanda baino ez"],
              ],
            },
            {
              t: "p",
              text: "Hasiberrientzat arau bakarra dago: ez asmatu. Idazten duzun zifra bakoitzak arau batetik atera behar du, eta trabatzen bazara, hautagaien oharrek erakusten dizute non dagoen hurrengo mugimendu ziurra. Lehen mailek nahita ez dute tenporizadorerik, teknikak lasai landu ahal izateko. Ezkutuko eta ageriko bakarrak ohitura bihurtzen direnean, pasatu bikoteetara: haiekin buru-hausgarri zailak ere irekitzen dira, eta sareta asmakizun bakar bat ere gabe betetzen da.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "iragarki, bat ere ez" },
                { value: "1", label: "soluzio buru-hausgarri bakoitzeko, logikaz aurkitzekoa" },
                { value: "Doan", label: "13 doako jokoetako bat" },
              ],
            },
            shot("Sudokua", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "zergatik",
          h2: "Zer ematen dizu egunerokoan",
          blocks: [
            {
              t: "p",
              text: "Joko honek ez du kalkulurik eskatzen, logika baizik: idazten duzun zifra bakoitza ondorio txiki bat da. Minutu batzuez kontzentratzeko modu lasai eta erakargarria da. Edozein buru-hausgarritan bezala, onura jokoan bertan geratzen da batez ere; ez da frogatu beste trebetasun batzuetara pasatzen denik. Baina iragarkirik gabeko eta oharrak dituen aplikazio bat bilatzen baduzu, Brainurak horixe eskaintzen du.",
            },
          ],
        },
      ],
      faq: [
        { q: "Zein dira sudokuaren arauak?", a: "9×9ko sareta bat, 3×3ko bederatzi koadrotan banatuta. Errenkada, zutabe eta koadro bakoitzean, 1etik 9rako zifra bakoitzak behin agertu behar du." },
        { q: "Nola ebazten da sudoku bat azkar?", a: "Bete lehenik hautagai bakarra duten gelaxka guztiak, eta gero bilatu ezkutuko bakarrak, zifraz zifra. Oharrei esker ez dituzu hautagaiak gogoratu behar, eta desegiteko botoiak hutsegiteko beldurra kentzen dizu." },
        { q: "Nola hasi sudokuekin?", a: "Aukeratu zifra asko emanda dituzten sudoku errazak, joan zifraz zifra eta ez asmatu. Brainurako lehen mailek ez dute tenporizadorerik; beraz, presarik gabe ikasten dituzu teknikak." },
        { q: "Ba al dago iragarkirik gabeko sudoku aplikaziorik?", a: "Brainurak ez du iragarkirik. Sudokua doakoa da, beste 12 joko bezala; Premium harpidetzak 28 jokoetatik gainerakoak irekitzen ditu." },
        { q: "Zer da sudoku diagonala?", a: "Aldaera bat: errenkada, zutabe eta koadroez gain, 1etik 9rako zifra bakoitzak behin agertu behar du bi diagonal nagusietan ere." },
        { q: "Sudoku bakoitzak soluzio bakarra du?", a: "Bai, buru-hausgarri bakoitzak soluzio bakarra du, eta logikaz aurkitzen da." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gurutzegrama matematikoa (Kalkulu-gurutzea) ─────────────────────────
  {
    key: "math-cross",
    slug: "gurutzegrama-matematikoa",
    name: "Kalkulu-gurutzea",
    blurb: "Kokatu zenbakiak, errenkada eta zutabe guztietako eragiketak zuzenak izan daitezen.",
    page: {
      title: "Gurutzegrama matematikoa: arauak eta aholkuak",
      description:
        "Gurutzegrama matematikoa helduentzat: kokatu bankuko zenbakiak, eragiketa guztiak bat etor daitezen. Arauak, eragiketen ordena, mailak eta aholkuak.",
      h1: "Gurutzegrama matematikoa: arauak eta aholkuak",
      cluster: "gurutzegrama matematikoa · matematika jokoak · zenbakien buru-hausgarriak",
      lead:
        "Gurutzegrama itxurako buru-hausgarria da: errenkada eta zutabe bakoitza eragiketa bat da, eta bankuko zenbakiak gelaxka hutsetan jartzen dituzu, berdintza guztiak bete daitezen. Bankuko zenbaki bakoitza behin erabiltzen da.",
      howToPlay: [
        { title: "Begiratu saretari", text: "Errenkada eta zutabe bakoitza eragiketa bat da." },
        { title: "Kokatu zenbaki bat", text: "Ukitu bankuko zenbaki bat, eta gero gelaxka huts bat." },
        { title: "Zenbaki bakoitza behin", text: "Ukitu jarritako zenbaki bat berreskuratzeko. Zenbaki okerrak bankura itzultzen dira." },
        { title: "Ezkerretik eskuinera", text: "Eragiketak ezkerretik eskuinera eta goitik behera irakurtzen dira, biderketari lehentasunik eman gabe." },
      ],
      sections: [
        {
          id: "adibidea",
          h2: "Urratsez urrats ebatzitako adibidea",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Errenkada: □ + 4 = 9", text: "Zenbaki bakarra falta da, eta berehala ikusten da: 9 − 4 = **5**." },
                { title: "Zutabea: 5 × □ = 15", text: "Gurutzaketan badago bost bat; gelaxka hutsean **3** doa." },
                { title: "Egiaztatu bankua", text: "Bankuan 3 bakarra badago, gelaxka hori ebatzita dago, eta beste zenbakiekin jarrai dezakezu." },
              ],
            },
            { t: "p", text: "Horrelako buru-hausgarriak aldizkarietatik ezagutzen dituzu. Gurutzegrama matematiko hau ezin da orri honetan online jokatu: jokoa Brainura aplikazioan dago, eta hemen arauak eta ebazteko aholkuak dituzu." },
          ],
        },
        {
          id: "zer-lantzen-du",
          h2: "Matematika jokoak helduentzat: zer lantzen duten",
          blocks: [
            {
              t: "p",
              text: "Kalkulu gutxi eta konbinazio asko: zenbaki bakoitzak bi eragiketatan egin behar du bat aldi berean, errenkadan eta zutabean. Etengabe pasatzen zara kalkulatzetik egiaztatzera, eta gogoratu behar duzu bankuko zein zenbaki erabili dituzun. Eskolako ariketak ez bezala, hemengo logika helduentzat da.",
            },
            {
              t: "compare",
              good: { title: "Zerk harrapatzen zaituen", items: ["Ez da kalkulatzea bakarrik, zenbaki egokia aukeratzea ere bada", "Gurutzaketak pistak dira", "Akatsa berehala ikusten da: zenbakia itzuli egiten da"] },
              bad: { title: "Zer ez espero", items: ["Kalkulu luzeak, eskolan bezala", "Asmatzea ez da lagungarria: bankua mugatua da", "Garaipen errazak goiko mailetan"] },
            },
          ],
        },
        {
          id: "eragiketen-ordena",
          h2: "Harritzen duen arau bat",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Eragiketen lehentasunik gabe",
              text: "Eragiketa bakoitza idatzita dagoen ordenan kalkulatzen da: **3 + 4 × 2 = 14**, 3 + 4 = 7 delako, eta gero 7 × 2 = 14.",
            },
            shot("Kalkulu-gurutzea", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "mailak",
          h2: "Mailak: batuketatik zatiketara",
          blocks: [
            {
              t: "table",
              head: ["Maila", "Eragiketak"],
              rows: [
                ["1–4", "Batuketa"],
                ["5–12", "+ kenketa"],
                ["13–24", "+ biderketa"],
                ["25etik aurrera", "+ zatiketa"],
              ],
            },
            { t: "p", text: "Sareta **7 eragiketatik 14ra** hazten da: gelaxka huts gehiago, zenbaki handiagoak eta eragiketa-kate luzeagoak." },
          ],
        },
        {
          id: "ebatzi",
          h2: "Nola ebatzi gurutzegrama matematikoa",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hasi gelaxka huts bakarretik", text: "Zenbaki bakarra falta duen eragiketa berehala kalkulatzen duzu." },
                { title: "Erabili bankua", text: "Zenbaki bakoitza behin dago. Gelaxka batean bankuko zenbaki bakarra sartzen bada, jarri: ez da beste inon sartuko." },
                { title: "Gurutzaketak dira gakoa", text: "Gurutzaketako zenbakiak errenkadan eta zutabean egin behar du bat." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Zer da gurutzegrama matematikoa?", a: "Sareta bat, non errenkadek eta zutabeek eragiketak osatzen dituzten, hitzen ordez. Falta diren zenbakiak jartzen dituzu, berdintza guztiak bete daitezen." },
        { q: "Nola ebazten da?", a: "Hasi zenbaki bakarra falta duen eragiketa batetik eta alderatu bankuarekin: zenbaki bakoitza behin erabiltzen da. Bi eragiketaren gurutzaketek bat ez datozen hautagaiak baztertzen laguntzen dute." },
        { q: "Zergatik da hemen 3 + 4 × 2 = 14?", a: "Saretako eragiketa bakoitza ezkerretik eskuinera kalkulatzen da, lehentasunik gabe: lehenik 3 + 4 = 7, gero 7 × 2 = 14." },
        { q: "«Kalkulu-gurutzea» doakoa da?", a: "Premium jokoa da, Premium harpidetzaren barruan dagoena." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Hitz jokoak (Elkarketak) ─────────────────────────
  {
    key: "word-groups",
    slug: "hitz-jokoak",
    name: "Elkarketak",
    blurb: "Sailkatu taulako hitzak ezkutuko taldeetan.",
    page: {
      title: "Hitz jokoak euskaraz: aurkitu taldeak",
      description:
        "Hitz jokoak euskaraz: «Elkarketak» jokoan, sailkatu hitzak ezkutuko taldeetan eta saihestu esanahi bikoitzeko tranpak. Arauak, adibideak eta aholkuak.",
      h1: "Hitz jokoak euskaraz: aurkitu ezkutuko taldeak",
      cluster: "hitz jokoak · hitz elkarketak · euskarazko hitz jokoak",
      lead:
        "Euskarazko hitz jokoak gustatzen bazaizkizu, probatu «Elkarketak»: taulako hitz bakoitza ezkutuko talde bakar batekoa da, eta zure lana talde guztiak aurkitzea da. Tranpa: hitz batzuek bi taldetan sartzeko itxura dute aldi berean.",
      howToPlay: [
        { title: "Begiratu taulari", text: "Hitz bakoitza ezkutuko talde batekoa da." },
        { title: "Aukeratu talde bat", text: "Ukitu talde bateko hitzak. Azken hitza aukeratzean, taldea finkatu egiten da." },
        { title: "Huts egin duzu?", text: "Aukera okerra gorriz pizten da eta desegin egiten da." },
        { title: "Goiko mailak", text: "Aurrerago talderik gabeko hitzak, kategoria hurbilagoak eta tenporizadorea agertzen dira." },
      ],
      sections: [
        {
          id: "zailtasuna",
          h2: "Hitz elkarketak: nondik dator zailtasuna",
          blocks: [
            { t: "p", text: "Hemen zailtasuna ez da hitz-kopuruarekin hazten, **tranpekin** baizik:" },
            {
              t: "ul",
              items: [
                "**Esanahi bikoitzeko hitzak**, taula bereko bi kategoriatan sinesgarri sartzen direnak.",
                "**Kategoria hurbilak**, esanahia ia bera dutenak.",
                "**Hitz gehigarriak**, inongo taldetakoak ez direnak.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Ageriko taldea tranpa izan ohi da",
              text: "Bilatu lehenik zalantzazko hitzik gabeko taldeak, eta utzi gerorako tentagarriak.",
            },
            {
              t: "p",
              text: "Horregatik, taulako hitz-kopurua gutxi aldatzen da maila batetik bestera, baina zailtasun-sentsazioa asko hazten da. Lehen mailetan kategoriak argiak dira, eta ia ez dago hitz bikoitzik. Aurrerago, bi kategoriak sei hautagai parteka ditzakete, eta haietako bat bakarrik dago benetan bere lekuan. Orduan, kontua ez da hiztegi zabala izatea, hipotesi bakoitza berretsi aurretik berrikustea baizik.",
            },
            shot("Elkarketak", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "adibidea",
          h2: "Tranpak adibide batean",
          blocks: [
            {
              t: "table",
              head: ["Hitza", "Talde posibleak"],
              rows: [
                ["**BASO**", "Zuhaitzez betetako lekua edo ura edateko ontzia"],
                ["**HAGIN**", "Zuhaitza edo ahoko hortza"],
                ["**ZALDI**", "Animalia edo xake-pieza"],
                ["**MERKURIO**", "Planeta edo metala"],
              ],
              note: "Adibide gisa jarritako hitzak dira, ez benetako taula batekoak: esanahi bikoitza nola bihurtzen den tranpa erakusten dute.",
            },
          ],
        },
        {
          id: "ebatzi",
          h2: "Nola ebatzi taula",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bilatu esanahi bakarreko hitzak", text: "Esanahi bakarra duen hitz batek ziur salatzen du bere kategoria." },
                { title: "Bilatu esanahi bikoitzak", text: "Bi gaitan sartzen den hitza tranpa da." },
                { title: "Zenbatu", text: "Talde batek hitz bat soberan badu, haietako bat beste leku batekoa da." },
                { title: "Zailena, amaieran", text: "Gainerako guztia bere lekuan dagoenean, askotan berez ebazten da." },
              ],
            },
          ],
        },
        {
          id: "hizkuntza",
          h2: "Hitz jokoak: hizkuntza bakoitzak bereak",
          blocks: [
            {
              t: "p",
              text: "Joko honek ez du estrategia zuzen bakarra, baina ordenak laguntzen du: lehenik taula osoari begiratu, gero talde ziurrak, eta amaieran zalantzazko hitzak. Arreta ematen dion lehen hitzetik hasten dena askotan lehen mugimenduan bertan korapilatzen da. Hitzak zerk lotzen dituen ozen esateak ere laguntzen du: «denak animaliak dira» edo «dena giltzaz itxi daiteke». Izena duen kategoria bat errazago egiaztatzen da beste hitzekin, eta itxuraz bakarrik bertakoak direnak salatzen ditu. Trabatzen bazara, bilatu talderik ezkutuena: askotan bide laburrena da.",
            },
            {
              t: "p",
              text: "Hitz-multzoak ez dira itzulpenak. Hizkuntza bakoitzak bere hitzak eta kategoriak ditu, aparte osatuak, tranpa on batek hizkuntza bakarrean funtzionatzen duelako: esanahi bikoitzek gutxitan irauten dute itzulpenean. Euskarazko multzoa hainbat esanahi dituzten euskal hitzekin egina dago.",
            },
          ],
        },
      ],
      faq: [
        { q: "Zer da «Elkarketak» jokoa?", a: "Hitzak esanahiaren arabera lotzen dituen buru-hausgarria: kategoria bat, gai bat edo ezaugarri komun bat. Taulako hitzak talde egokietan sailkatzen dituzu." },
        { q: "Zergatik sartzen da hitz bat bi taldetan?", a: "Nahita eginda dago. Bi kategoriatakoak diruditen hitzak dira zailtasunaren iturri nagusia. Baina banaketa bakar batek jartzen du hitz bakoitza bere taldean." },
        { q: "Doakoa da?", a: "Bai, Brainura aplikazioan doakoa da eta ez du iragarkirik." },
        { q: "Zer beste hitz joko dago euskaraz?", a: "Brainura aplikazioan «Anagramak» ere badago: letra nahasiekin hitza osatu behar duzu, denbora amaitu aurretik. Webgune honetan ere joka dezakezu." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kalkulu mentala (Kalkulu azkarra) ─────────────────────────
  {
    key: "quick-math",
    slug: "kalkulu-mentala",
    name: "Kalkulu azkarra",
    blurb: "Buruzko kalkulua erlojuaren aurka: batuketa errazetatik hainbat urratseko eragiketetara.",
    page: {
      title: "Kalkulu mentala: ariketak helduentzat",
      description:
        "Kalkulu mentala helduentzat: eragiketak erlojuaren aurka, batuketatik zatiketara. Mailak eta trikimailuak, buruz azkarrago kalkulatzeko.",
      h1: "Kalkulu mentala: kalkulu azkarraren entrenamendua",
      cluster: "kalkulu mentala · buruzko kalkulua · kalkulu azkarra",
      lead:
        "Kalkulu mentala buruz kalkulatzea da, paperik eta kalkulagailurik gabe. Eragiketa bat, erantzun posible batzuk eta tenporizadore bat jasotzen dituzu. Aukeratu zuzena ahalik eta azkarren: abiadurak puntu gehigarriak ematen ditu. Horrela, txanda laburretan entrenatzen zara.",
      howToPlay: [
        { title: "Irakurri", text: "Eragiketa pantailaren goiko aldean agertzen da." },
        { title: "Aukeratu erantzuna", text: "Ukitu erantzun zuzena aukeren artean." },
        { title: "Ez zalantzatu", text: "Abiadurak puntu gehigarriak ematen ditu erantzun zuzen bakoitzeko." },
        { title: "Emaitza", text: "Txandaren amaieran zehaztasuna eta puntuak ikusten dituzu." },
      ],
      sections: [
        {
          id: "mailak",
          h2: "Mailak: batuketatik zatiketara",
          blocks: [
            {
              t: "table",
              head: ["Maila", "Eragiketak", "Erantzun posibleak"],
              rows: [
                ["1–10", "Batuketa, zenbaki txikiak", "3–4"],
                ["11–30", "+ kenketa", "mailarekin hazten dira"],
                ["31–40", "+ biderketa", "mailarekin hazten dira"],
                ["41+", "+ zatiketa; goren mailetan, 200 arteko zenbakiak", "6 gehienez"],
              ],
            },
            {
              t: "p",
              text: "Sei aukerarekin, gutxi gorabeherako kalkulua ez da nahikoa. Mailak zure emaitzari jarraitzen dio; beraz, entrenamenduak kontzentratu beharreko puntuan mantentzen zaitu, baina oraindik irabaz dezakezula.",
            },
            shot("Kalkulu azkarra", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trikimailuak",
          h2: "Kalkulu mentala egiteko trikimailuak",
          blocks: [
            {
              t: "table",
              head: ["Trikimailua", "Adibidea"],
              rows: [
                ["**Biribildu eta zuzendu**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Zatitu zenbakia**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Lehenik estimatu**", "Erantzuna aukeratzean, gutxi gorabeherako kalkuluak kolpean baztertzen ditu askotan aukera gehienak"],
                ["**Ikasi erreferentziak buruz**", "15era arteko karratuek eta 25en eta 12ren multiploek eragiketa asko berehalako bihurtzen dituzte"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Lehenik zehaztasuna, gero abiadura. Erantzun azkar baina okerra garestiagoa da pixka bat motelagoa den zuzena baino.",
            },
          ],
        },
        {
          id: "zergatik",
          h2: "Buruzko kalkulua heldutan: zergatik landu",
          blocks: [
            {
              t: "p",
              text: "Buruz kalkulatzea beste edozein bezalako trebetasuna da: ariketa labur eta erregularrek azkarrago eta errazago bihurtzen dute. Baliagarria da jatetxeko kontua banatzeko, supermerkatuko prezioak alderatzeko edo laneko zenbakiak egiaztatzeko. Matematika joko bat entrenamendua ez uzteko modu erosoa da, besterik gabe.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Hartu ariketa hau trebetasun baliagarri bat eraikitzeko modutzat, ez «garunaren indargarritzat»: garun-entrenamenduari buruzko ikerketek entrenatutako zereginean aurkitzen dute aurrerapenik argiena. Eskolako kalkulu-fitxak beste kategoria bat dira; joko hau helduentzat da.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Zein azkarrak dira zure erreflexuak?",
              text: "Neurtu zure erreakzio denbora doan: egin klik eremua berde jartzen denean.",
              button: "Testera",
            },
          ],
        },
      ],
      faq: [
        { q: "Zein kalkulu-ariketa komeni zaizkio heldu bati?", a: "Zure mailara egokitzen direnak eta denboraren presio pixka bat gehitzen dutenak. Brainura aplikazioko «Kalkulu azkarra» jokoak biak egiten ditu, eta «Kalkulu-gurutzea» jokoak buru-hausgarri bat gehitzen du: zenbaki bakoitzak bi eragiketatan egin behar du bat." },
        { q: "Zein eragiketa daude?", a: "Lehenik batuketa, gero kenketa (11. mailatik), biderketa (31. mailatik) eta zatiketa (41. mailatik)." },
        { q: "Nola ikasi kalkulu mentala azkar?", a: "Entrenamendu laburra egunero eta trikimailu batzuk: biribildu eta zuzendu, zenbakiak zatitu eta erreferentziak buruz ikasi, hala nola 15era arteko karratuak. Lehenik zehaztasuna; abiadura gero dator." },
        { q: "«Kalkulu azkarra» doakoa da?", a: "Bai, Brainura aplikazioko doako jokoetako bat da, iragarkirik gabe." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
