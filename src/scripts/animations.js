if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  initScrollReveal();
  initParallax();
}

function initScrollReveal() {
  const revealTargets = document.querySelectorAll(
    '.reveal, .stagger-children, .hero-line, .line-expand'
  );

  if (!revealTargets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  const heroLines = document.querySelectorAll('.hero-line');
  heroLines.forEach((line, i) => {
    line.querySelector('span').style.transitionDelay = `${i * 0.15}s`;
  });

  revealTargets.forEach((el) => observer.observe(el));
}

function initParallax() {
  const els = document.querySelectorAll('[data-parallax]');
  if (!els.length) return;

  let ticking = false;

  function update() {
    els.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax);
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const distance = elementCenter - viewportCenter;
      const offset = distance * speed;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  update();
}
