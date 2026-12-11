# Le pendu — Que se passe-t-il quand on propose une lettre ?

<a id="depart"></a>

## 1. Proposer un A

Le mot choisi pour construire le jeu est `BANANE`. Sur papier, on trace six tirets et on propose la lettre `A`. Combien de tirets faut-il remplacer ? À quelles positions ?

On copie le dossier `exercices/labo-pendu` du cours dans son dossier de travail. Si le cours se trouve uniquement sur GitHub, on choisit **Code → Download ZIP** à la racine du dépôt, on extrait l’archive, puis on copie le dossier `exercices/labo-pendu` en entier. [Dépôt du cours](https://github.com/EFP-DEV/2-X64-PWF)

On ouvre **la copie de `labo-pendu` dans l’éditeur** et **sa page `pendu.html` dans le navigateur**.

| Fichier fourni | Travail prévu |
| --- | --- |
| [pendu.html](./labo-pendu/pendu.html) | On y repère le formulaire, le mot à trouver, l’historique, le dessin et le compteur. |
| [pendu.css](./labo-pendu/pendu.css) | La mise en page et l’espacement entre les lettres sont fournis. |
| [pendu.js](./labo-pendu/pendu.js) | On complète ce fichier pendant la partie classique. |
| Dossier `images` | Sept dessins, de [pendu-0.svg](./labo-pendu/images/pendu-0.svg) à [pendu-6.svg](./labo-pendu/images/pendu-6.svg). On garde le dossier à côté de la page HTML. |

On saisit `A`, puis on clique sur **Proposer**. Le message reprend la saisie. Les six tirets restent à l’écran. On remplace `A` par `N` et on appuie sur **Entrée** depuis le champ. Où retrouve-t-on le `N` ?

Dans `pendu.js`, on repère `formulaire.onsubmit = proposerLettre;`. Le clic et la touche Entrée déclenchent tous deux la soumission du formulaire. À chaque soumission, le navigateur appelle `proposerLettre` avec l’événement. L’instruction fournie `event.preventDefault();` empêche la navigation prévue pour cet envoi. On garde ainsi la partie en cours. La ligne suivante lit la valeur du champ **à cet instant**.

Pour chaque nouvel envoi, si le champ contient encore la proposition précédente, on sélectionne tout son contenu et on le remplace. Après chaque modification de `pendu.js`, on enregistre le fichier et on recharge `pendu.html`. Un rechargement démarre une nouvelle partie.

<a id="masque"></a>

## 2. Faire apparaître les deux A

Dans la console de la page, on saisit `motSecret.indexOf("A")`. On retrouve l’indice `1`. À quel autre indice se trouve un `A` ? On le vérifie avec `motSecret.charAt(...)`, en remplaçant les trois points par l’indice prévu.

Pour préparer le mot à afficher, on reprend les lettres de `BANANE` une par une. Pour chaque position, on pose la même question. **La lettre à cette position figure-t-elle parmi les lettres déjà proposées ?** Si oui, on la recopie. Sinon, on ajoute un tiret bas.

Sur papier, on part de `lettresProposees = "A"` et d’un texte vide. À l’indice `0`, le mot contient `B`. La recherche de `B` dans `"A"` donne `-1` et le texte devient `"_"`. À l’indice `1`, la recherche de `A` donne `0`. Quel texte obtient-on après ce deuxième passage ? On poursuit jusqu’à l’indice `5`.

Le même calcul servira à préparer les tirets au chargement, puis à afficher les lettres après chaque proposition. Dans **`pendu.js`**, après la fonction fournie, on ajoute cette définition. On remplace `___` par la valeur à ajouter quand le caractère a déjà été proposé.

```js
function construireMasque() {
  let masque = "";
  let indice = 0;

  while (indice < motSecret.length) {
    let caractere = motSecret.charAt(indice);
    if (lettresProposees.indexOf(caractere) === -1) {
      masque = masque + "_";
    } else {
      masque = masque + ___;
    }
    indice = indice + 1;
  }
  return masque;
}
```

`return masque;` termine l’appel et en donne le résultat. **En dehors des deux fonctions**, on ajoute `affichageMot.textContent = construireMasque();` à la fin du fichier. On enregistre et on recharge. Le mot visible comporte toujours six tirets. Que va-t-il se passer si on change les lettres proposées dans la console ?

Dans la console, on effectue les trois essais dans l’ordre, sans recharger.

| Instruction à saisir | Observation à faire |
| --- | --- |
| `lettresProposees = "A";` | On observe le mot dans la page. Les tirets sont toujours là. |
| `construireMasque()` | La console donne `"_A_A__"`. Le mot dans la page a-t-il changé ? |
| `affichageMot.textContent = construireMasque();` | Les deux `A` apparaissent aussi dans la page. |

On remplace `lettresProposees` par `"AN"` dans la console, puis on fait afficher le nouveau masque dans la page. Le résultat attendu est `_ANAN_`. On explique pourquoi les deux `A` apparaissent encore. On recharge pour effacer ces essais.

<a id="saisie"></a>

## 3. Décider si la saisie peut être jouée

Le formulaire accepte encore un envoi vide et la saisie `AB`. On essaie les deux. Quel message permettrait de corriger chaque saisie ? Dans ce jeu, une proposition contient exactement une lettre parmi les 26 lettres de A à Z. On accepte aussi leur écriture en minuscules.

Dans `proposerLettre`, on garde les deux premières instructions. **À la place du message qui recopie la saisie**, on ajoute ce premier contrôle.

```js
if (saisie.length !== 1) {
  message.textContent = "Une seule lettre est attendue.";
  return;
}
```

`!==` signifie « différent de ». Avec une saisie vide ou plusieurs caractères, le message s’affiche et `return;` termine cet appel de la fonction. Au prochain envoi, le navigateur l’appellera de nouveau.

On ajoute ensuite un deuxième contrôle. Pour une saisie d’un caractère, on cherche ce caractère dans la chaîne ci-dessous. Si son indice vaut `-1`, on affiche une indication qui précise les lettres acceptées, puis on termine l’appel.

```js
let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
```

Après les deux contrôles, on ramène les deux écritures d’une lettre à une même majuscule.

```js
let lettre = saisie.toUpperCase();
message.textContent = "Lettre proposée « " + lettre + " ».";
```

On prévoit le message pour chaque envoi, puis on essaie successivement le champ vide, `AB`, `7`, un espace seul, `é`, `a` et `A`. Seuls les deux derniers essais doivent annoncer la lettre `A` en majuscule. À ce stade, le champ garde la saisie d’origine. Quelle variable contient le résultat de la conversion ?

<details>
<summary>Pourquoi contrôler la longueur avant de chercher dans l’alphabet ?</summary>

On compare `alphabet.indexOf("A")`, `alphabet.indexOf("AB")` et `alphabet.indexOf("")`. Pour réaliser cet essai dans la console, on y déclare d’abord `alphabet` avec la ligne fournie ci-dessus. Les trois recherches donnent `0`. Une recherche réussie ne suffit donc pas à établir qu’une seule lettre a été saisie.

</details>

<a id="memoire"></a>

## 4. Garder les lettres d’un tour à l’autre

On envoie `A`, puis `a`. Le jeu reçoit deux fois la même lettre. Comment reconnaître la deuxième proposition, y compris si plusieurs tours les séparent ?

Dans `pendu.js`, `lettresProposees` est déjà déclarée **en dehors** de `proposerLettre`. Elle commence vide au chargement de la page et reste disponible entre deux envois. On y gardera les lettres jouées, dans leur ordre d’arrivée, en majuscules et sans séparateur.

Dans la fonction, juste après la préparation de `lettre` et avant son message, on écrit ces opérations dans l’ordre.

1. On cherche `lettre` dans `lettresProposees`. Si son indice est différent de `-1`, on affiche un message qui nomme la lettre déjà proposée, puis on termine l’appel.
2. Pour une nouvelle lettre, on l’ajoute à la fin de `lettresProposees`. On affecte la nouvelle chaîne à `affichageLettres.textContent`.
3. On appelle `construireMasque()` et on fait apparaître son résultat dans `affichageMot`, comme dans l’essai réalisé dans la console.

Après rechargement, on soumet `a`, puis `N`, puis `A` dans la même partie. L’historique doit passer de `A` à `AN`, puis rester à `AN`. Le mot doit atteindre `_ANAN_`. On propose ensuite `Z`. Quel changement permet de savoir que le jeu a bien enregistré cette lettre, même si aucun tiret ne bouge ?

<details>
<summary>À quel moment faut-il rechercher le doublon ?</summary>

On prend une chaîne vide et la proposition `A`. Avant l’ajout, la recherche donne `-1`. Juste après l’ajout, elle donne `0`. Une vérification placée après l’ajout déclarerait même la première proposition déjà jouée.

</details>

<a id="dessin"></a>

## 5. Faire avancer le dessin

On ouvre `images/pendu-0.svg`, puis `images/pendu-1.svg`. La potence est la même. La tête apparaît sur le deuxième dessin. On revient à `pendu.html`. Le jeu dispose déjà du nombre `erreurs`, initialisé à `0`. À quelle condition doit-il passer à `1` ?

Pour chaque nouvelle lettre enregistrée, on remplace le message « Lettre proposée » par deux possibilités. Si `motSecret.indexOf(lettre)` vaut `-1`, on augmente `erreurs` de 1 et le message signale la lettre absente. Sinon, le message signale la lettre trouvée.

On met à jour le dessin **après l’augmentation**. Comme pour l’ampoule, on change l’attribut `src` de l’image et son texte alternatif `alt`. Ici, le numéro du fichier, le texte alternatif et le compteur dépendent du même nombre. On écrit les trois instructions en s’appuyant sur le cas suivant.

| Quand `erreurs` vaut `2` | Valeur à obtenir |
| --- | --- |
| `dessin.getAttribute("src")` | `images/pendu-2.svg` |
| `dessin.alt` | `Dessin du pendu, étape 2 sur 6.` |
| `affichageErreurs.textContent` | `2` |

<details>
<summary>Qu’est-ce qui varie dans le chemin de l’image ?</summary>

Les fichiers `images/pendu-1.svg` et `images/pendu-2.svg` ont le même début et la même extension. L’expression `"images/pendu-" + erreurs + ".svg"` construit le chemin à partir du nombre disponible. On retrouve l’écriture `dessin.setAttribute("src", ...)` de l’ampoule, en remplaçant les trois points par l’expression qui prépare le chemin.

</details>

Pour pouvoir proposer la lettre suivante au clavier, on ajoute `champLettre.value = "";` et `champLettre.focus();` après le traitement d’une nouvelle lettre. Le champ se vide et le curseur y revient. Pour une saisie à corriger, le texte saisi reste disponible.

On recharge. On soumet `Z`, `Z`, `AB`, puis `A` sans recharger. On prévoit à chaque fois le message, le compteur et le masque. Seul le **premier** envoi doit faire apparaître la tête. À la fin, l’historique indique `ZA` et les deux `A` sont visibles. Dans l’inspecteur, on lit aussi le chemin de l’image et son texte alternatif.

<a id="fin"></a>

## 6. Reconnaître la fin de la partie

On recharge et on joue `B`, `A`, `N`, puis `E`. Les six lettres du mot sont visibles après seulement quatre propositions. Quelle condition permet de reconnaître la victoire, même avec un autre mot ?

On termine `proposerLettre` de manière autonome. Après la mise à jour du masque et du dessin, on prévoit les deux fins possibles.

- Si le masque est égal au mot secret, on affiche un message de victoire.
- Si le compteur atteint six erreurs, on annonce la défaite et on donne le mot à trouver.

Dans les deux cas, on garde le résultat affiché et on ferme la saisie. Les propriétés `champLettre.disabled` et `boutonProposer.disabled` acceptent la valeur `true`. Le message de fin doit rester visible après le dernier tour.

On **recharge avant chaque ligne**. À l’intérieur d’une ligne, les envois se suivent dans la même partie. On alterne le bouton et la touche Entrée.

| Envois successifs | Ce qui doit pouvoir être observé |
| --- | --- |
| `AB`, `7`, puis `a` | Les deux premières saisies donnent une indication pour les corriger. Une seule lettre figure dans l’historique, les deux `A` apparaissent, le compteur vaut 0. |
| `B`, `b`, `Z`, `z` | Le doublon est reconnu pour une lettre présente comme pour une lettre absente. L’historique vaut `BZ`, le dessin est à l’étape 1. |
| `Z`, `X`, `Y`, `W`, `V`, puis `B`, `A`, `N`, `E` | Avec cinq erreurs, la partie peut encore être gagnée. Le mot est entièrement visible et l’image reste à l’étape 5. |
| `Z`, `X`, `Y`, `W`, `V`, `U` | La sixième erreur fait apparaître le dernier dessin. Le message de défaite révèle `BANANE`. |

Après chacune des deux fins, on essaie de proposer encore une lettre. Le compteur, l’image et le message de fin doivent rester ceux du dernier tour. On recharge pour retrouver les tirets, la potence vide et un formulaire utilisable. On explique à partir de quelles valeurs sont construits le mot visible et le nom du fichier image.

On change ensuite la seule valeur de `motSecret` dans le fichier, de `"BANANE"` à `"KIWI"`. Combien de tirets doit-on voir au chargement ? On enregistre, on recharge et on propose `I`. Le masque attendu est `_I_I`. Si six tirets apparaissent au départ, on revient à l’appel de `construireMasque()` placé en dehors des fonctions. On rétablit enfin `"BANANE"`, on enregistre et on recharge.

<a id="duo"></a>

## Prolongement — Faire deviner un mot à deux

On copie le dossier du jeu terminé sous le nom `labo-pendu-duo`. C’est dans cette copie qu’on adapte `pendu.html` et `pendu.js`. Une première personne choisit le mot, puis passe le clavier à la seconde pour le faire deviner.

On ajoute un formulaire de préparation avec un libellé, un champ de type `password` pour masquer le mot pendant sa saisie et un bouton de départ. Quelle vérification de la partie classique peut-on reprendre ? La longueur attendue change. Le mot doit contenir au moins une lettre et chacune de ses lettres doit appartenir à l’alphabet du jeu.

D’abord, seul le formulaire de préparation est visible. Après un choix accepté, on conserve le mot en majuscules dans `motSecret`, on efface le champ de préparation et on masque ce formulaire. On affiche le jeu et on recalcule les tirets avec `construireMasque()`.

<details>
<summary>Comment faire apparaître en une fois le dessin et le formulaire de jeu ?</summary>

Dans le HTML, on entoure le bloc `<div class="partie">` d’un nouvel élément `<div id="jeu" hidden>`, en plaçant sa balise fermante après celle du bloc. Le formulaire de préparation se place en dehors de ce nouvel élément. L’attribut `hidden` masque tout ce que celui-ci contient au chargement. Après avoir préparé le mot, l’instruction `document.querySelector("#jeu").hidden = false;` rend l’ensemble visible.

</details>

On essaie un mot vide, puis `RAD4R`. Le formulaire de préparation doit expliquer la correction et laisser le clavier à la première personne. Avec `RADAR`, cinq tirets apparaissent. La seconde personne propose `r`. Les deux extrémités du mot doivent alors être visibles. On termine la partie, puis on recharge et on échange les rôles.

[Séance 8 — Le pendu](../session_08.md)
