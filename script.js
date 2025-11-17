document.querySelectorAll('.universe').forEach(universe => {
  universe.addEventListener('click', () => {
    alert(`Você entrou no universo: ${universe.textContent}`);
  });
});
