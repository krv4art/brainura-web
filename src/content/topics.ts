// Разделы статей портала (PORTAL_PLAN §2 и §11 B2 в репо приложения, 28.11.2026).
//
// Адреса статей плоские: `/learn/<slug>`. Раздел — хаб на ТОМ ЖЕ маршруте `/learn/<слаг раздела>`
// (решение владельца 28.11, §9.5): страница `learn/[slug]` сначала ищет раздел, потом статью.
// 🔒 Слаг статьи не должен совпадать со слагом раздела — проверка ниже валит сборку.
//
// Раздел статьи задаётся по её ключу (`key` = английский слаг) в ARTICLE_TOPIC, а не полем в каждой
// языковой версии: язык статьи не может «уйти» в другой раздел. Ключа нет в таблице — сборка падает.
//
// Хаб раздела на языке есть, только если (1) у раздела есть название на этом языке и (2) в нём есть
// хотя бы одна статья на этом языке. Названия на языках пишутся вручную (правило локализации).

import type { Locale } from "@/lib/i18n";
import { DEFAULT_LOCALE, subdomainLocales } from "@/lib/i18n";
import { ARTICLES_ALL, isLive, type Article } from "./articles";
import { L10N } from "./l10n";
import { SPECS } from "./stock";

export type TopicKey =
  | "memory"
  | "attention"
  | "speed"
  | "reading"
  | "myths"
  | "science"
  | "training"
  | "thinking";

export interface TopicText {
  slug: string;
  /** Короткое имя — крошки, подпись карточки. */
  name: string;
  h1: string;
  title: string;
  description: string;
}

export const TOPIC_ORDER: TopicKey[] = ["memory", "attention", "thinking", "speed", "reading", "science", "myths", "training"];

