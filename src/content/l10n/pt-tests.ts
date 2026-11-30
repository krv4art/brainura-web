// Páginas de testes em português (pt.brainura.app, 30.11.2026): o mesmo conjunto de páginas de en/ru/uk/de/es.
// Núcleos — docs/growth/seo/pages/tests/<key>.pt.md, estado — STATUS_pt.md (repo do app).
// Princípio: acima da dobra, a ferramenta e uma linha do que fazer; abaixo, degraus de profundidade.
// Fatos e fontes como em EN/DE/ES. Variante brasileira, «você» como no app, aspas “…”.
// Frequências — Google Keyword Planner, Brasil + Portugal, 30.11.2026 (semantics_pt.md).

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

/** Endereços em português (para os links do texto). */
const P = {
  schulte: "/testes-cognitivos/tabela-de-schulte",
  reaction: "/testes-cognitivos/teste-de-reflexo",
  stroop: "/testes-cognitivos/teste-de-stroop",
  memory: "/testes-cognitivos/teste-de-memoria",
  reading: "/testes-cognitivos/teste-de-velocidade-de-leitura",
  speedReading: "/artigos/leitura-dinamica",
  avgReading: "/artigos/velocidade-media-de-leitura",
  memoryArticle: "/artigos/como-melhorar-a-memoria",
  mirrorReading: "/jogos-de-raciocinio/leitura-espelhada",
};

