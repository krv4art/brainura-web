"use client";

// Мини-тест «оцените себя» для статьи /learn/dunning-kruger-effect (ядро — docs/growth/seo/pages/
// learn/dunning-kruger-effect.md в репо приложения): сначала человек угадывает, сколько из 10
// ответит верно, потом отвечает и видит разницу между оценкой и результатом.
//
// Вопросы свои (логика и общая эрудиция), с одним бесспорным ответом. Ответы никуда не уходят:
// ни на сервер, ни в аналитику, ни в localStorage.

import { pluralSl } from "@/lib/plural-sl";
import { countRo } from "@/lib/plural-ro";
import { pluralCs } from "@/lib/plural-cs";
import { pluralRu } from "@/lib/plural-ru";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { pluralPl } from "@/lib/plural-pl";
import { countAr } from "@/lib/plural-ar";

interface Question {
  q: string;
  options: string[];
  /** Индекс верного варианта. */
  answer: number;
}

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
interface Strings {
  title: string;
  intro: string;
  start: string;
  estimateQ: string;
  estimateHint: string;
  progress: (i: number, n: number) => string;
  resultTitle: string;
  guessed: string;
  scored: string;
  verdict: { over: (d: number) => string; under: (d: number) => string; close: string };
  why: string;
  review: string;
  yourAnswer: string;
  correct: string;
  again: string;
  privacy: string;
  questions: Question[];
}

