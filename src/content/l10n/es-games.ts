// Páginas de juegos en español (30.11.2026, el mismo conjunto que EN/DE). Núcleos — docs/growth/seo/pages/games/<key>.es.md.
// Mecánica de las páginas en inglés (contrastada con el código de la app). Nombres de juegos como en la app
// (lib/models/brain_training/exercise_names/es.dart). Trato de «tú».

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-11-30";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // El nombre del juego suele ser la frase principal: no repetirlo en alt/pie, o se sobrecarga una página corta.
  alt: "Captura del juego en la app Brainura",
  caption: "Así se ve el juego en la app Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять испанский интерфейс (capture_web.py --lang es).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Juego Premium",
  text: "Los juegos Premium están incluidos en la suscripción Premium.",
};

/** Direcciones de los tests en español. */
export const T = {
  memory: "/tests-mentales/test-de-memoria",
  reaction: "/tests-mentales/test-de-reaccion",
  schulte: "/tests-mentales/tabla-de-schulte",
  stroop: "/tests-mentales/test-de-stroop",
  reading: "/tests-mentales/test-de-velocidad-de-lectura",
};

export const ES_GAMES: LocalizedGame[] = [
  // ───────────────────────── Crucigrama matemático ─────────────────────────
  {
    key: "math-cross",
    slug: "crucigrama-matematico",
    name: "Crucigrama matemático",
    blurb: "Coloca los números para que se cumplan todas las operaciones de filas y columnas.",
    page: {
      title: "Crucigrama matemático: reglas y trucos para resolverlo",
      description:
        "Crucigrama matemático: coloca los números del banco para que todas las operaciones salgan bien. Reglas, orden de cálculo, trucos para resolverlo y niveles.",
      h1: "Crucigrama matemático: reglas y trucos",
      cluster: "crucigrama matemático · crucigrama de números · acertijos de cálculo",
      lead:
        "Un crucigrama matemático es un crucigrama hecho de operaciones: cada fila y cada columna es una cuenta, y los números del banco van en las casillas vacías de forma que todas las operaciones salgan bien. Cada número del banco se usa exactamente una vez.",
      howToPlay: [
        { title: "Mira el tablero", text: "Cada fila y cada columna es una operación." },
        { title: "Coloca un número", text: "Toca un número del banco y luego una casilla vacía." },
        { title: "Cada número, una vez", text: "Toca un número ya colocado para quitarlo. Un número incorrecto vuelve al banco." },
        { title: "De izquierda a derecha", text: "Las operaciones se leen de izquierda a derecha y de arriba abajo, sin prioridad de la multiplicación." },
      ],
      sections: [
        {
          id: "ejemplo",
          h2: "Un ejemplo resuelto paso a paso",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Fila: □ + 4 = 9", text: "Solo falta un número y sale enseguida: 9 − 4 = **5**." },
                { title: "Columna: 5 × □ = 15", text: "El cinco ya está en el cruce, así que en la casilla vacía va un **3**." },
                { title: "Revisa el banco", text: "Si en el banco solo hay un tres, esa casilla está resuelta y sigues con los demás números." },
              ],
            },
            { t: "p", text: "En la web no se puede jugar a este acertijo: el juego está en la app Brainura; aquí tienes las reglas y los trucos." },
          ],
        },
        {
          id: "que-entrena",
          h2: "Qué entrena este acertijo de cálculo",
          blocks: [
            {
              t: "p",
              text: "Poco cálculo y mucho encaje: cada número tiene que cumplir a la vez dos operaciones, la de la fila y la de la columna. Así que pasas todo el tiempo de calcular a comprobar, y además recuerdas qué números del banco ya usaste.",
            },
            {
              t: "compare",
              good: { title: "Qué lo hace interesante", items: ["No basta con calcular: hay que elegir el número que encaja", "Los cruces de las operaciones son pistas", "Los errores se ven al momento: el número vuelve al banco"] },
              bad: { title: "Qué no esperar", items: ["Cuentas largas como en el colegio", "Adivinar no sirve: el banco es limitado", "Victorias rápidas en los niveles altos"] },
            },
          ],
        },
        {
          id: "orden",
          h2: "La regla que sorprende",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Sin prioridad de operaciones",
              text: "Cada operación se calcula estrictamente en el orden en que está escrita: **3 + 4 × 2 = 14**, porque 3 + 4 = 7 y luego 7 × 2 = 14.",
            },
            shot("Crucigrama matemático", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "niveles",
          h2: "Cómo suben los niveles",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operaciones"],
              rows: [
                ["1–4", "Suma"],
                ["5–12", "+ resta"],
                ["13–24", "+ multiplicación"],
                ["desde 25", "+ división"],
              ],
            },
            { t: "p", text: "Los tableros crecen **de 7 a 14 operaciones**: más casillas vacías, números más grandes y cadenas de cálculo más largas." },
          ],
        },
        {
          id: "resolver",
          h2: "Cómo resolver un crucigrama de números",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Empieza por una casilla vacía", text: "Una casilla en una operación a la que solo le falta un número se calcula directamente." },
                { title: "Usa el banco", text: "Cada número aparece una vez. Si en una casilla solo encaja un número del banco, ponlo: así queda descartado para las demás." },
                { title: "Los cruces son la clave", text: "Un número en el cruce de dos operaciones tiene que cumplir la fila y la columna." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "¿Qué es un crucigrama matemático?", a: "Una cuadrícula en la que las filas y las columnas forman operaciones en lugar de palabras. Hay que rellenar los números que faltan para que todas las operaciones sean correctas." },
        { q: "¿Cómo se resuelve un crucigrama matemático?", a: "Empieza por las operaciones a las que solo les falta un número y luego contrasta con el banco: cada número se usa una vez. Los cruces de dos operaciones ayudan a descartar candidatos equivocados." },
        { q: "¿Por qué aquí 3 + 4 × 2 da 14?", a: "Cada operación del tablero se calcula estrictamente de izquierda a derecha, sin prioridad de la multiplicación: primero 3 + 4 = 7, luego 7 × 2 = 14." },
        { q: "¿El crucigrama matemático es gratis?", a: "Es un juego Premium y está incluido en la suscripción Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Fusión de números) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "juego-2048",
    name: "Fusión de números",
    blurb: "Desliza fichas, fusiona números iguales y llega tan alto como puedas.",
    page: {
      title: "Juego 2048: reglas, estrategia y trucos para tu récord",
      description:
        "Juego 2048: cómo se juega, cómo se fusionan las fichas y la estrategia de la esquina. «Fusión de números» en Brainura, sin cronómetro y sin anuncios.",
      h1: "Juego 2048: reglas, estrategia y récord",
      cluster: "juego 2048 · jugar 2048 · 2048 online · estrategia 2048",
      lead:
        "En el juego 2048 deslizas todas las fichas a la vez, los números iguales se fusionan en su suma y el objetivo es conseguir la ficha más grande posible antes de que se llene el tablero. La estrategia principal es sencilla: mantén la ficha más grande en una esquina.",
      howToPlay: [
        { title: "Desliza", text: "Con las flechas mueves todas las fichas a la vez en una dirección." },
        { title: "Fusiona", text: "Dos fichas iguales que chocan se convierten en una con el doble de valor: 2 + 2 = 4, 4 + 4 = 8 y así sucesivamente." },
        { title: "Ficha nueva", text: "Después de cada movimiento aparece una ficha pequeña en una casilla vacía." },
        { title: "Más alto", text: "La partida termina cuando ningún movimiento cambia el tablero. Tu resultado es la ficha más grande." },
      ],
      sections: [
        {
          id: "puntos",
          h2: "Puntos y estrellas",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "ficha para ★" },
                { value: "512", label: "ficha para ★★" },
                { value: "1024", label: "ficha para ★★★" },
              ],
            },
            {
              t: "p",
              text: "El juego 2048 de Brainura no tiene niveles: cada partida es el mismo acertijo y la dificultad está en el propio tablero. **No hay cronómetro ni límite de movimientos**, así que «Fusión de números» es el juego tranquilo de Brainura. Premia planificar varias jugadas por adelantado, no reaccionar rápido.",
            },
            shot("Fusión de números", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "estrategia",
          h2: "Estrategia del 2048: cómo ganar",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Elige una esquina", text: "Deja ahí la ficha más grande. Casi todas las buenas partidas se construyen sobre una esquina, con los números grandes a lo largo de un borde." },
                { title: "Mueve en dos o tres direcciones", text: "A veces tendrás que alejarte de la esquina, y entonces una ficha pequeña puede ocupar el sitio de la grande." },
                { title: "Mantén lleno el borde", text: "Si la fila de las fichas grandes siempre está completa, los movimientos laterales no desordenan nada." },
                { title: "Fusiona pronto lo pequeño", text: "Los 2 y los 4 sueltos llenan el tablero enseguida y acaban la partida." },
              ],
            },
            {
              t: "compare",
              good: { title: "Haz", items: ["Construye una fila decreciente a lo largo de un borde", "Piensa una jugada por adelantado antes de cada deslizamiento", "Limpia pronto las fichas pequeñas"] },
              bad: { title: "Evita", items: ["Deslizar en las cuatro direcciones", "Sacar la ficha grande de la esquina", "Acumular fichas pequeñas"] },
            },
          ],
        },
        {
          id: "ejemplo",
          h2: "Cómo se fusionan las fichas en el 2048: una jugada de ejemplo",
          blocks: [
            {
              t: "table",
              head: ["Movimiento", "Fila del tablero", "Qué pasa"],
              rows: [
                ["Inicio", "2 · 2 · 4 · 8", "Cuatro fichas en una fila"],
                ["Deslizar a la izquierda", "4 · 4 · 8 · —", "Los dos 2 se convirtieron en 4 y el resto avanza"],
                ["Otra vez a la izquierda", "8 · 8 · — · —", "Los dos 4 se convirtieron en 8"],
                ["Otra vez a la izquierda", "16 · — · — · —", "Los dos 8 se convirtieron en 16"],
              ],
              note: "En cada movimiento una ficha se fusiona como mucho una vez, por eso la cadena necesita tres movimientos.",
            },
          ],
        },
        {
          id: "historia",
          h2: "De dónde viene el juego 2048",
          blocks: [
            {
              t: "p",
              text: "Los juegos de fichas que se fusionan se hicieron muy populares en 2014, a raíz de un juego web de código abierto cuyo objetivo es la ficha 2048 y que se inspiraba en juegos anteriores para teléfonos. Las reglas se aprenden en segundos; la planificación resulta sorprendentemente profunda.",
            },
          ],
        },
      ],
      faq: [
        { q: "¿«Fusión de números» es lo mismo que 2048?", a: "Las reglas son las mismas: deslizar, fusionar números iguales y no dejar que se llene el tablero. En Brainura hay estrellas por las fichas 256, 512 y 1024, no solo por la 2048." },
        { q: "¿Hay cronómetro?", a: "No. No hay cronómetro ni límite de movimientos: puedes pensar cada jugada." },
        { q: "¿Cómo se gana al 2048 y cuál es la mejor estrategia?", a: "Mantén la ficha más grande en una esquina, construye a lo largo de ese borde una fila decreciente y evita los movimientos que sacan la ficha grande de la esquina." },
        { q: "¿Qué entrena el juego 2048?", a: "La planificación de varias jugadas y la atención al tablero. Como en todo acertijo, lo que se gana suele quedarse en el propio juego: apenas hay datos sobre beneficios en habilidades del día a día." },
        { q: "¿El juego es gratis?", a: "Sí, «Fusión de números» es gratis en Brainura y sin anuncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "como-resolver-un-sudoku",
    name: "Sudoku",
    blurb: "El clásico de 9×9, el sudoku diagonal y el sudoku par-impar, sin anuncios.",
    page: {
      title: "Cómo resolver un sudoku: reglas y técnicas, sin anuncios",
      description:
        "Cómo resolver un sudoku: las reglas, las tres técnicas más útiles y los niveles. Sudoku en Brainura sin anuncios: clásico, diagonal y par-impar, con notas.",
      h1: "Cómo resolver un sudoku: reglas y las tres técnicas clave",
      cluster: "reglas del sudoku · resolver sudoku · sudoku diagonal",
      lead:
        "Las reglas del sudoku son sencillas: rellena cada fila, cada columna y cada cuadrado de 3×3 con las cifras del 1 al 9, sin repetir. Para resolver un sudoku, empieza por las casillas en las que solo cabe una cifra y luego busca cifras que solo tienen un sitio posible en el bloque: con eso resuelves la mayoría.",
      howToPlay: [
        { title: "Rellena la cuadrícula", text: "En cada fila, cada columna y cada cuadrado de 3×3 van las cifras del 1 al 9." },
        { title: "Sin repetir", text: "Una cifra no puede repetirse ni en la fila, ni en la columna, ni en el cuadrado." },
        { title: "Como prefieras", text: "Primero la casilla y luego la cifra, o primero la cifra y luego las casillas. El panel de cifras está justo debajo del tablero." },
        { title: "Notas y deshacer", text: "Anota candidatos y deshaz cualquier jugada. Una cifra incorrecta se quita del tablero." },
      ],
      sections: [
        {
          id: "tecnicas",
          h2: "Cómo resolver un sudoku: tres técnicas que merecen la pena",
          blocks: [
            {
              t: "table",
              head: ["Técnica", "Cómo funciona"],
              rows: [
                ["**Único oculto**", "Mira una cifra cada vez. Si el 7 solo puede ir en una casilla de un cuadrado, va ahí, aunque esa casilla tenga otros candidatos."],
                ["**Único desnudo**", "Si en una casilla solo queda una cifra posible, escríbela."],
                ["**Pareja**", "Dos casillas de una fila donde solo caben las mismas dos cifras: esas cifras se descartan en el resto de la fila."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "En las variantes",
              text: "En el sudoku diagonal, las diagonales son dos «filas» más: compruébalas igual. En el sudoku par-impar, la marca «par» o «impar» reduce a la mitad los candidatos de una casilla antes de empezar.",
            },
          ],
        },
        {
          id: "niveles",
          h2: "Niveles y variantes: de fácil a sudoku diagonal",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Acertijo", "Qué cambia"],
              rows: [
                ["1–10", "Clásico", "46 pistas, sin cronómetro: basta con repasar"],
                ["11–30", "Clásico", "Menos pistas y aparece un límite de tiempo"],
                ["31–50", "**Sudoku diagonal**", "Las dos diagonales principales también contienen las cifras del 1 al 9"],
                ["desde 51", "**Sudoku par-impar**", "Cada casilla vacía está marcada como par o impar"],
                ["Los más altos", "Mezcla", "Modos alternados, algo más de veinte pistas"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "anuncios, ninguno" },
                { value: "1", label: "solución por acertijo, que se encuentra con lógica" },
                { value: "Gratis", label: "uno de los 13 juegos gratuitos" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "para-que",
          h2: "Qué aporta un sudoku al día",
          blocks: [
            {
              t: "p",
              text: "El sudoku no necesita cálculo, solo lógica: cada cifra que colocas es una pequeña deducción. Es una forma tranquila y absorbente de concentrarte unos minutos. Como en todo acertijo, lo que se gana está sobre todo en el propio sudoku; no está demostrado que pase a otras habilidades. Y si buscas una app de sudoku sin anuncios y con notas, Brainura tiene una.",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Cuáles son las reglas del sudoku?", a: "El tablero de 9×9 está dividido en nueve cuadrados de 3×3. En cada fila, cada columna y cada cuadrado, cada cifra del 1 al 9 tiene que aparecer exactamente una vez." },
        { q: "¿Cómo se resuelve un sudoku rápido?", a: "Primero rellena todas las casillas que solo tienen un candidato y después busca los únicos ocultos, cifra por cifra. Las notas te ahorran tener los candidatos en la cabeza, y deshacer te quita el miedo a equivocarte." },
        { q: "¿Hay alguna app de sudoku sin anuncios?", a: "Brainura no tiene ningún anuncio. El sudoku es gratis, igual que otros 12 juegos; Premium desbloquea el resto de los 26 juegos." },
        { q: "¿Qué es un sudoku diagonal?", a: "Una variante en la que, además de las filas, las columnas y los cuadrados, las dos diagonales principales también contienen las cifras del 1 al 9 una vez cada una." },
        { q: "¿Cada sudoku tiene una sola solución?", a: "Sí: cada acertijo tiene exactamente una solución, y se puede encontrar con lógica." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Grupos de palabras ─────────────────────────
  {
    key: "word-groups",
    slug: "grupos-de-palabras",
    name: "Grupos de palabras",
    blurb: "Ordena las palabras del tablero en grupos de significado ocultos.",
    page: {
      title: "Grupos de palabras: juego de asociación de palabras",
      description:
        "Juego de asociación de palabras: reparte las palabras en categorías ocultas. Algunas son trampas que encajan en dos. Reglas y trucos para resolver el tablero.",
      h1: "Grupos de palabras: encuentra los grupos ocultos",
      cluster: "grupos de palabras · juego de asociación de palabras · agrupar palabras",
      lead:
        "En este juego de asociación de palabras, cada palabra del tablero pertenece exactamente a un grupo oculto, y tu tarea es encontrarlos todos. La trampa: algunas palabras parecen encajar en dos grupos a la vez.",
      howToPlay: [
        { title: "Mira el tablero", text: "Cada palabra pertenece a un grupo oculto." },
        { title: "Elige un grupo", text: "Toca las palabras de un grupo. Queda fijado en cuanto eliges la última." },
        { title: "¿Fallaste?", text: "Una selección equivocada parpadea en rojo y se reinicia." },
        { title: "Niveles altos", text: "Más adelante aparecen palabras sobrantes sin grupo, categorías más parecidas y un cronómetro." },
      ],
      sections: [
        {
          id: "dificultad",
          h2: "De dónde sale la dificultad: trampas y categorías parecidas",
          blocks: [
            { t: "p", text: "Aquí la dificultad no crece con más palabras, sino con **trampas**:" },
            {
              t: "ul",
              items: [
                "**Palabras con dos significados**, que encajan de forma creíble en dos categorías del mismo tablero.",
                "**Categorías parecidas**, que casi se solapan en su contenido.",
                "**Palabras sobrantes**, que no pertenecen a ningún grupo.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "El grupo evidente suele ser una trampa",
              text: "Busca primero un grupo sin palabras dudosas y deja para el final el que te tienta.",
            },
            shot("Grupos de palabras", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "ejemplos",
          h2: "Trampas con ejemplos",
          blocks: [
            {
              t: "table",
              head: ["Palabra", "En qué grupos podría encajar"],
              rows: [
                ["**BANCO**", "Asientos, o entidades donde se guarda el dinero"],
                ["**GATO**", "Animales, o herramientas para cambiar una rueda"],
                ["**CARTA**", "Correo, naipes, o lo que te dan en un restaurante"],
                ["**LLAVE**", "Cosas para abrir puertas, o herramientas de fontanería"],
              ],
              note: "Palabras de ejemplo, no un tablero real: muestran cómo un doble sentido se convierte en trampa.",
            },
          ],
        },
        {
          id: "resolver",
          h2: "Cómo resolver un tablero del juego de asociación",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Busca palabras inequívocas", text: "Una palabra con un solo significado delata la categoría con seguridad." },
                { title: "Localiza los dobles sentidos", text: "Las palabras que pueden ser sustantivo y verbo, o que encajan en dos temas, son las trampas." },
                { title: "Cuenta", text: "Si parece haber un grupo pero sobra una palabra, una de ellas va en otro sitio." },
                { title: "El más difícil, al final", text: "Cuando los demás están fijados, suele resolverse solo." },
              ],
            },
          ],
        },
        {
          id: "idiomas",
          h2: "Un juego propio para cada idioma",
          blocks: [
            {
              t: "p",
              text: "Los bancos de palabras no son traducciones. Cada idioma tiene sus propias palabras y categorías, escritas para él, porque las buenas trampas solo funcionan dentro de un idioma: los juegos de palabras y los dobles sentidos rara vez sobreviven a una traducción. El banco en español se construyó a propósito con palabras polisémicas del español.",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Qué es un juego de asociación de palabras?", a: "Un juego en el que las palabras se relacionan por su significado: por categoría, tema o un rasgo común. En este juego repartes las palabras del tablero entre los grupos a los que pertenecen." },
        { q: "¿Por qué una palabra encaja en dos grupos?", a: "Es a propósito. Las palabras que parecen correctas para dos categorías son la principal fuente de dificultad. Solo un reparto pone cada palabra en su grupo correcto." },
        { q: "¿El juego es gratis?", a: "Sí, es gratis en Brainura y sin anuncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Pares de cartas (juego de parejas) ─────────────────────────
  {
    key: "card-match",
    slug: "juego-de-parejas",
    name: "Pares de cartas",
    blurb: "Da la vuelta a las cartas y encuentra todas las parejas iguales.",
    page: {
      title: "Juego de parejas: juego de memoria con cartas para adultos",
      description:
        "Juego de parejas para adultos: memoriza las cartas, voltea dos cada vez y encuentra todas las parejas. Tableros de 4×4 a 8×8 y trucos para recordar más.",
      h1: "Juego de parejas: juego de memoria para adultos",
      cluster: "juego de parejas · juego de memoria · encontrar parejas",
      lead:
        "«Pares de cartas» es el clásico juego de parejas pensado para adultos: durante unos segundos ves las cartas boca arriba y luego volteas dos cada vez para encontrar todas las parejas con los menos fallos posibles.",
      howToPlay: [
        { title: "Memoriza", text: "Al principio de la ronda todas las cartas están un momento boca arriba. Recuerda todas las que puedas." },
        { title: "Voltea dos", text: "Las cartas se dan la vuelta. Toca dos para descubrirlas." },
        { title: "Pareja o pista", text: "Si coinciden, se quedan boca arriba. Si no, vuelven a girarse, pero ya conoces dos posiciones más." },
        { title: "Despeja el tablero", text: "Encuentra todas las parejas con el menor número de errores: cuantos menos fallos, mejor resultado." },
      ],
      sections: [
        {
          id: "niveles",
          h2: "Cómo suben los niveles del juego de parejas",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "parejas: del tablero de 4×4 al de 8×8" },
                { value: "3 s → 1 s", label: "para memorizar antes de que se giren" },
                { value: "Gratis", label: "en la app, sin anuncios" },
              ],
            },
            {
              t: "table",
              head: ["Tablero", "Parejas", "Qué hace falta"],
              rows: [
                ["**4×4**, nivel 1", "8", "Las cartas se recuerdan con facilidad."],
                ["Tableros medianos", "aumentan poco a poco", "Recordar unas pocas cartas con seguridad en vez de todas a medias."],
                ["**8×8**, niveles más altos", "32", "Método: mirar por filas y retener cada carta vista."],
              ],
            },
            {
              t: "p",
              text: "El nivel sigue tu resultado: si juegas bien, sube; en un mal día, baja un poco. En los tableros grandes, no voltees una carta al azar si ya conoces una pareja segura.",
            },
            shot("Pares de cartas", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "consejos",
          h2: "Cómo recordar más cartas",
          blocks: [
            {
              t: "ul",
              items: [
                "**Unas pocas seguras en vez de todas.** En la vista previa, fíjate en una fila o en una esquina. Quien intenta abarcar todo el tablero no suele retener nada fiable.",
                "**Ponle nombre a lo que ves.** «Gato, arriba a la izquierda» dicho por dentro se queda mejor que la imagen sola.",
                "**Primero los bordes.** Las esquinas y los bordes se recuerdan con más facilidad que las casillas del centro de un tablero grande.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "El truco de la «pareja regalada»",
              text: "¿No conoces ninguna pareja? Voltea primero una carta que **aún no hayas visto**. Si coincide con una que recuerdas, la pareja te sale gratis.",
            },
          ],
        },
        {
          id: "que-entrena",
          h2: "Qué entrena este juego de memoria",
          blocks: [
            {
              t: "p",
              text: "Encontrar parejas se apoya en la **memoria de trabajo visual**, el almacén a corto plazo de cómo era algo y dónde estaba. Cada fallo añade una carta y un lugar que tienes que retener hasta encontrar su pareja.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Buscar parejas mejora la memoria en el día a día.",
                  fact: "Practicar mejora de forma fiable el resultado en el propio juego; apenas hay pruebas de que pase a la memoria cotidiana.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "¿Cuál es tu amplitud de memoria?",
              text: "Haz el test de memoria online y gratis: cifras en orden y al revés o una secuencia en la cuadrícula.",
              button: "Hacer el test",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Es también para adultos?", a: "Sí: es una forma sencilla y agradable de poner a prueba la memoria visual a corto plazo, y los tableros grandes son difíciles incluso para quien juega mucho. Espera progresos en el propio juego; la investigación no confirma las promesas de mejorar la memoria cotidiana." },
        { q: "¿Cuántas cartas tiene el juego?", a: "En Brainura el juego empieza con 16 cartas (8 parejas) y llega hasta 64 cartas (32 parejas) en los niveles más altos." },
        { q: "¿El juego es gratis?", a: "Sí. «Pares de cartas» es uno de los 13 juegos gratuitos de Brainura, sin anuncios." },
        { q: "¿Cuál es la mejor estrategia en el juego de parejas?", a: "En la vista previa, fíjate bien en unas pocas posiciones, voltea cartas desconocidas antes de adivinar y llévate enseguida cualquier pareja conocida. En los tableros grandes, el método gana al azar." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Anagramas ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramas",
    name: "Anagramas",
    blurb: "Forma una palabra con letras desordenadas antes de que se acabe el tiempo.",
    page: {
      title: "Anagramas: el juego de formar palabras con letras",
      description:
        "Anagramas para adultos: forma palabras con letras desordenadas mientras corre el tiempo. Cómo suben los niveles y trucos para resolver anagramas más rápido.",
      h1: "Anagramas: forma una palabra con letras desordenadas",
      cluster: "anagramas · juego de anagramas · formar palabras con letras",
      lead:
        "En este juego recibes un grupo de letras desordenadas y buscas la palabra que esconden antes de que se acabe el tiempo. Una partida es corta, pero cuesta parar.",
      howToPlay: [
        { title: "Mira", text: "Observa las letras desordenadas y encuentra la palabra que forman." },
        { title: "Escribe", text: "Teclea la respuesta y envíala." },
        { title: "Pista", text: "En los primeros 50 niveles puedes pedir una pista." },
        { title: "Sé rápido", text: "Cada palabra tiene su propio cronómetro. Resuelve todas las que puedas." },
      ],
      sections: [
        {
          id: "niveles",
          h2: "Cómo se complican los niveles",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Palabras", "Qué cambia"],
              rows: [
                ["1–10", "Fáciles, cotidianas", "Alrededor de un minuto por palabra"],
                ["11–30", "Medias", "Menos tiempo"],
                ["31–40", "Difíciles", "Todavía menos tiempo"],
                ["41–50", "Difíciles", "**Letras sobrantes** que no forman parte de la palabra"],
                ["51+", "Difíciles", "Letras sobrantes, **sin pistas**, y arriba menos de 20 segundos"],
              ],
            },
            {
              t: "p",
              text: "Desde el nivel 41 no se pueden usar todas las letras visibles, y desde el 51 ya no hay ayuda. Juntas, las dos cosas convierten un juego de palabras tranquilo en una verdadera prueba de vocabulario contra el reloj.",
            },
            shot("Anagramas", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "resolver",
          h2: "Cómo encontrar la palabra más rápido",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Separa las terminaciones", text: "Busca -ción, -mente, -ado, -ero, -ito, -dad. Si las apartas, queda un resto corto y sencillo." },
                { title: "Encuentra grupos de letras", text: "Combinaciones como ch, ll, rr, qu, br, tr suelen ir juntas. Pruébalas al principio o al final de la palabra." },
                { title: "Alterna", text: "Separa mentalmente vocales y consonantes y prueba el patrón «consonante + vocal»: el español se apoya mucho en él." },
                { title: "Dilo en voz alta", text: "Las letras pronunciadas en otro orden delatan la palabra antes que mirarlas fijamente." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Un ejemplo resuelto",
              text: "**ÓNICCAN** → aparta la terminación C, I, Ó, N → quedan C, A, N → **CAN** + CIÓN = **CANCIÓN**.",
            },
          ],
        },
        {
          id: "por-que",
          h2: "Por qué los juegos de palabras divierten a la mente",
          blocks: [
            {
              t: "p",
              text: "Formar palabras con letras te obliga a buscar en la memoria por un camino poco habitual: no del significado a la palabra, sino de un puñado de letras a la palabra que encaja en ellas. Esa búsqueda es justo lo que hace tan satisfactorio el momento de encontrarla.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Jugar a menudo agiliza la búsqueda de combinaciones de letras y de palabras. Es una costumbre agradable, no una terapia: según los estudios sobre juegos mentales, las mejoras suelen quedarse en la tarea entrenada.",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Qué es un anagrama?", a: "Una palabra o frase que se obtiene reordenando las letras de otra, usando cada letra exactamente una vez. «Amor» y «Roma», «saco» y «cosa» son anagramas entre sí." },
        { q: "¿Hay límite de tiempo?", a: "Sí. Cada palabra tiene su propio cronómetro: alrededor de un minuto en los niveles fáciles y menos de 20 segundos en los más altos." },
        { q: "¿Es un generador de anagramas?", a: "No, es un juego: la palabra la formas tú. Los generadores que buscan palabras a partir de letras son otra herramienta." },
        { q: "¿El juego es gratis?", a: "Sí, es uno de los juegos gratuitos de Brainura, sin anuncios." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Matemática rápida (cálculo mental) ─────────────────────────
  {
    key: "quick-math",
    slug: "calculo-mental",
    name: "Matemática rápida",
    blurb: "Cálculo mental contra el reloj: de sumas sencillas a operaciones de varios pasos.",
    page: {
      title: "Ejercicios de cálculo mental para adultos",
      description:
        "Ejercicios de cálculo mental para adultos: operaciones contra el reloj, de sumas sencillas a divisiones. Cómo suben los niveles y trucos para calcular rápido.",
      h1: "Cálculo mental: practica con «Matemática rápida»",
      cluster: "cálculo mental · ejercicios de cálculo mental · calcular rápido de cabeza",
      lead:
        "«Matemática rápida»: una operación, varias respuestas para elegir y un cronómetro. Elige la respuesta correcta lo más rápido que puedas: la velocidad da puntos extra.",
      howToPlay: [
        { title: "Lee", text: "La operación aparece en la parte de arriba de la pantalla." },
        { title: "Elige la respuesta", text: "Toca la correcta entre las opciones." },
        { title: "No te entretengas", text: "La velocidad da puntos extra por cada respuesta correcta." },
        { title: "Balance", text: "Al final de la ronda ves la precisión y los puntos." },
      ],
      sections: [
        {
          id: "niveles",
          h2: "Los niveles del entrenador de cálculo mental",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operaciones", "Opciones de respuesta"],
              rows: [
                ["1–10", "Suma, números pequeños", "3–4"],
                ["11–30", "+ resta", "más a medida que sube el nivel"],
                ["31–40", "+ multiplicación", "más a medida que sube el nivel"],
                ["41+", "+ división; arriba, números hasta 200", "hasta 6"],
              ],
            },
            {
              t: "p",
              text: "Con seis respuestas ya no basta con estimar. El nivel sigue tus resultados, así que el entrenador te mantiene donde tienes que concentrarte pero todavía puedes ganar.",
            },
            shot("Matemática rápida", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trucos",
          h2: "Calcular rápido de cabeza: trucos",
          blocks: [
            {
              t: "table",
              head: ["Truco", "Ejemplo"],
              rows: [
                ["**Redondear y corregir**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Descomponer el número**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Estimar primero**", "Con respuestas para elegir, una estimación aproximada suele descartar enseguida la mayoría"],
                ["**Aprender valores de referencia**", "Los cuadrados hasta el 15 y los múltiplos de 25 y de 12 resuelven al momento muchas operaciones"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Primero la precisión y después la velocidad. Una respuesta rápida pero equivocada cuesta más que una correcta un poco más lenta.",
            },
          ],
        },
        {
          id: "para-que",
          h2: "Para qué necesita un adulto calcular de cabeza",
          blocks: [
            {
              t: "p",
              text: "Calcular de cabeza es una habilidad como cualquier otra: practicar poco y a menudo lo hace más rápido y más fácil. Lo usas al dividir la cuenta en un restaurante, al comparar precios o al comprobar una cifra en el trabajo.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Toma el entrenador como práctica de una habilidad útil, no como una «puesta a punto del cerebro»: los estudios sobre entrenamiento cerebral encuentran las mejoras más claras justo en la tarea entrenada.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "¿Y qué tan rápido reaccionas?",
              text: "Haz el test de reacción gratis: haz clic en cuanto el recuadro se ponga verde.",
              button: "Hacer el test",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Qué ejercicios de cálculo mental sirven para adultos?", a: "Los que se adaptan a tu nivel y meten algo de presión de tiempo. «Matemática rápida» de Brainura hace las dos cosas, y el «Crucigrama matemático» añade un acertijo en el que cada número tiene que encajar en dos operaciones." },
        { q: "¿Qué operaciones hay?", a: "Primero suma, luego resta (desde el nivel 11), multiplicación (desde el nivel 31) y división (desde el nivel 41)." },
        { q: "¿Cómo se aprende a calcular rápido de cabeza?", a: "Con práctica breve cada día y algunos trucos: redondear y corregir, descomponer números y valores de referencia como los cuadrados hasta el 15. Cuida primero la precisión; la velocidad viene después." },
        { q: "¿«Matemática rápida» es gratis?", a: "Sí, es uno de los juegos gratuitos de Brainura, sin anuncios." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
