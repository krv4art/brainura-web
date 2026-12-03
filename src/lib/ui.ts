// Строки интерфейса вокруг контента: меню, крошки, FAQ, кнопки магазинов, подписи блоков.
// 🔒 `Record<Locale, Ui>`: новый язык в `Locale` без своих строк здесь не соберётся.
// Перевод — вручную, по правилам локализации (CLAUDE.md), не скриптом.

import type { BlockLabels } from "@/components/seo/blocks";
import type { Locale } from "./i18n";

export interface Ui {
  /** `menu` — подпись кнопки ☰ на телефоне (для экранного диктора). */
  nav: { home: string; features: string; games: string; tests: string; learn: string; support: string; download: string; menu: string };
  footer: { brainGames: string; brainTests: string; learn: string; privacy: string; terms: string; support: string; rights: string };
  faq: string;
  sources: string;
  tryNext: string;
  /** `chrome` — кнопка расширения (только на играх/тестах из расширения, content/extension.ts). */
  store: { play: string; appStore: string; chrome: string; note: string };
  article: { team: string; minRead: (n: number) => string; toc: string; takeaways: string; updated: string };
  blocks: BlockLabels;
  hub: {
    homeTitle: string;
    homeLead: string;
    testsTitle: string;
    testsLead: string;
    gamesTitle: string;
    gamesLead: string;
    learnTitle: string;
    learnLead: string;
    takeTest: string;
    read: string;
    about: string;
  };
  game: {
    free: string;
    premium: string;
    howToPlay: (name: string) => string;
    playIn: (name: string) => string;
    playInBody: string;
    /** Подпись над игрой в браузере (страницы из PLAYABLE_GAMES). */
    playHere: (name: string) => string;
  };
  skills: Record<"Memory" | "Attention" | "Speed" | "Logic" | "Language" | "Emotions", string>;
  download: { title: string; body: string };
  /** Заметный блок «больше игр в приложении» под инструментом/игрой. */
  promo: { title: string; body: string };
  notFound: { title: string; body: string; home: string };
  /** Баннер согласия на cookie Google Analytics (components/site-analytics.tsx). */
  consent: { text: string; accept: string; decline: string; more: string; settings: string; privacyHref: string };
}

const EN: Ui = {
  nav: { home: "Home", features: "Features", games: "Games", tests: "Tests", learn: "Learn", support: "Support", download: "Download", menu: "Menu" },
  footer: {
    brainGames: "Brain games",
    brainTests: "Brain tests",
    learn: "Learn",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    support: "Support",
    rights: "All rights reserved.",
  },
  faq: "Frequently asked questions",
  sources: "Sources",
  tryNext: "Try next",
  store: { play: "Get it on Google Play", appStore: "Download on the App Store", chrome: "Add to Chrome", note: "Free to install · no ads · no account needed" },
  article: {
    team: "Brainura team",
    minRead: (n) => `${n} min read`,
    toc: "In this article",
    takeaways: "The short version",
    updated: "Updated",
  },
  blocks: { callout: { tip: "Tip", note: "Good to know", warning: "Watch out" }, myth: "Myth", fact: "What research says" },
  hub: {
    homeTitle: "Brain games and tests",
    homeLead: "Free online tests, short brain games and plain-language articles on memory, attention and reading.",
    testsTitle: "Free brain tests online",
    testsLead: "Quick tests based on classic tasks from cognitive psychology. No account, your best result saved on this device.",
    gamesTitle: "Brain games for adults",
    gamesLead: "Short daily games for memory, attention, speed and logic in the Brainura app.",
    learnTitle: "Learn",
    learnLead: "Plain-language articles on memory, attention and reading, with the research behind every claim.",
    takeTest: "Take the test",
    read: "Read",
    about: "About",
  },
  game: {
    free: "Free in the app",
    premium: "Premium game",
    howToPlay: (n) => `How to play ${n}`,
    playIn: (n) => `Play ${n} in Brainura`,
    playInBody: "One of 26 short brain games with levels that adapt as you improve. Five minutes a day, no ads, no account.",
    playHere: (n) => `Play ${n} online, right here`,
  },
  skills: { Memory: "Memory", Attention: "Attention", Speed: "Speed", Logic: "Logic", Language: "Language", Emotions: "Emotions" },
  download: {
    title: "Five minutes of brain games a day",
    body: "Brainura has 26 short games for memory, attention, speed and logic, with honest expectations and no ads.",
  },
  promo: {
    title: "More brain games in the app",
    body: "Brainura has 26 short games for memory, attention, speed and logic, a daily plan and levels that adapt to you. 13 games are free.",
  },
  notFound: { title: "Page not found", body: "This page does not exist or has moved.", home: "Go to the home page" },
  consent: {
    text: "We use Google Analytics cookies to see which pages are useful. Nothing is used for advertising.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy Policy",
    settings: "Cookie settings",
    privacyHref: "/privacy",
  },
};

// Русский (ru.brainura.app). Регистр — «вы», типографика — «ёлочки» и тире «—».
const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10, m100 = n % 100;
  return m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
};

const RU: Ui = {
  nav: { home: "Главная", features: "Возможности", games: "Игры", tests: "Тесты", learn: "Статьи", support: "Поддержка", download: "Скачать", menu: "Меню" },
  footer: {
    brainGames: "Игры для мозга",
    brainTests: "Тесты для мозга",
    learn: "Статьи",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    support: "Поддержка",
    rights: "Все права защищены.",
  },
  faq: "Частые вопросы",
  sources: "Источники",
  tryNext: "Попробуйте ещё",
  store: { play: "Скачать в Google Play", appStore: "Загрузить в App Store", chrome: "Добавить в Chrome", note: "Бесплатно · без рекламы · без регистрации" },
  article: {
    team: "Команда Brainura",
    minRead: (n) => `${n} ${plural(n, "минута", "минуты", "минут")} на чтение`,
    toc: "В этой статье",
    takeaways: "Коротко о главном",
    updated: "Обновлено",
  },
  blocks: { callout: { tip: "Совет", note: "Важно знать", warning: "Осторожно" }, myth: "Миф", fact: "Что говорят исследования" },
  hub: {
    homeTitle: "Игры и тесты для мозга",
    homeLead: "Бесплатные онлайн-тесты, короткие игры для мозга и статьи простым языком о памяти, внимании и чтении.",
    testsTitle: "Тесты на память и внимание онлайн",
    testsLead: "Быстрые тесты по классическим заданиям когнитивной психологии. Без регистрации, лучший результат хранится на вашем устройстве.",
    gamesTitle: "Игры для мозга и тренажёры для взрослых",
    gamesLead: "Короткие ежедневные игры на память, внимание, скорость и логику в приложении Brainura.",
    learnTitle: "Статьи",
    learnLead: "Статьи простым языком о памяти, внимании и чтении, с исследованиями за каждым утверждением.",
    takeTest: "Пройти тест",
    read: "Читать",
    about: "Подробнее",
  },
  game: {
    free: "Бесплатно в приложении",
    premium: "Игра Premium",
    howToPlay: (n) => `Как играть: ${n}`,
    playIn: (n) => `Играйте в «${n}» в Brainura`,
    playInBody: "Одна из 26 коротких игр для мозга: уровни подстраиваются под вас. Пять минут в день, без рекламы и регистрации.",
    playHere: (n) => `Играйте в «${n}» онлайн прямо здесь`,
  },
  skills: { Memory: "Память", Attention: "Внимание", Speed: "Скорость", Logic: "Логика", Language: "Язык", Emotions: "Эмоции" },
  download: {
    title: "Пять минут игр для мозга в день",
    body: "В Brainura 26 коротких игр на память, внимание, скорость и логику. Без рекламы и без громких обещаний.",
  },
  promo: {
    title: "Больше игр для мозга — в приложении",
    body: "В Brainura 26 коротких игр на память, внимание, скорость и логику, ежедневный план и уровни, которые подстраиваются под вас. 13 игр бесплатны.",
  },
  notFound: { title: "Страница не найдена", body: "Такой страницы нет или она переехала.", home: "На главную" },
  consent: {
    text: "Мы используем cookie Google Analytics, чтобы понимать, какие страницы полезны. Для рекламы ничего не используется.",
    accept: "Принять",
    decline: "Отклонить",
    more: "Политика конфиденциальности",
    settings: "Настройки cookie",
    privacyHref: "https://brainura.app/privacy",
  },
};

