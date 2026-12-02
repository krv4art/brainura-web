// České články, druhá část (02.12.2026): pracovní paměť, Dunning-Krugerův efekt, pomodoro technika.
// Jádra — docs/growth/seo/pages/learn/<key>.cs.md. Fakta a zdroje jako EN.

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


export const CS_ARTICLES_2: Article[] = [
  // ───────────────────────── Pracovní paměť ─────────────────────────
  {
    key: "working-memory",
    slug: "pracovni-pamet",
    name: "Pracovní paměť",
    blurb: "Co je pracovní paměť, jak ji vysvětluje Baddeleyho model a kolik se do ní vejde.",
    title: "Pracovní paměť: co to je, jak funguje, dá se trénovat?",
    description:
      "Pracovní paměť je zápisník myšlení: pár věcí udržíte pár sekund, zatímco s nimi pracujete. Baddeleyho model, kapacita a rozdíl oproti krátkodobé paměti.",
    h1: "Pracovní paměť: co to je a jak funguje",
    cluster: "pracovní paměť · co je pracovní paměť · krátkodobá paměť · Baddeleyho model",
    lead:
      "Pracovní paměť je malý stůl v hlavě, na kterém držíte informaci pár sekund, zatímco s ní něco děláte: počítáte zpaměti, sledujete pokyny navigace, neztrácíte nit rozhovoru. Vejde se na něj málo, a přesto přes něj prochází skoro všechno, o čem přemýšlíte.",
    takeaways: [
      "**Tato paměť** drží trochu informace pár sekund a umožňuje s ní pracovat. Krátkodobá paměť jen uchovává; pracovní uchovává a zpracovává.",
      "Nejznámější vysvětlení je **model Baddeleyho a Hitche**: „centrální výkonnostní složka“ řídí pozornost, oddělené sklady drží zvuky a slova, obrazy a místa a epizodický nárazník vše spojuje.",
      "Kapacita je malá: klasické číslo je **7 ± 2** prvků, novější výzkum mluví o **asi 4** smysluplných jednotkách.",
      "Trénink na takových úlohách zlepší právě ty úlohy. Důkazy, že zvyšuje inteligenci nebo školní výsledky, téměř chybějí.",
      "Chcete si tu svou vyzkoušet? Režim „číslice pozpátku“ v [testu paměti](/kognitivni-testy/test-pameti) je k tomu klasická úloha.",
    ],
    sections: [
      {
        id: "co-to-je",
        h2: "Co je pracovní paměť? Jednoduše",
        blocks: [
          {
            t: "p",
            text: "Je to část paměti, kterou myslíte. Dočtete tuto větu do konce a pořád víte, jak začínala: to je pracovní paměť při práci. Uslyšíte telefonní číslo a držíte ho, dokud ho nevyťukáte: to také.",
          },
          {
            t: "p",
            text: "Pojem v dnešním smyslu zavedli britští psychologové **Alan Baddeley a Graham Hitch** v roce 1974. Jejich myšlenka: mozek si věci nejen krátce pamatuje, ale drží informaci „zapnutou“, aby mohl uvažovat, rozumět a učit se. Proto se často přirovnává k **zápisníku** nebo **pracovní ploše**.",
          },
          { t: "h3", text: "Příklady z běžného života" },
          {
            t: "ul",
            items: [
              "**Počítání zpaměti:** abyste vynásobili 17 čtyřmi, držíte 40 a přičítáte 28.",
              "**Recept:** pamatovat si „dvě vejce, rozšlehat, pak mouku“, když máte plné ruce.",
              "**Cesta:** „druhá doleva, u lékárny doprava“ a nezapomenout to před lékárnou.",
              "**Rozhovor:** držet otázku druhého, dokud nedokončí větu.",
              "**Čtení:** sledovat dlouhé souvětí a spojit konec se začátkem.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Všechny příklady mají jedno společné: informaci potřebujete **sekundy nebo minuty**, pak může odejít. Co budete potřebovat za týden, musí do dlouhodobé paměti.",
          },
        ],
      },
      {
        id: "baddeleyho-model",
        h2: "Jak je uspořádaná: Baddeleyho model pracovní paměti",
        blocks: [
          {
            t: "p",
            text: "Model z roku 1974 dělí systém na řídicí část a dva sklady. V roce 2000 přidal Baddeley čtvrtou složku, epizodický nárazník. Dodnes je to nejznámější model v učebnicích psychologie a pochází z něj běžné vysvětlení, proč je kapacita tak omezená.",
          },
          {
            t: "table",
            caption: "Čtyři složky Baddeleyho modelu",
            head: ["Složka", "Co dělá", "Příklad"],
            rows: [
              ["Centrální výkonnostní složka", "Řídí pozornost, přepíná mezi úlohami, rozhoduje, co půjde do skladu. Sama skoro nic neukládá.", "Rozhodnout se neposlouchat rádio, když počítáte drobné"],
              ["Fonologická smyčka", "Drží zvuky a slova pár sekund a obnovuje je opakováním v duchu (vnitřní hlas).", "Šeptat si telefonní číslo"],
              ["Vizuoprostorový náčrtník", "Drží obrazy, tvary a místa: zrakovou a prostorovou paměť.", "Představit si, kde stojí auto, nebo otočit tvar v hlavě"],
              ["Epizodický nárazník (od roku 2000)", "Spojuje zvuk, obraz a význam do jedné epizody a tvoří most k dlouhodobé paměti.", "Vybavit si krátkou scénu: kdo, kde a co řekl"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schéma Baddeleyho modelu: nahoře centrální výkonnostní složka, pod ní fonologická smyčka, epizodický nárazník a vizuoprostorový náčrtník, dole dlouhodobá paměť",
            caption: "Baddeleyho vícesložkový model (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с чешскими подписями: «Centrální výkonnostní složka» сверху; «Fonologická smyčka», «Epizodický nárazník», «Vizuoprostorový náčrtník» в ряд; полоса «Dlouhodobá paměť» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Proč takové rozdělení? Protože se části navzájem ruší různě. Kdo nahlas opakuje jedno slovo, pamatuje si seznam slov mnohem hůř, ale vzor skoro stejně dobře. Sledovat očima pohybující se bod naopak ruší prostorovou paměť víc než slovní. Z toho plyne, že **slovní** a **vizuoprostorový** materiál mají každý svůj sklad a nad nimi společného řidiče.",
          },
        ],
      },
      {
        id: "kratkodoba-pamet",
        h2: "Krátkodobá paměť a pracovní paměť: rozdíl",
        blocks: [
          {
            t: "p",
            text: "Tyto druhy paměti se často pletou. Překrývají se, ale nejsou totéž. Krátkodobá paměť slouží k **udržení**, pracovní k **udržení a zpracování**, dlouhodobá k **uložení**.",
          },
          {
            t: "table",
            head: ["", "Krátkodobá paměť", "Pracovní paměť", "Dlouhodobá paměť"],
            rows: [
              ["Co dělá", "Krátce drží", "Drží a zpracovává", "Ukládá na později"],
              ["Jak dlouho", "Sekundy", "Sekundy, dokud informaci držíte", "Od minut po celý život"],
              ["Kolik se vejde", "Málo prvků", "Málo prvků (asi 4 jednotky)", "Praktická hranice nenalezena"],
              ["Typická úloha", "Zopakovat 7 číslic, jak zazněly", "Zopakovat 7 číslic pozpátku", "Vybavit si, co jste včera snídali"],
            ],
            note: "Mnoho výzkumníků nevidí krátkodobou paměť jako samostatný systém, ale jako „úložnou část“ pracovní paměti.",
          },
          {
            t: "cta",
            href: "/kognitivni-testy/test-pameti",
            title: "Popředu, nebo pozpátku: zkuste oba režimy",
            text: "Test paměti má číslice, číslice pozpátku (přesně ten „zápisník“) a tabulku (prostor). Dvě minuty, bez registrace.",
            button: "Na test paměti",
          },
        ],
      },
      {
        id: "kapacita",
        h2: "Kapacita: kolik se na stůl vejde",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "prvků, klasický odhad George Millera (1956)" },
              { value: "≈ 4", label: "jednotky, odhad Nelsona Cowana (2001)" },
            ],
          },
          {
            t: "p",
            text: "V roce 1956 si George Miller všiml, že lidé udrží asi **sedm** prvků, plus minus dva: číslic, písmen nebo slov. „Magické číslo sedm“ se stalo jednou z nejcitovanějších myšlenek psychologie.",
          },
          {
            t: "p",
            text: "Později se ukázalo, že sedm je štědré. Když prvky nesmíte opakovat v duchu ani je seskupovat do větších celků, hranice je blíž **třem až pěti jednotkám**; Nelson Cowan to shrnul: asi čtyři. Jednotkou je cokoli známého: Č-T-Č-E-Z je pět písmen, ale jen dvě jednotky, když je čtete jako ČT a ČEZ.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Proč seskupování pomáhá",
            text: "Telefonní čísla a čísla karet se tisknou po skupinách z dobrého důvodu. Rozsekat dlouhou řadu na známé kousky je nejjednodušší způsob, jak na stejný malý stůl dostat víc.",
          },
          {
            t: "p",
            text: "Jak dlouho informace vydrží? Bez opakování **pár sekund**: jakmile se pozornost přesune, obsah vybledne nebo ho vytlačí nový. Dokud opakujete, drží se.",
          },
        ],
      },
      {
        id: "trenink",
        h2: "Dá se pracovní paměť trénovat? A jak?",
        blocks: [
          {
            t: "p",
            text: "Tady se populární články a výzkum rozcházejí. Kdo takové úlohy trénuje, spolehlivě se zlepší **právě v nich**. Zda se zisk přenese na něco jiného, je otevřená otázka.",
          },
          {
            t: "compare",
            good: {
              title: "Co data potvrzují",
              items: [
                "Trénink zlepší skóre v trénované úloze a ve velmi podobných úlohách (blízký přenos).",
                "Techniky pomáhají hned: seskupovat, opakovat v duchu, zapisovat.",
                "Pomáhá ulevit: čím méně úloh se pere o pozornost, tím víc místa pro to důležité.",
              ],
            },
            bad: {
              title: "Co nepotvrzují",
              items: [
                "Že takový trénink zvyšuje inteligenci.",
                "Že spolehlivě zlepšuje čtení, matematiku nebo známky (vzdálený přenos).",
                "Že účinek dlouho vydrží, když s tréninkem přestanete.",
              ],
            },
          },
          {
            t: "p",
            text: "Dvě metaanalýzy Moniky Melby-Lervåg a kolegů shrnuly desítky studií tréninku. Našly krátkodobé zlepšení v podobných úlohách, ale žádný přesvědčivý přínos pro inteligenci a další dovednosti „vzdáleného přenosu“. To odpovídá širší debatě o [tréninku paměti a o tom, jestli pomáhají logické hry](/clanky/trenink-pameti).",
          },
          { t: "h3", text: "Jak žít s malým „stolem“" },
          {
            t: "steps",
            items: [
              { title: "Zapisujte", text: "Seznamy, poznámky a náčrty vytáhnou informaci z hlavy a udělají místo na přemýšlení." },
              { title: "Seskupujte", text: "Spojte čísla, kroky a nápady do pár smysluplných jednotek místo mnoha malých." },
              { title: "Jedna věc naráz", text: "Při každém přepnutí musí centrální výkonnostní složka úlohu „znovu načíst“. Pomáhají bloky soustředěné práce, třeba [technika pomodoro](/clanky/pomodoro-technika)." },
              { title: "Opakujte v duchu", text: "Opakování v hlavě drží fonologickou smyčku „čerstvou“ po potřebné sekundy." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "S věkem se postupně mění a únava i stres ji dočasně zmenšují. Pokud vám potíže s pamětí komplikují běžný život, poraďte se s lékařem nebo odborníkem: hry a testy to nenahradí.",
          },
        ],
      },
      {
        id: "cviceni",
        h2: "Cvičení: osahejte si hranice svého „stolu“",
        blocks: [
          {
            t: "p",
            text: "Cvičení mozek nepřestaví, ale dají vám pocítit, jak malý ten stůl je, a trénují soustředění. Každé trvá pár minut.",
          },
          {
            t: "ul",
            items: [
              "**Číslice pozpátku:** prohlédnout si řadu číslic a napsat ji obráceně. V [testu paměti](/kognitivni-testy/test-pameti) zvolte režim „pozpátku“.",
              "**Místa v tabulce:** zapamatovat si, která políčka se rozsvítila a v jakém pořadí. To dělá režim tabulky téhož testu a na stejné myšlence stojí hra „Paměťová matice“ v aplikaci Brainura.",
              "**Neviditelný objekt:** ve hře „Moucha“ sledujete pohyby v představě, aniž byste je viděli.",
              "**Udržet pravidlo proti interferenci:** ve [Stroopově testu](/kognitivni-testy/stroopuv-test) musíte říct barvu, zatímco se slovo dere ke čtení.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Co je pracovní paměť, jednoduše řečeno?",
        a: "Zápisník v hlavě: pár věcí, které právě držíte, abyste je použili, třeba číslo, které sčítáte, nebo cestu, kterou sledujete.",
      },
      {
        q: "Je pracovní paměť totéž co krátkodobá paměť?",
        a: "Ne úplně. Krátkodobá paměť informaci krátce drží, pracovní ji drží a umožňuje s ní pracovat. Mnoho výzkumníků vidí první jako součást druhé.",
      },
      {
        q: "Jaká je normální kapacita pracovní paměti?",
        a: "U většiny dospělých se vejdou asi čtyři smysluplné jednotky, když nesmí opakovat v duchu ani seskupovat. Staré „sedm plus minus dva“ je příliš vysoko. Při číslicích pozpátku většina dospělých zvládne 4 až 6.",
      },
      {
        q: "Co říká pracovní paměť o inteligenci?",
        a: "Souvisejí spolu: lidé s větší pracovní pamětí mají v průměru i vyšší skóre v testech inteligence. Trénink na úlohách pracovní paměti ale podle metaanalýz inteligenci nezvyšuje.",
      },
      {
        q: "Dá se pracovní paměť trénovat?",
        a: "V konkrétních úlohách ano: tréninkem skóre roste. Že by zvyšoval inteligenci nebo školní výsledky, metaanalýzy téměř nenacházejí. V běžném životě pomůže víc zapisovat, seskupovat a dělat jednu věc naráz.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitivni-testy/test-pameti", title: "Test paměti", body: "Číslice, číslice pozpátku a tabulka: zjistěte svůj paměťový rozsah." },
      { href: "/clanky/trenink-pameti", title: "Trénink paměti", body: "Co výzkum tréninku mozku skutečně ukazuje." },
      { href: "/clanky/pomodoro-technika", title: "Pomodoro technika", body: "Časovač a bloky soustředěné práce: méně přepínání." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Dunning-Krugerův efekt ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-krugeruv-efekt",
    name: "Dunning-Krugerův efekt",
    blurb: "Proč bývají začátečníci příliš sebejistí a proč někteří výzkumníci považují efekt za statistický klam.",
    title: "Dunning-Krugerův efekt: vysvětlení, graf a kritika",
    description:
      "Dunning-Krugerův efekt jednoduše: studie z roku 1999, skutečný graf versus „vrchol hlouposti“, kritika a minitest, který si můžete udělat.",
    h1: "Dunning-Krugerův efekt: co to je a jestli opravdu existuje",
    cluster: "Dunning-Krugerův efekt · dunning kruger efekt · vrchol hlouposti · příklady",
    lead:
      "Dunning-Krugerův efekt popisuje pozorování, že lidé s nejslabšími výsledky v nějaké úloze je často přeceňují, zatímco ti nejlepší je trochu podceňují. David Dunning a Justin Kruger ho popsali ve studii z roku 1999 a je zároveň velmi slavný i velmi sporný.",
    takeaways: [
      "Jednoduše: **čím méně o něčem víte, tím hůř vidíte, jak málo víte**, protože výkon hodnotíte stejnou dovedností, jakou ho podáváte.",
      "Ve studii z roku 1999 bylo nejslabší čtvrtletí v průměru kolem **12. percentilu**, ale samo se odhadlo kolem **62.**",
      "Slavná křivka s „**vrcholem hlouposti**“ a „údolím zoufalství“ **z výzkumu nepochází**. Skutečný graf je jednodušší.",
      "Někteří výzkumníci považují efekt **z velké části za statistický artefakt**, jiní nacházejí skutečný, ale menší efekt. Shodují se v jednom: obvykle se zveličuje.",
      "Vyzkoušejte [minitest níže](#autotest): nejdřív odhadněte skóre, pak porovnejte.",
    ],
    sections: [
      {
        id: "co-to-je",
        h2: "Co je Dunning-Krugerův efekt? Jednoduše",
        blocks: [
          {
            t: "p",
            text: "Jednoduše řečeno je to **zkreslení v sebehodnocení**, zvláštní forma přeceňování sebe sama. Komu dovednost chybí, odhaduje svůj výsledek často nad průměr. Autoři to vysvětlili „dvojím břemenem“: znalosti potřebné k tomu, abyste úlohu zvládli dobře, jsou tytéž, které potřebujete, abyste si všimli, že ji zvládáte špatně.",
          },
          {
            t: "p",
            text: "Nejde o inteligenci obecně, ani o „hlupáky, kteří se mají za chytré“. Každý z nás je ve většině věcí začátečník. Efekt popisuje, jak se kdokoli může mýlit sám v sobě tam, kde má málo zkušeností. Dál se dočtete i to, co s tím dělat.",
          },
          {
            t: "quote",
            text: "Nevědomost častěji plodí sebedůvěru než vědění.",
            cite: "Charles Darwin, „O původu člověka“ (1871): touto větou začíná článek Krugera a Dunninga",
          },
          { t: "h3", text: "Příklady Dunning-Krugerova efektu" },
          {
            t: "ul",
            items: [
              "**Čerstvý řidič** se po pár týdnech cítí docela jistě: ještě nepotkal situace, které by ukázaly opak.",
              "**Kdo se právě naučil šachy**, poráží přátele a čeká výhry v klubu, kde se ukáže, kolik toho neviděl.",
              "**V prvním měsíci v nové práci** vypadá vlastní zpráva výborně; zkušená kolegyně vidí mezery, které nováček ještě vidět nemohl.",
              "**Druhá strana:** odborníkovi se úloha zdá snadná pro všechny, takže se zařadí jen kousek nad průměr.",
            ],
          },
        ],
      },
      {
        id: "studie",
        h2: "Odkud se vzal: studie z roku 1999",
        blocks: [
          {
            t: "p",
            text: "V roce 1999 publikovali Justin Kruger a David Dunning z Cornellovy univerzity článek „Unskilled and Unaware of It“ („Neschopní a nevědí o tom“). Ve čtyřech studiích řešili studenti testy z **humoru, logiky a anglické gramatiky** a pak odhadovali, jak si vedli ve srovnání s ostatními.",
          },
          {
            t: "p",
            text: "Podle Dunninga nápad vzešel ze zprávy z roku 1995: bankovní lupič si potřel obličej citronovou šťávou v přesvědčení, že ho kamery neuvidí. Příběh je působivý, ale výzkum se týká obyčejných studentů a obyčejných testů.",
          },
          {
            t: "bars",
            title: "Nejslabší čtvrtletí u Krugera a Dunninga (1999)",
            unit: "percentil",
            items: [
              { label: "Jejich skutečný výsledek", value: 12 },
              { label: "Kam se sami zařadili", value: 62, highlight: true },
            ],
            note: "Průměr studií, jak ho uvádí abstrakt článku. Nejlepší naopak svou pozici trochu podcenili.",
          },
          {
            t: "p",
            text: "V jednom z experimentů krátký trénink logiky zlepšil u nejslabších účastníků výsledek i přesnost sebehodnocení. To je hlavní argument autorů, že přeceňování pramenilo z nedostatku dovednosti, ne z touhy vypadat dobře.",
          },
        ],
      },
      {
        id: "graf",
        h2: "Graf: skutečný a „vrchol hlouposti“",
        blocks: [
          {
            t: "p",
            text: "Když hledáte graf Dunning-Krugerova efektu, najdete efektní křivku: sebedůvěra vystřelí na „vrchol hlouposti“, zřítí se do „údolí zoufalství“ a pomalu stoupá k odbornosti. Hezký obraz učení, ale **výzkum zjistil něco jiného**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Výzkum ukázal, že sebedůvěra nejdřív prudce roste a pak se zhroutí.",
                fact: "Každý byl měřen jednou. Graf ukazuje dvě čáry přes čtyři skupiny dovednosti: skutečný výsledek roste strmě, sebehodnocení mírně. Čáry se protínají; žádná hora ani údolí.",
              },
              {
                myth: "Začátečníci si myslí, že jsou lepší než odborníci.",
                fact: "Nejslabší se zařadili nad průměr, ale pořád níž, než kam se zařadili nejsilnější.",
              },
              {
                myth: "Efekt dokazuje, že sebevědomí lidé jsou neschopní.",
                fact: "Popisuje sklon ve skupinách, ne pravidlo pro jednotlivce. Mnoho sebevědomých lidí je schopných a mnoho začátečníků skromných.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dvě čáry přes čtyři kvartily: skutečný percentil roste strmě z asi 12 na 86, sebehodnocení mírně z asi 60 na 75",
            caption: "Tvar původního grafu: skutečný výsledek a sebehodnocení podle čtvrtin dovednosti.",
            brief: "Тот же график, что в EN, с чешскими подписями: ось X — «Nejslabší čtvrtina», «2.», «3.», «Nejsilnější čtvrtina»; линии «Skutečný výsledek» и «Sebehodnocení». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existuje",
        h2: "Existuje ten efekt doopravdy?",
        blocks: [
          {
            t: "p",
            text: "To je nejdůležitější otázka a poctivá odpověď zní: **částečně, a je menší, než se obvykle tvrdí**.",
          },
          { t: "h3", text: "Argument „hlavně statistika“" },
          {
            t: "p",
            text: "V letech 2016 a 2017 použili Edward Nuhfer a kolegové místo skutečných sebehodnocení **náhodná čísla**. Zakreslený jako v roce 1999 dal čistý šum velmi podobný obraz: slabá skupina „přeceňuje“, silná „podceňuje“. Stačí dva běžné jevy: regrese k průměru (extrémní výsledky jsou zčásti náhoda) a zvyk téměř všech zařadit se kousek nad průměr.",
          },
          {
            t: "p",
            text: "V roce 2020 ověřili Gilles Gignac a Marcin Zajenkowski hypotézu metodami, které se této pasti vyhýbají, na datech z testů inteligence. Jejich závěr: efekt je **z velké části** artefakt, skutečná část je nanejvýš malá.",
          },
          { t: "h3", text: "Argument „něco skutečného zbývá“" },
          {
            t: "p",
            text: "V roce 2021 sebrali Rachel Jansen, Anna Rafferty a Tom Griffiths nová data z testů gramatiky a logiky a postavili model, který počítá se šumem i se zvykem „jsem nad průměrem“. Tyto dva důvody nestačily: nejslabší se **navíc méně řídili signály** o tom, jak si vedli.",
          },
          {
            t: "compare",
            good: {
              title: "Co se potvrzuje",
              items: [
                "Lidé obecně odhadují své výsledky nepřesně.",
                "U nejslabších je sebehodnocení v průměru příliš vysoké.",
                "Zpětná vazba a učení dělají sebehodnocení přesnějším.",
              ],
            },
            bad: {
              title: "Co ne",
              items: [
                "Efektní křivka s „vrcholem hlouposti“.",
                "Že nejméně schopní jsou nejsebevědomější.",
                "Lepit nálepky na jednotlivé lidi.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Odhadněte své schopnosti: minitest",
        blocks: [
          {
            t: "p",
            text: "Skupinový efekt se na jednom člověku napodobit nedá, ale myšlenku pocítit můžete: dojem „šlo to dobře“ se s výsledkem nemusí krýt. Odhad udělejte dřív, než uvidíte první otázku.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "v-praci",
        h2: "Sebehodnocení v práci: jak se nechytit do pasti",
        blocks: [
          {
            t: "p",
            text: "Jak nezaměnit sebedůvěru za schopnost? Při pohovorech a v práci se tento efekt rád hledá u druhých, ale užitečnější je hledat ho u sebe. Sebehodnocení uchazečů nebo kolegů je lepší porovnat s praktickým úkolem než s jistotou, kterou vyzařují: jistota a schopnost spolu souvisejí slaběji, než by se zdálo.",
          },
          {
            t: "steps",
            items: [
              { title: "Porovnávejte s něčím zvenku", text: "Čísla, termíny, druhý názor. Pocit jistoty je informace, ne důkaz." },
              { title: "Žádejte konkrétní zpětnou vazbu", text: "„Co byste změnili?“ přinese víc než „Tak co, bylo to dobré?“." },
              { title: "Nejdřív základy, pak úsudek", text: "Už krátký trénink logiky zpřesnil v roce 1999 sebehodnocení účastníků." },
              { title: "Myslete i na opačnou past", text: "Schopní lidé se často podceňují. Cítit se jako podvodník navzdory dobrým výsledkům je syndrom podvodníka: jiný jev." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Je to jen jedno ze slepých míst myšlení. Další si osaháte ve [Stroopově testu](/kognitivni-testy/stroopuv-test): znalost triku nezabrání tomu, aby vás slovo zdrželo.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Co znamená Dunning-Krugerův efekt, jednoduše?",
        a: "Kdo o něčem zatím ví málo, často se přeceňuje, i proto, že chyby si všimnete jen stejnou dovedností, se kterou se jim vyhýbáte.",
      },
      {
        q: "Jaký je příklad Dunning-Krugerova efektu?",
        a: "Čerstvý řidič, který se po pár týdnech cítí jako mistr volantu; začínající šachista, který si je jistý výhrou v klubu; nový kolega pyšný na zprávu plnou mezer, které ještě nevidí. Je to sklon ve skupinách, ne diagnóza ani důvod k nálepkám.",
      },
      {
        q: "Existuje Dunning-Krugerův efekt opravdu?",
        a: "Částečně. Simulace ukazují, že klasický obraz vzniká z velké části ze statistického šumu a ze zvyku řadit se nad průměr. Některé studie přesto u nejslabších nacházejí menší skutečný efekt.",
      },
      {
        q: "Existuje „vrchol hlouposti“?",
        a: "Ne. Je to populární ilustrace, ne výsledek studie z roku 1999: každý byl měřen jednou a graf nemá žádnou horu ani údolí.",
      },
      {
        q: "Je „Dunning-Kruger syndrom“ nemoc?",
        a: "Ne. Slovo „syndrom“ se v populárních textech používá, ale nejde o diagnózu ani poruchu: je to sklon v sebehodnocení pozorovaný ve skupinách.",
      },
      {
        q: "Co se s efektem dá dělat?",
        a: "Porovnávat pocit „šlo to dobře“ s objektivním výsledkem, žádat konkrétní zpětnou vazbu a nejdřív se naučit základy, než začnete hodnotit vlastní práci.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitivni-testy/stroopuv-test", title: "Stroopův test", body: "Jak automatické čtení přemůže záměr." },
      { href: "/clanky/trenink-pameti", title: "Trénink paměti", body: "Další populární tvrzení porovnané s daty." },
      { href: "/clanky/pracovni-pamet", title: "Pracovní paměť", body: "Malý zápisník, kterým prochází každá myšlenka." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Pomodoro technika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-technika",
    name: "Pomodoro technika",
    blurb: "Pomodoro timer online zdarma a jak technika funguje: kroky, učení, výzkum přestávek.",
    title: "Pomodoro technika: pomodoro timer online a návod",
    description:
      "Pomodoro timer zdarma bez registrace: 25 minut práce, 5 minut pauza, po 4 kolech dlouhá pauza. Jak pomodoro technika funguje, učení a pro koho není.",
    h1: "Pomodoro technika a pomodoro timer",
    cluster: "pomodoro technika · pomodoro timer · metoda pomodoro · pomodoro učení",
    lead:
      "Stiskněte „Start“ a 25 minut se věnujte jedné věci. Když časovač zazvoní, 5 minut pauza. Po čtyřech kolech se pauza prodlouží. To je celá pomodoro technika; časovač níže počítá za vás, zdarma a bez registrace.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metoda pomodoro** dělí práci na **25minutové bloky** („pomodora“) s **5minutovými pauzami** a každé čtyři bloky na **pauzu 15–30 minut**.",
      "Vymyslel ji **Francesco Cirillo** koncem 80. let: jako student si měřil učení kuchyňskou minutkou ve tvaru rajčete.",
      "Funguje hlavně takto: snáz začnete, pozornost je líp chráněná před rozptýlením a pauzy přicházejí dřív, než přijde vyčerpání.",
      "Přímý výzkum samotné techniky je vzácný, ale výzkum přestávek myšlenku podporuje: krátké plánované pauzy pomáhají udržet pozornost a méně se unavit.",
      "25 minut je výchozí bod, ne pravidlo. Délku změníte v nastavení časovače.",
    ],
    sections: [
      {
        id: "co-to-je",
        h2: "Co je pomodoro technika",
        blocks: [
          {
            t: "p",
            text: "Pomodoro technika je **metoda řízení času** postavená na krátkých blocích soustředěné práce s časovačem. Místo neurčitého „celý den na zprávě“ dáte jeden slib: 25 minut, a jen tento úkol.",
          },
          {
            t: "steps",
            items: [
              { title: "Vyberte úkol", text: "Rozhodněte, k čemu toto pomodoro je. Jedna věc, dost malá, abyste mohli hned začít." },
              { title: "Pracujte 25 minut", text: "Spusťte časovač a nenechte se vyrušit, dokud nezazvoní. Napadne-li vás něco jiného, zapište to a vraťte se k úkolu." },
              { title: "5 minut pauza", text: "Vstaňte, protáhněte se, podívejte se z okna, napijte se vody. Nejlépe mimo obrazovku." },
              { title: "Každá čtyři pomodora dlouhá pauza", text: "15 až 30 minut. Pak nové kolo." },
            ],
          },
          { t: "h3", text: "Co znamená „pomodoro“?" },
          {
            t: "p",
            text: "Pomodoro je italsky **rajče**. Francesco Cirillo metodu vymyslel koncem 80. let jako student v Itálii. Aby se donutil k učení, natočil kuchyňskou minutku ve tvaru rajčete a slíbil si, že do zazvonění nepovolí. Název přilnul k metodě i ke každému 25minutovému bloku, a proto celý svět říká italsky „pomodoro“.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Jak používat pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Pauza** spustí aktuální blok. Čas je vidět i v záložce prohlížeče, takže můžete přejít do pracovního okna.",
              "**Přeskočit** přejde na další blok, **Resetovat** začne aktuální znovu.",
              "V **nastavení** změníte délku práce, krátké a dlouhé pauzy a počet pomodor před dlouhou pauzou (třeba 50/10).",
              "Na konci bloku zazní klidný signál. Tečky pod hodinami ukazují, kde v kole jste, počítadlo dnešní pomodora.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Záložka může zůstat na pozadí: časovač počítá od času konce, ne po skocích, takže se nezpožďuje, ani když je záložka skrytá.",
          },
        ],
      },
      {
        id: "proc-funguje",
        h2: "Je pomodoro technika dobrá? Proč funguje",
        blocks: [
          {
            t: "p",
            text: "Výzkumu samotné techniky je překvapivě málo. Každá její část ale řeší známý problém pozornosti: proto se často bere jako jednoduchý lék na prokrastinaci.",
          },
          {
            t: "table",
            head: ["Problém", "Co metoda dělá"],
            rows: [
              ["Začít velký úkol je těžké", "25 minut je malý, konkrétní slib; začít je snazší než „dokončit zprávu“."],
              ["Neustálé rozptýlení", "Co rozptyluje, si zapíšete na později, místo abyste to udělali hned: pozornost zůstane u jednoho úkolu."],
              ["Pozornost časem klesá", "Pauzy přicházejí podle plánu, dřív než vyčerpání, ne po něm."],
              ["Přepínání mezi úkoly", "Jeden úkol na pomodoro: méně drahých přepnutí. Každé přepnutí nutí [pracovní paměť](/clanky/pracovni-pamet) úkol znovu načíst."],
              ["Čas nepozorovaně utíká", "Počet pomodor ukáže, jak dlouho věci skutečně trvají, a plánování je snazší."],
            ],
          },
          { t: "h3", text: "Co říká výzkum přestávek" },
          {
            t: "p",
            text: "Ve studii z roku 2011 dali Atsunori Ariga a Alejandro Lleras skupině lidí jednotvárný 50minutový úkol vyžadující stálou pozornost. Obvykle výkon během takové doby klesá. U těch, kdo dvakrát za sezení krátce přešli k jinému úkolu, **neklesl**. Vysvětlení autorů: krátká pauza dovolí mozku cíl „restartovat“ a pozornost se neopotřebuje.",
          },
          {
            t: "p",
            text: "Ve studii z roku 2023 porovnala Felicitas Biwer s kolegy **pevné pauzy** jako u metody pomodoro s pauzami, které si studenti brali, kdy chtěli. S pevnými pauzami studenti uváděli **méně únavy, víc soustředění a víc motivace** a udělali přibližně stejně práce.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Data tedy podporují obecnou myšlenku, krátké a pravidelné pauzy, ne přesná čísla. Ve 25. minutě se nic magického neděje.",
          },
        ],
      },
      {
        id: "uceni",
        h2: "Pomodoro a učení",
        blocks: [
          {
            t: "p",
            text: "Jak se učit metodou pomodoro? První ji zkoušeli studenti a k učení se hodí: sedíte dlouho, všechno rozptyluje a nejtěžší je začít. Neslibujeme, že „se naučíte dvakrát rychleji“: technika porozumění nezrychlí, ale pomůže častěji začít a méně se toulat myšlenkami.",
          },
          {
            t: "ul",
            items: [
              "**Plánujte v pomodorech:** „dvě pomodora na třetí kapitolu, jedno na příklady“ se drží snáz než „opakovat biologii“.",
              "**Aspoň jedno pomodoro na zkoušení se.** Odpovídat na otázky zpaměti pomáhá paměti víc než znovu číst.",
              "**V pauze opravdu odpočívejte.** Feed v telefonu je pro mozek také práce; krátká procházka nebo sklenice vody „restartují“ líp.",
              "**Rozložte pomodora jednoho předmětu do několika dnů**, místo abyste je nacpali do jednoho večera.",
              "**Na těch 25 minut telefon do jiné místnosti.** Nejjednodušší pravidlo proti rozptýlení, které funguje.",
            ],
          },
          {
            t: "p",
            text: "Kolik pomodor denně? Pevné číslo neexistuje: mnoho lidí jich při práci hlavou zvládne 6–10 za den, ale začněte s několika a sledujte, kolik jich dáte bez poklesu kvality.",
          },
        ],
      },
      {
        id: "v-praci",
        h2: "Pomodoro technika v práci",
        blocks: [
          {
            t: "p",
            text: "V práci je největším nepřítelem vyrušení: zprávy, telefonáty, „jen rychlý dotaz“. Běžící pomodoro je legitimní důvod odpovědět o chvíli později.",
          },
          {
            t: "compare",
            good: {
              title: "Hodí se na",
              items: [
                "Texty, kód, analýzy, návrhy: hlubokou práci na jednom úkolu.",
                "Věci, které pořád odkládáte.",
                "Spojené drobnosti: jedno pomodoro na všechny e-maily.",
              ],
            },
            bad: {
              title: "Nehodí se na",
              items: [
                "Práci, která se z vyrušení skládá (zákaznická podpora, pohotovost).",
                "Hlubokou práci, která běží hodinu i déle: možná se hodí delší blok.",
                "Porady a týmovou práci.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro, nebo časové bloky v kalendáři? Jedno nevylučuje druhé. Bloky určují, **co** budete dělat v které části dne, pomodora, **jak** budete pracovat uvnitř bloku.",
          },
        ],
      },
      {
        id: "chyby",
        h2: "Časté chyby a jak techniku přizpůsobit",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Musí to být přesně 25 minut.", fact: "25/5 je Cirillův standard. Mnoha lidem sedí líp 50/10 nebo 15/3. Důležitý je pevný blok a skutečná pauza." },
              { myth: "Vynechat pauzu ušetří čas.", fact: "Pauzy jsou součástí metody. Bez nich se pozornost rozmaže už ve druhé hodině." },
              { myth: "Přerušené pomodoro se také počítá.", fact: "V původní metodě se přerušené pomodoro nepočítá: začínáte znovu. Počítadlo ukazuje váš skutečný čas soustředění." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Občas se objevuje otázka, jestli tento přístup pomáhá při ADHD. Mnoha lidem bloky s časovačem vyhovují, ale otázky kolem ADHD je nejlepší probrat s odborníkem.",
          },
          {
            t: "cta",
            href: "/kognitivni-testy/schulteho-tabulka",
            title: "Rozehřejte pozornost",
            text: "Minuta se Schulteho tabulkou je dobrý způsob, jak se před prvním pomodorem dostat do pracovního režimu.",
            button: "Na Schulteho tabulku",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Proč právě 25 minut?",
        a: "Tak to stanovil Francesco Cirillo: dost dlouho na to, abyste se pohnuli dál, dost krátce, aby se snadno začínalo. Žádný výzkum nedokazuje, že 25 minut je ideál: přizpůsobte si délku.",
      },
      {
        q: "Kolik pomodor denně?",
        a: "Pevné číslo neexistuje. Mnoho lidí se při práci hlavou dostane na 6 až 10 pomodor denně; začněte s několika a sledujte, kolik jich zvládnete bez poklesu kvality.",
      },
      {
        q: "Co dělat v 5minutové pauze?",
        a: "To, co obnoví pozornost: vstát, protáhnout se, projít se, napít se vody, podívat se do dálky. Začít nový úkol nebo se ponořit do zpráv není dobrý nápad.",
      },
      {
        q: "Co když vás uprostřed pomodora někdo vyruší?",
        a: "Pokud to počká, zapište si to a vraťte se k úkolu. Pokud ne, zastavte pomodoro, vyřiďte to a začněte nové.",
      },
      {
        q: "Jaký pomodoro timer je nejlepší?",
        a: "Takový, který nerozptyluje: jedno kliknutí na start, klidný signál a nastavitelné časy. Časovač na této stránce dělá přesně to, zdarma a bez účtu.",
      },
      {
        q: "Funguje tento pomodoro timer bez internetu?",
        a: "Ano. Jakmile se stránka otevře, běží v záložce prohlížeče bez účtu. Nastavení a dnešní počítadlo zůstávají jen ve vašem prohlížeči.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitivni-testy/schulteho-tabulka", title: "Schulteho tabulka", body: "Najděte čísla popořadě, aniž byste pohled odtrhli od středu." },
      { href: "/logicke-hry/bourdonuv-test", title: "Bourdonův test", body: "Najděte a spočítejte cílové znaky: klasika vytrvalé pozornosti." },
      { href: "/clanky/pracovni-pamet", title: "Pracovní paměť", body: "Proč přepínání mezi úkoly ujídá pozornost." },
    ],
    published: "2026-12-02",
  },
];
