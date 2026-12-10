const filters = document.querySelectorAll('[data-filter]');
const entries = document.querySelectorAll('.planned-notes li');
for (const button of filters) {
  button.addEventListener('click', () => {
    let count = 0;
    for (const entry of entries) {
      const visible = button.dataset.filter === 'all' || entry.querySelector('.note-category').textContent === button.dataset.filter;
      entry.hidden = !visible;
      if (visible) count++;
    }
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    document.querySelector('.filter-empty').hidden = count !== 0;
  });
}
