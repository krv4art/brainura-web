// Artículos del portal en español, paquete 1 (PORTAL_PLAN §11, 30.11.2026): memoria de trabajo, efecto
// Dunning-Kruger, técnica Pomodoro. Núcleos — docs/growth/seo/pages/learn/<key>.es.md. Hechos y fuentes como EN/DE.
// Texto escrito en español desde el contenido, no traducido.
// 🔒 Límite temático (§9.2): trastornos de memoria y TDAH, solo una frase de «consulta con un profesional».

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

export const ES_ARTICLES_2: Article[] = [
  // ───────────────────────────── Memoria de trabajo ─────────────────────────────
  {
    key: "working-memory",
    slug: "memoria-de-trabajo",
    name: "Memoria de trabajo",
    blurb: "Qué es la memoria de trabajo, cómo la explica el modelo de Baddeley y cuánto cabe en ella.",
    title: "Memoria de trabajo: qué es, modelo de Baddeley y capacidad",
    description:
      "La memoria de trabajo es la libreta de notas del pensamiento: retiene unas pocas cosas durante segundos mientras las usas. Modelo de Baddeley, capacidad y más.",
    h1: "Memoria de trabajo: qué es y cómo está organizada",
    cluster: "memoria de trabajo · qué es la memoria de trabajo · capacidad de la memoria de trabajo · tipos de memoria · mejorar la memoria",
    lead:
      "La memoria de trabajo es un pequeño escritorio mental en el que retienes información durante unos segundos mientras haces algo con ella: calcular de cabeza, seguir las indicaciones del navegador, no perder el hilo de una conversación. Caben muy pocas cosas, y aun así casi todo lo que piensas pasa por ella.",
    takeaways: [
      "**Este sistema** retiene poca información durante unos segundos y te permite trabajar con ella. La memoria a corto plazo solo almacena; la de trabajo almacena y procesa.",
      "La explicación más conocida es el **modelo de Baddeley y Hitch**: un «ejecutivo central» dirige la atención, almacenes propios retienen sonidos y palabras, imágenes y lugares, y un búfer episódico lo une todo.",
      "Su capacidad es pequeña: la cifra clásica es de **7 ± 2** elementos, y estudios más recientes la sitúan en **unas 4** unidades con sentido.",
      "Entrenarla con este tipo de tareas mejora justo esas tareas. Apenas hay pruebas de que aumente la inteligencia o el rendimiento escolar.",
      "¿Quieres poner a prueba la tuya? El modo «Números al revés» del [test de memoria](/tests-mentales/test-de-memoria) es la tarea clásica para ello.",
    ],
    sections: [
      {
        id: "que-es",
        h2: "¿Qué es la memoria de trabajo? Explicado de forma sencilla",
        blocks: [
          {
            t: "p",
            text: "Es la parte de la memoria con la que piensas. Lees esta frase hasta el final y todavía sabes cómo empezaba: eso es ella en acción. Oyes un número de teléfono y lo retienes hasta marcarlo: también.",
          },
          {
            t: "p",
            text: "El término con su sentido actual lo acuñaron los psicólogos británicos **Alan Baddeley y Graham Hitch** en 1974. Su idea: el cerebro no solo recuerda cosas un momento, sino que las mantiene «encendidas» para razonar, comprender y aprender. Por eso se compara a menudo con una **libreta de notas** o un **escritorio**. A veces también se habla de la **memoria operativa** o de la «memoria RAM» humana, por analogía con la informática; es lo mismo.",
          },
          { t: "h3", text: "Ejemplos del día a día" },
          {
            t: "ul",
            items: [
              "**Cálculo mental:** para multiplicar 17 por 4 tienes que retener el 40 mientras sumas el 28.",
              "**Receta:** recordar «dos huevos, batir, luego harina» mientras las manos están ocupadas.",
              "**Camino:** «la segunda a la izquierda y en la farmacia a la derecha», y no olvidarlo hasta llegar a la farmacia.",
              "**Conversación:** retener la pregunta de la otra persona mientras termina de hablar.",
              "**Lectura:** en una frase larga con muchas subordinadas, unir el final con el principio.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Lo que tienen en común todos los ejemplos: la información se necesita **durante segundos o minutos** y después puede irse. Lo que necesitarás dentro de una semana tiene que pasar a la memoria a largo plazo.",
          },
        ],
      },
      {
        id: "modelo-de-baddeley",
        h2: "Cómo está organizada: el modelo de Baddeley y Hitch",
        blocks: [
          {
            t: "p",
            text: "El modelo de 1974 divide el sistema en una parte que dirige y dos almacenes. En el año 2000, Baddeley añadió un cuarto componente: el búfer episódico. Sigue siendo el modelo más conocido de los manuales de psicología, y de él procede la explicación más extendida de por qué su capacidad es limitada.",
          },
          {
            t: "table",
            caption: "Los cuatro componentes del modelo de Baddeley",
            head: ["Componente", "Qué hace", "Ejemplo"],
            rows: [
              ["Ejecutivo central", "Dirige la atención, alterna entre tareas y decide qué ocupa los almacenes. Él mismo apenas guarda nada.", "Decidir no escuchar la radio mientras cuentas el cambio"],
              ["Bucle fonológico", "Retiene sonidos y palabras unos segundos y los refresca con el habla interior (la voz interior).", "Repetir en voz baja un número de teléfono"],
              ["Agenda visoespacial", "Retiene imágenes, formas y lugares: la memoria visual y espacial.", "Imaginar dónde dejaste las llaves o girar una figura mentalmente"],
              ["Búfer episódico (desde 2000)", "Une sonido, imagen y significado en un episodio y conecta el sistema con la memoria a largo plazo.", "Recordar una escena corta: quién dijo qué y dónde"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Esquema del modelo de Baddeley: arriba el ejecutivo central; debajo el bucle fonológico, el búfer episódico y la agenda visoespacial; abajo la memoria a largo plazo",
            caption: "El modelo multicomponente de Baddeley (Baddeley y Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с испанскими подписями: «Ejecutivo central» сверху; «Bucle fonológico», «Búfer episódico», «Agenda visoespacial» в ряд; полоса «Memoria a largo plazo» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "¿Por qué esta división? Porque las partes se interfieren de forma distinta. Quien repite una palabra en voz alta recuerda mucho peor una lista de palabras, pero un dibujo casi igual de bien. Seguir con los ojos un punto en movimiento, en cambio, estorba más a la memoria espacial que a la verbal. Conclusión: el material **verbal** y el **visoespacial** tienen almacenes propios, y por encima hay un ejecutivo común.",
          },
        ],
      },
      {
        id: "diferencias",
        h2: "Memoria de trabajo, a corto plazo y a largo plazo: la diferencia",
        blocks: [
          {
            t: "p",
            text: "Estos tipos de memoria se confunden a menudo. Se solapan, pero no son lo mismo. La memoria a corto plazo sirve para **retener**; la de trabajo, para **retener y procesar**; la de largo plazo, para **guardar**.",
          },
          {
            t: "table",
            head: ["", "A corto plazo", "De trabajo", "A largo plazo"],
            rows: [
              ["Qué hace", "Retiene un momento", "Retiene y procesa", "Guarda para después"],
              ["Cuánto dura", "Segundos", "Segundos, mientras mantienes la información en la mente", "De minutos a toda la vida"],
              ["Cuánto cabe", "Pocos elementos", "Pocos elementos (unas 4 unidades)", "No se ha encontrado un límite práctico"],
              ["Tarea típica", "Repetir 7 cifras tal como las oíste", "Repetir 7 cifras al revés", "Recordar qué desayunaste ayer"],
            ],
            note: "Muchos investigadores no ven la memoria a corto plazo como un sistema aparte, sino como la parte de «almacén» de la memoria de trabajo.",
          },
          {
            t: "cta",
            href: "/tests-mentales/test-de-memoria",
            title: "En orden o al revés: prueba los dos modos",
            text: "El test de memoria tiene números, números al revés (justo la «libreta de notas») y una cuadrícula (espacial). Dos minutos, sin registro.",
            button: "Ir al test de memoria",
          },
        ],
      },
      {
        id: "capacidad",
        h2: "Capacidad de la memoria de trabajo: ¿cuánto cabe?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementos: la estimación clásica de George Miller (1956)" },
              { value: "≈ 4", label: "unidades: la estimación de Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "En 1956, George Miller observó que las personas retienen unos **siete** elementos, más o menos dos: cifras, letras o palabras. El «mágico número siete» se convirtió en una de las ideas más citadas de la psicología.",
          },
          {
            t: "p",
            text: "Más tarde resultó que siete es generoso. Si no se permite repetir los elementos por dentro ni agruparlos en bloques mayores, el límite está más bien en **tres a cinco unidades**; Nelson Cowan lo resumió en unas cuatro. Una unidad es cualquier cosa conocida: F-B-I-O-N-U-U-S-B son nueve letras, pero solo tres unidades si las lees como FBI, ONU y USB.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Por qué ayuda agrupar",
            text: "No es casualidad que los números de teléfono y de tarjeta se impriman en grupos. Partir una serie larga en trozos conocidos es la forma más sencilla de meter más cosas en el mismo escritorio pequeño.",
          },
          {
            t: "p",
            text: "¿Cuánto dura la información? Sin repetirla, **segundos**: en cuanto la atención cambia, el contenido se desvanece o lo desplaza algo nuevo. Mientras la repites, dura lo que dure la repetición.",
          },
        ],
      },
      {
        id: "entrenar",
        h2: "¿Se puede entrenar? ¿Cómo?",
        blocks: [
          {
            t: "p",
            text: "Aquí los artículos populares y la investigación se separan. Quien practica estas tareas mejora de forma fiable **justo en esas tareas**. Lo que no está claro es si el beneficio pasa a otras cosas.",
          },
          {
            t: "compare",
            good: {
              title: "Lo que confirman los datos",
              items: [
                "El entrenamiento mejora el resultado en la tarea entrenada y en otras muy parecidas (transferencia cercana).",
                "Las técnicas ayudan al momento: agrupar, repetir por dentro, apuntar.",
                "Descargar ayuda: cuantas menos tareas compiten por la atención, más espacio queda para lo importante.",
              ],
            },
            bad: {
              title: "Lo que no confirman",
              items: [
                "Que este entrenamiento aumente la inteligencia.",
                "Que mejore de forma fiable la lectura, las matemáticas o las notas (transferencia lejana).",
                "Que el efecto dure mucho después de dejar de practicar.",
              ],
            },
          },
          {
            t: "p",
            text: "Dos metaanálisis de Monica Melby-Lervåg y sus colegas reunieron decenas de estudios de entrenamiento. Encontraron progresos a corto plazo en tareas parecidas, pero ningún beneficio convincente para la inteligencia ni para otras habilidades de «transferencia lejana». Encaja con el debate general sobre [cómo mejorar la memoria y si los juegos mentales ayudan](/articulos/como-mejorar-la-memoria).",
          },
          { t: "h3", text: "Vivir con un «escritorio» pequeño" },
          {
            t: "steps",
            items: [
              { title: "Apunta", text: "Las listas, las notas y los esquemas sacan la información de la cabeza y dejan espacio para pensar." },
              { title: "Agrupa", text: "Junta cifras, pasos e ideas en pocas unidades con sentido en lugar de muchas pequeñas." },
              { title: "Una cosa tras otra", text: "Después de cada cambio, el ejecutivo tiene que «volver a cargar» la tarea. Ayudan los bloques de trabajo concentrado, como la [técnica Pomodoro](/articulos/tecnica-pomodoro)." },
              { title: "Repite por dentro", text: "Repetir mentalmente mantiene «fresco» el bucle fonológico durante los segundos necesarios." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Con la edad cambia poco a poco, y con el cansancio y el estrés baja de forma pasajera. Si los problemas de memoria alteran tu vida normal, consulta con un médico: los juegos y los tests no lo sustituyen.",
          },
        ],
      },
      {
        id: "ejercicios",
        h2: "Ejercicios: siente los límites de tu «escritorio»",
        blocks: [
          {
            t: "p",
            text: "Los ejercicios no remodelan el cerebro, pero te dejan notar lo pequeño que es ese escritorio y entrenan la concentración. Cada uno dura unos minutos.",
          },
          {
            t: "ul",
            items: [
              "**Números al revés:** ver una serie de cifras y escribirla al revés. En el [test de memoria](/tests-mentales/test-de-memoria), elige el modo «al revés».",
              "**Posiciones en la cuadrícula:** recordar qué casillas se iluminaron y en qué orden. Es justo lo que hace el modo de cuadrícula del mismo test, y en la misma idea se basa el juego «Matriz Mental» de la app Brainura.",
              "**Objeto invisible:** en el juego «La mosca» sigues movimientos en tu imaginación, sin verlos.",
              "**Mantener una regla frente a la interferencia:** en el [test de Stroop](/tests-mentales/test-de-stroop) tienes que decir el color mientras la palabra se empeña en que la leas.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es, en pocas palabras?",
        a: "Una libreta de notas mental: las pocas cosas que tienes ahora mismo en la cabeza para usarlas, como un número que estás sumando o el camino que estás siguiendo.",
      },
      {
        q: "¿La memoria de trabajo es lo mismo que la memoria a corto plazo?",
        a: "No del todo. La memoria a corto plazo retiene la información un momento; la de trabajo la retiene y te permite operar con ella. Muchos investigadores consideran la memoria a corto plazo una parte de la memoria de trabajo.",
      },
      {
        q: "¿Cuántos elementos caben en ella?",
        a: "En la mayoría de los adultos, unas cuatro unidades con sentido si no se permite repetir por dentro ni agrupar. La vieja cifra de «siete más o menos dos» se queda alta.",
      },
      {
        q: "¿Cómo sé si tengo una buena memoria de trabajo?",
        a: "Lo más sencillo es la tarea de «números al revés» de nuestro test de memoria gratuito: compara tu resultado con lo habitual en adultos. Un test es una medida tosca, pero da una idea.",
      },
      {
        q: "¿Se puede entrenar?",
        a: "En tareas concretas, sí: con práctica el resultado sube. Que aumente la inteligencia o el rendimiento escolar, los metaanálisis apenas lo encuentran.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/tests-mentales/test-de-memoria", title: "Test de memoria", body: "Números, números al revés y cuadrícula: descubre tu amplitud de memoria." },
      { href: "/articulos/como-mejorar-la-memoria", title: "Cómo mejorar la memoria", body: "Lo que de verdad muestran los estudios sobre entrenamiento cerebral." },
      { href: "/articulos/tecnica-pomodoro", title: "Técnica Pomodoro", body: "Temporizador y bloques de trabajo concentrado: menos cambios de tarea." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Efecto Dunning-Kruger ─────────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efecto-dunning-kruger",
    name: "Efecto Dunning-Kruger",
    blurb: "Por qué los principiantes suelen confiar demasiado en sí mismos y por qué algunos investigadores creen que el efecto es un espejismo estadístico.",
    title: "Efecto Dunning-Kruger: qué es, la curva y sus críticas",
    description:
      "El efecto Dunning-Kruger explicado: el estudio de 1999, la gráfica real frente al «pico de la estupidez», las críticas y un minitest para ponerte a prueba.",
    h1: "Efecto Dunning-Kruger: qué significa y si existe de verdad",
    cluster: "efecto Dunning-Kruger · qué es el efecto Dunning-Kruger · exceso de confianza · autoevaluación y competencia",
    lead:
      "El efecto Dunning-Kruger describe la observación de que las personas que peor lo hacen en una tarea tienden a sobrestimar su resultado, y las mejores, a subestimarlo un poco. David Dunning y Justin Kruger lo describieron en un estudio de 1999, y es a la vez muy famoso y muy discutido.",
    takeaways: [
      "En pocas palabras: **cuanto menos sabes de algo, más te cuesta notar lo poco que sabes**, porque un desempeño solo se puede juzgar con la misma habilidad con la que se logra.",
      "En el estudio de 1999, el cuarto inferior llegó de media al **percentil 12**, pero se situó a sí mismo hacia el **62**.",
      "La curva popular del «**pico de la estupidez**» y el «valle de la desesperación» **no sale del estudio**. La gráfica real es más sencilla.",
      "Algunos investigadores creen que el efecto es **en gran parte un artefacto estadístico**; otros encuentran un efecto real, pero menor. En algo coinciden: casi siempre se exagera.",
      "Prueba el [minitest de abajo](#minitest): primero calcula tu resultado y después compara.",
    ],
    sections: [
      {
        id: "que-es",
        h2: "¿Qué es el efecto Dunning-Kruger? Explicado de forma sencilla",
        blocks: [
          {
            t: "p",
            text: "Dicho de forma sencilla, es un **sesgo cognitivo de la autoevaluación**, una forma particular de exceso de confianza. Quien carece de una habilidad no pocas veces sitúa su resultado por encima de la media. Los autores lo explicaron con una «doble carga»: el conocimiento que hace falta para hacer bien una tarea es el mismo que hace falta para darse cuenta de que se está haciendo mal.",
          },
          {
            t: "p",
            text: "No va de la inteligencia en general ni de que «los tontos se creen listos». Todos somos principiantes en la mayoría de las cosas. El efecto describe cómo cualquiera puede equivocarse sobre sí mismo allí donde tiene poca experiencia. Más abajo verás también qué se puede hacer al respecto en la práctica.",
          },
          {
            t: "quote",
            text: "La ignorancia engendra confianza con más frecuencia que el conocimiento.",
            cite: "Charles Darwin, «El origen del hombre» (1871): con esta frase empieza el artículo de Kruger y Dunning",
          },
          { t: "h3", text: "Ejemplos del día a día" },
          {
            t: "ul",
            items: [
              "**Quien acaba de aprender a conducir** se siente bastante seguro al volante a las pocas semanas: todavía no ha vivido las situaciones que le demostrarían lo contrario.",
              "**Quien empieza en el ajedrez** gana a sus amigos y espera triunfar en el club, donde descubre cuánto no veía.",
              "**En el primer mes en un trabajo**, el propio informe parece excelente; la compañera con experiencia ve huecos que el recién llegado simplemente no podía notar.",
              "**La otra cara:** a los expertos una tarea les parece fácil para todos, así que se sitúan solo un poco por encima de la media.",
            ],
          },
        ],
      },
      {
        id: "estudio",
        h2: "De dónde viene: el estudio de 1999",
        blocks: [
          {
            t: "p",
            text: "Justin Kruger y David Dunning, de la Universidad Cornell, publicaron en 1999 el artículo «Unskilled and Unaware of It» («Incompetentes y sin saberlo»). En cuatro estudios, estudiantes universitarios hicieron pruebas de **humor, lógica y gramática inglesa** y después estimaron lo bien que les había ido en comparación con los demás.",
          },
          {
            t: "p",
            text: "Dunning contó que la idea le vino de una noticia de 1995: un atracador de bancos se había untado la cara con jugo de limón, convencido de que así sería invisible para las cámaras. La historia es llamativa, pero el estudio trata de estudiantes corrientes y pruebas corrientes.",
          },
          {
            t: "bars",
            title: "El cuarto inferior en Kruger y Dunning (1999)",
            unit: "percentil",
            items: [
              { label: "Su resultado real", value: 12 },
              { label: "Dónde se veían", value: 62, highlight: true },
            ],
            note: "Media de los estudios, como en el resumen del artículo. Los mejores, en cambio, subestimaron ligeramente su posición.",
          },
          {
            t: "p",
            text: "En uno de los experimentos, un breve entrenamiento en lógica mejoró en los participantes más flojos tanto el resultado como la precisión de su autoevaluación. Es el argumento principal de los autores de que la sobrestimación venía de la falta de habilidad y no del deseo de quedar bien.",
          },
        ],
      },
      {
        id: "curva",
        h2: "La curva de Dunning-Kruger: la gráfica real y el «pico de la estupidez»",
        blocks: [
          {
            t: "p",
            text: "Si buscas la curva de Dunning-Kruger, verás una línea llamativa: la confianza se dispara hasta el «pico de la estupidez», se hunde en el «valle de la desesperación» y sube despacio hacia la maestría. Es una imagen bonita sobre el aprendizaje, pero **el estudio encontró otra cosa**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "El estudio mostró que la confianza primero sube en picado y luego se desploma.",
                fact: "A cada persona se la midió una sola vez. La gráfica muestra dos líneas sobre cuatro grupos de competencia: el resultado real sube con fuerza y la autoevaluación, apenas. Las líneas se cruzan; no hay pico ni valle.",
              },
              {
                myth: "Los principiantes se creen mejores que los expertos.",
                fact: "Los más flojos se situaban por encima de la media, pero aun así por debajo de donde se situaban los más fuertes.",
              },
              {
                myth: "El efecto demuestra que las personas seguras de sí mismas son incompetentes.",
                fact: "Describe una tendencia en grupos, no una regla para personas concretas. Muchas personas seguras son competentes, y muchos principiantes son modestos.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dos líneas sobre cuatro cuartiles: el percentil real sube con fuerza de unos 12 a 86 y la autoevaluación, apenas, de unos 60 a 75",
            caption: "La forma de la gráfica original: resultado real y autoevaluación por cuartos de competencia.",
            brief: "Тот же график, что в EN, с испанскими подписями: ось X — «Cuarto inferior», «2.º», «3.º», «Cuarto superior»; линии «Resultado real» и «Autoevaluación». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existe",
        h2: "¿Existe de verdad el efecto Dunning-Kruger?",
        blocks: [
          {
            t: "p",
            text: "Es la pregunta más importante, y la respuesta honesta es: **en parte, y es menor de lo que suele contarse**.",
          },
          { t: "h3", text: "El argumento de que «es sobre todo estadística»" },
          {
            t: "p",
            text: "En 2016 y 2017, Edward Nuhfer y sus colegas sustituyeron las autoevaluaciones reales por **números aleatorios**. Dibujado igual que en 1999, el puro ruido daba una imagen muy parecida: el grupo de abajo «sobrestima» y el de arriba «subestima». Bastan dos fenómenos corrientes: la regresión a la media (los resultados extremos son en parte azar) y la costumbre de la mayoría de situarse un poco por encima de la media.",
          },
          {
            t: "p",
            text: "En 2020, Gilles Gignac y Marcin Zajenkowski pusieron a prueba la hipótesis con métodos que evitan esa trampa, usando datos de tests de inteligencia. Su conclusión: el efecto es **en su mayor parte** un artefacto, y la parte real, como mucho, pequeña.",
          },
          { t: "h3", text: "El argumento de que «algo real queda»" },
          {
            t: "p",
            text: "En 2021, Rachel Jansen, Anna Rafferty y Tom Griffiths reunieron datos nuevos de pruebas de gramática y lógica y construyeron un modelo que tiene en cuenta el ruido y la costumbre de «estoy por encima de la media». Esas dos razones no bastaban: los más flojos, además, **tenían menos en cuenta las pistas** sobre cómo les había ido.",
          },
          {
            t: "compare",
            good: {
              title: "Lo que se confirma",
              items: [
                "En general, las personas calculan con poca precisión su propio resultado.",
                "En los más flojos, la autoevaluación es de media demasiado alta.",
                "La retroalimentación y el aprendizaje hacen más precisa la autoevaluación.",
              ],
            },
            bad: {
              title: "Lo que no",
              items: [
                "La llamativa curva del «pico de la estupidez».",
                "Que los menos capaces sean los más seguros de sí mismos.",
                "Ponerle una etiqueta a una persona concreta.",
              ],
            },
          },
        ],
      },
      {
        id: "minitest",
        h2: "Evalúa tus propias habilidades: un minitest",
        blocks: [
          {
            t: "p",
            text: "Un efecto de grupo no se puede reproducir en una sola persona, pero sí sentir la idea central: la impresión de «me ha salido bien» no es lo mismo que el resultado. Haz tu estimación antes de ver la primera pregunta.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "en-el-trabajo",
        h2: "La autoevaluación en el trabajo: cómo no caer en la trampa",
        blocks: [
          {
            t: "p",
            text: "¿Cómo no confundir seguridad con competencia? En las entrevistas y en el trabajo solemos buscar el efecto Dunning-Kruger en los demás, pero es más útil buscarlo en uno mismo. La autoevaluación de un candidato o de un empleado conviene contrastarla con una tarea práctica, más que con lo seguro que parece: la seguridad y la habilidad están menos relacionadas de lo que parece.",
          },
          {
            t: "steps",
            items: [
              { title: "Contrasta con algo externo", text: "Notas, plazos, una segunda opinión. La sensación de seguridad es un dato, pero no una prueba." },
              { title: "Pide comentarios concretos", text: "«¿Qué cambiarías?» da más que «¿Qué tal, estuvo bien?»." },
              { title: "Primero lo básico, luego el juicio", text: "Ya un breve entrenamiento en lógica hizo más precisa la autoevaluación de los participantes de 1999." },
              { title: "Piensa también en la trampa contraria", text: "Las personas capaces a menudo se subestiman. Sentirse un impostor pese a los buenos resultados es el síndrome del impostor, otro fenómeno distinto." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Es solo uno de los puntos ciegos del pensamiento. Otro lo notarás en el [test de Stroop](/tests-mentales/test-de-stroop): conocer el truco no impide que la palabra te frene.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué significa el efecto Dunning-Kruger, en pocas palabras?",
        a: "Quien todavía sabe poco de algo tiende a sobrestimarse, también porque los errores solo se notan con la misma habilidad con la que se evitan.",
      },
      {
        q: "¿El efecto Dunning-Kruger es lo mismo que el exceso de confianza?",
        a: "Es una forma particular de él: la tendencia de las personas con poca experiencia en algo a sobrestimar su habilidad. Es una tendencia en grupos, no un diagnóstico ni un motivo para poner etiquetas.",
      },
      {
        q: "¿Existe de verdad el efecto Dunning-Kruger?",
        a: "En parte. Las simulaciones muestran que la imagen clásica sale en gran medida del ruido estadístico y de la costumbre de situarse por encima de la media. Algunos estudios, aun así, encuentran en los más flojos un efecto real más pequeño.",
      },
      {
        q: "¿Existe el «pico de la estupidez»?",
        a: "No. Es una ilustración popular, no un resultado del estudio de 1999: a cada persona se la midió una sola vez, y la gráfica no tiene ni pico ni valle.",
      },
      {
        q: "¿Qué se puede hacer contra el efecto?",
        a: "Contrastar la sensación de «me salió bien» con un resultado objetivo, pedir comentarios concretos y aprender lo básico antes de juzgar el propio trabajo.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/tests-mentales/test-de-stroop", title: "Test de Stroop", body: "Cómo la lectura automática se impone a la intención." },
      { href: "/articulos/como-mejorar-la-memoria", title: "Cómo mejorar la memoria", body: "Otra creencia popular frente a los datos." },
      { href: "/articulos/memoria-de-trabajo", title: "Memoria de trabajo", body: "La pequeña libreta de notas por la que pasa cada pensamiento." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Técnica Pomodoro ─────────────────────────────
  {
    key: "pomodoro-technique",
    slug: "tecnica-pomodoro",
    name: "Técnica Pomodoro",
    blurb: "Temporizador Pomodoro online gratis y cómo funciona la técnica: pasos, estudio e investigación sobre las pausas.",
    title: "Técnica Pomodoro: temporizador online y cómo funciona",
    description:
      "Temporizador Pomodoro gratis y sin registro: 25 minutos de trabajo, 5 de descanso y uno largo cada cuatro rondas. Cómo funciona la técnica y para quién no.",
    h1: "Técnica Pomodoro y temporizador Pomodoro",
    cluster: "técnica Pomodoro · método Pomodoro · temporizador Pomodoro · qué es y cómo funciona · contra la procrastinación · para estudiar",
    lead:
      "Pulsa «Empezar» y trabaja 25 minutos en una sola cosa. Cuando suene el temporizador, descansa 5 minutos. Tras cuatro rondas, el descanso es más largo. Esa es toda la técnica Pomodoro; el temporizador de abajo lleva la cuenta por ti, gratis y sin registro.",
    tool: "pomodoro-timer",
    takeaways: [
      "La **técnica** divide el trabajo en **bloques de 25 minutos** («pomodoros») con **descansos de 5 minutos** y un **descanso de 15–30 minutos** cada cuatro.",
      "La inventó **Francesco Cirillo** a finales de los años 80: de estudiante, cronometraba su estudio con un temporizador de cocina con forma de tomate, *pomodoro* en italiano.",
      "Funciona sobre todo así: cuesta menos empezar, la atención se protege mejor de las distracciones y los descansos llegan antes del agotamiento.",
      "Hay pocos estudios directos sobre la técnica en sí, pero la investigación sobre las pausas respalda la idea: los descansos cortos y planificados ayudan a mantener la atención y a cansarse menos.",
      "25 minutos son un punto de partida, no una regla. La duración se cambia en los ajustes del temporizador.",
    ],
    sections: [
      {
        id: "que-es",
        h2: "¿Qué es la técnica Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "¿Qué es y cómo funciona? El método Pomodoro es una **técnica de gestión del tiempo** basada en bloques cortos de trabajo concentrado con temporizador. En lugar de un vago «todo el día con el informe», haces una sola promesa: 25 minutos, y solo esta tarea.",
          },
          {
            t: "steps",
            items: [
              { title: "Elige una tarea", text: "Decide para qué es este pomodoro. Una sola cosa, lo bastante pequeña para empezar ya." },
              { title: "Trabaja 25 minutos", text: "Pon en marcha el temporizador y no te distraigas hasta que suene. Si se te ocurre otra cosa, apúntala y vuelve a la tarea." },
              { title: "Descansa 5 minutos", text: "Levántate, estírate, mira por la ventana, bebe agua. Si puedes, lejos de la pantalla." },
              { title: "Cada cuatro pomodoros, un descanso largo", text: "De 15 a 30 minutos. Después, una ronda nueva." },
            ],
          },
          { t: "h3", text: "¿Por qué «tomate»?" },
          {
            t: "p",
            text: "Francesco Cirillo inventó el método a finales de los años 80, cuando era estudiante en Italia. Para obligarse a estudiar, ponía en marcha un temporizador de cocina con forma de tomate (**pomodoro** en italiano) y se prometía no distraerse hasta que sonara. El nombre se quedó en el método y en cada bloque de 25 minutos.",
          },
        ],
      },
      {
        id: "temporizador",
        h2: "Cómo usar el temporizador Pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Empezar / Pausa** pone en marcha el bloque actual. El tiempo también aparece en la pestaña del navegador, así que puedes pasar a la ventana de trabajo.",
              "**Saltar** pasa al bloque siguiente y **Reiniciar** vuelve a empezar el actual.",
              "En los **Ajustes** cambias la duración del trabajo, del descanso corto y del largo, y el número de pomodoros hasta el descanso largo.",
              "Al terminar un bloque suena una señal suave. Los puntos bajo el reloj muestran la posición en la ronda, y el contador, los pomodoros de hoy.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "La pestaña puede quedarse en segundo plano: el temporizador calcula a partir de la hora de finalización, no a base de ticks, así que no se atrasa aunque la pestaña esté oculta.",
          },
        ],
      },
      {
        id: "por-que-funciona",
        h2: "Por qué funciona la técnica Pomodoro",
        blocks: [
          {
            t: "p",
            text: "Hay sorprendentemente pocos estudios sobre la técnica en sí. Pero cada una de sus partes ataca un problema conocido de la atención, y por eso se considera a menudo un remedio sencillo contra la procrastinación.",
          },
          {
            t: "table",
            head: ["Problema", "Qué hace el método"],
            rows: [
              ["Cuesta empezar una tarea grande", "25 minutos son una promesa pequeña y concreta; empezar cuesta menos que «terminar el informe»."],
              ["Distracciones constantes", "Lo que distrae se apunta para después en lugar de hacerse al momento: la atención se queda en una sola tarea."],
              ["La atención decae a la larga", "Los descansos llegan según el plan, antes de que estés agotado, no después."],
              ["Cambiar de tarea", "Una tarea por pomodoro: menos cambios costosos. Cada uno obliga a la [memoria de trabajo](/articulos/memoria-de-trabajo) a volver a cargar la tarea."],
              ["El tiempo se escapa sin darte cuenta", "El número de pomodoros muestra cuánto duran de verdad las cosas, y eso facilita planificar."],
            ],
          },
          { t: "h3", text: "Lo que dice la investigación sobre las pausas" },
          {
            t: "p",
            text: "En un estudio de 2011, Atsunori Ariga y Alejandro Lleras dieron a un grupo de personas una tarea monótona de 50 minutos que exigía atención constante. Normalmente, en un tramo así el rendimiento cae. En quienes cambiaban dos veces por sesión, brevemente, a otra tarea, **no cayó**. La explicación de los autores: una pausa breve permite al cerebro «reiniciar» el objetivo, y la atención no se desgasta.",
          },
          {
            t: "p",
            text: "En un estudio de 2023, Felicitas Biwer y sus colegas compararon **pausas fijas**, como en el Pomodoro, con pausas que los estudiantes hacían cuando querían. Con las pausas fijas, los estudiantes dijeron sentir **menos cansancio y más concentración y motivación**, y avanzaron más o menos lo mismo.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Así que los datos respaldan la idea general, descansos cortos y regulares, no las cifras exactas. En el minuto 25 no pasa nada mágico.",
          },
        ],
      },
      {
        id: "para-estudiar",
        h2: "Estudiar con la técnica Pomodoro",
        blocks: [
          {
            t: "p",
            text: "¿Cómo se estudia con Pomodoro? Los primeros en probar el método fueron estudiantes, y encaja bien con el estudio: muchas horas sentado, todo distrae y lo más difícil es empezar. No prometemos «estudiar el doble de rápido»: la técnica no acelera la comprensión, pero ayuda a empezar más a menudo y a dispersarse menos.",
          },
          {
            t: "ul",
            items: [
              "**Planifica en pomodoros:** «dos pomodoros para el tema tres y uno para ejercicios» se cumple mejor que «repasar biología».",
              "**Al menos un pomodoro para ponerte a prueba.** Responder preguntas de memoria ayuda más a recordar que releer.",
              "**En el descanso, descansa de verdad.** El scroll en el teléfono también es trabajo para el cerebro; un paseo corto o un vaso de agua «reinician» mejor.",
              "**Reparte los pomodoros de una asignatura en varios días**, en lugar de meterlos todos en una tarde.",
              "**El teléfono, en otra habitación** durante esos 25 minutos. La regla más sencilla contra las distracciones que funciona.",
            ],
          },
        ],
      },
      {
        id: "en-el-trabajo",
        h2: "La técnica Pomodoro en el trabajo",
        blocks: [
          {
            t: "p",
            text: "En el trabajo, el enemigo principal son las interrupciones: mensajes, llamadas, «solo una pregunta rápida». Un pomodoro en marcha es un motivo legítimo para contestar un poco más tarde.",
          },
          {
            t: "compare",
            good: {
              title: "Encaja bien con",
              items: [
                "Textos, código, análisis, diseño: trabajo profundo en una sola tarea.",
                "Las cosas que vas dejando para después.",
                "Pequeñas tareas en bloque: un pomodoro para todo el correo.",
              ],
            },
            bad: {
              title: "No encaja con",
              items: [
                "Personas cuyo trabajo consiste en atender interrupciones (soporte, guardias).",
                "Trabajo profundo que fluye durante una hora o más: quizá te venga mejor un bloque más largo.",
                "Reuniones y trabajo en equipo.",
              ],
            },
          },
          {
            t: "p",
            text: "¿Pomodoro o bloques de tiempo en el calendario? Una cosa no excluye la otra. Los bloques fijan **qué** va en cada parte del día; los pomodoros, **cómo** trabajas dentro de un bloque.",
          },
        ],
      },
      {
        id: "errores",
        h2: "Errores frecuentes y cómo adaptar la técnica",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Tienen que ser exactamente 25 minutos.", fact: "25/5 es el estándar de Cirillo. A mucha gente le va mejor 50/10 o 15/3. Lo importante es un bloque fijo y un descanso de verdad." },
              { myth: "Saltarse el descanso ahorra tiempo.", fact: "Los descansos forman parte del método. Sin ellos, la atención se derrite ya en la segunda hora." },
              { myth: "Un pomodoro interrumpido cuenta igual.", fact: "En el método original, un pomodoro interrumpido no cuenta: se empieza de nuevo. El contador muestra el tiempo real de concentración." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "A veces se pregunta si este enfoque ayuda con el TDAH. A mucha gente le resultan cómodos los bloques con temporizador, pero las dudas sobre el TDAH es mejor hablarlas con un profesional.",
          },
          {
            t: "cta",
            href: "/tests-mentales/tabla-de-schulte",
            title: "Calienta la atención",
            text: "Un minuto con la tabla de Schulte es una buena forma de entrar en modo de trabajo antes del primer pomodoro.",
            button: "Ir a la tabla de Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Por qué justo 25 minutos?",
        a: "Así lo fijó Francesco Cirillo: lo bastante largo para avanzar y lo bastante corto para empezar con facilidad. No hay estudios que digan que 25 minutos sean lo óptimo: adapta la duración a ti.",
      },
      {
        q: "¿Qué hago en el descanso de 5 minutos?",
        a: "Lo que recupere la atención: levantarte, estirarte, dar unos pasos, beber agua, mirar a lo lejos. No compensa empezar otra tarea ni sumergirte en los mensajes.",
      },
      {
        q: "¿Qué hago si me interrumpen en mitad de un pomodoro?",
        a: "Si puede esperar, apúntalo y vuelve a la tarea. Si no, detén el pomodoro, ocúpate del asunto y empieza uno nuevo.",
      },
      {
        q: "¿Hay estudios sobre esta técnica?",
        a: "Directos, pocos. La investigación sobre las pausas respalda su base: los descansos cortos y planificados ayudan a mantener la atención y a cansarse menos.",
      },
      {
        q: "¿Este temporizador Pomodoro funciona sin internet?",
        a: "Sí. Con la página abierta, funciona en la pestaña del navegador y sin cuenta. Los ajustes y el contador del día se quedan solo en tu navegador.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/tests-mentales/tabla-de-schulte", title: "Tabla de Schulte", body: "Encuentra los números en orden sin apartar la vista del centro." },
      { href: "/juegos-mentales/test-de-bourdon", title: "Test de Bourdon", body: "Encontrar y contar símbolos: el clásico de la atención sostenida." },
      { href: "/articulos/memoria-de-trabajo", title: "Memoria de trabajo", body: "Por qué cambiar de tarea se come la atención." },
    ],
    published: "2026-11-30",
  },
];
