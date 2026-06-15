function getConsultas() {
  return JSON.parse(localStorage.getItem('consultas') || '[]');
}

function salvarConsultas(lista) {
  localStorage.setItem('consultas', JSON.stringify(lista));
}

function renderConsultas(filtro) {
  const lista = getConsultas();
  const container = document.getElementById('lista-consultas');
  const filtradas = filtro === 'todos' ? lista : lista.filter(c => c.status === filtro);

  if (filtradas.length === 0) {
    container.innerHTML = '<p class="vazio">Nenhuma consulta encontrada.</p>';
    return;
  }

  container.innerHTML = filtradas.map(c => `
    <div class="card-consulta">
      <div class="info">
        <h3>${c.medicoNome} — ${c.especialidade}</h3>
        <p>👤 Paciente: ${c.paciente}</p>
        <p>📅 ${c.data} às ${c.hora}</p>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <span class="badge ${c.status}">${c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span>
        ${c.status === 'agendada'
          ? `<button class="btn-cancelar-consulta" onclick="cancelar(${c.id})">Cancelar</button>`
          : ''}
      </div>
    </div>
  `).join('');
}

function cancelar(id) {
  const lista = getConsultas().map(c =>
    c.id === id ? { ...c, status: 'cancelada' } : c
  );
  salvarConsultas(lista);
  renderConsultas(document.getElementById('filtro-status').value);
}

document.getElementById('filtro-status').addEventListener('change', e => {
  renderConsultas(e.target.value);
});

renderConsultas('todos');
