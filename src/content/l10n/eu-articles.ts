// Artikuluak euskaraz (27.12.2026): irakurketa azkarra, nola hobetu memoria.
// Nukleoa — docs/growth/seo/pages/learn/<key>.eu.md. Ingelesezko datu eta iturri berberak; ez dago IReST araurik euskararako,
// eta, beraz, ez dago irakurketa-abiaduraren testik, ezta batez besteko abiadurari buruzko artikulurik ere. «zu».

import type { Article } from "../articles";

const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const RAYNER_1998 = {
  text: "Rayner, K. (1998). Eye movements in reading and information processing: 20 years of research. Psychological Bulletin, 124(3), 372–422.",
  url: "https://doi.org/10.1037/0033-2909.124.3.372",
};
const BRYSBAERT_2019 = {
  text: "Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.",
  url: "https://doi.org/10.1016/j.jml.2019.104047",
};

export const EU_ARTICLES: Article[] = [
  // ───────────────────────── Irakurketa azkarra ─────────────────────────
  {
    key: "speed-reading",
    slug: "irakurketa-azkarra",
    name: "Irakurketa azkarra",
    blurb: "Funtzionatzen al du irakurketa azkarrak? Zer dioen zientziak eta nola irakurri benetan azkarrago.",
    title: "Irakurketa azkarra: teknikak eta zerk funtzionatzen duen",
    description:
      "Irakurketa azkarra: zer eman dezaketen teknikek ikerketen arabera, eta nola irakurri azkarrago ulermena galdu gabe. Metodoen azterketa eta ariketak.",
    h1: "Irakurketa azkarra: zerk funtzionatzen duen benetan",
    cluster: "irakurketa azkarra · irakurketa azkarreko teknikak · irakurketa abiadura",
    lead:
      "Irakurketa azkarrak agintzen duena baino gutxiago ematen du: praktikarekin pixka bat azkarrago irakurtzen duzu, baina hainbat aldiz azkarrago, ulermenaren kaltetan bakarrik. Hemen duzu, hitz gutxitan, zergatik, zein metodo aztertu dituzten ikertzaileek eta benetan zerk laguntzen duen azkarrago irakurtzen.",
    takeaways: [
      "Begiak ez dira lerroan irristatzen: **jauzi egiten dute eta gelditu**. Geldialdietan irakurtzen duzu, eta bakoitzak segundo laurden bat inguru irauten du.",
      "Leiho txiki bat bakarrik ikusten duzu argi: begiratzen duzun puntutik eskuinera **14–15 letra** inguru (ingelesez neurtuta). Entrenamendu batek ere ez du asko zabaltzen.",
      "Abiadurak normala asko gainditzen duenean, **ulermena jaitsi egiten da**: hori da 2016ko berrikuspen handi baten ondorio nagusia.",
      "Benetan laguntzen dutenak gauza errazak dira: asko irakurtzea, hiztegia eta ezagutzak zabaltzea, nahita gainetik irakurtzea eta distrakzioak kentzea.",
    ],
    sections: [
      {
        id: "nola-irakurtzen-dugu",
        h2: "Nola irakurtzen dugu benetan",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "begiradaren geldialdi baten ohiko iraupena: orduan irakurtzen duzu" },
              { value: "7–9", label: "letra: begien ohiko jauzia ingelesez" },
              { value: "14–15", label: "letra eskuinera, begiak argi ikusten dituenak (ingelesez)" },
            ],
          },
          {
            t: "p",
            text: "Begiak lerroan jauzi azkarrez mugitzen dira, **sakadak** izenekoez, eta **finkapenetan** gelditzen dira. Jauzietan ia ez dugu ezer ikusten; geldialdietan irakurtzen dugu. Irakurle trebeak hainbat finkapen egiten ditu segundoko.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Begien mugimenduaren eskema lerro batean: finkapenak puntu gisa, sakadak gezi gisa, atzerako jauzi bat",
            caption: "Finkapenak (puntuak) eta sakadak (geziak) testu-lerro batean. Batzuetan begirada atzera itzultzen da: erregresioa da.",
            brief: "Схема 16:9: строка баскского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-баскски: finkapena, sakada, erregresioa.",
          },
          {
            t: "p",
            text: "Finkapen bakoitzean, eremu txiki bat bakarrik dago argi: ingelesez neurtuta, puntutik eskuinera 14–15 letra inguru, eta ezkerrera batzuk. Hortik kanpo, hitzak lausoegiak dira ezagutzeko. Begiaren muga hori da ikastaroen promesa handiek horma bat jotzeko arrazoi nagusia.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Irakurtzean, begi-mugimenduen % 10–15 **atzerantz** doaz. Erregresio horiek zerbait ulertu ez denean gertatu ohi dira. Ulertzeko lanaren zati dira; ez dira kendu beharreko ohitura txar bat.",
          },
        ],
      },
      {
        id: "metodoak",
        h2: "Irakurketa azkarreko teknikak: zer dioen zientziak",
        blocks: [
          {
            t: "p",
            text: "2016an, irakurketaren erreferentziazko ikertzaile-talde batek arretaz alderatu zituen ikastaroen promesak eta ikerketak. Honela geratzen dira metodorik ezagunenak.",
          },
          {
            t: "table",
            head: ["Metodoa", "Zer agintzen duen", "Zer dioten ikerketek"],
            rows: [
              ["**Hatzarekin edo erakusle batekin irakurtzea**", "Begiak erregular mugitzen dira", "Erritmoari eta arretari eusten laguntzen du. Ez dago frogarik ulermen osoz hainbat aldiz azkarrago irakurtzen duzunik."],
              ["**Lerro osoa begirada batean**", "Ikusmen periferikoa erabili eta gehiago hartu", "Leiho argia txikia da. Kanpoko hitzak ez dituzu ezagutzen: «ikustea» ez da irakurtzea."],
              ["**Barruko ahotsa itzaltzea**", "Subokalizazioak moteltzen zaitu", "Barruko ahotsak ulertzen laguntzen du, batez ere testu zailekin."],
              ["**Hitzez hitzeko aplikazioak** (RSVP)", "Alferrikako begi-mugimendurik gabe", "Atzera itzultzeko aukera kentzen du, eta testu zailen ulermena jaitsi egiten da."],
              ["**Gainetik irakurtzea**", "Garrantzitsua bakarrik irakurtzea", "Zilegizko estrategia da, xehetasunak abiaduraren truke ematen dituzula badakizu."],
            ],
          },
          {
            t: "compare",
            good: { title: "Egia", items: ["Gainetik irakurtzea, funtsa bakarrik axola duenean", "Arreta orrian mantentzen duen erakuslea", "Irakurri aurretik izenburuei begirada bat ematea"] },
            bad: { title: "Gezurra", items: ["Hiru aldiz azkarrago, ulermen berarekin", "Orri osoa kolpean «ikusteko» entrenatzea", "Barruko ahotsa itzaltzea"] },
          },
        ],
      },
      {
        id: "zerk-laguntzen-du",
        h2: "Irakurketa abiadura hobetu: benetan zerk laguntzen duen",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Irakurri gehiago eta askotarikoa", text: "Irakurle trebeak azkarrak dira batez ere hitzak berehala ezagutzen dituztelako. Eta hori, lehendik askotan ikusi dituztelako." },
              { title: "Zabaldu hiztegia", text: "Hitz ezezagun bakoitza geldialdi txiki bat da. Zenbat eta geldialdi gutxiago, orduan eta irakurketa arinagoa." },
              { title: "Bildu gaiari buruzko ezagutzak", text: "Gai ezagun bat azkarrago irakurtzen duzu eta hobeto ulertzen: gauza berri gutxiago dago prozesatzeko." },
              { title: "Eman lehenik begirada bat", text: "Begiratu izenburuei, lehen paragrafoari eta ondorioari. Testua nora doan dakizunean, errazago irakurtzen da." },
              { title: "Irakurri gainetik nahita", text: "Eguneroko testu askotarako, gainetik irakurtzea da behar dena. Garrantzitsuena zintzoa izatea da: jakitea hori egiten ari zarela." },
              { title: "Kendu distrakzioak", text: "Arreta joan delako berriro irakurtzeak begientzako edozein metodok eman dezakeena baino gehiago kentzen du." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Alderatu «lehen» eta «gero» abiaduragatik **eta** ulermenagatik: hartu antzeko zailtasuneko testuak, neurtu denbora, kalkulatu minutuko hitzak eta laburbildu irakurritakoa. Errepikatu hilabete batez erregular irakurri ondoren.",
          },
        ],
      },
      {
        id: "ariketak",
        h2: "Irakurtzeko ariketak: Schulte taula eta beste batzuk",
        blocks: [
          {
            t: "p",
            text: "Schulte taula eta antzeko online ariketak ikastaro askotan agertzen dira. Arretaren beroketa dibertigarria eta neurgarria dira, eta taulako denbora benetan hobetzen da. Baina datuek ez dute erakusten ulermen osoko irakurketa hobetzen dutenik. Beraz, entrenatu ariketa bera gustatzen zaizulako.",
          },
          {
            t: "cta",
            href: "/test-kognitiboak/schulte-taula",
            title: "Schulte taula online",
            text: "Aurkitu zenbakiak 1etik 25era ordenan, ahalik eta azkarren. 3×3 eta 7×7 arteko saretak.",
            button: "Jokatu",
          },
        ],
      },
      {
        id: "mitoak",
        h2: "Funtzionatzen al du irakurketa azkarrak? Mitoak eta datuak",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Metodo egokiarekin 1.000 hitz irakurtzen dituzu minutuko, eta dena ulertzen duzu.", fact: "Abiadurak normala asko gainditzen duenean, ulermena jaitsi egiten da. Oso abiadura handietan, hori gainetik irakurtzea da." },
              { myth: "Lerroan atzera itzultzea ohitura txarra da.", fact: "Erregresioak irakurketa normalaren zati dira: gaizki-ulertuak zuzentzen laguntzen dute." },
              { myth: "Hitzak banan-banan erakusten dituen aplikazioa hobeto irakurtzeko biderik laburrena da.", fact: "Atzera itzultzeko aukera kentzen du, eta testu zailak okerrago ulertzen dira." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Zer da irakurketa azkarra?", a: "Askoz azkarrago irakurtzea agintzen duten metodoen multzoa: erakuslea, lerro osoa irakurtzea, subokalizazioa itzaltzea, hitzak banan-banan erakustea. Ikastaroek ohikoa baino hainbat aldiz handiagoak diren abiadurak agintzen dituzte." },
      { q: "Funtzionatzen dute irakurketa azkarreko teknikek?", a: "Praktikarekin pixka bat azkarrago irakurtzea, bai. Ulermen berarekin hainbat aldiz azkarrago, ez. Ikerketek erakusten dute oso abiadura handietan benetan gainetik irakurtzen dela." },
      { q: "Nola irakurri azkarrago?", a: "Irakurri gehiago, zabaldu hiztegia eta ezagutzak, begiratu lehenik testuaren egiturari, irakurri gainetik nahita funtsa bakarrik axola duenean, eta kendu distrakzioak. Begientzako metodoek gutxi gehitzen dute." },
      { q: "Ba al dute zentzurik ariketek?", a: "Begi-ariketek eta Schulte taulak ariketaren beraren emaitza bizkortzen dute. Ez dago ulermen osoko irakurketa nabarmen bizkortzen dutela erakusten duen daturik." },
      { q: "Barruko ahotsa itzali behar da?", a: "Ikerketek erakusten dute barruko ahotsak ulertzen laguntzen duela, batez ere testu zailekin. Ito nahi duenak ulermenarekin ordaindu ohi du." },
      { q: "Zein da batez besteko irakurketa abiadura?", a: "Metaanalisi handi batek 238 hitz inguru ematen ditu minutuko, ingelesez isilean irakurtzen duten helduentzat. Euskararako ez dago horrelako arau estandarrik, eta hitzen luzera hizkuntza batetik bestera aldatzen da; beraz, alderatu zure emaitzak bakarrik, testu mota berarekin." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/test-kognitiboak/schulte-taula", title: "Schulte taula", body: "Arreta eta bilaketa bisuala lantzeko online ariketa." },
      { href: "/logika-jokoak/ispilu-idazketa", title: "Ispilu idazketa", body: "Irakurri iraulitako testu bat eta erantzun galderari." },
      { href: "/artikuluak/laneko-memoria", title: "Laneko memoria", body: "Zergatik irakurri behar diren bi aldiz esaldi luzeak." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Nola hobetu memoria ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "nola-hobetu-memoria",
    name: "Nola hobetu memoria",
    blurb: "Zer berresten duten ikerketek, laguntzen duten garuna lantzeko jokoek eta zein ohiturak funtzionatzen duten hobekien.",
    title: "Nola hobetu memoria: zerk funtzionatzen duen benetan",
    description:
      "Nola hobetu memoria ikerketen arabera: loa, nork bere burua probatzea, tarteka errepasatzea, ariketa fisikoa. Eta laguntzen duten memoria lantzeko ariketek.",
    h1: "Nola hobetu memoria: zerk funtzionatzen duen eta zerk ez",
    cluster: "nola hobetu memoria · memoria lantzeko ariketak · memoria jokoak",
    lead:
      "Hauek dira memoriari gehien laguntzen diotenak: lo egitea, berriro irakurri beharrean nork bere burua probatzea, tarteka errepasatzea eta ariketa fisiko erregularra. Garuna lantzeko jokoek jokoan bertan lortzen duzun emaitza hobetzen dute, baina gutxi laguntzen diote eguneroko memoriari.",
    takeaways: [
      "**Loak** memoria finkatzen du; gutxi lo egiteak nabarmen okertzen ditu arreta eta ikaskuntza.",
      "**Nork bere burua probatzeak** (gogoratzeak, ez berriro irakurtzeak) behin eta berriz irakurtzeak baino gehiago laguntzen du.",
      "**Tarteka errepasatzeak**, hainbat egunetan, dena batera buruz ikasteari irabazten dio.",
      "**Ariketa aerobikoa** adinekoen memoria hobearekin lotuta dago.",
      "**Garuna lantzeko jokoek** ziur hobetzen dute jokoko emaitza, baina gutxi laguntzen diote eguneroko memoriari: hiru iturri handi bat datoz horretan.",
    ],
    sections: [
      {
        id: "zerk-funtzionatzen-du",
        h2: "Nola hobetu memoria: zer dagoen frogatuta",
        blocks: [
          {
            t: "table",
            head: ["Ohitura", "Zergatik laguntzen duen", "Nola hasi"],
            rows: [
              ["**Loa**", "Memoria batez ere lo gaudela finkatzen da; gutxi lo egiteak arreta eta ikaskuntza okertzen ditu", "Egin lo ordu erregularretan, batez ere ikasteko egunen aurretik"],
              ["**Nork bere burua probatzea**", "Informazioa memoriatik ateratzeak berriro irakurtzeak baino gehiago laguntzen du", "Irakurri ondoren, itxi liburua eta idatzi gogoratzen duzuna"],
              ["**Tarteka errepasatzea**", "Hainbat egunetan errepasatzeak dena batera egiteak baino hobeto funtzionatzen du", "Errepasatu egun baten, egun batzuen eta aste baten buruan"],
              ["**Ariketa fisikoa**", "Jarduera aerobikoa memoria hobearekin eta hipokanpo handiagoarekin lotuta dago adinekoetan", "Ibili bizi-bizi asteko ia egun guztietan"],
            ],
          },
          {
            t: "p",
            text: "Garunaren epe luzeko osasuna harreman sozialekin eta benetan berriak diren trebetasunak ikastearekin ere lotzen da, hala nola hizkuntza bat edo musika-tresna bat.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Berreskura daiteke memoria?",
            text: "Ahazteek eguneroko arrazoiak izan ohi dituzte: lo gutxi, estresa, gauza gehiegi aldi berean egitea, gainetik begiratu baina ikasi ez den informazioa. Ondo gorde ez duzuna ez duzu gogoratuko. Memoria nabarmen okertu zaizula sumatzen baduzu, hitz egin medikuarekin.",
          },
        ],
      },
      {
        id: "jokoak",
        h2: "Memoria lantzeko ariketak joko gisa: benetan laguntzen dute?",
        blocks: [
          { t: "p", text: "Ikertzaileek bi aurrerapen mota bereizten dituzte. Alde horretan dago garun-entrenamenduaren istorio osoa." },
          {
            t: "compare",
            good: { title: "Hurbileko transferentzia: ziurra", items: ["Emaitza hobea entrenatutako jokoan", "Emaitza hobea oso antzeko zereginetan", "Egun edo aste gutxitan nabaritzen da"] },
            bad: { title: "Urrutiko transferentzia: datu gutxi", items: ["Izenak eta hitzorduak gogoratzea", "Elkarrizketa luze baten hariari eustea", "Adimena eta eguneroko bizitza, oro har"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "heldu entrenatu ziren 6 astez online (2010)" },
              { value: "2.832", label: "adineko, 10 urtez jarraituak (ACTIVE)" },
              { value: "2016", label: "garun-entrenamenduaren datuen berrikuspen handia" },
            ],
          },
          {
            t: "table",
            head: ["Ikerketa", "Zer egin zuten", "Zer aurkitu zuten"],
            rows: [
              ["**Owen et al., 2010** (Nature)", "11.430 helduk memoria, arrazoiketa eta arreta landu zituzten online, sei astez", "Aurrerapena entrenatutako zereginetan; entrenatu gabeko testetan, antzekoak izan arren, ia batere ez"],
              ["**ACTIVE**, 10 urteko jarraipena (2014)", "65 urtetik gorako 2.832 pertsonak memoriaren, arrazoiketaren edo prozesatzeko abiaduraren entrenamendua egin zuten", "Arrazoiketaren eta abiaduraren onurek iraun zuten; memoria-taldekoak desagertu egin ziren. Talde guztiek zailtasun gutxiago aitortu zituzten eguneroko bizitzan (autoebaluazioa)"],
              ["**Simons et al., 2016** (berrikuspena)", "Psikologoek garun-entrenamenduko enpresen oinarri diren ikerketak berrikusi zituzten", "Entrenatutako zereginetako aurrerapenaren datu asko, lotutako zereginetan gutxiago, eguneroko trebetasunetan ia batere ez"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016an, AEBetako Merkataritzako Batzorde Federala (FTC) akordio batera iritsi zen garun-entrenamenduko enpresa batekin, oinarririk gabekotzat jotako publizitate-promesengatik. Memoriari, notei edo zahartzea moteltzeari buruzko promesa handiak eszeptiko izateko arrazoia dira.",
          },
        ],
      },
      {
        id: "bost-minutu",
        h2: "Memoria landu egunean bost minutuz",
        blocks: [
          { t: "p", text: "Konbinatu memoria-jokoak datuek babesten dutenarekin. Gakoa ez da denbora asko ematea, iraunkortasuna baizik: egunero bost minutuk asteburuan ordubetek baino gehiago ematen dute, garunak saioen artean lo zaudela finkatzen duelako informazioa. Aukeratu ordu finko bat, adibidez goizeko kafearen ondoren edo etxerako trenean, eta lotu ohitura lehendik duzun errutina bati. Egun batean huts egiten baduzu, ez saiatu biharamunean bikoitza egiten; jarraitu beti bezala. Eguneroko errutina erraz bat:" },
          {
            t: "steps",
            items: [
              { title: "Beroketa joko batekin (2 min)", text: "Aukeratu gustatzen zaizun bat: buru-hausgarri bat, bikoteen jokoa edo Schulte taula." },
              { title: "Gogoratu benetako zerbait (2 min)", text: "Oharrik gabe, idatzi atzoko hiru ideia. Hori da nork bere burua probatzea." },
              { title: "Planifikatu errepasoa (1 min)", text: "Idatzi zer errepasatuko duzun egun batzuk barru: horrela funtzionatzen du tartekatzeak." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Memoriak kezkatzen bazaitu",
            text: "Jokoek ez dute medikuaren bisita ordezten. Zure memorian edo hurbileko batenean aldaketek kezkatzen bazaituzte, hitz egin medikuarekin: horretarako tresna balioztatuak ditu. Kontuz ibili memoriarako sendagai, bitamina eta osagarriekin ere: promesak frogak baino askoz aurrerago doaz.",
          },
        ],
      },
      {
        id: "zergatik-jokatu",
        h2: "Orduan, zertarako jokatu?",
        blocks: [
          { t: "p", text: "Eguneroko joko labur bat ohitura ona izan daiteke berez. Arrazoi egokiengatik aukeratzea besterik ez da behar." },
          {
            t: "ul",
            items: [
              "**Bost minutu benetako arretaz.** Jakinarazpenik gabe, zeregin bakarra.",
              "**Aurrerapen ikusgarria.** Entrenatzen duzun horretan hobetzea atsegina da, eta trebetasun horretan benetako aurrerapena da.",
              "**Eguneko barometroa.** Emaitza loarekin, estresarekin eta orduarekin aldatzen da, eta horrek zerbait esaten du.",
              "**Dibertsioa.** Buru-hausgarri entretenigarri bat hobea da sare sozialetan amaierarik gabe ibiltzea baino.",
            ],
          },
          {
            t: "p",
            text: "Brainura entrenatzeko eta entretenitzeko aplikazioa da: jokoek oinarri dituzten zereginak lantzen dituztela esaten dugu, eta ez dugu agintzen ezer diagnostikatzen, tratatzen edo prebenitzen dutenik.",
          },
        ],
      },
    ],
    faq: [
      { q: "Garuna lantzeko jokoek memoria hobetzen laguntzen dute?", a: "Ziur hobetzen dute jokoko eta oso antzeko zereginetako emaitza. Eguneroko memoria hobetzen dutela erakusten duen daturik ia ez dago." },
      { q: "Nola hobetu memoria eta kontzentrazioa?", a: "Batez ere ikasteko eta gogoratzeko moduarekin: egin nahikoa lo, probatu zeure burua berriro irakurri beharrean, errepasatu tarteka, egin ariketa eta zaindu harremanak. Kontzentrazioari distrakzioak kentzeak ere laguntzen dio. Horrek guztiak jokoek bakarrik baino askoz oinarri gehiago du." },
      { q: "Nola landu memoria egunerokoan?", a: "Konbinatu ohitura batzuk: lo erregularra, egunean ikasitakoa laguntzarik gabe gogoratzea, egun batzuen buruan errepasatzea, eta ibiltzea edo beste ariketa aerobiko bat egitea. Efektua astez aste pilatzen da." },
      { q: "Entrena daiteke epe laburreko memoria?", a: "Zeregin jakin batzuk lantzeak, hala nola karta bikoteak edo objektuen kokapena gogoratzeak, zeregin hori hobetzen du. Eguneroko bizitzan irabazteko, nahita erabilitako teknikak behar dira: ikusten duzunari izena jartzea eta irudiak asmatzea." },
      { q: "Zenbat denbora eman behar zaie jokoei egunean?", a: "Nahikoa dira minutu batzuk. Entrenamendu labur eta erregularrari errazago eusten zaio; saio luzeek onura baino neke gehiago dakarte." },
    ],
    sources: [
      { text: "Owen, A. M., et al. (2010). Putting brain training to the test. Nature, 465(7299), 775–778.", url: "https://doi.org/10.1038/nature09042" },
      {
        text: "Rebok, G. W., et al. (2014). Ten-year effects of the Advanced Cognitive Training for Independent and Vital Elderly cognitive training trial on cognition and everyday functioning in older adults. Journal of the American Geriatrics Society, 62(1), 16–24.",
        url: "https://doi.org/10.1111/jgs.12607",
      },
      { text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.", url: "https://doi.org/10.1177/1529100616661983" },
      { text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
      {
        text: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
        url: "https://doi.org/10.1037/0033-2909.132.3.354",
      },
      { text: "Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.", url: "https://doi.org/10.1038/nrn2762" },
      {
        text: "Erickson, K. I., et al. (2011). Exercise training increases size of hippocampus and improves memory. Proceedings of the National Academy of Sciences, 108(7), 3017–3022.",
        url: "https://doi.org/10.1073/pnas.1015950108",
      },
    ],
    related: [
      { href: "/test-kognitiboak/memoria-testa", title: "Memoria testa online", body: "Epe laburreko eta laneko memoriaren ahalmena, bi minututan." },
      { href: "/artikuluak/laneko-memoria", title: "Laneko memoria", body: "Zer den eta benetan zerk laguntzen dion." },
      { href: "/logika-jokoak/memoria-jokoa", title: "Memoria jokoa", body: "Karta bikoteak, berehala jokatzeko." },
    ],
    published: "2026-12-27",
  },
];
