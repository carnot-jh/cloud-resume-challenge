async function showVisitCount() {
  const counter = document.getElementById('visitor-counter');
  const countElement = document.getElementById('visit-count');
  const todayElement = document.getElementById('today-visit-count');
  const apiUrl = counter.dataset.apiUrl.trim();

  const isLocal = location.protocol === 'file:' ||
    ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (isLocal) {
    countElement.textContent = '42';
    todayElement.textContent = '7';
    document.getElementById('visit-preview').hidden = false;
    counter.hidden = false;
    return;
  }

  if (!apiUrl) return;

  try {
    const response = await fetch(apiUrl, { method: 'POST', cache: 'no-store' });
    if (!response.ok) return;

    const { count, today } = await response.json();
    if (!Number.isSafeInteger(count) || !Number.isSafeInteger(today) ||
        today < 0 || count < today) return;

    countElement.textContent = count.toLocaleString();
    todayElement.textContent = today.toLocaleString();
    counter.hidden = false;
  } catch (error) {
    console.warn('Could not load the visit count.', error);
  }
}

showVisitCount();