export const PT_TESTS: TestPageContent[] = [
  // ───────────────────────── Tabela de Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "tabela-de-schulte",
    name: "Tabela de Schulte",
    blurb: "Encontre os números de 1 a 25 em ordem. O clássico da atenção e da busca visual.",
    title: "Tabela de Schulte online: exercício de atenção grátis",
    description:
      "Faça a tabela de Schulte online: encontre os números em ordem, escolha um tamanho de 3×3 a 7×7 e meça seu tempo. Instruções, dicas e a tabela vermelha e preta.",
    h1: "Tabela de Schulte online",
    lead:
      "Encontre os números de 1 a 25 em ordem o mais rápido que puder: escolha o tamanho, toque em “Começar” e toque nos números um após o outro. Os erros são contados, mas não param o relógio.",
    sections: [
      {
        id: "o-que-e",
        h2: "O que é a tabela de Schulte?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "tabela clássica, números de 1 a 25" },
              { value: "3×3 – 7×7", label: "tamanhos nesta página" },
              { value: "≈ 5 min", label: "por dia já bastam" },
            ],
          },
          {
            t: "p",
            text: "É um quadrado com os números fora de ordem: sua tarefa é achá-los em ordem crescente. O nome vem do psiquiatra alemão Walter Schulte. No início, servia para observar a atenção: quanto tempo a pessoa leva para entrar na tarefa, se mantém um ritmo estável e quando o cansaço aparece.",
          },
          {
            t: "p",
            text: "Hoje ela é usada principalmente como exercício: os cursos de leitura dinâmica a propõem para o olhar abranger mais de uma vez, e muita gente simplesmente faz as tabelas como um aquecimento curto da concentração antes de trabalhar ou estudar.",
          },
        ],
      },
      {
        id: "como-fazer",
        h2: "Como fazer o exercício",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Escolha o tamanho", text: "Para começar, 3×3 ou 4×4 servem bem; a clássica é a de 5×5." },
              { title: "Toque em “Começar”", text: "Os números aparecem e o tempo começa a correr." },
              { title: "Toque em ordem", text: "Primeiro o 1, depois o 2, o 3 e assim por diante até o último. Os números encontrados ficam apagados." },
              { title: "Veja o resultado", text: "No último número o relógio para, e você vê o tempo e os erros." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "O olhar no centro",
            text: "Nas tabelas de lado par (4×4, 6×6) há um pontinho vermelho no centro; nas de lado ímpar, a casa central. Fixe o olhar ali e procure o próximo número com a visão periférica, em vez de olhar as casas uma por uma.",
          },
        ],
      },
      {
        id: "plano-semanal",
        h2: "Como treinar: um plano semanal simples",
        blocks: [
          {
            t: "table",
            head: ["Dia", "O que fazer", "Para quê"],
            rows: [
              ["1–2", "Duas ou três tabelas de 4×4, sem pressa", "Aprender a técnica: centro, olhar, ordem"],
              ["3–4", "Três tabelas de 5×5", "O tamanho clássico e o seu primeiro recorde"],
              ["5", "Uma de 5×5 e uma de 6×6", "Conferir que o progresso não foi sorte"],
              ["6–7", "De três a cinco tabelas de 5×5 no horário que for melhor para você", "Comparar a manhã com a noite"],
            ],
            note: "É um exemplo, não uma regra: a regularidade importa mais que o número de tabelas.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Erros comuns",
            text: "Correr atrás do tempo à custa da precisão, fixar a vista em cada número em vez de usar a visão periférica e continuar treinando quando o cansaço já piora o resultado.",
          },
        ],
      },
      {
        id: "dicas",
        h2: "Dicas para ficar mais rápido",
        blocks: [
          {
            t: "ul",
            items: [
              "**Relaxe o olhar.** Pular de casa em casa é lento; um olhar suave no centro ajuda a captar os números das bordas.",
              "**Passe os olhos pela tabela inteira antes.** Antes de procurar o 1, percorra todas as casas uma vez: algumas posições vão ficar na memória sozinhas.",
              "**Mantenha um ritmo regular.** A pressa traz erros e a busca por números que você já tocou. Primeiro a precisão; a velocidade vem depois.",
              "**Passe para uma tabela maior quando ficar fácil.** Se a de 5×5 sai sem esforço, experimente 6×6 e 7×7.",
              "**Pare enquanto ainda estiver melhorando.** De três a cinco tabelas bastam; se o tempo voltar a subir, é o sinal para parar.",
            ],
          },
        ],
      },
      {
        id: "vermelha-e-preta",
        h2: "A tabela vermelha e preta de Gorbov e outras variações",
        blocks: [
          {
            t: "table",
            head: ["Variação", "Como é", "O que acrescenta"],
            rows: [
              ["**Letras**", "O alfabeto no lugar dos números", "Uma ordem nova para procurar"],
              ["**Ao contrário**", "Do 25 ao 1", "Quebra o hábito de contar para a frente"],
              ["**Tabela vermelha e preta** (Gorbov-Schulte)", "Números de duas cores: os pretos em ordem crescente e os vermelhos em ordem decrescente, alternando", "Alternar a atenção entre duas tarefas"],
            ],
          },
          {
            t: "p",
            text: "A tabela vermelha e preta de Gorbov é bem mais difícil que a comum: é preciso levar duas contagens ao mesmo tempo, e isso já é um exercício de troca de atenção. Essas variações valem a pena quando a versão comum ficar fácil demais.",
          },
        ],
      },
      {
        id: "beneficios",
        h2: "O que este exercício traz e o que não traz",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Traz",
              items: ["Uma busca de números na tabela bem mais rápida", "Um aquecimento curto e honesto para a atenção", "Perceber como o sono e o cansaço afetam sua concentração"],
            },
            bad: {
              title: "Não traz (segundo os dados atuais)",
              items: ["Ler muito mais rápido sem perder compreensão", "Mais atenção no dia a dia fora da própria tabela"],
            },
          },
          {
            t: "p",
            text: "Uma revisão das pesquisas sobre leitura mostra que exercícios para os olhos não fazem ninguém ler muito mais rápido sem prejuízo da compreensão. E uma revisão sobre o “treino cerebral” concluiu que os ganhos costumam ficar na tarefa treinada. Por isso, encare a tabela como um exercício de concentração, não como um atalho para a leitura dinâmica.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Outra tarefa para a atenção",
            text: "O teste de Stroop: diga a cor da tinta, não a palavra, e veja como a leitura automática se intromete.",
            button: "Fazer o teste",
          },
          {
            t: "p",
            text: "A velocidade pura você mede no [teste de reflexo](/testes-cognitivos/teste-de-reflexo).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "O que é uma tabela de Schulte?",
        a: "Um quadrado (o clássico é de 5×5) com os números de 1 a 25 fora de ordem. É preciso encontrá-los e marcá-los em ordem crescente o mais rápido possível. Ela é usada para treinar a atenção, a busca visual e a visão periférica.",
      },
      {
        q: "O que esse exercício treina?",
        a: "Principalmente a busca visual e uma atenção estável: você aprende a achar rápido o número procurado entre outros parecidos. Muitas vezes se diz que ele amplia o campo visual, mas não há provas convincentes disso. É mais honesto falar do treino desta tarefa em particular.",
      },
      {
        q: "Qual é um bom tempo numa tabela de 5×5?",
        a: "Não existe uma norma geral para as versões online: o tempo depende do aparelho, do tamanho da tabela e de como você toca na tela. Nos primeiros treinos o resultado costuma melhorar rápido, então acompanhe o seu próprio recorde em vez de se comparar com os outros.",
      },
      {
        q: "Quanto tempo por dia devo treinar?",
        a: "Algumas tabelas bastam, cerca de 5 minutos por dia. Sessões curtas e regulares são melhores que uma longa, e quando você se cansa o tempo para de melhorar.",
      },
      {
        q: "Ajuda a ler mais rápido?",
        a: "Os cursos de leitura dinâmica a propõem para o olhar abranger mais de uma vez. Os pesquisadores da leitura são céticos: sozinha, ela não faz você ler mais rápido com compreensão plena. É um exercício de concentração, não um atalho para a leitura dinâmica.",
      },
      {
        q: "Para onde olhar: mover os olhos ou fixar o centro?",
        a: "O conselho clássico é manter o olhar perto do centro e procurar os números com a visão periférica. Comece procurando livremente e experimente fixar o centro quando ganhar velocidade.",
      },
      {
        q: "O que é a tabela vermelha e preta?",
        a: "Uma variação mais difícil (a tabela de Gorbov-Schulte) com números de duas cores. É preciso marcar alternadamente os pretos em ordem crescente e os vermelhos em ordem decrescente, então você troca de tarefa o tempo todo.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Um exercício de atenção por dia, no seu bolso",
      body: "O jogo “Tabelas de Schulte” do Brainura cresce com você nível a nível, junto com outros 25 jogos curtos para memória, atenção e lógica. Sem anúncios.",
    },
    updated: U,
  },

  // ───────────────────────── Teste de reflexo ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "teste-de-reflexo",
    name: "Teste de reflexo",
    blurb: "Clique assim que o quadro ficar verde. Cinco tentativas e sua média em milissegundos.",
    title: "Teste de reflexo online: meça seu tempo de reação",
    description:
      "Teste de reflexo online e grátis: clique assim que o quadro ficar verde e meça seu tempo de reação em milissegundos. Referências e o que influencia o resultado.",
    h1: "Teste de reflexo online",
    lead:
      "Espere o quadro ficar verde e clique o mais rápido que puder (ou toque na tela, ou aperte a barra de espaço). Em cinco tentativas, você descobre seu tempo de reação médio em milissegundos. Grátis e sem cadastro.",
    sections: [
      {
        id: "como-funciona",
        h2: "Como funciona o teste de reflexo",
        blocks: [
          { t: "p", text: "É um teste de **reação simples**: um sinal, uma resposta." },
          {
            t: "steps",
            items: [
              { title: "Comece", text: "Clique no quadro: ele fica vermelho." },
              { title: "Espere", text: "Entre 1,5 e 4,5 segundos: tentar adivinhar o momento não funciona." },
              { title: "Clique no verde", text: "O tempo começa quando o quadro fica verde e para com seu clique, toque ou tecla." },
              { title: "Cinco vezes", text: "Você vê cada tempo, a tentativa mais rápida, a mais lenta e a média." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Para medir seu reflexo de verdade, olhe a **média**, não cliques soltos: um golpe de sorte não diz nada, e cinco tentativas seguidas compensam o acaso. Sua melhor média fica salva neste navegador.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Tempo de reação humano: o que é normal?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "para a luz, em laboratório" },
              { value: "≈ 160 ms", label: "para o som, em laboratório" },
              { value: "250–350 ms", label: "o comum em testes de navegador" },
            ],
          },
          {
            t: "p",
            text: "O tempo de reação humano é medido há mais de 150 anos. As revisões de estudos de laboratório indicam, para universitários, cerca de 190 ms para a luz e 160 ms para o som, medidos com aparelhos que quase não acrescentam atraso próprio.",
          },
          {
            t: "p",
            text: "Um teste online sempre marca mais. Um monitor de 60 Hz só desenha uma imagem a cada 16,7 ms, o navegador demora para mostrar o quadro verde, e o mouse, o teclado e principalmente as telas sensíveis ao toque acrescentam seu próprio atraso. A mesma pessoa pode ter resultados com 30–60 ms de diferença em dois aparelhos.",
          },
          {
            t: "table",
            head: ["Média neste teste", "O que costuma significar"],
            rows: [
              ["Menos de 200 ms", "Muito rápido, ou um equipamento muito rápido (mouse com fio, tela de alta frequência)"],
              ["200–250 ms", "Reflexo rápido"],
              ["250–350 ms", "A faixa comum em testes de navegador"],
              ["Mais de 350 ms", "Mais lento que o comum: muitas vezes celular, cansaço ou distração"],
            ],
            note: "É uma referência, não uma norma. O teste não substitui um exame médico: um resultado não diz nada sobre sua saúde.",
          },
        ],
      },
      {
        id: "luz-som",
        h2: "Luz ou som: a que reagimos mais rápido?",
        blocks: [
          {
            t: "p",
            text: "Reagimos mais rápido a sons do que à luz: em laboratório, cerca de 160 ms contra 190 ms. Por isso, um teste de reação com sinal sonoro sempre dá valores melhores que um visual, e os resultados de testes diferentes não podem ser comparados diretamente.",
          },
          {
            t: "p",
            text: "Aqui o sinal é visual: o quadro muda de cor. Então a tela, a distância em que você está e a luz do ambiente também influenciam o resultado.",
          },
        ],
      },
      {
        id: "o-que-influencia",
        h2: "O que influencia o tempo de reação",
        blocks: [
          {
            t: "table",
            head: ["Fator", "Efeito"],
            rows: [
              ["**Sono**", "Dormir pouco deixa o reflexo mais lento de forma confiável, mais irregular, e provoca lapsos de atenção."],
              ["**Idade**", "Uma análise com milhares de adultos do Reino Unido mostrou que a reação simples fica mais lenta com a idade e que as diferenças entre as pessoas aumentam."],
              ["**Atenção**", "Pensamentos que se dispersam, um celular que vibra ou uma série longa custam milissegundos."],
              ["**Aquecimento**", "As primeiras tentativas de uma série costumam ser as mais lentas."],
              ["**Aparelho**", "Frequência da tela, atraso de entrada e carga do navegador."],
            ],
          },
        ],
      },
      {
        id: "simples-escolha",
        h2: "Reação simples e reação de escolha",
        blocks: [
          {
            t: "table",
            head: ["Tarefa", "O que o cérebro precisa fazer", "Exemplo"],
            rows: [
              ["**Simples**", "Detectar um sinal e dar uma resposta", "Este teste"],
              ["**De escolha**", "Escolher entre várias respostas: o tempo de decisão cresce com o número de opções (lei de Hick, 1952)", "Uma tecla diferente para cada cor"],
              ["**Com interferência**", "Além disso, frear uma resposta automática errada", "[Teste de Stroop](/testes-cognitivos/teste-de-stroop)"],
            ],
          },
        ],
      },
      {
        id: "resultado-confiavel",
        h2: "Como obter um resultado confiável",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Prepare-se", text: "Deixe o dedo sobre o botão do mouse, o touchpad ou a barra de espaço." },
              { title: "Alivie o computador", text: "Feche as abas pesadas e desative a economia de energia do notebook." },
              { title: "Aqueça", text: "Faça uma série de teste e conte só as duas ou três seguintes." },
              { title: "Compare com justiça", text: "Só com os seus próprios resultados anteriores, no mesmo aparelho." },
            ],
          },
        ],
      },
      {
        id: "treinar",
        h2: "Dá para treinar o reflexo?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Quem treina o reflexo num jogo fica mais rápido em tudo.",
                fact: "Você fica mais rápido na tarefa que treina. Há bem menos provas de que esse ganho passe para habilidades do dia a dia muito diferentes.",
              },
            ],
          },
          {
            t: "p",
            text: "A base confiável de um reflexo rápido é dormir bem, mexer o corpo com regularidade e ter menos distrações. Se você gosta desse tipo de desafio, o Brainura tem um jogo de reflexo e outros 25 jogos curtos para memória, atenção, velocidade e lógica; a dificuldade se ajusta a você.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual é um bom tempo de reação?",
        a: "Num teste de navegador como este, uma média abaixo de 250 ms é considerada rápida, e muita gente fica entre 250 e 350 ms. O aparelho acrescenta seu próprio atraso, então o valor é mais útil para comparar seus próprios resultados na mesma tela e com o mesmo mouse.",
      },
      {
        q: "Qual é o tempo de reação médio de uma pessoa?",
        a: "Em estudos de laboratório com equipamentos especiais, a reação visual simples de adultos jovens fica em torno de 190–250 ms, e para o som costuma ser um pouco mais rápida que para a luz. Nos testes de navegador o valor é mais alto por causa do atraso da tela e da entrada.",
      },
      {
        q: "Por que o reflexo é mais lento no celular?",
        a: "A tela sensível ao toque do celular acrescenta um atraso entre a mudança de cor e o registro do seu toque. Os valores mais baixos aparecem num computador de mesa com mouse com fio e monitor de alta frequência de atualização.",
      },
      {
        q: "O reflexo fica mais lento com a idade?",
        a: "Em média, sim. Estudos grandes mostram que a reação simples vai ficando mais lenta ao longo da vida adulta, de forma mais clara na velhice, e que as diferenças entre as pessoas são grandes.",
      },
      {
        q: "Como posso melhorar meu tempo de reação?",
        a: "O resultado num teste específico costuma melhorar com prática, bom sono e um aquecimento curto. Que o treino de uma tarefa ajude em coisas muito diferentes do dia a dia é bem menos claro: encare isso como uma habilidade curiosa, não como solução para tudo.",
      },
      {
        q: "O que acontece se eu clicar cedo demais?",
        a: "A tentativa não conta e a rodada é repetida. A espera até o verde é aleatória (de 1,5 a 4,5 segundos), então tentar adivinhar não compensa.",
      },
      {
        q: "Por que no atletismo uma reação abaixo de 0,1 segundo é largada queimada?",
        a: "Pelas regras do atletismo, reagir ao tiro de largada em menos de 0,100 s é largada queimada: entende-se que uma resposta real ao som não pode ser tão rápida, então o atleta adivinhou o tiro.",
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
      title: "Treine seus reflexos todos os dias",
      body: "O Brainura tem um jogo de reflexo e outros 25 jogos curtos para memória, atenção e lógica. Cinco minutos por dia, sem anúncios.",
    },
    updated: U,
  },

  // ───────────────────────── Teste de Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "teste-de-stroop",
    name: "Teste de Stroop",
    blurb: "Diga a cor da tinta, não a palavra. Meça seu efeito Stroop.",
    title: "Teste de Stroop online: o teste das cores e palavras",
    description:
      "Faça o teste de Stroop online: escolha a cor da tinta, não a palavra. Seu efeito Stroop em milissegundos e por que a leitura atrapalha neste teste das cores.",
    h1: "Teste de Stroop online",
    lead:
      "Aparece o nome de uma cor escrito com tinta colorida. Escolha a **cor da tinta**, não o que você lê. Parece fácil, até a palavra e a cor se contradizerem.",
    sections: [
      {
        id: "como-funciona",
        h2: "Como funciona o teste de Stroop",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "palavras, uma após a outra" },
              { value: "4", label: "cores: vermelho, verde, azul e amarelo" },
              { value: "½", label: "das palavras combina com a cor da tinta" },
            ],
          },
          {
            t: "p",
            text: "Em metade das palavras, a palavra e a cor combinam (**congruentes**); na outra metade, não (**incongruentes**). Toque no botão da cor da tinta ou use as teclas 1, 2, 3 e 4 do teclado. Por isso ele também é conhecido como teste das cores e palavras.",
          },
          {
            t: "table",
            caption: "Seu resultado",
            head: ["Valor", "O que significa"],
            rows: [
              ["Iguais", "Tempo médio com as palavras congruentes"],
              ["Diferentes", "Tempo médio com as palavras incongruentes"],
              ["**Efeito Stroop**", "A diferença: o preço da interferência"],
              ["Precisão", "Porcentagem de respostas certas; no tempo só contam as certas"],
            ],
          },
        ],
      },
      {
        id: "exemplo",
        h2: "Como ler seu resultado: um exemplo",
        blocks: [
          {
            t: "table",
            caption: "Exemplo (números inventados)",
            head: ["Valor", "Número", "O que significa"],
            rows: [
              ["Iguais", "640 ms", "Rápido: a palavra e a cor dizem a mesma coisa"],
              ["Diferentes", "780 ms", "Mais lento: a palavra atrapalha"],
              ["**Efeito Stroop**", "140 ms", "780 − 640: o preço da interferência"],
              ["Precisão", "96%", "Quase sem erros: os tempos são comparáveis"],
            ],
            note: "Um exemplo inventado para explicar. Seus valores dependem do aparelho, da hora do dia e do cansaço: compare só as suas próprias partidas.",
          },
          {
            t: "callout",
            kind: "note",
            text: "O teste não mede inteligência nem serve para diagnosticar nada. Ele só mostra o quanto a leitura automática atrapalha você nesta tarefa específica.",
          },
        ],
      },
      {
        id: "por-que-e-dificil",
        h2: "Por que é tão difícil: o efeito Stroop",
        blocks: [
          {
            t: "p",
            text: "Quem lê com fluência lê de forma automática: não dá para olhar uma palavra conhecida sem lê-la. Já dizer o nome de uma cor é um passo consciente. Quando os dois caminhos levam a respostas diferentes, a palavra lida compete com a cor que você precisa dizer, e resolver esse conflito leva tempo.",
          },
          {
            t: "table",
            head: ["Explicação", "Ideia"],
            rows: [
              ["**Velocidade de processamento**", "As palavras são processadas mais rápido que as cores, então chegam antes"],
              ["**Automatização**", "Ler exige menos atenção que nomear uma cor e acontece sozinho"],
              ["**Modelos atuais**", "Combinam as duas ideias: o caminho mais forte e treinado atrapalha até a atenção freá-lo"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "O experimento original de 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "palavras por cartão no experimento de Stroop" },
              { value: "≈ 74%", label: "mais tempo para nomear a cor com conflito do que em manchas de cor" },
              { value: "≈ 400", label: "estudos sobre o efeito reunidos numa revisão de 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop comparou a rapidez com que seus participantes nomeavam a cor da tinta de palavras contraditórias e a de simples quadrados coloridos. Já ler as palavras em voz alta quase não dependia da cor da tinta. Essa **assimetria** é o centro do efeito: o processo automático atrapalha o controlado, e não o contrário.",
          },
        ],
      },
      {
        id: "para-que-serve",
        h2: "Para que ele é usado",
        blocks: [
          {
            t: "p",
            text: "O teste isola a capacidade de frear um hábito forte e por isso virou a medida padrão da **inibição**, uma das funções executivas centrais, ao lado da memória de trabalho e da flexibilidade mental. Suas variações são usadas em pesquisas sobre:",
          },
          { t: "ul", items: ["a atenção", "o envelhecimento", "a fadiga", "o bilinguismo"] },
          {
            t: "callout",
            kind: "warning",
            text: "Profissionais de saúde usam versões padronizadas do teste como parte de avaliações mais amplas. Um teste online não avalia nada, mas é um jeito claro de perceber como sua atenção trabalha.",
          },
        ],
      },
      {
        id: "variacoes",
        h2: "Variações da tarefa de Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variação", "Tarefa"],
            rows: [
              ["**Emocional**", "Dizer a cor da tinta de palavras com carga emocional; os atrasos mostram o que prende a atenção"],
              ["**Numérica**", "Escolher o maior de dois números quando o número maior está impresso menor"],
              ["**Espacial**", "Responder à direção de uma seta ou a uma palavra como “ESQUERDA” colocada do lado oposto"],
              ["**Inversa**", "Ler a palavra e ignorar a cor: muito mais fácil, com a mesma assimetria do original"],
            ],
          },
        ],
      },
      {
        id: "melhorar",
        h2: "Como melhorar seu resultado",
        blocks: [
          {
            t: "p",
            text: "Com a prática, a diferença entre palavras que combinam e que não combinam costuma diminuir. Dois truques ajudam muita gente:",
          },
          {
            t: "ul",
            items: [
              "**Desfocar um pouco a vista**, para ver a mancha de cor e não a palavra.",
              "**Dizer a cor mentalmente** antes de a palavra “chegar” à consciência.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Velocidade e precisão se compensam, então fique de olho nas duas: um efeito pequeno com muitos erros não é o melhor resultado.",
          },
          {
            t: "p",
            text: "Experimente também a [tabela de Schulte](/testes-cognitivos/tabela-de-schulte) para a busca visual ou o [teste de reflexo](/testes-cognitivos/teste-de-reflexo) para a velocidade pura. No app Brainura, o “Teste de Stroop” é um dos 26 jogos curtos, e os níveis se ajustam a você.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "O que é o efeito Stroop?",
        a: "O atraso que aparece quando o significado de uma palavra contradiz a cor em que ela está impressa. Dizer a cor da tinta da palavra “VERMELHO” escrita em azul leva mais tempo e causa mais erros do que com uma palavra que combina com a sua cor.",
      },
      {
        q: "O que o teste de Stroop avalia?",
        a: "Principalmente a capacidade de frear uma resposta automática (ler) em favor da que é pedida (nomear a cor). Os psicólogos chamam isso de inibição ou controle da interferência, uma das funções executivas.",
      },
      {
        q: "O que o teste das cores mostra e qual é um bom resultado?",
        a: "Quase todo mundo é mais lento com as palavras que não combinam, então uma diferença positiva é normal. Uma diferença menor com alta precisão indica que você lida bem com a interferência. Os resultados variam bastante de uma partida para outra: compare várias no mesmo aparelho.",
      },
      {
        q: "Quem descobriu o efeito Stroop?",
        a: "O psicólogo americano John Ridley Stroop publicou os experimentos clássicos em 1935, na sua tese de doutorado. Já se sabia antes que nomear cores é mais lento que ler palavras, mas Stroop mostrou o quanto as palavras contraditórias freiam o nome da cor.",
      },
      {
        q: "Posso fazer o teste se sou daltônico?",
        a: "Pode tentar, mas se for difícil distinguir alguma das quatro cores, o resultado vai medir sua visão de cores, e não o efeito Stroop. Para ajudar, os botões trazem o nome das cores.",
      },
      {
        q: "É um teste médico ou de diagnóstico?",
        a: "Não. Profissionais de saúde usam versões padronizadas da tarefa de Stroop como parte de avaliações mais amplas. Esta versão online é para curiosidade e prática, e o resultado não diz nada sobre sua saúde.",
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
      title: "Jogue o teste de Stroop todos os dias",
      body: "O jogo “Teste de Stroop” do Brainura fica mais difícil junto com você, e ainda há outros 25 jogos curtos para memória, atenção e lógica. Sem anúncios.",
    },
    updated: U,
  },

  // ───────────────────────── Teste de memória ─────────────────────────
  {
    key: "memory-test",
    slug: "teste-de-memoria",
    name: "Teste de memória",
    blurb: "Repita algarismos em ordem, ao contrário ou uma sequência na grade. Descubra sua amplitude de memória.",
    title: "Teste de memória online: curto prazo e memória de trabalho",
    description:
      "Teste de memória online e grátis: lembre algarismos em ordem, ao contrário ou quadrados numa grade e descubra sua amplitude de memória. Sem cadastro.",
    h1: "Teste de memória online",
    lead:
      "Quantos algarismos você consegue guardar? Veja a sequência e repita: a próxima será mais longa. Escolha números em ordem, números ao contrário (um teste de memória de trabalho) ou uma sequência de quadrados na grade.",
    sections: [
      {
        id: "o-que-mede",
        h2: "O que este teste de memória mede",
        blocks: [
          {
            t: "p",
            text: "O teste mede a **amplitude de memória**: a sequência mais longa que você repete certo logo depois de vê-la. As tarefas de amplitude estão entre as mais antigas da psicologia: repetir números faz parte de muitos testes cognitivos padronizados, e a versão da grade segue a ideia do teste de blocos de Corsi.",
          },
          {
            t: "table",
            head: ["Modo", "O que avalia", "Amplitude comum em adultos"],
            rows: [
              ["**Números**", "A memória de curto prazo: guardar e repetir algarismos", "cerca de 6–8 algarismos"],
              ["**Números ao contrário**", "A memória de trabalho: guardar e reordenar", "cerca de 4–6 algarismos"],
              ["**Ordem dos quadrados**", "A memória visual de lugares e da sua ordem", "cerca de 5–7 quadrados"],
            ],
          },
        ],
      },
      {
        id: "como-funciona",
        h2: "Como funciona",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Escolha o modo", text: "Números, números ao contrário ou grade; depois toque em “Começar”." },
              { title: "Observe", text: "Os algarismos aparecem um de cada vez; na grade, os quadrados acendem um após o outro." },
              { title: "Repita", text: "Digite os algarismos (no modo ao contrário, na ordem inversa) ou toque nos quadrados na mesma ordem." },
              { title: "Mais longa", text: "Cada resposta certa acrescenta um item. Errou? Você tem uma segunda tentativa com o mesmo tamanho." },
              { title: "Sua amplitude", text: "Dois erros seguidos encerram o teste. O resultado é a sequência mais longa que você repetiu certo." },
            ],
          },
        ],
      },
      {
        id: "resultado",
        h2: "O que seu resultado significa",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "a estimativa clássica de Miller para números em ordem" },
              { value: "3–5", label: "itens de cada vez, segundo estudos posteriores" },
              { value: "5–6", label: "blocos no teste de Corsi em adultos saudáveis" },
            ],
          },
          {
            t: "p",
            text: "Durante décadas, o “sete, mais ou menos dois” de George Miller foi a referência, e a maioria dos adultos de fato repete 6–8 algarismos em ordem. Estudos posteriores mostraram que o limite real fica mais perto de **3–5 itens**: chegamos a sete porque repetimos os algarismos mentalmente e os agrupamos, e 4-7-1-9 soa como “quarenta e sete, dezenove”.",
          },
          {
            t: "p",
            text: "A amplitude ao contrário costuma ser de um a três itens menor: reordenar consome capacidade. A amplitude visual na grade fica um pouco abaixo da de números.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online, os resultados variam mais que em laboratório: distrações, o tamanho da tela e a digitação influenciam. O mais útil são os seus próprios padrões, por exemplo se você vai melhor de manhã ou depois de dormir bem.",
          },
        ],
      },
      {
        id: "dicas",
        h2: "Como lembrar sequências longas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Agrupe", text: "Junte os algarismos em pares ou trios assim que aparecerem. Seis algarismos viram três números de dois dígitos." },
              { title: "Repita mentalmente", text: "Recitar a sequência com ritmo na cabeça a mantém fresca até a hora de responder." },
              { title: "Procure uma forma na grade", text: "Em vez de quadrados soltos, siga o caminho que eles desenham: uma linha, um zigue-zague, um canto." },
              { title: "Ao contrário, reordene na hora", text: "Coloque cada algarismo novo na frente dos que você já guardou: no fim, a ordem inversa estará pronta." },
            ],
          },
        ],
      },
      {
        id: "treinar",
        h2: "Dá para treinar a amplitude de memória?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "algarismos: a amplitude de um estudante após mais de 200 horas de prática" },
              { value: "≈ 6", label: "letras: a amplitude dele para letras não mudou" },
            ],
          },
          {
            t: "p",
            text: "Num estudo famoso, um estudante transformava grupos de algarismos em tempos de corrida que conhecia bem. A amplitude dele para números disparou, mas para letras continuou igual. A mesma imagem aparece várias vezes nos estudos sobre treino cerebral: os ganhos são reais, **mas valem sobretudo para o que foi treinado**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Existe um teste de memória fotográfica.",
                fact: "Quase não há dados convincentes de uma verdadeira memória fotográfica em adultos. Pessoas com memória extraordinária quase sempre usam técnicas treinadas.",
              },
            ],
          },
          {
            t: "p",
            text: "Para a atenção, experimente a [tabela de Schulte](/testes-cognitivos/tabela-de-schulte); o [teste de Stroop](/testes-cognitivos/teste-de-stroop) mostra como você resiste às distrações. O que realmente ajuda a memória está no artigo [como melhorar a memória](/artigos/como-melhorar-a-memoria).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual é um bom resultado?",
        a: "A maioria dos adultos repete 6–8 algarismos em ordem e 4–6 ao contrário. Na grade, costumam ser 5–7 quadrados. O resultado depende do sono, do estresse e da atenção: faça o teste várias vezes e observe seu nível habitual, não uma tentativa isolada.",
      },
      {
        q: "Qual é a diferença entre memória de curto prazo e memória de trabalho?",
        a: "A memória de curto prazo guarda uma informação por alguns segundos, como um número de telefone que você acabou de ouvir. A memória de trabalho, além disso, permite operar com ela: reordenar, relacionar, calcular. Repetir algarismos em ordem é memória de curto prazo; ao contrário, memória de trabalho.",
      },
      {
        q: "Existe um teste de memória fotográfica?",
        a: "No fundo, não: quase não há provas de uma verdadeira memória fotográfica em adultos. A lembrança viva, em imagens (memória eidética), foi descrita num pequeno número de crianças, mas em adultos praticamente não aparece. Pessoas com memória extraordinária se apoiam em técnicas treinadas, não numa “câmera na cabeça”.",
      },
      {
        q: "Dá para aumentar a amplitude de memória?",
        a: "Com prática e estratégia, sim, mas principalmente para o material treinado. Num estudo conhecido, um estudante passou, em mais de 200 horas, de uma amplitude de cerca de 7 algarismos para 80, agrupando-os em tempos de corrida conhecidos; a memória dele para letras ficou nas 6 de sempre.",
      },
      {
        q: "O teste pode mostrar problemas de memória?",
        a: "Não. É um exercício curto para curiosidade e prática, não um exame médico, e um resultado ruim num dia não significa quase nada. Se você está preocupado com mudanças na sua memória ou na de alguém da família, procure um médico: lá existem testes validados.",
      },
      {
        q: "Por que vou melhor com números do que com a grade?",
        a: "Os algarismos são fáceis de recitar e repetir mentalmente. Os lugares de uma grade são difíceis de pôr em palavras e dependem mais da memória visuoespacial. Muita gente vai bem melhor numa coisa do que na outra.",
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
      title: "Treine a memória alguns minutos por dia",
      body: "O Brainura tem jogos de memória, “Pares de cartas” e “Matriz mental”, que crescem com você, e outros 24 jogos curtos para atenção, velocidade e lógica. Sem anúncios.",
    },
    updated: U,
  },

  // ───────────────────────── Teste de velocidade de leitura ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "teste-de-velocidade-de-leitura",
    name: "Teste de velocidade de leitura",
    blurb: "Leia um texto curto, responda a três perguntas e descubra sua velocidade de leitura.",
    title: "Teste de velocidade de leitura: palavras por minuto online",
    description:
      "Teste de velocidade de leitura grátis: leia um texto curto, responda a três perguntas e descubra quantas palavras por minuto você lê e quanto compreende.",
    h1: "Teste de velocidade de leitura",
    lead:
      "Meça sua velocidade de leitura em uns dois minutos: escolha um texto, leia no seu ritmo de sempre e responda a três perguntas curtas. Você descobre quantas palavras por minuto lê e quanto entendeu.",
    sections: [
      {
        id: "como-funciona",
        h2: "Teste de velocidade de leitura: como funciona",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Escolha um texto", text: "Três textos curtos de divulgação, escritos em português." },
              { title: "Comece a ler", text: "O texto aparece e um cronômetro invisível começa a correr." },
              { title: "Leia como sempre", text: "No seu ritmo, como se depois fosse contar o conteúdo para alguém." },
              { title: "Termine", text: "O texto some e aparecem três perguntas." },
              { title: "Responda", text: "Sem voltar ao texto. Você recebe sua velocidade em palavras por minuto e uma avaliação da compreensão." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "As perguntas não têm pegadinha: elas conferem o essencial. Se você errar duas ou mais, ou ler a mais de 700 palavras por minuto, o resultado avisa e seu recorde não é atualizado.",
          },
        ],
      },
      {
        id: "comparacao",
        h2: "Velocidade de leitura em adultos: a comparação",
        blocks: [
          {
            t: "bars",
            title: "Leitura em voz alta, adultos de 18 a 35 anos (estudo IReST)",
            unit: "palavras/min",
            items: [
              { label: "Inglês", value: 228 },
              { label: "Espanhol", value: 218 },
              { label: "Francês", value: 195 },
              { label: "Português", value: 181, highlight: true },
              { label: "Alemão", value: 179 },
            ],
            note: "Fonte: Trauzettel-Klosinski e Dietz (2012), textos padronizados IReST, 25 falantes nativos por idioma.",
          },
          {
            t: "p",
            text: "Para o português existe uma norma própria e bem documentada: no estudo IReST, adultos de 18 a 35 anos leram textos em português em voz alta a uma média de **181 palavras por minuto**. Comparar idiomas por esse número engana: palavras mais longas e a forma de escrever pesam, e um valor menor não quer dizer que os falantes pensam mais devagar. Em silêncio, a maioria lê mais rápido.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Não confunda com as metas da escola",
            text: "As tabelas de fluência da escola (tantas palavras por minuto no 3º ou no 5º ano) se referem a crianças lendo em voz alta em sala. Este teste de leitura é para adultos.",
          },
        ],
      },
      {
        id: "compreensao",
        h2: "Velocidade e compreensão andam juntas",
        blocks: [
          {
            t: "p",
            text: "Ler é mais do que mover os olhos. Você reconhece cada palavra, encaixa na frase e relaciona com o que veio antes. Se passar do seu ritmo confortável, os olhos continuam avançando, mas a compreensão fica para trás. Uma grande revisão concluiu que existe aqui uma **troca**: ler muito mais rápido quase sempre significa entender menos.",
          },
          {
            t: "table",
            head: ["Resultado", "O que mostra"],
            rows: [
              ["200 palavras/min, 3 de 3", "Um ritmo bom e normal"],
              ["600 palavras/min, 1 de 3", "Leitura em diagonal, não leitura"],
              ["140 palavras/min, 3 de 3", "Leitura atenta: totalmente normal; a velocidade vem com a prática"],
            ],
          },
        ],
      },
      {
        id: "ler-mais-rapido",
        h2: "Ler mais rápido sem perder o conteúdo",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Leia mais", text: "A alavanca mais importante a longo prazo. Quem lê rápido reconhece na hora a maioria das palavras porque já as viu muitas vezes." },
              { title: "Amplie o que você sabe", text: "Quanto mais você sabe de um assunto, menos novidade há no texto e mais rápido você lê." },
              { title: "Escolha a velocidade pelo objetivo", text: "Leia em diagonal para achar um dado e vá mais devagar onde precisa entender. As duas coisas são normais." },
              { title: "Tire as distrações", text: "Reler uma linha depois de uma distração custa mais do que qualquer técnica de olhos economiza." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Se você desligar a voz interior, lê várias vezes mais rápido.",
                fact: "Os estudos sobre movimentos dos olhos quase não apoiam esse truque, e a voz interior parece ajudar a compreender.",
              },
            ],
          },
          {
            t: "p",
            text: "As técnicas, em detalhe, estão no artigo sobre [leitura dinâmica](/artigos/leitura-dinamica), e as normas, no artigo sobre a [velocidade média de leitura](/artigos/velocidade-media-de-leitura). Se quiser um desafio, experimente a [leitura espelhada](/jogos-de-raciocinio/leitura-espelhada): texto invertido com perguntas de compreensão.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qual é uma velocidade de leitura normal?",
        a: "Segundo o estudo IReST, adultos de 18 a 35 anos leem textos em português em voz alta a uma média de 181 palavras por minuto; em silêncio, normalmente mais rápido. Uma boa velocidade de leitura é aquela em que você continua entendendo e lembrando o que leu.",
      },
      {
        q: "Como se calculam as palavras por minuto?",
        a: "Divide-se o número de palavras do texto pelo tempo de leitura em minutos. Um texto de 150 palavras lido em 45 segundos: 150 ÷ 0,75 = 200 palavras por minuto.",
      },
      {
        q: "Para que servem as perguntas do teste de leitura?",
        a: "A velocidade pura é fácil de “inflar” lendo em diagonal. As três perguntas conferem se você realmente leu o texto. O recorde só é salvo se você acertar pelo menos duas e ler num ritmo realista.",
      },
      {
        q: "Dá para ler 1000 palavras por minuto?",
        a: "Não com compreensão plena de um texto comum. Os estudos mostram que, a partir de certa velocidade, a compreensão cai, e a “leitura” muito rápida é, na verdade, leitura em diagonal. Ler em diagonal é útil, mas é outra habilidade.",
      },
      {
        q: "Lemos mais devagar na tela do que no papel?",
        a: "Em velocidade, a diferença costuma ser pequena. O que aparece com mais frequência é uma leve vantagem do papel na compreensão, principalmente com textos informativos longos e com pressa.",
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
      title: "Jogos de leitura para manter a forma",
      body: "O Brainura tem quatro jogos de leitura, de “Texto mascarado” a “Leitura espelhada”, com perguntas de compreensão, e outros 22 jogos curtos para memória, atenção e lógica. Sem anúncios.",
    },
    updated: U,
  },
];