export const TOPICS: Record<Locale, Partial<Record<TopicKey, TopicText>>> = {
  en: {
    memory: {
      slug: "memory",
      name: "Memory",
      h1: "Memory: how it works and how to use it better",
      title: "Memory, Explained: Articles on How Memory Works",
      description: "Working memory, short- and long-term memory, forgetting and memory techniques, explained with the research behind every claim.",
    },
    attention: {
      slug: "attention",
      name: "Attention and focus",
      h1: "Attention and focus: what helps you concentrate",
      title: "Attention and Focus, Explained",
      description: "How attention works, why multitasking costs you, and techniques for focus that research supports.",
    },
    thinking: {
      slug: "how-thinking-works",
      name: "How thinking works",
      h1: "How thinking works: biases, heuristics and intuition",
      title: "How Thinking Works: Cognitive Biases and Heuristics, Explained",
      description: "Cognitive biases, mental shortcuts and intuition: what psychology knows about how we think, with small experiments to try yourself.",
    },
    speed: {
      slug: "reaction-speed",
      name: "Reaction and processing speed",
      h1: "Reaction time and processing speed",
      title: "Reaction Time and Processing Speed, Explained",
      description: "What reaction time and processing speed are, what is normal, and what actually makes you faster.",
    },
    reading: {
      slug: "reading",
      name: "Reading and learning",
      h1: "Reading and learning: speed, comprehension, study",
      title: "Reading Speed, Comprehension and Learning, Explained",
      description: "How fast people read, whether speed reading works and how to learn more effectively, based on reading research.",
    },
    science: {
      slug: "brain-science",
      name: "Brain science",
      h1: "Brain science in plain language",
      title: "Brain Science in Plain Language",
      description: "Neuroplasticity, executive function and other ideas from cognitive science, explained without jargon.",
    },
    myths: {
      slug: "brain-myths",
      name: "Brain myths",
      h1: "Brain myths: what the research actually says",
      title: "Brain Myths Checked Against Research",
      description: "Do brain games work, do we use 10% of the brain, are there learning styles? Popular claims checked against studies.",
    },
    training: {
      slug: "brain-training",
      name: "Brain training",
      h1: "Brain training: what it can and cannot do",
      title: "Brain Training, Explained",
      description: "What brain training improves, how to build a routine and how to pick games, based on research.",
    },
  },
  ru: {
    // Пачка 1 портала (29.11): названия по ядрам статей (рабочая память, эффект Даннинга — Крюгера, метод помидора).
    memory: {
      slug: "pamyat",
      name: "Память",
      h1: "Память: как она работает и как ею лучше пользоваться",
      title: "Память человека: как она работает — статьи",
      description: "Рабочая, кратковременная и долговременная память, забывание и приёмы запоминания — простыми словами и с источниками к каждому утверждению.",
    },
    attention: {
      slug: "vnimanie",
      name: "Внимание и концентрация",
      h1: "Внимание и концентрация: что помогает сосредоточиться",
      title: "Внимание и концентрация — статьи",
      description: "Как устроено внимание, чем вредна многозадачность и какие приёмы сосредоточенности подтверждают исследования.",
    },
    thinking: {
      slug: "myshlenie",
      name: "Как устроено мышление",
      h1: "Как устроено мышление: искажения, эвристики и интуиция",
      title: "Как устроено мышление: когнитивные искажения простыми словами",
      description: "Когнитивные искажения, мысленные «короткие пути» и интуиция — что психология знает о том, как мы думаем, с маленькими экспериментами на себе.",
    },
    reading: {
      slug: "chtenie",
      name: "Чтение и обучение",
      h1: "Чтение и обучение: скорость, понимание, учёба",
      title: "Скорость чтения, понимание текста и обучение",
      description: "Сколько слов в минуту читают взрослые, работает ли скорочтение и как учиться эффективнее — по исследованиям чтения.",
    },
    myths: {
      slug: "mify-o-mozge",
      name: "Мифы о мозге",
      h1: "Мифы о мозге: что говорят исследования",
      title: "Мифы о мозге — проверка по исследованиям",
      description: "Помогают ли игры для мозга, используем ли мы 10 % мозга, есть ли стили обучения — популярные утверждения против данных исследований.",
    },
  },
  uk: {
    attention: {
      slug: "uvaha",
      name: "Увага і концентрація",
      h1: "Увага і концентрація: що допомагає зосередитися",
      title: "Увага і концентрація: як працює увага",
      description: "Як працює увага, чому багатозадачність коштує дорого і які прийоми зосередження підтримують дослідження.",
    },
    thinking: {
      slug: "myslennia",
      name: "Як влаштоване мислення",
      h1: "Як влаштоване мислення: упередження, евристики та інтуїція",
      title: "Як влаштоване мислення: когнітивні упередження й евристики",
      description: "Когнітивні упередження, розумові скорочення й інтуїція: що психологія знає про те, як ми думаємо, — з невеликими експериментами на собі.",
    },
    memory: {
      slug: "pamiat",
      name: "Пам'ять",
      h1: "Пам'ять: як вона працює і як нею краще користуватися",
      title: "Пам'ять: статті про те, як працює пам'ять",
      description: "Робоча, короткочасна й довготривала пам'ять, забування і прийоми запам'ятовування — з дослідженнями за кожним твердженням.",
    },
    reading: {
      slug: "chytannia",
      name: "Читання і навчання",
      h1: "Читання і навчання: швидкість, розуміння, навчання",
      title: "Швидкість читання, розуміння тексту і навчання",
      description: "Скільки слів за хвилину читають дорослі, чи працює швидкочитання і як навчатися ефективніше — за дослідженнями читання.",
    },
    myths: {
      slug: "mify-pro-mozok",
      name: "Міфи про мозок",
      h1: "Міфи про мозок: що кажуть дослідження",
      title: "Міфи про мозок — перевірка за дослідженнями",
      description: "Чи допомагають ігри для мозку, чи використовуємо ми 10 % мозку, чи існують стилі навчання — популярні твердження проти даних досліджень.",
    },
  },
  de: {
    // 29.11.2026: Rubriken nach den Hauptbegriffen der Artikel (Arbeitsgedächtnis, Dunning-Kruger, Pomodoro).
    memory: {
      slug: "gedaechtnis",
      name: "Gedächtnis",
      h1: "Gedächtnis: wie es funktioniert und wie man es besser nutzt",
      title: "Gedächtnis: Artikel darüber, wie unser Gedächtnis arbeitet",
      description: "Arbeitsgedächtnis, Kurz- und Langzeitgedächtnis, Vergessen und Merktechniken – verständlich erklärt, mit Quellen zu jeder Aussage.",
    },
    attention: {
      slug: "konzentration",
      name: "Aufmerksamkeit und Konzentration",
      h1: "Aufmerksamkeit und Konzentration: was beim Fokussieren hilft",
      title: "Aufmerksamkeit und Konzentration – Artikel",
      description: "Wie Aufmerksamkeit funktioniert, warum Multitasking Zeit kostet und welche Konzentrationstechniken die Forschung stützt.",
    },
    thinking: {
      slug: "denken",
      name: "Wie Denken funktioniert",
      h1: "Wie Denken funktioniert: Denkfehler, Heuristiken und Intuition",
      title: "Wie Denken funktioniert: Denkfehler einfach erklärt",
      description: "Kognitive Verzerrungen, gedankliche Abkürzungen und Intuition: Was die Psychologie über unser Denken weiß – mit kleinen Selbstversuchen.",
    },
    reading: {
      slug: "lesen",
      name: "Lesen und Lernen",
      h1: "Lesen und Lernen: Tempo, Verständnis, Lernen",
      title: "Lesegeschwindigkeit, Textverständnis und Lernen",
      description: "Wie viele Wörter pro Minute Erwachsene lesen, ob Speed Reading funktioniert und wie man wirksamer lernt – nach der Leseforschung.",
    },
    myths: {
      slug: "mythen-ueber-das-gehirn",
      name: "Mythen über das Gehirn",
      h1: "Mythen über das Gehirn: was die Forschung sagt",
      title: "Mythen über das Gehirn im Faktencheck",
      description: "Hilft Gehirnjogging wirklich, nutzen wir nur 10 % unseres Gehirns, gibt es Lerntypen? Populäre Behauptungen im Vergleich mit den Daten.",
    },
  },
  es: {
    // 30.11.2026: secciones según las frases principales de los artículos (memoria de trabajo, Dunning-Kruger, Pomodoro).
    memory: {
      slug: "memoria",
      name: "Memoria",
      h1: "Memoria: cómo funciona y cómo aprovecharla mejor",
      title: "Memoria: artículos sobre cómo funciona la memoria",
      description: "Memoria de trabajo, memoria a corto y largo plazo, olvido y técnicas para recordar, explicado con los estudios detrás de cada dato.",
    },
    attention: {
      slug: "atencion-y-concentracion",
      name: "Atención y concentración",
      h1: "Atención y concentración: qué ayuda a enfocarse",
      title: "Atención y concentración: artículos",
      description: "Cómo funciona la atención, por qué la multitarea sale cara y qué técnicas de concentración respalda la investigación.",
    },
    thinking: {
      slug: "como-pensamos",
      name: "Cómo pensamos",
      h1: "Cómo pensamos: sesgos, heurísticos e intuición",
      title: "Cómo pensamos: sesgos cognitivos explicados",
      description: "Sesgos cognitivos, atajos mentales e intuición: lo que la psicología sabe sobre cómo pensamos, con pequeños experimentos para probar tú mismo.",
    },
    reading: {
      slug: "lectura",
      name: "Lectura y aprendizaje",
      h1: "Lectura y aprendizaje: velocidad, comprensión y estudio",
      title: "Velocidad lectora, comprensión y aprendizaje",
      description: "Cuántas palabras por minuto lee un adulto, si funciona la lectura rápida y cómo estudiar mejor, según la investigación sobre la lectura.",
    },
    myths: {
      slug: "mitos-sobre-el-cerebro",
      name: "Mitos sobre el cerebro",
      h1: "Mitos sobre el cerebro: lo que dice la ciencia",
      title: "Mitos sobre el cerebro, contrastados con la ciencia",
      description: "¿Sirven los juegos mentales, usamos solo el 10 % del cerebro, existen los estilos de aprendizaje? Creencias populares frente a los datos.",
    },
  },
  pt: {
    // 30.11.2026: seções pelas frases principais dos artigos (memória de trabalho, Dunning-Kruger, Pomodoro).
    memory: {
      slug: "memoria",
      name: "Memória",
      h1: "Memória: como funciona e como aproveitá-la melhor",
      title: "Memória: artigos sobre como a memória funciona",
      description: "Memória de trabalho, memória de curto e de longo prazo, esquecimento e técnicas para lembrar, explicados com os estudos por trás de cada dado.",
    },
    attention: {
      slug: "atencao-e-concentracao",
      name: "Atenção e concentração",
      h1: "Atenção e concentração: o que ajuda a manter o foco",
      title: "Atenção e concentração: artigos",
      description: "Como a atenção funciona, por que fazer várias coisas ao mesmo tempo sai caro e quais técnicas de concentração a pesquisa apoia.",
    },
    thinking: {
      slug: "como-pensamos",
      name: "Como pensamos",
      h1: "Como pensamos: vieses, atalhos mentais e intuição",
      title: "Como pensamos: vieses cognitivos explicados",
      description: "Vieses cognitivos, atalhos mentais e intuição: o que a psicologia sabe sobre como pensamos, com pequenos experimentos para você testar.",
    },
    reading: {
      slug: "leitura",
      name: "Leitura e aprendizagem",
      h1: "Leitura e aprendizagem: velocidade, compreensão e estudo",
      title: "Velocidade de leitura, compreensão e aprendizagem",
      description: "Quantas palavras por minuto um adulto lê, se a leitura dinâmica funciona e como estudar melhor, segundo a pesquisa sobre leitura.",
    },
    myths: {
      slug: "mitos-sobre-o-cerebro",
      name: "Mitos sobre o cérebro",
      h1: "Mitos sobre o cérebro: o que diz a ciência",
      title: "Mitos sobre o cérebro, confrontados com a ciência",
      description: "Jogos para o cérebro funcionam, usamos só 10% do cérebro, existem estilos de aprendizagem? Crenças populares diante dos dados.",
    },
  },
  it: {
    // 30.11.2026: rubriche secondo le chiavi principali degli articoli (memoria di lavoro, Dunning-Kruger, pomodoro).
    memory: {
      slug: "memoria",
      name: "Memoria",
      h1: "Memoria: come funziona e come usarla meglio",
      title: "Memoria: articoli su come funziona la nostra memoria",
      description: "Memoria di lavoro, a breve e a lungo termine, oblio e tecniche per ricordare, spiegati in modo chiaro, con le fonti di ogni affermazione.",
    },
    attention: {
      slug: "concentrazione",
      name: "Attenzione e concentrazione",
      h1: "Attenzione e concentrazione: cosa aiuta a restare concentrati",
      title: "Attenzione e concentrazione: articoli",
      description: "Come funziona l'attenzione, perché il multitasking fa perdere tempo e quali tecniche di concentrazione sono sostenute dalla ricerca.",
    },
    thinking: {
      slug: "come-funziona-il-pensiero",
      name: "Come funziona il pensiero",
      h1: "Come funziona il pensiero: bias cognitivi, euristiche e intuizione",
      title: "Come funziona il pensiero: i bias cognitivi spiegati",
      description: "Bias cognitivi, scorciatoie mentali e intuizione: cosa sa la psicologia del nostro modo di pensare, con piccoli esperimenti da fare su di sé.",
    },
    reading: {
      slug: "lettura",
      name: "Lettura e studio",
      h1: "Lettura e studio: velocità, comprensione, apprendimento",
      title: "Velocità di lettura, comprensione e studio",
      description: "Quante parole al minuto legge un adulto, se la lettura veloce funziona e come studiare in modo più efficace, secondo la ricerca sulla lettura.",
    },
    myths: {
      slug: "miti-sul-cervello",
      name: "Miti sul cervello",
      h1: "Miti sul cervello: cosa dice la ricerca",
      title: "Miti sul cervello alla prova dei fatti",
      description: "I giochi per la mente aiutano davvero, usiamo solo il 10% del cervello, esistono gli stili di apprendimento? Affermazioni popolari messe a confronto con i dati.",
    },
  },
  fr: {
    // 02.12.2026 : rubriques d'après les mots-clés principaux des articles (mémoire de travail, Dunning-Kruger, Pomodoro).
    memory: {
      slug: "memoire",
      name: "Mémoire",
      h1: "Mémoire : comment elle fonctionne et comment mieux s'en servir",
      title: "Mémoire : articles sur le fonctionnement de la mémoire",
      description: "Mémoire de travail, à court et à long terme, oubli et techniques de mémorisation, expliqués simplement, avec la source de chaque affirmation.",
    },
    attention: {
      slug: "concentration",
      name: "Attention et concentration",
      h1: "Attention et concentration : ce qui aide vraiment à rester concentré",
      title: "Attention et concentration : articles",
      description: "Comment fonctionne l'attention, pourquoi le multitâche fait perdre du temps et quelles techniques de concentration la recherche soutient.",
    },
    thinking: {
      slug: "comment-fonctionne-la-pensee",
      name: "Comment fonctionne la pensée",
      h1: "Comment fonctionne la pensée : biais cognitifs, heuristiques et intuition",
      title: "Comment fonctionne la pensée : les biais cognitifs expliqués",
      description: "Biais cognitifs, raccourcis mentaux et intuition : ce que la psychologie sait de notre façon de penser, avec de petites expériences à faire sur soi.",
    },
    reading: {
      slug: "lecture",
      name: "Lecture et apprentissage",
      h1: "Lecture et apprentissage : vitesse, compréhension, mémorisation",
      title: "Vitesse de lecture, compréhension et apprentissage",
      description: "Combien de mots par minute lit un adulte, si la lecture rapide fonctionne et comment apprendre plus efficacement, d'après la recherche sur la lecture.",
    },
    myths: {
      slug: "idees-recues-sur-le-cerveau",
      name: "Idées reçues sur le cerveau",
      h1: "Idées reçues sur le cerveau : ce que dit la recherche",
      title: "Idées reçues sur le cerveau à l'épreuve des faits",
      description: "Les jeux cérébraux aident-ils vraiment, n'utilise-t-on que 10 % du cerveau, les styles d'apprentissage existent-ils ? Des affirmations populaires confrontées aux données.",
    },
  },
  pl: {
    // 02.12.2026: działy według głównych fraz artykułów (pamięć robocza, Dunning-Kruger, pomodoro).
    memory: {
      slug: "pamiec",
      name: "Pamięć",
      h1: "Pamięć: jak działa i jak z niej lepiej korzystać",
      title: "Pamięć: artykuły o tym, jak działa nasza pamięć",
      description: "Pamięć robocza, krótkotrwała i długotrwała, zapominanie i techniki zapamiętywania — przystępnie, ze źródłem przy każdym twierdzeniu.",
    },
    attention: {
      slug: "koncentracja",
      name: "Uwaga i koncentracja",
      h1: "Uwaga i koncentracja: co naprawdę pomaga się skupić",
      title: "Uwaga i koncentracja: artykuły",
      description: "Jak działa uwaga, dlaczego wielozadaniowość kradnie czas i które techniki koncentracji mają poparcie w badaniach.",
    },
    thinking: {
      slug: "jak-dziala-myslenie",
      name: "Jak działa myślenie",
      h1: "Jak działa myślenie: błędy poznawcze, heurystyki i intuicja",
      title: "Jak działa myślenie: błędy poznawcze wyjaśnione",
      description: "Błędy poznawcze, skróty myślowe i intuicja: co psychologia wie o naszym myśleniu, z małymi eksperymentami do zrobienia na sobie.",
    },
    reading: {
      slug: "czytanie",
      name: "Czytanie i nauka",
      h1: "Czytanie i nauka: tempo, rozumienie, zapamiętywanie",
      title: "Szybkość czytania, rozumienie i nauka",
      description: "Ile słów na minutę czyta dorosły, czy szybkie czytanie działa i jak uczyć się skuteczniej — według badań nad czytaniem.",
    },
    myths: {
      slug: "mity-o-mozgu",
      name: "Mity o mózgu",
      h1: "Mity o mózgu: co mówią badania",
      title: "Mity o mózgu w zderzeniu z faktami",
      description: "Czy gry logiczne pomagają, czy używamy tylko 10% mózgu, czy istnieją style uczenia się? Popularne twierdzenia kontra dane.",
    },
  },
  nl: {
    // 02.12.2026: rubrieken op basis van de hoofdzoektermen van de artikelen (werkgeheugen, Dunning-Kruger, pomodoro).
    memory: {
      slug: "geheugen",
      name: "Geheugen",
      h1: "Geheugen: hoe het werkt en hoe je het beter gebruikt",
      title: "Geheugen: artikelen over hoe ons geheugen werkt",
      description: "Werkgeheugen, kortetermijn- en langetermijngeheugen, vergeten en onthoudtechnieken, helder uitgelegd en met een bron bij elke bewering.",
    },
    attention: {
      slug: "concentratie",
      name: "Aandacht en concentratie",
      h1: "Aandacht en concentratie: wat echt helpt om je te focussen",
      title: "Aandacht en concentratie: artikelen",
      description: "Hoe aandacht werkt, waarom multitasken tijd kost en welke concentratietechnieken door onderzoek worden gesteund.",
    },
    thinking: {
      slug: "hoe-denken-werkt",
      name: "Hoe denken werkt",
      h1: "Hoe denken werkt: denkfouten, vuistregels en intuïtie",
      title: "Hoe denken werkt: cognitieve biases uitgelegd",
      description: "Denkfouten, mentale shortcuts en intuïtie: wat de psychologie weet over hoe we denken, met kleine experimenten om zelf te doen.",
    },
    reading: {
      slug: "lezen",
      name: "Lezen en leren",
      h1: "Lezen en leren: tempo, begrip, onthouden",
      title: "Leessnelheid, begrip en leren",
      description: "Hoeveel woorden per minuut een volwassene leest, of snellezen werkt en hoe je slimmer leert, volgens het onderzoek naar lezen.",
    },
    myths: {
      slug: "mythes-over-het-brein",
      name: "Mythes over het brein",
      h1: "Mythes over het brein: wat het onderzoek zegt",
      title: "Mythes over het brein getoetst aan de feiten",
      description: "Helpen denkspelletjes echt, gebruiken we maar 10% van ons brein, bestaan leerstijlen? Populaire beweringen naast de data gelegd.",
    },
  },
  ja: {
    // 02.12.2026: ルブリカ — по главным ключам статей (ワーキングメモリ, ダニングクルーガー効果, ポモドーロ, 速読).
    memory: {
      slug: "kioku",
      name: "記憶",
      h1: "記憶のしくみと、上手な使い方",
      title: "記憶についての記事",
      description: "ワーキングメモリ、短期記憶と長期記憶、忘れるしくみと覚え方。すべての説明に出典を添えて、わかりやすく解説します。記憶力テストもあります。",
    },
    attention: {
      slug: "shuchuryoku",
      name: "注意と集中力",
      h1: "注意と集中力：本当に集中に役立つこと",
      title: "注意と集中力についての記事",
      description: "注意のしくみ、マルチタスクで時間を失う理由、研究で裏づけのある集中のテクニック。ポモドーロ・テクニックから、注意力を試すテストまで。",
    },
    thinking: {
      slug: "shiko-no-shikumi",
      name: "思考のしくみ",
      h1: "思考のしくみ：認知バイアス、ヒューリスティック、直感",
      title: "思考のしくみと認知バイアス",
      description: "考え方のくせ、頭の近道、直感について心理学がわかっていること。ダニングクルーガー効果など、自分で試せる小さな実験つきで解説します。",
    },
    reading: {
      slug: "dokusho",
      name: "読書と学び",
      h1: "読書と学び：速さ、理解、記憶",
      title: "読書と学びについての記事",
      description: "速読は本当に効果があるのか、どう学べば身につくのか。目の動きや理解についての読書の研究にもとづいて、わかりやすく解説します。",
    },
    myths: {
      slug: "nou-no-shinwa",
      name: "脳の神話",
      h1: "脳の神話：研究は何を示しているか",
      title: "脳にまつわる俗説を事実で確かめる",
      description: "脳トレは本当に効くのか、脳は10%しか使われていないのか、学習スタイルはあるのか。よく聞く説をデータと照らし合わせます。",
    },
  },
  tr: {
    // 02.12.2026: rubrikler makalelerin ana anahtar kelimelerine göre (çalışma belleği, Dunning-Kruger etkisi, pomodoro, hızlı okuma).
    memory: {
      slug: "hafiza",
      name: "Hafıza",
      h1: "Hafıza: nasıl çalışır ve nasıl daha iyi kullanılır",
      title: "Hafıza: belleğin nasıl çalıştığına dair makaleler",
      description: "Çalışma belleği, kısa ve uzun süreli bellek, unutma ve ezberleme teknikleri: her iddianın kaynağıyla birlikte, anlaşılır bir dille.",
    },
    attention: {
      slug: "dikkat",
      name: "Dikkat ve odaklanma",
      h1: "Dikkat ve odaklanma: gerçekten işe yarayanlar",
      title: "Dikkat ve odaklanma üzerine makaleler",
      description: "Dikkatin nasıl çalıştığı, aynı anda birden fazla işin neden zaman kaybettirdiği ve araştırmaların desteklediği odaklanma teknikleri.",
    },
    thinking: {
      slug: "dusunme",
      name: "Düşünme nasıl işler",
      h1: "Düşünme nasıl işler: bilişsel yanlılıklar, kestirmeler, sezgi",
      title: "Düşünme nasıl işler: bilişsel yanlılıklar",
      description: "Düşünme hataları, zihinsel kestirmeler ve sezgi hakkında psikolojinin bildikleri; kendin deneyebileceğin küçük deneylerle birlikte.",
    },
    reading: {
      slug: "okuma",
      name: "Okuma ve öğrenme",
      h1: "Okuma ve öğrenme: hız, anlama, akılda tutma",
      title: "Okuma hızı, anlama ve öğrenme",
      description: "Bir yetişkin dakikada kaç kelime okur, hızlı okuma işe yarar mı, nasıl daha akıllıca öğrenilir: okuma araştırmalarına göre.",
    },
    myths: {
      slug: "beyin-efsaneleri",
      name: "Beyin efsaneleri",
      h1: "Beyin efsaneleri: araştırmalar ne diyor",
      title: "Beyin hakkındaki efsaneler ve gerçekler",
      description: "Zeka oyunları gerçekten işe yarar mı, beynimizin yalnızca %10'unu mu kullanıyoruz, öğrenme stilleri var mı? Popüler iddialar verilerle karşılaştırılıyor.",
    },
  },
  cs: {
    // 02.12.2026: rubriky podle hlavních klíčových slov článků (pracovní paměť, Dunning-Krugerův efekt, pomodoro, rychločtení).
    memory: {
      slug: "pamet",
      name: "Paměť",
      h1: "Paměť: jak funguje a jak ji lépe využívat",
      title: "Paměť: články o tom, jak funguje",
      description: "Pracovní, krátkodobá a dlouhodobá paměť, zapomínání a techniky zapamatování: srozumitelně a s výzkumem u každého tvrzení.",
    },
    attention: {
      slug: "pozornost",
      name: "Pozornost a soustředění",
      h1: "Pozornost a soustředění: co opravdu pomáhá",
      title: "Pozornost a soustředění: články",
      description: "Jak funguje pozornost, proč multitasking stojí čas a které techniky soustředění podporuje výzkum. Od pomodora po test pozornosti.",
    },
    thinking: {
      slug: "jak-myslime",
      name: "Jak myslíme",
      h1: "Jak myslíme: kognitivní zkreslení, zkratky a intuice",
      title: "Jak myslíme: kognitivní zkreslení",
      description: "Chyby v myšlení, mentální zkratky a intuice: co o nich ví psychologie, s malými pokusy, které si můžete vyzkoušet sami.",
    },
    reading: {
      slug: "cteni",
      name: "Čtení a učení",
      h1: "Čtení a učení: rychlost, porozumění, zapamatování",
      title: "Čtení, porozumění a učení",
      description: "Funguje rychločtení, jak se oči pohybují po řádku a jak se učit chytřeji: podle toho, co ví výzkum čtení.",
    },
    myths: {
      slug: "myty-o-mozku",
      name: "Mýty o mozku",
      h1: "Mýty o mozku: co říká výzkum",
      title: "Mýty o mozku ve světle faktů",
      description: "Pomáhají logické hry, používáme jen 10 % mozku, existují styly učení? Populární tvrzení porovnaná s daty.",
    },
  },
  sv: {
    // 02.12.2026: rubriker efter artiklarnas huvudsökord (arbetsminne, Dunning-Kruger-effekten, pomodoro, speed reading).
    memory: {
      slug: "minne",
      name: "Minne",
      h1: "Minne: hur det fungerar och hur du använder det bättre",
      title: "Minne: artiklar om hur minnet fungerar",
      description: "Arbetsminne, korttids- och långtidsminne, glömska och minnestekniker, lättläst förklarat och med forskning bakom varje påstående.",
    },
    attention: {
      slug: "koncentration",
      name: "Uppmärksamhet och koncentration",
      h1: "Uppmärksamhet och koncentration: det som faktiskt hjälper",
      title: "Uppmärksamhet och koncentration: artiklar",
      description: "Hur uppmärksamhet fungerar, varför multitasking kostar tid och vilka koncentrationstekniker forskningen stöder.",
    },
    thinking: {
      slug: "hur-vi-tanker",
      name: "Hur vi tänker",
      h1: "Hur vi tänker: kognitiva fel, tumregler och intuition",
      title: "Hur vi tänker: kognitiva bias förklarade",
      description: "Tankefel, mentala genvägar och intuition: vad psykologin vet, med små experiment som du kan göra själv.",
    },
    reading: {
      slug: "lasning",
      name: "Läsning och lärande",
      h1: "Läsning och lärande: tempo, förståelse, minne",
      title: "Läshastighet, förståelse och lärande",
      description: "Hur många ord per minut en vuxen läser, om speed reading fungerar och hur du lär dig smartare, enligt läsforskningen.",
    },
    myths: {
      slug: "myter-om-hjarnan",
      name: "Myter om hjärnan",
      h1: "Myter om hjärnan: vad forskningen säger",
      title: "Myter om hjärnan granskade mot fakta",
      description: "Hjälper hjärngympa, använder vi bara 10 % av hjärnan, finns inlärningsstilar? Populära påståenden jämförda med data.",
    },
  },
  ro: {
    // 02.12.2026: rubrici după cuvintele-cheie principale ale articolelor (memoria de lucru, efectul Dunning-Kruger, pomodoro, citire rapidă).
    memory: {
      slug: "memorie",
      name: "Memorie",
      h1: "Memoria: cum funcționează și cum o folosiți mai bine",
      title: "Memoria: articole despre cum funcționează",
      description: "Memoria de lucru, de scurtă și de lungă durată, uitarea și tehnicile de memorare, explicate clar, cu cercetarea din spatele fiecărei afirmații.",
    },
    attention: {
      slug: "atentie",
      name: "Atenție și concentrare",
      h1: "Atenție și concentrare: ce ajută cu adevărat",
      title: "Atenție și concentrare: articole",
      description: "Cum funcționează atenția, de ce multitaskingul costă timp și ce tehnici de concentrare sunt susținute de cercetare.",
    },
    thinking: {
      slug: "cum-gandim",
      name: "Cum gândim",
      h1: "Cum gândim: erori cognitive, scurtături și intuiție",
      title: "Cum gândim: erorile cognitive explicate",
      description: "Erori de gândire, scurtături mentale și intuiție: ce știe psihologia, cu mici experimente pe care le puteți încerca acasă.",
    },
    reading: {
      slug: "citire",
      name: "Citire și învățare",
      h1: "Citire și învățare: viteză, înțelegere, memorare",
      title: "Citire rapidă, înțelegere și învățare",
      description: "Funcționează citirea rapidă, cum se mișcă ochii pe rând și cum să învățați mai inteligent: după cercetarea despre citire.",
    },
    myths: {
      slug: "mituri-despre-creier",
      name: "Mituri despre creier",
      h1: "Mituri despre creier: ce spune cercetarea",
      title: "Mituri despre creier puse față în față cu datele",
      description: "Ajută jocurile pentru minte, folosim doar 10% din creier, există stiluri de învățare? Afirmații populare comparate cu datele.",
    },
  },
  hu: {
    // 03.12.2026: rovatok a cikkek fő kulcsszavai szerint (munkamemória, Dunning-Kruger-hatás, Pomodoro, gyorsolvasás).
    memory: {
      slug: "memoria",
      name: "Memória",
      h1: "A memória: hogyan működik, és hogyan használhatja jobban",
      title: "A memória: cikkek a működéséről",
      description: "Munkamemória, rövid és hosszú távú memória, felejtés és emlékezeti technikák, érthetően, minden állítás mögött a kutatással.",
    },
    attention: {
      slug: "figyelem",
      name: "Figyelem és koncentráció",
      h1: "Figyelem és koncentráció: mi segít valóban",
      title: "Figyelem és koncentráció: cikkek",
      description: "Hogyan működik a figyelem, miért kerül időbe a multitasking, és mely koncentrációs technikákat támaszt alá a kutatás.",
    },
    thinking: {
      slug: "hogyan-gondolkodunk",
      name: "Hogyan gondolkodunk",
      h1: "Hogyan gondolkodunk: torzítások, gyorsítások és intuíció",
      title: "Hogyan gondolkodunk: a kognitív torzítások",
      description: "Gondolkodási hibák, mentális gyorsítások és intuíció: amit a pszichológia tud, kis kísérletekkel, amelyeket otthon is kipróbálhat.",
    },
    reading: {
      slug: "olvasas",
      name: "Olvasás és tanulás",
      h1: "Olvasás és tanulás: sebesség, megértés, megjegyzés",
      title: "Gyorsolvasás, megértés és tanulás",
      description: "Működik-e a gyorsolvasás, hogyan mozog a szem a sorokon, és hogyan tanulhat okosabban: az olvasáskutatás alapján.",
    },
    myths: {
      slug: "agymitoszok",
      name: "Agymítoszok",
      h1: "Agymítoszok: mit mond a kutatás",
      title: "Agymítoszok az adatokkal szemben",
      description: "Segítenek a logikai játékok, csak az agyunk 10%-át használjuk, léteznek tanulási stílusok? Népszerű állítások az adatok tükrében.",
    },
  },
  el: {
    // 03.12.2026: ενότητες κατά τις κύριες λέξεις-κλειδιά των άρθρων (μνήμη εργασίας, Dunning-Kruger, Pomodoro, ταχεία ανάγνωση).
    memory: {
      slug: "mnimi",
      name: "Μνήμη",
      h1: "Η μνήμη: πώς λειτουργεί και πώς να τη χρησιμοποιείτε καλύτερα",
      title: "Η μνήμη: άρθρα για το πώς λειτουργεί",
      description: "Μνήμη εργασίας, βραχυπρόθεσμη και μακροπρόθεσμη μνήμη, λήθη και τεχνικές απομνημόνευσης, με απλά λόγια και την έρευνα πίσω από κάθε ισχυρισμό.",
    },
    attention: {
      slug: "prosochi",
      name: "Προσοχή και συγκέντρωση",
      h1: "Προσοχή και συγκέντρωση: τι βοηθά πραγματικά",
      title: "Προσοχή και συγκέντρωση: άρθρα",
      description: "Πώς λειτουργεί η προσοχή, γιατί η ταυτόχρονη εκτέλεση πολλών εργασιών κοστίζει χρόνο και ποιες τεχνικές συγκέντρωσης στηρίζει η έρευνα.",
    },
    thinking: {
      slug: "pos-skeftomaste",
      name: "Πώς σκεφτόμαστε",
      h1: "Πώς σκεφτόμαστε: προκαταλήψεις, συντομεύσεις και διαίσθηση",
      title: "Πώς σκεφτόμαστε: οι γνωστικές προκαταλήψεις",
      description: "Λάθη σκέψης, νοητικές συντομεύσεις και διαίσθηση: τι γνωρίζει η ψυχολογία, με μικρά πειράματα που μπορείτε να δοκιμάσετε στο σπίτι.",
    },
    reading: {
      slug: "anagnosi",
      name: "Ανάγνωση και μάθηση",
      h1: "Ανάγνωση και μάθηση: ταχύτητα, κατανόηση, απομνημόνευση",
      title: "Ταχεία ανάγνωση, κατανόηση και μάθηση",
      description: "Λειτουργεί η ταχεία ανάγνωση, πώς κινούνται τα μάτια στις γραμμές και πώς να μαθαίνετε πιο έξυπνα: με βάση την έρευνα για την ανάγνωση.",
    },
    myths: {
      slug: "mythoi-gia-ton-egkefalo",
      name: "Μύθοι για τον εγκέφαλο",
      h1: "Μύθοι για τον εγκέφαλο: τι λέει η έρευνα",
      title: "Μύθοι για τον εγκέφαλο απέναντι στα δεδομένα",
      description: "Βοηθούν τα παιχνίδια λογικής, χρησιμοποιούμε μόνο το 10% του εγκεφάλου, υπάρχουν μαθησιακά στυλ; Δημοφιλείς ισχυρισμοί απέναντι στα δεδομένα.",
    },
  },
  id: {
    // 03.12.2026: rubrik menurut kata kunci utama artikel (memori kerja, Dunning-Kruger, Pomodoro, membaca cepat).
    memory: {
      slug: "daya-ingat",
      name: "Daya ingat",
      h1: "Daya ingat: cara kerjanya dan cara memakainya lebih baik",
      title: "Daya ingat: artikel tentang cara kerjanya",
      description: "Memori kerja, memori jangka pendek dan jangka panjang, lupa, dan teknik menghafal, dengan bahasa sederhana dan penelitian di balik setiap klaim.",
    },
    attention: {
      slug: "perhatian",
      name: "Perhatian dan konsentrasi",
      h1: "Perhatian dan konsentrasi: apa yang benar-benar membantu",
      title: "Perhatian dan konsentrasi: artikel",
      description: "Cara kerja perhatian, mengapa mengerjakan banyak hal sekaligus membuang waktu, dan teknik konsentrasi mana yang didukung penelitian.",
    },
    thinking: {
      slug: "cara-berpikir",
      name: "Cara kita berpikir",
      h1: "Cara kita berpikir: bias, jalan pintas, dan intuisi",
      title: "Cara kita berpikir: bias kognitif",
      description: "Kesalahan berpikir, jalan pintas mental, dan intuisi: apa yang diketahui psikologi, dengan eksperimen kecil yang bisa Anda coba di rumah.",
    },
    reading: {
      slug: "membaca",
      name: "Membaca dan belajar",
      h1: "Membaca dan belajar: kecepatan, pemahaman, mengingat",
      title: "Membaca cepat, pemahaman, dan belajar",
      description: "Apakah membaca cepat berhasil, bagaimana mata bergerak di sepanjang baris, dan cara belajar lebih cerdas: berdasarkan penelitian tentang membaca.",
    },
    myths: {
      slug: "mitos-otak",
      name: "Mitos tentang otak",
      h1: "Mitos tentang otak: apa kata penelitian",
      title: "Mitos tentang otak dibandingkan dengan data",
      description: "Apakah game asah otak membantu, benarkah kita hanya memakai 10% otak, adakah gaya belajar? Klaim populer dibandingkan dengan data.",
    },
  },
  vi: {
    // 03.12.2026: chuyên mục theo từ khóa chính của bài viết (trí nhớ làm việc, Dunning-Kruger, Pomodoro, đọc nhanh).
    memory: {
      slug: "tri-nho",
      name: "Trí nhớ",
      h1: "Trí nhớ: cách hoạt động và cách dùng tốt hơn",
      title: "Trí nhớ: bài viết về cách hoạt động",
      description: "Trí nhớ làm việc, trí nhớ ngắn hạn và dài hạn, quên và kỹ thuật ghi nhớ, giải thích dễ hiểu, có nghiên cứu cho từng nhận định.",
    },
    attention: {
      slug: "tap-trung",
      name: "Chú ý và tập trung",
      h1: "Chú ý và tập trung: điều gì thật sự giúp ích",
      title: "Chú ý và tập trung: bài viết",
      description: "Sự chú ý hoạt động ra sao, vì sao làm nhiều việc cùng lúc tốn thời gian, và kỹ thuật tập trung nào được nghiên cứu ủng hộ.",
    },
    thinking: {
      slug: "tu-duy",
      name: "Cách chúng ta suy nghĩ",
      h1: "Cách chúng ta suy nghĩ: thiên kiến, lối tắt và trực giác",
      title: "Cách chúng ta suy nghĩ: thiên kiến nhận thức",
      description: "Lỗi tư duy, lối tắt trong suy nghĩ và trực giác: tâm lý học biết gì, kèm thí nghiệm nhỏ bạn có thể tự thử ở nhà.",
    },
    reading: {
      slug: "doc",
      name: "Đọc và học",
      h1: "Đọc và học: tốc độ, hiểu bài, ghi nhớ",
      title: "Đọc nhanh, hiểu bài và việc học",
      description: "Đọc nhanh có hiệu quả không, mắt di chuyển trên dòng chữ ra sao, và cách học thông minh hơn: dựa trên nghiên cứu về việc đọc.",
    },
    myths: {
      slug: "lam-tuong-ve-nao",
      name: "Lầm tưởng về não bộ",
      h1: "Lầm tưởng về não bộ: nghiên cứu nói gì",
      title: "Lầm tưởng về não bộ so với dữ liệu",
      description: "Game trí tuệ có giúp ích không, có thật ta chỉ dùng 10% bộ não, có tồn tại phong cách học tập không? Các quan niệm phổ biến đối chiếu với dữ liệu.",
    },
  },
  da: {
    // 03.12.2026: rubrikker efter artiklernes hovedsøgeord (arbejdshukommelse, Dunning-Kruger-effekten, Pomodoro-teknikken, hurtiglæsning).
    memory: {
      slug: "hukommelse",
      name: "Hukommelse",
      h1: "Hukommelse: hvordan den virker, og hvordan du bruger den bedre",
      title: "Hukommelse: artikler om, hvordan hukommelsen virker",
      description: "Arbejdshukommelse, korttids- og langtidshukommelse, glemsel og husketeknikker, letlæst forklaret og med forskning bag hver påstand.",
    },
    attention: {
      slug: "koncentration",
      name: "Opmærksomhed og koncentration",
      h1: "Opmærksomhed og koncentration: det, der faktisk hjælper",
      title: "Opmærksomhed og koncentration: artikler",
      description: "Hvordan opmærksomhed virker, hvorfor multitasking koster tid, og hvilke koncentrationsteknikker forskningen bakker op om.",
    },
    thinking: {
      slug: "hvordan-vi-taenker",
      name: "Hvordan vi tænker",
      h1: "Hvordan vi tænker: tankefejl, tommelfingerregler og intuition",
      title: "Hvordan vi tænker: kognitive bias forklaret",
      description: "Tankefejl, mentale genveje og intuition: hvad psykologien ved, med små eksperimenter, du selv kan lave.",
    },
    reading: {
      slug: "laesning",
      name: "Læsning og læring",
      h1: "Læsning og læring: tempo, forståelse, hukommelse",
      title: "Hurtiglæsning, forståelse og læring",
      description: "Virker hurtiglæsning, hvordan bevæger øjnene sig hen over linjen, og hvordan lærer man smartere, ifølge læseforskningen.",
    },
    myths: {
      slug: "myter-om-hjernen",
      name: "Myter om hjernen",
      h1: "Myter om hjernen: hvad forskningen siger",
      title: "Myter om hjernen holdt op mod fakta",
      description: "Hjælper hjernetræning, bruger vi kun 10 % af hjernen, findes der læringsstile? Populære påstande holdt op mod data.",
    },
  },
  nb: {
    // 03.12.2026: rubrikker etter artiklenes hovedsøkeord (arbeidsminne, Dunning-Kruger-effekten, Pomodoro-teknikken, hurtiglesing).
    memory: {
      slug: "hukommelse",
      name: "Hukommelse",
      h1: "Hukommelse: hvordan den virker, og hvordan du bruker den bedre",
      title: "Hukommelse: artikler om hvordan hukommelsen virker",
      description: "Arbeidsminne, korttids- og langtidshukommelse, glemsel og husketeknikker, lettlest forklart og med forskning bak hver påstand.",
    },
    attention: {
      slug: "konsentrasjon",
      name: "Oppmerksomhet og konsentrasjon",
      h1: "Oppmerksomhet og konsentrasjon: det som faktisk hjelper",
      title: "Oppmerksomhet og konsentrasjon: artikler",
      description: "Hvordan oppmerksomheten virker, hvorfor multitasking koster tid, og hvilke konsentrasjonsteknikker forskningen støtter.",
    },
    thinking: {
      slug: "hvordan-vi-tenker",
      name: "Hvordan vi tenker",
      h1: "Hvordan vi tenker: tankefeil, tommelfingerregler og intuisjon",
      title: "Hvordan vi tenker: kognitive skjevheter forklart",
      description: "Tankefeil, mentale snarveier og intuisjon: hva psykologien vet, med små eksperimenter du kan gjøre selv.",
    },
    reading: {
      slug: "lesing",
      name: "Lesing og læring",
      h1: "Lesing og læring: tempo, forståelse, hukommelse",
      title: "Hurtiglesing, forståelse og læring",
      description: "Virker hurtiglesing, hvordan beveger øynene seg over linjen, og hvordan lærer man smartere, ifølge leseforskningen.",
    },
    myths: {
      slug: "myter-om-hjernen",
      name: "Myter om hjernen",
      h1: "Myter om hjernen: hva forskningen sier",
      title: "Myter om hjernen holdt opp mot fakta",
      description: "Hjelper hjernetrim, bruker vi bare 10 % av hjernen, finnes det læringsstiler? Populære påstander holdt opp mot data.",
    },
  },
  fi: {
    // 03.12.2026: rubriikit artikkelien pääavainsanojen mukaan (työmuisti, Dunning–Kruger-efekti, pomodoro-tekniikka, pikaluku).
    memory: {
      slug: "muisti",
      name: "Muisti",
      h1: "Muisti: miten se toimii ja miten käytät sitä paremmin",
      title: "Muisti: artikkelit muistin toiminnasta",
      description: "Työmuisti, lyhyt- ja pitkäkestoinen muisti, unohtaminen ja muistitekniikat selkeästi selitettynä, jokaisen väitteen takana tutkimus.",
    },
    attention: {
      slug: "keskittyminen",
      name: "Tarkkaavaisuus ja keskittyminen",
      h1: "Tarkkaavaisuus ja keskittyminen: mikä oikeasti auttaa",
      title: "Tarkkaavaisuus ja keskittyminen: artikkelit",
      description: "Miten tarkkaavaisuus toimii, miksi moniajo vie aikaa ja mitkä keskittymiskeinot tutkimus tukee.",
    },
    thinking: {
      slug: "ajattelu",
      name: "Miten ajattelemme",
      h1: "Miten ajattelemme: ajatusvinoumat, nyrkkisäännöt ja intuitio",
      title: "Miten ajattelemme: kognitiiviset vinoumat selitettynä",
      description: "Ajatusvinoumat, mielen oikopolut ja intuitio: mitä psykologia tietää, ja pieniä kokeita, jotka voit tehdä itse.",
    },
    reading: {
      slug: "lukeminen",
      name: "Lukeminen ja oppiminen",
      h1: "Lukeminen ja oppiminen: nopeus, ymmärrys, muisti",
      title: "Pikaluku, lukunopeus ja oppiminen",
      description: "Toimiiko pikaluku, mikä on keskimääräinen lukunopeus ja miten oppii fiksummin – lukemisen tutkimuksen mukaan.",
    },
    myths: {
      slug: "aivomyytit",
      name: "Aivomyytit",
      h1: "Aivomyytit: mitä tutkimus sanoo",
      title: "Aivomyytit tutkimuksen valossa",
      description: "Auttaako aivojumppa, käytämmekö vain 10 % aivoistamme, onko oppimistyylejä? Suositut väitteet tutkimuksen valossa.",
    },
  },
  sk: {
    // 03.12.2026: rubriky podľa hlavných kľúčových slov článkov (pracovná pamäť, Dunningov-Krugerov efekt, pomodoro, rýchločítanie).
    memory: {
      slug: "pamat",
      name: "Pamäť",
      h1: "Pamäť: ako funguje a ako ju lepšie využívať",
      title: "Pamäť: články o tom, ako funguje",
      description: "Pracovná, krátkodobá a dlhodobá pamäť, zabúdanie a techniky zapamätania: zrozumiteľne a s výskumom pri každom tvrdení.",
    },
    attention: {
      slug: "pozornost",
      name: "Pozornosť a sústredenie",
      h1: "Pozornosť a sústredenie: čo naozaj pomáha",
      title: "Pozornosť a sústredenie: články",
      description: "Ako funguje pozornosť, prečo multitasking stojí čas a ktoré techniky sústredenia podporuje výskum. Od pomodora po test pozornosti.",
    },
    thinking: {
      slug: "ako-myslime",
      name: "Ako myslíme",
      h1: "Ako myslíme: kognitívne skreslenia, skratky a intuícia",
      title: "Ako myslíme: kognitívne skreslenia",
      description: "Chyby v myslení, mentálne skratky a intuícia: čo o nich vie psychológia, s malými pokusmi, ktoré si môžete vyskúšať sami.",
    },
    reading: {
      slug: "citanie",
      name: "Čítanie a učenie",
      h1: "Čítanie a učenie: rýchlosť, porozumenie, zapamätanie",
      title: "Čítanie, porozumenie a učenie",
      description: "Funguje rýchločítanie, ako sa oči pohybujú po riadku a ako sa učiť múdrejšie: podľa toho, čo vie výskum čítania.",
    },
    myths: {
      slug: "myty-o-mozgu",
      name: "Mýty o mozgu",
      h1: "Mýty o mozgu: čo hovorí výskum",
      title: "Mýty o mozgu vo svetle faktov",
      description: "Pomáhajú logické hry, používame len 10 % mozgu, existujú štýly učenia? Populárne tvrdenia porovnané s dátami.",
    },
  },
  hr: {
    // 04.12.2026: rubrike prema glavnim ključnim riječima članaka (radno pamćenje, Dunning-Krugerov efekt, pomodoro, brzo čitanje).
    memory: {
      slug: "pamcenje",
      name: "Pamćenje",
      h1: "Pamćenje: kako radi i kako ga bolje koristiti",
      title: "Pamćenje: članci o tome kako radi",
      description: "Radno, kratkoročno i dugoročno pamćenje, zaboravljanje i tehnike pamćenja: razumljivo i s istraživanjem uz svaku tvrdnju.",
    },
    attention: {
      slug: "paznja",
      name: "Pažnja i koncentracija",
      h1: "Pažnja i koncentracija: što stvarno pomaže",
      title: "Pažnja i koncentracija: članci",
      description: "Kako radi pažnja, zašto multitasking oduzima vrijeme i koje tehnike koncentracije podupiru istraživanja. Od pomodora do testa pažnje.",
    },
    thinking: {
      slug: "kako-mislimo",
      name: "Kako mislimo",
      h1: "Kako mislimo: kognitivne pristranosti, prečaci i intuicija",
      title: "Kako mislimo: kognitivne pristranosti",
      description: "Pogreške u razmišljanju, mentalni prečaci i intuicija: što o njima zna psihologija, s malim pokusima koje možete isprobati sami.",
    },
    reading: {
      slug: "citanje",
      name: "Čitanje i učenje",
      h1: "Čitanje i učenje: brzina, razumijevanje, pamćenje",
      title: "Čitanje, razumijevanje i učenje",
      description: "Funkcionira li brzo čitanje, kako se oči kreću po retku i kako učiti pametnije: prema onome što zna istraživanje čitanja.",
    },
    myths: {
      slug: "mitovi-o-mozgu",
      name: "Mitovi o mozgu",
      h1: "Mitovi o mozgu: što kažu istraživanja",
      title: "Mitovi o mozgu u svjetlu činjenica",
      description: "Pomažu li logičke igre, koristimo li samo 10 % mozga, postoje li stilovi učenja? Popularne tvrdnje usporedno s podacima.",
    },
  },
  sq: {
    // 20.12.2026: rubrikat sipas fjalëve kryesore të artikujve (kujtesa e punës, efekti Dunning-Kruger, teknika Pomodoro, leximi i shpejtë).
    memory: {
      slug: "kujtesa",
      name: "Kujtesa",
      h1: "Kujtesa: si funksionon dhe si ta përdorim më mirë",
      title: "Kujtesa: artikuj për mënyrën si funksionon",
      description: "Kujtesa e punës, kujtesa afatshkurtër dhe afatgjatë, harresa dhe teknikat e memorizimit — qartë dhe me një studim pas çdo pohimi.",
    },
    attention: {
      slug: "vemendja",
      name: "Vëmendja dhe përqendrimi",
      h1: "Vëmendja dhe përqendrimi: çfarë ndihmon vërtet",
      title: "Vëmendja dhe përqendrimi: artikuj",
      description: "Si funksionon vëmendja, pse të bësh disa punë njëherësh kushton kohë dhe cilat metoda përqendrimi i mbështesin studimet — nga Pomodoro te testet e vëmendjes.",
    },
    thinking: {
      slug: "si-mendojme",
      name: "Si mendojmë",
      h1: "Si mendojmë: shtrembërime, shkurtore mendore dhe intuitë",
      title: "Si mendojmë: shtrembërimet konjitive",
      description: "Shtrembërimet konjitive, shkurtoret e të menduarit dhe intuita: çfarë di psikologjia për to, me eksperimente të vogla që mund t'i bëni vetë.",
    },
    reading: {
      slug: "leximi",
      name: "Leximi dhe të mësuarit",
      h1: "Leximi dhe të mësuarit: shpejtësia, kuptimi dhe mbajtja mend",
      title: "Leximi, kuptimi dhe të mësuarit: artikuj",
      description: "A funksionon leximi i shpejtë, si lëvizin sytë përgjatë rreshtit dhe si të mësoni më me mend — sipas kërkimeve për leximin.",
    },
    myths: {
      slug: "mite-per-trurin",
      name: "Mite për trurin",
      h1: "Mite për trurin: çfarë thonë studimet",
      title: "Mite dhe fakte për trurin",
      description: "A ndihmojnë lojërat logjike, a e përdorim vetëm 10% të trurit, a ekzistojnë stilet e të mësuarit? Pohimet e njohura përballë të dhënave.",
    },
  },
  tg: {
    // 18.12.2026: рубрики как у bg (хотираи корӣ, эффекти Даннинг–Крюгер, усули Помодоро, тезхонӣ).
    memory: {
      slug: "khotira",
      name: "Хотира",
      h1: "Хотира: чӣ тавр кор мекунад ва чӣ тавр онро беҳтар истифода бурдан",
      title: "Хотира: мақолаҳо дар бораи кори хотира",
      description: "Хотираи корӣ, кӯтоҳмуддат ва дарозмуддат, фаромӯшӣ ва усулҳои дар хотир нигоҳ доштан: фаҳмо ва бо таҳқиқот паси ҳар иддао.",
    },
    attention: {
      slug: "diqqat",
      name: "Диққат ва тамаркуз",
      h1: "Диққат ва тамаркуз: чӣ воқеан кӯмак мекунад",
      title: "Диққат ва тамаркуз: мақолаҳо",
      description: "Диққат чӣ тавр кор мекунад, чаро якбора чанд кор кардан вақт мегирад ва кадом усулҳои тамаркузро таҳқиқот тасдиқ мекунанд — аз Помодоро то тести диққат.",
    },
    thinking: {
      slug: "chi-tavr-fikr-mekunem",
      name: "Чӣ тавр фикр мекунем",
      h1: "Чӣ тавр фикр мекунем: хатогиҳои тафаккур, роҳҳои кӯтоҳ ва интуитсия",
      title: "Чӣ тавр фикр мекунем: хатогиҳои когнитивӣ",
      description: "Хатогиҳои тафаккур, роҳҳои кӯтоҳи фикрӣ ва интуитсия: психология дар бораи онҳо чӣ медонад, бо таҷрибаҳои хурде, ки худатон карда метавонед.",
    },
    reading: {
      slug: "khonish",
      name: "Хониш ва омӯзиш",
      h1: "Хониш ва омӯзиш: суръат, фаҳмиш, дар хотир мондан",
      title: "Хониш, фаҳмиш ва омӯзиш",
      description: "Оё тезхонӣ кор медиҳад, чашм дар сатр чӣ тавр ҳаракат мекунад ва чӣ тавр оқилонатар омӯхтан мумкин — аз рӯи таҳқиқоти хониш.",
    },
    myths: {
      slug: "afsonaho-dar-borai-maghz",
      name: "Афсонаҳо дар бораи мағз",
      h1: "Афсонаҳо дар бораи мағз: таҳқиқот чӣ мегӯянд",
      title: "Афсонаҳо дар бораи мағз дар партави далелҳо",
      description: "Оё бозиҳои мантиқӣ кӯмак мекунанд, оё мо ҳамагӣ 10% мағзро истифода мебарем, оё услубҳои омӯзиш вуҷуд доранд? Иддаоҳои маъруф дар муқоиса бо маълумот.",
    },
  },
  mk: {
    // 20.12.2026: рубрики как у bg (работна меморија, ефект Данинг–Кругер, техника Помодоро, брзо читање); частоты — с ПК.
    memory: {
      slug: "memorija",
      name: "Меморија",
      h1: "Меморија: како работи и како подобро да ја користиме",
      title: "Меморија: статии за тоа како работи",
      description: "Работна, краткорочна и долгорочна меморија, заборавање и техники за паметење: разбирливо и со истражување зад секое тврдење.",
    },
    attention: {
      slug: "vnimanie",
      name: "Внимание и концентрација",
      h1: "Внимание и концентрација: што навистина помага",
      title: "Внимание и концентрација: статии",
      description: "Како работи вниманието, зошто повеќе работи одеднаш одземаат време и кои техники за концентрација ги поддржуваат истражувањата. Од помодоро до тест за внимание.",
    },
    thinking: {
      slug: "kako-mislime",
      name: "Како мислиме",
      h1: "Како мислиме: когнитивни пристрасности, ментални кратенки и интуиција",
      title: "Како мислиме: когнитивни пристрасности",
      description: "Грешки во размислувањето, ментални кратенки и интуиција: што знае психологијата за нив, со мали обиди што можете сами да ги направите.",
    },
    reading: {
      slug: "chitanje",
      name: "Читање и учење",
      h1: "Читање и учење: брзина, разбирање, паметење",
      title: "Читање, разбирање и учење",
      description: "Дали брзото читање функционира, како се движат очите по редот и како да учиме попаметно: според она што го знаат истражувањата на читањето.",
    },
    myths: {
      slug: "mitovi-za-mozokot",
      name: "Митови за мозокот",
      h1: "Митови за мозокот: што велат истражувањата",
      title: "Митови за мозокот наспроти фактите",
      description: "Дали помагаат логичките игри, дали користиме само 10% од мозокот, постојат ли стилови на учење? Популарни тврдења споредени со податоците.",
    },
  },
  lo: {
    // 27.12.2026: по ключам статей рубрик (ຄວາມຈຳ, ສະມາທິ, ອ່ານໄວ). Слаги — латиницей по звучанию.
    memory: {
      slug: "khuam-cham",
      name: "ຄວາມຈຳ",
      h1: "ຄວາມຈຳ: ເຮັດວຽກແນວໃດ ແລະ ໃຊ້ໃຫ້ດີຂຶ້ນໄດ້ແນວໃດ",
      title: "ຄວາມຈຳເຮັດວຽກແນວໃດ: ບົດຄວາມ",
      description: "ຄວາມຈຳໃຊ້ງານ, ຄວາມຈຳໄລຍະສັ້ນ ແລະ ໄລຍະຍາວ, ການລືມ ແລະ ເຕັກນິກການຈື່ ອະທິບາຍແບບເຂົ້າໃຈງ່າຍ. ທຸກຂໍ້ມູນມີການຄົ້ນຄວ້າຮອງຮັບ.",
    },
    attention: {
      slug: "samathi",
      name: "ສະມາທິ",
      h1: "ສະມາທິ ແລະ ການຕັ້ງໃຈ: ຫຍັງຊ່ວຍໄດ້ແທ້",
      title: "ສະມາທິ ແລະ ການຕັ້ງໃຈ: ບົດຄວາມ",
      description: "ສະມາທິເຮັດວຽກແນວໃດ, ເປັນຫຍັງການເຮັດຫຼາຍຢ່າງພ້ອມກັນຈຶ່ງເສຍເວລາ ແລະ ເຕັກນິກໃດທີ່ການຄົ້ນຄວ້າຮອງຮັບ ຕັ້ງແຕ່ Pomodoro ຫາແບບທົດສອບ.",
    },
    thinking: {
      slug: "kan-khit",
      name: "ເຮົາຄິດແນວໃດ",
      h1: "ເຮົາຄິດແນວໃດ: ອະຄະຕິ, ທາງລັດທາງຄວາມຄິດ ແລະ ສັນຊາດຕະຍານ",
      title: "ເຮົາຄິດແນວໃດ: ອະຄະຕິທາງຄວາມຄິດ",
      description: "ອະຄະຕິທາງຄວາມຄິດ, ທາງລັດຂອງສະໝອງ ແລະ ສັນຊາດຕະຍານ: ຈິດຕະວິທະຍາຮູ້ຫຍັງກ່ຽວກັບວິທີຄິດຂອງເຮົາ ພ້ອມການທົດລອງນ້ອຍໆທີ່ລອງເຮັດເອງໄດ້.",
    },
    reading: {
      slug: "kan-an",
      name: "ການອ່ານ ແລະ ການຮຽນຮູ້",
      h1: "ການອ່ານ ແລະ ການຮຽນຮູ້: ຄວາມໄວ, ຄວາມເຂົ້າໃຈ, ຄວາມຈຳ",
      title: "ການອ່ານ, ຄວາມເຂົ້າໃຈ ແລະ ການຮຽນຮູ້",
      description: "ເຕັກນິກອ່ານໄວໄດ້ຜົນແທ້ບໍ່, ຕາເຄື່ອນໄປຕາມແຖວແນວໃດ ແລະ ຫຍັງຊ່ວຍໃຫ້ຈື່ສິ່ງທີ່ອ່ານ. ອ້າງອີງຈາກການຄົ້ນຄວ້າດ້ານການອ່ານ.",
    },
    myths: {
      slug: "khuam-seua-kiao-kap-samong",
      name: "ຄວາມເຊື່ອຜິດໆເລື່ອງສະໝອງ",
      h1: "ຄວາມເຊື່ອຜິດໆເລື່ອງສະໝອງ: ການຄົ້ນຄວ້າວ່າແນວໃດ",
      title: "ຄວາມເຊື່ອຜິດໆ ແລະ ຂໍ້ເທັດຈິງເລື່ອງສະໝອງ",
      description: "ເກມຝຶກສະໝອງຊ່ວຍໄດ້ແທ້ບໍ່, ເຮົາໃຊ້ສະໝອງພຽງ 10% ແທ້ບໍ່, ຮູບແບບການຮຽນຮູ້ມີແທ້ບໍ່: ທຽບຄວາມເຊື່ອຍອດນິຍົມກັບຂໍ້ມູນ.",
    },
  },
  mn: {
    // 20.12.2026: рубрики как у ky/tg (ажлын санах ой, Даннинг–Крюгерийн эффект, Помодоро арга, хурдан унших).
    memory: {
      slug: "sanakh-oi",
      name: "Санах ой",
      h1: "Санах ой: хэрхэн ажилладаг, яаж илүү сайн ашиглах вэ",
      title: "Санах ой: санах ойн ажиллагааны тухай нийтлэл",
      description: "Ажлын, богино ба урт хугацааны санах ой, мартах ба цээжлэх арга: ойлгомжтой, өгүүлбэр бүрийн ард судалгаатай.",
    },
    attention: {
      slug: "anhaaral",
      name: "Анхаарал ба төвлөрөл",
      h1: "Анхаарал ба төвлөрөл: юу үнэхээр тусалдаг вэ",
      title: "Анхаарал ба төвлөрөл: нийтлэл",
      description: "Анхаарал хэрхэн ажилладаг, олон зүйл зэрэг хийх нь яагаад цаг хүрдэг, ямар төвлөрлийн аргыг судалгаа баталдаг вэ — Помодоро аргаас анхаарлын тест хүртэл.",
    },
    thinking: {
      slug: "bid-yaaj-boddog",
      name: "Бид яаж боддог вэ",
      h1: "Бид яаж боддог вэ: сэтгэлгээний алдаа, товчлол ба зөн совин",
      title: "Бид яаж боддог вэ: танин мэдэхүйн алдаа",
      description: "Сэтгэлгээний алдаа, оюуны товчлол ба зөн совин: сэтгэл судлал тэдгээрийн тухай юу мэддэг вэ, өөрөө хийж болох жижиг туршилттай.",
    },
    reading: {
      slug: "unshlaga",
      name: "Уншлага ба суралцахуй",
      h1: "Уншлага ба суралцахуй: хурд, ойлголт, санах",
      title: "Уншлага, ойлголт ба суралцахуй",
      description: "Хурдан унших арга ажилладаг уу, нүд мөрөөр хэрхэн хөдөлдөг, яаж илүү ухаалаг суралцах вэ — уншлагын судалгаагаар.",
    },
    myths: {
      slug: "tarkhiny-domog",
      name: "Тархины тухай домог",
      h1: "Тархины тухай домог: судалгаа юу хэлдэг вэ",
      title: "Тархины тухай домгийг баримтаар шалгав",
      description: "Оюуны тоглоом тусалдаг уу, бид тархиныхаа ердөө 10%-ийг ашигладаг уу, суралцах хэв маяг байдаг уу? Түгээмэл ойлголтыг өгөгдөлтэй харьцуулав.",
    },
  },
  bg: {
    // 04.12.2026: рубрики по главным ключам статей (работна памет, ефект на Дънинг-Крюгер, техника Помодоро, бързо четене).
    memory: {
      slug: "pamet",
      name: "Памет",
      h1: "Памет: как работи и как да я използваме по-добре",
      title: "Памет: статии за това как работи",
      description: "Работна, краткосрочна и дългосрочна памет, забравяне и техники за запомняне: разбираемо и с изследване зад всяко твърдение.",
    },
    attention: {
      slug: "vnimanie",
      name: "Внимание и концентрация",
      h1: "Внимание и концентрация: какво наистина помага",
      title: "Внимание и концентрация: статии",
      description: "Как работи вниманието, защо многозадачността отнема време и кои техники за концентрация се подкрепят от изследвания. От помодоро до теста за внимание.",
    },
    thinking: {
      slug: "kak-mislim",
      name: "Как мислим",
      h1: "Как мислим: когнитивни изкривявания, преки пътища и интуиция",
      title: "Как мислим: когнитивни изкривявания",
      description: "Грешки в мисленето, мисловни преки пътища и интуиция: какво знае за тях психологията, с малки опити, които можете да направите сами.",
    },
    reading: {
      slug: "chetene",
      name: "Четене и учене",
      h1: "Четене и учене: скорост, разбиране, запомняне",
      title: "Четене, разбиране и учене",
      description: "Работи ли бързото четене, как се движат очите по реда и как да учим по-умно: според това, което знаят изследванията на четенето.",
    },
    myths: {
      slug: "mitove-za-mozaka",
      name: "Митове за мозъка",
      h1: "Митове за мозъка: какво казват изследванията",
      title: "Митове за мозъка в светлината на фактите",
      description: "Помагат ли логическите игри, използваме ли само 10 % от мозъка, има ли стилове на учене? Популярни твърдения, сравнени с данните.",
    },
  },
  be: {
    // 18.12.2026: рубрыкі па галоўных ключах артыкулаў (працоўная памяць, эфект Данінга — Кругера, метад памідора, хуткачытанне).
    memory: {
      slug: "pamyats",
      name: "Памяць",
      h1: "Памяць: як яна працуе і як карыстацца ёю лепш",
      title: "Памяць: артыкулы пра тое, як яна працуе",
      description: "Працоўная, кароткачасовая і доўгачасовая памяць, забыванне і прыёмы запамінання — проста і з даследаваннем за кожным сцвярджэннем.",
    },
    attention: {
      slug: "uvaga",
      name: "Увага і канцэнтрацыя",
      h1: "Увага і канцэнтрацыя: што сапраўды дапамагае",
      title: "Увага і канцэнтрацыя: артыкулы",
      description: "Як працуе ўвага, чаму некалькі спраў адначасова крадуць час і якія прыёмы канцэнтрацыі падтрымліваюць даследаванні. Ад метаду памідора да тэсту на ўвагу.",
    },
    thinking: {
      slug: "yak-my-dumaem",
      name: "Як мы думаем",
      h1: "Як мы думаем: кагнітыўныя скажэнні, мысленныя хады і інтуіцыя",
      title: "Як мы думаем: кагнітыўныя скажэнні",
      description: "Памылкі мыслення, мысленныя хады і інтуіцыя: што пра іх ведае псіхалогія, і маленькія доследы, якія можна паўтарыць самому.",
    },
    reading: {
      slug: "chytanne",
      name: "Чытанне і вучоба",
      h1: "Чытанне і вучоба: хуткасць, разуменне, памяць",
      title: "Чытанне, разуменне і вучоба",
      description: "Ці працуе хуткачытанне, як рухаюцца вочы па радку і як вучыцца разумней — паводле таго, што ведаюць даследаванні чытання.",
    },
    myths: {
      slug: "mify-pra-mozg",
      name: "Міфы пра мозг",
      h1: "Міфы пра мозг: што кажуць даследаванні",
      title: "Міфы пра мозг у святле фактаў",
      description: "Ці дапамагаюць гульні для мозгу, ці выкарыстоўваем мы толькі 10 % мозгу, ці існуюць стылі навучання? Папулярныя сцвярджэнні побач з дадзенымі.",
    },
  },
  kk: {
    // 18.12.2026: рубрики по главным ключам статей (жұмыс жады, Даннинг-Крюгер эффектісі, Помодоро әдісі, жылдам оқу).
    memory: {
      slug: "este-saktau",
      name: "Есте сақтау",
      h1: "Есте сақтау: қалай жұмыс істейді және оны қалай жақсы пайдалануға болады",
      title: "Есте сақтау: жад қалай жұмыс істейді",
      description: "Жұмыс жады, қысқа және ұзақ мерзімді жад, ұмыту және есте сақтау тәсілдері: түсінікті тілмен, әр тұжырымның артында зерттеу бар.",
    },
    attention: {
      slug: "zeiin",
      name: "Зейін және шоғырлану",
      h1: "Зейін және шоғырлану: шын мәнінде не көмектеседі",
      title: "Зейін және шоғырлану: мақалалар",
      description: "Зейін қалай жұмыс істейді, бірнеше істі қатар атқару неге уақыт алады және шоғырланудың қай тәсілдерін зерттеулер қолдайды. Помодородан зейін тестіне дейін.",
    },
    thinking: {
      slug: "kalai-oilaimyz",
      name: "Қалай ойлаймыз",
      h1: "Қалай ойлаймыз: когнитивтік бұрмаланулар, ой жарлықтары және түйсік",
      title: "Қалай ойлаймыз: когнитивтік бұрмаланулар",
      description: "Ойлаудағы қателер, ой жарлықтары және түйсік: психология олар туралы не біледі, өзіңіз жасап көретін шағын тәжірибелермен.",
    },
    reading: {
      slug: "oku",
      name: "Оқу және білім алу",
      h1: "Оқу және білім алу: жылдамдық, түсіну, есте сақтау",
      title: "Оқу, түсіну және білім алу",
      description: "Жылдам оқу шынымен жұмыс істей ме, көз жол бойымен қалай қозғалады және қалай ақылмен оқу керек: оқу туралы зерттеулер не дейді.",
    },
    myths: {
      slug: "mi-turaly-anyzdar",
      name: "Ми туралы аңыздар",
      h1: "Ми туралы аңыздар: зерттеулер не дейді",
      title: "Ми туралы аңыздар және фактілер",
      description: "Логикалық ойындар көмектесе ме, біз мидың тек 10 %-ын ғана пайдаланамыз ба, оқу стильдері бар ма? Танымал тұжырымдар деректермен салыстырылған.",
    },
  },
  sr: {
    // 04.12.2026: рубрике по главним кључевима чланака (радна меморија, Данинг-Кругеров ефекат, помодоро техника, брзо читање).
    memory: {
      slug: "pamcenje",
      name: "Памћење",
      h1: "Памћење: како ради и како га боље користити",
      title: "Памћење: чланци о томе како ради",
      description: "Радна, краткорочна и дугорочна меморија, заборављање и технике памћења: разумљиво и са истраживањем иза сваке тврдње.",
    },
    attention: {
      slug: "paznja",
      name: "Пажња и концентрација",
      h1: "Пажња и концентрација: шта заиста помаже",
      title: "Пажња и концентрација: чланци",
      description: "Како ради пажња, зашто рад на више ствари одједном одузима време и које технике концентрације подржавају истраживања. Од помодора до теста пажње.",
    },
    thinking: {
      slug: "kako-mislimo",
      name: "Како мислимо",
      h1: "Како мислимо: когнитивне пристрасности, пречице и интуиција",
      title: "Како мислимо: когнитивне пристрасности",
      description: "Грешке у размишљању, мисаоне пречице и интуиција: шта о њима зна психологија, уз мале огледе које можете сами да урадите.",
    },
    reading: {
      slug: "citanje",
      name: "Читање и учење",
      h1: "Читање и учење: брзина, разумевање, памћење",
      title: "Читање, разумевање и учење",
      description: "Да ли брзо читање ради, како се очи крећу по реду и како учити паметније: према ономе што знају истраживања читања.",
    },
    myths: {
      slug: "mitovi-o-mozgu",
      name: "Митови о мозгу",
      h1: "Митови о мозгу: шта кажу истраживања",
      title: "Митови о мозгу у светлу чињеница",
      description: "Да ли игре за мозак помажу, користимо ли само 10 % мозга, постоје ли стилови учења? Популарне тврдње упоређене са подацима.",
    },
  },
  sl: {
    // 04.12.2026: rubrike po glavnih ključnih besedah člankov (delovni spomin, Dunning-Krugerjev učinek, pomodoro tehnika, hitro branje).
    memory: {
      slug: "spomin",
      name: "Spomin",
      h1: "Spomin: kako deluje in kako ga bolje uporabljati",
      title: "Spomin: članki o tem, kako deluje",
      description: "Delovni, kratkoročni in dolgoročni spomin, pozabljanje in tehnike pomnjenja: razumljivo in z raziskavo za vsako trditvijo.",
    },
    attention: {
      slug: "pozornost",
      name: "Pozornost in koncentracija",
      h1: "Pozornost in koncentracija: kaj res pomaga",
      title: "Pozornost in koncentracija: članki",
      description: "Kako deluje pozornost, zakaj delo na več stvareh hkrati krade čas in katere tehnike koncentracije podpirajo raziskave. Od pomodora do testa pozornosti.",
    },
    thinking: {
      slug: "kako-mislimo",
      name: "Kako mislimo",
      h1: "Kako mislimo: kognitivne pristranskosti, bližnjice in intuicija",
      title: "Kako mislimo: kognitivne pristranskosti",
      description: "Napake v razmišljanju, miselne bližnjice in intuicija: kaj o njih ve psihologija, z majhnimi poskusi, ki jih lahko narediš doma.",
    },
    reading: {
      slug: "branje",
      name: "Branje in učenje",
      h1: "Branje in učenje: hitrost, razumevanje, spomin",
      title: "Branje, razumevanje in učenje",
      description: "Ali hitro branje deluje, kako se oči premikajo po vrstici, kako hitro beremo in kako se učiti pametneje: po tem, kar vedo raziskave branja.",
    },
    myths: {
      slug: "miti-o-mozganih",
      name: "Miti o možganih",
      h1: "Miti o možganih: kaj pravijo raziskave",
      title: "Miti o možganih v luči dejstev",
      description: "Ali miselne igre pomagajo, ali uporabljamo le 10 % možganov, ali obstajajo učni stili? Priljubljene trditve, primerjane s podatki.",
    },
  },
  lt: {
    // 04.12.2026: rubrikos pagal pagrindinius straipsnių raktažodžius (darbinė atmintis, Dunning-Krugerio efektas, pomodoro technika, greitasis skaitymas).
    memory: {
      slug: "atmintis",
      name: "Atmintis",
      h1: "Atmintis: kaip ji veikia ir kaip ja geriau naudotis",
      title: "Atmintis: straipsniai apie tai, kaip ji veikia",
      description: "Darbinė, trumpalaikė ir ilgalaikė atmintis, užmiršimas ir įsiminimo būdai: aiškiai ir su tyrimu kiekvienam teiginiui.",
    },
    attention: {
      slug: "demesys",
      name: "Dėmesys ir koncentracija",
      h1: "Dėmesys ir koncentracija: kas iš tiesų padeda",
      title: "Dėmesys ir koncentracija: straipsniai",
      description: "Kaip veikia dėmesys, kodėl keli darbai vienu metu vagia laiką ir kokius susikaupimo būdus palaiko tyrimai. Nuo pomodoro iki dėmesio testo.",
    },
    thinking: {
      slug: "kaip-mastome",
      name: "Kaip mąstome",
      h1: "Kaip mąstome: kognityviniai šališkumai, trumpiniai ir intuicija",
      title: "Kaip mąstome: kognityviniai šališkumai",
      description: "Mąstymo klaidos, minčių trumpiniai ir intuicija: ką apie juos žino psichologija, su nedideliais eksperimentais, kuriuos galima atlikti namuose.",
    },
    reading: {
      slug: "skaitymas",
      name: "Skaitymas ir mokymasis",
      h1: "Skaitymas ir mokymasis: greitis, supratimas, atmintis",
      title: "Skaitymas, supratimas ir mokymasis",
      description: "Ar greitasis skaitymas veikia, kaip akys juda eilute, kokiu greičiu skaitome ir kaip mokytis protingiau: pagal skaitymo tyrimus.",
    },
    myths: {
      slug: "mitai-apie-smegenis",
      name: "Mitai apie smegenis",
      h1: "Mitai apie smegenis: ką sako tyrimai",
      title: "Mitai apie smegenis ir faktai",
      description: "Ar loginiai žaidimai padeda, ar naudojame tik 10 % smegenų, ar yra mokymosi stilių? Populiarūs teiginiai, palyginti su duomenimis.",
    },
  },
  lv: {
    // 04.12.2026: rubrikas pēc rakstu galvenajiem atslēgvārdiem (darba atmiņa, Daninga-Krīgera efekts, pomodoro tehnika, ātrlasīšana).
    memory: {
      slug: "atmina",
      name: "Atmiņa",
      h1: "Atmiņa: kā tā darbojas un kā to labāk izmantot",
      title: "Atmiņa: raksti par to, kā tā darbojas",
      description: "Darba, īstermiņa un ilgtermiņa atmiņa, aizmiršana un iegaumēšanas paņēmieni: skaidri un ar pētījumu katram apgalvojumam.",
    },
    attention: {
      slug: "uzmaniba",
      name: "Uzmanība un koncentrēšanās",
      h1: "Uzmanība un koncentrēšanās: kas patiešām palīdz",
      title: "Uzmanība un koncentrēšanās: raksti",
      description: "Kā darbojas uzmanība, kāpēc vairāki darbi vienlaikus zog laiku un kādus koncentrēšanās paņēmienus atbalsta pētījumi. No pomodoro līdz uzmanības testam.",
    },
    thinking: {
      slug: "ka-mes-domajam",
      name: "Kā mēs domājam",
      h1: "Kā mēs domājam: kognitīvās kļūdas, īsceļi un intuīcija",
      title: "Kā mēs domājam: kognitīvās kļūdas",
      description: "Domāšanas kļūdas, prāta īsceļi un intuīcija: ko par tiem zina psiholoģija, ar nelieliem eksperimentiem, ko var izmēģināt mājās.",
    },
    reading: {
      slug: "lasisana",
      name: "Lasīšana un mācīšanās",
      h1: "Lasīšana un mācīšanās: ātrums, izpratne, atmiņa",
      title: "Lasīšana, izpratne un mācīšanās",
      description: "Vai ātrlasīšana darbojas, kā acis kustas pa rindu, cik ātri mēs lasām un kā mācīties gudrāk: pēc lasīšanas pētījumiem.",
    },
    myths: {
      slug: "miti-par-smadzenem",
      name: "Mīti par smadzenēm",
      h1: "Mīti par smadzenēm: ko saka pētījumi",
      title: "Mīti par smadzenēm un fakti",
      description: "Vai prāta spēles palīdz, vai mēs izmantojam tikai 10 % smadzeņu, vai pastāv mācīšanās stili? Populāri apgalvojumi, salīdzināti ar datiem.",
    },
  },
  et: {
    // 04.12.2026: rubriigid artiklite põhimärksõnade järgi (töömälu, Dunningi-Krugeri efekt, pomodoro tehnika, kiirlugemine).
    memory: {
      slug: "malu",
      name: "Mälu",
      h1: "Mälu: kuidas see töötab ja kuidas seda paremini kasutada",
      title: "Mälu: artiklid selle kohta, kuidas see töötab",
      description: "Töömälu, lühi- ja pikaajaline mälu, unustamine ja meeldejätmise võtted: selgelt ja iga väite juures uuring.",
    },
    attention: {
      slug: "tahelepanu",
      name: "Tähelepanu ja keskendumine",
      h1: "Tähelepanu ja keskendumine: mis päriselt aitab",
      title: "Tähelepanu ja keskendumine: artiklid",
      description: "Kuidas tähelepanu töötab, miks mitu asja korraga varastab aega ja milliseid keskendumisvõtteid uuringud toetavad. Pomodorost tähelepanu testini.",
    },
    thinking: {
      slug: "kuidas-me-motleme",
      name: "Kuidas me mõtleme",
      h1: "Kuidas me mõtleme: mõttevead, otseteed ja intuitsioon",
      title: "Kuidas me mõtleme: mõttevead",
      description: "Mõttevead, vaimsed otseteed ja intuitsioon: mida psühholoogia neist teab, koos väikeste katsetega, mida saad kodus proovida.",
    },
    reading: {
      slug: "lugemine",
      name: "Lugemine ja õppimine",
      h1: "Lugemine ja õppimine: kiirus, mõistmine, mälu",
      title: "Lugemine, mõistmine ja õppimine",
      description: "Kas kiirlugemine töötab, kuidas silmad mööda rida liiguvad, kui kiiresti me loeme ja kuidas targemini õppida: lugemisuuringute põhjal.",
    },
    myths: {
      slug: "muudid-ajust",
      name: "Müüdid ajust",
      h1: "Müüdid ajust: mida uuringud ütlevad",
      title: "Müüdid ajust ja faktid",
      description: "Kas ajutreening aitab, kas me kasutame ainult 10% ajust, kas õpistiilid on olemas? Populaarsed väited, võrreldud andmetega.",
    },
  },
  ms: {
    // 04.12.2026: rubrik mengikut kata kunci utama artikel (memori kerja, kesan Dunning-Kruger, teknik pomodoro, membaca pantas).
    memory: {
      slug: "ingatan",
      name: "Ingatan",
      h1: "Ingatan: cara ia berfungsi dan cara menggunakannya dengan lebih baik",
      title: "Ingatan: artikel tentang cara ia berfungsi",
      description: "Memori kerja, ingatan jangka pendek dan panjang, lupa dan teknik menghafal: diterangkan dengan jelas, setiap dakwaan dengan kajian.",
    },
    attention: {
      slug: "tumpuan",
      name: "Perhatian dan tumpuan",
      h1: "Perhatian dan tumpuan: apa yang benar-benar membantu",
      title: "Perhatian dan tumpuan: artikel",
      description: "Cara perhatian berfungsi, kenapa buat banyak kerja serentak mencuri masa dan teknik tumpuan yang disokong kajian. Dari pomodoro hingga ujian tumpuan.",
    },
    thinking: {
      slug: "cara-kita-berfikir",
      name: "Cara kita berfikir",
      h1: "Cara kita berfikir: bias, jalan pintas dan gerak hati",
      title: "Cara kita berfikir: bias kognitif",
      description: "Bias kognitif, jalan pintas minda dan gerak hati: apa yang psikologi tahu tentangnya, dengan eksperimen kecil yang boleh anda cuba di rumah.",
    },
    reading: {
      slug: "membaca",
      name: "Membaca dan belajar",
      h1: "Membaca dan belajar: kelajuan, kefahaman, ingatan",
      title: "Membaca, kefahaman dan belajar",
      description: "Adakah membaca pantas berkesan, bagaimana mata bergerak sepanjang baris, berapa laju kita membaca dan cara belajar dengan lebih bijak: berdasarkan kajian.",
    },
    myths: {
      slug: "mitos-otak",
      name: "Mitos tentang otak",
      h1: "Mitos tentang otak: apa kata kajian",
      title: "Mitos tentang otak dan fakta",
      description: "Adakah latihan otak membantu, adakah kita hanya guna 10% otak, wujudkah gaya pembelajaran? Dakwaan popular dibandingkan dengan data.",
    },
  },
  fil: {
    // 05.12.2026: mga rubrik ayon sa pangunahing keyword ng mga artikulo (working memory, Dunning-Kruger effect, pomodoro technique, speed reading).
    memory: {
      slug: "memorya",
      name: "Memorya",
      h1: "Memorya: paano ito gumagana at paano ito gamitin nang mas mahusay",
      title: "Memorya: mga artikulo kung paano ito gumagana",
      description: "Working memory, short-term at long-term memory, paglimot at mga paraan ng pagsasaulo: malinaw na paliwanag, bawat sinasabi ay may pag-aaral.",
    },
    attention: {
      slug: "focus",
      name: "Atensyon at focus",
      h1: "Atensyon at focus: ano talaga ang nakakatulong",
      title: "Atensyon at focus: mga artikulo",
      description: "Paano gumagana ang atensyon, bakit kumakain ng oras ang multitasking at aling paraan ng pag-focus ang may batayan. Mula pomodoro hanggang attention test.",
    },
    thinking: {
      slug: "paano-tayo-nag-iisip",
      name: "Paano tayo nag-iisip",
      h1: "Paano tayo nag-iisip: bias, shortcut at kutob",
      title: "Paano tayo nag-iisip: cognitive bias",
      description: "Cognitive bias, mga shortcut ng isip at kutob: ano ang alam ng psychology tungkol dito, may maliliit na eksperimentong puwede mong subukan sa bahay.",
    },
    reading: {
      slug: "pagbasa",
      name: "Pagbasa at pag-aaral",
      h1: "Pagbasa at pag-aaral: bilis, pag-unawa, memorya",
      title: "Pagbasa, pag-unawa at pag-aaral",
      description: "Gumagana ba ang speed reading, paano gumagalaw ang mata sa linya, gaano tayo kabilis magbasa at paano mag-aral nang mas matalino: batay sa pag-aaral.",
    },
    myths: {
      slug: "mga-mito-sa-utak",
      name: "Mga mito tungkol sa utak",
      h1: "Mga mito tungkol sa utak: ang sabi ng pag-aaral",
      title: "Mga mito at katotohanan tungkol sa utak",
      description: "Nakakatulong ba ang brain training, 10% lang ba ng utak ang ginagamit natin, totoo ba ang learning styles? Mga sikat na paniniwala laban sa datos.",
    },
  },
  ca: {
    // 05.12.2026: rúbriques segons les paraules clau principals dels articles (memòria de treball, efecte Dunning-Kruger, tècnica pomodoro, lectura ràpida).
    memory: {
      slug: "memoria",
      name: "Memòria",
      h1: "Memòria: com funciona i com fer-la servir millor",
      title: "Memòria: articles sobre com funciona",
      description: "Memòria de treball, memòria a curt i llarg termini, oblit i tècniques per memoritzar: explicat amb claredat, cada afirmació amb estudis.",
    },
    attention: {
      slug: "atencio",
      name: "Atenció i concentració",
      h1: "Atenció i concentració: què ajuda de debò",
      title: "Atenció i concentració: articles",
      description: "Com funciona l'atenció, per què la multitasca roba temps i quines tècniques de concentració tenen base. De la pomodoro als tests d'atenció.",
    },
    thinking: {
      slug: "com-pensem",
      name: "Com pensem",
      h1: "Com pensem: biaixos, dreceres i intuïció",
      title: "Com pensem: biaixos cognitius",
      description: "Biaixos cognitius, dreceres mentals i intuïció: què en sap la psicologia, amb petits experiments que pots provar a casa.",
    },
    reading: {
      slug: "lectura",
      name: "Lectura i estudi",
      h1: "Lectura i estudi: velocitat, comprensió, memòria",
      title: "Lectura, comprensió i estudi",
      description: "Funciona la lectura ràpida, com es mouen els ulls per la línia, a quina velocitat llegim i com estudiar millor: basat en estudis.",
    },
    myths: {
      slug: "mites-sobre-el-cervell",
      name: "Mites sobre el cervell",
      h1: "Mites sobre el cervell: què diu la recerca",
      title: "Mites i fets sobre el cervell",
      description: "Ajuda l'entrenament cerebral, fem servir només el 10% del cervell, existeixen els estils d'aprenentatge? Creences populars contra les dades.",
    },
  },
  he: {
    // 05.12.2026: מדורים לפי מילות המפתח של המאמרים (זיכרון עבודה, אפקט דנינג-קרוגר, שיטת פומודורו, קריאה מהירה).
    memory: {
      slug: "zikaron",
      name: "זיכרון",
      h1: "זיכרון: איך הוא עובד ואיך להשתמש בו טוב יותר",
      title: "זיכרון: מאמרים על איך הוא עובד",
      description: "זיכרון עבודה, זיכרון לטווח קצר וארוך, שכחה וטכניקות שינון: הסבר ברור, כל טענה עם מחקר.",
    },
    attention: {
      slug: "keshev",
      name: "קשב וריכוז",
      h1: "קשב וריכוז: מה באמת עוזר",
      title: "קשב וריכוז: מאמרים",
      description: "איך הקשב עובד, למה ריבוי משימות גוזל זמן ואילו טכניקות ריכוז נשענות על מחקר. משיטת פומודורו ועד מבחני קשב.",
    },
    thinking: {
      slug: "eich-anachnu-choshvim",
      name: "איך אנחנו חושבים",
      h1: "איך אנחנו חושבים: הטיות, קיצורי דרך ואינטואיציה",
      title: "איך אנחנו חושבים: הטיות קוגניטיביות",
      description: "הטיות קוגניטיביות, קיצורי דרך מחשבתיים ואינטואיציה: מה הפסיכולוגיה יודעת עליהם, עם ניסויים קטנים לנסות בבית.",
    },
    reading: {
      slug: "kria",
      name: "קריאה ולמידה",
      h1: "קריאה ולמידה: מהירות, הבנה, זיכרון",
      title: "קריאה, הבנת הנקרא ולמידה",
      description: "האם קריאה מהירה עובדת, איך העיניים נעות לאורך השורה, באיזו מהירות אנחנו קוראים ואיך ללמוד חכם יותר: על בסיס מחקר.",
    },
    myths: {
      slug: "mitosim-al-hamoach",
      name: "מיתוסים על המוח",
      h1: "מיתוסים על המוח: מה אומר המחקר",
      title: "מיתוסים ועובדות על המוח",
      description: "האם אימון מוח עוזר, האם אנחנו משתמשים רק ב-10% מהמוח, האם סגנונות למידה קיימים? אמונות פופולריות מול הנתונים.",
    },
  },
  fa: {
    // 05.12.2026: بخش‌ها بر اساس کلیدواژه‌های اصلی مقاله‌ها (حافظه‌ی کاری، اثر دانینگ کروگر، تکنیک پومودورو، تندخوانی).
    memory: {
      slug: "hafeze",
      name: "حافظه",
      h1: "حافظه: چطور کار می‌کند و چطور بهتر از آن استفاده کنیم",
      title: "حافظه: مقاله‌هایی درباره‌ی کارکرد آن",
      description: "حافظه‌ی کاری، حافظه‌ی کوتاه‌مدت و بلندمدت، فراموشی و روش‌های به خاطر سپردن: روشن و ساده، هر ادعا با پژوهش.",
    },
    attention: {
      slug: "tamarkoz",
      name: "توجه و تمرکز",
      h1: "توجه و تمرکز: چه چیزی واقعاً کمک می‌کند",
      title: "توجه و تمرکز: مقاله‌ها",
      description: "توجه چطور کار می‌کند، چرا چندکاری وقت را هدر می‌دهد و کدام روش‌های تمرکز پشتوانه‌ی پژوهشی دارند. از پومودورو تا تست توجه.",
    },
    thinking: {
      slug: "chegune-fekr-mikonim",
      name: "چطور فکر می‌کنیم",
      h1: "چطور فکر می‌کنیم: سوگیری‌ها، میان‌برها و شهود",
      title: "چطور فکر می‌کنیم: سوگیری‌های شناختی",
      description: "سوگیری‌های شناختی، میان‌برهای ذهنی و شهود: روان‌شناسی درباره‌ی آن‌ها چه می‌داند، با آزمایش‌های کوچکی که در خانه می‌شود امتحان کرد.",
    },
    reading: {
      slug: "motalee",
      name: "مطالعه و یادگیری",
      h1: "مطالعه و یادگیری: سرعت، درک، حافظه",
      title: "مطالعه، درک مطلب و یادگیری",
      description: "آیا تندخوانی جواب می‌دهد، چشم در طول سطر چطور حرکت می‌کند، با چه سرعتی می‌خوانیم و چطور هوشمندانه‌تر درس بخوانیم: بر پایه‌ی پژوهش.",
    },
    myths: {
      slug: "afsaneha-darbare-maghz",
      name: "افسانه‌ها درباره‌ی مغز",
      h1: "افسانه‌ها درباره‌ی مغز: پژوهش‌ها چه می‌گویند",
      title: "افسانه‌ها و واقعیت‌ها درباره‌ی مغز",
      description: "آیا تمرین مغز کمک می‌کند، آیا فقط از 10% مغز استفاده می‌کنیم، آیا سبک‌های یادگیری واقعی‌اند؟ باورهای رایج در برابر داده‌ها.",
    },
  },  ur: {
    // 05.12.2026: حصے مضامین کے مرکزی الفاظ کے مطابق (ورکنگ میموری، ڈننگ کروگر اثر، پومودورو تکنیک، تیز پڑھنا)۔
    memory: {
      slug: "yaddasht",
      name: "یادداشت",
      h1: "یادداشت: یہ کیسے کام کرتی ہے اور اسے بہتر کیسے استعمال کریں",
      title: "یادداشت: یہ کیسے کام کرتی ہے، مضامین",
      description: "ورکنگ میموری، قلیل مدتی اور طویل مدتی یادداشت، بھول جانا اور یاد رکھنے کے طریقے: آسان زبان میں، ہر دعویٰ تحقیق کے ساتھ۔",
    },
    attention: {
      slug: "tawajjuh",
      name: "توجہ اور ارتکاز",
      h1: "توجہ اور ارتکاز: اصل میں کیا مدد کرتا ہے",
      title: "توجہ اور ارتکاز: مضامین",
      description: "توجہ کیسے کام کرتی ہے، ایک ساتھ کئی کام کرنے سے وقت کیوں ضائع ہوتا ہے اور ارتکاز کے کون سے طریقے تحقیق سے ثابت ہیں۔ پومودورو سے توجہ کے ٹیسٹ تک۔",
    },
    thinking: {
      slug: "hum-kaise-sochte-hain",
      name: "ہم کیسے سوچتے ہیں",
      h1: "ہم کیسے سوچتے ہیں: تعصبات، ذہنی شارٹ کٹ اور وجدان",
      title: "ہم کیسے سوچتے ہیں: ذہنی تعصبات",
      description: "ذہنی تعصبات، سوچ کے شارٹ کٹ اور وجدان: نفسیات ان کے بارے میں کیا جانتی ہے، چھوٹے تجربات کے ساتھ جو گھر پر آزمائے جا سکتے ہیں۔",
    },
    reading: {
      slug: "parhai",
      name: "مطالعہ اور سیکھنا",
      h1: "مطالعہ اور سیکھنا: رفتار، سمجھ، یادداشت",
      title: "مطالعہ، سمجھ اور سیکھنا",
      description: "کیا تیز پڑھنا کام کرتا ہے، آنکھ سطر پر کیسے چلتی ہے، ہم کتنی تیزی سے پڑھتے ہیں اور سمجھداری سے کیسے پڑھیں: تحقیق کی روشنی میں۔",
    },
    myths: {
      slug: "dimagh-ki-ghalat-fehmiyan",
      name: "دماغ کے بارے میں غلط فہمیاں",
      h1: "دماغ کے بارے میں غلط فہمیاں: تحقیق کیا کہتی ہے",
      title: "دماغ کے بارے میں غلط فہمیاں اور حقائق",
      description: "کیا دماغی ورزش مدد کرتی ہے، کیا ہم دماغ کا صرف 10% استعمال کرتے ہیں، کیا سیکھنے کے انداز حقیقت ہیں؟ عام عقائد بمقابلہ ڈیٹا۔",
    },
  },  hi: {
    // 05.12.2026: रूब्रिक लेखों के मुख्य शब्दों के अनुसार (वर्किंग मेमोरी, डनिंग क्रूगर प्रभाव, पोमोडोरो तकनीक, तेज़ी से पढ़ना)।
    memory: {
      slug: "yaaddasht",
      name: "याददाश्त",
      h1: "याददाश्त: यह कैसे काम करती है और इसका बेहतर इस्तेमाल कैसे करें",
      title: "याददाश्त: यह कैसे काम करती है, लेख",
      description: "वर्किंग मेमोरी, अल्पकालिक और दीर्घकालिक स्मृति, भूलना और याद रखने के तरीक़े: आसान भाषा में, हर दावा शोध के साथ।",
    },
    attention: {
      slug: "dhyan",
      name: "ध्यान और एकाग्रता",
      h1: "ध्यान और एकाग्रता: असल में क्या मदद करता है",
      title: "ध्यान और एकाग्रता: लेख",
      description: "ध्यान कैसे काम करता है, एक साथ कई काम करने से समय क्यों बर्बाद होता है और एकाग्रता के कौन-से तरीक़े शोध से साबित हैं। पोमोडोरो से ध्यान के टेस्ट तक।",
    },
    thinking: {
      slug: "hum-kaise-sochte-hain",
      name: "हम कैसे सोचते हैं",
      h1: "हम कैसे सोचते हैं: पूर्वाग्रह, मानसिक शॉर्टकट और अंतर्ज्ञान",
      title: "हम कैसे सोचते हैं: संज्ञानात्मक पूर्वाग्रह",
      description: "संज्ञानात्मक पूर्वाग्रह, सोच के शॉर्टकट और अंतर्ज्ञान: मनोविज्ञान इनके बारे में क्या जानता है, छोटे प्रयोगों के साथ जो घर पर आज़माए जा सकते हैं।",
    },
    reading: {
      slug: "padhai",
      name: "पढ़ना और सीखना",
      h1: "पढ़ना और सीखना: गति, समझ, याददाश्त",
      title: "पढ़ना, समझना और सीखना",
      description: "क्या तेज़ी से पढ़ने की तकनीकें काम करती हैं, आँख पंक्ति पर कैसे चलती है, हम कितनी तेज़ी से पढ़ते हैं और समझदारी से कैसे पढ़ें: शोध के आधार पर।",
    },
    myths: {
      slug: "dimag-ke-mithak",
      name: "दिमाग़ के बारे में मिथक",
      h1: "दिमाग़ के बारे में मिथक: शोध क्या कहता है",
      title: "दिमाग़ के बारे में मिथक और तथ्य",
      description: "क्या ब्रेन ट्रेनिंग मदद करती है, क्या हम दिमाग़ का सिर्फ़ 10% इस्तेमाल करते हैं, क्या सीखने की शैलियाँ सच हैं? आम धारणाएँ बनाम डेटा।",
    },
  },  mr: {
    // 05.12.2026: विभाग लेखांच्या मुख्य शब्दांनुसार (वर्किंग मेमरी, डनिंग क्रुगर परिणाम, पोमोडोरो तंत्र, जलद वाचन).
    memory: {
      slug: "smaranshakti",
      name: "स्मरणशक्ती",
      h1: "स्मरणशक्ती: ती कशी काम करते आणि तिचा चांगला वापर कसा करावा",
      title: "स्मरणशक्ती: ती कशी काम करते, लेख",
      description: "वर्किंग मेमरी, अल्पकालीन आणि दीर्घकालीन स्मृती, विसरणे आणि लक्षात ठेवण्याच्या पद्धती: सोप्या भाषेत, प्रत्येक दावा संशोधनासह.",
    },
    attention: {
      slug: "laksha",
      name: "लक्ष आणि एकाग्रता",
      h1: "लक्ष आणि एकाग्रता: खरोखर काय मदत करते",
      title: "लक्ष आणि एकाग्रता: लेख",
      description: "लक्ष कसे काम करते, एकाच वेळी अनेक कामे केल्याने वेळ का वाया जातो आणि एकाग्रतेच्या कोणत्या पद्धती संशोधनाने सिद्ध आहेत. पोमोडोरोपासून लक्षाच्या चाचणीपर्यंत.",
    },
    thinking: {
      slug: "aapan-kase-vichar-karto",
      name: "आपण कसा विचार करतो",
      h1: "आपण कसा विचार करतो: पूर्वग्रह, मानसिक शॉर्टकट आणि अंतर्ज्ञान",
      title: "आपण कसा विचार करतो: बोधात्मक पूर्वग्रह",
      description: "बोधात्मक पूर्वग्रह, विचारांचे शॉर्टकट आणि अंतर्ज्ञान: मानसशास्त्राला त्यांच्याबद्दल काय माहीत आहे, घरी करून पाहता येतील अशा छोट्या प्रयोगांसह.",
    },
    reading: {
      slug: "vachan",
      name: "वाचन आणि शिकणे",
      h1: "वाचन आणि शिकणे: वेग, आकलन, स्मरणशक्ती",
      title: "वाचन, आकलन आणि शिकणे",
      description: "जलद वाचनाची तंत्रे काम करतात का, डोळा ओळीवर कसा फिरतो, आपण किती वेगाने वाचतो आणि हुशारीने अभ्यास कसा करावा: संशोधनाच्या आधारे.",
    },
    myths: {
      slug: "mendubaddal-gairsamaj",
      name: "मेंदूबद्दल गैरसमज",
      h1: "मेंदूबद्दल गैरसमज: संशोधन काय सांगते",
      title: "मेंदूबद्दल गैरसमज आणि तथ्ये",
      description: "ब्रेन ट्रेनिंग मदत करते का, आपण मेंदूचा फक्त 10% वापरतो का, शिकण्याच्या शैली खऱ्या आहेत का? प्रचलित समजुती विरुद्ध डेटा.",
    },
  },  ne: {
    // 06.12.2026: विभागहरू लेखका मुख्य शब्दअनुसार (वर्किङ मेमोरी, डनिङ क्रुगर प्रभाव, पोमोडोरो प्रविधि, छिटो पढ्ने तरिका)।
    memory: {
      slug: "smaran-shakti",
      name: "स्मरण शक्ति",
      h1: "स्मरण शक्ति: यो कसरी काम गर्छ र यसको राम्रो प्रयोग कसरी गर्ने",
      title: "स्मरण शक्ति: यो कसरी काम गर्छ, लेखहरू",
      description: "वर्किङ मेमोरी, अल्पकालीन र दीर्घकालीन स्मृति, बिर्सनु र सम्झने तरिका: सजिलो भाषामा, हरेक दाबी अनुसन्धानसहित।",
    },
    attention: {
      slug: "dhyan",
      name: "ध्यान र एकाग्रता",
      h1: "ध्यान र एकाग्रता: वास्तवमा के ले मद्दत गर्छ",
      title: "ध्यान र एकाग्रता: लेखहरू",
      description: "ध्यान कसरी काम गर्छ, एकैपटक धेरै काम गर्दा समय किन खेर जान्छ र एकाग्रताका कुन तरिका अनुसन्धानले प्रमाणित गरेका छन्। पोमोडोरोदेखि ध्यानको परीक्षणसम्म।",
    },
    thinking: {
      slug: "hami-kasari-sochchhau",
      name: "हामी कसरी सोच्छौं",
      h1: "हामी कसरी सोच्छौं: पूर्वाग्रह, मानसिक छोटो बाटो र अन्तर्ज्ञान",
      title: "हामी कसरी सोच्छौं: संज्ञानात्मक पूर्वाग्रह",
      description: "संज्ञानात्मक पूर्वाग्रह, सोचका छोटा बाटा र अन्तर्ज्ञान: मनोविज्ञानले यिनबारे के जान्छ, घरमै गर्न सकिने साना प्रयोगसहित।",
    },
    reading: {
      slug: "padhai",
      name: "पढाइ र सिकाइ",
      h1: "पढाइ र सिकाइ: गति, बुझाइ, स्मरण शक्ति",
      title: "पढाइ, बुझाइ र सिकाइ",
      description: "छिटो पढ्ने तरिकाले काम गर्छ कि गर्दैन, आँखा लाइनमा कसरी चल्छ, हामी कति छिटो पढ्छौं र बुद्धिमानीपूर्वक कसरी पढ्ने: अनुसन्धानको आधारमा।",
    },
    myths: {
      slug: "dimagbare-bhram",
      name: "दिमागबारे भ्रम",
      h1: "दिमागबारे भ्रम: अनुसन्धान के भन्छ",
      title: "दिमागबारे भ्रम र तथ्य",
      description: "के ब्रेन ट्रेनिङले मद्दत गर्छ, के हामी दिमागको 10% मात्र प्रयोग गर्छौं, के सिकाइका शैली साँचो हुन्? प्रचलित विश्वास बनाम डेटा।",
    },
  },  bn: {
    // 06.12.2026: বিভাগগুলো প্রবন্ধের মূল শব্দ অনুযায়ী (ওয়ার্কিং মেমোরি, ডানিং ক্রুগার ইফেক্ট, পোমোডোরো টেকনিক, দ্রুত পড়ার কৌশল)।
    memory: {
      slug: "smriti",
      name: "স্মৃতি",
      h1: "স্মৃতি: এটি কীভাবে কাজ করে আর কীভাবে ভালোভাবে কাজে লাগাবেন",
      title: "স্মৃতি: এটি কীভাবে কাজ করে, প্রবন্ধ",
      description: "ওয়ার্কিং মেমোরি, স্বল্পমেয়াদী ও দীর্ঘমেয়াদী স্মৃতি, ভুলে যাওয়া আর মনে রাখার কৌশল: সহজ ভাষায়, প্রতিটি দাবি গবেষণাসহ।",
    },
    attention: {
      slug: "monojog",
      name: "মনোযোগ ও একাগ্রতা",
      h1: "মনোযোগ ও একাগ্রতা: আসলে কী সাহায্য করে",
      title: "মনোযোগ ও একাগ্রতা: প্রবন্ধ",
      description: "মনোযোগ কীভাবে কাজ করে, একসঙ্গে অনেক কাজে সময় কেন নষ্ট হয় আর একাগ্রতার কোন কৌশল গবেষণায় প্রমাণিত। পোমোডোরো থেকে মনোযোগের টেস্ট পর্যন্ত।",
    },
    thinking: {
      slug: "amra-kivabe-bhabi",
      name: "আমরা কীভাবে ভাবি",
      h1: "আমরা কীভাবে ভাবি: পক্ষপাত, মানসিক শর্টকাট আর অন্তর্দৃষ্টি",
      title: "আমরা কীভাবে ভাবি: জ্ঞানীয় পক্ষপাত",
      description: "জ্ঞানীয় পক্ষপাত, চিন্তার শর্টকাট আর অন্তর্দৃষ্টি: মনোবিজ্ঞান এগুলো সম্পর্কে কী জানে, ঘরে বসে করা যায় এমন ছোট পরীক্ষাসহ।",
    },
    reading: {
      slug: "pora",
      name: "পড়া ও শেখা",
      h1: "পড়া ও শেখা: গতি, বোঝা, স্মৃতি",
      title: "পড়া, বোঝা আর শেখা",
      description: "দ্রুত পড়ার কৌশল কাজ করে কি না, চোখ লাইনে কীভাবে চলে, আমরা কত দ্রুত পড়ি আর কীভাবে বুদ্ধিমানের মতো পড়বেন: গবেষণার ভিত্তিতে।",
    },
    myths: {
      slug: "mostishko-niye-bhul-dharona",
      name: "মস্তিষ্ক নিয়ে ভুল ধারণা",
      h1: "মস্তিষ্ক নিয়ে ভুল ধারণা: গবেষণা কী বলে",
      title: "মস্তিষ্ক নিয়ে ভুল ধারণা আর সত্য",
      description: "ব্রেন ট্রেনিং কি সাহায্য করে, আমরা কি মস্তিষ্কের মাত্র 10% ব্যবহার করি, শেখার ধরন কি সত্যি? প্রচলিত বিশ্বাস বনাম তথ্য।",
    },
  },





  ar: {
    // 05.12.2026: أقسام حسب الكلمات الرئيسية للمقالات (الذاكرة العاملة، تأثير دانينغ كروجر، تقنية بومودورو، القراءة السريعة).
    memory: {
      slug: "althakira",
      name: "الذاكرة",
      h1: "الذاكرة: كيف تعمل وكيف تستفيد منها أكثر",
      title: "الذاكرة: مقالات عن طريقة عملها",
      description: "الذاكرة العاملة، الذاكرة قصيرة المدى وطويلة المدى، النسيان وطرق الحفظ: شرح واضح، وكل معلومة مدعومة بدراسة.",
    },
    attention: {
      slug: "altarkiz",
      name: "الانتباه والتركيز",
      h1: "الانتباه والتركيز: ما الذي يساعد فعلًا",
      title: "الانتباه والتركيز: مقالات",
      description: "كيف يعمل الانتباه، ولماذا يسرق تعدد المهام وقتك، وما طرق التركيز التي تدعمها الأبحاث. من تقنية بومودورو إلى اختبارات الانتباه.",
    },
    thinking: {
      slug: "kayf-nufakkir",
      name: "كيف نفكّر",
      h1: "كيف نفكّر: التحيزات والاختصارات الذهنية والحدس",
      title: "كيف نفكّر: التحيزات المعرفية",
      description: "التحيزات المعرفية والاختصارات الذهنية والحدس: ما يعرفه علم النفس عنها، مع تجارب صغيرة تجرّبها بنفسك.",
    },
    reading: {
      slug: "alqiraa",
      name: "القراءة والتعلّم",
      h1: "القراءة والتعلّم: السرعة والفهم والحفظ",
      title: "القراءة والفهم والتعلّم",
      description: "هل تنجح القراءة السريعة، كيف تتحرك العين على السطر، ما متوسط سرعة القراءة، وكيف تتعلّم بذكاء أكبر: بناءً على أبحاث القراءة.",
    },
    myths: {
      slug: "khurafat-aldimagh",
      name: "خرافات عن الدماغ",
      h1: "خرافات عن الدماغ: ماذا تقول الأبحاث",
      title: "خرافات عن الدماغ وحقائق",
      description: "هل تفيد ألعاب الذكاء الذاكرة؟ هل نستخدم 10% فقط من الدماغ؟ هل توجد أنماط تعلّم؟ نقارن الادعاءات الشائعة بالبيانات.",
    },
  },
  is: {
    // 17.12.2026: flokkar eftir aðalleitarorðum greinanna (vinnsluminni, Dunning-Kruger-áhrifin, Pomodoro-tæknin, hraðlestur). Tíðni KP vantar enn.
    memory: {
      slug: "minni",
      name: "Minni",
      h1: "Minni: hvernig það virkar og hvernig þú nýtir það betur",
      title: "Minni: greinar um hvernig minnið virkar",
      description: "Vinnsluminni, skammtíma- og langtímaminni, gleymska og minnistækni, á mannamáli og með rannsóknir á bak við hverja fullyrðingu.",
    },
    attention: {
      slug: "einbeiting",
      name: "Athygli og einbeiting",
      h1: "Athygli og einbeiting: það sem raunverulega hjálpar",
      title: "Athygli og einbeiting: greinar",
      description: "Hvernig athyglin virkar, hvers vegna fjölverkavinnsla kostar tíma og hvaða einbeitingaraðferðir rannsóknir styðja.",
    },
    thinking: {
      slug: "hvernig-vid-hugsum",
      name: "Hvernig við hugsum",
      h1: "Hvernig við hugsum: hugsanavillur, þumalputtareglur og innsæi",
      title: "Hvernig við hugsum: hugrænar skekkjur útskýrðar",
      description: "Hugsanavillur, hugrænar flýtileiðir og innsæi: hvað sálfræðin veit, með litlum tilraunum sem þú getur prófað heima.",
    },
    reading: {
      slug: "lestur",
      name: "Lestur og nám",
      h1: "Lestur og nám: hraði, skilningur, minni",
      title: "Hraðlestur, lesskilningur og nám",
      description: "Virkar hraðlestur, hvernig hreyfast augun eftir línunni og hvernig lærir maður betur, samkvæmt lestrarrannsóknum.",
    },
    myths: {
      slug: "mytur-um-heilann",
      name: "Mýtur um heilann",
      h1: "Mýtur um heilann: hvað rannsóknir segja",
      title: "Mýtur um heilann bornar saman við staðreyndir",
      description: "Hjálpar heilaþjálfun, notum við bara 10% heilans, eru til námsstílar? Vinsælar fullyrðingar bornar saman við gögn.",
    },
  },
  eu: {
    // 27.12.2026: atalak artikuluen gako nagusien arabera (laneko memoria, Dunning-Kruger efektua, pomodoro teknika, irakurketa azkarra).
    memory: {
      slug: "memoria",
      name: "Memoria",
      h1: "Memoria: nola funtzionatzen duen eta nola erabili hobeto",
      title: "Memoria: nola funtzionatzen duen azaltzen duten artikuluak",
      description: "Laneko memoria, epe laburreko eta luzeko memoria, ahaztea eta buruz ikasteko teknikak: argi azalduta, baieztapen bakoitza ikerketekin.",
    },
    attention: {
      slug: "arreta",
      name: "Arreta eta kontzentrazioa",
      h1: "Arreta eta kontzentrazioa: zerk laguntzen duen benetan",
      title: "Arreta eta kontzentrazioa: artikuluak",
      description: "Nola funtzionatzen duen arretak, zergatik kentzen duen denbora hainbat gauza batera egiteak eta zein kontzentrazio-teknikak duten oinarria.",
    },
    thinking: {
      slug: "nola-pentsatzen-dugu",
      name: "Nola pentsatzen dugu",
      h1: "Nola pentsatzen dugu: alborapenak, lasterbideak eta intuizioa",
      title: "Nola pentsatzen dugu: alborapen kognitiboak",
      description: "Alborapen kognitiboak, buruko lasterbideak eta intuizioa: zer dakien psikologiak, etxean proba ditzakezun esperimentu txikiekin.",
    },
    reading: {
      slug: "irakurketa",
      name: "Irakurketa eta ikasketa",
      h1: "Irakurketa eta ikasketa: abiadura, ulermena, memoria",
      title: "Irakurketa, ulermena eta ikasketa",
      description: "Funtzionatzen al du irakurketa azkarrak, nola mugitzen diren begiak lerroan eta nola ikasi hobeto: ikerketetan oinarrituta.",
    },
    myths: {
      slug: "garunari-buruzko-mitoak",
      name: "Garunari buruzko mitoak",
      h1: "Garunari buruzko mitoak: zer dioen ikerketak",
      title: "Garunari buruzko mitoak eta datuak",
      description: "Laguntzen al du garun-entrenamenduak, garunaren % 10 bakarrik erabiltzen al dugu, ba al dago ikasteko estilorik? Uste zabalduak datuekin alderatuta.",
    },
  },
  am: {
    // 27.12.2026: рубрики по главным ключам статей и подсказкам («የማስታወስ ችሎታ», «ትኩረት», «ንባብ»). STATUS_am.md.
    memory: {
      slug: "mastawes",
      name: "ማስታወስ",
      h1: "ማስታወስ፦ እንዴት እንደሚሠራ እና እንዴት በተሻለ እንደምንጠቀምበት",
      title: "ማስታወስ፦ ስለ ማስታወስ ችሎታ ጽሑፎች",
      description: "የሥራ ትውስታ፣ የአጭር እና የረጅም ጊዜ ትውስታ፣ መርሳት እና የማስታወሻ ዘዴዎች፦ በቀላል ቋንቋ፣ እያንዳንዱ ሐሳብ በጥናት ተደግፎ።",
    },
    attention: {
      slug: "tikuret",
      name: "ትኩረት",
      h1: "ትኩረት፦ በእርግጥ የሚረዳው ምንድን ነው?",
      title: "ትኩረት፦ ትኩረትን ስለ መጨመር ጽሑፎች",
      description: "ትኩረት እንዴት እንደሚሠራ፣ ብዙ ሥራን በአንድ ጊዜ መሥራት ለምን ጊዜ እንደሚያባክን እና በጥናት የተደገፉ የትኩረት ዘዴዎች።",
    },
    thinking: {
      slug: "astesaseb",
      name: "እንዴት እናስባለን",
      h1: "እንዴት እናስባለን፦ የአስተሳሰብ ስህተቶች እና ውስጣዊ ግንዛቤ",
      title: "እንዴት እናስባለን፦ የአስተሳሰብ ስህተቶች በቀላሉ",
      description: "የአስተሳሰብ ስህተቶች፣ የአእምሮ አቋራጮች እና ውስጣዊ ግንዛቤ፦ ሳይኮሎጂ የሚያውቀው፣ እቤትዎ ሊሞክሯቸው ከሚችሉ ትንንሽ ሙከራዎች ጋር።",
    },
    reading: {
      slug: "nibab",
      name: "ንባብ እና ጥናት",
      h1: "ንባብ እና ጥናት፦ ፍጥነት፣ መረዳት፣ ማስታወስ",
      title: "ፈጣን ንባብ፣ መረዳት እና ጥናት",
      description: "ፈጣን ንባብ ይሠራል? ዓይን በመስመር ላይ እንዴት ይንቀሳቀሳል? እንዴትስ በተሻለ እንማራለን? በንባብ ላይ የተደረጉ ጥናቶች የሚሉት።",
    },
    myths: {
      slug: "ye-aemiro-afetarikoch",
      name: "ስለ አእምሮ የተሳሳቱ እምነቶች",
      h1: "ስለ አእምሮ የተሳሳቱ እምነቶች እና ጥናቶች የሚሉት",
      title: "ስለ አእምሮ የተሳሳቱ እምነቶች እና እውነታው",
      description: "የአእምሮ ጨዋታዎች ይረዳሉ? የምንጠቀመው የአእምሯችንን 10% ብቻ ነው? የመማር ስልቶች አሉ? የታወቁ አባባሎች ከመረጃ ጋር ሲነጻጸሩ።",
    },
  },
  af: {
    // 20.12.2026: rubrieke volgens die artikels se hoofsleutelwoorde (werkgeheue, Dunning-Kruger-effek, Pomodoro-tegniek, spoedlees). KP-frekwensies kom nog.
    memory: {
      slug: "geheue",
      name: "Geheue",
      h1: "Geheue: hoe dit werk en hoe jy dit beter gebruik",
      title: "Geheue: artikels oor hoe die geheue werk",
      description: "Werkgeheue, korttermyn- en langtermyngeheue, vergeet en geheuetegnieke, in gewone taal en met navorsing agter elke bewering.",
    },
    attention: {
      slug: "konsentrasie",
      name: "Aandag en konsentrasie",
      h1: "Aandag en konsentrasie: wat regtig help",
      title: "Aandag en konsentrasie: artikels",
      description: "Hoe aandag werk, waarom multitaak tyd kos en watter konsentrasietegnieke deur navorsing gesteun word.",
    },
    thinking: {
      slug: "hoe-ons-dink",
      name: "Hoe ons dink",
      h1: "Hoe ons dink: denkfoute, vuistreëls en intuïsie",
      title: "Hoe ons dink: kognitiewe sydighede verduidelik",
      description: "Denkfoute, kognitiewe kortpaaie en intuïsie: wat die sielkunde weet, met klein eksperimente wat jy tuis kan probeer.",
    },
    reading: {
      slug: "lees",
      name: "Lees en leer",
      h1: "Lees en leer: spoed, begrip, geheue",
      title: "Spoedlees, leesbegrip en leer",
      description: "Werk spoedlees, hoe beweeg die oë langs die reël en hoe leer 'n mens beter, volgens leesnavorsing.",
    },
    myths: {
      slug: "breinmites",
      name: "Mites oor die brein",
      h1: "Mites oor die brein: wat navorsing sê",
      title: "Mites oor die brein teenoor die feite",
      description: "Help breinoefeninge, gebruik ons net 10% van ons brein, bestaan leerstyle? Gewilde bewerings vergelyk met die data.",
    },
  },
  gl: {
    // 27.12.2026: rúbricas segundo as palabras clave principais dos artigos (memoria de traballo, efecto Dunning-Kruger, técnica pomodoro, lectura rápida).
    memory: {
      slug: "memoria",
      name: "Memoria",
      h1: "Memoria: como funciona e como usala mellor",
      title: "Memoria: artigos sobre como funciona",
      description: "Memoria de traballo, memoria a curto e longo prazo, esquecemento e técnicas para memorizar: explicado con claridade, cada afirmación con estudos.",
    },
    attention: {
      slug: "atencion",
      name: "Atención e concentración",
      h1: "Atención e concentración: que axuda de verdade",
      title: "Atención e concentración: artigos",
      description: "Como funciona a atención, por que facer varias cousas á vez rouba tempo e que técnicas de concentración teñen base. Do pomodoro aos tests de atención.",
    },
    thinking: {
      slug: "como-pensamos",
      name: "Como pensamos",
      h1: "Como pensamos: nesgos, atallos e intuición",
      title: "Como pensamos: nesgos cognitivos",
      description: "Nesgos cognitivos, atallos mentais e intuición: que sabe a psicoloxía, con pequenos experimentos que podes probar na casa.",
    },
    reading: {
      slug: "lectura",
      name: "Lectura e estudo",
      h1: "Lectura e estudo: velocidade, comprensión, memoria",
      title: "Lectura, comprensión e estudo",
      description: "Funciona a lectura rápida, como se moven os ollos pola liña, a que velocidade lemos e como estudar mellor: baseado en estudos.",
    },
    myths: {
      slug: "mitos-sobre-o-cerebro",
      name: "Mitos sobre o cerebro",
      h1: "Mitos sobre o cerebro: que di a investigación",
      title: "Mitos e feitos sobre o cerebro",
      description: "Axuda o adestramento cerebral, usamos só o 10 % do cerebro, existen os estilos de aprendizaxe? Crenzas populares fronte aos datos.",
    },
  },
  rm: {
    // 27.12.2026: rubricas tenor ils pleds-clav dals artitgels (memoria da lavur, effect Dunning-Kruger, metoda Pomodoro, leger pli svelt).
    memory: {
      slug: "memoria",
      name: "Memoria",
      h1: "Memoria: co ch'ella funcziuna e co la duvrar meglier",
      title: "Memoria: artitgels davart co ch'ella funcziuna",
      description: "Memoria da lavur, memoria curta e lunga, emblidar e tecnicas per tegnair endament: declerà simpel e cun perscrutaziun davos mintga constataziun.",
    },
    attention: {
      slug: "concentraziun",
      name: "Attenziun e concentraziun",
      h1: "Attenziun e concentraziun: tge che gida propi",
      title: "Attenziun e concentraziun: artitgels",
      description: "Co che l'attenziun funcziuna, pertge che far pliras chaussas a medem temp custa temp e tge tecnicas da concentraziun che la perscrutaziun sustegna.",
    },
    thinking: {
      slug: "co-che-nus-pensain",
      name: "Co che nus pensain",
      h1: "Co che nus pensain: sbagls da patratg, reglas simplas ed intuiziun",
      title: "Co che nus pensain: sbagls da patratg declerads",
      description: "Sbagls da patratg, scursanidas cognitivas ed intuiziun: tge che la psicologia sa, cun pitschens experiments che ti pos far a chasa.",
    },
    reading: {
      slug: "leger-ed-emprender",
      name: "Leger ed emprender",
      h1: "Leger ed emprender: sveltezza, chapientscha, memoria",
      title: "Leger pli svelt, chapir ed emprender",
      description: "Funcziuna la lectura svelta, co sa movan ils egls per lung da la lingia e co emprenda ins meglier, tenor la perscrutaziun da la lectura.",
    },
    myths: {
      slug: "mitus-dal-tscharve",
      name: "Mitus davart il tscharvè",
      h1: "Mitus davart il tscharvè: tge che la perscrutaziun di",
      title: "Mitus davart il tscharvè e quai ch'è vair",
      description: "Gida il trenament dal tscharvè, duvrain nus mo 10% dal tscharvè, datti tips d'emprender? Pretensiuns popularas cumparegliadas cun las datas.",
    },
  },
  qa: {
    reading: {
      slug: "reading-qa",
      name: "Reading (QA)",
      h1: "Reading (QA)",
      title: "Reading (QA)",
      description: "QA topic hub.",
    },
  },
  ta: {
    // 06.12.2026: பிரிவுகள் கட்டுரைகளின் முக்கியச் சொற்களின்படி (வொர்க்கிங் மெமரி, டன்னிங் க்ருகர் விளைவு, பொமோடோரோ நுட்பம், வேகமாக படிப்பது எப்படி).
    memory: {
      slug: "ninaivu",
      name: "நினைவு",
      h1: "நினைவு: அது எப்படி வேலை செய்கிறது, அதை எப்படி நன்றாகப் பயன்படுத்துவது",
      title: "நினைவு எப்படி வேலை செய்கிறது: கட்டுரைகள்",
      description: "வொர்க்கிங் மெமரி, குறுகிய கால மற்றும் நீண்ட கால நினைவு, மறதி, நினைவில் வைக்கும் உத்திகள்: எளிய மொழியில், ஒவ்வொரு கூற்றுக்கும் ஆய்வு ஆதாரத்துடன்.",
    },
    attention: {
      slug: "kavanam",
      name: "கவனமும் ஒருமுனைப்பும்",
      h1: "கவனமும் ஒருமுனைப்பும்: உண்மையில் எது உதவுகிறது",
      title: "கவனமும் ஒருமுனைப்பும்: கட்டுரைகள்",
      description: "கவனம் எப்படி வேலை செய்கிறது, ஒரே நேரத்தில் பல வேலைகள் ஏன் நேரத்தை வீணாக்குகின்றன, எந்த உத்திகள் ஆய்வுகளில் நிரூபிக்கப்பட்டவை. பொமோடோரோ முதல் கவனச் சோதனை வரை.",
    },
    thinking: {
      slug: "naam-eppadi-sindhikkirom",
      name: "நாம் எப்படிச் சிந்திக்கிறோம்",
      h1: "நாம் எப்படிச் சிந்திக்கிறோம்: சார்புகள், மனக் குறுக்குவழிகள், உள்ளுணர்வு",
      title: "நாம் எப்படிச் சிந்திக்கிறோம்: அறிவாற்றல் சார்புகள்",
      description: "அறிவாற்றல் சார்புகள், சிந்தனையின் குறுக்குவழிகள், உள்ளுணர்வு: உளவியல் இவற்றைப் பற்றி என்ன அறிந்திருக்கிறது, வீட்டிலேயே செய்யக்கூடிய சிறு சோதனைகளுடன்.",
    },
    reading: {
      slug: "vasippu",
      name: "வாசிப்பு மற்றும் கற்றல்",
      h1: "வாசிப்பு மற்றும் கற்றல்: வேகம், புரிதல், நினைவு",
      title: "வாசிப்பு, புரிதல், கற்றல்",
      description: "வேகமாகப் படிக்கும் உத்திகள் பலன் தருமா, கண் வரியில் எப்படி நகர்கிறது, நாம் எவ்வளவு வேகமாகப் படிக்கிறோம்: ஆய்வுகளின் அடிப்படையில்.",
    },
    myths: {
      slug: "moolai-patri-thavarana-nambikkaigal",
      name: "மூளை பற்றிய தவறான நம்பிக்கைகள்",
      h1: "மூளை பற்றிய தவறான நம்பிக்கைகள்: ஆய்வுகள் என்ன சொல்கின்றன",
      title: "மூளை பற்றிய தவறான நம்பிக்கைகளும் உண்மைகளும்",
      description: "மூளைப் பயிற்சி உதவுமா, நாம் மூளையின் 10% மட்டுமே பயன்படுத்துகிறோமா, கற்றல் பாணிகள் உண்மையா? பரவலான நம்பிக்கைகள் எதிர் தரவுகள்.",
    },
  },
  te: {
    // 06.12.2026: రుబ్రిక్‌లు వ్యాసాల ప్రధాన పదాల ప్రకారం (వర్కింగ్ మెమరీ, డన్నింగ్ క్రూగర్ ప్రభావం, పొమోడోరో టెక్నిక్, వేగంగా చదవడం ఎలా).
    memory: {
      slug: "gnapakashakti",
      name: "జ్ఞాపకశక్తి",
      h1: "జ్ఞాపకశక్తి: అది ఎలా పనిచేస్తుంది, దాన్ని బాగా ఎలా వాడుకోవాలి",
      title: "జ్ఞాపకశక్తి ఎలా పనిచేస్తుంది: వ్యాసాలు",
      description: "వర్కింగ్ మెమరీ, స్వల్పకాలిక, దీర్ఘకాలిక జ్ఞాపకశక్తి, మరపు, గుర్తుంచుకునే పద్ధతులు: సులభమైన భాషలో, ప్రతి వాదనకు పరిశోధన ఆధారంతో.",
    },
    attention: {
      slug: "ekagrata",
      name: "శ్రద్ధ, ఏకాగ్రత",
      h1: "శ్రద్ధ, ఏకాగ్రత: నిజంగా ఏది సహాయపడుతుంది",
      title: "శ్రద్ధ, ఏకాగ్రత: వ్యాసాలు",
      description: "శ్రద్ధ ఎలా పనిచేస్తుంది, ఒకేసారి చాలా పనులు ఎందుకు సమయాన్ని వృథా చేస్తాయి, ఏ పద్ధతులు పరిశోధనల్లో నిరూపితమయ్యాయి. పొమోడోరో నుంచి శ్రద్ధ పరీక్ష వరకు.",
    },
    thinking: {
      slug: "manam-ela-alochistamu",
      name: "మనం ఎలా ఆలోచిస్తాం",
      h1: "మనం ఎలా ఆలోచిస్తాం: పక్షపాతాలు, మనసు దగ్గరి దారులు, అంతర్బుద్ధి",
      title: "మనం ఎలా ఆలోచిస్తాం: కాగ్నిటివ్ పక్షపాతాలు",
      description: "కాగ్నిటివ్ పక్షపాతాలు, ఆలోచనలో దగ్గరి దారులు, అంతర్బుద్ధి: మనస్తత్వశాస్త్రానికి వీటి గురించి ఏం తెలుసు, ఇంట్లోనే చేయగల చిన్న ప్రయోగాలతో.",
    },
    reading: {
      slug: "pathanam",
      name: "పఠనం, అభ్యాసం",
      h1: "పఠనం, అభ్యాసం: వేగం, అవగాహన, జ్ఞాపకం",
      title: "పఠనం, అవగాహన, అభ్యాసం",
      description: "వేగంగా చదివే పద్ధతులు పనిచేస్తాయా, కన్ను వరుసపై ఎలా కదులుతుంది, మనం ఎంత వేగంగా చదువుతాం: పరిశోధనల ఆధారంగా.",
    },
    myths: {
      slug: "medadu-gurinchi-apohalu",
      name: "మెదడు గురించి అపోహలు",
      h1: "మెదడు గురించి అపోహలు: పరిశోధనలు ఏం చెబుతున్నాయి",
      title: "మెదడు గురించి అపోహలు, వాస్తవాలు",
      description: "మెదడు శిక్షణ సహాయపడుతుందా, మనం మెదడులో 10% మాత్రమే వాడుతామా, అభ్యాస శైలులు నిజమేనా? ప్రచారంలో ఉన్న నమ్మకాలు వర్సెస్ డేటా.",
    },
  },
  gu: {
    // 07.12.2026: રુબ્રિક લેખોના મુખ્ય શબ્દો પ્રમાણે (યાદશક્તિ વધારવાના ઉપાય, એકાગ્રતા, ઝડપી વાંચન).
    memory: {
      slug: "yaadshakti",
      name: "યાદશક્તિ",
      h1: "યાદશક્તિ: તે કેવી રીતે કામ કરે છે અને તેનો વધુ સારો ઉપયોગ કેવી રીતે કરવો",
      title: "યાદશક્તિ કેવી રીતે કામ કરે છે: લેખ",
      description: "વર્કિંગ મેમરી, ટૂંકા ગાળાની અને લાંબા ગાળાની યાદશક્તિ, ભૂલી જવું અને યાદ રાખવાની રીતો: સરળ ભાષામાં, દરેક દાવા પાછળ સંશોધનના આધાર સાથે.",
    },
    attention: {
      slug: "ekagrata",
      name: "ધ્યાન અને એકાગ્રતા",
      h1: "ધ્યાન અને એકાગ્રતા: ખરેખર શું મદદ કરે છે",
      title: "ધ્યાન અને એકાગ્રતા: લેખ",
      description: "ધ્યાન કેવી રીતે કામ કરે છે, એકસાથે ઘણાં કામ કેમ સમય બગાડે છે અને કઈ રીતો સંશોધનમાં સાબિત થઈ છે. પોમોડોરોથી ધ્યાનના ટેસ્ટ સુધી.",
    },
    thinking: {
      slug: "aapne-kevi-rite-vichariye",
      name: "આપણે કેવી રીતે વિચારીએ છીએ",
      h1: "આપણે કેવી રીતે વિચારીએ છીએ: પક્ષપાત, મનના ટૂંકા રસ્તા અને અંતઃપ્રેરણા",
      title: "આપણે કેવી રીતે વિચારીએ છીએ: કૉગ્નિટિવ પક્ષપાત",
      description: "કૉગ્નિટિવ પક્ષપાત, વિચારવાના ટૂંકા રસ્તા અને અંતઃપ્રેરણા: મનોવિજ્ઞાન તેમના વિશે શું જાણે છે, ઘરે જ કરી શકાય તેવા નાના પ્રયોગો સાથે.",
    },
    reading: {
      slug: "vanchan",
      name: "વાંચન અને અભ્યાસ",
      h1: "વાંચન અને અભ્યાસ: ઝડપ, સમજ અને યાદ",
      title: "વાંચન, સમજ અને અભ્યાસ",
      description: "ઝડપી વાંચનની રીતો કામ કરે છે કે નહીં, આંખ લીટી પર કેવી રીતે ફરે છે અને આપણે કેટલું ઝડપથી વાંચીએ છીએ: સંશોધનના આધારે.",
    },
    myths: {
      slug: "magaj-vishe-maanyataao",
      name: "મગજ વિશેની માન્યતાઓ",
      h1: "મગજ વિશેની માન્યતાઓ: સંશોધન શું કહે છે",
      title: "મગજ વિશેની માન્યતાઓ અને હકીકતો",
      description: "મગજની તાલીમ મદદ કરે છે? શું આપણે મગજનો ફક્ત 10% જ વાપરીએ છીએ, અને શીખવાની શૈલીઓ સાચી છે? પ્રચલિત માન્યતાઓ સામે ડેટા.",
    },
  },
  kn: {
    // 07.12.2026: ರುಬ್ರಿಕ್ ಲೇಖನಗಳ ಮುಖ್ಯ ಪದಗಳ ಪ್ರಕಾರ (ನೆನಪಿನ ಶಕ್ತಿ ಹೆಚ್ಚಿಸಲು, ಏಕಾಗ್ರತೆ, ವೇಗವಾಗಿ ಓದುವುದು).
    memory: {
      slug: "nenapu",
      name: "ನೆನಪು",
      h1: "ನೆನಪು: ಅದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ಚೆನ್ನಾಗಿ ಬಳಸುವುದು ಹೇಗೆ",
      title: "ನೆನಪು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಲೇಖನಗಳು",
      description: "ವರ್ಕಿಂಗ್ ಮೆಮೊರಿ, ಅಲ್ಪಾವಧಿ ಮತ್ತು ದೀರ್ಘಾವಧಿ ನೆನಪು, ಮರೆಯುವುದು ಮತ್ತು ನೆನಪಿಟ್ಟುಕೊಳ್ಳುವ ವಿಧಾನಗಳು: ಸರಳ ಭಾಷೆಯಲ್ಲಿ, ಪ್ರತಿ ಹೇಳಿಕೆಯ ಹಿಂದೆ ಸಂಶೋಧನೆಯ ಆಧಾರದೊಂದಿಗೆ.",
    },
    attention: {
      slug: "ekagrate",
      name: "ಗಮನ ಮತ್ತು ಏಕಾಗ್ರತೆ",
      h1: "ಗಮನ ಮತ್ತು ಏಕಾಗ್ರತೆ: ನಿಜವಾಗಿ ಏನು ಸಹಾಯ ಮಾಡುತ್ತದೆ",
      title: "ಗಮನ ಮತ್ತು ಏಕಾಗ್ರತೆ: ಲೇಖನಗಳು",
      description: "ಗಮನ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಒಮ್ಮೆಗೇ ಹಲವು ಕೆಲಸಗಳು ಏಕೆ ಸಮಯ ವ್ಯರ್ಥ ಮಾಡುತ್ತವೆ ಮತ್ತು ಯಾವ ವಿಧಾನಗಳು ಸಂಶೋಧನೆಯಲ್ಲಿ ಸಾಬೀತಾಗಿವೆ. ಪೊಮೊಡೊರೊದಿಂದ ಗಮನದ ಪರೀಕ್ಷೆಗಳವರೆಗೆ.",
    },
    thinking: {
      slug: "navu-hege-yochisutteve",
      name: "ನಾವು ಹೇಗೆ ಯೋಚಿಸುತ್ತೇವೆ",
      h1: "ನಾವು ಹೇಗೆ ಯೋಚಿಸುತ್ತೇವೆ: ಪಕ್ಷಪಾತಗಳು, ಮನಸ್ಸಿನ ಒಳದಾರಿಗಳು ಮತ್ತು ಅಂತಃಪ್ರಜ್ಞೆ",
      title: "ನಾವು ಹೇಗೆ ಯೋಚಿಸುತ್ತೇವೆ: ಅರಿವಿನ ಪಕ್ಷಪಾತಗಳು",
      description: "ಅರಿವಿನ ಪಕ್ಷಪಾತಗಳು, ಯೋಚನೆಯ ಒಳದಾರಿಗಳು ಮತ್ತು ಅಂತಃಪ್ರಜ್ಞೆ: ಮನೋವಿಜ್ಞಾನಕ್ಕೆ ಅವುಗಳ ಬಗ್ಗೆ ಏನು ತಿಳಿದಿದೆ, ಮನೆಯಲ್ಲೇ ಮಾಡಬಹುದಾದ ಸಣ್ಣ ಪ್ರಯೋಗಗಳೊಂದಿಗೆ.",
    },
    reading: {
      slug: "oduvike",
      name: "ಓದು ಮತ್ತು ಅಧ್ಯಯನ",
      h1: "ಓದು ಮತ್ತು ಅಧ್ಯಯನ: ವೇಗ, ಅರ್ಥ ಮತ್ತು ನೆನಪು",
      title: "ಓದು, ಅರ್ಥಗ್ರಹಿಕೆ ಮತ್ತು ಅಧ್ಯಯನ",
      description: "ವೇಗದ ಓದಿನ ವಿಧಾನಗಳು ಕೆಲಸ ಮಾಡುತ್ತವೆಯೇ, ಕಣ್ಣು ಸಾಲಿನ ಮೇಲೆ ಹೇಗೆ ಚಲಿಸುತ್ತದೆ ಮತ್ತು ನಾವು ಎಷ್ಟು ವೇಗವಾಗಿ ಓದುತ್ತೇವೆ: ಸಂಶೋಧನೆಯ ಆಧಾರದಲ್ಲಿ.",
    },
    myths: {
      slug: "medulina-bagge-mithyegalu",
      name: "ಮೆದುಳಿನ ಬಗ್ಗೆ ಮಿಥ್ಯೆಗಳು",
      h1: "ಮೆದುಳಿನ ಬಗ್ಗೆ ಮಿಥ್ಯೆಗಳು: ಸಂಶೋಧನೆ ಏನು ಹೇಳುತ್ತದೆ",
      title: "ಮೆದುಳಿನ ಬಗ್ಗೆ ಮಿಥ್ಯೆಗಳು ಮತ್ತು ಸತ್ಯಗಳು",
      description: "ಮೆದುಳಿನ ತರಬೇತಿ ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ? ನಾವು ಮೆದುಳಿನ 10% ಮಾತ್ರ ಬಳಸುತ್ತೇವೆಯೇ, ಕಲಿಕೆಯ ಶೈಲಿಗಳು ನಿಜವೇ? ಜನಪ್ರಿಯ ನಂಬಿಕೆಗಳ ಎದುರು ದತ್ತಾಂಶ.",
    },
  },
  ml: {
    // 17.12.2026: റബ്രിക് ലേഖനങ്ങളുടെ പ്രധാന വാക്കുകൾ അനുസരിച്ച് (ഓർമ്മശക്തി, ശ്രദ്ധ, വേഗത്തിൽ വായിക്കാൻ).
    memory: {
      slug: "orma",
      name: "ഓർമ്മ",
      h1: "ഓർമ്മ: അത് എങ്ങനെ പ്രവർത്തിക്കുന്നു, എങ്ങനെ നന്നായി ഉപയോഗിക്കാം",
      title: "ഓർമ്മ എങ്ങനെ പ്രവർത്തിക്കുന്നു: ലേഖനങ്ങൾ",
      description: "വർക്കിംഗ് മെമ്മറി, ഹ്രസ്വകാല, ദീർഘകാല ഓർമ്മ, മറവി, ഓർത്തുവയ്ക്കാനുള്ള രീതികൾ: ലളിതമായ ഭാഷയിൽ, ഓരോ വാദത്തിനും ഗവേഷണത്തിന്റെ പിൻബലത്തോടെ.",
    },
    attention: {
      slug: "shraddha",
      name: "ശ്രദ്ധയും ഏകാഗ്രതയും",
      h1: "ശ്രദ്ധയും ഏകാഗ്രതയും: യഥാർത്ഥത്തിൽ സഹായിക്കുന്നത് എന്ത്",
      title: "ശ്രദ്ധയും ഏകാഗ്രതയും: ലേഖനങ്ങൾ",
      description: "ശ്രദ്ധ എങ്ങനെ പ്രവർത്തിക്കുന്നു, ഒരേസമയം പല ജോലികൾ എന്തുകൊണ്ട് സമയം കളയുന്നു, ഏത് രീതികൾ ഗവേഷണത്തിൽ തെളിഞ്ഞു. പോമോഡോറോ മുതൽ ടെസ്റ്റുകൾ വരെ.",
    },
    thinking: {
      slug: "nammal-engane-chinthikkunnu",
      name: "നമ്മൾ എങ്ങനെ ചിന്തിക്കുന്നു",
      h1: "നമ്മൾ എങ്ങനെ ചിന്തിക്കുന്നു: പക്ഷപാതങ്ങൾ, മനസ്സിന്റെ കുറുക്കുവഴികൾ, അന്തർജ്ഞാനം",
      title: "നമ്മൾ എങ്ങനെ ചിന്തിക്കുന്നു: കോഗ്നിറ്റീവ് ബയസുകൾ",
      description: "കോഗ്നിറ്റീവ് ബയസുകൾ, ചിന്തയുടെ കുറുക്കുവഴികൾ, അന്തർജ്ഞാനം: മനഃശാസ്ത്രത്തിന് ഇവയെക്കുറിച്ച് എന്തറിയാം, വീട്ടിൽത്തന്നെ ചെയ്യാവുന്ന ചെറിയ പരീക്ഷണങ്ങളോടെ.",
    },
    reading: {
      slug: "vayana",
      name: "വായനയും പഠനവും",
      h1: "വായനയും പഠനവും: വേഗം, ഗ്രഹണം, ഓർമ്മ",
      title: "വായന, ഗ്രഹണം, പഠനം",
      description: "വേഗത്തിലുള്ള വായനയുടെ രീതികൾ ഫലിക്കുമോ, കണ്ണ് വരിയിലൂടെ എങ്ങനെ നീങ്ങുന്നു, നമ്മൾ എത്ര വേഗത്തിൽ വായിക്കുന്നു: ഗവേഷണത്തിന്റെ അടിസ്ഥാനത്തിൽ.",
    },
    myths: {
      slug: "thalachorine-kurichulla-mithyakal",
      name: "തലച്ചോറിനെക്കുറിച്ചുള്ള മിഥ്യകൾ",
      h1: "തലച്ചോറിനെക്കുറിച്ചുള്ള മിഥ്യകൾ: ഗവേഷണം പറയുന്നത്",
      title: "തലച്ചോറിനെക്കുറിച്ചുള്ള മിഥ്യകളും വസ്തുതകളും",
      description: "ബ്രെയിൻ ട്രെയിനിംഗ് സഹായിക്കുമോ? നമ്മൾ തലച്ചോറിന്റെ 10% മാത്രമാണോ ഉപയോഗിക്കുന്നത്, പഠനശൈലികൾ യഥാർത്ഥമാണോ? ജനപ്രിയ വിശ്വാസങ്ങൾക്കെതിരെ ഡാറ്റ.",
    },
  },
  th: {
    // 17.12.2026: ตามคำหลักของบทความในหมวด (ความจำ, สมาธิ, การอ่านเร็ว)
    memory: {
      slug: "khwam-cham",
      name: "ความจำ",
      h1: "ความจำ: ทำงานอย่างไร และใช้ให้ดีขึ้นได้อย่างไร",
      title: "ความจำทำงานอย่างไร: บทความ",
      description: "ความจำใช้งาน ความจำระยะสั้นและระยะยาว การลืม และเทคนิคการจำ อธิบายแบบเข้าใจง่าย ทุกข้อมูลมีงานวิจัยรองรับ",
    },
    attention: {
      slug: "samathi",
      name: "สมาธิและการโฟกัส",
      h1: "สมาธิและการโฟกัส: อะไรช่วยได้จริง",
      title: "สมาธิและการโฟกัส: บทความ",
      description: "สมาธิทำงานอย่างไร ทำไมการทำหลายอย่างพร้อมกันทำให้เสียเวลา และเทคนิคไหนที่งานวิจัยรองรับ ตั้งแต่โพโมโดโรไปจนถึงแบบทดสอบ",
    },
    thinking: {
      slug: "kan-khit",
      name: "เราคิดอย่างไร",
      h1: "เราคิดอย่างไร: อคติ ทางลัดทางความคิด และสัญชาตญาณ",
      title: "เราคิดอย่างไร: อคติทางความคิด",
      description: "อคติทางความคิด ทางลัดของสมอง และสัญชาตญาณ: จิตวิทยารู้อะไรเกี่ยวกับวิธีคิดของเรา พร้อมการทดลองเล็ก ๆ ที่ลองทำเองได้",
    },
    reading: {
      slug: "kan-an",
      name: "การอ่านและการเรียนรู้",
      h1: "การอ่านและการเรียนรู้: ความเร็ว ความเข้าใจ ความจำ",
      title: "การอ่าน ความเข้าใจ และการเรียนรู้",
      description: "เทคนิคอ่านเร็วได้ผลจริงไหม สายตาเคลื่อนไปตามบรรทัดอย่างไร และเราอ่านได้เร็วแค่ไหน อ้างอิงจากงานวิจัยด้านการอ่าน",
    },
    myths: {
      slug: "khwam-chuea-rueang-samong",
      name: "ความเชื่อผิด ๆ เรื่องสมอง",
      h1: "ความเชื่อผิด ๆ เรื่องสมอง: งานวิจัยว่าอย่างไร",
      title: "ความเชื่อผิด ๆ และข้อเท็จจริงเรื่องสมอง",
      description: "เกมฝึกสมองช่วยได้จริงไหม เราใช้สมองแค่ 10% จริงหรือ สไตล์การเรียนรู้มีจริงไหม เทียบความเชื่อยอดนิยมกับข้อมูล",
    },
  },
  ko: {
    // 17.12.2026: 주제 글의 핵심어 기준 (기억력, 집중력, 속독)
    memory: {
      slug: "gieokryeok",
      name: "기억력",
      h1: "기억력: 어떻게 작동하고 어떻게 더 잘 쓸 수 있을까",
      title: "기억력은 어떻게 작동할까: 글 모음",
      description: "작업 기억, 단기 기억과 장기 기억, 망각, 암기 기법을 쉽게 설명해요. 모든 주장에 연구 근거를 달았고, 직접 해 볼 테스트도 있어요.",
    },
    attention: {
      slug: "jipjungryeok",
      name: "집중력",
      h1: "집중력: 실제로 도움이 되는 것",
      title: "집중력 높이는 방법: 글 모음",
      description: "주의력은 어떻게 작동하는지, 멀티태스킹은 왜 시간을 잡아먹는지, 연구로 확인된 집중 기법은 무엇인지. 뽀모도로부터 테스트까지.",
    },
    thinking: {
      slug: "sago",
      name: "우리는 어떻게 생각할까",
      h1: "우리는 어떻게 생각할까: 편향, 휴리스틱, 직관",
      title: "우리는 어떻게 생각할까: 인지 편향",
      description: "인지 편향, 생각의 지름길, 직관: 심리학이 우리의 사고방식에 대해 아는 것, 그리고 집에서 직접 해 볼 수 있는 작은 실험과 퀴즈.",
    },
    reading: {
      slug: "dokseo",
      name: "읽기와 공부",
      h1: "읽기와 공부: 속도, 이해, 기억",
      title: "읽기, 이해, 공부",
      description: "속독은 정말 효과가 있을까, 눈은 줄을 따라 어떻게 움직일까, 우리는 얼마나 빨리 읽을까. 읽기 연구를 바탕으로 쉽게 설명해요.",
    },
    myths: {
      slug: "noe-sinhwa",
      name: "뇌에 관한 오해",
      h1: "뇌에 관한 오해: 연구는 뭐라고 할까",
      title: "뇌에 관한 오해와 사실",
      description: "두뇌 훈련은 효과가 있을까? 우리는 정말 뇌의 10%만 쓸까, 학습 스타일은 존재할까? 흔한 믿음을 연구 데이터와 하나씩 비교해요.",
    },
  },
  pa: {
    // 17.12.2026: ਰੁਬਰਿਕ ਲੇਖਾਂ ਦੇ ਮੁੱਖ ਸ਼ਬਦਾਂ ਮੁਤਾਬਕ (ਯਾਦਦਾਸ਼ਤ, ਧਿਆਨ, ਤੇਜ਼ ਪੜ੍ਹਨਾ).
    memory: {
      slug: "yaaddasht",
      name: "ਯਾਦਦਾਸ਼ਤ",
      h1: "ਯਾਦਦਾਸ਼ਤ: ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ ਅਤੇ ਇਸ ਨੂੰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਕਿਵੇਂ ਵਰਤੀਏ",
      title: "ਯਾਦਦਾਸ਼ਤ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ: ਲੇਖ",
      description: "ਵਰਕਿੰਗ ਮੈਮਰੀ, ਥੋੜ੍ਹੇ ਅਤੇ ਲੰਮੇ ਸਮੇਂ ਦੀ ਯਾਦਦਾਸ਼ਤ, ਭੁੱਲਣਾ ਅਤੇ ਯਾਦ ਰੱਖਣ ਦੇ ਤਰੀਕੇ: ਸੌਖੀ ਬੋਲੀ ਵਿੱਚ, ਹਰ ਗੱਲ ਪਿੱਛੇ ਖੋਜ ਦਾ ਆਧਾਰ।",
    },
    attention: {
      slug: "dhian",
      name: "ਧਿਆਨ ਅਤੇ ਇਕਾਗਰਤਾ",
      h1: "ਧਿਆਨ ਅਤੇ ਇਕਾਗਰਤਾ: ਅਸਲ ਵਿੱਚ ਕੀ ਮਦਦ ਕਰਦਾ ਹੈ",
      title: "ਧਿਆਨ ਅਤੇ ਇਕਾਗਰਤਾ: ਲੇਖ",
      description: "ਧਿਆਨ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ, ਇੱਕੋ ਵੇਲੇ ਕਈ ਕੰਮ ਸਮਾਂ ਕਿਉਂ ਗਵਾਉਂਦੇ ਹਨ ਅਤੇ ਕਿਹੜੇ ਤਰੀਕੇ ਖੋਜ ਵਿੱਚ ਸਾਬਤ ਹੋਏ। ਪੋਮੋਡੋਰੋ ਤੋਂ ਧਿਆਨ ਦੇ ਟੈਸਟਾਂ ਤੱਕ।",
    },
    thinking: {
      slug: "asin-kiven-sochde-han",
      name: "ਅਸੀਂ ਕਿਵੇਂ ਸੋਚਦੇ ਹਾਂ",
      h1: "ਅਸੀਂ ਕਿਵੇਂ ਸੋਚਦੇ ਹਾਂ: ਪੱਖਪਾਤ, ਮਨ ਦੇ ਛੋਟੇ ਰਸਤੇ ਅਤੇ ਅੰਤਰ-ਗਿਆਨ",
      title: "ਅਸੀਂ ਕਿਵੇਂ ਸੋਚਦੇ ਹਾਂ: ਬੋਧਾਤਮਕ ਪੱਖਪਾਤ",
      description: "ਬੋਧਾਤਮਕ ਪੱਖਪਾਤ, ਸੋਚ ਦੇ ਛੋਟੇ ਰਸਤੇ ਅਤੇ ਅੰਤਰ-ਗਿਆਨ: ਮਨੋਵਿਗਿਆਨ ਇਨ੍ਹਾਂ ਬਾਰੇ ਕੀ ਜਾਣਦਾ ਹੈ, ਘਰ ਬੈਠੇ ਕੀਤੇ ਜਾ ਸਕਣ ਵਾਲੇ ਛੋਟੇ ਤਜਰਬਿਆਂ ਸਮੇਤ।",
    },
    reading: {
      slug: "parhai",
      name: "ਪੜ੍ਹਨਾ ਅਤੇ ਪੜ੍ਹਾਈ",
      h1: "ਪੜ੍ਹਨਾ ਅਤੇ ਪੜ੍ਹਾਈ: ਰਫ਼ਤਾਰ, ਸਮਝ ਅਤੇ ਯਾਦਦਾਸ਼ਤ",
      title: "ਪੜ੍ਹਨਾ, ਸਮਝ ਅਤੇ ਪੜ੍ਹਾਈ",
      description: "ਕੀ ਤੇਜ਼ ਪੜ੍ਹਨ ਦੇ ਤਰੀਕੇ ਕੰਮ ਕਰਦੇ ਹਨ, ਅੱਖ ਸਤਰ ਉੱਤੇ ਕਿਵੇਂ ਚੱਲਦੀ ਹੈ ਅਤੇ ਅਸੀਂ ਕਿੰਨਾ ਤੇਜ਼ ਪੜ੍ਹਦੇ ਹਾਂ: ਖੋਜ ਦੇ ਆਧਾਰ ਉੱਤੇ।",
    },
    myths: {
      slug: "dimag-bare-mithan",
      name: "ਦਿਮਾਗ ਬਾਰੇ ਮਿੱਥਾਂ",
      h1: "ਦਿਮਾਗ ਬਾਰੇ ਮਿੱਥਾਂ: ਖੋਜ ਕੀ ਕਹਿੰਦੀ ਹੈ",
      title: "ਦਿਮਾਗ ਬਾਰੇ ਮਿੱਥਾਂ ਅਤੇ ਤੱਥ",
      description: "ਕੀ ਦਿਮਾਗੀ ਕਸਰਤ ਮਦਦ ਕਰਦੀ ਹੈ? ਕੀ ਅਸੀਂ ਦਿਮਾਗ ਦਾ ਸਿਰਫ਼ 10% ਵਰਤਦੇ ਹਾਂ, ਕੀ ਸਿੱਖਣ ਦੀਆਂ ਸ਼ੈਲੀਆਂ ਸੱਚ ਹਨ? ਆਮ ਮਾਨਤਾਵਾਂ ਬਨਾਮ ਡਾਟਾ।",
    },
  },
  km: {
    // 17.12.2026: តាមពាក្យគន្លឹះនៃអត្ថបទ (បង្កើនការចងចាំ ការផ្ដោតអារម្មណ៍ អានលឿន)។
    memory: {
      slug: "kar-changcham",
      name: "ការចងចាំ",
      h1: "ការចងចាំ៖ របៀបដែលវាដំណើរការ និងរបៀបប្រើវាឱ្យបានល្អ",
      title: "ការចងចាំដំណើរការយ៉ាងដូចម្ដេច៖ អត្ថបទ",
      description: "អង្គចងចាំធ្វើការ ការចងចាំរយៈពេលខ្លី និងរយៈពេលវែង ការភ្លេច និងវិធីចងចាំ៖ ពន្យល់ងាយៗ ដោយរាល់ការអះអាងមានការស្រាវជ្រាវគាំទ្រ។",
    },
    attention: {
      slug: "kar-phtaot-aromma",
      name: "ការយកចិត្តទុកដាក់ និងការផ្ដោតអារម្មណ៍",
      h1: "ការយកចិត្តទុកដាក់ និងការផ្ដោតអារម្មណ៍៖ អ្វីដែលពិតជាជួយ",
      title: "ការផ្ដោតអារម្មណ៍ និងការយកចិត្តទុកដាក់៖ អត្ថបទ",
      description: "ការយកចិត្តទុកដាក់ដំណើរការយ៉ាងដូចម្ដេច ហេតុអ្វីការធ្វើកិច្ចការច្រើនក្នុងពេលតែមួយខាតពេល និងវិធីណាដែលការស្រាវជ្រាវបញ្ជាក់។ ពី Pomodoro ដល់តេស្តការផ្ដោតអារម្មណ៍។",
    },
    thinking: {
      slug: "robieb-yeung-kitt",
      name: "របៀបយើងគិត",
      h1: "របៀបយើងគិត៖ ភាពលម្អៀង ផ្លូវកាត់នៃគំនិត និងវិចារណញាណ",
      title: "របៀបយើងគិត៖ ភាពលម្អៀងនៃការយល់ដឹង",
      description: "ភាពលម្អៀងនៃការយល់ដឹង ផ្លូវកាត់នៃការគិត និងវិចារណញាណ៖ អ្វីដែលចិត្តវិទ្យាដឹងអំពីវា ជាមួយការពិសោធខ្លីៗដែលអ្នកអាចធ្វើនៅផ្ទះ។",
    },
    reading: {
      slug: "kar-an",
      name: "ការអាន និងការសិក្សា",
      h1: "ការអាន និងការសិក្សា៖ ល្បឿន ការយល់ និងការចងចាំ",
      title: "ការអាន ការយល់អត្ថបទ និងការសិក្សា",
      description: "តើវិធីអានលឿនដំណើរការឬទេ ភ្នែករំកិលលើបន្ទាត់យ៉ាងដូចម្ដេច និងយើងអានលឿនប៉ុណ្ណា៖ ផ្អែកលើការស្រាវជ្រាវ។",
    },
    myths: {
      slug: "chomnueu-khos-pi-khuorkbal",
      name: "ជំនឿខុសអំពីខួរក្បាល",
      h1: "ជំនឿខុសអំពីខួរក្បាល៖ អ្វីដែលការស្រាវជ្រាវនិយាយ",
      title: "ជំនឿខុស និងការពិតអំពីខួរក្បាល",
      description: "តើការហ្វឹកហាត់ខួរក្បាលជួយឬទេ? តើយើងប្រើខួរក្បាលតែ 10% ពិតមែនទេ ហើយរចនាប័ទ្មរៀនសូត្រមានពិតឬ? ទិន្នន័យទល់នឹងជំនឿដែលពេញនិយម។",
    },
  },
  ky: {
    // 17.12.2026: рубрики по главным ключам статей (жумушчу эс тутум, Даннинг — Крюгер эффектиси, Помодоро ыкмасы, тез окуу).
    memory: {
      slug: "es-tutum",
      name: "Эс тутум",
      h1: "Эс тутум: кантип иштейт жана аны кантип жакшыраак колдонуу керек",
      title: "Эс тутум: ал кантип иштейт — макалалар",
      description: "Жумушчу, кыска мөөнөттүү жана узак мөөнөттүү эс тутум, унутуу жана эстеп калуу ыкмалары: түшүнүктүү тил менен, ар бир ырастоонун артында изилдөө бар.",
    },
    attention: {
      slug: "konul-buruu",
      name: "Көңүл буруу жана топтолуу",
      h1: "Көңүл буруу жана топтолуу: чындыгында эмне жардам берет",
      title: "Көңүл буруу жана топтолуу: макалалар",
      description: "Көңүл кантип иштейт, бир убакта бир нече иш кылуу эмне үчүн убакыт алат жана топтолуунун кайсы ыкмаларын изилдөөлөр колдойт.",
    },
    thinking: {
      slug: "biz-kantip-oylonobuz",
      name: "Биз кантип ойлонобуз",
      h1: "Биз кантип ойлонобуз: когнитивдик бурмалоолор, кыска жолдор жана интуиция",
      title: "Биз кантип ойлонобуз: когнитивдик бурмалоолор",
      description: "Ой жүгүртүүдөгү каталар, акылдын кыска жолдору жана интуиция: психология алар тууралуу эмнени билет, өзүңүз жасай турган кичине тажрыйбалар менен.",
    },
    reading: {
      slug: "okuu",
      name: "Окуу жана үйрөнүү",
      h1: "Окуу жана үйрөнүү: ылдамдык, түшүнүү, эстеп калуу",
      title: "Окуу, түшүнүү жана үйрөнүү",
      description: "Тез окуу иштейби, көз сап боюнча кантип жылат жана кантип акылдуураак үйрөнүү керек: окуу боюнча изилдөөлөр эмнени билсе, ошол боюнча.",
    },
    myths: {
      slug: "mee-tuuraluu-mifter",
      name: "Мээ тууралуу мифтер",
      h1: "Мээ тууралуу мифтер: изилдөөлөр эмне дейт",
      title: "Мээ тууралуу мифтер жана фактылар",
      description: "Логикалык оюндар жардам береби, биз мээнин 10 % гана колдонобузбу, үйрөнүүнүн «стилдери» барбы? Популярдуу ырастоолор маалыматтар менен салыштырылат.",
    },
  },
  my: {
    // 17.12.2026: ကဏ္ဍ ဆောင်းပါးများရဲ့ အဓိက စကားလုံးအတိုင်း (မှတ်ဉာဏ်ကောင်းအောင်၊ အာရုံစူးစိုက်မှု၊ အမြန်စာဖတ်နည်း)။
    memory: {
      slug: "hmattnyan",
      name: "မှတ်ဉာဏ်",
      h1: "မှတ်ဉာဏ်: ဘယ်လို အလုပ်လုပ်လဲ၊ ဘယ်လို ပိုကောင်းကောင်း သုံးမလဲ",
      title: "မှတ်ဉာဏ် ဘယ်လို အလုပ်လုပ်လဲ: ဆောင်းပါးများ",
      description: "လုပ်ဆောင်ဆဲ မှတ်ဉာဏ်၊ ရေတို နှင့် ရေရှည် မှတ်ဉာဏ်၊ မေ့လျော့ခြင်း နှင့် မှတ်သားနည်းများ: ရိုးရှင်းတဲ့ ဘာသာစကားနဲ့၊ ပြောချက်တိုင်းကို သုတေသနနဲ့ ထောက်ခံထားပါတယ်။",
    },
    attention: {
      slug: "aryone-sootsite-hmu",
      name: "အာရုံ နှင့် အာရုံစူးစိုက်မှု",
      h1: "အာရုံစူးစိုက်မှု: တကယ် အထောက်အကူ ဖြစ်တာ ဘာလဲ",
      title: "အာရုံ နှင့် အာရုံစူးစိုက်မှု: ဆောင်းပါးများ",
      description: "အာရုံ ဘယ်လို အလုပ်လုပ်လဲ၊ အလုပ်များစွာ တပြိုင်နက် လုပ်ရင် အချိန် ဘာကြောင့် ကုန်လဲ၊ သုတေသနက ထောက်ခံတဲ့ အာရုံစိုက်နည်းများ။",
    },
    thinking: {
      slug: "thinking",
      name: "ကျွန်ုပ်တို့ ဘယ်လို တွေးလဲ",
      h1: "ကျွန်ုပ်တို့ ဘယ်လို တွေးလဲ: ဘက်လိုက်မှု၊ စိတ်ရဲ့ ဖြတ်လမ်းနှင့် အလိုလိုသိစိတ်",
      title: "ကျွန်ုပ်တို့ ဘယ်လို တွေးလဲ: အသိဉာဏ် ဘက်လိုက်မှုများ",
      description: "အသိဉာဏ် ဘက်လိုက်မှုများ၊ တွေးခေါ်မှု ဖြတ်လမ်းများနှင့် အလိုလိုသိစိတ်: စိတ်ပညာက ဘာသိလဲ၊ အိမ်မှာ ကိုယ်တိုင် စမ်းနိုင်တဲ့ စမ်းသပ်ချက် အသေးလေးတွေနဲ့။",
    },
    reading: {
      slug: "sarphat-chin",
      name: "စာဖတ်ခြင်း နှင့် လေ့လာခြင်း",
      h1: "စာဖတ်ခြင်း နှင့် လေ့လာခြင်း: မြန်နှုန်း၊ နားလည်မှု နှင့် မှတ်ဉာဏ်",
      title: "စာဖတ်ခြင်း၊ နားလည်မှု နှင့် လေ့လာခြင်း",
      description: "အမြန်စာဖတ်နည်းတွေ တကယ် အလုပ်ဖြစ်လား၊ မျက်လုံးက စာကြောင်းပေါ်မှာ ဘယ်လို ရွေ့လဲ၊ ဘယ်လောက် မြန်မြန် ဖတ်နိုင်လဲ: သုတေသနကို အခြေခံပြီး။",
    },
    myths: {
      slug: "oknauk-anyo",
      name: "ဦးနှောက်အကြောင်း အယူအဆ အမှားများ",
      h1: "ဦးနှောက်အကြောင်း အယူအဆ အမှားများ: သုတေသနက ဘာပြောလဲ",
      title: "ဦးနှောက်အကြောင်း အယူအဆ အမှားများနှင့် အမှန်တရား",
      description: "ဦးနှောက် လေ့ကျင့်ခန်းက တကယ် အကျိုးရှိလား။ ဦးနှောက်ရဲ့ 10% ပဲ သုံးတာ မှန်လား။ လူကြိုက်များတဲ့ ယုံကြည်ချက်တွေကို အချက်အလက်နဲ့ ယှဉ်ကြည့်ပါ။",
    },
  },
  az: {
    // 18.12.2026: rubrikalar məqalələrin əsas açar sözlərinə görə (yaddaşı gücləndirmək, diqqət, sürətli oxu).
    memory: {
      slug: "yaddas",
      name: "Yaddaş",
      h1: "Yaddaş: necə işləyir və ondan necə daha yaxşı istifadə etmək olar",
      title: "Yaddaş necə işləyir: məqalələr",
      description: "İşçi yaddaş, qısamüddətli və uzunmüddətli yaddaş, unutma və yadda saxlama üsulları — sadə dillə, hər iddianın arxasında tədqiqat.",
    },
    attention: {
      slug: "diqqet",
      name: "Diqqət və fokus",
      h1: "Diqqət və fokus: həqiqətən nə kömək edir",
      title: "Diqqət və diqqəti cəmləmək: məqalələr",
      description: "Diqqət necə işləyir, bir neçə işi eyni anda görmək niyə vaxt aparır və hansı üsullar tədqiqatlarda özünü doğruldub: Pomodorodan diqqət testlərinə qədər.",
    },
    thinking: {
      slug: "nece-dusunuruk",
      name: "Necə düşünürük",
      h1: "Necə düşünürük: təhriflər, zehni qısayollar və intuisiya",
      title: "Necə düşünürük: koqnitiv təhriflər",
      description: "Koqnitiv təhriflər, düşüncənin qısayolları və intuisiya: psixologiya bunlar haqqında nə bilir — evdə edə biləcəyiniz kiçik təcrübələrlə.",
    },
    reading: {
      slug: "oxu",
      name: "Oxu və öyrənmə",
      h1: "Oxu və öyrənmə: sürət, anlama və yadda saxlama",
      title: "Oxu, anlama və öyrənmə: məqalələr",
      description: "Sürətli oxu texnikaları işləyirmi, göz sətir boyunca necə hərəkət edir və biz nə qədər sürətlə oxuyuruq — tədqiqatlara əsaslanaraq.",
    },
    myths: {
      slug: "beyin-haqqinda-mifler",
      name: "Beyin haqqında miflər",
      h1: "Beyin haqqında miflər: tədqiqatlar nə deyir",
      title: "Beyin haqqında miflər və faktlar",
      description: "Beyin məşqləri kömək edirmi? Beynimizin cəmi 10%-ni işlədirik, öyrənmə üslubları var? Məşhur fikirlərin qarşısında faktlar.",
    },
  },
  uz: {
    // 18.12.2026: bo‘limlar maqolalarning asosiy kalit so‘zlari bo‘yicha (ishchi xotira, Danning — Kryuger effekti, pomodoro texnikasi, tez o‘qish).
    memory: {
      slug: "xotira",
      name: "Xotira",
      h1: "Xotira: qanday ishlaydi va undan qanday yaxshiroq foydalanish mumkin",
      title: "Xotira: u qanday ishlashi haqida maqolalar",
      description: "Ishchi xotira, qisqa va uzoq muddatli xotira, unutish va eslab qolish usullari — tushunarli tilda, har bir da’vo tadqiqot bilan.",
    },
    attention: {
      slug: "diqqat",
      name: "Diqqat va jamlanish",
      h1: "Diqqat va jamlanish: haqiqatan nima yordam beradi",
      title: "Diqqat va jamlanish: maqolalar",
      description: "Diqqat qanday ishlaydi, nega bir vaqtda ko‘p ish qilish vaqtni o‘g‘irlaydi va jamlanishning qaysi usullari asosli. Pomodorodan diqqat testlarigacha.",
    },
    thinking: {
      slug: "qanday-fikrlaymiz",
      name: "Qanday fikrlaymiz",
      h1: "Qanday fikrlaymiz: kognitiv xatolar, yorliqlar va sezgi",
      title: "Qanday fikrlaymiz: kognitiv xatolar",
      description: "Kognitiv xatolar, fikrlashdagi qisqa yo‘llar va sezgi: psixologiya ular haqida nima biladi, uyda sinab ko‘rsa bo‘ladigan kichik tajribalar bilan.",
    },
    reading: {
      slug: "oqish",
      name: "O‘qish va o‘rganish",
      h1: "O‘qish va o‘rganish: tezlik, tushunish, xotira",
      title: "O‘qish, tushunish va o‘rganish",
      description: "Tez o‘qish ishlaydimi, ko‘z satr bo‘ylab qanday harakatlanadi va qanday qilib yaxshiroq o‘rganish mumkin — tadqiqotlarga tayangan holda.",
    },
    myths: {
      slug: "miya-haqidagi-afsonalar",
      name: "Miya haqidagi afsonalar",
      h1: "Miya haqidagi afsonalar: tadqiqotlar nima deydi",
      title: "Miya haqidagi afsonalar va faktlar",
      description: "Miya mashqlari foyda beradimi, miyaning atigi 10 foizini ishlatamizmi, o‘rganish uslublari bormi? Mashhur qarashlar va ma’lumotlar.",
    },
  },
  zh: {
    // 2026-12-17：依分類文章的關鍵字（記憶力、專注力、速讀）
    memory: { slug: "jiyili", name: "記憶力", h1: "記憶力：如何運作，又該怎麼善用", title: "記憶力如何運作：文章", description: "工作記憶、短期與長期記憶、遺忘和記憶技巧，用淺白的方式說明，每個說法都附上研究根據，還有可以自己做的測驗。" },
    attention: { slug: "zhuanzhuli", name: "專注力", h1: "專注力：真正有幫助的是什麼", title: "如何提升專注力：文章", description: "注意力如何運作、一心多用為什麼浪費時間，以及哪些專注技巧有研究支持。從番茄鐘到線上測驗，一次看懂。" },
    thinking: { slug: "siwei", name: "我們如何思考", h1: "我們如何思考：偏誤、捷思與直覺", title: "我們如何思考：認知偏誤", description: "認知偏誤、思考捷徑與直覺：心理學對我們思考方式的了解，以及可以在家自己動手做的小實驗和小測驗。" },
    reading: { slug: "yuedu", name: "閱讀與學習", h1: "閱讀與學習：速度、理解與記憶", title: "閱讀、理解與學習", description: "速讀真的有用嗎？眼睛如何沿著一行字移動？我們讀得有多快？以閱讀研究為基礎，用淺白的方式說明。" },
    myths: { slug: "danao-misi", name: "大腦迷思", h1: "大腦迷思：研究怎麼說", title: "大腦迷思與事實", description: "大腦訓練有效嗎？我們真的只用了大腦的 10% 嗎？學習風格真的存在嗎？把常見說法一一和研究資料對照。" },
  },
  zhs: {
    // 2026-12-17：依分类文章的关键词（记忆力、专注力、速读）
    memory: { slug: "jiyili", name: "记忆力", h1: "记忆力：如何运作，又该怎么用好", title: "记忆力如何运作：文章", description: "工作记忆、短时与长时记忆、遗忘和记忆技巧，用通俗的方式讲清楚，每个说法都附有研究依据，还有可以自己做的测试。" },
    attention: { slug: "zhuanzhuli", name: "专注力", h1: "专注力：真正有用的是什么", title: "如何提高专注力：文章", description: "注意力如何运作、一心多用为什么浪费时间，以及哪些专注技巧有研究支持。从番茄钟到在线测试，一次讲明白。" },
    thinking: { slug: "siwei", name: "我们如何思考", h1: "我们如何思考：偏差、启发式与直觉", title: "我们如何思考：认知偏差", description: "认知偏差、思维捷径与直觉：心理学对我们思考方式的了解，以及可以在家自己动手做的小实验和小测验。" },
    reading: { slug: "yuedu", name: "阅读与学习", h1: "阅读与学习：速度、理解与记忆", title: "阅读、理解与学习", description: "速读真的有用吗？眼睛如何沿着一行字移动？我们读得有多快？以阅读研究为基础，用通俗的方式讲清楚。" },
    myths: { slug: "danao-wuqu", name: "大脑误区", h1: "大脑误区：研究怎么说", title: "大脑误区与事实", description: "大脑训练有用吗？我们真的只用了大脑的 10% 吗？学习风格真的存在吗？把常见说法逐一和研究数据对照。" },
  },
  hy: {
    // 19.12.2026: ռուբրիկաներ ըստ հոդվածների հիմնական բանալիների (հիշողության զարգացում, արագ ընթերցանություն, Պոմոդորո)։
    memory: {
      slug: "hishoghutyun",
      name: "Հիշողություն",
      h1: "Հիշողություն. ինչպես է աշխատում և ինչպես ավելի լավ օգտվել դրանից",
      title: "Ինչպես է աշխատում հիշողությունը. հոդվածներ",
      description: "Աշխատանքային, կարճաժամկետ և երկարաժամկետ հիշողություն, մոռացում և հիշելու ձևեր՝ պարզ բառերով, ամեն պնդման հետևում՝ հետազոտություն։",
    },
    attention: {
      slug: "ushadrutyun",
      name: "Ուշադրություն և կենտրոնացում",
      h1: "Ուշադրություն և կենտրոնացում. ինչն է իրականում օգնում",
      title: "Ուշադրություն և կենտրոնացում. հոդվածներ",
      description: "Ինչպես է աշխատում ուշադրությունը, ինչու է միաժամանակ մի քանի գործ անելը ժամանակ խլում և որ մեթոդներն են արդարացել հետազոտություններում՝ Պոմոդորոյից մինչև ուշադրության թեստեր։",
    },
    thinking: {
      slug: "inchpes-enq-mtatsum",
      name: "Ինչպես ենք մտածում",
      h1: "Ինչպես ենք մտածում. աղավաղումներ, մտքի կարճ ճանապարհներ և ինտուիցիա",
      title: "Ինչպես ենք մտածում. կոգնիտիվ աղավաղումներ",
      description: "Կոգնիտիվ աղավաղումներ, մտածողության կարճ ճանապարհներ և ինտուիցիա. ինչ գիտի հոգեբանությունը դրանց մասին՝ փոքր փորձերով, որ կարող եք անել տանը։",
    },
    reading: {
      slug: "yntertsanutyun",
      name: "Ընթերցանություն և ուսում",
      h1: "Ընթերցանություն և ուսում. արագություն, ըմբռնում, հիշում",
      title: "Ընթերցանություն, ըմբռնում և ուսում. հոդվածներ",
      description: "Աշխատո՞ւմ են արագ ընթերցանության տեխնիկաները, ինչպես է աչքը շարժվում տողի երկայնքով և որքան արագ ենք կարդում՝ ըստ հետազոտությունների։",
    },
    myths: {
      slug: "ugheghi-masin-araspelner",
      name: "Առասպելներ ուղեղի մասին",
      h1: "Առասպելներ ուղեղի մասին. ինչ են ասում հետազոտությունները",
      title: "Առասպելներ և փաստեր ուղեղի մասին",
      description: "Օգնո՞ւմ են ուղեղի մարզումները, օգտագործո՞ւմ ենք ուղեղի ընդամենը 10%-ը, կա՞ն ուսման ոճեր։ Տարածված կարծիքներ՝ փաստերի դիմաց։",
    },
  },
  ka: {
    // 19.12.2026: რუბრიკები სტატიების მთავარი საკვანძო სიტყვებით (მეხსიერების გაუმჯობესება, სწრაფი კითხვა, პომოდორო).
    memory: {
      slug: "mekhsiereba",
      name: "მეხსიერება",
      h1: "მეხსიერება: როგორ მუშაობს და როგორ გამოვიყენოთ უკეთ",
      title: "როგორ მუშაობს მეხსიერება: სტატიები",
      description: "სამუშაო, მოკლევადიანი და გრძელვადიანი მეხსიერება, დავიწყება და დამახსოვრების ხერხები — მარტივად, ყოველი მტკიცების უკან კვლევით.",
    },
    attention: {
      slug: "yuradgheba",
      name: "ყურადღება და კონცენტრაცია",
      h1: "ყურადღება და კონცენტრაცია: რა გეხმარებათ სინამდვილეში",
      title: "ყურადღება და კონცენტრაცია: სტატიები",
      description: "როგორ მუშაობს ყურადღება, რატომ წაგართმევთ დროს რამდენიმე საქმის ერთდროულად კეთება და რომელი მეთოდები გამართლდა კვლევებში — პომოდოროდან ყურადღების ტესტებამდე.",
    },
    thinking: {
      slug: "rogor-vazrovnebt",
      name: "როგორ ვაზროვნებთ",
      h1: "როგორ ვაზროვნებთ: დამახინჯებები, აზრის მოკლე გზები და ინტუიცია",
      title: "როგორ ვაზროვნებთ: კოგნიტური დამახინჯებები",
      description: "კოგნიტური დამახინჯებები, აზროვნების მოკლე გზები და ინტუიცია: რა იცის მათზე ფსიქოლოგიამ — პატარა ექსპერიმენტებით, რომლებსაც სახლში გააკეთებთ.",
    },
    reading: {
      slug: "kitkhva",
      name: "კითხვა და სწავლა",
      h1: "კითხვა და სწავლა: სიჩქარე, გაგება, დამახსოვრება",
      title: "კითხვა, გაგება და სწავლა: სტატიები",
      description: "მუშაობს თუ არა სწრაფი კითხვის ტექნიკები, როგორ მოძრაობს თვალი სტრიქონზე და რამდენად სწრაფად ვკითხულობთ — კვლევების მიხედვით.",
    },
    myths: {
      slug: "mitebi-tvinze",
      name: "მითები ტვინზე",
      h1: "მითები ტვინზე: რას ამბობს კვლევა",
      title: "მითები და ფაქტები ტვინზე",
      description: "ეხმარება თუ არა ტვინის ვარჯიშები? მართლა ვიყენებთ ტვინის მხოლოდ 10%-ს, არსებობს სწავლის სტილები? პოპულარული აზრები ფაქტების წინაშე.",
    },
  },
  zu: {
    // 27.12.2026: рубрики по главным словам статей (ukuthuthukisa inkumbulo, ukufunda ngokushesha, Pomodoro).
    memory: {
      slug: "inkumbulo",
      name: "Inkumbulo",
      h1: "Inkumbulo: isebenza kanjani nokuthi uyisebenzise kahle kanjani",
      title: "Inkumbulo isebenza kanjani: izindatshana",
      description: "Inkumbulo yokusebenza, eyesikhashana neyesikhathi eside, ukukhohlwa nezindlela zokukhumbula — ngolimi olulula nocwaningo olusekela konke.",
    },
    attention: {
      slug: "ukugxila",
      name: "Ukunaka nokugxila",
      h1: "Ukunaka nokugxila: yini esiza ngempela",
      title: "Ukunaka nokugxila: izindatshana",
      description: "Ukunaka kusebenza kanjani, kungani ukwenza izinto eziningi kanyekanye kudla isikhathi, nezindlela zokugxila ezisekelwa ucwaningo, njenge-Pomodoro.",
    },
    thinking: {
      slug: "indlela-esicabanga-ngayo",
      name: "Indlela esicabanga ngayo",
      h1: "Indlela esicabanga ngayo: amaphutha okucabanga, izindlela ezinqamulelayo nomuzwa wangaphakathi",
      title: "Indlela esicabanga ngayo: amaphutha okucabanga",
      description: "Amaphutha okucabanga, izindlela ezinqamulelayo nomuzwa wangaphakathi: okwaziwa yisayensi yengqondo, nezivivinyo ezincane ongazenza ekhaya.",
    },
    reading: {
      slug: "ukufunda",
      name: "Ukufunda",
      h1: "Ukufunda: isivinini, ukuqonda nokukhumbula",
      title: "Ukufunda, ukuqonda nokukhumbula: izindatshana",
      description: "Ingabe izindlela zokufunda ngokushesha ziyasebenza, amehlo ahamba kanjani emgqeni nokuthi sifunda ngesivinini esingakanani — ngokocwaningo.",
    },
    myths: {
      slug: "izinkolelo-ngobuchopho",
      name: "Izinkolelo ngobuchopho",
      h1: "Izinkolelo ngobuchopho: ucwaningo luthini",
      title: "Izinkolelo namaqiniso ngobuchopho",
      description: "Ingabe ukuqeqesha ubuchopho kuyasiza? Sisebenzisa u-10% kuphela wobuchopho? Zikhona izitayela zokufunda? Izinkolelo ezidumile ziqhathaniswa namaqiniso.",
    },
  },
  sw: {
    // 19.12.2026: makundi kwa maneno makuu ya makala (jinsi ya kuongeza kumbukumbu, kusoma kwa haraka, Pomodoro).
    memory: {
      slug: "kumbukumbu",
      name: "Kumbukumbu",
      h1: "Kumbukumbu: inavyofanya kazi na jinsi ya kuitumia vizuri zaidi",
      title: "Kumbukumbu inavyofanya kazi: makala",
      description: "Kumbukumbu ya kufanyia kazi, ya muda mfupi na ya muda mrefu, kusahau na njia za kukumbuka — kwa lugha rahisi, kila dai likiwa na utafiti.",
    },
    attention: {
      slug: "umakini",
      name: "Umakini na kulenga akili",
      h1: "Umakini na kulenga akili: kinachosaidia kweli",
      title: "Umakini na kulenga akili: makala",
      description: "Umakini unavyofanya kazi, kwa nini kufanya mambo mengi kwa wakati mmoja kunakula muda na mbinu zipi zimethibitishwa na tafiti — kutoka Pomodoro hadi majaribio ya umakini.",
    },
    thinking: {
      slug: "tunavyofikiri",
      name: "Tunavyofikiri",
      h1: "Tunavyofikiri: upotoshaji, njia za mkato za akili na hisia za ndani",
      title: "Tunavyofikiri: upotoshaji wa utambuzi",
      description: "Upotoshaji wa utambuzi, njia za mkato za kufikiri na hisia za ndani: saikolojia inajua nini kuhusu hayo — na majaribio madogo unayoweza kufanya nyumbani.",
    },
    reading: {
      slug: "kusoma",
      name: "Kusoma na kujifunza",
      h1: "Kusoma na kujifunza: kasi, uelewa na kukumbuka",
      title: "Kusoma, kuelewa na kujifunza: makala",
      description: "Je, mbinu za kusoma kwa haraka zinafanya kazi, jicho linavyotembea kwenye mstari na tunasoma kwa kasi gani — kwa mujibu wa tafiti.",
    },
    myths: {
      slug: "dhana-potofu-kuhusu-ubongo",
      name: "Dhana potofu kuhusu ubongo",
      h1: "Dhana potofu kuhusu ubongo: tafiti zinasema nini",
      title: "Dhana potofu na ukweli kuhusu ubongo",
      description: "Je, mazoezi ya ubongo yanasaidia? Tunatumia 10% tu ya ubongo? Kuna mitindo ya kujifunza? Imani maarufu zikilinganishwa na ukweli.",
    },
  },
  si: {
    // 27.12.2026: по ядрам статей (මතක ශක්තිය, අවධානය, වේගයෙන් කියවීම).
    memory: {
      slug: "mathakaya",
      name: "මතකය",
      h1: "මතකය: එය ක්‍රියා කරන හැටි සහ හොඳින් යොදාගන්නා හැටි",
      title: "මතකය ක්‍රියා කරන්නේ කෙසේද: ලිපි",
      description: "ක්‍රියාකාරී මතකය, කෙටිකාලීන සහ දිගුකාලීන මතකය, අමතක වීම සහ මතක තබාගැනීමේ ක්‍රම: සෑම ප්‍රකාශයකටම පර්යේෂණ සමඟ සරල පැහැදිලි කිරීම්.",
    },
    attention: {
      slug: "avadhanaya",
      name: "අවධානය",
      h1: "අවධානය සහ සිත එකතැන් කිරීම: ඇත්තටම උදව් වන දේ",
      title: "අවධානය සහ සිත එකතැන් කිරීම: ලිපි",
      description: "අවධානය ක්‍රියා කරන්නේ කෙසේද, වැඩ කිහිපයක් එකවර කිරීමෙන් කාලය නාස්ති වන්නේ ඇයි, සහ පර්යේෂණ සනාථ කරන ක්‍රම මොනවාද.",
    },
    thinking: {
      slug: "sithana-hati",
      name: "අප සිතන හැටි",
      h1: "අප සිතන හැටි: නැඹුරුතා, කෙටිමං සහ ඉව",
      title: "අප සිතන හැටි: සංජානන නැඹුරුතා",
      description: "සංජානන නැඹුරුතා, සිතීමේ කෙටිමං සහ ඉව ගැන මනෝවිද්‍යාව දන්නා දේ, ඔබටම අත්හදා බැලිය හැකි කුඩා පරීක්ෂණ සමඟ.",
    },
    reading: {
      slug: "kiyaweema",
      name: "කියවීම සහ ඉගෙනීම",
      h1: "කියවීම සහ ඉගෙනීම: වේගය, අවබෝධය සහ මතකය",
      title: "කියවීම, අවබෝධය සහ ඉගෙනීම: ලිපි",
      description: "වේගයෙන් කියවීමේ ක්‍රම ඇත්තටම ක්‍රියා කරනවාද, ඇස පේළියක් දිගේ ගමන් කරන්නේ කෙසේද: කියවීම පිළිබඳ පර්යේෂණ මත පදනම්ව.",
    },
    myths: {
      slug: "molaya-gena-mithya",
      name: "මොළය ගැන මිථ්‍යා",
      h1: "මොළය ගැන මිථ්‍යා: පර්යේෂණ ඇත්තටම පවසන දේ",
      title: "මොළය ගැන මිථ්‍යා සහ ඇත්ත",
      description: "මොළයට ව්‍යායාම උදව් වනවාද? අප භාවිත කරන්නේ මොළයෙන් 10%ක් පමණක්ද? ජනප්‍රිය විශ්වාස අධ්‍යයන සමඟ සසඳා බලමු.",
    },
  },
};