// Украинский: одобрен владельцем 13.11.2026 (docs/growth/seo/l10n/audit_landing_uk.md, §2).
// Заголовки хабов (hub.*Title) — временные: заменятся главными ключами из ядра uk.
const UK: Ui = {
  nav: { home: "Головна", features: "Можливості", games: "Ігри", tests: "Тести", learn: "Статті", support: "Підтримка", download: "Завантажити", menu: "Меню" },
  footer: {
    brainGames: "Ігри для мозку",
    brainTests: "Тести для мозку",
    learn: "Статті",
    privacy: "Політика конфіденційності",
    terms: "Умови використання",
    support: "Підтримка",
    rights: "Усі права захищені.",
  },
  faq: "Часті запитання",
  sources: "Джерела",
  tryNext: "Спробуйте ще",
  store: { play: "Завантажити з Google Play", appStore: "Завантажити з App Store", chrome: "Додати в Chrome", note: "Безкоштовно · без реклами · без реєстрації" },
  article: {
    team: "Команда Brainura",
    minRead: (n) => `${n} ${plural(n, "хвилина", "хвилини", "хвилин")} читання`,
    toc: "У цій статті",
    takeaways: "Коротко про головне",
    updated: "Оновлено",
  },
  blocks: { callout: { tip: "Порада", note: "Варто знати", warning: "Обережно" }, myth: "Міф", fact: "Що кажуть дослідження" },
  hub: {
    homeTitle: "Ігри та тести для мозку",
    homeLead: "Безкоштовні онлайн-тести, короткі ігри для мозку й статті простою мовою про пам’ять, увагу та читання.",
    testsTitle: "Тести на пам’ять і увагу онлайн",
    testsLead: "Швидкі тести на основі класичних завдань когнітивної психології. Без реєстрації, найкращий результат зберігається на вашому пристрої.",
    gamesTitle: "Ігри для мозку й тренажери для дорослих",
    gamesLead: "Короткі щоденні ігри на пам’ять, увагу, швидкість і логіку в застосунку Brainura.",
    learnTitle: "Статті",
    learnLead: "Статті простою мовою про пам’ять, увагу та читання, з дослідженнями за кожним твердженням.",
    takeTest: "Пройти тест",
    read: "Читати",
    about: "Детальніше",
  },
  game: {
    free: "Безкоштовно в застосунку",
    premium: "Гра Premium",
    howToPlay: (n) => `Як грати: ${n}`,
    playIn: (n) => `Грайте в «${n}» у Brainura`,
    playInBody: "Одна з 26 коротких ігор для мозку: рівні підлаштовуються під вас. П’ять хвилин на день, без реклами й реєстрації.",
    playHere: (n) => `Грайте в «${n}» онлайн просто тут`,
  },
  skills: { Memory: "Пам’ять", Attention: "Увага", Speed: "Швидкість", Logic: "Логіка", Language: "Мова", Emotions: "Емоції" },
  download: {
    title: "П’ять хвилин ігор для мозку на день",
    body: "У Brainura 26 коротких ігор на пам’ять, увагу, швидкість і логіку. Без реклами й гучних обіцянок.",
  },
  promo: {
    title: "Більше ігор для мозку — у застосунку",
    body: "У Brainura 26 коротких ігор на пам’ять, увагу, швидкість і логіку, щоденний план і рівні, що підлаштовуються під вас. 13 ігор безкоштовні.",
  },
  notFound: { title: "Сторінку не знайдено", body: "Такої сторінки немає або її перенесено.", home: "На головну" },
  consent: {
    text: "Ми використовуємо cookie Google Analytics, щоб розуміти, які сторінки корисні. Для реклами нічого не використовується.",
    accept: "Прийняти",
    decline: "Відхилити",
    more: "Політика конфіденційності",
    settings: "Налаштування cookie",
    privacyHref: "https://brainura.app/privacy",
  },
};

// Немецкий (de.brainura.app), 29.11.2026. Регистр — «Sie», как в приложении; кавычки „…“, разряды точкой.
const DE: Ui = {
  nav: { home: "Startseite", features: "Funktionen", games: "Spiele", tests: "Tests", learn: "Ratgeber", support: "Hilfe", download: "Herunterladen", menu: "Menü" },
  footer: {
    brainGames: "Gehirnjogging",
    brainTests: "Gehirntests",
    learn: "Ratgeber",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    support: "Hilfe",
    rights: "Alle Rechte vorbehalten.",
  },
  faq: "Häufige Fragen",
  sources: "Quellen",
  tryNext: "Probieren Sie auch",
  store: { play: "Jetzt bei Google Play", appStore: "Laden im App Store", chrome: "Zu Chrome hinzufügen", note: "Kostenlos · ohne Werbung · ohne Konto" },
  article: {
    team: "Brainura-Team",
    minRead: (n) => `${n} Min. Lesezeit`,
    toc: "In diesem Artikel",
    takeaways: "Das Wichtigste in Kürze",
    updated: "Aktualisiert",
  },
  blocks: { callout: { tip: "Tipp", note: "Gut zu wissen", warning: "Achtung" }, myth: "Mythos", fact: "Was die Forschung sagt" },
  hub: {
    homeTitle: "Gehirnjogging und Tests fürs Gehirn",
    homeLead: "Kostenlose Online-Tests, kurze Denkspiele und verständliche Artikel über Gedächtnis, Konzentration und Lesen.",
    testsTitle: "Gedächtnis- und Konzentrationstests online",
    testsLead: "Schnelle Tests nach klassischen Aufgaben der kognitiven Psychologie. Ohne Anmeldung, Ihr bestes Ergebnis bleibt auf Ihrem Gerät gespeichert.",
    gamesTitle: "Gehirnjogging für Erwachsene",
    gamesLead: "Kurze tägliche Denkspiele für Gedächtnis, Konzentration, Tempo und Logik in der App Brainura.",
    learnTitle: "Ratgeber",
    learnLead: "Verständliche Artikel über Gedächtnis, Konzentration und Lesen – mit Studien hinter jeder Aussage.",
    takeTest: "Zum Test",
    read: "Lesen",
    about: "Mehr erfahren",
  },
  game: {
    free: "Kostenlos in der App",
    premium: "Premium-Spiel",
    howToPlay: (n) => `So spielen Sie ${n}`,
    playIn: (n) => `${n} in Brainura spielen`,
    playInBody: "Eines von 26 kurzen Denkspielen, deren Level sich Ihrem Können anpassen. Fünf Minuten am Tag, ohne Werbung und ohne Konto.",
    playHere: (n) => `${n} online spielen – direkt hier`,
  },
  skills: { Memory: "Gedächtnis", Attention: "Konzentration", Speed: "Tempo", Logic: "Logik", Language: "Sprache", Emotions: "Emotionen" },
  download: {
    title: "Fünf Minuten Gehirnjogging am Tag",
    body: "Brainura bietet 26 kurze Spiele für Gedächtnis, Konzentration, Tempo und Logik – ohne Werbung und ohne große Versprechen.",
  },
  promo: {
    title: "Mehr Gehirnjogging in der App",
    body: "Brainura bietet 26 kurze Spiele für Gedächtnis, Konzentration, Tempo und Logik, einen Tagesplan und Level, die sich Ihnen anpassen. 13 Spiele sind kostenlos.",
  },
  notFound: { title: "Seite nicht gefunden", body: "Diese Seite gibt es nicht oder sie ist umgezogen.", home: "Zur Startseite" },
  consent: {
    text: "Wir verwenden Cookies von Google Analytics, um zu sehen, welche Seiten nützlich sind. Für Werbung wird nichts genutzt.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
    more: "Datenschutzerklärung",
    settings: "Cookie-Einstellungen",
    privacyHref: "https://brainura.app/privacy",
  },
};

// Испанский (es.brainura.app), 30.11.2026. Нейтральный испанский для Испании и Латинской Америки: «tú», как в
// приложении; без «vosotros» и регионализмов (móvil/celular → teléfono); кавычки «…», разряды пробелом (11 430).
const ES: Ui = {
  nav: { home: "Inicio", features: "Funciones", games: "Juegos", tests: "Tests", learn: "Artículos", support: "Ayuda", download: "Descargar", menu: "Menú" },
  footer: {
    brainGames: "Juegos mentales",
    brainTests: "Tests cerebrales",
    learn: "Artículos",
    privacy: "Política de privacidad",
    terms: "Términos de uso",
    support: "Ayuda",
    rights: "Todos los derechos reservados.",
  },
  faq: "Preguntas frecuentes",
  sources: "Fuentes",
  tryNext: "Prueba también",
  store: { play: "Disponible en Google Play", appStore: "Descárgalo en el App Store", chrome: "Añadir a Chrome", note: "Gratis · sin anuncios · sin cuenta" },
  article: {
    team: "Equipo de Brainura",
    minRead: (n) => `${n} min de lectura`,
    toc: "En este artículo",
    takeaways: "Lo esencial",
    updated: "Actualizado",
  },
  blocks: { callout: { tip: "Consejo", note: "Dato útil", warning: "Atención" }, myth: "Mito", fact: "Lo que dice la ciencia" },
  hub: {
    homeTitle: "Juegos mentales y tests cerebrales",
    homeLead: "Tests en línea gratis, juegos mentales cortos y artículos claros sobre memoria, atención y lectura.",
    testsTitle: "Tests de memoria y atención en línea",
    testsLead: "Tests rápidos basados en tareas clásicas de la psicología cognitiva. Sin registro; tu mejor resultado se guarda en tu dispositivo.",
    gamesTitle: "Juegos mentales para adultos",
    gamesLead: "Juegos cortos de cada día para entrenar la memoria, la atención, la velocidad y la lógica en la app Brainura.",
    learnTitle: "Artículos",
    learnLead: "Artículos claros sobre memoria, atención y lectura, con estudios detrás de cada afirmación.",
    takeTest: "Hacer el test",
    read: "Leer",
    about: "Ver más",
  },
  game: {
    free: "Gratis en la app",
    premium: "Juego Premium",
    howToPlay: (n) => `Cómo jugar a ${n}`,
    playIn: (n) => `Juega a ${n} en Brainura`,
    playInBody: "Uno de los 26 juegos mentales cortos cuyo nivel se adapta a ti. Cinco minutos al día, sin anuncios y sin cuenta.",
    playHere: (n) => `Juega a ${n} en línea, aquí mismo`,
  },
  skills: { Memory: "Memoria", Attention: "Atención", Speed: "Velocidad", Logic: "Lógica", Language: "Lenguaje", Emotions: "Emociones" },
  download: {
    title: "Cinco minutos de entrenamiento mental al día",
    body: "Brainura reúne 26 juegos cortos para la memoria, la atención, la velocidad y la lógica, sin anuncios y sin grandes promesas.",
  },
  promo: {
    title: "Más juegos mentales en la app",
    body: "Brainura tiene 26 juegos cortos para la memoria, la atención, la velocidad y la lógica, un plan diario y niveles que se adaptan a ti. 13 juegos son gratis.",
  },
  notFound: { title: "Página no encontrada", body: "Esta página no existe o se ha movido.", home: "Ir al inicio" },
  consent: {
    text: "Usamos cookies de Google Analytics para saber qué páginas resultan útiles. No se usan para publicidad.",
    accept: "Aceptar",
    decline: "Rechazar",
    more: "Política de privacidad",
    settings: "Configuración de cookies",
    privacyHref: "https://brainura.app/privacy",
  },
};

