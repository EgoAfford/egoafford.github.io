'use strict';
const burger = document.querySelector('.navbar-burger');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(open));
  burger.classList.toggle('is-active', open);
  document.getElementById('project-nav').classList.toggle('is-active', open);
});
document.querySelectorAll('#project-nav a').forEach(link => link.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', 'false');
  burger.classList.remove('is-active');
  document.getElementById('project-nav').classList.remove('is-active');
}));
fetch('./release-state.json').then(response => {
  if (!response.ok) throw new Error('Release state unavailable');
  return response.json();
}).then(state => {
  for (const key of ['paper', 'code', 'dataset', 'model']) {
    const item = state[key];
    if (!item?.ready || !item.url) continue;
    const url = new URL(item.url);
    if (url.protocol !== 'https:') continue;
    const link = document.createElement('a');
    link.href = url.href; link.className = 'button is-link is-light';
    link.textContent = item.label; link.target = '_blank'; link.rel = 'noopener noreferrer';
    document.getElementById(`${key}-action`).replaceChildren(link);
  }
  if (state.paper?.ready) {
    document.querySelector('#citation .section-intro').textContent = 'If you use EgoAfford, please cite the preprint.';
  }

}).catch(error => console.info(error.message));
