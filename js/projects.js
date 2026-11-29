// FILTROS: cada card usa data-category em projetos.html.
const filterButtons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  cards.forEach(card => card.hidden = !(filter === 'todos' || card.dataset.category === filter));
}));

// MODAL: abre detalhes do projeto clicado.
const modal = document.getElementById('modal');
const modalCover = document.getElementById('modalCover');
const modalType = document.getElementById('modalType');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalRole = document.getElementById('modalRole');

cards.forEach(card => card.addEventListener('click', () => {
  modalType.textContent = card.dataset.type || 'PROJETO';
  modalTitle.textContent = card.dataset.title || '';
  modalDesc.textContent = card.dataset.description || '';
  modalRole.textContent = card.dataset.role || '';
  modalCover.style.backgroundImage = `url("${card.dataset.cover || ''}")`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}));

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});
