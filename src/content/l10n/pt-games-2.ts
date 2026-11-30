// Páginas de jogos em português, parte 2 (30.11.2026). Núcleos — docs/growth/seo/pages/games/<key>.pt.md.

import type { LocalizedGame } from "./index";
import { PREMIUM, T, shot } from "./pt-games";

const U = "2026-11-30";

export const PT_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Quarteirões (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Quarteirões",
    blurb: "O quebra-cabeça japonês Shikaku: divida o tabuleiro em retângulos de acordo com os números.",
    page: {
      title: "Shikaku: regras do jogo de lógica japonês e como resolver",
      description:
        "Shikaku é um jogo de lógica japonês: divida o tabuleiro em retângulos cuja área seja o número que eles contêm. Regras, truques para resolver e os níveis.",
      h1: "Shikaku: o quebra-cabeça dos retângulos",
      cluster: "shikaku · quebra-cabeças japoneses · jogos de lógica",
      lead:
        "Shikaku é um jogo de lógica japonês: divida o tabuleiro em retângulos de modo que cada um contenha exatamente um número e que esse número seja igual à área do retângulo. Só se contam casas; o resto é lógica. No Brainura, o jogo se chama “Quarteirões”.",
      howToPlay: [
        { title: "Desenhe", text: "Arraste o dedo pelo tabuleiro para desenhar um retângulo." },
        { title: "Um número em cada", text: "Cada retângulo contém exatamente um número." },
        { title: "Área = número", text: "O número de casas é igual a esse número." },
        { title: "Preencha tudo", text: "Cubra o tabuleiro inteiro sem buracos nem sobreposições. Toque num retângulo para apagá-lo." },
      ],
      sections: [
        {
          id: "formas",
          h2: "Que retângulos cada número aceita",
          blocks: [
            {
              t: "table",
              head: ["Número", "Retângulos possíveis", "Como ajuda"],
              rows: [
                ["1", "1×1", "Sempre uma casa: desenhe logo"],
                ["4", "1×4, 2×2, 4×1", "Três formas; muitas vezes só uma cabe"],
                ["5, 7 (primos)", "1×5, 5×1 · 1×7, 7×1", "Só tiras retas: no máximo duas direções"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Quatro formas: espere os vizinhos se decidirem"],
              ],
            },
            shot("Quarteirões", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "resolver",
          h2: "Como resolver um shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Comece pelo óbvio", text: "Os números 1 e os números encaixados num canto ou entre outros números costumam ter uma única forma possível." },
                { title: "Olhe as casas vazias", text: "Se só o retângulo de um número consegue chegar a uma casa, essa casa é dele. Isso costuma destravar um quebra-cabeça difícil." },
                { title: "Aproveite os primos", text: "O 5 ou o 7 só podem ser uma tira reta, então você confere no máximo duas direções." },
                { title: "Revise a cada jogada", text: "Cada retângulo tira opções dos vizinhos. Veja quais números ao redor já têm uma única solução." },
              ],
            },
          ],
        },
        {
          id: "niveis",
          h2: "Níveis e origem do quebra-cabeça japonês",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "os primeiros tabuleiros, com muitas pistas" },
                { value: "10×10", label: "os tabuleiros mais altos, com menos pistas" },
                { value: "1", label: "solução por quebra-cabeça, sem chute" },
              ],
            },
            {
              t: "p",
              text: "Os tabuleiros crescem passando por 6×6, 7×7 e 8×8 até 9×9 e 10×10. O quebra-cabeça vem do Japão, onde ficou conhecido pelas revistas de passatempos; no mundo todo ele se chama **Shikaku** (“dividir em quadrados”) e, no Brainura, “Quarteirões”.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Quais são as regras do shikaku?", a: "Divida o tabuleiro em retângulos de modo que cada um contenha exatamente um número e sua área seja igual a esse número. Cada casa pertence a um só retângulo." },
        { q: "É preciso chutar?", a: "Não. Cada quebra-cabeça do Brainura tem exatamente uma solução, encontrada só com lógica." },
        { q: "Que jogos de lógica japoneses se parecem com o shikaku?", a: "Da mesma família de quebra-cabeças numéricos em grade vêm o sudoku e o kakuro. O sudoku também está no Brainura." },
        { q: "“Quarteirões” é grátis?", a: "É um jogo Premium e faz parte da assinatura Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Desenho espelhado ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "desenho-espelhado",
    name: "Desenho espelhado",
    blurb: "Desenhe a segunda metade da imagem, refletida em relação ao eixo.",
    page: {
      title: "Desenho espelhado: complete a outra metade simétrica",
      description:
        "Desenho espelhado, um jogo de raciocínio espacial: complete a metade simétrica da imagem em relação ao eixo. Como funciona e dicas de desenho simétrico.",
      h1: "Desenho espelhado: complete a metade simétrica",
      cluster: "desenho espelhado · desenho simétrico · desenhar no espelho",
      lead:
        "Metade de uma imagem está desenhada numa grade. Desenhe a outra metade: um reflexo exato em relação ao eixo tracejado.",
      howToPlay: [
        { title: "Comece no eixo", text: "Toque no ponto de partida da linha tracejada." },
        { title: "Desenhe", text: "Deslize o dedo. A linha fica reta, e cada canto é fixado quando você muda de direção." },
        { title: "Corrija com cuidado", text: "Se voltar sobre a própria linha, ela é apagada, mas cada canto apagado custa precisão." },
        { title: "Chegada", text: "Chegue ao círculo final e veja como ficou exata a sua metade." },
      ],
      sections: [
        {
          id: "por-que-e-dificil",
          h2: "Por que o desenho simétrico é mais difícil do que parece",
          blocks: [
            {
              t: "p",
              text: "Um espelho inverte esquerda e direita, mas deixa cima e baixo iguais. A mão, por outro lado, tende a copiar a forma do jeito que está, então cada curva é uma pequena decisão: na direção do eixo ou para longe dele? Quanto mais a linha se afasta do eixo, mais fácil é perder a distância: uma casa de erro no primeiro canto vai junto até a chegada.",
            },
            {
              t: "table",
              head: ["Nível", "O que se vê enquanto você desenha"],
              rows: [
                ["1–10", "O caminho certo como uma pista clarinha"],
                ["11+", "Nada: você desenha às cegas e a solução aparece no fim"],
                ["Mais alto", "Mais cantos e várias partes separadas na imagem"],
              ],
            },
            shot("Desenho espelhado", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "dicas",
          h2: "Como desenhar a outra metade com precisão",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Percorra antes com os olhos", text: "Uma olhada rápida no modelo antes de começar poupa apagar depois." },
                { title: "Conte casas em vez de calcular no olho", text: "Cada canto refletido está à mesma distância do eixo que o original." },
                { title: "Canto a canto", text: "Encontre o próximo canto do modelo, reflita a posição e só então trace a linha." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Não é a “tarefa do espelho” de laboratório",
              text: "Na tarefa clássica de laboratório, a pessoa contorna uma figura vendo a própria mão só num espelho. Aqui você vê sua mão normalmente e é você quem desenha a metade refletida.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "O que este jogo treina?", a: "O raciocínio espacial: manter uma forma na cabeça e virá-la. É um exercício agradável dessa habilidade específica; a pesquisa não confirma promessas de um benefício amplo para o cérebro." },
        { q: "É o mesmo que desenhar no espelho?", a: "Não. Na tarefa clássica, a pessoa contorna uma figura vendo a mão num espelho. Aqui a mão aparece normalmente e quem desenha a metade refletida da imagem é você." },
        { q: "O jogo é grátis?", a: "É um jogo Premium e faz parte da assinatura Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Adivinhe a emoção ─────────────────────────
  {
    key: "read-the-face",
    slug: "expressoes-faciais",
    name: "Adivinhe a emoção",
    blurb: "Diga a emoção do rosto: de um grande sorriso a um lampejo de desprezo.",
    page: {
      title: "Expressões faciais: jogo para reconhecer emoções no rosto",
      description:
        "O jogo “Adivinhe a emoção”: diga que emoção as expressões faciais mostram, do sorriso ao desprezo, e aprenda a separar as parecidas. Microexpressões, sem mitos.",
      h1: "Expressões faciais: reconheça a emoção no rosto",
      cluster: "expressões faciais · microexpressões · reconhecer emoções",
      lead:
        "O jogo é simples: aparece um rosto e você diz qual emoção a expressão facial mostra. Nos níveis altos, as expressões ficam mais sutis, aparecem só por frações de segundo ou só os olhos ficam visíveis.",
      howToPlay: [
        { title: "Observe", text: "Aparece um rosto. Toque na emoção que ele expressa." },
        { title: "Responda rápido", text: "Quanto mais rápida a resposta, mais pontos por rosto." },
        { title: "Aprenda com os erros", text: "Errou? O rosto aparece com toda a intensidade e o nome certo se acende." },
        { title: "Avance", text: "As emoções ficam mais sutis e as respostas, mais parecidas. Mais adiante o rosto aparece só por um instante, e às vezes só se veem os olhos." },
      ],
      sections: [
        {
          id: "diferencas",
          h2: "Expressões faciais parecidas: no que prestar atenção",
          blocks: [
            {
              t: "table",
              caption: "Reconhecer emoções: no que prestar atenção",
              head: ["Emoção", "Sinais no rosto"],
              rows: [
                ["**Alegria** (verdadeira)", "As bochechas sobem e aparecem ruguinhas perto dos olhos. Um sorriso de educação costuma ficar só nos lábios."],
                ["**Surpresa**", "As sobrancelhas sobem em arco, os olhos se arregalam e o queixo cai."],
                ["**Medo**", "Os olhos também se arregalam, mas as sobrancelhas se juntam e os lábios se esticam para os lados."],
                ["**Raiva**", "Sobrancelhas baixas e juntas, lábios apertados."],
                ["**Nojo**", "O nariz se franze e o lábio superior sobe."],
                ["**Desprezo**", "É assimétrico: um canto da boca se contrai e sobe."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Medo ou surpresa?",
              text: "Os dois arregalam os olhos. Olhe as sobrancelhas: erguidas em arco, surpresa; juntas, medo.",
            },
            shot("Adivinhe a emoção", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "rostos",
          h2: "Como os rostos são desenhados",
          blocks: [
            {
              t: "p",
              text: "Os rostos são desenhados pelo próprio app a partir dos movimentos musculares que compõem cada expressão, segundo o **Sistema de Codificação da Ação Facial (FACS)** usado pelos pesquisadores. Assim o jogo pode definir com precisão a intensidade de uma expressão e mostrar a mesma emoção em rostos de idades e aparências diferentes.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emoções: as seis clássicas e o desprezo" },
                { value: "1", label: "delas aparece só de um lado do rosto" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Sobre as microexpressões",
              text: "O rápido lampejo do rosto nos níveis altos lembra o que se chama de microexpressões. Mas é um exercício de atenção aos rostos, não um “detector de mentiras”: pela expressão facial não dá para saber com segurança se alguém está mentindo.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Dá para aprender a reconhecer melhor as emoções?", a: "Com prática, as pessoas reconhecem expressões faciais mais rápido e com mais precisão nesse tipo de tarefa. Numa conversa real entram também o contexto, a voz e a postura, então encare o jogo como um treino de atenção, não como um teste de empatia." },
        { q: "Quais emoções há no jogo?", a: "Alegria, tristeza, raiva, medo, surpresa, nojo e desprezo, em intensidades diferentes." },
        { q: "É um teste de inteligência emocional?", a: "Não. Os testes de inteligência emocional são questionários sobre comportamento e relações. “Adivinhe a emoção” é um jogo para reconhecer expressões faciais." },
        { q: "O jogo é grátis?", a: "É um jogo Premium e faz parte da assinatura Premium. “Leia o rosto”, um jogo mais rápido sobre expressões agradáveis e desagradáveis, também é Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Rastreamento de linhas ─────────────────────────
  {
    key: "line-tracing",
    slug: "rastreamento-de-linhas",
    name: "Rastreamento de linhas",
    blurb: "Siga uma linha no emaranhado só com os olhos e descubra onde ela termina.",
    page: {
      title: "Rastreamento de linhas: jogo de rastreamento visual",
      description:
        "O jogo “Rastreamento de linhas”: siga uma linha só com os olhos através de um emaranhado e encontre o fim. Baseado num teste clássico de rastreamento visual.",
      h1: "Rastreamento de linhas: siga as linhas com os olhos",
      cluster: "rastreamento de linhas · rastreamento visual · labirinto de linhas",
      lead:
        "À esquerda, algarismos; à direita, letras; no meio, um emaranhado de linhas que se cruzam. É preciso seguir as linhas com os olhos: escolha uma e toque na letra em que ela termina.",
      howToPlay: [
        { title: "Ache o começo", text: "Abaixo do emaranhado aparece um algarismo. Procure a linha dele à esquerda." },
        { title: "Siga com os olhos", text: "Acompanhe a linha por todos os cruzamentos, sem usar o dedo." },
        { title: "Toque no fim", text: "Toque na letra em que a linha termina." },
        { title: "Avance", text: "Nos níveis altos há mais linhas, mais cruzamentos e mais voltas." },
      ],
      sections: [
        {
          id: "origem",
          h2: "De onde vem a ideia",
          blocks: [
            {
              t: "p",
              text: "O jogo se baseia no **Groffman Visual Tracing Test**, uma tarefa de rastreamento visual da pesquisa sobre visão e atenção em que se segue uma linha com o olhar por um emaranhado, sem ajuda do dedo. Os olhos precisam se manter num caminho enquanto dezenas de outros tentam desviá-los.",
            },
            shot("Rastreamento de linhas", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "dicas",
          h2: "Como seguir uma linha sem se perder",
          blocks: [
            {
              t: "ul",
              items: [
                "**Vá mais devagar nos cruzamentos.** A maioria dos erros acontece onde duas linhas se encontram em ângulo agudo. Confira para onde sua linha vai antes de continuar.",
                "**Não use as mãos.** Com o dedo é mais fácil, e justamente por isso este jogo é sobre os olhos.",
                "**Perdeu a linha? Comece de novo.** Volte ao início em vez de chutar no meio do emaranhado.",
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Por que os cruzamentos enganam",
              text: "A vista tende a seguir o caminho mais suave: num cruzamento, o olhar continua na direção em que vinha, mesmo que a linha real faça uma curva. Os psicólogos da Gestalt chamaram isso de princípio da boa continuidade. Por isso os cruzamentos em ângulo agudo e as curvas que se tocam são as armadilhas mais eficazes do jogo: ali vale frear e conferir.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Outro exercício só para os olhos",
              text: "A tabela de Schulte: encontre os números de 1 a 25 em ordem com a visão periférica.",
              button: "Experimentar online",
            },
          ],
        },
      ],
      faq: [
        { q: "O que este jogo treina?", a: "Seguir uma linha entre distrações exige rastreamento visual e atenção seletiva. Como em todo jogo para o cérebro, você melhora sobretudo no próprio jogo." },
        { q: "Por que não dá para seguir a linha com o dedo?", a: "Com o dedo é muito mais fácil: ele marca o lugar enquanto os olhos se distraem. A graça do exercício é que só o olhar mantenha o caminho." },
        { q: "O jogo é grátis?", a: "Sim, é um dos jogos gratuitos do Brainura, sem anúncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matemoji ─────────────────────────
  {
    key: "mathmoji",
    slug: "desafios-matematicos-com-figuras",
    name: "Matemoji",
    blurb: "Equações com desenhos: descubra quanto vale cada figura e resolva a última linha.",
    page: {
      title: "Desafios matemáticos com figuras: equações com emojis",
      description:
        "Desafios matemáticos com figuras e emojis: descubra o número escondido em cada símbolo e resolva a última equação. Um exemplo resolvido e as pegadinhas típicas.",
      h1: "Desafios matemáticos com figuras: o jogo “Matemoji”",
      cluster: "desafios matemáticos com figuras · desafio dos emojis · equações com imagens",
      lead:
        "Várias equações com símbolos no lugar dos números. Descubra quanto vale cada figura e resolva a última linha. No Brainura, o jogo se chama “Matemoji”.",
      howToPlay: [
        { title: "Observe", text: "Cada símbolo representa um número específico." },
        { title: "Resolva passo a passo", text: "Comece pela equação que tem uma só incógnita e depois substitua." },
        { title: "Responda", text: "Resolva a última linha e escolha a resposta certa." },
      ],
      sections: [
        {
          id: "exemplo",
          h2: "Passo a passo: um exemplo resolvido",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Só há um tipo de símbolo, então uma maçã vale **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + duas bananas = 18, então uma banana vale **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Matemoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "pegadinhas",
          h2: "Como não cair nas pegadinhas",
          blocks: [
            {
              t: "p",
              text: "As respostas falsas não são aleatórias: elas vêm de erros típicos. Então, se uma resposta parecer fácil demais, confira:",
            },
            {
              t: "ul",
              items: [
                "**sinal trocado**: ler + como −;",
                "**fator esquecido**: contar um símbolo uma vez em vez de duas;",
                "resposta **com um a mais ou a menos**;",
                "**valores trocados** entre dois símbolos.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Em algumas tarefas a pergunta vem ao contrário: pede-se o valor de um símbolo ou o sinal que falta na equação. Leia primeiro o que está sendo perguntado e depois calcule.",
            },
          ],
        },
        {
          id: "por-que-viralizam",
          h2: "Por que esses desafios viralizam na internet",
          blocks: [
            {
              t: "p",
              text: "As equações com desenhos parecem brincadeira, mas são álgebra de verdade: cada símbolo é uma variável, e a solução é a mesma substituição da escola. Figuras simples e uma última linha com pegadinha: por isso elas são compartilhadas e a resposta vira discussão.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Preciso ser bom em matemática?", a: "Não. As contas são simples; a dificuldade está em ler com atenção e na lógica passo a passo." },
        { q: "São desafios para crianças?", a: "Os primeiros níveis qualquer pessoa resolve, mas depois as tarefas com pegadinha são pensadas para adultos: armadilhas nas respostas e perguntas ao contrário." },
        { q: "“Matemoji” é grátis?", a: "É um jogo Premium e faz parte da assinatura Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Cobra matemática ─────────────────────────
  {
    key: "math-snake",
    slug: "cobra-matematica",
    name: "Cobra matemática",
    blurb: "Leve a cobra até a resposta certa da conta: um número errado encerra a partida.",
    page: {
      title: "Cobra matemática: coma a resposta certa da conta",
      description:
        "A cobra matemática é o jogo da cobrinha com contas: leve a cobra até a resposta certa; um número errado encerra a partida. Regras e dicas para ir mais longe.",
      h1: "Cobra matemática: o jogo da cobrinha com contas",
      cluster: "cobra matemática · jogo da cobrinha com contas · jogo de matemática",
      lead:
        "O clássico jogo da cobrinha com uma novidade: acima do tabuleiro há uma conta, e a cobra precisa comer a resposta certa. Se morder o número errado, a partida acaba.",
      howToPlay: [
        { title: "Resolva", text: "Faça a conta do balão." },
        { title: "Conduza", text: "Com as setas de direção você leva a cobra até a resposta certa." },
        { title: "Sem erros", text: "Um número errado encerra a partida na hora." },
        { title: "Cresça", text: "Cada resposta certa traz uma conta nova e uma cobra mais comprida. As paredes deixam você sair do outro lado, mas morder a si mesmo é proibido." },
      ],
      sections: [
        {
          id: "duas-tarefas",
          h2: "Duas tarefas ao mesmo tempo",
          blocks: [
            {
              t: "p",
              text: "O jogo obriga você a calcular e a planejar um caminho ao mesmo tempo. Não dá para parar e pensar: a cobra não para de andar, então a resposta precisa vir enquanto você já está conduzindo. Mais adiante as contas ficam mais difíceis e a cobra fica mais rápida e mais comprida.",
            },
            {
              t: "p",
              text: "Por isso, aqui os erros vêm mais do caminho do que da conta: enquanto procura a resposta, você precisa saber onde estão a cabeça e a cauda e qual caminho até o número certo continua livre. O cálculo mental e o planejamento do caminho disputam a mesma atenção.",
            },
            {
              t: "compare",
              good: { title: "Tem conserto", items: ["Uma curva errada", "Uma volta longa", "Atravessar a parede"] },
              bad: { title: "Fim de jogo", items: ["Comer um número errado", "Morder a própria cauda"] },
            },
            shot("Cobra matemática", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "dicas",
          h2: "Dicas",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Primeiro resolva, depois conduza", text: "Uma curva errada tem conserto; um número errado, não." },
                { title: "Use as paredes", text: "Sair por um lado e entrar pelo outro costuma ser o caminho mais curto." },
                { title: "Fique de olho na cauda", text: "Quando a cobra crescer, faça as voltas de um jeito que sobre espaço para a próxima curva." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Jogo Premium",
              text: "Os jogos Premium fazem parte da assinatura Premium. Um bom começo é a “Matemática rápida”, o treino gratuito de cálculo mental.",
            },
          ],
        },
      ],
      faq: [
        { q: "Que matemática há na cobra?", a: "Cálculo mental rápido que fica mais difícil ao longo da partida." },
        { q: "Qual é a diferença para o jogo da cobrinha comum?", a: "Os controles são os mesmos, mas só há uma “comida” certa: a resposta da conta. Qualquer outro número encerra a partida, então primeiro calcule e depois conduza." },
        { q: "A cobra matemática é grátis?", a: "É um jogo Premium e faz parte da assinatura Premium. A alternativa gratuita é a “Matemática rápida”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Leitura espelhada ─────────────────────────
  {
    key: "mirror-reading",
    slug: "leitura-espelhada",
    name: "Leitura espelhada",
    blurb: "Leia um texto refletido e responda a uma pergunta sobre ele.",
    page: {
      title: "Leitura espelhada: escrita espelhada e texto invertido",
      description:
        "Leitura espelhada no Brainura: um texto curto em escrita espelhada ou de cabeça para baixo, depois uma pergunta. Por que é difícil e como ler mais rápido.",
      h1: "Leitura espelhada: leia a escrita espelhada",
      cluster: "leitura espelhada · escrita espelhada · texto invertido",
      lead:
        "Um texto curto aparece em escrita espelhada, como num espelho. Leia antes que o tempo acabe e responda a uma pergunta sobre ele. O jogo tem um irmão, “Texto invertido”, em que o texto aparece de cabeça para baixo.",
      howToPlay: [
        { title: "Leia", text: "Leia com atenção o texto refletido. Você tem o tempo que seu nível permitir." },
        { title: "Responda", text: "Responda a uma pergunta sobre o que leu." },
        { title: "Avance", text: "Nos níveis altos algumas palavras somem, as letras se juntam e o texto fica inclinado." },
      ],
      sections: [
        {
          id: "por-que-e-dificil",
          h2: "Por que é difícil ler um texto refletido",
          blocks: [
            { t: "p", text: "Um leitor experiente reconhece uma palavra inteira num relance. Se o texto for refletido, esse atalho se quebra:" },
            {
              t: "ul",
              items: [
                "letras como **b** e **d**, **p** e **q** viram umas as outras;",
                "as formas conhecidas das palavras desaparecem;",
                "os olhos precisam andar da direita para a esquerda.",
              ],
            },
            {
              t: "p",
              text: "Você vai mais devagar e lê quase letra por letra; depois, aos poucos, acelera quando as formas refletidas ficam familiares. E como depois do texto vêm perguntas, não basta decifrar: é preciso guardar o conteúdo enquanto a atenção está nas letras.",
            },
            shot("Leitura espelhada", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "dois-jogos",
          h2: "Dois jogos, dois giros",
          blocks: [
            {
              t: "table",
              head: ["Jogo", "Como o texto está virado", "Acesso"],
              rows: [
                ["**Texto invertido**", "De cabeça para baixo", "Grátis"],
                ["**Este jogo**", "Refletido da esquerda para a direita", "Premium"],
              ],
            },
            {
              t: "quote",
              text: "O mestre mais famoso da escrita espelhada é Leonardo da Vinci: ele encheu seus cadernos com letra refletida, da direita para a esquerda.",
            },
          ],
        },
        {
          id: "dicas",
          h2: "Como ler mais rápido",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Comece pela direita", text: "Procure o começo da linha e leia em blocos de duas ou três palavras." },
                { title: "Apoie-se no sentido", text: "Quando o assunto fica claro, muitas palavras se adivinham pelas primeiras letras." },
                { title: "Não volte", text: "Continue lendo: as perguntas são sobre o essencial, não sobre cada palavra." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "E com que velocidade você lê um texto normal?",
              text: "Meça grátis sua velocidade de leitura: palavras por minuto e uma checagem da compreensão.",
              button: "Fazer o teste",
            },
          ],
        },
      ],
      faq: [
        { q: "Ler textos refletidos serve para alguma coisa?", a: "É um jeito divertido de tornar difícil uma habilidade automática, e com prática você lê mais rápido. Não há provas de que isso melhore a leitura ou o raciocínio em geral: encare como um desafio." },
        { q: "Qual é a diferença para a escrita espelhada?", a: "São dois lados da mesma coisa: na escrita espelhada se escreve com letra refletida, como Leonardo; aqui você lê esse tipo de texto." },
        { q: "Os jogos de leitura são grátis?", a: "“Texto invertido” é grátis; “Leitura espelhada” é Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Teste de Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "teste-de-bourdon",
    name: "Teste de Bourdon",
    blurb: "O teste de cancelamento de Bourdon como jogo: encontre e conte todos os alvos da grade.",
    page: {
      title: "Teste de Bourdon online: atenção concentrada em jogo",
      description:
        "O teste de Bourdon como jogo de atenção concentrada: conte letras, algarismos, faces de dado ou constelações na grade. Como funciona e como evitar erros.",
      h1: "Teste de Bourdon: o clássico da atenção virou jogo",
      cluster: "teste de Bourdon · teste de cancelamento · teste de atenção concentrada",
      lead:
        "No Brainura, o teste é uma grade cheia de símbolos e um alvo. Percorra a grade com atenção, conte cada vez que o alvo aparece e escolha o número certo antes que o tempo acabe.",
      howToPlay: [
        { title: "Veja o alvo", text: "Acima da grade há uma letra, um algarismo, uma face de dado ou uma constelação." },
        { title: "Percorra e conte", text: "Conte cada vez que o alvo aparece na grade." },
        { title: "Escolha o número", text: "Escolha a quantidade certa entre as respostas." },
        { title: "Chegue a tempo", text: "Responda antes que o tempo acabe. Nos níveis altos as grades são mais densas e os símbolos, mais parecidos." },
      ],
      sections: [
        {
          id: "modos",
          h2: "Quatro modos",
          blocks: [
            {
              t: "table",
              head: ["Modo", "O que você conta", "Onde está a dificuldade"],
              rows: [
                ["**Letras**", "A letra-alvo", "Letras parecidas, como b e d"],
                ["**Números**", "O algarismo-alvo", "Algarismos parecidos, como 6 e 9"],
                ["**Pontos de dado**", "Uma face do dado", "Distinguir num relance cinco pontos de seis"],
                ["**Constelações**", "Um padrão de estrelas", "Padrões em vez de símbolos"],
              ],
            },
            shot("Teste de Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "o-que-e",
          h2: "O que é este teste?",
          blocks: [
            {
              t: "p",
              text: "A tarefa remonta ao psicólogo francês **Benjamin Bourdon**, que no fim do século XIX descreveu um teste em que era preciso riscar letras. Suas variações, os **testes de cancelamento**, ainda são usadas em psicologia para observar a constância e a seletividade da atenção concentrada: com que regularidade a pessoa percorre o material sem deixar alvos passarem nem marcar os que não são.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Um jogo, não um diagnóstico",
              text: "Em escolas, clínicas e exames psicotécnicos, os testes de atenção são instrumentos de avaliação com metodologia rigorosa. Aqui é um jogo para adultos treinarem: o resultado não serve como teste de atenção nem como preparação garantida para um exame.",
            },
          ],
        },
        {
          id: "dicas",
          h2: "Como fazer o teste de cancelamento sem erros",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Percorra com método", text: "Linha por linha, como ao ler. Pular pela grade é a principal fonte de esquecimentos e de contagens duplas." },
                { title: "Conte mentalmente enquanto avança", text: "Leve a contagem conforme anda, em vez de tentar ver o total num relance." },
                { title: "Confira os parecidos", text: "Uma segunda olhada rápida sai mais barata do que uma resposta errada." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Outra tarefa clássica de atenção",
              text: "O teste de Stroop: diga a cor, não a palavra, e meça seu efeito de interferência.",
              button: "Experimentar online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "O que o teste de cancelamento avalia?", a: "A constância e a seletividade da atenção: a capacidade de procurar um alvo entre símbolos que distraem, por um bom tempo e com precisão. A versão em jogo serve para treinar, não para avaliar." },
        { q: "O teste de Bourdon é o mesmo que o teste de atenção concentrada (AC)?", a: "Não exatamente. O teste de Bourdon é a variação mais conhecida de teste de cancelamento. O Teste AC, usado no Brasil em avaliações psicológicas, e o teste d2 são outros instrumentos da mesma família, com regras e normas próprias." },
        { q: "O jogo é grátis?", a: "É um jogo Premium e faz parte da assinatura Premium." },
      ],
      updated: U,
    },
  },
];