/** Раздел каждой статьи по ключу (`key` = английский слаг). */
export const ARTICLE_TOPIC: Record<string, TopicKey> = {
  "average-reading-speed": "reading",
  "speed-reading": "reading",
  "do-brain-games-improve-memory": "myths",
  "working-memory": "memory",
  "dunning-kruger-effect": "thinking",
  "pomodoro-technique": "attention",
  "how-long-to-read-100-pages": "reading",
  "average-reaction-time-by-age": "attention",
  "digit-span-test": "memory",
  "task-switching-test": "attention",
  // Раздел статей запаса — в их каркасе (src/content/stock/<пачка>/spec.ts).
  ...Object.fromEntries(SPECS.map((s) => [s.key, s.topic])),
};

function allArticlesOf(lang: Locale): Article[] {
  return lang === DEFAULT_LOCALE ? ARTICLES_ALL : (L10N[lang]?.articles ?? []);
}

/** Вышедшие статьи языка. */
export function articlesOf(lang: Locale): Article[] {
  return allArticlesOf(lang).filter(isLive);
}

export function topicOf(a: Article): TopicKey {
  const key = a.key ?? a.slug;
  const t = ARTICLE_TOPIC[key];
  if (!t) throw new Error(`topics.ts: у статьи «${key}» нет раздела в ARTICLE_TOPIC`);
  return t;
}

