let motSecret = "BANANE";
let lettresProposees = "";
let erreurs = 0;

let formulaire = document.querySelector("#proposition");
let champLettre = document.querySelector("#lettre");
let boutonProposer = document.querySelector("#proposer");
let affichageMot = document.querySelector("#mot-masque");
let affichageLettres = document.querySelector("#lettres-proposees");
let affichageErreurs = document.querySelector("#compteur-erreurs");
let dessin = document.querySelector("#dessin");
let message = document.querySelector("#message");

formulaire.onsubmit = proposerLettre;

function proposerLettre(event) {
  event.preventDefault();
  let saisie = champLettre.value;

  // Premier essai. On observe ce que le formulaire transmet.
  message.textContent = "Saisie reçue « " + saisie + " ».";
}
