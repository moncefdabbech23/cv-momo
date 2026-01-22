const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('nav-active');
  // Animation burger → croix (optionnel)
  burger.classList.toggle('toggle');
});
//* partie quizz
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quizzForm');
  const submitBtn = document.getElementById('submitQuizz');
  const resultsDiv = document.getElementById('results');
  const restartBtn = document.getElementById('restartQuizz');

  // Réponses correctes (correspondent à tes ✅)
  const correctAnswers = {
    q1: 'b', q2: 'b', q3: 'b', q4: 'b', q5: 'a',   // HTML
    q6: 'b', q7: 'a', q8: 'c', q9: 'a', q10: 'a',  // CSS
    q11: 'a', q12: 'b', q13: 'a', q14: 'a', q15: 'b' // JS
  };

  submitBtn.addEventListener('click', () => {
    let htmlScore = 0, cssScore = 0, jsScore = 0;

    // Compter les points par catégorie
    for (let i = 1; i <= 15; i++) {
      const answer = document.querySelector(`input[name="q${i}"]:checked`);
      if (answer && answer.value === correctAnswers[`q${i}`]) {
        if (i <= 5) htmlScore++;
        else if (i <= 10) cssScore++;
        else jsScore++;
      }
    }

    // Calculs
    const totalScore = htmlScore + cssScore + jsScore;
    const percentage = Math.round((totalScore / 15) * 100);

    // Affichage par catégorie
    document.getElementById('htmlScore').textContent = `${htmlScore}/5`;
    document.getElementById('cssScore').textContent = `${cssScore}/5`;
    document.getElementById('jsScore').textContent = `${jsScore}/5`;

    // Cercle final
    const finalCircle = document.getElementById('finalCircle');
    const finalScoreEl = document.getElementById('finalScore');
    const finalMessage = document.getElementById('finalMessage');

    finalScoreEl.textContent = `${percentage}%`;
    finalCircle.className = 'final-circle'; // reset

    if (percentage >= 80) {
      finalCircle.classList.add('good');
      finalMessage.textContent = "Excellent ! Tu maîtrises vraiment bien les bases.";
    } else if (percentage >= 50) {
      finalCircle.classList.add('medium');
      finalMessage.textContent = "Pas mal ! Continue de pratiquer.";
    } else {
      finalCircle.classList.add('bad');
      finalMessage.textContent = "Courage, les bases se consolident avec la pratique !";
    }

    // Afficher résultats et masquer formulaire
    form.style.display = 'none';
    resultsDiv.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Recommencer
  restartBtn.addEventListener('click', () => {
    form.reset();
    form.style.display = 'block';
    resultsDiv.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});