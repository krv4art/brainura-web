// Slovenské články (03.12.2026): rýchločítanie, ako zlepšiť pamäť. Článok o priemernej rýchlosti čítania
// v slovenčine nie je: chýba slovenská norma IReST. Jadrá — docs/growth/seo/pages/learn/<key>.sk.md.
// Fakty a zdroje ako EN; čísla o čítaní sú anglické a tak sú aj označené.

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

export const SK_ARTICLES: Article[] = [
  // ───────────────────────── Rýchločítanie ─────────────────────────
  {
    key: "speed-reading",
    slug: "rychlocitanie",
    name: "Rýchločítanie",
    blurb: "Funguje rýchločítanie? Čo hovorí výskum a ako naozaj čítať rýchlejšie.",
    title: "Rýchločítanie: techniky, cvičenia a čo naozaj funguje",
    description:
      "Rýchločítanie podľa výskumu: čo dokážu jednotlivé techniky a ako čítať rýchlejšie bez horšieho porozumenia. S prehľadom techník a cvičení.",
    h1: "Rýchločítanie: čo naozaj funguje",
    cluster: "rýchle čítanie · techniky rýchleho čítania · ako čítať rýchlejšie",
    lead:
      "Rýchločítanie prináša málo: tréningom budete čítať o niečo rýchlejšie, ale niekoľkonásobne rýchlejšie len za cenu porozumenia. Tu stručne prečo, ktoré techniky vedci overovali a čo skutočne pomáha čítať rýchlejšie.",
    takeaways: [
      "Oči po riadku nekĺžu, **skáču a zastavujú sa**; čítate počas zastávok, z ktorých každá trvá asi štvrť sekundy.",
      "Ostro vidíte len malé okienko: asi **14–15 písmen** vpravo od bodu, kam sa pozeráte (merané v angličtine). Žiadne cvičenie ho citeľne nerozšíri.",
      "Pri rýchlosti oveľa nad normálom **klesá porozumenie**: hlavný záver veľkého prehľadu z roku 2016.",
      "Skutočne pomáhajú nenápadné veci: viac čítať, rozširovať slovnú zásobu a vedomosti, vedome prelietavať text, odstrániť rozptýlenie.",
    ],
    sections: [
      {
        id: "ako-citame",
        h2: "Ako čítanie naozaj funguje",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "trvá bežná zastávka pohľadu: vtedy čítate" },
              { value: "7–9", label: "písmen je typický skok oka v angličtine" },
              { value: "14–15", label: "písmen vpravo oko rozozná ostro (angličtina)" },
            ],
          },
          {
            t: "p",
            text: "Oči postupujú po riadku rýchlymi skokmi, **sakádami**, a zastavujú sa vo **fixáciách**. Počas skoku nevidíme takmer nič; čítame počas zastávok. Skúsený čitateľ urobí niekoľko fixácií za sekundu.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Schéma pohybov očí po riadku: fixácie ako body, sakády ako šípky, jeden návrat späť",
            caption: "Fixácie (body) a sakády (šípky) na riadku textu. Občas sa pohľad vráti: to je regresia.",
            brief: "Схема 16:9: строка словацкого текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-словацки: fixácia, sakáda, regresia.",
          },
          {
            t: "p",
            text: "Pri každej fixácii je ostrá len malá oblasť: v meraniach na angličtine asi 14–15 písmen vpravo od bodu a pár vľavo. Mimo nej sú slová príliš rozmazané, aby sa dali spoznať. Táto hranica oka je hlavným dôvodom, prečo veľké sľuby kurzov narážajú na múr.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Asi 10–15 % pohybov očí pri čítaní mieri **späť**. Tieto regresie zvyčajne nastávajú, keď niečomu nerozumiete. Patria k práci porozumenia, nie sú to zlozvyky na odnaučenie.",
          },
        ],
      },
      {
        id: "techniky",
        h2: "Techniky rýchleho čítania: čo hovorí výskum",
        blocks: [
          {
            t: "p",
            text: "V roku 2016 skupina popredných výskumníkov čítania dôkladne porovnala sľuby kurzov s výskumom. Takto dopadli najobľúbenejšie techniky.",
          },
          {
            t: "table",
            head: ["Technika", "Čo sľubuje", "Čo ukazuje výskum"],
            rows: [
              ["**Čítanie s prstom alebo ukazovátkom**", "Oči sa posúvajú plynulo", "Pomáha držať tempo a pozornosť. Dôkaz, že tak čítate niekoľkonásobne rýchlejšie s plným porozumením, nie je."],
              ["**Celý riadok jedným pohľadom**", "Využiť periférne videnie a pobrať viac", "Ostré okienko je malé. Slová mimo neho nespoznáte: „vidieť“ neznamená čítať."],
              ["**Vypnúť vnútorný hlas**", "Subvokalizácia brzdí", "Vnútorný hlas porozumeniu skôr pomáha, hlavne pri ťažkých textoch."],
              ["**Aplikácie po jednom slove** (RSVP)", "Žiadne zbytočné pohyby očí", "Berú možnosť vrátiť sa a porozumenie ťažkým textom klesá."],
              ["**Prelietavanie textu**", "Čítať len to dôležité", "Legitímna stratégia, ak viete, že rýchlosť meníte za detaily."],
            ],
          },
          {
            t: "compare",
            good: { title: "Obstojí", items: ["Prelietavať text, keď ide len o podstatu", "Ukazovátko, ktoré drží pozornosť pri stránke", "Prezrieť si nadpisy pred čítaním"] },
            bad: { title: "Neobstojí", items: ["Trikrát rýchlejšie s rovnakým porozumením", "Cvičenia na „videnie“ celej stránky naraz", "Vypnúť vnútorný hlas"] },
          },
        ],
      },
      {
        id: "rychle-citanie",
        h2: "Rýchle čítanie: čo naozaj pomáha",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Čítajte viac a pestro", text: "Skúsení čitatelia sú rýchli hlavne preto, že slová spoznávajú okamžite. A to preto, že ich už mnohokrát videli." },
              { title: "Rozširujte slovnú zásobu", text: "Každé neznáme slovo je malá zastávka. Menej zastávok, rýchlejšie čítanie." },
              { title: "Budujte vedomosti o téme", text: "Známe témy čítate rýchlejšie a lepšie im rozumiete: je v nich menej nového na spracovanie." },
              { title: "Vopred sa rozhliadnite", text: "Prezrite si nadpisy, prvý odsek a záver. Keď viete, kam text mieri, číta sa ľahšie." },
              { title: "Prelietavajte vedome", text: "Pri mnohých bežných textoch je prelietavanie presne to, čo potrebujete. Dôležité je úprimne vedieť, že prelietavate." },
              { title: "Odstráňte rozptýlenie", text: "Čítať znova, lebo pozornosť odplávala, stojí viac, než koľko dá akákoľvek technika očí." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Porovnávajte „pred“ a „po“ v rýchlosti **aj** porozumení: vezmite text podobnej obtiažnosti, zmerajte čas, spočítajte slová za minútu a prečítané zhrňte. Po mesiaci pravidelného čítania to zopakujte.",
          },
        ],
      },
      {
        id: "cvicenia",
        h2: "Rýchločítanie a cvičenia: Schulteho tabuľky a ďalší tréning",
        blocks: [
          {
            t: "p",
            text: "Schulteho tabuľky a podobné online cvičenia sú súčasťou mnohých kurzov. Sú zábavným a merateľným rozohriatím pozornosti a v tabuľke naozaj zrýchlite. Dáta však neukazujú, že by sa tým zlepšilo čítanie s plným porozumením. Cvičte teda pre radosť z cvičenia samotného.",
          },
          {
            t: "cta",
            href: "/kognitivne-testy/schulteho-tabulka",
            title: "Schulteho tabuľka online",
            text: "Nájdite čísla od 1 do 25 poporiadku čo najrýchlejšie. Tabuľky 3×3 až 7×7.",
            button: "Hrať",
          },
        ],
      },
      {
        id: "myty",
        h2: "Funguje rýchločítanie? Mýty a fakty",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "So správnymi technikami prečítate 1000 slov za minútu a všetkému porozumiete.", fact: "Keď rýchlosť vystúpi oveľa nad normál, porozumenie klesá. Pri veľmi vysokých rýchlostiach ide o prelietavanie." },
              { myth: "Vracať sa v riadku je zlozvyk.", fact: "Regresie patria k normálnemu čítaniu: pomáhajú opraviť nedorozumenia." },
              { myth: "Aplikácie, ktoré ukazujú slová po jednom, sú skratkou k lepšiemu čítaniu.", fact: "Berú možnosť vrátiť sa a ťažkým textom rozumiete horšie." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Čo je rýchločítanie?", a: "Súbor techník, ktoré sľubujú výrazne zrýchliť čítanie: ukazovátko, čítanie celých riadkov, vypnutie subvokalizácie, zobrazovanie slov po jednom. Kurzy sľubujú násobok bežnej rýchlosti." },
      { q: "Funguje rýchle čítanie?", a: "Čítať tréningom o niečo rýchlejšie: áno. Niekoľkonásobne rýchlejšie s rovnakým porozumením: nie. Výskum ukazuje, že pri veľmi vysokých rýchlostiach ľudia text prelietavajú." },
      { q: "Ako čítať rýchlejšie?", a: "Viac čítať, rozširovať slovnú zásobu a vedomosti, vopred sa pozrieť na štruktúru textu, vedome prelietavať tam, kde ide len o podstatu, a odstrániť rozptýlenie. Techniky očí pridajú málo." },
      { q: "Majú cvičenia na rýchle čítanie zmysel?", a: "Cvičenia očí a Schulteho tabuľky vás zrýchlia v týchto cvičeniach samotných. Dáta o tom, že by citeľne zrýchlili čítanie s plným porozumením, nie sú." },
      { q: "Mám vypnúť vnútorný hlas?", a: "Výskum ukazuje, že vnútorný hlas pomáha porozumeniu, hlavne pri ťažkých textoch. Kto ho potlačí, zvyčajne platí porozumením." },
      { q: "Aký výsledok je realistický?", a: "Pohodlne čítať v hornej časti bežného rozpätia s plným porozumením. Pravidelné čítanie a bohatá slovná zásoba tam väčšinu ľudí časom dovedú." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitivne-testy/schulteho-tabulka", title: "Schulteho tabuľka online", body: "Tréning pozornosti, ktorý majú kurzy rýchleho čítania radi." },
      { href: "/clanky/ako-zlepsit-pamat", title: "Ako zlepšiť pamäť", body: "Čo funguje a čo nie, podľa výskumu." },
      { href: "/logicke-hry/zrkadlove-pismo", title: "Zrkadlové písmo", body: "Prečítajte zrkadlený text a odpovedzte na otázku." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Ako zlepšiť pamäť ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "ako-zlepsit-pamat",
    name: "Ako zlepšiť pamäť",
    blurb: "Čo výskum potvrdzuje, či logické hry pomáhajú a ktoré návyky fungujú najlepšie.",
    title: "Ako zlepšiť pamäť: čo funguje a čo nie",
    description:
      "Ako zlepšiť pamäť podľa výskumu: spánok, skúšanie sa, rozložené opakovanie, pohyb. A či tréning pamäti logickými hrami naozaj pomáha.",
    h1: "Ako zlepšiť pamäť: čo funguje a čo nie",
    cluster: "tréning pamäti · cvičenia na pamäť · pamäť a koncentrácia",
    lead:
      "Pamäti najviac pomáhajú spánok, skúšanie sa namiesto opakovaného čítania, rozložené opakovanie a pravidelný pohyb. Logické hry vás zlepšia v hre samotnej, ale pre pamäť v bežnom živote urobia málo.",
    takeaways: [
      "**Spánok** upevňuje spomienky; nedostatok spánku spoľahlivo zhoršuje pozornosť aj učenie.",
      "**Skúšať sa** (vybavovať si namiesto čítať znova) pomáha pamäti viac než opakované čítanie.",
      "**Rozložené opakovanie** počas niekoľkých dní poráža bifľovanie všetkého naraz.",
      "**Aeróbny pohyb** súvisí u starších ľudí s lepšou pamäťou.",
      "**Logické hry** spoľahlivo zlepšia skóre v hre, ale pre každodennú pamäť urobia málo: tri veľké zdroje sa na tom zhodujú.",
    ],
    sections: [
      {
        id: "co-funguje",
        h2: "Ako zlepšiť pamäť: čo je dokázané",
        blocks: [
          {
            t: "table",
            head: ["Návyk", "Prečo pomáha", "Ako začať"],
            rows: [
              ["**Spánok**", "Upevňovanie spomienok prebieha z veľkej časti v spánku; málo spánku zhoršuje pozornosť aj učenie", "Chodiť spať v pravidelnom čase, hlavne pred dňami, keď sa učíte"],
              ["**Skúšať sa**", "Vybavovanie informácie pomáha pamäti viac než jej opakované čítanie", "Po prečítaní zavrieť knihu a zapísať, čo si pamätáte"],
              ["**Rozložené opakovanie**", "Opakovanie počas niekoľkých dní funguje lepšie než učenie všetkého naraz", "Zopakovať po dni, po pár dňoch a po týždni"],
              ["**Pohyb**", "Aeróbna aktivita súvisí u starších ľudí s lepšou pamäťou a väčším hipokampom", "Svižná chôdza takmer každý deň v týždni"],
            ],
          },
          {
            t: "p",
            text: "So zdravím mozgu v dlhodobom horizonte súvisia aj spoločenské vzťahy a učenie naozaj nových zručností, ako je jazyk alebo hudobný nástroj.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Dá sa pamäť zlepšiť, alebo obnoviť?",
            text: "Príčiny zabúdania bývajú všedné: nedostatok spánku, stres, multitasking, informácie len prebehnuté namiesto naučených. Čo sa nikdy poriadne neuložilo, si nevybavíte. Ak si všimnete, že sa vaša pamäť zreteľne zhoršuje, poraďte sa s lekárom.",
          },
        ],
      },
      {
        id: "hry",
        h2: "Tréning pamäti hrami: naozaj pomáha?",
        blocks: [
          { t: "p", text: "Výskumníci rozlišujú dva druhy zlepšenia. Rozdiel medzi nimi je celý príbeh tréningu mozgu." },
          {
            t: "compare",
            good: { title: "Blízky prenos: spoľahlivý", items: ["Vyššie skóre v trénovanej hre", "Lepšie výsledky vo veľmi podobných úlohách", "Vidieť počas dní či týždňov"] },
            bad: { title: "Vzdialený prenos: málo dát", items: ["Pamätať si mená a stretnutia", "Udržať niť dlhého rozhovoru", "Inteligencia a každodenný život všeobecne"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "dospelých trénovalo 6 týždňov online (2010)" },
              { value: "2 832", label: "seniorov sledovaných 10 rokov (ACTIVE)" },
              { value: "2016", label: "veľký prehľad dát o tréningu mozgu" },
            ],
          },
          {
            t: "table",
            head: ["Štúdia", "Čo sa robilo", "Čo vyšlo"],
            rows: [
              ["**Owen a kol., 2010** (Nature)", "11 430 dospelých šesť týždňov online trénovalo pamäť, uvažovanie a pozornosť", "Zlepšenie v trénovaných úlohách; v netrénovaných testoch, aj podobných, takmer žiadne"],
              ["**ACTIVE**, sledovanie 10 rokov (2014)", "2 832 ľudí nad 65 rokov absolvovalo tréning pamäti, uvažovania alebo rýchlosti spracovania", "Zisk v uvažovaní a rýchlosti vydržal; v skupine pamäti zmizol. Všetky skupiny uvádzali menej ťažkostí v bežnom živote (sebahodnotenie)"],
              ["**Simons a kol., 2016** (prehľad)", "Psychológovia preverili štúdie, na ktoré sa odvolávajú firmy ponúkajúce tréning mozgu", "Veľa dát o zlepšení v trénovaných úlohách, menej v príbuzných, takmer nič o každodenných zručnostiach"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "V roku 2016 navyše americký úrad FTC uzavrel s jednou firmou ponúkajúcou tréning mozgu dohodu pre reklamné sľuby, ktoré považoval za nepreukázané. Veľké sľuby o pamäti, známkach alebo spomalení starnutia sú dôvodom na skepsu.",
          },
        ],
      },
      {
        id: "pat-minut",
        h2: "Cvičenia na pamäť: päť minút denne",
        blocks: [
          { t: "p", text: "Spojte logické hry s tým, čo podporujú dáta. Jednoduchý denný plán:" },
          {
            t: "steps",
            items: [
              { title: "Rozohriatie hrou (2 min)", text: "Vyberte si tú, ktorá vás baví: hlavolam, pexeso alebo Schulteho tabuľku." },
              { title: "Vybavte si niečo skutočné (2 min)", text: "Bez poznámok zapíšte tri včerajšie poznatky. To je skúšanie sa." },
              { title: "Naplánujte opakovanie (1 min)", text: "Poznačte si, čo zopakujete o pár dní: tak funguje rozloženie." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Keď vás pamäť znepokojuje",
            text: "Hry nenahradia návštevu lekára. Ak vás znepokojujú zmeny pamäti u vás alebo u blízkeho, poraďte sa s lekárom: na to existujú overené nástroje. Opatrní buďte aj pri liekoch, vitamínoch a doplnkoch „na pamäť“: ich sľuby sú ďaleko pred dôkazmi.",
          },
        ],
      },
      {
        id: "preco-hrat",
        h2: "Prečo teda hrať?",
        blocks: [
          { t: "p", text: "Krátka denná hra môže byť sama osebe dobrým návykom. Len si ju treba vybrať zo správnych dôvodov." },
          {
            t: "ul",
            items: [
              "**Päť minút skutočnej pozornosti.** Žiadne upozornenia, jedna úloha.",
              "**Viditeľný pokrok.** Zlepšovať sa v tom, čo trénujete, je uspokojivé a je to skutočné zlepšenie tej zručnosti.",
              "**Denný barometer.** Výsledky sa menia s nevyspatím, stresom a dennou dobou, a to o vás niečo hovorí.",
              "**Radosť.** Hlavolam, ktorý vás baví, je lepší než nekonečný feed.",
            ],
          },
          {
            t: "p",
            text: "Brainura je aplikácia na tréning a zábavu: hovoríme, že hry trénujú úlohy, na ktorých sú postavené, a nesľubujeme, že by čokoľvek odhaľovali, liečili alebo čomukoľvek predchádzali.",
          },
        ],
      },
    ],
    faq: [
      { q: "Pomáhajú logické hry zlepšiť pamäť?", a: "Spoľahlivo zlepšia skóre v samotných hrách a vo veľmi podobných úlohách. Dáta, že by zlepšili každodennú pamäť, takmer chýbajú." },
      { q: "Ako si zlepšiť pamäť a koncentráciu?", a: "Hlavne spôsobom, akým sa učíte a vybavujete: dobre spať, skúšať sa namiesto opakovaného čítania, opakovať rozložene, hýbať sa a byť spoločensky aktívni. Pre koncentráciu navyše pomáha odstrániť rozptýlenie. To je podložené oveľa lepšie než samotné hry." },
      { q: "Ako trénovať pamäť v bežnom živote?", a: "Spojte pár návykov: pravidelný spánok, každodenné vybavovanie naučeného bez pomôcok, opakovanie po pár dňoch a chôdzu či iný aeróbny pohyb. Efekt sa sčíta počas týždňov." },
      { q: "Dá sa trénovať krátkodobá pamäť?", a: "Tréning konkrétnej úlohy, napríklad pexesa alebo pamätania si polohy predmetov, zlepší práve túto úlohu. Aby z toho mal prospech bežný život, potrebujete vedomé techniky: pomenovať, čo vidíte, a predstaviť si scénu." },
      { q: "Koľko času denne venovať logickým hrám?", a: "Pár minút stačí. Krátke pravidelné lekcie sa držia ľahšie; dlhé prinesú viac únavy než úžitku." },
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
      { href: "/kognitivne-testy/test-pamati", title: "Test pamäti online", body: "Rozsah krátkodobej a pracovnej pamäti za dve minúty." },
      { href: "/clanky/pracovna-pamat", title: "Pracovná pamäť", body: "Čo je pracovná pamäť a čo jej naozaj pomáha." },
      { href: "/logicke-hry/pexeso", title: "Pexeso online", body: "Hra na pamäť s kartami, hrateľná hneď." },
    ],
    published: "2026-12-03",
  },
];