// Португальский (pt.brainura.app), 30.11.2026. Бразильский вариант, как в приложении: «você», «celular» не нужен —
// «telefone»; кавычки “…”, разряды точкой (11.430), десятичная запятая, «50%» слитно (норма BR).
const PT: Ui = {
  nav: { home: "Início", features: "Recursos", games: "Jogos", tests: "Testes", learn: "Artigos", support: "Ajuda", download: "Baixar", menu: "Menu" },
  footer: {
    brainGames: "Jogos de raciocínio",
    brainTests: "Testes cognitivos",
    learn: "Artigos",
    privacy: "Política de privacidade",
    terms: "Termos de uso",
    support: "Ajuda",
    rights: "Todos os direitos reservados.",
  },
  faq: "Perguntas frequentes",
  sources: "Fontes",
  tryNext: "Experimente também",
  store: { play: "Disponível no Google Play", appStore: "Baixar na App Store", chrome: "Usar no Chrome", note: "Grátis · sem anúncios · sem conta" },
  article: {
    team: "Equipe Brainura",
    minRead: (n) => `${n} min de leitura`,
    toc: "Neste artigo",
    takeaways: "O essencial",
    updated: "Atualizado",
  },
  blocks: { callout: { tip: "Dica", note: "Vale saber", warning: "Atenção" }, myth: "Mito", fact: "O que diz a ciência" },
  hub: {
    homeTitle: "Jogos de raciocínio e testes cognitivos",
    homeLead: "Testes online grátis, jogos curtos para o cérebro e artigos claros sobre memória, atenção e leitura.",
    testsTitle: "Testes de memória e atenção online",
    testsLead: "Testes rápidos baseados em tarefas clássicas da psicologia cognitiva. Sem cadastro; seu melhor resultado fica salvo no seu dispositivo.",
    gamesTitle: "Jogos de raciocínio para adultos",
    gamesLead: "Jogos curtos do dia a dia para treinar memória, atenção, velocidade e lógica no app Brainura.",
    learnTitle: "Artigos",
    learnLead: "Artigos claros sobre memória, atenção e leitura, com estudos por trás de cada afirmação.",
    takeTest: "Fazer o teste",
    read: "Ler",
    about: "Saiba mais",
  },
  game: {
    free: "Grátis no app",
    premium: "Jogo Premium",
    howToPlay: (n) => `Como jogar ${n}`,
    playIn: (n) => `Jogue ${n} no Brainura`,
    playInBody: "Um dos 26 jogos curtos para o cérebro, com nível que se ajusta a você. Cinco minutos por dia, sem anúncios e sem conta.",
    playHere: (n) => `Jogue ${n} online, aqui mesmo`,
  },
  skills: { Memory: "Memória", Attention: "Atenção", Speed: "Velocidade", Logic: "Lógica", Language: "Linguagem", Emotions: "Emoções" },
  download: {
    title: "Cinco minutos de treino cerebral por dia",
    body: "O Brainura reúne 26 jogos curtos para memória, atenção, velocidade e lógica, sem anúncios e sem promessas milagrosas.",
  },
  promo: {
    title: "Mais jogos de raciocínio no app",
    body: "O Brainura tem 26 jogos curtos para memória, atenção, velocidade e lógica, um plano diário e níveis que se ajustam a você. 13 jogos são grátis.",
  },
  notFound: { title: "Página não encontrada", body: "Esta página não existe ou foi movida.", home: "Ir para o início" },
  consent: {
    text: "Usamos cookies do Google Analytics para saber quais páginas são úteis. Nada é usado para publicidade.",
    accept: "Aceitar",
    decline: "Recusar",
    more: "Política de privacidade",
    settings: "Configurações de cookies",
    privacyHref: "https://brainura.app/privacy",
  },
};

// Italiano (it.brainura.app), 30.11.2026. Si dà del «tu», come nell'app; virgolette « », migliaia con il punto.
/** «a» davanti a vocale «a» diventa «ad» (gioca ad Anagrammi). */
const aIt = (n: string) => (/^[aA]/.test(n) ? `ad ${n}` : `a ${n}`);

const IT: Ui = {
  nav: { home: "Home", features: "Funzioni", games: "Giochi", tests: "Test", learn: "Articoli", support: "Assistenza", download: "Scarica", menu: "Menu" },
  footer: {
    brainGames: "Giochi per la mente",
    brainTests: "Test cognitivi",
    learn: "Articoli",
    privacy: "Informativa sulla privacy",
    terms: "Termini di utilizzo",
    support: "Assistenza",
    rights: "Tutti i diritti riservati.",
  },
  faq: "Domande frequenti",
  sources: "Fonti",
  tryNext: "Prova anche",
  store: { play: "Disponibile su Google Play", appStore: "Scarica su App Store", chrome: "Aggiungi a Chrome", note: "Gratis · senza pubblicità · senza account" },
  article: {
    team: "Team Brainura",
    minRead: (n) => `${n} min di lettura`,
    toc: "In questo articolo",
    takeaways: "In breve",
    updated: "Aggiornato",
  },
  blocks: { callout: { tip: "Consiglio", note: "Da sapere", warning: "Attenzione" }, myth: "Mito", fact: "Cosa dice la ricerca" },
  hub: {
    homeTitle: "Giochi per la mente e test cognitivi",
    homeLead: "Test online gratuiti, brevi giochi di logica e articoli chiari su memoria, concentrazione e lettura.",
    testsTitle: "Test cognitivi online gratis",
    testsLead: "Test rapidi basati su compiti classici della psicologia cognitiva. Senza registrazione, il tuo record resta sul tuo dispositivo.",
    gamesTitle: "Giochi per la mente per adulti",
    gamesLead: "Brevi giochi quotidiani per memoria, concentrazione, velocità e logica nell'app Brainura.",
    learnTitle: "Articoli",
    learnLead: "Articoli chiari su memoria, concentrazione e lettura, con gli studi dietro ogni affermazione.",
    takeTest: "Fai il test",
    read: "Leggi",
    about: "Scopri di più",
  },
  game: {
    free: "Gratis nell'app",
    premium: "Gioco Premium",
    howToPlay: (n) => `Come si gioca ${aIt(n)}`,
    playIn: (n) => `Gioca ${aIt(n)} in Brainura`,
    playInBody: "Uno di 26 brevi giochi per la mente, con livelli che si adattano a te. Cinque minuti al giorno, senza pubblicità e senza account.",
    playHere: (n) => `Gioca ${aIt(n)} online, proprio qui`,
  },
  skills: { Memory: "Memoria", Attention: "Concentrazione", Speed: "Velocità", Logic: "Logica", Language: "Linguaggio", Emotions: "Emozioni" },
  download: {
    title: "Cinque minuti al giorno per allenare la mente",
    body: "Brainura offre 26 brevi giochi per memoria, concentrazione, velocità e logica, senza pubblicità e senza grandi promesse.",
  },
  promo: {
    title: "Altri giochi per la mente nell'app",
    body: "Brainura offre 26 brevi giochi per memoria, concentrazione, velocità e logica, un piano giornaliero e livelli che si adattano a te. 13 giochi sono gratis.",
  },
  notFound: { title: "Pagina non trovata", body: "Questa pagina non esiste o è stata spostata.", home: "Torna alla home" },
  consent: {
    text: "Usiamo i cookie di Google Analytics per capire quali pagine sono utili. Non li usiamo per la pubblicità.",
    accept: "Accetta",
    decline: "Rifiuta",
    more: "Informativa sulla privacy",
    settings: "Impostazioni cookie",
    privacyHref: "https://brainura.app/privacy",
  },
};

// fr: 02.12.2026 — «vous», как в приложении. «jouer à» + имя игры: у имён-существительных нужен артикль
// со слиянием (à + les → aux), поэтому для таких имён — готовая форма, остальным — «à » + имя.
const A_FR: Record<string, string> = {
  Anagrammes: "aux anagrammes",
  Sudoku: "au sudoku",
  Shikaku: "au shikaku",
  "Paires de cartes": "aux Paires de cartes",
  "Test de Bourdon": "au test de Bourdon",
  "Calcul rapide": "au calcul rapide",
  "Mots croisés mathématiques": "aux mots croisés mathématiques",
  "Fusion de nombres": "à Fusion de nombres",
};
const aFr = (n: string) => A_FR[n] ?? `à ${n}`;

