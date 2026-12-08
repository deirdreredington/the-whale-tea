const form = document.querySelector('#drink-form');
const update = () => {
  const data = new FormData(form);
  const flavor = data.get('flavor');
  const base = data.get('base').toLowerCase();
  document.querySelector('#drink-name').replaceChildren(document.createTextNode(flavor), document.createElement('br'), document.createTextNode(`with ${base}`));
  document.querySelector('#summary-sweetness').textContent = data.get('sweetness');
  document.querySelector('#summary-ice').textContent = data.get('ice');
  document.querySelector('#summary-toppings').textContent = data.getAll('toppings').join(', ') || 'None';
};
form.addEventListener('change', update);
form.addEventListener('reset', () => requestAnimationFrame(update));
update();
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('open', open); });
navigation.addEventListener('click', (event) => { if (event.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); } });
