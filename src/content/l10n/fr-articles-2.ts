// Articles du portail en français, lot 1 (PORTAL_PLAN §11, 02.12.2026) : Mémoire de travail, Effet Dunning-Kruger,
// Méthode Pomodoro. Noyaux — docs/growth/seo/pages/learn/<key>.fr.md. Faits et sources comme EN/IT.
// Texte écrit en français à partir du contenu, pas traduit.
// 🔒 Limite thématique (§9.2) : troubles de la mémoire et TDAH — une seule phrase « consulter un professionnel ».

import type { Article } from "../articles";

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

export const FR_ARTICLES_2: Article[] = [
  // ───────────────────────────── Mémoire de travail ─────────────────────────────
  {
    key: "working-memory",
    slug: "memoire-de-travail",
    name: "Mémoire de travail",
    blurb: "Qu'est-ce que la mémoire de travail, comment l'explique le modèle de Baddeley et combien elle peut contenir.",
    title: "Mémoire de travail : définition, fonctionnement, exercices",
    description:
      "La mémoire de travail est le bloc-notes de la pensée : quelques éléments gardés quelques secondes. Modèle de Baddeley, capacité et exercices.",
    h1: "Mémoire de travail : qu'est-ce que c'est et comment ça marche",
    cluster: "définition · modèle de Baddeley · mémoire à court terme · capacité · exercices",
    lead:
      "La mémoire de travail est un petit bureau mental sur lequel vous gardez des informations quelques secondes pendant que vous en faites quelque chose : calculer de tête, suivre les indications du GPS, ne pas perdre le fil d'une conversation. Il n'y tient que peu de choses, et pourtant presque tout ce à quoi vous pensez passe par là.",
    takeaways: [
      "**Elle** garde peu d'informations pendant quelques secondes et vous permet de les manipuler. La mémoire à court terme ne fait que conserver ; celle-ci conserve et traite.",
      "L'explication la plus connue est le **modèle de Baddeley et Hitch** : un « administrateur central » dirige l'attention, des stocks séparés gardent les sons et les mots, les images et les lieux, et un buffer épisodique relie le tout.",
      "La capacité est petite : le chiffre classique est **7 ± 2** éléments, les études plus récentes arrivent à **environ 4** unités de sens.",
      "S'entraîner sur ces tâches améliore ces tâches-là. Les preuves d'un effet sur l'intelligence ou les résultats scolaires sont presque inexistantes.",
      "Vous voulez tester la vôtre ? Le mode « chiffres à l'envers » du [test de mémoire](/tests-cognitifs/test-de-memoire) est la tâche classique pour cela.",
    ],
    sections: [
      {
        id: "definition",
        h2: "Qu'est-ce que la mémoire de travail ? Une définition simple",
        blocks: [
          {
            t: "p",
            text: "C'est la partie de la mémoire avec laquelle on pense. Vous lisez cette phrase jusqu'au bout et vous vous souvenez encore de son début : c'est elle qui travaille. Vous entendez un numéro de téléphone et vous le gardez en tête jusqu'à l'avoir composé : encore elle.",
          },
          {
            t: "p",
            text: "Les psychologues britanniques **Alan Baddeley et Graham Hitch** ont introduit le terme dans son sens actuel en 1974. Leur idée : le cerveau ne se contente pas de retenir brièvement, il garde les informations « allumées » pour raisonner, comprendre et apprendre. C'est pourquoi on la compare souvent à un **bloc-notes** ou à un **plan de travail**. On parle parfois aussi de **mémoire opérationnelle** : c'est un autre nom pour la même chose.",
          },
          { t: "h3", text: "Des exemples de tous les jours" },
          {
            t: "ul",
            items: [
              "**Calcul de tête :** pour multiplier 17 par 4, il faut garder 40 pendant qu'on ajoute 28.",
              "**Recette :** se rappeler « deux œufs, les battre, puis la farine » les mains occupées.",
              "**Itinéraire :** « deuxième à gauche, à droite après la pharmacie », sans l'oublier avant la pharmacie.",
              "**Conversation :** garder en tête la question de l'autre pendant qu'il finit sa phrase.",
              "**Lecture :** suivre une longue phrase pleine de subordonnées et relier la fin au début.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Tous ces exemples ont un point commun : l'information sert **quelques secondes ou minutes**, puis peut s'en aller. Ce dont vous aurez besoin dans une semaine doit passer en mémoire à long terme.",
          },
        ],
      },
      {
        id: "modele-baddeley",
        h2: "Comment elle est organisée : le modèle de Baddeley et Hitch",
        blocks: [
          {
            t: "p",
            text: "Le modèle de 1974 divise le système en une partie de contrôle et deux stocks. En 2000, Baddeley a ajouté une quatrième composante, le buffer épisodique. C'est encore aujourd'hui le modèle le plus connu des manuels de psychologie, et c'est de lui que vient l'explication courante de cette capacité si limitée.",
          },
          {
            t: "table",
            caption: "Les quatre composantes du modèle de Baddeley",
            head: ["Composante", "Rôle", "Exemple"],
            rows: [
              ["Administrateur central", "Dirige l'attention, passe d'une tâche à l'autre, décide de quoi remplir les stocks. Seul, il ne stocke presque rien.", "Décider de ne pas écouter la radio pendant qu'on compte la monnaie"],
              ["Boucle phonologique", "Garde les sons et les mots quelques secondes et les rafraîchit par la répétition mentale (la voix intérieure).", "Se répéter tout bas un numéro de téléphone"],
              ["Calepin visuo-spatial", "Garde les images, les formes et les lieux : la mémoire visuelle et spatiale.", "Imaginer où l'on s'est garé ou faire tourner une figure dans sa tête"],
              ["Buffer épisodique (depuis 2000)", "Assemble son, image et sens en un épisode et sert de pont vers la mémoire à long terme.", "Se rappeler une courte scène : qui a dit quoi et où"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schéma du modèle de Baddeley : en haut l'administrateur central, en dessous la boucle phonologique, le buffer épisodique et le calepin visuo-spatial, en bas la mémoire à long terme",
            caption: "Le modèle à composantes multiples de Baddeley (Baddeley & Hitch, 1974 ; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с французскими подписями: « Administrateur central » сверху; « Boucle phonologique », « Buffer épisodique », « Calepin visuo-spatial » в ряд; полоса « Mémoire à long terme » снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Pourquoi ce découpage ? Parce que les parties se perturbent différemment. Quelqu'un qui répète un mot à voix haute retient beaucoup moins bien une liste de mots, mais presque aussi bien un motif. Suivre des yeux un point en mouvement, à l'inverse, gêne davantage la mémoire spatiale que la mémoire verbale. On en déduit que le matériel **verbal** et le matériel **visuo-spatial** ont leurs propres stocks, coiffés par un administrateur commun.",
          },
        ],
      },
      {
        id: "court-terme",
        h2: "Mémoire de travail et mémoire à court terme : la différence",
        blocks: [
          {
            t: "p",
            text: "On confond souvent ces types de mémoire. Ils se recouvrent, mais ce n'est pas la même chose. La mémoire à court terme sert à **garder**, la mémoire de travail à **garder et traiter**, la mémoire à long terme à **conserver**.",
          },
          {
            t: "table",
            head: ["", "Mémoire à court terme", "Mémoire de travail", "Mémoire à long terme"],
            rows: [
              ["Rôle", "Garde brièvement", "Garde et traite", "Conserve pour plus tard"],
              ["Durée", "Quelques secondes", "Quelques secondes, tant qu'on garde l'information en tête", "De quelques minutes à toute la vie"],
              ["Capacité", "Peu d'éléments", "Peu d'éléments (environ 4 unités)", "Aucune limite pratique connue"],
              ["Tâche typique", "Répéter 7 chiffres tels qu'on les a entendus", "Répéter 7 chiffres à l'envers", "Se rappeler ce qu'on a mangé hier au petit-déjeuner"],
            ],
            note: "Beaucoup de chercheurs ne voient pas la mémoire à court terme comme un système à part, mais comme sa partie « stockage ».",
          },
          {
            t: "cta",
            href: "/tests-cognitifs/test-de-memoire",
            title: "À l'endroit ou à l'envers : essayez les deux modes",
            text: "Le test de mémoire propose les chiffres, les chiffres à l'envers (justement le « bloc-notes ») et une grille (spatiale). Deux minutes, sans inscription.",
            button: "Faire le test de mémoire",
          },
        ],
      },
      {
        id: "capacite",
        h2: "Capacité : combien de choses tiennent sur le bureau ?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "éléments, l'estimation classique de George Miller (1956)" },
              { value: "≈ 4", label: "unités, l'estimation de Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "En 1956, George Miller a remarqué que les gens gardent en tête environ **sept** éléments, plus ou moins deux : chiffres, lettres ou mots. Le « nombre magique sept » est devenu l'une des idées les plus citées de la psychologie.",
          },
          {
            t: "p",
            text: "On a découvert plus tard que sept était généreux. Si l'on ne peut ni répéter mentalement les éléments ni les regrouper en morceaux plus grands, la limite est plus proche de **trois à cinq unités** ; Nelson Cowan résume : environ quatre. Une unité, c'est n'importe quoi de familier : S-N-C-F-T-G-V font sept lettres, mais seulement deux unités si vous les lisez SNCF et TGV.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pourquoi regrouper aide",
            text: "Ce n'est pas un hasard si les numéros de téléphone et de carte sont imprimés par groupes. Découper une longue suite en morceaux familiers est le moyen le plus simple de faire tenir davantage sur le même petit bureau.",
          },
          {
            t: "p",
            text: "Combien de temps l'information reste-t-elle ? Sans répétition, **quelques secondes** : dès que l'attention se déplace, le contenu s'efface ou est chassé par le nouveau. Tant que vous répétez, il reste.",
          },
        ],
      },
      {
        id: "entrainer",
        h2: "Peut-on entraîner la mémoire de travail ? Et comment ?",
        blocks: [
          {
            t: "p",
            text: "C'est là que vulgarisation et recherche se séparent. Celui qui s'exerce à ces tâches progresse de façon fiable **dans ces tâches-là**. Reste à savoir si le bénéfice passe ailleurs.",
          },
          {
            t: "compare",
            good: {
              title: "Ce que confirment les données",
              items: [
                "L'entraînement améliore le résultat à la tâche entraînée et à des tâches très proches (transfert proche).",
                "Les techniques aident tout de suite : regrouper, répéter mentalement, écrire.",
                "Alléger aide : moins de tâches se disputent l'attention, plus il reste de place pour l'essentiel.",
              ],
            },
            bad: {
              title: "Ce qu'elles ne confirment pas",
              items: [
                "Que cet entraînement augmente l'intelligence.",
                "Qu'il améliore de façon fiable la lecture, les maths ou les notes (transfert lointain).",
                "Que l'effet dure longtemps après l'arrêt de l'entraînement.",
              ],
            },
          },
          {
            t: "p",
            text: "Deux méta-analyses de Monica Melby-Lervåg et de ses collègues ont réuni des dizaines d'études sur l'entraînement. Elles trouvent des progrès à court terme dans des tâches proches, mais aucun bénéfice convaincant pour l'intelligence et les autres capacités de « transfert lointain ». Cela rejoint le débat plus large sur [comment améliorer sa mémoire et l'intérêt des jeux cérébraux](/articles/ameliorer-sa-memoire).",
          },
          { t: "h3", text: "Vivre avec un petit « bureau »" },
          {
            t: "steps",
            items: [
              { title: "Écrivez", text: "Listes, notes et croquis sortent les informations de la tête et libèrent de la place pour penser." },
              { title: "Regroupez", text: "Rassemblez chiffres, étapes et idées en quelques unités qui ont du sens plutôt qu'en nombreux petits morceaux." },
              { title: "Une chose à la fois", text: "À chaque changement, l'administrateur central doit « recharger » la tâche. Les blocs de travail concentré aident, comme la [méthode Pomodoro](/articles/methode-pomodoro)." },
              { title: "Répétez dans votre tête", text: "La répétition intérieure garde la boucle phonologique « fraîche » pendant les secondes nécessaires." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Sa capacité évolue progressivement avec l'âge, et la fatigue et le stress la réduisent temporairement. Si des difficultés de mémoire gênent la vie quotidienne, consultez un professionnel de santé : jeux et tests ne le remplacent pas.",
          },
        ],
      },
      {
        id: "exercices",
        h2: "Exercices pour la mémoire de travail : sentir les limites de votre « bureau »",
        blocks: [
          {
            t: "p",
            text: "Les exercices ne reconstruisent pas le cerveau, mais ils font sentir à quel point ce bureau est petit et entraînent la concentration. Chacun dure quelques minutes.",
          },
          {
            t: "ul",
            items: [
              "**Chiffres à l'envers :** regarder une suite de chiffres et la taper dans l'ordre inverse. Dans le [test de mémoire](/tests-cognitifs/test-de-memoire), choisissez le mode « à l'envers ».",
              "**Positions sur une grille :** retenir quelles cases se sont allumées et dans quel ordre. C'est ce que fait le mode grille du même test, et c'est sur cette idée que repose le jeu « Matrice mentale » de l'application Brainura.",
              "**Objet invisible :** dans le jeu « La mouche », vous suivez les déplacements en imagination, sans les voir.",
              "**Tenir une règle contre l'interférence :** dans le [test de Stroop](/tests-cognitifs/test-de-stroop), il faut nommer la couleur pendant que le mot s'impose à la lecture.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce que la mémoire de travail, en termes simples ?",
        a: "Un bloc-notes mental : les quelques éléments que vous gardez en tête à l'instant pour vous en servir, comme un nombre que vous êtes en train d'additionner ou le chemin que vous suivez.",
      },
      {
        q: "Quelle est la différence entre mémoire à court terme et mémoire de travail ?",
        a: "La mémoire à court terme garde l'information brièvement ; la mémoire de travail la garde et vous permet de la manipuler. Beaucoup de chercheurs considèrent la première comme une partie de la seconde.",
      },
      {
        q: "Combien d'éléments peut-on garder en tête à la fois ?",
        a: "Chez la plupart des adultes, environ quatre unités de sens, si l'on ne peut ni répéter mentalement ni regrouper. L'ancien « sept plus ou moins deux » est trop élevé.",
      },
      {
        q: "Quels sont les 5 types de mémoire ?",
        a: "Une classification courante distingue la mémoire sensorielle, la mémoire à court terme, la mémoire de travail, la mémoire à long terme déclarative (souvenirs et connaissances) et la mémoire procédurale (savoir-faire). Les découpages varient selon les auteurs.",
      },
      {
        q: "Comment savoir si j'ai une bonne mémoire de travail ?",
        a: "Le plus simple est la tâche « chiffres à l'envers » de notre test de mémoire gratuit : comparez le résultat à ce qui est typique chez l'adulte. Un test reste une mesure grossière, mais il donne une idée.",
      },
      {
        q: "Peut-on entraîner la mémoire de travail ?",
        a: "Dans des tâches précises, oui : avec la pratique, le résultat monte. Qu'elle augmente l'intelligence ou les résultats scolaires, les méta-analyses ne le trouvent presque pas.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/tests-cognitifs/test-de-memoire", title: "Test de mémoire", body: "Chiffres, chiffres à l'envers et grille : découvrez votre empan mnésique." },
      { href: "/articles/ameliorer-sa-memoire", title: "Comment améliorer sa mémoire", body: "Ce que montrent vraiment les études sur l'entraînement cérébral." },
      { href: "/articles/methode-pomodoro", title: "Méthode Pomodoro", body: "Minuteur et blocs de travail concentré : moins de changements de tâche." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Effet Dunning-Kruger ─────────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "effet-dunning-kruger",
    name: "Effet Dunning-Kruger",
    blurb: "Pourquoi les débutants sont souvent trop sûrs d'eux, et pourquoi certains chercheurs y voient une illusion statistique.",
    title: "Effet Dunning-Kruger : définition, courbe et critiques",
    description:
      "L'effet Dunning-Kruger expliqué simplement : l'étude de 1999, la vraie courbe face à la « montagne de la stupidité », les critiques, un mini-test.",
    h1: "Effet Dunning-Kruger : ce que c'est, et s'il existe vraiment",
    cluster: "effet Dunning-Kruger · courbe de Dunning-Kruger · montagne de la stupidité · syndrome de Dunning-Kruger · surestimation de soi",
    lead:
      "L'effet Dunning-Kruger désigne l'observation selon laquelle les personnes les moins performantes dans une tâche ont tendance à surestimer leur résultat, tandis que les meilleures le sous-estiment légèrement. David Dunning et Justin Kruger l'ont décrit dans une étude de 1999 : il est à la fois très célèbre et très discuté.",
    takeaways: [
      "En termes simples : **moins on connaît une chose, plus il est difficile de voir à quel point on la connaît mal**, car on juge une performance avec la compétence même qui sert à la réaliser.",
      "Dans l'étude de 1999, le quart le plus faible se situait en moyenne vers le **12e centile**, mais s'estimait vers le **62e**.",
      "La célèbre courbe avec la « **montagne de la stupidité** » et la « vallée du désespoir » **ne vient pas de l'étude**. Le vrai graphique est plus simple.",
      "Certains chercheurs jugent l'effet **en grande partie statistique**, d'autres trouvent un effet réel mais plus petit. Sur un point, ils s'accordent : on l'exagère d'habitude.",
      "Faites le [mini-test ci-dessous](#autotest) : estimez d'abord votre score, puis comparez.",
    ],
    sections: [
      {
        id: "definition",
        h2: "Qu'est-ce que l'effet Dunning-Kruger ? Définition simple",
        blocks: [
          {
            t: "p",
            text: "En termes simples, c'est un **biais cognitif de l'auto-évaluation**, une forme particulière de surestimation de soi. Quand une compétence nous manque, il nous arrive souvent de juger notre résultat au-dessus de la moyenne. Les auteurs l'expliquaient par un « double fardeau » : les connaissances qui permettent de bien faire une tâche sont les mêmes qui permettent de remarquer qu'on la fait mal.",
          },
          {
            t: "p",
            text: "Il ne s'agit pas d'intelligence en général, ni de l'idée que « les idiots se croient intelligents ». Chacun de nous est débutant dans la plupart des domaines. L'effet décrit comment n'importe qui peut se tromper sur lui-même là où il a peu d'expérience. Plus bas, vous trouverez aussi quoi faire en pratique.",
          },
          {
            t: "quote",
            text: "L'ignorance engendre plus fréquemment la confiance en soi que ne le fait la connaissance.",
            cite: "Charles Darwin, « La Descendance de l'homme » (1871) : la phrase qui ouvre l'article de Kruger et Dunning",
          },
          { t: "h3", text: "Exemples de l'effet Dunning-Kruger au quotidien" },
          {
            t: "ul",
            items: [
              "**Les jeunes conducteurs** se sentent assez sûrs d'eux au bout de quelques semaines : ils n'ont pas encore croisé les situations qui leur montreraient le contraire.",
              "**Qui vient d'apprendre les échecs** bat ses amis et s'attend à gagner au club, où il découvre tout ce qu'il ne voyait pas.",
              "**Le premier mois dans un nouveau poste**, on trouve son rapport excellent ; la collègue expérimentée y voit des lacunes que le nouveau venu ne pouvait pas remarquer.",
              "**L'autre face :** pour un expert, une tâche paraît facile pour tout le monde, alors il se place à peine au-dessus de la moyenne.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "« Syndrome » de Dunning-Kruger ?",
            text: "On lit souvent « syndrome de Dunning-Kruger », mais ce n'est ni une maladie ni un trouble : c'est un biais d'auto-évaluation observé en moyenne dans des groupes. Le mot « effet » est le plus juste.",
          },
        ],
      },
      {
        id: "etude",
        h2: "D'où vient-il : l'étude de 1999",
        blocks: [
          {
            t: "p",
            text: "En 1999, Justin Kruger et David Dunning, de l'université Cornell, publient l'article « Unskilled and Unaware of It » (« Incompétents et inconscients de l'être »). Dans quatre études, des étudiants passent des tests d'**humour, de logique et de grammaire anglaise**, puis estiment comment ils s'en sont sortis par rapport aux autres.",
          },
          {
            t: "p",
            text: "Dunning a raconté que l'idée lui était venue d'un fait divers de 1995 : un braqueur de banque s'était enduit le visage de jus de citron, persuadé de devenir invisible aux caméras. L'histoire frappe, mais l'étude porte sur des étudiants ordinaires et des tests ordinaires.",
          },
          {
            t: "bars",
            title: "Le quart le plus faible chez Kruger et Dunning (1999)",
            unit: "centile",
            items: [
              { label: "Leur résultat réel", value: 12 },
              { label: "Où ils se plaçaient", value: 62, highlight: true },
            ],
            note: "Moyenne des études, comme dans le résumé de l'article. Les meilleurs, à l'inverse, sous-estimaient légèrement leur position.",
          },
          {
            t: "p",
            text: "Dans l'une des expériences, une courte formation à la logique a amélioré chez les participants les plus faibles à la fois le résultat et la précision de l'auto-évaluation. C'est l'argument principal des auteurs pour soutenir que la surestimation venait du manque de compétence, et non du désir de faire bonne figure.",
          },
        ],
      },
      {
        id: "courbe",
        h2: "La courbe de Dunning-Kruger : la vraie et la « montagne de la stupidité »",
        blocks: [
          {
            t: "p",
            text: "Si vous cherchez la courbe de l'effet Dunning-Kruger, vous tombez sur un graphique spectaculaire : la confiance grimpe sur la « montagne de la stupidité », plonge dans la « vallée du désespoir » et remonte lentement vers la compétence. Une belle image de l'apprentissage, mais **ce n'est pas ce que l'étude a trouvé**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "L'étude a montré que la confiance monte d'abord en flèche, puis s'effondre.",
                fact: "Chaque personne a été mesurée une seule fois. Le graphique montre deux lignes sur quatre groupes de compétence : le résultat réel monte en pente raide, l'auto-évaluation reste presque plate. Les lignes se croisent ; il n'y a ni montagne ni vallée.",
              },
              {
                myth: "Les débutants se croient meilleurs que les experts.",
                fact: "Les plus faibles se plaçaient au-dessus de la moyenne, mais tout de même plus bas que ne se plaçaient les plus forts.",
              },
              {
                myth: "L'effet prouve que les gens sûrs d'eux sont incompétents.",
                fact: "Il décrit une tendance dans des groupes, pas une règle pour les individus. Beaucoup de gens sûrs d'eux sont compétents, beaucoup de débutants sont modestes.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Deux lignes sur quatre quartiles : le centile réel monte en pente raide d'environ 12 à 86, l'auto-évaluation reste presque plate, d'environ 60 à 75",
            caption: "La forme du graphique original : résultat réel et auto-évaluation par quart de compétence.",
            brief: "Тот же график, что в EN, с французскими подписями: ось X — « Quart le plus faible », « 2e », « 3e », « Quart le plus fort »; линии « Résultat réel » и « Auto-évaluation ». Без « горы глупости ».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existe",
        h2: "L'effet Dunning-Kruger existe-t-il vraiment ?",
        blocks: [
          {
            t: "p",
            text: "C'est la question la plus importante, et la réponse honnête est : **en partie, et il est plus petit qu'on ne le raconte d'habitude**.",
          },
          { t: "h3", text: "L'argument « c'est surtout de la statistique »" },
          {
            t: "p",
            text: "En 2016 et 2017, Edward Nuhfer et ses collègues ont utilisé des **nombres aléatoires** à la place de vraies auto-évaluations. Tracé comme en 1999, le pur bruit a donné une image très proche : le groupe faible « surestime », le groupe fort « sous-estime ». Deux phénomènes banals suffisent : la régression vers la moyenne (les résultats extrêmes sont en partie dus au hasard) et l'habitude de presque tout le monde de se placer un peu au-dessus de la moyenne.",
          },
          {
            t: "p",
            text: "En 2020, Gilles Gignac et Marcin Zajenkowski ont testé l'hypothèse avec des méthodes qui évitent ce piège, sur des données de tests d'intelligence. Leur conclusion : l'effet est **en grande partie** un artefact, et la part réelle est au mieux petite.",
          },
          { t: "h3", text: "L'argument « il en reste quelque chose de vrai »" },
          {
            t: "p",
            text: "En 2021, Rachel Jansen, Anna Rafferty et Tom Griffiths ont recueilli de nouvelles données sur des tests de grammaire et de logique et construit un modèle qui tient compte du bruit et de l'habitude « je suis au-dessus de la moyenne ». Ces deux raisons ne suffisaient pas : les plus faibles, en plus, **tenaient moins compte des indices** sur leur réussite.",
          },
          {
            t: "compare",
            good: {
              title: "Ce qui se confirme",
              items: [
                "Les gens estiment en général leur résultat de façon imprécise.",
                "Chez les plus faibles, l'auto-évaluation est en moyenne trop haute.",
                "Le retour d'information et l'apprentissage rendent l'auto-évaluation plus juste.",
              ],
            },
            bad: {
              title: "Ce qui ne se confirme pas",
              items: [
                "La courbe spectaculaire avec la « montagne de la stupidité ».",
                "Que les moins compétents soient les plus sûrs d'eux.",
                "Coller une étiquette sur des individus.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Évaluer ses propres capacités : un mini-test",
        blocks: [
          {
            t: "p",
            text: "Un effet de groupe ne se reproduit pas sur une seule personne, mais on peut en sentir l'idée : l'impression « ça s'est bien passé » ne coïncide pas avec le résultat. Faites votre estimation avant de voir la première question.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "comment-contrer",
        h2: "Comment contrer l'effet Dunning-Kruger, au travail et ailleurs",
        blocks: [
          {
            t: "p",
            text: "Comment ne pas confondre assurance et compétence ? En entretien et au travail, on cherche volontiers l'effet Dunning-Kruger chez les autres, mais il est plus utile de le chercher chez soi. L'auto-évaluation des candidats ou des collaborateurs se compare mieux à une tâche pratique qu'à l'assurance qu'ils affichent : assurance et compétence sont moins liées qu'il n'y paraît.",
          },
          {
            t: "steps",
            items: [
              { title: "Confrontez à l'extérieur", text: "Notes, délais, un second avis. Le sentiment d'assurance est une information, pas une preuve." },
              { title: "Demandez un retour concret", text: "« Qu'est-ce que tu changerais ? » apporte plus que « Alors, c'était bien ? »." },
              { title: "Les bases d'abord, le jugement ensuite", text: "Une courte formation à la logique a déjà rendu plus juste l'auto-évaluation des participants de 1999." },
              { title: "Pensez aussi au piège inverse", text: "Les personnes compétentes se sous-estiment souvent. Se sentir imposteur malgré de bons résultats, c'est le syndrome de l'imposteur : un autre phénomène." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ce n'est qu'un des angles morts de la pensée. Un autre se sent dans le [test de Stroop](/tests-cognitifs/test-de-stroop) : connaître l'astuce n'empêche pas le mot de vous ralentir.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Que signifie l'effet Dunning-Kruger, en termes simples ?",
        a: "Qui connaît encore peu une chose a tendance à se surestimer, notamment parce qu'on ne repère les erreurs qu'avec la compétence même qui permet de les éviter.",
      },
      {
        q: "Comment décrire l'effet Dunning-Kruger en une phrase ?",
        a: "C'est la tendance, observée en moyenne, des personnes peu expérimentées dans un domaine à surestimer leur niveau. C'est une tendance de groupe, pas un diagnostic ni une raison de coller des étiquettes.",
      },
      {
        q: "L'effet Dunning-Kruger existe-t-il vraiment ?",
        a: "En partie. Les simulations montrent que le tableau classique vient en grande partie du bruit statistique et de l'habitude de se placer au-dessus de la moyenne. Certaines études trouvent tout de même chez les plus faibles un effet réel plus petit.",
      },
      {
        q: "La « montagne de la stupidité » existe-t-elle ?",
        a: "Non. C'est une illustration populaire, pas un résultat de l'étude de 1999 : chaque personne a été mesurée une seule fois, et le graphique n'a ni montagne ni vallée.",
      },
      {
        q: "Qu'est-ce que l'effet Dunning-Kruger inversé ?",
        a: "On désigne ainsi l'autre côté du graphique : les plus compétents se sous-estiment légèrement, car ils supposent que ce qui est facile pour eux l'est pour tout le monde. On le confond parfois avec le syndrome de l'imposteur, qui est un autre phénomène.",
      },
      {
        q: "Comment contrer l'effet Dunning-Kruger ?",
        a: "Confronter le sentiment « ça s'est bien passé » à un résultat objectif, demander un retour concret et apprendre les bases avant de juger son propre travail.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/tests-cognitifs/test-de-stroop", title: "Test de Stroop", body: "Comment la lecture automatique l'emporte sur l'intention." },
      { href: "/articles/ameliorer-sa-memoire", title: "Comment améliorer sa mémoire", body: "Une autre idée populaire confrontée aux données." },
      { href: "/articles/memoire-de-travail", title: "Mémoire de travail", body: "Le petit bloc-notes par lequel passe chaque pensée." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Méthode Pomodoro ─────────────────────────────
  {
    key: "pomodoro-technique",
    slug: "methode-pomodoro",
    name: "Méthode Pomodoro",
    blurb: "Un minuteur Pomodoro gratuit en ligne et le fonctionnement de la méthode : étapes, révisions, recherche sur les pauses.",
    title: "Méthode Pomodoro : minuteur en ligne et mode d'emploi",
    description:
      "Pomodoro timer gratuit, sans inscription : 25 min de travail, 5 de pause, une pause longue tous les 4 cycles. Comment marche la méthode Pomodoro.",
    h1: "Méthode Pomodoro et minuteur Pomodoro",
    cluster: "méthode Pomodoro · technique Pomodoro · pomodoro timer · minuteur pomodoro · contre la procrastination · pour réviser",
    lead:
      "Appuyez sur « Démarrer » et travaillez 25 minutes sur une seule chose. Quand le minuteur sonne, 5 minutes de pause. Après quatre cycles, la pause s'allonge. C'est toute la méthode Pomodoro ; le minuteur ci-dessous compte pour vous, gratuitement et sans inscription.",
    tool: "pomodoro-timer",
    takeaways: [
      "La **technique Pomodoro** découpe le travail en **blocs de 25 minutes** (les « pomodoros ») séparés par des **pauses de 5 minutes**, avec une **pause de 15 à 30 minutes** tous les quatre blocs.",
      "Elle a été inventée par **Francesco Cirillo** à la fin des années 1980 : étudiant, il chronométrait ses révisions avec un minuteur de cuisine en forme de tomate.",
      "Elle agit surtout ainsi : il devient plus facile de commencer, l'attention se protège mieux des distractions et les pauses arrivent avant l'épuisement.",
      "Les études directes sur la méthode sont rares, mais la recherche sur les pauses soutient l'idée : des pauses courtes et programmées aident à garder l'attention et à moins se fatiguer.",
      "25 minutes sont un point de départ, pas une règle. La durée se change dans les réglages du minuteur.",
    ],
    sections: [
      {
        id: "definition",
        h2: "Qu'est-ce que la méthode Pomodoro ?",
        blocks: [
          {
            t: "p",
            text: "La méthode Pomodoro est une **technique de gestion du temps** fondée sur de courts blocs de travail concentré, chronométrés. Au lieu d'un vague « toute la journée sur le rapport », vous faites une seule promesse : 25 minutes, et uniquement cette tâche.",
          },
          {
            t: "steps",
            items: [
              { title: "Choisissez une tâche", text: "Décidez à quoi sert ce pomodoro. Une seule chose, assez petite pour pouvoir commencer tout de suite." },
              { title: "Travaillez 25 minutes", text: "Lancez le minuteur et ne vous laissez pas distraire jusqu'à la sonnerie. Si autre chose vous vient à l'esprit, notez-le et revenez à la tâche." },
              { title: "5 minutes de pause", text: "Levez-vous, étirez-vous, regardez par la fenêtre, buvez un verre d'eau. Si possible, loin de l'écran." },
              { title: "Tous les quatre pomodoros, une pause longue", text: "15 à 30 minutes. Puis un nouveau cycle." },
            ],
          },
          { t: "h3", text: "Pourquoi « pomodoro » ?" },
          {
            t: "p",
            text: "Francesco Cirillo a inventé la méthode à la fin des années 1980, quand il était étudiant en Italie. Pour se forcer à réviser, il remontait un minuteur de cuisine en forme de **tomate** (pomodoro en italien) et se promettait de ne pas se laisser distraire avant la sonnerie. Le nom est resté à la méthode et à chaque bloc de 25 minutes : voilà pourquoi on dit « pomodoro » en italien dans le monde entier.",
          },
        ],
      },
      {
        id: "minuteur",
        h2: "Comment utiliser le minuteur Pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Démarrer / Pause** lance le bloc en cours. Le temps s'affiche aussi dans l'onglet du navigateur : vous pouvez passer à votre fenêtre de travail.",
              "**Passer** saute au bloc suivant, **Réinitialiser** recommence le bloc en cours.",
              "Dans les **réglages**, vous changez la durée du travail, de la pause courte et de la pause longue, ainsi que le nombre de pomodoros avant la pause longue (50/10, par exemple).",
              "À la fin d'un bloc, un signal discret retentit. Les points sous l'horloge indiquent la position dans le cycle, le compteur les pomodoros du jour.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "L'onglet peut rester en arrière-plan : le minuteur calcule à partir de l'heure de fin, pas par à-coups, donc il ne prend pas de retard même si l'onglet est masqué.",
          },
        ],
      },
      {
        id: "pourquoi-ca-marche",
        h2: "Pourquoi la technique Pomodoro marche",
        blocks: [
          {
            t: "p",
            text: "Les études portant sur la technique elle-même sont étonnamment rares. Mais chacune de ses parties vise un problème connu de l'attention : c'est pourquoi on la considère souvent comme un remède simple contre la procrastination.",
          },
          {
            t: "table",
            head: ["Problème", "Ce que fait la méthode"],
            rows: [
              ["Commencer une grosse tâche est difficile", "25 minutes, c'est une promesse petite et concrète ; commencer est plus facile que « finir le rapport »."],
              ["Distractions permanentes", "Ce qui distrait se note pour plus tard au lieu d'être fait tout de suite : l'attention reste sur une tâche."],
              ["L'attention baisse sur la durée", "Les pauses arrivent comme prévu, avant l'épuisement, pas après."],
              ["Passer d'une tâche à l'autre", "Une tâche par pomodoro : moins de changements coûteux. Chacun oblige la [mémoire de travail](/articles/memoire-de-travail) à recharger la tâche."],
              ["Le temps file sans qu'on s'en aperçoive", "Le nombre de pomodoros montre combien de temps prennent vraiment les choses, et planifier devient plus facile."],
            ],
          },
          { t: "h3", text: "Ce que dit la recherche sur les pauses" },
          {
            t: "p",
            text: "Dans une étude de 2011, Atsunori Ariga et Alejandro Lleras ont confié à un groupe de personnes une tâche monotone de 50 minutes demandant une attention constante. D'habitude, sur une telle durée, la performance baisse. Chez ceux qui passaient brièvement à une autre tâche deux fois par séance, **elle n'a pas baissé**. L'explication des auteurs : une courte pause fait « redémarrer » l'objectif dans le cerveau, et l'attention ne s'use pas.",
          },
          {
            t: "p",
            text: "Dans une étude de 2023, Felicitas Biwer et ses collègues ont comparé des **pauses fixes**, comme dans la méthode Pomodoro, à des pauses que les étudiants prenaient quand ils le voulaient. Avec les pauses fixes, les étudiants ont déclaré **moins de fatigue, plus de concentration et plus de motivation**, pour à peu près la même quantité de travail.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Les données soutiennent donc l'idée générale, des pauses courtes et régulières, pas les chiffres précis. Il ne se passe rien de magique à la 25e minute.",
          },
        ],
      },
      {
        id: "reviser",
        h2: "La méthode Pomodoro pour réviser",
        blocks: [
          {
            t: "p",
            text: "Comment réviser avec la méthode Pomodoro ? Les premiers à l'essayer ont été des étudiants, et elle convient bien aux révisions : on reste assis longtemps, tout distrait, et le plus dur est de commencer. Nous ne promettons pas d'« apprendre deux fois plus vite » : la technique n'accélère pas la compréhension, elle aide à commencer plus souvent et à moins se disperser.",
          },
          {
            t: "ul",
            items: [
              "**Planifiez en pomodoros :** « deux pomodoros pour le chapitre trois, un pour les exercices » se tient plus facilement que « réviser la bio ».",
              "**Au moins un pomodoro d'auto-test.** Répondre de mémoire à des questions profite davantage au souvenir que la relecture.",
              "**Pendant la pause, reposez-vous vraiment.** Le fil du téléphone est aussi du travail pour le cerveau ; une marche ou un verre d'eau « redémarrent » mieux.",
              "**Répartissez les pomodoros sur plusieurs jours** pour une matière, au lieu de tout concentrer sur une soirée.",
              "**Le téléphone dans une autre pièce** pendant ces 25 minutes. La règle anti-distraction la plus simple qui marche.",
            ],
          },
        ],
      },
      {
        id: "au-travail",
        h2: "La méthode Pomodoro au travail",
        blocks: [
          {
            t: "p",
            text: "Au travail, l'ennemi principal, c'est l'interruption : messages, appels, « juste une petite question ». Un pomodoro en cours est une raison légitime de répondre un peu plus tard.",
          },
          {
            t: "compare",
            good: {
              title: "Convient pour",
              items: [
                "Textes, code, analyses, design : du travail de fond sur une seule tâche.",
                "Les choses que vous repoussez sans cesse.",
                "Les petites tâches regroupées : un pomodoro pour tous les e-mails.",
              ],
            },
            bad: {
              title: "Ne convient pas pour",
              items: [
                "Un métier fait d'interruptions (service client, astreinte).",
                "Un travail de fond qui coule pendant une heure ou plus : un bloc plus long vous ira peut-être mieux.",
                "Réunions et travail d'équipe.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro ou blocs de temps dans l'agenda ? L'un n'exclut pas l'autre. Les blocs fixent **ce que** vous faites à quel moment de la journée, les pomodoros **comment** vous travaillez à l'intérieur d'un bloc.",
          },
        ],
      },
      {
        id: "erreurs",
        h2: "Erreurs fréquentes et comment adapter la méthode",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Il faut exactement 25 minutes.", fact: "25/5, c'est le standard de Cirillo. Beaucoup préfèrent 50/10 ou 15/3. Ce qui compte, c'est un bloc fixe et une vraie pause." },
              { myth: "Sauter la pause fait gagner du temps.", fact: "Les pauses font partie de la méthode. Sans elles, l'attention se délite dès la deuxième heure." },
              { myth: "Un pomodoro interrompu compte quand même.", fact: "Dans la méthode d'origine, un pomodoro interrompu ne compte pas : on recommence. Le compteur montre le vrai temps de concentration." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "On demande parfois si cette approche aide en cas de TDAH. Beaucoup trouvent les blocs chronométrés pratiques, mais les questions sur le TDAH sont à voir avec un professionnel.",
          },
          {
            t: "cta",
            href: "/tests-cognitifs/table-de-schulte",
            title: "Échauffez votre attention",
            text: "Une minute de table de Schulte est un bon moyen de se mettre en mode travail avant le premier pomodoro.",
            button: "Aller à la table de Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Pourquoi 25 minutes pour le pomodoro ?",
        a: "C'est ce qu'a fixé Francesco Cirillo : assez long pour avancer, assez court pour commencer facilement. Aucune étude ne prouve que 25 minutes soient idéales : adaptez la durée à vous.",
      },
      {
        q: "Que faire pendant la pause de 5 minutes ?",
        a: "Ce qui régénère l'attention : se lever, s'étirer, faire quelques pas, boire de l'eau, regarder au loin. Commencer une nouvelle tâche ou plonger dans les messages n'est pas une bonne idée.",
      },
      {
        q: "Que faire si l'on est interrompu en plein pomodoro ?",
        a: "Si ça peut attendre, notez-le et revenez à la tâche. Sinon, arrêtez le pomodoro, occupez-vous-en et commencez-en un nouveau.",
      },
      {
        q: "Quelle est la méthode Pomodoro la plus efficace ?",
        a: "Celle que vous tenez : 25/5 pour démarrer, 50/10 pour un travail de fond, 15/3 les jours difficiles. Les études soutiennent le principe de pauses courtes et régulières, pas une durée précise.",
      },
      {
        q: "Existe-t-il des études sur cette technique ?",
        a: "Directes, peu. La recherche sur les pauses soutient son principe : des pauses courtes et programmées aident à garder l'attention et à moins se fatiguer.",
      },
      {
        q: "Ce minuteur Pomodoro fonctionne-t-il sans internet ?",
        a: "Oui. Une fois ouverte, la page fonctionne dans l'onglet du navigateur, sans compte. Les réglages et le compteur du jour restent uniquement dans votre navigateur.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/tests-cognitifs/table-de-schulte", title: "Table de Schulte", body: "Trouvez les nombres dans l'ordre sans quitter le centre des yeux." },
      { href: "/jeux-cerebraux/test-de-bourdon", title: "Test de Bourdon", body: "Trouvez et comptez les signes cibles : le classique de l'attention soutenue." },
      { href: "/articles/memoire-de-travail", title: "Mémoire de travail", body: "Pourquoi les changements de tâche dévorent l'attention." },
    ],
    published: "2026-12-02",
  },
];
