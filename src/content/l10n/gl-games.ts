// Páxinas de xogos en galego (27.12.2026, o mesmo conxunto ca o EN). Núcleo — docs/growth/seo/pages/games/<key>.gl.md.
// Mecánica coma na páxina inglesa (comprobada no código da app). Nomes dos xogos coma na app
// (lib/models/brain_training/exercise_names/gl.dart). Tratamento de «ti», norma RAG, comiñas «…», sen «¿ ¡».

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-27";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // O nome do xogo adoita ser a palabra clave principal: non se repite no alt nin no pé, nunha páxina curta sería excesivo.
  alt: "Captura do xogo na aplicación Brainura",
  caption: "Así se ve o xogo na aplicación Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять галисийский интерфейс (capture_web.py --lang gl).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Xogo Premium",
  text: "Os xogos Premium están incluídos na subscrición Premium.",
};

/** Enderezos dos tests en galego. */
export const T = {
  memory: "/tests-cognitivos/test-de-memoria",
  reaction: "/tests-cognitivos/tempo-de-reaccion",
  schulte: "/tests-cognitivos/taboa-de-schulte",
  stroop: "/tests-cognitivos/test-de-stroop",
};

export const GL_GAMES: LocalizedGame[] = [
  // ───────────────────────── Xogo de parellas (Parellas de cartas) ─────────────────────────
  {
    key: "card-match",
    slug: "xogo-de-parellas",
    name: "Parellas de cartas",
    blurb: "Dálles a volta ás cartas e atopa todas as parellas iguais.",
    page: {
      title: "Xogo de parellas en liña: memoria para adultos",
      description:
        "Xogo de parellas para adultos: memoriza as cartas, dálles a volta de dúas en dúas e atopa todas as parellas. Taboleiros de 4×4 a 8×8 e consellos.",
      h1: "Xogo de parellas en liña para adultos",
      cluster: "xogo de parellas · xogo de memoria · parellas de cartas",
      lead:
        "O coñecido xogo de buscar parellas, pero para adultos: durante uns segundos ves as cartas descubertas, despois dáslles a volta de dúas en dúas e buscas todas as parellas cos mínimos erros. Nesta páxina a partida empeza no momento.",
      howToPlay: [
        { title: "Memoriza", text: "Ao principio da rolda, todas as cartas se ven un momento. Lembra cantas máis, mellor." },
        { title: "Descobre dúas", text: "As cartas volven taparse. Cun toque en cada unha, descobres dúas." },
        { title: "Parella ou pista", text: "Se son iguais, quedan descubertas. Se non, tápanse outra vez, pero xa coñeces dúas posicións máis." },
        { title: "Baleira o taboleiro", text: "Atopa todas as parellas cos mínimos erros: cantos menos movementos en falso, mellor resultado." },
      ],
      sections: [
        {
          id: "niveis",
          h2: "Xogo de parellas: como sobe o nivel",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "parellas: do taboleiro de 4×4 ao de 8×8" },
                { value: "3 s → 1 s", label: "para memorizar antes de que se tapen" },
                { value: "De balde", label: "na aplicación, sen anuncios" },
              ],
            },
            {
              t: "table",
              head: ["Taboleiro", "Parellas", "Que cómpre"],
              rows: [
                ["**4×4**, nivel 1", "8", "As cartas lémbranse sen esforzo."],
                ["Taboleiros medianos", "aumentan pouco a pouco", "Lembrar unhas cantas cartas con seguridade, non todas de maneira vaga."],
                ["**8×8**, niveis altos", "32", "Método: mirar fila por fila e gardar na memoria cada carta vista."],
              ],
            },
            {
              t: "p",
              text: "O nivel segue o teu resultado: se che vai ben, sobe; nun día frouxo, baixa un pouco. Nos taboleiros grandes, non descubras cartas ao chou se xa coñeces unha parella segura.",
            },
            shot("Parellas de cartas", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "consellos",
          h2: "Parellas de cartas: como lembrar máis",
          blocks: [
            {
              t: "ul",
              items: [
                "**Poucas pero seguras.** Mentres as cartas se ven, memoriza unha fila ou unha esquina. Quen intenta captar todo o taboleiro a miúdo non lembra nada con seguridade.",
                "**Ponlle nome ao que ves.** «Gato, arriba á esquerda», dito mentalmente, queda máis na memoria ca a imaxe soa.",
                "**Primeiro os bordos.** As esquinas e os bordos lémbranse mellor ca as celas do medio dun taboleiro grande.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "O truco da «parella de balde»",
              text: "Non sabes ningunha parella? Descobre primeiro unha **carta nova** que aínda non viches. Se fai parella cunha que lembras, xa é túa.",
            },
          ],
        },
        {
          id: "que-adestra",
          h2: "Que adestra este xogo de memoria",
          blocks: [
            {
              t: "p",
              text: "O xogo baséase na **memoria de traballo visual**: reter un momento como é unha cousa e onde está. Cada movemento en falso engade unha carta e unha posición máis para lembrar ata que atopes a parella.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Este xogo mellora a memoria do día a día.",
                  fact: "A práctica mellora con seguridade o resultado no xogo; probas de que iso pase á memoria cotiá case non as hai.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Cal é a túa amplitude de memoria?",
              text: "Proba o test de memoria gratuíto en liña: cifras en orde e ao revés, ou unha secuencia na grade.",
              button: "Ir ao test",
            },
          ],
        },
      ],
      faq: [
        { q: "Como se xoga ao xogo de parellas?", a: "Todas as cartas están boca abaixo. En cada quenda descobres dúas: se son iguais, a parella é túa; se non, tápanse de novo e ti lembras onde están. A partida remata cando atopas todas as parellas." },
        { q: "É un bo xogo para adultos e para persoas maiores?", a: "Si: é un xeito sinxelo e divertido de pór a proba a memoria visual a curto prazo, e os taboleiros grandes tamén son un reto para quen ten experiencia. Agarda progresos no xogo; as promesas dunha mellor memoria cotiá non teñen o apoio dos estudos." },
        { q: "Cantas cartas ten o xogo?", a: "Na aplicación Brainura empeza con 16 cartas (8 parellas) e no nivel máis alto hai 64 (32 parellas)." },
        { q: "O xogo é gratuíto?", a: "Si. «Parellas de cartas» é un dos 13 xogos gratuítos da aplicación Brainura, sen anuncios. Nesta páxina tamén podes xogar directamente en liña." },
        { q: "Cal é a mellor estratexia?", a: "Memoriza ben unhas cantas posicións mentres as cartas se ven, descobre unha carta nova antes de adiviñar e colle de seguida as parellas que xa coñeces. Nos taboleiros grandes, o método gáñalle á sorte." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Xogo 2048 (Fusión de números) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "xogo-2048",
    name: "Fusión de números",
    blurb: "Despraza as fichas, xunta os números iguais e chega o máis arriba que poidas.",
    page: {
      title: "Xogo 2048 en liña: regras e estratexia",
      description:
        "Xogo 2048 en liña: como funciona, como se xuntan as fichas e a estratexia da esquina para gañar. «Fusión de números» sen reloxo e sen anuncios.",
      h1: "Xogo 2048: regras, estratexia e marcas",
      cluster: "xogo 2048 · 2048 en liña · estratexia 2048",
      lead:
        "Empurras todas as fichas á vez, os números iguais fúndense na súa suma e o obxectivo é a ficha máis alta posible antes de que se encha o taboleiro. A estratexia principal do xogo 2048 é sinxela: deixa a ficha máis alta nunha esquina.",
      howToPlay: [
        { title: "Despraza", text: "Coas frechas, empurras todas as fichas á vez nunha dirección." },
        { title: "Xunta", text: "Dúas fichas iguais convértense nunha de valor dobre cando se tocan: 2 + 2 = 4, 4 + 4 = 8 e así sucesivamente." },
        { title: "Ficha nova", text: "Despois de cada movemento, aparece unha ficha pequena nova nunha cela baleira." },
        { title: "Cada vez máis arriba", text: "A partida remata cando ningún movemento cambia o taboleiro. O resultado é a túa ficha máis alta." },
      ],
      sections: [
        {
          id: "puntos",
          h2: "O xogo 2048 na aplicación Brainura: puntos e estrelas",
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
              text: "Na aplicación Brainura este xogo non ten niveis: cada partida é o mesmo quebracabezas e a dificultade está no propio taboleiro. **Non hai reloxo nin límite de movementos**, así que «Fusión de números» é o xogo tranquilo de Brainura. Premia a quen pensa varias xogadas por diante, non os reflexos rápidos.",
            },
            shot("Fusión de números", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "estratexia",
          h2: "Estratexia 2048: como gañar",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Escolle unha esquina", text: "Deixa alí a ficha máis alta. Case todas as boas partidas se constrúen arredor dunha esquina, cos números grandes ao longo dun bordo." },
                { title: "Xoga en dúas ou tres direccións", text: "Ás veces hai que saír da esquina: nese momento unha ficha pequena pode ocupar o sitio da grande." },
                { title: "Mantén o bordo cheo", text: "Se a fila de fichas grandes está sempre chea, os movementos laterais non estragan a orde." },
                { title: "Xunta axiña as fichas pequenas", text: "Os 2 e os 4 espallados enchen rapidamente o taboleiro e rematan a partida." },
              ],
            },
            {
              t: "compare",
              good: { title: "Fai", items: ["Constrúe unha fila decrecente ao longo do bordo", "Pensa un movemento por diante antes de cada xogada", "Ordena axiña as fichas pequenas"] },
              bad: { title: "Evita", items: ["Desprazar nas catro direccións", "Sacar a ficha grande da esquina", "Deixar que se acumulen fichas pequenas"] },
            },
          ],
        },
        {
          id: "exemplo",
          h2: "Como se xuntan as fichas: un exemplo",
          blocks: [
            {
              t: "table",
              head: ["Movemento", "Fila do taboleiro", "Que pasa"],
              rows: [
                ["Inicio", "2 · 2 · 4 · 8", "Catro fichas nunha fila"],
                ["Á esquerda", "4 · 4 · 8 · —", "Os dous 2 fanse 4, o resto desprázase"],
                ["Outra vez á esquerda", "8 · 8 · — · —", "Os dous 4 fanse 8"],
                ["Outra vez á esquerda", "16 · — · — · —", "Os dous 8 fanse 16"],
              ],
              note: "Nun movemento, unha ficha só se xunta unha vez, por iso esta cadea pide tres movementos.",
            },
          ],
        },
        {
          id: "historia",
          h2: "De onde vén o 2048",
          blocks: [
            {
              t: "p",
              text: "Os xogos de xuntar fichas fixéronse moi populares en 2014 a raíz dun xogo web de código aberto que tiña como obxectivo a ficha 2048 e que se inspiraba nun xogo móbil anterior. As regras apréndense nuns segundos, pero a planificación é sorprendentemente profunda.",
            },
          ],
        },
      ],
      faq: [
        { q: "«Fusión de números» é o mesmo ca o 2048?", a: "As regras son as mesmas: despraza, xunta números iguais e non deixes que o taboleiro se encha. Na aplicación Brainura, ademais, gañas estrelas polas fichas 256, 512 e 1024, non só pola 2048." },
        { q: "Hai límite de tempo?", a: "Non. Non hai reloxo nin límite de movementos: podes pensar cada xogada con calma." },
        { q: "Como se xoga ao 2048 e como se gaña: cal é a mellor estratexia?", a: "Deixa a ficha máis alta nunha esquina, constrúe unha fila decrecente ao longo do seu bordo e evita os movementos que a sacan da esquina." },
        { q: "Que adestra o 2048?", a: "Planificar varios movementos por diante e ver o taboleiro enteiro. Como en calquera quebracabezas, o beneficio queda sobre todo no propio xogo: case non hai datos de beneficios para as habilidades cotiás." },
        { q: "O xogo é gratuíto?", a: "Si, «Fusión de números» é gratuíto na aplicación Brainura e sen anuncios. Nesta páxina podes xogar ao 2048 en liña de seguida." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagramas ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramas",
    name: "Anagramas",
    blurb: "Ordena as letras mesturadas para formar unha palabra antes de que remate o tempo.",
    page: {
      title: "Anagramas en galego: ordenar letras e formar palabras",
      description:
        "Anagramas en galego: xoga a ordenar letras mesturadas e forma palabras antes de que remate o tempo. Que é un anagrama, exemplos, niveis e consellos.",
      h1: "Anagramas en galego: ordenar letras contra o reloxo",
      cluster: "anagramas · ordenar letras · que é un anagrama",
      lead:
        "Un anagrama é unha palabra agochada nas letras doutra. O xogo é sinxelo: recibes unha presa de letras mesturadas e buscas nelas a palabra antes de que remate o tempo. Unha rolda curta, pero custa parar.",
      howToPlay: [
        { title: "Mira", text: "Observa as letras mesturadas e busca a palabra que forman." },
        { title: "Escribe", text: "Introduce a resposta e confírmaa." },
        { title: "Axuda", text: "Nos primeiros 50 niveis podes pedir unha pista." },
        { title: "Axiña", text: "Cada palabra ten o seu propio tempo. Resolve todas as que poidas." },
      ],
      sections: [
        {
          id: "niveis",
          h2: "Anagramas: como se complica o xogo",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Palabras", "Que cambia"],
              rows: [
                ["1–10", "Doadas, de uso frecuente", "Arredor dun minuto por palabra"],
                ["11–30", "Medias", "Menos tempo"],
                ["31–40", "Difíciles", "Aínda menos tempo"],
                ["41–50", "Difíciles", "**Letras de máis** que non forman parte da palabra"],
                ["51+", "Difíciles", "Letras de máis, **sen pistas**, no máis alto menos de 20 segundos"],
              ],
            },
            {
              t: "p",
              text: "A partir do nivel 41, non todas as letras que ves son necesarias; a partir do 51, xa non hai axuda. Todo xunto converte un xogo de palabras tranquilo nunha auténtica proba de vocabulario contra o reloxo.",
            },
            shot("Anagramas", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "mais-rapido",
          h2: "Ordenar letras: como facelo máis rápido",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Busca terminacións", text: "Moitas palabras galegas rematan en -eiro, -ción, -ade ou -ar. Sepáraas e quedarache unha raíz curta." },
                { title: "Xunta os grupos", text: "CH, LL, NH e QU case sempre van xuntos. Se ves esas letras, ponas unha a carón da outra." },
                { title: "Pensa en sílabas", text: "Proba primeiro a ordenar as letras en sílabas curtas: ca, to, ma, lla." },
                { title: "Dío en voz alta", text: "As letras pronunciadas nunha orde nova revelan a palabra antes ca mirándoas fixamente." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Exemplo de solución",
              text: "**POLLESE** → xunta LL e proba o final -ELLO → quedan P, S, E → proba ESP- → **ESPELLO**.",
            },
          ],
        },
        {
          id: "exemplos",
          h2: "Exemplos de anagramas en galego",
          blocks: [
            {
              t: "table",
              head: ["Palabra", "Coas mesmas letras"],
              rows: [
                ["**SAPO**", "PASO"],
                ["**LOBO**", "BOLO"],
                ["**VACA**", "CAVA"],
              ],
              note: "Cada letra úsase exactamente unha vez; só cambia a orde. Por iso estas palabras non están no xogo: terían dúas solucións.",
            },
          ],
        },
        {
          id: "por-que",
          h2: "Por que os xogos de palabras lle gustan ao cerebro",
          blocks: [
            {
              t: "p",
              text: "Remexer letras e volver ordenalas nunha palabra obrígate a buscar na memoria por un camiño pouco habitual: non do significado á palabra, senón dunha presa de letras á palabra que se agocha nelas. Esa busca é o que fai tan agradable o momento «xa o teño».",
            },
            {
              t: "callout",
              kind: "note",
              text: "Xogar a miúdo acelera a busca de combinacións de letras e palabras. Un bo hábito, non unha terapia: segundo os estudos sobre xogos mentais, o progreso queda sobre todo na tarefa adestrada.",
            },
          ],
        },
      ],
      faq: [
        { q: "Que é un anagrama?", a: "Unha palabra ou frase que se obtén reordenando as letras doutra e usando cada letra unha vez. «Sapo» e «paso», ou «lobo» e «bolo», son anagramas." },
        { q: "Hai límite de tempo?", a: "Si. Cada palabra ten o seu propio tempo: nos niveis doados, arredor dun minuto; nos máis altos, menos de 20 segundos." },
        { q: "É un xerador de anagramas?", a: "Non, é un xogo: as palabras fórmalas ti. Un xerador que forma palabras con letras é unha ferramenta distinta." },
        { q: "Como podo xogar agora mesmo?", a: "Nesta páxina: unha versión de 60 segundos na que formas todas as palabras que poidas." },
        { q: "É gratuíto?", a: "Si, «Anagramas» é un dos xogos gratuítos da aplicación Brainura, sen anuncios." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "como-resolver-un-sudoku",
    name: "Sudoku",
    blurb: "O clásico 9×9, sudoku diagonal e par-impar, sen anuncios.",
    page: {
      title: "Como resolver un sudoku: regras e 3 técnicas",
      description:
        "Como resolver un sudoku: as regras, as tres técnicas máis útiles e niveis para quen empeza e para quen xa sabe. Sudoku en galego e sen anuncios.",
      h1: "Como resolver un sudoku: regras e tres técnicas",
      cluster: "como resolver un sudoku · sudoku en galego · sudoku en liña",
      lead:
        "As regras son sinxelas: enche cada fila, cada columna e cada cadro de 3×3 coas cifras do 1 ao 9 sen repetir ningunha. Queres rematar antes? Empeza polas celas onde só cabe unha cifra e despois busca as cifras que só teñen un sitio dentro do seu cadro: así se resolven a maioría dos quebracabezas.",
      howToPlay: [
        { title: "Enche a grade", text: "En cada fila, columna e cadro de 3×3, as cifras do 1 ao 9." },
        { title: "Sen repeticións", text: "Unha cifra non se pode repetir nunha fila, nunha columna nin nun cadro." },
        { title: "Como che vaia mellor", text: "Primeiro a cela e despois a cifra, ou primeiro a cifra e despois a cela. O panel de cifras está xusto debaixo da grade." },
        { title: "Notas e desfacer", text: "Apunta candidatos e desfai calquera movemento. As cifras erróneas desaparecen da grade." },
      ],
      sections: [
        {
          id: "tecnicas",
          h2: "Como resolver un sudoku: tres técnicas que pagan a pena",
          blocks: [
            {
              t: "table",
              head: ["Técnica", "Como funciona"],
              rows: [
                ["**Único oculto**", "Segue unha soa cifra. Se o 7 só cabe nunha cela dun cadro, é desa cela, aínda que teña outros candidatos."],
                ["**Único evidente**", "Se nunha cela só queda unha cifra posible, escríbea."],
                ["**Parellas**", "Dúas celas dunha fila onde só caben as mesmas dúas cifras: esas cifras elimínanse do resto de celas da fila."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Consello para as variantes",
              text: "No sudoku diagonal, as dúas diagonais son dous «grupos» máis: compróbaas tamén. No sudoku par-impar, a marca «par» ou «impar» reduce á metade os candidatos dunha cela antes de empezar.",
            },
          ],
        },
        {
          id: "doados",
          h2: "Sudokus doados para empezar: guía e niveis",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Quebracabezas", "Que cambia"],
              rows: [
                ["1–10", "Clásico", "46 cifras dadas, sen reloxo: abonda con mirar con atención"],
                ["11–30", "Clásico", "Menos cifras dadas, aparece un límite de tempo"],
                ["31–50", "**Sudoku diagonal**", "As dúas diagonais principais tamén levan as cifras do 1 ao 9"],
                ["desde o 51", "**Sudoku par-impar**", "Cada cela baleira está marcada como par ou impar"],
                ["Os máis altos", "Mestura", "Os modos altérnanse, con pouco máis de vinte cifras dadas"],
              ],
            },
            {
              t: "p",
              text: "Para quen empeza hai unha soa regra: non adiviñes. Cada cifra que escribes ten que saír dunha regra, e se te trabas, as notas de candidatos móstranche onde está o seguinte movemento seguro. Os primeiros niveis non teñen reloxo a propósito, para que poidas practicar as técnicas con calma. Cando os únicos ocultos e evidentes sexan rutina, pasa ás parellas: con elas ábrense tamén os quebracabezas difíciles e a grade énchese sen adiviñar nin unha soa vez.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "anuncios, nin un" },
                { value: "1", label: "solución por quebracabezas, atopada con lóxica" },
                { value: "De balde", label: "un dos 13 xogos gratuítos" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "por-que",
          h2: "Que che dá o sudoku no día a día",
          blocks: [
            {
              t: "p",
              text: "O sudoku non pide cálculo, só lóxica: cada cifra que escribes é unha pequena conclusión. Un xeito tranquilo e absorbente de concentrarse uns minutos. Como en calquera quebracabezas, o beneficio queda sobre todo no propio sudoku; non se demostrou que pase a outras habilidades. Pero se buscas un sudoku en galego, sen anuncios e con notas, Brainura ofrece exactamente iso: a interface enteira está na nosa lingua.",
            },
          ],
        },
      ],
      faq: [
        { q: "Cales son as regras do sudoku?", a: "Unha grade de 9×9 dividida en nove cadros de 3×3. En cada fila, columna e cadro, cada cifra do 1 ao 9 ten que aparecer exactamente unha vez." },
        { q: "Como se resolve un sudoku rápido?", a: "Enche primeiro todas as celas cun só candidato e despois busca únicos ocultos cifra por cifra. As notas afórranche ter que lembrar candidatos, e o botón de desfacer, o medo a equivocarte." },
        { q: "Como se xoga ao sudoku se empezas?", a: "Escolle sudokus doados con moitas cifras dadas, avanza cifra por cifra e non adiviñes. Os primeiros niveis de Brainura non teñen reloxo, así que aprendes as técnicas sen présa." },
        { q: "Hai unha aplicación de sudoku en galego e sen anuncios?", a: "Brainura está en galego e non ten anuncios. O sudoku é gratuíto, coma outros 12 xogos; Premium desbloquea o resto dos 28 xogos." },
        { q: "Que é o sudoku diagonal?", a: "Unha variante na que, ademais de filas, columnas e cadros, cada cifra do 1 ao 9 tamén ten que aparecer exactamente unha vez nas dúas diagonais principais." },
        { q: "Cada sudoku ten unha soa solución?", a: "Si, cada quebracabezas ten exactamente unha solución e atópala con lóxica." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Crucigrama matemático ─────────────────────────
  {
    key: "math-cross",
    slug: "crucigrama-matematico",
    name: "Crucigrama matemático",
    blurb: "Coloca os números para que todas as operacións de filas e columnas cadren.",
    page: {
      title: "Crucigrama matemático: regras e consellos",
      description:
        "Crucigrama matemático para adultos: coloca os números do banco para que todas as operacións cadren. Regras, orde das operacións e niveis.",
      h1: "Crucigrama matemático: regras e consellos",
      cluster: "crucigrama matemático · xogos de matemáticas · quebracabezas de números",
      lead:
        "É un quebracabezas en forma de encrucillado: cada fila e cada columna é unha operación, e ti colocas os números do banco nas celas baleiras para que se cumpran todas as igualdades. Cada número do banco úsase exactamente unha vez.",
      howToPlay: [
        { title: "Mira a grade", text: "Cada fila e cada columna é unha operación." },
        { title: "Coloca un número", text: "Toca un número do banco e despois unha cela baleira." },
        { title: "Cada número unha vez", text: "Toca un número xa colocado para recuperalo. Os números erróneos volven ao banco." },
        { title: "De esquerda a dereita", text: "As operacións lense de esquerda a dereita e de arriba abaixo, sen prioridade da multiplicación." },
      ],
      sections: [
        {
          id: "exemplo",
          h2: "Un exemplo resolto paso a paso",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Fila: □ + 4 = 9", text: "Só falta un número e vese de seguida: 9 − 4 = **5**." },
                { title: "Columna: 5 × □ = 15", text: "No cruzamento xa hai un cinco; na cela baleira vai un **3**." },
                { title: "Comproba o banco", text: "Se no banco só hai un 3, esa cela xa está resolta e podes seguir con outros números." },
              ],
            },
            { t: "p", text: "Este tipo de pasatempo coñécelo das revistas. Nesta páxina non se pode xogar en liña: o xogo está na aplicación Brainura, e aquí tes as regras e os consellos para resolvelo." },
          ],
        },
        {
          id: "que-adestra",
          h2: "Quebracabezas de números para adultos: que adestran",
          blocks: [
            {
              t: "p",
              text: "Pouco cálculo e moita combinación: cada número ten que encaixar en dúas operacións á vez, a fila e a columna. Pasas constantemente de calcular a comprobar, e tes que lembrar que números do banco xa usaches. A diferenza doutros xogos de matemáticas pensados para a escola, aquí a lóxica é para adultos.",
            },
            {
              t: "compare",
              good: { title: "Que engancha", items: ["Non só calcular, senón escoller o número correcto", "Os cruzamentos son pistas", "O erro vese de seguida: o número volve"] },
              bad: { title: "Que non cómpre agardar", items: ["Cálculos longos coma na escola", "Adiviñar non axuda: o banco é limitado", "Vitorias doadas nos niveis altos"] },
            },
          ],
        },
        {
          id: "orde-operacions",
          h2: "Unha regra que sorprende",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Sen prioridade de operacións",
              text: "Cada operación calcúlase exactamente na orde en que está escrita: **3 + 4 × 2 = 14**, porque 3 + 4 = 7 e despois 7 × 2 = 14.",
            },
            shot("Crucigrama matemático", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "niveis",
          h2: "Niveis: da suma á división",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operacións"],
              rows: [
                ["1–4", "Suma"],
                ["5–12", "+ resta"],
                ["13–24", "+ multiplicación"],
                ["desde o 25", "+ división"],
              ],
            },
            { t: "p", text: "A grade medra **de 7 a 14 operacións**: máis celas baleiras, números máis grandes e cadeas de operacións máis longas." },
          ],
        },
        {
          id: "resolver",
          h2: "Como resolver un crucigrama matemático",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Empeza por unha soa cela baleira", text: "Nunha operación onde só falta un número, calcúlalo de seguida." },
                { title: "Usa o banco", text: "Cada número está unha vez. Se só un número do banco encaixa nunha cela, colócao: xa non encaixará en ningún outro sitio." },
                { title: "Os cruzamentos son a clave", text: "O número dun cruzamento ten que encaixar na fila e na columna." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Que é un crucigrama matemático?", a: "Unha grade onde, en lugar de palabras, as filas e as columnas forman operacións. Colocas os números que faltan para que se cumpran todas as igualdades." },
        { q: "Como se resolve este tipo de pasatempo?", a: "Empeza por unha operación onde falte un só número e compáraa co banco: cada número úsase unha vez. Os cruzamentos de dúas operacións axudan a descartar candidatos que non encaixan." },
        { q: "Por que aquí 3 + 4 × 2 dá 14?", a: "Cada operación da grade calcúlase estritamente de esquerda a dereita, sen prioridades: primeiro 3 + 4 = 7, despois 7 × 2 = 14." },
        { q: "O xogo é gratuíto?", a: "É un xogo Premium incluído na subscrición Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Asociación de palabras (Asociacións) ─────────────────────────
  {
    key: "word-groups",
    slug: "asociacion-de-palabras",
    name: "Asociacións",
    blurb: "Clasifica as palabras do taboleiro en grupos agochados.",
    page: {
      title: "Asociación de palabras en galego: atopa os grupos",
      description:
        "Xogo de asociación de palabras en galego: clasifica as palabras en grupos agochados e evita as trampas do dobre sentido. Regras e consellos.",
      h1: "Asociación de palabras: atopa as categorías agochadas",
      cluster: "asociación de palabras · xogos de palabras en galego · grupos de palabras",
      lead:
        "Neste xogo de asociación de palabras, cada palabra do taboleiro pertence exactamente a un grupo agochado e a túa tarefa é atopalos todos. A trampa: algunhas palabras parecen encaixar en dous grupos á vez.",
      howToPlay: [
        { title: "Mira o taboleiro", text: "Cada palabra pertence a un grupo agochado." },
        { title: "Escolle un grupo", text: "Toca as palabras dun grupo. O grupo bloquéase cando escolles a última palabra." },
        { title: "Fallaches?", text: "Unha elección errónea pestanexa en vermello e desfaise." },
        { title: "Niveis máis altos", text: "Máis adiante aparecen palabras sen grupo, categorías máis próximas e un límite de tempo." },
      ],
      sections: [
        {
          id: "dificultade",
          h2: "Asociación de palabras: de onde vén a dificultade",
          blocks: [
            { t: "p", text: "Aquí a dificultade non medra co número de palabras, senón coas **trampas**:" },
            {
              t: "ul",
              items: [
                "**Palabras con dous sentidos** que encaixan de maneira convincente en dúas categorías do mesmo taboleiro.",
                "**Categorías próximas** de significado case superposto.",
                "**Palabras de máis** que non pertencen a ningún grupo.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "O grupo evidente adoita ser unha trampa",
              text: "Busca primeiro os grupos sen palabras dubidosas e deixa para despois os tentadores.",
            },
            {
              t: "p",
              text: "Por iso o número de palabras do taboleiro cambia pouco dun nivel a outro, pero a sensación de dificultade medra moito. Nos primeiros niveis, as categorías son claras e case non hai palabras dobres. Máis adiante, dúas categorías poden compartir media ducia de candidatas, e só unha delas encaixa de verdade. Daquela, o que conta non é ter un vocabulario amplo, senón revisar cada hipótese antes de confirmala.",
            },
            shot("Asociacións", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "exemplo",
          h2: "O dobre sentido: as trampas nun exemplo",
          blocks: [
            {
              t: "table",
              head: ["Palabra", "Grupos posibles"],
              rows: [
                ["**QUEIXO**", "Alimento ou parte da cara"],
                ["**AMEIXA**", "Froita ou marisco"],
                ["**BONECA**", "Xoguete ou parte do brazo"],
                ["**SERRA**", "Ferramenta ou cadea de montañas"],
              ],
              note: "Palabras de exemplo, non dun taboleiro real: mostran como o dobre sentido se converte en trampa.",
            },
          ],
        },
        {
          id: "resolver",
          h2: "Como resolver o taboleiro",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Busca palabras dun só sentido", text: "Unha palabra cun só significado revela a súa categoría con seguridade." },
                { title: "Busca os dobres sentidos", text: "Unha palabra que encaixa en dous temas é unha trampa." },
                { title: "Conta", text: "Se a un grupo lle sobra unha palabra, unha delas é doutro sitio." },
                { title: "O máis difícil, ao final", text: "Cando todo o demais está no seu sitio, a miúdo resólvese só." },
              ],
            },
          ],
        },
        {
          id: "idioma",
          h2: "Xogos de palabras en galego: un banco propio",
          blocks: [
            {
              t: "p",
              text: "Non hai unha única estratexia correcta, pero a orde axuda: primeiro todo o taboleiro coa vista, despois os grupos seguros e ao final as palabras dubidosas. Quen empeza pola primeira palabra que lle chama a atención a miúdo líase desde o primeiro movemento. Tamén axuda dicir en voz alta que une as palabras: «todos son animais» ou «todo se pode pechar con chave». Unha categoría con nome compróbase máis facilmente con outras palabras e delata as que só parecen formar parte dela. Se te trabas, busca o grupo menos evidente: moitas veces é o camiño máis curto.",
            },
            {
              t: "p",
              text: "Os conxuntos de palabras non son traducións. Cada idioma ten palabras e categorías propias, montadas á parte, porque unha boa trampa só funciona nunha lingua: os dobres sentidos poucas veces sobreviven á tradución. O conxunto galego está feito con palabras galegas de varios significados.",
            },
          ],
        },
      ],
      faq: [
        { q: "Que é a asociación de palabras?", a: "Unir palabras polo significado: unha categoría, un tema ou unha propiedade común. Neste quebracabezas clasificas as palabras do taboleiro nos grupos correctos. Non é a proba psicolóxica de Jung, senón un xogo." },
        { q: "Por que unha palabra encaixa en dous grupos?", a: "É a propósito. As palabras que parecen pertencer a dúas categorías son a principal fonte de dificultade. Pero só unha distribución pon cada palabra no seu grupo correcto." },
        { q: "O xogo é gratuíto?", a: "Si, na aplicación Brainura é gratuíto e sen anuncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Cálculo mental (Cálculo rápido) ─────────────────────────
  {
    key: "quick-math",
    slug: "calculo-mental",
    name: "Cálculo rápido",
    blurb: "Cálculo mental contra o reloxo: de sumas sinxelas a operacións de varios pasos.",
    page: {
      title: "Cálculo mental: exercicios e trucos para adultos",
      description:
        "Cálculo mental para adultos: operacións contra o reloxo, da suma á división. Exercicios, niveis e trucos para calcular de cabeza máis rápido.",
      h1: "Cálculo mental: exercicios de cálculo rápido",
      cluster: "cálculo mental · cálculo rápido · trucos de cálculo",
      lead:
        "Trátase de calcular de cabeza, sen papel nin calculadora. Recibes unha operación, varias respostas posibles e un tempo limitado. Escolle a correcta o máis rápido que poidas: a rapidez dá puntos extra. Así practicas o cálculo mental en roldas curtas.",
      howToPlay: [
        { title: "Le", text: "A operación aparece na parte de arriba da pantalla." },
        { title: "Escolle a resposta", text: "Toca a resposta correcta entre as opcións." },
        { title: "Non dubides", text: "A rapidez dá puntos extra por cada resposta correcta." },
        { title: "Resultado", text: "Ao final da rolda ves a precisión e os puntos." },
      ],
      sections: [
        {
          id: "niveis",
          h2: "Niveis: da suma á división",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operacións", "Respostas posibles"],
              rows: [
                ["1–10", "Suma, números pequenos", "3–4"],
                ["11–30", "+ resta", "aumentan co nivel"],
                ["31–40", "+ multiplicación", "aumentan co nivel"],
                ["41+", "+ división; no máis alto, números ata 200", "ata 6"],
              ],
            },
            {
              t: "p",
              text: "Con seis opcións, unha estimación xa non abonda. O nivel segue o teu resultado, así que as roldas te manteñen no punto onde hai que concentrarse pero aínda se pode gañar.",
            },
            shot("Cálculo rápido", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trucos",
          h2: "Exercicios de cálculo mental: trucos",
          blocks: [
            {
              t: "table",
              head: ["Truco", "Exemplo"],
              rows: [
                ["**Redondea e corrixe**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Descompón o número**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Primeiro estima**", "Ao escoller a resposta, unha estimación aproximada a miúdo descarta de golpe a maioría das opcións"],
                ["**Memoriza puntos de referencia**", "Os cadrados ata 15 e os múltiplos de 25 e de 12 fan que moitas operacións sexan inmediatas"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Primeiro a precisión, despois a velocidade. Unha resposta rápida e errónea custa máis ca unha correcta un pouco máis lenta.",
            },
          ],
        },
        {
          id: "por-que",
          h2: "Calcular de cabeza na idade adulta: por que practicar",
          blocks: [
            {
              t: "p",
              text: "Calcular de cabeza é unha habilidade coma calquera outra: uns exercicios curtos e regulares fana máis rápida e máis doada. É útil para dividir a conta no restaurante, comparar prezos no supermercado ou comprobar cifras no traballo. Un xogo de matemáticas é, simplemente, un xeito cómodo de non deixalo.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Toma este exercicio como a construción dunha habilidade útil, non como un «potenciador do cerebro»: os estudos sobre adestramento cerebral atopan o progreso máis claro na tarefa adestrada. As fichas escolares de cálculo son unha categoría á parte; este xogo é para adultos.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Son rápidos os teus reflexos?",
              text: "Mide o teu tempo de reacción de balde: fai clic cando a zona se poña verde.",
              button: "Ir ao test",
            },
          ],
        },
      ],
      faq: [
        { q: "Que exercicios de cálculo lle conveñen a un adulto?", a: "Os que se adaptan ao teu nivel e engaden un pouco de presión de tempo. «Cálculo rápido» da aplicación Brainura fai as dúas cousas, e «Crucigrama matemático» engade un quebracabezas no que cada número ten que encaixar en dúas operacións." },
        { q: "Que operacións hai?", a: "Primeiro a suma, despois a resta (desde o nivel 11), a multiplicación (desde o 31) e a división (desde o 41)." },
        { q: "Como aprender cálculo mental rápido?", a: "Práctica curta cada día e uns cantos trucos: redondear e corrixir, descompoñer números e memorizar puntos de referencia como os cadrados ata 15. Primeiro a precisión; a velocidade chega despois." },
        { q: "O xogo é gratuíto?", a: "Si, «Cálculo rápido» é un dos xogos gratuítos da aplicación Brainura, sen anuncios." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
