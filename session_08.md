# Séance 8 — Programmer le jeu du pendu

## 1. Une lettre proposée, deux lettres révélées

On reprend le mot de la séance 7, `BANANE`. Sur papier, on trace six traits pour le mot à deviner. On propose la lettre `A`. Combien de traits faut-il remplacer, et lesquels ?

Dans la console du navigateur, on saisit `"BANANE".indexOf("A")`. On compare le résultat au dessin sur papier. L’indice `1` suffit pour savoir que la lettre est présente. Un programme qui révèle seulement la lettre à cet indice afficherait `_A____`. Sur le papier, on lit `_A_A__`. Comment retrouver aussi le deuxième `A` ?

On ouvre la page de départ du pendu. On saisit `A` dans le champ, puis on clique sur « Proposer ». Pour le moment, le jeu répète le texte reçu. Les six traits sont toujours visibles.

[Fichiers de départ et premier essai](./exercices/session_08-pendu.md#depart)

## 2. À quel moment le jeu reçoit-il la lettre ?

On remplace le contenu du champ par `N`, puis par `B` avant d’appuyer sur Entrée. Quelle lettre le message reprend-il ? On recommence avec le bouton. Les deux gestes déclenchent le même événement, la **soumission du formulaire** (`submit`).

Dans Pixelator, le navigateur appelait `peindre` au clic sur une case. Ici, `formulaire.onsubmit = proposerLettre;` associe une fonction au formulaire. À chaque soumission, le navigateur appelle cette fonction et lui transmet l’événement. L’instruction fournie `event.preventDefault();` annule l’envoi habituel du formulaire. La page reste ouverte d’un tour à l’autre.

Dans la fonction, `champLettre.value` donne le texte présent dans le champ au moment de la lecture. Si on saisit une autre lettre sans la soumettre, la valeur du champ change. Le message du tour précédent reste affiché. On retrouve la distinction rencontrée avec l’horloge entre une valeur qui change et un texte déjà construit.

## 3. Construire le mot visible

On connaît maintenant deux chaînes. L’une contient le mot secret. L’autre garde les lettres déjà proposées. Avec `BANANE` pour mot et `AN` pour propositions, on parcourt le mot de gauche à droite. À chaque position, on lit un caractère et on décide ce qu’on recopie sur le papier. Quel masque obtient-on ?

Pour les trois premières positions, on essaie ces recherches dans la console, une par une.

```js
"AN".indexOf("B")
"AN".indexOf("A")
"AN".indexOf("N")
```

Les résultats sont `-1`, `0` et `1`. Le `0` indique que la lettre `A` se trouve au début des propositions. Il faut donc la révéler. Quand on retrouve `A` à la quatrième position du mot, la même recherche donne la même décision.

La boucle `while` de Pixelator commençait au numéro 1 pour construire la première case. Ici, la première lecture est `motSecret.charAt(0)`. Après la lecture de l’indice `5`, les six positions ont été examinées. Chercher chaque caractère du mot dans les lettres proposées permet de prendre une décision à **chaque position**, y compris lorsque la même lettre apparaît deux fois.

Le calcul sert avant le premier tour, puis après chaque nouvelle proposition. On le rassemble dans `construireMasque()`. L’instruction `return` renvoie le texte construit à l’endroit de l’appel. On peut ainsi lire ce résultat dans la console, puis utiliser le même calcul pour afficher le mot sur la page.

[Exercice — reconstruire le masque](./exercices/session_08-pendu.md#masque)

## 4. Faut-il compter la proposition ?

Le mot est toujours `BANANE`. On imagine une partie neuve et trois soumissions successives, dans cet ordre. On propose `Z`, puis `z`, puis `AB`. Pour chaque envoi, on prévoit si le dessin doit avancer et quel message permettrait de comprendre ce qui s’est passé.

<details>
<summary>Combien d’erreurs le compteur doit-il indiquer après chaque envoi ?</summary>

| Saisie | Erreurs | Effet attendu |
| --- | --- | --- |
| `Z` | 1 | Le jeu garde `Z`, signale son absence du mot et fait avancer le dessin. |
| `z` | 1 | Le message rappelle que `Z` a déjà été joué. |
| `AB` | 1 | Le message indique qu’une seule lettre est attendue. |

</details>

La **validation** décide si la saisie peut servir à jouer un tour. Le champ accepte une seule lettre de A à Z, majuscule ou minuscule. La règle suivante dépend de l’histoire de la partie. Conserver les propositions en majuscules permet de reconnaître `z` après `Z`. Une nouvelle lettre absente du mot, comme le premier `Z`, est une proposition valable qui coûte un essai.

Si la page affiche simplement « Erreur » dans les trois cas, comment savoir ce qu’il faut faire au tour suivant ? On place près du champ un message qui indique la lettre jouée ou la correction attendue. On vérifie au clavier qu’après un refus on peut corriger la saisie et soumettre la lettre suivante.

[Exercice — valider la saisie](./exercices/session_08-pendu.md#saisie) · [Retrouver les lettres déjà jouées](./exercices/session_08-pendu.md#memoire)

## 5. Terminer une partie

Dans l’exercice de l’ampoule, l’image et son texte alternatif décrivaient ensemble l’état obtenu après le clic. Ici, le nombre d’erreurs détermine l’étape du dessin. On propose une lettre absente et on compare le compteur, l’image visible et son attribut `alt` dans l’inspecteur. Un écart d’une étape invite à retrouver la valeur du compteur au moment où le programme a choisi l’image.

On joue jusqu’à la dernière lettre à découvrir. Puis on recharge la page et on joue jusqu’à la sixième erreur. Dans chaque cas, quel changement permet au programme de reconnaître que la partie est terminée ? On essaie encore de proposer une lettre et on observe le verdict et le dernier état du jeu.

[Exercice — faire avancer le dessin](./exercices/session_08-pendu.md#dessin) · [Victoire, défaite et vérifications](./exercices/session_08-pendu.md#fin)

Une partie terminée permet de relire tout un tour. On choisit une proposition dans l’historique et on explique ce que le programme a lu dans le champ, ce qu’il a conservé et comment il en a déduit le mot visible et le dessin.

## Prolongement facultatif — Choisir un mot en binôme

Une première personne saisit un mot secret, puis passe le clavier. La même saisie `BANANE` peut maintenant convenir au formulaire de préparation et être refusée dans celui qui attend une lettre. On adapte la préparation de la partie pour jouer avec un mot que la seconde personne découvre réellement.

[Exercice — préparer une partie à deux](./exercices/session_08-pendu.md#duo)
