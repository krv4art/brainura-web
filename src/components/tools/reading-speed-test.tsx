"use client";

// Тест скорости чтения: выбрать текст → Start (текст открывается, таймер идёт) →
// «I'm done» (текст прячется) → 3 вопроса на понимание → слова в минуту + понимание.
// Число слов считается из текста, а не вписано руками. Рекорд сохраняется только
// при понимании не ниже 2 из 3: скорость без понимания — не скорость чтения.
// Быстрее SKIM wpm — уже пролистывание: результат показываем, но в рекорд не пишем.
// Средняя для взрослых (тихое чтение, нон-фикшн) — 238 wpm (Brysbaert, 2019).
//
// 🔒 По языкам (READING ниже): у каждого языка СВОИ тексты (≈ 300 слов нон-фикшна,
// пишутся на языке, не переводятся — число слов и сложность у перевода плывут) и СВОЯ
// норма средней скорости из источника по этому языку. Английские 238 wpm на другой
// язык не переносятся. Для ja/zh/ko/th тест не делается (слова не считаются так же).

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { loadBest, saveBest } from "./storage";
import { countAr } from "@/lib/plural-ar";

interface Question {
  q: string;
  options: string[];
  answer: number;
}
interface Passage {
  key: string;
  label: string;
  title: string;
  paragraphs: string[];
  questions: Question[];
}

const EN_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Honeybees",
    title: "The dance of the honeybee",
    paragraphs: [
      "When a honeybee finds a rich patch of flowers, she does not keep it to herself. Back at the hive, she performs a dance on the vertical wall of the honeycomb that tells her sisters where to fly. The Austrian scientist Karl von Frisch spent decades decoding this behavior, and in 1973 he shared the Nobel Prize in Physiology or Medicine for his work.",
      "For flowers close to the hive, von Frisch described a round dance, in which the forager circles first one way and then the other. It announces that food is nearby without saying much about where. For more distant food, the bee switches to the waggle dance. She runs a short straight line while shaking her body from side to side, then loops back and repeats the run, again and again.",
      "The direction of the straight run carries the direction of the food. A run straight up the comb means “fly toward the sun.” A run tilted forty degrees to the right of vertical means “fly forty degrees to the right of the sun.” The length of the waggle run carries the distance: the longer she waggles, the farther away the flowers are.",
      "Because the sun moves across the sky, the angle of the dance slowly shifts during the day, and the bees adjust for it. The dancer also carries the scent of the flowers she visited, which helps the bees she recruits recognize the right patch when they arrive.",
      "Not every bee follows every dance. Experienced foragers often return to places they already know, and studies suggest that the dance matters most when good flowers are scarce and hard to find. Even so, it remains one of the most remarkable examples of symbolic communication in the animal world.",
    ],
    questions: [
      {
        q: "What does the direction of the waggle run tell other bees?",
        options: ["How far away the food is", "The direction of the food relative to the sun", "How much nectar the flowers have", "How many bees should go"],
        answer: 1,
      },
      {
        q: "How does a dancing bee show that the food is far away?",
        options: ["She dances faster", "She buzzes louder", "Her waggle run lasts longer", "She circles in both directions"],
        answer: 2,
      },
      {
        q: "According to the text, when does the dance matter most?",
        options: ["Early in the morning", "When the hive is new", "When good flowers are scarce and hard to find", "When the sun is directly overhead"],
        answer: 2,
      },
    ],
  },
  {
    key: "lighthouse",
    label: "Lighthouses",
    title: "The lens that lit the coasts",
    paragraphs: [
      "For centuries, lighthouses had a simple problem: their light did not reach far enough. Early lighthouses burned wood or coal in open fires, and later ones used oil lamps with polished metal reflectors behind them. Even with good reflectors, much of the light was wasted, scattered into the sky or absorbed by the metal.",
      "In 1822 the French physicist Augustin-Jean Fresnel proposed a better solution. An ordinary lens big enough to focus a lighthouse lamp would have been enormously thick and heavy, and its glass would have absorbed much of the light passing through it. Fresnel realized that only the curved surface of a lens actually bends the light. So he divided the lens into a series of thin rings, each with the right curve, and arranged them in steps around a small central lens. The result did the work of a huge lens with a fraction of the glass. He added rings of prisms above and below to catch light that would otherwise escape upward or downward.",
      "The first Fresnel lens was installed in 1823 in the Cordouan lighthouse, at the mouth of the Gironde estuary in France. The improvement was dramatic: a single lamp could now send a beam that sailors could see much farther out to sea.",
      "The lenses came in sizes called orders, from the huge first-order lenses used on major coastal lights to small sixth-order lenses for harbors. Many lighthouses rotated their lenses so that each light flashed in its own pattern, which let sailors tell one lighthouse from another at night.",
      "Today most lighthouses use modern electric lights, but Fresnel's stepped design lives on in traffic signals, stage lights, overhead projectors and thin plastic magnifiers.",
    ],
    questions: [
      {
        q: "What was Fresnel's key insight?",
        options: ["Metal reflects better than glass", "Only the curved surface of a lens bends light", "Oil burns brighter than coal", "Lighthouses should be built higher"],
        answer: 1,
      },
      {
        q: "Where was the first Fresnel lens installed?",
        options: ["In a harbor near Paris", "On the coast of England", "In the Cordouan lighthouse in France", "In a lighthouse in Italy"],
        answer: 2,
      },
      {
        q: "Why did many lighthouses rotate their lenses?",
        options: ["To spread heat evenly", "So each light flashed in its own pattern", "To save lamp oil", "To light the harbor and the sea at once"],
        answer: 1,
      },
    ],
  },
  {
    key: "leap",
    label: "Leap years",
    title: "Why we have leap years",
    paragraphs: [
      "A year, in the sense that matters for the seasons, is the time Earth takes to return to the same point in its cycle of seasons, for example from one spring equinox to the next. That takes about 365.2422 days, not a neat 365. The leftover quarter of a day sounds small, but it adds up. A calendar of exactly 365 days drifts against the seasons by about one day every four years, and by about a month in 120 years.",
      "Julius Caesar's calendar, introduced in 46 BC, tackled this with a simple rule: add an extra day every fourth year. That makes the average calendar year 365.25 days long. It is close, but slightly too long, by about 11 minutes a year. Over the centuries those minutes added up as well. By the 1500s the spring equinox was falling around March 11 instead of March 21, and that mattered to the Church, which used the equinox to set the date of Easter.",
      "In 1582 Pope Gregory XIII introduced a corrected calendar. Ten days were removed from that October in one go: in the countries that adopted the change at once, Thursday, October 4 was followed by Friday, October 15. The leap year rule was also fine-tuned. Years divisible by four remain leap years, except century years, which are leap years only if they are divisible by 400. So 1900 was not a leap year, but 2000 was.",
      "This Gregorian calendar averages 365.2425 days a year. It is off by only about 26 seconds a year, which adds up to a single day in roughly 3,000 years. Not every country switched right away: Britain and its colonies waited until 1752, when they had to skip eleven days.",
    ],
    questions: [
      {
        q: "Why does a calendar of exactly 365 days drift against the seasons?",
        options: ["Earth's orbit is slowing down", "The seasonal year is about a quarter of a day longer", "Months have different lengths", "The equinox moves by a week each year"],
        answer: 1,
      },
      {
        q: "Which of these years was not a leap year?",
        options: ["1600", "1900", "2000", "2024"],
        answer: 1,
      },
      {
        q: "Why did the Church care about the drift?",
        options: ["It used the spring equinox to set the date of Easter", "It collected taxes by the calendar", "Christmas was moving into spring", "Farmers asked for a new calendar"],
        answer: 0,
      },
    ],
  },
];

interface Strings {
  chooseText: string;
  text: string;
  bestLabel: string;
  best: (wpm: number) => string;
  intro: (title: string, words: number) => string;
  start: string;
  done: string;
  quizHint: string;
  seeResult: string;
  yourSpeed: string;
  wpm: string;
  summary: (words: number, secs: string) => string;
  understanding: (c: number, n: number) => string;
  average: (n: number) => string;
  verdict: { skim: string; missed: string; slow: string; typical: (lo: number, hi: number) => string; fast: string };
  answer: string;
  another: string;
  again: string;
  note: (skim: number) => string;
}

interface ReadingLocale {
  /** Средняя скорость тихого чтения нон-фикшна на этом языке (источник — в комментарии). */
  average: number;
  /** Обычный диапазон взрослых. */
  typical: [number, number];
  /** Выше — пролистывание: результат не идёт в рекорд. */
  skim: number;
  scaleMax: number;
  passages: Passage[];
  strings: Strings;
}

const EN_STRINGS: Strings = {
  chooseText: "Choose a text",
  text: "Text:",
  bestLabel: "Best:",
  best: (w) => `${w} wpm`,
  intro: (title, words) =>
    `“${title}”, ${words} words. Read at your normal pace, as if you wanted to remember it. Then answer three questions without looking back.`,
  start: "Start reading",
  done: "I’m done reading",
  quizHint: "Without looking back, answer three questions.",
  seeResult: "See my result",
  yourSpeed: "Your reading speed",
  wpm: "wpm",
  summary: (w, secs) => `${w} words in ${secs} s · understanding `,
  understanding: (c, n) => `${c} of ${n}`,
  average: (n) => `average ${n}`,
  verdict: {
    skim: "That is far beyond a normal reading pace, so this was most likely skimming.",
    missed: "You missed some details. A reading speed only counts with understanding, so try again a little slower.",
    slow: "Slower than the typical range. That is perfectly fine for careful reading, and practice on easy texts brings speed up.",
    typical: (lo, hi) => `Right in the typical range for adults, roughly ${lo} to ${hi} words per minute.`,
    fast: "Faster than most adults, with good understanding.",
  },
  answer: "Answer:",
  another: "Try another text",
  again: "Read it again",
  note: (skim) =>
    `The timer runs from “Start reading” to “I’m done reading”. Your best speed is saved on this device when you answer at least two of three questions correctly at a real reading pace (up to ${skim} words per minute; faster than that is skimming).`,
};

// Английский: Brysbaert (2019) — 238 wpm нон-фикшн, обычный диапазон 175–300.
const EN_READING: ReadingLocale = {
  average: 238,
  typical: [175, 300],
  skim: 700,
  scaleMax: 600,
  passages: EN_PASSAGES,
  strings: EN_STRINGS,
};

