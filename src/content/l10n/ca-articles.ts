// Articles en català (05.12.2026): lectura ràpida, com millorar la memòria.
// Nucli — docs/growth/seo/pages/learn/<key>.ca.md. Fets i fonts com a l'EN; no hi ha norma IReST per al català,
// així que no hi ha test de velocitat lectora ni article de velocitat mitjana. Tractament de «tu».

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

export const CA_ARTICLES: Article[] = [
  // ───────────────────────── Lectura ràpida ─────────────────────────
  {
    key: "speed-reading",
    slug: "lectura-rapida",
    name: "Lectura ràpida",
    blurb: "Funciona la lectura ràpida? Què en diu la ciència i com llegir de debò més de pressa.",
    title: "Lectura ràpida: tècniques, exercicis i què funciona",
    description:
      "Què poden donar les tècniques de lectura ràpida segons els estudis i com llegir més de pressa sense perdre comprensió. Amb un repàs de mètodes i exercicis.",
    h1: "Lectura ràpida: què funciona de debò",
    cluster: "lectura ràpida · tècniques de lectura ràpida · com llegir més ràpid",
    lead:
      "La lectura ràpida dona menys del que promet: amb pràctica, llegeixes una mica més de pressa, però diverses vegades més de pressa només a costa de la comprensió. Aquí tens, en poques paraules, per què, quins mètodes han estudiat els investigadors i què ajuda de debò a llegir més ràpid.",
    takeaways: [
      "Els ulls no llisquen per la línia, sinó que **salten i s'aturen**; llegeixes durant les aturades, que duren un quart de segon aproximadament.",
      "Només veus amb nitidesa una finestra petita: unes **14–15 lletres** a la dreta del punt que mires (mesurat en anglès). Cap entrenament no l'amplia gaire.",
      "Quan la velocitat supera de molt la normal, **la comprensió cau**: és la conclusió principal d'una gran revisió del 2016.",
      "El que ajuda de debò són coses senzilles: llegir molt, ampliar el vocabulari i els coneixements, llegir en diagonal a consciència i eliminar distraccions.",
    ],
    sections: [
      {
        id: "com-llegim",
        h2: "Com llegim de veritat",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "durada habitual d'una aturada de la mirada: és quan llegeixes" },
              { value: "7–9", label: "lletres – salt habitual dels ulls en anglès" },
              { value: "14–15", label: "lletres a la dreta que l'ull veu nítides (anglès)" },
            ],
          },
          {
            t: "p",
            text: "Els ulls es mouen per la línia amb salts ràpids, les **sacades**, i s'aturen en **fixacions**. Durant els salts gairebé no veiem res; llegim durant les aturades. Un lector expert fa unes quantes fixacions per segon.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Esquema del moviment dels ulls per la línia: fixacions com a punts, sacades com a fletxes, un retrocés",
            caption: "Fixacions (punts) i sacades (fletxes) en una línia de text. De vegades la mirada torna enrere: és una regressió.",
            brief: "Схема 16:9: строка каталанского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-каталански: fixació, sacada, regressió.",
          },
          {
            t: "p",
            text: "A cada fixació, només una zona petita és nítida: mesurat en anglès, unes 14–15 lletres a la dreta del punt i unes quantes a l'esquerra. Més enllà, les paraules són massa borroses per reconèixer-les. Aquest límit de l'ull és la raó principal per la qual les grans promeses dels cursos topen amb una paret.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Un 10–15 % dels moviments dels ulls en llegir van **enrere**. Aquestes regressions solen passar quan alguna cosa no s'ha entès. Formen part de la feina de comprendre; no són un mal hàbit que calgui eliminar.",
          },
        ],
      },
      {
        id: "metodes",
        h2: "Tècniques de lectura ràpida: què en diu la ciència",
        blocks: [
          {
            t: "p",
            text: "El 2016, un grup d'investigadors de referència en lectura va comparar amb cura les promeses dels cursos amb els estudis. Així queden els mètodes més populars.",
          },
          {
            t: "table",
            head: ["Mètode", "Què promet", "Què diuen els estudis"],
            rows: [
              ["**Llegir amb el dit o un punter**", "Els ulls es mouen de manera regular", "Ajuda a mantenir el ritme i l'atenció. No hi ha proves que llegeixis diverses vegades més de pressa amb tota la comprensió."],
              ["**Tota la línia d'un cop d'ull**", "Fer servir la visió perifèrica i captar-ne més", "La finestra nítida és petita. Les paraules de fora no les reconeixes: «veure» no és llegir."],
              ["**Apagar la veu interior**", "La subvocalització t'alenteix", "La veu interior ajuda més aviat a la comprensió, sobretot amb textos difícils."],
              ["**Apps de paraula en paraula** (RSVP)", "Sense moviments oculars innecessaris", "Treu la possibilitat de tornar enrere i la comprensió de textos difícils cau."],
              ["**Lectura en diagonal**", "Llegir només l'important", "Una estratègia legítima si saps que canvies detalls per velocitat."],
            ],
          },
          {
            t: "compare",
            good: { title: "Cert", items: ["Llegir en diagonal quan només importa el fons", "Un punter que manté l'atenció a la pàgina", "Fer una ullada als títols abans de llegir"] },
            bad: { title: "Fals", items: ["Tres vegades més ràpid amb la mateixa comprensió", "Entrenar per «veure» tota la pàgina d'un cop", "Apagar la veu interior"] },
          },
        ],
      },
      {
        id: "que-ajuda",
        h2: "Com llegir més ràpid: què ajuda de debò",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Llegeix més i més variat", text: "Els lectors experts són ràpids sobretot perquè reconeixen les paraules a l'instant. I això, perquè ja les han vistes moltes vegades." },
              { title: "Amplia el vocabulari", text: "Cada paraula desconeguda és una petita aturada. Com menys aturades, més fluida la lectura." },
              { title: "Acumula coneixements del tema", text: "Un tema conegut el llegeixes més de pressa i l'entens millor: hi ha menys coses noves per processar." },
              { title: "Fes una ullada primer", text: "Mira els títols, el primer paràgraf i la conclusió. Quan saps cap on va el text, es llegeix més fàcilment." },
              { title: "Llegeix en diagonal a consciència", text: "Per a molts textos del dia a dia, llegir en diagonal és just el que cal. L'important és ser honest que ho estàs fent." },
              { title: "Elimina distraccions", text: "Rellegir perquè l'atenció ha marxat costa més del que pot donar qualsevol mètode per als ulls." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Compara l'«abans» i el «després» per velocitat **i** comprensió: agafa textos de dificultat semblant, cronometra't, calcula les paraules per minut i resumeix breument el que has llegit. Repeteix-ho després d'un mes de lectura regular.",
          },
        ],
      },
      {
        id: "exercicis",
        h2: "Exercicis de lectura: la taula de Schulte i altres",
        blocks: [
          {
            t: "p",
            text: "La taula de Schulte i exercicis semblants en línia apareixen en molts cursos de lectura ràpida. Són un escalfament d'atenció divertit i mesurable, i el temps a la taula realment millora. Però les dades no mostren que millorin la lectura amb plena comprensió. Per això, entrena per gust de l'exercici en si.",
          },
          {
            t: "cta",
            href: "/tests-cognitius/taula-de-schulte",
            title: "Taula de Schulte en línia",
            text: "Troba els números de l'1 al 25 en ordre tan ràpid com puguis. Graelles de 3×3 a 7×7.",
            button: "Juga",
          },
        ],
      },
      {
        id: "mites",
        h2: "Funciona la lectura ràpida? Mites i fets",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Amb el mètode adequat llegeixes 1.000 paraules per minut i ho entens tot.", fact: "Quan la velocitat supera de molt la normal, la comprensió cau. A velocitats molt altes, això ja és llegir en diagonal." },
              { myth: "Tornar enrere a la línia és un mal hàbit.", fact: "Les regressions formen part de la lectura normal: ajuden a corregir malentesos." },
              { myth: "Una app que mostra les paraules d'una en una és el camí més curt per llegir millor.", fact: "Treu la possibilitat de tornar enrere i els textos difícils s'entenen pitjor." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Què és la lectura ràpida?", a: "Un conjunt de mètodes que prometen llegir molt més de pressa: punter, lectura de tota la línia, apagar la subvocalització, mostrar paraules d'una en una. Els cursos prometen velocitats diverses vegades superiors a les habituals." },
      { q: "Funcionen les tècniques de lectura ràpida?", a: "Llegir una mica més de pressa amb pràctica – sí. Diverses vegades més de pressa amb la mateixa comprensió – no. Els estudis mostren que a velocitats molt altes en realitat es llegeix en diagonal." },
      { q: "Com llegir més ràpid?", a: "Llegeix més, amplia el vocabulari i els coneixements, mira primer l'estructura del text, llegeix en diagonal a consciència quan només importa el fons i elimina distraccions. Els mètodes per als ulls hi afegeixen poc." },
      { q: "Tenen sentit els exercicis de lectura ràpida?", a: "Els exercicis oculars i la taula de Schulte acceleren el resultat en l'exercici mateix. No hi ha dades que acceleren de manera notable la lectura amb plena comprensió." },
      { q: "Cal apagar la veu interior?", a: "Els estudis mostren que la veu interior ajuda a la comprensió, sobretot amb textos difícils. Qui la reprimeix sol pagar-ho amb comprensió." },
      { q: "Quina és la velocitat lectora mitjana?", a: "Una gran metaanàlisi dona unes 238 paraules per minut per a adults que llegeixen en silenci en anglès. Per al català no hi ha una norma estàndard com aquesta, i la llargada de les paraules varia entre idiomes, així que compara només els teus resultats amb el mateix tipus de text." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/tests-cognitius/taula-de-schulte", title: "Taula de Schulte", body: "Exercici d'atenció i cerca visual en línia." },
      { href: "/jocs-de-logica/escriptura-en-mirall", title: "Escriptura en mirall", body: "Llegeix un text girat i respon la pregunta." },
      { href: "/articles/memoria-de-treball", title: "Memòria de treball", body: "Per què les frases llargues s'han de llegir dues vegades." },
    ],
    published: "2026-12-05",
  },

  // ───────────────────────── Com millorar la memòria ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "com-millorar-la-memoria",
    name: "Com millorar la memòria",
    blurb: "Què confirmen els estudis, si ajuden els jocs mentals i quins hàbits funcionen millor.",
    title: "Com millorar la memòria: què funciona de debò",
    description:
      "Com millorar la memòria segons els estudis: son, autoavaluació, repàs espaiat, exercici físic. I si els exercicis de memòria amb jocs mentals ajuden.",
    h1: "Com millorar la memòria: què funciona i què no",
    cluster: "com millorar la memòria · exercicis de memòria · jocs de memòria",
    lead:
      "El que més ajuda la memòria: dormir, posar-se a prova en lloc de rellegir, el repàs espaiat i l'exercici físic regular. Els jocs mentals milloren el teu resultat al mateix joc, però aporten poc a la memòria del dia a dia.",
    takeaways: [
      "**El son** consolida la memòria; dormir poc empitjora clarament l'atenció i l'aprenentatge.",
      "**Posar-se a prova** (recordar, no rellegir) ajuda la memòria més que llegir una vegada i una altra.",
      "**El repàs espaiat** al llarg de diversos dies guanya a memoritzar-ho tot de cop.",
      "**L'exercici aeròbic** s'associa a una millor memòria en la gent gran.",
      "**Els jocs mentals** milloren segur el resultat al joc, però aporten poc a la memòria quotidiana: tres grans fonts hi coincideixen.",
    ],
    sections: [
      {
        id: "que-funciona",
        h2: "Com millorar la memòria: què està demostrat",
        blocks: [
          {
            t: "table",
            head: ["Hàbit", "Per què ajuda", "Com començar"],
            rows: [
              ["**Son**", "La consolidació de la memòria passa sobretot mentre dormim; dormir poc empitjora l'atenció i l'aprenentatge", "Dorm a hores regulars, sobretot abans dels dies d'estudi"],
              ["**Posar-se a prova**", "Recuperar informació de memòria ajuda més que rellegir-la", "Després de llegir, tanca el llibre i escriu el que recordes"],
              ["**Repàs espaiat**", "Repassar al llarg de diversos dies funciona millor que tot d'una vegada", "Repassa al cap d'un dia, d'uns quants dies i d'una setmana"],
              ["**Exercici físic**", "L'activitat aeròbica s'associa a una millor memòria i a un hipocamp més gran en la gent gran", "Caminar a pas viu gairebé cada dia de la setmana"],
            ],
          },
          {
            t: "p",
            text: "La salut del cervell a llarg termini també s'associa a les relacions socials i a aprendre habilitats realment noves, com un idioma o un instrument.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Es pot recuperar la memòria?",
            text: "Els oblits solen tenir causes quotidianes: poc son, estrès, fer massa coses alhora, informació que només s'ha mirat per sobre i no s'ha après. El que no has memoritzat bé, no ho recordaràs. Si notes que la memòria t'ha empitjorat clarament, parla-ne amb un metge.",
          },
        ],
      },
      {
        id: "jocs",
        h2: "Exercicis de memòria amb jocs: ajuden de debò?",
        blocks: [
          { t: "p", text: "Els investigadors distingeixen dos tipus de progrés. Aquesta diferència és tota la història de l'entrenament cerebral." },
          {
            t: "compare",
            good: { title: "Transferència propera: segur", items: ["Més bon resultat al joc entrenat", "Millor resultat en tasques molt semblants", "Es nota en dies o setmanes"] },
            bad: { title: "Transferència llunyana: poques dades", items: ["Recordar noms i cites", "Seguir el fil d'una conversa llarga", "La intel·ligència i la vida diària en general"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "adults van entrenar 6 setmanes en línia (2010)" },
              { value: "2.832", label: "persones grans, seguides durant 10 anys (ACTIVE)" },
              { value: "2016", label: "gran revisió de les dades d'entrenament cerebral" },
            ],
          },
          {
            t: "table",
            head: ["Estudi", "Què es va fer", "Què es va trobar"],
            rows: [
              ["**Owen et al., 2010** (Nature)", "11.430 adults van entrenar memòria, raonament i atenció en línia durant sis setmanes", "Progrés en les tasques entrenades; en tests no entrenats, encara que semblants, gairebé cap"],
              ["**ACTIVE**, seguiment de 10 anys (2014)", "2.832 persones de més de 65 anys van fer entrenament de memòria, raonament o velocitat de processament", "Els beneficis en raonament i velocitat es van mantenir; en el grup de memòria es van esvair. Tots els grups van declarar menys dificultats en la vida diària (autoavaluació)"],
              ["**Simons et al., 2016** (revisió)", "Psicòlegs van revisar els estudis en què es basen les empreses d'entrenament cerebral", "Moltes dades de progrés en tasques entrenades, menys en tasques relacionades, gairebé cap en habilitats quotidianes"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "El 2016, la Comissió Federal de Comerç dels EUA (FTC) va arribar a un acord amb una empresa d'entrenament cerebral per unes promeses publicitàries considerades infundades. Les grans promeses sobre memòria, notes o alentir l'envelliment són un motiu per ser escèptic.",
          },
        ],
      },
      {
        id: "cinc-minuts",
        h2: "Entrenar la memòria: cinc minuts al dia",
        blocks: [
          { t: "p", text: "Combina els jocs de memòria amb el que tenen el suport de les dades. La clau no és dedicar-hi molt de temps, sinó la constància: cinc minuts cada dia donen més que una hora el cap de setmana, perquè el cervell consolida la informació mentre dorms entre sessions. Tria una hora fixa, per exemple després del cafè del matí o al tren de tornada, i deixa que l'hàbit s'enganxi a una rutina que ja tens. Si un dia te'l saltes, no intentis recuperar-lo el doble l'endemà; simplement continua com sempre. Una rutina diària senzilla:" },
          {
            t: "steps",
            items: [
              { title: "Escalfament amb un joc (2 min)", text: "Tria un que t'agradi: un trencaclosques, el joc de parelles o la taula de Schulte." },
              { title: "Recorda alguna cosa real (2 min)", text: "Sense notes, escriu tres idees d'ahir. Això és posar-se a prova." },
              { title: "Planifica el repàs (1 min)", text: "Apunta què repassaràs d'aquí a uns dies: així funciona l'espaiat." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Si la memòria et preocupa",
            text: "Els jocs no substitueixen una visita al metge. Si et preocupen canvis en la teva memòria o en la d'una persona propera, parla-ne amb un metge: té eines validades per a això. Vés amb compte també amb medicaments, vitamines i suplements «per a la memòria»: les promeses van molt per davant de les proves.",
          },
        ],
      },
      {
        id: "per-que-jugar",
        h2: "Llavors, per què jugar?",
        blocks: [
          { t: "p", text: "Un joc diari i curt pot ser un bon hàbit per si mateix. Només cal triar-lo pels motius adequats." },
          {
            t: "ul",
            items: [
              "**Cinc minuts d'atenció de veritat.** Sense notificacions, una sola tasca.",
              "**Progrés visible.** Millorar en el que entrenes és gratificant, i és un progrés real en aquella habilitat.",
              "**Baròmetre del dia.** El resultat canvia amb el son, l'estrès i l'hora, i això diu alguna cosa.",
              "**Diversió.** Un trencaclosques entretingut és millor que un desplaçament infinit per les xarxes.",
            ],
          },
          {
            t: "p",
            text: "Brainura és una app d'entrenament i entreteniment: diem que els jocs entrenen les tasques en què es basen, i no prometem que diagnostiquin, tractin o protegeixin de res.",
          },
        ],
      },
    ],
    faq: [
      { q: "Els jocs mentals ajuden a millorar la memòria?", a: "Milloren segur el resultat al mateix joc i en tasques molt semblants. Dades que millorin la memòria del dia a dia gairebé no n'hi ha." },
      { q: "Com millorar la memòria i la concentració?", a: "Sobretot amb la manera com aprens i recordes: dorm prou, posa't a prova en lloc de rellegir, repassa de manera espaiada, fes exercici i cuida les relacions. A la concentració també l'ajuda eliminar distraccions. Té molt més fonament que els jocs sols." },
      { q: "Com entrenar la memòria en el dia a dia?", a: "Combina uns quants hàbits: son regular, recordar sense ajuda el que has après durant el dia, repassar-ho al cap d'uns dies i caminar o fer un altre exercici aeròbic. L'efecte s'acumula setmana a setmana." },
      { q: "Es pot entrenar la memòria a curt termini?", a: "Entrenar tasques concretes, com recordar parelles de cartes o la posició d'objectes, millora aquella tasca. Per guanyar-hi en la vida diària calen tècniques deliberades: posar nom al que veus i imaginar imatges." },
      { q: "Quant de temps al dia per als jocs mentals?", a: "N'hi ha prou amb uns quants minuts. Un entrenament curt i regular és més fàcil de mantenir; les sessions llargues porten més cansament que benefici." },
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
      { href: "/tests-cognitius/test-de-memoria", title: "Test de memòria en línia", body: "Amplitud de la memòria a curt termini i de treball en dos minuts." },
      { href: "/articles/memoria-de-treball", title: "Memòria de treball", body: "Què és la memòria de treball i què l'ajuda de debò." },
      { href: "/jocs-de-logica/joc-de-parelles", title: "Joc de parelles", body: "Parelles de cartes, per jugar a l'instant." },
    ],
    published: "2026-12-05",
  },
];