const FR: Ui = {
  nav: { home: "Accueil", features: "Fonctions", games: "Jeux", tests: "Tests", learn: "Articles", support: "Aide", download: "Télécharger", menu: "Menu" },
  footer: {
    brainGames: "Jeux cérébraux",
    brainTests: "Tests cognitifs",
    learn: "Articles",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    support: "Aide",
    rights: "Tous droits réservés.",
  },
  faq: "Questions fréquentes",
  sources: "Sources",
  tryNext: "À essayer aussi",
  store: { play: "Disponible sur Google Play", appStore: "Télécharger dans l'App Store", chrome: "Ajouter à Chrome", note: "Gratuit · sans publicité · sans compte" },
  article: {
    team: "L'équipe Brainura",
    minRead: (n) => `${n} min de lecture`,
    toc: "Dans cet article",
    takeaways: "L'essentiel",
    updated: "Mis à jour le",
  },
  blocks: { callout: { tip: "Conseil", note: "Bon à savoir", warning: "Attention" }, myth: "Idée reçue", fact: "Ce que dit la recherche" },
  hub: {
    homeTitle: "Jeux cérébraux et tests cognitifs",
    homeLead: "Des tests en ligne gratuits, de courts jeux de logique et des articles clairs sur la mémoire, la concentration et la lecture.",
    testsTitle: "Tests cognitifs gratuits en ligne",
    testsLead: "Des tests rapides fondés sur des tâches classiques de la psychologie cognitive. Sans inscription : votre record reste sur votre appareil.",
    gamesTitle: "Jeux cérébraux pour adultes",
    gamesLead: "De courts jeux quotidiens pour la mémoire, la concentration, la rapidité et la logique dans l'application Brainura.",
    learnTitle: "Articles",
    learnLead: "Des articles clairs sur la mémoire, la concentration et la lecture, avec les études derrière chaque affirmation.",
    takeTest: "Faire le test",
    read: "Lire",
    about: "En savoir plus",
  },
  game: {
    free: "Gratuit dans l'application",
    premium: "Jeu Premium",
    howToPlay: (n) => `Comment jouer ${aFr(n)}`,
    playIn: (n) => `Jouer ${aFr(n)} dans Brainura`,
    playInBody: "L'un des 26 courts jeux cérébraux, avec des niveaux qui s'adaptent à vous. Cinq minutes par jour, sans publicité et sans compte.",
    playHere: (n) => `Jouer ${aFr(n)} en ligne, ici même`,
  },
  skills: { Memory: "Mémoire", Attention: "Concentration", Speed: "Rapidité", Logic: "Logique", Language: "Langage", Emotions: "Émotions" },
  download: {
    title: "Cinq minutes par jour pour entraîner votre cerveau",
    body: "Brainura propose 26 courts jeux pour la mémoire, la concentration, la rapidité et la logique, sans publicité et sans promesses miracles.",
  },
  promo: {
    title: "Plus de jeux cérébraux dans l'application",
    body: "Brainura propose 26 courts jeux pour la mémoire, la concentration, la rapidité et la logique, un programme quotidien et des niveaux qui s'adaptent à vous. 13 jeux sont gratuits.",
  },
  notFound: { title: "Page introuvable", body: "Cette page n'existe pas ou a été déplacée.", home: "Retour à l'accueil" },
  consent: {
    text: "Nous utilisons les cookies de Google Analytics pour savoir quelles pages sont utiles. Nous ne les utilisons pas pour la publicité.",
    accept: "Accepter",
    decline: "Refuser",
    more: "Politique de confidentialité",
    settings: "Paramètres des cookies",
    privacyHref: "https://brainura.app/privacy",
  },
};

// pl: 02.12.2026 — «ty», как в приложении; кавычки „…”. «grać w» + винительный падеж: женский род меняет окончание
// (krzyżówka → krzyżówkę), мужской одушевлённый тоже (wąż → węża) — для таких имён готовая форма.
const W_PL: Record<string, string> = {
  "Krzyżówka matematyczna": "w krzyżówkę matematyczną",
  "Szybka matematyka": "w Szybką matematykę",
  "Matematyczny wąż": "w Matematycznego węża",
  "Pary kart": "w pary",
  Anagramy: "w anagramy",
  Sudoku: "w sudoku",
  Shikaku: "w shikaku",
};
const wPl = (n: string) => W_PL[n] ?? `w „${n}”`;

const PL: Ui = {
  nav: { home: "Strona główna", features: "Funkcje", games: "Gry", tests: "Testy", learn: "Artykuły", support: "Pomoc", download: "Pobierz", menu: "Menu" },
  footer: {
    brainGames: "Gry logiczne",
    brainTests: "Testy kognitywne",
    learn: "Artykuły",
    privacy: "Polityka prywatności",
    terms: "Warunki korzystania",
    support: "Pomoc",
    rights: "Wszelkie prawa zastrzeżone.",
  },
  faq: "Najczęstsze pytania",
  sources: "Źródła",
  tryNext: "Spróbuj też",
  store: { play: "Pobierz z Google Play", appStore: "Pobierz z App Store", chrome: "Dodaj do Chrome", note: "Za darmo · bez reklam · bez konta" },
  article: {
    team: "Zespół Brainura",
    minRead: (n) => `${n} min czytania`,
    toc: "W tym artykule",
    takeaways: "W skrócie",
    updated: "Aktualizacja",
  },
  blocks: { callout: { tip: "Wskazówka", note: "Warto wiedzieć", warning: "Uwaga" }, myth: "Mit", fact: "Co mówią badania" },
  hub: {
    homeTitle: "Gry logiczne i testy kognitywne",
    homeLead: "Darmowe testy online, krótkie gry logiczne i przystępne artykuły o pamięci, koncentracji i czytaniu.",
    testsTitle: "Darmowe testy kognitywne online",
    testsLead: "Szybkie testy oparte na klasycznych zadaniach psychologii poznawczej. Bez rejestracji — twój rekord zostaje na twoim urządzeniu.",
    gamesTitle: "Gry logiczne dla dorosłych",
    gamesLead: "Krótkie codzienne gry na pamięć, koncentrację, szybkość i logikę w aplikacji Brainura.",
    learnTitle: "Artykuły",
    learnLead: "Przystępne artykuły o pamięci, koncentracji i czytaniu, z badaniami za każdym twierdzeniem.",
    takeTest: "Zrób test",
    read: "Czytaj",
    about: "Więcej",
  },
  game: {
    free: "Za darmo w aplikacji",
    premium: "Gra Premium",
    howToPlay: (n) => `Jak grać ${wPl(n)}`,
    playIn: (n) => `Zagraj ${wPl(n)} w Brainura`,
    playInBody: "Jedna z 26 krótkich gier logicznych, z poziomami, które dopasowują się do ciebie. Pięć minut dziennie, bez reklam i bez konta.",
    playHere: (n) => `Zagraj ${wPl(n)} online, tutaj`,
  },
  skills: { Memory: "Pamięć", Attention: "Koncentracja", Speed: "Szybkość", Logic: "Logika", Language: "Język", Emotions: "Emocje" },
  download: {
    title: "Pięć minut dziennie na trening umysłu",
    body: "Brainura to 26 krótkich gier na pamięć, koncentrację, szybkość i logikę — bez reklam i bez wielkich obietnic.",
  },
  promo: {
    title: "Więcej gier logicznych w aplikacji",
    body: "Brainura to 26 krótkich gier na pamięć, koncentrację, szybkość i logikę, codzienny plan i poziomy, które dopasowują się do ciebie. 13 gier jest darmowych.",
  },
  notFound: { title: "Nie znaleziono strony", body: "Ta strona nie istnieje albo została przeniesiona.", home: "Wróć na stronę główną" },
  consent: {
    text: "Używamy plików cookie Google Analytics, żeby wiedzieć, które strony są przydatne. Nie używamy ich do reklam.",
    accept: "Akceptuję",
    decline: "Odrzucam",
    more: "Polityka prywatności",
    settings: "Ustawienia cookie",
    privacyHref: "https://brainura.app/privacy",
  },
};

// nl: 02.12.2026 — «je», как в приложении; кавычки ‘…’. Имена игр не склоняются: «Zo speel je …».
const NL: Ui = {
  nav: { home: "Home", features: "Functies", games: "Spellen", tests: "Tests", learn: "Artikelen", support: "Hulp", download: "Downloaden", menu: "Menu" },
  footer: {
    brainGames: "Denkspelletjes",
    brainTests: "Cognitieve tests",
    learn: "Artikelen",
    privacy: "Privacybeleid",
    terms: "Gebruiksvoorwaarden",
    support: "Hulp",
    rights: "Alle rechten voorbehouden.",
  },
  faq: "Veelgestelde vragen",
  sources: "Bronnen",
  tryNext: "Probeer ook",
  store: { play: "Ontdek het op Google Play", appStore: "Download in de App Store", chrome: "Toevoegen aan Chrome", note: "Gratis · zonder advertenties · zonder account" },
  article: {
    team: "Team Brainura",
    minRead: (n) => `${n} min lezen`,
    toc: "In dit artikel",
    takeaways: "In het kort",
    updated: "Bijgewerkt",
  },
  blocks: { callout: { tip: "Tip", note: "Goed om te weten", warning: "Let op" }, myth: "Mythe", fact: "Wat het onderzoek zegt" },
  hub: {
    homeTitle: "Denkspelletjes en cognitieve tests",
    homeLead: "Gratis online tests, korte denkspelletjes en heldere artikelen over geheugen, concentratie en lezen.",
    testsTitle: "Gratis cognitieve tests online",
    testsLead: "Snelle tests op basis van klassieke taken uit de cognitieve psychologie. Zonder registratie: je record blijft op je eigen apparaat.",
    gamesTitle: "Denkspelletjes voor volwassenen",
    gamesLead: "Korte dagelijkse spelletjes voor geheugen, concentratie, snelheid en logica in de Brainura-app.",
    learnTitle: "Artikelen",
    learnLead: "Heldere artikelen over geheugen, concentratie en lezen, met het onderzoek achter elke bewering.",
    takeTest: "Doe de test",
    read: "Lezen",
    about: "Meer weten",
  },
  game: {
    free: "Gratis in de app",
    premium: "Premium-spel",
    howToPlay: (n) => `Zo speel je ${n}`,
    playIn: (n) => `Speel ${n} in Brainura`,
    playInBody: "Een van de 26 korte denkspelletjes, met levels die zich aan jou aanpassen. Vijf minuten per dag, zonder advertenties en zonder account.",
    playHere: (n) => `Speel ${n} hier online`,
  },
  skills: { Memory: "Geheugen", Attention: "Concentratie", Speed: "Snelheid", Logic: "Logica", Language: "Taal", Emotions: "Emoties" },
  download: {
    title: "Vijf minuten per dag voor je brein",
    body: "Brainura heeft 26 korte spelletjes voor geheugen, concentratie, snelheid en logica, zonder advertenties en zonder grote beloftes.",
  },
  promo: {
    title: "Meer denkspelletjes in de app",
    body: "Brainura heeft 26 korte spelletjes voor geheugen, concentratie, snelheid en logica, een dagplan en levels die zich aan jou aanpassen. 13 spellen zijn gratis.",
  },
  notFound: { title: "Pagina niet gevonden", body: "Deze pagina bestaat niet of is verplaatst.", home: "Terug naar home" },
  consent: {
    text: "We gebruiken cookies van Google Analytics om te zien welke pagina's nuttig zijn. We gebruiken ze niet voor advertenties.",
    accept: "Accepteren",
    decline: "Weigeren",
    more: "Privacybeleid",
    settings: "Cookie-instellingen",
    privacyHref: "https://brainura.app/privacy",
  },
};

