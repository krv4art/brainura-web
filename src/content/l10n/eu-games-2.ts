// Jokoen orriak euskaraz, bigarren zatia (27.12.2026). Nukleoa — docs/growth/seo/pages/games/<key>.eu.md. «zu».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./eu-games";

const U = "2026-12-27";

export const EU_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Laukiak) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Laukiak",
    blurb: "Shikaku buru-hausgarri japoniarra: zatitu sareta laukizuzenetan, zenbakien arabera.",
    page: {
      title: "Shikaku euskaraz: arauak eta aholkuak",
      description:
        "Shikaku logika-joko japoniarra da: zatitu sareta laukizuzenetan, bakoitzaren azalera barruko zenbakiaren berdina izan dadin. Arauak, aholkuak eta mailak.",
      h1: "Shikaku: laukizuzenen buru-hausgarri logikoa",
      cluster: "shikaku · logika jokoak · buru-hausgarri japoniarrak",
      lead:
        "Shikaku logika-joko japoniarra da: sareta laukizuzenetan zatitzen duzu, bakoitzak zenbaki bakar bat izan dezan eta zenbaki hori laukizuzenaren azalera izan dadin. Gelaxkak zenbatu besterik ez duzu egin behar; gainerakoa logika da. Brainura aplikazioan, joko honek «Laukiak» du izena.",
      howToPlay: [
        { title: "Marraztu", text: "Irristatu hatza saretan, laukizuzen bat marrazteko." },
        { title: "Zenbaki bat pieza bakoitzeko", text: "Laukizuzen bakoitzak zenbaki bakar bat du." },
        { title: "Azalera = zenbakia", text: "Gelaxka-kopurua zenbakiaren berdina da." },
        { title: "Bete dena", text: "Estali sareta osoa, hutsunerik eta gainjartzerik gabe. Ukitu laukizuzen bat ezabatzeko." },
      ],
      sections: [
        {
          id: "formak",
          h2: "Zein laukizuzen onartzen dituen zenbaki bakoitzak",
          blocks: [
            {
              t: "table",
              head: ["Zenbakia", "Laukizuzen posibleak", "Nola laguntzen duen"],
              rows: [
                ["1", "1×1", "Beti gelaxka bat: marraztu berehala"],
                ["4", "1×4, 2×2, 4×1", "Hiru forma, askotan bakarra sartzen da"],
                ["5, 7 (lehenak)", "1×5, 5×1 · 1×7, 7×1", "Zerrenda zuzenak bakarrik: bi norabide gehienez"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Lau forma: itxaron ondokoak argi egon arte"],
              ],
            },
            shot("Laukiak", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "ebatzi",
          h2: "Nola ebazten den Shikaku bat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hasi agerikotik", text: "1 zenbakiek, eta izkinetan edo beste zenbakien artean estututa dauden zenbakiek, askotan forma posible bakarra dute." },
                { title: "Begiratu gelaxka hutsei", text: "Gelaxka batera zenbaki bakar baten laukizuzena irits badaiteke, gelaxka hori harena da. Horrek askotan askatzen ditu buru-hausgarri zailak." },
                { title: "Erabili zenbaki lehenak", text: "5 edo 7 beti zerrenda zuzenak dira: bi norabide bakarrik egiaztatu behar dituzu." },
                { title: "Berrikusi urrats bakoitzaren ondoren", text: "Laukizuzen bakoitzak ondokoen aukerak murrizten ditu. Begiratu alboko zein zenbaki diren jada ziurrak." },
              ],
            },
          ],
        },
        {
          id: "logika-jokoak",
          h2: "Logika jokoak Japoniatik: mailak eta jatorria",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "lehen saretak, pista askorekin" },
                { value: "10×10", label: "saretarik handienak, pista gutxirekin" },
                { value: "1", label: "soluzio buru-hausgarri bakoitzeko, asmatu gabe" },
              ],
            },
            {
              t: "p",
              text: "Sareta 6×6, 7×7 eta 8×8 tamainetatik hazten da, 9×9 eta 10×10 tamainetara iritsi arte. Buru-hausgarri hau Japoniako logika-aldizkariek egin zuten ezagun; mundu osoan **Shikaku** («karratuetan zatitu») izenez ezagutzen da, eta Brainura aplikazioan, «Laukiak» izenez. Kontuz bilatzean: Naruto animeko Shikaku Nara pertsonaiak ez du zerikusirik joko honekin.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Zein dira Shikaku jokoaren arauak?", a: "Zatitu sareta laukizuzenetan, bakoitzak zenbaki bakar bat izan dezan eta haren azalera zenbaki horren berdina izan dadin. Gelaxka bakoitza laukizuzen bakar batekoa da." },
        { q: "Asmatu behar dut?", a: "Ez. Brainura aplikazioko buru-hausgarri bakoitzak soluzio bakarra du, eta logikaz bakarrik aurkitzen duzu." },
        { q: "Zein logika-jokoren antza du?", a: "Sudokua eta kakuroa familia berekoak dira: zenbaki-sareten buru-hausgarriak. Sudokua ere Brainura aplikazioan dago." },
        { q: "«Laukiak» doakoa da?", a: "Premium jokoa da, Premium harpidetzaren barruan dagoena." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ispilu marrazkia ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "ispilu-marrazkia",
    name: "Ispilu-marrazkia",
    blurb: "Marraztu irudi baten beste erdia, ardatzarekiko simetrikoa.",
    page: {
      title: "Ispilu marrazkia: marraztu erdi simetrikoa",
      description:
        "Ispilu marrazkia irudimen espaziala lantzeko joko gisa: marraztu irudi baten erdi simetrikoa, gelaxkaz gelaxka. Marrazki simetrikoak, mailak eta aholkuak.",
      h1: "Ispilu marrazkia: osatu irudi simetrikoa",
      cluster: "ispilu marrazkia · marrazki simetrikoak · simetria",
      lead:
        "Ispilu marrazkia sareta baten gaineko irudi erdi batekin hasten da. Marraztu beste erdia: puntukako ardatzean jarritako ispilu baten isla zehatza, hatzarekin, gelaxkaz gelaxka.",
      howToPlay: [
        { title: "Hasi ardatzean", text: "Ukitu puntukako lerroaren irteera-puntua." },
        { title: "Marraztu", text: "Irristatu hatza. Lerroa zuzen mantentzen da, eta norabidea aldatzean, izkina finkatuta geratzen da." },
        { title: "Zuzendu kontuz", text: "Itzuli zure lerroan atzera ezabatzeko, baina ezabatutako izkina bakoitzak zehaztasuna kentzen du." },
        { title: "Helburua", text: "Iritsi helmugako zirkulura eta begiratu zein zehatza den zure erdia." },
      ],
      sections: [
        {
          id: "zergatik-kosta",
          h2: "Zergatik da ispilu marrazkia dirudiena baino zailagoa",
          blocks: [
            {
              t: "p",
              text: "Ispiluak ezkerra eta eskuina trukatzen ditu, baina goia eta behea berdin geratzen dira. Eskuak forma kopiatu nahi du, besterik gabe; beraz, bira bakoitza erabaki txiki bat da: ardatzerantz ala aurkako noranzkoan? Lerroa ardatzetik zenbat eta urrunago joan, orduan eta errazago galtzen da distantzia: lehen izkinako gelaxka bateko akatsa helmugaraino daramazu.",
            },
            {
              t: "table",
              head: ["Maila", "Zer ikusten duzun marraztean"],
              rows: [
                ["1–10", "Bide zuzena, arrasto ahul baten gisa"],
                ["11+", "Ezer ez: itsuan marrazten duzu, eta soluzioa helmugan agertzen da"],
                ["Gorago", "Izkina gehiago, eta irudiaren zati bereizi gehiago"],
              ],
            },
            shot("Ispilu-marrazkia", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetria",
          h2: "Simetria saretan: araua hiru lerrotan",
          blocks: [
            {
              t: "p",
              text: "Ispilu-simetria nonahi dago: tximeleten hegoak, eraikin askoren fatxadak, hostoak, gure aurpegia bera, egia esan inoiz guztiz simetrikoa ez dena. Etengabe ikusten dugunez, erraza dirudi imitatzeak. Garunak berehala ezagutzen du forma simetriko bat, baina puntuz puntu eraikitzea beste kontu bat da: distantziak neurtu eta norabideak buruan irauli behar dituzu. Horregatik, marrazkilari trebeek ere huts egiten dute lehen mailetan lerro diagonalekin, norabidea eta ardatzerainoko distantzia batera aldatzen baitira.",
            },
            {
              t: "table",
              head: ["Ereduan", "Marrazten duzun erdian"],
              rows: [
                ["Ardatzetik bi gelaxka ezkerrera", "Ardatzetik bi gelaxka eskuinera"],
                ["Lerroa gora eta eskuinera", "Lerroa gora eta ezkerrera"],
                ["Izkina goian", "Izkina altuera berean"],
              ],
              note: "Ardatzerainoko distantzia mantendu egiten da, norabide horizontala irauli, eta altuera ez da aldatzen.",
            },
          ],
        },
        {
          id: "aholkuak",
          h2: "Marrazki simetrikoak: nola marraztu beste erdia zehatz",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Lehenik begiekin", text: "Hasi aurretik ereduari begirada bat emateak gero ezabatzea aurrezten dizu." },
                { title: "Zenbatu gelaxkak, ez kalkulatu begiz", text: "Islaren izkina bakoitza jatorrizkoa bezain urrun dago ardatzetik." },
                { title: "Izkinaz izkina", text: "Bilatu hurrengo izkina ereduan, islatu haren kokapena, eta orduan bakarrik egin lerroa." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ez da laborategiko «ispiluaren testa»",
              text: "Laborategiko zeregin klasikoan forma bat kopiatzen duzu, baina zure eskua ispilu batean bakarrik ikusten duzu. Hemen eskua normal ikusten duzu, eta zuk marrazten duzu islatutako erdia.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Zer lantzen du ispilu marrazkiak?", a: "Irudimen espaziala: forma bat buruan eduki eta iraultzea. Trebetasun horretarako ariketa dibertigarria da; garunerako onura handien promesek ez dute ikerketen babesik." },
        { q: "Bi eskuekin aldi berean marraztearen berdina da?", a: "Ez. Bi eskuekin aldi berean marraztea koordinazioa da: horretarako Brainurak «Marrazki sinkronoa» jokoa du. Hemen esku bakar batek marrazten du erdi simetrikoa." },
        { q: "Ispiluaren testa da?", a: "Ez. Test klasikoan forma bat kopiatzen duzu, eskua ispilu batean begiratuta. Hemen eskua normal ikusten duzu, eta zuk marrazten duzu islatutako erdia." },
        { q: "Doakoa da?", a: "Premium jokoa da, Premium harpidetzaren barruan dagoena." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Aurpegi adierazpenak (Asmatu emozioa) ─────────────────────────
  {
    key: "read-the-face",
    slug: "aurpegi-adierazpenak",
    name: "Asmatu emozioa",
    blurb: "Esan zer emozio dagoen aurpegi batean, irribarre zabaletik mespretxu-keinu laburrera.",
    page: {
      title: "Aurpegi adierazpenak: emozioak ezagutzeko jokoa",
      description:
        "«Asmatu emozioa» jokoa: emozioak ezagutu aurpegi adierazpenen bidez, irribarre zabaletik mespretxura, eta antzekoak direnak nola bereizi.",
      h1: "Aurpegi adierazpenak: esan zer emozio dagoen",
      cluster: "aurpegi adierazpenak · emozioak ezagutu · mikroadierazpenak",
      lead:
        "Oinarria erraza da: aurpegi bat agertzen da, eta zer emozio adierazten duen esan behar duzu. Goiko mailetan, aurpegi adierazpenak finagoak dira, segundo zati batez bakarrik agertzen dira, edo begiak bakarrik ikusten dira. Horrela, emozioak ezagutzea lantzen duzu txanda laburretan.",
      howToPlay: [
        { title: "Begiratu", text: "Aurpegi bat agertzen da. Ukitu erakusten duen emozioa." },
        { title: "Erantzun azkar", text: "Zenbat eta azkarrago erantzun, orduan eta puntu gehiago aurpegi horregatik." },
        { title: "Ikasi akatsetatik", text: "Huts egin duzu? Aurpegia adierazpen osoarekin erakusten da, eta izen zuzena pizten da." },
        { title: "Igo mailaz", text: "Emozio finagoak, erantzun antzekoagoak. Gero, aurpegia une batez bakarrik agertzen da, eta batzuetan begiak baino ez dira ikusten." },
      ],
      sections: [
        {
          id: "seinaleak",
          h2: "Emozioak ezagutu: zeri begiratu behar zaion",
          blocks: [
            {
              t: "table",
              caption: "Zeri begiratu",
              head: ["Emozioa", "Seinaleak"],
              rows: [
                ["**Poza** (benetakoa)", "Masailak igotzen dira, eta irribarre-zimurrak agertzen dira begien inguruan. Konpromisozko irribarrea ezpainetan bakarrik geratu ohi da."],
                ["**Ezustea**", "Bekainak gora arkuan, begiak zabal-zabalik, barailak behera egiten du."],
                ["**Beldurra**", "Begiak ere zabalik, baina bekainak elkartu eta ezpainak alboetara tenkatzen dira."],
                ["**Haserrea**", "Bekainak behera eta elkartuta, ezpainak estutu-estututa."],
                ["**Nazka**", "Sudurra zimurtzen da, goiko ezpaina igotzen da."],
                ["**Mespretxua**", "Alde batean bakarrik: ahoaren izkina bat tenkatu eta igotzen da."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Beldurra ala ezustea?",
              text: "Bietan begiak zabal-zabalik daude. Begiratu bekainei: gora eta arkuan, ezustea; zimurtuta eta elkartuta, beldurra.",
            },
            shot("Asmatu emozioa", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "aurpegiak",
          h2: "Kodeak marraztutako aurpegi adierazpenak: nola egiten diren",
          blocks: [
            {
              t: "p",
              text: "Aplikazioak berak marrazten ditu aurpegiak, adierazpen bakoitza osatzen duten muskulu-mugimenduetatik abiatuta, ikertzaileek erabiltzen duten **Facial Action Coding System (FACS)** sistemari jarraituz. Horrela, jokoak zehatz finka dezake adierazpenaren intentsitatea, eta emozio bera erakutsi adin eta itxura desberdineko aurpegietan.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emozio: sei klasikoak eta mespretxua" },
                { value: "1", label: "aurpegiaren alde batean bakarrik ikusten da" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Eta mikroadierazpenak?",
              text: "Goiko mailetako aurpegi-keinu laburrek mikroadierazpen deritzenen antza dute. Baina aurpegiari arreta jartzeko ariketa da, ez «gezur-detektagailua»: aurpegiko keinuengatik ezin duzu ziur esan norbait gezurretan ari den.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ikas daiteke emozioak ezagutzen?", a: "Praktikarekin, jendeak azkarrago eta zehatzago ezagutzen ditu emozioak honelako zereginetan. Benetako elkarrizketa batean, testuinguruak, ahotsak eta gorputz-hizkuntzak ere garrantzia dute: hartu jokoa arreta-ariketa gisa, ez enpatia-test gisa." },
        { q: "Zein emozio daude jokoan?", a: "Poza, tristura, haserrea, beldurra, ezustea, nazka eta mespretxua, intentsitate desberdinekin." },
        { q: "Adimen emozionalaren testa da?", a: "Ez. Adimen emozionalaren testak portaerari eta harremanei buruzko galdetegiak dira. «Asmatu emozioa» aurpegi adierazpenak ezagutzeko jokoa da." },
        { q: "Doakoa da?", a: "Premium jokoa da, Premium harpidetzaren barruan dagoena. Premium harpidetzan «Enpatia» ere badago: joko azkarragoa, adierazpen atseginei eta desatseginei buruzkoa." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Lerroei jarraitu (Lerroen bidea) ─────────────────────────
  {
    key: "line-tracing",
    slug: "lerroei-jarraitu",
    name: "Lerroen bidea",
    blurb: "Jarraitu lerro bati begiradarekin lerro-korapilo batean, eta aurkitu non amaitzen den.",
    page: {
      title: "Lerroei jarraitu begiradarekin: arreta ariketa",
      description:
        "Lerroei jarraitu begiekin bakarrik, korapilo batean zehar, eta aurkitu non amaitzen diren. Helduentzako kontzentrazio- eta arreta ariketa, doan.",
      h1: "Lerroei jarraitu: begiradarekin bakarrik",
      cluster: "lerroei jarraitu · arreta ariketak · ikusizko jarraipena",
      lead:
        "Zenbakiak ezkerrean, letrak eskuinean eta, erdian, gurutzatzen diren lerroen korapiloa. Lerroei jarraitu behar diezu, baina begiekin bakarrik, eta lerroa amaitzen den letra ukitu. Ez da haurrentzako grafomotrizitate-fitxa, helduentzako arreta-ariketa baizik: dozenaka gurutzaketa eta tenporizadore bat.",
      howToPlay: [
        { title: "Aurkitu hasiera", text: "Korapiloaren azpian zenbaki bat agertzen da. Bilatu haren lerroa ezkerrean." },
        { title: "Jarraitu begiekin", text: "Jarraitu lerroari gurutzaketa guztietan zehar, hatzik gabe." },
        { title: "Ukitu amaiera", text: "Ukitu lerroa amaitzen den letra." },
        { title: "Igo mailaz", text: "Goiko mailetan, lerro gehiago, gurutzaketa gehiago eta begiztak." },
      ],
      sections: [
        {
          id: "jatorria",
          h2: "Lerroei jarraitu: nondik dator ideia",
          blocks: [
            {
              t: "p",
              text: "Jokoa **Groffman Visual Tracing Test** izenekoan oinarritzen da, ikusmenaren eta arretaren ikerketako zeregin batean: lerro bati jarraitzen diozu korapilo batean zehar begiradarekin, hatzaren laguntzarik gabe. Begiek bide bakar batean egon behar dute, beste dozenaka bidek kanpora tiratzen dieten bitartean.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Probatu paperean",
              text: "Arkatz batekin, marraztu bost lerro luze eta bihurri, ahalik eta gehien gurutzatzen direnak; idatzi zenbakiak ezkerrean eta letrak eskuinean, eta eskatu norbaiti begiekin bakarrik esateko non amaitzen den 3. lerroa. Gero, aldatu paperak. Azkar ikusten da angelu zorrotzeko gurutzaketak direla zailenak: horietan daude jokoko akats gehienak ere.",
            },
            {
              t: "p",
              text: "Goiko mailetan, lerroa ia irteera-puntura itzultzen duten begiztak agertzen dira, eta elkarrengandik oso hurbil doazen zati luzeak. Orduan, lerroaren azken norabidea gogoratzeak eta gurutzaketa bakoitzean horri eusteak laguntzen du. Jokoan, lerroek ez dute inoiz bat-batean biratzen arrazoirik gabe.",
            },
            shot("Lerroen bidea", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "aholkuak",
          h2: "Arreta ariketak: nola ez galdu lerroa",
          blocks: [
            {
              t: "ul",
              items: [
                "**Moteldu gurutzaketetan.** Akats gehienak bi lerro angelu zorrotzean elkartzen diren tokian gertatzen dira. Jarraitu aurretik, egiaztatu nora doan zure lerroa.",
                "**Eskurik gabe.** Hatzarekin errazagoa da, eta horrexegatik da joko hau begientzat.",
                "**Bidea galdu duzu? Hasi berriro.** Itzuli hasierara, korapiloaren erdian asmatzen saiatu beharrean.",
              ],
            },
            {
              t: "p",
              text: "Abiadura berez dator. Lehen txandak motelak dira, begiek gurutzaketa bakoitzean norabide zuzena ezagutzen ikasi behar dutelako, baina egun batzuen buruan begirada seguruago irristatzen da. Zintzo alderatzeko, jokatu ordu berean eta gailu berarekin: mugikorraren pantaila txikia tableta baino zailagoa da, gurutzaketak estuago daudelako. Txandaren amaieran, begiratu akats-kopuruari, ez denborari bakarrik: zehaztasunak abiadurak baino gehiago balio du.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Begientzako beste ariketa bat",
              text: "Schulte taula: aurkitu zenbakiak 1etik 25era ordenan, ikusmen periferikoarekin.",
              button: "Probatu online",
            },
          ],
        },
      ],
      faq: [
        { q: "Zer lantzen du arreta-ariketa honek?", a: "Distraitzen duten elementuen artean bide bati jarraitzeak begien jarraipen-mugimenduak eta arreta selektiboa eskatzen ditu. Garuna lantzeko edozein jokotan bezala, aurrerapena jokoan bertan geratzen da batez ere." },
        { q: "Zergatik ez jarraitu hatzarekin?", a: "Hatzarekin askoz errazagoa da: lekua gordetzen dizu begiradak ihes egiten duenean. Kontua da begirada bakarrik arduratzea bideaz." },
        { q: "Haurrentzako labirintoa edo fitxa da?", a: "Ez. Haurrentzako koadernoek beste gauza bat lantzen dute. Joko hau helduentzat da: gurutzatzen diren dozenaka lerro, begiztak eta tenporizadorea." },
        { q: "Doakoa da?", a: "Bai, Brainura aplikazioko doako jokoetako bat da, iragarkirik gabe." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Asmakizun matematikoak (Mathmoji) ─────────────────────────
  {
    key: "mathmoji",
    slug: "asmakizun-matematikoak",
    name: "Mathmoji",
    blurb: "Eragiketak irudiekin: aurkitu ikur bakoitzaren balioa eta ebatzi azken lerroa.",
    page: {
      title: "Asmakizun matematikoak irudiekin eta emojiekin",
      description:
        "Asmakizun matematikoak helduentzat, euskaraz: aurkitu ikur bakoitzak ezkutatzen duen zenbakia eta ebatzi azken eragiketa. Adibideak, soluzioarekin.",
      h1: "Asmakizun matematikoak irudiekin: «Mathmoji» jokoa",
      cluster: "asmakizun matematikoak · emoji asmakizunak · erronka matematikoak",
      lead:
        "Honelakoak dira: eragiketa batzuk, eta ikurrak zenbakien lekuan. Aurkitu irudi bakoitzaren balioa eta ebatzi azken lerroa. Horrelako asmakizun matematikoak sare sozialetan dabiltza; Brainura aplikazioan jokoak «Mathmoji» du izena.",
      howToPlay: [
        { title: "Begiratu", text: "Ikur bakoitzak zenbaki jakin bat esan nahi du." },
        { title: "Ebatzi urratsez urrats", text: "Hasi ezezagun bakarra duen eragiketatik, eta gero ordezkatu." },
        { title: "Erantzun", text: "Ebatzi azken lerroa eta aukeratu erantzun zuzena." },
      ],
      sections: [
        {
          id: "adibidea",
          h2: "Asmakizun matematikoak: ebatzitako adibide bat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Hemen ikur mota bakarra dago; beraz, sagarrak **10** balio du." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + bi banana = 18; beraz, bananak **4** balio du." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Goiko mailetan eragiketak engainagarriagoak dira, baina oinarria bera da: ezezagun bakarra duen lerroa bilatzen duzu, haren balioa idatzi eta aurrera egiten duzu. Azken lerroan moteltzeak ere laguntzen du, hor egiten baititu akatsak jende gehienak: begiradak zeinu bat edo irudi-kopurua saltatzen du, eta eskuak jada aukeratu du espero zuen erantzuna. Bi segundoko egiaztapen batek txanda osoa salbatzen du.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metodoa",
          h2: "Emoji asmakizunak: metodoa lau urratsetan",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bilatu lerrorik errazena", text: "Ikur mota bakarra duen lerroa, edo bi dituena, bat jada ezagutzen baduzu." },
                { title: "Idatzi balioa", text: "Buruan edo paperean: 🍎 = 10. Ez fidatu intuizioaz." },
                { title: "Ordezkatu", text: "Jarri aurkitutako balioa beste lerroetan: orain bakoitzak ezezagun bat gutxiago du." },
                { title: "Irakurri berriro azken lerroa", text: "Erantzuna aukeratu aurretik, egiaztatu zeinuak, ikur-kopurua eta zer galdetzen den zehazki." },
              ],
            },
            {
              t: "p",
              text: "Eskolako ekuazio-sistema baten prozedura bera da, baina frutak eta animaliak x eta y-ren lekuan daude. Urratsez urrats doanak begiz asmatzen duenak baino askoz akats gutxiago egiten du.",
            },
          ],
        },
        {
          id: "tranpak",
          h2: "Nola saihestu tranpak",
          blocks: [
            {
              t: "p",
              text: "Erantzun okerrak ez daude ausaz jarrita: ohiko akatsetatik ateratzen dira. Errazegia den erantzuna berrikustea merezi du:",
            },
            {
              t: "ul",
              items: [
                "**zeinu aldatua**: − irakurtzea + dagoen lekuan;",
                "**ahaztutako errepikapena**: ikur bat behin zenbatzea, bi aldiz beharrean;",
                "**bat gehiago edo bat gutxiago** duen erantzuna;",
                "**bi ikurren balioak trukatuta**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Buru-hausgarri batzuetan galdera alderantzizkoa da: ikur baten balioa edo eragiketa batean falta den zeinua bilatzen duzu. Irakurri lehenik zer galdetzen den, eta gero kalkulatu.",
            },
          ],
        },
        {
          id: "sareak",
          h2: "Erronka matematikoak helduentzat: zergatik partekatzen diren hainbeste",
          blocks: [
            {
              t: "p",
              text: "Emojidun eragiketa batek txantxa dirudi, baina benetako aljebra da: ikur bakoitza aldagai bat da, eta soluzioa eskolako ordezkapen bera. Irudi errazak eta tranpa duen azken lerroa: horregatik partekatzen dira, eta horregatik eztabaidatzen da emaitza.",
            },
            {
              t: "p",
              text: "Zuk bat sortu nahi baduzu, hasi amaieratik: aukeratu bi edo hiru ikurren balioak, eta gero eraiki lerroak, bakoitzak ezezagun berri bakar bat gehitzen duela. Lehen lerroa, errazena; azkenak dena batzen du. Probatu lagunekin: asmatu gabe ebatz badezakete eta, hala ere, behin huts egiten badute, zure erronka orekatuta dago. Aukeratu zenbatzeko errazak diren irudiak, gainjarritako hiru banana bi balira bezala irakur daitezkeelako. Eta egiaztatu beti erantzun bakarra dagoela: bi soluzio zuzenek grazia hondatzen dute eta iruzkinetan eztabaidak pizten dituzte. Azkenik, idatzi erantzuna irudiaren azpian letra txikiz, edo ezkutatu lehen iruzkinean, irakurtzen duenak soluzioa ikusi aurretik proba dezan.",
            },
            {
              t: "p",
              text: "Azkarrago ebazteko, idatzi ertzean aurkitutako balio bakoitza, aljebrako koaderno batean bezala. Irakurri bi aldiz azken lerroa erantzun aurretik: hor ezkutatu ohi da tranpa, adibidez beste ordu bat markatzen duen erlojua, orain pare bat diren zapatak edo erditik moztutako fruta. Gogoratu eragiketen ordena ere: biderketa eta zatiketa batuketa eta kenketa baino lehen doaz. Jende askok huts egiten du ezkerretik eskuinera kalkulatzen duelako, kalkulagailu zahar batean bezala.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kalkuluan ona izan behar dut?", a: "Ez. Eragiketak errazak dira; zailtasuna arretaz irakurtzean eta urratsez urrats arrazoitzean dago." },
        { q: "Haurrentzako asmakizunak dira?", a: "Lehen mailak edonork ebatz ditzake, baina gero helduentzako zeregin engainagarriagoak datoz: tranpak erantzunetan eta alderantzizko galderak." },
        { q: "«Mathmoji» doakoa da?", a: "Premium jokoa da, Premium harpidetzaren barruan dagoena." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sugearen jokoa (Kalkulu-sugea) ─────────────────────────
  {
    key: "math-snake",
    slug: "sugearen-jokoa",
    name: "Kalkulu-sugea",
    blurb: "Eraman sugea erantzun zuzenera: zenbaki oker batek partida amaitzen du.",
    page: {
      title: "Sugearen jokoa matematikarekin: «Kalkulu-sugea»",
      description:
        "Sugearen jokoa, baina matematikarekin: eraman sugea erantzun zuzenera; zenbaki oker batek partida amaitzen du. Arauak eta aholkuak, euskaraz.",
      h1: "Sugearen jokoa matematikarekin: «Kalkulu-sugea»",
      cluster: "sugearen jokoa · matematika jokoak · kalkulu-sugea",
      lead:
        "Sugearen joko klasikoa, aldaketa batekin: taulan eragiketa bat dago, eta sugeak erantzun zuzena jan behar du. Zenbaki oker bati kosk egin dio? Amaitu da.",
      howToPlay: [
        { title: "Kalkulatu", text: "Ebatzi burbuilako eragiketa." },
        { title: "Gidatu", text: "Geziekin, eraman sugea erantzun zuzenerantz." },
        { title: "Akatsik gabe", text: "Zenbaki oker batek berehala amaitzen du partida." },
        { title: "Hazi", text: "Erantzun zuzen bakoitzak eragiketa berri bat eta suge luzeagoa dakartza. Ertzetatik beste aldera pasatzen zara, baina ezin diozu zure isatsari kosk egin." },
      ],
      sections: [
        {
          id: "bi-zeregin",
          h2: "Kalkulu-sugea: bi zeregin aldi berean",
          blocks: [
            {
              t: "p",
              text: "Joko honek kalkulatzera eta bidea planifikatzera behartzen zaitu aldi berean. Ezin zara pentsatzeko gelditu: sugea ez da geldirik egoten; beraz, erantzunak gidatzen ari zaren bitartean etorri behar du. Gero, eragiketak zailagoak dira, eta sugea, azkarragoa eta luzeagoa.",
            },
            {
              t: "p",
              text: "Horregatik, hemen bideak huts egiten du sarriago eragiketak baino: erantzuna bilatzen duzun bitartean, jakin behar duzu non dauden burua eta isatsa, eta zenbaki zuzenerako zein bide dagoen oraindik libre. Buruz kalkulatzea eta planifikatzea arreta beraren atzetik dabiltza. Matematika jokoek normalean erantzuna aukeratzea bakarrik eskatzen dute; hemen jakitea ez da nahikoa: iritsi ere egin behar duzu.",
            },
            {
              t: "p",
              text: "Jokoaren erritmoa pixkanaka igotzen da. Lehen mailetan bada denbora erantzuna lehenik kalkulatzeko eta gero biratzeko, eta taula ia hutsik dago. Aurrerago, sinesgarriak diruditen zenbaki gehiago agertzen dira, adibidez bat gehiago edo gutxiago duen erantzuna edo beste eragiketa baten emaitza; beraz, gutxi gorabeherako kalkuluak ez du laguntzen. Suge luzeak gero eta leku gehiago hartzen du, eta bira bakoitza gelaxka batzuk lehenago planifikatu behar da.",
            },
            {
              t: "compare",
              good: { title: "Konpon daiteke", items: ["Bira txar bat", "Itzulinguru luze bat", "Ertzetik pasatzea"] },
              bad: { title: "Partidaren amaiera", items: ["Zenbaki oker bat jatea", "Isatsari kosk egitea"] },
            },
            shot("Kalkulu-sugea", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "aholkuak",
          h2: "Sugearen jokoa: aholkuak",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Lehenik kalkulatu, gero gidatu", text: "Bira txar bat konpon daiteke; zenbaki oker bat, ez." },
                { title: "Erabili ertzak", text: "Alde batetik atera eta bestetik sartzea askotan bide laburrena da." },
                { title: "Zaindu isatsa", text: "Sugea hazten denean, biratu hurrengo eragiketarako lekua gera dadin." },
              ],
            },
            {
              t: "p",
              text: "Ohitura ona da taula osoa berrikustea eragiketa berri bat agertu bezain laster: non dagoen zenbaki zuzena, non dauden tranpak eta zein den biderik laburrena, zenbaki okerretatik pasatu gabe. Lehen bira sugea abiatu aurretik planifikatzen duena gutxitan geratzen da harrapatuta. Suge bat bilatzean Googleren Snake edo Nokiarena aurkitzen baduzu, gogoratu: hemen sugeak kalkulatu egin behar du.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium jokoa",
              text: "Premium jokoak Premium harpidetzaren barruan daude. Hasteko leku ona «Kalkulu azkarra» da, buruzko kalkuluaren doako entrenamendua.",
            },
          ],
        },
      ],
      faq: [
        { q: "Zein kalkulu daude jokoan?", a: "Buruzko kalkulu azkarra, partidan zehar zailtzen dena." },
        { q: "Zertan desberdintzen da betiko sugetik?", a: "Kontrola bera da, baina benetako «janari» bakarra dago: eragiketaren erantzun zuzena. Beste edozein zenbakik partida amaitzen du; beraz, lehenik kalkulatu eta gero gidatu." },
        { q: "«Kalkulu-sugea» doakoa da?", a: "Premium jokoa da, Premium harpidetzaren barruan dagoena. Doako aukera «Kalkulu azkarra» da." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ispilu idazketa (Ispilu-irakurketa) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "ispilu-idazketa",
    name: "Ispilu-irakurketa",
    blurb: "Irakurri ispilu batean islatutako testua eta erantzun galderari.",
    page: {
      title: "Ispilu idazketa: nola irakurri testua alderantziz",
      description:
        "Ispilu idazketa joko gisa: ispiluan bezala iraulitako testu laburra, eta gero galdera bat. Zergatik kostatzen den, nola azkartu eta Leonardo da Vinci.",
      h1: "Ispilu idazketa: ispiluan bezala irakurtzen duzun testua",
      cluster: "ispilu idazketa · alderantziz irakurri · ispilu-irakurketa",
      lead:
        "Testu labur bat, ispilu batean ikusiko zenukeen bezala iraulita. Irakurri ispilu idazketa hau denbora amaitu aurretik eta erantzun galderari. Jokoak anaia bat du, «Buruz behera irakurri»: han testua goitik behera iraulita dago.",
      howToPlay: [
        { title: "Irakurri", text: "Irakurri arretaz iraulitako testua. Denbora mailaren araberakoa da." },
        { title: "Erantzun", text: "Erantzun irakurritakoari buruzko galdera bati." },
        { title: "Igo mailaz", text: "Goiko mailetan, hitz batzuk lausotu egiten dira, letrak hurbildu eta testua okertu." },
      ],
      sections: [
        {
          id: "zergatik-kosta",
          h2: "Zergatik kostatzen da ispilu idazketa irakurtzea",
          blocks: [
            { t: "p", text: "Irakurle trebeak hitz osoak begirada batean ezagutzen ditu. Testua ispiluan bezala iraulita dagoenean, lasterbide hori desagertu egiten da:" },
            {
              t: "ul",
              items: [
                "**b** eta **d**, edo **p** eta **q** bezalako letrak elkar bihurtzen dira;",
                "hitzen forma ezaguna desagertu egiten da;",
                "begiek eskuinetik ezkerrera mugitu behar dute.",
              ],
            },
            {
              t: "p",
              text: "Horregatik, hasieran motela da, alderantziz irakurtzea bezala: ia letraz letra irakurtzen duzu, eta abiadura hartzen joaten zara iraulitako formak ezagun egiten zaizkizun neurrian. Galdera testuaren ondoren datorrenez, ez da nahikoa deszifratzea: edukia ere gogoratu behar da, arreta letretan dagoen bitartean.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Probatu aplikaziorik gabe",
              text: "Idatzi zure izena paper batean, jarri idatzitako aldea leiho edo ispilu baten kontra eta irakurri ozen ispiluan ikusten dena. Gero, errepikatu esaldi luzeago batekin. Normalean lehen hitza kostatzen da, baina segundo batzuen buruan begiak iraulitako letrak harrapatzen hasten dira: horixe lantzen du joko honek.",
            },
            shot("Ispilu-irakurketa", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Leonardo da Vincirengandik joko honetara",
          blocks: [
            {
              t: "p",
              text: "Idazkera honen maisurik ospetsuena Leonardo da Vinci da: bere koadernoak eskuinetik ezkerrera iraulitako letraz bete zituen.",
            },
            {
              t: "table",
              head: ["Jokoa", "Nola iraultzen den testua", "Sarbidea"],
              rows: [
                ["**Buruz behera irakurri**", "Goitik behera", "Doan"],
                ["**Joko hau**", "Ispiluko isla, ezkerretik eskuinera", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Idazten ikasten ari diren haurretan, letrak iraultzea eta ispiluan bezala idaztea normala da, eta berez desagertu ohi da. Kezkatzen bazaitu, hitz egin espezialista batekin (irakaslea, logopeda edo pediatra): joko honek ez du horri buruz ezer esaten.",
            },
          ],
        },
        {
          id: "aholkuak",
          h2: "Alderantziz irakurri: nola joan azkarrago",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hasi eskuinetik", text: "Aurkitu lerroaren hasiera eta irakurri multzoka, bi edo hiru hitz aldi berean." },
                { title: "Oinarritu esanahian", text: "Gaia argi dagoenean, hitz asko lehen letrarekin asmatzen dituzu." },
                { title: "Ez itzuli atzera", text: "Jarraitu irakurtzen: galdera edukiari buruzkoa da, ez hitz bakoitzari buruzkoa." },
              ],
            },
            {
              t: "cta",
              href: "/artikuluak/irakurketa-azkarra",
              title: "Eta irakurketa arrunta?",
              text: "Zer dioen zientziak irakurketa azkarrari buruz, eta nola irakurri benetan azkarrago edukia galdu gabe.",
              button: "Irakurri artikulua",
            },
          ],
        },
      ],
      faq: [
        { q: "Zer da ispilu idazketa?", a: "Letrak eta lerroak iraulita dituen idazkera: testua ispilu batean bakarrik irakurtzen da normal. Horrela idazten zituen Leonardo da Vincik bere oharrak." },
        { q: "Merezi du ispiluan bezala irakurtzen entrenatzea?", a: "Trebetasun automatiko bat berriro zail bihurtzeko modu dibertigarria da, eta praktikarekin azkarrago irakurtzen duzu. Ez dago frogarik irakurketa edo pentsamendua oro har hobetzen duenik: hartu erronka gisa." },
        { q: "Alderantziz irakurtzearen berdina da?", a: "Ia. Alderantziz irakurtzeak hitzak amaieratik irakurtzea edo buruz behera dagoen testua irakurtzea esan nahi izaten du; hemen testu osoa ispiluan bezala iraulita dago, eta, beraz, letrak berak ere bai." },
        { q: "Euskarazko testuak dira?", a: "Bai, aplikazioko irakurketa-jokoetan euskarazko testuak daude." },
        { q: "Irakurketa-jokoak doakoak dira?", a: "«Buruz behera irakurri» doakoa da; joko hau Premium harpidetzan dago." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon testa ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-testa",
    name: "Bourdon testa",
    blurb: "Bourdonen ezabatze-proba joko gisa: aurkitu eta zenbatu saretako helburu guztiak.",
    page: {
      title: "Bourdon testa: arreta testa, joko bihurtuta",
      description:
        "Bourdon testa arreta lantzeko joko gisa: zenbatu letrak, zenbakiak, dado-puntuak edo konstelazioak. Testaren jatorria eta akatsak nola saihestu.",
      h1: "Bourdon testa: arreta testa klasikoa joko gisa",
      cluster: "bourdon testa · arreta testa · kontzentrazio testa",
      lead:
        "Zeregin klasiko bat joko bihurtuta: Brainura aplikazioan, ikurrez betetako sareta bat da, helburu batekin. Miatu sareta arretaz, zenbatu helburuaren agerpen guztiak eta aukeratu zenbaki zuzena denbora amaitu aurretik.",
      howToPlay: [
        { title: "Begiratu helburuari", text: "Saretaren gainean letra bat, zenbaki bat, dado-aurpegi bat edo konstelazio bat dago." },
        { title: "Bilatu eta zenbatu", text: "Zenbatu helburua saretan agertzen den aldi bakoitza." },
        { title: "Aukeratu zenbakia", text: "Aukeratu guztizko zuzena erantzunen artean." },
        { title: "Erlojua martxan", text: "Erantzun denbora amaitu aurretik. Goiko mailetan, sareta trinkoagoa da, eta ikurrak, antzekoagoak." },
      ],
      sections: [
        {
          id: "moduak",
          h2: "Lau modu",
          blocks: [
            {
              t: "table",
              head: ["Modua", "Zer zenbatzen duzun", "Non dagoen zailtasuna"],
              rows: [
                ["**Letrak**", "Helburuko letra bat", "Antzeko letrak, adibidez b eta d"],
                ["**Zenbakiak**", "Helburuko zenbaki bat", "Antzeko zenbakiak, adibidez 6 eta 9"],
                ["**Dadoak**", "Dadoaren aurpegi bat", "Bost eta sei puntu begirada batean bereiztea"],
                ["**Konstelazioak**", "Izar-eredu bat", "Eredua da, ez ikurra"],
              ],
            },
            {
              t: "p",
              text: "Moduak ez dira aukeratzen: mailaren arabera txandakatzen dira, begia forma bakar batera ohitu ez dadin. Letrek eta zenbakiek xehetasun txikiak bereiztea jartzen dute proban; dadoek eta konstelazioek, eredu oso bat ezagutzeko gaitasuna, elementuak banan-banan zenbatu gabe. Modu bat besteak baino gehiago kostatzen bazaizu, normala da: bakoitzak bere puntu ahulak ditu.",
            },
            shot("Bourdon testa", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "zer-da",
          h2: "Zer da Bourdon testa",
          blocks: [
            {
              t: "p",
              text: "Zeregin hau **Benjamin Bourdon** psikologo frantziarrarengandik dator: XIX. mendearen amaieran, letrak ezabatzeko esperimentu bat deskribatu zuen. Haren aldaera, **ezabatze-testa**, gaur egun ere erabiltzen da psikologian, arreta iraunkorra eta selektiboa zein sendoa den ikusteko: norbaitek materiala zein erregular miatzen duen, helbururik saltatu gabe eta bi aldiz zenbatu gabe.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Jokoa, ez azterketa",
              text: "Psikologo baten eskuetan, neurtzeko tresna da, prozedura eta arau zorrotzekin. Hemen helduentzako entrenamendu-jokoa da: emaitzak ez du ezer diagnostikatzen; arreta-arazoak espezialista batek bakarrik balora ditzake.",
            },
          ],
        },
        {
          id: "familia",
          h2: "Arreta testa eta haren ahaideak: letretatik d2 testera",
          blocks: [
            {
              t: "p",
              text: "Bourdonen ondoren antzeko zeregin asko sortu ziren. Guztiek egitura bera dute: miatzeko material asko, helburu gutxi antzeko ikurren artean, eta martxan dagoen erlojua.",
            },
            {
              t: "table",
              head: ["Zeregina", "Zer bilatzen den"],
              rows: [
                ["**Letrak ezabatzea**", "Letra bat edo bi, inprimatutako letren errenkadetan"],
                ["**d2 testa**", "Bi marratxo dituen d letra, beste marratxo-kopuru bat duten d eta p letren artean"],
                ["**Joko hau**", "Letrak, zenbakiak, dado-aurpegiak edo konstelazioak, ezabatu beharrean zenbatzen dituzunak"],
              ],
              note: "Psikologian, zeregin hauek arau zorrotzekin egiten dira; jokoan, entrenatzeko bakarrik.",
            },
          ],
        },
        {
          id: "akatsik-gabe",
          h2: "Kontzentrazio testa: nola egin akatsik gabe",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Jarraitu ibilbide finko bati", text: "Errenkadaz errenkada, irakurtzean bezala. Saretan jauzika ibiltzea da helburuak saltatzearen eta bi aldiz zenbatzearen arrazoi nagusia." },
                { title: "Zenbatu bidean", text: "Eraman guztizkoa buruan miatzen duzun bitartean; ez saiatu begirada bakarrean ikusten." },
                { title: "Berrikusi antzeko ikurrak", text: "Bigarren begirada azkar bat erantzun oker bat baino merkeagoa da." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Arretaren beste ariketa klasiko bat",
              text: "Stroop testa: aukeratu kolorea, ez hitza, eta neurtu zure Stroop efektua.",
              button: "Probatu online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Zer neurtzen du ezabatze-test batek?", a: "Arreta iraunkorra eta selektiboa: distraitzen duten ikurren artean helburuak denbora luzez eta zehatz aurkitzeko gaitasuna. Joko hau entrenatzeko da, ez neurtzeko." },
        { q: "Psikologoek egiten duten Bourdon testa da?", a: "Ez. Psikologoek bertsio estandarizatuak erabiltzen dituzte, prozedura eta arau zehatzekin. Joko honek ideia bakarrik hartzen du, eta helduen entrenamendurako pentsatuta dago." },
        { q: "Doakoa da?", a: "Premium jokoa da, Premium harpidetzaren barruan dagoena." },
      ],
      updated: U,
    },
  },
];
