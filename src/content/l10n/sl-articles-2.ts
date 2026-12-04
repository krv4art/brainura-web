// Slovenski članki, drugi del (04.12.2026): delovni spomin, Dunning-Krugerjev učinek, pomodoro tehnika.
// Jedra — docs/growth/seo/pages/learn/<key>.sl.md. Dejstva in viri kot EN. Tikanje.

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


export const SL_ARTICLES_2: Article[] = [
  // ───────────────────────── Delovni spomin ─────────────────────────
  {
    key: "working-memory",
    slug: "delovni-spomin",
    name: "Delovni spomin",
    blurb: "Kaj je delovni spomin, kako ga razlaga Baddeleyjev model in koliko gre vanj.",
    title: "Delovni spomin: kaj je, kako deluje in ali ga lahko vadiš?",
    description:
      "Delovni spomin je beležka mišljenja: nekaj stvari držiš nekaj sekund in z njimi delaš. Baddeleyjev model, zmogljivost in razlika do kratkoročnega.",
    h1: "Delovni spomin: kaj je in kako deluje",
    cluster: "delovni spomin · kratkoročni spomin · Baddeleyjev model",
    lead:
      "Delovni spomin je majhna miza v glavi, na kateri držiš informacijo nekaj sekund, medtem ko z njo nekaj delaš: računaš na pamet, slediš navodilom navigacije, ne izgubiš niti pogovora. Nanjo gre malo, pa vendar skozi njo teče skoraj vse, o čemer razmišljaš.",
    takeaways: [
      "**Ta sistem** drži malo informacij nekaj sekund in omogoča delo z njimi. Kratkoročni spomin le hrani; delovni hrani in obdeluje.",
      "Najbolj znana razlaga je **model Baddeleyja in Hitcha**: »centralni izvršitelj« upravlja pozornost, ločeni shrambi držita zvoke in besede ter slike in mesta, epizodni medpomnilnik pa vse poveže.",
      "Zmogljivost je majhna: klasično število je **7 ± 2** elementa, novejše raziskave govorijo o **približno 4** smiselnih enotah.",
      "Vaja na takih nalogah izboljša prav te naloge. Dokazov, da dvigne inteligenco ali šolski uspeh, skoraj ni.",
      "Želiš preizkusiti svojega? Način »števke nazaj« v [testu spomina](/kognitivni-testi/test-spomina) je klasična naloga za to.",
    ],
    sections: [
      {
        id: "kaj-je",
        h2: "Kaj je delovni spomin? Preprosto",
        blocks: [
          {
            t: "p",
            text: "To je del spomina, s katerim misliš. Ta stavek prebereš do konca in še vedno veš, kako se je začel: to je spomin na delu. Slišiš telefonsko številko in jo držiš, dokler je ne vtipkaš: tudi to.",
          },
          {
            t: "p",
            text: "Pojem v današnjem pomenu sta leta 1974 uvedla britanska psihologa **Alan Baddeley in Graham Hitch**. Njuna zamisel: možgani stvari ne le kratko hranijo, temveč informacijo držijo »vklopljeno«, da lahko sklepajo, razumejo in se učijo. Zato ga pogosto primerjajo z **beležko** ali **delovno površino**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Ni RAM računalnika",
            text: "Pri iskanju »delovni spomin« pogosto naletiš na pomnilnik RAM. Primerjava je uporabna le kot podoba: človeški delovni spomin ni prostor z določenim številom gigabajtov in ga ni mogoče »dokupiti«.",
          },
          { t: "h3", text: "Primeri iz vsakdana" },
          {
            t: "ul",
            items: [
              "**Računanje na pamet:** da 17 pomnožiš s štiri, držiš 40 in prišteješ 28.",
              "**Recept:** obdržati »dve jajci, stepi, nato moka«, medtem ko imaš polne roke.",
              "**Pot:** »drugi levo, pri lekarni desno« in tega ne pozabiti pred lekarno.",
              "**Pogovor:** obdržati vprašanje sogovornika, dokler ne konča stavka.",
              "**Branje:** slediti dolgemu zapletenemu stavku in povezati konec z začetkom.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Vsi primeri imajo nekaj skupnega: informacijo potrebuješ **sekunde ali minute**, nato lahko gre. Kar potrebuješ čez teden dni, mora v dolgoročni spomin.",
          },
        ],
      },
      {
        id: "baddeleyjev-model",
        h2: "Kako je zgrajen: Baddeleyjev model",
        blocks: [
          {
            t: "p",
            text: "Model iz leta 1974 deli sistem na upravljalni del in dve shrambi. Leta 2000 je Baddeley dodal četrto sestavino, epizodni medpomnilnik. Še danes je to najbolj znan model v učbenikih psihologije in iz njega izhaja običajna razlaga, zakaj je zmogljivost tako omejena.",
          },
          {
            t: "table",
            caption: "Štiri sestavine Baddeleyjevega modela",
            head: ["Sestavina", "Kaj dela", "Primer"],
            rows: [
              ["Centralni izvršitelj", "Upravlja pozornost, preklaplja med nalogami, odloča, kaj gre v shrambo. Sam skoraj ničesar ne hrani.", "Odločiti se, da ne poslušaš radia, medtem ko šteješ drobiž"],
              ["Fonološka zanka", "Drži zvoke in besede nekaj sekund in jih obnavlja s ponavljanjem v mislih (notranji glas).", "Šepetati si telefonsko številko"],
              ["Vidno-prostorska beležka", "Drži slike, oblike in mesta: vidni in prostorski spomin.", "Predstavljati si, kje stoji avto, ali obrniti obliko v glavi"],
              ["Epizodni medpomnilnik (od 2000)", "Poveže zvok, sliko in pomen v eno epizodo in je most do dolgoročnega spomina.", "Priklicati kratek prizor: kdo, kje in kaj je rekel"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Shema Baddeleyjevega modela: zgoraj centralni izvršitelj, pod njim fonološka zanka, epizodni medpomnilnik in vidno-prostorska beležka, spodaj dolgoročni spomin",
            caption: "Baddeleyjev večkomponentni model (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, со словенскими подписями: «Centralni izvršitelj» сверху; «Fonološka zanka», «Epizodni medpomnilnik», «Vidno-prostorska beležka» в ряд; полоса «Dolgoročni spomin» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Zakaj taka delitev? Ker se deli med seboj različno motijo. Kdor na glas ponavlja eno besedo, si seznam besed zapomni veliko slabše, vzorec pa skoraj enako dobro. Sledenje premikajoči se točki z očmi, nasprotno, bolj moti prostorski kot besedni spomin. Iz tega sledi, da imata **besedno** in **vidno-prostorsko** gradivo vsako svojo shrambo in nad njima skupnega voznika.",
          },
        ],
      },
      {
        id: "kratkorocni-spomin",
        h2: "Kratkoročni spomin in delovni spomin: razlika",
        blocks: [
          {
            t: "p",
            text: "Ti vrsti spomina se pogosto mešata. Prekrivata se, a nista isto. Kratkoročni spomin služi **ohranjanju**, delovni **ohranjanju in obdelavi**, dolgoročni **shranjevanju**.",
          },
          {
            t: "table",
            head: ["", "Kratkoročni", "Delovni", "Dolgoročni"],
            rows: [
              ["Kaj dela", "Kratko drži", "Drži in obdeluje", "Shranjuje za pozneje"],
              ["Kako dolgo", "Sekunde", "Sekunde, dokler informacijo držiš", "Od minut do vsega življenja"],
              ["Koliko gre vanj", "Malo elementov", "Malo elementov (približno 4 enote)", "Praktične meje niso našli"],
              ["Tipična naloga", "Ponoviti 7 števk, kot so bile izgovorjene", "Ponoviti 7 števk nazaj", "Priklicati, kaj je bilo včeraj za zajtrk"],
            ],
            note: "Mnogi raziskovalci kratkoročnega spomina ne vidijo kot ločenega sistema, temveč kot »shrambni del« delovnega.",
          },
          {
            t: "cta",
            href: "/kognitivni-testi/test-spomina",
            title: "Po vrsti ali nazaj: preizkusi oba načina",
            text: "Test spomina ima števke, števke nazaj (prav ta »beležka«) in tabelo (prostor). Dve minuti, brez registracije.",
            button: "Na test spomina",
          },
        ],
      },
      {
        id: "zmogljivost",
        h2: "Zmogljivost: koliko gre na mizo",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementa, klasična ocena Georgea Millerja (1956)" },
              { value: "≈ 4", label: "enote, ocena Nelsona Cowana (2001)" },
            ],
          },
          {
            t: "p",
            text: "George Miller je leta 1956 opazil, da ljudje obdržijo približno **sedem** elementov, plus minus dva: števk, črk ali besed. »Čarobno število sedem« je postalo ena najbolj citiranih zamisli psihologije.",
          },
          {
            t: "p",
            text: "Pozneje se je izkazalo, da je sedem velikodušno. Ko elementov ne smeš ponavljati v mislih ali jih združevati v večje celote, je meja bližje **trem do petim enotam**; Nelson Cowan je povzel: približno štiri. Enota je karkoli znanega: R-T-V-N-L-B je šest črk, a le dve enoti, ko ju bereš kot RTV in NLB.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Zakaj združevanje pomaga",
            text: "Telefonske številke in številke kartic so z dobrim razlogom natisnjene v skupinah. Razsekati dolgo zaporedje na znane koščke je najpreprostejši način, da na isto majhno mizo spraviš več.",
          },
          {
            t: "p",
            text: "Kako dolgo informacija zdrži? Brez ponavljanja **nekaj sekund**: takoj ko se pozornost premakne, vsebina zbledi ali jo izrine nova. Dokler ponavljaš, se drži.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Ali je delovni spomin mogoče vaditi? In kako?",
        blocks: [
          {
            t: "p",
            text: "Tu se poljudni članki in raziskave razhajajo. Kdor vadi take naloge, zanesljivo postane boljši **prav v njih**. Ali se pridobitev prenese na kaj drugega, je odprto vprašanje.",
          },
          {
            t: "compare",
            good: {
              title: "Kaj podatki potrjujejo",
              items: [
                "Vaja izboljša rezultat pri vadeni nalogi in pri zelo podobnih nalogah (bližnji prenos).",
                "Tehnike pomagajo takoj: združevati, ponavljati v mislih, zapisovati.",
                "Pomaga razbremenitev: manj nalog se bori za pozornost, več prostora za pomembno.",
              ],
            },
            bad: {
              title: "Česa ne potrjujejo",
              items: [
                "Da taka vaja dvigne inteligenco.",
                "Da zanesljivo izboljša branje, matematiko ali ocene (daljni prenos).",
                "Da učinek dolgo traja po koncu vadbe.",
              ],
            },
          },
          {
            t: "p",
            text: "Dve metaanalizi Monice Melby-Lervåg in sodelavcev sta povzeli desetine študij treninga. Našli sta kratkoročni napredek pri podobnih nalogah, nobene prepričljive koristi pa za inteligenco in druge veščine »daljnega prenosa«. To se ujema s širšo razpravo o tem, [kako izboljšati spomin in ali pomagajo miselne igre](/clanki/kako-izboljsati-spomin).",
          },
          { t: "h3", text: "Kako živeti z majhno »mizo«" },
          {
            t: "steps",
            items: [
              { title: "Zapisuj", text: "Seznami, zapiski in skice potegnejo informacijo iz glave in naredijo prostor za razmišljanje." },
              { title: "Združuj", text: "Poveži števila, korake in zamisli v nekaj smiselnih enot namesto v veliko majhnih." },
              { title: "Ena stvar naenkrat", text: "Ob vsakem preklopu mora centralni izvršitelj nalogo »znova naložiti«. Pomagajo bloki osredotočenega dela, na primer [pomodoro tehnika](/clanki/pomodoro-tehnika)." },
              { title: "Ponavljaj v mislih", text: "Ponavljanje v glavi drži fonološko zanko »svežo« potrebnih nekaj sekund." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Z leti se postopoma spreminja, utrujenost in stres pa ga začasno zmanjšata. Če ti težave s spominom otežujejo vsakdan, se posvetuj z zdravnikom: igre in testi tega ne nadomestijo.",
          },
        ],
      },
      {
        id: "vaje",
        h2: "Vaje: preizkusi meje svoje »mize«",
        blocks: [
          {
            t: "p",
            text: "Vaje ne predelajo možganov, dajo pa občutiti, kako majhna je ta miza, in vadijo osredotočenost. Vsaka traja nekaj minut.",
          },
          {
            t: "ul",
            items: [
              "**Števke nazaj:** pogledati zaporedje števk in ga napisati obrnjeno. V [testu spomina](/kognitivni-testi/test-spomina) izberi način »nazaj«.",
              "**Mesta v tabeli:** zapomniti si, katera polja so zasvetila in v kakšnem vrstnem redu. To dela način s tabelo istega testa, na isti zamisli pa temelji igra »Miselna matrika« v aplikaciji Brainura.",
              "**Nevidni predmet:** v igri »Muha« slediš gibom v domišljiji, čeprav jih ne vidiš.",
              "**Obdržati pravilo proti interferenci:** v [Stroopovem testu](/kognitivni-testi/stroopov-test) moraš povedati barvo, medtem ko se beseda vsiljuje v branje.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kaj je delovni spomin, preprosto povedano?",
        a: "Beležka v glavi: nekaj stvari, ki jih ravno držiš, da jih uporabiš, na primer število, ki ga seštevaš, ali pot, ki ji slediš.",
      },
      {
        q: "Je delovni spomin isto kot kratkoročni spomin?",
        a: "Ne povsem. Kratkoročni spomin informacijo kratko drži, delovni jo drži in omogoča delo z njo. Mnogi raziskovalci prvega vidijo kot del drugega.",
      },
      {
        q: "Kakšna je normalna zmogljivost?",
        a: "Pri večini odraslih gre vanj približno štiri smiselne enote, kadar ni mogoče ponavljati v mislih ali združevati. Staro »sedem plus minus dva« je previsoko. Pri števkah nazaj večina odraslih zmore 4 do 6.",
      },
      {
        q: "Kaj delovni spomin pove o inteligenci?",
        a: "Povezana sta: ljudje z večjim delovnim spominom imajo v povprečju tudi višje rezultate v testih inteligence. Vaja na takih nalogah pa po metaanalizah inteligence ne dvigne.",
      },
      {
        q: "Ali ga je mogoče vaditi?",
        a: "Pri konkretnih nalogah da: z vajo rezultat raste. Da bi dvignil inteligenco ali šolski uspeh, metaanalize skoraj ne najdejo. V vsakdanu bolj pomaga zapisovati, združevati in delati eno stvar naenkrat.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitivni-testi/test-spomina", title: "Test spomina", body: "Števke, števke nazaj in tabela: spoznaj svoj obseg spomina." },
      { href: "/clanki/kako-izboljsati-spomin", title: "Kako izboljšati spomin", body: "Kaj raziskave treninga možganov res kažejo." },
      { href: "/clanki/pomodoro-tehnika", title: "Pomodoro tehnika", body: "Časovnik in bloki osredotočenega dela: manj preklapljanja." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Dunning-Krugerjev učinek ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-krugerjev-ucinek",
    name: "Dunning-Krugerjev učinek",
    blurb: "Zakaj so začetniki pogosto preveč samozavestni in zakaj nekateri raziskovalci učinek štejejo za statistično prevaro.",
    title: "Dunning-Krugerjev učinek: razlaga, graf in kritika",
    description:
      "Dunning-Krugerjev učinek preprosto: študija iz leta 1999, pravi graf proti »vrhu neumnosti«, kritika in mini test, ki ga lahko narediš.",
    h1: "Dunning-Krugerjev učinek: kaj je in ali res obstaja",
    cluster: "Dunning-Krugerjev učinek · Dunning Kruger · samoocena",
    lead:
      "Dunning-Krugerjev učinek opisuje opažanje, da ljudje z najslabšimi rezultati pri neki nalogi te rezultate pogosto precenjujejo, najboljši pa jih rahlo podcenjujejo. David Dunning in Justin Kruger sta ga opisala v študiji iz leta 1999, hkrati pa je zelo slaven in zelo sporen.",
    takeaways: [
      "Preprosto: **manj ko o nečem veš, slabše vidiš, kako malo veš**, ker izvedbo ocenjuješ z isto veščino, s katero jo izvajaš.",
      "V študiji iz leta 1999 je bila najslabša četrtina v povprečju okoli **12. percentila**, sama pa se je ocenila okoli **62.**",
      "Slavna krivulja z »**vrhom neumnosti**« in »dolino obupa« **ne izvira iz raziskave**. Pravi graf je preprostejši.",
      "Nekateri raziskovalci pojav štejejo za **večinoma statistični artefakt**, drugi najdejo resničen, a manjši učinek. V enem se strinjajo: običajno se pretirava.",
      "Preizkusi [mini test spodaj](#samoocena): najprej oceni rezultat, nato primerjaj.",
    ],
    sections: [
      {
        id: "kaj-je",
        h2: "Kaj je Dunning-Krugerjev učinek? Preprosto",
        blocks: [
          {
            t: "p",
            text: "Preprosto povedano gre za **izkrivljenje v samooceni**, posebno obliko precenjevanja sebe. Komur veščina manjka, svoj rezultat pogosto oceni nad povprečjem. Avtorja sta to razložila z »dvojnim bremenom«: znanje, ki ga potrebuješ, da nalogo opraviš dobro, je isto, ki ga potrebuješ, da opaziš, da jo opravljaš slabo.",
          },
          {
            t: "p",
            text: "Ne gre za inteligenco na splošno ne za »bedake, ki se imajo za pametne«. Vsak od nas je v večini stvari začetnik. Pojav opisuje, kako se lahko kdorkoli zmoti glede sebe tam, kjer ima malo izkušenj. V nadaljevanju je tudi, kaj s tem narediti.",
          },
          {
            t: "quote",
            text: "Nevednost pogosteje rodi samozavest kot znanje.",
            cite: "Charles Darwin, »Izvor človeka« (1871): s tem stavkom se začne članek Krugerja in Dunninga",
          },
          { t: "h3", text: "Primeri iz življenja" },
          {
            t: "ul",
            items: [
              "**Svež voznik** se po nekaj tednih počuti precej varnega: še ni naletel na situacije, ki bi pokazale nasprotno.",
              "**Kdor se je ravnokar naučil šaha**, premaguje prijatelje in pričakuje zmage v klubu, kjer se pokaže, koliko še ni videl.",
              "**V prvem mesecu v novi službi** je lastno poročilo videti odlično; izkušena sodelavka vidi vrzeli, ki jih novinec še ni mogel videti.",
              "**Druga stran:** strokovnjaku se naloga zdi lahka za vse, zato se uvrsti le malo nad povprečje.",
            ],
          },
        ],
      },
      {
        id: "studija",
        h2: "Od kod prihaja: študija iz leta 1999",
        blocks: [
          {
            t: "p",
            text: "Leta 1999 sta Justin Kruger in David Dunning z univerze Cornell objavila članek »Unskilled and Unaware of It« (»Nevešči in se tega ne zavedajo«). V štirih študijah so študenti reševali teste iz **humorja, logike in angleške slovnice**, nato pa ocenjevali, kako so se odrezali v primerjavi z drugimi.",
          },
          {
            t: "p",
            text: "Po Dunningu je zamisel izšla iz novice iz leta 1995: bančni ropar si je obraz namazal z limoninim sokom, prepričan, da ga kamere ne bodo videle. Zgodba je nazorna, raziskava pa zadeva navadne študente in navadne teste.",
          },
          {
            t: "bars",
            title: "Najslabša četrtina pri Krugerju in Dunningu (1999)",
            unit: "percentil",
            items: [
              { label: "Njihov dejanski rezultat", value: 12 },
              { label: "Kam so se uvrstili sami", value: 62, highlight: true },
            ],
            note: "Povprečje študij, kot ga navaja povzetek članka. Najboljši so svoj položaj, nasprotno, rahlo podcenili.",
          },
          {
            t: "p",
            text: "V enem od poskusov je kratko usposabljanje iz logike pri najslabših udeležencih izboljšalo tako rezultat kot natančnost samoocene. To je glavni argument avtorjev, da precenjevanje izhaja iz pomanjkanja veščine, ne iz želje, da bi bili videti dobro.",
          },
        ],
      },
      {
        id: "graf",
        h2: "Graf Dunning-Krugerjevega učinka: pravi in »vrh neumnosti«",
        blocks: [
          {
            t: "p",
            text: "Ko iščeš graf »Dunning Kruger«, najdeš učinkovito krivuljo: samozavest skoči na »vrh neumnosti«, se zruši v »dolino obupa« in se počasi vzpenja proti strokovnosti. Lepa podoba učenja, a **raziskava je ugotovila nekaj drugega**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Raziskava je pokazala, da samozavest najprej strmo naraste, nato pa se zruši.",
                fact: "Vsak je bil izmerjen enkrat. Graf kaže dve črti skozi štiri skupine veščine: dejanski rezultat raste strmo, samoocena blago. Črti se sekata; ni ne vrha ne doline.",
              },
              {
                myth: "Začetniki mislijo, da so boljši od strokovnjakov.",
                fact: "Najslabši so se uvrstili nad povprečje, a še vedno niže kot najmočnejši.",
              },
              {
                myth: "Pojav dokazuje, da so samozavestni ljudje nesposobni.",
                fact: "Opisuje nagnjenje v skupinah, ne pravila za posameznike. Mnogi samozavestni ljudje so sposobni, mnogi začetniki pa skromni.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dve črti skozi štiri kvartile: dejanski percentil raste strmo s približno 12 na 86, samoocena blago s približno 60 na 75",
            caption: "Oblika izvirnega grafa: dejanski rezultat in samoocena po četrtinah veščine.",
            brief: "Тот же график, что в EN, со словенскими подписями: ось X — «Najslabša četrtina», «2.», «3.», «Najmočnejša četrtina»; линии «Dejanski rezultat» и «Samoocena». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "obstaja",
        h2: "Ali ta pojav res obstaja?",
        blocks: [
          {
            t: "p",
            text: "To je najpomembnejše vprašanje, pošten odgovor pa se glasi: **deloma, in manjši je, kot se običajno trdi**.",
          },
          { t: "h3", text: "Argument »večinoma statistika«" },
          {
            t: "p",
            text: "Leta 2016 in 2017 so Edward Nuhfer in sodelavci namesto pravih samoocen uporabili **naključna števila**. Narisan kot leta 1999 je čisti šum dal zelo podobno sliko: šibka skupina »precenjuje«, močna »podcenjuje«. Dovolj sta dva običajna pojava: regresija proti povprečju (skrajni rezultati so deloma naključje) in navada skoraj vseh, da se uvrstijo malo nad povprečje.",
          },
          {
            t: "p",
            text: "Leta 2020 sta Gilles Gignac in Marcin Zajenkowski hipotezo preverila z metodami, ki se tej pasti izognejo, na podatkih iz testov inteligence. Njun sklep: učinek je **v veliki meri** artefakt, resnični del je v najboljšem primeru majhen.",
          },
          { t: "h3", text: "Argument »nekaj resničnega ostane«" },
          {
            t: "p",
            text: "Leta 2021 so Rachel Jansen, Anna Rafferty in Tom Griffiths zbrali nove podatke iz testov slovnice in logike in zgradili model, ki upošteva tako šum kot navado »sem nad povprečjem«. Ta dva razloga nista zadostovala: najslabši so se **poleg tega manj ravnali po signalih** o tem, kako so se odrezali. Dunning Kruger torej ni le šum, ni pa tudi tisti velikanski pojav iz poljudnih besedil.",
          },
          {
            t: "compare",
            good: {
              title: "Kaj se potrjuje",
              items: [
                "Ljudje na splošno netočno ocenjujejo svoje rezultate.",
                "Pri najslabših je samoocena v povprečju previsoka.",
                "Povratna informacija in učenje naredita samooceno natančnejšo.",
              ],
            },
            bad: {
              title: "Kaj ne",
              items: [
                "Učinkovita krivulja z »vrhom neumnosti«.",
                "Da so najmanj sposobni najbolj samozavestni.",
                "Lepiti etikete posameznim ljudem.",
              ],
            },
          },
        ],
      },
      {
        id: "samoocena",
        h2: "Oceni svoje sposobnosti: mini test",
        blocks: [
          {
            t: "p",
            text: "Skupinskega pojava na eni osebi ni mogoče posnemati, zamisel pa lahko občutiš: vtis »šlo je dobro« se ne ujema nujno z rezultatom. Oceno naredi, preden vidiš prvo vprašanje.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "v-sluzbi",
        h2: "Samoocena v službi: kako se izogniti pasti",
        blocks: [
          {
            t: "p",
            text: "Kako ne zamenjati samozavesti s sposobnostjo? Na razgovorih za službo in v službi ta pojav radi iščemo pri drugih, koristneje pa ga je iskati pri sebi. Samooceno kandidatov ali sodelavcev je bolje primerjati s praktično nalogo kot z gotovostjo, ki jo izžarevajo: gotovost in sposobnost sta povezani šibkeje, kot bi si mislili.",
          },
          {
            t: "steps",
            items: [
              { title: "Primerjaj z nečim zunanjim", text: "Številke, roki, drugo mnenje. Občutek gotovosti je informacija, ne dokaz." },
              { title: "Prosi za konkretno povratno informacijo", text: "»Kaj bi spremenili?« prinese več kot »No, je bilo dobro?«." },
              { title: "Najprej osnove, nato presoja", text: "Že kratko usposabljanje iz logike je leta 1999 naredilo samooceno udeležencev natančnejšo." },
              { title: "Misli tudi na nasprotno past", text: "Sposobni ljudje se pogosto podcenjujejo. Počutiti se kot slepar kljub dobrim rezultatom je sindrom prevaranta: drug pojav." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "To je le ena od slepih peg mišljenja. Drugo preizkusiš v [Stroopovem testu](/kognitivni-testi/stroopov-test): poznavanje trika ne prepreči, da te beseda zadrži.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kaj preprosto pomeni Dunning-Krugerjev učinek?",
        a: "Kdor o nečem ve še malo, se pogosto precenjuje, tudi zato, ker napake opaziš le z isto veščino, s katero se jim izogibaš.",
      },
      {
        q: "Kakšen je primer iz vsakdana?",
        a: "Svež voznik, ki se po nekaj tednih počuti kot mojster volana; šahist začetnik, prepričan v zmago v klubu; nov sodelavec, ponosen na poročilo, polno vrzeli, ki jih še ne vidi. To je nagnjenje v skupinah, ne diagnoza ne razlog za etikete.",
      },
      {
        q: "Ali Dunning Kruger res obstaja?",
        a: "Deloma. Simulacije kažejo, da klasična slika v veliki meri nastane iz statističnega šuma in navade, da se uvrstimo nad povprečje. Nekatere študije pa pri najslabših vendarle najdejo manjši resnični učinek.",
      },
      {
        q: "Ali »vrh neumnosti« obstaja?",
        a: "Ne. To je priljubljena ilustracija, ne rezultat študije iz leta 1999: vsak je bil izmerjen enkrat in graf nima ne vrha ne doline.",
      },
      {
        q: "Je Dunning-Krugerjev sindrom bolezen?",
        a: "Ni. Beseda »sindrom« se uporablja v poljudnih besedilih, a ne gre za diagnozo ne motnjo: to je nagnjenje v samooceni, opaženo v skupinah.",
      },
      {
        q: "Kaj se da s tem narediti?",
        a: "Primerjati občutek »šlo je dobro« z objektivnim rezultatom, prositi za konkretno povratno informacijo in se najprej naučiti osnov, preden začneš ocenjevati lastno delo.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitivni-testi/stroopov-test", title: "Stroopov test", body: "Kako samodejno branje premaga namen." },
      { href: "/clanki/kako-izboljsati-spomin", title: "Kako izboljšati spomin", body: "Še ena priljubljena trditev, primerjana s podatki." },
      { href: "/clanki/delovni-spomin", title: "Delovni spomin", body: "Majhna beležka, skozi katero gre vsaka misel." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Pomodoro tehnika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-tehnika",
    name: "Pomodoro tehnika",
    blurb: "Brezplačen pomodoro timer na spletu in kako tehnika deluje: koraki, učenje, raziskave odmorov.",
    title: "Pomodoro tehnika: pomodoro timer na spletu in navodila",
    description:
      "Brezplačen pomodoro timer brez registracije: 25 minut dela, 5 minut odmora, po 4 krogih dolg odmor. Kako deluje pomodoro tehnika, učenje in za koga ni.",
    h1: "Pomodoro tehnika in pomodoro timer",
    cluster: "pomodoro tehnika · pomodoro timer · pomodoro tehnika učenja",
    lead:
      "Pritisni »Start« in 25 minut posveti eni stvari. Ko časovnik zazvoni, 5 minut odmora. Po štirih krogih se odmor podaljša. To je vsa pomodoro tehnika; časovnik spodaj šteje namesto tebe, brezplačno in brez registracije.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metoda** deli delo na **bloke po 25 minut** (»pomodore«) s **petminutnimi odmori**, vsake štiri bloke pa sledi **odmor 15–30 minut**.",
      "Zasnoval jo je **Francesco Cirillo** konec 80. let: kot študent je učenje meril s kuhinjsko uro v obliki paradižnika.",
      "Deluje predvsem tako: lažje začneš, pozornost je bolje zaščitena pred motnjami, odmori pa pridejo, preden pride izčrpanost.",
      "Neposrednih raziskav same tehnike je malo, raziskave odmorov pa zamisel podpirajo: kratki načrtovani odmori pomagajo ohraniti pozornost in se manj utruditi.",
      "25 minut je izhodišče, ne pravilo. Trajanje spremeniš v nastavitvah časovnika.",
    ],
    sections: [
      {
        id: "kaj-je",
        h2: "Kaj je pomodoro tehnika",
        blocks: [
          {
            t: "p",
            text: "To je **metoda upravljanja časa**, zgrajena na kratkih blokih osredotočenega dela s časovnikom. Namesto nedoločenega »ves dan za poročilo« daš eno obljubo: 25 minut, in samo ta naloga.",
          },
          {
            t: "steps",
            items: [
              { title: "Izberi nalogo", text: "Odloči, čemu je namenjen ta pomodoro. Ena stvar, dovolj majhna, da lahko začneš takoj." },
              { title: "Delaj 25 minut", text: "Zaženi časovnik in ne daj se zmotiti, dokler ne zazvoni. Če ti pade na misel kaj drugega, to zapiši in se vrni k nalogi." },
              { title: "5 minut odmora", text: "Vstani, se pretegni, poglej skozi okno, popij vodo. Najbolje stran od zaslona." },
              { title: "Vsake štiri pomodore dolg odmor", text: "15 do 30 minut. Nato nov krog." },
            ],
          },
          { t: "h3", text: "Kaj pomeni »pomodoro«?" },
          {
            t: "p",
            text: "Pomodoro po italijansko pomeni **paradižnik**. Francesco Cirillo je metodo zasnoval konec 80. let kot študent v Italiji. Da bi se prisilil k učenju, je navil kuhinjsko uro v obliki paradižnika in si obljubil, da ne bo popustil, dokler ne zazvoni. Ime se je prijelo tako metode kot vsakega 25-minutnega bloka, zato ves svet govori italijanski »pomodoro«.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Kako uporabljati pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Premor** zažene trenutni blok. Čas se vidi tudi v zavihku brskalnika, zato lahko preklopiš v delovno okno.",
              "**Preskoči** preide na naslednji blok, **Ponastavi** začne trenutnega znova.",
              "V **nastavitvah** spremeniš trajanje dela, kratkega in dolgega odmora ter število pomodorov pred dolgim odmorom (na primer 50/10).",
              "Na koncu bloka se oglasi miren signal. Pike pod uro kažejo, kje v krogu si, števec pa današnje pomodore.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Zavihek lahko ostane v ozadju: časovnik šteje od trenutka konca, ne v skokih, zato ne zamuja niti, ko je zavihek skrit.",
          },
        ],
      },
      {
        id: "zakaj-deluje",
        h2: "Je ta metoda dobra? Zakaj deluje",
        blocks: [
          {
            t: "p",
            text: "Raziskav same tehnike je presenetljivo malo. Vsak njen del pa rešuje znano težavo pozornosti: zato jo pogosto vzamejo kot preprosto zdravilo za odlašanje.",
          },
          {
            t: "table",
            head: ["Težava", "Kaj metoda naredi"],
            rows: [
              ["Težko je začeti veliko nalogo", "25 minut je majhna, konkretna obljuba; začeti je lažje kot »dokončati poročilo«."],
              ["Nenehne motnje", "Kar moti, zapišeš za pozneje, namesto da to narediš takoj: pozornost ostane pri eni nalogi."],
              ["Pozornost s časom upada", "Odmori pridejo po načrtu, pred izčrpanostjo, ne po njej."],
              ["Preklapljanje med nalogami", "Ena naloga na pomodoro: manj dragih preklopov. Vsak preklop prisili [delovni spomin](/clanki/delovni-spomin), da nalogo znova naloži."],
              ["Čas neopazno odteka", "Število pomodorov pokaže, koliko stvari res trajajo, zato je načrtovanje lažje."],
            ],
          },
          { t: "h3", text: "Kaj pravijo raziskave odmorov" },
          {
            t: "p",
            text: "V študiji iz leta 2011 sta Atsunori Ariga in Alejandro Lleras skupini ljudi dala enolično 50-minutno nalogo, ki zahteva stalno pozornost. Običajno izvedba v takem času upade. Pri tistih, ki so med sejo dvakrat za kratek čas preklopili na drugo nalogo, **ni upadla**. Razlaga avtorjev: kratek odmor možganom dovoli, da cilj »znova zaženejo«, zato se pozornost ne izrabi.",
          },
          {
            t: "p",
            text: "V študiji iz leta 2023 so Felicitas Biwer in sodelavci primerjali **fiksne odmore** kot pri pomodoro metodi z odmori, ki so jih študenti vzeli, kadar so želeli. S fiksnimi odmori so študenti navajali **manj utrujenosti, več osredotočenosti in več motivacije**, opravili pa so približno enako dela.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Podatki torej podpirajo splošno zamisel, kratke in redne odmore, ne natančnih številk. V 25. minuti se ne zgodi nič čarobnega.",
          },
        ],
      },
      {
        id: "ucenje",
        h2: "Pomodoro tehnika učenja: kako se učiti v blokih",
        blocks: [
          {
            t: "p",
            text: "Kako se učiti po pomodoro metodi? Prvi so jo preizkušali študenti in za učenje je primerna: dolgo se sedi, vse moti, najteže pa je začeti. Ne obljubljamo »dvakrat hitrejšega učenja«: tehnika ne pospeši razumevanja, pomaga pa pogosteje začeti in manj tavati z mislimi.",
          },
          {
            t: "ul",
            items: [
              "**Načrtuj v pomodorih:** »dva pomodora za tretje poglavje, enega za naloge« se lažje drži kot »ponoviti biologijo«.",
              "**Vsaj en pomodoro za samopreverjanje.** Odgovarjati na vprašanja na pamet pomaga spominu bolj kot ponovno brati.",
              "**Med odmorom se res spočij.** Drsenje po telefonu je tudi za možgane delo; kratek sprehod ali kozarec vode »znova zaženeta« bolje.",
              "**Pomodore enega predmeta razporedi na nekaj dni**, namesto da jih stlačiš v en večer.",
              "**Za teh 25 minut telefon v drugo sobo.** Najpreprostejše pravilo proti motnjam, ki deluje.",
            ],
          },
          {
            t: "p",
            text: "Koliko pomodorov na dan? Stalnega števila ni: mnogi jih pri umskem delu zmorejo 6–10 na dan, a začni z nekaj in spremljaj, koliko jih zdržiš brez padca kakovosti.",
          },
        ],
      },
      {
        id: "v-sluzbi",
        h2: "Pomodoro v službi",
        blocks: [
          {
            t: "p",
            text: "V službi je največji sovražnik prekinitev: sporočila, klici, »samo kratko vprašanje«. Pomodoro, ki teče, je legitimen razlog, da odgovoriš malo pozneje.",
          },
          {
            t: "compare",
            good: {
              title: "Primerna je za",
              items: [
                "Besedila, kodo, analize, predloge: poglobljeno delo na eni nalogi.",
                "Stvari, ki jih nenehno odlagaš.",
                "Združene malenkosti: en pomodoro za vsa e-poštna sporočila.",
              ],
            },
            bad: {
              title: "Ni primerna za",
              items: [
                "Delo, ki je sestavljeno iz prekinitev (podpora strankam, dežurstvo).",
                "Poglobljeno delo, ki teče uro in več: morda ustreza daljši blok.",
                "Sestanke in timsko delo.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro ali časovni bloki v koledarju? Eno ne izključuje drugega. Bloki določajo, **kaj** delaš v katerem delu dneva, pomodori pa, **kako** delaš znotraj bloka.",
          },
        ],
      },
      {
        id: "napake",
        h2: "Pogoste napake in kako prilagoditi tehniko",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Mora biti natanko 25 minut.", fact: "25/5 je Cirillov standard. Mnogim bolj ustreza 50/10 ali 15/3. Pomembna sta trden blok in pravi odmor." },
              { myth: "Preskok odmora prihrani čas.", fact: "Odmori so del metode. Brez njih se pozornost razblini že v drugi uri." },
              { myth: "Prekinjen pomodoro tudi šteje.", fact: "V izvirni metodi prekinjen pomodoro ne šteje: začneš znova. Števec kaže tvoj resnični čas osredotočenosti." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Včasih se pojavi vprašanje, ali ta pristop pomaga pri ADHD. Mnogim bloki s časovnikom ustrezajo, vprašanja o ADHD pa je najbolje obravnavati s strokovnjakom.",
          },
          {
            t: "cta",
            href: "/kognitivni-testi/schultejeva-tabela",
            title: "Ogrej pozornost",
            text: "Minuta s Schultejevo tabelo je dober način, da pred prvim pomodorom preklopiš v delovni način.",
            button: "Na Schultejevo tabelo",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Zakaj ravno 25 minut?",
        a: "Tako je določil Francesco Cirillo: dovolj dolgo, da napreduješ, dovolj kratko, da začneš zlahka. Nobena raziskava ne dokazuje, da je 25 minut idealno: prilagodi trajanje.",
      },
      {
        q: "Koliko pomodorov na dan?",
        a: "Stalnega števila ni. Mnogi pri umskem delu pridejo do 6 do 10 pomodorov na dan; začni z nekaj in spremljaj, koliko jih zmoreš brez padca kakovosti.",
      },
      {
        q: "Kaj delati med 5-minutnim odmorom?",
        a: "Kar obnovi pozornost: vstati, se pretegniti, se sprehoditi, popiti vodo, pogledati v daljavo. Začeti novo nalogo ali se potopiti v sporočila ni dobra zamisel.",
      },
      {
        q: "Kaj, če te kdo prekine sredi pomodora?",
        a: "Če lahko počaka, to zapiši in se vrni k nalogi. Če ne more, ustavi pomodoro, to uredi in začni novega.",
      },
      {
        q: "Kateri pomodoro timer je najboljši?",
        a: "Tisti, ki ne moti: en klik za začetek, miren signal in nastavljivi časi. Časovnik na tej strani dela prav to, brezplačno in brez računa.",
      },
      {
        q: "Ali ta časovnik deluje brez interneta?",
        a: "Da. Ko se stran odpre, deluje v zavihku brskalnika brez računa. Nastavitve in današnji števec ostanejo samo v tvojem brskalniku.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitivni-testi/schultejeva-tabela", title: "Schultejeva tabela", body: "Poišči števila po vrsti s pogledom, ki ostane na sredini." },
      { href: "/miselne-igre/bourdonov-test", title: "Bourdonov test", body: "Poišči in preštej ciljne znake: klasika vztrajne pozornosti." },
      { href: "/clanki/delovni-spomin", title: "Delovni spomin", body: "Zakaj preklapljanje med nalogami troši pozornost." },
    ],
    published: "2026-12-04",
  },
];
