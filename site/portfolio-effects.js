(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);
  const header = document.querySelector('.site-header');
  let scrollQueued = false;
  function updateScroll() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--read-progress', String(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0));
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
    scrollQueued = false;
  }
  function queueScroll() {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll); }
  }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
  window.addEventListener('load', queueScroll, { once: true });
  updateScroll();

  // Reveal individual rows only after their section is on screen.
  let observer;
  function clearPending() {
    observer?.disconnect();
    document.querySelectorAll('.fx-item-pending, .fx-item-visible').forEach(item => {
      item.classList.remove('fx-item-pending', 'fx-item-visible');
    });
  }
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const items = entry.target.querySelectorAll('.fx-item-pending');
        items.forEach((item, index) => {
          item.style.setProperty('--item-delay', `${Math.min(index * 90, 360)}ms`);
          item.classList.replace('fx-item-pending', 'fx-item-visible');
        });
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.04 });
    document.querySelectorAll('.home-main .skills-section, .home-main .journey-section, .home-main .content-section').forEach(section => {
      section.querySelectorAll('.skill-row, .cert-list li, .journey-list li, .project-card').forEach(item => item.classList.add('fx-item-pending'));
      observer.observe(section);
    });
  }
  reducedMotion.addEventListener('change', clearPending);
  window.addEventListener('beforeprint', clearPending);

  // One queued pointer update per frame; no continuous pointer render loop.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion.matches) {
    document.querySelectorAll('.project-card').forEach(card => {
      let frame = null;
      let x = 0, y = 0;
      card.addEventListener('pointermove', event => {
        const bounds = card.getBoundingClientRect();
        x = event.clientX - bounds.left;
        y = event.clientY - bounds.top;
        if (frame !== null) return;
        frame = requestAnimationFrame(() => {
          card.style.setProperty('--glow-x', `${x}px`);
          card.style.setProperty('--glow-y', `${y}px`);
          frame = null;
        });
      });
    });
  }

  document.querySelectorAll('.cert-list > li').forEach(item => {
    item.tabIndex = 0;
  });

  document.querySelectorAll('.journey-list').forEach(list => {
    const items = [...list.querySelectorAll(':scope > li')];
    if (!items.length) return;
    let current = items[0];
    function positionMarker() {
      const top = parseFloat(getComputedStyle(current, '::before').top) || 0;
      list.style.setProperty('--journey-y', `${current.offsetTop + top - 1}px`);
    }
    function activate(item, highlight = true) {
      current = item;
      items.forEach(row => row.classList.toggle('is-active', highlight && row === item));
      positionMarker();
    }
    items.forEach((item, index) => {
      item.tabIndex = 0;
      item.addEventListener('pointerenter', () => activate(item));
      item.addEventListener('pointerdown', () => activate(item));
      item.addEventListener('focus', () => activate(item));
      item.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowDown') next = items[Math.min(index + 1, items.length - 1)];
        else if (event.key === 'ArrowUp') next = items[Math.max(index - 1, 0)];
        else if (event.key === 'Home') next = items[0];
        else if (event.key === 'End') next = items[items.length - 1];
        if (!next) return;
        event.preventDefault();
        next.focus();
      });
    });
    list.addEventListener('pointerleave', () => {
      const focused = items.find(item => item.contains(document.activeElement));
      activate(focused || items[0], Boolean(focused));
    });
    list.addEventListener('focusout', event => {
      if (list.contains(event.relatedTarget)) return;
      activate(items[0], false);
    });
    activate(current, false);
    list.classList.add('is-interactive');
    if ('ResizeObserver' in window) {
      const resizeObserver = new ResizeObserver(positionMarker);
      resizeObserver.observe(list);
      items.forEach(item => resizeObserver.observe(item));
    }
    window.addEventListener('resize', positionMarker, { passive: true });
    document.fonts?.ready.then(positionMarker);
  });
})();
