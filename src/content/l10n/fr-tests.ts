// Pages des tests en français (fr.brainura.app, 02.12.2026, décision du propriétaire : même ensemble de pages que
// en/ru/uk/de/es/pt/it). Noyaux — docs/growth/seo/pages/tests/<key>.fr.md, état — STATUS_fr.md (dépôt de l'appli).
// Fréquences : Google Keyword Planner, France, 01.12.2026 (semantics_fr.md).
// Principe : au-dessus de la ligne de flottaison, l'outil et une ligne sur quoi faire ; en dessous, des paliers de détail.
// Faits et sources comme en EN/IT. Vouvoiement (comme dans l'appli), guillemets « », espaces fines avant ? ! ;

import type { TestPageContent } from "./index";

const U = "2026-12-02";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

/** Adresses françaises (pour les liens dans le texte). */
const P = {
  schulte: "/tests-cognitifs/table-de-schulte",
  reaction: "/tests-cognitifs/test-de-reaction",
  stroop: "/tests-cognitifs/test-de-stroop",
  memory: "/tests-cognitifs/test-de-memoire",
  reading: "/tests-cognitifs/test-de-vitesse-de-lecture",
  speedReading: "/articles/lecture-rapide",
  avgReading: "/articles/vitesse-de-lecture-moyenne",
  memoryArticle: "/articles/ameliorer-sa-memoire",
  workingMemory: "/articles/memoire-de-travail",
  mirrorReading: "/jeux-cerebraux/lecture-en-miroir",
};

