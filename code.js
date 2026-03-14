// =========================================
// FORMULAIRE DE CONTACT
// on empeche le rechargement de la page
// et affiche un msg de confirmation
// =========================================
const form    = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // pas de rechargement

  formMsg.textContent = '✓ Message envoyé, merci !';
  form.reset(); // vide les champs

  // on efface le msg après 4s
  setTimeout(function() {
    formMsg.textContent = '';
  }, 4000);
});


// =========================================
// APPARITION AU SCROLL
// =========================================

const elementsAAnimer = document.querySelectorAll(
  '.film-card, .timeline li, .chiffre, .engage-fig, .bio-fig'
);

const observateur = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      // element visible alors on l'affiche
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';

      observateur.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }); // déclenche quand 12% de l'élément est visible

// on initialise chaque élément à invisible
elementsAAnimer.forEach(function(el) {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(16px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observateur.observe(el);
});