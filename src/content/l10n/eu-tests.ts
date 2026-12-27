// Testen orriak euskaraz (eu.brainura.app, 27.12.2026): 4 test, irakurketa-abiaduraren testik gabe (ez dago IReST araurik euskararako).
// Nukleoa — docs/growth/seo/pages/tests/<key>.eu.md, egoera — STATUS_eu.md (aplikazioaren biltegia).
// Bilaketak: Google Keyword Planner (Espainia), iradokizunak eta emaitzak, 27.12.2026 (semantics_eu.md).
// Ingelesezko orriaren datu eta iturri berberak. «zu», euskara batua, «…» komatxoak, % zenbakiaren aurretik.

import type { TestPageContent } from "./index";

const U = "2026-12-27";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const EU_TESTS: TestPageContent[] = [
  // ───────────────────────── Memoria testa ─────────────────────────
  {
    key: "memory-test",
    slug: "memoria-testa",
    name: "Memoria testa",
    blurb: "Errepikatu zifrak ordenan, atzekoz aurrera edo gelaxken segida bat. Neurtu zure memoria-ahalmena.",
    title: "Memoria testa online: epe laburreko memoria",
    description:
      "Doako memoria testa online: gogoratu zifrak ordenan, atzekoz aurrera edo sareta bateko gelaxkak, eta neurtu epe laburreko memoriaren ahalmena.",
    h1: "Memoria testa online",
    lead:
      "Zenbat zifra eduki ditzakezu buruan? Memoria test honek segida bat erakusten dizu, zuk errepikatu egiten duzu, eta hurrengoak elementu bat gehiago du. Aukeratu zifrak ordenan, zifrak atzekoz aurrera (laneko memoriaren proba) edo sareta bateko gelaxkak, hau da, ikusmen-memoria.",
    sections: [
      {
        id: "zer-neurtzen-du",
        h2: "Zer neurtzen du memoria test honek",
        blocks: [
          {
            t: "p",
            text: "Zure **memoria-ahalmena** neurtzen du: ikusi eta berehala akatsik gabe errepikatzen duzun segidarik luzeena. Horrelako zereginak psikologiaren zaharrenetakoak dira: zifrak errepikatzea test kognitibo estandarizatu askoren zatia da, eta saretaren bertsioa Corsi blokeen ideiatik dator.",
          },
          {
            t: "table",
            head: ["Modua", "Zer jartzen du proban", "Helduen ohiko emaitza"],
            rows: [
              ["**Zifrak**", "Epe laburreko memoria: zifrak gorde eta errepikatzea", "6–8 zifra inguru"],
              ["**Zifrak atzekoz aurrera**", "Laneko memoria: gorde eta ordena iraultzea", "4–6 zifra inguru"],
              ["**Gelaxken segida**", "Tokien eta haien ordenaren ikusmen-memoria", "5–7 gelaxka inguru"],
            ],
          },
        ],
      },
      {
        id: "urratsak",
        h2: "Nola funtzionatzen duen testak",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Aukeratu modua", text: "Zifrak, atzekoz aurrera edo sareta, eta sakatu «Hasi»." },
              { title: "Begiratu", text: "Zifrak banan-banan agertzen dira; saretan, gelaxkak ordenan pizten dira." },
              { title: "Errepikatu", text: "Idatzi zifrak (atzekoz aurrerako moduan, hasi azkenetik) edo sakatu gelaxkak ordena berean." },
              { title: "Segida luzeagoa", text: "Erantzun zuzen bakoitzak elementu bat gehitzen du. Huts egin duzu? Bigarren saiakera bat duzu luzera berarekin." },
              { title: "Zure ahalmena", text: "Jarraian bi akats eginez gero, testa amaitzen da. Emaitza akatsik gabe errepikatu duzun segidarik luzeena da." },
            ],
          },
        ],
      },
      {
        id: "emaitza",
        h2: "Zer esan nahi du zure emaitzak",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millerren kalkulu klasikoa, zifrak ordenan" },
              { value: "3–5", label: "unitate aldi berean, geroagoko ikerketen arabera" },
              { value: "5–6", label: "bloke Corsi testean, heldu osasuntsuetan" },
            ],
          },
          {
            t: "p",
            text: "Hamarkadaz hamarkada, George Millerren «zazpi, gehi edo ken bi» izan da erreferentzia, eta egia da heldu gehienek 6–8 zifra errepikatzen dituztela ordenan. Geroagoko ikerketek erakutsi zuten benetako muga **3–5 unitatetik** hurbilago dagoela: zazpira iristen gara zifrak buruan errepikatzen eta multzokatzen ditugulako. «612 345 678» bezalako telefono bat multzoka gogoratzen dugu.",
          },
          {
            t: "p",
            text: "Atzekoz aurrerako emaitza elementu bat, bi edo hiru laburragoa izan ohi da: ordena iraultzeak ahalmenaren zati bat hartzen du. Saretako emaitza zifrena baino pixka bat txikiagoa da.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online, emaitzak laborategian baino gehiago aldatzen dira: distrakzioek, pantailaren tamainak eta idazteak eragina dute. Baliagarriena zure eredu propioa da, adibidez goizean hobeto egiten duzun edo ondo lo egin ondoren.",
          },
        ],
      },
      {
        id: "epe-laburra",
        h2: "Epe laburreko memoria: nola gogoratu segida luzeak",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Multzokatu", text: "Bildu zifrak binaka edo hirunaka agertu ahala. Sei zifra bi zifrako hiru zenbaki bihurtzen dira, telefono-zenbakietan bezala." },
              { title: "Errepikatu buruan", text: "Barruan erritmoz errepikatzeak fresko mantentzen du segida erantzun arte." },
              { title: "Saretan, begiratu formari", text: "Gelaxkaz gelaxka joan beharrean, jarraitu marrazten duten bideari: lerro bat, sigi-saga bat, izkina bat." },
              { title: "Atzekoz aurrera, irauli berehala", text: "Jarri zifra berri bakoitza lehendik dituzunen aurrean: amaieran, alderantzizko segida prest dago." },
            ],
          },
          {
            t: "p",
            text: "Epe laburreko memoriaren eta [laneko memoriaren](/artikuluak/laneko-memoria) arteko aldea beste artikulu batean azaltzen dugu. Hemen nahikoa da hau jakitea: «zifrak ordenan» moduak epe laburreko memoria jartzen du proban, eta «atzekoz aurrera» moduak prozesatzea ere eskatzen du.",
          },
        ],
      },
      {
        id: "entrenatu",
        h2: "Entrena daiteke emaitza?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "zifra: ikasle baten ahalmena, 200 ordu baino gehiago entrenatu ondoren" },
              { value: "≈ 6", label: "letra: haren letren ahalmena ez zen aldatu" },
            ],
          },
          {
            t: "p",
            text: "Ikerketa ospetsu batean, ikasle batek ondo ezagutzen zituen lasterketa-denbora bihurtzen zituen zifra-multzoak. Zifren ahalmena izugarri hazi zitzaion, baina letrena berdin geratu zen. Garun-entrenamenduaren ikerketek gauza bera erakusten dute: aurrerapena benetakoa da, **baina batez ere entrenatzen duzun zereginean**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Bada memoria fotografikoa neurtzeko testik.",
                fact: "Ia ez dago datu sinesgarririk helduen benetako memoria fotografikoari buruz. Memoria bikaina dutenek teknika landuak erabiltzen dituzte ia beti.",
              },
            ],
          },
          {
            t: "p",
            text: "Arreta lantzeko, probatu [Schulte taula](/test-kognitiboak/schulte-taula); interferentziak nola kudeatzen dituzun ikusteko, [Stroop testa](/test-kognitiboak/stroop-testa). Benetan zerk laguntzen dion memoriari jakiteko, irakurri [nola hobetu memoria](/artikuluak/nola-hobetu-memoria). Garuna zeregin gehiagorekin probatu nahi baduzu, Brainura aplikazioak 28 joko labur ditu.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zein da emaitza ona memoria test batean?",
        a: "Heldu gehienek 6–8 zifra errepikatzen dituzte ordenan eta 4–6 atzekoz aurrera. Saretan, 5–7 gelaxka normalean. Emaitza loaren, estresaren eta kontzentrazioaren araberakoa da: egin testa zenbait aldiz eta begiratu zure ohiko mailari, ez saiakera bakar bati.",
      },
      {
        q: "Zer alde dago epe laburreko memoriaren eta laneko memoriaren artean?",
        a: "Epe laburreko memoriak segundo batzuetan gordetzen du informazioa, adibidez esan berri dizuten telefono bat. Laneko memoriak, gainera, informazio hori erabiltzen uzten dizu: irauli, konbinatu, kalkulatu. Zifrak ordenan errepikatzea epe laburreko memoria da; atzekoz aurrera, laneko memoria.",
      },
      {
        q: "Alzheimerraren edo dementziaren testa da?",
        a: "Ez. Jakin-minagatik eta entrenatzeko egindako ariketa laburra da, ez proba medikoa, eta egun bateko emaitza txar batek ia ez du ezer esan nahi. Zure memorian edo hurbileko batenean aldaketek kezkatzen bazaituzte, hitz egin medikuarekin: horretarako tresna balioztatuak ditu.",
      },
      {
        q: "Ba al dago memoria fotografikoaren testik?",
        a: "Funtsean, ez: ia ez dago helduen benetako memoria fotografikoaren frogarik. Irudi oso biziak (memoria eidetikoa) haur gutxi batzuetan deskribatu dira, eta helduetan ia inoiz ez. Memoria bikaina dutenak teknika landuetan oinarritzen dira, ez «buruko kamera» batean.",
      },
      {
        q: "Handitu daiteke memoria-ahalmena?",
        a: "Praktikarekin eta estrategiekin bai, baina batez ere entrenatutako materialerako. Ikerketa ospetsu batean, ikasle bat 7 bat zifratik 80 zifrara iritsi zen 200 ordu baino gehiagoan, zifra-multzoak lasterketa-denbora bihurtuta; letretan, ordea, ohiko 6etan geratu zen.",
      },
      {
        q: "Zergatik gogoratzen dira errazago zifrak sareta baino?",
        a: "Zifrak erraz errepikatzen dira buruan. Sareta bateko puntuak zailagoak dira hitz bihurtzen; beraz, ikusmen- eta espazio-memoriaren mende daude gehiago. Jende asko nabarmen hobea da bietako batean.",
      },
    ],
    sources: [
      {
        text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
        url: "https://doi.org/10.1037/h0043158",
      },
      {
        text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
        url: "https://doi.org/10.1017/S0140525X01003922",
      },
      {
        text: "Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). The Corsi Block-Tapping Task: Standardization and normative data. Applied Neuropsychology, 7(4), 252–258.",
        url: "https://doi.org/10.1207/S15324826AN0704_8",
      },
      {
        text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science, 208(4448), 1181–1182.",
        url: "https://doi.org/10.1126/science.7375930",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Landu memoria egunean minutu batzuez",
      body: "Brainurak zurekin batera hazten diren memoria-jokoak ditu, hala nola «Karta bikoteak» eta «Memoria-matrizea», eta beste 26 joko labur arreta, abiadura eta logika lantzeko. Iragarkirik gabe.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop testa ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-testa",
    name: "Stroop testa",
    blurb: "Aukeratu tintaren kolorea, ez hitza. Neurtu zure Stroop efektua.",
    title: "Stroop testa online: neurtu zure Stroop efektua",
    description:
      "Stroop testa online eta euskaraz: aukeratu tintaren kolorea, ez hitza. Zure Stroop efektua milisegundotan, eta zergatik oztopatzen duen irakurtzeak.",
    h1: "Stroop testa online",
    lead:
      "Koloreen izenak koloretako tintaz idatzita daude. Sakatu **tintaren kolorea**, ez irakurtzen duzuna. Erraza dirudi, hitza eta kolorea bat ez datozen arte. Stroop testaren txanda batek minutu bat inguru irauten du.",
    sections: [
      {
        id: "nola",
        h2: "Nola funtzionatzen duen Stroop testak: hitza eta kolorea",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "hitz, bata bestearen atzetik" },
              { value: "4", label: "kolore: gorria, berdea, urdina, horia" },
              { value: "½", label: "hitzen erdiak bat datoz beren kolorearekin" },
            ],
          },
          {
            t: "p",
            text: "Hitzen erdietan, esanahia eta kolorea bat datoz (**bateragarriak**); beste erdietan, ez (**bateraezinak**). Sakatu tintaren kolorearen botoia, edo G, B, U edo H tekla teklatuan.",
          },
          {
            t: "table",
            caption: "Zure emaitza",
            head: ["Adierazlea", "Zer esan nahi du"],
            rows: [
              ["Bat datoz", "Kolorearekin bat datozen hitzen batez besteko denbora"],
              ["Ez datoz bat", "Gatazkan dauden hitzen batez besteko denbora"],
              ["**Stroop efektua**", "Aldea: interferentziaren prezioa"],
              ["Zehaztasuna", "Erantzun zuzenen ehunekoa; denboran zuzenak bakarrik sartzen dira"],
            ],
          },
        ],
      },
      {
        id: "adibidea",
        h2: "Nola irakurri emaitza: adibide bat",
        blocks: [
          {
            t: "table",
            caption: "Adibidea (asmatutako zenbakiak)",
            head: ["Adierazlea", "Balioa", "Zer esan nahi du"],
            rows: [
              ["Bat datoz", "640 ms", "Azkar: hitzak eta koloreak gauza bera diote"],
              ["Ez datoz bat", "780 ms", "Motelago: hitzak oztopatu egiten du"],
              ["**Stroop efektua**", "140 ms", "780 − 640: interferentziaren prezioa"],
              ["Zehaztasuna", "% 96", "Ia akatsik gabe: denborak alderagarriak dira"],
            ],
            note: "Azaltzeko asmatutako adibidea. Zure balioak gailuaren, orduaren eta nekearen araberakoak dira: alderatu zure saiakerak bakarrik.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testak ez du adimena neurtzen, eta ez du diagnostikorik egiten. Zeregin honetan irakurketa automatikoak zenbateraino oztopatzen zaituen erakusten du, besterik ez.",
          },
        ],
      },
      {
        id: "efektua",
        h2: "Zergatik da hain zaila: Stroop efektua",
        blocks: [
          {
            t: "p",
            text: "Irakurle trebeak automatikoki irakurtzen du: ezin diozu hitz ezagun bati begiratu irakurri gabe. Kolore bat izendatzea, ordea, nahita egiten den urratsa da. Bi bideek erantzun desberdinak ematen dituztenean, irakurritako hitza esan behar duzun kolorearekin lehiatzen da, eta gatazka hori ebazteak denbora eskatzen du. Horixe gertatzen da «GORRIA» hitza urdinez idatzita ikusten duzunean.",
          },
          {
            t: "table",
            head: ["Azalpena", "Ideia"],
            rows: [
              ["**Prozesatzeko abiadura**", "Hitza kolorea baino azkarrago prozesatzen da eta lehenago iristen da"],
              ["**Automatikotasuna**", "Irakurtzeak koloreak izendatzeak baino arreta gutxiago eskatzen du: berez gertatzen da"],
              ["**Gaur egungo ereduak**", "Bi ideiak batzen dituzte: biderik indartsuenak eta landuenak oztopatzen du, arretak geldiarazi arte"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "1935eko jatorrizko esperimentua",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "hitz txartel batean, Stroopen esperimentuan" },
              { value: "≈ % 74", label: "denbora gehiago gatazkarekin, koloretako karratuekin baino" },
              { value: "≈ 400", label: "ikerketa efektuari buruz, 1991ko berrikuspenean" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroopek bi abiadura alderatu zituen: gatazkan zeuden hitzen tintaren kolorea esatekoa eta karratu soilen kolorea esatekoa. Hitzak ozen irakurtzean, aldiz, tintaren koloreak ia ez zuen eraginik. **Asimetria** hori da efektuaren muina: prozesu automatikoak kontrolatua oztopatzen du, baina ez alderantziz.",
          },
        ],
      },
      {
        id: "erabilerak",
        h2: "Zertarako balio duen Stroopen zereginak",
        blocks: [
          {
            t: "p",
            text: "Zeregin honek ohitura indartsu bat geldiarazteko gaitasuna azaleratzen du, eta **inhibizioaren** neurri estandar bihurtu da. Inhibizioa funtzio exekutibo nagusietako bat da, laneko memoriarekin eta malgutasun kognitiboarekin batera. Haren aldaerak honako hauek ikertzeko erabiltzen dira:",
          },
          { t: "ul", items: ["arreta", "zahartzea", "nekea", "elebitasuna"] },
          {
            t: "callout",
            kind: "warning",
            text: "Adituek bertsio estandarizatuak erabiltzen dituzte, ebaluazio zabalago baten barruan eta arau propioekin. Online test batek ez du ezer ebaluatzen, baina modu zehatza da zure arretak nola funtzionatzen duen ikusteko.",
          },
        ],
      },
      {
        id: "aldaerak",
        h2: "Zereginaren aldaerak",
        blocks: [
          {
            t: "table",
            head: ["Aldaera", "Zeregina"],
            rows: [
              ["**Emozionala**", "Esan karga emozionala duten hitzen kolorea; atzerapenak erakusten du zerk harrapatzen duen arreta"],
              ["**Zenbakizkoa**", "Aukeratu tamainaz handiagoa den zenbakia, baliorik handiena letra txikiagoz inprimatuta dagoenean"],
              ["**Espaziala**", "Erantzun gezi baten norabideari edo okerreko aldean dagoen «EZKERRA» hitzari"],
              ["**Alderantzizkoa**", "Irakurri hitza eta egin kolorearen jaramonik ez: askoz errazagoa, jatorrizkoaren asimetria bera"],
            ],
          },
        ],
      },
      {
        id: "hobetu",
        h2: "Nola hobetu Stroop testaren emaitza",
        blocks: [
          {
            t: "p",
            text: "Praktikarekin, hitz bateragarrien eta bateraezinen arteko aldea txikitu egin ohi da. Jende askori bi trikimailu hauek laguntzen diote:",
          },
          {
            t: "ul",
            items: [
              "**Lausotu pixka bat begirada**, hitz baten ordez kolore-orban bat ikusteko.",
              "**Esan kolorea buruan**, hitza pentsamenduan «sartu» baino lehen.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Abiadurak eta zehaztasunak norabide desberdinetara tiratzen dute; beraz, zaindu biak. Akats asko dituen Stroop efektu txikia ez da emaitzarik onena.",
          },
          {
            t: "p",
            text: "Bilaketa bisuala lantzeko, probatu [Schulte taula](/test-kognitiboak/schulte-taula); abiadura hutserako, neurtu [erreakzio denbora](/test-kognitiboak/erreakzio-denbora). Brainura aplikazioan, «Stroop testa» 28 joko laburretako bat da, zuri egokitzen zaizkizun mailekin; arretaren beste test klasiko bat «Bourdon testa» da.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zer da Stroop efektua?",
        a: "Hitz baten esanahiak eta idatzita dagoen koloreak elkarren kontra egiten dutenean agertzen den atzerapena. Tinta urdinez idatzitako «GORRIA» hitzaren kolorea esatea gehiago kostatzen da, eta akats gehiago eragiten du, hitza eta kolorea bat datozenean baino.",
      },
      {
        q: "Zer da Stroop testa?",
        a: "Koloreen izenen tintaren kolorea ahalik eta azkarren esateko edo sakatzeko zeregina, hitzen esanahiari jaramonik egin gabe. Batez ere erantzun automatikoa (irakurtzea) geldiarazi eta eskatutakoa (kolorea esatea) emateko gaitasuna neurtzen du, hau da, inhibizioa, funtzio exekutiboetako bat.",
      },
      {
        q: "Zein da emaitza ona?",
        a: "Ia denok motelago erantzuten diegu gatazkan dauden hitzei; beraz, alde positiboa normala da. Alde txikiak eta zehaztasun handiak interferentzia ondo kudeatzen duzula esan nahi dute. Emaitza pixka bat aldatzen da saiakera batetik bestera: alderatu hainbat saiakera gailu berean.",
      },
      {
        q: "Nork aurkitu zuen Stroop efektua?",
        a: "John Ridley Stroop psikologo estatubatuarrak 1935ean argitaratu zuen bere esperimentu klasikoa, doktorego-tesian. Ordurako jakina zen koloreak izendatzea hitzak irakurtzea baino motelagoa dela, baina Stroopek erakutsi zuen gatazkan dauden hitzek zenbateraino moteltzen duten koloreak izendatzea.",
      },
      {
        q: "Egin dezaket testa koloreak bereiztea kostatzen bazait?",
        a: "Proba dezakezu, baina lau koloreetako bat bereiztea kostatzen bazaizu, emaitzak zure kolore-ikusmena neurtuko du, eta ez Stroop efektua. Badaezpada, koloreen izenak botoietan idatzita daude.",
      },
      {
        q: "Proba medikoa edo diagnostikoa da?",
        a: "Ez. Adituek zeregin honen bertsio estandarizatuak erabiltzen dituzte, ebaluazio zabalago baten barruan. Online bertsio hau jakin-minagatik eta entrenatzeko da, eta emaitzak ez du ezer esaten zure osasunari buruz.",
      },
    ],
    sources: [
      {
        text: "Stroop, J. R. (1935). Studies of interference in serial verbal reactions. Journal of Experimental Psychology, 18(6), 643–662.",
        url: "https://doi.org/10.1037/h0054651",
      },
      {
        text: "MacLeod, C. M. (1991). Half a century of research on the Stroop effect: An integrative review. Psychological Bulletin, 109(2), 163–203.",
        url: "https://doi.org/10.1037/0033-2909.109.2.163",
      },
      {
        text: "Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.",
        url: "https://doi.org/10.1146/annurev-psych-113011-143750",
      },
    ],
    download: {
      title: "Egin Stroop testa egunero",
      body: "Brainura aplikazioko «Stroop testa» jokoa zurekin batera zailtzen da pixkanaka, eta beste 27 joko labur dituzu zain memoria, arreta eta logika lantzeko. Iragarkirik gabe.",
    },
    updated: U,
  },

  // ───────────────────────── Erreakzio denbora ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "erreakzio-denbora",
    name: "Erreakzio denboraren testa",
    blurb: "Sakatu eremua berde jartzen denean. Bost saiakera, batez bestekoa milisegundotan.",
    title: "Erreakzio denbora: egin testa online, emaitza milisegundotan",
    description:
      "Neurtu zure erreakzio denbora online eta doan: egin klik eremua berde jartzen denean. Zer den normala, zerk duen eragina eta nola lortu emaitza zintzoa.",
    h1: "Erreakzio denbora: testa online",
    lead:
      "Itxaron eremua berde jarri arte eta egin klik ahalik eta azkarren (edo sakatu pantaila edo zuriune-barra). Bost saiakeraren ondoren zure erreakzio denbora izango duzu: batez bestekoa, milisegundotan. Doan eta izena eman gabe.",
    sections: [
      {
        id: "nola",
        h2: "Nola neurtzen den erreakzio denbora test honetan",
        blocks: [
          { t: "p", text: "**Erreakzio sinplearen** testa da: seinale bat, erantzun bat." },
          {
            t: "steps",
            items: [
              { title: "Hasi", text: "Egin klik eremuan: gorri jartzen da." },
              { title: "Itxaron", text: "1,5–4,5 segundo: ezin da unea asmatu." },
              { title: "Klik berdeari", text: "Erlojua eremua berde jartzean abiatzen da, eta klikarekin, ukituarekin edo teklarekin gelditzen da." },
              { title: "Bost aldiz", text: "Denbora bakoitza, saiakerarik azkarrena eta motelena eta batez bestekoa ikusten dituzu." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Emaitza zintzoa izateko, begiratu **batez bestekoari**, ez klik bakar bati: zorteko klik batek ez du ezer esan nahi, baina bost saiakera jarraituk zoria orekatzen dute. Batez besteko onena nabigatzaile honetan gordetzen da.",
          },
        ],
      },
      {
        id: "araua",
        h2: "Pertsona baten batez besteko erreakzio denbora: zer da normala",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "argiari, laborategian" },
              { value: "≈ 160 ms", label: "soinuari, laborategian" },
              { value: "250–350 ms", label: "ohikoa nabigatzaileko testetan" },
            ],
          },
          {
            t: "p",
            text: "Duela 150 urte baino gehiagotik neurtzen da. Laborategiko ikerketen berrikuspenek 190 ms inguru ematen dituzte argiari eta 160 ms soinuari, unibertsitateko ikasleetan, ia atzerapenik gehitzen ez duten ekipoekin neurtuta.",
          },
          {
            t: "p",
            text: "Online neurketek beti ematen dute balio handiagoa. 60 Hz-eko pantaila batek 16,7 ms-an behin baino ez du irudi berria marrazten, nabigatzaileak une bat behar du berdea erakusteko, eta saguak, teklatuak eta, batez ere, ukipen-pantailek beren atzerapena gehitzen dute. Pertsona beraren emaitzak 30–60 ms alda daitezke bi gailutan.",
          },
          {
            t: "table",
            head: ["Batez bestekoa test honetan", "Zer esan nahi izaten du"],
            rows: [
              ["200 ms baino gutxiago", "Oso azkarra, edo oso ekipo azkarra (kabledun sagua, maiztasun handiko monitorea)"],
              ["200–250 ms", "Erreakzio azkarra"],
              ["250–350 ms", "Ohiko tartea nabigatzaileko testetan"],
              ["350 ms baino gehiago", "Ohi baino motelagoa: askotan mugikorra, nekea edo distrakzioak"],
            ],
            note: "Orientazioa da, ez araua. Testak ez du medikuaren bisita ordezten: emaitzak ez du ezer esaten zure osasunari buruz.",
          },
        ],
      },
      {
        id: "argia-soinua",
        h2: "Argia ala soinua: zeri erantzuten diogu azkarrago",
        blocks: [
          {
            t: "p",
            text: "Soinuari argiari baino azkarrago erantzuten diogu: laborategian, 160 ms inguru 190 ms-ren aldean. Horregatik, soinu-seinalea duten testek beti ematen dituzte emaitza hobeak ikusizkoek baino, eta ezin dira test desberdinen emaitzak zuzenean alderatu.",
          },
          {
            t: "p",
            text: "Hemen seinalea ikusizkoa da: eremuak kolorea aldatzen du. Beraz, pantailak, begiradaren distantziak eta gelako argiak ere eragina dute. Mugikorraren pantailan jotzen duen eguzkiak edo monitorearen atzeko leiho batek hamarnaka milisegundo gehi ditzakete, begiak gehiago behar duelako kolore-aldaketa nabaritzeko. Astez aste emaitzak alderatu nahi badituzu, eseri leku berean, antzeko argiarekin eta gailu berarekin.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Ez da medikuaren erreflexu-azterketa",
            text: "«Erreflexu testa» bilatzean, agian belauneko erreflexuaren azterketa aurkituko duzu, mailutxoarekin egiten dena. Beste gauza bat da: erreflexua bizkarrezur-muinaren erantzun automatikoa da; hemen, berriz, espero duzun seinale bati ematen diozun erantzun kontzientea neurtzen da.",
          },
        ],
      },
      {
        id: "faktoreak",
        h2: "Zerk du eragina",
        blocks: [
          {
            t: "table",
            head: ["Faktorea", "Eragina"],
            rows: [
              ["**Loa**", "Lo faltak nabarmen moteltzen ditu erantzunak, irregular bihurtzen ditu eta arreta-hutsuneak eragiten ditu."],
              ["**Adina**", "Erresuma Batuko milaka helduren azterketa batek erakusten du erreakzio sinplea pixkanaka moteltzen dela adinarekin, eta pertsonen arteko aldeak handitzen direla."],
              ["**Arreta**", "Noraezean dabilen buruak, dardaraka ari den mugikorrak edo saio luzeak milisegundoak jaten dituzte."],
              ["**Beroketa**", "Saio bateko lehen saiakera izan ohi da motelena."],
              ["**Gailua**", "Pantailaren freskatze-maiztasuna, sarreraren atzerapena eta nabigatzailearen karga."],
            ],
          },
        ],
      },
      {
        id: "sinplea-aukerazkoa",
        h2: "Erreakzio sinplea eta aukerazkoa",
        blocks: [
          {
            t: "table",
            head: ["Zeregina", "Zer egin behar du garunak", "Adibidea"],
            rows: [
              ["**Erreakzio sinplea**", "Seinalea antzeman eta erantzun bat eman", "Test hau"],
              ["**Aukerazko erreakzioa**", "Hainbat erantzunen artean aukeratu: erabakitzeko denbora aukera-kopuruarekin hazten da (Hicken legea, 1952)", "Kolore bakoitzak bere tekla du"],
              ["**Interferentziarekin**", "Gainera, erantzun automatiko okerra geldiarazi", "[Stroop testa](/test-kognitiboak/stroop-testa)"],
            ],
          },
        ],
      },
      {
        id: "gidaria",
        h2: "Gidariaren erreakzio denbora eta emaitza zintzoak",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Prestatu", text: "Hatza saguaren botoian, ukipen-panelean edo zuriune-barran." },
              { title: "Arindu ordenagailua", text: "Itxi fitxa astunak eta desgaitu eramangarriaren energia-aurrezpena." },
              { title: "Berotu", text: "Hartu lehen saioa probatzat eta kontatu hurrengo bi edo hirurak bakarrik." },
              { title: "Alderatu zintzo", text: "Gailu berean lortutako zure aurreko emaitzekin bakarrik." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Eta gidari batena?",
            text: "Gelditzeko distantzia kalkulatzeko, segundo bat inguru hartu ohi da. Ez dator test honetako 250 ms-en aurka: bolantean, lehenik ustekabeko arriskuaz ohartu behar da, ezagutu, balaztatzea erabaki eta oina pedalera eraman. Hemen seinale ezagun bakar baten zain zaude, hatza prest duzula.",
          },
        ],
      },
      {
        id: "entrenatu",
        h2: "Entrena daiteke erreakzioa?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Joko batean erreflexuak lantzen dituenak dena azkarrago egingo du.",
                fact: "Entrenatzen duzun zereginean egiten zara azkarragoa. Askoz froga gutxiago dago eguneroko trebetasun guztiz desberdinetara pasatzen dela esateko.",
              },
            ],
          },
          {
            t: "p",
            text: "Horrelako test batek gaur nola zauden erakusten du, ez zer balio duzun. Erantzun azkarren oinarri sendoa loa, ariketa fisiko erregularra eta distrakzio gutxiago dira. Horrelako erronkak gustatzen bazaizkizu, Brainurak «Erreflexua» jokoa du, eta beste 27 joko labur memoria, arreta, abiadura eta logika lantzeko; zailtasuna zuri egokitzen zaizu.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zein da erreakzio denbora ona?",
        a: "Honelako nabigatzaileko test batean, 250 ms arteko batez bestekoa azkartzat jotzen da, baina jende askoren emaitzak 250 eta 350 ms artean daude. Gailuak bere atzerapena gehitzen du; beraz, zenbakia baliagarriagoa da zure emaitzak pantaila eta sagu berarekin alderatzen dituzunean.",
      },
      {
        q: "Zein da pertsona baten batez besteko erreakzio denbora?",
        a: "Ekipo bereziekin egindako laborategiko ikerketetan, heldu gazte baten ikusizko erreakzio sinplea 190–250 ms ingurukoa da; soinuari, normalean, argiari baino pixka bat azkarrago erantzuten diogu. Nabigatzaileko testetan balioak handiagoak dira, pantailaren eta sarreraren atzerapenagatik.",
      },
      {
        q: "Zergatik erantzuten dut motelago mugikorrean?",
        a: "Ukipen-pantailak eta mugikorraren pantailak atzerapena gehitzen dute kolore-aldaketaren eta ukitua erregistratzearen artean. Baliorik txikienak ordenagailu batean neurtuko dituzu, kabledun saguarekin eta maiztasun handiko monitorearekin.",
      },
      {
        q: "Moteldu egiten da erreakzioa adinarekin?",
        a: "Batez beste, bai. Ikerketa handiek erakusten dute erreakzio sinplea pixkanaka moteltzen dela helduaroan, nabarmenago zahartzaroan, baina pertsonen arteko aldeak handiak dira.",
      },
      {
        q: "Zein da gidari baten erreakzio denbora?",
        a: "Gelditzeko distantzia kalkulatzeko, segundo bat inguru hartu ohi da, bolantean arriskuaz ohartu, ezagutu eta oina pedalera eraman behar delako. Test honek espero den seinale bati emandako erreakzio sinplea bakarrik neurtzen du, ez gidatzeko modua.",
      },
      {
        q: "Zer gertatzen da goizegi klik egiten badut?",
        a: "Saiakerak ez du balio eta txanda errepikatu egiten da. Berdearen zain egoteko denbora ausazkoa da (1,5–4,5 segundo); beraz, ez du merezi asmatzen saiatzea.",
      },
      {
        q: "Zergatik da irteera faltsua atletismoan 0,1 segundo baino gutxiagoko erreakzioa?",
        a: "Atletismoko arauen arabera, irteerako tiroari 0,100 s baino azkarrago erantzutea irteera faltsua da: soinuari emandako benetako erantzuna ezin da hain azkarra izan, eta, beraz, atleta tiroa baino lehen abiatu dela ulertzen da.",
      },
    ],
    sources: [
      { text: "Kosinski, R. J. (2013). A Literature Review on Reaction Time. Clemson University." },
      {
        text: "Der, G., & Deary, I. J. (2006). Age and sex differences in reaction time in adulthood: results from the United Kingdom Health and Lifestyle Survey. Psychology and Aging, 21(1), 62–73.",
        url: "https://doi.org/10.1037/0882-7974.21.1.62",
      },
      {
        text: "Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology, 4(1), 11–26.",
        url: "https://doi.org/10.1080/17470215208416600",
      },
      {
        text: "Lim, J., & Dinges, D. F. (2008). Sleep deprivation and vigilant attention. Annals of the New York Academy of Sciences, 1129, 305–322.",
        url: "https://doi.org/10.1196/annals.1417.002",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Landu erreflexuak egunero",
      body: "Brainura aplikazioan «Erreflexua» jokoa duzu zain, eta beste 27 joko labur memoria, arreta eta logika lantzeko. Bost minutu egunean, iragarkirik gabe.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte taula ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-taula",
    name: "Schulte taula",
    blurb: "Aurkitu zenbakiak 1etik 25era ordenan. Arreta eta bilaketa bisuala lantzeko ariketa klasikoa.",
    title: "Schulte taula online: arreta ariketa, doan",
    description:
      "Schulte taula online: aurkitu zenbakiak ordenan 3×3 eta 7×7 arteko saretetan eta neurtu zure denbora. Asteko plana eta ikusmen periferikorako aholkuak.",
    h1: "Schulte taula online",
    lead:
      "Aurkitu zenbakiak 1etik 25era ordenan, ahalik eta azkarren: aukeratu sareta, sakatu «Hasi» eta ukitu zenbakiak banan-banan. Akatsak zenbatu egiten dira, baina ez dute erlojua gelditzen. Schulte taula arreta lantzeko ariketa klasikoa da.",
    sections: [
      {
        id: "zer-da",
        h2: "Zer da Schulte taula",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "sareta klasikoa, zenbakiak 1etik 25era" },
              { value: "3×3 – 7×7", label: "orri honetako tamainak" },
              { value: "≈ 5 min", label: "nahikoa dira egunean" },
            ],
          },
          {
            t: "p",
            text: "Zenbakiak ausaz jarrita dituen karratu bat da: zenbakiak txikienetik handienera aurkitu behar dira. Walter Schulte psikiatra alemaniarraren izena darama, eta hasieran arreta behatzeko balio zuen: norbait zein azkar kontzentratzen den, erritmoari eusten dion eta nekea noiz iristen den.",
          },
          {
            t: "p",
            text: "Gaur egun, batez ere entrenatzeko erabiltzen da: irakurketa azkarreko ikastaroetan esaten da begia begirada bakarrean gehiago hartzera ohitzen duela, eta jende askok arretaren beroketa labur gisa egiten du, lanean edo ikasten hasi aurretik.",
          },
        ],
      },
      {
        id: "urratsez-urrats",
        h2: "Urratsez urrats",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Aukeratu sareta", text: "Hasteko, nahikoa da 3×3 edo 4×4; klasikoa 5×5 da." },
              { title: "Sakatu «Hasi»", text: "Zenbakiak agertzen dira eta erlojua abiatzen da." },
              { title: "Ukitu ordenan", text: "Lehenik 1, gero 2, 3 eta horrela amaieraraino. Aurkitutako zenbakiak lausotu egiten dira." },
              { title: "Begiratu emaitza", text: "Azken zenbakian erlojua gelditzen da, eta denbora eta akatsak ikusten dituzu." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Begirada erdian",
            text: "Alde bikoitiko saretetan (4×4, 6×6), puntu gorri txiki batek markatzen du erdigunea; alde bakoitikoetan, erdiko gelaxka da. Eduki begirada hor eta bilatu hurrengo zenbakia ikusmen periferikoarekin, gelaxkaz gelaxka begiratu gabe.",
          },
        ],
      },
      {
        id: "asteko-plana",
        h2: "Nola entrenatu: asteko plan sinplea",
        blocks: [
          {
            t: "table",
            head: ["Egunak", "Zer egin", "Zertarako"],
            rows: [
              ["1–2", "4×4ko bi edo hiru sareta, lasai", "Erritmoa hartzeko: erdigunea, begirada, ordena"],
              ["3–4", "5×5eko hiru sareta", "Tamaina klasikoa, lehen marka"],
              ["5", "5×5eko bat eta 6×6ko bat", "Aurrerapena kasualitatea ez dela egiaztatzeko"],
              ["6–7", "5×5eko hiru eta bost sareta artean, edozein ordutan", "Goiza eta arratsaldea alderatzeko"],
            ],
            note: "Adibide bat da, ez araua: iraunkortasunak sareta-kopuruak baino gehiago balio du.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Ohiko akatsak",
            text: "Denboraren atzetik ibiltzea zehaztasunaren kaltetan, zenbaki bakoitzari zuzenean begiratzea ikusmen periferikoa erabili beharrean, eta jokatzen jarraitzea nekeak emaitza hondatzen duenean.",
          },
        ],
      },
      {
        id: "ikusmen-periferikoa",
        h2: "Ikusmen periferikoa: denbora hobeak lortzeko aholkuak",
        blocks: [
          {
            t: "ul",
            items: [
              "**Lasaitu begirada.** Gelaxkaz gelaxka jauzi egitea motela da; erdiko begirada leun batek ertzetako zenbakiak hartzen laguntzen du.",
              "**Begiratu lehenik sareta osoari.** 1a bilatu aurretik, pasatu begiak gelaxka guztietatik: kokapen batzuk berez geratzen dira memorian.",
              "**Eutsi erritmo bati.** Presak akatsak dakartza, eta lehendik aurkitutako zenbakiak bilatzen jartzen zaitu. Lehenik zehaztasuna; abiadura etorriko da.",
              "**Erraza denean, hartu sareta handiagoa.** 5×5 berez ateratzen bazaizu, probatu 6×6 eta 7×7.",
              "**Gelditu denbora hobetzen ari den bitartean.** Hiru eta bost sareta artean nahikoa da; denbora luzatzen hasten denean, uzteko seinalea da.",
            ],
          },
          {
            t: "p",
            text: "[Irakurketa azkarrerako](/artikuluak/irakurketa-azkarra) entrenatzen bazara, irakurri zientziak zer dioen ere: ikusmen periferikoak entrenamenduak mugitzen ez dituen mugak ditu.",
          },
        ],
      },
      {
        id: "gorri-beltza",
        h2: "Gorboven taula gorri-beltza eta beste aldaera batzuk",
        blocks: [
          {
            t: "table",
            head: ["Aldaera", "Nola funtzionatzen duen", "Zer gehitzen du"],
            rows: [
              ["**Letrak**", "Alfabetoa zenbakien ordez", "Bilaketa-ordena berria"],
              ["**Atzekoz aurrera**", "25etik 1era", "Aurrerantz zenbatzeko ohitura hausten du"],
              ["**Taula gorri-beltza** (Gorbov-Schulte)", "Bi koloretako zenbakiak: beltzak gorantz, gorriak beherantz, txandaka", "Arreta bi zereginen artean aldatzea"],
            ],
          },
          {
            t: "p",
            text: "Gorboven taula gorri-beltza arrunta baino askoz zailagotzat jotzen da: bi kontaketa eramaten dituzu buruan aldi berean, eta hori arreta malguaren ariketa da berez. Aldaera honek bertsio klasikoa erraza egiten zaizunean bakarrik du zentzua.",
          },
        ],
      },
      {
        id: "onurak",
        h2: "Zer ematen du Schulte taulak, eta zer ez",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Ematen du",
              items: ["Saretako zenbakiak gero eta azkarrago aurkitzea", "Arretaren beroketa labur eta zintzoa", "Loak eta nekeak arretan duten eragina ikusteko aukera"],
            },
            bad: {
              title: "Ez du ematen (gaur egungo datuen arabera)",
              items: ["Askoz azkarrago irakurtzea, ulermen berarekin", "Arreta handiagoa eguneroko bizitzan, saretatik kanpo"],
            },
          },
          {
            t: "p",
            text: "Irakurketari buruzko ikerketen berrikuspenek erakusten dute begi-ariketa hauek ez dutela irakasten askoz azkarrago irakurtzen, ulermena galdu gabe. Garun-entrenamenduaren berrikuspenek diote aurrerapena batez ere entrenatutako zereginean geratzen dela. Beraz, hartu sareta arreta ariketa gisa, ez irakurketa azkarrerako lasterbide gisa.",
          },
          {
            t: "cta",
            href: "/test-kognitiboak/stroop-testa",
            title: "Beste arreta ariketa bat",
            text: "Stroop testa: aukeratu tintaren kolorea, ez hitza, eta ikusi irakurketa automatikoak nola oztopatzen duen.",
            button: "Testera",
          },
          {
            t: "p",
            text: "Abiadura hutsa [erreakzio denboraren testarekin](/test-kognitiboak/erreakzio-denbora) neurtuko duzu.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zer da Schulte taula?",
        a: "Sareta karratu bat (klasikoa 5×5ekoa da), 1etik 25erako zenbakiak ausazko ordenan dituena. Zenbakiak txikienetik handienera aurkitu eta adierazi behar dira, ahalik eta azkarren. Arreta, bilaketa bisuala eta ikusmen periferikoa lantzeko erabiltzen da.",
      },
      {
        q: "Zer lantzen du sareta honek?",
        a: "Batez ere bilaketa bisuala eta arreta iraunkorra: bilatzen duzun zenbakia antzekoen artean azkar aurkitzen ikasten duzu. Askotan esaten da ikus-eremua zabaltzen duela, baina ez dago froga sinesgarririk. Zintzoagoa da esatea zeregin hau bera entrenatzen duzula.",
      },
      {
        q: "Zein da denbora ona 5×5 saretan?",
        a: "Online bertsiorako ez dago arau komunik: denbora gailuaren, saretaren tamainaren eta sakatzeko moduaren araberakoa da. Lehen saioetan emaitza azkar hobetu ohi da; beraz, begiratu zure markari, ez besteenari.",
      },
      {
        q: "Zenbat entrenatu behar da egunean?",
        a: "Nahikoa dira sareta batzuk, 5 minutu inguru egunean. Entrenamendu labur eta erregularrak saio luze batek baino hobeto funtzionatzen du, eta nekea iristen denean, denborak hobetzeari uzten dio.",
      },
      {
        q: "Laguntzen al du saretak azkarrago irakurtzen?",
        a: "Irakurketa azkarreko ikastaroek begirada bakarrean gehiago hartzeko erabiltzen dute. Irakurketaren ikertzaileak eszeptikoak dira: saretak berez ez du irakurketa bizkortzen ulermen berarekin. Arreta-ariketa bat da, ez irakurketa azkarrerako lasterbidea.",
      },
      {
        q: "Begiak mugitu behar dira ala begirada erdian eduki?",
        a: "Aholku klasikoa begirada erdiko puntutik hurbil edukitzea da, eta zenbakiak ikusmen periferikoarekin bilatzea. Hasi libre bilatzen, baina abiadura hartzen duzunean, saiatu begirada erdian finkatzen.",
      },
      {
        q: "Zer da taula gorri-beltza?",
        a: "Aldaera zailagoa (Gorbov-Schulte taula), bi koloretako zenbakiekin. Txandaka, zenbaki beltzak gorantz eta gorriak beherantz adierazten dituzu; beraz, etengabe aldatzen zara bi zereginen artean.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte taula poltsikoan, egunero",
      body: "Brainura aplikazioko «Schulte taulak» jokoa zurekin batera hazten da mailaz maila, eta beste 27 joko labur ditu alboan memoria, arreta eta logika lantzeko. Iragarkirik gabe.",
    },
    updated: U,
  },
];
