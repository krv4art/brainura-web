// Тексты главной (лендинга) по языкам. Вёрстка — src/components/landing.tsx, одна на все языки.
//
// 🔒 Лендинг — НЕ SEO-страница: он пишется как презентабельное описание продукта и ПЕРЕВОДИТСЯ
// качественно, а не собирается под ключи (решение владельца 12.11.2026). Плотность ключей и
// ядро здесь не считаются; названия игр — как в приложении (exercise_names/<код>.dart).
// Язык без записи здесь получает вместо лендинга каталог разделов (LangHomeView).

import type { Locale } from "@/lib/i18n";

export type FeatureIcon = "brain" | "timer" | "users" | "target" | "trophy" | "shield";

export interface Landing {
  /** <title> и описание главной. */
  meta: { title: string; description: string };
  badge: string;
  /** H1 из трёх частей: до, акцент (градиент), после. `nowrap` — часть акцента без переноса. */
  h1: { before: string; accent: string; nowrap?: string; after: string };
  lead: string;
  stores: {
    playTop: string;
    playName: string;
    appleTop: string;
    appleName: string;
    chromeTop: string;
    chromeName: string;
    note: string;
  };
  areas: string[];
  /**
   * Скриншоты — свои у каждого языка, с интерфейсом на этом языке: набор стора Google Play
   * (`docs/aso/screenshots/_v2-testset/gp/<код>/`, 704×1520) → `public/screenshots/<код>/*.jpg`.
   */
  screenshots: { title: string; lead: string; shots: { src: string; caption: string }[] };
  features: { title: string; accent: string; lead: string; items: { icon: FeatureIcon; title: string; body: string }[] };
  faq: {
    title: string;
    /** Строка с маркером {support} — на его место ставится ссылка. */
    lead: string;
    supportLink: string;
    items: { q: string; a: string }[];
  };
  cta: { title: string; body: string; play: string; apple: string; chrome: string; help: string; helpLink: string };
  /** Заголовок каталога разделов под лендингом (только у языков). */
  catalog: { title: string; lead: string };
}

const EN: Landing = {
  meta: {
    title: "Brainura — Brain Training in 5 Minutes a Day",
    description:
      "Train your brain in 5 minutes a day. 28 short games for memory, focus, processing speed and logic. 41 languages, daily plan, streaks, no ads.",
  },
  badge: "28 brain games · No ads",
  h1: { before: "Give your brain a ", nowrap: "5-minute", accent: " workout", after: " every day." },
  lead:
    "Brainura is a collection of short brain games for memory, attention, speed and logic. Play solo or challenge a friend, follow a daily plan and watch your streak grow. No ads.",
  stores: {
    playTop: "Get it on",
    playName: "Google Play",
    appleTop: "Download on the",
    appleName: "App Store",
    chromeTop: "Add to Chrome",
    chromeName: "Chrome extension",
    note: "Free to install · 13 games are free and stay free",
  },
  areas: ["Memory", "Attention", "Processing Speed", "Logic", "Emotional Intelligence"],
  screenshots: {
    title: "See it in action",
    lead: "A look inside the Android app: your daily workout, the Arena, the game catalog and your rewards.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Your daily 5-minute workout" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 games, one for every skill" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Duel your friends live" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Earn XP, unlock achievements" },
    ],
  },
  features: {
    title: "What's",
    accent: "inside",
    lead:
      "Short games built on classic cognitive tasks and sorted by the skill they train: memory, attention, processing speed, logic and emotional intelligence.",
    items: [
      {
        icon: "brain",
        title: "28 Brain Games",
        body:
          "Stroop Test, Schulte Tables, Memory Matrix, Sudoku, Anagrams, Mood Swipe and more. Each one trains memory, attention, speed, logic or emotional intelligence. 13 are free and stay free; the rest are Premium.",
      },
      {
        icon: "timer",
        title: "A Daily Plan, Five Minutes",
        body: "Short sessions, a daily program and reminders you control. Build a streak without giving up your evening.",
      },
      {
        icon: "users",
        title: "Duel Your Friends",
        body:
          "The daily Arena challenge puts everyone on the same board, and live duels let you race a friend head-to-head. Available on Android.",
      },
      {
        icon: "target",
        title: "Difficulty That Adapts",
        body:
          "Most games have up to 80 levels. Play well and the level rises, struggle and it eases off: hard enough to stay interesting, never a wall.",
      },
      {
        icon: "trophy",
        title: "Streaks, XP & Achievements",
        body: "Over 100 achievements, daily streaks and XP make your consistency something you can actually see.",
      },
      {
        icon: "shield",
        title: "No Ads, 41 Languages",
        body:
          "No ads between your games. The app speaks 41 languages, from English and Spanish to Finnish, Hindi and Thai.",
      },
    ],
  },
  faq: {
    title: "Questions you might be asking",
    lead: "Short answers. If something's still unclear, our {support} has more.",
    supportLink: "support page",
    items: [
      {
        q: "How much time does it take?",
        a: "A session is about five minutes: pick any game or follow the daily plan. Play more whenever you feel like it.",
      },
      {
        q: "Is this actually based on science?",
        a: "The games are built on classic tasks from cognitive psychology: the Stroop test, Schulte tables, reaction-time and working-memory exercises. Brainura is a training and entertainment app, not a medical device, and we don't claim that it diagnoses, treats or prevents any condition.",
      },
      {
        q: "How much does it cost?",
        a: "Free to install. 13 games are free and stay free. The rest of the games are Premium, a subscription. On Android it is monthly or yearly: in the US $5.99/month or $21.99/year, with prices adjusted by country. The iPhone app is free for now.",
      },
      {
        q: "Do I need an account?",
        a: "No. There is no sign-up: open the app and play. Most games work offline; the Arena and some other features need an internet connection.",
      },
      {
        q: "Will my progress sync between iPhone and Android?",
        a: "Not yet. Brainura has no accounts, so progress stays on the device where you earned it. Subscriptions are bought through Apple or Google, so a purchase on one platform does not carry over to the other automatically.",
      },
      {
        q: "Who is it for?",
        a: "Anyone who wants a quick daily mental workout. Difficulty runs from easy to very hard, so beginners and puzzle fans both find a level.",
      },
      {
        q: "What is the Chrome extension?",
        a: "A free extension with 6 of the games for a quick brain break while you work. Get it from the Chrome Web Store using the button above.",
      },
    ],
  },
  cta: {
    title: "Start your first 5-minute session today",
    body: "Free to install. 13 games are free and stay free.",
    play: "Get on Google Play",
    apple: "Download on the App Store",
    chrome: "Add Chrome extension",
    help: "Need help? {link}.",
    helpLink: "Contact support",
  },
  catalog: { title: "Tests, games and articles", lead: "" },
};

const RU: Landing = {
  meta: {
    title: "Brainura — тренировка мозга за 5 минут в день",
    description:
      "Тренируйте мозг по пять минут в день. 28 коротких игр для памяти, внимания, скорости мышления и логики. 41 язык, ежедневный план, серии, без рекламы.",
  },
  badge: "28 игр для мозга · Без рекламы",
  h1: { before: "Тренируйте мозг ", accent: " в день", nowrap: "по 5 минут", after: "." },
  lead:
    "Brainura — набор коротких игр для тренировки памяти, внимания, скорости мышления и логики. Играйте сами или бросайте вызов другу, занимайтесь по ежедневному плану и следите, как растёт ваша серия. Без рекламы.",
  stores: {
    playTop: "Доступно в",
    playName: "Google Play",
    appleTop: "Загрузите в",
    appleName: "App Store",
    chromeTop: "Добавить в Chrome",
    chromeName: "Расширение для Chrome",
    note: "Установка бесплатна · 13 игр бесплатны и останутся такими",
  },
  areas: ["Память", "Внимание", "Скорость мышления", "Логика", "Эмоциональный интеллект"],
  screenshots: {
    title: "Посмотрите, как это работает",
    lead: "Так выглядит приложение для Android изнутри: ежедневная тренировка, каталог игр, Арена и награды.",
    // Русский набор стора (герой → каталог → Арена → награды, порядок стора с 22.10).
    shots: [
      { src: "/screenshots/ru/1_hero.jpg", caption: "Ежедневная 5-минутная тренировка" },
      { src: "/screenshots/ru/2_catalog.jpg", caption: "28 игр — на каждый навык" },
      { src: "/screenshots/ru/3_arena.jpg", caption: "Дуэли с друзьями в реальном времени" },
      { src: "/screenshots/ru/4_reward.jpg", caption: "Копите опыт, открывайте достижения" },
    ],
  },
  features: {
    title: "Что",
    accent: "внутри",
    lead:
      "Короткие игры по классическим заданиям когнитивной психологии, сгруппированные по тому, какой навык они тренируют: память, внимание, скорость мышления, логику и эмоциональный интеллект.",
    items: [
      {
        icon: "brain",
        title: "28 игр для мозга",
        body:
          "Тест Струпа, Таблицы Шульте, Матрица памяти, Судоку, Анаграммы, Эмпат и другие. Каждая тренирует память, внимание, скорость, логику или эмоциональный интеллект. 13 игр бесплатны и останутся бесплатными, остальные — в Premium.",
      },
      {
        icon: "timer",
        title: "Ежедневный план на пять минут",
        body: "Короткие занятия, программа на каждый день и напоминания, которыми управляете вы. Наращивайте серию, не жертвуя вечером.",
      },
      {
        icon: "users",
        title: "Дуэли с друзьями",
        body:
          "В ежедневном вызове Арены все решают одно и то же задание, а в живых дуэлях можно сразиться с другом один на один. Доступно на Android.",
      },
      {
        icon: "target",
        title: "Сложность, которая подстраивается",
        body:
          "В большинстве игр до 80 уровней. Получается — уровень растёт, не получается — становится легче: достаточно трудно, чтобы не было скучно, но без тупиков.",
      },
      {
        icon: "trophy",
        title: "Серии, опыт и достижения",
        body: "Более 100 достижений, ежедневные серии и очки опыта наглядно показывают вашу регулярность.",
      },
      {
        icon: "shield",
        title: "Без рекламы, 41 язык",
        body:
          "Никакой рекламы между играми. Приложение доступно на 41 языке — от английского и испанского до финского, хинди и тайского.",
      },
    ],
  },
  faq: {
    title: "Частые вопросы",
    lead: "Короткие ответы. Если что-то осталось неясным, больше подробностей — на {support}.",
    supportLink: "странице поддержки",
    items: [
      {
        q: "Сколько времени это занимает?",
        a: "Одно занятие — около пяти минут: выберите любую игру или следуйте ежедневному плану. Играйте дольше, когда захочется.",
      },
      {
        q: "Это действительно основано на науке?",
        a: "Игры построены на классических заданиях когнитивной психологии: тест Струпа, таблицы Шульте, упражнения на время реакции и рабочую память. Brainura — приложение для тренировки и развлечения, а не медицинское изделие, и мы не утверждаем, что оно диагностирует, лечит или предотвращает какие-либо заболевания.",
      },
      {
        q: "Сколько это стоит?",
        a: "Установка бесплатна. 13 игр бесплатны и останутся такими. Остальные игры входят в Premium — это подписка: на Android её можно оформить на месяц или на год; цены зависят от страны и указаны в магазине приложений (например, в США — $5,99 в месяц или $21,99 в год). Приложение для iPhone пока бесплатно.",
      },
      {
        q: "Нужен ли аккаунт?",
        a: "Нет. Регистрации нет: откройте приложение и играйте. Большинство игр работает без интернета; для Арены и ещё некоторых функций нужен интернет.",
      },
      {
        q: "Синхронизируется ли прогресс между iPhone и Android?",
        a: "Пока нет. В Brainura нет аккаунтов, поэтому прогресс остаётся на том устройстве, где вы его заработали. Подписки покупаются через Apple или Google, поэтому покупка на одной платформе не переносится на другую автоматически.",
      },
      {
        q: "Для кого это приложение?",
        a: "Для всех, кому нужна быстрая ежедневная зарядка для ума. Сложность — от лёгкой до очень трудной, поэтому и новички, и любители головоломок найдут свой уровень.",
      },
      {
        q: "Что такое расширение для Chrome?",
        a: "Бесплатное расширение с 6 играми — для короткого перерыва для мозга во время работы. Установить его можно из Интернет-магазина Chrome по кнопке выше.",
      },
    ],
  },
  cta: {
    title: "Начните первое пятиминутное занятие сегодня",
    body: "Установка бесплатна. 13 игр бесплатны и останутся такими.",
    play: "Скачать в Google Play",
    apple: "Загрузить в App Store",
    chrome: "Добавить расширение для Chrome",
    help: "Нужна помощь? {link}.",
    helpLink: "Написать в поддержку",
  },
  catalog: {
    title: "Тесты, игры и статьи",
    lead: "Попробуйте тренировки для мозга прямо в браузере и узнайте, как они работают.",
  },
};

// Украинский: одобрен владельцем 13.11.2026 по таблице docs/growth/seo/l10n/audit_landing_uk.md
// (репо приложения). «ви», апостроф ’, «застосунок»; названия игр — exercise_names/uk.dart.
const UK: Landing = {
  meta: {
    title: "Brainura — тренування мозку за 5 хвилин на день",
    description:
      "Тренуйте мозок по п’ять хвилин на день. 28 коротких ігор для пам’яті, уваги, швидкості мислення та логіки. 41 мова, щоденний план, серії, без реклами.",
  },
  badge: "28 ігор для мозку · Без реклами",
  h1: { before: "Тренуйте мозок ", accent: " на день", nowrap: "по 5 хвилин", after: "." },
  lead:
    "Brainura — набір коротких ігор для тренування пам’яті, уваги, швидкості мислення та логіки. Грайте самі або киньте виклик другові, займайтеся за щоденним планом і стежте, як зростає ваша серія. Без реклами.",
  stores: {
    playTop: "Доступно в",
    playName: "Google Play",
    appleTop: "Завантажте в",
    appleName: "App Store",
    chromeTop: "Додати в Chrome",
    chromeName: "Розширення для Chrome",
    note: "Встановлення безкоштовне · 13 ігор безкоштовні й залишаться такими",
  },
  areas: ["Пам’ять", "Увага", "Швидкість мислення", "Логіка", "Емоційний інтелект"],
  screenshots: {
    title: "Подивіться, як це працює",
    lead: "Так виглядає застосунок для Android зсередини: щоденне тренування, каталог ігор, Арена й нагороди.",
    // Український набір стора (герой → каталог → Арена → нагороди).
    shots: [
      { src: "/screenshots/uk/1_hero.jpg", caption: "Щоденне 5-хвилинне тренування" },
      { src: "/screenshots/uk/2_catalog.jpg", caption: "28 ігор — на кожну навичку" },
      { src: "/screenshots/uk/3_arena.jpg", caption: "Дуелі з друзями в реальному часі" },
      { src: "/screenshots/uk/4_reward.jpg", caption: "Збирайте досвід, відкривайте досягнення" },
    ],
  },
  features: {
    title: "Що",
    accent: "всередині",
    lead:
      "Короткі ігри на основі класичних завдань когнітивної психології, згруповані за тим, яку навичку вони тренують: пам’ять, увагу, швидкість мислення, логіку та емоційний інтелект.",
    items: [
      {
        icon: "brain",
        title: "28 ігор для мозку",
        body:
          "Тест Струпа, Таблиці Шульте, Матриця пам’яті, Судоку, Анаграми, Емпат та інші. Кожна тренує пам’ять, увагу, швидкість, логіку або емоційний інтелект. 13 ігор безкоштовні й залишаться безкоштовними, решта — у Premium.",
      },
      {
        icon: "timer",
        title: "Щоденний план на п’ять хвилин",
        body: "Короткі заняття, програма на кожен день і нагадування, якими керуєте ви. Нарощуйте серію, не жертвуючи вечором.",
      },
      {
        icon: "users",
        title: "Дуелі з друзями",
        body:
          "У щоденному виклику Арени всі розв’язують одне й те саме завдання, а в живих дуелях можна позмагатися з другом сам на сам. Доступно на Android.",
      },
      {
        icon: "target",
        title: "Складність, що підлаштовується",
        body:
          "У більшості ігор до 80 рівнів. Виходить — рівень зростає, не виходить — стає легше: достатньо складно, щоб не було нудно, але без глухих кутів.",
      },
      {
        icon: "trophy",
        title: "Серії, досвід і досягнення",
        body: "Понад 100 досягнень, щоденні серії та очки досвіду наочно показують вашу регулярність.",
      },
      {
        icon: "shield",
        title: "Без реклами, 41 мова",
        body:
          "Жодної реклами між іграми. Застосунок доступний 41 мовою — від англійської та іспанської до фінської, гінді й тайської.",
      },
    ],
  },
  faq: {
    title: "Часті запитання",
    lead: "Короткі відповіді. Якщо щось лишилося незрозумілим, більше подробиць — на {support}.",
    supportLink: "сторінці підтримки",
    items: [
      {
        q: "Скільки часу це займає?",
        a: "Одне заняття — близько п’яти хвилин: оберіть будь-яку гру або займайтеся за щоденним планом. Грайте довше, коли захочеться.",
      },
      {
        q: "Це справді ґрунтується на науці?",
        a: "Ігри побудовані на класичних завданнях когнітивної психології: тест Струпа, таблиці Шульте, вправи на час реакції та робочу пам’ять. Brainura — застосунок для тренування й розваги, а не медичний виріб, і ми не стверджуємо, що він діагностує, лікує чи запобігає будь-яким захворюванням.",
      },
      {
        q: "Скільки це коштує?",
        a: "Встановлення безкоштовне. 13 ігор безкоштовні й залишаться такими. Решта ігор входить у Premium — це підписка: на Android її можна оформити на місяць або на рік; ціни залежать від країни й указані в магазині застосунків (наприклад, у США — $5,99 на місяць або $21,99 на рік). Застосунок для iPhone поки безкоштовний.",
      },
      {
        q: "Чи потрібен акаунт?",
        a: "Ні. Реєстрації немає: відкрийте застосунок і грайте. Більшість ігор працює без інтернету; для Арени та ще деяких функцій потрібен інтернет.",
      },
      {
        q: "Чи синхронізується прогрес між iPhone і Android?",
        a: "Поки ні. У Brainura немає акаунтів, тому прогрес залишається на тому пристрої, де ви його заробили. Підписки купуються через Apple або Google, тож покупка на одній платформі не переноситься на іншу автоматично.",
      },
      {
        q: "Для кого цей застосунок?",
        a: "Для всіх, кому потрібна швидка щоденна зарядка для розуму. Складність — від легкої до дуже складної, тож і новачки, і любителі головоломок знайдуть свій рівень.",
      },
      {
        q: "Що таке розширення для Chrome?",
        a: "Безкоштовне розширення з 6 іграми — для короткої перерви для мозку під час роботи. Встановити його можна з Інтернет-магазину Chrome кнопкою вище.",
      },
    ],
  },
  cta: {
    title: "Почніть перше п’ятихвилинне заняття сьогодні",
    body: "Встановлення безкоштовне. 13 ігор безкоштовні й залишаться такими.",
    play: "Завантажити з Google Play",
    apple: "Завантажити з App Store",
    chrome: "Додати розширення для Chrome",
    help: "Потрібна допомога? {link}.",
    helpLink: "Написати в підтримку",
  },
  catalog: {
    title: "Тести, ігри та статті",
    lead: "Спробуйте тренування для мозку просто в браузері й дізнайтеся, як вони працюють.",
  },
};

// Deutsch (29.11.2026). Anrede „Sie“ wie in der App; Spielnamen aus exercise_names/de.dart.
// Screenshots vorerst englisch: das deutsche Store-Set ist veraltet („17 Übungen“) — neue Aufnahmen
// mit `capture_web.py --lang de` (STATUS_de.md).
const DE: Landing = {
  meta: {
    title: "Brainura – Gehirnjogging in 5 Minuten am Tag",
    description:
      "Trainieren Sie Ihr Gehirn in fünf Minuten am Tag: 28 kurze Spiele für Gedächtnis, Konzentration, Denktempo und Logik. 41 Sprachen, Tagesplan, Serien, ohne Werbung.",
  },
  badge: "28 Denkspiele · Ohne Werbung",
  h1: { before: "Trainieren Sie Ihr Gehirn ", nowrap: "5 Minuten", accent: " am Tag", after: "." },
  lead:
    "Brainura ist eine Sammlung kurzer Denkspiele für Gedächtnis, Konzentration, Tempo und Logik. Spielen Sie allein oder fordern Sie Freunde heraus, folgen Sie einem Tagesplan und sehen Sie zu, wie Ihre Serie wächst. Ohne Werbung.",
  stores: {
    playTop: "Jetzt bei",
    playName: "Google Play",
    appleTop: "Laden im",
    appleName: "App Store",
    chromeTop: "Zu Chrome hinzufügen",
    chromeName: "Chrome-Erweiterung",
    note: "Kostenlose Installation · 13 Spiele sind kostenlos und bleiben es",
  },
  areas: ["Gedächtnis", "Konzentration", "Denktempo", "Logik", "Emotionale Intelligenz"],
  screenshots: {
    title: "So sieht es aus",
    lead: "Ein Blick in die Android-App: Ihr tägliches Training, die Arena, der Spielekatalog und Ihre Belohnungen.",
    shots: [
      { src: "/screenshots/de/1_hero.jpg", caption: "Ihr tägliches 5-Minuten-Training" },
      { src: "/screenshots/de/2_catalog.jpg", caption: "28 Spiele – für jede Fähigkeit eines" },
      { src: "/screenshots/de/3_arena.jpg", caption: "Live-Duelle mit Freunden" },
      { src: "/screenshots/de/4_reward.jpg", caption: "XP sammeln, Erfolge freischalten" },
    ],
  },
  features: {
    title: "Was",
    accent: "drin ist",
    lead:
      "Kurze Spiele nach klassischen Aufgaben der kognitiven Psychologie, sortiert nach der Fähigkeit, die sie trainieren: Gedächtnis, Konzentration, Denktempo, Logik und emotionale Intelligenz.",
    items: [
      {
        icon: "brain",
        title: "28 Denkspiele",
        body:
          "Stroop-Test, Schulte-Tabellen, Gedächtnismatrix, Sudoku, Anagramme, Gesichter lesen und viele mehr. Jedes trainiert Gedächtnis, Konzentration, Tempo, Logik oder emotionale Intelligenz. 13 Spiele sind kostenlos und bleiben es, der Rest gehört zu Premium.",
      },
      {
        icon: "timer",
        title: "Ein Tagesplan für fünf Minuten",
        body: "Kurze Einheiten, ein Programm für jeden Tag und Erinnerungen, die Sie selbst steuern. Bauen Sie Ihre Serie auf, ohne den Abend zu opfern.",
      },
      {
        icon: "users",
        title: "Duelle mit Freunden",
        body:
          "Bei der täglichen Herausforderung der Arena lösen alle dieselbe Aufgabe, im Live-Duell treten Sie direkt gegen Freunde an. Auf Android verfügbar.",
      },
      {
        icon: "target",
        title: "Schwierigkeit, die sich anpasst",
        body:
          "Die meisten Spiele haben bis zu 80 Level. Läuft es gut, steigt das Level, läuft es schlecht, wird es leichter: fordernd genug gegen Langeweile, aber ohne Sackgassen.",
      },
      {
        icon: "trophy",
        title: "Serien, XP und Erfolge",
        body: "Über 100 Erfolge, tägliche Serien und Erfahrungspunkte machen Ihre Regelmäßigkeit sichtbar.",
      },
      {
        icon: "shield",
        title: "Ohne Werbung, 41 Sprachen",
        body:
          "Keine Werbung zwischen den Spielen. Die App gibt es in 41 Sprachen – von Englisch und Spanisch bis Finnisch, Hindi und Thai.",
      },
    ],
  },
  faq: {
    title: "Häufige Fragen",
    lead: "Kurze Antworten. Wenn noch etwas unklar ist, finden Sie mehr auf der {support}.",
    supportLink: "Hilfeseite",
    items: [
      {
        q: "Wie viel Zeit braucht das?",
        a: "Eine Einheit dauert etwa fünf Minuten: Wählen Sie ein beliebiges Spiel oder folgen Sie dem Tagesplan. Wenn Sie Lust haben, spielen Sie länger.",
      },
      {
        q: "Beruht das wirklich auf Wissenschaft?",
        a: "Die Spiele beruhen auf klassischen Aufgaben der kognitiven Psychologie: Stroop-Test, Schulte-Tabellen, Übungen zur Reaktionszeit und zum Arbeitsgedächtnis. Brainura ist eine App zum Trainieren und zur Unterhaltung, kein Medizinprodukt, und wir behaupten nicht, dass sie eine Krankheit erkennt, behandelt oder verhindert.",
      },
      {
        q: "Was kostet die App?",
        a: "Die Installation ist kostenlos. 13 Spiele sind kostenlos und bleiben es. Die übrigen Spiele gehören zu Premium – einem Abo, das Sie auf Android monatlich oder jährlich abschließen können. Die Preise hängen vom Land ab und stehen im App-Store (in den USA zum Beispiel 5,99 $ im Monat oder 21,99 $ im Jahr). Die iPhone-App ist derzeit kostenlos.",
      },
      {
        q: "Brauche ich ein Konto?",
        a: "Nein. Es gibt keine Registrierung: App öffnen und loslegen. Die meisten Spiele funktionieren offline; für die Arena und einige andere Funktionen brauchen Sie Internet.",
      },
      {
        q: "Wird der Fortschritt zwischen iPhone und Android synchronisiert?",
        a: "Noch nicht. Brainura hat keine Konten, daher bleibt Ihr Fortschritt auf dem Gerät, auf dem Sie ihn erspielt haben. Abos werden über Apple oder Google gekauft, ein Kauf auf einer Plattform wird also nicht automatisch auf die andere übertragen.",
      },
      {
        q: "Für wen ist die App gedacht?",
        a: "Für alle, die ein kurzes tägliches Training für den Kopf suchen. Die Schwierigkeit reicht von leicht bis sehr schwer – Einsteiger finden ihr Level ebenso wie Rätselfans.",
      },
      {
        q: "Was ist die Chrome-Erweiterung?",
        a: "Eine kostenlose Erweiterung mit 6 Spielen für eine kurze Denkpause bei der Arbeit. Sie installieren sie über die Schaltfläche oben aus dem Chrome Web Store.",
      },
    ],
  },
  cta: {
    title: "Starten Sie heute Ihre erste Fünf-Minuten-Einheit",
    body: "Die Installation ist kostenlos. 13 Spiele sind kostenlos und bleiben es.",
    play: "Jetzt bei Google Play",
    apple: "Laden im App Store",
    chrome: "Chrome-Erweiterung hinzufügen",
    help: "Brauchen Sie Hilfe? {link}.",
    helpLink: "Support kontaktieren",
  },
  catalog: {
    title: "Tests, Spiele und Artikel",
    lead: "Probieren Sie Gehirntraining direkt im Browser aus und erfahren Sie, wie es funktioniert.",
  },
};

// es: 30.11.2026 — presentación del producto (no página SEO): «tú», como en la app; nombres de juegos de exercise_names/es.dart.
const ES: Landing = {
  meta: {
    title: "Brainura: juegos mentales en 5 minutos al día",
    description:
      "Entrena tu cerebro cinco minutos al día: 28 juegos cortos para la memoria, la atención, la velocidad mental y la lógica. 41 idiomas, plan diario, rachas y sin anuncios.",
  },
  badge: "28 juegos mentales · Sin anuncios",
  h1: { before: "Entrena tu cerebro ", nowrap: "5 minutos", accent: " al día", after: "." },
  lead:
    "Brainura es una colección de juegos mentales cortos para la memoria, la atención, la velocidad y la lógica. Juega solo o reta a tus amigos, sigue un plan diario y mira cómo crece tu racha. Sin anuncios.",
  stores: {
    playTop: "Disponible en",
    playName: "Google Play",
    appleTop: "Descárgalo en el",
    appleName: "App Store",
    chromeTop: "Añadir a Chrome",
    chromeName: "Extensión de Chrome",
    note: "Instalación gratis · 13 juegos son gratis y lo seguirán siendo",
  },
  areas: ["Memoria", "Atención", "Velocidad mental", "Lógica", "Inteligencia emocional"],
  screenshots: {
    title: "Así se ve",
    lead: "Un vistazo a la app de Android: tu entrenamiento diario, la Arena, el catálogo de juegos y tus recompensas.",
    shots: [
      { src: "/screenshots/es/1_hero.jpg", caption: "Tu entrenamiento diario de 5 minutos" },
      { src: "/screenshots/es/2_catalog.jpg", caption: "28 juegos, uno para cada habilidad" },
      { src: "/screenshots/es/3_arena.jpg", caption: "Duelos en directo con amigos" },
      { src: "/screenshots/es/4_reward.jpg", caption: "Gana XP y desbloquea logros" },
    ],
  },
  features: {
    title: "Qué",
    accent: "incluye",
    lead:
      "Juegos cortos basados en tareas clásicas de la psicología cognitiva, ordenados por la habilidad que entrenan: memoria, atención, velocidad mental, lógica e inteligencia emocional.",
    items: [
      {
        icon: "brain",
        title: "28 juegos mentales",
        body:
          "Test de Stroop, Tablas de Schulte, Matriz Mental, sudoku, anagramas, Lee el rostro y muchos más. Cada uno entrena la memoria, la atención, la velocidad, la lógica o la inteligencia emocional. 13 juegos son gratis y lo seguirán siendo; el resto forma parte de Premium.",
      },
      {
        icon: "timer",
        title: "Un plan diario de cinco minutos",
        body: "Sesiones cortas, un programa para cada día y recordatorios que tú decides. Construye tu racha sin sacrificar la tarde.",
      },
      {
        icon: "users",
        title: "Duelos con amigos",
        body:
          "En el reto diario de la Arena todos resuelven la misma tarea; en el duelo en directo te mides con tus amigos. Disponible en Android.",
      },
      {
        icon: "target",
        title: "Dificultad que se adapta",
        body:
          "La mayoría de los juegos tiene hasta 80 niveles. Si te va bien, el nivel sube; si te cuesta, baja: lo bastante exigente para no aburrirte y sin callejones sin salida.",
      },
      {
        icon: "trophy",
        title: "Rachas, XP y logros",
        body: "Más de 100 logros, rachas diarias y puntos de experiencia hacen visible tu constancia.",
      },
      {
        icon: "shield",
        title: "Sin anuncios, 41 idiomas",
        body:
          "Ningún anuncio entre partida y partida. La app está en 41 idiomas, del inglés y el español al finés, el hindi y el tailandés.",
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    lead: "Respuestas breves. Si te queda alguna duda, encontrarás más en la {support}.",
    supportLink: "página de ayuda",
    items: [
      {
        q: "¿Cuánto tiempo hace falta?",
        a: "Una sesión dura unos cinco minutos: elige cualquier juego o sigue el plan del día. Si te apetece, juega más.",
      },
      {
        q: "¿De verdad se basa en la ciencia?",
        a: "Los juegos se basan en tareas clásicas de la psicología cognitiva: el test de Stroop, las tablas de Schulte y ejercicios de tiempo de reacción y de memoria de trabajo. Brainura es una app de entrenamiento y entretenimiento, no un producto sanitario, y no afirmamos que detecte, trate ni prevenga ninguna enfermedad.",
      },
      {
        q: "¿Cuánto cuesta la app?",
        a: "La instalación es gratis. 13 juegos son gratis y lo seguirán siendo. El resto forma parte de Premium, una suscripción mensual o anual en Android. Los precios dependen del país y aparecen en la tienda de apps (en Estados Unidos, por ejemplo, 5,99 $ al mes o 21,99 $ al año). La app de iPhone es gratis por ahora.",
      },
      {
        q: "¿Necesito una cuenta?",
        a: "No. No hay registro: abre la app y empieza. La mayoría de los juegos funciona sin conexión; para la Arena y algunas otras funciones necesitas internet.",
      },
      {
        q: "¿Se sincroniza el progreso entre iPhone y Android?",
        a: "Todavía no. Brainura no tiene cuentas, así que tu progreso se queda en el dispositivo donde lo conseguiste. Las suscripciones se compran a través de Apple o de Google, por lo que una compra en una plataforma no se traslada sola a la otra.",
      },
      {
        q: "¿Para quién es la app?",
        a: "Para cualquiera que busque un entrenamiento mental corto cada día. La dificultad va de fácil a muy difícil: quien empieza encuentra su nivel, igual que quien ya es fan de los acertijos.",
      },
      {
        q: "¿Qué es la extensión de Chrome?",
        a: "Una extensión gratuita con 6 juegos para hacer una pausa mental corta mientras trabajas. Se instala desde la Chrome Web Store con el botón de arriba.",
      },
    ],
  },
  cta: {
    title: "Empieza hoy tu primera sesión de cinco minutos",
    body: "La instalación es gratis. 13 juegos son gratis y lo seguirán siendo.",
    play: "Disponible en Google Play",
    apple: "Descárgalo en el App Store",
    chrome: "Añadir la extensión de Chrome",
    help: "¿Necesitas ayuda? {link}.",
    helpLink: "Contacta con soporte",
  },
  catalog: {
    title: "Tests, juegos y artículos",
    lead: "Prueba el entrenamiento mental directamente en el navegador y descubre cómo funciona.",
  },
};

// pt: 30.11.2026 — apresentação do produto (não é página SEO): «você», como no app (variante brasileira); nomes dos
// jogos de exercise_names/pt.dart.
const PT: Landing = {
  meta: {
    title: "Brainura: jogos para o cérebro em 5 minutos por dia",
    description:
      "Treine o cérebro cinco minutos por dia: 28 jogos curtos para memória, atenção, velocidade de raciocínio e lógica. 41 idiomas, plano diário, sequências e sem anúncios.",
  },
  badge: "28 jogos para o cérebro · Sem anúncios",
  h1: { before: "Treine o cérebro ", nowrap: "5 minutos", accent: " por dia", after: "." },
  lead:
    "O Brainura é uma coleção de jogos curtos para memória, atenção, velocidade e lógica. Jogue sozinho ou desafie os amigos, siga um plano diário e veja sua sequência crescer. Sem anúncios.",
  stores: {
    playTop: "Disponível no",
    playName: "Google Play",
    appleTop: "Baixar na",
    appleName: "App Store",
    chromeTop: "Usar no Chrome",
    chromeName: "Extensão do Chrome",
    note: "Instalação grátis · 13 jogos são grátis e vão continuar sendo",
  },
  areas: ["Memória", "Atenção", "Velocidade de raciocínio", "Lógica", "Inteligência emocional"],
  screenshots: {
    title: "Veja como é",
    lead: "Uma olhada no app para Android: seu treino diário, a Arena, o catálogo de jogos e suas recompensas.",
    shots: [
      { src: "/screenshots/pt/1_hero.jpg", caption: "Seu treino diário de 5 minutos" },
      { src: "/screenshots/pt/2_catalog.jpg", caption: "28 jogos, um para cada habilidade" },
      { src: "/screenshots/pt/3_arena.jpg", caption: "Duelos ao vivo com amigos" },
      { src: "/screenshots/pt/4_reward.jpg", caption: "Ganhe XP e desbloqueie conquistas" },
    ],
  },
  features: {
    title: "O que",
    accent: "tem no app",
    lead:
      "Jogos curtos baseados em tarefas clássicas da psicologia cognitiva, organizados pela habilidade que treinam: memória, atenção, velocidade de raciocínio, lógica e inteligência emocional.",
    items: [
      {
        icon: "brain",
        title: "28 jogos para o cérebro",
        body:
          "Teste de Stroop, Tabelas de Schulte, Matriz mental, sudoku, anagramas, Leia o rosto e muitos outros. Cada um treina memória, atenção, velocidade, lógica ou inteligência emocional. 13 jogos são grátis e vão continuar sendo; os demais fazem parte do Premium.",
      },
      {
        icon: "timer",
        title: "Um plano diário de cinco minutos",
        body: "Sessões curtas, um programa para cada dia e lembretes no horário que você escolher. Mantenha a sequência sem perder a noite.",
      },
      {
        icon: "users",
        title: "Duelos com amigos",
        body:
          "No desafio diário da Arena, todo mundo resolve a mesma tarefa; no duelo ao vivo, você se mede com os amigos. Disponível no Android.",
      },
      {
        icon: "target",
        title: "Dificuldade que se ajusta",
        body:
          "A maioria dos jogos tem até 80 níveis. Se você vai bem, o nível sobe; se fica difícil, desce: desafiador o bastante para não entediar e sem becos sem saída.",
      },
      {
        icon: "trophy",
        title: "Sequências, XP e conquistas",
        body: "Mais de 100 conquistas, sequências diárias e pontos de experiência deixam sua constância à vista.",
      },
      {
        icon: "shield",
        title: "Sem anúncios, 41 idiomas",
        body:
          "Nenhum anúncio entre uma partida e outra. O app está em 41 idiomas, do inglês e do português ao finlandês, ao hindi e ao tailandês.",
      },
    ],
  },
  faq: {
    title: "Perguntas frequentes",
    lead: "Respostas curtas. Se ainda ficar alguma dúvida, veja mais na {support}.",
    supportLink: "página de ajuda",
    items: [
      {
        q: "Quanto tempo leva?",
        a: "Uma sessão dura cerca de cinco minutos: escolha qualquer jogo ou siga o plano do dia. Se quiser, jogue mais.",
      },
      {
        q: "É mesmo baseado em ciência?",
        a: "Os jogos se baseiam em tarefas clássicas da psicologia cognitiva: o teste de Stroop, as tabelas de Schulte e exercícios de tempo de reação e de memória de trabalho. O Brainura é um app de treino e entretenimento, não um dispositivo médico, e não afirmamos que ele detecte, trate ou previna qualquer doença.",
      },
      {
        q: "Quanto custa o app?",
        a: "A instalação é grátis. 13 jogos são grátis e vão continuar sendo. O restante faz parte do Premium, uma assinatura mensal ou anual no Android. Os preços variam de país para país e aparecem na loja de apps (nos Estados Unidos, por exemplo, US$ 5,99 por mês ou US$ 21,99 por ano). O app para iPhone é grátis por enquanto.",
      },
      {
        q: "Preciso criar uma conta?",
        a: "Não. Não há cadastro: abra o app e comece. A maioria dos jogos funciona offline; a Arena e alguns outros recursos precisam de internet.",
      },
      {
        q: "O progresso sincroniza entre iPhone e Android?",
        a: "Ainda não. O Brainura não tem contas, então seu progresso fica no aparelho em que você o conquistou. As assinaturas são compradas pela Apple ou pelo Google, por isso uma compra numa plataforma não passa sozinha para a outra.",
      },
      {
        q: "Para quem é o app?",
        a: "Para quem quer um treino mental curto todos os dias. A dificuldade vai de fácil a muito difícil: quem está começando encontra seu nível, e quem já é fã de quebra-cabeças também.",
      },
      {
        q: "O que é a extensão do Chrome?",
        a: "Uma extensão gratuita com 6 jogos para uma pausa mental rápida durante o trabalho. Ela é instalada pela Chrome Web Store com o botão acima.",
      },
    ],
  },
  cta: {
    title: "Comece hoje sua primeira sessão de cinco minutos",
    body: "A instalação é grátis. 13 jogos são grátis e vão continuar sendo.",
    play: "Disponível no Google Play",
    apple: "Baixar na App Store",
    chrome: "Adicionar a extensão do Chrome",
    help: "Precisa de ajuda? {link}.",
    helpLink: "Fale com o suporte",
  },
  catalog: {
    title: "Testes, jogos e artigos",
    lead: "Experimente o treino mental direto no navegador e veja como funciona.",
  },
};

// Italiano (30.11.2026). Si dà del «tu», come nell'app; nomi dei giochi da exercise_names/it.dart.
// Screenshot per ora in inglese — scatti italiani con `capture_web.py --lang it` (STATUS_it.md).
const IT: Landing = {
  meta: {
    title: "Brainura – Allena la mente in 5 minuti al giorno",
    description:
      "Allena la mente in cinque minuti al giorno: 28 brevi giochi per memoria, concentrazione, velocità di pensiero e logica. 41 lingue, piano giornaliero, serie, senza pubblicità.",
  },
  badge: "28 giochi per la mente · Senza pubblicità",
  h1: { before: "Allena la mente ", nowrap: "5 minuti", accent: " al giorno", after: "." },
  lead:
    "Brainura è una raccolta di brevi giochi per la mente che allenano memoria, concentrazione, velocità e logica. Gioca per conto tuo o sfida gli amici, segui un piano giornaliero e guarda crescere la tua serie. Senza pubblicità.",
  stores: {
    playTop: "Disponibile su",
    playName: "Google Play",
    appleTop: "Scarica su",
    appleName: "App Store",
    chromeTop: "Aggiungi a Chrome",
    chromeName: "Estensione per Chrome",
    note: "Installazione gratuita · 13 giochi sono gratis e lo resteranno",
  },
  areas: ["Memoria", "Concentrazione", "Velocità di pensiero", "Logica", "Intelligenza emotiva"],
  screenshots: {
    title: "Ecco come appare",
    lead: "Uno sguardo all'app Android: il tuo allenamento quotidiano, l'Arena, il catalogo dei giochi e le tue ricompense.",
    shots: [
      { src: "/screenshots/it/1_hero.jpg", caption: "Il tuo allenamento quotidiano di 5 minuti" },
      { src: "/screenshots/it/2_catalog.jpg", caption: "28 giochi, uno per ogni abilità" },
      { src: "/screenshots/it/3_arena.jpg", caption: "Duelli dal vivo con gli amici" },
      { src: "/screenshots/it/4_reward.jpg", caption: "Guadagna XP, sblocca obiettivi" },
    ],
  },
  features: {
    title: "Cosa",
    accent: "c'è dentro",
    lead:
      "Brevi giochi basati su compiti classici della psicologia cognitiva, ordinati per l'abilità che allenano: memoria, concentrazione, velocità di pensiero, logica e intelligenza emotiva.",
    items: [
      {
        icon: "brain",
        title: "28 giochi per la mente",
        body:
          "Test di Stroop, tabelle di Schulte, Matrice mentale, sudoku, anagrammi, Leggi il volto e molti altri. Ognuno allena memoria, concentrazione, velocità, logica o intelligenza emotiva. 13 giochi sono gratis e lo resteranno, il resto fa parte di Premium.",
      },
      {
        icon: "timer",
        title: "Un piano giornaliero da cinque minuti",
        body: "Sessioni brevi, un programma per ogni giorno e promemoria che gestisci tu. Costruisci la tua serie senza sacrificare la serata.",
      },
      {
        icon: "users",
        title: "Duelli con gli amici",
        body:
          "Nella sfida quotidiana dell'Arena tutti risolvono lo stesso compito, nel duello dal vivo affronti direttamente gli amici. Disponibile su Android.",
      },
      {
        icon: "target",
        title: "Difficoltà che si adatta",
        body:
          "La maggior parte dei giochi ha fino a 80 livelli. Se va bene il livello sale, se va male scende: abbastanza impegnativo da non annoiare, ma senza vicoli ciechi.",
      },
      {
        icon: "trophy",
        title: "Serie, XP e obiettivi",
        body: "Oltre 100 obiettivi, serie quotidiane e punti esperienza rendono visibile la tua costanza.",
      },
      {
        icon: "shield",
        title: "Senza pubblicità, 41 lingue",
        body:
          "Nessuna pubblicità tra un gioco e l'altro. L'app è disponibile in 41 lingue, dall'inglese e lo spagnolo al finlandese, all'hindi e al thailandese.",
      },
    ],
  },
  faq: {
    title: "Domande frequenti",
    lead: "Risposte brevi. Se qualcosa non è chiaro, trovi di più nella {support}.",
    supportLink: "pagina di assistenza",
    items: [
      {
        q: "Quanto tempo richiede?",
        a: "Una sessione dura circa cinque minuti: scegli un gioco qualsiasi o segui il piano giornaliero. Se ne hai voglia, gioca più a lungo.",
      },
      {
        q: "Si basa davvero sulla scienza?",
        a: "I giochi si basano su compiti classici della psicologia cognitiva: test di Stroop, tabelle di Schulte, esercizi sul tempo di reazione e sulla memoria di lavoro. Brainura è un'app di allenamento e svago, non un dispositivo medico, e non diciamo che riconosca, curi o prevenga alcuna malattia.",
      },
      {
        q: "Quanto costa l'app?",
        a: "L'installazione è gratuita. 13 giochi sono gratis e lo resteranno. Gli altri fanno parte di Premium, un abbonamento che su Android puoi sottoscrivere mensile o annuale. I prezzi dipendono dal paese e li trovi nello store (negli Stati Uniti, per esempio, 5,99 $ al mese o 21,99 $ all'anno). L'app per iPhone al momento è gratuita.",
      },
      {
        q: "Serve un account?",
        a: "No. Non c'è registrazione: apri l'app e inizia. La maggior parte dei giochi funziona offline; per l'Arena e alcune altre funzioni serve internet.",
      },
      {
        q: "I progressi si sincronizzano tra iPhone e Android?",
        a: "Non ancora. Brainura non ha account, quindi i tuoi progressi restano sul dispositivo su cui li hai ottenuti. Gli abbonamenti si acquistano tramite Apple o Google, quindi un acquisto su una piattaforma non passa automaticamente all'altra.",
      },
      {
        q: "A chi è rivolta l'app?",
        a: "A chiunque cerchi un breve allenamento quotidiano per la mente. La difficoltà va da facile a molto difficile: trovano il loro livello sia i principianti sia gli appassionati di rompicapi.",
      },
      {
        q: "Cos'è l'estensione per Chrome?",
        a: "Un'estensione gratuita con 6 giochi per una breve pausa mentale durante il lavoro. La installi dal Chrome Web Store con il pulsante qui sopra.",
      },
    ],
  },
  cta: {
    title: "Inizia oggi la tua prima sessione di cinque minuti",
    body: "L'installazione è gratuita. 13 giochi sono gratis e lo resteranno.",
    play: "Disponibile su Google Play",
    apple: "Scarica su App Store",
    chrome: "Aggiungi l'estensione per Chrome",
    help: "Ti serve aiuto? {link}.",
    helpLink: "Contatta l'assistenza",
  },
  catalog: {
    title: "Test, giochi e articoli",
    lead: "Prova l'allenamento mentale direttamente nel browser e scopri come funziona.",
  },
};

// fr: 02.12.2026 — «vous», comme dans l'application; noms des jeux d'après exercise_names/fr.dart.
const FR: Landing = {
  meta: {
    title: "Brainura – Entraînez votre cerveau 5 minutes par jour",
    description:
      "Entraînez votre cerveau cinq minutes par jour : 28 courts jeux pour la mémoire, la concentration, la rapidité de pensée et la logique. 41 langues, programme quotidien, séries, sans publicité.",
  },
  badge: "28 jeux cérébraux · Sans publicité",
  h1: { before: "Entraînez votre cerveau ", nowrap: "5 minutes", accent: " par jour", after: "." },
  lead:
    "Brainura réunit de courts jeux cérébraux qui entraînent la mémoire, la concentration, la rapidité et la logique. Jouez en solo ou défiez vos amis, suivez un programme quotidien et regardez votre série grandir. Sans publicité.",
  stores: {
    playTop: "Disponible sur",
    playName: "Google Play",
    appleTop: "Télécharger dans",
    appleName: "l'App Store",
    chromeTop: "Ajouter à Chrome",
    chromeName: "Extension Chrome",
    note: "Installation gratuite · 13 jeux sont gratuits et le resteront",
  },
  areas: ["Mémoire", "Concentration", "Rapidité de pensée", "Logique", "Intelligence émotionnelle"],
  screenshots: {
    title: "À quoi ça ressemble",
    lead: "Un aperçu de l'application Android : votre entraînement du jour, l'Arène, le catalogue des jeux et vos récompenses.",
    shots: [
      { src: "/screenshots/fr/1_hero.jpg", caption: "Votre entraînement quotidien de 5 minutes" },
      { src: "/screenshots/fr/2_catalog.jpg", caption: "28 jeux, un pour chaque capacité" },
      { src: "/screenshots/fr/3_arena.jpg", caption: "Des duels en direct avec vos amis" },
      { src: "/screenshots/fr/4_reward.jpg", caption: "Gagnez de l'XP, débloquez des succès" },
    ],
  },
  features: {
    title: "Ce que",
    accent: "vous y trouverez",
    lead:
      "De courts jeux fondés sur des tâches classiques de la psychologie cognitive, classés selon la capacité qu'ils entraînent : mémoire, concentration, rapidité de pensée, logique et intelligence émotionnelle.",
    items: [
      {
        icon: "brain",
        title: "28 jeux cérébraux",
        body:
          "Test de Stroop, tables de Schulte, Matrice mentale, sudoku, anagrammes, Lire les visages et bien d'autres. Chacun entraîne la mémoire, la concentration, la rapidité, la logique ou l'intelligence émotionnelle. 13 jeux sont gratuits et le resteront, les autres font partie de Premium.",
      },
      {
        icon: "timer",
        title: "Un programme quotidien de cinq minutes",
        body: "Des séances courtes, un programme pour chaque jour et des rappels que vous réglez vous-même. Construisez votre série sans sacrifier votre soirée.",
      },
      {
        icon: "users",
        title: "Des duels avec vos amis",
        body:
          "Dans le défi du jour de l'Arène, tout le monde résout la même tâche ; en duel en direct, vous affrontez vos amis. Disponible sur Android.",
      },
      {
        icon: "target",
        title: "Une difficulté qui s'adapte",
        body:
          "La plupart des jeux comptent jusqu'à 80 niveaux. Quand ça va bien, le niveau monte ; quand ça coince, il redescend : assez exigeant pour ne pas ennuyer, sans jamais vous bloquer.",
      },
      {
        icon: "trophy",
        title: "Séries, XP et succès",
        body: "Plus de 100 succès, des séries quotidiennes et des points d'expérience rendent votre régularité visible.",
      },
      {
        icon: "shield",
        title: "Sans publicité, 41 langues",
        body:
          "Aucune publicité entre deux jeux. L'application existe en 41 langues, de l'anglais et l'espagnol au finnois, à l'hindi et au thaï.",
      },
    ],
  },
  faq: {
    title: "Questions fréquentes",
    lead: "Des réponses courtes. Si quelque chose n'est pas clair, vous en saurez plus sur la {support}.",
    supportLink: "page d'aide",
    items: [
      {
        q: "Combien de temps faut-il ?",
        a: "Une séance dure environ cinq minutes : choisissez n'importe quel jeu ou suivez le programme du jour. Si l'envie vous prend, jouez plus longtemps.",
      },
      {
        q: "Est-ce vraiment fondé sur la science ?",
        a: "Les jeux reposent sur des tâches classiques de la psychologie cognitive : test de Stroop, tables de Schulte, exercices de temps de réaction et de mémoire de travail. Brainura est une application d'entraînement et de loisir, pas un dispositif médical, et nous ne prétendons pas qu'elle détecte, soigne ou prévient une quelconque maladie.",
      },
      {
        q: "Combien coûte l'application ?",
        a: "L'installation est gratuite. 13 jeux sont gratuits et le resteront. Les autres font partie de Premium, un abonnement que vous pouvez prendre au mois ou à l'année sur Android. Les prix dépendent du pays et sont affichés dans le store (aux États-Unis, par exemple, 5,99 $ par mois ou 21,99 $ par an). L'application iPhone est pour l'instant gratuite.",
      },
      {
        q: "Faut-il créer un compte ?",
        a: "Non. Il n'y a pas d'inscription : ouvrez l'application et commencez. La plupart des jeux fonctionnent hors ligne ; l'Arène et quelques autres fonctions demandent une connexion internet.",
      },
      {
        q: "La progression se synchronise-t-elle entre iPhone et Android ?",
        a: "Pas encore. Brainura n'a pas de comptes, donc votre progression reste sur l'appareil où vous l'avez obtenue. Les abonnements s'achètent via Apple ou Google : un achat sur une plateforme ne passe donc pas automatiquement sur l'autre.",
      },
      {
        q: "À qui s'adresse l'application ?",
        a: "À toute personne qui cherche un court entraînement cérébral quotidien. La difficulté va de facile à très difficile : les débutants comme les amateurs de casse-tête trouvent leur niveau.",
      },
      {
        q: "Qu'est-ce que l'extension Chrome ?",
        a: "Une extension gratuite avec 6 jeux pour une courte pause cérébrale pendant le travail. Installez-la depuis le Chrome Web Store avec le bouton ci-dessus.",
      },
    ],
  },
  cta: {
    title: "Commencez aujourd'hui votre première séance de cinq minutes",
    body: "L'installation est gratuite. 13 jeux sont gratuits et le resteront.",
    play: "Disponible sur Google Play",
    apple: "Télécharger dans l'App Store",
    chrome: "Ajouter l'extension Chrome",
    help: "Besoin d'aide ? {link}.",
    helpLink: "Contactez l'assistance",
  },
  catalog: {
    title: "Tests, jeux et articles",
    lead: "Essayez l'entraînement cérébral directement dans votre navigateur et découvrez comment il fonctionne.",
  },
};

// pl: 02.12.2026 — «ty», jak w aplikacji; nazwy gier według exercise_names/pl.dart.
const PL: Landing = {
  meta: {
    title: "Brainura – Trenuj umysł 5 minut dziennie",
    description:
      "Trenuj umysł pięć minut dziennie: 28 krótkich gier na pamięć, koncentrację, szybkość myślenia i logikę. 41 języków, codzienny plan, serie, bez reklam.",
  },
  badge: "28 gier logicznych · Bez reklam",
  h1: { before: "Trenuj umysł ", nowrap: "5 minut", accent: " dziennie", after: "." },
  lead:
    "Brainura to zbiór krótkich gier logicznych, które ćwiczą pamięć, koncentrację, szybkość i logikę. Graj w pojedynkę albo rzuć wyzwanie znajomym, trzymaj się codziennego planu i patrz, jak rośnie twoja seria. Bez reklam.",
  stores: {
    playTop: "Pobierz z",
    playName: "Google Play",
    appleTop: "Pobierz z",
    appleName: "App Store",
    chromeTop: "Dodaj do Chrome",
    chromeName: "Rozszerzenie Chrome",
    note: "Instalacja za darmo · 13 gier jest darmowych i takie zostanie",
  },
  areas: ["Pamięć", "Koncentracja", "Szybkość myślenia", "Logika", "Inteligencja emocjonalna"],
  screenshots: {
    title: "Tak to wygląda",
    lead: "Rzut oka na aplikację na Androida: twój codzienny trening, Arena, katalog gier i nagrody.",
    shots: [
      { src: "/screenshots/pl/1_hero.jpg", caption: "Twój codzienny trening na 5 minut" },
      { src: "/screenshots/pl/2_catalog.jpg", caption: "28 gier, każda na inną umiejętność" },
      { src: "/screenshots/pl/3_arena.jpg", caption: "Pojedynki na żywo ze znajomymi" },
      { src: "/screenshots/pl/4_reward.jpg", caption: "Zbieraj XP, odblokowuj osiągnięcia" },
    ],
  },
  features: {
    title: "Co",
    accent: "znajdziesz w środku",
    lead:
      "Krótkie gry oparte na klasycznych zadaniach psychologii poznawczej, uporządkowane według umiejętności, którą ćwiczą: pamięci, koncentracji, szybkości myślenia, logiki i inteligencji emocjonalnej.",
    items: [
      {
        icon: "brain",
        title: "28 gier logicznych",
        body:
          "Test Stroopa, tablice Schultego, Matryca pamięci, sudoku, anagramy, Empata i wiele innych. Każda gra ćwiczy pamięć, koncentrację, szybkość, logikę albo inteligencję emocjonalną. 13 gier jest darmowych i takie zostanie, reszta należy do Premium.",
      },
      {
        icon: "timer",
        title: "Codzienny plan na pięć minut",
        body: "Krótkie sesje, plan na każdy dzień i przypomnienia ustawione po twojemu. Buduj serię bez poświęcania wieczoru.",
      },
      {
        icon: "users",
        title: "Pojedynki ze znajomymi",
        body:
          "W codziennym wyzwaniu Areny wszyscy rozwiązują to samo zadanie, a w pojedynku na żywo grasz bezpośrednio ze znajomymi. Dostępne na Androidzie.",
      },
      {
        icon: "target",
        title: "Trudność, która się dopasowuje",
        body:
          "Większość gier ma do 80 poziomów. Kiedy idzie dobrze, poziom rośnie; kiedy gorzej — spada: na tyle wymagająco, żeby się nie nudzić, i bez ślepych zaułków.",
      },
      {
        icon: "trophy",
        title: "Serie, XP i osiągnięcia",
        body: "Ponad 100 osiągnięć, codzienne serie i punkty doświadczenia sprawiają, że twoja regularność jest widoczna.",
      },
      {
        icon: "shield",
        title: "Bez reklam, 41 języków",
        body:
          "Żadnych reklam między grami. Aplikacja jest dostępna w 41 językach — od angielskiego i hiszpańskiego po fiński, hindi i tajski.",
      },
    ],
  },
  faq: {
    title: "Najczęstsze pytania",
    lead: "Krótkie odpowiedzi. Jeśli coś jest niejasne, więcej znajdziesz na {support}.",
    supportLink: "stronie pomocy",
    items: [
      {
        q: "Ile czasu to zajmuje?",
        a: "Jedna sesja trwa około pięciu minut: wybierz dowolną grę albo idź za codziennym planem. Jeśli masz ochotę, graj dłużej.",
      },
      {
        q: "Czy to naprawdę ma podstawy naukowe?",
        a: "Gry opierają się na klasycznych zadaniach psychologii poznawczej: teście Stroopa, tablicach Schultego, ćwiczeniach czasu reakcji i pamięci roboczej. Brainura to aplikacja treningowa i rozrywkowa, a nie wyrób medyczny — nie twierdzimy, że rozpoznaje, leczy albo zapobiega jakiejkolwiek chorobie.",
      },
      {
        q: "Ile kosztuje aplikacja?",
        a: "Instalacja jest darmowa. 13 gier jest darmowych i takie zostanie. Pozostałe należą do Premium — subskrypcji, którą na Androidzie możesz wykupić na miesiąc albo na rok. Ceny zależą od kraju i są widoczne w sklepie (w USA na przykład 5,99 $ miesięcznie albo 21,99 $ rocznie). Aplikacja na iPhone'a jest na razie darmowa.",
      },
      {
        q: "Czy potrzebne jest konto?",
        a: "Nie. Nie ma rejestracji: otwierasz aplikację i zaczynasz. Większość gier działa offline; Arena i kilka innych funkcji wymagają internetu.",
      },
      {
        q: "Czy postępy synchronizują się między iPhone'em a Androidem?",
        a: "Jeszcze nie. Brainura nie ma kont, więc twoje postępy zostają na urządzeniu, na którym powstały. Subskrypcje kupuje się przez Apple albo Google, więc zakup na jednej platformie nie przechodzi automatycznie na drugą.",
      },
      {
        q: "Dla kogo jest ta aplikacja?",
        a: "Dla każdego, kto szuka krótkiego codziennego treningu umysłu. Trudność idzie od łatwej do bardzo trudnej: swój poziom znajdą i początkujący, i miłośnicy łamigłówek.",
      },
      {
        q: "Co to jest rozszerzenie Chrome?",
        a: "Darmowe rozszerzenie z 6 grami na krótką przerwę dla głowy w pracy. Zainstalujesz je z Chrome Web Store przyciskiem powyżej.",
      },
    ],
  },
  cta: {
    title: "Zacznij dziś swoją pierwszą pięciominutową sesję",
    body: "Instalacja jest darmowa. 13 gier jest darmowych i takie zostanie.",
    play: "Pobierz z Google Play",
    apple: "Pobierz z App Store",
    chrome: "Dodaj rozszerzenie do Chrome",
    help: "Potrzebujesz pomocy? {link}.",
    helpLink: "Napisz do nas",
  },
  catalog: {
    title: "Testy, gry i artykuły",
    lead: "Wypróbuj trening umysłu prosto w przeglądarce i zobacz, jak działa.",
  },
};

// nl: 02.12.2026 — «je», zoals in de app; spelnamen volgens exercise_names/nl.dart.
const NL: Landing = {
  meta: {
    title: "Brainura – Train je brein 5 minuten per dag",
    description:
      "Train je brein vijf minuten per dag: 28 korte spelletjes voor geheugen, concentratie, denksnelheid en logica. 41 talen, dagplan, reeksen, zonder advertenties.",
  },
  badge: "28 denkspelletjes · Zonder advertenties",
  h1: { before: "Train je brein ", nowrap: "5 minuten", accent: " per dag", after: "." },
  lead:
    "Brainura is een verzameling korte denkspelletjes die je geheugen, concentratie, snelheid en logica trainen. Speel alleen of daag vrienden uit, volg een dagplan en zie je reeks groeien. Zonder advertenties.",
  stores: {
    playTop: "Ontdek het op",
    playName: "Google Play",
    appleTop: "Download in de",
    appleName: "App Store",
    chromeTop: "Toevoegen aan Chrome",
    chromeName: "Chrome-extensie",
    note: "Gratis te installeren · 13 spellen zijn gratis en blijven dat",
  },
  areas: ["Geheugen", "Concentratie", "Denksnelheid", "Logica", "Emotionele intelligentie"],
  screenshots: {
    title: "Zo ziet het eruit",
    lead: "Een kijkje in de Android-app: je dagelijkse training, de Arena, de spelcatalogus en je beloningen.",
    shots: [
      { src: "/screenshots/nl/1_hero.jpg", caption: "Je dagelijkse training van 5 minuten" },
      { src: "/screenshots/nl/2_catalog.jpg", caption: "28 spellen, één voor elke vaardigheid" },
      { src: "/screenshots/nl/3_arena.jpg", caption: "Live duels met vrienden" },
      { src: "/screenshots/nl/4_reward.jpg", caption: "Verdien XP, ontgrendel prestaties" },
    ],
  },
  features: {
    title: "Wat je",
    accent: "erin vindt",
    lead:
      "Korte spelletjes op basis van klassieke taken uit de cognitieve psychologie, ingedeeld naar de vaardigheid die ze trainen: geheugen, concentratie, denksnelheid, logica en emotionele intelligentie.",
    items: [
      {
        icon: "brain",
        title: "28 denkspelletjes",
        body:
          "Stroop-test, Schulte-tabellen, Geheugenmatrix, sudoku, anagrammen, Gezichten lezen en nog veel meer. Elk spel traint geheugen, concentratie, snelheid, logica of emotionele intelligentie. 13 spellen zijn gratis en blijven dat; de rest hoort bij Premium.",
      },
      {
        icon: "timer",
        title: "Een dagplan van vijf minuten",
        body: "Korte sessies, een plan voor elke dag en herinneringen die je zelf instelt. Bouw je reeks op zonder je avond op te offeren.",
      },
      {
        icon: "users",
        title: "Duels met vrienden",
        body:
          "In de dagelijkse uitdaging van de Arena lost iedereen dezelfde taak op; in een live duel speel je direct tegen vrienden. Beschikbaar op Android.",
      },
      {
        icon: "target",
        title: "Moeilijkheid die meebeweegt",
        body:
          "De meeste spellen hebben tot 80 levels. Gaat het goed, dan stijgt het level; gaat het minder, dan zakt het: uitdagend genoeg om je niet te vervelen, zonder doodlopende wegen.",
      },
      {
        icon: "trophy",
        title: "Reeksen, XP en prestaties",
        body: "Meer dan 100 prestaties, dagelijkse reeksen en ervaringspunten maken je regelmaat zichtbaar.",
      },
      {
        icon: "shield",
        title: "Zonder advertenties, 41 talen",
        body:
          "Geen advertenties tussen de spellen door. De app is beschikbaar in 41 talen, van Engels en Spaans tot Fins, Hindi en Thai.",
      },
    ],
  },
  faq: {
    title: "Veelgestelde vragen",
    lead: "Korte antwoorden. Is iets niet duidelijk, kijk dan op de {support}.",
    supportLink: "hulppagina",
    items: [
      {
        q: "Hoeveel tijd kost het?",
        a: "Een sessie duurt ongeveer vijf minuten: kies een willekeurig spel of volg het dagplan. Heb je zin in meer, speel dan langer.",
      },
      {
        q: "Is het echt wetenschappelijk onderbouwd?",
        a: "De spellen zijn gebaseerd op klassieke taken uit de cognitieve psychologie: de Stroop-test, Schulte-tabellen, oefeningen voor reactietijd en werkgeheugen. Brainura is een app voor training en ontspanning, geen medisch hulpmiddel, en we beweren niet dat de app een ziekte opspoort, behandelt of voorkomt.",
      },
      {
        q: "Wat kost de app?",
        a: "Installeren is gratis. 13 spellen zijn gratis en blijven dat. De rest hoort bij Premium, een abonnement dat je op Android per maand of per jaar kunt afsluiten. De prijzen verschillen per land en staan in de store (in de VS bijvoorbeeld $ 5,99 per maand of $ 21,99 per jaar). De iPhone-app is op dit moment gratis.",
      },
      {
        q: "Heb ik een account nodig?",
        a: "Nee. Er is geen registratie: open de app en begin. De meeste spellen werken offline; voor de Arena en een paar andere functies heb je internet nodig.",
      },
      {
        q: "Wordt de voortgang gesynchroniseerd tussen iPhone en Android?",
        a: "Nog niet. Brainura heeft geen accounts, dus je voortgang blijft op het apparaat waarop je hem hebt opgebouwd. Abonnementen koop je via Apple of Google, dus een aankoop op het ene platform gaat niet automatisch mee naar het andere.",
      },
      {
        q: "Voor wie is de app?",
        a: "Voor iedereen die een korte dagelijkse breintraining zoekt. De moeilijkheid loopt van makkelijk tot heel moeilijk: zowel beginners als puzzelliefhebbers vinden hun niveau.",
      },
      {
        q: "Wat is de Chrome-extensie?",
        a: "Een gratis extensie met 6 spelletjes voor een korte denkpauze tijdens het werk. Je installeert hem via de Chrome Web Store met de knop hierboven.",
      },
    ],
  },
  cta: {
    title: "Begin vandaag je eerste sessie van vijf minuten",
    body: "Installeren is gratis. 13 spellen zijn gratis en blijven dat.",
    play: "Ontdek het op Google Play",
    apple: "Download in de App Store",
    chrome: "Chrome-extensie toevoegen",
    help: "Hulp nodig? {link}.",
    helpLink: "Neem contact op",
  },
  catalog: {
    title: "Tests, spellen en artikelen",
    lead: "Probeer breintraining direct in je browser en ontdek hoe het werkt.",
  },
};

const JA: Landing = {
  meta: {
    title: "Brainura – 1日5分の脳トレアプリ",
    description:
      "1日5分の脳トレ。記憶力・集中力・思考のスピード・論理を鍛える25種類の短いゲーム。41言語対応、毎日のプラン、連続記録、広告なし。",
  },
  badge: "脳トレゲーム25種類・広告なし",
  h1: { before: "1日", nowrap: "5分", accent: "の脳トレ", after: "" },
  lead:
    "Brainura は、記憶力・集中力・スピード・論理を鍛える短い脳トレゲームを集めたアプリです。ひとりで遊ぶことも、友だちに挑戦することもできます。毎日のプランに沿って続ければ、連続記録が伸びていきます。広告はありません。",
  stores: {
    playTop: "手に入れよう",
    playName: "Google Play",
    appleTop: "ダウンロード",
    appleName: "App Store",
    chromeTop: "Chrome に追加",
    chromeName: "Chrome 拡張機能",
    note: "インストール無料・12種類のゲームはずっと無料",
  },
  areas: ["記憶力", "集中力", "思考のスピード", "論理", "感情の知性"],
  screenshots: {
    title: "アプリの画面",
    lead: "Android 版の画面です。毎日のトレーニング、アリーナ、ゲーム一覧、ごほうび。",
    shots: [
      { src: "/screenshots/ja/1_hero.jpg", caption: "毎日5分のトレーニング" },
      { src: "/screenshots/ja/2_catalog.jpg", caption: "25種類のゲームで、それぞれの力を" },
      { src: "/screenshots/ja/3_arena.jpg", caption: "友だちとリアルタイムで対戦" },
      { src: "/screenshots/ja/4_reward.jpg", caption: "XP を集めて実績を解除" },
    ],
  },
  features: {
    title: "アプリで",
    accent: "できること",
    lead:
      "認知心理学の古典的な課題をもとにした短いゲームを、鍛える力ごとに分けています。記憶力、集中力、思考のスピード、論理、そして感情の知性です。",
    items: [
      {
        icon: "brain",
        title: "脳トレゲーム25種類",
        body:
          "ストループテスト、シュルテ表、マインドマトリックス、数独、感情当てなど。どのゲームも記憶力・集中力・スピード・論理・感情の知性のどれかを鍛えます。12種類はずっと無料で、残りはプレミアムです。",
      },
      {
        icon: "timer",
        title: "1日5分のプラン",
        body: "短いセッション、毎日のプラン、自分で時間を決められるリマインダー。夜の時間を削らずに連続記録を伸ばせます。",
      },
      {
        icon: "users",
        title: "友だちと対戦",
        body:
          "アリーナの「今日のチャレンジ」では全員が同じ課題に挑み、リアルタイム対戦では友だちと直接勝負します。Android 版で利用できます。",
      },
      {
        icon: "target",
        title: "腕前に合わせて変わる難易度",
        body:
          "ほとんどのゲームには最大80のレベルがあります。うまくいけばレベルが上がり、苦戦すれば下がります。退屈せず、行き詰まりもしない難しさです。",
      },
      {
        icon: "trophy",
        title: "連続記録・XP・実績",
        body: "100以上の実績、毎日の連続記録、経験値で、続けてきたことが目に見えます。",
      },
      {
        icon: "shield",
        title: "広告なし、41言語",
        body:
          "ゲームの合間に広告は出ません。アプリは英語やスペイン語からフィンランド語、ヒンディー語、タイ語まで41言語に対応しています。",
      },
    ],
  },
  faq: {
    title: "よくある質問",
    lead: "短くお答えします。わからないことがあれば{support}をご覧ください。",
    supportLink: "サポートページ",
    items: [
      {
        q: "1回にどれくらい時間がかかりますか？",
        a: "1回のセッションは5分ほどです。好きなゲームを選ぶか、毎日のプランに沿って進めます。もっと遊びたい日は、続けて遊べます。",
      },
      {
        q: "本当に科学にもとづいていますか？",
        a: "ゲームは認知心理学の古典的な課題をもとにしています。ストループテスト、シュルテ表、反応時間やワーキングメモリの課題などです。Brainura はトレーニングと気分転換のためのアプリで、医療機器ではありません。病気を見つけたり、治したり、防いだりできるとはうたっていません。",
      },
      {
        q: "料金はかかりますか？",
        a: "インストールは無料です。12種類のゲームはずっと無料です。残りは Android で月額または年額のプレミアムに含まれます。料金は国によって異なり、ストアに表示されます（たとえばアメリカでは月額5.99ドル、年額21.99ドル）。iPhone 版は現在無料です。",
      },
      {
        q: "アカウント登録は必要ですか？",
        a: "いいえ。登録はなく、アプリを開けばすぐに始められます。ほとんどのゲームはオフラインで遊べます。アリーナなど一部の機能にはインターネット接続が必要です。",
      },
      {
        q: "iPhone と Android で進捗は同期されますか？",
        a: "まだ同期されません。Brainura にはアカウントがないため、進捗は記録した端末に残ります。サブスクリプションは Apple または Google を通じて購入するので、一方で購入しても、もう一方には自動では引き継がれません。",
      },
      {
        q: "どんな人に向いていますか？",
        a: "毎日短く脳トレをしたいすべての人に。難易度はやさしいものからとても難しいものまであり、初めての人もパズル好きも自分に合ったレベルが見つかります。",
      },
      {
        q: "Chrome 拡張機能とは何ですか？",
        a: "仕事の合間にひと息つける、6種類のゲームが入った無料の拡張機能です。上のボタンから Chrome ウェブストアでインストールできます。",
      },
    ],
  },
  cta: {
    title: "今日から5分のセッションを始めましょう",
    body: "インストールは無料。12種類のゲームはずっと無料です。",
    play: "Google Play で手に入れよう",
    apple: "App Store からダウンロード",
    chrome: "Chrome 拡張機能を追加",
    help: "お困りですか？{link}。",
    helpLink: "お問い合わせ",
  },
  catalog: {
    title: "テスト・ゲーム・記事",
    lead: "ブラウザですぐに脳トレを試して、どんなものかを確かめてください。",
  },
};

const TR: Landing = {
  meta: {
    title: "Brainura – Günde 5 dakikada beynini çalıştır",
    description:
      "Günde beş dakika beyin egzersizi: hafıza, dikkat, düşünme hızı ve mantık için 28 kısa zeka oyunu. 41 dil, günlük plan, seriler, reklam yok.",
  },
  badge: "28 zeka oyunu · Reklamsız",
  h1: { before: "Beynini ", nowrap: "günde 5 dakika", accent: " çalıştır", after: "." },
  lead:
    "Brainura; hafızanı, dikkatini, hızını ve mantığını çalıştıran kısa zeka oyunlarından oluşan bir koleksiyon. Tek başına oyna ya da arkadaşlarına meydan oku, günlük plana uy ve serinin büyüdüğünü gör. Reklam yok.",
  stores: {
    playTop: "Hemen edinin",
    playName: "Google Play",
    appleTop: "İndirin",
    appleName: "App Store",
    chromeTop: "Chrome'a ekle",
    chromeName: "Chrome uzantısı",
    note: "Kurulum ücretsiz · 13 oyun ücretsiz ve öyle kalacak",
  },
  areas: ["Hafıza", "Dikkat", "Düşünme hızı", "Mantık", "Duygusal zeka"],
  screenshots: {
    title: "Uygulamaya göz at",
    lead: "Android uygulamasından görüntüler: günlük antrenman, Arena, oyun kataloğu ve ödüller.",
    shots: [
      { src: "/screenshots/tr/1_hero.jpg", caption: "Günlük 5 dakikalık antrenmanın" },
      { src: "/screenshots/tr/2_catalog.jpg", caption: "Her beceri için bir oyun, toplam 28" },
      { src: "/screenshots/tr/3_arena.jpg", caption: "Arkadaşlarınla canlı düellolar" },
      { src: "/screenshots/tr/4_reward.jpg", caption: "XP kazan, başarımların kilidini aç" },
    ],
  },
  features: {
    title: "İçinde",
    accent: "neler var",
    lead:
      "Bilişsel psikolojinin klasik görevlerine dayanan kısa oyunlar, çalıştırdıkları beceriye göre gruplanmış: hafıza, dikkat, düşünme hızı, mantık ve duygusal zeka.",
    items: [
      {
        icon: "brain",
        title: "28 zeka oyunu",
        body:
          "Stroop Testi, Schulte Tabloları, Zihin Matrisi, sudoku, anagramlar, Duyguyu Bil ve daha fazlası. Her oyun hafızayı, dikkati, hızı, mantığı ya da duygusal zekayı çalıştırır. 13 oyun ücretsiz ve öyle kalacak; diğerleri Premium'a dahil.",
      },
      {
        icon: "timer",
        title: "Beş dakikalık günlük plan",
        body: "Kısa seanslar, her gün için bir plan ve saatini kendin seçtiğin hatırlatıcılar. Akşamını feda etmeden serini büyüt.",
      },
      {
        icon: "users",
        title: "Arkadaşlarınla düello",
        body:
          "Arena'nın günlük meydan okumasında herkes aynı görevi çözer; canlı düelloda doğrudan arkadaşlarına karşı oynarsın. Android'de kullanılabilir.",
      },
      {
        icon: "target",
        title: "Sana uyan zorluk",
        body:
          "Çoğu oyunda 80'e kadar seviye var. İyi gidersen seviye yükselir, zorlanırsan düşer: sıkılmayacağın kadar zor, çıkmaza girmeyeceğin kadar kolay.",
      },
      {
        icon: "trophy",
        title: "Seriler, XP ve başarımlar",
        body: "100'den fazla başarım, günlük seriler ve deneyim puanları düzenini görünür kılar.",
      },
      {
        icon: "shield",
        title: "Reklamsız, 41 dil",
        body:
          "Oyunların arasında reklam yok. Uygulama İngilizce ve İspanyolcadan Fince, Hintçe ve Taycaya kadar 41 dilde kullanılabilir.",
      },
    ],
  },
  faq: {
    title: "Sık sorulan sorular",
    lead: "Kısa cevaplar. Yanıtını bulamazsan {support} göz at.",
    supportLink: "destek sayfasına",
    items: [
      {
        q: "Ne kadar zaman alıyor?",
        a: "Bir seans yaklaşık beş dakika sürer: istediğin bir oyunu seç ya da günlük plana uy. Canın isterse daha uzun oyna.",
      },
      {
        q: "Gerçekten bilime mi dayanıyor?",
        a: "Oyunlar bilişsel psikolojinin klasik görevlerine dayanır: Stroop testi, Schulte tabloları, tepki süresi ve çalışma belleği alıştırmaları. Brainura bir antrenman ve eğlence uygulamasıdır, tıbbi cihaz değildir; herhangi bir hastalığı tespit ettiğini, tedavi ettiğini ya da önlediğini iddia etmiyoruz.",
      },
      {
        q: "Uygulama ne kadar?",
        a: "Kurulum ücretsiz. 13 oyun ücretsiz ve öyle kalacak. Diğerleri, Android'de aylık ya da yıllık olarak alınabilen Premium aboneliğe dahil. Fiyatlar ülkeye göre değişir ve mağazada gösterilir (örneğin ABD'de ayda 5,99 dolar ya da yılda 21,99 dolar). iPhone uygulaması şimdilik ücretsiz.",
      },
      {
        q: "Hesap açmam gerekiyor mu?",
        a: "Hayır. Kayıt yok: uygulamayı aç ve başla. Çoğu oyun çevrimdışı çalışır; Arena ve birkaç başka özellik için internet gerekir.",
      },
      {
        q: "İlerleme iPhone ile Android arasında senkronize oluyor mu?",
        a: "Henüz değil. Brainura'da hesap olmadığı için ilerlemen, kazandığın cihazda kalır. Abonelikler Apple ya da Google üzerinden satın alındığından, bir platformdaki satın alma diğerine otomatik olarak geçmez.",
      },
      {
        q: "Kimler için?",
        a: "Günlük kısa bir beyin egzersizi arayan herkes için. Zorluk kolaydan çok zora kadar uzanır: yeni başlayanlar da bulmaca meraklıları da kendi seviyesini bulur.",
      },
      {
        q: "Chrome uzantısı nedir?",
        a: "İş arasında kısa bir zihin molası için 6 oyun içeren ücretsiz bir uzantı. Yukarıdaki düğmeyle Chrome Web Mağazası'ndan yükleyebilirsin.",
      },
    ],
  },
  cta: {
    title: "İlk beş dakikalık seansına bugün başla",
    body: "Kurulum ücretsiz. 13 oyun ücretsiz ve öyle kalacak.",
    play: "Google Play'den edinin",
    apple: "App Store'dan indirin",
    chrome: "Chrome uzantısını ekle",
    help: "Yardım mı lazım? {link}.",
    helpLink: "Bize yaz",
  },
  catalog: {
    title: "Testler, oyunlar ve makaleler",
    lead: "Beyin egzersizini doğrudan tarayıcında dene ve nasıl çalıştığını gör.",
  },
};

const CS: Landing = {
  meta: {
    title: "Brainura – Trénujte mozek 5 minut denně",
    description:
      "Trénujte mozek pět minut denně: 28 krátkých logických her na paměť, pozornost, rychlost myšlení a logiku. 41 jazyků, denní plán, série, bez reklam.",
  },
  badge: "28 logických her · Bez reklam",
  h1: { before: "Trénujte mozek ", nowrap: "5 minut", accent: " denně", after: "." },
  lead:
    "Brainura je sbírka krátkých logických her, které trénují paměť, pozornost, rychlost a logiku. Hrajte sami nebo vyzvěte přátele, držte se denního plánu a sledujte, jak roste vaše série. Bez reklam.",
  stores: {
    playTop: "Nyní na",
    playName: "Google Play",
    appleTop: "Stáhnout v",
    appleName: "App Storu",
    chromeTop: "Přidat do Chromu",
    chromeName: "Rozšíření pro Chrome",
    note: "Instalace zdarma · 13 her je zdarma a zdarma zůstane",
  },
  areas: ["Paměť", "Pozornost", "Rychlost myšlení", "Logika", "Emoční inteligence"],
  screenshots: {
    title: "Jak to vypadá",
    lead: "Pohled do aplikace pro Android: denní trénink, Aréna, katalog her a odměny.",
    shots: [
      { src: "/screenshots/cs/1_hero.jpg", caption: "Váš denní pětiminutový trénink" },
      { src: "/screenshots/cs/2_catalog.jpg", caption: "28 her, na každou dovednost jedna" },
      { src: "/screenshots/cs/3_arena.jpg", caption: "Živé souboje s přáteli" },
      { src: "/screenshots/cs/4_reward.jpg", caption: "Získávejte XP a odemykejte úspěchy" },
    ],
  },
  features: {
    title: "Co v aplikaci",
    accent: "najdete",
    lead:
      "Krátké hry založené na klasických úlohách kognitivní psychologie, seřazené podle dovednosti, kterou trénují: paměť, pozornost, rychlost myšlení, logika a emoční inteligence.",
    items: [
      {
        icon: "brain",
        title: "28 logických her",
        body:
          "Stroopův test, Schulteho tabulky, Paměťová matice, sudoku, přesmyčky, Uhodni emoci a mnoho dalších. Každá hra trénuje paměť, pozornost, rychlost, logiku nebo emoční inteligenci. 13 her je zdarma a zdarma zůstane, ostatní patří k Premium.",
      },
      {
        icon: "timer",
        title: "Pětiminutový denní plán",
        body: "Krátké lekce, plán na každý den a připomínky v čase, který si zvolíte. Budujte sérii, aniž byste obětovali večer.",
      },
      {
        icon: "users",
        title: "Souboje s přáteli",
        body:
          "V denní výzvě Arény řeší všichni stejnou úlohu; v živém souboji hrajete přímo proti přátelům. K dispozici na Androidu.",
      },
      {
        icon: "target",
        title: "Obtížnost, která se přizpůsobí",
        body:
          "Většina her má až 80 úrovní. Když se daří, úroveň stoupá; když ne, klesá: dost náročné, abyste se nenudili, a bez slepých uliček.",
      },
      {
        icon: "trophy",
        title: "Série, XP a úspěchy",
        body: "Více než 100 úspěchů, denní série a body zkušeností zviditelní vaši pravidelnost.",
      },
      {
        icon: "shield",
        title: "Bez reklam, 41 jazyků",
        body:
          "Mezi hrami žádné reklamy. Aplikace je dostupná ve 41 jazycích, od angličtiny a španělštiny po finštinu, hindštinu a thajštinu.",
      },
    ],
  },
  faq: {
    title: "Časté dotazy",
    lead: "Krátké odpovědi. Pokud něco chybí, podívejte se na {support}.",
    supportLink: "stránku podpory",
    items: [
      {
        q: "Kolik času to zabere?",
        a: "Jedna lekce trvá asi pět minut: vyberte si libovolnou hru nebo se držte denního plánu. Když budete mít chuť, hrajte déle.",
      },
      {
        q: "Je to opravdu podložené vědou?",
        a: "Hry vycházejí z klasických úloh kognitivní psychologie: Stroopova testu, Schulteho tabulek, cvičení na reakční dobu a pracovní paměť. Brainura je aplikace pro trénink a zábavu, ne zdravotnický prostředek, a netvrdíme, že by odhalovala, léčila nebo zabraňovala jakékoli nemoci.",
      },
      {
        q: "Kolik aplikace stojí?",
        a: "Instalace je zdarma. 13 her je zdarma a zdarma zůstane. Ostatní patří k Premium, předplatnému, které si na Androidu můžete pořídit měsíčně nebo ročně. Ceny se liší podle země a zobrazí se v obchodě (v USA například 5,99 USD měsíčně nebo 21,99 USD ročně). Aplikace pro iPhone je zatím zdarma.",
      },
      {
        q: "Potřebuji účet?",
        a: "Ne. Žádná registrace: otevřete aplikaci a začněte. Většina her funguje offline; pro Arénu a několik dalších funkcí potřebujete internet.",
      },
      {
        q: "Synchronizuje se pokrok mezi iPhonem a Androidem?",
        a: "Zatím ne. Brainura nemá účty, takže pokrok zůstává v zařízení, na kterém vznikl. Předplatné se kupuje přes Apple nebo Google, takže nákup na jedné platformě se na druhou automaticky nepřenese.",
      },
      {
        q: "Pro koho je aplikace určena?",
        a: "Pro každého, kdo hledá krátký každodenní trénink mozku. Obtížnost sahá od snadné po velmi těžkou: svou úroveň najdou začátečníci i milovníci hlavolamů.",
      },
      {
        q: "Co je rozšíření pro Chrome?",
        a: "Bezplatné rozšíření se 6 hrami na krátkou pauzu pro mozek během práce. Nainstalujete ho z Internetového obchodu Chrome tlačítkem výše.",
      },
    ],
  },
  cta: {
    title: "Začněte svou první pětiminutovou lekci ještě dnes",
    body: "Instalace je zdarma. 13 her je zdarma a zdarma zůstane.",
    play: "Nyní na Google Play",
    apple: "Stáhnout v App Storu",
    chrome: "Přidat rozšíření pro Chrome",
    help: "Potřebujete pomoc? {link}.",
    helpLink: "Napište nám",
  },
  catalog: {
    title: "Testy, hry a články",
    lead: "Vyzkoušejte trénink mozku přímo v prohlížeči a uvidíte, jak funguje.",
  },
};

const SV: Landing = {
  meta: {
    title: "Brainura – Träna hjärnan 5 minuter om dagen",
    description:
      "Träna hjärnan fem minuter om dagen: 28 korta hjärngympaspel för minne, koncentration, tankesnabbhet och logik. 41 språk, dagsplan, streaks, utan reklam.",
  },
  badge: "28 hjärngympaspel · Utan reklam",
  h1: { before: "Träna hjärnan ", nowrap: "5 minuter", accent: " om dagen", after: "." },
  lead:
    "Brainura är en samling korta hjärngympaspel som tränar minne, koncentration, snabbhet och logik. Spela själv eller utmana vänner, följ en dagsplan och se din streak växa. Utan reklam.",
  stores: {
    playTop: "Ladda ned på",
    playName: "Google Play",
    appleTop: "Hämta i",
    appleName: "App Store",
    chromeTop: "Lägg till i Chrome",
    chromeName: "Chrome-tillägg",
    note: "Gratis att installera · 13 spel är gratis och förblir det",
  },
  areas: ["Minne", "Koncentration", "Tankesnabbhet", "Logik", "Emotionell intelligens"],
  screenshots: {
    title: "Så ser det ut",
    lead: "En titt i Android-appen: daglig träning, Arenan, spelkatalogen och belöningar.",
    shots: [
      { src: "/screenshots/sv/1_hero.jpg", caption: "Din dagliga träning på 5 minuter" },
      { src: "/screenshots/sv/2_catalog.jpg", caption: "28 spel, ett för varje förmåga" },
      { src: "/screenshots/sv/3_arena.jpg", caption: "Livedueller med vänner" },
      { src: "/screenshots/sv/4_reward.jpg", caption: "Samla XP, lås upp prestationer" },
    ],
  },
  features: {
    title: "Det här",
    accent: "finns i appen",
    lead:
      "Korta spel byggda på klassiska uppgifter från kognitiv psykologi, ordnade efter förmågan de tränar: minne, koncentration, tankesnabbhet, logik och emotionell intelligens.",
    items: [
      {
        icon: "brain",
        title: "28 hjärngympaspel",
        body:
          "Stroop-test, Schulte-tabeller, Minnesmatris, sudoku, anagram, Gissa känslan och många fler. Varje spel tränar minne, koncentration, snabbhet, logik eller emotionell intelligens. 13 spel är gratis och förblir det; resten ingår i Premium.",
      },
      {
        icon: "timer",
        title: "En dagsplan på fem minuter",
        body: "Korta pass, en plan för varje dag och påminnelser när du vill. Bygg din streak utan att offra kvällen.",
      },
      {
        icon: "users",
        title: "Dueller med vänner",
        body:
          "I Arenans dagliga utmaning löser alla samma uppgift; i en liveduell spelar du direkt mot vänner. Finns på Android.",
      },
      {
        icon: "target",
        title: "Svårighet som anpassar sig",
        body:
          "De flesta spel har upp till 80 nivåer. Går det bra stiger nivån, går det trögt sjunker den: tillräckligt svårt för att inte bli tråkigt, utan återvändsgränder.",
      },
      {
        icon: "trophy",
        title: "Streaks, XP och prestationer",
        body: "Över 100 prestationer, dagliga streaks och erfarenhetspoäng gör din regelbundenhet synlig.",
      },
      {
        icon: "shield",
        title: "Utan reklam, 41 språk",
        body:
          "Ingen reklam mellan spelen. Appen finns på 41 språk, från engelska och spanska till finska, hindi och thailändska.",
      },
    ],
  },
  faq: {
    title: "Vanliga frågor",
    lead: "Korta svar. Hittar du inte ditt, titta på {support}.",
    supportLink: "hjälpsidan",
    items: [
      {
        q: "Hur lång tid tar det?",
        a: "Ett pass tar ungefär fem minuter: välj vilket spel du vill eller följ dagsplanen. Har du lust kan du spela längre.",
      },
      {
        q: "Är det verkligen vetenskapligt?",
        a: "Spelen bygger på klassiska uppgifter från kognitiv psykologi: Stroop-testet, Schulte-tabeller, övningar för reaktionstid och arbetsminne. Brainura är en app för träning och avkoppling, inte en medicinteknisk produkt, och vi påstår inte att den upptäcker, behandlar eller förebygger någon sjukdom.",
      },
      {
        q: "Vad kostar appen?",
        a: "Det är gratis att installera. 13 spel är gratis och förblir det. Resten ingår i Premium, en prenumeration som du på Android kan ta per månad eller per år. Priserna varierar mellan länder och visas i butiken (i USA till exempel 5,99 USD i månaden eller 21,99 USD om året). iPhone-appen är gratis just nu.",
      },
      {
        q: "Behöver jag ett konto?",
        a: "Nej. Ingen registrering: öppna appen och sätt igång. De flesta spel fungerar offline; för Arenan och några andra funktioner behövs internet.",
      },
      {
        q: "Synkas framstegen mellan iPhone och Android?",
        a: "Inte än. Brainura har inga konton, så framstegen stannar på enheten där du gjorde dem. Prenumerationer köps via Apple eller Google, så ett köp på en plattform följer inte automatiskt med till den andra.",
      },
      {
        q: "Vem passar appen för?",
        a: "Alla som vill ha en kort daglig hjärnträning. Svårigheten går från lätt till mycket svår: både nybörjare och pusselfantaster hittar sin nivå.",
      },
      {
        q: "Vad är Chrome-tillägget?",
        a: "Ett gratis tillägg med 6 spel för en kort hjärnpaus under arbetsdagen. Du installerar det från Chrome Web Store med knappen ovan.",
      },
    ],
  },
  cta: {
    title: "Börja ditt första femminuterspass i dag",
    body: "Gratis att installera. 13 spel är gratis och förblir det.",
    play: "Ladda ned på Google Play",
    apple: "Hämta i App Store",
    chrome: "Lägg till Chrome-tillägget",
    help: "Behöver du hjälp? {link}.",
    helpLink: "Kontakta oss",
  },
  catalog: {
    title: "Tester, spel och artiklar",
    lead: "Prova hjärnträning direkt i webbläsaren och se hur det fungerar.",
  },
};

const RO: Landing = {
  meta: {
    title: "Brainura – Antrenați-vă mintea 5 minute pe zi",
    description:
      "Antrenați-vă mintea cinci minute pe zi: 28 de jocuri scurte pentru memorie, atenție, viteza gândirii și logică. 41 de limbi, plan zilnic, serii, fără reclame.",
  },
  badge: "28 de jocuri pentru minte · Fără reclame",
  h1: { before: "Antrenați-vă mintea ", nowrap: "5 minute", accent: " pe zi", after: "." },
  lead:
    "Brainura este o colecție de jocuri scurte pentru minte care antrenează memoria, atenția, viteza și logica. Jucați în ritmul dumneavoastră sau provocați-vă prietenii, urmați un plan zilnic și vedeți cum crește seria. Fără reclame.",
  stores: {
    playTop: "Descărcați de pe",
    playName: "Google Play",
    appleTop: "Descărcați din",
    appleName: "App Store",
    chromeTop: "Adăugați în Chrome",
    chromeName: "Extensie Chrome",
    note: "Instalare gratuită · 13 jocuri sunt gratuite și vor rămâne așa",
  },
  areas: ["Memorie", "Atenție", "Viteza gândirii", "Logică", "Inteligență emoțională"],
  screenshots: {
    title: "Cum arată",
    lead: "O privire în aplicația pentru Android: antrenamentul zilnic, Arena, catalogul de jocuri și recompensele.",
    shots: [
      { src: "/screenshots/ro/1_hero.jpg", caption: "Antrenamentul zilnic de 5 minute" },
      { src: "/screenshots/ro/2_catalog.jpg", caption: "28 de jocuri, câte unul pentru fiecare abilitate" },
      { src: "/screenshots/ro/3_arena.jpg", caption: "Dueluri live cu prietenii" },
      { src: "/screenshots/ro/4_reward.jpg", caption: "Câștigați XP, deblocați realizări" },
    ],
  },
  features: {
    title: "Ce găsiți",
    accent: "în aplicație",
    lead:
      "Jocuri scurte bazate pe sarcini clasice din psihologia cognitivă, grupate după abilitatea pe care o antrenează: memorie, atenție, viteza gândirii, logică și inteligență emoțională.",
    items: [
      {
        icon: "brain",
        title: "28 de jocuri pentru minte",
        body:
          "Testul Stroop, Tabelele Schulte, Matricea minții, sudoku, anagrame, Ghicește emoția și multe altele. Fiecare joc antrenează memoria, atenția, viteza, logica sau inteligența emoțională. 13 jocuri sunt gratuite și vor rămâne așa; restul fac parte din Premium.",
      },
      {
        icon: "timer",
        title: "Un plan zilnic de cinci minute",
        body: "Sesiuni scurte, un plan pentru fiecare zi și mementouri la ora aleasă de dumneavoastră. Construiți-vă seria fără să vă sacrificați seara.",
      },
      {
        icon: "users",
        title: "Dueluri cu prietenii",
        body:
          "În provocarea zilnică din Arenă, toți rezolvă aceeași sarcină; într-un duel live jucați direct cu prietenii. Disponibil pe Android.",
      },
      {
        icon: "target",
        title: "Dificultate care se adaptează",
        body:
          "Majoritatea jocurilor au până la 80 de niveluri. Când merge bine, nivelul urcă; când e greu, coboară: destul de provocator ca să nu vă plictisiți și fără fundături.",
      },
      {
        icon: "trophy",
        title: "Serii, XP și realizări",
        body: "Peste 100 de realizări, serii zilnice și puncte de experiență vă fac regularitatea vizibilă.",
      },
      {
        icon: "shield",
        title: "Fără reclame, 41 de limbi",
        body:
          "Nicio reclamă între jocuri. Aplicația este disponibilă în 41 de limbi, de la engleză și spaniolă până la finlandeză, hindi și thailandeză.",
      },
    ],
  },
  faq: {
    title: "Întrebări frecvente",
    lead: "Răspunsuri scurte. Dacă nu găsiți ce căutați, vedeți {support}.",
    supportLink: "pagina de ajutor",
    items: [
      {
        q: "Cât timp durează?",
        a: "O sesiune durează în jur de cinci minute: alegeți orice joc sau urmați planul zilnic. Dacă aveți chef, jucați mai mult.",
      },
      {
        q: "Este cu adevărat bazat pe știință?",
        a: "Jocurile se bazează pe sarcini clasice din psihologia cognitivă: testul Stroop, tabelele Schulte, exerciții pentru timpul de reacție și memoria de lucru. Brainura este o aplicație de antrenament și relaxare, nu un dispozitiv medical, și nu afirmăm că depistează, tratează sau previne vreo boală.",
      },
      {
        q: "Cât costă aplicația?",
        a: "Instalarea este gratuită. 13 jocuri sunt gratuite și vor rămâne așa. Restul fac parte din Premium, un abonament lunar sau anual pe Android. Prețurile diferă de la o țară la alta și apar în magazin (în SUA, de exemplu, 5,99 USD pe lună sau 21,99 USD pe an). Aplicația pentru iPhone este deocamdată gratuită.",
      },
      {
        q: "Am nevoie de cont?",
        a: "Nu. Fără înregistrare: deschideți aplicația și începeți. Majoritatea jocurilor funcționează offline; pentru Arenă și alte câteva funcții e nevoie de internet.",
      },
      {
        q: "Progresul se sincronizează între iPhone și Android?",
        a: "Încă nu. Brainura nu are conturi, așa că progresul rămâne pe dispozitivul pe care l-ați făcut. Abonamentele se cumpără prin Apple sau Google, deci o achiziție pe o platformă nu se transferă automat pe cealaltă.",
      },
      {
        q: "Pentru cine este aplicația?",
        a: "Pentru oricine vrea un antrenament zilnic scurt pentru creier. Dificultatea merge de la ușor la foarte greu: își găsesc nivelul atât începătorii, cât și pasionații de puzzle-uri.",
      },
      {
        q: "Ce este extensia Chrome?",
        a: "O extensie gratuită cu 6 jocuri pentru o pauză scurtă pentru minte în timpul lucrului. O instalați din Chrome Web Store cu butonul de mai sus.",
      },
    ],
  },
  cta: {
    title: "Începeți astăzi prima sesiune de cinci minute",
    body: "Instalarea este gratuită. 13 jocuri sunt gratuite și vor rămâne așa.",
    play: "Descărcați de pe Google Play",
    apple: "Descărcați din App Store",
    chrome: "Adăugați extensia Chrome",
    help: "Aveți nevoie de ajutor? {link}.",
    helpLink: "Scrieți-ne",
  },
  catalog: {
    title: "Teste, jocuri și articole",
    lead: "Încercați antrenamentul pentru minte direct în browser și vedeți cum funcționează.",
  },
};

const HU: Landing = {
  meta: {
    title: "Brainura – Edzze az agyát napi 5 percben",
    description:
      "Edzze az agyát napi öt percben: 28 rövid játék a memóriához, a figyelemhez, a gondolkodás gyorsaságához és a logikához. 41 nyelv, napi terv, sorozatok, reklám nélkül.",
  },
  badge: "28 logikai játék · Reklám nélkül",
  h1: { before: "Edzze az agyát ", nowrap: "napi 5", accent: " percben", after: "." },
  lead:
    "A Brainura rövid logikai játékok gyűjteménye, amely a memóriát, a figyelmet, a gyorsaságot és a logikát edzi. Játsszon a saját tempójában, vagy hívja ki a barátait, kövesse a napi tervet, és nézze, ahogy nő a sorozata. Reklámok nélkül.",
  stores: {
    playTop: "Letöltés a",
    playName: "Google Playről",
    appleTop: "Letöltés az",
    appleName: "App Store-ból",
    chromeTop: "Hozzáadás a Chrome-hoz",
    chromeName: "Chrome-bővítmény",
    note: "Ingyenes telepítés · 13 játék ingyenes, és az is marad",
  },
  areas: ["Memória", "Figyelem", "Gondolkodási sebesség", "Logika", "Érzelmi intelligencia"],
  screenshots: {
    title: "Így néz ki",
    lead: "Bepillantás az androidos alkalmazásba: a napi edzés, az Aréna, a játékkatalógus és a jutalmak.",
    shots: [
      { src: "/screenshots/hu/1_hero.jpg", caption: "Napi 5 perces edzés" },
      { src: "/screenshots/hu/2_catalog.jpg", caption: "28 játék, minden képességre" },
      { src: "/screenshots/hu/3_arena.jpg", caption: "Élő párbajok a barátokkal" },
      { src: "/screenshots/hu/4_reward.jpg", caption: "XP-t gyűjt, eredményeket old fel" },
    ],
  },
  features: {
    title: "Mit talál",
    accent: "az alkalmazásban",
    lead:
      "Rövid játékok a kognitív pszichológia klasszikus feladatai alapján, aszerint csoportosítva, melyik képességet edzik: memória, figyelem, gondolkodási sebesség, logika és érzelmi intelligencia.",
    items: [
      {
        icon: "brain",
        title: "28 logikai játék",
        body:
          "Stroop-teszt, Schulte-táblák, Memóriamátrix, sudoku, anagrammák, Érzelemfelismerés és még sok más. Minden játék a memóriát, a figyelmet, a gyorsaságot, a logikát vagy az érzelmi intelligenciát edzi. 13 játék ingyenes, és az is marad; a többi a Prémium része.",
      },
      {
        icon: "timer",
        title: "Napi ötperces terv",
        body: "Rövid edzések, terv minden napra és emlékeztető az Ön által választott időpontban. Építse a sorozatát anélkül, hogy feláldozná az estéjét.",
      },
      {
        icon: "users",
        title: "Párbaj a barátokkal",
        body:
          "Az Aréna napi kihívásában mindenki ugyanazt a feladatot oldja meg; élő párbajban közvetlenül a barátaival játszik. Androidon érhető el.",
      },
      {
        icon: "target",
        title: "Igazodó nehézség",
        body:
          "A legtöbb játékban 80 szint van. Ha jól megy, a szint emelkedik; ha nehéz, csökken: elég kihívás ahhoz, hogy ne unatkozzon, és zsákutca sincs.",
      },
      {
        icon: "trophy",
        title: "Sorozatok, XP és eredmények",
        body: "Több mint 100 eredmény, napi sorozatok és tapasztalati pontok teszik láthatóvá a rendszerességét.",
      },
      {
        icon: "shield",
        title: "Reklám nélkül, 41 nyelven",
        body:
          "A játékok között nincs reklám. Az alkalmazás 41 nyelven érhető el, az angoltól és a spanyoltól a finnig, a hindiig és a thaiig.",
      },
    ],
  },
  faq: {
    title: "Gyakori kérdések",
    lead: "Rövid válaszok. Ha nem találja, amit keres, nézze meg a {support}.",
    supportLink: "súgóoldalt",
    items: [
      {
        q: "Mennyi időt vesz igénybe?",
        a: "Egy edzés körülbelül öt perc: válasszon bármelyik játékot, vagy kövesse a napi tervet. Ha kedve van, játsszon tovább.",
      },
      {
        q: "Tényleg tudományos alapokon nyugszik?",
        a: "A játékok a kognitív pszichológia klasszikus feladatain alapulnak: Stroop-teszt, Schulte-táblák, reakcióidő- és munkamemória-feladatok. A Brainura edző- és kikapcsolódó alkalmazás, nem orvostechnikai eszköz, és nem állítjuk, hogy bármilyen betegséget felismerne, kezelne vagy megelőzne.",
      },
      {
        q: "Mennyibe kerül az alkalmazás?",
        a: "A telepítés ingyenes. 13 játék ingyenes, és az is marad. A többi a Prémium része, amely Androidon havi vagy éves előfizetés. Az árak országonként eltérnek, és a boltban láthatók (az USA-ban például havi 5,99 USD vagy évi 21,99 USD). Az iPhone-os alkalmazás egyelőre ingyenes.",
      },
      {
        q: "Kell hozzá fiók?",
        a: "Nem. Regisztráció nélkül: megnyitja az alkalmazást, és kezdheti. A legtöbb játék internet nélkül is működik; az Arénához és néhány más funkcióhoz internet kell.",
      },
      {
        q: "Szinkronizálódik a haladás iPhone és Android között?",
        a: "Egyelőre nem. A Brainurában nincsenek fiókok, ezért a haladás azon az eszközön marad, ahol elérte. Az előfizetést az Apple vagy a Google kezeli, így az egyik platformon vásárolt előfizetés nem kerül át automatikusan a másikra.",
      },
      {
        q: "Kinek szól az alkalmazás?",
        a: "Mindenkinek, aki rövid napi agytornát szeretne. A nehézség a könnyűtől a nagyon nehézig terjed: a kezdők és a rejtvényrajongók is megtalálják a szintjüket.",
      },
      {
        q: "Mi az a Chrome-bővítmény?",
        a: "Ingyenes bővítmény 6 játékkal, rövid agyszünethez munka közben. A Chrome Web Store-ból telepítheti a fenti gombbal.",
      },
    ],
  },
  cta: {
    title: "Kezdje el ma az első ötperces edzést",
    body: "A telepítés ingyenes. 13 játék ingyenes, és az is marad.",
    play: "Letöltés a Google Playről",
    apple: "Letöltés az App Store-ból",
    chrome: "Chrome-bővítmény hozzáadása",
    help: "Segítségre van szüksége? {link}.",
    helpLink: "Írjon nekünk",
  },
  catalog: {
    title: "Tesztek, játékok és cikkek",
    lead: "Próbálja ki az agytornát közvetlenül a böngészőben, és nézze meg, hogyan működik.",
  },
};

const EL: Landing = {
  meta: {
    title: "Brainura – Εξασκήστε το μυαλό σας 5 λεπτά τη μέρα",
    description:
      "Εξασκήστε το μυαλό σας πέντε λεπτά τη μέρα: 28 σύντομα παιχνίδια για τη μνήμη, την προσοχή, την ταχύτητα σκέψης και τη λογική. 41 γλώσσες, καθημερινό πρόγραμμα, σερί, χωρίς διαφημίσεις.",
  },
  badge: "28 παιχνίδια λογικής · Χωρίς διαφημίσεις",
  h1: { before: "Εξασκήστε το μυαλό σας ", nowrap: "5 λεπτά", accent: " τη μέρα", after: "." },
  lead:
    "Το Brainura είναι μια συλλογή από σύντομα παιχνίδια λογικής που εξασκούν τη μνήμη, την προσοχή, την ταχύτητα και τη λογική. Παίξτε με τον δικό σας ρυθμό ή προκαλέστε φίλους, ακολουθήστε το καθημερινό πρόγραμμα και δείτε το σερί σας να μεγαλώνει. Χωρίς διαφημίσεις.",
  stores: {
    playTop: "Λήψη από το",
    playName: "Google Play",
    appleTop: "Λήψη από το",
    appleName: "App Store",
    chromeTop: "Προσθήκη στο Chrome",
    chromeName: "Επέκταση Chrome",
    note: "Δωρεάν εγκατάσταση · 13 παιχνίδια δωρεάν, για πάντα",
  },
  areas: ["Μνήμη", "Προσοχή", "Ταχύτητα σκέψης", "Λογική", "Συναισθηματική νοημοσύνη"],
  screenshots: {
    title: "Πώς είναι",
    lead: "Μια ματιά στην εφαρμογή για Android: η καθημερινή προπόνηση, η Αρένα, ο κατάλογος παιχνιδιών και οι ανταμοιβές.",
    shots: [
      { src: "/screenshots/el/1_hero.jpg", caption: "Καθημερινή προπόνηση 5 λεπτών" },
      { src: "/screenshots/el/2_catalog.jpg", caption: "28 παιχνίδια για κάθε δεξιότητα" },
      { src: "/screenshots/el/3_arena.jpg", caption: "Ζωντανές μονομαχίες με φίλους" },
      { src: "/screenshots/el/4_reward.jpg", caption: "Μαζέψτε XP, ξεκλειδώστε επιτεύγματα" },
    ],
  },
  features: {
    title: "Τι θα βρείτε",
    accent: "στην εφαρμογή",
    lead:
      "Σύντομα παιχνίδια βασισμένα σε κλασικές δοκιμασίες της γνωστικής ψυχολογίας, ομαδοποιημένα ανάλογα με τη δεξιότητα που εξασκούν: μνήμη, προσοχή, ταχύτητα σκέψης, λογική και συναισθηματική νοημοσύνη.",
    items: [
      {
        icon: "brain",
        title: "28 παιχνίδια λογικής",
        body:
          "Τεστ Stroop, πίνακες Schulte, Πλέγμα μνήμης, sudoku, αναγραμματισμοί, «Μάντεψε το συναίσθημα» και πολλά ακόμη. Κάθε παιχνίδι εξασκεί τη μνήμη, την προσοχή, την ταχύτητα, τη λογική ή τη συναισθηματική νοημοσύνη. 13 παιχνίδια είναι δωρεάν για πάντα· τα υπόλοιπα ανήκουν στο Premium.",
      },
      {
        icon: "timer",
        title: "Καθημερινό πρόγραμμα 5 λεπτών",
        body: "Σύντομες προπονήσεις, πρόγραμμα για κάθε μέρα και υπενθύμιση την ώρα που επιλέγετε. Χτίστε το σερί σας χωρίς να θυσιάσετε το βράδυ σας.",
      },
      {
        icon: "users",
        title: "Μονομαχίες με φίλους",
        body:
          "Στην καθημερινή πρόκληση της Αρένας όλοι λύνουν το ίδιο πρόβλημα· σε ζωντανή μονομαχία παίζετε απευθείας με φίλους. Διαθέσιμο στο Android.",
      },
      {
        icon: "target",
        title: "Προσαρμοζόμενη δυσκολία",
        body:
          "Τα περισσότερα παιχνίδια έχουν 80 επίπεδα. Όταν τα πηγαίνετε καλά, το επίπεδο ανεβαίνει· όταν δυσκολεύεστε, κατεβαίνει: αρκετή πρόκληση για να μη βαριέστε, χωρίς αδιέξοδα.",
      },
      {
        icon: "trophy",
        title: "Σερί, XP και επιτεύγματα",
        body: "Πάνω από 100 επιτεύγματα, καθημερινά σερί και πόντοι εμπειρίας κάνουν τη συνέπειά σας ορατή.",
      },
      {
        icon: "shield",
        title: "Χωρίς διαφημίσεις, σε 41 γλώσσες",
        body:
          "Ανάμεσα στα παιχνίδια δεν υπάρχουν διαφημίσεις. Η εφαρμογή είναι διαθέσιμη σε 41 γλώσσες, από τα αγγλικά και τα ισπανικά μέχρι τα φινλανδικά, τα χίντι και τα ταϊλανδικά.",
      },
    ],
  },
  faq: {
    title: "Συχνές ερωτήσεις",
    lead: "Σύντομες απαντήσεις. Αν δεν βρίσκετε αυτό που ψάχνετε, δείτε τη {support}.",
    supportLink: "σελίδα βοήθειας",
    items: [
      {
        q: "Πόσο χρόνο χρειάζεται;",
        a: "Μια προπόνηση διαρκεί περίπου πέντε λεπτά: διαλέξτε όποιο παιχνίδι θέλετε ή ακολουθήστε το καθημερινό πρόγραμμα. Αν έχετε όρεξη, συνεχίστε.",
      },
      {
        q: "Βασίζεται πραγματικά στην επιστήμη;",
        a: "Τα παιχνίδια βασίζονται σε κλασικές δοκιμασίες της γνωστικής ψυχολογίας: τεστ Stroop, πίνακες Schulte, δοκιμασίες χρόνου αντίδρασης και μνήμης εργασίας. Το Brainura είναι εφαρμογή εξάσκησης και χαλάρωσης, όχι ιατροτεχνολογικό προϊόν, και δεν ισχυριζόμαστε ότι εντοπίζει, θεραπεύει ή προλαμβάνει κάποια ασθένεια.",
      },
      {
        q: "Πόσο κοστίζει η εφαρμογή;",
        a: "Η εγκατάσταση είναι δωρεάν. 13 παιχνίδια είναι δωρεάν για πάντα. Τα υπόλοιπα ανήκουν στο Premium, που στο Android είναι μηνιαία ή ετήσια συνδρομή. Οι τιμές διαφέρουν ανά χώρα και εμφανίζονται στο κατάστημα (στις ΗΠΑ, για παράδειγμα, 5,99 USD τον μήνα ή 21,99 USD τον χρόνο). Η εφαρμογή για iPhone είναι προς το παρόν δωρεάν.",
      },
      {
        q: "Χρειάζεται λογαριασμός;",
        a: "Όχι. Χωρίς εγγραφή: ανοίγετε την εφαρμογή και ξεκινάτε. Τα περισσότερα παιχνίδια λειτουργούν και χωρίς σύνδεση· η Αρένα και μερικές άλλες λειτουργίες χρειάζονται ίντερνετ.",
      },
      {
        q: "Συγχρονίζεται η πρόοδος μεταξύ iPhone και Android;",
        a: "Προς το παρόν όχι. Στο Brainura δεν υπάρχουν λογαριασμοί, οπότε η πρόοδος μένει στη συσκευή όπου την κάνατε. Τη συνδρομή τη διαχειρίζεται η Apple ή η Google, έτσι μια συνδρομή που αγοράστηκε σε μία πλατφόρμα δεν μεταφέρεται αυτόματα στην άλλη.",
      },
      {
        q: "Σε ποιους απευθύνεται η εφαρμογή;",
        a: "Σε όποιον θέλει μια σύντομη καθημερινή άσκηση για το μυαλό. Η δυσκολία πάει από εύκολη έως πολύ δύσκολη: όσοι ξεκινούν και όσοι λατρεύουν τους γρίφους βρίσκουν το επίπεδό τους.",
      },
      {
        q: "Τι είναι η επέκταση Chrome;",
        a: "Μια δωρεάν επέκταση με 6 παιχνίδια για ένα σύντομο διάλειμμα για το μυαλό στη δουλειά. Την εγκαθιστάτε από το Chrome Web Store με το κουμπί παραπάνω.",
      },
    ],
  },
  cta: {
    title: "Ξεκινήστε σήμερα την πρώτη προπόνηση 5 λεπτών",
    body: "Η εγκατάσταση είναι δωρεάν. 13 παιχνίδια είναι δωρεάν για πάντα.",
    play: "Λήψη από το Google Play",
    apple: "Λήψη από το App Store",
    chrome: "Προσθήκη της επέκτασης Chrome",
    help: "Χρειάζεστε βοήθεια; {link}.",
    helpLink: "Γράψτε μας",
  },
  catalog: {
    title: "Τεστ, παιχνίδια και άρθρα",
    lead: "Δοκιμάστε την άσκηση για το μυαλό κατευθείαν στον browser και δείτε πώς λειτουργεί.",
  },
};

const ID: Landing = {
  meta: {
    title: "Brainura – Latih otak Anda 5 menit sehari",
    description:
      "Latih otak Anda lima menit sehari: 28 game singkat untuk daya ingat, perhatian, kecepatan berpikir, dan logika. 41 bahasa, program harian, streak, tanpa iklan.",
  },
  badge: "28 game asah otak · Tanpa iklan",
  h1: { before: "Latih otak Anda ", nowrap: "5 menit", accent: " sehari", after: "." },
  lead:
    "Brainura adalah kumpulan game asah otak singkat untuk melatih daya ingat, perhatian, kecepatan, dan logika. Bermain dengan ritme Anda sendiri atau tantang teman, ikuti program harian, dan lihat streak Anda bertambah. Tanpa iklan.",
  stores: {
    playTop: "Unduh di",
    playName: "Google Play",
    appleTop: "Unduh di",
    appleName: "App Store",
    chromeTop: "Tambahkan ke Chrome",
    chromeName: "Ekstensi Chrome",
    note: "Gratis dipasang · 13 game gratis selamanya",
  },
  areas: ["Daya ingat", "Perhatian", "Kecepatan berpikir", "Logika", "Kecerdasan emosional"],
  screenshots: {
    title: "Tampilannya",
    lead: "Sekilas aplikasi Android: latihan harian, Arena, katalog game, dan hadiah.",
    shots: [
      { src: "/screenshots/id/1_hero.jpg", caption: "Latihan harian 5 menit" },
      { src: "/screenshots/id/2_catalog.jpg", caption: "28 game untuk setiap kemampuan" },
      { src: "/screenshots/id/3_arena.jpg", caption: "Duel langsung dengan teman" },
      { src: "/screenshots/id/4_reward.jpg", caption: "Kumpulkan XP, buka pencapaian" },
    ],
  },
  features: {
    title: "Yang ada",
    accent: "di aplikasi",
    lead:
      "Game singkat berdasarkan uji klasik psikologi kognitif, dikelompokkan menurut kemampuan yang dilatih: daya ingat, perhatian, kecepatan berpikir, logika, dan kecerdasan emosional.",
    items: [
      {
        icon: "brain",
        title: "28 game asah otak",
        body:
          "Tes Stroop, tabel Schulte, Matriks Pikiran, sudoku, anagram, «Tebak Emosi», dan banyak lagi. Setiap game melatih daya ingat, perhatian, kecepatan, logika, atau kecerdasan emosional. 13 game gratis selamanya; sisanya termasuk Premium.",
      },
      {
        icon: "timer",
        title: "Program harian 5 menit",
        body: "Latihan singkat, program untuk setiap hari, dan pengingat di jam pilihan Anda. Bangun streak tanpa mengorbankan waktu santai.",
      },
      {
        icon: "users",
        title: "Duel dengan teman",
        body:
          "Di tantangan harian Arena semua orang memecahkan soal yang sama; di duel langsung Anda bermain melawan teman. Tersedia di Android.",
      },
      {
        icon: "target",
        title: "Tingkat kesulitan adaptif",
        body:
          "Sebagian besar game punya 80 level. Saat Anda bermain baik, level naik; saat sulit, level turun: cukup menantang agar tidak bosan, tanpa jalan buntu.",
      },
      {
        icon: "trophy",
        title: "Streak, XP, dan pencapaian",
        body: "Lebih dari 100 pencapaian, streak harian, dan poin pengalaman membuat konsistensi Anda terlihat.",
      },
      {
        icon: "shield",
        title: "Tanpa iklan, dalam 41 bahasa",
        body:
          "Tidak ada iklan di antara game. Aplikasi tersedia dalam 41 bahasa, dari Inggris dan Spanyol sampai Finlandia, Hindi, dan Thai.",
      },
    ],
  },
  faq: {
    title: "Pertanyaan umum",
    lead: "Jawaban singkat. Jika yang Anda cari tidak ada, lihat {support}.",
    supportLink: "halaman bantuan",
    items: [
      {
        q: "Berapa lama waktu yang dibutuhkan?",
        a: "Satu latihan sekitar lima menit: pilih game apa saja atau ikuti program harian. Kalau masih semangat, lanjutkan saja.",
      },
      {
        q: "Apakah benar-benar berbasis ilmu pengetahuan?",
        a: "Game-gamenya didasarkan pada uji klasik psikologi kognitif: tes Stroop, tabel Schulte, uji waktu reaksi, dan memori kerja. Brainura adalah aplikasi latihan dan hiburan, bukan alat kesehatan, dan kami tidak mengklaim aplikasi ini mendeteksi, mengobati, atau mencegah penyakit apa pun.",
      },
      {
        q: "Berapa harga aplikasinya?",
        a: "Pemasangannya gratis. 13 game gratis selamanya. Sisanya termasuk Premium, yang di Android berupa langganan bulanan atau tahunan. Harga berbeda di tiap negara dan ditampilkan di toko (di AS, misalnya, 5,99 USD per bulan atau 21,99 USD per tahun). Aplikasi iPhone saat ini gratis.",
      },
      {
        q: "Apakah perlu akun?",
        a: "Tidak. Tanpa pendaftaran: buka aplikasi dan langsung mulai. Sebagian besar game juga berjalan offline; Arena dan beberapa fitur lain membutuhkan internet.",
      },
      {
        q: "Apakah progres tersinkron antara iPhone dan Android?",
        a: "Untuk saat ini belum. Brainura tidak memakai akun, jadi progres tersimpan di perangkat tempat Anda bermain. Langganan dikelola oleh Apple atau Google, sehingga langganan yang dibeli di satu platform tidak otomatis berpindah ke platform lain.",
      },
      {
        q: "Untuk siapa aplikasi ini?",
        a: "Untuk siapa saja yang ingin latihan otak singkat setiap hari. Tingkat kesulitannya dari mudah sampai sangat sulit: pemula maupun penggemar teka-teki akan menemukan levelnya.",
      },
      {
        q: "Apa itu ekstensi Chrome?",
        a: "Ekstensi gratis dengan 6 game untuk istirahat singkat bagi otak saat bekerja. Pasang dari Chrome Web Store lewat tombol di atas.",
      },
    ],
  },
  cta: {
    title: "Mulai latihan 5 menit pertama hari ini",
    body: "Pemasangannya gratis. 13 game gratis selamanya.",
    play: "Unduh di Google Play",
    apple: "Unduh di App Store",
    chrome: "Tambahkan ekstensi Chrome",
    help: "Butuh bantuan? {link}.",
    helpLink: "Hubungi kami",
  },
  catalog: {
    title: "Tes, game, dan artikel",
    lead: "Coba latihan otak langsung di browser dan lihat cara kerjanya.",
  },
};

const VI: Landing = {
  meta: {
    title: "Brainura – Luyện não 5 phút mỗi ngày",
    description:
      "Luyện não năm phút mỗi ngày: 28 trò chơi ngắn cho trí nhớ, sự chú ý, tốc độ tư duy và logic. 41 ngôn ngữ, chương trình mỗi ngày, chuỗi ngày, không quảng cáo.",
  },
  badge: "28 game trí tuệ · Không quảng cáo",
  h1: { before: "Luyện não ", nowrap: "5 phút", accent: " mỗi ngày", after: "." },
  lead:
    "Brainura là bộ sưu tập game trí tuệ ngắn để rèn trí nhớ, sự chú ý, tốc độ và tư duy logic. Chơi theo nhịp của riêng bạn hoặc thách đấu bạn bè, theo chương trình mỗi ngày và nhìn chuỗi ngày của bạn dài thêm. Không quảng cáo.",
  stores: {
    playTop: "Tải trên",
    playName: "Google Play",
    appleTop: "Tải trên",
    appleName: "App Store",
    chromeTop: "Thêm vào Chrome",
    chromeName: "Tiện ích Chrome",
    note: "Cài đặt miễn phí · 13 trò chơi miễn phí mãi mãi",
  },
  areas: ["Trí nhớ", "Sự chú ý", "Tốc độ tư duy", "Logic", "Trí tuệ cảm xúc"],
  screenshots: {
    title: "Giao diện",
    lead: "Lướt qua ứng dụng Android: bài luyện mỗi ngày, Đấu trường, kho trò chơi và phần thưởng.",
    shots: [
      { src: "/screenshots/vi/1_hero.jpg", caption: "Bài luyện 5 phút mỗi ngày" },
      { src: "/screenshots/vi/2_catalog.jpg", caption: "28 trò chơi cho mọi kỹ năng" },
      { src: "/screenshots/vi/3_arena.jpg", caption: "Đấu trực tiếp với bạn bè" },
      { src: "/screenshots/vi/4_reward.jpg", caption: "Tích XP, mở khóa thành tích" },
    ],
  },
  features: {
    title: "Có gì",
    accent: "trong ứng dụng",
    lead:
      "Trò chơi ngắn dựa trên các thí nghiệm kinh điển của tâm lý học nhận thức, chia theo kỹ năng được rèn luyện: trí nhớ, sự chú ý, tốc độ tư duy, logic và trí tuệ cảm xúc.",
    items: [
      {
        icon: "brain",
        title: "28 game trí tuệ",
        body:
          "Test Stroop, bảng Schulte, Ma trận trí nhớ, sudoku, đảo chữ, “Đoán cảm xúc” và nhiều trò khác. Mỗi trò rèn trí nhớ, sự chú ý, tốc độ, logic hoặc trí tuệ cảm xúc. 13 trò miễn phí mãi mãi; số còn lại thuộc Premium.",
      },
      {
        icon: "timer",
        title: "Chương trình 5 phút mỗi ngày",
        body: "Bài luyện ngắn, chương trình cho từng ngày và lời nhắc vào giờ bạn chọn. Giữ chuỗi ngày mà không phải hy sinh thời gian nghỉ.",
      },
      {
        icon: "users",
        title: "Thách đấu bạn bè",
        body:
          "Trong thử thách mỗi ngày của Đấu trường, mọi người giải cùng một đề; trong trận đấu trực tiếp, bạn chơi với bạn bè. Có trên Android.",
      },
      {
        icon: "target",
        title: "Độ khó thích ứng",
        body:
          "Phần lớn trò chơi có 80 cấp độ. Khi bạn chơi tốt, cấp độ tăng; khi gặp khó, cấp độ giảm: đủ thử thách để không chán, không có ngõ cụt.",
      },
      {
        icon: "trophy",
        title: "Chuỗi ngày, XP và thành tích",
        body: "Hơn 100 thành tích, chuỗi ngày và điểm kinh nghiệm giúp bạn thấy rõ sự đều đặn của mình.",
      },
      {
        icon: "shield",
        title: "Không quảng cáo, 41 ngôn ngữ",
        body:
          "Không có quảng cáo giữa các trò chơi. Ứng dụng có 41 ngôn ngữ, từ tiếng Anh, tiếng Tây Ban Nha đến tiếng Phần Lan, tiếng Hindi và tiếng Thái.",
      },
    ],
  },
  faq: {
    title: "Câu hỏi thường gặp",
    lead: "Câu trả lời ngắn gọn. Nếu không thấy điều bạn cần, hãy xem {support}.",
    supportLink: "trang hỗ trợ",
    items: [
      {
        q: "Mỗi lần mất bao lâu?",
        a: "Một buổi luyện khoảng năm phút: chọn trò bất kỳ hoặc theo chương trình mỗi ngày. Còn hứng thì cứ chơi tiếp.",
      },
      {
        q: "Có thật sự dựa trên khoa học không?",
        a: "Các trò chơi dựa trên những thí nghiệm kinh điển của tâm lý học nhận thức: test Stroop, bảng Schulte, đo thời gian phản ứng và trí nhớ làm việc. Brainura là ứng dụng luyện tập và giải trí, không phải thiết bị y tế, và chúng tôi không khẳng định ứng dụng phát hiện, điều trị hay phòng ngừa bệnh nào.",
      },
      {
        q: "Ứng dụng giá bao nhiêu?",
        a: "Cài đặt miễn phí. 13 trò chơi miễn phí mãi mãi. Số còn lại thuộc Premium, trên Android là gói tháng hoặc gói năm. Giá khác nhau theo quốc gia và hiển thị trong cửa hàng (ví dụ ở Mỹ là 5,99 USD mỗi tháng hoặc 21,99 USD mỗi năm). Ứng dụng iPhone hiện miễn phí.",
      },
      {
        q: "Có cần tài khoản không?",
        a: "Không. Không cần đăng ký: mở ứng dụng là bắt đầu được ngay. Phần lớn trò chơi chạy cả khi không có mạng; Đấu trường và một vài tính năng khác cần internet.",
      },
      {
        q: "Tiến độ có đồng bộ giữa iPhone và Android không?",
        a: "Hiện tại thì chưa. Brainura không dùng tài khoản, nên tiến độ được lưu trên thiết bị bạn chơi. Gói đăng ký do Apple hoặc Google quản lý, vì vậy gói mua trên một nền tảng không tự động chuyển sang nền tảng kia.",
      },
      {
        q: "Ứng dụng dành cho ai?",
        a: "Cho bất kỳ ai muốn luyện não ngắn mỗi ngày. Độ khó trải từ dễ đến rất khó: người mới lẫn người mê câu đố đều tìm được cấp độ của mình.",
      },
      {
        q: "Tiện ích Chrome là gì?",
        a: "Tiện ích miễn phí với 6 trò chơi để nghỉ ngắn cho đầu óc giữa giờ làm việc. Cài từ Chrome Web Store bằng nút ở trên.",
      },
    ],
  },
  cta: {
    title: "Bắt đầu buổi luyện 5 phút đầu tiên ngay hôm nay",
    body: "Cài đặt miễn phí. 13 trò chơi miễn phí mãi mãi.",
    play: "Tải trên Google Play",
    apple: "Tải trên App Store",
    chrome: "Thêm tiện ích Chrome",
    help: "Cần giúp đỡ? {link}.",
    helpLink: "Liên hệ với chúng tôi",
  },
  catalog: {
    title: "Bài test, trò chơi và bài viết",
    lead: "Thử luyện não ngay trên trình duyệt và xem cách hoạt động.",
  },
};

const DA: Landing = {
  meta: {
    title: "Brainura – Træn hjernen 5 minutter om dagen",
    description:
      "Træn hjernen fem minutter om dagen: 28 korte spil til hjernetræning for hukommelse, koncentration, tænkehastighed og logik. 41 sprog, dagsplan, streaks, uden reklamer.",
  },
  badge: "28 spil til hjernetræning · Uden reklamer",
  h1: { before: "Træn hjernen ", nowrap: "5 minutter", accent: " om dagen", after: "." },
  lead:
    "Brainura er en samling korte spil til hjernetræning, der træner hukommelse, koncentration, hurtighed og logik. Spil selv eller udfordr dine venner, følg en dagsplan, og se din streak vokse. Uden reklamer.",
  stores: {
    playTop: "Hent på",
    playName: "Google Play",
    appleTop: "Hent i",
    appleName: "App Store",
    chromeTop: "Føj til Chrome",
    chromeName: "Chrome-udvidelse",
    note: "Gratis at installere · 13 spil er gratis og bliver ved med at være det",
  },
  areas: ["Hukommelse", "Koncentration", "Tænkehastighed", "Logik", "Følelsesmæssig intelligens"],
  screenshots: {
    title: "Sådan ser det ud",
    lead: "Et kig ind i Android-appen: daglig træning, Arenaen, spilkataloget og belønninger.",
    shots: [
      { src: "/screenshots/da/1_hero.jpg", caption: "Din daglige træning på 5 minutter" },
      { src: "/screenshots/da/2_catalog.jpg", caption: "28 spil, et til hver evne" },
      { src: "/screenshots/da/3_arena.jpg", caption: "Live-dueller med venner" },
      { src: "/screenshots/da/4_reward.jpg", caption: "Saml XP, lås præstationer op" },
    ],
  },
  features: {
    title: "Det her",
    accent: "finder du i appen",
    lead:
      "Korte spil bygget på klassiske opgaver fra kognitiv psykologi, ordnet efter den evne, de træner: hukommelse, koncentration, tænkehastighed, logik og følelsesmæssig intelligens.",
    items: [
      {
        icon: "brain",
        title: "28 spil til hjernetræning",
        body:
          "Stroop-test, Schulte-tavler, Huskegitter, sudoku, anagrammer, Gæt følelsen og mange flere. Hvert spil træner hukommelse, koncentration, hurtighed, logik eller følelsesmæssig intelligens. 13 spil er gratis og bliver ved med at være det; resten hører til Premium.",
      },
      {
        icon: "timer",
        title: "En dagsplan på fem minutter",
        body: "Korte sessioner, en plan for hver dag og påmindelser, når du vil have dem. Byg din streak uden at ofre aftenen.",
      },
      {
        icon: "users",
        title: "Dueller med venner",
        body:
          "I Arenaens daglige udfordring løser alle den samme opgave; i en live-duel spiller du direkte mod dine venner. Findes på Android.",
      },
      {
        icon: "target",
        title: "Sværhedsgrad, der tilpasser sig",
        body:
          "De fleste spil har op til 80 niveauer. Går det godt, stiger niveauet; går det trægt, falder det: svært nok til ikke at blive kedeligt, uden blindgyder.",
      },
      {
        icon: "trophy",
        title: "Streaks, XP og præstationer",
        body: "Over 100 præstationer, daglige streaks og erfaringspoint gør din regelmæssighed synlig.",
      },
      {
        icon: "shield",
        title: "Uden reklamer, 41 sprog",
        body:
          "Ingen reklamer mellem spillene. Appen findes på 41 sprog, fra engelsk og spansk til finsk, hindi og thai.",
      },
    ],
  },
  faq: {
    title: "Ofte stillede spørgsmål",
    lead: "Korte svar. Finder du ikke dit, så kig på {support}.",
    supportLink: "hjælpesiden",
    items: [
      {
        q: "Hvor lang tid tager det?",
        a: "En session tager omkring fem minutter: vælg det spil, du har lyst til, eller følg dagsplanen. Har du mere tid, kan du spille længere.",
      },
      {
        q: "Er det virkelig videnskabeligt?",
        a: "Spillene bygger på klassiske opgaver fra kognitiv psykologi: Stroop-testen, Schulte-tavler, øvelser for reaktionstid og arbejdshukommelse. Brainura er en app til træning og afslapning, ikke medicinsk udstyr, og vi påstår ikke, at den opdager, behandler eller forebygger nogen sygdom.",
      },
      {
        q: "Hvad koster appen?",
        a: "Den er gratis at installere. 13 spil er gratis og bliver ved med at være det. Resten hører til Premium, et abonnement, som du på Android kan tage per måned eller per år. Priserne varierer fra land til land og vises i butikken (i USA for eksempel 5,99 USD om måneden eller 21,99 USD om året). iPhone-appen er gratis lige nu.",
      },
      {
        q: "Skal jeg have en konto?",
        a: "Nej. Ingen tilmelding: åbn appen, og kom i gang. De fleste spil virker offline; Arenaen og et par andre funktioner kræver internet.",
      },
      {
        q: "Bliver fremskridtene synkroniseret mellem iPhone og Android?",
        a: "Ikke endnu. Brainura har ingen konti, så fremskridtene bliver på den enhed, hvor du har spillet. Abonnementer købes gennem Apple eller Google, så et køb på den ene platform følger ikke automatisk med til den anden.",
      },
      {
        q: "Hvem er appen til?",
        a: "Alle, der vil have en kort daglig hjernetræning. Sværhedsgraden går fra let til meget svær: både begyndere og garvede gådeløsere finder deres niveau.",
      },
      {
        q: "Hvad er Chrome-udvidelsen?",
        a: "En gratis udvidelse med 6 spil til en kort hjernepause i løbet af arbejdsdagen. Du installerer den fra Chrome Web Store med knappen ovenfor.",
      },
    ],
  },
  cta: {
    title: "Tag din første session på fem minutter i dag",
    body: "Gratis at installere. 13 spil er gratis og bliver ved med at være det.",
    play: "Hent på Google Play",
    apple: "Hent i App Store",
    chrome: "Føj Chrome-udvidelsen til",
    help: "Brug for hjælp? {link}.",
    helpLink: "Kontakt os",
  },
  catalog: {
    title: "Tests, spil og artikler",
    lead: "Prøv hjernetræning direkte i browseren, og se, hvordan det fungerer.",
  },
};

const NB: Landing = {
  meta: {
    title: "Brainura – Tren hjernen 5 minutter om dagen",
    description:
      "Tren hjernen fem minutter om dagen: 28 korte hjernetrimspill for hukommelse, konsentrasjon, tenkehastighet og logikk. 41 språk, dagsplan, daglige rekker, uten reklame.",
  },
  badge: "28 hjernetrimspill · Uten reklame",
  h1: { before: "Tren hjernen ", nowrap: "5 minutter", accent: " om dagen", after: "." },
  lead:
    "Brainura er en samling korte hjernetrimspill som trener hukommelse, konsentrasjon, hurtighet og logikk. Spill alene eller utfordre vennene dine, følg en dagsplan og se den daglige rekken din vokse. Uten reklame.",
  stores: {
    playTop: "Last ned på",
    playName: "Google Play",
    appleTop: "Last ned i",
    appleName: "App Store",
    chromeTop: "Legg til i Chrome",
    chromeName: "Chrome-utvidelse",
    note: "Gratis å installere · 13 spill er gratis og blir ved å være det",
  },
  areas: ["Hukommelse", "Konsentrasjon", "Tenkehastighet", "Logikk", "Emosjonell intelligens"],
  screenshots: {
    title: "Slik ser det ut",
    lead: "Et blikk inn i Android-appen: daglig trening, Arenaen, spillkatalogen og belønninger.",
    shots: [
      { src: "/screenshots/nb/1_hero.jpg", caption: "Den daglige treningen din på 5 minutter" },
      { src: "/screenshots/nb/2_catalog.jpg", caption: "28 spill, ett for hver ferdighet" },
      { src: "/screenshots/nb/3_arena.jpg", caption: "Direkte dueller med venner" },
      { src: "/screenshots/nb/4_reward.jpg", caption: "Samle XP, lås opp prestasjoner" },
    ],
  },
  features: {
    title: "Dette",
    accent: "finner du i appen",
    lead:
      "Korte spill bygget på klassiske oppgaver fra kognitiv psykologi, sortert etter ferdigheten de trener: hukommelse, konsentrasjon, tenkehastighet, logikk og emosjonell intelligens.",
    items: [
      {
        icon: "brain",
        title: "28 hjernetrimspill",
        body:
          "Stroop-test, Schulte-tabeller, Minnematrise, sudoku, anagrammer, Gjett følelsen og mange flere. Hvert spill trener hukommelse, konsentrasjon, hurtighet, logikk eller emosjonell intelligens. 13 spill er gratis og blir ved å være det; resten hører til Premium.",
      },
      {
        icon: "timer",
        title: "En dagsplan på fem minutter",
        body: "Korte økter, en plan for hver dag og påminnelser når du vil ha dem. Bygg opp den daglige rekken uten å ofre kvelden.",
      },
      {
        icon: "users",
        title: "Dueller med venner",
        body:
          "I Arenaens daglige utfordring løser alle den samme oppgaven; i en direkte duell spiller du mot vennene dine. Finnes på Android.",
      },
      {
        icon: "target",
        title: "Vanskelighetsgrad som tilpasser seg",
        body:
          "De fleste spillene har opptil 80 nivåer. Går det bra, stiger nivået; går det tregt, synker det: vanskelig nok til at det ikke blir kjedelig, uten blindveier.",
      },
      {
        icon: "trophy",
        title: "Daglige rekker, XP og prestasjoner",
        body: "Over 100 prestasjoner, daglige rekker og erfaringspoeng gjør regelmessigheten din synlig.",
      },
      {
        icon: "shield",
        title: "Uten reklame, 41 språk",
        body:
          "Ingen reklame mellom spillene. Appen finnes på 41 språk, fra engelsk og spansk til finsk, hindi og thai.",
      },
    ],
  },
  faq: {
    title: "Ofte stilte spørsmål",
    lead: "Korte svar. Finner du ikke ditt, så se på {support}.",
    supportLink: "hjelpesiden",
    items: [
      {
        q: "Hvor lang tid tar det?",
        a: "En økt tar rundt fem minutter: velg spillet du har lyst på, eller følg dagsplanen. Har du mer tid, kan du spille lenger.",
      },
      {
        q: "Er det virkelig vitenskapelig?",
        a: "Spillene bygger på klassiske oppgaver fra kognitiv psykologi: Stroop-testen, Schulte-tabeller, øvelser for reaksjonstid og arbeidsminne. Brainura er en app for trening og avkobling, ikke medisinsk utstyr, og vi påstår ikke at den oppdager, behandler eller forebygger noen sykdom.",
      },
      {
        q: "Hva koster appen?",
        a: "Den er gratis å installere. 13 spill er gratis og blir ved å være det. Resten hører til Premium, et abonnement du på Android kan ta per måned eller per år. Prisene varierer fra land til land og vises i butikken (i USA for eksempel 5,99 USD i måneden eller 21,99 USD i året). iPhone-appen er gratis akkurat nå.",
      },
      {
        q: "Trenger jeg en konto?",
        a: "Nei. Ingen registrering: åpne appen og sett i gang. De fleste spillene virker uten nett; Arenaen og et par andre funksjoner krever internett.",
      },
      {
        q: "Synkroniseres fremgangen mellom iPhone og Android?",
        a: "Ikke ennå. Brainura har ingen kontoer, så fremgangen blir værende på enheten der du har spilt. Abonnementer kjøpes gjennom Apple eller Google, så et kjøp på den ene plattformen følger ikke automatisk med til den andre.",
      },
      {
        q: "Hvem er appen for?",
        a: "Alle som vil ha litt daglig hjernetrim. Vanskelighetsgraden går fra lett til svært vanskelig: både nybegynnere og erfarne gåteløsere finner sitt nivå.",
      },
      {
        q: "Hva er Chrome-utvidelsen?",
        a: "En gratis utvidelse med 6 spill for en kort hjernepause i løpet av arbeidsdagen. Du installerer den fra Chrome Nettmarked med knappen ovenfor.",
      },
    ],
  },
  cta: {
    title: "Ta din første økt på fem minutter i dag",
    body: "Gratis å installere. 13 spill er gratis og blir ved å være det.",
    play: "Last ned på Google Play",
    apple: "Last ned i App Store",
    chrome: "Legg til Chrome-utvidelsen",
    help: "Trenger du hjelp? {link}.",
    helpLink: "Kontakt oss",
  },
  catalog: {
    title: "Tester, spill og artikler",
    lead: "Prøv hjernetrim rett i nettleseren og se hvordan det fungerer.",
  },
};

const FI: Landing = {
  meta: {
    title: "Brainura – Treenaa aivoja 5 minuuttia päivässä",
    description:
      "Treenaa aivoja viisi minuuttia päivässä: 28 lyhyttä aivojumppapeliä muistille, keskittymiselle, ajattelun nopeudelle ja logiikalle. 41 kieltä, päivän suunnitelma, putket, ei mainoksia.",
  },
  badge: "28 aivopeliä · Ei mainoksia",
  h1: { before: "Treenaa aivoja ", nowrap: "5 minuuttia", accent: " päivässä", after: "." },
  lead:
    "Brainura on kokoelma lyhyitä aivopelejä, jotka harjoittavat muistia, keskittymistä, nopeutta ja logiikkaa. Pelaa yksin tai haasta ystäväsi, seuraa päivän suunnitelmaa ja katso, kuinka päivittäinen putkesi kasvaa. Ei mainoksia.",
  stores: {
    playTop: "Lataa",
    playName: "Google Playsta",
    appleTop: "Lataa",
    appleName: "App Storesta",
    chromeTop: "Lisää Chromeen",
    chromeName: "Chrome-laajennus",
    note: "Ilmainen asentaa · 13 peliä on ilmaisia ja pysyvät ilmaisina",
  },
  areas: ["Muisti", "Keskittyminen", "Ajattelun nopeus", "Logiikka", "Tunneäly"],
  screenshots: {
    title: "Tältä se näyttää",
    lead: "Kurkistus Android-sovellukseen: päivän harjoitus, Areena, pelikatalogi ja palkinnot.",
    shots: [
      { src: "/screenshots/fi/1_hero.jpg", caption: "Päivän harjoitus viidessä minuutissa" },
      { src: "/screenshots/fi/2_catalog.jpg", caption: "28 peliä, yksi joka taidolle" },
      { src: "/screenshots/fi/3_arena.jpg", caption: "Suorat kaksintaistelut ystävien kanssa" },
      { src: "/screenshots/fi/4_reward.jpg", caption: "Kerää XP:tä ja avaa saavutuksia" },
    ],
  },
  features: {
    title: "Tätä",
    accent: "sovelluksessa on",
    lead:
      "Lyhyitä pelejä kognitiivisen psykologian klassisista tehtävistä, järjestettynä harjoitettavan taidon mukaan: muisti, keskittyminen, ajattelun nopeus, logiikka ja tunneäly.",
    items: [
      {
        icon: "brain",
        title: "28 aivopeliä",
        body:
          "Stroopin testi, Schulten taulukot, Muistiruudukko, sudoku, anagrammit, Arvaa tunne ja paljon muuta. Jokainen peli harjoittaa muistia, keskittymistä, nopeutta, logiikkaa tai tunneälyä. 13 peliä on ilmaisia ja pysyvät ilmaisina; loput kuuluvat Premiumiin.",
      },
      {
        icon: "timer",
        title: "Viiden minuutin päiväsuunnitelma",
        body: "Lyhyitä harjoituskertoja, suunnitelma joka päivälle ja muistutukset, kun haluat niitä. Kasvata päivittäistä putkeasi uhraamatta iltaasi.",
      },
      {
        icon: "users",
        title: "Kaksintaistelut ystävien kanssa",
        body:
          "Areenan päivän haasteessa kaikki ratkaisevat saman tehtävän; suorassa kaksintaistelussa pelaat ystäviäsi vastaan. Saatavilla Androidilla.",
      },
      {
        icon: "target",
        title: "Mukautuva vaikeustaso",
        body:
          "Useimmissa peleissä on jopa 80 tasoa. Kun menee hyvin, taso nousee; kun menee hitaasti, se laskee: tarpeeksi vaikeaa, ettei tylsistytä, mutta ei umpikujia.",
      },
      {
        icon: "trophy",
        title: "Putket, XP ja saavutukset",
        body: "Yli 100 saavutusta, päivittäiset putket ja kokemuspisteet tekevät säännöllisyytesi näkyväksi.",
      },
      {
        icon: "shield",
        title: "Ei mainoksia, 41 kieltä",
        body:
          "Pelien välissä ei ole mainoksia. Sovellus on saatavilla 41 kielellä englannista ja espanjasta suomeen, hindiin ja thaihin.",
      },
    ],
  },
  faq: {
    title: "Usein kysyttyä",
    lead: "Lyhyet vastaukset. Jos omaasi ei löydy, katso {support}.",
    supportLink: "tukisivu",
    items: [
      {
        q: "Kauanko harjoitus kestää?",
        a: "Yksi harjoituskerta kestää noin viisi minuuttia: valitse peli, josta pidät, tai seuraa päivän suunnitelmaa. Jos aikaa on enemmän, voit pelata pidempään.",
      },
      {
        q: "Onko tämä oikeasti tieteellistä?",
        a: "Pelit perustuvat kognitiivisen psykologian klassisiin tehtäviin: Stroopin testiin, Schulten taulukoihin sekä reaktioajan ja työmuistin harjoituksiin. Brainura on harjoittelu- ja ajanvietesovellus, ei lääkinnällinen laite, emmekä väitä sen tunnistavan, hoitavan tai ehkäisevän mitään sairautta.",
      },
      {
        q: "Paljonko sovellus maksaa?",
        a: "Asentaminen on ilmaista. 13 peliä on ilmaisia ja pysyvät ilmaisina. Loput kuuluvat Premiumiin, tilaukseen, jonka Androidilla voi ottaa kuukaudeksi tai vuodeksi. Hinnat vaihtelevat maittain ja näkyvät kaupassa (Yhdysvalloissa esimerkiksi 5,99 USD kuukaudessa tai 21,99 USD vuodessa). iPhone-sovellus on tällä hetkellä ilmainen.",
      },
      {
        q: "Tarvitsenko tilin?",
        a: "Et. Ei rekisteröitymistä: avaa sovellus ja aloita. Useimmat pelit toimivat ilman verkkoyhteyttä; Areena ja muutama muu toiminto tarvitsevat internetin.",
      },
      {
        q: "Synkronoituuko edistyminen iPhonen ja Androidin välillä?",
        a: "Ei vielä. Brainurassa ei ole tilejä, joten edistyminen pysyy laitteessa, jolla pelasit. Tilaukset ostetaan Applen tai Googlen kautta, joten toisella alustalla tehty osto ei siirry automaattisesti toiselle.",
      },
      {
        q: "Kenelle sovellus on tarkoitettu?",
        a: "Kaikille, jotka haluavat vähän päivittäistä aivojumppaa. Vaikeustaso vaihtelee helposta erittäin vaikeaan: sekä aloittelijat että kokeneet pulmanratkojat löytävät oman tasonsa.",
      },
      {
        q: "Mikä on Chrome-laajennus?",
        a: "Ilmainen laajennus, jossa on 6 peliä lyhyeen aivotaukoon työpäivän aikana. Asennat sen Chrome Web Storesta yllä olevalla painikkeella.",
      },
    ],
  },
  cta: {
    title: "Tee ensimmäinen viiden minuutin harjoituksesi jo tänään",
    body: "Ilmainen asentaa. 13 peliä on ilmaisia ja pysyvät ilmaisina.",
    play: "Lataa Google Playsta",
    apple: "Lataa App Storesta",
    chrome: "Lisää Chrome-laajennus",
    help: "Tarvitsetko apua? {link}.",
    helpLink: "Ota yhteyttä",
  },
  catalog: {
    title: "Testit, pelit ja artikkelit",
    lead: "Kokeile aivojumppaa suoraan selaimessa ja katso, miten se toimii.",
  },
};

const SK: Landing = {
  meta: {
    title: "Brainura – Trénujte mozog 5 minút denne",
    description:
      "Trénujte mozog päť minút denne: 28 krátkych logických hier na pamäť, pozornosť, rýchlosť myslenia a logiku. 41 jazykov, denný plán, série, bez reklám.",
  },
  badge: "28 logických hier · Bez reklám",
  h1: { before: "Trénujte mozog ", nowrap: "5 minút", accent: " denne", after: "." },
  lead:
    "Brainura je zbierka krátkych logických hier, ktoré trénujú pamäť, pozornosť, rýchlosť a logiku. Hrajte sami alebo vyzvite priateľov, držte sa denného plánu a sledujte, ako rastie vaša séria. Bez reklám.",
  stores: {
    playTop: "Teraz na",
    playName: "Google Play",
    appleTop: "Stiahnuť v",
    appleName: "App Store",
    chromeTop: "Pridať do Chromu",
    chromeName: "Rozšírenie pre Chrome",
    note: "Inštalácia zadarmo · 13 hier je zadarmo a zadarmo zostane",
  },
  areas: ["Pamäť", "Pozornosť", "Rýchlosť myslenia", "Logika", "Emočná inteligencia"],
  screenshots: {
    title: "Ako to vyzerá",
    lead: "Pohľad do aplikácie pre Android: denný tréning, Aréna, katalóg hier a odmeny.",
    shots: [
      { src: "/screenshots/sk/1_hero.jpg", caption: "Váš denný päťminútový tréning" },
      { src: "/screenshots/sk/2_catalog.jpg", caption: "28 hier, na každú zručnosť jedna" },
      { src: "/screenshots/sk/3_arena.jpg", caption: "Živé súboje s priateľmi" },
      { src: "/screenshots/sk/4_reward.jpg", caption: "Získavajte XP a odomykajte úspechy" },
    ],
  },
  features: {
    title: "Čo v aplikácii",
    accent: "nájdete",
    lead:
      "Krátke hry založené na klasických úlohách kognitívnej psychológie, zoradené podľa zručnosti, ktorú trénujú: pamäť, pozornosť, rýchlosť myslenia, logika a emočná inteligencia.",
    items: [
      {
        icon: "brain",
        title: "28 logických hier",
        body:
          "Stroopov test, Schulteho tabuľky, Pamäťová matica, sudoku, prešmyčky, Uhádni emóciu a mnoho ďalších. Každá hra trénuje pamäť, pozornosť, rýchlosť, logiku alebo emočnú inteligenciu. 13 hier je zadarmo a zadarmo zostane, ostatné patria k Premium.",
      },
      {
        icon: "timer",
        title: "Päťminútový denný plán",
        body: "Krátke lekcie, plán na každý deň a pripomienky v čase, ktorý si zvolíte. Budujte sériu bez toho, aby ste obetovali večer.",
      },
      {
        icon: "users",
        title: "Súboje s priateľmi",
        body:
          "V dennej výzve Arény riešia všetci rovnakú úlohu; v živom súboji hráte priamo proti priateľom. K dispozícii na Androide.",
      },
      {
        icon: "target",
        title: "Náročnosť, ktorá sa prispôsobí",
        body:
          "Väčšina hier má až 80 úrovní. Keď sa darí, úroveň stúpa; keď nie, klesá: dosť náročné, aby ste sa nenudili, a bez slepých uličiek.",
      },
      {
        icon: "trophy",
        title: "Série, XP a úspechy",
        body: "Viac než 100 úspechov, denné série a body skúseností zviditeľnia vašu pravidelnosť.",
      },
      {
        icon: "shield",
        title: "Bez reklám, 41 jazykov",
        body:
          "Medzi hrami žiadne reklamy. Aplikácia je dostupná v 41 jazykoch, od angličtiny a španielčiny po fínčinu, hindčinu a thajčinu.",
      },
    ],
  },
  faq: {
    title: "Časté otázky",
    lead: "Krátke odpovede. Ak niečo chýba, pozrite si {support}.",
    supportLink: "stránku podpory",
    items: [
      {
        q: "Koľko času to zaberie?",
        a: "Jedna lekcia trvá asi päť minút: vyberte si ľubovoľnú hru alebo sa držte denného plánu. Keď budete mať chuť, hrajte dlhšie.",
      },
      {
        q: "Je to naozaj podložené vedou?",
        a: "Hry vychádzajú z klasických úloh kognitívnej psychológie: Stroopovho testu, Schulteho tabuliek, cvičení na reakčný čas a pracovnú pamäť. Brainura je aplikácia na tréning a zábavu, nie zdravotnícka pomôcka, a netvrdíme, že by odhaľovala, liečila alebo predchádzala akejkoľvek chorobe.",
      },
      {
        q: "Koľko aplikácia stojí?",
        a: "Inštalácia je zadarmo. 13 hier je zadarmo a zadarmo zostane. Ostatné patria k Premium, predplatnému, ktoré si na Androide môžete kúpiť mesačne alebo ročne. Ceny sa líšia podľa krajiny a zobrazia sa v obchode (v USA napríklad 5,99 USD mesačne alebo 21,99 USD ročne). Aplikácia pre iPhone je zatiaľ zadarmo.",
      },
      {
        q: "Potrebujem účet?",
        a: "Nie. Žiadna registrácia: otvorte aplikáciu a začnite. Väčšina hier funguje offline; pre Arénu a niekoľko ďalších funkcií potrebujete internet.",
      },
      {
        q: "Synchronizuje sa pokrok medzi iPhonom a Androidom?",
        a: "Zatiaľ nie. Brainura nemá účty, takže pokrok zostáva v zariadení, na ktorom vznikol. Predplatné sa kupuje cez Apple alebo Google, takže nákup na jednej platforme sa na druhú automaticky neprenesie.",
      },
      {
        q: "Pre koho je aplikácia určená?",
        a: "Pre každého, kto hľadá krátky každodenný tréning mozgu. Náročnosť siaha od ľahkej po veľmi ťažkú: svoju úroveň nájdu začiatočníci aj milovníci hlavolamov.",
      },
      {
        q: "Čo je rozšírenie pre Chrome?",
        a: "Bezplatné rozšírenie so 6 hrami na krátku prestávku pre mozog počas práce. Nainštalujete ho z Internetového obchodu Chrome tlačidlom vyššie.",
      },
    ],
  },
  cta: {
    title: "Začnite svoju prvú päťminútovú lekciu ešte dnes",
    body: "Inštalácia je zadarmo. 13 hier je zadarmo a zadarmo zostane.",
    play: "Teraz na Google Play",
    apple: "Stiahnuť v App Store",
    chrome: "Pridať rozšírenie pre Chrome",
    help: "Potrebujete pomoc? {link}.",
    helpLink: "Napíšte nám",
  },
  catalog: {
    title: "Testy, hry a články",
    lead: "Vyskúšajte tréning mozgu priamo v prehliadači a uvidíte, ako funguje.",
  },
};

const HR: Landing = {
  meta: {
    title: "Brainura – Vježbajte mozak 5 minuta dnevno",
    description:
      "Vježbajte mozak pet minuta dnevno: 28 kratkih logičkih igara za pamćenje, pažnju, brzinu razmišljanja i logiku. 41 jezik, dnevni plan, nizovi, bez oglasa.",
  },
  badge: "28 logičkih igara · Bez oglasa",
  h1: { before: "Vježbajte mozak ", nowrap: "5 minuta", accent: " dnevno", after: "." },
  lead:
    "Brainura je zbirka kratkih logičkih igara koje vježbaju pamćenje, pažnju, brzinu i logiku. Igrajte sami ili izazovite prijatelje, držite se dnevnog plana i pratite kako vaš niz raste. Bez oglasa.",
  stores: {
    playTop: "Nabavite na",
    playName: "Google Play",
    appleTop: "Preuzmite na",
    appleName: "App Store",
    chromeTop: "Dodaj u Chrome",
    chromeName: "Proširenje za Chrome",
    note: "Besplatna instalacija · 13 igara je besplatno i ostat će besplatno",
  },
  areas: ["Pamćenje", "Pažnja", "Brzina razmišljanja", "Logika", "Emocionalna inteligencija"],
  screenshots: {
    title: "Kako izgleda",
    lead: "Pogled u aplikaciju za Android: dnevni trening, Arena, katalog igara i nagrade.",
    shots: [
      { src: "/screenshots/hr/1_hero.jpg", caption: "Vaš dnevni petominutni trening" },
      { src: "/screenshots/hr/2_catalog.jpg", caption: "28 igara, za svaku vještinu po jedna" },
      { src: "/screenshots/hr/3_arena.jpg", caption: "Dvoboji uživo s prijateljima" },
      { src: "/screenshots/hr/4_reward.jpg", caption: "Skupljajte XP i otključavajte postignuća" },
    ],
  },
  features: {
    title: "Što ćete pronaći",
    accent: "u aplikaciji",
    lead:
      "Kratke igre temeljene na klasičnim zadacima kognitivne psihologije, razvrstane prema vještini koju vježbaju: pamćenje, pažnja, brzina razmišljanja, logika i emocionalna inteligencija.",
    items: [
      {
        icon: "brain",
        title: "28 logičkih igara",
        body:
          "Stroopov test, Schulteove tablice, Matrica pamćenja, sudoku, anagrami, Pogodi emociju i mnoge druge. Svaka igra vježba pamćenje, pažnju, brzinu, logiku ili emocionalnu inteligenciju. 13 igara je besplatno i ostat će besplatno, ostale su dio Premiuma.",
      },
      {
        icon: "timer",
        title: "Petominutni dnevni plan",
        body: "Kratke lekcije, plan za svaki dan i podsjetnici u vrijeme koje odaberete. Gradite niz, a da ne žrtvujete večer.",
      },
      {
        icon: "users",
        title: "Dvoboji s prijateljima",
        body:
          "U dnevnom izazovu Arene svi rješavaju isti zadatak; u dvoboju uživo igrate izravno protiv prijatelja. Dostupno na Androidu.",
      },
      {
        icon: "target",
        title: "Težina koja se prilagođava",
        body:
          "Većina igara ima do 80 razina. Kad ide dobro, razina raste; kad ne ide, pada: dovoljno izazovno da vam ne bude dosadno, a bez slijepih ulica.",
      },
      {
        icon: "trophy",
        title: "Nizovi, XP i postignuća",
        body: "Više od 100 postignuća, dnevni nizovi i bodovi iskustva čine vašu redovitost vidljivom.",
      },
      {
        icon: "shield",
        title: "Bez oglasa, 41 jezik",
        body:
          "Između igara nema oglasa. Aplikacija je dostupna na 41 jeziku, od engleskog i španjolskog do finskog, hindskog i tajlandskog.",
      },
    ],
  },
  faq: {
    title: "Česta pitanja",
    lead: "Kratki odgovori. Ako nešto nedostaje, pogledajte {support}.",
    supportLink: "stranicu podrške",
    items: [
      {
        q: "Koliko vremena treba?",
        a: "Jedna lekcija traje oko pet minuta: odaberite bilo koju igru ili se držite dnevnog plana. Kad vam se igra, igrajte dulje.",
      },
      {
        q: "Je li to stvarno utemeljeno na znanosti?",
        a: "Igre se temelje na klasičnim zadacima kognitivne psihologije: Stroopovu testu, Schulteovim tablicama, vježbama vremena reakcije i radnog pamćenja. Brainura je aplikacija za vježbu i zabavu, a ne medicinsko pomagalo, i ne tvrdimo da otkriva, liječi ili sprječava bilo koju bolest.",
      },
      {
        q: "Koliko aplikacija stoji?",
        a: "Instalacija je besplatna. 13 igara je besplatno i ostat će besplatno. Ostale su dio Premiuma, pretplate koju na Androidu možete kupiti mjesečno ili godišnje. Cijene se razlikuju po zemlji i prikazuju se u trgovini (u SAD-u npr. 5,99 USD mjesečno ili 21,99 USD godišnje). Aplikacija za iPhone zasad je besplatna.",
      },
      {
        q: "Trebam li račun?",
        a: "Ne. Bez registracije: otvorite aplikaciju i počnite. Većina igara radi bez interneta; za Arenu i nekoliko drugih funkcija potreban je internet.",
      },
      {
        q: "Sinkronizira li se napredak između iPhonea i Androida?",
        a: "Zasad ne. Brainura nema račune, pa napredak ostaje na uređaju na kojem je nastao. Pretplata se kupuje preko Applea ili Googlea, pa se kupnja na jednoj platformi ne prenosi automatski na drugu.",
      },
      {
        q: "Kome je aplikacija namijenjena?",
        a: "Svakome tko traži kratak svakodnevni trening mozga. Težina ide od lagane do vrlo teške: svoju razinu pronaći će i početnici i ljubitelji zagonetki.",
      },
      {
        q: "Što je proširenje za Chrome?",
        a: "Besplatno proširenje sa 6 igara za kratku pauzu za mozak tijekom rada. Instalirate ga iz Chrome web-trgovine gumbom iznad.",
      },
    ],
  },
  cta: {
    title: "Započnite svoju prvu petominutnu lekciju već danas",
    body: "Instalacija je besplatna. 13 igara je besplatno i ostat će besplatno.",
    play: "Nabavite na Google Playu",
    apple: "Preuzmite na App Storeu",
    chrome: "Dodaj proširenje za Chrome",
    help: "Trebate pomoć? {link}.",
    helpLink: "Pišite nam",
  },
  catalog: {
    title: "Testovi, igre i članci",
    lead: "Isprobajte trening mozga izravno u pregledniku i pogledajte kako radi.",
  },
};

const BG: Landing = {
  meta: {
    title: "Brainura – Тренирайте мозъка си 5 минути на ден",
    description:
      "Тренирайте мозъка си пет минути на ден: 28 кратки логически игри за памет, внимание, бързина на мисленето и логика. 41 езика, дневен план, серии, без реклами.",
  },
  badge: "28 логически игри · Без реклами",
  h1: { before: "Тренирайте мозъка си ", nowrap: "5 минути", accent: " на ден", after: "." },
  lead:
    "Brainura е сборник от кратки логически игри, които тренират паметта, вниманието, бързината и логиката. Играйте сами или предизвикайте приятели, следвайте дневния план и гледайте как расте серията ви. Без реклами.",
  stores: {
    playTop: "Изтеглете от",
    playName: "Google Play",
    appleTop: "Изтеглете от",
    appleName: "App Store",
    chromeTop: "Добавяне към Chrome",
    chromeName: "Разширение за Chrome",
    note: "Безплатна инсталация · 13 игри са безплатни и ще останат безплатни",
  },
  areas: ["Памет", "Внимание", "Бързина на мисленето", "Логика", "Емоционална интелигентност"],
  screenshots: {
    title: "Как изглежда",
    lead: "Поглед в приложението за Android: дневна тренировка, Арена, каталог с игри и награди.",
    shots: [
      { src: "/screenshots/bg/1_hero.jpg", caption: "Вашата дневна петминутна тренировка" },
      { src: "/screenshots/bg/2_catalog.jpg", caption: "28 игри, за всяко умение по една" },
      { src: "/screenshots/bg/3_arena.jpg", caption: "Двубои на живо с приятели" },
      { src: "/screenshots/bg/4_reward.jpg", caption: "Трупайте XP и отключвайте постижения" },
    ],
  },
  features: {
    title: "Какво ще намерите",
    accent: "в приложението",
    lead:
      "Кратки игри по класически задачи от когнитивната психология, подредени според умението, което тренират: памет, внимание, бързина на мисленето, логика и емоционална интелигентност.",
    items: [
      {
        icon: "brain",
        title: "28 логически игри",
        body:
          "Тест на Струп, таблици на Шулте, Матрица на паметта, судоку, анаграми, Познай емоцията и много други. Всяка игра тренира памет, внимание, бързина, логика или емоционална интелигентност. 13 игри са безплатни и ще останат безплатни, останалите са част от Premium.",
      },
      {
        icon: "timer",
        title: "Петминутен дневен план",
        body: "Кратки уроци, план за всеки ден и напомняния в час по ваш избор. Трупате серия, без да жертвате вечерта си.",
      },
      {
        icon: "users",
        title: "Двубои с приятели",
        body:
          "В дневното предизвикателство на Арената всички решават една и съща задача; в двубоя на живо играете направо срещу приятел. Достъпно за Android.",
      },
      {
        icon: "target",
        title: "Трудност, която се нагажда",
        body:
          "Повечето игри имат до 80 нива. Когато върви добре, нивото се вдига; когато не върви, слиза: достатъчно трудно, за да не скучаете, и без задънени улици.",
      },
      {
        icon: "trophy",
        title: "Серии, XP и постижения",
        body: "Над 100 постижения, дневни серии и точки опит правят редовността ви видима.",
      },
      {
        icon: "shield",
        title: "Без реклами, 41 езика",
        body:
          "Между игрите няма реклами. Приложението е достъпно на 41 езика, от английски и испански до фински, хинди и тайландски.",
      },
    ],
  },
  faq: {
    title: "Често задавани въпроси",
    lead: "Кратки отговори. Ако нещо липсва, вижте {support}.",
    supportLink: "страницата за поддръжка",
    items: [
      {
        q: "Колко време отнема?",
        a: "Един урок трае около пет минути: изберете която и да е игра или следвайте дневния план. Когато ви се играе, играйте по-дълго.",
      },
      {
        q: "Наистина ли е основано на науката?",
        a: "Игрите се основават на класически задачи от когнитивната психология: теста на Струп, таблиците на Шулте, упражнения за време за реакция и работна памет. Brainura е приложение за упражнения и забавление, а не медицинско изделие, и не твърдим, че открива, лекува или предотвратява каквото и да е заболяване.",
      },
      {
        q: "Колко струва приложението?",
        a: "Инсталацията е безплатна. 13 игри са безплатни и ще останат безплатни. Останалите са част от Premium, абонамент, който на Android може да се купи месечно или годишно. Цените се различават по държави и се показват в магазина (в САЩ например 5,99 USD на месец или 21,99 USD на година). Приложението за iPhone засега е безплатно.",
      },
      {
        q: "Трябва ли ми акаунт?",
        a: "Не. Без регистрация: отваряте приложението и започвате. Повечето игри работят без интернет; за Арената и няколко други функции е нужен интернет.",
      },
      {
        q: "Синхронизира ли се напредъкът между iPhone и Android?",
        a: "Засега не. Brainura няма акаунти, затова напредъкът остава на устройството, на което е постигнат. Абонаментът се купува чрез Apple или Google, така че покупка на едната платформа не се прехвърля автоматично на другата.",
      },
      {
        q: "За кого е приложението?",
        a: "За всеки, който търси кратка ежедневна тренировка за мозъка. Трудността е от лесна до много трудна: своето ниво ще намерят и начинаещите, и любителите на загадки.",
      },
      {
        q: "Какво е разширението за Chrome?",
        a: "Безплатно разширение с 6 игри за кратка почивка за мозъка по време на работа. Инсталира се от уеб магазина на Chrome с бутона по-горе.",
      },
    ],
  },
  cta: {
    title: "Започнете първия си петминутен урок още днес",
    body: "Инсталацията е безплатна. 13 игри са безплатни и ще останат безплатни.",
    play: "Изтеглете от Google Play",
    apple: "Изтеглете от App Store",
    chrome: "Добавете разширението за Chrome",
    help: "Нужна ви е помощ? {link}.",
    helpLink: "Пишете ни",
  },
  catalog: {
    title: "Тестове, игри и статии",
    lead: "Опитайте тренировката за мозъка направо в браузъра и вижте как работи.",
  },
};
// tg: 18.12.2026 — таджикский, «шумо». Своих скриншотов стора нет (Play `tg` не принимает) — английский набор.
const TG: Landing = {
  meta: {
    title: "Brainura – Рӯзе 5 дақиқа мағзатонро машқ диҳед",
    description:
      "Рӯзе панҷ дақиқа мағзатонро машқ диҳед: 28 бозии кӯтоҳи мантиқӣ барои хотира, диққат, суръати тафаккур ва мантиқ. Зиёда аз 40 забон, нақшаи рӯзона, силсилаҳо, бе реклама.",
  },
  badge: "28 бозии мантиқӣ · Бе реклама",
  h1: { before: "Мағзатонро рӯзе ", nowrap: "5 дақиқа", accent: " машқ диҳед", after: "." },
  lead:
    "Brainura маҷмӯаи бозиҳои кӯтоҳи мантиқӣ аст, ки хотира, диққат, суръат ва мантиқро машқ медиҳанд. Танҳо бозӣ кунед ё дӯстонро ба мусобиқа даъват кунед, аз рӯи нақшаи рӯзона пеш равед ва бубинед, ки силсилаи шумо чӣ тавр дароз мешавад. Бе реклама.",
  stores: {
    playTop: "Боргирӣ аз",
    playName: "Google Play",
    appleTop: "Боргирӣ аз",
    appleName: "App Store",
    chromeTop: "Ба Chrome илова кардан",
    chromeName: "Васеъкунии Chrome",
    note: "Насб ройгон аст · 13 бозӣ ройгон аст ва ройгон мемонад",
  },
  areas: ["Хотира", "Диққат", "Суръати тафаккур", "Мантиқ", "Зеҳни эмотсионалӣ"],
  screenshots: {
    title: "Чӣ гуна менамояд",
    lead: "Назаре ба барнома барои Android: машғулияти рӯзона, Арена, феҳристи бозиҳо ва мукофотҳо.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Машғулияти панҷдақиқаинаи рӯзонаи шумо" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 бозӣ — барои ҳар малака" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Мусобиқаи зинда бо дӯстон" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP ҷамъ кунед ва дастовардҳо кушоед" },
    ],
  },
  features: {
    title: "Чӣ меёбед",
    accent: "дар барнома",
    lead:
      "Бозиҳои кӯтоҳ аз рӯи супоришҳои классикии психологияи когнитивӣ, ки аз рӯи малакаашон ҷудо шудаанд: хотира, диққат, суръати тафаккур, мантиқ ва зеҳни эмотсионалӣ.",
    items: [
      {
        icon: "brain",
        title: "28 бозии мантиқӣ",
        body:
          "Тести Струп, ҷадвалҳои Шулте, Матритсаи зеҳн, судоку, анаграммаҳо, «Эҳсосро ёбед» ва бисёр дигар. Ҳар бозӣ хотира, диққат, суръат, мантиқ ё зеҳни эмотсионалиро машқ медиҳад. 13 бозӣ ройгон аст ва ройгон мемонад, боқимонда ба Premium дохил мешаванд.",
      },
      {
        icon: "timer",
        title: "Нақшаи рӯзонаи панҷдақиқаина",
        body: "Машғулиятҳои кӯтоҳ, нақша барои ҳар рӯз ва ёдоварӣ дар соате, ки худатон интихоб мекунед. Силсила ҷамъ мешавад, вале шоматон аз даст намеравад.",
      },
      {
        icon: "users",
        title: "Мусобиқа бо дӯстон",
        body:
          "Дар Санҷиши рӯзи Арена ҳама як супоришро ҳал мекунанд; дар мусобиқаи зинда шумо бевосита бо дӯстатон бозӣ мекунед. Барои Android дастрас аст.",
      },
      {
        icon: "target",
        title: "Душворие, ки мутобиқ мешавад",
        body:
          "Аксари бозиҳо то 80 сатҳ доранд. Вақте ки хуб меравад, сатҳ боло мешавад; вақте ки намеравад, поён мефарояд: ба қадри кофӣ душвор, то дилгир нашавед, ва бе бунбаст.",
      },
      {
        icon: "trophy",
        title: "Силсилаҳо, XP ва дастовардҳо",
        body: "Зиёда аз 100 дастовард, силсилаҳои рӯзона ва холҳои таҷриба мунтазамии шуморо намоён мекунанд.",
      },
      {
        icon: "shield",
        title: "Бе реклама, зиёда аз 40 забон",
        body:
          "Байни бозиҳо реклама нест. Барнома ба зиёда аз 40 забон, аз ҷумла тоҷикӣ, русӣ ва англисӣ, дастрас аст.",
      },
    ],
  },
  faq: {
    title: "Саволҳои маъмул",
    lead: "Ҷавобҳои кӯтоҳ. Агар чизе намерасад, ба {support} нигаред.",
    supportLink: "саҳифаи дастгирӣ",
    items: [
      {
        q: "Чӣ қадар вақт мегирад?",
        a: "Як машғулият тақрибан панҷ дақиқа давом мекунад: ҳар бозиеро интихоб кунед ё аз рӯи нақшаи рӯзона пеш равед. Агар хоҳед, бештар бозӣ кунед.",
      },
      {
        q: "Оё ин воқеан ба илм асос ёфтааст?",
        a: "Бозиҳо ба супоришҳои классикии психологияи когнитивӣ асос ёфтаанд: тести Струп, ҷадвалҳои Шулте, машқҳо барои вақти вокуниш ва хотираи корӣ. Brainura барномаи машқ ва вақтхушӣ аст, на асбоби тиббӣ, ва мо намегӯем, ки он ягон бемориро муайян, табобат ё пешгирӣ мекунад.",
      },
      {
        q: "Барнома чанд пул меистад?",
        a: "Насб ройгон аст. 13 бозӣ ройгон аст ва ройгон мемонад. Боқимонда ба Premium дохил мешаванд — обунае, ки дар Android моҳона ё солона харидан мумкин аст. Нархҳо аз рӯи кишвар фарқ мекунанд ва дар мағоза нишон дода мешаванд (масалан, дар ИМА 5,99 USD дар як моҳ ё 21,99 USD дар як сол). Барномаи iPhone ҳоло ройгон аст.",
      },
      {
        q: "Оё ба ман аккаунт лозим аст?",
        a: "Не. Бе бақайдгирӣ: барномаро мекушоед ва оғоз мекунед. Аксари бозиҳо бе интернет кор мекунанд; барои Арена ва чанд функсияи дигар интернет лозим аст.",
      },
      {
        q: "Оё пешрафт байни iPhone ва Android ҳамоҳанг мешавад?",
        a: "Ҳоло не. Brainura аккаунт надорад, бинобар ин пешрафт дар ҳамон дастгоҳе мемонад, ки дар он ба даст омадааст. Обуна тавассути Apple ё Google харида мешавад, бинобар ин харид дар як платформа ба дигараш худкор намегузарад.",
      },
      {
        q: "Барнома барои кист?",
        a: "Барои ҳар касе, ки машқи кӯтоҳи ҳаррӯзаи мағзро меҷӯяд. Душворӣ аз осон то хеле душвор аст: ҳам навомӯзон ва ҳам дӯстдорони муаммо сатҳи худро меёбанд.",
      },
      {
        q: "Васеъкунии Chrome чист?",
        a: "Васеъкунии ройгон бо 6 бозӣ барои истироҳати кӯтоҳи мағз ҳангоми кор. Онро бо тугмаи болоӣ аз мағозаи вебии Chrome насб кардан мумкин аст.",
      },
    ],
  },
  cta: {
    title: "Аввалин машғулияти панҷдақиқаинаи худро имрӯз оғоз кунед",
    body: "Насб ройгон аст. 13 бозӣ ройгон аст ва ройгон мемонад.",
    play: "Аз Google Play боргирӣ кунед",
    apple: "Аз App Store боргирӣ кунед",
    chrome: "Васеъкунии Chrome-ро илова кунед",
    help: "Кӯмак лозим аст? {link}.",
    helpLink: "Ба мо нависед",
  },
  catalog: {
    title: "Тестҳо, бозиҳо ва мақолаҳо",
    lead: "Машқи мағзро бевосита дар браузер санҷед ва бубинед, ки чӣ тавр кор мекунад.",
  },
};

const SR: Landing = {
  meta: {
    title: "Brainura – Тренирајте мозак 5 минута дневно",
    description:
      "Тренирајте мозак пет минута дневно: 28 кратких игара за памћење, пажњу, брзину размишљања и логику. 41 језик, дневни план, низови, без реклама.",
  },
  badge: "28 игара за мозак · Без реклама",
  h1: { before: "Тренирајте мозак ", nowrap: "5 минута", accent: " дневно", after: "." },
  lead:
    "Brainura је збирка кратких игара за мозак које тренирају памћење, пажњу, брзину и логику. Играјте сами или изазовите пријатеље, пратите дневни план и гледајте како расте ваш низ. Без реклама.",
  stores: {
    playTop: "Преузмите на",
    playName: "Google Play",
    appleTop: "Преузмите у",
    appleName: "App Store",
    chromeTop: "Додај у Chrome",
    chromeName: "Проширење за Chrome",
    note: "Бесплатна инсталација · 13 игара је бесплатно и остаће бесплатно",
  },
  areas: ["Памћење", "Пажња", "Брзина размишљања", "Логика", "Емоционална интелигенција"],
  screenshots: {
    title: "Како изгледа",
    lead: "Поглед у апликацију за Android: дневни тренинг, Арена, каталог игара и награде.",
    shots: [
      { src: "/screenshots/sr/1_hero.jpg", caption: "Ваш дневни петоминутни тренинг" },
      { src: "/screenshots/sr/2_catalog.jpg", caption: "28 игара, за сваку вештину по нешто" },
      { src: "/screenshots/sr/3_arena.jpg", caption: "Двобоји уживо са пријатељима" },
      { src: "/screenshots/sr/4_reward.jpg", caption: "Скупљајте XP и откључавајте достигнућа" },
    ],
  },
  features: {
    title: "Шта ћете наћи",
    accent: "у апликацији",
    lead:
      "Кратке игре по класичним задацима когнитивне психологије, сложене према вештини коју тренирају: памћење, пажња, брзина размишљања, логика и емоционална интелигенција.",
    items: [
      {
        icon: "brain",
        title: "28 игара за мозак",
        body:
          "Струпов тест, Шултеове таблице, Матрица памћења, судоку, анаграми, Погоди емоцију и многе друге. Свака игра тренира памћење, пажњу, брзину, логику или емоционалну интелигенцију. 13 игара је бесплатно и остаће бесплатно, остале су део Premium-а.",
      },
      {
        icon: "timer",
        title: "Петоминутни дневни план",
        body: "Кратке лекције, план за сваки дан и подсетници у време које изаберете. Градите низ, а да не жртвујете вече.",
      },
      {
        icon: "users",
        title: "Двобоји са пријатељима",
        body:
          "У дневном изазову Арене сви решавају исти задатак; у двобоју уживо играте директно против пријатеља. Доступно за Android.",
      },
      {
        icon: "target",
        title: "Тежина која се прилагођава",
        body:
          "Већина игара има до 80 нивоа. Кад иде добро, ниво расте; кад не иде, спушта се: довољно тешко да вам не буде досадно, и без ћорсокака.",
      },
      {
        icon: "trophy",
        title: "Низови, XP и достигнућа",
        body: "Преко 100 достигнућа, дневни низови и поени искуства чине вашу редовност видљивом.",
      },
      {
        icon: "shield",
        title: "Без реклама, 41 језик",
        body:
          "Између игара нема реклама. Апликација је доступна на 41 језику, од енглеског и шпанског до финског, хиндија и тајландског.",
      },
    ],
  },
  faq: {
    title: "Честа питања",
    lead: "Кратки одговори. Ако нешто недостаје, погледајте {support}.",
    supportLink: "страницу подршке",
    items: [
      {
        q: "Колико времена је потребно?",
        a: "Једна лекција траје око пет минута: изаберите било коју игру или пратите дневни план. Кад вам се игра, играјте дуже.",
      },
      {
        q: "Да ли је заиста засновано на науци?",
        a: "Игре се заснивају на класичним задацима когнитивне психологије: Струповом тесту, Шултеовим таблицама, вежбама за време реакције и радну меморију. Brainura је апликација за вежбање и забаву, а не медицинско средство, и не тврдимо да открива, лечи или спречава било коју болест.",
      },
      {
        q: "Колико кошта апликација?",
        a: "Инсталација је бесплатна. 13 игара је бесплатно и остаће бесплатно. Остале су део Premium-а, претплате која се на Android-у може купити месечно или годишње. Цене се разликују по земљама и приказују се у продавници (у САД, на пример, 5,99 USD месечно или 21,99 USD годишње). Апликација за iPhone је за сада бесплатна.",
      },
      {
        q: "Да ли ми треба налог?",
        a: "Не. Без регистрације: отворите апликацију и почнете. Већина игара ради без интернета; за Арену и неколико других функција потребан је интернет.",
      },
      {
        q: "Да ли се напредак синхронизује између iPhone-а и Android-а?",
        a: "За сада не. Brainura нема налоге, па напредак остаје на уређају на ком је остварен. Претплата се купује преко Apple-а или Google-а, тако да се куповина на једној платформи не преноси аутоматски на другу.",
      },
      {
        q: "За кога је апликација?",
        a: "За свакога ко тражи кратак свакодневни тренинг за мозак. Тежина иде од лаке до веома тешке: свој ниво наћи ће и почетници и љубитељи загонетки.",
      },
      {
        q: "Шта је проширење за Chrome?",
        a: "Бесплатно проширење са 6 игара за кратку паузу за мозак током рада. Инсталира се из Chrome веб-продавнице дугметом изнад.",
      },
    ],
  },
  cta: {
    title: "Почните своју прву петоминутну лекцију већ данас",
    body: "Инсталација је бесплатна. 13 игара је бесплатно и остаће бесплатно.",
    play: "Преузмите на Google Play",
    apple: "Преузмите у App Store-у",
    chrome: "Додајте проширење за Chrome",
    help: "Треба вам помоћ? {link}.",
    helpLink: "Пишите нам",
  },
  catalog: {
    title: "Тестови, игре и чланци",
    lead: "Пробајте тренинг за мозак директно у прегледачу и погледајте како ради.",
  },
};
const SL: Landing = {
  meta: {
    title: "Brainura – Treniraj možgane 5 minut na dan",
    description:
      "Treniraj možgane pet minut na dan: 28 kratkih iger za spomin, pozornost, hitrost razmišljanja in logiko. 41 jezikov, dnevni načrt, nizi, brez oglasov.",
  },
  badge: "28 miselnih iger · Brez oglasov",
  h1: { before: "Treniraj možgane ", nowrap: "5 minut", accent: " na dan", after: "." },
  lead:
    "Brainura je zbirka kratkih miselnih iger, ki trenirajo spomin, pozornost, hitrost in logiko. Igraj samostojno ali izzovi prijatelje, sledi dnevnemu načrtu in opazuj, kako raste tvoj niz. Brez oglasov.",
  stores: {
    playTop: "Prenesi z",
    playName: "Google Play",
    appleTop: "Prenesi iz",
    appleName: "App Store",
    chromeTop: "Dodaj v Chrome",
    chromeName: "Razširitev za Chrome",
    note: "Brezplačna namestitev · 13 iger je brezplačnih in bodo ostale brezplačne",
  },
  areas: ["Spomin", "Pozornost", "Hitrost razmišljanja", "Logika", "Čustvena inteligenca"],
  screenshots: {
    title: "Kako je videti",
    lead: "Pogled v aplikacijo za Android: dnevni trening, Arena, katalog iger in nagrade.",
    shots: [
      { src: "/screenshots/sl/1_hero.jpg", caption: "Tvoj dnevni petminutni trening" },
      { src: "/screenshots/sl/2_catalog.jpg", caption: "28 iger, za vsako veščino nekaj" },
      { src: "/screenshots/sl/3_arena.jpg", caption: "Dvoboji v živo s prijatelji" },
      { src: "/screenshots/sl/4_reward.jpg", caption: "Zbiraj XP in odklepaj dosežke" },
    ],
  },
  features: {
    title: "Kaj najdeš",
    accent: "v aplikaciji",
    lead:
      "Kratke igre po klasičnih nalogah kognitivne psihologije, razvrščene po veščini, ki jo trenirajo: spomin, pozornost, hitrost razmišljanja, logika in čustvena inteligenca.",
    items: [
      {
        icon: "brain",
        title: "28 miselnih iger",
        body:
          "Stroopov test, Schultejeve tabele, Miselna matrika, sudoku, anagrami, Ugani čustvo in še veliko drugih. Vsaka igra trenira spomin, pozornost, hitrost, logiko ali čustveno inteligenco. 13 iger je brezplačnih in bodo ostale brezplačne, druge so del paketa Premium.",
      },
      {
        icon: "timer",
        title: "Petminutni dnevni načrt",
        body: "Kratke lekcije, načrt za vsak dan in opomniki ob uri, ki jo izbereš. Gradi niz brez žrtvovanja večerov.",
      },
      {
        icon: "users",
        title: "Dvoboji s prijatelji",
        body:
          "V dnevnem izzivu Arene vsi rešujejo isto nalogo; v dvoboju v živo igraš neposredno proti prijatelju. Na voljo za Android.",
      },
      {
        icon: "target",
        title: "Težavnost, ki se prilagaja",
        body:
          "Večina iger ima do 80 ravni. Ko gre dobro, raven raste; ko ne gre, se spusti: dovolj težko, da ni dolgčas, in brez slepih ulic.",
      },
      {
        icon: "trophy",
        title: "Nizi, XP in dosežki",
        body: "Več kot 100 dosežkov, dnevni nizi in točke izkušenj naredijo tvojo rednost vidno.",
      },
      {
        icon: "shield",
        title: "Brez oglasov, 41 jezikov",
        body:
          "Med igrami ni oglasov. Aplikacija je na voljo v 41 jezikih, od angleščine in španščine do finščine, hindijščine in tajščine.",
      },
    ],
  },
  faq: {
    title: "Pogosta vprašanja",
    lead: "Kratki odgovori. Če kaj manjka, poglej {support}.",
    supportLink: "stran s podporo",
    items: [
      {
        q: "Koliko časa potrebujem?",
        a: "Ena lekcija traja približno pet minut: izberi katero koli igro ali sledi dnevnemu načrtu. Ko ti je do igranja, igraj dlje.",
      },
      {
        q: "Ali res temelji na znanosti?",
        a: "Igre temeljijo na klasičnih nalogah kognitivne psihologije: Stroopovem testu, Schultejevih tabelah, vajah za reakcijski čas in delovni spomin. Brainura je aplikacija za vadbo in zabavo, ne medicinski pripomoček, in ne trdimo, da odkriva, zdravi ali preprečuje katero koli bolezen.",
      },
      {
        q: "Koliko stane aplikacija?",
        a: "Namestitev je brezplačna. 13 iger je brezplačnih in bodo ostale brezplačne. Druge so del paketa Premium, naročnine, ki jo na Androidu lahko kupiš mesečno ali letno. Cene se razlikujejo po državah in so prikazane v trgovini (v ZDA na primer 5,99 USD na mesec ali 21,99 USD na leto). Aplikacija za iPhone je za zdaj brezplačna.",
      },
      {
        q: "Ali potrebujem račun?",
        a: "Ne. Brez registracije: odpri aplikacijo in začni. Večina iger deluje brez interneta; za Areno in nekaj drugih funkcij potrebuješ internet.",
      },
      {
        q: "Ali se napredek sinhronizira med iPhonom in Androidom?",
        a: "Za zdaj ne. Brainura nima računov, zato napredek ostane v napravi, kjer je nastal. Naročnina se kupi prek Appla ali Googla, zato se nakup na eni platformi ne prenese samodejno na drugo.",
      },
      {
        q: "Za koga je aplikacija?",
        a: "Za vsakogar, ki išče kratek vsakodnevni trening za možgane. Težavnost sega od lahke do zelo težke: svojo raven bodo našli začetniki in ljubitelji ugank.",
      },
      {
        q: "Kaj je razširitev za Chrome?",
        a: "Brezplačna razširitev s 6 igrami za kratek odmor za možgane med delom. Namestiš jo iz spletne trgovine Chrome z gumbom zgoraj.",
      },
    ],
  },
  cta: {
    title: "Začni svojo prvo petminutno lekcijo že danes",
    body: "Namestitev je brezplačna. 13 iger je brezplačnih in bodo ostale brezplačne.",
    play: "Prenesi z Google Play",
    apple: "Prenesi iz trgovine App Store",
    chrome: "Dodaj razširitev za Chrome",
    help: "Potrebuješ pomoč? {link}.",
    helpLink: "Piši nam",
  },
  catalog: {
    title: "Testi, igre in članki",
    lead: "Preizkusi trening za možgane kar v brskalniku in poglej, kako deluje.",
  },
};
const LT: Landing = {
  meta: {
    title: "Brainura – smegenų treniruotė 5 minutes per dieną",
    description:
      "Treniruokite smegenis penkias minutes per dieną: 28 trumpi žaidimai atminčiai, dėmesiui, mąstymo greičiui ir logikai. 41 kalba, dienos planas, serijos, be reklamų.",
  },
  badge: "28 loginiai žaidimai · Be reklamų",
  h1: { before: "Treniruokite smegenis ", nowrap: "5 minutes", accent: " per dieną", after: "." },
  lead:
    "Brainura – tai trumpų loginių žaidimų rinkinys atminčiai, dėmesiui, greičiui ir logikai lavinti. Žaiskite savarankiškai arba meskite iššūkį draugams, sekite dienos planą ir stebėkite, kaip auga jūsų serija. Be reklamų.",
  stores: {
    playTop: "Gaukite",
    playName: "Google Play",
    appleTop: "Atsisiųskite iš",
    appleName: "App Store",
    chromeTop: "Pridėti prie Chrome",
    chromeName: "Chrome plėtinys",
    note: "Įdiegti nemokama · 13 žaidimų nemokami ir tokie liks",
  },
  areas: ["Atmintis", "Dėmesys", "Mąstymo greitis", "Logika", "Emocinis intelektas"],
  screenshots: {
    title: "Kaip tai atrodo",
    lead: "Žvilgsnis į „Android“ programėlę: dienos treniruotė, Arena, žaidimų katalogas ir apdovanojimai.",
    shots: [
      { src: "/screenshots/lt/1_hero.jpg", caption: "Jūsų kasdienė penkių minučių treniruotė" },
      { src: "/screenshots/lt/2_catalog.jpg", caption: "28 žaidimai – kiekvienam įgūdžiui" },
      { src: "/screenshots/lt/3_arena.jpg", caption: "Gyvos dvikovos su draugais" },
      { src: "/screenshots/lt/4_reward.jpg", caption: "Rinkite XP ir atrakinkite pasiekimus" },
    ],
  },
  features: {
    title: "Ką rasite",
    accent: "programėlėje",
    lead:
      "Trumpi žaidimai pagal klasikines kognityvinės psichologijos užduotis, suskirstyti pagal lavinamą įgūdį: atmintis, dėmesys, mąstymo greitis, logika ir emocinis intelektas.",
    items: [
      {
        icon: "brain",
        title: "28 loginiai žaidimai",
        body:
          "Stroopo testas, Šultės lentelės, Atminties matrica, sudoku, anagramos, Atspėk emociją ir daug kitų. Kiekvienas žaidimas lavina atmintį, dėmesį, greitį, logiką arba emocinį intelektą. 13 žaidimų nemokami ir tokie liks, kiti priklauso Premium paketui.",
      },
      {
        icon: "timer",
        title: "Penkių minučių dienos planas",
        body: "Trumpos pamokos, planas kiekvienai dienai ir priminimai jūsų pasirinktu laiku. Kurkite seriją ir neaukokite tam vakarų.",
      },
      {
        icon: "users",
        title: "Dvikovos su draugais",
        body:
          "Arenos dienos iššūkyje visi sprendžia tą pačią užduotį; gyvoje dvikovoje žaidžiate tiesiogiai prieš draugą. Prieinama „Android“.",
      },
      {
        icon: "target",
        title: "Prisitaikantis sunkumas",
        body:
          "Dauguma žaidimų turi iki 80 lygių. Kai sekasi, lygis kyla; kai nesiseka, nusileidžia: pakankamai sunku, kad nebūtų nuobodu, ir be aklavietių.",
      },
      {
        icon: "trophy",
        title: "Serijos, XP ir pasiekimai",
        body: "Daugiau nei 100 pasiekimų, dienos serijos ir patirties taškai daro jūsų reguliarumą matomą.",
      },
      {
        icon: "shield",
        title: "Be reklamų, 41 kalba",
        body:
          "Tarp žaidimų nėra reklamų. Programėlė prieinama 41 kalba – nuo anglų ir ispanų iki suomių, hindi ir tajų.",
      },
    ],
  },
  faq: {
    title: "Dažni klausimai",
    lead: "Trumpi atsakymai. Jei ko trūksta, žr. {support}.",
    supportLink: "pagalbos puslapį",
    items: [
      {
        q: "Kiek laiko reikia?",
        a: "Viena pamoka trunka maždaug penkias minutes: pasirinkite bet kurį žaidimą arba sekite dienos planą. Kai norisi žaisti, žaiskite ilgiau.",
      },
      {
        q: "Ar tai tikrai paremta mokslu?",
        a: "Žaidimai remiasi klasikinėmis kognityvinės psichologijos užduotimis: Stroopo testu, Šultės lentelėmis, reakcijos laiko ir darbinės atminties pratimais. Brainura – programėlė pratyboms ir pramogai, ne medicinos priemonė, ir mes neteigiame, kad ji nustato, gydo ar apsaugo nuo kokios nors ligos.",
      },
      {
        q: "Kiek kainuoja programėlė?",
        a: "Įdiegti nemokama. 13 žaidimų nemokami ir tokie liks. Kiti priklauso Premium paketui – prenumeratai, kurią „Android“ galima pirkti mėnesiui arba metams. Kainos skiriasi pagal šalį ir rodomos parduotuvėje (pavyzdžiui, JAV – 5,99 USD per mėnesį arba 21,99 USD per metus). „iPhone“ programėlė kol kas nemokama.",
      },
      {
        q: "Ar reikia paskyros?",
        a: "Ne. Be registracijos: atidarykite programėlę ir pradėkite. Dauguma žaidimų veikia be interneto; Arenai ir keletui kitų funkcijų internetas reikalingas.",
      },
      {
        q: "Ar pažanga sinchronizuojama tarp „iPhone“ ir „Android“?",
        a: "Kol kas ne. Brainura neturi paskyrų, todėl pažanga lieka tame įrenginyje, kuriame ji sukaupta. Prenumerata perkama per „Apple“ arba „Google“, todėl pirkinys vienoje platformoje automatiškai į kitą neperkeliamas.",
      },
      {
        q: "Kam skirta programėlė?",
        a: "Visiems, kurie ieško trumpos kasdienės smegenų treniruotės. Sunkumas – nuo lengvo iki labai sunkaus: savo lygį ras ir pradedantieji, ir galvosūkių mėgėjai.",
      },
      {
        q: "Kas yra Chrome plėtinys?",
        a: "Nemokamas plėtinys su 6 žaidimais trumpai smegenų pertraukėlei darbo metu. Jį įdiegsite iš „Chrome“ internetinės parduotuvės mygtuku viršuje.",
      },
    ],
  },
  cta: {
    title: "Pradėkite pirmąją penkių minučių pamoką šiandien",
    body: "Įdiegti nemokama. 13 žaidimų nemokami ir tokie liks.",
    play: "Gaukite „Google Play“",
    apple: "Atsisiųskite iš „App Store“",
    chrome: "Pridėti Chrome plėtinį",
    help: "Reikia pagalbos? {link}.",
    helpLink: "Parašykite mums",
  },
  catalog: {
    title: "Testai, žaidimai ir straipsniai",
    lead: "Išbandykite smegenų treniruotę tiesiog naršyklėje ir pažiūrėkite, kaip ji veikia.",
  },
};
const LV: Landing = {
  meta: {
    title: "Brainura – smadzeņu treniņš 5 minūtes dienā",
    description:
      "Trenējiet smadzenes piecas minūtes dienā: 28 īsas spēles atmiņai, uzmanībai, domāšanas ātrumam un loģikai. 41 valoda, dienas plāns, sērijas, bez reklāmām.",
  },
  badge: "28 prāta spēles · Bez reklāmām",
  h1: { before: "Trenējiet smadzenes ", nowrap: "5 minūtes", accent: " dienā", after: "." },
  lead:
    "Brainura – tā ir īsu prāta spēļu kolekcija atmiņas, uzmanības, ātruma un loģikas attīstīšanai. Spēlējiet vienatnē vai izaiciniet draugus, sekojiet dienas plānam un vērojiet, kā aug jūsu sērija. Bez reklāmām.",
  stores: {
    playTop: "Iegūt pakalpojumā",
    playName: "Google Play",
    appleTop: "Lejupielādēt",
    appleName: "App Store",
    chromeTop: "Pievienot pārlūkam Chrome",
    chromeName: "Chrome paplašinājums",
    note: "Instalēšana bez maksas · 13 spēles ir un paliks bezmaksas",
  },
  areas: ["Atmiņa", "Uzmanība", "Domāšanas ātrums", "Loģika", "Emocionālā inteliģence"],
  screenshots: {
    title: "Kā tas izskatās",
    lead: "Ieskats Android lietotnē: dienas treniņš, Arēna, spēļu katalogs un apbalvojumi.",
    shots: [
      { src: "/screenshots/lv/1_hero.jpg", caption: "Jūsu ikdienas piecu minūšu treniņš" },
      { src: "/screenshots/lv/2_catalog.jpg", caption: "28 spēles – katrai prasmei" },
      { src: "/screenshots/lv/3_arena.jpg", caption: "Dzīvi dueļi ar draugiem" },
      { src: "/screenshots/lv/4_reward.jpg", caption: "Krājiet XP un atbloķējiet sasniegumus" },
    ],
  },
  features: {
    title: "Ko jūs atradīsiet",
    accent: "lietotnē",
    lead:
      "Īsas spēles pēc klasiskiem kognitīvās psiholoģijas uzdevumiem, sakārtotas pēc trenējamās prasmes: atmiņa, uzmanība, domāšanas ātrums, loģika un emocionālā inteliģence.",
    items: [
      {
        icon: "brain",
        title: "28 prāta spēles",
        body:
          "Strūpa tests, Šultes tabulas, Atmiņas matrica, sudoku, anagrammas, Atmini emociju un daudzas citas. Katra spēle trenē atmiņu, uzmanību, ātrumu, loģiku vai emocionālo inteliģenci. 13 spēles ir un paliks bezmaksas, pārējās ietilpst Premium.",
      },
      {
        icon: "timer",
        title: "Piecu minūšu dienas plāns",
        body: "Īsas nodarbības, plāns katrai dienai un atgādinājumi jūsu izvēlētā laikā. Veidojiet sēriju, neupurējot vakarus.",
      },
      {
        icon: "users",
        title: "Dueļi ar draugiem",
        body:
          "Arēnas dienas izaicinājumā visi risina vienu un to pašu uzdevumu; dzīvajā duelī spēlējat tieši pret draugu. Pieejams Android ierīcēs.",
      },
      {
        icon: "target",
        title: "Pielāgojama grūtība",
        body:
          "Lielākajai daļai spēļu ir līdz 80 līmeņiem. Kad veicas, līmenis kāpj; kad neveicas, nolaižas: pietiekami grūti, lai nebūtu garlaicīgi, un bez strupceļiem.",
      },
      {
        icon: "trophy",
        title: "Sērijas, XP un sasniegumi",
        body: "Vairāk nekā 100 sasniegumu, dienas sērijas un pieredzes punkti padara jūsu regularitāti redzamu.",
      },
      {
        icon: "shield",
        title: "Bez reklāmām, 41 valoda",
        body:
          "Starp spēlēm nav reklāmu. Lietotne pieejama 41 valodā, arī latviski – no angļu un spāņu līdz somu, hindi un taju valodai.",
      },
    ],
  },
  faq: {
    title: "Biežāk uzdotie jautājumi",
    lead: "Īsas atbildes. Ja kaut kā trūkst, skatiet {support}.",
    supportLink: "atbalsta lapu",
    items: [
      {
        q: "Cik daudz laika vajag?",
        a: "Viena nodarbība ilgst apmēram piecas minūtes: izvēlieties jebkuru spēli vai sekojiet dienas plānam. Kad gribas spēlēt, spēlējiet ilgāk.",
      },
      {
        q: "Vai tas tiešām balstīts zinātnē?",
        a: "Spēles balstās klasiskos kognitīvās psiholoģijas uzdevumos: Strūpa testā, Šultes tabulās, reakcijas laika un darba atmiņas vingrinājumos. Brainura ir lietotne treniņiem un izklaidei, nevis medicīnisks līdzeklis, un mēs neapgalvojam, ka tā diagnosticē, ārstē vai pasargā no kādas slimības.",
      },
      {
        q: "Cik maksā lietotne?",
        a: "Instalēšana ir bez maksas. 13 spēles ir un paliks bezmaksas. Pārējās ietilpst Premium – abonementā, ko Android ierīcēs var iegādāties uz mēnesi vai gadu. Cenas atšķiras atkarībā no valsts un ir redzamas veikalā (piemēram, ASV – 5,99 USD mēnesī vai 21,99 USD gadā). iPhone lietotne pagaidām ir bez maksas.",
      },
      {
        q: "Vai vajag kontu?",
        a: "Nē. Bez reģistrācijas: atveriet lietotni un sāciet. Lielākā daļa spēļu darbojas bez interneta; Arēnai un dažām citām funkcijām internets ir vajadzīgs.",
      },
      {
        q: "Vai progress tiek sinhronizēts starp iPhone un Android?",
        a: "Pagaidām nē. Brainura nav kontu, tāpēc progress paliek ierīcē, kurā tas uzkrāts. Abonements tiek pirkts caur Apple vai Google, tāpēc pirkums vienā platformā automātiski uz otru netiek pārnests.",
      },
      {
        q: "Kam lietotne paredzēta?",
        a: "Ikvienam, kas meklē īsu ikdienas smadzeņu treniņu. Grūtība – no vieglas līdz ļoti grūtai: savu līmeni atradīs gan iesācēji, gan mīklu cienītāji.",
      },
      {
        q: "Kas ir Chrome paplašinājums?",
        a: "Bezmaksas paplašinājums ar 6 spēlēm īsam smadzeņu pārtraukumam darba laikā. To instalēsiet no Chrome interneta veikala ar pogu augšā.",
      },
    ],
  },
  cta: {
    title: "Sāciet pirmo piecu minūšu nodarbību šodien",
    body: "Instalēšana bez maksas. 13 spēles ir un paliks bezmaksas.",
    play: "Iegūt pakalpojumā Google Play",
    apple: "Lejupielādēt App Store",
    chrome: "Pievienot Chrome paplašinājumu",
    help: "Vajadzīga palīdzība? {link}.",
    helpLink: "Rakstiet mums",
  },
  catalog: {
    title: "Testi, spēles un raksti",
    lead: "Izmēģiniet smadzeņu treniņu tieši pārlūkā un paskatieties, kā tas darbojas.",
  },
};
const ET: Landing = {
  meta: {
    title: "Brainura – ajutreening 5 minutit päevas",
    description:
      "Treeni aju viis minutit päevas: 28 lühikest mängu mälule, tähelepanule, mõtlemiskiirusele ja loogikale. 41 keelt, päevaplaan, seeriad, reklaamideta.",
  },
  badge: "28 loogikamängu · Reklaamideta",
  h1: { before: "Treeni aju ", nowrap: "5 minutit", accent: " päevas", after: "." },
  lead:
    "Brainura on lühikeste loogikamängude kogu mälu, tähelepanu, kiiruse ja loogika arendamiseks. Mängi üksi või esita sõpradele väljakutse, järgi päevaplaani ja vaata, kuidas su seeria kasvab. Reklaamideta.",
  stores: {
    playTop: "Hangi see",
    playName: "Google Playst",
    appleTop: "Laadi alla",
    appleName: "App Store'ist",
    chromeTop: "Lisa Chrome'i",
    chromeName: "Chrome'i laiendus",
    note: "Tasuta paigaldus · 13 mängu on ja jäävad tasuta",
  },
  areas: ["Mälu", "Tähelepanu", "Mõtlemiskiirus", "Loogika", "Emotsionaalne intelligentsus"],
  screenshots: {
    title: "Kuidas see välja näeb",
    lead: "Pilk Androidi rakendusse: päevatreening, Areen, mängude kataloog ja auhinnad.",
    shots: [
      { src: "/screenshots/et/1_hero.jpg", caption: "Sinu igapäevane viieminutiline treening" },
      { src: "/screenshots/et/2_catalog.jpg", caption: "28 mängu – igale oskusele" },
      { src: "/screenshots/et/3_arena.jpg", caption: "Otseduellid sõpradega" },
      { src: "/screenshots/et/4_reward.jpg", caption: "Kogu XP-d ja ava saavutusi" },
    ],
  },
  features: {
    title: "Mida sa leiad",
    accent: "rakendusest",
    lead:
      "Lühikesed mängud kognitiivse psühholoogia klassikaliste ülesannete põhjal, rühmitatud treenitava oskuse järgi: mälu, tähelepanu, mõtlemiskiirus, loogika ja emotsionaalne intelligentsus.",
    items: [
      {
        icon: "brain",
        title: "28 loogikamängu",
        body:
          "Stroopi test, Schulte tabelid, Mälumaatriks, sudoku, anagrammid, Arva emotsioon ja palju muud. Iga mäng treenib mälu, tähelepanu, kiirust, loogikat või emotsionaalset intelligentsust. 13 mängu on ja jäävad tasuta, ülejäänud kuuluvad Premiumi.",
      },
      {
        icon: "timer",
        title: "Viieminutiline päevaplaan",
        body: "Lühikesed treeningud, plaan iga päeva jaoks ja meeldetuletused sinu valitud ajal. Kasvata seeriat ilma õhtuid ohverdamata.",
      },
      {
        icon: "users",
        title: "Duellid sõpradega",
        body:
          "Areeni päevaväljakutses lahendavad kõik sama ülesannet; otseduellis mängid otse sõbra vastu. Saadaval Androidi seadmetes.",
      },
      {
        icon: "target",
        title: "Kohanduv raskus",
        body:
          "Enamikul mängudel on kuni 80 taset. Kui läheb hästi, tase tõuseb; kui ei lähe, langeb: piisavalt raske, et poleks igav, ja ilma ummikuteta.",
      },
      {
        icon: "trophy",
        title: "Seeriad, XP ja saavutused",
        body: "Üle 100 saavutuse, päevaseeriad ja kogemuspunktid teevad su järjekindluse nähtavaks.",
      },
      {
        icon: "shield",
        title: "Reklaamideta, 41 keelt",
        body:
          "Mängude vahel reklaame pole. Rakendus on saadaval 41 keeles, ka eesti keeles – inglise ja hispaania keelest soome, hindi ja tai keeleni.",
      },
    ],
  },
  faq: {
    title: "Korduma kippuvad küsimused",
    lead: "Lühikesed vastused. Kui midagi jääb puudu, vaata {support}.",
    supportLink: "tugilehte",
    items: [
      {
        q: "Kui palju aega on vaja?",
        a: "Üks treening kestab umbes viis minutit: vali ükskõik milline mäng või järgi päevaplaani. Kui tahad mängida, mängi kauem.",
      },
      {
        q: "Kas see põhineb tõesti teadusel?",
        a: "Mängud põhinevad kognitiivse psühholoogia klassikalistel ülesannetel: Stroopi testil, Schulte tabelitel, reaktsiooniaja ja töömälu harjutustel. Brainura on rakendus treenimiseks ja meelelahutuseks, mitte meditsiiniline vahend, ning me ei väida, et see diagnoosib, ravib või kaitseb mõne haiguse eest.",
      },
      {
        q: "Kui palju rakendus maksab?",
        a: "Paigaldus on tasuta. 13 mängu on ja jäävad tasuta. Ülejäänud kuuluvad Premiumi – tellimusse, mille saab Androidis osta kuuks või aastaks. Hinnad sõltuvad riigist ja on näha poes (näiteks USA-s 5,99 USD kuus või 21,99 USD aastas). iPhone'i rakendus on praegu tasuta.",
      },
      {
        q: "Kas kontot on vaja?",
        a: "Ei. Ilma registreerimiseta: ava rakendus ja alusta. Enamik mänge töötab ilma internetita; Areen ja mõni muu funktsioon vajavad internetti.",
      },
      {
        q: "Kas areng sünkroonitakse iPhone'i ja Androidi vahel?",
        a: "Praegu mitte. Brainuras pole kontosid, seega jääb areng seadmesse, kus see on kogunenud. Tellimus ostetakse Apple'i või Google'i kaudu, nii et ost ühel platvormil ei kandu teisele automaatselt üle.",
      },
      {
        q: "Kellele rakendus on mõeldud?",
        a: "Kõigile, kes otsivad lühikest igapäevast ajutreeningut. Raskus ulatub lihtsast väga raskeni: oma taseme leiavad nii algajad kui ka mõistatuste austajad.",
      },
      {
        q: "Mis on Chrome'i laiendus?",
        a: "Tasuta laiendus 6 mänguga lühikeseks ajupausiks tööpäeva keskel. Paigaldad selle Chrome'i veebipoest ülal oleva nupuga.",
      },
    ],
  },
  cta: {
    title: "Alusta esimest viieminutilist treeningut juba täna",
    body: "Tasuta paigaldus. 13 mängu on ja jäävad tasuta.",
    play: "Hangi see Google Playst",
    apple: "Laadi alla App Store'ist",
    chrome: "Lisa Chrome'i laiendus",
    help: "Vajad abi? {link}.",
    helpLink: "Kirjuta meile",
  },
  catalog: {
    title: "Testid, mängud ja artiklid",
    lead: "Proovi ajutreeningut otse brauseris ja vaata, kuidas see töötab.",
  },
};
const MS: Landing = {
  meta: {
    title: "Brainura – latihan otak 5 minit sehari",
    description:
      "Latih otak lima minit sehari: 28 permainan pendek untuk ingatan, tumpuan, kelajuan berfikir dan logik. 41 bahasa, pelan harian, rentetan hari, tanpa iklan.",
  },
  badge: "28 permainan minda · Tanpa iklan",
  h1: { before: "Latih otak ", nowrap: "5 minit", accent: " sehari", after: "." },
  lead:
    "Brainura ialah koleksi permainan minda yang pendek untuk melatih ingatan, tumpuan, kelajuan dan logik. Main sendiri atau cabar rakan, ikut pelan harian dan lihat rentetan hari anda bertambah. Tanpa iklan.",
  stores: {
    playTop: "Dapatkannya di",
    playName: "Google Play",
    appleTop: "Muat turun di",
    appleName: "App Store",
    chromeTop: "Tambah ke Chrome",
    chromeName: "Sambungan Chrome",
    note: "Pemasangan percuma · 13 permainan percuma, selamanya",
  },
  areas: ["Ingatan", "Tumpuan", "Kelajuan berfikir", "Logik", "Kecerdasan emosi"],
  screenshots: {
    title: "Rupanya",
    lead: "Sekilas pandang aplikasi Android: latihan harian, Arena, katalog permainan dan ganjaran.",
    shots: [
      { src: "/screenshots/ms/1_hero.jpg", caption: "Latihan harian lima minit anda" },
      { src: "/screenshots/ms/2_catalog.jpg", caption: "28 permainan – untuk setiap kemahiran" },
      { src: "/screenshots/ms/3_arena.jpg", caption: "Duel langsung dengan rakan" },
      { src: "/screenshots/ms/4_reward.jpg", caption: "Kumpul XP dan buka pencapaian" },
    ],
  },
  features: {
    title: "Apa yang ada",
    accent: "dalam aplikasi",
    lead:
      "Permainan pendek berdasarkan tugasan klasik psikologi kognitif, dikumpulkan mengikut kemahiran yang dilatih: ingatan, tumpuan, kelajuan berfikir, logik dan kecerdasan emosi.",
    items: [
      {
        icon: "brain",
        title: "28 permainan minda",
        body:
          "Ujian Stroop, Jadual Schulte, Matriks Minda, sudoku, anagram, Teka Emosi dan banyak lagi. Setiap permainan melatih ingatan, tumpuan, kelajuan, logik atau kecerdasan emosi. 13 permainan percuma selamanya, selebihnya dalam Premium.",
      },
      {
        icon: "timer",
        title: "Pelan harian lima minit",
        body: "Latihan pendek, pelan untuk setiap hari dan peringatan pada waktu pilihan anda. Panjangkan rentetan hari tanpa mengorbankan malam anda.",
      },
      {
        icon: "users",
        title: "Duel dengan rakan",
        body:
          "Dalam cabaran harian Arena semua orang menyelesaikan tugasan yang sama; dalam duel langsung anda bermain terus melawan rakan. Tersedia pada peranti Android.",
      },
      {
        icon: "target",
        title: "Kesukaran yang menyesuaikan diri",
        body:
          "Kebanyakan permainan ada sehingga 80 tahap. Jika anda berjaya, tahap naik; jika tidak, ia turun: cukup sukar supaya tidak bosan, dan tanpa jalan buntu.",
      },
      {
        icon: "trophy",
        title: "Rentetan hari, XP dan pencapaian",
        body: "Lebih 100 pencapaian, rentetan harian dan mata pengalaman menjadikan konsistensi anda kelihatan.",
      },
      {
        icon: "shield",
        title: "Tanpa iklan, 41 bahasa",
        body:
          "Tiada iklan antara permainan. Aplikasi tersedia dalam 41 bahasa, termasuk Bahasa Melayu – dari bahasa Inggeris dan Sepanyol hingga bahasa Finland, Hindi dan Thai.",
      },
    ],
  },
  faq: {
    title: "Soalan lazim",
    lead: "Jawapan ringkas. Jika ada yang tertinggal, lihat {support}.",
    supportLink: "halaman sokongan",
    items: [
      {
        q: "Berapa banyak masa diperlukan?",
        a: "Satu latihan mengambil kira-kira lima minit: pilih mana-mana permainan atau ikut pelan harian. Jika mahu main lagi, teruskan.",
      },
      {
        q: "Adakah ia benar-benar berdasarkan sains?",
        a: "Permainan berdasarkan tugasan klasik psikologi kognitif: ujian Stroop, jadual Schulte, latihan masa tindak balas dan memori kerja. Brainura ialah aplikasi untuk latihan dan hiburan, bukan alat perubatan, dan kami tidak mendakwa ia mendiagnosis, merawat atau melindungi daripada sebarang penyakit.",
      },
      {
        q: "Berapa harga aplikasi ini?",
        a: "Pemasangan percuma. 13 permainan percuma selamanya. Selebihnya dalam Premium – langganan yang boleh dibeli di Android secara bulanan atau tahunan. Harga bergantung pada negara dan dipaparkan di kedai (contohnya di AS USD 5.99 sebulan atau USD 21.99 setahun). Aplikasi iPhone kini percuma.",
      },
      {
        q: "Perlukah akaun?",
        a: "Tidak. Tanpa pendaftaran: buka aplikasi dan mula. Kebanyakan permainan berfungsi tanpa internet; Arena dan beberapa fungsi lain memerlukan internet.",
      },
      {
        q: "Adakah kemajuan disegerakkan antara iPhone dan Android?",
        a: "Belum lagi. Brainura tiada akaun, jadi kemajuan kekal pada peranti tempat ia dikumpul. Langganan dibeli melalui Apple atau Google, jadi pembelian pada satu platform tidak dipindahkan ke platform lain secara automatik.",
      },
      {
        q: "Untuk siapa aplikasi ini?",
        a: "Untuk sesiapa yang mencari latihan otak harian yang pendek. Kesukaran bermula dari mudah hingga sangat sukar: pemula dan peminat teka-teki sama-sama akan menemui tahap masing-masing.",
      },
      {
        q: "Apakah sambungan Chrome?",
        a: "Sambungan percuma dengan 6 permainan untuk rehat otak yang singkat di tengah hari bekerja. Pasang dari Chrome Web Store dengan butang di atas.",
      },
    ],
  },
  cta: {
    title: "Mulakan latihan lima minit pertama anda hari ini",
    body: "Pemasangan percuma. 13 permainan percuma selamanya.",
    play: "Dapatkannya di Google Play",
    apple: "Muat turun di App Store",
    chrome: "Tambah sambungan Chrome",
    help: "Perlukan bantuan? {link}.",
    helpLink: "Tulis kepada kami",
  },
  catalog: {
    title: "Ujian, permainan dan artikel",
    lead: "Cuba latihan otak terus dalam pelayar dan lihat cara ia berfungsi.",
  },
};
// العربية (05.12.2026): في التطبيق بالعربية 21 لعبة من 26 (ألعاب الحروف والقراءة مخفية للكتابة المتصلة)، منها 11 مجانية.
// Скриншоты — арабский набор стора (public/screenshots/ar/, 11.12.2026).
const AR: Landing = {
  meta: {
    title: "Brainura – تمارين للعقل 5 دقائق يوميًا",
    description:
      "درّب عقلك خمس دقائق يوميًا: ألعاب ذكاء قصيرة للذاكرة والتركيز وسرعة التفكير والمنطق. 41 لغة، خطة يومية، سلسلة أيام، بلا إعلانات.",
  },
  badge: "25 لعبة ذكاء بالعربية · بلا إعلانات",
  h1: { before: "درّب عقلك ", nowrap: "5 دقائق", accent: " يوميًا", after: "." },
  lead:
    "Brainura مجموعة من ألعاب الذكاء القصيرة لتدريب الذاكرة والتركيز والسرعة والمنطق. العب وحدك أو تحدَّ أصدقاءك، واتبع الخطة اليومية، وشاهد سلسلة أيامك تكبر. بلا إعلانات.",
  stores: {
    playTop: "احصل عليه من",
    playName: "Google Play",
    appleTop: "تنزيل من",
    appleName: "App Store",
    chromeTop: "إضافة إلى Chrome",
    chromeName: "إضافة Chrome",
    note: "التثبيت مجاني · 12 لعبة مجانية إلى الأبد",
  },
  areas: ["الذاكرة", "التركيز", "سرعة التفكير", "المنطق", "الذكاء العاطفي"],
  screenshots: {
    title: "كيف يبدو التطبيق",
    lead: "لمحة سريعة عن تطبيق Android: التمرين اليومي، والساحة، وقائمة الألعاب، والمكافآت.",
    shots: [
      { src: "/screenshots/ar/1_hero.jpg", caption: "تمرينك اليومي في خمس دقائق" },
      { src: "/screenshots/ar/2_catalog.jpg", caption: "ألعاب لكل مهارة" },
      { src: "/screenshots/ar/3_arena.jpg", caption: "مبارزة مباشرة مع صديق" },
      { src: "/screenshots/ar/4_reward.jpg", caption: "اجمع نقاط الخبرة وافتح الإنجازات" },
    ],
  },
  features: {
    title: "ماذا ستجد",
    accent: "في التطبيق",
    lead:
      "ألعاب قصيرة مبنية على مهام كلاسيكية من علم النفس المعرفي، ومقسّمة حسب المهارة التي تدرّبها: الذاكرة، والتركيز، وسرعة التفكير، والمنطق، والذكاء العاطفي.",
    items: [
      {
        icon: "brain",
        title: "25 لعبة ذكاء بالعربية",
        body:
          "اختبار ستروب، وجداول شولته، ومصفوفة الذهن، والسودوكو، والتقاطع الحسابي، وخمّن الشعور وغيرها. كل لعبة تدرّب الذاكرة أو التركيز أو السرعة أو المنطق أو الذكاء العاطفي. 12 لعبة مجانية إلى الأبد، والباقي في Premium.",
      },
      {
        icon: "timer",
        title: "خطة يومية في خمس دقائق",
        body: "تمارين قصيرة، وخطة لكل يوم، وتذكير في الوقت الذي تختاره. حافظ على سلسلة أيامك دون أن تخسر أمسيتك.",
      },
      {
        icon: "users",
        title: "مبارزات مع الأصدقاء",
        body:
          "في تحدي اليوم في الساحة يحل الجميع المهمة نفسها، وفي المبارزة المباشرة تلعب ضد صديقك وجهًا لوجه. متاح على أجهزة Android.",
      },
      {
        icon: "target",
        title: "صعوبة تتكيّف معك",
        body:
          "في معظم الألعاب ما يصل إلى 80 مستوى. إذا نجحت يرتفع المستوى، وإذا تعثّرت ينخفض: صعب بما يكفي كي لا تملّ، ودون طريق مسدود.",
      },
      {
        icon: "trophy",
        title: "سلسلة أيام ونقاط خبرة وإنجازات",
        body: "أكثر من 100 إنجاز، وسلسلة أيام، ونقاط خبرة تجعل مواظبتك مرئية.",
      },
      {
        icon: "shield",
        title: "بلا إعلانات، 41 لغة",
        body:
          "لا إعلانات بين الألعاب. التطبيق متوفر بـ41 لغة، منها العربية، من الإنجليزية والإسبانية إلى الفارسية والأردية والهندية.",
      },
    ],
  },
  faq: {
    title: "أسئلة شائعة",
    lead: "إجابات قصيرة. إن لم تجد ما تبحث عنه فانظر {support}.",
    supportLink: "صفحة الدعم",
    items: [
      {
        q: "كم من الوقت يحتاج؟",
        a: "يستغرق التمرين الواحد نحو خمس دقائق: اختر أي لعبة أو اتبع الخطة اليومية. وإن رغبت في المزيد فتابع اللعب.",
      },
      {
        q: "هل هو مبني على العلم فعلًا؟",
        a: "الألعاب مبنية على مهام كلاسيكية من علم النفس المعرفي: اختبار ستروب، وجداول شولته، وتمارين سرعة رد الفعل والذاكرة العاملة. Brainura تطبيق للتدريب والتسلية، وليس أداة طبية، ولا ندّعي أنه يشخّص أي مرض أو يعالجه أو يقي منه.",
      },
      {
        q: "كم سعر التطبيق؟",
        a: "التثبيت مجاني، و12 لعبة من الألعاب العربية مجانية إلى الأبد. الباقي في Premium، وهو اشتراك شهري أو سنوي على Android. السعر يختلف حسب البلد ويظهر في المتجر (في الولايات المتحدة مثلًا 5.99 دولار شهريًا أو 21.99 دولار سنويًا). تطبيق iPhone مجاني حاليًا.",
      },
      {
        q: "هل أحتاج إلى حساب؟",
        a: "لا. بلا تسجيل: افتح التطبيق وابدأ. معظم الألعاب تعمل دون إنترنت، أما الساحة وبعض الوظائف الأخرى فتحتاج إلى اتصال.",
      },
      {
        q: "هل يتزامن التقدّم بين iPhone و Android؟",
        a: "ليس بعد. لا توجد حسابات في Brainura، لذلك يبقى التقدّم على الجهاز الذي جمعته عليه. والاشتراك يُشترى عبر Apple أو Google، فلا ينتقل الشراء من منصة إلى أخرى تلقائيًا.",
      },
      {
        q: "لمن هذا التطبيق؟",
        a: "لكل من يبحث عن تمرين يومي قصير للعقل. تتدرّج الصعوبة من السهل جدًا إلى الصعب جدًا، فيجد المبتدئ ومحب الألغاز مستواه.",
      },
      {
        q: "ما إضافة Chrome؟",
        a: "إضافة مجانية فيها 6 ألعاب لاستراحة قصيرة للعقل وسط يوم العمل. ثبّتها من سوق Chrome الإلكتروني بالزر أعلاه.",
      },
    ],
  },
  cta: {
    title: "ابدأ اليوم أول تمرين لك في خمس دقائق",
    body: "التثبيت مجاني. 12 لعبة مجانية إلى الأبد.",
    play: "احصل عليه من Google Play",
    apple: "تنزيل من App Store",
    chrome: "أضف إضافة Chrome",
    help: "تحتاج إلى مساعدة؟ {link}.",
    helpLink: "راسلنا",
  },
  catalog: {
    title: "اختبارات وألعاب ومقالات",
    lead: "جرّب تمارين العقل مباشرة في المتصفح واعرف كيف تعمل.",
  },
};

// Filipino (05.12.2026): 27 na laro sa app (+Duet, 11.12), 13 libre magpakailanman. Mga pangalan ng laro mula sa exercise_names/fil.dart.
// Mga screenshot — Filipino na set ng store (public/screenshots/fil/, 11.12.2026).
const FIL: Landing = {
  meta: {
    title: "Brainura – brain training 5 minuto sa isang araw",
    description:
      "Sanayin ang utak limang minuto sa isang araw: 28 na maiikling laro para sa memorya, focus, bilis ng pag-iisip at lohika. 41 wika, daily plan, streak, walang ads.",
  },
  badge: "28 na brain games · Walang ads",
  h1: { before: "Sanayin ang utak ", nowrap: "5 minuto", accent: " sa isang araw", after: "." },
  lead:
    "Ang Brainura ay koleksyon ng maiikling brain games para sanayin ang memorya, focus, bilis at lohika. Maglaro nang mag-isa o hamunin ang kaibigan, sundan ang daily plan at panoorin ang paghaba ng streak mo. Walang ads.",
  stores: {
    playTop: "Kunin ito sa",
    playName: "Google Play",
    appleTop: "I-download sa",
    appleName: "App Store",
    chromeTop: "Idagdag sa Chrome",
    chromeName: "Chrome extension",
    note: "Libreng i-install · 13 larong libre habambuhay",
  },
  areas: ["Memorya", "Focus", "Bilis ng pag-iisip", "Lohika", "Emotional intelligence"],
  screenshots: {
    title: "Ganito ang itsura",
    lead: "Silip sa Android app: daily workout, Arena, katalogo ng mga laro at mga gantimpala.",
    shots: [
      { src: "/screenshots/fil/1_hero.jpg", caption: "Ang limang minutong daily workout mo" },
      { src: "/screenshots/fil/2_catalog.jpg", caption: "28 na laro – para sa bawat kakayahan" },
      { src: "/screenshots/fil/3_arena.jpg", caption: "Live na duel kasama ang kaibigan" },
      { src: "/screenshots/fil/4_reward.jpg", caption: "Mag-ipon ng XP at mag-unlock ng achievements" },
    ],
  },
  features: {
    title: "Ano ang nasa",
    accent: "app",
    lead:
      "Maiikling laro batay sa mga klasikong gawain ng cognitive psychology, nakagrupo ayon sa kakayahang sinasanay: memorya, focus, bilis ng pag-iisip, lohika at emotional intelligence.",
    items: [
      {
        icon: "brain",
        title: "28 na brain games",
        body:
          "Stroop Test, Schulte Table, Matrix ng Memorya, sudoku, anagram, Hulaan ang Emosyon at marami pa. Bawat laro ay nagsasanay ng memorya, focus, bilis, lohika o emotional intelligence. 13 laro ang libre habambuhay, ang iba ay nasa Premium.",
      },
      {
        icon: "timer",
        title: "Limang minutong daily plan",
        body: "Maiikling workout, plano para sa bawat araw at paalala sa oras na pipiliin mo. Pahabain ang streak nang hindi isinasakripisyo ang gabi mo.",
      },
      {
        icon: "users",
        title: "Duel kasama ang kaibigan",
        body:
          "Sa daily challenge ng Arena, iisang gawain ang nilulutas ng lahat; sa live na duel, direkta kang naglalaro laban sa kaibigan. Available sa mga Android device.",
      },
      {
        icon: "target",
        title: "Hirap na umaangkop",
        body:
          "Karamihan sa mga laro ay may hanggang 80 level. Kapag kaya mo, tataas ang level; kapag hindi, bababa: sapat na hirap para hindi mainip, at walang dead end.",
      },
      {
        icon: "trophy",
        title: "Streak, XP at achievements",
        body: "Mahigit 100 achievement, daily streak at experience points ang nagpapakita ng tiyaga mo.",
      },
      {
        icon: "shield",
        title: "Walang ads, 41 wika",
        body:
          "Walang ads sa pagitan ng mga laro. Available ang app sa 41 wika, kasama ang Filipino – mula Ingles at Espanyol hanggang Finnish, Hindi at Thai.",
      },
    ],
  },
  faq: {
    title: "Mga madalas itanong",
    lead: "Maiikling sagot. Kung may kulang, tingnan ang {support}.",
    supportLink: "page ng tulong",
    items: [
      {
        q: "Gaano katagal ito kailangan?",
        a: "Mga limang minuto ang isang workout: pumili ng kahit anong laro o sundan ang daily plan. Kung gusto mo pang maglaro, ituloy mo lang.",
      },
      {
        q: "Batay ba talaga ito sa siyensya?",
        a: "Nakabatay ang mga laro sa mga klasikong gawain ng cognitive psychology: Stroop test, Schulte table, mga ehersisyo sa reaction time at working memory. Ang Brainura ay app para sa pagsasanay at libangan, hindi medical device, at hindi namin sinasabing nagda-diagnose, gumagamot o nagpoprotekta ito laban sa anumang sakit.",
      },
      {
        q: "Magkano ang app?",
        a: "Libre ang pag-install. 13 laro ang libre habambuhay. Ang iba ay nasa Premium – subscription na mabibili sa Android buwanan o taunan. Nakadepende sa bansa ang presyo at makikita ito sa store (halimbawa, sa US ay USD 5.99 kada buwan o USD 21.99 kada taon). Libre sa ngayon ang iPhone app.",
      },
      {
        q: "Kailangan ba ng account?",
        a: "Hindi. Walang sign-up: buksan ang app at magsimula. Gumagana ang karamihan sa mga laro kahit walang internet; kailangan ng internet ang Arena at ilang ibang feature.",
      },
      {
        q: "Naka-sync ba ang progress sa pagitan ng iPhone at Android?",
        a: "Hindi pa. Walang account ang Brainura, kaya nananatili ang progress sa device kung saan ito naipon. Binibili ang subscription sa Apple o Google, kaya hindi awtomatikong lumilipat sa kabilang platform ang biniling subscription.",
      },
      {
        q: "Para kanino ang app?",
        a: "Para sa sinumang naghahanap ng maikling pang-araw-araw na brain training. Mula madali hanggang napakahirap ang antas: makakahanap ng sariling level ang baguhan at ang mahilig sa puzzle.",
      },
      {
        q: "Ano ang Chrome extension?",
        a: "Libreng extension na may 6 na laro para sa maikling pahinga ng utak sa gitna ng araw ng trabaho. I-install mula sa Chrome Web Store gamit ang button sa itaas.",
      },
    ],
  },
  cta: {
    title: "Simulan ngayon ang una mong limang minutong workout",
    body: "Libreng i-install. 13 larong libre habambuhay.",
    play: "Kunin ito sa Google Play",
    apple: "I-download sa App Store",
    chrome: "Idagdag ang Chrome extension",
    help: "Kailangan ng tulong? {link}.",
    helpLink: "Sumulat sa amin",
  },
  catalog: {
    title: "Mga test, laro at artikulo",
    lead: "Subukan ang brain training mismo sa browser at tingnan kung paano ito gumagana.",
  },
};
// Català (05.12.2026): 26 jocs a l'app, 13 gratuïts. Noms dels jocs d'exercise_names/ca.dart.
// Скриншоты — каталанский набор стора (public/screenshots/ca/, 11.12.2026).
const CA: Landing = {
  meta: {
    title: "Brainura – entrenament mental de 5 minuts al dia",
    description:
      "Entrena el cervell cinc minuts al dia: 28 jocs curts per a la memòria, l'atenció, la rapidesa mental i la lògica. 41 idiomes, pla diari, ratxes, sense anuncis.",
  },
  badge: "28 jocs per a la ment · Sense anuncis",
  h1: { before: "Entrena el cervell ", nowrap: "5 minuts", accent: " al dia", after: "." },
  lead:
    "Brainura és una col·lecció de jocs curts per entrenar la memòria, l'atenció, la rapidesa i la lògica. Juga sol o repta els amics, segueix el pla diari i mira com creix la teva ratxa. Sense anuncis.",
  stores: {
    playTop: "Disponible a",
    playName: "Google Play",
    appleTop: "Baixa-la a",
    appleName: "App Store",
    chromeTop: "Afegeix a Chrome",
    chromeName: "Extensió de Chrome",
    note: "Instal·lació gratuïta · 13 jocs gratuïts per sempre",
  },
  areas: ["Memòria", "Atenció", "Rapidesa mental", "Lògica", "Intel·ligència emocional"],
  screenshots: {
    title: "Com és",
    lead: "Un cop d'ull a l'app d'Android: entrenament diari, Arena, catàleg de jocs i recompenses.",
    shots: [
      { src: "/screenshots/ca/1_hero.jpg", caption: "El teu entrenament diari de cinc minuts" },
      { src: "/screenshots/ca/2_catalog.jpg", caption: "28 jocs – per a cada habilitat" },
      { src: "/screenshots/ca/3_arena.jpg", caption: "Duels en directe amb amics" },
      { src: "/screenshots/ca/4_reward.jpg", caption: "Guanya XP i desbloqueja assoliments" },
    ],
  },
  features: {
    title: "Què hi ha",
    accent: "a l'app",
    lead:
      "Jocs curts basats en tasques clàssiques de la psicologia cognitiva, agrupats segons l'habilitat que entrenen: memòria, atenció, rapidesa mental, lògica i intel·ligència emocional.",
    items: [
      {
        icon: "brain",
        title: "28 jocs per a la ment",
        body:
          "Test de Stroop, Taules de Schulte, Matriu mental, sudoku, anagrames, Endevina l'emoció i molts més. Cada joc entrena la memòria, l'atenció, la rapidesa, la lògica o la intel·ligència emocional. 13 jocs són gratuïts per sempre, la resta són a Premium.",
      },
      {
        icon: "timer",
        title: "Pla diari de cinc minuts",
        body: "Entrenaments curts, un pla per a cada dia i un recordatori a l'hora que triïs. Allarga la ratxa sense sacrificar el vespre.",
      },
      {
        icon: "users",
        title: "Duels amb amics",
        body:
          "Al repte diari de l'Arena tothom resol la mateixa tasca; als duels en directe jugues directament contra un amic. Disponible als dispositius Android.",
      },
      {
        icon: "target",
        title: "Dificultat que s'adapta",
        body:
          "La majoria de jocs tenen fins a 80 nivells. Si te'n surts, el nivell puja; si no, baixa: prou difícil perquè no t'avorreixis, i sense atzucacs.",
      },
      {
        icon: "trophy",
        title: "Ratxes, XP i assoliments",
        body: "Més de 100 assoliments, ratxes diàries i punts d'experiència fan visible la teva constància.",
      },
      {
        icon: "shield",
        title: "Sense anuncis, 41 idiomes",
        body:
          "No hi ha anuncis entre jocs. L'app està disponible en 41 idiomes, català inclòs – de l'anglès i el castellà al finès, l'hindi i el tai.",
      },
    ],
  },
  faq: {
    title: "Preguntes freqüents",
    lead: "Respostes breus. Si hi falta alguna cosa, consulta la {support}.",
    supportLink: "pàgina d'ajuda",
    items: [
      {
        q: "Quant de temps cal?",
        a: "Un entrenament dura uns cinc minuts: tria qualsevol joc o segueix el pla diari. Si en vols més, continua jugant.",
      },
      {
        q: "Es basa realment en la ciència?",
        a: "Els jocs es basen en tasques clàssiques de la psicologia cognitiva: el test de Stroop, la taula de Schulte, exercicis de temps de reacció i de memòria de treball. Brainura és una app d'entrenament i entreteniment, no un dispositiu mèdic, i no afirmem que diagnostiqui, tracti o protegeixi de cap malaltia.",
      },
      {
        q: "Quant costa l'app?",
        a: "La instal·lació és gratuïta. 13 jocs són gratuïts per sempre. La resta són a Premium – una subscripció que es pot comprar a Android mensualment o anualment. El preu depèn del país i es mostra a la botiga (per exemple, als EUA 5,99 USD al mes o 21,99 USD l'any). L'app d'iPhone ara mateix és gratuïta.",
      },
      {
        q: "Cal un compte?",
        a: "No. Sense registre: obre l'app i comença. La majoria de jocs funcionen sense internet; l'Arena i algunes altres funcions en necessiten.",
      },
      {
        q: "El progrés se sincronitza entre iPhone i Android?",
        a: "Encara no. Brainura no té comptes, de manera que el progrés es queda al dispositiu on l'has acumulat. La subscripció es compra a través d'Apple o de Google, així que una compra en una plataforma no passa automàticament a l'altra.",
      },
      {
        q: "Per a qui és l'app?",
        a: "Per a qualsevol persona que busqui un entrenament mental diari i breu. La dificultat va de fàcil a molt difícil: tant qui comença com qui és aficionat als trencaclosques hi trobaran el seu nivell.",
      },
      {
        q: "Què és l'extensió de Chrome?",
        a: "Una extensió gratuïta amb 6 jocs per a una pausa mental breu enmig de la jornada. Instal·la-la des de la Chrome Web Store amb el botó de dalt.",
      },
    ],
  },
  cta: {
    title: "Comença avui el teu primer entrenament de cinc minuts",
    body: "Instal·lació gratuïta. 13 jocs gratuïts per sempre.",
    play: "Disponible a Google Play",
    apple: "Baixa-la a l'App Store",
    chrome: "Afegeix l'extensió de Chrome",
    help: "Necessites ajuda? {link}.",
    helpLink: "Escriu-nos",
  },
  catalog: {
    title: "Tests, jocs i articles",
    lead: "Prova l'entrenament mental directament al navegador i mira com funciona.",
  },
};
// עברית (05.12.2026): באפליקציה בעברית 24 משחקים מתוך 26 (טקסט מוסתר וטקסט מעורבב מוסתרים לתמיד), 13 מהם בחינם.
// Скриншоты — набор стора на иврите (public/screenshots/he/, 11.12.2026).
const HE: Landing = {
  meta: {
    title: "Brainura – אימון מוח של 5 דקות ביום",
    description:
      "אימון מוח חמש דקות ביום: 26 משחקים קצריםלזיכרון, לקשב, למהירות חשיבה ולהיגיון. 41 שפות, תוכנית יומית, רצפים, בלי פרסומות.",
  },
  badge: "26 משחקי חשיבה · בלי פרסומות",
  h1: { before: "אימון מוח של ", nowrap: "5 דקות", accent: " ביום", after: "." },
  lead:
    "Brainura היא אוסף של משחקי חשיבה קצרים לאימון הזיכרון, הקשב, המהירות וההיגיון. אפשר לשחק לבד או לאתגר חברים, לעקוב אחרי התוכנית היומית ולראות את הרצף גדל. בלי פרסומות.",
  stores: {
    playTop: "זמין ב-",
    playName: "Google Play",
    appleTop: "להורדה מ-",
    appleName: "App Store",
    chromeTop: "הוספה ל-Chrome",
    chromeName: "תוסף Chrome",
    note: "התקנה בחינם · 13 משחקים בחינם לתמיד",
  },
  areas: ["זיכרון", "קשב", "מהירות חשיבה", "היגיון", "אינטליגנציה רגשית"],
  screenshots: {
    title: "ככה זה נראה",
    lead: "הצצה לאפליקציית Android: אימון יומי, הזירה, קטלוג המשחקים והפרסים.",
    shots: [
      { src: "/screenshots/he/1_hero.jpg", caption: "האימון היומי של חמש דקות" },
      { src: "/screenshots/he/2_catalog.jpg", caption: "משחקים לכל מיומנות" },
      { src: "/screenshots/he/3_arena.jpg", caption: "דו-קרב חי עם חברים" },
      { src: "/screenshots/he/4_reward.jpg", caption: "צוברים XP ופותחים הישגים" },
    ],
  },
  features: {
    title: "מה יש",
    accent: "באפליקציה",
    lead:
      "משחקים קצרים על בסיס משימות קלאסיות של הפסיכולוגיה הקוגניטיבית, מקובצים לפי המיומנות שהם מאמנים: זיכרון, קשב, מהירות חשיבה, היגיון ואינטליגנציה רגשית.",
    items: [
      {
        icon: "brain",
        title: "26 משחקי חשיבה",
        body:
          "מבחן סטרופ, טבלאות שולטה, מטריצת זיכרון, סודוקו, אנגרמות, נחשו את הרגש ועוד. כל משחק מאמן זיכרון, קשב, מהירות, היגיון או אינטליגנציה רגשית. 13 משחקים בחינם לתמיד, השאר ב-Premium.",
      },
      {
        icon: "timer",
        title: "תוכנית יומית של חמש דקות",
        body: "אימונים קצרים, תוכנית לכל יום ותזכורת בשעה שנוחה לך. מאריכים את הרצף בלי לוותר על הערב.",
      },
      {
        icon: "users",
        title: "דו-קרב עם חברים",
        body:
          "באתגר היומי של הזירה כולם פותרים את אותה משימה; בדו-קרב חי משחקים ישירות מול חבר. זמין במכשירי Android.",
      },
      {
        icon: "target",
        title: "קושי שמתאים את עצמו",
        body:
          "לרוב המשחקים יש עד 80 רמות. מצליחים – הרמה עולה; לא מצליחים – היא יורדת: מספיק קשה כדי לא להשתעמם, ובלי מבוי סתום.",
      },
      {
        icon: "trophy",
        title: "רצפים, XP והישגים",
        body: "יותר מ-100 הישגים, רצפים יומיים ונקודות ניסיון הופכים את ההתמדה לגלויה.",
      },
      {
        icon: "shield",
        title: "בלי פרסומות, 41 שפות",
        body:
          "אין פרסומות בין המשחקים. האפליקציה זמינה ב-41 שפות, כולל עברית – מאנגלית וספרדית ועד פינית, הינדי ותאית.",
      },
    ],
  },
  faq: {
    title: "שאלות נפוצות",
    lead: "תשובות קצרות. אם משהו חסר, יש {support}.",
    supportLink: "דף תמיכה",
    items: [
      {
        q: "כמה זמן זה לוקח?",
        a: "אימון אחד לוקח בערך חמש דקות: בוחרים משחק או הולכים לפי התוכנית היומית. מי שרוצה עוד – ממשיך לשחק.",
      },
      {
        q: "זה באמת מבוסס על מדע?",
        a: "המשחקים מבוססים על משימות קלאסיות של הפסיכולוגיה הקוגניטיבית: מבחן סטרופ, טבלת שולטה, תרגילי זמן תגובה וזיכרון עבודה. Brainura היא אפליקציה לאימון ולהנאה, לא מכשיר רפואי, ואנחנו לא טוענים שהיא מאבחנת, מטפלת או מגינה מפני מחלה כלשהי.",
      },
      {
        q: "כמה עולה האפליקציה?",
        a: "ההתקנה בחינם. 13 משחקים בחינם לתמיד. השאר ב-Premium – מינוי שאפשר לקנות ב-Android לחודש או לשנה. המחיר תלוי במדינה ומוצג בחנות (למשל בארה\"ב 5.99 דולר לחודש או 21.99 דולר לשנה). אפליקציית ה-iPhone כרגע בחינם.",
      },
      {
        q: "צריך חשבון?",
        a: "לא. בלי הרשמה: פותחים את האפליקציה ומתחילים. רוב המשחקים עובדים בלי אינטרנט; הזירה ועוד כמה פונקציות צריכות אינטרנט.",
      },
      {
        q: "ההתקדמות מסתנכרנת בין iPhone ל-Android?",
        a: "עדיין לא. ל-Brainura אין חשבונות, כך שההתקדמות נשארת במכשיר שבו נצברה. המינוי נקנה דרך Apple או Google, ולכן רכישה בפלטפורמה אחת לא עוברת אוטומטית לשנייה.",
      },
      {
        q: "למי האפליקציה מתאימה?",
        a: "לכל מי שמחפש אימון מוח יומי וקצר. הקושי נע בין קל לקשה מאוד: גם מתחילים וגם חובבי חידות ימצאו את הרמה שלהם.",
      },
      {
        q: "מה זה תוסף Chrome?",
        a: "תוסף חינמי עם 6 משחקים להפסקה קצרה למוח באמצע יום העבודה. מתקינים אותו מחנות Chrome Web Store בכפתור למעלה.",
      },
    ],
  },
  cta: {
    title: "האימון הראשון של חמש דקות – כבר היום",
    body: "התקנה בחינם. 13 משחקים בחינם לתמיד.",
    play: "זמין ב-Google Play",
    apple: "להורדה מ-App Store",
    chrome: "הוספת תוסף Chrome",
    help: "צריכים עזרה? {link}.",
    helpLink: "כתבו לנו",
  },
  catalog: {
    title: "מבחנים, משחקים ומאמרים",
    lead: "אפשר לנסות אימון מוח ישר בדפדפן ולראות איך זה עובד.",
  },
};
// فارسی (05.12.2026): در اپلیکیشن فارسی 21 بازی از 26 (بازی‌های حروف و خواندن برای خط پیوسته پنهان‌اند)، 11 بازی رایگان.
// در ایران پرداخت از Google Play ممکن نیست — بازی‌های رایگان را اول می‌گوییم. تصاویر هنوز انگلیسی‌اند (capture_web.py --lang fa).
const FA: Landing = {
  meta: {
    title: "Brainura – تمرین ذهن روزی 5 دقیقه",
    description:
      "ذهنتان را روزی پنج دقیقه تمرین دهید: 25 بازی کوتاه برای حافظه، تمرکز، سرعت فکر و منطق. 41 زبان، برنامه‌ی روزانه، زنجیره‌ی روزها، بدون تبلیغ.",
  },
  badge: "25 بازی فکری · بدون تبلیغ",
  h1: { before: "تمرین ذهن ", nowrap: "5 دقیقه", accent: " در روز", after: "." },
  lead:
    "Brainura مجموعه‌ای از بازی‌های فکری کوتاه برای تمرین حافظه، تمرکز، سرعت و منطق است. تنها بازی کنید یا دوستانتان را به چالش بکشید، برنامه‌ی روزانه را دنبال کنید و ببینید زنجیره‌ی روزهایتان بلندتر می‌شود. بدون تبلیغ.",
  stores: {
    playTop: "دریافت از",
    playName: "Google Play",
    appleTop: "دانلود از",
    appleName: "App Store",
    chromeTop: "افزودن به Chrome",
    chromeName: "افزونه‌ی Chrome",
    note: "نصب رایگان · 12 بازی برای همیشه رایگان",
  },
  areas: ["حافظه", "تمرکز", "سرعت فکر", "منطق", "هوش هیجانی"],
  screenshots: {
    title: "این‌طور است",
    lead: "نگاهی به اپلیکیشن Android: تمرین روزانه، میدان، فهرست بازی‌ها و جایزه‌ها.",
    shots: [
      { src: "/screenshots/fa/1_hero.jpg", caption: "تمرین روزانه‌ی پنج‌دقیقه‌ای شما" },
      { src: "/screenshots/fa/2_catalog.jpg", caption: "بازی‌هایی برای هر مهارت" },
      { src: "/screenshots/fa/3_arena.jpg", caption: "رقابت زنده با دوستان" },
      { src: "/screenshots/fa/4_reward.jpg", caption: "امتیاز جمع کنید و دستاورد باز کنید" },
    ],
  },
  features: {
    title: "چه چیزهایی",
    accent: "در اپلیکیشن هست",
    lead:
      "بازی‌های کوتاه بر پایه‌ی تکالیف کلاسیک روان‌شناسی شناختی، دسته‌بندی‌شده بر اساس مهارتی که تمرین می‌دهند: حافظه، تمرکز، سرعت فکر، منطق و هوش هیجانی.",
    items: [
      {
        icon: "brain",
        title: "25 بازی فکری",
        body:
          "«تست استروپ»، «جدول‌های شولته»، «ماتریس ذهن»، سودوکو، «تشخیص احساس» و بازی‌های دیگر. هر بازی حافظه، تمرکز، سرعت، منطق یا هوش هیجانی را تمرین می‌دهد. 12 بازی برای همیشه رایگان است و بقیه در Premium.",
      },
      {
        icon: "timer",
        title: "برنامه‌ی روزانه‌ی پنج‌دقیقه‌ای",
        body: "تمرین‌های کوتاه، برنامه برای هر روز و یادآوری در ساعتی که خودتان انتخاب می‌کنید. زنجیره‌ی روزها را بلندتر کنید بدون اینکه شبتان را فدا کنید.",
      },
      {
        icon: "users",
        title: "رقابت با دوستان",
        body:
          "در چالش روزانه‌ی میدان همه یک تکلیف را حل می‌کنند؛ در رقابت زنده مستقیم با یک دوست بازی می‌کنید. روی دستگاه‌های Android.",
      },
      {
        icon: "target",
        title: "سختی‌ای که هماهنگ می‌شود",
        body:
          "بیشتر بازی‌ها تا 80 سطح دارند. اگر موفق شوید سطح بالا می‌رود و اگر نه پایین می‌آید: آن‌قدر سخت که حوصله‌تان سر نرود، و بدون بن‌بست.",
      },
      {
        icon: "trophy",
        title: "زنجیره‌ی روزها، امتیاز و دستاورد",
        body: "بیش از 100 دستاورد، زنجیره‌ی روزانه و امتیاز تجربه پیوستگی شما را نشان می‌دهند.",
      },
      {
        icon: "shield",
        title: "بدون تبلیغ، 41 زبان",
        body:
          "بین بازی‌ها تبلیغی نیست. اپلیکیشن به 41 زبان در دسترس است، از جمله فارسی – از انگلیسی و اسپانیایی تا فنلاندی، هندی و تایلندی.",
      },
    ],
  },
  faq: {
    title: "پرسش‌های متداول",
    lead: "پاسخ‌های کوتاه. اگر چیزی کم بود، به {support} سر بزنید.",
    supportLink: "صفحه‌ی پشتیبانی",
    items: [
      {
        q: "چقدر وقت لازم است؟",
        a: "یک تمرین حدود پنج دقیقه طول می‌کشد: هر بازی‌ای را انتخاب کنید یا برنامه‌ی روزانه را دنبال کنید. اگر بیشتر خواستید، ادامه دهید.",
      },
      {
        q: "واقعاً بر پایه‌ی علم است؟",
        a: "بازی‌ها بر پایه‌ی تکالیف کلاسیک روان‌شناسی شناختی‌اند: آزمون استروپ، جدول شولت، تمرین‌های سرعت عکس‌العمل و حافظه‌ی کاری. Brainura اپلیکیشنی برای تمرین و سرگرمی است، نه وسیله‌ی پزشکی، و ادعا نمی‌کنیم که بیماری‌ای را تشخیص می‌دهد، درمان می‌کند یا از آن پیشگیری می‌کند.",
      },
      {
        q: "اپلیکیشن چقدر هزینه دارد؟",
        a: "نصب رایگان است و 12 بازی برای همیشه رایگان‌اند. بقیه در Premium است – اشتراکی که در Android ماهانه یا سالانه خریده می‌شود. قیمت به کشور بستگی دارد و در فروشگاه نشان داده می‌شود. در ایران پرداخت از Google Play در دسترس نیست، ولی بازی‌های رایگان بدون محدودیت کار می‌کنند. اپلیکیشن iPhone فعلاً رایگان است.",
      },
      {
        q: "حساب کاربری لازم است؟",
        a: "نه. بدون ثبت‌نام: اپلیکیشن را باز کنید و شروع کنید. بیشتر بازی‌ها بدون اینترنت کار می‌کنند؛ میدان و چند امکان دیگر به اینترنت نیاز دارند.",
      },
      {
        q: "پیشرفت بین iPhone و Android همگام می‌شود؟",
        a: "هنوز نه. Brainura حساب کاربری ندارد، پس پیشرفت روی دستگاهی می‌ماند که در آن جمع شده است. اشتراک از Apple یا Google خریده می‌شود و خرید روی یک پلتفرم خودکار به دیگری منتقل نمی‌شود.",
      },
      {
        q: "اپلیکیشن برای چه کسانی است؟",
        a: "برای هر کسی که تمرین ذهنی کوتاه و روزانه می‌خواهد. سختی از آسان تا خیلی سخت است: هم تازه‌کارها و هم علاقه‌مندان معما سطح خودشان را پیدا می‌کنند.",
      },
      {
        q: "افزونه‌ی Chrome چیست؟",
        a: "افزونه‌ای رایگان با 6 بازی برای استراحت کوتاه ذهن وسط روز کاری. از Chrome Web Store با دکمه‌ی بالا نصبش کنید.",
      },
    ],
  },
  cta: {
    title: "اولین تمرین پنج‌دقیقه‌ای را همین امروز شروع کنید",
    body: "نصب رایگان. 12 بازی برای همیشه رایگان.",
    play: "دریافت از Google Play",
    apple: "دانلود از App Store",
    chrome: "افزودن افزونه‌ی Chrome",
    help: "کمک لازم دارید؟ {link}.",
    helpLink: "برای ما بنویسید",
  },
  catalog: {
    title: "تست‌ها، بازی‌ها و مقاله‌ها",
    lead: "تمرین ذهن را همین‌جا در مرورگر امتحان کنید و ببینید چطور کار می‌کند.",
  },
};
// اردو (05.12.2026): اردو ایپ میں 26 میں سے 21 گیمز (حروف اور پڑھنے کے گیمز جڑی ہوئی تحریر کی وجہ سے چھپے ہیں)، 11 مفت۔
// تصاویر ابھی انگریزی ہیں (capture_web.py --lang ur)۔
const UR: Landing = {
  meta: {
    title: "Brainura – روزانہ 5 منٹ دماغی ورزش",
    description:
      "روزانہ پانچ منٹ دماغ کی ورزش: یادداشت، توجہ، سوچ کی رفتار اور منطق کے 25 مختصر گیمز۔ 41 زبانیں، روزانہ پروگرام، اسٹریک، اشتہارات کے بغیر۔",
  },
  badge: "25 دماغی کھیل · اشتہارات کے بغیر",
  h1: { before: "دماغی ورزش، ", nowrap: "5 منٹ", accent: " روزانہ", after: "۔" },
  lead:
    "Brainura یادداشت، توجہ، رفتار اور منطق کی ورزش کے لیے مختصر دماغی کھیلوں کا مجموعہ ہے۔ اکیلے کھیلیں یا دوستوں کو چیلنج دیں، روزانہ پروگرام پر چلیں اور اپنی اسٹریک بڑھتی دیکھیں۔ اشتہارات کے بغیر۔",
  stores: {
    playTop: "حاصل کریں",
    playName: "Google Play",
    appleTop: "ڈاؤن لوڈ کریں",
    appleName: "App Store",
    chromeTop: "Chrome میں شامل کریں",
    chromeName: "Chrome ایکسٹینشن",
    note: "مفت انسٹال · 12 گیمز ہمیشہ مفت",
  },
  areas: ["یادداشت", "توجہ", "سوچ کی رفتار", "منطق", "جذباتی ذہانت"],
  screenshots: {
    title: "یہ ایسا دکھتا ہے",
    lead: "Android ایپ کی ایک جھلک: روزانہ ورزش، ارینا، گیمز کی فہرست اور انعامات۔",
    shots: [
      { src: "/screenshots/ur/1_hero.jpg", caption: "آپ کی روزانہ پانچ منٹ کی ورزش" },
      { src: "/screenshots/ur/2_catalog.jpg", caption: "ہر مہارت کے لیے گیمز" },
      { src: "/screenshots/ur/3_arena.jpg", caption: "دوستوں سے براہِ راست مقابلہ" },
      { src: "/screenshots/ur/4_reward.jpg", caption: "پوائنٹس جمع کریں، کامیابیاں کھولیں" },
    ],
  },
  features: {
    title: "ایپ میں",
    accent: "کیا ہے",
    lead:
      "علمی نفسیات کے کلاسیکی تجربات پر مبنی مختصر گیمز، اس مہارت کے لحاظ سے جو وہ تربیت دیتے ہیں: یادداشت، توجہ، سوچ کی رفتار، منطق اور جذباتی ذہانت۔",
    items: [
      {
        icon: "brain",
        title: "25 دماغی کھیل",
        body:
          "«اسٹروپ ٹیسٹ»، «شلٹے ٹیبل»، «میموری میٹرکس»، سڈوکو، «جذبہ پہچانیں» اور بہت کچھ۔ ہر گیم یادداشت، توجہ، رفتار، منطق یا جذباتی ذہانت کی ورزش کرواتا ہے۔ 12 گیمز ہمیشہ مفت ہیں، باقی پریمیم میں۔",
      },
      {
        icon: "timer",
        title: "روزانہ پانچ منٹ کا پروگرام",
        body: "مختصر ورزشیں، ہر دن کا منصوبہ اور آپ کے چنے ہوئے وقت پر یاد دہانی۔ اسٹریک بڑھائیں، شام قربان کیے بغیر۔",
      },
      {
        icon: "users",
        title: "دوستوں سے مقابلہ",
        body:
          "ارینا کے روزانہ چیلنج میں سب ایک ہی کام حل کرتے ہیں؛ لائیو مقابلے میں آپ سیدھے ایک دوست کے خلاف کھیلتے ہیں۔ Android آلات پر۔",
      },
      {
        icon: "target",
        title: "مشکل جو آپ کے مطابق بدلتی ہے",
        body:
          "زیادہ تر گیمز میں 80 تک لیول ہیں۔ کامیابی پر لیول بڑھتا ہے، ناکامی پر کم ہوتا ہے: اتنا مشکل کہ بوریت نہ ہو، اور کہیں پھنسنے کا ڈر نہیں۔",
      },
      {
        icon: "trophy",
        title: "اسٹریک، پوائنٹس اور کامیابیاں",
        body: "100 سے زیادہ کامیابیاں، روزانہ اسٹریک اور تجربے کے پوائنٹس آپ کی باقاعدگی دکھاتے ہیں۔",
      },
      {
        icon: "shield",
        title: "اشتہارات کے بغیر، 41 زبانیں",
        body:
          "گیمز کے بیچ کوئی اشتہار نہیں۔ ایپ اردو سمیت 41 زبانوں میں دستیاب ہے – انگریزی اور ہسپانوی سے فِنش، ہندی اور تھائی تک۔",
      },
    ],
  },
  faq: {
    title: "اکثر پوچھے جانے والے سوالات",
    lead: "مختصر جوابات۔ اگر کچھ رہ جائے تو {support} دیکھیں۔",
    supportLink: "مدد کا صفحہ",
    items: [
      {
        q: "کتنا وقت چاہیے؟",
        a: "ایک ورزش تقریباً پانچ منٹ کی ہوتی ہے: کوئی بھی گیم چنیں یا روزانہ پروگرام پر چلیں۔ زیادہ دل چاہے تو کھیلتے رہیں۔",
      },
      {
        q: "کیا یہ واقعی سائنس پر مبنی ہے؟",
        a: "گیمز علمی نفسیات کے کلاسیکی تجربات پر بنے ہیں: اسٹروپ ٹیسٹ، شلٹے ٹیبل، ری ایکشن ٹائم اور ورکنگ میموری کی مشقیں۔ Brainura ورزش اور تفریح کی ایپ ہے، طبی آلہ نہیں، اور ہم کسی بیماری کی تشخیص، علاج یا روک تھام کا دعویٰ نہیں کرتے۔",
      },
      {
        q: "ایپ کی قیمت کیا ہے؟",
        a: "انسٹال مفت ہے اور 12 گیمز ہمیشہ مفت ہیں۔ باقی پریمیم میں ہیں – Android پر ماہانہ یا سالانہ سبسکرپشن۔ قیمت ملک کے لحاظ سے ہے اور اسٹور میں دکھائی جاتی ہے۔ iPhone ایپ فی الحال مفت ہے۔",
      },
      {
        q: "کیا اکاؤنٹ ضروری ہے؟",
        a: "نہیں۔ رجسٹریشن کے بغیر: ایپ کھولیں اور شروع کریں۔ زیادہ تر گیمز انٹرنیٹ کے بغیر چلتے ہیں؛ ارینا اور کچھ دوسری سہولتوں کو انٹرنیٹ چاہیے۔",
      },
      {
        q: "کیا iPhone اور Android کے درمیان پیش رفت منتقل ہوتی ہے؟",
        a: "ابھی نہیں۔ Brainura میں اکاؤنٹ نہیں، اس لیے پیش رفت اسی آلے پر رہتی ہے جہاں جمع ہوئی۔ سبسکرپشن Apple یا Google سے خریدی جاتی ہے اور ایک پلیٹ فارم کی خریداری خود بخود دوسرے پر نہیں جاتی۔",
      },
      {
        q: "ایپ کس کے لیے ہے؟",
        a: "ہر اس شخص کے لیے جو روزانہ مختصر ذہنی ورزش چاہتا ہے۔ مشکل آسان سے بہت مشکل تک ہے: نئے کھلاڑی اور پہیلیوں کے شوقین دونوں اپنا لیول پا لیتے ہیں۔",
      },
      {
        q: "Chrome ایکسٹینشن کیا ہے؟",
        a: "6 گیمز والی مفت ایکسٹینشن، کام کے دن میں دماغ کے مختصر وقفے کے لیے۔ اوپر والے بٹن سے Chrome Web Store سے انسٹال کریں۔",
      },
    ],
  },
  cta: {
    title: "پانچ منٹ کی پہلی ورزش آج ہی شروع کریں",
    body: "مفت انسٹال۔ 12 گیمز ہمیشہ مفت۔",
    play: "Google Play پر حاصل کریں",
    apple: "App Store سے ڈاؤن لوڈ کریں",
    chrome: "Chrome ایکسٹینشن شامل کریں",
    help: "مدد چاہیے؟ {link}۔",
    helpLink: "ہمیں لکھیں",
  },
  catalog: {
    title: "ٹیسٹ، گیمز اور مضامین",
    lead: "دماغی ورزش یہیں براؤزر میں آزمائیں اور دیکھیں کہ یہ کیسے کام کرتی ہے۔",
  },
};
// हिन्दी (05.12.2026): हिन्दी ऐप में 26 में से 21 गेम (अक्षर और पढ़ने वाले गेम अबुगिडा की वजह से छिपे हैं), 11 मुफ़्त।
// तस्वीरें अभी अंग्रेज़ी हैं (capture_web.py --lang hi)।
const HI: Landing = {
  meta: {
    title: "Brainura – रोज़ 5 मिनट की ब्रेन ट्रेनिंग",
    description:
      "रोज़ पाँच मिनट दिमाग़ की कसरत: याददाश्त, ध्यान, सोचने की गति और तर्क के 25 छोटे गेम। 41भाषाएँ, रोज़ का प्लान, स्ट्रीक, बिना विज्ञापन।",
  },
  badge: "25 ब्रेन गेम · बिना विज्ञापन",
  h1: { before: "ब्रेन ट्रेनिंग, ", nowrap: "5 मिनट", accent: " रोज़", after: "।" },
  lead:
    "Brainura याददाश्त, ध्यान, गति और तर्क की कसरत के लिए छोटे ब्रेन गेम का संग्रह है। अकेले खेलें या दोस्तों को चुनौती दें, रोज़ के प्लान पर चलें और अपनी स्ट्रीक बढ़ती देखें। बिना विज्ञापन।",
  stores: {
    playTop: "पाएँ",
    playName: "Google Play",
    appleTop: "डाउनलोड करें",
    appleName: "App Store",
    chromeTop: "Chrome में जोड़ें",
    chromeName: "Chrome एक्सटेंशन",
    note: "मुफ़्त इंस्टॉल · 12 गेम हमेशा मुफ़्त",
  },
  areas: ["याददाश्त", "ध्यान", "सोचने की गति", "तर्क", "भावनात्मक बुद्धि"],
  screenshots: {
    title: "ऐसा दिखता है",
    lead: "Android ऐप की एक झलक: रोज़ की ट्रेनिंग, एरीना, गेम की सूची और इनाम।",
    shots: [
      { src: "/screenshots/hi/1_hero.jpg", caption: "आपकी रोज़ की पाँच मिनट की ट्रेनिंग" },
      { src: "/screenshots/hi/2_catalog.jpg", caption: "हर कौशल के लिए गेम" },
      { src: "/screenshots/hi/3_arena.jpg", caption: "दोस्तों से लाइव मुक़ाबला" },
      { src: "/screenshots/hi/4_reward.jpg", caption: "पॉइंट जमा करें, उपलब्धियाँ खोलें" },
    ],
  },
  features: {
    title: "ऐप में",
    accent: "क्या है",
    lead:
      "संज्ञानात्मक मनोविज्ञान के क्लासिक प्रयोगों पर बने छोटे गेम, उस कौशल के हिसाब से जिसकी वे कसरत कराते हैं: याददाश्त, ध्यान, सोचने की गति, तर्क और भावनात्मक बुद्धि।",
    items: [
      {
        icon: "brain",
        title: "25 ब्रेन गेम",
        body:
          "«स्ट्रूप टेस्ट», «शुल्टे टेबल», «मेमोरी मैट्रिक्स», सुडोकू, «भावना पहचानें» और बहुत कुछ। हर गेम याददाश्त, ध्यान, गति, तर्क या भावनात्मक बुद्धि की कसरत कराता है। 12 गेम हमेशा मुफ़्त हैं, बाक़ी Premium में।",
      },
      {
        icon: "timer",
        title: "रोज़ पाँच मिनट का प्लान",
        body: "छोटी कसरतें, हर दिन का प्लान और आपके चुने समय पर याद दिलाना। स्ट्रीक बढ़ाएँ, शाम क़ुर्बान किए बिना।",
      },
      {
        icon: "users",
        title: "दोस्तों से मुक़ाबला",
        body:
          "एरीना की रोज़ की चुनौती में सब एक ही काम हल करते हैं; लाइव मुक़ाबले में सीधे एक दोस्त के ख़िलाफ़ खेलें। Android डिवाइस पर।",
      },
      {
        icon: "target",
        title: "मुश्किल जो आपके हिसाब से बदलती है",
        body:
          "ज़्यादातर गेम में 80 तक लेवल हैं। कामयाबी पर लेवल बढ़ता है, नाकामी पर घटता है: इतना मुश्किल कि बोरियत न हो, और कहीं अटकने का डर नहीं।",
      },
      {
        icon: "trophy",
        title: "स्ट्रीक, पॉइंट और उपलब्धियाँ",
        body: "100 से ज़्यादा उपलब्धियाँ, रोज़ की स्ट्रीक और अनुभव के पॉइंट आपकी नियमितता दिखाते हैं।",
      },
      {
        icon: "shield",
        title: "बिना विज्ञापन, 41 भाषाएँ",
        body:
          "गेम के बीच कोई विज्ञापन नहीं। ऐप हिन्दी समेत 41 भाषाओं में है – अंग्रेज़ी और स्पेनिश से फ़िनिश, बांग्ला और थाई तक।",
      },
    ],
  },
  faq: {
    title: "अक्सर पूछे जाने वाले सवाल",
    lead: "छोटे जवाब। कुछ छूट जाए तो {support} देखें।",
    supportLink: "सहायता पेज",
    items: [
      {
        q: "कितना समय चाहिए?",
        a: "एक ट्रेनिंग लगभग पाँच मिनट की होती है: कोई भी गेम चुनें या रोज़ के प्लान पर चलें। मन हो तो खेलते रहें।",
      },
      {
        q: "क्या यह सच में विज्ञान पर आधारित है?",
        a: "गेम संज्ञानात्मक मनोविज्ञान के क्लासिक प्रयोगों पर बने हैं: स्ट्रूप टेस्ट, शुल्टे टेबल, रिएक्शन टाइम और वर्किंग मेमोरी के अभ्यास। Brainura कसरत और मनोरंजन का ऐप है, मेडिकल डिवाइस नहीं, और हम किसी बीमारी की पहचान, इलाज या रोकथाम का दावा नहीं करते।",
      },
      {
        q: "ऐप की क़ीमत क्या है?",
        a: "इंस्टॉल मुफ़्त है और 12 गेम हमेशा मुफ़्त हैं। बाक़ी Premium में हैं – Android पर मासिक या सालाना सदस्यता। क़ीमत देश के हिसाब से है और स्टोर में दिखती है। iPhone ऐप अभी मुफ़्त है।",
      },
      {
        q: "क्या खाता ज़रूरी है?",
        a: "नहीं। बिना रजिस्ट्रेशन: ऐप खोलें और शुरू करें। ज़्यादातर गेम इंटरनेट के बिना चलते हैं; एरीना और कुछ और सुविधाओं को इंटरनेट चाहिए।",
      },
      {
        q: "क्या iPhone और Android के बीच प्रगति सिंक होती है?",
        a: "अभी नहीं। Brainura में खाता नहीं है, इसलिए प्रगति उसी डिवाइस पर रहती है जहाँ जमा हुई। सदस्यता Apple या Google से ख़रीदी जाती है और एक प्लेटफ़ॉर्म की ख़रीद अपने आप दूसरे पर नहीं जाती।",
      },
      {
        q: "ऐप किसके लिए है?",
        a: "हर उस व्यक्ति के लिए जो रोज़ छोटी दिमाग़ी कसरत चाहता है। मुश्किल आसान से बहुत मुश्किल तक है: नए खिलाड़ी और पहेलियों के शौक़ीन दोनों अपना लेवल पा लेते हैं।",
      },
      {
        q: "Chrome एक्सटेंशन क्या है?",
        a: "6 गेम वाला मुफ़्त एक्सटेंशन, काम के दिन में दिमाग़ के छोटे ब्रेक के लिए। ऊपर वाले बटन से Chrome Web Store से इंस्टॉल करें।",
      },
    ],
  },
  cta: {
    title: "पाँच मिनट की पहली ट्रेनिंग आज ही शुरू करें",
    body: "मुफ़्त इंस्टॉल। 12 गेम हमेशा मुफ़्त।",
    play: "Google Play पर पाएँ",
    apple: "App Store से डाउनलोड करें",
    chrome: "Chrome एक्सटेंशन जोड़ें",
    help: "मदद चाहिए? {link}।",
    helpLink: "हमें लिखें",
  },
  catalog: {
    title: "टेस्ट, गेम और लेख",
    lead: "ब्रेन ट्रेनिंग यहीं ब्राउज़र में आज़माएँ और देखें कि यह कैसे काम करती है।",
  },
};
// मराठी (05.12.2026): मराठी ॲपमध्ये 26 पैकी 21 गेम (अक्षरांचे आणि वाचनाचे गेम अबुगिडामुळे लपवलेले), 11 मोफत.
// चित्रे अजून इंग्रजी आहेत (capture_web.py --lang mr).
const MR: Landing = {
  meta: {
    title: "Brainura – रोज 5 मिनिटांचे ब्रेन ट्रेनिंग",
    description:
      "रोज पाच मिनिटे मेंदूचा व्यायाम: स्मरणशक्ती, लक्ष, विचारांचा वेग आणि तर्क यांचे 25 छोटे गेम. 41भाषा, रोजची योजना, स्ट्रीक, जाहिरातींशिवाय.",
  },
  badge: "25 मेंदूचे खेळ · जाहिरातींशिवाय",
  h1: { before: "ब्रेन ट्रेनिंग, ", nowrap: "5 मिनिटे", accent: " रोज", after: "." },
  lead:
    "Brainura हा स्मरणशक्ती, लक्ष, वेग आणि तर्क यांच्या व्यायामासाठी छोट्या मेंदूच्या खेळांचा संग्रह आहे. एकटे खेळा किंवा मित्रांना आव्हान द्या, रोजच्या योजनेनुसार चला आणि तुमची स्ट्रीक वाढताना पाहा. जाहिरातींशिवाय.",
  stores: {
    playTop: "मिळवा",
    playName: "Google Play",
    appleTop: "डाउनलोड करा",
    appleName: "App Store",
    chromeTop: "Chrome मध्ये जोडा",
    chromeName: "Chrome एक्सटेंशन",
    note: "मोफत इन्स्टॉल · 12 गेम कायम मोफत",
  },
  areas: ["स्मरणशक्ती", "लक्ष", "विचारांचा वेग", "तर्क", "भावनिक बुद्धिमत्ता"],
  screenshots: {
    title: "असे दिसते",
    lead: "Android ॲपची एक झलक: रोजचे ट्रेनिंग, अरेना, गेमची यादी आणि बक्षिसे.",
    shots: [
      { src: "/screenshots/mr/1_hero.jpg", caption: "तुमचे रोजचे पाच मिनिटांचे ट्रेनिंग" },
      { src: "/screenshots/mr/2_catalog.jpg", caption: "प्रत्येक कौशल्यासाठी गेम" },
      { src: "/screenshots/mr/3_arena.jpg", caption: "मित्रांशी थेट सामना" },
      { src: "/screenshots/mr/4_reward.jpg", caption: "गुण मिळवा, यश अनलॉक करा" },
    ],
  },
  features: {
    title: "ॲपमध्ये",
    accent: "काय आहे",
    lead:
      "बोधात्मक मानसशास्त्रातील क्लासिक प्रयोगांवर आधारित छोटे गेम, ते ज्या कौशल्याचा व्यायाम करतात त्यानुसार: स्मरणशक्ती, लक्ष, विचारांचा वेग, तर्क आणि भावनिक बुद्धिमत्ता.",
    items: [
      {
        icon: "brain",
        title: "25 मेंदूचे खेळ",
        body:
          "«स्ट्रूप टेस्ट», «शुल्टे टेबल», «मेमरी मॅट्रिक्स», सुडोकू, «भावना ओळखा» आणि बरेच काही. प्रत्येक गेम स्मरणशक्ती, लक्ष, वेग, तर्क किंवा भावनिक बुद्धिमत्तेचा व्यायाम करतो. 12 गेम कायम मोफत आहेत, बाकी Premium मध्ये.",
      },
      {
        icon: "timer",
        title: "रोज पाच मिनिटांची योजना",
        body: "छोटे व्यायाम, प्रत्येक दिवसाची योजना आणि तुम्ही निवडलेल्या वेळी आठवण. संध्याकाळ खर्च न करता स्ट्रीक वाढवा.",
      },
      {
        icon: "users",
        title: "मित्रांशी स्पर्धा",
        body:
          "अरेनाच्या रोजच्या आव्हानात सगळे एकच काम सोडवतात; थेट सामन्यात तुम्ही थेट एका मित्राविरुद्ध खेळता. Android डिव्हाइसवर.",
      },
      {
        icon: "target",
        title: "तुमच्याप्रमाणे बदलणारी काठिण्यपातळी",
        body:
          "बहुतेक गेममध्ये 80 पर्यंत लेव्हल आहेत. यश मिळाले की लेव्हल वाढतो, नाही मिळाले की कमी होतो: कंटाळा येणार नाही इतके अवघड, आणि अडकण्याची भीती नाही.",
      },
      {
        icon: "trophy",
        title: "स्ट्रीक, गुण आणि यश",
        body: "100 पेक्षा जास्त यश, रोजची स्ट्रीक आणि अनुभवाचे गुण तुमचे सातत्य दाखवतात.",
      },
      {
        icon: "shield",
        title: "जाहिरातींशिवाय, 41 भाषा",
        body:
          "गेमच्या मध्ये जाहिरात नाही. ॲप मराठीसह 41 भाषांमध्ये आहे – इंग्रजी आणि स्पॅनिशपासून फिनिश, हिंदी आणि थाईपर्यंत.",
      },
    ],
  },
  faq: {
    title: "नेहमी विचारले जाणारे प्रश्न",
    lead: "छोटी उत्तरे. काही राहिले तर {support} पाहा.",
    supportLink: "मदत पेज",
    items: [
      {
        q: "किती वेळ लागतो?",
        a: "एक ट्रेनिंग सुमारे पाच मिनिटांचे असते: कोणताही गेम निवडा किंवा रोजच्या योजनेनुसार चला. आणखी खेळावेसे वाटले तर खेळत राहा.",
      },
      {
        q: "हे खरोखर विज्ञानावर आधारित आहे का?",
        a: "गेम बोधात्मक मानसशास्त्रातील क्लासिक प्रयोगांवर आधारित आहेत: स्ट्रूप टेस्ट, शुल्टे टेबल, प्रतिक्रिया वेळ आणि वर्किंग मेमरीचे व्यायाम. Brainura हे व्यायाम आणि मनोरंजनाचे ॲप आहे, वैद्यकीय उपकरण नाही, आणि आम्ही कोणत्याही आजाराचे निदान, उपचार किंवा प्रतिबंध करण्याचा दावा करत नाही.",
      },
      {
        q: "ॲपची किंमत किती?",
        a: "इन्स्टॉल मोफत आहे आणि 12 गेम कायम मोफत आहेत. बाकी Premium मध्ये आहेत – Android वर मासिक किंवा वार्षिक सदस्यता. किंमत देशानुसार असते आणि स्टोअरमध्ये दिसते. iPhone ॲप सध्या मोफत आहे.",
      },
      {
        q: "खाते आवश्यक आहे का?",
        a: "नाही. नोंदणीशिवाय: ॲप उघडा आणि सुरू करा. बहुतेक गेम इंटरनेटशिवाय चालतात; अरेना आणि काही इतर सुविधांना इंटरनेट लागते.",
      },
      {
        q: "iPhone आणि Android मध्ये प्रगती सिंक होते का?",
        a: "अजून नाही. Brainura मध्ये खाते नाही, त्यामुळे प्रगती ज्या डिव्हाइसवर जमा झाली तिथेच राहते. सदस्यता Apple किंवा Google कडून घेतली जाते आणि एका प्लॅटफॉर्मवरील खरेदी आपोआप दुसऱ्यावर जात नाही.",
      },
      {
        q: "ॲप कोणासाठी आहे?",
        a: "रोज छोटा मानसिक व्यायाम हवा असलेल्या प्रत्येकासाठी. काठिण्यपातळी सोप्यापासून खूप अवघडपर्यंत आहे: नवे खेळाडू आणि कोड्यांचे चाहते दोघांनाही आपला लेव्हल मिळतो.",
      },
      {
        q: "Chrome एक्सटेंशन काय आहे?",
        a: "6 गेमचे मोफत एक्सटेंशन, कामाच्या दिवसात मेंदूला छोट्या विश्रांतीसाठी. वरच्या बटणाने Chrome Web Store मधून इन्स्टॉल करा.",
      },
    ],
  },
  cta: {
    title: "पाच मिनिटांचे पहिले ट्रेनिंग आजच सुरू करा",
    body: "मोफत इन्स्टॉल. 12 गेम कायम मोफत.",
    play: "Google Play वर मिळवा",
    apple: "App Store वरून डाउनलोड करा",
    chrome: "Chrome एक्सटेंशन जोडा",
    help: "मदत हवी आहे? {link}.",
    helpLink: "आम्हाला लिहा",
  },
  catalog: {
    title: "चाचण्या, गेम आणि लेख",
    lead: "ब्रेन ट्रेनिंग इथेच ब्राउझरमध्ये करून पाहा आणि ते कसे काम करते ते बघा.",
  },
};
// नेपाली (06.12.2026): नेपाली एपमा 26 मध्ये 21 गेम (अक्षर र पढाइका गेम अबुगिडाका कारण लुकाइएका), 11 नि:शुल्क।
// तस्बिरहरू अझै अङ्ग्रेजीमा छन् (capture_web.py --lang ne)।
const NE: Landing = {
  meta: {
    title: "Brainura – दिनको 5 मिनेट ब्रेन ट्रेनिङ",
    description:
      "दिनको पाँच मिनेट दिमागको व्यायाम: स्मरण शक्ति, ध्यान, सोचको गति र तर्कका 25 छोटा गेम। 41भाषा, दैनिक योजना, स्ट्रिक, विज्ञापनबिना।",
  },
  badge: "25 दिमागी खेल · विज्ञापनबिना",
  h1: { before: "ब्रेन ट्रेनिङ, ", nowrap: "5 मिनेट", accent: " दिनमा", after: "।" },
  lead:
    "Brainura स्मरण शक्ति, ध्यान, गति र तर्कको व्यायामका लागि छोटा दिमागी खेलहरूको सङ्ग्रह हो। एक्लै खेल्नुहोस् वा साथीहरूलाई चुनौती दिनुहोस्, दैनिक योजना पछ्याउनुहोस् र आफ्नो स्ट्रिक बढेको हेर्नुहोस्। विज्ञापनबिना।",
  stores: {
    playTop: "पाउनुहोस्",
    playName: "Google Play",
    appleTop: "डाउनलोड गर्नुहोस्",
    appleName: "App Store",
    chromeTop: "Chrome मा थप्नुहोस्",
    chromeName: "Chrome एक्सटेन्सन",
    note: "नि:शुल्क इन्स्टल · 12 गेम सधैं नि:शुल्क",
  },
  areas: ["स्मरण शक्ति", "ध्यान", "सोचको गति", "तर्क", "भावनात्मक बुद्धि"],
  screenshots: {
    title: "यस्तो देखिन्छ",
    lead: "Android एपको एक झलक: दैनिक अभ्यास, एरिना, गेमको सूची र पुरस्कार।",
    shots: [
      { src: "/screenshots/ne/1_hero.jpg", caption: "तपाईंको दैनिक पाँच मिनेटको अभ्यास" },
      { src: "/screenshots/ne/2_catalog.jpg", caption: "हरेक सीपका लागि गेम" },
      { src: "/screenshots/ne/3_arena.jpg", caption: "साथीहरूसँग प्रत्यक्ष प्रतिस्पर्धा" },
      { src: "/screenshots/ne/4_reward.jpg", caption: "अङ्क जम्मा गर्नुहोस्, उपलब्धि खोल्नुहोस्" },
    ],
  },
  features: {
    title: "एपमा",
    accent: "के छ",
    lead:
      "संज्ञानात्मक मनोविज्ञानका क्लासिक प्रयोगमा आधारित छोटा गेम, तिनले अभ्यास गराउने सीपअनुसार: स्मरण शक्ति, ध्यान, सोचको गति, तर्क र भावनात्मक बुद्धि।",
    items: [
      {
        icon: "brain",
        title: "25 दिमागी खेल",
        body:
          "«स्ट्रुप टेस्ट», «शुल्टे तालिका», «मेमोरी म्याट्रिक्स», सुडोकु, «भावना पहिचान» र अरू धेरै। हरेक गेमले स्मरण शक्ति, ध्यान, गति, तर्क वा भावनात्मक बुद्धिको अभ्यास गराउँछ। 12 गेम सधैं नि:शुल्क छन्, बाँकी Premium मा।",
      },
      {
        icon: "timer",
        title: "दिनको पाँच मिनेटको योजना",
        body: "छोटा अभ्यास, हरेक दिनको योजना र तपाईंले छानेको समयमा सम्झना। साँझ खेर नफाली स्ट्रिक बढाउनुहोस्।",
      },
      {
        icon: "users",
        title: "साथीहरूसँग प्रतिस्पर्धा",
        body:
          "एरिनाको दैनिक चुनौतीमा सबैले एउटै काम हल गर्छन्; प्रत्यक्ष प्रतिस्पर्धामा तपाईं सिधै एक साथीविरुद्ध खेल्नुहुन्छ। Android उपकरणमा।",
      },
      {
        icon: "target",
        title: "तपाईंअनुसार बदलिने कठिनाइ",
        body:
          "धेरैजसो गेममा 80 सम्म लेभल छन्। सफल हुँदा लेभल बढ्छ, नहुँदा घट्छ: दिक्क नलाग्ने गरी गाह्रो, र कतै अड्किने डर छैन।",
      },
      {
        icon: "trophy",
        title: "स्ट्रिक, अङ्क र उपलब्धि",
        body: "100 भन्दा बढी उपलब्धि, दैनिक स्ट्रिक र अनुभवका अङ्कले तपाईंको निरन्तरता देखाउँछन्।",
      },
      {
        icon: "shield",
        title: "विज्ञापनबिना, 41 भाषा",
        body:
          "गेमहरूबीच कुनै विज्ञापन छैन। एप नेपालीसहित 41 भाषामा उपलब्ध छ – अङ्ग्रेजी र स्पेनिशदेखि फिनिस, हिन्दी र थाईसम्म।",
      },
    ],
  },
  faq: {
    title: "बारम्बार सोधिने प्रश्नहरू",
    lead: "छोटा उत्तर। केही छुट्यो भने {support} हेर्नुहोस्।",
    supportLink: "सहयोग पृष्ठ",
    items: [
      {
        q: "कति समय चाहिन्छ?",
        a: "एउटा अभ्यास करिब पाँच मिनेटको हुन्छ: कुनै पनि गेम छान्नुहोस् वा दैनिक योजना पछ्याउनुहोस्। मन लागे खेलिरहनुहोस्।",
      },
      {
        q: "के यो साँच्चै विज्ञानमा आधारित छ?",
        a: "गेमहरू संज्ञानात्मक मनोविज्ञानका क्लासिक प्रयोगमा आधारित छन्: स्ट्रुप टेस्ट, शुल्टे तालिका, प्रतिक्रिया समय र वर्किङ मेमोरीका अभ्यास। Brainura व्यायाम र मनोरञ्जनको एप हो, चिकित्सा उपकरण होइन, र हामी कुनै रोगको निदान, उपचार वा रोकथामको दाबी गर्दैनौं।",
      },
      {
        q: "एपको मूल्य कति हो?",
        a: "इन्स्टल नि:शुल्क छ र 12 गेम सधैं नि:शुल्क छन्। बाँकी Premium मा छन् – Android मा मासिक वा वार्षिक सदस्यता। मूल्य देशअनुसार हुन्छ र स्टोरमा देखिन्छ। iPhone एप अहिले नि:शुल्क छ।",
      },
      {
        q: "के खाता आवश्यक छ?",
        a: "छैन। दर्ताबिना: एप खोल्नुहोस् र सुरु गर्नुहोस्। धेरैजसो गेम इन्टरनेटबिना चल्छन्; एरिना र केही अन्य सुविधालाई इन्टरनेट चाहिन्छ।",
      },
      {
        q: "के iPhone र Android बीच प्रगति सिङ्क हुन्छ?",
        a: "अहिले होइन। Brainura मा खाता छैन, त्यसैले प्रगति जुन उपकरणमा जम्मा भयो त्यहीँ रहन्छ। सदस्यता Apple वा Google बाट किनिन्छ र एउटा प्लेटफर्मको खरिद आफैं अर्कोमा जाँदैन।",
      },
      {
        q: "एप कसका लागि हो?",
        a: "दैनिक छोटो मानसिक व्यायाम चाहने जो कोहीका लागि। कठिनाइ सजिलोदेखि धेरै गाह्रोसम्म छ: नयाँ खेलाडी र पहेलीका सौखिन दुवैले आफ्नो लेभल भेट्छन्।",
      },
      {
        q: "Chrome एक्सटेन्सन के हो?",
        a: "6 गेम भएको नि:शुल्क एक्सटेन्सन, कामको दिनमा दिमागलाई छोटो विश्रामका लागि। माथिको बटनबाट Chrome Web Store बाट इन्स्टल गर्नुहोस्।",
      },
    ],
  },
  cta: {
    title: "पाँच मिनेटको पहिलो अभ्यास आजै सुरु गर्नुहोस्",
    body: "नि:शुल्क इन्स्टल। 12 गेम सधैं नि:शुल्क।",
    play: "Google Play मा पाउनुहोस्",
    apple: "App Store बाट डाउनलोड गर्नुहोस्",
    chrome: "Chrome एक्सटेन्सन थप्नुहोस्",
    help: "सहयोग चाहियो? {link}।",
    helpLink: "हामीलाई लेख्नुहोस्",
  },
  catalog: {
    title: "परीक्षण, गेम र लेख",
    lead: "ब्रेन ट्रेनिङ यहीँ ब्राउजरमा प्रयास गर्नुहोस् र यो कसरी काम गर्छ हेर्नुहोस्।",
  },
};
// বাংলা (06.12.2026): বাংলা অ্যাপে 26টির মধ্যে 21টি গেম (অক্ষর আর পড়ার গেম আবুগিডার কারণে লুকানো), 11টি বিনামূল্যে।
// ছবিগুলো এখনো ইংরেজিতে (capture_web.py --lang bn)।
const BN: Landing = {
  meta: {
    title: "Brainura – দিনে 5 মিনিটের ব্রেন ট্রেনিং",
    description:
      "দিনে পাঁচ মিনিট মস্তিষ্কের ব্যায়াম: স্মৃতি, মনোযোগ, চিন্তার গতি আর যুক্তির 25টি ছোট গেম। 41টি ভাষা, দৈনিক পরিকল্পনা, স্ট্রিক, বিজ্ঞাপন ছাড়া।",
  },
  badge: "25টি বুদ্ধির খেলা · বিজ্ঞাপন ছাড়া",
  h1: { before: "ব্রেন ট্রেনিং, ", nowrap: "5 মিনিট", accent: " প্রতিদিন", after: "।" },
  lead:
    "Brainura স্মৃতি, মনোযোগ, গতি আর যুক্তির ব্যায়ামের জন্য ছোট বুদ্ধির খেলার সংগ্রহ। একা খেলুন বা বন্ধুদের চ্যালেঞ্জ দিন, দৈনিক পরিকল্পনা মেনে চলুন আর আপনার স্ট্রিক বাড়তে দেখুন। বিজ্ঞাপন ছাড়া।",
  stores: {
    playTop: "পান",
    playName: "Google Play",
    appleTop: "ডাউনলোড করুন",
    appleName: "App Store",
    chromeTop: "Chrome-এ যোগ করুন",
    chromeName: "Chrome এক্সটেনশন",
    note: "বিনামূল্যে ইনস্টল · 12টি গেম সবসময় বিনামূল্যে",
  },
  areas: ["স্মৃতি", "মনোযোগ", "চিন্তার গতি", "যুক্তি", "আবেগীয় বুদ্ধিমত্তা"],
  screenshots: {
    title: "দেখতে এমন",
    lead: "Android অ্যাপের এক ঝলক: দৈনিক ট্রেনিং, এরিনা, গেমের তালিকা আর পুরস্কার।",
    shots: [
      { src: "/screenshots/bn/1_hero.jpg", caption: "আপনার দৈনিক পাঁচ মিনিটের ট্রেনিং" },
      { src: "/screenshots/bn/2_catalog.jpg", caption: "প্রতিটি দক্ষতার জন্য গেম" },
      { src: "/screenshots/bn/3_arena.jpg", caption: "বন্ধুদের সঙ্গে সরাসরি প্রতিযোগিতা" },
      { src: "/screenshots/bn/4_reward.jpg", caption: "পয়েন্ট জমান, অর্জন খুলুন" },
    ],
  },
  features: {
    title: "অ্যাপে",
    accent: "কী আছে",
    lead:
      "জ্ঞানীয় মনোবিজ্ঞানের ক্লাসিক পরীক্ষার ওপর ভিত্তি করে ছোট গেম, যে দক্ষতার ব্যায়াম করায় সেই অনুযায়ী: স্মৃতি, মনোযোগ, চিন্তার গতি, যুক্তি আর আবেগীয় বুদ্ধিমত্তা।",
    items: [
      {
        icon: "brain",
        title: "25টি বুদ্ধির খেলা",
        body:
          "«স্ট্রুপ টেস্ট», «শুল্টে টেবিল», «মেমোরি ম্যাট্রিক্স», সুডোকু, «আবেগ চিনুন» আর আরও অনেক কিছু। প্রতিটি গেম স্মৃতি, মনোযোগ, গতি, যুক্তি বা আবেগীয় বুদ্ধিমত্তার ব্যায়াম করায়। 12টি গেম সবসময় বিনামূল্যে, বাকিগুলো Premium-এ।",
      },
      {
        icon: "timer",
        title: "দিনে পাঁচ মিনিটের পরিকল্পনা",
        body: "ছোট ব্যায়াম, প্রতিদিনের পরিকল্পনা আর আপনার বেছে নেওয়া সময়ে রিমাইন্ডার। সন্ধ্যা নষ্ট না করেই স্ট্রিক বাড়ান।",
      },
      {
        icon: "users",
        title: "বন্ধুদের সঙ্গে প্রতিযোগিতা",
        body:
          "এরিনার দৈনিক চ্যালেঞ্জে সবাই একই কাজ সমাধান করে; সরাসরি প্রতিযোগিতায় সোজা একজন বন্ধুর বিরুদ্ধে খেলুন। Android ডিভাইসে।",
      },
      {
        icon: "target",
        title: "আপনার সঙ্গে বদলানো কাঠিন্য",
        body:
          "বেশিরভাগ গেমে 80টি পর্যন্ত লেভেল। সফল হলে লেভেল বাড়ে, না হলে কমে: বিরক্ত না হওয়ার মতো কঠিন, আর কোথাও আটকে যাওয়ার ভয় নেই।",
      },
      {
        icon: "trophy",
        title: "স্ট্রিক, পয়েন্ট আর অর্জন",
        body: "100-এর বেশি অর্জন, দৈনিক স্ট্রিক আর অভিজ্ঞতার পয়েন্ট আপনার ধারাবাহিকতা দেখায়।",
      },
      {
        icon: "shield",
        title: "বিজ্ঞাপন ছাড়া, 41টি ভাষা",
        body:
          "গেমের মাঝে কোনো বিজ্ঞাপন নেই। অ্যাপটি বাংলাসহ 41টি ভাষায় আছে – ইংরেজি আর স্প্যানিশ থেকে ফিনিশ, হিন্দি আর থাই পর্যন্ত।",
      },
    ],
  },
  faq: {
    title: "সচরাচর জিজ্ঞাসা",
    lead: "ছোট উত্তর। কিছু বাদ পড়লে {support} দেখুন।",
    supportLink: "সহায়তা পেজ",
    items: [
      {
        q: "কত সময় লাগে?",
        a: "একটি ট্রেনিং প্রায় পাঁচ মিনিটের: যেকোনো গেম বেছে নিন বা দৈনিক পরিকল্পনা মেনে চলুন। ইচ্ছে হলে খেলতে থাকুন।",
      },
      {
        q: "এটা কি সত্যিই বিজ্ঞানভিত্তিক?",
        a: "গেমগুলো জ্ঞানীয় মনোবিজ্ঞানের ক্লাসিক পরীক্ষার ওপর তৈরি: স্ট্রুপ টেস্ট, শুল্টে টেবিল, প্রতিক্রিয়ার সময় আর ওয়ার্কিং মেমোরির ব্যায়াম। Brainura ব্যায়াম আর বিনোদনের অ্যাপ, চিকিৎসা যন্ত্র নয়, আর আমরা কোনো রোগ নির্ণয়, চিকিৎসা বা প্রতিরোধের দাবি করি না।",
      },
      {
        q: "অ্যাপের দাম কত?",
        a: "ইনস্টল বিনামূল্যে আর 12টি গেম সবসময় বিনামূল্যে। বাকিগুলো Premium-এ – Android-এ মাসিক বা বার্ষিক সাবস্ক্রিপশন। দাম দেশ অনুযায়ী আর স্টোরে দেখা যায়। iPhone অ্যাপ এখন বিনামূল্যে।",
      },
      {
        q: "অ্যাকাউন্ট কি লাগবে?",
        a: "না। নিবন্ধন ছাড়া: অ্যাপ খুলুন আর শুরু করুন। বেশিরভাগ গেম ইন্টারনেট ছাড়া চলে; এরিনা আর কিছু সুবিধার জন্য ইন্টারনেট লাগে।",
      },
      {
        q: "iPhone আর Android-এর মধ্যে অগ্রগতি কি সিঙ্ক হয়?",
        a: "এখনো না। Brainura-তে অ্যাকাউন্ট নেই, তাই অগ্রগতি যে ডিভাইসে জমেছে সেখানেই থাকে। সাবস্ক্রিপশন Apple বা Google থেকে কেনা হয় আর এক প্ল্যাটফর্মের কেনা নিজে থেকে অন্যটিতে যায় না।",
      },
      {
        q: "অ্যাপটি কাদের জন্য?",
        a: "যে কেউ প্রতিদিন ছোট মানসিক ব্যায়াম চান তাদের জন্য। কাঠিন্য সহজ থেকে খুব কঠিন পর্যন্ত: নতুন খেলোয়াড় আর ধাঁধাপ্রেমী দুজনেই নিজের লেভেল খুঁজে পান।",
      },
      {
        q: "Chrome এক্সটেনশন কী?",
        a: "6টি গেমসহ বিনামূল্যের এক্সটেনশন, কাজের দিনে মস্তিষ্কের ছোট বিরতির জন্য। ওপরের বোতাম দিয়ে Chrome Web Store থেকে ইনস্টল করুন।",
      },
    ],
  },
  cta: {
    title: "পাঁচ মিনিটের প্রথম ট্রেনিং আজই শুরু করুন",
    body: "বিনামূল্যে ইনস্টল। 12টি গেম সবসময় বিনামূল্যে।",
    play: "Google Play-তে পান",
    apple: "App Store থেকে ডাউনলোড করুন",
    chrome: "Chrome এক্সটেনশন যোগ করুন",
    help: "সাহায্য দরকার? {link}।",
    helpLink: "আমাদের লিখুন",
  },
  catalog: {
    title: "টেস্ট, গেম আর প্রবন্ধ",
    lead: "ব্রেন ট্রেনিং এখানেই ব্রাউজারে চেষ্টা করুন আর দেখুন এটি কীভাবে কাজ করে।",
  },
};
// தமிழ் (06.12.2026): தமிழ் செயலியில் 26-இல் 21 விளையாட்டுகள் (எழுத்து, வாசிப்பு விளையாட்டுகள் அபுகிடா காரணமாக மறைக்கப்பட்டுள்ளன), 11 இலவசம்.
// படங்கள் இன்னும் ஆங்கிலத்தில் (capture_web.py --lang ta).
const TA: Landing = {
  meta: {
    title: "Brainura – நாளொன்றுக்கு 5 நிமிட மூளைப் பயிற்சி",
    description:
      "நாளொன்றுக்கு ஐந்து நிமிட மூளைப் பயிற்சி: நினைவு, கவனம், சிந்தனை வேகம், தர்க்கம் ஆகியவற்றுக்கான 25 சிறிய விளையாட்டுகள். 41 மொழிகள், தினசரித் திட்டம், தொடர்நாட்கள், விளம்பரமின்றி.",
  },
  badge: "25 மூளை விளையாட்டுகள் · விளம்பரமின்றி",
  h1: { before: "மூளைப் பயிற்சி, ", nowrap: "5 நிமிடம்", accent: " தினமும்", after: "." },
  lead:
    "Brainura என்பது நினைவு, கவனம், வேகம், தர்க்கம் ஆகியவற்றைப் பயிற்றுவிக்கும் சிறிய மூளை விளையாட்டுகளின் தொகுப்பு. தனியாக விளையாடுங்கள் அல்லது நண்பர்களுக்குச் சவால் விடுங்கள், தினசரித் திட்டத்தைப் பின்பற்றுங்கள், உங்கள் தொடர்நாட்கள் வளர்வதைப் பாருங்கள். விளம்பரமின்றி.",
  stores: {
    playTop: "பெறுக",
    playName: "Google Play",
    appleTop: "பதிவிறக்குக",
    appleName: "App Store",
    chromeTop: "Chrome-இல் சேர்",
    chromeName: "Chrome நீட்டிப்பு",
    note: "இலவசமாக நிறுவலாம் · 12 விளையாட்டுகள் எப்போதும் இலவசம்",
  },
  areas: ["நினைவு", "கவனம்", "சிந்தனை வேகம்", "தர்க்கம்", "உணர்ச்சி நுண்ணறிவு"],
  screenshots: {
    title: "இப்படித் தோன்றும்",
    lead: "Android செயலியின் ஒரு பார்வை: தினசரிப் பயிற்சி, அரங்கம், விளையாட்டுப் பட்டியல், வெகுமதிகள்.",
    shots: [
      { src: "/screenshots/ta/1_hero.jpg", caption: "உங்கள் தினசரி ஐந்து நிமிடப் பயிற்சி" },
      { src: "/screenshots/ta/2_catalog.jpg", caption: "ஒவ்வொரு திறனுக்கும் விளையாட்டுகள்" },
      { src: "/screenshots/ta/3_arena.jpg", caption: "நண்பர்களுடன் நேரடிப் போட்டி" },
      { src: "/screenshots/ta/4_reward.jpg", caption: "புள்ளிகளைச் சேருங்கள், சாதனைகளைத் திறவுங்கள்" },
    ],
  },
  features: {
    title: "செயலியில்",
    accent: "என்ன இருக்கிறது",
    lead:
      "அறிவாற்றல் உளவியலின் பாரம்பரியப் பணிகளை அடிப்படையாகக் கொண்ட சிறிய விளையாட்டுகள், அவை பயிற்றுவிக்கும் திறன்களின்படி: நினைவு, கவனம், சிந்தனை வேகம், தர்க்கம், உணர்ச்சி நுண்ணறிவு.",
    items: [
      {
        icon: "brain",
        title: "25 மூளை விளையாட்டுகள்",
        body:
          "«ஸ்ட்ரூப் சோதனை», «ஷுல்ட் அட்டவணை», «நினைவுக் கட்டம்», சுடோகு, «உணர்ச்சியைக் கண்டுபிடி» மற்றும் பல. ஒவ்வொரு விளையாட்டும் நினைவு, கவனம், வேகம், தர்க்கம் அல்லது உணர்ச்சி நுண்ணறிவைப் பயிற்றுவிக்கிறது. 12 விளையாட்டுகள் எப்போதும் இலவசம், மற்றவை Premium-இல்.",
      },
      {
        icon: "timer",
        title: "நாளொன்றுக்கு ஐந்து நிமிடத் திட்டம்",
        body: "சிறிய பயிற்சிகள், ஒவ்வொரு நாளுக்கும் ஒரு திட்டம், நீங்கள் தேர்ந்தெடுக்கும் நேரத்தில் நினைவூட்டல். மாலை முழுவதையும் செலவழிக்காமல் தொடர்நாட்களை வளர்த்துக்கொள்ளுங்கள்.",
      },
      {
        icon: "users",
        title: "நண்பர்களுடன் போட்டி",
        body:
          "அரங்கத்தின் தினசரிச் சவாலில் எல்லோரும் ஒரே பணியைத் தீர்க்கிறார்கள்; நேரடிப் போட்டியில் ஒரு நண்பருக்கு எதிராக நேரடியாக விளையாடுங்கள். Android சாதனங்களில்.",
      },
      {
        icon: "target",
        title: "உங்களுடன் மாறும் கடினம்",
        body:
          "பெரும்பாலான விளையாட்டுகளில் 80 நிலைகள் வரை. வெற்றி பெற்றால் நிலை உயரும், இல்லையெனில் இறங்கும்: சலிப்பு தராத அளவுக்குக் கடினம், எங்கும் மாட்டிக்கொள்ளும் பயமில்லை.",
      },
      {
        icon: "trophy",
        title: "தொடர்நாட்கள், புள்ளிகள், சாதனைகள்",
        body: "100-க்கும் மேற்பட்ட சாதனைகள், தினசரித் தொடர்நாட்கள், அனுபவப் புள்ளிகள் உங்கள் தொடர்ச்சியைக் காட்டுகின்றன.",
      },
      {
        icon: "shield",
        title: "விளம்பரமின்றி, 41 மொழிகள்",
        body:
          "விளையாட்டுகளுக்கு இடையே விளம்பரங்கள் இல்லை. செயலி தமிழ் உட்பட 41 மொழிகளில் உள்ளது – ஆங்கிலம், ஸ்பானிஷ் முதல் ஃபின்னிஷ், இந்தி, தாய் வரை.",
      },
    ],
  },
  faq: {
    title: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    lead: "சுருக்கமான பதில்கள். ஏதாவது விடுபட்டிருந்தால் {support} பாருங்கள்.",
    supportLink: "உதவிப் பக்கத்தைப்",
    items: [
      {
        q: "எவ்வளவு நேரம் ஆகும்?",
        a: "ஒரு பயிற்சி சுமார் ஐந்து நிமிடம்: எந்த விளையாட்டையும் தேர்ந்தெடுங்கள் அல்லது தினசரித் திட்டத்தைப் பின்பற்றுங்கள். விரும்பினால் தொடர்ந்து விளையாடுங்கள்.",
      },
      {
        q: "இது உண்மையில் அறிவியல் அடிப்படையிலானதா?",
        a: "விளையாட்டுகள் அறிவாற்றல் உளவியலின் பாரம்பரியப் பணிகளை அடிப்படையாகக் கொண்டவை: ஸ்ட்ரூப் சோதனை, ஷுல்ட் அட்டவணை, எதிர்வினை நேரம், வொர்க்கிங் மெமரி பயிற்சிகள். Brainura ஒரு பயிற்சி மற்றும் பொழுதுபோக்குச் செயலி, மருத்துவக் கருவி அல்ல; எந்த நோயையும் கண்டறிவதாகவோ குணப்படுத்துவதாகவோ தடுப்பதாகவோ நாங்கள் கூறவில்லை.",
      },
      {
        q: "செயலியின் விலை என்ன?",
        a: "நிறுவுவது இலவசம், 12 விளையாட்டுகள் எப்போதும் இலவசம். மற்றவை Premium-இல் – Android-இல் மாதாந்திர அல்லது வருடாந்திரச் சந்தா. விலை நாட்டைப் பொறுத்தது, ஸ்டோரில் தெரியும். iPhone செயலி இப்போது இலவசம்.",
      },
      {
        q: "கணக்கு தேவையா?",
        a: "இல்லை. பதிவு இல்லாமல்: செயலியைத் திறந்து தொடங்குங்கள். பெரும்பாலான விளையாட்டுகள் இணையமின்றி இயங்கும்; அரங்கத்துக்கும் சில வசதிகளுக்கும் இணையம் தேவை.",
      },
      {
        q: "iPhone-க்கும் Android-க்கும் இடையே முன்னேற்றம் ஒத்திசைக்கப்படுமா?",
        a: "இப்போதைக்கு இல்லை. Brainura-வில் கணக்குகள் இல்லை, எனவே முன்னேற்றம் அது சேர்ந்த சாதனத்திலேயே இருக்கும். சந்தா Apple அல்லது Google வழியாக வாங்கப்படுகிறது, ஒரு தளத்தில் வாங்கியது தானாக மற்றொன்றுக்குச் செல்லாது.",
      },
      {
        q: "செயலி யாருக்கானது?",
        a: "தினமும் சிறிய மனப் பயிற்சி விரும்பும் எவருக்கும். கடினம் எளிதிலிருந்து மிகக் கடினம் வரை: புதியவர்களும் புதிர் ஆர்வலர்களும் தங்கள் நிலையைக் கண்டுகொள்வார்கள்.",
      },
      {
        q: "Chrome நீட்டிப்பு என்றால் என்ன?",
        a: "வேலை நாளின் நடுவே மூளைக்குச் சிறிய இடைவேளை தரும் 6 விளையாட்டுகளுடன் கூடிய இலவச நீட்டிப்பு. மேலே உள்ள பொத்தானில் Chrome Web Store-இலிருந்து நிறுவுங்கள்.",
      },
    ],
  },
  cta: {
    title: "முதல் ஐந்து நிமிடப் பயிற்சியை இன்றே தொடங்குங்கள்",
    body: "இலவசமாக நிறுவலாம். 12 விளையாட்டுகள் எப்போதும் இலவசம்.",
    play: "Google Play-இல் பெறுக",
    apple: "App Store-இல் பதிவிறக்குக",
    chrome: "Chrome நீட்டிப்பைச் சேர்",
    help: "உதவி வேண்டுமா? {link}.",
    helpLink: "எங்களுக்கு எழுதுங்கள்",
  },
  catalog: {
    title: "சோதனைகள், விளையாட்டுகள், கட்டுரைகள்",
    lead: "மூளைப் பயிற்சியை இங்கேயே உலாவியில் முயற்சி செய்து, அது எப்படி வேலை செய்கிறது என்று பாருங்கள்.",
  },
};

// తెలుగు (06.12.2026): తెలుగు యాప్‌లో 26లో 21 ఆటలు (అక్షరాల, పఠన ఆటలు అబుగిడా కారణంగా దాచబడ్డాయి), 11 ఉచితం.
// స్క్రీన్‌షాట్‌లు ఇంకా ఇంగ్లీష్‌లో (capture_web.py --lang te).
const TE: Landing = {
  meta: {
    title: "Brainura – రోజుకు 5 నిమిషాల మెదడు శిక్షణ",
    description:
      "రోజుకు ఐదు నిమిషాల మెదడు శిక్షణ: జ్ఞాపకశక్తి, ఏకాగ్రత, ఆలోచనా వేగం, తర్కం కోసం 25 చిన్న ఆటలు. రోజువారీ ప్రణాళిక, వరుస రోజులు, ప్రకటనలు లేవు.",
  },
  badge: "25 మెదడు ఆటలు · ప్రకటనలు లేవు",
  h1: { before: "మెదడుకు వ్యాయామం, ", nowrap: "5 నిమిషాలు", accent: " ప్రతిరోజూ", after: "." },
  lead:
    "Brainura జ్ఞాపకశక్తి, శ్రద్ధ, వేగం, తర్కం కోసం చిన్న మెదడు ఆటల సంకలనం. ఒంటరిగా ఆడండి లేదా స్నేహితుడికి సవాల్ విసరండి, రోజువారీ ప్రణాళికను అనుసరించండి, మీ వరుస రోజులు పెరగడం చూడండి. ప్రకటనలు లేవు.",
  stores: {
    playTop: "దీనిలో పొందండి",
    playName: "Google Play",
    appleTop: "దీనిలో డౌన్‌లోడ్ చేయండి",
    appleName: "App Store",
    chromeTop: "Chromeకు జోడించు",
    chromeName: "Chrome ఎక్స్‌టెన్షన్",
    note: "ఉచితంగా ఇన్‌స్టాల్ చేయవచ్చు · 12 ఆటలు ఎప్పటికీ ఉచితం",
  },
  areas: ["జ్ఞాపకశక్తి", "శ్రద్ధ", "ఆలోచనా వేగం", "తర్కం", "భావోద్వేగ మేధస్సు"],
  screenshots: {
    title: "ఎలా పనిచేస్తుందో చూడండి",
    lead: "Android యాప్ లోపలి దృశ్యం: మీ రోజువారీ వ్యాయామం, అరీనా, ఆటల జాబితా, మీ బహుమతులు.",
    shots: [
      { src: "/screenshots/te/1_hero.jpg", caption: "మీ రోజువారీ ఐదు నిమిషాల వ్యాయామం" },
      { src: "/screenshots/te/2_catalog.jpg", caption: "ప్రతి నైపుణ్యానికీ ఆటలు" },
      { src: "/screenshots/te/3_arena.jpg", caption: "స్నేహితులతో ప్రత్యక్ష పోటీ" },
      { src: "/screenshots/te/4_reward.jpg", caption: "XP సంపాదించండి, ఘనతలు అన్‌లాక్ చేయండి" },
    ],
  },
  features: {
    title: "లోపల",
    accent: "ఏముంది",
    lead:
      "కాగ్నిటివ్ సైకాలజీలోని ప్రామాణిక పనుల ఆధారంగా రూపొందిన చిన్న ఆటలు, అవి శిక్షణ ఇచ్చే నైపుణ్యం ప్రకారం విభజించబడ్డాయి: జ్ఞాపకశక్తి, శ్రద్ధ, ఆలోచనా వేగం, తర్కం, భావోద్వేగ మేధస్సు.",
    items: [
      {
        icon: "brain",
        title: "25 మెదడు ఆటలు",
        body:
          "«స్ట్రూప్ పరీక్ష», «షుల్టే పట్టికలు», «జ్ఞాపక గడులు», «సుడోకు», «పద సమూహాలు», «ముఖం చదవండి» ఇంకా మరెన్నో. ప్రతి ఆట జ్ఞాపకశక్తి, శ్రద్ధ, వేగం, తర్కం లేదా భావోద్వేగ మేధస్సుకు శిక్షణ ఇస్తుంది. 12 ఆటలు ఎప్పటికీ ఉచితం; మిగతావి Premium.",
      },
      {
        icon: "timer",
        title: "రోజువారీ ప్రణాళిక, ఐదు నిమిషాలు",
        body: "చిన్న సెషన్‌లు, రోజువారీ కార్యక్రమం, మీరు నియంత్రించే రిమైండర్‌లు. మీ సాయంత్రాన్ని వదులుకోకుండానే వరుస రోజులను పెంచుకోండి.",
      },
      {
        icon: "users",
        title: "స్నేహితులతో పోటీ",
        body:
          "రోజువారీ అరీనా సవాలు అందరినీ ఒకే బోర్డుపై ఉంచుతుంది, ప్రత్యక్ష ద్వంద్వ పోటీల్లో స్నేహితుడితో నేరుగా పోటీపడవచ్చు. Androidలో అందుబాటులో ఉంది.",
      },
      {
        icon: "target",
        title: "మీకు తగ్గట్టు మారే కష్టం",
        body:
          "చాలా ఆటల్లో 80 స్థాయిల వరకు ఉన్నాయి. బాగా ఆడితే స్థాయి పెరుగుతుంది, కష్టమైతే తగ్గుతుంది: ఆసక్తిగా ఉండేంత కష్టం, కానీ గోడలా ఎప్పుడూ అడ్డుపడదు.",
      },
      {
        icon: "trophy",
        title: "వరుస రోజులు, XP, ఘనతలు",
        body: "100కు పైగా ఘనతలు, రోజువారీ వరుస రోజులు, XP మీ క్రమశిక్షణను కళ్లకు కనిపించేలా చేస్తాయి.",
      },
      {
        icon: "shield",
        title: "ప్రకటనలు లేవు, 41 భాషలు",
        body:
          "ఆటల మధ్య ప్రకటనలు ఉండవు. యాప్ తెలుగు, హిందీ, తమిళంతో పాటు ఇంగ్లీష్ నుంచి ఫిన్నిష్, థాయ్ వరకు 41 భాషల్లో అందుబాటులో ఉంది.",
      },
    ],
  },
  faq: {
    title: "మీరు అడగాలనుకునే ప్రశ్నలు",
    lead: "చిన్న సమాధానాలు. ఇంకా ఏదైనా స్పష్టంగా లేకపోతే {support}లో మరిన్ని వివరాలు ఉన్నాయి.",
    supportLink: "సహాయ పేజీ",
    items: [
      {
        q: "దీనికి ఎంత సమయం పడుతుంది?",
        a: "ఒక సెషన్ సుమారు ఐదు నిమిషాలు: ఏ ఆటనైనా ఎంచుకోండి లేదా రోజువారీ ప్రణాళికను అనుసరించండి. ఎప్పుడు కావాలంటే అప్పుడు ఎక్కువ ఆడవచ్చు.",
      },
      {
        q: "ఇది నిజంగా శాస్త్రం ఆధారంగా ఉందా?",
        a: "ఆటలు కాగ్నిటివ్ సైకాలజీలోని ప్రామాణిక పనులపై ఆధారపడ్డాయి: స్ట్రూప్ పరీక్ష, షుల్టే పట్టికలు, ప్రతిస్పందన సమయం, వర్కింగ్ మెమరీ వ్యాయామాలు. Brainura శిక్షణ, వినోదం కోసం ఉన్న యాప్, వైద్య పరికరం కాదు; ఇది ఏ వ్యాధినైనా నిర్ధారిస్తుందని, నయం చేస్తుందని లేదా నివారిస్తుందని మేము చెప్పము.",
      },
      {
        q: "దీని ధర ఎంత?",
        a: "ఇన్‌స్టాల్ చేయడం ఉచితం, 12 ఆటలు ఎప్పటికీ ఉచితం. మిగతా ఆటలు Premium, అంటే సబ్‌స్క్రిప్షన్. Androidలో నెలవారీ లేదా వార్షికం: అమెరికాలో నెలకు $5.99 లేదా సంవత్సరానికి $21.99, ధరలు దేశాన్ని బట్టి మారుతాయి. iPhone యాప్ ప్రస్తుతానికి ఉచితం.",
      },
      {
        q: "ఖాతా అవసరమా?",
        a: "లేదు. నమోదు ఏమీ లేదు: యాప్ తెరిచి ఆడండి. చాలా ఆటలు ఇంటర్నెట్ లేకుండా పనిచేస్తాయి; అరీనా, మరికొన్ని ఫీచర్లకు ఇంటర్నెట్ కావాలి.",
      },
      {
        q: "iPhone, Android మధ్య పురోగతి సింక్ అవుతుందా?",
        a: "ఇంకా లేదు. Brainura యాప్‌లో ఖాతాలు లేవు, కాబట్టి పురోగతి అది సాధించిన పరికరంలోనే ఉంటుంది. సబ్‌స్క్రిప్షన్‌ను Apple లేదా Google ద్వారా కొంటారు, కాబట్టి ఒక ప్లాట్‌ఫామ్‌లో చేసిన కొనుగోలు మరో ప్లాట్‌ఫామ్‌కు ఆటోమేటిక్‌గా బదిలీ కాదు.",
      },
      {
        q: "ఇది ఎవరి కోసం?",
        a: "రోజూ కొద్దిసేపు మెదడుకు వ్యాయామం కావాలనుకునే ఎవరికైనా. కష్టం సులభం నుంచి చాలా కఠినం వరకు ఉంటుంది, కాబట్టి కొత్తవారికీ పజిల్ ప్రియులకూ తగిన స్థాయి దొరుకుతుంది.",
      },
      {
        q: "Chrome ఎక్స్‌టెన్షన్ అంటే ఏమిటి?",
        a: "పని మధ్యలో మెదడుకు చిన్న విరామం ఇచ్చే 6 ఆటలతో ఉచిత ఎక్స్‌టెన్షన్. పై బటన్‌తో Chrome Web Store నుంచి పొందండి.",
      },
    ],
  },
  cta: {
    title: "మీ మొదటి 5 నిమిషాల సెషన్‌ను ఈరోజే ప్రారంభించండి",
    body: "ఉచితంగా ఇన్‌స్టాల్ చేయవచ్చు. 12 ఆటలు ఎప్పటికీ ఉచితం.",
    play: "Google Playలో పొందండి",
    apple: "App Storeలో డౌన్‌లోడ్ చేయండి",
    chrome: "Chrome ఎక్స్‌టెన్షన్ జోడించు",
    help: "సహాయం కావాలా? {link}.",
    helpLink: "సపోర్ట్‌ను సంప్రదించండి",
  },
  catalog: { title: "పరీక్షలు, ఆటలు, వ్యాసాలు", lead: "" },
};

// ગુજરાતી (07.12.2026): ઍપમાં 26માંથી 21 રમતો (અક્ષર અને વાંચનની રમતો અબુગિડા ગેટને કારણે છુપાયેલી), 11 મફત.
// Флаг `gujaratiLocale` пока OFF: про гуджарати в приложении не пишем — «41 ભાષા» без перечня с гуджарати.
// Скриншоты пока английские (capture_web.py --lang gu).
const GU: Landing = {
  meta: {
    title: "Brainura – રોજ 5 મિનિટની મગજની તાલીમ",
    description:
      "રોજ પાંચ મિનિટની મગજની તાલીમ: યાદશક્તિ, એકાગ્રતા, વિચારની ઝડપ અને તર્ક માટે 25 ટૂંકી રમતો. રોજની યોજના, સળંગ દિવસોની સ્ટ્રીક, જાહેરાત વગર.",
  },
  badge: "25 મગજની રમતો · જાહેરાત નહીં",
  h1: { before: "મગજની કસરત, ", nowrap: "5 મિનિટ", accent: " રોજ", after: "." },
  lead:
    "Brainura યાદશક્તિ, એકાગ્રતા, ઝડપ અને તર્ક માટે ટૂંકી મગજની રમતોનો સંગ્રહ છે. એકલા રમો અથવા મિત્રને પડકાર આપો, રોજની યોજના અનુસરો અને તમારી સ્ટ્રીક વધતી જુઓ. જાહેરાત નહીં.",
  stores: {
    playTop: "આમાંથી મેળવો",
    playName: "Google Play",
    appleTop: "આમાંથી ડાઉનલોડ કરો",
    appleName: "App Store",
    chromeTop: "Chromeમાં ઉમેરો",
    chromeName: "Chrome એક્સ્ટેન્શન",
    note: "ઇન્સ્ટૉલ મફત · 12 રમતો હંમેશાં મફત",
  },
  areas: ["યાદશક્તિ", "એકાગ્રતા", "વિચારની ઝડપ", "તર્ક", "ભાવનાત્મક બુદ્ધિ"],
  screenshots: {
    title: "કેવી રીતે કામ કરે છે તે જુઓ",
    lead: "Android ઍપની અંદરની ઝલક: તમારી રોજની કસરત, અરેના, રમતોની યાદી અને તમારી સિદ્ધિઓ.",
    shots: [
      { src: "/screenshots/gu/1_hero.jpg", caption: "તમારી રોજની પાંચ મિનિટની કસરત" },
      { src: "/screenshots/gu/2_catalog.jpg", caption: "દરેક કૌશલ્ય માટે રમતો" },
      { src: "/screenshots/gu/3_arena.jpg", caption: "મિત્રો સાથે લાઇવ મુકાબલો" },
      { src: "/screenshots/gu/4_reward.jpg", caption: "XP મેળવો, સિદ્ધિઓ ખોલો" },
    ],
  },
  features: {
    title: "અંદર",
    accent: "શું છે",
    lead:
      "કૉગ્નિટિવ સાયકોલૉજીનાં પ્રમાણભૂત કાર્યો પર આધારિત ટૂંકી રમતો, તે જે કૌશલ્યની તાલીમ આપે તે પ્રમાણે ગોઠવેલી: યાદશક્તિ, એકાગ્રતા, વિચારની ઝડપ, તર્ક અને ભાવનાત્મક બુદ્ધિ.",
    items: [
      {
        icon: "brain",
        title: "25 મગજની રમતો",
        body:
          "«સ્ટ્રૂપ કસોટી», «શુલ્ટે કોઠા», «સ્મૃતિનાં ખાનાં», «સુડોકુ», «શબ્દ સમૂહો», «ચહેરો વાંચો» અને બીજી ઘણી. દરેક રમત યાદશક્તિ, એકાગ્રતા, ઝડપ, તર્ક કે ભાવનાત્મક બુદ્ધિની તાલીમ આપે છે. 12 રમતો હંમેશાં મફત; બાકીની Premium.",
      },
      {
        icon: "timer",
        title: "રોજની યોજના, પાંચ મિનિટ",
        body: "ટૂંકાં સત્રો, રોજનો કાર્યક્રમ અને તમારા નિયંત્રણમાં રહેતાં રિમાઇન્ડર. આખી સાંજ આપ્યા વગર સ્ટ્રીક વધારો.",
      },
      {
        icon: "users",
        title: "મિત્રો સાથે સ્પર્ધા",
        body:
          "અરેનાનો રોજનો પડકાર બધાને એક જ બોર્ડ પર મૂકે છે, અને લાઇવ દ્વંદ્વમાં મિત્ર સાથે સીધો મુકાબલો થાય છે. Android પર ઉપલબ્ધ.",
      },
      {
        icon: "target",
        title: "તમારા પ્રમાણે બદલાતી મુશ્કેલી",
        body:
          "મોટા ભાગની રમતોમાં 80 સુધી સ્તર છે. સારું રમો તો સ્તર વધે, અઘરું પડે તો ઘટે: રસ જળવાય એટલું અઘરું, પણ ક્યારેય દીવાલ જેવું નહીં.",
      },
      {
        icon: "trophy",
        title: "સ્ટ્રીક, XP અને સિદ્ધિઓ",
        body: "100થી વધુ સિદ્ધિઓ, રોજની સ્ટ્રીક અને XP તમારી નિયમિતતાને નજરે દેખાડે છે.",
      },
      {
        icon: "shield",
        title: "જાહેરાત નહીં, 41 ભાષાઓ",
        body:
          "રમતો વચ્ચે કોઈ જાહેરાત નથી. ઍપ અંગ્રેજી, હિન્દી અને તમિળથી લઈને ફિનિશ અને થાઈ સુધી 41 ભાષાઓમાં ઉપલબ્ધ છે.",
      },
    ],
  },
  faq: {
    title: "તમે જે પૂછવા માગો છો",
    lead: "ટૂંકા જવાબો. બીજું કંઈ સ્પષ્ટ ન હોય તો {support} પર વધુ વિગતો છે.",
    supportLink: "મદદનું પાનું",
    items: [
      {
        q: "આમાં કેટલો સમય લાગે છે?",
        a: "એક સત્ર લગભગ પાંચ મિનિટનું: કોઈ પણ રમત પસંદ કરો અથવા રોજની યોજના અનુસરો. ઇચ્છા થાય ત્યારે વધુ રમી શકો છો.",
      },
      {
        q: "શું આ ખરેખર વિજ્ઞાન પર આધારિત છે?",
        a: "રમતો કૉગ્નિટિવ સાયકોલૉજીનાં પ્રમાણભૂત કાર્યો પર આધારિત છે: સ્ટ્રૂપ ટેસ્ટ, શુલ્ટે કોઠો, પ્રતિક્રિયા સમય અને વર્કિંગ મેમરીની કસરતો. Brainura તાલીમ અને મનોરંજન માટેની ઍપ છે, તબીબી સાધન નથી; તે કોઈ રોગનું નિદાન, સારવાર કે અટકાવ કરે છે એવો અમે દાવો કરતા નથી.",
      },
      {
        q: "તેની કિંમત કેટલી છે?",
        a: "ઇન્સ્ટૉલ મફત છે, અને 12 રમતો હંમેશાં મફત. બાકીની રમતો Premium છે, એટલે કે સબ્સ્ક્રિપ્શન. Android પર માસિક કે વાર્ષિક: અમેરિકામાં મહિને $5.99 કે વર્ષે $21.99, દેશ પ્રમાણે કિંમત બદલાય છે. iPhone ઍપ હાલ મફત છે.",
      },
      {
        q: "શું એકાઉન્ટ જરૂરી છે?",
        a: "ના. કોઈ નોંધણી નથી: ઍપ ખોલો અને રમો. મોટા ભાગની રમતો ઇન્ટરનેટ વગર ચાલે છે; અરેના અને કેટલાંક ફીચરને ઇન્ટરનેટ જોઈએ.",
      },
      {
        q: "શું iPhone અને Android વચ્ચે પ્રગતિ સિંક થાય છે?",
        a: "હજી નહીં. Brainura ઍપમાં એકાઉન્ટ નથી, તેથી પ્રગતિ જે ઉપકરણ પર થઈ ત્યાં જ રહે છે. સબ્સ્ક્રિપ્શન Apple અથવા Google મારફતે ખરીદાય છે, તેથી એક પ્લૅટફૉર્મ પરની ખરીદી બીજા પર આપોઆપ જતી નથી.",
      },
      {
        q: "આ કોના માટે છે?",
        a: "રોજ થોડી મિનિટ મગજને કસરત આપવા માગતા કોઈ પણ માટે. મુશ્કેલી સહેલાથી ખૂબ અઘરા સુધી જાય છે, તેથી નવા લોકો અને કોયડાના શોખીનો બંનેને યોગ્ય સ્તર મળે છે.",
      },
      {
        q: "Chrome એક્સ્ટેન્શન શું છે?",
        a: "કામ વચ્ચે મગજને ટૂંકો વિરામ આપતી 6 રમતો સાથેનું મફત એક્સ્ટેન્શન. ઉપરના બટનથી Chrome Web Store સ્ટોરમાંથી મેળવો.",
      },
    ],
  },
  cta: {
    title: "આજે જ તમારું પહેલું 5 મિનિટનું સત્ર શરૂ કરો",
    body: "ઇન્સ્ટૉલ મફત. 12 રમતો હંમેશાં મફત.",
    play: "Google Play પરથી મેળવો",
    apple: "App Store પરથી ડાઉનલોડ કરો",
    chrome: "Chrome એક્સ્ટેન્શન ઉમેરો",
    help: "મદદ જોઈએ? {link}.",
    helpLink: "સપોર્ટનો સંપર્ક કરો",
  },
  catalog: { title: "ટેસ્ટ, રમતો અને લેખ", lead: "" },
};

// ಕನ್ನಡ (07.12.2026): ಆ್ಯಪ್‌ನಲ್ಲಿ 26 ರಲ್ಲಿ 21 ಆಟಗಳು (ಅಕ್ಷರ ಮತ್ತು ಓದಿನ ಆಟಗಳು ಅಬುಗಿಡಾ ಗೇಟ್‌ನಿಂದ ಮರೆಯಾಗಿವೆ), 11 ಉಚಿತ.
// Флаг `kannadaLocale` пока OFF: про каннада в приложении не пишем — «41 ಭಾಷೆಗಳು» без перечня с каннада.
// Скриншоты пока английские (capture_web.py --lang kn).
const KN: Landing = {
  meta: {
    title: "Brainura – ದಿನಕ್ಕೆ 5 ನಿಮಿಷದ ಮೆದುಳಿನ ತರಬೇತಿ",
    description:
      "ದಿನಕ್ಕೆ ಐದು ನಿಮಿಷದ ಮೆದುಳಿನ ತರಬೇತಿ: ನೆನಪು, ಏಕಾಗ್ರತೆ, ಯೋಚನೆಯ ವೇಗ ಮತ್ತು ತರ್ಕಕ್ಕಾಗಿ 25 ಸಣ್ಣ ಆಟಗಳು. ದೈನಂದಿನ ಯೋಜನೆ, ಸತತ ದಿನಗಳ ಸ್ಟ್ರೀಕ್, ಜಾಹೀರಾತುಗಳಿಲ್ಲ.",
  },
  badge: "25 ಮೆದುಳಿನ ಆಟಗಳು · ಜಾಹೀರಾತುಗಳಿಲ್ಲ",
  h1: { before: "ಮೆದುಳಿಗೆ ವ್ಯಾಯಾಮ, ", nowrap: "5 ನಿಮಿಷ", accent: " ಪ್ರತಿದಿನ", after: "." },
  lead:
    "Brainura ನೆನಪು, ಏಕಾಗ್ರತೆ, ವೇಗ ಮತ್ತು ತರ್ಕಕ್ಕಾಗಿ ಸಣ್ಣ ಮೆದುಳಿನ ಆಟಗಳ ಸಂಗ್ರಹ. ಒಬ್ಬರೇ ಆಡಿ ಅಥವಾ ಸ್ನೇಹಿತರಿಗೆ ಸವಾಲು ಹಾಕಿ, ದೈನಂದಿನ ಯೋಜನೆಯನ್ನು ಅನುಸರಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಸ್ಟ್ರೀಕ್ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ. ಜಾಹೀರಾತುಗಳಿಲ್ಲ.",
  stores: {
    playTop: "ಇಲ್ಲಿ ಪಡೆಯಿರಿ",
    playName: "Google Play",
    appleTop: "ಇಲ್ಲಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    appleName: "App Store",
    chromeTop: "Chrome ಗೆ ಸೇರಿಸಿ",
    chromeName: "Chrome ವಿಸ್ತರಣೆ",
    note: "ಇನ್‌ಸ್ಟಾಲ್ ಉಚಿತ · 12 ಆಟಗಳು ಯಾವಾಗಲೂ ಉಚಿತ",
  },
  areas: ["ನೆನಪು", "ಏಕಾಗ್ರತೆ", "ಯೋಚನೆಯ ವೇಗ", "ತರ್ಕ", "ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿಮತ್ತೆ"],
  screenshots: {
    title: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ನೋಡಿ",
    lead: "Android ಆ್ಯಪ್‌ನ ಒಳನೋಟ: ನಿಮ್ಮ ದೈನಂದಿನ ವ್ಯಾಯಾಮ, ಅರೇನಾ, ಆಟಗಳ ಪಟ್ಟಿ ಮತ್ತು ನಿಮ್ಮ ಸಾಧನೆಗಳು.",
    shots: [
      { src: "/screenshots/kn/1_hero.jpg", caption: "ನಿಮ್ಮ ದೈನಂದಿನ ಐದು ನಿಮಿಷದ ವ್ಯಾಯಾಮ" },
      { src: "/screenshots/kn/2_catalog.jpg", caption: "ಪ್ರತಿ ಕೌಶಲಕ್ಕೂ ಆಟಗಳು" },
      { src: "/screenshots/kn/3_arena.jpg", caption: "ಸ್ನೇಹಿತರೊಂದಿಗೆ ನೇರ ಮುಖಾಮುಖಿ" },
      { src: "/screenshots/kn/4_reward.jpg", caption: "XP ಗಳಿಸಿ, ಸಾಧನೆಗಳನ್ನು ತೆರೆಯಿರಿ" },
    ],
  },
  features: {
    title: "ಒಳಗೆ",
    accent: "ಏನಿದೆ",
    lead:
      "ಅರಿವಿನ ಮನೋವಿಜ್ಞಾನದ ಪ್ರಮಾಣಿತ ಕಾರ್ಯಗಳನ್ನು ಆಧರಿಸಿದ ಸಣ್ಣ ಆಟಗಳು, ಅವು ತರಬೇತಿ ನೀಡುವ ಕೌಶಲದ ಪ್ರಕಾರ ವಿಂಗಡಿಸಲಾಗಿದೆ: ನೆನಪು, ಏಕಾಗ್ರತೆ, ಯೋಚನೆಯ ವೇಗ, ತರ್ಕ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿಮತ್ತೆ.",
    items: [
      {
        icon: "brain",
        title: "25 ಮೆದುಳಿನ ಆಟಗಳು",
        body:
          "«ಸ್ಟ್ರೂಪ್ ಪರೀಕ್ಷೆ», «ಶುಲ್ಟೆ ಕೋಷ್ಟಕಗಳು», «ಸ್ಮರಣೆಯ ಚೌಕಗಳು», «ಸುಡೋಕು», «ಪದ ಗುಂಪುಗಳು», «ಮುಖ ಓದಿ» ಮತ್ತು ಇನ್ನೂ ಹಲವು. ಪ್ರತಿ ಆಟ ನೆನಪು, ಏಕಾಗ್ರತೆ, ವೇಗ, ತರ್ಕ ಅಥವಾ ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿಮತ್ತೆಗೆ ತರಬೇತಿ ನೀಡುತ್ತದೆ. 12 ಆಟಗಳು ಯಾವಾಗಲೂ ಉಚಿತ; ಉಳಿದವು Premium.",
      },
      {
        icon: "timer",
        title: "ದೈನಂದಿನ ಯೋಜನೆ, ಐದು ನಿಮಿಷ",
        body: "ಸಣ್ಣ ಅವಧಿಗಳು, ದೈನಂದಿನ ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ನಿಮ್ಮ ನಿಯಂತ್ರಣದಲ್ಲಿರುವ ಜ್ಞಾಪನೆಗಳು. ಇಡೀ ಸಂಜೆ ಕೊಡದೆಯೇ ಸ್ಟ್ರೀಕ್ ಬೆಳೆಸಿ.",
      },
      {
        icon: "users",
        title: "ಸ್ನೇಹಿತರೊಂದಿಗೆ ಸ್ಪರ್ಧೆ",
        body:
          "ಅರೇನಾದ ದೈನಂದಿನ ಸವಾಲು ಎಲ್ಲರನ್ನೂ ಒಂದೇ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಇರಿಸುತ್ತದೆ, ಮತ್ತು ನೇರ ದ್ವಂದ್ವದಲ್ಲಿ ಸ್ನೇಹಿತರೊಂದಿಗೆ ನೇರ ಮುಖಾಮುಖಿ. Android ಫೋನ್‌ಗಳಲ್ಲಿ ಲಭ್ಯ.",
      },
      {
        icon: "target",
        title: "ನಿಮಗೆ ತಕ್ಕಂತೆ ಬದಲಾಗುವ ಕಷ್ಟ",
        body:
          "ಹೆಚ್ಚಿನ ಆಟಗಳಲ್ಲಿ 80 ರವರೆಗೆ ಹಂತಗಳಿವೆ. ಚೆನ್ನಾಗಿ ಆಡಿದರೆ ಹಂತ ಏರುತ್ತದೆ, ಕಷ್ಟವಾದರೆ ಇಳಿಯುತ್ತದೆ: ಆಸಕ್ತಿ ಉಳಿಯುವಷ್ಟು ಕಷ್ಟ, ಆದರೆ ಎಂದಿಗೂ ಗೋಡೆಯಂತಲ್ಲ.",
      },
      {
        icon: "trophy",
        title: "ಸ್ಟ್ರೀಕ್, XP ಮತ್ತು ಸಾಧನೆಗಳು",
        body: "100 ಕ್ಕೂ ಹೆಚ್ಚು ಸಾಧನೆಗಳು, ದೈನಂದಿನ ಸ್ಟ್ರೀಕ್ ಮತ್ತು XP ನಿಮ್ಮ ನಿಯಮಿತತೆಯನ್ನು ಕಣ್ಣಿಗೆ ಕಾಣುವಂತೆ ಮಾಡುತ್ತವೆ.",
      },
      {
        icon: "shield",
        title: "ಜಾಹೀರಾತುಗಳಿಲ್ಲ, 41 ಭಾಷೆಗಳು",
        body:
          "ಆಟಗಳ ನಡುವೆ ಯಾವುದೇ ಜಾಹೀರಾತು ಇಲ್ಲ. ಆ್ಯಪ್ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಮತ್ತು ತಮಿಳಿನಿಂದ ಫಿನ್ನಿಷ್ ಮತ್ತು ಥಾಯ್‌ವರೆಗೆ 41 ಭಾಷೆಗಳಲ್ಲಿ ಲಭ್ಯ.",
      },
    ],
  },
  faq: {
    title: "ನೀವು ಕೇಳಬೇಕೆಂದಿರುವುದು",
    lead: "ಸಣ್ಣ ಉತ್ತರಗಳು. ಬೇರೆ ಏನಾದರೂ ಸ್ಪಷ್ಟವಾಗದಿದ್ದರೆ {support} ನಲ್ಲಿ ಹೆಚ್ಚಿನ ವಿವರಗಳಿವೆ.",
    supportLink: "ಸಹಾಯ ಪುಟ",
    items: [
      {
        q: "ಇದಕ್ಕೆ ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
        a: "ಒಂದು ಅವಧಿ ಸುಮಾರು ಐದು ನಿಮಿಷ: ಯಾವುದೇ ಆಟ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ದೈನಂದಿನ ಯೋಜನೆ ಅನುಸರಿಸಿ. ಮನಸ್ಸಾದಾಗ ಹೆಚ್ಚು ಆಡಬಹುದು.",
      },
      {
        q: "ಇದು ನಿಜವಾಗಿ ವಿಜ್ಞಾನ ಆಧಾರಿತವೇ?",
        a: "ಆಟಗಳು ಅರಿವಿನ ಮನೋವಿಜ್ಞಾನದ ಪ್ರಮಾಣಿತ ಕಾರ್ಯಗಳನ್ನು ಆಧರಿಸಿವೆ: ಸ್ಟ್ರೂಪ್ ಪರೀಕ್ಷೆ, ಶುಲ್ಟೆ ಕೋಷ್ಟಕ, ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ ಮತ್ತು ವರ್ಕಿಂಗ್ ಮೆಮೊರಿ ವ್ಯಾಯಾಮಗಳು. Brainura ತರಬೇತಿ ಮತ್ತು ಮನರಂಜನೆಯ ಆ್ಯಪ್, ವೈದ್ಯಕೀಯ ಸಾಧನವಲ್ಲ; ಯಾವುದೇ ರೋಗದ ರೋಗನಿರ್ಣಯ, ಚಿಕಿತ್ಸೆ ಅಥವಾ ತಡೆಗಟ್ಟುವಿಕೆ ಮಾಡುತ್ತದೆ ಎಂದು ನಾವು ಹೇಳುವುದಿಲ್ಲ.",
      },
      {
        q: "ಇದರ ಬೆಲೆ ಎಷ್ಟು?",
        a: "ಇನ್‌ಸ್ಟಾಲ್ ಉಚಿತ, ಮತ್ತು 12 ಆಟಗಳು ಯಾವಾಗಲೂ ಉಚಿತ. ಉಳಿದ ಆಟಗಳು Premium, ಅಂದರೆ ಚಂದಾದಾರಿಕೆ. Android ಫೋನ್‌ಗಳಲ್ಲಿ ಮಾಸಿಕ ಅಥವಾ ವಾರ್ಷಿಕ: ಅಮೆರಿಕದಲ್ಲಿ ತಿಂಗಳಿಗೆ $5.99 ಅಥವಾ ವರ್ಷಕ್ಕೆ $21.99, ದೇಶಕ್ಕೆ ತಕ್ಕಂತೆ ಬೆಲೆ ಬದಲಾಗುತ್ತದೆ. iPhone ಆ್ಯಪ್ ಸದ್ಯಕ್ಕೆ ಉಚಿತ.",
      },
      {
        q: "ಖಾತೆ ಬೇಕೇ?",
        a: "ಇಲ್ಲ. ಯಾವುದೇ ನೋಂದಣಿ ಇಲ್ಲ: ಆ್ಯಪ್ ತೆರೆದು ಆಡಿ. ಹೆಚ್ಚಿನ ಆಟಗಳು ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ; ಅರೇನಾ ಮತ್ತು ಕೆಲವು ವೈಶಿಷ್ಟ್ಯಗಳಿಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು.",
      },
      {
        q: "iPhone ಮತ್ತು Android ನಡುವೆ ಪ್ರಗತಿ ಸಿಂಕ್ ಆಗುತ್ತದೆಯೇ?",
        a: "ಇನ್ನೂ ಇಲ್ಲ. Brainura ಆ್ಯಪ್‌ನಲ್ಲಿ ಖಾತೆಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಗತಿ ಅದು ಆದ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ಚಂದಾದಾರಿಕೆಯನ್ನು Apple ಅಥವಾ Google ಮೂಲಕ ಖರೀದಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದು ವೇದಿಕೆಯಲ್ಲಿನ ಖರೀದಿ ಇನ್ನೊಂದಕ್ಕೆ ತಾನಾಗಿ ಹೋಗುವುದಿಲ್ಲ.",
      },
      {
        q: "ಇದು ಯಾರಿಗಾಗಿ?",
        a: "ಪ್ರತಿದಿನ ಕೆಲವು ನಿಮಿಷ ಮೆದುಳಿಗೆ ವ್ಯಾಯಾಮ ಕೊಡಬೇಕೆನ್ನುವ ಯಾರಿಗಾದರೂ. ಕಷ್ಟ ಸುಲಭದಿಂದ ತುಂಬಾ ಕಠಿಣದವರೆಗೆ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೊಸಬರಿಗೂ ಒಗಟು ಪ್ರಿಯರಿಗೂ ಸರಿಯಾದ ಹಂತ ಸಿಗುತ್ತದೆ.",
      },
      {
        q: "Chrome ವಿಸ್ತರಣೆ ಎಂದರೇನು?",
        a: "ಕೆಲಸದ ನಡುವೆ ಮೆದುಳಿಗೆ ಸಣ್ಣ ವಿರಾಮ ಕೊಡುವ 6 ಆಟಗಳಿರುವ ಉಚಿತ ವಿಸ್ತರಣೆ. ಮೇಲಿನ ಬಟನ್ ಒತ್ತಿ Chrome Web Store ಮೂಲಕ ಪಡೆಯಿರಿ.",
      },
    ],
  },
  cta: {
    title: "ಇಂದೇ ನಿಮ್ಮ ಮೊದಲ 5 ನಿಮಿಷದ ಅವಧಿ ಪ್ರಾರಂಭಿಸಿ",
    body: "ಇನ್‌ಸ್ಟಾಲ್ ಉಚಿತ. 12 ಆಟಗಳು ಯಾವಾಗಲೂ ಉಚಿತ.",
    play: "Google Play ನಲ್ಲಿ ಪಡೆಯಿರಿ",
    apple: "App Store ನಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    chrome: "Chrome ವಿಸ್ತರಣೆ ಸೇರಿಸಿ",
    help: "ಸಹಾಯ ಬೇಕೇ? {link}.",
    helpLink: "ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ",
  },
  catalog: { title: "ಪರೀಕ್ಷೆಗಳು, ಆಟಗಳು ಮತ್ತು ಲೇಖನಗಳು", lead: "" },
};

// മലയാളം (17.12.2026): ആപ്പിൽ 27-ൽ 22 ഗെയിമുകൾ (അക്ഷര, വായനാ ഗെയിമുകൾ അബുഗിഡ ഗേറ്റ് കാരണം മറച്ചിരിക്കുന്നു), 11 സൗജന്യം.
// Флаг `malayalamLocale` пока OFF: про малаялам в приложении не пишем — «41 ഭാഷകൾ» без перечня с малаялам.
// Скриншоты английские: листинга `ml-IN` в Play ещё нет (capture_web.py --lang ml после флипа).
const ML: Landing = {
  meta: {
    title: "Brainura – ദിവസം 5 മിനിറ്റ് ബ്രെയിൻ ട്രെയിനിംഗ്",
    description:
      "ദിവസം അഞ്ച് മിനിറ്റ് ബ്രെയിൻ ട്രെയിനിംഗ്: ഓർമ്മ, ശ്രദ്ധ, ചിന്തയുടെ വേഗം, യുക്തി എന്നിവയ്ക്കായി 25 ചെറിയ ഗെയിമുകൾ. ദൈനംദിന പ്ലാൻ, തുടർച്ചയായ ദിവസങ്ങളുടെ സ്ട്രീക്ക്, പരസ്യങ്ങളില്ല.",
  },
  badge: "25 ബുദ്ധി കളികൾ · പരസ്യങ്ങളില്ല",
  h1: { before: "തലച്ചോറിന് വ്യായാമം, ", nowrap: "5 മിനിറ്റ്", accent: " ദിവസവും", after: "." },
  lead:
    "ഓർമ്മ, ശ്രദ്ധ, വേഗം, യുക്തി എന്നിവയ്ക്കായുള്ള ചെറിയ ബുദ്ധി കളികളുടെ ശേഖരമാണ് Brainura. ഒറ്റയ്ക്ക് കളിക്കുക അല്ലെങ്കിൽ സുഹൃത്തുക്കളെ വെല്ലുവിളിക്കുക, ദൈനംദിന പ്ലാൻ പിന്തുടരുക, നിങ്ങളുടെ സ്ട്രീക്ക് വളരുന്നത് കാണുക. പരസ്യങ്ങളില്ല.",
  stores: {
    playTop: "ഇവിടെ നേടുക",
    playName: "Google Play",
    appleTop: "ഇവിടെനിന്ന് ഡൗൺലോഡ് ചെയ്യുക",
    appleName: "App Store",
    chromeTop: "Chrome-ലേക്ക് ചേർക്കുക",
    chromeName: "Chrome എക്സ്റ്റൻഷൻ",
    note: "ഇൻസ്റ്റാൾ ചെയ്യുന്നത് സൗജന്യം · 12 ഗെയിമുകൾ എപ്പോഴും സൗജന്യം",
  },
  areas: ["ഓർമ്മ", "ശ്രദ്ധ", "ചിന്തയുടെ വേഗം", "യുക്തി", "വൈകാരിക ബുദ്ധി"],
  screenshots: {
    title: "ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്ന് കാണുക",
    lead: "Android ആപ്പിന്റെ ഉള്ളിൽനിന്ന്: നിങ്ങളുടെ ദൈനംദിന വ്യായാമം, അരീന, ഗെയിമുകളുടെ പട്ടിക, നിങ്ങളുടെ നേട്ടങ്ങൾ.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "നിങ്ങളുടെ ദൈനംദിന അഞ്ച് മിനിറ്റ് വ്യായാമം" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "ഓരോ കഴിവിനും ഗെയിമുകൾ" },
      { src: "/screenshots/en/3_arena.jpg", caption: "സുഹൃത്തുക്കളുമായി നേരിട്ടുള്ള പോരാട്ടം" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP നേടുക, നേട്ടങ്ങൾ തുറക്കുക" },
    ],
  },
  features: {
    title: "ഉള്ളിൽ",
    accent: "എന്തൊക്കെയുണ്ട്",
    lead:
      "കോഗ്നിറ്റീവ് സൈക്കോളജിയിലെ അംഗീകൃത ടാസ്കുകളെ അടിസ്ഥാനമാക്കിയ ചെറിയ ഗെയിമുകൾ, അവ പരിശീലിപ്പിക്കുന്ന കഴിവ് അനുസരിച്ച് തരംതിരിച്ചത്: ഓർമ്മ, ശ്രദ്ധ, ചിന്തയുടെ വേഗം, യുക്തി, വൈകാരിക ബുദ്ധി.",
    items: [
      {
        icon: "brain",
        title: "25 ബുദ്ധി കളികൾ",
        body:
          "«സ്ട്രൂപ്പ് ടെസ്റ്റ്», «ഷുൾട്ടെ പട്ടികകൾ», «ഓർമ്മക്കളങ്ങൾ», «സുഡോകു», «പദഗണങ്ങൾ», «മുഖം വായിക്കൂ» തുടങ്ങി ഒട്ടേറെ. ഓരോ ഗെയിമും ഓർമ്മ, ശ്രദ്ധ, വേഗം, യുക്തി അല്ലെങ്കിൽ വൈകാരിക ബുദ്ധി പരിശീലിപ്പിക്കുന്നു. 12 ഗെയിമുകൾ എപ്പോഴും സൗജന്യം; ബാക്കിയുള്ളവ Premium.",
      },
      {
        icon: "timer",
        title: "ദൈനംദിന പ്ലാൻ, അഞ്ച് മിനിറ്റ്",
        body: "ചെറിയ സെഷനുകൾ, ദൈനംദിന പരിപാടി, നിങ്ങളുടെ നിയന്ത്രണത്തിലുള്ള ഓർമ്മപ്പെടുത്തലുകൾ. ഒരു വൈകുന്നേരം മുഴുവൻ കളയാതെ സ്ട്രീക്ക് വളർത്തുക.",
      },
      {
        icon: "users",
        title: "സുഹൃത്തുക്കളുമായി മത്സരം",
        body:
          "അരീനയിലെ ദൈനംദിന വെല്ലുവിളി എല്ലാവരെയും ഒരേ ബോർഡിൽ നിർത്തുന്നു, ലൈവ് ഡ്യുവലിൽ സുഹൃത്തുക്കളുമായി നേരിട്ട് ഏറ്റുമുട്ടാം. Android ഫോണുകളിൽ ലഭ്യമാണ്.",
      },
      {
        icon: "target",
        title: "നിങ്ങൾക്കൊപ്പം മാറുന്ന ബുദ്ധിമുട്ട്",
        body:
          "മിക്ക ഗെയിമുകളിലും 80 വരെ ലെവലുകളുണ്ട്. നന്നായി കളിച്ചാൽ ലെവൽ കൂടും, പ്രയാസം തോന്നിയാൽ കുറയും: താൽപ്പര്യം നിലനിൽക്കാൻ മാത്രം ബുദ്ധിമുട്ട്, പക്ഷേ ഒരിക്കലും മതിൽ പോലെയല്ല.",
      },
      {
        icon: "trophy",
        title: "സ്ട്രീക്ക്, XP, നേട്ടങ്ങൾ",
        body: "നൂറിലധികം നേട്ടങ്ങൾ, ദൈനംദിന സ്ട്രീക്ക്, XP എന്നിവ നിങ്ങളുടെ സ്ഥിരത കണ്ണിനു മുന്നിൽ കാണിച്ചുതരുന്നു.",
      },
      {
        icon: "shield",
        title: "പരസ്യങ്ങളില്ല, 41 ഭാഷകൾ",
        body:
          "ഗെയിമുകൾക്കിടയിൽ ഒരു പരസ്യവുമില്ല. ഇംഗ്ലീഷ്, ഹിന്ദി, തമിഴ് മുതൽ ഫിന്നിഷ്, തായ് വരെ 41 ഭാഷകളിൽ ആപ്പ് ലഭ്യമാണ്.",
      },
    ],
  },
  faq: {
    title: "നിങ്ങൾ ചോദിക്കാൻ ആഗ്രഹിക്കുന്നത്",
    lead: "ചെറിയ ഉത്തരങ്ങൾ. മറ്റെന്തെങ്കിലും വ്യക്തമല്ലെങ്കിൽ കൂടുതൽ വിവരങ്ങൾ ഇവിടെയുണ്ട്: {support}.",
    supportLink: "സഹായ പേജ്",
    items: [
      {
        q: "ഇതിന് എത്ര സമയം വേണം?",
        a: "ഒരു സെഷൻ ഏകദേശം അഞ്ച് മിനിറ്റ്: ഏതെങ്കിലും ഗെയിം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ ദൈനംദിന പ്ലാൻ പിന്തുടരുക. തോന്നുമ്പോൾ കൂടുതൽ കളിക്കാം.",
      },
      {
        q: "ഇത് ശരിക്കും ശാസ്ത്രത്തെ അടിസ്ഥാനമാക്കിയതാണോ?",
        a: "ഗെയിമുകൾ കോഗ്നിറ്റീവ് സൈക്കോളജിയിലെ അംഗീകൃത ടാസ്കുകളെ അടിസ്ഥാനമാക്കിയുള്ളതാണ്: സ്ട്രൂപ്പ് ടെസ്റ്റ്, ഷുൾട്ടെ പട്ടിക, പ്രതികരണ സമയം, വർക്കിംഗ് മെമ്മറി വ്യായാമങ്ങൾ. Brainura പരിശീലനത്തിനും വിനോദത്തിനുമുള്ള ആപ്പാണ്, മെഡിക്കൽ ഉപകരണമല്ല; ഏതെങ്കിലും രോഗം കണ്ടെത്തുകയോ ചികിത്സിക്കുകയോ തടയുകയോ ചെയ്യുമെന്ന് ഞങ്ങൾ അവകാശപ്പെടുന്നില്ല.",
      },
      {
        q: "ഇതിന് എത്ര ചെലവാകും?",
        a: "ഇൻസ്റ്റാൾ ചെയ്യുന്നത് സൗജന്യമാണ്, 12 ഗെയിമുകൾ എപ്പോഴും സൗജന്യം. ബാക്കി ഗെയിമുകൾ Premium ആണ്, അതായത് സബ്സ്ക്രിപ്ഷൻ. Android ഫോണുകളിൽ പ്രതിമാസമോ വാർഷികമോ: അമേരിക്കയിൽ മാസം $5.99 അല്ലെങ്കിൽ വർഷം $21.99, രാജ്യം അനുസരിച്ച് വില മാറും. iPhone ആപ്പ് ഇപ്പോൾ സൗജന്യമാണ്.",
      },
      {
        q: "അക്കൗണ്ട് വേണോ?",
        a: "വേണ്ട. രജിസ്ട്രേഷനില്ല: ആപ്പ് തുറന്ന് കളിക്കുക. മിക്ക ഗെയിമുകളും ഇന്റർനെറ്റില്ലാതെ പ്രവർത്തിക്കും; അരീനയ്ക്കും ചില സവിശേഷതകൾക്കും ഇന്റർനെറ്റ് വേണം.",
      },
      {
        q: "iPhone-നും Android-നും ഇടയിൽ പുരോഗതി സിങ്ക് ആകുമോ?",
        a: "ഇതുവരെ ഇല്ല. Brainura ആപ്പിൽ അക്കൗണ്ടുകളില്ല, അതുകൊണ്ട് പുരോഗതി അത് ഉണ്ടായ ഉപകരണത്തിൽത്തന്നെ നിൽക്കും. സബ്സ്ക്രിപ്ഷൻ Apple അല്ലെങ്കിൽ Google വഴിയാണ് വാങ്ങുന്നത്, അതിനാൽ ഒരു പ്ലാറ്റ്ഫോമിലെ വാങ്ങൽ മറ്റൊന്നിലേക്ക് തനിയെ മാറില്ല.",
      },
      {
        q: "ഇത് ആർക്കുവേണ്ടിയാണ്?",
        a: "ദിവസവും ഏതാനും മിനിറ്റ് തലച്ചോറിന് വ്യായാമം നൽകാൻ ആഗ്രഹിക്കുന്ന ആർക്കും. ബുദ്ധിമുട്ട് എളുപ്പം മുതൽ വളരെ കഠിനം വരെ പോകുന്നു, അതിനാൽ തുടക്കക്കാർക്കും പസിൽ പ്രേമികൾക്കും പറ്റിയ ലെവൽ കിട്ടും.",
      },
      {
        q: "Chrome എക്സ്റ്റൻഷൻ എന്താണ്?",
        a: "ജോലിക്കിടയിൽ തലച്ചോറിന് ചെറിയ ഇടവേള നൽകുന്ന 6 ഗെയിമുകളുള്ള സൗജന്യ എക്സ്റ്റൻഷൻ. മുകളിലെ ബട്ടൺ അമർത്തി Chrome Web Store വഴി നേടുക.",
      },
    ],
  },
  cta: {
    title: "ഇന്നുതന്നെ നിങ്ങളുടെ ആദ്യ 5 മിനിറ്റ് സെഷൻ ആരംഭിക്കുക",
    body: "ഇൻസ്റ്റാൾ ചെയ്യുന്നത് സൗജന്യം. 12 ഗെയിമുകൾ എപ്പോഴും സൗജന്യം.",
    play: "Google Play-ൽ നേടുക",
    apple: "App Store-ൽ നിന്ന് ഡൗൺലോഡ് ചെയ്യുക",
    chrome: "Chrome എക്സ്റ്റൻഷൻ ചേർക്കുക",
    help: "സഹായം വേണോ? {link}.",
    helpLink: "സപ്പോർട്ടുമായി ബന്ധപ്പെടുക",
  },
  catalog: { title: "ടെസ്റ്റുകൾ, ഗെയിമുകൾ, ലേഖനങ്ങൾ", lead: "" },
};

// ไทย (17.12.2026): ในแอปมี 22 จาก 27 เกม (เกมอักษรสลับและเกมอ่านถูกซ่อนสำหรับภาษาไทย), ฟรี 11 เกม.
// ภาษาไทยในแอปเปิดใช้แล้ว (ตั้งแต่ 1.3.0). Скриншоты пока английские: тайских снимков в public/screenshots нет (capture_web.py --lang th).
const TH: Landing = {
  meta: {
    title: "Brainura – ฝึกสมองวันละ 5 นาที",
    description:
      "ฝึกสมองวันละห้านาทีด้วย 25 เกมสั้น ๆ ฝึกความจำ สมาธิ ความเร็วในการคิด และตรรกะ มีแผนประจำวัน สถิติวันต่อเนื่อง ภาษาไทยในแอป และไม่มีโฆษณา",
  },
  badge: "25 เกมฝึกสมอง · ไม่มีโฆษณา",
  h1: { before: "ให้สมองได้ออกกำลัง ", nowrap: "5 นาที", accent: " ทุกวัน", after: "" },
  lead:
    "Brainura คือชุดเกมฝึกสมองสั้น ๆ สำหรับความจำ สมาธิ ความเร็ว และตรรกะ เล่นคนเดียวหรือท้าเพื่อนก็ได้ ทำตามแผนประจำวัน แล้วดูสถิติวันต่อเนื่องของคุณเพิ่มขึ้น ไม่มีโฆษณา",
  stores: {
    playTop: "ดาวน์โหลดบน",
    playName: "Google Play",
    appleTop: "ดาวน์โหลดบน",
    appleName: "App Store",
    chromeTop: "เพิ่มลงใน Chrome",
    chromeName: "ส่วนขยาย Chrome",
    note: "ติดตั้งฟรี · 12 เกมฟรีตลอดไป",
  },
  areas: ["ความจำ", "สมาธิ", "ความเร็วในการคิด", "ตรรกะ", "ความฉลาดทางอารมณ์"],
  screenshots: {
    title: "ดูการใช้งานจริง",
    lead: "ภายในแอป Android: การฝึกประจำวัน อารีนา รายการเกม และรางวัลของคุณ",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "การฝึกประจำวัน 5 นาที" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "มีเกมสำหรับทุกทักษะ" },
      { src: "/screenshots/en/3_arena.jpg", caption: "ดวลสด ๆ กับเพื่อน" },
      { src: "/screenshots/en/4_reward.jpg", caption: "สะสม XP ปลดล็อกความสำเร็จ" },
    ],
  },
  features: {
    title: "มีอะไร",
    accent: "อยู่ข้างใน",
    lead:
      "เกมสั้น ๆ ที่สร้างจากงานคลาสสิกของจิตวิทยาการรู้คิด จัดตามทักษะที่ฝึก: ความจำ สมาธิ ความเร็วในการคิด ตรรกะ และความฉลาดทางอารมณ์",
    items: [
      {
        icon: "brain",
        title: "25 เกมฝึกสมอง",
        body:
          "แบบทดสอบสตรูป ตารางชูลเท เมทริกซ์ความจำ ซูโดกุ จัดกลุ่มคำ อ่านอารมณ์ และอีกมากมาย แต่ละเกมฝึกความจำ สมาธิ ความเร็ว ตรรกะ หรือความฉลาดทางอารมณ์ 12 เกมฟรีตลอดไป ที่เหลือเป็น Premium",
      },
      {
        icon: "timer",
        title: "แผนประจำวัน ห้านาที",
        body: "รอบสั้น ๆ โปรแกรมประจำวัน และการแจ้งเตือนที่คุณตั้งเองได้ สร้างสถิติวันต่อเนื่องได้โดยไม่ต้องเสียเวลาทั้งเย็น",
      },
      {
        icon: "users",
        title: "ดวลกับเพื่อน",
        body:
          "ภารกิจประจำวันในอารีนาให้ทุกคนเล่นกระดานเดียวกัน และการดวลสดให้คุณแข่งกับเพื่อนแบบตัวต่อตัว ใช้ได้บน Android",
      },
      {
        icon: "target",
        title: "ความยากที่ปรับตามคุณ",
        body:
          "เกมส่วนใหญ่มีถึง 80 ด่าน เล่นได้ดีด่านจะยากขึ้น ถ้าเริ่มติดขัดก็จะง่ายลง: ยากพอให้สนุก แต่ไม่ยากจนท้อ",
      },
      {
        icon: "trophy",
        title: "สถิติวันต่อเนื่อง XP และความสำเร็จ",
        body: "ความสำเร็จกว่า 100 รายการ สถิติวันต่อเนื่อง และ XP ทำให้ความสม่ำเสมอของคุณเป็นสิ่งที่มองเห็นได้จริง",
      },
      {
        icon: "shield",
        title: "ไม่มีโฆษณา 41 ภาษา",
        body:
          "ไม่มีโฆษณาคั่นระหว่างเกม แอปมีให้เลือก 41 ภาษา รวมถึงภาษาไทย ตั้งแต่อังกฤษและสเปนไปจนถึงฟินแลนด์และฮินดี",
      },
    ],
  },
  faq: {
    title: "คำถามที่คุณอาจสงสัย",
    lead: "คำตอบสั้น ๆ ถ้ายังมีอะไรไม่ชัดเจน ดูเพิ่มเติมได้ที่{support}",
    supportLink: "หน้าช่วยเหลือ",
    items: [
      {
        q: "ต้องใช้เวลาเท่าไร?",
        a: "หนึ่งรอบใช้เวลาประมาณห้านาที: เลือกเกมไหนก็ได้ หรือทำตามแผนประจำวัน อยากเล่นต่อก็เล่นได้เลย",
      },
      {
        q: "มีพื้นฐานจากวิทยาศาสตร์จริงไหม?",
        a: "เกมสร้างจากงานคลาสสิกของจิตวิทยาการรู้คิด เช่น แบบทดสอบสตรูป ตารางชูลเท แบบฝึกเวลาตอบสนองและความจำใช้งาน Brainura เป็นแอปสำหรับฝึกและความบันเทิง ไม่ใช่อุปกรณ์ทางการแพทย์ เราไม่อ้างว่าแอปช่วยวินิจฉัย รักษา หรือป้องกันโรคใด ๆ",
      },
      {
        q: "ราคาเท่าไร?",
        a: "ติดตั้งฟรี และ 12 เกมฟรีตลอดไป เกมที่เหลือเป็น Premium คือการสมัครสมาชิก บน Android มีแบบรายเดือนและรายปี ราคาแตกต่างกันตามประเทศและแสดงในสโตร์ (ตัวอย่างเช่น ในสหรัฐอเมริกา $5.99 ต่อเดือน หรือ $21.99 ต่อปี) แอป iPhone ตอนนี้ใช้ได้ฟรี",
      },
      {
        q: "ต้องมีบัญชีไหม?",
        a: "ไม่ต้อง ไม่มีการสมัครสมาชิก เปิดแอปแล้วเล่นได้เลย เกมส่วนใหญ่เล่นได้โดยไม่ต้องใช้อินเทอร์เน็ต ส่วนอารีนาและฟีเจอร์บางอย่างต้องเชื่อมต่ออินเทอร์เน็ต",
      },
      {
        q: "ความคืบหน้าซิงก์ระหว่าง iPhone กับ Android ไหม?",
        a: "ยังไม่ซิงก์ Brainura ไม่มีบัญชีผู้ใช้ ความคืบหน้าจึงอยู่บนอุปกรณ์ที่คุณเล่น การสมัครสมาชิกซื้อผ่าน Apple หรือ Google ดังนั้นการซื้อบนแพลตฟอร์มหนึ่งจะไม่ย้ายไปอีกแพลตฟอร์มโดยอัตโนมัติ",
      },
      {
        q: "เหมาะกับใคร?",
        a: "ทุกคนที่อยากฝึกสมองสั้น ๆ ทุกวัน ความยากมีตั้งแต่ง่ายไปจนถึงยากมาก ทั้งมือใหม่และคนชอบปริศนาจึงหาด่านที่เหมาะกับตัวเองได้",
      },
      {
        q: "ส่วนขยาย Chrome คืออะไร?",
        a: "ส่วนขยายฟรีที่มี 6 เกม ไว้พักสมองสั้น ๆ ระหว่างทำงาน ติดตั้งจาก Chrome Web Store ผ่านปุ่มด้านบน",
      },
    ],
  },
  cta: {
    title: "เริ่มฝึก 5 นาทีแรกของคุณวันนี้",
    body: "ติดตั้งฟรี 12 เกมฟรีตลอดไป",
    play: "ดาวน์โหลดบน Google Play",
    apple: "ดาวน์โหลดบน App Store",
    chrome: "เพิ่มส่วนขยาย Chrome",
    help: "ต้องการความช่วยเหลือ? {link}",
    helpLink: "ติดต่อฝ่ายช่วยเหลือ",
  },
  catalog: { title: "แบบทดสอบ เกม และบทความ", lead: "ลองฝึกสมองในเบราว์เซอร์ได้ทันที แล้วดูว่าเป็นอย่างไร" },
};

// 한국어 (17.12.2026): 앱에는 27개 중 22개 게임 (CJK 게이트), 무료 11개. 한국어는 앱에서 이미 켜져 있어요.
// Скриншоты пока английские: корейских снимков в public/screenshots нет (capture_web.py --lang ko).
const KO: Landing = {
  meta: {
    title: "Brainura – 하루 5분 두뇌 트레이닝",
    description:
      "하루 5분 두뇌 트레이닝. 기억력, 집중력, 처리 속도, 논리를 위한 25개의 짧은 게임. 매일 플랜, 연속 기록, 한국어 지원, 광고 없음.",
  },
  badge: "두뇌 게임 25개 · 광고 없음",
  h1: { before: "매일 ", nowrap: "5분", accent: " 두뇌 운동", after: "" },
  lead:
    "Brainura는 기억력, 집중력, 속도, 논리를 위한 짧은 두뇌 게임 모음이에요. 혼자 하거나 친구에게 도전하고, 매일 플랜을 따라가며 연속 기록을 늘려 보세요. 광고는 없어요.",
  stores: {
    playTop: "다운로드하기",
    playName: "Google Play",
    appleTop: "다운로드하기",
    appleName: "App Store",
    chromeTop: "Chrome에 추가",
    chromeName: "Chrome 확장 프로그램",
    note: "무료 설치 · 12개 게임은 계속 무료",
  },
  areas: ["기억력", "집중력", "처리 속도", "논리", "감정 지능"],
  screenshots: {
    title: "실제 화면",
    lead: "Android 앱 내부: 매일 트레이닝, 아레나, 게임 목록, 보상.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "매일 5분 트레이닝" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "능력별 게임" },
      { src: "/screenshots/en/3_arena.jpg", caption: "친구와 실시간 대결" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP를 모으고 업적을 열어요" },
    ],
  },
  features: {
    title: "안에 무엇이",
    accent: "있을까요",
    lead:
      "인지심리학의 고전 과제를 바탕으로 만든 짧은 게임을 훈련하는 능력별로 나눴어요: 기억력, 집중력, 처리 속도, 논리, 감정 지능.",
    items: [
      {
        icon: "brain",
        title: "두뇌 게임 25개",
        body:
          "스트룹 테스트, 슐테 표, 마인드 매트릭스, 스도쿠, 단어 그룹, 표정 스와이프 등. 게임마다 기억력, 집중력, 속도, 논리, 감정 지능 중 하나를 훈련해요. 12개는 계속 무료이고 나머지는 Premium이에요.",
      },
      {
        icon: "timer",
        title: "매일 플랜, 5분",
        body: "짧은 세션, 매일 프로그램, 직접 정하는 알림. 저녁 시간을 통째로 쓰지 않고도 연속 기록을 쌓을 수 있어요.",
      },
      {
        icon: "users",
        title: "친구와 대결",
        body:
          "아레나의 오늘의 도전에서는 모두가 같은 판을 풀고, 실시간 대결로 친구와 일대일 승부를 겨룰 수 있어요. Android에서 이용할 수 있어요.",
      },
      {
        icon: "target",
        title: "실력에 맞춰 바뀌는 난이도",
        body:
          "대부분의 게임은 최대 80레벨이에요. 잘하면 레벨이 오르고, 어려워하면 내려가요: 재미있을 만큼 어렵지만 벽처럼 느껴지지는 않아요.",
      },
      {
        icon: "trophy",
        title: "연속 기록, XP, 업적",
        body: "100개가 넘는 업적, 매일 연속 기록, XP로 꾸준함을 눈으로 확인할 수 있어요.",
      },
      {
        icon: "shield",
        title: "광고 없음, 41개 언어",
        body:
          "게임 사이에 광고가 없어요. 앱은 한국어를 포함해 영어, 스페인어부터 핀란드어, 힌디어, 태국어까지 41개 언어를 지원해요.",
      },
    ],
  },
  faq: {
    title: "궁금하실 만한 질문",
    lead: "짧게 답해 드려요. 그래도 궁금한 점이 있으면 {support}에서 더 알아보세요.",
    supportLink: "도움말 페이지",
    items: [
      {
        q: "시간이 얼마나 걸려요?",
        a: "한 세션은 5분 정도예요. 아무 게임이나 고르거나 매일 플랜을 따라가면 돼요. 더 하고 싶을 때는 계속해도 좋아요.",
      },
      {
        q: "정말 과학에 근거한 건가요?",
        a: "게임은 인지심리학의 고전 과제를 바탕으로 만들었어요: 스트룹 테스트, 슐테 표, 반응 시간과 작업 기억 과제 등. Brainura는 훈련과 즐거움을 위한 앱이며 의료 기기가 아니에요. 어떤 질환을 진단하거나 치료하거나 예방한다고 주장하지 않아요.",
      },
      {
        q: "비용은 얼마예요?",
        a: "설치는 무료이고 12개 게임은 계속 무료예요. 나머지 게임은 Premium, 즉 구독이에요. Android에서는 월간 또는 연간이며 가격은 나라마다 다르고 스토어에 표시돼요(예: 미국은 월 $5.99, 연 $21.99). iPhone 앱은 현재 무료예요.",
      },
      {
        q: "계정이 필요해요?",
        a: "아니요. 가입 없이 앱을 열고 바로 시작하면 돼요. 대부분의 게임은 오프라인으로 할 수 있고, 아레나와 일부 기능은 인터넷 연결이 필요해요.",
      },
      {
        q: "iPhone과 Android 사이에 진행 상황이 동기화되나요?",
        a: "아직은 아니에요. Brainura에는 계정이 없어서 진행 상황은 기록한 기기에 남아요. 구독은 Apple이나 Google을 통해 구매하므로, 한쪽에서 산 것이 다른 쪽으로 자동으로 옮겨지지 않아요.",
      },
      {
        q: "누구를 위한 앱이에요?",
        a: "매일 짧게 두뇌 운동을 하고 싶은 모든 사람이요. 난이도는 쉬움부터 아주 어려움까지 있어서 처음 하는 사람도 퍼즐 마니아도 맞는 레벨을 찾을 수 있어요.",
      },
      {
        q: "Chrome 확장 프로그램은 뭐예요?",
        a: "일하는 중간에 잠깐 머리를 식힐 수 있는 6개 게임이 든 무료 확장 프로그램이에요. 위의 버튼을 눌러 Chrome 웹 스토어에서 설치하세요.",
      },
    ],
  },
  cta: {
    title: "오늘 첫 5분 세션을 시작하세요",
    body: "무료 설치. 12개 게임은 계속 무료예요.",
    play: "Google Play에서 받기",
    apple: "App Store에서 다운로드",
    chrome: "Chrome 확장 프로그램 추가",
    help: "도움이 필요하세요? {link}.",
    helpLink: "고객 지원에 문의하기",
  },
  catalog: { title: "테스트, 게임, 읽을거리", lead: "브라우저에서 바로 두뇌 트레이닝을 해 보고 어떤지 확인해 보세요." },
};

// ਪੰਜਾਬੀ (17.12.2026): ਐਪ ਵਿੱਚ 27 ਵਿੱਚੋਂ 22 ਗੇਮਾਂ (ਅੱਖਰਾਂ ਅਤੇ ਪੜ੍ਹਨ ਵਾਲੀਆਂ ਗੇਮਾਂ ਅਬੁਗਿਡਾ ਗੇਟ ਕਾਰਨ ਲੁਕੀਆਂ), 11 ਮੁਫ਼ਤ.
// Флаг `punjabiLocale` пока OFF: про панджаби в приложении не пишем — «41 ਭਾਸ਼ਾਵਾਂ» без перечня с панджаби.
// Скриншоты английские: листинга `pa` в Play ещё нет (capture_web.py --lang pa после флипа).
const PA: Landing = {
  meta: {
    title: "Brainura – ਦਿਨ ਦੇ 5 ਮਿੰਟ ਦੀ ਦਿਮਾਗੀ ਕਸਰਤ",
    description:
      "ਦਿਨ ਦੇ ਪੰਜ ਮਿੰਟ ਦੀ ਦਿਮਾਗੀ ਕਸਰਤ: ਯਾਦਦਾਸ਼ਤ, ਧਿਆਨ, ਸੋਚ ਦੀ ਰਫ਼ਤਾਰ ਅਤੇ ਤਰਕ ਲਈ 25 ਛੋਟੀਆਂ ਗੇਮਾਂ। ਰੋਜ਼ਾਨਾ ਪਲਾਨ, ਲਗਾਤਾਰ ਦਿਨਾਂ ਦਾ ਸਿਲਸਿਲਾ, ਕੋਈ ਇਸ਼ਤਿਹਾਰ ਨਹੀਂ।",
  },
  badge: "25 ਦਿਮਾਗੀ ਖੇਡਾਂ · ਕੋਈ ਇਸ਼ਤਿਹਾਰ ਨਹੀਂ",
  h1: { before: "ਦਿਮਾਗ ਦੀ ਕਸਰਤ, ", nowrap: "5 ਮਿੰਟ", accent: " ਹਰ ਰੋਜ਼", after: "।" },
  lead:
    "Brainura ਯਾਦਦਾਸ਼ਤ, ਧਿਆਨ, ਰਫ਼ਤਾਰ ਅਤੇ ਤਰਕ ਲਈ ਛੋਟੀਆਂ ਦਿਮਾਗੀ ਖੇਡਾਂ ਦਾ ਸੰਗ੍ਰਹਿ ਹੈ। ਇਕੱਲੇ ਖੇਡੋ ਜਾਂ ਦੋਸਤਾਂ ਨੂੰ ਚੁਣੌਤੀ ਦਿਓ, ਰੋਜ਼ਾਨਾ ਪਲਾਨ ਮੰਨੋ ਅਤੇ ਆਪਣਾ ਸਿਲਸਿਲਾ ਵਧਦਾ ਵੇਖੋ। ਕੋਈ ਇਸ਼ਤਿਹਾਰ ਨਹੀਂ।",
  stores: {
    playTop: "ਇੱਥੋਂ ਲਓ",
    playName: "Google Play",
    appleTop: "ਇੱਥੋਂ ਡਾਊਨਲੋਡ ਕਰੋ",
    appleName: "App Store",
    chromeTop: "Chrome ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ",
    chromeName: "Chrome ਐਕਸਟੈਂਸ਼ਨ",
    note: "ਇੰਸਟਾਲ ਮੁਫ਼ਤ · 12 ਗੇਮਾਂ ਹਮੇਸ਼ਾ ਮੁਫ਼ਤ",
  },
  areas: ["ਯਾਦਦਾਸ਼ਤ", "ਧਿਆਨ", "ਸੋਚ ਦੀ ਰਫ਼ਤਾਰ", "ਤਰਕ", "ਭਾਵਨਾਤਮਕ ਸਮਝ"],
  screenshots: {
    title: "ਵੇਖੋ ਇਹ ਕਿਵੇਂ ਚੱਲਦਾ ਹੈ",
    lead: "Android ਐਪ ਦੇ ਅੰਦਰੋਂ: ਤੁਹਾਡੀ ਰੋਜ਼ਾਨਾ ਕਸਰਤ, ਅਖਾੜਾ, ਗੇਮਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਤੁਹਾਡੀਆਂ ਪ੍ਰਾਪਤੀਆਂ।",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "ਤੁਹਾਡੀ ਰੋਜ਼ਾਨਾ ਪੰਜ ਮਿੰਟ ਦੀ ਕਸਰਤ" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "ਹਰ ਹੁਨਰ ਲਈ ਗੇਮਾਂ" },
      { src: "/screenshots/en/3_arena.jpg", caption: "ਦੋਸਤਾਂ ਨਾਲ ਸਿੱਧਾ ਮੁਕਾਬਲਾ" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP ਕਮਾਓ, ਪ੍ਰਾਪਤੀਆਂ ਖੋਲ੍ਹੋ" },
    ],
  },
  features: {
    title: "ਅੰਦਰ",
    accent: "ਕੀ ਹੈ",
    lead:
      "ਬੋਧਾਤਮਕ ਮਨੋਵਿਗਿਆਨ ਦੇ ਮਿਆਰੀ ਕੰਮਾਂ ਉੱਤੇ ਆਧਾਰਿਤ ਛੋਟੀਆਂ ਗੇਮਾਂ, ਉਸ ਹੁਨਰ ਅਨੁਸਾਰ ਵੰਡੀਆਂ ਜਿਸ ਦਾ ਅਭਿਆਸ ਕਰਵਾਉਂਦੀਆਂ ਹਨ: ਯਾਦਦਾਸ਼ਤ, ਧਿਆਨ, ਸੋਚ ਦੀ ਰਫ਼ਤਾਰ, ਤਰਕ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸਮਝ।",
    items: [
      {
        icon: "brain",
        title: "25 ਦਿਮਾਗੀ ਖੇਡਾਂ",
        body:
          "«ਸਟ੍ਰੂਪ ਟੈਸਟ», «ਸ਼ੁਲਟੇ ਟੇਬਲ», «ਯਾਦ ਦੇ ਖ਼ਾਨੇ», «ਸੁਡੋਕੂ», «ਸ਼ਬਦ ਸਮੂਹ», «ਚਿਹਰਾ ਪੜ੍ਹੋ» ਅਤੇ ਹੋਰ ਬਹੁਤ ਸਾਰੀਆਂ। ਹਰ ਗੇਮ ਯਾਦਦਾਸ਼ਤ, ਧਿਆਨ, ਰਫ਼ਤਾਰ, ਤਰਕ ਜਾਂ ਭਾਵਨਾਤਮਕ ਸਮਝ ਦਾ ਅਭਿਆਸ ਕਰਵਾਉਂਦੀ ਹੈ। 12 ਗੇਮਾਂ ਹਮੇਸ਼ਾ ਮੁਫ਼ਤ; ਬਾਕੀ Premium ਹਨ।",
      },
      {
        icon: "timer",
        title: "ਰੋਜ਼ਾਨਾ ਪਲਾਨ, ਪੰਜ ਮਿੰਟ",
        body: "ਛੋਟੇ ਸੈਸ਼ਨ, ਰੋਜ਼ ਦਾ ਪ੍ਰੋਗਰਾਮ ਅਤੇ ਤੁਹਾਡੇ ਹੱਥ ਵਿੱਚ ਰਹਿਣ ਵਾਲੀਆਂ ਯਾਦ-ਦਹਾਨੀਆਂ। ਸਾਰੀ ਸ਼ਾਮ ਲਾਏ ਬਿਨਾਂ ਸਿਲਸਿਲਾ ਵਧਾਓ।",
      },
      {
        icon: "users",
        title: "ਦੋਸਤਾਂ ਨਾਲ ਮੁਕਾਬਲਾ",
        body:
          "ਅਖਾੜੇ ਦੀ ਰੋਜ਼ਾਨਾ ਚੁਣੌਤੀ ਸਭ ਨੂੰ ਇੱਕੋ ਬੋਰਡ ਉੱਤੇ ਲੈ ਆਉਂਦੀ ਹੈ, ਅਤੇ ਲਾਈਵ ਦੁਵੱਲੇ ਵਿੱਚ ਦੋਸਤਾਂ ਨਾਲ ਸਿੱਧਾ ਮੁਕਾਬਲਾ ਹੁੰਦਾ ਹੈ। Android ਫ਼ੋਨਾਂ ਉੱਤੇ ਉਪਲਬਧ।",
      },
      {
        icon: "target",
        title: "ਤੁਹਾਡੇ ਨਾਲ ਬਦਲਦੀ ਔਖਿਆਈ",
        body:
          "ਜ਼ਿਆਦਾਤਰ ਗੇਮਾਂ ਵਿੱਚ 80 ਤੱਕ ਲੈਵਲ ਹਨ। ਚੰਗਾ ਖੇਡਣ ਨਾਲ ਲੈਵਲ ਵਧਦਾ ਹੈ, ਔਖਾ ਲੱਗੇ ਤਾਂ ਘਟਦਾ ਹੈ: ਦਿਲਚਸਪੀ ਬਣੀ ਰਹੇ ਇੰਨਾ ਔਖਾ, ਪਰ ਕਦੇ ਕੰਧ ਵਾਂਗ ਨਹੀਂ।",
      },
      {
        icon: "trophy",
        title: "ਸਿਲਸਿਲਾ, XP ਅਤੇ ਪ੍ਰਾਪਤੀਆਂ",
        body: "100 ਤੋਂ ਵੱਧ ਪ੍ਰਾਪਤੀਆਂ, ਰੋਜ਼ਾਨਾ ਸਿਲਸਿਲਾ ਅਤੇ XP ਤੁਹਾਡੀ ਨਿਯਮਿਤਤਾ ਨੂੰ ਅੱਖਾਂ ਸਾਹਮਣੇ ਲੈ ਆਉਂਦੇ ਹਨ।",
      },
      {
        icon: "shield",
        title: "ਕੋਈ ਇਸ਼ਤਿਹਾਰ ਨਹੀਂ, 41 ਭਾਸ਼ਾਵਾਂ",
        body:
          "ਗੇਮਾਂ ਵਿਚਕਾਰ ਕੋਈ ਇਸ਼ਤਿਹਾਰ ਨਹੀਂ। ਐਪ ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਅਤੇ ਤਮਿਲ ਤੋਂ ਲੈ ਕੇ ਫ਼ਿਨਿਸ਼ ਅਤੇ ਥਾਈ ਤੱਕ 41 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਉਪਲਬਧ ਹੈ।",
      },
    ],
  },
  faq: {
    title: "ਜੋ ਤੁਸੀਂ ਪੁੱਛਣਾ ਚਾਹੋ",
    lead: "ਛੋਟੇ ਜਵਾਬ। ਕੁਝ ਹੋਰ ਸਪਸ਼ਟ ਨਾ ਹੋਵੇ ਤਾਂ ਵਧੇਰੇ ਜਾਣਕਾਰੀ ਇੱਥੇ ਹੈ: {support}।",
    supportLink: "ਮਦਦ ਪੰਨਾ",
    items: [
      {
        q: "ਇਸ ਨੂੰ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?",
        a: "ਇੱਕ ਸੈਸ਼ਨ ਲਗਭਗ ਪੰਜ ਮਿੰਟ ਦਾ: ਕੋਈ ਵੀ ਗੇਮ ਚੁਣੋ ਜਾਂ ਰੋਜ਼ਾਨਾ ਪਲਾਨ ਮੰਨੋ। ਮਨ ਹੋਵੇ ਤਾਂ ਹੋਰ ਖੇਡੋ।",
      },
      {
        q: "ਕੀ ਇਹ ਸੱਚਮੁੱਚ ਵਿਗਿਆਨ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ?",
        a: "ਗੇਮਾਂ ਬੋਧਾਤਮਕ ਮਨੋਵਿਗਿਆਨ ਦੇ ਮਿਆਰੀ ਕੰਮਾਂ ਉੱਤੇ ਆਧਾਰਿਤ ਹਨ: ਸਟ੍ਰੂਪ ਟੈਸਟ, ਸ਼ੁਲਟੇ ਟੇਬਲ, ਪ੍ਰਤੀਕਿਰਿਆ ਸਮਾਂ ਅਤੇ ਵਰਕਿੰਗ ਮੈਮਰੀ ਦੀਆਂ ਕਸਰਤਾਂ। Brainura ਅਭਿਆਸ ਅਤੇ ਮਨੋਰੰਜਨ ਲਈ ਐਪ ਹੈ, ਮੈਡੀਕਲ ਉਪਕਰਨ ਨਹੀਂ; ਅਸੀਂ ਕਿਸੇ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ, ਇਲਾਜ ਜਾਂ ਰੋਕਥਾਮ ਦਾ ਦਾਅਵਾ ਨਹੀਂ ਕਰਦੇ।",
      },
      {
        q: "ਇਸ ਦੀ ਕੀਮਤ ਕਿੰਨੀ ਹੈ?",
        a: "ਇੰਸਟਾਲ ਮੁਫ਼ਤ ਹੈ, ਅਤੇ 12 ਗੇਮਾਂ ਹਮੇਸ਼ਾ ਮੁਫ਼ਤ ਹਨ। ਬਾਕੀ ਗੇਮਾਂ Premium ਹਨ, ਯਾਨੀ ਗਾਹਕੀ। Android ਫ਼ੋਨਾਂ ਉੱਤੇ ਮਹੀਨਾਵਾਰ ਜਾਂ ਸਾਲਾਨਾ: ਅਮਰੀਕਾ ਵਿੱਚ $5.99 ਮਹੀਨਾ ਜਾਂ $21.99 ਸਾਲ, ਦੇਸ਼ ਮੁਤਾਬਕ ਕੀਮਤ ਬਦਲਦੀ ਹੈ। iPhone ਵਾਲੀ ਐਪ ਹਾਲੇ ਮੁਫ਼ਤ ਹੈ।",
      },
      {
        q: "ਕੀ ਖਾਤੇ ਦੀ ਲੋੜ ਹੈ?",
        a: "ਨਹੀਂ। ਕੋਈ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨਹੀਂ: ਐਪ ਖੋਲ੍ਹੋ ਅਤੇ ਖੇਡੋ। ਜ਼ਿਆਦਾਤਰ ਗੇਮਾਂ ਇੰਟਰਨੈੱਟ ਤੋਂ ਬਿਨਾਂ ਚੱਲਦੀਆਂ ਹਨ; ਅਖਾੜੇ ਅਤੇ ਕੁਝ ਖ਼ੂਬੀਆਂ ਲਈ ਇੰਟਰਨੈੱਟ ਚਾਹੀਦਾ ਹੈ।",
      },
      {
        q: "ਕੀ iPhone ਅਤੇ Android ਵਿਚਕਾਰ ਤਰੱਕੀ ਸਿੰਕ ਹੁੰਦੀ ਹੈ?",
        a: "ਹਾਲੇ ਨਹੀਂ। Brainura ਐਪ ਵਿੱਚ ਖਾਤੇ ਨਹੀਂ ਹਨ, ਇਸ ਲਈ ਤਰੱਕੀ ਉਸੇ ਡਿਵਾਈਸ ਉੱਤੇ ਰਹਿੰਦੀ ਹੈ ਜਿੱਥੇ ਹੋਈ। ਗਾਹਕੀ Apple ਜਾਂ Google ਰਾਹੀਂ ਖ਼ਰੀਦੀ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਇੱਕ ਪਲੇਟਫ਼ਾਰਮ ਦੀ ਖ਼ਰੀਦ ਦੂਜੇ ਉੱਤੇ ਆਪਣੇ-ਆਪ ਨਹੀਂ ਜਾਂਦੀ।",
      },
      {
        q: "ਇਹ ਕਿਸ ਲਈ ਹੈ?",
        a: "ਹਰ ਉਸ ਇਨਸਾਨ ਲਈ ਜੋ ਰੋਜ਼ ਕੁਝ ਮਿੰਟ ਦਿਮਾਗ ਦੀ ਕਸਰਤ ਕਰਨੀ ਚਾਹੁੰਦਾ ਹੈ। ਔਖਿਆਈ ਸੌਖੀ ਤੋਂ ਬਹੁਤ ਔਖੀ ਤੱਕ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਨਵੇਂ ਖਿਡਾਰੀਆਂ ਅਤੇ ਬੁਝਾਰਤਾਂ ਦੇ ਸ਼ੌਕੀਨਾਂ, ਦੋਹਾਂ ਨੂੰ ਢੁਕਵਾਂ ਲੈਵਲ ਮਿਲਦਾ ਹੈ।",
      },
      {
        q: "Chrome ਐਕਸਟੈਂਸ਼ਨ ਕੀ ਹੈ?",
        a: "ਕੰਮ ਦੇ ਵਿਚਕਾਰ ਦਿਮਾਗ ਨੂੰ ਛੋਟੀ ਬ੍ਰੇਕ ਦੇਣ ਵਾਲੀ 6 ਗੇਮਾਂ ਦੀ ਮੁਫ਼ਤ ਐਕਸਟੈਂਸ਼ਨ। ਉੱਪਰਲਾ ਬਟਨ ਦਬਾ ਕੇ Chrome Web Store ਤੋਂ ਲਓ।",
      },
    ],
  },
  cta: {
    title: "ਅੱਜ ਹੀ ਆਪਣਾ ਪਹਿਲਾ 5 ਮਿੰਟ ਦਾ ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਕਰੋ",
    body: "ਇੰਸਟਾਲ ਮੁਫ਼ਤ। 12 ਗੇਮਾਂ ਹਮੇਸ਼ਾ ਮੁਫ਼ਤ।",
    play: "Google Play ਤੋਂ ਲਓ",
    apple: "App Store ਤੋਂ ਡਾਊਨਲੋਡ ਕਰੋ",
    chrome: "Chrome ਐਕਸਟੈਂਸ਼ਨ ਸ਼ਾਮਲ ਕਰੋ",
    help: "ਮਦਦ ਚਾਹੀਦੀ ਹੈ? {link}।",
    helpLink: "ਸਹਾਇਤਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
  },
  catalog: { title: "ਟੈਸਟ, ਗੇਮਾਂ ਅਤੇ ਲੇਖ", lead: "" },
};

// ខ្មែរ (17.12.2026): ក្នុងកម្មវិធីមានហ្គេម 22 (21 ក្នុងចំណោម 26 + «ដៃទាំងពីរ»; ហ្គេមអក្សរ និងហ្គេមអានត្រូវបានលាក់ដោយច្រកអាប៊ូហ្គីដា), 11 ឥតគិតថ្លៃ។
// Флаг `khmerLocale` пока OFF: про кхмерский в приложении не пишем — «41 ភាសា» без перечня с кхмерским.
// Скриншоты пока английские: набора стора `km` в репо нет (docs/aso …/gp/km не закоммичен) — взять из Play после выхода листинга.
const KM: Landing = {
  meta: {
    title: "Brainura – ហ្វឹកហាត់ខួរក្បាល 5 នាទីក្នុងមួយថ្ងៃ",
    description:
      "ហ្វឹកហាត់ខួរក្បាលប្រាំនាទីក្នុងមួយថ្ងៃ៖ ហ្គេមខ្លីៗចំនួន 25 សម្រាប់ការចងចាំ ការផ្ដោតអារម្មណ៍ ល្បឿនគិត និងតក្កវិជ្ជា។ ផែនការប្រចាំថ្ងៃ ថ្ងៃជាប់គ្នា គ្មានពាណិជ្ជកម្ម។",
  },
  badge: "ហ្គេមខួរក្បាល 25 · គ្មានពាណិជ្ជកម្ម",
  h1: { before: "ហ្វឹកហាត់ខួរក្បាល ", nowrap: "5 នាទី", accent: " ជារៀងរាល់ថ្ងៃ", after: "" },
  lead:
    "Brainura ជាបណ្ដុំហ្គេមខួរក្បាលខ្លីៗសម្រាប់ការចងចាំ ការផ្ដោតអារម្មណ៍ ល្បឿន និងតក្កវិជ្ជា។ លេងម្នាក់ឯង ឬប្រជែងជាមួយមិត្តភក្ដិ ធ្វើតាមផែនការប្រចាំថ្ងៃ ហើយមើលថ្ងៃជាប់គ្នារបស់អ្នកកើនឡើង។ គ្មានពាណិជ្ជកម្ម។",
  stores: {
    playTop: "ទាញយកពី",
    playName: "Google Play",
    appleTop: "ទាញយកនៅលើ",
    appleName: "App Store",
    chromeTop: "បន្ថែមទៅ Chrome",
    chromeName: "កម្មវិធីបន្ថែម Chrome",
    note: "ដំឡើងឥតគិតថ្លៃ · ហ្គេម 12 ឥតគិតថ្លៃជានិច្ច",
  },
  areas: ["ការចងចាំ", "ការផ្ដោតអារម្មណ៍", "ល្បឿនគិត", "តក្កវិជ្ជា", "បញ្ញាអារម្មណ៍"],
  screenshots: {
    title: "មើលពីរបៀបដែលវាដំណើរការ",
    lead: "ទិដ្ឋភាពខាងក្នុងកម្មវិធី Android៖ ការហ្វឹកហាត់ប្រចាំថ្ងៃ សង្វៀន បញ្ជីហ្គេម និងសមិទ្ធផលរបស់អ្នក។",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "ការហ្វឹកហាត់ប្រាំនាទីប្រចាំថ្ងៃរបស់អ្នក" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "ហ្គេមសម្រាប់គ្រប់ជំនាញ" },
      { src: "/screenshots/en/3_arena.jpg", caption: "ប្រកួតផ្ទាល់ជាមួយមិត្តភក្ដិ" },
      { src: "/screenshots/en/4_reward.jpg", caption: "ទទួល XP និងបើកសមិទ្ធផល" },
    ],
  },
  features: {
    title: "មានអ្វីខ្លះ",
    accent: "នៅខាងក្នុង",
    lead:
      "ហ្គេមខ្លីៗផ្អែកលើកិច្ចការស្តង់ដារនៃចិត្តវិទ្យាការយល់ដឹង ដែលបែងចែកតាមជំនាញដែលវាហ្វឹកហាត់៖ ការចងចាំ ការផ្ដោតអារម្មណ៍ ល្បឿនគិត តក្កវិជ្ជា និងបញ្ញាអារម្មណ៍។",
    items: [
      {
        icon: "brain",
        title: "ហ្គេមខួរក្បាល 25",
        body:
          "«តេស្ត Stroop» «តារាង Schulte» «ម៉ាទ្រីសគំនិត» «Sudoku» «ក្រុមពាក្យ» «យល់ចិត្ត» និងច្រើនទៀត។ ហ្គេមនីមួយៗហ្វឹកហាត់ការចងចាំ ការផ្ដោតអារម្មណ៍ ល្បឿន តក្កវិជ្ជា ឬបញ្ញាអារម្មណ៍។ ហ្គេម 12 ឥតគិតថ្លៃជានិច្ច ហើយហ្គេមផ្សេងទៀតជា Premium។",
      },
      {
        icon: "timer",
        title: "ផែនការប្រចាំថ្ងៃ ប្រាំនាទី",
        body: "វគ្គខ្លីៗ កម្មវិធីប្រចាំថ្ងៃ និងការរំលឹកដែលអ្នកកំណត់ខ្លួនឯង។ បង្កើនថ្ងៃជាប់គ្នាដោយមិនចាំបាច់ចំណាយពេលពេញមួយល្ងាច។",
      },
      {
        icon: "users",
        title: "ប្រកួតជាមួយមិត្តភក្ដិ",
        body:
          "ការប្រជែងប្រចាំថ្ងៃក្នុងសង្វៀនដាក់អ្នកទាំងអស់គ្នាលើតារាងតែមួយ ហើយការប្រកួតផ្ទាល់មួយទល់មួយ ទល់នឹងមិត្តភក្ដិក្នុងពេលជាក់ស្ដែង។ មាននៅលើទូរស័ព្ទ Android។",
      },
      {
        icon: "target",
        title: "កម្រិតលំបាកដែលប្ដូរតាមអ្នក",
        body:
          "ហ្គេមភាគច្រើនមានរហូតដល់ 80 កម្រិត។ លេងបានល្អ កម្រិតឡើង លេងពិបាក កម្រិតចុះ៖ ពិបាកល្មមឱ្យនៅតែចាប់អារម្មណ៍ ប៉ុន្តែមិនដែលក្លាយជាជញ្ជាំងទេ។",
      },
      {
        icon: "trophy",
        title: "ថ្ងៃជាប់គ្នា XP និងសមិទ្ធផល",
        body: "សមិទ្ធផលជាង 100 ថ្ងៃជាប់គ្នាប្រចាំថ្ងៃ និង XP ធ្វើឱ្យភាពទៀងទាត់របស់អ្នកមើលឃើញ។",
      },
      {
        icon: "shield",
        title: "គ្មានពាណិជ្ជកម្ម 41 ភាសា",
        body:
          "គ្មានពាណិជ្ជកម្មរវាងហ្គេមទេ។ កម្មវិធីមានជា 41 ភាសា ចាប់ពីអង់គ្លេស ថៃ និងវៀតណាម រហូតដល់ហ្វាំងឡង់ និងជប៉ុន។",
      },
    ],
  },
  faq: {
    title: "អ្វីដែលអ្នកចង់សួរ",
    lead: "ចម្លើយខ្លីៗ។ បើមានអ្វីមិនច្បាស់ ព័ត៌មានលម្អិតមាននៅ{support}។",
    supportLink: "ទំព័រជំនួយ",
    items: [
      {
        q: "តើត្រូវចំណាយពេលប៉ុន្មាន?",
        a: "មួយវគ្គប្រហែលប្រាំនាទី៖ ជ្រើសរើសហ្គេមណាមួយ ឬធ្វើតាមផែនការប្រចាំថ្ងៃ។ បើចង់ អ្នកអាចលេងបន្ថែមទៀត។",
      },
      {
        q: "តើវាផ្អែកលើវិទ្យាសាស្ត្រពិតមែនទេ?",
        a: "ហ្គេមផ្អែកលើកិច្ចការស្តង់ដារនៃចិត្តវិទ្យាការយល់ដឹង៖ តេស្ត Stroop តារាង Schulte ពេលប្រតិកម្ម និងលំហាត់អង្គចងចាំធ្វើការ។ Brainura ជាកម្មវិធីសម្រាប់ហ្វឹកហាត់ និងកម្សាន្ត មិនមែនជាឧបករណ៍វេជ្ជសាស្ត្រទេ ហើយយើងមិនអះអាងថាវាធ្វើរោគវិនិច្ឆ័យ ព្យាបាល ឬការពារជំងឺណាមួយឡើយ។",
      },
      {
        q: "តើវាតម្លៃប៉ុន្មាន?",
        a: "ការដំឡើងឥតគិតថ្លៃ ហើយហ្គេម 12 ឥតគិតថ្លៃជានិច្ច។ ហ្គេមផ្សេងទៀតជា Premium គឺការជាវ។ នៅលើ Android មានការជាវប្រចាំខែ ឬប្រចាំឆ្នាំ៖ នៅសហរដ្ឋអាមេរិក $5.99 ក្នុងមួយខែ ឬ $21.99 ក្នុងមួយឆ្នាំ ហើយតម្លៃប្រែប្រួលតាមប្រទេស។ កម្មវិធី iPhone បច្ចុប្បន្នឥតគិតថ្លៃ។",
      },
      {
        q: "តើត្រូវការគណនីទេ?",
        a: "មិនត្រូវការទេ។ គ្មានការចុះឈ្មោះ៖ បើកកម្មវិធី ហើយលេង។ ហ្គេមភាគច្រើនដំណើរការដោយគ្មានអ៊ីនធឺណិត ចំណែកសង្វៀន និងមុខងារមួយចំនួនត្រូវការអ៊ីនធឺណិត។",
      },
      {
        q: "តើវឌ្ឍនភាពធ្វើសមកាលកម្មរវាង iPhone និង Android ទេ?",
        a: "មិនទាន់ទេ។ កម្មវិធី Brainura មិនមានគណនី ដូច្នេះវឌ្ឍនភាពនៅលើឧបករណ៍ដែលអ្នកលេង។ ការជាវត្រូវទិញតាម Apple ឬ Google ដូច្នេះការទិញលើប្រព័ន្ធមួយមិនផ្ទេរទៅប្រព័ន្ធមួយទៀតដោយស្វ័យប្រវត្តិទេ។",
      },
      {
        q: "តើវាសម្រាប់នរណា?",
        a: "សម្រាប់អ្នកណាក៏ដោយដែលចង់ហ្វឹកហាត់ខួរក្បាលពីរបីនាទីរៀងរាល់ថ្ងៃ។ កម្រិតលំបាកចាប់ពីងាយ រហូតដល់ពិបាកខ្លាំង ដូច្នេះទាំងអ្នកចាប់ផ្ដើមថ្មី និងអ្នកចូលចិត្តល្បែងប្រាជ្ញា សុទ្ធតែរកឃើញកម្រិតដែលសមនឹងខ្លួន។",
      },
      {
        q: "តើកម្មវិធីបន្ថែម Chrome ជាអ្វី?",
        a: "ជាកម្មវិធីបន្ថែមឥតគិតថ្លៃដែលមានហ្គេម 6 សម្រាប់សម្រាកខួរក្បាលខ្លីៗរវាងការងារ។ យកវាពី Chrome Web Store តាមប៊ូតុងខាងលើ។",
      },
    ],
  },
  cta: {
    title: "ចាប់ផ្ដើមវគ្គ 5 នាទីដំបូងរបស់អ្នកថ្ងៃនេះ",
    body: "ដំឡើងឥតគិតថ្លៃ។ ហ្គេម 12 ឥតគិតថ្លៃជានិច្ច។",
    play: "ទាញយកពី Google Play",
    apple: "ទាញយកនៅលើ App Store",
    chrome: "បន្ថែមកម្មវិធីបន្ថែម Chrome",
    help: "ត្រូវការជំនួយ? {link}។",
    helpLink: "ទាក់ទងផ្នែកជំនួយ",
  },
  catalog: { title: "តេស្ត ហ្គេម និងអត្ថបទ", lead: "" },
};

// Кыргызча (17.12.2026): лендинг — продукттун презентабелдүү сүрөттөмөсү, SEO-барак эмес. «Сиз», кашаа «…».
// Скриншоттор азырынча англисче (дүкөндүн кыргызча топтому булутта жок) — STATUS_ky.md.
const KY: Landing = {
  meta: {
    title: "Brainura — мээни күнүнө 5 мүнөт машыктырыңыз",
    description:
      "Мээңизди күнүнө беш мүнөт машыктырыңыз: эс тутум, көңүл, ой жүгүртүү ылдамдыгы жана логика үчүн 28 кыска логикалык оюн. 41 тил, күнүмдүк план, катар, жарнамасыз.",
  },
  badge: "28 логикалык оюн · Жарнамасыз",
  h1: { before: "Мээңиз үчүн күнүнө ", nowrap: "5 мүнөт", accent: " машыгуу", after: "." },
  lead:
    "Brainura — эс тутумду, көңүлдү, ылдамдыкты жана логиканы машыктырган кыска логикалык оюндардын жыйнагы. Жалгыз ойноңуз же досторуңузду беттешке чакырыңыз, күнүмдүк планды аткарып, катарыңыздын өсүшүн көрүңүз. Жарнамасыз.",
  stores: {
    playTop: "Жүктөп алыңыз:",
    playName: "Google Play",
    appleTop: "Жүктөп алыңыз:",
    appleName: "App Store",
    chromeTop: "Chrome'го кошуу",
    chromeName: "Chrome үчүн кеңейтүү",
    note: "Орнотуу акысыз · 13 оюн акысыз жана акысыз бойдон калат",
  },
  areas: ["Эс тутум", "Көңүл", "Ой жүгүртүү ылдамдыгы", "Логика", "Эмоционалдык интеллект"],
  screenshots: {
    title: "Кандай көрүнөт",
    lead: "Android колдонмосуна көз чаптырыңыз: күнүмдүк машыгуу, Арена, оюндар каталогу жана сыйлыктар.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Күнүмдүк беш мүнөттүк машыгууңуз" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 оюн — ар бир жөндөм үчүн өзүнчө" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Достор менен түз беттеш" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP топтоп, жетишкендиктерди ачыңыз" },
    ],
  },
  features: {
    title: "Колдонмодо",
    accent: "эмне бар",
    lead:
      "Когнитивдик психологиянын классикалык тапшырмаларына негизделген кыска оюндар машыктырган жөндөмү боюнча топтолгон: эс тутум, көңүл, ой жүгүртүү ылдамдыгы, логика жана эмоционалдык интеллект.",
    items: [
      {
        icon: "brain",
        title: "28 логикалык оюн",
        body:
          "Струп тести, Шульте таблицалары, Акыл матрицасы, судоку, анаграммалар, «Сезимди тап» жана башка көп оюндар. Ар бир оюн эс тутумду, көңүлдү, ылдамдыкты, логиканы же эмоционалдык интеллектти машыктырат. 13 оюн акысыз жана акысыз бойдон калат, калгандары Premium жазылуусуна кирет.",
      },
      {
        icon: "timer",
        title: "Беш мүнөттүк күнүмдүк план",
        body: "Кыска сабактар, ар бир күнгө план жана өзүңүз тандаган убакта эскертмелер. Кечиңизди курмандыкка чалбай эле катар топтойсуз.",
      },
      {
        icon: "users",
        title: "Достор менен беттеш",
        body:
          "Аренадагы «Күндүн чакырыгында» баары бир эле тапшырманы чечет; түз беттеште дос менен бетме-бет ойнойсуз. Android түзмөктөрүндө жеткиликтүү.",
      },
      {
        icon: "target",
        title: "Сизге ылайыкталган татаалдык",
        body:
          "Көпчүлүк оюндарда 80ге чейин деңгээл бар. Жакшы жүрүп жатса, деңгээл көтөрүлөт; жүрбөй жатса, төмөндөйт: зериге тургандай жеңил да эмес, туюкка кептей тургандай оор да эмес.",
      },
      {
        icon: "trophy",
        title: "Катар, XP жана жетишкендиктер",
        body: "100дөн ашык жетишкендик, күнүмдүк катар жана тажрыйба упайлары үзгүлтүксүз машыгууңузду көрүнүктүү кылат.",
      },
      {
        icon: "shield",
        title: "Жарнамасыз, 41 тил",
        body:
          "Оюндардын ортосунда жарнама жок. Колдонмо 41 тилде жеткиликтүү: англис жана испан тилинен фин, хинди жана тай тилине чейин.",
      },
    ],
  },
  faq: {
    title: "Көп берилүүчү суроолор",
    lead: "Кыска жооптор. Эгер бир нерсе жетпесе, {support} караңыз.",
    supportLink: "жардам барагын",
    items: [
      {
        q: "Канча убакыт талап кылат?",
        a: "Бир сабак болжол менен беш мүнөткө созулат: каалаган оюнду тандаңыз же күнүмдүк планды аткарыңыз. Ойногуңуз келсе, узагыраак ойноңуз.",
      },
      {
        q: "Бул чындап эле илимге негизделгенби?",
        a: "Оюндар когнитивдик психологиянын классикалык тапшырмаларына негизделген: Струп тести, Шульте таблицалары, реакция убактысы жана жумушчу эс тутум көнүгүүлөрү. Brainura — көнүгүү жана көңүл ачуу үчүн колдонмо, медициналык буюм эмес; биз ал кандайдыр бир ооруну аныктайт, дарылайт же алдын алат деп айтпайбыз.",
      },
      {
        q: "Колдонмо канча турат?",
        a: "Орнотуу акысыз. 13 оюн акысыз жана акысыз бойдон калат. Калгандары Premium жазылуусуна кирет, аны Android түзмөктөрүндө айлык же жылдык сатып алса болот. Баалар өлкөгө жараша айырмаланат жана дүкөндө көрсөтүлөт (мисалы, АКШда айына 5,99 USD же жылына 21,99 USD). iPhone колдонмосу азырынча акысыз.",
      },
      {
        q: "Аккаунт керекпи?",
        a: "Жок. Каттоо жок: колдонмону ачасыз да, баштайсыз. Көпчүлүк оюндар интернетсиз иштейт; Арена жана башка бир нече функция үчүн интернет керек.",
      },
      {
        q: "Прогресс iPhone жана Android түзмөктөрүнүн ортосунда синхрондолобу?",
        a: "Азырынча жок. Brainura колдонмосунда аккаунт жок, ошондуктан прогресс ал жетишилген түзмөктө калат. Жазылуу Apple же Google аркылуу сатылып алынат, андыктан бир платформадагы сатып алуу экинчисине автоматтык түрдө өтпөйт.",
      },
      {
        q: "Колдонмо кимге арналган?",
        a: "Мээ үчүн кыска күнүмдүк машыгуу издеген ар бир адамга. Татаалдык жеңилден абдан оорго чейин: жаңыдан баштагандар да, баш катырма сүйүүчүлөр да өз деңгээлин табат.",
      },
      {
        q: "Chrome үчүн кеңейтүү деген эмне?",
        a: "Иш учурунда мээге кыска тыныгуу берүү үчүн 6 оюну бар акысыз кеңейтүү. Аны жогорудагы баскыч менен Chrome Web Store дүкөнүнөн орнотосуз.",
      },
    ],
  },
  cta: {
    title: "Биринчи беш мүнөттүк сабагыңызды бүгүн эле баштаңыз",
    body: "Орнотуу акысыз. 13 оюн акысыз жана акысыз бойдон калат.",
    play: "Google Play'ден жүктөп алыңыз",
    apple: "App Store'дон жүктөп алыңыз",
    chrome: "Chrome үчүн кеңейтүүнү кошуу",
    help: "Жардам керекпи? {link}.",
    helpLink: "Бизге жазыңыз",
  },
  catalog: {
    title: "Тесттер, оюндар жана макалалар",
    lead: "Мээни машыктырууну түз эле браузерде байкап көрүп, анын кантип иштээрин көрүңүз.",
  },
};

// မြန်မာ (my.brainura.app), 17.12.2026. ပြောဆိုသုံး ယဉ်ကျေးသောပုံစံ၊ ဂိမ်းအမည်များ — exercise_names/my.dart အတိုင်း။
// ဓာတ်ပုံများ ယာယီ အင်္ဂလိပ် (Play မှ my ဓာတ်ပုံ မရသေး: ПК-шаг, STATUS_my.md)။ ဘာသာစကား အရေအတွက် — «40 ကျော်» (အက်ပ်ထဲမှာ ပိုများလာနေလို့)။
const MY: Landing = {
  meta: {
    title: "Brainura – တစ်နေ့ 5 မိနစ် ဦးနှောက် လေ့ကျင့်ခန်း",
    description:
      "တစ်နေ့ ငါးမိနစ် ဦးနှောက် လေ့ကျင့်ခန်း: မှတ်ဉာဏ်၊ အာရုံ၊ တွေးခေါ်မှု မြန်နှုန်းနှင့် ယုတ္တိအတွက် ဂိမ်းအတို 25 ခု။ နေ့စဉ် အစီအစဉ်၊ ရက်ဆက်တိုက် မှတ်တမ်း၊ ကြော်ငြာ မပါ။",
  },
  badge: "ဦးနှောက်ဂိမ်း 25 ခု · ကြော်ငြာ မပါ",
  h1: { before: "ဦးနှောက်အတွက် လေ့ကျင့်ခန်း၊ ", nowrap: "နေ့တိုင်း", accent: " 5 မိနစ်", after: "" },
  lead:
    "Brainura က မှတ်ဉာဏ်၊ အာရုံ၊ မြန်နှုန်းနှင့် ယုတ္တိအတွက် ဦးနှောက်ဂိမ်း အတိုလေးတွေ စုထားတဲ့ အက်ပ်ပါ။ တစ်ယောက်တည်း ကစားပါ ဒါမှမဟုတ် သူငယ်ချင်းကို စိန်ခေါ်ပါ၊ နေ့စဉ် အစီအစဉ်အတိုင်း လုပ်ပြီး ရက်ဆက်တိုက် မှတ်တမ်း တိုးလာတာကို ကြည့်ပါ။ ကြော်ငြာ မပါပါ။",
  stores: {
    playTop: "ရယူရန်",
    playName: "Google Play",
    appleTop: "ဒေါင်းလုဒ်လုပ်ရန်",
    appleName: "App Store",
    chromeTop: "Chrome သို့ ထည့်ရန်",
    chromeName: "Chrome extension",
    note: "ထည့်သွင်းခ အခမဲ့ · ဂိမ်း 12 ခု အမြဲ အခမဲ့",
  },
  areas: ["မှတ်ဉာဏ်", "အာရုံ", "တွေးခေါ်မှု မြန်နှုန်း", "ယုတ္တိ", "စိတ်ခံစားမှု ဉာဏ်ရည်"],
  screenshots: {
    title: "ဘယ်လို အလုပ်လုပ်လဲ ကြည့်ပါ",
    lead: "Android အက်ပ်ထဲက မြင်ကွင်း: နေ့စဉ် လေ့ကျင့်ခန်း၊ ပြိုင်ပွဲကွင်း၊ ဂိမ်းစာရင်းနှင့် အောင်မြင်မှုများ။",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "နေ့စဉ် ငါးမိနစ် လေ့ကျင့်ခန်း" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "စွမ်းရည်တိုင်းအတွက် ဂိမ်းများ" },
      { src: "/screenshots/en/3_arena.jpg", caption: "သူငယ်ချင်းနဲ့ တိုက်ရိုက် ပြိုင်ပွဲ" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP ရယူပြီး အောင်မြင်မှုတွေ ဖွင့်ပါ" },
    ],
  },
  features: {
    title: "အထဲမှာ",
    accent: "ဘာတွေ ပါလဲ",
    lead:
      "အသိဉာဏ် စိတ်ပညာရဲ့ စံလေ့ကျင့်ခန်းတွေကို အခြေခံထားတဲ့ ဂိမ်းအတိုများ၊ လေ့ကျင့်ပေးတဲ့ စွမ်းရည်အလိုက် စုထားပါတယ်: မှတ်ဉာဏ်၊ အာရုံ၊ တွေးခေါ်မှု မြန်နှုန်း၊ ယုတ္တိနှင့် စိတ်ခံစားမှု ဉာဏ်ရည်။",
    items: [
      {
        icon: "brain",
        title: "ဦးနှောက်ဂိမ်း 25 ခု",
        body:
          "«Stroop စစ်ဆေးမှု»၊ «Schulte ဇယား»၊ «စိတ်ဇယား»၊ «ဆူဒိုကူ»၊ «ဆက်စပ်မှုများ»၊ «စာနာသူ» နှင့် တခြား အများအပြား။ ဂိမ်းတစ်ခုစီက မှတ်ဉာဏ်၊ အာရုံ၊ မြန်နှုန်း၊ ယုတ္တိ သို့မဟုတ် စိတ်ခံစားမှု ဉာဏ်ရည်ကို လေ့ကျင့်ပေးပါတယ်။ ဂိမ်း 12 ခု အမြဲ အခမဲ့ပါ၊ ကျန်တာက Premium ပါ။",
      },
      {
        icon: "timer",
        title: "နေ့စဉ် အစီအစဉ်၊ ငါးမိနစ်",
        body: "ကစားချိန် အတိုများ၊ နေ့စဉ် အစီအစဉ်နှင့် ကိုယ်တိုင် ထိန်းချုပ်နိုင်တဲ့ သတိပေးချက်များ။ ညနေတစ်ခုလုံး မပေးရဘဲ ရက်ဆက်တိုက် မှတ်တမ်းကို တည်ဆောက်ပါ။",
      },
      {
        icon: "users",
        title: "သူငယ်ချင်းတွေနဲ့ ပြိုင်ပါ",
        body:
          "ပြိုင်ပွဲကွင်းရဲ့ နေ့စဉ်စိန်ခေါ်မှုမှာ လူတိုင်း ဘုတ်တစ်ခုတည်းပေါ်မှာ ပြိုင်ကြပြီး နှစ်ဦးပြိုင်ပွဲမှာ သူငယ်ချင်းနဲ့ တိုက်ရိုက် ယှဉ်ပြိုင်နိုင်ပါတယ်။ Android ဖုန်းတွေမှာ ရနိုင်ပါတယ်။",
      },
      {
        icon: "target",
        title: "ကိုယ်နဲ့အညီ ပြောင်းလဲတဲ့ ခက်ခဲမှု",
        body:
          "ဂိမ်း အများစုမှာ အဆင့် 80 အထိ ရှိပါတယ်။ ကောင်းကောင်း ကစားရင် အဆင့်တက်ပြီး ခက်လာရင် ပြန်ဆင်းပါတယ်: စိတ်ဝင်စားစရာ ကောင်းလောက်အောင် ခက်ပေမယ့် ဘယ်တော့မှ နံရံလို မပိတ်ဆို့ပါ။",
      },
      {
        icon: "trophy",
        title: "ရက်ဆက်တိုက်၊ XP နှင့် အောင်မြင်မှုများ",
        body: "အောင်မြင်မှု 100 ကျော်၊ နေ့စဉ် ရက်ဆက်တိုက် မှတ်တမ်းနှင့် XP တို့က ပုံမှန် ကစားခြင်းကို မျက်စိနဲ့ မြင်ရအောင် လုပ်ပေးပါတယ်။",
      },
      {
        icon: "shield",
        title: "ကြော်ငြာ မပါ၊ ဘာသာစကား 40 ကျော်",
        body:
          "ဂိမ်းတွေကြားမှာ ကြော်ငြာ လုံးဝ မပါပါ။ အက်ပ်ကို မြန်မာ၊ အင်္ဂလိပ်၊ ထိုင်း၊ ဟိန္ဒီ စတဲ့ ဘာသာစကား 40 ကျော်နဲ့ သုံးနိုင်ပါတယ်။",
      },
    ],
  },
  faq: {
    title: "မေးချင်တာတွေ",
    lead: "အဖြေ အတိုများ။ တခြား မရှင်းတာ ရှိရင် {support} မှာ အသေးစိတ် ရှိပါတယ်။",
    supportLink: "အကူအညီ စာမျက်နှာ",
    items: [
      {
        q: "အချိန် ဘယ်လောက် ပေးရမလဲ။",
        a: "တစ်ကြိမ် ကစားချိန် ငါးမိနစ်ခန့်ပါ: ကြိုက်တဲ့ ဂိမ်းကို ရွေးပါ ဒါမှမဟုတ် နေ့စဉ် အစီအစဉ်အတိုင်း လုပ်ပါ။ ကစားချင်စိတ် ရှိရင် ပိုကစားနိုင်ပါတယ်။",
      },
      {
        q: "တကယ် သိပ္ပံကို အခြေခံထားတာလား။",
        a: "ဂိမ်းတွေက အသိဉာဏ် စိတ်ပညာရဲ့ စံလေ့ကျင့်ခန်းတွေကို အခြေခံပါတယ်: Stroop စစ်ဆေးမှု၊ Schulte ဇယား၊ တုံ့ပြန်ချိန်နှင့် working memory လေ့ကျင့်ခန်းများ။ Brainura က လေ့ကျင့်ဖို့နဲ့ အပန်းဖြေဖို့ အက်ပ်ဖြစ်ပြီး ဆေးပစ္စည်း မဟုတ်ပါ။ ဘယ်ရောဂါကိုမှ ရှာဖွေ၊ ကုသ သို့မဟုတ် ကာကွယ်ပေးတယ်လို့ မပြောပါ။",
      },
      {
        q: "ဈေး ဘယ်လောက်လဲ။",
        a: "ထည့်သွင်းခ အခမဲ့ဖြစ်ပြီး ဂိမ်း 12 ခု အမြဲ အခမဲ့ပါ။ ကျန်ဂိမ်းတွေက Premium ဖြစ်ပြီး စာရင်းသွင်းမှုနဲ့ ရပါတယ်။ Android ဖုန်းတွေမှာ လစဉ် သို့မဟုတ် နှစ်စဉ်: အမေရိကမှာ တစ်လ $5.99 သို့မဟုတ် တစ်နှစ် $21.99 ဖြစ်ပြီး ဈေးနှုန်းက နိုင်ငံအလိုက် ကွာပါတယ်။ iPhone အက်ပ်က လောလောဆယ် အခမဲ့ပါ။",
      },
      {
        q: "အကောင့် လိုလား။",
        a: "မလိုပါ။ စာရင်းသွင်းစရာ မရှိပါ: အက်ပ်ကို ဖွင့်ပြီး ကစားရုံပါပဲ။ ဂိမ်း အများစုက အင်တာနက် မလိုပါ; ပြိုင်ပွဲကွင်းနှင့် လုပ်ဆောင်ချက် တချို့အတွက်ပဲ အင်တာနက် လိုပါတယ်။",
      },
      {
        q: "iPhone နဲ့ Android ကြား တိုးတက်မှု ချိတ်ဆက်ပေးလား။",
        a: "အခုထိ မပေးသေးပါ။ Brainura မှာ အကောင့် မရှိလို့ တိုးတက်မှုက ကစားခဲ့တဲ့ စက်ထဲမှာပဲ ကျန်ပါတယ်။ စာရင်းသွင်းမှုကို Apple သို့မဟုတ် Google ကနေ ဝယ်တာမို့ ပလက်ဖောင်း တစ်ခုက ဝယ်ယူမှု နောက်တစ်ခုဆီ အလိုအလျောက် မရောက်ပါ။",
      },
      {
        q: "ဘယ်သူတွေအတွက်လဲ။",
        a: "နေ့တိုင်း မိနစ်အနည်းငယ် ဦးနှောက်ကို လေ့ကျင့်ပေးချင်သူ မည်သူမဆိုအတွက်ပါ။ ခက်ခဲမှုက လွယ်ကူတာကနေ အလွန်ခက်တာအထိ ရှိလို့ စတင်သူရော ပဟေဠိ ဝါသနာရှင်ရော ကိုက်ညီတဲ့ အဆင့်ကို တွေ့ပါလိမ့်မယ်။",
      },
      {
        q: "Chrome extension ဆိုတာ ဘာလဲ။",
        a: "အလုပ်ကြားမှာ ဦးနှောက်ကို ခဏ အနားပေးဖို့ ဂိမ်း 6 ခု ပါတဲ့ အခမဲ့ extension ပါ။ အပေါ်က ခလုတ်ကို နှိပ်ပြီး Chrome Web Store ကနေ ထည့်ပါ။",
      },
    ],
  },
  cta: {
    title: "ပထမဆုံး 5 မိနစ် လေ့ကျင့်ခန်းကို ဒီနေ့ပဲ စလိုက်ပါ",
    body: "ထည့်သွင်းခ အခမဲ့။ ဂိမ်း 12 ခု အမြဲ အခမဲ့။",
    play: "Google Play တွင် ရယူရန်",
    apple: "App Store မှ ဒေါင်းလုဒ်လုပ်ရန်",
    chrome: "Chrome extension ထည့်ရန်",
    help: "အကူအညီ လိုလား။ {link}။",
    helpLink: "ကျွန်ုပ်တို့ကို ဆက်သွယ်ပါ",
  },
  catalog: { title: "စစ်ဆေးမှုများ၊ ဂိမ်းများနှင့် ဆောင်းပါးများ", lead: "" },
};

// Azərbaycanca (18.12.2026). Skrinşotlar hələlik ingiliscə — `az-AZ` dəsti Play-dən PC-də çəkiləcək (STATUS_az.md).
const AZ: Landing = {
  meta: {
    title: "Brainura — gündə 5 dəqiqə beyin məşqi",
    description:
      "Gündə beş dəqiqə beyin məşqi: yaddaş, diqqət, düşüncə sürəti və məntiq üçün 28 qısa məntiq oyunu. 41 dil, gündəlik plan, seriyalar, reklamsız.",
  },
  badge: "28 məntiq oyunu · Reklamsız",
  h1: { before: "Beyninizi gündə ", nowrap: "5 dəqiqə", accent: " məşq etdirin", after: "." },
  lead:
    "Brainura yaddaşı, diqqəti, sürəti və məntiqi inkişaf etdirən qısa məntiq oyunları toplusudur. Tək oynayın və ya dostlarınızı yarışa çağırın, gündəlik plana əməl edin və seriyanızın necə böyüdüyünü izləyin. Reklamsız.",
  stores: {
    playTop: "İndi",
    playName: "Google Play-də",
    appleTop: "Yükləyin",
    appleName: "App Store-dan",
    chromeTop: "Chrome-a əlavə edin",
    chromeName: "Chrome genişlənməsi",
    note: "Quraşdırma pulsuzdur · 13 oyun pulsuzdur və pulsuz qalacaq",
  },
  areas: ["Yaddaş", "Diqqət", "Düşüncə sürəti", "Məntiq", "Emosional intellekt"],
  screenshots: {
    title: "Necə görünür",
    lead: "Android tətbiqinə bir nəzər: gündəlik məşq, Arena, oyunlar kataloqu və mükafatlar.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Gündəlik beş dəqiqəlik məşqiniz" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 oyun — hər bacarıq üçün" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Dostlarla canlı duellər" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP qazanın və nailiyyətləri açın" },
    ],
  },
  features: {
    title: "Tətbiqdə",
    accent: "nə var",
    lead:
      "Koqnitiv psixologiyanın klassik tapşırıqlarına əsaslanan qısa oyunlar, inkişaf etdirdikləri bacarığa görə qruplaşdırılıb: yaddaş, diqqət, düşüncə sürəti, məntiq və emosional intellekt.",
    items: [
      {
        icon: "brain",
        title: "28 məntiq oyunu",
        body:
          "Stroop testi, Şulte cədvəli, Yaddaş matrisi, sudoku, anaqramlar, «Emosiyanı tap» və daha çoxu. Hər oyun yaddaşı, diqqəti, sürəti, məntiqi və ya emosional intellekti məşq etdirir. 13 oyun pulsuzdur və pulsuz qalacaq, qalanları Premium tarifinə daxildir.",
      },
      {
        icon: "timer",
        title: "Beş dəqiqəlik gündəlik plan",
        body: "Qısa məşğələlər, hər gün üçün plan və seçdiyiniz vaxtda xatırlatmalar. Axşamınızı qurban vermədən seriya qurun.",
      },
      {
        icon: "users",
        title: "Dostlarla duellər",
        body:
          "Arenanın «Günün sınağı»nda hamı eyni tapşırığı həll edir; canlı dueldə isə birbaşa dostlarınıza qarşı oynayırsınız. Android-də mövcuddur.",
      },
      {
        icon: "target",
        title: "Sizə uyğunlaşan çətinlik",
        body:
          "Oyunların çoxunda 80-ə qədər səviyyə var. Alınanda səviyyə qalxır, alınmayanda enir: darıxmayacaq qədər çətin, amma çıxılmaz deyil.",
      },
      {
        icon: "trophy",
        title: "Seriyalar, XP və nailiyyətlər",
        body: "100-dən çox nailiyyət, gündəlik seriyalar və təcrübə xalları müntəzəmliyinizi görünən edir.",
      },
      {
        icon: "shield",
        title: "Reklamsız, 41 dil",
        body:
          "Oyunların arasında reklam yoxdur. Tətbiq ingilis və ispan dillərindən fin, hind və tay dillərinə qədər 41 dildə, o cümlədən Azərbaycan dilində mövcuddur.",
      },
    ],
  },
  faq: {
    title: "Tez-tez verilən suallar",
    lead: "Qısa cavablar. Nəsə çatışmırsa, {support} baxın.",
    supportLink: "dəstək səhifəsinə",
    items: [
      {
        q: "Nə qədər vaxt aparır?",
        a: "Bir məşğələ təxminən beş dəqiqə çəkir: istənilən oyunu seçin və ya gündəlik plana əməl edin. Həvəsiniz olsa, daha çox oynayın.",
      },
      {
        q: "Bu, həqiqətən elmə əsaslanır?",
        a: "Oyunlar koqnitiv psixologiyanın klassik tapşırıqlarına əsaslanır: Stroop testi, Şulte cədvəli, reaksiya vaxtı və işçi yaddaş üzrə məşqlər. Brainura məşq və əyləncə tətbiqidir, tibbi vasitə deyil; heç bir xəstəliyi aşkar etdiyini, müalicə etdiyini və ya qarşısını aldığını iddia etmirik.",
      },
      {
        q: "Tətbiq neçəyədir?",
        a: "Quraşdırma pulsuzdur. 13 oyun pulsuzdur və pulsuz qalacaq. Qalanları Premium tarifinə daxildir — Android-də aylıq və ya illik abunə. Qiymətlər ölkədən asılıdır və mağazada göstərilir (məsələn, ABŞ-da ayda 5,99 dollar və ya ildə 21,99 dollar). iPhone tətbiqi hələlik pulsuzdur.",
      },
      {
        q: "Hesab lazımdır?",
        a: "Xeyr. Qeydiyyat yoxdur: tətbiqi açın və başlayın. Oyunların çoxu internetsiz işləyir; Arena və bir neçə başqa funksiya üçün internet lazımdır.",
      },
      {
        q: "İrəliləyiş iPhone və Android arasında sinxronlaşır?",
        a: "Hələlik yox. Brainura tətbiqində hesab olmadığı üçün irəliləyiş yarandığı cihazda qalır. Abunə Apple və ya Google vasitəsilə alınır, ona görə də bir platformada alınan abunə avtomatik olaraq digərinə keçmir.",
      },
      {
        q: "Tətbiq kimin üçündür?",
        a: "Qısa gündəlik beyin məşqi axtaran hər kəs üçün. Çətinlik asandan çox çətinə qədərdir: yeni başlayanlar da, tapmaca həvəskarları da öz səviyyəsini tapacaq.",
      },
      {
        q: "Chrome genişlənməsi nədir?",
        a: "İş zamanı beyin üçün qısa fasilə verən 6 oyunlu pulsuz genişlənmə. Onu yuxarıdakı düymə ilə Chrome Veb Mağazasından quraşdıra bilərsiniz.",
      },
    ],
  },
  cta: {
    title: "İlk beş dəqiqəlik məşğələnizə elə bu gün başlayın",
    body: "Quraşdırma pulsuzdur. 13 oyun pulsuzdur və pulsuz qalacaq.",
    play: "İndi Google Play-də",
    apple: "App Store-dan yükləyin",
    chrome: "Chrome genişlənməsini əlavə edin",
    help: "Kömək lazımdır? {link}.",
    helpLink: "Bizə yazın",
  },
  catalog: {
    title: "Testlər, oyunlar və məqalələr",
    lead: "Beyin məşqini elə brauzerdə sınayın və necə işlədiyini görün.",
  },
};

// Беларуская (be.brainura.app), 18.12.2026. Здымкі экрана пакуль англійскія: беларускага набору стора ў рэпазіторыі няма.
const BE: Landing = {
  meta: {
    title: "Brainura — трэніруй мозг 5 хвілін у дзень",
    description:
      "Трэніруй мозг пяць хвілін у дзень: 28 кароткіх гульняў на памяць, увагу, хуткасць мыслення і логіку. 41 мова, план на дзень, серыі, без рэкламы.",
  },
  badge: "28 гульняў для мозгу · Без рэкламы",
  h1: { before: "Трэніруй мозг ", nowrap: "5 хвілін", accent: " у дзень", after: "." },
  lead:
    "Brainura — гэта зборнік кароткіх гульняў для мозгу, якія трэніруюць памяць, увагу, хуткасць і логіку. Гуляй у сваім тэмпе або кідай выклік сябрам, ідзі па плане на дзень і глядзі, як расце твая серыя. Без рэкламы.",
  stores: {
    playTop: "Даступна ў",
    playName: "Google Play",
    appleTop: "Спампаваць у",
    appleName: "App Store",
    chromeTop: "Дадаць у Chrome",
    chromeName: "Пашырэнне для Chrome",
    note: "Усталяванне бясплатнае · 13 гульняў бясплатныя і такімі застануцца",
  },
  areas: ["Памяць", "Увага", "Хуткасць мыслення", "Логіка", "Эмацыйны інтэлект"],
  screenshots: {
    title: "Як гэта выглядае",
    lead: "Погляд у праграму для Android: штодзённая трэніроўка, Арэна, каталог гульняў і ўзнагароды.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Твая штодзённая пяціхвілінная трэніроўка" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 гульняў — для кожнага навыку" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Жывыя двубоі з сябрамі" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Збірай XP і адкрывай дасягненні" },
    ],
  },
  features: {
    title: "Што ёсць",
    accent: "у праграме",
    lead:
      "Кароткія гульні паводле класічных заданняў кагнітыўнай псіхалогіі, сабраныя па навыку, які яны трэніруюць: памяць, увага, хуткасць мыслення, логіка і эмацыйны інтэлект.",
    items: [
      {
        icon: "brain",
        title: "28 гульняў для мозгу",
        body:
          "Тэст Струпа, табліцы Шульце, Матрыца памяці, судоку, анаграмы, «Угадай эмоцыю» і многія іншыя. Кожная гульня трэніруе памяць, увагу, хуткасць, логіку або эмацыйны інтэлект. 13 гульняў бясплатныя і такімі застануцца, астатнія ўваходзяць у Premium.",
      },
      {
        icon: "timer",
        title: "План на дзень за пяць хвілін",
        body: "Кароткія заняткі, план на кожны дзень і напамінкі ў час, які ты выбераш. Серыя расце, а вечар застаецца тваім.",
      },
      {
        icon: "users",
        title: "Двубоі з сябрамі",
        body:
          "У штодзённым выкліку Арэны ўсе вырашаюць адно і тое ж заданне; у жывым двубоі ты гуляеш непасрэдна супраць сябра. Даступна на Android.",
      },
      {
        icon: "target",
        title: "Складанасць, якая падладжваецца",
        body:
          "У большасці гульняў да 80 узроўняў. Калі ідзе добра, узровень расце; калі не, апускаецца: дастаткова складана, каб не было сумна, і без тупікоў.",
      },
      {
        icon: "trophy",
        title: "Серыі, XP і дасягненні",
        body: "Больш за 100 дасягненняў, штодзённыя серыі і ачкі вопыту робяць тваю рэгулярнасць бачнай.",
      },
      {
        icon: "shield",
        title: "Без рэкламы, 41 мова",
        body:
          "Паміж гульнямі няма рэкламы. Праграма даступная на 41 мове — ад англійскай і іспанскай да фінскай, хіндзі і тайскай. Ёсць і беларуская.",
      },
    ],
  },
  faq: {
    title: "Частыя пытанні",
    lead: "Кароткія адказы. Калі чагосьці не хапае, зазірні на {support}.",
    supportLink: "старонку падтрымкі",
    items: [
      {
        q: "Колькі часу гэта займае?",
        a: "Адзін занятак доўжыцца каля пяці хвілін: выберы любую гульню або ідзі па плане на дзень. Калі хочацца гуляць даўжэй — гуляй.",
      },
      {
        q: "Ці сапраўды гэта заснавана на навуцы?",
        a: "Гульні пабудаваныя на класічных заданнях кагнітыўнай псіхалогіі: тэсце Струпа, табліцах Шульце, практыкаваннях на час рэакцыі і працоўную памяць. Brainura — праграма для трэніровак і забавы, а не медыцынскі сродак; мы не сцвярджаем, што яна выяўляе, лечыць ці прадухіляе якую-небудзь хваробу.",
      },
      {
        q: "Колькі каштуе праграма?",
        a: "Усталяванне бясплатнае. 13 гульняў бясплатныя і такімі застануцца. Астатнія ўваходзяць у Premium — падпіску, якую на Android можна аформіць на месяц або на год. Цэны залежаць ад краіны і паказваюцца ў краме (у ЗША, напрыклад, 5,99 USD у месяц або 21,99 USD у год). Праграма для iPhone пакуль бясплатная.",
      },
      {
        q: "Ці патрэбны акаўнт?",
        a: "Не. Без рэгістрацыі: адкрываеш праграму і пачынаеш. Большасць гульняў працуе без інтэрнэту; для Арэны і некалькіх іншых функцый інтэрнэт патрэбны.",
      },
      {
        q: "Ці сінхранізуецца прагрэс паміж iPhone і Android?",
        a: "Пакуль не. У Brainura няма акаўнтаў, таму прагрэс застаецца на прыладзе, дзе ён набыты. Падпіска купляецца праз Apple або Google, таму пакупка на адной платформе не пераносіцца аўтаматычна на іншую.",
      },
      {
        q: "Для каго гэтая праграма?",
        a: "Для кожнага, хто шукае кароткую штодзённую трэніроўку для мозгу. Складанасць ідзе ад лёгкай да вельмі высокай: свой узровень знойдуць і пачаткоўцы, і аматары галаваломак.",
      },
      {
        q: "Што такое пашырэнне для Chrome?",
        a: "Бясплатнае пашырэнне з 6 гульнямі для кароткага перапынку для мозгу падчас працы. Усталёўваецца з крамы Chrome Web Store кнопкай вышэй.",
      },
    ],
  },
  cta: {
    title: "Пачні свой першы пяціхвілінны занятак ужо сёння",
    body: "Усталяванне бясплатнае. 13 гульняў бясплатныя і такімі застануцца.",
    play: "Даступна ў Google Play",
    apple: "Спампаваць у App Store",
    chrome: "Дадаць пашырэнне для Chrome",
    help: "Патрэбна дапамога? {link}.",
    helpLink: "Напішы нам",
  },
  catalog: {
    title: "Тэсты, гульні і артыкулы",
    lead: "Паспрабуй трэніроўку для мозгу проста ў браўзеры і паглядзі, як яна працуе.",
  },
};

// O‘zbekcha (uz.brainura.app), 18.12.2026: lending — mahsulot tavsifi, SEO-sahifa emas. Skrinshotlar hozircha inglizcha
// (Play’dagi o‘zbekcha to‘plam repoda yo‘q — STATUS_uz.md). Murojaat «siz»; lotin brendga qo‘shimcha qo‘shilmaydi.
const UZ: Landing = {
  meta: {
    title: "Brainura — kuniga 5 daqiqalik aqliy mashq",
    description:
      "Miyangizni kuniga besh daqiqa mashq qildiring: xotira, diqqat, fikrlash tezligi va mantiq uchun 28 ta qisqa o‘yin. 41 til, kunlik reja, ketma-ket kunlar, reklamasiz.",
  },
  badge: "Aql uchun 28 ta o‘yin · Reklamasiz",
  h1: { before: "Miyangizni ", nowrap: "kuniga 5 daqiqa", accent: " mashq qildiring", after: "." },
  lead:
    "Brainura — xotira, diqqat, tezlik va mantiqni mashq qildiradigan qisqa o‘yinlar to‘plami. Yolg‘iz o‘ynang yoki do‘stlaringizni bellashuvga chaqiring, kunlik rejaga amal qiling va ketma-ket kunlaringiz qanday o‘sayotganini kuzating. Reklamasiz.",
  stores: {
    playTop: "Yuklab oling",
    playName: "Google Play",
    appleTop: "Yuklab oling",
    appleName: "App Store",
    chromeTop: "Chrome brauzeriga qo‘shing",
    chromeName: "Chrome kengaytmasi",
    note: "O‘rnatish bepul · 13 ta o‘yin doim bepul",
  },
  areas: ["Xotira", "Diqqat", "Fikrlash tezligi", "Mantiq", "Emotsional intellekt"],
  screenshots: {
    title: "Qanday ko‘rinadi",
    lead: "Android ilovasiga bir nazar: kunlik mashg‘ulot, Arena, o‘yinlar katalogi va mukofotlar.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Kunlik besh daqiqalik mashg‘ulotingiz" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 ta o‘yin — har bir ko‘nikma uchun" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Do‘stlar bilan jonli bellashuvlar" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP to‘plang, yutuqlarni oching" },
    ],
  },
  features: {
    title: "Ilovada",
    accent: "nimalar bor",
    lead:
      "Kognitiv psixologiyaning klassik vazifalariga asoslangan qisqa o‘yinlar, qaysi ko‘nikmani mashq qildirishiga qarab guruhlangan: xotira, diqqat, fikrlash tezligi, mantiq va emotsional intellekt.",
    items: [
      {
        icon: "brain",
        title: "Aql uchun 28 ta o‘yin",
        body:
          "Strup testi, Shulte jadvali, Aql matritsasi, sudoku, anagrammalar, Hissiyotni top va yana ko‘plari. Har bir o‘yin xotira, diqqat, tezlik, mantiq yoki emotsional intellektni mashq qildiradi. 13 ta o‘yin doim bepul, qolganlari Premium tarifida.",
      },
      {
        icon: "timer",
        title: "Besh daqiqalik kunlik reja",
        body: "Qisqa mashg‘ulotlar, har kun uchun reja va siz tanlagan vaqtda eslatma. Ketma-ket kunlarni kechqurungi vaqtingizni qurbon qilmasdan uzaytiring.",
      },
      {
        icon: "users",
        title: "Do‘stlar bilan bellashuvlar",
        body:
          "Arenaning kunlik sinovida hamma bitta vazifani yechadi, jonli bellashuvlarda esa to‘g‘ridan-to‘g‘ri do‘stingizga qarshi o‘ynaysiz. Android qurilmalarida mavjud.",
      },
      {
        icon: "target",
        title: "Moslashadigan qiyinlik",
        body:
          "Ko‘pchilik o‘yinlarda 80 tagacha daraja bor. Yaxshi o‘ynasangiz daraja ko‘tariladi, qiynalsangiz pasayadi: zeriktirmaydigan darajada qiyin va boshi berk ko‘chasiz.",
      },
      {
        icon: "trophy",
        title: "Ketma-ket kunlar, XP va yutuqlar",
        body: "100 dan ortiq yutuq, kunlik ketma-ketlik va tajriba ochkolari muntazamligingizni ko‘rinadigan qiladi.",
      },
      {
        icon: "shield",
        title: "Reklamasiz, 41 til",
        body:
          "O‘yinlar orasida reklama yo‘q. Ilova 41 tilda, jumladan o‘zbek tilida ishlaydi — ingliz va rus tillaridan tortib fin, hind va tay tillarigacha.",
      },
    ],
  },
  faq: {
    title: "Ko‘p beriladigan savollar",
    lead: "Qisqa javoblar. Kerakli javob topilmasa — {support}.",
    supportLink: "yordam sahifasiga o‘ting",
    items: [
      {
        q: "Qancha vaqt kerak?",
        a: "Bitta mashg‘ulot taxminan besh daqiqa davom etadi: istalgan o‘yinni tanlang yoki kunlik rejaga amal qiling. Ko‘proq xohlasangiz, o‘ynashda davom eting.",
      },
      {
        q: "Bu haqiqatan ilmga asoslanganmi?",
        a: "O‘yinlar kognitiv psixologiyaning klassik vazifalariga asoslangan: Strup testi, Shulte jadvali, reaksiya tezligi va ishchi xotira mashqlari. Brainura — mashq va ko‘ngilochar ilova, tibbiy vosita emas. Biz u biror kasallikni aniqlaydi, davolaydi yoki undan himoya qiladi demaymiz.",
      },
      {
        q: "Ilova qancha turadi?",
        a: "O‘rnatish bepul. 13 ta o‘yin doim bepul. Qolganlari Premium tarifida — Android qurilmalarida oylik yoki yillik obuna sifatida sotib olinadi. Narx mamlakatga bog‘liq va do‘konda ko‘rsatiladi (masalan, AQShda oyiga 5,99 dollar yoki yiliga 21,99 dollar). iPhone ilovasi hozircha bepul.",
      },
      {
        q: "Hisob ochish kerakmi?",
        a: "Yo‘q. Ro‘yxatdan o‘tish yo‘q: ilovani oching va boshlang. Ko‘pchilik o‘yinlar internetsiz ishlaydi; Arena va ba’zi boshqa imkoniyatlar uchun internet kerak.",
      },
      {
        q: "iPhone va Android o‘rtasida natijalar sinxronlanadimi?",
        a: "Hozircha yo‘q. Brainura ilovasida hisoblar yo‘q, shuning uchun natijalar ular to‘plangan qurilmada qoladi. Obuna Apple yoki Google orqali sotib olinadi, shu sababli bir platformadagi xarid boshqasiga avtomatik o‘tmaydi.",
      },
      {
        q: "Ilova kimlar uchun?",
        a: "Kunlik qisqa aqliy mashg‘ulot izlayotgan har bir kishi uchun. Qiyinlik osondan juda qiyingacha: yangi boshlovchi ham, boshqotirma ishqibozi ham o‘z darajasini topadi.",
      },
      {
        q: "Chrome kengaytmasi nima?",
        a: "Ish kuni o‘rtasida qisqa aqliy tanaffus uchun 6 ta o‘yinli bepul kengaytma. Uni yuqoridagi tugma orqali Chrome Web Store do‘konidan o‘rnating.",
      },
    ],
  },
  cta: {
    title: "Birinchi besh daqiqalik mashg‘ulotingizni bugun boshlang",
    body: "O‘rnatish bepul. 13 ta o‘yin doim bepul.",
    play: "Google Play do‘konidan yuklab oling",
    apple: "App Store do‘konidan yuklab oling",
    chrome: "Chrome kengaytmasini qo‘shing",
    help: "Yordam kerakmi? {link}.",
    helpLink: "Bizga yozing",
  },
  catalog: {
    title: "Testlar, o‘yinlar va maqolalar",
    lead: "Aqliy mashg‘ulotni to‘g‘ridan-to‘g‘ri brauzerda sinab ko‘ring va qanday ishlashini ko‘ring.",
  },
};

const KK: Landing = {
  meta: {
    title: "Brainura — Миыңызды күніне 5 минут жаттықтырыңыз",
    description:
      "Миыңызды күніне бес минут жаттықтырыңыз: есте сақтауға, зейінге, ойлау жылдамдығына және логикаға арналған 28 қысқа логикалық ойын. 41 тіл, күнделікті жоспар, серия, жарнамасыз.",
  },
  badge: "28 логикалық ойын · Жарнамасыз",
  h1: { before: "Миыңызды күніне ", nowrap: "5 минут", accent: " жаттықтырыңыз", after: "." },
  lead:
    "Brainura — есте сақтауды, зейінді, жылдамдық пен логиканы жаттықтыратын қысқа логикалық ойындар жинағы. Жалғыз ойнаңыз немесе достарыңызды сынға шақырыңыз, күнделікті жоспарды орындап, сериңіздің қалай өсетінін бақылаңыз. Жарнамасыз.",
  stores: {
    playTop: "Жүктеп алыңыз",
    playName: "Google Play",
    appleTop: "Жүктеп алыңыз",
    appleName: "App Store",
    chromeTop: "Chrome-ға қосу",
    chromeName: "Chrome кеңейтімі",
    note: "Орнату тегін · 13 ойын тегін және тегін болып қала береді",
  },
  areas: ["Есте сақтау", "Зейін", "Ойлау жылдамдығы", "Логика", "Эмоционалдық интеллект"],
  screenshots: {
    title: "Қалай көрінеді",
    lead: "Android қосымшасына шолу: күнделікті жаттығу, Арена, ойындар каталогы және марапаттар. Скриншоттар әзірге ағылшын тіліндегі нұсқадан.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Күн сайынғы бес минуттық жаттығуыңыз" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 ойын, әр дағдыға өз ойыны" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Достарыңызбен тікелей жекпе-жек" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP жинап, жетістіктерді ашыңыз" },
    ],
  },
  features: {
    title: "Не табасыз",
    accent: "қосымшада",
    lead:
      "Когнитивтік психологияның классикалық тапсырмаларына негізделген қысқа ойындар, жаттықтыратын дағдысына қарай топтастырылған: есте сақтау, зейін, ойлау жылдамдығы, логика және эмоционалдық интеллект.",
    items: [
      {
        icon: "brain",
        title: "28 логикалық ойын",
        body:
          "Струп тесті, Шульте кестелері, Жад матрицасы, судоку, анаграммалар, Эмоцияны тап және тағы басқалар. Әр ойын есте сақтауды, зейінді, жылдамдықты, логиканы немесе эмоционалдық интеллектті жаттықтырады. 13 ойын тегін және тегін болып қала береді, қалғандары Premium құрамында.",
      },
      {
        icon: "timer",
        title: "Бес минуттық күнделікті жоспар",
        body: "Қысқа сабақтар, әр күнге жоспар және өзіңіз таңдаған уақытта еске салғыш. Кешіңізді құрбан етпей-ақ серия жинайсыз.",
      },
      {
        icon: "users",
        title: "Достармен жекпе-жек",
        body:
          "Аренадағы күн сынында бәрі бір тапсырманы шешеді; тікелей жекпе-жекте досыңызбен бетпе-бет ойнайсыз. Android-та қолжетімді.",
      },
      {
        icon: "target",
        title: "Өзіңізге бейімделетін қиындық",
        body:
          "Ойындардың көбінде 80-ге дейін деңгей бар. Жақсы шықса, деңгей көтеріледі; қиын болса, төмендейді: жалықпайтындай қиын, бірақ тұйыққа тірелмейсіз.",
      },
      {
        icon: "trophy",
        title: "Серия, XP және жетістіктер",
        body: "100-ден астам жетістік, күнделікті серия және тәжірибе ұпайлары тұрақтылығыңызды көрінетін етеді.",
      },
      {
        icon: "shield",
        title: "Жарнамасыз, 41 тіл",
        body:
          "Ойындардың арасында жарнама жоқ. Қосымша 41 тілде қолжетімді, ағылшын мен испан тілінен бастап фин, хинди және тай тіліне дейін, қазақша да бар.",
      },
    ],
  },
  faq: {
    title: "Жиі қойылатын сұрақтар",
    lead: "Қысқа жауаптар. Бірдеңе жетіспесе, {support} қараңыз.",
    supportLink: "көмек бетін",
    items: [
      {
        q: "Қанша уақыт алады?",
        a: "Бір сабақ шамамен бес минутқа созылады: кез келген ойынды таңдаңыз немесе күнделікті жоспарды орындаңыз. Ойнағыңыз келсе, ұзағырақ ойнаңыз.",
      },
      {
        q: "Бұл шынымен ғылымға негізделген бе?",
        a: "Ойындар когнитивтік психологияның классикалық тапсырмаларына негізделген: Струп тесті, Шульте кестелері, реакция уақыты мен жұмыс жадына арналған жаттығулар. Brainura — жаттығу мен көңіл көтеруге арналған қосымша, медициналық құрал емес, және ол қандай да бір ауруды анықтайды, емдейді немесе алдын алады деп айтпаймыз.",
      },
      {
        q: "Қосымша қанша тұрады?",
        a: "Орнату тегін. 13 ойын тегін және тегін болып қала береді. Қалғандары Premium құрамында — Android-та айлық немесе жылдық төлеммен алынатын жазылым. Бағасы елге қарай әртүрлі және дүкенде көрсетіледі (мысалы, АҚШ-та айына 5,99 USD немесе жылына 21,99 USD). iPhone қосымшасы әзірге тегін.",
      },
      {
        q: "Аккаунт керек пе?",
        a: "Жоқ. Тіркелу қажет емес: қосымшаны ашып, бастай бересіз. Ойындардың көбі интернетсіз жұмыс істейді; Арена және тағы бірнеше мүмкіндік үшін интернет керек.",
      },
      {
        q: "Прогресс iPhone мен Android арасында синхрондала ма?",
        a: "Әзірге жоқ. Brainura-да аккаунт жоқ, сондықтан прогресс ол жиналған құрылғыда қалады. Жазылым Apple немесе Google арқылы сатып алынады, сондықтан бір платформадағы сатып алу екіншісіне өздігінен ауыспайды.",
      },
      {
        q: "Қосымша кімге арналған?",
        a: "Миға арналған қысқа күнделікті жаттығу іздейтін кез келген адамға. Қиындығы жеңілден өте қиынға дейін: жаңадан бастағандар да, жұмбақ әуесқойлары да өз деңгейін табады.",
      },
      {
        q: "Chrome кеңейтімі деген не?",
        a: "Жұмыс кезінде миға қысқа үзіліс беретін 6 ойыны бар тегін кеңейтім. Жоғарыдағы батырма арқылы Chrome веб-дүкенінен орнатылады.",
      },
    ],
  },
  cta: {
    title: "Алғашқы бес минуттық сабағыңызды бүгін бастаңыз",
    body: "Орнату тегін. 13 ойын тегін және тегін болып қала береді.",
    play: "Google Play-ден жүктеп алыңыз",
    apple: "App Store-дан жүктеп алыңыз",
    chrome: "Chrome кеңейтімін қосыңыз",
    help: "Көмек керек пе? {link}.",
    helpLink: "Бізге жазыңыз",
  },
  catalog: {
    title: "Тесттер, ойындар және мақалалар",
    lead: "Миға арналған жаттығуды тікелей браузерде көріп, оның қалай жұмыс істейтінін біліңіз.",
  },
};

// 繁體中文（2026-12-17）：App 有 27 款中的 22 款（CJK 限制），11 款免費。中文已在 App 中啟用。
// Скриншоты пока английские: китайских снимков в public/screenshots нет (capture_web.py --lang zh).
const ZH: Landing = {
  meta: { title: "Brainura – 每天 5 分鐘大腦訓練", description: "每天五分鐘訓練大腦：25 款訓練記憶力、專注力、反應速度與邏輯的簡短益智遊戲。每日計畫、連續紀錄、支援繁體中文，無廣告。" },
  badge: "25 款益智遊戲 · 無廣告",
  h1: { before: "每天", nowrap: "5 分鐘", accent: "，鍛鍊大腦", after: "" },
  lead: "Brainura 是一系列訓練記憶力、專注力、速度與邏輯的簡短益智遊戲。可以自己玩，也可以挑戰朋友；跟著每日計畫，看著連續紀錄一天天變長。沒有廣告。",
  stores: { playTop: "立即前往", playName: "Google Play", appleTop: "下載自", appleName: "App Store", chromeTop: "加到 Chrome", chromeName: "Chrome 擴充功能", note: "免費安裝 · 12 款遊戲永久免費" },
  areas: ["記憶力", "專注力", "處理速度", "邏輯", "情緒智商"],
  screenshots: {
    title: "實際畫面",
    lead: "Android App 內部：每日訓練、競技場、遊戲列表與獎勵。",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "每天 5 分鐘的訓練" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "每種能力都有對應遊戲" },
      { src: "/screenshots/en/3_arena.jpg", caption: "和朋友即時對戰" },
      { src: "/screenshots/en/4_reward.jpg", caption: "累積 XP、解鎖成就" },
    ],
  },
  features: {
    title: "裡面有",
    accent: "什麼",
    lead: "以認知心理學經典作業為基礎的簡短遊戲，依訓練的能力分類：記憶力、專注力、處理速度、邏輯與情緒智商。",
    items: [
      { icon: "brain", title: "25 款益智遊戲", body: "史楚普測驗、舒爾特方格、記憶矩陣、數獨、詞語分組、同理心等等。每款遊戲訓練記憶力、專注力、速度、邏輯或情緒智商。12 款永久免費，其餘為 Premium。" },
      { icon: "timer", title: "每日計畫，五分鐘", body: "短時間練習、每日課表，以及由你決定的提醒。不必犧牲整個晚上，也能累積連續紀錄。" },
      { icon: "users", title: "和朋友對戰", body: "競技場的每日挑戰讓大家解同一個盤面，即時對戰則能和朋友一對一比拚。適用於 Android。" },
      { icon: "target", title: "隨你調整的難度", body: "多數遊戲最多 80 關。玩得好就升級，卡住就降低：難到有趣，但不會變成一堵牆。" },
      { icon: "trophy", title: "連續紀錄、XP 與成就", body: "超過 100 個成就、每日連續紀錄和 XP，讓你的持之以恆看得見。" },
      { icon: "shield", title: "無廣告，41 種語言", body: "遊戲之間沒有廣告。App 支援繁體中文等 41 種語言，從英文、西班牙文到芬蘭文、印地文和泰文。" },
    ],
  },
  faq: {
    title: "你可能想問",
    lead: "簡短回答。還有不清楚的地方，可以到{support}看更多。",
    supportLink: "說明頁面",
    items: [
      { q: "要花多少時間？", a: "一次大約五分鐘：隨意選一款遊戲，或跟著每日計畫。想多玩隨時都可以。" },
      { q: "真的有科學根據嗎？", a: "遊戲以認知心理學的經典作業為基礎：史楚普測驗、舒爾特方格、反應時間與工作記憶練習。Brainura 是訓練與娛樂用的 App，不是醫療器材，我們不宣稱它能診斷、治療或預防任何疾病。" },
      { q: "要多少錢？", a: "免費安裝，12 款遊戲永久免費。其餘遊戲屬於 Premium 訂閱。Android 有月訂閱和年訂閱，價格依國家而不同，以商店顯示為準（例如美國為每月 US$5.99 或每年 US$21.99）。iPhone App 目前免費。" },
      { q: "需要帳號嗎？", a: "不需要。不用註冊，打開 App 就能玩。多數遊戲可以離線玩；競技場和部分功能需要網路連線。" },
      { q: "iPhone 和 Android 之間會同步進度嗎？", a: "目前還不會。Brainura 沒有帳號，進度留在你玩的那台裝置上。訂閱是透過 Apple 或 Google 購買，所以在一個平台的購買不會自動轉到另一個平台。" },
      { q: "適合誰？", a: "任何想每天花幾分鐘動動腦的人。難度從簡單到非常難，新手和解謎高手都找得到適合的關卡。" },
      { q: "Chrome 擴充功能是什麼？", a: "一個免費的擴充功能，有 6 款遊戲，讓你在工作空檔讓大腦休息一下。點上方按鈕從 Chrome 線上應用程式商店安裝。" },
    ],
  },
  cta: { title: "今天就開始你的第一個 5 分鐘", body: "免費安裝。12 款遊戲永久免費。", play: "立即前往 Google Play", apple: "從 App Store 下載", chrome: "加入 Chrome 擴充功能", help: "需要協助嗎？{link}。", helpLink: "聯絡客服" },
  catalog: { title: "測驗、遊戲與文章", lead: "直接在瀏覽器裡試試大腦訓練，看看是什麼感覺。" },
};

// 简体中文（2026-12-17）：App 有 27 款中的 22 款（CJK 限制），11 款免费。简体中文已在 App 中启用。
const ZHS: Landing = {
  meta: { title: "Brainura – 每天 5 分钟大脑训练", description: "每天五分钟训练大脑：25 款训练记忆力、专注力、反应速度和逻辑的简短益智游戏。每日计划、连续打卡、支持简体中文，无广告。" },
  badge: "25 款益智游戏 · 无广告",
  h1: { before: "每天", nowrap: "5 分钟", accent: "，锻炼大脑", after: "" },
  lead: "Brainura 是一组训练记忆力、专注力、速度和逻辑的简短益智游戏。可以自己玩，也可以挑战朋友；跟着每日计划走，看着连续打卡天数一天天增加。没有广告。",
  stores: { playTop: "下载应用，请到", playName: "Google Play", appleTop: "下载于", appleName: "App Store", chromeTop: "添加至 Chrome", chromeName: "Chrome 扩展程序", note: "免费安装 · 12 款游戏永久免费" },
  areas: ["记忆力", "专注力", "处理速度", "逻辑", "情商"],
  screenshots: {
    title: "实际界面",
    lead: "Android App 内部：每日训练、竞技场、游戏列表和奖励。",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "每天 5 分钟的训练" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "每种能力都有对应游戏" },
      { src: "/screenshots/en/3_arena.jpg", caption: "和朋友实时对战" },
      { src: "/screenshots/en/4_reward.jpg", caption: "积累 XP、解锁成就" },
    ],
  },
  features: {
    title: "里面有",
    accent: "什么",
    lead: "基于认知心理学经典任务的简短游戏，按训练的能力分类：记忆力、专注力、处理速度、逻辑和情商。",
    items: [
      { icon: "brain", title: "25 款益智游戏", body: "斯特鲁普测试、舒尔特方格、记忆矩阵、数独、词语分组、同理心等等。每款游戏训练记忆力、专注力、速度、逻辑或情商。12 款永久免费，其余为 Premium。" },
      { icon: "timer", title: "每日计划，五分钟", body: "短时练习、每日课表，以及由你决定的提醒。不用搭上整个晚上，也能坚持连续打卡。" },
      { icon: "users", title: "和朋友对战", body: "竞技场的每日挑战让大家解同一个盘面，实时对战则可以和朋友一对一比拼。适用于 Android。" },
      { icon: "target", title: "随你调整的难度", body: "大多数游戏最多 80 关。玩得好就升级，卡住了就降低：难到有趣，但不会变成一堵墙。" },
      { icon: "trophy", title: "连续打卡、XP 和成就", body: "100 多个成就、每日连续打卡和 XP，让你的坚持看得见。" },
      { icon: "shield", title: "无广告，41 种语言", body: "游戏之间没有广告。App 支持简体中文等 41 种语言，从英语、西班牙语到芬兰语、印地语和泰语。" },
    ],
  },
  faq: {
    title: "你可能想问",
    lead: "简短回答。还有不清楚的地方，可以到{support}看更多。",
    supportLink: "帮助页面",
    items: [
      { q: "要花多少时间？", a: "一次大约五分钟：随便选一款游戏，或者跟着每日计划。想多玩随时都可以。" },
      { q: "真的有科学依据吗？", a: "游戏基于认知心理学的经典任务：斯特鲁普测试、舒尔特方格、反应时间和工作记忆练习。Brainura 是训练和娱乐用的 App，不是医疗器械，我们不声称它能诊断、治疗或预防任何疾病。" },
      { q: "要多少钱？", a: "免费安装，12 款游戏永久免费。其余游戏属于 Premium 订阅。Android 有月度和年度订阅，价格因国家而异，以应用商店显示为准（例如美国为每月 5.99 美元或每年 21.99 美元）。iPhone App 目前免费。" },
      { q: "需要账号吗？", a: "不需要。无需注册，打开 App 就能玩。大多数游戏可以离线玩；竞技场和部分功能需要联网。" },
      { q: "iPhone 和 Android 之间会同步进度吗？", a: "目前还不会。Brainura 没有账号，进度保存在你玩的那台设备上。订阅通过 Apple 或 Google 购买，所以在一个平台上的购买不会自动转到另一个平台。" },
      { q: "适合谁？", a: "任何想每天花几分钟动动脑的人。难度从简单到非常难，新手和解谜高手都能找到合适的关卡。" },
      { q: "Chrome 扩展程序是什么？", a: "一个免费扩展程序，有 6 款游戏，让你在工作间隙让大脑歇一歇。点上方按钮从 Chrome 应用商店安装。" },
    ],
  },
  cta: { title: "今天就开始你的第一个 5 分钟", body: "免费安装。12 款游戏永久免费。", play: "在 Google Play 下载", apple: "在 App Store 下载", chrome: "添加 Chrome 扩展程序", help: "需要帮助？{link}。", helpLink: "联系客服" },
  catalog: { title: "测试、游戏和文章", lead: "直接在浏览器里试试大脑训练，看看是什么感觉。" },
};

// is: 17.12.2026 — 23 leikir (lestrarleikirnir faldir eins og í appinu), 12 ókeypis til frambúðar. Skjámyndirnar enn
// á ensku: íslenskt sett verslunarinnar er ekki komið (STATUS_is.md).
const IS: Landing = {
  meta: {
    title: "Brainura – Þjálfaðu heilann 5 mínútur á dag",
    description:
      "Þjálfaðu heilann fimm mínútur á dag: 28 stuttir heilaleikir fyrir minni, einbeitingu, hugsanahraða og rökhugsun. 41 tungumál, dagleg áætlun, dagar í röð, engar auglýsingar.",
  },
  badge: "28 heilaleikir · Engar auglýsingar",
  h1: { before: "Þjálfaðu heilann ", nowrap: "5 mínútur", accent: " á dag", after: "." },
  lead:
    "Brainura er safn stuttra heilaleikja sem þjálfa minni, einbeitingu, hraða og rökhugsun. Spilaðu á eigin spýtur eða skoraðu á vini, fylgdu daglegri áætlun og horfðu á dagana í röð safnast upp. Engar auglýsingar.",
  stores: {
    playTop: "Fáðu það á",
    playName: "Google Play",
    appleTop: "Sækja í",
    appleName: "App Store",
    chromeTop: "Bæta við Chrome",
    chromeName: "Chrome-viðbót",
    note: "Ókeypis að setja upp · 13 leikir eru ókeypis og verða það áfram",
  },
  areas: ["Minni", "Einbeiting", "Hugsanahraði", "Rökhugsun", "Tilfinningagreind"],
  screenshots: {
    title: "Svona lítur það út",
    lead: "Innsýn í Android-appið: dagleg þjálfun, Leikvangurinn, leikjasafnið og verðlaun.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Dagleg þjálfun á 5 mínútum" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 leikir, einn fyrir hverja færni" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Einvígi í rauntíma við vini" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Safnaðu XP og opnaðu afrek" },
    ],
  },
  features: {
    title: "Þetta",
    accent: "finnurðu í appinu",
    lead:
      "Stuttir leikir byggðir á klassískum verkefnum úr hugrænni sálfræði, flokkaðir eftir færninni sem þeir þjálfa: minni, einbeitingu, hugsanahraða, rökhugsun og tilfinningagreind.",
    items: [
      {
        icon: "brain",
        title: "28 heilaleikir",
        body:
          "Stroop-próf, Schulte-töflur, Minnisgrind, sudoku, Stafarugl, Giskaðu á tilfinninguna og margir fleiri. Hver leikur þjálfar minni, einbeitingu, hraða, rökhugsun eða tilfinningagreind. 13 leikir eru ókeypis og verða það áfram; hinir fylgja Premium.",
      },
      {
        icon: "timer",
        title: "Dagleg áætlun á fimm mínútum",
        body: "Stuttar lotur, áætlun fyrir hvern dag og áminningar þegar þú vilt. Safnaðu dögum í röð án þess að fórna kvöldinu.",
      },
      {
        icon: "users",
        title: "Einvígi við vini",
        body:
          "Í áskorun dagsins á Leikvanginum leysa allir sama verkefnið; í einvígi í rauntíma spilarðu beint á móti vinum þínum. Í boði á Android.",
      },
      {
        icon: "target",
        title: "Erfiðleikastig sem lagar sig að þér",
        body:
          "Flestir leikirnir eru með allt að 80 borð. Þegar vel gengur hækkar borðið, þegar illa gengur lækkar það: nógu krefjandi til að verða ekki leiðinlegt, en engar blindgötur.",
      },
      {
        icon: "trophy",
        title: "Dagar í röð, XP og afrek",
        body: "Yfir 100 afrek, dagar í röð og reynslustig gera reglusemina sýnilega.",
      },
      {
        icon: "shield",
        title: "Engar auglýsingar, 41 tungumál",
        body:
          "Engar auglýsingar á milli leikja. Appið er til á 41 tungumáli, frá ensku og spænsku til finnsku, hindí og taílensku.",
      },
    ],
  },
  faq: {
    title: "Algengar spurningar",
    lead: "Stutt svör. Ef þitt er ekki hér, skoðaðu {support}.",
    supportLink: "hjálparsíðuna",
    items: [
      {
        q: "Hve langan tíma tekur þetta?",
        a: "Ein lota tekur um fimm mínútur: veldu leikinn sem þig langar í eða fylgdu daglegu áætluninni. Ef þú hefur meiri tíma geturðu spilað lengur.",
      },
      {
        q: "Er þetta í alvöru vísindalegt?",
        a: "Leikirnir byggja á klassískum verkefnum úr hugrænni sálfræði: Stroop-prófinu, Schulte-töflum, æfingum fyrir viðbragðstíma og vinnsluminni. Brainura er app til þjálfunar og slökunar, ekki lækningatæki, og við höldum því ekki fram að það greini, meðhöndli eða komi í veg fyrir neinn sjúkdóm.",
      },
      {
        q: "Hvað kostar appið?",
        a: "Það er ókeypis að setja það upp. 13 leikir eru ókeypis og verða það áfram. Hinir fylgja Premium, áskrift sem hægt er að taka mánaðarlega eða árlega. Verðið er mismunandi eftir löndum og birtist í versluninni (í Bandaríkjunum til dæmis 5,99 USD á mánuði eða 21,99 USD á ári).",
      },
      {
        q: "Þarf ég aðgang?",
        a: "Nei. Engin skráning: opnaðu appið og byrjaðu. Flestir leikirnir virka án nettengingar; Leikvangurinn og nokkrir aðrir eiginleikar þurfa internet.",
      },
      {
        q: "Samstillist framvindan milli iPhone og Android?",
        a: "Ekki enn. Brainura er ekki með notendaaðganga, svo framvindan helst á tækinu þar sem þú spilaðir. Áskriftir eru keyptar í gegnum Apple eða Google, svo kaup á öðrum vettvanginum flytjast ekki sjálfkrafa yfir á hinn.",
      },
      {
        q: "Fyrir hverja er appið?",
        a: "Alla sem vilja stutta daglega heilaþjálfun. Erfiðleikastigið nær frá léttu upp í mjög erfitt: bæði byrjendur og reyndir þrautaunnendur finna sitt borð.",
      },
      {
        q: "Hvað er Chrome-viðbótin?",
        a: "Ókeypis viðbót með 6 leikjum fyrir stutt heilahlé í vinnunni. Þú setur hana upp úr Chrome Web Store með hnappinum hér fyrir ofan.",
      },
    ],
  },
  cta: {
    title: "Taktu fyrstu fimm mínútna lotuna í dag",
    body: "Ókeypis að setja upp. 13 leikir eru ókeypis og verða það áfram.",
    play: "Fáðu það á Google Play",
    apple: "Sækja í App Store",
    chrome: "Bæta Chrome-viðbótinni við",
    help: "Þarftu hjálp? {link}.",
    helpLink: "Hafðu samband",
  },
  catalog: {
    title: "Próf, leikir og greinar",
    lead: "Prófaðu heilaþjálfun beint í vafranum og sjáðu hvernig hún virkar.",
  },
};

// Հայերեն (hy.brainura.app), 19.12.2026. Հավելվածում հայերենով 23 խաղ (ընթերցանության խաղերը թաքցված են), 12-ը՝ անվճար։
// Էկրանի նկարները դեռ անգլերեն են. հայերեն ստորի հավաքածու ռեպոզիտորիայում չկա։
const HY: Landing = {
  meta: {
    title: "Brainura — ուղեղի մարզում օրական 5 րոպե",
    description:
      "Ուղեղի մարզում օրական հինգ րոպե. 28 կարճ տրամաբանական խաղ հիշողության, ուշադրության, մտածողության արագության և տրամաբանության համար։ 41 լեզու, ամենօրյա պլան, առանց գովազդի։",
  },
  badge: "28 տրամաբանական խաղ · Առանց գովազդի",
  h1: { before: "Մարզեք ուղեղը ", nowrap: "5 րոպե", accent: " օրական", after: "։" },
  lead:
    "Brainura-ն կարճ տրամաբանական խաղերի հավաքածու է, որոնք զարգացնում են հիշողությունը, ուշադրությունը, արագությունը և տրամաբանությունը։ Խաղացեք մենակ կամ մրցման կանչեք ընկերներին, հետևեք ամենօրյա պլանին և տեսեք, թե ինչպես է աճում ձեր անընդմեջ օրերի շարքը։ Առանց գովազդի։",
  stores: {
    playTop: "Ստացեք",
    playName: "Google Play-ում",
    appleTop: "Ներբեռնեք",
    appleName: "App Store-ից",
    chromeTop: "Ավելացրեք Chrome-ին",
    chromeName: "Chrome ընդլայնում",
    note: "Տեղադրումն անվճար է · 13 խաղ անվճար է և կմնա անվճար",
  },
  areas: ["Հիշողություն", "Ուշադրություն", "Մտածողության արագություն", "Տրամաբանություն", "Հուզական ինտելեկտ"],
  screenshots: {
    title: "Ինչպես է այն երևում",
    lead: "Մի հայացք Android հավելվածին. ամենօրյա մարզում, Արենա, խաղերի կատալոգ և պարգևներ։",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Ձեր ամենօրյա հինգ րոպեանոց մարզումը" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 խաղ՝ յուրաքանչյուր հմտության համար" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Կենդանի մենամարտեր ընկերների հետ" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Վաստակեք XP և բացեք նվաճումներ" },
    ],
  },
  features: {
    title: "Ի՞նչ կա",
    accent: "հավելվածում",
    lead:
      "Կոգնիտիվ հոգեբանության դասական առաջադրանքների վրա հիմնված կարճ խաղեր՝ խմբավորված ըստ այն հմտության, որ զարգացնում են. հիշողություն, ուշադրություն, մտածողության արագություն, տրամաբանություն և հուզական ինտելեկտ։",
    items: [
      {
        icon: "brain",
        title: "28 տրամաբանական խաղ",
        body:
          "Ստրուպի թեստ, Շուլտեի աղյուսակ, Հիշողության մատրից, սուդոկու, անագրամներ, «Ճանաչիր հույզը» և ավելին։ Յուրաքանչյուր խաղ մարզում է հիշողությունը, ուշադրությունը, արագությունը, տրամաբանությունը կամ հուզական ինտելեկտը։ 13 խաղ անվճար է և կմնա անվճար, մնացածը ներառված են Premium-ում։",
      },
      {
        icon: "timer",
        title: "Հինգ րոպեանոց ամենօրյա պլան",
        body: "Կարճ պարապմունքներ, պլան ամեն օրվա համար և հիշեցումներ ձեր ընտրած ժամին։ Կառուցեք անընդմեջ օրերի շարք՝ առանց երեկոն զոհաբերելու։",
      },
      {
        icon: "users",
        title: "Մենամարտեր ընկերների հետ",
        body:
          "Արենայի «Օրվա մարտահրավերում» բոլորը լուծում են նույն առաջադրանքը, իսկ կենդանի մենամարտում խաղում եք անմիջապես ընկերների դեմ։ Հասանելի է Android-ում։",
      },
      {
        icon: "target",
        title: "Ձեզ հարմարվող բարդություն",
        body:
          "Խաղերի մեծ մասն ունի մինչև 80 մակարդակ։ Երբ ստացվում է, մակարդակը բարձրանում է, երբ ոչ՝ իջնում. բավական դժվար, որ չձանձրանաք, բայց ոչ անհույս։",
      },
      {
        icon: "trophy",
        title: "Շարքեր, XP և նվաճումներ",
        body: "100-ից ավելի նվաճում, ամենօրյա շարքեր և փորձի միավորներ՝ ձեր կանոնավորությունը տեսանելի դարձնելու համար։",
      },
      {
        icon: "shield",
        title: "Առանց գովազդի, 41 լեզու",
        body:
          "Խաղերի միջև գովազդ չկա։ Հավելվածը հասանելի է 41 լեզվով՝ անգլերենից և իսպաներենից մինչև ֆիններեն, հինդի և թայերեն, այդ թվում՝ հայերեն։",
      },
    ],
  },
  faq: {
    title: "Հաճախ տրվող հարցեր",
    lead: "Կարճ պատասխաններ։ Եթե ինչ-որ բան պակասում է, նայեք {support}։",
    supportLink: "աջակցության էջը",
    items: [
      {
        q: "Որքա՞ն ժամանակ է խլում",
        a: "Մեկ պարապմունքը տևում է մոտ հինգ րոպե. ընտրեք ցանկացած խաղ կամ հետևեք ամենօրյա պլանին։ Եթե ցանկություն ունեք, խաղացեք ավելի շատ։",
      },
      {
        q: "Սա իսկապե՞ս հիմնված է գիտության վրա",
        a: "Խաղերը հիմնված են կոգնիտիվ հոգեբանության դասական առաջադրանքների վրա. Ստրուպի թեստ, Շուլտեի աղյուսակ, ռեակցիայի ժամանակ և աշխատանքային հիշողության վարժություններ։ Brainura-ն մարզման և զվարճանքի հավելված է, ոչ թե բժշկական միջոց. չենք պնդում, որ այն հայտնաբերում, բուժում կամ կանխում է որևէ հիվանդություն։",
      },
      {
        q: "Որքա՞ն արժե հավելվածը",
        a: "Տեղադրումն անվճար է։ 13 խաղ անվճար է և կմնա անվճար։ Մնացածը ներառված են Premium-ում՝ Android-ում ամսական կամ տարեկան բաժանորդագրություն։ Գները կախված են երկրից և ցուցադրվում են խանութում (օրինակ՝ ԱՄՆ-ում ամսական 5,99 դոլար կամ տարեկան 21,99 դոլար)։ iPhone-ի հավելվածը առայժմ անվճար է։",
      },
      {
        q: "Հաշիվ պե՞տք է",
        a: "Ոչ։ Գրանցում չկա. բացեք հավելվածը և սկսեք։ Խաղերի մեծ մասն աշխատում է առանց ինտերնետի. Արենայի և մի քանի այլ գործառույթի համար ինտերնետ է պետք։",
      },
      {
        q: "Առաջընթացը համաժամեցվո՞ւմ է iPhone-ի և Android-ի միջև",
        a: "Առայժմ ոչ։ Brainura հավելվածում հաշիվ չկա, ուստի առաջընթացը մնում է այն սարքում, որտեղ ստեղծվել է։ Բաժանորդագրությունը գնվում է Apple-ի կամ Google-ի միջոցով, ուստի մի հարթակում գնվածն ինքնաբերաբար չի անցնում մյուսին։",
      },
      {
        q: "Ու՞մ համար է հավելվածը",
        a: "Յուրաքանչյուրի, ով փնտրում է ուղեղի կարճ ամենօրյա մարզում։ Բարդությունը տատանվում է հեշտից մինչև շատ դժվար. իրենց մակարդակը կգտնեն և՛ սկսնակները, և՛ գլուխկոտրուկների սիրահարները։",
      },
      {
        q: "Ի՞նչ է Chrome ընդլայնումը",
        a: "Անվճար ընդլայնում 6 խաղով, որը աշխատանքի ընթացքում ուղեղին կարճ դադար է տալիս։ Այն կարող եք տեղադրել Chrome Web Store-ից՝ վերևի կոճակով։",
      },
    ],
  },
  cta: {
    title: "Սկսեք ձեր առաջին հինգ րոպեանոց պարապմունքը հենց այսօր",
    body: "Տեղադրումն անվճար է։ 13 խաղ անվճար է և կմնա անվճար։",
    play: "Ստացեք Google Play-ում",
    apple: "Ներբեռնեք App Store-ից",
    chrome: "Ավելացրեք Chrome ընդլայնումը",
    help: "Օգնությո՞ւն է պետք։ {link}։",
    helpLink: "Գրեք մեզ",
  },
  catalog: {
    title: "Թեստեր, խաղեր և հոդվածներ",
    lead: "Փորձեք ուղեղի մարզումը հենց դիտարկիչում և տեսեք, թե ինչպես է այն աշխատում։",
  },
};

// ქართული (ka.brainura.app), 19.12.2026. აპში ქართულად 23 თამაშია (კითხვის თამაშები დამალულია), 12 — უფასო.
// ეკრანის სურათები ჯერ ინგლისურია: ქართული სტორის ნაკრები რეპოზიტორიაში არ არის.
const KA: Landing = {
  meta: {
    title: "Brainura — ტვინის ვარჯიში დღეში 5 წუთი",
    description:
      "ტვინის ვარჯიში დღეში ხუთი წუთი: 28 მოკლე ლოგიკური თამაში მეხსიერების, ყურადღების, აზროვნების სისწრაფისა და ლოგიკისთვის. 41 ენა, ყოველდღიური გეგმა, რეკლამის გარეშე.",
  },
  badge: "28 ლოგიკური თამაში · რეკლამის გარეშე",
  h1: { before: "ავარჯიშეთ ტვინი ", nowrap: "5 წუთი", accent: " დღეში", after: "." },
  lead:
    "Brainura მოკლე ლოგიკური თამაშების კრებულია, რომლებიც მეხსიერებას, ყურადღებას, სისწრაფესა და ლოგიკას ავითარებს. ითამაშეთ მარტო ან გამოიწვიეთ მეგობრები, მიჰყევით ყოველდღიურ გეგმას და უყურეთ, როგორ იზრდება თქვენი ზედიზედ დღეების სერია. რეკლამის გარეშე.",
  stores: {
    playTop: "მიიღეთ",
    playName: "Google Play-ში",
    appleTop: "ჩამოტვირთეთ",
    appleName: "App Store-დან",
    chromeTop: "დაამატეთ Chrome-ში",
    chromeName: "Chrome-ის გაფართოება",
    note: "ინსტალაცია უფასოა · 13 თამაში უფასოა და უფასოდ დარჩება",
  },
  areas: ["მეხსიერება", "ყურადღება", "აზროვნების სისწრაფე", "ლოგიკა", "ემოციური ინტელექტი"],
  screenshots: {
    title: "როგორ გამოიყურება",
    lead: "ერთი შეხედვა Android-ის აპზე: ყოველდღიური ვარჯიში, არენა, თამაშების კატალოგი და ჯილდოები.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "თქვენი ყოველდღიური ხუთწუთიანი ვარჯიში" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 თამაში — ყოველი უნარისთვის" },
      { src: "/screenshots/en/3_arena.jpg", caption: "ცოცხალი დუელები მეგობრებთან" },
      { src: "/screenshots/en/4_reward.jpg", caption: "დააგროვეთ XP და გახსენით მიღწევები" },
    ],
  },
  features: {
    title: "რა არის",
    accent: "აპში",
    lead:
      "მოკლე თამაშები კოგნიტური ფსიქოლოგიის კლასიკური დავალებების საფუძველზე, დაჯგუფებული იმ უნარის მიხედვით, რომელსაც ავითარებს: მეხსიერება, ყურადღება, აზროვნების სისწრაფე, ლოგიკა და ემოციური ინტელექტი.",
    items: [
      {
        icon: "brain",
        title: "28 ლოგიკური თამაში",
        body:
          "სტრუპის ტესტი, შულტეს ცხრილები, გონების მატრიცა, სუდოკუ, ანაგრამები, „გამოიცანი ემოცია“ და სხვა. ყოველი თამაში ავარჯიშებს მეხსიერებას, ყურადღებას, სისწრაფეს, ლოგიკას ან ემოციურ ინტელექტს. 13 თამაში უფასოა და უფასოდ დარჩება, დანარჩენი Premium-ში შედის.",
      },
      {
        icon: "timer",
        title: "ხუთწუთიანი ყოველდღიური გეგმა",
        body: "მოკლე მეცადინეობები, გეგმა ყოველი დღისთვის და შეხსენებები თქვენ მიერ არჩეულ დროს. ააშენეთ ზედიზედ დღეების სერია საღამოს გაწირვის გარეშე.",
      },
      {
        icon: "users",
        title: "დუელები მეგობრებთან",
        body:
          "არენის „დღის გამოწვევაში“ ყველა ერთსა და იმავე დავალებას ხსნის, ცოცხალ დუელში კი პირდაპირ მეგობრების წინააღმდეგ თამაშობთ. ხელმისაწვდომია Android-ზე.",
      },
      {
        icon: "target",
        title: "თქვენზე მორგებული სირთულე",
        body:
          "თამაშების უმეტესობას 80-მდე დონე აქვს. როცა გამოგდით, დონე იზრდება, როცა არა — იკლებს: საკმარისად რთული, რომ არ მოიწყინოთ, მაგრამ არა უიმედო.",
      },
      {
        icon: "trophy",
        title: "სერიები, XP და მიღწევები",
        body: "100-ზე მეტი მიღწევა, ყოველდღიური სერიები და გამოცდილების ქულები თქვენს რეგულარულობას ხილულს ხდის.",
      },
      {
        icon: "shield",
        title: "რეკლამის გარეშე, 41 ენა",
        body:
          "თამაშებს შორის რეკლამა არ არის. აპი ხელმისაწვდომია 41 ენაზე, ინგლისურიდან და ესპანურიდან ფინურამდე, ჰინდამდე და ტაილანდურამდე, მათ შორის ქართულად.",
      },
    ],
  },
  faq: {
    title: "ხშირად დასმული კითხვები",
    lead: "მოკლე პასუხები. თუ რამე აკლია, ნახეთ {support}.",
    supportLink: "მხარდაჭერის გვერდი",
    items: [
      {
        q: "რამდენ დროს მოითხოვს?",
        a: "ერთი მეცადინეობა დაახლოებით ხუთ წუთს გრძელდება: აირჩიეთ ნებისმიერი თამაში ან მიჰყევით ყოველდღიურ გეგმას. თუ მოგინდებათ, მეტი ითამაშეთ.",
      },
      {
        q: "ეს მართლა მეცნიერებას ეფუძნება?",
        a: "თამაშები კოგნიტური ფსიქოლოგიის კლასიკურ დავალებებს ეფუძნება: სტრუპის ტესტი, შულტეს ცხრილი, რეაქციის დრო და სამუშაო მეხსიერების ვარჯიშები. Brainura ვარჯიშისა და გართობის აპია და არა სამედიცინო საშუალება; არ ვამტკიცებთ, რომ რაიმე დაავადებას აღმოაჩენს, მკურნალობს ან თავიდან აგაცილებთ.",
      },
      {
        q: "რა ღირს აპი?",
        a: "ინსტალაცია უფასოა. 13 თამაში უფასოა და უფასოდ დარჩება. დანარჩენი Premium-ში შედის — Android-ზე თვიური ან წლიური გამოწერა. ფასები ქვეყანაზეა დამოკიდებული და მაღაზიაში ჩანს (მაგალითად, აშშ-ში თვეში 5,99 დოლარი ან წელიწადში 21,99 დოლარი). iPhone-ის აპი ჯერჯერობით უფასოა.",
      },
      {
        q: "ანგარიში საჭიროა?",
        a: "არა. რეგისტრაცია არ არის: გახსენით აპი და დაიწყეთ. თამაშების უმეტესობა ინტერნეტის გარეშე მუშაობს; არენისა და რამდენიმე სხვა ფუნქციისთვის ინტერნეტია საჭირო.",
      },
      {
        q: "სინქრონიზდება პროგრესი iPhone-სა და Android-ს შორის?",
        a: "ჯერჯერობით არა. Brainura-ს აპში ანგარიში არ არის, ამიტომ პროგრესი იმ მოწყობილობაზე რჩება, სადაც შეიქმნა. გამოწერა Apple-ით ან Google-ით იყიდება, ამიტომ ერთ პლატფორმაზე ნაყიდი ავტომატურად მეორეზე არ გადადის.",
      },
      {
        q: "ვისთვისაა აპი?",
        a: "ყველასთვის, ვინც ტვინის მოკლე ყოველდღიურ ვარჯიშს ეძებს. სირთულე მარტივიდან ძალიან რთულამდეა: თავის დონეს იპოვიან როგორც დამწყებები, ისე თავსატეხების მოყვარულები.",
      },
      {
        q: "რა არის Chrome-ის გაფართოება?",
        a: "უფასო გაფართოება 6 თამაშით, რომელიც მუშაობისას ტვინს მოკლე შესვენებას აძლევს. მისი დაყენება Chrome Web Store-დან ზემოთ მოცემული ღილაკით შეგიძლიათ.",
      },
    ],
  },
  cta: {
    title: "დაიწყეთ თქვენი პირველი ხუთწუთიანი მეცადინეობა დღესვე",
    body: "ინსტალაცია უფასოა. 13 თამაში უფასოა და უფასოდ დარჩება.",
    play: "მიიღეთ Google Play-ში",
    apple: "ჩამოტვირთეთ App Store-დან",
    chrome: "დაამატეთ Chrome-ის გაფართოება",
    help: "დახმარება გჭირდებათ? {link}.",
    helpLink: "მოგვწერეთ",
  },
  catalog: {
    title: "ტესტები, თამაშები და სტატიები",
    lead: "სცადეთ ტვინის ვარჯიში პირდაპირ ბრაუზერში და ნახეთ, როგორ მუშაობს.",
  },
};

// Kiswahili (sw.brainura.app), 19.12.2026. Flag `swahiliLocale` OFF: hatuandiki kwamba programu iko kwa Kiswahili —
// «lugha 41» bila orodha yenye Kiswahili. Michezo 27, 13 bure. Picha za skrini za Kiingereza.
const SW: Landing = {
  meta: {
    title: "Brainura — mazoezi ya ubongo dakika 5 kwa siku",
    description:
      "Mazoezi ya ubongo dakika tano kwa siku: michezo mifupi 28 ya akili kwa kumbukumbu, umakini, kasi ya kufikiri na mantiki. Lugha 41, mpango wa kila siku, bila matangazo.",
  },
  badge: "Michezo 28 ya akili · Bila matangazo",
  h1: { before: "Fanyisha ubongo wako mazoezi ", nowrap: "dakika 5", accent: " kwa siku", after: "." },
  lead:
    "Brainura ni mkusanyiko wa michezo mifupi ya akili inayokuza kumbukumbu, umakini, kasi na mantiki. Cheza peke yako au wape changamoto marafiki zako, fuata mpango wa kila siku na uone mfululizo wako wa siku ukikua. Bila matangazo.",
  stores: {
    playTop: "Ipate kwenye",
    playName: "Google Play",
    appleTop: "Pakua kwenye",
    appleName: "App Store",
    chromeTop: "Ongeza kwenye Chrome",
    chromeName: "Kiendelezi cha Chrome",
    note: "Kusakinisha ni bure · michezo 13 ni bure na itabaki bure",
  },
  areas: ["Kumbukumbu", "Umakini", "Kasi ya kufikiri", "Mantiki", "Akili ya kihisia"],
  screenshots: {
    title: "Inavyoonekana",
    lead: "Mtazamo wa programu ya Android: mazoezi ya kila siku, Uwanja, katalogi ya michezo na zawadi.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Mazoezi yako ya kila siku ya dakika tano" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "Michezo 28 — kwa kila ujuzi" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Mapambano ya moja kwa moja na marafiki" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Pata XP na ufungue mafanikio" },
    ],
  },
  features: {
    title: "Kilichomo",
    accent: "kwenye programu",
    lead:
      "Michezo mifupi inayotokana na kazi za zamani za saikolojia ya utambuzi, iliyopangwa kulingana na ujuzi inaoukuza: kumbukumbu, umakini, kasi ya kufikiri, mantiki na akili ya kihisia.",
    items: [
      {
        icon: "brain",
        title: "Michezo 28 ya akili",
        body:
          "Jaribio la Stroop, jedwali la Schulte, Matriki ya Akili, sudoku, Panga Herufi, «Tambua Hisia» na mengine. Kila mchezo unafanyisha mazoezi kumbukumbu, umakini, kasi, mantiki au akili ya kihisia. Michezo 13 ni bure na itabaki bure, mingine iko kwenye Premium.",
      },
      {
        icon: "timer",
        title: "Mpango wa kila siku wa dakika tano",
        body: "Vipindi vifupi, mpango wa kila siku na vikumbusho wakati unaouchagua. Jenga mfululizo wa siku bila kutoa jioni yako.",
      },
      {
        icon: "users",
        title: "Mapambano na marafiki",
        body:
          "Kwenye «Changamoto ya siku» ya Uwanja kila mtu anatatua kazi ileile, na katika pambano la moja kwa moja unacheza dhidi ya marafiki zako. Inapatikana kwenye Android.",
      },
      {
        icon: "target",
        title: "Ugumu unaokufuata",
        body:
          "Michezo mingi ina hadi viwango 80. Ukifanikiwa, kiwango kinapanda; usipofanikiwa, kinashuka: kigumu vya kutosha usichoke, lakini si cha kukatisha tamaa.",
      },
      {
        icon: "trophy",
        title: "Mfululizo, XP na mafanikio",
        body: "Mafanikio zaidi ya 100, mfululizo wa kila siku na alama za uzoefu vinaonyesha jinsi unavyojituma mara kwa mara.",
      },
      {
        icon: "shield",
        title: "Bila matangazo, lugha 41",
        body:
          "Hakuna matangazo kati ya michezo. Programu inapatikana kwa lugha 41, kutoka Kiingereza na Kihispania hadi Kifini, Kihindi na Kithai.",
      },
    ],
  },
  faq: {
    title: "Maswali yanayoulizwa mara kwa mara",
    lead: "Majibu mafupi. Kama kuna kinachokosekana, tazama {support}.",
    supportLink: "ukurasa wa msaada",
    items: [
      {
        q: "Inachukua muda gani?",
        a: "Kipindi kimoja kinachukua takriban dakika tano: chagua mchezo wowote au fuata mpango wa kila siku. Ukipenda, cheza zaidi.",
      },
      {
        q: "Je, kweli inategemea sayansi?",
        a: "Michezo inatokana na kazi za zamani za saikolojia ya utambuzi: jaribio la Stroop, jedwali la Schulte, muda wa mwitikio na mazoezi ya kumbukumbu ya kufanyia kazi. Brainura ni programu ya mazoezi na burudani, si kifaa cha kitabibu; hatudai kwamba inagundua, inatibu au inazuia ugonjwa wowote.",
      },
      {
        q: "Programu inagharimu kiasi gani?",
        a: "Kusakinisha ni bure. Michezo 13 ni bure na itabaki bure. Mingine iko kwenye Premium — usajili wa mwezi au wa mwaka kwenye Android. Bei zinategemea nchi na zinaonyeshwa kwenye duka (kwa mfano, Marekani ni dola 5.99 kwa mwezi au dola 21.99 kwa mwaka). Programu ya iPhone kwa sasa ni bure.",
      },
      {
        q: "Je, ninahitaji akaunti?",
        a: "Hapana. Hakuna kujisajili: fungua programu na uanze. Michezo mingi inafanya kazi bila intaneti; Uwanja na vipengele vingine vichache vinahitaji intaneti.",
      },
      {
        q: "Maendeleo yanasawazishwa kati ya iPhone na Android?",
        a: "Bado hapana. Programu ya Brainura haina akaunti, kwa hiyo maendeleo yanabaki kwenye kifaa yalipoundwa. Usajili unanunuliwa kupitia Apple au Google, kwa hiyo usajili wa jukwaa moja hauhamii jingine wenyewe.",
      },
      {
        q: "Programu ni ya nani?",
        a: "Ya mtu yeyote anayetafuta mazoezi mafupi ya ubongo ya kila siku. Ugumu ni kuanzia rahisi hadi mgumu sana: wanaoanza na wapenzi wa mafumbo wote watapata kiwango chao.",
      },
      {
        q: "Kiendelezi cha Chrome ni nini?",
        a: "Ni kiendelezi cha bure chenye michezo 6 kinachoupa ubongo mapumziko mafupi wakati wa kazi. Unaweza kukisakinisha kutoka Chrome Web Store kwa kitufe kilicho juu.",
      },
    ],
  },
  cta: {
    title: "Anza kipindi chako cha kwanza cha dakika tano leo",
    body: "Kusakinisha ni bure. Michezo 13 ni bure na itabaki bure.",
    play: "Ipate kwenye Google Play",
    apple: "Pakua kwenye App Store",
    chrome: "Ongeza kiendelezi cha Chrome",
    help: "Unahitaji msaada? {link}.",
    helpLink: "Tuandikie",
  },
  catalog: {
    title: "Majaribio, michezo na makala",
    lead: "Jaribu mazoezi ya ubongo moja kwa moja kwenye kivinjari na uone yanavyofanya kazi.",
  },
};

const SQ: Landing = {
  // 20.12.2026: në shqip aplikacioni ka 23 lojëra (lojërat e leximit janë të fshehura), 12 prej tyre falas.
  meta: {
    title: "Brainura — stërvitje e trurit 5 minuta në ditë",
    description:
      "Stërvitje e trurit pesë minuta në ditë: 28 lojëra të shkurtra logjike për kujtesën, vëmendjen, shpejtësinë e të menduarit dhe logjikën. Mbi 40 gjuhë, plan ditor, seri, pa reklama.",
  },
  badge: "28 lojëra logjike · Pa reklama",
  h1: { before: "Stërvitni trurin ", nowrap: "5 minuta", accent: " në ditë", after: "." },
  lead:
    "Brainura është një koleksion lojërash të shkurtra logjike që zhvillojnë kujtesën, vëmendjen, shpejtësinë dhe logjikën. Luani vetëm ose sfidoni miqtë, ndiqni planin ditor dhe shihni si rritet seria juaj. Pa reklama.",
  stores: {
    playTop: "Merre në",
    playName: "Google Play",
    appleTop: "Shkarko në",
    appleName: "App Store",
    chromeTop: "Shto në Chrome",
    chromeName: "Shtesa për Chrome",
    note: "Instalimi është falas · 13 lojëra janë falas dhe do të mbeten falas",
  },
  areas: ["Kujtesa", "Vëmendja", "Shpejtësia e të menduarit", "Logjika", "Inteligjenca emocionale"],
  screenshots: {
    title: "Si duket",
    lead: "Një vështrim te aplikacioni për Android: stërvitja e ditës, Arena, katalogu i lojërave dhe shpërblimet.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Stërvitja juaj ditore pesë minutëshe" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "Lojëra për çdo aftësi" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Duele live me miqtë" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Fitoni XP dhe hapni arritje" },
    ],
  },
  features: {
    title: "Çfarë ka",
    accent: "në aplikacion",
    lead:
      "Lojëra të shkurtra mbi detyrat klasike të psikologjisë konjitive, të grupuara sipas aftësisë që stërvitin: kujtesa, vëmendja, shpejtësia e të menduarit, logjika dhe inteligjenca emocionale.",
    items: [
      {
        icon: "brain",
        title: "28 lojëra logjike",
        body:
          "Testi Stroop, Tabelat Schulte, Matrica e mendjes, sudoku, anagrame, «Gjej emocionin» dhe shumë të tjera. Çdo lojë stërvit kujtesën, vëmendjen, shpejtësinë, logjikën ose inteligjencën emocionale. 13 lojëra janë falas dhe do të mbeten falas, të tjerat janë pjesë e Premium.",
      },
      {
        icon: "timer",
        title: "Plan ditor pesë minutësh",
        body: "Seanca të shkurtra, një plan për çdo ditë dhe rikujtues në orën që zgjidhni. Ndërtoni një seri pa sakrifikuar mbrëmjen.",
      },
      {
        icon: "users",
        title: "Duele me miqtë",
        body:
          "Në «Sfidën e ditës» të Arenës të gjithë zgjidhin të njëjtën detyrë; në duelin live luani drejtpërdrejt kundër miqve. E disponueshme në Android.",
      },
      {
        icon: "target",
        title: "Vështirësi që përshtatet me ju",
        body:
          "Shumica e lojërave kanë deri në 80 nivele. Kur ia dilni, niveli ngjitet; kur jo, zbret: aq e vështirë sa të mos mërziteni, por jo e pamundur.",
      },
      {
        icon: "trophy",
        title: "Seri, XP dhe arritje",
        body: "Mbi 100 arritje, seri ditore dhe pikë përvoje e bëjnë të dukshme rregullsinë tuaj.",
      },
      {
        icon: "shield",
        title: "Pa reklama, mbi 40 gjuhë",
        body:
          "Mes lojërave nuk ka reklama. Aplikacioni është në mbi 40 gjuhë, nga anglishtja dhe spanjishtja te finlandishtja, hindishtja dhe tajlandishtja — përfshirë shqipen.",
      },
    ],
  },
  faq: {
    title: "Pyetje të shpeshta",
    lead: "Përgjigje të shkurtra. Nëse diçka mungon, shikoni {support}.",
    supportLink: "faqen e ndihmës",
    items: [
      {
        q: "Sa kohë merr?",
        a: "Një seancë zgjat rreth pesë minuta: zgjidhni çdo lojë ose ndiqni planin ditor. Nëse keni dëshirë, luani më shumë.",
      },
      {
        q: "A bazohet vërtet në shkencë?",
        a: "Lojërat bazohen në detyrat klasike të psikologjisë konjitive: testi Stroop, tabela Schulte, koha e reagimit dhe ushtrimet e kujtesës së punës. Brainura është aplikacion stërvitjeje dhe argëtimi, jo mjet mjekësor; nuk pretendojmë se zbulon, kuron ose parandalon ndonjë sëmundje.",
      },
      {
        q: "Sa kushton aplikacioni?",
        a: "Instalimi është falas. 13 lojëra janë falas dhe do të mbeten falas. Të tjerat janë pjesë e Premium — abonim mujor ose vjetor në Android. Çmimet varen nga vendi dhe tregohen në dyqan (për shembull, në SHBA 5,99 dollarë në muaj ose 21,99 dollarë në vit). Aplikacioni për iPhone tani për tani është falas.",
      },
      {
        q: "A duhet llogari?",
        a: "Jo. Nuk ka regjistrim: hapni aplikacionin dhe filloni. Shumica e lojërave punojnë pa internet; Arena dhe disa funksione të tjera kanë nevojë për internet.",
      },
      {
        q: "A sinkronizohet përparimi mes iPhone dhe Android?",
        a: "Ende jo. Meqë aplikacioni Brainura nuk ka llogari, përparimi mbetet në pajisjen ku u krijua. Abonimi blihet përmes Apple ose Google, prandaj një abonim i blerë në një platformë nuk kalon automatikisht në tjetrën.",
      },
      {
        q: "Për kë është aplikacioni?",
        a: "Për këdo që kërkon një stërvitje të shkurtër ditore të trurit. Vështirësia shkon nga e lehtë te shumë e vështirë: si fillestarët, ashtu edhe adhuruesit e enigmave do të gjejnë nivelin e tyre.",
      },
      {
        q: "Çfarë është shtesa për Chrome?",
        a: "Një shtesë falas me 6 lojëra që i jep trurit një pushim të shkurtër gjatë punës. E instaloni nga Chrome Web Store me butonin më lart.",
      },
    ],
  },
  cta: {
    title: "Filloni sot seancën tuaj të parë pesë minutëshe",
    body: "Instalimi është falas. 13 lojëra janë falas dhe do të mbeten falas.",
    play: "Merre në Google Play",
    apple: "Shkarko në App Store",
    chrome: "Shto shtesën për Chrome",
    help: "Ju duhet ndihmë? {link}.",
    helpLink: "Na shkruani",
  },
  catalog: {
    title: "Teste, lojëra dhe artikuj",
    lead: "Provoni stërvitjen e trurit drejt në shfletues dhe shihni si funksionon.",
  },
};

// af: 20.12.2026 — 23 speletjies (die leesspeletjies is versteek, soos in die app), 12 bly altyd gratis. Skermskote nog
// in Engels: daar is nog geen Afrikaanse winkelstel nie (STATUS_af.md).
const AF: Landing = {
  meta: {
    title: "Brainura – Oefen jou brein 5 minute per dag",
    description:
      "Oefen jou brein vyf minute per dag: 28 kort breinspeletjies vir geheue, konsentrasie, denkspoed en logika. Meer as 40 tale, 'n daaglikse plan, reekse, geen advertensies.",
  },
  badge: "28 breinspeletjies · Geen advertensies",
  h1: { before: "Oefen jou brein ", nowrap: "5 minute", accent: " per dag", after: "." },
  lead:
    "Brainura is 'n versameling kort breinspeletjies wat geheue, konsentrasie, spoed en logika oefen. Speel alleen of daag vriende uit, volg 'n daaglikse plan en kyk hoe jou reeks groei. Geen advertensies nie.",
  stores: {
    playTop: "Kry dit op",
    playName: "Google Play",
    appleTop: "Laai af in die",
    appleName: "App Store",
    chromeTop: "Voeg by Chrome",
    chromeName: "Chrome-uitbreiding",
    note: "Gratis om te installeer · 13 speletjies is gratis en bly gratis",
  },
  areas: ["Geheue", "Konsentrasie", "Denkspoed", "Logika", "Emosionele intelligensie"],
  screenshots: {
    title: "So lyk dit",
    lead: "'n Blik op die Android-app: daaglikse oefening, die Arena, die speletjiesversameling en belonings.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Daaglikse oefening in 5 minute" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 speletjies, een vir elke vaardigheid" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Regstreekse tweestryde met vriende" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Versamel XP en ontsluit prestasies" },
    ],
  },
  features: {
    title: "Dit",
    accent: "kry jy in die app",
    lead:
      "Kort speletjies gebaseer op klassieke take uit die kognitiewe sielkunde, gegroepeer volgens die vaardigheid wat hulle oefen: geheue, konsentrasie, denkspoed, logika en emosionele intelligensie.",
    items: [
      {
        icon: "brain",
        title: "28 breinspeletjies",
        body:
          "Stroop-toets, Schulte-tabelle, Breinmatriks, sudoku, Anagramme, Raai die emosie en nog baie meer. Elke speletjie oefen geheue, konsentrasie, spoed, logika of emosionele intelligensie. 13 speletjies is gratis en bly gratis; die res is deel van Premium.",
      },
      {
        icon: "timer",
        title: "'n Daaglikse plan in vyf minute",
        body: "Kort sessies, 'n plan vir elke dag en herinneringe wanneer jy dit wil hê. Bou 'n reeks dae op sonder om jou aand op te offer.",
      },
      {
        icon: "users",
        title: "Tweestryde met vriende",
        body:
          "In die Arena se uitdaging van die dag los almal dieselfde taak op; in 'n regstreekse tweestryd speel jy direk teen jou vriende. Beskikbaar op Android.",
      },
      {
        icon: "target",
        title: "Moeilikheid wat by jou aanpas",
        body:
          "Die meeste speletjies het tot 80 vlakke. As dit goed gaan, styg die vlak; as dit sleg gaan, daal dit: uitdagend genoeg om nie vervelig te word nie, maar sonder doodloopstrate.",
      },
      {
        icon: "trophy",
        title: "Reekse, XP en prestasies",
        body: "Meer as 100 prestasies, reekse dae en ervaringspunte maak jou volharding sigbaar.",
      },
      {
        icon: "shield",
        title: "Geen advertensies, meer as 40 tale",
        body:
          "Geen advertensies tussen speletjies nie. Die app is in meer as 40 tale beskikbaar, van Engels en Spaans tot Fins, Hindi en Thai.",
      },
    ],
  },
  faq: {
    title: "Algemene vrae",
    lead: "Kort antwoorde. As joune nie hier is nie, kyk na {support}.",
    supportLink: "die hulpbladsy",
    items: [
      {
        q: "Hoe lank neem dit?",
        a: "Een sessie neem omtrent vyf minute: kies die speletjie waarvoor jy lus is of volg die daaglikse plan. As jy meer tyd het, kan jy langer speel.",
      },
      {
        q: "Is dit regtig wetenskaplik?",
        a: "Die speletjies is gebaseer op klassieke take uit die kognitiewe sielkunde: die Stroop-toets, Schulte-tabelle, oefeninge vir reaksietyd en werkgeheue. Brainura is 'n app vir oefening en ontspanning, nie 'n mediese toestel nie, en ons beweer nie dat dit enige siekte diagnoseer, behandel of voorkom nie.",
      },
      {
        q: "Hoeveel kos die app?",
        a: "Dit is gratis om te installeer. 13 speletjies is gratis en bly gratis. Die res is deel van Premium, 'n intekening wat jy maandeliks of jaarliks kan neem. Die prys verskil van land tot land en word in die winkel gewys (in die VSA byvoorbeeld 5,99 USD per maand of 21,99 USD per jaar).",
      },
      {
        q: "Het ek 'n rekening nodig?",
        a: "Nee. Geen registrasie nie: maak die app oop en begin. Die meeste speletjies werk sonder internet; die Arena en 'n paar ander funksies het internet nodig.",
      },
      {
        q: "Sinkroniseer my vordering tussen iPhone en Android?",
        a: "Nog nie. Brainura het nie gebruikersrekeninge nie, dus bly jou vordering op die toestel waarop jy gespeel het. Intekenings word deur Apple of Google gekoop, so 'n aankoop op die een platform word nie outomaties na die ander oorgedra nie.",
      },
      {
        q: "Vir wie is die app?",
        a: "Vir enigiemand wat 'n kort daaglikse breinoefening wil hê. Die moeilikheid strek van maklik tot baie moeilik: beginners sowel as ervare raaiselliefhebbers vind hul vlak.",
      },
      {
        q: "Wat is die Chrome-uitbreiding?",
        a: "'n Gratis uitbreiding met 6 speletjies vir kort breinpouses by die werk. Jy installeer dit uit die Chrome Web Store met die knoppie hierbo.",
      },
    ],
  },
  cta: {
    title: "Doen vandag jou eerste sessie van vyf minute",
    body: "Gratis om te installeer. 13 speletjies is gratis en bly gratis.",
    play: "Kry dit op Google Play",
    apple: "Laai af in die App Store",
    chrome: "Voeg die Chrome-uitbreiding by",
    help: "Hulp nodig? {link}.",
    helpLink: "Kontak ons",
  },
  catalog: {
    title: "Toetse, speletjies en artikels",
    lead: "Probeer breinoefening sommer in jou blaaier en kyk hoe dit werk.",
  },
};
// Galego (27.12.2026): 28 xogos na app, 13 gratuítos. Nomes dos xogos de exercise_names/gl.dart.
// Скриншоты пока английские (как у af): галисийский набор стора снят 27.12 на ПК владельца (`_v2-testset/gp/gl/`),
// положить в public/screenshots/gl/ и поменять пути.
const GL: Landing = {
  meta: {
    title: "Brainura – adestramento cerebral de 5 minutos ao día",
    description:
      "Adestra o cerebro cinco minutos ao día: 28 xogos curtos para a memoria, a atención, a velocidade mental e a lóxica. En galego, con plan diario e sen anuncios.",
  },
  badge: "28 xogos para a mente · En galego · Sen anuncios",
  h1: { before: "Adestra o cerebro ", nowrap: "5 minutos", accent: " ao día", after: "." },
  lead:
    "Brainura é unha colección de xogos curtos para adestrar a memoria, a atención, a velocidade e a lóxica. Xoga pola túa conta ou reta as amizades, segue o plan diario e mira como medra a túa racha. Sen anuncios.",
  stores: {
    playTop: "Dispoñible en",
    playName: "Google Play",
    appleTop: "Descargar na",
    appleName: "App Store",
    chromeTop: "Engadir a Chrome",
    chromeName: "Extensión de Chrome",
    note: "Instalación gratuíta · 13 xogos gratuítos para sempre",
  },
  areas: ["Memoria", "Atención", "Velocidade mental", "Lóxica", "Intelixencia emocional"],
  screenshots: {
    title: "Como é",
    lead: "Unha ollada á aplicación de Android: adestramento diario, Area, catálogo de xogos e recompensas.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "O teu adestramento diario de cinco minutos" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 xogos, un para cada habilidade" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Duelos en directo coas amizades" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Gaña XP e desbloquea logros" },
    ],
  },
  features: {
    title: "Que hai",
    accent: "na aplicación",
    lead:
      "Xogos curtos baseados en tarefas clásicas da psicoloxía cognitiva, agrupados segundo a habilidade que adestran: memoria, atención, velocidade mental, lóxica e intelixencia emocional.",
    items: [
      {
        icon: "brain",
        title: "28 xogos para a mente",
        body:
          "Test de Stroop, Táboas de Schulte, Matriz de memoria, sudoku, anagramas, Adiviña a emoción e moitos máis. Cada xogo adestra a memoria, a atención, a velocidade, a lóxica ou a intelixencia emocional. 13 xogos son gratuítos para sempre, o resto está en Premium.",
      },
      {
        icon: "timer",
        title: "Plan diario de cinco minutos",
        body: "Sesións curtas, un plan para cada día e un recordatorio á hora que escollas. Alonga a racha sen sacrificar a noite.",
      },
      {
        icon: "users",
        title: "Duelos coas amizades",
        body:
          "No reto diario da Area todo o mundo resolve a mesma tarefa; nos duelos en directo xogas directamente contra outra persoa. Dispoñible nos dispositivos Android.",
      },
      {
        icon: "target",
        title: "Dificultade que se adapta",
        body:
          "A maioría dos xogos teñen ata 80 niveis. Se che vai ben, o nivel sobe; se non, baixa: difícil dabondo para non aburrir, e sen quedar sen saída.",
      },
      {
        icon: "trophy",
        title: "Rachas, XP e logros",
        body: "Máis de 100 logros, rachas diarias e puntos de experiencia fan visible a túa constancia.",
      },
      {
        icon: "shield",
        title: "Sen anuncios e en galego",
        body:
          "Non hai anuncios entre xogos. A aplicación está dispoñible en máis de 40 idiomas, co galego entre eles: do inglés e do portugués ao finés, ao hindi e ao tailandés.",
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    lead: "Respostas breves. Se falta algo, consulta a {support}.",
    supportLink: "páxina de axuda",
    items: [
      {
        q: "Canto tempo fai falta?",
        a: "Unha sesión dura uns cinco minutos: escolle calquera xogo ou segue o plan diario. Se queres máis, continúa xogando.",
      },
      {
        q: "A aplicación está en galego?",
        a: "Si. Os menús, as instrucións, os anagramas, as asociacións de palabras e os textos de lectura están en galego. Se o teu móbil non está en galego, escolle o idioma na configuración da aplicación.",
      },
      {
        q: "Baséase realmente na ciencia?",
        a: "Os xogos baséanse en tarefas clásicas da psicoloxía cognitiva: o test de Stroop, a táboa de Schulte, exercicios de tempo de reacción e de memoria de traballo. Brainura é unha aplicación de adestramento e entretemento, non un dispositivo médico, e non afirmamos que diagnostique, trate ou protexa de ningunha enfermidade.",
      },
      {
        q: "Canto custa a aplicación?",
        a: "A instalación é gratuíta. 13 xogos son gratuítos para sempre. O resto está en Premium, unha subscrición que se pode comprar en Android por meses ou por anos. O prezo depende do país e móstrase na tenda (por exemplo, nos EUA 5,99 USD ao mes ou 21,99 USD ao ano). A aplicación de iPhone agora mesmo é gratuíta.",
      },
      {
        q: "Fai falta unha conta?",
        a: "Non. Sen rexistro: abre a aplicación e comeza. A maioría dos xogos funcionan sen internet; a Area e algunhas outras funcións necesítano.",
      },
      {
        q: "O progreso sincronízase entre iPhone e Android?",
        a: "Aínda non. Brainura non ten contas, así que o progreso queda no dispositivo onde o acumulaches. A subscrición cómprase a través de Apple ou de Google, polo que unha compra nunha plataforma non pasa automaticamente á outra.",
      },
      {
        q: "Para quen é a aplicación?",
        a: "Para calquera persoa que busque un adestramento mental diario e breve. A dificultade vai de doada a moi difícil: tanto quen empeza como quen leva anos con quebracabezas atopará o seu nivel.",
      },
      {
        q: "Que é a extensión de Chrome?",
        a: "Unha extensión gratuíta con 6 xogos para unha pausa mental breve no medio da xornada. Instálaa desde a Chrome Web Store co botón de arriba.",
      },
    ],
  },
  cta: {
    title: "Comeza hoxe o teu primeiro adestramento de cinco minutos",
    body: "Instalación gratuíta. 13 xogos gratuítos para sempre.",
    play: "Dispoñible en Google Play",
    apple: "Descargar na App Store",
    chrome: "Engadir a extensión de Chrome",
    help: "Necesitas axuda? {link}.",
    helpLink: "Escríbenos",
  },
  catalog: {
    title: "Tests, xogos e artigos",
    lead: "Proba o adestramento mental directamente no navegador e mira como funciona.",
  },
};

// mk: 20.12.2026 — набор приложения на македонском: 23 игры (игры чтения скрыты до текстов), 12 бесплатны навсегда.
// Скриншоты пока английские (македонских снимков стора ещё нет — `capture_web.py --lang mk`).
const MK: Landing = {
  meta: {
    title: "Brainura – Тренирајте го мозокот 5 минути дневно",
    description:
      "Тренирајте го мозокот пет минути дневно: 28 кратки логички игри за меморија, внимание, брзина на размислување и логика. Повеќе од 40 јазици, дневен план, низи, без реклами.",
  },
  badge: "28 логички игри · Без реклами",
  h1: { before: "Тренирајте го мозокот ", nowrap: "5 минути", accent: " дневно", after: "." },
  lead:
    "Brainura е збирка кратки логички игри што ги тренираат меморијата, вниманието, брзината и логиката. Играјте сами или предизвикајте пријатели, следете го дневниот план и гледајте како расте вашата низа. Без реклами.",
  stores: {
    playTop: "Преземете од",
    playName: "Google Play",
    appleTop: "Преземете од",
    appleName: "App Store",
    chromeTop: "Додај во Chrome",
    chromeName: "Додаток за Chrome",
    note: "Бесплатна инсталација · 13 игри се бесплатни и ќе останат бесплатни",
  },
  areas: ["Меморија", "Внимание", "Брзина на размислување", "Логика", "Емоционална интелигенција"],
  screenshots: {
    title: "Како изгледа",
    lead: "Поглед во апликацијата за Android: дневен тренинг, Арена, каталог со игри и награди.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Вашиот дневен петминутен тренинг" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "Игри за секоја вештина" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Дуели во живо со пријатели" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Собирајте XP и отклучувајте достигнувања" },
    ],
  },
  features: {
    title: "Што ќе најдете",
    accent: "во апликацијата",
    lead:
      "Кратки игри според класични задачи од когнитивната психологија, подредени според вештината што ја тренираат: меморија, внимание, брзина на размислување, логика и емоционална интелигенција.",
    items: [
      {
        icon: "brain",
        title: "28 логички игри",
        body:
          "Тест на Струп, Шултеови табели, Матрица на умот, судоку, анаграми, Погоди ја емоцијата и многу други. Секоја игра тренира меморија, внимание, брзина, логика или емоционална интелигенција. 13 игри се бесплатни и ќе останат бесплатни, другите се дел од Premium.",
      },
      {
        icon: "timer",
        title: "Петминутен дневен план",
        body: "Кратки сесии, план за секој ден и потсетници во час што ќе го изберете. Ја градите низата без да ја жртвувате вечерта.",
      },
      {
        icon: "users",
        title: "Дуели со пријатели",
        body:
          "Во предизвикот на денот во Арената сите ја решаваат истата задача; во дуелот во живо играте директно против пријател. Достапно на Android.",
      },
      {
        icon: "target",
        title: "Тежина што се прилагодува",
        body:
          "Повеќето игри имаат до 80 нивоа. Кога оди добро, нивото расте; кога не оди, опаѓа: доволно тешко за да не ви биде досадно, и без ќорсокаци.",
      },
      {
        icon: "trophy",
        title: "Низи, XP и достигнувања",
        body: "Повеќе од 100 достигнувања, дневни низи и поени искуство ја прават вашата редовност видлива.",
      },
      {
        icon: "shield",
        title: "Без реклами, повеќе од 40 јазици",
        body:
          "Меѓу игрите нема реклами. Апликацијата е достапна на повеќе од 40 јазици, меѓу нив македонски, англиски, српски и бугарски.",
      },
    ],
  },
  faq: {
    title: "Најчесто поставувани прашања",
    lead: "Кратки одговори. Ако нешто недостасува, погледнете ја {support}.",
    supportLink: "страницата за поддршка",
    items: [
      {
        q: "Колку време одзема?",
        a: "Една сесија трае околу пет минути: изберете која било игра или следете го дневниот план. Кога ви се игра, играјте подолго.",
      },
      {
        q: "Дали навистина се заснова на науката?",
        a: "Игрите се засноваат на класични задачи од когнитивната психологија: тестот на Струп, Шултеовите табели, вежби за време на реакција и за работна меморија. Brainura е апликација за вежбање и забава, а не медицинско помагало, и не тврдиме дека открива, лекува или спречува каква било болест.",
      },
      {
        q: "Колку чини апликацијата?",
        a: "Инсталацијата е бесплатна. 13 игри се бесплатни и ќе останат бесплатни. Другите се дел од Premium, претплата што на Android може да се купи месечно или годишно. Цените се разликуваат по земји и се прикажуваат во продавницата (во САД, на пример, 5,99 USD месечно или 21,99 USD годишно). Апликацијата за iPhone засега е бесплатна.",
      },
      {
        q: "Дали ми треба сметка?",
        a: "Не. Без регистрација: ја отворате апликацијата и почнувате. Повеќето игри работат без интернет; за Арената и уште неколку функции е потребен интернет.",
      },
      {
        q: "Дали напредокот се синхронизира меѓу iPhone и Android?",
        a: "Засега не. Brainura нема сметки, затоа напредокот останува на уредот на кој е постигнат. Претплатата се купува преку Apple или Google, па купување на едната платформа не се пренесува автоматски на другата.",
      },
      {
        q: "За кого е апликацијата?",
        a: "За секој што бара краток дневен тренинг за мозокот. Тежината е од лесна до многу тешка: своето ниво ќе го најдат и почетниците и љубителите на загатки.",
      },
      {
        q: "Што е додатокот за Chrome?",
        a: "Бесплатен додаток со 6 игри за кратка пауза за мозокот додека работите. Се инсталира од Chrome Web Store со копчето погоре.",
      },
    ],
  },
  cta: {
    title: "Почнете ја својата прва петминутна сесија уште денес",
    body: "Инсталацијата е бесплатна. 13 игри се бесплатни и ќе останат бесплатни.",
    play: "Преземете од Google Play",
    apple: "Преземете од App Store",
    chrome: "Додајте го додатокот за Chrome",
    help: "Ви треба помош? {link}.",
    helpLink: "Пишете ни",
  },
  catalog: {
    title: "Тестови, игри и статии",
    lead: "Пробајте го тренингот за мозокот директно во прелистувачот и видете како работи.",
  },
};

// mn: 20.12.2026 — монгольский, «та». Скриншоты стора `mn-MN` в репозиторий не попали — английский набор (STATUS_mn.md).
const MN: Landing = {
  meta: {
    title: "Brainura — Тархиа өдөрт 5 минут дасгалжуулаарай",
    description:
      "Тархиа өдөрт таван минут дасгалжуулаарай: санах ой, анхаарал, сэтгэх хурд, логикийн 28 богино оюуны тоглоом. 40 гаруй хэл, өдрийн төлөвлөгөө, цуврал, зар сурталчилгаагүй.",
  },
  badge: "28 оюуны тоглоом · Зар сурталчилгаагүй",
  h1: { before: "Тархиндаа өдөрт ", nowrap: "5 минут", accent: " дасгал", after: "." },
  lead:
    "Brainura бол санах ой, анхаарал, хурд, логикийг хөгжүүлэх богино оюуны тоглоомуудын цуглуулга. Ганцаараа тоглох эсвэл найзуудаа тэмцээнд урьж, өдрийн төлөвлөгөөгөө биелүүлээд цуврал тань хэрхэн уртсахыг хараарай. Зар сурталчилгаагүй.",
  stores: {
    playTop: "Татаж авах",
    playName: "Google Play",
    appleTop: "Татаж авах",
    appleName: "App Store",
    chromeTop: "Chrome-д нэмэх",
    chromeName: "Chrome-ийн өргөтгөл",
    note: "Суулгах нь үнэгүй · 13 тоглоом үнэгүй бөгөөд үнэгүй хэвээр үлдэнэ",
  },
  areas: ["Санах ой", "Анхаарал", "Сэтгэх хурд", "Логик", "Сэтгэл хөдлөлийн оюун ухаан"],
  screenshots: {
    title: "Ямар харагддаг вэ",
    lead: "Android аппыг сонирхоорой: өдрийн дасгал, Арена, тоглоомын каталог, шагнал.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Таны өдөр тутмын таван минутын дасгал" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 тоглоом — чадвар бүрд" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Найзуудтайгаа шууд тэмцээн" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP цуглуулж, амжилт нээгээрэй" },
    ],
  },
  features: {
    title: "Аппд",
    accent: "юу байдаг вэ",
    lead:
      "Танин мэдэхүйн сэтгэл судлалын сонгодог даалгаварт тулгуурласан богино тоглоомуудыг хөгжүүлдэг чадвараар нь бүлэглэсэн: санах ой, анхаарал, сэтгэх хурд, логик, сэтгэл хөдлөлийн оюун ухаан.",
    items: [
      {
        icon: "brain",
        title: "28 оюуны тоглоом",
        body:
          "Струпын тест, Шультегийн хүснэгт, Санах ойн матриц, судоку, анаграмм, «Мэдрэмжийг таа» болон бусад олон тоглоом. Тоглоом бүр санах ой, анхаарал, хурд, логик эсвэл сэтгэл хөдлөлийн оюун ухааныг хөгжүүлнэ. 13 тоглоом үнэгүй бөгөөд үнэгүй хэвээр үлдэнэ, бусад нь Premium захиалгад багтана.",
      },
      {
        icon: "timer",
        title: "Таван минутын өдрийн төлөвлөгөө",
        body: "Богино хичээл, өдөр бүрийн төлөвлөгөө, өөрийн сонгосон цагт сануулга. Оройгоо золиослохгүйгээр цуврал цуглуулна.",
      },
      {
        icon: "users",
        title: "Найзуудтайгаа тэмцээн",
        body:
          "Аренагийн «Өдрийн сорилт»-д бүгд нэг ижил даалгавар бодно; шууд тулаанд найзтайгаа нүүр тулж тоглоно. Android төхөөрөмж дээр боломжтой.",
      },
      {
        icon: "target",
        title: "Танд тохирсон хүндрэл",
        body:
          "Ихэнх тоглоом 80 хүртэл түвшинтэй. Сайн явбал түвшин нэмэгдэж, бүтэхгүй бол буурна: уйдмаар хялбар ч биш, гацмаар хэцүү ч биш.",
      },
      {
        icon: "trophy",
        title: "Цуврал, XP ба амжилт",
        body: "100 гаруй амжилт, өдрийн цуврал, туршлагын оноо таны тогтмол дасгалыг харагдахуйц болгоно.",
      },
      {
        icon: "shield",
        title: "Зар сурталчилгаагүй, 40 гаруй хэл",
        body:
          "Тоглоом хооронд зар сурталчилгаа байхгүй. Апп 40 гаруй хэлээр, тэр дундаа монгол, орос, англи хэлээр ажилладаг.",
      },
    ],
  },
  faq: {
    title: "Түгээмэл асуултууд",
    lead: "Товч хариултууд. Ямар нэг зүйл дутвал {support} хараарай.",
    supportLink: "тусламжийн хуудсыг",
    items: [
      {
        q: "Хэр их цаг шаардах вэ?",
        a: "Нэг хичээл ойролцоогоор таван минут үргэлжилнэ: дурын тоглоом сонгох эсвэл өдрийн төлөвлөгөөгөө биелүүлээрэй. Хүсвэл удаан тоглоорой.",
      },
      {
        q: "Энэ үнэхээр шинжлэх ухаанд тулгуурласан уу?",
        a: "Тоглоомууд танин мэдэхүйн сэтгэл судлалын сонгодог даалгаварт тулгуурладаг: Струпын тест, Шультегийн хүснэгт, хариу үйлдлийн хугацаа, ажлын санах ойн дасгал. Brainura бол дасгал, чөлөөт цагийн апп бөгөөд эмнэлгийн хэрэгсэл биш; бид үүнийг ямар нэг өвчнийг оношилдог, эмчилдэг, урьдчилан сэргийлдэг гэж хэлэхгүй.",
      },
      {
        q: "Апп хэдэн төгрөг вэ?",
        a: "Суулгах нь үнэгүй. 13 тоглоом үнэгүй бөгөөд үнэгүй хэвээр үлдэнэ. Бусад нь Premium-д багтана — Android дээр сараар эсвэл жилээр авдаг захиалга. Үнэ улс бүрд өөр бөгөөд дэлгүүрт харагдана (жишээ нь, АНУ-д сард 5,99 USD эсвэл жилд 21,99 USD). iPhone-ийн апп одоогоор үнэгүй.",
      },
      {
        q: "Бүртгэл хэрэгтэй юу?",
        a: "Үгүй. Бүртгүүлэх шаардлагагүй: аппыг нээгээд л эхэлнэ. Ихэнх тоглоом интернэтгүй ажиллана; Арена болон цөөн хэдэн боломжид интернэт хэрэгтэй.",
      },
      {
        q: "Явц iPhone болон Android хооронд синк хийгддэг үү?",
        a: "Одоогоор үгүй. Brainura бүртгэлгүй тул явц хийгдсэн төхөөрөмж дээрээ үлддэг. Захиалгыг Apple эсвэл Google-ээр худалдаж авдаг тул нэг платформ дээрх худалдан авалт нөгөөд автоматаар шилжихгүй.",
      },
      {
        q: "Апп хэнд зориулагдсан бэ?",
        a: "Тархиндаа өдөр бүр богино дасгал хийхийг хүссэн хэн бүхэнд. Хүндрэл хялбараас маш хэцүү хүртэл: эхлэгч ч, таавар сонирхогч ч өөрийн түвшнийг олно.",
      },
      {
        q: "Chrome-ийн өргөтгөл гэж юу вэ?",
        a: "Ажлын үеэр тархиндаа богино завсарлага өгөх 6 тоглоомтой үнэгүй өргөтгөл. Дээрх товчоор Chrome Web Store-оос суулгана.",
      },
    ],
  },
  cta: {
    title: "Таван минутын анхны хичээлээ өнөөдөр эхлүүлээрэй",
    body: "Суулгах нь үнэгүй. 13 тоглоом үнэгүй бөгөөд үнэгүй хэвээр үлдэнэ.",
    play: "Google Play-ээс татах",
    apple: "App Store-оос татах",
    chrome: "Chrome-ийн өргөтгөл нэмэх",
    help: "Тусламж хэрэгтэй юу? {link}.",
    helpLink: "Бидэнд бичээрэй",
  },
  catalog: {
    title: "Тест, тоглоом, нийтлэл",
    lead: "Тархины дасгалыг шууд хөтөч дээрээ туршаад, хэрхэн ажилладгийг хараарай.",
  },
};

// Euskara (27.12.2026): 28 joko (irakurketa-jokoak ere bai, 1.4.17 bertsiotik), 13 betiko doan. Screenshotak ingelesez daude oraindik:
// euskarazkoak dendako multzotik jarriko dira (public/screenshots/eu/, STATUS_eu.md).
const EU: Landing = {
  meta: {
    title: "Brainura – garun-entrenamendua, egunean 5 minutu",
    description:
      "Landu garuna egunean bost minutuz: 28 joko labur memoria, arreta, pentsatzeko abiadura eta logika lantzeko. Euskaraz, eguneko planarekin eta iragarkirik gabe.",
  },
  badge: "28 joko garunerako · Iragarkirik gabe",
  h1: { before: "Entrenatu garuna ", nowrap: "egunean", accent: " 5 minutuz", after: "." },
  lead:
    "Brainura memoria, arreta, abiadura eta logika lantzeko joko laburren bilduma da. Jokatu bakarrik edo bota erronka lagunei, jarraitu eguneko planari eta ikusi nola hazten den zure segida. Iragarkirik gabe.",
  stores: {
    playTop: "Eskuratu hemen:",
    playName: "Google Play",
    appleTop: "Deskargatu hemen:",
    appleName: "App Store",
    chromeTop: "Gehitu nabigatzailean",
    chromeName: "Chrome luzapena",
    note: "Instalatzea doan da · 13 joko betiko doan",
  },
  areas: ["Memoria", "Arreta", "Pentsatzeko abiadura", "Logika", "Adimen emozionala"],
  screenshots: {
    title: "Honelakoa da",
    lead: "Begirada bat Android aplikazioari: eguneko entrenamendua, Arena, jokoen katalogoa eta sariak.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Eguneko entrenamendua, 5 minututan" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 joko, trebetasun bakoitzerako" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Zuzeneko dueluak lagunekin" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Irabazi XP eta desblokeatu lorpenak" },
    ],
  },
  features: {
    title: "Zer aurkituko duzu",
    accent: "aplikazioan",
    lead:
      "Psikologia kognitiboaren zeregin klasikoetan oinarritutako joko laburrak, lantzen duten trebetasunaren arabera sailkatuta: memoria, arreta, pentsatzeko abiadura, logika eta adimen emozionala.",
    items: [
      {
        icon: "brain",
        title: "28 joko garunerako",
        body:
          "Stroop testa, Schulte taulak, Memoria-matrizea, sudokua, anagramak, Asmatu emozioa eta askoz gehiago. Joko bakoitzak memoria, arreta, abiadura, logika edo adimen emozionala lantzen du. 13 joko betiko doan dira; gainerakoak Premium harpidetzan daude.",
      },
      {
        icon: "timer",
        title: "Bost minutuko eguneko plana",
        body: "Saio laburrak, egun bakoitzerako plan bat eta oroigarria zuk aukeratutako orduan. Luzatu segida, arratsaldea galdu gabe.",
      },
      {
        icon: "users",
        title: "Dueluak lagunekin",
        body:
          "Arenako eguneko erronkan denek zeregin bera ebazten dute; zuzeneko dueluetan, lagun baten aurka jokatzen duzu zuzenean. Android gailuetan eskuragarri.",
      },
      {
        icon: "target",
        title: "Zuri egokitzen zaizun zailtasuna",
        body:
          "Joko gehienek 80 maila izan ditzakete. Ondo badoa, maila igo egiten da; bestela, jaitsi: ez aspertzeko bezain zaila, baina irteerarik gabeko biderik gabe.",
      },
      {
        icon: "trophy",
        title: "Segidak, XP eta lorpenak",
        body: "100 lorpen baino gehiagok, eguneko segidek eta esperientzia-puntuek agerian uzten dute zure iraunkortasuna.",
      },
      {
        icon: "shield",
        title: "Iragarkirik gabe, euskaraz eta 40 hizkuntza baino gehiagotan",
        body:
          "Jokoen artean ez dago iragarkirik. Aplikazioa euskaraz eta 40 hizkuntza baino gehiagotan dago, ingelesetik eta gaztelaniatik finlandierara, hindira eta thaiera arte.",
      },
    ],
  },
  faq: {
    title: "Ohiko galderak",
    lead: "Erantzun laburrak. Zerbait falta bada, begiratu hemen: {support}.",
    supportLink: "laguntza-orria",
    items: [
      {
        q: "Zenbat denbora behar da?",
        a: "Saio batek bost minutu inguru irauten du: aukeratu gogoko jokoa edo jarraitu eguneko planari. Gehiago nahi baduzu, jarraitu jokatzen.",
      },
      {
        q: "Benetan zientzian oinarrituta dago?",
        a: "Jokoak psikologia kognitiboaren zeregin klasikoetan oinarrituta daude: Stroop testa, Schulte taula, erreakzio denboraren eta laneko memoriaren ariketak. Brainura entrenatzeko eta entretenitzeko aplikazioa da, ez gailu medikoa, eta ez dugu esaten gaixotasunik diagnostikatzen, tratatzen edo prebenitzen duenik.",
      },
      {
        q: "Zenbat balio du aplikazioak?",
        a: "Instalatzea doan da. 13 joko betiko doan dira. Gainerakoak Premium harpidetzan daude, hilero edo urtero ordaintzekoa. Prezioa herrialdearen araberakoa da eta dendan agertzen da (adibidez, AEBetan 5,99 USD hilean edo 21,99 USD urtean).",
      },
      {
        q: "Konturik behar al dut?",
        a: "Ez. Ez dago izena eman beharrik: ireki aplikazioa eta hasi. Joko gehienek internetik gabe funtzionatzen dute; Arenak eta beste funtzio batzuek konexioa behar dute.",
      },
      {
        q: "Aurrerapena sinkronizatzen da iPhone eta Android artean?",
        a: "Oraingoz ez. Brainurak ez du erabiltzaile-konturik; beraz, aurrerapena jokatu duzun gailuan geratzen da. Harpidetzak Apple edo Google bidez erosten dira, eta plataforma batean egindako erosketa ez da automatikoki bestera pasatzen.",
      },
      {
        q: "Norentzat da aplikazioa?",
        a: "Eguneroko garun-entrenamendu laburra nahi duen edonorentzat. Zailtasuna oso errazetik oso zailera doa: hasiberriek zein buru-hausgarrien zaleek aurkituko dute beren maila.",
      },
      {
        q: "Zer da Chrome luzapena?",
        a: "6 joko dituen doako luzapena, lanaldiaren erdian garunari atseden laburra emateko. Instalatu Chrome Web Store dendatik, goiko botoiarekin.",
      },
    ],
  },
  cta: {
    title: "Hasi gaur zure lehen bost minutuko saioa",
    body: "Instalatzea doan da. 13 joko betiko doan.",
    play: "Eskuratu Google Play dendan",
    apple: "Deskargatu App Store dendan",
    chrome: "Gehitu Chrome luzapena",
    help: "Laguntza behar duzu? {link}.",
    helpLink: "Idatzi iezaguzu",
  },
  catalog: {
    title: "Testak, jokoak eta artikuluak",
    lead: "Probatu garun-entrenamendua zuzenean nabigatzailean eta ikusi nola funtzionatzen duen.",
  },
};

// si (27.12.2026): в приложении сингальского нет — «41 язык» без сингальского и честный вопрос в FAQ.
const SI: Landing = {
  meta: {
    title: "Brainura – දිනකට මිනිත්තු 5ක මොළයේ ව්‍යායාම",
    description:
      "දිනකට මිනිත්තු පහකින් මොළය පුහුණු කරන්න: මතකය, අවධානය, සිතීමේ වේගය සහ තර්කනය සඳහා කෙටි ක්‍රීඩා 25ක්. දෛනික සැලැස්ම, අඛණ්ඩ දින, දැන්වීම් නැත.",
  },
  badge: "මොළයට ක්‍රීඩා 25ක් · දැන්වීම් නැත",
  h1: { before: "සෑම දිනකම මොළයට ", nowrap: "මිනිත්තු 5ක", accent: " ව්‍යායාමයක්", after: "" },
  lead:
    "Brainura යනු මතකය, අවධානය, වේගය සහ තර්කනය සඳහා වූ කෙටි ක්‍රීඩා එකතුවකි. තනිව ක්‍රීඩා කරන්න, නැතහොත් මිතුරෙකුට අභියෝග කරන්න. දෛනික සැලැස්ම අනුගමනය කර ඔබේ අඛණ්ඩ දින ගණන වැඩෙන හැටි බලන්න. දැන්වීම් නැත.",
  stores: {
    playTop: "ලබාගන්න",
    playName: "Google Play",
    appleTop: "බාගන්න",
    appleName: "App Store",
    chromeTop: "Chrome වෙත එක් කරන්න",
    chromeName: "Chrome දිගුව",
    note: "ස්ථාපනය නොමිලේ · ක්‍රීඩා 12ක් සැමදා නොමිලේ",
  },
  areas: ["මතකය", "අවධානය", "සිතීමේ වේගය", "තර්කනය", "චිත්තවේගීය බුද්ධිය"],
  screenshots: {
    title: "ක්‍රියා කරන හැටි බලන්න",
    lead: "Android යෙදුම ඇතුළත: දෛනික ව්‍යායාමය, Arena අභියෝග, ක්‍රීඩා ලැයිස්තුව සහ ඔබේ ජයග්‍රහණ.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "ඔබේ දෛනික මිනිත්තු 5 ව්‍යායාමය" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "සෑම හැකියාවකටම ක්‍රීඩාවක්" },
      { src: "/screenshots/en/3_arena.jpg", caption: "මිතුරන් සමඟ සජීවී තරග" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP එකතු කර ජයග්‍රහණ විවෘත කරන්න" },
    ],
  },
  features: {
    title: "ඇතුළේ",
    accent: "ඇති දේ",
    lead:
      "සංජානන මනෝවිද්‍යාවේ සම්භාව්‍ය කාර්යයන් මත ගොඩනැඟූ කෙටි ක්‍රීඩා, ඒවා පුහුණු කරන හැකියාව අනුව වෙන් කර ඇත: මතකය, අවධානය, සිතීමේ වේගය, තර්කනය සහ චිත්තවේගීය බුද්ධිය.",
    items: [
      {
        icon: "brain",
        title: "මොළයට ක්‍රීඩා 25ක්",
        body:
          "Stroop පරීක්ෂණය, Schulte වගු, මතක කොටු, සුඩෝකු, වචන කණ්ඩායම්, මනෝභාවය සහ තවත් බොහෝ ක්‍රීඩා. සෑම එකක්ම මතකය, අවධානය, වේගය, තර්කනය හෝ චිත්තවේගීය බුද්ධිය පුහුණු කරයි. 12ක් සැමදා නොමිලේ, ඉතිරිය Premium.",
      },
      {
        icon: "timer",
        title: "මිනිත්තු පහක දෛනික සැලැස්ම",
        body: "කෙටි සැසි, දෛනික වැඩසටහනක් සහ ඔබම පාලනය කරන සිහිකැඳවීම්. මුළු සවස වැය නොකර අඛණ්ඩ දින ගණන වැඩි කරගන්න.",
      },
      {
        icon: "users",
        title: "මිතුරන් සමඟ තරග කරන්න",
        body:
          "දෛනික Arena අභියෝගයේදී සැමට ලැබෙන්නේ එකම පුවරුවයි. සජීවී තරගවලදී මිතුරෙකු සමඟ එකට එක තරග කළ හැකිය. Android හි පමණි.",
      },
      {
        icon: "target",
        title: "ඔබට ගැළපෙන අපහසුතාව",
        body:
          "බොහෝ ක්‍රීඩාවල මට්ටම් 80ක් දක්වා ඇත. හොඳින් ක්‍රීඩා කළොත් මට්ටම ඉහළ යයි, අමාරු වුණොත් පහළ බසියි: උනන්දුව රැකෙන තරම් අපහසුයි, ඒත් කිසිදා බිත්තියක් නොවේ.",
      },
      {
        icon: "trophy",
        title: "අඛණ්ඩ දින, XP සහ ජයග්‍රහණ",
        body: "ජයග්‍රහණ 100කට වැඩි ගණනක්, අඛණ්ඩ දින සහ XP නිසා ඔබේ නොකඩවා පුහුණුව ඇසට පෙනෙන දෙයක් වේ.",
      },
      {
        icon: "shield",
        title: "දැන්වීම් නැත, භාෂා 41ක්",
        body:
          "ක්‍රීඩා අතර දැන්වීම් නැත. යෙදුම භාෂා 41කින් ඇත: ඉංග්‍රීසි සහ ස්පාඤ්ඤ සිට හින්දි සහ තායි දක්වා.",
      },
    ],
  },
  faq: {
    title: "ඔබට ඇති විය හැකි ප්‍රශ්න",
    lead: "කෙටි පිළිතුරු. යමක් තවමත් අපැහැදිලි නම්, වැඩි විස්තර {support} ඇත.",
    supportLink: "සහාය පිටුවේ",
    items: [
      {
        q: "කොපමණ වේලාවක් යනවාද?",
        a: "එක් සැසියකට මිනිත්තු පහක් පමණ: ඕනෑම ක්‍රීඩාවක් තෝරන්න, නැතහොත් දෛනික සැලැස්ම අනුගමනය කරන්න. කැමති නම් තවත් ක්‍රීඩා කළ හැකිය.",
      },
      {
        q: "මෙය ඇත්තටම විද්‍යාව මත පදනම් වූවක්ද?",
        a: "ක්‍රීඩා ගොඩනඟා ඇත්තේ සංජානන මනෝවිද්‍යාවේ සම්භාව්‍ය කාර්යයන් මතය: Stroop පරීක්ෂණය, Schulte වගු, ප්‍රතික්‍රියා කාලය සහ ක්‍රියාකාරී මතකයේ අභ්‍යාස. Brainura යනු පුහුණුව සහ විනෝදය සඳහා වූ යෙදුමකි, වෛද්‍ය උපකරණයක් නොවේ. එය කිසිදු රෝගයක් හඳුනාගන්නා, සුව කරන හෝ වළක්වන බවක් අපි නොකියමු.",
      },
      {
        q: "මිල කීයද?",
        a: "ස්ථාපනය නොමිලේ, ක්‍රීඩා 12ක් සැමදා නොමිලේ. ඉතිරි ක්‍රීඩා Premium, එනම් දායකත්වයකි. Android හි එය මාසික හෝ වාර්ෂිකය: ඇමෙරිකා එක්සත් ජනපදයේ මසකට $5.99 හෝ වසරකට $21.99, මිල රට අනුව වෙනස් වේ. iPhone යෙදුම දැනට නොමිලේ.",
      },
      {
        q: "ගිණුමක් අවශ්‍යද?",
        a: "නැත. ලියාපදිංචියක් නැත: යෙදුම විවෘත කර ක්‍රීඩා කරන්න. බොහෝ ක්‍රීඩා අන්තර්ජාලය නැතිව ක්‍රියා කරයි. Arena සහ තවත් විශේෂාංග කිහිපයකට සම්බන්ධතාවක් අවශ්‍යය.",
      },
      {
        q: "යෙදුම සිංහලෙන් තිබේද?",
        a: "තවම නැත. වෙබ් අඩවිය සිංහලෙන් තිබුණත්, සිංහල දුරකථනයක යෙදුම දැනට විවෘත වන්නේ ඉංග්‍රීසියෙනි.",
      },
      {
        q: "iPhone සහ Android අතර ප්‍රගතිය සමමුහුර්ත වනවාද?",
        a: "තවම නැත. Brainura යෙදුමේ ගිණුම් නැති නිසා, ප්‍රගතිය පවතින්නේ ඔබ ක්‍රීඩා කළ උපාංගයේය. දායකත්ව මිලදී ගන්නේ Apple හෝ Google හරහා බැවින්, එක් පද්ධතියක මිලදී ගැනීමක් අනෙකට ස්වයංක්‍රීයව මාරු නොවේ.",
      },
      {
        q: "මෙය කා සඳහාද?",
        a: "දිනපතා මිනිත්තු කිහිපයක මානසික ව්‍යායාමයක් අවශ්‍ය ඕනෑම කෙනෙකුට. අපහසුතාව ඉතා පහසු සිට ඉතා අපහසු දක්වා විහිදේ. එබැවින් ආධුනිකයන්ටත්, ප්‍රහේලිකා ලෝලීන්ටත් ගැළපෙන මට්ටමක් ඇත.",
      },
      {
        q: "Chrome දිගුව යනු කුමක්ද?",
        a: "වැඩ අතරතුර කෙටි විවේකයක් සඳහා ක්‍රීඩා 6ක් සහිත නොමිලේ දිගුවකි. ඉහත බොත්තමෙන් Chrome Web Store වෙතින් එය ලබාගන්න.",
      },
    ],
  },
  cta: {
    title: "ඔබේ පළමු මිනිත්තු 5 සැසිය අදම අරඹන්න",
    body: "ස්ථාපනය නොමිලේ. ක්‍රීඩා 12ක් සැමදා නොමිලේ.",
    play: "Google Play වෙතින් ලබාගන්න",
    apple: "App Store වෙතින් බාගන්න",
    chrome: "Chrome දිගුව එක් කරන්න",
    help: "උදව් අවශ්‍යද? {link}.",
    helpLink: "සහාය අමතන්න",
  },
  catalog: { title: "පරීක්ෂණ, ක්‍රීඩා සහ ලිපි", lead: "" },
};

// am: 27.12.2026 — амхарский. Лендинг — описание продукта, не SEO-страница. Обращение «እርስዎ», кавычки «…».
// ⚠️ В приложении амхарского ещё нет: «25 ጨዋታዎች» — нижняя граница (сейчас человек получит английский интерфейс и 28 игр,
// после локализации — не меньше 25), в FAQ прямо сказано про английский интерфейс. При выходе `am` в приложении — убрать этот
// вопрос и `store.note` в ui.ts (STATUS_am.md). Скриншоты английские: набора `am` нет.
const AM: Landing = {
  meta: {
    title: "Brainura – በቀን 5 ደቂቃ አእምሮዎን ያሠልጥኑ",
    description:
      "በቀን አምስት ደቂቃ አእምሮዎን ያሠልጥኑ፦ ለማስታወስ፣ ለትኩረት፣ ለአስተሳሰብ ፍጥነት እና ለአመክንዮ 25 አጫጭር የአእምሮ ጨዋታዎች። ዕለታዊ ዕቅድ፣ ተከታታይ ቀናት፣ ያለ ማስታወቂያ።",
  },
  badge: "25 የአእምሮ ጨዋታዎች · ያለ ማስታወቂያ",
  h1: { before: "አእምሮዎን በቀን ", nowrap: "5 ደቂቃ", accent: " ያሠልጥኑ", after: "።" },
  lead:
    "Brainura ማስታወስን፣ ትኩረትን፣ ፍጥነትን እና አመክንዮን የሚያለማምዱ አጫጭር የአእምሮ ጨዋታዎች ስብስብ ነው። ብቻዎን ይጫወቱ ወይም ጓደኞችዎን ይፈትኑ፣ ዕለታዊ ዕቅዱን ይከተሉ እና ተከታታይ ቀናትዎ ሲያድጉ ይመልከቱ። ማስታወቂያ የለም።",
  stores: {
    playTop: "መተግበሪያውን ያግኙ",
    playName: "Google Play",
    appleTop: "መተግበሪያውን ያውርዱ",
    appleName: "App Store",
    chromeTop: "ወደ Chrome ያክሉ",
    chromeName: "የChrome ቅጥያ",
    note: "በነፃ ይጫናል · 12 ጨዋታዎች ሁልጊዜ ነፃ ናቸው",
  },
  areas: ["ማስታወስ", "ትኩረት", "የአስተሳሰብ ፍጥነት", "አመክንዮ", "ስሜታዊ ብልህነት"],
  screenshots: {
    title: "ይህን ይመስላል",
    lead: "ከAndroid መተግበሪያው የተወሰዱ ምስሎች፦ ዕለታዊ ልምምድ፣ Arena፣ የጨዋታዎች ስብስብ እና ሽልማቶች።",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "የ5 ደቂቃ ዕለታዊ ልምምድ" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "ለእያንዳንዱ ችሎታ የሚሆን ጨዋታ" },
      { src: "/screenshots/en/3_arena.jpg", caption: "ከጓደኞች ጋር ቀጥታ ውድድር" },
      { src: "/screenshots/en/4_reward.jpg", caption: "XP ይሰብስቡ፣ ስኬቶችን ይክፈቱ" },
    ],
  },
  features: {
    title: "በመተግበሪያው ውስጥ",
    accent: "የሚያገኙት",
    lead:
      "በታወቁ የሥነ ልቦና ሙከራዎች ላይ የተመሠረቱ አጫጭር ጨዋታዎች፣ በሚያለማምዱት ችሎታ ተከፋፍለው፦ ማስታወስ፣ ትኩረት፣ የአስተሳሰብ ፍጥነት፣ አመክንዮ እና ስሜታዊ ብልህነት።",
    items: [
      {
        icon: "brain",
        title: "25 የአእምሮ ጨዋታዎች",
        body:
          "የStroop ፈተና፣ የSchulte ሰንጠረዥ፣ የአእምሮ ማትሪክስ፣ ሱዶኩ፣ ስሜቱን ይገምቱ እና ሌሎች ብዙ። እያንዳንዱ ጨዋታ ማስታወስን፣ ትኩረትን፣ ፍጥነትን፣ አመክንዮን ወይም ስሜታዊ ብልህነትን ያለማምዳል። 12 ጨዋታዎች ሁልጊዜ ነፃ ናቸው፤ ሌሎቹ የPremium አካል ናቸው።",
      },
      {
        icon: "timer",
        title: "የአምስት ደቂቃ ዕለታዊ ዕቅድ",
        body: "አጫጭር ልምምዶች፣ ለእያንዳንዱ ቀን ዕቅድ እና በመረጡት ሰዓት ማስታወሻ። ምሽትዎን ሳይሠዉ ተከታታይ ቀናትን ይገንቡ።",
      },
      {
        icon: "users",
        title: "ከጓደኞች ጋር ውድድር",
        body:
          "በArena የዕለቱ ፈተና ሁሉም ሰው አንድ ዓይነት ሥራ ይፈታል፤ በቀጥታ ውድድር ደግሞ ከጓደኛዎ ጋር ፊት ለፊት ይጫወታሉ። በAndroid ላይ ይገኛል።",
      },
      {
        icon: "target",
        title: "ከእርስዎ ጋር የሚስተካከል ክብደት",
        body:
          "አብዛኞቹ ጨዋታዎች እስከ 80 ደረጃዎች አሏቸው። ሲሳካልዎት ደረጃው ይጨምራል፣ ሲከብድዎት ይቀንሳል፤ እንዳይሰለች በቂ ፈታኝ፣ ግን መውጫ የሌለው አይደለም።",
      },
      {
        icon: "trophy",
        title: "ተከታታይ ቀናት፣ XP እና ስኬቶች",
        body: "ከ100 በላይ ስኬቶች፣ ተከታታይ ቀናት እና የልምድ ነጥቦች ጽናትዎን በግልጽ ያሳያሉ።",
      },
      {
        icon: "shield",
        title: "ያለ ማስታወቂያ፣ ያለ ምዝገባ",
        body:
          "በጨዋታዎች መካከል ማስታወቂያ የለም፣ መለያ መክፈትም አያስፈልግም። መተግበሪያው ከ40 በላይ በሆኑ ቋንቋዎች ይገኛል፤ አማርኛ ገና አልተካተተም፣ ስለዚህ ለጊዜው በእንግሊዝኛ ይከፈታል።",
      },
    ],
  },
  faq: {
    title: "ተደጋግመው የሚጠየቁ ጥያቄዎች",
    lead: "አጫጭር መልሶች። የእርስዎ ጥያቄ እዚህ ከሌለ {support} ይመልከቱ።",
    supportLink: "የእርዳታ ገጹን",
    items: [
      {
        q: "ምን ያህል ጊዜ ይወስዳል?",
        a: "አንድ ልምምድ አምስት ደቂቃ ገደማ ይወስዳል፦ የወደዱትን ጨዋታ ይምረጡ ወይም ዕለታዊ ዕቅዱን ይከተሉ። ተጨማሪ ጊዜ ካለዎት ረዘም ላለ ጊዜ መጫወት ይችላሉ።",
      },
      {
        q: "መተግበሪያው በአማርኛ ነው?",
        a: "ገና አይደለም። ይህ ድረ ገጽ እና እዚህ ያሉት ፈተናዎች እና ጨዋታዎች በአማርኛ ናቸው፤ መተግበሪያው ግን ለጊዜው በእንግሊዝኛ ይከፈታል። አብዛኞቹ ጨዋታዎች በቁጥሮች፣ በሥዕሎች እና በቅርጾች ስለሚሠሩ ብዙ እንግሊዝኛ አይጠይቁም።",
      },
      {
        q: "በእርግጥ በሳይንስ ላይ የተመሠረተ ነው?",
        a: "ጨዋታዎቹ በታወቁ የሥነ ልቦና ሙከራዎች ላይ የተመሠረቱ ናቸው፦ የStroop ፈተና፣ የSchulte ሰንጠረዥ፣ የምላሽ ፍጥነት እና የሥራ ትውስታ ልምምዶች። Brainura የልምምድ እና የመዝናኛ መተግበሪያ እንጂ የሕክምና መሣሪያ አይደለም፤ ማንኛውንም ሕመም ይመረምራል፣ ያክማል ወይም ይከላከላል አንልም።",
      },
      {
        q: "ዋጋው ስንት ነው?",
        a: "መተግበሪያውን መጫን ነፃ ነው። 12 ጨዋታዎች ሁልጊዜ ነፃ ናቸው። ሌሎቹ በወር ወይም በዓመት የሚከፈል የPremium ምዝገባ አካል ናቸው። ዋጋው ከአገር አገር ይለያያል፣ በመደብሩ ውስጥም ይታያል (ለምሳሌ በአሜሪካ በወር 5.99 ዶላር ወይም በዓመት 21.99 ዶላር)።",
      },
      {
        q: "መለያ መክፈት ያስፈልገኛል?",
        a: "አያስፈልግም። ምዝገባ የለም፦ መተግበሪያውን ይክፈቱ እና ይጀምሩ። አብዛኞቹ ጨዋታዎች ያለ ኢንተርኔት ይሠራሉ፤ Arena እና ጥቂት ሌሎች ክፍሎች ኢንተርኔት ይፈልጋሉ።",
      },
      {
        q: "ውጤቴ በiPhone እና በAndroid መካከል ይመሳሰላል?",
        a: "ለጊዜው አይመሳሰልም። Brainura የተጠቃሚ መለያ ስለሌለው ውጤትዎ በተጫወቱበት መሣሪያ ላይ ይቀመጣል። የደንበኝነት ምዝገባዎች የሚገዙት በApple ወይም በGoogle በኩል ስለሆነ በአንዱ የተገዛው በራሱ ወደ ሌላው አይተላለፍም።",
      },
      {
        q: "መተግበሪያው ለማን ነው?",
        a: "በቀን አጭር የአእምሮ ልምምድ ማድረግ ለሚፈልግ ሁሉ። ክብደቱ ከቀላል እስከ በጣም ከባድ ይደርሳል፤ ጀማሪዎችም ሆኑ እንቆቅልሽ ወዳዶች የሚመጥናቸውን ደረጃ ያገኛሉ።",
      },
      {
        q: "የChrome ቅጥያው ምንድን ነው?",
        a: "በሥራ መካከል ለአጭር የአእምሮ ዕረፍት የሚሆኑ 6 ጨዋታዎች ያሉት ነፃ ቅጥያ ነው። ከላይ ባለው ቁልፍ ከChrome Web Store ይጫኑት።",
      },
    ],
  },
  cta: {
    title: "የመጀመሪያውን የአምስት ደቂቃ ልምምድ ዛሬ ይጀምሩ",
    body: "በነፃ ይጫናል። 12 ጨዋታዎች ሁልጊዜ ነፃ ናቸው።",
    play: "ከGoogle Play ያግኙ",
    apple: "ከApp Store ያውርዱ",
    chrome: "የChrome ቅጥያውን ያክሉ",
    help: "እርዳታ ይፈልጋሉ? {link}።",
    helpLink: "ያግኙን",
  },
  catalog: {
    title: "ፈተናዎች፣ ጨዋታዎች እና ጽሑፎች",
    lead: "የአእምሮ ልምምድን በቀጥታ በአሳሽዎ ይሞክሩ።",
  },
};

// isiZulu (zu.brainura.app), 27.12.2026. Языка zu в приложении нет: «izilimi ezingu-41» — без зулу в перечне, и об этом честно
// сказано в FAQ (убрать вопрос, когда zu появится в приложении). 28 игр, 13 бесплатных. Скриншоты английские.
const ZU: Landing = {
  meta: {
    title: "Brainura — ukuqeqesha ubuchopho imizuzu engu-5 ngosuku",
    description:
      "Qeqesha ubuchopho bakho imizuzu engu-5 ngosuku: imidlalo emifushane engu-28 yenkumbulo, ukunaka, isivinini nokucabanga. Uhlelo lwansuku zonke, azikho izikhangiso.",
  },
  badge: "Imidlalo yobuchopho engu-28 · Azikho izikhangiso",
  h1: { before: "Qeqesha ubuchopho bakho ", nowrap: "imizuzu engu-5", accent: " ngosuku", after: "." },
  lead:
    "I-Brainura iyiqoqo lemidlalo emifushane yobuchopho yenkumbulo, ukunaka, isivinini nokucabanga. Dlala wedwa noma uphonsele abangani inselelo, landela uhlelo lwansuku zonke ubone izinsuku zakho ezilandelanayo zikhula. Azikho izikhangiso.",
  stores: {
    playTop: "Ithole ku",
    playName: "Google Play",
    appleTop: "Yilande ku",
    appleName: "App Store",
    chromeTop: "Engeza ku-Chrome",
    chromeName: "Isandiso se-Chrome",
    note: "Ukufaka kumahhala · imidlalo engu-13 imahhala futhi izohlala imahhala",
  },
  areas: ["Inkumbulo", "Ukunaka", "Isivinini sokucabanga", "Ukucabanga ngokuhluzeka", "Ukuqonda imizwa"],
  screenshots: {
    title: "Ibukeka kanjani",
    lead: "Bheka ngaphakathi kohlelo lokusebenza lwe-Android: umqeqesho wosuku, i-Arena, ikhathalogi yemidlalo nemiklomelo.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Umqeqesho wakho wansuku zonke wemizuzu engu-5" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "Imidlalo engu-28, yekhono ngalinye" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Qhudelana nabangani bukhoma" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Thola i-XP, uvule impumelelo" },
    ],
  },
  features: {
    title: "Yini",
    accent: "ngaphakathi",
    lead:
      "Imidlalo emifushane esekelwe emisebenzini eyaziwayo yesayensi yengqondo, ihlelwe ngekhono eliqeqeshayo: inkumbulo, ukunaka, isivinini sokucabanga, ukucabanga ngokuhluzeka nokuqonda imizwa.",
    items: [
      {
        icon: "brain",
        title: "Imidlalo yobuchopho engu-28",
        body:
          "Uvivinyo lwe-Stroop, amathebula e-Schulte, i-Mind Matrix, i-Sudoku, ama-anagram, “Qagela Umuzwa” neminye. Umdlalo ngamunye uqeqesha inkumbulo, ukunaka, isivinini, ukucabanga noma ukuqonda imizwa. Engu-13 imahhala futhi izohlala imahhala; eminye iyi-Premium.",
      },
      {
        icon: "timer",
        title: "Uhlelo lwansuku zonke, imizuzu emihlanu",
        body: "Izikhathi ezimfushane, uhlelo lwansuku zonke nezikhumbuzi ngesikhathi osikhethayo. Yakha uchungechunge lwezinsuku ngaphandle kokulahlekelwa ukuhlwa kwakho.",
      },
      {
        icon: "users",
        title: "Qhudelana nabangani",
        body:
          "Enseleleni yosuku ye-Arena wonke umuntu uxazulula ibhodi efanayo, kanti emqhudelwaneni obukhoma uncintisana nomngani ubuso nobuso. Kutholakala ku-Android.",
      },
      {
        icon: "target",
        title: "Ubunzima obuzivumelanisa nawe",
        body:
          "Imidlalo eminingi inamaleveli afinyelela kwangu-80. Uma wenza kahle ileveli iyakhuphuka, uma kunzima iyehla: kunzima ngokwanele ukuthi kube mnandi, kodwa akukudikibalisi.",
      },
      {
        icon: "trophy",
        title: "Izinsuku ezilandelanayo, i-XP nempumelelo",
        body: "Impumelelo engaphezu kwengu-100, izinsuku ezilandelanayo namaphuzu e-XP kukubonisa ukuthi uzinikele kangakanani.",
      },
      {
        icon: "shield",
        title: "Azikho izikhangiso, izilimi ezingu-41",
        body:
          "Azikho izikhangiso phakathi kwemidlalo. Uhlelo lokusebenza lutholakala ngezilimi ezingu-41, kusukela esiNgisini naseSpanishini kuya esiFinnishini, esiHindini nasesiThayini.",
      },
    ],
  },
  faq: {
    title: "Imibuzo evame ukubuzwa",
    lead: "Izimpendulo ezimfushane. Uma kukhona okungacacile, bheka {support}.",
    supportLink: "ikhasi losizo",
    items: [
      {
        q: "Kuthatha isikhathi esingakanani?",
        a: "Isikhathi esisodwa sokudlala sithatha cishe imizuzu emihlanu: khetha noma yimuphi umdlalo noma ulandele uhlelo lwansuku zonke. Dlala isikhathi eside uma uthanda.",
      },
      {
        q: "Ingabe kusekelwe esayensini ngempela?",
        a: "Imidlalo yakhelwe emisebenzini eyaziwayo yesayensi yengqondo: uvivinyo lwe-Stroop, amathebula e-Schulte, isikhathi sokusabela nokuqeqesha inkumbulo yokusebenza. I-Brainura iwuhlelo lokuzijwayeza nokuzijabulisa, ayilona ithuluzi lezokwelapha; asisho ukuthi ixilonga, yelapha noma ivimbela noma yisiphi isifo.",
      },
      {
        q: "Ibiza malini?",
        a: "Ukufaka kumahhala. Imidlalo engu-13 imahhala futhi izohlala imahhala. Eminye iyi-Premium, okubhaliselwe kwenyanga noma konyaka ku-Android. Amanani ahlukile ezweni ngalinye futhi aboniswa esitolo (isibonelo, e-US ngu-$5.99 ngenyanga noma u-$21.99 ngonyaka). Uhlelo lokusebenza lwe-iPhone lumahhala okwamanje.",
      },
      {
        q: "Ngidinga i-akhawunti?",
        a: "Cha. Akukho ukubhalisa: vula uhlelo lokusebenza udlale. Imidlalo eminingi isebenza ngaphandle kwe-inthanethi; i-Arena nezinye izici zidinga i-inthanethi.",
      },
      {
        q: "Ingabe uhlelo lokusebenza lukhona ngesiZulu?",
        a: "Okwamanje cha: luvuleka ngesiNgisi noma ngolunye ulimi olukhethile. Imidlalo eminingi isebenzisa izinombolo, imibala nezithombe, kanti kule webhusayithi uthola imithetho, amacebiso nezivivinyo ngesiZulu.",
      },
      {
        q: "Inqubekelaphambili iyavumelaniswa phakathi kwe-iPhone ne-Android?",
        a: "Okwamanje cha. I-Brainura ayinawo ama-akhawunti, ngakho inqubekelaphambili ihlala kudivayisi odlale kuyo. Okubhaliselwe kuthengwa nge-Apple noma nge-Google, ngakho akudluleli ngokuzenzakalela kwenye inkundla.",
      },
      {
        q: "Yenzelwe bani?",
        a: "Noma ubani ofuna umqeqesho omfushane wengqondo wansuku zonke. Ubunzima busukela kokulula buye kokunzima kakhulu: abaqalayo nabathandi bamaphazili bonke bathola ileveli yabo.",
      },
      {
        q: "Siyini isandiso se-Chrome?",
        a: "Isandiso samahhala esinemidlalo engu-6 sokuphumuza ubuchopho isikhashana ngenkathi usebenza. Sithole ku-Chrome Web Store ngenkinobho engenhla.",
      },
    ],
  },
  cta: {
    title: "Qala isikhathi sakho sokuqala semizuzu emihlanu namuhla",
    body: "Ukufaka kumahhala. Imidlalo engu-13 imahhala futhi izohlala imahhala.",
    play: "Ithole ku-Google Play",
    apple: "Yilande ku-App Store",
    chrome: "Engeza isandiso se-Chrome",
    help: "Udinga usizo? {link}.",
    helpLink: "Sibhalele",
  },
  catalog: {
    title: "Izivivinyo, imidlalo nezindatshana",
    lead: "Zama ukuqeqesha ubuchopho khona kusiphequluli sakho ubone ukuthi kusebenza kanjani.",
  },
};

// ລາວ (27.12.2026): 25 игр (гейт абугиды, как у th/km), 12 бесплатных навсегда. 🔒 Лаосского в приложении ещё нет:
// «41 ພາສາ» — без лаосского в перечне; после запуска lo — дописать. Скриншоты английские (public/screenshots/lo нет).
const LO: Landing = {
  meta: {
    title: "Brainura – ຝຶກສະໝອງມື້ລະ 5 ນາທີ",
    description:
      "ຝຶກສະໝອງມື້ລະຫ້ານາທີດ້ວຍ 25 ເກມສັ້ນໆ: ຄວາມຈຳ, ສະມາທິ, ຄວາມໄວໃນການຄິດ ແລະ ເຫດຜົນ. ມີແຜນປະຈຳວັນ, ສະຖິຕິມື້ຕໍ່ເນື່ອງ ແລະ ບໍ່ມີໂຄສະນາ.",
  },
  badge: "25 ເກມຝຶກສະໝອງ · ບໍ່ມີໂຄສະນາ",
  h1: { before: "ຝຶກສະໝອງ ", nowrap: "5 ນາທີ", accent: " ທຸກມື້", after: "" },
  lead:
    "Brainura ແມ່ນຊຸດເກມຝຶກສະໝອງສັ້ນໆສຳລັບຄວາມຈຳ, ສະມາທິ, ຄວາມໄວ ແລະ ເຫດຜົນ. ຫຼິ້ນຄົນດຽວ ຫຼື ທ້າໝູ່, ເຮັດຕາມແຜນປະຈຳວັນ ແລ້ວເບິ່ງສະຖິຕິມື້ຕໍ່ເນື່ອງຂອງທ່ານເພີ່ມຂຶ້ນ. ບໍ່ມີໂຄສະນາ.",
  stores: {
    playTop: "ດາວໂຫຼດໃນ",
    playName: "Google Play",
    appleTop: "ດາວໂຫຼດໃນ",
    appleName: "App Store",
    chromeTop: "ເພີ່ມໃສ່ Chrome",
    chromeName: "ສ່ວນຂະຫຍາຍ Chrome",
    note: "ຕິດຕັ້ງຟຣີ · 12 ເກມຟຣີຕະຫຼອດໄປ",
  },
  areas: ["ຄວາມຈຳ", "ສະມາທິ", "ຄວາມໄວໃນການຄິດ", "ເຫດຜົນ", "ຄວາມສະຫຼາດທາງອາລົມ"],
  screenshots: {
    title: "ເບິ່ງການໃຊ້ງານຈິງ",
    lead: "ພາຍໃນແອັບ Android: ການຝຶກປະຈຳວັນ, ອາຣີນາ, ລາຍການເກມ ແລະ ລາງວັນຂອງທ່ານ.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "ການຝຶກປະຈຳວັນ 5 ນາທີ" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "ມີເກມສຳລັບທຸກທັກສະ" },
      { src: "/screenshots/en/3_arena.jpg", caption: "ແຂ່ງສົດກັບໝູ່" },
      { src: "/screenshots/en/4_reward.jpg", caption: "ສະສົມ XP, ປົດລັອກຄວາມສຳເລັດ" },
    ],
  },
  features: {
    title: "ມີຫຍັງ",
    accent: "ຢູ່ຂ້າງໃນ",
    lead:
      "ເກມສັ້ນໆທີ່ສ້າງຈາກວຽກຄລາສສິກຂອງຈິດຕະວິທະຍາ ຈັດຕາມທັກສະທີ່ຝຶກ: ຄວາມຈຳ, ສະມາທິ, ຄວາມໄວໃນການຄິດ, ເຫດຜົນ ແລະ ຄວາມສະຫຼາດທາງອາລົມ.",
    items: [
      {
        icon: "brain",
        title: "25 ເກມຝຶກສະໝອງ",
        body:
          "ແບບທົດສອບ Stroop, ຕາຕະລາງ Schulte, ຕາຕະລາງຄວາມຈຳ, Sudoku, ຈັດກຸ່ມຄຳ, ອ່ານອາລົມ ແລະ ອີກຫຼາຍ. ແຕ່ລະເກມຝຶກຄວາມຈຳ, ສະມາທິ, ຄວາມໄວ, ເຫດຜົນ ຫຼື ຄວາມສະຫຼາດທາງອາລົມ. 12 ເກມຟຣີຕະຫຼອດໄປ, ທີ່ເຫຼືອເປັນ Premium.",
      },
      {
        icon: "timer",
        title: "ແຜນປະຈຳວັນຫ້ານາທີ",
        body: "ຮອບສັ້ນໆ, ໂປຣແກຣມປະຈຳວັນ ແລະ ການແຈ້ງເຕືອນໃນເວລາທີ່ທ່ານເລືອກ. ສ້າງສະຖິຕິມື້ຕໍ່ເນື່ອງໄດ້ໂດຍບໍ່ຕ້ອງເສຍເວລາທັງແລງ.",
      },
      {
        icon: "users",
        title: "ແຂ່ງກັບໝູ່",
        body:
          "ໃນພາລະກິດປະຈຳວັນຂອງອາຣີນາ ທຸກຄົນຫຼິ້ນກະດານດຽວກັນ ແລະ ການແຂ່ງສົດໃຫ້ທ່ານປະລອງກັບໝູ່ແບບໜຶ່ງຕໍ່ໜຶ່ງ. ໃຊ້ໄດ້ໃນ Android.",
      },
      {
        icon: "target",
        title: "ຄວາມຍາກທີ່ປັບຕາມທ່ານ",
        body:
          "ເກມສ່ວນຫຼາຍມີເຖິງ 80 ລະດັບ. ຫຼິ້ນໄດ້ດີ ລະດັບຈະຍາກຂຶ້ນ, ຖ້າເລີ່ມຕິດຂັດກໍຈະງ່າຍລົງ: ຍາກພໍໃຫ້ມ່ວນ ແຕ່ບໍ່ຍາກຈົນທໍ້.",
      },
      {
        icon: "trophy",
        title: "ມື້ຕໍ່ເນື່ອງ, XP ແລະ ຄວາມສຳເລັດ",
        body: "ຄວາມສຳເລັດກວ່າ 100 ລາຍການ, ສະຖິຕິມື້ຕໍ່ເນື່ອງ ແລະ XP ເຮັດໃຫ້ຄວາມສະໝ່ຳສະເໝີຂອງທ່ານເປັນສິ່ງທີ່ເຫັນໄດ້ແທ້.",
      },
      {
        icon: "shield",
        title: "ບໍ່ມີໂຄສະນາ, 41 ພາສາ",
        body:
          "ບໍ່ມີໂຄສະນາຂັ້ນລະຫວ່າງເກມ. ແອັບມີໃຫ້ເລືອກ 41 ພາສາ ຕັ້ງແຕ່ອັງກິດ, ໄທ ແລະ ຫວຽດນາມ ໄປຈົນເຖິງຟິນແລນ ແລະ ຍີ່ປຸ່ນ.",
      },
    ],
  },
  faq: {
    title: "ຄຳຖາມທີ່ທ່ານອາດສົງໄສ",
    lead: "ຄຳຕອບສັ້ນໆ. ຖ້າຍັງມີຫຍັງບໍ່ຊັດເຈນ ເບິ່ງເພີ່ມເຕີມໄດ້ທີ່{support}.",
    supportLink: "ໜ້າຊ່ວຍເຫຼືອ",
    items: [
      {
        q: "ຕ້ອງໃຊ້ເວລາເທົ່າໃດ?",
        a: "ໜຶ່ງຮອບໃຊ້ເວລາປະມານຫ້ານາທີ: ເລືອກເກມໃດກໍໄດ້ ຫຼື ເຮັດຕາມແຜນປະຈຳວັນ. ຢາກຫຼິ້ນຕໍ່ກໍຫຼິ້ນໄດ້ເລີຍ.",
      },
      {
        q: "ມີພື້ນຖານຈາກວິທະຍາສາດແທ້ບໍ່?",
        a: "ເກມສ້າງຈາກວຽກຄລາສສິກຂອງຈິດຕະວິທະຍາ ເຊັ່ນ ແບບທົດສອບ Stroop, ຕາຕະລາງ Schulte, ແບບຝຶກເວລາຕອບສະໜອງ ແລະ ຄວາມຈຳໃຊ້ງານ. Brainura ເປັນແອັບສຳລັບຝຶກ ແລະ ຄວາມບັນເທີງ ບໍ່ແມ່ນອຸປະກອນທາງການແພດ: ພວກເຮົາບໍ່ອ້າງວ່າແອັບຊ່ວຍວິນິດໄສ, ປິ່ນປົວ ຫຼື ປ້ອງກັນພະຍາດໃດໆ.",
      },
      {
        q: "ລາຄາເທົ່າໃດ?",
        a: "ຕິດຕັ້ງຟຣີ ແລະ 12 ເກມຟຣີຕະຫຼອດໄປ. ເກມທີ່ເຫຼືອເປັນ Premium ຄືການສະໝັກໃຊ້: ໃນ Android ມີແບບລາຍເດືອນ ແລະ ລາຍປີ. ລາຄາຕ່າງກັນຕາມປະເທດ ແລະ ສະແດງໃນສະໂຕຣ໌ (ຕົວຢ່າງ ໃນສະຫະລັດ $5.99 ຕໍ່ເດືອນ ຫຼື $21.99 ຕໍ່ປີ). ແອັບ iPhone ຕອນນີ້ໃຊ້ໄດ້ຟຣີ.",
      },
      {
        q: "ຕ້ອງມີບັນຊີບໍ່?",
        a: "ບໍ່ຕ້ອງ. ບໍ່ມີການລົງທະບຽນ: ເປີດແອັບແລ້ວຫຼິ້ນໄດ້ເລີຍ. ເກມສ່ວນຫຼາຍຫຼິ້ນໄດ້ໂດຍບໍ່ມີອິນເຕີເນັດ, ສ່ວນອາຣີນາ ແລະ ບາງຄຸນສົມບັດຕ້ອງເຊື່ອມຕໍ່.",
      },
      {
        q: "ຄວາມຄືບໜ້າຊິງກັນລະຫວ່າງ iPhone ກັບ Android ບໍ່?",
        a: "ຍັງບໍ່ໄດ້. Brainura ບໍ່ມີບັນຊີຜູ້ໃຊ້ ຄວາມຄືບໜ້າຈຶ່ງຢູ່ໃນອຸປະກອນທີ່ທ່ານຫຼິ້ນ. ການສະໝັກໃຊ້ຊື້ຜ່ານ Apple ຫຼື Google ດັ່ງນັ້ນ ການຊື້ໃນລະບົບໜຶ່ງຈະບໍ່ຍ້າຍໄປອີກລະບົບໂດຍອັດຕະໂນມັດ.",
      },
      {
        q: "ເໝາະກັບໃຜ?",
        a: "ທຸກຄົນທີ່ຢາກຝຶກສະໝອງສັ້ນໆທຸກມື້. ຄວາມຍາກມີຕັ້ງແຕ່ງ່າຍໄປຈົນເຖິງຍາກຫຼາຍ ທັງມືໃໝ່ ແລະ ຄົນມັກປິດສະໜາຈຶ່ງຊອກຫາລະດັບທີ່ເໝາະກັບຕົນເອງໄດ້.",
      },
      {
        q: "ສ່ວນຂະຫຍາຍ Chrome ແມ່ນຫຍັງ?",
        a: "ສ່ວນຂະຫຍາຍຟຣີທີ່ມີ 6 ເກມ ໄວ້ພັກສະໝອງສັ້ນໆລະຫວ່າງເຮັດວຽກ. ຕິດຕັ້ງຈາກ Chrome Web Store ຜ່ານປຸ່ມຂ້າງເທິງ.",
      },
    ],
  },
  cta: {
    title: "ເລີ່ມຝຶກ 5 ນາທີທຳອິດຂອງທ່ານມື້ນີ້",
    body: "ຕິດຕັ້ງຟຣີ. 12 ເກມຟຣີຕະຫຼອດໄປ.",
    play: "ດາວໂຫຼດໃນ Google Play",
    apple: "ດາວໂຫຼດໃນ App Store",
    chrome: "ເພີ່ມສ່ວນຂະຫຍາຍ Chrome",
    help: "ຕ້ອງການຄວາມຊ່ວຍເຫຼືອ? {link}.",
    helpLink: "ຕິດຕໍ່ພວກເຮົາ",
  },
  catalog: { title: "ແບບທົດສອບ, ເກມ ແລະ ບົດຄວາມ", lead: "ລອງຝຶກສະໝອງໃນບຣາວເຊີໄດ້ທັນທີ ແລ້ວເບິ່ງວ່າເປັນແນວໃດ." },
};

// rm: 27.12.2026 — 28 gieus, 13 gratuits (sco en las autras linguas). Скриншоты английские: в приложении rm ещё нет, и лендинг
// говорит об этом прямо (карточка «linguas» и FAQ). Когда локаль появится — убрать оба места (STATUS_rm.md).
const RM: Landing = {
  meta: {
    title: "Brainura – Trenescha tes tscharvè 5 minutas per di",
    description:
      "Trenescha tes tscharvè tschintg minutas per di: 28 curts gieus per memoria, concentraziun, sveltezza e logica, cun in plan per mintga di e senza reclama.",
  },
  badge: "28 gieus dal tscharvè · Senza reclama",
  h1: { before: "Trenescha tes tscharvè ", nowrap: "5 minutas", accent: " per di", after: "." },
  lead:
    "Brainura è ina collecziun da curts gieus che treneschan memoria, concentraziun, sveltezza e logica. Gioga sulet u sfida tias amias e tes amis, suonda il plan per mintga di e guarda co che tia seria crescha. Senza reclama.",
  stores: {
    playTop: "Telechargiar sin",
    playName: "Google Play",
    appleTop: "Telechargiar sin",
    appleName: "App Store",
    chromeTop: "Agiuntar a Chrome",
    chromeName: "Extensiun da Chrome",
    note: "Installaziun gratuita · 13 gieus èn e restan gratuits",
  },
  areas: ["Memoria", "Concentraziun", "Sveltezza", "Logica", "Intelligenza emoziunala"],
  screenshots: {
    title: "Uschia vesa ella ora",
    lead: "In'egliada en l'app per Android (qua per englais): trenament da mintga di, l'Arena, la collecziun da gieus e las recumpensas.",
    shots: [
      { src: "/screenshots/en/1_hero.jpg", caption: "Trenament da mintga di en 5 minutas" },
      { src: "/screenshots/en/2_catalog.jpg", caption: "28 gieus per differentas abilitads" },
      { src: "/screenshots/en/3_arena.jpg", caption: "Duels directs cun amias ed amis" },
      { src: "/screenshots/en/4_reward.jpg", caption: "Rimna XP e serra si success" },
    ],
  },
  features: {
    title: "Quai chattas ti",
    accent: "en l'app",
    lead:
      "Curts gieus che sa basan sin incumbensas classicas da la psicologia cognitiva, ordinads tenor l'abilitad ch'els treneschan: memoria, concentraziun, sveltezza, logica ed intelligenza emoziunala.",
    items: [
      {
        icon: "brain",
        title: "28 gieus dal tscharvè",
        body:
          "Test da Stroop, tabellas da Schulte, sudoku, anagrams, pèrs da chartas, emoziuns e bler dapli. Mintga gieu trenescha memoria, concentraziun, sveltezza, logica u intelligenza emoziunala. 13 gieus èn e restan gratuits; ils auters fan part da Premium.",
      },
      {
        icon: "timer",
        title: "In plan per mintga di en tschintg minutas",
        body: "Curtas sessiuns, in plan per mintga di e regurdientschas, cura che ti vuls. Construescha ina seria da dis, senza sacrifitgar la saira.",
      },
      {
        icon: "users",
        title: "Duels cun amias ed amis",
        body:
          "En la sfida dal di en l'Arena schlian tuts la medema incumbensa; en in duel direct giogas ti immediat cunter in'amia u in ami. Disponibel sin Android.",
      },
      {
        icon: "target",
        title: "Difficultad che s'adatta a tai",
        body:
          "Ils blers gieus han fin 80 nivels. Sch'i va bain, crescha il nivel; sch'i va mal, sa sbassa el: grev avunda per betg esser lungurus, ma senza vias tschorventas.",
      },
      {
        icon: "trophy",
        title: "Serias, XP e success",
        body: "Passa 100 success, serias da dis e puncts d'experientscha mussan tia perseveranza.",
      },
      {
        icon: "shield",
        title: "Senza reclama, en passa 40 linguas",
        body:
          "Nagina reclama tranter ils gieus. L'app datti en passa 40 linguas, tranter auter per tudestg, talian e franzos. In'interfatscha rumantscha n'ha ella anc betg; las engiavineras cun dumbers e maletgs funcziunan en mintga lingua.",
      },
    ],
  },
  faq: {
    title: "Dumondas frequentas",
    lead: "Curtas respostas. Sche la tia manca, guarda sin {support}.",
    supportLink: "la pagina d'agid",
    items: [
      {
        q: "Quant temp dovra quai?",
        a: "Ina sessiun dura var tschintg minutas: tscherna il gieu che ta plascha u suonda il plan dal di. Sche ti has dapli temp, pos ti giugar pli ditg.",
      },
      {
        q: "Datti l'app era per rumantsch?",
        a: "Anc betg: questa pagina è per rumantsch, l'app sezza anc betg. En las preferenzas pos ti tscherner tranter passa 40 linguas, tranter auter tudestg, talian e franzos.",
      },
      {
        q: "È quai propi scientific?",
        a: "Ils gieus sa basan sin incumbensas classicas da la psicologia cognitiva: il test da Stroop, tabellas da Schulte, exercizis per il temp da reacziun e la memoria da lavur. Brainura è in'app per exercitar e sa divertir, betg in instrument medicinal, e nus na pretendain betg ch'ella diagnostitgeschia, tractia u impedeschia ina malsogna.",
      },
      {
        q: "Quant custa l'app?",
        a: "L'installaziun è gratuita. 13 gieus èn e restan gratuits. Ils auters fan part da Premium, in abunament che ti pos far per in mais u per in onn. Il pretsch variescha tenor pajais e vegn mussà en il shop (en ils Stadis Unids per exempel 5.99 USD per mais u 21.99 USD per onn).",
      },
      {
        q: "Hai jau basegn d'in conto?",
        a: "Na. Nagina registraziun: avra l'app e cumenza. Ils blers gieus funcziunan senza internet; l'Arena ed intginas autras funcziuns dovran ina colliaziun.",
      },
      {
        q: "Vegn mes progress sincronisà tranter iPhone ed Android?",
        a: "Anc betg. Brainura n'ha nagins contos d'utilisaders: tes progress resta sin l'apparat, sin il qual ti has giugà. Abunaments vegnan cumprads tras Apple u Google, uschia ch'ina cumpra sin ina plattafurma na vegn betg surpigliada automaticamain sin l'autra.",
      },
      {
        q: "Per tgi è l'app?",
        a: "Per tut quels che vulan in curt trenament dal tscharvè mintga di. La difficultad va da simpel fin fitg grev: principiants e persunas versadas chattan lur nivel.",
      },
      {
        q: "Tge è l'extensiun da Chrome?",
        a: "In'extensiun gratuita cun 6 gieus per curtas pausas a la lavur. Ti l'installeschas or dal Chrome Web Store cun il buttun survart.",
      },
    ],
  },
  cta: {
    title: "Fa oz tia emprima sessiun da tschintg minutas",
    body: "Installaziun gratuita. 13 gieus èn e restan gratuits.",
    play: "Telechargiar sin Google Play",
    apple: "Telechargiar en l'App Store",
    chrome: "Agiuntar l'extensiun da Chrome",
    help: "Dovras agid? {link}.",
    helpLink: "Contactescha nus",
  },
  catalog: {
    title: "Tests, gieus ed artitgels",
    lead: "Emprova il trenament dal tscharvè directamain en il navigatur e guarda co ch'el funcziuna.",
  },
};

export const LANDING: Partial<Record<Locale, Landing>> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL, ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export function landingFor(lang: Locale): Landing | undefined {
  return LANDING[lang];
}
