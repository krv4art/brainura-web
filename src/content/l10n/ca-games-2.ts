// Pàgines de jocs en català, segona part (05.12.2026). Nucli — docs/growth/seo/pages/games/<key>.ca.md. Tractament de «tu».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./ca-games";

const U = "2026-12-05";

export const CA_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Quarts) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Quarts",
    blurb: "El trencaclosques japonès Shikaku: divideix la graella en rectangles segons els números.",
    page: {
      title: "Shikaku: regles i consells del trencaclosques",
      description:
        "El Shikaku és un trencaclosques lògic japonès: divideix la graella en rectangles amb l'àrea igual al número que contenen. Regles, consells i nivells.",
      h1: "Shikaku: el trencaclosques lògic dels rectangles",
      cluster: "shikaku · trencaclosques lògics · trencaclosques japonesos",
      lead:
        "El Shikaku és un trencaclosques lògic japonès: divideixes la graella en rectangles de manera que cadascun contingui exactament un número i que aquest número sigui l'àrea del rectangle. Només comptes caselles; la resta és lògica. A l'app Brainura aquest joc es diu «Quarts».",
      howToPlay: [
        { title: "Dibuixa", text: "Llisca el dit per la graella per dibuixar un rectangle." },
        { title: "Un número per peça", text: "Cada rectangle conté exactament un número." },
        { title: "Àrea = número", text: "El nombre de caselles és igual al número." },
        { title: "Omple-ho tot", text: "Cobreix tota la graella sense buits ni superposicions. Toca un rectangle per esborrar-lo." },
      ],
      sections: [
        {
          id: "formes",
          h2: "Quins rectangles permet cada número",
          blocks: [
            {
              t: "table",
              head: ["Número", "Rectangles possibles", "Com ajuda"],
              rows: [
                ["1", "1×1", "Sempre una casella: dibuixa-la de seguida"],
                ["4", "1×4, 2×2, 4×1", "Tres formes, sovint només n'hi cap una"],
                ["5, 7 (primers)", "1×5, 5×1 · 1×7, 7×1", "Només franges rectes: com a molt dues direccions"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Quatre formes: espera que els veïns estiguin clars"],
              ],
            },
            shot("Quarts", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "resoldre",
          h2: "Com es resol un Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Comença per l'evident", text: "Els 1, i els números dels racons o encaixats entre altres números, sovint només tenen una forma possible." },
                { title: "Mira les caselles buides", text: "Si només el rectangle d'un número pot arribar a una casella, aquella casella és seva. Això sovint desencalla els trencaclosques difícils." },
                { title: "Fes servir els primers", text: "El 5 o el 7 són sempre franges rectes: només has de comprovar dues direccions." },
                { title: "Revisa després de cada pas", text: "Cada rectangle redueix les opcions dels veïns. Mira quins números del costat ja són segurs." },
              ],
            },
          ],
        },
        {
          id: "trencaclosques-logics",
          h2: "Trencaclosques lògics japonesos: nivells i origen",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "primeres graelles, moltes pistes" },
                { value: "10×10", label: "les graelles més grans, poques pistes" },
                { value: "1", label: "solució per trencaclosques, sense endevinar" },
              ],
            },
            {
              t: "p",
              text: "La graella creix passant per 6×6, 7×7 i 8×8 fins a 9×9 i 10×10. Aquest trencaclosques japonès el van popularitzar les revistes de trencaclosques lògics d'allà; arreu del món es coneix com a **Shikaku** («dividir en quadrats») i a l'app Brainura, com a «Quarts». Si busques Shikaku, compte: el personatge Shikaku Nara de l'anime Naruto no té res a veure amb aquest trencaclosques.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Quines són les regles del Shikaku?", a: "Divideix la graella en rectangles perquè cadascun contingui exactament un número i tingui una àrea igual a aquest número. Cada casella pertany a un sol rectangle." },
        { q: "He d'endevinar?", a: "No. Cada trencaclosques de l'app Brainura té exactament una solució i la trobes només amb lògica." },
        { q: "Quins trencaclosques lògics s'hi assemblen?", a: "El sudoku i el kakuro són de la mateixa família de trencaclosques de graella numèrica. El sudoku també és a l'app Brainura." },
        { q: "«Quarts» és gratuït?", a: "És un joc Premium inclòs a la subscripció Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Dibuix en mirall (Dibuix al mirall) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "dibuix-en-mirall",
    name: "Dibuix al mirall",
    blurb: "Dibuixa l'altra meitat d'una imatge, simètrica respecte a l'eix.",
    page: {
      title: "Dibuix en mirall: dibuixa la meitat simètrica",
      description:
        "El dibuix en mirall com a joc d'imaginació espacial: dibuixa la meitat simètrica d'una imatge casella a casella. Simetria especular, nivells i consells.",
      h1: "Dibuix en mirall: completa la imatge simètrica",
      cluster: "dibuix en mirall · simetria especular · dibuix simètric",
      lead:
        "El joc comença amb mitja imatge sobre una graella. Dibuixa l'altra meitat: el reflex exacte en un mirall col·locat a l'eix de punts, amb el dit, casella a casella.",
      howToPlay: [
        { title: "Comença a l'eix", text: "Toca el punt de sortida de la línia de punts." },
        { title: "Dibuixa", text: "Llisca el dit. La línia es manté recta i, quan canvies de direcció, l'angle queda fixat." },
        { title: "Corregeix amb compte", text: "Torna enrere per la teva línia per esborrar-la, però cada angle esborrat resta precisió." },
        { title: "Objectiu", text: "Arriba al cercle d'objectiu i mira com de precisa és la teva meitat." },
      ],
      sections: [
        {
          id: "per-que-costa",
          h2: "Per què el dibuix en mirall costa més del que sembla",
          blocks: [
            {
              t: "p",
              text: "El mirall intercanvia l'esquerra i la dreta, però el dalt i el baix es mantenen. La mà només vol copiar la forma, així que cada gir és una petita decisió: cap a l'eix o en sentit contrari? Com més lluny de l'eix va la línia, més fàcil és perdre la distància: un error d'una casella al primer angle l'arrossegues fins a l'objectiu.",
            },
            {
              t: "table",
              head: ["Nivell", "Què veus mentre dibuixes"],
              rows: [
                ["1–10", "El camí correcte com un rastre tènue"],
                ["11+", "Res: dibuixes a cegues, la solució apareix a l'objectiu"],
                ["Més amunt", "Més angles i més parts separades de la imatge"],
              ],
            },
            shot("Dibuix al mirall", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetria",
          h2: "Simetria especular a la graella: la regla en tres línies",
          blocks: [
            {
              t: "p",
              text: "La simetria especular és pertot arreu: ales de papallona, façanes de molts edificis, fulles, la nostra pròpia cara, que de fet mai no és del tot simètrica. Com que la veiem constantment, imitar-la sembla fàcil. El cervell reconeix una forma simètrica a l'instant, però construir-la punt per punt és una altra història: has de mesurar distàncies i girar direccions mentalment. Per això fins i tot els dibuixants experimentats s'equivoquen als primers nivells amb línies diagonals, on la direcció i la distància a l'eix canvien alhora.",
            },
            {
              t: "table",
              head: ["A l'exemple", "A la meitat que dibuixes"],
              rows: [
                ["Dues caselles a l'esquerra de l'eix", "Dues caselles a la dreta de l'eix"],
                ["Línia amunt i a la dreta", "Línia amunt i a l'esquerra"],
                ["Angle a dalt", "Angle a la mateixa altura"],
              ],
              note: "La distància a l'eix es manté, la direcció horitzontal s'inverteix, l'altura no canvia.",
            },
          ],
        },
        {
          id: "consells",
          h2: "Dibuix simètric: com dibuixar l'altra meitat amb precisió",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Primer amb la vista", text: "Un cop d'ull a l'exemple abans de començar t'estalvia esborrar després." },
                { title: "Compta caselles, no estimis", text: "Cada angle del reflex és tan lluny de l'eix com l'original." },
                { title: "D'angle a angle", text: "Busca l'angle següent a l'exemple, reflecteix-ne la posició i només llavors traça la línia." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "No és el «test del mirall» de laboratori",
              text: "A la tasca clàssica de laboratori copies una forma però només et veus la mà en un mirall. Aquí et veus la mà normalment i ets tu qui dibuixa la meitat reflectida. Tampoc no té res a veure amb decorar miralls de casa.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Què entrena el dibuix en mirall?", a: "La imaginació espacial: retenir una forma al cap i girar-la. Un exercici divertit per a aquesta habilitat; les promeses de grans beneficis per al cervell no tenen el suport dels estudis." },
        { q: "És el mateix que dibuixar amb les dues mans alhora?", a: "No. Dibuixar amb les dues mans alhora és coordinació: per a això Brainura té el joc «Dibuix sincronitzat». Aquí una sola mà dibuixa la meitat simètrica." },
        { q: "És un test del mirall?", a: "No. Al test clàssic copies una forma mirant-te la mà en un mirall. Aquí et veus la mà normalment i ets tu qui dibuixa la meitat reflectida." },
        { q: "El joc és gratuït?", a: "És un joc Premium inclòs a la subscripció Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Expressions facials (Endevina l'emoció) ─────────────────────────
  {
    key: "read-the-face",
    slug: "expressions-facials",
    name: "Endevina l'emoció",
    blurb: "Anomena l'emoció d'una cara – d'un gran somriure a un gest fugaç de menyspreu.",
    page: {
      title: "Expressions facials: joc per reconèixer emocions",
      description:
        "El joc «Endevina l'emoció»: reconèixer emocions per les expressions facials – d'un gran somriure al menyspreu – i com distingir les que s'assemblen.",
      h1: "Expressions facials: anomena l'emoció d'una cara",
      cluster: "expressions facials · reconèixer emocions · microexpressions",
      lead:
        "El principi és senzill: apareix una cara i anomenes l'emoció que expressa. Als nivells alts, l'expressió és més subtil, apareix només una fracció de segon o només es veuen els ulls. Així practiques el reconeixement d'emocions en rondes curtes.",
      howToPlay: [
        { title: "Mira", text: "Apareix una cara. Toca l'emoció que mostra." },
        { title: "Respon de pressa", text: "Com més ràpida la resposta, més punts per aquella cara." },
        { title: "Aprèn dels errors", text: "T'has equivocat? La cara es mostra amb l'expressió completa i s'il·lumina el nom correcte." },
        { title: "Puja de nivell", text: "Emocions més subtils, respostes més semblants. Després, la cara només surt un instant, de vegades només se'n veuen els ulls." },
      ],
      sections: [
        {
          id: "senyals",
          h2: "Expressions facials i reconeixement d'emocions: què cal mirar",
          blocks: [
            {
              t: "table",
              caption: "Què cal mirar",
              head: ["Emoció", "Senyals"],
              rows: [
                ["**Alegria** (sincera)", "Les galtes pugen, apareixen arrugues de somriure al voltant dels ulls. Un somriure de compromís sovint es queda només als llavis."],
                ["**Sorpresa**", "Celles arquejades amunt, ulls ben oberts, la mandíbula cau."],
                ["**Por**", "També ulls oberts, però les celles s'ajunten i els llavis s'estiren cap als costats."],
                ["**Ràbia**", "Celles avall i juntes, llavis ben premuts."],
                ["**Fàstic**", "El nas s'arrufa, el llavi de dalt puja."],
                ["**Menyspreu**", "Només d'un costat: una comissura de la boca es tensa i puja."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Por o sorpresa?",
              text: "En totes dues, els ulls són ben oberts. Mira les celles: arquejades amunt és sorpresa; arrufades i juntes, por.",
            },
            shot("Endevina l'emoció", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "cares",
          h2: "Cares dibuixades pel codi: com es fan",
          blocks: [
            {
              t: "p",
              text: "L'app dibuixa les cares ella mateixa a partir dels moviments musculars que formen cada expressió, seguint el **Facial Action Coding System (FACS)** que fan servir els investigadors. Així el joc pot fixar amb exactitud la intensitat de l'expressió i mostrar la mateixa emoció en cares d'edats i aspectes diferents.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocions: les sis clàssiques i el menyspreu" },
                { value: "1", label: "d'elles només es veu en un costat de la cara" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "I les microexpressions?",
              text: "Els gestos breus de la cara als nivells alts s'assemblen a les anomenades microexpressions. Però és un exercici d'atenció a la cara, no un «detector de mentides»: per la mímica no pots dir amb seguretat si algú menteix.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Es pot aprendre a reconèixer emocions?", a: "Amb pràctica, la gent reconeix les expressions facials més de pressa i amb més precisió en tasques com aquesta. En una conversa real també compten el context, la veu i el llenguatge corporal: pren el joc com un exercici d'atenció, no com un test d'empatia." },
        { q: "Quines emocions hi ha al joc?", a: "Alegria, tristesa, ràbia, por, sorpresa, fàstic i menyspreu, amb diferents intensitats." },
        { q: "És un test d'intel·ligència emocional?", a: "No. Els tests d'intel·ligència emocional són qüestionaris sobre comportament i relacions. «Endevina l'emoció» és un joc de reconeixement d'expressions facials." },
        { q: "El joc és gratuït?", a: "És un joc Premium inclòs a la subscripció Premium. Premium també inclou «Empatia» – un joc més ràpid sobre expressions agradables i desagradables." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Seguir línies (Seguiment de línies) ─────────────────────────
  {
    key: "line-tracing",
    slug: "seguir-linies",
    name: "Seguiment de línies",
    blurb: "Segueix una línia amb la mirada per un embolic de línies i troba on acaba.",
    page: {
      title: "Seguir línies amb la mirada: exercici d'atenció",
      description:
        "Segueix una línia per un embolic només amb els ulls i troba on acaba. Un exercici de concentració i percepció visual per a adults.",
      h1: "Seguir línies: només amb la mirada",
      cluster: "seguir línies · exercicis d'atenció · percepció visual",
      lead:
        "Números a l'esquerra, lletres a la dreta i, al mig, un embolic de línies que es creuen. Tot només amb els ulls: segueixes una línia i toques la lletra on acaba. No és una fitxa de grafomotricitat per a infants, sinó un exercici d'atenció per a adults: desenes d'encreuaments i un temporitzador.",
      howToPlay: [
        { title: "Troba l'inici", text: "Sota l'embolic apareix un número. Busca'n la línia a l'esquerra." },
        { title: "Segueix-la amb els ulls", text: "Segueix la línia per tots els encreuaments, sense dit." },
        { title: "Toca el final", text: "Toca la lletra on acaba la línia." },
        { title: "Puja de nivell", text: "Als nivells alts, més línies, més encreuaments i bucles." },
      ],
      sections: [
        {
          id: "origen",
          h2: "Seguir línies: d'on ve la idea",
          blocks: [
            {
              t: "p",
              text: "El joc es basa en el **Groffman Visual Tracing Test** – una tasca de la recerca sobre la visió i l'atenció: segueixes una línia per un embolic amb la mirada, sense ajuda del dit. Els ulls s'han de quedar en un sol camí mentre desenes d'altres els estiren cap a fora.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prova-ho en paper",
              text: "Amb un llapis, dibuixa cinc línies llargues i sinuoses que es creuin tant com puguis, escriu números a l'esquerra i lletres a la dreta, i demana a algú que et digui només amb els ulls on acaba la línia 3. Després canvieu els papers. Ràpidament queda clar que els encreuaments en angle agut són els més difícils: també són on hi ha més errors al joc.",
            },
            {
              t: "p",
              text: "Als nivells alts apareixen bucles on la línia torna gairebé al punt de partida, i trams llargs que corren molt a prop els uns dels altres. Llavors ajuda recordar l'última direcció de la línia i continuar-la a cada encreuament. Al joc, una línia mai no gira de cop sense motiu.",
            },
            shot("Seguiment de línies", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "consells",
          h2: "Exercicis d'atenció: com no perdre la línia",
          blocks: [
            {
              t: "ul",
              items: [
                "**Alenteix als encreuaments.** La majoria d'errors passen on dues línies es troben en angle agut. Abans de continuar, comprova cap on va la teva línia.",
                "**Sense mans.** Amb el dit és més fàcil, i justament per això aquest joc és per als ulls.",
                "**Has perdut el camí? Torna a començar.** Torna a l'inici en lloc d'endevinar al mig de l'embolic.",
              ],
            },
            {
              t: "p",
              text: "La velocitat arriba sola. Les primeres rondes són lentes perquè els ulls aprenen a reconèixer la direcció bona a cada encreuament, però al cap d'uns dies la mirada llisca amb més seguretat. Per comparar amb justícia, juga a la mateixa hora i amb el mateix dispositiu: una pantalla de mòbil petita és més difícil que una tauleta perquè els encreuaments són més densos. Al final de la ronda, mira el nombre d'errors, no només el temps: la precisió compta més que la velocitat. Si busques «seguir línies», la majoria de resultats són fitxes infantils de grafomotricitat; això és una altra cosa.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Un altre exercici només per als ulls",
              text: "Taula de Schulte: troba els números de l'1 al 25 en ordre amb la visió perifèrica.",
              button: "Prova-la en línia",
            },
          ],
        },
      ],
      faq: [
        { q: "Què entrena aquest exercici d'atenció?", a: "Seguir un camí entre elements que distreuen demana moviments oculars de seguiment i atenció selectiva. Com en qualsevol joc mental, el progrés es queda sobretot al mateix joc." },
        { q: "Per què no seguir-la amb el dit?", a: "Amb el dit és molt més fàcil: et guarda el lloc quan la mirada s'escapa. La idea és que només la mirada vigili el camí." },
        { q: "És una fitxa de percepció visual per a infants?", a: "Els quaderns de preescolar entrenen una altra cosa. Aquest joc és per a adults: desenes de línies que es creuen, bucles i un temporitzador." },
        { q: "El joc és gratuït?", a: "Sí, és un dels jocs gratuïts de l'app Brainura, sense anuncis." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Endevinalles matemàtiques amb imatges (Mathmoji) ─────────────────────────
  {
    key: "mathmoji",
    slug: "endevinalles-matematiques-amb-imatges",
    name: "Mathmoji",
    blurb: "Operacions amb dibuixos: troba el valor de cada símbol i resol l'última línia.",
    page: {
      title: "Endevinalles matemàtiques amb imatges i emojis",
      description:
        "Endevinalles matemàtiques amb imatges per a adults: troba el número que amaga cada símbol i resol l'última operació. Exemples amb solució.",
      h1: "Endevinalles matemàtiques amb imatges: el joc «Mathmoji»",
      cluster: "endevinalles matemàtiques amb imatges · endevinalles d'emojis · reptes matemàtics",
      lead:
        "Té aquest aspecte: unes quantes operacions on els símbols ocupen el lloc dels números. Troba el valor de cada dibuix i resol l'última línia. Aquestes endevinalles matemàtiques amb imatges corren per les xarxes; a l'app Brainura el joc es diu «Mathmoji».",
      howToPlay: [
        { title: "Mira", text: "Cada símbol vol dir un número concret." },
        { title: "Resol pas a pas", text: "Comença per l'operació amb una sola incògnita i després substitueix." },
        { title: "Respon", text: "Resol l'última línia i tria la resposta correcta." },
      ],
      sections: [
        {
          id: "exemple",
          h2: "Endevinalles matemàtiques amb imatges: un exemple resolt",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Aquí només hi ha un tipus de símbol, així que la poma val **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dos plàtans = 18, així que el plàtan val **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Als nivells més alts, les operacions són més enganyoses, però el principi és el mateix: busques la línia amb una sola incògnita, n'apuntes el valor i avances. També ajuda alentir a l'última línia, perquè és on s'equivoca més gent: la mirada es salta un signe o el nombre de dibuixos, i la mà ja ha triat la resposta esperada. Una comprovació de dos segons salva tota la ronda.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metode",
          h2: "Endevinalles d'emojis: el mètode en quatre passos",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Busca la línia més fàcil", text: "Una línia amb un sol tipus de símbol, o amb dos dels quals ja en coneixes un." },
                { title: "Apunta el valor", text: "Al cap o en paper: 🍎 = 10. No et refiïs de la intuïció." },
                { title: "Substitueix", text: "Posa el valor trobat a les altres línies: ara cadascuna té una incògnita menys." },
                { title: "Torna a llegir l'última línia", text: "Abans de triar la resposta, comprova els signes, el nombre de símbols i què es pregunta exactament." },
              ],
            },
            {
              t: "p",
              text: "És el mateix procediment que un sistema d'equacions de l'escola, només que fruites i animals ocupen el lloc de la x i la y. Qui avança pas a pas s'equivoca molt menys que qui endevina a ull.",
            },
          ],
        },
        {
          id: "paranys",
          h2: "Com evitar els paranys",
          blocks: [
            {
              t: "p",
              text: "Les respostes errònies no són a l'atzar: surten d'errors típics. Una resposta massa fàcil val la pena revisar-la:",
            },
            {
              t: "ul",
              items: [
                "**signe canviat**: llegir − on hi ha +;",
                "**repetició oblidada**: comptar un símbol una vegada en lloc de dues;",
                "una resposta **amb un de més o de menys**;",
                "**valors de dos símbols intercanviats**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "En alguns trencaclosques la pregunta va a l'inrevés: busques el valor d'un símbol o el signe que falta en una operació. Llegeix primer què es pregunta i després calcula.",
            },
          ],
        },
        {
          id: "xarxes",
          h2: "Reptes matemàtics per a adults: per què es comparteixen tant",
          blocks: [
            {
              t: "p",
              text: "Una operació amb emojis sembla una broma, però és àlgebra de veritat: cada símbol és una variable i la solució és la mateixa substitució que a l'escola. Dibuixos senzills i una última línia amb trampa: per això es comparteixen i se'n discuteix el resultat.",
            },
            {
              t: "p",
              text: "Si en vols crear un, comença pel final: tria els valors de dos o tres símbols i després construeix línies que afegeixin cadascuna només una incògnita nova. La primera línia, la més senzilla; l'última ho combina tot. Prova-ho amb amics: si el poden resoldre sense endevinar i tot i així s'equivoquen una vegada, el teu repte està equilibrat. Tria dibuixos fàcils de comptar, perquè tres plàtans superposats es poden llegir com dos. I comprova sempre que hi hagi una sola resposta: dues solucions correctes espatllen la gràcia i encenen discussions als comentaris. Finalment, escriu la resposta sota la imatge en lletra petita o amaga-la al primer comentari, perquè qui llegeix ho pugui provar abans de veure la solució. Un bon repte fa que la gent s'aturi un moment, calculi dues vegades i somrigui quan descobreix el truc.",
            },
            {
              t: "p",
              text: "Per resoldre'ls més de pressa, apunta al marge cada valor trobat, com en un quadern d'àlgebra. Llegeix dues vegades l'última línia abans de respondre: és on sol amagar-se el parany, per exemple un rellotge que marca una altra hora, unes sabates que ara són un parell o una fruita tallada per la meitat. Recorda també l'ordre de les operacions: la multiplicació i la divisió van abans que la suma i la resta. Molta gent s'equivoca perquè calcula d'esquerra a dreta com en una calculadora antiga.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "He de ser bo calculant?", a: "No. Les operacions són senzilles; la dificultat és llegir amb atenció i raonar pas a pas." },
        { q: "Són endevinalles per a infants?", a: "Els primers nivells els pot resoldre qualsevol, però després arriben tasques més enganyoses per a adults: paranys a les respostes i preguntes a l'inrevés." },
        { q: "«Mathmoji» és gratuït?", a: "És un joc Premium inclòs a la subscripció Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Joc de la serp (Serp matemàtica) ─────────────────────────
  {
    key: "math-snake",
    slug: "joc-de-la-serp",
    name: "Serp matemàtica",
    blurb: "Porta la serp a la resposta correcta: un número equivocat acaba la partida.",
    page: {
      title: "Joc de la serp amb matemàtiques: «Serp matemàtica»",
      description:
        "Joc de la serp amb matemàtiques: porta la serp a la resposta correcta, un número equivocat acaba la partida. Regles i consells.",
      h1: "Joc de la serp amb matemàtiques: «Serp matemàtica»",
      cluster: "joc de la serp · jocs de matemàtiques en línia · serp matemàtica",
      lead:
        "La serp clàssica amb un canvi: al tauler hi ha una operació i la serp s'ha de menjar la resposta correcta. Has mossegat un número equivocat – s'ha acabat.",
      howToPlay: [
        { title: "Calcula", text: "Resol l'operació de la bombolla." },
        { title: "Guia", text: "Amb les fletxes, porta la serp cap a la resposta correcta." },
        { title: "Sense errors", text: "Un número equivocat acaba la partida a l'instant." },
        { title: "Creix", text: "Cada resposta correcta porta una operació nova i una serp més llarga. Per les vores passes a l'altre costat, però no et pots mossegar la cua." },
      ],
      sections: [
        {
          id: "dues-tasques",
          h2: "Serp matemàtica: dues tasques alhora",
          blocks: [
            {
              t: "p",
              text: "Aquest joc t'obliga a calcular i a planificar el camí alhora. No et pots aturar a pensar: la serp no para de moure's, així que la resposta ha d'arribar mentre condueixes. Després les operacions són més difícils, i la serp, més ràpida i més llarga.",
            },
            {
              t: "p",
              text: "Per això aquí falla més sovint el camí que l'operació: mentre busques la resposta has de saber on són el cap i la cua i quin camí cap al número correcte encara és lliure. Calcular de cap i planificar es disputen la mateixa atenció. Els jocs de matemàtiques en línia normalment només et demanen triar la resposta; aquí saber-la no n'hi ha prou: també hi has d'arribar.",
            },
            {
              t: "p",
              text: "El ritme del joc puja de mica en mica. Als primers nivells hi ha temps de calcular primer la resposta i girar després, i el tauler és gairebé buit. Més endavant apareixen més números que semblen plausibles, per exemple una resposta amb un de més o el resultat d'una operació equivocada, de manera que una estimació aproximada ja no ajuda. La serp llarga ocupa cada cop més espai i cada gir s'ha de planificar unes quantes caselles abans.",
            },
            {
              t: "compare",
              good: { title: "Es pot arreglar", items: ["Un gir dolent", "Una volta llarga", "Passar per la vora"] },
              bad: { title: "Fi de la partida", items: ["Menjar-se un número equivocat", "Mossegar-se la cua"] },
            },
            shot("Serp matemàtica", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "consells",
          h2: "Joc de la serp: consells",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Primer calcula, després guia", text: "Un gir dolent es pot arreglar; un número equivocat, no." },
                { title: "Fes servir les vores", text: "Sortir per un costat i entrar per l'altre sovint és el camí més curt." },
                { title: "Vigila la cua", text: "Quan la serp creix, gira de manera que quedi espai per a l'operació següent." },
              ],
            },
            {
              t: "p",
              text: "Un bon hàbit és repassar tot el tauler així que apareix una operació nova: on és el número correcte, on són els paranys i quin és el camí més curt sense passar per números equivocats. Qui planifica el primer gir abans que la serp s'hi dirigeixi poques vegades queda atrapat. Si busques una serp i trobes la Snake de Google o la del Nokia, recorda: aquí la serp ha de calcular.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Joc Premium",
              text: "Els jocs Premium s'inclouen a la subscripció Premium. Un bon punt de partida és «Càlcul ràpid», l'entrenament gratuït de càlcul mental.",
            },
          ],
        },
      ],
      faq: [
        { q: "Quins càlculs hi ha al joc?", a: "Càlcul mental ràpid que es complica al llarg de la partida." },
        { q: "En què es diferencia de la serp de sempre?", a: "El control és el mateix, però el «menjar» de veritat és només un: la resposta correcta de l'operació. Qualsevol altre número acaba la partida, així que primer calcula i després guia." },
        { q: "«Serp matemàtica» és gratuït?", a: "És un joc Premium inclòs a la subscripció Premium. L'alternativa gratuïta és «Càlcul ràpid»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Escriptura en mirall (Lectura al mirall) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "escriptura-en-mirall",
    name: "Lectura al mirall",
    blurb: "Llegeix un text reflectit en un mirall i respon la pregunta.",
    page: {
      title: "Escriptura en mirall: com llegir un text al revés",
      description:
        "Un text breu girat com en un mirall, i després una pregunta. Per què costa, com llegir més de pressa i Leonardo da Vinci.",
      h1: "Escriptura en mirall: el text que llegeixes com en un mirall",
      cluster: "escriptura en mirall · llegir al revés · lectura al mirall",
      lead:
        "Un text breu girat tal com el veuries en un mirall. Llegeix aquesta escriptura en mirall abans que s'acabi el temps i respon la pregunta. El joc té un germà – «Lectura cap per avall», on el text està girat de dalt a baix.",
      howToPlay: [
        { title: "Llegeix", text: "Llegeix amb atenció el text girat. El temps depèn del nivell." },
        { title: "Respon", text: "Respon una pregunta sobre el que has llegit." },
        { title: "Puja de nivell", text: "Als nivells alts, algunes paraules es difuminen, les lletres s'acosten i el text s'inclina." },
      ],
      sections: [
        {
          id: "per-que-costa",
          h2: "Per què costa llegir l'escriptura en mirall",
          blocks: [
            { t: "p", text: "Un lector expert reconeix paraules senceres d'un cop d'ull. Quan el text està girat en un mirall, aquesta drecera desapareix:" },
            {
              t: "ul",
              items: [
                "lletres com la **b** i la **d**, o la **p** i la **q**, es converteixen l'una en l'altra;",
                "la forma coneguda de les paraules desapareix;",
                "els ulls s'han de moure de dreta a esquerra.",
              ],
            },
            {
              t: "p",
              text: "Per això llegir en mirall al principi és lent, com llegir al revés: llegeixes gairebé lletra per lletra i vas guanyant velocitat a mesura que les formes girades se't fan familiars. Com que la pregunta arriba després del text, no n'hi ha prou de desxifrar: cal recordar el contingut mentre l'atenció és a les lletres.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prova-ho sense l'app",
              text: "Escriu el teu nom en un paper, enganxa la part escrita contra una finestra o un mirall i llegeix en veu alta el que es veu al mirall. Després repeteix-ho amb una frase més llarga. Normalment la primera paraula costa, però al cap d'uns segons els ulls comencen a captar les lletres girades: és el que entrena aquest joc, però a casa.",
            },
            shot("Lectura al mirall", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "De Leonardo da Vinci a aquest joc",
          blocks: [
            {
              t: "p",
              text: "El mestre més famós d'aquesta escriptura és Leonardo da Vinci: va omplir els seus quaderns amb una lletra girada de dreta a esquerra.",
            },
            {
              t: "table",
              head: ["Joc", "Com es gira el text", "Accés"],
              rows: [
                ["**Lectura cap per avall**", "De dalt a baix", "Gratis"],
                ["**Aquest joc**", "Reflex de mirall d'esquerra a dreta", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "En els infants que aprenen a escriure, girar lletres i escriure com en un mirall és normal i sol desaparèixer sol. Si et preocupa, parla-ne amb un especialista (mestre, logopeda o pediatre): aquest joc no en diu res.",
            },
          ],
        },
        {
          id: "consells",
          h2: "Llegir al revés i lectura al mirall: com anar més de pressa",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Comença per la dreta", text: "Troba l'inici de la línia i llegeix per blocs, dues o tres paraules alhora." },
                { title: "Recolza't en el sentit", text: "Quan el tema és clar, moltes paraules les endevines per la primera lletra." },
                { title: "No tornis enrere", text: "Continua llegint: la pregunta és sobre el contingut, no sobre cada paraula." },
              ],
            },
            {
              t: "cta",
              href: "/articles/lectura-rapida",
              title: "I la lectura normal?",
              text: "Què diu la ciència sobre la lectura ràpida i com llegir de debò més de pressa sense perdre el contingut.",
              button: "Llegeix l'article",
            },
          ],
        },
      ],
      faq: [
        { q: "Què és l'escriptura en mirall?", a: "Una escriptura amb les lletres i les línies girades, de manera que el text només es llegeix normalment en un mirall. Així escrivia Leonardo da Vinci les seves notes." },
        { q: "Val la pena entrenar la lectura al mirall?", a: "És una manera divertida de tornar difícil una habilitat automàtica, i amb pràctica llegeixes més de pressa. No hi ha proves que millori la lectura o el pensament en general: pren-t'ho com un repte." },
        { q: "És el mateix que llegir al revés?", a: "Gairebé. Llegir al revés sol voler dir llegir les paraules des del final o un text cap per avall; aquí tot el text està girat com en un mirall, així que les lletres mateixes també estan girades." },
        { q: "Els jocs de lectura són gratuïts?", a: "«Lectura cap per avall» és gratuït; aquest joc és a Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Test de Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-de-bourdon",
    name: "Test de Bourdon",
    blurb: "La prova de cancel·lació de Bourdon com a joc: troba i compta tots els objectius de la graella.",
    page: {
      title: "Test de Bourdon en línia: test d'atenció com a joc",
      description:
        "El test de Bourdon com a joc d'atenció: compta lletres, números, punts de dau o constel·lacions. L'origen del test i com evitar errors.",
      h1: "Test de Bourdon: el test d'atenció clàssic com a joc",
      cluster: "test de Bourdon · test d'atenció · test de concentració",
      lead:
        "Una tasca clàssica convertida en joc: a l'app Brainura és una graella plena de símbols amb un objectiu. Repassa la graella amb cura, compta cada aparició de l'objectiu i tria el número correcte abans que s'acabi el temps.",
      howToPlay: [
        { title: "Mira l'objectiu", text: "Sobre la graella hi ha una lletra, un número, una cara de dau o una constel·lació." },
        { title: "Busca i compta", text: "Compta cada aparició de l'objectiu a la graella." },
        { title: "Tria el número", text: "Tria el total correcte entre les respostes." },
        { title: "El temps corre", text: "Respon abans que s'acabi el temps. Als nivells alts, la graella és més densa i els símbols, més semblants." },
      ],
      sections: [
        {
          id: "modes",
          h2: "Quatre modes",
          blocks: [
            {
              t: "table",
              head: ["Mode", "Què comptes", "On és la dificultat"],
              rows: [
                ["**Lletres**", "Una lletra objectiu", "Lletres semblants, per exemple b i d"],
                ["**Números**", "Un número objectiu", "Números semblants, per exemple 6 i 9"],
                ["**Daus**", "Una cara del dau", "Distingir cinc i sis punts d'un cop d'ull"],
                ["**Constel·lacions**", "Un patró d'estrelles", "Un patró, no un símbol"],
              ],
            },
            {
              t: "p",
              text: "Els modes no es trien: s'alternen segons el nivell, perquè l'ull no s'acostumi a una sola forma. Les lletres i els números posen a prova la distinció de detalls petits; els daus i les constel·lacions, la capacitat de reconèixer un patró sencer sense comptar-ne els elements un per un. Si un mode et costa més que els altres, és normal: cadascú té els seus punts febles.",
            },
            shot("Test de Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "que-es",
          h2: "Què és el test de Bourdon",
          blocks: [
            {
              t: "p",
              text: "Aquesta tasca prové del psicòleg francès **Benjamin Bourdon**, que a finals del segle XIX va descriure un experiment de ratllar lletres. La seva variant, el **test de cancel·lació**, encara es fa servir avui en psicologia per veure com de sòlida és l'atenció sostinguda i selectiva: amb quina regularitat algú repassa el material sense saltar-se objectius i sense comptar-ne dues vegades.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Un joc, no una prova",
              text: "En mans d'un psicòleg, és un instrument de mesura amb un procediment i unes normes estrictes. Aquí és un joc d'entrenament per a adults: el resultat no diagnostica res; els problemes d'atenció només els pot valorar un especialista.",
            },
          ],
        },
        {
          id: "familia",
          h2: "El test d'atenció i els seus parents: de les lletres al d2",
          blocks: [
            {
              t: "p",
              text: "Després de Bourdon en van sorgir moltes tasques semblants. Totes tenen la mateixa estructura: molt material per repassar, pocs objectius entre símbols semblants i un temps que corre.",
            },
            {
              t: "table",
              head: ["Tasca", "Què es busca"],
              rows: [
                ["**Ratllar lletres**", "Una o dues lletres en files de lletres impreses"],
                ["**Test d2**", "La lletra d amb dues ratlletes entre d i p amb un altre nombre de ratlletes"],
                ["**Aquest joc**", "Lletres, números, cares de dau o constel·lacions que comptes en lloc de ratllar"],
              ],
              note: "En psicologia, aquestes tasques s'administren amb normes estrictes; al joc, només per entrenar.",
            },
          ],
        },
        {
          id: "sense-errors",
          h2: "Test de concentració: com fer-lo sense errors",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Segueix un recorregut fix", text: "Fila per fila, com quan llegeixes. Saltar per la graella és la causa principal d'objectius saltats i comptats dues vegades." },
                { title: "Compta sobre la marxa", text: "Porta el total al cap mentre repasses; no intentis veure'l d'un cop d'ull." },
                { title: "Revisa els símbols semblants", text: "Una segona mirada ràpida surt més barata que una resposta errònia." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Un altre exercici d'atenció clàssic",
              text: "Test de Stroop: tria el color, no la paraula, i mesura el teu efecte Stroop.",
              button: "Prova'l en línia",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Què mesura un test de cancel·lació?", a: "L'atenció sostinguda i selectiva: la capacitat de trobar objectius durant estona i amb precisió entre símbols que distreuen. Aquest joc és per entrenar, no per mesurar." },
        { q: "És el test de Bourdon que fan els psicòlegs?", a: "No. Els psicòlegs fan servir versions estandarditzades amb un procediment i unes normes precises. Aquest joc només n'agafa la idea i està pensat per a l'entrenament d'adults." },
        { q: "El joc és gratuït?", a: "És un joc Premium inclòs a la subscripció Premium." },
      ],
      updated: U,
    },
  },
];
