// Pages des jeux en français (02.12.2026, même ensemble que EN/IT). Noyaux — docs/growth/seo/pages/games/<key>.fr.md.
// Mécaniques reprises des pages anglaises (vérifiées dans le code de l'appli). Noms des jeux comme dans l'appli
// (lib/models/brain_training/exercise_names/fr.dart). Vouvoiement.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-02";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Le nom du jeu est souvent le mot-clé principal : ne pas le répéter dans alt/légende, sur les pages courtes ça devient du bourrage.
  alt: "Capture d'écran du jeu dans l'application Brainura",
  caption: "Voici à quoi ressemble le jeu dans l'application Brainura.",
  brief: `Скриншот игры « ${game} » из приложения, вертикальный 3:4: ${what}. Снять французский интерфейс (capture_web.py --lang fr).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Jeu Premium",
  text: "Les jeux Premium sont inclus dans l'abonnement Premium.",
};

/** Adresses françaises des tests. */
export const T = {
  memory: "/tests-cognitifs/test-de-memoire",
  reaction: "/tests-cognitifs/test-de-reaction",
  schulte: "/tests-cognitifs/table-de-schulte",
  stroop: "/tests-cognitifs/test-de-stroop",
  reading: "/tests-cognitifs/test-de-vitesse-de-lecture",
};

export const FR_GAMES: LocalizedGame[] = [
  // ───────────────────────── Mots croisés mathématiques ─────────────────────────
  {
    key: "math-cross",
    slug: "mots-croises-mathematiques",
    name: "Mots croisés mathématiques",
    blurb: "Placez les nombres pour que tous les calculs tombent juste, en ligne comme en colonne.",
    page: {
      title: "Mots croisés mathématiques : règles et astuces",
      description:
        "Mots croisés mathématiques pour adultes : placez les nombres de la réserve pour que tous les calculs tombent juste. Règles, ordre de calcul, astuces et niveaux.",
      h1: "Mots croisés mathématiques : règles et astuces",
      cluster: "mots croisés mathématiques · mots croisés chiffres · casse-tête mathématique",
      lead:
        "Ici, les mots croisés mathématiques sont des mots croisés de calculs : chaque ligne et chaque colonne est une opération, et il faut placer les nombres de la réserve dans les cases vides pour que toutes les égalités tombent juste. Chaque nombre de la réserve s'utilise exactement une fois. Pas de vocabulaire à trouver, contrairement aux grilles de termes mathématiques de l'école : seulement des nombres.",
      howToPlay: [
        { title: "Regardez la grille", text: "Chaque ligne et chaque colonne est une opération." },
        { title: "Placez un nombre", text: "Touchez un nombre dans la réserve, puis une case vide." },
        { title: "Chaque nombre une fois", text: "Touchez un nombre déjà placé pour le retirer. Un nombre faux retourne dans la réserve." },
        { title: "De gauche à droite", text: "Les calculs se lisent de gauche à droite et de haut en bas, sans priorité de la multiplication." },
      ],
      sections: [
        {
          id: "exemple",
          h2: "Un exemple résolu pas à pas",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ligne : □ + 4 = 9", text: "Il ne manque qu'un nombre et il se trouve tout de suite : 9 − 4 = **5**." },
                { title: "Colonne : 5 × □ = 15", text: "Le cinq est déjà au croisement, donc la case vide reçoit **3**." },
                { title: "Vérifiez la réserve", text: "S'il n'y a qu'un seul trois dans la réserve, la case est réglée et vous passez aux autres nombres." },
              ],
            },
            { t: "p", text: "Sur le site, la grille ne se joue pas : le jeu se trouve dans l'application Brainura, et vous trouvez ici les règles et les astuces pour le résoudre." },
          ],
        },
        {
          id: "ce-qu-il-entraine",
          h2: "Un casse-tête mathématique pour adultes : ce qu'il entraîne",
          blocks: [
            {
              t: "p",
              text: "Peu de calcul, beaucoup d'emboîtement : chaque nombre doit fonctionner dans deux opérations à la fois, en ligne et en colonne. Vous passez sans cesse du calcul à la vérification, en gardant en tête les nombres de la réserve déjà utilisés.",
            },
            {
              t: "compare",
              good: { title: "Ce qui le rend prenant", items: ["Non seulement calculer, mais choisir le bon nombre", "Les croisements entre opérations sont des indices", "Les erreurs se voient tout de suite : le nombre repart"] },
              bad: { title: "Ce qu'il ne faut pas attendre", items: ["Des opérations posées comme à l'école", "Deviner n'aide pas : la réserve est limitée", "Des victoires faciles aux niveaux élevés"] },
            },
          ],
        },
        {
          id: "ordre",
          h2: "La règle qui surprend",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Pas de priorité des opérations",
              text: "Chaque calcul se fait strictement dans l'ordre où il est écrit : **3 + 4 × 2 = 14**, car 3 + 4 = 7, puis 7 × 2 = 14.",
            },
            shot("Mots croisés mathématiques", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "niveaux",
          h2: "Comment progressent les niveaux",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Opérations"],
              rows: [
                ["1–4", "Addition"],
                ["5–12", "+ soustraction"],
                ["13–24", "+ multiplication"],
                ["dès 25", "+ division"],
              ],
            },
            { t: "p", text: "Les grilles passent **de 7 à 14 opérations** : plus de cases vides, des nombres plus grands et des chaînes de calculs plus longues." },
          ],
        },
        {
          id: "resoudre",
          h2: "Comment résoudre des mots croisés chiffrés",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Partez d'une case isolée", text: "Dans une opération à laquelle il ne manque qu'un nombre, la case se calcule directement." },
                { title: "Servez-vous de la réserve", text: "Chaque nombre apparaît une fois. Si un seul nombre de la réserve convient à une case, placez-le : il disparaît des autres." },
                { title: "Les croisements sont la clé", text: "Un nombre au croisement de deux opérations doit marcher à la fois en ligne et en colonne." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Que sont des mots croisés mathématiques ?", a: "Une grille dont les lignes et les colonnes forment des opérations au lieu de mots. Il faut placer les nombres manquants pour que chaque égalité soit vraie. À l'école, le même nom désigne parfois une grille de vocabulaire mathématique : ce n'est pas le cas ici." },
        { q: "Comment résoudre des mots croisés mathématiques ?", a: "Commencez par les opérations auxquelles il ne manque qu'un nombre, puis comparez avec la réserve : chaque nombre s'utilise une fois. Les croisements entre deux opérations aident à écarter les mauvais candidats." },
        { q: "Pourquoi 3 + 4 × 2 fait-il 14 ici ?", a: "Chaque opération de la grille se calcule strictement de gauche à droite, sans priorité : d'abord 3 + 4 = 7, puis 7 × 2 = 14." },
        { q: "Le jeu est-il gratuit ?", a: "C'est un jeu Premium, inclus dans l'abonnement Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Fusion de nombres) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "jeu-2048",
    name: "Fusion de nombres",
    blurb: "Faites glisser les tuiles, fusionnez les nombres identiques et montez le plus haut possible.",
    page: {
      title: "Jeu 2048 en ligne : règles, stratégie et astuces",
      description:
        "Jeu 2048 en ligne : comment jouer, comment fusionner les tuiles et la stratégie du coin pour gagner. « Fusion de nombres », sans chrono ni publicité.",
      h1: "Jeu 2048 en ligne : règles, stratégie, record",
      cluster: "jeu 2048 · 2048 en ligne · comment gagner à 2048 · stratégie 2048",
      lead:
        "Dans le jeu 2048, vous déplacez toutes les tuiles d'un coup, les nombres identiques fusionnent en leur somme, et le but est d'obtenir la plus grande tuile possible avant que la grille ne se remplisse. La stratégie la plus importante est simple : gardez la plus grande tuile dans un coin.",
      howToPlay: [
        { title: "Faites glisser", text: "Avec les flèches, vous déplacez toutes les tuiles ensemble dans une direction." },
        { title: "Fusionnez", text: "Deux tuiles identiques qui se rencontrent n'en font plus qu'une, de valeur double : 2 + 2 = 4, 4 + 4 = 8, etc." },
        { title: "Nouvelle tuile", text: "Après chaque coup, une petite tuile apparaît dans une case vide." },
        { title: "Toujours plus haut", text: "La partie s'arrête quand plus aucun coup ne change la grille. Le résultat est votre plus grande tuile." },
      ],
      sections: [
        {
          id: "points",
          h2: "2048 en ligne dans Brainura : points et étoiles",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "tuile pour ★" },
                { value: "512", label: "tuile pour ★★" },
                { value: "1024", label: "tuile pour ★★★" },
              ],
            },
            {
              t: "p",
              text: "Le 2048 de Brainura n'a pas de niveaux : chaque partie est le même casse-tête, et la difficulté vient de la grille. **Il n'y a ni chrono ni limite de coups** : « Fusion de nombres » est le jeu calme de Brainura. Il récompense celui qui prévoit quelques coups à l'avance, pas les réflexes.",
            },
            shot("Fusion de nombres", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategie",
          h2: "Comment gagner à 2048 : la stratégie du coin",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Choisissez un coin", text: "Gardez-y la plus grande tuile. Presque toutes les bonnes parties se construisent autour d'un coin, avec les grands nombres alignés sur un bord." },
                { title: "Jouez sur deux ou trois directions", text: "Parfois, il faut quitter le coin : une petite tuile peut alors prendre la place de la grande." },
                { title: "Gardez le bord plein", text: "Si la rangée des grandes tuiles reste pleine, les mouvements latéraux ne cassent pas l'ordre." },
                { title: "Fusionnez tôt les petites", text: "Les 2 et les 4 éparpillés remplissent vite la grille et mettent fin à la partie." },
              ],
            },
            {
              t: "compare",
              good: { title: "À faire", items: ["Construire une rangée décroissante le long d'un bord", "Prévoir un coup d'avance avant chaque glissement", "Ranger tôt les petites tuiles"] },
              bad: { title: "À éviter", items: ["Glisser dans les quatre directions", "Sortir la grande tuile de son coin", "Laisser s'accumuler les petites tuiles"] },
            },
          ],
        },
        {
          id: "exemple",
          h2: "Comment fusionnent les tuiles : un coup en exemple",
          blocks: [
            {
              t: "table",
              head: ["Coup", "Rangée sur la grille", "Ce qui se passe"],
              rows: [
                ["Départ", "2 · 2 · 4 · 8", "Quatre tuiles alignées"],
                ["Glisser à gauche", "4 · 4 · 8 · —", "Les deux 2 deviennent 4, le reste avance"],
                ["Encore à gauche", "8 · 8 · — · —", "Les deux 4 deviennent 8"],
                ["Encore à gauche", "16 · — · — · —", "Les deux 8 deviennent 16"],
              ],
              note: "En un coup, une tuile ne fusionne qu'une fois au maximum : voilà pourquoi la chaîne demande trois coups.",
            },
          ],
        },
        {
          id: "histoire",
          h2: "C'est quoi, le jeu 2048 ? Un peu d'histoire",
          blocks: [
            {
              t: "p",
              text: "Les jeux de tuiles qui fusionnent sont devenus très populaires en 2014, après un jeu web libre dont le but est la tuile 2048, lui-même inspiré de jeux mobiles antérieurs. Les règles s'apprennent en quelques secondes, mais la planification se révèle étonnamment profonde.",
            },
          ],
        },
      ],
      faq: [
        { q: "« Fusion de nombres », c'est le même jeu que 2048 ?", a: "Les règles sont les mêmes : faire glisser, fusionner les nombres identiques et ne pas laisser la grille se remplir. Dans Brainura, les étoiles s'obtiennent avec les tuiles 256, 512 et 1024, pas seulement avec 2048." },
        { q: "Y a-t-il un chrono ?", a: "Non. Ni chrono ni limite de coups : vous pouvez réfléchir à chaque coup tranquillement." },
        { q: "Comment gagner à 2048 et quelle est la meilleure stratégie ?", a: "Gardez la plus grande tuile dans un coin, construisez le long de ce bord une rangée décroissante et évitez les coups qui sortent la grande tuile de son coin." },
        { q: "Qu'entraîne le jeu 2048 ?", a: "La planification sur plusieurs coups et l'attention à la grille. Comme pour tout casse-tête, les progrès restent surtout dans le jeu : les données sur un bénéfice pour les capacités du quotidien sont presque inexistantes." },
        { q: "Le jeu est-il gratuit ?", a: "Oui, « Fusion de nombres » est gratuit dans Brainura et sans publicité. Et sur cette page, vous pouvez jouer à 2048 en ligne directement." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "regles-du-sudoku",
    name: "Sudoku",
    blurb: "Le 9×9 classique, le sudoku diagonal et le sudoku pair-impair, sans publicité.",
    page: {
      title: "Règles du sudoku et astuces pour le résoudre",
      description:
        "Les règles du sudoku, trois techniques pour le résoudre et les niveaux. Sudoku sans publicité dans Brainura : classique, diagonal, pair-impair.",
      h1: "Règles du sudoku et les trois astuces qui comptent",
      cluster: "règles du sudoku · comment résoudre un sudoku · astuces sudoku · sudoku diagonal",
      lead:
        "Les règles du sudoku sont simples : remplissez chaque ligne, chaque colonne et chaque carré 3×3 avec les chiffres de 1 à 9, sans répétition. Commencez par les cases où un seul chiffre est possible, puis cherchez les chiffres qui n'ont qu'une place libre dans leur carré : vous résoudrez ainsi la plupart des grilles.",
      howToPlay: [
        { title: "Remplissez la grille", text: "Chaque ligne, colonne et carré 3×3 contient les chiffres de 1 à 9." },
        { title: "Aucune répétition", text: "Un chiffre ne peut se répéter ni dans sa ligne, ni dans sa colonne, ni dans son carré." },
        { title: "Comme vous préférez", text: "D'abord la case puis le chiffre, ou d'abord le chiffre puis les cases. Le pavé de chiffres est juste sous la grille." },
        { title: "Notes et annulation", text: "Notez les candidats et annulez n'importe quel coup. Un chiffre faux est retiré de la grille." },
      ],
      sections: [
        {
          id: "techniques",
          h2: "Comment résoudre un sudoku : trois techniques qui valent le coup",
          blocks: [
            {
              t: "table",
              head: ["Technique", "Principe"],
              rows: [
                ["**Singleton caché**", "Regardez un chiffre à la fois. Si le 7 ne peut aller qu'à un seul endroit d'un carré, il va là, même si la case a d'autres candidats."],
                ["**Singleton nu**", "S'il ne reste qu'un chiffre possible dans une case, écrivez-le."],
                ["**Paire**", "Deux cases d'une ligne qui n'acceptent que les deux mêmes chiffres : ces chiffres s'éliminent des autres cases de la ligne."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Astuces sudoku pour les variantes",
              text: "Dans le sudoku diagonal, les diagonales sont deux « lignes » de plus : vérifiez-les de la même façon. Dans le sudoku pair-impair, la marque « pair » ou « impair » divise par deux les candidats d'une case avant même de commencer.",
            },
          ],
        },
        {
          id: "niveaux",
          h2: "Les règles du sudoku dans les variantes : du facile au diagonal",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Grille", "Ce qui change"],
              rows: [
                ["1–10", "Classique", "46 chiffres donnés, sans chrono : une lecture attentive suffit"],
                ["11–30", "Classique", "Moins de chiffres donnés, une limite de temps apparaît"],
                ["31–50", "**Sudoku diagonal**", "Les deux grandes diagonales contiennent aussi les chiffres de 1 à 9"],
                ["dès 51", "**Sudoku pair-impair**", "Chaque case vide est marquée paire ou impaire"],
                ["Les plus hauts", "Mixtes", "Modes en alternance, à peine plus de vingt chiffres donnés"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "publicité, aucune" },
                { value: "1", label: "solution par grille, accessible par la logique" },
                { value: "Gratuit", label: "l'un des 13 jeux gratuits" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "pourquoi",
          h2: "Ce que le sudoku apporte au quotidien",
          blocks: [
            {
              t: "p",
              text: "Le sudoku ne demande aucun calcul, seulement de la logique : chaque chiffre placé est une petite déduction. Une façon calme et prenante de se concentrer quelques minutes. Comme pour tout casse-tête, le bénéfice reste surtout dans le sudoku lui-même ; un transfert vers d'autres capacités n'est pas démontré. Et si vous cherchez une application de sudoku sans publicité et avec les notes, Brainura en propose une.",
            },
          ],
        },
      ],
      faq: [
        { q: "Quelles sont les règles du sudoku ?", a: "La grille 9×9 est divisée en neuf carrés 3×3. Dans chaque ligne, chaque colonne et chaque carré, chaque chiffre de 1 à 9 doit apparaître exactement une fois." },
        { q: "Comment résoudre un sudoku rapidement ?", a: "Placez d'abord toutes les cases à candidat unique, puis cherchez les singletons cachés, chiffre par chiffre. Les notes évitent de garder les candidats en tête, et le bouton d'annulation enlève la peur de se tromper." },
        { q: "Existe-t-il une application de sudoku sans publicité ?", a: "Brainura n'a pas de publicité. Le sudoku est gratuit, comme 12 autres jeux ; Premium débloque le reste des 26 jeux." },
        { q: "Qu'est-ce que le sudoku diagonal ?", a: "Une variante où, en plus des lignes, des colonnes et des carrés, les deux grandes diagonales contiennent elles aussi chaque chiffre de 1 à 9 une seule fois." },
        { q: "Chaque sudoku a-t-il une seule solution ?", a: "Oui, chaque grille a exactement une solution, et on la trouve par la logique." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Groupes de mots (association de mots) ─────────────────────────
  {
    key: "word-groups",
    slug: "association-de-mots",
    name: "Groupes de mots",
    blurb: "Répartissez les mots du plateau en groupes de sens cachés.",
    page: {
      title: "Jeu d'association de mots : trouvez les groupes cachés",
      description:
        "« Groupes de mots » dans Brainura : répartissez les mots en groupes cachés. Les mots pièges vont dans deux groupes. Règles et conseils pour résoudre le plateau.",
      h1: "Jeu d'association de mots : trouvez les groupes cachés",
      cluster: "association de mots · jeu d'association de mots · regrouper des mots",
      lead:
        "Dans ce jeu, chaque mot du plateau appartient à un seul groupe caché, et votre tâche est de tous les retrouver. Le sel du jeu : certains mots semblent parfaitement à leur place dans deux groupes.",
      howToPlay: [
        { title: "Regardez le plateau", text: "Chaque mot appartient à un groupe caché." },
        { title: "Formez un groupe", text: "Touchez les mots d'un groupe. Le groupe se valide quand vous choisissez le dernier mot." },
        { title: "Raté ?", text: "Un mauvais choix clignote en rouge et s'efface." },
        { title: "Niveaux plus hauts", text: "Plus loin arrivent des mots en trop sans groupe, des catégories plus proches et un chrono." },
      ],
      sections: [
        {
          id: "difficulte",
          h2: "D'où vient la difficulté : pièges et catégories voisines",
          blocks: [
            { t: "p", text: "Dans « Groupes de mots », la difficulté ne vient pas du nombre de mots, mais des **pièges** :" },
            {
              t: "ul",
              items: [
                "**Des mots à double sens**, qui vont de façon crédible dans deux catégories du même plateau.",
                "**Des catégories voisines**, dont les sens se recoupent presque.",
                "**Des mots en trop**, qui n'appartiennent à aucun groupe.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Le groupe évident est souvent un piège",
              text: "Cherchez d'abord un groupe sans mot douteux et gardez pour plus tard celui qui vous tente.",
            },
            shot("Groupes de mots", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "exemples",
          h2: "Les pièges, exemples à l'appui",
          blocks: [
            {
              t: "table",
              head: ["Mot", "Dans quels groupes il pourrait aller"],
              rows: [
                ["**AVOCAT**", "Fruits et légumes, ou métiers"],
                ["**SOURIS**", "Animaux, ou matériel informatique"],
                ["**PÊCHE**", "Fruits, ou activités de plein air"],
                ["**GLACE**", "Desserts, ou objets de la salle de bains"],
              ],
              note: "Des mots d'exemple, pas un extrait d'un vrai plateau : ils montrent comment un double sens devient un piège.",
            },
          ],
        },
        {
          id: "resoudre",
          h2: "Jeu d'association de mots : comment résoudre un plateau",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Repérez les mots univoques", text: "Un mot qui n'a qu'un sens révèle sa catégorie à coup sûr." },
                { title: "Cherchez les doubles sens", text: "Les mots qui peuvent être nom et verbe, ou appartenir à deux thèmes, sont les pièges." },
                { title: "Comptez", text: "Si un groupe semble se dessiner avec un mot de trop, l'un d'eux appartient à un autre groupe." },
                { title: "Le plus dur à la fin", text: "Quand les autres sont placés, il se résout souvent tout seul." },
              ],
            },
          ],
        },
        {
          id: "langues",
          h2: "Un jeu à part pour chaque langue",
          blocks: [
            {
              t: "p",
              text: "Les banques de mots ne sont pas des traductions. Chaque langue a ses mots et ses catégories écrits exprès, parce que les bons pièges ne marchent qu'à l'intérieur d'une langue : jeux de mots et doubles sens survivent rarement à la traduction. La banque française a été construite à partir de mots français ambigus.",
            },
          ],
        },
      ],
      faq: [
        { q: "Qu'est-ce qu'un jeu d'association de mots ?", a: "Un jeu où les mots se relient par le sens : par catégorie, par thème ou par un point commun. Dans « Groupes de mots », vous rangez les mots du plateau dans les groupes auxquels ils appartiennent." },
        { q: "Pourquoi un mot va-t-il dans deux groupes ?", a: "C'est voulu. Les mots qui semblent convenir à deux catégories sont la principale source de difficulté. Une seule répartition met chaque mot dans le bon groupe." },
        { q: "« Groupes de mots » est-il gratuit ?", a: "Oui, « Groupes de mots » est gratuit dans Brainura et sans publicité." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Paires de cartes (jeu de paires) ─────────────────────────
  {
    key: "card-match",
    slug: "jeu-de-paires",
    name: "Paires de cartes",
    blurb: "Retournez les cartes et trouvez toutes les paires identiques.",
    page: {
      title: "Jeu de paires en ligne : jeu de mémoire avec cartes",
      description:
        "Jeu de paires en ligne pour adultes : mémorisez les cartes, retournez-en deux à la fois et trouvez toutes les paires. Grilles de 4×4 à 8×8.",
      h1: "Jeu de paires en ligne : un jeu de mémoire pour adultes",
      cluster: "trouver les paires · jeux de mémoire · jeu de mémoire avec cartes",
      lead:
        "« Paires de cartes » est le classique jeu de paires pensé pour les adultes, un jeu de mémoire avec cartes : pendant quelques secondes, vous voyez les cartes face visible, puis vous en retournez deux à la fois pour trouver toutes les paires avec le moins d'erreurs possible.",
      howToPlay: [
        { title: "Mémorisez", text: "Au début du tour, toutes les cartes restent visibles un court instant. Retenez-en un maximum." },
        { title: "Retournez-en deux", text: "Les cartes se cachent. Touchez-en deux pour les découvrir." },
        { title: "Paire ou indice", text: "Si elles sont identiques, elles restent visibles. Sinon, elles se retournent, mais vous connaissez deux emplacements de plus." },
        { title: "Videz la grille", text: "Trouvez toutes les paires avec le moins d'erreurs : moins d'essais ratés, meilleur résultat." },
      ],
      sections: [
        {
          id: "niveaux",
          h2: "Comment progressent les niveaux",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "paires : de la grille 4×4 à la 8×8" },
                { value: "3 s → 1 s", label: "pour mémoriser avant que les cartes se cachent" },
                { value: "Gratuit", label: "dans l'application, sans publicité" },
              ],
            },
            {
              t: "table",
              head: ["Grille", "Paires", "Ce qu'il faut"],
              rows: [
                ["**4×4**, niveau 1", "8", "Les cartes se retiennent facilement."],
                ["Grilles moyennes", "augmentent pas à pas", "Bien retenir quelques cartes plutôt que toutes vaguement."],
                ["**8×8**, niveaux élevés", "32", "De la méthode : regarder rangée par rangée et garder chaque carte vue."],
              ],
            },
            {
              t: "p",
              text: "Le niveau suit votre résultat : si vous jouez bien, il monte ; un jour sans, il redescend un peu. Sur les grandes grilles, ne retournez pas une carte au hasard si vous connaissez déjà une paire sûre.",
            },
            shot("Paires de cartes", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "conseils",
          h2: "Comment retenir plus de cartes",
          blocks: [
            {
              t: "ul",
              items: [
                "**Peu, mais sûr.** Pendant l'aperçu, mémorisez une rangée ou un coin. Qui veut tout saisir ne retient en général rien de fiable.",
                "**Nommez ce que vous voyez.** « Chat, en haut à gauche » dit dans sa tête tient mieux que l'image seule.",
                "**Les bords d'abord.** Les coins et les bords se retiennent plus facilement que les cases du centre d'une grande grille.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "L'astuce de la « paire offerte »",
              text: "Aucune paire connue ? Retournez d'abord une carte que **vous n'avez pas encore vue**. Si elle correspond à une carte dont vous vous souvenez, la paire est à vous.",
            },
          ],
        },
        {
          id: "ce-qu-il-entraine",
          h2: "Ce qu'entraîne le jeu de paires, et ce que valent les jeux de mémoire",
          blocks: [
            {
              t: "p",
              text: "Ce jeu s'appuie sur la **mémoire de travail visuelle**, la mémoire à court terme de l'aspect d'une chose et de son emplacement. Chaque essai raté ajoute une carte et une place à garder en tête jusqu'à ce que vous trouviez sa paire.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Trouver des paires améliore la mémoire dans la vie de tous les jours.",
                  fact: "L'entraînement améliore de façon fiable le score au jeu ; les preuves d'un transfert à la mémoire du quotidien sont presque inexistantes.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Quelle est l'étendue de votre mémoire ?",
              text: "Faites le test de mémoire gratuit en ligne : chiffres à l'endroit, à l'envers ou séquence sur une grille.",
              button: "Faire le test",
            },
          ],
        },
      ],
      faq: [
        { q: "Comment jouer au jeu des paires ?", a: "Toutes les cartes sont posées face cachée. À chaque tour, vous en retournez deux : si elles sont identiques, vous gardez la paire ; sinon, vous les recachez en retenant leur emplacement. La partie se termine quand toutes les paires sont trouvées." },
        { q: "Ce jeu convient-il aussi aux adultes ?", a: "Oui : c'est une façon simple et agréable de mettre à l'épreuve la mémoire visuelle à court terme, et les grandes grilles restent difficiles même pour les habitués. Attendez-vous à progresser au jeu ; les promesses d'une meilleure mémoire au quotidien, la recherche ne les confirme pas." },
        { q: "Combien de cartes compte le jeu ?", a: "Dans Brainura, le jeu commence avec 16 cartes (8 paires) et atteint 64 cartes (32 paires) aux niveaux les plus élevés." },
        { q: "Le jeu est-il gratuit ?", a: "Oui. « Paires de cartes » est l'un des 13 jeux gratuits de Brainura, sans publicité. Sur cette page, vous pouvez aussi jouer directement en ligne." },
        { q: "Quelle est la meilleure stratégie pour trouver les paires ?", a: "Pendant l'aperçu, mémorisez bien quelques emplacements, retournez des cartes nouvelles avant de deviner et prenez tout de suite une paire connue. Sur les grandes grilles, la méthode bat le hasard." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Anagrammes ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrammes",
    name: "Anagrammes",
    blurb: "Retrouvez le mot caché dans les lettres mélangées avant la fin du temps.",
    page: {
      title: "Anagrammes : le jeu de mots aux lettres mélangées",
      description:
        "Jeu d'anagrammes pour adultes : retrouvez des mots dans des lettres mélangées avant la fin du chrono. Niveaux et astuces pour aller plus vite.",
      h1: "Jeu d'anagrammes : un mot dans des lettres mélangées",
      cluster: "anagrammes · jeu d'anagrammes · lettres mélangées · trouver des mots avec des lettres",
      lead:
        "Dans les anagrammes, vous recevez un paquet de lettres mélangées et cherchez le mot qui s'y cache avant la fin du temps. Une partie est courte, mais difficile de s'arrêter.",
      howToPlay: [
        { title: "Observez", text: "Regardez les lettres mélangées et trouvez le mot qu'elles forment." },
        { title: "Écrivez", text: "Tapez la réponse et validez." },
        { title: "Un coup de pouce", text: "Pendant les 50 premiers niveaux, vous pouvez demander un indice." },
        { title: "Soyez rapide", text: "Chaque mot a son propre chrono. Résolvez-en le plus possible." },
      ],
      sections: [
        {
          id: "niveaux",
          h2: "Comment les niveaux se corsent",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Mots", "Ce qui change"],
              rows: [
                ["1–10", "Simples, du quotidien", "Environ une minute par mot"],
                ["11–30", "Moyens", "Moins de temps"],
                ["31–40", "Difficiles", "Encore moins de temps"],
                ["41–50", "Difficiles", "Des **lettres en trop** qui ne font pas partie du mot"],
                ["51+", "Difficiles", "Lettres en trop, **plus d'indices**, moins de 20 secondes tout en haut"],
              ],
            },
            {
              t: "p",
              text: "Dès le niveau 41, toutes les lettres visibles ne servent pas ; dès le 51, plus d'aide. Ensemble, ces deux règles transforment un jeu de mots tranquille en vraie épreuve de vocabulaire sous pression.",
            },
            shot("Anagrammes", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "resoudre",
          h2: "Trouver des mots avec des lettres : les astuces pour aller plus vite",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Détachez les suffixes", text: "Cherchez -tion, -ment, -age, -eur, -ette. Une fois mis de côté, il reste un morceau court et simple." },
                { title: "Repérez les groupes de lettres", text: "Des groupes comme ch, qu, gn, ou, ai vont souvent ensemble. Essayez-les au début ou à la fin du mot." },
                { title: "Alternez", text: "Séparez dans votre tête voyelles et consonnes, et essayez le schéma « consonne – voyelle » : il marche plus souvent qu'on ne le croit." },
                { title: "À voix haute", text: "Prononcées dans un nouvel ordre, les lettres révèlent le mot plus vite qu'un regard concentré." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Un exemple résolu",
              text: "**GOMEFRA** → mettez de côté A, G, E → il reste F, R, O, M → **FROM** + AGE = **FROMAGE**.",
            },
          ],
        },
        {
          id: "pourquoi",
          h2: "Pourquoi les jeux de lettres plaisent au cerveau",
          blocks: [
            {
              t: "p",
              text: "Former des mots à partir de lettres imposées oblige à chercher un mot dans la mémoire par un chemin inhabituel : non pas du sens vers le mot, mais d'une poignée de lettres vers le mot qui s'y cache. C'est justement cette recherche qui rend si satisfaisant le moment où l'on trouve.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Jouer régulièrement accélère la recherche de groupes de lettres et de mots. C'est une bonne habitude, pas une thérapie : d'après les études sur les jeux cérébraux, les progrès restent surtout cantonnés à la tâche entraînée.",
            },
          ],
        },
      ],
      faq: [
        { q: "Qu'est-ce qu'une anagramme ? Un exemple ?", a: "Un mot ou une phrase obtenus en réordonnant les lettres d'un autre, chaque lettre servant une seule fois. « Chien » et « niche », « Marie » et « aimer » sont des anagrammes l'un de l'autre." },
        { q: "Y a-t-il une limite de temps ?", a: "Oui. Chaque mot a son chrono : environ une minute aux niveaux faciles et moins de 20 secondes aux plus élevés." },
        { q: "Est-ce un anagrammeur ?", a: "Non, c'est un jeu : c'est vous qui trouvez le mot. Les anagrammeurs, ou solveurs qui trouvent des mots avec des lettres, sont un autre outil." },
        { q: "Les anagrammes sont-elles gratuites ?", a: "Oui, « Anagrammes » est l'un des jeux gratuits de Brainura, sans publicité. Sur cette page, vous pouvez aussi jouer en ligne pendant 60 secondes." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Calcul rapide (calcul mental) ─────────────────────────
  {
    key: "quick-math",
    slug: "calcul-mental",
    name: "Calcul rapide",
    blurb: "Du calcul mental chronométré : des additions simples aux opérations en plusieurs étapes.",
    page: {
      title: "Calcul mental : entraînement chronométré pour adultes",
      description:
        "Jeu de calcul mental pour adultes : opérations chronométrées, de l'addition à la division. Niveaux et astuces pour compter de tête plus vite.",
      h1: "Calcul mental : l'entraînement « Calcul rapide »",
      cluster: "calcul mental · jeu de calcul mental · entraînement calcul mental · calcul mental rapide",
      lead:
        "Avec « Calcul rapide », un jeu de calcul mental pour adultes, vous avez une opération, quelques réponses au choix et un chrono. Choisissez la bonne réponse le plus vite possible : la rapidité rapporte des points bonus.",
      howToPlay: [
        { title: "Lisez", text: "L'opération apparaît en haut de l'écran." },
        { title: "Choisissez la réponse", text: "Touchez la bonne parmi les réponses proposées." },
        { title: "Ne traînez pas", text: "La rapidité rapporte des points bonus pour chaque bonne réponse." },
        { title: "Le bilan", text: "À la fin du tour, vous voyez la précision et les points." },
      ],
      sections: [
        {
          id: "niveaux",
          h2: "Comment progressent les niveaux",
          blocks: [
            {
              t: "table",
              head: ["Niveau", "Opérations", "Réponses au choix"],
              rows: [
                ["1–10", "Addition, petits nombres", "3–4"],
                ["11–30", "+ soustraction", "de plus en plus à mesure que le niveau monte"],
                ["31–40", "+ multiplication", "de plus en plus à mesure que le niveau monte"],
                ["41+", "+ division ; tout en haut, nombres jusqu'à 200", "jusqu'à 6"],
              ],
            },
            {
              t: "p",
              text: "Avec six réponses, l'estimation seule ne suffit plus. Le niveau suit vos résultats : l'entraînement vous maintient là où il faut se concentrer, tout en restant gagnable.",
            },
            shot("Calcul rapide", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "astuces",
          h2: "Calcul mental rapide : les astuces",
          blocks: [
            {
              t: "table",
              head: ["Astuce", "Exemple"],
              rows: [
                ["**Arrondir puis corriger**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Décomposer le nombre**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Estimer d'abord**", "Avec des réponses au choix, une estimation grossière en élimine souvent la plupart"],
                ["**Apprendre des repères**", "Les carrés jusqu'à 15 et les multiples de 25 et de 12 rendent beaucoup d'opérations immédiates"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "La précision d'abord, la vitesse ensuite. Une réponse fausse et rapide coûte plus qu'une réponse juste un peu plus lente.",
            },
          ],
        },
        {
          id: "pourquoi",
          h2: "Entraînement au calcul mental : pourquoi s'y mettre adulte",
          blocks: [
            {
              t: "p",
              text: "Compter de tête est une compétence comme une autre : un exercice court et régulier la rend plus rapide et plus facile. Elle sert quand on partage l'addition au restaurant, qu'on compare des prix ou qu'on vérifie un chiffre au travail.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Voyez l'entraînement comme la pratique d'une compétence utile, pas comme un « dopage du cerveau » : les études sur l'entraînement cérébral trouvent les progrès les plus nets justement dans la tâche entraînée. Les exercices de calcul mental par niveau scolaire (CE1, CM2…) sont conçus pour les enfants ; ce jeu s'adresse aux adultes.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Et vos réflexes, ils sont rapides ?",
              text: "Faites le test de réaction gratuit : cliquez dès que le cadre passe au vert.",
              button: "Faire le test",
            },
          ],
        },
      ],
      faq: [
        { q: "Quel entraînement au calcul mental convient aux adultes ?", a: "Un entraînement qui s'adapte au niveau et met un peu de pression de temps. « Calcul rapide » dans Brainura fait les deux, et les « Mots croisés mathématiques » ajoutent un casse-tête où chaque nombre doit marcher dans deux opérations." },
        { q: "Quelles opérations y a-t-il ?", a: "D'abord l'addition, puis la soustraction (dès le niveau 11), la multiplication (dès le 31) et la division (dès le 41)." },
        { q: "Comment devenir rapide en calcul mental ?", a: "Un court exercice quotidien et quelques astuces : arrondir puis corriger, décomposer les nombres et connaître des repères comme les carrés jusqu'à 15. Visez d'abord la précision, la vitesse vient ensuite." },
        { q: "« Calcul rapide » est-il gratuit ?", a: "Oui, c'est l'un des jeux gratuits de Brainura, sans publicité." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
