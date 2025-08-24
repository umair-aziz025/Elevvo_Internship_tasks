// Animate sections and testimonial cards on scroll
const sections = document.querySelectorAll('section');
const testimonialCards = document.querySelectorAll('.testimonial-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});

testimonialCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.2 + 0.2}s`;
  observer.observe(card);
});
