const nutGat = document.getElementById('nut-gat');

function datCheDo(toi) {
  document.body.classList.toggle('toi', toi);
  nutGat.setAttribute('aria-checked', toi ? 'true' : 'false');
}

nutGat.addEventListener('click', () => {
  datCheDo(!document.body.classList.contains('toi'));
});
