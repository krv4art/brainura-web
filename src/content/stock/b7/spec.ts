// Пачка 7 (01.01.2027): каркас. Отбор, выдача и факты — docs/growth/seo/pages/learn/batch7.md (репо приложения).
// Посчитано самим: время падения линейки t = √(2h/g); квадрат 4 × 4 из приёма с диагоналями; правило делимости на 7
// проверено перебором до 200 000. Остальные числа — из аннотаций Europe PMC / Crossref.

import type { StockSpec } from "../types";

export const SPEC: StockSpec[] = [
  {
    key: "divisibility-by-7",
    topic: "thinking",
    tool: "seven-check",
    take: 3,
    faq: 4,
    sections: [
      { id: "rule", blocks: [{ steps: 3 }] },
      { id: "examples", blocks: ["p", { table: [[203, "20 − 2 × 3 = 14"], [672, "67 − 2 × 2 = 63"], [1001, "100 − 2 × 1 = 98"], [500, "50 − 2 × 0 = 50"]], text: 1 }] },
      { id: "why", blocks: ["p"] },
      { id: "other-ways", blocks: [{ ul: 3 }, { cta: "games/quick-math" }] },
    ],
    must: ["7", "21", "1001", "672", "13"],
    sources: [],
  },
  {
    key: "ruler-drop-test",
    topic: "attention",
    tool: "ruler-drop",
    take: 3,
    faq: 4,
    sections: [
      { id: "how", blocks: [{ steps: 5 }] },
      { id: "table", blocks: ["p", { table: [[5, 101], [10, 143], [15, 175], [20, 202], [25, 226], [30, 247]] }] },
      { id: "why-physics", blocks: ["p"] },
      { id: "mistakes", blocks: [{ ul: 3 }, { cta: "tests/reaction-time-test" }] },
    ],
    must: ["30", "5", "2024", "218", "23"],
    sources: [
      { text: "Ferreira, S., Raimundo, A., del Pozo-Cruz, J., et al. (2024). Validity and reliability of a ruler drop test to measure dual-task reaction time, choice reaction time and discrimination reaction time. Aging Clinical and Experimental Research, 36.", url: "https://doi.org/10.1007/s40520-024-02726-6" },
      { text: "Woods, D. L., Wyma, J. M., Yund, E. W., Herron, T. J., & Reed, B. (2015). Factors influencing the latency of simple reaction time. Frontiers in Human Neuroscience, 9, 131.", url: "https://doi.org/10.3389/fnhum.2015.00131" },
    ],
  },
  {
    key: "nine-dots-puzzle",
    topic: "thinking",
    tool: "nine-dots",
    take: 3,
    faq: 4,
    sections: [
      { id: "solution", blocks: [{ steps: 4 }] },
      { id: "why-hard", blocks: ["p", { ul: 2 }] },
      { id: "fewer-lines", blocks: ["p"] },
      { id: "outside-the-box", blocks: ["p", "tip"] },
    ],
    must: ["9", "4", "1930", "2001", "2014"],
    sources: [
      { text: "Maier, N. R. F. (1930). Reasoning in humans. I. On direction. Journal of Comparative Psychology, 10(2), 115–143.", url: "https://doi.org/10.1037/h0073232" },
      { text: "Chronicle, E. P., Ormerod, T. C., & MacGregor, J. N. (2001). When insight just won’t come: The failure of visual cues in the nine-dot problem. The Quarterly Journal of Experimental Psychology A, 54(3), 903–919.", url: "https://doi.org/10.1080/713755996" },
      { text: "Öllinger, M., Jones, G., & Knoblich, G. (2014). The dynamics of search, impasse, and representational change provide a coherent explanation of difficulty in the nine-dot problem. Psychological Research, 78, 266–275.", url: "https://doi.org/10.1007/s00426-013-0494-8" },
    ],
  },
  {
    key: "pattern-recognition-test",
    topic: "thinking",
    tool: "matrix-quiz",
    take: 3,
    faq: 4,
    sections: [
      { id: "how", blocks: [{ steps: 4 }] },
      { id: "rules", blocks: ["p", { ul: 4 }] },
      { id: "what-it-shows", blocks: ["p", "note"] },
      { id: "practice", blocks: ["p"] },
    ],
    must: ["10", "1990", "2007", "50", "2019", "659"],
    sources: [
      { text: "Carpenter, P. A., Just, M. A., & Shell, P. (1990). What one intelligence test measures: A theoretical account of the processing in the Raven Progressive Matrices Test. Psychological Review, 97(3), 404–431.", url: "https://doi.org/10.1037/0033-295X.97.3.404" },
      { text: "Hausknecht, J. P., Halpert, J. A., Di Paolo, N. T., & Moriarty Gerrard, M. O. (2007). Retesting in selection: A meta-analysis of coaching and practice effects for tests of cognitive ability. Journal of Applied Psychology, 92(2), 373–385.", url: "https://doi.org/10.1037/0021-9010.92.2.373" },
      { text: "Chierchia, G., Fuhrmann, D., Knoll, L. J., et al. (2019). The matrix reasoning item bank (MaRs-IB): novel, open-access abstract reasoning items for adolescents and adults. Royal Society Open Science, 6, 190232.", url: "https://doi.org/10.1098/rsos.190232" },
    ],
  },
  {
    key: "magic-square-4x4",
    topic: "thinking",
    tool: "magic-square",
    take: 3,
    faq: 4,
    sections: [
      { id: "method", blocks: [{ steps: 3 }, { table: [[16, 2, 3, 13], [5, 11, 10, 8], [9, 7, 6, 12], [4, 14, 15, 1]] }] },
      { id: "why-34", blocks: ["p"] },
      { id: "hidden", blocks: ["p", { ul: 3 }] },
      { id: "own-sum", blocks: ["p", "tip"] },
    ],
    must: ["16", "34", "136", "17", "1514", "880"],
    sources: [],
  },
  {
    key: "multiply-two-digit-numbers",
    topic: "thinking",
    tool: "area-multiply",
    take: 3,
    faq: 4,
    sections: [
      { id: "method", blocks: [{ steps: 4 }, "tip"] },
      { id: "shortcuts", blocks: ["p", { table: [["63 × 11", "6 | 6 + 3 | 3", 693], ["98 × 97", "98 − 3 | 2 × 3", 9506], ["47 × 53", "50² − 3²", 2491], ["24 × 25", "24 : 4 × 100", 600]], text: 1 }] },
      { id: "why-hard", blocks: ["p"] },
      { id: "practice", blocks: [{ ul: 3 }, { cta: "games/quick-math" }] },
    ],
    must: ["47", "36", "1200", "1692", "99", "2004"],
    sources: [{ text: "DeStefano, D., & LeFevre, J. (2004). The role of working memory in mental arithmetic. European Journal of Cognitive Psychology, 16(3), 353–386.", url: "https://doi.org/10.1080/09541440244000328" }],
  },
  {
    key: "f1-driver-reaction-time",
    topic: "attention",
    tool: "start-lights",
    take: 3,
    faq: 4,
    sections: [
      { id: "how-start-works", blocks: [{ steps: 3 }] },
      { id: "how-fast", blocks: ["p", "note"] },
      { id: "compare", blocks: ["p", { cta: "tests/reaction-time-test" }] },
      { id: "what-matters", blocks: ["p", { ul: 3 }] },
    ],
    must: ["5", "200", "218", "3"],
    sources: [
      { text: "Formula 1. Rapid decisions, driver skills and intricate procedures: why race starts are so difficult.", url: "https://www.formula1.com/en/latest/article/rapid-decisions-driver-skills-and-intricate-procedures-why-race-starts-are.3uziERC5iPE5EYOPRmerXU" },
      { text: "Woods, D. L., Wyma, J. M., Yund, E. W., Herron, T. J., & Reed, B. (2015). Factors influencing the latency of simple reaction time. Frontiers in Human Neuroscience, 9, 131.", url: "https://doi.org/10.3389/fnhum.2015.00131" },
    ],
  },
];
