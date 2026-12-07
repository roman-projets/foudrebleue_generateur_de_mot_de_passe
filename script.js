// Reprise de la logique du programme Python avec Math.random().

function generer_mot_de_passe(longuerre) {
    const minuscules = "abcdefghijklmnopqrstuvwxyz";
    const majuscules = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const chiffres = "0123456789";
    const symboles = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

    const minuscule = minuscules[Math.floor(Math.random() * minuscules.length)];
    const majuscule = majuscules[Math.floor(Math.random() * majuscules.length)];
    const chiffre = chiffres[Math.floor(Math.random() * chiffres.length)];
    const symbole = symboles[Math.floor(Math.random() * symboles.length)];

    const tous_les_caracteres = minuscules + majuscules + chiffres + symboles;
    const reste = [];

    for (let i = 0; i < longuerre - 4; i++) {
        reste.push(
            tous_les_caracteres[
                Math.floor(Math.random() * tous_les_caracteres.length)
            ]
        );
    }

    const mot_de_passe_liste = [
        minuscule,
        majuscule,
        chiffre,
        symbole,
        ...reste
    ];

    // Équivalent du mélange random.shuffle() en Python.
    for (let i = mot_de_passe_liste.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mot_de_passe_liste[i], mot_de_passe_liste[j]] =
            [mot_de_passe_liste[j], mot_de_passe_liste[i]];
    }

    return mot_de_passe_liste.join("");
}

const longueur = document.getElementById("length");
const valeurLongueur = document.getElementById("length-value");
const affichageMotDePasse = document.getElementById("password");
const boutonGenerer = document.getElementById("generate");
const boutonCopier = document.getElementById("copy");
const message = document.getElementById("feedback");

function mettreAJourLongueur() {
    valeurLongueur.textContent = `${longueur.value} caractères`;
}

function generer() {
    const longuerre = Number.parseInt(longueur.value, 10);
    affichageMotDePasse.textContent = generer_mot_de_passe(longuerre);
    message.textContent = "Mot de passe généré.";
}

async function copier() {
    const motDePasse = affichageMotDePasse.textContent;

    try {
        await navigator.clipboard.writeText(motDePasse);
        message.textContent = "Mot de passe copié !";
    } catch (erreur) {
        message.textContent = "La copie automatique est indisponible. Sélectionnez le mot de passe pour le copier.";
    }
}

longueur.addEventListener("input", mettreAJourLongueur);
boutonGenerer.addEventListener("click", generer);
boutonCopier.addEventListener("click", copier);

mettreAJourLongueur();
generer();
