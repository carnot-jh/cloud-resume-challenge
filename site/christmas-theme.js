(() => {
  const button = document.querySelector('.christmas-toggle');
  if (!button) return;
  const root = document.documentElement;
  const darkToggle = document.querySelector('.theme-toggle');
  let regularTheme = root.dataset.theme || 'light';
  const snow = document.createElement('div');
  snow.className = 'season-snow';
  snow.setAttribute('aria-hidden', 'true');
  snow.hidden = true;
  document.body.append(snow);
  const lights = document.createElement('div');
  lights.className = 'season-lights';
  lights.setAttribute('aria-hidden', 'true');
  lights.hidden = true;
  document.querySelector('.site-header')?.append(lights);
  let initialized = false;
  function buildDecorations() {
    if (initialized) return;
    initialized = true;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 108; i++) {
      const flake = document.createElement('span');
      const x = (i * 37.7 + 4) % 100;
      const central = x > 22 && x < 78;
      flake.style.setProperty('--snow-x', `${x}%`);
      flake.style.setProperty('--snow-size', `${2 + i % 5}px`);
      flake.style.setProperty('--snow-opacity', String(central ? .18 + (i % 3) * .06 : .48 + (i % 4) * .12));
      flake.style.setProperty('--snow-duration', `${14 + (i * 7) % 19}s`);
      flake.style.setProperty('--snow-delay', `${-((i * 3.7) % 32)}s`);
      flake.style.setProperty('--snow-drift', `${-35 + (i * 13) % 85}px`);
      if (i % 9 === 0) { flake.className = 'crystal'; flake.textContent = '✧'; }
      fragment.append(flake);
    }
    snow.append(fragment);

    const hero = document.querySelector('.home-main .hero');
    if (hero) {
      const decor = document.createElement('div');
      decor.className = 'holiday-decor';
      decor.setAttribute('aria-hidden', 'true');
      decor.innerHTML = `<svg class="holiday-branch" viewBox="0 0 250 125" aria-hidden="true"><defs><radialGradient id="holiday-red" cx="30%" cy="25%"><stop stop-color="#eeaa8e"/><stop offset=".28" stop-color="#bf6050"/><stop offset="1" stop-color="#752f32"/></radialGradient><radialGradient id="holiday-gold" cx="28%" cy="22%"><stop stop-color="#fff1be"/><stop offset=".35" stop-color="#e5bf72"/><stop offset="1" stop-color="#96713a"/></radialGradient></defs><path d="M18 17q56.0 0 112 22" fill="none" stroke="#557454" stroke-width="2"/><path d="M18.0 17.0l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M30.4 17.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M42.9 18.1l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M55.3 19.4l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M67.8 21.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M80.2 23.8l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M92.7 26.8l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M105.1 30.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M117.6 34.4l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M86 9q56.0 0 112 22" fill="none" stroke="#557454" stroke-width="2"/><path d="M86.0 9.0l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M98.4 9.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M110.9 10.1l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M123.3 11.4l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M135.8 13.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M148.2 15.8l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M160.7 18.8l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M173.1 22.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M185.6 26.4l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M139 24q41.0 0 82 22" fill="none" stroke="#557454" stroke-width="2"/><path d="M139.0 24.0l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M148.1 24.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M157.2 25.1l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M166.3 26.4l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M175.4 28.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M184.6 30.8l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><path d="M193.7 33.8l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#2e634a" stroke-width="2.4" stroke-linecap="round"/><path d="M202.8 37.3l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#477c57" stroke-width="2.4" stroke-linecap="round"/><path d="M211.9 41.4l-9 -11m9 11l-3 -13m3 13l-10 8m10 -8l1 12" stroke="#709465" stroke-width="2.4" stroke-linecap="round"/><g fill="#b75648"><circle cx="104" cy="28" r="4"/><circle cx="113" cy="24" r="4"/><circle cx="113" cy="33" r="4"/></g><g class="holiday-bauble bauble-red"><path d="M153 30v30" stroke="#b59b67" fill="none"/><rect x="148" y="58" width="10" height="6" rx="2" fill="#c4ab72"/><circle cx="153" cy="80" r="17" fill="url(#holiday-red)"/><path d="M140 77q13 9 26 0" fill="none" stroke="#dfbc73" stroke-width="1.6"/><path d="m153 68 2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1z" fill="#e8c483"/></g><g class="holiday-bauble bauble-gold"><path d="M207 39v41" stroke="#b59b67" fill="none"/><rect x="203" y="77" width="8" height="5" rx="1" fill="#b09b6e"/><circle cx="207" cy="95" r="13" fill="url(#holiday-gold)"/><path d="m200 95 7-7 7 7-7 7z" fill="none" stroke="#f5dfaa" stroke-width="1.2"/></g></svg>`;
      const greeting = document.createElement('span');
      greeting.className = 'holiday-greeting';
      greeting.textContent = 'Merry Christmas';
      decor.append(greeting);
      for (let i = 0; i < 12; i++) {
        const star = document.createElement('span');
        star.className = 'holiday-sparkle';
        star.textContent = '✦';
        star.style.setProperty('--star-x', `${35 + (i * 19) % 59}%`);
        star.style.setProperty('--star-y', `${5 + (i * 29) % 84}%`);
        star.style.setProperty('--star-delay', `${-i * .8}s`);
        decor.append(star);
      }
      const borderLights = document.createElement('div');
      borderLights.className = 'holiday-border-lights';
      for (let i = 0; i < 30; i++) {
        const light = document.createElement('i');
        let x, y;
        if (i < 10) { x = 5 + i * 10; y = 1.3; }
        else if (i < 15) { x = 98.7; y = 14 + (i - 10) * 18; }
        else if (i < 25) { x = 95 - (i - 15) * 10; y = 98.7; }
        else { x = 1.3; y = 86 - (i - 25) * 18; }
        light.style.setProperty('--light-x', `${x}%`);
        light.style.setProperty('--light-y', `${y}%`);
        light.style.setProperty('--light-delay', `${-i * .19}s`);
        borderLights.append(light);
      }
      decor.append(borderLights);
      hero.append(decor);
      const portrait = hero.querySelector('.portrait');
      if (portrait) {
        const photoLights = document.createElement('div');
        photoLights.className = 'holiday-photo-lights';
        photoLights.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 12; i++) {
          const light = document.createElement('i');
          light.style.setProperty('--light-x', `${8 + (i % 6) * 16.8}%`);
          light.style.setProperty('--light-y', i < 6 ? '1%' : '99%');
          light.style.setProperty('--light-delay', `${-i * .35}s`);
          photoLights.append(light);
        }
        portrait.append(photoLights);
      }
    }

    const colors = ['#b45b4c', '#b79451', '#5b8f68', '#c5a76b'];
    for (let i = 0; i < 32; i++) {
      const bulb = document.createElement('i');
      bulb.style.setProperty('--bulb-color', colors[i % colors.length]);
      bulb.style.setProperty('--bulb-delay', `${-(i % 5)}s`);
      lights.append(bulb);
    }
  }
  function applyChristmas(enabled) {
    const wasEnabled = root.dataset.season === 'christmas';
    if (enabled) {
      if (!wasEnabled) regularTheme = root.dataset.theme || 'light';
      buildDecorations();
      root.dataset.theme = 'dark';
      root.dataset.season = 'christmas';
    } else {
      delete root.dataset.season;
      if (wasEnabled) root.dataset.theme = regularTheme;
    }
    if (darkToggle) {
      darkToggle.disabled = false;
      darkToggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    }
    snow.hidden = !enabled;
    lights.hidden = !enabled;
    button.setAttribute('aria-pressed', String(enabled));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
  }
  // Start new visitors in Christmas mode; preserve an explicit opt-out.
  let saved = true;
  try { saved = localStorage.getItem('jinho-resume-christmas') !== 'false'; } catch {}
  applyChristmas(saved);
  button.addEventListener('click', () => {
    const enabled = root.dataset.season !== 'christmas';
    applyChristmas(enabled);
    try { localStorage.setItem('jinho-resume-christmas', String(enabled)); } catch {}
  });
  // Switching off dark mode also leaves the seasonal night scene.
  darkToggle?.addEventListener('click', event => {
    if (root.dataset.season !== 'christmas') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    applyChristmas(false);
    regularTheme = 'light';
    root.dataset.theme = 'light';
    darkToggle.setAttribute('aria-pressed', 'false');
    try {
      localStorage.setItem('jinho-resume-christmas', 'false');
      localStorage.setItem('jinho-resume-theme', 'light');
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
  }, { capture: true });
  document.addEventListener('visibilitychange', () => {
    snow.style.visibility = document.hidden ? 'hidden' : '';
    snow.querySelectorAll('span').forEach(flake => {
      flake.style.animationPlayState = document.hidden ? 'paused' : '';
    });
  });
})();
