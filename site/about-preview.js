(() => {
  const dialog = document.getElementById('life-dialog');
  if (!dialog) return;
  const visual = dialog.querySelector('.life-dialog-visual');
  const title = document.getElementById('life-dialog-title');
  const body = document.getElementById('life-dialog-body');
  const closeButton = dialog.querySelector('.life-dialog-close');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let trigger = null;
  let closing = false;
  let animation = null;
  let galleryIndex = 0;
  let setGalleryPhoto = null;
  const travelPhotos = [
    { src: 'assets/about-travel/seaside.png', ko: '바다를 바라보며 바위 위에 앉아 있는 모습', en: 'Sitting on coastal rocks looking out at the sea' },
    { src: 'assets/about-travel/friends.png', ko: '해변에서 함께 포즈를 취한 두 장의 단체사진', en: 'Two group photos posing together by the coast' },
    { src: 'assets/about-travel/birthday.jpg', ko: '밤티길티 친구들과 생일을 기념하며 찍은 네 컷 사진', en: 'Four-photo collage celebrating my birthday with Bamti Guilty friends' },
    { src: 'assets/about-travel/campfire.png', ko: '모닥불 주위에 둘러앉아 불꽃놀이를 하는 모습', en: 'Gathered around a campfire holding sparklers' }
  ];
  const writingPhotos = [
    { src: 'assets/about-writing/blog.png', ko: '진호의 네이버 블로그 홈 화면', en: 'Jinho’s Naver blog homepage' },
    { src: 'assets/about-writing/meetup-first.png', ko: '제1회 진호의 블로그 서로이웃 모임 기념사진', en: 'Photo from the first blog friends gathering', crop: true },
    { src: 'assets/about-writing/meetup-second.png', ko: '제2회 진호의 블로그 서로이웃 모임 기념사진', en: 'Photo from the second blog friends gathering' },
    { src: 'assets/about-writing/meetup-third-v2.jpg', ko: '제3회 진호의 블로그 서로이웃 모임 기념사진', en: 'Photo from the third blog friends gathering' }
  ];
  const isEnglish = () => document.documentElement.lang === 'en';
  const arrowSvg = direction => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${direction === 'prev' ? 'm14 5-7 7 7 7' : 'm10 5 7 7-7 7'}"/></svg>`;
  function buildGallery(photos, key) {
    const gallery = document.createElement('div');
    gallery.className = 'travel-gallery';
    const frame = document.createElement('div');
    frame.className = 'travel-gallery-frame';
    const image = document.createElement('img');
    image.id = 'travel-gallery-image';
    image.className = 'travel-gallery-image';
    image.draggable = false;
    const count = document.createElement('span');
    count.className = 'travel-gallery-count';
    count.setAttribute('aria-live', 'polite');
    const media = document.createElement('span');
    media.className = 'story-gallery-media';
    media.append(image);
    frame.append(media);
    for (const direction of ['prev', 'next']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `travel-gallery-arrow ${direction}`;
      button.setAttribute('aria-label', isEnglish() ? (direction === 'prev' ? 'Previous photo' : 'Next photo') : (direction === 'prev' ? '이전 사진' : '다음 사진'));
      button.setAttribute('aria-controls', image.id);
      button.innerHTML = arrowSvg(direction);
      button.addEventListener('click', () => setGalleryPhoto(galleryIndex + (direction === 'prev' ? -1 : 1)));
      frame.append(button);
    }
    frame.append(count);
    const thumbs = document.createElement('div');
    thumbs.className = 'travel-gallery-thumbnails';
    thumbs.setAttribute('role', 'group');
    thumbs.setAttribute('aria-label', isEnglish() ? 'Select photo' : '사진 선택');
    const buttons = photos.map((photo, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'travel-gallery-thumb';
      button.setAttribute('aria-label', isEnglish() ? `View photo ${index + 1}` : `${index + 1}번 사진 보기`);
      const thumbnail = document.createElement('img');
      thumbnail.src = photo.src;
      thumbnail.alt = '';
      thumbnail.draggable = false;
      const thumbMedia = document.createElement('span');
      thumbMedia.className = 'story-thumb-media' + (photo.crop ? ' is-cropped' : '');
      thumbMedia.append(thumbnail);
      button.append(thumbMedia);
      button.addEventListener('click', () => setGalleryPhoto(index));
      thumbs.append(button);
      return button;
    });
    setGalleryPhoto = index => {
      galleryIndex = (index + photos.length) % photos.length;
      const photo = photos[galleryIndex];
      media.classList.toggle('is-cropped', !!photo.crop);
      image.src = photo.src;
      image.alt = isEnglish() ? photo.en : photo.ko;
      count.textContent = `${galleryIndex + 1} / ${photos.length}`;
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === galleryIndex)));
    };
    gallery.append(frame, thumbs);
    setGalleryPhoto(galleryIndex);
    return gallery;
  }

  let syncRailMotion = () => {};
  const rail = document.querySelector('.about-life-grid');
  if (rail) {
    const toggle = document.querySelector('.life-auto-toggle');
    let paused = reducedMotion.matches;
    let hovered = false;
    let focused = false;
    let keyboardFocus = false;
    let visible = false;
    let frame = null;
    let previousTime = 0;
    let position = rail.scrollLeft;
    const speed = 34;
    const originals = [...rail.querySelectorAll(':scope > .about-life-card:not([data-life-clone])')];
    let cycleWidth = 0;
    function refreshClones() {
      rail.querySelectorAll(':scope > [data-life-clone]').forEach(item => item.remove());
      originals.forEach((original, index) => {
        const clone = original.cloneNode(true);
        clone.dataset.lifeClone = 'true';
        clone.setAttribute('aria-hidden', 'true');
        const button = clone.querySelector('.life-card-button');
        button.tabIndex = -1;
        clone.querySelectorAll('[id]').forEach(element => {
          const previousId = element.id;
          element.id = `${previousId}-loop-${index}`;
          if (button.getAttribute('aria-labelledby') === previousId) button.setAttribute('aria-labelledby', element.id);
        });
        rail.append(clone);
      });
      const firstClone = rail.querySelector('[data-life-clone]');
      if (firstClone && originals[0]) cycleWidth = firstClone.offsetLeft - originals[0].offsetLeft;
    }
    function measureCycle() {
      const firstClone = rail.querySelector('[data-life-clone]');
      if (firstClone && originals[0]) cycleWidth = firstClone.offsetLeft - originals[0].offsetLeft;
      syncRailMotion();
    }
    refreshClones();
    function updateLabel() {
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.setAttribute('aria-label', isEnglish() ? (paused ? 'Resume automatic movement' : 'Pause automatic movement') : (paused ? '자동 이동 재생' : '자동 이동 일시정지'));
      toggle.querySelector('.life-auto-icon').textContent = paused ? '▷' : 'Ⅱ';
      toggle.querySelector('.life-auto-label').textContent = isEnglish() ? (paused ? 'Play' : 'Pause') : (paused ? '재생' : '일시정지');
    }
    function canMove() {
      return !paused && !hovered && !focused && !dialog.open && !document.hidden && visible && cycleWidth > 0 && rail.scrollWidth > rail.clientWidth + 1;
    }
    function animate(time) {
      frame = null;
      if (!canMove()) return;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, .05) : 0;
      previousTime = time;
      // The duplicate sequence is visually identical at the reset boundary.
      position = (position + speed * delta) % cycleWidth;
      rail.scrollLeft = position;
      frame = requestAnimationFrame(animate);
    }
    syncRailMotion = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previousTime = 0;
      position = cycleWidth ? rail.scrollLeft % cycleWidth : rail.scrollLeft;
      rail.scrollLeft = position;
      if (canMove()) frame = requestAnimationFrame(animate);
    };
    toggle.addEventListener('click', () => { paused = !paused; updateLabel(); syncRailMotion(); });
    rail.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; syncRailMotion(); } });
    rail.addEventListener('pointerleave', () => { hovered = false; syncRailMotion(); });
    document.addEventListener('keydown', () => { keyboardFocus = true; }, true);
    document.addEventListener('pointerdown', () => { keyboardFocus = false; focused = false; syncRailMotion(); }, true);
    rail.addEventListener('focusin', event => { focused = keyboardFocus && event.target.matches(':focus-visible'); syncRailMotion(); });
    rail.addEventListener('focusout', event => { focused = keyboardFocus && rail.contains(event.relatedTarget); syncRailMotion(); });
    rail.addEventListener('touchstart', () => { hovered = true; syncRailMotion(); }, { passive: true });
    rail.addEventListener('touchend', () => { hovered = false; syncRailMotion(); }, { passive: true });
    rail.addEventListener('touchcancel', () => { hovered = false; syncRailMotion(); }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => { visible = entries[0].isIntersecting; syncRailMotion(); }, { threshold: .1 }).observe(rail);
    } else visible = true;
    if ('ResizeObserver' in window) new ResizeObserver(measureCycle).observe(rail);
    document.addEventListener('visibilitychange', syncRailMotion);
    reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; updateLabel(); syncRailMotion(); });
    new MutationObserver(() => { updateLabel(); refreshClones(); measureCycle(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    updateLabel();
    syncRailMotion();
  }
  function populate(button) {
    const key = button.dataset.life;
    const template = document.getElementById(`life-detail-${key}`);
    title.textContent = button.querySelector('.life-title').textContent;
    dialog.dataset.life = key;
    if (key === 'travel' || key === 'writing') visual.replaceChildren(buildGallery(key === 'travel' ? travelPhotos : writingPhotos, key));
    else {
      setGalleryPhoto = null;
      const photo = button.querySelector('.life-photo').cloneNode(true);
      const image = photo.querySelector('img[data-detail-src]');
      if (image) {
        image.src = image.dataset.detailSrc;
        image.alt = isEnglish() ? image.dataset.detailAltEn : image.dataset.detailAltKo;
        image.width = 1280;
        image.height = 1280;
      }
      visual.replaceChildren(photo);
    }
    body.replaceChildren(template.content.cloneNode(true));
    if (document.documentElement.lang === 'en') {
      body.querySelectorAll('[data-en]').forEach(item => { item.textContent = item.dataset.en; });
    }
  }
  function openStory(button) {
    if (dialog.open || closing) return;
    trigger = button;
    galleryIndex = 0;
    const source = button.getBoundingClientRect();
    populate(button);
    document.documentElement.classList.add('life-dialog-open');
    dialog.showModal();
    syncRailMotion();
    if (!reducedMotion.matches) {
      const target = dialog.getBoundingClientRect();
      animation = dialog.animate([
        { transform: `translate(${source.left - target.left}px, ${source.top - target.top}px) scale(${source.width / target.width}, ${source.height / target.height})`, opacity: .4 },
        { transform: 'none', opacity: 1 }
      ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  }
  function finishClose() {
    document.documentElement.classList.remove('life-dialog-open');
    animation?.cancel();
    animation = null;
    if (trigger?.closest('[data-life-clone]')) rail?.focus({ preventScroll: true });
    else trigger?.focus({ preventScroll: true });
    syncRailMotion();
  }
  async function closeStory() {
    if (!dialog.open || closing) return;
    closing = true;
    animation?.cancel();
    if (!reducedMotion.matches && trigger?.isConnected) {
      const target = trigger.getBoundingClientRect();
      const source = dialog.getBoundingClientRect();
      animation = dialog.animate([
        { transform: 'none', opacity: 1 },
        { transform: `translate(${target.left - source.left}px, ${target.top - source.top}px) scale(${target.width / source.width}, ${target.height / source.height})`, opacity: 0 }
      ], { duration: 240, easing: 'cubic-bezier(.4,0,.8,.3)' });
      try { await animation.finished; } catch {}
    }
    dialog.close();
    finishClose();
    closing = false;
  }
  rail?.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.target.closest('[data-life-clone]')) event.preventDefault();
  });
  rail?.addEventListener('click', event => {
    const button = event.target.closest('.life-card-button');
    if (button && rail.contains(button)) openStory(button);
  });
  dialog.addEventListener('keydown', event => {
    if (dialog.dataset.life !== 'travel' || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    setGalleryPhoto?.(galleryIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  closeButton.addEventListener('click', closeStory);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeStory(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeStory();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) finishClose();
  });
  const languageObserver = new MutationObserver(() => {
    if (dialog.open && trigger) populate(trigger);
  });
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
