// Artigos en galego (27.12.2026): lectura rápida, como mellorar a memoria.
// Núcleo — docs/growth/seo/pages/learn/<key>.gl.md. Feitos e fontes coma no EN; non hai norma IReST para o galego,
// así que non hai test de velocidade lectora nin artigo de velocidade media. Tratamento de «ti».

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

export const GL_ARTICLES: Article[] = [
  // ───────────────────────── Lectura rápida ─────────────────────────
  {
    key: "speed-reading",
    slug: "lectura-rapida",
    name: "Lectura rápida",
    blurb: "Funciona a lectura rápida? Que di a ciencia e como ler de verdade máis rápido.",
    title: "Lectura rápida: técnicas, exercicios e que funciona",
    description:
      "Que poden dar as técnicas de lectura rápida segundo os estudos e como ler máis rápido sen perder comprensión. Cun repaso de métodos e exercicios.",
    h1: "Lectura rápida: que funciona de verdade",
    cluster: "lectura rápida · técnicas de lectura rápida · como ler máis rápido",
    lead:
      "A lectura rápida dá menos do que promete: con práctica les un pouco máis á présa, pero varias veces máis á présa só a custa da comprensión. Aquí tes, en poucas palabras, por que, que métodos estudaron os investigadores e que axuda de verdade a ler máis rápido.",
    takeaways: [
      "Os ollos non esvaran pola liña, senón que **saltan e paran**; les durante as paradas, que duran arredor dun cuarto de segundo.",
      "Só ves con nitidez unha xanela pequena: unhas **14–15 letras** á dereita do punto que miras (medido en inglés). Ningunha práctica a amplía moito.",
      "Cando a velocidade supera de moito a normal, **a comprensión cae**: é a conclusión principal dunha gran revisión de 2016.",
      "O que axuda de verdade son cousas sinxelas: ler moito, ampliar o vocabulario e os coñecementos, ler por riba de maneira consciente e eliminar distraccións.",
    ],
    sections: [
      {
        id: "como-lemos",
        h2: "Como lemos de verdade",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "duración habitual dunha parada da vista: é cando les" },
              { value: "7–9", label: "letras: salto habitual dos ollos en inglés" },
              { value: "14–15", label: "letras á dereita que o ollo ve nítidas (inglés)" },
            ],
          },
          {
            t: "p",
            text: "Os ollos móvense pola liña con saltos rápidos, as **sacadas**, e paran en **fixacións**. Durante os saltos case non vemos nada; lemos durante as paradas. Quen le con soltura fai varias fixacións por segundo.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Esquema do movemento dos ollos pola liña: fixacións como puntos, sacadas como frechas, un retroceso",
            caption: "Fixacións (puntos) e sacadas (frechas) nunha liña de texto. Ás veces a vista volve atrás: é unha regresión.",
            brief: "Схема 16:9: строка галисийского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-галисийски: fixación, sacada, regresión.",
          },
          {
            t: "p",
            text: "En cada fixación, só unha zona pequena é nítida: medido en inglés, unhas 14–15 letras á dereita do punto e unhas cantas á esquerda. Máis alá, as palabras están demasiado borrosas para recoñecelas. Este límite do ollo é a razón principal pola que as grandes promesas dos cursos baten contra unha parede.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Un 10–15 % dos movementos dos ollos ao ler van **cara a atrás**. Estas regresións adoitan ocorrer cando algo non se entendeu. Forman parte do traballo de comprender; non son un mal hábito que haxa que eliminar.",
          },
        ],
      },
      {
        id: "metodos",
        h2: "Técnicas de lectura rápida: que di a ciencia",
        blocks: [
          {
            t: "p",
            text: "En 2016, un grupo de investigadores de referencia no estudo da lectura comparou con coidado as promesas dos cursos cos datos. Así quedan os métodos máis populares.",
          },
          {
            t: "table",
            head: ["Método", "Que promete", "Que din os estudos"],
            rows: [
              ["**Ler co dedo ou cun punteiro**", "Os ollos móvense de maneira regular", "Axuda a manter o ritmo e a atención. Non hai probas de que leas varias veces máis rápido con toda a comprensión."],
              ["**Toda a liña dunha ollada**", "Usar a visión periférica e captar máis", "A xanela nítida é pequena. As palabras de fóra non as recoñeces: «ver» non é ler."],
              ["**Calar a voz interior**", "A subvocalización fréate", "A voz interior máis ben axuda á comprensión, sobre todo con textos difíciles."],
              ["**Aplicacións de palabra en palabra** (RSVP)", "Sen movementos oculares innecesarios", "Quita a posibilidade de volver atrás e a comprensión de textos difíciles cae."],
              ["**Ler por riba**", "Ler só o importante", "Unha estratexia lexítima se sabes que cambias detalles por velocidade."],
            ],
          },
          {
            t: "compare",
            good: { title: "Certo", items: ["Ler por riba cando só importa a idea xeral", "Un punteiro que mantén a atención na páxina", "Botar unha ollada aos títulos antes de ler"] },
            bad: { title: "Falso", items: ["Tres veces máis rápido coa mesma comprensión", "Practicar para «ver» toda a páxina dunha vez", "Calar a voz interior"] },
          },
        ],
      },
      {
        id: "que-axuda",
        h2: "Como ler máis rápido: que axuda de verdade",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Le máis e máis variado", text: "Quen le con soltura é rápido sobre todo porque recoñece as palabras no instante. E iso, porque xa as viu moitas veces." },
              { title: "Amplía o vocabulario", text: "Cada palabra descoñecida é unha pequena parada. Cantas menos paradas, máis fluída a lectura." },
              { title: "Acumula coñecementos do tema", text: "Un tema coñecido lelo máis á présa e enténdelo mellor: hai menos cousas novas que procesar." },
              { title: "Bota primeiro unha ollada", text: "Mira os títulos, o primeiro parágrafo e a conclusión. Cando sabes cara a onde vai o texto, lese máis facilmente." },
              { title: "Le por riba de maneira consciente", text: "Para moitos textos do día a día, ler por riba é xusto o que cómpre. O importante é ter claro que o estás facendo." },
              { title: "Elimina distraccións", text: "Reler porque a atención marchou custa máis do que pode dar calquera método para os ollos." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Compara o «antes» e o «despois» por velocidade **e** comprensión: colle textos de dificultade parecida, cronometra, calcula as palabras por minuto e resume brevemente o que liches. Repíteo despois dun mes de ler con regularidade.",
          },
        ],
      },
      {
        id: "exercicios",
        h2: "Exercicios: a táboa de Schulte e outros",
        blocks: [
          {
            t: "p",
            text: "A táboa de Schulte e exercicios parecidos en liña aparecen en moitos cursos de lectura rápida. Son un quecemento de atención divertido e medible, e o tempo na táboa mellora de verdade. Pero os datos non mostran que melloren a lectura con plena comprensión. Por iso, practica polo gusto do exercicio en si.",
          },
          {
            t: "cta",
            href: "/tests-cognitivos/taboa-de-schulte",
            title: "Táboa de Schulte en liña",
            text: "Atopa os números do 1 ao 25 en orde o máis rápido que poidas. Grades de 3×3 a 7×7.",
            button: "Xogar",
          },
        ],
      },
      {
        id: "mitos",
        h2: "Funciona a lectura rápida? Mitos e feitos",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Co método axeitado les 1.000 palabras por minuto e enténdelo todo.", fact: "Cando a velocidade supera de moito a normal, a comprensión cae. A velocidades moi altas, iso xa é ler por riba." },
              { myth: "Volver atrás na liña é un mal hábito.", fact: "As regresións forman parte da lectura normal: axudan a corrixir malentendidos." },
              { myth: "Unha aplicación que mostra as palabras dunha en unha é o camiño máis curto para ler mellor.", fact: "Quita a posibilidade de volver atrás e os textos difíciles enténdense peor." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Que é a lectura rápida?", a: "Un conxunto de métodos que prometen ler moito máis á présa: punteiro, lectura de toda a liña, calar a subvocalización, mostrar palabras dunha en unha. Os cursos prometen velocidades varias veces superiores ás habituais." },
      { q: "Funcionan as técnicas de lectura rápida?", a: "Ler un pouco máis á présa con práctica, si. Varias veces máis á présa coa mesma comprensión, non. Os estudos mostran que a velocidades moi altas en realidade se le por riba." },
      { q: "Como ler máis rápido?", a: "Le máis, amplía o vocabulario e os coñecementos, mira primeiro a estrutura do texto, le por riba de maneira consciente cando só importa a idea xeral e elimina distraccións. Os métodos para os ollos engaden pouco." },
      { q: "Teñen sentido os exercicios de lectura rápida?", a: "Os exercicios oculares e a táboa de Schulte melloran o resultado no propio exercicio. Non hai datos de que aceleren de maneira notable a lectura con plena comprensión." },
      { q: "Hai que calar a voz interior?", a: "Os estudos mostran que a voz interior axuda á comprensión, sobre todo con textos difíciles. Quen a reprime adoita pagalo con comprensión." },
      { q: "Cal é a velocidade lectora media?", a: "Unha gran metaanálise dá unhas 238 palabras por minuto para adultos que len en silencio en inglés. Para o galego non hai unha norma estándar coma esta, e a lonxitude das palabras varía entre idiomas, así que compara só os teus resultados co mesmo tipo de texto." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/tests-cognitivos/taboa-de-schulte", title: "Táboa de Schulte", body: "Exercicio de atención e busca visual en liña." },
      { href: "/xogos-mentais/escritura-en-espello", title: "Escritura en espello", body: "Le un texto invertido e responde a pregunta." },
      { href: "/artigos/memoria-de-traballo", title: "Memoria de traballo", body: "Por que as frases longas hai que lelas dúas veces." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Como mellorar a memoria ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "como-mellorar-a-memoria",
    name: "Como mellorar a memoria",
    blurb: "Que confirman os estudos, se axudan os xogos mentais e que hábitos funcionan mellor.",
    title: "Como mellorar a memoria: que funciona de verdade",
    description:
      "Como mellorar a memoria segundo os estudos: sono, autoavaliación, repaso espazado, exercicio físico. E se axudan os exercicios de memoria con xogos.",
    h1: "Como mellorar a memoria: que funciona e que non",
    cluster: "como mellorar a memoria · exercicios de memoria · xogos de memoria",
    lead:
      "O que máis lle axuda á memoria: durmir, porse a proba en lugar de reler, o repaso espazado e o exercicio físico regular. Os xogos mentais melloran o teu resultado no propio xogo, pero achegan pouco á memoria do día a día.",
    takeaways: [
      "**O sono** consolida a memoria; durmir pouco empeora claramente a atención e a aprendizaxe.",
      "**Porse a proba** (lembrar, non reler) axuda máis ca ler unha e outra vez.",
      "**O repaso espazado** ao longo de varios días gáñalle a memorizalo todo de golpe.",
      "**O exercicio aeróbico** asóciase a unha mellor memoria nas persoas maiores.",
      "**Os xogos mentais** melloran con seguridade o resultado no xogo, pero achegan pouco á memoria cotiá: tres grandes fontes coinciden niso.",
    ],
    sections: [
      {
        id: "que-funciona",
        h2: "Como mellorar a memoria: que está demostrado",
        blocks: [
          {
            t: "table",
            head: ["Hábito", "Por que axuda", "Como empezar"],
            rows: [
              ["**Sono**", "A consolidación da memoria ocorre sobre todo mentres durmimos; durmir pouco empeora a atención e a aprendizaxe", "Durme a horas regulares, sobre todo antes dos días de estudo"],
              ["**Porse a proba**", "Recuperar información de memoria axuda máis ca relela", "Despois de ler, pecha o libro e escribe o que lembras"],
              ["**Repaso espazado**", "Repasar ao longo de varios días funciona mellor ca todo dunha vez", "Repasa ao cabo dun día, duns cantos días e dunha semana"],
              ["**Exercicio físico**", "A actividade aeróbica asóciase a unha mellor memoria e a un hipocampo máis grande nas persoas maiores", "Camiñar a paso vivo case todos os días da semana"],
            ],
          },
          {
            t: "p",
            text: "A saúde do cerebro a longo prazo tamén se asocia ás relacións sociais e a aprender habilidades realmente novas, como un idioma ou un instrumento.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Pódese recuperar a memoria?",
            text: "Os esquecementos adoitan ter causas cotiás: pouco sono, estrés, facer demasiadas cousas á vez, información que só se mirou por riba e non se aprendeu. O que non memorizaches ben, non o lembrarás. Se notas que a memoria che empeorou claramente, fálao cun médico.",
          },
        ],
      },
      {
        id: "xogos",
        h2: "Exercicios de memoria con xogos: axudan de verdade?",
        blocks: [
          { t: "p", text: "Os investigadores distinguen dous tipos de progreso. Esa diferenza é toda a historia do adestramento cerebral." },
          {
            t: "compare",
            good: { title: "Transferencia próxima: segura", items: ["Mellor resultado no xogo adestrado", "Mellor resultado en tarefas moi parecidas", "Nótase en días ou semanas"] },
            bad: { title: "Transferencia afastada: poucos datos", items: ["Lembrar nomes e citas", "Seguir o fío dunha conversa longa", "A intelixencia e a vida diaria en xeral"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "adultos practicaron 6 semanas en liña (2010)" },
              { value: "2.832", label: "persoas maiores, seguidas durante 10 anos (ACTIVE)" },
              { value: "2016", label: "gran revisión dos datos de adestramento cerebral" },
            ],
          },
          {
            t: "table",
            head: ["Estudo", "Que se fixo", "Que se atopou"],
            rows: [
              ["**Owen et al., 2010** (Nature)", "11.430 adultos adestraron memoria, razoamento e atención en liña durante seis semanas", "Progreso nas tarefas adestradas; en probas non adestradas, aínda que parecidas, case ningún"],
              ["**ACTIVE**, seguimento de 10 anos (2014)", "2.832 persoas de máis de 65 anos adestraron memoria, razoamento ou velocidade de procesamento", "Os beneficios en razoamento e velocidade mantivéronse; no grupo de memoria esvaecéronse. Todos os grupos declararon menos dificultades na vida diaria (autoavaliación)"],
              ["**Simons et al., 2016** (revisión)", "Psicólogos revisaron os estudos nos que se basean as empresas de adestramento cerebral", "Moitos datos de progreso en tarefas adestradas, menos en tarefas relacionadas, case ningún en habilidades cotiás"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "En 2016, a Comisión Federal de Comercio dos EUA (FTC) chegou a un acordo cunha empresa de adestramento cerebral por unhas promesas publicitarias consideradas infundadas. As grandes promesas sobre memoria, notas ou frear o envellecemento son un motivo para desconfiar.",
          },
        ],
      },
      {
        id: "cinco-minutos",
        h2: "Unha rutina de cinco minutos ao día",
        blocks: [
          { t: "p", text: "Combina os xogos de memoria co que ten o apoio dos datos. A clave non é dedicarlle moito tempo, senón a constancia: cinco minutos cada día dan máis ca unha hora a fin de semana, porque o cerebro consolida a información mentres dormes entre sesións. Escolle unha hora fixa, por exemplo despois do café da mañá ou no tren de volta, e deixa que o hábito se pegue a unha rutina que xa tes. Se un día o saltas, non intentes facer o dobre ao día seguinte; simplemente segue coma sempre. Unha rutina diaria sinxela:" },
          {
            t: "steps",
            items: [
              { title: "Quecemento cun xogo (2 min)", text: "Escolle un que che guste: un quebracabezas, o xogo de parellas ou a táboa de Schulte." },
              { title: "Lembra algo real (2 min)", text: "Sen notas, escribe tres ideas de onte. Iso é porse a proba." },
              { title: "Planifica o repaso (1 min)", text: "Apunta que repasarás dentro duns días: así funciona o espazado." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Se a memoria che preocupa",
            text: "Os xogos non substitúen unha consulta. Se che preocupan cambios na túa memoria ou na dunha persoa próxima, fálao cun médico: ten ferramentas validadas para iso. Ten coidado tamén cos medicamentos, vitaminas e suplementos «para a memoria»: as promesas van moi por diante das probas.",
          },
        ],
      },
      {
        id: "por-que-xogar",
        h2: "Entón, por que xogar?",
        blocks: [
          { t: "p", text: "Un xogo diario e curto pode ser un bo hábito por si mesmo. Só hai que escollelo polos motivos axeitados." },
          {
            t: "ul",
            items: [
              "**Cinco minutos de atención de verdade.** Sen notificacións, unha soa tarefa.",
              "**Progreso visible.** Mellorar no que adestras dá gusto, e é un progreso real nesa habilidade.",
              "**Barómetro do día.** O resultado cambia co sono, co estrés e coa hora, e iso di algo.",
              "**Diversión.** Un quebracabezas entretido é mellor ca pasar a pantalla sen fin polas redes.",
            ],
          },
          {
            t: "p",
            text: "Brainura é unha aplicación de adestramento e entretemento: dicimos que os xogos adestran as tarefas nas que se basean, e non prometemos que diagnostiquen, traten ou protexan de nada.",
          },
        ],
      },
    ],
    faq: [
      { q: "Os xogos mentais axudan a mellorar a memoria?", a: "Melloran con seguridade o resultado no propio xogo e en tarefas moi parecidas. Datos de que melloren a memoria do día a día case non os hai." },
      { q: "Como mellorar a memoria e a concentración?", a: "Sobre todo coa maneira na que aprendes e lembras: durme ben, ponte a proba en lugar de reler, repasa de maneira espazada, fai exercicio e coida as relacións. Á concentración tamén lle axuda eliminar distraccións. Ten moito máis fundamento ca os xogos sós." },
      { q: "Como adestrar a memoria no día a día?", a: "Combina uns cantos hábitos: sono regular, lembrar sen axuda o que aprendiches durante o día, repasalo ao cabo duns días e camiñar ou facer outro exercicio aeróbico. O efecto acumúlase semana a semana." },
      { q: "Pódese adestrar a memoria a curto prazo?", a: "Practicar tarefas concretas, como lembrar parellas de cartas ou a posición de obxectos, mellora esa tarefa. Para gañar na vida diaria cómpren técnicas deliberadas: porlle nome ao que ves e imaxinar imaxes." },
      { q: "Canto tempo ao día para os xogos mentais?", a: "Abonda con uns minutos. Unha práctica curta e regular é máis fácil de manter; as sesións longas traen máis cansazo ca beneficio." },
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
      { href: "/tests-cognitivos/test-de-memoria", title: "Test de memoria en liña", body: "Amplitude da memoria a curto prazo e de traballo en dous minutos." },
      { href: "/artigos/memoria-de-traballo", title: "Memoria de traballo", body: "Que é a memoria de traballo e que lle axuda de verdade." },
      { href: "/xogos-mentais/xogo-de-parellas", title: "Xogo de parellas", body: "Parellas de cartas, para xogar no momento." },
    ],
    published: "2026-12-27",
  },
];