const JA: Ui = {
  nav: { home: "ホーム", features: "特徴", games: "脳トレ", tests: "テスト", learn: "記事", support: "サポート", download: "ダウンロード", menu: "メニュー" },
  footer: {
    brainGames: "脳トレゲーム",
    brainTests: "脳のテスト",
    learn: "記事",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    support: "サポート",
    rights: "All rights reserved.",
  },
  faq: "よくある質問",
  sources: "参考文献",
  tryNext: "こちらもどうぞ",
  store: { play: "Google Play で手に入れよう", appStore: "App Store からダウンロード", chrome: "Chrome に追加", note: "無料・広告なし・登録不要" },
  article: {
    team: "Brainura 編集部",
    minRead: (n) => `${n}分で読めます`,
    toc: "目次",
    takeaways: "まとめ",
    updated: "更新日",
  },
  blocks: { callout: { tip: "ヒント", note: "補足", warning: "注意" }, myth: "よくある説", fact: "研究でわかっていること" },
  hub: {
    homeTitle: "脳トレゲームと脳のテスト",
    homeLead: "無料のオンラインテスト、短い脳トレゲーム、記憶力・集中力・読書についてのわかりやすい記事。",
    testsTitle: "無料でできる脳のテスト",
    testsLead: "反射神経テスト、記憶力テスト、ストループテスト、シュルテテーブル。認知心理学の古典的な課題をもとにした短いテストです。登録は不要で、記録はお使いの端末にだけ保存されます。",
    gamesTitle: "大人の脳トレゲーム",
    gamesLead: "記憶力・集中力・スピード・論理を鍛える、Brainura アプリの短い脳トレゲーム。2048や神経衰弱はこのサイトでもすぐに遊べます。ルールとコツもあわせて紹介します。",
    learnTitle: "記事",
    learnLead: "記憶力・集中力・読書について、根拠となる研究を添えてわかりやすく解説します。速読、ワーキングメモリ、ダニングクルーガー効果、ポモドーロ・テクニックなど。",
    takeTest: "テストを受ける",
    read: "読む",
    about: "詳しく見る",
  },
  game: {
    free: "アプリで無料",
    premium: "プレミアムのゲーム",
    howToPlay: (n) => `${n}の遊び方`,
    playIn: (n) => `Brainura で${n}を遊ぶ`,
    playInBody: "26種類の短い脳トレゲームのひとつで、レベルは腕前に合わせて変わります。1日5分、広告なし、アカウント登録も不要です。",
    playHere: (n) => `${n}をここで遊ぶ`,
  },
  skills: { Memory: "記憶力", Attention: "集中力", Speed: "スピード", Logic: "論理", Language: "言語", Emotions: "感情" },
  download: {
    title: "1日5分の脳トレ",
    body: "Brainura には記憶力・集中力・スピード・論理を鍛える26種類の短いゲームがあります。広告はなく、大げさな約束もしません。",
  },
  promo: {
    title: "アプリにはもっと脳トレゲームがあります",
    body: "Brainura には記憶力・集中力・スピード・論理を鍛える26種類の短いゲーム、毎日のプラン、腕前に合わせて変わるレベルがあります。13種類は無料です。",
  },
  notFound: { title: "ページが見つかりません", body: "このページは存在しないか、移動しました。", home: "ホームに戻る" },
  consent: {
    text: "どのページが役に立っているかを知るために、Google アナリティクスの Cookie を使用しています。広告には使いません。",
    accept: "同意する",
    decline: "拒否する",
    more: "プライバシーポリシー",
    settings: "Cookie の設定",
    privacyHref: "https://brainura.app/privacy",
  },
};

const TR: Ui = {
  nav: { home: "Ana sayfa", features: "Özellikler", games: "Oyunlar", tests: "Testler", learn: "Makaleler", support: "Destek", download: "İndir", menu: "Menü" },
  footer: {
    brainGames: "Zeka oyunları",
    brainTests: "Beyin testleri",
    learn: "Makaleler",
    privacy: "Gizlilik politikası",
    terms: "Kullanım koşulları",
    support: "Destek",
    rights: "Tüm hakları saklıdır.",
  },
  faq: "Sık sorulan sorular",
  sources: "Kaynaklar",
  tryNext: "Bunu da dene",
  store: { play: "Google Play'den edinin", appStore: "App Store'dan indirin", chrome: "Chrome'a ekle", note: "Ücretsiz · reklamsız · hesap gerekmez" },
  article: {
    team: "Brainura ekibi",
    minRead: (n) => `${n} dk okuma`,
    toc: "Bu makalede",
    takeaways: "Kısaca",
    updated: "Güncelleme",
  },
  blocks: { callout: { tip: "İpucu", note: "Bilmekte fayda var", warning: "Dikkat" }, myth: "Yaygın inanış", fact: "Araştırmalar ne diyor" },
  hub: {
    homeTitle: "Zeka oyunları ve beyin testleri",
    homeLead: "Ücretsiz online testler, kısa zeka oyunları ve hafıza, dikkat ve okuma üzerine anlaşılır makaleler.",
    testsTitle: "Ücretsiz online beyin testleri",
    testsLead: "Bilişsel psikolojinin klasik görevlerine dayanan kısa testler: refleks, hafıza, Stroop, Schulte tablosu ve okuma hızı. Kayıt yok, rekorun cihazında kalır.",
    gamesTitle: "Yetişkinler için zeka oyunları",
    gamesLead: "Brainura uygulamasında hafıza, dikkat, hız ve mantık için kısa günlük zeka oyunları. Bazılarını burada hemen oyna; kurallar ve ipuçları da burada.",
    learnTitle: "Makaleler",
    learnLead: "Hafıza, dikkat ve okuma üzerine, her iddianın arkasındaki araştırmayla anlaşılır makaleler: hızlı okuma, çalışma belleği, Dunning-Kruger etkisi.",
    takeTest: "Teste başla",
    read: "Oku",
    about: "Daha fazlası",
  },
  game: {
    free: "Uygulamada ücretsiz",
    premium: "Premium oyun",
    howToPlay: (n) => `${n} nasıl oynanır`,
    playIn: (n) => `Brainura'da oyna: ${n}`,
    playInBody: "Seviyesi sana göre ayarlanan 26 kısa zeka oyunundan biri. Günde beş dakika, reklamsız ve hesap gerektirmeden.",
    playHere: (n) => `${n}: burada online oyna`,
  },
  skills: { Memory: "Hafıza", Attention: "Dikkat", Speed: "Hız", Logic: "Mantık", Language: "Dil", Emotions: "Duygular" },
  download: {
    title: "Beynin için günde beş dakika",
    body: "Brainura'da hafıza, dikkat, hız ve mantık için 26 kısa oyun var; reklam da, büyük vaatler de yok.",
  },
  promo: {
    title: "Uygulamada daha fazla zeka oyunu",
    body: "Brainura'da hafıza, dikkat, hız ve mantık için 26 kısa oyun, günlük bir plan ve sana göre ayarlanan seviyeler var. 13 oyun ücretsiz.",
  },
  notFound: { title: "Sayfa bulunamadı", body: "Bu sayfa yok ya da taşındı.", home: "Ana sayfaya dön" },
  consent: {
    text: "Hangi sayfaların işe yaradığını görmek için Google Analytics çerezlerini kullanıyoruz. Reklam için kullanmıyoruz.",
    accept: "Kabul et",
    decline: "Reddet",
    more: "Gizlilik politikası",
    settings: "Çerez ayarları",
    privacyHref: "https://brainura.app/privacy",
  },
};

const CS: Ui = {
  nav: { home: "Domů", features: "Funkce", games: "Hry", tests: "Testy", learn: "Články", support: "Podpora", download: "Stáhnout", menu: "Menu" },
  footer: {
    brainGames: "Logické hry",
    brainTests: "Kognitivní testy",
    learn: "Články",
    privacy: "Zásady ochrany osobních údajů",
    terms: "Podmínky použití",
    support: "Podpora",
    rights: "Všechna práva vyhrazena.",
  },
  faq: "Časté dotazy",
  sources: "Zdroje",
  tryNext: "Vyzkoušejte také",
  store: { play: "Nyní na Google Play", appStore: "Stáhnout v App Storu", chrome: "Přidat do Chromu", note: "Zdarma · bez reklam · bez účtu" },
  article: {
    team: "Tým Brainura",
    minRead: (n) => `${n} min čtení`,
    toc: "V tomto článku",
    takeaways: "Stručně",
    updated: "Aktualizováno",
  },
  blocks: { callout: { tip: "Tip", note: "Dobré vědět", warning: "Pozor" }, myth: "Mýtus", fact: "Co říká výzkum" },
  hub: {
    homeTitle: "Logické hry a kognitivní testy",
    homeLead: "Bezplatné online testy, krátké logické hry a srozumitelné články o paměti, pozornosti a čtení.",
    testsTitle: "Bezplatné kognitivní testy online",
    testsLead: "Krátké testy podle klasických úloh kognitivní psychologie: paměť, reakce, Stroopův test a Schulteho tabulka. Bez registrace, rekord zůstane u vás.",
    gamesTitle: "Logické hry pro dospělé",
    gamesLead: "Krátké každodenní logické hry na paměť, pozornost, rychlost a logiku v aplikaci Brainura. Některé si zahrajete přímo tady; ke každé pravidla a tipy.",
    learnTitle: "Články",
    learnLead: "Srozumitelné články o paměti, pozornosti a čtení, u každého tvrzení s výzkumem: rychločtení, pracovní paměť, Dunning-Krugerův efekt a další.",
    takeTest: "Spustit test",
    read: "Číst",
    about: "Více",
  },
  game: {
    free: "V aplikaci zdarma",
    premium: "Hra Premium",
    howToPlay: (n) => `Jak hrát: ${n}`,
    playIn: (n) => `Hrajte v Brainuře: ${n}`,
    playInBody: "Jedna z 26 krátkých logických her s úrovněmi, které se vám přizpůsobují. Pět minut denně, bez reklam a bez účtu.",
    playHere: (n) => `${n}: hrajte online tady`,
  },
  skills: { Memory: "Paměť", Attention: "Pozornost", Speed: "Rychlost", Logic: "Logika", Language: "Jazyk", Emotions: "Emoce" },
  download: {
    title: "Pět minut denně pro váš mozek",
    body: "Brainura nabízí 26 krátkých her na paměť, pozornost, rychlost a logiku, bez reklam a bez velkých slibů.",
  },
  promo: {
    title: "Další logické hry v aplikaci",
    body: "Brainura nabízí 26 krátkých her na paměť, pozornost, rychlost a logiku, denní plán a úrovně, které se vám přizpůsobují. 13 her je zdarma.",
  },
  notFound: { title: "Stránka nenalezena", body: "Tato stránka neexistuje nebo byla přesunuta.", home: "Zpět na úvod" },
  consent: {
    text: "Používáme cookies Google Analytics, abychom viděli, které stránky jsou užitečné. K reklamě je nepoužíváme.",
    accept: "Přijmout",
    decline: "Odmítnout",
    more: "Zásady ochrany osobních údajů",
    settings: "Nastavení cookies",
    privacyHref: "https://brainura.app/privacy",
  },
};

