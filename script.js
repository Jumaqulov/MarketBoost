// Toggle mobile navigation and animate counters
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // Animate metric counters
  const counters = document.querySelectorAll('.metric .number');
  const speed = 200; // lower = faster

  counters.forEach((counter) => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText.replace(/,/g, '');
      const increment = target / speed;

      if (count < target) {
        const newCount = Math.min(count + increment, target);
        counter.innerText = Math.floor(newCount).toLocaleString();
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };
    updateCount();
  });

  // Reveal sections on scroll
  const revealSections = document.querySelectorAll(
    '.features, .problems, .steps, .partners, .audience, .testimonials, .cta'
  );
  const options = {
    threshold: 0.2,
  };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, options);
  revealSections.forEach((section) => revealObserver.observe(section));
});