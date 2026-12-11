// Pàgines de jocs en català (05.12.2026, el mateix conjunt que l'EN). Nucli — docs/growth/seo/pages/games/<key>.ca.md.
// Mecànica com a la pàgina anglesa (comprovada al codi de l'app). Noms dels jocs com a l'app
// (lib/models/brain_training/exercise_names/ca.dart). Tractament de «tu», cometes «…».

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-05";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // El nom del joc sol ser la paraula clau principal: no es repeteix a l'alt ni al peu, en una pàgina curta seria excessiu.
  alt: "Captura del joc a l'app Brainura",
  caption: "Així es veu el joc a l'app Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять каталанский интерфейс (capture_web.py --lang ca).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Joc Premium",
  text: "Els jocs Premium s'inclouen a la subscripció Premium.",
};

/** Adreces dels tests en català. */
export const T = {
  memory: "/tests-cognitius/test-de-memoria",
  reaction: "/tests-cognitius/test-de-reflexos",
  schulte: "/tests-cognitius/taula-de-schulte",
  stroop: "/tests-cognitius/test-de-stroop",
};

export const CA_GAMES: LocalizedGame[] = [
  // ───────────────────────── Joc de parelles (Parelles de cartes) ─────────────────────────
  {
    key: "card-match",
    slug: "joc-de-parelles",
    name: "Parelles de cartes",
    blurb: "Gira les cartes i troba totes les parelles iguals.",
    page: {
      title: "Joc de parelles en línia per a adults",
      description:
        "Joc de parelles per a adults: memoritza les cartes, gira'n dues alhora i troba totes les parelles. Taulers de 4×4 a 8×8 i consells per recordar-ne més.",
      h1: "Joc de parelles en línia per a adults",
      cluster: "joc de parelles · joc de memòria · parelles de cartes",
      lead:
        "El conegut joc de buscar parelles, però per a adults: durant uns segons veus les cartes destapades, després les gires de dues en dues i busques totes les parelles amb els mínims errors. En aquesta pàgina el joc comença a l'instant.",
      howToPlay: [
        { title: "Memoritza", text: "Al principi de la ronda, totes les cartes es veuen un moment. Recorda'n tantes com puguis." },
        { title: "Gira'n dues", text: "Les cartes es tornen a tapar. Amb un toc, en gires dues." },
        { title: "Parella o pista", text: "Si són iguals, es queden destapades. Si no, es tornen a tapar, però ja coneixes dues posicions més." },
        { title: "Buida el tauler", text: "Troba totes les parelles amb els mínims errors: com menys moviments en fals, millor resultat." },
      ],
      sections: [
        {
          id: "nivells",
          h2: "Joc de parelles: com puja el nivell",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "parelles: del tauler de 4×4 al de 8×8" },
                { value: "3 s → 1 s", label: "per memoritzar abans que es tapin" },
                { value: "Gratis", label: "a l'app, sense anuncis" },
              ],
            },
            {
              t: "table",
              head: ["Tauler", "Parelles", "Què cal"],
              rows: [
                ["**4×4**, nivell 1", "8", "Les cartes es recorden fàcilment."],
                ["Taulers mitjans", "augmenten de mica en mica", "Recordar unes quantes cartes amb seguretat, no totes de manera vaga."],
                ["**8×8**, nivells alts", "32", "Mètode: mirar fila per fila i guardar a la memòria cada carta vista."],
              ],
            },
            {
              t: "p",
              text: "El nivell segueix el teu resultat: si te'n surts, puja; en un dia fluix, baixa una mica. En els taulers grans, no giris cartes a l'atzar si ja coneixes una parella segura.",
            },
            shot("Parelles de cartes", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "consells",
          h2: "Parelles de cartes: com recordar-ne més",
          blocks: [
            {
              t: "ul",
              items: [
                "**Poques però segures.** Mentre les cartes es veuen, memoritza una fila o un racó. Qui intenta captar tot el tauler sovint no recorda res amb seguretat.",
                "**Posa nom al que veus.** «Gat, a dalt a l'esquerra», dit mentalment, es queda més a la memòria que la imatge sola.",
                "**Primer les vores.** Els racons i les vores es recorden millor que les caselles del mig d'un tauler gran.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "El truc de la «parella gratis»",
              text: "No en saps cap parella? Gira primer una **carta nova** que encara no hagis vist. Si fa parella amb una que recordes, ja és teva.",
            },
          ],
        },
        {
          id: "que-entrena",
          h2: "Què entrena aquest joc de memòria",
          blocks: [
            {
              t: "p",
              text: "El joc es basa en la **memòria de treball visual** – retenir un moment com és una cosa i on és. Cada moviment en fals afegeix una carta i una posició més a recordar fins que trobes la parella.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Aquest joc millora la memòria del dia a dia.",
                  fact: "La pràctica millora segur el resultat al joc; proves que es transfereixi a la memòria quotidiana gairebé no n'hi ha.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Quina és la teva amplitud de memòria?",
              text: "Prova el test de memòria gratuït en línia: xifres en ordre i a la inversa, o una seqüència a la graella.",
              button: "Al test",
            },
          ],
        },
      ],
      faq: [
        { q: "Com es juga al joc de parelles?", a: "Totes les cartes són cap per avall. A cada torn en gires dues: si són iguals, la parella és teva; si no, les tornes a tapar i recordes on són. El joc s'acaba quan has trobat totes les parelles." },
        { q: "És un bon joc per a adults i per a gent gran?", a: "Sí: és una manera senzilla i divertida de posar a prova la memòria visual a curt termini, i els taulers grans també són un repte per a jugadors experimentats. Espera progressos al joc; les promeses d'una millor memòria quotidiana no tenen el suport dels estudis." },
        { q: "Quantes cartes té el joc?", a: "A l'app Brainura el joc comença amb 16 cartes (8 parelles) i al nivell més alt n'hi ha 64 (32 parelles)." },
        { q: "El joc és gratuït?", a: "Sí. «Parelles de cartes» és un dels 13 jocs gratuïts de l'app Brainura, sense anuncis. En aquesta pàgina també hi pots jugar directament en línia." },
        { q: "Quina és la millor estratègia?", a: "Memoritza bé unes quantes posicions mentre les cartes es veuen, gira una carta nova abans d'endevinar i agafa de seguida les parelles que ja coneixes. Als taulers grans, el mètode guanya la sort." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Joc 2048 (Fusió de números) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "joc-2048",
    name: "Fusió de números",
    blurb: "Llisca les fitxes, fusiona els números iguals i arriba tan amunt com puguis.",
    page: {
      title: "Joc 2048 en línia: regles i estratègia",
      description:
        "Joc 2048 en línia: com funciona, com es fusionen les fitxes i l'estratègia del racó per guanyar. «Fusió de números» sense temporitzador i sense anuncis.",
      h1: "Joc 2048: regles, estratègia, rècords",
      cluster: "joc 2048 · 2048 en línia · estratègia 2048",
      lead:
        "Empenys totes les fitxes alhora, els números iguals es fusionen en la seva suma i l'objectiu és la fitxa més gran possible abans que s'ompli el tauler. L'estratègia principal del joc 2048 és senzilla: deixa la fitxa més gran en un racó.",
      howToPlay: [
        { title: "Llisca", text: "Amb les fletxes, empenys totes les fitxes alhora en una direcció." },
        { title: "Fusiona", text: "Dues fitxes iguals es converteixen en una de valor doble quan es toquen: 2 + 2 = 4, 4 + 4 = 8 i així successivament." },
        { title: "Fitxa nova", text: "Després de cada moviment, apareix una fitxa petita nova en una casella buida." },
        { title: "Cada cop més amunt", text: "La partida s'acaba quan cap moviment no canvia el tauler. El resultat és la teva fitxa més gran." },
      ],
      sections: [
        {
          id: "punts",
          h2: "El joc 2048 a l'app Brainura: punts i estrelles",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "fitxa per a ★" },
                { value: "512", label: "fitxa per a ★★" },
                { value: "1024", label: "fitxa per a ★★★" },
              ],
            },
            {
              t: "p",
              text: "A l'app Brainura aquest joc no té nivells: cada partida és el mateix trencaclosques i la dificultat és al mateix tauler. **No hi ha temporitzador ni límit de moviments**, així que «Fusió de números» és el joc tranquil de Brainura. Premia qui pensa uns quants moviments per endavant, no els reflexos ràpids.",
            },
            shot("Fusió de números", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "estrategia",
          h2: "Estratègia 2048: com guanyar",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tria un racó", text: "Deixa-hi la fitxa més gran. Gairebé totes les bones partides es construeixen al voltant d'un racó, amb els números grans al llarg d'una vora." },
                { title: "Juga en dues o tres direccions", text: "De vegades cal sortir del racó: en aquell moment una fitxa petita pot ocupar el lloc de la gran." },
                { title: "Mantén la vora plena", text: "Si la fila de fitxes grans sempre és plena, els moviments laterals no espatllen l'ordre." },
                { title: "Fusiona aviat les fitxes petites", text: "Els 2 i els 4 escampats omplen ràpidament el tauler i acaben la partida." },
              ],
            },
            {
              t: "compare",
              good: { title: "Fes", items: ["Construeix una fila decreixent al llarg de la vora", "Pensa un moviment per endavant abans de cada jugada", "Endreça aviat les fitxes petites"] },
              bad: { title: "Evita", items: ["Lliscar en les quatre direccions", "Treure la fitxa gran del racó", "Deixar que s'acumulin fitxes petites"] },
            },
          ],
        },
        {
          id: "exemple",
          h2: "Com es fusionen les fitxes: un exemple",
          blocks: [
            {
              t: "table",
              head: ["Moviment", "Fila del tauler", "Què passa"],
              rows: [
                ["Inici", "2 · 2 · 4 · 8", "Quatre fitxes en una fila"],
                ["Cap a l'esquerra", "4 · 4 · 8 · —", "Els dos 2 es fan 4, la resta es desplaça"],
                ["Una altra vegada a l'esquerra", "8 · 8 · — · —", "Els dos 4 es fan 8"],
                ["Una altra vegada a l'esquerra", "16 · — · — · —", "Els dos 8 es fan 16"],
              ],
              note: "En un moviment, una fitxa només es fusiona una vegada, per això aquesta cadena demana tres moviments.",
            },
          ],
        },
        {
          id: "historia",
          h2: "D'on ve el 2048",
          blocks: [
            {
              t: "p",
              text: "Els jocs de fusionar fitxes es van fer molt populars el 2014 arran d'un joc web de codi obert que tenia com a objectiu la fitxa 2048 i que s'inspirava en un joc mòbil anterior. Les regles s'aprenen en uns segons, però la planificació és sorprenentment profunda.",
            },
          ],
        },
      ],
      faq: [
        { q: "«Fusió de números» és el mateix que el 2048?", a: "Les regles són les mateixes: llisca, fusiona números iguals i no deixis que el tauler s'ompli. A l'app Brainura, a més, guanyes estrelles per les fitxes 256, 512 i 1024, no només per la 2048." },
        { q: "Hi ha temporitzador?", a: "No. No hi ha temporitzador ni límit de moviments: pots pensar cada jugada amb calma." },
        { q: "Com es juga al 2048 i com es guanya: quina és la millor estratègia?", a: "Deixa la fitxa més gran en un racó, construeix una fila decreixent al llarg de la seva vora i evita els moviments que la treuen del racó." },
        { q: "Què entrena el 2048?", a: "Planificar uns quants moviments per endavant i veure el tauler sencer. Com qualsevol trencaclosques, el benefici es queda sobretot al mateix joc: gairebé no hi ha dades de beneficis per a les habilitats quotidianes." },
        { q: "El joc és gratuït?", a: "Sí, «Fusió de números» és gratuït a l'app Brainura i sense anuncis. En aquesta pàgina pots jugar al 2048 en línia de seguida." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrames ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrames",
    name: "Anagrames",
    blurb: "Ordena les lletres barrejades per formar una paraula abans que s'acabi el temps.",
    page: {
      title: "Anagrames en línia: formar paraules amb lletres",
      description:
        "Anagrames per a adults: forma paraules amb lletres barrejades abans que s'acabi el temps. Què és un anagrama, exemples en català, nivells i consells.",
      h1: "Anagrames: formar paraules amb lletres",
      cluster: "anagrames · formar paraules amb lletres · què és un anagrama",
      lead:
        "Un anagrama és una paraula amagada en les lletres d'una altra. El joc és senzill: reps un grapat de lletres barrejades i hi busques la paraula abans que s'acabi el temps. Una ronda curta, però costa parar.",
      howToPlay: [
        { title: "Mira", text: "Observa les lletres barrejades i busca la paraula que formen." },
        { title: "Escriu", text: "Introdueix la resposta i confirma-la." },
        { title: "Ajuda", text: "En els primers 50 nivells pots demanar una pista." },
        { title: "De pressa", text: "Cada paraula té el seu temporitzador. Resol-ne tantes com puguis." },
      ],
      sections: [
        {
          id: "nivells",
          h2: "Anagrames: com es complica el joc",
          blocks: [
            {
              t: "table",
              head: ["Nivell", "Paraules", "Què canvia"],
              rows: [
                ["1–10", "Fàcils, d'ús freqüent", "Un minut aproximadament per paraula"],
                ["11–30", "Mitjanes", "Menys temps"],
                ["31–40", "Difícils", "Encara menys temps"],
                ["41–50", "Difícils", "**Lletres sobreres** que no formen part de la paraula"],
                ["51+", "Difícils", "Lletres sobreres, **sense pistes**, al capdamunt menys de 20 segons"],
              ],
            },
            {
              t: "p",
              text: "A partir del nivell 41, no totes les lletres que veus són necessàries; a partir del 51, ja no hi ha ajuda. Tot plegat converteix un joc de paraules relaxat en una autèntica prova de vocabulari contra rellotge.",
            },
            shot("Anagrames", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "mes-rapid",
          h2: "Formar paraules amb lletres: com fer-ho més de pressa",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Busca terminacions", text: "Moltes paraules catalanes acaben en -ell, -ció, -ada o -at. Separa-les i et quedarà una arrel curta." },
                { title: "Junta els grups", text: "LL, NY, TX i QU gairebé sempre van junts. Si en veus les lletres, posa-les l'una al costat de l'altra." },
                { title: "Pensa en síl·labes", text: "Prova primer d'ordenar les lletres en síl·labes curtes: ca, ta, ma, lla." },
                { title: "Digues-ho en veu alta", text: "Les lletres pronunciades en un ordre nou revelen la paraula abans que mirant-les fixament." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Exemple de solució",
              text: "**LLAMIR** → ajunta LL i prova-la al final: …LL → queden M, I, R, A → prova MIRA- → **MIRALL**.",
            },
          ],
        },
        {
          id: "exemples",
          h2: "Exemples d'anagrames en català",
          blocks: [
            {
              t: "table",
              head: ["Paraula", "Anagrama"],
              rows: [
                ["**PORTA**", "TROPA"],
                ["**BARCA**", "CABRA"],
                ["**OBRA**", "ROBA"],
              ],
              note: "Cada lletra es fa servir exactament una vegada; només canvia l'ordre. Per això aquestes paraules no són al joc: hi tindrien dues solucions.",
            },
          ],
        },
        {
          id: "per-que",
          h2: "Per què els jocs de paraules agraden al cervell",
          blocks: [
            {
              t: "p",
              text: "Resoldre anagrames, és a dir, remenar lletres i tornar-les a ordenar en una paraula, t'obliga a buscar paraules a la memòria per un camí inusual: no del significat a la paraula, sinó d'un grapat de lletres a la paraula que s'hi amaga. Aquesta cerca és el que fa tan agradable el moment «ja ho tinc».",
            },
            {
              t: "callout",
              kind: "note",
              text: "Jugar sovint accelera la cerca de combinacions de lletres i paraules. Un bon hàbit, no una teràpia: segons els estudis sobre jocs mentals, el progrés es queda sobretot en la tasca entrenada.",
            },
          ],
        },
      ],
      faq: [
        { q: "Què és un anagrama?", a: "Una paraula o frase que s'obté reordenant les lletres d'una altra i fent servir cada lletra una vegada. «Porta» i «tropa», o «barca» i «cabra», són anagrames." },
        { q: "Hi ha límit de temps?", a: "Sí. Cada paraula té el seu temporitzador: als nivells fàcils, un minut aproximadament; als més alts, menys de 20 segons." },
        { q: "És un generador d'anagrames?", a: "No, és un joc: les paraules les formes tu. Un generador que forma paraules amb lletres és una eina diferent." },
        { q: "Com puc jugar als anagrames ara mateix?", a: "En aquesta pàgina: una versió de 60 segons en què formes tantes paraules com puguis." },
        { q: "Els anagrames són gratuïts?", a: "Sí, «Anagrames» és un dels jocs gratuïts de l'app Brainura, sense anuncis." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "com-resoldre-un-sudoku",
    name: "Sudoku",
    blurb: "El clàssic 9×9, sudoku diagonal i parell-senar, sense anuncis.",
    page: {
      title: "Com resoldre un sudoku: regles i 3 tècniques",
      description:
        "Com resoldre un sudoku: les regles, les tres tècniques més útils i nivells per a qui comença i per a jugadors experimentats. Sudoku sense anuncis a Brainura.",
      h1: "Com resoldre un sudoku: regles i tres tècniques",
      cluster: "com resoldre un sudoku · sudokus fàcils · sudoku en línia",
      lead:
        "Les regles són senzilles: omple cada fila, cada columna i cada quadre de 3×3 amb les xifres de l'1 al 9 sense repetir-ne cap. Vols acabar-lo més de pressa? Comença per les caselles on només hi cap una xifra i després busca les xifres que només tenen un lloc dins el seu quadre: així es resolen la majoria de trencaclosques.",
      howToPlay: [
        { title: "Omple la graella", text: "A cada fila, columna i quadre de 3×3 – les xifres de l'1 al 9." },
        { title: "Sense repeticions", text: "Una xifra no es pot repetir en una fila, una columna o un quadre." },
        { title: "Com et vagi millor", text: "Primer la casella i després la xifra, o primer la xifra i després la casella. El tauler de xifres és just a sota de la graella." },
        { title: "Notes i desfer", text: "Apunta candidats i desfés qualsevol moviment. Les xifres errònies desapareixen de la graella." },
      ],
      sections: [
        {
          id: "tecniques",
          h2: "Com resoldre un sudoku: tres tècniques que valen la pena",
          blocks: [
            {
              t: "table",
              head: ["Tècnica", "Com funciona"],
              rows: [
                ["**Solitari amagat**", "Segueix una sola xifra. Si el 7 només hi cap en una casella d'un quadre, és d'aquella casella, encara que tingui altres candidats."],
                ["**Solitari evident**", "Si en una casella només queda una xifra possible, escriu-la."],
                ["**Parelles**", "Dues caselles d'una fila on només hi caben les mateixes dues xifres: aquestes xifres s'eliminen de la resta de caselles de la fila."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Consell per a les variants",
              text: "Al sudoku diagonal, les dues diagonals són dos «grups» més: comprova-les també. Al sudoku parell-senar, la marca «parell» o «senar» redueix a la meitat els candidats d'una casella abans de començar.",
            },
          ],
        },
        {
          id: "facils",
          h2: "Sudokus fàcils per començar: guia i nivells",
          blocks: [
            {
              t: "table",
              head: ["Nivell", "Trencaclosques", "Què canvia"],
              rows: [
                ["1–10", "Clàssic", "46 xifres donades, sense temporitzador: n'hi ha prou de mirar amb atenció"],
                ["11–30", "Clàssic", "Menys xifres donades, apareix un límit de temps"],
                ["31–50", "**Sudoku diagonal**", "Les dues diagonals principals també tenen les xifres de l'1 al 9"],
                ["des del 51", "**Sudoku parell-senar**", "Cada casella buida està marcada com a parella o senar"],
                ["Els més alts", "Barreja", "Els modes s'alternen, amb gairebé no més de vint xifres donades"],
              ],
            },
            {
              t: "p",
              text: "Per a qui comença hi ha una sola regla: no endevinis. Cada xifra que escrius ha de sortir d'una regla, i si t'encalles, les notes de candidats et mostren on és el següent moviment segur. Els primers nivells no tenen temporitzador a propòsit, perquè puguis practicar les tècniques amb calma. Quan els solitaris amagats i evidents siguin rutina, passa a les parelles: amb elles s'obren també els trencaclosques difícils i la graella s'omple sense ni una sola endevinalla.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "anuncis, ni un" },
                { value: "1", label: "solució per trencaclosques, trobada amb lògica" },
                { value: "Gratis", label: "un dels 13 jocs gratuïts" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "per-que",
          h2: "Què et dona el sudoku en el dia a dia",
          blocks: [
            {
              t: "p",
              text: "El sudoku no demana càlcul, només lògica: cada xifra que escrius és una petita conclusió. Una manera tranquil·la i absorbent de concentrar-se uns minuts. Com qualsevol trencaclosques, el benefici es queda sobretot al mateix sudoku; no s'ha demostrat que es transfereixi a altres habilitats. Però si busques una app de sudoku en línia sense anuncis i amb notes, Brainura ofereix exactament això.",
            },
          ],
        },
      ],
      faq: [
        { q: "Quines són les regles del sudoku?", a: "Una graella de 9×9 dividida en nou quadres de 3×3. A cada fila, columna i quadre, cada xifra de l'1 al 9 ha d'aparèixer exactament una vegada." },
        { q: "Com es resol un sudoku de pressa?", a: "Omple primer totes les caselles amb un sol candidat i després busca solitaris amagats xifra per xifra. Les notes t'estalvien haver de recordar candidats, i el botó de desfer, la por d'equivocar-te." },
        { q: "Com es juga al sudoku si comences?", a: "Tria sudokus fàcils amb moltes xifres donades, avança xifra per xifra i no endevinis. Els primers nivells de Brainura no tenen temporitzador, així que aprens les tècniques sense presses." },
        { q: "Hi ha una app de sudoku sense anuncis?", a: "Brainura no té anuncis. El sudoku és gratuït, com 12 jocs més; Premium desbloqueja la resta dels 27 jocs." },
        { q: "Què és el sudoku diagonal?", a: "Una variant en què, a més de files, columnes i quadres, cada xifra de l'1 al 9 també ha d'aparèixer exactament una vegada a les dues diagonals principals." },
        { q: "Cada sudoku té una sola solució?", a: "Sí, cada trencaclosques té exactament una solució i la trobes amb lògica." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mots encreuats matemàtics (Mots encreuats de números) ─────────────────────────
  {
    key: "math-cross",
    slug: "mots-encreuats-matematics",
    name: "Mots encreuats de números",
    blurb: "Col·loca els números perquè totes les operacions de files i columnes siguin correctes.",
    page: {
      title: "Mots encreuats matemàtics: regles i consells",
      description:
        "Mots encreuats matemàtics per a adults: col·loca els números del banc perquè totes les operacions quadrin. Regles, ordre de les operacions i nivells.",
      h1: "Mots encreuats matemàtics: regles i consells",
      cluster: "mots encreuats matemàtics · endevinalles matemàtiques · trencaclosques de números",
      lead:
        "És un trencaclosques en forma de mots encreuats: cada fila i cada columna és una operació, i col·loques els números del banc a les caselles buides perquè totes les igualtats es compleixin. Cada número del banc es fa servir exactament una vegada.",
      howToPlay: [
        { title: "Mira la graella", text: "Cada fila i cada columna és una operació." },
        { title: "Col·loca un número", text: "Toca un número del banc i després una casella buida." },
        { title: "Cada número una vegada", text: "Toca un número ja col·locat per recuperar-lo. Els números erronis tornen al banc." },
        { title: "D'esquerra a dreta", text: "Les operacions es llegeixen d'esquerra a dreta i de dalt a baix, sense prioritat de la multiplicació." },
      ],
      sections: [
        {
          id: "exemple",
          h2: "Un exemple resolt pas a pas",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Fila: □ + 4 = 9", text: "Només hi falta un número i es veu de seguida: 9 − 4 = **5**." },
                { title: "Columna: 5 × □ = 15", text: "A l'encreuament ja hi ha un cinc; a la casella buida hi va un **3**." },
                { title: "Comprova el banc", text: "Si al banc només hi ha un 3, aquella casella ja està resolta i pots continuar amb altres números." },
              ],
            },
            { t: "p", text: "Aquest tipus d'endevinalles matemàtiques el coneixes de les revistes. Aquests mots encreuats no es poden jugar en línia: el joc és a l'app Brainura, i aquí tens les regles i els consells per resoldre'l." },
          ],
        },
        {
          id: "que-entrena",
          h2: "Trencaclosques de números per a adults: què entrenen",
          blocks: [
            {
              t: "p",
              text: "Poc càlcul i molta combinació: cada número ha d'encaixar en dues operacions alhora, la fila i la columna. Passes constantment de calcular a comprovar, i has de recordar quins números del banc ja has fet servir. A diferència dels exercicis escolars, aquí la lògica és per a adults.",
            },
            {
              t: "compare",
              good: { title: "Què enganxa", items: ["No només calcular, sinó triar el número correcte", "Els encreuaments són pistes", "L'error es veu de seguida: el número torna"] },
              bad: { title: "Què no cal esperar", items: ["Càlculs llargs com a l'escola", "Endevinar no ajuda: el banc és limitat", "Victòries fàcils als nivells alts"] },
            },
          ],
        },
        {
          id: "ordre-operacions",
          h2: "Una regla que sorprèn",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Sense prioritat d'operacions",
              text: "Cada operació es calcula exactament en l'ordre en què està escrita: **3 + 4 × 2 = 14**, perquè 3 + 4 = 7 i després 7 × 2 = 14.",
            },
            shot("Mots encreuats de números", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "nivells",
          h2: "Nivells: de la suma a la divisió",
          blocks: [
            {
              t: "table",
              head: ["Nivell", "Operacions"],
              rows: [
                ["1–4", "Suma"],
                ["5–12", "+ resta"],
                ["13–24", "+ multiplicació"],
                ["des del 25", "+ divisió"],
              ],
            },
            { t: "p", text: "La graella creix **de 7 a 14 operacions**: més caselles buides, números més grans i cadenes d'operacions més llargues." },
          ],
        },
        {
          id: "resoldre",
          h2: "Com resoldre mots encreuats matemàtics",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Comença per una sola casella buida", text: "En una operació on només falta un número, la calcules de seguida." },
                { title: "Fes servir el banc", text: "Cada número hi és una vegada. Si només un número del banc encaixa en una casella, col·loca'l: ja no encaixarà enlloc més." },
                { title: "Els encreuaments són la clau", text: "El número d'un encreuament ha d'encaixar a la fila i a la columna." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Què són els mots encreuats matemàtics?", a: "Una graella on, en lloc de paraules, les files i les columnes formen operacions. Col·loques els números que falten perquè totes les igualtats es compleixin." },
        { q: "Com es resolen aquestes endevinalles matemàtiques?", a: "Comença per una operació on falti un sol número i compara-la amb el banc: cada número es fa servir una vegada. Els encreuaments de dues operacions ajuden a descartar candidats que no encaixen." },
        { q: "Per què aquí 3 + 4 × 2 fa 14?", a: "Cada operació de la graella es calcula estrictament d'esquerra a dreta, sense prioritats: primer 3 + 4 = 7, després 7 × 2 = 14." },
        { q: "«Mots encreuats de números» és gratuït?", a: "És un joc Premium inclòs a la subscripció Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Joc d'associació de paraules (Grups de paraules) ─────────────────────────
  {
    key: "word-groups",
    slug: "associacio-de-paraules",
    name: "Grups de paraules",
    blurb: "Classifica les paraules del tauler en grups amagats.",
    page: {
      title: "Joc d'associació de paraules: troba els grups",
      description:
        "Joc d'associació de paraules a l'app Brainura: classifica les paraules en grups amagats i evita els paranys del doble sentit. Regles i consells.",
      h1: "Joc d'associació de paraules: troba les categories amagades",
      cluster: "joc d'associació de paraules · jocs de paraules · grups de paraules",
      lead:
        "En aquest joc d'associació de paraules, cada paraula del tauler pertany exactament a un grup amagat i la teva feina és trobar-los tots. El parany: algunes paraules semblen encaixar en dos grups alhora.",
      howToPlay: [
        { title: "Mira el tauler", text: "Cada paraula pertany a un grup amagat." },
        { title: "Tria un grup", text: "Toca les paraules d'un grup. El grup es bloqueja quan tries l'última paraula." },
        { title: "T'has equivocat?", text: "Una tria errònia parpelleja en vermell i es desfà." },
        { title: "Nivells més alts", text: "Més endavant apareixen paraules sense grup, categories més properes i un temporitzador." },
      ],
      sections: [
        {
          id: "dificultat",
          h2: "Joc d'associació de paraules: d'on ve la dificultat",
          blocks: [
            { t: "p", text: "Aquí la dificultat no creix amb el nombre de paraules, sinó amb els **paranys**:" },
            {
              t: "ul",
              items: [
                "**Paraules amb dos sentits** que encaixen de manera convincent en dues categories del mateix tauler.",
                "**Categories properes** de significat gairebé superposat.",
                "**Paraules sobreres** que no pertanyen a cap grup.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "El grup evident sovint és un parany",
              text: "Busca primer els grups sense paraules discutibles i deixa per després els temptadors.",
            },
            {
              t: "p",
              text: "Per això el nombre de paraules del tauler canvia poc d'un nivell a l'altre, però la sensació de dificultat creix molt. Als primers nivells, les categories són clares i gairebé no hi ha paraules dobles. Més endavant, dues categories poden compartir mitja dotzena de candidates, i només una d'elles encaixa de debò. Aleshores, el que compta no és tenir un vocabulari ampli, sinó revisar cada hipòtesi abans de confirmar-la.",
            },
            shot("Grups de paraules", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "exemple",
          h2: "Grups de paraules: els paranys en un exemple",
          blocks: [
            {
              t: "table",
              head: ["Paraula", "Grups possibles"],
              rows: [
                ["**CAP**", "Part del cos o «cap ni un»"],
                ["**BANC**", "Seient del parc o entitat financera"],
                ["**FULLA**", "Part d'una planta o full de paper"],
                ["**GAT**", "Animal o eina per aixecar el cotxe"],
              ],
              note: "Paraules d'exemple, no d'un tauler real: mostren com el doble sentit es converteix en parany.",
            },
          ],
        },
        {
          id: "resoldre",
          h2: "Com resoldre el tauler",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Busca paraules d'un sol sentit", text: "Una paraula amb un sol significat revela la seva categoria amb seguretat." },
                { title: "Busca els dobles sentits", text: "Una paraula que encaixa en dos temes és un parany." },
                { title: "Compta", text: "Si a un grup li sobra una paraula, una d'elles és d'un altre lloc." },
                { title: "El més difícil, al final", text: "Quan tota la resta és al seu lloc, sovint es resol sol." },
              ],
            },
          ],
        },
        {
          id: "idioma",
          h2: "Un joc propi per a cada idioma",
          blocks: [
            {
              t: "p",
              text: "Aquest joc no té una única estratègia correcta, però l'ordre ajuda: primer tot el tauler amb la mirada, després els grups segurs i al final les paraules discutibles. Qui comença per la primera paraula que li crida l'atenció sovint s'hi embolica des del primer moviment. També ajuda dir en veu alta què uneix les paraules: «tots són animals» o «tot es pot tancar amb clau». Una categoria amb nom es comprova més fàcilment amb altres paraules i delata les que només semblen formar-ne part. Si t'encalles, busca el grup menys evident: sovint és el camí més curt cap a l'objectiu.",
            },
            {
              t: "p",
              text: "Els conjunts de paraules no són traduccions. Cada idioma té paraules i categories pròpies, muntades a part, perquè un bon parany només funciona en una llengua: els jocs de paraules i els dobles sentits poques vegades sobreviuen a la traducció. El conjunt català està fet amb paraules catalanes de diversos significats.",
            },
          ],
        },
      ],
      faq: [
        { q: "Què és aquest joc d'associació de paraules?", a: "Un trencaclosques en què les paraules s'uneixen pel significat: una categoria, un tema o una propietat comuna. Aquí classifiques les paraules del tauler en els grups correctes." },
        { q: "Per què una paraula encaixa en dos grups?", a: "És a propòsit. Les paraules que semblen pertànyer a dues categories són la principal font de dificultat. Però només una distribució posa cada paraula al seu grup correcte." },
        { q: "El joc és gratuït?", a: "Sí, a l'app Brainura és gratuït i sense anuncis." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Càlcul mental (Càlcul ràpid) ─────────────────────────
  {
    key: "quick-math",
    slug: "calcul-mental",
    name: "Càlcul ràpid",
    blurb: "Càlcul mental contra rellotge: de sumes senzilles a operacions de diversos passos.",
    page: {
      title: "Càlcul mental: exercicis per a adults",
      description:
        "Càlcul mental per a adults: operacions contra rellotge, de la suma a la divisió. Nivells i trucs per calcular de cap més de pressa.",
      h1: "Càlcul mental: entrenament de càlcul ràpid",
      cluster: "càlcul mental · exercicis de càlcul mental · trucs de càlcul",
      lead:
        "Es tracta de calcular de cap, sense paper ni calculadora. Reps una operació, unes quantes respostes possibles i un temporitzador. Tria la correcta tan ràpid com puguis: la rapidesa dona punts extra. Així entrenes en rondes curtes.",
      howToPlay: [
        { title: "Llegeix", text: "L'operació apareix a la part de dalt de la pantalla." },
        { title: "Tria la resposta", text: "Toca la resposta correcta entre les opcions." },
        { title: "No dubtis", text: "La rapidesa dona punts extra per cada resposta correcta." },
        { title: "Resultat", text: "Al final de la ronda veus la precisió i els punts." },
      ],
      sections: [
        {
          id: "nivells",
          h2: "Nivells: de la suma a la divisió",
          blocks: [
            {
              t: "table",
              head: ["Nivell", "Operacions", "Respostes possibles"],
              rows: [
                ["1–10", "Suma, números petits", "3–4"],
                ["11–30", "+ resta", "augmenten amb el nivell"],
                ["31–40", "+ multiplicació", "augmenten amb el nivell"],
                ["41+", "+ divisió; al capdamunt, números fins a 200", "fins a 6"],
              ],
            },
            {
              t: "p",
              text: "Amb sis opcions, una estimació ja no n'hi ha prou. El nivell segueix el teu resultat, així que l'entrenament et manté en el punt on cal concentració però encara es pot guanyar.",
            },
            shot("Càlcul ràpid", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trucs",
          h2: "Exercicis de càlcul mental: trucs",
          blocks: [
            {
              t: "table",
              head: ["Truc", "Exemple"],
              rows: [
                ["**Arrodoneix i corregeix**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Descompon el número**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Primer estima**", "En triar la resposta, una estimació aproximada sovint descarta de cop la majoria d'opcions"],
                ["**Memoritza punts de referència**", "Els quadrats fins a 15 i els múltiples de 25 i de 12 fan que moltes operacions siguin immediates"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Primer la precisió, després la velocitat. Una resposta ràpida i errònia costa més que una de correcta una mica més lenta.",
            },
          ],
        },
        {
          id: "per-que",
          h2: "Càlcul mental de gran: per què entrenar-lo",
          blocks: [
            {
              t: "p",
              text: "Calcular de cap és una habilitat com qualsevol altra: uns exercicis curts i regulars el fan més ràpid i més fàcil. És útil per dividir el compte al restaurant, comparar preus al súper o comprovar xifres a la feina. Un joc de matemàtiques en línia és, simplement, una manera còmoda de no deixar l'entrenament.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Pren aquest exercici com la construcció d'una habilitat útil, no com un «potenciador del cervell»: els estudis sobre entrenament cerebral troben el progrés més clar en la tasca entrenada. Les fitxes escolars de càlcul són una categoria a part; aquest joc és per a adults.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Que ràpids són els teus reflexos?",
              text: "Prova el test de reflexos gratuït: fes clic quan la zona es posi verda.",
              button: "Al test",
            },
          ],
        },
      ],
      faq: [
        { q: "Quins exercicis de càlcul convenen a un adult?", a: "Exercicis que s'adaptin al teu nivell i hi afegeixin una mica de pressió de temps. «Càlcul ràpid» de l'app Brainura fa totes dues coses, i «Mots encreuats de números» hi afegeix un trencaclosques en què cada número ha d'encaixar en dues operacions." },
        { q: "Quines operacions hi ha?", a: "Primer la suma, després la resta (des del nivell 11), la multiplicació (des del 31) i la divisió (des del 41)." },
        { q: "Com aprendre càlcul mental de pressa?", a: "Entrenament curt cada dia i uns quants trucs: arrodonir i corregir, descompondre números i memoritzar punts de referència com els quadrats fins a 15. Primer la precisió; la velocitat arriba després." },
        { q: "«Càlcul ràpid» és gratuït?", a: "Sí, és un dels jocs gratuïts de l'app Brainura, sense anuncis." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
