//EXERCICE1:
const nombre1 = Number(prompt("Saisir le premier nombre :"));
const nombre2 = Number(prompt("Saisir le deuxieme nombre :"));
console.log("Somme :", nombre1 + nombre2);
console.log("Difference :", nombre1 - nombre2);
console.log("Produit :", nombre1 * nombre2);
if (nombre2 !== 0) {
  console.log("Quotient :", nombre1 / nombre2);
} else {
  console.log("Quotient : impossible, division par zero.");
}
//EXERCICE 2:
const nombreSecret = Math.floor(Math.random() * 10) + 1;
let proposition;
let score = 0;
while (proposition !== nombreSecret) {
  proposition = Number(prompt("Devinez un nombre entre 1 et 10 :"));
  score++;
 if (proposition < nombreSecret) {
    console.log("Le nombre a deviner est plus grand.");
  } else if (proposition > nombreSecret) {
    console.log("Le nombre a deviner est plus petit.");
  } else {
    console.log("Bravo ! Vous avez trouve le nombre.");
    console.log("Score :", score, "tentative(s).");
  }
}