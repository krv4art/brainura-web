// Pages des jeux en français, partie 2 (02.12.2026). Noyaux — docs/growth/seo/pages/games/<key>.fr.md.

import type { LocalizedGame } from "./index";
import { PREMIUM, T, shot } from "./fr-games";

const U = "2026-12-02";

export const FR_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Quartiers (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Quartiers",
    blurb: "Le casse-tête japonais Shikaku : découpez la grille en rectangles d'après les nombres.",
    page: {
      title: "Shikaku : règles du casse-tête japonais",
      description:
        "Le Shikaku est un jeu de logique japonais : découpez la grille en rectangles dont l'aire est égale au nombre qu'ils contiennent. Règles, astuces et niveaux.",
      h1: "Shikaku : le casse-tête japonais des rectangles",
      cluster: "Shikaku · casse-tête japonais · jeux de logique",
      lead:
        "Le Shikaku est un jeu de logique japonais : découpez la grille en rectangles de sorte que chacun contienne exactement un nombre et que ce nombre soit égal à l'aire du rectangle. On ne compte que des cases, tout le reste est de la logique. Dans Brainura, le jeu s'appelle « Quartiers ».",
      howToPlay: [
        { title: "Tracez", text: "Faites glisser le doigt sur la grille pour tracer un rectangle." },
        { title: "Un nombre chacun", text: "Chaque rectangle contient exactement un nombre." },
        { title: "Aire = nombre", text: "Le nombre de cases est égal à ce nombre." },
        { title: "Remplissez tout", text: "Couvrez toute la grille sans trou ni chevauchement. Touchez un rectangle pour le retirer." },
      ],
      sections: [
        {
          id: "formes",
          h2: "Quels rectangles permet chaque nombre",
          blocks: [
            {
              t: "table",
              head: ["Nombre", "Rectangles possibles", "En quoi ça aide"],
              rows: [
                ["1", "1×1", "Toujours une seule case : tracez-le tout de suite"],
                ["4", "1×4, 2×2, 4×1", "Trois formes, souvent une seule convient"],
                ["5, 7 (nombres premiers)", "1×5, 5×1 · 1×7, 7×1", "Uniquement des bandes droites : deux directions au plus"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Quatre formes : attendez que les voisins soient fixés"],
              ],
            },
            shot("Quartiers", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "resoudre",
          h2: "Comment résoudre un Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Commencez par l'évident", text: "Les 1 et les nombres coincés dans un angle ou entre d'autres nombres n'ont souvent qu'une forme possible." },
                { title: "Regardez les cases vides", text: "Si une case n'est accessible qu'au rectangle d'un seul nombre, elle lui appartient. C'est souvent ce qui débloque une grille difficile." },
                { title: "Servez-vous des nombres premiers", text: "5 ou 7, c'est forcément une bande droite : vous ne vérifiez que deux directions." },
                { title: "Revérifiez après chaque coup", text: "Chaque rectangle retire des possibilités aux voisins. Regardez quels nombres voisins sont maintenant sans ambiguïté." },
              ],
            },
          ],
        },
        {
          id: "jeu-de-logique",
          h2: "Un jeu de logique venu du Japon : niveaux et origine",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "les premières grilles, beaucoup d'indices" },
                { value: "10×10", label: "les grilles les plus hautes, moins d'indices" },
                { value: "1", label: "solution par grille, sans rien deviner" },
              ],
            },
            {
              t: "p",
              text: "Les grilles grandissent en passant par 6×6, 7×7 et 8×8 jusqu'à 9×9 et 10×10. Le casse-tête vient du Japon, où les magazines de jeux de logique l'ont rendu célèbre ; on l'appelle **Shikaku** (« diviser en carrés ») dans le monde entier, et « Quartiers » dans Brainura.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Quelles sont les règles du Shikaku ?", a: "Découpez la grille en rectangles de sorte que chacun contienne exactement un nombre et que son aire soit égale à ce nombre. Chaque case appartient à un seul rectangle." },
        { q: "Faut-il deviner ?", a: "Non. Chaque grille de Brainura a exactement une solution, que l'on trouve par la seule logique." },
        { q: "Quels casse-tête japonais ressemblent au Shikaku ?", a: "Le sudoku et le kakuro font partie de la même famille de casse-tête numériques sur grille. Le sudoku est aussi dans Brainura." },
        { q: "« Quartiers » est-il gratuit ?", a: "C'est un jeu Premium, inclus dans l'abonnement Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Dessin en miroir ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "dessin-en-miroir",
    name: "Dessin en miroir",
    blurb: "Dessinez la seconde moitié de l'image, symétrique par rapport à l'axe.",
    page: {
      title: "Dessin en miroir : complétez la moitié symétrique",
      description:
        "Dessin en miroir, un jeu de raisonnement spatial : complétez la moitié symétrique de l'image par rapport à l'axe, case après case. Niveaux et conseils.",
      h1: "Dessin en miroir : complétez le dessin symétrique",
      cluster: "dessin symétrique · symétrie axiale · raisonnement spatial",
      lead:
        "La moitié d'une image est dessinée sur une grille. Dessinez l'autre moitié : son reflet exact dans un miroir posé sur l'axe en pointillé, au doigt, case après case.",
      howToPlay: [
        { title: "Partez de l'axe", text: "Touchez le point de départ sur la ligne en pointillé." },
        { title: "Dessinez", text: "Déplacez le doigt. Le trait reste droit et un angle se fixe quand vous changez de direction." },
        { title: "Corrigez avec prudence", text: "Repasser sur votre trait l'efface, mais chaque angle effacé coûte de la précision." },
        { title: "Arrivée", text: "Atteignez l'anneau d'arrivée et découvrez la précision de votre moitié." },
      ],
      sections: [
        {
          id: "pourquoi-difficile",
          h2: "Pourquoi le dessin symétrique est plus difficile qu'il n'y paraît",
          blocks: [
            {
              t: "p",
              text: "Un miroir échange la droite et la gauche, mais laisse le haut et le bas à leur place. La main, elle, veut simplement recopier la forme : chaque virage devient une petite décision, vers l'axe ou loin de l'axe ? Plus le trait s'éloigne de l'axe, plus on perd facilement la distance : une erreur d'une case au premier angle vous suit jusqu'à l'arrivée.",
            },
            {
              t: "table",
              head: ["Niveau", "Ce que vous voyez en dessinant"],
              rows: [
                ["1–10", "Le bon tracé en filigrane"],
                ["11+", "Rien : vous dessinez à l'aveugle, la solution s'affiche à l'arrivée"],
                ["Plus haut", "Plus d'angles et plus de parties séparées dans l'image"],
              ],
            },
            shot("Dessin en miroir", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "symetrie",
          h2: "Le dessin symétrique sur quadrillage : la règle en trois lignes",
          blocks: [
            {
              t: "p",
              text: "La symétrie axiale est partout : les ailes d'un papillon, la façade de nombreux monuments, une feuille, notre propre visage, qui n'est pourtant jamais parfaitement symétrique. Comme on la voit sans cesse, elle paraît facile à reproduire. Le cerveau reconnaît tout de suite une figure symétrique, mais la construire point par point, c'est autre chose : il faut mesurer les distances et inverser les directions de tête.",
            },
            {
              t: "table",
              head: ["Sur le modèle", "Dans la moitié à dessiner"],
              rows: [
                ["Deux cases à gauche de l'axe", "Deux cases à droite de l'axe"],
                ["Un trait qui monte vers la droite", "Un trait qui monte vers la gauche"],
                ["Un angle en haut", "Un angle à la même hauteur"],
              ],
              note: "Les distances à l'axe restent les mêmes, les directions horizontales s'inversent, la hauteur ne change pas.",
            },
          ],
        },
        {
          id: "conseils",
          h2: "Comment tracer la moitié reflétée avec précision",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Repassez d'abord avec les yeux", text: "Un coup d'œil le long du modèle avant de commencer vous épargne des effacements ensuite." },
                { title: "Comptez les cases, n'estimez pas", text: "Chaque angle reflété est à la même distance de l'axe que l'original." },
                { title: "Angle après angle", text: "Trouvez l'angle suivant du modèle, reflétez sa position, et seulement ensuite tracez le trait." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ce n'est pas le « test du miroir » de laboratoire",
              text: "Dans la tâche de laboratoire classique, on recopie une figure en ne voyant sa main que dans un miroir. Ici, vous voyez votre main normalement et c'est vous qui dessinez la moitié reflétée.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Qu'entraîne ce jeu ?", a: "Le raisonnement spatial : garder une forme en tête et la retourner. Un exercice agréable de cette compétence précise ; les promesses de grands bienfaits pour le cerveau, la recherche ne les confirme pas." },
        { q: "Est-ce la même chose que dessiner avec les deux mains ?", a: "Non. Dessiner avec les deux mains en même temps, c'est la coordination bimanuelle : dans Brainura, c'est le jeu « Dessin synchronisé ». Ici, une seule main dessine la moitié symétrique." },
        { q: "Est-ce le test du miroir ?", a: "Non. Dans le test classique, on recopie une figure en regardant sa main dans un miroir. Ici, la main se voit normalement et vous dessinez vous-même la moitié reflétée de l'image." },
        { q: "Le jeu est-il gratuit ?", a: "C'est un jeu Premium, inclus dans l'abonnement Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Devinez l'émotion ─────────────────────────
  {
    key: "read-the-face",
    slug: "expressions-faciales",
    name: "Devinez l'émotion",
    blurb: "Nommez l'émotion du visage, du grand sourire à l'éclair de mépris.",
    page: {
      title: "Expressions faciales : un jeu pour reconnaître les émotions",
      description:
        "« Devinez l'émotion » : reconnaissez l'émotion d'après les expressions faciales, du grand sourire au mépris, et distinguez celles qui se ressemblent.",
      h1: "Expressions faciales : reconnaître les émotions sur un visage",
      cluster: "expressions faciales · reconnaître les émotions · micro-expressions",
      lead:
        "Le principe est simple : un visage apparaît et vous nommez l'émotion qu'il exprime. Aux niveaux élevés, les expressions faciales deviennent plus subtiles, s'affichent une fraction de seconde ou ne laissent voir que les yeux.",
      howToPlay: [
        { title: "Regardez", text: "Un visage apparaît. Touchez l'émotion qu'il montre." },
        { title: "Répondez vite", text: "Plus la réponse est rapide, plus le visage rapporte de points." },
        { title: "Apprenez de vos erreurs", text: "Raté ? Le visage s'affiche avec l'expression complète et le bon nom s'allume." },
        { title: "Progressez", text: "Les émotions deviennent plus subtiles et les réponses plus proches. Plus loin, le visage ne fait que passer, et parfois on ne voit que les yeux." },
      ],
      sections: [
        {
          id: "distinguer",
          h2: "Reconnaître les émotions : comment distinguer celles qui se ressemblent",
          blocks: [
            {
              t: "table",
              caption: "Expressions faciales : ce qu'il faut regarder",
              head: ["Émotion", "Signes"],
              rows: [
                ["**Joie** (sincère)", "Les joues remontent et de petites rides apparaissent autour des yeux. Un sourire de politesse reste souvent sur les lèvres."],
                ["**Surprise**", "Les sourcils se lèvent en arc, les yeux s'écarquillent, la mâchoire tombe."],
                ["**Peur**", "Les yeux sont aussi écarquillés, mais les sourcils se rapprochent et les lèvres s'étirent sur les côtés."],
                ["**Colère**", "Sourcils abaissés et froncés, lèvres serrées."],
                ["**Dégoût**", "Le nez se plisse, la lèvre supérieure se relève."],
                ["**Mépris**", "D'un seul côté : un coin de la bouche se tend et remonte."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Peur ou surprise ?",
              text: "Les deux écarquillent les yeux. Regardez les sourcils : levés en arc, c'est la surprise ; rapprochés, c'est la peur.",
            },
            shot("Devinez l'émotion", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "visages",
          h2: "Des expressions faciales dessinées par le code : comment naissent les visages",
          blocks: [
            {
              t: "p",
              text: "Les visages sont dessinés par l'application elle-même, à partir des mouvements musculaires qui composent chaque expression, selon le **Facial Action Coding System (FACS)** utilisé par les chercheurs. Le jeu peut ainsi régler précisément l'intensité d'une expression et montrer la même émotion sur des visages d'âges et d'aspects différents.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "émotions : les six classiques plus le mépris" },
                { value: "1", label: "d'entre elles ne se voit que d'un côté du visage" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Et les micro-expressions ?",
              text: "Le bref éclair du visage aux niveaux élevés rappelle ce qu'on appelle les micro-expressions. Mais c'est un exercice d'attention aux visages, pas un « détecteur de mensonge » : la mimique ne permet pas de savoir de façon fiable si quelqu'un ment.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Peut-on apprendre à mieux reconnaître les émotions ?", a: "Avec la pratique, on reconnaît plus vite et plus précisément les expressions faciales dans des tâches comme celle-ci. Dans une vraie conversation, le contexte, la voix et la posture comptent aussi : voyez le jeu comme un entraînement de l'attention, pas comme un test d'empathie." },
        { q: "Quelles émotions y a-t-il dans le jeu ?", a: "Joie, tristesse, colère, peur, surprise, dégoût et mépris, à différentes intensités." },
        { q: "Est-ce un test d'intelligence émotionnelle ?", a: "Non. Les tests d'intelligence émotionnelle sont des questionnaires sur les comportements et les relations. « Devinez l'émotion » est un jeu de reconnaissance des expressions du visage." },
        { q: "Le jeu est-il gratuit ?", a: "C'est un jeu Premium, inclus dans l'abonnement Premium. « Lire les visages », un jeu plus rapide sur les expressions agréables et désagréables, fait aussi partie de Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Traçage de lignes ─────────────────────────
  {
    key: "line-tracing",
    slug: "suivre-les-lignes",
    name: "Traçage de lignes",
    blurb: "Suivez du regard une ligne dans l'enchevêtrement et trouvez où elle finit.",
    page: {
      title: "Suivre les lignes : un exercice de perception visuelle",
      description:
        "« Traçage de lignes » : suivez une ligne des yeux seulement dans un enchevêtrement et trouvez où elle aboutit. Un exercice de poursuite visuelle pour adultes.",
      h1: "Suivre les lignes du regard : « Traçage de lignes »",
      cluster: "suivre les lignes · poursuite visuelle · exercices de perception visuelle",
      lead:
        "À gauche des chiffres, à droite des lettres, et au milieu un enchevêtrement de lignes qui se croisent. Suivez une ligne des yeux et touchez la lettre où elle aboutit. Rien à voir avec les lignes pointillées de la maternelle : ici, on suit chaque tracé sans le doigt, à travers des dizaines de croisements.",
      howToPlay: [
        { title: "Trouvez le départ", text: "Un chiffre apparaît sous l'enchevêtrement. Cherchez sa ligne à gauche." },
        { title: "Guidez des yeux", text: "Suivez la ligne à travers tous les croisements, sans le doigt." },
        { title: "Touchez l'arrivée", text: "Touchez la lettre où la ligne se termine." },
        { title: "Progressez", text: "Aux niveaux élevés, il y a plus de lignes, de croisements et de boucles." },
      ],
      sections: [
        {
          id: "origine",
          h2: "Suivre les lignes sans le doigt : d'où vient l'idée",
          blocks: [
            {
              t: "p",
              text: "Le jeu s'inspire du **Groffman Visual Tracing Test**, une tâche de poursuite visuelle issue de la recherche sur la vision et l'attention : on suit du regard une ligne dans un enchevêtrement, sans s'aider du doigt. Les yeux doivent rester sur un seul tracé pendant que des dizaines d'autres cherchent à les détourner.",
            },
            shot("Traçage de lignes", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "conseils",
          h2: "Exercices de perception visuelle : comment ne pas décrocher",
          blocks: [
            {
              t: "ul",
              items: [
                "**Ralentissez aux croisements.** La plupart des erreurs naissent là où deux lignes se rencontrent à angle aigu. Vérifiez où va votre ligne avant de continuer.",
                "**Pas les mains.** Avec le doigt, c'est plus facile, et c'est justement pourquoi ce jeu est une affaire d'yeux.",
                "**Ligne perdue ? Recommencez.** Revenez au départ au lieu de deviner au milieu de l'enchevêtrement.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Un autre exercice rien que pour les yeux",
              text: "La table de Schulte : trouvez les nombres de 1 à 25 dans l'ordre avec la vision périphérique.",
              button: "Essayer en ligne",
            },
          ],
        },
      ],
      faq: [
        { q: "Qu'entraîne le traçage de lignes ?", a: "Suivre une ligne au milieu des distractions sollicite la poursuite visuelle et l'attention sélective. Comme pour tout jeu cérébral, on progresse surtout dans le jeu lui-même." },
        { q: "Pourquoi ne pas suivre la ligne avec le doigt ?", a: "Avec le doigt, c'est beaucoup plus facile : il garde la position pendant que les yeux s'égarent. Le sens de l'exercice est que seul le regard tienne le tracé." },
        { q: "Est-ce un exercice pour enfants ?", a: "Les fiches « suivre les lignes » de maternelle travaillent le geste graphique. Ce jeu s'adresse aux adultes : des dizaines de lignes qui se croisent, des boucles et un chrono." },
        { q: "« Traçage de lignes » est-il gratuit ?", a: "Oui, c'est l'un des jeux gratuits de Brainura, sans publicité." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathémoji ─────────────────────────
  {
    key: "mathmoji",
    slug: "enigmes-mathematiques-emoji",
    name: "Mathémoji",
    blurb: "Des équations en images : trouvez la valeur de chaque symbole et résolvez la dernière ligne.",
    page: {
      title: "Énigmes mathématiques emoji : équations en images",
      description:
        "Énigmes mathématiques emoji pour adultes : trouvez le nombre caché derrière chaque symbole et résolvez la dernière équation. Exemple et pièges.",
      h1: "Énigmes mathématiques emoji : le jeu « Mathémoji »",
      cluster: "énigmes mathématiques emoji · énigme maths · équations avec des images",
      lead:
        "Quelques équations où les nombres sont remplacés par des symboles. Trouvez la valeur de chaque image et résolvez la dernière ligne. Ces énigmes mathématiques avec emoji tournent sur les réseaux sociaux ; dans Brainura, le jeu s'appelle « Mathémoji ».",
      howToPlay: [
        { title: "Observez", text: "Chaque symbole vaut un nombre précis." },
        { title: "Résolvez pas à pas", text: "Commencez par l'équation à une seule inconnue, puis remplacez." },
        { title: "Répondez", text: "Résolvez la dernière ligne et choisissez la bonne réponse." },
      ],
      sections: [
        {
          id: "exemple",
          h2: "Une énigme maths avec emoji, réponse pas à pas",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Il n'y a qu'un seul symbole : une pomme vaut **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + deux bananes = 18, donc une banane vaut **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathémoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "methode",
          h2: "Énigmes mathématiques emoji : la méthode en quatre étapes",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Trouvez la ligne la plus simple", text: "Celle qui n'a qu'un type de symbole, ou deux symboles dont l'un est déjà connu." },
                { title: "Notez la valeur", text: "De tête ou sur une feuille : 🍎 = 10. Ne vous fiez pas à l'impression." },
                { title: "Remplacez", text: "Reportez la valeur trouvée dans les autres lignes : chacune a maintenant une inconnue de moins." },
                { title: "Relisez la dernière ligne", text: "Vérifiez les signes, le nombre de symboles et ce qui est demandé avant de choisir la réponse." },
              ],
            },
            {
              t: "p",
              text: "C'est la même démarche que les systèmes d'équations du collège, avec des fruits et des animaux à la place de x et y. Qui la suit avec ordre se trompe bien moins que qui tente de deviner d'un coup d'œil.",
            },
          ],
        },
        {
          id: "pieges",
          h2: "Comment éviter les pièges",
          blocks: [
            {
              t: "p",
              text: "Les mauvaises réponses ne sont pas choisies au hasard : elles naissent d'erreurs typiques. Une réponse trop facile mérite d'être revérifiée :",
            },
            {
              t: "ul",
              items: [
                "**signe inversé** : + lu comme − ;",
                "**facteur oublié** : un symbole compté une fois au lieu de deux ;",
                "réponse **plus grande ou plus petite d'une unité** ;",
                "**valeurs échangées** entre deux symboles.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Dans certaines grilles, la question est inversée : on demande la valeur d'un symbole ou le signe qui manque dans l'équation. Lisez d'abord ce qui est demandé, calculez ensuite.",
            },
          ],
        },
        {
          id: "reseaux",
          h2: "Pourquoi ces énigmes font le tour des réseaux sociaux",
          blocks: [
            {
              t: "p",
              text: "Les équations en images ont l'air d'une blague, mais c'est de la vraie algèbre : chaque symbole est une variable et la solution est la même substitution qu'en classe. Des images simples et une dernière ligne piégeuse : voilà pourquoi on les partage et on se dispute sur la réponse.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Faut-il être bon en maths ?", a: "Non. Les calculs sont simples ; la difficulté tient à la lecture attentive et à la logique pas à pas." },
        { q: "Ce sont des énigmes pour enfants ?", a: "Tout le monde réussit les premiers niveaux, mais les grilles plus piégeuses sont pensées pour les adultes : pièges dans les réponses et questions inversées." },
        { q: "« Mathémoji » est-il gratuit ?", a: "C'est un jeu Premium, inclus dans l'abonnement Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Serpent mathématique ─────────────────────────
  {
    key: "math-snake",
    slug: "serpent-mathematique",
    name: "Serpent mathématique",
    blurb: "Guidez le serpent vers le bon résultat : un mauvais nombre termine la partie.",
    page: {
      title: "Serpent mathématique : mangez le bon résultat",
      description:
        "Le serpent mathématique, c'est le jeu du serpent avec des calculs : guidez-le vers le bon résultat, un mauvais nombre termine la partie. Règles et conseils.",
      h1: "Serpent mathématique : le jeu du serpent version calcul",
      cluster: "serpent mathématique · jeu du serpent · jeux de maths en ligne",
      lead:
        "Le serpent mathématique reprend le jeu du serpent classique avec une variante : au-dessus de la grille, une opération, et le serpent doit manger le bon résultat. Si vous mordez le mauvais nombre, la partie est finie.",
      howToPlay: [
        { title: "Calculez", text: "Résolvez l'opération dans la bulle." },
        { title: "Guidez", text: "Avec les touches de direction, menez le serpent vers le bon résultat." },
        { title: "Zéro erreur", text: "Un mauvais nombre termine aussitôt la partie." },
        { title: "Grandissez", text: "Chaque bonne réponse apporte une nouvelle opération et un serpent plus long. Les bords vous font passer de l'autre côté, mais se mordre la queue est interdit." },
      ],
      sections: [
        {
          id: "jeu-du-serpent",
          h2: "Le jeu du serpent, version calcul : deux tâches à la fois",
          blocks: [
            {
              t: "p",
              text: "Le jeu vous oblige à calculer et à planifier un trajet en même temps. Impossible de s'arrêter pour réfléchir : le serpent avance sans cesse, la réponse doit donc venir pendant que vous dirigez déjà. Plus loin, les opérations se corsent et le serpent devient plus rapide et plus long.",
            },
            {
              t: "p",
              text: "C'est pourquoi on se trompe ici plus souvent de trajet que de calcul : pendant que vous cherchez le résultat, il faut savoir où sont la tête et la queue et quel chemin vers le bon nombre est encore libre. Calcul mental et planification se disputent la même attention.",
            },
            {
              t: "compare",
              good: { title: "Rattrapable", items: ["Un mauvais virage", "Un long détour", "Traverser le bord"] },
              bad: { title: "Fin de partie", items: ["Manger un mauvais nombre", "Se mordre la queue"] },
            },
            shot("Serpent mathématique", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "conseils",
          h2: "Jeux de maths en ligne : conseils pour le serpent",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Calculez d'abord, dirigez ensuite", text: "Un mauvais virage se rattrape, un mauvais nombre non." },
                { title: "Servez-vous des bords", text: "Sortir d'un côté et rentrer de l'autre est souvent le plus court chemin." },
                { title: "Attention à la queue", text: "Quand le serpent grandit, placez vos virages de façon à laisser de la place pour le suivant." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Jeu Premium",
              text: "Les jeux Premium sont inclus dans l'abonnement Premium. Pour commencer, « Calcul rapide », l'entraînement gratuit au calcul mental, est un bon point de départ.",
            },
          ],
        },
      ],
      faq: [
        { q: "Quelles maths y a-t-il dans le serpent ?", a: "Du calcul mental rapide, qui se corse à mesure que la partie avance." },
        { q: "En quoi est-ce différent du jeu du serpent classique ?", a: "Les commandes sont les mêmes, mais il n'y a qu'une seule « nourriture » valable : le bon résultat de l'opération. Tout autre nombre termine la partie : calculez d'abord, dirigez ensuite." },
        { q: "Le serpent mathématique est-il gratuit ?", a: "C'est un jeu Premium, inclus dans l'abonnement Premium. L'alternative gratuite est « Calcul rapide »." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Lecture en miroir ─────────────────────────
  {
    key: "mirror-reading",
    slug: "lecture-en-miroir",
    name: "Lecture en miroir",
    blurb: "Lisez un texte écrit en miroir et répondez à une question.",
    page: {
      title: "Lecture en miroir : lire un texte à l'envers",
      description:
        "Un court texte en miroir ou à l'envers, puis une question. Pourquoi l'écriture en miroir est difficile à lire et comment la lire plus vite.",
      h1: "Lecture en miroir : un texte reflété ou à l'envers",
      cluster: "lecture en miroir · écriture en miroir · texte à l'envers · lire à l'envers",
      lead:
        "Un court texte est écrit à l'envers, comme vu dans un miroir. Lisez-le avant la fin du temps et répondez à une question. Le jeu a un frère, « Lecture à l'envers », où le texte est tête en bas.",
      howToPlay: [
        { title: "Lisez", text: "Lisez attentivement le texte reflété. Vous avez le temps que votre niveau permet." },
        { title: "Répondez", text: "Répondez à une question sur ce que vous avez lu." },
        { title: "Progressez", text: "Aux niveaux élevés, certains mots pâlissent, les lettres se resserrent et le texte s'incline." },
      ],
      sections: [
        {
          id: "pourquoi-difficile",
          h2: "Pourquoi lire à l'envers est difficile",
          blocks: [
            { t: "p", text: "Un lecteur expérimenté reconnaît un mot entier d'un seul regard. Si l'on reflète le texte, ce raccourci s'effondre :" },
            {
              t: "ul",
              items: [
                "des lettres comme **b** et **d**, **p** et **q** se changent l'une en l'autre ;",
                "les formes familières des mots disparaissent ;",
                "les yeux doivent aller de droite à gauche.",
              ],
            },
            {
              t: "p",
              text: "Vous ralentissez et lisez presque lettre par lettre, puis vous accélérez à mesure que les formes reflétées deviennent familières. Et comme des questions suivent le texte, déchiffrer ne suffit pas : il faut retenir le contenu pendant que l'attention est sur les lettres.",
            },
            shot("Lecture en miroir", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "ecriture-miroir",
          h2: "Écriture en miroir : de Léonard de Vinci à ce jeu",
          blocks: [
            {
              t: "quote",
              text: "Le plus célèbre maître de l'écriture en miroir est Léonard de Vinci : il remplissait ses carnets d'une écriture reflétée, de droite à gauche.",
            },
            {
              t: "table",
              head: ["Jeu", "Comment le texte est tourné", "Accès"],
              rows: [
                ["**Lecture à l'envers**", "Tête en bas", "Gratuit"],
                ["**Ce jeu**", "Reflété de gauche à droite", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Chez l'enfant qui apprend à écrire, inverser des lettres ou écrire en miroir est fréquent et passe en général avec le temps. Si cela vous inquiète, parlez-en à un professionnel (orthophoniste, médecin) : ce jeu n'en dit rien.",
            },
          ],
        },
        {
          id: "conseils",
          h2: "Comment lire plus vite un texte à l'envers",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Partez de la droite", text: "Trouvez le début de la ligne et lisez par blocs de deux ou trois mots." },
                { title: "Appuyez-vous sur le sens", text: "Une fois le thème clair, beaucoup de mots se devinent à leurs premières lettres." },
                { title: "Ne revenez pas en arrière", text: "Avancez : les questions portent sur l'essentiel, pas sur chaque mot." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "Et à quelle vitesse lisez-vous un texte normal ?",
              text: "Faites le test de vitesse de lecture gratuit : mots par minute et vérification de la compréhension.",
              button: "Faire le test",
            },
          ],
        },
      ],
      faq: [
        { q: "S'entraîner à lire en miroir a-t-il un intérêt ?", a: "C'est une façon amusante de rendre de nouveau difficile une compétence devenue automatique, et avec la pratique vous lisez plus vite. Il n'y a pas de preuve que cela améliore la lecture ou la pensée en général : prenez-le comme un défi." },
        { q: "Quelle différence avec l'écriture en miroir ?", a: "Ce sont les deux faces d'une même chose : en écriture en miroir, on écrit d'une écriture reflétée, comme Léonard ; ici, vous lisez un texte de ce genre." },
        { q: "Les jeux de lecture sont-ils gratuits ?", a: "« Lecture à l'envers » est gratuit, « Lecture en miroir » fait partie de Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Test de Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-de-bourdon",
    name: "Test de Bourdon",
    blurb: "Le test de barrage de Bourdon devient un jeu : trouvez et comptez toutes les cibles de la grille.",
    page: {
      title: "Test de Bourdon : un test d'attention en forme de jeu",
      description:
        "Le test de Bourdon en jeu d'attention : comptez lettres, chiffres, faces de dé ou constellations dans la grille. Son origine, et comment éviter les erreurs.",
      h1: "Test de Bourdon : le test d'attention classique en jeu",
      cluster: "test de barrage · test d'attention · test d2",
      lead:
        "C'est un test d'attention classique devenu jeu : dans Brainura, vous avez une grille remplie de signes et une cible. Parcourez la grille avec soin, comptez chaque apparition de la cible et choisissez le bon nombre avant la fin du temps.",
      howToPlay: [
        { title: "Regardez la cible", text: "Au-dessus de la grille : une lettre, un chiffre, une face de dé ou une constellation." },
        { title: "Parcourez et comptez", text: "Comptez chaque apparition de la cible dans la grille." },
        { title: "Choisissez le nombre", text: "Choisissez le bon total parmi les réponses." },
        { title: "Dans les temps", text: "Répondez avant la fin du chrono. Aux niveaux élevés, les grilles sont plus denses et les signes plus proches." },
      ],
      sections: [
        {
          id: "modes",
          h2: "Quatre modes",
          blocks: [
            {
              t: "table",
              head: ["Mode", "Ce que vous comptez", "Où est la difficulté"],
              rows: [
                ["**Lettres**", "La lettre cible", "Des lettres proches, comme b et d"],
                ["**Chiffres**", "Le chiffre cible", "Des chiffres proches, comme 6 et 9"],
                ["**Faces de dé**", "Une face de dé", "Distinguer d'un coup d'œil cinq points de six"],
                ["**Constellations**", "Une figure d'étoiles", "Des motifs au lieu de signes"],
              ],
            },
            shot("Test de Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "origine",
          h2: "Qu'est-ce que le test de Bourdon ?",
          blocks: [
            {
              t: "p",
              text: "La tâche remonte au psychologue français **Benjamin Bourdon**, qui décrivit à la fin du XIXe siècle une épreuve fondée sur le barrage de lettres. Ses variantes, les **tests de barrage**, servent encore aujourd'hui en psychologie à observer la stabilité et la sélectivité de l'attention : avec quelle régularité une personne parcourt le matériel sans sauter de cibles ni en marquer de fausses.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Un jeu, pas une évaluation",
              text: "Chez le psychologue, c'est un outil d'évaluation avec un protocole strict. Ici, c'est un jeu d'entraînement pour adultes : comme test d'attention, le résultat ne vaut rien.",
            },
          ],
        },
        {
          id: "famille",
          h2: "Un test de barrage parmi d'autres : du barrage de lettres au d2",
          blocks: [
            {
              t: "p",
              text: "Après Bourdon, de nombreuses tâches semblables sont apparues. Elles ont toutes la même structure : beaucoup de matériel à parcourir, peu de cibles cachées parmi des signes qui se ressemblent, et un temps qui file. C'est surtout le matériel à regarder qui change.",
            },
            {
              t: "table",
              head: ["Tâche", "Ce qu'on cherche"],
              rows: [
                ["**Barrage de lettres**", "Une ou deux lettres dans des lignes de lettres imprimées"],
                ["**Anneaux de Landolt**", "Des anneaux ouverts dans une direction donnée"],
                ["**Test d2**", "La lettre d avec deux traits, parmi des d et des p portant un nombre de traits différent"],
                ["**Ce jeu**", "Lettres, chiffres, faces de dé ou constellations, comptées au lieu d'être barrées"],
              ],
              note: "En psychologie, ces tâches s'administrent selon des règles précises ; dans le jeu, elles servent seulement à s'entraîner.",
            },
          ],
        },
        {
          id: "conseils",
          h2: "Comment réussir un test d'attention sans erreur",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Suivez un ordre", text: "Ligne par ligne, comme pour lire. Les sauts dans la grille sont la première cause d'oublis et de doubles comptes." },
                { title: "Comptez en avançant", text: "Tenez le compte au fil de la lecture au lieu de vouloir voir le total d'un seul regard." },
                { title: "Vérifiez les signes proches", text: "Un second coup d'œil rapide coûte moins qu'une mauvaise réponse." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Un autre exercice d'attention classique",
              text: "Le test de Stroop : indiquez la couleur, pas le mot, et mesurez votre effet d'interférence.",
              button: "Essayer en ligne",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Que mesure un test de barrage ?", a: "La stabilité et la sélectivité de l'attention : la capacité à chercher longtemps et précisément une cible parmi des signes qui distraient. La version en jeu sert à s'entraîner, pas à évaluer." },
        { q: "Test de Bourdon et test de barrage, c'est pareil ?", a: "Le test de Bourdon est la variante la plus connue des tests de barrage. Il en existe d'autres, par exemple avec les anneaux de Landolt ou le test d2." },
        { q: "Ce jeu est-il gratuit ?", a: "C'est un jeu Premium, inclus dans l'abonnement Premium." },
      ],
      updated: U,
    },
  },
];
