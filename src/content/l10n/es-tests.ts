// Páginas de tests en español (es.brainura.app, 30.11.2026): el mismo conjunto de páginas que en/ru/uk/de.
// Núcleos — docs/growth/seo/pages/tests/<key>.es.md, estado — STATUS_es.md (repo de la app).
// Principio: sobre el pliegue, la herramienta y una línea de qué hacer; debajo, escalones de profundidad.
// Hechos y fuentes como en EN/DE. Español neutro (España + Latinoamérica), «tú» como en la app, comillas «…».

import type { TestPageContent } from "./index";

const U = "2026-11-30";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

/** Direcciones en español (para los enlaces del texto). */
const P = {
  schulte: "/tests-mentales/tabla-de-schulte",
  reaction: "/tests-mentales/test-de-reaccion",
  stroop: "/tests-mentales/test-de-stroop",
  memory: "/tests-mentales/test-de-memoria",
  reading: "/tests-mentales/test-de-velocidad-de-lectura",
  speedReading: "/articulos/lectura-rapida",
  avgReading: "/articulos/velocidad-de-lectura-promedio",
  memoryArticle: "/articulos/como-mejorar-la-memoria",
  mirrorReading: "/juegos-mentales/lectura-en-espejo",
};

export const ES_TESTS: TestPageContent[] = [
  // ───────────────────────── Tabla de Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "tabla-de-schulte",
    name: "Tabla de Schulte",
    blurb: "Encuentra los números del 1 al 25 en orden. El clásico para la atención y la búsqueda visual.",
    title: "Tabla de Schulte online: ejercicio de atención gratis",
    description:
      "Haz la tabla de Schulte online: encuentra los números en orden, elige un tamaño de 3×3 a 7×7 y mide tu tiempo. Instrucciones, consejos y la tabla roja y negra.",
    h1: "Tabla de Schulte online",
    lead:
      "Encuentra los números del 1 al 25 en orden lo más rápido que puedas: elige el tamaño, pulsa «Empezar» y toca los números uno tras otro. Los errores se cuentan, pero no detienen el reloj.",
    sections: [
      {
        id: "que-es",
        h2: "¿Qué es la tabla de Schulte?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "tabla clásica, números del 1 al 25" },
              { value: "3×3 – 7×7", label: "tamaños en esta página" },
              { value: "≈ 5 min", label: "al día son más que suficientes" },
            ],
          },
          {
            t: "p",
            text: "Es un cuadrado con los números desordenados: tu tarea es encontrarlos en orden creciente. Lleva el nombre del psiquiatra alemán Walter Schulte. En su origen servía para observar la atención: cuánto tarda alguien en entrar en la tarea, si mantiene un ritmo estable y cuándo aparece el cansancio.",
          },
          {
            t: "p",
            text: "Hoy se usa sobre todo como ejercicio: en los cursos de lectura rápida se proponen para que la vista abarque más de un golpe, y mucha gente las hace sin más como un calentamiento corto de la concentración antes de trabajar o estudiar.",
          },
        ],
      },
      {
        id: "como-funciona",
        h2: "Cómo se hace el ejercicio",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Elige el tamaño", text: "Para empezar sirven 3×3 o 4×4; la clásica es 5×5." },
              { title: "Pulsa «Empezar»", text: "Aparecen los números y corre el tiempo." },
              { title: "Toca en orden", text: "Primero el 1, luego el 2, el 3 y así hasta el último. Los números encontrados se atenúan." },
              { title: "Mira el resultado", text: "Con el último número se detiene el reloj y ves el tiempo y los errores." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "La mirada en el centro",
            text: "En las tablas de lado par (4×4, 6×6) hay un pequeño punto rojo en el centro; en las de lado impar, la casilla central. Fija ahí la mirada y busca el siguiente número con la visión periférica, en lugar de mirar las casillas una a una.",
          },
        ],
      },
      {
        id: "plan-semanal",
        h2: "Cómo practicar: un plan semanal sencillo",
        blocks: [
          {
            t: "table",
            head: ["Día", "Qué haces", "Para qué"],
            rows: [
              ["1–2", "Dos o tres tablas de 4×4 sin prisa", "Aprender la técnica: centro, mirada, orden"],
              ["3–4", "Tres tablas de 5×5", "El tamaño clásico y tu primer récord"],
              ["5", "Una de 5×5 y una de 6×6", "Comprobar que el progreso no es casualidad"],
              ["6–7", "De tres a cinco tablas de 5×5 a la hora que te venga bien", "Comparar la mañana con la noche"],
            ],
            note: "Es un ejemplo, no una norma: la constancia importa más que el número de tablas.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Errores frecuentes",
            text: "Perseguir el tiempo a costa de la precisión, fijar la vista en cada número en lugar de usar la visión periférica y seguir practicando cuando el cansancio ya empeora el resultado.",
          },
        ],
      },
      {
        id: "consejos",
        h2: "Consejos para ir más rápido",
        blocks: [
          {
            t: "ul",
            items: [
              "**Relaja la mirada.** Saltar de casilla en casilla es lento; una mirada suave en el centro ayuda a captar los números de los bordes.",
              "**Recorre antes toda la tabla.** Antes de buscar el 1, pasa la vista una vez por todas las casillas: algunas posiciones se te quedarán solas.",
              "**Mantén un ritmo regular.** Las prisas traen errores y la búsqueda de números que ya tocaste. Primero la precisión; la velocidad llega después.",
              "**Pasa a una tabla más grande cuando resulte fácil.** Si el 5×5 sale sin esfuerzo, prueba 6×6 y 7×7.",
              "**Para mientras sigas mejorando.** Con tres a cinco tablas basta; si el tiempo vuelve a subir, es la señal para dejarlo.",
            ],
          },
        ],
      },
      {
        id: "roja-y-negra",
        h2: "La tabla roja y negra de Gorbov y otras variantes",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Cómo es", "Qué añade"],
            rows: [
              ["**Letras**", "El abecedario en lugar de números", "Un orden nuevo que buscar"],
              ["**Al revés**", "Del 25 al 1", "Rompe la costumbre de contar hacia delante"],
              ["**Tabla roja y negra** (Gorbov-Schulte)", "Números de dos colores: los negros en orden creciente y los rojos en orden decreciente, alternando", "Alternar la atención entre dos tareas"],
            ],
          },
          {
            t: "p",
            text: "La tabla roja y negra de Gorbov es bastante más difícil que la normal: hay que llevar dos cuentas a la vez, y eso ya es un ejercicio de cambio de atención. Estas variantes valen la pena cuando la versión normal se te queda corta.",
          },
        ],
      },
      {
        id: "beneficios",
        h2: "Lo que aporta este ejercicio y lo que no",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Aporta",
              items: ["Una búsqueda de números en la tabla claramente más rápida", "Un calentamiento corto y honesto para la atención", "Ver cómo afectan el sueño y el cansancio a tu concentración"],
            },
            bad: {
              title: "No aporta (según los datos actuales)",
              items: ["Leer mucho más rápido sin perder comprensión", "Más atención en el día a día fuera de la propia tabla"],
            },
          },
          {
            t: "p",
            text: "Una revisión de la investigación sobre la lectura muestra que los ejercicios de ojos no hacen que nadie lea mucho más rápido sin que se resienta la comprensión. Y una revisión sobre el «entrenamiento cerebral» encontró que las mejoras suelen quedarse en la tarea practicada. Así que toma la tabla como un ejercicio de concentración, no como un atajo hacia la lectura rápida.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Otra tarea para la atención",
            text: "El test de Stroop: di el color de la tinta, no la palabra, y comprueba cómo se entromete la lectura automática.",
            button: "Hacer el test",
          },
          {
            t: "p",
            text: "La velocidad pura la mides en el [test de reacción](/tests-mentales/test-de-reaccion).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es una tabla de Schulte?",
        a: "Un cuadrado (el clásico, de 5×5) con los números del 1 al 25 desordenados. Hay que encontrarlos y señalarlos en orden creciente lo más rápido posible. Se usa para entrenar la atención, la búsqueda visual y la visión periférica.",
      },
      {
        q: "¿Qué entrena este ejercicio?",
        a: "Sobre todo la búsqueda visual y una atención estable: aprendes a encontrar rápido el número que buscas entre otros parecidos. A menudo se dice que amplía el campo visual, pero no hay pruebas convincentes de ello. Es más honesto hablar del entrenamiento de esta tarea en concreto.",
      },
      {
        q: "¿Qué tiempo es bueno en una tabla de 5×5?",
        a: "No hay una norma general para las versiones online: el tiempo depende del dispositivo, del tamaño de la tabla y de cómo toques la pantalla. En las primeras prácticas el resultado suele mejorar rápido, así que fíjate en tu propio récord en lugar de compararte con otros.",
      },
      {
        q: "¿Cuánto tiempo al día hay que practicar?",
        a: "Bastan unas cuantas tablas, unos 5 minutos al día. Las sesiones cortas y regulares son mejores que una larga, y cuando te cansas el tiempo deja de mejorar.",
      },
      {
        q: "¿Ayuda a leer más rápido?",
        a: "En los cursos de lectura rápida se propone para que la vista abarque más de un golpe. Los investigadores de la lectura son escépticos: por sí sola no hace que leas más rápido con plena comprensión. Es un ejercicio de concentración, no un atajo hacia la lectura rápida.",
      },
      {
        q: "¿Dónde mirar: mover los ojos o fijar la vista en el centro?",
        a: "El consejo clásico es mantener la mirada cerca del centro y buscar los números con la visión periférica. Empieza buscando libremente y prueba a fijar la vista en el centro cuando ganes velocidad.",
      },
      {
        q: "¿Qué es la tabla roja y negra?",
        a: "Una variante más difícil (la tabla de Gorbov-Schulte) con números de dos colores. Hay que señalar por turnos los negros en orden creciente y los rojos en orden decreciente, así que cambias de tarea todo el rato.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Un ejercicio de atención cada día, en tu bolsillo",
      body: "El juego «Tablas de Schulte» de Brainura crece contigo nivel a nivel, junto con otros 25 juegos cortos para la memoria, la atención y la lógica. Sin anuncios.",
    },
    updated: U,
  },

  // ───────────────────────── Test de reacción ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-de-reaccion",
    name: "Test de reacción",
    blurb: "Haz clic en cuanto el recuadro se ponga verde. Cinco intentos y tu media en milisegundos.",
    title: "Test de reacción online: mide tu tiempo de reacción",
    description:
      "Test de reacción online y gratis: haz clic en cuanto el recuadro se ponga verde y mide tu tiempo de reacción en milisegundos. Referencias y qué influye.",
    h1: "Test de reacción online",
    lead:
      "Espera a que el recuadro se ponga verde y haz clic lo más rápido que puedas (o toca la pantalla, o pulsa la barra espaciadora). Cinco intentos y sabrás tu tiempo de reacción medio en milisegundos. Gratis y sin registro.",
    sections: [
      {
        id: "como-funciona",
        h2: "Cómo funciona el test de reacción",
        blocks: [
          { t: "p", text: "Es un test de **reacción simple**: una señal, una respuesta." },
          {
            t: "steps",
            items: [
              { title: "Empieza", text: "Haz clic en el recuadro: se pone rojo." },
              { title: "Espera", text: "Entre 1,5 y 4,5 segundos: adivinar el momento no funciona." },
              { title: "Clic en verde", text: "El tiempo empieza cuando el recuadro se pone verde y se detiene con tu clic, tu toque o tu tecla." },
              { title: "Cinco veces", text: "Verás cada tiempo, el intento más rápido, el más lento y la media." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Si quieres medir tu reacción en serio, fíjate en la **media**, no en clics sueltos: un golpe de suerte no dice nada, y cinco intentos seguidos compensan el azar. Tu mejor media se guarda en este navegador.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Tiempo de reacción humano: ¿qué es normal?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "ante la luz, en laboratorio" },
              { value: "≈ 160 ms", label: "ante el sonido, en laboratorio" },
              { value: "250–350 ms", label: "lo habitual en tests de navegador" },
            ],
          },
          {
            t: "p",
            text: "El tiempo de reacción humano se mide desde hace más de 150 años. Las revisiones de estudios de laboratorio dan, para estudiantes universitarios, unos 190 ms ante la luz y 160 ms ante el sonido, medidos con aparatos que casi no añaden retraso propio.",
          },
          {
            t: "p",
            text: "Un test online siempre marca más. Un monitor de 60 Hz solo dibuja una imagen cada 16,7 ms, el navegador tarda en mostrar el recuadro verde, y el ratón, el teclado y sobre todo las pantallas táctiles añaden su propio retraso. La misma persona puede obtener resultados con 30–60 ms de diferencia en dos dispositivos.",
          },
          {
            t: "table",
            head: ["Media en este test", "Qué suele significar"],
            rows: [
              ["Menos de 200 ms", "Muy rápido, o un equipo muy rápido (ratón con cable, pantalla de alta frecuencia)"],
              ["200–250 ms", "Reacción rápida"],
              ["250–350 ms", "El rango habitual en tests de navegador"],
              ["Más de 350 ms", "Más lento de lo habitual: a menudo teléfono, cansancio o distracción"],
            ],
            note: "Es una referencia, no una norma. El test no sustituye un examen médico: un resultado no dice nada sobre tu salud.",
          },
        ],
      },
      {
        id: "luz-sonido",
        h2: "¿Luz o sonido: a qué reaccionamos más rápido?",
        blocks: [
          {
            t: "p",
            text: "Reaccionamos más rápido a los sonidos que a la luz: en laboratorio, unos 160 ms frente a 190 ms. Por eso un test de reacción con señal sonora siempre da mejores valores que uno visual, y los resultados de tests distintos no se pueden comparar directamente.",
          },
          {
            t: "p",
            text: "Aquí la señal es visual: el recuadro cambia de color. Así que en el resultado influyen también la pantalla, la distancia a la que estás y la luz de la habitación.",
          },
        ],
      },
      {
        id: "que-influye",
        h2: "Qué influye en el tiempo de reacción",
        blocks: [
          {
            t: "table",
            head: ["Factor", "Efecto"],
            rows: [
              ["**Sueño**", "Dormir poco ralentiza la reacción de forma fiable, la vuelve más irregular y provoca lapsos de atención."],
              ["**Edad**", "Un análisis con miles de adultos del Reino Unido mostró que la reacción simple se va haciendo más lenta con la edad y que las diferencias entre personas aumentan."],
              ["**Atención**", "Los pensamientos que se dispersan, un teléfono que vibra o una serie larga cuestan milisegundos."],
              ["**Calentamiento**", "Los primeros intentos de una serie suelen ser los más lentos."],
              ["**Dispositivo**", "Frecuencia de la pantalla, retraso de entrada y carga del navegador."],
            ],
          },
        ],
      },
      {
        id: "simple-eleccion",
        h2: "Reacción simple y reacción de elección",
        blocks: [
          {
            t: "table",
            head: ["Tarea", "Qué tiene que hacer el cerebro", "Ejemplo"],
            rows: [
              ["**Simple**", "Detectar una señal y dar una respuesta", "Este test"],
              ["**De elección**", "Elegir entre varias respuestas: el tiempo de decisión crece con el número de opciones (ley de Hick, 1952)", "Una tecla distinta para cada color"],
              ["**Con interferencia**", "Además, frenar una respuesta automática equivocada", "[Test de Stroop](/tests-mentales/test-de-stroop)"],
            ],
          },
        ],
      },
      {
        id: "resultado-honesto",
        h2: "Cómo obtener un resultado fiable",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Prepárate", text: "Deja el dedo sobre el botón del ratón, el touchpad o la barra espaciadora." },
              { title: "Libera el equipo", text: "Cierra las pestañas pesadas y desactiva el ahorro de energía del portátil." },
              { title: "Calienta", text: "Haz una serie de prueba y cuenta solo las dos o tres siguientes." },
              { title: "Compara con justicia", text: "Solo con tus propios resultados anteriores en el mismo dispositivo." },
            ],
          },
        ],
      },
      {
        id: "entrenar",
        h2: "¿Se puede entrenar la reacción?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Si entrenas la reacción en un juego, te vuelves más rápido en todo.",
                fact: "Te vuelves más rápido en la tarea que practicas. Hay muchas menos pruebas de que esa ganancia pase a habilidades del día a día muy distintas.",
              },
            ],
          },
          {
            t: "p",
            text: "La base fiable de una reacción rápida es dormir bien, moverse con regularidad y tener menos distracciones. Si te gusta este tipo de reto, Brainura tiene un juego de reflejos y otros 25 juegos cortos para la memoria, la atención, la velocidad y la lógica; la dificultad se adapta a ti.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué tiempo de reacción es bueno?",
        a: "En una prueba de navegador como esta, una media por debajo de 250 ms se considera rápida, y mucha gente queda entre 250 y 350 ms. El dispositivo añade su propio retraso, así que el valor es más útil para comparar tus propios resultados en la misma pantalla y con el mismo ratón.",
      },
      {
        q: "¿Cuál es el tiempo de reacción medio de una persona?",
        a: "En estudios de laboratorio con equipos especiales, la reacción visual simple de los adultos jóvenes ronda los 190–250 ms, y ante el sonido suele ser algo más rápida que ante la luz. En los tests de navegador el valor es más alto por el retraso de la pantalla y de la entrada.",
      },
      {
        q: "¿Por qué la reacción es más lenta en el teléfono?",
        a: "La pantalla táctil del teléfono añade un retraso entre el cambio de color y el registro de tu toque. Los valores más bajos se consiguen en un equipo de escritorio con ratón con cable y un monitor de alta frecuencia de actualización.",
      },
      {
        q: "¿La reacción se vuelve más lenta con la edad?",
        a: "De media, sí. Los estudios grandes muestran que la reacción simple se va haciendo más lenta a lo largo de la vida adulta, de forma más clara en la vejez, y que las diferencias entre personas son grandes.",
      },
      {
        q: "¿Cómo puedo mejorar mi velocidad de reacción?",
        a: "El resultado en un test concreto suele mejorar con práctica, buen sueño y un breve calentamiento. Que el entrenamiento de una tarea ayude en cosas muy distintas del día a día está mucho menos claro: tómalo como una habilidad curiosa, no como una solución para todo.",
      },
      {
        q: "¿Qué pasa si hago clic demasiado pronto?",
        a: "El intento no cuenta y se repite la ronda. La espera hasta el verde es aleatoria (de 1,5 a 4,5 segundos), así que adivinar no compensa.",
      },
      {
        q: "¿Por qué en atletismo una reacción de menos de 0,1 segundos es salida nula?",
        a: "Según las reglas del atletismo, reaccionar al disparo de salida en menos de 0,100 s es salida nula: se entiende que una respuesta real al sonido no puede ser tan rápida, así que el atleta adivinó el disparo.",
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
      title: "Entrena tus reflejos cada día",
      body: "Brainura tiene un juego de reflejos y otros 25 juegos mentales cortos para la memoria, la atención y la lógica. Cinco minutos al día, sin anuncios.",
    },
    updated: U,
  },

  // ───────────────────────── Test de Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-de-stroop",
    name: "Test de Stroop",
    blurb: "Di el color de la tinta, no la palabra. Mide tu efecto Stroop.",
    title: "Test de Stroop online: mide tu efecto Stroop",
    description:
      "Haz el test de Stroop online: elige el color de la tinta, no la palabra. Tu efecto Stroop en milisegundos y por qué la lectura se entromete.",
    h1: "Test de Stroop online",
    lead:
      "Aparece el nombre de un color escrito con tinta de color. Pulsa el **color de la tinta**, no lo que lees. Parece fácil, hasta que la palabra y el color se contradicen.",
    sections: [
      {
        id: "como-funciona",
        h2: "Cómo funciona el test de Stroop",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "palabras, una tras otra" },
              { value: "4", label: "colores: rojo, verde, azul y amarillo" },
              { value: "½", label: "de las palabras coincide con el color de la tinta" },
            ],
          },
          {
            t: "p",
            text: "En la mitad de las palabras, la palabra y el color coinciden (**congruentes**); en la otra mitad, no (**incongruentes**). Pulsa el botón del color de la tinta o las teclas 1, 2, 3, 4 del teclado.",
          },
          {
            t: "table",
            caption: "Tu resultado",
            head: ["Valor", "Qué significa"],
            rows: [
              ["Coinciden", "Tiempo medio con las palabras congruentes"],
              ["No coinciden", "Tiempo medio con las palabras incongruentes"],
              ["**Efecto Stroop**", "La diferencia: el precio de la interferencia"],
              ["Precisión", "Porcentaje de respuestas correctas; en el tiempo solo cuentan las correctas"],
            ],
          },
        ],
      },
      {
        id: "ejemplo",
        h2: "Cómo leer tu resultado: un ejemplo",
        blocks: [
          {
            t: "table",
            caption: "Ejemplo (cifras inventadas)",
            head: ["Valor", "Cifra", "Qué significa"],
            rows: [
              ["Coinciden", "640 ms", "Rápido: la palabra y el color dicen lo mismo"],
              ["No coinciden", "780 ms", "Más lento: la palabra estorba"],
              ["**Efecto Stroop**", "140 ms", "780 − 640: el precio de la interferencia"],
              ["Precisión", "96 %", "Casi sin errores: los tiempos son comparables"],
            ],
            note: "Un ejemplo inventado para explicarlo. Tus valores dependen del dispositivo, de la hora del día y del cansancio: compara solo tus propias partidas.",
          },
          {
            t: "callout",
            kind: "note",
            text: "El test no mide la inteligencia ni sirve para diagnosticar nada. Solo muestra cuánto te estorba la lectura automática en esta tarea concreta.",
          },
        ],
      },
      {
        id: "por-que-cuesta",
        h2: "Por qué cuesta tanto: el efecto Stroop",
        blocks: [
          {
            t: "p",
            text: "Quien lee con soltura lee de forma automática: no puedes mirar una palabra conocida sin leerla. En cambio, nombrar un color es un paso consciente. Cuando los dos caminos llevan a respuestas distintas, la palabra leída compite con el color que tienes que decir, y resolver ese conflicto cuesta tiempo.",
          },
          {
            t: "table",
            head: ["Explicación", "Idea"],
            rows: [
              ["**Velocidad de procesamiento**", "Las palabras se procesan más rápido que los colores, así que llegan antes"],
              ["**Automatización**", "Leer necesita menos atención que nombrar un color y ocurre solo"],
              ["**Modelos actuales**", "Combinan ambas ideas: el camino más fuerte y practicado estorba hasta que la atención lo frena"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "El experimento original de 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "palabras por tarjeta en el experimento de Stroop" },
              { value: "≈ 74 %", label: "más tardaba nombrar el color con conflicto que con manchas de color" },
              { value: "≈ 400", label: "estudios sobre el efecto reunió una revisión de 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop comparó la rapidez con la que sus participantes nombraban el color de la tinta de palabras contradictorias y el de simples cuadrados de color. En cambio, leer las palabras en voz alta apenas dependía del color de la tinta. Esa **asimetría** es el núcleo del efecto: el proceso automático estorba al controlado, y no al revés.",
          },
        ],
      },
      {
        id: "para-que-sirve",
        h2: "Para qué se usa",
        blocks: [
          {
            t: "p",
            text: "El test aísla la capacidad de frenar un hábito fuerte y por eso se convirtió en la medida estándar de la **inhibición**, una de las funciones ejecutivas centrales junto con la memoria de trabajo y la flexibilidad mental. Sus variantes se usan en la investigación sobre:",
          },
          { t: "ul", items: ["la atención", "el envejecimiento", "la fatiga", "el bilingüismo"] },
          {
            t: "callout",
            kind: "warning",
            text: "Los profesionales sanitarios usan versiones estandarizadas del test como parte de evaluaciones más amplias. Un test online no evalúa nada, pero es una forma clara de notar cómo trabaja tu atención.",
          },
        ],
      },
      {
        id: "variantes",
        h2: "Variantes de la tarea de Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Tarea"],
            rows: [
              ["**Emocional**", "Decir el color de la tinta de palabras con carga emocional; los retrasos muestran qué capta la atención"],
              ["**Numérica**", "Elegir el mayor de dos números cuando el número mayor está impreso más pequeño"],
              ["**Espacial**", "Responder a la dirección de una flecha o a una palabra como «IZQUIERDA» colocada en el lado contrario"],
              ["**Inversa**", "Leer la palabra e ignorar el color: mucho más fácil, la misma asimetría del original"],
            ],
          },
        ],
      },
      {
        id: "mejorar",
        h2: "Cómo mejorar tu resultado",
        blocks: [
          {
            t: "p",
            text: "Con la práctica, la diferencia entre palabras que coinciden y que no coinciden suele reducirse. A mucha gente le ayudan dos trucos:",
          },
          {
            t: "ul",
            items: [
              "**Desenfocar un poco la vista**, para ver la mancha de color y no la palabra.",
              "**Nombrar el color por dentro** antes de que la palabra «llegue» a la conciencia.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "La velocidad y la precisión se compensan entre sí, así que vigila las dos: un efecto pequeño con muchos errores no es el mejor resultado.",
          },
          {
            t: "p",
            text: "Prueba también la [tabla de Schulte](/tests-mentales/tabla-de-schulte) para la búsqueda visual o el [test de reacción](/tests-mentales/test-de-reaccion) para la velocidad pura. En la app Brainura, el «Test de Stroop» es uno de los 26 juegos cortos y sus niveles se adaptan a ti.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es el efecto Stroop?",
        a: "El retraso que aparece cuando el significado de una palabra contradice el color con el que está impresa. Decir el color de la tinta de la palabra «ROJO» escrita en azul cuesta más tiempo y provoca más errores que con una palabra que coincide con su color.",
      },
      {
        q: "¿Qué mide el test de Stroop?",
        a: "Sobre todo la capacidad de frenar una respuesta automática (leer) a favor de la que se pide (nombrar el color). Los psicólogos lo llaman inhibición o control de la interferencia, una de las funciones ejecutivas.",
      },
      {
        q: "¿Qué muestra el test de Stroop y qué resultado es bueno?",
        a: "Casi todo el mundo es más lento con las palabras que no coinciden, así que una diferencia positiva es normal. Una diferencia menor con alta precisión indica que manejas bien la interferencia. Los resultados varían bastante de una partida a otra: compara varias en el mismo dispositivo.",
      },
      {
        q: "¿Quién descubrió el efecto Stroop?",
        a: "El psicólogo estadounidense John Ridley Stroop publicó los experimentos clásicos en 1935, en su tesis doctoral. Ya antes se sabía que nombrar colores es más lento que leer palabras, pero Stroop mostró cuánto frenan las palabras contradictorias el nombre del color.",
      },
      {
        q: "¿Puedo hacerlo si soy daltónico?",
        a: "Puedes intentarlo, pero si te cuesta distinguir alguno de los cuatro colores, el resultado medirá tu visión del color y no el efecto Stroop. Para ayudarte, los botones llevan el nombre de los colores.",
      },
      {
        q: "¿Es un test médico o de diagnóstico?",
        a: "No. Los profesionales sanitarios usan versiones estandarizadas de la tarea de Stroop como parte de evaluaciones más amplias. Esta versión online es para la curiosidad y la práctica, y su resultado no dice nada sobre tu salud.",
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
      title: "Juega al test de Stroop cada día",
      body: "El juego «Test de Stroop» de Brainura se vuelve más difícil contigo, y además hay otros 25 juegos cortos para la memoria, la atención y la lógica. Sin anuncios.",
    },
    updated: U,
  },

  // ───────────────────────── Test de memoria ─────────────────────────
  {
    key: "memory-test",
    slug: "test-de-memoria",
    name: "Test de memoria",
    blurb: "Repite cifras en orden, al revés o una secuencia en la cuadrícula. Descubre tu amplitud de memoria.",
    title: "Test de memoria online: memoria a corto plazo y de trabajo",
    description:
      "Test de memoria online y gratis: recuerda cifras en orden, al revés o casillas en una cuadrícula y descubre tu amplitud de memoria. Sin registro.",
    h1: "Test de memoria online",
    lead:
      "¿Cuántas cifras puedes retener? Mira la secuencia y repítela: la siguiente será más larga. Elige números en orden, números al revés (un test de memoria de trabajo) o una secuencia de casillas en la cuadrícula.",
    sections: [
      {
        id: "que-mide",
        h2: "Qué mide este test de memoria",
        blocks: [
          {
            t: "p",
            text: "El test mide la **amplitud de memoria**: la secuencia más larga que repites bien justo después de verla. Las tareas de amplitud están entre las más antiguas de la psicología: repetir números forma parte de muchas pruebas cognitivas estandarizadas, y la variante de la cuadrícula sigue la idea del test de bloques de Corsi.",
          },
          {
            t: "table",
            head: ["Modo", "Qué evalúa", "Amplitud habitual en adultos"],
            rows: [
              ["**Números**", "La memoria a corto plazo: retener y repetir cifras", "unas 6–8 cifras"],
              ["**Números al revés**", "La memoria de trabajo: retener y reordenar", "unas 4–6 cifras"],
              ["**Orden de casillas**", "La memoria visual de lugares y de su orden", "unas 5–7 casillas"],
            ],
          },
        ],
      },
      {
        id: "como-funciona",
        h2: "Cómo funciona",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Elige el modo", text: "Números, números al revés o cuadrícula; después pulsa «Empezar»." },
              { title: "Mira", text: "Las cifras aparecen de una en una; en la cuadrícula, las casillas se iluminan una tras otra." },
              { title: "Repite", text: "Escribe las cifras (en el modo al revés, en orden inverso) o toca las casillas en el mismo orden." },
              { title: "Más larga", text: "Cada respuesta correcta añade un elemento. ¿Fallaste? Tienes un segundo intento con la misma longitud." },
              { title: "Tu amplitud", text: "Dos errores seguidos terminan el test. El resultado es la secuencia más larga que repetiste bien." },
            ],
          },
        ],
      },
      {
        id: "resultado",
        h2: "Qué significa tu resultado",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "la estimación clásica de Miller para números en orden" },
              { value: "3–5", label: "elementos a la vez, según estudios posteriores" },
              { value: "5–6", label: "bloques en el test de Corsi en adultos sanos" },
            ],
          },
          {
            t: "p",
            text: "Durante décadas, el «siete más o menos dos» de George Miller fue la referencia, y la mayoría de los adultos repite, en efecto, 6–8 cifras en orden. Estudios posteriores mostraron que el límite real se sitúa más bien en **3–5 elementos**: llegamos a siete porque repetimos las cifras por dentro y las agrupamos, y 4-7-1-9 suena como «cuarenta y siete, diecinueve».",
          },
          {
            t: "p",
            text: "La amplitud al revés suele ser de uno a tres elementos más corta: reordenar consume capacidad. La amplitud visual en la cuadrícula queda algo por debajo de la de números.",
          },
          {
            t: "callout",
            kind: "note",
            text: "En línea los resultados varían más que en el laboratorio: influyen las distracciones, el tamaño de la pantalla y teclear. Lo más útil son tus propios patrones, por ejemplo si te sale mejor por la mañana o después de dormir bien.",
          },
        ],
      },
      {
        id: "consejos",
        h2: "Cómo recordar secuencias largas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Agrupa", text: "Junta las cifras en parejas o tríos en cuanto aparecen. Seis cifras se convierten en tres números de dos cifras." },
              { title: "Repite por dentro", text: "Recitar la secuencia con ritmo en la cabeza la mantiene fresca hasta que respondes." },
              { title: "Busca una forma en la cuadrícula", text: "En lugar de casillas sueltas, sigue el camino que dibujan: una línea, un zigzag, una esquina." },
              { title: "Al revés, reordena sobre la marcha", text: "Coloca cada cifra nueva delante de las que ya recuerdas: al final tendrás el orden inverso listo." },
            ],
          },
        ],
      },
      {
        id: "entrenar",
        h2: "¿Se puede entrenar la amplitud de memoria?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cifras: la amplitud de un estudiante tras más de 200 horas de práctica" },
              { value: "≈ 6", label: "letras: su amplitud para letras no cambió" },
            ],
          },
          {
            t: "p",
            text: "En un estudio famoso, un estudiante convertía grupos de cifras en tiempos de carrera que conocía bien. Su amplitud para números se disparó, pero para letras siguió igual. La misma imagen aparece una y otra vez en los estudios sobre entrenamiento cerebral: las mejoras son reales, **pero afectan sobre todo a lo que se entrenó**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Existe un test de memoria fotográfica.",
                fact: "Apenas hay datos convincentes de una verdadera memoria fotográfica en adultos. Las personas con una memoria extraordinaria casi siempre usan técnicas practicadas.",
              },
            ],
          },
          {
            t: "p",
            text: "Para la atención, prueba la [tabla de Schulte](/tests-mentales/tabla-de-schulte); el [test de Stroop](/tests-mentales/test-de-stroop) muestra cómo resistes las distracciones. Qué ayuda de verdad a la memoria lo explica el artículo [cómo mejorar la memoria](/articulos/como-mejorar-la-memoria).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué resultado es bueno?",
        a: "La mayoría de los adultos repite 6–8 cifras en orden y 4–6 al revés. En la cuadrícula suelen ser 5–7 casillas. El resultado depende del sueño, del estrés y de la atención: haz el test varias veces y fíjate en tu nivel habitual, no en un intento suelto.",
      },
      {
        q: "¿Qué diferencia hay entre la memoria a corto plazo y la memoria de trabajo?",
        a: "La memoria a corto plazo retiene información unos segundos, como un número de teléfono que acabas de oír. La memoria de trabajo además permite operar con ella: reordenar, relacionar, calcular. Repetir cifras en orden es memoria a corto plazo; al revés, memoria de trabajo.",
      },
      {
        q: "¿Existe un test de memoria fotográfica?",
        a: "En el fondo, no: apenas hay pruebas de una verdadera memoria fotográfica en adultos. El recuerdo vivo y en imágenes (memoria eidética) se ha descrito en un pequeño número de niños, pero en adultos prácticamente no aparece. Las personas con una memoria extraordinaria se apoyan en técnicas practicadas, no en una «cámara en la cabeza».",
      },
      {
        q: "¿Se puede aumentar la amplitud de memoria?",
        a: "Con práctica y estrategia, sí, pero sobre todo para el material entrenado. En un estudio conocido, un estudiante pasó en más de 200 horas de una amplitud de unas 7 cifras a 80 agrupándolas en tiempos de carrera conocidos; su memoria para letras se quedó en las 6 habituales.",
      },
      {
        q: "¿Puede el test mostrar problemas de memoria?",
        a: "No. Es un ejercicio corto para la curiosidad y la práctica, no una prueba médica, y un mal resultado en un día no significa casi nada. Si te preocupan cambios en tu memoria o en la de un familiar, consulta con un médico: allí hay pruebas validadas.",
      },
      {
        q: "¿Por qué me va mejor con números que con la cuadrícula?",
        a: "Las cifras se recitan y repiten por dentro con facilidad. Los lugares de una cuadrícula son difíciles de poner en palabras y dependen más de la memoria visoespacial. A mucha gente se le da bastante mejor una cosa que la otra.",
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
      title: "Entrena tu memoria unos minutos al día",
      body: "Brainura tiene juegos de memoria, «Pares de cartas» y «Matriz Mental», que crecen contigo, y otros 24 juegos cortos para la atención, la velocidad y la lógica. Sin anuncios.",
    },
    updated: U,
  },

  // ───────────────────────── Test de velocidad de lectura ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "test-de-velocidad-de-lectura",
    name: "Test de velocidad de lectura",
    blurb: "Lee un texto corto, responde tres preguntas y descubre tu velocidad de lectura.",
    title: "Test de velocidad de lectura: palabras por minuto online",
    description:
      "Test de velocidad de lectura gratis: lee un texto corto, responde tres preguntas y descubre cuántas palabras por minuto lees y cuánto comprendes.",
    h1: "Test de velocidad de lectura",
    lead:
      "Mide tu velocidad de lectura en unos dos minutos: elige un texto, léelo a tu ritmo habitual y responde tres preguntas cortas. Sabrás cuántas palabras por minuto lees y cuánto entendiste.",
    sections: [
      {
        id: "como-funciona",
        h2: "Test de velocidad de lectura: cómo funciona",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Elige un texto", text: "Tres textos divulgativos cortos en español." },
              { title: "Empieza a leer", text: "Aparece el texto y corre un cronómetro invisible." },
              { title: "Lee como siempre", text: "A tu ritmo, como si después fueras a contarle el contenido a alguien." },
              { title: "Termina", text: "El texto desaparece y aparecen tres preguntas." },
              { title: "Responde", text: "Sin volver al texto. Obtienes tu velocidad en palabras por minuto y una valoración de la comprensión." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Las preguntas no tienen trampa: comprueban lo esencial. Si fallas dos o más, o lees a más de 700 palabras por minuto, el resultado lo indica y tu récord no se actualiza.",
          },
        ],
      },
      {
        id: "comparacion",
        h2: "Velocidad de lectura en adultos: la comparación",
        blocks: [
          {
            t: "bars",
            title: "Lectura en voz alta, adultos de 18 a 35 años (estudio IReST)",
            unit: "palabras/min",
            items: [
              { label: "Español", value: 218, highlight: true },
              { label: "Inglés", value: 228 },
              { label: "Francés", value: 195 },
              { label: "Portugués", value: 181 },
              { label: "Alemán", value: 179 },
            ],
            note: "Fuente: Trauzettel-Klosinski y Dietz (2012), textos estandarizados IReST, 25 hablantes nativos por idioma.",
          },
          {
            t: "p",
            text: "Para el español existe una norma propia y bien documentada: en el estudio IReST, los adultos de 18 a 35 años leyeron textos en español en voz alta a una media de **218 palabras por minuto**, una de las cifras más altas entre los 17 idiomas medidos. Las palabras del español son cortas en promedio, y eso cuenta: los idiomas de palabras largas, como el alemán, dan menos palabras por minuto sin que sus hablantes piensen más despacio. En silencio, la mayoría lee más rápido.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "No lo confundas con las normas escolares",
            text: "Las tablas de velocidad lectora del colegio (tantas palabras por minuto en cuarto de primaria) se refieren a niños que leen en voz alta en clase. Este test es para adultos.",
          },
        ],
      },
      {
        id: "comprension",
        h2: "Velocidad y comprensión van juntas",
        blocks: [
          {
            t: "p",
            text: "Leer es más que mover los ojos. Reconoces cada palabra, la encajas en la frase y la relacionas con lo anterior. Si superas tu ritmo cómodo, los ojos siguen avanzando, pero la comprensión se queda atrás. Una gran revisión concluyó que aquí hay una **compensación**: leer mucho más rápido casi siempre significa entender menos.",
          },
          {
            t: "table",
            head: ["Resultado", "Qué muestra"],
            rows: [
              ["230 palabras/min, 3 de 3", "Un ritmo bueno y normal"],
              ["600 palabras/min, 1 de 3", "Leer en diagonal, no leer"],
              ["150 palabras/min, 3 de 3", "Lectura atenta: totalmente normal; la velocidad llega con la práctica"],
            ],
          },
        ],
      },
      {
        id: "leer-mas-rapido",
        h2: "Leer más rápido sin perder el contenido",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lee más", text: "La palanca más importante a largo plazo. Quien lee rápido reconoce al instante la mayoría de las palabras porque ya las ha visto muchas veces." },
              { title: "Amplía tus conocimientos", text: "Cuanto más sabes de un tema, menos novedades hay en el texto y más rápido lees." },
              { title: "Elige la velocidad según el objetivo", text: "Lee en diagonal para encontrar un dato y ve más despacio donde necesitas entender. Las dos cosas son normales." },
              { title: "Quita distracciones", text: "Releer una línea después de una distracción cuesta más de lo que ahorra cualquier técnica de ojos." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Si apagas la voz interior, lees varias veces más rápido.",
                fact: "Los estudios sobre movimientos oculares apenas respaldan este truco, y la voz interior parece ayudar más bien a comprender.",
              },
            ],
          },
          {
            t: "p",
            text: "Las técnicas, en detalle, están en el artículo sobre [lectura rápida](/articulos/lectura-rapida), y las normas, en el artículo sobre la [velocidad de lectura promedio](/articulos/velocidad-de-lectura-promedio). Si quieres un reto, prueba la [lectura en espejo](/juegos-mentales/lectura-en-espejo): texto invertido con preguntas de comprensión.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál es una velocidad de lectura normal?",
        a: "Según el estudio IReST, los adultos de 18 a 35 años leen textos en español en voz alta a una media de 218 palabras por minuto; en silencio, normalmente más rápido. Una buena velocidad de lectura es aquella con la que sigues entendiendo y recordando lo que lees.",
      },
      {
        q: "¿Cómo se calculan las palabras por minuto?",
        a: "Se divide el número de palabras del texto entre el tiempo de lectura en minutos. Un texto de 150 palabras leído en 40 segundos: 150 ÷ 0,67 ≈ 225 palabras por minuto.",
      },
      {
        q: "¿Para qué sirven las preguntas del test?",
        a: "La velocidad pura se «maquilla» fácilmente leyendo en diagonal. Las tres preguntas comprueban si de verdad leíste el texto. El récord solo se guarda si aciertas al menos dos y lees a un ritmo realista.",
      },
      {
        q: "¿Se pueden leer 1000 palabras por minuto?",
        a: "No con plena comprensión de un texto normal. Los estudios muestran que a partir de cierta velocidad la comprensión cae, y la «lectura» muy rápida es en realidad leer en diagonal. Leer en diagonal es útil, pero es otra habilidad.",
      },
      {
        q: "¿Se lee más despacio en pantalla que en papel?",
        a: "En velocidad, la diferencia suele ser pequeña. Lo que se encuentra con más frecuencia es una ligera ventaja del papel en la comprensión, sobre todo con textos informativos largos y con prisa.",
      },
    ],
    sources: [
      IREST_2012,
      RAYNER_2016,
      {
        text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
        url: "https://doi.org/10.1016/j.edurev.2018.09.003",
      },
    ],
    download: {
      title: "Juegos de lectura para mantenerte en forma",
      body: "Brainura tiene cuatro juegos de lectura, de «Texto enmascarado» a «Lectura en espejo», con preguntas de comprensión, y otros 22 juegos cortos para la memoria, la atención y la lógica. Sin anuncios.",
    },
    updated: U,
  },
];
