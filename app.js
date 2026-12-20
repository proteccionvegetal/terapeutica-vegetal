'use strict';
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
const compact = matchMedia('(max-width: 760px)');
function menuState(show) {
  toggle.setAttribute('aria-expanded', String(show));
  menu.hidden = compact.matches && !show;
}
function adapt() {
  toggle.hidden = !compact.matches;
  menuState(!compact.matches);
}
adapt();
compact.addEventListener('change', adapt);
toggle.addEventListener('click', () => menuState(toggle.getAttribute('aria-expanded') !== 'true'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { if (compact.matches) { menuState(false); const dest = document.querySelector(a.hash); if (dest) {dest.setAttribute('tabindex','-1');dest.focus({ preventScroll:true });} } }));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && compact.matches && toggle.getAttribute('aria-expanded') === 'true') { menuState(false); toggle.focus(); } });
const filters = document.querySelector('.filters');
filters.hidden = false;
const filterButtons = [...filters.querySelectorAll('button')];
const cards = [...document.querySelectorAll('.card[data-kind]')];
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    const kind = button.dataset.filter;
    cards.forEach(card => { card.hidden = kind !== 'all' && card.dataset.kind !== kind; });
    document.querySelector('#filtro-estado').textContent = cards.filter(card => !card.hidden).length + ' fichas visibles.';
  });
});
