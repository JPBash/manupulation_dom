const monBouton = document.getElementById("changeColor");

// fonction qui s'execute quand on clique sur le bouton
function handleClick() {
    const paragraphe = document.querySelector("p");
    paragraphe.style.color = "red";
    paragraphe.style.fontSize = "4rem";
}

// NE PAS MODIFIER LE CODE CI-DESSOUS
monBouton.addEventListener('click', handleClick);