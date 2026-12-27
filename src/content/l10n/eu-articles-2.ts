// Artikuluak euskaraz, bigarren zatia (27.12.2026): laneko memoria, Dunning-Kruger efektua, pomodoro teknika.
// Nukleoa — docs/growth/seo/pages/learn/<key>.eu.md. Ingelesezko datu eta iturri berberak. «zu».

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};

export const EU_ARTICLES_2: Article[] = [
  // ───────────────────────── Laneko memoria ─────────────────────────
  {
    key: "working-memory",
    slug: "laneko-memoria",
    name: "Laneko memoria",
    blurb: "Zer den laneko memoria, nola azaltzen duen Baddeleyren ereduak eta zenbat informazio sartzen den.",
    title: "Laneko memoria: zer den, nola dabilen, entrena daitekeen",
    description:
      "Laneko memoria (lan-memoria) pentsamenduaren koadernoa da: gauza gutxi, une batez gorde eta erabiltzeko. Baddeleyren eredua, ahalmena eta mugak.",
    h1: "Laneko memoria: zer den eta nola funtzionatzen duen",
    cluster: "laneko memoria · lan-memoria · epe laburreko memoria · Baddeleyren eredua",
    lead:
      "Laneko memoria buruko mahai txiki bat da: informazioa segundo batzuetan gordetzen duzu bertan, harekin zerbait egin arte: buruz kalkulatu, nabigatzailearen argibideei jarraitu, elkarrizketa baten haria ez galdu. Leku gutxi dago, baina pentsatzen duzun ia guztia hortik pasatzen da.",
    takeaways: [
      "**Sistema honek** informazio gutxi gordetzen du segundo batzuetan, eta erabiltzen uzten dizu. Epe laburreko memoriak gorde bakarrik egiten du; honek gorde eta prozesatu.",
      "Azalpenik ezagunena **Baddeleyren eta Hitchen eredua** da: «zuzendari zentral» batek arreta kontrolatzen du, bi biltegi bereizik soinuak eta hitzak, eta irudiak eta tokiak gordetzen dituzte, eta buffer episodiko batek dena lotzen du.",
      "Ahalmena txikia da: zenbaki klasikoa **7 ± 2** elementu da; ikerketa berriagoek zentzudun **4 unitate inguru** aipatzen dituzte.",
      "Horrelako zereginak entrenatzeak zeregin horiek hobetzen ditu. Adimena edo ikasketa-emaitzak hobetzen dituela erakusten duen frogarik ia ez dago.",
      "Probatu nahi duzu? [Memoria testaren](/test-kognitiboak/memoria-testa) «atzekoz aurrera» modua da horretarako zeregin klasikoa.",
    ],
    sections: [
      {
        id: "zer-da",
        h2: "Zer da laneko memoria? Modu errazean azalduta",
        blocks: [
          {
            t: "p",
            text: "Pentsatzeko erabiltzen duzun memoriaren zatia da; **lan-memoria** edo **lan-oroimena** ere esaten zaio. Esaldi hau amaieraraino irakurri eta oraindik badakizu nola hasten zen: memoria lanean ari da. Telefono-zenbaki bat entzun eta markatu arte buruan gordetzen duzu: hori ere bera da.",
          },
          {
            t: "p",
            text: "Gaur egungo zentzuan, **Alan Baddeley eta Graham Hitch** psikologo britainiarrek sartu zuten kontzeptua 1974an. Haien ideia: garunak ez ditu gauzak aldi baterako gordetzen bakarrik; informazioa «piztuta» mantentzen du, arrazoitu, ulertu eta ikasi ahal izateko. Horregatik alderatzen da askotan **koaderno** batekin edo **lan-mahai** batekin.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Ez da RAM memoria",
            text: "Ordenagailuaren RAM memoriarekin alderatu ohi da, baina metafora gisa bakarrik balio du: giza memoria ez da gigabyte finko batzuk dituen lekua, eta ezin da «gehiago erosi».",
          },
          { t: "h3", text: "Eguneroko bizitzako adibideak" },
          {
            t: "ul",
            items: [
              "**Buruzko kalkulua:** 17 bider lau egiteko, 40 gogoan gorde eta 28 gehitzen diozu.",
              "**Errezeta bat:** «bi arrautza, irabiatu, gero irina» gogoratzea, eskuak lanpetuta dituzula.",
              "**Bide bat:** «bigarren kalea ezkerrera, farmazian eskuinera», eta ez ahaztea farmaziara iritsi aurretik.",
              "**Elkarrizketa bat:** bestearen galdera gogoratzea, esaldia amaitu arte.",
              "**Irakurketa:** esaldi luze eta korapilatsu bati jarraitzea, eta amaiera hasierarekin lotzea.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Adibide guztiek badute zerbait komuna: informazioa **segundo edo minutu** batzuetan behar da, eta gero joaten utz daiteke. Astebete barru beharko duzuna epe luzeko memoriara pasatu behar da.",
          },
        ],
      },
      {
        id: "baddeleyren-eredua",
        h2: "Nola eginda dagoen: Baddeleyren eredua",
        blocks: [
          {
            t: "p",
            text: "1974ko ereduak kontrol-zati batean eta bi biltegitan banatzen zuen sistema. 2000. urtean, Baddeleyk laugarren osagai bat gehitu zuen: buffer episodikoa. Gaur egun ere psikologiako eskuliburuetako eredurik ezagunena da, eta hortik dator ahalmena hain mugatua izatearen ohiko azalpena.",
          },
          {
            t: "table",
            caption: "Baddeleyren ereduaren lau osagaiak",
            head: ["Osagaia", "Zer egiten duen", "Adibidea"],
            rows: [
              ["Zuzendari zentrala", "Arreta kontrolatzen du, zereginez aldatzen da, biltegietan zer sartzen den erabakitzen du. Berak ia ez du ezer gordetzen.", "Irratiari jaramonik ez egitea erabakitzea, itzulkinak kalkulatzen dituzun bitartean"],
              ["Begizta fonologikoa", "Soinuak eta hitzak segundo batzuetan gordetzen ditu, eta buruan errepikatuz freskatzen ditu (barruko ahotsa).", "Telefono-zenbaki bat ahapeka errepikatzea"],
              ["Ikusmen- eta espazio-agenda", "Irudiak, formak eta tokiak gordetzen ditu: ikusizko eta espazioko memoria.", "Autoa non aparkatu duzun irudikatzea edo forma bat buruan iraultzea"],
              ["Buffer episodikoa (2000tik)", "Soinuak, irudiak eta esanahia pasarte bakar batean lotzen ditu, eta zubi-lana egiten du epe luzeko memoriarekin.", "Eszena labur bat gogoratzea: nor, non eta zer esan zen"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Baddeleyren ereduaren eskema: goian zuzendari zentrala; azpian begizta fonologikoa, buffer episodikoa eta ikusmen- eta espazio-agenda; behean epe luzeko memoria",
            caption: "Baddeleyren osagai anitzeko eredua (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с баскскими подписями: «Zuzendari zentrala» сверху; «Begizta fonologikoa», «Buffer episodikoa», «Ikusmen- eta espazio-agenda» в ряд; полоса «Epe luzeko memoria» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Zergatik banaketa hau? Zatiek modu desberdinean oztopatzen dutelako elkar. Hitz bat ozen errepikatzen duenak askoz okerrago gogoratzen du hitz-zerrenda bat, baina ia berdin eredu bat. Mugitzen den puntu bati begiekin jarraitzeak, aldiz, espazio-memoriari kalte handiagoa egiten dio hitzenari baino. Ondorioa: material **berbalak** eta **ikusizko eta espaziokoak** biltegi propioak dituzte, gainean «kudeatzaile» komun batekin.",
          },
        ],
      },
      {
        id: "epe-laburra",
        h2: "Epe laburreko memoria eta laneko memoria: aldea",
        blocks: [
          {
            t: "p",
            text: "Memoria mota hauek askotan nahasten dira. Gainjarri egiten dira, baina ez dira gauza bera. Epe laburreko memoriak **eusteko** balio du, lanekoak **eusteko eta prozesatzeko**, eta epe luzekoak **gordetzeko**.",
          },
          {
            t: "table",
            head: ["", "Epe laburreko memoria", "Laneko memoria", "Epe luzeko memoria"],
            rows: [
              ["Zer egiten duen", "Une batez eutsi", "Eutsi eta prozesatu", "Geroko gorde"],
              ["Zenbat denbora", "Segundoak", "Segundoak, informazioari eusten diozun bitartean", "Minutuetatik bizitza osora"],
              ["Zenbat sartzen den", "Elementu gutxi", "Elementu gutxi (4 unitate inguru)", "Ez zaio muga praktikorik aurkitu"],
              ["Ohiko zeregina", "7 zifra esan diren bezala errepikatzea", "7 zifra atzekoz aurrera errepikatzea", "Atzo zer gosaldu zenuen gogoratzea"],
            ],
            note: "Ikertzaile askoren ustez, epe laburreko memoria ez da aparteko sistema bat, sistema beraren «biltegi-zatia» baizik.",
          },
          {
            t: "cta",
            href: "/test-kognitiboak/memoria-testa",
            title: "Ordenan ala atzekoz aurrera: probatu bi moduak",
            text: "Memoria testak zifrak, zifrak atzekoz aurrera («koadernoa», hain zuzen) eta sareta (espazioa) ditu. Bi minutu, izena eman gabe.",
            button: "Memoria testera",
          },
        ],
      },
      {
        id: "ahalmena",
        h2: "Ahalmena: zenbat sartzen den mahaian",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementu: George Millerren kalkulu klasikoa (1956)" },
              { value: "≈ 4", label: "unitate: Nelson Cowanen kalkulua (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956an, George Miller ohartu zen jendeak **zazpi** elementu inguru gordetzen dituela, gehi edo ken bi: zifrak, letrak edo hitzak. «Zazpi zenbaki magikoa» psikologiako ideiarik aipatuenetako bat bihurtu zen.",
          },
          {
            t: "p",
            text: "Gero ikusi zen zazpi gehiegi dela. Elementuak ezin badira buruan errepikatu, ezta osotasun handiago batean multzokatu ere, muga **hiru eta bost unitate** artean dago; Nelson Cowanek horrela laburbildu zuen: lau bat. Unitate bat ezaguna den edozer da: E-I-T-B-E-H-U zazpi letra dira, baina bi unitate bakarrik EITB eta EHU gisa irakurtzen badituzu.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Zergatik laguntzen duen multzokatzeak",
            text: "Ez da kasualitatea telefono- eta txartel-zenbakiak multzoka inprimatzea. Segida luze bat zati ezagunetan banatzea da mahai txiki berean gehiago sartzeko modurik errazena.",
          },
          {
            t: "p",
            text: "Zenbat irauten du informazioak? Errepikatu gabe, **segundo batzuk**: arreta aldatu bezain laster, edukia galdu egiten da edo berriak kanporatzen du. Errepikatzen duzun bitartean, eutsi egiten zaio.",
          },
        ],
      },
      {
        id: "entrenatu",
        h2: "Entrena daiteke laneko memoria? Eta nola?",
        blocks: [
          {
            t: "p",
            text: "Hemen artikulu herrikoiek eta ikerketek bide desberdinak hartzen dituzte. Horrelako zereginak entrenatzen dituenak ziur hobetzen du **zeregin horretan**. Onura beste gauza batzuetara pasatzen den, galdera irekia da.",
          },
          {
            t: "compare",
            good: {
              title: "Zer berresten duten datuek",
              items: [
                "Entrenamenduak entrenatutako zereginaren eta oso antzekoen emaitza hobetzen du (hurbileko transferentzia).",
                "Teknikek berehala laguntzen dute: multzokatu, buruan errepikatu, idatzi.",
                "Karga murrizteak laguntzen du: arretaren atzetik dabiltzan zeregin gutxiago, garrantzitsuarentzat leku gehiago.",
              ],
            },
            bad: {
              title: "Zer ez den berresten",
              items: [
                "Entrenamendu honek adimena handitzen duela.",
                "Irakurketa, matematika edo notak nabarmen hobetzen dituela (urrutiko transferentzia).",
                "Efektuak luze irauten duela entrenamendua amaitu ondoren.",
              ],
            },
          },
          {
            t: "p",
            text: "Monica Melby-Lervåg eta haren lankideen bi metaanalisik entrenamenduari buruzko dozenaka ikerketa laburbildu zituzten. Epe laburreko aurrerapenak aurkitu zituzten antzeko zereginetan, baina onura sinesgarririk ez adimenean, ezta «urrutiko transferentziako» beste trebetasunetan ere. Bat dator eztabaida zabalago honekin: [nola hobetu memoria eta laguntzen duten jokoek](/artikuluak/nola-hobetu-memoria).",
          },
          { t: "h3", text: "Nola bizi «mahai» txiki batekin" },
          {
            t: "steps",
            items: [
              { title: "Idatzi", text: "Zerrendek, oharrek eta zirriborroek informazioa burutik ateratzen dute eta pentsatzeko lekua uzten dute." },
              { title: "Multzokatu", text: "Bildu zenbakiak, urratsak eta ideiak zentzudun unitate gutxi batzuetan, ez zatitxo askotan." },
              { title: "Gauza bat aldi bakoitzean", text: "Aldaketa bakoitzaren ondoren, zuzendari zentralak «berriro kargatu» behar du zeregina. Lan kontzentratuko blokeek laguntzen dute, adibidez [pomodoro teknikak](/artikuluak/pomodoro-teknika)." },
              { title: "Errepikatu buruan", text: "Barruan errepikatzeak begizta fonologikoa «fresko» mantentzen du behar diren segundoetan." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Adinarekin pixkanaka aldatzen da, eta nekeak eta estresak aldi baterako ahultzen dute. Memoria-zailtasunek eguneroko bizitza oztopatzen badute, hitz egin medikuarekin: jokoek eta testek ez dute ordezten.",
          },
        ],
      },
      {
        id: "ariketak",
        h2: "Ariketak: probatu zure «mahaiaren» muga",
        blocks: [
          {
            t: "p",
            text: "Ariketek ez dute garuna berreraikitzen, baina mahaia zein txikia den nabarmentzen dute, eta arreta lantzen dute. Bakoitzak minutu batzuk irauten du.",
          },
          {
            t: "ul",
            items: [
              "**Zifrak atzekoz aurrera:** begiratu zifra-segida bati eta idatzi alderantzizko ordenan. [Memoria testean](/test-kognitiboak/memoria-testa), aukeratu «atzekoz aurrera» modua.",
              "**Tokiak saretan:** gogoratu zein gelaxka piztu diren eta zein ordenatan. Hori egiten du test beraren sareta-moduak, eta Brainura aplikazioko «Memoria-matrizea» jokoa ideia beran oinarritzen da.",
              "**Objektu ikusezina:** «Eulia» jokoan mugimendu bati buruan jarraitzen diozu, ikusten ez baduzu ere.",
              "**Arau bati eustea interferentziaren aurka:** [Stroop testean](/test-kognitiboak/stroop-testa) kolorea esan behar duzu, hitzak irakurria izan nahi duen bitartean.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zer da laneko memoria, hitz errazetan?",
        a: "Buruko koaderno bat: oraintxe erabiltzeko gordetzen dituzun gauza gutxi batzuk, hala nola batzen ari zaren zenbakia edo jarraitzen ari zaren bidea.",
      },
      {
        q: "Epe laburreko memoriaren gauza bera da?",
        a: "Ez guztiz. Epe laburreko memoriak une batez gordetzen du informazioa; honek gorde eta harekin lan egiten uzten dizu. Ikertzaile askoren ustez, lehena bigarrenaren zati bat da.",
      },
      {
        q: "Zein da ahalmen normala?",
        a: "Heldu gehienengan zentzudun lau unitate inguru sartzen dira, buruan errepikatu edo multzokatu ezin badira. «Zazpi, gehi edo ken bi» zaharra gehiegi da. Atzekoz aurrera, heldu gehienek 4–6 zifra errepikatzen dituzte.",
      },
      {
        q: "Zer lotura du adimenarekin?",
        a: "Lotuta daude: ahalmen handiagoa dutenek, batez beste, puntuazio handiagoa ere lortzen dute adimen-testetan. Baina metaanalisien arabera, horrelako zereginak entrenatzeak ez du adimena handitzen.",
      },
      {
        q: "Entrena daiteke?",
        a: "Zeregin jakinetan, bai: emaitza praktikarekin hobetzen da. Adimena edo ikasketa-emaitzak hobetzen dituenik, metaanalisiek ia ez dute aurkitzen. Egunerokoan, gehiago laguntzen dute idazteak, multzokatzeak eta gauza bat aldi bakoitzean egiteak.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/test-kognitiboak/memoria-testa", title: "Memoria testa", body: "Zifrak, zifrak atzekoz aurrera eta sareta: neurtu zure memoria-ahalmena." },
      { href: "/artikuluak/nola-hobetu-memoria", title: "Nola hobetu memoria", body: "Zer erakusten duten benetan garun-entrenamenduaren ikerketek." },
      { href: "/artikuluak/pomodoro-teknika", title: "Pomodoro teknika", body: "Tenporizadorea eta lan kontzentratuko blokeak: zeregin-aldaketa gutxiago." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Dunning-Kruger efektua ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-efektua",
    name: "Dunning-Kruger efektua",
    blurb: "Zergatik sentitzen diren hasiberriak sarri seguruegi, eta zergatik uste duten ikertzaile batzuek efektua trikimailu estatistikoa dela.",
    title: "Dunning-Kruger efektua: zer den, grafikoa eta kritikak",
    description:
      "Dunning-Kruger efektua erraz azalduta: 1999ko ikerketa, benetako grafikoa «ergelkeriaren gailurraren» aldean, kritikak eta zuk egiteko minitest bat.",
    h1: "Dunning-Kruger efektua: zer den eta benetan existitzen den",
    cluster: "Dunning-Kruger efektua · dunning kruger grafikoa · autoebaluazioa",
    lead:
      "Dunning-Kruger efektuak behaketa hau deskribatzen du: zeregin batean emaitzarik okerrenak dituztenek sarri gehiegi baloratzen dute beren emaitza, eta onenek, berriz, pixka bat gutxiegi. David Dunningek eta Justin Krugerrek 1999ko ikerketa batean deskribatu zuten; oso ezaguna da, eta oso eztabaidatua ere bai.",
    takeaways: [
      "Erraz esanda: **zerbaiti buruz zenbat eta gutxiago jakin, orduan eta zailagoa da zein gutxi dakizun ikustea**, lana egiteko erabiltzen duzun trebetasun berarekin ebaluatzen baituzu.",
      "1999ko ikerketan, laurden ahulena batez beste **12. pertzentilaren** inguruan zegoen, baina **62.aren** inguruan jarri zuen bere burua.",
      "«**Ergelkeriaren gailurra**» eta «etsipenaren harana» dituen kurba ospetsua **ez dator ikerketa hartatik**. Benetako grafikoa errazagoa da.",
      "Ikertzaile batzuen ustez, fenomenoa **batez ere artefaktu estatistikoa** da; beste batzuek benetako efektu bat aurkitzen dute, baina txikiagoa. Batean bat datoz: puztu egin ohi da.",
      "Probatu [beheko minitesta](#autoebaluazioa): lehenik iragarri emaitza, eta gero alderatu.",
    ],
    sections: [
      {
        id: "zer-da",
        h2: "Zer da Dunning-Kruger efektua? Erraz azalduta",
        blocks: [
          {
            t: "p",
            text: "Erraz esanda, **autoebaluazioaren alborapena** da, nork bere burua gehiegi baloratzeko modu jakin bat. Trebetasun nahikorik ez duenak sarri batez bestekoaren gainetik jartzen du bere emaitza. Egileek «zama bikoitz» gisa deskribatu zuten: zeregin bat ondo egiteko behar den ezagutza gaizki egiten ari zarela ohartzeko behar den bera da.",
          },
          {
            t: "p",
            text: "Ez da adimenari buruzkoa oro har, ezta «argiak direla uste duten ergelei» buruzkoa ere. Denok gara hasiberriak arlo askotan. Fenomenoak deskribatzen du edozein nola erratu daitekeen bere buruaz, esperientzia gutxi duen horretan. Beherago, zer egin daitekeen ere bai.",
          },
          {
            t: "quote",
            text: "Ezjakintasunak ezagutzak baino sarriago sortzen du konfiantza.",
            cite: "Charles Darwin, «The Descent of Man» (1871): esaldi honek irekitzen du Krugerren eta Dunningen artikulua",
          },
          { t: "h3", text: "Bizitzako adibideak" },
          {
            t: "ul",
            items: [
              "**Gidari berri bat** nahiko seguru sentitzen da aste batzuen buruan: oraindik ez da kontrakoa erakutsiko dion egoeratan egon.",
              "**Xakean jokatzen ikasi berri duenak** lagunei irabazten die eta klubean ere irabaztea espero du; han ohartzen da oraindik ikusten ez duen asko dagoela.",
              "**Lan berri bateko lehen hilabetean**, norberaren txostenak bikaina dirudi; esperientziadun lankide batek berriak oraindik ikusi ezin dituen hutsuneak ikusten ditu.",
              "**Beste aldea:** adituari zeregina denentzat erraza iruditzen zaio, eta, beraz, batez bestekoaren pixka bat gainetik bakarrik jartzen du bere burua.",
            ],
          },
        ],
      },
      {
        id: "ikerketa",
        h2: "Nondik dator: 1999ko ikerketa",
        blocks: [
          {
            t: "p",
            text: "1999an, Cornell Unibertsitateko Justin Krugerrek eta David Dunningek «Unskilled and Unaware of It» («Trebetasunik gabe, eta horretaz ohartu gabe») artikulua argitaratu zuten. Lau ikerketatan, ikasleek **umorearen, logikaren eta ingelesaren gramatikaren** probak egin zituzten, eta gero beren emaitza baloratu zuten besteekin alderatuta.",
          },
          {
            t: "p",
            text: "Dunningen arabera, 1995eko albiste batetik sortu zen ideia: bankuetako lapur batek limoi-zukua eman zuen aurpegian, kamerek ikusiko ez zutelakoan. Istorioa bitxia da, baina ikerketa ikasle arruntei eta proba arruntei buruzkoa da.",
          },
          {
            t: "bars",
            title: "Laurden ahulena Krugerren eta Dunningen ikerketan (1999)",
            unit: "pertzentila",
            items: [
              { label: "Haien benetako emaitza", value: 12 },
              { label: "Non jarri zuten beren burua", value: 62, highlight: true },
            ],
            note: "Ikerketako batez bestekoak, artikuluaren laburpenean ageri diren bezala. Onenek, aldiz, pixka bat beherago baloratu zuten beren postua.",
          },
          {
            t: "p",
            text: "Esperimentuetako batean, logikako entrenamendu labur batek emaitza eta autoebaluazioaren zehaztasuna hobetu zituen parte-hartzaile ahulenengan. Hori da egileen argudio nagusia, gehiegizko balorazioa trebetasun-faltatik datorrela esateko, eta ez hobea izan nahitik.",
          },
        ],
      },
      {
        id: "grafikoa",
        h2: "Grafikoa: benetakoa eta «ergelkeriaren gailurra»",
        blocks: [
          {
            t: "p",
            text: "«Dunning kruger» grafikoa bilatzen baduzu, kurba deigarri bat aurkituko duzu: konfiantza «ergelkeriaren gailurreraino» igotzen da, «etsipenaren haranera» erortzen da, eta pixkanaka gaitasunerantz igotzen da. Ikaskuntzaren irudi polita da, baina **ikerketak beste gauza bat aurkitu zuen**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Ikerketak erakutsi zuen konfiantza lehenik igo eta gero hondoratu egiten dela.",
                fact: "Pertsona bakoitza behin neurtu zuten. Grafikoak bi lerro ditu lau trebetasun-talderen gainean: benetako emaitza asko igotzen da, eta autoebaluazioa ia laua da. Lerroak gurutzatu egiten dira; ez dago gailurrik, ezta haranik ere.",
              },
              {
                myth: "Hasiberriek adituak baino hobeak direla uste dute.",
                fact: "Ahulenek batez bestekoaren gainetik jarri zuten beren burua, baina, hala ere, trebeenen azpitik.",
              },
              {
                myth: "Fenomenoak frogatzen du beren buruaz seguru daudenak ezgaiak direla.",
                fact: "Taldeen joera bat deskribatzen du, ez pertsonei buruzko arau bat. Seguru dagoen jende asko benetan trebea da, eta hasiberri asko apalak dira.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Bi lerro lau kuartilen gainean: benetako pertzentila asko igotzen da, 12tik 86ra gutxi gorabehera; autoebaluazioa ia laua da, 60tik 75era",
            caption: "Jatorrizko grafikoaren forma: benetako emaitza eta autoebaluazioa, trebetasun-laurdenen arabera.",
            brief: "Тот же график, что в EN, с баскскими подписями: ось X — «Laurden ahulena», «2.a», «3.a», «Laurden trebeena»; линии «Benetako emaitza» и «Autoebaluazioa». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existitzen-da",
        h2: "Benetan existitzen da Dunning-Kruger efektua?",
        blocks: [
          {
            t: "p",
            text: "Galderarik garrantzitsuena da, eta erantzun zintzoa hau da: **neurri batean bai, eta esan ohi dena baino txikiagoa da**.",
          },
          { t: "h3", text: "«Batez ere estatistika» argudioa" },
          {
            t: "p",
            text: "2016an eta 2017an, Edward Nuhferrek eta haren lankideek **ausazko zenbakiak** erabili zituzten benetako autoebaluazioen ordez. 1999an bezala aurkeztuta, zaratak bakarrik oso antzeko irudia ematen zuen: talde ahulek «gehiegi baloratzen dute beren burua», eta trebeek «gutxiegi». Nahikoa dira ohiko bi fenomeno: batez bestekorako erregresioa (muturreko emaitzak zoriaren ondorio dira neurri batean) eta ia denok gure burua batez bestekoaren pixka bat gainetik jartzeko dugun ohitura.",
          },
          {
            t: "p",
            text: "2020an, Gilles Gignacek eta Marcin Zajenkowskik tranpa hori saihesten duen metodo batekin probatu zuten hipotesia, adimen-testen datuekin. Haien ondorioa: efektua artefaktua da **neurri handi batean**, eta benetako zatia, kasurik onenean, txikia.",
          },
          { t: "h3", text: "«Bada zerbait benetakoa» argudioa" },
          {
            t: "p",
            text: "2021ean, Rachel Jansenek, Anna Raffertyk eta Tom Griffithsek gramatika- eta logika-proben datu berriak bildu zituzten, eta zarata eta «batez bestekoa baino hobea naiz» ohitura kontuan hartzen dituen eredu bat eraiki zuten. Bi arrazoi horiek ez dira nahikoa: ahulenek, gainera, beren errendimenduari buruzko **seinaleei jaramon gutxiago egiten diete**. Beraz, ez da zarata hutsa, baina ezta dibulgazio-testuetako fenomeno erraldoia ere.",
          },
          {
            t: "compare",
            good: {
              title: "Zer berresten den",
              items: [
                "Oro har, jendeak zehaztasun gutxiz baloratzen du bere emaitza.",
                "Ahulenen autoebaluazioa altuegia da, batez beste.",
                "Atzeraelikadurak eta ikasteak zehatzago egiten dute autoebaluazioa.",
              ],
            },
            bad: {
              title: "Zer ez",
              items: [
                "«Ergelkeriaren gailurra» duen kurba ikusgarria.",
                "Gutxien dakitenak direla seguruenak.",
                "Pertsona jakinei etiketak jartzea.",
              ],
            },
          },
        ],
      },
      {
        id: "autoebaluazioa",
        h2: "Baloratu zure gaitasunak: minitesta",
        blocks: [
          {
            t: "p",
            text: "Talde-fenomeno bat ezin da pertsona bakar batean errepikatu, baina ideia nabari daiteke: «ondo egin dut» sentsazioa ez dator beti bat emaitzarekin. Egin iragarpena lehen galdera baino lehen.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "lana",
        h2: "Autoebaluazioa lanean: nola saihestu tranpa",
        blocks: [
          {
            t: "p",
            text: "Nola ez nahastu segurtasuna eta gaitasuna? Elkarrizketetan eta lanean gustatzen zaigu fenomeno hau besteengan bilatzea, baina baliagarriagoa da geure baitan bilatzea. Hautagai edo lankide baten autoebaluazioa hobe da zeregin praktikoekin alderatzea, transmititzen duen segurtasunarekin baino: konfiantzak eta gaitasunak dirudiena baino lotura gutxiago dute.",
          },
          {
            t: "steps",
            items: [
              { title: "Alderatu kanpoko zerbaitekin", text: "Zenbakiak, epeak, bigarren iritzi bat. Segurtasun-sentsazioa informazioa da, ez froga." },
              { title: "Eskatu atzeraelikadura zehatza", text: "«Zer aldatuko zenuke?» galderak «Ondo dago, ezta?» galderak baino gehiago ematen du." },
              { title: "Lehenik oinarria, gero balorazioa", text: "1999an, logikako entrenamendu labur batek ere zehatzago egin zuen parte-hartzaileen autoebaluazioa." },
              { title: "Gogoratu kontrako tranpa ere", text: "Trebeak direnek sarri gutxiegi baloratzen dute beren burua. Emaitza onak izan arren arrakasta merezi ez duzula sentitzea iruzurtiaren sindromea da: beste fenomeno bat." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hau pentsamenduaren puntu itsuetako bat besterik ez da. Beste bat [Stroop testean](/test-kognitiboak/stroop-testa) proba dezakezu: trikimailua jakiteak ez du eragozten hitzak zu moteltzea.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zer esan nahi du Dunning-Kruger efektuak, hitz errazetan?",
        a: "Zerbaiti buruz oraindik gutxi dakienak sarri gehiegi baloratzen du bere burua, neurri batean, akatsak antzemateko haiek saihesteko behar den trebetasun bera behar delako.",
      },
      {
        q: "Zein adibide dago eguneroko bizitzan?",
        a: "Aste batzuen buruan aditua dela uste duen gidari berria; klubean irabaziko duela sinetsita dagoen xake-hasiberria; oraindik ikusten ez dituen hutsunez betetako txosten batez harro dagoen lankide berria. Taldeen joera da, ez diagnostikoa, ezta etiketak jartzeko aitzakia ere.",
      },
      {
        q: "Benetan existitzen da?",
        a: "Neurri batean. Simulazioek erakusten dute irudi klasikoaren zati handi bat zarata estatistikotik eta geure burua batez bestekoaren gainetik jartzeko ohituratik datorrela. Ikerketa batzuek, hala ere, benetako efektu txikiago bat aurkitzen dute talde ahulenean.",
      },
      {
        q: "Existitzen da «ergelkeriaren gailurra»?",
        a: "Ez. Irudi herrikoia da, ez 1999ko ikerketaren emaitza: pertsona bakoitza behin neurtu zuten, eta grafikoak ez du gailurrik, ezta haranik ere.",
      },
      {
        q: "Gaixotasuna da Dunning-Kruger sindromea?",
        a: "Ez. «Sindrome» hitza dibulgazio-testuetan agertzen da, baina ez da diagnostikoa, ezta nahasmendua ere: taldeetan ikusitako autoebaluazio-joera da.",
      },
      {
        q: "Zer egin daiteke?",
        a: "Alderatu «ondo egin dut» sentsazioa emaitza objektiboekin, eskatu atzeraelikadura zehatza eta menderatu lehenik oinarria, zure lana baloratu aurretik.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/test-kognitiboak/stroop-testa", title: "Stroop testa", body: "Nola irabazten dion irakurketa automatikoak asmoari." },
      { href: "/artikuluak/nola-hobetu-memoria", title: "Nola hobetu memoria", body: "Beste uste zabaldu bat, datuekin alderatuta." },
      { href: "/artikuluak/laneko-memoria", title: "Laneko memoria", body: "Pentsamendu guztiak igarotzen diren koaderno txikia." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Pomodoro teknika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-teknika",
    name: "Pomodoro teknika",
    blurb: "Doako pomodoro tenporizadorea online, eta nola funtzionatzen duen teknikak: urratsak, ikastea, atsedenei buruzko ikerketak.",
    title: "Pomodoro teknika: pomodoro tenporizadorea online",
    description:
      "Doako pomodoro tenporizadorea, izena eman gabe: 25 minutu lan, 5 atseden, eta atseden luzea 4 txandatik behin. Nola funtzionatzen duen pomodoro teknikak.",
    h1: "Pomodoro teknika eta pomodoro tenporizadorea",
    cluster: "pomodoro teknika · pomodoro tenporizadorea · denboraren kudeaketa",
    lead:
      "Sakatu «Hasi» eta eman 25 minutu gauza bakar bati. Tenporizadoreak jotzen duenean, hartu 5 minutuko atsedena. Lau txandaren ondoren, atsedena luzeagoa da. Hori da pomodoro teknika osoa; beheko tenporizadoreak zure ordez zenbatzen du, doan eta izena eman gabe.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metodo honek** lana **25 minutuko bloketan** («tomateetan») banatzen du, **bost minutuko atsedenekin**, eta lau bloketik behin **15–30 minutuko atsedena** dator.",
      "**Francesco Cirillok** asmatu zuen laurogeiko hamarkadaren amaieran: ikaslea zela, tomate itxurako sukaldeko tenporizadore batekin neurtzen zuen ikasteko denbora.",
      "Batez ere honela funtzionatzen du: errazagoa da hastea, arreta babestuago dago distrakzioetatik, eta atsedena nekea baino lehen dator.",
      "Teknikari berari buruzko ikerketa zuzen gutxi dago, baina atsedenei buruzko ikerketek ideia babesten dute: atseden labur eta planifikatuek arretari eusten eta gutxiago nekatzen laguntzen dute.",
      "25 minutuak abiapuntua dira, ez araua. Iraupena tenporizadorearen ezarpenetan aldatzen duzu.",
    ],
    sections: [
      {
        id: "zer-da",
        h2: "Zer da pomodoro teknika",
        blocks: [
          {
            t: "p",
            text: "**Denbora kudeatzeko metodo** bat da, tenporizadore batekin neurtutako lan kontzentratuko bloke laburretan oinarritua. «Egun osoa txostenerako» lauso baten ordez, promesa bakarra egiten duzu: 25 minutu, eta zeregin hau bakarrik.",
          },
          {
            t: "steps",
            items: [
              { title: "Aukeratu zeregin bat", text: "Erabaki zertarako den tomate hau. Gauza bakarra, berehala hasteko bezain txikia." },
              { title: "Lan egin 25 minutuz", text: "Abiatu tenporizadorea eta ez utzi ezerk eteten jo arte. Beste zerbait bururatzen bazaizu, idatzi eta itzuli zereginera." },
              { title: "5 minutuko atsedena", text: "Jaiki, luzatu, begiratu leihotik, edan ura. Hobe pantailatik urrun bada." },
              { title: "Lau tomatetik behin, atseden luzea", text: "15–30 minutu. Gero, txanda berri bat." },
            ],
          },
          { t: "h3", text: "Zer esan nahi du «pomodoro» hitzak?" },
          {
            t: "p",
            text: "Italieraz, pomodoro hitzak **tomatea** esan nahi du. Francesco Cirillok laurogeiko hamarkadaren amaieran asmatu zuen metodoa, Italian ikasten ari zela. Ikastera behartzeko, tomate itxurako sukaldeko tenporizadore bat biratzen zuen, eta jo arte ez uztea agintzen zion bere buruari. Izena itsatsita geratu zitzaien metodoari eta 25 minutuko bloke bakoitzari, eta horregatik esaten du mundu osoak «pomodoro», italieraz.",
          },
        ],
      },
      {
        id: "tenporizadorea",
        h2: "Nola erabili pomodoro tenporizadorea",
        blocks: [
          {
            t: "ul",
            items: [
              "**Hasi / Pausatu** botoiak uneko blokea abiarazten du. Denbora nabigatzailearen fitxan ere ikusten da; beraz, laneko leihora joan zaitezke.",
              "**Saltatu** botoiak hurrengo blokera eramaten zaitu; **Berrezarri** botoiak uneko blokea berriro hasten du.",
              "**Ezarpenak** atalean lanaren, atseden laburraren eta luzearen iraupena aldatzen duzu, eta zenbat tomate dauden atseden luzearen aurretik (adibidez, 50/10).",
              "Bloke bat amaitzean soinu apal bat entzuten da. Erlojuaren azpiko puntuek txandaren zein unetan zauden erakusten dute, eta kontagailuak, gaurko tomateak.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Fitxa atzeko planoan utz dezakezu: tenporizadoreak amaiera-ordutik abiatuta zenbatzen du, ez jauzika; beraz, ez da atzeratzen fitxa ezkutuan egon arren.",
          },
        ],
      },
      {
        id: "zergatik-funtzionatzen-du",
        h2: "Ona da metodo hau? Zergatik funtzionatzen duen",
        blocks: [
          {
            t: "p",
            text: "Teknikari berari buruzko ikerketak harrigarriki gutxi dira. Baina haren zati bakoitzak arretaren arazo ezagun bat konpontzen du: horregatik aukeratzen da sarri prokrastinazioaren aurkako erremedio erraz gisa.",
          },
          {
            t: "table",
            head: ["Arazoa", "Zer egiten duen metodoak"],
            rows: [
              ["Kosta egiten da zeregin handi bat hastea", "25 minutu promesa txiki eta zehatza dira; errazagoa da hastea «txostena amaitzea» baino."],
              ["Etengabeko distrakzioak", "Distraitzen zaituena gerorako idazten duzu, ez duzu berehala egiten: arreta zeregin bakar batean geratzen da."],
              ["Arreta jaitsi egiten da denborarekin", "Atsedena planaren arabera dator, nekea baino lehen, ez ondoren."],
              ["Zereginez aldatzea", "Zeregin bat tomate bakoitzeko: aldaketa garesti gutxiago. Aldaketa bakoitzak zeregina berriro kargatzera behartzen du [laneko memoria](/artikuluak/laneko-memoria)."],
              ["Denbora konturatu gabe pasatzen da", "Tomate-kopuruak erakusten du gauza batek benetan zenbat irauten duen, eta planifikatzea errazagoa da."],
            ],
          },
          { t: "h3", text: "Zer dioten atsedenei buruzko ikerketek" },
          {
            t: "p",
            text: "2011ko ikerketa batean, Atsunori Arigak eta Alejandro Llerasek etengabeko arreta eskatzen zuen 50 minutuko zeregin aspergarri bat eman zioten talde bati. Normalean, halako denboran errendimendua jaitsi egiten da. Saioan zehar bitan beste zeregin batera labur aldatu zirenengan, **errendimendua ez zen jaitsi**. Egileen azalpena: atseden laburrek helburua «berrabiarazten» uzten diote garunari, eta arreta ez da agortzen.",
          },
          {
            t: "p",
            text: "2023ko ikerketa batean, Felicitas Biwerrek eta haren lankideek bi gauza alderatu zituzten: **atseden finkoak**, pomodoro metodoan bezala, eta ikasleek nahi zutenean hartutakoak. Atseden finkoekin, ikasleek **neke gutxiago zutela, eta kontzentratuago eta motibatuago zeudela** esan zuten, antzeko lan-kopuruarekin.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Beraz, datuek ideia orokorra babesten dute, atseden labur eta erregularrak, ez zenbaki zehatzak. 25. minutuan ez da ezer magikorik gertatzen.",
          },
        ],
      },
      {
        id: "ikasi",
        h2: "Pomodoro teknika ikasteko: nola ikasi blokeka",
        blocks: [
          {
            t: "p",
            text: "Ikasleak izan ziren metodoa probatzen lehenak, eta ondo dator ikastearekin: denbora luzez eserita egon behar da, denak distraitzen du, eta hastea da zailena. Ez dizugu «bi aldiz azkarrago ikastea» agintzen: teknikak ez du ulermena bizkortzen, baina sarriago hasten eta gutxiago distraitzen laguntzen dizu.",
          },
          {
            t: "ul",
            items: [
              "**Planifikatu tomateka:** «bi tomate hirugarren gairako, bat ariketetarako» errazago betetzen da «biologia errepasatu» baino.",
              "**Gutxienez tomate bat zeure burua probatzeko.** Galderei buruz erantzuteak berriro irakurtzeak baino gehiago laguntzen du gogoratzen.",
              "**Atsedenean, hartu benetan atseden.** Mugikorrari begiratzea ere lana da garunarentzat; ibilaldi labur batek edo baso bat urek gehiago «kargatzen» dute.",
              "**Banatu ikasgai bateko tomateak hainbat egunetan**, ez sartu guztiak gau bakar batean.",
              "**25 minutu horietan, mugikorra beste gela batean.** Distrakzioen aurka funtzionatzen duen araurik errazena.",
            ],
          },
          {
            t: "p",
            text: "Zenbat tomate egunean? Ez dago kopuru finkorik: buruko lana duten askok 6–10 egiten dituzte egunean, baina hasi gutxi batzuekin eta ikusi zenbat egin ditzakezun kalitatea jaitsi gabe.",
          },
        ],
      },
      {
        id: "lanean",
        h2: "Pomodoroa lanean",
        blocks: [
          {
            t: "p",
            text: "Lanean, etsai handiena kanpoko etenaldiak dira: mezuak, deiak, «galdera azkar bat besterik ez». Martxan dagoen tomate bat zilegizko arrazoia da pixka bat geroago erantzuteko.",
          },
          {
            t: "compare",
            good: {
              title: "Ondo dator",
              items: [
                "Testuetarako, koderako, analisietarako, proposamenetarako: zeregin bakarreko lan sakona.",
                "Etengabe atzeratzen dituzun gauzetarako.",
                "Zeregin txiki multzokatuetarako: tomate bat posta guztietarako.",
              ],
            },
            bad: {
              title: "Ez dator ondo",
              items: [
                "Etenaldiz egindako lanetarako (bezeroarentzako arreta, zaintzak).",
                "Ordubete edo gehiagoko lan sakonerako: agian bloke luzeagoak egokiagoak dira.",
                "Bileretarako eta talde-lanerako.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoroa ala denbora-blokeak egutegian? Ez dira elkarren aurkakoak. Blokeak erabakitzen du egunaren zati batean **zer** egiten duzun; tomateak, blokearen barruan **nola** lan egiten duzun. Denbora kudeatzeko bi tresna osagarri dira.",
          },
        ],
      },
      {
        id: "akatsak",
        h2: "Ohiko akatsak eta nola egokitu metodoa",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "25 minutu izan behar dira, zehatz-mehatz.", fact: "25/5 Cirilloren estandarra da. Jende askori hobeto datorkio 50/10 edo 15/3. Garrantzitsuena bloke erregularrak eta benetako atsedenak izatea da." },
              { myth: "Atsedena saltatzeak denbora aurrezten du.", fact: "Atsedena metodoaren zati da. Hura gabe, arreta bigarren orduan galtzen da jada." },
              { myth: "Etendako tomate batek ere balio du.", fact: "Jatorrizko metodoan, etendako tomateak ez du balio: berriro hasten zara. Kontagailuak zure benetako kontzentrazio-denbora erakusten du." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Batzuetan galdetzen da sistema honek AGHNrekin laguntzen duen. Jende askori ondo datozkio tenporizadoredun blokeak, baina AGHNri buruzko galderak hobe da medikuarekin edo espezialista batekin hitz egitea.",
          },
          {
            t: "cta",
            href: "/test-kognitiboak/schulte-taula",
            title: "Berotu arreta",
            text: "Schulte taularekin minutu bat ematea modu ona da lanerako prestatzeko, lehen tomatearen aurretik.",
            button: "Schulte taulara",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zergatik 25 minutu, hain zuzen?",
        a: "Francesco Cirillok horrela erabaki zuen: aurrera egiteko bezain luzea, erraz hasteko bezain laburra. Ikerketa batek ere ez du frogatu 25 minutu idealak direnik: egokitu iraupena.",
      },
      {
        q: "Zenbat tomate egunean?",
        a: "Ez dago kopuru finkorik. Buruko lana duten asko 6–10 tomatera iristen dira egunean; hasi gutxi batzuekin eta ikusi zenbat egin ditzakezun kalitatea jaitsi gabe.",
      },
      {
        q: "Zer egin 5 minutuko atsedenean?",
        a: "Arreta berreskuratzen duena: jaiki, luzatu, ibili, ura edan, urrutira begiratu. Zeregin berri bat hastea edo mezuetan murgiltzea ez da ideiarik onena.",
      },
      {
        q: "Eta norbaitek tomatearen erdian eteten banau?",
        a: "Itxaron badezake, idatzi eta itzuli zereginera. Bestela, gelditu tomatea, konpondu kontua eta hasi berri bat.",
      },
      {
        q: "Zein da pomodoro tenporizadorerik onena?",
        a: "Molestatzen ez duena: klik bat hasteko, soinu apala eta alda daitezkeen iraupenak. Orri honetako tenporizadoreak horixe egiten du, doan eta konturik gabe.",
      },
      {
        q: "Internetik gabe funtzionatzen du tenporizadore honek?",
        a: "Bai. Orria irekita dagoen bitartean, nabigatzailearen fitxan dabil, konturik gabe. Ezarpenak eta gaurko kontagailua zure nabigatzailean bakarrik geratzen dira.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/test-kognitiboak/schulte-taula", title: "Schulte taula", body: "Aurkitu zenbakiak ordenan, begirada erdian finko." },
      { href: "/logika-jokoak/bourdon-testa", title: "Bourdon testa", body: "Aurkitu eta zenbatu helburuak: arreta iraunkorraren klasikoa." },
      { href: "/artikuluak/laneko-memoria", title: "Laneko memoria", body: "Zergatik agortzen duen arreta zereginez aldatzeak." },
    ],
    published: "2026-12-27",
  },
];
