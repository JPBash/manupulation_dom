const bouton = document.getElementById("addParagraph");
const container = document.getElementById("container");

// Fonction exécutée au clic du bouton
function ajouterParagraphe() {
    const nouveauParagraphe = document.createElement("p"); // créer un paragraphe
    nouveauParagraphe.textContent = "Nouveau paragraphe ajouté"; // ajouter le texte
    container.appendChild(nouveauParagraphe); // l'ajouter dans le conteneur
}

// Ajouter l'événement clic
bouton.addEventListener("click", ajouterParagraphe);