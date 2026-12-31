(() => {
  const filters = [...document.querySelectorAll('.tools-filter')];
  const cards = [...document.querySelectorAll('.tools-card')];
  const count = document.querySelector('.tools-count');
  const search = document.querySelector('#tools-search');
  const more = document.querySelector('.tools-more');
  const chunk = 18;
  let active = 'all', term = '', limit = chunk;
  const match = card => (active === 'all' || (active === 'new' ? card.dataset.new === 'true' : card.dataset.group === active)) && (!term || (card.id + ' ' + card.textContent).toLowerCase().includes(term));
  function render() {
    const matched = cards.filter(match);
    const visible = new Set(matched.slice(0,limit));
    cards.forEach(card => { card.hidden = !visible.has(card); });
    const n = matched.length;
    count.textContent = n === 0 ? 'No matching styles' : (n > limit ? 'Showing ' + limit + ' of ' : '') + n + (n === 1 ? ' product style' : ' product styles');
    if (more) more.hidden = n <= limit;
  }
  for (const btn of filters) btn.addEventListener('click', () => {
    active = btn.dataset.filter; limit = chunk;
    for (const b of filters) b.setAttribute('aria-pressed', String(b === btn));
    render();
  });
  if (search) search.addEventListener('input', () => { term = search.value.trim().toLowerCase(); limit = chunk; render(); });
  if (more) more.addEventListener('click', () => { limit += chunk; render(); });
  function revealAnchor() {
    const id = location.hash.slice(1);
    const category = id.startsWith('category-') ? id.slice(9) : '';
    if (category && ['care', 'storage'].includes(category)) {
      const button = filters.find(b => b.dataset.filter === category);
      if (button) {
        active = category; term = ''; limit = chunk;
        if (search) search.value = '';
        for (const b of filters) b.setAttribute('aria-pressed', String(b === button));
        render();
        requestAnimationFrame(() => button.scrollIntoView({block:'center'}));
        return true;
      }
    }
    const target = cards.find(card => card.id === id);
    if (!target) return false;
    active = 'all'; term = ''; if (search) search.value = '';
    for (const b of filters) b.setAttribute('aria-pressed', String(b.dataset.filter === 'all'));
    limit = Math.max(chunk, cards.indexOf(target) + 1);
    render();
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
    return true;
  }
  if (!revealAnchor()) render();
  window.addEventListener('hashchange', revealAnchor);
})();