// Русский: IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2) —
// 184 ± 32 слова/мин, 25 носителей × 10 текстов, возраст 18–35, чтение ВСЛУХ. Это не норма чтения
// про себя: подпись шкалы это прямо говорит. Тексты написаны по-русски (не переведены), ≈ 140 слов.
const RU_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Пчёлы",
    title: "Танец пчелы",
    paragraphs: [
      "Найдя богатую цветами поляну, пчела не оставляет находку себе. Вернувшись в улей, она исполняет на вертикальной стенке сот танец, который показывает сёстрам, куда лететь. Расшифровал его австрийский учёный Карл фон Фриш, за что в 1973 году получил Нобелевскую премию по физиологии и медицине.",
      "Если цветы растут близко, пчела танцует по кругу. Для дальней добычи она переходит к виляющему танцу: пробегает короткую прямую, покачивая брюшком из стороны в сторону, возвращается и повторяет всё снова.",
      "Направление пробежки говорит, где еда. Прямо вверх по сотам означает «лети на солнце», а отклонение на сорок градусов вправо — «лети под сорок градусов вправо от солнца». Длительность виляния показывает расстояние: чем дольше пчела виляет, тем дальше цветы.",
      "Солнце смещается по небу, и пчёлы вносят в направление поправку. Кроме того, танцовщица приносит на себе запах цветов, который помогает узнать нужную поляну.",
    ],
    questions: [
      { q: "О чём сообщает направление виляющей пробежки?", options: ["О том, как далеко еда", "О том, в какой стороне еда относительно солнца", "О том, сколько в цветах нектара", "О том, сколько пчёл должно лететь"], answer: 1 },
      { q: "Как танец показывает, что цветы далеко?", options: ["Пчела танцует быстрее", "Пчела громче жужжит", "Виляющая пробежка длится дольше", "Пчела кружится в обе стороны"], answer: 2 },
      { q: "Что помогает пчёлам узнать нужную поляну, кроме направления?", options: ["Запах цветов на танцовщице", "Цвет её крыльев", "Громкий звук", "Следы на сотах"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Високосный год",
    title: "Зачем нужен високосный год",
    paragraphs: [
      "Год, от которого зависят времена года, длится примерно 365,2422 суток, а не ровно 365. Лишняя четверть суток кажется мелочью, но календарь без поправок отстаёт от природы примерно на сутки за четыре года.",
      "Юлий Цезарь в 46 году до нашей эры ввёл простое правило: добавлять лишний день каждый четвёртый год. Средний год стал равен 365,25 суток — чуть длиннее настоящего, примерно на 11 минут. К XVI веку весеннее равноденствие сдвинулось почти на десять дней.",
      "В 1582 году папа Григорий XIII провёл реформу: из октября выбросили десять дней, а правило уточнили. Годы, которые делятся на сто, считаются високосными, только если делятся на четыреста. Поэтому 1900 год високосным не был, а 2000-й был.",
    ],
    questions: [
      { q: "Почему календарь в 365 суток постепенно отстаёт от времён года?", options: ["Земля замедляет вращение", "Настоящий год чуть длиннее 365 суток", "В месяцах разное число дней", "Равноденствие каждый год сдвигается на неделю"], answer: 1 },
      { q: "Какой из этих годов не был високосным?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Сколько дней убрали из календаря при реформе 1582 года?", options: ["Три", "Семь", "Десять", "Тридцать"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Маяки",
    title: "Линза, которая осветила берега",
    paragraphs: [
      "Долгое время свет маяков был слишком слабым. Сначала на башнях жгли дрова и уголь, потом поставили масляные лампы с металлическими отражателями. Но значительная часть света всё равно уходила в небо или гасла в металле.",
      "В 1822 году французский физик Огюстен Жан Френель предложил другое решение. Обычная линза такого размера вышла бы огромной и тяжёлой, а толстое стекло поглощало бы свет. Френель заметил, что свет преломляет только изогнутая поверхность линзы. Он разбил линзу на тонкие кольца и расположил их ступенями вокруг небольшой центральной линзы. Такая конструкция работала как огромная линза, но требовала в разы меньше стекла.",
      "Первую линзу Френеля установили в 1823 году на маяке Кордуан во Франции. Корабли стали видеть свет гораздо дальше. Сегодня идею Френеля используют в светофорах, прожекторах и тонких пластиковых лупах.",
    ],
    questions: [
      { q: "В чём состояла главная идея Френеля?", options: ["Металл отражает лучше стекла", "Свет преломляет только изогнутая поверхность линзы", "Масло горит ярче угля", "Маяки нужно строить выше"], answer: 1 },
      { q: "Где установили первую линзу Френеля?", options: ["В порту близ Парижа", "На побережье Англии", "На маяке Кордуан во Франции", "На маяке в Италии"], answer: 2 },
      { q: "Где идею Френеля используют сегодня?", options: ["В часах", "В светофорах и прожекторах", "В компасах", "В парусах"], answer: 1 },
    ],
  },
];

const RU_STRINGS: Strings = {
  chooseText: "Выберите текст",
  text: "Текст:",
  bestLabel: "Рекорд:",
  best: (w) => `${w} слов/мин`,
  intro: (title, words) =>
    `«${title}», ${words} слов. Читайте в обычном темпе, как будто хотите запомнить прочитанное. Потом ответьте на три вопроса, не заглядывая в текст.`,
  start: "Начать чтение",
  done: "Я прочитал(а)",
  quizHint: "Не заглядывая в текст, ответьте на три вопроса.",
  seeResult: "Узнать результат",
  yourSpeed: "Ваша скорость чтения",
  wpm: "слов/мин",
  summary: (w, secs) => `${w} слов за ${secs} с · понимание: `,
  understanding: (c, n) => `${c} из ${n}`,
  average: (n) => `ориентир (вслух) ${n}`,
  verdict: {
    skim: "Это намного быстрее обычного темпа чтения — скорее всего, вы просматривали текст по диагонали.",
    missed: "Вы упустили часть деталей. Скорость чтения имеет смысл только вместе с пониманием — попробуйте ещё раз, чуть медленнее.",
    slow: "Медленнее обычного диапазона. Для вдумчивого чтения это нормально, а на лёгких текстах скорость растёт с практикой.",
    typical: (lo, hi) => `В пределах обычного диапазона для взрослых: примерно от ${lo} до ${hi} слов в минуту.`,
    fast: "Быстрее большинства взрослых, и при этом с хорошим пониманием.",
  },
  answer: "Ответ:",
  another: "Другой текст",
  again: "Прочитать ещё раз",
  note: (skim) =>
    `Таймер идёт от «Начать чтение» до «Я прочитал(а)». Лучший результат сохраняется на вашем устройстве, если вы верно ответили хотя бы на два вопроса из трёх и не быстрее ${skim} слов в минуту (быстрее — уже просмотр по диагонали). Ориентир 184 слова в минуту — норма чтения вслух у взрослых 18–35 лет по исследованию IReST; про себя обычно читают быстрее.`,
};

const RU_READING: ReadingLocale = {
  average: 184,
  typical: [150, 250],
  skim: 700,
  scaleMax: 600,
  passages: RU_PASSAGES,
  strings: RU_STRINGS,
};

// Українська (14.11.2026, рішення власника вирівняти набір сторінок): 🔒 в IReST української НЕМАЄ,
// окремої наукової норми для дорослих ми не знайшли. Тому орієнтир — норма найближчої мови з IReST
// (російська, 184 слова/хв уголос, 18–35 років), і шкала та примітка прямо це кажуть. Тексти — українською,
// слова рахуються з тексту. Знайдеться джерело для української — замінити число й підпис.
const UK_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Бджоли",
    title: "Танець бджоли",
    paragraphs: [
      "Знайшовши багату на квіти галявину, бджола не залишає знахідку собі. Повернувшись до вулика, вона виконує на вертикальній стінці стільників танець, який показує сестрам, куди летіти. Розшифрував його австрійський учений Карл фон Фріш, за що 1973 року отримав Нобелівську премію з фізіології та медицини.",
      "Якщо квіти ростуть близько, бджола танцює по колу. Для далекої здобичі вона переходить до виляючого танцю: пробігає коротку пряму, похитуючи черевцем з боку в бік, повертається й повторює все знову.",
      "Напрямок пробіжки підказує, де їжа. Прямо вгору по стільниках означає «лети на сонце», а відхилення на сорок градусів праворуч — «лети під сорок градусів праворуч від сонця». Тривалість виляння показує відстань: що довше бджола виляє, то далі квіти.",
      "Сонце рухається небом, і бджоли вносять у напрямок поправку. Крім того, танцівниця приносить на собі запах квітів, який допомагає впізнати потрібну галявину.",
    ],
    questions: [
      { q: "Про що повідомляє напрямок виляючої пробіжки?", options: ["Про те, як далеко їжа", "Про те, у якому боці їжа відносно сонця", "Про те, скільки в квітах нектару", "Про те, скільки бджіл має летіти"], answer: 1 },
      { q: "Як танець показує, що квіти далеко?", options: ["Бджола танцює швидше", "Бджола гучніше дзижчить", "Виляюча пробіжка триває довше", "Бджола кружляє в обидва боки"], answer: 2 },
      { q: "Що, крім напрямку, допомагає бджолам упізнати потрібну галявину?", options: ["Запах квітів на танцівниці", "Колір її крил", "Гучний звук", "Сліди на стільниках"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Високосний рік",
    title: "Навіщо потрібен високосний рік",
    paragraphs: [
      "Рік, від якого залежать пори року, триває приблизно 365,2422 доби, а не рівно 365. Зайва чверть доби здається дрібницею, але календар без поправок відстає від природи приблизно на добу за чотири роки.",
      "Юлій Цезар у 46 році до нашої ери запровадив просте правило: додавати зайвий день кожного четвертого року. Середній рік став дорівнювати 365,25 доби — трохи довше справжнього, приблизно на 11 хвилин. До XVI століття весняне рівнодення зсунулося майже на десять днів.",
      "1582 року папа Григорій XIII провів реформу: з жовтня викинули десять днів, а правило уточнили. Роки, що діляться на сто, вважаються високосними, лише якщо діляться на чотириста. Тому 1900 рік високосним не був, а 2000-й був.",
    ],
    questions: [
      { q: "Чому календар на 365 діб поступово відстає від пір року?", options: ["Земля сповільнює обертання", "Справжній рік трохи довший за 365 діб", "У місяцях різна кількість днів", "Рівнодення щороку зсувається на тиждень"], answer: 1 },
      { q: "Який із цих років не був високосним?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Скільки днів прибрали з календаря під час реформи 1582 року?", options: ["Три", "Сім", "Десять", "Тридцять"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Маяки",
    title: "Лінза, що освітила береги",
    paragraphs: [
      "Довгий час світло маяків було надто слабким. Спершу на вежах палили дрова й вугілля, потім поставили олійні лампи з металевими відбивачами. Але чимала частина світла все одно йшла в небо або гасла в металі.",
      "1822 року французький фізик Оґюстен Жан Френель запропонував інше рішення. Звичайна лінза такого розміру вийшла б величезною й важкою, а товсте скло поглинало б світло. Френель помітив, що світло заломлює лише вигнута поверхня лінзи. Він розбив лінзу на тонкі кільця й розташував їх сходинками навколо невеликої центральної лінзи. Така конструкція працювала як величезна лінза, але потребувала в рази менше скла.",
      "Першу лінзу Френеля встановили 1823 року на маяку Кордуан у Франції. Кораблі стали бачити світло значно далі. Сьогодні ідею Френеля використовують у світлофорах, прожекторах і тонких пластикових лупах.",
    ],
    questions: [
      { q: "У чому полягала головна ідея Френеля?", options: ["Метал відбиває краще за скло", "Світло заломлює лише вигнута поверхня лінзи", "Олія горить яскравіше за вугілля", "Маяки треба будувати вищими"], answer: 1 },
      { q: "Де встановили першу лінзу Френеля?", options: ["У порту біля Парижа", "На узбережжі Англії", "На маяку Кордуан у Франції", "На маяку в Італії"], answer: 2 },
      { q: "Де ідею Френеля використовують сьогодні?", options: ["У годинниках", "У світлофорах і прожекторах", "У компасах", "У вітрилах"], answer: 1 },
    ],
  },
];

const UK_STRINGS: Strings = {
  chooseText: "Виберіть текст",
  text: "Текст:",
  bestLabel: "Рекорд:",
  best: (w) => `${w} слів/хв`,
  intro: (title, words) =>
    `«${title}», ${words} слів. Читайте у звичному темпі, ніби хочете запам’ятати прочитане. Потім дайте відповідь на три запитання, не заглядаючи в текст.`,
  start: "Почати читання",
  done: "Прочитано",
  quizHint: "Не заглядаючи в текст, дайте відповідь на три запитання.",
  seeResult: "Дізнатися результат",
  yourSpeed: "Ваша швидкість читання",
  wpm: "слів/хв",
  summary: (w, secs) => `${w} слів за ${secs} с · розуміння: `,
  understanding: (c, n) => `${c} з ${n}`,
  average: (n) => `орієнтир (уголос) ${n}`,
  verdict: {
    skim: "Це значно швидше за звичайний темп читання — найімовірніше, ви переглядали текст навскоси.",
    missed: "Ви пропустили частину деталей. Швидкість читання має сенс лише разом із розумінням — спробуйте ще раз, трохи повільніше.",
    slow: "Повільніше за звичайний діапазон. Для вдумливого читання це нормально, а на легких текстах швидкість зростає з практикою.",
    typical: (lo, hi) => `У межах звичайного діапазону для дорослих: приблизно від ${lo} до ${hi} слів за хвилину.`,
    fast: "Швидше за більшість дорослих, і до того ж із добрим розумінням.",
  },
  answer: "Відповідь:",
  another: "Інший текст",
  again: "Прочитати ще раз",
  note: (skim) =>
    `Таймер іде від «Почати читання» до «Прочитано». Найкращий результат зберігається на вашому пристрої, якщо ви правильно відповіли хоча б на два запитання з трьох і читали не швидше за ${skim} слів за хвилину (швидше — це вже перегляд навскоси). Окремої наукової норми для української немає; орієнтир 184 слова за хвилину — норма читання вголос для близької мови (російської) у дорослих 18–35 років за дослідженням IReST. Подумки зазвичай читають швидше.`,
};

const UK_READING: ReadingLocale = {
  average: 184,
  typical: [150, 250],
  skim: 700,
  scaleMax: 600,
  passages: UK_PASSAGES,
  strings: UK_STRINGS,
};

// Deutsch (29.11.2026): 🔒 Norm aus IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2):
// Deutsch 179 Wörter/Min., 18–35 Jahre, LAUTES Lesen — die Skala sagt das ausdrücklich. Texte auf Deutsch
// geschrieben (nicht übersetzt), Wörter werden aus dem Text gezählt.
const DE_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Bienen",
    title: "Der Tanz der Honigbiene",
    paragraphs: [
      "Findet eine Honigbiene eine Wiese voller Blüten, behält sie den Fund nicht für sich. Zurück im Stock führt sie auf der senkrechten Wabe einen Tanz auf, der ihren Schwestern zeigt, wohin sie fliegen sollen. Entschlüsselt hat ihn der österreichische Forscher Karl von Frisch, der dafür 1973 den Nobelpreis für Physiologie oder Medizin erhielt.",
      "Liegen die Blüten nah am Stock, tanzt die Biene im Kreis. Für weiter entfernte Nahrung wechselt sie zum Schwänzeltanz: Sie läuft eine kurze gerade Strecke, wackelt dabei mit dem Hinterleib hin und her, kehrt in einem Bogen zurück und wiederholt den Lauf.",
      "Die Richtung des geraden Laufs verrät, wo das Futter liegt. Senkrecht nach oben bedeutet „flieg zur Sonne“, vierzig Grad nach rechts geneigt heißt „flieg vierzig Grad rechts von der Sonne“. Die Dauer des Schwänzelns zeigt die Entfernung: Je länger die Biene schwänzelt, desto weiter sind die Blüten.",
      "Weil die Sonne über den Himmel wandert, gleichen die Bienen die Richtung laufend an. Außerdem trägt die Tänzerin den Duft der Blüten an sich, der hilft, die richtige Wiese zu erkennen.",
    ],
    questions: [
      { q: "Was verrät die Richtung des Schwänzellaufs?", options: ["Wie weit das Futter entfernt ist", "In welcher Richtung zur Sonne das Futter liegt", "Wie viel Nektar die Blüten haben", "Wie viele Bienen fliegen sollen"], answer: 1 },
      { q: "Wie zeigt der Tanz, dass die Blüten weit weg sind?", options: ["Die Biene tanzt schneller", "Die Biene summt lauter", "Das Schwänzeln dauert länger", "Die Biene dreht sich in beide Richtungen"], answer: 2 },
      { q: "Was hilft den Bienen außer der Richtung, die richtige Wiese zu finden?", options: ["Der Blütenduft an der Tänzerin", "Die Farbe ihrer Flügel", "Ein lautes Geräusch", "Spuren auf der Wabe"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Schaltjahr",
    title: "Wozu es Schaltjahre gibt",
    paragraphs: [
      "Das Jahr, nach dem sich die Jahreszeiten richten, dauert etwa 365,2422 Tage und nicht genau 365. Der zusätzliche Vierteltag wirkt wie eine Kleinigkeit, doch ein Kalender ohne Korrektur fällt alle vier Jahre um ungefähr einen Tag hinter die Natur zurück.",
      "Julius Caesar führte im Jahr 46 vor Christus eine einfache Regel ein: Jedes vierte Jahr bekommt einen zusätzlichen Tag. Das mittlere Jahr dauerte nun 365,25 Tage und war damit etwa elf Minuten zu lang. Bis zum 16. Jahrhundert hatte sich die Frühlings-Tagundnachtgleiche um fast zehn Tage verschoben.",
      "Im Jahr 1582 ließ Papst Gregor XIII. den Kalender reformieren: Zehn Tage im Oktober fielen weg, und die Regel wurde verfeinert. Jahre, die durch hundert teilbar sind, gelten nur dann als Schaltjahre, wenn sie auch durch vierhundert teilbar sind. Deshalb war 1900 kein Schaltjahr, 2000 aber schon.",
    ],
    questions: [
      { q: "Warum fällt ein Kalender mit 365 Tagen langsam hinter die Jahreszeiten zurück?", options: ["Die Erde dreht sich langsamer", "Das echte Jahr ist etwas länger als 365 Tage", "Die Monate haben unterschiedlich viele Tage", "Die Tagundnachtgleiche wandert jedes Jahr um eine Woche"], answer: 1 },
      { q: "Welches dieser Jahre war kein Schaltjahr?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Wie viele Tage fielen bei der Reform von 1582 weg?", options: ["Drei", "Sieben", "Zehn", "Dreißig"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Leuchttürme",
    title: "Die Linse, die die Küsten erhellte",
    paragraphs: [
      "Lange Zeit war das Licht der Leuchttürme zu schwach. Zuerst brannten auf den Türmen Holz und Kohle, später Öllampen mit Spiegeln aus Metall. Doch ein großer Teil des Lichts ging trotzdem in den Himmel oder wurde vom Metall geschluckt.",
      "Im Jahr 1822 schlug der französische Physiker Augustin Jean Fresnel eine andere Lösung vor. Eine gewöhnliche Linse dieser Größe wäre riesig und schwer geworden, und das dicke Glas hätte Licht verschluckt. Fresnel erkannte, dass nur die gewölbte Oberfläche einer Linse das Licht bricht. Er zerlegte die Linse in dünne Ringe und ordnete sie stufenweise um eine kleine Linse in der Mitte an. So wirkte sie wie eine riesige Linse, brauchte aber viel weniger Glas.",
      "Die erste Fresnel-Linse wurde 1823 im Leuchtturm von Cordouan in Frankreich eingebaut. Schiffe sahen das Licht nun aus viel größerer Entfernung. Heute steckt Fresnels Idee in Ampeln, Scheinwerfern und flachen Lupen aus Kunststoff.",
    ],
    questions: [
      { q: "Worin bestand Fresnels wichtigste Idee?", options: ["Metall spiegelt besser als Glas", "Nur die gewölbte Oberfläche einer Linse bricht das Licht", "Öl brennt heller als Kohle", "Leuchttürme müssen höher sein"], answer: 1 },
      { q: "Wo wurde die erste Fresnel-Linse eingebaut?", options: ["In einem Hafen bei Paris", "An der englischen Küste", "Im Leuchtturm von Cordouan in Frankreich", "In einem Leuchtturm in Italien"], answer: 2 },
      { q: "Wo wird Fresnels Idee heute genutzt?", options: ["In Uhren", "In Ampeln und Scheinwerfern", "In Kompassen", "In Segeln"], answer: 1 },
    ],
  },
];

const DE_STRINGS: Strings = {
  chooseText: "Text auswählen",
  text: "Text:",
  bestLabel: "Rekord:",
  best: (w) => `${w} Wörter/Min.`,
  intro: (title, words) =>
    `„${title}“, ${words} Wörter. Lesen Sie in Ihrem normalen Tempo, so als wollten Sie sich das Gelesene merken. Beantworten Sie danach drei Fragen, ohne in den Text zu schauen.`,
  start: "Lesen starten",
  done: "Fertig gelesen",
  quizHint: "Beantworten Sie drei Fragen, ohne in den Text zu schauen.",
  seeResult: "Ergebnis anzeigen",
  yourSpeed: "Ihre Lesegeschwindigkeit",
  wpm: "Wörter/Min.",
  summary: (w, secs) => `${w} Wörter in ${secs} s · Verständnis: `,
  understanding: (c, n) => `${c} von ${n}`,
  average: (n) => `Richtwert (laut) ${n}`,
  verdict: {
    skim: "Das ist deutlich schneller als normales Lesen – vermutlich haben Sie den Text nur überflogen.",
    missed: "Ihnen sind einige Details entgangen. Lesetempo zählt nur zusammen mit Verständnis – versuchen Sie es noch einmal etwas langsamer.",
    slow: "Langsamer als der übliche Bereich. Für gründliches Lesen ist das normal, und bei leichten Texten steigt das Tempo mit Übung.",
    typical: (lo, hi) => `Im üblichen Bereich für Erwachsene: etwa ${lo} bis ${hi} Wörter pro Minute.`,
    fast: "Schneller als die meisten Erwachsenen – und dabei mit gutem Verständnis.",
  },
  answer: "Antwort:",
  another: "Anderer Text",
  again: "Noch einmal lesen",
  note: (skim) =>
    `Die Zeit läuft von „Lesen starten“ bis „Fertig gelesen“. Ihr bestes Ergebnis wird auf Ihrem Gerät gespeichert, wenn Sie mindestens zwei von drei Fragen richtig beantworten und nicht schneller als ${skim} Wörter pro Minute lesen (darüber ist es Überfliegen). Der Richtwert von 179 Wörtern pro Minute ist die Norm für lautes Lesen bei Erwachsenen von 18 bis 35 Jahren aus der IReST-Studie; leise lesen die meisten schneller.`,
};

const DE_READING: ReadingLocale = {
  average: 179,
  typical: [145, 240],
  skim: 700,
  scaleMax: 600,
  passages: DE_PASSAGES,
  strings: DE_STRINGS,
};

// Español (30.11.2026): 🔒 norma de IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2):
// español 218 palabras/min, 18–35 años, lectura EN VOZ ALTA — la escala lo dice expresamente. Textos escritos en
// español (no traducidos); las palabras se cuentan a partir del texto.
const ES_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Abejas",
    title: "La danza de la abeja",
    paragraphs: [
      "Cuando una abeja melífera encuentra un buen campo de flores, no se guarda el hallazgo. De vuelta en la colmena, baila sobre el panal vertical y así indica a sus compañeras hacia dónde volar. Quien descifró esta danza fue el científico austriaco Karl von Frisch, que recibió por ello el Premio Nobel de Fisiología o Medicina en 1973.",
      "Si las flores están cerca, la abeja baila en círculos. Para el alimento más lejano cambia a la danza del meneo: recorre una línea recta corta mientras sacude el abdomen de un lado a otro, vuelve trazando un arco y repite el recorrido una y otra vez.",
      "La dirección de la línea recta señala dónde está el alimento. Hacia arriba significa «vuela hacia el sol»; inclinada cuarenta grados a la derecha, «vuela cuarenta grados a la derecha del sol». La duración del meneo indica la distancia: cuanto más dura, más lejos quedan las flores.",
      "Como el sol se desplaza por el cielo, las abejas corrigen el ángulo a lo largo del día. Además, la bailarina lleva encima el aroma de las flores, y eso ayuda a reconocer el lugar correcto.",
    ],
    questions: [
      { q: "¿Qué indica la dirección de la línea recta del baile?", options: ["A qué distancia está el alimento", "La dirección del alimento respecto al sol", "Cuánto néctar tienen las flores", "Cuántas abejas deben salir"], answer: 1 },
      { q: "¿Cómo muestra la danza que las flores están lejos?", options: ["La abeja baila más deprisa", "La abeja zumba más fuerte", "El meneo dura más", "La abeja gira en los dos sentidos"], answer: 2 },
      { q: "Además de la dirección, ¿qué ayuda a encontrar el lugar correcto?", options: ["El aroma de las flores que lleva la bailarina", "El color de sus alas", "Un sonido fuerte", "Unas marcas en el panal"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Año bisiesto",
    title: "Para qué existen los años bisiestos",
    paragraphs: [
      "El año que marca las estaciones dura unos 365,2422 días, no 365 exactos. Ese cuarto de día de más parece poca cosa, pero un calendario sin corrección se retrasa respecto a la naturaleza casi un día cada cuatro años.",
      "Julio César introdujo en el año 46 antes de Cristo una regla sencilla: uno de cada cuatro años tendría un día más. El año medio pasó a durar 365,25 días, unos once minutos más de la cuenta. En el siglo XVI, el equinoccio de primavera ya se había adelantado casi diez días en el calendario.",
      "En 1582, el papa Gregorio XIII ordenó reformar el calendario: se suprimieron diez días de octubre y se afinó la regla. Los años divisibles entre cien solo son bisiestos si también lo son entre cuatrocientos. Por eso 1900 no fue bisiesto y 2000 sí.",
    ],
    questions: [
      { q: "¿Por qué un calendario de 365 días se va retrasando respecto a las estaciones?", options: ["La Tierra gira cada vez más despacio", "El año real dura algo más de 365 días", "Los meses tienen distinto número de días", "El equinoccio se mueve una semana cada año"], answer: 1 },
      { q: "¿Cuál de estos años no fue bisiesto?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "¿Cuántos días se suprimieron con la reforma de 1582?", options: ["Tres", "Siete", "Diez", "Treinta"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Faros",
    title: "La lente que iluminó las costas",
    paragraphs: [
      "Durante siglos, la luz de los faros fue demasiado débil. Primero se quemaban leña y carbón en lo alto de las torres; después, lámparas de aceite con espejos de metal. Aun así, buena parte de la luz se perdía hacia el cielo o la absorbía el metal.",
      "En 1822, el físico francés Augustin Jean Fresnel propuso otra solución. Una lente corriente de ese tamaño habría sido enorme y pesada, y el vidrio grueso se habría tragado parte de la luz. Fresnel se dio cuenta de que solo la superficie curva de una lente desvía la luz. Dividió la lente en anillos finos y los colocó escalonados alrededor de una lente pequeña en el centro. Así funcionaba como una lente gigantesca, pero con mucho menos vidrio.",
      "La primera lente de Fresnel se instaló en 1823 en el faro de Cordouan, en Francia. Los barcos empezaron a ver la luz desde mucho más lejos. Hoy la idea de Fresnel está en los semáforos, en los faros de los automóviles y en las lupas planas de plástico.",
    ],
    questions: [
      { q: "¿En qué consistía la idea principal de Fresnel?", options: ["El metal refleja mejor que el vidrio", "Solo la superficie curva de una lente desvía la luz", "El aceite da más luz que el carbón", "Los faros deben ser más altos"], answer: 1 },
      { q: "¿Dónde se instaló la primera lente de Fresnel?", options: ["En un puerto cerca de París", "En la costa inglesa", "En el faro de Cordouan, en Francia", "En un faro de Italia"], answer: 2 },
      { q: "¿Dónde se usa hoy la idea de Fresnel?", options: ["En los relojes", "En los semáforos y los faros de los automóviles", "En las brújulas", "En las velas de los barcos"], answer: 1 },
    ],
  },
];

const ES_STRINGS: Strings = {
  chooseText: "Elige un texto",
  text: "Texto:",
  bestLabel: "Récord:",
  best: (w) => `${w} palabras/min`,
  intro: (title, words) =>
    `«${title}», ${words} palabras. Lee a tu ritmo normal, como si quisieras recordar lo que lees. Después responde tres preguntas sin mirar el texto.`,
  start: "Empezar a leer",
  done: "Ya terminé",
  quizHint: "Responde tres preguntas sin mirar el texto.",
  seeResult: "Ver el resultado",
  yourSpeed: "Tu velocidad lectora",
  wpm: "palabras/min",
  summary: (w, secs) => `${w} palabras en ${secs} s · comprensión: `,
  understanding: (c, n) => `${c} de ${n}`,
  average: (n) => `referencia (en voz alta) ${n}`,
  verdict: {
    skim: "Es mucho más rápido que la lectura normal: probablemente solo echaste un vistazo al texto.",
    missed: "Se te escaparon algunos detalles. La velocidad solo cuenta junto con la comprensión: prueba otra vez un poco más despacio.",
    slow: "Más lento que el rango habitual. Para una lectura atenta es normal, y con textos fáciles la velocidad sube con la práctica.",
    typical: (lo, hi) => `Dentro del rango habitual en adultos: unas ${lo} a ${hi} palabras por minuto.`,
    fast: "Más rápido que la mayoría de los adultos, y con buena comprensión.",
  },
  answer: "Respuesta:",
  another: "Otro texto",
  again: "Leer otra vez",
  note: (skim) =>
    `El tiempo corre desde «Empezar a leer» hasta «Ya terminé». Tu mejor resultado se guarda en tu dispositivo si aciertas al menos dos de las tres preguntas y no lees a más de ${skim} palabras por minuto (por encima ya es leer en diagonal). La referencia de 218 palabras por minuto es la norma de lectura en voz alta de adultos de 18 a 35 años del estudio IReST; en silencio la mayoría lee más rápido.`,
};

const ES_READING: ReadingLocale = {
  average: 218,
  typical: [175, 290],
  skim: 700,
  scaleMax: 600,
  passages: ES_PASSAGES,
  strings: ES_STRINGS,
};

// Português (30.11.2026): 🔒 norma do IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2):
// português 181 palavras/min, 18–35 anos, leitura EM VOZ ALTA — a escala diz isso explicitamente. Textos escritos em
// português (não traduzidos); as palavras são contadas a partir do texto.
const PT_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Abelhas",
    title: "A dança das abelhas",
    paragraphs: [
      "Quando uma abelha encontra um bom campo de flores, ela não guarda a descoberta para si. De volta à colmeia, dança sobre o favo vertical e, assim, mostra às companheiras para onde voar. Quem decifrou essa dança foi o cientista austríaco Karl von Frisch, que por isso recebeu o Prêmio Nobel de Fisiologia ou Medicina em 1973.",
      "Se as flores estão perto, a abelha dança em círculos. Para comida mais distante, ela passa para a dança do requebrado: percorre uma linha reta curta sacudindo o abdômen de um lado para o outro, volta fazendo um arco e repete o percurso muitas vezes.",
      "A direção da linha reta indica onde está a comida. Para cima quer dizer “voe em direção ao sol”; inclinada quarenta graus para a direita, “voe quarenta graus à direita do sol”. A duração do requebrado indica a distância: quanto mais longo, mais longe estão as flores.",
      "Como o sol se desloca no céu, as abelhas corrigem o ângulo ao longo do dia. Além disso, a dançarina traz no corpo o cheiro das flores, o que ajuda as outras a reconhecer o lugar certo.",
    ],
    questions: [
      { q: "O que indica a direção da linha reta da dança?", options: ["A que distância está a comida", "A direção da comida em relação ao sol", "Quanto néctar as flores têm", "Quantas abelhas devem sair"], answer: 1 },
      { q: "Como a dança mostra que as flores estão longe?", options: ["A abelha dança mais depressa", "A abelha zumbe mais alto", "O requebrado dura mais", "A abelha gira para os dois lados"], answer: 2 },
      { q: "Além da direção, o que ajuda a achar o lugar certo?", options: ["O cheiro das flores que a dançarina traz", "A cor das asas", "Um som forte", "Marcas no favo"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Ano bissexto",
    title: "Para que existem os anos bissextos",
    paragraphs: [
      "O ano que marca as estações dura cerca de 365,2422 dias, e não 365 exatos. Esse quarto de dia a mais parece pouco, mas um calendário sem correção se atrasa em relação à natureza quase um dia a cada quatro anos.",
      "Júlio César criou, no ano 46 antes de Cristo, uma regra simples: um em cada quatro anos teria um dia a mais. O ano médio passou a ter 365,25 dias, uns onze minutos além da conta. No século XVI, o equinócio de primavera já tinha se adiantado quase dez dias no calendário.",
      "Em 1582, o papa Gregório XIII mandou reformar o calendário: dez dias de outubro foram suprimidos e a regra ficou mais precisa. Os anos divisíveis por cem só são bissextos se também forem divisíveis por quatrocentos. Por isso 1900 não foi bissexto, e 2000 foi.",
    ],
    questions: [
      { q: "Por que um calendário de 365 dias vai se atrasando em relação às estações?", options: ["A Terra gira cada vez mais devagar", "O ano real dura um pouco mais de 365 dias", "Os meses têm números diferentes de dias", "O equinócio muda uma semana por ano"], answer: 1 },
      { q: "Qual destes anos não foi bissexto?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Quantos dias foram suprimidos na reforma de 1582?", options: ["Três", "Sete", "Dez", "Trinta"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Faróis",
    title: "A lente que iluminou o litoral",
    paragraphs: [
      "Durante séculos, a luz dos faróis foi fraca demais. Primeiro se queimava lenha e carvão no alto das torres; depois vieram lamparinas a óleo com espelhos de metal. Mesmo assim, boa parte da luz se perdia para o céu ou era absorvida pelo metal.",
      "Em 1822, o físico francês Augustin Jean Fresnel propôs outra solução. Uma lente comum daquele tamanho seria enorme e pesada, e o vidro grosso engoliria parte da luz. Fresnel percebeu que só a superfície curva de uma lente desvia a luz. Ele dividiu a lente em anéis finos e os colocou em degraus ao redor de uma lente pequena no centro. Assim, ela funcionava como uma lente gigante, mas com muito menos vidro.",
      "A primeira lente de Fresnel foi instalada em 1823 no farol de Cordouan, na França. Os navios passaram a ver a luz de muito mais longe. Hoje a ideia de Fresnel está nos semáforos, nos faróis dos carros e nas lupas planas de plástico.",
    ],
    questions: [
      { q: "Qual era a ideia principal de Fresnel?", options: ["O metal reflete melhor que o vidro", "Só a superfície curva de uma lente desvia a luz", "O óleo dá mais luz que o carvão", "Os faróis devem ser mais altos"], answer: 1 },
      { q: "Onde foi instalada a primeira lente de Fresnel?", options: ["Num porto perto de Paris", "No litoral inglês", "No farol de Cordouan, na França", "Num farol da Itália"], answer: 2 },
      { q: "Onde a ideia de Fresnel é usada hoje?", options: ["Nos relógios", "Nos semáforos e nos faróis dos carros", "Nas bússolas", "Nas velas dos barcos"], answer: 1 },
    ],
  },
];

const PT_STRINGS: Strings = {
  chooseText: "Escolha um texto",
  text: "Texto:",
  bestLabel: "Recorde:",
  best: (w) => `${w} palavras/min`,
  intro: (title, words) =>
    `“${title}”, ${words} palavras. Leia no seu ritmo normal, como se quisesse lembrar do que leu. Depois responda a três perguntas sem olhar o texto.`,
  start: "Começar a ler",
  done: "Terminei",
  quizHint: "Responda a três perguntas sem olhar o texto.",
  seeResult: "Ver o resultado",
  yourSpeed: "Sua velocidade de leitura",
  wpm: "palavras/min",
  summary: (w, secs) => `${w} palavras em ${secs} s · compreensão: `,
  understanding: (c, n) => `${c} de ${n}`,
  average: (n) => `referência (em voz alta) ${n}`,
  verdict: {
    skim: "Isso é muito mais rápido que a leitura normal: provavelmente você só passou os olhos pelo texto.",
    missed: "Alguns detalhes escaparam. A velocidade só vale junto com a compreensão: tente de novo um pouco mais devagar.",
    slow: "Mais devagar que a faixa comum. Para uma leitura atenta, isso é normal, e com textos fáceis a velocidade sobe com a prática.",
    typical: (lo, hi) => `Dentro da faixa comum em adultos: cerca de ${lo} a ${hi} palavras por minuto.`,
    fast: "Mais rápido que a maioria dos adultos, e com boa compreensão.",
  },
  answer: "Resposta:",
  another: "Outro texto",
  again: "Ler de novo",
  note: (skim) =>
    `O tempo corre de “Começar a ler” até “Terminei”. Seu melhor resultado fica salvo no dispositivo se você acertar pelo menos duas das três perguntas e não passar de ${skim} palavras por minuto (acima disso já é leitura em diagonal). A referência de 181 palavras por minuto é a norma de leitura em voz alta de adultos de 18 a 35 anos do estudo IReST; em silêncio, a maioria lê mais rápido.`,
};

const PT_READING: ReadingLocale = {
  average: 181,
  typical: [150, 245],
  skim: 700,
  scaleMax: 600,
  passages: PT_PASSAGES,
  strings: PT_STRINGS,
};

// Italiano (30.11.2026): 🔒 norma da IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2):
// italiano 188 parole/min, 18–35 anni, lettura AD ALTA VOCE — la scala lo dice esplicitamente. Testi scritti in italiano
// (non tradotti), le parole si contano dal testo.
const IT_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Api",
    title: "La danza delle api",
    paragraphs: [
      "Quando un'ape mellifera scopre un prato pieno di fiori, non tiene la scoperta per sé. Tornata all'alveare, esegue sul favo verticale una danza che indica alle compagne dove volare. A decifrarla fu lo studioso austriaco Karl von Frisch, che per questo ricevette nel 1973 il premio Nobel per la fisiologia o la medicina.",
      "Se i fiori sono vicini all'alveare, l'ape danza in cerchio. Per il cibo più lontano passa alla danza dell'addome: percorre un breve tratto in linea retta scuotendo l'addome, torna indietro con un arco e ripete il percorso.",
      "La direzione del tratto rettilineo rivela dove si trova il cibo. Verso l'alto significa «vola verso il sole», inclinato di quaranta gradi a destra vuol dire «vola quaranta gradi a destra del sole». La durata dello scuotimento indica la distanza: più a lungo l'ape si agita, più lontani sono i fiori.",
      "Poiché il sole si sposta nel cielo, le api correggono di continuo la direzione. Inoltre la danzatrice porta addosso il profumo dei fiori, che aiuta a riconoscere il prato giusto.",
    ],
    questions: [
      { q: "Cosa rivela la direzione del tratto rettilineo?", options: ["Quanto è lontano il cibo", "In che direzione rispetto al sole si trova il cibo", "Quanto nettare hanno i fiori", "Quante api devono partire"], answer: 1 },
      { q: "Come mostra la danza che i fiori sono lontani?", options: ["L'ape danza più veloce", "L'ape ronza più forte", "Lo scuotimento dura più a lungo", "L'ape gira in entrambe le direzioni"], answer: 2 },
      { q: "Oltre alla direzione, cosa aiuta le api a trovare il prato giusto?", options: ["Il profumo dei fiori sulla danzatrice", "Il colore delle loro ali", "Un rumore forte", "Tracce sul favo"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Anno bisestile",
    title: "Perché esistono gli anni bisestili",
    paragraphs: [
      "L'anno su cui si regolano le stagioni dura circa 365,2422 giorni, non esattamente 365. Quel quarto di giorno in più sembra una piccolezza, ma un calendario senza correzione resterebbe indietro rispetto alla natura di circa un giorno ogni quattro anni.",
      "Nel 46 avanti Cristo Giulio Cesare introdusse una regola semplice: ogni quattro anni si aggiunge un giorno. L'anno medio durava così 365,25 giorni ed era più lungo di circa undici minuti. Entro il Cinquecento l'equinozio di primavera si era spostato di quasi dieci giorni.",
      "Nel 1582 papa Gregorio XIII fece riformare il calendario: furono tolti dieci giorni di ottobre e la regola venne precisata. Gli anni divisibili per cento sono bisestili solo se sono divisibili anche per quattrocento. Per questo il 1900 non fu bisestile, mentre il 2000 sì.",
    ],
    questions: [
      { q: "Perché un calendario di 365 giorni resta lentamente indietro rispetto alle stagioni?", options: ["La Terra gira più piano", "L'anno vero è un po' più lungo di 365 giorni", "I mesi hanno un numero diverso di giorni", "L'equinozio si sposta di una settimana all'anno"], answer: 1 },
      { q: "Quale di questi anni non è stato bisestile?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Quanti giorni furono tolti con la riforma del 1582?", options: ["Tre", "Sette", "Dieci", "Trenta"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Fari",
    title: "La lente che illuminò le coste",
    paragraphs: [
      "Per molto tempo la luce dei fari fu troppo debole. All'inizio sulle torri bruciavano legna e carbone, poi lampade a olio con specchi di metallo. Ma gran parte della luce finiva comunque verso il cielo o veniva assorbita dal metallo.",
      "Nel 1822 il fisico francese Augustin Jean Fresnel propose un'altra soluzione. Una lente normale di quelle dimensioni sarebbe stata enorme e pesante, e il vetro spesso avrebbe assorbito la luce. Fresnel capì che a deviare la luce è solo la superficie curva di una lente. Divise allora la lente in anelli sottili e li dispose a gradini intorno a una piccola lente centrale. Così funzionava come una lente gigantesca, ma richiedeva molto meno vetro.",
      "La prima lente di Fresnel fu montata nel 1823 nel faro di Cordouan, in Francia. Le navi vedevano ora la luce da molto più lontano. Oggi l'idea di Fresnel si trova nei semafori, nei fari delle auto e nelle lenti d'ingrandimento piatte di plastica.",
    ],
    questions: [
      { q: "Qual era l'idea principale di Fresnel?", options: ["Il metallo riflette meglio del vetro", "Solo la superficie curva di una lente devia la luce", "L'olio brucia più luminoso del carbone", "I fari devono essere più alti"], answer: 1 },
      { q: "Dove fu montata la prima lente di Fresnel?", options: ["In un porto vicino a Parigi", "Sulla costa inglese", "Nel faro di Cordouan, in Francia", "In un faro in Italia"], answer: 2 },
      { q: "Dove si usa oggi l'idea di Fresnel?", options: ["Negli orologi", "Nei semafori e nei fari delle auto", "Nelle bussole", "Nelle vele"], answer: 1 },
    ],
  },
];

const IT_STRINGS: Strings = {
  chooseText: "Scegli un testo",
  text: "Testo:",
  bestLabel: "Record:",
  best: (w) => `${w} parole/min`,
  intro: (title, words) =>
    `«${title}», ${words} parole. Leggi al tuo ritmo normale, come se volessi ricordare quanto letto. Poi rispondi a tre domande senza guardare il testo.`,
  start: "Inizia a leggere",
  done: "Ho finito",
  quizHint: "Rispondi a tre domande senza guardare il testo.",
  seeResult: "Mostra il risultato",
  yourSpeed: "La tua velocità di lettura",
  wpm: "parole/min",
  summary: (w, secs) => `${w} parole in ${secs} s · comprensione: `,
  understanding: (c, n) => `${c} su ${n}`,
  average: (n) => `Riferimento (ad alta voce) ${n}`,
  verdict: {
    skim: "È molto più veloce della lettura normale: probabilmente hai solo scorso il testo.",
    missed: "Ti sono sfuggiti alcuni dettagli. La velocità conta solo insieme alla comprensione: riprova un po' più lentamente.",
    slow: "Un ritmo più lento della fascia abituale. Per una lettura attenta è normale, e con i testi facili la velocità cresce con la pratica.",
    typical: (lo, hi) => `Nella fascia abituale per gli adulti: circa da ${lo} a ${hi} parole al minuto.`,
    fast: "Più veloce della maggior parte degli adulti, e con una buona comprensione.",
  },
  answer: "Risposta:",
  another: "Altro testo",
  again: "Leggi di nuovo",
  note: (skim) =>
    `Il tempo corre da «Inizia a leggere» a «Ho finito». Il tuo risultato migliore viene salvato sul dispositivo se rispondi bene ad almeno due domande su tre e non leggi più di ${skim} parole al minuto (oltre è scorrimento). Il riferimento di 188 parole al minuto è la norma per la lettura ad alta voce degli adulti tra i 18 e i 35 anni dello studio IReST; in silenzio la maggior parte legge più in fretta.`,
};

const IT_READING: ReadingLocale = {
  average: 188,
  typical: [150, 250],
  skim: 700,
  scaleMax: 600,
  passages: IT_PASSAGES,
  strings: IT_STRINGS,
};

// Français (02.12.2026) : 🔒 norme IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2) :
// français 195 mots/min, 18–35 ans, lecture À VOIX HAUTE — l'échelle le dit explicitement. Textes écrits en français
// (pas traduits), les mots sont comptés à partir du texte.
const FR_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Abeilles",
    title: "La danse des abeilles",
    paragraphs: [
      "Quand une abeille découvre un pré couvert de fleurs, elle ne garde pas sa trouvaille pour elle. De retour à la ruche, elle exécute sur le rayon vertical une danse qui indique à ses compagnes où aller. C'est le zoologiste autrichien Karl von Frisch qui l'a déchiffrée, ce qui lui a valu en 1973 le prix Nobel de physiologie ou médecine.",
      "Si les fleurs sont proches de la ruche, l'abeille tourne en rond. Pour une source plus lointaine, elle passe à la danse frétillante : elle parcourt une courte ligne droite en agitant l'abdomen, revient en décrivant un arc, puis recommence.",
      "L'orientation de la ligne droite indique la direction de la nourriture. Vers le haut, cela veut dire « vole vers le soleil » ; penchée de quarante degrés à droite, « vole à quarante degrés à droite du soleil ». La durée du frétillement indique la distance : plus l'abeille s'agite longtemps, plus les fleurs sont loin.",
      "Comme le soleil se déplace dans le ciel, les abeilles corrigent sans cesse la direction. La danseuse porte aussi sur elle le parfum des fleurs, ce qui aide les autres à reconnaître le bon pré.",
    ],
    questions: [
      { q: "Qu'indique l'orientation de la ligne droite ?", options: ["À quelle distance se trouve la nourriture", "Dans quelle direction par rapport au soleil se trouve la nourriture", "Combien de nectar contiennent les fleurs", "Combien d'abeilles doivent partir"], answer: 1 },
      { q: "Comment la danse montre-t-elle que les fleurs sont loin ?", options: ["L'abeille danse plus vite", "L'abeille bourdonne plus fort", "Le frétillement dure plus longtemps", "L'abeille tourne dans les deux sens"], answer: 2 },
      { q: "En plus de la direction, qu'est-ce qui aide les abeilles à trouver le bon pré ?", options: ["Le parfum des fleurs sur la danseuse", "La couleur de leurs ailes", "Un bruit très fort", "Des traces sur le rayon"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Année bissextile",
    title: "Pourquoi il existe des années bissextiles",
    paragraphs: [
      "L'année qui règle le retour des saisons dure environ 365,2422 jours, et non 365 tout rond. Ce quart de jour en trop semble négligeable, mais un calendrier sans correction prendrait du retard sur la nature d'environ un jour tous les quatre ans.",
      "En 46 avant notre ère, Jules César imposa une règle simple : tous les quatre ans, on ajoute un jour. L'année moyenne durait alors 365,25 jours, soit une dizaine de minutes de trop. Au XVIe siècle, l'équinoxe de printemps s'était décalé de près de dix jours.",
      "En 1582, le pape Grégoire XIII fit réformer le calendrier : on supprima dix jours d'octobre et on précisa la règle. Les années divisibles par cent ne sont bissextiles que si elles sont aussi divisibles par quatre cents. Voilà pourquoi 1900 n'a pas été bissextile, alors que 2000 l'a été.",
    ],
    questions: [
      { q: "Pourquoi un calendrier de 365 jours se décale-t-il lentement par rapport aux saisons ?", options: ["La Terre tourne plus lentement", "La vraie année dure un peu plus de 365 jours", "Les mois n'ont pas le même nombre de jours", "L'équinoxe recule d'une semaine par an"], answer: 1 },
      { q: "Laquelle de ces années n'a pas été bissextile ?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Combien de jours la réforme de 1582 a-t-elle supprimés ?", options: ["Trois", "Sept", "Dix", "Trente"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Phares",
    title: "La lentille qui éclaira les côtes",
    paragraphs: [
      "Pendant longtemps, la lumière des phares fut trop faible. Au début, on brûlait du bois et du charbon au sommet des tours, puis des lampes à huile devant des miroirs de métal. Mais une grande partie de la lumière partait vers le ciel ou se perdait dans le métal.",
      "En 1822, le physicien français Augustin Fresnel proposa une autre solution. Une lentille ordinaire de cette taille aurait été énorme et très lourde, et le verre épais aurait absorbé la lumière. Fresnel comprit que seule la surface courbe d'une lentille dévie la lumière. Il découpa donc la lentille en anneaux minces, disposés en gradins autour d'une petite lentille centrale. L'ensemble agissait comme une lentille géante, mais avec beaucoup moins de verre.",
      "La première lentille de Fresnel fut installée en 1823 au phare de Cordouan, à l'embouchure de la Gironde. Les navires voyaient désormais la lumière de bien plus loin. Aujourd'hui, l'idée de Fresnel se retrouve dans les feux tricolores, les phares de voiture et les loupes plates en plastique.",
    ],
    questions: [
      { q: "Quelle était l'idée principale de Fresnel ?", options: ["Le métal réfléchit mieux que le verre", "Seule la surface courbe d'une lentille dévie la lumière", "L'huile brûle plus fort que le charbon", "Les phares doivent être plus hauts"], answer: 1 },
      { q: "Où la première lentille de Fresnel a-t-elle été installée ?", options: ["Dans un port près de Paris", "Sur la côte anglaise", "Au phare de Cordouan, en Gironde", "Dans un phare en Bretagne"], answer: 2 },
      { q: "Où retrouve-t-on aujourd'hui l'idée de Fresnel ?", options: ["Dans les montres", "Dans les feux tricolores et les phares de voiture", "Dans les boussoles", "Dans les voiles"], answer: 1 },
    ],
  },
];

const FR_STRINGS: Strings = {
  chooseText: "Choisissez un texte",
  text: "Texte :",
  bestLabel: "Record :",
  best: (w) => `${w} mots/min`,
  intro: (title, words) =>
    `« ${title} », ${words} mots. Lisez à votre rythme habituel, comme si vous vouliez retenir ce que vous lisez. Répondez ensuite à trois questions sans regarder le texte.`,
  start: "Commencer la lecture",
  done: "J'ai fini",
  quizHint: "Répondez à trois questions sans regarder le texte.",
  seeResult: "Voir le résultat",
  yourSpeed: "Votre vitesse de lecture",
  wpm: "mots/min",
  summary: (w, secs) => `${w} mots en ${secs} s · compréhension : `,
  understanding: (c, n) => `${c} sur ${n}`,
  average: (n) => `Référence (à voix haute) ${n}`,
  verdict: {
    skim: "C'est beaucoup plus rapide qu'une lecture normale : vous avez sans doute survolé le texte.",
    missed: "Quelques détails vous ont échappé. La vitesse ne compte qu'avec la compréhension : réessayez un peu plus lentement.",
    slow: "Un rythme plus lent que la fourchette habituelle. C'est normal pour une lecture attentive, et sur des textes faciles la vitesse augmente avec la pratique.",
    typical: (lo, hi) => `Dans la fourchette habituelle des adultes : environ de ${lo} à ${hi} mots par minute.`,
    fast: "Plus rapide que la plupart des adultes, avec une bonne compréhension.",
  },
  answer: "Réponse :",
  another: "Autre texte",
  again: "Relire",
  note: (skim) =>
    `Le chrono tourne de « Commencer la lecture » à « J'ai fini ». Votre meilleur résultat est enregistré sur l'appareil si vous répondez juste à au moins deux questions sur trois et ne dépassez pas ${skim} mots par minute (au-delà, c'est du survol). La référence de 195 mots par minute est la norme de lecture à voix haute des adultes de 18 à 35 ans dans l'étude IReST ; en lecture silencieuse, la plupart lisent plus vite.`,
};

const FR_READING: ReadingLocale = {
  average: 195,
  typical: [150, 250],
  skim: 700,
  scaleMax: 600,
  passages: FR_PASSAGES,
  strings: FR_STRINGS,
};

// Polski (02.12.2026): 🔒 norma IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2):
// polski 166 słów/min, 18–35 lat, czytanie NA GŁOS — skala mówi to wprost. Teksty napisane po polsku
// (nie tłumaczone), słowa liczone z tekstu.
const PL_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Pszczoły",
    title: "Taniec pszczół",
    paragraphs: [
      "Kiedy pszczoła miodna znajdzie łąkę pełną kwiatów, nie zatrzymuje odkrycia dla siebie. Po powrocie do ula wykonuje na pionowym plastrze taniec, który pokazuje towarzyszkom, dokąd lecieć. Odczytał go austriacki badacz Karl von Frisch, który w 1973 roku otrzymał za to Nagrodę Nobla w dziedzinie fizjologii lub medycyny.",
      "Jeśli kwiaty rosną blisko ula, pszczoła tańczy w kółko. Przy dalszym pożywieniu przechodzi do tańca wywijanego: przebiega krótki odcinek w linii prostej, poruszając odwłokiem, wraca łukiem i powtarza całą drogę.",
      "Kierunek prostego odcinka zdradza, gdzie jest pożywienie. Pionowo w górę oznacza „leć w stronę słońca”, a odchylenie o czterdzieści stopni w prawo — „leć czterdzieści stopni na prawo od słońca”. Czas wywijania mówi o odległości: im dłużej pszczoła się trzęsie, tym dalej są kwiaty.",
      "Ponieważ słońce przesuwa się po niebie, pszczoły stale poprawiają kierunek. Tancerka nosi też na sobie zapach kwiatów, który pomaga rozpoznać właściwą łąkę.",
    ],
    questions: [
      { q: "Co zdradza kierunek prostego odcinka tańca?", options: ["Jak daleko jest pożywienie", "W którą stronę względem słońca jest pożywienie", "Ile nektaru mają kwiaty", "Ile pszczół ma wylecieć"], answer: 1 },
      { q: "Jak taniec pokazuje, że kwiaty są daleko?", options: ["Pszczoła tańczy szybciej", "Pszczoła głośniej brzęczy", "Wywijanie trwa dłużej", "Pszczoła kręci się w obie strony"], answer: 2 },
      { q: "Co oprócz kierunku pomaga pszczołom znaleźć właściwą łąkę?", options: ["Zapach kwiatów na tancerce", "Kolor ich skrzydeł", "Głośny dźwięk", "Ślady na plastrze"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Rok przestępny",
    title: "Skąd się wziął rok przestępny",
    paragraphs: [
      "Rok, według którego powracają pory roku, trwa około 365,2422 dnia, a nie równe 365 dni. Ta dodatkowa ćwiartka doby wydaje się drobiazgiem, ale kalendarz bez poprawki spóźniałby się względem przyrody mniej więcej o jeden dzień co cztery lata.",
      "W 46 roku przed naszą erą Juliusz Cezar wprowadził prostą zasadę: co cztery lata dodaje się jeden dzień. Przeciętny rok trwał wtedy 365,25 dnia, czyli był za długi o około jedenaście minut. Do XVI wieku równonoc wiosenna przesunęła się prawie o dziesięć dni.",
      "W 1582 roku papież Grzegorz XIII zarządził reformę kalendarza: usunięto dziesięć dni października i doprecyzowano zasadę. Lata podzielne przez sto są przestępne tylko wtedy, gdy dzielą się także przez czterysta. Dlatego rok 1900 nie był przestępny, a rok 2000 był.",
    ],
    questions: [
      { q: "Dlaczego kalendarz z 365 dniami powoli rozjeżdża się z porami roku?", options: ["Ziemia obraca się wolniej", "Prawdziwy rok jest trochę dłuższy niż 365 dni", "Miesiące mają różną liczbę dni", "Równonoc przesuwa się o tydzień na rok"], answer: 1 },
      { q: "Który z tych lat nie był przestępny?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Ile dni usunięto podczas reformy w 1582 roku?", options: ["Trzy", "Siedem", "Dziesięć", "Trzydzieści"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Latarnie",
    title: "Soczewka, która oświetliła wybrzeża",
    paragraphs: [
      "Przez długi czas światło latarni morskich było za słabe. Na początku na wieżach palono drewno i węgiel, później lampy olejne z metalowymi lustrami. Mimo to dużo światła uciekało w niebo albo ginęło w metalu.",
      "W 1822 roku francuski fizyk Augustin Fresnel zaproponował inne rozwiązanie. Zwykła soczewka takiej wielkości byłaby ogromna i ciężka, a gruba warstwa szkła pochłaniałaby światło. Fresnel zrozumiał, że światło załamuje tylko zakrzywiona powierzchnia soczewki. Podzielił więc soczewkę na cienkie pierścienie i ułożył je schodkowo wokół małej soczewki środkowej. Całość działała jak olbrzymia soczewka, ale wymagała dużo mniej szkła.",
      "Pierwszą soczewkę Fresnela zamontowano w 1823 roku w latarni Cordouan we Francji. Statki widziały odtąd światło z dużo większej odległości. Dziś pomysł Fresnela znajdziemy w sygnalizacji świetlnej, reflektorach samochodów i płaskich plastikowych lupach.",
    ],
    questions: [
      { q: "Na czym polegał główny pomysł Fresnela?", options: ["Metal odbija lepiej niż szkło", "Światło załamuje tylko zakrzywiona powierzchnia soczewki", "Olej pali się jaśniej niż węgiel", "Latarnie powinny być wyższe"], answer: 1 },
      { q: "Gdzie zamontowano pierwszą soczewkę Fresnela?", options: ["W porcie pod Paryżem", "Na wybrzeżu Anglii", "W latarni Cordouan we Francji", "W latarni na Helu"], answer: 2 },
      { q: "Gdzie dziś wykorzystuje się pomysł Fresnela?", options: ["W zegarkach", "W sygnalizacji świetlnej i reflektorach samochodów", "W kompasach", "W żaglach"], answer: 1 },
    ],
  },
];

const PL_STRINGS: Strings = {
  chooseText: "Wybierz tekst",
  text: "Tekst:",
  bestLabel: "Rekord:",
  best: (w) => `${w} słów/min`,
  intro: (title, words) =>
    `„${title}”, ${words} słów. Czytaj w swoim zwykłym tempie, tak żeby zapamiętać treść. Potem odpowiedz na trzy pytania bez zaglądania do tekstu.`,
  start: "Zacznij czytać",
  done: "Gotowe",
  quizHint: "Odpowiedz na trzy pytania bez zaglądania do tekstu.",
  seeResult: "Pokaż wynik",
  yourSpeed: "Twoja szybkość czytania",
  wpm: "słów/min",
  summary: (w, secs) => `${w} słów w ${secs} s · rozumienie: `,
  understanding: (c, n) => `${c} z ${n}`,
  average: (n) => `Punkt odniesienia (na głos) ${n}`,
  verdict: {
    skim: "To dużo szybciej niż zwykłe czytanie — tekst został raczej przejrzany.",
    missed: "Kilka szczegółów umknęło. Szybkość liczy się tylko razem z rozumieniem — spróbuj trochę wolniej.",
    slow: "Tempo wolniejsze niż typowy przedział. Przy uważnym czytaniu to normalne, a przy łatwych tekstach szybkość rośnie z praktyką.",
    typical: (lo, hi) => `W typowym przedziale dla dorosłych: mniej więcej od ${lo} do ${hi} słów na minutę.`,
    fast: "Szybciej niż większość dorosłych, i to z dobrym rozumieniem.",
  },
  answer: "Odpowiedź:",
  another: "Inny tekst",
  again: "Czytaj jeszcze raz",
  note: (skim) =>
    `Czas liczy się od „Zacznij czytać” do „Gotowe”. Najlepszy wynik zapisuje się na urządzeniu, jeśli dobrze odpowiesz na co najmniej dwa z trzech pytań i nie przekroczysz ${skim} słów na minutę (powyżej to przeglądanie). Punkt odniesienia 166 słów na minutę to norma czytania na głos dorosłych w wieku 18–35 lat z badania IReST; po cichu większość osób czyta szybciej.`,
};

const PL_READING: ReadingLocale = {
  average: 166,
  typical: [130, 230],
  skim: 700,
  scaleMax: 600,
  passages: PL_PASSAGES,
  strings: PL_STRINGS,
};

// Nederlands (02.12.2026): 🔒 norm IReST (Trauzettel-Klosinski & Dietz, 2012, IOVS 53(9):5452–5461, Table 2):
// Nederlands 202 woorden/min, 18–35 jaar, HARDOP lezen — de schaal zegt dat expliciet. Teksten in het Nederlands
// geschreven (niet vertaald), woorden geteld uit de tekst.
const NL_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Bijen",
    title: "De dans van de bijen",
    paragraphs: [
      "Als een honingbij een wei vol bloemen vindt, houdt ze die ontdekking niet voor zichzelf. Terug in de kast voert ze op de verticale raat een dans uit die haar zusters laat zien waar ze heen moeten vliegen. De Oostenrijkse onderzoeker Karl von Frisch ontcijferde die dans en kreeg daarvoor in 1973 de Nobelprijs voor Fysiologie of Geneeskunde.",
      "Liggen de bloemen dicht bij de kast, dan danst de bij in een rondje. Voor voedsel verder weg schakelt ze over op de kwispeldans: ze loopt een kort stuk rechtdoor terwijl ze met haar achterlijf schudt, keert in een boog terug en herhaalt het hele traject.",
      "De richting van het rechte stuk verraadt waar het voedsel is. Recht omhoog betekent ‘vlieg naar de zon’, veertig graden naar rechts betekent ‘vlieg veertig graden rechts van de zon’. Hoe lang de bij kwispelt, zegt iets over de afstand: hoe langer het schudden duurt, hoe verder weg de bloemen.",
      "Omdat de zon langs de hemel schuift, passen de bijen de richting steeds aan. De danseres draagt bovendien de geur van de bloemen bij zich, en die helpt de anderen de juiste wei te herkennen.",
    ],
    questions: [
      { q: "Wat verraadt de richting van het rechte stuk van de dans?", options: ["Hoe ver het voedsel is", "In welke richting ten opzichte van de zon het voedsel ligt", "Hoeveel nectar de bloemen hebben", "Hoeveel bijen moeten uitvliegen"], answer: 1 },
      { q: "Hoe laat de dans zien dat de bloemen ver weg zijn?", options: ["De bij danst sneller", "De bij zoemt harder", "Het kwispelen duurt langer", "De bij draait in beide richtingen"], answer: 2 },
      { q: "Wat helpt de bijen naast de richting om de juiste wei te vinden?", options: ["De geur van de bloemen op de danseres", "De kleur van hun vleugels", "Een hard geluid", "Sporen op de raat"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Schrikkeljaar",
    title: "Waarom er schrikkeljaren zijn",
    paragraphs: [
      "Het jaar waarin de seizoenen terugkeren duurt ongeveer 365,2422 dagen, niet precies 365. Dat extra kwart dag lijkt een kleinigheid, maar een kalender zonder correctie zou ongeveer één dag per vier jaar achter gaan lopen op de natuur.",
      "In 46 voor Christus voerde Julius Caesar een eenvoudige regel in: elke vier jaar komt er een dag bij. Het gemiddelde jaar duurde toen 365,25 dagen en was dus ongeveer elf minuten te lang. Tegen de zestiende eeuw was de lente-equinox bijna tien dagen verschoven.",
      "In 1582 liet paus Gregorius XIII de kalender hervormen: tien dagen in oktober werden geschrapt en de regel werd aangescherpt. Jaren die deelbaar zijn door honderd, zijn alleen een schrikkeljaar als ze ook deelbaar zijn door vierhonderd. Daarom was 1900 geen schrikkeljaar, maar 2000 wel.",
    ],
    questions: [
      { q: "Waarom loopt een kalender van 365 dagen langzaam uit de pas met de seizoenen?", options: ["De aarde draait langzamer", "Het echte jaar is iets langer dan 365 dagen", "Maanden hebben een verschillend aantal dagen", "De equinox verschuift een week per jaar"], answer: 1 },
      { q: "Welk van deze jaren was geen schrikkeljaar?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Hoeveel dagen werden bij de hervorming van 1582 geschrapt?", options: ["Drie", "Zeven", "Tien", "Dertig"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Vuurtorens",
    title: "De lens die de kusten verlichtte",
    paragraphs: [
      "Lange tijd was het licht van vuurtorens te zwak. Eerst brandden er hout en kolen boven op de torens, later olielampen met metalen spiegels. Toch ging een groot deel van het licht de lucht in of verdween het in het metaal.",
      "In 1822 bedacht de Franse natuurkundige Augustin Fresnel iets anders. Een gewone lens van die grootte zou enorm en loodzwaar zijn, en het dikke glas zou veel licht opslokken. Fresnel begreep dat alleen het gebogen oppervlak van een lens het licht afbuigt. Hij verdeelde de lens daarom in dunne ringen en zette die trapsgewijs rond een kleine middenlens. Het geheel werkte als een reusachtige lens, maar met veel minder glas.",
      "De eerste fresnellens werd in 1823 geplaatst in de vuurtoren van Cordouan in Frankrijk. Schepen zagen het licht voortaan van veel verder weg. Tegenwoordig vind je het idee van Fresnel terug in verkeerslichten, autokoplampen en platte plastic vergrootglazen.",
    ],
    questions: [
      { q: "Wat was het belangrijkste idee van Fresnel?", options: ["Metaal weerkaatst beter dan glas", "Alleen het gebogen oppervlak van een lens buigt het licht af", "Olie brandt feller dan kolen", "Vuurtorens moeten hoger zijn"], answer: 1 },
      { q: "Waar werd de eerste fresnellens geplaatst?", options: ["In een haven bij Parijs", "Aan de Engelse kust", "In de vuurtoren van Cordouan in Frankrijk", "In de vuurtoren van Scheveningen"], answer: 2 },
      { q: "Waar wordt het idee van Fresnel nu gebruikt?", options: ["In horloges", "In verkeerslichten en autokoplampen", "In kompassen", "In zeilen"], answer: 1 },
    ],
  },
];

const NL_STRINGS: Strings = {
  chooseText: "Kies een tekst",
  text: "Tekst:",
  bestLabel: "Record:",
  best: (w) => `${w} woorden/min`,
  intro: (title, words) =>
    `‘${title}’, ${words} woorden. Lees in je gewone tempo, alsof je de inhoud wilt onthouden. Beantwoord daarna drie vragen zonder in de tekst te kijken.`,
  start: "Begin met lezen",
  done: "Klaar",
  quizHint: "Beantwoord drie vragen zonder in de tekst te kijken.",
  seeResult: "Toon resultaat",
  yourSpeed: "Je leessnelheid",
  wpm: "woorden/min",
  summary: (w, secs) => `${w} woorden in ${secs} s · begrip: `,
  understanding: (c, n) => `${c} van ${n}`,
  average: (n) => `Referentie (hardop) ${n}`,
  verdict: {
    skim: "Dat is veel sneller dan gewoon lezen: waarschijnlijk is de tekst vooral gescand.",
    missed: "Er zijn een paar details ontsnapt. Snelheid telt alleen samen met begrip: probeer het iets langzamer.",
    slow: "Een tempo onder de gebruikelijke marge. Bij aandachtig lezen is dat normaal, en bij makkelijke teksten groeit de snelheid met oefening.",
    typical: (lo, hi) => `Binnen de gebruikelijke marge voor volwassenen: ongeveer ${lo} tot ${hi} woorden per minuut.`,
    fast: "Sneller dan de meeste volwassenen, en met goed begrip.",
  },
  answer: "Antwoord:",
  another: "Andere tekst",
  again: "Opnieuw lezen",
  note: (skim) =>
    `De tijd loopt van ‘Begin met lezen’ tot ‘Klaar’. Je beste resultaat wordt op het apparaat bewaard als je minstens twee van de drie vragen goed hebt en niet sneller leest dan ${skim} woorden per minuut (daarboven is het scannen). De referentie van 202 woorden per minuut is de norm voor hardop lezen door volwassenen van 18 tot 35 jaar uit het IReST-onderzoek; stil lezen de meeste mensen sneller.`,
};

const NL_READING: ReadingLocale = {
  average: 202,
  typical: [160, 260],
  skim: 700,
  scaleMax: 600,
  passages: NL_PASSAGES,
  strings: NL_STRINGS,
};

const TR_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Arılar",
    title: "Arıların dansı",
    paragraphs: [
      "Bir bal arısı çiçeklerle dolu bir çayır bulduğunda bu keşfi kendine saklamaz. Kovana döner ve dikey peteğin üzerinde, kız kardeşlerine nereye uçmaları gerektiğini gösteren bir dans yapar. Bu dansı Avusturyalı araştırmacı Karl von Frisch çözdü ve 1973'te Fizyoloji veya Tıp alanında Nobel Ödülü aldı.",
      "Çiçekler kovana yakınsa arı daireler çizerek dans eder. Daha uzaktaki yiyecek için sallanma dansına geçer: karnını sallayarak kısa bir mesafe dümdüz yürür, bir yay çizerek geri döner ve aynı yolu yeniden tekrarlar.",
      "Düz bölümün yönü yiyeceğin nerede olduğunu ele verir. Dümdüz yukarı “güneşe doğru uç” demektir, sağa kırk derece “güneşin kırk derece sağına uç” demektir. Arının ne kadar uzun sallandığı ise mesafeyle ilgili bilgi verir: sallanma ne kadar uzun sürerse çiçekler o kadar uzaktadır.",
      "Güneş gökyüzünde ilerlediği için arılar yönü sürekli düzeltir. Dansçı ayrıca çiçeklerin kokusunu da üzerinde taşır; bu koku, diğerlerinin doğru çayırı tanımasına yardım eder.",
    ],
    questions: [
      { q: "Dansın düz bölümünün yönü neyi gösterir?", options: ["Yiyeceğin ne kadar uzakta olduğunu", "Yiyeceğin güneşe göre hangi yönde olduğunu", "Çiçeklerde ne kadar nektar olduğunu", "Kaç arının uçması gerektiğini"], answer: 1 },
      { q: "Dans, çiçeklerin uzakta olduğunu nasıl gösterir?", options: ["Arı daha hızlı dans eder", "Arı daha yüksek sesle vızıldar", "Sallanma daha uzun sürer", "Arı iki yöne de döner"], answer: 2 },
      { q: "Yönün yanı sıra arıların doğru çayırı bulmasına ne yardım eder?", options: ["Dansçının üzerindeki çiçek kokusu", "Kanatlarının rengi", "Yüksek bir ses", "Petekteki izler"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Artık yıl",
    title: "Artık yıllar neden var",
    paragraphs: [
      "Mevsimlerin geri döndüğü yıl tam 365 gün değil, yaklaşık 365,2422 gün sürer. Bu fazladan çeyrek gün önemsiz görünür, ama düzeltilmeyen bir takvim doğanın yaklaşık her dört yılda bir gün gerisinde kalırdı.",
      "Jül Sezar MÖ 46'da basit bir kural getirdi: her dört yılda bir, takvime bir gün eklenecekti. Böylece ortalama yıl 365,25 gün sürdü ve gerçek yıldan yaklaşık on bir dakika uzun oldu. On altıncı yüzyıla gelindiğinde ilkbahar ekinoksu neredeyse on gün kaymıştı.",
      "Papa XIII. Gregorius 1582'de takvimi yeniden düzenletti: ekim ayından on gün çıkarıldı ve kural sıkılaştırıldı. Yüze bölünebilen yıllar ancak dört yüze de bölünebiliyorsa artık yıl olur. Bu yüzden 1900 artık yıl değildi, 2000 ise artık yıldı.",
    ],
    questions: [
      { q: "365 günlük bir takvim neden mevsimlerin gerisinde kalır?", options: ["Dünya daha yavaş döner", "Gerçek yıl 365 günden biraz uzundur", "Ayların gün sayısı farklıdır", "Ekinoks her yıl bir hafta kayar"], answer: 1 },
      { q: "Bu yıllardan hangisi artık yıl değildi?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "1582 düzenlemesinde kaç gün çıkarıldı?", options: ["Üç", "Yedi", "On", "Otuz"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Deniz fenerleri",
    title: "Kıyıları aydınlatan mercek",
    paragraphs: [
      "Uzun süre deniz fenerlerinin ışığı çok zayıftı. Önce kulelerin tepesinde odun ve kömür yakıldı, sonra metal aynalı yağ lambaları kullanıldı. Yine de ışığın büyük kısmı gökyüzüne gidiyor ya da metalde kayboluyordu.",
      "Fransız fizikçi Augustin Fresnel 1822'de başka bir şey düşündü. O büyüklükte sıradan bir mercek devasa ve çok ağır olur, kalın cam da ışığın çoğunu yutardı. Fresnel, ışığı yalnızca merceğin eğri yüzeyinin büktüğünü anladı. Bu yüzden merceği ince halkalara böldü ve bunları küçük bir orta merceğin çevresine basamak basamak yerleştirdi. Bütün, dev bir mercek gibi çalışıyordu ama çok daha az cam içeriyordu.",
      "İlk Fresnel merceği 1823'te Fransa'daki Cordouan Deniz Feneri'ne yerleştirildi. Gemiler ışığı artık çok daha uzaktan görebiliyordu. Bugün Fresnel'in fikrini trafik ışıklarında, otomobil farlarında ve düz plastik büyüteçlerde bulabilirsin.",
    ],
    questions: [
      { q: "Fresnel'in temel fikri neydi?", options: ["Metal ışığı camdan iyi yansıtır", "Işığı yalnızca merceğin eğri yüzeyi büker", "Yağ kömürden parlak yanar", "Fenerler daha yüksek olmalı"], answer: 1 },
      { q: "İlk Fresnel merceği nereye yerleştirildi?", options: ["Paris yakınındaki bir limana", "İngiltere kıyısına", "Fransa'daki Cordouan Deniz Feneri'ne", "İstanbul'daki Kız Kulesi'ne"], answer: 2 },
      { q: "Fresnel'in fikri bugün nerede kullanılıyor?", options: ["Saatlerde", "Trafik ışıklarında ve otomobil farlarında", "Pusulalarda", "Yelkenlerde"], answer: 1 },
    ],
  },
];

const TR_STRINGS: Strings = {
  chooseText: "Bir metin seç",
  text: "Metin:",
  bestLabel: "Rekor:",
  best: (w) => `${w} kelime/dk`,
  intro: (title, words) =>
    `“${title}”, ${words} kelime. Her zamanki hızında, içeriği hatırlamak ister gibi oku. Sonra metne bakmadan üç soruyu cevapla.`,
  start: "Okumaya başla",
  done: "Bitti",
  quizHint: "Metne bakmadan üç soruyu cevapla.",
  seeResult: "Sonucu göster",
  yourSpeed: "Okuma hızın",
  wpm: "kelime/dk",
  summary: (w, secs) => `${secs} saniyede ${w} kelime · anlama: `,
  understanding: (c, n) => `${n} sorudan ${c}`,
  average: (n) => `Referans (sesli) ${n}`,
  verdict: {
    skim: "Bu, normal okumadan çok daha hızlı: büyük olasılıkla metne göz gezdirdin.",
    missed: "Birkaç ayrıntı kaçtı. Hız ancak anlamayla birlikte değerlidir: biraz daha yavaş dene.",
    slow: "Olağan aralığın altında bir hız. Dikkatli okurken bu normaldir; kolay metinlerde hız pratikle artar.",
    typical: (lo, hi) => `Yetişkinler için olağan aralıkta: dakikada yaklaşık ${lo} ila ${hi} kelime.`,
    fast: "Yetişkinlerin çoğundan hızlı, üstelik iyi anlayarak.",
  },
  answer: "Cevap:",
  another: "Başka metin",
  again: "Yeniden oku",
  note: (skim) =>
    `Süre “Okumaya başla”dan “Bitti”ye kadar işler. Üç sorudan en az ikisini doğru cevaplarsan ve dakikada ${skim} kelimeden hızlı okumazsan (bunun üstü göz gezdirmedir) en iyi sonucun cihazda saklanır. Dakikada 166 kelimelik referans, IReST araştırmasında 18–35 yaş arası yetişkinlerin Türkçe sesli okuma normudur; sessiz okurken çoğu insan daha hızlıdır.`,
};

const TR_READING: ReadingLocale = {
  average: 166,
  typical: [130, 230],
  skim: 700,
  scaleMax: 600,
  passages: TR_PASSAGES,
  strings: TR_STRINGS,
};

const SV_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Bin",
    title: "Binas dans",
    paragraphs: [
      "När ett honungsbi hittar en äng full av blommor behåller det inte upptäckten för sig själv. Tillbaka i kupan utför det en dans på den lodräta vaxkakan som visar systrarna vart de ska flyga. Den österrikiske forskaren Karl von Frisch tolkade dansen och fick Nobelpriset i fysiologi eller medicin 1973.",
      "Ligger blommorna nära kupan dansar biet i en ring. För mat längre bort går det över till vickdansen: det går en kort sträcka rakt fram medan det skakar bakkroppen, vänder i en båge och upprepar hela banan.",
      "Riktningen på den raka delen avslöjar var maten finns. Rakt uppåt betyder ”flyg mot solen”, fyrtio grader åt höger betyder ”flyg fyrtio grader till höger om solen”. Hur länge biet vickar säger något om avståndet: ju längre skakningen pågår, desto längre bort är blommorna.",
      "Eftersom solen vandrar över himlen justerar bina hela tiden riktningen. Dansaren bär dessutom med sig doften av blommorna, och den hjälper de andra att känna igen rätt äng.",
    ],
    questions: [
      { q: "Vad avslöjar riktningen på dansens raka del?", options: ["Hur långt bort maten är", "Åt vilket håll från solen maten finns", "Hur mycket nektar blommorna har", "Hur många bin som ska flyga ut"], answer: 1 },
      { q: "Hur visar dansen att blommorna är långt bort?", options: ["Biet dansar snabbare", "Biet surrar högre", "Vickandet pågår längre", "Biet vänder åt båda hållen"], answer: 2 },
      { q: "Vad hjälper bina att hitta rätt äng förutom riktningen?", options: ["Blommornas doft på dansaren", "Vingarnas färg", "Ett högt ljud", "Spår på vaxkakan"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Skottår",
    title: "Varför det finns skottår",
    paragraphs: [
      "Året då årstiderna kommer tillbaka är ungefär 365,2422 dagar långt, inte exakt 365. Den extra kvartsdagen verkar obetydlig, men en kalender utan korrigering skulle hamna ungefär en dag efter naturen vart fjärde år.",
      "År 46 före Kristus införde Julius Caesar en enkel regel: vart fjärde år läggs en dag till. Det genomsnittliga året blev då 365,25 dagar och alltså ungefär elva minuter för långt. På 1500-talet hade vårdagjämningen förskjutits nästan tio dagar.",
      "År 1582 lät påven Gregorius XIII reformera kalendern: tio dagar i oktober ströks och regeln skärptes. År som är delbara med hundra blir skottår bara om de också är delbara med fyrahundra. Därför var 1900 inget skottår, men 2000 var det.",
    ],
    questions: [
      { q: "Varför halkar en kalender på 365 dagar långsamt efter årstiderna?", options: ["Jorden snurrar långsammare", "Det verkliga året är lite längre än 365 dagar", "Månaderna har olika många dagar", "Dagjämningen flyttar sig en vecka per år"], answer: 1 },
      { q: "Vilket av de här åren var inget skottår?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Hur många dagar ströks vid reformen 1582?", options: ["Tre", "Sju", "Tio", "Trettio"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Fyrar",
    title: "Linsen som lyste upp kusterna",
    paragraphs: [
      "Länge var fyrarnas ljus för svagt. Först brann ved och kol uppe i tornen, senare oljelampor med metallspeglar. Ändå gick en stor del av ljuset upp i luften eller försvann i metallen.",
      "År 1822 kom den franske fysikern Augustin Fresnel på något annat. En vanlig lins i den storleken skulle bli enorm och tung, och det tjocka glaset skulle svälja mycket ljus. Fresnel insåg att det bara är linsens krökta yta som bryter ljuset. Därför delade han linsen i tunna ringar och placerade dem trappstegsvis runt en liten mittlins. Helheten fungerade som en jättelik lins, men med mycket mindre glas.",
      "Den första fresnellinsen sattes 1823 i fyren Cordouan i Frankrike. Fartygen kunde nu se ljuset från mycket längre håll. I dag finns Fresnels idé i trafikljus, billyktor och platta förstoringsglas av plast.",
    ],
    questions: [
      { q: "Vad var Fresnels viktigaste idé?", options: ["Metall reflekterar bättre än glas", "Bara linsens krökta yta bryter ljuset", "Olja brinner starkare än kol", "Fyrar måste vara högre"], answer: 1 },
      { q: "Var placerades den första fresnellinsen?", options: ["I en hamn nära Paris", "På Englands kust", "I fyren Cordouan i Frankrike", "I Långe Jan på Öland"], answer: 2 },
      { q: "Var används Fresnels idé i dag?", options: ["I armbandsur", "I trafikljus och billyktor", "I kompasser", "I segel"], answer: 1 },
    ],
  },
];

const SV_STRINGS: Strings = {
  chooseText: "Välj en text",
  text: "Text:",
  bestLabel: "Rekord:",
  best: (w) => `${w} ord/min`,
  intro: (title, words) =>
    `”${title}”, ${words} ord. Läs i din vanliga takt, som om du ville komma ihåg innehållet. Svara sedan på tre frågor utan att titta i texten.`,
  start: "Börja läsa",
  done: "Klar",
  quizHint: "Svara på tre frågor utan att titta i texten.",
  seeResult: "Visa resultat",
  yourSpeed: "Din läshastighet",
  wpm: "ord/min",
  summary: (w, secs) => `${w} ord på ${secs} s · förståelse: `,
  understanding: (c, n) => `${c} av ${n}`,
  average: (n) => `Referens (högt) ${n}`,
  verdict: {
    skim: "Det är mycket snabbare än vanlig läsning: troligen skummade du texten.",
    missed: "Några detaljer slank förbi. Hastighet räknas bara tillsammans med förståelse: prova lite långsammare.",
    slow: "En takt under det vanliga spannet. Vid noggrann läsning är det normalt, och med lätta texter ökar hastigheten med övning.",
    typical: (lo, hi) => `Inom det vanliga spannet för vuxna: ungefär ${lo} till ${hi} ord per minut.`,
    fast: "Snabbare än de flesta vuxna, och med god förståelse.",
  },
  answer: "Svar:",
  another: "En annan text",
  again: "Läs igen",
  note: (skim) =>
    `Tiden går från ”Börja läsa” till ”Klar”. Ditt bästa resultat sparas på enheten om du har minst två av tre rätt och inte läser snabbare än ${skim} ord per minut (där börjar skumläsning). Referensen 199 ord per minut är normen för högläsning på svenska hos vuxna 18–35 år i IReST-studien; tyst läser de flesta snabbare.`,
};

const SV_READING: ReadingLocale = {
  average: 199,
  typical: [160, 260],
  skim: 700,
  scaleMax: 600,
  passages: SV_PASSAGES,
  strings: SV_STRINGS,
};

const FI_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Mehiläiset",
    title: "Mehiläisten tanssi",
    paragraphs: [
      "Kun tarhamehiläinen löytää niityn täynnä kukkia, se ei pidä löytöä omana tietonaan. Pesään palattuaan se tanssii pystysuoralla vahakennolla ja kertoo sisarilleen, minne lentää. Itävaltalainen tutkija Karl von Frisch selvitti tanssin merkityksen ja sai siitä fysiologian tai lääketieteen Nobelin palkinnon vuonna 1973.",
      "Jos kukat ovat lähellä pesää, mehiläinen tanssii ympyrää. Kauempana olevasta ruoasta se kertoo heiluntatanssilla: se kulkee lyhyen matkan suoraan eteenpäin ja heiluttaa samalla takaruumistaan, kääntyy kaarella takaisin ja toistaa koko radan.",
      "Suoran osuuden suunta paljastaa, missä ruoka on. Suoraan ylös tarkoittaa ”lennä kohti aurinkoa”, neljäkymmentä astetta oikealle tarkoittaa ”lennä neljäkymmentä astetta auringosta oikealle”. Heilunnan kesto kertoo etäisyydestä: mitä pidempään heilunta jatkuu, sitä kauempana kukat ovat.",
      "Koska aurinko liikkuu taivaalla, mehiläiset korjaavat suuntaa koko ajan. Tanssija kantaa lisäksi mukanaan kukkien tuoksua, ja se auttaa muita tunnistamaan oikean niityn.",
    ],
    questions: [
      { q: "Mitä tanssin suoran osuuden suunta kertoo?", options: ["Kuinka kaukana ruoka on", "Mihin suuntaan auringosta ruoka on", "Kuinka paljon mettä kukissa on", "Montako mehiläistä lähtee lentoon"], answer: 1 },
      { q: "Miten tanssi kertoo, että kukat ovat kaukana?", options: ["Mehiläinen tanssii nopeammin", "Mehiläinen surisee kovempaa", "Heilunta kestää pidempään", "Mehiläinen kääntyy molempiin suuntiin"], answer: 2 },
      { q: "Mikä suunnan lisäksi auttaa löytämään oikean niityn?", options: ["Kukkien tuoksu tanssijassa", "Siipien väri", "Kova ääni", "Jäljet vahakennossa"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Karkausvuosi",
    title: "Miksi on karkausvuosia",
    paragraphs: [
      "Vuosi, jonka kuluessa vuodenajat palaavat, on noin 365,2422 päivää pitkä, ei tasan 365. Ylimääräinen neljännespäivä tuntuu vähäpätöiseltä, mutta ilman korjausta kalenteri jäisi luonnosta noin päivän jälkeen joka neljäs vuosi.",
      "Vuonna 46 ennen ajanlaskun alkua Julius Caesar otti käyttöön yksinkertaisen säännön: joka neljäs vuosi lisätään yksi päivä. Keskimääräisestä vuodesta tuli 365,25 päivää, siis noin yksitoista minuuttia liian pitkä. 1500-luvulla kevätpäiväntasaus oli siirtynyt jo lähes kymmenen päivää.",
      "Vuonna 1582 paavi Gregorius XIII uudisti kalenterin: lokakuusta poistettiin kymmenen päivää, ja sääntöä tiukennettiin. Sadalla jaolliset vuodet ovat karkausvuosia vain, jos ne ovat jaollisia myös neljälläsadalla. Siksi vuosi 1900 ei ollut karkausvuosi, mutta vuosi 2000 oli.",
      "Gregoriaaninen vuosi on keskimäärin 365,2425 päivää. Se poikkeaa todellisesta vain noin 26 sekuntia vuodessa, mikä kertyy yhdeksi päiväksi vasta noin 3 000 vuodessa. Ruotsi, johon Suomi silloin kuului, siirtyi uuteen kalenteriin vasta vuonna 1753.",
    ],
    questions: [
      { q: "Miksi 365 päivän kalenteri jää vähitellen jälkeen vuodenajoista?", options: ["Maa pyörii hitaammin", "Todellinen vuosi on hieman yli 365 päivää", "Kuukausissa on eri määrä päiviä", "Päiväntasaus siirtyy viikon vuodessa"], answer: 1 },
      { q: "Mikä näistä vuosista ei ollut karkausvuosi?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Montako päivää poistettiin vuoden 1582 uudistuksessa?", options: ["Kolme", "Seitsemän", "Kymmenen", "Kolmekymmentä"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Majakat",
    title: "Linssi, joka valaisi rannikot",
    paragraphs: [
      "Majakoiden valo oli pitkään liian heikkoa. Ensin tornien huipulla poltettiin puuta ja hiiltä, myöhemmin öljylamppuja metallipeilien edessä. Silti suuri osa valosta karkasi taivaalle tai hävisi metalliin.",
      "Vuonna 1822 ranskalainen fyysikko Augustin Fresnel keksi toisen ratkaisun. Tavallisesta linssistä olisi tullut tarvittavan kokoisena valtava ja raskas, ja paksu lasi olisi niellyt paljon valoa. Fresnel oivalsi, että valoa taittaa vain linssin kaareva pinta. Hän jakoi linssin ohuiksi renkaiksi ja asetti ne porrasmaisesti pienen keskilinssin ympärille. Kokonaisuus toimi kuin jättimäinen linssi, mutta lasia tarvittiin paljon vähemmän.",
      "Ensimmäinen fresnelinlinssi asennettiin vuonna 1823 Cordouanin majakkaan Ranskassa. Laivat näkivät valon nyt paljon kauempaa. Nykyään Fresnelin ajatus elää liikennevaloissa, auton valoissa ja litteissä muovisissa suurennuslaseissa.",
    ],
    questions: [
      { q: "Mikä oli Fresnelin tärkein oivallus?", options: ["Metalli heijastaa paremmin kuin lasi", "Valoa taittaa vain linssin kaareva pinta", "Öljy palaa kirkkaammin kuin hiili", "Majakoiden pitää olla korkeampia"], answer: 1 },
      { q: "Mihin ensimmäinen fresnelinlinssi asennettiin?", options: ["Satamaan Pariisin lähellä", "Englannin rannikolle", "Cordouanin majakkaan Ranskassa", "Bengtskärin majakkaan"], answer: 2 },
      { q: "Missä Fresnelin ajatusta käytetään nykyään?", options: ["Rannekelloissa", "Liikennevaloissa ja auton valoissa", "Kompasseissa", "Purjeissa"], answer: 1 },
    ],
  },
];

const FI_STRINGS: Strings = {
  chooseText: "Valitse teksti",
  text: "Teksti:",
  bestLabel: "Ennätys:",
  best: (w) => `${w} sanaa/min`,
  intro: (title, words) =>
    `”${title}”, ${words} sanaa. Lue tavalliseen tahtiisi, ikään kuin haluaisit muistaa sisällön. Vastaa sitten kolmeen kysymykseen katsomatta tekstiä.`,
  start: "Aloita lukeminen",
  done: "Valmis",
  quizHint: "Vastaa kolmeen kysymykseen katsomatta tekstiä.",
  seeResult: "Näytä tulos",
  yourSpeed: "Lukunopeutesi",
  wpm: "sanaa/min",
  summary: (w, secs) => `${w} sanaa ${secs} sekunnissa · ymmärrys: `,
  understanding: (c, n) => `${c}/${n}`,
  average: (n) => `Vertailu (ääneen) ${n}`,
  verdict: {
    skim: "Tämä on paljon nopeampaa kuin tavallinen lukeminen: luultavasti silmäilit tekstin.",
    missed: "Muutama yksityiskohta jäi huomaamatta. Nopeus merkitsee jotain vain yhdessä ymmärryksen kanssa: kokeile hieman hitaammin.",
    slow: "Tahti on tavallisen vaihteluvälin alapuolella. Huolellisessa lukemisessa se on normaalia, ja helpoilla teksteillä nopeus kasvaa harjoittelemalla.",
    typical: (lo, hi) => `Aikuisten tavallisella vaihteluvälillä: noin ${lo}–${hi} sanaa minuutissa.`,
    fast: "Nopeampi kuin useimmat aikuiset, ja hyvällä ymmärryksellä.",
  },
  answer: "Vastaus:",
  another: "Toinen teksti",
  again: "Lue uudelleen",
  note: (skim) =>
    `Aika kulkee painikkeesta ”Aloita lukeminen” painikkeeseen ”Valmis”. Paras tuloksesi tallentuu laitteeseen, jos vastaat oikein vähintään kahteen kolmesta kysymyksestä etkä lue nopeammin kuin ${skim} sanaa minuutissa (siitä alkaa silmäily). Vertailuluku 161 sanaa minuutissa on IReST-tutkimuksen suomen kielen ääneenlukunormi 18–35-vuotiaille aikuisille; hiljaa luettaessa useimmat ovat nopeampia.`,
};

// IReST (Trauzettel-Klosinski & Dietz 2012, IOVS 53(9):5452–5461, taulukko 2): suomi 161 sanaa/min ääneen, 18–35 v.
// Suomen sanat ovat pitkiä (taivutus, yhdyssanat), siksi luku on pienempi kuin ruotsissa tai englannissa.
const FI_READING: ReadingLocale = {
  average: 161,
  typical: [125, 220],
  skim: 650,
  scaleMax: 600,
  passages: FI_PASSAGES,
  strings: FI_STRINGS,
};

// Slovenščina (04.12.2026): besedila napisana v slovenščini (ne prevedena), dejstva kot v drugih jezikih.
const SL_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "Čebele",
    title: "Čebelji ples",
    paragraphs: [
      "Ko čebela delavka najde travnik, poln cvetov, najdbe ne obdrži zase. Po vrnitvi v panj na navpičnem satju zapleše ples, ki sestram pove, kam naj letijo. Pomen plesa je razvozlal avstrijski raziskovalec Karl von Frisch in zanj leta 1973 prejel Nobelovo nagrado za fiziologijo ali medicino.",
      "Če cvetovi rastejo blizu panja, čebela pleše v krogu. Za oddaljeno pašo preide na zibajoči ples: preteče kratko ravno pot in pri tem ziblje zadek z ene strani na drugo, nato se v loku vrne na začetek in vse ponovi.",
      "Smer ravnega dela pove, kje je hrana. Naravnost navzgor po satju pomeni »leti proti soncu«, odklon za štirideset stopinj v desno pa »leti štirideset stopinj desno od sonca«. Trajanje zibanja pove razdaljo: dlje ko čebela ziblje, dlje so cvetovi.",
      "Ker se sonce po nebu premika, čebele smer ves čas popravljajo. Plesalka na sebi prinese tudi vonj cvetov, ki drugim pomaga prepoznati pravi travnik.",
    ],
    questions: [
      { q: "Kaj sporoča smer ravnega dela plesa?", options: ["Kako daleč je hrana", "V kateri smeri glede na sonce je hrana", "Koliko nektarja je v cvetovih", "Koliko čebel naj odleti"], answer: 1 },
      { q: "Kako ples pove, da so cvetovi daleč?", options: ["Čebela pleše hitreje", "Čebela glasneje brenči", "Zibanje traja dlje", "Čebela se vrti v obe smeri"], answer: 2 },
      { q: "Kaj poleg smeri pomaga najti pravi travnik?", options: ["Vonj cvetov na plesalki", "Barva njenih kril", "Glasen zvok", "Sledi na satju"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "Prestopno leto",
    title: "Zakaj imamo prestopna leta",
    paragraphs: [
      "Leto, v katerem se zvrstijo letni časi, traja približno 365,2422 dneva, ne natanko 365. Odvečna četrtina dneva se zdi malenkost, a koledar brez popravkov bi za naravo zaostal približno za dan vsaka štiri leta.",
      "Julij Cezar je leta 46 pred našim štetjem uvedel preprosto pravilo: vsako četrto leto se doda en dan. Povprečno leto je tako trajalo 365,25 dneva, približno enajst minut predolgo. Do 16. stoletja se je pomladno enakonočje premaknilo že za skoraj deset dni.",
      "Leta 1582 je papež Gregor XIII. izvedel reformo: iz oktobra so izpustili deset dni, pravilo pa so zaostrili. Leta, deljiva s sto, so prestopna le, če so deljiva tudi s štiristo. Zato leto 1900 ni bilo prestopno, leto 2000 pa je bilo.",
      "Gregorijansko leto traja v povprečju 365,2425 dneva. Od pravega se razlikuje le za približno 26 sekund na leto, kar se v cel dan nabere šele v približno 3000 letih.",
    ],
    questions: [
      { q: "Zakaj koledar s 365 dnevi počasi zaostaja za letnimi časi?", options: ["Zemlja se vrti počasneje", "Pravo leto je nekoliko daljše od 365 dni", "Meseci imajo različno število dni", "Enakonočje se vsako leto premakne za teden"], answer: 1 },
      { q: "Katero od teh let ni bilo prestopno?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "Koliko dni so izpustili pri reformi leta 1582?", options: ["Tri", "Sedem", "Deset", "Trideset"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "Svetilniki",
    title: "Leča, ki je razsvetlila obale",
    paragraphs: [
      "Svetloba svetilnikov je bila dolgo prešibka. Najprej so na vrhu stolpov kurili les in premog, pozneje so postavili oljne svetilke s kovinskimi zrcali. Kljub temu je velik del svetlobe ušel v nebo ali se izgubil v kovini.",
      "Leta 1822 je francoski fizik Augustin Jean Fresnel predlagal drugačno rešitev. Navadna leča tolikšne velikosti bi bila ogromna in težka, debelo steklo pa bi pogoltnilo veliko svetlobe. Fresnel je opazil, da svetlobo lomi le ukrivljena površina leče. Lečo je razdelil na tanke obroče in jih stopničasto razvrstil okoli majhne osrednje leče. Celota je delovala kot velikanska leča, a je potrebovala veliko manj stekla.",
      "Prvo Fresnelovo lečo so leta 1823 namestili v svetilnik Cordouan v Franciji. Ladje so svetlobo zdaj videle veliko dlje. Danes Fresnelova zamisel živi v semaforjih, žarometih in tankih plastičnih povečevalnih steklih.",
    ],
    questions: [
      { q: "Kaj je bilo Fresnelovo ključno spoznanje?", options: ["Kovina odbija bolje kot steklo", "Svetlobo lomi le ukrivljena površina leče", "Olje gori svetleje kot premog", "Svetilniki morajo biti višji"], answer: 1 },
      { q: "Kam so namestili prvo Fresnelovo lečo?", options: ["V pristanišče blizu Pariza", "Na angleško obalo", "V svetilnik Cordouan v Franciji", "V piranski svetilnik"], answer: 2 },
      { q: "Kje Fresnelovo zamisel uporabljajo danes?", options: ["V ročnih urah", "V semaforjih in žarometih", "V kompasih", "V jadrih"], answer: 1 },
    ],
  },
];

const SL_STRINGS: Strings = {
  chooseText: "Izberi besedilo",
  text: "Besedilo:",
  bestLabel: "Rekord:",
  best: (w) => `${w} besed/min`,
  intro: (title, words) =>
    `»${title}«, ${words} besed. Beri v običajnem tempu, tako da si zapomniš vsebino. Nato odgovori na tri vprašanja brez gledanja v besedilo.`,
  start: "Začni brati",
  done: "Končano",
  quizHint: "Ne glej v besedilo in odgovori na tri vprašanja.",
  seeResult: "Pokaži rezultat",
  yourSpeed: "Tvoja hitrost branja",
  wpm: "besed/min",
  summary: (w, secs) => `${w} besed v ${secs} s · razumevanje: `,
  understanding: (c, n) => `${c} od ${n}`,
  average: (n) => `primerjava (na glas) ${n}`,
  verdict: {
    skim: "To je veliko hitreje od običajnega branja: najverjetneje je šlo za preletavanje besedila.",
    missed: "Nekaj podrobnosti je ušlo. Hitrost branja nekaj pomeni le skupaj z razumevanjem: poskusi še enkrat, malo počasneje.",
    slow: "Počasneje od običajnega razpona. Za pozorno branje je to povsem v redu, na lahkih besedilih pa hitrost z vajo raste.",
    typical: (lo, hi) => `V običajnem razponu za odrasle: približno od ${lo} do ${hi} besed na minuto.`,
    fast: "Hitreje od večine odraslih, in to z dobrim razumevanjem.",
  },
  answer: "Odgovor:",
  another: "Drugo besedilo",
  again: "Preberi znova",
  note: (skim) =>
    `Čas teče od gumba »Začni brati« do gumba »Končano«. Najboljši rezultat se shrani v tej napravi, če pravilno odgovoriš vsaj na dve od treh vprašanj in ne bereš hitreje od ${skim} besed na minuto (od tam naprej je to preletavanje). Primerjava 180 besed na minuto je norma glasnega branja v slovenščini za odrasle od 18 do 35 let iz raziskave IReST; potiho večina bere hitreje.`,
};

// IReST (Trauzettel-Klosinski & Dietz 2012, IOVS 53(9):5452–5461, Table 2): slovenščina 180 besed/min na glas, 18–35 let.
const SL_READING: ReadingLocale = {
  average: 180,
  typical: [145, 245],
  skim: 700,
  scaleMax: 600,
  passages: SL_PASSAGES,
  strings: SL_STRINGS,
};

// العربية (05.12.2026): نصوص مكتوبة بالعربية (لا مترجمة)، والحقائق كما في اللغات الأخرى. الكلمة في العربية أكثف من
// الإنجليزية (حروف العطف والجر وأداة التعريف تتصل بالكلمة)، لذا عدد الكلمات أقل لنص بالحجم نفسه.
const AR_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "النحل",
    title: "رقصة النحل",
    paragraphs: [
      "حين تعثر النحلة العاملة على مرج مليء بالأزهار لا تحتفظ باكتشافها لنفسها. تعود إلى الخلية وترقص على قرص الشمع رقصة تخبر أخواتها إلى أين يطرن. فكّ العالم النمساوي كارل فون فريش معنى هذه الرقصة، ونال عنها جائزة نوبل في الطب عام 1973.",
      "إذا كانت الأزهار قريبة من الخلية رقصت النحلة في دائرة. أما إذا كان الغذاء بعيدًا فتنتقل إلى الرقصة الاهتزازية: تمشي خطًا مستقيمًا قصيرًا وهي تهز بطنها يمينًا ويسارًا، ثم تعود في قوس إلى نقطة البداية وتكرر ذلك.",
      "اتجاه الخط المستقيم يدل على مكان الغذاء. الصعود مباشرة إلى أعلى القرص يعني «طيري نحو الشمس»، والميل أربعين درجة إلى اليمين يعني «طيري بزاوية أربعين درجة يمين الشمس». ومدة الاهتزاز تدل على المسافة: كلما طال الاهتزاز كانت الأزهار أبعد.",
      "ولأن الشمس تتحرك في السماء، تصحّح النحلات الاتجاه باستمرار. وتحمل الراقصة على جسمها رائحة الأزهار أيضًا، فتساعد الأخريات على معرفة المرج الصحيح.",
    ],
    questions: [
      { q: "ماذا يخبر اتجاه الخط المستقيم في الرقصة؟", options: ["كم يبعد الغذاء", "اتجاه الغذاء بالنسبة إلى الشمس", "كمية الرحيق في الأزهار", "عدد النحلات التي يجب أن تطير"], answer: 1 },
      { q: "كيف تخبر الرقصة أن الأزهار بعيدة؟", options: ["ترقص النحلة أسرع", "يعلو طنين النحلة", "يطول الاهتزاز", "تدور النحلة في الاتجاهين"], answer: 2 },
      { q: "ما الذي يساعد، إلى جانب الاتجاه، على إيجاد المرج الصحيح؟", options: ["رائحة الأزهار على الراقصة", "لون جناحيها", "صوت عالٍ", "آثار على قرص الشمع"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "السنة الكبيسة",
    title: "لماذا توجد سنوات كبيسة",
    paragraphs: [
      "تستغرق السنة التي تتعاقب فيها الفصول نحو 365.2422 يومًا، لا 365 يومًا بالضبط. يبدو ربع اليوم الزائد أمرًا صغيرًا، لكن تقويمًا بلا تصحيح كان سيتأخر عن الطبيعة يومًا كاملًا كل أربع سنوات تقريبًا.",
      "في عام 46 قبل الميلاد وضع يوليوس قيصر قاعدة بسيطة: يُضاف يوم واحد كل أربع سنوات. فصار متوسط السنة 365.25 يومًا، أي أطول من اللازم بنحو إحدى عشرة دقيقة. وبحلول القرن السادس عشر كان الاعتدال الربيعي قد انزاح عشرة أيام تقريبًا.",
      "في عام 1582 أجرى البابا غريغوريوس الثالث عشر إصلاحًا: حُذفت عشرة أيام من شهر أكتوبر، وشُدّدت القاعدة. فالسنوات التي تقبل القسمة على مئة لا تكون كبيسة إلا إذا قبلت القسمة على أربعمئة أيضًا. لذلك لم تكن سنة 1900 كبيسة، بينما كانت سنة 2000 كبيسة.",
      "يبلغ متوسط السنة الغريغورية 365.2425 يومًا. ولا يختلف عن السنة الحقيقية إلا بنحو 26 ثانية في العام، وهو فرق لا يتراكم ليصبح يومًا كاملًا إلا بعد نحو ثلاثة آلاف سنة.",
    ],
    questions: [
      { q: "لماذا يتأخر تقويم من 365 يومًا ببطء عن الفصول؟", options: ["لأن الأرض تدور أبطأ", "لأن السنة الحقيقية أطول قليلًا من 365 يومًا", "لأن عدد أيام الشهور مختلف", "لأن الاعتدال ينزاح أسبوعًا كل عام"], answer: 1 },
      { q: "أي هذه السنوات لم تكن كبيسة؟", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "كم يومًا حُذف في إصلاح عام 1582؟", options: ["ثلاثة", "سبعة", "عشرة", "ثلاثون"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "المنارات",
    title: "العدسة التي أضاءت السواحل",
    paragraphs: [
      "ظل ضوء المنارات ضعيفًا زمنًا طويلًا. في البداية كانوا يشعلون الخشب والفحم في أعلى الأبراج، ثم ركّبوا مصابيح زيت بمرايا معدنية. ومع ذلك كان جزء كبير من الضوء يضيع في السماء أو يمتصه المعدن.",
      "في عام 1822 اقترح الفيزيائي الفرنسي أوغستان جان فرينل حلًا مختلفًا. فالعدسة العادية بهذا الحجم كانت ستكون ضخمة وثقيلة، والزجاج السميك يبتلع كثيرًا من الضوء. لاحظ فرينل أن الضوء لا ينكسر إلا عند سطح العدسة المنحني، فقسّم العدسة إلى حلقات رفيعة ورتّبها على شكل درجات حول عدسة صغيرة في الوسط. عملت المجموعة كلها كعدسة عملاقة، لكنها احتاجت إلى زجاج أقل بكثير.",
      "رُكّبت أول عدسة فرينل عام 1823 في منارة كوردوان في فرنسا، فصارت السفن ترى الضوء من مسافة أبعد بكثير. واليوم تعيش فكرة فرينل في إشارات المرور وكشافات السيارات والعدسات المكبّرة البلاستيكية الرقيقة.",
    ],
    questions: [
      { q: "ما الملاحظة الأساسية التي توصّل إليها فرينل؟", options: ["المعدن يعكس أفضل من الزجاج", "الضوء لا ينكسر إلا عند سطح العدسة المنحني", "الزيت يشتعل أسطع من الفحم", "يجب أن تكون المنارات أعلى"], answer: 1 },
      { q: "أين رُكّبت أول عدسة فرينل؟", options: ["في ميناء قرب باريس", "على الساحل الإنجليزي", "في منارة كوردوان في فرنسا", "في منارة الإسكندرية"], answer: 2 },
      { q: "أين تُستخدم فكرة فرينل اليوم؟", options: ["في ساعات اليد", "في إشارات المرور وكشافات السيارات", "في البوصلات", "في أشرعة السفن"], answer: 1 },
    ],
  },
];

const AR_STRINGS: Strings = {
  chooseText: "اختر نصًا",
  text: "النص:",
  bestLabel: "أفضل نتيجة:",
  best: (w) => `${w} كلمة/دقيقة`,
  intro: (title, words) =>
    `«${title}»، ${countAr(words, "كلمة واحدة", "كلمتان", "كلمات", "كلمة")}. اقرأ بسرعتك المعتادة، كأنك تريد أن تتذكّر ما قرأت. ثم أجب عن ثلاثة أسئلة دون الرجوع إلى النص.`,
  start: "ابدأ القراءة",
  done: "انتهيت من القراءة",
  quizHint: "دون الرجوع إلى النص، أجب عن ثلاثة أسئلة.",
  seeResult: "اعرض النتيجة",
  yourSpeed: "سرعة قراءتك",
  wpm: "كلمة/دقيقة",
  summary: (w, secs) => `${countAr(w, "كلمة واحدة", "كلمتان", "كلمات", "كلمة")} في ${secs} ث · الفهم: `,
  understanding: (c, n) => `${c} من ${n}`,
  average: (n) => `للمقارنة (بصوت عالٍ) ${n}`,
  verdict: {
    skim: "هذا أسرع بكثير من القراءة العادية، فالأرجح أنك تصفّحت النص تصفّحًا.",
    missed: "فاتتك بعض التفاصيل. سرعة القراءة لا تعني شيئًا دون فهم، فحاول مرة أخرى بتمهّل أكبر.",
    slow: "أبطأ من النطاق المعتاد. هذا طبيعي تمامًا في القراءة المتأنية، والتمرّن على نصوص سهلة يرفع السرعة.",
    typical: (lo, hi) => `ضمن النطاق المعتاد لدى البالغين: من ${lo} إلى ${hi} كلمة في الدقيقة تقريبًا.`,
    fast: "أسرع من معظم البالغين، ومع فهم جيد.",
  },
  answer: "الإجابة:",
  another: "نص آخر",
  again: "اقرأ مجددًا",
  note: (skim) =>
    `يبدأ التوقيت عند «ابدأ القراءة» وينتهي عند «انتهيت من القراءة». تُحفظ أفضل سرعة على هذا الجهاز إذا أجبت إجابة صحيحة عن سؤالين من ثلاثة على الأقل ولم تتجاوز ${skim} كلمة في الدقيقة (ما فوق ذلك تصفّح لا قراءة). رقم المقارنة 138 كلمة في الدقيقة هو معيار القراءة بصوت عالٍ بالعربية لدى البالغين من 18 إلى 35 عامًا من دراسة IReST؛ أما القراءة الصامتة فأسرع لدى معظم الناس.`,
};

// IReST (Trauzettel-Klosinski & Dietz 2012, IOVS 53(9):5452–5461, Table 2): العربية 138 كلمة/دقيقة بصوت عالٍ، 18–35 عامًا.
// أدنى رقم بين لغات الدراسة الـ17: الكلمة العربية تحمل حروف العطف والجر وأداة التعريف، فهي «أطول» من الإنجليزية.
const AR_READING: ReadingLocale = {
  average: 138,
  typical: [105, 190],
  skim: 550,
  scaleMax: 500,
  passages: AR_PASSAGES,
  strings: AR_STRINGS,
};

// עברית: IReST (Trauzettel-Klosinski & Dietz 2012, IOVS 53(9):5452–5461, Table 2) — 187 מילים בדקה בקול, גילאי 18–35.
// הטקסטים נכתבו בעברית (לא תורגמו), כ-130–150 מילים. מילה עברית "מכילה" מילות יחס ואת ה' הידיעה — לכן הנורמה נמוכה מהאנגלית.
const HE_PASSAGES: Passage[] = [
  {
    key: "bees",
    label: "דבורים",
    title: "הריקוד של הדבורים",
    paragraphs: [
      "כשדבורת עבודה מוצאת שדה מלא פרחים, היא לא שומרת את התגלית לעצמה. היא חוזרת לכוורת ורוקדת על חלת הדבש ריקוד שמספר לאחיותיה לאן לעוף. המדען האוסטרי קרל פון פריש פענח את הריקוד הזה במשך עשרות שנים, ובשנת 1973 קיבל עליו פרס נובל.",
      "כשהפרחים קרובים לכוורת, הדבורה רוקדת במעגל. כשהמזון רחוק, היא עוברת לריקוד הכשכוש: הולכת בקו ישר קצר ומנענעת את הבטן מצד לצד, וחוזרת על כך שוב ושוב. ככל שהכשכוש ארוך יותר, כך המזון רחוק יותר.",
      "הכיוון של הקו הישר מראה איפה המזון. עלייה ישר למעלה על החלה פירושה \"לעוף לכיוון השמש\", ונטייה של ארבעים מעלות ימינה פירושה \"לעוף ארבעים מעלות מימין לשמש\".",
      "מכיוון שהשמש זזה בשמים, הדבורים מתקנות את הכיוון כל הזמן. הרקדנית נושאת על גופה גם את ריח הפרחים, וכך עוזרת לאחרות לזהות את השדה הנכון.",
    ],
    questions: [
      { q: "מה מראה הכיוון של הקו הישר בריקוד?", options: ["כמה רחוק המזון", "את כיוון המזון ביחס לשמש", "כמה צוף יש בפרחים", "כמה דבורים צריכות לעוף"], answer: 1 },
      { q: "איך הריקוד מספר שהפרחים רחוקים?", options: ["הדבורה רוקדת מהר יותר", "הזמזום חזק יותר", "הכשכוש ארוך יותר", "הדבורה מסתובבת לשני הכיוונים"], answer: 2 },
      { q: "מה עוד, מלבד הכיוון, עוזר למצוא את השדה הנכון?", options: ["ריח הפרחים על הרקדנית", "צבע הכנפיים", "צליל חזק", "סימנים על חלת הדבש"], answer: 0 },
    ],
  },
  {
    key: "leap",
    label: "שנה מעוברת",
    title: "למה יש שנים מעוברות",
    paragraphs: [
      "השנה שבה העונות חוזרות נמשכת בערך 365.2422 ימים, ולא 365 בדיוק. רבע היום הנוסף נראה זניח, אבל לוח שנה בלי תיקון היה מפגר אחרי הטבע ביום אחד כמעט כל ארבע שנים.",
      "בשנת 46 לפני הספירה קבע יוליוס קיסר כלל פשוט: כל ארבע שנים מוסיפים יום. השנה הממוצעת נעשתה 365.25 ימים, כלומר ארוכה מדי בכאחת עשרה דקות. עד המאה השש עשרה זז יום השוויון באביב בכמעט עשרה ימים.",
      "בשנת 1582 ערך האפיפיור גרגוריוס השלושה עשר רפורמה: עשרה ימים נמחקו מחודש אוקטובר, והכלל הוחמר. שנים שמתחלקות במאה הן מעוברות רק אם הן מתחלקות גם בארבע מאות. לכן 1600 ו-2000 היו מעוברות, ו-1900 לא.",
      "השנה הגרגוריאנית הממוצעת נמשכת 365.2425 ימים. היא שונה מהשנה האמיתית רק בכ-26 שניות, הפרש שיצטבר ליום שלם רק אחרי כשלושת אלפים שנה.",
    ],
    questions: [
      { q: "למה לוח של 365 ימים מפגר לאט אחרי העונות?", options: ["כי כדור הארץ מסתובב לאט יותר", "כי השנה האמיתית קצת יותר ארוכה מ-365 ימים", "כי לחודשים יש מספר ימים שונה", "כי יום השוויון משתנה כל שנה"], answer: 1 },
      { q: "איזו מהשנים האלה לא הייתה מעוברת?", options: ["1600", "1900", "2000", "2024"], answer: 1 },
      { q: "כמה ימים נמחקו ברפורמה של 1582?", options: ["שלושה", "שבעה", "עשרה", "שלושים"], answer: 2 },
    ],
  },
  {
    key: "lighthouse",
    label: "מגדלורים",
    title: "העדשה שהאירה את החופים",
    paragraphs: [
      "במשך זמן רב האור של המגדלורים היה חלש. בהתחלה הדליקו עצים ופחם בראש המגדל, אחר כך התקינו מנורות שמן עם מראות מתכת. ובכל זאת, חלק גדול מהאור הלך לאיבוד בשמים ובמים.",
      "בשנת 1822 הציע הפיזיקאי הצרפתי אוגוסטן ז'אן פרנל פתרון אחר. עדשה רגילה בגודל כזה הייתה עבה וכבדה מאוד, והזכוכית העבה בולעת הרבה אור. פרנל הבין שרק פני השטח המעוגלים של העדשה שוברים את האור. לכן חילק את העדשה לטבעות דקות, כל אחת עם העקומה הנכונה, וסידר אותן במדרגות סביב עדשה קטנה במרכז.",
      "עדשת פרנל הראשונה הותקנה בשנת 1823 במגדלור קורדואן בצרפת, ומאז ספינות ראו את האור ממרחק גדול בהרבה. היום הרעיון של פרנל חי ברמזורים, בפנסי מכוניות ובמקרנים.",
    ],
    questions: [
      { q: "מה ההבנה המרכזית של פרנל?", options: ["מתכת מחזירה אור טוב יותר מזכוכית", "רק פני השטח המעוגלים של העדשה שוברים את האור", "שמן בוער בהיר יותר מפחם", "המגדלור צריך להיות גבוה יותר"], answer: 1 },
      { q: "איפה הותקנה עדשת פרנל הראשונה?", options: ["בנמל ליד פריז", "בחוף האנגלי", "במגדלור קורדואן בצרפת", "במגדלור אלכסנדריה"], answer: 2 },
      { q: "איפה משתמשים היום ברעיון של פרנל?", options: ["בשעוני יד", "ברמזורים ובפנסי מכוניות", "במצפנים", "במפרשים"], answer: 1 },
    ],
  },
];

const HE_STRINGS: Strings = {
  chooseText: "בחירת טקסט",
  text: "טקסט:",
  bestLabel: "שיא:",
  best: (w) => `${w} מילים לדקה`,
  intro: (title, words) =>
    `"${title}", ${words} מילים. קוראים בקצב הרגיל, כאילו רוצים לזכור. אחר כך עונים על שלוש שאלות בלי לחזור לטקסט.`,
  start: "התחלת קריאה",
  done: "סיימתי לקרוא",
  quizHint: "בלי לחזור לטקסט, עונים על שלוש שאלות.",
  seeResult: "לתוצאה",
  yourSpeed: "מהירות הקריאה שלך",
  wpm: "מילים לדקה",
  summary: (w, secs) => `${w} מילים ב-${secs} שנ' · הבנה: `,
  understanding: (c, n) => `${c} מתוך ${n}`,
  average: (n) => `להשוואה (בקול) ${n}`,
  verdict: {
    skim: "זה הרבה מעבר לקצב קריאה רגיל, כך שכנראה זה היה רפרוף.",
    missed: "כמה פרטים התפספסו. מהירות קריאה נחשבת רק עם הבנה, אז כדאי לנסות שוב קצת יותר לאט.",
    slow: "איטי יותר מהטווח הרגיל. זה בסדר גמור בקריאה מעמיקה, ותרגול על טקסטים קלים מעלה את המהירות.",
    typical: (lo, hi) => `בתוך הטווח הרגיל של מבוגרים: בערך ${lo} עד ${hi} מילים לדקה.`,
    fast: "מהר יותר מרוב המבוגרים, עם הבנה טובה.",
  },
  answer: "תשובה:",
  another: "טקסט אחר",
  again: "לקרוא שוב",
  note: (skim) =>
    `השעון רץ מ"התחלת קריאה" עד "סיימתי לקרוא". המהירות הטובה ביותר נשמרת במכשיר הזה אם עונים נכון לפחות על שתיים משלוש השאלות בקצב קריאה אמיתי (עד ${skim} מילים לדקה; מעבר לזה זה רפרוף).`,
};

// IReST he 187 מילים לדקה בקול; טווח רגיל כמו ברוסית (184): 150–250. רפרוף מעל 600.
const HE_READING: ReadingLocale = {
  average: 187,
  typical: [150, 250],
  skim: 600,
  scaleMax: 500,
  passages: HE_PASSAGES,
  strings: HE_STRINGS,
};

const READING: Record<Locale, ReadingLocale> = { en: EN_READING, am: EN_READING, ru: RU_READING, uk: UK_READING, de: DE_READING, es: ES_READING, pt: PT_READING, qa: EN_READING, it: IT_READING, fr: FR_READING, pl: PL_READING, nl: NL_READING , ja: EN_READING, tr: TR_READING, cs: EN_READING, sv: SV_READING, ro: EN_READING, hu: EN_READING, el: EN_READING, id: EN_READING, vi: EN_READING, da: EN_READING, nb: EN_READING, fi: FI_READING, sk: EN_READING, hr: EN_READING, bg: EN_READING, sr: EN_READING, sl: SL_READING, lt: EN_READING, lv: EN_READING, et: EN_READING, ms: EN_READING, ar: AR_READING, fil: EN_READING, ca: EN_READING, he: HE_READING, fa: EN_READING, ur: EN_READING, hi: EN_READING, mr: EN_READING, ne: EN_READING, bn: EN_READING, ta: EN_READING, te: EN_READING, gu: EN_READING, kn: EN_READING, ml: EN_READING, th: EN_READING, ko: EN_READING, pa: EN_READING, km: EN_READING, ky: EN_READING, my: EN_READING, az: EN_READING, be: EN_READING , uz: EN_READING, kk: EN_READING, tg: EN_READING, zh: EN_READING, zhs: EN_READING, is: EN_READING, hy: EN_READING, ka: EN_READING, sw: EN_READING, sq: EN_READING, af: EN_READING, rm: EN_READING, mk: EN_READING, mn: EN_READING, eu: EN_READING, gl: EN_READING, si: EN_READING, zu: EN_READING, lo: EN_READING };

const countWords = (p: Passage) => [p.title, ...p.paragraphs].join(" ").split(/\s+/).filter(Boolean).length;

type Phase = "idle" | "read" | "quiz" | "done";

export function ReadingSpeedTest({ lang = "en" }: { lang?: Locale }) {
  const R = READING[lang];
  const tx = R.strings;
  const PASSAGES = R.passages;
  const AVERAGE = R.average;
  const SKIM = R.skim;
  const bestKey = lang === "en" ? "reading-wpm" : `reading-wpm-${lang}`;
  const [pi, setPi] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [ms, setMs] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>([null, null, null]);
  const [best, setBest] = useState<number | null>(null);
  const startedAt = useRef(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const p = PASSAGES[pi];
  const words = countWords(p);

  useEffect(() => setBest(loadBest(bestKey)), [bestKey]);

  const scrollToBox = () => boxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const start = () => {
    setPicks(p.questions.map(() => null));
    setPhase("read");
    startedAt.current = performance.now();
    requestAnimationFrame(scrollToBox);
  };
  const doneReading = () => {
    setMs(performance.now() - startedAt.current);
    setPhase("quiz");
    requestAnimationFrame(scrollToBox);
  };

  const correct = picks.filter((a, i) => a === p.questions[i].answer).length;
  const wpm = ms > 0 ? Math.round(words / (ms / 60000)) : 0;

  const submit = () => {
    if (correct >= 2 && wpm <= SKIM) setBest(saveBest(bestKey, wpm, "max"));
    setPhase("done");
    requestAnimationFrame(scrollToBox);
  };

  const verdict =
    wpm > SKIM
      ? tx.verdict.skim
      : correct < 2
        ? tx.verdict.missed
        : wpm < R.typical[0]
          ? tx.verdict.slow
          : wpm <= R.typical[1]
            ? tx.verdict.typical(R.typical[0], R.typical[1])
            : tx.verdict.fast;

  const scaleMax = R.scaleMax;
  const pct = (v: number) => `${Math.min(100, (v / scaleMax) * 100)}%`;

  return (
    <div ref={boxRef} className="scroll-mt-24">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={tx.chooseText}>
        <span className="text-sm font-medium text-[var(--color-text-secondary)]">{tx.text}</span>
        {PASSAGES.map((x, i) => (
          <button
            key={x.key}
            type="button"
            disabled={phase === "read" || phase === "quiz"}
            onClick={() => { setPi(i); setPhase("idle"); }}
            aria-pressed={i === pi}
            className={`rounded-full px-3 py-1 text-sm font-semibold disabled:opacity-50 ${i === pi ? "bg-[var(--color-primary)] text-white" : "border border-[var(--color-border)] bg-white text-[var(--color-text)]"}`}
          >
            {x.label}
          </button>
        ))}
        <span className="ms-auto text-sm tabular-nums text-[var(--color-text-secondary)]">
          {best !== null && <>{tx.bestLabel} <strong className="text-[var(--color-text)]">{tx.best(best)}</strong></>}
        </span>
      </div>

      <div className="mt-4 rounded-3xl bg-[var(--color-surface)] p-4 shadow-inner sm:p-6">
        {phase === "idle" && (
          <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 text-center">
            <p className="max-w-sm text-[var(--color-text-secondary)]">
              {tx.intro(p.title, words)}
            </p>
            <button type="button" onClick={start} className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]">
              {tx.start}
            </button>
          </div>
        )}

        {phase === "read" && (
          <article className="mx-auto max-w-[62ch] rounded-2xl bg-white p-5 sm:p-8">
            <h3 className="text-xl font-bold text-[var(--color-text)]">{p.title}</h3>
            {p.paragraphs.map((t, i) => (
              <p key={i} className="mt-4 text-[17px] leading-relaxed text-[var(--color-text)]">{t}</p>
            ))}
            <div className="mt-8 flex justify-center">
              <button type="button" onClick={doneReading} className="btn-gradient rounded-full px-8 py-3 text-lg font-bold text-white shadow-lg">
                {tx.done}
              </button>
            </div>
          </article>
        )}

        {phase === "quiz" && (
          <form
            onSubmit={(e) => { e.preventDefault(); submit(); }}
            className="mx-auto max-w-[62ch] rounded-2xl bg-white p-5 sm:p-8"
          >
            <p className="text-sm font-medium text-[var(--color-text-secondary)]">{tx.quizHint}</p>
            {p.questions.map((q, qi) => (
              <fieldset key={qi} className="mt-6">
                <legend className="font-semibold text-[var(--color-text)]">{qi + 1}. {q.q}</legend>
                <div className="mt-3 grid gap-2">
                  {q.options.map((o, oi) => (
                    <label
                      key={oi}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-[15px] ${picks[qi] === oi ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-[var(--color-border)]"}`}
                    >
                      <input
                        type="radio"
                        name={`q${qi}`}
                        checked={picks[qi] === oi}
                        onChange={() => setPicks((a) => a.map((v, i) => (i === qi ? oi : v)))}
                        className="accent-[var(--color-primary)]"
                      />
                      {o}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <div className="mt-8 flex justify-center">
              <button type="submit" disabled={picks.some((a) => a === null)} className="btn-gradient rounded-full px-8 py-3 text-lg font-bold text-white disabled:opacity-50">
                {tx.seeResult}
              </button>
            </div>
          </form>
        )}

        {phase === "done" && (
          <div className="mx-auto max-w-[62ch] text-center" aria-live="polite">
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">{tx.yourSpeed}</p>
            <p className="mt-1 text-5xl font-extrabold tabular-nums text-[var(--color-text)]">
              {wpm} <span className="text-2xl font-bold">{tx.wpm}</span>
            </p>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              {tx.summary(words, (ms / 1000).toFixed(0))}<strong className="text-[var(--color-text)]">{tx.understanding(correct, p.questions.length)}</strong>
            </p>

            <div className="mx-auto mt-6 max-w-md text-start">
              <div className="relative h-3 rounded-full bg-[var(--color-border)]/60">
                <div className="absolute inset-y-0 inset-s-0 rounded-full bg-[var(--color-primary)]" style={{ width: pct(wpm) }} />
                <div className="absolute -top-1 h-5 w-0.5 bg-[var(--color-text)]" style={{ insetInlineStart: pct(AVERAGE) }} aria-hidden="true" />
              </div>
              <div className="relative mt-1 h-5 text-xs text-[var(--color-text-secondary)]">
                <span className="absolute inset-s-0">0</span>
                <span className="absolute -translate-x-1/2 rtl:translate-x-1/2 whitespace-nowrap" style={{ insetInlineStart: pct(AVERAGE) }}>{tx.average(AVERAGE)}</span>
                <span className="absolute inset-e-0">{scaleMax}+</span>
              </div>
            </div>

            <p className="mt-4 text-[var(--color-text)]">{verdict}</p>

            <ol className="mt-6 space-y-2 text-start text-sm">
              {p.questions.map((q, qi) => {
                const ok = picks[qi] === q.answer;
                return (
                  <li key={qi} className={`rounded-xl px-4 py-2 ${ok ? "bg-[#27AE60]/10" : "bg-[#E74C3C]/10"}`}>
                    <span className="font-semibold">{ok ? "✓" : "✗"} {q.q}</span>
                    {!ok && <span className="block text-[var(--color-text-secondary)]">{tx.answer} {q.options[q.answer]}</span>}
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => { setPi((pi + 1) % PASSAGES.length); setPhase("idle"); }}
                className="btn-gradient rounded-full px-6 py-3 font-bold text-white"
              >
                {tx.another}
              </button>
              <button type="button" onClick={start} className="rounded-full border border-[var(--color-border)] bg-white px-6 py-3 font-bold text-[var(--color-text)]">
                {tx.again}
              </button>
            </div>
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
        {tx.note(SKIM)}
      </p>
    </div>
  );
}
