// Atualiza o ano automaticamente no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Filtro interativo dos dossiês
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach((card) => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Alterna mensagens de status no terminal
const statusMessages = [
  'Aguardando próxima transmissão...',
  'Varredura de arquivos concluída: 0 anomalias críticas.',
  'Firewall ativo. Pronto para nova indexação.'
];

let statusIndex = 0;
const statusEl = document.getElementById('typed-status');

setInterval(() => {
  statusIndex = (statusIndex + 1) % statusMessages.length;
  statusEl.textContent = statusMessages[statusIndex];
}, 4000);