/** Статьи раздела на языке. */
export function topicArticles(topic: TopicKey, lang: Locale): Article[] {
  return articlesOf(lang).filter((a) => topicOf(a) === topic);
}

/** Разделы, у которых на языке есть и название, и статьи. */
export function topicsOf(lang: Locale): { key: TopicKey; text: TopicText }[] {
  return TOPIC_ORDER.flatMap((key) => {
    const text = TOPICS[lang]?.[key];
    return text && topicArticles(key, lang).length > 0 ? [{ key, text }] : [];
  });
}

export function topicBySlug(lang: Locale, slug: string) {
  return topicsOf(lang).find((t) => t.text.slug === slug);
}

/** Языки, где есть хаб раздела, — для hreflang. */
export function topicVersions(topic: TopicKey): { lang: Locale; slug: string }[] {
  return [DEFAULT_LOCALE, ...subdomainLocales()].flatMap((lang) => {
    const t = topicsOf(lang).find((x) => x.key === topic);
    return t ? [{ lang, slug: t.text.slug }] : [];
  });
}

/** Хабы разделов языка для sitemap: адрес, дата последней правки статей, hreflang всех версий. */
export function topicSitemap(lang: Locale, learnPath: (l: Locale) => string) {
  return topicsOf(lang).map(({ key, text }) => ({
    path: `${learnPath(lang)}/${text.slug}`,
    lastmod: topicArticles(key, lang).map((a) => a.updated ?? a.published).sort().at(-1),
    versions: topicVersions(key).map((v) => ({ lang: v.lang, path: `${learnPath(v.lang)}/${v.slug}` })),
  }));
}

// 🔒 Слаг статьи не может совпасть со слагом раздела того же языка (один маршрут `learn/[slug]`).
for (const lang of [DEFAULT_LOCALE, ...subdomainLocales()]) {
  const topicSlugs = new Set(Object.values(TOPICS[lang] ?? {}).map((t) => t!.slug));
  for (const a of allArticlesOf(lang)) {
    topicOf(a);
    if (topicSlugs.has(a.slug)) throw new Error(`topics.ts: слаг статьи «${a.slug}» (${lang}) совпадает со слагом раздела`);
  }
}
