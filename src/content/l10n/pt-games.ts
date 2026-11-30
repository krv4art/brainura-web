// Páginas de jogos em português (30.11.2026, o mesmo conjunto de EN/DE/ES). Núcleos — docs/growth/seo/pages/games/<key>.pt.md.
// Mecânica das páginas em inglês (conferida com o código do app). Nomes dos jogos como no app
// (lib/models/brain_training/exercise_names/pt.dart). Tratamento «você», variante brasileira.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-11-30";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // O nome do jogo costuma ser a frase principal: não repetir em alt/legenda, senão uma página curta fica sobrecarregada.
  alt: "Captura de tela do jogo no app Brainura",
  caption: "Assim é o jogo no app Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять португальский интерфейс (capture_web.py --lang pt).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Jogo Premium",
  text: "Os jogos Premium fazem parte da assinatura Premium.",
};

/** Endereços dos testes em português. */
export const T = {
  memory: "/testes-cognitivos/teste-de-memoria",
  reaction: "/testes-cognitivos/teste-de-reflexo",
  schulte: "/testes-cognitivos/tabela-de-schulte",
  stroop: "/testes-cognitivos/teste-de-stroop",
  reading: "/testes-cognitivos/teste-de-velocidade-de-leitura",
};

export const PT_GAMES: LocalizedGame[] = [
  // ───────────────────────── Cruzadinha matemática ─────────────────────────
  {
    key: "math-cross",
    slug: "cruzadinha-matematica",
    name: "Cruzadinha matemática",
    blurb: "Coloque os números para que todas as contas das linhas e colunas fechem.",
    page: {
      title: "Cruzadinha matemática: regras e truques para resolver",
      description:
        "Cruzadinha matemática: coloque os números do banco para que todas as contas fechem. Regras, ordem de cálculo, truques para resolver e os níveis do jogo.",
      h1: "Cruzadinha matemática: regras e truques",
      cluster: "cruzadinha matemática · cruzadinha de matemática · desafios matemáticos",
      lead:
        "Uma cruzadinha matemática é uma palavra cruzada feita de contas: cada linha e cada coluna é uma operação, e os números do banco vão nas casas vazias de modo que todas as contas fechem. Cada número do banco é usado exatamente uma vez.",
      howToPlay: [
        { title: "Olhe o tabuleiro", text: "Cada linha e cada coluna é uma operação." },
        { title: "Coloque um número", text: "Toque num número do banco e depois numa casa vazia." },
        { title: "Cada número, uma vez", text: "Toque num número já colocado para tirá-lo. Um número errado volta para o banco." },
        { title: "Da esquerda para a direita", text: "As contas são lidas da esquerda para a direita e de cima para baixo, sem prioridade da multiplicação." },
      ],
      sections: [
        {
          id: "exemplo",
          h2: "Um exemplo resolvido passo a passo",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Linha: □ + 4 = 9", text: "Só falta um número e ele sai na hora: 9 − 4 = **5**." },
                { title: "Coluna: 5 × □ = 15", text: "O cinco já está no cruzamento, então na casa vazia vai um **3**." },
                { title: "Confira o banco", text: "Se no banco só há um três, essa casa está resolvida e você segue com os outros números." },
              ],
            },
            { t: "p", text: "Este desafio não pode ser jogado no site: o jogo está no app Brainura; aqui você encontra as regras e os truques." },
          ],
        },
        {
          id: "o-que-treina",
          h2: "O que este desafio matemático treina",
          blocks: [
            {
              t: "p",
              text: "Pouca conta e muito encaixe: cada número precisa satisfazer duas operações ao mesmo tempo, a da linha e a da coluna. Então você passa o tempo todo de calcular para conferir, e ainda lembra quais números do banco já usou.",
            },
            {
              t: "compare",
              good: { title: "O que torna interessante", items: ["Não basta calcular: é preciso escolher o número que encaixa", "Os cruzamentos das contas são pistas", "Os erros aparecem na hora: o número volta para o banco"] },
              bad: { title: "O que não esperar", items: ["Contas longas como na escola", "Chutar não adianta: o banco é limitado", "Vitórias rápidas nos níveis altos"] },
            },
          ],
        },
        {
          id: "ordem",
          h2: "A regra que surpreende",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Sem prioridade de operações",
              text: "Cada conta é feita estritamente na ordem em que está escrita: **3 + 4 × 2 = 14**, porque 3 + 4 = 7 e depois 7 × 2 = 14.",
            },
            shot("Cruzadinha matemática", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "niveis",
          h2: "Como os níveis sobem",
          blocks: [
            {
              t: "table",
              head: ["Nível", "Operações"],
              rows: [
                ["1–4", "Adição"],
                ["5–12", "+ subtração"],
                ["13–24", "+ multiplicação"],
                ["a partir do 25", "+ divisão"],
              ],
            },
            { t: "p", text: "Os tabuleiros crescem **de 7 para 14 contas**: mais casas vazias, números maiores e cadeias de cálculo mais longas." },
          ],
        },
        {
          id: "resolver",
          h2: "Como resolver uma cruzadinha de matemática",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Comece por uma casa vazia", text: "Uma casa numa conta em que só falta um número é calculada direto." },
                { title: "Use o banco", text: "Cada número aparece uma vez. Se numa casa só cabe um número do banco, coloque-o: assim ele sai da lista das outras." },
                { title: "Os cruzamentos são a chave", text: "Um número no cruzamento de duas contas precisa fechar a linha e a coluna." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "O que é uma cruzadinha matemática?", a: "Uma grade em que as linhas e as colunas formam contas em vez de palavras. É preciso preencher os números que faltam para que todas as contas fiquem certas." },
        { q: "Como se resolve uma cruzadinha matemática?", a: "Comece pelas contas em que só falta um número e depois confira com o banco: cada número é usado uma vez. Os cruzamentos de duas contas ajudam a descartar candidatos errados." },
        { q: "Por que aqui 3 + 4 × 2 dá 14?", a: "Cada conta do tabuleiro é feita estritamente da esquerda para a direita, sem prioridade da multiplicação: primeiro 3 + 4 = 7, depois 7 × 2 = 14." },
        { q: "A cruzadinha matemática é grátis?", a: "É um jogo Premium e faz parte da assinatura Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Fusão de números) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "jogo-2048",
    name: "Fusão de números",
    blurb: "Deslize as peças, junte números iguais e chegue o mais alto que puder.",
    page: {
      title: "Jogo 2048: regras, estratégia e truques para o recorde",
      description:
        "Jogo 2048: como jogar, como as peças se juntam e a estratégia do canto. “Fusão de números” no Brainura, sem cronômetro e sem anúncios. Jogue 2048 aqui.",
      h1: "Jogo 2048: regras, estratégia e recorde",
      cluster: "jogo 2048 · jogar 2048 · 2048 online · estratégia 2048",
      lead:
        "No jogo 2048 você desliza todas as peças de uma vez, os números iguais se juntam na sua soma e o objetivo é chegar à maior peça possível antes de o tabuleiro encher. A estratégia principal é simples: mantenha a maior peça num canto.",
      howToPlay: [
        { title: "Deslize", text: "Com as setas você move todas as peças de uma vez numa direção." },
        { title: "Junte", text: "Duas peças iguais que se encontram viram uma com o dobro do valor: 2 + 2 = 4, 4 + 4 = 8 e assim por diante." },
        { title: "Peça nova", text: "Depois de cada movimento aparece uma peça pequena numa casa vazia." },
        { title: "Mais alto", text: "A partida termina quando nenhum movimento muda o tabuleiro. Seu resultado é a maior peça." },
      ],
      sections: [
        {
          id: "pontos",
          h2: "Pontos e estrelas",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "peça para ★" },
                { value: "512", label: "peça para ★★" },
                { value: "1024", label: "peça para ★★★" },
              ],
            },
            {
              t: "p",
              text: "O jogo 2048 do Brainura não tem níveis: cada partida é o mesmo quebra-cabeça e a dificuldade está no próprio tabuleiro. **Não há cronômetro nem limite de movimentos**, então “Fusão de números” é o jogo tranquilo do Brainura. Ele premia planejar várias jogadas à frente, não reagir rápido.",
            },
            shot("Fusão de números", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "estrategia",
          h2: "Estratégia do 2048: como vencer",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Escolha um canto", text: "Deixe ali a maior peça. Quase todas as boas partidas são construídas num canto, com os números grandes ao longo de uma borda." },
                { title: "Mova em duas ou três direções", text: "Às vezes você vai precisar sair do canto, e aí uma peça pequena pode ocupar o lugar da grande." },
                { title: "Mantenha a borda cheia", text: "Se a fileira das peças grandes estiver sempre completa, os movimentos laterais não bagunçam nada." },
                { title: "Junte cedo as pequenas", text: "Os 2 e os 4 soltos enchem o tabuleiro rapidinho e acabam com a partida." },
              ],
            },
            {
              t: "compare",
              good: { title: "Faça", items: ["Monte uma fileira decrescente ao longo de uma borda", "Pense uma jogada à frente antes de cada deslize", "Limpe cedo as peças pequenas"] },
              bad: { title: "Evite", items: ["Deslizar nas quatro direções", "Tirar a peça grande do canto", "Acumular peças pequenas"] },
            },
          ],
        },
        {
          id: "exemplo",
          h2: "Como as peças se juntam no 2048: uma jogada de exemplo",
          blocks: [
            {
              t: "table",
              head: ["Movimento", "Fileira do tabuleiro", "O que acontece"],
              rows: [
                ["Início", "2 · 2 · 4 · 8", "Quatro peças numa fileira"],
                ["Deslizar para a esquerda", "4 · 4 · 8 · —", "Os dois 2 viraram 4 e o resto anda"],
                ["De novo para a esquerda", "8 · 8 · — · —", "Os dois 4 viraram 8"],
                ["De novo para a esquerda", "16 · — · — · —", "Os dois 8 viraram 16"],
              ],
              note: "Em cada movimento uma peça se junta no máximo uma vez, por isso a cadeia precisa de três movimentos.",
            },
          ],
        },
        {
          id: "historia",
          h2: "De onde vem o jogo 2048",
          blocks: [
            {
              t: "p",
              text: "Os jogos de peças que se juntam ficaram muito populares em 2014, por causa de um jogo de navegador de código aberto cujo objetivo é a peça 2048 e que se inspirava em jogos anteriores para celular. As regras se aprendem em segundos; o planejamento é surpreendentemente profundo.",
            },
          ],
        },
      ],
      faq: [
        { q: "“Fusão de números” é o mesmo que 2048?", a: "As regras são as mesmas: deslizar, juntar números iguais e não deixar o tabuleiro encher. No Brainura há estrelas pelas peças 256, 512 e 1024, não só pela 2048." },
        { q: "Tem cronômetro?", a: "Não. Não há cronômetro nem limite de movimentos: você pode pensar cada jogada." },
        { q: "Como vencer no 2048 e qual é a melhor estratégia?", a: "Mantenha a maior peça num canto, monte ao longo dessa borda uma fileira decrescente e evite os movimentos que tiram a peça grande do canto." },
        { q: "O que o jogo 2048 treina?", a: "O planejamento de várias jogadas e a atenção ao tabuleiro. Como em todo quebra-cabeça, o ganho costuma ficar no próprio jogo: quase não há dados sobre benefícios em habilidades do dia a dia." },
        { q: "O jogo é grátis?", a: "Sim, “Fusão de números” é grátis no Brainura e sem anúncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "como-resolver-sudoku",
    name: "Sudoku",
    blurb: "O clássico 9×9, o sudoku diagonal e o sudoku par e ímpar, sem anúncios.",
    page: {
      title: "Como resolver sudoku: regras do sudoku e técnicas",
      description:
        "Como resolver sudoku: as regras do sudoku, as três técnicas mais úteis e os níveis. Sudoku no Brainura sem anúncios: clássico, diagonal e par e ímpar.",
      h1: "Como resolver sudoku: regras e as três técnicas principais",
      cluster: "regras do sudoku · como resolver sudoku · sudoku diagonal",
      lead:
        "As regras do sudoku são simples: preencha cada linha, cada coluna e cada quadrado de 3×3 com os algarismos de 1 a 9, sem repetir. Para resolver sudoku, comece pelas casas em que só cabe um algarismo e depois procure algarismos que só têm um lugar possível no bloco: com isso você resolve a maioria.",
      howToPlay: [
        { title: "Preencha a grade", text: "Em cada linha, cada coluna e cada quadrado de 3×3 vão os algarismos de 1 a 9." },
        { title: "Sem repetir", text: "Um algarismo não pode se repetir na linha, na coluna nem no quadrado." },
        { title: "Do seu jeito", text: "Primeiro a casa e depois o algarismo, ou primeiro o algarismo e depois as casas. O painel de algarismos fica logo abaixo do tabuleiro." },
        { title: "Notas e desfazer", text: "Anote candidatos e desfaça qualquer jogada. Um algarismo errado sai do tabuleiro." },
      ],
      sections: [
        {
          id: "tecnicas",
          h2: "Como resolver sudoku: três técnicas que valem a pena",
          blocks: [
            {
              t: "table",
              head: ["Técnica", "Como funciona"],
              rows: [
                ["**Único oculto**", "Olhe um algarismo por vez. Se o 7 só pode ir numa casa de um quadrado, ele vai ali, mesmo que essa casa tenha outros candidatos."],
                ["**Único nu**", "Se numa casa só resta um algarismo possível, escreva-o."],
                ["**Par**", "Duas casas de uma linha em que só cabem os mesmos dois algarismos: esses algarismos saem do resto da linha."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Nas variações",
              text: "No sudoku diagonal, as diagonais são duas “linhas” a mais: confira-as do mesmo jeito. No sudoku par e ímpar, a marca “par” ou “ímpar” corta pela metade os candidatos de uma casa antes de começar.",
            },
          ],
        },
        {
          id: "niveis",
          h2: "Níveis e variações: do fácil ao sudoku diagonal",
          blocks: [
            {
              t: "table",
              head: ["Nível", "Quebra-cabeça", "O que muda"],
              rows: [
                ["1–10", "Clássico", "46 pistas, sem cronômetro: basta revisar"],
                ["11–30", "Clássico", "Menos pistas e aparece um limite de tempo"],
                ["31–50", "**Sudoku diagonal**", "As duas diagonais principais também têm os algarismos de 1 a 9"],
                ["a partir do 51", "**Sudoku par e ímpar**", "Cada casa vazia está marcada como par ou ímpar"],
                ["Os mais altos", "Mistura", "Modos alternados, pouco mais de vinte pistas"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "anúncios, nenhum" },
                { value: "1", label: "solução por quebra-cabeça, encontrada com lógica" },
                { value: "Grátis", label: "um dos 13 jogos gratuitos" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "para-que",
          h2: "O que um sudoku por dia traz",
          blocks: [
            {
              t: "p",
              text: "O sudoku não exige contas, só lógica: cada algarismo que você coloca é uma pequena dedução. É um jeito tranquilo e envolvente de se concentrar por alguns minutos. Como em todo quebra-cabeça, o ganho fica sobretudo no próprio sudoku; não está comprovado que passe para outras habilidades. E se você procura um app de sudoku sem anúncios e com notas, o Brainura tem um.",
            },
          ],
        },
      ],
      faq: [
        { q: "Quais são as regras do sudoku?", a: "O tabuleiro de 9×9 é dividido em nove quadrados de 3×3. Em cada linha, cada coluna e cada quadrado, cada algarismo de 1 a 9 precisa aparecer exatamente uma vez." },
        { q: "Como resolver sudoku rápido?", a: "Primeiro preencha todas as casas que só têm um candidato e depois procure os únicos ocultos, algarismo por algarismo. As notas poupam você de guardar os candidatos na cabeça, e o desfazer tira o medo de errar." },
        { q: "Existe app de sudoku sem anúncios?", a: "O Brainura não tem nenhum anúncio. O sudoku é grátis, assim como outros 12 jogos; o Premium libera o restante dos 26 jogos." },
        { q: "O que é um sudoku diagonal?", a: "Uma variação em que, além das linhas, das colunas e dos quadrados, as duas diagonais principais também têm os algarismos de 1 a 9, uma vez cada." },
        { q: "Cada sudoku tem uma só solução?", a: "Sim: cada quebra-cabeça tem exatamente uma solução, e ela pode ser encontrada com lógica." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Grupos de palavras ─────────────────────────
  {
    key: "word-groups",
    slug: "associacao-de-palavras",
    name: "Grupos de palavras",
    blurb: "Separe as palavras do tabuleiro em grupos de significado escondidos.",
    page: {
      title: "Jogo de associação de palavras: Grupos de palavras",
      description:
        "Jogo de associação de palavras: separe as palavras em categorias escondidas. Algumas são armadilhas que cabem em duas. Regras e truques para resolver.",
      h1: "Associação de palavras: encontre os grupos escondidos",
      cluster: "associação de palavras · jogo de associação de palavras · agrupar palavras",
      lead:
        "Neste jogo de associação de palavras, cada palavra do tabuleiro pertence a exatamente um grupo escondido, e sua tarefa é encontrar todos. A armadilha: algumas palavras parecem caber em dois grupos ao mesmo tempo.",
      howToPlay: [
        { title: "Olhe o tabuleiro", text: "Cada palavra pertence a um grupo escondido." },
        { title: "Escolha um grupo", text: "Toque nas palavras de um grupo. Ele fica fixado assim que você escolhe a última." },
        { title: "Errou?", text: "Uma seleção errada pisca em vermelho e é desfeita." },
        { title: "Níveis altos", text: "Mais adiante aparecem palavras sobrando sem grupo, categorias mais parecidas e um cronômetro." },
      ],
      sections: [
        {
          id: "dificuldade",
          h2: "De onde vem a dificuldade: armadilhas e categorias parecidas",
          blocks: [
            { t: "p", text: "Aqui a dificuldade não cresce com mais palavras, e sim com **armadilhas**:" },
            {
              t: "ul",
              items: [
                "**Palavras com dois sentidos**, que cabem de forma convincente em duas categorias do mesmo tabuleiro.",
                "**Categorias parecidas**, que quase se sobrepõem no conteúdo.",
                "**Palavras sobrando**, que não pertencem a nenhum grupo.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "O grupo óbvio costuma ser uma armadilha",
              text: "Procure primeiro um grupo sem palavras duvidosas e deixe para o fim aquele que parece fácil demais.",
            },
            shot("Grupos de palavras", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "exemplos",
          h2: "Armadilhas com exemplos",
          blocks: [
            {
              t: "table",
              head: ["Palavra", "Em que grupos poderia caber"],
              rows: [
                ["**BANCO**", "Assentos, ou instituições onde se guarda dinheiro"],
                ["**MANGA**", "Frutas, ou partes de uma camisa"],
                ["**PENA**", "Partes de uma ave, ou sentimentos (“que pena”)"],
                ["**CARTA**", "Correio, ou baralho"],
              ],
              note: "Palavras de exemplo, não um tabuleiro real: elas mostram como um duplo sentido vira armadilha.",
            },
          ],
        },
        {
          id: "resolver",
          h2: "Como resolver um tabuleiro de associação de palavras",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Procure palavras sem dúvida", text: "Uma palavra com um só sentido entrega a categoria com segurança." },
                { title: "Ache os duplos sentidos", text: "As palavras que podem ser substantivo e verbo, ou que cabem em dois temas, são as armadilhas." },
                { title: "Conte", text: "Se parece haver um grupo mas sobra uma palavra, uma delas vai em outro lugar." },
                { title: "O mais difícil, por último", text: "Quando os outros estão fixados, ele costuma se resolver sozinho." },
              ],
            },
          ],
        },
        {
          id: "idiomas",
          h2: "Um jogo próprio para cada idioma",
          blocks: [
            {
              t: "p",
              text: "Os bancos de palavras não são traduções. Cada idioma tem suas próprias palavras e categorias, escritas para ele, porque as boas armadilhas só funcionam dentro de uma língua: trocadilhos e duplos sentidos raramente sobrevivem a uma tradução. O banco em português foi montado de propósito com palavras de vários sentidos do português.",
            },
          ],
        },
      ],
      faq: [
        { q: "O que é um jogo de associação de palavras?", a: "Um jogo em que as palavras se relacionam pelo significado: por categoria, tema ou um traço em comum. Neste jogo, você distribui as palavras do tabuleiro entre os grupos a que pertencem." },
        { q: "Por que uma palavra cabe em dois grupos?", a: "É de propósito. As palavras que parecem certas para duas categorias são a principal fonte de dificuldade. Só uma distribuição coloca cada palavra no grupo certo." },
        { q: "O jogo é grátis?", a: "Sim, é grátis no Brainura e sem anúncios." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Pares de cartas (jogo da memória) ─────────────────────────
  {
    key: "card-match",
    slug: "jogo-da-memoria",
    name: "Pares de cartas",
    blurb: "Vire as cartas e encontre todos os pares iguais.",
    page: {
      title: "Jogo da memória para adultos: encontre os pares de cartas",
      description:
        "Jogo da memória online para adultos: memorize as cartas, vire duas por vez e encontre todos os pares. Tabuleiros de 4×4 a 8×8 e truques para lembrar mais.",
      h1: "Jogo da memória para adultos",
      cluster: "jogo da memória · jogo da memória online · jogo de pares",
      lead:
        "“Pares de cartas” é o clássico jogo da memória pensado para adultos: por alguns segundos você vê as cartas viradas para cima e depois vira duas por vez para encontrar todos os pares com o mínimo de erros.",
      howToPlay: [
        { title: "Memorize", text: "No começo da rodada, todas as cartas ficam um instante viradas para cima. Guarde o máximo que puder." },
        { title: "Vire duas", text: "As cartas são viradas para baixo. Toque em duas para revelá-las." },
        { title: "Par ou pista", text: "Se forem iguais, ficam viradas para cima. Se não, voltam, mas agora você conhece mais duas posições." },
        { title: "Limpe o tabuleiro", text: "Encontre todos os pares com o menor número de erros: quanto menos erros, melhor o resultado." },
      ],
      sections: [
        {
          id: "niveis",
          h2: "Como os níveis sobem",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pares: do tabuleiro de 4×4 ao de 8×8" },
                { value: "3 s → 1 s", label: "para memorizar antes de as cartas virarem" },
                { value: "Grátis", label: "no app, sem anúncios" },
              ],
            },
            {
              t: "table",
              head: ["Tabuleiro", "Pares", "O que é preciso"],
              rows: [
                ["**4×4**, nível 1", "8", "As cartas são fáceis de lembrar."],
                ["Tabuleiros médios", "aumentam aos poucos", "Lembrar poucas cartas com segurança em vez de todas pela metade."],
                ["**8×8**, níveis mais altos", "32", "Método: olhar por fileiras e guardar cada carta vista."],
              ],
            },
            {
              t: "p",
              text: "O nível acompanha seu resultado: se você joga bem, ele sobe; num dia ruim, desce um pouco. Nos tabuleiros grandes, não vire uma carta ao acaso se já conhece um par certo.",
            },
            shot("Pares de cartas", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "dicas",
          h2: "Como lembrar mais cartas",
          blocks: [
            {
              t: "ul",
              items: [
                "**Poucas certas em vez de todas.** Na pré-visualização, concentre-se numa fileira ou num canto. Quem tenta abraçar o tabuleiro inteiro costuma não guardar nada com segurança.",
                "**Dê nome ao que vê.** “Gato, em cima à esquerda”, dito mentalmente, fica melhor do que só a imagem.",
                "**Primeiro as bordas.** Os cantos e as bordas são mais fáceis de lembrar do que as casas do meio de um tabuleiro grande.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "O truque do “par de graça”",
              text: "Não conhece nenhum par? Vire primeiro uma carta que você **ainda não viu**. Se ela combinar com uma que você lembra, o par sai de graça.",
            },
          ],
        },
        {
          id: "o-que-treina",
          h2: "O que o jogo da memória treina",
          blocks: [
            {
              t: "p",
              text: "Encontrar pares se apoia na **memória de trabalho visual**, o depósito de curto prazo de como algo era e onde estava. Cada erro acrescenta uma carta e um lugar que você precisa guardar até achar o par.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Encontrar pares melhora a memória no dia a dia.",
                  fact: "Praticar melhora de forma confiável o resultado no próprio jogo; quase não há provas de que isso passe para a memória do cotidiano.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Qual é a sua amplitude de memória?",
              text: "Faça o teste de memória online e grátis: algarismos em ordem e ao contrário ou uma sequência na grade.",
              button: "Fazer o teste",
            },
          ],
        },
      ],
      faq: [
        { q: "O jogo da memória também é para adultos?", a: "Sim: é um jeito simples e agradável de pôr à prova a memória visual de curto prazo, e os tabuleiros grandes são difíceis até para quem joga muito. Espere progresso no próprio jogo; a pesquisa não confirma as promessas de melhorar a memória do dia a dia." },
        { q: "Quantas cartas o jogo tem?", a: "No Brainura o jogo começa com 16 cartas (8 pares) e chega a 64 cartas (32 pares) nos níveis mais altos." },
        { q: "O jogo é grátis?", a: "Sim. “Pares de cartas” é um dos 13 jogos gratuitos do Brainura, sem anúncios." },
        { q: "Qual é a melhor estratégia no jogo da memória?", a: "Na pré-visualização, guarde bem poucas posições, vire cartas desconhecidas antes de chutar e pegue logo qualquer par conhecido. Nos tabuleiros grandes, o método ganha do acaso." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Anagramas ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramas",
    name: "Anagramas",
    blurb: "Forme uma palavra com letras embaralhadas antes que o tempo acabe.",
    page: {
      title: "Anagramas: o jogo de formar palavras com letras",
      description:
        "Anagramas para adultos: forme palavras com letras embaralhadas enquanto o tempo corre. Como os níveis sobem e truques para resolver anagramas mais rápido.",
      h1: "Anagramas: forme uma palavra com letras embaralhadas",
      cluster: "anagramas · anagrama jogo · formar palavras com letras",
      lead:
        "Neste jogo você recebe um punhado de letras embaralhadas e procura a palavra escondida antes que o tempo acabe. Uma partida é curta, mas é difícil parar.",
      howToPlay: [
        { title: "Observe", text: "Olhe as letras embaralhadas e encontre a palavra que elas formam." },
        { title: "Digite", text: "Escreva a resposta e envie." },
        { title: "Dica", text: "Nos primeiros 50 níveis você pode pedir uma dica." },
        { title: "Seja rápido", text: "Cada palavra tem seu próprio cronômetro. Resolva quantas conseguir." },
      ],
      sections: [
        {
          id: "niveis",
          h2: "Como os níveis ficam mais difíceis",
          blocks: [
            {
              t: "table",
              head: ["Nível", "Palavras", "O que muda"],
              rows: [
                ["1–10", "Fáceis, do dia a dia", "Cerca de um minuto por palavra"],
                ["11–30", "Médias", "Menos tempo"],
                ["31–40", "Difíceis", "Menos tempo ainda"],
                ["41–50", "Difíceis", "**Letras sobrando** que não fazem parte da palavra"],
                ["51+", "Difíceis", "Letras sobrando, **sem dicas**, e no topo menos de 20 segundos"],
              ],
            },
            {
              t: "p",
              text: "A partir do nível 41 não dá para usar todas as letras visíveis, e a partir do 51 não há mais ajuda. Juntas, as duas coisas transformam um jogo de palavras tranquilo numa verdadeira prova de vocabulário contra o relógio.",
            },
            shot("Anagramas", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "resolver",
          h2: "Como achar a palavra mais rápido",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Separe as terminações", text: "Procure -ção, -mente, -ado, -eiro, -inho, -dade. Separando-as, sobra um resto curto e simples." },
                { title: "Ache grupos de letras", text: "Combinações como ch, lh, nh, rr, qu, br, tr costumam andar juntas. Teste-as no começo ou no fim da palavra." },
                { title: "Alterne", text: "Separe mentalmente vogais e consoantes e teste o padrão “consoante + vogal”: o português se apoia muito nele." },
                { title: "Fale em voz alta", text: "As letras pronunciadas em outra ordem entregam a palavra antes do que olhar fixo para elas." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Um exemplo resolvido",
              text: "**ÃONCAÇ** → separe a terminação Ç, Ã, O → sobram C, A, N → **CAN** + ÇÃO = **CANÇÃO**.",
            },
          ],
        },
        {
          id: "por-que",
          h2: "Por que os jogos de palavras divertem a mente",
          blocks: [
            {
              t: "p",
              text: "Formar palavras com letras obriga você a buscar na memória por um caminho pouco comum: não do significado para a palavra, mas de um punhado de letras para a palavra que cabe nelas. Essa busca é justamente o que torna tão gostoso o momento de achar a resposta.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Jogar com frequência deixa mais ágil a busca por combinações de letras e por palavras. É um hábito agradável, não uma terapia: segundo os estudos sobre jogos para o cérebro, os ganhos costumam ficar na tarefa treinada.",
            },
          ],
        },
      ],
      faq: [
        { q: "O que é um anagrama?", a: "Uma palavra ou frase obtida reordenando as letras de outra, usando cada letra exatamente uma vez. “Amor” e “Roma”, “saco” e “caso” são anagramas entre si." },
        { q: "Tem limite de tempo?", a: "Sim. Cada palavra tem seu próprio cronômetro: cerca de um minuto nos níveis fáceis e menos de 20 segundos nos mais altos." },
        { q: "É um gerador de anagramas?", a: "Não, é um jogo: quem forma a palavra é você. Os geradores que buscam palavras a partir de letras são outra ferramenta." },
        { q: "O jogo é grátis?", a: "Sim, é um dos jogos gratuitos do Brainura, sem anúncios." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Matemática rápida (cálculo mental) ─────────────────────────
  {
    key: "quick-math",
    slug: "calculo-mental",
    name: "Matemática rápida",
    blurb: "Cálculo mental contra o relógio: de somas simples a contas de vários passos.",
    page: {
      title: "Cálculo mental: exercícios para adultos contra o relógio",
      description:
        "Exercícios de cálculo mental para adultos: contas contra o relógio, da soma à divisão e à tabuada. Como os níveis sobem e truques para calcular rápido.",
      h1: "Cálculo mental: pratique com a “Matemática rápida”",
      cluster: "cálculo mental · exercícios de cálculo mental · jogo da tabuada",
      lead:
        "“Matemática rápida”: uma conta, várias respostas para escolher e um cronômetro. Escolha a resposta certa o mais rápido que puder: a velocidade dá pontos extras.",
      howToPlay: [
        { title: "Leia", text: "A conta aparece no alto da tela." },
        { title: "Escolha a resposta", text: "Toque na certa entre as opções." },
        { title: "Não demore", text: "A velocidade dá pontos extras por cada resposta certa." },
        { title: "Balanço", text: "No fim da rodada você vê a precisão e os pontos." },
      ],
      sections: [
        {
          id: "niveis",
          h2: "Os níveis do treino de cálculo mental",
          blocks: [
            {
              t: "table",
              head: ["Nível", "Operações", "Opções de resposta"],
              rows: [
                ["1–10", "Adição, números pequenos", "3–4"],
                ["11–30", "+ subtração", "mais conforme o nível sobe"],
                ["31–40", "+ multiplicação (a tabuada entra aqui)", "mais conforme o nível sobe"],
                ["41+", "+ divisão; no topo, números até 200", "até 6"],
              ],
            },
            {
              t: "p",
              text: "Com seis respostas já não basta estimar. O nível acompanha seus resultados, então o treino mantém você onde é preciso se concentrar, mas ainda dá para ganhar.",
            },
            shot("Matemática rápida", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "truques",
          h2: "Calcular rápido de cabeça: truques",
          blocks: [
            {
              t: "table",
              head: ["Truque", "Exemplo"],
              rows: [
                ["**Arredondar e corrigir**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Decompor o número**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Estimar primeiro**", "Com respostas para escolher, uma estimativa aproximada costuma descartar logo a maioria"],
                ["**Saber valores de referência**", "Os quadrados até 15 e os múltiplos de 25 e de 12 resolvem na hora muitas contas"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Primeiro a precisão, depois a velocidade. Uma resposta rápida mas errada custa mais do que uma certa um pouco mais lenta.",
            },
          ],
        },
        {
          id: "para-que",
          h2: "Para que um adulto precisa fazer conta de cabeça",
          blocks: [
            {
              t: "p",
              text: "Fazer conta de cabeça é uma habilidade como outra qualquer: praticar pouco e com frequência a deixa mais rápida e mais fácil. Você usa isso ao dividir a conta do restaurante, comparar preços ou conferir um número no trabalho.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Encare o treino como prática de uma habilidade útil, não como uma “revisão do cérebro”: os estudos sobre treino cerebral encontram os ganhos mais claros justamente na tarefa treinada.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "E o seu reflexo, como está?",
              text: "Faça o teste de reflexo grátis: clique assim que o quadro ficar verde.",
              button: "Fazer o teste",
            },
          ],
        },
      ],
      faq: [
        { q: "Que exercícios de cálculo mental servem para adultos?", a: "Os que se ajustam ao seu nível e trazem um pouco de pressão de tempo. A “Matemática rápida” do Brainura faz as duas coisas, e a “Cruzadinha matemática” acrescenta um desafio em que cada número precisa caber em duas contas." },
        { q: "Quais operações existem?", a: "Primeiro adição, depois subtração (a partir do nível 11), multiplicação (a partir do nível 31) e divisão (a partir do nível 41)." },
        { q: "Como aprender a fazer conta rápido de cabeça?", a: "Com prática curta todos os dias e alguns truques: arredondar e corrigir, decompor números e valores de referência como os quadrados até 15. Cuide primeiro da precisão; a velocidade vem depois." },
        { q: "Serve como jogo da tabuada?", a: "Em parte: a partir do nível 31 entram as multiplicações, e a pressão do tempo ajuda a ter a tabuada na ponta da língua. Mas o jogo mistura as quatro operações, não só a tabuada." },
        { q: "A “Matemática rápida” é grátis?", a: "Sim, é um dos jogos gratuitos do Brainura, sem anúncios." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