const SV: Ui = {
  nav: { home: "Hem", features: "Funktioner", games: "Spel", tests: "Tester", learn: "Artiklar", support: "Hjälp", download: "Ladda ner", menu: "Meny" },
  footer: {
    brainGames: "Hjärngympa",
    brainTests: "Kognitiva tester",
    learn: "Artiklar",
    privacy: "Integritetspolicy",
    terms: "Användarvillkor",
    support: "Hjälp",
    rights: "Alla rättigheter förbehållna.",
  },
  faq: "Vanliga frågor",
  sources: "Källor",
  tryNext: "Testa också",
  store: { play: "Ladda ned på Google Play", appStore: "Hämta i App Store", chrome: "Lägg till i Chrome", note: "Gratis · utan reklam · utan konto" },
  article: {
    team: "Brainura-teamet",
    minRead: (n) => `${n} min läsning`,
    toc: "I den här artikeln",
    takeaways: "Kort sagt",
    updated: "Uppdaterad",
  },
  blocks: { callout: { tip: "Tips", note: "Bra att veta", warning: "Obs!" }, myth: "Myt", fact: "Vad forskningen säger" },
  hub: {
    homeTitle: "Hjärngympa och kognitiva tester",
    homeLead: "Gratis tester online, korta hjärngympaspel och lättlästa artiklar om minne, koncentration och läsning.",
    testsTitle: "Gratis kognitiva tester online",
    testsLead: "Korta tester byggda på klassiska uppgifter från kognitiv psykologi: minnestest, reaktionstest, Stroop-test, Schulte-tabell och läshastighet. Ingen registrering.",
    gamesTitle: "Hjärngympa för vuxna",
    gamesLead: "Korta dagliga hjärngympaspel för minne, koncentration, snabbhet och logik i appen Brainura. Några kan du spela direkt här, med regler och tips.",
    learnTitle: "Artiklar",
    learnLead: "Lättlästa artiklar om minne, koncentration och läsning, med forskningen bakom varje påstående: speed reading, arbetsminne, Dunning-Kruger och mer.",
    takeTest: "Gör testet",
    read: "Läs",
    about: "Läs mer",
  },
  game: {
    free: "Gratis i appen",
    premium: "Premiumspel",
    howToPlay: (n) => `Så spelar du ${n}`,
    playIn: (n) => `Spela ${n} i Brainura`,
    playInBody: "Ett av 26 korta hjärngympaspel, med nivåer som anpassar sig efter dig. Fem minuter om dagen, utan reklam och utan konto.",
    playHere: (n) => `Spela ${n} online här`,
  },
  skills: { Memory: "Minne", Attention: "Koncentration", Speed: "Snabbhet", Logic: "Logik", Language: "Språk", Emotions: "Känslor" },
  download: {
    title: "Fem minuter om dagen för hjärnan",
    body: "Brainura har 26 korta spel för minne, koncentration, snabbhet och logik, utan reklam och utan stora löften.",
  },
  promo: {
    title: "Mer hjärngympa i appen",
    body: "Brainura har 26 korta spel för minne, koncentration, snabbhet och logik, en dagsplan och nivåer som anpassar sig efter dig. 13 spel är gratis.",
  },
  notFound: { title: "Sidan hittades inte", body: "Sidan finns inte eller har flyttats.", home: "Till startsidan" },
  consent: {
    text: "Vi använder kakor från Google Analytics för att se vilka sidor som är användbara. Vi använder dem inte för reklam.",
    accept: "Godkänn",
    decline: "Avböj",
    more: "Integritetspolicy",
    settings: "Kakinställningar",
    privacyHref: "https://brainura.app/privacy",
  },
};

const RO: Ui = {
  nav: { home: "Acasă", features: "Funcții", games: "Jocuri", tests: "Teste", learn: "Articole", support: "Ajutor", download: "Descarcă", menu: "Meniu" },
  footer: {
    brainGames: "Jocuri pentru minte",
    brainTests: "Teste cognitive",
    learn: "Articole",
    privacy: "Politica de confidențialitate",
    terms: "Termeni de utilizare",
    support: "Ajutor",
    rights: "Toate drepturile rezervate.",
  },
  faq: "Întrebări frecvente",
  sources: "Surse",
  tryNext: "Încercați și",
  store: { play: "Descărcați de pe Google Play", appStore: "Descărcați din App Store", chrome: "Adăugați în Chrome", note: "Gratuit · fără reclame · fără cont" },
  article: {
    team: "Echipa Brainura",
    minRead: (n) => `${n} min de citit`,
    toc: "În acest articol",
    takeaways: "Pe scurt",
    updated: "Actualizat",
  },
  blocks: { callout: { tip: "Sfat", note: "Bine de știut", warning: "Atenție" }, myth: "Mit", fact: "Ce spune cercetarea" },
  hub: {
    homeTitle: "Jocuri pentru minte și teste cognitive",
    homeLead: "Teste online gratuite, jocuri scurte pentru minte și articole clare despre memorie, atenție și citire.",
    testsTitle: "Teste cognitive online gratuite",
    testsLead: "Teste scurte bazate pe sarcini clasice din psihologia cognitivă: test de memorie, test de reacție, testul Stroop și tabelul Schulte. Fără înregistrare.",
    gamesTitle: "Jocuri pentru minte pentru adulți",
    gamesLead: "Jocuri zilnice scurte pentru memorie, atenție, viteză și logică în aplicația Brainura. Pe unele le jucați direct aici, cu reguli și sfaturi.",
    learnTitle: "Articole",
    learnLead: "Articole clare despre memorie, atenție și citire, cu cercetarea din spatele fiecărei afirmații: citire rapidă, memoria de lucru, efectul Dunning-Kruger.",
    takeTest: "Faceți testul",
    read: "Citiți",
    about: "Aflați mai mult",
  },
  game: {
    free: "Gratuit în aplicație",
    premium: "Joc Premium",
    howToPlay: (n) => `Cum se joacă: ${n}`,
    playIn: (n) => `Jucați în Brainura: ${n}`,
    playInBody: "Unul dintre cele 26 de jocuri scurte pentru minte, cu niveluri care se adaptează la dumneavoastră. Cinci minute pe zi, fără reclame și fără cont.",
    playHere: (n) => `${n}: jucați online aici`,
  },
  skills: { Memory: "Memorie", Attention: "Atenție", Speed: "Viteză", Logic: "Logică", Language: "Limbaj", Emotions: "Emoții" },
  download: {
    title: "Cinci minute pe zi pentru creier",
    body: "Brainura are 26 de jocuri scurte pentru memorie, atenție, viteză și logică, fără reclame și fără promisiuni mari.",
  },
  promo: {
    title: "Mai multe jocuri pentru minte în aplicație",
    body: "Brainura are 26 de jocuri scurte pentru memorie, atenție, viteză și logică, un plan zilnic și niveluri care se adaptează. 13 jocuri sunt gratuite.",
  },
  notFound: { title: "Pagina nu a fost găsită", body: "Această pagină nu există sau a fost mutată.", home: "Înapoi acasă" },
  consent: {
    text: "Folosim cookie-uri Google Analytics ca să vedem ce pagini sunt utile. Nu le folosim pentru reclame.",
    accept: "Accept",
    decline: "Refuz",
    more: "Politica de confidențialitate",
    settings: "Setări cookie-uri",
    privacyHref: "https://brainura.app/privacy",
  },
};

