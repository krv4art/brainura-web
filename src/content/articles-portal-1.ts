// Статьи портала, пачка 1 (PORTAL_PLAN §11, утверждена владельцем 28.11.2026):
// working-memory (раздел «Память»), dunning-kruger-effect («Как устроено мышление»),
// pomodoro-technique («Внимание», tool-первая — таймер на первом экране).
// Ядра — docs/growth/seo/pages/learn/<slug>.md в репо приложения; источники сверены по Crossref 28.11.
//
// 🔒 Граница тем (§9.2): без СДВГ, деменции и прочей медицины — одной фразой «к специалисту».

import type { Article } from "./articles";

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

export const PORTAL_ARTICLES_1: Article[] = [
  // ───────────────────────────── working memory ─────────────────────────────
  {
    slug: "working-memory",
    name: "Working memory",
    blurb: "What working memory is, how the Baddeley model explains it and how much it holds.",
    title: "Working Memory: What It Is, the Baddeley Model and Examples",
    description:
      "Working memory is the mind’s scratchpad: it holds a few things for seconds while you use them. The Baddeley model, capacity, examples and if training helps.",
    h1: "Working memory: what it is and how it works",
    cluster: "working memory · what is working memory · working memory model · baddeley working memory · working memory vs short term memory",
    lead:
      "Working memory is the small mental workspace where you hold information for a few seconds while you do something with it: add numbers in your head, follow directions, keep track of a conversation. It holds only a handful of items at once, and almost everything you think about passes through it.",
    takeaways: [
      "In one line: it **holds a small amount of information for seconds and lets you work with it**. Short-term memory only holds; this workspace holds and manipulates.",
      "The best-known explanation is the **Baddeley and Hitch model**: a central executive that directs attention, plus stores for sounds and words, images and places, and an episodic buffer that binds them together.",
      "Capacity is small: the classic figure is **7 ± 2** items, but later research puts it closer to **about 4** chunks.",
      "Practising memory-span tasks makes you better at those tasks. Evidence that it boosts intelligence or school grades is weak.",
      "Want to see yours? The backwards digits mode of the [memory test](/tests/memory-test) is a classic task of this kind.",
    ],
    sections: [
      {
        id: "what-is-it",
        h2: "What is working memory?",
        blocks: [
          {
            t: "p",
            text: "In simple terms, working memory is the part of memory you think with. When you read the start of this sentence and still have it in mind by the end, you are using it. When you hear a phone number and keep it long enough to type it, you are using it too.",
          },
          {
            t: "p",
            text: "The term was popularised by psychologists **Alan Baddeley and Graham Hitch** in 1974. Their point was that the mind does not just store things briefly; it keeps them active so they can be used for reasoning, understanding and learning. That is why it is often described as a mental **workspace** or **scratchpad**.",
          },
          {
            t: "h3",
            text: "Working memory examples from everyday life",
          },
          {
            t: "ul",
            items: [
              "**Mental arithmetic:** working out 17 × 4 means holding 68 while you check it, or 40 while you add 28.",
              "**Following a recipe:** keeping “two eggs, then whisk, then the flour” in mind while your hands are busy.",
              "**Directions:** “second left, then right at the bakery” — and remembering it until you reach the bakery.",
              "**Conversation:** holding the question someone asked while you listen to the rest of what they say.",
              "**Reading:** linking the subject at the start of a long sentence to the verb at the end.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Notice what these have in common: the information is needed for **seconds to minutes**, then it can go. Things you will need next week have to make it into long-term memory.",
          },
        ],
      },
      {
        id: "baddeley-model",
        h2: "The Baddeley and Hitch working memory model",
        blocks: [
          {
            t: "p",
            text: "The model Baddeley and Hitch proposed in 1974 split this system into a control part and two storage systems. In 2000 Baddeley added a fourth part, the episodic buffer. It remains the most widely taught model in psychology courses, including AP Psychology.",
          },
          {
            t: "table",
            caption: "The four components of the Baddeley model",
            head: ["Component", "What it does", "Example"],
            rows: [
              ["Central executive", "Directs attention, switches between tasks, decides what the stores work on. It stores little itself.", "Deciding to ignore the radio while you count change"],
              ["Phonological loop", "Holds sounds and words for a couple of seconds and refreshes them by silent repetition (inner voice).", "Repeating a phone number under your breath"],
              ["Visuospatial sketchpad", "Holds images, shapes and locations: visual and spatial material.", "Picturing where you parked, or rotating a shape in your mind"],
              ["Episodic buffer (added in 2000)", "Binds sound, image and meaning into one episode and links the workspace to long-term memory.", "Remembering a short scene: who said what, and where"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Diagram of the Baddeley model: central executive above, phonological loop, episodic buffer and visuospatial sketchpad below, linked to long-term memory",
            caption: "The multicomponent model of working memory (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Чистая схема в фирменных цветах: сверху блок «Central executive», под ним три блока в ряд — «Phonological loop», «Episodic buffer», «Visuospatial sketchpad»; стрелки от исполнителя к каждому; снизу полоса «Long-term memory» со связями. Подписи по-английски, без мелкого текста.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Why split it up? Because the parts interfere with each other unequally. Repeating a word aloud disrupts remembering a list of words much more than remembering a pattern, and tracking a moving dot disrupts spatial memory more than verbal memory. That pattern suggests separate stores for **verbal (phonological)** and **visual and spatial** material, with a shared executive on top.",
          },
        ],
      },
      {
        id: "vs-short-term",
        h2: "Working memory vs short-term memory vs long-term memory",
        blocks: [
          {
            t: "p",
            text: "The terms are often used as if they meant the same thing. They overlap, but they are not identical. Short-term memory is about **holding**; the working kind is about **holding and using**; long-term memory is about **keeping**.",
          },
          {
            t: "table",
            head: ["", "Short-term memory", "Working memory", "Long-term memory"],
            rows: [
              ["What it does", "Holds information briefly", "Holds and manipulates information", "Stores information for later"],
              ["How long", "Seconds", "Seconds, as long as you keep it active", "Minutes to a lifetime"],
              ["How much", "A few items", "A few items (about 4 chunks)", "No known practical limit"],
              ["Typical task", "Repeat 7 digits as you heard them", "Repeat 7 digits backwards", "Recall what you had for breakfast yesterday"],
            ],
            note: "Many researchers treat short-term memory as the storage part of the larger system rather than a separate one.",
          },
          {
            t: "cta",
            href: "/tests/memory-test",
            title: "Forwards or backwards: test both",
            text: "The memory test has a digits mode, a backwards digits mode and a grid mode for spatial memory. Two minutes, no sign-up.",
            button: "Take the memory test",
          },
        ],
      },
      {
        id: "capacity",
        h2: "Working memory capacity: how much fits?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "items — George Miller’s classic estimate (1956)" },
              { value: "≈ 4", label: "chunks — Nelson Cowan’s estimate (2001)" },
            ],
          },
          {
            t: "p",
            text: "In 1956 George Miller noticed that people could hold about **seven** items, give or take two, across many kinds of material. The “magical number seven” became one of the most quoted ideas in psychology.",
          },
          {
            t: "p",
            text: "Later research found that seven is an overestimate. When people cannot rehearse items or group them into bigger units, the limit is closer to **three to five chunks**, which Nelson Cowan summarised as about four. A chunk is any unit you already know: the letters F-B-I-U-S-A are six letters but only two chunks if you read them as FBI and USA.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Why chunking helps",
            text: "Phone and card numbers are printed in groups for a reason. Breaking a long string into familiar pieces is the simplest way to fit more into the same small workspace.",
          },
          {
            t: "p",
            text: "How long does it last? Without rehearsal, a matter of **seconds**: the moment your attention moves elsewhere, the content starts to fade or gets pushed out by new information. Keep repeating it and you can hold it for as long as you keep repeating.",
          },
        ],
      },
      {
        id: "improve",
        h2: "How to improve working memory: what works",
        blocks: [
          {
            t: "p",
            text: "This is where popular articles and research part ways. Practising these tasks reliably makes people better **at those tasks**. The open question is whether the gain spreads to anything else.",
          },
          {
            t: "compare",
            good: {
              title: "What the evidence supports",
              items: [
                "Training improves performance on the trained task and very similar ones (near transfer).",
                "Strategies help right away: chunking, saying things to yourself, writing them down.",
                "Reducing load helps: fewer things competing for attention means more room for the task.",
              ],
            },
            bad: {
              title: "What it does not support",
              items: [
                "That this kind of training raises intelligence.",
                "That it reliably improves reading, maths or school grades (far transfer).",
                "That gains last long after you stop practising.",
              ],
            },
          },
          {
            t: "p",
            text: "Two meta-analyses by Monica Melby-Lervåg and colleagues pooled dozens of training studies. They found short-term gains on similar tasks but no convincing evidence of benefits for intelligence or other “far transfer” skills. That matches the wider debate about [whether brain games improve memory](/learn/do-brain-games-improve-memory).",
          },
          {
            t: "h3",
            text: "Practical ways to work with a small workspace",
          },
          {
            t: "steps",
            items: [
              { title: "Write it down", text: "Lists, notes and drawings move information out of your head and free the workspace for thinking." },
              { title: "Chunk it", text: "Group numbers, steps and ideas into a few meaningful units instead of many loose ones." },
              { title: "Do one thing at a time", text: "Switching between tasks makes the central executive reload each one. A focused block, like the [Pomodoro Technique](/learn/pomodoro-technique), helps." },
              { title: "Say it to yourself", text: "Silent repetition keeps the phonological loop refreshed for the few seconds you need." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "It changes gradually with age, and it dips when you are tired or stressed. If memory problems are getting in the way of daily life, talk to a doctor rather than relying on games or tests.",
          },
        ],
      },
      {
        id: "exercises",
        h2: "Working memory exercises to try",
        blocks: [
          {
            t: "p",
            text: "Exercises will not rewire your brain, but they are a good way to feel how small the workspace is and to practise focusing. Each of these takes a few minutes.",
          },
          {
            t: "ul",
            items: [
              "**Backwards digits:** hear or see a string of digits and type it in reverse. In the [memory test](/tests/memory-test), choose the backwards mode.",
              "**Grid positions:** remember which cells lit up and in what order. The grid mode of the same test does exactly this, and the Mind Matrix game in the Brainura app builds on the same idea.",
              "**Track something invisible:** the Fly game in the app asks you to follow moves in your head without seeing them.",
              "**Hold a goal under distraction:** the [Stroop test](/tests/stroop-test) makes you keep the rule “name the ink colour” while the word pulls you the other way.",
            ],
          },
          {
            t: "cta",
            href: "/games/card-match",
            title: "Card Match",
            text: "Flip cards and remember where each picture was. A short, game-style workout for visual memory, free in the browser.",
            button: "Play Card Match",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What is working memory in simple terms?",
        a: "It is your mental workspace: the few things you hold in mind right now so you can use them, like a number you are adding or directions you are following.",
      },
      {
        q: "Is working memory the same as short-term memory?",
        a: "Not quite. Short-term memory holds information briefly; working memory holds it and lets you manipulate it. Many researchers see short-term memory as its storage part.",
      },
      {
        q: "How many items can it hold?",
        a: "About four chunks for most adults when they cannot rehearse or group the items. The older figure of seven, plus or minus two, overestimates it.",
      },
      {
        q: "How long does it last?",
        a: "Seconds, unless you keep the information active by repeating it or thinking about it. Once your attention moves on, it fades quickly.",
      },
      {
        q: "Can you train it?",
        a: "You can get better at specific memory-span tasks with practice. Meta-analyses find little evidence that this improves intelligence or school performance.",
      },
      {
        q: "What is a good test for it?",
        a: "Backwards digit span is a classic: you repeat a sequence of digits in reverse order. You can try it in the backwards mode of our free memory test.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/tests/memory-test", title: "Memory test", body: "Digits, backwards digits and grid: find your memory span." },
      { href: "/learn/do-brain-games-improve-memory", title: "Do brain games improve memory?", body: "What training studies actually show." },
      { href: "/games/card-match", title: "Card Match", body: "The classic pairs game for visual memory." },
    ],
    published: "2026-11-28",
  },

  // ───────────────────────────── Dunning–Kruger effect ─────────────────────────────
  {
    slug: "dunning-kruger-effect",
    name: "Dunning–Kruger",
    blurb: "Why beginners can be overconfident — and why some researchers think the effect is a statistical artefact.",
    title: "Dunning–Kruger Effect: Definition, Graph and Is It Real?",
    description:
      "The Dunning–Kruger effect: people with low skill tend to overrate themselves. The 1999 study, the real graph vs “Mount Stupid”, the critique and a quiz.",
    h1: "The Dunning–Kruger effect: what it is and whether it is real",
    cluster: "dunning kruger effect · dunning kruger · what is the dunning kruger effect · dunning kruger curve · is the dunning kruger effect real",
    lead:
      "The Dunning–Kruger effect is the finding that people who perform worst at a task tend to overestimate how well they did, while the best performers slightly underestimate themselves. It comes from a 1999 study by David Dunning and Justin Kruger, and it is both famous and hotly debated.",
    takeaways: [
      "In simple terms: **the less skilled you are at something, the harder it can be to see how unskilled you are**, because judging the work takes the same skill as doing it.",
      "In the 1999 study, people in the bottom quarter scored around the **12th percentile** but placed themselves around the **62nd**.",
      "The popular curve with “**Mount Stupid**” and the “valley of despair” is **not** from the research. The real graph is simpler.",
      "Some researchers argue the pattern is **largely a statistical artefact**; others find a real, smaller effect. Both sides agree it is often overstated.",
      "Try the [quiz below](#try-it): guess your score first, then see the gap.",
    ],
    sections: [
      {
        id: "definition",
        h2: "What is the Dunning–Kruger bias, in plain words?",
        blocks: [
          {
            t: "p",
            text: "In short, it is a **cognitive bias in self-assessment**. People who lack skill in an area often rate their own performance as above average. The explanation Dunning and Kruger offered is a “double burden”: the knowledge you need to do a task well is the same knowledge you need to notice that you are doing it badly.",
          },
          {
            t: "p",
            text: "It is not about intelligence in general, and it does not mean “stupid people think they are smart”. Everyone is a beginner at most things. The effect describes how anyone can misjudge themselves in an area where they have little experience.",
          },
          {
            t: "h3",
            text: "Examples from everyday life",
          },
          {
            t: "ul",
            items: [
              "**A new driver** after a few weeks feels in full control, because they have not yet met the situations that would show them otherwise.",
              "**A beginner at chess** wins a few games against friends and expects to do well at a club, then finds out how much they could not see.",
              "**A first-year professional** is sure their first report is excellent; a senior colleague notices the gaps the newcomer had no way of spotting.",
              "**The opposite end:** experts often assume a task that is easy for them is easy for everyone, so they rate themselves only a little above average.",
            ],
          },
        ],
      },
      {
        id: "study",
        h2: "Where it comes from: the 1999 study",
        blocks: [
          {
            t: "p",
            text: "Justin Kruger and David Dunning, then at Cornell University, published “Unskilled and unaware of it” in 1999. Across four studies, students took tests of **humour, logical reasoning and English grammar**, then estimated how well they had done compared with their peers.",
          },
          {
            t: "p",
            text: "Dunning has said the idea was sparked by a 1995 news story about a man who robbed banks with lemon juice on his face, believing it would make him invisible to cameras. The story is a memorable illustration, but the research itself is about ordinary students misjudging ordinary tests.",
          },
          {
            t: "bars",
            title: "Bottom-quarter performers in Kruger & Dunning (1999)",
            unit: "percentile",
            items: [
              { label: "Their actual score", value: 12 },
              { label: "Where they placed themselves", value: 62, highlight: true },
            ],
            note: "Average across the studies, as summarised in the paper’s abstract. Top performers, by contrast, slightly underestimated where they stood.",
          },
          {
            t: "p",
            text: "In one study, giving low performers a short training in logic improved both their scores and the accuracy of their self-ratings. That was the authors’ main evidence that the overconfidence came from a lack of skill, not just from wanting to look good.",
          },
        ],
      },
      {
        id: "curve",
        h2: "The Dunning–Kruger curve: the real graph vs “Mount Stupid”",
        blocks: [
          {
            t: "p",
            text: "Search for the Dunning–Kruger curve and you will find a dramatic line: confidence shoots up to a peak (“Mount Stupid”), crashes into a “valley of despair”, then climbs slowly towards expertise. It is a good cartoon about learning, but **it is not what the study found**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "The research shows confidence peaks at the very start and then crashes.",
                fact: "The study measured people once. Its graph has two lines across four skill groups: actual score rises steeply, self-estimate rises only gently. The lines cross; there is no peak and no valley.",
              },
              {
                myth: "Beginners think they are better than experts.",
                fact: "Low performers rated themselves above average, but still lower than high performers rated themselves.",
              },
              {
                myth: "The effect proves that confident people are incompetent.",
                fact: "It describes a tendency in groups, not a rule for individuals. Plenty of confident people are skilled, and plenty of beginners are modest.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Two lines across four quartiles: actual percentile rising steeply from about 12 to about 86, perceived percentile rising gently from about 60 to about 75",
            caption: "The shape of the original graph: actual score vs self-estimate by skill quarter.",
            brief: "Линейный график в стиле сайта: по оси X — 4 квартиля (Bottom, 2nd, 3rd, Top), по Y — перцентиль 0–100. Линия «Actual score» круто растёт (примерно 12 → 86), линия «Perceived ability» почти плоская (примерно 60 → 75). Без «горы глупости». Подписи по-английски.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "is-it-real",
        h2: "Is it real? What the critics found",
        blocks: [
          {
            t: "p",
            text: "This is the most important question, and the honest answer is: **partly, and smaller than it is usually told**.",
          },
          {
            t: "h3",
            text: "The case that it is mostly a statistical artefact",
          },
          {
            t: "p",
            text: "Edward Nuhfer and colleagues ran simulations in 2016 and 2017 with **random numbers** in place of real self-ratings. Plotted the same way as the 1999 study, pure noise produced a very similar picture: the bottom group “overestimates”, the top group “underestimates”. Two ordinary effects are enough to create it — regression to the mean (extreme scores are partly luck) and the tendency of most people to rate themselves a bit above average.",
          },
          {
            t: "p",
            text: "In 2020 Gilles Gignac and Marcin Zajenkowski tested the idea with statistical methods that avoid this trap, using intelligence test data. They concluded that the effect is **mostly** an artefact, with at most a small real component.",
          },
          {
            t: "h3",
            text: "The case that something real remains",
          },
          {
            t: "p",
            text: "In 2021 Rachel Jansen, Anna Rafferty and Tom Griffiths collected new data on grammar and logic tests and built a model that included noise and the better-than-average tendency. Those two did not fully explain the results: low performers also seemed **less sensitive to evidence** about how well they had done.",
          },
          {
            t: "compare",
            good: {
              title: "What holds up",
              items: [
                "People are generally imperfect judges of their own performance.",
                "Low performers’ self-ratings tend to be too high on average.",
                "Feedback and training can make self-assessment more accurate.",
              ],
            },
            bad: {
              title: "What does not",
              items: [
                "The dramatic “Mount Stupid” curve.",
                "The idea that the least skilled are the most confident.",
                "Using the effect to label a particular person.",
              ],
            },
          },
        ],
      },
      {
        id: "try-it",
        h2: "Dunning–Kruger test: try it on yourself",
        blocks: [
          {
            t: "p",
            text: "You cannot reproduce a group effect with one person, but you can feel the core idea: a sense of how well you did is not the same as how well you did. Make your guess before you see a single question.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "avoid",
        h2: "How to avoid the Dunning–Kruger trap",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Check against something outside your head", text: "Scores, deadlines met, a second opinion. A feeling of confidence is information, but it is not evidence." },
              { title: "Ask for specific feedback", text: "“What would you change?” gets more useful answers than “Was it good?”." },
              { title: "Learn a little more before judging", text: "Even a short training in logic made the 1999 participants rate themselves more accurately." },
              { title: "Notice the opposite trap too", text: "Skilled people often underrate themselves. Feeling like a fraud despite good results is usually called impostor feelings — a different thing altogether." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "This is one of many shortcuts and blind spots in how we think. For a quick feel of another one, try the [Stroop test](/tests/stroop-test): knowing the trick does not stop the word from slowing you down.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "What does it mean in simple terms?",
        a: "People who are not yet good at something tend to overestimate how good they are, partly because spotting mistakes takes the same skill as avoiding them.",
      },
      {
        q: "So is it real?",
        a: "Partly. Simulations show that much of the classic pattern can come from statistical noise and the general better-than-average tendency. Some studies still find a smaller real effect in low performers.",
      },
      {
        q: "Is the “Mount Stupid” curve real?",
        a: "No. It is a popular illustration, not a result from the 1999 study, which measured people at one point in time and found no peak or valley.",
      },
      {
        q: "What is the opposite of it?",
        a: "High performers in the study slightly underestimated their standing. Feeling like a fraud despite real success is usually called impostor feelings, which is a separate idea.",
      },
      {
        q: "Does it apply to smart people?",
        a: "Yes. It is about skill in a specific area, not general intelligence. Experts in one field can be beginners — and overconfident — in another.",
      },
      {
        q: "How can I avoid it?",
        a: "Compare your sense of how you did with an objective result, ask for specific feedback and learn the basics before judging your own work.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/tests/stroop-test", title: "Stroop test", body: "See how automatic reading overrides intention." },
      { href: "/learn/do-brain-games-improve-memory", title: "Do brain games improve memory?", body: "Another popular claim checked against the research." },
      { href: "/learn/working-memory", title: "Working memory", body: "The small mental workspace every thought passes through." },
    ],
    published: "2026-11-28",
  },

  // ───────────────────────────── Pomodoro ─────────────────────────────
  {
    slug: "pomodoro-technique",
    name: "Pomodoro timer",
    blurb: "A free online Pomodoro timer, plus how the technique works and what research says about breaks.",
    title: "Pomodoro Timer Online, Free — and the Pomodoro Technique",
    description:
      "Free online Pomodoro timer, no sign-up: 25 minutes of focus, 5-minute breaks, a long break after four. How the Pomodoro Technique works and what research says.",
    h1: "Pomodoro timer and the Pomodoro Technique",
    cluster: "pomodoro timer · pomodoro technique · pomodoro · pomodoro method · online pomodoro timer · pomodoro technique for studying",
    lead:
      "Press start and work on one thing for 25 minutes. When the timer rings, take a 5-minute break. After four rounds, take a longer one. That is the whole Pomodoro Technique — the timer below runs it for you, free and without sign-up.",
    tool: "pomodoro-timer",
    takeaways: [
      "The **Pomodoro Technique** splits work into **25-minute focus blocks** (“pomodoros”) separated by **5-minute breaks**, with a **15–30-minute break** after every four.",
      "It was created by **Francesco Cirillo** in the late 1980s, who timed his studying with a tomato-shaped kitchen timer — *pomodoro* is Italian for tomato.",
      "It works mainly by making starting easy, protecting focus from interruptions and building breaks in before fatigue sets in.",
      "Direct research on the technique is limited, but studies on breaks support the idea: short scheduled breaks help people stay focused and feel less tired.",
      "25 minutes is a starting point, not a rule. Change the lengths in the timer’s settings.",
    ],
    sections: [
      {
        id: "how-it-works",
        h2: "What is the Pomodoro Technique?",
        blocks: [
          {
            t: "p",
            text: "The Pomodoro Technique is a **time management method** built around short, timed bursts of focused work. Instead of facing a vague “work on the report this afternoon”, you commit to one 25-minute block and nothing else.",
          },
          {
            t: "steps",
            items: [
              { title: "Pick one task", text: "Decide what this pomodoro is for. One task, small enough to start right now." },
              { title: "Work for 25 minutes", text: "Start the timer and stay on that task until it rings. If something else comes to mind, write it down and return to the task." },
              { title: "Take a 5-minute break", text: "Stand up, stretch, look out of a window, get water. Step away from the screen if you can." },
              { title: "Every four pomodoros, rest longer", text: "Take 15–30 minutes. Then start the next round." },
            ],
          },
          {
            t: "h3",
            text: "Why is it called “pomodoro”?",
          },
          {
            t: "p",
            text: "Francesco Cirillo developed the method as a university student in Italy in the late 1980s. To get himself to study, he set a kitchen timer shaped like a tomato — **pomodoro** in Italian — for a few minutes and promised himself to focus until it rang. The name stuck to both the method and each 25-minute block.",
          },
        ],
      },
      {
        id: "timer",
        h2: "How to use this online Pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Pause** runs the current block. The time also shows in the browser tab, so you can switch to your work window.",
              "**Skip** jumps to the next block; **Reset** restarts the current one.",
              "**Settings** change the focus, short and long break lengths and how many pomodoros come before a long break.",
              "A soft chime plays when a block ends. The dots under the clock show where you are in the round; the counter shows today’s pomodoros.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Keep this tab open in the background. The timer counts from the end time, not by ticks, so it stays accurate even when the tab is hidden.",
          },
        ],
      },
      {
        id: "why-it-works",
        h2: "Why the Pomodoro method works",
        blocks: [
          {
            t: "p",
            text: "There is surprisingly little research on the Pomodoro Technique itself. But each of its parts targets a well-known problem with focus, which is why so many people use the Pomodoro technique for focus at work and in study.",
          },
          {
            t: "table",
            head: ["Problem", "What the technique does"],
            rows: [
              ["Hard to start a big task", "25 minutes is a small, concrete commitment; starting is easier than “finishing the report”."],
              ["Constant interruptions", "Distractions are written down for later, not acted on, so attention stays on one task."],
              ["Attention fades over long stretches", "Breaks come on schedule, before you feel drained, not only after."],
              ["Switching between tasks", "One task per pomodoro means fewer costly switches. Each switch makes working memory reload the task."],
              ["Losing track of time", "Counting pomodoros shows how long things really take, which improves planning."],
            ],
          },
          {
            t: "h3",
            text: "What research says about breaks",
          },
          {
            t: "p",
            text: "In a 2011 study, Atsunori Ariga and Alejandro Lleras gave people a dull 50-minute task that required constant attention. Performance usually drops over such a long stretch. Participants who briefly switched to another task twice during the session **did not show that drop**. The authors’ explanation: short breaks let the brain “reset” the goal, so attention does not wear out.",
          },
          {
            t: "p",
            text: "A 2023 study by Felicitas Biwer and colleagues compared Pomodoro-style **fixed breaks** with breaks that university students took whenever they felt like it. With fixed breaks, students reported **less fatigue and better concentration and motivation**, while getting a similar amount of work done.",
          },
          {
            t: "callout",
            kind: "note",
            text: "So the evidence supports the general idea — regular short breaks — more than the exact numbers. Nothing magical happens at minute 25.",
          },
        ],
      },
      {
        id: "studying",
        h2: "Pomodoro technique for studying",
        blocks: [
          {
            t: "p",
            text: "Students were the technique’s first users, and it suits study well: sessions are long, distractions are everywhere and the hardest part is often starting.",
          },
          {
            t: "ul",
            items: [
              "**Plan in pomodoros:** “two pomodoros for chapter 3, one for practice questions” is easier to stick to than “revise biology”.",
              "**Test yourself in at least one pomodoro.** Answering questions from memory beats rereading for long-term learning.",
              "**Use breaks to really rest.** Scrolling a phone is still input for the brain; a walk or a glass of water is a better reset.",
              "**Spread pomodoros across days** for the same subject instead of cramming them into one evening.",
              "**Phone in another room** for the 25 minutes. It is the simplest distraction rule that works.",
            ],
          },
        ],
      },
      {
        id: "work",
        h2: "Pomodoro for work and productivity",
        blocks: [
          {
            t: "p",
            text: "At work the main enemy is interruptions: messages, meetings, “quick questions”. A running pomodoro gives you a reason to answer later.",
          },
          {
            t: "compare",
            good: {
              title: "Works well for",
              items: [
                "Writing, coding, analysis, design — deep, single-task work.",
                "Tasks you keep putting off.",
                "Admin batches: one pomodoro for all the email.",
              ],
            },
            bad: {
              title: "Fits less well",
              items: [
                "Jobs built on constant interruptions (support, on-call).",
                "Deep work that flows for an hour or more — a longer block may suit you better.",
                "Meetings and collaborative sessions.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro vs time blocking? They combine well. Time blocking decides **what** goes into each part of your day; pomodoros decide **how** you work within a block.",
          },
        ],
      },
      {
        id: "mistakes",
        h2: "Common mistakes and how to adjust",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "It has to be exactly 25 minutes.", fact: "25/5 is Cirillo’s default. Many people do better with 50/10 or 15/3. What matters is a fixed block and a real break." },
              { myth: "Skipping the break saves time.", fact: "Breaks are part of the method. Skipping them is how focus fades in the second hour." },
              { myth: "An interrupted pomodoro still counts.", fact: "In the original method, a pomodoro that was broken off is abandoned and restarted. The count shows real focus time." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "People sometimes ask whether the Pomodoro Technique helps with ADHD. Many find timed blocks useful, but questions about ADHD are best discussed with a specialist.",
          },
          {
            t: "cta",
            href: "/tests/schulte-table",
            title: "Warm up your attention",
            text: "A minute with a Schulte table is a good way to switch into focus mode before your first pomodoro.",
            button: "Try the Schulte table",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Why 25 minutes?",
        a: "It is the length Francesco Cirillo settled on: long enough to make progress, short enough that starting feels easy. There is no research showing 25 minutes is optimal, so adjust it to suit you.",
      },
      {
        q: "What should I do in the 5-minute break?",
        a: "Something that rests your attention: stand up, stretch, walk, drink water, look into the distance. Avoid starting a new task or diving into messages.",
      },
      {
        q: "What if I get interrupted during a pomodoro?",
        a: "If it can wait, note it down and return to your task. If it cannot, stop the pomodoro, deal with it and start a fresh one afterwards.",
      },
      {
        q: "How long is the long break?",
        a: "15 to 30 minutes after every four pomodoros. The timer above uses 15 minutes by default; you can change it in the settings.",
      },
      {
        q: "Is there research behind the Pomodoro Technique?",
        a: "Direct research is limited. Studies on breaks support its core idea: brief scheduled breaks help keep attention up and reduce fatigue.",
      },
      {
        q: "Does this Pomodoro timer work offline?",
        a: "Yes. Once the page is open it runs in your browser tab without an account. Your settings and today’s count are stored only in your browser.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/tests/schulte-table", title: "Schulte table test", body: "Find the numbers in order as fast as you can, eyes on the centre." },
      { href: "/games/bourdon-test", title: "Bourdon Test", body: "Find and count target symbols — a classic test of sustained attention." },
      { href: "/learn/working-memory", title: "Working memory", body: "Why switching tasks costs you focus." },
    ],
    published: "2026-11-28",
  },
];
