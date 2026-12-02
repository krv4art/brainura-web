// Articles en français (02.12.2026) : « Lecture rapide », « Améliorer sa mémoire », « Vitesse de lecture moyenne ».
// Noyaux — docs/growth/seo/pages/learn/<key>.fr.md. Principe : la réponse dans les deux premières phrases du chapeau et
// dans le bloc « L'essentiel », puis des paliers de détail. Faits et sources comme EN/IT.
// 🔒 Norme de lecture : le français a sa propre norme IReST — 195 mots/min à voix haute, 18–35 ans.

import type { Article } from "../articles";

const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const RAYNER_1998 = {
  text: "Rayner, K. (1998). Eye movements in reading and information processing: 20 years of research. Psychological Bulletin, 124(3), 372–422.",
  url: "https://doi.org/10.1037/0033-2909.124.3.372",
};
const BRYSBAERT_2019 = {
  text: "Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.",
  url: "https://doi.org/10.1016/j.jml.2019.104047",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const FR_ARTICLES: Article[] = [
  // ───────────────────────────── Lecture rapide ─────────────────────────────
  {
    key: "speed-reading",
    slug: "lecture-rapide",
    name: "Lecture rapide",
    blurb: "La lecture rapide fonctionne-t-elle ? Ce que dit la recherche et comment lire vraiment plus vite.",
    title: "Lecture rapide : techniques, exercices et ce qui marche",
    description:
      "Lecture rapide : ce que dit la recherche sur les techniques et comment lire plus vite sans comprendre moins. Avec un tableau des techniques et des exercices.",
    h1: "Lecture rapide : ce qui marche vraiment",
    cluster: "lecture rapide · lire plus vite · techniques de lecture rapide · exercices de lecture rapide",
    lead:
      "La lecture rapide fait gagner peu : avec de la pratique, vous lisez un peu plus vite, mais plusieurs fois plus vite seulement au prix de la compréhension. Voici en bref pourquoi, quelles techniques de lecture rapide les chercheurs ont mises à l'épreuve, et ce qui aide vraiment à lire plus vite.",
    takeaways: [
      "Les yeux ne glissent pas sur la ligne, ils **sautent et s'arrêtent** ; on lit pendant les arrêts, qui durent environ un quart de seconde chacun.",
      "Vous ne voyez net qu'une petite fenêtre : environ **14 à 15 lettres** à droite du point fixé. Aucun exercice ne l'élargit de façon notable.",
      "À une vitesse bien supérieure à la normale, **la compréhension baisse** : c'est la conclusion principale d'une grande synthèse de 2016.",
      "Ce qui aide vraiment est peu spectaculaire : lire davantage, enrichir son vocabulaire et ses connaissances, survoler en connaissance de cause, supprimer les distractions.",
    ],
    sections: [
      {
        id: "comment-on-lit",
        h2: "Comment fonctionne vraiment la lecture",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "dure un arrêt normal du regard : c'est là que vous lisez" },
              { value: "7–9", label: "lettres : longueur typique d'un saut des yeux en anglais" },
              { value: "14–15", label: "lettres à droite que l'œil reconnaît nettement" },
            ],
          },
          {
            t: "p",
            text: "Les yeux avancent sur la ligne par sauts rapides, les **saccades**, et s'arrêtent lors des **fixations**. Pendant un saut, nous ne percevons presque rien ; on lit pendant les arrêts. Un lecteur expérimenté fait plusieurs fixations par seconde.",
          },
          {
            t: "figure",
            id: "saccades-et-fixations",
            alt: "Schéma des mouvements des yeux le long d'une ligne : fixations en points, saccades en flèches, une régression vers l'arrière",
            caption: "Fixations (points) et saccades (flèches) sur une ligne de texte. De temps en temps, le regard revient en arrière : c'est une régression.",
            brief: "Схема 16:9: строка французского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-французски: fixation, saccade, régression.",
          },
          {
            t: "p",
            text: "À chaque fixation, seule une petite zone est nette : environ 14 à 15 lettres à droite du point fixé et quelques-unes à gauche. Au-delà, les mots sont trop flous pour être reconnus. Cette limite de l'œil est la principale raison pour laquelle les grandes promesses des formations se heurtent à un mur.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Environ 10 à 15 % des mouvements des yeux pendant la lecture vont **vers l'arrière**. Ces régressions naissent en général quand quelque chose n'a pas été compris. Elles font partie du travail de compréhension, ce n'est pas une mauvaise habitude à supprimer.",
          },
        ],
      },
      {
        id: "techniques",
        h2: "Techniques de lecture rapide : ce que dit la recherche",
        blocks: [
          {
            t: "p",
            text: "En 2016, un groupe de grands chercheurs de la lecture a examiné en détail les promesses de la lecture rapide et des formations qui la vendent. Voici comment s'en sortent les techniques les plus populaires.",
          },
          {
            t: "table",
            head: ["Technique", "Ce qu'elle promet", "Ce que montre la recherche"],
            rows: [
              ["**Lire avec le doigt ou un pointeur**", "Les yeux avancent sans à-coups", "Aide à garder le rythme et l'attention. Aucune preuve qu'on lise ainsi plusieurs fois plus vite avec une compréhension complète."],
              ["**Lire toute la ligne d'un coup**", "Utiliser la vision périphérique et saisir davantage", "La fenêtre nette fait environ 15 lettres. Les mots au-delà ne sont pas reconnus : les « voir » ne veut pas dire les lire."],
              ["**Couper la voix intérieure**", "La subvocalisation ralentit", "La voix intérieure semble aider la compréhension, surtout dans les textes difficiles."],
              ["**Applis « un mot à la fois »** (RSVP)", "Plus de mouvements des yeux inutiles", "Elles suppriment la possibilité de revenir en arrière, et la compréhension des textes difficiles baisse."],
              ["**Lecture en survol**", "Ne lire que l'essentiel", "Une stratégie légitime, à condition de savoir qu'on échange les détails contre la vitesse."],
            ],
          },
          {
            t: "compare",
            good: { title: "Résiste à l'examen", items: ["Survoler quand seul l'essentiel compte", "Un pointeur pour garder l'attention sur la page", "Parcourir les titres avant de lire"] },
            bad: { title: "Ne résiste pas à l'examen", items: ["Trois fois plus vite avec la même compréhension", "S'entraîner à « voir » toute la page d'un coup", "Supprimer la voix intérieure"] },
          },
        ],
      },
      {
        id: "lire-plus-vite",
        h2: "Comment lire plus vite : ce qui aide vraiment",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lisez davantage, et de tout", text: "Les lecteurs expérimentés sont rapides surtout parce qu'ils reconnaissent les mots d'un coup. C'est parce qu'ils les ont déjà vus très souvent." },
              { title: "Enrichissez votre vocabulaire", text: "Chaque mot inconnu est une petite halte. Moins de haltes, lecture plus rapide." },
              { title: "Construisez des connaissances sur le sujet", text: "Les sujets familiers se lisent plus vite et se comprennent mieux : il y a moins de nouveau à traiter." },
              { title: "Parcourez avant de lire", text: "Regardez les titres, le premier paragraphe et la conclusion. Si vous savez où va le texte, vous le lisez plus facilement." },
              { title: "Survolez en connaissance de cause", text: "Pour beaucoup de textes du quotidien, survoler est exactement ce qu'il faut. L'important est de savoir honnêtement que vous survolez." },
              { title: "Supprimez les distractions", text: "Relire parce que l'attention s'est envolée coûte plus que ce que n'importe quelle technique pour les yeux fait gagner." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Comparez « avant » et « après » en regardant la vitesse **et** la compréhension : prenez un texte de difficulté semblable, chronométrez, calculez les mots par minute et résumez ce que vous avez lu. Recommencez après un mois de lecture régulière.",
          },
        ],
      },
      {
        id: "exercices",
        h2: "Exercices de lecture rapide : tables de Schulte et autres entraînements",
        blocks: [
          {
            t: "p",
            text: "Les tables de Schulte et les entraînements en ligne de ce genre font partie de nombreuses méthodes de lecture rapide. Ce sont des échauffements de l'attention agréables et mesurables, et sur la table vous devenez réellement plus rapide. Mais les données ne montrent pas que la lecture avec compréhension complète en profite. Entraînez-vous donc pour le plaisir de l'exercice.",
          },
          {
            t: "cta",
            href: "/tests-cognitifs/table-de-schulte",
            title: "Table de Schulte en ligne",
            text: "Trouvez les nombres de 1 à 25 dans l'ordre le plus vite possible. Tables de 3×3 à 7×7.",
            button: "Jouer",
          },
        ],
      },
      {
        id: "idees-recues",
        h2: "La lecture rapide est-elle efficace ? Idées reçues et faits",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Avec les bonnes techniques, on lit 1 000 mots par minute en comprenant tout.", fact: "La compréhension baisse quand la vitesse dépasse de loin la normale. À très haute vitesse, il s'agit de survol." },
              { myth: "Revenir en arrière sur une ligne est une mauvaise habitude.", fact: "Les régressions font normalement partie de la lecture : elles aident à corriger les malentendus." },
              { myth: "Les applis qui affichent un mot à la fois sont le chemin le plus court pour mieux lire.", fact: "Elles suppriment la possibilité de revenir en arrière, et les textes difficiles sont moins bien compris." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Qu'est-ce que la lecture rapide ?", a: "Un ensemble de techniques qui promettent d'augmenter fortement la vitesse de lecture : pointeur, lecture de lignes entières, suppression de la subvocalisation, mots affichés un par un. Les formations promettent des vitesses multipliées." },
      { q: "La lecture rapide est-elle efficace ?", a: "Lire un peu plus vite avec la pratique, c'est possible. Plusieurs fois la vitesse normale avec la même compréhension, non : les études montrent qu'à très haute vitesse, les gens survolent le texte." },
      { q: "Comment s'appelle la lecture rapide ?", a: "On parle de lecture rapide, parfois de lecture accélérée, ou de « speed reading » en anglais. Ce sont des noms pour la même famille de techniques." },
      { q: "Quelle est la méthode de lecture rapide ?", a: "Il n'y en a pas une seule : pointeur, survol et lecture de lignes entières, suppression de la voix intérieure, présentation mot par mot (RSVP) et lecture préalable. Parmi elles, seules la gestion consciente de l'attention et le survol, quand seul l'essentiel compte, tiennent vraiment." },
      { q: "Faut-il arrêter de subvocaliser ?", a: "Les études montrent que la voix intérieure aide à comprendre, surtout les textes difficiles. Ceux qui la suppriment le paient en général en compréhension." },
      { q: "Quel résultat est réaliste ?", a: "Lire confortablement dans le haut de la fourchette normale, avec une compréhension complète. Une lecture régulière et un vocabulaire riche y amènent la plupart des gens, avec le temps." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/tests-cognitifs/table-de-schulte", title: "Table de Schulte en ligne", body: "L'entraînement de l'attention qu'adorent les méthodes de lecture rapide." },
      { href: "/tests-cognitifs/test-de-vitesse-de-lecture", title: "Test de vitesse de lecture", body: "Combien de mots par minute vous lisez, avec vérification de la compréhension." },
      { href: "/articles/ameliorer-sa-memoire", title: "Comment améliorer sa mémoire", body: "Ce qui marche et ce qui ne marche pas, d'après la recherche." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Améliorer sa mémoire ─────────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "ameliorer-sa-memoire",
    name: "Comment améliorer sa mémoire",
    blurb: "Ce que confirme la recherche, si les jeux cérébraux aident et quelles habitudes marchent le mieux.",
    title: "Améliorer sa mémoire : exercices et ce qui marche vraiment",
    description:
      "Comment améliorer sa mémoire : ce que confirme la recherche (sommeil, auto-test, révisions espacées, sport) et ce que valent les jeux pour la mémoire.",
    h1: "Comment améliorer sa mémoire : ce qui marche et ce qui ne marche pas",
    cluster: "exercices pour la mémoire · travailler sa mémoire · jeux pour la mémoire",
    lead:
      "Pour améliorer sa mémoire, ce qui marche le mieux, c'est le sommeil, l'auto-test plutôt que la relecture, les révisions espacées et une activité physique régulière. Les jeux cérébraux vous rendent meilleur au jeu lui-même, mais agissent peu sur la mémoire de tous les jours.",
    takeaways: [
      "Le **sommeil** consolide les souvenirs ; manquer de sommeil dégrade de façon fiable l'attention et l'apprentissage.",
      "L'**auto-test** (se rappeler plutôt que relire) profite davantage à la mémoire que la relecture.",
      "Les **révisions espacées** sur plusieurs jours battent le bachotage d'une traite.",
      "L'**activité aérobie** est associée à une meilleure mémoire chez les personnes âgées.",
      "Les **jeux cérébraux** améliorent de façon fiable le score au jeu, mais influencent peu la mémoire du quotidien : trois grandes sources concordent.",
    ],
    sections: [
      {
        id: "ce-qui-marche",
        h2: "Comment améliorer sa mémoire : ce qui est prouvé",
        blocks: [
          {
            t: "table",
            head: ["Habitude", "Pourquoi ça aide", "Comment commencer"],
            rows: [
              ["**Sommeil**", "La consolidation des souvenirs se fait en grande partie pendant le sommeil ; dormir peu dégrade attention et apprentissage", "Se coucher à heure fixe, surtout avant les jours où l'on doit apprendre"],
              ["**Auto-test**", "Se rappeler une information profite plus à la mémoire que la relire", "Après une lecture, fermer le livre et écrire ce qu'il vous en reste"],
              ["**Révisions espacées**", "Réviser sur plusieurs jours marche mieux que tout apprendre en une séance", "Réviser le lendemain, quelques jours après, puis une semaine plus tard"],
              ["**Activité physique**", "L'activité aérobie est associée, chez les personnes âgées, à une meilleure mémoire et à un hippocampe plus volumineux", "Marcher d'un bon pas presque tous les jours de la semaine"],
            ],
          },
          {
            t: "p",
            text: "Les liens sociaux et l'apprentissage de compétences vraiment nouvelles, comme une langue ou un instrument, sont eux aussi associés au fil des années à une meilleure santé cognitive.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Pourquoi je ne retiens plus rien ?",
            text: "Le plus souvent, la cause est banale : manque de sommeil, stress, multitâche, informations survolées plutôt qu'apprises. Ce qu'on n'a jamais vraiment encodé, on ne peut pas le retrouver. Si l'oubli change nettement par rapport à d'habitude, parlez-en à un médecin.",
          },
        ],
      },
      {
        id: "jeux",
        h2: "Les jeux pour la mémoire aident-ils vraiment ?",
        blocks: [
          { t: "p", text: "Les chercheurs distinguent deux types de progrès. La différence entre les deux résume toute l'histoire de l'entraînement cérébral." },
          {
            t: "compare",
            good: { title: "Transfert proche : fiable", items: ["Un meilleur score au jeu entraîné", "De meilleurs résultats dans des tâches très proches", "Visible au bout de quelques jours ou semaines"] },
            bad: { title: "Transfert lointain : peu de données", items: ["Retenir des noms et des rendez-vous", "Suivre une longue conversation", "L'intelligence et la vie quotidienne en général"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "adultes se sont entraînés en ligne pendant 6 semaines (2010)" },
              { value: "2 832", label: "personnes âgées suivies pendant 10 ans (ACTIVE)" },
              { value: "2016", label: "grande synthèse des données sur l'entraînement cérébral" },
            ],
          },
          {
            t: "table",
            head: ["Étude", "Ce qui a été fait", "Ce qu'on a trouvé"],
            rows: [
              ["**Owen et coll., 2010** (Nature)", "11 430 adultes se sont entraînés en ligne pendant six semaines à la mémoire, au raisonnement et à l'attention", "Des progrès dans les tâches entraînées ; dans les tests non entraînés, presque aucune amélioration, même pour les tâches proches"],
              ["**ACTIVE**, 10 ans de suivi (2014)", "2 832 personnes de plus de 65 ans ont suivi un entraînement de la mémoire, du raisonnement ou de la vitesse de traitement", "Le gain en raisonnement et en vitesse a duré ; dans le groupe mémoire, il a disparu. Tous les groupes ont déclaré moins de difficultés au quotidien (auto-évaluation)"],
              ["**Simons et coll., 2016** (synthèse)", "Des psychologues ont examiné les études citées par les entreprises d'entraînement cérébral", "Beaucoup de données sur les progrès dans les tâches entraînées, moins dans les tâches proches, presque aucune sur les capacités du quotidien"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "En 2016, l'autorité américaine de la concurrence (FTC) a en outre conclu un accord avec une entreprise d'entraînement cérébral pour des promesses publicitaires jugées non prouvées. Les grandes promesses sur la mémoire, les notes ou le ralentissement du vieillissement sont une raison d'être sceptique.",
          },
        ],
      },
      {
        id: "exercices",
        h2: "Exercices pour la mémoire : cinq minutes par jour",
        blocks: [
          { t: "p", text: "Travailler sa mémoire en cinq minutes par jour : associez les jeux cérébraux à ce que soutiennent les données. Un programme quotidien simple." },
          {
            t: "steps",
            items: [
              { title: "Échauffement avec un jeu (2 min)", text: "Choisissez celui qui vous amuse : un casse-tête, le jeu de paires ou la table de Schulte." },
              { title: "Rappelez-vous quelque chose de réel (2 min)", text: "Écrivez sans notes trois choses apprises hier. C'est l'auto-test." },
              { title: "Programmez la révision (1 min)", text: "Notez ce que vous réviserez dans quelques jours : c'est ainsi que l'espacement agit." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Si votre mémoire vous inquiète",
            text: "Les jeux ne remplacent pas une consultation. Si des changements de mémoire vous inquiètent, chez vous ou chez un proche, parlez-en à un médecin : il existe des outils validés pour cela. Méfiez-vous aussi des compléments et des « remèdes miracles » pour la mémoire : leurs promesses dépassent de loin les preuves.",
          },
        ],
      },
      {
        id: "pourquoi-jouer",
        h2: "Alors, pourquoi jouer ?",
        blocks: [
          { t: "p", text: "Un court jeu quotidien peut être en soi une bonne habitude. Il suffit de le choisir pour les bonnes raisons." },
          {
            t: "ul",
            items: [
              "**Cinq minutes d'attention réelle.** Pas de notifications, une seule tâche.",
              "**Des progrès visibles.** S'améliorer dans ce qu'on entraîne fait plaisir, et c'est un vrai progrès dans cette compétence.",
              "**Un point quotidien.** Les résultats varient avec le manque de sommeil, le stress et l'heure de la journée, et cela dit quelque chose de vous.",
              "**Le plaisir.** Un casse-tête qu'on aime vaut mieux qu'un fil d'actualité sans fin.",
            ],
          },
          {
            t: "p",
            text: "Brainura est une application d'entraînement et de loisir : nous disons que les jeux entraînent les tâches sur lesquelles ils reposent, et nous ne promettons de détecter, soigner ni prévenir quoi que ce soit.",
          },
        ],
      },
    ],
    faq: [
      { q: "Les jeux cérébraux rendent-ils la mémoire plus efficace ?", a: "Ils améliorent de façon fiable votre score aux jeux eux-mêmes et à des tâches très proches. Les données montrant qu'ils améliorent la mémoire du quotidien sont presque inexistantes." },
      { q: "Peut-on vraiment entraîner sa mémoire ?", a: "Oui, surtout la façon d'apprendre et de retrouver l'information : un bon sommeil, l'auto-test plutôt que la relecture, les révisions espacées et l'activité physique et sociale sont mieux documentés que les jeux seuls." },
      { q: "Quel exercice pour stimuler la mémoire ?", a: "Le plus efficace est simple : après avoir lu ou appris quelque chose, fermez la source et écrivez de mémoire ce qui vous en reste, puis recommencez quelques jours plus tard. Associez-le à un sommeil régulier et à la marche ou à une autre activité aérobie : l'effet s'accumule sur les semaines." },
      { q: "Comment travailler sa mémoire visuelle ?", a: "Entraîner une tâche précise, comme le jeu de paires ou retenir la position d'objets, améliore cette tâche-là. Pour que la vie quotidienne en profite, il faut des techniques conscientes : mettre en mots ce que vous voyez et imaginer une scène." },
      { q: "Combien de temps par jour consacrer aux jeux cérébraux ?", a: "Quelques minutes suffisent. Des séances courtes et régulières se tiennent plus facilement ; les longues apportent plus de fatigue que de bénéfice." },
    ],
    sources: [
      { text: "Owen, A. M., et al. (2010). Putting brain training to the test. Nature, 465(7299), 775–778.", url: "https://doi.org/10.1038/nature09042" },
      {
        text: "Rebok, G. W., et al. (2014). Ten-year effects of the Advanced Cognitive Training for Independent and Vital Elderly cognitive training trial on cognition and everyday functioning in older adults. Journal of the American Geriatrics Society, 62(1), 16–24.",
        url: "https://doi.org/10.1111/jgs.12607",
      },
      { text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.", url: "https://doi.org/10.1177/1529100616661983" },
      { text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
      {
        text: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
        url: "https://doi.org/10.1037/0033-2909.132.3.354",
      },
      { text: "Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.", url: "https://doi.org/10.1038/nrn2762" },
      {
        text: "Erickson, K. I., et al. (2011). Exercise training increases size of hippocampus and improves memory. Proceedings of the National Academy of Sciences, 108(7), 3017–3022.",
        url: "https://doi.org/10.1073/pnas.1015950108",
      },
    ],
    related: [
      { href: "/tests-cognitifs/test-de-memoire", title: "Test de mémoire en ligne", body: "L'empan de la mémoire à court terme et de travail en deux minutes." },
      { href: "/articles/memoire-de-travail", title: "Mémoire de travail", body: "Ce qu'est la mémoire de travail et ce qui la fait progresser." },
      { href: "/jeux-cerebraux/jeu-de-paires", title: "Jeu de paires en ligne", body: "Un jeu de mémoire avec des cartes, à jouer directement." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Vitesse de lecture moyenne ─────────────────────────────
  {
    key: "average-reading-speed",
    slug: "vitesse-de-lecture-moyenne",
    name: "Vitesse de lecture moyenne",
    blurb: "Combien de mots par minute lit un adulte, et de quoi cela dépend.",
    title: "Vitesse de lecture moyenne : combien de mots par minute ?",
    description:
      "Vitesse de lecture moyenne d'un adulte en français : ce que disent les études, combien de temps pour lire 100 pages et que penser des « 1 000 mots par minute ».",
    h1: "Vitesse de lecture moyenne : combien de mots par minute lit un adulte",
    cluster: "vitesse de lecture moyenne · mots par minute · vitesse de lecture adulte · temps de lecture 100 pages",
    lead:
      "La vitesse de lecture moyenne à voix haute d'un adulte en français est de **195 mots par minute** : c'est ce qu'ont lu les 18–35 ans dans l'étude internationale IReST. En lecture silencieuse, la plupart lisent plus vite. Vous trouverez ici d'où viennent ces chiffres, combien de temps prennent les textes du quotidien et que penser des « 1 000 mots par minute ».",
    takeaways: [
      "Le français a sa propre norme, mesurée avec soin : **195 mots par minute** à voix haute, adultes de 18 à 35 ans (IReST, 2012).",
      "En anglais, c'est 228 à voix haute : non que les anglophones lisent plus vite, mais parce que les mots anglais sont en moyenne **plus courts**.",
      "En lecture silencieuse, on lit plus vite. Pour l'anglais, une grande synthèse donne **238** mots par minute en silence. Ces chiffres ne se transposent pas directement d'une langue à l'autre.",
      "Lire beaucoup plus vite que la norme, c'est survoler : la vitesse se paie en compréhension.",
      "Votre propre chiffre, vous l'obtenez avec le [test de vitesse de lecture](/tests-cognitifs/test-de-vitesse-de-lecture), en deux minutes environ.",
    ],
    sections: [
      {
        id: "chiffres",
        h2: "Vitesse de lecture adulte : les chiffres",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "195", label: "mots par minute, français à voix haute" },
              { value: "228", label: "mots par minute, anglais à voix haute" },
              { value: "17", label: "langues mesurées de la même façon (IReST)" },
              { value: "238", label: "mots par minute, anglais en silence (synthèse de 2019)" },
            ],
          },
          {
            t: "p",
            text: "Les chiffres viennent de l'**étude IReST** (Trauzettel-Klosinski et Dietz, 2012) : des textes documentaires de difficulté égale dans 17 langues, lus à voix haute par des locuteurs natifs de chaque langue. C'est la comparaison la plus propre entre les normes de lecture de langues différentes, et le français y figure depuis le début.",
          },
          {
            t: "bars",
            title: "Lecture à voix haute, adultes de 18 à 35 ans",
            unit: "mots/min",
            items: [
              { label: "Français", value: 195, highlight: true },
              { label: "Allemand", value: 179 },
              { label: "Italien", value: 188 },
              { label: "Espagnol", value: 218 },
              { label: "Anglais", value: 228 },
            ],
            note: "Source : IReST (2012), Table 2. L'écart entre langues tient surtout à la longueur des mots, pas à la « vitesse » des lecteurs.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Pourquoi « à voix haute » ?",
            text: "La lecture à voix haute se mesure plus simplement et plus honnêtement : on entend que chaque mot a vraiment été lu. La lecture silencieuse est plus rapide. Pour l'anglais, il existe une norme de **238 mots par minute** en silence (synthèse de Brysbaert, 2019, 190 études) ; pour le français, il n'existe pas de synthèse aussi vaste.",
          },
        ],
      },
      {
        id: "100-pages",
        h2: "Combien de temps pour lire 100 pages ?",
        blocks: [
          {
            t: "p",
            text: "Les mots par minute restent abstraits. Voici ce qu'ils donnent pour les textes du quotidien. Une page de livre de poche compte environ 250 à 300 mots, mais la densité dépend beaucoup de l'édition.",
          },
          {
            t: "table",
            caption: "Temps de lecture à deux vitesses",
            head: ["Texte", "Mots", "190 mots/min", "250 mots/min"],
            rows: [
              ["Une page de livre", "≈ 250", "≈ 1 min 20 s", "≈ 1 min"],
              ["Article de journal", "≈ 700", "≈ 4 min", "≈ 3 min"],
              ["Long reportage de magazine", "≈ 4 500", "≈ 24 min", "≈ 18 min"],
              ["**100 pages de roman**", "≈ 25 000", "≈ 2 h 10 min", "≈ 1 h 40 min"],
              ["Court roman", "≈ 50 000", "≈ 4 h 25 min", "≈ 3 h 20 min"],
              ["Gros roman", "≈ 120 000", "≈ 10 h 30 min", "≈ 8 h"],
            ],
            note: "Calcul simple : mots ÷ mots par minute. Dans la vraie vie, il y a des pauses, des relectures et des passages difficiles.",
          },
          {
            t: "p",
            text: "À une vitesse moyenne, vous lisez environ **40 à 60 pages par heure** d'un livre ordinaire : 100 pages demandent donc à peu près deux heures. Un essai difficile peut facilement diviser ce rythme par deux : c'est normal et ce n'est pas le signe d'une lecture lente.",
          },
        ],
      },
      {
        id: "but",
        h2: "La vitesse de lecture dépend de pourquoi vous lisez",
        blocks: [
          { t: "p", text: "Il n'existe pas une seule vitesse de lecture. La même personne lit de façon très différente selon la tâche. Aucun mode n'est mauvais : ce sont des outils différents." },
          {
            t: "table",
            head: ["Type de lecture", "Vitesse", "Ce qu'elle apporte"],
            rows: [
              ["**Étude** : lire pour retenir", "Plus lente que d'habitude", "Détails, liens, souvenir durable"],
              ["**Lecture normale** avec compréhension", "Votre vitesse habituelle", "Compréhension complète du texte"],
              ["**Survol** : titres, premières phrases, mots-clés", "Beaucoup plus rapide", "L'idée générale ; les détails se perdent"],
              ["**Recherche** d'une donnée ou d'un nom", "La plus rapide", "Une réponse et pas grand-chose de plus"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Décidez d'abord : est-ce que j'étudie, je lis ou je survole ? Un choix conscient est le moyen le plus simple de passer moins de temps sans perdre l'essentiel.",
          },
        ],
      },
      {
        id: "facteurs",
        h2: "Ce qui accélère et ce qui ralentit la lecture",
        blocks: [
          {
            t: "ul",
            items: [
              "**Le texte.** Un sujet familier, des mots fréquents et des phrases courtes se lisent vite ; les textes techniques, les longues phrases et les mots nouveaux ralentissent tout le monde.",
              "**Vocabulaire et pratique.** Les grands lecteurs reconnaissent plus de mots d'un coup, et la lecture fluide repose justement sur cette reconnaissance immédiate.",
              "**Connaissances sur le sujet.** Plus vous en savez, moins le texte contient de nouveautés, et plus vous avancez vite.",
              "**Attention.** Une bonne partie de la « lecture lente » est de la relecture après que les pensées sont parties ailleurs.",
              "**Langue.** Les mots français sont plus longs que les mots anglais : à compétence égale, on compte donc moins de « mots par minute » en français.",
              "**Écran ou papier.** En vitesse, l'écart est en général faible, mais la compréhension de longs textes documentaires est souvent un peu meilleure sur papier, surtout quand le temps presse.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Illustration des facteurs qui changent la vitesse de lecture : difficulté du texte, vocabulaire, attention",
            caption: "Ce qui change la vitesse de lecture, c'est surtout le texte et la familiarité avec lui, pas les yeux.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-французски.",
          },
        ],
      },
      {
        id: "idees-recues",
        h2: "Idées reçues sur la vitesse de lecture moyenne",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Un adulte normal lit 300 mots par minute et plus.", fact: "Même pour l'anglais, où les mots sont plus courts, la meilleure estimation pour la lecture silencieuse est d'environ 238 mots par minute. À voix haute, en français, c'est 195." },
              { myth: "Avec de l'entraînement, n'importe qui peut lire 1 000 mots par minute en comprenant tout.", fact: "La recherche sur la lecture constate un compromis : bien au-delà de la vitesse normale, la compréhension baisse. Les très hautes vitesses relèvent du survol." },
              { myth: "Prononcer les mots dans sa tête est une mauvaise habitude.", fact: "La voix intérieure semble aider la compréhension, surtout dans les textes difficiles. Ceux qui la suppriment le paient en général en compréhension." },
            ],
          },
          { t: "p", text: "Les techniques de lecture rapide, une à une, sont analysées dans l'article sur la [lecture rapide](/articles/lecture-rapide)." },
        ],
      },
      {
        id: "mesurer",
        h2: "Comment calculer votre vitesse de lecture",
        blocks: [
          {
            t: "cta",
            href: "/tests-cognitifs/test-de-vitesse-de-lecture",
            title: "La voie rapide : notre test de lecture",
            text: "Un court texte en français, un chrono invisible et trois questions : la vitesse ne compte qu'avec la compréhension.",
            button: "Faire le test",
          },
          { t: "h3", text: "Ou à la main, avec n'importe quel livre" },
          {
            t: "steps",
            items: [
              { title: "Prenez de la prose ordinaire", text: "Une page d'un roman ou d'un essai que vous ne connaissez pas. Ni manuel ni poésie." },
              { title: "Comptez les mots", text: "Comptez les mots de trois lignes pleines, faites la moyenne et multipliez par le nombre de lignes de la page." },
              { title: "Lisez pendant une minute", text: "Lancez un minuteur et lisez à votre rythme habituel, comme si vous vouliez retenir le contenu." },
              { title: "Calculez", text: "Mots lus ÷ minutes = vos mots par minute." },
              { title: "Vérifiez", text: "Résumez ce que vous avez lu en deux phrases. Une vitesse sans compréhension n'est pas une vitesse de lecture." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Combien de mots par minute un adulte doit-il lire ?", a: "« Doit » n'est pas le bon mot : les normes pour adultes décrivent une moyenne, pas une obligation. À voix haute, les adultes de 18 à 35 ans lisent des textes français à 195 mots par minute en moyenne ; en silence, plus vite. Une bonne vitesse est celle à laquelle vous comprenez et retenez ce que vous lisez." },
      { q: "Quel est le temps de lecture moyen pour 100 pages ?", a: "Environ deux heures à une vitesse moyenne, pour un livre ordinaire d'environ 250 mots par page. Comptez plutôt 1 h 40 si vous lisez vite, et bien plus pour un texte dense ou technique." },
      { q: "Et chez les enfants (CP, CM2) ?", a: "Les repères de vitesse de lecture à l'école concernent les enfants, la lecture à voix haute et l'évaluation en classe. Ils augmentent d'année en année et n'ont rien à voir avec les normes pour adultes." },
      { q: "Peut-on augmenter sa vitesse de lecture ?", a: "Lire davantage, enrichir son vocabulaire et lire sur des sujets familiers rendent la lecture plus rapide et plus facile. Les techniques qui promettent le triple transforment en général la lecture en survol." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/tests-cognitifs/test-de-vitesse-de-lecture", title: "Test de vitesse de lecture", body: "Vos mots par minute, avec vérification de la compréhension." },
      { href: "/articles/lecture-rapide", title: "Lecture rapide", body: "Ce que révèlent les mouvements des yeux sur la lecture rapide." },
      { href: "/jeux-cerebraux/lecture-en-miroir", title: "Lecture en miroir", body: "Lisez un texte reflété et répondez à une question." },
    ],
    published: "2026-12-02",
  },
];