const HU: Ui = {
  nav: { home: "Főoldal", features: "Funkciók", games: "Játékok", tests: "Tesztek", learn: "Cikkek", support: "Segítség", download: "Letöltés", menu: "Menü" },
  footer: {
    brainGames: "Logikai játékok",
    brainTests: "Kognitív tesztek",
    learn: "Cikkek",
    privacy: "Adatvédelmi irányelvek",
    terms: "Felhasználási feltételek",
    support: "Segítség",
    rights: "Minden jog fenntartva.",
  },
  faq: "Gyakori kérdések",
  sources: "Források",
  tryNext: "Próbálja ki ezt is",
  store: { play: "Letöltés a Google Playről", appStore: "Letöltés az App Store-ból", chrome: "Hozzáadás a Chrome-hoz", note: "Ingyenes · reklám nélkül · fiók nélkül" },
  article: {
    team: "A Brainura csapata",
    minRead: (n) => `${n} perc olvasás`,
    toc: "A cikk tartalma",
    takeaways: "Röviden",
    updated: "Frissítve",
  },
  blocks: { callout: { tip: "Tipp", note: "Jó tudni", warning: "Figyelem" }, myth: "Tévhit", fact: "Amit a kutatás mond" },
  hub: {
    homeTitle: "Logikai játékok és kognitív tesztek",
    homeLead: "Ingyenes online tesztek, rövid logikai játékok és érthető cikkek a memóriáról, a figyelemről és az olvasásról.",
    testsTitle: "Ingyenes online kognitív tesztek",
    testsLead: "Rövid tesztek a kognitív pszichológia klasszikus feladatai alapján: memóriateszt, reakcióidő-teszt, Stroop-teszt és Schulte-tábla. Regisztráció nélkül.",
    gamesTitle: "Logikai játékok felnőtteknek",
    gamesLead: "Rövid napi játékok a memóriához, a figyelemhez, a gyorsasághoz és a logikához a Brainura alkalmazásban. Néhányat itt is kipróbálhat, szabályokkal és tippekkel.",
    learnTitle: "Cikkek",
    learnLead: "Érthető cikkek a memóriáról, a figyelemről és az olvasásról, minden állítás mögött a kutatással: gyorsolvasás, munkamemória, Dunning-Kruger-hatás.",
    takeTest: "Teszt indítása",
    read: "Elolvasom",
    about: "Bővebben",
  },
  game: {
    free: "Ingyenes az alkalmazásban",
    premium: "Prémium játék",
    howToPlay: (n) => `Így játsszon: ${n}`,
    playIn: (n) => `Játsszon a Brainurában: ${n}`,
    playInBody: "Egy a 26 rövid logikai játék közül, Önhöz igazodó szintekkel. Napi öt perc, reklám és fiók nélkül.",
    playHere: (n) => `${n}: játsszon online itt`,
  },
  skills: { Memory: "Memória", Attention: "Figyelem", Speed: "Gyorsaság", Logic: "Logika", Language: "Nyelv", Emotions: "Érzelmek" },
  download: {
    title: "Napi öt perc az agyának",
    body: "A Brainurában 26 rövid játék van a memóriához, a figyelemhez, a gyorsasághoz és a logikához, reklámok és nagy ígéretek nélkül.",
  },
  promo: {
    title: "További logikai játékok az alkalmazásban",
    body: "A Brainurában 26 rövid játék van a memóriához, a figyelemhez, a gyorsasághoz és a logikához, napi tervvel és Önhöz igazodó szintekkel. 13 játék ingyenes.",
  },
  notFound: { title: "Az oldal nem található", body: "Ez az oldal nem létezik, vagy máshová került.", home: "Vissza a főoldalra" },
  consent: {
    text: "Google Analytics sütiket használunk, hogy lássuk, mely oldalak hasznosak. Hirdetésekhez nem használjuk őket.",
    accept: "Elfogadom",
    decline: "Elutasítom",
    more: "Adatvédelmi irányelvek",
    settings: "Sütibeállítások",
    privacyHref: "https://brainura.app/privacy",
  },
};

const EL: Ui = {
  nav: { home: "Αρχική", features: "Δυνατότητες", games: "Παιχνίδια", tests: "Τεστ", learn: "Άρθρα", support: "Βοήθεια", download: "Λήψη", menu: "Μενού" },
  footer: {
    brainGames: "Παιχνίδια λογικής",
    brainTests: "Τεστ μνήμης και προσοχής",
    learn: "Άρθρα",
    privacy: "Πολιτική απορρήτου",
    terms: "Όροι χρήσης",
    support: "Βοήθεια",
    rights: "Με την επιφύλαξη παντός δικαιώματος.",
  },
  faq: "Συχνές ερωτήσεις",
  sources: "Πηγές",
  tryNext: "Δοκιμάστε επίσης",
  store: { play: "Λήψη από το Google Play", appStore: "Λήψη από το App Store", chrome: "Προσθήκη στο Chrome", note: "Δωρεάν · χωρίς διαφημίσεις · χωρίς λογαριασμό" },
  article: {
    team: "Η ομάδα του Brainura",
    minRead: (n) => `${n} λεπτά ανάγνωσης`,
    toc: "Περιεχόμενα",
    takeaways: "Με λίγα λόγια",
    updated: "Ενημέρωση",
  },
  blocks: { callout: { tip: "Συμβουλή", note: "Καλό να ξέρετε", warning: "Προσοχή" }, myth: "Μύθος", fact: "Τι λέει η έρευνα" },
  hub: {
    homeTitle: "Παιχνίδια λογικής και τεστ για το μυαλό",
    homeLead: "Δωρεάν online τεστ, σύντομα παιχνίδια λογικής και κατανοητά άρθρα για τη μνήμη, την προσοχή και την ανάγνωση.",
    testsTitle: "Δωρεάν online τεστ μνήμης και προσοχής",
    testsLead: "Σύντομα τεστ βασισμένα σε κλασικές δοκιμασίες της γνωστικής ψυχολογίας: τεστ μνήμης, τεστ αντανακλαστικών, τεστ Stroop και πίνακας Schulte. Χωρίς εγγραφή.",
    gamesTitle: "Παιχνίδια λογικής για ενήλικες",
    gamesLead: "Σύντομα παιχνίδια για τη μνήμη, την προσοχή, την ταχύτητα και τη λογική στο Brainura. Μερικά παίζονται και εδώ, με κανόνες και συμβουλές.",
    learnTitle: "Άρθρα",
    learnLead: "Κατανοητά άρθρα για τη μνήμη, την προσοχή και την ανάγνωση, με την έρευνα πίσω από κάθε ισχυρισμό: ταχεία ανάγνωση, μνήμη εργασίας, φαινόμενο Dunning-Kruger.",
    takeTest: "Κάντε το τεστ",
    read: "Διαβάστε",
    about: "Περισσότερα",
  },
  game: {
    free: "Δωρεάν στην εφαρμογή",
    premium: "Παιχνίδι Premium",
    howToPlay: (n) => `Πώς παίζεται: ${n}`,
    playIn: (n) => `Παίξτε στο Brainura: ${n}`,
    playInBody: "Ένα από τα 26 σύντομα παιχνίδια λογικής, με επίπεδα που προσαρμόζονται σε εσάς. Πέντε λεπτά τη μέρα, χωρίς διαφημίσεις και χωρίς λογαριασμό.",
    playHere: (n) => `${n}: παίξτε online εδώ`,
  },
  skills: { Memory: "Μνήμη", Attention: "Προσοχή", Speed: "Ταχύτητα", Logic: "Λογική", Language: "Γλώσσα", Emotions: "Συναισθήματα" },
  download: {
    title: "Πέντε λεπτά τη μέρα για το μυαλό σας",
    body: "Το Brainura έχει 26 σύντομα παιχνίδια για τη μνήμη, την προσοχή, την ταχύτητα και τη λογική, χωρίς διαφημίσεις και χωρίς μεγάλες υποσχέσεις.",
  },
  promo: {
    title: "Περισσότερα παιχνίδια λογικής στην εφαρμογή",
    body: "Το Brainura έχει 26 σύντομα παιχνίδια για τη μνήμη, την προσοχή, την ταχύτητα και τη λογική, με καθημερινό πρόγραμμα και επίπεδα που προσαρμόζονται σε εσάς. 13 παιχνίδια είναι δωρεάν.",
  },
  notFound: { title: "Η σελίδα δεν βρέθηκε", body: "Αυτή η σελίδα δεν υπάρχει ή έχει μετακινηθεί.", home: "Επιστροφή στην αρχική" },
  consent: {
    text: "Χρησιμοποιούμε cookies του Google Analytics για να βλέπουμε ποιες σελίδες είναι χρήσιμες. Δεν τα χρησιμοποιούμε για διαφημίσεις.",
    accept: "Αποδοχή",
    decline: "Απόρριψη",
    more: "Πολιτική απορρήτου",
    settings: "Ρυθμίσεις cookies",
    privacyHref: "https://brainura.app/privacy",
  },
};

const ID: Ui = {
  nav: { home: "Beranda", features: "Fitur", games: "Game", tests: "Tes", learn: "Artikel", support: "Bantuan", download: "Unduh", menu: "Menu" },
  footer: {
    brainGames: "Game asah otak",
    brainTests: "Tes daya ingat dan konsentrasi",
    learn: "Artikel",
    privacy: "Kebijakan Privasi",
    terms: "Ketentuan Penggunaan",
    support: "Bantuan",
    rights: "Hak cipta dilindungi.",
  },
  faq: "Pertanyaan umum",
  sources: "Sumber",
  tryNext: "Coba juga",
  store: { play: "Unduh di Google Play", appStore: "Unduh di App Store", chrome: "Tambahkan ke Chrome", note: "Gratis · tanpa iklan · tanpa akun" },
  article: {
    team: "Tim Brainura",
    minRead: (n) => `${n} menit membaca`,
    toc: "Daftar isi",
    takeaways: "Ringkasnya",
    updated: "Diperbarui",
  },
  blocks: { callout: { tip: "Tips", note: "Perlu diketahui", warning: "Perhatian" }, myth: "Mitos", fact: "Kata penelitian" },
  hub: {
    homeTitle: "Game asah otak dan tes kognitif",
    homeLead: "Tes online gratis, game asah otak singkat, dan artikel yang mudah dipahami tentang daya ingat, konsentrasi, dan membaca.",
    testsTitle: "Tes kognitif online gratis",
    testsLead: "Tes singkat berdasarkan uji klasik psikologi kognitif: tes daya ingat, tes refleks, tes Stroop, dan tabel Schulte. Tanpa pendaftaran.",
    gamesTitle: "Game asah otak untuk orang dewasa",
    gamesLead: "Game singkat untuk daya ingat, perhatian, kecepatan, dan logika di aplikasi Brainura. Beberapa bisa dimainkan di sini, lengkap dengan aturan dan tips.",
    learnTitle: "Artikel",
    learnLead: "Artikel mudah dipahami tentang daya ingat, perhatian, dan membaca, dengan penelitian di balik setiap klaim: membaca cepat, memori kerja, efek Dunning-Kruger.",
    takeTest: "Mulai tes",
    read: "Baca",
    about: "Selengkapnya",
  },
  game: {
    free: "Gratis di aplikasi",
    premium: "Game Premium",
    howToPlay: (n) => `Cara bermain: ${n}`,
    playIn: (n) => `Mainkan di Brainura: ${n}`,
    playInBody: "Salah satu dari 26 game asah otak singkat, dengan level yang menyesuaikan diri dengan Anda. Lima menit sehari, tanpa iklan dan tanpa akun.",
    playHere: (n) => `${n}: main online di sini`,
  },
  skills: { Memory: "Daya ingat", Attention: "Perhatian", Speed: "Kecepatan", Logic: "Logika", Language: "Bahasa", Emotions: "Emosi" },
  download: {
    title: "Lima menit sehari untuk otak Anda",
    body: "Brainura punya 26 game singkat untuk daya ingat, perhatian, kecepatan, dan logika, tanpa iklan dan tanpa janji muluk.",
  },
  promo: {
    title: "Lebih banyak game asah otak di aplikasi",
    body: "Brainura punya 26 game singkat untuk daya ingat, perhatian, kecepatan, dan logika, dengan program harian dan level yang menyesuaikan diri dengan Anda. 13 game gratis.",
  },
  notFound: { title: "Halaman tidak ditemukan", body: "Halaman ini tidak ada atau sudah dipindahkan.", home: "Kembali ke beranda" },
  consent: {
    text: "Kami memakai cookie Google Analytics untuk melihat halaman mana yang berguna. Kami tidak memakainya untuk iklan.",
    accept: "Terima",
    decline: "Tolak",
    more: "Kebijakan Privasi",
    settings: "Pengaturan cookie",
    privacyHref: "https://brainura.app/privacy",
  },
};

