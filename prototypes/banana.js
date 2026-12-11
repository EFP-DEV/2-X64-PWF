let mot = 'pomme';
let lettre = 'm';
let compteur = 0;

let position = 0;
while(position < mot.length){
    console.log('position debut boucle', position, mot.charAt(position))
    
    if(mot.charAt(position) == lettre)
    {
        compteur = compteur + 1;
        console.log('compteur change', compteur);
    }

    position = position + 1;
    console.log('position fin boucle', position)
}

console.log(compteur);
