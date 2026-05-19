let scores = [0, 0];
let joueurActif = 0;
let tour = 1;
let multiplicateur = 2;
let des = [1, 1, 1];

const MAX_SCORE = 2000;
const NOM_JOUEURS = ["Mario", "Luigi"];

 function afficherDes() {
const zone = document.getElementById("dice-zone");
zone.innerHTML = "";

des.forEach((valeur, index) => {
const de = document.createElement("div");
de.className = "die";
de.id = "de" + index;

 const positions = getPositionPoints(valeur);
positions.forEach(() => {
    const dot = document.createElement("div");
    dot.className = "dot";
    de.appendChild(dot);
    });

zone.appendChild(de);
    });
  }

function getPositionPoints(val) {
    const config = {
      1: [1],
      2: [1, 1],
      3: [1, 1, 1],
      4: [1, 1, 1, 1],
      5: [1, 1, 1, 1, 1],
      6: [1, 1, 1, 1, 1, 1]
    };
    return config[val] || [];
  }

 function lancer() {
 des = des.map(() => Math.floor(Math.random() * 6) + 1);

const somme = des.reduce((a, b) => a + b, 0);
const points = somme * multiplicateur;

scores[joueurActif] += points;
 
    afficherDes();
    mettreAJourScores();
 
    document.getElementById("message").textContent =
      NOM_JOUEURS[joueurActif] + " gagne " + points + " pts !";

setTimeout(() => {
      joueurActif = joueurActif === 0 ? 1 : 0;
      tour++;
      mettreAJourTour();
      mettreAJourJoueurActif();
    }, 800);
  }

function garder() {
    document.getElementById("message").textContent =
      NOM_JOUEURS[joueurActif] + " garde ses dés !";
 
    joueurActif = joueurActif === 0 ? 1 : 0;
    tour++;
    mettreAJourTour();
    mettreAJourJoueurActif();
  }

function choisirMult(valeur) {
    multiplicateur = valeur;
    document.getElementById("message").textContent =
      "Multiplicateur ×" + valeur + " sélectionné";
  }

function mettreAJourScores() {
    document.getElementById("pts1").textContent = scores[0] + " pts";
    document.getElementById("pts2").textContent = scores[1] + " pts";

const pct1 = Math.min((scores[0] / MAX_SCORE) * 100, 100);
    const pct2 = Math.min((scores[1] / MAX_SCORE) * 100, 100);
    document.getElementById("bar1").style.width = pct1 + "%";
    document.getElementById("bar2").style.width = pct2 + "%";
  }

function mettreAJourTour() {
document.getElementById("tour-label").textContent = "Tour " + tour;
function mettreAJourJoueurActif() {
document.getElementById("player1").className =
"player" + (joueurActif === 0 ? " active" : "");
document.getElementById("player2").className =
"player" + (joueurActif === 1 ? " active" : "");
  }

afficherDes(); 