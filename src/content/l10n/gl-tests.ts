// Páxinas de tests en galego (gl.brainura.app, 27.12.2026): 4 tests, sen test de velocidade lectora (non hai norma IReST para o galego).
// Núcleo — docs/growth/seo/pages/tests/<key>.gl.md, estado — STATUS_gl.md (repo da app).
// Frases de busca: Google Keyword Planner, España, 27.12.2026 (semantics_gl.md).
// Mesmos feitos e fontes ca o EN. Tratamento de «ti» (coma na app), norma RAG, comiñas «…», sen «¿ ¡».

import type { TestPageContent } from "./index";

const U = "2026-12-27";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const GL_TESTS: TestPageContent[] = [
  // ───────────────────────── Test de memoria ─────────────────────────
  {
    key: "memory-test",
    slug: "test-de-memoria",
    name: "Test de memoria",
    blurb: "Repite cifras en orde, ao revés ou unha secuencia de celas. Descobre a túa amplitude de memoria.",
    title: "Test de memoria en liña: memoria a curto prazo",
    description:
      "Test de memoria gratuíto en liña: lembra cifras en orde, ao revés ou as celas dunha grade e descobre a amplitude da túa memoria a curto prazo.",
    h1: "Test de memoria en liña",
    lead:
      "Cantas cifras podes reter na cabeza? Este test de memoria móstrache unha secuencia, ti repítela, e a seguinte ten un elemento máis. Escolle cifras en orde, cifras ao revés (unha proba de memoria de traballo) ou unha secuencia de celas nunha grade, é dicir, memoria visual.",
    sections: [
      {
        id: "que-mide",
        h2: "Que mide este test de memoria",
        blocks: [
          {
            t: "p",
            text: "Mide a túa **amplitude de memoria**: a secuencia máis longa que repites sen erros xusto despois de vela. As tarefas de amplitude están entre as máis antigas da psicoloxía: repetir cifras forma parte de moitos tests cognitivos estandarizados, e a versión da grade procede da idea dos bloques de Corsi.",
          },
          {
            t: "table",
            head: ["Modo", "Que pon a proba", "Amplitude habitual en adultos"],
            rows: [
              ["**Cifras**", "Memoria a curto prazo: reter e repetir cifras", "unhas 6–8 cifras"],
              ["**Cifras ao revés**", "Memoria de traballo: reter e inverter a orde", "unhas 4–6 cifras"],
              ["**Secuencia de celas**", "Memoria visual de lugares e da súa orde", "unhas 5–7 celas"],
            ],
          },
        ],
      },
      {
        id: "pasos",
        h2: "Como funciona a proba",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Escolle o modo", text: "Cifras, cifras ao revés ou grade, e preme «Comezar»." },
              { title: "Observa", text: "As cifras aparecen unha tras outra; na grade, as celas ilumínanse en orde." },
              { title: "Repite", text: "Escribe as cifras (no modo inverso, empeza polo final) ou toca as celas na mesma orde." },
              { title: "Secuencia máis longa", text: "Cada resposta correcta engade un elemento. Fallaches? Tes un segundo intento coa mesma lonxitude." },
              { title: "A túa amplitude", text: "Dous erros seguidos rematan a proba. O resultado é a secuencia máis longa que repetiches sen erros." },
            ],
          },
        ],
      },
      {
        id: "resultado",
        h2: "Que significa o teu resultado",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "estimación clásica de Miller para cifras en orde" },
              { value: "3–5", label: "unidades á vez segundo estudos posteriores" },
              { value: "5–6", label: "bloques no test de Corsi en adultos sans" },
            ],
          },
          {
            t: "p",
            text: "Durante décadas, a referencia foi o «sete, máis ou menos dous» de George Miller, e é certo que a maioría dos adultos repiten 6–8 cifras en orde. A investigación posterior mostrou que o límite real está máis preto das **3–5 unidades**: chegamos a sete porque repetimos as cifras mentalmente e as agrupamos. Un teléfono como «612 345 678» lembrámolo por grupos.",
          },
          {
            t: "p",
            text: "A amplitude inversa adoita ser de un a tres elementos máis curta: inverter a orde ocupa parte da capacidade. A amplitude visual na grade é algo menor ca a de cifras.",
          },
          {
            t: "callout",
            kind: "note",
            text: "En liña, os resultados varían máis ca no laboratorio: inflúen as distraccións, o tamaño da pantalla e a escritura. O máis útil é o teu propio patrón, por exemplo se che vai mellor pola mañá ou despois de durmir ben.",
          },
        ],
      },
      {
        id: "curto-prazo",
        h2: "Memoria a curto prazo: como lembrar secuencias longas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Agrupa", text: "Xunta as cifras de dúas en dúas ou de tres en tres segundo aparecen. Seis cifras convértense en tres números de dúas cifras, coma nun teléfono." },
              { title: "Repite mentalmente", text: "Repetir con ritmo dentro da cabeza mantén fresca a secuencia ata que respondes." },
              { title: "Na grade, mira a forma", text: "En lugar de ir cela por cela, segue o camiño que debuxan: unha liña, un ziguezague, unha esquina." },
              { title: "No modo inverso, dálle a volta de seguida", text: "Pon cada cifra nova diante das que xa tes: ao final, a secuencia invertida xa está feita." },
            ],
          },
          {
            t: "p",
            text: "A diferenza entre a memoria a curto prazo e a [memoria de traballo](/artigos/memoria-de-traballo) explicámola nun artigo á parte. Aquí abonda con saber que o modo «cifras en orde» pon a proba a memoria a curto prazo, e o modo «ao revés» tamén pide procesar.",
          },
        ],
      },
      {
        id: "adestrar",
        h2: "Pódese adestrar o resultado?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cifras: amplitude dun estudante tras máis de 200 horas de práctica" },
              { value: "≈ 6", label: "letras: a súa amplitude de letras non cambiou" },
            ],
          },
          {
            t: "p",
            text: "Nun estudo famoso, un estudante convertía os grupos de cifras en tempos de carreira que coñecía ben. A súa amplitude de cifras medrou moitísimo, pero a de letras quedou igual. Os estudos sobre adestramento cerebral debuxan o mesmo cadro: o progreso é real, **pero sobre todo na tarefa que adestras**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Hai unha proba para a memoria fotográfica.",
                fact: "Case non hai datos convincentes de memoria fotográfica real en adultos. As persoas cunha memoria excepcional usan case sempre técnicas adestradas.",
              },
            ],
          },
          {
            t: "p",
            text: "Para a atención, proba a [táboa de Schulte](/tests-cognitivos/taboa-de-schulte); como xestionas as interferencias amósacho o [test de Stroop](/tests-cognitivos/test-de-stroop). Que lle axuda de verdade á memoria contámolo no artigo [como mellorar a memoria](/artigos/como-mellorar-a-memoria). E se queres máis retos, a aplicación Brainura ten 28 xogos curtos.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Cal é un bo resultado nun test de memoria?",
        a: "A maioría dos adultos repiten 6–8 cifras en orde e 4–6 ao revés. Na grade, normalmente 5–7 celas. O resultado depende do sono, do estrés e da concentración: fai a proba unhas cantas veces e fíxate no teu nivel habitual, non nun só intento.",
      },
      {
        q: "Que diferenza hai entre memoria a curto prazo e memoria de traballo?",
        a: "A memoria a curto prazo retén información uns segundos, por exemplo un teléfono que che acaban de dicir. A memoria de traballo permite ademais manexala: invertela, combinala, calcular. Repetir cifras en orde é memoria a curto prazo; ao revés, memoria de traballo.",
      },
      {
        q: "É unha proba de alzhéimer ou de demencia?",
        a: "Non. É un exercicio breve por curiosidade e para practicar, non unha proba médica, e un mal resultado un día concreto case non significa nada. Se che preocupan cambios na túa memoria ou na dunha persoa próxima, fálao cun médico: ten ferramentas validadas para iso.",
      },
      {
        q: "Existe unha proba de memoria fotográfica?",
        a: "En esencia, non: case non hai probas de memoria fotográfica real en adultos. As imaxes moi vivas (memoria eidética) describíronse nuns poucos nenos, pero practicamente non en adultos. As persoas con memoria excepcional apóianse en técnicas adestradas, non nunha «cámara na cabeza».",
      },
      {
        q: "Pódese ampliar a amplitude de memoria?",
        a: "Con práctica e estratexias, si, pero sobre todo para o material adestrado. Nun estudo famoso, un estudante pasou dunhas 7 cifras a 80 en máis de 200 horas convertendo os grupos de cifras en tempos de carreira, pero con letras quedou nas 6 habituais.",
      },
      {
        q: "Por que as cifras son máis doadas de lembrar ca a grade?",
        a: "As cifras repítense facilmente na cabeza. Os puntos dunha grade custa convertelos en palabras, así que dependen máis da memoria visoespacial. Moita xente é claramente máis forte nunha das dúas cousas.",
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
      title: "Adestra a memoria uns minutos ao día",
      body: "Brainura ten xogos de memoria como «Parellas de cartas» e «Matriz de memoria» que medran contigo, e 26 xogos curtos máis para a atención, a velocidade e a lóxica. Sen anuncios.",
    },
    updated: U,
  },

  // ───────────────────────── Test de Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-de-stroop",
    name: "Test de Stroop",
    blurb: "Escolle a cor da tinta, non a palabra. Mide o teu efecto Stroop.",
    title: "Test de Stroop en liña: mide o teu efecto Stroop",
    description:
      "Test de Stroop en liña e en galego: escolle a cor da tinta, non a palabra. O teu efecto Stroop en milisegundos e por que aquí a lectura estorba.",
    h1: "Test de Stroop en liña",
    lead:
      "Os nomes das cores están escritos con tinta de cores. Fai clic na **cor da tinta**, non no que les. Parece doado ata que a palabra e a cor empezan a contradicirse. Unha rolda dura arredor dun minuto.",
    sections: [
      {
        id: "como-funciona",
        h2: "Como funciona o test de Stroop: palabra e cor",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "palabras, unha tras outra" },
              { value: "4", label: "cores: vermello, verde, azul, amarelo" },
              { value: "½", label: "das palabras coincide coa súa cor" },
            ],
          },
          {
            t: "p",
            text: "Na metade das palabras, o significado e a cor coinciden (**coincidentes**); na outra metade, non (**non coincidentes**). Fai clic no botón da cor da tinta ou preme 1, 2, 3 ou 4 no teclado.",
          },
          {
            t: "table",
            caption: "O teu resultado",
            head: ["Indicador", "Que significa"],
            rows: [
              ["Coincidentes", "Tempo medio para as palabras que coinciden"],
              ["Non coincidentes", "Tempo medio para as palabras en conflito"],
              ["**Efecto Stroop**", "A diferenza: o prezo da interferencia"],
              ["Precisión", "Porcentaxe de respostas correctas; no tempo só contan as correctas"],
            ],
          },
        ],
      },
      {
        id: "exemplo",
        h2: "Como ler o resultado: un exemplo",
        blocks: [
          {
            t: "table",
            caption: "Exemplo (cifras inventadas)",
            head: ["Indicador", "Cifra", "Que significa"],
            rows: [
              ["Coincidentes", "640 ms", "Rápido: a palabra e a cor din o mesmo"],
              ["Non coincidentes", "780 ms", "Máis lento: a palabra estorba"],
              ["**Efecto Stroop**", "140 ms", "780 − 640: o prezo da interferencia"],
              ["Precisión", "96 %", "Case sen erros: os tempos son comparables"],
            ],
            note: "Exemplo inventado para explicalo. Os teus valores dependen do dispositivo, da hora e do cansazo: compara só os teus intentos.",
          },
          {
            t: "callout",
            kind: "note",
            text: "A proba non mide a intelixencia nin fai ningún diagnóstico. Só mostra ata que punto a lectura automática che interfire nesta tarefa.",
          },
        ],
      },
      {
        id: "efecto",
        h2: "Por que custa tanto: o efecto Stroop",
        blocks: [
          {
            t: "p",
            text: "Quen le con soltura faino de maneira automática: non podes mirar unha palabra coñecida sen lela. Nomear unha cor, en cambio, é un paso deliberado. Cando as dúas vías levan a respostas distintas, a palabra lida compite coa cor que tes que dicir, e resolver ese conflito leva tempo. É o que pasa cando ves a palabra «VERMELLO» escrita en azul.",
          },
          {
            t: "table",
            head: ["Explicación", "Idea"],
            rows: [
              ["**Velocidade de procesamento**", "A palabra procésase máis rápido ca a cor e chega primeiro"],
              ["**Automaticidade**", "Ler pide menos atención ca nomear cores: ocorre só"],
              ["**Modelos actuais**", "Combinan as dúas ideas: a vía máis forte e máis practicada interfire ata que a atención a frea"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "O experimento orixinal de 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "palabras nunha tarxeta no experimento de Stroop" },
              { value: "≈ 74 %", label: "máis tempo con conflito ca con cadrados de cores" },
              { value: "≈ 400", label: "estudos sobre o efecto na revisión de 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop comparou a rapidez coa que os participantes nomeaban a cor da tinta de palabras en conflito e a cor de simples cadrados. Ler as palabras en voz alta, en cambio, case non se vía afectado pola cor da tinta. Esta **asimetría** é o corazón do efecto: o proceso automático interfire no controlado, pero non ao revés.",
          },
        ],
      },
      {
        id: "usos",
        h2: "Para que serve a tarefa de Stroop",
        blocks: [
          {
            t: "p",
            text: "A tarefa de Stroop pon a proba a capacidade de frear un hábito forte e converteuse nunha medida estándar da **inhibición**, unha das funcións executivas principais, xunto coa memoria de traballo e a flexibilidade cognitiva. As súas variantes úsanse para estudar:",
          },
          { t: "ul", items: ["a atención", "o envellecemento", "o cansazo", "o bilingüismo"] },
          {
            t: "callout",
            kind: "warning",
            text: "Os especialistas usan versións estandarizadas dentro dunha avaliación máis ampla e con normas propias. Unha proba en liña non avalía nada, pero é un xeito concreto de ver como funciona a túa atención.",
          },
        ],
      },
      {
        id: "variantes",
        h2: "Variantes da tarefa de Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Tarefa"],
            rows: [
              ["**Emocional**", "Nomea a cor de palabras con carga emocional; o atraso mostra que atrapa a atención"],
              ["**Numérica**", "Escolle o número fisicamente máis grande cando o número maior está impreso con letra máis pequena"],
              ["**Espacial**", "Responde á dirección dunha frecha ou á palabra «ESQUERDA» no lado equivocado"],
              ["**Inversa**", "Le a palabra e ignora a cor: moito máis doado, a mesma asimetría ca no orixinal"],
            ],
          },
        ],
      },
      {
        id: "mellorar",
        h2: "Como mellorar o resultado",
        blocks: [
          {
            t: "p",
            text: "Coa práctica, a diferenza entre palabras coincidentes e non coincidentes adoita reducirse. A moita xente axúdanlle dous trucos:",
          },
          {
            t: "ul",
            items: [
              "**Desenfoca un pouco a vista**, para ver unha mancha de cor e non unha palabra.",
              "**Di a cor mentalmente** antes de que a palabra se che coe no pensamento.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "A velocidade e a precisión tiran en direccións distintas, así que vixía as dúas. Un efecto Stroop pequeno con moitos erros non é o mellor resultado.",
          },
          {
            t: "p",
            text: "Para a busca visual, proba a [táboa de Schulte](/tests-cognitivos/taboa-de-schulte); para a rapidez pura, o [test de reflexos](/tests-cognitivos/tempo-de-reaccion). Na aplicación Brainura, o xogo «Test de Stroop» é un dos 28 xogos curtos con niveis que se adaptan a ti; outro clásico da atención é o «Test de Bourdon».",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Que é o efecto Stroop?",
        a: "O atraso que aparece cando o significado dunha palabra e a cor na que está escrita se contradín. Nomear a cor da palabra «VERMELLO» escrita con tinta azul custa máis e leva a máis erros ca cunha palabra que coincide coa súa cor.",
      },
      {
        q: "Que é o test de Stroop?",
        a: "Unha tarefa na que nomeas ou premes a cor da tinta de nomes de cores o máis rápido que podes, sen facer caso do significado. Mide sobre todo a capacidade de frear unha resposta automática (ler) en favor da que se pide (dicir a cor), é dicir, a inhibición, unha das funcións executivas.",
      },
      {
        q: "Cal é un bo resultado?",
        a: "Case todo o mundo responde máis amodo ás palabras en conflito, así que unha diferenza positiva é normal. Unha diferenza pequena cunha precisión alta significa que xestionas ben a interferencia. O resultado varía algo dun intento a outro: compara varios intentos no mesmo dispositivo.",
      },
      {
        q: "Quen descubriu o efecto Stroop?",
        a: "O psicólogo estadounidense John Ridley Stroop publicou o seu experimento clásico en 1935, na súa tese de doutoramento. Xa se sabía que nomear cores é máis lento ca ler palabras, pero Stroop mostrou canto frean as palabras en conflito o nomeamento das cores.",
      },
      {
        q: "Podo facer a proba se me custa distinguir cores?",
        a: "Podes intentalo, pero se unha das catro cores che custa distinguila, o resultado medirá a túa visión das cores e non o efecto Stroop. Por se axuda, os nomes das cores están escritos nos botóns.",
      },
      {
        q: "É unha proba médica ou diagnóstica?",
        a: "Non. Os especialistas usan versións estandarizadas da tarefa de Stroop dentro dunha avaliación máis ampla. Esta versión en liña é por curiosidade e para practicar, e o resultado non di nada da túa saúde.",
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
      title: "Cores contra palabras, cada día",
      body: "O xogo «Test de Stroop» da aplicación Brainura faise máis difícil pouco a pouco, ao teu ritmo, e agárdante 27 xogos curtos máis para a memoria, a atención e a lóxica. Sen anuncios.",
    },
    updated: U,
  },

  // ───────────────────────── Tempo de reacción ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "tempo-de-reaccion",
    name: "Test de reflexos",
    blurb: "Toca cando a zona se poña verde. Cinco intentos, media en milisegundos.",
    title: "Tempo de reacción: test de reflexos en liña",
    description:
      "Mide o teu tempo de reacción en milisegundos cun test de reflexos gratuíto: fai clic cando a zona se poña verde. Que é normal e que inflúe.",
    h1: "Tempo de reacción: test de reflexos en liña",
    lead:
      "Agarda a que a zona se poña verde e fai clic o máis rápido que poidas (ou toca a pantalla, ou preme a barra espazadora). Despois de cinco intentos terás o teu tempo de reacción medio en milisegundos. De balde e sen rexistro.",
    sections: [
      {
        id: "como-funciona",
        h2: "Como funciona o test de reflexos",
        blocks: [
          { t: "p", text: "É unha proba de **reacción simple**: un sinal, unha resposta." },
          {
            t: "steps",
            items: [
              { title: "Comeza", text: "Fai clic na zona: ponse vermella." },
              { title: "Agarda", text: "1,5–4,5 segundos: o momento non se pode adiviñar." },
              { title: "Clic no verde", text: "O reloxo corre cando a zona se pon verde e para co clic, o toque ou a tecla." },
              { title: "Cinco veces", text: "Ves cada tempo, o intento máis rápido e o máis lento, e a media." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Para un resultado honesto, fíxate na **media**, non nun só clic: un clic con sorte non di nada, cinco intentos seguidos compensan o azar. A mellor media gárdase neste navegador.",
          },
        ],
      },
      {
        id: "norma",
        h2: "Tempo de reacción medio dunha persoa: que é normal",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "á luz, no laboratorio" },
              { value: "≈ 160 ms", label: "ao son, no laboratorio" },
              { value: "250–350 ms", label: "habitual en tests de navegador" },
            ],
          },
          {
            t: "p",
            text: "O tempo de reacción mídese desde hai máis de 150 anos. As revisións de estudos de laboratorio dan uns 190 ms á luz e 160 ms ao son en estudantes universitarios, medidos con equipos que case non engaden atraso.",
          },
          {
            t: "p",
            text: "As medicións en liña sempre dan máis. Unha pantalla de 60 Hz debuxa unha imaxe nova só cada 16,7 ms, o navegador precisa un instante para mostrar o verde, e o rato, o teclado e sobre todo as pantallas táctiles engaden o seu propio atraso. Os resultados da mesma persoa en dous dispositivos poden variar 30–60 ms.",
          },
          {
            t: "table",
            head: ["Media nesta proba", "Que adoita significar"],
            rows: [
              ["Menos de 200 ms", "Moi rápido ou un equipo moi rápido (rato con cable, monitor de alta frecuencia)"],
              ["200–250 ms", "Reacción rápida"],
              ["250–350 ms", "Intervalo habitual en tests de navegador"],
              ["Máis de 350 ms", "Máis lento do normal: a miúdo móbil, cansazo ou distraccións"],
            ],
            note: "Orientación, non norma. A proba non substitúe unha consulta médica: o resultado non di nada da túa saúde.",
          },
        ],
      },
      {
        id: "luz-son",
        h2: "Luz ou son: a que reaccionamos máis rápido",
        blocks: [
          {
            t: "p",
            text: "Reaccionamos máis rápido ao son ca á luz: no laboratorio, uns 160 ms fronte a 190 ms. Por iso as probas con sinal sonoro dan sempre cifras mellores ca as visuais, e os resultados de probas distintas non se poden comparar directamente.",
          },
          {
            t: "p",
            text: "Aquí o sinal é visual: a zona cambia de cor. Polo tanto, tamén contan a pantalla, a distancia á que miras e a luz do cuarto. Un sol forte na pantalla do móbil ou unha xanela detrás do monitor poden engadir decenas de milisegundos, porque o ollo tarda máis en notar o cambio de cor. Se queres comparar resultados semana a semana, senta no mesmo sitio, cunha luz parecida e co mesmo dispositivo.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Non é a proba de reflexos do médico",
            text: "Se buscas «test de reflexos», quizais atopes a exploración do reflexo do xeonllo cun marteliño. É outra cousa: un reflexo é unha resposta automática da medula espiñal, mentres que aquí se mide unha reacción consciente a un sinal esperado.",
          },
        ],
      },
      {
        id: "factores",
        h2: "Que inflúe no tempo de reacción",
        blocks: [
          {
            t: "table",
            head: ["Factor", "Efecto"],
            rows: [
              ["**Sono**", "A falta de sono fai as respostas claramente máis lentas e irregulares e provoca lapsos de atención."],
              ["**Idade**", "Unha análise de miles de adultos no Reino Unido mostra que a reacción simple se vai facendo máis lenta coa idade, mentres medran as diferenzas entre persoas."],
              ["**Atención**", "Unha mente que divaga, un móbil que vibra ou unha serie longa comen milisegundos."],
              ["**Quecemento**", "O primeiro intento dunha serie adoita ser o máis lento."],
              ["**Dispositivo**", "Frecuencia de actualización da pantalla, atraso de entrada e carga do navegador."],
            ],
          },
        ],
      },
      {
        id: "simple-eleccion",
        h2: "Reacción simple e reacción de elección",
        blocks: [
          {
            t: "table",
            head: ["Tarefa", "Que ten que facer o cerebro", "Exemplo"],
            rows: [
              ["**Reacción simple**", "Detectar o sinal e dar unha resposta", "Esta proba"],
              ["**Reacción de elección**", "Escoller entre varias respostas: o tempo de decisión medra co número de opcións (lei de Hick, 1952)", "Cada cor ten a súa tecla"],
              ["**Con interferencia**", "Ademais, frear unha resposta automática errónea", "[Test de Stroop](/tests-cognitivos/test-de-stroop)"],
            ],
          },
        ],
      },
      {
        id: "conducir",
        h2: "Reaccionar ao volante e medir con honestidade",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Prepárate", text: "O dedo no botón do rato, na área táctil ou na barra espazadora." },
              { title: "Alivia o ordenador", text: "Pecha as pestanas pesadas e desactiva o aforro de enerxía do portátil." },
              { title: "Quece", text: "Toma a primeira serie como ensaio e conta só as dúas ou tres seguintes." },
              { title: "Compara con honestidade", text: "Só cos teus resultados anteriores no mesmo dispositivo." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "E o tempo de reacción de quen conduce?",
            text: "Para calcular a distancia de freada adóitase supoñer arredor dun segundo. Non contradí os 250 ms desta proba: ao volante primeiro hai que decatarse dun perigo inesperado, recoñecelo, decidir frear e pasar o pé ao pedal. Aquí agardas un só sinal coñecido co dedo a punto.",
          },
        ],
      },
      {
        id: "adestrar",
        h2: "Pódense adestrar os reflexos?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Quen adestra os reflexos nun xogo farao todo máis rápido.",
                fact: "Gañas rapidez na tarefa que adestras. Hai moitas menos probas de que iso pase a habilidades cotiás completamente distintas.",
              },
            ],
          },
          {
            t: "p",
            text: "Unha proba así mostra como estás hoxe, non o que vales. A base sólida das respostas rápidas é durmir ben, facer exercicio con regularidade e ter menos distraccións. Se che gustan estes retos, Brainura ofrece o xogo «Reflexos» e 27 xogos curtos máis para a memoria, a atención, a velocidade e a lóxica; a dificultade adáptase a ti.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Cal é un bo tempo de reacción?",
        a: "Nunha proba de navegador coma esta, unha media de ata 250 ms considérase rápida, pero os resultados de moita xente están entre 250 e 350 ms. O dispositivo engade o seu propio atraso, así que a cifra é máis útil cando comparas os teus resultados coa mesma pantalla e o mesmo rato.",
      },
      {
        q: "Cal é o tempo de reacción medio dunha persoa?",
        a: "En estudos de laboratorio con equipos especiais, a reacción visual simple dun adulto novo é duns 190–250 ms; ao son, normalmente algo máis rápida ca á luz. En tests de navegador os valores son máis altos polo atraso da pantalla e da entrada.",
      },
      {
        q: "Por que reacciono máis amodo no móbil?",
        a: "A pantalla táctil e a propia pantalla do móbil engaden atraso entre o cambio de cor e o rexistro do toque. Os valores máis baixos mediralos nun ordenador cun rato con cable e un monitor de alta frecuencia.",
      },
      {
        q: "A reacción faise máis lenta coa idade?",
        a: "De media, si. Estudos grandes mostran que a reacción simple se vai facendo máis lenta na idade adulta, máis claramente na vellez, pero as diferenzas entre persoas son grandes.",
      },
      {
        q: "Canto tarda en reaccionar quen conduce?",
        a: "Para calcular a distancia de freada adóitase supoñer arredor dun segundo, porque ao volante hai que decatarse do perigo, recoñecelo e pasar o pé ao pedal. Esta proba só mide a reacción simple a un sinal esperado, non a maneira de conducir.",
      },
      {
        q: "Que pasa se fago clic demasiado cedo?",
        a: "O intento non conta e a rolda repítese. A espera ata o verde é aleatoria (1,5–4,5 segundos), así que non paga a pena adiviñar.",
      },
      {
        q: "Por que en atletismo unha reacción de menos de 0,1 segundos é saída nula?",
        a: "Segundo as normas de atletismo, unha resposta ao disparo de saída máis rápida de 0,100 s é saída nula: suponse que unha resposta real ao son non pode ser tan rápida, de maneira que o atleta saíu antes do disparo.",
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
      title: "Adestra os reflexos cada día",
      body: "Na aplicación Brainura agárdante o xogo «Reflexos» e 27 xogos curtos máis para a memoria, a atención e a lóxica. Cinco minutos ao día, sen anuncios.",
    },
    updated: U,
  },

  // ───────────────────────── Táboa de Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "taboa-de-schulte",
    name: "Táboa de Schulte",
    blurb: "Atopa os números do 1 ao 25 en orde. Exercicio clásico de atención e busca visual.",
    title: "Táboa de Schulte en liña: exercicio de atención",
    description:
      "Táboa de Schulte en liña: atopa os números en orde en grades de 3×3 a 7×7 e mide o teu tempo. Plan semanal e consellos de visión periférica.",
    h1: "Táboa de Schulte en liña",
    lead:
      "Atopa os números do 1 ao 25 en orde o máis rápido que poidas: escolle unha grade, preme «Comezar» e toca os números un a un. Os erros contan, pero non paran o reloxo. A táboa de Schulte é un exercicio clásico de atención.",
    sections: [
      {
        id: "que-e",
        h2: "Que é a táboa de Schulte",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "grade clásica, números do 1 ao 25" },
              { value: "3×3 – 7×7", label: "tamaños nesta páxina" },
              { value: "≈ 5 min", label: "ao día abondan" },
            ],
          },
          {
            t: "p",
            text: "Un cadrado con números colocados ao chou: a tarefa é atopalos en orde crecente. Leva o nome do psiquiatra alemán Walter Schulte e nun principio servía para observar a atención: con que rapidez alguén se centra na tarefa, se mantén o ritmo e cando chega o cansazo.",
          },
          {
            t: "p",
            text: "Hoxe úsase sobre todo para adestrar: nos cursos de lectura rápida dise que acostuma o ollo a captar máis dunha soa ollada, e moita xente escóllea como quecemento breve da atención antes de traballar ou estudar.",
          },
        ],
      },
      {
        id: "paso-a-paso",
        h2: "Paso a paso",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Escolle unha grade", text: "Para empezar abonda con 3×3 ou 4×4; a clásica é a de 5×5." },
              { title: "Preme «Comezar»", text: "Aparecen os números e o tempo corre." },
              { title: "Toca en orde", text: "Primeiro o 1, despois o 2, o 3 e así ata o final. Os números atopados esvaécense." },
              { title: "Mira o resultado", text: "No último número o reloxo para e ves o tempo e os erros." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "A vista no centro",
            text: "Nas grades de lado par (4×4, 6×6), un puntiño vermello marca o centro; nas de lado impar, o centro é a cela do medio. Mantén alí a vista e busca o número seguinte coa visión periférica, non mirando cela por cela.",
          },
        ],
      },
      {
        id: "plan-semanal",
        h2: "Como adestrar: un plan semanal sinxelo",
        blocks: [
          {
            t: "table",
            head: ["Días", "Que facer", "Por que"],
            rows: [
              ["1–2", "Dúas ou tres grades de 4×4 con calma", "Coller o ritmo: centro, vista, orde"],
              ["3–4", "Tres grades de 5×5", "O tamaño clásico, a primeira marca"],
              ["5", "Unha de 5×5 e unha de 6×6", "Comprobar que o progreso non é casualidade"],
              ["6–7", "De tres a cinco grades de 5×5 a calquera hora", "Comparar a mañá e a noite"],
            ],
            note: "Un exemplo, non unha norma: a constancia conta máis ca o número de grades.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Erros típicos",
            text: "Perseguir o tempo a custa da precisión, mirar fixamente cada número en vez de usar a visión periférica e seguir xogando cando o cansazo xa estraga o resultado.",
          },
        ],
      },
      {
        id: "vision-periferica",
        h2: "Visión periférica: práctica para baixar o tempo",
        blocks: [
          {
            t: "ul",
            items: [
              "**Relaxa a vista.** Saltar de cela en cela é lento; unha mirada suave no centro axuda a captar os números dos bordos.",
              "**Primeiro mira toda a grade.** Antes de buscar o 1, deixa que os ollos pasen por todas as celas: algunhas posicións quedan soas na memoria.",
              "**Mantén un ritmo regular.** As présas levan a erros e a buscar números que xa atopaches. Primeiro a precisión; a velocidade xa virá.",
              "**Cando sexa doado, colle unha grade maior.** Se o 5×5 che sae só, proba o 6×6 e o 7×7.",
              "**Para mentres o tempo mellora.** De tres a cinco grades abondan; cando o tempo empeza a subir, é o sinal para deixalo.",
            ],
          },
          {
            t: "p",
            text: "Se adestras para a [lectura rápida](/artigos/lectura-rapida), le tamén o que di a ciencia: a visión periférica ten límites que a práctica non move.",
          },
        ],
      },
      {
        id: "vermella-negra",
        h2: "A táboa vermella e negra de Gorbov e outras variantes",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Como funciona", "Que engade"],
            rows: [
              ["**Letras**", "O alfabeto en lugar de números", "Unha orde de busca nova"],
              ["**Ao revés**", "Do 25 ao 1", "Rompe o hábito de contar cara a adiante"],
              ["**Táboa vermella e negra** (Gorbov-Schulte)", "Números de dúas cores: negros en orde crecente, vermellos en orde decrecente, alternando", "Cambiar a atención entre dúas tarefas"],
            ],
          },
          {
            t: "p",
            text: "A táboa vermella e negra de Gorbov considérase bastante máis difícil ca a normal: levas dúas contas á vez na cabeza, e iso xa é un exercicio de atención flexible. Esta variante só ten sentido cando a versión clásica xa che resulta doada.",
          },
        ],
      },
      {
        id: "beneficios",
        h2: "Que dá e que non dá a táboa de Schulte",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Dá",
              items: ["Unha busca de números na grade cada vez máis rápida", "Un quecemento de atención breve e honesto", "A ocasión de ver como o sono e o cansazo afectan á atención"],
            },
            bad: {
              title: "Non dá (segundo os datos actuais)",
              items: ["Ler moito máis rápido coa mesma comprensión", "Máis atención na vida diaria, fóra da grade"],
            },
          },
          {
            t: "p",
            text: "As revisións de estudos sobre a lectura mostran que estes exercicios oculares non ensinan a ler moito máis rápido sen perder comprensión. As revisións sobre o adestramento cerebral atopan que o progreso queda sobre todo na tarefa adestrada. Por iso, toma a grade como un exercicio de atención, non como un atallo cara á lectura rápida.",
          },
          {
            t: "cta",
            href: "/tests-cognitivos/test-de-stroop",
            title: "Outro exercicio de atención",
            text: "Test de Stroop: escolle a cor da tinta, non a palabra, e observa como estorba a lectura automática.",
            button: "Ir ao test",
          },
          {
            t: "p",
            text: "A rapidez pura medirala co [test de reflexos](/tests-cognitivos/tempo-de-reaccion).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Que é a táboa de Schulte?",
        a: "Unha grade cadrada (a clásica é de 5×5) cos números do 1 ao 25 en orde aleatoria. A tarefa é atopalos e sinalalos en orde crecente o máis rápido que poidas. Úsase para adestrar a atención, a busca visual e a visión periférica.",
      },
      {
        q: "Que adestra esta grade?",
        a: "Sobre todo a busca visual e a atención sostida: aprendes a atopar axiña o número que buscas entre outros parecidos. Adoita dicirse que amplía o campo visual, pero non hai probas convincentes. É máis honesto dicir que adestras esta tarefa.",
      },
      {
        q: "Cal é un bo tempo no 5×5?",
        a: "Para a versión en liña non hai unha norma común: o tempo depende do dispositivo, do tamaño da grade e da maneira de tocar. Nas primeiras sesións o resultado adoita mellorar rápido, así que fíxate na túa marca, non na dos demais.",
      },
      {
        q: "Canto hai que adestrar cada día?",
        a: "Abonda con unhas cantas grades, uns 5 minutos ao día. A práctica breve e regular funciona mellor ca unha sesión longa, e cando chega o cansazo, o tempo deixa de mellorar.",
      },
      {
        q: "A grade axuda a ler máis rápido?",
        a: "Os cursos de lectura rápida úsana para que o ollo capte máis dunha soa ollada. Os investigadores da lectura son escépticos: a grade soa non acelera a lectura coa mesma comprensión. É un exercicio de atención, non un atallo cara á lectura rápida.",
      },
      {
        q: "Hai que mover os ollos ou manter a vista no centro?",
        a: "O consello clásico é manter a vista preto do punto central e buscar os números coa visión periférica. Empeza cunha busca libre, pero cando gañes velocidade, proba a fixar a vista no centro.",
      },
      {
        q: "Que é a táboa vermella e negra?",
        a: "Unha variante máis difícil (a táboa de Gorbov-Schulte) con números de dúas cores. De maneira alterna, sinalas os números negros en orde crecente e os vermellos en orde decrecente, así que cambias constantemente entre dúas tarefas.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Números en orde cada día, no peto",
      body: "O xogo «Táboas de Schulte» da aplicación Brainura medra contigo nivel a nivel, xunto a 27 xogos curtos máis para a memoria, a atención e a lóxica. Sen anuncios.",
    },
    updated: U,
  },
];
