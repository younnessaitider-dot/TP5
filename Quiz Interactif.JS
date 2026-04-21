const QUESTIONS = [
  ["Quelle est la capitale de la France ?", "Paris"],
  ["Combien y a-t-il de jours dans une semaine ?", "7"],
  ["Quelle est la couleur du ciel par temps clair ?", "Bleu"],
  ["Quel est le resultat de 5 + 3 ?", "8"],
  ["Quel langage est utilise pour rendre une page web interactive ?", "JavaScript"]
];

function lancerQuiz() {
  let bonnesReponses = 0;

  for (let i = 0; i < QUESTIONS.length; i++) {
    const question = QUESTIONS[i][0];
    const bonneReponse = QUESTIONS[i][1];
    const reponseUtilisateur = prompt(question);

    if (
      reponseUtilisateur !== null &&
      reponseUtilisateur.trim().toLowerCase() === bonneReponse.toLowerCase()
    ) {
      alert("Reponse juste");
      bonnesReponses++;
    } else {
      alert("Reponse fausse");
    }
  }

  alert(
    "Vous avez repondu correctement a " +
      bonnesReponses +
      " questions sur " +
      QUESTIONS.length
  );
}