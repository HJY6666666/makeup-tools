(() => {
  const filters = [...document.querySelectorAll('.tools-filter')];
  const cards = [...document.querySelectorAll('.tools-card')];
  const count = document.querySelector('.tools-count');
  for (const btn of filters) {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      for (const b of filters) b.setAttribute('aria-pressed', String(b === btn));
      let n = 0;
      for (const card of cards) {
        card.hidden = f !== 'all' && card.dataset.group !== f;
        if (!card.hidden) n++;
      }
      count.textContent = n + (n === 1 ? ' product style' : ' product styles');
    });
  }
})();
