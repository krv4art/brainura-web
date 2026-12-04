// Slovenske strani testov (sl.brainura.app, 04.12.2026): poln nabor s testom hitrosti branja (IReST sl 180).
// Jedra — docs/growth/seo/pages/tests/<key>.sl.md, stanje — STATUS_sl.md (repozitorij aplikacije).
// Iskane fraze: Google Keyword Planner, Slovenija, 01.12.2026 (semantics_sl.md).
// Dejstva in viri kot EN. Tikanje (kot v aplikaciji), narekovaji »…«, brez opisnih deležnikov na -l o uporabniku.

import type { TestPageContent } from "./index";

const U = "2026-12-04";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The new International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

export const SL_TESTS: TestPageContent[] = [
  // ───────────────────────── Test spomina ─────────────────────────
  {
    key: "memory-test",
    slug: "test-spomina",
    name: "Test spomina",
    blurb: "Ponovi števke po vrsti, nazaj ali vrstni red polj. Spoznaj obseg svojega spomina.",
    title: "Test spomina na spletu: kratkoročni in delovni spomin",
    description:
      "Brezplačen test spomina na spletu: zapomni si števke po vrsti, nazaj ali polja v tabeli in spoznaj obseg svojega kratkoročnega spomina. Rezultat takoj.",
    h1: "Test spomina na spletu",
    lead:
      "Koliko števk zmoreš obdržati v glavi? Ta test spomina pokaže zaporedje, ti ga ponoviš, naslednje pa je daljše za eno. Izbiraš med števkami po vrsti, števkami nazaj (preizkus delovnega spomina) in vrstnim redom polj v tabeli, torej vidnim spominom.",
    sections: [
      {
        id: "kaj-meri",
        h2: "Kaj ta test spomina meri",
        blocks: [
          {
            t: "p",
            text: "Test meri tvoj **obseg spomina**: najdaljše zaporedje, ki ga takoj po prikazu ponoviš brez napake. Naloge obsega sodijo med najstarejše v psihologiji: ponavljanje števk je del mnogih standardiziranih kognitivnih testov, različica s tabelo pa izhaja iz zamisli Corsijevih kock.",
          },
          {
            t: "table",
            head: ["Način", "Kaj preverja", "Običajen obseg pri odraslih"],
            rows: [
              ["**Števke**", "Kratkoročni spomin: obdržati in ponoviti števke", "približno 6 do 8 števk"],
              ["**Števke nazaj**", "Delovni spomin: obdržati in obrniti", "približno 4 do 6 števk"],
              ["**Vrstni red polj**", "Vidni spomin za mesta in njihov vrstni red", "približno 5 do 7 polj"],
            ],
          },
        ],
      },
      {
        id: "potek",
        h2: "Kako poteka test",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Izberi način", text: "Števke, števke nazaj ali tabela, nato pritisni »Začni«." },
              { title: "Opazuj", text: "Števke se prikazujejo ena za drugo; v tabeli polja zasvetijo po vrsti." },
              { title: "Ponovi", text: "Vpiši števke (v obratnem načinu od konca) ali tapni polja v istem vrstnem redu." },
              { title: "Daljše zaporedje", text: "Vsak pravilen odgovor doda en element. Napaka? Dobiš drugi poskus enake dolžine." },
              { title: "Tvoj obseg", text: "Dve napaki zapored končata test. Rezultat je najdaljše zaporedje, ponovljeno brez napake." },
            ],
          },
        ],
      },
      {
        id: "rezultat",
        h2: "Kaj pomeni tvoj rezultat",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klasična Millerjeva ocena za števke po vrsti" },
              { value: "3–5", label: "enot naenkrat po poznejših raziskavah" },
              { value: "5–6", label: "kock v Corsijevem testu pri zdravih odraslih" },
            ],
          },
          {
            t: "p",
            text: "Desetletja je bilo merilo »sedem plus minus dva« Georgea Millerja in večina odraslih res ponovi 6 do 8 števk po vrsti. Poznejše raziskave so pokazale, da je prava meja bližje **3 do 5 enotam**: do sedem pridemo, ker števke v mislih ponavljamo in združujemo. Telefonsko številko »041 123 456« si zapomnimo prav v skupinah.",
          },
          {
            t: "p",
            text: "Obseg nazaj je običajno krajši za en do tri elemente: obračanje porabi zmogljivost. Vidni obseg v tabeli je nekoliko manjši kot pri številih.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Rezultati na spletu nihajo bolj kot v laboratoriju: vlogo igrajo motnje, velikost zaslona in tipkanje. Najbolj koristni so tvoji lastni trendi, na primer, ali gre bolje zjutraj ali po dobrem spancu.",
          },
        ],
      },
      {
        id: "kratkorocni-spomin",
        h2: "Kratkoročni spomin: kako si zapomniti dolga zaporedja",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Združuj", text: "Števke povezuj v pare ali trojke, takoj ko se pojavijo. Šest števk so tri dvomestna števila, kot pri telefonski številki." },
              { title: "Ponavljaj v mislih", text: "Ritmično ponavljanje v glavi ohranja zaporedje sveže, dokler ne odgovoriš." },
              { title: "V tabeli glej obliko", text: "Namesto posameznih polj sledi poti, ki jo rišejo: črti, cikcaku, kotu." },
              { title: "Nazaj obračaj takoj", text: "Vsako novo števko postavi pred tiste, ki jih že imaš: na koncu je obratni vrstni red že pripravljen." },
            ],
          },
          {
            t: "p",
            text: "Razliko med kratkoročnim in [delovnim spominom](/clanki/delovni-spomin) razlagamo v posebnem članku. Tukaj je dovolj vedeti, da način »števke po vrsti« preverja kratkoročni spomin, »nazaj« pa zahteva že tudi obdelavo.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Ali se da rezultat izuriti?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "števk: obseg enega študenta po več kot 200 urah vaje" },
              { value: "≈ 6", label: "črk: njegov obseg za črke se ni spremenil" },
            ],
          },
          {
            t: "p",
            text: "V znani študiji je študent skupine števk spreminjal v tekaške čase, ki jih je dobro poznal. Obseg za števke se mu je močno povečal, za črke pa je ostal enak. Enako sliko dajejo raziskave treninga možganov: napredek je resničen, **a velja predvsem za tisto, kar vadiš**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Obstaja test fotografskega spomina.",
                fact: "Prepričljivih podatkov o pravem fotografskem spominu pri odraslih skoraj ni. Ljudje z izjemnim spominom skoraj vedno uporabljajo izurjene tehnike.",
              },
            ],
          },
          {
            t: "p",
            text: "Za pozornost preizkusi [Schultejevo tabelo](/kognitivni-testi/schultejeva-tabela); koliko se upiraš motnjam, pokaže [Stroopov test](/kognitivni-testi/stroopov-test). Kaj spominu res pomaga, preberi v članku [kako izboljšati spomin](/clanki/kako-izboljsati-spomin).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kateri rezultat v testu spomina je dober?",
        a: "Večina odraslih ponovi 6 do 8 števk po vrsti in 4 do 6 nazaj. V tabeli običajno 5 do 7 polj. Rezultat je odvisen od spanca, stresa in pozornosti: test ponovi nekajkrat in spremljaj svojo običajno raven, ne enega poskusa.",
      },
      {
        q: "Kakšna je razlika med kratkoročnim in delovnim spominom?",
        a: "Kratkoročni spomin drži informacijo nekaj sekund, na primer telefonsko številko, ki jo je nekdo pravkar izgovoril. Delovni spomin omogoča tudi delo z njo: jo obrniti, povezati, računati. Ponavljanje števk po vrsti je kratkoročni spomin, nazaj delovni spomin.",
      },
      {
        q: "Je to test za Alzheimerjevo bolezen ali demenco?",
        a: "Ne. To je kratka vaja iz radovednosti in za trening, ne medicinski test, in slabši rezultat enega dne ne pove skoraj ničesar. Če te skrbijo spremembe spomina pri tebi ali bližnji osebi, se posvetuj z zdravnikom: za to obstajajo preverjena orodja.",
      },
      {
        q: "Ali obstaja test fotografskega spomina?",
        a: "V bistvu ne: dokazov o pravem fotografskem spominu pri odraslih skoraj ni. Zelo živo priklicevanje v slikah (eidetski spomin) so opisali pri majhnem številu otrok, pri odraslih pa se praktično ne pojavlja. Ljudje z izjemnim spominom se zanašajo na izurjene tehnike, ne na »kamero v glavi«.",
      },
      {
        q: "Ali se da obseg spomina povečati?",
        a: "Z vajo in strategijo da, a predvsem za vadeno gradivo. V znani študiji je študent v več kot 200 urah povečal obseg za števke s približno 7 na 80, ker jih je združeval v znane tekaške čase, spomin za črke pa je ostal pri običajnih 6.",
      },
      {
        q: "Zakaj si števke zapomnimo lažje kot tabelo?",
        a: "Števke zlahka ponavljamo v mislih. Točke v tabeli težko spremenimo v besede in se bolj opirajo na vidno-prostorski spomin. Mnogi ljudje so v enem od tega opazno boljši.",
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
      title: "Trening spomina v nekaj minutah na dan",
      body: "V Brainuri te čakajo igre spomina, kot sta »Spomin s kartami« in »Miselna matrika«, ki rastejo s tabo, in še 24 kratkih iger za pozornost, hitrost in logiko. Brez oglasov.",
    },
    updated: U,
  },

  // ───────────────────────── Stroopov test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroopov-test",
    name: "Stroopov test",
    blurb: "Izberi barvo črnila, ne besede. Izmeri svoj Stroopov učinek.",
    title: "Stroopov test na spletu: izmeri svoj Stroopov učinek",
    description:
      "Stroopov test na spletu: izberi barvo črnila, ne besede. Tvoj Stroopov učinek v milisekundah in zakaj ti branje stoji na poti.",
    h1: "Stroopov test na spletu",
    lead:
      "Ime barve je napisano z barvnim črnilom. Klikni **barvo črnila**, ne tistega, kar prebereš. Zveni preprosto, dokler si beseda in barva ne nasprotujeta. Cel krog traja približno minuto.",
    sections: [
      {
        id: "kako-deluje",
        h2: "Kako deluje: besede in barve",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "besed, ena za drugo" },
              { value: "4", label: "barve: rdeča, zelena, modra, rumena" },
              { value: "½", label: "besed se ujema z barvo" },
            ],
          },
          {
            t: "p",
            text: "Pri polovici besed se pomen in barva ujemata (**skladne**), pri drugi polovici ne (**neskladne**). Klikni gumb z barvo črnila ali na tipkovnici pritisni 1, 2, 3 ali 4.",
          },
          {
            t: "table",
            caption: "Tvoj rezultat",
            head: ["Vrednost", "Pomen"],
            rows: [
              ["Skladne", "Povprečni čas pri skladnih besedah"],
              ["Neskladne", "Povprečni čas pri neskladnih besedah"],
              ["**Stroopov učinek**", "Razlika: cena interference"],
              ["Natančnost", "Delež pravilnih odgovorov; v čase štejejo samo pravilni"],
            ],
          },
        ],
      },
      {
        id: "primer",
        h2: "Kako brati rezultat: primer",
        blocks: [
          {
            t: "table",
            caption: "Primer (izmišljene številke)",
            head: ["Vrednost", "Število", "Pomen"],
            rows: [
              ["Skladne", "640 ms", "Hitro: beseda in barva povesta isto"],
              ["Neskladne", "780 ms", "Počasneje: beseda moti"],
              ["**Stroopov učinek**", "140 ms", "780 − 640: cena interference"],
              ["Natančnost", "96 %", "Skoraj brez napak: čase lahko primerjaš"],
            ],
            note: "Izmišljen primer za razlago. Tvoje vrednosti so odvisne od naprave, časa dneva in utrujenosti: primerjaj samo svoje poskuse.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test ne meri inteligence in ne postavlja diagnoze. Pokaže le, koliko te pri tej nalogi moti samodejno branje.",
          },
        ],
      },
      {
        id: "ucinek",
        h2: "Zakaj je tako težko: Stroopov učinek",
        blocks: [
          {
            t: "p",
            text: "Kdor dobro bere, bere samodejno: znane besede ni mogoče videti in je hkrati ne prebrati. Poimenovati barvo pa je zavesten korak. Ko obe poti vodita do različnih odgovorov, prebrana beseda tekmuje z barvo, ki jo moraš povedati, in razrešitev tega spora traja. Prav to se zgodi, ko vidiš besedo »RDEČA«, napisano z modro barvo.",
          },
          {
            t: "table",
            head: ["Razlaga", "Zamisel"],
            rows: [
              ["**Hitrost obdelave**", "Besede se obdelajo hitreje kot barve in prispejo prve"],
              ["**Samodejnost**", "Branje zahteva manj pozornosti kot poimenovanje barve in teče samo od sebe"],
              ["**Sodobni modeli**", "Združujejo obe zamisli: močnejša, bolj vadena pot moti, dokler je pozornost ne zavre"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Izvirni poskus iz leta 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "besed na kartici v Stroopovem poskusu" },
              { value: "≈ 74 %", label: "več časa pri sporu kot pri barvnih kvadratkih" },
              { value: "≈ 400", label: "študij o učinku v preglednem delu iz leta 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop je primerjal, kako hitro udeleženci poimenujejo barvo črnila pri nasprotujočih si besedah in barvo navadnih kvadratkov. Branje besed na glas pa skoraj ni bilo odvisno od barve črnila. Ta **asimetrija** je jedro učinka: samodejni proces moti nadzorovanega, ne obratno.",
          },
        ],
      },
      {
        id: "uporaba",
        h2: "Čemu služi Stroopov test",
        blocks: [
          {
            t: "p",
            text: "Stroopova naloga izolira sposobnost zaviranja močne navade in je postala standardno merilo **inhibicije**, ene glavnih izvršilnih funkcij poleg delovnega spomina in kognitivne prožnosti. Njene različice uporabljajo v raziskavah:",
          },
          { t: "ul", items: ["pozornosti", "staranja", "utrujenosti", "dvojezičnosti"] },
          {
            t: "callout",
            kind: "warning",
            text: "Strokovnjaki uporabljajo standardizirane različice v okviru širše ocene in z lastnimi normami. Spletni test ničesar ne ocenjuje, je pa konkreten način, da preveriš, kako deluje tvoja pozornost.",
          },
        ],
      },
      {
        id: "razlicice",
        h2: "Različice Stroopove naloge",
        blocks: [
          {
            t: "table",
            head: ["Različica", "Naloga"],
            rows: [
              ["**Čustvena**", "Poimenovati barvo čustveno obarvanih besed; zamude pokažejo, kaj pritegne pozornost"],
              ["**Številska**", "Izbrati fizično večjo števko, ko je večje število natisnjeno manjše"],
              ["**Prostorska**", "Odzvati se na smer puščice ali na besedo »LEVO« na napačni strani"],
              ["**Obrnjena**", "Brati besedo in prezreti barvo: veliko lažje, ista asimetrija kot v izvirniku"],
            ],
          },
        ],
      },
      {
        id: "boljsi-rezultat",
        h2: "Kako izboljšati svoj rezultat",
        blocks: [
          {
            t: "p",
            text: "Z vajo se razlika med skladnimi in neskladnimi besedami običajno zmanjša. Mnogim pomagata dva trika:",
          },
          {
            t: "ul",
            items: [
              "**Zamegli pogled**, da vidiš madež barve, ne besede.",
              "**Barvo izgovori v mislih**, preden beseda »prodre« v zavest.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hitrost in natančnost vlečeta vsaka na svojo stran, spremljaj obe. Majhen Stroopov učinek z veliko napakami ni najboljši rezultat.",
          },
          {
            t: "p",
            text: "Za vidno iskanje preizkusi [Schultejevo tabelo](/kognitivni-testi/schultejeva-tabela), za čisto hitrost [test reakcijskega časa](/kognitivni-testi/reakcijski-cas). V aplikaciji Brainura je igra z istim imenom ena od 26 kratkih iger z ravnmi, ki se prilagajajo tebi.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kaj je Stroopov učinek?",
        a: "Zamuda, ki nastane, ko si pomen besede in barva, s katero je napisana, nasprotujeta. Poimenovati barvo besede »RDEČA«, napisane z modrim črnilom, traja dlje in pogosteje se zmotimo kot pri besedi, ki se z barvo ujema.",
      },
      {
        q: "Kaj je Stroopov test?",
        a: "Naloga, pri kateri čim hitreje poimenuješ ali klikneš barvo črnila barvnih besed in prezreš njihov pomen. Meri predvsem sposobnost zatreti samodejni odziv (branje) v korist zahtevanega (poimenovanje barve), torej inhibicijo, eno od izvršilnih funkcij.",
      },
      {
        q: "Kateri rezultat je dober?",
        a: "Skoraj vsi so pri neskladnih besedah počasnejši, zato je pozitivna razlika normalna. Majhna razlika ob visoki natančnosti pomeni, da se dobro spopadaš z interferenco. Rezultati med poskusi precej nihajo: primerjaj jih več na isti napravi.",
      },
      {
        q: "Kdo je odkril Stroopov učinek?",
        a: "Ameriški psiholog John Ridley Stroop je klasične poskuse objavil leta 1935 v svoji disertaciji. Da poimenovanje barve poteka počasneje od branja besede, so vedeli že prej, a Stroop je pokazal, kako močno nasprotujoče si besede upočasnijo poimenovanje barve.",
      },
      {
        q: "Lahko delam Stroopov test, če slabo razlikujem barve?",
        a: "Lahko poskusiš, a če katero od štirih barv težko ločiš, rezultat meri tvoj barvni vid, ne Stroopovega učinka. Za vsak primer so na gumbih imena barv.",
      },
      {
        q: "Je to medicinski ali diagnostični test?",
        a: "Ne. Strokovnjaki uporabljajo standardizirane različice Stroopove naloge v okviru širše ocene. Ta spletna različica je za radovednost in trening, rezultat pa o tvojem zdravju ne pove ničesar.",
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
      title: "Igraj Stroopov test vsak dan",
      body: "Igra »Stroopov test« v Brainuri postopoma postaja težja skupaj s tabo, čaka pa te še 25 kratkih iger za spomin, pozornost in logiko. Brez oglasov.",
    },
    updated: U,
  },

  // ───────────────────────── Reakcijski čas ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reakcijski-cas",
    name: "Test reakcijskega časa",
    blurb: "Tapni, ko polje pozeleni. Pet poskusov, povprečje v milisekundah.",
    title: "Reakcijski čas: test na spletu v milisekundah",
    description:
      "Test reakcijskega časa na spletu: klikni, ko polje pozeleni, in izmeri svoj reakcijski čas v ms. Kakšen je povprečni reakcijski čas in kaj vpliva nanj.",
    h1: "Reakcijski čas: izmeri ga na spletu",
    lead:
      "Počakaj, da polje pozeleni, nato klikni čim hitreje (ali tapni zaslon oziroma pritisni preslednico). Po petih poskusih vidiš svoj reakcijski čas kot povprečje v milisekundah. Brezplačno in brez registracije.",
    sections: [
      {
        id: "kako-deluje",
        h2: "Test refleksov: kako deluje",
        blocks: [
          { t: "p", text: "Gre za test **enostavne reakcije**: en signal, en odziv." },
          {
            t: "steps",
            items: [
              { title: "Začni", text: "Klikni polje: postane rdeče." },
              { title: "Počakaj", text: "1,5 do 4,5 sekunde: trenutka ni mogoče uganiti." },
              { title: "Klik na zeleno", text: "Čas začne teči, ko polje pozeleni, in se ustavi s klikom, dotikom ali tipko." },
              { title: "Petkrat", text: "Videl boš vsak čas, najhitrejši in najpočasnejši poskus ter povprečje." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Za pošten rezultat spremljaj **povprečje**, ne posameznih klikov: en srečen klik ne pomeni ničesar, pet poskusov zapored izravna naključje. Najboljše povprečje se shrani v tem brskalniku.",
          },
        ],
      },
      {
        id: "normalno",
        h2: "Povprečni reakcijski čas človeka: kaj je normalno",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "na svetlobo, v laboratoriju" },
              { value: "≈ 160 ms", label: "na zvok, v laboratoriju" },
              { value: "250–350 ms", label: "običajno v testih v brskalniku" },
            ],
          },
          {
            t: "p",
            text: "Čas reakcije merijo že več kot 150 let. Pregledi laboratorijskih študij navajajo pri študentih okoli 190 ms na svetlobo in 160 ms na zvok, izmerjeno z napravami, ki skoraj ne dodajo zamika.",
          },
          {
            t: "p",
            text: "Spletno merjenje vedno pokaže več. Zaslon s 60 Hz izriše novo sliko šele vsakih 16,7 ms, brskalnik potrebuje trenutek, da prikaže zeleno, miška, tipkovnica in zlasti zaslon na dotik pa dodajo svoj zamik. Pri isti osebi je razlika med dvema napravama lahko 30 do 60 ms.",
          },
          {
            t: "table",
            head: ["Povprečje v tem testu", "Kaj običajno pomeni"],
            rows: [
              ["Pod 200 ms", "Zelo hitro ali zelo hitra strojna oprema (žična miška, monitor z visoko frekvenco osveževanja)"],
              ["200–250 ms", "Hiter odziv"],
              ["250–350 ms", "Običajen razpon v testih v brskalniku"],
              ["Nad 350 ms", "Počasneje kot sicer: pogosto telefon, utrujenost ali motnje"],
            ],
            note: "Orientacija, ne norma. Test ne nadomesti zdravniškega pregleda: rezultat o tvojem zdravju ne pove ničesar.",
          },
        ],
      },
      {
        id: "svetloba-zvok",
        h2: "Svetloba ali zvok: na kaj se odzovemo hitreje",
        blocks: [
          {
            t: "p",
            text: "Na zvok se odzovemo hitreje kot na svetlobo: v laboratoriju okoli 160 ms proti 190 ms. Test z zvočnim signalom zato vedno da boljše številke od vidnega, zato rezultatov različnih testov ni mogoče neposredno primerjati.",
          },
          {
            t: "p",
            text: "Tukaj je signal viden: polje spremeni barvo. Šteje torej tudi zaslon, razdalja, s katere gledaš, in svetloba v prostoru. Močno sonce na zaslonu telefona ali okno za monitorjem lahko dodata desetine milisekund, ker oko spremembo barve opazi pozneje. Če želiš rezultate primerjati skozi tedne, sedi vedno na isto mesto, pri podobni svetlobi in z isto napravo.",
          },
        ],
      },
      {
        id: "dejavniki",
        h2: "Kaj vpliva na čas odziva",
        blocks: [
          {
            t: "table",
            head: ["Dejavnik", "Vpliv"],
            rows: [
              ["**Spanec**", "Pomanjkanje spanca zanesljivo upočasni odziv, ga naredi neenakomernega in povzroča izpade pozornosti."],
              ["**Starost**", "Analiza tisočev odraslih v Združenem kraljestvu je pokazala, da se enostavna reakcija z leti postopoma upočasnjuje in da razlike med ljudmi rastejo."],
              ["**Pozornost**", "Odtavane misli, telefon, ki vibrira, ali dolga serija stanejo milisekunde."],
              ["**Ogrevanje**", "Prvi poskusi serije so običajno najpočasnejši."],
              ["**Naprava**", "Frekvenca osveževanja zaslona, zamik vnosa in obremenitev brskalnika."],
            ],
          },
        ],
      },
      {
        id: "enostavna-izbirna",
        h2: "Enostavna in izbirna reakcija",
        blocks: [
          {
            t: "table",
            head: ["Naloga", "Kaj morajo narediti možgani", "Primer"],
            rows: [
              ["**Enostavna**", "Opaziti signal in dati en odziv", "Ta test"],
              ["**Izbirna**", "Izbrati enega od več odzivov: čas odločitve raste s številom možnosti (Hickov zakon, 1952)", "Za vsako barvo druga tipka"],
              ["**Z interferenco**", "Poleg tega zavreti samodejni, napačni odziv", "[Stroopov test](/kognitivni-testi/stroopov-test)"],
            ],
          },
        ],
      },
      {
        id: "posten-rezultat",
        h2: "Kako dobiti pošten rezultat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pripravi se", text: "Prst na tipko miške, sledilno ploščico ali preslednico." },
              { title: "Razbremeni računalnik", text: "Zapri zahtevne zavihke in izklopi varčevalni način prenosnika." },
              { title: "Ogrej se", text: "Prvo serijo vzemi kot poskusno in štej šele naslednji dve ali tri." },
              { title: "Primerjaj pošteno", text: "Samo s svojimi prejšnjimi rezultati na isti napravi." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Reakcijski čas voznika?",
            text: "Pri izračunu zavorne poti pogosto računajo z reakcijskim časom okoli ene sekunde. To ni v nasprotju z 250 ms v tem testu: za volanom moraš nepričakovano nevarnost najprej opaziti, prepoznati, se odločiti za zaviranje in prestaviti nogo na pedal. Tukaj čakaš en znan signal s pripravljenim prstom.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Ali se da reakcijo izuriti?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kdor v igri vadi reflekse, postane hitrejši pri vsem.",
                fact: "Postaneš hitrejši pri nalogi, ki jo vadiš. Dokazov, da se to prenese na povsem druge vsakdanje veščine, je veliko manj.",
              },
            ],
          },
          {
            t: "p",
            text: "Dober test refleksov pokaže, kako si danes, ne kakšna je tvoja vrednost. Zanesljiva osnova hitrega odziva so spanec, redno gibanje in manj motenj. Če so ti taki izzivi všeč, Brainura ponuja igro »Refleks« in še 25 kratkih iger za spomin, pozornost, hitrost in logiko; težavnost se prilagaja tebi.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kakšen reakcijski čas je dober?",
        a: "V testu v brskalniku, kot je ta, velja povprečje pod 250 ms za hitro, mnogi ljudje pa so med 250 in 350 ms. Naprava doda svoj zamik, zato je številka uporabna predvsem za primerjavo lastnih rezultatov na istem zaslonu in z isto miško.",
      },
      {
        q: "Kakšen je povprečni reakcijski čas človeka?",
        a: "V laboratorijskih študijah s posebnimi napravami je enostavna vidna reakcija mladih odraslih okoli 190–250 ms; na zvok je običajno nekoliko hitrejša kot na svetlobo. V testih v brskalniku je vrednost višja zaradi zamika zaslona in vnosa.",
      },
      {
        q: "Zakaj je moja reakcija na telefonu počasnejša?",
        a: "Zaslon na dotik in zaslon pametnega telefona dodata zamik med spremembo barve in zaznavo dotika. Najnižje vrednosti izmeriš na računalniku z žično miško in monitorjem z visoko frekvenco osveževanja.",
      },
      {
        q: "Ali se z leti upočasnimo?",
        a: "V povprečju da. Velike študije kažejo, da se enostavna reakcija v odrasli dobi postopoma upočasnjuje, izraziteje v starosti, in da so razlike med ljudmi velike.",
      },
      {
        q: "Kakšen je reakcijski čas voznika?",
        a: "Pri izračunu zavorne poti običajno računajo s približno eno sekundo, ker je treba za volanom nevarnost opaziti, prepoznati in prestaviti nogo na pedal. Ta test meri samo enostavno reakcijo na pričakovani signal, ne sposobnosti vožnje.",
      },
      {
        q: "Kaj, če kliknem prezgodaj?",
        a: "Poskus se ne šteje in krog se ponovi. Čakanje na zeleno je naključno (1,5 do 4,5 sekunde), zato se ugibanje ne izplača.",
      },
      {
        q: "Zakaj je v atletiki reakcija pod 0,1 sekunde napačen štart?",
        a: "Po atletskih pravilih je odziv na strel, hitrejši od 0,100 s, napačen štart: velja, da pravi odziv na zvok ne more biti tako hiter, zato je tekmovalec štartal pred strelom.",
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
      title: "Vadi reflekse vsak dan",
      body: "V Brainuri te čaka igra »Refleks« in še 25 kratkih iger za spomin, pozornost in logiko. Pet minut na dan, brez oglasov.",
    },
    updated: U,
  },

  // ───────────────────────── Test hitrosti branja ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "test-hitrosti-branja",
    name: "Test hitrosti branja",
    blurb: "Preberi kratko besedilo, odgovori na tri vprašanja in spoznaj svojo hitrost branja.",
    title: "Test hitrosti branja: koliko besed na minuto prebereš?",
    description:
      "Brezplačen test hitrosti branja za odrasle: preberi kratko besedilo, odgovori na tri vprašanja in poglej, koliko besed na minuto prebereš in koliko razumeš.",
    h1: "Test hitrosti branja za odrasle",
    lead:
      "Test traja približno dve minuti: izberi besedilo, beri v svojem običajnem tempu in odgovori na tri kratka vprašanja. Na koncu izveš, koliko besed na minuto prebereš in kako dobro razumeš besedilo.",
    sections: [
      {
        id: "kako-deluje",
        h2: "Kako deluje test hitrosti branja",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Izberi besedilo", text: "Tri kratka poljudna besedila, napisana v slovenščini." },
              { title: "Začni brati", text: "Besedilo se prikaže in nevidna ura začne teči." },
              { title: "Beri kot običajno", text: "V svojem tempu, kot da je treba vsebino kmalu povedati komu drugemu." },
              { title: "Končano", text: "Besedilo izgine in prikažejo se tri vprašanja." },
              { title: "Odgovori", text: "Brez gledanja v besedilo. Dobiš hitrost branja v besedah na minuto in rezultat razumevanja." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Vprašanja niso zvijačna: preverjajo bistvo. Če dvakrat ali večkrat odgovoriš napačno ali bereš hitreje od 700 besed na minuto, rezultat to pove in rekord se ne posodobi.",
          },
        ],
      },
      {
        id: "primerjava",
        h2: "Hitrost branja odraslih: primerjava",
        blocks: [
          {
            t: "bars",
            title: "Branje na glas, odrasli od 18 do 35 let (raziskava IReST)",
            unit: "besed/min",
            items: [
              { label: "Nemščina", value: 179 },
              { label: "Slovenščina", value: 180, highlight: true },
              { label: "Švedščina", value: 199 },
              { label: "Španščina", value: 218 },
              { label: "Angleščina", value: 228 },
            ],
            note: "Vir: Trauzettel-Klosinski & Dietz (2012), standardizirana besedila IReST, 25 maternih govorcev na jezik.",
          },
          {
            t: "p",
            text: "Za slovenščino obstaja lastna, dobro dokumentirana norma: v raziskavi IReST so odrasli od 18 do 35 let slovenska besedila brali na glas s povprečno **180 besedami na minuto**, skoraj enako kot nemška. Angleščina je hitrejša predvsem zato, ker so njene besede krajše: kar slovenščina pove z enim pregibanim samostalnikom, angleščina pogosto razdeli na več kratkih besed. Potiho večina bere hitreje.",
          },
          {
            t: "table",
            caption: "Tabela hitrosti branja: rezultat tega testa",
            head: ["Rezultat", "Kaj pomeni"],
            rows: [
              ["Pod 145 besed/min", "Počasen, skrben tempo: normalno pri zahtevnem besedilu"],
              ["145–245 besed/min", "Običajen razpon odraslih v tem testu"],
              ["245–450 besed/min", "Hiter bralec, če razumevanje ostane"],
              ["Nad 700 besed/min", "Preletavanje, ne branje"],
            ],
            note: "Razpon je okviren in se opira na slovensko normo IReST (180, na glas). Potiho je rezultat običajno višji.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Ni šolski test bralne tekočnosti",
            text: "Šolska merjenja hitrosti branja veljajo za otroke in imajo svoje norme po razredih (na primer 3. razred). Ta test hitrosti branja je namenjen odraslim.",
          },
        ],
      },
      {
        id: "razumevanje",
        h2: "Hitrost in razumevanje gresta skupaj",
        blocks: [
          {
            t: "p",
            text: "Branje je več kot premikanje pogleda. Prepoznaš vsako besedo, jo umestiš v stavek in povežeš s prejšnjim. Če prekoračiš svoj udobni tempo, oči še sledijo, razumevanje pa zaostane. Obsežen pregled raziskav je ugotovil, da gre za **kupčijo**: veliko hitrejše branje skoraj vedno pomeni slabše razumevanje.",
          },
          {
            t: "table",
            head: ["Rezultat", "Kaj pokaže"],
            rows: [
              ["200 besed/min, 3/3", "Dober običajen tempo"],
              ["650 besed/min, 1/3", "Preletavanje, ne branje"],
              ["140 besed/min, 3/3", "Skrbno branje: povsem normalno, hitrost pride z vajo"],
            ],
          },
        ],
      },
      {
        id: "hitreje",
        h2: "Beri hitreje brez izgube razumevanja",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Beri več", text: "Najpomembnejši vzvod na dolgi rok. Hitri bralci večino besed prepoznajo takoj, ker so jih videli že zelo velikokrat." },
              { title: "Širi znanje", text: "Več ko o temi veš, manj novega je v besedilu in hitreje bereš." },
              { title: "Tempo prilagodi cilju", text: "Preleti, ko nekaj iščeš; upočasni, ko moraš razumeti. Oboje je normalno." },
              { title: "Odstrani motnje", text: "Ponovno branje vrstice po prekinitvi stane več, kot prinese katera koli tehnika oči." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Kdor izklopi notranji glas, bere večkrat hitreje.",
                fact: "Raziskave gibanja oči tega trika skoraj ne podpirajo, notranji glas pa razumevanju celo pomaga.",
              },
            ],
          },
          {
            t: "p",
            text: "O tehnikah več v članku o [hitrem branju](/clanki/hitro-branje), o normah v članku [povprečna hitrost branja](/clanki/povprecna-hitrost-branja). Želiš izziv? Preizkusi [zrcalno pisavo](/miselne-igre/zrcalna-pisava): zrcaljeno besedilo in vprašanja o vsebini.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kakšna je normalna hitrost branja?",
        a: "Po raziskavi IReST odrasli od 18 do 35 let slovenska besedila na glas berejo s povprečno 180 besedami na minuto; potiho običajno hitreje. Dobra hitrost branja je tista, pri kateri besedilo še razumeš in si ga zapomniš.",
      },
      {
        q: "Kako se izračuna število besed na minuto?",
        a: "Število besed v besedilu deli s časom branja v minutah. Besedilo s 150 besedami, prebrano v 50 sekundah: 150 ÷ 0,83 ≈ 180 besed na minuto.",
      },
      {
        q: "Zakaj so v testu vprašanja?",
        a: "Samo hitrost je lahko napihniti s preletavanjem. Tri vprašanja preverijo, da je bilo besedilo res prebrano. Rekord se shrani le, če pravilno odgovoriš vsaj na dve in bereš v realnem tempu.",
      },
      {
        q: "Zakaj je hitrost branja v slovenščini nižja kot v angleščini?",
        a: "Ker štejemo besede, ne pomenov. Slovenska beseda z enim sklonom pogosto nosi tisto, za kar angleščina potrebuje predlog in člen. Zato slovenskih 180 in angleških 228 besed na minuto ni mogoče neposredno primerjati.",
      },
      {
        q: "Ali je mogoče prebrati 1000 besed na minuto?",
        a: "Običajnega besedila s polnim razumevanjem ne. Raziskave kažejo, da razumevanje nad določeno hitrostjo upade, zelo hitro »branje« pa je v resnici preletavanje. Preletavanje je koristno, a je druga veščina.",
      },
      {
        q: "Ali z zaslona beremo počasneje kot s papirja?",
        a: "Pri hitrosti je razlika običajno majhna. Pogostejša je majhna prednost papirja pri razumevanju, zlasti pri dolgih poljudnih besedilih in pod časovnim pritiskom.",
      },
    ],
    sources: [
      IREST_2012,
      RAYNER_2016,
      {
        text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
        url: "https://doi.org/10.1016/j.edurev.2018.09.003",
      },
    ],
    download: {
      title: "Bralne igre, ki ohranjajo bistrost",
      body: "V Brainuri so štiri bralne igre, od »Zakritega besedila« do »Zrcalnega branja«, z vprašanji o razumevanju, in še 22 kratkih iger za spomin, pozornost in logiko. Brez oglasov.",
    },
    updated: U,
  },

  // ───────────────────────── Schultejeva tabela ─────────────────────────
  {
    key: "schulte-table",
    slug: "schultejeva-tabela",
    name: "Schultejeva tabela",
    blurb: "Poišči števila od 1 do 25 po vrsti. Klasična vaja pozornosti in vidnega iskanja.",
    title: "Schultejeva tabela na spletu: brezplačna vaja pozornosti",
    description:
      "Schultejeva tabela na spletu: poišči števila po vrsti v tabelah od 3×3 do 7×7 in izmeri svoj čas. Razlaga, tedenski načrt in vaje za periferni vid.",
    h1: "Schultejeva tabela na spletu",
    lead:
      "Poišči števila od 1 do 25 po vrsti, čim hitreje: izberi tabelo, pritisni »Začni« in tapkaj števila eno za drugim. Napake se štejejo, a ure ne ustavijo. Schultejeva tabela je klasika treninga pozornosti.",
    sections: [
      {
        id: "kaj-je",
        h2: "Kaj je Schultejeva tabela",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasična tabela, števila od 1 do 25" },
              { value: "3×3 – 7×7", label: "velikosti na tej strani" },
              { value: "≈ 5 min", label: "na dan je povsem dovolj" },
            ],
          },
          {
            t: "p",
            text: "Kvadrat z naključno razporejenimi števili: naloga je, da jih poiščeš v naraščajočem vrstnem redu. Tabela nosi ime nemškega psihiatra Walterja Schulteja in je prvotno služila opazovanju pozornosti: kako hitro se oseba vživi v nalogo, ali drži tempo in kdaj pride utrujenost.",
          },
          {
            t: "p",
            text: "Danes jo uporabljajo predvsem za vajo: na tečajih hitrega branja naj bi oči naučila zajeti več z enim pogledom, mnogi pa jo vzamejo kot kratko ogrevanje pozornosti pred delom ali učenjem.",
          },
        ],
      },
      {
        id: "korak-za-korakom",
        h2: "Korak za korakom",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Izberi tabelo", text: "Za začetek zadošča 3×3 ali 4×4; klasika je 5×5." },
              { title: "Pritisni »Začni«", text: "Pojavijo se števila in čas teče." },
              { title: "Tapkaj po vrsti", text: "Najprej 1, nato 2, 3 in tako naprej do zadnjega. Najdena števila zbledijo." },
              { title: "Poglej rezultat", text: "Pri zadnjem številu se ura ustavi in vidiš čas in napake." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pogled v sredini",
            text: "V tabelah s sodo stranico (4×4, 6×6) sredino označuje majhna rdeča pika, v lihih je sredina srednje polje. Pogled drži tam in naslednje število išči s perifernim vidom, namesto da prehajaš polja eno za drugim.",
          },
        ],
      },
      {
        id: "tedenski-nacrt",
        h2: "Kako vaditi: preprost tedenski načrt",
        blocks: [
          {
            t: "table",
            head: ["Dan", "Kaj delaš", "Zakaj"],
            rows: [
              ["1–2", "Dve ali tri tabele 4×4 brez naglice", "Najti ritem: sredina, pogled, vrstni red"],
              ["3–4", "Tri tabele 5×5", "Klasična velikost, prvi rekord"],
              ["5", "Ena 5×5 in ena 6×6", "Preveriti, da napredek ni naključen"],
              ["6–7", "Tri do pet tabel 5×5 kadar koli čez dan", "Primerjati jutro in večer"],
            ],
            note: "Primer, ne pravilo: rednost je pomembnejša od števila tabel.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Pogoste napake",
            text: "Loviti čas na račun natančnosti, fiksirati vsako število namesto uporabe perifernega vida in nadaljevati, čeprav utrujenost že kvari rezultat.",
          },
        ],
      },
      {
        id: "periferni-vid",
        h2: "Periferni vid: vaje za hitrejši čas",
        blocks: [
          {
            t: "ul",
            items: [
              "**Sprosti pogled.** Skakanje s polja na polje je počasno; mehak pogled v sredino pomaga ujeti števila na robovih.",
              "**Najprej preglej celo tabelo.** Preden začneš iskati 1, z očmi preleti vsa polja: del položajev si zapomniš sam od sebe.",
              "**Drži stalen tempo.** Naglica vodi do napak in iskanja že najdenih števil. Najprej natančnost, hitrost pride sama.",
              "**Ko postane lahko, preidi na večjo tabelo.** Če gre 5×5 gladko, poskusi 6×6 in 7×7.",
              "**Nehaj, dokler napreduješ.** Tri do pet tabel je dovolj; ko se čas spet začne podaljševati, je to znak za konec.",
            ],
          },
          {
            t: "p",
            text: "Če vadiš zaradi [hitrega branja](/clanki/hitro-branje), preberi tudi, kaj o njem pravi znanost: periferni vid ima meje, ki jih vaja ne premakne.",
          },
        ],
      },
      {
        id: "rdece-crna",
        h2: "Gorbovljeva rdeče-črna tabela in druge različice",
        blocks: [
          {
            t: "table",
            head: ["Različica", "Kako deluje", "Kaj doda"],
            rows: [
              ["**Črke**", "Abeceda namesto števil", "Nov vrstni red za iskanje"],
              ["**Nazaj**", "Od 25 do 1", "Razbije navado štetja naprej"],
              ["**Rdeče-črna tabela** (Gorbov-Schulte)", "Števila v dveh barvah: črna naraščajoče, rdeča padajoče, izmenično", "Preklapljanje pozornosti med dvema nalogama"],
            ],
          },
          {
            t: "p",
            text: "Gorbovljeva rdeče-črna tabela velja za veliko težjo od navadne: v glavi držiš dve štetji hkrati, kar je že samo po sebi vaja prožne pozornosti. Te različice imajo smisel šele, ko je klasična različica lahka.",
          },
        ],
      },
      {
        id: "koristi",
        h2: "Kaj Schultejeve tabele prinesejo in česa ne",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Prinesejo",
              items: ["Vse hitrejše iskanje števil v tabeli", "Kratko in pošteno ogrevanje pozornosti", "Način, da vidiš, kako spanec in utrujenost vplivata na koncentracijo"],
            },
            bad: {
              title: "Ne prinesejo (po današnjih podatkih)",
              items: ["Bistveno hitrejšega branja ob enakem razumevanju", "Boljše pozornosti v vsakdanjem življenju, zunaj tabele"],
            },
          },
          {
            t: "p",
            text: "Pregled raziskav branja kaže, da te vaje za oči ne bodo naučile brati bistveno hitreje brez izgube razumevanja. Pregled raziskav treninga možganov pa je ugotovil, da napredek ostane predvsem pri vadeni nalogi. Tabelo torej vzemi kot trening pozornosti, ne kot bližnjico do hitrega branja.",
          },
          {
            t: "cta",
            href: "/kognitivni-testi/stroopov-test",
            title: "Še ena vaja pozornosti",
            text: "Stroopov test: izberi barvo črnila, ne besede, in opazi, kako samodejno branje moti.",
            button: "Na test",
          },
          {
            t: "p",
            text: "Čisto hitrost izmeriš s [testom reakcijskega časa](/kognitivni-testi/reakcijski-cas).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kaj je Schultejeva tabela?",
        a: "Kvadratna tabela (klasično 5×5) s števili od 1 do 25 v naključnem vrstnem redu. Naloga je, da jih čim hitreje najdeš in pokažeš v naraščajočem vrstnem redu. Uporablja se za vajo pozornosti, vidnega iskanja in perifernega vida.",
      },
      {
        q: "Kaj tabela vadi?",
        a: "Predvsem vidno iskanje in vztrajno pozornost: učiš se hitro najti pravo število med podobnimi. Pogosto rečejo, da tabela širi vidno polje, a prepričljivih dokazov za to ni. Pošteneje je govoriti o vadbi prav te naloge.",
      },
      {
        q: "Kakšen čas je dober za tabelo 5×5?",
        a: "Za spletne različice skupne norme ni: čas je odvisen od naprave, velikosti tabele in načina tapkanja. Pri prvih vajah se rezultat običajno hitro izboljša, zato spremljaj svoj rekord, ne tujega.",
      },
      {
        q: "Koliko vaditi na dan?",
        a: "Nekaj tabel, približno 5 minut na dan, je povsem dovolj. Kratke redne vaje delujejo bolje kot ena dolga, ko pride utrujenost, pa se čas neha izboljševati.",
      },
      {
        q: "Ali tabela pomaga pri hitrem branju?",
        a: "Na tečajih hitrega branja jo uporabljajo, da bi oči z enim pogledom zajele več. Raziskovalci branja so skeptični: tabela sama ne pospeši branja ob enakem razumevanju. Je trening pozornosti, ne bližnjica do hitrega branja.",
      },
      {
        q: "Premikati oči ali držati pogled v sredini?",
        a: "Klasičen nasvet je, da pogled držiš blizu sredine in števila iščeš s perifernim vidom. Začni s prostim iskanjem, ko pa hitrost raste, poskusi pogled fiksirati v sredini.",
      },
      {
        q: "Kaj je rdeče-črna tabela?",
        a: "Težja različica (Gorbov-Schultejeva tabela) s števili v dveh barvah. Izmenično kažeš črna števila naraščajoče in rdeča padajoče, zato ves čas preklapljaš med dvema nalogama.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schultejeve tabele vsak dan v žepu",
      body: "Igra »Schultejeve tabele« v Brainuri raste s tabo raven za ravnjo, skupaj s še 25 kratkimi igrami za spomin, pozornost in logiko. Brez oglasov.",
    },
    updated: U,
  },
];
