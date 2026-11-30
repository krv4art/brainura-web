// Artículos en español (30.11.2026): «Lectura rápida», «Cómo mejorar la memoria», «Velocidad de lectura promedio».
// Núcleos — docs/growth/seo/pages/learn/<key>.es.md. Principio: la respuesta en las dos primeras frases del lead y en
// el bloque «Lo esencial»; después, escalones de profundidad. Hechos y fuentes como EN/DE.
// 🔒 Norma de lectura: el español tiene norma propia en IReST — 218 palabras/min en voz alta, 18–35 años.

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
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const ES_ARTICLES: Article[] = [
  // ───────────────────────────── Lectura rápida ─────────────────────────────
  {
    key: "speed-reading",
    slug: "lectura-rapida",
    name: "Lectura rápida",
    blurb: "¿Funciona la lectura rápida, qué dice la investigación y cómo se lee de verdad más rápido?",
    title: "Lectura rápida: ¿funciona? Lo que dice la ciencia",
    description:
      "Lectura rápida: qué dice la investigación sobre sus técnicas y cómo leer más rápido sin entender menos. Con una tabla de técnicas y los mitos más comunes.",
    h1: "Lectura rápida: lo que de verdad funciona",
    cluster: "lectura rápida · cómo leer más rápido · técnicas de lectura rápida · lectura veloz",
    lead:
      "La lectura rápida funciona solo hasta cierto punto: con práctica lees algo más rápido, pero leer varias veces más rápido solo se consigue a costa de la comprensión. Aquí tienes, en corto, por qué pasa, qué técnicas de lectura rápida han puesto a prueba los investigadores y qué ayuda de verdad a leer más rápido.",
    takeaways: [
      "Los ojos no se deslizan por la línea: **saltan y se detienen**; se lee durante las pausas, que duran cada una alrededor de un cuarto de segundo.",
      "Solo ves con nitidez una ventana pequeña, unas **14–15 letras** a la derecha del punto de fijación. Ningún ejercicio la amplía de forma apreciable.",
      "A una velocidad muy por encima de la normal **cae la comprensión**: es la conclusión principal de una gran revisión de 2016.",
      "Lo que ayuda de verdad es poco espectacular: leer más, ampliar el vocabulario y los conocimientos, leer en diagonal a propósito y quitar distracciones.",
    ],
    sections: [
      {
        id: "como-se-lee",
        h2: "Cómo se lee en realidad",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "dura una pausa normal de la mirada: es entonces cuando lees" },
              { value: "7–9", label: "letras mide un salto típico de los ojos en inglés" },
              { value: "14–15", label: "letras a la derecha distingue el ojo con nitidez" },
            ],
          },
          {
            t: "p",
            text: "Los ojos avanzan por la línea a saltos rápidos, las **sacadas**, y se detienen en **fijaciones**. Durante un salto apenas percibimos nada; se lee en las pausas. Un lector con práctica hace varias fijaciones por segundo.",
          },
          {
            t: "figure",
            id: "sacadas-y-fijaciones",
            alt: "Esquema de los movimientos de los ojos a lo largo de una línea: fijaciones como puntos, sacadas como flechas y una regresión hacia atrás",
            caption: "Fijaciones (puntos) y sacadas (flechas) sobre una línea de texto. De vez en cuando la mirada salta atrás: es una regresión.",
            brief: "Схема 16:9: строка испанского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-испански: fijación, sacada, regresión.",
          },
          {
            t: "p",
            text: "En cada fijación solo una zona pequeña se ve nítida: unas 14–15 letras a la derecha del punto de fijación y algunas a la izquierda. Más allá, las palabras están demasiado borrosas para reconocerlas. Ese límite del ojo es la razón principal por la que las grandes promesas de la lectura rápida chocan contra un muro.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Alrededor del 10–15 % de los movimientos de los ojos al leer van **hacia atrás**. Estas regresiones suelen aparecer cuando algo no se entendió. Forman parte del trabajo de comprender y no son un mal hábito del que haya que librarse.",
          },
        ],
      },
      {
        id: "tecnicas",
        h2: "Técnicas de lectura rápida y lo que dice la investigación",
        blocks: [
          {
            t: "p",
            text: "En 2016, un grupo de destacados investigadores de la lectura revisó a fondo las promesas de la lectura rápida, también llamada lectura veloz, y de los cursos que la enseñan. Así salieron paradas las técnicas más populares.",
          },
          {
            t: "table",
            head: ["Técnica", "Qué promete", "Qué muestra la investigación"],
            rows: [
              ["**Leer con el dedo o un puntero**", "Los ojos avanzan sin atascarse", "Ayuda a mantener el ritmo y la atención. No hay pruebas de que así se lea varias veces más rápido con plena comprensión."],
              ["**Leer la línea entera de una vez**", "Aprovechar la visión periférica y abarcar más", "La ventana nítida abarca unas 15 letras. Las palabras de fuera no se pueden reconocer: «verlas» no es leerlas."],
              ["**Apagar la voz interior**", "La subvocalización frena", "El habla interior parece ayudar a comprender, sobre todo en textos difíciles."],
              ["**Apps de «palabra a palabra»** (RSVP)", "Sin movimientos de ojos innecesarios", "Quitan la posibilidad de volver atrás, y la comprensión de los textos difíciles baja."],
              ["**Leer en diagonal**", "Leer solo lo importante", "Una estrategia legítima, siempre que tengas claro que cambias detalles por velocidad."],
            ],
          },
          {
            t: "compare",
            good: { title: "Supera la prueba", items: ["Leer en diagonal cuando solo necesitas la idea", "Un puntero para mantener la atención en la página", "Echar antes un vistazo a los títulos"] },
            bad: { title: "No la supera", items: ["El triple de rápido con la misma comprensión", "Entrenarse para «ver» la página entera de golpe", "Apagar la voz interior"] },
          },
        ],
      },
      {
        id: "que-ayuda",
        h2: "Cómo leer más rápido: lo que ayuda de verdad",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lee más y más variado", text: "Los buenos lectores son rápidos sobre todo porque reconocen las palabras al instante. Eso viene de haberlas visto muchas veces." },
              { title: "Amplía tu vocabulario", text: "Cada palabra desconocida es una pequeña parada. Menos paradas, lectura más rápida." },
              { title: "Gana conocimientos sobre el tema", text: "Los temas conocidos se leen más rápido y se entienden mejor: hay menos novedades que procesar." },
              { title: "Echa un vistazo antes de leer", text: "Mira los títulos, el primer párrafo y la conclusión. Quien sabe adónde va el texto lee con más facilidad." },
              { title: "Lee en diagonal a propósito", text: "Para muchos textos del día a día, leer en diagonal es justo lo adecuado. Lo importante es saber con honestidad que lo estás haciendo." },
              { title: "Quita distracciones", text: "Releer porque la atención se fue cuesta más de lo que ahorra cualquier técnica de ojos." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Compara el «antes» y el «después» por velocidad **y** comprensión a la vez: toma un texto de la misma dificultad, cronométrate, calcula las palabras por minuto y resume lo leído. Repítelo tras un mes de lectura regular.",
          },
        ],
      },
      {
        id: "tablas-de-schulte",
        h2: "Las tablas de Schulte y otros ejercicios",
        blocks: [
          {
            t: "p",
            text: "Las tablas de Schulte y otros ejercicios online parecidos forman parte de muchos cursos de lectura rápida. Son un calentamiento agradable y medible para la atención, y en la tabla de verdad te vuelves más rápido. Pero los datos no muestran que eso haga más rápida la lectura con plena comprensión. Así que practícalas por el gusto de practicar.",
          },
          {
            t: "cta",
            href: "/tests-mentales/tabla-de-schulte",
            title: "Tabla de Schulte online",
            text: "Encuentra los números del 1 al 25 en orden lo más rápido que puedas. Tablas de 3×3 a 7×7.",
            button: "Jugar",
          },
        ],
      },
      {
        id: "mitos",
        h2: "Mito o realidad",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Con la lectura rápida se leen 1000 palabras por minuto entendiendo lo mismo.", fact: "La comprensión cae cuando la velocidad está muy por encima de la normal. A velocidades muy altas, es leer en diagonal." },
              { myth: "Volver a una línea anterior es un mal hábito.", fact: "Las regresiones son una parte normal de la lectura: ayudan a corregir malentendidos." },
              { myth: "Las apps que muestran las palabras una a una son el camino más rápido para leer mejor.", fact: "Quitan la posibilidad de volver atrás, y los textos difíciles se entienden peor." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "¿Qué es la lectura rápida?", a: "Un conjunto de técnicas que prometen aumentar mucho la velocidad de lectura: puntero, abarcar líneas enteras, renunciar a la voz interior y mostrar las palabras de una en una. Los cursos prometen multiplicar la velocidad." },
      { q: "¿Funciona la lectura rápida?", a: "Leer algo más rápido con práctica es posible. Pero multiplicar la velocidad normal manteniendo la comprensión no lo es: los estudios muestran que a velocidades muy altas la gente solo lee en diagonal." },
      { q: "¿Lectura rápida y lectura veloz son lo mismo?", a: "Sí, son dos nombres para lo mismo. También se habla de «fotolectura», un método que promete aún más y que los estudios no respaldan." },
      { q: "¿Qué técnicas de lectura rápida existen?", a: "Puntero, lectura en diagonal y abarcar líneas enteras, suprimir la voz interior, mostrar palabra a palabra (RSVP) y echar un vistazo previo. De todas ellas, solo dirigir la atención a propósito y leer en diagonal cuando basta con la idea se sostienen de verdad." },
      { q: "¿Debería dejar de leer con la voz interior?", a: "Los estudios muestran que la voz interior ayuda a comprender, sobre todo en textos difíciles. Quien la suprime suele pagarlo con comprensión." },
      { q: "¿Qué resultado es realista?", a: "Leer con comodidad en la parte alta del rango normal y con plena comprensión. La lectura regular y un vocabulario amplio llevan ahí a la mayoría de la gente con el tiempo." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/tests-mentales/tabla-de-schulte", title: "Tabla de Schulte online", body: "El ejercicio de atención favorito de los cursos de lectura rápida." },
      { href: "/tests-mentales/test-de-velocidad-de-lectura", title: "Test de velocidad de lectura", body: "Cuántas palabras por minuto lees, con prueba de comprensión." },
      { href: "/articulos/como-mejorar-la-memoria", title: "Cómo mejorar la memoria", body: "Qué funciona y qué no, según la investigación." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Cómo mejorar la memoria ─────────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "como-mejorar-la-memoria",
    name: "Cómo mejorar la memoria",
    blurb: "Qué confirma la investigación, si los juegos mentales ayudan y qué hábitos funcionan mejor.",
    title: "Cómo mejorar la memoria: qué funciona y qué no",
    description:
      "Cómo mejorar la memoria: lo que confirma la investigación (sueño, autoevaluación, repaso espaciado, ejercicio) y si los juegos mentales ayudan a la memoria.",
    h1: "Cómo mejorar la memoria: qué funciona y qué no",
    cluster: "cómo mejorar la memoria · ejercicios para la memoria · entrenar la memoria",
    lead:
      "Para mejorar la memoria, lo que mejor funciona es dormir bien, ponerte a prueba en lugar de releer, repasar de forma espaciada y moverte con regularidad. Los juegos mentales te hacen mejor en el propio juego, pero su efecto sobre la memoria del día a día es débil.",
    takeaways: [
      "El **sueño** consolida los recuerdos; dormir poco empeora de forma fiable la atención y el aprendizaje.",
      "La **autoevaluación** (recordar en lugar de releer) aporta más a la memoria que volver a leer.",
      "El **repaso espaciado** a lo largo de varios días gana a estudiar todo de una sentada.",
      "El **ejercicio aeróbico** se asocia a una mejor memoria en las personas mayores.",
      "Los **juegos mentales** mejoran de forma fiable el resultado en el juego, pero apenas influyen en la memoria cotidiana: tres grandes fuentes coinciden.",
    ],
    sections: [
      {
        id: "que-funciona",
        h2: "Cómo mejorar la memoria: lo que está demostrado",
        blocks: [
          {
            t: "table",
            head: ["Hábito", "Por qué ayuda", "Cómo empezar"],
            rows: [
              ["**Sueño**", "Buena parte de la consolidación de los recuerdos ocurre mientras dormimos; dormir poco empeora la atención y el aprendizaje", "Acostarte a la misma hora, sobre todo antes de los días en que tienes que estudiar"],
              ["**Autoevaluación**", "Recuperar la información beneficia más a la memoria que releerla", "Después de leer, cierra el libro y escribe lo que recuerdas"],
              ["**Repaso espaciado**", "Repasar a lo largo de varios días funciona mejor que estudiar todo en una sesión", "Repasa el material al día siguiente, a los pocos días y a la semana"],
              ["**Ejercicio**", "El ejercicio aeróbico se asocia en las personas mayores a una mejor memoria y a un hipocampo más grande", "Caminar a buen paso la mayoría de los días de la semana"],
            ],
          },
          {
            t: "p",
            text: "Los contactos sociales y aprender habilidades realmente nuevas, como un idioma o un instrumento, también se asocian con los años a una mejor salud cognitiva.",
          },
        ],
      },
      {
        id: "juegos",
        h2: "Juegos mentales para la memoria: ¿ayudan?",
        blocks: [
          { t: "p", text: "Los investigadores distinguen dos tipos de mejora. La diferencia entre ellos es toda la historia del entrenamiento cerebral." },
          {
            t: "compare",
            good: { title: "Transferencia cercana: fiable", items: ["Una puntuación más alta en el juego entrenado", "Mejores resultados en tareas muy parecidas", "Visible al cabo de días o semanas"] },
            bad: { title: "Transferencia lejana: pocos datos", items: ["Recordar nombres y citas", "Seguir una conversación larga", "La inteligencia y el día a día en general"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "adultos entrenaron 6 semanas en línea (2010)" },
              { value: "2832", label: "personas mayores seguidas durante 10 años (ACTIVE)" },
              { value: "2016", label: "gran revisión de los datos sobre entrenamiento cerebral" },
            ],
          },
          {
            t: "table",
            head: ["Estudio", "Qué se hizo", "Qué salió"],
            rows: [
              ["**Owen y cols., 2010** (Nature)", "11 430 adultos entrenaron en línea durante seis semanas memoria, razonamiento y atención", "Progresos en las tareas entrenadas; en los tests no entrenados, casi ninguna mejora, ni siquiera en los parecidos"],
              ["**ACTIVE**, 10 años de seguimiento (2014)", "2832 personas de más de 65 años recibieron entrenamiento de memoria, razonamiento o velocidad de procesamiento", "La ganancia en razonamiento y velocidad se mantuvo; en el grupo de memoria desapareció. Todos los grupos dijeron tener menos dificultades en el día a día (autoinforme)"],
              ["**Simons y cols., 2016** (revisión)", "Psicólogos revisaron los estudios en los que se apoyan las empresas de entrenamiento cerebral", "Muchos datos de progreso en las tareas entrenadas, menos en las afines y casi ninguno en las habilidades del día a día"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "En 2016, además, la Comisión Federal de Comercio de EE. UU. (FTC) llegó a un acuerdo con una empresa de entrenamiento cerebral por promesas publicitarias que consideró sin fundamento. Las grandes promesas sobre la memoria, las notas o frenar el envejecimiento son motivo de escepticismo.",
          },
        ],
      },
      {
        id: "ejercicios",
        h2: "Ejercicios para la memoria en cinco minutos al día",
        blocks: [
          { t: "p", text: "Entrenar la memoria en cinco minutos al día: combina los juegos mentales con lo que respaldan los datos. Un plan diario sencillo." },
          {
            t: "steps",
            items: [
              { title: "Calienta con un juego (2 min)", text: "Elige lo que te divierta: un acertijo, el juego de parejas o la tabla de Schulte." },
              { title: "Recuerda algo real (2 min)", text: "Escribe sin mirar notas tres cosas que aprendiste ayer. Eso es la autoevaluación." },
              { title: "Planifica el repaso (1 min)", text: "Anota qué repasarás dentro de unos días: así funcionan los intervalos." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Si te preocupa tu memoria",
            text: "Los juegos no sustituyen una visita al médico. Si te preocupan cambios en tu memoria o en la de alguien cercano, consulta con un médico: allí hay pruebas validadas.",
          },
        ],
      },
      {
        id: "para-que-jugar",
        h2: "Entonces, ¿para qué jugar?",
        blocks: [
          { t: "p", text: "Un juego corto cada día puede ser un buen hábito por sí mismo. Solo elígelo por las razones correctas." },
          {
            t: "ul",
            items: [
              "**Cinco minutos de atención de verdad.** Sin notificaciones, una sola tarea.",
              "**Progreso visible.** Mejorar en lo que practicas da gusto, y es un progreso real en esa habilidad.",
              "**Un termómetro diario.** Los resultados varían con la falta de sueño, el estrés y la hora del día, y eso dice algo de ti.",
              "**Disfrutar.** Un acertijo que te gusta es mejor que un scroll infinito.",
            ],
          },
          {
            t: "p",
            text: "Brainura es una app de entrenamiento y entretenimiento: decimos que los juegos entrenan las tareas en las que se basan y no prometemos detectar, tratar ni prevenir nada.",
          },
        ],
      },
    ],
    faq: [
      { q: "¿Los juegos mentales ayudan a mejorar la memoria?", a: "Mejoran de forma fiable tu resultado en los propios juegos y en tareas muy parecidas. Apenas hay datos de que mejoren la memoria en el día a día." },
      { q: "¿Qué ayuda a mejorar la memoria?", a: "Dormir bien, ponerte a prueba en lugar de releer, el repaso espaciado y la actividad física y social están mejor respaldados que los juegos por sí solos." },
      { q: "¿Cómo puedo entrenar la memoria?", a: "Combina varios hábitos: sueño regular, recordar cada día sin ayudas lo aprendido, repasar a los pocos días y caminar u otro ejercicio aeróbico. El efecto se acumula con las semanas." },
      { q: "¿Cómo entreno la memoria visual?", a: "Entrenar una tarea concreta, como el juego de parejas o recordar dónde están los objetos, mejora justo esa tarea. Para que lo note el día a día, suma técnicas conscientes: poner en palabras lo que ves e imaginar una escena." },
      { q: "¿Cuánto tiempo al día hay que dedicar a los juegos mentales?", a: "Bastan unos minutos. Las sesiones cortas y regulares son más fáciles de mantener; las largas traen más cansancio que beneficio." },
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
      { href: "/tests-mentales/test-de-memoria", title: "Test de memoria online", body: "La amplitud de tu memoria a corto plazo y de trabajo en dos minutos." },
      { href: "/articulos/lectura-rapida", title: "Lectura rápida", body: "Lo que de verdad aporta la lectura rápida." },
      { href: "/juegos-mentales/juego-2048", title: "Juego 2048", body: "Un acertijo tranquilo y sin cronómetro." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Velocidad de lectura promedio ─────────────────────────────
  {
    key: "average-reading-speed",
    slug: "velocidad-de-lectura-promedio",
    name: "Velocidad de lectura promedio",
    blurb: "Cuántas palabras por minuto lee un adulto y de qué depende.",
    title: "Velocidad de lectura promedio: palabras por minuto",
    description:
      "Velocidad de lectura promedio de un adulto en español: qué dicen los estudios, cuántas páginas por hora son y qué pensar de las «1000 palabras por minuto».",
    h1: "Velocidad de lectura promedio: cuántas palabras por minuto lee un adulto",
    cluster: "velocidad de lectura promedio · palabras por minuto · velocidad lectora de un adulto",
    lead:
      "La velocidad de lectura promedio de un adulto que lee en voz alta en español es de **218 palabras por minuto**: es lo que leyeron las personas de 18 a 35 años en el estudio internacional IReST. En silencio, la mayoría lee más rápido. Aquí verás de dónde salen las cifras, cuánto tardan los textos habituales y qué pensar de las «1000 palabras por minuto».",
    takeaways: [
      "El español tiene una norma propia, medida con rigor: **218 palabras por minuto** en voz alta, adultos de 18 a 35 años (IReST, 2012).",
      "En inglés son 228 en voz alta, una cifra muy cercana: el español es de los idiomas que más palabras por minuto dan, en buena parte porque sus palabras son **cortas**.",
      "En silencio se lee más rápido. Para el inglés hay una gran revisión: **238** palabras por minuto en silencio. Las cifras no se trasladan tal cual de un idioma a otro.",
      "Leer mucho más rápido que la norma es leer en diagonal: la velocidad se paga con comprensión.",
      "Tu propia cifra la sabrás con el [test de velocidad de lectura](/tests-mentales/test-de-velocidad-de-lectura), en unos dos minutos.",
    ],
    sections: [
      {
        id: "cifras",
        h2: "La velocidad de lectura promedio en cifras",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "218", label: "palabras por minuto: español, en voz alta" },
              { value: "228", label: "palabras por minuto: inglés, en voz alta" },
              { value: "17", label: "idiomas medidos igual (IReST)" },
              { value: "238", label: "palabras por minuto: inglés, en silencio (revisión de 2019)" },
            ],
          },
          {
            t: "p",
            text: "Las cifras proceden del **estudio IReST** (Trauzettel-Klosinski y Dietz, 2012): hablantes nativos de 17 idiomas leyeron en voz alta textos divulgativos de la misma dificultad, cada uno en su lengua. Es la comparación más limpia de normas de lectura entre idiomas, y el español figura en ella con su propio texto y sus propios lectores.",
          },
          {
            t: "bars",
            title: "Lectura en voz alta, adultos de 18 a 35 años",
            unit: "palabras/min",
            items: [
              { label: "Español", value: 218, highlight: true },
              { label: "Inglés", value: 228 },
              { label: "Francés", value: 195 },
              { label: "Italiano", value: 188 },
              { label: "Portugués", value: 181 },
              { label: "Alemán", value: 179 },
            ],
            note: "Fuente: IReST (2012), tabla 2. La diferencia entre idiomas se debe en gran parte a la longitud de las palabras, no a la «velocidad» de los lectores.",
          },
          {
            t: "callout",
            kind: "note",
            title: "¿Por qué «en voz alta»?",
            text: "La lectura en voz alta se mide de forma más sencilla y honesta: se oye que de verdad se leyó cada palabra. En silencio se lee más rápido. Para el inglés existe una norma de **238 palabras por minuto** en silencio (revisión de Brysbaert, 2019, 190 estudios); para el español no hay una revisión igual de grande.",
          },
        ],
      },
      {
        id: "paginas-por-hora",
        h2: "Cuántas páginas por hora son",
        blocks: [
          {
            t: "p",
            text: "Las palabras por minuto son abstractas. Esto es lo que significan para textos habituales. Una página de un libro de bolsillo normal tiene unas 250–300 palabras, aunque la densidad depende mucho de la edición.",
          },
          {
            t: "table",
            caption: "Tiempo de lectura a dos velocidades",
            head: ["Texto", "Palabras", "200 palabras/min", "250 palabras/min"],
            rows: [
              ["Página de un libro", "≈ 250", "≈ 1 min 15 s", "≈ 1 min"],
              ["Noticia", "≈ 700", "≈ 3,5 min", "≈ 3 min"],
              ["Reportaje largo de revista", "≈ 4500", "≈ 22 min", "≈ 18 min"],
              ["Novela corta", "≈ 50 000", "≈ 4 h 10 min", "≈ 3 h 20 min"],
              ["Novela gruesa", "≈ 120 000", "≈ 10 h", "≈ 8 h"],
            ],
            note: "Cuenta sencilla: palabras ÷ palabras por minuto. En la vida real hay pausas, relecturas y pasajes difíciles.",
          },
          {
            t: "p",
            text: "A un ritmo medio salen unas **45–60 páginas por hora** de un libro normal. Un libro técnico difícil reduce fácilmente esa cifra a la mitad, y es normal: no es señal de leer despacio.",
          },
        ],
      },
      {
        id: "objetivo",
        h2: "La velocidad de lectura depende de para qué lees",
        blocks: [
          { t: "p", text: "No existe una única velocidad de lectura. La misma persona lee de formas muy distintas según la tarea. Ningún modo está mal: son herramientas diferentes." },
          {
            t: "table",
            head: ["Tipo de lectura", "Velocidad", "Qué aporta"],
            rows: [
              ["**Estudiar**: leer para recordar", "Más lenta de lo habitual", "Detalles, relaciones, recuerdo duradero"],
              ["**Lectura normal** con comprensión", "Tu ritmo habitual", "Comprensión completa del texto"],
              ["**Leer en diagonal**: títulos, primeras frases, palabras clave", "Mucho más rápida", "La idea principal; se pierden detalles"],
              ["**Buscar** un dato o un nombre", "La más rápida", "Una respuesta y poco más"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Decide antes: ¿estudio, leo o leo en diagonal? Elegir a propósito es la forma más sencilla de tardar menos sin perder lo importante.",
          },
        ],
      },
      {
        id: "factores",
        h2: "Qué acelera y qué frena la lectura",
        blocks: [
          {
            t: "ul",
            items: [
              "**El texto.** Un tema conocido, palabras frecuentes y frases cortas se leen rápido; los textos técnicos, las frases largas y las palabras nuevas frenan a cualquiera.",
              "**Vocabulario y práctica.** Quien lee mucho reconoce más palabras al instante, y la lectura fluida se basa justo en ese reconocimiento inmediato.",
              "**Conocimientos sobre el tema.** Cuanto más sabes, menos novedades hay en el texto y más rápido avanzas.",
              "**Atención.** Buena parte de la «lectura lenta» es releer después de que la mente se fue a otra parte.",
              "**El idioma.** Las palabras del español son más cortas en promedio que las del alemán o el finés, y abundan las palabras breves como «de», «la» o «en». Por eso, con la misma habilidad, el español da más «palabras por minuto».",
              "**Pantalla o papel.** En velocidad la diferencia suele ser pequeña, pero la comprensión de textos informativos largos suele ser algo mejor en papel, sobre todo con prisa.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Ilustración de los factores que cambian la velocidad de lectura: dificultad del texto, vocabulario y atención",
            caption: "La velocidad de lectura la cambian sobre todo el texto y lo familiar que te resulta, no los ojos.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-испански.",
          },
        ],
      },
      {
        id: "mitos",
        h2: "Mitos sobre la velocidad de lectura",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Un adulto normal lee 300 palabras por minuto o más.", fact: "Incluso para el inglés, la mejor estimación de lectura en silencio ronda las 238 palabras por minuto. En voz alta, en español, son 218." },
              { myth: "Con entrenamiento, cualquiera puede leer 1000 palabras por minuto con plena comprensión.", fact: "La investigación sobre la lectura encuentra una compensación: muy por encima del ritmo normal, la comprensión cae. Las velocidades muy altas son leer en diagonal." },
              { myth: "Pronunciar las palabras por dentro es un mal hábito.", fact: "El habla interior parece ayudar a comprender, sobre todo en textos difíciles. Quien la suprime suele pagarlo con comprensión." },
            ],
          },
          { t: "p", text: "Las técnicas de lectura rápida, una a una, las analizamos en el artículo sobre [lectura rápida](/articulos/lectura-rapida)." },
        ],
      },
      {
        id: "medir",
        h2: "Cómo medir tu velocidad de lectura",
        blocks: [
          {
            t: "cta",
            href: "/tests-mentales/test-de-velocidad-de-lectura",
            title: "La forma rápida: nuestro test de lectura",
            text: "Un texto corto en español, un cronómetro invisible y tres preguntas: la velocidad solo cuenta junto con la comprensión.",
            button: "Hacer el test",
          },
          { t: "h3", text: "O a mano, con cualquier libro" },
          {
            t: "steps",
            items: [
              { title: "Toma prosa normal", text: "Una página de una novela o de un ensayo que no conozcas. Nada de libros de texto ni de poesía." },
              { title: "Cuenta las palabras", text: "Cuenta las palabras de tres líneas completas, saca la media y multiplícala por el número de líneas de la página." },
              { title: "Lee un minuto", text: "Pon un temporizador y lee a tu ritmo habitual, como si quisieras recordar el contenido." },
              { title: "Calcula", text: "Palabras leídas ÷ minutos = tus palabras por minuto." },
              { title: "Compruébate", text: "Resume lo leído en dos frases. Velocidad sin comprensión no es velocidad de lectura." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "¿Cuántas palabras por minuto debería leer un adulto?", a: "«Debería» no es la palabra: las normas para adultos describen una media, no una obligación. En voz alta, los adultos de 18 a 35 años leen textos en español a una media de 218 palabras por minuto; en silencio, más rápido. Una buena velocidad es aquella con la que entiendes y recuerdas lo que lees." },
      { q: "¿Cuántas páginas se leen en una hora?", a: "A un ritmo medio, unas 45–60 páginas de un libro normal, según la densidad de la página y la dificultad del texto." },
      { q: "¿Qué cambia en los niños?", a: "Las tablas de velocidad lectora del colegio se refieren a niños, lectura en voz alta y evaluación en clase. Suben de curso en curso y no tienen nada que ver con las normas de los adultos." },
      { q: "¿Se puede aumentar la velocidad de lectura?", a: "Leer más, ampliar el vocabulario y leer sobre temas conocidos hacen la lectura más rápida y fácil. Las técnicas que prometen triplicarla suelen convertir la lectura en leer en diagonal." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/tests-mentales/test-de-velocidad-de-lectura", title: "Test de velocidad de lectura", body: "Tus palabras por minuto, con prueba de comprensión." },
      { href: "/articulos/lectura-rapida", title: "Lectura rápida", body: "Lo que los movimientos de los ojos revelan sobre leer rápido." },
      { href: "/juegos-mentales/lectura-en-espejo", title: "Lectura en espejo", body: "Lee un texto reflejado y responde una pregunta sobre él." },
    ],
    published: "2026-11-30",
  },
];
