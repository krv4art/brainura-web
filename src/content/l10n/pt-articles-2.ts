// Artigos do portal em português, pacote 1 (PORTAL_PLAN §11, 30.11.2026): memória de trabalho, efeito
// Dunning-Kruger, técnica Pomodoro. Núcleos — docs/growth/seo/pages/learn/<key>.pt.md. Fatos e fontes como EN/DE/ES.
// Texto escrito em português a partir do conteúdo, não traduzido.
// 🔒 Limite temático (§9.2): transtornos de memória e TDAH, só uma frase de “procure um profissional”.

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

export const PT_ARTICLES_2: Article[] = [
  // ───────────────────────────── Memória de trabalho ─────────────────────────────
  {
    key: "working-memory",
    slug: "memoria-de-trabalho",
    name: "Memória de trabalho",
    blurb: "O que é a memória de trabalho, como o modelo de Baddeley a explica e quanto cabe nela.",
    title: "Memória de trabalho: o que é, Baddeley e capacidade",
    description:
      "A memória de trabalho (memória operacional) é o bloco de notas do pensamento: guarda poucas coisas por segundos enquanto você as usa. Modelo de Baddeley.",
    h1: "Memória de trabalho: o que é e como funciona",
    cluster: "memória de trabalho · o que é memória de trabalho · memória operacional · tipos de memória · capacidade da memória de trabalho",
    lead:
      "A memória de trabalho é uma pequena mesa mental onde você guarda informações por alguns segundos enquanto faz algo com elas: uma conta de cabeça, seguir as instruções do GPS, não perder o fio de uma conversa. Cabem pouquíssimas coisas nela, e mesmo assim quase tudo o que você pensa passa por ali.",
    takeaways: [
      "**Este sistema** guarda pouca informação por alguns segundos e permite trabalhar com ela. A memória de curto prazo só armazena; a de trabalho armazena e processa.",
      "A explicação mais conhecida é o **modelo de Baddeley e Hitch**: um “executivo central” dirige a atenção, depósitos próprios guardam sons e palavras, imagens e lugares, e um buffer episódico junta tudo.",
      "A capacidade é pequena: o número clássico é **7 ± 2** itens, e estudos mais recentes falam em **cerca de 4** unidades com sentido.",
      "Treinar com esse tipo de tarefa melhora justamente essas tarefas. Quase não há provas de que aumente a inteligência ou o desempenho escolar.",
      "Quer testar a sua? O modo “Números ao contrário” do [teste de memória](/testes-cognitivos/teste-de-memoria) é a tarefa clássica para isso.",
    ],
    sections: [
      {
        id: "o-que-e",
        h2: "O que é memória de trabalho? Explicado de forma simples",
        blocks: [
          {
            t: "p",
            text: "É a parte da memória com que você pensa. Você lê esta frase até o fim e ainda sabe como ela começava: é ela em ação. Você ouve um número de telefone e o guarda até discar: também.",
          },
          {
            t: "p",
            text: "O termo, no sentido atual, foi criado pelos psicólogos britânicos **Alan Baddeley e Graham Hitch** em 1974. A ideia deles: o cérebro não só lembra as coisas por um instante, mas as mantém “acesas” para raciocinar, compreender e aprender. Por isso ela costuma ser comparada a um **bloco de notas** ou a uma **mesa de trabalho**. Também se fala em **memória operacional** ou na “memória RAM” humana, por analogia com a informática; é a mesma coisa.",
          },
          { t: "h3", text: "Exemplos do dia a dia" },
          {
            t: "ul",
            items: [
              "**Conta de cabeça:** para multiplicar 17 por 4, você precisa guardar o 40 enquanto soma o 28.",
              "**Receita:** lembrar “dois ovos, bater, depois a farinha” enquanto as mãos estão ocupadas.",
              "**Caminho:** “a segunda à esquerda e na farmácia à direita”, e não esquecer até chegar à farmácia.",
              "**Conversa:** guardar a pergunta da outra pessoa enquanto ela termina de falar.",
              "**Leitura:** numa frase longa, cheia de orações, ligar o fim ao começo.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "O que todos os exemplos têm em comum: a informação é necessária **por segundos ou minutos** e depois pode ir embora. O que você vai precisar daqui a uma semana tem de passar para a memória de longo prazo.",
          },
        ],
      },
      {
        id: "modelo-de-baddeley",
        h2: "Como ela é organizada: o modelo de Baddeley e Hitch",
        blocks: [
          {
            t: "p",
            text: "O modelo de 1974 divide o sistema numa parte que comanda e dois depósitos. Em 2000, Baddeley acrescentou um quarto componente: o buffer episódico. Ele continua sendo o modelo mais conhecido dos manuais de psicologia, e dele vem a explicação mais difundida de por que a capacidade é limitada.",
          },
          {
            t: "table",
            caption: "Os quatro componentes do modelo de Baddeley",
            head: ["Componente", "O que faz", "Exemplo"],
            rows: [
              ["Executivo central", "Dirige a atenção, alterna entre tarefas e decide o que ocupa os depósitos. Ele mesmo quase não guarda nada.", "Decidir não ouvir o rádio enquanto conta o troco"],
              ["Alça fonológica", "Guarda sons e palavras por alguns segundos e os renova com a fala interior (a voz interior).", "Repetir baixinho um número de telefone"],
              ["Esboço visuoespacial", "Guarda imagens, formas e lugares: a memória visual e espacial.", "Imaginar onde deixou as chaves ou girar uma figura mentalmente"],
              ["Buffer episódico (desde 2000)", "Junta som, imagem e significado num episódio e liga o sistema à memória de longo prazo.", "Lembrar uma cena curta: quem disse o quê e onde"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Esquema do modelo de Baddeley: no alto o executivo central; abaixo a alça fonológica, o buffer episódico e o esboço visuoespacial; embaixo a memória de longo prazo",
            caption: "O modelo multicomponente de Baddeley (Baddeley e Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с португальскими подписями: «Executivo central» сверху; «Alça fonológica», «Buffer episódico», «Esboço visuoespacial» в ряд; полоса «Memória de longo prazo» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Por que essa divisão? Porque as partes atrapalham umas às outras de jeitos diferentes. Quem repete uma palavra em voz alta lembra muito pior uma lista de palavras, mas um desenho quase tão bem quanto antes. Já acompanhar com os olhos um ponto em movimento atrapalha mais a memória espacial do que a verbal. Conclusão: o material **verbal** e o **visuoespacial** têm depósitos próprios, e acima deles há um executivo comum.",
          },
        ],
      },
      {
        id: "diferencas",
        h2: "Memória de trabalho, de curto prazo e de longo prazo: a diferença",
        blocks: [
          {
            t: "p",
            text: "Esses tipos de memória são confundidos com frequência. Eles se sobrepõem, mas não são a mesma coisa. A memória de curto prazo serve para **guardar por um instante**; a de trabalho, para **guardar e processar**; a de longo prazo, para **armazenar**.",
          },
          {
            t: "table",
            head: ["", "De curto prazo", "De trabalho", "De longo prazo"],
            rows: [
              ["O que faz", "Guarda por um instante", "Guarda e processa", "Armazena para depois"],
              ["Quanto dura", "Segundos", "Segundos, enquanto você mantém a informação na mente", "De minutos à vida inteira"],
              ["Quanto cabe", "Poucos itens", "Poucos itens (cerca de 4 unidades)", "Nenhum limite prático foi encontrado"],
              ["Tarefa típica", "Repetir 7 algarismos como ouviu", "Repetir 7 algarismos ao contrário", "Lembrar o que comeu no café da manhã de ontem"],
            ],
            note: "Muitos pesquisadores não veem a memória de curto prazo como um sistema à parte, e sim como a parte de “depósito” da memória de trabalho.",
          },
          {
            t: "cta",
            href: "/testes-cognitivos/teste-de-memoria",
            title: "Em ordem ou ao contrário: teste os dois modos",
            text: "O teste de memória tem números, números ao contrário (justamente o “bloco de notas”) e uma grade (espacial). Dois minutos, sem cadastro.",
            button: "Ir para o teste de memória",
          },
        ],
      },
      {
        id: "capacidade",
        h2: "Capacidade da memória de trabalho: quanto cabe?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "itens: a estimativa clássica de George Miller (1956)" },
              { value: "≈ 4", label: "unidades: a estimativa de Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Em 1956, George Miller observou que as pessoas guardam cerca de **sete** itens, dois a mais ou a menos: algarismos, letras ou palavras. O “mágico número sete” virou uma das ideias mais citadas da psicologia.",
          },
          {
            t: "p",
            text: "Mais tarde se viu que sete é generoso. Se não for permitido repetir os itens mentalmente nem agrupá-los em blocos maiores, o limite fica mais perto de **três a cinco unidades**; Nelson Cowan resumiu em cerca de quatro. Uma unidade é qualquer coisa conhecida: F-B-I-O-N-U-U-S-B são nove letras, mas só três unidades se você as ler como FBI, ONU e USB.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Por que agrupar ajuda",
            text: "Não é por acaso que números de telefone e de cartão são impressos em grupos. Partir uma sequência longa em pedaços conhecidos é o jeito mais simples de pôr mais coisas na mesma mesa pequena.",
          },
          {
            t: "p",
            text: "Quanto tempo dura a memória de trabalho? Sem repetir, **segundos**: assim que a atenção muda, o conteúdo some ou é empurrado por algo novo. Enquanto você repete, dura o quanto durar a repetição.",
          },
        ],
      },
      {
        id: "treinar",
        h2: "Dá para treinar? Como?",
        blocks: [
          {
            t: "p",
            text: "Aqui os textos populares e a pesquisa se separam. Quem pratica essas tarefas melhora de forma confiável **justamente nessas tarefas**. O que não está claro é se o benefício passa para outras coisas.",
          },
          {
            t: "compare",
            good: {
              title: "O que os dados confirmam",
              items: [
                "O treino melhora o resultado na tarefa treinada e em outras muito parecidas (transferência próxima).",
                "As técnicas ajudam na hora: agrupar, repetir mentalmente, anotar.",
                "Aliviar a carga ajuda: quanto menos tarefas disputam a atenção, mais espaço sobra para o importante.",
              ],
            },
            bad: {
              title: "O que não confirmam",
              items: [
                "Que esse treino aumente a inteligência.",
                "Que melhore de forma confiável a leitura, a matemática ou as notas (transferência distante).",
                "Que o efeito dure muito depois de parar de praticar.",
              ],
            },
          },
          {
            t: "p",
            text: "Duas meta-análises de Monica Melby-Lervåg e colegas reuniram dezenas de estudos de treino. Elas encontraram progressos de curto prazo em tarefas parecidas, mas nenhum benefício convincente para a inteligência nem para outras habilidades de “transferência distante”. Isso se encaixa no debate geral sobre [como melhorar a memória e se os jogos para o cérebro ajudam](/artigos/como-melhorar-a-memoria).",
          },
          { t: "h3", text: "Viver com uma “mesa” pequena" },
          {
            t: "steps",
            items: [
              { title: "Anote", text: "Listas, anotações e esquemas tiram a informação da cabeça e deixam espaço para pensar." },
              { title: "Agrupe", text: "Junte algarismos, passos e ideias em poucas unidades com sentido, em vez de muitas pequenas." },
              { title: "Uma coisa de cada vez", text: "Depois de cada troca, o executivo precisa “recarregar” a tarefa. Ajudam os blocos de trabalho concentrado, como a [técnica Pomodoro](/artigos/tecnica-pomodoro)." },
              { title: "Repita mentalmente", text: "Repetir na cabeça mantém a alça fonológica “fresca” pelos segundos necessários." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Com a idade ela muda aos poucos, e com cansaço e estresse cai de forma passageira. Se problemas de memória ou de atenção atrapalham sua vida normal, procure um médico: jogos e testes não substituem isso.",
          },
        ],
      },
      {
        id: "exercicios",
        h2: "Exercícios: sinta os limites da sua “mesa”",
        blocks: [
          {
            t: "p",
            text: "Os exercícios não remodelam o cérebro, mas deixam você perceber como essa mesa é pequena e treinam a concentração. Cada um leva alguns minutos.",
          },
          {
            t: "ul",
            items: [
              "**Números ao contrário:** ver uma sequência de algarismos e digitá-la ao contrário. No [teste de memória](/testes-cognitivos/teste-de-memoria), escolha o modo “ao contrário”.",
              "**Posições na grade:** lembrar quais quadrados acenderam e em que ordem. É exatamente o que faz o modo de grade do mesmo teste, e na mesma ideia se baseia o jogo “Matriz mental” do app Brainura.",
              "**Objeto invisível:** no jogo “Mosca” você acompanha movimentos na imaginação, sem vê-los.",
              "**Manter uma regra contra a interferência:** no [teste de Stroop](/testes-cognitivos/teste-de-stroop) você precisa dizer a cor enquanto a palavra insiste em ser lida.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "O que é a memória de trabalho, em poucas palavras?",
        a: "Um bloco de notas mental: as poucas coisas que você tem na cabeça agora para usar, como um número que está somando ou o caminho que está seguindo.",
      },
      {
        q: "Memória de trabalho e memória operacional são a mesma coisa?",
        a: "Sim: são dois nomes para o mesmo sistema. Já a memória de curto prazo é um pouco diferente: ela só guarda a informação por um instante, enquanto a de trabalho guarda e permite operar com ela. Muitos pesquisadores consideram a memória de curto prazo uma parte da memória de trabalho.",
      },
      {
        q: "Quantos itens cabem nela?",
        a: "Na maioria dos adultos, cerca de quatro unidades com sentido, se não for permitido repetir mentalmente nem agrupar. O velho número “sete, mais ou menos dois” fica alto.",
      },
      {
        q: "Quanto tempo dura a memória de trabalho?",
        a: "Sem repetição, só alguns segundos: assim que a atenção muda, o conteúdo some. Enquanto você repete mentalmente, ele se mantém. O que precisa durar mais tem de ir para a memória de longo prazo.",
      },
      {
        q: "Como sei se tenho uma boa memória de trabalho?",
        a: "O mais simples é a tarefa de “números ao contrário” do nosso teste de memória gratuito: compare seu resultado com o comum em adultos. Um teste é uma medida grosseira, mas dá uma ideia.",
      },
      {
        q: "Dá para treinar?",
        a: "Em tarefas específicas, sim: com prática o resultado sobe. Que aumente a inteligência ou o desempenho escolar, as meta-análises quase não encontram.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/testes-cognitivos/teste-de-memoria", title: "Teste de memória", body: "Números, números ao contrário e grade: descubra sua amplitude de memória." },
      { href: "/artigos/como-melhorar-a-memoria", title: "Como melhorar a memória", body: "O que os estudos sobre treino cerebral realmente mostram." },
      { href: "/artigos/tecnica-pomodoro", title: "Técnica Pomodoro", body: "Timer e blocos de trabalho concentrado: menos trocas de tarefa." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Efeito Dunning-Kruger ─────────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efeito-dunning-kruger",
    name: "Efeito Dunning-Kruger",
    blurb: "Por que iniciantes costumam confiar demais em si mesmos e por que alguns pesquisadores acham que o efeito é uma ilusão estatística.",
    title: "Efeito Dunning-Kruger: o que é, o gráfico e as críticas",
    description:
      "O efeito Dunning-Kruger explicado: o estudo de 1999, o gráfico real e o “monte da estupidez”, as críticas e um miniteste para você se pôr à prova.",
    h1: "Efeito Dunning-Kruger: o que significa e se existe de verdade",
    cluster: "efeito Dunning-Kruger · o que é o efeito Dunning-Kruger · excesso de confiança · autoavaliação e competência",
    lead:
      "O efeito Dunning-Kruger descreve a observação de que as pessoas que se saem pior numa tarefa tendem a superestimar o próprio resultado, e as melhores, a subestimá-lo um pouco. David Dunning e Justin Kruger o descreveram num estudo de 1999, e ele é ao mesmo tempo muito famoso e muito discutido.",
    takeaways: [
      "Em poucas palavras: **quanto menos você sabe de algo, mais difícil é perceber o quanto sabe pouco**, porque um desempenho só pode ser julgado com a mesma habilidade que o produz.",
      "No estudo de 1999, o quarto mais fraco ficou em média no **percentil 12**, mas se colocou perto do **62**.",
      "A curva popular do “**monte da estupidez**” e do “vale do desespero” **não vem do estudo**. O gráfico real é mais simples.",
      "Alguns pesquisadores acham que o efeito é **em grande parte um artefato estatístico**; outros encontram um efeito real, porém menor. Num ponto concordam: ele quase sempre é exagerado.",
      "Experimente o [miniteste abaixo](#miniteste): primeiro estime seu resultado, depois compare.",
    ],
    sections: [
      {
        id: "o-que-e",
        h2: "O que é o efeito Dunning-Kruger? Explicado de forma simples",
        blocks: [
          {
            t: "p",
            text: "Dito de forma simples, é um **viés cognitivo da autoavaliação**, uma forma particular de excesso de confiança. Quem não tem uma habilidade não raro coloca o próprio resultado acima da média. Os autores explicaram isso com um “duplo fardo”: o conhecimento necessário para fazer bem uma tarefa é o mesmo necessário para perceber que ela está sendo malfeita.",
          },
          {
            t: "p",
            text: "Não se trata de inteligência em geral nem de que “os burros se acham espertos”. Todos somos iniciantes na maioria das coisas. O efeito descreve como qualquer pessoa pode se enganar sobre si mesma onde tem pouca experiência. Mais abaixo você também vê o que dá para fazer a respeito na prática.",
          },
          {
            t: "quote",
            text: "A ignorância gera confiança com mais frequência do que o conhecimento.",
            cite: "Charles Darwin, “A origem do homem” (1871): é com essa frase que começa o artigo de Kruger e Dunning",
          },
          { t: "h3", text: "Exemplos do dia a dia" },
          {
            t: "ul",
            items: [
              "**Quem acabou de tirar a carteira de motorista** se sente bem seguro ao volante depois de poucas semanas: ainda não passou pelas situações que mostrariam o contrário.",
              "**Quem começa no xadrez** ganha dos amigos e espera brilhar no clube, onde descobre o quanto não enxergava.",
              "**No primeiro mês num emprego**, o próprio relatório parece ótimo; a colega experiente vê lacunas que o novato simplesmente não conseguia notar.",
              "**O outro lado:** para os especialistas, a tarefa parece fácil para todo mundo, então eles se colocam só um pouco acima da média.",
            ],
          },
        ],
      },
      {
        id: "estudo",
        h2: "De onde vem: o estudo de 1999",
        blocks: [
          {
            t: "p",
            text: "Justin Kruger e David Dunning, da Universidade Cornell, publicaram em 1999 o artigo “Unskilled and Unaware of It” (“Incompetentes e sem saber disso”). Em quatro estudos, universitários fizeram provas de **humor, lógica e gramática inglesa** e depois estimaram o quanto tinham ido bem em comparação com os outros.",
          },
          {
            t: "p",
            text: "Dunning contou que a ideia surgiu de uma notícia de 1995: um assaltante de banco tinha passado suco de limão no rosto, convencido de que assim ficaria invisível para as câmeras. A história chama atenção, mas o estudo é sobre estudantes comuns e provas comuns.",
          },
          {
            t: "bars",
            title: "O quarto mais fraco em Kruger e Dunning (1999)",
            unit: "percentil",
            items: [
              { label: "Resultado real", value: 12 },
              { label: "Onde se viam", value: 62, highlight: true },
            ],
            note: "Média dos estudos, como no resumo do artigo. Os melhores, por outro lado, subestimaram levemente a própria posição.",
          },
          {
            t: "p",
            text: "Num dos experimentos, um treino curto de lógica melhorou nos participantes mais fracos tanto o resultado quanto a precisão da autoavaliação. É o principal argumento dos autores de que a superestimação vinha da falta de habilidade, e não da vontade de parecer bem.",
          },
        ],
      },
      {
        id: "curva",
        h2: "A curva de Dunning-Kruger: o gráfico real e o “monte da estupidez”",
        blocks: [
          {
            t: "p",
            text: "Quem procura a curva de Dunning-Kruger encontra uma linha chamativa: a confiança dispara até o “monte da estupidez”, despenca no “vale do desespero” e sobe devagar rumo à maestria. É uma imagem bonita sobre o aprendizado, mas **o estudo encontrou outra coisa**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "O estudo mostrou que a confiança primeiro sobe muito e depois despenca.",
                fact: "Cada pessoa foi medida uma única vez. O gráfico mostra duas linhas sobre quatro grupos de competência: o resultado real sobe forte e a autoavaliação, pouco. As linhas se cruzam; não há pico nem vale.",
              },
              {
                myth: "Os iniciantes se acham melhores que os especialistas.",
                fact: "Os mais fracos se colocavam acima da média, mas mesmo assim abaixo de onde os mais fortes se colocavam.",
              },
              {
                myth: "O efeito prova que pessoas seguras de si são incompetentes.",
                fact: "Ele descreve uma tendência em grupos, não uma regra para pessoas específicas. Muitas pessoas seguras são competentes, e muitos iniciantes são modestos.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Duas linhas sobre quatro quartis: o percentil real sobe forte, de cerca de 12 para 86, e a autoavaliação pouco, de cerca de 60 para 75",
            caption: "A forma do gráfico original: resultado real e autoavaliação por quartos de competência.",
            brief: "Тот же график, что в EN, с португальскими подписями: ось X — «Quarto inferior», «2º», «3º», «Quarto superior»; линии «Resultado real» и «Autoavaliação». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existe",
        h2: "O efeito Dunning-Kruger existe de verdade?",
        blocks: [
          {
            t: "p",
            text: "É a pergunta mais importante, e a resposta honesta é: **em parte, e ele é menor do que costuma ser contado**.",
          },
          { t: "h3", text: "O argumento de que “é sobretudo estatística”" },
          {
            t: "p",
            text: "Em 2016 e 2017, Edward Nuhfer e colegas trocaram as autoavaliações reais por **números aleatórios**. Desenhado do mesmo jeito que em 1999, o puro ruído dava uma imagem muito parecida: o grupo de baixo “superestima” e o de cima “subestima”. Bastam dois fenômenos comuns: a regressão à média (resultados extremos são em parte acaso) e o hábito da maioria de se colocar um pouco acima da média.",
          },
          {
            t: "p",
            text: "Em 2020, Gilles Gignac e Marcin Zajenkowski testaram a hipótese com métodos que evitam essa armadilha, usando dados de testes de inteligência. A conclusão deles: o efeito é **na maior parte** um artefato, e a parte real é, no máximo, pequena.",
          },
          { t: "h3", text: "O argumento de que “algo real sobra”" },
          {
            t: "p",
            text: "Em 2021, Rachel Jansen, Anna Rafferty e Tom Griffiths reuniram dados novos de provas de gramática e lógica e construíram um modelo que leva em conta o ruído e o hábito de “estou acima da média”. Esses dois motivos não bastavam: os mais fracos, além disso, **levavam menos em conta as pistas** sobre como tinham ido.",
          },
          {
            t: "compare",
            good: {
              title: "O que se confirma",
              items: [
                "Em geral, as pessoas estimam com pouca precisão o próprio resultado.",
                "Nos mais fracos, a autoavaliação é em média alta demais.",
                "O feedback e o aprendizado deixam a autoavaliação mais precisa.",
              ],
            },
            bad: {
              title: "O que não",
              items: [
                "A curva chamativa do “monte da estupidez”.",
                "Que os menos capazes sejam os mais seguros de si.",
                "Pôr um rótulo numa pessoa específica.",
              ],
            },
          },
        ],
      },
      {
        id: "miniteste",
        h2: "Avalie suas próprias habilidades: um miniteste",
        blocks: [
          {
            t: "p",
            text: "Um efeito de grupo não dá para reproduzir numa só pessoa, mas dá para sentir a ideia central: a impressão de “fui bem” não é o mesmo que o resultado. Faça sua estimativa antes de ver a primeira pergunta.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "no-trabalho",
        h2: "A autoavaliação no trabalho: como evitar o efeito Dunning-Kruger",
        blocks: [
          {
            t: "p",
            text: "Como não confundir segurança com competência? Em entrevistas e no trabalho, costumamos procurar o efeito Dunning-Kruger nos outros, mas é mais útil procurá-lo em nós mesmos. A autoavaliação de um candidato ou de um funcionário vale mais quando conferida numa tarefa prática do que pelo quanto ele parece seguro: segurança e habilidade estão menos ligadas do que parece.",
          },
          {
            t: "steps",
            items: [
              { title: "Confira com algo externo", text: "Notas, prazos, uma segunda opinião. A sensação de segurança é um dado, mas não uma prova." },
              { title: "Peça feedback concreto", text: "“O que você mudaria?” rende mais do que “E aí, ficou bom?”." },
              { title: "Primeiro o básico, depois o julgamento", text: "Já um treino curto de lógica deixou mais precisa a autoavaliação dos participantes de 1999." },
              { title: "Pense também na armadilha oposta", text: "Pessoas capazes muitas vezes se subestimam. Sentir-se uma fraude apesar dos bons resultados é a síndrome do impostor, frequentemente citada como o “oposto” do Dunning-Kruger, mas um fenômeno diferente." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "É só um dos pontos cegos do pensamento. Outro você percebe no [teste de Stroop](/testes-cognitivos/teste-de-stroop): conhecer o truque não impede que a palavra freie você.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "O que significa o efeito Dunning-Kruger, em poucas palavras?",
        a: "Quem ainda sabe pouco de algo tende a se superestimar, também porque os erros só são percebidos com a mesma habilidade que os evita.",
      },
      {
        q: "Por que o nome Dunning-Kruger?",
        a: "Por causa dos dois autores do estudo de 1999, os psicólogos David Dunning e Justin Kruger, da Universidade Cornell.",
      },
      {
        q: "O efeito Dunning-Kruger existe de verdade?",
        a: "Em parte. As simulações mostram que a imagem clássica vem em grande parte do ruído estatístico e do hábito de se colocar acima da média. Alguns estudos, mesmo assim, encontram nos mais fracos um efeito real menor.",
      },
      {
        q: "O “monte da estupidez” existe?",
        a: "Não. É uma ilustração popular, não um resultado do estudo de 1999: cada pessoa foi medida uma única vez, e o gráfico não tem pico nem vale.",
      },
      {
        q: "Qual é o efeito oposto ao Dunning-Kruger?",
        a: "No próprio estudo, os melhores se subestimavam um pouco. Muita gente chama de “oposto” a síndrome do impostor, a sensação de não merecer o próprio sucesso, mas ela é um fenômeno separado.",
      },
      {
        q: "Como evitar o efeito Dunning-Kruger?",
        a: "Confira a sensação de “fui bem” com um resultado objetivo, peça feedback concreto e aprenda o básico antes de julgar o próprio trabalho.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/testes-cognitivos/teste-de-stroop", title: "Teste de Stroop", body: "Como a leitura automática passa por cima da intenção." },
      { href: "/artigos/como-melhorar-a-memoria", title: "Como melhorar a memória", body: "Outra crença popular diante dos dados." },
      { href: "/artigos/memoria-de-trabalho", title: "Memória de trabalho", body: "O pequeno bloco de notas por onde passa cada pensamento." },
    ],
    published: "2026-11-30",
  },

  // ───────────────────────────── Técnica Pomodoro ─────────────────────────────
  {
    key: "pomodoro-technique",
    slug: "tecnica-pomodoro",
    name: "Técnica Pomodoro",
    blurb: "Timer Pomodoro online grátis e como a técnica funciona: passos, estudo e pesquisa sobre as pausas.",
    title: "Técnica Pomodoro: timer online e como funciona o método",
    description:
      "Timer Pomodoro grátis e sem cadastro: 25 minutos de foco, 5 de pausa e uma longa a cada quatro rodadas. Como a técnica Pomodoro funciona e para quem não serve.",
    h1: "Técnica Pomodoro e timer Pomodoro",
    cluster: "técnica Pomodoro · método Pomodoro · pomodoro timer · cronômetro Pomodoro · Pomodoro para estudar",
    lead:
      "Toque em “Começar” e trabalhe 25 minutos numa coisa só. Quando o timer tocar, descanse 5 minutos. Depois de quatro rodadas, a pausa é mais longa. Essa é toda a técnica Pomodoro; o timer abaixo faz a contagem por você, grátis e sem cadastro.",
    tool: "pomodoro-timer",
    takeaways: [
      "A **técnica** divide o trabalho em **blocos de 25 minutos** (“pomodoros”) com **pausas de 5 minutos** e uma **pausa de 15–30 minutos** a cada quatro.",
      "Quem inventou foi **Francesco Cirillo**, no fim dos anos 80: estudante, ele cronometrava o estudo com um timer de cozinha em forma de tomate, *pomodoro* em italiano.",
      "Funciona sobretudo assim: fica mais fácil começar, a atenção se protege melhor das distrações e as pausas chegam antes do esgotamento.",
      "Há poucos estudos diretos sobre a técnica em si, mas a pesquisa sobre pausas apoia a ideia: pausas curtas e planejadas ajudam a manter a atenção e a cansar menos.",
      "25 minutos são um ponto de partida, não uma regra. A duração muda nos ajustes do timer.",
    ],
    sections: [
      {
        id: "o-que-e",
        h2: "O que é a técnica Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "O que é e como funciona? O método Pomodoro é uma **técnica de gestão do tempo** baseada em blocos curtos de trabalho concentrado com timer. Em vez de um vago “o dia todo no relatório”, você faz uma única promessa: 25 minutos, e só esta tarefa.",
          },
          {
            t: "steps",
            items: [
              { title: "Escolha uma tarefa", text: "Decida para que serve este pomodoro. Uma coisa só, pequena o bastante para começar agora." },
              { title: "Trabalhe 25 minutos", text: "Ligue o timer e não se distraia até ele tocar. Se lembrar de outra coisa, anote e volte para a tarefa." },
              { title: "Descanse 5 minutos", text: "Levante, alongue, olhe pela janela, beba água. Se der, longe da tela." },
              { title: "A cada quatro pomodoros, uma pausa longa", text: "De 15 a 30 minutos. Depois, uma rodada nova." },
            ],
          },
          { t: "h3", text: "Por que “tomate”?" },
          {
            t: "p",
            text: "Francesco Cirillo inventou o método no fim dos anos 80, quando era estudante na Itália. Para se obrigar a estudar, ele ligava um timer de cozinha em forma de tomate (**pomodoro** em italiano) e prometia a si mesmo não se distrair até ele tocar. O nome ficou no método e em cada bloco de 25 minutos.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Como usar o timer Pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Começar / Pausar** liga o bloco atual. O tempo também aparece na aba do navegador, então você pode ir para a janela de trabalho.",
              "**Pular** passa para o próximo bloco e **Reiniciar** recomeça o atual.",
              "Nos **Ajustes** você muda a duração do foco, da pausa curta e da longa, e o número de pomodoros até a pausa longa.",
              "No fim de um bloco toca um sinal suave. Os pontos abaixo do relógio mostram a posição na rodada, e o contador, os pomodoros de hoje.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "A aba pode ficar em segundo plano: o timer calcula a partir do horário de término, não por tiques, então não atrasa mesmo com a aba escondida.",
          },
        ],
      },
      {
        id: "por-que-funciona",
        h2: "Por que a técnica Pomodoro funciona",
        blocks: [
          {
            t: "p",
            text: "Há surpreendentemente poucos estudos sobre a técnica em si. Mas cada parte dela ataca um problema conhecido da atenção, e por isso ela costuma ser vista como um remédio simples contra a procrastinação.",
          },
          {
            t: "table",
            head: ["Problema", "O que o método faz"],
            rows: [
              ["É difícil começar uma tarefa grande", "25 minutos são uma promessa pequena e concreta; começar custa menos que “terminar o relatório”."],
              ["Distrações o tempo todo", "O que distrai é anotado para depois em vez de ser feito na hora: a atenção fica numa tarefa só."],
              ["A atenção cai com o tempo", "As pausas chegam conforme o plano, antes de você se esgotar, e não depois."],
              ["Trocar de tarefa", "Uma tarefa por pomodoro: menos trocas custosas. Cada uma obriga a [memória de trabalho](/artigos/memoria-de-trabalho) a recarregar a tarefa."],
              ["O tempo escapa sem você perceber", "O número de pomodoros mostra quanto as coisas realmente levam, e isso facilita planejar."],
            ],
          },
          { t: "h3", text: "O que a pesquisa diz sobre as pausas" },
          {
            t: "p",
            text: "Num estudo de 2011, Atsunori Ariga e Alejandro Lleras deram a um grupo de pessoas uma tarefa monótona de 50 minutos que exigia atenção constante. Normalmente, num trecho assim, o desempenho cai. Em quem trocava rapidamente para outra tarefa duas vezes por sessão, **ele não caiu**. A explicação dos autores: uma pausa curta permite ao cérebro “reiniciar” o objetivo, e a atenção não se desgasta.",
          },
          {
            t: "p",
            text: "Num estudo de 2023, Felicitas Biwer e colegas compararam **pausas fixas**, como no Pomodoro, com pausas que os estudantes faziam quando queriam. Com as pausas fixas, os estudantes relataram **menos cansaço e mais concentração e motivação**, e avançaram mais ou menos o mesmo.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Então os dados apoiam a ideia geral, pausas curtas e regulares, e não os números exatos. No minuto 25 não acontece nada mágico.",
          },
        ],
      },
      {
        id: "para-estudar",
        h2: "Estudar com a técnica Pomodoro",
        blocks: [
          {
            t: "p",
            text: "Como estudar com Pomodoro? Os primeiros a testar o método foram estudantes, e ele combina bem com o estudo: muitas horas sentado, tudo distrai e o mais difícil é começar. Não prometemos “estudar duas vezes mais rápido”: a técnica não acelera a compreensão, mas ajuda a começar mais vezes e a se dispersar menos.",
          },
          {
            t: "ul",
            items: [
              "**Planeje em pomodoros:** “dois pomodoros para o capítulo três e um para exercícios” se cumpre melhor que “revisar biologia”.",
              "**Pelo menos um pomodoro para se testar.** Responder perguntas de memória ajuda mais a lembrar do que reler.",
              "**Na pausa, descanse de verdade.** Rolar o feed no celular também é trabalho para o cérebro; uma caminhada curta ou um copo d’água “reiniciam” melhor.",
              "**Espalhe os pomodoros de uma matéria por vários dias**, em vez de enfiar todos numa tarde.",
              "**O celular em outro cômodo** durante esses 25 minutos. A regra mais simples contra distrações que funciona.",
            ],
          },
        ],
      },
      {
        id: "no-trabalho",
        h2: "A técnica Pomodoro no trabalho",
        blocks: [
          {
            t: "p",
            text: "No trabalho, o inimigo principal são as interrupções: mensagens, ligações, “só uma perguntinha rápida”. Um pomodoro em andamento é um motivo legítimo para responder um pouco mais tarde.",
          },
          {
            t: "compare",
            good: {
              title: "Combina bem com",
              items: [
                "Textos, código, análises, design: trabalho profundo numa tarefa só.",
                "As coisas que você vem deixando para depois.",
                "Tarefas pequenas em bloco: um pomodoro para todos os e-mails.",
              ],
            },
            bad: {
              title: "Não combina com",
              items: [
                "Pessoas cujo trabalho é atender interrupções (suporte, plantões).",
                "Trabalho profundo que flui por uma hora ou mais: talvez um bloco mais longo seja melhor para você.",
                "Reuniões e trabalho em equipe.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro ou blocos de tempo na agenda? Uma coisa não exclui a outra. Os blocos definem **o que** entra em cada parte do dia; os pomodoros, **como** você trabalha dentro de um bloco.",
          },
        ],
      },
      {
        id: "erros",
        h2: "Erros comuns e como adaptar a técnica",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Tem de ser exatamente 25 minutos.", fact: "25/5 é o padrão de Cirillo. Muita gente se dá melhor com 50/10 ou 15/3. O importante é um bloco fixo e uma pausa de verdade." },
              { myth: "Pular a pausa economiza tempo.", fact: "As pausas fazem parte do método. Sem elas, a atenção derrete já na segunda hora." },
              { myth: "Um pomodoro interrompido conta do mesmo jeito.", fact: "No método original, um pomodoro interrompido não conta: começa-se de novo. O contador mostra o tempo real de concentração." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Às vezes se pergunta se essa abordagem ajuda no TDAH. Muita gente acha cômodos os blocos com timer, mas dúvidas sobre TDAH é melhor conversar com um profissional.",
          },
          {
            t: "cta",
            href: "/testes-cognitivos/tabela-de-schulte",
            title: "Aqueça a atenção",
            text: "Um minuto com a tabela de Schulte é um bom jeito de entrar no modo de trabalho antes do primeiro pomodoro.",
            button: "Ir para a tabela de Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Por que justamente 25 minutos?",
        a: "Foi assim que Francesco Cirillo definiu: longo o bastante para avançar e curto o bastante para começar com facilidade. Nenhum estudo diz que 25 minutos sejam o ideal: ajuste a duração para você.",
      },
      {
        q: "Quantos pomodoros fazer por dia?",
        a: "Não há um número certo. Para estudo ou trabalho concentrado, muita gente chega a 6–10 pomodoros num dia bom; mais do que isso costuma trazer cansaço. Comece com poucos e veja o que se sustenta.",
      },
      {
        q: "O que fazer na pausa de 5 minutos?",
        a: "O que recupere a atenção: levantar, alongar, dar alguns passos, beber água, olhar para longe. Não compensa começar outra tarefa nem mergulhar nas mensagens.",
      },
      {
        q: "O que fazer se me interromperem no meio de um pomodoro?",
        a: "Se puder esperar, anote e volte para a tarefa. Se não, pare o pomodoro, resolva o assunto e comece um novo.",
      },
      {
        q: "Há estudos sobre esta técnica?",
        a: "Diretos, poucos. A pesquisa sobre pausas apoia a base dela: pausas curtas e planejadas ajudam a manter a atenção e a cansar menos.",
      },
      {
        q: "Este timer Pomodoro funciona sem internet?",
        a: "Sim. Com a página aberta, ele funciona na aba do navegador e sem conta. Os ajustes e o contador do dia ficam só no seu navegador.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/testes-cognitivos/tabela-de-schulte", title: "Tabela de Schulte", body: "Encontre os números em ordem sem tirar os olhos do centro." },
      { href: "/jogos-de-raciocinio/teste-de-bourdon", title: "Teste de Bourdon", body: "Encontrar e contar símbolos: o clássico da atenção concentrada." },
      { href: "/artigos/memoria-de-trabalho", title: "Memória de trabalho", body: "Por que trocar de tarefa consome a atenção." },
    ],
    published: "2026-11-30",
  },
];
