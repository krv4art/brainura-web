// Páginas de juegos en español, parte 2 (30.11.2026). Núcleos — docs/growth/seo/pages/games/<key>.es.md.

import type { LocalizedGame } from "./index";
import { PREMIUM, T, shot } from "./es-games";

const U = "2026-11-30";

export const ES_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Bloques (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Bloques",
    blurb: "El acertijo japonés Shikaku: divide el tablero en rectángulos según los números.",
    page: {
      title: "Shikaku: reglas del acertijo japonés y cómo resolverlo",
      description:
        "Shikaku es un acertijo lógico japonés: divide el tablero en rectángulos cuya área sea el número que contienen. Reglas, trucos para resolverlo y niveles.",
      h1: "Shikaku: el acertijo de los rectángulos",
      cluster: "shikaku · acertijos japoneses · acertijo lógico de rectángulos",
      lead:
        "Shikaku es un acertijo lógico japonés: divide el tablero en rectángulos de forma que cada uno contenga exactamente un número y que ese número sea igual al área del rectángulo. Solo se cuentan casillas; lo demás es lógica. En Brainura el juego se llama «Bloques».",
      howToPlay: [
        { title: "Dibuja", text: "Arrastra el dedo por el tablero para dibujar un rectángulo." },
        { title: "Un número en cada uno", text: "Cada rectángulo contiene exactamente un número." },
        { title: "Área = número", text: "El número de casillas es igual a ese número." },
        { title: "Llénalo todo", text: "Cubre todo el tablero sin huecos ni solapamientos. Toca un rectángulo para borrarlo." },
      ],
      sections: [
        {
          id: "formas",
          h2: "Qué rectángulos admite cada número",
          blocks: [
            {
              t: "table",
              head: ["Número", "Rectángulos posibles", "Cómo ayuda"],
              rows: [
                ["1", "1×1", "Siempre una casilla: dibújalo enseguida"],
                ["4", "1×4, 2×2, 4×1", "Tres formas; a menudo solo cabe una"],
                ["5, 7 (primos)", "1×5, 5×1 · 1×7, 7×1", "Solo tiras rectas: como mucho dos direcciones"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Cuatro formas: espera a que se decidan los vecinos"],
              ],
            },
            shot("Bloques", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "resolver",
          h2: "Cómo resolver un shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Empieza por lo evidente", text: "Los unos y los números encajonados en una esquina o entre otros números suelen tener una sola forma posible." },
                { title: "Fíjate en las casillas vacías", text: "Si a una casilla solo llega el rectángulo de un número, esa casilla es suya. Esto suele desbloquear un acertijo difícil." },
                { title: "Aprovecha los primos", text: "El 5 o el 7 solo pueden ser una tira recta, así que como mucho compruebas dos direcciones." },
                { title: "Revisa tras cada jugada", text: "Cada rectángulo quita opciones a sus vecinos. Comprueba qué números de alrededor ya tienen una única solución." },
              ],
            },
          ],
        },
        {
          id: "niveles",
          h2: "Niveles y origen del acertijo japonés",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "los primeros tableros, con muchas pistas" },
                { value: "10×10", label: "los tableros más altos, con menos pistas" },
                { value: "1", label: "solución por acertijo, sin adivinar" },
              ],
            },
            {
              t: "p",
              text: "Los tableros crecen pasando por 6×6, 7×7 y 8×8 hasta 9×9 y 10×10. El acertijo viene de Japón, donde lo dieron a conocer las revistas de pasatiempos; en todo el mundo se llama **Shikaku** («dividir en cuadrados») y en Brainura, «Bloques».",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "¿Cuáles son las reglas del shikaku?", a: "Divide el tablero en rectángulos de modo que cada uno contenga exactamente un número y su área sea igual a ese número. Cada casilla pertenece a un solo rectángulo." },
        { q: "¿Hay que adivinar?", a: "No. Cada acertijo de Brainura tiene exactamente una solución, que se encuentra solo con lógica." },
        { q: "¿Qué acertijos japoneses se parecen al shikaku?", a: "De la misma familia de acertijos numéricos en cuadrícula vienen el sudoku y el kakuro. El sudoku también está en Brainura." },
        { q: "¿«Bloques» es gratis?", a: "Es un juego Premium y está incluido en la suscripción Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Dibujo en espejo ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "dibujo-en-espejo",
    name: "Dibujo en espejo",
    blurb: "Dibuja la segunda mitad de la imagen reflejada respecto al eje.",
    page: {
      title: "Dibujo en espejo: completa la otra mitad simétrica",
      description:
        "Dibujo en espejo, un juego de pensamiento espacial: completa la mitad simétrica de la imagen casilla a casilla respecto al eje. Cómo funciona y consejos.",
      h1: "Dibujo en espejo: completa la mitad simétrica",
      cluster: "dibujo en espejo · dibujo simétrico · completar la mitad simétrica",
      lead:
        "La mitad de una imagen está dibujada sobre una cuadrícula. Dibuja la otra mitad: un reflejo exacto respecto al eje discontinuo.",
      howToPlay: [
        { title: "Empieza en el eje", text: "Toca el punto de inicio en la línea discontinua." },
        { title: "Dibuja", text: "Desliza el dedo. La línea se mantiene recta y cada esquina queda fijada al cambiar de dirección." },
        { title: "Corrige con cuidado", text: "Si vuelves sobre tu propia línea, se borra, pero cada esquina borrada te cuesta precisión." },
        { title: "Meta", text: "Llega al círculo final y mira qué tan exacta quedó tu mitad." },
      ],
      sections: [
        {
          id: "por-que-cuesta",
          h2: "Por qué dibujar en simetría cuesta más de lo que parece",
          blocks: [
            {
              t: "p",
              text: "Un espejo invierte la izquierda y la derecha, pero deja igual arriba y abajo. La mano, en cambio, tiende a copiar la forma tal cual, así que cada giro es una pequeña decisión: ¿hacia el eje o alejándose de él? Cuanto más se aleja la línea del eje, más fácil es perder la distancia: una casilla de error en la primera esquina se arrastra hasta la meta.",
            },
            {
              t: "table",
              head: ["Nivel", "Qué se ve mientras dibujas"],
              rows: [
                ["1–10", "El camino correcto como una pista tenue"],
                ["11+", "Nada: dibujas a ciegas y la solución aparece al final"],
                ["Más alto", "Más esquinas y varias piezas separadas en la imagen"],
              ],
            },
            shot("Dibujo en espejo", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "consejos",
          h2: "Cómo dibujar la otra mitad con precisión",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Recórrela antes con la vista", text: "Un vistazo rápido por el modelo antes de empezar te ahorra borrar después." },
                { title: "Cuenta casillas en vez de calcular a ojo", text: "Cada esquina reflejada está a la misma distancia del eje que la original." },
                { title: "Esquina a esquina", text: "Busca la siguiente esquina del modelo, refleja su posición y solo entonces traza la línea." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "No es la «prueba del espejo» de laboratorio",
              text: "En la tarea clásica de laboratorio se repasa una figura viendo la propia mano solo en un espejo. Aquí ves tu mano con normalidad y eres tú quien dibuja la mitad reflejada.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "¿Qué entrena este juego?", a: "El pensamiento espacial: mantener una forma en la mente y darle la vuelta. Es un ejercicio agradable de esta habilidad concreta; la investigación no confirma las promesas de un beneficio amplio para el cerebro." },
        { q: "¿Es lo mismo que la prueba del espejo?", a: "No. En la prueba clásica se repasa una figura viendo la mano en un espejo. Aquí la mano se ve con normalidad y la mitad reflejada de la imagen la dibujas tú." },
        { q: "¿El juego es gratis?", a: "Es un juego Premium y está incluido en la suscripción Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Adivina la emoción ─────────────────────────
  {
    key: "read-the-face",
    slug: "reconocer-emociones",
    name: "Adivina la emoción",
    blurb: "Nombra la emoción de la cara: de una gran sonrisa a un destello de desprecio.",
    page: {
      title: "Reconocer emociones: juego para leer expresiones faciales",
      description:
        "El juego «Adivina la emoción»: nombra la emoción de la cara, de una gran sonrisa al desprecio, y aprende a distinguir las que se parecen.",
      h1: "Reconocer emociones: leer las expresiones de la cara",
      cluster: "reconocer emociones · expresiones faciales · microexpresiones",
      lead:
        "El juego es sencillo: aparece una cara y nombras la emoción que muestra. En los niveles altos, las expresiones son más sutiles, aparecen solo durante fracciones de segundo o solo se ven los ojos.",
      howToPlay: [
        { title: "Mira", text: "Aparece una cara. Toca la emoción que expresa." },
        { title: "Responde rápido", text: "Cuanto más rápida la respuesta, más puntos por cara." },
        { title: "Aprende de los errores", text: "¿Fallaste? La cara se muestra con toda su intensidad y se ilumina el nombre correcto." },
        { title: "Avanza", text: "Las emociones se vuelven más sutiles y las respuestas más parecidas. Más adelante la cara solo aparece un instante, y a veces solo se ven los ojos." },
      ],
      sections: [
        {
          id: "distinguir",
          h2: "Reconocer emociones parecidas: en qué fijarse",
          blocks: [
            {
              t: "table",
              caption: "Reconocer emociones: en qué fijarse",
              head: ["Emoción", "Rasgos"],
              rows: [
                ["**Alegría** (auténtica)", "Las mejillas suben y se forman arruguitas junto a los ojos. Una sonrisa de cortesía suele quedarse solo en los labios."],
                ["**Sorpresa**", "Las cejas suben en arco, los ojos se abren mucho y la mandíbula cae."],
                ["**Miedo**", "Los ojos también se abren mucho, pero las cejas se juntan y los labios se estiran hacia los lados."],
                ["**Enfado**", "Cejas bajas y juntas, labios apretados."],
                ["**Asco**", "La nariz se arruga y el labio superior sube."],
                ["**Desprecio**", "Es asimétrico: una comisura de la boca se tensa y se eleva."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "¿Miedo o sorpresa?",
              text: "Las dos abren los ojos. Fíjate en las cejas: subidas en arco, sorpresa; juntas, miedo.",
            },
            shot("Adivina la emoción", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "caras",
          h2: "Cómo se dibujan las caras",
          blocks: [
            {
              t: "p",
              text: "Las caras las dibuja la propia app a partir de los movimientos musculares que componen cada expresión, según el **Sistema de Codificación de Acciones Faciales (FACS)** con el que trabajan los investigadores. Así el juego puede fijar con exactitud la intensidad de una expresión y mostrar la misma emoción en caras de distintas edades y aspectos.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emociones: las seis clásicas y el desprecio" },
                { value: "1", label: "de ellas se ve solo en un lado de la cara" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Sobre las microexpresiones",
              text: "El breve destello de la cara en los niveles altos se parece a lo que se llama microexpresiones. Pero es un ejercicio de atención a las caras, no un «detector de mentiras»: por la expresión facial no se puede saber con fiabilidad si alguien miente.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "¿Se puede aprender a reconocer mejor las emociones?", a: "Con práctica, la gente reconoce las expresiones faciales más rápido y con más precisión en este tipo de tareas. En una conversación real se suman el contexto, la voz y la postura, así que toma el juego como un entrenamiento de la atención, no como un test de empatía." },
        { q: "¿Qué emociones hay en el juego?", a: "Alegría, tristeza, enfado, miedo, sorpresa, asco y desprecio, con distintas intensidades." },
        { q: "¿Es un test de inteligencia emocional?", a: "No. Los tests de inteligencia emocional son cuestionarios sobre conducta y relaciones. «Adivina la emoción» es un juego para reconocer expresiones faciales." },
        { q: "¿El juego es gratis?", a: "Es un juego Premium y está incluido en la suscripción Premium. «Lee el rostro», un juego más rápido sobre expresiones agradables y desagradables, también es Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Trazado de líneas ─────────────────────────
  {
    key: "line-tracing",
    slug: "trazado-de-lineas",
    name: "Trazado de líneas",
    blurb: "Sigue una línea en la maraña solo con la vista y descubre dónde termina.",
    page: {
      title: "Trazado de líneas: juego de seguir líneas con la vista",
      description:
        "El juego «Trazado de líneas»: sigue una línea solo con la vista a través de una maraña y encuentra su final. Basado en un test clásico de seguimiento visual.",
      h1: "Trazado de líneas: sigue las líneas con la vista",
      cluster: "trazado de líneas · seguir líneas con la vista · laberinto de líneas",
      lead:
        "A la izquierda, cifras; a la derecha, letras; en medio, una maraña de líneas que se cruzan. Hay que seguir líneas con la vista: elige una y toca la letra en la que termina.",
      howToPlay: [
        { title: "Encuentra el inicio", text: "Debajo de la maraña aparece una cifra. Busca su línea a la izquierda." },
        { title: "Guíate con la vista", text: "Sigue la línea por todos los cruces, sin el dedo." },
        { title: "Toca el final", text: "Toca la letra en la que termina la línea." },
        { title: "Avanza", text: "En los niveles altos hay más líneas, más cruces y más bucles." },
      ],
      sections: [
        {
          id: "origen",
          h2: "De dónde viene la idea",
          blocks: [
            {
              t: "p",
              text: "El juego se basa en el **Groffman Visual Tracing Test**, una tarea de la investigación sobre la visión y la atención en la que se sigue una línea con la mirada a través de una maraña sin ayudarse del dedo. Los ojos tienen que mantenerse en un camino mientras decenas de otros intentan desviarlos.",
            },
            shot("Trazado de líneas", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "consejos",
          h2: "Cómo seguir una línea sin desviarte",
          blocks: [
            {
              t: "ul",
              items: [
                "**Ve más despacio en los cruces.** La mayoría de los errores ocurren donde dos líneas se juntan en ángulo agudo. Comprueba hacia dónde va tu línea antes de seguir.",
                "**No te ayudes con las manos.** Con el dedo es más fácil, y precisamente por eso este juego va de los ojos.",
                "**¿Perdiste la línea? Empieza de nuevo.** Vuelve al inicio en lugar de adivinar en mitad de la maraña.",
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Por qué engañan los cruces",
              text: "La vista tiende a seguir el camino más suave: en un cruce, la mirada continúa en la dirección que llevaba, aunque la línea real gire. Los psicólogos de la Gestalt lo llamaron principio de la buena continuidad. Por eso los cruces en ángulo agudo y las curvas que se tocan son las trampas más eficaces del juego: ahí conviene frenar y comprobar.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Otro ejercicio solo para la vista",
              text: "La tabla de Schulte: encuentra los números del 1 al 25 en orden con la visión periférica.",
              button: "Probar online",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Qué entrena este juego?", a: "Seguir una línea entre distractores exige seguimiento visual y atención selectiva. Como en todo juego mental, mejoras sobre todo en el propio juego." },
        { q: "¿Por qué no se puede seguir la línea con el dedo?", a: "Con el dedo es mucho más fácil: marca el sitio mientras los ojos se distraen. La gracia del ejercicio es que solo la mirada mantenga el camino." },
        { q: "¿El juego es gratis?", a: "Sí, es uno de los juegos gratuitos de Brainura, sin anuncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matemoji ─────────────────────────
  {
    key: "mathmoji",
    slug: "acertijos-matematicos-con-imagenes",
    name: "Matemoji",
    blurb: "Ecuaciones con dibujos: descubre cuánto vale cada imagen y resuelve la última fila.",
    page: {
      title: "Acertijos matemáticos con imágenes: ecuaciones con emojis",
      description:
        "Acertijos matemáticos con imágenes y emojis: descubre el número que esconde cada símbolo y resuelve la última ecuación. Un ejemplo y las trampas típicas.",
      h1: "Acertijos matemáticos con imágenes: el juego «Matemoji»",
      cluster: "acertijos matemáticos con imágenes · acertijos con emojis · ecuaciones con dibujos",
      lead:
        "Varias ecuaciones con símbolos en lugar de números. Descubre cuánto vale cada imagen y resuelve la última fila. En Brainura el juego se llama «Matemoji».",
      howToPlay: [
        { title: "Mira", text: "Cada símbolo representa un número concreto." },
        { title: "Resuelve paso a paso", text: "Empieza por la ecuación que tiene una sola incógnita y después sustituye." },
        { title: "Responde", text: "Resuelve la última fila y elige la respuesta correcta." },
      ],
      sections: [
        {
          id: "ejemplo",
          h2: "Acertijos matemáticos con imágenes paso a paso",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Solo hay un tipo de símbolo, así que una manzana vale **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dos plátanos = 18, así que un plátano vale **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Matemoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "trampas",
          h2: "Cómo no caer en las trampas",
          blocks: [
            {
              t: "p",
              text: "Las respuestas falsas no son aleatorias: salen de errores típicos. Así que, si una respuesta te parece demasiado fácil, revísala:",
            },
            {
              t: "ul",
              items: [
                "**signo cambiado**: leer + como −;",
                "**factor olvidado**: contar un símbolo una vez en lugar de dos;",
                "respuesta **con uno de más o de menos**;",
                "**valores intercambiados** de dos símbolos.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "En algunas tareas la pregunta está al revés: se pide el valor de un símbolo o el signo que falta en la ecuación. Lee primero qué se pregunta y después calcula.",
            },
          ],
        },
        {
          id: "por-que-gustan",
          h2: "Por qué estos acertijos circulan por internet",
          blocks: [
            {
              t: "p",
              text: "Las ecuaciones con dibujos parecen una broma, pero son álgebra de verdad: cada símbolo es una variable y la solución es la misma sustitución que en el colegio. Dibujos sencillos y una última fila con truco: por eso se comparten y se discute la respuesta.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "¿Hay que ser bueno en matemáticas?", a: "No. Las cuentas son sencillas; la dificultad está en leer con atención y en la lógica paso a paso." },
        { q: "¿Son acertijos para niños?", a: "Los primeros niveles los resuelve cualquiera, pero después las tareas con truco están pensadas para adultos: trampas en las respuestas y preguntas al revés." },
        { q: "¿«Matemoji» es gratis?", a: "Es un juego Premium y está incluido en la suscripción Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Serpiente matemática ─────────────────────────
  {
    key: "math-snake",
    slug: "serpiente-matematica",
    name: "Serpiente matemática",
    blurb: "Lleva la serpiente hasta la respuesta correcta de la operación: un número equivocado termina la partida.",
    page: {
      title: "Serpiente matemática: cómete la respuesta correcta",
      description:
        "La serpiente matemática es el juego de la serpiente con operaciones: llévala a la respuesta correcta; un número equivocado acaba la partida. Reglas y trucos.",
      h1: "Serpiente matemática: el juego de la serpiente con cuentas",
      cluster: "serpiente matemática · juego de la serpiente con operaciones",
      lead:
        "El clásico juego de la serpiente con un giro: encima del tablero hay una operación y la serpiente tiene que comerse la respuesta correcta. Si muerdes el número equivocado, se acaba la partida.",
      howToPlay: [
        { title: "Resuelve", text: "Calcula la operación del bocadillo." },
        { title: "Dirige", text: "Con las flechas de dirección llevas la serpiente hacia la respuesta correcta." },
        { title: "Sin errores", text: "Un número equivocado termina la partida al instante." },
        { title: "Crece", text: "Cada respuesta correcta trae una operación nueva y una serpiente más larga. Las paredes te dejan salir por el otro lado, pero morderte a ti mismo está prohibido." },
      ],
      sections: [
        {
          id: "dos-tareas",
          h2: "Dos tareas a la vez",
          blocks: [
            {
              t: "p",
              text: "El juego te obliga a calcular y a planear un camino al mismo tiempo. No se puede parar a pensar: la serpiente se mueve sin cesar, así que la respuesta tiene que llegar mientras ya estás dirigiendo. Más adelante las operaciones se complican y la serpiente se vuelve más rápida y más larga.",
            },
            {
              t: "p",
              text: "Por eso aquí los errores llegan más por el camino que por el cálculo: mientras buscas la respuesta tienes que saber dónde están la cabeza y la cola y qué camino hacia el número correcto sigue libre. El cálculo mental y la planificación del camino compiten por la misma atención.",
            },
            {
              t: "compare",
              good: { title: "Tiene arreglo", items: ["Un giro equivocado", "Un rodeo largo", "Atravesar la pared"] },
              bad: { title: "Fin de la partida", items: ["Comerse un número equivocado", "Morderse la cola"] },
            },
            shot("Serpiente matemática", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "consejos",
          h2: "Consejos",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Primero resuelve, luego dirige", text: "Un giro equivocado se puede corregir; un número equivocado, no." },
                { title: "Usa las paredes", text: "Salir por un lado y entrar por el otro suele ser el camino más corto." },
                { title: "Vigila la cola", text: "Cuando la serpiente crezca, traza los bucles de forma que quede espacio para el siguiente giro." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Juego Premium",
              text: "Los juegos Premium están incluidos en la suscripción Premium. Un buen comienzo es «Matemática rápida», el entrenador gratuito de cálculo mental.",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Qué matemáticas hay en la serpiente?", a: "Cálculo mental rápido que se complica a lo largo de la partida." },
        { q: "¿En qué se diferencia del juego de la serpiente normal?", a: "Los controles son los mismos, pero solo hay una «comida» correcta: la respuesta de la operación. Cualquier otro número termina la partida, así que primero calcula y luego dirige." },
        { q: "¿La serpiente matemática es gratis?", a: "Es un juego Premium y está incluido en la suscripción Premium. La alternativa gratuita es «Matemática rápida»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Lectura en espejo ─────────────────────────
  {
    key: "mirror-reading",
    slug: "lectura-en-espejo",
    name: "Lectura en espejo",
    blurb: "Lee un texto reflejado y responde una pregunta sobre él.",
    page: {
      title: "Lectura en espejo: texto al revés y boca abajo",
      description:
        "Lectura en espejo en Brainura: un texto corto aparece reflejado o boca abajo y después llega una pregunta. Por qué cuesta y cómo leerlo más rápido.",
      h1: "Lectura en espejo: texto al revés y boca abajo",
      cluster: "escritura en espejo · lectura en espejo · leer al revés",
      lead:
        "Un texto corto aparece en escritura especular, como en un espejo. Léelo antes de que se acabe el tiempo y responde una pregunta sobre él. El juego tiene un hermano, «Lectura al revés», en el que el texto está boca abajo.",
      howToPlay: [
        { title: "Lee", text: "Lee con atención el texto reflejado. Tienes el tiempo que permita tu nivel." },
        { title: "Responde", text: "Contesta una pregunta sobre lo que leíste." },
        { title: "Avanza", text: "En los niveles altos algunas palabras se desvanecen, las letras se juntan y el texto se inclina." },
      ],
      sections: [
        {
          id: "por-que-cuesta",
          h2: "Por qué cuesta leer un texto reflejado",
          blocks: [
            { t: "p", text: "Un lector con práctica reconoce una palabra entera de un vistazo. Si reflejas el texto, ese atajo se rompe:" },
            {
              t: "ul",
              items: [
                "letras como la **b** y la **d**, la **p** y la **q** se convierten unas en otras;",
                "desaparecen las formas conocidas de las palabras;",
                "los ojos tienen que avanzar de derecha a izquierda.",
              ],
            },
            {
              t: "p",
              text: "Vas más despacio y lees casi letra a letra; luego, poco a poco, aceleras cuando las formas reflejadas se vuelven familiares. Y como después del texto llegan preguntas, no basta con descifrar: tienes que retener el contenido mientras la atención está en las letras.",
            },
            shot("Lectura en espejo", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "dos-juegos",
          h2: "Dos juegos, dos giros",
          blocks: [
            {
              t: "table",
              head: ["Juego", "Cómo está girado el texto", "Acceso"],
              rows: [
                ["**Lectura al revés**", "Boca abajo", "Gratis"],
                ["**Este juego**", "Reflejado de izquierda a derecha", "Premium"],
              ],
            },
            {
              t: "quote",
              text: "El maestro más famoso de la escritura en espejo es Leonardo da Vinci: llenó sus cuadernos con letra reflejada, de derecha a izquierda.",
            },
          ],
        },
        {
          id: "consejos",
          h2: "Cómo leerlo más rápido",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Empieza por la derecha", text: "Busca el principio de la línea y lee en bloques de dos o tres palabras." },
                { title: "Apóyate en el sentido", text: "Cuando el tema está claro, muchas palabras se adivinan por las primeras letras." },
                { title: "No vuelvas atrás", text: "Sigue leyendo: las preguntas van sobre lo esencial, no sobre cada palabra." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "¿Y qué tan rápido lees un texto normal?",
              text: "Mide gratis tu velocidad de lectura: palabras por minuto y una comprobación de la comprensión.",
              button: "Hacer el test",
            },
          ],
        },
      ],
      faq: [
        { q: "¿Sirve de algo leer textos reflejados?", a: "Es una forma divertida de volver difícil una habilidad automática, y con práctica lees más rápido. No hay pruebas de que mejore la lectura o el pensamiento en general: tómalo como un reto." },
        { q: "¿Qué diferencia hay con escribir en espejo?", a: "Son dos caras de lo mismo: en la escritura en espejo se escribe con letra reflejada, como Leonardo; aquí lees ese tipo de texto." },
        { q: "¿Los juegos de lectura son gratis?", a: "«Lectura al revés» es gratis; «Lectura en espejo» es Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Test de Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-de-bourdon",
    name: "Test de Bourdon",
    blurb: "La prueba de tachado de Bourdon convertida en juego: encuentra y cuenta todos los objetivos de la cuadrícula.",
    page: {
      title: "Test de Bourdon online: la prueba de tachado como juego",
      description:
        "El test de Bourdon como juego: encuentra y cuenta letras, cifras, puntos de dado o constelaciones en la cuadrícula. Cómo funciona y cómo evitar errores.",
      h1: "Test de Bourdon: el clásico convertido en juego",
      cluster: "test de Bourdon · prueba de tachado · test de atención",
      lead:
        "En Brainura, la prueba es una cuadrícula llena de símbolos y un objetivo. Recorre la cuadrícula con atención, cuenta cada vez que aparece el objetivo y elige el número correcto antes de que se acabe el tiempo.",
      howToPlay: [
        { title: "Mira el objetivo", text: "Encima de la cuadrícula hay una letra, una cifra, una cara de dado o una constelación." },
        { title: "Recorre y cuenta", text: "Cuenta cada vez que aparece el objetivo en la cuadrícula." },
        { title: "Elige el número", text: "Escoge la cantidad correcta entre las respuestas." },
        { title: "Llega a tiempo", text: "Responde antes de que se acabe el tiempo. En los niveles altos las cuadrículas son más densas y los símbolos más parecidos." },
      ],
      sections: [
        {
          id: "modos",
          h2: "Cuatro modos",
          blocks: [
            {
              t: "table",
              head: ["Modo", "Qué cuentas", "Dónde está la dificultad"],
              rows: [
                ["**Letras**", "La letra objetivo", "Letras parecidas, como la b y la d"],
                ["**Números**", "La cifra objetivo", "Cifras parecidas, como el 6 y el 9"],
                ["**Puntos de dado**", "Una cara del dado", "Distinguir de un vistazo cinco puntos de seis"],
                ["**Constelaciones**", "Un patrón de estrellas", "Patrones en lugar de símbolos"],
              ],
            },
            shot("Test de Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "que-es",
          h2: "¿Qué es esta prueba?",
          blocks: [
            {
              t: "p",
              text: "La tarea se remonta al psicólogo francés **Benjamin Bourdon**, que a finales del siglo XIX describió una prueba en la que había que tachar letras. Sus variantes, las **pruebas de tachado**, se siguen usando en psicología para observar la constancia y la selectividad de la atención: con qué regularidad recorre alguien el material sin pasar por alto objetivos ni marcar los que no son.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Un juego, no un diagnóstico",
              text: "En colegios y consultas de psicología es un instrumento de evaluación con una metodología estricta. Aquí es un juego para adultos con el que practicar: el resultado no sirve como test de atención.",
            },
          ],
        },
        {
          id: "consejos",
          h2: "Cómo completar la prueba de tachado sin errores",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Recorre con un método", text: "Fila a fila, como al leer. Saltar por la cuadrícula es la principal fuente de olvidos y de conteos dobles." },
                { title: "Cuenta por dentro sobre la marcha", text: "Lleva la cuenta mientras avanzas, en lugar de intentar ver el total de un vistazo." },
                { title: "Revisa los parecidos", text: "Una segunda mirada rápida sale más barata que una respuesta equivocada." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Otra tarea clásica de atención",
              text: "El test de Stroop: di el color, no la palabra, y mide tu efecto de interferencia.",
              button: "Probar online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "¿Qué mide la prueba de tachado?", a: "La constancia y la selectividad de la atención: la capacidad de buscar un objetivo entre símbolos que distraen durante un buen rato y con precisión. La versión de juego sirve para practicar, no para evaluar." },
        { q: "¿El test de Bourdon y la prueba de tachado son lo mismo?", a: "El test de Bourdon es la variante más conocida de prueba de tachado. Hay otras, por ejemplo con anillos de Landolt o el test d2, muy usado también en España." },
        { q: "¿El juego es gratis?", a: "Es un juego Premium y está incluido en la suscripción Premium." },
      ],
      updated: U,
    },
  },
];
