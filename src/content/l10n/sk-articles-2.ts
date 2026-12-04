// Slovenské články, druhá časť (03.12.2026): pracovná pamäť, Dunning-Krugerov efekt, pomodoro technika.
// Jadrá — docs/growth/seo/pages/learn/<key>.sk.md. Fakty a zdroje ako EN.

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

export const SK_ARTICLES_2: Article[] = [
  // ───────────────────────── Pracovná pamäť ─────────────────────────
  {
    key: "working-memory",
    slug: "pracovna-pamat",
    name: "Pracovná pamäť",
    blurb: "Čo je pracovná pamäť, ako ju vysvetľuje Baddeleyho model a koľko sa do nej zmestí.",
    title: "Pracovná pamäť: čo to je, ako funguje, dá sa trénovať?",
    description:
      "Pracovná pamäť je zápisník myslenia: pár vecí udržíte pár sekúnd, kým s nimi pracujete. Baddeleyho model, kapacita a rozdiel oproti krátkodobej pamäti.",
    h1: "Pracovná pamäť: čo to je a ako funguje",
    cluster: "krátkodobá pamäť · čo je pracovná pamäť · Baddeleyho model",
    lead:
      "Pracovná pamäť je malý stôl v hlave, na ktorom držíte informáciu pár sekúnd, kým s ňou niečo robíte: počítate spamäti, sledujete pokyny navigácie, nestrácate niť rozhovoru. Zmestí sa naň málo, a predsa cez neho prechádza takmer všetko, o čom premýšľate.",
    takeaways: [
      "**Táto pamäť** drží trochu informácie pár sekúnd a umožňuje s ňou pracovať. Krátkodobá pamäť len uchováva; pracovná uchováva a spracúva.",
      "Najznámejšie vysvetlenie je **model Baddeleyho a Hitcha**: „centrálna výkonná zložka“ riadi pozornosť, oddelené sklady držia zvuky a slová, obrazy a miesta a epizodický nárazník všetko spája.",
      "Kapacita je malá: klasické číslo je **7 ± 2** prvkov, novší výskum hovorí o **asi 4** zmysluplných jednotkách.",
      "Tréning na takých úlohách zlepší práve tie úlohy. Dôkazy, že zvyšuje inteligenciu alebo školské výsledky, takmer chýbajú.",
      "Chcete si tú svoju vyskúšať? Režim „číslice odzadu“ v [teste pamäti](/kognitivne-testy/test-pamati) je na to klasická úloha.",
    ],
    sections: [
      {
        id: "co-to-je",
        h2: "Čo je pracovná pamäť? Jednoducho",
        blocks: [
          {
            t: "p",
            text: "Je to časť pamäti, ktorou myslíte. Dočítate túto vetu do konca a stále viete, ako začínala: to je pamäť pri práci. Začujete telefónne číslo a držíte ho, kým ho nevyťukáte: to tiež.",
          },
          {
            t: "p",
            text: "Pojem v dnešnom zmysle zaviedli britskí psychológovia **Alan Baddeley a Graham Hitch** v roku 1974. Ich myšlienka: mozog si veci nielen krátko pamätá, ale drží informáciu „zapnutú“, aby mohol uvažovať, rozumieť a učiť sa. Preto sa často prirovnáva k **zápisníku** alebo **pracovnej ploche**.",
          },
          { t: "h3", text: "Príklady z bežného života" },
          {
            t: "ul",
            items: [
              "**Počítanie spamäti:** aby ste vynásobili 17 štyrmi, držíte 40 a pripočítavate 28.",
              "**Recept:** pamätať si „dve vajcia, rozšľahať, potom múku“, keď máte plné ruky.",
              "**Cesta:** „druhá doľava, pri lekárni doprava“ a nezabudnúť to pred lekárňou.",
              "**Rozhovor:** držať otázku druhého, kým nedokončí vetu.",
              "**Čítanie:** sledovať dlhé súvetie a spojiť koniec so začiatkom.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Všetky príklady majú jedno spoločné: informáciu potrebujete **sekundy alebo minúty**, potom môže odísť. Čo budete potrebovať o týždeň, musí do dlhodobej pamäti.",
          },
        ],
      },
      {
        id: "baddeleyho-model",
        h2: "Ako je usporiadaná: Baddeleyho model",
        blocks: [
          {
            t: "p",
            text: "Model z roku 1974 delí systém na riadiacu časť a dva sklady. V roku 2000 pridal Baddeley štvrtú zložku, epizodický nárazník. Dodnes je to najznámejší model v učebniciach psychológie a pochádza z neho bežné vysvetlenie, prečo je kapacita taká obmedzená.",
          },
          {
            t: "table",
            caption: "Štyri zložky Baddeleyho modelu",
            head: ["Zložka", "Čo robí", "Príklad"],
            rows: [
              ["Centrálna výkonná zložka", "Riadi pozornosť, prepína medzi úlohami, rozhoduje, čo pôjde do skladu. Sama takmer nič neukladá.", "Rozhodnúť sa nepočúvať rádio, keď počítate drobné"],
              ["Fonologická slučka", "Drží zvuky a slová pár sekúnd a obnovuje ich opakovaním v duchu (vnútorný hlas).", "Šepkať si telefónne číslo"],
              ["Vizuálno-priestorový náčrtník", "Drží obrazy, tvary a miesta: zrakovú a priestorovú pamäť.", "Predstaviť si, kde stojí auto, alebo otočiť tvar v hlave"],
              ["Epizodický nárazník (od roku 2000)", "Spája zvuk, obraz a význam do jednej epizódy a tvorí most k dlhodobej pamäti.", "Vybaviť si krátku scénu: kto, kde a čo povedal"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schéma Baddeleyho modelu: hore centrálna výkonná zložka, pod ňou fonologická slučka, epizodický nárazník a vizuálno-priestorový náčrtník, dole dlhodobá pamäť",
            caption: "Baddeleyho viaczložkový model (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, со словацкими подписями: «Centrálna výkonná zložka» сверху; «Fonologická slučka», «Epizodický nárazník», «Vizuálno-priestorový náčrtník» в ряд; полоса «Dlhodobá pamäť» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Prečo také rozdelenie? Pretože sa časti navzájom rušia rôzne. Kto nahlas opakuje jedno slovo, pamätá si zoznam slov oveľa horšie, ale vzor takmer rovnako dobre. Sledovať očami pohybujúci sa bod naopak ruší priestorovú pamäť viac než slovnú. Z toho vyplýva, že **slovný** a **vizuálno-priestorový** materiál majú každý svoj sklad a nad nimi spoločného vodiča.",
          },
        ],
      },
      {
        id: "kratkodoba-pamat",
        h2: "Krátkodobá pamäť a pracovná pamäť: rozdiel",
        blocks: [
          {
            t: "p",
            text: "Tieto druhy pamäti sa často pletú. Prekrývajú sa, ale nie sú to isté. Krátkodobá pamäť slúži na **udržanie**, pracovná na **udržanie a spracovanie**, dlhodobá na **uloženie**.",
          },
          {
            t: "table",
            head: ["", "Krátkodobá", "Pracovná", "Dlhodobá"],
            rows: [
              ["Čo robí", "Krátko drží", "Drží a spracúva", "Ukladá na neskôr"],
              ["Ako dlho", "Sekundy", "Sekundy, kým informáciu držíte", "Od minút po celý život"],
              ["Koľko sa zmestí", "Málo prvkov", "Málo prvkov (asi 4 jednotky)", "Praktická hranica nenájdená"],
              ["Typická úloha", "Zopakovať 7 číslic, ako zazneli", "Zopakovať 7 číslic odzadu", "Vybaviť si, čo ste včera raňajkovali"],
            ],
            note: "Mnohí výskumníci nevidia krátkodobú pamäť ako samostatný systém, ale ako „úložnú časť“ pracovnej.",
          },
          {
            t: "cta",
            href: "/kognitivne-testy/test-pamati",
            title: "Dopredu, alebo odzadu: skúste oba režimy",
            text: "Test pamäti má číslice, číslice odzadu (presne ten „zápisník“) a tabuľku (priestor). Dve minúty, bez registrácie.",
            button: "Na test pamäti",
          },
        ],
      },
      {
        id: "kapacita",
        h2: "Kapacita: koľko sa na stôl zmestí",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "prvkov, klasický odhad Georgea Millera (1956)" },
              { value: "≈ 4", label: "jednotky, odhad Nelsona Cowana (2001)" },
            ],
          },
          {
            t: "p",
            text: "V roku 1956 si George Miller všimol, že ľudia udržia asi **sedem** prvkov, plus mínus dva: číslic, písmen alebo slov. „Magické číslo sedem“ sa stalo jednou z najcitovanejších myšlienok psychológie.",
          },
          {
            t: "p",
            text: "Neskôr sa ukázalo, že sedem je štedré. Keď prvky nesmiete opakovať v duchu ani ich zoskupovať do väčších celkov, hranica je bližšie k **trom až piatim jednotkám**; Nelson Cowan to zhrnul: asi štyri. Jednotkou je čokoľvek známe: S-T-V-S-A-V je šesť písmen, ale len dve jednotky, keď ich čítate ako STV a SAV.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Prečo zoskupovanie pomáha",
            text: "Telefónne čísla a čísla kariet sa tlačia po skupinách z dobrého dôvodu. Rozsekať dlhý rad na známe kúsky je najjednoduchší spôsob, ako na ten istý malý stôl dostať viac.",
          },
          {
            t: "p",
            text: "Ako dlho informácia vydrží? Bez opakovania **pár sekúnd**: len čo sa pozornosť presunie, obsah vybledne alebo ho vytlačí nový. Kým opakujete, drží sa.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Dá sa pracovná pamäť trénovať? A ako?",
        blocks: [
          {
            t: "p",
            text: "Tu sa populárne články a výskum rozchádzajú. Kto také úlohy trénuje, spoľahlivo sa zlepší **práve v nich**. Či sa zisk prenesie na niečo iné, je otvorená otázka.",
          },
          {
            t: "compare",
            good: {
              title: "Čo dáta potvrdzujú",
              items: [
                "Tréning zlepší skóre v trénovanej úlohe a vo veľmi podobných úlohách (blízky prenos).",
                "Techniky pomáhajú hneď: zoskupovať, opakovať v duchu, zapisovať.",
                "Pomáha uľaviť: čím menej úloh sa bije o pozornosť, tým viac miesta pre to dôležité.",
              ],
            },
            bad: {
              title: "Čo nepotvrdzujú",
              items: [
                "Že taký tréning zvyšuje inteligenciu.",
                "Že spoľahlivo zlepšuje čítanie, matematiku alebo známky (vzdialený prenos).",
                "Že účinok dlho vydrží, keď s tréningom prestanete.",
              ],
            },
          },
          {
            t: "p",
            text: "Dve metaanalýzy Moniky Melby-Lervåg a kolegov zhrnuli desiatky štúdií tréningu. Našli krátkodobé zlepšenie v podobných úlohách, ale žiadny presvedčivý prínos pre inteligenciu a ďalšie zručnosti „vzdialeného prenosu“. To zodpovedá širšej debate o tom, [ako zlepšiť pamäť a či pomáhajú logické hry](/clanky/ako-zlepsit-pamat).",
          },
          { t: "h3", text: "Ako žiť s malým „stolom“" },
          {
            t: "steps",
            items: [
              { title: "Zapisujte", text: "Zoznamy, poznámky a náčrty vytiahnu informáciu z hlavy a urobia miesto na premýšľanie." },
              { title: "Zoskupujte", text: "Spojte čísla, kroky a nápady do pár zmysluplných jednotiek namiesto mnohých malých." },
              { title: "Jedna vec naraz", text: "Pri každom prepnutí musí centrálna výkonná zložka úlohu „znova načítať“. Pomáhajú bloky sústredenej práce, napríklad [pomodoro technika](/clanky/pomodoro-technika)." },
              { title: "Opakujte v duchu", text: "Opakovanie v hlave drží fonologickú slučku „čerstvú“ počas potrebných sekúnd." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "S vekom sa postupne mení a únava aj stres ju dočasne zmenšujú. Ak vám ťažkosti s pamäťou komplikujú bežný život, poraďte sa s lekárom: hry a testy to nenahradia.",
          },
        ],
      },
      {
        id: "cvicenia",
        h2: "Cvičenia: vyskúšajte si hranice svojho „stola“",
        blocks: [
          {
            t: "p",
            text: "Cvičenia mozog neprestavajú, ale dajú vám pocítiť, aký malý ten stôl je, a trénujú sústredenie. Každé trvá pár minút.",
          },
          {
            t: "ul",
            items: [
              "**Číslice odzadu:** prezrieť si rad číslic a napísať ho obrátene. V [teste pamäti](/kognitivne-testy/test-pamati) zvoľte režim „odzadu“.",
              "**Miesta v tabuľke:** zapamätať si, ktoré políčka sa rozsvietili a v akom poradí. To robí režim tabuľky toho istého testu a na rovnakej myšlienke stojí hra „Pamäťová matica“ v aplikácii Brainura.",
              "**Neviditeľný objekt:** v hre „Mucha“ sledujete pohyby v predstave bez toho, aby ste ich videli.",
              "**Udržať pravidlo proti interferencii:** v [Stroopovom teste](/kognitivne-testy/stroopov-test) musíte povedať farbu, zatiaľ čo sa slovo derie na čítanie.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Čo je pracovná pamäť, jednoducho povedané?",
        a: "Zápisník v hlave: pár vecí, ktoré práve držíte, aby ste ich použili, napríklad číslo, ktoré sčítavate, alebo cestu, ktorú sledujete.",
      },
      {
        q: "Je pracovná pamäť to isté ako krátkodobá pamäť?",
        a: "Nie celkom. Krátkodobá pamäť informáciu krátko drží, pracovná ju drží a umožňuje s ňou pracovať. Mnohí výskumníci vidia prvú ako súčasť druhej.",
      },
      {
        q: "Aká je normálna kapacita?",
        a: "U väčšiny dospelých sa zmestia asi štyri zmysluplné jednotky, keď nesmú opakovať v duchu ani zoskupovať. Staré „sedem plus mínus dva“ je príliš vysoko. Pri číslicach odzadu väčšina dospelých zvládne 4 až 6.",
      },
      {
        q: "Čo hovorí pracovná pamäť o inteligencii?",
        a: "Súvisia spolu: ľudia s väčšou pracovnou pamäťou majú v priemere aj vyššie skóre v testoch inteligencie. Tréning na takých úlohách však podľa metaanalýz inteligenciu nezvyšuje.",
      },
      {
        q: "Dá sa trénovať?",
        a: "V konkrétnych úlohách áno: tréningom skóre rastie. Že by zvyšoval inteligenciu alebo školské výsledky, metaanalýzy takmer nenachádzajú. V bežnom živote pomôže viac zapisovať, zoskupovať a robiť jednu vec naraz.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitivne-testy/test-pamati", title: "Test pamäti", body: "Číslice, číslice odzadu a tabuľka: zistite svoj pamäťový rozsah." },
      { href: "/clanky/ako-zlepsit-pamat", title: "Ako zlepšiť pamäť", body: "Čo výskum tréningu mozgu naozaj ukazuje." },
      { href: "/clanky/pomodoro-technika", title: "Pomodoro technika", body: "Časovač a bloky sústredenej práce: menej prepínania." },
    ],
    published: "2026-12-03",
  },
  // ───────────────────────── Dunning-Krugerov efekt ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-krugerov-efekt",
    name: "Dunning-Krugerov efekt",
    blurb: "Prečo bývajú začiatočníci príliš sebaistí a prečo niektorí výskumníci považujú efekt za štatistický klam.",
    title: "Dunning-Krugerov efekt: vysvetlenie, graf a kritika",
    description:
      "Dunning-Krugerov efekt jednoducho: štúdia z roku 1999, skutočný graf verzus „vrchol hlúposti“, kritika a minitest, ktorý si môžete urobiť.",
    h1: "Dunning-Krugerov efekt: čo to je a či naozaj existuje",
    cluster: "dunning kruger · vrchol hlúposti · sebahodnotenie",
    lead:
      "Dunning-Krugerov efekt opisuje pozorovanie, že ľudia s najslabšími výsledkami v nejakej úlohe ich často preceňujú, zatiaľ čo tí najlepší ich trochu podceňujú. David Dunning a Justin Kruger ho opísali v štúdii z roku 1999 a je zároveň veľmi slávny aj veľmi sporný.",
    takeaways: [
      "Jednoducho: **čím menej o niečom viete, tým horšie vidíte, ako málo viete**, pretože výkon hodnotíte tou istou zručnosťou, akou ho podávate.",
      "V štúdii z roku 1999 bola najslabšia štvrtina v priemere okolo **12. percentilu**, ale sama sa odhadla okolo **62.**",
      "Slávna krivka s „**vrcholom hlúposti**“ a „údolím zúfalstva“ **z výskumu nepochádza**. Skutočný graf je jednoduchší.",
      "Niektorí výskumníci považujú jav **z veľkej časti za štatistický artefakt**, iní nachádzajú skutočný, ale menší účinok. Zhodujú sa v jednom: zvyčajne sa zveličuje.",
      "Vyskúšajte [minitest nižšie](#autotest): najprv odhadnite skóre, potom porovnajte.",
    ],
    sections: [
      {
        id: "co-to-je",
        h2: "Čo je Dunning-Krugerov efekt? Jednoducho",
        blocks: [
          {
            t: "p",
            text: "Jednoducho povedané je to **skreslenie v sebahodnotení**, zvláštna forma preceňovania seba samého. Komu zručnosť chýba, odhaduje svoj výsledok často nad priemer. Autori to vysvetlili „dvojitým bremenom“: vedomosti potrebné na to, aby ste úlohu zvládli dobre, sú tie isté, ktoré potrebujete, aby ste si všimli, že ju zvládate zle.",
          },
          {
            t: "p",
            text: "Nejde o inteligenciu všeobecne, ani o „hlupákov, ktorí sa majú za múdrych“. Každý z nás je vo väčšine vecí začiatočník. Jav opisuje, ako sa ktokoľvek môže mýliť sám v sebe tam, kde má málo skúseností. Ďalej sa dočítate aj to, čo s tým robiť.",
          },
          {
            t: "quote",
            text: "Nevedomosť častejšie plodí sebadôveru než vedomosti.",
            cite: "Charles Darwin, „O pôvode človeka“ (1871): touto vetou začína článok Krugera a Dunninga",
          },
          { t: "h3", text: "Príklady zo života" },
          {
            t: "ul",
            items: [
              "**Čerstvý vodič** sa po pár týždňoch cíti celkom isto: ešte nestretol situácie, ktoré by ukázali opak.",
              "**Kto sa práve naučil šach**, porazí priateľov a čaká výhry v klube, kde sa ukáže, koľko toho nevidel.",
              "**V prvom mesiaci v novej práci** vyzerá vlastná správa výborne; skúsená kolegyňa vidí medzery, ktoré nováčik ešte vidieť nemohol.",
              "**Druhá strana:** odborníkovi sa úloha zdá ľahká pre všetkých, takže sa zaradí len kúsok nad priemer.",
            ],
          },
        ],
      },
      {
        id: "studia",
        h2: "Odkiaľ sa vzal: štúdia z roku 1999",
        blocks: [
          {
            t: "p",
            text: "V roku 1999 publikovali Justin Kruger a David Dunning z Cornellovej univerzity článok „Unskilled and Unaware of It“ („Neschopní a nevedia o tom“). V štyroch štúdiách riešili študenti testy z **humoru, logiky a anglickej gramatiky** a potom odhadovali, ako si viedli v porovnaní s ostatnými.",
          },
          {
            t: "p",
            text: "Podľa Dunninga nápad vzišiel zo správy z roku 1995: bankový lupič si natrel tvár citrónovou šťavou v presvedčení, že ho kamery neuvidia. Príbeh je pôsobivý, ale výskum sa týka obyčajných študentov a obyčajných testov.",
          },
          {
            t: "bars",
            title: "Najslabšia štvrtina u Krugera a Dunninga (1999)",
            unit: "percentil",
            items: [
              { label: "Ich skutočný výsledok", value: 12 },
              { label: "Kam sa sami zaradili", value: 62, highlight: true },
            ],
            note: "Priemer štúdií, ako ho uvádza abstrakt článku. Najlepší naopak svoju pozíciu trochu podcenili.",
          },
          {
            t: "p",
            text: "V jednom z experimentov krátky tréning logiky zlepšil u najslabších účastníkov výsledok aj presnosť sebahodnotenia. To je hlavný argument autorov, že preceňovanie pramenilo z nedostatku zručnosti, nie z túžby vyzerať dobre.",
          },
        ],
      },
      {
        id: "graf",
        h2: "Dunning-Krugerov efekt graf: skutočný a „vrchol hlúposti“",
        blocks: [
          {
            t: "p",
            text: "Keď hľadáte „dunning kruger graf“, nájdete efektnú krivku: sebadôvera vystrelí na „vrchol hlúposti“, zrúti sa do „údolia zúfalstva“ a pomaly stúpa k odbornosti. Pekný obraz učenia, ale **výskum zistil niečo iné**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Výskum ukázal, že sebadôvera najprv prudko rastie a potom sa zrúti.",
                fact: "Každý bol meraný raz. Graf ukazuje dve čiary cez štyri skupiny zručnosti: skutočný výsledok rastie strmo, sebahodnotenie mierne. Čiary sa pretínajú; žiadna hora ani údolie.",
              },
              {
                myth: "Začiatočníci si myslia, že sú lepší než odborníci.",
                fact: "Najslabší sa zaradili nad priemer, ale stále nižšie, než kam sa zaradili najsilnejší.",
              },
              {
                myth: "Jav dokazuje, že sebavedomí ľudia sú neschopní.",
                fact: "Opisuje sklon v skupinách, nie pravidlo pre jednotlivcov. Mnohí sebavedomí ľudia sú schopní a mnohí začiatočníci skromní.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dve čiary cez štyri kvartily: skutočný percentil rastie strmo z asi 12 na 86, sebahodnotenie mierne z asi 60 na 75",
            caption: "Tvar pôvodného grafu: skutočný výsledok a sebahodnotenie podľa štvrtín zručnosti.",
            brief: "Тот же график, что в EN, со словацкими подписями: ось X — «Najslabšia štvrtina», «2.», «3.», «Najsilnejšia štvrtina»; линии «Skutočný výsledok» и «Sebahodnotenie». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existuje",
        h2: "Existuje ten jav naozaj?",
        blocks: [
          {
            t: "p",
            text: "To je najdôležitejšia otázka a poctivá odpoveď znie: **čiastočne, a je menší, než sa zvyčajne tvrdí**.",
          },
          { t: "h3", text: "Argument „hlavne štatistika“" },
          {
            t: "p",
            text: "V rokoch 2016 a 2017 použili Edward Nuhfer a kolegovia namiesto skutočných sebahodnotení **náhodné čísla**. Zakreslený ako v roku 1999 dal čistý šum veľmi podobný obraz: slabá skupina „preceňuje“, silná „podceňuje“. Stačia dva bežné javy: regresia k priemeru (extrémne výsledky sú sčasti náhoda) a zvyk takmer všetkých zaradiť sa kúsok nad priemer.",
          },
          {
            t: "p",
            text: "V roku 2020 overili Gilles Gignac a Marcin Zajenkowski hypotézu metódami, ktoré sa tejto pasci vyhýbajú, na dátach z testov inteligencie. Ich záver: účinok je **z veľkej časti** artefakt, skutočná časť je nanajvýš malá.",
          },
          { t: "h3", text: "Argument „niečo skutočné zostáva“" },
          {
            t: "p",
            text: "V roku 2021 zozbierali Rachel Jansen, Anna Rafferty a Tom Griffiths nové dáta z testov gramatiky a logiky a postavili model, ktorý počíta so šumom aj so zvykom „som nad priemerom“. Tieto dva dôvody nestačili: najslabší sa **navyše menej riadili signálmi** o tom, ako si viedli.",
          },
          {
            t: "compare",
            good: {
              title: "Čo sa potvrdzuje",
              items: [
                "Ľudia všeobecne odhadujú svoje výsledky nepresne.",
                "U najslabších je sebahodnotenie v priemere príliš vysoké.",
                "Spätná väzba a učenie robia sebahodnotenie presnejším.",
              ],
            },
            bad: {
              title: "Čo nie",
              items: [
                "Efektná krivka s „vrcholom hlúposti“.",
                "Že najmenej schopní sú najsebavedomejší.",
                "Lepiť nálepky na jednotlivých ľudí.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Odhadnite svoje schopnosti: minitest",
        blocks: [
          {
            t: "p",
            text: "Skupinový jav sa na jednom človeku napodobniť nedá, ale myšlienku pocítiť môžete: dojem „išlo to dobre“ sa s výsledkom nemusí kryť. Odhad urobte skôr, než uvidíte prvú otázku.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "v-praci",
        h2: "Sebahodnotenie v práci: ako sa nechytiť do pasce",
        blocks: [
          {
            t: "p",
            text: "Ako nezameniť sebadôveru za schopnosť? Pri pohovoroch a v práci sa tento jav rád hľadá u druhých, ale užitočnejšie je hľadať ho u seba. Sebahodnotenie uchádzačov alebo kolegov je lepšie porovnať s praktickou úlohou než s istotou, ktorú vyžarujú: istota a schopnosť spolu súvisia slabšie, než by sa zdalo.",
          },
          {
            t: "steps",
            items: [
              { title: "Porovnávajte s niečím zvonku", text: "Čísla, termíny, druhý názor. Pocit istoty je informácia, nie dôkaz." },
              { title: "Žiadajte konkrétnu spätnú väzbu", text: "„Čo by ste zmenili?“ prinesie viac než „Tak čo, bolo to dobré?“." },
              { title: "Najprv základy, potom úsudok", text: "Už krátky tréning logiky spresnil v roku 1999 sebahodnotenie účastníkov." },
              { title: "Myslite aj na opačnú pascu", text: "Schopní ľudia sa často podceňujú. Cítiť sa ako podvodník napriek dobrým výsledkom je syndróm podvodníka: iný jav." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Je to len jedno zo slepých miest myslenia. Ďalšie si vyskúšate v [Stroopovom teste](/kognitivne-testy/stroopov-test): znalosť triku nezabráni tomu, aby vás slovo zdržalo.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Čo znamená Dunning-Krugerov efekt, jednoducho?",
        a: "Kto o niečom zatiaľ vie málo, často sa preceňuje, aj preto, že chyby si všimnete len tou istou zručnosťou, s ktorou sa im vyhýbate.",
      },
      {
        q: "Aký je príklad z bežného života?",
        a: "Čerstvý vodič, ktorý sa po pár týždňoch cíti ako majster volantu; začínajúci šachista, ktorý si je istý výhrou v klube; nový kolega hrdý na správu plnú medzier, ktoré ešte nevidí. Je to sklon v skupinách, nie diagnóza ani dôvod na nálepky.",
      },
      {
        q: "Existuje dunning kruger efekt naozaj?",
        a: "Čiastočne. Simulácie ukazujú, že klasický obraz vzniká z veľkej časti zo štatistického šumu a zo zvyku radiť sa nad priemer. Niektoré štúdie napriek tomu u najslabších nachádzajú menší skutočný účinok.",
      },
      {
        q: "Existuje „vrchol hlúposti“?",
        a: "Nie. Je to populárna ilustrácia, nie výsledok štúdie z roku 1999: každý bol meraný raz a graf nemá žiadnu horu ani údolie.",
      },
      {
        q: "Je „syndróm Dunninga-Krugera“ choroba?",
        a: "Nie. Slovo „syndróm“ sa v populárnych textoch používa, ale nejde o diagnózu ani poruchu: je to sklon v sebahodnotení pozorovaný v skupinách.",
      },
      {
        q: "Čo sa s tým dá robiť?",
        a: "Porovnávať pocit „išlo to dobre“ s objektívnym výsledkom, žiadať konkrétnu spätnú väzbu a najprv sa naučiť základy, než začnete hodnotiť vlastnú prácu.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitivne-testy/stroopov-test", title: "Stroopov test", body: "Ako automatické čítanie premôže zámer." },
      { href: "/clanky/ako-zlepsit-pamat", title: "Ako zlepšiť pamäť", body: "Ďalšie populárne tvrdenie porovnané s dátami." },
      { href: "/clanky/pracovna-pamat", title: "Pracovná pamäť", body: "Malý zápisník, ktorým prechádza každá myšlienka." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Pomodoro technika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-technika",
    name: "Pomodoro technika",
    blurb: "Pomodoro timer online zadarmo a ako technika funguje: kroky, učenie, výskum prestávok.",
    title: "Pomodoro technika: pomodoro timer online a návod",
    description:
      "Pomodoro timer zadarmo bez registrácie: 25 minút práce, 5 minút pauza, po 4 kolách dlhá pauza. Ako pomodoro technika funguje, učenie a pre koho nie je.",
    h1: "Pomodoro technika a pomodoro timer",
    cluster: "pomodoro timer · metóda pomodoro · pomodoro technika učenia",
    lead:
      "Stlačte „Štart“ a 25 minút sa venujte jednej veci. Keď časovač zazvoní, 5 minút pauza. Po štyroch kolách sa pauza predĺži. To je celá pomodoro technika; časovač nižšie počíta za vás, zadarmo a bez registrácie.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metóda pomodoro** delí prácu na **25-minútové bloky** („pomodorá“) s **5-minútovými pauzami** a každé štyri bloky na **pauzu 15–30 minút**.",
      "Vymyslel ju **Francesco Cirillo** koncom 80. rokov: ako študent si meral učenie kuchynskou minútkou v tvare paradajky.",
      "Funguje hlavne takto: ľahšie začnete, pozornosť je lepšie chránená pred rozptýlením a pauzy prichádzajú skôr, než príde vyčerpanie.",
      "Priamy výskum samotnej techniky je vzácny, ale výskum prestávok myšlienku podporuje: krátke plánované pauzy pomáhajú udržať pozornosť a menej sa unaviť.",
      "25 minút je východiskový bod, nie pravidlo. Dĺžku zmeníte v nastaveniach časovača.",
    ],
    sections: [
      {
        id: "co-to-je",
        h2: "Čo je pomodoro technika",
        blocks: [
          {
            t: "p",
            text: "Je to **metóda riadenia času** postavená na krátkych blokoch sústredenej práce s časovačom. Namiesto neurčitého „celý deň na správe“ dáte jeden sľub: 25 minút, a len táto úloha.",
          },
          {
            t: "steps",
            items: [
              { title: "Vyberte úlohu", text: "Rozhodnite, na čo je toto pomodoro. Jedna vec, dosť malá, aby ste mohli hneď začať." },
              { title: "Pracujte 25 minút", text: "Spustite časovač a nenechajte sa vyrušiť, kým nezazvoní. Ak vám napadne niečo iné, zapíšte si to a vráťte sa k úlohe." },
              { title: "5 minút pauza", text: "Vstaňte, ponaťahujte sa, pozrite sa z okna, napite sa vody. Najlepšie mimo obrazovky." },
              { title: "Každé štyri pomodorá dlhá pauza", text: "15 až 30 minút. Potom nové kolo." },
            ],
          },
          { t: "h3", text: "Čo znamená „pomodoro“?" },
          {
            t: "p",
            text: "Pomodoro je po taliansky **paradajka**. Francesco Cirillo metódu vymyslel koncom 80. rokov ako študent v Taliansku. Aby sa prinútil k učeniu, natočil kuchynskú minútku v tvare paradajky a sľúbil si, že do zazvonenia nepovolí. Názov prilipol k metóde aj ku každému 25-minútovému bloku, a preto celý svet hovorí po taliansky „pomodoro“.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Ako používať pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Štart / Pauza** spustí aktuálny blok. Čas vidno aj v karte prehliadača, takže môžete prejsť do pracovného okna.",
              "**Preskočiť** prejde na ďalší blok, **Resetovať** začne aktuálny znova.",
              "V **nastaveniach** zmeníte dĺžku práce, krátkej a dlhej pauzy a počet pomodor pred dlhou pauzou (napríklad 50/10).",
              "Na konci bloku zaznie pokojný signál. Bodky pod hodinami ukazujú, kde v kole ste, počítadlo dnešné pomodorá.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Karta môže zostať na pozadí: časovač počíta od času konca, nie po skokoch, takže sa neoneskoruje, ani keď je karta skrytá.",
          },
        ],
      },
      {
        id: "preco-funguje",
        h2: "Je táto metóda dobrá? Prečo funguje",
        blocks: [
          {
            t: "p",
            text: "Výskumu samotnej techniky je prekvapivo málo. Každá jej časť však rieši známy problém pozornosti: preto sa často berie ako jednoduchý liek na prokrastináciu.",
          },
          {
            t: "table",
            head: ["Problém", "Čo metóda robí"],
            rows: [
              ["Začať veľkú úlohu je ťažké", "25 minút je malý, konkrétny sľub; začať je ľahšie než „dokončiť správu“."],
              ["Neustále rozptýlenie", "Čo rozptyľuje, si zapíšete na neskôr, namiesto toho, aby ste to urobili hneď: pozornosť zostane pri jednej úlohe."],
              ["Pozornosť časom klesá", "Pauzy prichádzajú podľa plánu, skôr než vyčerpanie, nie po ňom."],
              ["Prepínanie medzi úlohami", "Jedna úloha na pomodoro: menej drahých prepnutí. Každé prepnutie núti [pracovnú pamäť](/clanky/pracovna-pamat) úlohu znova načítať."],
              ["Čas nepozorovane uteká", "Počet pomodor ukáže, ako dlho veci skutočne trvajú, a plánovanie je ľahšie."],
            ],
          },
          { t: "h3", text: "Čo hovorí výskum prestávok" },
          {
            t: "p",
            text: "V štúdii z roku 2011 dali Atsunori Ariga a Alejandro Lleras skupine ľudí jednotvárnu 50-minútovú úlohu vyžadujúcu stálu pozornosť. Zvyčajne výkon počas takého času klesá. U tých, kto dvakrát za sedenie krátko prešli k inej úlohe, **neklesol**. Vysvetlenie autorov: krátka pauza dovolí mozgu cieľ „reštartovať“ a pozornosť sa neopotrebuje.",
          },
          {
            t: "p",
            text: "V štúdii z roku 2023 porovnala Felicitas Biwer s kolegami **pevné pauzy** ako pri metóde pomodoro s pauzami, ktoré si študenti brali, kedy chceli. S pevnými pauzami študenti uvádzali **menej únavy, viac sústredenia a viac motivácie** a urobili približne rovnako práce.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Dáta teda podporujú všeobecnú myšlienku, krátke a pravidelné pauzy, nie presné čísla. V 25. minúte sa nič magické nedeje.",
          },
        ],
      },
      {
        id: "ucenie",
        h2: "Pomodoro technika učenia: ako sa učiť po blokoch",
        blocks: [
          {
            t: "p",
            text: "Ako sa učiť metódou pomodoro? Prví ju skúšali študenti a na učenie sa hodí: sedíte dlho, všetko rozptyľuje a najťažšie je začať. Nesľubujeme, že „sa naučíte dvakrát rýchlejšie“: technika porozumenie nezrýchli, ale pomôže častejšie začať a menej sa túlať myšlienkami.",
          },
          {
            t: "ul",
            items: [
              "**Plánujte v pomodorách:** „dve pomodorá na tretiu kapitolu, jedno na príklady“ sa drží ľahšie než „opakovať biológiu“.",
              "**Aspoň jedno pomodoro na skúšanie sa.** Odpovedať na otázky spamäti pomáha pamäti viac než znova čítať.",
              "**V pauze naozaj odpočívajte.** Feed v telefóne je pre mozog tiež práca; krátka prechádzka alebo pohár vody „reštartujú“ lepšie.",
              "**Rozložte pomodorá jedného predmetu do niekoľkých dní**, namiesto toho, aby ste ich napchali do jedného večera.",
              "**Na tých 25 minút telefón do inej miestnosti.** Najjednoduchšie pravidlo proti rozptýleniu, ktoré funguje.",
            ],
          },
          {
            t: "p",
            text: "Koľko pomodor denne? Pevné číslo neexistuje: mnohí ich pri práci hlavou zvládnu 6–10 za deň, ale začnite s niekoľkými a sledujte, koľko ich dáte bez poklesu kvality.",
          },
        ],
      },
      {
        id: "v-praci",
        h2: "Pomodoro v práci",
        blocks: [
          {
            t: "p",
            text: "V práci je najväčším nepriateľom vyrušenie: správy, telefonáty, „len rýchla otázka“. Bežiace pomodoro je legitímny dôvod odpovedať o chvíľu neskôr.",
          },
          {
            t: "compare",
            good: {
              title: "Hodí sa na",
              items: [
                "Texty, kód, analýzy, návrhy: hlbokú prácu na jednej úlohe.",
                "Veci, ktoré stále odkladáte.",
                "Spojené drobnosti: jedno pomodoro na všetky e-maily.",
              ],
            },
            bad: {
              title: "Nehodí sa na",
              items: [
                "Prácu, ktorá sa z vyrušení skladá (zákaznícka podpora, pohotovosť).",
                "Hlbokú prácu, ktorá beží hodinu aj dlhšie: možno sa hodí dlhší blok.",
                "Porady a tímovú prácu.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro, alebo časové bloky v kalendári? Jedno nevylučuje druhé. Bloky určujú, **čo** budete robiť v ktorej časti dňa, pomodorá, **ako** budete pracovať vnútri bloku.",
          },
        ],
      },
      {
        id: "chyby",
        h2: "Časté chyby a ako techniku prispôsobiť",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Musí to byť presne 25 minút.", fact: "25/5 je Cirillov štandard. Mnohým ľuďom sedí lepšie 50/10 alebo 15/3. Dôležitý je pevný blok a skutočná pauza." },
              { myth: "Vynechať pauzu ušetrí čas.", fact: "Pauzy sú súčasťou metódy. Bez nich sa pozornosť rozmaže už v druhej hodine." },
              { myth: "Prerušené pomodoro sa tiež počíta.", fact: "V pôvodnej metóde sa prerušené pomodoro nepočíta: začínate znova. Počítadlo ukazuje váš skutočný čas sústredenia." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Občas sa objavuje otázka, či tento prístup pomáha pri ADHD. Mnohým ľuďom bloky s časovačom vyhovujú, ale otázky okolo ADHD je najlepšie prebrať s odborníkom.",
          },
          {
            t: "cta",
            href: "/kognitivne-testy/schulteho-tabulka",
            title: "Rozohrejte pozornosť",
            text: "Minúta so Schulteho tabuľkou je dobrý spôsob, ako sa pred prvým pomodorom dostať do pracovného režimu.",
            button: "Na Schulteho tabuľku",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Prečo práve 25 minút?",
        a: "Tak to stanovil Francesco Cirillo: dosť dlho na to, aby ste sa pohli ďalej, dosť krátko, aby sa ľahko začínalo. Žiadny výskum nedokazuje, že 25 minút je ideál: prispôsobte si dĺžku.",
      },
      {
        q: "Koľko pomodor denne?",
        a: "Pevné číslo neexistuje. Mnohí sa pri práci hlavou dostanú na 6 až 10 pomodor denne; začnite s niekoľkými a sledujte, koľko ich zvládnete bez poklesu kvality.",
      },
      {
        q: "Čo robiť v 5-minútovej pauze?",
        a: "To, čo obnoví pozornosť: vstať, ponaťahovať sa, prejsť sa, napiť sa vody, pozrieť sa do diaľky. Začať novú úlohu alebo sa ponoriť do správ nie je dobrý nápad.",
      },
      {
        q: "Čo keď vás uprostred pomodora niekto vyruší?",
        a: "Ak to počká, zapíšte si to a vráťte sa k úlohe. Ak nie, zastavte pomodoro, vybavte to a začnite nové.",
      },
      {
        q: "Aký pomodoro timer je najlepší?",
        a: "Taký, ktorý nerozptyľuje: jedno kliknutie na štart, pokojný signál a nastaviteľné časy. Časovač na tejto stránke robí presne to, zadarmo a bez účtu.",
      },
      {
        q: "Funguje tento časovač bez internetu?",
        a: "Áno. Len čo sa stránka otvorí, beží v karte prehliadača bez účtu. Nastavenia a dnešné počítadlo zostávajú len vo vašom prehliadači.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitivne-testy/schulteho-tabulka", title: "Schulteho tabuľka", body: "Nájdite čísla poporiadku bez toho, aby ste pohľad odtrhli od stredu." },
      { href: "/logicke-hry/bourdonov-test", title: "Bourdonov test", body: "Nájdite a spočítajte cieľové znaky: klasika vytrvalej pozornosti." },
      { href: "/clanky/pracovna-pamat", title: "Pracovná pamäť", body: "Prečo prepínanie medzi úlohami uberá pozornosť." },
    ],
    published: "2026-12-03",
  },
];
