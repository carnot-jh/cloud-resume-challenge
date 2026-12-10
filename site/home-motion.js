if ('IntersectionObserver' in window &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      entry.target.classList.replace('reveal-pending', 'reveal-enter');
      observer.unobserve(entry.target);
    }
  });

  for (const section of document.querySelectorAll('.home-main > section:not(.hero)')) {
    section.classList.add('reveal-pending');
    observer.observe(section);
  }
}
