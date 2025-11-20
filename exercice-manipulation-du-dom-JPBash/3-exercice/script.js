

// Resolution :

// Récupérer le paragraphe par son ID
const paragrapheElement = document.getElementById('paragraphe');

// Récupérer le bouton par son ID
const monBouton = document.getElementById('bouton');


function masquer() {
    // Masquer le paragraphe
    paragrapheElement.style.display = 'none';

    // Changer le texte du bouton
    monBouton.textContent = 'Afficher';
}


function afficher() {
    paragrapheElement.style.display = 'block';

    // Changle texte du bouton
    monBouton.textContent = 'Masquer';
}

function handleClick() {
  
    if (paragrapheElement.style.display === 'none') {
       
        afficher();
    } else {
       
        masquer();
    }

}

// NE PAS MODIFIER LE CODE CI-DESSOUS
monBouton.addEventListener('click', handleClick);