export const FR_TESTS: TestPageContent[] = [
  // ───────────────────────── Table de Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "table-de-schulte",
    name: "Table de Schulte",
    blurb: "Trouvez les nombres de 1 à 25 dans l'ordre. L'exercice classique d'attention et de recherche visuelle.",
    title: "Table de Schulte en ligne : exercice d'attention gratuit",
    description:
      "Table de Schulte en ligne : trouvez les nombres dans l'ordre sur une grille de 3×3 à 7×7, chrono en main. Mode d'emploi et exercice de vision périphérique.",
    h1: "Table de Schulte en ligne",
    lead:
      "Trouvez les nombres de 1 à 25 dans l'ordre, le plus vite possible : choisissez la grille, appuyez sur « Commencer » et touchez les nombres l'un après l'autre. Les erreurs sont comptées, mais n'arrêtent pas le chrono.",
    sections: [
      {
        id: "definition",
        h2: "Qu'est-ce qu'une table de Schulte ?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "la table classique, nombres de 1 à 25" },
              { value: "3×3 – 7×7", label: "les tailles proposées sur cette page" },
              { value: "≈ 5 min", label: "par jour suffisent largement" },
            ],
          },
          {
            t: "p",
            text: "Un carré rempli de nombres placés au hasard : il faut les retrouver dans l'ordre croissant. La table (on dit aussi tableau ou grille de Schulte) porte le nom du psychiatre allemand Walter Schulte et servait d'abord à observer l'attention : à quelle vitesse une personne entre dans la tâche, si son rythme reste stable et quand la fatigue arrive.",
          },
          {
            t: "p",
            text: "Aujourd'hui, la table sert surtout d'entraînement : dans les méthodes de lecture rapide, elle habitue les yeux à saisir davantage d'un seul regard, et beaucoup l'utilisent simplement comme court échauffement de l'attention avant de travailler ou de réviser.",
          },
        ],
      },
      {
        id: "mode-emploi",
        h2: "Mode d'emploi pas à pas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Choisissez la grille", text: "Pour débuter, 3×3 ou 4×4 conviennent ; la version classique est 5×5." },
              { title: "Appuyez sur « Commencer »", text: "Les nombres apparaissent et le chrono démarre." },
              { title: "Touchez dans l'ordre", text: "D'abord le 1, puis le 2, le 3 et ainsi de suite jusqu'au dernier. Les nombres trouvés s'estompent." },
              { title: "Regardez le résultat", text: "Au dernier nombre, le chrono s'arrête et affiche le temps et les erreurs." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Le regard au centre",
            text: "Dans les grilles de côté pair (4×4, 6×6), un petit point rouge marque le centre ; dans les grilles impaires, c'est la case centrale. Gardez le regard à cet endroit et cherchez le nombre suivant avec la vision périphérique, au lieu de balayer les cases une à une.",
          },
        ],
      },
      {
        id: "programme",
        h2: "Comment s'entraîner : un programme simple sur une semaine",
        blocks: [
          {
            t: "table",
            head: ["Jour", "Quoi faire", "À quoi ça sert"],
            rows: [
              ["1–2", "Deux ou trois tables 4×4, sans vous presser", "Prendre le rythme : centre, regard, ordre"],
              ["3–4", "Trois tables 5×5", "La taille classique, votre premier record"],
              ["5", "Une 5×5 et une 6×6", "Vérifier que le progrès n'est pas un hasard"],
              ["6–7", "De trois à cinq tables 5×5 à l'heure de votre choix", "Comparer le matin et le soir"],
            ],
            note: "Un exemple, pas une règle : la régularité compte plus que le nombre de tables.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Erreurs fréquentes",
            text: "Courir après le temps au détriment de la précision, fixer chaque nombre au lieu d'utiliser la vision périphérique, et continuer alors que la fatigue fait déjà baisser le résultat.",
          },
        ],
      },
      {
        id: "vision-peripherique",
        h2: "Exercice de vision périphérique : comment aller plus vite",
        blocks: [
          {
            t: "ul",
            items: [
              "**Détendez le regard.** Sauter d'une case à l'autre est lent ; un regard souple posé au centre aide à remarquer les nombres sur les bords.",
              "**Embrassez d'abord toute la table.** Avant de chercher le 1, laissez vos yeux parcourir l'ensemble : certaines positions vous resteront en tête d'elles-mêmes.",
              "**Gardez un rythme régulier.** La précipitation entraîne des erreurs et vous fait chercher des nombres déjà touchés. La précision d'abord, la vitesse suit.",
              "**Passez à une grille plus grande quand c'est facile.** Si la 5×5 se fait sans effort, essayez la 6×6 puis la 7×7.",
              "**Arrêtez-vous tant que vous progressez.** Trois à cinq tables suffisent ; si le temps remonte, c'est le signal pour arrêter.",
            ],
          },
          {
            t: "p",
            text: "Si vous faites cet exercice pour la [lecture rapide](/articles/lecture-rapide), lisez aussi ce que la recherche en dit : la vision périphérique a des limites que l'entraînement ne repousse pas.",
          },
        ],
      },
      {
        id: "rouge-noir",
        h2: "La table rouge et noire de Gorbov et les autres variantes",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Principe", "Ce qu'elle ajoute"],
            rows: [
              ["**Lettres**", "L'alphabet à la place des nombres", "Un nouvel ordre à chercher"],
              ["**À rebours**", "De 25 à 1", "Casse l'habitude de compter en avançant"],
              ["**Table rouge et noire** (Gorbov-Schulte)", "Nombres de deux couleurs : les noirs dans l'ordre croissant, les rouges dans l'ordre décroissant, en alternance", "Basculer l'attention entre deux tâches"],
            ],
          },
          {
            t: "p",
            text: "La table rouge et noire de Gorbov passe pour bien plus difficile que la version normale : il faut tenir deux comptes à la fois, et c'est déjà un exercice de flexibilité de l'attention. Ces variantes ont un intérêt quand la version classique est devenue facile.",
          },
        ],
      },
      {
        id: "benefices",
        h2: "Ce que cet exercice apporte, et ce qu'il n'apporte pas",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Apporte",
              items: ["Une recherche des nombres de plus en plus rapide", "Un échauffement court et honnête de l'attention", "Un moyen de voir l'effet du sommeil et de la fatigue sur la concentration"],
            },
            bad: {
              title: "N'apporte pas (d'après les données actuelles)",
              items: ["Une lecture nettement plus rapide à compréhension égale", "Une meilleure attention au quotidien, en dehors de la table"],
            },
          },
          {
            t: "p",
            text: "Une synthèse des travaux sur la lecture montre que les exercices pour les yeux ne font pas lire beaucoup plus vite sans perte de compréhension. Et une synthèse sur l'entraînement cérébral a constaté que les progrès restent surtout cantonnés à la tâche entraînée. Voyez donc la table comme un entraînement de l'attention, pas comme un raccourci vers la lecture rapide.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Un autre exercice d'attention",
            text: "Le test de Stroop : indiquez la couleur de l'encre, pas le mot, et voyez comment la lecture automatique vient vous gêner.",
            button: "Faire le test",
          },
          {
            t: "p",
            text: "Pour mesurer la vitesse pure, essayez le [test de réaction](/tests-cognitifs/test-de-reaction).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce qu'une table de Schulte ?",
        a: "Une table carrée (en version classique 5×5) avec les nombres de 1 à 25 placés au hasard. Il faut les trouver et les montrer dans l'ordre croissant le plus vite possible. On l'utilise pour entraîner l'attention, la recherche visuelle et la vision périphérique.",
      },
      {
        q: "À quoi sert la table de Schulte ?",
        a: "Surtout à travailler la recherche visuelle et la stabilité de l'attention : vous apprenez à trouver vite le bon nombre parmi d'autres qui se ressemblent. On dit souvent qu'elle élargit le champ visuel, mais il n'existe pas de preuve convaincante. Il est plus honnête de parler d'un entraînement à cette tâche précise.",
      },
      {
        q: "Quel est un bon temps pour une table 5×5 ?",
        a: "Pour les versions en ligne, il n'existe pas de norme commune : le temps dépend de l'appareil, de la taille de la grille et de la façon dont vous touchez l'écran. Lors des premiers entraînements, le résultat s'améliore en général vite : regardez donc votre record personnel plutôt que de vous comparer aux autres.",
      },
      {
        q: "Combien de temps s'entraîner chaque jour ?",
        a: "Quelques tables, soit environ 5 minutes par jour, suffisent. Des séances courtes et régulières marchent mieux qu'une longue, et quand la fatigue arrive, le temps cesse de s'améliorer.",
      },
      {
        q: "La table de Schulte aide-t-elle à lire plus vite ?",
        a: "Dans les méthodes de lecture rapide, elle sert à habituer les yeux à saisir davantage d'un regard. Les chercheurs qui étudient la lecture restent sceptiques : à elle seule, elle ne fait pas lire plus vite à compréhension égale. C'est un entraînement de l'attention, pas un raccourci pour lire vite.",
      },
      {
        q: "Où regarder : bouger les yeux ou les garder au centre ?",
        a: "Le conseil classique est de garder le regard près du centre et de chercher les nombres avec la vision périphérique. Commencez par une recherche libre et essayez le regard fixe au centre quand vous devenez plus rapide.",
      },
      {
        q: "Qu'est-ce que la table rouge et noire ?",
        a: "Une variante plus difficile (table de Gorbov-Schulte) avec des nombres de deux couleurs. Il faut montrer en alternance les noirs dans l'ordre croissant et les rouges dans l'ordre décroissant, en passant sans cesse d'une tâche à l'autre.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Les tables de Schulte chaque jour, dans votre poche",
      body: "Le jeu « Tables de Schulte » de Brainura progresse avec vous niveau après niveau, avec 25 autres courts jeux pour la mémoire, l'attention et la logique. Sans publicité.",
    },
    updated: U,
  },

  // ───────────────────────── Test de réaction ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-de-reaction",
    name: "Test de réaction",
    blurb: "Touchez dès que le cadre devient vert. Cinq essais, votre moyenne en millisecondes.",
    title: "Test de réaction : mesurez votre temps de réaction",
    description:
      "Test temps de réaction gratuit : cliquez dès que le cadre passe au vert et mesurez vos réflexes en ms. Temps de réaction moyen et ce qui l'influence.",
    h1: "Test de réaction en ligne : votre temps de réaction",
    lead:
      "Attendez que le cadre devienne vert, puis cliquez le plus vite possible (ou touchez l'écran, ou appuyez sur la barre d'espace). En cinq essais, ce test de réflexe vous donne votre temps de réaction moyen en millisecondes. Gratuit, sans inscription.",
    sections: [
      {
        id: "fonctionnement",
        h2: "Test de réaction : comment fonctionne ce test temps de réaction",
        blocks: [
          { t: "p", text: "C'est un test de **réaction simple** : un signal, une réponse." },
          {
            t: "steps",
            items: [
              { title: "Lancez", text: "Cliquez sur le cadre : il devient rouge." },
              { title: "Attendez", text: "Entre 1,5 et 4,5 secondes : impossible de deviner le moment à l'avance." },
              { title: "Cliquez sur le vert", text: "Le chrono démarre quand le cadre passe au vert et s'arrête à votre clic, toucher ou touche." },
              { title: "Cinq fois", text: "Vous voyez chaque temps, l'essai le plus rapide, le plus lent et la moyenne." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Pour un test de réaction honnête, regardez la **moyenne**, pas les clics isolés : un coup de chance ne dit rien, cinq essais d'affilée lissent le hasard. Votre meilleure moyenne est enregistrée dans ce navigateur.",
          },
        ],
      },
      {
        id: "normale",
        h2: "Temps de réaction humain : quelle est la normale ?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "à la lumière, en laboratoire" },
              { value: "≈ 160 ms", label: "au son, en laboratoire" },
              { value: "250–350 ms", label: "typique dans un test sur navigateur" },
            ],
          },
          {
            t: "p",
            text: "On mesure le temps de réaction humain depuis plus de 150 ans. Les synthèses des études de laboratoire donnent, pour des étudiants, environ 190 ms à un signal lumineux et 160 ms à un son, mesurés avec des appareils qui n'ajoutent presque aucun délai.",
          },
          {
            t: "p",
            text: "Un test en ligne affiche toujours davantage. Un écran à 60 Hz ne redessine l'image que toutes les 16,7 ms, le navigateur met du temps à afficher le vert, et la souris, le clavier et surtout l'écran tactile ajoutent leur propre délai. Chez une même personne, l'écart entre deux appareils peut atteindre 30 à 60 ms.",
          },
          {
            t: "table",
            head: ["Moyenne dans ce test", "Ce que cela signifie en général"],
            rows: [
              ["Moins de 200 ms", "Très rapide, ou matériel très réactif (souris filaire, écran à haute fréquence)"],
              ["200–250 ms", "Réaction rapide"],
              ["250–350 ms", "La fourchette typique des tests sur navigateur"],
              ["Plus de 350 ms", "Plus lent que d'habitude : souvent le téléphone, la fatigue ou la distraction"],
            ],
            note: "Un repère, pas une norme. Le test ne remplace pas un avis médical : le résultat ne dit rien de votre santé.",
          },
        ],
      },
      {
        id: "lumiere-son",
        h2: "Lumière ou son : à quoi réagit-on le plus vite ?",
        blocks: [
          {
            t: "p",
            text: "Nous réagissons plus vite aux sons qu'à la lumière : en laboratoire, environ 160 ms contre 190 ms. Un test de temps de réaction auditif donne donc toujours de meilleurs chiffres qu'un test visuel, et les résultats de tests différents ne se comparent pas directement.",
          },
          {
            t: "p",
            text: "Ici, le signal est visuel : le cadre change de couleur. L'écran, la distance à laquelle vous le regardez et la lumière de la pièce comptent donc aussi.",
          },
        ],
      },
      {
        id: "facteurs",
        h2: "Ce qui influence le temps de réaction",
        blocks: [
          {
            t: "table",
            head: ["Facteur", "Effet"],
            rows: [
              ["**Sommeil**", "Manquer de sommeil ralentit la réaction de façon fiable, la rend plus irrégulière et provoque des trous d'attention."],
              ["**Âge**", "Une analyse portant sur des milliers d'adultes au Royaume-Uni a montré que la réaction simple ralentit progressivement avec l'âge et que les écarts entre personnes grandissent."],
              ["**Attention**", "Une pensée qui s'égare, un téléphone qui vibre ou une longue série coûtent des millisecondes."],
              ["**Échauffement**", "Les premiers essais d'une série sont en général les plus lents."],
              ["**Appareil**", "Fréquence de l'écran, délai de saisie et charge du navigateur."],
            ],
          },
        ],
      },
      {
        id: "simple-choix",
        h2: "Réaction simple et réaction de choix",
        blocks: [
          {
            t: "table",
            head: ["Tâche", "Ce que le cerveau doit faire", "Exemple"],
            rows: [
              ["**Simple**", "Repérer un signal et donner une réponse", "Ce test"],
              ["**De choix**", "Choisir une réponse parmi plusieurs : le temps de décision augmente avec le nombre d'options (loi de Hick, 1952)", "Une touche différente pour chaque couleur"],
              ["**Avec interférence**", "En plus, freiner une réponse automatique erronée", "[Test de Stroop](/tests-cognitifs/test-de-stroop)"],
            ],
          },
        ],
      },
      {
        id: "resultat-honnete",
        h2: "Comment obtenir un résultat honnête",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Préparez-vous", text: "Posez le doigt sur le bouton de la souris, le pavé tactile ou la barre d'espace." },
              { title: "Allégez l'ordinateur", text: "Fermez les onglets lourds et désactivez le mode économie d'énergie du portable." },
              { title: "Échauffez-vous", text: "Faites une série d'essai et ne comptez que les deux ou trois suivantes." },
              { title: "Comparez ce qui est comparable", text: "Uniquement avec vos propres résultats, sur le même appareil." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Et le temps de réaction du code de la route ?",
            text: "Pour calculer la distance d'arrêt, le code de la route retient en général un temps de réaction d'environ une seconde. Ce n'est pas une contradiction avec les 250 ms de ce test : au volant, il faut d'abord percevoir un danger inattendu, le reconnaître et décider de freiner, puis déplacer le pied vers la pédale. Ici, vous attendez un seul signal connu, le doigt déjà prêt.",
          },
        ],
      },
      {
        id: "ameliorer",
        h2: "Peut-on améliorer son temps de réaction ?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Celui qui entraîne ses réflexes dans un jeu devient plus rapide en tout.",
                fact: "Vous devenez plus rapide dans la tâche que vous entraînez. Les preuves d'un transfert vers des capacités quotidiennes très différentes sont bien plus minces.",
              },
            ],
          },
          {
            t: "p",
            text: "Les bases fiables d'une bonne réactivité sont le sommeil, une activité physique régulière et moins de distractions. Si ce genre de défi vous plaît, Brainura propose le jeu « Réflexe » et 25 autres courts jeux pour la mémoire, l'attention, la rapidité et la logique ; la difficulté s'adapte à vous.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un bon temps de réaction ?",
        a: "Dans un test sur navigateur comme celui-ci, une moyenne sous 250 ms est considérée comme rapide, et beaucoup de gens se situent entre 250 et 350 ms. L'appareil ajoute son propre délai : le chiffre sert surtout à comparer vos résultats sur le même écran avec la même souris.",
      },
      {
        q: "Quel est le temps de réaction moyen d'un humain, en ms ?",
        a: "Dans les études de laboratoire avec des appareils dédiés, la réaction visuelle simple des jeunes adultes est d'environ 190 à 250 ms, et un peu plus rapide en général pour un son que pour une lumière. Dans les tests sur navigateur, la valeur est plus élevée à cause du délai de l'écran et de la saisie.",
      },
      {
        q: "Pourquoi la réaction est-elle plus lente sur téléphone ?",
        a: "L'écran tactile et l'affichage du smartphone ajoutent un délai entre le changement de couleur et l'enregistrement du toucher. Les meilleurs chiffres s'obtiennent sur ordinateur, avec une souris filaire et un écran à haute fréquence de rafraîchissement.",
      },
      {
        q: "Les réflexes ralentissent-ils avec l'âge ?",
        a: "En moyenne, oui. De grandes études montrent que la réaction simple ralentit progressivement au cours de la vie adulte, plus nettement à un âge avancé, et que les différences entre personnes sont importantes.",
      },
      {
        q: "Comment améliorer son temps de réaction ?",
        a: "Le résultat à un test donné s'améliore en général avec la pratique, un bon sommeil et un court échauffement. Qu'entraîner une tâche aide dans des situations quotidiennes très différentes est beaucoup moins clair : voyez-le comme une compétence amusante, pas comme une panacée.",
      },
      {
        q: "Que se passe-t-il si je clique trop tôt ?",
        a: "L'essai ne compte pas et le tour recommence. L'attente avant le vert est aléatoire (de 1,5 à 4,5 secondes) : deviner ne sert à rien.",
      },
      {
        q: "Pourquoi, en athlétisme, une réaction de moins de 0,1 seconde est-elle un faux départ ?",
        a: "D'après le règlement de l'athlétisme, une réaction au coup de pistolet plus rapide que 0,100 s est un faux départ : on considère qu'une vraie réponse au son ne peut pas être aussi rapide, donc l'athlète a anticipé le départ.",
      },
    ],
    sources: [
      { text: "Kosinski, R. J. (2013). A Literature Review on Reaction Time. Clemson University." },
      {
        text: "Der, G., & Deary, I. J. (2006). Age and sex differences in reaction time in adulthood: results from the United Kingdom Health and Lifestyle Survey. Psychology and Aging, 21(1), 62–73.",
        url: "https://doi.org/10.1037/0882-7974.21.1.62",
      },
      {
        text: "Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology, 4(1), 11–26.",
        url: "https://doi.org/10.1080/17470215208416600",
      },
      {
        text: "Lim, J., & Dinges, D. F. (2008). Sleep deprivation and vigilant attention. Annals of the New York Academy of Sciences, 1129, 305–322.",
        url: "https://doi.org/10.1196/annals.1417.002",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Entraînez vos réflexes chaque jour",
      body: "Brainura propose le jeu « Réflexe » et 25 autres courts jeux pour la mémoire, l'attention et la logique. Cinq minutes par jour, sans publicité.",
    },
    updated: U,
  },

  // ───────────────────────── Test de Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-de-stroop",
    name: "Test de Stroop",
    blurb: "Indiquez la couleur de l'encre, pas le mot. Mesurez votre effet Stroop.",
    title: "Test de Stroop en ligne gratuit : votre effet Stroop",
    description:
      "Faites le test de Stroop en ligne : indiquez la couleur de l'encre, pas le mot. Votre effet Stroop en millisecondes, et pourquoi la lecture vient vous gêner.",
    h1: "Test de Stroop en ligne",
    lead:
      "Un nom de couleur est écrit dans une encre colorée. Cliquez sur la **couleur de l'encre**, pas sur ce que vous lisez. Cela paraît facile, jusqu'à ce que le mot et la couleur se contredisent.",
    sections: [
      {
        id: "fonctionnement",
        h2: "Comment fonctionne le test de Stroop : mots et couleurs",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "mots, l'un après l'autre" },
              { value: "4", label: "couleurs : rouge, vert, bleu, jaune" },
              { value: "½", label: "des mots correspond à sa couleur" },
            ],
          },
          {
            t: "p",
            text: "Pour la moitié des mots, le sens et la couleur concordent (**congruents**) ; pour l'autre moitié, non (**incongruents**). Cliquez sur le bouton de la couleur de l'encre ou appuyez sur R, V, B, J au clavier.",
          },
          {
            t: "table",
            caption: "Votre résultat",
            head: ["Valeur", "Signification"],
            rows: [
              ["Congruents", "Temps moyen sur les mots congruents"],
              ["Incongruents", "Temps moyen sur les mots incongruents"],
              ["**Effet Stroop**", "La différence : le prix de l'interférence"],
              ["Précision", "Part de bonnes réponses ; seuls les essais réussis comptent dans les temps"],
            ],
          },
        ],
      },
      {
        id: "exemple",
        h2: "Comment lire votre résultat : un exemple",
        blocks: [
          {
            t: "table",
            caption: "Exemple (chiffres inventés)",
            head: ["Valeur", "Chiffre", "Signification"],
            rows: [
              ["Congruents", "640 ms", "Rapide : le mot et la couleur disent la même chose"],
              ["Incongruents", "780 ms", "Plus lent : le mot gêne"],
              ["**Effet Stroop**", "140 ms", "780 − 640 : le prix de l'interférence"],
              ["Précision", "96 %", "Presque sans erreur : les temps sont comparables"],
            ],
            note: "Un exemple inventé pour expliquer. Vos valeurs dépendent de l'appareil, de l'heure et de la fatigue : ne comparez que vos propres essais.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Le test ne mesure pas l'intelligence et ne pose aucun diagnostic. Il montre seulement à quel point la lecture automatique vous gêne dans cette tâche.",
          },
        ],
      },
      {
        id: "effet-stroop",
        h2: "Pourquoi c'est si difficile : l'effet Stroop",
        blocks: [
          {
            t: "p",
            text: "Quand on lit bien, on lit malgré soi : impossible de regarder un mot connu sans le lire. Nommer une couleur, en revanche, est une démarche volontaire. Quand les deux chemins mènent à des réponses différentes, le mot lu entre en conflit avec la couleur à nommer, et régler ce conflit prend du temps.",
          },
          {
            t: "table",
            head: ["Explication", "Idée"],
            rows: [
              ["**Vitesse de traitement**", "Les mots sont traités plus vite que les couleurs et arrivent en premier"],
              ["**Automaticité**", "Lire demande moins d'attention que nommer une couleur et se fait tout seul"],
              ["**Modèles actuels**", "Ils réunissent les deux idées : la voie la plus forte et la plus entraînée interfère tant que l'attention ne la freine pas"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "L'expérience originale de 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "mots par planche dans l'expérience de Stroop" },
              { value: "≈ 74 %", label: "de temps en plus pour nommer les couleurs en conflit, par rapport à des carrés colorés" },
              { value: "≈ 400", label: "études sur l'effet réunies dans une synthèse de 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop a comparé la vitesse à laquelle les participants nommaient la couleur de l'encre de mots contradictoires et celle de simples carrés colorés. Lire les mots à voix haute, en revanche, dépendait peu de la couleur de l'encre. Cette **asymétrie** est le cœur de l'effet : le processus automatique perturbe le processus contrôlé, et non l'inverse.",
          },
        ],
      },
      {
        id: "a-quoi-sert",
        h2: "À quoi sert le test de Stroop ?",
        blocks: [
          {
            t: "p",
            text: "Le test isole la capacité à freiner une habitude forte et il est devenu la mesure de référence de l'**inhibition**, l'une des principales fonctions exécutives avec la mémoire de travail et la flexibilité mentale. Ses variantes servent dans la recherche sur :",
          },
          { t: "ul", items: ["l'attention", "le vieillissement", "la fatigue", "le bilinguisme"] },
          {
            t: "callout",
            kind: "warning",
            text: "Les professionnels utilisent des versions standardisées du test, avec planches et barèmes de cotation, au sein de bilans plus larges. Un test en ligne n'évalue rien, mais c'est une façon concrète de sentir comment travaille votre attention.",
          },
        ],
      },
      {
        id: "variantes",
        h2: "Les variantes de la tâche de Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variante", "Tâche"],
            rows: [
              ["**Émotionnelle**", "Nommer la couleur de mots chargés d'émotion ; les ralentissements montrent ce qui capte l'attention"],
              ["**Numérique**", "Choisir le chiffre physiquement le plus grand quand le nombre le plus élevé est imprimé en plus petit"],
              ["**Spatiale**", "Réagir à la direction d'une flèche ou à un mot comme « GAUCHE » écrit du mauvais côté"],
              ["**Inversée**", "Lire le mot et ignorer la couleur : bien plus facile, c'est la même asymétrie qu'à l'origine"],
            ],
          },
        ],
      },
      {
        id: "ameliorer",
        h2: "Comment améliorer votre résultat",
        blocks: [
          {
            t: "p",
            text: "Avec la pratique, l'écart entre mots congruents et incongruents diminue en général. Deux astuces aident beaucoup de gens :",
          },
          {
            t: "ul",
            items: [
              "**Adoucir le regard**, pour voir la tache de couleur plutôt que le mot.",
              "**Dire la couleur dans sa tête** avant que le mot « arrive » à la conscience.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Vitesse et précision s'échangent : regardez les deux. Un petit effet avec beaucoup d'erreurs n'est pas le meilleur résultat.",
          },
          {
            t: "p",
            text: "Essayez aussi la [table de Schulte](/tests-cognitifs/table-de-schulte) pour la recherche visuelle ou le [test de réaction](/tests-cognitifs/test-de-reaction) pour la vitesse pure. Dans l'application Brainura, le « Test de Stroop » est l'un des 26 courts jeux, avec des niveaux qui s'adaptent à vous.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce que l'effet Stroop ?",
        a: "Le ralentissement qui survient quand le sens d'un mot contredit la couleur dans laquelle il est écrit. Nommer la couleur du mot « ROUGE » écrit en bleu prend plus de temps et provoque plus d'erreurs que pour un mot qui correspond à sa couleur.",
      },
      {
        q: "À quoi sert le test de Stroop ?",
        a: "Il mesure surtout la capacité à retenir une réponse automatique (lire) au profit de la réponse demandée (nommer la couleur). Les psychologues parlent d'inhibition ou de contrôle de l'interférence : c'est l'une des fonctions exécutives.",
      },
      {
        q: "Quelle est la consigne du test de Stroop ?",
        a: "Nommer, ou ici cliquer, la couleur de l'encre de chaque mot le plus vite possible sans se tromper, en ignorant ce que le mot veut dire. La consigne paraît simple ; toute la difficulté vient des mots qui désignent une autre couleur.",
      },
      {
        q: "Qu'est-ce qu'un bon résultat ?",
        a: "Presque tout le monde est plus lent sur les mots incongruents : un écart positif est normal. Un petit écart avec une grande précision indique que vous gérez bien l'interférence. Les résultats varient beaucoup d'un essai à l'autre : comparez plusieurs essais sur le même appareil.",
      },
      {
        q: "Qui a découvert l'effet Stroop ?",
        a: "Le psychologue américain John Ridley Stroop a publié les expériences classiques en 1935, dans sa thèse de doctorat. On savait déjà que nommer des couleurs est plus lent que lire des mots, mais Stroop a montré à quel point des mots contradictoires ralentissent le nom de la couleur.",
      },
      {
        q: "Puis-je faire le test de Stroop si je suis daltonien ?",
        a: "Vous pouvez essayer, mais si vous distinguez mal certaines des quatre couleurs, le résultat mesure votre vision des couleurs et non l'effet Stroop. Pour vous aider, le nom des couleurs est écrit sur les boutons.",
      },
      {
        q: "Est-ce un test médical ou un outil de diagnostic ?",
        a: "Non. Les professionnels utilisent des versions standardisées de la tâche de Stroop au sein de bilans plus larges. Cette version en ligne sert à la curiosité et à l'entraînement, et son résultat ne dit rien de votre santé.",
      },
    ],
    sources: [
      {
        text: "Stroop, J. R. (1935). Studies of interference in serial verbal reactions. Journal of Experimental Psychology, 18(6), 643–662.",
        url: "https://doi.org/10.1037/h0054651",
      },
      {
        text: "MacLeod, C. M. (1991). Half a century of research on the Stroop effect: An integrative review. Psychological Bulletin, 109(2), 163–203.",
        url: "https://doi.org/10.1037/0033-2909.109.2.163",
      },
      {
        text: "Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.",
        url: "https://doi.org/10.1146/annurev-psych-113011-143750",
      },
    ],
    download: {
      title: "Jouez au test de Stroop chaque jour",
      body: "Le jeu « Test de Stroop » de Brainura devient plus difficile avec vous, et 25 autres courts jeux attendent pour la mémoire, l'attention et la logique. Sans publicité.",
    },
    updated: U,
  },
  // ───────────────────────── Test de mémoire ─────────────────────────
  {
    key: "memory-test",
    slug: "test-de-memoire",
    name: "Test de mémoire",
    blurb: "Répétez des chiffres à l'endroit, à l'envers ou une séquence sur une grille. Découvrez votre empan mnésique.",
    title: "Test de mémoire en ligne : mémoire à court terme",
    description:
      "Test de mémoire gratuit en ligne : retenez des chiffres à l'endroit, à l'envers ou des cases sur une grille et découvrez votre empan de mémoire à court terme.",
    h1: "Test de mémoire gratuit en ligne",
    lead:
      "Combien de chiffres pouvez-vous garder en tête ? Ce test de mémoire en ligne vous montre une séquence, vous la répétez, et la suivante est plus longue. Choisissez les chiffres à l'endroit, les chiffres à l'envers (un test de mémoire de travail) ou une séquence de cases sur une grille.",
    sections: [
      {
        id: "ce-qu-il-mesure",
        h2: "Ce que mesure ce test de mémoire",
        blocks: [
          {
            t: "p",
            text: "Le test mesure l'**empan mnésique** : la plus longue séquence que vous répétez correctement juste après l'avoir vue. Les tâches d'empan comptent parmi les plus anciennes de la psychologie : la répétition de chiffres fait partie de nombreuses épreuves cognitives standardisées, et la variante sur grille reprend l'idée du test des blocs de Corsi.",
          },
          {
            t: "table",
            head: ["Mode", "Ce qu'il vérifie", "Empan typique chez l'adulte"],
            rows: [
              ["**Chiffres**", "La mémoire à court terme : garder et répéter les chiffres", "environ 6 à 8 chiffres"],
              ["**Chiffres à l'envers**", "La mémoire de travail : garder et réordonner", "environ 4 à 6 chiffres"],
              ["**Séquence de cases**", "La mémoire visuelle des emplacements et de leur ordre", "environ 5 à 7 cases"],
            ],
          },
        ],
      },
      {
        id: "deroulement",
        h2: "Comment se passe le test",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Choisissez le mode", text: "Chiffres, chiffres à l'envers ou grille, puis appuyez sur « Commencer »." },
              { title: "Observez", text: "Les chiffres apparaissent un par un ; sur la grille, les cases s'allument l'une après l'autre." },
              { title: "Répétez", text: "Tapez les chiffres (à l'envers en mode inversé) ou touchez les cases dans le même ordre." },
              { title: "Plus long", text: "Chaque bonne réponse ajoute un élément. Une erreur ? Vous avez un second essai à la même longueur." },
              { title: "Votre empan", text: "Deux erreurs de suite terminent le test. Le résultat est la plus longue séquence répétée sans faute." },
            ],
          },
        ],
      },
      {
        id: "resultat",
        h2: "Ce que signifie votre résultat",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "l'estimation classique de Miller pour les chiffres à l'endroit" },
              { value: "3–5", label: "éléments à la fois, selon des travaux plus récents" },
              { value: "5–6", label: "blocs au test de Corsi chez l'adulte en bonne santé" },
            ],
          },
          {
            t: "p",
            text: "Pendant des décennies, le « sept plus ou moins deux » de George Miller a servi de référence, et la plupart des adultes répètent effectivement 6 à 8 chiffres à l'endroit. Des travaux plus récents ont montré que la vraie limite est plus proche de **3 à 5 éléments** : nous atteignons sept parce que nous répétons les chiffres dans notre tête et les regroupons, si bien que 4-7-1-9 devient « quarante-sept, dix-neuf ».",
          },
          {
            t: "p",
            text: "L'empan à l'envers est en général plus court d'un à trois éléments : réordonner consomme de la capacité. L'empan visuel sur la grille est un peu inférieur à celui des chiffres.",
          },
          {
            t: "callout",
            kind: "note",
            text: "En ligne, les résultats varient davantage qu'en laboratoire : distractions, taille de l'écran et frappe jouent un rôle. Le plus utile, ce sont vos tendances : par exemple, si vous réussissez mieux le matin ou après une bonne nuit.",
          },
        ],
      },
      {
        id: "court-terme",
        h2: "Mémoire à court terme : comment retenir de longues séquences",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Regroupez", text: "Associez les chiffres par deux ou par trois dès qu'ils apparaissent. Six chiffres deviennent trois nombres à deux chiffres, comme un numéro de téléphone." },
              { title: "Répétez dans votre tête", text: "Une répétition intérieure régulière garde la séquence fraîche jusqu'à la réponse." },
              { title: "Sur la grille, voyez une forme", text: "Au lieu des cases isolées, suivez le tracé qu'elles dessinent : ligne, zigzag, angle." },
              { title: "À l'envers, réordonnez tout de suite", text: "Placez chaque nouveau chiffre devant ceux déjà retenus : à la fin, l'ordre inverse est prêt." },
            ],
          },
          {
            t: "p",
            text: "La différence entre mémoire à court terme et [mémoire de travail](/articles/memoire-de-travail) est expliquée dans un article à part.",
          },
        ],
      },
      {
        id: "entrainer",
        h2: "Peut-on entraîner son empan mnésique ?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "chiffres : l'empan d'un étudiant après plus de 200 heures d'entraînement" },
              { value: "≈ 6", label: "lettres : son empan pour les lettres n'a pas bougé" },
            ],
          },
          {
            t: "p",
            text: "Dans une étude célèbre, un étudiant transformait les groupes de chiffres en temps de course à pied qu'il connaissait bien. Son empan pour les chiffres s'est envolé, celui pour les lettres est resté le même. On retrouve ce schéma dans les études sur l'entraînement cérébral : les progrès sont réels, **mais concernent surtout ce qu'on a entraîné**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Il existe un test de mémoire photographique.",
                fact: "Les données convaincantes sur une vraie mémoire photographique chez l'adulte sont presque inexistantes. Les personnes à la mémoire exceptionnelle utilisent presque toujours des techniques entraînées.",
              },
            ],
          },
          {
            t: "p",
            text: "Pour l'attention, essayez la [table de Schulte](/tests-cognitifs/table-de-schulte) ; votre résistance aux distractions, le [test de Stroop](/tests-cognitifs/test-de-stroop) la montre. Ce qui aide vraiment la mémoire est expliqué dans l'article [comment améliorer sa mémoire](/articles/ameliorer-sa-memoire).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un bon résultat au test de mémoire ?",
        a: "La plupart des adultes répètent 6 à 8 chiffres à l'endroit et 4 à 6 à l'envers. Sur la grille, en général 5 à 7 cases. Le résultat dépend du sommeil, du stress et de l'attention : refaites le test plusieurs fois et regardez votre niveau habituel, pas un essai isolé.",
      },
      {
        q: "Quelle est la différence entre mémoire à court terme et mémoire de travail ?",
        a: "La mémoire à court terme garde une information quelques secondes, comme un numéro de téléphone qu'on vient d'entendre. La mémoire de travail permet en plus de la manipuler : réordonner, relier, calculer. Répéter les chiffres à l'endroit, c'est la mémoire à court terme ; à l'envers, la mémoire de travail.",
      },
      {
        q: "Existe-t-il un test de mémoire photographique ?",
        a: "Pour l'essentiel, non : les preuves d'une vraie mémoire photographique chez l'adulte sont presque inexistantes. Un souvenir très vif en images (mémoire eidétique) est décrit chez un petit nombre d'enfants, mais pratiquement pas chez l'adulte. Les personnes à la mémoire exceptionnelle s'appuient sur des techniques entraînées, pas sur un « appareil photo dans la tête ».",
      },
      {
        q: "Peut-on augmenter son empan mnésique ?",
        a: "Avec de la pratique et une stratégie, oui, mais surtout pour le matériel entraîné. Dans une étude célèbre, un étudiant a fait passer en plus de 200 heures son empan pour les chiffres d'environ 7 à 80 en les regroupant en temps de course familiers, alors que sa mémoire des lettres est restée aux 6 habituelles.",
      },
      {
        q: "Comment savoir si j'ai un problème de mémoire ?",
        a: "Ce test ne peut pas le dire : c'est un court exercice de curiosité et d'entraînement, pas un test médical, et un résultat faible un jour donné ne signifie presque rien. Si des changements de mémoire vous inquiètent, chez vous ou chez un proche, parlez-en à un médecin : il existe des outils validés pour cela.",
      },
      {
        q: "Pourquoi est-ce que je réussis mieux avec les chiffres qu'avec la grille ?",
        a: "Les chiffres se répètent facilement dans la tête. Des points sur une grille sont difficiles à traduire en mots et dépendent davantage de la mémoire visuo-spatiale. Beaucoup de gens réussissent nettement mieux l'un que l'autre.",
      },
    ],
    sources: [
      {
        text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
        url: "https://doi.org/10.1037/h0043158",
      },
      {
        text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
        url: "https://doi.org/10.1017/S0140525X01003922",
      },
      {
        text: "Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). The Corsi Block-Tapping Task: Standardization and normative data. Applied Neuropsychology, 7(4), 252–258.",
        url: "https://doi.org/10.1207/S15324826AN0704_8",
      },
      {
        text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science, 208(4448), 1181–1182.",
        url: "https://doi.org/10.1126/science.7375930",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Entraînez votre mémoire quelques minutes par jour",
      body: "Brainura propose des jeux de mémoire comme « Paires de cartes » et « Matrice mentale » qui progressent avec vous, plus 24 autres courts jeux pour l'attention, la rapidité et la logique. Sans publicité.",
    },
    updated: U,
  },

  // ───────────────────────── Test de vitesse de lecture ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "test-de-vitesse-de-lecture",
    name: "Test de vitesse de lecture",
    blurb: "Lisez un court texte, répondez à trois questions et découvrez votre vitesse de lecture.",
    title: "Test de vitesse de lecture : combien de mots par minute ?",
    description:
      "Test de vitesse de lecture gratuit : lisez un court texte, répondez à trois questions et voyez combien de mots par minute vous lisez.",
    h1: "Test de vitesse de lecture",
    lead:
      "Mesurez votre vitesse de lecture en deux minutes environ : choisissez un texte, lisez-le à votre rythme habituel et répondez à trois courtes questions. Vous saurez combien de mots par minute vous lisez et si vous avez bien compris le texte.",
    sections: [
      {
        id: "fonctionnement",
        h2: "Test de vitesse de lecture : comment ça marche",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Choisissez un texte", text: "Trois courts textes documentaires écrits en français." },
              { title: "Commencez la lecture", text: "Le texte s'affiche et un chrono invisible démarre." },
              { title: "Lisez comme d'habitude", text: "À votre rythme, comme si vous deviez ensuite raconter le contenu à quelqu'un." },
              { title: "Terminé", text: "Le texte disparaît et trois questions apparaissent." },
              { title: "Répondez", text: "Sans regarder le texte. Vous obtenez votre vitesse en mots par minute et une note de compréhension." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Les questions ne sont pas des pièges : elles vérifient l'essentiel. Si vous en ratez deux ou plus, ou si vous lisez à plus de 700 mots par minute, le résultat le signale et le record n'est pas mis à jour.",
          },
        ],
      },
      {
        id: "adultes",
        h2: "Vitesse de lecture des adultes : la comparaison",
        blocks: [
          {
            t: "bars",
            title: "Lecture à voix haute, adultes de 18 à 35 ans (étude IReST)",
            unit: "mots/min",
            items: [
              { label: "Français", value: 195, highlight: true },
              { label: "Italien", value: 188 },
              { label: "Allemand", value: 179 },
              { label: "Espagnol", value: 218 },
              { label: "Anglais", value: 228 },
            ],
            note: "Source : Trauzettel-Klosinski & Dietz (2012), textes standardisés IReST, 25 locuteurs natifs par langue.",
          },
          {
            t: "p",
            text: "Pour le français, il existe une norme propre et bien documentée : dans l'étude IReST, des adultes de 18 à 35 ans ont lu des textes français à voix haute à une moyenne de **195 mots par minute**. Les mots français sont en moyenne plus longs que les mots anglais : c'est pourquoi la valeur est inférieure aux 228 mots de l'anglais, sans que les francophones pensent plus lentement. En lecture silencieuse, la plupart des gens lisent plus vite.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "À ne pas confondre avec les tests de lecture de l'école",
            text: "Les tests de lecture en une minute du CP au CM2 mesurent la fluence des enfants, à voix haute et en classe, avec leurs propres repères par niveau. Ce test est conçu pour les adultes.",
          },
        ],
      },
      {
        id: "comprehension",
        h2: "Vitesse et compréhension vont ensemble",
        blocks: [
          {
            t: "p",
            text: "Lire, ce n'est pas seulement déplacer les yeux. Vous reconnaissez chaque mot, l'intégrez à la phrase et le reliez à ce que vous avez lu avant. Si vous dépassez votre rythme confortable, les yeux avancent mais la compréhension reste en arrière. Une grande synthèse a conclu qu'il y a là un **compromis** : lire beaucoup plus vite, c'est presque toujours comprendre moins.",
          },
          {
            t: "table",
            head: ["Résultat", "Ce qu'il montre"],
            rows: [
              ["200 mots/min, 3 sur 3", "Un bon rythme normal"],
              ["600 mots/min, 1 sur 3", "Du survol, pas de la lecture"],
              ["130 mots/min, 3 sur 3", "Une lecture attentive : tout à fait normal, la vitesse vient avec la pratique"],
            ],
          },
        ],
      },
      {
        id: "lire-plus-vite",
        h2: "Comment lire plus vite sans perdre le fil",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lisez davantage", text: "Le levier le plus important sur la durée. Les lecteurs rapides reconnaissent la plupart des mots d'un coup, parce qu'ils les ont déjà vus très souvent." },
              { title: "Élargissez vos connaissances", text: "Plus vous connaissez un sujet, moins le texte contient de nouveautés, et plus vous lisez vite." },
              { title: "Adaptez le rythme au but", text: "Survolez pour trouver une information ; ralentissez là où il faut comprendre. Les deux sont normaux." },
              { title: "Supprimez les distractions", text: "Relire une ligne après une interruption coûte plus que ce que n'importe quelle technique pour les yeux fait gagner." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Couper sa voix intérieure permet de lire plusieurs fois plus vite.",
                fact: "Les études sur les mouvements des yeux soutiennent peu cette astuce, et la voix intérieure semble plutôt aider la compréhension.",
              },
            ],
          },
          {
            t: "p",
            text: "Sur les techniques, lisez l'article sur la [lecture rapide](/articles/lecture-rapide) ; sur les normes, celui sur la [vitesse de lecture moyenne](/articles/vitesse-de-lecture-moyenne). Pour un défi, essayez la [lecture en miroir](/jeux-cerebraux/lecture-en-miroir) : un texte inversé avec des questions de compréhension.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Quelle est une vitesse de lecture normale ?",
        a: "D'après l'étude IReST, les adultes de 18 à 35 ans lisent des textes français à voix haute à une moyenne de 195 mots par minute ; en lecture silencieuse, en général plus vite. Une bonne vitesse de lecture est celle à laquelle vous comprenez et retenez encore ce que vous lisez.",
      },
      {
        q: "Comment calculer sa vitesse de lecture en mots par minute ?",
        a: "On divise le nombre de mots du texte par le temps de lecture en minutes. Un texte de 150 mots lu en 50 secondes : 150 ÷ 0,83 ≈ 180 mots par minute.",
      },
      {
        q: "À quoi servent les questions du test ?",
        a: "La vitesse pure se « gonfle » facilement en survolant le texte. Les trois questions vérifient que vous l'avez vraiment lu. Le record n'est enregistré que si vous répondez juste à au moins deux d'entre elles et lisez à un rythme réaliste.",
      },
      {
        q: "Peut-on lire 1 000 mots par minute ?",
        a: "Pas avec une compréhension complète d'un texte ordinaire. Les études montrent qu'au-delà d'une certaine vitesse la compréhension baisse, et une « lecture » très rapide est en réalité du survol. Survoler est utile, mais c'est une autre compétence.",
      },
      {
        q: "Lit-on plus lentement sur écran que sur papier ?",
        a: "En vitesse, l'écart est en général faible. On observe plus souvent un léger avantage du papier pour la compréhension, surtout avec de longs textes documentaires et quand le temps presse.",
      },
    ],
    sources: [
      IREST_2012,
      RAYNER_2016,
      {
        text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
        url: "https://doi.org/10.1016/j.edurev.2018.09.003",
      },
    ],
    download: {
      title: "Des jeux de lecture pour rester en forme",
      body: "Brainura propose quatre jeux de lecture, de « Texte masqué » à « Lecture en miroir », avec des questions de compréhension, plus 22 autres courts jeux pour la mémoire, l'attention et la logique. Sans publicité.",
    },
    updated: U,
  },
];
