// Pàgines de tests en català (ca.brainura.app, 05.12.2026): 4 tests, sense test de velocitat lectora (no hi ha norma IReST per al català).
// Nucli — docs/growth/seo/pages/tests/<key>.ca.md, estat — STATUS_ca.md (repo de l'app).
// Frases de cerca: Google Keyword Planner, Espanya (català), 01.12.2026 (semantics_ca.md).
// Mateixos fets i fonts que l'EN. Tractament de «tu» (com a l'app), cometes «…».

import type { TestPageContent } from "./index";

const U = "2026-12-05";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const CA_TESTS: TestPageContent[] = [
  // ───────────────────────── Test de memòria ─────────────────────────
  {
    key: "memory-test",
    slug: "test-de-memoria",
    name: "Test de memòria",
    blurb: "Repeteix xifres en ordre, a la inversa o una seqüència de caselles. Descobreix la teva amplitud de memòria.",
    title: "Test de memòria en línia: memòria a curt termini",
    description:
      "Test de memòria gratuït en línia: recorda xifres en ordre, a la inversa o caselles d'una graella i descobreix l'amplitud de la teva memòria a curt termini.",
    h1: "Test de memòria en línia",
    lead:
      "Quantes xifres pots retenir al cap? Aquest test de memòria et mostra una seqüència, la repeteixes, i la següent és un element més llarga. Tria xifres en ordre, xifres a la inversa (una prova de memòria de treball) o una seqüència de caselles en una graella, és a dir, memòria visual.",
    sections: [
      {
        id: "que-mesura",
        h2: "Què mesura aquest test de memòria",
        blocks: [
          {
            t: "p",
            text: "Mesura la teva **amplitud de memòria**: la seqüència més llarga que repeteixes sense errors just després de veure-la. Les tasques d'amplitud són de les més antigues de la psicologia: repetir xifres forma part de molts tests cognitius estandarditzats, i la versió de la graella prové de la idea dels blocs de Corsi.",
          },
          {
            t: "table",
            head: ["Mode", "Què posa a prova", "Amplitud habitual en adults"],
            rows: [
              ["**Xifres**", "Memòria a curt termini: retenir i repetir xifres", "unes 6–8 xifres"],
              ["**Xifres a la inversa**", "Memòria de treball: retenir i girar l'ordre", "unes 4–6 xifres"],
              ["**Seqüència de caselles**", "Memòria visual de llocs i del seu ordre", "unes 5–7 caselles"],
            ],
          },
        ],
      },
      {
        id: "passos",
        h2: "Com funciona el test",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Tria el mode", text: "Xifres, xifres a la inversa o graella, i prem «Comença»." },
              { title: "Observa", text: "Les xifres apareixen una darrere l'altra; a la graella, les caselles s'il·luminen en ordre." },
              { title: "Repeteix", text: "Escriu les xifres (en el mode invers, comença pel final) o toca les caselles en el mateix ordre." },
              { title: "Seqüència més llarga", text: "Cada resposta correcta afegeix un element. T'has equivocat? Tens un segon intent amb la mateixa longitud." },
              { title: "La teva amplitud", text: "Dos errors seguits acaben el test. El resultat és la seqüència més llarga que has repetit sense errors." },
            ],
          },
        ],
      },
      {
        id: "resultat",
        h2: "Què vol dir el teu resultat",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "estimació clàssica de Miller per a xifres en ordre" },
              { value: "3–5", label: "unitats alhora segons estudis posteriors" },
              { value: "5–6", label: "blocs al test de Corsi en adults sans" },
            ],
          },
          {
            t: "p",
            text: "Durant dècades, la referència va ser el «set, més o menys dos» de George Miller, i és cert que la majoria d'adults repeteixen 6–8 xifres en ordre. La recerca posterior va mostrar que el límit real és més a prop de **3–5 unitats**: arribem a set perquè repetim les xifres mentalment i les agrupem. Un telèfon com «612 345 678» el recordem en grups.",
          },
          {
            t: "p",
            text: "L'amplitud inversa sol ser d'un a tres elements més curta: girar l'ordre ocupa part de la capacitat. L'amplitud visual a la graella és una mica més petita que la de xifres.",
          },
          {
            t: "callout",
            kind: "note",
            text: "En línia, els resultats varien més que al laboratori: hi influeixen les distraccions, la mida de la pantalla i l'escriptura. El més útil és el teu propi patró, per exemple si rendeixes millor al matí o després d'haver dormit prou.",
          },
        ],
      },
      {
        id: "curt-termini",
        h2: "Memòria a curt termini: com recordar seqüències llargues",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Agrupa", text: "Ajunta les xifres en parelles o trios a mesura que apareixen. Sis xifres es converteixen en tres nombres de dues xifres, com en un número de telèfon." },
              { title: "Repeteix mentalment", text: "Repetir amb ritme dins el cap manté la seqüència fresca fins que respons." },
              { title: "A la graella, mira la forma", text: "En lloc de casella per casella, segueix el camí que dibuixen: una línia, una ziga-zaga, un racó." },
              { title: "En mode invers, gira de seguida", text: "Posa cada xifra nova davant de les que ja tens: al final, la seqüència invertida ja és a punt." },
            ],
          },
          {
            t: "p",
            text: "La diferència entre la memòria a curt termini i la [memòria de treball](/articles/memoria-de-treball) l'expliquem en un article a part. Aquí n'hi ha prou de saber que el mode «xifres en ordre» posa a prova la memòria a curt termini, i el mode «a la inversa» també demana processar.",
          },
        ],
      },
      {
        id: "entrenar",
        h2: "Es pot entrenar el resultat?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "xifres: amplitud d'un estudiant després de més de 200 hores d'entrenament" },
              { value: "≈ 6", label: "lletres: la seva amplitud de lletres no va canviar" },
            ],
          },
          {
            t: "p",
            text: "En un estudi famós, un estudiant convertia els grups de xifres en temps de cursa que coneixia bé. La seva amplitud de xifres va créixer moltíssim, però la de lletres es va quedar igual. Els estudis d'entrenament cerebral mostren el mateix quadre: el progrés és real, **però sobretot en la tasca que entrenes**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Hi ha un test per a la memòria fotogràfica.",
                fact: "Gairebé no hi ha dades convincents de memòria fotogràfica real en adults. Les persones amb una memòria excepcional gairebé sempre fan servir tècniques entrenades.",
              },
            ],
          },
          {
            t: "p",
            text: "Per a l'atenció, prova la [taula de Schulte](/tests-cognitius/taula-de-schulte); com gestiones les interferències t'ho mostra el [test de Stroop](/tests-cognitius/test-de-stroop). Què ajuda de debò la memòria, ho trobaràs a l'article [com millorar la memòria](/articles/com-millorar-la-memoria). Si vols posar a prova la ment amb més tasques, l'app Brainura té 27 jocs curts.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Quin és un bon resultat en un test de memòria?",
        a: "La majoria d'adults repeteixen 6–8 xifres en ordre i 4–6 a la inversa. A la graella, normalment 5–7 caselles. El resultat depèn del son, l'estrès i la concentració: fes el test unes quantes vegades i fixa't en el teu nivell habitual, no en un sol intent.",
      },
      {
        q: "Quina diferència hi ha entre memòria a curt termini i memòria de treball?",
        a: "La memòria a curt termini reté informació uns segons, per exemple un telèfon que t'acaben de dir. La memòria de treball, a més, et permet manipular-la: girar-la, combinar-la, calcular. Repetir xifres en ordre és memòria a curt termini; a la inversa, memòria de treball.",
      },
      {
        q: "És un test d'Alzheimer o de demència?",
        a: "No. És un exercici breu per curiositat i per entrenar, no una prova mèdica, i un mal resultat un dia concret gairebé no vol dir res. Si et preocupen canvis en la teva memòria o en la d'una persona propera, parla-ne amb un metge: té eines validades per a això.",
      },
      {
        q: "Existeix un test de memòria fotogràfica?",
        a: "En essència, no: gairebé no hi ha proves de memòria fotogràfica real en adults. Les imatges molt vives (memòria eidètica) s'han descrit en uns pocs infants, però pràcticament no en adults. Les persones amb memòria excepcional es basen en tècniques entrenades, no en una «càmera al cap».",
      },
      {
        q: "Es pot ampliar l'amplitud de memòria?",
        a: "Amb pràctica i estratègies, sí, però sobretot per al material entrenat. En un estudi famós, un estudiant va passar d'unes 7 xifres a 80 en més de 200 hores convertint els grups de xifres en temps de cursa, però en lletres es va quedar en les 6 habituals.",
      },
      {
        q: "Per què les xifres són més fàcils de recordar que la graella?",
        a: "Les xifres es repeteixen fàcilment de cap. Els punts d'una graella costa convertir-los en paraules, així que depenen més de la memòria visoespacial. Molta gent és clarament més forta en una de les dues coses.",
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
      title: "Entrena la memòria uns minuts al dia",
      body: "Brainura té jocs de memòria com «Parelles de cartes» i «Matriu mental» que creixen amb tu, i 25 jocs curts més per a l'atenció, la rapidesa i la lògica. Sense anuncis.",
    },
    updated: U,
  },

  // ───────────────────────── Test de Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-de-stroop",
    name: "Test de Stroop",
    blurb: "Tria el color de la tinta, no la paraula. Mesura el teu efecte Stroop.",
    title: "Test de Stroop en línia: mesura el teu efecte Stroop",
    description:
      "Test de Stroop en línia: tria el color de la tinta, no la paraula. El teu efecte Stroop en mil·lisegons i per què aquí la lectura et fa nosa.",
    h1: "Test de Stroop en línia",
    lead:
      "Els noms dels colors estan escrits amb tinta de colors. Fes clic al **color de la tinta**, no al que llegeixes. Sembla fàcil fins que la paraula i el color comencen a contradir-se. Una ronda dura un minut aproximadament.",
    sections: [
      {
        id: "com-funciona",
        h2: "Com funciona el test de Stroop: paraula i color",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "paraules, una darrere l'altra" },
              { value: "4", label: "colors: vermell, verd, blau, groc" },
              { value: "½", label: "de les paraules coincideix amb el seu color" },
            ],
          },
          {
            t: "p",
            text: "En la meitat de les paraules, el significat i el color coincideixen (**coincidents**); en l'altra meitat, no (**no coincidents**). Fes clic al botó del color de la tinta o prem 1, 2, 3 o 4 al teclat.",
          },
          {
            t: "table",
            caption: "El teu resultat",
            head: ["Indicador", "Què vol dir"],
            rows: [
              ["Coincidents", "Temps mitjà per a les paraules que coincideixen"],
              ["No coincidents", "Temps mitjà per a les paraules en conflicte"],
              ["**Efecte Stroop**", "La diferència: el preu de la interferència"],
              ["Precisió", "Percentatge de respostes correctes; al temps només compten les correctes"],
            ],
          },
        ],
      },
      {
        id: "exemple",
        h2: "Com llegir el resultat: un exemple",
        blocks: [
          {
            t: "table",
            caption: "Exemple (xifres inventades)",
            head: ["Indicador", "Xifra", "Què vol dir"],
            rows: [
              ["Coincidents", "640 ms", "Ràpid: paraula i color diuen el mateix"],
              ["No coincidents", "780 ms", "Més lent: la paraula fa nosa"],
              ["**Efecte Stroop**", "140 ms", "780 − 640: el preu de la interferència"],
              ["Precisió", "96 %", "Gairebé sense errors: els temps són comparables"],
            ],
            note: "Exemple inventat per explicar-ho. Els teus valors depenen del dispositiu, l'hora i el cansament: compara només els teus intents.",
          },
          {
            t: "callout",
            kind: "note",
            text: "El test no mesura la intel·ligència ni fa cap diagnòstic. Només mostra fins a quin punt la lectura automàtica t'interfereix en aquesta tasca.",
          },
        ],
      },
      {
        id: "efecte",
        h2: "Per què costa tant: l'efecte Stroop",
        blocks: [
          {
            t: "p",
            text: "Un lector expert llegeix de manera automàtica: no pots mirar una paraula coneguda sense llegir-la. Anomenar un color, en canvi, és un pas deliberat. Quan les dues vies porten a respostes diferents, la paraula llegida competeix amb el color que has de dir, i resoldre aquest conflicte demana temps. És el que passa quan veus la paraula «VERMELL» escrita en blau.",
          },
          {
            t: "table",
            head: ["Explicació", "Idea"],
            rows: [
              ["**Velocitat de processament**", "La paraula es processa més de pressa que el color i arriba primer"],
              ["**Automaticitat**", "Llegir demana menys atenció que anomenar colors: passa sol"],
              ["**Models actuals**", "Combinen les dues idees: la via més forta i més entrenada interfereix fins que l'atenció la frena"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "L'experiment original de 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "paraules en una targeta a l'experiment de Stroop" },
              { value: "≈ 74 %", label: "més temps amb conflicte que amb quadrats de colors" },
              { value: "≈ 400", label: "estudis sobre l'efecte a la revisió de 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop va comparar la rapidesa amb què els participants anomenaven el color de la tinta de paraules en conflicte i el color de simples quadrats. Llegir les paraules en veu alta, en canvi, gairebé no es veia afectat pel color de la tinta. Aquesta **asimetria** és el cor de l'efecte: el procés automàtic interfereix en el controlat, però no a l'inrevés.",
          },
        ],
      },
      {
        id: "usos",
        h2: "Per a què serveix la tasca de Stroop",
        blocks: [
          {
            t: "p",
            text: "La tasca de Stroop posa en relleu la capacitat de frenar un hàbit fort i s'ha convertit en una mesura estàndard de la **inhibició** – una de les funcions executives principals, al costat de la memòria de treball i la flexibilitat cognitiva. Les seves variants es fan servir per estudiar:",
          },
          { t: "ul", items: ["l'atenció", "l'envelliment", "el cansament", "el bilingüisme"] },
          {
            t: "callout",
            kind: "warning",
            text: "Els especialistes fan servir versions estandarditzades dins d'una avaluació més àmplia i amb normes pròpies. Un test en línia no avalua res, però és una manera concreta de veure com funciona la teva atenció.",
          },
        ],
      },
      {
        id: "variants",
        h2: "Variants de la tasca de Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Tasca"],
            rows: [
              ["**Emocional**", "Anomena el color de paraules amb càrrega emocional; el retard mostra què capta l'atenció"],
              ["**Numèrica**", "Tria el número físicament més gran quan el número més gran està imprès amb lletra més petita"],
              ["**Espacial**", "Respon a la direcció d'una fletxa o a la paraula «ESQUERRA» al costat equivocat"],
              ["**Inversa**", "Llegeix la paraula i ignora el color: molt més fàcil, la mateixa asimetria que l'original"],
            ],
          },
        ],
      },
      {
        id: "millorar",
        h2: "Com millorar el resultat",
        blocks: [
          {
            t: "p",
            text: "Amb la pràctica, la diferència entre paraules coincidents i no coincidents sol reduir-se. A molta gent l'ajuden dos trucs:",
          },
          {
            t: "ul",
            items: [
              "**Desenfoca una mica la mirada**, perquè vegis una taca de color i no una paraula.",
              "**Digues el color mentalment** abans que la paraula «s'escoli» al pensament.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "La velocitat i la precisió estiren en direccions diferents, així que vigila totes dues. Un efecte Stroop petit amb molts errors no és el millor resultat.",
          },
          {
            t: "p",
            text: "Per a la cerca visual, prova la [taula de Schulte](/tests-cognitius/taula-de-schulte); per a la rapidesa pura, el [test de reflexos](/tests-cognitius/test-de-reflexos). A l'app Brainura, el joc «Test de Stroop» és un dels 27 jocs curts amb nivells que s'adapten a tu; un altre test d'atenció és el «Test de Bourdon».",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Què és l'efecte Stroop?",
        a: "El retard que apareix quan el significat d'una paraula i el color en què està escrita es contradiuen. Anomenar el color de la paraula «VERMELL» escrita amb tinta blava costa més i fa equivocar més sovint que amb una paraula que coincideix amb el seu color.",
      },
      {
        q: "Què és el test de Stroop?",
        a: "Una tasca en què anomenes o cliques el color de la tinta de paraules de colors tan ràpid com pots i n'ignores el significat. Mesura sobretot la capacitat de frenar una resposta automàtica (llegir) en favor de la demanada (dir el color), és a dir, la inhibició – una de les funcions executives.",
      },
      {
        q: "Quin és un bon resultat?",
        a: "Gairebé tothom respon més lentament a les paraules en conflicte, així que una diferència positiva és normal. Una diferència petita amb una precisió alta vol dir que gestiones bé la interferència. El resultat varia una mica d'un intent a l'altre: compara diversos intents al mateix dispositiu.",
      },
      {
        q: "Qui va descobrir l'efecte Stroop?",
        a: "El psicòleg nord-americà John Ridley Stroop va publicar el seu experiment clàssic el 1935, a la tesi doctoral. Ja se sabia que anomenar colors és més lent que llegir paraules, però Stroop va mostrar com d'intensament les paraules en conflicte frenen l'anomenament dels colors.",
      },
      {
        q: "Puc fer el test si em costa distingir colors?",
        a: "Pots provar-ho, però si un dels quatre colors et costa de distingir, el resultat mesurarà la teva visió dels colors i no l'efecte Stroop. Per si de cas, els noms dels colors són escrits als botons.",
      },
      {
        q: "És una prova mèdica o diagnòstica?",
        a: "No. Els especialistes fan servir versions estandarditzades de la tasca de Stroop dins d'una avaluació més àmplia. Aquesta versió en línia és per curiositat i per entrenar, i el resultat no diu res de la teva salut.",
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
      title: "Juga al Test de Stroop cada dia",
      body: "El joc «Test de Stroop» de l'app Brainura es fa més difícil a poc a poc amb tu, i t'hi esperen 26 jocs curts més per a la memòria, l'atenció i la lògica. Sense anuncis.",
    },
    updated: U,
  },

  // ───────────────────────── Test de reflexos ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-de-reflexos",
    name: "Test de reflexos",
    blurb: "Toca quan la zona es posi verda. Cinc intents, mitjana en mil·lisegons.",
    title: "Test de reflexos en línia: temps de reacció en ms",
    description:
      "Test de reflexos gratuït en línia: fes clic quan la zona es posi verda i mesura el teu temps de reacció en mil·lisegons. Què és normal i què hi influeix.",
    h1: "Test de reflexos en línia",
    lead:
      "Espera que la zona es posi verda i fes clic tan ràpid com puguis (o toca la pantalla, o prem la barra espaiadora). Després de cinc intents tindràs el resultat – la mitjana en mil·lisegons. Gratuït i sense registre.",
    sections: [
      {
        id: "com-funciona",
        h2: "Com funciona el test de reflexos",
        blocks: [
          { t: "p", text: "És un test de **reacció simple**: un senyal, una resposta." },
          {
            t: "steps",
            items: [
              { title: "Comença", text: "Fes clic a la zona: es posa vermella." },
              { title: "Espera", text: "1,5–4,5 segons: el moment no es pot endevinar." },
              { title: "Clic al verd", text: "El temps corre quan la zona es posa verda i s'atura amb el clic, el toc o la tecla." },
              { title: "Cinc vegades", text: "Veus cada temps, l'intent més ràpid i el més lent, i la mitjana." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Per a un resultat honest, fixa't en la **mitjana**, no en un sol clic: un clic amb sort no vol dir res, cinc intents seguits compensen l'atzar. La millor mitjana es desa en aquest navegador.",
          },
        ],
      },
      {
        id: "norma",
        h2: "Temps de reacció mitjà d'una persona: què és normal",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "a la llum, al laboratori" },
              { value: "≈ 160 ms", label: "al so, al laboratori" },
              { value: "250–350 ms", label: "habitual en tests de navegador" },
            ],
          },
          {
            t: "p",
            text: "El temps de reacció es mesura des de fa més de 150 anys. Les revisions d'estudis de laboratori donen uns 190 ms a la llum i 160 ms al so en estudiants universitaris, mesurats amb equips que gairebé no hi afegeixen retard.",
          },
          {
            t: "p",
            text: "Les mesures en línia sempre donen més. Una pantalla de 60 Hz dibuixa una imatge nova només cada 16,7 ms, el navegador necessita un instant per mostrar el verd, i el ratolí, el teclat i sobretot les pantalles tàctils hi afegeixen el seu propi retard. Els resultats d'una mateixa persona en dos dispositius poden variar 30–60 ms.",
          },
          {
            t: "table",
            head: ["Mitjana en aquest test", "Què sol voler dir"],
            rows: [
              ["Menys de 200 ms", "Molt ràpid o un equip molt ràpid (ratolí amb cable, monitor d'alta freqüència)"],
              ["200–250 ms", "Reacció ràpida"],
              ["250–350 ms", "Interval habitual en tests de navegador"],
              ["Més de 350 ms", "Més lent del normal: sovint mòbil, cansament o distraccions"],
            ],
            note: "Orientació, no norma. El test no substitueix una visita mèdica: el resultat no diu res de la teva salut.",
          },
        ],
      },
      {
        id: "llum-so",
        h2: "Llum o so: a què reaccionem més ràpid",
        blocks: [
          {
            t: "p",
            text: "Reaccionem més ràpid al so que a la llum: al laboratori, uns 160 ms contra 190 ms. Per això els tests amb senyal sonor sempre donen xifres millors que els visuals, i els resultats de tests diferents no es poden comparar directament.",
          },
          {
            t: "p",
            text: "Aquí el senyal és visual: la zona canvia de color. Per tant, també compten la pantalla, la distància de la mirada i la llum de l'habitació. Un sol fort a la pantalla del mòbil o una finestra darrere el monitor poden afegir desenes de mil·lisegons perquè l'ull tarda més a notar el canvi de color. Si vols comparar resultats setmana a setmana, seu al mateix lloc, amb una llum semblant i amb el mateix dispositiu.",
          },
          {
            t: "callout",
            kind: "note",
            title: "No és la prova de reflexos del metge",
            text: "Quan busques «test de reflexos», potser trobes l'exploració del reflex del genoll amb un martellet. És una altra cosa: un reflex és una resposta automàtica de la medul·la espinal, mentre que aquí es mesura una reacció conscient a un senyal esperat.",
          },
        ],
      },
      {
        id: "factors",
        h2: "Què influeix en el temps de reacció",
        blocks: [
          {
            t: "table",
            head: ["Factor", "Efecte"],
            rows: [
              ["**Son**", "La manca de son alenteix clarament les respostes, les fa irregulars i provoca lapsus d'atenció."],
              ["**Edat**", "Una anàlisi de milers d'adults al Regne Unit mostra que la reacció simple s'alenteix gradualment amb l'edat, mentre augmenten les diferències entre persones."],
              ["**Atenció**", "Una ment que divaga, un mòbil que vibra o una sèrie llarga es mengen mil·lisegons."],
              ["**Escalfament**", "El primer intent d'una sèrie sol ser el més lent."],
              ["**Dispositiu**", "Freqüència de refresc de la pantalla, retard d'entrada i càrrega del navegador."],
            ],
          },
        ],
      },
      {
        id: "simple-eleccio",
        h2: "Reacció simple i reacció d'elecció",
        blocks: [
          {
            t: "table",
            head: ["Tasca", "Què ha de fer el cervell", "Exemple"],
            rows: [
              ["**Reacció simple**", "Detectar el senyal i donar una resposta", "Aquest test"],
              ["**Reacció d'elecció**", "Triar entre diverses respostes: el temps de decisió creix amb el nombre d'opcions (llei de Hick, 1952)", "Cada color té la seva tecla"],
              ["**Amb interferència**", "A més, frenar una resposta automàtica errònia", "[Test de Stroop](/tests-cognitius/test-de-stroop)"],
            ],
          },
        ],
      },
      {
        id: "conductor",
        h2: "Temps de reacció al volant i resultats honestos",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Prepara't", text: "El dit al botó del ratolí, al ratolí tàctil o a la barra espaiadora." },
              { title: "Alleuja l'ordinador", text: "Tanca pestanyes pesades i desactiva l'estalvi d'energia del portàtil." },
              { title: "Escalfa", text: "Considera la primera sèrie una prova i compta només les dues o tres següents." },
              { title: "Compara amb honestedat", text: "Només amb els teus resultats anteriors al mateix dispositiu." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "I el temps de reacció d'un conductor?",
            text: "Per calcular la distància de frenada se sol suposar un segon aproximadament. No contradiu els 250 ms d'aquest test: al volant primer cal adonar-se d'un perill inesperat, reconèixer-lo, decidir frenar i passar el peu al pedal. Aquí esperes un sol senyal conegut amb el dit a punt.",
          },
        ],
      },
      {
        id: "entrenar",
        h2: "Es pot entrenar el temps de reacció?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Qui entrena els reflexos en un joc ho farà tot més de pressa.",
                fact: "Et tornes més ràpid en la tasca que entrenes. Hi ha moltes menys proves que això es transfereixi a habilitats quotidianes completament diferents.",
              },
            ],
          },
          {
            t: "p",
            text: "Un test com aquest mostra com estàs avui, no què vals. La base sòlida per a respostes ràpides és el son, l'exercici regular i menys distraccions. Si t'agraden aquests reptes, Brainura ofereix el joc «Reflexos» i 26 jocs curts més per a la memòria, l'atenció, la rapidesa i la lògica; la dificultat s'adapta a tu.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Quin és un bon temps de reacció?",
        a: "En un test de navegador com aquest, una mitjana de fins a 250 ms es considera ràpida, però els resultats de molta gent són entre 250 i 350 ms. El dispositiu hi afegeix el seu propi retard, així que la xifra és més útil quan compares els teus resultats amb la mateixa pantalla i el mateix ratolí.",
      },
      {
        q: "Quin és el temps de reacció mitjà d'una persona?",
        a: "En estudis de laboratori amb equips especials, la reacció visual simple d'un adult jove és d'uns 190–250 ms; al so, normalment una mica més ràpida que a la llum. En tests de navegador els valors són més alts pel retard de la pantalla i de l'entrada.",
      },
      {
        q: "Per què reacciono més lentament al mòbil?",
        a: "La pantalla tàctil i la pantalla del mòbil afegeixen retard entre el canvi de color i el registre del toc. Els valors més baixos els mesuraràs en un ordinador amb ratolí amb cable i un monitor d'alta freqüència.",
      },
      {
        q: "La reacció s'alenteix amb l'edat?",
        a: "De mitjana, sí. Estudis grans mostren que la reacció simple s'alenteix gradualment en l'edat adulta, més clarament en la vellesa, però les diferències entre persones són grans.",
      },
      {
        q: "Quin és el temps de reacció d'un conductor?",
        a: "Per calcular la distància de frenada se sol suposar un segon aproximadament, perquè al volant cal adonar-se del perill, reconèixer-lo i passar el peu al pedal. Aquest test només mesura la reacció simple a un senyal esperat, no la manera de conduir.",
      },
      {
        q: "Què passa si faig clic massa aviat?",
        a: "L'intent no compta i la ronda es repeteix. L'espera fins al verd és aleatòria (1,5–4,5 segons), així que no val la pena endevinar.",
      },
      {
        q: "Per què en atletisme una reacció de menys de 0,1 segons és sortida nul·la?",
        a: "Segons les normes d'atletisme, una resposta al tret de sortida més ràpida de 0,100 s és sortida nul·la: se suposa que una resposta real al so no pot ser tan ràpida, de manera que l'atleta ha sortit abans del tret.",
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
      title: "Entrena els reflexos cada dia",
      body: "A l'app Brainura t'esperen el joc «Reflexos» i 26 jocs curts més per a la memòria, l'atenció i la lògica. Cinc minuts al dia, sense anuncis.",
    },
    updated: U,
  },

  // ───────────────────────── Taula de Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "taula-de-schulte",
    name: "Taula de Schulte",
    blurb: "Troba els números de l'1 al 25 en ordre. Exercici clàssic d'atenció i cerca visual.",
    title: "Taula de Schulte en línia: exercici d'atenció gratuït",
    description:
      "Taula de Schulte en línia: troba els números en ordre en graelles de 3×3 a 7×7 i mesura el teu temps. Pla setmanal i consells de visió perifèrica.",
    h1: "Taula de Schulte en línia",
    lead:
      "Troba els números de l'1 al 25 en ordre tan ràpid com puguis: tria una graella, prem «Comença» i toca els números un per un. Els errors compten, però no aturen el rellotge. La taula de Schulte és un exercici clàssic d'atenció.",
    sections: [
      {
        id: "que-es",
        h2: "Què és la taula de Schulte",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "graella clàssica, números de l'1 al 25" },
              { value: "3×3 – 7×7", label: "mides d'aquesta pàgina" },
              { value: "≈ 5 min", label: "al dia n'hi ha prou" },
            ],
          },
          {
            t: "p",
            text: "Un quadrat amb números col·locats a l'atzar: la tasca és trobar-los en ordre creixent. Porta el nom del psiquiatre alemany Walter Schulte i originalment servia per observar l'atenció: amb quina rapidesa algú es concentra en la tasca, si manté el ritme i quan arriba el cansament.",
          },
          {
            t: "p",
            text: "Avui es fa servir sobretot per entrenar: als cursos de lectura ràpida es diu que acostuma l'ull a captar més d'un sol cop d'ull, i molta gent la tria com a escalfament breu de l'atenció abans de treballar o estudiar.",
          },
        ],
      },
      {
        id: "pas-a-pas",
        h2: "Pas a pas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Tria una graella", text: "Per començar n'hi ha prou amb 3×3 o 4×4; la clàssica és 5×5." },
              { title: "Prem «Comença»", text: "Apareixen els números i el temps corre." },
              { title: "Toca en ordre", text: "Primer l'1, després el 2, el 3 i així fins al final. Els números trobats s'esvaeixen." },
              { title: "Mira el resultat", text: "En l'últim número el rellotge s'atura i veus el temps i els errors." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "La mirada al centre",
            text: "En les graelles de costat parell (4×4, 6×6), un puntet vermell marca el centre; en les de costat senar, el centre és la casella del mig. Mantén-hi la mirada i busca el número següent amb la visió perifèrica, no mirant casella per casella.",
          },
        ],
      },
      {
        id: "pla-setmanal",
        h2: "Com entrenar: un pla setmanal senzill",
        blocks: [
          {
            t: "table",
            head: ["Dies", "Què fer", "Per què"],
            rows: [
              ["1–2", "Dues o tres graelles de 4×4 amb calma", "Trobar el ritme: centre, mirada, ordre"],
              ["3–4", "Tres graelles de 5×5", "La mida clàssica, el primer rècord"],
              ["5", "Una de 5×5 i una de 6×6", "Comprovar que el progrés no és casualitat"],
              ["6–7", "De tres a cinc graelles de 5×5 a qualsevol hora", "Comparar matí i vespre"],
            ],
            note: "Un exemple, no una norma: la constància compta més que el nombre de graelles.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Errors típics",
            text: "Perseguir el temps a costa de la precisió, mirar fixament cada número en lloc d'usar la visió perifèrica i continuar jugant quan el cansament ja espatlla el resultat.",
          },
        ],
      },
      {
        id: "visio-periferica",
        h2: "Visió perifèrica: entrenament per a temps més ràpids",
        blocks: [
          {
            t: "ul",
            items: [
              "**Afluixa la mirada.** Saltar de casella en casella és lent; una mirada suau al centre ajuda a captar els números de les vores.",
              "**Primer mira tota la graella.** Abans de buscar l'1, deixa que els ulls passin per totes les caselles: algunes posicions es queden soles a la memòria.",
              "**Mantén un ritme regular.** Les presses porten a errors i a buscar números que ja has trobat. Primer la precisió; la velocitat ja vindrà.",
              "**Quan sigui fàcil, agafa una graella més gran.** Si el 5×5 et surt sol, prova el 6×6 i el 7×7.",
              "**Para mentre el temps millora.** De tres a cinc graelles n'hi ha prou; quan el temps comença a pujar, és el senyal per plegar.",
            ],
          },
          {
            t: "p",
            text: "Si entrenes per a la [lectura ràpida](/articles/lectura-rapida), llegeix també què en diu la ciència: la visió perifèrica té límits que l'entrenament no mou.",
          },
        ],
      },
      {
        id: "vermella-negra",
        h2: "La taula vermella i negra de Gorbov i altres variants",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Com funciona", "Què hi afegeix"],
            rows: [
              ["**Lletres**", "L'alfabet en lloc de números", "Un ordre de cerca nou"],
              ["**A la inversa**", "Del 25 a l'1", "Trenca l'hàbit de comptar endavant"],
              ["**Taula vermella i negra** (Gorbov-Schulte)", "Números de dos colors: negres en ordre creixent, vermells en ordre decreixent, alternant", "Canviar l'atenció entre dues tasques"],
            ],
          },
          {
            t: "p",
            text: "La taula vermella i negra de Gorbov es considera força més difícil que la normal: portes dos comptes alhora al cap, i això ja és un exercici d'atenció flexible. Aquesta variant només té sentit quan la versió clàssica ja et resulta fàcil.",
          },
        ],
      },
      {
        id: "beneficis",
        h2: "Què dona i què no dona la taula de Schulte",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Dona",
              items: ["Una cerca de números a la graella cada cop més ràpida", "Un escalfament d'atenció breu i honest", "L'ocasió de veure com el son i el cansament afecten l'atenció"],
            },
            bad: {
              title: "No dona (segons les dades actuals)",
              items: ["Llegir molt més de pressa amb la mateixa comprensió", "Més atenció en la vida diària, fora de la graella"],
            },
          },
          {
            t: "p",
            text: "Les revisions d'estudis sobre la lectura mostren que aquests exercicis oculars no ensenyen a llegir molt més de pressa sense perdre comprensió. Les revisions sobre l'entrenament cerebral troben que el progrés es queda sobretot en la tasca entrenada. Per això, pren la graella com un exercici d'atenció, no com una drecera cap a la lectura ràpida.",
          },
          {
            t: "cta",
            href: "/tests-cognitius/test-de-stroop",
            title: "Un altre exercici d'atenció",
            text: "Test de Stroop: tria el color de la tinta, no la paraula, i observa com la lectura automàtica hi interfereix.",
            button: "Al test",
          },
          {
            t: "p",
            text: "La rapidesa pura la mesuraràs amb el [test de reflexos](/tests-cognitius/test-de-reflexos).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Què és la taula de Schulte?",
        a: "Una graella quadrada (la clàssica és de 5×5) amb els números de l'1 al 25 en ordre aleatori. La tasca és trobar-los i assenyalar-los en ordre creixent tan ràpid com puguis. Es fa servir per entrenar l'atenció, la cerca visual i la visió perifèrica.",
      },
      {
        q: "Què entrena aquesta graella?",
        a: "Sobretot la cerca visual i l'atenció sostinguda: aprens a trobar ràpidament el número que busques entre d'altres de semblants. Sovint es diu que amplia el camp visual, però no n'hi ha proves convincents. És més honest dir que entrenes aquesta tasca.",
      },
      {
        q: "Quin és un bon temps en el 5×5?",
        a: "Per a la versió en línia no hi ha una norma comuna: el temps depèn del dispositiu, la mida de la graella i la manera de tocar. En els primers entrenaments el resultat sol millorar de pressa, així que fixa't en el teu rècord, no en el dels altres.",
      },
      {
        q: "Quant cal entrenar cada dia?",
        a: "N'hi ha prou amb unes quantes graelles, uns 5 minuts al dia. L'entrenament breu i regular funciona millor que una sessió llarga, i quan arriba el cansament, el temps deixa de millorar.",
      },
      {
        q: "La graella ajuda a llegir més de pressa?",
        a: "Els cursos de lectura ràpida la fan servir perquè l'ull capti més d'un sol cop d'ull. Els investigadors de la lectura en són escèptics: la graella sola no accelera la lectura amb la mateixa comprensió. És un exercici d'atenció, no una drecera cap a la lectura ràpida.",
      },
      {
        q: "Cal moure els ulls o mantenir la mirada al centre?",
        a: "El consell clàssic és mantenir la mirada a prop del punt central i buscar els números amb la visió perifèrica. Comença amb una cerca lliure, però quan guanyis velocitat, prova de fixar la mirada al centre.",
      },
      {
        q: "Què és la taula vermella i negra?",
        a: "Una variant més difícil (la taula de Gorbov-Schulte) amb números de dos colors. Alternativament, assenyales els números negres en ordre creixent i els vermells en ordre decreixent, de manera que canvies constantment entre dues tasques.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "La taula de Schulte cada dia a la butxaca",
      body: "El joc «Taules de Schulte» de l'app Brainura creix amb tu nivell a nivell, al costat de 26 jocs curts més per a la memòria, l'atenció i la lògica. Sense anuncis.",
    },
    updated: U,
  },
];
