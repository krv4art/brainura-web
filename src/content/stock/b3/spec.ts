// Пачка 3 (29.12.2026): каркас десяти статей. Ключи, спрос и выдача — docs/growth/seo/pages/learn/batch3.md
// (репо приложения). Числа сверены 29.12 по Europe PMC (аннотации; Facchin 2024 — полный текст, табл. 1),
// Guinness World Records и перебором (развёртки куба, поля шикаку, знаки пи).

import type { StockSpec } from "../types";

const WOODS = {
  text: "Woods, D. L., Wyma, J. M., Yund, E. W., Herron, T. J., & Reed, B. (2015). Factors influencing the latency of simple reaction time. Frontiers in Human Neuroscience, 9, 131.",
  url: "https://doi.org/10.3389/fnhum.2015.00131",
};
const ERICSSON = {
  text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science.",
  url: "https://doi.org/10.1126/science.7375930",
};

export const SPEC: StockSpec[] = [
  {
    key: "nets-of-a-cube",
    topic: "thinking",
    tool: "cube-nets",
    take: 3,
    faq: 4,
    sections: [
      { id: "all-11", blocks: ["p", { widget: "all-cube-nets" }, { table: [["1–4–1", 6], ["2–3–1", 3], ["2–2–2", 1], ["3–3", 1]] }] },
      { id: "check", blocks: [{ steps: 3 }, "tip"] },
      { id: "not-nets", blocks: ["p", { ul: 3 }] },
    ],
    must: ["11", "35", "24", "17", "7"],
    sources: [],
  },
  {
    key: "photographic-memory-test",
    topic: "memory",
    tool: "memory-grid",
    take: 3,
    faq: 3,
    sections: [
      { id: "result", blocks: ["p", "note"] },
      { id: "is-it-real", blocks: ["p", { myth: 1 }] },
      { id: "how-much", blocks: [{ ul: 3 }] },
      { id: "train", blocks: [{ steps: 3 }, { cta: "games/card-match" }] },
    ],
    must: ["2500", "87"],
    sources: [
      { text: "Haber, R. N., & Haber, R. B. (1964). Eidetic imagery: I. Frequency. Perceptual and Motor Skills, 19, 131–138.", url: "https://doi.org/10.2466/pms.1964.19.1.131" },
      { text: "Brady, T. F., Konkle, T., Alvarez, G. A., & Oliva, A. (2008). Visual long-term memory has a massive storage capacity for object details. PNAS, 105(38), 14325–14329.", url: "https://doi.org/10.1073/pnas.0803390105" },
      { text: "Maguire, E. A., Valentine, E. R., Wilding, J. M., & Kapur, N. (2003). Routes to remembering: the brains behind superior memory. Nature Neuroscience, 6(1), 90–95.", url: "https://doi.org/10.1038/nn988" },
      { text: "Patihis, L., Frenda, S. J., LePort, A. K. R., et al. (2013). False memories in highly superior autobiographical memory individuals. PNAS, 110(52), 20947–20952.", url: "https://doi.org/10.1073/pnas.1314373110" },
    ],
  },
  {
    key: "2048-strategy",
    topic: "thinking",
    tool: "merge-numbers",
    take: 3,
    faq: 3,
    sections: [
      { id: "corner", blocks: [{ steps: 4 }] },
      { id: "chain", blocks: ["p", "tip"] },
      { id: "moves", blocks: ["p", { table: [[128, 58], [512, 233], [1024, 465], [2048, 931], [4096, 1862]] }] },
      { id: "mistakes", blocks: [{ ul: 3 }] },
    ],
    must: ["2048", "90", "10", "131072"],
    sources: [],
  },
  {
    key: "fastest-human-reaction-time",
    topic: "attention",
    tool: "reaction-time",
    take: 3,
    faq: 3,
    sections: [
      { id: "limit", blocks: ["p", { table: [[85], [100], [218], ["250–350"]], text: 1 }] },
      { id: "sound-light", blocks: ["p"] },
      { id: "why-not-zero", blocks: ["p", { ul: 3 }] },
      { id: "faster", blocks: [{ steps: 3 }] },
    ],
    must: ["100", "85", "218"],
    sources: [
      { text: "Pain, M. T. G., & Hibbs, A. (2007). Sprint starts and the minimum auditory reaction time. Journal of Sports Sciences, 25(1), 79–86.", url: "https://doi.org/10.1080/02640410600718004" },
      WOODS,
      { text: "Jain, A., Bansal, R., Kumar, A., & Singh, K. D. (2015). A comparative study of visual and auditory reaction times on the basis of gender and physical activity levels of medical first year students. International Journal of Applied & Basic Medical Research, 5(2), 124–127.", url: "https://doi.org/10.4103/2229-516X.157168" },
    ],
  },
  {
    key: "how-to-solve-shikaku",
    topic: "thinking",
    tool: "shikaku-mini",
    take: 3,
    faq: 3,
    sections: [
      { id: "rules", blocks: [{ ul: 3 }] },
      { id: "steps", blocks: [{ steps: 4 }] },
      { id: "shapes", blocks: ["p", { table: [[2, "1×2"], [3, "1×3"], [4, "1×4, 2×2"], [5, "1×5"], [6, "1×6, 2×3"], [8, "1×8, 2×4"], [9, "1×9, 3×3"], [12, "1×12, 2×6, 3×4"]] }] },
      { id: "stuck", blocks: [{ ul: 3 }, { cta: "games/quarters" }] },
    ],
    must: ["7", "6"],
    sources: [],
  },
  {
    key: "chunking-memory",
    topic: "memory",
    tool: "digit-span",
    take: 3,
    faq: 4,
    sections: [
      { id: "example", blocks: ["p", { table: [["20261231", "2026 · 12 · 31"], ["1001000", "100 · 1000"], ["314159265", "314 · 159 · 265"]] }] },
      { id: "limit", blocks: ["p", "note"] },
      { id: "how", blocks: [{ steps: 4 }] },
      { id: "why", blocks: ["p"] },
    ],
    must: ["7", "79", "1956", "2001"],
    sources: [
      { text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review. Reprinted 1994, 101(2), 343–352.", url: "https://doi.org/10.1037/0033-295X.101.2.343" },
      { text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.", url: "https://doi.org/10.1017/S0140525X01003922" },
      { text: "Thalmann, M., Souza, A. S., & Oberauer, K. (2019). How does chunking help working memory? Journal of Experimental Psychology: Learning, Memory, and Cognition, 45(1), 37–55.", url: "https://doi.org/10.1037/xlm0000578" },
      { text: "Gobet, F., & Simon, H. A. (1998). Expert chess memory: Revisiting the chunking hypothesis. Memory, 6(3), 225–255.", url: "https://doi.org/10.1080/741942359" },
      ERICSSON,
    ],
  },
  {
    key: "mental-math-tricks",
    topic: "thinking",
    tool: "mental-math",
    take: 3,
    faq: 5,
    sections: [
      { id: "tricks", blocks: ["p", { table: [["43 × 11", "4 (4 + 3) 3 = 473"], ["65 × 65", "6 × 7 = 42 → 4225"], ["36 × 25", "36 / 4 × 100 = 900"], ["47 × 9", "470 − 47 = 423"], ["86 × 5", "86 / 2 × 10 = 430"], ["365 + 198", "365 + 200 − 2 = 563"], ["503 − 297", "503 − 300 + 3 = 206"]] }] },
      { id: "eleven", blocks: ["p"] },
      { id: "left-to-right", blocks: ["p", "tip"] },
      { id: "practise", blocks: [{ steps: 3 }, { cta: "games/quick-math" }] },
    ],
    must: ["11", "858", "85", "322"],
    sources: [],
  },
  {
    key: "doorway-effect",
    topic: "memory",
    take: 3,
    faq: 3,
    sections: [
      { id: "studies", blocks: [{ ul: 3 }] },
      { id: "why", blocks: ["p"] },
      { id: "what-to-do", blocks: [{ steps: 4 }] },
      { id: "normal", blocks: ["p", { cta: "tests/memory-test" }] },
    ],
    must: ["2006", "2011", "2021"],
    sources: [
      { text: "Radvansky, G. A., & Copeland, D. E. (2006). Walking through doorways causes forgetting: Situation models and experienced space. Memory & Cognition, 34(5), 1150–1156.", url: "https://doi.org/10.3758/BF03193261" },
      { text: "Radvansky, G. A., Krawietz, S. A., & Tamplin, A. K. (2011). Walking through doorways causes forgetting: Further explorations. Quarterly Journal of Experimental Psychology, 64(8), 1632–1645.", url: "https://doi.org/10.1080/17470218.2011.571267" },
      { text: "McFadyen, J., Nolan, C., Pinocy, E., Buteri, D., & Baumann, O. (2021). Doorways do not always cause forgetting: A multimodal investigation. BMC Psychology, 9(1), 41.", url: "https://doi.org/10.1186/s40359-021-00536-3" },
    ],
  },
  {
    key: "how-to-memorize-pi",
    topic: "memory",
    tool: "pi-trainer",
    take: 3,
    faq: 4,
    sections: [
      { id: "digits", blocks: ["p", { table: [["1–12", "1415 9265 3589"], ["13–24", "7932 3846 2643"], ["25–36", "3832 7950 2884"], ["37–48", "1971 6939 9375"], ["49–60", "1058 2097 4944"]] }] },
      { id: "how", blocks: [{ steps: 4 }] },
      { id: "record", blocks: ["p", "note"] },
    ],
    must: ["70000", "2015", "60"],
    sources: [
      { text: "Guinness World Records. Most Pi places memorised: 70,000, Rajveer Meena, 21 March 2015.", url: "https://www.guinnessworldrecords.com/world-records/most-pi-places-memorised" },
      { text: "Hu, Y., & Ericsson, K. A. (2012). Memorization and recall of very long lists accounted for within the Long-Term Working Memory framework. Cognitive Psychology, 64(4), 235–266.", url: "https://doi.org/10.1016/j.cogpsych.2012.01.001" },
    ],
  },
  {
    key: "corsi-block-test",
    topic: "memory",
    tool: "memory-grid",
    take: 3,
    faq: 3,
    sections: [
      { id: "how", blocks: [{ steps: 3 }] },
      { id: "average", blocks: ["p", "note"] },
      { id: "vs-digits", blocks: ["p", { cta: "tests/memory-test" }] },
      { id: "better", blocks: [{ ul: 3 }] },
    ],
    must: ["9", "340", "5"],
    sources: [
      { text: "Facchin, A., Pegoraro, S., Rigoli, M., et al. (2024). Regression-based normative data for Corsi Span and Supraspan learning and recall among Italian adults. Neurological Sciences, 45(12), 5707–5718.", url: "https://doi.org/10.1007/s10072-024-07756-6" },
      { text: "Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). The Corsi Block-Tapping Task: Standardization and normative data. Applied Neuropsychology, 7(4), 252–258.", url: "https://doi.org/10.1207/S15324826AN0704_8" },
      { text: "Berch, D. B., Krikorian, R., & Huha, E. M. (1998). The Corsi block-tapping task: Methodological and theoretical considerations. Brain and Cognition, 38(3), 317–338.", url: "https://doi.org/10.1006/brcg.1998.1039" },
    ],
  },
];
