// Artigos em português (30.11.2026): «Leitura dinâmica», «Como melhorar a memória», «Velocidade média de leitura».
// Núcleos — docs/growth/seo/pages/learn/<key>.pt.md. Princípio: a resposta nas duas primeiras frases do lead e no
// bloco «O essencial»; depois, degraus de profundidade. Fatos e fontes como EN/DE/ES.
// 🔒 Norma de leitura: o português tem norma própria no IReST — 181 palavras/min em voz alta, 18–35 anos.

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

export const PT_ARTICLES: Article[] = [
  // ───────────────────────────── Leitura dinâmica ─────────────────────────────
  {
    key: "speed-reading",
    slug: "leitura-dinamica",
    name: "Leitura dinâmica",
    blurb: "A leitura dinâmica funciona? O que diz a pesquisa e como ler mais rápido de verdade.",
    title: "Leitura dinâmica: funciona? O que diz a ciência",
    description:
      "Leitura dinâmica: o que a pesquisa diz sobre suas técnicas e como ler mais rápido sem entender menos. Com uma tabela das técnicas e os mitos mais comuns.",
    h1: "Leitura dinâmica: o que realmente funciona",
    cluster: "leitura dinâmica · como ler mais rápido · técnicas de leitura dinâmica · leitura rápida",
    lead:
      "A leitura dinâmica funciona só até certo ponto: com prática você lê um pouco mais rápido, mas ler várias vezes mais rápido só se consegue à custa da compreensão. Aqui está, em resumo, por que isso acontece, quais técnicas de leitura dinâmica os pesquisadores puseram à prova e o que realmente ajuda a ler mais rápido.",
    takeaways: [
      "Os olhos não deslizam pela linha: **saltam e param**; lemos durante as pausas, que duram cerca de um quarto de segundo cada.",
      "Só vemos com nitidez uma janela pequena, umas **14–15 letras** à direita do ponto de fixação. Nenhum exercício a amplia de forma perceptível.",
      "Numa velocidade muito acima da normal, **a compreensão cai**: é a conclusão principal de uma grande revisão de 2016.",
      "O que ajuda de verdade é pouco espetacular: ler mais, ampliar o vocabulário e o conhecimento, ler em diagonal de propósito e tirar as distrações.",
    ],
    sections: [
      {
        id: "como-lemos",
        h2: "Como lemos de verdade",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "dura uma pausa normal do olhar: é aí que você lê" },
              { value: "7–9", label: "letras mede um salto típico dos olhos em inglês" },
              { value: "14–15", label: "letras à direita o olho distingue com nitidez" },
            ],
          },
          {
            t: "p",
            text: "Os olhos avançam pela linha em saltos rápidos, as **sacadas**, e param em **fixações**. Durante um salto quase não percebemos nada; lemos nas pausas. Um leitor experiente faz várias fixações por segundo.",
          },
          {
            t: "figure",
            id: "sacadas-e-fixacoes",
            alt: "Esquema dos movimentos dos olhos ao longo de uma linha: fixações como pontos, sacadas como setas e uma regressão para trás",
            caption: "Fixações (pontos) e sacadas (setas) numa linha de texto. De vez em quando o olhar volta: é uma regressão.",
            brief: "Схема 16:9: строка португальского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-португальски: fixação, sacada, regressão.",
          },
          {
            t: "p",
            text: "Em cada fixação, só uma área pequena fica nítida: cerca de 14–15 letras à direita do ponto de fixação e algumas à esquerda. Além disso, as palavras ficam borradas demais para serem reconhecidas. Esse limite do olho é a principal razão pela qual as grandes promessas da leitura dinâmica batem num muro.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Cerca de 10–15% dos movimentos dos olhos na leitura vão **para trás**. Essas regressões costumam aparecer quando algo não foi entendido. Fazem parte do trabalho de compreender e não são um mau hábito a eliminar.",
          },
        ],
      },
      {
        id: "tecnicas",
        h2: "Técnicas de leitura dinâmica e o que diz a pesquisa",
        blocks: [
          {
            t: "p",
            text: "Em 2016, um grupo de pesquisadores de ponta da leitura revisou a fundo as promessas da leitura dinâmica, também chamada de leitura rápida, e dos cursos que a ensinam. Veja como as técnicas mais populares se saíram.",
          },
          {
            t: "table",
            head: ["Técnica", "O que promete", "O que a pesquisa mostra"],
            rows: [
              ["**Ler com o dedo ou um ponteiro**", "Os olhos avançam sem travar", "Ajuda a manter o ritmo e a atenção. Não há provas de que assim se leia várias vezes mais rápido com compreensão plena."],
              ["**Ler a linha inteira de uma vez**", "Aproveitar a visão periférica e abranger mais", "A janela nítida cobre cerca de 15 letras. As palavras de fora não podem ser reconhecidas: “vê-las” não é lê-las."],
              ["**Desligar a voz interior**", "A subvocalização atrasa", "A fala interior parece ajudar a compreender, sobretudo em textos difíceis."],
              ["**Apps de “palavra por palavra”** (RSVP)", "Sem movimentos de olhos desnecessários", "Tiram a possibilidade de voltar, e a compreensão de textos difíceis cai."],
              ["**Ler em diagonal**", "Ler só o importante", "Uma estratégia legítima, desde que você tenha claro que troca detalhes por velocidade."],
            ],
          },
          {
            t: "compare",
            good: { title: "Passa no teste", items: ["Ler em diagonal quando você só precisa da ideia", "Um ponteiro para manter a atenção na página", "Passar os olhos pelos títulos antes"] },
            bad: { title: "Não passa", items: ["Três vezes mais rápido com a mesma compreensão", "Treinar para “ver” a página inteira de uma vez", "Desligar a voz interior"] },
          },
        ],
      },
      {
        id: "o-que-ajuda",
        h2: "Como ler mais rápido: o que realmente ajuda",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Leia mais e coisas variadas", text: "Bons leitores são rápidos principalmente porque reconhecem as palavras na hora. Isso vem de já tê-las visto muitas vezes." },
              { title: "Amplie o vocabulário", text: "Cada palavra desconhecida é uma pequena parada. Menos paradas, leitura mais rápida." },
              { title: "Conheça o assunto", text: "Temas conhecidos se leem mais rápido e se entendem melhor: há menos novidade para processar." },
              { title: "Dê uma olhada antes de ler", text: "Veja os títulos, o primeiro parágrafo e a conclusão. Quem sabe para onde o texto vai lê com mais facilidade." },
              { title: "Leia em diagonal de propósito", text: "Para muitos textos do dia a dia, ler em diagonal é exatamente o certo. O importante é saber com honestidade que você está fazendo isso." },
              { title: "Tire as distrações", text: "Reler porque a atenção fugiu custa mais do que qualquer técnica de olhos economiza." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Compare o “antes” e o “depois” por velocidade **e** compreensão ao mesmo tempo: pegue um texto de dificuldade parecida, cronometre, calcule as palavras por minuto e resuma o que leu. Repita depois de um mês de leitura regular.",
          },
        ],
      },
      {
        id: "tabelas-de-schulte",
        h2: "As tabelas de Schulte e outros exercícios",
        blocks: [
          {
            t: "p",
            text: "As tabelas de Schulte e outros exercícios online parecidos fazem parte de muitos cursos de leitura dinâmica. São um aquecimento agradável e mensurável para a atenção, e na tabela você de fato fica mais rápido. Mas os dados não mostram que isso deixe a leitura mais rápida com compreensão plena. Então pratique pelo prazer de praticar.",
          },
          {
            t: "cta",
            href: "/testes-cognitivos/tabela-de-schulte",
            title: "Tabela de Schulte online",
            text: "Encontre os números de 1 a 25 em ordem o mais rápido que puder. Tabelas de 3×3 a 7×7.",
            button: "Jogar",
          },
        ],
      },
      {
        id: "mitos",
        h2: "Mito ou verdade",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Com leitura dinâmica se leem 1000 palavras por minuto entendendo o mesmo.", fact: "A compreensão cai quando a velocidade fica muito acima da normal. Em velocidades muito altas, é leitura em diagonal." },
              { myth: "Voltar a uma linha anterior é um mau hábito.", fact: "As regressões são uma parte normal da leitura: ajudam a corrigir mal-entendidos." },
              { myth: "Apps que mostram as palavras uma a uma são o caminho mais rápido para ler melhor.", fact: "Elas tiram a possibilidade de voltar, e os textos difíceis ficam menos compreendidos." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "O que é leitura dinâmica?", a: "Um conjunto de técnicas que prometem aumentar muito a velocidade de leitura: ponteiro, abranger linhas inteiras, abrir mão da voz interior e mostrar as palavras uma a uma. Os cursos prometem multiplicar a velocidade." },
      { q: "A leitura dinâmica funciona?", a: "Ler um pouco mais rápido com prática é possível. Mas multiplicar a velocidade normal mantendo a compreensão não é: os estudos mostram que, em velocidades muito altas, as pessoas só leem em diagonal." },
      { q: "Leitura dinâmica e leitura rápida são a mesma coisa?", a: "Sim, são dois nomes para a mesma coisa. Também se fala em “fotoleitura”, um método que promete ainda mais e que os estudos não confirmam." },
      { q: "Quais são as técnicas de leitura dinâmica?", a: "Ponteiro, leitura em diagonal e abranger linhas inteiras, suprimir a voz interior, mostrar palavra por palavra (RSVP) e dar uma olhada prévia. De todas, só dirigir a atenção de propósito e ler em diagonal quando basta a ideia se sustentam de verdade." },
      { q: "Devo parar de ler com a voz interior?", a: "Os estudos mostram que a voz interior ajuda a compreender, sobretudo em textos difíceis. Quem a suprime costuma pagar com compreensão." },
      { q: "Qual resultado é realista?", a: "Ler com conforto na parte alta da faixa normal e com compreensão plena. A leitura regular e um vocabulário amplo levam a maioria das pessoas até lá com o tempo." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/testes-cognitivos/tabela-de-schulte", title: "Tabela de Schulte online", body: "O exercício de atenção favorito dos cursos de leitura dinâmica." },
      { href: "/testes-cognitivos/teste-de-velocidade-de-leitura", title: "Teste de velocidade de leitura", body: "Quantas palavras por minuto você lê, com checagem da compreensão." },
      { href: "/artigos/como-melhorar-a-memoria", title: "Como melhorar a memória", body: "O que funciona e o que não funciona, segundo a pesquisa." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Como melhorar a memória ─────────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "como-melhorar-a-memoria",
    name: "Como melhorar a memória",
    blurb: "O que a pesquisa confirma, se os jogos para o cérebro ajudam e quais hábitos funcionam melhor.",
    title: "Como melhorar a memória: o que funciona e o que não",
    description:
      "Como melhorar a memória: o que a pesquisa confirma (sono, autoteste, revisão espaçada, exercício) e se os jogos e exercícios para a memória ajudam de verdade.",
    h1: "Como melhorar a memória: o que funciona e o que não funciona",
    cluster: "como melhorar a memória · exercícios para memória · treinar a memória",
    lead:
      "Para melhorar a memória, o que mais funciona é dormir bem, testar a si mesmo em vez de reler, revisar de forma espaçada e se mexer com regularidade. Os jogos para o cérebro deixam você melhor no próprio jogo, mas o efeito deles na memória do dia a dia é fraco.",
    takeaways: [
      "O **sono** consolida as lembranças; dormir pouco piora de forma confiável a atenção e o aprendizado.",
      "O **autoteste** (lembrar em vez de reler) faz mais pela memória do que ler de novo.",
      "A **revisão espaçada** ao longo de vários dias ganha de estudar tudo de uma vez.",
      "O **exercício aeróbico** está associado a uma memória melhor em pessoas mais velhas.",
      "Os **jogos para o cérebro** melhoram de forma confiável o resultado no jogo, mas quase não influenciam a memória do dia a dia: três grandes fontes concordam.",
    ],
    sections: [
      {
        id: "o-que-funciona",
        h2: "Como melhorar a memória: o que está comprovado",
        blocks: [
          {
            t: "table",
            head: ["Hábito", "Por que ajuda", "Como começar"],
            rows: [
              ["**Sono**", "Boa parte da consolidação das lembranças acontece enquanto dormimos; dormir pouco piora a atenção e o aprendizado", "Deitar no mesmo horário, sobretudo antes dos dias em que você precisa estudar"],
              ["**Autoteste**", "Recuperar a informação faz mais pela memória do que relê-la", "Depois de ler, feche o livro e escreva o que lembra"],
              ["**Revisão espaçada**", "Revisar ao longo de vários dias funciona melhor do que estudar tudo numa sessão", "Revise o material no dia seguinte, alguns dias depois e após uma semana"],
              ["**Exercício**", "O exercício aeróbico está associado, em pessoas mais velhas, a uma memória melhor e a um hipocampo maior", "Caminhar em ritmo firme na maioria dos dias da semana"],
            ],
          },
          {
            t: "p",
            text: "O contato social e aprender habilidades realmente novas, como um idioma ou um instrumento, também estão associados, ao longo dos anos, a uma saúde cognitiva melhor.",
          },
        ],
      },
      {
        id: "jogos",
        h2: "Jogos para a memória: eles ajudam?",
        blocks: [
          { t: "p", text: "Os pesquisadores distinguem dois tipos de melhora. A diferença entre eles é toda a história do treino cerebral." },
          {
            t: "compare",
            good: { title: "Transferência próxima: confiável", items: ["Uma pontuação maior no jogo treinado", "Resultados melhores em tarefas muito parecidas", "Visível em dias ou semanas"] },
            bad: { title: "Transferência distante: poucos dados", items: ["Lembrar nomes e compromissos", "Acompanhar uma conversa longa", "A inteligência e o dia a dia em geral"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "adultos treinaram 6 semanas online (2010)" },
              { value: "2.832", label: "pessoas mais velhas acompanhadas por 10 anos (ACTIVE)" },
              { value: "2016", label: "grande revisão dos dados sobre treino cerebral" },
            ],
          },
          {
            t: "table",
            head: ["Estudo", "O que foi feito", "O que se viu"],
            rows: [
              ["**Owen e colegas, 2010** (Nature)", "11.430 adultos treinaram online, por seis semanas, memória, raciocínio e atenção", "Progresso nas tarefas treinadas; nos testes não treinados, quase nenhuma melhora, nem mesmo nos parecidos"],
              ["**ACTIVE**, 10 anos de acompanhamento (2014)", "2.832 pessoas com mais de 65 anos receberam treino de memória, raciocínio ou velocidade de processamento", "O ganho em raciocínio e velocidade se manteve; no grupo de memória, desapareceu. Todos os grupos relataram menos dificuldades no dia a dia (autorrelato)"],
              ["**Simons e colegas, 2016** (revisão)", "Psicólogos revisaram os estudos em que as empresas de treino cerebral se apoiam", "Muitos dados de progresso nas tarefas treinadas, menos nas parecidas e quase nenhum nas habilidades do dia a dia"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Em 2016, a Comissão Federal de Comércio dos EUA (FTC) também fez um acordo com uma empresa de treino cerebral por promessas publicitárias que considerou sem fundamento. Grandes promessas sobre memória, notas na escola ou frear o envelhecimento são motivo de ceticismo.",
          },
        ],
      },
      {
        id: "exercicios",
        h2: "Exercícios para memória em cinco minutos por dia",
        blocks: [
          { t: "p", text: "Treinar a memória em cinco minutos por dia: combine os jogos para o cérebro com o que os dados apoiam. Um plano diário simples." },
          {
            t: "steps",
            items: [
              { title: "Aqueça com um jogo (2 min)", text: "Escolha o que for divertido: um quebra-cabeça, o jogo da memória ou a tabela de Schulte." },
              { title: "Lembre algo real (2 min)", text: "Escreva sem olhar as anotações três coisas que você aprendeu ontem. Isso é o autoteste." },
              { title: "Planeje a revisão (1 min)", text: "Anote o que vai revisar daqui a alguns dias: é assim que os intervalos funcionam." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Se a sua memória preocupa você",
            text: "Os jogos não substituem uma consulta médica. Se você está preocupado com mudanças na sua memória ou na de alguém próximo, procure um médico: lá existem testes validados.",
          },
        ],
      },
      {
        id: "para-que-jogar",
        h2: "Então, para que jogar?",
        blocks: [
          { t: "p", text: "Um jogo curto por dia pode ser um bom hábito por si só. Só escolha pelos motivos certos." },
          {
            t: "ul",
            items: [
              "**Cinco minutos de atenção de verdade.** Sem notificações, uma tarefa só.",
              "**Progresso visível.** Melhorar no que você pratica é gostoso, e é um progresso real nessa habilidade.",
              "**Um termômetro diário.** Os resultados variam com a falta de sono, o estresse e a hora do dia, e isso diz algo sobre você.",
              "**Diversão.** Um quebra-cabeça de que você gosta é melhor do que rolar a tela sem fim.",
            ],
          },
          {
            t: "p",
            text: "O Brainura é um app de treino e entretenimento: dizemos que os jogos treinam as tarefas em que se baseiam e não prometemos detectar, tratar ou prevenir nada.",
          },
        ],
      },
    ],
    faq: [
      { q: "Jogos para o cérebro ajudam a melhorar a memória?", a: "Melhoram de forma confiável seu resultado nos próprios jogos e em tarefas muito parecidas. Quase não há dados de que melhorem a memória no dia a dia." },
      { q: "O que ajuda a melhorar a memória?", a: "Dormir bem, testar a si mesmo em vez de reler, a revisão espaçada e a atividade física e social têm mais apoio dos dados do que os jogos sozinhos." },
      { q: "Como posso treinar a memória?", a: "Combine vários hábitos: sono regular, lembrar todo dia sem ajuda o que aprendeu, revisar alguns dias depois e caminhar ou fazer outro exercício aeróbico. O efeito se acumula ao longo das semanas." },
      { q: "Quais exercícios para memória visual funcionam?", a: "Treinar uma tarefa específica, como o jogo da memória ou lembrar onde estão os objetos, melhora justamente essa tarefa. Para o dia a dia sentir a diferença, some técnicas conscientes: pôr em palavras o que você vê e imaginar uma cena." },
      { q: "Quanto tempo por dia dedicar aos jogos para o cérebro?", a: "Alguns minutos bastam. Sessões curtas e regulares são mais fáceis de manter; as longas trazem mais cansaço do que benefício." },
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
      { href: "/testes-cognitivos/teste-de-memoria", title: "Teste de memória online", body: "A amplitude da sua memória de curto prazo e de trabalho em dois minutos." },
      { href: "/artigos/leitura-dinamica", title: "Leitura dinâmica", body: "O que a leitura dinâmica realmente traz." },
      { href: "/jogos-de-raciocinio/jogo-2048", title: "Jogo 2048", body: "Um quebra-cabeça tranquilo e sem cronômetro." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Velocidade média de leitura ─────────────────────────────
  {
    key: "average-reading-speed",
    slug: "velocidade-media-de-leitura",
    name: "Velocidade média de leitura",
    blurb: "Quantas palavras por minuto um adulto lê e do que isso depende.",
    title: "Velocidade média de leitura: quantas palavras por minuto",
    description:
      "Velocidade média de leitura de um adulto em português: o que dizem os estudos, quantas páginas por hora e o que pensar das “1000 palavras por minuto”.",
    h1: "Velocidade média de leitura: quantas palavras por minuto um adulto lê",
    cluster: "velocidade média de leitura · palavras por minuto · velocidade de leitura de um adulto",
    lead:
      "A velocidade média de leitura de um adulto que lê em voz alta em português é de **181 palavras por minuto**: foi o que leram pessoas de 18 a 35 anos no estudo internacional IReST. Em silêncio, a maioria lê mais rápido. Aqui você vê de onde vêm os números, quanto tempo levam os textos do dia a dia e o que pensar das “1000 palavras por minuto”.",
    takeaways: [
      "O português tem uma norma própria, medida com rigor: **181 palavras por minuto** em voz alta, adultos de 18 a 35 anos (IReST, 2012).",
      "Em inglês são 228 e em espanhol 218 em voz alta. A diferença tem mais a ver com a língua e o texto (o comprimento das palavras, a escrita) do que com a rapidez de quem lê.",
      "Em silêncio se lê mais rápido. Para o inglês há uma grande revisão: **238** palavras por minuto em silêncio. Os números não passam tal e qual de um idioma para outro.",
      "Ler muito mais rápido que a norma é ler em diagonal: a velocidade se paga com compreensão.",
      "O seu próprio número você descobre no [teste de velocidade de leitura](/testes-cognitivos/teste-de-velocidade-de-leitura), em uns dois minutos.",
    ],
    sections: [
      {
        id: "numeros",
        h2: "A velocidade média de leitura em números",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "181", label: "palavras por minuto: português, em voz alta" },
              { value: "228", label: "palavras por minuto: inglês, em voz alta" },
              { value: "17", label: "idiomas medidos do mesmo jeito (IReST)" },
              { value: "238", label: "palavras por minuto: inglês, em silêncio (revisão de 2019)" },
            ],
          },
          {
            t: "p",
            text: "Os números vêm do **estudo IReST** (Trauzettel-Klosinski e Dietz, 2012): falantes nativos de 17 idiomas leram em voz alta textos de divulgação da mesma dificuldade, cada um na sua língua. É a comparação mais limpa de normas de leitura entre idiomas, e o português aparece nela com seu próprio texto e seus próprios leitores.",
          },
          {
            t: "bars",
            title: "Leitura em voz alta, adultos de 18 a 35 anos",
            unit: "palavras/min",
            items: [
              { label: "Inglês", value: 228 },
              { label: "Espanhol", value: 218 },
              { label: "Francês", value: 195 },
              { label: "Italiano", value: 188 },
              { label: "Português", value: 181, highlight: true },
              { label: "Alemão", value: 179 },
            ],
            note: "Fonte: IReST (2012), tabela 2. As diferenças entre idiomas vêm em grande parte da própria língua, como o comprimento das palavras, e não da “velocidade” dos leitores.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Por que “em voz alta”?",
            text: "A leitura em voz alta é medida de forma mais simples e honesta: dá para ouvir que cada palavra foi realmente lida. Em silêncio se lê mais rápido. Para o inglês existe uma norma de **238 palavras por minuto** em silêncio (revisão de Brysbaert, 2019, 190 estudos); para o português não há uma revisão tão grande.",
          },
        ],
      },
      {
        id: "paginas-por-hora",
        h2: "Quantas páginas por hora isso dá",
        blocks: [
          {
            t: "p",
            text: "Palavras por minuto são abstratas. Veja o que significam para textos do dia a dia. Uma página de um livro comum tem cerca de 250–300 palavras, mas a densidade depende muito da edição.",
          },
          {
            t: "table",
            caption: "Tempo de leitura em duas velocidades",
            head: ["Texto", "Palavras", "180 palavras/min", "230 palavras/min"],
            rows: [
              ["Página de um livro", "≈ 250", "≈ 1 min 25 s", "≈ 1 min 5 s"],
              ["Notícia", "≈ 700", "≈ 4 min", "≈ 3 min"],
              ["Reportagem longa de revista", "≈ 4.500", "≈ 25 min", "≈ 20 min"],
              ["Romance curto", "≈ 50.000", "≈ 4 h 40 min", "≈ 3 h 40 min"],
              ["Romance grosso", "≈ 120.000", "≈ 11 h", "≈ 8 h 40 min"],
            ],
            note: "Conta simples: palavras ÷ palavras por minuto. Na vida real há pausas, releituras e trechos difíceis.",
          },
          {
            t: "p",
            text: "Num ritmo médio, dá algo como **40–55 páginas por hora** de um livro comum. Um livro técnico difícil corta esse número fácil pela metade, e isso é normal: não é sinal de leitura lenta.",
          },
        ],
      },
      {
        id: "objetivo",
        h2: "A velocidade de leitura depende de para que você lê",
        blocks: [
          { t: "p", text: "Não existe uma única velocidade de leitura. A mesma pessoa lê de formas bem diferentes conforme a tarefa. Nenhum modo está errado: são ferramentas diferentes." },
          {
            t: "table",
            head: ["Tipo de leitura", "Velocidade", "O que traz"],
            rows: [
              ["**Estudar**: ler para lembrar", "Mais lenta que o normal", "Detalhes, relações, lembrança duradoura"],
              ["**Leitura normal** com compreensão", "Seu ritmo de sempre", "Compreensão completa do texto"],
              ["**Ler em diagonal**: títulos, primeiras frases, palavras-chave", "Muito mais rápida", "A ideia principal; detalhes se perdem"],
              ["**Procurar** um dado ou um nome", "A mais rápida", "Uma resposta e pouco mais"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Decida antes: vou estudar, ler ou ler em diagonal? Escolher de propósito é o jeito mais simples de gastar menos tempo sem perder o importante.",
          },
        ],
      },
      {
        id: "fatores",
        h2: "O que acelera e o que freia a leitura",
        blocks: [
          {
            t: "ul",
            items: [
              "**O texto.** Um tema conhecido, palavras frequentes e frases curtas se leem rápido; textos técnicos, frases longas e palavras novas freiam qualquer um.",
              "**Vocabulário e prática.** Quem lê muito reconhece mais palavras na hora, e a leitura fluente se apoia justamente nesse reconhecimento imediato.",
              "**Conhecimento do assunto.** Quanto mais você sabe, menos novidade há no texto e mais rápido você avança.",
              "**Atenção.** Boa parte da “leitura lenta” é reler depois que a mente foi para outro lugar.",
              "**A língua.** Cada idioma tem palavras de tamanhos diferentes e uma escrita própria. Por isso o mesmo leitor habilidoso dá números diferentes de “palavras por minuto” em línguas diferentes, e comparar idiomas por esse número engana.",
              "**Tela ou papel.** Na velocidade a diferença costuma ser pequena, mas a compreensão de textos informativos longos tende a ser um pouco melhor no papel, sobretudo com pressa.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Ilustração dos fatores que mudam a velocidade de leitura: dificuldade do texto, vocabulário e atenção",
            caption: "A velocidade de leitura muda sobretudo com o texto e com o quanto ele é familiar para você, não com os olhos.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-португальски.",
          },
        ],
      },
      {
        id: "mitos",
        h2: "Mitos sobre a velocidade de leitura",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Um adulto comum lê 300 palavras por minuto ou mais.", fact: "Mesmo para o inglês, a melhor estimativa de leitura em silêncio fica em torno de 238 palavras por minuto. Em voz alta, em português, são 181." },
              { myth: "Com treino, qualquer um consegue ler 1000 palavras por minuto com compreensão plena.", fact: "A pesquisa sobre leitura encontra uma troca: muito acima do ritmo normal, a compreensão cai. Velocidades muito altas são leitura em diagonal." },
              { myth: "Pronunciar as palavras mentalmente é um mau hábito.", fact: "A fala interior parece ajudar a compreender, sobretudo em textos difíceis. Quem a suprime costuma pagar com compreensão." },
            ],
          },
          { t: "p", text: "As técnicas de leitura dinâmica, uma a uma, estão analisadas no artigo sobre [leitura dinâmica](/artigos/leitura-dinamica)." },
        ],
      },
      {
        id: "medir",
        h2: "Como medir sua velocidade de leitura",
        blocks: [
          {
            t: "cta",
            href: "/testes-cognitivos/teste-de-velocidade-de-leitura",
            title: "O jeito rápido: nosso teste de leitura",
            text: "Um texto curto em português, um cronômetro invisível e três perguntas: a velocidade só conta junto com a compreensão.",
            button: "Fazer o teste",
          },
          { t: "h3", text: "Ou à mão, com qualquer livro" },
          {
            t: "steps",
            items: [
              { title: "Pegue uma prosa comum", text: "Uma página de um romance ou de um livro de não ficção que você não conheça. Nada de livro didático nem de poesia." },
              { title: "Conte as palavras", text: "Conte as palavras de três linhas completas, tire a média e multiplique pelo número de linhas da página." },
              { title: "Leia um minuto", text: "Ponha um timer e leia no seu ritmo de sempre, como se quisesse lembrar do conteúdo." },
              { title: "Calcule", text: "Palavras lidas ÷ minutos = suas palavras por minuto." },
              { title: "Confira", text: "Resuma o que leu em duas frases. Velocidade sem compreensão não é velocidade de leitura." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Quantas palavras por minuto um adulto deve ler?", a: "“Deve” não é a palavra certa: as normas para adultos descrevem uma média, não uma obrigação. Em voz alta, adultos de 18 a 35 anos leem textos em português a uma média de 181 palavras por minuto; em silêncio, mais rápido. Uma boa velocidade é aquela em que você entende e lembra o que lê." },
      { q: "Quantas páginas se leem em uma hora?", a: "Num ritmo médio, umas 40–55 páginas de um livro comum, dependendo da densidade da página e da dificuldade do texto." },
      { q: "E nas crianças, o que muda?", a: "As tabelas de fluência de leitura da escola se referem a crianças, leitura em voz alta e avaliação em sala. Elas sobem de ano para ano e não têm nada a ver com as normas dos adultos." },
      { q: "Como calcular a velocidade de leitura?", a: "Divida o número de palavras lidas pelo tempo em minutos. Quem lê 450 palavras em 2,5 minutos lê 180 palavras por minuto. Confira também a compreensão: velocidade sem entender não conta." },
      { q: "Dá para aumentar a velocidade de leitura?", a: "Ler mais, ampliar o vocabulário e ler sobre temas conhecidos deixam a leitura mais rápida e mais fácil. As técnicas que prometem triplicá-la costumam transformar a leitura em leitura em diagonal." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/testes-cognitivos/teste-de-velocidade-de-leitura", title: "Teste de velocidade de leitura", body: "Suas palavras por minuto, com checagem da compreensão." },
      { href: "/artigos/leitura-dinamica", title: "Leitura dinâmica", body: "O que os movimentos dos olhos revelam sobre ler rápido." },
      { href: "/jogos-de-raciocinio/leitura-espelhada", title: "Leitura espelhada", body: "Leia um texto refletido e responda a uma pergunta sobre ele." },
    ],
    published: "2026-11-30",
  },
];