const EN: Strings = {
  title: "Try it on yourself: guess your score first",
  intro: "Ten quick questions on logic and general knowledge. Before you start, predict how many you will get right. At the end you will see the gap between your guess and your score.",
  start: "Start",
  estimateQ: "How many of the 10 questions do you think you will answer correctly?",
  estimateHint: "Pick a number. There is no wrong guess.",
  progress: (i, n) => `Question ${i} of ${n}`,
  resultTitle: "Your guess vs your score",
  guessed: "You guessed",
  scored: "You scored",
  verdict: {
    over: (d) => `You overestimated yourself by ${d} ${d === 1 ? "answer" : "answers"}.`,
    under: (d) => `You underestimated yourself by ${d} ${d === 1 ? "answer" : "answers"}.`,
    close: "Your guess was within one answer of your score. That is good calibration.",
  },
  why: "One quiz says little about you: the effect describes averages across many people, and ten questions are a noisy measure. The useful part is the habit of checking a feeling of confidence against a result.",
  review: "Answers",
  yourAnswer: "your answer",
  correct: "correct",
  again: "Take it again",
  privacy: "Your answers are not sent or saved anywhere.",
  questions: [
    { q: "A notebook and a pen cost $1.10 together. The notebook costs $1.00 more than the pen. How much does the pen cost?", options: ["10 cents", "5 cents", "1 cent", "15 cents"], answer: 1 },
    { q: "5 printers print 5 pages in 5 minutes. How long would 100 printers take to print 100 pages?", options: ["100 minutes", "20 minutes", "5 minutes", "1 minute"], answer: 2 },
    { q: "A patch of algae on a pond doubles in size every day. It covers the whole pond on day 48. On which day did it cover half the pond?", options: ["Day 24", "Day 47", "Day 36", "Day 46"], answer: 1 },
    { q: "Which planet is closest to the Sun?", options: ["Venus", "Mars", "Mercury", "Earth"], answer: 2 },
    { q: "“All roses are flowers. Some flowers fade quickly. So some roses fade quickly.” Does the conclusion follow?", options: ["Yes, it must be true", "No, it does not follow", "Only in summer", "Yes, if there are many roses"], answer: 1 },
    { q: "What number comes next: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anna’s mother has four children: Spring, Summer and Autumn. What is the fourth child’s name?", options: ["Winter", "Anna", "Season", "It cannot be known"], answer: 1 },
    { q: "A clock shows 3:15. What is the angle between the hour and minute hands?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "A fair coin has landed heads five times in a row. What is the chance of heads on the next toss?", options: ["Less than 50%", "Exactly 50%", "More than 50%", "About 3%"], answer: 1 },
    { q: "A light-year is a unit of…", options: ["time", "distance", "speed", "brightness"], answer: 1 },
  ],
};

const RU: Strings = {
  title: "Проверьте на себе: сначала угадайте свой результат",
  intro: "Десять коротких вопросов на логику и эрудицию. Перед началом предскажите, сколько ответов будет верными. В конце увидите разницу между оценкой и результатом.",
  start: "Начать",
  estimateQ: "Как вы думаете, на сколько из 10 вопросов вы ответите верно?",
  estimateHint: "Выберите число. Неправильной догадки тут нет.",
  progress: (i, n) => `Вопрос ${i} из ${n}`,
  resultTitle: "Ваша оценка и ваш результат",
  guessed: "Оценка",
  scored: "Результат",
  verdict: {
    over: (d) => `Вы переоценили себя на ${d} ${plural(d, "ответ", "ответа", "ответов")}.`,
    under: (d) => `Вы недооценили себя на ${d} ${plural(d, "ответ", "ответа", "ответов")}.`,
    close: "Оценка разошлась с результатом не больше чем на один ответ. Это хорошая калибровка.",
  },
  why: "Один тест мало что говорит о вас: эффект описывает средние по многим людям, а десять вопросов — шумная мерка. Полезно другое — привычка сверять ощущение уверенности с результатом.",
  review: "Ответы",
  yourAnswer: "ваш ответ",
  correct: "верно",
  again: "Пройти ещё раз",
  privacy: "Ответы никуда не отправляются и не сохраняются.",
  questions: [
    { q: "Тетрадь и ручка вместе стоят 110 рублей. Тетрадь дороже ручки на 100 рублей. Сколько стоит ручка?", options: ["10 рублей", "5 рублей", "1 рубль", "15 рублей"], answer: 1 },
    { q: "5 принтеров печатают 5 страниц за 5 минут. За сколько минут 100 принтеров напечатают 100 страниц?", options: ["За 100 минут", "За 20 минут", "За 5 минут", "За 1 минуту"], answer: 2 },
    { q: "Пятно водорослей на пруду каждый день вырастает вдвое. Весь пруд оно закрывает на 48-й день. В какой день оно закрывало половину пруда?", options: ["На 24-й", "На 47-й", "На 36-й", "На 46-й"], answer: 1 },
    { q: "Какая планета ближе всех к Солнцу?", options: ["Венера", "Марс", "Меркурий", "Земля"], answer: 2 },
    { q: "«Все розы — цветы. Некоторые цветы быстро вянут. Значит, некоторые розы быстро вянут». Следует ли вывод из посылок?", options: ["Да, это обязательно так", "Нет, не следует", "Только летом", "Да, если роз много"], answer: 1 },
    { q: "Какое число следующее: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "У мамы Анны четверо детей: Весна, Лето и Осень. Как зовут четвёртого?", options: ["Зима", "Анна", "Сезон", "Узнать нельзя"], answer: 1 },
    { q: "Часы показывают 3:15. Какой угол между часовой и минутной стрелками?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Честная монета пять раз подряд упала орлом. Какова вероятность орла при следующем броске?", options: ["Меньше 50 %", "Ровно 50 %", "Больше 50 %", "Около 3 %"], answer: 1 },
    { q: "Световой год — это единица…", options: ["времени", "расстояния", "скорости", "яркости"], answer: 1 },
  ],
};

const UK: Strings = {
  title: "Перевірте на собі: спершу вгадайте свій результат",
  intro: "Десять коротких запитань на логіку й ерудицію. Перед початком передбачте, скільки відповідей будуть правильними. Наприкінці побачите різницю між оцінкою і результатом.",
  start: "Почати",
  estimateQ: "Як ви думаєте, на скільки з 10 запитань ви відповісте правильно?",
  estimateHint: "Оберіть число. Неправильної здогадки тут немає.",
  progress: (i, n) => `Запитання ${i} з ${n}`,
  resultTitle: "Ваша оцінка і ваш результат",
  guessed: "Оцінка",
  scored: "Результат",
  verdict: {
    over: (d) => `Ви переоцінили себе на ${d} ${plural(d, "відповідь", "відповіді", "відповідей")}.`,
    under: (d) => `Ви недооцінили себе на ${d} ${plural(d, "відповідь", "відповіді", "відповідей")}.`,
    close: "Оцінка розійшлася з результатом не більше ніж на одну відповідь. Це добре калібрування.",
  },
  why: "Один тест мало що каже про вас: ефект описує середні значення для багатьох людей, а десять запитань — шумна мірка. Корисне інше — звичка звіряти відчуття впевненості з результатом.",
  review: "Відповіді",
  yourAnswer: "ваша відповідь",
  correct: "правильно",
  again: "Пройти ще раз",
  privacy: "Відповіді нікуди не надсилаються і не зберігаються.",
  questions: [
    { q: "Зошит і ручка разом коштують 110 гривень. Зошит дорожчий за ручку на 100 гривень. Скільки коштує ручка?", options: ["10 гривень", "5 гривень", "1 гривню", "15 гривень"], answer: 1 },
    { q: "5 принтерів друкують 5 сторінок за 5 хвилин. За скільки хвилин 100 принтерів надрукують 100 сторінок?", options: ["За 100 хвилин", "За 20 хвилин", "За 5 хвилин", "За 1 хвилину"], answer: 2 },
    { q: "Пляма водоростей на ставку щодня збільшується вдвічі. Увесь ставок вона вкриває на 48-й день. Якого дня вона вкривала половину ставка?", options: ["На 24-й", "На 47-й", "На 36-й", "На 46-й"], answer: 1 },
    { q: "Яка планета найближча до Сонця?", options: ["Венера", "Марс", "Меркурій", "Земля"], answer: 2 },
    { q: "«Усі троянди — квіти. Деякі квіти швидко в’януть. Отже, деякі троянди швидко в’януть». Чи випливає висновок із засновків?", options: ["Так, це обов’язково так", "Ні, не випливає", "Лише влітку", "Так, якщо троянд багато"], answer: 1 },
    { q: "Яке число наступне: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "У мами Анни четверо дітей: Весна, Літо й Осінь. Як звуть четверту дитину?", options: ["Зима", "Анна", "Сезон", "Дізнатися неможливо"], answer: 1 },
    { q: "Годинник показує 3:15. Який кут між годинною і хвилинною стрілками?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Чесна монета п’ять разів поспіль упала гербом. Яка ймовірність герба при наступному киданні?", options: ["Менше 50 %", "Рівно 50 %", "Більше 50 %", "Близько 3 %"], answer: 1 },
    { q: "Світловий рік — це одиниця…", options: ["часу", "відстані", "швидкості", "яскравості"], answer: 1 },
  ],
};

/** Русский и украинский плюрал: 1 ответ, 2 ответа, 5 ответов. */
function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

const DE: Strings = {
  title: "Probieren Sie es selbst: Schätzen Sie zuerst Ihr Ergebnis",
  intro: "Zehn kurze Fragen zu Logik und Allgemeinwissen. Schätzen Sie vor dem Start, wie viele Sie richtig beantworten. Am Ende sehen Sie den Abstand zwischen Schätzung und Ergebnis.",
  start: "Start",
  estimateQ: "Wie viele der 10 Fragen werden Sie wohl richtig beantworten?",
  estimateHint: "Wählen Sie eine Zahl. Eine falsche Schätzung gibt es nicht.",
  progress: (i, n) => `Frage ${i} von ${n}`,
  resultTitle: "Ihre Schätzung und Ihr Ergebnis",
  guessed: "Geschätzt",
  scored: "Erreicht",
  verdict: {
    over: (d) => `Sie haben sich um ${d} ${d === 1 ? "Antwort" : "Antworten"} überschätzt.`,
    under: (d) => `Sie haben sich um ${d} ${d === 1 ? "Antwort" : "Antworten"} unterschätzt.`,
    close: "Ihre Schätzung lag höchstens eine Antwort neben dem Ergebnis. Das ist eine gute Selbsteinschätzung.",
  },
  why: "Ein einzelnes Quiz sagt wenig über Sie aus: Der Effekt beschreibt Durchschnitte über viele Menschen, und zehn Fragen sind ein grobes Maß. Nützlich ist die Gewohnheit, ein Gefühl von Sicherheit mit einem Ergebnis abzugleichen.",
  review: "Antworten",
  yourAnswer: "Ihre Antwort",
  correct: "richtig",
  again: "Noch einmal",
  privacy: "Ihre Antworten werden nirgendwohin gesendet und nicht gespeichert.",
  questions: [
    { q: "Ein Heft und ein Stift kosten zusammen 1,10 €. Das Heft kostet 1,00 € mehr als der Stift. Wie viel kostet der Stift?", options: ["10 Cent", "5 Cent", "1 Cent", "15 Cent"], answer: 1 },
    { q: "5 Drucker drucken 5 Seiten in 5 Minuten. Wie lange brauchen 100 Drucker für 100 Seiten?", options: ["100 Minuten", "20 Minuten", "5 Minuten", "1 Minute"], answer: 2 },
    { q: "Ein Algenteppich auf einem Teich verdoppelt jeden Tag seine Größe. Am 48. Tag bedeckt er den ganzen Teich. An welchem Tag bedeckte er die Hälfte?", options: ["Am 24. Tag", "Am 47. Tag", "Am 36. Tag", "Am 46. Tag"], answer: 1 },
    { q: "Welcher Planet ist der Sonne am nächsten?", options: ["Venus", "Mars", "Merkur", "Erde"], answer: 2 },
    { q: "„Alle Rosen sind Blumen. Manche Blumen verwelken schnell. Also verwelken manche Rosen schnell.“ Folgt der Schluss aus den Voraussetzungen?", options: ["Ja, er muss stimmen", "Nein, er folgt nicht", "Nur im Sommer", "Ja, wenn es viele Rosen gibt"], answer: 1 },
    { q: "Welche Zahl kommt als Nächstes: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Annas Mutter hat vier Kinder: Frühling, Sommer und Herbst. Wie heißt das vierte Kind?", options: ["Winter", "Anna", "Jahreszeit", "Das lässt sich nicht wissen"], answer: 1 },
    { q: "Eine Uhr zeigt 3:15. Wie groß ist der Winkel zwischen Stunden- und Minutenzeiger?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Eine faire Münze ist fünfmal hintereinander auf Kopf gelandet. Wie groß ist die Chance auf Kopf beim nächsten Wurf?", options: ["Unter 50 %", "Genau 50 %", "Über 50 %", "Etwa 3 %"], answer: 1 },
    { q: "Ein Lichtjahr ist eine Einheit der …", options: ["Zeit", "Entfernung", "Geschwindigkeit", "Helligkeit"], answer: 1 },
  ],
};

const ES: Strings = {
  title: "Pruébalo tú: primero calcula tu resultado",
  intro: "Diez preguntas cortas de lógica y cultura general. Antes de empezar, calcula cuántas acertarás. Al final verás la distancia entre tu estimación y tu resultado.",
  start: "Empezar",
  estimateQ: "¿Cuántas de las 10 preguntas crees que acertarás?",
  estimateHint: "Elige un número. No hay estimaciones incorrectas.",
  progress: (i, n) => `Pregunta ${i} de ${n}`,
  resultTitle: "Tu estimación y tu resultado",
  guessed: "Estimado",
  scored: "Acertado",
  verdict: {
    over: (d) => `Te sobrestimaste en ${d} ${d === 1 ? "respuesta" : "respuestas"}.`,
    under: (d) => `Te subestimaste en ${d} ${d === 1 ? "respuesta" : "respuestas"}.`,
    close: "Tu estimación se quedó a una respuesta o menos del resultado. Es una buena autoevaluación.",
  },
  why: "Un solo test dice poco de ti: el efecto describe promedios de muchas personas, y diez preguntas son una medida tosca. Lo útil es la costumbre de contrastar la sensación de seguridad con un resultado.",
  review: "Respuestas",
  yourAnswer: "Tu respuesta",
  correct: "correcta",
  again: "Otra vez",
  privacy: "Tus respuestas no se envían a ningún sitio ni se guardan.",
  questions: [
    { q: "Un cuaderno y un bolígrafo cuestan juntos 1,10 €. El cuaderno cuesta 1,00 € más que el bolígrafo. ¿Cuánto cuesta el bolígrafo?", options: ["10 céntimos", "5 céntimos", "1 céntimo", "15 céntimos"], answer: 1 },
    { q: "5 impresoras imprimen 5 páginas en 5 minutos. ¿Cuánto tardan 100 impresoras en imprimir 100 páginas?", options: ["100 minutos", "20 minutos", "5 minutos", "1 minuto"], answer: 2 },
    { q: "Una mancha de algas en un estanque duplica su tamaño cada día. El día 48 cubre todo el estanque. ¿Qué día cubría la mitad?", options: ["El día 24", "El día 47", "El día 36", "El día 46"], answer: 1 },
    { q: "¿Qué planeta está más cerca del Sol?", options: ["Venus", "Marte", "Mercurio", "La Tierra"], answer: 2 },
    { q: "«Todas las rosas son flores. Algunas flores se marchitan rápido. Por tanto, algunas rosas se marchitan rápido». ¿Se deduce la conclusión de las premisas?", options: ["Sí, tiene que ser cierta", "No, no se deduce", "Solo en verano", "Sí, si hay muchas rosas"], answer: 1 },
    { q: "¿Qué número sigue: 2, 6, 12, 20, 30…?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "La madre de Ana tiene cuatro hijas: Primavera, Verano y Otoño. ¿Cómo se llama la cuarta?", options: ["Invierno", "Ana", "Estación", "No se puede saber"], answer: 1 },
    { q: "Un reloj marca las 3:15. ¿Qué ángulo forman la aguja de las horas y la de los minutos?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Una moneda normal ha salido cara cinco veces seguidas. ¿Qué probabilidad hay de que salga cara en la siguiente tirada?", options: ["Menos del 50 %", "Exactamente el 50 %", "Más del 50 %", "Alrededor del 3 %"], answer: 1 },
    { q: "Un año luz es una unidad de…", options: ["tiempo", "distancia", "velocidad", "brillo"], answer: 1 },
  ],
};

const PT: Strings = {
  title: "Teste você mesmo: primeiro estime seu resultado",
  intro: "Dez perguntas curtas de lógica e conhecimentos gerais. Antes de começar, estime quantas vai acertar. No fim, você verá a distância entre a estimativa e o resultado.",
  start: "Começar",
  estimateQ: "Quantas das 10 perguntas você acha que vai acertar?",
  estimateHint: "Escolha um número. Não existe estimativa errada.",
  progress: (i, n) => `Pergunta ${i} de ${n}`,
  resultTitle: "Sua estimativa e seu resultado",
  guessed: "Estimado",
  scored: "Acertos",
  verdict: {
    over: (d) => `Você se superestimou em ${d} ${d === 1 ? "resposta" : "respostas"}.`,
    under: (d) => `Você se subestimou em ${d} ${d === 1 ? "resposta" : "respostas"}.`,
    close: "Sua estimativa ficou a uma resposta ou menos do resultado. É uma boa autoavaliação.",
  },
  why: "Um único teste diz pouco sobre você: o efeito descreve médias de muitas pessoas, e dez perguntas são uma medida grosseira. O que vale é o hábito de conferir a sensação de segurança com um resultado.",
  review: "Respostas",
  yourAnswer: "Sua resposta",
  correct: "certa",
  again: "De novo",
  privacy: "Suas respostas não são enviadas a lugar nenhum nem salvas.",
  questions: [
    { q: "Um caderno e uma caneta custam juntos R$ 1,10. O caderno custa R$ 1,00 a mais que a caneta. Quanto custa a caneta?", options: ["10 centavos", "5 centavos", "1 centavo", "15 centavos"], answer: 1 },
    { q: "5 impressoras imprimem 5 páginas em 5 minutos. Quanto tempo 100 impressoras levam para imprimir 100 páginas?", options: ["100 minutos", "20 minutos", "5 minutos", "1 minuto"], answer: 2 },
    { q: "Uma mancha de algas num lago dobra de tamanho a cada dia. No dia 48, ela cobre o lago inteiro. Em que dia cobria metade?", options: ["No dia 24", "No dia 47", "No dia 36", "No dia 46"], answer: 1 },
    { q: "Qual planeta fica mais perto do Sol?", options: ["Vênus", "Marte", "Mercúrio", "A Terra"], answer: 2 },
    { q: "“Todas as rosas são flores. Algumas flores murcham rápido. Logo, algumas rosas murcham rápido.” A conclusão decorre das premissas?", options: ["Sim, tem de ser verdadeira", "Não, não decorre", "Só no verão", "Sim, se houver muitas rosas"], answer: 1 },
    { q: "Qual número vem depois: 2, 6, 12, 20, 30…?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "A mãe de Ana tem quatro filhas: Primavera, Verão e Outono. Qual é o nome da quarta?", options: ["Inverno", "Ana", "Estação", "Não dá para saber"], answer: 1 },
    { q: "Um relógio marca 3h15. Que ângulo formam o ponteiro das horas e o dos minutos?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Uma moeda comum deu cara cinco vezes seguidas. Qual é a chance de dar cara no próximo lançamento?", options: ["Menos de 50%", "Exatamente 50%", "Mais de 50%", "Cerca de 3%"], answer: 1 },
    { q: "Um ano-luz é uma unidade de…", options: ["tempo", "distância", "velocidade", "brilho"], answer: 1 },
  ],
};

const IT: Strings = {
  title: "Prova tu: prima stima il tuo risultato",
  intro: "Dieci brevi domande di logica e cultura generale. Prima di iniziare, stima quante ne indovinerai. Alla fine vedrai la distanza tra stima e risultato.",
  start: "Inizia",
  estimateQ: "Quante delle 10 domande pensi di indovinare?",
  estimateHint: "Scegli un numero. Non esiste una stima sbagliata.",
  progress: (i, n) => `Domanda ${i} di ${n}`,
  resultTitle: "La tua stima e il tuo risultato",
  guessed: "Stimato",
  scored: "Ottenuto",
  verdict: {
    over: (d) => `La tua stima ha superato il risultato di ${d} ${d === 1 ? "risposta" : "risposte"}.`,
    under: (d) => `La tua stima è rimasta sotto il risultato di ${d} ${d === 1 ? "risposta" : "risposte"}.`,
    close: "La tua stima era al massimo a una risposta dal risultato. È un'autovalutazione precisa.",
  },
  why: "Un singolo quiz dice poco di te: l'effetto descrive medie su molte persone, e dieci domande sono una misura grossolana. Utile è l'abitudine di confrontare la sensazione di sicurezza con un risultato.",
  review: "Risposte",
  yourAnswer: "La tua risposta",
  correct: "giusta",
  again: "Ancora una volta",
  privacy: "Le tue risposte non vengono inviate da nessuna parte né salvate.",
  questions: [
    { q: "Un quaderno e una penna costano insieme 1,10 €. Il quaderno costa 1,00 € più della penna. Quanto costa la penna?", options: ["10 centesimi", "5 centesimi", "1 centesimo", "15 centesimi"], answer: 1 },
    { q: "5 stampanti stampano 5 pagine in 5 minuti. Quanto ci mettono 100 stampanti a stampare 100 pagine?", options: ["100 minuti", "20 minuti", "5 minuti", "1 minuto"], answer: 2 },
    { q: "Una macchia di alghe su uno stagno raddoppia ogni giorno. Il 48° giorno copre tutto lo stagno. In che giorno ne copriva metà?", options: ["Il 24° giorno", "Il 47° giorno", "Il 36° giorno", "Il 46° giorno"], answer: 1 },
    { q: "Qual è il pianeta più vicino al Sole?", options: ["Venere", "Marte", "Mercurio", "Terra"], answer: 2 },
    { q: "«Tutte le rose sono fiori. Alcuni fiori appassiscono presto. Quindi alcune rose appassiscono presto.» La conclusione segue dalle premesse?", options: ["Sì, deve essere vera", "No, non segue", "Solo d'estate", "Sì, se le rose sono tante"], answer: 1 },
    { q: "Quale numero viene dopo: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "La mamma di Anna ha quattro figli: Primavera, Estate e Autunno. Come si chiama il quarto?", options: ["Inverno", "Anna", "Stagione", "Non si può sapere"], answer: 1 },
    { q: "Un orologio segna le 3:15. Quanto misura l'angolo tra lancetta delle ore e dei minuti?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Una moneta equa è uscita testa cinque volte di fila. Qual è la probabilità di testa al lancio successivo?", options: ["Meno del 50%", "Esattamente 50%", "Più del 50%", "Circa il 3%"], answer: 1 },
    { q: "L'anno luce è un'unità di misura di…", options: ["tempo", "distanza", "velocità", "luminosità"], answer: 1 },
  ],
};

const FR: Strings = {
  title: "À vous : estimez d'abord votre score",
  intro: "Dix courtes questions de logique et de culture générale. Avant de commencer, estimez combien vous en réussirez. À la fin, vous verrez l'écart entre l'estimation et le résultat.",
  start: "Commencer",
  estimateQ: "Combien de ces 10 questions pensez-vous réussir ?",
  estimateHint: "Choisissez un nombre. Il n'y a pas de mauvaise estimation.",
  progress: (i, n) => `Question ${i} sur ${n}`,
  resultTitle: "Votre estimation et votre résultat",
  guessed: "Estimé",
  scored: "Obtenu",
  verdict: {
    over: (d) => `Votre estimation a dépassé le résultat de ${d} ${d <= 1 ? "réponse" : "réponses"}.`,
    under: (d) => `Votre estimation est restée en dessous du résultat de ${d} ${d <= 1 ? "réponse" : "réponses"}.`,
    close: "Votre estimation était à une réponse près du résultat, au plus. C'est une autoévaluation précise.",
  },
  why: "Un seul quiz en dit peu sur vous : l'effet décrit des moyennes sur beaucoup de personnes, et dix questions restent une mesure grossière. Ce qui est utile, c'est l'habitude de confronter le sentiment d'assurance à un résultat.",
  review: "Réponses",
  yourAnswer: "Votre réponse",
  correct: "bonne réponse",
  again: "Encore une fois",
  privacy: "Vos réponses ne sont ni envoyées ni enregistrées.",
  questions: [
    { q: "Un cahier et un stylo coûtent ensemble 1,10 €. Le cahier coûte 1,00 € de plus que le stylo. Combien coûte le stylo ?", options: ["10 centimes", "5 centimes", "1 centime", "15 centimes"], answer: 1 },
    { q: "5 imprimantes impriment 5 pages en 5 minutes. Combien de temps faut-il à 100 imprimantes pour imprimer 100 pages ?", options: ["100 minutes", "20 minutes", "5 minutes", "1 minute"], answer: 2 },
    { q: "Une tache d'algues sur un étang double chaque jour. Le 48e jour, elle couvre tout l'étang. Quel jour en couvrait-elle la moitié ?", options: ["Le 24e jour", "Le 47e jour", "Le 36e jour", "Le 46e jour"], answer: 1 },
    { q: "Quelle est la planète la plus proche du Soleil ?", options: ["Vénus", "Mars", "Mercure", "La Terre"], answer: 2 },
    { q: "« Toutes les roses sont des fleurs. Certaines fleurs fanent vite. Donc certaines roses fanent vite. » La conclusion découle-t-elle des prémisses ?", options: ["Oui, elle est forcément vraie", "Non, elle n'en découle pas", "Seulement en été", "Oui, s'il y a beaucoup de roses"], answer: 1 },
    { q: "Quel nombre vient ensuite : 2, 6, 12, 20, 30, … ?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "La mère d'Anne a quatre enfants : Printemps, Été et Automne. Comment s'appelle le quatrième ?", options: ["Hiver", "Anne", "Saison", "Impossible à savoir"], answer: 1 },
    { q: "Une horloge indique 3 h 15. Quel angle forment l'aiguille des heures et celle des minutes ?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Une pièce équilibrée est tombée cinq fois de suite sur pile. Quelle est la probabilité d'obtenir pile au lancer suivant ?", options: ["Moins de 50 %", "Exactement 50 %", "Plus de 50 %", "Environ 3 %"], answer: 1 },
    { q: "L'année-lumière est une unité de…", options: ["temps", "distance", "vitesse", "luminosité"], answer: 1 },
  ],
};

const PL: Strings = {
  title: "Sprawdź się: najpierw oceń swój wynik",
  intro: "Dziesięć krótkich pytań z logiki i wiedzy ogólnej. Zanim zaczniesz, oszacuj, na ile odpowiesz dobrze. Na końcu zobaczysz różnicę między oceną a wynikiem.",
  start: "Start",
  estimateQ: "Na ile z 10 pytań odpowiesz dobrze?",
  estimateHint: "Wybierz liczbę. Nie ma złej oceny.",
  progress: (i, n) => `Pytanie ${i} z ${n}`,
  resultTitle: "Twoja ocena i twój wynik",
  guessed: "Ocena",
  scored: "Wynik",
  verdict: {
    over: (d) => `Twoja ocena była wyższa niż wynik o ${d} ${pluralPl(d, "odpowiedź", "odpowiedzi", "odpowiedzi")}.`,
    under: (d) => `Twoja ocena była niższa niż wynik o ${d} ${pluralPl(d, "odpowiedź", "odpowiedzi", "odpowiedzi")}.`,
    close: "Twoja ocena różniła się od wyniku najwyżej o jedną odpowiedź. To trafna samoocena.",
  },
  why: "Jeden quiz mówi o tobie niewiele: efekt opisuje średnie z wielu osób, a dziesięć pytań to zgrubny pomiar. Przydaje się nawyk porównywania poczucia pewności z wynikiem.",
  review: "Odpowiedzi",
  yourAnswer: "Twoja odpowiedź",
  correct: "poprawna",
  again: "Jeszcze raz",
  privacy: "Twoje odpowiedzi nigdzie nie są wysyłane ani zapisywane.",
  questions: [
    { q: "Zeszyt i długopis kosztują razem 1,10 zł. Zeszyt kosztuje o 1,00 zł więcej niż długopis. Ile kosztuje długopis?", options: ["10 groszy", "5 groszy", "1 grosz", "15 groszy"], answer: 1 },
    { q: "5 drukarek drukuje 5 stron w 5 minut. Ile czasu zajmie 100 drukarkom wydrukowanie 100 stron?", options: ["100 minut", "20 minut", "5 minut", "1 minuta"], answer: 2 },
    { q: "Plama glonów na stawie podwaja się każdego dnia. 48. dnia pokrywa cały staw. Którego dnia pokrywała połowę?", options: ["24. dnia", "47. dnia", "36. dnia", "46. dnia"], answer: 1 },
    { q: "Która planeta jest najbliżej Słońca?", options: ["Wenus", "Mars", "Merkury", "Ziemia"], answer: 2 },
    { q: "„Wszystkie róże są kwiatami. Niektóre kwiaty szybko więdną. Zatem niektóre róże szybko więdną.” Czy wniosek wynika z przesłanek?", options: ["Tak, musi być prawdziwy", "Nie, nie wynika", "Tylko latem", "Tak, jeśli róż jest dużo"], answer: 1 },
    { q: "Jaka liczba jest następna: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Mama Ani ma czworo dzieci: Wiosnę, Lato i Jesień. Jak ma na imię czwarte?", options: ["Zima", "Ania", "Pora roku", "Nie da się tego wiedzieć"], answer: 1 },
    { q: "Zegar pokazuje 3:15. Jaki kąt tworzą wskazówka godzinowa i minutowa?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Uczciwa moneta wypadła reszką pięć razy z rzędu. Jakie jest prawdopodobieństwo reszki w następnym rzucie?", options: ["Mniej niż 50%", "Dokładnie 50%", "Więcej niż 50%", "Około 3%"], answer: 1 },
    { q: "Rok świetlny to jednostka…", options: ["czasu", "odległości", "prędkości", "jasności"], answer: 1 },
  ],
};

const NL: Strings = {
  title: "Probeer het zelf: schat eerst je score",
  intro: "Tien korte vragen over logica en algemene kennis. Schat voor je begint hoeveel je er goed hebt. Aan het eind zie je het verschil tussen je schatting en je score.",
  start: "Start",
  estimateQ: "Hoeveel van de 10 vragen denk je goed te hebben?",
  estimateHint: "Kies een getal. Een foute schatting bestaat niet.",
  progress: (i, n) => `Vraag ${i} van ${n}`,
  resultTitle: "Je schatting en je score",
  guessed: "Geschat",
  scored: "Behaald",
  verdict: {
    over: (d) => `Je schatting lag ${d} ${d === 1 ? "antwoord" : "antwoorden"} boven je score.`,
    under: (d) => `Je schatting lag ${d} ${d === 1 ? "antwoord" : "antwoorden"} onder je score.`,
    close: "Je schatting zat hooguit één antwoord naast je score. Dat is een nauwkeurige zelfinschatting.",
  },
  why: "Eén quiz zegt weinig over jou: het effect beschrijft gemiddelden over veel mensen, en tien vragen zijn een grove meting. Nuttig is de gewoonte om je gevoel van zekerheid naast een resultaat te leggen.",
  review: "Antwoorden",
  yourAnswer: "Jouw antwoord",
  correct: "goed",
  again: "Nog een keer",
  privacy: "Je antwoorden worden nergens naartoe gestuurd en niet bewaard.",
  questions: [
    { q: "Een schrift en een pen kosten samen € 1,10. Het schrift kost € 1,00 meer dan de pen. Hoeveel kost de pen?", options: ["10 cent", "5 cent", "1 cent", "15 cent"], answer: 1 },
    { q: "5 printers printen 5 pagina's in 5 minuten. Hoe lang doen 100 printers over 100 pagina's?", options: ["100 minuten", "20 minuten", "5 minuten", "1 minuut"], answer: 2 },
    { q: "Een plek algen op een vijver verdubbelt elke dag. Op dag 48 bedekt hij de hele vijver. Op welke dag bedekte hij de helft?", options: ["Dag 24", "Dag 47", "Dag 36", "Dag 46"], answer: 1 },
    { q: "Welke planeet staat het dichtst bij de zon?", options: ["Venus", "Mars", "Mercurius", "Aarde"], answer: 2 },
    { q: "‘Alle rozen zijn bloemen. Sommige bloemen verwelken snel. Dus sommige rozen verwelken snel.’ Volgt de conclusie uit de premissen?", options: ["Ja, die moet waar zijn", "Nee, die volgt niet", "Alleen in de zomer", "Ja, als er veel rozen zijn"], answer: 1 },
    { q: "Welk getal komt hierna: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "De moeder van Anna heeft vier kinderen: Lente, Zomer en Herfst. Hoe heet het vierde?", options: ["Winter", "Anna", "Seizoen", "Dat kun je niet weten"], answer: 1 },
    { q: "Een klok wijst 3:15 aan. Hoe groot is de hoek tussen de uren- en de minutenwijzer?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Een eerlijke munt is vijf keer achter elkaar op kop gevallen. Hoe groot is de kans op kop bij de volgende worp?", options: ["Minder dan 50%", "Precies 50%", "Meer dan 50%", "Ongeveer 3%"], answer: 1 },
    { q: "Een lichtjaar is een eenheid van…", options: ["tijd", "afstand", "snelheid", "helderheid"], answer: 1 },
  ],
};

const JA: Strings = {
  title: "やってみよう：まず自分の点数を予想する",
  intro: "論理と一般常識の短い問題が10問あります。始める前に、何問正解できそうかを予想してください。最後に、予想と実際の点数の差がわかります。",
  start: "スタート",
  estimateQ: "10問中、何問正解できると思いますか？",
  estimateHint: "数字を1つ選んでください。予想に正解・不正解はありません。",
  progress: (i, n) => `${n}問中${i}問目`,
  resultTitle: "予想と実際の点数",
  guessed: "予想",
  scored: "正解",
  verdict: {
    over: (d) => `予想は実際の点数より${d}問多めでした。`,
    under: (d) => `予想は実際の点数より${d}問少なめでした。`,
    close: "予想と実際の差は1問以内。正確な自己評価です。",
  },
  why: "1回のクイズであなた自身のことはほとんどわかりません。この効果は大勢の平均についての話で、10問は大まかな目安にすぎません。役に立つのは、自信の感覚を結果と照らし合わせる習慣です。",
  review: "答え合わせ",
  yourAnswer: "あなたの答え",
  correct: "正解",
  again: "もう一度",
  privacy: "回答はどこにも送信されず、保存もされません。",
  questions: [
    { q: "ノートとペンは合わせて110円です。ノートはペンより100円高いです。ペンはいくらでしょう？", options: ["10円", "5円", "1円", "15円"], answer: 1 },
    { q: "5台のプリンターが5分で5枚印刷します。100台のプリンターで100枚印刷するには何分かかるでしょう？", options: ["100分", "20分", "5分", "1分"], answer: 2 },
    { q: "池の藻は毎日2倍に増え、48日目に池全体を覆いました。池の半分を覆ったのは何日目でしょう？", options: ["24日目", "47日目", "36日目", "46日目"], answer: 1 },
    { q: "太陽にいちばん近い惑星はどれでしょう？", options: ["金星", "火星", "水星", "地球"], answer: 2 },
    { q: "「バラはすべて花である。花の中にはすぐにしおれるものがある。だから、バラの中にはすぐにしおれるものがある。」この結論は前提から導けるでしょうか？", options: ["はい、必ず正しい", "いいえ、導けない", "夏だけ正しい", "バラが多ければ正しい"], answer: 1 },
    { q: "次に来る数はどれでしょう：2、6、12、20、30、…？", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "アンナのお母さんには子どもが4人います。春子、夏子、秋子。4人目の名前は？", options: ["冬子", "アンナ", "季節", "わからない"], answer: 1 },
    { q: "時計が3時15分を指しています。長針と短針の間の角度は何度でしょう？", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ゆがみのないコインを投げて、5回続けて表が出ました。次に表が出る確率は？", options: ["50%より低い", "ちょうど50%", "50%より高い", "約3%"], answer: 1 },
    { q: "1光年は何の単位でしょう？", options: ["時間", "距離", "速さ", "明るさ"], answer: 1 },
  ],
};

const TR: Strings = {
  title: "Kendin dene: önce puanını tahmin et",
  intro: "Mantık ve genel kültürle ilgili on kısa soru. Başlamadan önce kaç tanesini doğru yapacağını tahmin et. Sonunda tahminin ile puanın arasındaki farkı göreceksin.",
  start: "Başla",
  estimateQ: "10 sorudan kaçını doğru yapacağını düşünüyorsun?",
  estimateHint: "Bir sayı seç. Yanlış tahmin diye bir şey yok.",
  progress: (i, n) => `Soru ${i} / ${n}`,
  resultTitle: "Tahminin ve puanın",
  guessed: "Tahmin",
  scored: "Sonuç",
  verdict: {
    over: (d) => `Tahminin, puanının ${d} cevap üstündeydi.`,
    under: (d) => `Tahminin, puanının ${d} cevap altındaydı.`,
    close: "Tahminin puanından en fazla bir cevap saptı. Bu, isabetli bir öz değerlendirme.",
  },
  why: "Tek bir test senin hakkında pek bir şey söylemez: etki, birçok insanın ortalamasını tarif eder ve on soru kaba bir ölçümdür. Faydalı olan, emin olma hissini bir sonuçla karşılaştırma alışkanlığıdır.",
  review: "Cevaplar",
  yourAnswer: "Senin cevabın",
  correct: "doğru",
  again: "Tekrar dene",
  privacy: "Cevapların hiçbir yere gönderilmez ve saklanmaz.",
  questions: [
    { q: "Bir defter ve bir kalem birlikte 1,10 TL. Defter, kalemden 1 TL daha pahalı. Kalem kaç kuruş?", options: ["10 kuruş", "5 kuruş", "1 kuruş", "15 kuruş"], answer: 1 },
    { q: "5 yazıcı 5 sayfayı 5 dakikada basıyor. 100 yazıcı 100 sayfayı kaç dakikada basar?", options: ["100 dakika", "20 dakika", "5 dakika", "1 dakika"], answer: 2 },
    { q: "Bir göldeki yosun her gün iki katına çıkıyor. 48. günde gölün tamamını kaplıyor. Gölün yarısını hangi gün kaplamıştı?", options: ["24. gün", "47. gün", "36. gün", "46. gün"], answer: 1 },
    { q: "Güneşe en yakın gezegen hangisidir?", options: ["Venüs", "Mars", "Merkür", "Dünya"], answer: 2 },
    { q: "“Bütün güller çiçektir. Bazı çiçekler çabuk solar. O hâlde bazı güller çabuk solar.” Bu sonuç öncüllerden çıkar mı?", options: ["Evet, kesinlikle doğru", "Hayır, çıkmaz", "Sadece yazın", "Evet, gül çoksa"], answer: 1 },
    { q: "Sırada hangi sayı var: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Ayşe'nin annesinin dört çocuğu var: Bahar, Yaz ve Güz. Dördüncünün adı ne?", options: ["Kış", "Ayşe", "Mevsim", "Bilinemez"], answer: 1 },
    { q: "Saat 3.15'i gösteriyor. Akrep ile yelkovan arasındaki açı kaç derece?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Hilesiz bir para üst üste beş kez yazı geldi. Bir sonraki atışta yazı gelme olasılığı nedir?", options: ["%50'den az", "Tam %50", "%50'den fazla", "Yaklaşık %3"], answer: 1 },
    { q: "Işık yılı neyin birimidir?", options: ["zaman", "uzaklık", "hız", "parlaklık"], answer: 1 },
  ],
};

const CS: Strings = {
  title: "Vyzkoušejte si to: nejdřív odhadněte své skóre",
  intro: "Deset krátkých otázek z logiky a všeobecného přehledu. Než začnete, odhadněte, kolik jich zodpovíte správně. Na konci uvidíte rozdíl mezi odhadem a skóre.",
  start: "Start",
  estimateQ: "Kolik z 10 otázek podle vás zodpovíte správně?",
  estimateHint: "Vyberte číslo. Špatný odhad neexistuje.",
  progress: (i, n) => `Otázka ${i} z ${n}`,
  resultTitle: "Váš odhad a skóre",
  guessed: "Odhad",
  scored: "Výsledek",
  verdict: {
    over: (d) => `Odhad byl o ${d} ${pluralCs(d, "odpověď", "odpovědi", "odpovědí")} vyšší než skóre.`,
    under: (d) => `Odhad byl o ${d} ${pluralCs(d, "odpověď", "odpovědi", "odpovědí")} nižší než skóre.`,
    close: "Odhad se od skóre lišil nejvýš o jednu odpověď. To je přesné sebehodnocení.",
  },
  why: "Jeden kvíz o vás moc neřekne: efekt popisuje průměry mnoha lidí a deset otázek je hrubé měření. Užitečný je zvyk porovnávat pocit jistoty s výsledkem.",
  review: "Odpovědi",
  yourAnswer: "Vaše odpověď",
  correct: "správně",
  again: "Znovu",
  privacy: "Vaše odpovědi se nikam neodesílají a neukládají.",
  questions: [
    { q: "Sešit a propiska stojí dohromady 11 Kč. Sešit je o 10 Kč dražší než propiska. Kolik stojí propiska?", options: ["1 Kč", "50 haléřů", "10 haléřů", "1,50 Kč"], answer: 1 },
    { q: "5 tiskáren vytiskne 5 stránek za 5 minut. Za jak dlouho vytiskne 100 tiskáren 100 stránek?", options: ["100 minut", "20 minut", "5 minut", "1 minutu"], answer: 2 },
    { q: "Řasa na rybníce se každý den zdvojnásobí. 48. den pokryje celý rybník. Kdy pokryla polovinu?", options: ["24. den", "47. den", "36. den", "46. den"], answer: 1 },
    { q: "Která planeta je nejblíž Slunci?", options: ["Venuše", "Mars", "Merkur", "Země"], answer: 2 },
    { q: "„Všechny růže jsou květiny. Některé květiny rychle vadnou. Tedy některé růže rychle vadnou.“ Vyplývá závěr z předpokladů?", options: ["Ano, musí platit", "Ne, nevyplývá", "Jen v létě", "Ano, když je růží hodně"], answer: 1 },
    { q: "Jaké číslo následuje: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anina maminka má čtyři děti: Jaro, Léto a Podzim. Jak se jmenuje čtvrté?", options: ["Zima", "Ana", "Roční období", "Nelze zjistit"], answer: 1 },
    { q: "Hodiny ukazují 3:15. Jaký úhel svírá hodinová a minutová ručička?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Spravedlivá mince padla pětkrát po sobě panna. Jaká je pravděpodobnost panny v dalším hodu?", options: ["Méně než 50 %", "Přesně 50 %", "Více než 50 %", "Asi 3 %"], answer: 1 },
    { q: "Světelný rok je jednotka…", options: ["času", "vzdálenosti", "rychlosti", "jasu"], answer: 1 },
  ],
};

const SV: Strings = {
  title: "Testa själv: gissa först ditt resultat",
  intro: "Tio korta frågor om logik och allmänbildning. Innan du börjar, gissa hur många du får rätt. På slutet ser du skillnaden mellan gissning och resultat.",
  start: "Start",
  estimateQ: "Hur många av de 10 frågorna tror du att du får rätt?",
  estimateHint: "Välj ett tal. Det finns ingen fel gissning.",
  progress: (i, n) => `Fråga ${i} av ${n}`,
  resultTitle: "Din gissning och ditt resultat",
  guessed: "Gissat",
  scored: "Resultat",
  verdict: {
    over: (d) => `Din gissning låg ${d} ${d === 1 ? "svar" : "svar"} över resultatet.`,
    under: (d) => `Din gissning låg ${d} ${d === 1 ? "svar" : "svar"} under resultatet.`,
    close: "Gissningen låg högst ett svar från resultatet. Det är en träffsäker självbedömning.",
  },
  why: "Ett enda quiz säger lite om dig: effekten beskriver genomsnitt för många människor, och tio frågor är ett grovt mått. Det användbara är vanan att jämföra känslan av säkerhet med ett resultat.",
  review: "Svar",
  yourAnswer: "Ditt svar",
  correct: "rätt",
  again: "En gång till",
  privacy: "Dina svar skickas ingenstans och sparas inte.",
  questions: [
    { q: "Ett block och en penna kostar tillsammans 11 kronor. Blocket kostar 10 kronor mer än pennan. Vad kostar pennan?", options: ["1 krona", "50 öre", "10 öre", "1,50 kronor"], answer: 1 },
    { q: "5 skrivare skriver ut 5 sidor på 5 minuter. Hur lång tid tar det för 100 skrivare att skriva ut 100 sidor?", options: ["100 minuter", "20 minuter", "5 minuter", "1 minut"], answer: 2 },
    { q: "Algerna i en damm fördubblas varje dag. Dag 48 täcker de hela dammen. Vilken dag täckte de halva?", options: ["Dag 24", "Dag 47", "Dag 36", "Dag 46"], answer: 1 },
    { q: "Vilken planet ligger närmast solen?", options: ["Venus", "Mars", "Merkurius", "Jorden"], answer: 2 },
    { q: "”Alla rosor är blommor. Vissa blommor vissnar snabbt. Alltså vissnar vissa rosor snabbt.” Följer slutsatsen av premisserna?", options: ["Ja, den måste vara sann", "Nej, den följer inte", "Bara på sommaren", "Ja, om det finns många rosor"], answer: 1 },
    { q: "Vilket tal kommer sedan: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Annas mamma har fyra barn: Vår, Sommar och Höst. Vad heter det fjärde?", options: ["Vinter", "Anna", "Årstid", "Det går inte att veta"], answer: 1 },
    { q: "En klocka visar 3.15. Hur stor är vinkeln mellan tim- och minutvisaren?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Ett ärligt mynt har landat på krona fem gånger i rad. Hur stor är chansen för krona nästa gång?", options: ["Under 50 %", "Exakt 50 %", "Över 50 %", "Ungefär 3 %"], answer: 1 },
    { q: "Ett ljusår är en enhet för…", options: ["tid", "avstånd", "hastighet", "ljusstyrka"], answer: 1 },
  ],
};

const RO: Strings = {
  title: "Încercați: estimați mai întâi scorul",
  intro: "Zece întrebări scurte de logică și cultură generală. Înainte să începeți, estimați la câte veți răspunde corect. La final vedeți diferența dintre estimare și scor.",
  start: "Start",
  estimateQ: "La câte dintre cele 10 întrebări credeți că veți răspunde corect?",
  estimateHint: "Alegeți un număr. Nu există estimare greșită.",
  progress: (i, n) => `Întrebarea ${i} din ${n}`,
  resultTitle: "Estimarea și scorul dumneavoastră",
  guessed: "Estimat",
  scored: "Obținut",
  verdict: {
    over: (d) => `Estimarea a fost cu ${countRo(d, "răspuns", "răspunsuri")} peste scor.`,
    under: (d) => `Estimarea a fost cu ${countRo(d, "răspuns", "răspunsuri")} sub scor.`,
    close: "Estimarea s-a abătut de la scor cu cel mult un răspuns. Este o autoevaluare precisă.",
  },
  why: "Un singur test spune puțin despre dumneavoastră: efectul descrie medii pentru mulți oameni, iar zece întrebări sunt o măsurătoare grosieră. Util este obiceiul de a compara senzația de siguranță cu un rezultat.",
  review: "Răspunsuri",
  yourAnswer: "Răspunsul dumneavoastră",
  correct: "corect",
  again: "Încă o dată",
  privacy: "Răspunsurile nu sunt trimise nicăieri și nu sunt salvate.",
  questions: [
    { q: "Un caiet și un pix costă împreună 11 lei. Caietul costă cu 10 lei mai mult decât pixul. Cât costă pixul?", options: ["1 leu", "50 de bani", "10 bani", "1,50 lei"], answer: 1 },
    { q: "5 imprimante tipăresc 5 pagini în 5 minute. În cât timp tipăresc 100 de imprimante 100 de pagini?", options: ["100 de minute", "20 de minute", "5 minute", "1 minut"], answer: 2 },
    { q: "Algele de pe un lac se dublează în fiecare zi. În ziua 48 acoperă tot lacul. În ce zi acopereau jumătate?", options: ["Ziua 24", "Ziua 47", "Ziua 36", "Ziua 46"], answer: 1 },
    { q: "Care planetă este cea mai apropiată de Soare?", options: ["Venus", "Marte", "Mercur", "Pământul"], answer: 2 },
    { q: "„Toți trandafirii sunt flori. Unele flori se ofilesc repede. Deci unii trandafiri se ofilesc repede.” Rezultă concluzia din premise?", options: ["Da, trebuie să fie adevărată", "Nu, nu rezultă", "Doar vara", "Da, dacă sunt mulți trandafiri"], answer: 1 },
    { q: "Ce număr urmează: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Mama Anei are patru copii: Primăvara, Vara și Toamna. Cum se numește al patrulea?", options: ["Iarna", "Ana", "Anotimp", "Nu se poate ști"], answer: 1 },
    { q: "Un ceas arată ora 3:15. Ce unghi fac limba orară și cea a minutelor?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "O monedă corectă a căzut de cinci ori la rând cap. Care e probabilitatea de cap la următoarea aruncare?", options: ["Sub 50%", "Exact 50%", "Peste 50%", "Aproximativ 3%"], answer: 1 },
    { q: "Anul-lumină este o unitate de…", options: ["timp", "distanță", "viteză", "luminozitate"], answer: 1 },
  ],
};

const HU: Strings = {
  title: "Próbálja ki: előbb becsülje meg az eredményét",
  intro: "Tíz rövid logikai és általános műveltségi kérdés. Mielőtt elkezdi, becsülje meg, hányra válaszol helyesen. A végén látja a becslés és az eredmény közti különbséget.",
  start: "Indítás",
  estimateQ: "A 10 kérdésből szerinte hányra válaszol helyesen?",
  estimateHint: "Válasszon egy számot. Rossz becslés nincs.",
  progress: (i, n) => `${i}. kérdés / ${n}`,
  resultTitle: "Az Ön becslése és eredménye",
  guessed: "Becslés",
  scored: "Eredmény",
  verdict: {
    over: (d) => `A becslés ${d} válasszal az eredmény fölött volt.`,
    under: (d) => `A becslés ${d} válasszal az eredmény alatt volt.`,
    close: "A becslés legfeljebb egy válasszal tért el az eredménytől. Ez pontos önértékelés.",
  },
  why: "Egyetlen teszt keveset árul el Önről: a hatás sok ember átlagát írja le, tíz kérdés pedig durva mérés. Hasznos szokás viszont a biztonságérzetet egy eredménnyel összevetni.",
  review: "Válaszok",
  yourAnswer: "Az Ön válasza",
  correct: "helyes",
  again: "Még egyszer",
  privacy: "A válaszokat sehová nem küldjük el, és nem mentjük.",
  questions: [
    { q: "Egy füzet és egy toll együtt 1100 Ft. A füzet 1000 Ft-tal drágább a tollnál. Mennyibe kerül a toll?", options: ["100 Ft", "50 Ft", "10 Ft", "150 Ft"], answer: 1 },
    { q: "5 nyomtató 5 perc alatt 5 oldalt nyomtat. Mennyi idő alatt nyomtat 100 nyomtató 100 oldalt?", options: ["100 perc", "20 perc", "5 perc", "1 perc"], answer: 2 },
    { q: "Egy tavon a hínár minden nap megduplázódik. A 48. napon az egész tavat befedi. Melyik napon fedte be a felét?", options: ["A 24. napon", "A 47. napon", "A 36. napon", "A 46. napon"], answer: 1 },
    { q: "Melyik bolygó van a legközelebb a Naphoz?", options: ["Vénusz", "Mars", "Merkúr", "Föld"], answer: 2 },
    { q: "„Minden rózsa virág. Néhány virág gyorsan elhervad. Tehát néhány rózsa gyorsan elhervad.” Következik a premisszákból?", options: ["Igen, biztosan igaz", "Nem, nem következik", "Csak nyáron", "Igen, ha sok a rózsa"], answer: 1 },
    { q: "Melyik szám következik: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anna anyjának négy gyereke van: Tavasz, Nyár és Ősz. Hogy hívják a negyediket?", options: ["Tél", "Anna", "Évszak", "Nem tudható"], answer: 1 },
    { q: "Az óra 3:15-öt mutat. Mekkora szöget zár be a kis- és a nagymutató?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Egy szabályos érme ötször egymás után fejre esett. Mekkora a valószínűsége, hogy a következő dobás fej?", options: ["50% alatt", "Pontosan 50%", "50% fölött", "Körülbelül 3%"], answer: 1 },
    { q: "A fényév mértékegysége a…", options: ["időnek", "távolságnak", "sebességnek", "fényességnek"], answer: 1 },
  ],
};

const EL: Strings = {
  title: "Δοκιμάστε: πρώτα εκτιμήστε το αποτέλεσμά σας",
  intro: "Δέκα σύντομες ερωτήσεις λογικής και γενικών γνώσεων. Πριν ξεκινήσετε, εκτιμήστε πόσες θα απαντήσετε σωστά. Στο τέλος θα δείτε τη διαφορά ανάμεσα στην εκτίμηση και στο αποτέλεσμα.",
  start: "Έναρξη",
  estimateQ: "Σε πόσες από τις 10 ερωτήσεις πιστεύετε ότι θα απαντήσετε σωστά;",
  estimateHint: "Διαλέξτε έναν αριθμό. Λάθος εκτίμηση δεν υπάρχει.",
  progress: (i, n) => `Ερώτηση ${i} από ${n}`,
  resultTitle: "Η εκτίμηση και το αποτέλεσμά σας",
  guessed: "Εκτίμηση",
  scored: "Αποτέλεσμα",
  verdict: {
    over: (d) => `Η εκτίμηση ήταν ${d === 1 ? "1 απάντηση" : `${d} απαντήσεις`} πάνω από το αποτέλεσμα.`,
    under: (d) => `Η εκτίμηση ήταν ${d === 1 ? "1 απάντηση" : `${d} απαντήσεις`} κάτω από το αποτέλεσμα.`,
    close: "Η εκτίμηση απείχε το πολύ μία απάντηση από το αποτέλεσμα. Αυτό είναι ακριβής αυτοαξιολόγηση.",
  },
  why: "Ένα μόνο τεστ λέει λίγα για εσάς: το φαινόμενο περιγράφει τον μέσο όρο πολλών ανθρώπων, και δέκα ερωτήσεις είναι πρόχειρη μέτρηση. Είναι όμως χρήσιμη συνήθεια να συγκρίνετε τη βεβαιότητα με ένα αποτέλεσμα.",
  review: "Απαντήσεις",
  yourAnswer: "Η απάντησή σας",
  correct: "σωστή",
  again: "Ξανά",
  privacy: "Οι απαντήσεις δεν αποστέλλονται πουθενά και δεν αποθηκεύονται.",
  questions: [
    { q: "Ένα τετράδιο και ένα στυλό κοστίζουν μαζί 1,10 €. Το τετράδιο κοστίζει 1 € περισσότερο από το στυλό. Πόσο κοστίζει το στυλό;", options: ["0,10 €", "0,05 €", "0,01 €", "0,15 €"], answer: 1 },
    { q: "5 εκτυπωτές τυπώνουν 5 σελίδες σε 5 λεπτά. Σε πόσο χρόνο τυπώνουν 100 εκτυπωτές 100 σελίδες;", options: ["100 λεπτά", "20 λεπτά", "5 λεπτά", "1 λεπτό"], answer: 2 },
    { q: "Σε μια λίμνη τα νούφαρα διπλασιάζονται κάθε μέρα. Τη 48η μέρα καλύπτουν όλη τη λίμνη. Ποια μέρα κάλυπταν τη μισή;", options: ["Την 24η", "Την 47η", "Την 36η", "Την 46η"], answer: 1 },
    { q: "Ποιος πλανήτης είναι πιο κοντά στον Ήλιο;", options: ["Αφροδίτη", "Άρης", "Ερμής", "Γη"], answer: 2 },
    { q: "«Όλα τα τριαντάφυλλα είναι λουλούδια. Μερικά λουλούδια μαραίνονται γρήγορα. Άρα μερικά τριαντάφυλλα μαραίνονται γρήγορα.» Προκύπτει αυτό από τις προκείμενες;", options: ["Ναι, σίγουρα", "Όχι, δεν προκύπτει", "Μόνο το καλοκαίρι", "Ναι, αν τα τριαντάφυλλα είναι πολλά"], answer: 1 },
    { q: "Ποιος αριθμός ακολουθεί: 2, 6, 12, 20, 30, …;", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Η μητέρα της Άννας έχει τέσσερα παιδιά: την Άνοιξη, το Καλοκαίρι και το Φθινόπωρο. Πώς λέγεται το τέταρτο;", options: ["Χειμώνας", "Άννα", "Εποχή", "Δεν μπορούμε να ξέρουμε"], answer: 1 },
    { q: "Το ρολόι δείχνει 3:15. Τι γωνία σχηματίζουν ο ωροδείκτης και ο λεπτοδείκτης;", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Ένα κανονικό νόμισμα έφερε κορώνα πέντε φορές στη σειρά. Ποια είναι η πιθανότητα να φέρει κορώνα και στην επόμενη ρίψη;", options: ["Κάτω από 50%", "Ακριβώς 50%", "Πάνω από 50%", "Περίπου 3%"], answer: 1 },
    { q: "Το έτος φωτός είναι μονάδα μέτρησης…", options: ["χρόνου", "απόστασης", "ταχύτητας", "φωτεινότητας"], answer: 1 },
  ],
};

const ID: Strings = {
  title: "Coba: tebak dulu hasil Anda",
  intro: "Sepuluh pertanyaan singkat tentang logika dan pengetahuan umum. Sebelum mulai, perkirakan berapa yang akan Anda jawab dengan benar. Di akhir Anda akan melihat selisih antara perkiraan dan hasil.",
  start: "Mulai",
  estimateQ: "Berapa dari 10 pertanyaan yang menurut Anda akan dijawab dengan benar?",
  estimateHint: "Pilih satu angka. Tidak ada perkiraan yang salah.",
  progress: (i, n) => `Pertanyaan ${i} dari ${n}`,
  resultTitle: "Perkiraan dan hasil Anda",
  guessed: "Perkiraan",
  scored: "Hasil",
  verdict: {
    over: (d) => `Perkiraan ${d} jawaban di atas hasil.`,
    under: (d) => `Perkiraan ${d} jawaban di bawah hasil.`,
    close: "Perkiraan meleset paling banyak satu jawaban dari hasil. Itu penilaian diri yang tepat.",
  },
  why: "Satu tes saja tidak banyak bercerita tentang Anda: efek ini menggambarkan rata-rata banyak orang, dan sepuluh pertanyaan adalah ukuran kasar. Namun membandingkan rasa yakin dengan hasil adalah kebiasaan yang berguna.",
  review: "Jawaban",
  yourAnswer: "Jawaban Anda",
  correct: "benar",
  again: "Lagi",
  privacy: "Jawaban tidak dikirim ke mana pun dan tidak disimpan.",
  questions: [
    { q: "Buku tulis dan pulpen harganya Rp 11.000. Buku tulis Rp 10.000 lebih mahal daripada pulpen. Berapa harga pulpen?", options: ["Rp 1.000", "Rp 500", "Rp 100", "Rp 1.500"], answer: 1 },
    { q: "5 printer mencetak 5 halaman dalam 5 menit. Berapa lama 100 printer mencetak 100 halaman?", options: ["100 menit", "20 menit", "5 menit", "1 menit"], answer: 2 },
    { q: "Di sebuah danau, teratai bertambah dua kali lipat setiap hari. Pada hari ke-48 teratai menutupi seluruh danau. Pada hari ke berapa teratai menutupi setengahnya?", options: ["Hari ke-24", "Hari ke-47", "Hari ke-36", "Hari ke-46"], answer: 1 },
    { q: "Planet mana yang paling dekat dengan Matahari?", options: ["Venus", "Mars", "Merkurius", "Bumi"], answer: 2 },
    { q: "«Semua mawar adalah bunga. Sebagian bunga cepat layu. Jadi sebagian mawar cepat layu.» Apakah kesimpulan ini mengikuti dari premisnya?", options: ["Ya, pasti", "Tidak, tidak mengikuti", "Hanya di musim kemarau", "Ya, jika mawarnya banyak"], answer: 1 },
    { q: "Angka berapa berikutnya: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Ibu Ani punya empat anak: Senin, Selasa, dan Rabu. Siapa nama anak keempat?", options: ["Kamis", "Ani", "Minggu", "Tidak bisa diketahui"], answer: 1 },
    { q: "Jam menunjukkan pukul 3.15. Berapa sudut antara jarum jam dan jarum menit?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Koin yang adil menunjukkan angka lima kali berturut-turut. Berapa peluang lemparan berikutnya juga menunjukkan angka?", options: ["Di bawah 50%", "Tepat 50%", "Di atas 50%", "Sekitar 3%"], answer: 1 },
    { q: "Tahun cahaya adalah satuan…", options: ["waktu", "jarak", "kecepatan", "kecerahan"], answer: 1 },
  ],
};

const VI: Strings = {
  title: "Thử xem: đoán trước kết quả của bạn",
  intro: "Mười câu hỏi ngắn về logic và kiến thức chung. Trước khi bắt đầu, hãy đoán bạn sẽ trả lời đúng bao nhiêu câu. Cuối cùng bạn sẽ thấy khoảng cách giữa dự đoán và kết quả.",
  start: "Bắt đầu",
  estimateQ: "Bạn nghĩ mình sẽ trả lời đúng bao nhiêu trên 10 câu?",
  estimateHint: "Chọn một con số. Không có dự đoán nào sai.",
  progress: (i, n) => `Câu ${i}/${n}`,
  resultTitle: "Dự đoán và kết quả của bạn",
  guessed: "Dự đoán",
  scored: "Kết quả",
  verdict: {
    over: (d) => `Dự đoán cao hơn kết quả ${d} câu.`,
    under: (d) => `Dự đoán thấp hơn kết quả ${d} câu.`,
    close: "Dự đoán lệch kết quả nhiều nhất một câu. Đó là tự đánh giá chính xác.",
  },
  why: "Một bài test duy nhất không nói được nhiều về bạn: hiệu ứng này mô tả mức trung bình của nhiều người, và mười câu hỏi chỉ là thước đo thô. Nhưng so sánh cảm giác chắc chắn với kết quả là một thói quen có ích.",
  review: "Đáp án",
  yourAnswer: "Bạn chọn",
  correct: "đúng",
  again: "Làm lại",
  privacy: "Câu trả lời không được gửi đi đâu và không được lưu lại.",
  questions: [
    { q: "Một quyển vở và một cây bút giá 11.000 đ. Quyển vở đắt hơn cây bút 10.000 đ. Cây bút giá bao nhiêu?", options: ["1.000 đ", "500 đ", "100 đ", "1.500 đ"], answer: 1 },
    { q: "5 máy in in 5 trang trong 5 phút. 100 máy in in 100 trang mất bao lâu?", options: ["100 phút", "20 phút", "5 phút", "1 phút"], answer: 2 },
    { q: "Trên một cái hồ, bèo tăng gấp đôi mỗi ngày. Đến ngày thứ 48 bèo phủ kín cả hồ. Ngày thứ mấy bèo phủ được nửa hồ?", options: ["Ngày 24", "Ngày 47", "Ngày 36", "Ngày 46"], answer: 1 },
    { q: "Hành tinh nào gần Mặt Trời nhất?", options: ["Sao Kim", "Sao Hỏa", "Sao Thủy", "Trái Đất"], answer: 2 },
    { q: "“Mọi bông hồng đều là hoa. Một số loài hoa nhanh tàn. Vậy một số bông hồng nhanh tàn.” Kết luận này có suy ra được từ tiền đề không?", options: ["Có, chắc chắn", "Không, không suy ra được", "Chỉ vào mùa khô", "Có, nếu hồng nhiều"], answer: 1 },
    { q: "Số tiếp theo là gì: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Mẹ của Lan có bốn người con: Xuân, Hạ và Thu. Người con thứ tư tên là gì?", options: ["Đông", "Lan", "Mai", "Không biết được"], answer: 1 },
    { q: "Đồng hồ chỉ 3 giờ 15. Góc giữa kim giờ và kim phút là bao nhiêu?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Một đồng xu cân đối ra mặt ngửa năm lần liên tiếp. Xác suất lần tung tiếp theo cũng ra mặt ngửa là bao nhiêu?", options: ["Dưới 50%", "Đúng 50%", "Trên 50%", "Khoảng 3%"], answer: 1 },
    { q: "Năm ánh sáng là đơn vị đo…", options: ["thời gian", "khoảng cách", "tốc độ", "độ sáng"], answer: 1 },
  ],
};

const DA: Strings = {
  title: "Test dig selv: gæt først dit resultat",
  intro: "Ti korte spørgsmål om logik og almen viden. Før du begynder, så gæt, hvor mange du får rigtige. Til sidst ser du forskellen mellem gæt og resultat.",
  start: "Start",
  estimateQ: "Hvor mange af de 10 spørgsmål tror du, at du får rigtige?",
  estimateHint: "Vælg et tal. Der findes ikke et forkert gæt.",
  progress: (i, n) => `Spørgsmål ${i} af ${n}`,
  resultTitle: "Dit gæt og dit resultat",
  guessed: "Gættet",
  scored: "Resultat",
  verdict: {
    over: (d) => `Dit gæt lå ${d} ${d === 1 ? "svar" : "svar"} over resultatet.`,
    under: (d) => `Dit gæt lå ${d} ${d === 1 ? "svar" : "svar"} under resultatet.`,
    close: "Gættet lå højst ét svar fra resultatet. Det er en træfsikker selvvurdering.",
  },
  why: "En enkelt quiz siger ikke meget om dig: effekten beskriver gennemsnit for mange mennesker, og ti spørgsmål er et groft mål. Det nyttige er vanen med at holde følelsen af sikkerhed op mod et resultat.",
  review: "Svar",
  yourAnswer: "Dit svar",
  correct: "rigtigt",
  again: "En gang til",
  privacy: "Dine svar sendes ingen steder hen og gemmes ikke.",
  questions: [
    { q: "En blok og en kuglepen koster tilsammen 11 kroner. Blokken koster 10 kroner mere end kuglepennen. Hvad koster kuglepennen?", options: ["1 krone", "50 øre", "10 øre", "1,50 kroner"], answer: 1 },
    { q: "5 printere printer 5 sider på 5 minutter. Hvor lang tid tager det 100 printere at printe 100 sider?", options: ["100 minutter", "20 minutter", "5 minutter", "1 minut"], answer: 2 },
    { q: "Algerne i en dam fordobles hver dag. På dag 48 dækker de hele dammen. Hvilken dag dækkede de halvdelen?", options: ["Dag 24", "Dag 47", "Dag 36", "Dag 46"], answer: 1 },
    { q: "Hvilken planet ligger tættest på Solen?", options: ["Venus", "Mars", "Merkur", "Jorden"], answer: 2 },
    { q: "”Alle roser er blomster. Nogle blomster visner hurtigt. Altså visner nogle roser hurtigt.” Følger konklusionen af præmisserne?", options: ["Ja, den må være sand", "Nej, den følger ikke", "Kun om sommeren", "Ja, hvis der er mange roser"], answer: 1 },
    { q: "Hvilket tal kommer så: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Annas mor har fire børn: Forår, Sommer og Efterår. Hvad hedder det fjerde?", options: ["Vinter", "Anna", "Årstid", "Det kan man ikke vide"], answer: 1 },
    { q: "Et ur viser 3.15. Hvor stor er vinklen mellem time- og minutviseren?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "En ærlig mønt er landet på krone fem gange i træk. Hvor stor er chancen for krone næste gang?", options: ["Under 50 %", "Præcis 50 %", "Over 50 %", "Omkring 3 %"], answer: 1 },
    { q: "Et lysår er en enhed for…", options: ["tid", "afstand", "hastighed", "lysstyrke"], answer: 1 },
  ],
};

const NB: Strings = {
  title: "Test deg selv: gjett resultatet ditt først",
  intro: "Ti korte spørsmål om logikk og allmennkunnskap. Før du begynner, gjett hvor mange du får riktig. Til slutt ser du forskjellen mellom gjetning og resultat.",
  start: "Start",
  estimateQ: "Hvor mange av de 10 spørsmålene tror du at du får riktig?",
  estimateHint: "Velg et tall. Det finnes ingen feil gjetning.",
  progress: (i, n) => `Spørsmål ${i} av ${n}`,
  resultTitle: "Gjetningen din og resultatet ditt",
  guessed: "Gjettet",
  scored: "Resultat",
  verdict: {
    over: (d) => `Gjetningen din lå ${d} ${d === 1 ? "svar" : "svar"} over resultatet.`,
    under: (d) => `Gjetningen din lå ${d} ${d === 1 ? "svar" : "svar"} under resultatet.`,
    close: "Gjetningen lå høyst ett svar fra resultatet. Det er en treffsikker selvvurdering.",
  },
  why: "En enkelt quiz sier lite om deg: effekten beskriver gjennomsnitt for mange mennesker, og ti spørsmål er et grovt mål. Det nyttige er vanen med å holde følelsen av sikkerhet opp mot et resultat.",
  review: "Svar",
  yourAnswer: "Svaret ditt",
  correct: "riktig",
  again: "Én gang til",
  privacy: "Svarene dine sendes ingen steder og lagres ikke.",
  questions: [
    { q: "En blokk og en penn koster til sammen 11 kroner. Blokken koster 10 kroner mer enn pennen. Hva koster pennen?", options: ["1 krone", "50 øre", "10 øre", "1,50 kroner"], answer: 1 },
    { q: "5 skrivere skriver ut 5 sider på 5 minutter. Hvor lang tid bruker 100 skrivere på å skrive ut 100 sider?", options: ["100 minutter", "20 minutter", "5 minutter", "1 minutt"], answer: 2 },
    { q: "Algene i en dam dobles hver dag. På dag 48 dekker de hele dammen. Hvilken dag dekket de halvparten?", options: ["Dag 24", "Dag 47", "Dag 36", "Dag 46"], answer: 1 },
    { q: "Hvilken planet ligger nærmest sola?", options: ["Venus", "Mars", "Merkur", "Jorda"], answer: 2 },
    { q: "«Alle roser er blomster. Noen blomster visner fort. Altså visner noen roser fort.» Følger konklusjonen av premissene?", options: ["Ja, den må være sann", "Nei, den følger ikke", "Bare om sommeren", "Ja, hvis det er mange roser"], answer: 1 },
    { q: "Hvilket tall kommer så: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Annas mor har fire barn: Vår, Sommer og Høst. Hva heter det fjerde?", options: ["Vinter", "Anna", "Årstid", "Det kan man ikke vite"], answer: 1 },
    { q: "En klokke viser 3.15. Hvor stor er vinkelen mellom time- og minuttviseren?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "En ærlig mynt har landet på kron fem ganger på rad. Hvor stor er sjansen for kron neste gang?", options: ["Under 50 %", "Nøyaktig 50 %", "Over 50 %", "Rundt 3 %"], answer: 1 },
    { q: "Et lysår er en enhet for …", options: ["tid", "avstand", "fart", "lysstyrke"], answer: 1 },
  ],
};

const FI: Strings = {
  title: "Testaa itsesi: arvaa ensin tuloksesi",
  intro: "Kymmenen lyhyttä kysymystä logiikasta ja yleistiedosta. Arvaa ennen aloittamista, montako saat oikein. Lopuksi näet arvauksen ja tuloksen eron.",
  start: "Aloita",
  estimateQ: "Montako kymmenestä kysymyksestä luulet saavasi oikein?",
  estimateHint: "Valitse luku. Väärää arvausta ei ole.",
  progress: (i, n) => `Kysymys ${i}/${n}`,
  resultTitle: "Arvauksesi ja tuloksesi",
  guessed: "Arvaus",
  scored: "Tulos",
  verdict: {
    over: (d) => `Arvauksesi oli ${d} ${d === 1 ? "vastauksen" : "vastausta"} tulosta suurempi.`,
    under: (d) => `Arvauksesi oli ${d} ${d === 1 ? "vastauksen" : "vastausta"} tulosta pienempi.`,
    close: "Arvaus osui korkeintaan yhden vastauksen päähän tuloksesta. Se on tarkka itsearvio.",
  },
  why: "Yksi visa kertoo sinusta vähän: ilmiö kuvaa monen ihmisen keskiarvoja, ja kymmenen kysymystä on karkea mittari. Hyödyllistä on tapa verrata varmuuden tunnetta tulokseen.",
  review: "Vastaukset",
  yourAnswer: "Vastauksesi",
  correct: "oikein",
  again: "Uudelleen",
  privacy: "Vastauksiasi ei lähetetä minnekään eikä tallenneta.",
  questions: [
    { q: "Vihko ja kynä maksavat yhteensä 1,10 euroa. Vihko maksaa euron enemmän kuin kynä. Paljonko kynä maksaa?", options: ["10 senttiä", "5 senttiä", "1 sentin", "15 senttiä"], answer: 1 },
    { q: "5 tulostinta tulostaa 5 sivua 5 minuutissa. Kauanko 100 tulostimelta kestää tulostaa 100 sivua?", options: ["100 minuuttia", "20 minuuttia", "5 minuuttia", "1 minuutin"], answer: 2 },
    { q: "Lammen levät kaksinkertaistuvat joka päivä. Päivänä 48 ne peittävät koko lammen. Minä päivänä ne peittivät puolet?", options: ["Päivänä 24", "Päivänä 47", "Päivänä 36", "Päivänä 46"], answer: 1 },
    { q: "Mikä planeetta on lähimpänä aurinkoa?", options: ["Venus", "Mars", "Merkurius", "Maa"], answer: 2 },
    { q: "”Kaikki ruusut ovat kukkia. Jotkin kukat kuihtuvat nopeasti. Siis jotkin ruusut kuihtuvat nopeasti.” Seuraako johtopäätös premisseistä?", options: ["Kyllä, sen on oltava totta", "Ei, se ei seuraa", "Vain kesällä", "Kyllä, jos ruusuja on paljon"], answer: 1 },
    { q: "Mikä luku tulee seuraavaksi: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Annan äidillä on neljä lasta: Kevät, Kesä ja Syksy. Mikä on neljännen nimi?", options: ["Talvi", "Anna", "Vuodenaika", "Sitä ei voi tietää"], answer: 1 },
    { q: "Kello on 3.15. Kuinka suuri on tunti- ja minuuttiviisarin välinen kulma?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Reilu kolikko on pudonnut kruunalle viisi kertaa peräkkäin. Mikä on kruunan todennäköisyys seuraavalla kerralla?", options: ["Alle 50 %", "Tasan 50 %", "Yli 50 %", "Noin 3 %"], answer: 1 },
    { q: "Valovuosi on …", options: ["ajan yksikkö", "pituuden yksikkö", "nopeuden yksikkö", "kirkkauden yksikkö"], answer: 1 },
  ],
};

const SK: Strings = {
  title: "Vyskúšajte si to: najprv odhadnite svoje skóre",
  intro: "Desať krátkych otázok z logiky a všeobecného prehľadu. Skôr než začnete, odhadnite, koľko z nich zodpoviete správne. Na konci uvidíte rozdiel medzi odhadom a skóre.",
  start: "Štart",
  estimateQ: "Koľko z 10 otázok podľa vás zodpoviete správne?",
  estimateHint: "Vyberte číslo. Zlý odhad neexistuje.",
  progress: (i, n) => `Otázka ${i} z ${n}`,
  resultTitle: "Váš odhad a skóre",
  guessed: "Odhad",
  scored: "Výsledok",
  verdict: {
    over: (d) => `Odhad bol o ${d} ${pluralCs(d, "odpoveď", "odpovede", "odpovedí")} vyšší než skóre.`,
    under: (d) => `Odhad bol o ${d} ${pluralCs(d, "odpoveď", "odpovede", "odpovedí")} nižší než skóre.`,
    close: "Odhad sa od skóre líšil najviac o jednu odpoveď. To je presné sebahodnotenie.",
  },
  why: "Jeden kvíz o vás veľa nepovie: efekt opisuje priemery mnohých ľudí a desať otázok je hrubé meranie. Užitočný je zvyk porovnávať pocit istoty s výsledkom.",
  review: "Odpovede",
  yourAnswer: "Vaša odpoveď",
  correct: "správne",
  again: "Znova",
  privacy: "Vaše odpovede sa nikam neodosielajú a neukladajú.",
  questions: [
    { q: "Zošit a pero stoja spolu 1,10 €. Zošit je o 1 € drahší než pero. Koľko stojí pero?", options: ["10 centov", "5 centov", "1 €", "15 centov"], answer: 1 },
    { q: "5 tlačiarní vytlačí 5 strán za 5 minút. Za ako dlho vytlačí 100 tlačiarní 100 strán?", options: ["100 minút", "20 minút", "5 minút", "1 minútu"], answer: 2 },
    { q: "Riasa na rybníku sa každý deň zdvojnásobí. 48. deň pokryje celý rybník. Kedy pokryla polovicu?", options: ["24. deň", "47. deň", "36. deň", "46. deň"], answer: 1 },
    { q: "Ktorá planéta je najbližšie k Slnku?", options: ["Venuša", "Mars", "Merkúr", "Zem"], answer: 2 },
    { q: "„Všetky ruže sú kvety. Niektoré kvety rýchlo vädnú. Teda niektoré ruže rýchlo vädnú.“ Vyplýva záver z predpokladov?", options: ["Áno, musí platiť", "Nie, nevyplýva", "Len v lete", "Áno, ak je ruží veľa"], answer: 1 },
    { q: "Aké číslo nasleduje: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anina mama má štyri deti: Jar, Leto a Jeseň. Ako sa volá štvrté?", options: ["Zima", "Ana", "Ročné obdobie", "Nedá sa zistiť"], answer: 1 },
    { q: "Hodiny ukazujú 3:15. Aký uhol zviera hodinová a minútová ručička?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Spravodlivá minca padla päťkrát po sebe na znak. Aká je pravdepodobnosť znaku v ďalšom hode?", options: ["Menej než 50 %", "Presne 50 %", "Viac než 50 %", "Asi 3 %"], answer: 1 },
    { q: "Svetelný rok je jednotka…", options: ["času", "vzdialenosti", "rýchlosti", "jasu"], answer: 1 },
  ],
};

const HR: Strings = {
  title: "Isprobajte: prvo procijenite svoj rezultat",
  intro: "Deset kratkih pitanja iz logike i opće kulture. Prije početka procijenite koliko ćete ih točno odgovoriti. Na kraju ćete vidjeti razliku između procjene i rezultata.",
  start: "Start",
  estimateQ: "Što mislite, na koliko od 10 pitanja ćete točno odgovoriti?",
  estimateHint: "Odaberite broj. Pogrešne procjene nema.",
  progress: (i, n) => `Pitanje ${i} od ${n}`,
  resultTitle: "Vaša procjena i rezultat",
  guessed: "Procjena",
  scored: "Rezultat",
  verdict: {
    over: (d) => `Procjena je bila za ${d} ${pluralRu(d, "odgovor", "odgovora", "odgovora")} viša od rezultata.`,
    under: (d) => `Procjena je bila za ${d} ${pluralRu(d, "odgovor", "odgovora", "odgovora")} niža od rezultata.`,
    close: "Procjena se od rezultata razlikovala najviše za jedan odgovor. To je točna samoprocjena.",
  },
  why: "Jedan kviz ne govori mnogo o vama: efekt opisuje prosjeke mnogih ljudi, a deset pitanja grubo je mjerenje. Korisna je navika uspoređivati osjećaj sigurnosti s rezultatom.",
  review: "Odgovori",
  yourAnswer: "Vaš odgovor",
  correct: "točno",
  again: "Ponovno",
  privacy: "Vaši se odgovori nikamo ne šalju i ne spremaju.",
  questions: [
    { q: "Bilježnica i olovka zajedno stoje 1,10 €. Bilježnica je 1 € skuplja od olovke. Koliko stoji olovka?", options: ["10 centi", "5 centi", "1 €", "15 centi"], answer: 1 },
    { q: "5 pisača ispiše 5 stranica za 5 minuta. Za koliko će 100 pisača ispisati 100 stranica?", options: ["100 minuta", "20 minuta", "5 minuta", "1 minutu"], answer: 2 },
    { q: "Alge na jezercu svaki se dan udvostruče. 48. dana prekriju cijelo jezerce. Kada su prekrile pola?", options: ["24. dana", "47. dana", "36. dana", "46. dana"], answer: 1 },
    { q: "Koji je planet najbliži Suncu?", options: ["Venera", "Mars", "Merkur", "Zemlja"], answer: 2 },
    { q: "„Sve ruže su cvijeće. Neko cvijeće brzo vene. Dakle, neke ruže brzo venu.“ Slijedi li zaključak iz pretpostavki?", options: ["Da, mora vrijediti", "Ne, ne slijedi", "Samo ljeti", "Da, ako je ruža mnogo"], answer: 1 },
    { q: "Koji broj slijedi: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anina mama ima četvero djece: Proljeće, Ljeto i Jesen. Kako se zove četvrto?", options: ["Zima", "Ana", "Godišnje doba", "Ne može se znati"], answer: 1 },
    { q: "Sat pokazuje 3:15. Koliki kut zatvaraju mala i velika kazaljka?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Ispravan novčić pet je puta zaredom pao na pismo. Kolika je vjerojatnost pisma u sljedećem bacanju?", options: ["Manje od 50 %", "Točno 50 %", "Više od 50 %", "Oko 3 %"], answer: 1 },
    { q: "Svjetlosna godina jedinica je za…", options: ["vrijeme", "udaljenost", "brzinu", "sjaj"], answer: 1 },
  ],
};
// Български: България е в еврозоната от 1.01.2026 — сумите са в евро.
const BG: Strings = {
  title: "Опитайте: първо преценете резултата си",
  intro: "Десет кратки въпроса по логика и обща култура. Преди началото преценете на колко ще отговорите вярно. Накрая ще видите разликата между оценката и резултата.",
  start: "Старт",
  estimateQ: "Как мислите, на колко от 10 въпроса ще отговорите вярно?",
  estimateHint: "Изберете число. Грешна оценка няма.",
  progress: (i, n) => `Въпрос ${i} от ${n}`,
  resultTitle: "Вашата оценка и резултат",
  guessed: "Оценка",
  scored: "Резултат",
  verdict: {
    over: (d) => `Оценката беше с ${d} ${d === 1 ? "отговор" : "отговора"} по-висока от резултата.`,
    under: (d) => `Оценката беше с ${d} ${d === 1 ? "отговор" : "отговора"} по-ниска от резултата.`,
    close: "Оценката се различаваше от резултата най-много с един отговор. Това е точна самооценка.",
  },
  why: "Един тест казва малко за вас: ефектът описва средни стойности на много хора, а десет въпроса са грубо измерване. Полезен навик е да сравнявате усещането за увереност с резултата.",
  review: "Отговори",
  yourAnswer: "Вашият отговор",
  correct: "вярно",
  again: "Отново",
  privacy: "Отговорите ви не се изпращат никъде и не се запазват.",
  questions: [
    { q: "Тетрадка и химикалка заедно струват 1,10 €. Тетрадката е с 1 € по-скъпа от химикалката. Колко струва химикалката?", options: ["10 цента", "5 цента", "1 €", "15 цента"], answer: 1 },
    { q: "5 принтера отпечатват 5 страници за 5 минути. За колко време 100 принтера ще отпечатат 100 страници?", options: ["100 минути", "20 минути", "5 минути", "1 минута"], answer: 2 },
    { q: "Водораслите в езерце се удвояват всеки ден. На 48-ия ден покриват цялото езерце. Кога са покривали половината?", options: ["На 24-тия ден", "На 47-ия ден", "На 36-ия ден", "На 46-ия ден"], answer: 1 },
    { q: "Коя планета е най-близо до Слънцето?", options: ["Венера", "Марс", "Меркурий", "Земята"], answer: 2 },
    { q: "„Всички рози са цветя. Някои цветя бързо увяхват. Следователно някои рози бързо увяхват.“ Следва ли изводът от предпоставките?", options: ["Да, задължително", "Не, не следва", "Само през лятото", "Да, ако розите са много"], answer: 1 },
    { q: "Кое число следва: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Майката на Ана има четири деца: Пролет, Лято и Есен. Как се казва четвъртото?", options: ["Зима", "Ана", "Сезон", "Не може да се знае"], answer: 1 },
    { q: "Часовникът показва 3:15. Какъв ъгъл сключват малката и голямата стрелка?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Честна монета е паднала пет пъти подред на лице. Каква е вероятността за лице при следващото хвърляне?", options: ["Под 50 %", "Точно 50 %", "Над 50 %", "Около 3 %"], answer: 1 },
    { q: "Светлинната година е мерна единица за…", options: ["време", "разстояние", "скорост", "яркост"], answer: 1 },
  ],
};
const MK: Strings = {
  title: "Обидете се: прво проценете го својот резултат",
  intro: "Десет кратки прашања од логика и општа култура. Пред почетокот проценете на колку ќе одговорите точно. На крајот ќе ја видите разликата меѓу проценката и резултатот.",
  start: "Почни",
  estimateQ: "Што мислите, на колку од 10 прашања ќе одговорите точно?",
  estimateHint: "Изберете број. Погрешна проценка нема.",
  progress: (i, n) => `Прашање ${i} од ${n}`,
  resultTitle: "Вашата проценка и резултат",
  guessed: "Проценка",
  scored: "Резултат",
  verdict: {
    over: (d) => `Проценката беше за ${d} ${d % 10 === 1 && d % 100 !== 11 ? "одговор" : "одговори"} повисока од резултатот.`,
    under: (d) => `Проценката беше за ${d} ${d % 10 === 1 && d % 100 !== 11 ? "одговор" : "одговори"} пониска од резултатот.`,
    close: "Проценката се разликуваше од резултатот најмногу за еден одговор. Тоа е точна самопроценка.",
  },
  why: "Еден тест кажува малку за вас: ефектот опишува просечни вредности кај многу луѓе, а десет прашања се грубо мерење. Корисна навика е да го споредувате чувството на сигурност со резултатот.",
  review: "Одговори",
  yourAnswer: "Вашиот одговор",
  correct: "точно",
  again: "Повторно",
  privacy: "Вашите одговори не се испраќаат никаде и не се зачувуваат.",
  questions: [
    { q: "Тетратка и пенкало заедно чинат 110 денари. Тетратката е 100 денари поскапа од пенкалото. Колку чини пенкалото?", options: ["10 денари", "5 денари", "100 денари", "15 денари"], answer: 1 },
    { q: "5 печатачи печатат 5 страници за 5 минути. За колку време 100 печатачи ќе испечатат 100 страници?", options: ["100 минути", "20 минути", "5 минути", "1 минута"], answer: 2 },
    { q: "Алгите во едно езерце се удвојуваат секој ден. На 48-миот ден го покриваат целото езерце. Кога покривале половина?", options: ["На 24-тиот ден", "На 47-миот ден", "На 36-тиот ден", "На 46-тиот ден"], answer: 1 },
    { q: "Која планета е најблиску до Сонцето?", options: ["Венера", "Марс", "Меркур", "Земјата"], answer: 2 },
    { q: "„Сите рози се цвеќиња. Некои цвеќиња брзо венеат. Значи, некои рози брзо венеат.“ Дали заклучокот следува од премисите?", options: ["Да, задолжително", "Не, не следува", "Само во лето", "Да, ако розите се многу"], answer: 1 },
    { q: "Кој број следува: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Мајката на Ана има четири деца: Пролет, Лето и Есен. Како се вика четвртото?", options: ["Зима", "Ана", "Сезона", "Не може да се знае"], answer: 1 },
    { q: "Часовникот покажува 3:15. Колкав агол зафаќаат малата и големата стрелка?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Фер паричка пет пати по ред паднала на глава. Колкава е веројатноста за глава при следното фрлање?", options: ["Под 50%", "Точно 50%", "Над 50%", "Околу 3%"], answer: 1 },
    { q: "Светлосната година е мерна единица за…", options: ["време", "растојание", "брзина", "осветленост"], answer: 1 },
  ],
};

const TG: Strings = {
  title: "Санҷед: аввал натиҷаи худро пешбинӣ кунед",
  intro: "Даҳ саволи кӯтоҳ оид ба мантиқ ва донишҳои умумӣ. Пеш аз оғоз пешбинӣ кунед, ки ба чандтоаш дуруст ҷавоб медиҳед. Дар охир фарқи байни пешбинӣ ва натиҷаро мебинед.",
  start: "Оғоз",
  estimateQ: "Ба фикри шумо, ба чанд саволи 10-то дуруст ҷавоб медиҳед?",
  estimateHint: "Рақамро интихоб кунед. Пешбинии нодуруст вуҷуд надорад.",
  progress: (i, n) => `Саволи ${i} аз ${n}`,
  resultTitle: "Пешбинӣ ва натиҷаи шумо",
  guessed: "Пешбинӣ",
  scored: "Натиҷа",
  verdict: {
    over: (d) => `Пешбинӣ аз натиҷа ${d} ҷавоб баландтар буд.`,
    under: (d) => `Пешбинӣ аз натиҷа ${d} ҷавоб пасттар буд.`,
    close: "Пешбинӣ аз натиҷа бештар аз як ҷавоб фарқ накард. Ин худбаҳодиҳии дақиқ аст.",
  },
  why: "Як тест дар бораи шумо кам мегӯяд: эффект қиматҳои миёнаи бисёр одамонро тавсиф мекунад, даҳ савол бошад, андозагирии дағал аст. Одати муфид — ҳисси боварии худро бо натиҷа муқоиса кардан.",
  review: "Ҷавобҳо",
  yourAnswer: "Ҷавоби шумо",
  correct: "дуруст",
  again: "Боз як бор",
  privacy: "Ҷавобҳои шумо ба ҷое фиристода намешаванд ва нигоҳ дошта намешаванд.",
  questions: [
    { q: "Дафтар ва ручка якҷоя 1,10 сомонӣ меистанд. Дафтар аз ручка 1 сомонӣ гаронтар аст. Ручка чанд пул меистад?", options: ["10 дирам", "5 дирам", "1 сомонӣ", "15 дирам"], answer: 1 },
    { q: "5 принтер дар 5 дақиқа 5 саҳифа чоп мекунанд. 100 принтер 100 саҳифаро дар чанд вақт чоп мекунанд?", options: ["100 дақиқа", "20 дақиқа", "5 дақиқа", "1 дақиқа"], answer: 2 },
    { q: "Алафҳои обӣ дар ҳавз ҳар рӯз ду баробар мешаванд. Дар рӯзи 48-ум тамоми ҳавзро мепӯшонанд. Нисфи ҳавзро кай пӯшонда буданд?", options: ["Дар рӯзи 24-ум", "Дар рӯзи 47-ум", "Дар рӯзи 36-ум", "Дар рӯзи 46-ум"], answer: 1 },
    { q: "Кадом сайёра ба Офтоб наздиктар аст?", options: ["Зӯҳра", "Миррих", "Уторид", "Замин"], answer: 2 },
    { q: "«Ҳамаи садбаргҳо гуланд. Баъзе гулҳо зуд пажмурда мешаванд. Пас, баъзе садбаргҳо зуд пажмурда мешаванд.» Оё хулоса аз муқаддимаҳо бармеояд?", options: ["Ҳа, ҳатман", "Не, барнамеояд", "Танҳо тобистон", "Ҳа, агар садбарг бисёр бошад"], answer: 1 },
    { q: "Кадом рақам баъд меояд: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Модари Анора чор фарзанд дорад: Баҳор, Тобистон ва Тирамоҳ. Номи чорумӣ чист?", options: ["Зимистон", "Анора", "Фасл", "Донистан мумкин нест"], answer: 1 },
    { q: "Соат 3:15-ро нишон медиҳад. Байни ақрабаки хурд ва калон кунҷ чанд дараҷа аст?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Тангаи одилона панҷ бор пайдарпай ба тарафи «рӯй» афтод. Эҳтимоли «рӯй» дар партоби навбатӣ чанд аст?", options: ["Камтар аз 50%", "Маҳз 50%", "Бештар аз 50%", "Тақрибан 3%"], answer: 1 },
    { q: "Соли рӯшноӣ воҳиди андозагирии … аст", options: ["вақт", "масофа", "суръат", "равшанӣ"], answer: 1 },
  ],
};
// Српски: износи у динарима.
const SR: Strings = {
  title: "Пробајте: прво процените свој резултат",
  intro: "Десет кратких питања из логике и опште културе. Пре почетка процените на колико ћете тачно одговорити. На крају ћете видети разлику између процене и резултата.",
  start: "Старт",
  estimateQ: "Шта мислите, на колико од 10 питања ћете тачно одговорити?",
  estimateHint: "Изаберите број. Погрешне процене нема.",
  progress: (i, n) => `Питање ${i} од ${n}`,
  resultTitle: "Ваша процена и резултат",
  guessed: "Процена",
  scored: "Резултат",
  verdict: {
    over: (d) => `Процена је била за ${d} ${pluralRu(d, "одговор", "одговора", "одговора")} виша од резултата.`,
    under: (d) => `Процена је била за ${d} ${pluralRu(d, "одговор", "одговора", "одговора")} нижа од резултата.`,
    close: "Процена се од резултата разликовала највише за један одговор. То је тачна самопроцена.",
  },
  why: "Један тест мало говори о вама: ефекат описује просеке великог броја људи, а десет питања је грубо мерење. Користан навик је поредити осећај сигурности са резултатом.",
  review: "Одговори",
  yourAnswer: "Ваш одговор",
  correct: "тачно",
  again: "Поново",
  privacy: "Ваши одговори се никуда не шаљу и не чувају се.",
  questions: [
    { q: "Свеска и оловка заједно коштају 110 динара. Свеска је 100 динара скупља од оловке. Колико кошта оловка?", options: ["10 динара", "5 динара", "100 динара", "15 динара"], answer: 1 },
    { q: "5 штампача одштампа 5 страна за 5 минута. За колико ће 100 штампача одштампати 100 страна?", options: ["100 минута", "20 минута", "5 минута", "1 минут"], answer: 2 },
    { q: "Алге у бари се удвостручују сваког дана. 48. дана прекривају целу бару. Када су прекривале половину?", options: ["24. дана", "47. дана", "36. дана", "46. дана"], answer: 1 },
    { q: "Која је планета најближа Сунцу?", options: ["Венера", "Марс", "Меркур", "Земља"], answer: 2 },
    { q: "„Све руже су цвеће. Неко цвеће брзо вене. Дакле, неке руже брзо вену.“ Да ли закључак следи из премиса?", options: ["Да, обавезно", "Не, не следи", "Само лети", "Да, ако има много ружа"], answer: 1 },
    { q: "Који број следи: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Анина мама има четворо деце: Пролеће, Лето и Јесен. Како се зове четврто?", options: ["Зима", "Ана", "Годишње доба", "Не може се знати"], answer: 1 },
    { q: "Сат показује 3:15. Колики угао заклапају мала и велика казаљка?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Исправан новчић пао је пет пута заредом на писмо. Колика је вероватноћа за писмо при следећем бацању?", options: ["Мање од 50 %", "Тачно 50 %", "Више од 50 %", "Око 3 %"], answer: 1 },
    { q: "Светлосна година је јединица за…", options: ["време", "раздаљину", "брзину", "сјај"], answer: 1 },
  ],
};
// Slovenščina: zneski v evrih.
const SL: Strings = {
  title: "Preizkusi: najprej oceni svoj rezultat",
  intro: "Deset kratkih vprašanj iz logike in splošne razgledanosti. Pred začetkom oceni, koliko pravilnih odgovorov pričakuješ. Na koncu se pokaže razlika med oceno in rezultatom.",
  start: "Začni",
  estimateQ: "Koliko pravilnih odgovorov od 10 pričakuješ?",
  estimateHint: "Izberi število. Napačne ocene ni.",
  progress: (i, n) => `Vprašanje ${i} od ${n}`,
  resultTitle: "Tvoja ocena in rezultat",
  guessed: "Ocena",
  scored: "Rezultat",
  verdict: {
    over: (d) => `Ocena je bila za ${d} ${pluralSl(d, "odgovor", "odgovora", "odgovore", "odgovorov")} višja od rezultata.`,
    under: (d) => `Ocena je bila za ${d} ${pluralSl(d, "odgovor", "odgovora", "odgovore", "odgovorov")} nižja od rezultata.`,
    close: "Ocena se je od rezultata razlikovala največ za en odgovor. To je natančna samoocena.",
  },
  why: "En test o tebi pove malo: učinek opisuje povprečja velikega števila ljudi, deset vprašanj pa je grobo merilo. Koristna navada je primerjati občutek gotovosti z rezultatom.",
  review: "Odgovori",
  yourAnswer: "Tvoj odgovor",
  correct: "pravilno",
  again: "Znova",
  privacy: "Tvoji odgovori se nikamor ne pošiljajo in se ne shranjujejo.",
  questions: [
    { q: "Zvezek in svinčnik skupaj staneta 1,10 €. Zvezek je za 1 € dražji od svinčnika. Koliko stane svinčnik?", options: ["10 centov", "5 centov", "1 €", "15 centov"], answer: 1 },
    { q: "5 tiskalnikov natisne 5 strani v 5 minutah. V kolikšnem času natisne 100 tiskalnikov 100 strani?", options: ["100 minut", "20 minut", "5 minut", "1 minuta"], answer: 2 },
    { q: "Alge v ribniku se vsak dan podvojijo. 48. dan prekrijejo ves ribnik. Kdaj so prekrivale polovico?", options: ["24. dan", "47. dan", "36. dan", "46. dan"], answer: 1 },
    { q: "Kateri planet je najbližje Soncu?", options: ["Venera", "Mars", "Merkur", "Zemlja"], answer: 2 },
    { q: "„Vse vrtnice so rože. Nekatere rože hitro ovenijo. Torej nekatere vrtnice hitro ovenijo.“ Ali sklep sledi iz premis?", options: ["Da, nujno", "Ne, ne sledi", "Samo poleti", "Da, če je vrtnic veliko"], answer: 1 },
    { q: "Katero število sledi: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anina mama ima štiri otroke: Pomlad, Poletje in Jesen. Kako je ime četrtemu?", options: ["Zima", "Ana", "Letni čas", "Ni mogoče vedeti"], answer: 1 },
    { q: "Ura kaže 3.15. Kolikšen kot oklepata mali in veliki kazalec?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Pošten kovanec je petkrat zapored padel na grb. Kolikšna je verjetnost za grb pri naslednjem metu?", options: ["Manj kot 50 %", "Natanko 50 %", "Več kot 50 %", "Okoli 3 %"], answer: 1 },
    { q: "Svetlobno leto je enota za …", options: ["čas", "razdaljo", "hitrost", "svetlost"], answer: 1 },
  ],
};
// Lietuvių: sumos eurais.
const LT: Strings = {
  title: "Išbandykite: pirmiausia įvertinkite savo rezultatą",
  intro: "Dešimt trumpų logikos ir bendrojo išsilavinimo klausimų. Prieš pradžią įvertinkite, kiek teisingų atsakymų tikitės. Pabaigoje pamatysite skirtumą tarp įvertinimo ir rezultato.",
  start: "Pradėti",
  estimateQ: "Kiek teisingų atsakymų iš 10 tikitės?",
  estimateHint: "Pasirinkite skaičių. Neteisingo įvertinimo nėra.",
  progress: (i, n) => `Klausimas ${i} iš ${n}`,
  resultTitle: "Jūsų įvertinimas ir rezultatas",
  guessed: "Įvertinimas",
  scored: "Rezultatas",
  verdict: {
    over: (d) => `Įvertinimas viršijo rezultatą: skirtumas – ${d}.`,
    under: (d) => `Įvertinimas buvo mažesnis už rezultatą: skirtumas – ${d}.`,
    close: "Įvertinimas nuo rezultato skyrėsi ne daugiau kaip vienu atsakymu. Tai tikslus savęs vertinimas.",
  },
  why: "Vienas testas apie jus pasako nedaug: efektas aprašo didelių žmonių grupių vidurkius, o dešimt klausimų – grubus matas. Naudingas įprotis – lyginti pasitikėjimo jausmą su rezultatu.",
  review: "Atsakymai",
  yourAnswer: "Jūsų atsakymas",
  correct: "teisingai",
  again: "Dar kartą",
  privacy: "Jūsų atsakymai niekur nesiunčiami ir nesaugomi.",
  questions: [
    { q: "Sąsiuvinis ir pieštukas kartu kainuoja 1,10 €. Sąsiuvinis 1 € brangesnis už pieštuką. Kiek kainuoja pieštukas?", options: ["10 centų", "5 centai", "1 €", "15 centų"], answer: 1 },
    { q: "5 spausdintuvai per 5 minutes išspausdina 5 puslapius. Per kiek laiko 100 spausdintuvų išspausdins 100 puslapių?", options: ["100 minučių", "20 minučių", "5 minutės", "1 minutė"], answer: 2 },
    { q: "Dumbliai tvenkinyje kasdien padvigubėja. 48-ą dieną jie uždengia visą tvenkinį. Kada jie dengė pusę tvenkinio?", options: ["24-ą dieną", "47-ą dieną", "36-ą dieną", "46-ą dieną"], answer: 1 },
    { q: "Kuri planeta yra arčiausiai Saulės?", options: ["Venera", "Marsas", "Merkurijus", "Žemė"], answer: 2 },
    { q: "„Visos rožės yra gėlės. Kai kurios gėlės greitai nuvysta. Vadinasi, kai kurios rožės greitai nuvysta.“ Ar išvada išplaukia iš prielaidų?", options: ["Taip, būtinai", "Ne, neišplaukia", "Tik vasarą", "Taip, jei rožių daug"], answer: 1 },
    { q: "Koks skaičius toliau: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anos mama turi keturis vaikus. Trys iš jų – Pavasaris, Vasara ir Ruduo. Koks ketvirtojo vardas?", options: ["Žiema", "Ana", "Metų laikas", "Neįmanoma žinoti"], answer: 1 },
    { q: "Laikrodis rodo 3:15. Kokį kampą sudaro valandinė ir minutinė rodyklės?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Simetriška moneta penkis kartus iš eilės iškrito herbu. Kokia tikimybė, kad kitą kartą iškris herbas?", options: ["Mažiau nei 50 %", "Lygiai 50 %", "Daugiau nei 50 %", "Apie 3 %"], answer: 1 },
    { q: "Šviesmetis – tai … matavimo vienetas.", options: ["laiko", "atstumo", "greičio", "ryškumo"], answer: 1 },
  ],
};
// Latviešu: summas eiro.
const LV: Strings = {
  title: "Izmēģiniet: vispirms novērtējiet savu rezultātu",
  intro: "Desmit īsi loģikas un vispārējās erudīcijas jautājumi. Pirms sākuma novērtējiet, cik pareizu atbilžu sagaidāt. Beigās redzēsiet starpību starp novērtējumu un rezultātu.",
  start: "Sākt",
  estimateQ: "Cik pareizu atbilžu no 10 jūs sagaidāt?",
  estimateHint: "Izvēlieties skaitli. Nepareiza novērtējuma nav.",
  progress: (i, n) => `Jautājums ${i} no ${n}`,
  resultTitle: "Jūsu novērtējums un rezultāts",
  guessed: "Novērtējums",
  scored: "Rezultāts",
  verdict: {
    over: (d) => `Novērtējums pārsniedza rezultātu: starpība – ${d}.`,
    under: (d) => `Novērtējums bija mazāks par rezultātu: starpība – ${d}.`,
    close: "Novērtējums no rezultāta atšķīrās ne vairāk kā par vienu atbildi. Tā ir precīza pašvērtēšana.",
  },
  why: "Viens tests par jums pasaka maz: efekts apraksta lielu cilvēku grupu vidējos rādītājus, un desmit jautājumi ir rupjš mērs. Noderīgs ieradums – salīdzināt pārliecības sajūtu ar rezultātu.",
  review: "Atbildes",
  yourAnswer: "Jūsu atbilde",
  correct: "pareizi",
  again: "Vēlreiz",
  privacy: "Jūsu atbildes netiek nekur sūtītas un netiek saglabātas.",
  questions: [
    { q: "Burtnīca un zīmulis kopā maksā 1,10 €. Burtnīca ir par 1 € dārgāka nekā zīmulis. Cik maksā zīmulis?", options: ["10 centi", "5 centi", "1 €", "15 centi"], answer: 1 },
    { q: "5 printeri 5 minūtēs izdrukā 5 lapas. Cik ilgā laikā 100 printeri izdrukās 100 lapas?", options: ["100 minūtēs", "20 minūtēs", "5 minūtēs", "1 minūtē"], answer: 2 },
    { q: "Aļģes dīķī katru dienu dubultojas. 48. dienā tās pārklāj visu dīķi. Kurā dienā tās pārklāja pusi dīķa?", options: ["24. dienā", "47. dienā", "36. dienā", "46. dienā"], answer: 1 },
    { q: "Kura planēta ir vistuvāk Saulei?", options: ["Venēra", "Marss", "Merkurs", "Zeme"], answer: 2 },
    { q: "«Visas rozes ir puķes. Dažas puķes ātri novīst. Tātad dažas rozes ātri novīst.» Vai secinājums izriet no premisām?", options: ["Jā, noteikti", "Nē, neizriet", "Tikai vasarā", "Jā, ja rožu ir daudz"], answer: 1 },
    { q: "Kāds skaitlis ir nākamais: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Annas mātei ir četri bērni. Trīs no tiem ir Pavasaris, Vasara un Rudens. Kā sauc ceturto?", options: ["Ziema", "Anna", "Gadalaiks", "Nav iespējams zināt"], answer: 1 },
    { q: "Pulkstenis rāda 3:15. Kādu leņķi veido stundu un minūšu rādītājs?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Simetriska monēta piecas reizes pēc kārtas uzkritusi ar ģerboni uz augšu. Kāda ir varbūtība, ka nākamreiz uzkritīs ģerbonis?", options: ["Mazāka par 50 %", "Tieši 50 %", "Lielāka par 50 %", "Apmēram 3 %"], answer: 1 },
    { q: "Gaismas gads ir … mērvienība.", options: ["laika", "attāluma", "ātruma", "spožuma"], answer: 1 },
  ],
};
// Eesti: summad eurodes.
const ET: Strings = {
  title: "Proovi: hinda kõigepealt oma tulemust",
  intro: "Kümme lühikest loogika- ja üldteadmiste küsimust. Enne algust hinda, mitu õiget vastust ootad. Lõpus näed vahet hinnangu ja tulemuse vahel.",
  start: "Alusta",
  estimateQ: "Mitu õiget vastust kümnest sa ootad?",
  estimateHint: "Vali number. Valet hinnangut ei ole.",
  progress: (i, n) => `Küsimus ${i}/${n}`,
  resultTitle: "Sinu hinnang ja tulemus",
  guessed: "Hinnang",
  scored: "Tulemus",
  verdict: {
    over: (d) => `Hinnang ületas tulemust: vahe ${d}.`,
    under: (d) => `Hinnang jäi tulemusest väiksemaks: vahe ${d}.`,
    close: "Hinnang erines tulemusest kõige rohkem ühe vastuse võrra. See on täpne enesehinnang.",
  },
  why: "Üks test ütleb sinu kohta vähe: efekt kirjeldab suurte inimrühmade keskmisi ja kümme küsimust on jäme mõõt. Kasulik harjumus on võrrelda kindlustunnet tulemusega.",
  review: "Vastused",
  yourAnswer: "Sinu vastus",
  correct: "õige",
  again: "Uuesti",
  privacy: "Sinu vastuseid ei saadeta kuhugi ega salvestata.",
  questions: [
    { q: "Vihik ja pliiats maksavad kokku 1,10 €. Vihik on pliiatsist 1 € kallim. Kui palju maksab pliiats?", options: ["10 senti", "5 senti", "1 €", "15 senti"], answer: 1 },
    { q: "5 printerit prindivad 5 minutiga 5 lehte. Kui kaua kulub 100 printeril 100 lehe printimiseks?", options: ["100 minutit", "20 minutit", "5 minutit", "1 minut"], answer: 2 },
    { q: "Vetikad tiigis kahekordistuvad iga päev. 48. päeval katavad nad kogu tiigi. Mitmendal päeval katsid nad pool tiiki?", options: ["24. päeval", "47. päeval", "36. päeval", "46. päeval"], answer: 1 },
    { q: "Milline planeet on Päikesele kõige lähemal?", options: ["Veenus", "Marss", "Merkuur", "Maa"], answer: 2 },
    { q: "„Kõik roosid on lilled. Mõned lilled närbuvad kiiresti. Järelikult närbuvad mõned roosid kiiresti.“ Kas järeldus tuleneb eeldustest?", options: ["Jah, kindlasti", "Ei, ei tulene", "Ainult suvel", "Jah, kui roose on palju"], answer: 1 },
    { q: "Milline arv tuleb järgmisena: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anna emal on neli last. Kolm neist on Kevad, Suvi ja Sügis. Mis on neljanda nimi?", options: ["Talv", "Anna", "Aastaaeg", "Seda ei saa teada"], answer: 1 },
    { q: "Kell näitab 3:15. Millise nurga moodustavad tunni- ja minutiosuti?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Sümmeetriline münt on viis korda järjest langenud kull üleval. Kui suur on tõenäosus, et järgmisel korral tuleb kull?", options: ["Alla 50%", "Täpselt 50%", "Üle 50%", "Umbes 3%"], answer: 1 },
    { q: "Valgusaasta on … ühik.", options: ["aja", "kauguse", "kiiruse", "heleduse"], answer: 1 },
  ],
};
// Bahasa Melayu: jumlah dalam ringgit (RM).
const MS: Strings = {
  title: "Cuba: anggarkan dulu keputusan anda",
  intro: "Sepuluh soalan pendek tentang logik dan pengetahuan am. Sebelum mula, anggarkan berapa jawapan betul yang anda jangka. Di akhir, anda akan nampak beza antara anggaran dan keputusan.",
  start: "Mula",
  estimateQ: "Berapa jawapan betul daripada sepuluh yang anda jangka?",
  estimateHint: "Pilih satu nombor. Tiada anggaran yang salah.",
  progress: (i, n) => `Soalan ${i}/${n}`,
  resultTitle: "Anggaran dan keputusan anda",
  guessed: "Anggaran",
  scored: "Keputusan",
  verdict: {
    over: (d) => `Anggaran melebihi keputusan: beza ${d}.`,
    under: (d) => `Anggaran lebih rendah daripada keputusan: beza ${d}.`,
    close: "Anggaran berbeza paling banyak satu jawapan daripada keputusan. Itu penilaian diri yang tepat.",
  },
  why: "Satu ujian tidak banyak memberitahu tentang anda: kesan ini menerangkan purata kumpulan besar dan sepuluh soalan ialah ukuran kasar. Tabiat yang berguna ialah membandingkan keyakinan dengan keputusan.",
  review: "Jawapan",
  yourAnswer: "Jawapan anda",
  correct: "betul",
  again: "Cuba lagi",
  privacy: "Jawapan anda tidak dihantar ke mana-mana dan tidak disimpan.",
  questions: [
    { q: "Buku nota dan pensel berharga RM1.10 bersama. Buku nota RM1 lebih mahal daripada pensel. Berapa harga pensel?", options: ["10 sen", "5 sen", "RM1", "15 sen"], answer: 1 },
    { q: "5 pencetak mencetak 5 helai dalam 5 minit. Berapa lama 100 pencetak mencetak 100 helai?", options: ["100 minit", "20 minit", "5 minit", "1 minit"], answer: 2 },
    { q: "Rumpai di kolam berganda setiap hari. Pada hari ke-48 ia menutupi seluruh kolam. Pada hari ke berapa ia menutupi separuh kolam?", options: ["Hari ke-24", "Hari ke-47", "Hari ke-36", "Hari ke-46"], answer: 1 },
    { q: "Planet manakah paling dekat dengan Matahari?", options: ["Zuhrah", "Marikh", "Utarid", "Bumi"], answer: 2 },
    { q: "“Semua mawar ialah bunga. Sesetengah bunga cepat layu. Jadi sesetengah mawar cepat layu.” Adakah kesimpulan ini mengikut premis?", options: ["Ya, pasti", "Tidak, tidak mengikut", "Hanya pada musim panas", "Ya, jika mawar banyak"], answer: 1 },
    { q: "Nombor apakah seterusnya: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Ibu Ana ada empat anak. Tiga daripada mereka bernama Pagi, Petang dan Senja. Siapa nama anak keempat?", options: ["Malam", "Ana", "Subuh", "Tidak dapat diketahui"], answer: 1 },
    { q: "Jam menunjukkan 3:15. Berapakah sudut antara jarum jam dan jarum minit?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "Syiling yang adil jatuh kepala lima kali berturut-turut. Apakah kebarangkalian lambungan seterusnya juga kepala?", options: ["Kurang 50%", "Tepat 50%", "Lebih 50%", "Kira-kira 3%"], answer: 1 },
    { q: "Tahun cahaya ialah unit …", options: ["masa", "jarak", "kelajuan", "kecerahan"], answer: 1 },
  ],
};
// العربية (05.12.2026): العملة — الريال والهللة (السوق الأكبر: السعودية)؛ اسم البنت «سارة»، والإخوة «ربيع وصيف وخريف».
const arAns = (d: number) => countAr(d, "إجابة واحدة", "إجابتين", "إجابات", "إجابة");
const AR: Strings = {
  title: "جرّبه على نفسك: خمّن نتيجتك أولًا",
  intro: "عشرة أسئلة قصيرة في المنطق والثقافة العامة. قبل أن تبدأ، توقّع كم إجابة صحيحة ستحصل عليها. في النهاية سترى الفرق بين توقّعك ونتيجتك.",
  start: "ابدأ",
  estimateQ: "كم سؤالًا من الأسئلة العشرة تظن أنك ستجيب عنه إجابة صحيحة؟",
  estimateHint: "اختر رقمًا. لا يوجد تخمين خاطئ.",
  progress: (i, n) => `السؤال ${i} من ${n}`,
  resultTitle: "توقّعك مقابل نتيجتك",
  guessed: "توقّعت",
  scored: "حصلت على",
  verdict: {
    over: (d) => `بالغت في تقدير نفسك بفارق ${arAns(d)}.`,
    under: (d) => `قلّلت من تقدير نفسك بفارق ${arAns(d)}.`,
    close: "كان توقّعك قريبًا من نتيجتك بفارق إجابة واحدة على الأكثر. هذه معايرة جيدة.",
  },
  why: "اختبار واحد لا يقول الكثير عنك: التأثير يصف متوسطات لدى عدد كبير من الناس، وعشرة أسئلة مقياس غير دقيق. الفائدة الحقيقية هي عادة مقارنة شعورك بالثقة بالنتيجة الفعلية.",
  review: "الإجابات",
  yourAnswer: "إجابتك",
  correct: "الصحيح",
  again: "أعد الاختبار",
  privacy: "لا تُرسَل إجاباتك ولا تُحفظ في أي مكان.",
  questions: [
    { q: "ثمن دفتر وقلم معًا 1.10 ريال. الدفتر أغلى من القلم بريال واحد. كم ثمن القلم؟", options: ["10 هللات", "5 هللات", "هللة واحدة", "15 هللة"], answer: 1 },
    { q: "5 طابعات تطبع 5 صفحات في 5 دقائق. كم تحتاج 100 طابعة لطباعة 100 صفحة؟", options: ["100 دقيقة", "20 دقيقة", "5 دقائق", "دقيقة واحدة"], answer: 2 },
    { q: "بقعة من الطحالب على بحيرة يتضاعف حجمها كل يوم، وتغطي البحيرة كلها في اليوم 48. في أي يوم غطّت نصف البحيرة؟", options: ["اليوم 24", "اليوم 47", "اليوم 36", "اليوم 46"], answer: 1 },
    { q: "أي كوكب هو الأقرب إلى الشمس؟", options: ["الزهرة", "المريخ", "عطارد", "الأرض"], answer: 2 },
    { q: "«كل الورود أزهار. بعض الأزهار تذبل بسرعة. إذن بعض الورود تذبل بسرعة.» هل الاستنتاج صحيح بالضرورة؟", options: ["نعم، صحيح حتمًا", "لا، لا يلزم منه", "في الصيف فقط", "نعم، إذا كانت الورود كثيرة"], answer: 1 },
    { q: "ما الرقم التالي: 2، 6، 12، 20، 30، …؟", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "أم سارة لديها أربعة أولاد: ربيع وصيف وخريف. ما اسم الرابع؟", options: ["شتاء", "سارة", "موسم", "لا يمكن معرفته"], answer: 1 },
    { q: "تشير الساعة إلى 3:15. كم الزاوية بين عقرب الساعات وعقرب الدقائق؟", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "عملة نقدية عادلة وقعت على الوجه («صورة») خمس مرات متتالية. ما احتمال أن تقع على الوجه في الرمية التالية؟", options: ["أقل من 50%", "50% تمامًا", "أكثر من 50%", "نحو 3%"], answer: 1 },
    { q: "السنة الضوئية وحدة لقياس…", options: ["الزمن", "المسافة", "السرعة", "السطوع"], answer: 1 },
  ],
};
const FIL: Strings = {
  title: "Subukan: hulaan muna ang resulta mo",
  intro: "Sampung maiikling tanong tungkol sa lohika at pangkalahatang kaalaman. Bago magsimula, hulaan kung ilang tamang sagot ang inaasahan mo. Sa dulo, makikita mo ang agwat ng hula at resulta.",
  start: "Simulan",
  estimateQ: "Ilang tamang sagot sa sampu ang inaasahan mo?",
  estimateHint: "Pumili ng isang numero. Walang maling hula.",
  progress: (i, n) => `Tanong ${i}/${n}`,
  resultTitle: "Ang hula at resulta mo",
  guessed: "Hula",
  scored: "Resulta",
  verdict: {
    over: (d) => `Mas mataas ang hula kaysa resulta: agwat na ${d}.`,
    under: (d) => `Mas mababa ang hula kaysa resulta: agwat na ${d}.`,
    close: "Hindi lumayo ng higit sa isang sagot ang hula mo sa resulta. Tumpak na pagtantya sa sarili iyan.",
  },
  why: "Kaunti lang ang sinasabi ng isang test tungkol sa iyo: inilalarawan ng effect na ito ang average ng malalaking grupo, at magaspang na sukat ang sampung tanong. Ang kapaki-pakinabang na ugali ay ikumpara ang kumpiyansa sa resulta.",
  review: "Mga sagot",
  yourAnswer: "Sagot mo",
  correct: "tama",
  again: "Subukan ulit",
  privacy: "Hindi ipinapadala kahit saan at hindi sine-save ang mga sagot mo.",
  questions: [
    { q: "Ang notebook at lapis ay ₱110 lahat. Mas mahal ng ₱100 ang notebook kaysa lapis. Magkano ang lapis?", options: ["₱10", "₱5", "₱100", "₱15"], answer: 1 },
    { q: "5 printer ang nakakapag-print ng 5 pahina sa loob ng 5 minuto. Gaano katagal mag-print ng 100 pahina ang 100 printer?", options: ["100 minuto", "20 minuto", "5 minuto", "1 minuto"], answer: 2 },
    { q: "Dumodoble araw-araw ang lumot sa lawa. Sa ika-48 araw, natakpan nito ang buong lawa. Sa ikailang araw nito natakpan ang kalahati?", options: ["Ika-24 na araw", "Ika-47 na araw", "Ika-36 na araw", "Ika-46 na araw"], answer: 1 },
    { q: "Aling planeta ang pinakamalapit sa Araw?", options: ["Venus", "Mars", "Mercury", "Earth"], answer: 2 },
    { q: "“Lahat ng rosas ay bulaklak. Ang ilang bulaklak ay mabilis malanta. Kaya ang ilang rosas ay mabilis malanta.” Sumusunod ba ang konklusyon sa mga premise?", options: ["Oo, tiyak", "Hindi, hindi sumusunod", "Sa tag-init lang", "Oo, kung maraming rosas"], answer: 1 },
    { q: "Anong numero ang susunod: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "May apat na anak ang nanay ni Ana. Ang tatlo ay sina Umaga, Tanghali at Hapon. Ano ang pangalan ng ikaapat?", options: ["Gabi", "Ana", "Madaling-araw", "Hindi malalaman"], answer: 1 },
    { q: "3:15 ang oras sa orasan. Ilang digri ang anggulo sa pagitan ng maikli at mahabang kamay?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "Limang beses sunod-sunod na lumabas ang ulo sa patas na barya. Ano ang tsansa na ulo rin ang susunod na hagis?", options: ["Mas mababa sa 50%", "Eksaktong 50%", "Mas mataas sa 50%", "Mga 3%"], answer: 1 },
    { q: "Ang light-year ay yunit ng …", options: ["oras", "distansya", "bilis", "liwanag"], answer: 1 },
  ],
};

const CA: Strings = {
  title: "Prova-ho: primer estima el teu resultat",
  intro: "Deu preguntes curtes de lògica i cultura general. Abans de començar, estima quantes respostes correctes esperes. Al final veuràs la diferència entre l'estimació i el resultat.",
  start: "Comença",
  estimateQ: "Quantes respostes correctes de deu esperes?",
  estimateHint: "Tria un número. No hi ha estimacions incorrectes.",
  progress: (i, n) => `Pregunta ${i}/${n}`,
  resultTitle: "La teva estimació i el teu resultat",
  guessed: "Estimació",
  scored: "Resultat",
  verdict: {
    over: (d) => `L'estimació supera el resultat: diferència de ${d}.`,
    under: (d) => `L'estimació és inferior al resultat: diferència de ${d}.`,
    close: "L'estimació no s'allunya del resultat més d'una resposta. És una autoavaluació precisa.",
  },
  why: "Un sol test diu poc de tu: l'efecte descriu mitjanes de grups grans, i deu preguntes són una mesura aproximada. L'hàbit útil és comparar la confiança amb el resultat.",
  review: "Respostes",
  yourAnswer: "La teva resposta",
  correct: "correcta",
  again: "Torna-ho a provar",
  privacy: "Les teves respostes no s'envien enlloc i no es desen.",
  questions: [
    { q: "Una llibreta i un llapis costen 1,10 € en total. La llibreta costa 1 € més que el llapis. Quant costa el llapis?", options: ["10 cèntims", "5 cèntims", "1 €", "15 cèntims"], answer: 1 },
    { q: "5 impressores imprimeixen 5 fulls en 5 minuts. Quant tarden 100 impressores a imprimir 100 fulls?", options: ["100 minuts", "20 minuts", "5 minuts", "1 minut"], answer: 2 },
    { q: "Les algues d'un estany es dupliquen cada dia. El dia 48 cobreixen tot l'estany. Quin dia en cobrien la meitat?", options: ["El dia 24", "El dia 47", "El dia 36", "El dia 46"], answer: 1 },
    { q: "Quin planeta és el més proper al Sol?", options: ["Venus", "Mart", "Mercuri", "La Terra"], answer: 2 },
    { q: "«Totes les roses són flors. Algunes flors es marceixen de pressa. Per tant, algunes roses es marceixen de pressa.» La conclusió se segueix de les premisses?", options: ["Sí, segur", "No, no se segueix", "Només a l'estiu", "Sí, si hi ha moltes roses"], answer: 1 },
    { q: "Quin número ve després: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "La mare de l'Anna té quatre fills. Tres es diuen Matí, Tarda i Vespre. Com es diu el quart?", options: ["Nit", "Anna", "Alba", "No es pot saber"], answer: 1 },
    { q: "Un rellotge marca les 3:15. Quin angle formen l'agulla de les hores i la dels minuts?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Una moneda equilibrada ha sortit cara cinc vegades seguides. Quina probabilitat hi ha que la tirada següent també sigui cara?", options: ["Menys del 50 %", "Exactament el 50 %", "Més del 50 %", "Un 3 % aproximadament"], answer: 1 },
    { q: "Un any llum és una unitat de …", options: ["temps", "distància", "velocitat", "brillantor"], answer: 1 },
  ],
};

const HE: Strings = {
  title: "ניסיון קטן: קודם להעריך את התוצאה",
  intro: "עשר שאלות קצרות בהיגיון ובידע כללי. לפני ההתחלה מעריכים כמה תשובות נכונות יהיו. בסוף רואים את הפער בין ההערכה לתוצאה.",
  start: "התחלה",
  estimateQ: "כמה תשובות נכונות מתוך עשר צפויות לך?",
  estimateHint: "בוחרים מספר אחד. אין הערכה לא נכונה.",
  progress: (i, n) => `שאלה ${i}/${n}`,
  resultTitle: "ההערכה והתוצאה",
  guessed: "הערכה",
  scored: "תוצאה",
  verdict: {
    over: (d) => `ההערכה גבוהה מהתוצאה: פער של ${d}.`,
    under: (d) => `ההערכה נמוכה מהתוצאה: פער של ${d}.`,
    close: "ההערכה רחוקה מהתוצאה בתשובה אחת לכל היותר. זו הערכה עצמית מדויקת.",
  },
  why: "מבחן אחד אומר מעט: האפקט מתאר ממוצעים של קבוצות גדולות, ועשר שאלות הן מדד גס. ההרגל המועיל הוא להשוות ביטחון לתוצאה.",
  review: "תשובות",
  yourAnswer: "התשובה שלך",
  correct: "נכונה",
  again: "עוד פעם",
  privacy: "התשובות לא נשלחות לשום מקום ולא נשמרות.",
  questions: [
    { q: "מחברת ועיפרון עולים יחד 1.10 ₪. המחברת יקרה מהעיפרון ב-1 ₪. כמה עולה העיפרון?", options: ["10 אגורות", "5 אגורות", "1 ₪", "15 אגורות"], answer: 1 },
    { q: "5 מדפסות מדפיסות 5 דפים ב-5 דקות. כמה זמן ייקח ל-100 מדפסות להדפיס 100 דפים?", options: ["100 דקות", "20 דקות", "5 דקות", "דקה אחת"], answer: 2 },
    { q: "אצות בבריכה מכפילות את עצמן כל יום. ביום ה-48 הן מכסות את כל הבריכה. באיזה יום כיסו חצי?", options: ["ביום ה-24", "ביום ה-47", "ביום ה-36", "ביום ה-46"], answer: 1 },
    { q: "איזה כוכב לכת הכי קרוב לשמש?", options: ["נוגה", "מאדים", "כוכב חמה", "כדור הארץ"], answer: 2 },
    { q: "\"כל הוורדים הם פרחים. חלק מהפרחים נובלים מהר. לכן חלק מהוורדים נובלים מהר.\" האם המסקנה נובעת מההנחות?", options: ["כן, בוודאות", "לא, היא לא נובעת", "רק בקיץ", "כן, אם יש הרבה ורדים"], answer: 1 },
    { q: "איזה מספר בא אחרי: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "לאמא של דנה יש ארבעה ילדים. שלושה מהם נקראים בוקר, צהריים וערב. מה שמו של הרביעי?", options: ["לילה", "דנה", "שחר", "אי אפשר לדעת"], answer: 1 },
    { q: "השעון מראה 3:15. מה הזווית בין מחוג השעות למחוג הדקות?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "מטבע הוגן נפל על \"עץ\" חמש פעמים ברצף. מה הסיכוי שגם בהטלה הבאה ייצא \"עץ\"?", options: ["פחות מ-50%", "בדיוק 50%", "יותר מ-50%", "בערך 3%"], answer: 1 },
    { q: "שנת אור היא יחידה של …", options: ["זמן", "מרחק", "מהירות", "בהירות"], answer: 1 },
  ],
};

const FA: Strings = {
  title: "امتحان کنید: اول نتیجه‌تان را تخمین بزنید",
  intro: "ده پرسش کوتاه منطق و اطلاعات عمومی. پیش از شروع تخمین بزنید چند پاسخ درست خواهید داشت. در پایان فاصله‌ی تخمین و نتیجه را می‌بینید.",
  start: "شروع",
  estimateQ: "از ده پرسش، انتظار چند پاسخ درست دارید؟",
  estimateHint: "یک عدد انتخاب کنید. تخمین غلط وجود ندارد.",
  progress: (i, n) => `پرسش ${i}/${n}`,
  resultTitle: "تخمین و نتیجه‌ی شما",
  guessed: "تخمین",
  scored: "نتیجه",
  verdict: {
    over: (d) => `تخمین از نتیجه بالاتر است: فاصله ${d}.`,
    under: (d) => `تخمین از نتیجه پایین‌تر است: فاصله ${d}.`,
    close: "تخمین شما حداکثر یک پاسخ با نتیجه فاصله دارد. این یعنی خودارزیابی دقیق.",
  },
  why: "یک تست درباره‌ی شما چیز زیادی نمی‌گوید: این اثر میانگین گروه‌های بزرگ را توصیف می‌کند و ده پرسش معیاری تقریبی است. عادت مفید این است که اطمینان را با نتیجه مقایسه کنید.",
  review: "پاسخ‌ها",
  yourAnswer: "پاسخ شما",
  correct: "درست",
  again: "دوباره امتحان کنید",
  privacy: "پاسخ‌های شما به جایی فرستاده و ذخیره نمی‌شوند.",
  questions: [
    { q: "یک دفترچه و یک مداد روی هم 110 هزار تومان است. دفترچه 100 هزار تومان از مداد گران‌تر است. مداد چند است؟", options: ["10 هزار تومان", "5 هزار تومان", "100 هزار تومان", "15 هزار تومان"], answer: 1 },
    { q: "5 چاپگر در 5 دقیقه 5 برگه چاپ می‌کنند. 100 چاپگر چقدر طول می‌کشد تا 100 برگه چاپ کنند؟", options: ["100 دقیقه", "20 دقیقه", "5 دقیقه", "1 دقیقه"], answer: 2 },
    { q: "جلبک‌های یک حوض هر روز دو برابر می‌شوند. روز 48 تمام حوض را می‌پوشانند. چه روزی نیمی از حوض را پوشانده بودند؟", options: ["روز 24", "روز 47", "روز 36", "روز 46"], answer: 1 },
    { q: "کدام سیاره به خورشید نزدیک‌تر است؟", options: ["زهره", "مریخ", "عطارد", "زمین"], answer: 2 },
    { q: "«همه‌ی گل‌های رز گل‌اند. بعضی گل‌ها زود پژمرده می‌شوند. پس بعضی گل‌های رز زود پژمرده می‌شوند.» آیا این نتیجه از مقدمه‌ها می‌آید؟", options: ["بله، قطعاً", "نه، نمی‌آید", "فقط در تابستان", "بله، اگر رز زیاد باشد"], answer: 1 },
    { q: "عدد بعدی چیست: 2، 6، 12، 20، 30، …؟", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "مادر سارا چهار فرزند دارد. اسم سه تا از آن‌ها صبح، ظهر و عصر است. اسم چهارمی چیست؟", options: ["شب", "سارا", "سحر", "نمی‌شود فهمید"], answer: 1 },
    { q: "ساعت 3:15 را نشان می‌دهد. زاویه‌ی بین عقربه‌ی ساعت‌شمار و دقیقه‌شمار چند درجه است؟", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "یک سکه‌ی سالم پنج بار پشت‌سرهم شیر آمده است. احتمال اینکه پرتاب بعدی هم شیر بیاید چقدر است؟", options: ["کمتر از 50%", "دقیقاً 50%", "بیشتر از 50%", "حدود 3%"], answer: 1 },
    { q: "سال نوری واحد … است.", options: ["زمان", "فاصله", "سرعت", "روشنایی"], answer: 1 },
  ],
};

const UR: Strings = {
  title: "آزمائیں: پہلے اپنے نتیجے کا اندازہ لگائیں",
  intro: "منطق اور عام معلومات کے دس مختصر سوال۔ شروع سے پہلے اندازہ لگائیں کہ کتنے جواب درست ہوں گے۔ آخر میں اندازے اور نتیجے کا فرق نظر آئے گا۔",
  start: "شروع کریں",
  estimateQ: "دس سوالوں میں سے کتنے درست جوابوں کی توقع ہے؟",
  estimateHint: "ایک نمبر چنیں۔ کوئی اندازہ غلط نہیں۔",
  progress: (i, n) => `سوال ${i}/${n}`,
  resultTitle: "آپ کا اندازہ اور نتیجہ",
  guessed: "اندازہ",
  scored: "نتیجہ",
  verdict: {
    over: (d) => `اندازہ نتیجے سے زیادہ ہے: فرق ${d}۔`,
    under: (d) => `اندازہ نتیجے سے کم ہے: فرق ${d}۔`,
    close: "آپ کا اندازہ نتیجے سے زیادہ سے زیادہ ایک جواب دور ہے۔ یعنی خود جائزہ درست ہے۔",
  },
  why: "ایک ٹیسٹ آپ کے بارے میں زیادہ نہیں بتاتا: یہ اثر بڑے گروہوں کی اوسط بیان کرتا ہے اور دس سوال صرف موٹا اندازہ ہیں۔ مفید عادت یہ ہے کہ اعتماد کا نتیجے سے موازنہ کیا جائے۔",
  review: "جوابات",
  yourAnswer: "آپ کا جواب",
  correct: "درست",
  again: "دوبارہ کوشش کریں",
  privacy: "آپ کے جوابات کہیں بھیجے یا محفوظ نہیں کیے جاتے۔",
  questions: [
    { q: "ایک کاپی اور ایک پنسل مل کر 110 روپے کی ہیں۔ کاپی پنسل سے 100 روپے مہنگی ہے۔ پنسل کتنے کی ہے؟", options: ["10 روپے", "5 روپے", "100 روپے", "15 روپے"], answer: 1 },
    { q: "5 پرنٹر 5 منٹ میں 5 صفحے چھاپتے ہیں۔ 100 پرنٹر 100 صفحے کتنی دیر میں چھاپیں گے؟", options: ["100 منٹ", "20 منٹ", "5 منٹ", "1 منٹ"], answer: 2 },
    { q: "ایک تالاب میں کائی ہر روز دگنی ہو جاتی ہے۔ 48ویں دن پورا تالاب ڈھک جاتا ہے۔ آدھا تالاب کس دن ڈھکا تھا؟", options: ["24ویں دن", "47ویں دن", "36ویں دن", "46ویں دن"], answer: 1 },
    { q: "کون سا سیارہ سورج کے سب سے قریب ہے؟", options: ["زہرہ", "مریخ", "عطارد", "زمین"], answer: 2 },
    { q: "«تمام گلاب پھول ہیں۔ کچھ پھول جلدی مرجھا جاتے ہیں۔ لہٰذا کچھ گلاب جلدی مرجھا جاتے ہیں۔» کیا یہ نتیجہ مقدمات سے نکلتا ہے؟", options: ["ہاں، یقیناً", "نہیں، نہیں نکلتا", "صرف گرمیوں میں", "ہاں، اگر گلاب زیادہ ہوں"], answer: 1 },
    { q: "اگلا نمبر کیا ہے: 2، 6، 12، 20، 30، …؟", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "سارہ کی ماں کے چار بچے ہیں۔ تین کے نام صبح، دوپہر اور شام ہیں۔ چوتھے کا نام کیا ہے؟", options: ["رات", "سارہ", "سحر", "معلوم نہیں ہو سکتا"], answer: 1 },
    { q: "گھڑی میں 3:15 بجے ہیں۔ گھنٹے اور منٹ کی سوئیوں کے درمیان کتنے درجے کا زاویہ ہے؟", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ایک درست سکہ لگاتار پانچ بار چِت آیا ہے۔ اگلی بار بھی چِت آنے کا امکان کتنا ہے؟", options: ["50% سے کم", "بالکل 50%", "50% سے زیادہ", "تقریباً 3%"], answer: 1 },
    { q: "نوری سال کس چیز کی اکائی ہے؟", options: ["وقت", "فاصلہ", "رفتار", "روشنی کی شدت"], answer: 1 },
  ],
};

const HI: Strings = {
  title: "आज़माएँ: पहले अपने नतीजे का अंदाज़ा लगाएँ",
  intro: "तर्क और सामान्य ज्ञान के दस छोटे सवाल। शुरू करने से पहले अंदाज़ा लगाएँ कि कितने जवाब सही होंगे। आख़िर में अंदाज़े और नतीजे का फ़र्क़ दिखेगा।",
  start: "शुरू करें",
  estimateQ: "दस सवालों में से कितने सही जवाबों की उम्मीद है?",
  estimateHint: "एक संख्या चुनें। कोई अंदाज़ा ग़लत नहीं होता।",
  progress: (i, n) => `सवाल ${i}/${n}`,
  resultTitle: "आपका अंदाज़ा और नतीजा",
  guessed: "अंदाज़ा",
  scored: "नतीजा",
  verdict: {
    over: (d) => `अंदाज़ा नतीजे से ज़्यादा है: फ़र्क़ ${d}।`,
    under: (d) => `अंदाज़ा नतीजे से कम है: फ़र्क़ ${d}।`,
    close: "आपका अंदाज़ा नतीजे से ज़्यादा से ज़्यादा एक जवाब दूर है। यानी आत्म-मूल्यांकन सटीक है।",
  },
  why: "एक टेस्ट आपके बारे में ज़्यादा नहीं बताता: यह प्रभाव बड़े समूहों का औसत बताता है और दस सवाल सिर्फ़ मोटा पैमाना हैं। उपयोगी आदत है भरोसे की तुलना नतीजे से करना।",
  review: "जवाब",
  yourAnswer: "आपका जवाब",
  correct: "सही",
  again: "फिर से कोशिश करें",
  privacy: "आपके जवाब कहीं भेजे या सेव नहीं किए जाते।",
  questions: [
    { q: "एक कॉपी और एक पेंसिल मिलाकर 110 रुपये की हैं। कॉपी पेंसिल से 100 रुपये महँगी है। पेंसिल कितने की है?", options: ["10 रुपये", "5 रुपये", "100 रुपये", "15 रुपये"], answer: 1 },
    { q: "5 प्रिंटर 5 मिनट में 5 पन्ने छापते हैं। 100 प्रिंटर 100 पन्ने कितनी देर में छापेंगे?", options: ["100 मिनट", "20 मिनट", "5 मिनट", "1 मिनट"], answer: 2 },
    { q: "एक तालाब में काई हर दिन दोगुनी हो जाती है। 48वें दिन पूरा तालाब ढक जाता है। आधा तालाब किस दिन ढका था?", options: ["24वें दिन", "47वें दिन", "36वें दिन", "46वें दिन"], answer: 1 },
    { q: "कौन-सा ग्रह सूरज के सबसे पास है?", options: ["शुक्र", "मंगल", "बुध", "पृथ्वी"], answer: 2 },
    { q: "«सभी गुलाब फूल हैं। कुछ फूल जल्दी मुरझा जाते हैं। इसलिए कुछ गुलाब जल्दी मुरझा जाते हैं।» क्या यह निष्कर्ष तर्क से निकलता है?", options: ["हाँ, ज़रूर", "नहीं, नहीं निकलता", "सिर्फ़ गर्मियों में", "हाँ, अगर गुलाब ज़्यादा हों"], answer: 1 },
    { q: "अगली संख्या क्या है: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "सारा की माँ के चार बच्चे हैं। तीन के नाम सुबह, दोपहर और शाम हैं। चौथे का नाम क्या है?", options: ["रात", "सारा", "उषा", "पता नहीं चल सकता"], answer: 1 },
    { q: "घड़ी में 3:15 बजे हैं। घंटे और मिनट की सुइयों के बीच कितने डिग्री का कोण है?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "एक सही सिक्का लगातार पाँच बार चित आया है। अगली बार भी चित आने की संभावना कितनी है?", options: ["50% से कम", "ठीक 50%", "50% से ज़्यादा", "लगभग 3%"], answer: 1 },
    { q: "प्रकाश वर्ष किस चीज़ की इकाई है?", options: ["समय", "दूरी", "गति", "चमक"], answer: 1 },
  ],
};

const MR: Strings = {
  title: "करून पाहा: आधी तुमच्या निकालाचा अंदाज लावा",
  intro: "तर्क आणि सामान्य ज्ञानाचे दहा छोटे प्रश्न. सुरू करण्याआधी किती उत्तरे बरोबर येतील याचा अंदाज लावा. शेवटी अंदाज आणि निकाल यांतील फरक दिसेल.",
  start: "सुरू करा",
  estimateQ: "दहा प्रश्नांपैकी किती बरोबर उत्तरांची अपेक्षा आहे?",
  estimateHint: "एक संख्या निवडा. कोणताही अंदाज चुकीचा नसतो.",
  progress: (i, n) => `प्रश्न ${i}/${n}`,
  resultTitle: "तुमचा अंदाज आणि निकाल",
  guessed: "अंदाज",
  scored: "निकाल",
  verdict: {
    over: (d) => `अंदाज निकालापेक्षा जास्त आहे: फरक ${d}.`,
    under: (d) => `अंदाज निकालापेक्षा कमी आहे: फरक ${d}.`,
    close: "तुमचा अंदाज निकालापासून जास्तीत जास्त एका उत्तराने दूर आहे. म्हणजे स्वमूल्यमापन अचूक आहे.",
  },
  why: "एक चाचणी तुमच्याबद्दल फारसे सांगत नाही: हा परिणाम मोठ्या गटांची सरासरी वर्णन करतो आणि दहा प्रश्न हे फक्त ढोबळ माप आहे. उपयोगी सवय म्हणजे आत्मविश्वासाची निकालाशी तुलना करणे.",
  review: "उत्तरे",
  yourAnswer: "तुमचे उत्तर",
  correct: "बरोबर",
  again: "पुन्हा प्रयत्न करा",
  privacy: "तुमची उत्तरे कुठेही पाठवली किंवा जतन केली जात नाहीत.",
  questions: [
    { q: "एक वही आणि एक पेन्सिल मिळून 110 रुपये. वही पेन्सिलपेक्षा 100 रुपयांनी महाग आहे. पेन्सिल किती रुपयांची?", options: ["10 रुपये", "5 रुपये", "100 रुपये", "15 रुपये"], answer: 1 },
    { q: "5 प्रिंटर 5 मिनिटांत 5 पाने छापतात. 100 प्रिंटरना 100 पाने छापायला किती वेळ लागेल?", options: ["100 मिनिटे", "20 मिनिटे", "5 मिनिटे", "1 मिनिट"], answer: 2 },
    { q: "एका तळ्यात शेवाळ रोज दुप्पट होते. 48 व्या दिवशी पूर्ण तळे झाकले जाते. अर्धे तळे कोणत्या दिवशी झाकले होते?", options: ["24 व्या दिवशी", "47 व्या दिवशी", "36 व्या दिवशी", "46 व्या दिवशी"], answer: 1 },
    { q: "कोणता ग्रह सूर्याच्या सर्वात जवळ आहे?", options: ["शुक्र", "मंगळ", "बुध", "पृथ्वी"], answer: 2 },
    { q: "«सर्व गुलाब फुले आहेत. काही फुले लवकर कोमेजतात. म्हणून काही गुलाब लवकर कोमेजतात.» हा निष्कर्ष विधानांतून निघतो का?", options: ["हो, नक्की", "नाही, निघत नाही", "फक्त उन्हाळ्यात", "हो, गुलाब जास्त असतील तर"], answer: 1 },
    { q: "पुढची संख्या कोणती: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "साराच्या आईला चार मुले आहेत. तिघांची नावे सकाळ, दुपार आणि संध्याकाळ आहेत. चौथ्याचे नाव काय?", options: ["रात्र", "सारा", "उषा", "सांगता येणार नाही"], answer: 1 },
    { q: "घड्याळात 3:15 वाजले आहेत. तास आणि मिनिट काट्यांमध्ये किती अंशांचा कोन आहे?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "एक योग्य नाणे सलग पाच वेळा छापा पडले आहे. पुढच्या वेळीही छापा पडण्याची शक्यता किती?", options: ["50% पेक्षा कमी", "बरोबर 50%", "50% पेक्षा जास्त", "सुमारे 3%"], answer: 1 },
    { q: "प्रकाशवर्ष हे कशाचे एकक आहे?", options: ["वेळ", "अंतर", "वेग", "प्रकाशमानता"], answer: 1 },
  ],
};

const NE: Strings = {
  title: "प्रयास गर्नुहोस्: पहिले आफ्नो नतिजाको अनुमान लगाउनुहोस्",
  intro: "तर्क र सामान्य ज्ञानका दस छोटा प्रश्न। सुरु गर्नुअघि कति उत्तर सही हुन्छन् भनी अनुमान लगाउनुहोस्। अन्त्यमा अनुमान र नतिजाबीचको फरक देखिन्छ।",
  start: "सुरु गर्नुहोस्",
  estimateQ: "दस प्रश्नमध्ये कति सही उत्तरको आशा छ?",
  estimateHint: "एउटा सङ्ख्या छान्नुहोस्। कुनै अनुमान गलत हुँदैन।",
  progress: (i, n) => `प्रश्न ${i}/${n}`,
  resultTitle: "तपाईंको अनुमान र नतिजा",
  guessed: "अनुमान",
  scored: "नतिजा",
  verdict: {
    over: (d) => `अनुमान नतिजाभन्दा बढी छ: फरक ${d}।`,
    under: (d) => `अनुमान नतिजाभन्दा कम छ: फरक ${d}।`,
    close: "तपाईंको अनुमान नतिजाभन्दा बढीमा एक उत्तर टाढा छ। यसको अर्थ आत्म-मूल्याङ्कन सही छ।",
  },
  why: "एउटा परीक्षणले तपाईंबारे धेरै भन्दैन: यो प्रभावले ठूला समूहको औसत बताउँछ र दस प्रश्न मोटामोटी मापन मात्र हो। उपयोगी बानी भनेको आत्मविश्वासलाई नतिजासँग तुलना गर्नु हो।",
  review: "उत्तरहरू",
  yourAnswer: "तपाईंको उत्तर",
  correct: "सही",
  again: "फेरि प्रयास गर्नुहोस्",
  privacy: "तपाईंका उत्तर कतै पठाइँदैनन् वा सुरक्षित गरिँदैनन्।",
  questions: [
    { q: "एउटा कापी र एउटा कलम मिलेर 110 रुपैयाँ पर्छ। कापी कलमभन्दा 100 रुपैयाँ महँगो छ। कलम कति पर्छ?", options: ["10 रुपैयाँ", "5 रुपैयाँ", "100 रुपैयाँ", "15 रुपैयाँ"], answer: 1 },
    { q: "5 वटा प्रिन्टरले 5 मिनेटमा 5 पाना छाप्छन्। 100 प्रिन्टरलाई 100 पाना छाप्न कति समय लाग्छ?", options: ["100 मिनेट", "20 मिनेट", "5 मिनेट", "1 मिनेट"], answer: 2 },
    { q: "एउटा पोखरीमा लेउ हरेक दिन दोब्बर हुन्छ। 48 औं दिनमा पूरै पोखरी ढाकिन्छ। आधा पोखरी कुन दिन ढाकिएको थियो?", options: ["24 औं दिन", "47 औं दिन", "36 औं दिन", "46 औं दिन"], answer: 1 },
    { q: "कुन ग्रह सूर्यको सबैभन्दा नजिक छ?", options: ["शुक्र", "मङ्गल", "बुध", "पृथ्वी"], answer: 2 },
    { q: "«सबै गुलाब फूल हुन्। केही फूल छिट्टै ओइलाउँछन्। त्यसैले केही गुलाब छिट्टै ओइलाउँछन्।» के यो निष्कर्ष तर्कबाट निस्कन्छ?", options: ["हो, पक्कै", "होइन, निस्कँदैन", "गर्मीमा मात्र", "हो, गुलाब धेरै भए"], answer: 1 },
    { q: "अर्को सङ्ख्या कुन हो: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "साराकी आमाका चार सन्तान छन्। तीनका नाम बिहान, दिउँसो र साँझ हुन्। चौथोको नाम के हो?", options: ["रात", "सारा", "उषा", "थाहा हुन सक्दैन"], answer: 1 },
    { q: "घडीमा 3:15 बजेको छ। घण्टा र मिनेटका सुईबीच कति डिग्रीको कोण छ?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "एउटा सही सिक्का लगातार पाँच पटक चित्त परेको छ। अर्को पटक पनि चित्त पर्ने सम्भावना कति छ?", options: ["50% भन्दा कम", "ठीक 50%", "50% भन्दा बढी", "करिब 3%"], answer: 1 },
    { q: "प्रकाश वर्ष केको एकाइ हो?", options: ["समय", "दूरी", "गति", "उज्यालोपन"], answer: 1 },
  ],
};

const BN: Strings = {
  title: "চেষ্টা করুন: আগে নিজের ফলাফল অনুমান করুন",
  intro: "যুক্তি আর সাধারণ জ্ঞানের দশটি ছোট প্রশ্ন। শুরুর আগে অনুমান করুন কতগুলো উত্তর সঠিক হবে। শেষে অনুমান আর ফলাফলের পার্থক্য দেখবেন।",
  start: "শুরু করুন",
  estimateQ: "দশটি প্রশ্নের মধ্যে কতগুলো সঠিক উত্তর আশা করছেন?",
  estimateHint: "একটি সংখ্যা বেছে নিন। কোনো অনুমানই ভুল নয়।",
  progress: (i, n) => `প্রশ্ন ${i}/${n}`,
  resultTitle: "আপনার অনুমান আর ফলাফল",
  guessed: "অনুমান",
  scored: "ফলাফল",
  verdict: {
    over: (d) => `অনুমান ফলাফলের চেয়ে বেশি: পার্থক্য ${d}।`,
    under: (d) => `অনুমান ফলাফলের চেয়ে কম: পার্থক্য ${d}।`,
    close: "আপনার অনুমান ফলাফল থেকে বড়জোর একটি উত্তর দূরে। অর্থাৎ আত্মমূল্যায়ন নির্ভুল।",
  },
  why: "একটি টেস্ট আপনার সম্পর্কে বেশি কিছু বলে না: এই প্রভাব বড় দলের গড় বর্ণনা করে আর দশটি প্রশ্ন শুধু মোটামুটি মাপ। কাজের অভ্যাস হলো আত্মবিশ্বাসকে ফলাফলের সঙ্গে মিলিয়ে দেখা।",
  review: "উত্তর",
  yourAnswer: "আপনার উত্তর",
  correct: "সঠিক",
  again: "আবার চেষ্টা করুন",
  privacy: "আপনার উত্তর কোথাও পাঠানো বা সংরক্ষণ করা হয় না।",
  questions: [
    { q: "একটি খাতা আর একটি পেন্সিলের দাম মিলিয়ে 110 টাকা। খাতার দাম পেন্সিলের চেয়ে 100 টাকা বেশি। পেন্সিলের দাম কত?", options: ["10 টাকা", "5 টাকা", "100 টাকা", "15 টাকা"], answer: 1 },
    { q: "5টি প্রিন্টার 5 মিনিটে 5 পাতা ছাপে। 100টি প্রিন্টারের 100 পাতা ছাপতে কত সময় লাগবে?", options: ["100 মিনিট", "20 মিনিট", "5 মিনিট", "1 মিনিট"], answer: 2 },
    { q: "একটি পুকুরে শ্যাওলা প্রতিদিন দ্বিগুণ হয়। 48তম দিনে পুরো পুকুর ঢেকে যায়। অর্ধেক পুকুর কোন দিন ঢাকা ছিল?", options: ["24তম দিনে", "47তম দিনে", "36তম দিনে", "46তম দিনে"], answer: 1 },
    { q: "কোন গ্রহ সূর্যের সবচেয়ে কাছে?", options: ["শুক্র", "মঙ্গল", "বুধ", "পৃথিবী"], answer: 2 },
    { q: "«সব গোলাপ ফুল। কিছু ফুল তাড়াতাড়ি শুকিয়ে যায়। তাই কিছু গোলাপ তাড়াতাড়ি শুকিয়ে যায়।» এই সিদ্ধান্ত কি যুক্তি থেকে আসে?", options: ["হ্যাঁ, অবশ্যই", "না, আসে না", "শুধু গরমকালে", "হ্যাঁ, গোলাপ বেশি হলে"], answer: 1 },
    { q: "পরের সংখ্যা কোনটি: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "সারার মায়ের চারটি সন্তান। তিনজনের নাম সকাল, দুপুর আর সন্ধ্যা। চতুর্থজনের নাম কী?", options: ["রাত", "সারা", "ঊষা", "বলা সম্ভব নয়"], answer: 1 },
    { q: "ঘড়িতে 3:15 বাজে। ঘণ্টা আর মিনিটের কাঁটার মধ্যে কত ডিগ্রির কোণ?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "একটি সঠিক মুদ্রা পরপর পাঁচবার হেড পড়েছে। পরের বারও হেড পড়ার সম্ভাবনা কত?", options: ["50%-এর কম", "ঠিক 50%", "50%-এর বেশি", "প্রায় 3%"], answer: 1 },
    { q: "আলোকবর্ষ কিসের একক?", options: ["সময়", "দূরত্ব", "গতি", "উজ্জ্বলতা"], answer: 1 },
  ],
};

const TA: Strings = {
  title: "முயற்சி செய்யுங்கள்: முதலில் உங்கள் முடிவை ஊகியுங்கள்",
  intro: "தர்க்கம் மற்றும் பொது அறிவு பற்றிய பத்து சிறு கேள்விகள். தொடங்கும் முன் எத்தனை பதில்கள் சரியாக இருக்கும் என்று ஊகியுங்கள். முடிவில் ஊகத்துக்கும் முடிவுக்கும் உள்ள வேறுபாட்டைப் பார்ப்பீர்கள்.",
  start: "தொடங்கு",
  estimateQ: "பத்துக் கேள்விகளில் எத்தனைக்குச் சரியான பதில் தருவீர்கள் என்று எதிர்பார்க்கிறீர்கள்?",
  estimateHint: "ஒரு எண்ணைத் தேர்ந்தெடுங்கள். எந்த ஊகமும் தவறல்ல.",
  progress: (i, n) => `கேள்வி ${i}/${n}`,
  resultTitle: "உங்கள் ஊகமும் முடிவும்",
  guessed: "ஊகம்",
  scored: "முடிவு",
  verdict: {
    over: (d) => `ஊகம் முடிவைவிட அதிகம்: வேறுபாடு ${d}.`,
    under: (d) => `ஊகம் முடிவைவிடக் குறைவு: வேறுபாடு ${d}.`,
    close: "உங்கள் ஊகம் முடிவிலிருந்து அதிகபட்சம் ஒரு பதில் தூரத்தில் உள்ளது. அதாவது சுய மதிப்பீடு துல்லியமானது.",
  },
  why: "ஒரு சோதனை உங்களைப் பற்றி அதிகம் சொல்லாது: இந்த விளைவு பெரிய குழுக்களின் சராசரியை விவரிக்கிறது, பத்துக் கேள்விகள் ஒரு தோராயமான அளவு மட்டுமே. பயனுள்ள பழக்கம், தன்னம்பிக்கையை முடிவுகளுடன் ஒப்பிட்டுப் பார்ப்பதுதான்.",
  review: "பதில்கள்",
  yourAnswer: "உங்கள் பதில்",
  correct: "சரியானது",
  again: "மீண்டும் முயற்சி செய்",
  privacy: "உங்கள் பதில்கள் எங்கும் அனுப்பப்படுவதோ சேமிக்கப்படுவதோ இல்லை.",
  questions: [
    { q: "ஒரு நோட்டுப் புத்தகமும் ஒரு பென்சிலும் சேர்ந்து 110 ரூபாய். நோட்டுப் புத்தகம் பென்சிலைவிட 100 ரூபாய் அதிகம். பென்சிலின் விலை என்ன?", options: ["10 ரூபாய்", "5 ரூபாய்", "100 ரூபாய்", "15 ரூபாய்"], answer: 1 },
    { q: "5 அச்சுப்பொறிகள் 5 நிமிடங்களில் 5 பக்கங்களை அச்சிடுகின்றன. 100 அச்சுப்பொறிகள் 100 பக்கங்களை அச்சிட எவ்வளவு நேரம் ஆகும்?", options: ["100 நிமிடங்கள்", "20 நிமிடங்கள்", "5 நிமிடங்கள்", "1 நிமிடம்"], answer: 2 },
    { q: "ஒரு குளத்தில் பாசி ஒவ்வொரு நாளும் இரட்டிப்பாகிறது. 48-ஆம் நாளில் குளம் முழுவதும் மூடப்படுகிறது. பாதிக் குளம் எந்த நாளில் மூடப்பட்டிருந்தது?", options: ["24-ஆம் நாளில்", "47-ஆம் நாளில்", "36-ஆம் நாளில்", "46-ஆம் நாளில்"], answer: 1 },
    { q: "சூரியனுக்கு மிக அருகில் உள்ள கோள் எது?", options: ["வெள்ளி", "செவ்வாய்", "புதன்", "பூமி"], answer: 2 },
    { q: "«எல்லா ரோஜாக்களும் பூக்கள். சில பூக்கள் விரைவில் வாடுகின்றன. எனவே சில ரோஜாக்கள் விரைவில் வாடுகின்றன.» இந்த முடிவு தர்க்கப்படி சரியா?", options: ["ஆம், நிச்சயமாக", "இல்லை, சரியல்ல", "கோடைக்காலத்தில் மட்டும்", "ஆம், ரோஜாக்கள் அதிகமாக இருந்தால்"], answer: 1 },
    { q: "அடுத்த எண் எது: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "சாராவின் அம்மாவுக்கு நான்கு பிள்ளைகள். மூவரின் பெயர்கள் காலை, மதியம், மாலை. நான்காவது பிள்ளையின் பெயர் என்ன?", options: ["இரவு", "சாரா", "விடியல்", "சொல்ல முடியாது"], answer: 1 },
    { q: "கடிகாரத்தில் 3:15. மணி முள்ளுக்கும் நிமிட முள்ளுக்கும் இடையே எத்தனை டிகிரி கோணம்?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ஒரு நேர்மையான நாணயம் தொடர்ந்து ஐந்து முறை தலை விழுந்துள்ளது. அடுத்த முறையும் தலை விழும் வாய்ப்பு என்ன?", options: ["50%-க்குக் குறைவு", "சரியாக 50%", "50%-க்கு மேல்", "சுமார் 3%"], answer: 1 },
    { q: "ஒளியாண்டு எதன் அலகு?", options: ["நேரம்", "தூரம்", "வேகம்", "ஒளிர்வு"], answer: 1 },
  ],
};

const TE: Strings = {
  title: "ప్రయత్నించండి: ముందుగా మీ ఫలితాన్ని అంచనా వేయండి",
  intro: "తర్కం, సాధారణ జ్ఞానంపై పది చిన్న ప్రశ్నలు. ప్రారంభించే ముందు ఎన్ని సరిగ్గా చెబుతారో అంచనా వేయండి. చివర్లో అంచనాకూ ఫలితానికీ మధ్య తేడా కనిపిస్తుంది.",
  start: "ప్రారంభించు",
  estimateQ: "పది ప్రశ్నల్లో ఎన్నింటికి సరైన సమాధానం ఇస్తారని మీరు అనుకుంటున్నారు?",
  estimateHint: "ఒక సంఖ్యను ఎంచుకోండి. ఏ అంచనా కూడా తప్పు కాదు.",
  progress: (i, n) => `ప్రశ్న ${i}/${n}`,
  resultTitle: "మీ అంచనా, మీ ఫలితం",
  guessed: "అంచనా",
  scored: "ఫలితం",
  verdict: {
    over: (d) => `అంచనా ఫలితం కంటే ఎక్కువ: తేడా ${d}.`,
    under: (d) => `అంచనా ఫలితం కంటే తక్కువ: తేడా ${d}.`,
    close: "మీ అంచనా ఫలితానికి గరిష్ఠంగా ఒక సమాధానం దూరంలో ఉంది. అంటే స్వీయ అంచనా కచ్చితంగా ఉంది.",
  },
  why: "ఒక్క పరీక్ష మీ గురించి ఎక్కువ చెప్పదు: ఈ ప్రభావం పెద్ద సమూహాల సగటును వివరిస్తుంది, పది ప్రశ్నలు కేవలం ఒక స్థూల కొలత. ఉపయోగపడే అలవాటు ఏమిటంటే, ఆత్మవిశ్వాసాన్ని ఫలితాలతో పోల్చి చూడటం.",
  review: "సమాధానాలు",
  yourAnswer: "మీ సమాధానం",
  correct: "సరైనది",
  again: "మళ్లీ ప్రయత్నించు",
  privacy: "మీ సమాధానాలు ఎక్కడికీ పంపబడవు, ఎక్కడా సేవ్ అవ్వవు.",
  questions: [
    { q: "ఒక నోట్‌బుక్, ఒక పెన్సిల్ కలిపి 110 రూపాయలు. నోట్‌బుక్ పెన్సిల్ కంటే 100 రూపాయలు ఎక్కువ. పెన్సిల్ ధర ఎంత?", options: ["10 రూపాయలు", "5 రూపాయలు", "100 రూపాయలు", "15 రూపాయలు"], answer: 1 },
    { q: "5 ప్రింటర్లు 5 నిమిషాల్లో 5 పేజీలు ప్రింట్ చేస్తాయి. 100 ప్రింటర్లు 100 పేజీలు ప్రింట్ చేయడానికి ఎంత సమయం పడుతుంది?", options: ["100 నిమిషాలు", "20 నిమిషాలు", "5 నిమిషాలు", "1 నిమిషం"], answer: 2 },
    { q: "ఒక చెరువులో నాచు ప్రతిరోజూ రెట్టింపు అవుతుంది. 48వ రోజున చెరువు మొత్తం కప్పబడుతుంది. సగం చెరువు ఏ రోజున కప్పబడి ఉంది?", options: ["24వ రోజున", "47వ రోజున", "36వ రోజున", "46వ రోజున"], answer: 1 },
    { q: "సూర్యుడికి అత్యంత దగ్గరగా ఉన్న గ్రహం ఏది?", options: ["శుక్రుడు", "అంగారకుడు", "బుధుడు", "భూమి"], answer: 2 },
    { q: "«అన్ని గులాబీలూ పువ్వులే. కొన్ని పువ్వులు త్వరగా వాడిపోతాయి. కాబట్టి కొన్ని గులాబీలు త్వరగా వాడిపోతాయి.» ఈ ముగింపు తార్కికంగా సరైనదేనా?", options: ["అవును, తప్పకుండా", "కాదు, సరైనది కాదు", "వేసవిలో మాత్రమే", "అవును, గులాబీలు ఎక్కువగా ఉంటే"], answer: 1 },
    { q: "తర్వాతి సంఖ్య ఏది: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "సారా తల్లికి నలుగురు పిల్లలు. ముగ్గురి పేర్లు ఉదయం, మధ్యాహ్నం, సాయంత్రం. నాలుగో పిల్లవాడి పేరు ఏమిటి?", options: ["రాత్రి", "సారా", "తెల్లవారు", "చెప్పలేం"], answer: 1 },
    { q: "గడియారంలో 3:15. గంటల ముల్లుకూ నిమిషాల ముల్లుకూ మధ్య కోణం ఎన్ని డిగ్రీలు?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ఒక న్యాయమైన నాణెం వరుసగా ఐదుసార్లు బొమ్మ పడింది. తర్వాతిసారి కూడా బొమ్మ పడే అవకాశం ఎంత?", options: ["50% కంటే తక్కువ", "సరిగ్గా 50%", "50% కంటే ఎక్కువ", "సుమారు 3%"], answer: 1 },
    { q: "కాంతి సంవత్సరం దేనికి కొలమానం?", options: ["సమయం", "దూరం", "వేగం", "ప్రకాశం"], answer: 1 },
  ],
};

const GU: Strings = {
  title: "અજમાવી જુઓ: પહેલાં તમારા પરિણામનો અંદાજ લગાવો",
  intro: "તર્ક અને સામાન્ય જ્ઞાનના દસ ટૂંકા પ્રશ્નો. શરૂ કરતાં પહેલાં અંદાજ લગાવો કે કેટલા સાચા પડશે. અંતે અંદાજ અને પરિણામ વચ્ચેનો તફાવત દેખાશે.",
  start: "શરૂ કરો",
  estimateQ: "દસમાંથી કેટલા પ્રશ્નોના સાચા જવાબ આપશો એવું તમને લાગે છે?",
  estimateHint: "એક સંખ્યા પસંદ કરો. કોઈ પણ અંદાજ ખોટો નથી.",
  progress: (i, n) => `પ્રશ્ન ${i}/${n}`,
  resultTitle: "તમારો અંદાજ અને તમારું પરિણામ",
  guessed: "અંદાજ",
  scored: "પરિણામ",
  verdict: {
    over: (d) => `અંદાજ પરિણામ કરતાં વધુ: તફાવત ${d}.`,
    under: (d) => `અંદાજ પરિણામ કરતાં ઓછો: તફાવત ${d}.`,
    close: "તમારો અંદાજ પરિણામથી વધુમાં વધુ એક જવાબ દૂર છે. એટલે કે સ્વ-મૂલ્યાંકન ચોક્કસ હતું.",
  },
  why: "એક જ ટેસ્ટ તમારા વિશે બહુ કહેતો નથી: આ અસર મોટાં જૂથોની સરેરાશ વર્ણવે છે, અને દસ પ્રશ્નો ફક્ત અંદાજિત માપ છે. ઉપયોગી ટેવ એ છે કે આત્મવિશ્વાસને પરિણામો સાથે સરખાવી જુઓ.",
  review: "જવાબો",
  yourAnswer: "તમારો જવાબ",
  correct: "સાચો",
  again: "ફરી પ્રયાસ કરો",
  privacy: "તમારા જવાબો ક્યાંય મોકલાતા નથી અને ક્યાંય સચવાતા નથી.",
  questions: [
    { q: "એક નોટબુક અને એક પેન્સિલની કુલ કિંમત 110 રૂપિયા છે. નોટબુક પેન્સિલ કરતાં 100 રૂપિયા મોંઘી છે. પેન્સિલની કિંમત કેટલી?", options: ["10 રૂપિયા", "5 રૂપિયા", "100 રૂપિયા", "15 રૂપિયા"], answer: 1 },
    { q: "5 પ્રિન્ટર 5 મિનિટમાં 5 પાનાં છાપે છે. 100 પ્રિન્ટરને 100 પાનાં છાપતાં કેટલો સમય લાગે?", options: ["100 મિનિટ", "20 મિનિટ", "5 મિનિટ", "1 મિનિટ"], answer: 2 },
    { q: "એક તળાવમાં શેવાળ દરરોજ બમણી થાય છે. 48મા દિવસે આખું તળાવ ઢંકાઈ જાય છે. અડધું તળાવ કયા દિવસે ઢંકાયેલું હતું?", options: ["24મા દિવસે", "47મા દિવસે", "36મા દિવસે", "46મા દિવસે"], answer: 1 },
    { q: "સૂર્યની સૌથી નજીકનો ગ્રહ કયો છે?", options: ["શુક્ર", "મંગળ", "બુધ", "પૃથ્વી"], answer: 2 },
    { q: "“બધાં ગુલાબ ફૂલ છે. કેટલાંક ફૂલ જલદી કરમાઈ જાય છે. તેથી કેટલાંક ગુલાબ જલદી કરમાઈ જાય છે.” શું આ નિષ્કર્ષ તાર્કિક રીતે સાચો છે?", options: ["હા, ચોક્કસ", "ના, સાચો નથી", "ફક્ત ઉનાળામાં", "હા, જો ગુલાબ ઘણાં હોય"], answer: 1 },
    { q: "આગળની સંખ્યા કઈ: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "સારાની માતાને ચાર બાળકો છે. ત્રણનાં નામ સવાર, બપોર અને સાંજ છે. ચોથા બાળકનું નામ શું?", options: ["રાત", "સારા", "પરોઢ", "કહી ન શકાય"], answer: 1 },
    { q: "ઘડિયાળમાં 3:15 થયા છે. કલાક કાંટા અને મિનિટ કાંટા વચ્ચે કેટલા અંશનો ખૂણો છે?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "એક પ્રામાણિક સિક્કો સતત પાંચ વાર છાપ પડ્યો. આગલી વાર પણ છાપ પડવાની સંભાવના કેટલી?", options: ["50% કરતાં ઓછી", "બરાબર 50%", "50% કરતાં વધુ", "લગભગ 3%"], answer: 1 },
    { q: "પ્રકાશવર્ષ શેનું માપ છે?", options: ["સમય", "અંતર", "ઝડપ", "તેજ"], answer: 1 },
  ],
};

const KN: Strings = {
  title: "ಪ್ರಯತ್ನಿಸಿ ನೋಡಿ: ಮೊದಲು ನಿಮ್ಮ ಫಲಿತಾಂಶವನ್ನು ಅಂದಾಜು ಮಾಡಿ",
  intro: "ತರ್ಕ ಮತ್ತು ಸಾಮಾನ್ಯ ಜ್ಞಾನದ ಹತ್ತು ಸಣ್ಣ ಪ್ರಶ್ನೆಗಳು. ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಎಷ್ಟು ಸರಿಯಾಗುತ್ತವೆ ಎಂದು ಅಂದಾಜು ಮಾಡಿ. ಕೊನೆಯಲ್ಲಿ ಅಂದಾಜು ಮತ್ತು ಫಲಿತಾಂಶದ ನಡುವಿನ ವ್ಯತ್ಯಾಸ ಕಾಣುತ್ತದೆ.",
  start: "ಪ್ರಾರಂಭಿಸಿ",
  estimateQ: "ಹತ್ತರಲ್ಲಿ ಎಷ್ಟು ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಿಯಾದ ಉತ್ತರ ಕೊಡುತ್ತೀರಿ ಎಂದು ನಿಮಗೆ ಅನಿಸುತ್ತದೆ?",
  estimateHint: "ಒಂದು ಸಂಖ್ಯೆ ಆಯ್ಕೆಮಾಡಿ. ಯಾವ ಅಂದಾಜೂ ತಪ್ಪಲ್ಲ.",
  progress: (i, n) => `ಪ್ರಶ್ನೆ ${i}/${n}`,
  resultTitle: "ನಿಮ್ಮ ಅಂದಾಜು ಮತ್ತು ನಿಮ್ಮ ಫಲಿತಾಂಶ",
  guessed: "ಅಂದಾಜು",
  scored: "ಫಲಿತಾಂಶ",
  verdict: {
    over: (d) => `ಅಂದಾಜು ಫಲಿತಾಂಶಕ್ಕಿಂತ ಹೆಚ್ಚು: ವ್ಯತ್ಯಾಸ ${d}.`,
    under: (d) => `ಅಂದಾಜು ಫಲಿತಾಂಶಕ್ಕಿಂತ ಕಡಿಮೆ: ವ್ಯತ್ಯಾಸ ${d}.`,
    close: "ನಿಮ್ಮ ಅಂದಾಜು ಫಲಿತಾಂಶದಿಂದ ಹೆಚ್ಚೆಂದರೆ ಒಂದು ಉತ್ತರದಷ್ಟು ದೂರವಿದೆ. ಅಂದರೆ ಸ್ವಯಂ ಮೌಲ್ಯಮಾಪನ ನಿಖರವಾಗಿತ್ತು.",
  },
  why: "ಒಂದೇ ಪರೀಕ್ಷೆ ನಿಮ್ಮ ಬಗ್ಗೆ ಹೆಚ್ಚು ಹೇಳುವುದಿಲ್ಲ: ಈ ಪರಿಣಾಮ ದೊಡ್ಡ ಗುಂಪುಗಳ ಸರಾಸರಿಯನ್ನು ವಿವರಿಸುತ್ತದೆ, ಮತ್ತು ಹತ್ತು ಪ್ರಶ್ನೆಗಳು ಸ್ಥೂಲ ಅಳತೆ ಮಾತ್ರ. ಉಪಯುಕ್ತ ಅಭ್ಯಾಸವೆಂದರೆ ಆತ್ಮವಿಶ್ವಾಸವನ್ನು ಫಲಿತಾಂಶಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ ನೋಡುವುದು.",
  review: "ಉತ್ತರಗಳು",
  yourAnswer: "ನಿಮ್ಮ ಉತ್ತರ",
  correct: "ಸರಿ",
  again: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  privacy: "ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಎಲ್ಲಿಗೂ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ, ಎಲ್ಲೂ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.",
  questions: [
    { q: "ಒಂದು ನೋಟ್‌ಬುಕ್ ಮತ್ತು ಒಂದು ಪೆನ್ಸಿಲ್‌ನ ಒಟ್ಟು ಬೆಲೆ 110 ರೂಪಾಯಿ. ನೋಟ್‌ಬುಕ್ ಪೆನ್ಸಿಲ್‌ಗಿಂತ 100 ರೂಪಾಯಿ ದುಬಾರಿ. ಪೆನ್ಸಿಲ್‌ನ ಬೆಲೆ ಎಷ್ಟು?", options: ["10 ರೂಪಾಯಿ", "5 ರೂಪಾಯಿ", "100 ರೂಪಾಯಿ", "15 ರೂಪಾಯಿ"], answer: 1 },
    { q: "5 ಪ್ರಿಂಟರ್‌ಗಳು 5 ನಿಮಿಷದಲ್ಲಿ 5 ಪುಟಗಳನ್ನು ಮುದ್ರಿಸುತ್ತವೆ. 100 ಪ್ರಿಂಟರ್‌ಗಳಿಗೆ 100 ಪುಟ ಮುದ್ರಿಸಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?", options: ["100 ನಿಮಿಷ", "20 ನಿಮಿಷ", "5 ನಿಮಿಷ", "1 ನಿಮಿಷ"], answer: 2 },
    { q: "ಒಂದು ಕೆರೆಯಲ್ಲಿ ಪಾಚಿ ಪ್ರತಿದಿನ ದ್ವಿಗುಣವಾಗುತ್ತದೆ. 48ನೇ ದಿನ ಇಡೀ ಕೆರೆ ಮುಚ್ಚಿಹೋಗುತ್ತದೆ. ಅರ್ಧ ಕೆರೆ ಯಾವ ದಿನ ಮುಚ್ಚಿತ್ತು?", options: ["24ನೇ ದಿನ", "47ನೇ ದಿನ", "36ನೇ ದಿನ", "46ನೇ ದಿನ"], answer: 1 },
    { q: "ಸೂರ್ಯನಿಗೆ ಅತ್ಯಂತ ಸಮೀಪದ ಗ್ರಹ ಯಾವುದು?", options: ["ಶುಕ್ರ", "ಮಂಗಳ", "ಬುಧ", "ಭೂಮಿ"], answer: 2 },
    { q: "“ಎಲ್ಲ ಗುಲಾಬಿಗಳು ಹೂವುಗಳು. ಕೆಲವು ಹೂವುಗಳು ಬೇಗ ಬಾಡುತ್ತವೆ. ಆದ್ದರಿಂದ ಕೆಲವು ಗುಲಾಬಿಗಳು ಬೇಗ ಬಾಡುತ್ತವೆ.” ಈ ತೀರ್ಮಾನ ತಾರ್ಕಿಕವಾಗಿ ಸರಿಯೇ?", options: ["ಹೌದು, ಖಂಡಿತ", "ಇಲ್ಲ, ಸರಿಯಲ್ಲ", "ಬೇಸಿಗೆಯಲ್ಲಿ ಮಾತ್ರ", "ಹೌದು, ಗುಲಾಬಿಗಳು ಹೆಚ್ಚಿದ್ದರೆ"], answer: 1 },
    { q: "ಮುಂದಿನ ಸಂಖ್ಯೆ ಯಾವುದು: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "ಸಾರಾಳ ತಾಯಿಗೆ ನಾಲ್ಕು ಮಕ್ಕಳು. ಮೂವರ ಹೆಸರು ಬೆಳಿಗ್ಗೆ, ಮಧ್ಯಾಹ್ನ ಮತ್ತು ಸಂಜೆ. ನಾಲ್ಕನೇ ಮಗುವಿನ ಹೆಸರೇನು?", options: ["ರಾತ್ರಿ", "ಸಾರಾ", "ಮುಂಜಾನೆ", "ಹೇಳಲು ಸಾಧ್ಯವಿಲ್ಲ"], answer: 1 },
    { q: "ಗಡಿಯಾರದಲ್ಲಿ 3:15 ಆಗಿದೆ. ಗಂಟೆಯ ಮುಳ್ಳು ಮತ್ತು ನಿಮಿಷದ ಮುಳ್ಳಿನ ನಡುವೆ ಎಷ್ಟು ಡಿಗ್ರಿ ಕೋನವಿದೆ?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ಒಂದು ನ್ಯಾಯಯುತ ನಾಣ್ಯ ಸತತ ಐದು ಬಾರಿ ಮುಖ ಬಿದ್ದಿದೆ. ಮುಂದಿನ ಬಾರಿಯೂ ಮುಖ ಬೀಳುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?", options: ["50%ಗಿಂತ ಕಡಿಮೆ", "ನಿಖರವಾಗಿ 50%", "50%ಗಿಂತ ಹೆಚ್ಚು", "ಸುಮಾರು 3%"], answer: 1 },
    { q: "ಬೆಳಕಿನ ವರ್ಷ ಯಾವುದರ ಅಳತೆ?", options: ["ಸಮಯ", "ದೂರ", "ವೇಗ", "ಪ್ರಕಾಶ"], answer: 1 },
  ],
};
const MY: Strings = {
  title: "ကိုယ်တိုင် စမ်းကြည့်ပါ: အရင်ဆုံး ကိုယ့်ရမှတ်ကို ခန့်မှန်းပါ",
  intro: "ယုတ္တိနှင့် အထွေထွေ ဗဟုသုတ မေးခွန်းတို ဆယ်ခု။ မစခင် ဘယ်နှစ်ခု မှန်မလဲ ခန့်မှန်းပါ။ အဆုံးမှာ ခန့်မှန်းချက်နဲ့ ရမှတ်ကြား ကွာခြားချက်ကို မြင်ရပါမယ်။",
  start: "စတင်ရန်",
  estimateQ: "မေးခွန်း ဆယ်ခုထဲက ဘယ်နှစ်ခုကို မှန်မှန် ဖြေနိုင်မယ်လို့ ထင်လဲ။",
  estimateHint: "ဂဏန်းတစ်ခု ရွေးပါ။ မှားတဲ့ ခန့်မှန်းချက် မရှိပါ။",
  progress: (i, n) => `မေးခွန်း ${i}/${n}`,
  resultTitle: "ခန့်မှန်းချက်နှင့် ရမှတ်",
  guessed: "ခန့်မှန်းချက်",
  scored: "ရမှတ်",
  verdict: {
    over: (d) => `ခန့်မှန်းချက်က ရမှတ်ထက် ${d} ခု ပိုများပါတယ်။`,
    under: (d) => `ခန့်မှန်းချက်က ရမှတ်ထက် ${d} ခု လျော့နည်းပါတယ်။`,
    close: "ခန့်မှန်းချက်နဲ့ ရမှတ် အများဆုံး အဖြေ တစ်ခုပဲ ကွာပါတယ်။ ကိုယ့်ကိုယ်ကိုယ် ကောင်းကောင်း အကဲဖြတ်နိုင်ပါတယ်။",
  },
  why: "စစ်ဆေးမှု တစ်ခုတည်းက ကိုယ့်အကြောင်း သိပ်မပြောနိုင်ပါ: ဒီသက်ရောက်မှုက လူအုပ်ကြီးတွေရဲ့ ပျမ်းမျှကို ဖော်ပြတာဖြစ်ပြီး မေးခွန်း ဆယ်ခုက ကြမ်းကြမ်း တိုင်းတာမှုသာ ဖြစ်ပါတယ်။ အသုံးဝင်တာက ယုံကြည်မှု ခံစားချက်ကို ရလဒ်နဲ့ တိုက်စစ်ကြည့်တဲ့ အလေ့အကျင့်ပါ။",
  review: "အဖြေများ",
  yourAnswer: "ကိုယ့်အဖြေ",
  correct: "အဖြေမှန်",
  again: "ထပ်ဖြေရန်",
  privacy: "အဖြေတွေကို ဘယ်ကိုမှ မပို့ပါ၊ ဘယ်မှာမှ မသိမ်းပါ။",
  questions: [
    { q: "မှတ်စုစာအုပ် တစ်အုပ်နဲ့ ခဲတံ တစ်ချောင်း စုစုပေါင်း 1,100 ကျပ်ပါ။ မှတ်စုစာအုပ်က ခဲတံထက် 1,000 ကျပ် ပိုဈေးကြီးပါတယ်။ ခဲတံ ဘယ်လောက်လဲ။", options: ["100 ကျပ်", "50 ကျပ်", "1,000 ကျပ်", "150 ကျပ်"], answer: 1 },
    { q: "ပရင်တာ 5 လုံးက စာမျက်နှာ 5 မျက်နှာကို 5 မိနစ်နဲ့ ထုတ်ပါတယ်။ ပရင်တာ 100 လုံးက စာမျက်နှာ 100 ကို ဘယ်လောက်ကြာမလဲ။", options: ["100 မိနစ်", "20 မိနစ်", "5 မိနစ်", "1 မိနစ်"], answer: 2 },
    { q: "ကန်တစ်ကန်ထဲက ရေညှိက နေ့တိုင်း နှစ်ဆ ကြီးလာပါတယ်။ 48 ရက်မြောက်နေ့မှာ ကန်တစ်ခုလုံး ဖုံးသွားပါတယ်။ ကန်ရဲ့ တစ်ဝက်ကို ဘယ်နေ့မှာ ဖုံးခဲ့လဲ။", options: ["24 ရက်မြောက်နေ့", "47 ရက်မြောက်နေ့", "36 ရက်မြောက်နေ့", "46 ရက်မြောက်နေ့"], answer: 1 },
    { q: "နေနဲ့ အနီးဆုံး ဂြိုဟ်က ဘာလဲ။", options: ["သောကြာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကမ္ဘာ"], answer: 2 },
    { q: "“နှင်းဆီ အားလုံးဟာ ပန်းတွေ ဖြစ်တယ်။ ပန်းတချို့ မြန်မြန် ညှိုးတယ်။ ဒါကြောင့် နှင်းဆီတချို့ မြန်မြန် ညှိုးတယ်။” ဒီကောက်ချက်က ယုတ္တိအရ မှန်လား။", options: ["မှန်ပါတယ်၊ သေချာပေါက်", "မမှန်ပါ၊ မဆက်စပ်ပါ", "နွေရာသီမှာပဲ", "နှင်းဆီ များရင် မှန်ပါတယ်"], answer: 1 },
    { q: "နောက်ဂဏန်းက ဘာလဲ: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "စန္ဒာရဲ့ အမေမှာ ကလေး လေးယောက် ရှိပါတယ်။ သုံးယောက်ရဲ့ နာမည်က မနက်၊ နေ့လယ်၊ ညနေ ပါ။ စတုတ္ထ ကလေးရဲ့ နာမည်က ဘာလဲ။", options: ["ည", "စန္ဒာ", "မိုးသောက်", "မသိနိုင်ပါ"], answer: 1 },
    { q: "နာရီက 3:15 ကို ပြနေပါတယ်။ နာရီလက်တံနဲ့ မိနစ်လက်တံကြား ထောင့် ဘယ်လောက်လဲ။", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "မျှတတဲ့ ဒင်္ဂါးတစ်ပြားက ဆက်တိုက် ငါးကြိမ် ခေါင်းဘက် ကျခဲ့ပါတယ်။ နောက်တစ်ကြိမ် ခေါင်းဘက် ကျဖို့ ဖြစ်နိုင်ခြေ ဘယ်လောက်လဲ။", options: ["50% အောက်", "50% အတိအကျ", "50% အထက်", "3% ခန့်"], answer: 1 },
    { q: "အလင်းနှစ် ဆိုတာ ဘာကို တိုင်းတဲ့ ယူနစ်လဲ။", options: ["အချိန်", "အကွာအဝေး", "အမြန်နှုန်း", "အလင်းတောက်ပမှု"], answer: 1 },
  ],
};

const ML: Strings = {
  title: "സ്വയം പരീക്ഷിച്ചു നോക്കൂ: ആദ്യം നിങ്ങളുടെ ഫലം ഊഹിക്കുക",
  intro: "യുക്തിയെയും പൊതുവിജ്ഞാനത്തെയും കുറിച്ചുള്ള പത്ത് ചെറിയ ചോദ്യങ്ങൾ. തുടങ്ങുന്നതിനു മുമ്പ് എത്ര എണ്ണം ശരിയാകുമെന്ന് ഊഹിക്കുക. അവസാനം ഊഹവും ഫലവും തമ്മിലുള്ള വ്യത്യാസം കാണാം.",
  start: "ആരംഭിക്കുക",
  estimateQ: "10 ചോദ്യങ്ങളിൽ എത്രയെണ്ണത്തിന് ശരിയുത്തരം നൽകുമെന്നാണ് നിങ്ങൾ കരുതുന്നത്?",
  estimateHint: "ഒരു സംഖ്യ തിരഞ്ഞെടുക്കുക. ഒരു ഊഹവും തെറ്റല്ല.",
  progress: (i, n) => `ചോദ്യം ${i}/${n}`,
  resultTitle: "നിങ്ങളുടെ ഊഹവും നിങ്ങളുടെ ഫലവും",
  guessed: "ഊഹം",
  scored: "ഫലം",
  verdict: {
    over: (d) => `ഊഹം ഫലത്തേക്കാൾ കൂടുതലായിരുന്നു: വ്യത്യാസം ${d}.`,
    under: (d) => `ഊഹം ഫലത്തേക്കാൾ കുറവായിരുന്നു: വ്യത്യാസം ${d}.`,
    close: "നിങ്ങളുടെ ഊഹം ഫലത്തിൽനിന്ന് പരമാവധി ഒരു ഉത്തരം മാത്രം അകലെയാണ്. അതായത് സ്വയം വിലയിരുത്തൽ കൃത്യമായിരുന്നു.",
  },
  why: "ഒരൊറ്റ ക്വിസ് നിങ്ങളെക്കുറിച്ച് അധികമൊന്നും പറയുന്നില്ല: ഈ പ്രഭാവം വലിയ കൂട്ടങ്ങളുടെ ശരാശരിയെയാണ് വിവരിക്കുന്നത്, പത്ത് ചോദ്യങ്ങൾ ഏകദേശ അളവ് മാത്രമാണ്. ഉപകാരപ്രദമായ ശീലം ഇതാണ്: ആത്മവിശ്വാസം യഥാർത്ഥ ഫലവുമായി ഒത്തുനോക്കുക.",
  review: "ഉത്തരങ്ങൾ",
  yourAnswer: "നിങ്ങളുടെ ഉത്തരം",
  correct: "ശരി",
  again: "വീണ്ടും ശ്രമിക്കുക",
  privacy: "നിങ്ങളുടെ ഉത്തരങ്ങൾ എവിടേക്കും അയയ്ക്കുന്നില്ല, എവിടെയും സൂക്ഷിക്കുന്നുമില്ല.",
  questions: [
    { q: "ഒരു നോട്ട്ബുക്കിനും ഒരു പെൻസിലിനും കൂടി 110 രൂപ. നോട്ട്ബുക്കിന് പെൻസിലിനേക്കാൾ 100 രൂപ കൂടുതലാണ്. പെൻസിലിന്റെ വില എത്ര?", options: ["10 രൂപ", "5 രൂപ", "100 രൂപ", "15 രൂപ"], answer: 1 },
    { q: "5 പ്രിന്ററുകൾ 5 മിനിറ്റിൽ 5 പേജുകൾ അച്ചടിക്കുന്നു. 100 പ്രിന്ററുകൾക്ക് 100 പേജുകൾ അച്ചടിക്കാൻ എത്ര സമയം വേണം?", options: ["100 മിനിറ്റ്", "20 മിനിറ്റ്", "5 മിനിറ്റ്", "1 മിനിറ്റ്"], answer: 2 },
    { q: "ഒരു കുളത്തിലെ പായൽ ഓരോ ദിവസവും ഇരട്ടിയാകുന്നു. 48-ാം ദിവസം കുളം മുഴുവൻ മൂടും. കുളത്തിന്റെ പകുതി മൂടിയത് ഏത് ദിവസമാണ്?", options: ["24-ാം ദിവസം", "47-ാം ദിവസം", "36-ാം ദിവസം", "46-ാം ദിവസം"], answer: 1 },
    { q: "സൂര്യനോട് ഏറ്റവും അടുത്തുള്ള ഗ്രഹം ഏത്?", options: ["ശുക്രൻ", "ചൊവ്വ", "ബുധൻ", "ഭൂമി"], answer: 2 },
    { q: "“എല്ലാ റോസാപ്പൂക്കളും പൂക്കളാണ്. ചില പൂക്കൾ പെട്ടെന്ന് വാടും. അതിനാൽ ചില റോസാപ്പൂക്കൾ പെട്ടെന്ന് വാടും.” ഈ നിഗമനം യുക്തിപരമായി ശരിയാണോ?", options: ["അതെ, തീർച്ചയായും", "ഇല്ല, ശരിയല്ല", "വേനലിൽ മാത്രം", "അതെ, റോസാപ്പൂക്കൾ ധാരാളമുണ്ടെങ്കിൽ"], answer: 1 },
    { q: "അടുത്ത സംഖ്യ ഏത്: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "സാറയുടെ അമ്മയ്ക്ക് നാല് മക്കളുണ്ട്. മൂന്നുപേരുടെ പേരുകൾ പ്രഭാതം, മധ്യാഹ്നം, സന്ധ്യ. നാലാമത്തെ കുട്ടിയുടെ പേരെന്ത്?", options: ["രാത്രി", "സാറ", "പുലരി", "പറയാനാവില്ല"], answer: 1 },
    { q: "ഘടികാരത്തിൽ സമയം 3:15. മണിക്കൂർ സൂചിക്കും മിനിറ്റ് സൂചിക്കും ഇടയിലുള്ള കോൺ എത്ര ഡിഗ്രി?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ന്യായമായ ഒരു നാണയം തുടർച്ചയായി അഞ്ച് തവണ തല വീണു. അടുത്ത തവണയും തല വീഴാനുള്ള സാധ്യത എത്ര?", options: ["50%-ൽ കുറവ്", "കൃത്യം 50%", "50%-ൽ കൂടുതൽ", "ഏകദേശം 3%"], answer: 1 },
    { q: "പ്രകാശവർഷം എന്തിന്റെ അളവാണ്?", options: ["സമയം", "ദൂരം", "വേഗം", "പ്രകാശതീവ്രത"], answer: 1 },
  ],
};

// ไทย (th.brainura.app), 17.12.2026: โจทย์ราคาเป็นบาท; ลูกสี่คนตั้งชื่อตามฤดูของไทย (ร้อน ฝน หนาว)
const TH: Strings = {
  title: "ลองกับตัวเอง: เดาคะแนนของคุณก่อน",
  intro: "คำถามสั้น ๆ สิบข้อเรื่องตรรกะและความรู้รอบตัว ก่อนเริ่ม ให้เดาว่าคุณจะตอบถูกกี่ข้อ ตอนจบคุณจะเห็นว่าที่เดาไว้ต่างจากคะแนนจริงแค่ไหน",
  start: "เริ่ม",
  estimateQ: "คุณคิดว่าจะตอบถูกกี่ข้อจาก 10 ข้อ?",
  estimateHint: "เลือกตัวเลข ไม่มีคำเดาที่ผิด",
  progress: (i, n) => `คำถามที่ ${i} จาก ${n}`,
  resultTitle: "ที่เดาไว้กับคะแนนจริง",
  guessed: "คุณเดาว่า",
  scored: "คุณได้",
  verdict: {
    over: (d) => `คุณประเมินตัวเองสูงเกินไป ${d} ข้อ`,
    under: (d) => `คุณประเมินตัวเองต่ำเกินไป ${d} ข้อ`,
    close: "ที่คุณเดาไว้ต่างจากคะแนนจริงไม่เกินหนึ่งข้อ แปลว่าคุณประเมินตัวเองได้แม่น",
  },
  why: "แบบทดสอบชุดเดียวบอกอะไรเกี่ยวกับคุณได้น้อย: ปรากฏการณ์นี้อธิบายค่าเฉลี่ยของคนจำนวนมาก และคำถามสิบข้อก็เป็นการวัดที่คลาดเคลื่อนได้ง่าย สิ่งที่มีประโยชน์คือนิสัยเอาความมั่นใจของตัวเองไปเทียบกับผลจริง",
  review: "เฉลย",
  yourAnswer: "คำตอบของคุณ",
  correct: "คำตอบที่ถูก",
  again: "ทำอีกครั้ง",
  privacy: "คำตอบของคุณไม่ถูกส่งหรือบันทึกไว้ที่ไหนเลย",
  questions: [
    { q: "สมุดกับปากการวมกันราคา 110 บาท สมุดแพงกว่าปากกา 100 บาท ปากการาคาเท่าไร?", options: ["10 บาท", "5 บาท", "1 บาท", "15 บาท"], answer: 1 },
    { q: "เครื่องพิมพ์ 5 เครื่องพิมพ์ 5 หน้าใน 5 นาที เครื่องพิมพ์ 100 เครื่องจะพิมพ์ 100 หน้าในเวลาเท่าไร?", options: ["100 นาที", "20 นาที", "5 นาที", "1 นาที"], answer: 2 },
    { q: "สาหร่ายในบ่อน้ำขยายตัวเป็นสองเท่าทุกวัน และคลุมบ่อทั้งบ่อในวันที่ 48 สาหร่ายคลุมบ่อได้ครึ่งหนึ่งในวันที่เท่าไร?", options: ["วันที่ 24", "วันที่ 47", "วันที่ 36", "วันที่ 46"], answer: 1 },
    { q: "ดาวเคราะห์ดวงใดอยู่ใกล้ดวงอาทิตย์ที่สุด?", options: ["ดาวศุกร์", "ดาวอังคาร", "ดาวพุธ", "โลก"], answer: 2 },
    { q: "“ดอกกุหลาบทุกดอกเป็นดอกไม้ ดอกไม้บางชนิดเหี่ยวเร็ว ดังนั้นกุหลาบบางดอกเหี่ยวเร็ว” ข้อสรุปนี้ถูกต้องตามเหตุผลไหม?", options: ["ใช่ ต้องเป็นจริงแน่นอน", "ไม่ ข้อสรุปไม่ได้ตามมา", "เฉพาะหน้าร้อน", "ใช่ ถ้ามีกุหลาบเยอะ"], answer: 1 },
    { q: "ตัวเลขถัดไปคืออะไร: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "แม่ของนิดมีลูกสี่คน ชื่อร้อน ฝน และหนาว ลูกคนที่สี่ชื่ออะไร?", options: ["แล้ง", "นิด", "ฤดู", "ไม่สามารถรู้ได้"], answer: 1 },
    { q: "นาฬิกาบอกเวลา 3:15 มุมระหว่างเข็มชั่วโมงกับเข็มนาทีเป็นเท่าไร?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "โยนเหรียญที่เที่ยงตรงได้หัวห้าครั้งติดกัน ครั้งถัดไปมีโอกาสออกหัวเท่าไร?", options: ["น้อยกว่า 50%", "50% พอดี", "มากกว่า 50%", "ประมาณ 3%"], answer: 1 },
    { q: "ปีแสงเป็นหน่วยของ…", options: ["เวลา", "ระยะทาง", "ความเร็ว", "ความสว่าง"], answer: 1 },
  ],
};

// 한국어 (ko.brainura.app), 17.12.2026: 가격은 원, 이름은 한국식
const KO: Strings = {
  title: "직접 해 보기: 먼저 점수를 예상해 보세요",
  intro: "논리와 상식 문제 10개예요. 시작하기 전에 몇 개를 맞힐지 예상해 보세요. 마지막에 예상과 실제 점수의 차이를 보여 드려요.",
  start: "시작",
  estimateQ: "10문제 중 몇 개를 맞힐 것 같아요?",
  estimateHint: "숫자를 고르세요. 틀린 예상은 없어요.",
  progress: (i, n) => `${n}문제 중 ${i}번`,
  resultTitle: "예상과 실제 점수",
  guessed: "예상",
  scored: "실제",
  verdict: {
    over: (d) => `자신을 ${d}문제만큼 과대평가했어요.`,
    under: (d) => `자신을 ${d}문제만큼 과소평가했어요.`,
    close: "예상이 실제 점수와 한 문제 이내로 맞았어요. 자기 평가가 정확한 편이에요.",
  },
  why: "퀴즈 한 번으로 알 수 있는 건 많지 않아요. 이 효과는 많은 사람의 평균을 설명하는 것이고, 10문제는 오차가 큰 측정이에요. 쓸모 있는 건 자신감이라는 느낌을 결과와 맞춰 보는 습관이에요.",
  review: "정답",
  yourAnswer: "내 답",
  correct: "정답",
  again: "다시 풀기",
  privacy: "답은 어디에도 전송되거나 저장되지 않아요.",
  questions: [
    { q: "공책과 펜을 합쳐서 1,100원이에요. 공책이 펜보다 1,000원 비싸요. 펜은 얼마일까요?", options: ["100원", "50원", "10원", "150원"], answer: 1 },
    { q: "프린터 5대가 5분에 5장을 인쇄해요. 프린터 100대가 100장을 인쇄하려면 몇 분이 걸릴까요?", options: ["100분", "20분", "5분", "1분"], answer: 2 },
    { q: "연못의 녹조가 매일 두 배로 늘어나서 48일째에 연못 전체를 덮어요. 연못의 절반을 덮은 건 며칠째일까요?", options: ["24일째", "47일째", "36일째", "46일째"], answer: 1 },
    { q: "태양에 가장 가까운 행성은?", options: ["금성", "화성", "수성", "지구"], answer: 2 },
    { q: "“모든 장미는 꽃이다. 어떤 꽃은 빨리 시든다. 그러므로 어떤 장미는 빨리 시든다.” 이 결론은 논리적으로 맞을까요?", options: ["네, 반드시 참이에요", "아니요, 따라 나오지 않아요", "여름에만 맞아요", "장미가 많으면 맞아요"], answer: 1 },
    { q: "다음에 올 숫자는? 2, 6, 12, 20, 30, …", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "지민이의 엄마에게는 자녀가 넷 있어요. 봄이, 여름이, 가을이. 넷째의 이름은?", options: ["겨울이", "지민이", "계절이", "알 수 없어요"], answer: 1 },
    { q: "시계가 3시 15분을 가리켜요. 시침과 분침 사이의 각도는?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "공정한 동전을 던져 다섯 번 연속 앞면이 나왔어요. 다음에 앞면이 나올 확률은?", options: ["50%보다 낮다", "정확히 50%", "50%보다 높다", "약 3%"], answer: 1 },
    { q: "광년은 무엇의 단위일까요?", options: ["시간", "거리", "속도", "밝기"], answer: 1 },
  ],
};

const PA: Strings = {
  title: "ਆਪ ਅਜ਼ਮਾ ਕੇ ਵੇਖੋ: ਪਹਿਲਾਂ ਆਪਣੇ ਨਤੀਜੇ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਓ",
  intro: "ਤਰਕ ਅਤੇ ਆਮ ਗਿਆਨ ਦੇ ਦਸ ਛੋਟੇ ਸਵਾਲ। ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਅੰਦਾਜ਼ਾ ਲਾਓ ਕਿ ਕਿੰਨੇ ਸਹੀ ਹੋਣਗੇ। ਅਖ਼ੀਰ ਵਿੱਚ ਅੰਦਾਜ਼ੇ ਅਤੇ ਨਤੀਜੇ ਦਾ ਫ਼ਰਕ ਦਿਸੇਗਾ।",
  start: "ਸ਼ੁਰੂ ਕਰੋ",
  estimateQ: "ਤੁਹਾਡੇ ਹਿਸਾਬ ਨਾਲ 10 ਵਿੱਚੋਂ ਕਿੰਨੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਸਹੀ ਹੋਣਗੇ?",
  estimateHint: "ਇੱਕ ਅੰਕ ਚੁਣੋ। ਕੋਈ ਅੰਦਾਜ਼ਾ ਗ਼ਲਤ ਨਹੀਂ ਹੁੰਦਾ।",
  progress: (i, n) => `ਸਵਾਲ ${i}/${n}`,
  resultTitle: "ਤੁਹਾਡਾ ਅੰਦਾਜ਼ਾ ਅਤੇ ਤੁਹਾਡਾ ਨਤੀਜਾ",
  guessed: "ਅੰਦਾਜ਼ਾ",
  scored: "ਨਤੀਜਾ",
  verdict: {
    over: (d) => `ਅੰਦਾਜ਼ਾ ਨਤੀਜੇ ਤੋਂ ਵੱਧ ਸੀ: ਫ਼ਰਕ ${d}।`,
    under: (d) => `ਅੰਦਾਜ਼ਾ ਨਤੀਜੇ ਤੋਂ ਘੱਟ ਸੀ: ਫ਼ਰਕ ${d}।`,
    close: "ਤੁਹਾਡਾ ਅੰਦਾਜ਼ਾ ਨਤੀਜੇ ਤੋਂ ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਜਵਾਬ ਦੂਰ ਹੈ। ਯਾਨੀ ਆਪਣਾ ਮੁਲਾਂਕਣ ਸਟੀਕ ਰਿਹਾ।",
  },
  why: "ਇੱਕ ਕੁਇਜ਼ ਤੁਹਾਡੇ ਬਾਰੇ ਬਹੁਤਾ ਨਹੀਂ ਦੱਸਦਾ: ਇਹ ਪ੍ਰਭਾਵ ਵੱਡੇ ਸਮੂਹਾਂ ਦੀ ਔਸਤ ਬਾਰੇ ਹੈ, ਅਤੇ ਦਸ ਸਵਾਲ ਮੋਟਾ ਜਿਹਾ ਮਾਪ ਹੀ ਹਨ। ਕੰਮ ਦੀ ਆਦਤ ਇਹ ਹੈ: ਭਰੋਸੇ ਦੇ ਅਹਿਸਾਸ ਨੂੰ ਅਸਲ ਨਤੀਜੇ ਨਾਲ ਮਿਲਾ ਕੇ ਵੇਖਣਾ।",
  review: "ਜਵਾਬ",
  yourAnswer: "ਤੁਹਾਡਾ ਜਵਾਬ",
  correct: "ਸਹੀ",
  again: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
  privacy: "ਤੁਹਾਡੇ ਜਵਾਬ ਕਿਤੇ ਨਹੀਂ ਭੇਜੇ ਜਾਂਦੇ ਅਤੇ ਕਿਤੇ ਸੰਭਾਲੇ ਨਹੀਂ ਜਾਂਦੇ।",
  questions: [
    { q: "ਇੱਕ ਕਾਪੀ ਅਤੇ ਇੱਕ ਪੈਨਸਿਲ ਮਿਲ ਕੇ 110 ਰੁਪਏ ਦੀਆਂ ਹਨ। ਕਾਪੀ ਪੈਨਸਿਲ ਨਾਲੋਂ 100 ਰੁਪਏ ਮਹਿੰਗੀ ਹੈ। ਪੈਨਸਿਲ ਕਿੰਨੇ ਦੀ ਹੈ?", options: ["10 ਰੁਪਏ", "5 ਰੁਪਏ", "100 ਰੁਪਏ", "15 ਰੁਪਏ"], answer: 1 },
    { q: "5 ਪ੍ਰਿੰਟਰ 5 ਮਿੰਟ ਵਿੱਚ 5 ਸਫ਼ੇ ਛਾਪਦੇ ਹਨ। 100 ਪ੍ਰਿੰਟਰਾਂ ਨੂੰ 100 ਸਫ਼ੇ ਛਾਪਣ ਲਈ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗੇਗਾ?", options: ["100 ਮਿੰਟ", "20 ਮਿੰਟ", "5 ਮਿੰਟ", "1 ਮਿੰਟ"], answer: 2 },
    { q: "ਇੱਕ ਤਲਾਅ ਵਿੱਚ ਕਾਈ ਹਰ ਰੋਜ਼ ਦੁੱਗਣੀ ਹੋ ਜਾਂਦੀ ਹੈ। 48ਵੇਂ ਦਿਨ ਸਾਰਾ ਤਲਾਅ ਢੱਕਿਆ ਜਾਂਦਾ ਹੈ। ਅੱਧਾ ਤਲਾਅ ਕਿਹੜੇ ਦਿਨ ਢੱਕਿਆ ਸੀ?", options: ["24ਵੇਂ ਦਿਨ", "47ਵੇਂ ਦਿਨ", "36ਵੇਂ ਦਿਨ", "46ਵੇਂ ਦਿਨ"], answer: 1 },
    { q: "ਸੂਰਜ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਕਿਹੜਾ ਗ੍ਰਹਿ ਹੈ?", options: ["ਸ਼ੁੱਕਰ", "ਮੰਗਲ", "ਬੁੱਧ", "ਧਰਤੀ"], answer: 2 },
    { q: "“ਸਾਰੇ ਗੁਲਾਬ ਫੁੱਲ ਹਨ। ਕੁਝ ਫੁੱਲ ਛੇਤੀ ਮੁਰਝਾ ਜਾਂਦੇ ਹਨ। ਇਸ ਲਈ ਕੁਝ ਗੁਲਾਬ ਛੇਤੀ ਮੁਰਝਾ ਜਾਂਦੇ ਹਨ।” ਕੀ ਇਹ ਸਿੱਟਾ ਤਰਕ ਪੱਖੋਂ ਸਹੀ ਹੈ?", options: ["ਹਾਂ, ਬਿਲਕੁਲ", "ਨਹੀਂ, ਸਹੀ ਨਹੀਂ", "ਸਿਰਫ਼ ਗਰਮੀਆਂ ਵਿੱਚ", "ਹਾਂ, ਜੇ ਗੁਲਾਬ ਬਹੁਤ ਹੋਣ"], answer: 1 },
    { q: "ਅਗਲਾ ਅੰਕ ਕਿਹੜਾ ਹੈ: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "ਸਾਰਾ ਦੀ ਮਾਂ ਦੇ ਚਾਰ ਬੱਚੇ ਹਨ। ਤਿੰਨਾਂ ਦੇ ਨਾਂ ਸਵੇਰ, ਦੁਪਹਿਰ ਅਤੇ ਸ਼ਾਮ ਹਨ। ਚੌਥੇ ਬੱਚੇ ਦਾ ਨਾਂ ਕੀ ਹੈ?", options: ["ਰਾਤ", "ਸਾਰਾ", "ਤੜਕਾ", "ਦੱਸਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ"], answer: 1 },
    { q: "ਘੜੀ ਵਿੱਚ 3:15 ਵੱਜੇ ਹਨ। ਘੰਟੇ ਅਤੇ ਮਿੰਟ ਵਾਲੀ ਸੂਈ ਵਿਚਕਾਰ ਕਿੰਨੇ ਡਿਗਰੀ ਦਾ ਕੋਣ ਹੈ?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ਇੱਕ ਨਿਰਪੱਖ ਸਿੱਕੇ ਉੱਤੇ ਲਗਾਤਾਰ ਪੰਜ ਵਾਰ ਸਿਰ ਆਇਆ। ਅਗਲੀ ਵਾਰ ਵੀ ਸਿਰ ਆਉਣ ਦੀ ਸੰਭਾਵਨਾ ਕਿੰਨੀ ਹੈ?", options: ["50% ਤੋਂ ਘੱਟ", "ਠੀਕ 50%", "50% ਤੋਂ ਵੱਧ", "ਲਗਭਗ 3%"], answer: 1 },
    { q: "ਪ੍ਰਕਾਸ਼-ਸਾਲ ਕਿਸ ਚੀਜ਼ ਦਾ ਮਾਪ ਹੈ?", options: ["ਸਮਾਂ", "ਦੂਰੀ", "ਰਫ਼ਤਾਰ", "ਰੌਸ਼ਨੀ ਦੀ ਤੇਜ਼ੀ"], answer: 1 },
  ],
};

const KM: Strings = {
  title: "សាកល្បងលើខ្លួនឯង៖ ទាយលទ្ធផលរបស់អ្នកជាមុន",
  intro: "សំណួរខ្លីៗចំនួនដប់អំពីតក្កវិជ្ជា និងចំណេះដឹងទូទៅ។ មុនចាប់ផ្ដើម សូមទាយថាអ្នកនឹងឆ្លើយត្រូវប៉ុន្មាន។ នៅចុងបញ្ចប់ អ្នកនឹងឃើញគម្លាតរវាងការទាយ និងលទ្ធផលពិត។",
  start: "ចាប់ផ្ដើម",
  estimateQ: "ក្នុងចំណោមសំណួរ 10 តើអ្នកគិតថានឹងឆ្លើយត្រូវប៉ុន្មាន?",
  estimateHint: "ជ្រើសរើសលេខមួយ។ គ្មានការទាយណាខុសទេ។",
  progress: (i, n) => `សំណួរ ${i}/${n}`,
  resultTitle: "ការទាយ និងលទ្ធផលរបស់អ្នក",
  guessed: "ការទាយ",
  scored: "លទ្ធផល",
  verdict: {
    over: (d) => `ការទាយខ្ពស់ជាងលទ្ធផល៖ គម្លាត ${d}។`,
    under: (d) => `ការទាយទាបជាងលទ្ធផល៖ គម្លាត ${d}។`,
    close: "ការទាយរបស់អ្នកខុសពីលទ្ធផលមិនលើសពីមួយចម្លើយទេ។ មានន័យថាការវាយតម្លៃខ្លួនឯងបានត្រឹមត្រូវ។",
  },
  why: "តេស្តតែមួយមិនប្រាប់អ្វីច្រើនអំពីអ្នកទេ៖ ឥទ្ធិពលនេះពិពណ៌នាមធ្យមភាគនៃក្រុមធំៗ ហើយសំណួរដប់គ្រាន់តែជាការវាស់ប្រហាក់ប្រហែល។ ទម្លាប់ដែលមានប្រយោជន៍គឺប្រៀបធៀបទំនុកចិត្តរបស់អ្នកជាមួយលទ្ធផលពិត។",
  review: "ចម្លើយ",
  yourAnswer: "ចម្លើយរបស់អ្នក",
  correct: "ត្រឹមត្រូវ",
  again: "ព្យាយាមម្ដងទៀត",
  privacy: "ចម្លើយរបស់អ្នកមិនត្រូវបានផ្ញើ ឬរក្សាទុកនៅកន្លែងណាទេ។",
  questions: [
    { q: "សៀវភៅមួយក្បាល និងខ្មៅដៃមួយដើម តម្លៃសរុប 1,100 រៀល។ សៀវភៅថ្លៃជាងខ្មៅដៃ 1,000 រៀល។ តើខ្មៅដៃតម្លៃប៉ុន្មាន?", options: ["100 រៀល", "50 រៀល", "1,000 រៀល", "150 រៀល"], answer: 1 },
    { q: "ម៉ាស៊ីនបោះពុម្ព 5 គ្រឿងបោះពុម្ព 5 ទំព័រក្នុង 5 នាទី។ តើម៉ាស៊ីន 100 គ្រឿងត្រូវការពេលប៉ុន្មានដើម្បីបោះពុម្ព 100 ទំព័រ?", options: ["100 នាទី", "20 នាទី", "5 នាទី", "1 នាទី"], answer: 2 },
    { q: "ក្នុងស្រះមួយ ចកកើនទ្វេដងរៀងរាល់ថ្ងៃ។ នៅថ្ងៃទី 48 ចកគ្របពេញស្រះ។ តើនៅថ្ងៃទីប៉ុន្មាន ដែលចកគ្របពាក់កណ្ដាលស្រះ?", options: ["ថ្ងៃទី 24", "ថ្ងៃទី 47", "ថ្ងៃទី 36", "ថ្ងៃទី 46"], answer: 1 },
    { q: "តើភពណានៅជិតព្រះអាទិត្យជាងគេ?", options: ["ភពសុក្រ", "ភពអង្គារ", "ភពពុធ", "ផែនដី"], answer: 2 },
    { q: "«ផ្កាកុលាបទាំងអស់ជាផ្កា។ ផ្កាខ្លះស្វិតលឿន។ ដូច្នេះ ផ្កាកុលាបខ្លះស្វិតលឿន។» តើការសន្និដ្ឋាននេះត្រឹមត្រូវតាមតក្កវិជ្ជាទេ?", options: ["ត្រឹមត្រូវ ច្បាស់ណាស់", "មិនត្រឹមត្រូវទេ", "តែនៅរដូវក្ដៅ", "ត្រឹមត្រូវ បើមានផ្កាកុលាបច្រើន"], answer: 1 },
    { q: "តើលេខបន្ទាប់ជាលេខអ្វី៖ 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "ម្ដាយរបស់សុភាមានកូនបួននាក់។ កូនបីនាក់ឈ្មោះ ព្រឹក ថ្ងៃត្រង់ និងល្ងាច។ តើកូនទីបួនឈ្មោះអ្វី?", options: ["យប់", "សុភា", "អរុណ", "មិនអាចដឹងបានទេ"], answer: 1 },
    { q: "នាឡិកាបង្ហាញម៉ោង 3:15។ តើមុំរវាងទ្រនិចម៉ោង និងទ្រនិចនាទីប៉ុន្មានដឺក្រេ?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "កាក់ស្មើភាពមួយ ធ្លាក់ចេញមុខក្បាលប្រាំដងជាប់គ្នា។ តើប្រូបាប៊ីលីតេដែលវាចេញមុខក្បាលម្ដងទៀតប៉ុន្មាន?", options: ["តិចជាង 50%", "50% គត់", "ច្រើនជាង 50%", "ប្រហែល 3%"], answer: 1 },
    { q: "តើឆ្នាំពន្លឺជារង្វាស់អ្វី?", options: ["ពេលវេលា", "ចម្ងាយ", "ល្បឿន", "ពន្លឺភ្លឺ"], answer: 1 },
  ],
};

// Кыргызча: суммалар сом менен, тыйын — «сүрөт» жагы (колдонмодогудай).
const KY: Strings = {
  title: "Өзүңүздө байкап көрүңүз: адегенде жыйынтыгыңызды болжолдоңуз",
  intro: "Логика жана жалпы билим боюнча он кыска суроо. Баштоодон мурун канчасына туура жооп берерин болжолдоңуз. Аягында болжолуңуз менен жыйынтыгыңыздын ортосундагы айырманы көрөсүз.",
  start: "Баштоо",
  estimateQ: "Сиздин оюңузча, 10 суроонун канчасына туура жооп бересиз?",
  estimateHint: "Санды тандаңыз. Туура эмес болжол болбойт.",
  progress: (i, n) => `Суроо ${i}/${n}`,
  resultTitle: "Болжолуңуз жана жыйынтыгыңыз",
  guessed: "Болжол",
  scored: "Жыйынтык",
  verdict: {
    over: (d) => `Болжолуңуз жыйынтыктан ${d} жоопко жогору болду.`,
    under: (d) => `Болжолуңуз жыйынтыктан ${d} жоопко төмөн болду.`,
    close: "Болжолуңуз жыйынтыктан эң көп дегенде бир жоопко айырмаланды. Бул — так өзүн-өзү баалоо.",
  },
  why: "Бир тест сиз тууралуу аз нерсе айтат: эффект көп адамдын орточо көрсөткүчтөрүн сүрөттөйт, ал эми он суроо — орой өлчөө. Ишенимдүүлүк сезимин жыйынтык менен салыштырып туруу — пайдалуу адат.",
  review: "Жооптор",
  yourAnswer: "Сиздин жообуңуз",
  correct: "туура",
  again: "Кайра",
  privacy: "Жоопторуңуз эч жакка жөнөтүлбөйт жана сакталбайт.",
  questions: [
    { q: "Дептер менен калем бирге 110 сом турат. Дептер калемден 100 сомго кымбат. Калем канча турат?", options: ["10 сом", "5 сом", "100 сом", "15 сом"], answer: 1 },
    { q: "5 принтер 5 бетти 5 мүнөттө басып чыгарат. 100 принтер 100 бетти канча убакытта басып чыгарат?", options: ["100 мүнөт", "20 мүнөт", "5 мүнөт", "1 мүнөт"], answer: 2 },
    { q: "Көлмөдөгү балырлар күн сайын эки эсе көбөйөт. 48-күнү бүт көлмөнү жаап калат. Алар көлмөнүн жарымын качан жапкан?", options: ["24-күнү", "47-күнү", "36-күнү", "46-күнү"], answer: 1 },
    { q: "Кайсы планета Күнгө эң жакын?", options: ["Чолпон (Венера)", "Марс", "Меркурий", "Жер"], answer: 2 },
    { q: "«Бардык роза — гүл. Айрым гүлдөр тез соолуйт. Демек, айрым розалар тез соолуйт». Бул корутунду өбөлгөлөрдөн келип чыгабы?", options: ["Ооба, сөзсүз", "Жок, келип чыкпайт", "Жайында гана", "Ооба, розалар көп болсо"], answer: 1 },
    { q: "Кийинки сан кайсы: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Айгүлдүн апасынын төрт баласы бар: Жаз, Жай жана Күз. Төртүнчүсүнүн аты ким?", options: ["Кыш", "Айгүл", "Мезгил", "Билүүгө болбойт"], answer: 1 },
    { q: "Саат 3:15ти көрсөтүп турат. Кичине жана чоң жебелердин ортосундагы бурч канча?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Калыс тыйын катары менен беш жолу «сүрөт» жагы менен түштү. Кийинки ыргытууда «сүрөт» түшүү ыктымалдыгы канча?", options: ["50 %дан аз", "Так 50 %", "50 %дан көп", "Болжол менен 3 %"], answer: 1 },
    { q: "Жарык жылы — бул … өлчөө бирдиги.", options: ["убакыттын", "аралыктын", "ылдамдыктын", "жарыктыктын"], answer: 1 },
  ],
};

const AZ: Strings = {
  title: "Özünüz yoxlayın: əvvəlcə nəticənizi təxmin edin",
  intro: "Məntiq və ümumi bilik üzrə on qısa sual. Başlamazdan əvvəl neçəsinə düzgün cavab verəcəyinizi təxmin edin. Sonda təxmininizlə nəticəniz arasındakı fərqi görəcəksiniz.",
  start: "Başla",
  estimateQ: "Sizcə, 10 sualdan neçəsinə düzgün cavab verəcəksiniz?",
  estimateHint: "Bir rəqəm seçin. Səhv təxmin deyə bir şey yoxdur.",
  progress: (i, n) => `Sual ${i} / ${n}`,
  resultTitle: "Təxmininiz və nəticəniz",
  guessed: "Təxmin",
  scored: "Nəticə",
  verdict: {
    over: (d) => `Təxmininiz nəticənizdən ${d} cavab çox idi.`,
    under: (d) => `Təxmininiz nəticənizdən ${d} cavab az idi.`,
    close: "Təxmininiz nəticədən ən çoxu bir cavab fərqləndi. Bu, dəqiq özünüqiymətləndirmədir.",
  },
  why: "Bir test sizin haqqınızda az şey deyir: effekt çox insanın ortalamasını təsvir edir, on sual isə kobud ölçüdür. Faydalı olan — əminlik hissini nəticə ilə tutuşdurmaq vərdişidir.",
  review: "Cavablar",
  yourAnswer: "Sizin cavabınız",
  correct: "düzgün",
  again: "Yenidən cəhd et",
  privacy: "Cavablarınız heç yerə göndərilmir və saxlanılmır.",
  questions: [
    { q: "Dəftər və qələm birlikdə 1 manat 10 qəpikdir. Dəftər qələmdən 1 manat bahadır. Qələm neçə qəpikdir?", options: ["10 qəpik", "5 qəpik", "1 qəpik", "15 qəpik"], answer: 1 },
    { q: "5 printer 5 səhifəni 5 dəqiqəyə çap edir. 100 printer 100 səhifəni neçə dəqiqəyə çap edər?", options: ["100 dəqiqə", "20 dəqiqə", "5 dəqiqə", "1 dəqiqə"], answer: 2 },
    { q: "Göldəki yosun hər gün iki dəfə artır. 48-ci gün bütün gölü örtür. Gölün yarısını neçənci gün örtmüşdü?", options: ["24-cü gün", "47-ci gün", "36-cı gün", "46-cı gün"], answer: 1 },
    { q: "Günəşə ən yaxın planet hansıdır?", options: ["Venera", "Mars", "Merkuri", "Yer"], answer: 2 },
    { q: "«Bütün qızılgüllər çiçəkdir. Bəzi çiçəklər tez solur. Deməli, bəzi qızılgüllər tez solur.» Bu nəticə müqəddimələrdən çıxırmı?", options: ["Bəli, mütləq doğrudur", "Xeyr, çıxmır", "Yalnız yayda", "Bəli, qızılgül çoxdursa"], answer: 1 },
    { q: "Sırada hansı ədəd gəlir: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Aynurun anasının dörd uşağı var: Bahar, Yay və Payız. Dördüncünün adı nədir?", options: ["Qış", "Aynur", "Fəsil", "Bilinmir"], answer: 1 },
    { q: "Saat 3:15-dir. Saat və dəqiqə əqrəbləri arasındakı bucaq neçə dərəcədir?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Düzgün sikkə ardıcıl beş dəfə yazı üzü ilə düşüb. Növbəti atışda yazı düşmə ehtimalı nədir?", options: ["50%-dən az", "Düz 50%", "50%-dən çox", "Təxminən 3%"], answer: 1 },
    { q: "İşıq ili nəyin vahididir?", options: ["zaman", "məsafə", "sürət", "parlaqlıq"], answer: 1 },
  ],
};

const BE: Strings = {
  title: "Правер на сабе: спачатку адгадай свой вынік",
  intro: "Дзесяць кароткіх пытанняў на логіку і эрудыцыю. Перад пачаткам прадкажы, колькі адказаў будуць правільнымі. Напрыканцы ўбачыш розніцу паміж ацэнкай і вынікам.",
  start: "Пачаць",
  estimateQ: "Як ты думаеш, на колькі з 10 пытанняў ты адкажаш правільна?",
  estimateHint: "Выберы лік. Няправільнай здагадкі тут няма.",
  progress: (i, n) => `Пытанне ${i} з ${n}`,
  resultTitle: "Твая ацэнка і твой вынік",
  guessed: "Ацэнка",
  scored: "Вынік",
  verdict: {
    over: (d) => `Ты пераацэньваеш сябе на ${d} ${plural(d, "адказ", "адказы", "адказаў")}.`,
    under: (d) => `Ты недаацэньваеш сябе на ${d} ${plural(d, "адказ", "адказы", "адказаў")}.`,
    close: "Ацэнка разышлася з вынікам не больш чым на адзін адказ. Гэта добрая каліброўка.",
  },
  why: "Адзін тэст мала што кажа пра цябе: эфект апісвае сярэднія значэнні для многіх людзей, а дзесяць пытанняў — шумная мерка. Карысна іншае — звычка зверыць адчуванне ўпэўненасці з вынікам.",
  review: "Адказы",
  yourAnswer: "твой адказ",
  correct: "правільна",
  again: "Прайсці яшчэ раз",
  privacy: "Адказы нікуды не адпраўляюцца і не захоўваюцца.",
  questions: [
    { q: "Сшытак і ручка разам каштуюць 110 рублёў. Сшытак даражэйшы за ручку на 100 рублёў. Колькі каштуе ручка?", options: ["10 рублёў", "5 рублёў", "1 рубель", "15 рублёў"], answer: 1 },
    { q: "5 прынтараў друкуюць 5 старонак за 5 хвілін. За колькі хвілін 100 прынтараў надрукуюць 100 старонак?", options: ["За 100 хвілін", "За 20 хвілін", "За 5 хвілін", "За 1 хвіліну"], answer: 2 },
    { q: "Пляма водарасцяў на сажалцы кожны дзень павялічваецца ўдвая. Усю сажалку яна пакрывае на 48-ы дзень. У які дзень яна пакрывала палову сажалкі?", options: ["На 24-ы", "На 47-ы", "На 36-ы", "На 46-ы"], answer: 1 },
    { q: "Якая планета бліжэйшая да Сонца?", options: ["Венера", "Марс", "Меркурый", "Зямля"], answer: 2 },
    { q: "«Усе ружы — кветкі. Некаторыя кветкі хутка вянуць. Значыць, некаторыя ружы хутка вянуць». Ці вынікае выснова з пасылак?", options: ["Так, гэта абавязкова так", "Не, не вынікае", "Толькі летам", "Так, калі руж шмат"], answer: 1 },
    { q: "Які лік наступны: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "У мамы Ганны чацвёра дзяцей: Вясна, Лета і Восень. Як завуць чацвёртае дзіця?", options: ["Зіма", "Ганна", "Сезон", "Даведацца немагчыма"], answer: 1 },
    { q: "Гадзіннік паказвае 3:15. Які вугал паміж гадзіннай і хвіліннай стрэлкамі?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Сумленная манета пяць разоў запар упала гербам. Якая верагоднасць герба пры наступным кіданні?", options: ["Менш за 50 %", "Роўна 50 %", "Больш за 50 %", "Каля 3 %"], answer: 1 },
    { q: "Светлавы год — гэта адзінка…", options: ["часу", "адлегласці", "хуткасці", "яркасці"], answer: 1 },
  ],
};
const UZ: Strings = {
  title: "O‘zingizni sinang: avval natijangizni taxmin qiling",
  intro: "Mantiq va umumiy bilimga oid o‘nta qisqa savol. Boshlashdan oldin nechtasiga to‘g‘ri javob berishingizni taxmin qiling. Oxirida taxmin bilan natija orasidagi farqni ko‘rasiz.",
  start: "Boshlash",
  estimateQ: "10 ta savoldan nechtasiga to‘g‘ri javob beraman deb o‘ylaysiz?",
  estimateHint: "Sonni tanlang. Noto‘g‘ri taxmin degan narsa yo‘q.",
  progress: (i, n) => `Savol ${i}/${n}`,
  resultTitle: "Taxminingiz va natijangiz",
  guessed: "Taxmin",
  scored: "Natija",
  verdict: {
    over: (d) => `Taxmin natijadan ${d} ta javobga yuqori bo‘ldi.`,
    under: (d) => `Taxmin natijadan ${d} ta javobga past bo‘ldi.`,
    close: "Taxmin natijadan ko‘pi bilan bitta javobga farq qildi. Bu — o‘zini aniq baholash.",
  },
  why: "Bitta test siz haqingizda kam narsa aytadi: effekt katta guruhlarning o‘rtacha ko‘rsatkichini tasvirlaydi, o‘nta savol esa taxminiy o‘lchov. Foydali odat — ishonch hissini natija bilan solishtirib turish.",
  review: "Javoblar",
  yourAnswer: "Sizning javobingiz",
  correct: "to‘g‘ri",
  again: "Yana urinish",
  privacy: "Javoblaringiz hech qayerga yuborilmaydi va saqlanmaydi.",
  questions: [
    { q: "Daftar va qalam birgalikda 1 100 so‘m turadi. Daftar qalamdan 1 000 so‘m qimmat. Qalam necha so‘m?", options: ["100 so‘m", "50 so‘m", "1 000 so‘m", "150 so‘m"], answer: 1 },
    { q: "5 ta printer 5 varaqni 5 daqiqada chop etadi. 100 ta printer 100 varaqni necha daqiqada chop etadi?", options: ["100 daqiqa", "20 daqiqa", "5 daqiqa", "1 daqiqa"], answer: 2 },
    { q: "Ko‘ldagi suvo‘tlar har kuni ikki baravar ko‘payadi. 48-kuni ular butun ko‘lni qoplaydi. Ko‘lning yarmini qaysi kuni qoplagan edi?", options: ["24-kuni", "47-kuni", "36-kuni", "46-kuni"], answer: 1 },
    { q: "Quyoshga eng yaqin sayyora qaysi?", options: ["Venera", "Mars", "Merkuriy", "Yer"], answer: 2 },
    { q: "«Barcha atirgullar — gul. Ba’zi gullar tez so‘liydi. Demak, ba’zi atirgullar tez so‘liydi.» Bu xulosa asoslardan kelib chiqadimi?", options: ["Ha, albatta", "Yo‘q, kelib chiqmaydi", "Faqat yozda", "Ha, atirgul ko‘p bo‘lsa"], answer: 1 },
    { q: "Keyingi son qaysi: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Malikaning onasining to‘rtta farzandi bor: Bahor, Yoz va Kuz. To‘rtinchisining ismi nima?", options: ["Qish", "Malika", "Fasl", "Bilib bo‘lmaydi"], answer: 1 },
    { q: "Soat 3:15 ni ko‘rsatyapti. Soat va minut millari orasidagi burchak necha gradus?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Odil tanga ketma-ket besh marta «gerb» tushdi. Keyingi tashlashda yana «gerb» tushish ehtimoli qancha?", options: ["50% dan kam", "Roppa-rosa 50%", "50% dan ko‘p", "Taxminan 3%"], answer: 1 },
    { q: "Yorug‘lik yili nimaning o‘lchov birligi?", options: ["vaqt", "masofa", "tezlik", "yorqinlik"], answer: 1 },
  ],
};

const KK: Strings = {
  title: "Көріп көріңіз: алдымен нәтижеңізді болжаңыз",
  intro: "Логика мен жалпы білімге арналған он қысқа сұрақ. Бастамас бұрын қаншасына дұрыс жауап беретініңізді болжаңыз. Соңында болжам мен нәтиженің айырмасын көресіз.",
  start: "Бастау",
  estimateQ: "Сіздіңше, 10 сұрақтың қаншасына дұрыс жауап бересіз?",
  estimateHint: "Санды таңдаңыз. Қате болжам болмайды.",
  progress: (i, n) => `${n} сұрақтың ${i}-сі`,
  resultTitle: "Болжамыңыз бен нәтижеңіз",
  guessed: "Болжам",
  scored: "Нәтиже",
  verdict: {
    over: (d) => `Болжамыңыз нәтижеден ${d} жауапқа жоғары болды.`,
    under: (d) => `Болжамыңыз нәтижеден ${d} жауапқа төмен болды.`,
    close: "Болжам нәтижеден ең көп дегенде бір жауапқа ғана өзгеше болды. Бұл — дәл өзіндік баға.",
  },
  why: "Бір тест сіз туралы аз айтады: эффект көп адамның орташа көрсеткішін сипаттайды, ал он сұрақ — дөрекі өлшеу. Сенімділік сезімін нәтижемен салыстырып отыру — пайдалы әдет.",
  review: "Жауаптар",
  yourAnswer: "Сіздің жауабыңыз",
  correct: "дұрыс",
  again: "Қайтадан",
  privacy: "Жауаптарыңыз ешқайда жіберілмейді және сақталмайды.",
  questions: [
    { q: "Дәптер мен қалам бірге 1 100 теңге тұрады. Дәптер қаламнан 1 000 теңгеге қымбат. Қалам қанша тұрады?", options: ["100 теңге", "50 теңге", "1 000 теңге", "150 теңге"], answer: 1 },
    { q: "5 принтер 5 бетті 5 минутта басып шығарады. 100 принтер 100 бетті қанша уақытта басып шығарады?", options: ["100 минут", "20 минут", "5 минут", "1 минут"], answer: 2 },
    { q: "Көлдегі балдырлар күн сайын екі есе көбейеді. 48-күні олар бүкіл көлді жабады. Көлдің жартысын қашан жапқан?", options: ["24-күні", "47-күні", "36-күні", "46-күні"], answer: 1 },
    { q: "Күнге ең жақын планета қайсы?", options: ["Шолпан", "Марс", "Меркурий", "Жер"], answer: 2 },
    { q: "«Барлық раушандар — гүлдер. Кейбір гүлдер тез солады. Демек, кейбір раушандар тез солады.» Қорытынды алғышарттардан шыға ма?", options: ["Иә, міндетті түрде", "Жоқ, шықпайды", "Тек жазда", "Иә, раушан көп болса"], answer: 1 },
    { q: "Келесі сан қайсы: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Әйгерімнің анасының төрт баласы бар: Көктем, Жаз және Күз. Төртіншісінің аты кім?", options: ["Қыс", "Әйгерім", "Маусым", "Білу мүмкін емес"], answer: 1 },
    { q: "Сағат 3:15-ті көрсетіп тұр. Кіші және үлкен тілдің арасындағы бұрыш қандай?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Әділ тиын қатарынан бес рет елтаңба жағымен түсті. Келесі лақтыруда елтаңба түсу ықтималдығы қандай?", options: ["50 %-дан аз", "Дәл 50 %", "50 %-дан көп", "Шамамен 3 %"], answer: 1 },
    { q: "Жарық жылы — … өлшем бірлігі.", options: ["уақыттың", "қашықтықтың", "жылдамдықтың", "жарықтықтың"], answer: 1 },
  ],
};

// 繁體中文（zh.brainura.app，2026-12-17）：價格用新臺幣，名字用中文
const ZH: Strings = {
  title: "自己試試看：先猜你的分數",
  intro: "十題邏輯和常識的小題目。開始前，先預測你會答對幾題。最後你會看到預測和實際分數的差距。",
  start: "開始",
  estimateQ: "10 題中，你覺得自己會答對幾題？",
  estimateHint: "選一個數字，沒有猜錯這回事。",
  progress: (i, n) => `第 ${i} 題，共 ${n} 題`,
  resultTitle: "你的預測與實際分數",
  guessed: "你猜",
  scored: "你答對",
  verdict: {
    over: (d) => `你高估了自己 ${d} 題。`,
    under: (d) => `你低估了自己 ${d} 題。`,
    close: "你的預測和實際分數相差不到一題，自我評估相當準。",
  },
  why: "一次小測驗說明不了太多：這個效應描述的是很多人的平均，十題的量測誤差也很大。有用的是養成習慣：把「有把握」的感覺拿去和結果對照。",
  review: "解答",
  yourAnswer: "你的答案",
  correct: "正確答案",
  again: "再做一次",
  privacy: "你的答案不會被傳送或儲存。",
  questions: [
    { q: "筆記本加一支筆共 110 元，筆記本比筆貴 100 元。筆多少錢？", options: ["10 元", "5 元", "1 元", "15 元"], answer: 1 },
    { q: "5 台印表機 5 分鐘印 5 頁。100 台印表機印 100 頁要幾分鐘？", options: ["100 分鐘", "20 分鐘", "5 分鐘", "1 分鐘"], answer: 2 },
    { q: "池塘裡的藻類每天面積加倍，第 48 天蓋滿整個池塘。哪一天蓋住一半？", options: ["第 24 天", "第 47 天", "第 36 天", "第 46 天"], answer: 1 },
    { q: "離太陽最近的行星是哪一顆？", options: ["金星", "火星", "水星", "地球"], answer: 2 },
    { q: "「所有玫瑰都是花。有些花很快就會凋謝。所以有些玫瑰很快就會凋謝。」這個結論成立嗎？", options: ["成立，一定為真", "不成立，推不出來", "只有夏天成立", "玫瑰很多時成立"], answer: 1 },
    { q: "下一個數字是什麼：2、6、12、20、30、…？", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "小美的媽媽有四個孩子：春天、夏天、秋天。第四個孩子叫什麼？", options: ["冬天", "小美", "季節", "無法得知"], answer: 1 },
    { q: "時鐘顯示 3:15，時針和分針的夾角是幾度？", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "一枚公正的硬幣連續擲出五次正面，下一次擲出正面的機率是？", options: ["低於 50%", "剛好 50%", "高於 50%", "約 3%"], answer: 1 },
    { q: "光年是什麼的單位？", options: ["時間", "距離", "速度", "亮度"], answer: 1 },
  ],
};

// 简体中文（zhs.brainura.app，2026-12-17）：价格用元，名字用中文
const ZHS: Strings = {
  title: "自己试试：先猜你的分数",
  intro: "十道逻辑和常识小题。开始前，先预测你会答对几道。最后你会看到预测和实际分数的差距。",
  start: "开始",
  estimateQ: "10 道题中，你觉得自己能答对几道？",
  estimateHint: "选一个数字，没有猜错这一说。",
  progress: (i, n) => `第 ${i} 题，共 ${n} 题`,
  resultTitle: "你的预测与实际分数",
  guessed: "你猜",
  scored: "你答对",
  verdict: {
    over: (d) => `你高估了自己 ${d} 道题。`,
    under: (d) => `你低估了自己 ${d} 道题。`,
    close: "你的预测和实际分数相差不到一道题，自我评估相当准。",
  },
  why: "一次小测验说明不了太多：这个效应描述的是很多人的平均水平，十道题的测量误差也很大。有用的是养成习惯：把“有把握”的感觉拿去和结果对照。",
  review: "答案",
  yourAnswer: "你的答案",
  correct: "正确答案",
  again: "再做一次",
  privacy: "你的答案不会被发送或保存。",
  questions: [
    { q: "笔记本加一支笔共 11 元，笔记本比笔贵 10 元。笔多少钱？", options: ["1 元", "5 角", "1 角", "1.5 元"], answer: 1 },
    { q: "5 台打印机 5 分钟打印 5 页。100 台打印机打印 100 页要几分钟？", options: ["100 分钟", "20 分钟", "5 分钟", "1 分钟"], answer: 2 },
    { q: "池塘里的藻类每天面积翻倍，第 48 天盖满整个池塘。哪一天盖住一半？", options: ["第 24 天", "第 47 天", "第 36 天", "第 46 天"], answer: 1 },
    { q: "离太阳最近的行星是哪一颗？", options: ["金星", "火星", "水星", "地球"], answer: 2 },
    { q: "“所有玫瑰都是花。有些花很快就会凋谢。所以有些玫瑰很快就会凋谢。”这个结论成立吗？", options: ["成立，一定为真", "不成立，推不出来", "只有夏天成立", "玫瑰多时成立"], answer: 1 },
    { q: "下一个数字是什么：2、6、12、20、30、…？", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "小明的妈妈有四个孩子：春天、夏天、秋天。第四个孩子叫什么？", options: ["冬天", "小明", "季节", "无法得知"], answer: 1 },
    { q: "时钟显示 3:15，时针和分针的夹角是多少度？", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "一枚均匀的硬币连续五次正面朝上，下一次正面朝上的概率是？", options: ["低于 50%", "正好 50%", "高于 50%", "约 3%"], answer: 1 },
    { q: "光年是什么的单位？", options: ["时间", "距离", "速度", "亮度"], answer: 1 },
  ],
};

const IS_ONE = (n: number) => n % 10 === 1 && n % 100 !== 11;
const IS: Strings = {
  title: "Sjálfsmat: giskaðu fyrst á niðurstöðuna",
  intro: "Tíu stuttar spurningar um rökhugsun og almenna þekkingu. Áður en þú byrjar skaltu giska á hversu mörgum þú svarar rétt. Í lokin sérðu muninn á giskinu og niðurstöðunni.",
  start: "Byrja",
  estimateQ: "Hversu mörgum af 10 spurningum heldurðu að þú svarir rétt?",
  estimateHint: "Veldu tölu. Ekkert gisk er rangt.",
  progress: (i, n) => `Spurning ${i} af ${n}`,
  resultTitle: "Giskið þitt og niðurstaðan",
  guessed: "Gisk",
  scored: "Niðurstaða",
  verdict: {
    over: (d) => `Giskið þitt var ${d} ${IS_ONE(d) ? "svari" : "svörum"} hærra en niðurstaðan.`,
    under: (d) => `Giskið þitt var ${d} ${IS_ONE(d) ? "svari" : "svörum"} lægra en niðurstaðan.`,
    close: "Giskið var í mesta lagi einu svari frá niðurstöðunni. Það er nákvæmt sjálfsmat.",
  },
  why: "Ein spurningakeppni segir lítið um þig: áhrifin lýsa meðaltali margra og tíu spurningar eru gróf mæling. Það sem gagnast er vaninn að bera tilfinninguna um öryggi saman við niðurstöðu.",
  review: "Svör",
  yourAnswer: "Svarið þitt",
  correct: "rétt",
  again: "Reyna aftur",
  privacy: "Svörin þín eru hvorki send neitt né vistuð.",
  questions: [
    { q: "Stílabók og penni kosta samtals 110 krónur. Stílabókin kostar 100 krónum meira en penninn. Hvað kostar penninn?", options: ["10 krónur", "5 krónur", "1 krónu", "15 krónur"], answer: 1 },
    { q: "5 prentarar prenta 5 síður á 5 mínútum. Hve langan tíma tekur það 100 prentara að prenta 100 síður?", options: ["100 mínútur", "20 mínútur", "5 mínútur", "1 mínútu"], answer: 2 },
    { q: "Þörungar í tjörn tvöfaldast á hverjum degi. Á degi 48 þekja þeir alla tjörnina. Á hvaða degi þöktu þeir helminginn?", options: ["Degi 24", "Degi 47", "Degi 36", "Degi 46"], answer: 1 },
    { q: "Hvaða reikistjarna er næst sólinni?", options: ["Venus", "Mars", "Merkúríus", "Jörðin"], answer: 2 },
    { q: "„Allar rósir eru blóm. Sum blóm visna fljótt. Þess vegna visna sumar rósir fljótt.“ Leiðir niðurstaðan af forsendunum?", options: ["Já, hún hlýtur að vera sönn", "Nei, hún leiðir ekki af þeim", "Bara á sumrin", "Já, ef rósirnar eru margar"], answer: 1 },
    { q: "Hvaða tala kemur næst: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Móðir Önnu á fjögur börn: Vor, Sumar og Haust. Hvað heitir fjórða barnið?", options: ["Vetur", "Anna", "Árstíð", "Það er ekki hægt að vita"], answer: 1 },
    { q: "Klukkan er 3:15. Hve stórt er hornið milli klukkustundavísisins og mínútuvísisins?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Óhlutdrægur peningur hefur lent fimm sinnum í röð á sömu hlið. Hverjar eru líkurnar á að hann lendi aftur á henni næst?", options: ["Undir 50%", "Nákvæmlega 50%", "Yfir 50%", "Um 3%"], answer: 1 },
    { q: "Ljósár er eining fyrir…", options: ["tíma", "fjarlægð", "hraða", "birtustig"], answer: 1 },
  ],
};

const HY: Strings = {
  title: "Ստուգեք ինքներդ ձեզ. նախ գնահատեք ձեր արդյունքը",
  intro: "Տրամաբանության և ընդհանուր գիտելիքների տասը կարճ հարց։ Սկսելուց առաջ գնահատեք, թե քանիսին կպատասխանեք ճիշտ։ Վերջում կտեսնեք ձեր գնահատման և արդյունքի տարբերությունը։",
  start: "Սկսել",
  estimateQ: "Ձեր կարծիքով՝ 10 հարցից քանիսին կպատասխանեք ճիշտ",
  estimateHint: "Ընտրեք թիվ։ Սխալ գնահատում չկա։",
  progress: (i, n) => `Հարց ${i} / ${n}`,
  resultTitle: "Ձեր գնահատումը և արդյունքը",
  guessed: "Գնահատում",
  scored: "Արդյունք",
  verdict: {
    over: (d) => `Ձեր գնահատումը արդյունքից ${d} պատասխանով ավել էր։`,
    under: (d) => `Ձեր գնահատումը արդյունքից ${d} պատասխանով պակաս էր։`,
    close: "Ձեր գնահատումը արդյունքից տարբերվեց առավելագույնը մեկ պատասխանով։ Սա ճշգրիտ ինքնագնահատում է։",
  },
  why: "Մեկ թեստը ձեր մասին քիչ բան է ասում. էֆեկտը նկարագրում է շատ մարդկանց միջինը, իսկ տասը հարցը կոպիտ չափում է։ Օգտակարը վստահության զգացումն արդյունքի հետ համեմատելու սովորությունն է։",
  review: "Պատասխաններ",
  yourAnswer: "Ձեր պատասխանը",
  correct: "ճիշտ",
  again: "Փորձել նորից",
  privacy: "Ձեր պատասխանները ոչ մի տեղ չեն ուղարկվում և չեն պահվում։",
  questions: [
    { q: "Տետրն ու գրիչը միասին արժեն 1100 դրամ։ Տետրը գրիչից 1000 դրամով թանկ է։ Որքա՞ն արժե գրիչը", options: ["100 դրամ", "50 դրամ", "10 դրամ", "150 դրամ"], answer: 1 },
    { q: "5 տպիչը 5 էջ տպում է 5 րոպեում։ Քանի՞ րոպեում 100 տպիչը կտպի 100 էջ", options: ["100 րոպե", "20 րոպե", "5 րոպե", "1 րոպե"], answer: 2 },
    { q: "Լճի ջրիմուռներն ամեն օր կրկնապատկվում են։ 48-րդ օրը ծածկում են ամբողջ լիճը։ Ո՞ր օրն էին ծածկել լճի կեսը", options: ["24-րդ օրը", "47-րդ օրը", "36-րդ օրը", "46-րդ օրը"], answer: 1 },
    { q: "Ո՞ր մոլորակն է ամենամոտ Արեգակին", options: ["Վեներա", "Մարս", "Մերկուրի", "Երկիր"], answer: 2 },
    { q: "«Բոլոր վարդերը ծաղիկներ են։ Որոշ ծաղիկներ արագ են թառամում։ Ուրեմն որոշ վարդեր արագ են թառամում»։ Բխո՞ւմ է արդյոք այս եզրակացությունը նախադրյալներից", options: ["Այո, անպայման ճիշտ է", "Ոչ, չի բխում", "Միայն ամռանը", "Այո, եթե վարդերը շատ են"], answer: 1 },
    { q: "Ո՞ր թիվն է հաջորդը շարքում՝ 2, 6, 12, 20, 30, …", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Անիի մայրը չորս երեխա ունի՝ Գարուն, Ամառ և Աշուն։ Ինչպե՞ս է չորրորդի անունը", options: ["Ձմեռ", "Անի", "Եղանակ", "Հայտնի չէ"], answer: 1 },
    { q: "Ժամը 3:15 է։ Քանի՞ աստիճան է ժամացույցի ժամի և րոպեի սլաքների միջև", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Ճիշտ մետաղադրամը հինգ անգամ անընդմեջ ընկել է գիր կողմով։ Ո՞րն է հաջորդ նետման ժամանակ գիր ընկնելու հավանականությունը", options: ["50%-ից պակաս", "Ճիշտ 50%", "50%-ից ավելի", "Մոտ 3%"], answer: 1 },
    { q: "Լուսատարին ինչի՞ միավոր է", options: ["ժամանակի", "հեռավորության", "արագության", "պայծառության"], answer: 1 },
  ],
};

const KA: Strings = {
  title: "შეამოწმეთ თავი: ჯერ შეაფასეთ თქვენი შედეგი",
  intro: "ათი მოკლე კითხვა ლოგიკასა და ზოგად ცოდნაზე. დაწყებამდე შეაფასეთ, რამდენს უპასუხებთ სწორად. ბოლოს დაინახავთ სხვაობას თქვენს შეფასებასა და შედეგს შორის.",
  start: "დაწყება",
  estimateQ: "როგორ ფიქრობთ, 10 კითხვიდან რამდენს უპასუხებთ სწორად?",
  estimateHint: "აირჩიეთ რიცხვი. არასწორი შეფასება არ არსებობს.",
  progress: (i, n) => `კითხვა ${i} / ${n}`,
  resultTitle: "თქვენი შეფასება და შედეგი",
  guessed: "შეფასება",
  scored: "შედეგი",
  verdict: {
    over: (d) => `თქვენი შეფასება შედეგზე ${d} პასუხით მეტი იყო.`,
    under: (d) => `თქვენი შეფასება შედეგზე ${d} პასუხით ნაკლები იყო.`,
    close: "თქვენი შეფასება შედეგს მაქსიმუმ ერთი პასუხით გასცდა. ეს ზუსტი თვითშეფასებაა.",
  },
  why: "ერთი ტესტი თქვენზე ცოტას ამბობს: ეფექტი ბევრი ადამიანის საშუალოს აღწერს, ათი კითხვა კი უხეში საზომია. სასარგებლოა ჩვევა — თავდაჯერების შეგრძნება შედეგს შეადაროთ.",
  review: "პასუხები",
  yourAnswer: "თქვენი პასუხი",
  correct: "სწორი",
  again: "თავიდან ცდა",
  privacy: "თქვენი პასუხები არსად იგზავნება და არ ინახება.",
  questions: [
    { q: "რვეული და კალამი ერთად 1 ლარი და 10 თეთრი ღირს. რვეული კალამზე 1 ლარით ძვირია. რა ღირს კალამი?", options: ["10 თეთრი", "5 თეთრი", "1 თეთრი", "15 თეთრი"], answer: 1 },
    { q: "5 პრინტერი 5 გვერდს 5 წუთში ბეჭდავს. რამდენ წუთში დაბეჭდავს 100 პრინტერი 100 გვერდს?", options: ["100 წუთში", "20 წუთში", "5 წუთში", "1 წუთში"], answer: 2 },
    { q: "ტბაში წყალმცენარეები ყოველდღე ორმაგდება. 48-ე დღეს მთელ ტბას ფარავს. რომელ დღეს ფარავდა ტბის ნახევარს?", options: ["24-ე დღეს", "47-ე დღეს", "36-ე დღეს", "46-ე დღეს"], answer: 1 },
    { q: "რომელი პლანეტაა მზესთან ყველაზე ახლოს?", options: ["ვენერა", "მარსი", "მერკური", "დედამიწა"], answer: 2 },
    { q: "„ყველა ვარდი ყვავილია. ზოგი ყვავილი სწრაფად ჭკნება. მაშასადამე, ზოგი ვარდი სწრაფად ჭკნება“. გამომდინარეობს თუ არა ეს დასკვნა წანამძღვრებიდან?", options: ["დიახ, აუცილებლად მართალია", "არა, არ გამომდინარეობს", "მხოლოდ ზაფხულში", "დიახ, თუ ბევრი ვარდია"], answer: 1 },
    { q: "რომელი რიცხვია შემდეგი მწკრივში: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "ნინოს დედას ოთხი შვილი ჰყავს: გაზაფხული, ზაფხული და შემოდგომა. რა ჰქვია მეოთხეს?", options: ["ზამთარი", "ნინო", "სეზონი", "უცნობია"], answer: 1 },
    { q: "საათი 3:15-ს აჩვენებს. რამდენი გრადუსია საათისა და წუთის ისრებს შორის?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "სამართლიანი მონეტა ზედიზედ ხუთჯერ საფასურით დაეცა. რა არის ალბათობა, რომ შემდეგ აგდებაზე ისევ საფასური მოვა?", options: ["50%-ზე ნაკლები", "ზუსტად 50%", "50%-ზე მეტი", "დაახლოებით 3%"], answer: 1 },
    { q: "სინათლის წელიწადი რისი ერთეულია?", options: ["დროის", "მანძილის", "სიჩქარის", "სიკაშკაშის"], answer: 1 },
  ],
};

const SW: Strings = {
  title: "Jipime: kwanza kadiria matokeo yako",
  intro: "Maswali kumi mafupi ya mantiki na maarifa ya jumla. Kabla ya kuanza, kadiria utajibu mangapi kwa usahihi. Mwishoni utaona tofauti kati ya makadirio yako na matokeo.",
  start: "Anza",
  estimateQ: "Unadhani utajibu maswali mangapi kati ya 10 kwa usahihi?",
  estimateHint: "Chagua namba. Hakuna makadirio yasiyo sahihi.",
  progress: (i, n) => `Swali ${i} / ${n}`,
  resultTitle: "Makadirio yako na matokeo",
  guessed: "Makadirio",
  scored: "Matokeo",
  verdict: {
    over: (d) => `Makadirio yako yalizidi matokeo kwa majibu ${d}.`,
    under: (d) => `Makadirio yako yalikuwa chini ya matokeo kwa majibu ${d}.`,
    close: "Makadirio yako yalitofautiana na matokeo kwa jibu moja tu zaidi. Huo ni ujitathmini sahihi.",
  },
  why: "Jaribio moja linasema kidogo kukuhusu: athari hii inaeleza wastani wa watu wengi, na maswali kumi ni kipimo cha jumla tu. Kinachofaa ni tabia ya kulinganisha hisia ya kujiamini na matokeo.",
  review: "Majibu",
  yourAnswer: "Jibu lako",
  correct: "sahihi",
  again: "Jaribu tena",
  privacy: "Majibu yako hayatumwi popote na hayahifadhiwi.",
  questions: [
    { q: "Daftari na kalamu kwa pamoja ni shilingi 1,100. Daftari ni ghali kuliko kalamu kwa shilingi 1,000. Kalamu ni shilingi ngapi?", options: ["Shilingi 100", "Shilingi 50", "Shilingi 10", "Shilingi 150"], answer: 1 },
    { q: "Printa 5 zinachapisha kurasa 5 kwa dakika 5. Printa 100 zitachapisha kurasa 100 kwa dakika ngapi?", options: ["Dakika 100", "Dakika 20", "Dakika 5", "Dakika 1"], answer: 2 },
    { q: "Mwani ziwani unaongezeka mara mbili kila siku. Siku ya 48 unafunika ziwa lote. Ulifunika nusu ya ziwa siku ya ngapi?", options: ["Siku ya 24", "Siku ya 47", "Siku ya 36", "Siku ya 46"], answer: 1 },
    { q: "Sayari ipi iko karibu zaidi na Jua?", options: ["Zuhura", "Mirihi", "Utaridi", "Dunia"], answer: 2 },
    { q: "«Waridi wote ni maua. Baadhi ya maua hunyauka haraka. Kwa hiyo baadhi ya waridi hunyauka haraka.» Je, hitimisho hili linatokana na dhana zilizotolewa?", options: ["Ndiyo, ni kweli lazima", "Hapana, halitokani nazo", "Wakati wa kiangazi tu", "Ndiyo, kama kuna waridi wengi"], answer: 1 },
    { q: "Namba ipi inafuata kwenye mfuatano: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Mama yake Amina ana watoto wanne: Masika, Kiangazi na Vuli. Wa nne anaitwa nani?", options: ["Kipupwe", "Amina", "Msimu", "Haijulikani"], answer: 1 },
    { q: "Saa inaonyesha 3:15. Pembe kati ya mshale wa saa na wa dakika ni nyuzi ngapi?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "Sarafu ya haki imeanguka upande wa maandishi mara tano mfululizo. Uwezekano wa kuanguka upande wa maandishi tena kwenye mrusho unaofuata ni upi?", options: ["Chini ya 50%", "50% kamili", "Zaidi ya 50%", "Takriban 3%"], answer: 1 },
    { q: "Mwaka wa nuru ni kipimo cha nini?", options: ["muda", "umbali", "kasi", "mwangaza"], answer: 1 },
  ],
};

const SQ: Strings = {
  title: "Provoni veten: fillimisht parashikoni rezultatin",
  intro: "Dhjetë pyetje të shkurtra logjike dhe kulture të përgjithshme. Para se të filloni, vlerësoni sa prej tyre do t'i përgjigjeni saktë. Në fund do të shihni sa larg ishte vlerësimi nga rezultati.",
  start: "Fillo",
  estimateQ: "Sipas jush, sa nga 10 pyetjet do t'i përgjigjeni saktë?",
  estimateHint: "Zgjidhni një numër. Nuk ka vlerësim të gabuar.",
  progress: (i, n) => `Pyetja ${i} / ${n}`,
  resultTitle: "Vlerësimi dhe rezultati juaj",
  guessed: "Vlerësimi",
  scored: "Rezultati",
  verdict: {
    over: (d) => `Vlerësimi ishte ${d} përgjigje mbi rezultatin.`,
    under: (d) => `Vlerësimi ishte ${d} përgjigje nën rezultatin.`,
    close: "Vlerësimi ndryshoi nga rezultati me jo më shumë se një përgjigje. Ky është vetëvlerësim i saktë.",
  },
  why: "Një test i vetëm thotë pak për ju: efekti përshkruan mesataren e shumë njerëzve, ndërsa dhjetë pyetje janë një matje e përafërt. E dobishme është zakoni për ta krahasuar ndjesinë e sigurisë me rezultatin.",
  review: "Përgjigjet",
  yourAnswer: "Përgjigja juaj",
  correct: "saktë",
  again: "Provo përsëri",
  privacy: "Përgjigjet tuaja nuk dërgohen dhe nuk ruhen askund.",
  questions: [
    { q: "Një fletore dhe një laps kushtojnë bashkë 110 lekë. Fletorja kushton 100 lekë më shumë se lapsi. Sa kushton lapsi?", options: ["10 lekë", "5 lekë", "1 lek", "15 lekë"], answer: 1 },
    { q: "5 printera shtypin 5 faqe në 5 minuta. Për sa minuta do të shtypin 100 printera 100 faqe?", options: ["100 minuta", "20 minuta", "5 minuta", "1 minutë"], answer: 2 },
    { q: "Algat në një liqen dyfishohen çdo ditë. Ditën e 48-të mbulojnë gjithë liqenin. Cilën ditë mbulonin gjysmën e liqenit?", options: ["Ditën e 24-t", "Ditën e 47-t", "Ditën e 36-t", "Ditën e 46-t"], answer: 1 },
    { q: "Cili planet është më afër Diellit?", options: ["Venusi", "Marsi", "Merkuri", "Toka"], answer: 2 },
    { q: "«Të gjitha trëndafilat janë lule. Disa lule vyshken shpejt. Pra, disa trëndafila vyshken shpejt.» A rrjedh ky përfundim nga premisat?", options: ["Po, patjetër", "Jo, nuk rrjedh", "Vetëm në verë", "Po, nëse ka shumë trëndafila"], answer: 1 },
    { q: "Cili numër vjen në varg: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Nëna e Arbës ka katër fëmijë: Pranverën, Verën dhe Vjeshtën. Si quhet i katërti?", options: ["Dimri", "Arba", "Stina", "Nuk dihet"], answer: 1 },
    { q: "Ora është 3:15. Sa gradë është këndi midis akrepit të orës dhe atij të minutave?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Një monedhë e drejtë ra pesë herë radhazi «stemë». Sa është gjasa që në hedhjen tjetër të bjerë «stemë»?", options: ["Më pak se 50%", "Saktësisht 50%", "Më shumë se 50%", "Rreth 3%"], answer: 1 },
    { q: "Viti i dritës është njësi e çfarë?", options: ["kohës", "distancës", "shpejtësisë", "ndriçimit"], answer: 1 },
  ],
};

const AF: Strings = {
  title: "Selfskatting: raai eers jou telling",
  intro: "Tien kort vrae oor logika en algemene kennis. Voordat jy begin, raai hoeveel jy reg sal hê. Aan die einde sien jy die verskil tussen jou skatting en jou telling.",
  start: "Begin",
  estimateQ: "Hoeveel van die 10 vrae dink jy sal jy reg antwoord?",
  estimateHint: "Kies 'n getal. Geen skatting is verkeerd nie.",
  progress: (i, n) => `Vraag ${i} van ${n}`,
  resultTitle: "Jou skatting en jou telling",
  guessed: "Skatting",
  scored: "Telling",
  verdict: {
    over: (d) => `Jou skatting was ${d} ${d === 1 ? "antwoord" : "antwoorde"} hoër as jou telling.`,
    under: (d) => `Jou skatting was ${d} ${d === 1 ? "antwoord" : "antwoorde"} laer as jou telling.`,
    close: "Jou skatting was hoogstens een antwoord van jou telling af. Dis 'n akkurate selfskatting.",
  },
  why: "Een vasvra sê min oor jou: die effek beskryf 'n gemiddelde van baie mense, en tien vrae is 'n growwe meting. Wat help, is die gewoonte om jou gevoel van sekerheid met 'n uitslag te vergelyk.",
  review: "Antwoorde",
  yourAnswer: "Jou antwoord",
  correct: "reg",
  again: "Probeer weer",
  privacy: "Jou antwoorde word nêrens heen gestuur of gestoor nie.",
  questions: [
    { q: "'n Notaboek en 'n pen kos saam R110. Die notaboek kos R100 meer as die pen. Hoeveel kos die pen?", options: ["R10", "R5", "R1", "R15"], answer: 1 },
    { q: "5 drukkers druk 5 bladsye in 5 minute. Hoe lank neem 100 drukkers om 100 bladsye te druk?", options: ["100 minute", "20 minute", "5 minute", "1 minuut"], answer: 2 },
    { q: "Alge in 'n dam verdubbel elke dag. Op dag 48 bedek hulle die hele dam. Op watter dag het hulle die helfte bedek?", options: ["Dag 24", "Dag 47", "Dag 36", "Dag 46"], answer: 1 },
    { q: "Watter planeet is die naaste aan die son?", options: ["Venus", "Mars", "Mercurius", "Die aarde"], answer: 2 },
    { q: "“Alle rose is blomme. Sommige blomme verwelk vinnig. Dus verwelk sommige rose vinnig.” Volg die gevolgtrekking uit die stellings?", options: ["Ja, dit moet waar wees", "Nee, dit volg nie", "Net in die somer", "Ja, as daar baie rose is"], answer: 1 },
    { q: "Watter getal kom volgende: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Anna se ma het vier kinders: Lente, Somer en Herfs. Wat is die vierde kind se naam?", options: ["Winter", "Anna", "Seisoen", "Dit kan 'n mens nie weet nie"], answer: 1 },
    { q: "Dis 3:15. Hoe groot is die hoek tussen die uurwyser en die minuutwyser?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "'n Eerlike muntstuk het vyf keer na mekaar op dieselfde kant geval. Wat is die kans dat dit volgende keer weer op daardie kant val?", options: ["Minder as 50%", "Presies 50%", "Meer as 50%", "Omtrent 3%"], answer: 1 },
    { q: "'n Ligjaar is 'n eenheid van…", options: ["tyd", "afstand", "spoed", "helderheid"], answer: 1 },
  ],
};
const GL: Strings = {
  title: "Próbao: primeiro estima o teu resultado",
  intro: "Dez preguntas curtas de lóxica e cultura xeral. Antes de comezar, estima cantas respostas correctas esperas. Ao final verás a diferenza entre a estimación e o resultado.",
  start: "Comezar",
  estimateQ: "Cantas respostas correctas de dez esperas?",
  estimateHint: "Escolle un número. Non hai estimacións incorrectas.",
  progress: (i, n) => `Pregunta ${i}/${n}`,
  resultTitle: "A túa estimación e o teu resultado",
  guessed: "Estimación",
  scored: "Resultado",
  verdict: {
    over: (d) => `A estimación supera o resultado: diferenza de ${d}.`,
    under: (d) => `A estimación é inferior ao resultado: diferenza de ${d}.`,
    close: "A estimación non se afasta do resultado máis dunha resposta. É unha autoavaliación precisa.",
  },
  why: "Un só test di pouco de ti: o efecto describe medias de grupos grandes, e dez preguntas son unha medida aproximada. O hábito útil é comparar a confianza co resultado.",
  review: "Respostas",
  yourAnswer: "A túa resposta",
  correct: "correcta",
  again: "Volver tentar",
  privacy: "As túas respostas non se envían a ningures nin se gardan.",
  questions: [
    { q: "Un caderno e un lapis custan 1,10 € en total. O caderno custa 1 € máis ca o lapis. Canto custa o lapis?", options: ["10 céntimos", "5 céntimos", "1 €", "15 céntimos"], answer: 1 },
    { q: "5 impresoras imprimen 5 follas en 5 minutos. Canto tardan 100 impresoras en imprimir 100 follas?", options: ["100 minutos", "20 minutos", "5 minutos", "1 minuto"], answer: 2 },
    { q: "As algas dun estanque duplícanse cada día. O día 48 cobren todo o estanque. Que día cubrían a metade?", options: ["O día 24", "O día 47", "O día 36", "O día 46"], answer: 1 },
    { q: "Que planeta é o máis próximo ao Sol?", options: ["Venus", "Marte", "Mercurio", "A Terra"], answer: 2 },
    { q: "«Todas as rosas son flores. Algunhas flores murchan axiña. Polo tanto, algunhas rosas murchan axiña.» A conclusión séguese das premisas?", options: ["Si, seguro", "Non, non se segue", "Só no verán", "Si, se hai moitas rosas"], answer: 1 },
    { q: "Que número vén despois: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "A nai de Ana ten catro fillas. Tres chámanse Alba, Mañá e Tarde. Como se chama a cuarta?", options: ["Noite", "Ana", "Aurora", "Non se pode saber"], answer: 1 },
    { q: "Un reloxo marca as 3:15. Que ángulo forman a agulla das horas e a dos minutos?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Unha moeda equilibrada saíu cara cinco veces seguidas. Que probabilidade hai de que a seguinte tirada tamén sexa cara?", options: ["Menos do 50 %", "Exactamente o 50 %", "Máis do 50 %", "Un 3 % aproximadamente"], answer: 1 },
    { q: "Un ano luz é unha unidade de …", options: ["tempo", "distancia", "velocidade", "brillo"], answer: 1 },
  ],
};

// Монгол: үнэ төгрөгөөр, зоосны «сүлд» тал.
const MN: Strings = {
  title: "Өөр дээрээ туршаад үзээрэй: эхлээд үр дүнгээ таамаглаарай",
  intro: "Логик ба ерөнхий мэдлэгийн арван богино асуулт. Эхлэхээсээ өмнө хэдэд нь зөв хариулахаа таамаглаарай. Төгсгөлд таамаг болон үр дүнгийн тань зөрүү гарна.",
  start: "Эхлэх",
  estimateQ: "Таны бодлоор 10 асуултын хэдэд нь зөв хариулах вэ?",
  estimateHint: "Тоо сонгоно уу. Буруу таамаг гэж байхгүй.",
  progress: (i, n) => `Асуулт ${i}/${n}`,
  resultTitle: "Таны таамаг ба үр дүн",
  guessed: "Таамаг",
  scored: "Үр дүн",
  verdict: {
    over: (d) => `Таны таамаг үр дүнгээс ${d} хариултаар илүү байлаа.`,
    under: (d) => `Таны таамаг үр дүнгээс ${d} хариултаар бага байлаа.`,
    close: "Таны таамаг үр дүнгээс ихдээ нэг хариултаар зөрлөө. Энэ бол оновчтой өөрийн үнэлгээ.",
  },
  why: "Нэг тест таны тухай бага зүйл хэлнэ: энэ нөлөө олон хүний дундаж үзүүлэлтийг дүрсэлдэг, харин арван асуулт бол бүдүүлэг хэмжүүр. Итгэлтэй байх мэдрэмжээ үр дүнтэй харьцуулж байх нь сайн зуршил.",
  review: "Хариултууд",
  yourAnswer: "Таны хариулт",
  correct: "зөв",
  again: "Дахин",
  privacy: "Таны хариултыг хаашаа ч илгээхгүй, хадгалахгүй.",
  questions: [
    { q: "Дэвтэр, үзэг хоёр нийлээд 1 100 төгрөг. Дэвтэр үзэгнээс 1 000 төгрөгөөр үнэтэй. Үзэг хэдэн төгрөг вэ?", options: ["100 төгрөг", "50 төгрөг", "1 000 төгрөг", "150 төгрөг"], answer: 1 },
    { q: "5 принтер 5 хуудсыг 5 минутад хэвлэдэг. 100 принтер 100 хуудсыг хэдэн минутад хэвлэх вэ?", options: ["100 минут", "20 минут", "5 минут", "1 минут"], answer: 2 },
    { q: "Нуурын замаг өдөр бүр хоёр дахин ихэсдэг. 48 дахь өдөр нуурыг бүрэн бүрхэнэ. Нуурын талыг хэзээ бүрхсэн бэ?", options: ["24 дэх өдөр", "47 дахь өдөр", "36 дахь өдөр", "46 дахь өдөр"], answer: 1 },
    { q: "Нарт хамгийн ойр гараг аль нь вэ?", options: ["Сугар", "Ангараг", "Буд", "Дэлхий"], answer: 2 },
    { q: "«Бүх сарнай бол цэцэг. Зарим цэцэг хурдан гандана. Тиймээс зарим сарнай хурдан гандана». Энэ дүгнэлт өгүүлбэрүүдээс гарах уу?", options: ["Тийм, заавал", "Үгүй, гарахгүй", "Зөвхөн зун", "Тийм, сарнай олон бол"], answer: 1 },
    { q: "Дараагийн тоо аль нь вэ: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Сараагийн ээж дөрвөн хүүхэдтэй: Хавар, Зун, Намар. Дөрөв дэх хүүхдийн нэр хэн бэ?", options: ["Өвөл", "Сараа", "Улирал", "Мэдэх боломжгүй"], answer: 1 },
    { q: "Цаг 3:15-ыг зааж байна. Бага, их зүүний хоорондох өнцөг хэд вэ?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Шударга зоос дараалан таван удаа сүлд талаараа буулаа. Дараагийн шидэлтэд сүлд буух магадлал хэд вэ?", options: ["50%-аас бага", "Яг 50%", "50%-аас их", "Ойролцоогоор 3%"], answer: 1 },
    { q: "Гэрлийн жил бол … хэмжих нэгж.", options: ["цаг хугацааг", "зайг", "хурдыг", "гэрэлтэлтийг"], answer: 1 },
  ],
};

const EU: Strings = {
  title: "Probatu: asmatu lehenik zure emaitza",
  intro: "Logikari eta kultura orokorrari buruzko hamar galdera labur. Hasi aurretik, esan zenbat asmatuko dituzula uste duzun. Amaieran, zure iragarpenaren eta emaitzaren arteko aldea ikusiko duzu.",
  start: "Hasi",
  estimateQ: "Hamar galderetatik zenbat asmatuko dituzula uste duzu?",
  estimateHint: "Aukeratu zenbaki bat. Ez dago iragarpen okerrik.",
  progress: (i, n) => `Galdera: ${i}/${n}`,
  resultTitle: "Zure iragarpena eta zure emaitza",
  guessed: "Iragarpena",
  scored: "Emaitza",
  verdict: {
    over: (d) => `Iragarpena emaitza baino handiagoa izan da. Aldea: ${d}.`,
    under: (d) => `Iragarpena emaitza baino txikiagoa izan da. Aldea: ${d}.`,
    close: "Iragarpenaren eta emaitzaren artean erantzun bateko aldea dago gehienez. Autoebaluazio zehatza da.",
  },
  why: "Test bakar batek gutxi dio zuri buruz: efektuak jende askoren batez bestekoa deskribatzen du, eta hamar galdera neurketa zakarra dira. Ohitura da baliagarria: ziurtasun-sentsazioa emaitzarekin alderatzea.",
  review: "Erantzunak",
  yourAnswer: "Zure erantzuna",
  correct: "zuzena",
  again: "Saiatu berriro",
  privacy: "Zure erantzunak ez dira inora bidaltzen, ezta gordetzen ere.",
  questions: [
    { q: "Koaderno batek eta arkatz batek 1,10 € balio dute guztira. Koadernoak arkatzak baino 1 € gehiago balio du. Zenbat balio du arkatzak?", options: ["10 zentimo", "5 zentimo", "1 €", "15 zentimo"], answer: 1 },
    { q: "5 inprimagailuk 5 orri inprimatzen dituzte 5 minututan. Zenbat denbora behar dute 100 inprimagailuk 100 orri inprimatzeko?", options: ["100 minutu", "20 minutu", "5 minutu", "minutu 1"], answer: 2 },
    { q: "Urmael bateko algak bikoiztu egiten dira egunero. 48. egunean urmael osoa estaltzen dute. Zein egunetan estaltzen zuten erdia?", options: ["24. egunean", "47. egunean", "36. egunean", "46. egunean"], answer: 1 },
    { q: "Zein planeta dago Eguzkitik hurbilen?", options: ["Artizarra", "Marte", "Merkurio", "Lurra"], answer: 2 },
    { q: "«Arrosa guztiak loreak dira. Lore batzuk azkar zimeltzen dira. Beraz, arrosa batzuk azkar zimeltzen dira». Ondorioa premisetatik dator?", options: ["Bai, ezinbestean", "Ez, ez dator", "Udan bakarrik", "Bai, arrosa asko badaude"], answer: 1 },
    { q: "Zein zenbaki dator hurrena: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Mirenen amak lau seme-alaba ditu. Hiruren izenak Udaberri, Uda eta Udazken dira. Zein da laugarrenaren izena?", options: ["Negu", "Miren", "Eguzki", "Ezin da jakin"], answer: 1 },
    { q: "Erlojuak 3:15 markatzen du. Zein angelu osatzen dute orduen eta minutuen orratzek?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Txanpon orekatu bat bost aldiz jarraian aurpegiz erori da. Zein da hurrengoan ere aurpegiz erortzeko probabilitatea?", options: ["% 50 baino txikiagoa", "% 50, hain zuzen", "% 50 baino handiagoa", "% 3 inguru"], answer: 1 },
    { q: "Argi-urtea zeren unitatea da?", options: ["denborarena", "distantziarena", "abiadurarena", "distirarena"], answer: 1 },
  ],
};

const SI: Strings = {
  title: "ඔබම අත්හදා බලන්න: පළමුව ඔබේ ලකුණු අනුමාන කරන්න",
  intro: "තර්කනය සහ සාමාන්‍ය දැනුම ගැන කෙටි ප්‍රශ්න දහයක්. ආරම්භ කිරීමට පෙර, කීයක් නිවැරදි වේදැයි අනුමාන කරන්න. අවසානයේ ඔබේ අනුමානය සහ සැබෑ ලකුණු අතර පරතරය පෙනේ.",
  start: "අරඹන්න",
  estimateQ: "ප්‍රශ්න 10න් කීයකට නිවැරදිව පිළිතුරු දිය හැකි යැයි ඔබ සිතනවාද?",
  estimateHint: "අංකයක් තෝරන්න. වැරදි අනුමානයක් නැත.",
  progress: (i, n) => `ප්‍රශ්නය ${i}/${n}`,
  resultTitle: "ඔබේ අනුමානය සහ ඔබේ ලකුණු",
  guessed: "අනුමානය",
  scored: "ලකුණු",
  verdict: {
    over: (d) => `අනුමානය සැබෑ ලකුණුවලට වඩා වැඩියි. පරතරය: ${d}.`,
    under: (d) => `අනුමානය සැබෑ ලකුණුවලට වඩා අඩුයි. පරතරය: ${d}.`,
    close: "අනුමානය සහ ලකුණු අතර වෙනස එක පිළිතුරකට වඩා වැඩි නැත. එය හොඳ ස්වයං තක්සේරුවකි.",
  },
  why: "එක් ප්‍රශ්නාවලියකින් ඔබ ගැන බොහෝ දේ කිව නොහැක: මෙම ආචරණය විස්තර කරන්නේ විශාල පිරිසක සාමාන්‍යය වන අතර, ප්‍රශ්න දහයක් යනු දළ මිනුමකි. ප්‍රයෝජනවත් දෙය වන්නේ විශ්වාසයේ හැඟීම සැබෑ ප්‍රතිඵලයක් සමඟ සසඳා බැලීමේ පුරුද්දයි.",
  review: "පිළිතුරු",
  yourAnswer: "ඔබේ පිළිතුර",
  correct: "නිවැරදියි",
  again: "නැවත කරන්න",
  privacy: "ඔබේ පිළිතුරු කිසිවෙකුට යවන්නේවත්, කොහේවත් සුරකින්නේවත් නැත.",
  questions: [
    { q: "අභ්‍යාස පොතක් සහ පෑනක් එකට රුපියල් 110යි. පොත පෑනට වඩා රුපියල් 100ක් මිල වැඩියි. පෑනේ මිල කීයද?", options: ["රුපියල් 10", "රුපියල් 5", "රුපියල් 1", "රුපියල් 15"], answer: 1 },
    { q: "මුද්‍රණ යන්ත්‍ර 5ක් මිනිත්තු 5කින් පිටු 5ක් මුද්‍රණය කරයි. පිටු 100ක් මුද්‍රණය කිරීමට යන්ත්‍ර 100කට කොපමණ වේලාවක් ගත වේද?", options: ["මිනිත්තු 100", "මිනිත්තු 20", "මිනිත්තු 5", "මිනිත්තු 1"], answer: 2 },
    { q: "පොකුණක ඇල්ගී තට්ටුව දිනපතා දෙගුණ වේ. 48 වන දින එය මුළු පොකුණම වසා ගනී. පොකුණෙන් අඩක් වැසී තිබුණේ කවර දිනයේද?", options: ["24 වන දින", "47 වන දින", "36 වන දින", "46 වන දින"], answer: 1 },
    { q: "සූර්යයාට ආසන්නතම ග්‍රහලෝකය කුමක්ද?", options: ["සිකුරු", "අඟහරු", "බුධ", "පෘථිවිය"], answer: 2 },
    { q: "“සියලු රෝස මල්, මල් වේ. සමහර මල් ඉක්මනින් මැලවේ. එබැවින් සමහර රෝස මල් ඉක්මනින් මැලවේ.” මෙම නිගමනය තර්කානුකූලද?", options: ["ඔව්, අනිවාර්යයෙන්ම සත්‍යයි", "නැත, එය තර්කානුකූල නොවේ", "ගිම්හානයේදී පමණයි", "ඔව්, රෝස මල් බොහෝ නම්"], answer: 1 },
    { q: "ඊළඟ සංඛ්‍යාව කුමක්ද: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "නිමාලිගේ අම්මාට දරුවන් හතර දෙනෙකි: උදානි, දහවලී, සන්ධ්‍යා. හතරවන දරුවාගේ නම කුමක්ද?", options: ["රාත්‍රී", "නිමාලි", "උදේනි", "දැනගත නොහැක"], answer: 1 },
    { q: "ඔරලෝසුවක වේලාව 3:15යි. පැය කටුව සහ මිනිත්තු කටුව අතර කෝණය කීයද?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "සාධාරණ කාසියක් පිට පිට පස් වතාවක් සිරස වැටී ඇත. ඊළඟ වතාවේ සිරස වැටීමේ සම්භාවිතාව කීයද?", options: ["50%ට අඩුයි", "හරියටම 50%", "50%ට වැඩියි", "3% පමණ"], answer: 1 },
    { q: "ආලෝක වර්ෂය යනු කුමක් මනින ඒකකයක්ද?", options: ["කාලය", "දුර", "වේගය", "දීප්තිය"], answer: 1 },
  ],
};

const AM: Strings = {
  title: "ራስን መገመት፦ ውጤትዎን አስቀድመው ይገምቱ",
  intro: "ስለ አመክንዮ እና ጠቅላላ እውቀት አሥር አጫጭር ጥያቄዎች። ከመጀመርዎ በፊት ስንቱን በትክክል እንደሚመልሱ ይገምቱ። በመጨረሻ በግምትዎ እና በውጤትዎ መካከል ያለውን ልዩነት ያያሉ።",
  start: "ይጀምሩ",
  estimateQ: "ከ10 ጥያቄዎች ስንቱን በትክክል የሚመልሱ ይመስልዎታል?",
  estimateHint: "አንድ ቁጥር ይምረጡ። የተሳሳተ ግምት የሚባል የለም።",
  progress: (i, n) => `ጥያቄ ${i} ከ${n}`,
  resultTitle: "ግምትዎ እና ውጤትዎ",
  guessed: "ግምት",
  scored: "ውጤት",
  verdict: {
    over: (d) => `ግምትዎ ከውጤትዎ በ${d} ይበልጣል።`,
    under: (d) => `ግምትዎ ከውጤትዎ በ${d} ያንሳል።`,
    close: "ግምትዎ ከውጤትዎ ጋር እኩል ነው ወይም በአንድ ብቻ ይለያል። ራስዎን በትክክል ገምተዋል።",
  },
  why: "አንድ አጭር ፈተና ስለ እርስዎ ብዙ አይናገርም፦ ተጽእኖው የብዙ ሰዎችን አማካይ የሚገልጽ ነው፣ አሥር ጥያቄም ግምታዊ መለኪያ ነው። የሚጠቅመው የእርግጠኝነት ስሜትን ከውጤት ጋር የማነጻጸር ልማድ ነው።",
  review: "መልሶች",
  yourAnswer: "የእርስዎ መልስ",
  correct: "ትክክለኛው",
  again: "እንደገና ይሞክሩ",
  privacy: "መልሶችዎ የትም አይላኩም፣ አይቀመጡምም።",
  questions: [
    { q: "ደብተር እና እስክሪብቶ በአንድ ላይ 110 ብር ያወጣሉ። ደብተሩ ከእስክሪብቶው በ100 ብር ይበልጣል። እስክሪብቶው ስንት ብር ነው?", options: ["10 ብር", "5 ብር", "1 ብር", "15 ብር"], answer: 1 },
    { q: "5 ማተሚያዎች 5 ገጾችን በ5 ደቂቃ ያትማሉ። 100 ማተሚያዎች 100 ገጾችን ለማተም ስንት ደቂቃ ይፈጅባቸዋል?", options: ["100 ደቂቃ", "20 ደቂቃ", "5 ደቂቃ", "1 ደቂቃ"], answer: 2 },
    { q: "በሐይቅ ላይ ያለ አረም በየቀኑ በእጥፍ ያድጋል። በ48ኛው ቀን ሐይቁን በሙሉ ይሸፍናል። ግማሹን የሸፈነው በስንተኛው ቀን ነው?", options: ["በ24ኛው ቀን", "በ47ኛው ቀን", "በ36ኛው ቀን", "በ46ኛው ቀን"], answer: 1 },
    { q: "ለፀሐይ በጣም ቅርብ የሆነችው ፕላኔት የትኛዋ ናት?", options: ["ቬነስ", "ማርስ", "ሜርኩሪ", "ምድር"], answer: 2 },
    { q: "«ጽጌረዳዎች ሁሉ አበቦች ናቸው። አንዳንድ አበቦች ቶሎ ይጠወልጋሉ። ስለዚህ አንዳንድ ጽጌረዳዎች ቶሎ ይጠወልጋሉ።» መደምደሚያው ከተሰጡት ሐሳቦች ይከተላል?", options: ["አዎ፣ የግድ እውነት ነው", "አይ፣ አይከተልም", "በበጋ ብቻ", "አዎ፣ ብዙ ጽጌረዳዎች ካሉ"], answer: 1 },
    { q: "ቀጣዩ ቁጥር የትኛው ነው፦ 2፣ 6፣ 12፣ 20፣ 30፣ …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "የሰላም እናት አራት ልጆች አሏት፤ ሦስቱ ጠዋት፣ ቀትር እና ምሽት ይባላሉ። የአራተኛዋ ልጅ ስም ማን ነው?", options: ["ሌሊት", "ሰላም", "ቀን", "ማወቅ አይቻልም"], answer: 1 },
    { q: "የግድግዳ ሰዓት ትንሹ ቆጣሪ 3ን ጥቂት አልፏል፣ ትልቁ ቆጣሪ በትክክል 3 ላይ ነው (3:15)። በሁለቱ ቆጣሪዎች መካከል ያለው ማዕዘን ስንት ነው?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "ትክክለኛ ሳንቲም በተከታታይ አምስት ጊዜ በአንድ ዓይነት ገጽ ወደቀ። በሚቀጥለው ጊዜ በዚያው ገጽ የመውደቅ ዕድሉ ስንት ነው?", options: ["ከ50% በታች", "በትክክል 50%", "ከ50% በላይ", "3% ገደማ"], answer: 1 },
    { q: "የብርሃን ዓመት የምን መለኪያ ነው?", options: ["የጊዜ", "የርቀት", "የፍጥነት", "የብሩህነት"], answer: 1 },
  ],
};

const ZU: Strings = {
  title: "Zihlole: qala uqagele amaphuzu akho",
  intro: "Imibuzo eyishumi emifushane yokucabanga nolwazi olujwayelekile. Ngaphambi kokuqala, qagela ukuthi uzophendula emingaki kahle. Ekugcineni uzobona umehluko phakathi kwalokho okuqagelile namaphuzu akho.",
  start: "Qala",
  estimateQ: "Ucabanga ukuthi uzophendula imibuzo emingaki kwengu-10 kahle?",
  estimateHint: "Khetha inombolo. Akukho ukuqagela okungalungile.",
  progress: (i, n) => `Umbuzo ${i} / ${n}`,
  resultTitle: "Okuqagelile namaphuzu akho",
  guessed: "Okuqagelile",
  scored: "Amaphuzu akho",
  verdict: {
    over: (d) => `Uzibeke phezulu kunamaphuzu akho. Umehluko: ${d}.`,
    under: (d) => `Uzibeke phansi kunamaphuzu akho. Umehluko: ${d}.`,
    close: "Okuqagelile kwehluke kumaphuzu akho ngempendulo eyodwa noma ngaphansi. Lokho ukuzihlola okunembile.",
  },
  why: "Uvivinyo olulodwa lusho okuncane ngawe: lo mphumela uchaza isilinganiso sabantu abaningi, futhi imibuzo eyishumi iyisilinganiso esingaqondile. Okuwusizo wumkhuba wokuqhathanisa umuzwa wokuzethemba nomphumela wangempela.",
  review: "Izimpendulo",
  yourAnswer: "impendulo yakho",
  correct: "kulungile",
  again: "Zama futhi",
  privacy: "Izimpendulo zakho azithunyelwa ndawo futhi azilondolozwa.",
  questions: [
    { q: "Incwadi yokubhalela nepeni kubiza u-R110 kukonke. Incwadi yokubhalela ibiza ngaphezu kwepeni ngo-R100. Ipeni libiza malini?", options: ["R10", "R5", "R1", "R15"], answer: 1 },
    { q: "Amaphrinta angu-5 aphrinta amakhasi angu-5 ngemizuzu engu-5. Amaphrinta angu-100 angaphrinta amakhasi angu-100 ngesikhathi esingakanani?", options: ["Imizuzu engu-100", "Imizuzu engu-20", "Imizuzu engu-5", "Umzuzu owodwa"], answer: 2 },
    { q: "Ulwelwe lwasemanzini echibini luphindeka kabili usuku ngalunye. Ngosuku lwama-48 lumboza ichibi lonke. Beluyimboze nini ingxenye yechibi?", options: ["Ngosuku lwama-24", "Ngosuku lwama-47", "Ngosuku lwama-36", "Ngosuku lwama-46"], answer: 1 },
    { q: "Iyiphi iplanethi eseduze kakhulu neLanga?", options: ["I-Venus", "I-Mars", "I-Mercury", "Umhlaba"], answer: 2 },
    { q: "“Wonke ama-rose ayizimbali. Ezinye izimbali zibuna ngokushesha. Ngakho amanye ama-rose abuna ngokushesha.” Ingabe lesi siphetho silandela kulokho okushiwo?", options: ["Yebo, kuyiqiniso nakanjani", "Cha, asilandeli", "Ehlobo kuphela", "Yebo, uma emaningi ama-rose"], answer: 1 },
    { q: "Iyiphi inombolo elandelayo: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "Umama kaNomsa unezingane ezine: uNtwasahlobo, uHlobo noKwindla. Ubani igama lengane yesine?", options: ["uBusika", "uNomsa", "uNkathi", "Akwaziwa"], answer: 1 },
    { q: "Iwashi likhombisa u-3:15. Mangaki ama-degree phakathi kosiba lwehora nolwemizuzu?", options: ["0°", "7.5°", "15°", "30°"], answer: 1 },
    { q: "Uhlamvu lwemali olungenaqili luwe kahlanu kulandelana luveze ikhanda. Lingakanani ithuba lokuthi luphinde luveze ikhanda uma luphonswa futhi?", options: ["Ngaphansi kuka-50%", "U-50% ncamashi", "Ngaphezu kuka-50%", "Cishe u-3%"], answer: 1 },
    { q: "Unyaka wokukhanya (light-year) ukala ini?", options: ["isikhathi", "ibanga", "isivinini", "ukukhanya"], answer: 1 },
  ],
};

// ລາວ (27.12.2026): цены в кипах (11.000 / 10.000 → 500); дети — времена года, как в th.
const LO: Strings = {
  title: "ລອງກັບຕົນເອງ: ເດົາຄະແນນຂອງທ່ານກ່ອນ",
  intro: "ຄຳຖາມສັ້ນໆສິບຂໍ້ເລື່ອງເຫດຜົນ ແລະ ຄວາມຮູ້ທົ່ວໄປ. ກ່ອນເລີ່ມ ໃຫ້ເດົາວ່າທ່ານຈະຕອບຖືກຈັກຂໍ້. ຕອນຈົບທ່ານຈະເຫັນວ່າທີ່ເດົາໄວ້ຕ່າງຈາກຄະແນນແທ້ປານໃດ.",
  start: "ເລີ່ມ",
  estimateQ: "ທ່ານຄິດວ່າຈະຕອບຖືກຈັກຂໍ້ຈາກ 10 ຂໍ້?",
  estimateHint: "ເລືອກຕົວເລກ. ບໍ່ມີການເດົາທີ່ຜິດ.",
  progress: (i, n) => `ຄຳຖາມທີ ${i} ຈາກ ${n}`,
  resultTitle: "ທີ່ເດົາໄວ້ກັບຄະແນນແທ້",
  guessed: "ທ່ານເດົາວ່າ",
  scored: "ທ່ານໄດ້",
  verdict: {
    over: (d) => `ທ່ານປະເມີນຕົນເອງສູງເກີນໄປ ${d} ຂໍ້.`,
    under: (d) => `ທ່ານປະເມີນຕົນເອງຕ່ຳເກີນໄປ ${d} ຂໍ້.`,
    close: "ທີ່ທ່ານເດົາໄວ້ຕ່າງຈາກຄະແນນແທ້ບໍ່ເກີນໜຶ່ງຂໍ້: ທ່ານປະເມີນຕົນເອງໄດ້ດີ.",
  },
  why: "ແບບທົດສອບຊຸດດຽວບອກຫຍັງກ່ຽວກັບທ່ານໄດ້ໜ້ອຍ: ປະກົດການນີ້ອະທິບາຍຄ່າສະເລ່ຍຂອງຄົນຈຳນວນຫຼາຍ ແລະ ຄຳຖາມສິບຂໍ້ກໍເປັນການວັດທີ່ຄາດເຄື່ອນໄດ້ງ່າຍ. ສິ່ງທີ່ມີປະໂຫຍດແມ່ນນິໄສເອົາຄວາມໝັ້ນໃຈຂອງຕົນເອງໄປທຽບກັບຜົນແທ້.",
  review: "ສະເຫຼີຍ",
  yourAnswer: "ຄຳຕອບຂອງທ່ານ",
  correct: "ຄຳຕອບທີ່ຖືກ",
  again: "ເຮັດອີກຄັ້ງ",
  privacy: "ຄຳຕອບຂອງທ່ານບໍ່ຖືກສົ່ງ ຫຼື ບັນທຶກໄວ້ບ່ອນໃດເລີຍ.",
  questions: [
    { q: "ປຶ້ມຂຽນກັບບິກລວມກັນລາຄາ 11.000 ກີບ. ປຶ້ມຂຽນແພງກວ່າບິກ 10.000 ກີບ. ບິກລາຄາເທົ່າໃດ?", options: ["1.000 ກີບ", "500 ກີບ", "100 ກີບ", "1.500 ກີບ"], answer: 1 },
    { q: "ເຄື່ອງພິມ 5 ເຄື່ອງພິມ 5 ໜ້າໃນ 5 ນາທີ. ເຄື່ອງພິມ 100 ເຄື່ອງຈະພິມ 100 ໜ້າໃນເວລາເທົ່າໃດ?", options: ["100 ນາທີ", "20 ນາທີ", "5 ນາທີ", "1 ນາທີ"], answer: 2 },
    { q: "ຈອກແໜໃນໜອງເພີ່ມຂຶ້ນສອງເທົ່າທຸກມື້ ແລະ ປົກໜອງທັງໝົດໃນມື້ທີ 48. ມັນປົກໜອງໄດ້ເຄິ່ງໜຶ່ງໃນມື້ທີເທົ່າໃດ?", options: ["ມື້ທີ 24", "ມື້ທີ 47", "ມື້ທີ 36", "ມື້ທີ 46"], answer: 1 },
    { q: "ດາວເຄາະດວງໃດຢູ່ໃກ້ດວງອາທິດທີ່ສຸດ?", options: ["ດາວສຸກ", "ດາວອັງຄານ", "ດາວພຸດ", "ໂລກ"], answer: 2 },
    { q: "“ດອກກຸຫຼາບທຸກດອກແມ່ນດອກໄມ້. ດອກໄມ້ບາງຊະນິດຫ່ຽວໄວ. ດັ່ງນັ້ນ ດອກກຸຫຼາບບາງດອກຫ່ຽວໄວ.” ຂໍ້ສະຫຼຸບນີ້ຖືກຕາມເຫດຜົນບໍ່?", options: ["ແມ່ນ, ຕ້ອງເປັນຈິງແນ່ນອນ", "ບໍ່, ຂໍ້ສະຫຼຸບບໍ່ໄດ້ຕາມມາ", "ສະເພາະລະດູຮ້ອນ", "ແມ່ນ, ຖ້າມີດອກກຸຫຼາບຫຼາຍ"], answer: 1 },
    { q: "ຕົວເລກຕໍ່ໄປແມ່ນຫຍັງ: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "ແມ່ຂອງແກ້ວມີລູກສີ່ຄົນ. ສາມຄົນຊື່ ຮ້ອນ, ຝົນ ແລະ ໜາວ. ລູກຄົນທີສີ່ຊື່ຫຍັງ?", options: ["ແລ້ງ", "ແກ້ວ", "ລະດູ", "ບໍ່ສາມາດຮູ້ໄດ້"], answer: 1 },
    { q: "ໂມງບອກເວລາ 3:15. ມຸມລະຫວ່າງເຂັມຊົ່ວໂມງກັບເຂັມນາທີເທົ່າໃດ?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "ໂຍນຫຼຽນທີ່ທ່ຽງຕົງໄດ້ຫົວຫ້າເທື່ອຕິດກັນ. ເທື່ອຕໍ່ໄປມີໂອກາດອອກຫົວເທົ່າໃດ?", options: ["ໜ້ອຍກວ່າ 50%", "50% ພໍດີ", "ຫຼາຍກວ່າ 50%", "ປະມານ 3%"], answer: 1 },
    { q: "ປີແສງເປັນຫົວໜ່ວຍວັດ…", options: ["ເວລາ", "ໄລຍະທາງ", "ຄວາມໄວ", "ຄວາມສະຫວ່າງ"], answer: 1 },
  ],
};

const RM: Strings = {
  title: "Stima l'emprim tes resultat",
  intro: "Diesch curtas dumondas davart logica e savida generala. Stima avant che cumenzar quantas che ti respundas correctamain. A la fin vesas ti la differenza tranter tia stimaziun e tes resultat.",
  start: "Cumenzar",
  estimateQ: "Quantas da las 10 dumondas respundas ti correctamain?",
  estimateHint: "Tscherna in dumber. Nagina stimaziun è faussa.",
  progress: (i, n) => `Dumonda ${i} da ${n}`,
  resultTitle: "Tia stimaziun e tes resultat",
  guessed: "Stimaziun",
  scored: "Resultat",
  verdict: {
    over: (d) => `Tia stimaziun era ${d} ${d === 1 ? "resposta" : "respostas"} pli auta che tes resultat.`,
    under: (d) => `Tia stimaziun era ${d} ${d === 1 ? "resposta" : "respostas"} pli bassa che tes resultat.`,
    close: "Tia stimaziun era maximalmain ina resposta davent da tes resultat. Quai è ina valitaziun precisa.",
  },
  why: "In sulet quiz di pauc davart tai: l'effect descriva la media da bleras persunas, e diesch dumondas èn ina mesiraziun groppa. Util è la disa da cumparegliar il sentiment da segirezza cun in resultat.",
  review: "Respostas",
  yourAnswer: "Tia resposta",
  correct: "correct",
  again: "Anc ina giada",
  privacy: "Tias respostas na vegnan ni tramessas ni memorisadas.",
  questions: [
    { q: "In carnet ed in rispli custan ensemen 1.10 francs. Il carnet custa 1 franc dapli ch'il rispli. Quant custa il rispli?", options: ["10 raps", "5 raps", "1 rap", "15 raps"], answer: 1 },
    { q: "5 stampadurs stampan 5 paginas en 5 minutas. Quant ditg dovran 100 stampadurs per stampar 100 paginas?", options: ["100 minutas", "20 minutas", "5 minutas", "1 minuta"], answer: 2 },
    { q: "Algas en in lai sa dubleschan mintga di. Il di 48 cuvran ellas l'entir lai. Tge di han ellas cuvert la mesadad?", options: ["Di 24", "Di 47", "Di 36", "Di 46"], answer: 1 },
    { q: "Tge planet è il pli datiers dal sulegl?", options: ["Venus", "Mars", "Mercur", "La terra"], answer: 2 },
    { q: "«Tut las rosas èn flurs. Intginas flurs seccan svelt. Perquai seccan intginas rosas svelt.» Resulta la conclusiun da las premissas?", options: ["Gea, ella sto esser vaira", "Na, ella na resulta betg", "Mo la stad", "Gea, sch'i dat bleras rosas"], answer: 1 },
    { q: "Tge dumber vegn sco proxim: 2, 6, 12, 20, 30, …?", options: ["40", "42", "44", "36"], answer: 1 },
    { q: "La mamma dad Anna ha quatter uffants: Primavaira, Stad ed Atun. Co ha num il quart uffant?", options: ["Enviern", "Anna", "Stagiun", "Quai na po ins betg savair"], answer: 1 },
    { q: "Igl è las 3:15. Quant grond è l'angul tranter la frizza da las uras e quella da las minutas?", options: ["0°", "7,5°", "15°", "30°"], answer: 1 },
    { q: "Ina munaida gista è crudada tschintg giadas ina suenter l'autra sin la medema vart. Quant probabel èsi ch'ella croda la proxima giada puspè sin quella vart?", options: ["Main che 50%", "Exactamain 50%", "Dapli che 50%", "Var 3%"], answer: 1 },
    { q: "In onn da glisch è in'unitad per…", options: ["il temp", "la distanza", "la sveltezza", "la clerezza"], answer: 1 },
  ],
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

type Step = "intro" | "estimate" | "quiz" | "result";

export function SelfEstimateQuiz({ lang = "en" }: { lang?: Locale }) {
  const t = STRINGS[lang];
  const qs = t.questions;
  const [step, setStep] = useState<Step>("intro");
  const [guess, setGuess] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);

  const score = answers.filter((a, i) => a === qs[i].answer).length;
  const i = answers.length;

  function answer(k: number) {
    const next = [...answers, k];
    setAnswers(next);
    if (next.length === qs.length) setStep("result");
  }

  function restart() {
    setGuess(null);
    setAnswers([]);
    setStep("estimate");
  }

  const chip = "rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-start font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)]";

  return (
    <div className="rounded-3xl border border-[var(--color-primary)]/20 bg-[var(--color-surface)] p-5 sm:p-6">
      <p className="text-lg font-bold text-[var(--color-text)]">{t.title}</p>

      {step === "intro" && (
        <>
          <p className="mt-2 text-[var(--color-text-secondary)]">{t.intro}</p>
          <button type="button" onClick={() => setStep("estimate")} className="btn-gradient mt-4 rounded-full px-8 py-3 font-bold text-white">
            {t.start}
          </button>
        </>
      )}

      {step === "estimate" && (
        <>
          <p className="mt-3 font-semibold text-[var(--color-text)]">{t.estimateQ}</p>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{t.estimateHint}</p>
          <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-11">
            {Array.from({ length: qs.length + 1 }, (_, n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setGuess(n);
                  setStep("quiz");
                }}
                className="rounded-xl border border-[var(--color-border)] bg-white py-2.5 text-lg font-bold tabular-nums text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {n}
              </button>
            ))}
          </div>
        </>
      )}

      {step === "quiz" && i < qs.length && (
        <div key={i}>
          <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-[var(--color-primary)]" aria-live="polite">
            {t.progress(i + 1, qs.length)}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
            <div className="h-full rounded-full bg-[var(--color-primary)] transition-all" style={{ width: `${(i / qs.length) * 100}%` }} />
          </div>
          <p className="mt-4 text-lg font-semibold text-[var(--color-text)]">{qs[i].q}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {qs[i].options.map((o, k) => (
              <button key={k} type="button" onClick={() => answer(k)} className={chip}>
                {o}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "result" && guess !== null && (
        <>
          <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-[var(--color-primary)]">{t.resultTitle}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[
              { label: t.guessed, value: guess },
              { label: t.scored, value: score },
            ].map((x) => (
              <div key={x.label} className="rounded-2xl bg-white p-4 text-center">
                <p className="text-sm text-[var(--color-text-secondary)]">{x.label}</p>
                <p className="text-4xl font-extrabold tabular-nums text-[var(--color-text)]">
                  {x.value}
                  <span className="text-xl font-bold text-[var(--color-muted)]"> / {qs.length}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 font-semibold text-[var(--color-text)]" aria-live="polite">
            {guess - score >= 2 ? t.verdict.over(guess - score) : score - guess >= 2 ? t.verdict.under(score - guess) : t.verdict.close}
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{t.why}</p>
          <details className="mt-4 rounded-2xl bg-white p-4">
            <summary className="cursor-pointer font-semibold text-[var(--color-text)]">{t.review}</summary>
            <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm text-[var(--color-text-secondary)]">
              {qs.map((q, k) => (
                <li key={k}>
                  {q.q}{" "}
                  <strong className={answers[k] === q.answer ? "text-emerald-600" : "text-[var(--color-text)]"}>
                    {q.options[q.answer]}
                  </strong>
                  {answers[k] !== q.answer && (
                    <> ({t.yourAnswer}: {q.options[answers[k]]})</>
                  )}
                  {answers[k] === q.answer && <> ✓ {t.correct}</>}
                </li>
              ))}
            </ol>
          </details>
          <button type="button" onClick={restart} className="btn-gradient mt-4 rounded-full px-8 py-3 font-bold text-white">
            {t.again}
          </button>
        </>
      )}

      <p className="mt-4 text-xs text-[var(--color-muted)]">{t.privacy}</p>
    </div>
  );
}
