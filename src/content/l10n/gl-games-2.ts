// Páxinas de xogos en galego, segunda parte (27.12.2026). Núcleo — docs/growth/seo/pages/games/<key>.gl.md. Tratamento de «ti».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./gl-games";

const U = "2026-12-27";

export const GL_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Bloques) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Bloques",
    blurb: "O quebracabezas xaponés Shikaku: divide a grade en rectángulos segundo os números.",
    page: {
      title: "Shikaku: regras e consellos do quebracabezas",
      description:
        "O Shikaku é un quebracabezas lóxico xaponés: divide a grade en rectángulos coa área igual ao número que conteñen. Regras, consellos e niveis.",
      h1: "Shikaku: o quebracabezas lóxico dos rectángulos",
      cluster: "shikaku · quebracabezas lóxicos · quebracabezas xaponeses",
      lead:
        "O Shikaku é un quebracabezas lóxico xaponés: divides a grade en rectángulos de maneira que cada un conteña exactamente un número e que ese número sexa a área do rectángulo. Só contas celas; o resto é lóxica. Na aplicación Brainura este xogo chámase «Bloques».",
      howToPlay: [
        { title: "Debuxa", text: "Pasa o dedo pola grade para debuxar un rectángulo." },
        { title: "Un número por peza", text: "Cada rectángulo contén exactamente un número." },
        { title: "Área = número", text: "A cantidade de celas é igual ao número." },
        { title: "Énchea toda", text: "Cobre toda a grade sen ocos nin superposicións. Toca un rectángulo para borralo." },
      ],
      sections: [
        {
          id: "formas",
          h2: "Que rectángulos permite cada número",
          blocks: [
            {
              t: "table",
              head: ["Número", "Rectángulos posibles", "Como axuda"],
              rows: [
                ["1", "1×1", "Sempre unha cela: debúxaa de seguida"],
                ["4", "1×4, 2×2, 4×1", "Tres formas, a miúdo só cabe unha"],
                ["5, 7 (primos)", "1×5, 5×1 · 1×7, 7×1", "Só franxas rectas: como moito dúas direccións"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Catro formas: agarda a que os veciños estean claros"],
              ],
            },
            shot("Bloques", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "resolver",
          h2: "Como se resolve un Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Empeza polo evidente", text: "Os 1, e os números das esquinas ou encaixados entre outros números, moitas veces só teñen unha forma posible." },
                { title: "Mira as celas baleiras", text: "Se só o rectángulo dun número pode chegar a unha cela, esa cela é súa. Isto adoita desatrancar os quebracabezas difíciles." },
                { title: "Usa os primos", text: "O 5 ou o 7 son sempre franxas rectas: só tes que comprobar dúas direccións." },
                { title: "Revisa despois de cada paso", text: "Cada rectángulo reduce as opcións dos veciños. Mira que números do lado xa son seguros." },
              ],
            },
          ],
        },
        {
          id: "quebracabezas-loxicos",
          h2: "Quebracabezas lóxicos xaponeses: niveis e orixe",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "primeiras grades, moitas pistas" },
                { value: "10×10", label: "as grades máis grandes, poucas pistas" },
                { value: "1", label: "solución por quebracabezas, sen adiviñar" },
              ],
            },
            {
              t: "p",
              text: "A grade medra pasando por 6×6, 7×7 e 8×8 ata 9×9 e 10×10. Este pasatempo popularizárono as revistas xaponesas de quebracabezas lóxicos; en todo o mundo coñécese como **Shikaku** («dividir en cadrados») e na aplicación Brainura, como «Bloques». Se o buscas na rede, coidado: o personaxe Shikaku Nara do anime Naruto non ten nada que ver con este quebracabezas.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Cales son as regras do Shikaku?", a: "Divide a grade en rectángulos para que cada un conteña exactamente un número e teña unha área igual a ese número. Cada cela pertence a un só rectángulo." },
        { q: "Teño que adiviñar?", a: "Non. Cada quebracabezas da aplicación Brainura ten exactamente unha solución e atópala só con lóxica." },
        { q: "Que quebracabezas lóxicos se lle parecen?", a: "O sudoku e o kakuro son da mesma familia de quebracabezas de grade numérica. O sudoku tamén está na aplicación Brainura." },
        { q: "«Bloques» é gratuíto?", a: "É un xogo Premium incluído na subscrición Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Debuxo en espello ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "debuxo-en-espello",
    name: "Debuxo en espello",
    blurb: "Debuxa a outra metade dunha imaxe, simétrica respecto do eixe.",
    page: {
      title: "Debuxo en espello: debuxa a metade simétrica",
      description:
        "O debuxo en espello como xogo de imaxinación espacial: debuxa a metade simétrica dunha imaxe cela a cela. Simetría, niveis e consellos.",
      h1: "Debuxo en espello: completa a imaxe simétrica",
      cluster: "debuxo en espello · debuxos simétricos · simetría especular",
      lead:
        "O xogo empeza con media imaxe sobre unha grade. Debuxa a outra metade: o reflexo exacto nun espello colocado no eixe de puntos, co dedo, cela a cela.",
      howToPlay: [
        { title: "Empeza no eixe", text: "Toca o punto de saída da liña de puntos." },
        { title: "Debuxa", text: "Pasa o dedo. A liña mantense recta e, cando cambias de dirección, o ángulo queda fixado." },
        { title: "Corrixe con tino", text: "Volve atrás pola túa liña para borrala, pero cada ángulo borrado resta precisión." },
        { title: "Obxectivo", text: "Chega ao círculo final e mira ata que punto é precisa a túa metade." },
      ],
      sections: [
        {
          id: "por-que-custa",
          h2: "Por que debuxar o reflexo custa máis do que parece",
          blocks: [
            {
              t: "p",
              text: "O espello intercambia a esquerda e a dereita, pero o alto e o baixo mantéñense. A man só quere copiar a forma, así que cada xiro é unha pequena decisión: cara ao eixe ou en sentido contrario? Canto máis lonxe do eixe vai a liña, máis fácil é perder a distancia: un erro dunha cela no primeiro ángulo arrástralo ata o final.",
            },
            {
              t: "table",
              head: ["Nivel", "Que ves mentres debuxas"],
              rows: [
                ["1–10", "O camiño correcto como un rastro tenue"],
                ["11+", "Nada: debuxas ás cegas, a solución aparece ao final"],
                ["Máis arriba", "Máis ángulos e máis partes separadas da imaxe"],
              ],
            },
            shot("Debuxo en espello", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetria",
          h2: "Simetría na grade: a regra en tres liñas",
          blocks: [
            {
              t: "p",
              text: "A simetría especular está en todas partes: ás de bolboreta, fachadas de moitos edificios, follas, a nosa propia cara, que de feito nunca é simétrica de todo. Como a vemos decote, imitala parece doado. O cerebro recoñece unha forma simétrica no instante, pero construíla punto por punto é outra historia: tes que medir distancias e xirar direccións mentalmente. Por iso mesmo quen debuxa ben se equivoca nos primeiros niveis coas liñas diagonais, onde a dirección e a distancia ao eixe cambian á vez.",
            },
            {
              t: "table",
              head: ["No modelo", "Na metade que debuxas"],
              rows: [
                ["Dúas celas á esquerda do eixe", "Dúas celas á dereita do eixe"],
                ["Liña arriba e á dereita", "Liña arriba e á esquerda"],
                ["Ángulo arriba", "Ángulo á mesma altura"],
              ],
              note: "A distancia ao eixe mantense, a dirección horizontal invértese, a altura non cambia.",
            },
          ],
        },
        {
          id: "consellos",
          h2: "Debuxos simétricos: como facer a outra metade con precisión",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Primeiro coa vista", text: "Unha ollada ao modelo antes de empezar afórrache borrar despois." },
                { title: "Conta celas, non estimes", text: "Cada ángulo do reflexo está tan lonxe do eixe coma o orixinal." },
                { title: "De ángulo a ángulo", text: "Busca o ángulo seguinte no modelo, reflicte a súa posición e só daquela traza a liña." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Non é a «proba do espello» de laboratorio",
              text: "Na tarefa clásica de laboratorio copias unha forma pero só ves a túa man nun espello. Aquí ves a man normalmente e es ti quen debuxa a metade reflectida. Tampouco ten nada que ver con decorar espellos da casa.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Que adestra o debuxo en espello?", a: "A imaxinación espacial: reter unha forma na cabeza e xirala. É un exercicio divertido para esa habilidade; as promesas de grandes beneficios para o cerebro non teñen o apoio dos estudos." },
        { q: "É o mesmo ca debuxar coas dúas mans á vez?", a: "Non. Debuxar coas dúas mans á vez é coordinación: para iso Brainura ten o xogo «Debuxo sincronizado». Aquí unha soa man debuxa a metade simétrica." },
        { q: "É a proba do espello da psicoloxía?", a: "Non. Na proba clásica copias unha forma mirando a túa man nun espello. Aquí ves a man normalmente e es ti quen debuxa a metade reflectida." },
        { q: "O xogo é gratuíto?", a: "É un xogo Premium incluído na subscrición Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Expresións faciais (Adiviña a emoción) ─────────────────────────
  {
    key: "read-the-face",
    slug: "expresions-faciais",
    name: "Adiviña a emoción",
    blurb: "Ponlle nome á emoción dunha cara: dun gran sorriso a un xesto fugaz de desprezo.",
    page: {
      title: "Expresións faciais: xogo de recoñecer emocións",
      description:
        "O xogo «Adiviña a emoción»: recoñecer emocións polas expresións faciais, dun gran sorriso ao desprezo, e como distinguir as que se parecen.",
      h1: "Expresións faciais: ponlle nome á emoción dunha cara",
      cluster: "expresións faciais · recoñecer emocións · microexpresións",
      lead:
        "O principio é sinxelo: aparece unha cara e ti nomeas a emoción que expresa. Nos niveis altos, o xesto é máis sutil, aparece só unha fracción de segundo ou só se ven os ollos. Así practicas como recoñecer emocións en roldas curtas.",
      howToPlay: [
        { title: "Mira", text: "Aparece unha cara. Toca a emoción que mostra." },
        { title: "Responde axiña", text: "Canto máis rápida a resposta, máis puntos por esa cara." },
        { title: "Aprende dos erros", text: "Fallaches? A cara móstrase coa expresión completa e ilumínase o nome correcto." },
        { title: "Sobe de nivel", text: "Emocións máis sutís, respostas máis parecidas. Despois, a cara só sae un instante, e ás veces só se ven os ollos." },
      ],
      sections: [
        {
          id: "sinais",
          h2: "Expresións faciais: en que fixarse para recoñecer emocións",
          blocks: [
            {
              t: "table",
              caption: "En que fixarse",
              head: ["Emoción", "Sinais"],
              rows: [
                ["**Alegría** (sincera)", "As meixelas soben, aparecen engurras de sorriso arredor dos ollos. Un sorriso de compromiso adoita quedar só nos beizos."],
                ["**Sorpresa**", "Cellas arqueadas cara a arriba, ollos ben abertos, a mandíbula cae."],
                ["**Medo**", "Tamén ollos abertos, pero as cellas xúntanse e os beizos estíranse cara aos lados."],
                ["**Rabia**", "Cellas baixas e xuntas, beizos ben apertados."],
                ["**Noxo**", "O nariz engúrrase, o beizo de arriba sobe."],
                ["**Desprezo**", "Só dun lado: unha comisura da boca ténsase e sobe."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Medo ou sorpresa?",
              text: "Nas dúas, os ollos están ben abertos. Mira as cellas: arqueadas cara a arriba é sorpresa; engurradas e xuntas, medo.",
            },
            shot("Adiviña a emoción", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "caras",
          h2: "Caras debuxadas por código: como se fan",
          blocks: [
            {
              t: "p",
              text: "A aplicación debuxa as caras ela mesma a partir dos movementos musculares que forman cada xesto, seguindo o **Facial Action Coding System (FACS)** que usan os investigadores. Así o xogo pode fixar con exactitude a intensidade e mostrar a mesma emoción en caras de idades e aspectos distintos.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocións: as seis clásicas e o desprezo" },
                { value: "1", label: "delas só se ve nun lado da cara" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "E as microexpresións?",
              text: "Os xestos breves da cara nos niveis altos parécense ás chamadas microexpresións. Pero é un exercicio de atención á cara, non un «detector de mentiras»: pola mímica non podes dicir con seguridade se alguén mente.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Pódese aprender a recoñecer emocións?", a: "Con práctica, a xente recoñece as expresións faciais máis rápido e con máis precisión en tarefas coma esta. Nunha conversa real tamén contan o contexto, a voz e a linguaxe corporal: toma o xogo como un exercicio de atención, non como unha proba de empatía." },
        { q: "Que emocións hai no xogo?", a: "Alegría, tristeza, rabia, medo, sorpresa, noxo e desprezo, con distintas intensidades." },
        { q: "É un test de intelixencia emocional?", a: "Non. Os tests de intelixencia emocional son cuestionarios sobre comportamento e relacións. «Adiviña a emoción» é un xogo de mirar caras e nomear o que senten." },
        { q: "O xogo é gratuíto?", a: "É un xogo Premium incluído na subscrición Premium. Premium tamén inclúe «Empatía», un xogo máis rápido sobre xestos agradables e desagradables." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Seguir liñas ─────────────────────────
  {
    key: "line-tracing",
    slug: "seguir-linas",
    name: "Seguir liñas",
    blurb: "Segue unha liña coa vista por unha maraña de liñas e atopa onde remata.",
    page: {
      title: "Seguir liñas coa vista: exercicio de atención",
      description:
        "Seguir liñas só cos ollos por unha maraña e atopar onde rematan: un exercicio de concentración e percepción visual para adultos, entre labirintos.",
      h1: "Seguir liñas: só coa vista",
      cluster: "seguir liñas · labirintos · exercicios de atención",
      lead:
        "Números á esquerda, letras á dereita e, no medio, unha maraña de liñas que se cruzan. Todo só cos ollos: segues unha liña e tocas a letra onde remata. Non é unha ficha de grafomotricidade para crianzas, senón un exercicio de atención para adultos: decenas de cruzamentos e un tempo limitado.",
      howToPlay: [
        { title: "Atopa o inicio", text: "Debaixo da maraña aparece un número. Busca a súa liña á esquerda." },
        { title: "Séguea cos ollos", text: "Percorre a liña por todos os cruzamentos, sen o dedo." },
        { title: "Toca o final", text: "Toca a letra onde remata a liña." },
        { title: "Sobe de nivel", text: "Nos niveis altos hai máis liñas, máis cruzamentos e bucles." },
      ],
      sections: [
        {
          id: "orixe",
          h2: "Seguir liñas: de onde vén a idea",
          blocks: [
            {
              t: "p",
              text: "O xogo baséase no **Groffman Visual Tracing Test**, unha tarefa da investigación sobre a visión e a atención: segues unha liña por unha maraña coa vista, sen axuda do dedo. Os ollos teñen que quedar nun só camiño mentres decenas doutros tiran deles cara a fóra.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Próbao en papel",
              text: "Cun lapis, debuxa cinco liñas longas e sinuosas que se crucen canto máis mellor, escribe números á esquerda e letras á dereita, e pídelle a alguén que che diga só cos ollos onde remata a liña 3. Despois cambiade os papeis. Axiña queda claro que os cruzamentos en ángulo agudo son os máis difíciles: tamén é onde hai máis erros no xogo.",
            },
            {
              t: "p",
              text: "Nos niveis altos aparecen bucles onde a liña volve case ao punto de partida, e treitos longos que corren moi preto uns doutros. Daquela axuda lembrar a última dirección da liña e continuala en cada cruzamento. No xogo, unha liña nunca xira de súpeto sen motivo.",
            },
            shot("Seguir liñas", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "consellos",
          h2: "Exercicios de atención: como non perder a liña",
          blocks: [
            {
              t: "ul",
              items: [
                "**Vai máis amodo nos cruzamentos.** A maioría dos erros ocorren onde dúas liñas se atopan en ángulo agudo. Antes de continuar, comproba cara a onde vai a túa.",
                "**Sen mans.** Co dedo é máis doado, e xustamente por iso este xogo é para os ollos.",
                "**Perdiches o camiño? Empeza de novo.** Volve ao inicio en lugar de adiviñar no medio da maraña.",
              ],
            },
            {
              t: "p",
              text: "A velocidade chega soa. As primeiras roldas son lentas porque os ollos aprenden a recoñecer a dirección boa en cada cruzamento, pero ao cabo duns días a vista esvara con máis seguridade. Para comparar con xustiza, xoga á mesma hora e co mesmo dispositivo: unha pantalla de móbil pequena é máis difícil ca unha tableta porque os cruzamentos están máis xuntos. Ao final da rolda, mira o número de erros, non só o tempo: a precisión conta máis ca a velocidade.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Outro exercicio só para os ollos",
              text: "Táboa de Schulte: atopa os números do 1 ao 25 en orde coa visión periférica.",
              button: "Probala en liña",
            },
          ],
        },
        {
          id: "labirintos",
          h2: "En que se diferencia dos labirintos",
          blocks: [
            {
              t: "p",
              text: "Nos labirintos buscas unha saída e tes que descartar camiños cegos: a dificultade está en escoller. Aquí non hai nada que escoller, porque cada liña leva a un só final. O que se pon a proba é se a vista aguanta no mesmo camiño cando outras liñas a cruzan, así que unha distracción dun segundo xa abonda para rematar na letra equivocada.",
            },
          ],
        },
      ],
      faq: [
        { q: "Que adestra este exercicio de atención?", a: "Seguir un camiño entre elementos que distraen pide movementos oculares de seguimento e atención selectiva. Como en calquera xogo mental, o progreso queda sobre todo no propio xogo." },
        { q: "Por que non seguila co dedo?", a: "Co dedo é moito máis doado: gárdache o sitio cando a vista se escapa. A idea é que só a vista vixíe o camiño." },
        { q: "É unha ficha de percepción visual para crianzas?", a: "Os cadernos de infantil adestran outra cousa. Este xogo é para adultos: decenas de liñas que se cruzan, bucles e un tempo limitado." },
        { q: "O xogo é gratuíto?", a: "Si, é un dos xogos gratuítos da aplicación Brainura, sen anuncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Adiviñas matemáticas (Matemoji) ─────────────────────────
  {
    key: "mathmoji",
    slug: "adivinas-matematicas",
    name: "Matemoji",
    blurb: "Operacións con debuxos: atopa o valor de cada símbolo e resolve a última liña.",
    page: {
      title: "Adiviñas matemáticas con imaxes e emojis",
      description:
        "Adiviñas matemáticas con imaxes para adultos: atopa o número que agocha cada símbolo e resolve a última operación. Exemplos con solución.",
      h1: "Adiviñas matemáticas con imaxes: o xogo «Matemoji»",
      cluster: "adiviñas matemáticas · adiviñas con emojis · retos matemáticos",
      lead:
        "Ten este aspecto: unhas cantas operacións onde os símbolos ocupan o lugar dos números. Atopa o valor de cada debuxo e resolve a última liña. Estas adiviñas matemáticas corren polas redes sociais; na aplicación Brainura o xogo chámase «Matemoji».",
      howToPlay: [
        { title: "Mira", text: "Cada símbolo significa un número concreto." },
        { title: "Resolve paso a paso", text: "Empeza pola operación cunha soa incógnita e despois substitúe." },
        { title: "Responde", text: "Resolve a última liña e escolle a resposta correcta." },
      ],
      sections: [
        {
          id: "exemplo",
          h2: "Adiviñas matemáticas: un exemplo resolto",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Aquí só hai un tipo de símbolo, así que a mazá vale **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dous plátanos = 18, así que o plátano vale **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Nos niveis máis altos, as operacións son máis enganosas, pero o principio é o mesmo: buscas a liña cunha soa incógnita, apuntas o seu valor e avanzas. Tamén axuda ir máis amodo na última liña, porque é onde falla máis xente: a vista salta un signo ou o número de debuxos, e a man xa escolleu a resposta esperada. Unha comprobación de dous segundos salva toda a rolda.",
            },
            shot("Matemoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metodo",
          h2: "Adiviñas con emojis: o método en catro pasos",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Busca a liña máis doada", text: "Unha liña cun só tipo de símbolo, ou con dous dos que xa coñeces un." },
                { title: "Apunta o valor", text: "Na cabeza ou en papel: 🍎 = 10. Non te fíes da intuición." },
                { title: "Substitúe", text: "Pon o valor atopado nas outras liñas: agora cada unha ten unha incógnita menos." },
                { title: "Volve ler a última liña", text: "Antes de escoller a resposta, comproba os signos, o número de símbolos e que se pregunta exactamente." },
              ],
            },
            {
              t: "p",
              text: "É o mesmo procedemento ca un sistema de ecuacións da escola, só que froitas e animais ocupan o lugar do x e do y. Quen avanza paso a paso equivócase moito menos ca quen adiviña a ollo.",
            },
          ],
        },
        {
          id: "trampas",
          h2: "Como evitar as trampas",
          blocks: [
            {
              t: "p",
              text: "As respostas erróneas non están ao chou: saen de erros típicos. Unha resposta demasiado doada paga a pena revisala:",
            },
            {
              t: "ul",
              items: [
                "**signo cambiado**: ler − onde hai +;",
                "**repetición esquecida**: contar un símbolo unha vez en lugar de dúas;",
                "unha resposta **cun de máis ou de menos**;",
                "**valores de dous símbolos intercambiados**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Nalgúns quebracabezas a pregunta vai ao revés: buscas o valor dun símbolo ou o signo que falta nunha operación. Le primeiro que se pregunta e despois calcula.",
            },
          ],
        },
        {
          id: "redes",
          h2: "Retos matemáticos para adultos: por que se comparten tanto",
          blocks: [
            {
              t: "p",
              text: "Unha operación con emojis parece unha broma, pero é álxebra de verdade: cada símbolo é unha variable e a solución é a mesma substitución ca na escola. Debuxos sinxelos e unha última liña con trampa: por iso se comparten e se discute o resultado.",
            },
            {
              t: "p",
              text: "Se queres crear un, empeza polo final: escolle os valores de dous ou tres símbolos e despois constrúe liñas que engadan cada unha só unha incógnita nova. A primeira liña, a máis sinxela; a última combínao todo. Próbao coas amizades: se o poden resolver sen adiviñar e aínda así fallan unha vez, o teu reto está equilibrado. Escolle debuxos fáciles de contar, porque tres plátanos superpostos pódense ler como dous. E comproba sempre que haxa unha soa resposta: dúas solucións correctas estragan a graza e acenden discusións nos comentarios. Por último, escribe a solución debaixo da imaxe en letra pequena ou agóchaa no primeiro comentario, para que quen le poida probar antes de vela.",
            },
            {
              t: "p",
              text: "Para resolvelos máis rápido, apunta na marxe cada valor atopado, coma nun caderno de álxebra. Le dúas veces a última liña antes de responder: alí adoita agocharse a trampa, por exemplo un reloxo que marca outra hora, uns zapatos que agora son un par ou unha froita cortada á metade. Lembra tamén a orde das operacións: a multiplicación e a división van antes que a suma e a resta. Moita xente equivócase porque calcula de esquerda a dereita coma nunha calculadora antiga.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Fai falta saber moitas matemáticas?", a: "Non. As operacións son sinxelas; a dificultade está en ler con atención e razoar paso a paso." },
        { q: "Son adiviñas para crianzas?", a: "Os primeiros niveis pódeos resolver calquera, pero despois chegan tarefas máis enganosas para adultos: trampas nas respostas e preguntas ao revés." },
        { q: "«Matemoji» é gratuíto?", a: "É un xogo Premium incluído na subscrición Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Xogo da serpe (Serpe matemática) ─────────────────────────
  {
    key: "math-snake",
    slug: "xogo-da-serpe",
    name: "Serpe matemática",
    blurb: "Leva a serpe ata a resposta correcta: un número equivocado remata a partida.",
    page: {
      title: "Xogo da serpe con matemáticas: «Serpe matemática»",
      description:
        "Xogo da serpe con matemáticas: leva a serpe ata a resposta correcta, un número equivocado remata a partida. Regras e consellos.",
      h1: "Xogo da serpe con matemáticas: «Serpe matemática»",
      cluster: "xogo da serpe · xogos de matemáticas en liña · serpe matemática",
      lead:
        "O clásico xogo da serpe cun cambio: no taboleiro hai unha operación e a serpe ten que comer a resposta correcta. Se morde un número equivocado, acabouse.",
      howToPlay: [
        { title: "Calcula", text: "Resolve a operación da burbulla." },
        { title: "Guía", text: "Coas frechas, leva a serpe cara á resposta correcta." },
        { title: "Sen erros", text: "Un número equivocado remata a partida no instante." },
        { title: "Medra", text: "Cada resposta correcta trae unha operación nova e unha serpe máis longa. Polos bordos pasas ao outro lado, pero non podes morder a cola." },
      ],
      sections: [
        {
          id: "duas-tarefas",
          h2: "Serpe matemática: dúas tarefas á vez",
          blocks: [
            {
              t: "p",
              text: "Este xogo obrígate a calcular e a planificar o camiño á vez. Non podes parar a pensar: a serpe non deixa de moverse, así que a resposta ten que chegar mentres conduces. Despois as operacións son máis difíciles, e a serpe, máis rápida e máis longa.",
            },
            {
              t: "p",
              text: "Por iso aquí falla máis a miúdo o camiño ca a operación: mentres buscas a resposta tes que saber onde están a cabeza e a cola e que camiño cara ao número correcto aínda está libre. Calcular de cabeza e planificar dispútanse a mesma atención. Os xogos de matemáticas en liña normalmente só che piden escoller a resposta; aquí sabela non abonda: tamén tes que chegar a ela.",
            },
            {
              t: "p",
              text: "O ritmo sobe pouco a pouco. Nos primeiros niveis hai tempo de calcular primeiro a resposta e xirar despois, e o taboleiro está case baleiro. Máis adiante aparecen máis números que parecen plausibles, por exemplo unha resposta cun de máis ou o resultado dunha operación equivocada, de maneira que unha estimación aproximada xa non axuda. A serpe longa ocupa cada vez máis espazo e cada xiro hai que planificalo unhas cantas celas antes.",
            },
            {
              t: "compare",
              good: { title: "Ten arranxo", items: ["Un xiro malo", "Unha volta longa", "Pasar polo bordo"] },
              bad: { title: "Fin da partida", items: ["Comer un número equivocado", "Morder a cola"] },
            },
            shot("Serpe matemática", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "consellos",
          h2: "Xogo da serpe: consellos",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Primeiro calcula, despois guía", text: "Un xiro malo ten arranxo; un número equivocado, non." },
                { title: "Usa os bordos", text: "Saír por un lado e entrar polo outro é moitas veces o camiño máis curto." },
                { title: "Vixía a cola", text: "Cando a serpe medra, xira de maneira que quede espazo para a operación seguinte." },
              ],
            },
            {
              t: "p",
              text: "Un bo hábito é repasar todo o taboleiro en canto aparece unha operación nova: onde está o número correcto, onde están as trampas e cal é o camiño máis curto sen pasar por números equivocados. Quen planifica o primeiro xiro antes de que a serpe vaia cara a alí poucas veces queda sen saída. Se buscabas a Snake de Google ou a do Nokia, lembra: aquí a serpe ten que calcular.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Xogo Premium",
              text: "Os xogos Premium están incluídos na subscrición Premium. Un bo punto de partida é «Cálculo rápido», a práctica gratuíta de cálculo mental.",
            },
          ],
        },
      ],
      faq: [
        { q: "Que cálculos hai no xogo?", a: "Cálculo mental rápido que se complica ao longo da partida." },
        { q: "En que se diferencia da serpe de sempre?", a: "O control é o mesmo, pero a «comida» de verdade é só unha: a resposta correcta da operación. Calquera outro número remata a partida, así que primeiro calcula e despois guía." },
        { q: "«Serpe matemática» é gratuíto?", a: "É un xogo Premium incluído na subscrición Premium. A alternativa gratuíta é «Cálculo rápido»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Escritura en espello (Lectura en espello) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "escritura-en-espello",
    name: "Lectura en espello",
    blurb: "Le un texto reflectido nun espello e responde a pregunta.",
    page: {
      title: "Escritura en espello: como ler un texto invertido",
      description:
        "Escritura en espello: un texto breve invertido coma nun espello, e despois unha pregunta. Por que custa, como ler máis rápido e Leonardo da Vinci.",
      h1: "Escritura en espello: o texto que les coma nun espello",
      cluster: "escritura en espello · ler ao revés · lectura en espello",
      lead:
        "Un texto breve, invertido tal como o verías nun espello. Le esta escritura en espello antes de que remate o tempo e responde a pregunta. O xogo ten un irmán, «Lectura do revés», onde o texto está xirado de arriba abaixo.",
      howToPlay: [
        { title: "Le", text: "Le con atención o texto invertido. O tempo depende do nivel." },
        { title: "Responde", text: "Contesta unha pregunta sobre o que liches." },
        { title: "Sobe de nivel", text: "Nos niveis altos, algunhas palabras esvaécense, as letras achéganse e o texto inclínase." },
      ],
      sections: [
        {
          id: "por-que-custa",
          h2: "Por que custa ler a escritura en espello",
          blocks: [
            { t: "p", text: "Quen le con soltura recoñece palabras enteiras dunha ollada. Cando o texto está invertido nun espello, ese atallo desaparece:" },
            {
              t: "ul",
              items: [
                "letras como o **b** e o **d**, ou o **p** e o **q**, convértense unha na outra;",
                "a forma coñecida das palabras desaparece;",
                "os ollos teñen que moverse de dereita a esquerda.",
              ],
            },
            {
              t: "p",
              text: "Por iso ao principio esta lectura é lenta: les case letra por letra e vas gañando velocidade a medida que as formas invertidas che resultan familiares. Como a pregunta chega despois do texto, non abonda con descifrar: hai que lembrar o contido mentres a atención está nas letras.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Próbao sen a aplicación",
              text: "Escribe o teu nome nun papel, pega a parte escrita contra unha xanela ou un espello e le en voz alta o que se ve. Despois repíteo cunha frase máis longa. Normalmente a primeira palabra custa, pero ao cabo duns segundos os ollos empezan a captar as letras invertidas: é o que adestra este xogo, pero na casa.",
            },
            shot("Lectura en espello", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "De Leonardo da Vinci a este xogo",
          blocks: [
            {
              t: "p",
              text: "O mestre máis famoso desta escritura é Leonardo da Vinci: encheu os seus cadernos cunha letra invertida, de dereita a esquerda.",
            },
            {
              t: "table",
              head: ["Xogo", "Como se xira o texto", "Acceso"],
              rows: [
                ["**Lectura do revés**", "De arriba abaixo", "De balde"],
                ["**Este xogo**", "Reflexo de esquerda a dereita", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Nas crianzas que aprenden a escribir, inverter letras ou palabras enteiras é normal e adoita desaparecer só. Se che preocupa, fálao cun especialista (mestre, logopeda ou pediatra): este xogo non di nada diso.",
            },
          ],
        },
        {
          id: "consellos",
          h2: "Ler ao revés e lectura en espello: como ir máis rápido",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Empeza pola dereita", text: "Atopa o inicio da liña e le por bloques, dúas ou tres palabras á vez." },
                { title: "Apóiate no sentido", text: "Cando o tema está claro, moitas palabras adivíñalas pola primeira letra." },
                { title: "Non volvas atrás", text: "Segue lendo: a pregunta é sobre o contido, non sobre cada palabra." },
              ],
            },
            {
              t: "cta",
              href: "/artigos/lectura-rapida",
              title: "E a lectura normal?",
              text: "Que di a ciencia sobre a lectura rápida e como ler de verdade máis rápido sen perder o contido.",
              button: "Ler o artigo",
            },
          ],
        },
      ],
      faq: [
        { q: "Que é a escritura en espello?", a: "Unha escritura coas letras e as liñas invertidas, de maneira que o texto só se le normalmente nun espello. Así escribía Leonardo da Vinci as súas notas." },
        { q: "Paga a pena practicar?", a: "É un xeito divertido de volver difícil unha habilidade automática, e con práctica les máis rápido. Non hai probas de que mellore a lectura ou o pensamento en xeral: tómao como un reto." },
        { q: "É o mesmo ca ler ao revés?", a: "Case. Ler ao revés adoita significar ler as palabras desde o final ou un texto boca abaixo; aquí todo o texto está reflectido, así que as propias letras tamén están invertidas." },
        { q: "Os xogos de lectura son gratuítos?", a: "«Lectura do revés» é gratuíto; este xogo está en Premium. Os textos están en galego." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Test de Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-de-bourdon",
    name: "Test de Bourdon",
    blurb: "A proba de cancelación de Bourdon como xogo: atopa e conta todos os obxectivos da grade.",
    page: {
      title: "Test de Bourdon en liña: test de atención como xogo",
      description:
        "O test de Bourdon como xogo de atención: conta letras, números, puntos de dado ou constelacións. A orixe da proba e como evitar erros.",
      h1: "Test de Bourdon: o test de atención clásico como xogo",
      cluster: "test de Bourdon · test de atención · test de concentración",
      lead:
        "Unha tarefa clásica convertida en xogo: na aplicación Brainura é unha grade chea de símbolos cun obxectivo. Repasa a grade con coidado, conta cada aparición do obxectivo e escolle o número correcto antes de que remate o tempo.",
      howToPlay: [
        { title: "Mira o obxectivo", text: "Sobre a grade hai unha letra, un número, unha cara de dado ou unha constelación." },
        { title: "Busca e conta", text: "Conta cada aparición do obxectivo na grade." },
        { title: "Escolle o número", text: "Escolle o total correcto entre as respostas." },
        { title: "O tempo corre", text: "Responde antes de que se esgote. Nos niveis altos, a grade é máis densa e os símbolos, máis parecidos." },
      ],
      sections: [
        {
          id: "modos",
          h2: "Catro modos",
          blocks: [
            {
              t: "table",
              head: ["Modo", "Que contas", "Onde está a dificultade"],
              rows: [
                ["**Letras**", "Unha letra obxectivo", "Letras parecidas, por exemplo b e d"],
                ["**Números**", "Un número obxectivo", "Números parecidos, por exemplo 6 e 9"],
                ["**Dados**", "Unha cara do dado", "Distinguir cinco e seis puntos dunha ollada"],
                ["**Constelacións**", "Un patrón de estrelas", "Un patrón, non un símbolo"],
              ],
            },
            {
              t: "p",
              text: "Os modos non se escollen: altérnanse segundo o nivel, para que o ollo non se afaga a unha soa forma. As letras e os números poñen a proba a distinción de detalles pequenos; os dados e as constelacións, a capacidade de recoñecer un patrón enteiro sen contar os seus elementos un a un. Se un modo che custa máis ca os outros, é normal: cadaquén ten os seus puntos febles. Fíxate en cal é o teu e dedícalle unhas cantas roldas seguidas, sen présa, antes de volver aos demais.",
            },
            shot("Test de Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "que-e",
          h2: "Que é o test de Bourdon",
          blocks: [
            {
              t: "p",
              text: "Esta tarefa procede do psicólogo francés **Benjamin Bourdon**, que a finais do século XIX describiu un experimento de riscar letras. A súa variante, a **proba de cancelación**, aínda se usa hoxe en psicoloxía para ver que solidez teñen a atención sostida e a selectiva: con que regularidade repasa alguén o material sen saltar obxectivos nin contalos dúas veces.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Un xogo, non unha proba",
              text: "En mans dun psicólogo, é un instrumento de medida cun procedemento e unhas normas estritas. Aquí é un xogo para practicar, pensado para adultos: o resultado non diagnostica nada; os problemas de atención só os pode valorar un especialista.",
            },
          ],
        },
        {
          id: "familia",
          h2: "O test de atención e os seus parentes: das letras ao d2",
          blocks: [
            {
              t: "p",
              text: "Despois de Bourdon xurdiron moitas tarefas parecidas. Todas teñen a mesma estrutura: moito material para repasar, poucos obxectivos entre símbolos semellantes e un tempo que corre.",
            },
            {
              t: "table",
              head: ["Tarefa", "Que se busca"],
              rows: [
                ["**Riscar letras**", "Unha ou dúas letras en filas de letras impresas"],
                ["**Test d2**", "A letra d con dous trazos entre letras d e p con outro número de trazos"],
                ["**Este xogo**", "Letras, números, caras de dado ou constelacións que contas en vez de riscar"],
              ],
              note: "En psicoloxía, estas tarefas aplícanse con normas estritas; no xogo, só para practicar.",
            },
          ],
        },
        {
          id: "sen-erros",
          h2: "Test de concentración: como facelo sen erros",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Segue un percorrido fixo", text: "Fila por fila, como cando les. Saltar pola grade é a causa principal de obxectivos omitidos ou contados dúas veces." },
                { title: "Conta sobre a marcha", text: "Leva o total na cabeza mentres repasas; non intentes velo dunha ollada." },
                { title: "Revisa os símbolos parecidos", text: "Unha segunda mirada rápida sae máis barata ca unha resposta errónea." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Outro clásico da atención",
              text: "Test de Stroop: escolle a cor, non a palabra, e mide o teu efecto Stroop.",
              button: "Probalo en liña",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Que mide unha proba de cancelación?", a: "A atención sostida e selectiva: a capacidade de atopar obxectivos durante un bo anaco e con precisión entre símbolos que distraen. Este xogo é para practicar, non para medir." },
        { q: "É o test de Bourdon que usan os psicólogos?", a: "Non. Os psicólogos usan versións estandarizadas cun procedemento e unhas normas precisas. Este xogo só colle a idea e está pensado para a práctica de adultos." },
        { q: "O xogo é gratuíto?", a: "É un xogo Premium incluído na subscrición Premium." },
      ],
      updated: U,
    },
  },
];
