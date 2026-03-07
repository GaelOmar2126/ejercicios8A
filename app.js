let tareas = [];
let filtroActual = 'all';

const dom = {
  form: document.getElementById('formTarea'),
  input: document.getElementById('inputTitulo'),
  select: document.getElementById('selectTag'),
  lista: document.getElementById('listaTareas'),
  buscar: document.getElementById('inputBuscar'),
  btnLimpiar: document.getElementById('btnLimpiarBuscar'),
  filtros: document.getElementById('filtrosContenedor'),
  empty: document.getElementById('emptyState'),
  statTotal: document.getElementById('statTotal'),
  statVisibles: document.getElementById('statVisibles'),
  statFavs: document.getElementById('statFavs')
};

function render() {
  const query = dom.buscar.value.toLowerCase();
  const tareasFiltradas = tareas.filter(t => {
    const coincideTexto = t.titulo.toLowerCase().includes(query);
    const coincideFiltro = filtroActual === 'all' ? true : filtroActual === 'fav' ? t.esFavorita : t.categoria === filtroActual;
    return coincideTexto && coincideFiltro;
  });

  dom.lista.innerHTML = '';
  dom.empty.classList.toggle('is-hidden', tareasFiltradas.length > 0);

  tareasFiltradas.forEach(t => {
    const li = document.createElement('li');
    li.className = `card ${t.completada ? 'is-completed' : ''}`;
    li.dataset.id = t.id;
    li.innerHTML = `
      <div><span class="badge">${t.categoria}</span><p style="margin:5px 0">${t.titulo}</p></div>
      <div>
        <button class="icon" data-action="fav">${t.esFavorita ? '❤️' : '🤍'}</button>
        <button class="icon" data-action="done">✅</button>
        <button class="icon danger" data-action="del">🗑️</button>
      </div>`;
    dom.lista.appendChild(li);
  });
  dom.statTotal.textContent = tareas.length;
  dom.statVisibles.textContent = tareasFiltradas.length;
  dom.statFavs.textContent = tareas.filter(t => t.esFavorita).length;
}

dom.form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!dom.input.value.trim()) return;
  tareas.push({ id: Date.now(), titulo: dom.input.value.trim(), categoria: dom.select.value, esFavorita: false, completada: false });
  dom.input.value = '';
  render();
});

dom.lista.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const id = Number(btn.closest('.card').dataset.id);
  const index = tareas.findIndex(t => t.id === id);
  const accion = btn.dataset.action;
  if (accion === 'del') tareas.splice(index, 1);
  else if (accion === 'fav') tareas[index].esFavorita = !tareas[index].esFavorita;
  else if (accion === 'done') tareas[index].completada = !tareas[index].completada;
  render();
});

dom.filtros.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
  chip.classList.add('is-active');
  filtroActual = chip.dataset.filter;
  render();
});

dom.buscar.addEventListener('input', render);
dom.btnLimpiar.addEventListener('click', () => { dom.buscar.value = ''; render(); });
render();
