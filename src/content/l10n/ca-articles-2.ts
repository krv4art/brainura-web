// Articles en català, segona part (05.12.2026): memòria de treball, efecte Dunning-Kruger, tècnica pomodoro.
// Nucli — docs/growth/seo/pages/learn/<key>.ca.md. Fets i fonts com a l'EN. Tractament de «tu».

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

export const CA_ARTICLES_2: Article[] = [
  // ───────────────────────── Memòria de treball ─────────────────────────
  {
    key: "working-memory",
    slug: "memoria-de-treball",
    name: "Memòria de treball",
    blurb: "Què és la memòria de treball, com l'explica el model de Baddeley i quanta informació hi cap.",
    title: "Memòria de treball: què és, com funciona, s'entrena?",
    description:
      "La memòria de treball és la llibreta del pensament: poques coses retingudes i manipulades un moment. El model de Baddeley, la capacitat i els límits.",
    h1: "Memòria de treball: què és i com funciona",
    cluster: "memòria de treball · memòria a curt termini · model de Baddeley",
    lead:
      "La memòria de treball és una tauleta al cap on retens informació uns segons fins que en fas alguna cosa: calcular de cap, seguir les indicacions del navegador, no perdre el fil d'una conversa. Hi ha poc espai, però gairebé tot el que penses hi passa.",
    takeaways: [
      "**Aquest sistema** reté poca informació durant uns segons i et permet manipular-la. La memòria a curt termini només guarda; aquesta guarda i processa.",
      "L'explicació més coneguda és el **model de Baddeley i Hitch**: un «executiu central» controla l'atenció, dos magatzems separats guarden sons i paraules, i imatges i llocs, i un retenidor episòdic ho lliga tot.",
      "La capacitat és petita: la xifra clàssica és **7 ± 2** elements; els estudis més recents parlen d'**unes 4** unitats amb sentit.",
      "Entrenar tasques com aquestes millora aquestes tasques. Proves que augmenti la intel·ligència o el rendiment escolar gairebé no n'hi ha.",
      "Vols provar-la? El mode «xifres a la inversa» del [test de memòria](/tests-cognitius/test-de-memoria) és la tasca clàssica per fer-ho.",
    ],
    sections: [
      {
        id: "que-es",
        h2: "Què és la memòria de treball? Explicat de manera senzilla",
        blocks: [
          {
            t: "p",
            text: "És la part de la memòria que fas servir per pensar. Llegeixes aquesta frase fins al final i encara saps com començava: és la memòria treballant. Sents un número de telèfon i el retens al cap fins que el marques: també és ella.",
          },
          {
            t: "p",
            text: "El concepte amb el sentit actual el van introduir el 1974 els psicòlegs britànics **Alan Baddeley i Graham Hitch**. La seva idea: el cervell no només guarda coses temporalment, sinó que manté la informació «encesa» perquè puguem raonar, entendre i aprendre. Per això sovint es compara amb una **llibreta** o una **taula de treball**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "No és la memòria RAM",
            text: "Quan busques aquest terme, sempre surt la memòria RAM de l'ordinador. La comparació només serveix com a metàfora: la memòria humana no és un lloc amb uns gigabytes fixos i no se'n pot «comprar més».",
          },
          { t: "h3", text: "Exemples de la vida diària" },
          {
            t: "ul",
            items: [
              "**Càlcul mental:** per multiplicar 17 per quatre, retens el 40 i hi sumes 28.",
              "**Una recepta:** recordar «dos ous, bateu-los, després la farina» mentre tens les mans ocupades.",
              "**Un camí:** «el segon carrer a l'esquerra, a la farmàcia a la dreta» – i no oblidar-ho abans d'arribar a la farmàcia.",
              "**Una conversa:** recordar la pregunta de l'altra persona fins que acaba la frase.",
              "**La lectura:** seguir una frase llarga i complicada i lligar-ne el final amb el principi.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "El que tenen en comú tots aquests exemples és que la informació cal durant **segons o minuts** i després es pot deixar anar. El que necessitaràs d'aquí a una setmana ha de passar a la memòria a llarg termini.",
          },
        ],
      },
      {
        id: "model-baddeley",
        h2: "Com està feta: el model de Baddeley",
        blocks: [
          {
            t: "p",
            text: "El model de 1974 dividia el sistema en una part de control i dos magatzems. El 2000, Baddeley hi va afegir un quart component – el retenidor episòdic. Encara avui és el model més conegut dels manuals de psicologia, i d'aquí ve l'explicació habitual de per què la capacitat és tan limitada.",
          },
          {
            t: "table",
            caption: "Els quatre components del model de Baddeley",
            head: ["Component", "Què fa", "Exemple"],
            rows: [
              ["Executiu central", "Controla l'atenció, canvia de tasca, decideix què entra als magatzems. Ell mateix gairebé no guarda res.", "Decidir no escoltar la ràdio mentre calcules el canvi"],
              ["Bucle fonològic", "Guarda sons i paraules uns segons i els refresca amb la repetició mental (la veu interior).", "Repetir-te un número de telèfon en veu baixa"],
              ["Agenda visuoespacial", "Guarda imatges, formes i llocs: la memòria visual i espacial.", "Imaginar on has aparcat el cotxe o girar una forma al cap"],
              ["Retenidor episòdic (des del 2000)", "Lliga sons, imatges i significat en un sol episodi i fa de pont cap a la memòria a llarg termini.", "Recordar una escena breu: qui, on i què es va dir"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Esquema del model de Baddeley: a dalt l'executiu central, a sota el bucle fonològic, el retenidor episòdic i l'agenda visuoespacial, i a baix de tot la memòria a llarg termini",
            caption: "El model multicomponent de Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с каталанскими подписями: «Executiu central» сверху; «Bucle fonològic», «Retenidor episòdic», «Agenda visuoespacial» в ряд; полоса «Memòria a llarg termini» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Per què aquesta divisió? Perquè les parts s'interfereixen de manera diferent. Qui repeteix una paraula en veu alta recorda molt pitjor una llista de paraules, però gairebé igual de bé un patró. Seguir amb els ulls un punt que es mou, en canvi, perjudica més la memòria espacial que la de paraules. Conclusió: el material **verbal** i el **visuoespacial** tenen magatzems propis, amb un «gestor» comú a sobre.",
          },
        ],
      },
      {
        id: "curt-termini",
        h2: "Memòria a curt termini i memòria de treball: la diferència",
        blocks: [
          {
            t: "p",
            text: "Aquests tipus de memòria sovint es confonen. Se superposen, però no són el mateix. La memòria a curt termini serveix per **retenir**, la de treball per **retenir i processar**, i la de llarg termini per **conservar**.",
          },
          {
            t: "table",
            head: ["", "Memòria a curt termini", "Memòria de treball", "Memòria a llarg termini"],
            rows: [
              ["Què fa", "Reté un moment", "Reté i processa", "Conserva per a més endavant"],
              ["Quant de temps", "Segons", "Segons, mentre mantens la informació", "De minuts a tota la vida"],
              ["Quant hi cap", "Pocs elements", "Pocs elements (unes 4 unitats)", "No se li ha trobat cap límit pràctic"],
              ["Tasca típica", "Repetir 7 xifres tal com s'han dit", "Repetir 7 xifres a la inversa", "Recordar què vas esmorzar ahir"],
            ],
            note: "Molts investigadors consideren que la memòria a curt termini no és un sistema a part, sinó la «part de magatzem» del mateix sistema.",
          },
          {
            t: "cta",
            href: "/tests-cognitius/test-de-memoria",
            title: "En ordre o a la inversa: prova tots dos modes",
            text: "El test de memòria té xifres, xifres a la inversa (justament la «llibreta») i graella (espacial). Dos minuts, sense registre.",
            button: "Al test de memòria",
          },
        ],
      },
      {
        id: "capacitat",
        h2: "La capacitat: quant hi cap a la taula",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elements – estimació clàssica de George Miller (1956)" },
              { value: "≈ 4", label: "unitats – estimació de Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "El 1956, George Miller es va adonar que la gent reté uns **set** elements, més o menys dos: xifres, lletres o paraules. El «número màgic set» es va convertir en una de les idees més citades de la psicologia.",
          },
          {
            t: "p",
            text: "Després va resultar que set és generós. Si els elements no es poden repetir mentalment ni agrupar en un tot més gran, el límit és més a prop de **tres a cinc unitats**; Nelson Cowan ho va resumir així: unes quatre. Una unitat és qualsevol cosa coneguda: T-V-3-F-C-B són sis lletres, però només dues unitats si les llegeixes com TV3 i FCB.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Per què ajuda agrupar",
            text: "No és casualitat que els números de telèfon i de targeta s'imprimeixin en grups. Dividir una seqüència llarga en trossos coneguts és la manera més senzilla de fer-ne cabre més a la mateixa taula petita.",
          },
          {
            t: "p",
            text: "Quant dura la informació? Sense repetir-la, **uns segons**: així que l'atenció canvia, el contingut es perd o el desplaça el nou. Mentre el vas repetint, es manté.",
          },
        ],
      },
      {
        id: "entrenar",
        h2: "Es pot entrenar la memòria de treball? I com?",
        blocks: [
          {
            t: "p",
            text: "Aquí els articles populars i els estudis prenen camins diferents. Qui entrena tasques com aquestes millora segur **en aquella tasca**. Si el benefici es transfereix a altres coses és una pregunta oberta.",
          },
          {
            t: "compare",
            good: {
              title: "Què confirmen les dades",
              items: [
                "L'entrenament millora el resultat en la tasca entrenada i en tasques molt semblants (transferència propera).",
                "Les tècniques ajuden a l'instant: agrupar, repetir mentalment, apuntar.",
                "Reduir la càrrega ajuda: menys tasques que es disputen l'atenció, més lloc per a l'important.",
              ],
            },
            bad: {
              title: "Què no es confirma",
              items: [
                "Que aquest entrenament augmenti la intel·ligència.",
                "Que millori clarament la lectura, les matemàtiques o les notes (transferència llunyana).",
                "Que l'efecte duri molt després d'acabar l'entrenament.",
              ],
            },
          },
          {
            t: "p",
            text: "Dues metaanàlisis de Monica Melby-Lervåg i els seus col·legues van resumir desenes d'estudis d'entrenament. Hi van trobar progressos a curt termini en tasques semblants, però cap benefici convincent en la intel·ligència ni en altres habilitats de «transferència llunyana». Lliga amb el debat més ampli sobre [com millorar la memòria i si ajuden els jocs mentals](/articles/com-millorar-la-memoria).",
          },
          { t: "h3", text: "Com conviure amb una «taula» petita" },
          {
            t: "steps",
            items: [
              { title: "Apunta", text: "Les llistes, les notes i els esbossos treuen la informació del cap i alliberen espai per pensar." },
              { title: "Agrupa", text: "Ajunta números, passos i idees en unes quantes unitats amb sentit, no en molts trossets." },
              { title: "Una cosa cada vegada", text: "Després de cada canvi, l'executiu central ha de «tornar a carregar» la tasca. Ajuden els blocs de feina concentrada, per exemple la [tècnica pomodoro](/articles/tecnica-pomodoro)." },
              { title: "Repeteix mentalment", text: "Repetir dins el cap manté «fresc» el bucle fonològic els segons que cal." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Amb l'edat canvia de mica en mica, i el cansament i l'estrès l'afebleixen temporalment. Si les dificultats de memòria interfereixen en la vida diària, parla-ne amb un metge: els jocs i els tests no el substitueixen.",
          },
        ],
      },
      {
        id: "exercicis",
        h2: "Exercicis: posa a prova el límit de la teva «taula»",
        blocks: [
          {
            t: "p",
            text: "Els exercicis no reconstrueixen el cervell, però et fan notar com n'és, de petita, la taula i entrenen l'atenció. Cadascun dura uns minuts.",
          },
          {
            t: "ul",
            items: [
              "**Xifres a la inversa:** mira una seqüència de xifres i escriu-la en ordre invers. Al [test de memòria](/tests-cognitius/test-de-memoria), tria el mode «a la inversa».",
              "**Llocs a la graella:** recorda quines caselles s'han il·luminat i en quin ordre. És el que fa el mode graella del mateix test, i el joc «Matriu mental» de l'app Brainura es basa en la mateixa idea.",
              "**Objecte invisible:** al joc «La mosca» segueixes un moviment mentalment encara que no el vegis.",
              "**Mantenir una regla contra la interferència:** al [test de Stroop](/tests-cognitius/test-de-stroop) has d'anomenar el color mentre la paraula s'entesta a ser llegida.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Què és la memòria de treball, en paraules senzilles?",
        a: "Una llibreta al cap: unes quantes coses que ara mateix retens per fer-les servir, com el número que estàs sumant o el camí que segueixes.",
      },
      {
        q: "És el mateix que la memòria a curt termini?",
        a: "No del tot. La memòria a curt termini guarda la informació un moment; aquesta la guarda i et permet treballar-hi. Molts investigadors consideren la primera una part de la segona.",
      },
      {
        q: "Quina és la capacitat normal?",
        a: "En la majoria d'adults hi caben unes quatre unitats amb sentit si no es poden repetir mentalment ni agrupar. L'antic «set, més o menys dos» és massa. A la inversa, la majoria d'adults repeteixen 4–6 xifres.",
      },
      {
        q: "Quina relació té amb la intel·ligència?",
        a: "Estan relacionades: les persones amb més capacitat també puntuen més alt de mitjana als tests d'intel·ligència. Però segons les metaanàlisis, entrenar tasques com aquestes no augmenta la intel·ligència.",
      },
      {
        q: "Es pot entrenar?",
        a: "En tasques concretes, sí: el resultat millora amb la pràctica. Que augmenti la intel·ligència o el rendiment escolar, les metaanàlisis gairebé no ho troben. En el dia a dia, ajuda més apuntar, agrupar i fer una cosa cada vegada.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/tests-cognitius/test-de-memoria", title: "Test de memòria", body: "Xifres, xifres a la inversa i graella: descobreix la teva amplitud de memòria." },
      { href: "/articles/com-millorar-la-memoria", title: "Com millorar la memòria", body: "Què mostren de debò els estudis sobre entrenament cerebral." },
      { href: "/articles/tecnica-pomodoro", title: "Tècnica pomodoro", body: "Temporitzador i blocs de feina concentrada: menys canvis de tasca." },
    ],
    published: "2026-12-05",
  },

  // ───────────────────────── Efecte Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efecte-dunning-kruger",
    name: "Efecte Dunning-Kruger",
    blurb: "Per què els principiants sovint se senten massa segurs i per què alguns investigadors consideren aquest efecte un truc estadístic.",
    title: "Efecte Dunning-Kruger: què és, gràfic i crítiques",
    description:
      "L'efecte Dunning-Kruger explicat fàcil: l'estudi de 1999, el gràfic real contra el «cim de l'estupidesa», les crítiques i un minitest per provar-ho tu.",
    h1: "Efecte Dunning-Kruger: què és i si existeix de debò",
    cluster: "efecte Dunning-Kruger · dunning kruger · autoavaluació",
    lead:
      "L'efecte Dunning-Kruger descriu l'observació que les persones amb pitjors resultats en una tasca sovint sobrevaloren aquest resultat, mentre que les millors se subvaloren lleugerament. David Dunning i Justin Kruger el van descriure en un estudi de 1999; és alhora molt famós i molt discutit.",
    takeaways: [
      "Dit de manera senzilla: **com menys en saps d'una cosa, més et costa veure com en saps de poc**, perquè avalues la feina amb la mateixa habilitat amb què la fas.",
      "A l'estudi de 1999, el quart més fluix era de mitjana al voltant del **percentil 12**, però es va situar al voltant del **62**.",
      "La famosa corba amb el «**cim de l'estupidesa**» i la «vall de la desesperació» **no prové d'aquell estudi**. El gràfic real és més senzill.",
      "Alguns investigadors consideren el fenomen **sobretot un artefacte estadístic**; d'altres hi troben un efecte real però més petit. En una cosa coincideixen: se sol exagerar.",
      "Prova el [minitest de sota](#autoavaluacio): primer estima el resultat i després compara.",
    ],
    sections: [
      {
        id: "que-es",
        h2: "Què és l'efecte Dunning-Kruger? Explicat fàcil",
        blocks: [
          {
            t: "p",
            text: "Dit fàcil, és un **biaix d'autoavaluació**, una forma concreta de sobrevalorar-se. Qui no té prou habilitat sovint valora el seu resultat per sobre de la mitjana. Els autors ho van descriure com una «doble càrrega»: el coneixement que cal per fer bé una tasca és el mateix que cal per adonar-se que la fas malament.",
          },
          {
            t: "p",
            text: "No va de la intel·ligència en general ni de «ximples que es creuen llestos». Tots som principiants en molts camps. El fenomen descriu com qualsevol persona es pot equivocar sobre si mateixa allà on té poca experiència. Més avall – també què s'hi pot fer.",
          },
          {
            t: "quote",
            text: "La ignorància engendra confiança més sovint que el coneixement.",
            cite: "Charles Darwin, «The Descent of Man» (1871): aquesta frase obre l'article de Kruger i Dunning",
          },
          { t: "h3", text: "Exemples de la vida" },
          {
            t: "ul",
            items: [
              "**Un conductor novell** se sent prou segur al cap d'unes setmanes: encara no s'ha trobat en situacions que li mostrin el contrari.",
              "**Qui acaba d'aprendre a jugar a escacs** guanya els amics i espera guanyar al club, on descobreix que encara hi ha molt que no veu.",
              "**El primer mes en una feina nova**, el propi informe sembla magnífic; un col·lega amb experiència hi veu forats que el nou encara no és capaç de veure.",
              "**L'altra cara:** per a l'expert, la tasca sembla fàcil per a tothom, així que se situa només una mica per sobre de la mitjana.",
            ],
          },
        ],
      },
      {
        id: "estudi",
        h2: "D'on ve: l'estudi de 1999",
        blocks: [
          {
            t: "p",
            text: "El 1999, Justin Kruger i David Dunning, de la Universitat Cornell, van publicar l'article «Unskilled and Unaware of It» («Inhàbils i sense saber-ho»). En quatre estudis, els estudiants van fer proves d'**humor, lògica i gramàtica anglesa** i després van valorar el seu resultat en comparació amb els altres.",
          },
          {
            t: "p",
            text: "Segons Dunning, la idea va sorgir d'una notícia de 1995: un atracador de bancs es va untar la cara amb suc de llimona convençut que les càmeres no el veurien. La història és pintoresca, però l'estudi va d'estudiants normals i proves normals.",
          },
          {
            t: "bars",
            title: "El quart més fluix a l'estudi de Kruger i Dunning (1999)",
            unit: "percentil",
            items: [
              { label: "El seu resultat real", value: 12 },
              { label: "On es van situar", value: 62, highlight: true },
            ],
            note: "Mitjanes de l'estudi, tal com figuren al resum de l'article. Els millors, en canvi, van valorar la seva posició una mica per sota.",
          },
          {
            t: "p",
            text: "En un dels experiments, un breu entrenament de lògica va millorar tant el resultat com la precisió de l'autoavaluació dels participants més fluixos. És l'argument principal dels autors per dir que la sobrevaloració ve de la manca d'habilitat i no de les ganes de semblar millor.",
          },
        ],
      },
      {
        id: "grafic",
        h2: "El gràfic de l'efecte Dunning-Kruger: el real i el «cim de l'estupidesa»",
        blocks: [
          {
            t: "p",
            text: "Si busques el gràfic de «dunning kruger», trobaràs una corba impactant: la confiança s'enfila fins al «cim de l'estupidesa», cau a la «vall de la desesperació» i va pujant a poc a poc cap a la competència. Una il·lustració bonica de l'aprenentatge, però **l'estudi va trobar una altra cosa**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "L'estudi va mostrar que la confiança primer s'enfila i després s'enfonsa.",
                fact: "Cada persona es va mesurar una vegada. El gràfic té dues línies sobre quatre grups d'habilitat: el resultat real puja amb força, l'autoavaluació és gairebé plana. Les línies es creuen; no hi ha cim ni vall.",
              },
              {
                myth: "Els principiants es creuen millors que els experts.",
                fact: "Els més fluixos es van situar per sobre de la mitjana, però tot i així per sota dels més forts.",
              },
              {
                myth: "El fenomen demostra que la gent segura de si mateixa és incompetent.",
                fact: "Descriu una tendència en grups, no una regla sobre individus. Molta gent segura és realment competent, i molts principiants són modestos.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dues línies sobre quatre quartils: el percentil real puja amb força d'uns 12 a 86, l'autoavaluació és gairebé plana d'uns 60 a 75",
            caption: "La forma del gràfic original: resultat real i autoavaluació per quarts d'habilitat.",
            brief: "Тот же график, что в EN, с каталанскими подписями: ось X — «Quart més fluix», «2n», «3r», «Quart més fort»; линии «Resultat real» и «Autoavaluació». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existeix",
        h2: "Existeix de debò el fenomen?",
        blocks: [
          {
            t: "p",
            text: "És la pregunta més important, i la resposta honesta és: **en part, i és més petit del que se sol dir**.",
          },
          { t: "h3", text: "L'argument «sobretot estadística»" },
          {
            t: "p",
            text: "El 2016 i el 2017, Edward Nuhfer i els seus col·legues van fer servir **números aleatoris** en lloc d'autoavaluacions reals. Presentat com el 1999, el soroll sol donava un quadre molt semblant: els grups fluixos «es sobrevaloren», els forts «s'infravaloren». N'hi ha prou amb dos fenòmens corrents: la regressió a la mitjana (els resultats extrems són en part atzar) i el costum de gairebé tothom de situar-se una mica per sobre de la mitjana.",
          },
          {
            t: "p",
            text: "El 2020, Gilles Gignac i Marcin Zajenkowski van posar a prova la hipòtesi amb un mètode que evita aquest parany, amb dades de tests d'intel·ligència. La seva conclusió: l'efecte és **en bona part** un artefacte, i la part real, en el millor dels casos, és petita.",
          },
          { t: "h3", text: "L'argument «hi ha alguna cosa real»" },
          {
            t: "p",
            text: "El 2021, Rachel Jansen, Anna Rafferty i Tom Griffiths van recollir dades noves de proves de gramàtica i lògica i van construir un model que té en compte el soroll i el costum de «sóc millor que la mitjana». Aquestes dues causes no n'hi ha prou: els més fluixos **també tenen menys en compte els senyals** sobre el seu rendiment. Així que el dunning kruger no és només soroll, però tampoc el fenomen gegant dels textos de divulgació.",
          },
          {
            t: "compare",
            good: {
              title: "Què es confirma",
              items: [
                "En general, la gent valora el propi resultat amb poca precisió.",
                "L'autoavaluació dels més fluixos és, de mitjana, massa alta.",
                "La retroalimentació i l'aprenentatge fan més precisa l'autoavaluació.",
              ],
            },
            bad: {
              title: "Què no",
              items: [
                "La corba espectacular amb el «cim de l'estupidesa».",
                "Que els menys competents siguin els més segurs.",
                "Posar etiquetes a persones concretes.",
              ],
            },
          },
        ],
      },
      {
        id: "autoavaluacio",
        h2: "Valora les teves capacitats: minitest",
        blocks: [
          {
            t: "p",
            text: "Un fenomen de grup no es pot reproduir en una sola persona, però la idea es pot notar: la sensació de «ho he fet bé» no sempre coincideix amb el resultat. Fes l'estimació abans de la primera pregunta.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "feina",
        h2: "L'autoavaluació a la feina: com evitar el parany",
        blocks: [
          {
            t: "p",
            text: "Com no confondre seguretat amb competència? A les entrevistes i a la feina ens agrada buscar aquest fenomen en els altres, però és més útil buscar-lo en nosaltres. L'autoavaluació d'un candidat o d'un col·lega és millor contrastar-la amb tasques pràctiques que amb la seguretat que transmet: la confiança i la competència estan menys relacionades del que sembla.",
          },
          {
            t: "steps",
            items: [
              { title: "Contrasta amb alguna cosa externa", text: "Xifres, terminis, una segona opinió. La sensació de seguretat és informació, no una prova." },
              { title: "Demana retroalimentació concreta", text: "«Què hi canviaries?» dona més que «Està bé, oi?»." },
              { title: "Primer la base, després la valoració", text: "El 1999, fins i tot un breu entrenament de lògica va fer més precisa l'autoavaluació dels participants." },
              { title: "Recorda també el parany contrari", text: "Les persones competents sovint s'infravaloren. Sentir que no mereixes l'èxit tot i tenir bons resultats és la síndrome de l'impostor: un altre fenomen." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Aquest és només un dels punts cecs del pensament. Un altre el pots provar al [test de Stroop](/tests-cognitius/test-de-stroop): saber el truc no impedeix que la paraula t'alenteixi.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Què vol dir l'efecte Dunning-Kruger, dit fàcil?",
        a: "Qui encara en sap poc d'una cosa sovint se sobrevalora, en part perquè els errors només els detectes amb la mateixa habilitat que cal per evitar-los.",
      },
      {
        q: "Quin exemple hi ha de la vida diària?",
        a: "El conductor novell que es creu un expert al cap d'unes setmanes; el principiant d'escacs convençut que guanyarà al club; el col·lega nou orgullós d'un informe ple de forats que encara no veu. És una tendència en grups, no un diagnòstic ni una excusa per posar etiquetes.",
      },
      {
        q: "Existeix de debò el dunning kruger?",
        a: "En part. Les simulacions mostren que bona part del quadre clàssic ve del soroll estadístic i del costum de situar-se per sobre de la mitjana. Alguns estudis, tot i així, troben un efecte real més petit en el grup més fluix.",
      },
      {
        q: "Existeix el «cim de l'estupidesa»?",
        a: "No. És una il·lustració popular, no un resultat de l'estudi de 1999: cada persona es va mesurar una vegada i el gràfic no té ni cim ni vall.",
      },
      {
        q: "La síndrome de Dunning-Kruger és una malaltia?",
        a: "No. La paraula «síndrome» surt en textos de divulgació, però no és cap diagnòstic ni trastorn: és una tendència d'autoavaluació observada en grups.",
      },
      {
        q: "Què s'hi pot fer?",
        a: "Contrasta la sensació de «ho he fet bé» amb resultats objectius, demana retroalimentació concreta i domina primer la base abans de valorar la teva feina.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/tests-cognitius/test-de-stroop", title: "Test de Stroop", body: "Com la lectura automàtica guanya la intenció." },
      { href: "/articles/com-millorar-la-memoria", title: "Com millorar la memòria", body: "Una altra creença popular, contrastada amb dades." },
      { href: "/articles/memoria-de-treball", title: "Memòria de treball", body: "La llibreta petita per on passa cada pensament." },
    ],
    published: "2026-12-05",
  },

  // ───────────────────────── Tècnica pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "tecnica-pomodoro",
    name: "Tècnica pomodoro",
    blurb: "Temporitzador pomodoro gratuït en línia i com funciona la tècnica: passos, estudi, recerca sobre les pauses.",
    title: "Tècnica pomodoro: temporitzador pomodoro en línia",
    description:
      "Temporitzador pomodoro gratuït sense registre: 25 minuts de feina, 5 de pausa i una pausa llarga cada 4 rondes. Com funciona la tècnica pomodoro.",
    h1: "Tècnica pomodoro i temporitzador pomodoro",
    cluster: "tècnica pomodoro · pomodoro timer · gestió del temps",
    lead:
      "Prem «Comença» i dedica 25 minuts a una sola cosa. Quan soni el temporitzador – 5 minuts de pausa. Després de quatre rondes, la pausa és més llarga. Aquesta és tota la tècnica pomodoro; el temporitzador de sota compta per tu, gratis i sense registre.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Aquest mètode** divideix la feina en **blocs de 25 minuts** («tomàquets») amb **pauses de cinc minuts**, i després de cada quatre blocs arriba una **pausa de 15–30 minuts**.",
      "El va inventar **Francesco Cirillo** a finals dels anys vuitanta: d'estudiant, mesurava el temps d'estudi amb un temporitzador de cuina en forma de tomàquet.",
      "Funciona sobretot així: és més fàcil començar, l'atenció queda més protegida de les distraccions i la pausa arriba abans que el cansament.",
      "Hi ha pocs estudis directes sobre la tècnica mateixa, però la recerca sobre les pauses en recolza la idea: les pauses breus i planificades ajuden a mantenir l'atenció i a cansar-se menys.",
      "Els 25 minuts són un punt de partida, no una norma. La durada la canvies a la configuració del temporitzador.",
    ],
    sections: [
      {
        id: "que-es",
        h2: "Què és la tècnica pomodoro",
        blocks: [
          {
            t: "p",
            text: "És un **mètode de gestió del temps** basat en blocs curts de feina concentrada amb un temporitzador. En lloc d'un vague «tot el dia per a l'informe», fas una sola promesa: 25 minuts i només aquesta tasca.",
          },
          {
            t: "steps",
            items: [
              { title: "Tria una tasca", text: "Decideix per a què és aquest tomàquet. Una sola cosa, prou petita per poder començar de seguida." },
              { title: "Treballa 25 minuts", text: "Engega el temporitzador i no deixis que res t'interrompi fins que soni. Si se t'acudeix una altra cosa, apunta-la i torna a la tasca." },
              { title: "5 minuts de pausa", text: "Aixeca't, estira't, mira per la finestra, beu aigua. Millor si és lluny de la pantalla." },
              { title: "Cada quatre tomàquets – pausa llarga", text: "15–30 minuts. Després, una ronda nova." },
            ],
          },
          { t: "h3", text: "Què vol dir «pomodoro»?" },
          {
            t: "p",
            text: "En italià, pomodoro vol dir **tomàquet**. Francesco Cirillo va inventar el mètode a finals dels anys vuitanta mentre estudiava a Itàlia. Per obligar-se a estudiar, girava un temporitzador de cuina en forma de tomàquet i es prometia no plegar fins que sonés. El nom es va quedar enganxat al mètode i a cada bloc de 25 minuts, i per això tothom en diu «pomodoro», en italià.",
          },
        ],
      },
      {
        id: "temporitzador",
        h2: "Com fer servir el temporitzador pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Comença / Pausa** engega el bloc actual. El temps també es veu a la pestanya del navegador, així que pots anar a la finestra de feina.",
              "**Salta** passa al bloc següent; **Reinicia** torna a començar el bloc actual.",
              "A **Configuració** canvies la durada de la feina, de la pausa curta i de la llarga, i quants tomàquets hi ha abans de la pausa llarga (per exemple 50/10).",
              "En acabar un bloc sona un senyal discret. Els punts sota el rellotge mostren on ets dins la ronda, i el comptador, els tomàquets d'avui.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Pots deixar la pestanya en segon pla: el temporitzador compta a partir de l'hora d'acabar, no a salts, així que no es retarda encara que la pestanya estigui amagada.",
          },
        ],
      },
      {
        id: "per-que-funciona",
        h2: "És bo aquest mètode? Per què funciona",
        blocks: [
          {
            t: "p",
            text: "Els estudis sobre la tècnica mateixa són sorprenentment pocs. Però cadascuna de les seves parts resol un problema d'atenció conegut: per això sovint es tria com a remei senzill contra la procrastinació.",
          },
          {
            t: "table",
            head: ["Problema", "Què hi fa el mètode"],
            rows: [
              ["Costa començar una tasca gran", "25 minuts són una promesa petita i concreta; és més fàcil començar que «acabar l'informe»."],
              ["Distraccions contínues", "El que et distreu ho apuntes per a més tard, no ho fas de seguida: l'atenció es queda en una sola tasca."],
              ["L'atenció baixa amb el temps", "La pausa arriba segons el pla, abans del cansament, no després."],
              ["Canviar de tasca", "Una tasca per tomàquet: menys canvis costosos. Cada canvi obliga la [memòria de treball](/articles/memoria-de-treball) a tornar a carregar la tasca."],
              ["El temps passa sense adonar-se'n", "El nombre de tomàquets mostra quant dura de debò una cosa, i planificar es fa més fàcil."],
            ],
          },
          { t: "h3", text: "Què diu la recerca sobre les pauses" },
          {
            t: "p",
            text: "En un estudi del 2011, Atsunori Ariga i Alejandro Lleras van donar a un grup una tasca avorrida de 50 minuts que demanava atenció contínua. Normalment, en un temps així el rendiment baixa. En els qui van canviar breument dues vegades a una altra tasca durant la sessió, **el rendiment no va baixar**. L'explicació dels autors: les pauses breus deixen que el cervell «reiniciï» l'objectiu, i l'atenció no s'esgota.",
          },
          {
            t: "p",
            text: "En un estudi del 2023, Felicitas Biwer i els seus col·legues van comparar les **pauses fixes**, com al mètode pomodoro, amb les pauses que els estudiants feien quan volien. Amb pauses fixes, els estudiants van dir que estaven **menys cansats, més concentrats i més motivats**, amb una quantitat de feina semblant.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Així doncs, les dades recolzen la idea general – pauses breus i regulars –, no les xifres exactes. Al minut 25 no passa res de màgic.",
          },
        ],
      },
      {
        id: "estudiar",
        h2: "La tècnica pomodoro per estudiar: com estudiar per blocs",
        blocks: [
          {
            t: "p",
            text: "Com estudiar amb el mètode pomodoro? Els estudiants van ser els primers a provar-lo, i encaixa amb l'estudi: cal estar assegut molta estona, tot distreu i el més difícil és començar. No et prometem «estudiar el doble de ràpid»: la tècnica no accelera la comprensió, però t'ajuda a començar més sovint i a distreure't menys.",
          },
          {
            t: "ul",
            items: [
              "**Planifica en tomàquets:** «dos tomàquets per al tema tres, un per als exercicis» es compleix més fàcilment que «repassar biologia».",
              "**Com a mínim un tomàquet per posar-te a prova.** Respondre preguntes de memòria ajuda més a recordar que rellegir.",
              "**A la pausa, descansa de debò.** Mirar el mòbil també és feina per al cervell; un passeig curt o un got d'aigua «recarreguen» més.",
              "**Reparteix els tomàquets d'una assignatura en diversos dies**, no els encabeixis tots en una nit.",
              "**Durant aquells 25 minuts, el mòbil a una altra habitació.** La regla més senzilla que funciona contra les distraccions.",
            ],
          },
          {
            t: "p",
            text: "Quants tomàquets al dia? No hi ha una xifra fixa: moltes persones amb feina intel·lectual en fan 6–10 al dia, però comença amb uns quants i mira quants n'aguantes sense que baixi la qualitat.",
          },
        ],
      },
      {
        id: "feina",
        h2: "El pomodoro a la feina",
        blocks: [
          {
            t: "p",
            text: "A la feina, el gran enemic són les interrupcions de fora: missatges, trucades, «només una pregunta ràpida». Un tomàquet en marxa és un motiu legítim per respondre una mica més tard.",
          },
          {
            t: "compare",
            good: {
              title: "Va bé",
              items: [
                "Per a textos, codi, anàlisis, propostes: feina profunda amb una sola tasca.",
                "Per a les coses que no pares d'ajornar.",
                "Per a petites tasques agrupades: un tomàquet per a tots els correus.",
              ],
            },
            bad: {
              title: "No va bé",
              items: [
                "Per a feines fetes d'interrupcions (atenció al client, guàrdies).",
                "Per a feina profunda d'una hora o més: potser hi encaixen millor blocs més llargs.",
                "Per a reunions i feina en equip.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro o blocs de temps al calendari? No es contradiuen. El bloc decideix **què** fas en una part del dia; el tomàquet, **com** treballes dins del bloc. Són dues eines de gestió del temps que es complementen.",
          },
        ],
      },
      {
        id: "errors",
        h2: "Errors habituals i com adaptar la tècnica",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Han de ser exactament 25 minuts.", fact: "El 25/5 és l'estàndard de Cirillo. A molta gent li va millor el 50/10 o el 15/3. L'important són blocs regulars i pauses de veritat." },
              { myth: "Saltar-se la pausa estalvia temps.", fact: "La pausa forma part del mètode. Sense ella, l'atenció es perd ja a la segona hora." },
              { myth: "Un tomàquet interromput també compta.", fact: "Al mètode original, un tomàquet interromput no compta: tornes a començar. El comptador mostra el teu temps real de concentració." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "De vegades es pregunta si aquest sistema ajuda en el TDAH. A molta gent li van bé els blocs amb temporitzador, però és millor parlar de les preguntes sobre el TDAH amb un metge o un especialista.",
          },
          {
            t: "cta",
            href: "/tests-cognitius/taula-de-schulte",
            title: "Escalfa l'atenció",
            text: "Un minut amb la taula de Schulte és una bona manera d'entrar en mode feina abans del primer tomàquet.",
            button: "A la taula de Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Per què exactament 25 minuts?",
        a: "Així ho va decidir Francesco Cirillo: prou llarg per avançar, prou curt per començar fàcilment. Cap estudi no ha demostrat que 25 minuts siguin l'ideal: ajusta la durada.",
      },
      {
        q: "Quants tomàquets al dia?",
        a: "No hi ha una xifra fixa. Moltes persones amb feina intel·lectual arriben a 6–10 tomàquets al dia; comença amb uns quants i mira quants n'aguantes sense que baixi la qualitat.",
      },
      {
        q: "Què faig a la pausa de 5 minuts?",
        a: "El que recupera l'atenció: aixecar-te, estirar-te, caminar, beure aigua, mirar lluny. Començar una tasca nova o enfonsar-te en els missatges no és la millor idea.",
      },
      {
        q: "I si algú m'interromp a mig tomàquet?",
        a: "Si pot esperar, apunta-ho i torna a la tasca. Si no, atura el tomàquet, resol l'assumpte i comença'n un de nou.",
      },
      {
        q: "Quin és el millor temporitzador pomodoro?",
        a: "El que no molesta: un clic per començar, un senyal discret i durades que es puguin canviar. El temporitzador d'aquesta pàgina fa exactament això, gratis i sense compte.",
      },
      {
        q: "Aquest temporitzador funciona sense internet?",
        a: "Sí. Mentre la pàgina estigui oberta, funciona a la pestanya del navegador sense compte. La configuració i el comptador d'avui es queden només al teu navegador.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/tests-cognitius/taula-de-schulte", title: "Taula de Schulte", body: "Troba els números en ordre amb la mirada fixa al centre." },
      { href: "/jocs-de-logica/test-de-bourdon", title: "Test de Bourdon", body: "Troba i compta objectius: un clàssic de l'atenció sostinguda." },
      { href: "/articles/memoria-de-treball", title: "Memòria de treball", body: "Per què canviar de tasca esgota l'atenció." },
    ],
    published: "2026-12-05",
  },
];