const VI: Ui = {
  nav: { home: "Trang chủ", features: "Tính năng", games: "Trò chơi", tests: "Bài test", learn: "Bài viết", support: "Hỗ trợ", download: "Tải về", menu: "Menu" },
  footer: {
    brainGames: "Game trí tuệ",
    brainTests: "Test trí nhớ và khả năng tập trung",
    learn: "Bài viết",
    privacy: "Chính sách quyền riêng tư",
    terms: "Điều khoản sử dụng",
    support: "Hỗ trợ",
    rights: "Bảo lưu mọi quyền.",
  },
  faq: "Câu hỏi thường gặp",
  sources: "Nguồn",
  tryNext: "Thử thêm",
  store: { play: "Tải trên Google Play", appStore: "Tải trên App Store", chrome: "Thêm vào Chrome", note: "Miễn phí · không quảng cáo · không cần tài khoản" },
  article: {
    team: "Đội ngũ Brainura",
    minRead: (n) => `${n} phút đọc`,
    toc: "Mục lục",
    takeaways: "Tóm tắt",
    updated: "Cập nhật",
  },
  blocks: { callout: { tip: "Mẹo", note: "Cần biết", warning: "Lưu ý" }, myth: "Lầm tưởng", fact: "Nghiên cứu nói gì" },
  hub: {
    homeTitle: "Game trí tuệ và bài test nhận thức",
    homeLead: "Bài test online miễn phí, game trí tuệ ngắn và bài viết dễ hiểu về trí nhớ, sự tập trung và việc đọc.",
    testsTitle: "Bài test nhận thức online miễn phí",
    testsLead: "Bài test ngắn dựa trên các thí nghiệm kinh điển của tâm lý học nhận thức: test trí nhớ, test phản xạ, test Stroop và bảng Schulte. Không cần đăng ký.",
    gamesTitle: "Game trí tuệ cho người lớn",
    gamesLead: "Trò chơi ngắn cho trí nhớ, sự chú ý, tốc độ và tư duy logic trong ứng dụng Brainura. Một số chơi được ngay tại đây, kèm luật chơi và mẹo.",
    learnTitle: "Bài viết",
    learnLead: "Bài viết dễ hiểu về trí nhớ, sự chú ý và việc đọc, có nghiên cứu cho từng nhận định: đọc nhanh, trí nhớ làm việc, hiệu ứng Dunning-Kruger.",
    takeTest: "Làm bài test",
    read: "Đọc",
    about: "Tìm hiểu",
  },
  game: {
    free: "Miễn phí trong ứng dụng",
    premium: "Trò chơi Premium",
    howToPlay: (n) => `Cách chơi: ${n}`,
    playIn: (n) => `Chơi trên Brainura: ${n}`,
    playInBody: "Một trong 26 game trí tuệ ngắn, với cấp độ tự điều chỉnh theo bạn. Năm phút mỗi ngày, không quảng cáo, không cần tài khoản.",
    playHere: (n) => `${n}: chơi online tại đây`,
  },
  skills: { Memory: "Trí nhớ", Attention: "Chú ý", Speed: "Tốc độ", Logic: "Logic", Language: "Ngôn ngữ", Emotions: "Cảm xúc" },
  download: {
    title: "Năm phút mỗi ngày cho bộ não",
    body: "Brainura có 26 trò chơi ngắn cho trí nhớ, sự chú ý, tốc độ và tư duy logic, không quảng cáo và không hứa hẹn viển vông.",
  },
  promo: {
    title: "Thêm nhiều game trí tuệ trong ứng dụng",
    body: "Brainura có 26 trò chơi ngắn cho trí nhớ, sự chú ý, tốc độ và tư duy logic, với chương trình mỗi ngày và cấp độ tự điều chỉnh theo bạn. 13 trò chơi miễn phí.",
  },
  notFound: { title: "Không tìm thấy trang", body: "Trang này không tồn tại hoặc đã được chuyển đi.", home: "Về trang chủ" },
  consent: {
    text: "Chúng tôi dùng cookie Google Analytics để biết trang nào hữu ích. Chúng tôi không dùng chúng cho quảng cáo.",
    accept: "Đồng ý",
    decline: "Từ chối",
    more: "Chính sách quyền riêng tư",
    settings: "Cài đặt cookie",
    privacyHref: "https://brainura.app/privacy",
  },
};

const DA: Ui = {
  nav: { home: "Forside", features: "Funktioner", games: "Spil", tests: "Tests", learn: "Artikler", support: "Hjælp", download: "Download", menu: "Menu" },
  footer: {
    brainGames: "Hjernetræning",
    brainTests: "Kognitive tests",
    learn: "Artikler",
    privacy: "Privatlivspolitik",
    terms: "Vilkår for brug",
    support: "Hjælp",
    rights: "Alle rettigheder forbeholdes.",
  },
  faq: "Ofte stillede spørgsmål",
  sources: "Kilder",
  tryNext: "Prøv også",
  store: { play: "Hent på Google Play", appStore: "Hent i App Store", chrome: "Føj til Chrome", note: "Gratis · uden reklamer · uden konto" },
  article: {
    team: "Brainura-teamet",
    minRead: (n) => `${n} min. læsning`,
    toc: "I denne artikel",
    takeaways: "Kort fortalt",
    updated: "Opdateret",
  },
  blocks: { callout: { tip: "Tip", note: "Godt at vide", warning: "Bemærk" }, myth: "Myte", fact: "Hvad forskningen siger" },
  hub: {
    homeTitle: "Hjernetræning og kognitive tests",
    homeLead: "Gratis tests online, korte hjernetræningsspil og letlæste artikler om hukommelse, koncentration og læsning.",
    testsTitle: "Gratis kognitive tests online",
    testsLead: "Korte tests bygget på klassiske opgaver fra kognitiv psykologi: hukommelsestest, reaktionstest, Stroop-test og Schulte-tabel. Ingen tilmelding.",
    gamesTitle: "Hjernetræning for voksne",
    gamesLead: "Korte daglige spil til hjernetræning: hukommelse, koncentration, hurtighed og logik i appen Brainura. Nogle kan du spille direkte her, med regler og tips.",
    learnTitle: "Artikler",
    learnLead: "Letlæste artikler om hukommelse, koncentration og læsning, med forskningen bag hver påstand: hurtiglæsning, arbejdshukommelse, Dunning-Kruger og mere.",
    takeTest: "Tag testen",
    read: "Læs",
    about: "Læs mere",
  },
  game: {
    free: "Gratis i appen",
    premium: "Premium-spil",
    howToPlay: (n) => `Sådan spiller du ${n}`,
    playIn: (n) => `Spil ${n} i Brainura`,
    playInBody: "Et af 26 korte spil til hjernetræning, med niveauer der tilpasser sig dig. Fem minutter om dagen, uden reklamer og uden konto.",
    playHere: (n) => `Spil ${n} online her`,
  },
  skills: { Memory: "Hukommelse", Attention: "Koncentration", Speed: "Hurtighed", Logic: "Logik", Language: "Sprog", Emotions: "Følelser" },
  download: {
    title: "Fem minutter om dagen til hjernen",
    body: "Brainura har 26 korte spil til hukommelse, koncentration, hurtighed og logik, uden reklamer og uden store løfter.",
  },
  promo: {
    title: "Mere hjernetræning i appen",
    body: "Brainura har 26 korte spil til hukommelse, koncentration, hurtighed og logik, en dagsplan og niveauer der tilpasser sig dig. 13 spil er gratis.",
  },
  notFound: { title: "Siden blev ikke fundet", body: "Siden findes ikke eller er blevet flyttet.", home: "Til forsiden" },
  consent: {
    text: "Vi bruger cookies fra Google Analytics til at se, hvilke sider der er nyttige. Vi bruger dem ikke til reklamer.",
    accept: "Accepter",
    decline: "Afvis",
    more: "Privatlivspolitik",
    settings: "Cookieindstillinger",
    privacyHref: "https://brainura.app/privacy",
  },
};

export const UI: Record<Locale, Ui> = {
  en: EN,
  ru: RU,
  uk: UK,
  de: DE,
  es: ES,
  pt: PT,
  it: IT,
  fr: FR,
  pl: PL,
  nl: NL,
  ja: JA,
  tr: TR,
  cs: CS,
  sv: SV,
  ro: RO,
  hu: HU,
  el: EL,
  id: ID,
  vi: VI,
  da: DA,
  qa: EN,
};
